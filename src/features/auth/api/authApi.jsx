// import { api } from "../../../config/apiAxiosInstance"


// export const loginUserApi = async (credentials) =>{
//     try {
//       const res = await api.post("/auth/login", credentials)
//       console.log("login api res", res)
//     //   console.log("token",  res.data.accessToken)
//       localStorage.setItem("accessToken", res.data.accessToken)
//       return res.data;
//     } catch (error) {
//         console.log("login user api error", error)
//     }
// }

// export const hydrateUser = async () =>{
//     const token = localStorage.getItem("accessToken");
//     try {
//       const res = await api.get("/auth/me", {
//         headers: {
//        'Authorization': `Bearer ${token}`, // Pass JWT via Authorization header
//       }, 
//       })
//       console.log("login api res", res)
//       console.log("Request headers:", res.config.headers);
//       return res.data;
//     } catch (error) {
//         console.log("login user api error", error)
//     }
// }