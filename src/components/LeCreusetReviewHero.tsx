import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { leCreusetMarkets } from "@/data/leCreusetMarkets";
import { withBasePath } from "@/lib/site";

export default function LeCreusetReviewHero({
  market,
}: {
  market: "ca" | "de";
}) {
  const isGerman = market === "de";
  const copy = isGerman
    ? {
        eyebrow: "Le Creuset Deutschland · Kaufberatung",
        title: "Le Creuset für Ihre Küche.",
        description:
          "Lohnt sich der Aufpreis? Für Schmorgerichte und das Servieren am Tisch kann Gusseisen eine gute Wahl sein. Vergleichen Sie Material, Form und Gewicht, bevor Sie Ihre Lieblingsfarbe wählen.",
        verdict:
          "Unser Fazit: ein vielseitiger Bräter statt eines Sets ohne klaren Einsatz.",
        cta: "Im deutschen Shop vergleichen",
        compare: "Zur Kaufentscheidung",
        note: "Unabhängige redaktionelle Einschätzung, kein eigener Praxistest. Kaufbuttons sind Affiliate-Links; Sie bestellen beim Händler.",
      }
    : {
        eyebrow: "Le Creuset Canada · Buying Guide",
        title: "Le Creuset, chosen for how you cook.",
        description:
          "Is the premium worth it? Enamelled cast iron makes the strongest case for frequent braises, stews and oven-to-table meals. Compare the shape, capacity and weight before choosing a colour.",
        verdict:
          "Our take: start with one versatile piece, not a set without a purpose.",
        cta: "Explore the Canadian store",
        compare: "Find your first piece",
        note: "Independent editorial guidance, not a hands-on product test. Purchase buttons are affiliate links; you order from the retailer.",
      };

  return (
    <section data-le-creuset-hero className="bg-[#1b2b27] text-white">
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div data-hero-copy className="min-w-0 px-5 py-8 sm:px-8 lg:py-12">
          <div className="mx-auto max-w-xl [overflow-wrap:anywhere]">
            <nav
              aria-label={
                isGerman ? "Land und Sprache" : "Country and language"
              }
              className="mb-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/80"
            >
              {isGerman ? (
                <span>Deutschland / Deutsch</span>
              ) : (
                <Link
                  href={leCreusetMarkets.de.path}
                  hrefLang="de-DE"
                  className="underline underline-offset-4"
                >
                  Deutschland / Deutsch
                </Link>
              )}
              {isGerman ? (
                <Link
                  href={leCreusetMarkets.ca.path}
                  hrefLang="en-CA"
                  className="underline underline-offset-4"
                >
                  Canada / English
                </Link>
              ) : (
                <span>Canada / English</span>
              )}
            </nav>
            <p className="text-sm font-semibold text-[#ffd54f]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {copy.description}
            </p>
            <p className="mt-5 flex items-start gap-2 border-l-2 border-[#ffd54f] pl-4 text-sm font-semibold leading-6 text-white">
              <Check className="mt-1 size-4 shrink-0 text-[#ffd54f]" />
              {copy.verdict}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button
                asChild
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal bg-[#e44f28] px-6 py-3 text-center font-bold text-white hover:bg-[#bb391c]"
              >
                <a
                  href={leCreusetMarkets[market].affiliateLink}
                  rel="sponsored"
                >
                  {copy.cta}
                  <ArrowRight className="size-4 shrink-0" />
                </a>
              </Button>
              <a
                href="#buying-decision"
                className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
              >
                {copy.compare}
                <ArrowRight className="size-4 shrink-0" />
              </a>
            </div>
            <p className="mt-5 max-w-lg text-xs leading-5 text-white/65">
              {copy.note}
            </p>
          </div>
        </div>
        <div
          data-hero-media
          className="relative min-w-0 aspect-[5/3] lg:aspect-auto lg:min-h-[540px]"
        >
          <Image
            src={withBasePath("/le-creuset-hero.jpg")}
            alt={
              isGerman
                ? "Le Creuset Bräter in Ofenrot auf einem Küchentisch"
                : "Flame Le Creuset Dutch oven on a kitchen table"
            }
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
