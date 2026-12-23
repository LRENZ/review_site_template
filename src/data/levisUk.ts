import type { RetailOfferPageConfig } from "@/components/RetailOfferPage";

export const levisUkAffiliateLink =
  "https://www.linkhaitao.com/index.php?mod=lhdeal&track=8b54eqCla6zXea2l4puXoWV5WJetfDvZdGBCk2mYydxs7MrUxKurpfYIRfT3CNFNkCz73RaPi0pM4B_bPW7MSp8TxGTYsCKi08xlInw_c_c&new=https%3A%2F%2Fwww.levi.com%2F";

export const levisUkConfig: RetailOfferPageConfig = {
  brand: "Levi's UK",
  region: "United Kingdom",
  category: "Denim buying guide",
  badges: ["United Kingdom / English"],
  headline: "Levi's UK: find your fit.",
  description:
    "A straight-leg favourite, a slimmer silhouette or a roomier everyday pair? Compare fit, fabric and length before choosing your next jeans, then check current UK availability and prices.",
  affiliateLink: levisUkAffiliateLink,
  referrerPolicy: "unsafe-url",
  ctaLabel: "Shop Levi's UK",
  heroImage: "/levis-uk-denim.jpg",
  heroAlt: "Levi's UK campaign showing two different denim silhouettes",
  unoptimizedImages: true,
  containImages: true,
  accent: "#b52632",
  accentDark: "#263e49",
  accentSoft: "#e7edf0",
  heroBackground: "#263e49",
  highlights: [
    {
      value: "Fit first",
      label: "Compare rise, leg shape and the intended silhouette",
    },
    {
      value: "Measure",
      label: "Check waist, seat and inside leg against the UK guide",
    },
    {
      value: "UK checkout",
      label: "Confirm GBP pricing, delivery and returns",
    },
  ],
  sectionEyebrow: "Our editorial take",
  sectionTitle: "Buy the pair you will wear on repeat.",
  sectionBody:
    "Levi's is a useful starting point for recognisable denim fits and casual layers. Its UK shop includes 501 Original, 511 Slim, loose and baggy styles, plus Trucker and Sherpa jackets. The value is clearest when the actual cut, material and price match a gap in your wardrobe, not simply because the label is familiar.",
  features: [
    {
      eyebrow: "The upside",
      title: "A clear starting point",
      body: "Named fit families help narrow a large denim selection. Start with the silhouette you want, then compare the current wash, dimensions and product details.",
    },
    {
      eyebrow: "The trade-off",
      title: "The fit name is not everything",
      body: "Fabric blend, stretch, rise and finish can change how a pair feels. Do not assume every wash of a familiar fit will feel identical.",
    },
    {
      eyebrow: "The value check",
      title: "Judge the final order",
      body: "A lower price is only useful if the size, wash and fabric work for you. Review the GBP total, delivery charge and current return eligibility before paying.",
    },
  ],
  categories: [
    {
      image: "/levis-uk-denim.jpg",
      alt: "Levi's UK jeans styled with everyday tops",
      eyebrow: "Jeans",
      title: "Choose a silhouette, then a wash",
      body: "Start with straight, slim, loose, wide-leg or another cut you already know you will wear. Compare rise, inside leg and fabric composition on the selected listing rather than choosing from a photo alone.",
      bestFor: "replacing a favourite pair or deliberately trying a new shape",
    },
    {
      image: "/levis-uk-outerwear.jpg",
      alt: "Levi's UK campaign photograph of a denim Sherpa jacket",
      eyebrow: "Trucker and Sherpa jackets",
      title: "Leave room for your real layers",
      body: "Compare shoulders, chest, sleeve length, lining and the listed fit. Think about whether you will wear the jacket over a tee or a thicker jumper; the image illustrates a style, not a promise of current stock.",
      bestFor: "a casual outer layer that fits the clothes you already wear",
    },
  ],
  comparisonTitle: "Which denim direction fits your wardrobe?",
  comparisonBody:
    "A practical starting point for browsing the men's fit families shown on the UK shop. Women's and other collections have their own cuts and size guidance. Verify the exact product rather than transferring these labels across every range.",
  comparisonColumns: ["501 Original", "511 Slim", "Loose / baggy styles"],
  comparisonRows: [
    {
      label: "Start here for",
      brand: "An original straight-leg direction",
      alternative: "A slimmer everyday silhouette",
      marketplace: "More room and a relaxed visual shape",
    },
    {
      label: "Compare closely",
      brand: "Rise, fabric, closure and inside leg",
      alternative: "Seat, thigh room, leg opening and stretch",
      marketplace: "Rise, volume, length and how the hem sits",
    },
    {
      label: "Do not assume",
      brand: "Every 501 variation has identical measurements",
      alternative: "Slim means the same thing as skinny",
      marketplace: "A roomier cut removes the need to measure",
    },
    {
      label: "Useful next step",
      brand: "Compare with a straight pair you own",
      alternative: "Measure a comfortable slim pair",
      marketplace: "Decide how much extra volume you want",
    },
  ],
  stepsTitle: "Three checks before a pair earns its place.",
  stepsBody:
    "Use the official UK size chart alongside your own measurements and the selected product description.",
  steps: [
    {
      number: "01",
      title: "Measure the fit you want",
      body: "Check waist, seat and inside leg using the retailer's measuring guidance. A pair you own can help compare shape, but do not confuse a garment measurement with a body-size chart.",
    },
    {
      number: "02",
      title: "Read the exact listing",
      body: "Check the style, rise, leg shape, fabric blend and stretch. Review model sizing and garment measurements where available, especially when changing silhouettes.",
    },
    {
      number: "03",
      title: "Check the UK order",
      body: "Confirm size and wash, GBP checkout total, delivery to your postcode, returns and any promotion exclusions. Read the care instructions before the first wash.",
    },
  ],
  choose: [
    "You want named denim fits and a recognisable casualwear range.",
    "You can compare measurements and fabric details before ordering.",
    "You are buying for an actual outfit or wardrobe gap.",
  ],
  check: [
    "Rise, inside leg, leg opening and fabric composition.",
    "The specific size, wash and product's fit notes.",
    "UK checkout total, delivery and return eligibility.",
  ],
  skip: [
    "The measurements or material do not fit your needs.",
    "You are relying only on a familiar size label.",
    "A discount is the only reason to add another pair.",
  ],
  faqs: [
    {
      question: "Should I choose my usual UK clothing size?",
      answer:
        "Use the chart for the category and the selected item. Denim waist and length labels, women's clothing sizes and top sizes are not interchangeable. Check your measurements and the retailer's guidance.",
    },
    {
      question: "Are all 501 jeans identical?",
      answer:
        "No blanket assumption is reliable. The UK shop lists multiple 501 variations. Compare the actual cut, material, stretch, rise, closure and length on the product you select.",
    },
    {
      question: "Is 511 Slim the same as a skinny fit?",
      answer:
        "They are separate browsing directions on the UK shop. Compare the silhouette, leg opening and product details instead of treating the names as identical.",
    },
    {
      question: "Does a denim jacket fit over a jumper?",
      answer:
        "That depends on the size and cut. Compare chest, shoulders, sleeves, lining and fit notes, and allow for the layer you actually intend to wear underneath.",
    },
    {
      question: "Are promotions and free delivery guaranteed?",
      answer:
        "No. Offers, exclusions, minimum spends, membership conditions and delivery options can change. Check the current UK store and final checkout rather than assuming every item qualifies.",
    },
    {
      question: "What should I check about returns?",
      answer:
        "Read the current UK policy for eligibility, deadlines, item condition, labels, return method and any charges or exclusions. Keep the order information and review the terms before buying.",
    },
  ],
  finalTitle: "Find the fit. Check the fabric. Make it yours.",
  finalBody:
    "Open Levi's UK to compare the current jeans, jackets and everyday layers. Choose the pair that earns repeat wear, then confirm the local price and terms.",
  popup: {
    locale: "en-GB",
    productId: "levis-uk",
    productName: "Levi's UK",
    rating: "UK denim guide",
    headline: "One good fit is a better starting point.",
    description:
      "Compare current UK styles, sizes and washes before you decide. Your measurements and the exact fabric description matter more than a familiar size label.",
    bullets: [
      "Check rise, inside leg and fabric blend",
      "Compare the exact fit and wash",
      "Confirm the UK price, delivery and returns",
    ],
    ctaLabel: "Shop Levi's UK",
    ctaHref: levisUkAffiliateLink,
    referrerPolicy: "unsafe-url",
    storageKey: "product-popup:levis-uk",
    disclosure:
      "Independent buying guide. We may earn a commission from qualifying purchases.",
    banner: {
      eyebrow: "Levi's UK buying guide",
      headline: "Your fit, fabric and UK checkout check.",
      description: "Compare current styles and availability at the retailer.",
    },
  },
};
