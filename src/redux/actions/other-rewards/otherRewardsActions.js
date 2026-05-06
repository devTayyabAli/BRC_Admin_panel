import api from "../../../authServices/axios-config/api";
import { OTHER_GIFT_REWARDS } from "../../constant/otherRewards/otherRewardsConstants";

export const getOtherRewards = (params) => async (dispatch) => {
  dispatch({ type: OTHER_GIFT_REWARDS.REQUEST });
  try {
    const { data, status } = await api.get(
      "/admin/other-reward",
      {
        params,
      }
    );
    dispatch({ type: OTHER_GIFT_REWARDS.SUCCESS, payload: data, status });
  } catch (error) {
    dispatch({ type: OTHER_GIFT_REWARDS.FAIL, payload: error });
  }
};
