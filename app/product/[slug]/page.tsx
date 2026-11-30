import { Suspense } from "react";
import { CATALOG_PRODUCTS, getProductBySlug } from "@/data/catalog";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

async function ProductDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug) ?? null;
  return <ProductDetailClient product={product} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F5EF] px-5 pt-32 text-center text-sm text-[#5C574F]">
          Loading formulation...
        </div>
      }
    >
      <ProductDetailLoader params={params} />
    </Suspense>
  );
}
