export interface Product {
  slug: string;
  title: string;
  price: string;
  originalPrice?: string;
  image: string;
  images: string[];
  category: "tiberiu";
  badge?: string;
  description: string;
  features: string[];
  target: string;
  equipment: string;
  duration?: string;
}

export const products: Product[] = [
  {
    slug: "power-building",
    title: "Powerbuilding",
    price: "€29,99",
    image: "/images/product-powerbuilding-v2.png",
    images: ["/images/product-powerbuilding-v2.png"],
    category: "tiberiu",
    badge: "BESTSELLER",
    description:
      "Il Powerbuilding è la combinazione delle parole 'powerlifting' e 'bodybuilding', due modalità di allenamento in cui si usa il sovraccarico dove in uno il focus è la forza e prestazione in carico massimo (powerlifting) e nell'altro il focus è il risultato estetico. La forza e l'ipertrofia camminano di pari passo per avere il massimo dei risultati.",
    features: [
      "Programmazione completa con progressioni di carico",
      "Focus su forza massimale e ipertrofia",
      "Esercizi base: squat, panca, stacco",
      "Scheda periodizzata su più fasi",
      "Puoi leggere la scheda direttamente dal tuo smartphone",
    ],
    target: "Ragazzi intermedi/avanzati che vogliono aumentare sia la forza che la massa muscolare.",
    equipment: "Palestra con attrezzi basici (bilanciere, manubri, macchine).",
    duration: "12 settimane",
  },
  {
    slug: "protocollo-begginer",
    title: "Protocollo Principianti",
    price: "€34,99",
    image: "/images/product-berserker.png",
    images: ["/images/product-berserker.png"],
    category: "tiberiu",
    description:
      "Capisco che all'inizio uno dei tanti problemi che poi ti porta a mollare, è proprio quello di non sapere se sei o no sulla strada giusta e in più, non vedere dei risultati velocemente. Questo protocollo è stato creato per aiutare tutte quelle persone che non si sono mai approcciate al mondo della palestra oppure che si allenano da poco tempo o devono riprendere dopo un lungo periodo di stop.",
    features: [
      "Progettato per chi inizia da zero",
      "Esercizi spiegati nel dettaglio",
      "Progressione graduale dei carichi",
      "Risultati visibili fin dalle prime settimane",
      "Compatibile con smartphone, tablet e PC",
    ],
    target: "Chi inizia per la prima volta o riprende dopo una lunga pausa.",
    equipment: "Palestra con attrezzi basici.",
    duration: "8 settimane",
  },
  {
    slug: "protocollo-parabellum",
    title: "Protocollo Parabellum",
    price: "€99,99",
    image: "/images/product-parabellum.jpg",
    images: ["/images/product-parabellum.jpg"],
    category: "tiberiu",
    badge: "PREMIUM",
    description:
      "6 mesi di programmazione con 3 schede diverse e periodizzate, per massimizzare i tuoi risultati. Il protocollo più completo disponibile nello shop di Tiberiu, studiato per chi vuole portare il proprio allenamento al livello successivo.",
    features: [
      "6 mesi di programmazione completa",
      "3 schede diverse e periodizzate",
      "Massimizzazione dei risultati",
      "Adatto a intermedi e avanzati",
      "Compatibile con smartphone, tablet e PC",
    ],
    target: "Ragazzi intermedi/avanzati con una conoscenza minima degli esercizi base che vogliono allenarsi seriamente.",
    equipment: "Palestra con attrezzi basici. In mancanza di alcuni attrezzi, avrai comunque modo di proseguire con alternative.",
    duration: "6 mesi",
  },
  {
    slug: "allenamento-full-body-a-corpo-libero",
    title: "Allenamento full body a corpo libero (uomo)",
    price: "€17,90",
    image: "/images/warkout-cover.jpg",
    images: ["/images/warkout-cover.jpg"],
    category: "tiberiu",
    description:
      "La guida perfetta per farti aumentare la tua massa a corpo libero o per perdere peso, ideale per farti ottenere un fisico forte e scolpito e ottima per costruire un buon fisico allenato. Puoi portare i nostri workout ovunque e leggerli direttamente dal tuo smartphone, tablet o PC.",
    features: [
      "Allenamento a corpo libero completo",
      "Ideale per casa o ovunque ti trovi",
      "Aumenta massa o perdi peso",
      "Progressioni chiare e strutturate",
      "Compatibile con smartphone, tablet e PC",
    ],
    target: "Uomini che vogliono allenarsi a casa o che non hanno accesso ad una palestra.",
    equipment: "2 bottiglie d'acqua oppure 2 manubri oppure 2 dischi.",
  },
  {
    slug: "protocollo-taurus",
    title: "Protocollo Taurus",
    price: "€7,99",
    image: "/images/product-taurus.jpg",
    images: ["/images/product-taurus.jpg"],
    category: "tiberiu",
    description:
      "La guida perfetta per far esplodere i tuoi polpacci! Questa scheda può essere sfruttata tranquillamente senza l'utilizzo di attrezzi e se per caso ti alleni in palestra troverai un'alternativa per ogni esercizio da sfruttare con gli attrezzi disponibili.",
    features: [
      "Focus specifico sui polpacci",
      "Esercizi a corpo libero e con attrezzi",
      "Alternative per palestra e casa",
      "Progressioni studiate per la crescita",
      "Compatibile con smartphone, tablet e PC",
    ],
    target: "Chi non riesce a migliorare i propri polpacci e non sa come allenarli correttamente.",
    equipment: "Nessuna attrezzatura necessaria (o palestra con attrezzi basici).",
  },
  {
    slug: "protocollo-berseker",
    title: "Protocollo Berserker",
    price: "€24,99",
    image: "/images/product-berserker.png",
    images: ["/images/product-berserker.png", "/images/product-tiberiu-1-v2.jpg"],
    category: "tiberiu",
    badge: "BESTSELLER",
    description:
      "È arrivata la scheda che non solo ti farà migliorare, ma che ti farà avere più voglia di allenarti! Immagino che per molti sia stancante fare sempre gli stessi esercizi e seguire la stessa scheda ogni settimana. Con questo protocollo avrai una scheda di 6 settimane e in ogni settimana ci saranno esercizi diversi, ovviamente non messi a caso ma con un criterio ben preciso.",
    features: [
      "6 settimane con esercizi diversi ogni settimana",
      "Focus su pettorali e deltoidi",
      "4 giorni di allenamento a settimana",
      "Nessuna noia, massima motivazione",
      "Compatibile con smartphone, tablet e PC",
    ],
    target: "Ragazzi che vogliono variare il proprio allenamento senza perdere efficacia.",
    equipment: "Palestra con attrezzi basici.",
    duration: "6 settimane",
  },
  {
    slug: "scheda-addome",
    title: "Scheda per gli addominali (12 settimane)",
    price: "€9,99",
    image: "/images/product-scheda-addome.jpg",
    images: ["/images/product-scheda-addome.jpg"],
    category: "tiberiu",
    description:
      "Sono un personal trainer con 13 anni di esperienza e innumerevoli attestati collezionati in questi anni, insieme a centinaia di migliaia di persone tutte gestite in modo singolo con tantissimi risultati. Non vendo formule magiche e alla base del mio lavoro c'è sempre tanto impegno e sacrificio: io ti do semplicemente la certezza di essere sulla strada giusta e di non perdere tempo.",
    features: [
      "12 settimane di programmazione addominale",
      "Esercizi progressivi e variati",
      "Adatta sia per uomini che per donne",
      "Risultati visibili e duraturi",
      "Compatibile con smartphone, tablet e PC",
    ],
    target: "Chi vuole migliorare la propria sezione addominale in modo strutturato e progressivo.",
    equipment: "Nessuna attrezzatura necessaria (o palestra con attrezzi basici).",
    duration: "12 settimane",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);
}
