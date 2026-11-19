import React from 'react';
import { termsSections } from '../data/legal';
import { usePageTitle } from '../hooks/usePageTitle';
import { LegalPage } from '../components/shared/LegalPage';

export function TermsConditions() {
  usePageTitle('Terms & Conditions');
  return <LegalPage label="Legal" title={['Terms &', 'conditions.']} updated="Oct 2026" sections={termsSections} />;
}