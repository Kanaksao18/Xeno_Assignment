import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_CRM_API_URL ?? "http://localhost:8082",
});

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
};

export type CampaignGeneration = {
  segmentName: string;
  audienceSize: string;
  channel: string;
  message: string;
  reasoning: string;
};

export type SegmentGeneration = {
  segmentName: string;
  minSpend: number;
  inactiveDays: number;
  city: string;
  reasoning: string;
};

export type Analytics = {
  sent: number;
  delivered: number;
  opened: number;
  read: number;
  clicked: number;
  converted: number;
  failed: number;
};

export type AnalyticsInsights = {
  recommendations: string[];
  bestPerformingChannel: string;
  suggestedNextCampaign: string;
};

export type Campaign = {
  id: number;
  name: string;
  channel: string;
  status: string;
  message: string;
  createdAt: string;
};

export async function generateCampaign(goal: string) {
  const response = await api.post<ApiResponse<CampaignGeneration>>(
    "/campaigns/generate",
    { goal }
  );
  return response.data.data;
}

export async function generateSegment(prompt: string) {
  const response = await api.post<ApiResponse<SegmentGeneration>>(
    "/segments/generate",
    { prompt }
  );
  return response.data.data;
}

export async function getAnalytics() {
  const response = await api.get<ApiResponse<Analytics>>("/analytics");
  return response.data.data;
}

export async function getAnalyticsInsights() {
  const response = await api.get<ApiResponse<AnalyticsInsights>>(
    "/analytics/insights"
  );
  return response.data.data;
}

export async function getRecentCampaigns() {
  const response = await api.get<ApiResponse<Campaign[]>>("/campaigns/recent");
  return response.data.data;
}

