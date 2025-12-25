'use client';

import { Suspense } from 'react';
import ResultsContent from './ResultsContent';
import LoadingSpinner from '@/components/LoadingSpinner'; 
export const dynamic = 'force-dynamic'

export default function ResultsPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ResultsContent />
    </Suspense>
  );
}