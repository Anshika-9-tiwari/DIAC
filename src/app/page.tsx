'use client';

import HomeBanner from '@/components/homebanner';
import HighlightsSection from '@/components/homefeatursection';
import CustomersSection from '@/components/ourclient';
import CoursesSection from '@/components/topcourses';
import React from 'react';

const Home = () => {


  return (
    <>
      <HomeBanner />
      <CustomersSection />
      <CoursesSection/>
      <HighlightsSection />
    </>
  );
};

export default Home;
