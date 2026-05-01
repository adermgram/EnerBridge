export type InsightType = "critical" | "opportunity" | "alert" | "prediction";

export interface AIInsight {
  id: string;
  type: InsightType;
  title: string;
  description: string;
  confidencePct: number;
  impactLabel: string;
  impactValue: string;
  impactPositive: boolean;
  countryCode?: string;
  countryName?: string;
  region?: string;
  createdAt: string;
}

export interface AISignal {
  id: string;
  icon: "alert" | "opportunity" | "price" | "prediction";
  title: string;
  description: string;
  timeAgo: string;
  urgent?: boolean;
}
