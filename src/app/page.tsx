import { reviews } from "@/data/reviews";
import { collections } from "@/data/collections";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Shirt, Sparkles, ArrowRight, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { leCreusetMarkets } from "@/data/leCreusetMarkets";
import { withBasePath } from "@/lib/site";

// Feature Selection
const mainFeature = reviews.find(r => r.slug === 'genspark') || reviews[0];
const subFeatures = [
  reviews.find(r => r.slug === 'nike-pegasus-40'),
  reviews.find(r => r.slug === 'ag1-athletic-greens'),
  reviews.find(r => r.slug === 'dyson-v15-detect')
].filter(Boolean);

const featuredReviewCards = [
  reviews.find(r => r.slug === 'genspark'),
  reviews.find(r => r.slug === 'shapellx'),
  reviews.find(r => r.slug === 'levis'),
  reviews.find(r => r.slug === 'vacations-by-marriott-bonvoy'),
  reviews.find(r => r.slug === 'norma-kamali'),
  reviews.find(r => r.slug === 'dents-gloves'),
  reviews.find(r => r.slug === 'victorias-secret'),
  reviews.find(r => r.slug === 'le-creuset'),
].filter(Boolean).map((review) => ({
  name: review!.title,
  label: review!.subCategory,
  rating: `${review!.rating.toFixed(1)}/5`,
  strength: review!.editorialVerdict,
  fit: review!.buyingAdvice,
  href: `/review/${review!.slug}`,
  image: review!.thumbnailUrl,
  cta: review!.slug === 'vacations-by-marriott-bonvoy' ? 'Read Marriott Review' : `Read ${review!.title} Review`,
  featured: review!.slug === 'genspark',
}));

const featuredReviewCopy: Record<string, { strength: string; fit: string; cta: string }> = {
  genspark: {
    strength: "AI workspace for slides, docs, research, calls, and finished business deliverables.",
    fit: "Best when you want to test one high-value AI workflow before subscribing.",
    cta: "Read Genspark Review",
  },
  shapellx: {
    strength: "Shapewear, bodysuits, swim, bras, and support pieces organized around fit and compression.",
    fit: "Best when you have a real outfit need and want to compare support levels.",
    cta: "Read Shapellx Review",
  },
  levis: {
    strength: "Classic denim, 501-style jeans, trucker jackets, tees, and everyday wardrobe staples.",
    fit: "Best when you want a familiar fit, wash, and sale-price check before buying denim.",
    cta: "Read Levi's Review",
  },
  "vacations-by-marriott-bonvoy": {
    strength: "Hotel + flight vacation package discovery with Marriott brand familiarity and points upside.",
    fit: "Best when you want to compare a real trip package before booking separately.",
    cta: "Read Marriott Review",
  },
  "norma-kamali": {
    strength: "Sculptural dresses, swim, bodysuits, jersey, and modern designer wardrobe pieces.",
    fit: "Best when the silhouette and occasion are the main reason to buy.",
    cta: "Read NORMA KAMALI Review",
  },
  "dents-gloves": {
    strength: "British leather gloves with cashmere, silk, touchscreen, driving, and Heritage options.",
    fit: "Best when material, hand feel, craftsmanship, and classic styling matter.",
    cta: "Read Dents Review",
  },
  "victorias-secret": {
    strength: "Bras, panties, lingerie, sleep, beauty, swim, activewear, clothing, and gift categories.",
    fit: "Best when you want several intimate and self-care categories in one store.",
    cta: "Read Victoria's Secret Review",
  },
  "le-creuset": {
    strength: "Colorful enameled cast iron, stoneware, stainless steel, and kitchen pieces chosen around how you cook.",
    fit: "Best when you want one long-term cookware workhorse and will choose material and size before color.",
    cta: "Read Canada Review",
  },
};

const featuredReviews = featuredReviewCards.map((card) => ({
  ...card,
  ...featuredReviewCopy[card.href.replace("/review/", "")],
  ...(card.href === leCreusetMarkets.ca.path ? {
    name: "Le Creuset Canada",
    label: "Canada / English",
    rating: "Buying guide",
    strength: "Canadian cookware guide: compare Dutch ovens, braisers and stoneware by the meals you make.",
    fit: "Check litre capacity, weight and the local Canadian store before buying.",
  } : {}),
})).concat([{
  name: "Le Creuset Deutschland",
  label: "Germany / Deutsch",
  rating: "Kaufberatung",
  strength: "German-language buying guide to cast-iron Bräter, stoneware and everyday cookware.",
  fit: "Compare materials, shapes and sizes, then check the German store's current selection.",
  href: leCreusetMarkets.de.path,
  image: withBasePath("/le-creuset-colors.jpg"),
  cta: "Read Germany Review",
  featured: false,
}]).sort((first, second) => {
  const firstIsLeCreuset = first.href.startsWith("/review/le-creuset");
  const secondIsLeCreuset = second.href.startsWith("/review/le-creuset");
  return Number(secondIsLeCreuset) - Number(firstIsLeCreuset);
});

const recentReviews = reviews.slice(8, 16); 

type FeaturedReviewCard = (typeof featuredReviews)[number];

function FeaturedReviewCard({ review }: { review: FeaturedReviewCard }) {
  const cardClassName = `group flex min-w-0 min-h-[280px] flex-col rounded-lg border p-5 transition-all ${
    review.featured
      ? "border-lime-300/45 bg-lime-300/10 shadow-2xl shadow-lime-950/20 hover:-translate-y-1 hover:bg-lime-300/15"
      : "border-white/10 bg-white/5 hover:bg-white/10"
  }`;

  const content = (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase text-blue-200">
          {review.label}
        </span>
        <span className="text-xs font-bold text-white/58">{review.rating}</span>
      </div>
      <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-lg bg-white/8">
        <Image
          src={review.image}
          alt={review.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h4 className="text-2xl font-serif font-bold leading-tight text-white">
        {review.name}
      </h4>
      <p className="mt-4 text-sm leading-6 text-white/72">{review.strength}</p>
      <p className="mt-3 text-sm leading-6 text-white/50">{review.fit}</p>
      <div className="mt-auto pt-6">
        <div
          className={`flex min-h-10 items-center justify-center gap-2 rounded-md px-3 py-2 text-center text-sm font-bold ${
            review.featured
              ? "bg-lime-300 text-[#07111f] group-hover:bg-lime-200"
              : "border border-white/15 text-white/70"
          }`}
        >
          {review.cta}
          {review.featured && <ArrowRight className="w-4 h-4" />}
        </div>
      </div>
    </>
  );

  return (
    <Link href={review.href} className={cardClassName}>
      {content}
    </Link>
  );
}

export default function Home() {
  return (
    <>
      {/* Editorial Hero Section */}
      <section className="relative pt-24 pb-12 overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter text-foreground leading-[0.9]">
              The Brand<span className="text-primary italic">Dragon.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-serif max-w-2xl mx-auto">
              Practical reviews and buying guides for everyday decisions. Compare the benefits, trade-offs and details that matter before you buy.
            </p>
          </div>

          {/* Main Feature Card */}
          <div className="group relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-2xl shadow-2xl cursor-pointer">
            <Link href={`/review/${mainFeature.slug}`} className="relative block w-full h-full">
                <Image
                  src={mainFeature.thumbnailUrl} 
                  alt={mainFeature.title}
                  fill
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-3xl text-white">
                  <Badge className="mb-4 bg-black/50 text-white backdrop-blur border-none hover:bg-white/30">
                    Featured AI Review
                  </Badge>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 leading-tight">
                    {mainFeature.title}
                  </h2>
                  <p className="text-lg md:text-xl text-white/90 line-clamp-2 mb-6 font-medium">
                    {mainFeature.editorialVerdict}
                  </p>
                  <Button size="lg" className="bg-white text-black hover:bg-white/90 border-none">
                    Read Full Review
                  </Button>
                </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2025 Collections Section (Magazine Covers) */}
      <section className="py-20 border-b border-border/50 bg-secondary/5">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold uppercase tracking-wider">2025 Curated Collections</h3>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {collections.map(col => (
              <Link key={col.id} href={`/collection/${col.slug}`} className="group relative overflow-hidden rounded-lg aspect-[3/4] block shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <Image 
                    src={col.heroImage} 
                    alt={col.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="mb-4 h-px w-12 bg-white/50 group-hover:w-full transition-all duration-500" />
                    <h4 className="font-serif font-bold text-3xl text-white mb-3 leading-none group-hover:text-primary-foreground transition-colors">
                      {col.title.split(":")[0]}
                    </h4>
                    <p className="text-sm text-white/70 line-clamp-2 font-medium tracking-wide uppercase">
                      {col.title.split(":")[1] || "Essential Guide"}
                    </p>
                    <div className="mt-6 flex items-center text-white/50 text-xs font-bold uppercase tracking-widest gap-2 group-hover:text-white transition-colors">
                      View Collection <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Market Sub-Features */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-2 mb-8">
            <Shirt className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-bold uppercase tracking-wider">Gear & Style</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {subFeatures.map((review: any) => (
              <Link key={review.id} href={`/review/${review.slug}`} className="group block space-y-4">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white shadow-sm border border-border/50 relative">
                    <Image 
                      src={review.thumbnailUrl} 
                      alt={review.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-bold shadow-sm">
                      ★ {review.rating.toFixed(1)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary uppercase mb-1">{review.subCategory}</div>
                    <h4 className="text-xl font-serif font-bold leading-tight group-hover:underline decoration-2 underline-offset-4">
                      {review.title}
                    </h4>
                    <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                      {review.editorialVerdict}
                    </p>
                  </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partner Reviews */}
      <section className="py-20 bg-[#0f172a] text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col gap-6 md:flex-row md:justify-between md:items-end mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2 text-blue-400">
                <ShoppingBag className="w-5 h-5" />
                <span className="font-bold uppercase tracking-wider">Featured Review Cards</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Find Your Next Everyday Favourite</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
                Compare what fits your needs across cookware, AI, fashion, travel and more. Le Creuset guides are available separately for Germany and Canada.
              </p>
            </div>
            <Button variant="outline" className="hidden md:flex bg-lime-300 text-[#07111f] border-lime-300 hover:bg-lime-200 hover:text-[#07111f]" asChild>
              <Link href="/review/shapellx">
                Compare Shapellx
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredReviews.map((review) => (
              <FeaturedReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* "Quick Hits" List */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
           <h3 className="text-2xl font-serif font-bold mb-8 border-b pb-4">More Reviews</h3>
           <div className="space-y-8">
             {recentReviews.map((review: any) => (
               <div key={review.id} className="flex gap-4 group items-start">
                  <div className="w-24 h-24 md:w-32 md:h-24 shrink-0 rounded-lg overflow-hidden bg-secondary relative">
                    <Image src={review.thumbnailUrl} alt={review.title} fill sizes="128px" className="object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <span className="font-bold text-primary uppercase">{review.mainCategory}</span>
                      <span>•</span>
                      <span>{review.subCategory}</span>
                    </div>
                    <Link href={`/review/${review.slug}`} className="text-lg font-bold font-serif hover:underline decoration-2 underline-offset-2 decoration-primary block mb-1">
                        {review.title}
                    </Link>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {review.editorialVerdict || "A comprehensive look at one of the most popular options in the category. See why we rated it highly."}
                    </p>
                  </div>
               </div>
             ))}
           </div>
           
           <div className="mt-12 text-center">
             <Button variant="outline" size="lg" asChild>
               <Link href="/category/market">Browse Full Archive</Link>
             </Button>
           </div>
        </div>
      </section>
    </>
  );
}
