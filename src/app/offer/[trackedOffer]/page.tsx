import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RetailOfferPage from "@/components/RetailOfferPage";
import CpsOfferSources from "@/components/CpsOfferSources";
import { activeCpsOffers, findActiveCpsOffer } from "@/data/activeCpsOffers";
import { withBasePath } from "@/lib/site";

type PageProps = { params: Promise<{ trackedOffer: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return activeCpsOffers.map((offer) => ({ trackedOffer: offer.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { trackedOffer } = await params;
  const offer = findActiveCpsOffer(trackedOffer);
  if (!offer) notFound();
  return {
    title: offer.config.brand + " Buying Guide | BrandDragon",
    description: offer.config.description,
    alternates: { canonical: withBasePath("/offer/" + offer.slug) },
    openGraph: {
      title: offer.config.headline,
      description: offer.config.description,
      images: [withBasePath(offer.config.heroImage)],
    },
  };
}

export default async function TrackedOfferPage({ params }: PageProps) {
  const { trackedOffer } = await params;
  const offer = findActiveCpsOffer(trackedOffer);
  if (!offer) notFound();
  return (
    <RetailOfferPage config={offer.config}>
      <CpsOfferSources brand={offer.config.brand} sources={offer.sources} />
    </RetailOfferPage>
  );
}
