# Prompt: Generate Next.js Page

---

## Prompt

```
Create a Next.js 15 App Router page for [feature].

Route: /[path]
Purpose: [describe what this page does]

Data needed: [list the data this page needs to display]
Mutations: [list any actions the user can take]

Rules:
- Server Component by default — only add "use client" if truly needed.
- Fetch data directly in the Server Component (no useEffect, no getServerSideProps).
- Use Suspense with a loading fallback for async sections.
- Call notFound() if required data is missing.
- Define and export generateMetadata.
- All interactive parts must be separate Client Components.
```

---

## Output Shape

```tsx
// app/[path]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface PageProps {
  params: { [param]: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  // fetch minimal data for metadata
  return { title: "...", description: "..." };
}

export default async function [Name]Page({ params }: PageProps) {
  const data = await fetch[Data](params.[param]);
  if (!data) notFound();

  return (
    <main>
      <Suspense fallback={<[Name]Skeleton />}>
        <[Name]Content data={data} />
      </Suspense>
    </main>
  );
}
```
