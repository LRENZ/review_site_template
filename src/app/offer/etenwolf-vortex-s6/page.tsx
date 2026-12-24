import type { Metadata } from "next";
import { BookOpen, ShieldCheck } from "lucide-react";
import RetailOfferPage from "@/components/RetailOfferPage";
import {
  etenwolfAsin,
  etenwolfComparisonSource,
  etenwolfProductSource,
  etenwolfS6Config,
} from "@/data/etenwolfS6";
import { absoluteSiteUrl, withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "ETENWOLF VORTEX S6 Review & Amazon Buying Guide | BrandDragon",
  description:
    "ETENWOLF VORTEX S6 buying guide: published specifications, S6 vs S6SE vs S7 comparison, accessories and trade-offs. Check the Amazon US offer for ASIN B0CGLTPKBZ.",
  alternates: { canonical: withBasePath("/offer/etenwolf-vortex-s6") },
  openGraph: {
    title: "ETENWOLF VORTEX S6: Is It Right for Your Car Kit?",
    description: etenwolfS6Config.description,
    locale: "en_US",
    images: [withBasePath(etenwolfS6Config.heroImage)],
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "ETENWOLF VORTEX S6 Tire Inflator",
  brand: { "@type": "Brand", name: "ETENWOLF" },
  model: "VORTEX S6",
  productID: `ASIN:${etenwolfAsin}`,
  description: etenwolfS6Config.description,
  image: absoluteSiteUrl(etenwolfS6Config.heroImage),
  url: absoluteSiteUrl("/offer/etenwolf-vortex-s6"),
};

export default function EtenwolfOfferPage() {
  return (
    <article lang="en-US">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, "\\u003c"),
        }}
      />
      <RetailOfferPage config={etenwolfS6Config}>
        <section className="border-b border-[#ddd8cf] bg-white px-5 py-8">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            <div className="text-sm leading-7 text-[#596269]">
              <h2 className="flex items-center gap-2 font-bold text-[#171a1d]">
                <BookOpen className="size-5" />
                Independent guide. Identified Amazon listing.
              </h2>
              <p className="mt-2">
                Target product: <strong>VORTEX S6, 19,200 mAh</strong>. Amazon
                US ASIN: <strong>{etenwolfAsin}</strong>. Purchase buttons use
                the verified PartnerBoost affiliate link. We may earn a commission from
                qualifying purchases. This is not Amazon or ETENWOLF's own
                website.
              </p>
              <p className="mt-3">
                Specifications and photographs come from the{" "}
                <a
                  href={etenwolfProductSource}
                  className="underline underline-offset-4"
                >
                  manufacturer's S6 page
                </a>{" "}
                and{" "}
                <a
                  href={etenwolfComparisonSource}
                  className="underline underline-offset-4"
                >
                  model comparison
                </a>
                . We have not independently tested inflation speed, runtime or
                accuracy. Retailer prices, ratings and stock are not reproduced
                here.
              </p>
            </div>
            <div className="border-l-2 border-[#244d46] pl-5 text-sm leading-7 text-[#596269]">
              <h2 className="flex items-center gap-2 font-bold text-[#171a1d]">
                <ShieldCheck className="size-5" />
                Pressure limits are not tire targets.
              </h2>
              <p className="mt-2">
                Use the vehicle manufacturer's recommended cold tire pressure,
                not the inflator's maximum.{" "}
                <a
                  href="https://www.nhtsa.gov/vehicle-safety/tires"
                  className="underline underline-offset-4"
                >
                  NHTSA tire guidance
                </a>{" "}
                explains where to find that information. Follow the S6 manual,
                supervise inflation and seek appropriate assistance for a
                damaged or leaking tire.
              </p>
            </div>
          </div>
        </section>
      </RetailOfferPage>
    </article>
  );
}
