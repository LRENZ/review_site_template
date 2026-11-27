import { BookOpen, ExternalLink } from "lucide-react";

type Source = { label: string; href: string };

export default function CpsOfferSources({ brand, sources }: { brand: string; sources: Source[] }) {
  return (
    <section className="border-b border-[#d7dfda] bg-white py-10">
      <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-[1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-bold"><BookOpen className="size-5 text-[#38584d]" />Based on merchant information</div>
          <p className="mt-3 text-sm leading-6 text-[#596269]">Product imagery and brand details come from {brand}. Checked November 27, 2026. Our comparisons and buying suggestions are editorial guidance; we have not tested these products.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {sources.map((source) => (
            <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#38584d] underline underline-offset-4">{source.label}<ExternalLink className="size-4 shrink-0" /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
