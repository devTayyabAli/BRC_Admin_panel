import api from "../../../authServices/axios-config/api";
import { ALL_TICKETS, SUPPORT, TICKETS_BYID, TODAY_TICKETS, UPDATE_TICKETS_BYID } from "../../constant/support/supportConstants";


export const getAllTicketsDashboardCards = (params) => async (dispatch) => {
  dispatch({ type: SUPPORT.REQUEST });
  try {
    const { data, status } = await api.get("support/counts");
    dispatch({ type: SUPPORT.SUCCESS, payload: data, status });
  } catch (error) {
    dispatch({ type: SUPPORT.FAIL, payload: error });
  }
};


export const getToadyTickets = (params) => async (dispatch) => {
    dispatch({ type: TODAY_TICKETS.REQUEST });
    try {
      const { data, status } = await api.get("support/today");
      dispatch({ type: TODAY_TICKETS.SUCCESS, payload: data, status });
    } catch (error) {
      dispatch({ type: TODAY_TICKETS.FAIL, payload: error });
    }
  };


  export const getAllTickets = (params) => async (dispatch) => {
    dispatch({ type: ALL_TICKETS.REQUEST });
    try {
      const { data, status } = await api.get("/support");
      dispatch({ type: ALL_TICKETS.SUCCESS, payload: data, status });
    } catch (error) {
      dispatch({ type: ALL_TICKETS.FAIL, payload: error });
    }
  };

  export const getTicketsById = ({ id }) => async (dispatch) => {
    dispatch({ type: TICKETS_BYID.REQUEST });
    try {
      const { data, status } = await api.get(`/support/tickets/${id}`);
      dispatch({ type: TICKETS_BYID.SUCCESS, payload: data, status });
    } catch (error) {
      dispatch({ type: TICKETS_BYID.FAIL, payload: error });
    }
  };


  export const updateTicketsById = ({ id,values }) => async (dispatch) => {
    dispatch({ type: UPDATE_TICKETS_BYID.REQUEST });
    try {
      const { data, status } = await api.put(`/support/${id}`,values);
      dispatch({ type: UPDATE_TICKETS_BYID.SUCCESS, payload: data, status });
    } catch (error) {
      dispatch({ type: UPDATE_TICKETS_BYID.FAIL, payload: error });
    }
  };
