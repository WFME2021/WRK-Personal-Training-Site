import React, { useEffect } from 'react';
import { SeoHead } from '../components/SeoHead';
import OnlineCoachingClient from '../app/online-coaching/OnlineCoachingClient';
import { buildOnlineCoachingSchema } from '../src/data/seoSchemas';

export const OnlineCoaching: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const schema = buildOnlineCoachingSchema();

  return (
    <>
      <SeoHead
        title="Online Personal Training NZ | 1:1 Strength Coaching | WRK"
        description="Personalised online personal training across NZ. Custom strength plans built around your home or gym gear, energy, and weekly check-ins via the WRK app."
        schema={schema}
      />
      <OnlineCoachingClient />
    </>
  );
};
