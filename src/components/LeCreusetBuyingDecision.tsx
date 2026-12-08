import { ArrowRight, Check, Minus } from "lucide-react";
import { leCreusetMarkets } from "@/data/leCreusetMarkets";

const content = {
  de: {
    title: "Welches Stück passt zu Ihrem Alltag?",
    intro:
      "Unsere Empfehlung richtet sich nach dem Einsatz, nicht nach einer Rabattzahl. Vergleichen Sie zuerst drei Gerichte, die Sie regelmäßig kochen, mit dem vorhandenen Kochgeschirr.",
    strengths: [
      "Wärmespeicherung für langsames Garen",
      "Emaillierte Oberfläche ohne Einbrennroutine wie bei rohem Gusseisen",
      "Vom Herd oder Backofen direkt auf den Tisch, je nach Produktfreigabe",
    ],
    limits: [
      "Anschaffungspreis und Gewicht müssen zum Alltag passen",
      "Kein Ersatz für jedes leichte oder schnell reagierende Kochgeschirr",
      "Emaille braucht sorgfältiges Erhitzen und Schutz vor Temperaturschocks",
    ],
    good: "Das spricht dafür",
    watch: "Die ehrlichen Einschränkungen",
    columns: ["Sie kochen oft …", "Damit beginnen", "Warum / was prüfen?"],
    rows: [
      [
        "Suppen, Eintöpfe und Schmorgerichte",
        "Runder Bräter",
        "Ein vielseitiger Ausgangspunkt. Literangabe, Gewicht mit Inhalt und Ofenplatz vergleichen.",
      ],
      [
        "Pfannengerichte und flaches Schmoren",
        "Flacher Bräter oder Profitopf",
        "Mehr Fläche für Bräunen und Rühren. Nutzfläche und Tiefe mit Ihren Rezepten abgleichen.",
      ],
      [
        "Lasagne, Gratins und Ofengemüse",
        "Steinzeug-Auflaufform",
        "Für Backen und Servieren statt direktem Anbraten. Nicht auf die Herdplatte stellen.",
      ],
      [
        "Eier, schnelle Saucen und leichte Alltagsgerichte",
        "Vorhandene Pfanne oder anderes Material prüfen",
        "Ein schwerer Gusseisenbräter ist nicht automatisch die beste erste Anschaffung.",
      ],
    ],
    valueTitle: "Der bessere Preisvergleich: das passende Einzelstück.",
    value:
      "Vergleichen Sie dasselbe Material, Fassungsvermögen, Deckel und Zubehör. Ein größeres Set ist nur dann ein Vorteil, wenn Sie die enthaltenen Teile wirklich nutzen. Prüfen Sie im deutschen Shop den Endpreis in Euro, Lieferkosten und die Rückgabebedingungen.",
    cta: "Passende Modelle im DE-Shop ansehen",
  },
  ca: {
    title: "Which piece deserves a place in your kitchen?",
    intro:
      "Our recommendation starts with the meals, not a discount percentage. Match three dishes you make regularly with the cookware you already own before deciding what is missing.",
    strengths: [
      "Heat retention for patient, steady cooking",
      "An enamelled surface without a bare-iron seasoning routine",
      "Cooking and serving in the same piece, within its approved uses",
    ],
    limits: [
      "The upfront price and filled weight need to work for you",
      "Not a substitute for every lightweight or responsive pan",
      "Enamel still needs careful heating and protection from thermal shock",
    ],
    good: "Reasons to choose it",
    watch: "Trade-offs that matter",
    columns: ["You cook …", "Start by comparing", "Why / what to check"],
    rows: [
      [
        "Soups, stews and slow braises",
        "A round Dutch oven",
        "A versatile starting point. Compare litres, filled weight and the space in your oven.",
      ],
      [
        "Shallow braises and one-pan meals",
        "A braiser",
        "A wider cooking surface for browning and stirring. Match the base area and depth to your recipes.",
      ],
      [
        "Lasagne, gratins and baked vegetables",
        "A stoneware baking dish",
        "Designed for oven-to-table cooking rather than stovetop searing. Do not use stoneware on a burner.",
      ],
      [
        "Eggs, quick sauces and lightweight cooking",
        "Your existing pan or another material",
        "A heavy cast-iron Dutch oven is not automatically the most useful first purchase.",
      ],
    ],
    valueTitle: "Compare the right piece, not just the biggest discount.",
    value:
      "Compare like-for-like material, litre capacity, lid and included accessories. A set is only better value if you will use its pieces. Confirm the final Canadian-dollar total, taxes, delivery to your postal code and return eligibility on the Canadian store.",
    cta: "Compare current Canadian cookware",
  },
};

export default function LeCreusetBuyingDecision({
  market,
}: {
  market: "de" | "ca";
}) {
  const copy = content[market];
  return (
    <section
      id="buying-decision"
      className="scroll-mt-24 bg-white px-5 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#626d68]">{copy.intro}</p>
        <div className="mt-7 grid gap-7 md:grid-cols-2">
          {[
            { title: copy.good, points: copy.strengths, Icon: Check },
            { title: copy.watch, points: copy.limits, Icon: Minus },
          ].map(({ title, points, Icon }) => (
            <div key={title} className="min-w-0 border-t border-[#cad8d2] pt-5">
              <h3 className="text-xl font-bold">{title}</h3>
              <ul className="mt-4 space-y-3">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-6 text-[#626d68]"
                  >
                    <Icon className="mt-1 size-4 shrink-0 text-[#0d7a70]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          role="region"
          aria-label={
            market === "de"
              ? "Kochgeschirr nach Gericht vergleichen"
              : "Compare cookware by meal"
          }
          tabIndex={0}
          className="mt-8 overflow-x-auto rounded-lg border border-[#cad8d2]"
        >
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-[#e8efeb]">
              <tr>
                {copy.columns.map((column) => (
                  <th scope="col" key={column} className="p-4">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.rows.map(([meal, piece, check]) => (
                <tr key={meal} className="border-t border-[#cad8d2] align-top">
                  <th scope="row" className="p-4 leading-6">
                    {meal}
                  </th>
                  <td className="p-4 font-semibold leading-6">{piece}</td>
                  <td className="p-4 leading-6 text-[#626d68]">{check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 border-l-2 border-[#0d7a70] pl-5">
          <h3 className="text-xl font-bold">{copy.valueTitle}</h3>
          <p className="mt-3 max-w-3xl leading-7 text-[#626d68]">
            {copy.value}
          </p>
          <a
            href={leCreusetMarkets[market].affiliateLink}
            rel="sponsored"
            className="mt-5 inline-flex max-w-full items-center gap-3 rounded-md bg-[#c9401c] px-5 py-3 text-sm font-bold leading-6 text-white hover:bg-[#a33013]"
          >
            {copy.cta}
            <ArrowRight className="size-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
