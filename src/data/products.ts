import type { Localized } from "@/i18n/config";

/**
 * Product catalogue.
 *
 * Content is limited to what is visible in the supplied photographs and the
 * product names on the business card. No model names, dimensions, weights,
 * tractor HP ranges or prices are included: these must be confirmed by the
 * business before they are published (add them to `specs` once confirmed).
 */

export type ProductImage = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  /** "light": white-background photo; "dark": photo on a black background. */
  stage: "light" | "dark";
  /** Lower-resolution source photo: shown smaller / later in galleries. */
  lowRes?: boolean;
};

export type ProductSpec = { label: Localized; value?: Localized };

export type Product = {
  slug: string;
  name: Localized;
  /** Name used inside WhatsApp / email messages (kept in English for both languages so the workshop recognises it). */
  enquiryName: string;
  summary: Localized;
  description: Localized<string[]>;
  applications: Localized<string[]>;
  /** Spec rows to be confirmed by the business. A row without a value is shown as "On request". */
  specs: ProductSpec[];
  images: ProductImage[];
  seo: { title: Localized; description: Localized };
};

const pendingSpecs: ProductSpec[] = [
  { label: { en: "Suitable tractor HP", gu: "યોગ્ય ટ્રેક્ટર HP" } },
  { label: { en: "Number of bottoms / discs", gu: "બોટમ / ડિસ્કની સંખ્યા" } },
  { label: { en: "Working width", gu: "કામ કરવાની પહોળાઈ" } },
  { label: { en: "Working depth", gu: "ખેડની ઊંડાઈ" } },
  { label: { en: "Weight", gu: "વજન" } },
  { label: { en: "Price", gu: "કિંમત" } },
];

export const products: Product[] = [
  {
    slug: "hydraulic-reversible-plough",
    name: { en: "Hydraulic Reversible Plough", gu: "હાઇડ્રોલિક રિવર્સિબલ પ્લાઉ" },
    enquiryName: "Hydraulic Reversible Plough",
    summary: {
      en: "Tractor-mounted reversible mouldboard plough with hydraulic turnover, for ploughing the field back-and-forth without open dead furrows.",
      gu: "હાઇડ્રોલિક ટર્નઓવર સાથેનો ટ્રેક્ટર-માઉન્ટેડ રિવર્સિબલ મોલ્ડબોર્ડ પ્લાઉ, જેથી ખેતર વચ્ચે ખુલ્લા ચાસ વગર આગળ-પાછળ ખેડી શકાય.",
    },
    description: {
      en: [
        "The hydraulic reversible plough carries mouldboard bottoms on both sides of a central beam. A hydraulic cylinder, run from the tractor's hydraulics, turns the plough over at the end of each pass so the soil is always thrown in the same direction across the field.",
        "The pictured unit shows a heavy box-section headstock for the tractor's three-point linkage, a turnover cylinder with hydraulic hoses and quick couplers, and two pairs of bolted mouldboards with replaceable shares.",
      ],
      gu: [
        "હાઇડ્રોલિક રિવર્સિબલ પ્લાઉમાં મુખ્ય બીમની બંને બાજુ મોલ્ડબોર્ડ બોટમ હોય છે. ટ્રેક્ટરની હાઇડ્રોલિકથી ચાલતો સિલિન્ડર દરેક ચાસના અંતે પ્લાઉ ફેરવે છે, જેથી આખા ખેતરમાં માટી એક જ દિશામાં ફેંકાય.",
        "ફોટામાં દેખાતા યુનિટમાં થ્રી-પોઇન્ટ લિંકેજ માટે મજબૂત બોક્સ-સેક્શન હેડસ્ટોક, હાઇડ્રોલિક હોઝ અને ક્વિક કપ્લર સાથે ટર્નઓવર સિલિન્ડર, અને બદલી શકાય તેવા ફાળ સાથે બોલ્ટ કરેલા મોલ્ડબોર્ડની બે જોડી છે.",
      ],
    },
    applications: {
      en: [
        "Primary tillage before sowing",
        "Turning over and burying crop residue and weeds",
        "Ploughing without leaving dead furrows or back furrows",
        "Working along field boundaries and on sloping land",
      ],
      gu: [
        "વાવણી પહેલાંની મુખ્ય ખેડ",
        "પાકના અવશેષ અને નીંદણ નીચે દબાવવા માટે માટી ફેરવવી",
        "વચ્ચે ખુલ્લા ચાસ કે ઢગલા વગર ખેડ",
        "ખેતરની સરહદ પાસે અને ઢોળાવવાળી જમીનમાં કામ",
      ],
    },
    specs: pendingSpecs,
    images: [
      {
        src: "/images/products/hydraulic-reversible-plough-front.jpg",
        width: 1582,
        height: 1644,
        stage: "light",
        alt: {
          en: "Blue hydraulic reversible plough by JB Plough, front three-quarter view showing headstock, hydraulic hoses and two pairs of mouldboards",
          gu: "JB Plough નો વાદળી હાઇડ્રોલિક રિવર્સિબલ પ્લાઉ, હેડસ્ટોક, હાઇડ્રોલિક હોઝ અને મોલ્ડબોર્ડની બે જોડી દર્શાવતું દૃશ્ય",
        },
      },
      {
        src: "/images/products/hydraulic-reversible-plough-side-dark.jpg",
        width: 1476,
        height: 989,
        stage: "dark",
        alt: {
          en: "Side view of the blue hydraulic reversible plough with turnover cylinder, control valve and quick couplers",
          gu: "ટર્નઓવર સિલિન્ડર, કંટ્રોલ વાલ્વ અને ક્વિક કપ્લર સાથે વાદળી હાઇડ્રોલિક રિવર્સિબલ પ્લાઉનું બાજુનું દૃશ્ય",
        },
      },
      {
        src: "/images/products/hydraulic-reversible-plough-side.jpg",
        width: 1015,
        height: 769,
        stage: "light",
        lowRes: true,
        alt: {
          en: "Hydraulic reversible plough seen from the side, showing the hydraulic cylinder on the headstock",
          gu: "હેડસ્ટોક પરનો હાઇડ્રોલિક સિલિન્ડર દર્શાવતું હાઇડ્રોલિક રિવર્સિબલ પ્લાઉનું બાજુનું દૃશ્ય",
        },
      },
    ],
    seo: {
      title: {
        en: "Hydraulic Reversible Plough – Tractor Mounted | JB Plough, Surendranagar",
        gu: "હાઇડ્રોલિક રિવર્સિબલ પ્લાઉ – ટ્રેક્ટર માઉન્ટેડ | JB Plough, સુરેન્દ્રનગર",
      },
      description: {
        en: "Tractor-mounted hydraulic reversible plough built by JB Plough at Sarla, Muli, Surendranagar, Gujarat. Ask for price, suitable tractor HP and subsidy information.",
        gu: "સરલા, મૂળી, સુરેન્દ્રનગર ખાતે JB Plough દ્વારા બનાવેલ ટ્રેક્ટર-માઉન્ટેડ હાઇડ્રોલિક રિવર્સિબલ પ્લાઉ. ભાવ, ટ્રેક્ટર HP અને સબસિડી માટે પૂછપરછ કરો.",
      },
    },
  },
  {
    slug: "disc-plough",
    name: { en: "Disc Plough", gu: "ડિસ્ક પ્લાઉ" },
    enquiryName: "Disc Plough",
    summary: {
      en: "Tractor-mounted disc implement with notched discs on a heavy box-section frame, for cutting through hard, dry or residue-covered soil.",
      gu: "મજબૂત બોક્સ-સેક્શન ફ્રેમ પર ખાંચાવાળી ડિસ્ક સાથેનું ટ્રેક્ટર-માઉન્ટેડ ઓજાર, સખત, સૂકી કે અવશેષવાળી જમીન કાપવા માટે.",
    },
    description: {
      en: [
        "A disc plough cuts and turns the soil with rotating concave discs instead of fixed mouldboards. Because the discs roll over obstacles rather than catching on them, disc ploughs are commonly chosen for hard, dry, stony or root-filled ground.",
        "The pictured unit has a red box-section main frame, a three-point linkage headstock, a parking stand and notched (scalloped) discs mounted on bolted hub assemblies at each end of the frame.",
      ],
      gu: [
        "ડિસ્ક પ્લાઉ સ્થિર મોલ્ડબોર્ડને બદલે ફરતી અંતર્ગોળ ડિસ્કથી માટી કાપે અને ફેરવે છે. ડિસ્ક અવરોધ પર અટકવાને બદલે તેના પરથી ફરી જાય છે, તેથી સખત, સૂકી, પથ્થરવાળી કે મૂળવાળી જમીન માટે ડિસ્ક પ્લાઉ પસંદ કરવામાં આવે છે.",
        "ફોટામાં દેખાતા યુનિટમાં લાલ બોક્સ-સેક્શન મુખ્ય ફ્રેમ, થ્રી-પોઇન્ટ લિંકેજ હેડસ્ટોક, પાર્કિંગ સ્ટેન્ડ અને ફ્રેમના બંને છેડે બોલ્ટ કરેલા હબ પર ખાંચાવાળી ડિસ્ક છે.",
      ],
    },
    applications: {
      en: [
        "Breaking hard and dry soil",
        "Fields with stones, roots or heavy crop residue",
        "Primary tillage where mouldboards tend to clog",
        "Land preparation after harvest",
      ],
      gu: [
        "સખત અને સૂકી જમીન તોડવા",
        "પથ્થર, મૂળ કે વધુ પાક અવશેષવાળા ખેતરો",
        "જ્યાં મોલ્ડબોર્ડમાં માટી ભરાઈ જાય ત્યાં મુખ્ય ખેડ",
        "કાપણી પછી જમીન તૈયાર કરવા",
      ],
    },
    specs: pendingSpecs,
    images: [
      {
        src: "/images/products/disc-plough-front.jpg",
        width: 1220,
        height: 484,
        stage: "light",
        alt: {
          en: "Red disc plough by JB Plough with two notched discs, three-point linkage headstock and parking stand",
          gu: "બે ખાંચાવાળી ડિસ્ક, થ્રી-પોઇન્ટ લિંકેજ હેડસ્ટોક અને પાર્કિંગ સ્ટેન્ડ સાથે JB Plough નો લાલ ડિસ્ક પ્લાઉ",
        },
      },
    ],
    seo: {
      title: {
        en: "Disc Plough – Tractor Mounted | JB Plough, Surendranagar, Gujarat",
        gu: "ડિસ્ક પ્લાઉ – ટ્રેક્ટર માઉન્ટેડ | JB Plough, સુરેન્દ્રનગર, ગુજરાત",
      },
      description: {
        en: "Tractor-mounted disc plough for hard and dry soil, built by JB Plough at Sarla, Muli, Surendranagar, Gujarat. Request specifications and price.",
        gu: "સખત અને સૂકી જમીન માટે ટ્રેક્ટર-માઉન્ટેડ ડિસ્ક પ્લાઉ, સરલા, મૂળી, સુરેન્દ્રનગર ખાતે JB Plough દ્વારા. વિગતો અને ભાવ માટે પૂછપરછ કરો.",
      },
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** All product photos, high-resolution first, for the gallery. */
export const galleryImages = () =>
  products
    .flatMap((p) => p.images.map((img) => ({ ...img, productSlug: p.slug, productName: p.name })))
    .sort((a, b) => Number(Boolean(a.lowRes)) - Number(Boolean(b.lowRes)));

export type GalleryImage = ReturnType<typeof galleryImages>[number];
