export type Track = "data-analyst" | "data-engineer" | "web-developer";

export type ProjectStatus = "in-progress" | "coming-soon" | "completed";

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  track: Track;
  summary: string;
  tech: string[];
  status: ProjectStatus;
  githubUrl: string;
  liveUrl: string;
}

export const TRACK_LABELS: Record<Track, string> = {
  "data-analyst": "Data Analyst",
  "data-engineer": "Data Engineer",
  "web-developer": "Web Developer",
};

/**
 * All 14 projects in the portfolio program's build order.
 * Honest status: WD-1 is being built now; DA-1, DE-1, DA-2, WD-2, DE-4, DA-3, WD-3,
 * DE-2 and DA-4 are complete; the other 5 are coming soon.
 * No project links to a live demo or repo that does not exist yet.
 */
export const PROJECTS: Project[] = [
  {
    slug: "wd-1-portfolio",
    title: "WD-1 · Personal Portfolio Website",
    shortTitle: "Personal Portfolio Website",
    track: "web-developer",
    summary:
      "The site you're looking at: a fast, accessible portfolio showcasing all 14 projects with full case studies.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    status: "in-progress",
    githubUrl: "https://github.com/CodeMasters402/wd-1-portfolio",
    liveUrl: "https://wd-1-portfolio.vercel.app",
  },
  {
    slug: "da-1-ecommerce-dashboard",
    title: "DA-1 · E-commerce Sales Performance Dashboard",
    shortTitle: "E-commerce Sales Dashboard",
    track: "data-analyst",
    summary:
      "Sales, revenue and customer behaviour from the Brazilian Olist dataset, explored in SQL and shown in an interactive dashboard.",
    tech: ["PostgreSQL", "SQL", "pandas", "Streamlit"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/da-1-ecommerce-sales-dashboard",
    liveUrl: "#",
  },
  {
    slug: "de-1-batch-etl-prefect",
    title: "DE-1 · Batch ETL + Warehouse with Python, Prefect, dbt & PostgreSQL",
    shortTitle: "Batch ETL + Warehouse",
    track: "data-engineer",
    summary:
      "Nightly batch pipeline turning raw NYC taxi Parquet files into a star-schema warehouse, modelled with dbt and orchestrated with Prefect.",
    tech: ["Python", "Prefect", "dbt", "PostgreSQL", "Streamlit"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/de-1-batch-etl-warehouse",
    liveUrl: "#",
  },
  {
    slug: "da-2-customer-churn",
    title: "DA-2 · Customer Churn Analysis & Prediction",
    shortTitle: "Customer Churn Prediction",
    track: "data-analyst",
    summary:
      "Which telecom customers are about to leave, and why — a churn model with explanations, not just a score.",
    tech: ["Python", "scikit-learn", "SHAP", "Streamlit"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/da-2-customer-churn",
    liveUrl: "#",
  },
  {
    slug: "wd-2-ecommerce-store",
    title: "WD-2 · Full-Stack E-commerce Store",
    shortTitle: "Full-Stack E-commerce Store",
    track: "web-developer",
    summary:
      "A complete online store: catalogue, cart, checkout, payments and an admin dashboard.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Auth.js", "Stripe"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/wd-2-ecommerce-store",
    liveUrl: "#",
  },
  {
    slug: "de-4-api-ingestion-prefect",
    title: "DE-4 · API Ingestion Pipeline with DQ + CI/CD",
    shortTitle: "API Ingestion Pipeline",
    track: "data-engineer",
    summary:
      "Daily weather data for 10 cities including Karachi, Lahore and Islamabad, ingested, validated and tested automatically.",
    tech: ["Python", "Prefect", "DuckDB", "dbt", "Soda", "GitHub Actions"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/de-4-weather-api",
    liveUrl: "#",
  },
  {
    slug: "da-3-hr-attrition",
    title: "DA-3 · HR Attrition & Workforce Analytics",
    shortTitle: "HR Attrition Analytics",
    track: "data-analyst",
    summary:
      "Why employees leave and where the risk sits, from the IBM HR dataset.",
    tech: ["Python", "pandas", "scikit-learn", "Excel", "Streamlit"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/da-3-hr-attrition-analytics",
    liveUrl: "https://da-3-hr-attrition-analytics.streamlit.app/",
  },
  {
    slug: "wd-3-realtime-chat",
    title: "WD-3 · Real-Time Chat App",
    shortTitle: "Real-Time Chat App",
    track: "web-developer",
    summary:
      "Instant messaging with rooms, file uploads and JWT auth.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB Atlas"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/wd-3-realtime-chat",
    liveUrl: "#",
  },
  {
    slug: "de-2-crypto-pipeline",
    title: "DE-2 · Real-Time Crypto Pipeline with Python Polling + DuckDB",
    shortTitle: "Real-Time Crypto Pipeline",
    track: "data-engineer",
    summary:
      "CoinGecko prices polled every minute into DuckDB, with rolling aggregates on a live Streamlit dashboard.",
    tech: ["Python", "DuckDB", "Streamlit"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/de-2-crypto-pipeline",
    liveUrl: "#",
  },
  {
    slug: "da-4-ab-test-analysis",
    title: "DA-4 · Marketing A/B Test Analysis",
    shortTitle: "Marketing A/B Test Analysis",
    track: "data-analyst",
    summary:
      "Did the ad actually win? A proper significance test on 588,101 users: +43.1% lift, with a decision memo.",
    tech: ["Python", "scipy", "Streamlit"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/da-4-ab-test-analysis",
    liveUrl: "#",
  },
  {
    slug: "wd-4-kanban-saas",
    title: "WD-4 · SaaS Project Management Kanban",
    shortTitle: "SaaS Kanban Board",
    track: "web-developer",
    summary:
      "FlowBoard: drag-and-drop Kanban for small teams, Supabase RLS + realtime schema, local demo mode.",
    tech: ["Next.js", "Supabase", "dnd-kit", "Playwright"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/wd-4-kanban-saas",
    liveUrl: "#",
  },
  {
    slug: "da-5-retail-forecasting",
    title: "DA-5 · Retail Sales Forecasting",
    shortTitle: "Retail Sales Forecasting",
    track: "data-analyst",
    summary:
      "SARIMA vs Prophet backtested on 45 Walmart stores: SARIMA 3.51% MAPE, 12-week forecasts for every store.",
    tech: ["Python", "SARIMA", "Prophet", "Streamlit"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/da-5-retail-forecasting",
    liveUrl: "#",
  },
  {
    slug: "de-5-cdc-postgres-scd2",
    title: "DE-5 · CDC with PostgreSQL Logical Replication + SCD Type 2",
    shortTitle: "CDC + SCD Type 2",
    track: "data-engineer",
    summary:
      "Every database change captured with native PostgreSQL logical replication and replayed into a warehouse with full history.",
    tech: ["PostgreSQL", "CDC", "SCD Type 2", "Python"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/de-5-cdc-scd2",
    liveUrl: "#",
  },
  {
    slug: "wd-5-job-board",
    title: "WD-5 · Job Board with Applicant Tracking",
    shortTitle: "Job Board + ATS",
    track: "web-developer",
    summary:
      "HireBoard: job listings, CV applications and a five-stage applicant pipeline — Django REST + JWT + Swagger behind a Next.js frontend.",
    tech: ["Next.js", "Django REST", "PostgreSQL", "JWT"],
    status: "completed",
    githubUrl: "https://github.com/CodeMasters402/wd-5-job-board",
    liveUrl: "#",
  },
];

export const FEATURED_SLUGS = [
  "wd-1-portfolio",
  "da-1-ecommerce-dashboard",
  "de-1-batch-etl-prefect",
  "da-2-customer-churn",
  "wd-2-ecommerce-store",
  "de-4-api-ingestion-prefect",
];

export const FEATURED_PROJECTS: Project[] = FEATURED_SLUGS.map(
  (slug) => PROJECTS.find((p) => p.slug === slug)!
);
