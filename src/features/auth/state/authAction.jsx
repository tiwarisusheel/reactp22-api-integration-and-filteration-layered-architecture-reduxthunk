import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../../config/apiAxiosInstance";
import { toast } from "react-toastify";

//thunkApi just a keyword for catching erros and credentials is data

export const loginUserAction = createAsyncThunk("auth/login", async(credentials, thunkApi )=>{
    try {
          console.log("Thunk action triggered.....")
          const res = await api.post("/auth/login", credentials)
          toast.success("User Logged In");
          console.log("login api res", res)
          localStorage.setItem("accessToken", res.data.accessToken)
          return res.data;
        } catch (error) {
          toast.error("Login failed");
          return thunkApi.rejectWithValue(error.response?.data?.message || "Login failed")
        }
    }
 )

export const hydrateUserAction = createAsyncThunk("/auth/hydrate", async(_, thunkApi)=>{
   const token = localStorage.getItem("accessToken");
    try {
      const res = await api.get("/auth/me", {
        headers: {
       'Authorization': `Bearer ${token}`, // Pass JWT via Authorization header
      }, 
      })
      return res.data;
    } catch (error) {
       toast.error("UnAuthorized User")
       return thunkApi.rejectWithValue("UnAuthorized User");
    }
})