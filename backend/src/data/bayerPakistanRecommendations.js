const BAYER_PAKISTAN_PRODUCTS_URL = "https://www.bayer.com/en/pk/pakistan-products";

const SHARED_SAFETY_NOTE =
  "Use only if the official product label and a local crop expert confirm it is registered and suitable for your crop, disease or pest, location, timing, dose, and pre-harvest interval.";

const PRODUCTS = {
  nativo: {
    name: "NATIVO 75% WG",
    company: "Bayer Pakistan",
    category: "Fungicide",
    application: "Fungicides",
    sourceUrl: BAYER_PAKISTAN_PRODUCTS_URL,
  },
  antracol: {
    name: "ANTRACOL 70% WP",
    company: "Bayer Pakistan",
    category: "Fungicide",
    application: "Fungicides",
    sourceUrl: BAYER_PAKISTAN_PRODUCTS_URL,
  },
  aliette: {
    name: "ALIETTE 80% WP",
    company: "Bayer Pakistan",
    category: "Fungicide",
    application: "Fungicides",
    sourceUrl: BAYER_PAKISTAN_PRODUCTS_URL,
  },
  sivanto: {
    name: "SIVANTO",
    company: "Bayer Pakistan",
    category: "Insecticide",
    application: "Insecticides",
    sourceUrl: BAYER_PAKISTAN_PRODUCTS_URL,
  },
  confidor: {
    name: "CONFIDOR 20%SL",
    company: "Bayer Pakistan",
    category: "Insecticide",
    application: "Insecticides",
    sourceUrl: BAYER_PAKISTAN_PRODUCTS_URL,
  },
};

function withRecommendation(product, relevance, reason) {
  return {
    ...product,
    relevance,
    reason,
    safetyNote: SHARED_SAFETY_NOTE,
  };
}

const FUNGAL_LEAF_DISEASE_RECOMMENDATIONS = [
  withRecommendation(
    PRODUCTS.nativo,
    "Discuss as a primary fungicide option",
    "Bayer Pakistan lists NATIVO 75% WG under Crop Science fungicides; consider it only after confirming the label covers rice and the detected disease.",
  ),
  withRecommendation(
    PRODUCTS.antracol,
    "Discuss as an alternate fungicide option",
    "Bayer Pakistan lists ANTRACOL 70% WP under Crop Science fungicides; verify label fit for rice leaf disease before any use.",
  ),
  withRecommendation(
    PRODUCTS.aliette,
    "Discuss only if label matches the diagnosis",
    "Bayer Pakistan lists ALIETTE 80% WP under Crop Science fungicides; confirm whether it is appropriate for the specific rice disease symptoms.",
  ),
];

const TUNGRO_VECTOR_RECOMMENDATIONS = [
  withRecommendation(
    PRODUCTS.sivanto,
    "Discuss for vector management",
    "Tungro is virus-related and spread by insect vectors; Bayer Pakistan lists SIVANTO as an insecticide for sucking pests, so ask an agronomist if it fits local rice vector pressure.",
  ),
  withRecommendation(
    PRODUCTS.confidor,
    "Discuss as an insecticide option",
    "Bayer Pakistan lists CONFIDOR 20%SL under Crop Science insecticides; verify whether the label covers the local target vector before use.",
  ),
];

const DISEASE_RECOMMENDATIONS = {
  "leaf blast": {
    note: "Leaf blast is fungal, so Bayer fungicide options can be discussed with a local crop expert after checking product labels.",
    products: FUNGAL_LEAF_DISEASE_RECOMMENDATIONS,
  },
  "brown spot": {
    note: "Brown spot is fungal, so Bayer fungicide options can be discussed with a local crop expert after checking product labels.",
    products: FUNGAL_LEAF_DISEASE_RECOMMENDATIONS,
  },
  "leaf smut": {
    note: "Leaf smut is fungal, so Bayer fungicide options can be discussed with a local crop expert after checking product labels.",
    products: FUNGAL_LEAF_DISEASE_RECOMMENDATIONS,
  },
  blight: {
    note: "Blight can have different causes. Treat these as Bayer fungicide options to discuss only after confirming the exact pathogen.",
    products: FUNGAL_LEAF_DISEASE_RECOMMENDATIONS,
  },
  tungro: {
    note: "Tungro is viral, so chemical products do not cure infected plants. Recommendations focus only on insect vector management and must be label-checked locally.",
    products: TUNGRO_VECTOR_RECOMMENDATIONS,
  },
  "bacterial leaf blight": {
    note: "Bacterial leaf blight is bacterial. I did not find a direct Bayer Pakistan crop bactericide match on the product list, so use resistant varieties, sanitation, water management, and local expert guidance rather than substituting a fungicide.",
    products: [],
  },
};

export function getBayerPakistanRecommendations(normalizedDiseaseName) {
  const recommendation = DISEASE_RECOMMENDATIONS[normalizedDiseaseName];

  if (!recommendation) {
    return {
      sourceUrl: BAYER_PAKISTAN_PRODUCTS_URL,
      note: "No Bayer Pakistan product suggestion is available for this diagnosis. Confirm the disease and ask a local crop expert before applying any product.",
      products: [],
    };
  }

  return {
    sourceUrl: BAYER_PAKISTAN_PRODUCTS_URL,
    ...recommendation,
  };
}
