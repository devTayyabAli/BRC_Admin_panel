import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});
// Add a request interceptor to include the authentication token in the headers
api.interceptors.request.use(
  (config) => {
    const userData = localStorage.getItem('userData');
    if (userData) {
      const data = JSON.parse(userData);
      if (data.accessToken) {
        config.headers["Authorization"] = `Bearer ${data.accessToken}`;
      } else {
        // Handle case where accessToken is missing
        // console.error("Access token is missing in user data:", data);
      }
    } else {
      // Handle case where userData is missing
      // console.error("User data is missing from localStorage");
    }
    return config;
  },
  (error) => {
    // Handle request interception error
    // console.error("Request interception error:", error);
    return Promise.reject(error);
  }
);


export default api;

