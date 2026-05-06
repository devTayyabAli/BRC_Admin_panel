import api from "../../../authServices/axios-config/api";
import { STAKING_PAGE_LIST } from "../../constant/stakingPage/stakingPageConstants";

export const getStakingPageList = (params) => async (dispatch) => {
  dispatch({ type: STAKING_PAGE_LIST.REQUEST });
  try {
    const { data, status } = await api.get("/admin/stake-list", {
      params,
    });
    dispatch({ type: STAKING_PAGE_LIST.SUCCESS, payload: data, status });
  } catch (error) {
    dispatch({ type: STAKING_PAGE_LIST.FAIL, payload: error });
  }
};

export const stakeKGC = async (stakeData) => {
  try {
    const response = await api.post("/stake", stakeData);
    return response?.data;
  } catch (err) {
    console.error("stakeKGC ~ err:", err);
    throw err;
  }
};

export const stakeKGCOnTransaction = async (stakeData) => {
  try {
    const response = await api.post(
      `/stake/complete/${stakeData?.id}`,
      stakeData.data
    );
    return response?.data;
  } catch (err) {
    console.error("StakeKGCOnComplete ~ err:", err);
    throw err;
  }
};

export const completeStake = async (txHash) => {
  try {
    const response = await api.post(`/transaction/stake/${txHash}`);
    return response?.data;
  } catch (err) {
    console.error("completeStack ~ err:", err);
    throw err;
  }
};
