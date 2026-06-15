import { api } from "./api";

export const createCampaign = async (
  payload: any
) => {
  const response = await api.post(
    "/campaigns/create",
    payload
  );

  return response.data;
};

export const sendCampaign = async (
  campaignId: number
) => {
  const response = await api.post(
    `/campaigns/${campaignId}/send`
  );

  return response.data;
};