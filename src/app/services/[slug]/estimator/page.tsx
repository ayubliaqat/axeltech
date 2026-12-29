import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import ServiceEstimator from '@/components/Services/ServiceEstimator';
import { ESTIMATOR_CONFIGS } from '@/data/estimators';

export function generateStaticParams() {
  return Object.keys(ESTIMATOR_CONFIGS).map((slug) => ({ slug }));
}

async function EstimatorContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = ESTIMATOR_CONFIGS[slug];

  if (!config) {
    notFound();
  }

  return <ServiceEstimator config={config} />;
}

function EstimatorSkeleton() {
  return (
    <div className="min-h-screen bg-[#F4F5F7] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto animate-pulse space-y-6">
        <div className="h-10 w-72 bg-[#E2E6EA] rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="h-28 bg-white border border-[#E2E6EA]" />
            <div className="h-28 bg-white border border-[#E2E6EA]" />
          </div>
          <div className="lg:col-span-5 h-72 bg-white border border-[#E2E6EA]" />
        </div>
      </div>
    </div>
  );
}

export default function ServiceEstimatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<EstimatorSkeleton />}>
      <EstimatorContent params={params} />
    </Suspense>
  );
}