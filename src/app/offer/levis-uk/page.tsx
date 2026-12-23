import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import RetailOfferPage from "@/components/RetailOfferPage";
import { levisUkConfig } from "@/data/levisUk";
import { withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Levi's UK Review & Denim Buying Guide | BrandDragon",
  description: levisUkConfig.description,
  alternates: { canonical: withBasePath("/offer/levis-uk") },
  openGraph: {
    title: "Levi's UK: Find Your Fit",
    description: levisUkConfig.description,
    locale: "en_GB",
    images: [withBasePath(levisUkConfig.heroImage)],
  },
};

export default function LevisUkOfferPage() {
  return (
    <article lang="en-GB">
      <RetailOfferPage config={levisUkConfig}>
        <section className="border-b border-[#ddd8cf] bg-white px-5 py-8">
          <div className="mx-auto max-w-6xl text-sm leading-7 text-[#596269]">
            <h2 className="flex items-center gap-2 font-bold text-[#171a1d]">
              <BookOpen className="size-5" />
              Independent UK buying guide
            </h2>
            <p className="mt-2">
              This is editorial guidance based on merchant information, not a
              hands-on product test or the official Levi's website. Product
              photographs come from the UK store. We may earn a commission from
              qualifying purchases through the clearly labelled purchase
              buttons.
            </p>
            <p className="mt-3">
              Sources:{" "}
              <a
                href="https://www.levi.com/GB/en_GB/"
                className="underline underline-offset-4"
              >
                UK catalogue
              </a>
              ,{" "}
              <a
                href="https://www.levi.com/GB/en_GB/info/sizechart"
                className="underline underline-offset-4"
              >
                size chart
              </a>
              ,{" "}
              <a
                href="https://www.levi.com/GB/en_GB/features/men-jeans-guide"
                className="underline underline-offset-4"
              >
                men's jeans guide
              </a>
              , and{" "}
              <a
                href="https://levihelp.levi.com/hc/en-gb/articles/17475742923281-How-can-I-return-exchange-my-Levi-com-order"
                className="underline underline-offset-4"
              >
                UK returns guidance
              </a>
              . Prices, stock and policies can change.
            </p>
          </div>
        </section>
      </RetailOfferPage>
    </article>
  );
}
