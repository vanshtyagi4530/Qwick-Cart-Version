import axios from "axios";

const authApi = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

export const registerUserApi = async (userData) => {
  try {
    const response = await authApi.post("/register", userData);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const verifyOtpApi = async (otp) => {
  try {
    const response = await authApi.post("/verify-otp", { otp });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const loginUserApi = async (userData) => {
  try {
    const response = await authApi.post("/login", userData);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getCurrentUserApi = async () => {
  try {
    const response = await authApi.get("/me");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const logoutUserApi=async()=>{
  try{
  let response=await authApi.post("/logout")
  return response.data
  }catch(err){
    console.log(err);
    throw err;
  }
}
