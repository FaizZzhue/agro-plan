export type SegmentedContact = { unit: string; email: string; scope: string };
export type DivisionItem = { division: string; scope: string; description: string };
export type MilestoneItem = { stage: string; title: string; detail: string };
export type TbsQualityItem = { parameter: string; target: string; purpose: string };
export type ShapDatum = { feature: string; value: string; shapTon: number };
export type ModelMetricRow = { algorithm: string; role: string; mae: number; rmse: number; mape: number; r2: number };
export type FaqItem = { question: string; answer: string };
export type EthicsRow = { title: string; body: string };

export type ValueChainStage = {
  id: string;
  title: string;
  summary: string;
  monitoredParams: string;
  division: string;
  output: string;
};

export type DualTrackColumn = { title: string; subtitle: string; points: readonly string[] };
export type SustainabilityPractice = { id: string; title: string; summary: string; practices: readonly string[] };
export type ZigZagPillar = { category: string; title: string; description: string; image: string; alt: string; maskClass: string; reverse: boolean };
export type ComparisonMode = { label: string; headline: string; points: readonly string[] };

export type ResourceDocument = {
  id: string;
  category: "Kebijakan" | "Operasional" | "Analitik" | "Kemitraan";
  status: "Ringkasan Web" | "Templat Contoh";
  title: string;
  updated: string;
  summary: string;
  highlights: readonly string[];
};

export type FieldArticle = {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: readonly string[];
};

export type PartnershipScheme = {
  tag: string;
  title: string;
  description: string;
  surface: string;
  tagColor: string;
  descColor: string;
  span: string;
};

export type CarouselStageItem = {
  id: string;
  status: string;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
};
