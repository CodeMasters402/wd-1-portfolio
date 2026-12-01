import type { ComponentType } from "react";

// Explicit static imports — one per project. A dynamic template import
// would depend on bundler context-module behaviour; this map is
// deterministic and type-checked at build time.
import Wd1Portfolio from "@/content/projects/wd-1-portfolio.mdx";
import Da1EcommerceDashboard from "@/content/projects/da-1-ecommerce-dashboard.mdx";
import De1BatchEtlPrefect from "@/content/projects/de-1-batch-etl-prefect.mdx";
import Da2CustomerChurn from "@/content/projects/da-2-customer-churn.mdx";
import Wd2EcommerceStore from "@/content/projects/wd-2-ecommerce-store.mdx";
import De4ApiIngestionPrefect from "@/content/projects/de-4-api-ingestion-prefect.mdx";
import Da3HrAttrition from "@/content/projects/da-3-hr-attrition.mdx";
import Wd3RealtimeChat from "@/content/projects/wd-3-realtime-chat.mdx";
import De2CryptoPipeline from "@/content/projects/de-2-crypto-pipeline.mdx";
import Da4AbTestAnalysis from "@/content/projects/da-4-ab-test-analysis.mdx";
import Wd4KanbanSaas from "@/content/projects/wd-4-kanban-saas.mdx";
import De3CloudDataLakeAws from "@/content/projects/de-3-cloud-data-lake-aws.mdx";
import Da5RetailForecasting from "@/content/projects/da-5-retail-forecasting.mdx";
import De5CdcPostgresScd2 from "@/content/projects/de-5-cdc-postgres-scd2.mdx";
import Wd5JobBoard from "@/content/projects/wd-5-job-board.mdx";

/** MDX body component for one project's case study. */
export type CaseStudyBody = ComponentType;

const CASE_STUDIES: Record<string, CaseStudyBody> = {
  "wd-1-portfolio": Wd1Portfolio,
  "da-1-ecommerce-dashboard": Da1EcommerceDashboard,
  "de-1-batch-etl-prefect": De1BatchEtlPrefect,
  "da-2-customer-churn": Da2CustomerChurn,
  "wd-2-ecommerce-store": Wd2EcommerceStore,
  "de-4-api-ingestion-prefect": De4ApiIngestionPrefect,
  "da-3-hr-attrition": Da3HrAttrition,
  "wd-3-realtime-chat": Wd3RealtimeChat,
  "de-2-crypto-pipeline": De2CryptoPipeline,
  "da-4-ab-test-analysis": Da4AbTestAnalysis,
  "wd-4-kanban-saas": Wd4KanbanSaas,
  "de-3-cloud-data-lake-aws": De3CloudDataLakeAws,
  "da-5-retail-forecasting": Da5RetailForecasting,
  "de-5-cdc-postgres-scd2": De5CdcPostgresScd2,
  "wd-5-job-board": Wd5JobBoard,
};

export function getCaseStudyBody(slug: string): CaseStudyBody | undefined {
  return CASE_STUDIES[slug];
}
