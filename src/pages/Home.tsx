import React from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { Hero } from '../components/home/hero/Hero';
import { TrustStrip } from '../components/home/TrustStrip';
import { StudioIntro } from '../components/home/StudioIntro';
import { FeaturedWork } from '../components/home/work/FeaturedWork';
import { Specialisms } from '../components/home/Specialisms';
import { Philosophy } from '../components/home/Philosophy';
import { ProcessScroller } from '../components/process/ProcessScroller';
import { MeetTheCrew } from '../components/home/MeetTheCrew';
import { ClientFeedback } from '../components/home/ClientFeedback';
import { LatestInsights } from '../components/home/LatestInsights';
import { ProjectInquiry } from '../components/shared/ProjectInquiry';

export function Home() {
  usePageTitle('');
  return (
    <>
      <Hero />
      <TrustStrip />
      <StudioIntro />
      <FeaturedWork />
      <Specialisms />
      <Philosophy />
      <ProcessScroller />
      <MeetTheCrew />
      <ClientFeedback />
      <LatestInsights />
      <ProjectInquiry />
    </>);

}