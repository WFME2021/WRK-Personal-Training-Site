import React, { useEffect } from 'react';
import { SeoHead } from '../components/SeoHead';
import OnlineCoachingClient from '../app/online-coaching/OnlineCoachingClient';

export const OnlineCoaching: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: '1:1 Online Strength & Habit Coaching',
    provider: {
      '@type': 'HealthAndFitnessBusiness',
      name: 'WRK Personal Training',
    },
    description:
      'Personalised 1:1 online strength, movement, and everyday nutrition coaching with Hayden Richards in Christchurch, New Zealand. Built for busy adults, returners, and anyone protecting strength on a GLP-1.',
  };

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
