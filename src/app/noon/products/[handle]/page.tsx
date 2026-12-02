import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoonShell } from "@/components/sites/saas-products/noon/NoonShell";
import { ProductPage } from "@/components/sites/saas-products/noon/product/ProductPage";
import { productHandles, products } from "@/components/sites/saas-products/noon/data";

type Params = { handle: string };

export function generateStaticParams(): Params[] {
  return productHandles.map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { handle } = await params;
  const product = products[handle];
  if (!product) return {};
  return { title: `${product.title} | NOON WORLD`, description: product.benefits };
}

export default async function NoonProductRoute({ params }: { params: Promise<Params> }) {
  const { handle } = await params;
  const product = products[handle];
  if (!product) notFound();
  return (
    <NoonShell>
      <ProductPage product={product} />
    </NoonShell>
  );
}
