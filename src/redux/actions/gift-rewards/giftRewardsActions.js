import api from "../../../authServices/axios-config/api.js";
import {
  ALL_GIFT_REWARDS,
  GIFT_REWARDS_STATUS,
} from "../../constant/giftRewards/giftRewardsConstants.js";

export const getAllGiftRewards = (params) => async (dispatch) => {
  dispatch({ type: ALL_GIFT_REWARDS.REQUEST });
  try {
    const { data, status } = await api.get("/gift/requests", {
      params,
    });
    dispatch({ type: ALL_GIFT_REWARDS.SUCCESS, payload: data.data, status });
  } catch (error) {
    dispatch({ type: ALL_GIFT_REWARDS.FAIL, payload: error });
  }
};
export const changeGiftStatus =
  ({ id, params, body }) =>
  async (dispatch) => {
    dispatch({ type: GIFT_REWARDS_STATUS.REQUEST });
    try {
      const { data, status } = await api.put(
        `gift/update/requestStatus/${id}`,
        body
      );
      dispatch({
        type: GIFT_REWARDS_STATUS.SUCCESS,
        payload: data.data,
        status,
      });
      dispatch(getAllGiftRewards(params));
    } catch (error) {
      dispatch({ type: GIFT_REWARDS_STATUS.FAIL, payload: error });
    }
  };
