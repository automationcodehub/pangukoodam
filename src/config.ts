export const features = {
  version: "1.1.0",
  commercialData: false,
  referrals: false,
  paidPlans: false,
  ai: false,
};
export type Partnership = {
  broker: string;
  status:
    | "Not Applied"
    | "Applied"
    | "Pending Approval"
    | "Approved"
    | "Active"
    | "Suspended";
  approvedUrl?: string;
};
export interface RevenueService {
  summary(): Promise<
    {
      broker: string;
      clicks: number;
      confirmedConversions: number;
      paidRupees: number;
    }[]
  >;
}
export interface LearningProvider {
  explain(term: string, language: "ta" | "en" | "tanglish"): Promise<string>;
}
