import api from "../../../authServices/axios-config/api";

export const setRate = async (tokenData) => {
    try {
      const response = await api.post(
        `/admin/save-token-rate`,
        tokenData
      );
      return response?.data;
    } catch (err) {
      console.error("setRate ~ err:", err);
      throw err;
    }
  };
  
  export const fetchRate = async () => {
    try {
      const response = await api.get(`/admin/latest-token-rate/`);
      return response?.data;
    } catch (err) {
      console.error("fetch rate ~ err:", err);
      throw err;
    }
  };
  