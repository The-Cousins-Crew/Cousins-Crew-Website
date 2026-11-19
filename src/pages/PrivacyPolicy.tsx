import React from 'react';
import { privacySections } from '../data/legal';
import { usePageTitle } from '../hooks/usePageTitle';
import { LegalPage } from '../components/shared/LegalPage';

export function PrivacyPolicy() {
  usePageTitle('Privacy Policy');
  return <LegalPage label="Legal" title={['Privacy', 'policy.']} updated="Oct 2026" sections={privacySections} />;
}