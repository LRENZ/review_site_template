import type { RetailOfferPageConfig } from "@/components/RetailOfferPage";

type CpsOfferInput = {
  slug: string;
  sources: { label: string; href: string }[];
  config: Omit<RetailOfferPageConfig, "popup">;
};

function withConversionPopup(offer: CpsOfferInput) {
  const { config, slug } = offer;
  return {
    ...offer,
    config: {
      ...config,
      popup: {
        productId: slug,
        productName: config.brand,
        rating: config.category,
        headline: config.finalTitle,
        description: config.finalBody,
        bullets: config.check,
        ctaLabel: config.ctaLabel,
        ctaHref: config.affiliateLink,
        storageKey: `product-popup:${slug}`,
        banner: {
          eyebrow: config.brand + " buying guide",
          headline: config.sectionTitle,
          description: "Check the current selection and product details before ordering.",
        },
      },
    } satisfies RetailOfferPageConfig,
  };
}

export const activeCpsOffers = [
  withConversionPopup({
    slug: "evry-jewels",
    sources: [
      { label: "EVRY JEWELS catalogue", href: "https://evryjewels.com/" },
      { label: "Waterproof collection", href: "https://evryjewels.com/collections/waterproof-jewelry" },
    ],
    config: {
      brand: "EVRY JEWELS",
      brandLogo: "/evry-jewels-logo.png",
      region: "US / Canada",
      category: "Everyday jewellery",
      badges: ["Necklaces / Earrings / Rings"],
      headline: "EVRY JEWELS: find your everyday stack.",
      description: "Build a jewellery look around the pieces you actually wear. Compare necklaces, earrings, rings, and personalised options by finish, dimensions, and material before choosing your next favourite.",
      affiliateLink: "https://ecomclik.com/?a=1001796&c=425792&co=364144&mt=20",
      ctaLabel: "Explore EVRY JEWELS",
      heroImage: "/evry-jewels-hero.jpg",
      heroAlt: "Official EVRY JEWELS necklace collection photograph",
      unoptimizedImages: true,
      containImages: true,
      accent: "#b22550",
      accentDark: "#293f3b",
      accentSoft: "#f5e7ec",
      heroBackground: "#293f3b",
      highlights: [
        { value: "Layer", label: "Choose necklace lengths that work together" },
        { value: "Coordinate", label: "Compare earrings, rings, and bracelet finishes" },
        { value: "Personalise", label: "Check custom details and production timing" },
      ],
      sectionEyebrow: "Start with your own style",
      sectionTitle: "A small set of pieces. More ways to wear them.",
      sectionBody: "EVRY JEWELS offers fashion jewellery, accessories, personalised pieces, and a separately labelled waterproof collection. A practical shortlist begins with one everyday piece, then adds a complementary length, shape, or finish.",
      features: [
        { eyebrow: "Necklines", title: "Let the length do the layering", body: "Measure a chain you already like. Leave enough separation between pendants, and check both the stated length and any extender before pairing necklaces." },
        { eyebrow: "Materials", title: "Read the exact product description", body: "A gold-colour finish does not establish solid-gold content. Check the base metal, plating, closure, and care instructions for the specific item, especially if you have known sensitivities." },
        { eyebrow: "Gifting", title: "Make custom details deliberate", body: "Confirm spelling, initials, dates, font, and finish before ordering a personalised piece. Allow for production as well as shipping, and read its return eligibility." },
      ],
      categories: [
        { image: "/evry-jewels-hero.jpg", alt: "EVRY JEWELS layered necklace styling", eyebrow: "Necklaces", title: "Choose an anchor, then add a layer", body: "Compare pendant size, chain thickness, length, and clasp. A simple chain and a longer pendant can create contrast without requiring a whole new set.", bestFor: "daily jewellery, layering, and a considered small gift" },
        { image: "/evry-jewels-detail.jpg", alt: "EVRY JEWELS earring collection photograph", eyebrow: "Earrings and finishing pieces", title: "Match scale and finish to your routine", body: "Look at hoop diameter, drop length, fastening, and listed weight where available. Check whether the listing is for a pair, a single earring, or a set.", bestFor: "finishing an outfit or coordinating with a favourite necklace" },
      ],
      comparisonTitle: "Which jewellery purchase fits the occasion?",
      comparisonBody: "Compare the purpose and product details, rather than treating all jewellery categories as interchangeable.",
      comparisonColumns: ["Fashion jewellery", "Personalised jewellery", "Fine jewellery"],
      comparisonRows: [
        { label: "Primary appeal", brand: "Style variety and coordinating everyday looks", alternative: "A name, initial, date, or personal detail", marketplace: "Specified precious metals and stones" },
        { label: "Check first", brand: "Base metal, finish, dimensions, and care", alternative: "Custom text, preview, production time, and returns", marketplace: "Metal fineness, stone details, documentation, and service" },
        { label: "Best purchase plan", brand: "Start with one versatile piece or a coordinated set", alternative: "Order only after reviewing each custom detail", marketplace: "Compare specifications with a specialist" },
      ],
      stepsTitle: "Build a stack without the guesswork.",
      stepsBody: "Use measurements and product descriptions to turn a saved look into a wearable combination.",
      steps: [
        { number: "01", title: "Choose the piece you will wear most", body: "Start with a necklace, hoops, bracelet, or ring that fills a clear gap. Decide on finish and scale before opening more categories." },
        { number: "02", title: "Measure and compare", body: "Check chain length, pendant dimensions, ring size, and earring diameter against something you own. Product photos alone cannot establish scale." },
        { number: "03", title: "Review materials and checkout", body: "Read item-level care, custom production terms, dispatch estimate, shipping destination, and return eligibility. Confirm the final cart total." },
      ],
      choose: ["You want versatile fashion jewellery and layering options.", "You can compare sizes with jewellery you already own.", "You will check the material and care requirements."],
      check: ["Exact dimensions, finish, and base material.", "Whether you are buying a pair, a single, or a set.", "Personalisation, delivery, and return eligibility."],
      skip: ["You require a precious-metal specification the listing does not provide.", "The material is unsuitable for a known sensitivity.", "A custom item cannot arrive before the gift date."],
      faqs: [
        { question: "Is every EVRY JEWELS item waterproof?", answer: "The site has a separately labelled waterproof collection. Do not apply that description to every item; check the exact product and follow its care instructions." },
        { question: "Does a gold finish mean solid gold?", answer: "No. Colour alone does not tell you the metal composition. Read the base-material and plating description on the product page." },
        { question: "What should I check when buying earrings?", answer: "Check fastening, diameter or drop length, listed materials, quantity, and any weight information. The photo may not show the item's actual scale." },
        { question: "Can I return personalised jewellery?", answer: "Review the current custom-item terms before ordering. Personalisation can affect cancellation and return eligibility, and production adds to the delivery timeline." },
        { question: "Will a current promotion apply to my cart?", answer: "Verify the offer conditions and final checkout total on the merchant site. Product exclusions, order requirements, and promotions can change." },
      ],
      finalTitle: "Choose one piece you love. Build from there.",
      finalBody: "Explore the current EVRY JEWELS selection and compare dimensions, materials, finishes, delivery, and returns for your shortlist.",
    },
  }),
  withConversionPopup({
    slug: "aeropostale",
    sources: [
      { label: "Aéropostale official store", href: "https://www.aeropostale.com/" },
      { label: "Official size charts", href: "https://www.aeropostale.com/size-charts/size-charts.html" },
      { label: "Shipping and returns help", href: "https://www.aeropostale.com/customer-service/cs-landing.html" },
    ],
    config: {
      brand: "Aéropostale",
      region: "United States",
      category: "Denim and casualwear",
      badges: ["Jeans / Hoodies / Everyday layers"],
      headline: "Aéropostale: your next everyday outfit.",
      description: "Refresh the jeans, hoodies, tees, and layers you reach for most. Start with fit and fabric, then compare the current colours and styles on the US store.",
      affiliateLink: "https://www.linkhaitao.com/index.php?mod=lhdeal&track=6dde67rpQ4eWEPhpyknfAAwffBw_aX0nLE3pYEYa116GrRXvjGKQx4Sql_a_b3nJ5ywG4kVdyYnZqytDAsZFxoPaquv8AZz_bZwOMO6dyA_c_c&new=http%3A%2F%2Fwww.aeropostale.com",
      ctaLabel: "Shop Aéropostale",
      heroImage: "/aeropostale-hero.jpg",
      heroAlt: "Official Aéropostale denim collection photograph",
      unoptimizedImages: true,
      containImages: true,
      accent: "#b53037",
      accentDark: "#263e49",
      accentSoft: "#e6eef1",
      heroBackground: "#263e49",
      highlights: [
        { value: "Denim", label: "Compare rise, leg shape, inseam, and stretch" },
        { value: "Layers", label: "Hoodies, sweatshirts, tees, and casual outfits" },
        { value: "Fit", label: "Use the size chart for the relevant category" },
      ],
      sectionEyebrow: "A useful wardrobe refresh",
      sectionTitle: "Buy the outfit you will repeat.",
      sectionBody: "Aéropostale focuses on casual clothing, including denim, graphic tees, hoodies, sweats, and seasonal layers. Its size charts and product descriptions are useful starting points for comparing an outfit with clothes that already fit.",
      features: [
        { eyebrow: "Fit", title: "Get the jeans right first", body: "Choose rise, leg shape, and inseam before wash. Compare the fabric blend and stretch with an existing pair that feels comfortable." },
        { eyebrow: "Comfort", title: "Decide how the layer should sit", body: "A fitted tee and an oversized hoodie serve different roles. Check category sizing, model notes, materials, and any fit description on the exact listing." },
        { eyebrow: "Value", title: "Judge the whole cart", body: "Compare the final price, shipping, and return conditions for the pieces you need. A multi-buy is useful only when each included item earns its place." },
      ],
      categories: [
        { image: "/aeropostale-hero.jpg", alt: "Aéropostale jeans and casual tops", eyebrow: "Denim", title: "Choose the silhouette before the wash", body: "Make a short list around the way you want the jeans to fit through the waist, hip, and leg. Confirm stretch and inseam on the selected product.", bestFor: "replacing a favourite pair or trying a different silhouette" },
        { image: "/aeropostale-detail.jpg", alt: "Aéropostale hoodies and casual layers", eyebrow: "Hoodies and sweats", title: "Make easy layers work together", body: "Compare a hoodie or sweatshirt with tees and bottoms already in your wardrobe. Check colour, fabric, fit, and laundering instructions before coordinating a set.", bestFor: "school, weekends, travel days, and casual routines" },
      ],
      comparisonTitle: "Which wardrobe gap are you filling?",
      comparisonBody: "These are buying priorities for different garment types, not a ranking of product quality.",
      comparisonColumns: ["Jeans", "Hoodies and sweats", "Graphic tees"],
      comparisonRows: [
        { label: "Main decision", brand: "Rise, silhouette, inseam, and stretch", alternative: "Fit, fabric weight, and layering room", marketplace: "Cut, length, print, and fabric" },
        { label: "Measure against", brand: "A pair with a comfortable waist and leg", alternative: "A favourite sweatshirt or jacket", marketplace: "A tee that fits the intended silhouette" },
        { label: "Checkout check", brand: "Size, wash, material, and returns", alternative: "Colour, matching pieces, and care", marketplace: "Graphic placement, size, and final-sale status" },
      ],
      stepsTitle: "Turn a wardrobe gap into a clear cart.",
      stepsBody: "A few measurements make online clothing decisions easier to assess.",
      steps: [
        { number: "01", title: "Pick the missing piece", body: "Choose jeans, a warm layer, or tees for a specific use. Note the fit and colours you will wear with existing outfits." },
        { number: "02", title: "Compare size and material", body: "Use the appropriate size chart and review the product description. Measure a similar garment and allow for your preferred fitted or relaxed shape." },
        { number: "03", title: "Check the complete order", body: "Confirm size and colour variants, item availability, any promotion exclusions, shipping or pickup eligibility, and return conditions." },
      ],
      choose: ["You want casual denim, tees, and comfortable layers.", "You have a fit or outfit gap in mind.", "You will use category-specific size guidance."],
      check: ["Rise, inseam, stretch, and fit description.", "Fabric composition and care instructions.", "Final cart price, delivery, and return terms."],
      skip: ["The required size or inseam is unavailable.", "The fit cannot be confirmed from the listing.", "The fabric or care needs do not fit your routine."],
      faqs: [
        { question: "Should I choose my usual clothing size?", answer: "Start with the category's size chart and compare with your measurements. A jean, unisex top, and fitted tee may need different sizing decisions." },
        { question: "How do I choose denim online?", answer: "Compare rise, waist, inseam, leg shape, fabric composition, and stretch. Check the product description for the selected style and wash." },
        { question: "Can I collect an online order in store?", answer: "The merchant provides a pickup information page. Availability depends on the item and local store; confirm the option at checkout." },
        { question: "Are all discounts available on every item?", answer: "No blanket assumption is reliable. Read the current offer exclusions and verify the applied discount in your cart." },
        { question: "What should I check about returns?", answer: "Read current return eligibility, deadlines, shipping fees, condition requirements, and any final-sale exclusions before paying." },
      ],
      finalTitle: "Start with your fit. Find the pieces you will wear.",
      finalBody: "Open Aéropostale to compare current denim, tees, hoodies, and layers in the sizes and colours that work for your wardrobe.",
    },
  }),
  withConversionPopup({
    slug: "halo-sleep",
    sources: [
      { label: "HALO official catalogue", href: "https://www.halosleep.com/" },
      { label: "Product size charts", href: "https://www.halosleep.com/pages/halo-size-charts" },
      { label: "TOG guide", href: "https://www.halosleep.com/pages/tog-guide-halo" },
      { label: "SleepSack comparison", href: "https://www.halosleep.com/pages/sleepsack-collection" },
    ],
    config: {
      brand: "HALO",
      region: "United States",
      category: "Nursery and sleepwear",
      badges: ["BassiNest / SleepSack / Nursery"],
      headline: "HALO: plan your nursery essentials.",
      description: "Compare BassiNest models, wearable blankets, and swaddle options with your space and the product's size and use limits in mind. Start with official sizing, comparison tools, and instructions.",
      affiliateLink: "https://www.linkhaitao.com/index.php?mod=lhdeal&track=dda1T8JS4f4uvXJUzJTPQgAO_aFwjf95FZOfCum4hzu1k9iNhtIS3_axedD_a8BbFyxcvG9uJ_b97VTV1nFoRDVmzUZcjaEPgYOb1agDDg_c_c&new=https%3A%2F%2Fwww.halosleep.com%2F",
      ctaLabel: "Explore HALO",
      heroImage: "/halo-sleep-hero.jpg",
      heroAlt: "HALO 2-in-1 Bedside BassiNest Sleeper official product photograph",
      unoptimizedImages: true,
      containImages: true,
      accent: "#28716c",
      accentDark: "#38464f",
      accentSoft: "#e7f0ed",
      heroBackground: "#38464f",
      highlights: [
        { value: "Space", label: "Compare bassinet dimensions and model requirements" },
        { value: "Size", label: "Use product-specific height and weight guidance" },
        { value: "Fabric", label: "Compare material, care, and the official TOG guide" },
      ],
      sectionEyebrow: "A practical starting point",
      sectionTitle: "A smaller shortlist. Clearer product checks.",
      sectionBody: "HALO offers bassinets, nursery items, swaddles, and SleepSack wearable blankets. Its official model comparisons, size charts, TOG guide, and support resources can help you identify which product to review in detail.",
      features: [
        { eyebrow: "Room layout", title: "Measure the actual setup", body: "Check the exact bassinet model's footprint, height range, assembly requirements, compatible accessories, and use limits against the intended room." },
        { eyebrow: "Product type", title: "Separate swaddles from wearable blankets", body: "These are different products with different instructions. Read the selected model's requirements and transition guidance rather than choosing only by a design or age label." },
        { eyebrow: "Materials", title: "Compare the complete specification", body: "Check fabric, listed warmth rating, sizing, fastenings, and wash instructions. Use the official guide alongside the product's instructions; a warmth rating alone does not establish suitability." },
      ],
      categories: [
        { image: "/halo-sleep-hero.jpg", alt: "HALO bedside BassiNest product", eyebrow: "BassiNest", title: "Choose the model around the room", body: "Compare the listed dimensions, adjustments, approved configurations, and included components. Follow the manual for assembly and all age, weight, and developmental limits.", bestFor: "families comparing a specific bassinet model and its room requirements" },
        { image: "/halo-sleep-detail.jpg", alt: "HALO SleepSack wearable blanket in a patterned fabric", eyebrow: "Wearable blankets", title: "Choose fit and instructions before the print", body: "Use the chart for the exact item, including the listed height and weight range. Compare material and care requirements, then review all applicable product instructions.", bestFor: "shoppers comparing the right size and product type for their child" },
      ],
      comparisonTitle: "Compare the product category before the colour.",
      comparisonBody: "These products have different purposes and instructions. This buying guide does not replace the product manual or individual advice from your child's clinician.",
      comparisonColumns: ["BassiNest bassinet", "SleepSack wearable blanket", "Swaddle"],
      comparisonRows: [
        { label: "Main shopping question", brand: "Does this exact model suit the room and intended use?", alternative: "Is the size and product type appropriate?", marketplace: "Does the child meet all use requirements?" },
        { label: "Check the details", brand: "Dimensions, approved setup, manual, and use limits", alternative: "Height, weight, fabric, TOG information, and care", marketplace: "Size, fastenings, instructions, and transition guidance" },
        { label: "Avoid assuming", brand: "That accessories or features fit every model", alternative: "That age alone establishes fit", marketplace: "That it can be used in every developmental stage" },
      ],
      stepsTitle: "Make each nursery purchase easier to check.",
      stepsBody: "Keep the exact model name and its current instructions together when comparing options.",
      steps: [
        { number: "01", title: "Choose the product category", body: "Identify whether you are comparing nursery furniture, wearable blankets, or swaddles. Start from the actual need and any guidance you have received." },
        { number: "02", title: "Review size, model, and instructions", body: "Use the specific product chart and manual. For furniture, measure the available space; for sleepwear, check listed fit and use requirements." },
        { number: "03", title: "Check what arrives in the order", body: "Confirm included components, compatible accessories, current stock, delivery timing, warranty and returns. Use official support if a specification or instruction is unclear." },
      ],
      choose: ["You want to compare HALO product types using official resources.", "You can check the exact model and size requirements.", "You will read assembly and use instructions before use."],
      check: ["Product-specific size and developmental use limits.", "The manual, compatible components, and care guidance.", "Current availability, delivery, and return terms."],
      skip: ["The child or intended setup falls outside the product's limits.", "Required instructions or components are missing.", "You need individual advice about sleep or a medical concern."],
      faqs: [
        { question: "How should I choose a SleepSack size?", answer: "Use the size chart for the specific item, including the listed height and weight ranges. Do not rely on the age label alone. Read all product instructions before use." },
        { question: "What does TOG information help me compare?", answer: "It describes thermal resistance and is used in HALO's warmth guide. Check the official guide, the selected item's instructions, and other relevant factors rather than using a number alone." },
        { question: "Are swaddles and wearable blankets interchangeable?", answer: "No. They have different constructions, use requirements, and transition guidance. Read the specific product instructions and ask your child's clinician if you need individual advice." },
        { question: "Do all BassiNest accessories fit all models?", answer: "Do not assume compatibility. Match the accessory to the exact model and consult the current product page or official support." },
        { question: "Does this guide guarantee better sleep?", answer: "No. It is a product-selection guide, not a promise about sleep duration or outcomes. Follow the manufacturer instructions and obtain professional advice for individual concerns." },
      ],
      finalTitle: "Find the model. Check the fit. Read the instructions.",
      finalBody: "Explore HALO's current products and use the official comparison, sizing, and support resources to review the exact item before ordering.",
    },
  }),
];

export function findActiveCpsOffer(slug: string) {
  return activeCpsOffers.find((offer) => offer.slug === slug);
}
