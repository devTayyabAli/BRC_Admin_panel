import api from "../../../authServices/axios-config/api";
import {
  DASHBOARD,
  SALE_KGC,
  STAKE_REWARDS,
} from "../../constant/dashboard/dashboardConstants";

export const getAllUDashboardCards = (params) => async (dispatch) => {
  dispatch({ type: DASHBOARD.REQUEST });
  try {
    const { data, status } = await api.get("/admin/statistics" , {params});
    dispatch({ type: DASHBOARD.SUCCESS, payload: data, status });
  } catch (error) {
    dispatch({ type: DASHBOARD.FAIL, payload: error });
  }
};
export const getStakeReward =
  // () =>
  ( params ) =>
  async (dispatch) => {
    dispatch({ type: STAKE_REWARDS.REQUEST });
    try {
      // const { data, status } = await api.get(
      //   `/admin/today-stake-reward/${userId}${
      //     params && `?page=${params?.page}&limit=${params?.limit}`
      //   }`
      // console.log(params , 'thunk');
      const { data, status } = await api.get(`/admin/today-stake-reward` , {params});
      dispatch({
        type: STAKE_REWARDS.SUCCESS,
        payload: data,
        status,
      });
    } catch (error) {
      dispatch({ type: STAKE_REWARDS.FAIL, payload: error });
    }
  };


  export const getSale =
  // () =>
  ( params ) =>
  async (dispatch) => {
    dispatch({ type: SALE_KGC.REQUEST });
    try {
      const { data, status } = await api.get(`/admin/today-sale` , {params});
      dispatch({
        type: SALE_KGC.SUCCESS,
        payload: data,
        status,
      });
    } catch (error) {
      dispatch({ type: SALE_KGC.FAIL, payload: error });
    }
  };