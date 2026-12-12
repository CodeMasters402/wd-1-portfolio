/**
 * Screenshot galleries for finished projects.
 *
 * Each finished project gets a "View Images" button on its card that opens
 * these screenshots in a full-screen lightbox, so a visitor can judge the
 * work without deploying anything. Images live under
 * public/gallery/<project-slug>/ as JPEGs (quality 82, native width kept —
 * never upscaled). Coming-soon projects have no entry here and get no button.
 *
 * WD-2 images are re-shot at 1920px wide from the live store; the DA/DE
 * shots are the originals (1280–1440px wide) because their databases were
 * lost in a VM replacement and re-shooting needs a rebuild first.
 */
export interface GalleryImage {
  /** Public URL, e.g. "/gallery/da-1-ecommerce-dashboard/01-home.jpg" */
  src: string;
  /** Short caption shown under the image in the lightbox. */
  alt: string;
}

export const GALLERIES: Record<string, GalleryImage[]> = {
  "wd-1-portfolio": [
    { src: "/gallery/wd-1-portfolio/01-home-light.jpg", alt: "Home page, light mode" },
    { src: "/gallery/wd-1-portfolio/02-home-dark.jpg", alt: "Home page, dark mode" },
    { src: "/gallery/wd-1-portfolio/03-projects.jpg", alt: "Projects page with filters and search" },
  ],
  "da-1-ecommerce-dashboard": [
    { src: "/gallery/da-1-ecommerce-dashboard/01-home.jpg", alt: "Home — dashboard landing" },
    { src: "/gallery/da-1-ecommerce-dashboard/02-executive-overview.jpg", alt: "Executive overview" },
    { src: "/gallery/da-1-ecommerce-dashboard/03-products-sellers.jpg", alt: "Products and sellers" },
    { src: "/gallery/da-1-ecommerce-dashboard/04-delivery-satisfaction.jpg", alt: "Delivery and satisfaction" },
    { src: "/gallery/da-1-ecommerce-dashboard/05-customers.jpg", alt: "Customers" },
  ],
  "de-1-batch-etl-prefect": [
    { src: "/gallery/de-1-batch-etl-prefect/01-dashboard.jpg", alt: "Warehouse dashboard" },
    { src: "/gallery/de-1-batch-etl-prefect/02-dashboard-bottom.jpg", alt: "Dashboard, lower half" },
  ],
  "da-2-customer-churn": [
    { src: "/gallery/da-2-customer-churn/01-app-overview.jpg", alt: "App overview" },
    { src: "/gallery/da-2-customer-churn/02-exploratory-analysis.jpg", alt: "Exploratory data analysis" },
    { src: "/gallery/da-2-customer-churn/03-model-performance.jpg", alt: "Model performance" },
    { src: "/gallery/da-2-customer-churn/04-shap.jpg", alt: "SHAP explanations" },
    { src: "/gallery/da-2-customer-churn/05-churn-predictor.jpg", alt: "Churn predictor" },
    { src: "/gallery/da-2-customer-churn/06-predictor-result.jpg", alt: "Predictor result" },
    { src: "/gallery/da-2-customer-churn/07-shap-explain.jpg", alt: "SHAP explanation detail" },
    { src: "/gallery/da-2-customer-churn/08-business-recommendations.jpg", alt: "Business recommendations" },
  ],
  "wd-2-ecommerce-store": [
    { src: "/gallery/wd-2-ecommerce-store/01-home.jpg", alt: "Home page with hero and categories" },
    { src: "/gallery/wd-2-ecommerce-store/02-products.jpg", alt: "Shop — all products with filters" },
    { src: "/gallery/wd-2-ecommerce-store/03-product-detail.jpg", alt: "Product detail — 65W GaN fast charger" },
    { src: "/gallery/wd-2-ecommerce-store/04-category.jpg", alt: "Category page — Electronics" },
    { src: "/gallery/wd-2-ecommerce-store/05-products-search.jpg", alt: "Search results for “charger”" },
    { src: "/gallery/wd-2-ecommerce-store/06-cart-empty.jpg", alt: "Cart — empty" },
    { src: "/gallery/wd-2-ecommerce-store/07-checkout-empty.jpg", alt: "Checkout — guests are asked to sign in" },
    { src: "/gallery/wd-2-ecommerce-store/08-login.jpg", alt: "Sign in" },
    { src: "/gallery/wd-2-ecommerce-store/09-register.jpg", alt: "Create an account" },
    { src: "/gallery/wd-2-ecommerce-store/10-forgot-password.jpg", alt: "Forgot password" },
    { src: "/gallery/wd-2-ecommerce-store/11-reset-password.jpg", alt: "Reset password — missing-token error" },
    { src: "/gallery/wd-2-ecommerce-store/12-about.jpg", alt: "About" },
    { src: "/gallery/wd-2-ecommerce-store/13-contact.jpg", alt: "Contact" },
    { src: "/gallery/wd-2-ecommerce-store/14-privacy.jpg", alt: "Privacy policy" },
    { src: "/gallery/wd-2-ecommerce-store/15-shipping-returns.jpg", alt: "Shipping and returns" },
    { src: "/gallery/wd-2-ecommerce-store/16-checkout-success.jpg", alt: "Checkout success" },
    { src: "/gallery/wd-2-ecommerce-store/17-cart-with-item.jpg", alt: "Cart with an item — $34.99 + $4.99 shipping" },
    { src: "/gallery/wd-2-ecommerce-store/18-checkout-with-item.jpg", alt: "Checkout with an item" },
    { src: "/gallery/wd-2-ecommerce-store/19-account.jpg", alt: "My account — profile and orders" },
    { src: "/gallery/wd-2-ecommerce-store/20-account-order.jpg", alt: "Order detail — NM-10001 with status tracker" },
    { src: "/gallery/wd-2-ecommerce-store/21-admin.jpg", alt: "Admin dashboard — KPIs and sales chart" },
    { src: "/gallery/wd-2-ecommerce-store/22-admin-products.jpg", alt: "Admin — products table (30 products)" },
    { src: "/gallery/wd-2-ecommerce-store/23-admin-product-new.jpg", alt: "Admin — add product form" },
    { src: "/gallery/wd-2-ecommerce-store/24-admin-product-edit.jpg", alt: "Admin — edit product form" },
    { src: "/gallery/wd-2-ecommerce-store/25-admin-orders.jpg", alt: "Admin — orders" },
    { src: "/gallery/wd-2-ecommerce-store/26-admin-order-detail.jpg", alt: "Admin — order detail with status dropdown" },
    { src: "/gallery/wd-2-ecommerce-store/27-admin-categories.jpg", alt: "Admin — categories (6)" },
    { src: "/gallery/wd-2-ecommerce-store/28-admin-customers.jpg", alt: "Admin — customers (2)" },
  ],
  "da-3-hr-attrition": [
    { src: "/gallery/da-3-hr-attrition/01-overview.jpg", alt: "Overview — KPIs and attrition by department and role" },
    { src: "/gallery/da-3-hr-attrition/02-deep-dive.jpg", alt: "Attrition deep-dive" },
    { src: "/gallery/da-3-hr-attrition/03-overtime.jpg", alt: "Overtime & workload" },
    { src: "/gallery/da-3-hr-attrition/04-pay.jpg", alt: "Pay & satisfaction" },
    { src: "/gallery/da-3-hr-attrition/05-at-risk.jpg", alt: "At-risk employees" },
  ],
  "de-4-api-ingestion-prefect": [
    { src: "/gallery/de-4-api-ingestion-prefect/01-daily-avg-temperature.jpg", alt: "Daily average temperature by city — daily summary mart (real pipeline output)" },
    { src: "/gallery/de-4-api-ingestion-prefect/02-current-conditions.jpg", alt: "Current conditions at run time — current-conditions mart" },
    { src: "/gallery/de-4-api-ingestion-prefect/03-rain-and-wind.jpg", alt: "Rain and wind extremes across the 10 cities" },
    { src: "/gallery/de-4-api-ingestion-prefect/04-hourly-pakistan-cities.jpg", alt: "Hourly temperature for Karachi, Lahore and Islamabad — raw layer" },
  ],
  "da-4-ab-test-analysis": [
    { src: "/gallery/da-4-ab-test-analysis/01-conversion.jpg", alt: "Conversion Ad vs PSA with 95% CI, and by most-ads day (real data, 588,101 users)" },
  ],
  "wd-4-kanban-saas": [
    { src: "/gallery/wd-4-kanban-saas/01-board.jpg", alt: "FlowBoard Kanban — five columns, drag-and-drop cards, completion stats (real running app)" },
  ],
  "da-5-retail-forecasting": [
    { src: "/gallery/da-5-retail-forecasting/01-forecast.jpg", alt: "Store 1 actual vs SARIMA/Prophet 12-week forecast, and backtest MAPE across 45 stores (real data)" },
  ],
  "de-5-cdc-postgres-scd2": [
    { src: "/gallery/de-5-cdc-postgres-scd2/01-scd2.jpg", alt: "dim_customer SCD Type 2 — 13 CDC changes become 11 versions, 5 current (real run)" },
  ],
  "wd-5-job-board": [
    { src: "/gallery/wd-5-job-board/01-board.jpg", alt: "HireBoard — open jobs, application stats and job cards on live seeded API data (real running app)" },
  ],
  "de-2-crypto-pipeline": [
    { src: "/gallery/de-2-crypto-pipeline/01-dashboard.jpg", alt: "Live dashboard — latest prices, 24h change and Bitcoin series (real ingested data)" },
  ],
};

/** Screenshots for a project slug, or undefined when it has no gallery yet. */
export function getGallery(slug: string): GalleryImage[] | undefined {
  return GALLERIES[slug];
}
