/**
 * Delivered client work, shown anonymised: no client names, no Fiverr
 * details, no data files and no links to the clients. The "Est. value"
 * figures are Farhan-approved estimates of what the work was worth, not
 * the real prices. Source sites are the public websites the catalogues
 * were collected from. Cover photos are free-license Pexels photos
 * (greenhouse by Tima Miroshnichenko, warehouse by Tiger Lily),
 * stored locally under public/client-projects/.
 */
export interface ClientProject {
  slug: string;
  title: string;
  body: string;
  scope: string;
  sourcesLabel: string;
  sources: string[];
  /** Local cover image under public/ — a real representative photo. */
  image: string;
  imageAlt: string;
}

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    slug: "client-plant-nursery-catalogues",
    title: "Plant Nursery Catalogues",
    body: "Complete catalogues from 16 nursery websites — 15,700+ plant varieties with photos and descriptions, cleaned and deduplicated, delivered as structured JSON and CSV with organised image folders.",
    scope: "16 sites · JSON + CSV · Photos + descriptions · Est. value $800",
    sourcesLabel: "Sources",
    image: "/client-projects/plant-nursery.jpg",
    imageAlt: "Rows of potted plants inside a large commercial greenhouse",
    sources: [
      "ashwoodnurseries.com",
      "barcham.co.uk",
      "burncoose.co.uk",
      "claireaustin-hardyplants.co.uk",
      "edulis.co.uk",
      "fibrex.co.uk",
      "frankpmatthews.com",
      "glendoick.com",
      "mickfieldhostas.co.uk",
      "monksilvernursery.co.uk",
      "ornamental-trees.co.uk",
      "peterbealesroses.com",
      "primrosehallpeonies.co.uk",
      "siennahosta.co.uk",
      "woottensplants.com",
    ],
  },
  {
    slug: "client-ecommerce-store-catalogue",
    title: "E-commerce Store Catalogue",
    body: "1,000 products across 7 categories from makro.co.za — details, specifications and images, delivered as import-ready CSVs for Shopify, WooCommerce and Wix.",
    scope: "1,000 products · 7 categories · Shopify / WooCommerce / Wix · Est. value $300",
    sourcesLabel: "Source",
    image: "/client-projects/ecommerce-catalogue.jpg",
    imageAlt: "Warehouse aisle with tall shelves stacked with cardboard boxes and goods",
    sources: ["makro.co.za"],
  },
];
