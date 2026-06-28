/**
 * Template: Next.js 15 App Router Page (Server Component)
 * Replace [Feature], params, and data fetching with actual values.
 * Delete this comment block before use.
 */

import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface PageProps {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  // const entity = await fetchEntity(params.id);
  // if (!entity) return { title: "Not Found" };
  return {
    title: `Entity ${params.id}`,
    description: "Entity detail page",
  };
}

export default async function FeaturePage({ params }: PageProps) {
  // const entity = await fetchEntity(params.id);
  // if (!entity) notFound();
  void notFound; // remove this line when wiring real data

  return (
    <main className="container mx-auto px-4 py-8">
      <Suspense fallback={<FeatureSkeleton />}>
        <FeatureContent id={params.id} />
      </Suspense>
    </main>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

async function FeatureContent({ id }: { id: string }) {
  // const data = await fetchEntity(id);
  return (
    <section aria-labelledby="feature-heading">
      <h1 id="feature-heading" className="text-2xl font-semibold">
        Entity {id}
      </h1>
    </section>
  );
}

function FeatureSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-hidden="true">
      <div className="h-8 w-48 rounded bg-gray-200" />
      <div className="h-4 w-full rounded bg-gray-200" />
      <div className="h-4 w-3/4 rounded bg-gray-200" />
    </div>
  );
}
