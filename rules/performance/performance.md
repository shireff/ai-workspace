# Performance Rules

## Rendering

```tsx
// ✅ Server Components by default — zero client JS
async function ProductList() {
  const products = await db.product.findMany();
  return <ul>{products.map(p => <ProductCard key={p.id} product={p} />)}</ul>;
}

// ✅ Suspense for async boundaries
<Suspense fallback={<ProductListSkeleton />}>
  <ProductList />
</Suspense>

// ✅ Dynamic import for heavy client components
const Chart = dynamic(() => import("./Chart"), {
  loading: () => <ChartSkeleton />,
  ssr: false,
});
```

## Memoization — Only When Measured

```tsx
// ✅ memo only for components with expensive renders and stable props
const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  return <div>{product.name}</div>;
});

// ✅ useMemo only for expensive computations
const sorted = useMemo(
  () => items.sort((a, b) => a.price - b.price),
  [items]
);

// ❌ Premature memoization — adds overhead without benefit
const label = useMemo(() => `Hello, ${name}`, [name]);
```

## Images

```tsx
// ✅ next/image handles optimization, WebP, lazy loading
<Image
  src={product.imageUrl}
  alt={product.name}
  width={400}
  height={300}
  sizes="(max-width: 768px) 100vw, 400px"
/>

// ✅ Priority for above-the-fold images
<Image src="/hero.jpg" alt="Hero" width={1200} height={600} priority />
```

## Bundle Size

```ts
// ✅ Named imports from tree-shakeable libraries
import { format } from "date-fns";

// ❌ Barrel imports that pull the entire library
import * as dateFns from "date-fns";

// ✅ Dynamic import for route-specific code
const PDFExport = dynamic(() => import("./PDFExport"));
```

## TanStack Query Caching

```ts
// ✅ Set staleTime to reduce unnecessary refetches
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,    // 1 minute
      gcTime: 5 * 60 * 1000,  // 5 minutes
      retry: 1,
    },
  },
});
```

## Forbidden

```tsx
// ❌ Fetching in useEffect
useEffect(() => { fetch("/api/data").then(setData) }, []);

// ❌ Re-rendering entire lists without keys
{items.map((item, index) => <Item key={index} />)}

// ❌ Blocking the main thread with synchronous heavy computation
const result = heavyComputation(largeDataset); // synchronous in render
```
