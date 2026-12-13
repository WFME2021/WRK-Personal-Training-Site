import React, { createContext, useContext, useState, useEffect } from 'react';
import { BLOG_POSTS, BlogPost } from '../data/blogs';
import { PAGE_CONTENT, PageContentConfig } from '../data/pageContent';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, doc, getDocs, writeBatch, query, limit, QuerySnapshot, DocumentData } from 'firebase/firestore/lite';
import { onAuthStateChanged, User } from 'firebase/auth';

type PageContentState = Record<string, PageContentConfig>;

interface ContentContextType {
  blogPosts: BlogPost[];
  pageContent: PageContentState;
  updateBlogPosts: (posts: BlogPost[]) => Promise<void>;
  updatePageContent: (content: PageContentState) => Promise<void>;
  importData: (data: any) => Promise<void>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

const isObject = (item: any) => {
  return (item && typeof item === 'object' && !Array.isArray(item));
};

const mergeDeep = (target: any, source: any) => {
  const output = Object.assign({}, target);
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target))
          Object.assign(output, { [key]: source[key] });
        else
          output[key] = mergeDeep(target[key], source[key]);
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
};

const isNetworkOrOfflineError = (error: unknown) => {
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    msg.includes('unavailable') ||
    msg.includes('offline') ||
    msg.includes('failed to fetch') ||
    msg.includes('networkerror') ||
    msg.includes('could not reach cloud firestore backend')
  );
};

const parseBlogSnapshot = (snapshot: QuerySnapshot<DocumentData>): BlogPost[] => {
  const posts: BlogPost[] = [];
  snapshot.forEach((docSnap) => {
    const post = docSnap.data() as BlogPost;
    if (post.slug && post.slug.startsWith('/')) {
      post.slug = post.slug.substring(1);
    }
    posts.push(post);
  });
  posts.sort((a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime());
  return posts;
};

const normalizeAndMergePages = (pages: PageContentState): PageContentState => {
  let pagesStr = JSON.stringify(pages);
  pagesStr = pagesStr.replace(/https:\/\/i\.postimg\.cc\/mkq4Yt9C\/pexels-pripicart-591216\.jpg/g, 'https://i.postimg.cc/WbYZJ20S/Start-Strength-Training-When-You-Feel-Unfit.jpg');
  pagesStr = pagesStr.replace(/https:\/\/i\.postimg\.cc\/T2VQgtDM\/mushroom-brie-omelette-8\.jpg/g, 'https://i.postimg.cc/WbYZJ20S/Start-Strength-Training-When-You-Feel-Unfit.jpg');
  pagesStr = pagesStr.replace(/https:\/\/i\.postimg\.cc\/ZRgR3MtP\/recipe-tracking\.png/g, 'https://i.postimg.cc/nhnTcBRr/banana-walnut-porridge-3.jpg');
  pagesStr = pagesStr.replace(/https:\/\/i\.postimg\.cc\/fyFscJdc\/pexels-allan-mas-5383718\.jpg/g, 'https://i.postimg.cc/WbYZJ20S/Start-Strength-Training-When-You-Feel-Unfit.jpg');
  pagesStr = pagesStr.replace(/https:\/\/i\.postimg\.cc\/59gkxvcS\/Screen-Shot-2026-06-23-at-2-11-19-PM\.png/g, 'https://i.postimg.cc/pLSrrkPs/Google-Cover-Photo.png');
  pagesStr = pagesStr.replace(/\/src\/assets\/images\/blog_header_image_[0-9]+\.jpg/g, 'https://i.postimg.cc/pLSrrkPs/Google-Cover-Photo.png');

  const migratedPages = JSON.parse(pagesStr);

  if (migratedPages.blog && migratedPages.blog.hero) {
    migratedPages.blog.hero.image = 'https://i.postimg.cc/pLSrrkPs/Google-Cover-Photo.png';
    migratedPages.blog.hero.h1 = 'WRK | Health & Fitness Blog';
  }

  if (migratedPages.tools) {
    if (migratedPages.tools.hero) {
      migratedPages.tools.hero.image = 'https://i.postimg.cc/WbYZJ20S/Start-Strength-Training-When-You-Feel-Unfit.jpg';
    }
    if (migratedPages.tools.banner) {
      migratedPages.tools.banner.image = 'https://i.postimg.cc/nhnTcBRr/banana-walnut-porridge-3.jpg';
    }
  }

  if (migratedPages.calorieCalculator) {
    if (migratedPages.calorieCalculator.hero) {
      migratedPages.calorieCalculator.hero.image = 'https://i.postimg.cc/kXGL3fbx/pexels-ardit-mbrati-216809103-16966339.jpg';
    }
    if (migratedPages.calorieCalculator.banner) {
      migratedPages.calorieCalculator.banner.image = 'https://i.postimg.cc/7PRpNYnj/detox-salad-3.jpg';
    }
  }

  if (migratedPages.oneRmEstimator) {
    if (migratedPages.oneRmEstimator.hero) {
      migratedPages.oneRmEstimator.hero.image = 'https://i.postimg.cc/4NZ9cK18/pexels-jessie-kiermayr-2156410560-35986387.jpg';
    }
    if (migratedPages.oneRmEstimator.banner) {
      migratedPages.oneRmEstimator.banner.image = 'https://i.postimg.cc/kXGL3fbx/pexels-ardit-mbrati-216809103-16966339.jpg';
    }
  }

  return mergeDeep(PAGE_CONTENT, migratedPages);
};

const parsePagesSnapshot = (snapshot: QuerySnapshot<DocumentData>): PageContentState => {
  const pages: PageContentState = {};
  snapshot.forEach((docSnap) => {
    pages[docSnap.id] = docSnap.data() as PageContentConfig;
  });
  return normalizeAndMergePages(pages);
};

export const ContentProvider: React.FC<{ children: React.ReactNode; initialData?: any }> = ({ children, initialData }) => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialData?.blogs || BLOG_POSTS);
  const [pageContent, setPageContent] = useState<PageContentState>(() =>
    initialData?.pages ? normalizeAndMergePages(initialData.pages) : PAGE_CONTENT
  );
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isAuthReady || typeof window === 'undefined') return;

    const blogsQuery = query(collection(db, 'blogs'), limit(100));
    const pagesQuery = query(collection(db, 'pages'), limit(50));

    const shouldFetchBlogs = Boolean(currentUser) || !initialData?.blogs?.length;
    const shouldFetchPages = Boolean(currentUser) || !initialData?.pages;

    if (!shouldFetchBlogs && !shouldFetchPages) return;

    let isMounted = true;
    const loadContent = async () => {
      if (shouldFetchBlogs) {
        try {
          const blogsSnap = await getDocs(blogsQuery);
          if (isMounted && !blogsSnap.empty) {
            setBlogPosts(parseBlogSnapshot(blogsSnap));
          }
        } catch (error) {
          if (!isNetworkOrOfflineError(error)) {
            handleFirestoreError(error, OperationType.LIST, 'blogs');
          }
        }
      }

      if (shouldFetchPages) {
        try {
          const pagesSnap = await getDocs(pagesQuery);
          if (isMounted && !pagesSnap.empty) {
            setPageContent(parsePagesSnapshot(pagesSnap));
          }
        } catch (error) {
          if (!isNetworkOrOfflineError(error)) {
            handleFirestoreError(error, OperationType.LIST, 'pages');
          }
        }
      }
    };

    loadContent();

    return () => {
      isMounted = false;
    };
  }, [isAuthReady, currentUser, initialData]);

  const updateBlogPosts = async (posts: BlogPost[]) => {
    try {
      const batch = writeBatch(db);
      const snapshot = await getDocs(query(collection(db, 'blogs'), limit(200)));
      const existingIds = new Set(snapshot.docs.map(docSnap => docSnap.id));

      posts.forEach(post => {
        const docRef = doc(db, 'blogs', post.id);
        batch.set(docRef, post);
        existingIds.delete(post.id);
      });

      existingIds.forEach(id => {
        const docRef = doc(db, 'blogs', id);
        batch.delete(docRef);
      });

      await batch.commit();
      setBlogPosts([...posts].sort((a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime()));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'blogs');
    }
  };

  const updatePageContent = async (content: PageContentState) => {
    try {
      const batch = writeBatch(db);
      Object.entries(content).forEach(([pageId, pageData]) => {
        const docRef = doc(db, 'pages', pageId);
        batch.set(docRef, pageData);
      });
      await batch.commit();
      setPageContent(mergeDeep(PAGE_CONTENT, content));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'pages');
    }
  };

  const importData = async (data: any) => {
    try {
      const batch = writeBatch(db);
      if (data.blogs && Array.isArray(data.blogs)) {
        data.blogs.forEach((post: BlogPost) => {
          const docRef = doc(db, 'blogs', post.id);
          batch.set(docRef, post);
        });
      }
      if (data.pages) {
        Object.entries(data.pages).forEach(([pageId, pageData]) => {
          const docRef = doc(db, 'pages', pageId);
          batch.set(docRef, pageData);
        });
      }
      await batch.commit();
      if (data.blogs && Array.isArray(data.blogs)) {
        setBlogPosts(data.blogs);
      }
      if (data.pages) {
        setPageContent(mergeDeep(PAGE_CONTENT, data.pages));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'import');
    }
  };

  return (
    <ContentContext.Provider value={{ blogPosts, pageContent, updateBlogPosts, updatePageContent, importData }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within a ContentProvider');
  return context;
};