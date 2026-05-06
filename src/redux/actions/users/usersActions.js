import {
  ALL_USERS,
  USER_DETAIL,
  SINGLE_USER,
  UPDATE_USER,
  USER_STAKES,
  USER_REWARDS,
  STAKE_HISTORY,
  USER_TEAM,
  UPDATE_STAKE,
  USER_WITHDRAW,
  USER_SALE,
  USER_FundTransFer,
  USER_PROFILE,
  USER_TEAM_REWARD,
  ALL_DAILY_USERS,
  UPDATE_USER_STATUS,
  UPDATE_USER_REWARD_STATUS,
  ADD_BANNER,
  GET_BANNER,
  DELETE_BANNER,
  BANNED_USERS,
  USER_RANK,
} from "../../constant/users/userConstants";
import api from "../../../authServices/axios-config/api";
import { USER_SELL_STATUS } from "../../constant/userSellKGC/userSellKGC";
import toast from "react-hot-toast";

export const getAllUsersApi = (params) => async (dispatch) => {
  dispatch({ type: ALL_USERS.REQUEST });
  try {
    const { data, status } = await api.get(
      `/admin/user-list`, { params }
    );
    dispatch({ type: ALL_USERS.SUCCESS, payload: data, status });
  } catch (error) {
    dispatch({ type: ALL_USERS.FAIL, payload: error });
  }
};
// Get User Detail by Id API
export const getSingleUserApi =
  ({ id }) =>
    async (dispatch) => {
      dispatch({ type: SINGLE_USER.REQUEST });
      try {
        const { data, status } = await api.get(`/admin/user-detail/${id}`);
        dispatch({ type: SINGLE_USER.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: SINGLE_USER.FAIL, payload: error });
      }
    };

// get a user's staking list
export const getUserStakingList =
  ({ params, userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_STAKES.REQUEST });
      try {
        const { data, status } = await api.get(`/admin/stake-list/${userId}`, {
          params,
        });
        dispatch({ type: USER_STAKES.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: USER_STAKES.FAIL, payload: error });
      }
    };
// get a user's team details
export const getUserTeamDetails =
  ({ params, userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_TEAM.REQUEST });
      try {
        const { data, status } = await api.get(`/admin/teams/${userId}`, {
          params,
        });
        dispatch({ type: USER_TEAM.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: USER_TEAM.FAIL, payload: error });
      }
    };

export const getUserRewardsList =
  ({ params, userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_REWARDS.REQUEST });
      try {
        const { data, status } = await api.get(`/admin/reward-list/${userId}`, {
          params,
        });

        dispatch({ type: USER_REWARDS.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: USER_REWARDS.FAIL, payload: error });
      }
    };


export const getUserWithdrawList =
  ({ params, userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_WITHDRAW.REQUEST });
      try {
        const { data } = await api.get(`/admin/withdrawals-list/${userId}`, {
          params,
        });

        dispatch({ type: USER_WITHDRAW.SUCCESS, payload: data });
      } catch (error) {
        dispatch({ type: USER_WITHDRAW.FAIL, payload: error });
      }
    };

export const getUserSellKGCList =
  ({ params, userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_SALE.REQUEST });
      try {
        const { data } = await api.get(`/admin/sellToken-list/${userId}`, {
          params,
        });

        dispatch({ type: USER_SALE.SUCCESS, payload: data });
      } catch (error) {
        dispatch({ type: USER_SALE.FAIL, payload: error });
      }
    };


export const getUserFundsTransferList =
  ({ params, userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_FundTransFer.REQUEST });
      try {
        const { data } = await api.get(`/admin/fundTransfer-list/${userId}`, {
          params,
        });

        dispatch({ type: USER_FundTransFer.SUCCESS, payload: data });
      } catch (error) {
        dispatch({ type: USER_FundTransFer.FAIL, payload: error });
      }
    };

export const getUserProfile =
  ({ params, userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_PROFILE.REQUEST });
      try {
        const { data } = await api.get(`/admin/profile/${userId}`, {
          params,
        });

        dispatch({ type: USER_PROFILE.SUCCESS, payload: data });
      } catch (error) {
        dispatch({ type: USER_PROFILE.FAIL, payload: error });
      }
    };

export const getStakeHistory =
  ({ params, stakeId }) =>
    async (dispatch) => {
      dispatch({ type: STAKE_HISTORY.REQUEST });
      try {
        const { data, status } = await api.get(`/admin/stakeReward/${stakeId}`, {
          params,
        });
        dispatch({ type: STAKE_HISTORY.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: STAKE_HISTORY.FAIL, payload: error });
      }
    };

export const userDetailResetAction = (dataObj) => async (dispatch) => {
  dispatch({ type: USER_DETAIL.RESET });
};

export const updateUserStatus =
  ({ id, body, persistedParams }) =>
    async (dispatch) => {
      dispatch({ type: UPDATE_USER.REQUEST });
      try {
        const { data, status } = await api.put(`/admin/${id}/status`, body);
        dispatch({ type: UPDATE_USER.SUCCESS, payload: data, status });
        dispatch(getAllUsersApi(persistedParams));
      } catch (error) {
        dispatch({ type: UPDATE_USER.FAIL, payload: error });
      }
    };


export const updateUserWithdrawStatus =
  ({ id, body }) =>
    async (dispatch) => {
      dispatch({ type: UPDATE_USER_STATUS.REQUEST });
      try {
        const { data, status } = await api.put(`/admin/${id}/withdrawstatus`, body);
        dispatch({ type: UPDATE_USER_STATUS.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: UPDATE_USER_STATUS.FAIL, payload: error });
      }
    };


    export const updateUserLevelIncomeRewardStatus =
  ({ id, body }) =>
    async (dispatch) => {
      dispatch({ type: UPDATE_USER_REWARD_STATUS.REQUEST });
      try {
        const { data, status } = await api.put(`/admin/${id}/levelIncomeStatus`, body);
        dispatch({ type: UPDATE_USER_REWARD_STATUS.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: UPDATE_USER_REWARD_STATUS.FAIL, payload: error });
      }
    };

export const updateUSERResetAction = () => async (dispatch) => {
  dispatch({ type: UPDATE_USER.RESET });
};



export const updateStakeStatus =
  ({ id, body, persistedParams }) =>
    async (dispatch) => {
      dispatch({ type: UPDATE_STAKE.REQUEST });
      try {
        const { data, status } = await api.put(`/admin/updateStaking/${id}/status`, body);
        dispatch({ type: UPDATE_STAKE.SUCCESS, payload: data, status });
        dispatch(getUserStakingList({ persistedParams, userId: data?.stake?.userId }));
      } catch (error) {
        dispatch({ type: UPDATE_STAKE.FAIL, payload: error });
      }
    };

export const updateSTAKEResetAction = () => async (dispatch) => {
  dispatch({ type: UPDATE_STAKE.RESET });
};

export const getUserTeamRewardDetails =
  ({ userId, endDate, startDate, }) =>
    async (dispatch) => {
      dispatch({ type: USER_TEAM_REWARD.REQUEST });
      try {
        const { data, status } = await api.get(`/admin/teamTotalReward/${userId}?startDate=${startDate}&endDate=${endDate}`);
        dispatch({ type: USER_TEAM_REWARD.SUCCESS, payload: data, status });
      } catch (error) {
        dispatch({ type: USER_TEAM_REWARD.FAIL, payload: error });
      }
    };


export const getAllDailyUsersApi = (params) => async (dispatch) => {
  dispatch({ type: ALL_DAILY_USERS.REQUEST });
  try {
    const { data } = await api.get(
      `/admin/today-users`, { params }
    );
    dispatch({ type: ALL_DAILY_USERS.SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: ALL_DAILY_USERS.FAIL, payload: error });
  }
};


export const getBannedUsersApi = (params) => async (dispatch) => {
  dispatch({ type: BANNED_USERS.REQUEST });
  try {
    const { data } = await api.get(
      `/admin/today-banned-users`, { params }
    );
    dispatch({ type: BANNED_USERS.SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: BANNED_USERS.FAIL, payload: error });
  }
};

export const addBannerApi = (params) => async (dispatch) => {
  dispatch({ type: ADD_BANNER.REQUEST });
  try {
     const response = await api.post("/admin/banner/", params, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if(response?.data?.success==true){
        toast.success("News Banner update successfully")
      }
    dispatch({ type: ADD_BANNER.SUCCESS, payload: response });
  } catch (error) {
    toast.error("Error while adding news banner");
    dispatch({ type: ADD_BANNER.FAIL, payload: error });
  }
};


export const getBannerApi = (params) => async (dispatch) => {
  dispatch({ type: GET_BANNER.REQUEST });
  try {
    const  {data}  = await api.get(
      `/admin/banner`
    );
    dispatch({ type: GET_BANNER.SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: GET_BANNER.FAIL, payload: error });
  }
};


export const deleteBannerApi = (params) => async (dispatch) => {
  dispatch({ type: DELETE_BANNER.REQUEST });
  try {
     const response = await api.delete(`/admin/banner/${params}`);
      if(response?.data?.success==true){
        toast.success("News Banner delete successfully")
      }
    dispatch({ type: DELETE_BANNER.SUCCESS, payload: response });
  } catch (error) {
    toast.error("Error while delete news banner");
    dispatch({ type: DELETE_BANNER.FAIL, payload: error });
  }
};


export const getUserRankStatus =
  ({ userId }) =>
    async (dispatch) => {
      dispatch({ type: USER_RANK.REQUEST });
      try {
        const {data}  = await api.get(`/admin/get-rank-status/${userId}`);

        dispatch({ type: USER_RANK.SUCCESS, payload: data });
      } catch (error) {
        dispatch({ type: USER_RANK.FAIL, payload: error });
      }
    };