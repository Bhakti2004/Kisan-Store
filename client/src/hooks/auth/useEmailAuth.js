import React from "react";
import useHttpClient from "../api/useHttpClient";
import { LOGIN, SIGNUP, VERIFY } from "../../constants/apiEndpoints";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

const useEmailAuth = () => {
  const navigate = useNavigate();
  const [cookies, setCookie] = useCookies(["seller_access_token", "user_access_token", "brandName"]);
  const { sendRequest, isLoading } = useHttpClient();

  // SIGNUP
  const handleSignup = async (type, formData) => {
    try {
      await sendRequest(SIGNUP(type), "POST", formData);
    } catch (error) {
      console.log(error);
    }
  };

  // LOGIN (🔥 FIXED)
  const handleLogin = async (type, formData) => {
    try {
      const res = await sendRequest(LOGIN(type), "POST", formData, {}, true, true); // withCredentials: true

      console.log("LOGIN RESPONSE:", res.data);

      // Support cookie auth + localStorage fallback
      const token = res?.data?.token || cookies[`${type}_access_token`];
      const brandName = res?.data?.brandName || cookies.brandName;

      if (token) {
        localStorage.setItem("token", token);
      }

      if (brandName) {
        setCookie("brandName", brandName, { path: "/" });
      }

      // NAVIGATION
      if (type === "seller") {
        navigate("/sellerdashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // VERIFY ACCOUNT
  const verifyAccount = async (type, token) => {
    try {
      const resp = await sendRequest(
        VERIFY(type, token),
        "PATCH",
        null,
        null,
        false
      );
      return resp.status;
    } catch (error) {
      console.log(error);
      return error.response?.status;
    }
  };

  return { isLoading, handleSignup, handleLogin, verifyAccount };
};

export default useEmailAuth;