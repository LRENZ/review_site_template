import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  CookingPot,
  Flame,
  Palette,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ProductConversionPopup, {
  type ProductConversionPopupConfig,
} from "@/components/ProductConversionPopup";
import { leCreusetMarkets } from "@/data/leCreusetMarkets";
import { withBasePath } from "@/lib/site";

const market = leCreusetMarkets.de;
const roundPotSource =
  "https://www.lecreuset.de/de_DE/p/runder-brater-aus-gusseisen/CI1177.html";

export const metadata: Metadata = {
  title:
    "Le Creuset Deutschland: Bräter & Kochgeschirr im Vergleich | BrandDragon",
  description:
    "Le Creuset Kaufberatung für Deutschland: Gusseisen, Steinzeug und Edelstahl vergleichen, die passende Größe finden und aktuelle Produkte im deutschen Shop ansehen.",
  alternates: {
    canonical: withBasePath(market.path),
    languages: {
      "de-DE": withBasePath(market.path),
      "en-CA": withBasePath(leCreusetMarkets.ca.path),
    },
  },
  openGraph: {
    title: "Le Creuset: das richtige Kochgeschirr für Ihre Küche",
    description: "Material, Form und Größe zuerst. Danach die Lieblingsfarbe.",
    locale: "de_DE",
    images: [withBasePath("/le-creuset-hero.jpg")],
  },
};

const popupConfig: ProductConversionPopupConfig = {
  locale: "de-DE",
  productId: "le-creuset-de",
  productName: "Le Creuset Deutschland",
  rating: "Kaufberatung",
  headline: "Schon das passende Material gefunden?",
  description:
    "Vergleichen Sie Bräter, Pfannen und Ofenformen im deutschen Le Creuset Shop. Größe, Gewicht und Pflege sind wichtiger als ein spontaner Farbwunsch.",
  bullets: [
    "Fassungsvermögen und Außenmaße prüfen",
    "Herdart, Deckelknopf und Pflegehinweise beachten",
    "Aktuellen Preis, Lieferzeit und Rückgabe im Shop prüfen",
  ],
  ctaLabel: "Zum deutschen Shop",
  ctaHref: market.affiliateLink,
  storageKey: "product-popup:le-creuset-de",
  banner: {
    eyebrow: "Le Creuset Deutschland",
    headline: "Erst das Gericht. Dann der passende Bräter.",
    description:
      "Aktuelle Größen, Farben und Verfügbarkeit beim Händler prüfen.",
  },
};

const materials = [
  {
    name: "Emailliertes Gusseisen",
    use: "Schmorgerichte, Eintöpfe, Braten und Brot",
    benefit: "Speichert Wärme; vom Herd auf den Tisch",
    check: "Hohes Gewicht, langsame Temperaturwechsel; schonend erhitzen",
  },
  {
    name: "Steinzeug",
    use: "Aufläufe, Gratins, Desserts und Servieren",
    benefit: "Glasierte Oberfläche und vielseitige Ofenformen",
    check:
      "Nicht direkt auf der Herdplatte verwenden; Temperaturschocks vermeiden",
  },
  {
    name: "Edelstahl",
    use: "Anbraten, Saucen und tägliches Kochen",
    benefit: "Eine Alternative, wenn Temperaturkontrolle im Vordergrund steht",
    check: "Materialaufbau und Herdkompatibilität am gewählten Modell prüfen",
  },
  {
    name: "Antihaft-Kochgeschirr",
    use: "Eier, Fisch und empfindliche Speisen",
    benefit: "Leichteres Ablösen des Garguts",
    check: "Beschichtung braucht passende Utensilien und sorgfältige Pflege",
  },
];

const categories = [
  {
    image: "/le-creuset-dutch-oven.png",
    alt: "Runder Le Creuset Bräter in Ofenrot",
    title: "Runder Bräter: der vielseitige Einstieg",
    body: "Für Eintöpfe, Suppen, Schmorgerichte und Brot. Entscheidend sind Fassungsvermögen, Platz auf dem Herd und das Gewicht des gefüllten Topfs.",
    note: "Sinnvoll, wenn ein Topf regelmäßig mehrere Aufgaben übernimmt.",
  },
  {
    image: "/le-creuset-stoneware.jpg",
    alt: "Rote Le Creuset Auflaufformen aus Steinzeug",
    title: "Steinzeug: direkt vom Ofen auf den Tisch",
    body: "Für Lasagne, Ofengemüse und Gratins kann eine passende Auflaufform sinnvoller sein als ein schwerer Bräter. Ofenfreigabe und Pflegehinweise gehören zur Auswahl.",
    note: "Sinnvoll für Backofen und Servieren, nicht für direktes Anbraten.",
  },
];

const faqs = [
  {
    question: "Lohnt sich ein Le Creuset Bräter?",
    answer:
      "Besonders dann, wenn Sie häufig schmoren, Eintöpfe kochen oder Brot backen und Gewicht sowie Pflege zum Alltag passen. Für schnelle Temperaturwechsel oder möglichst leichtes Kochgeschirr kann ein anderes Material die bessere Wahl sein.",
  },
  {
    question: "Welche Größe passt zu meiner Küche?",
    answer:
      "Vergleichen Sie Literangabe und Außenmaße mit einem Topf, den Sie bereits nutzen. Auf der geprüften Produktseite des runden Bräters werden beispielsweise 24 cm mit 4,2 l und 26 cm mit 5,3 l angegeben. Diese Werte gelten nicht pauschal für alle Kollektionen. Prüfen Sie die konkret gewählte Ausführung.",
  },
  {
    question: "Muss emailliertes Gusseisen eingebrannt werden?",
    answer:
      "Die emaillierte Oberfläche benötigt nicht das Einbrennen von unbeschichtetem Gusseisen. Befolgen Sie die Hinweise des konkreten Produkts, erhitzen Sie schrittweise und vermeiden Sie unnötige Überhitzung.",
  },
  {
    question: "Darf Steinzeug auf die Herdplatte?",
    answer:
      "Nein. Steinzeug ist kein Ersatz für einen Herdtopf. Verwenden Sie es nur für die auf der Produktseite freigegebenen Anwendungen und beachten Sie die Hinweise zu Temperaturwechseln.",
  },
  {
    question: "Gelten kanadische Angebote auch in Deutschland?",
    answer:
      "Nein, davon sollten Sie nicht ausgehen. Sortiment, Preise, Aktionen, Lieferung, Rückgabe und Garantiebedingungen können je nach Land abweichen. Die Kaufbuttons dieser Seite führen zum deutschen Shop über unseren Affiliate-Link.",
  },
  {
    question: "Wo prüfe ich Lieferung und Rückgabe?",
    answer:
      "Im deutschen Shop bei den aktuellen Liefer- und Rückgabebedingungen sowie im Warenkorb. Prüfen Sie Lieferadresse, Endpreis, Verfügbarkeit und Liefertermin vor der Bestellung. Wir nennen bewusst keine dauerhaft garantierten Rabatte oder Lieferfristen.",
  },
];

function ShopButton({
  label = "Zum deutschen Le Creuset Shop",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <Button
      asChild
      size="lg"
      className={`h-auto min-h-12 max-w-full whitespace-normal bg-[#e44f28] px-6 py-3 text-center font-bold text-white hover:bg-[#bb391c] ${className}`}
    >
      <a href={market.affiliateLink} rel="sponsored">
        {label}
        <ArrowRight className="size-4 shrink-0" />
      </a>
    </Button>
  );
}

export default function LeCreusetGermanyPage() {
  return (
    <>
      <main lang="de-DE" className="bg-[#f5f0e7] pb-24 text-[#1e2926] lg:pb-0">
        <section className="relative overflow-hidden bg-[#1b2b27] text-white">
          <div className="absolute inset-y-0 right-0 hidden w-[56%] lg:block">
            <Image
              src={withBasePath("/le-creuset-hero.jpg")}
              alt="Le Creuset Bräter in Ofenrot auf einem Küchentisch"
              fill
              priority
              sizes="56vw"
              className="object-cover"
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-6 lg:px-8 lg:pb-14">
            <nav
              aria-label="Land und Sprache"
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/80"
            >
              <span>Deutschland / Deutsch</span>
              <Link
                href={leCreusetMarkets.ca.path}
                hrefLang="en-CA"
                className="underline underline-offset-4"
              >
                Canada / English
              </Link>
            </nav>
            <div className="max-w-xl pt-12 lg:max-w-[42%] lg:py-16">
              <p className="text-sm font-semibold text-[#ffd54f]">
                BrandDragon Kaufberatung
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-[56px]">
                Le Creuset: passend zu Ihrer Küche.
              </h1>
              <p className="mt-5 text-lg leading-8 text-white/80">
                Ein Bräter fürs Sonntagsessen. Eine Form für den Auflauf. Finden
                Sie das Material und die Größe, die zu Ihren Gerichten passen,
                bevor Sie sich für eine Farbe entscheiden.
              </p>
              <div className="relative mt-6 aspect-[5/3] lg:hidden">
                <Image
                  src={withBasePath("/le-creuset-hero.jpg")}
                  alt="Orangefarbener Le Creuset Bräter in einer hellen Küche"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <ShopButton />
                <a
                  href="#vergleich"
                  className="inline-flex items-center gap-2 font-semibold underline underline-offset-4"
                >
                  Materialien vergleichen
                  <ArrowRight className="size-4" />
                </a>
              </div>
              <p className="mt-5 text-xs leading-5 text-white/65">
                Unabhängige Kaufberatung mit Affiliate-Links. Bestellung und
                Bezahlung erfolgen beim Händler. Kein eigener Praxistest.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-[#d8cfc2] bg-white">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-7 sm:grid-cols-3">
            {[
              {
                icon: CookingPot,
                title: "Nach Gericht wählen",
                body: "Schmoren, Braten oder Backen?",
              },
              {
                icon: Scale,
                title: "Maße vergleichen",
                body: "Liter, Durchmesser und Gewicht prüfen.",
              },
              {
                icon: Palette,
                title: "Im DE-Shop ansehen",
                body: "Aktuelle Farben und Verfügbarkeit.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-3">
                <Icon className="mt-1 size-6 shrink-0 text-[#c9401c]" />
                <div>
                  <h2 className="font-bold">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-[#626d68]">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold text-[#a32d19]">
                Unsere Einordnung
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Ein gutes Einzelstück ist oft sinnvoller als ein großes Set.
              </h2>
              <p className="mt-5 leading-8 text-[#626d68]">
                Le Creuset bietet emailliertes Gusseisen, Steinzeug, Edelstahl
                und Antihaft-Kochgeschirr. Der Mehrwert hängt davon ab, wie oft
                Sie ein Stück wirklich verwenden. Beim Gusseisen sprechen
                Wärmespeicherung und Ofen-zu-Tisch-Einsatz dafür; Preis und
                Gewicht gehören zur ehrlichen Abwägung.
              </p>
              <div className="mt-6 flex gap-3">
                <Flame className="mt-1 shrink-0 text-[#0d7a70]" />
                <p className="leading-7">
                  Für Schmorgerichte ist gleichmäßiges, geduldiges Garen ein
                  guter Ausgangspunkt. Für Ihre Wahl zählen auch Griffkomfort,
                  Stauraum und die Pflegeanleitung.
                </p>
              </div>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
              <Image
                src={withBasePath("/le-creuset-colors.jpg")}
                alt="Le Creuset Kochgeschirr in verschiedenen Farben"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Zwei Küchenhelfer. Unterschiedliche Aufgaben.
            </h2>
            <div className="mt-8 grid gap-7 md:grid-cols-2">
              {categories.map((item) => (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-lg border border-[#d8cfc2]"
                >
                  <div className="relative aspect-[3/2] bg-[#f4f2ed]">
                    <Image
                      src={withBasePath(item.image)}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain p-4"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-[#626d68]">{item.body}</p>
                    <p className="mt-4 border-t border-[#d8cfc2] pt-4 text-sm leading-6">
                      {item.note}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8">
              <ShopButton label="Aktuelles Sortiment ansehen" />
            </div>
          </div>
        </section>

        <section
          id="vergleich"
          className="scroll-mt-24 bg-[#1b2b27] px-5 py-14 text-white md:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Material vor Farbe: der Vergleich.
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-white/75">
              Die Kategorien erfüllen unterschiedliche Aufgaben. Die konkrete
              Ausstattung und alle Temperaturgrenzen entnehmen Sie dem
              jeweiligen Produkt.
            </p>
            <div
              role="region"
              aria-label="Materialvergleich, horizontal scrollbar"
              tabIndex={0}
              className="mt-8 overflow-x-auto rounded-lg border border-white/25 bg-white text-[#1e2926]"
            >
              <table className="w-full min-w-[820px] text-left text-sm">
                <caption className="sr-only">
                  Einsatz, Stärken und Einschränkungen verschiedener
                  Kochgeschirr-Materialien
                </caption>
                <thead className="bg-[#dce9e4]">
                  <tr>
                    {[
                      "Material",
                      "Geeignet für",
                      "Stärke",
                      "Vor dem Kauf beachten",
                    ].map((label) => (
                      <th key={label} scope="col" className="p-5">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {materials.map((row) => (
                    <tr
                      key={row.name}
                      className="border-t border-[#d8cfc2] align-top"
                    >
                      <th scope="row" className="p-5">
                        {row.name}
                      </th>
                      <td className="p-5 leading-6">{row.use}</td>
                      <td className="p-5 leading-6">{row.benefit}</td>
                      <td className="p-5 leading-6 text-[#626d68]">
                        {row.check}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="px-5 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold sm:text-4xl">
              So wählen Sie Ihren Bräter.
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Vom Gericht ausgehen",
                  body: "Rund für vielseitiges Kochen, oval für längere Braten, flach für Gerichte mit größerer Bratfläche. Wählen Sie nach Ihren häufigsten Rezepten.",
                },
                {
                  title: "Größe und Gewicht prüfen",
                  body: "Vergleichen Sie Liter und Außenmaße mit vorhandenem Kochgeschirr. Rechnen Sie Speisen und Deckel zum Gewicht hinzu und prüfen Sie Ofen sowie Stauraum.",
                },
                {
                  title: "Das genaue Modell prüfen",
                  body: "Herdart, Griff und Knopf, Pflege, Lieferbarkeit und Rückgabe gelten für die ausgewählte Ausführung. Prüfen Sie den Endpreis in Euro und die Lieferung an Ihre Adresse.",
                },
              ].map((step) => (
                <div
                  key={step.title}
                  className="border-t-2 border-[#0d7a70] pt-5"
                >
                  <Check className="text-[#0d7a70]" />
                  <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-[#626d68]">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Häufige Fragen</h2>
              <p className="mt-4 leading-7 text-[#626d68]">
                Was vor der Entscheidung für Material, Größe und Farbe wichtig
                ist.
              </p>
            </div>
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-7 text-[#626d68]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="bg-[#ffd54f] px-5 py-14">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                Finden Sie das Stück, das Sie wirklich nutzen.
              </h2>
              <p className="mt-4 leading-7">
                Vergleichen Sie aktuelle Größen, Farben und Preise im deutschen
                Le Creuset Shop. Prüfen Sie dort auch Lieferzeit und
                Rückgabebedingungen.
              </p>
            </div>
            <ShopButton
              label="Jetzt im DE-Shop vergleichen"
              className="shrink-0 bg-[#1b2b27] hover:bg-[#30443e]"
            />
          </div>
        </section>

        <section className="bg-white px-5 py-8">
          <div className="mx-auto max-w-6xl text-sm leading-7 text-[#626d68]">
            <h2 className="flex items-center gap-2 font-bold text-[#1e2926]">
              <BookOpen className="size-5" />
              Quellen und Einordnung
            </h2>
            <p className="mt-2">
              Geprüft am 7. Dezember 2026:{" "}
              <a href={market.store} className="underline underline-offset-4">
                Le Creuset Deutschland
              </a>{" "}
              und{" "}
              <a href={roundPotSource} className="underline underline-offset-4">
                Produktangaben zum runden Bräter
              </a>
              . Diese Seite ist eine unabhängige redaktionelle Kaufberatung und
              kein eigener Produkttest. Verbindlich sind die aktuellen Angaben
              und Bedingungen des Händlers.
            </p>
            <Link
              href={leCreusetMarkets.ca.path}
              hrefLang="en-CA"
              className="mt-3 inline-block font-semibold underline underline-offset-4"
            >
              Shopping in Canada? Read the English guide.
            </Link>
          </div>
        </section>
      </main>
      <div
        lang="de-DE"
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-white/95 p-3 shadow-xl backdrop-blur lg:hidden"
      >
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">Le Creuset DE</p>
            <p className="text-xs text-[#626d68]">Größen &amp; Farben prüfen</p>
          </div>
          <ShopButton label="Zum Shop" className="shrink-0" />
        </div>
      </div>
      <div lang="de-DE">
        <ProductConversionPopup config={popupConfig} />
      </div>
    </>
  );
}
