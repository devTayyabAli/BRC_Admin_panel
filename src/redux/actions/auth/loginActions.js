// import axios from "axios";
import { LOGIN } from "../../constant/auth/loginConstants";
import api from "../../../authServices/axios-config/api";
import { history } from "../../../history";

const setLocalData = (response) => {
  const data = {
    email: response.data.email,
    accessToken: response.data.token,
    role: response.data.role,
    name: response.data.name,
    userName: response.data.userName,
    status: response.data.status,
    profilePicture: response.data.profilePicture,
    emailVerified: response.data.emailVerified,
  };
  localStorage.setItem("userData", JSON.stringify(data));
  history.push("/dashboard");
};

export const loginAction = (dataObj) => async (dispatch) => {
  dispatch({ type: LOGIN.REQUEST });
  try {
    const { data, status } = await api.post("/admin/signin", dataObj);
    if (data.data.role !== "admin") {
      dispatch({
        type: LOGIN.FAIL,
        payload: {
          response: { status: "403", data: { message: "No Admin privileges" } },
        },
      });
    } else {
      dispatch({ type: LOGIN.SUCCESS, payload: data.data, status });
      setLocalData(data);
    }
  } catch (error) {
    dispatch({ type: LOGIN.FAIL, payload: error });
  }
};
