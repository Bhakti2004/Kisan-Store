import React, { useState } from "react";
import axios from "axios";
import { notify } from "../../utils/helper/notification";
import { notifyType } from "../../utils/helper/notificationType";
import { useCookies } from "react-cookie";

axios.defaults.baseURL = import.meta.env.VITE_CROPCONNECT_API;

const useHttpClient = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [cookies] = useCookies(["seller_access_token", "user_access_token"]);

  const sendRequest = async (
    url,
    method = "GET",
    body = null,
    headers = {},
    showToast = true,
    withCredentials = false
  ) => {
    setIsLoading(true);
    try {
      const response = await axios({
        url,
        method,
        data: body,
        headers,
        withCredentials,
      });

      console.log("URL RESPONSE", url, " ", response);
      if (showToast) notify(response.data.message, "success");
      return response;
    } catch (error) {
      console.log(error);

      if (error.response?.status === 504) {
        notify(
          "Gateway timeout occurred. Please try to reload the page.",
          "error"
        );
        return;
      }

      if (showToast)
        notify(
          error.response?.data?.message,
          notifyType(error.response?.status)
        );

      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const sendAuthorizedRequest = async (
    requestType = "user",
    url,
    method = "GET",
    body = null,
    headers = {},
    showToast = true,
    withCredentials = false
  ) => {
    const cookieToken = cookies[`${requestType}_access_token`];
    const localToken = localStorage.getItem("token");
    const token = cookieToken || localToken;

    if (!token) {
      notify("Please login as seller to continue", "info");
      return false;
    }

    return await sendRequest(
      url,
      method,
      body,
      {
        authorization: `Bearer ${token}`,
        ...headers,
      },
      showToast,
      true // withCredentials: true
    );
  };

  return { isLoading, sendRequest, sendAuthorizedRequest, setIsLoading };
};

export default useHttpClient;