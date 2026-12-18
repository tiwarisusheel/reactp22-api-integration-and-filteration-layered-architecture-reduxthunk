import { useForm } from "react-hook-form";
import { useNavigate } from "react-router"
// import { loginUserApi } from "../api/authApi";
import { useDispatch } from "react-redux";
// import { addUser } from "../state/authSlice";
import { loginUserAction } from "../state/authAction";

export const useAuth = () =>{
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {register, handleSubmit, formState:{errors}} = useForm();

    const registerForm = (data)=>{
       console.log("register", data)
    };
    
    const loginForm = async (data)=>{
    //    console.log("login", data)
    try {
        dispatch(loginUserAction(data));
    } catch (error) {
        console.log("form api error", error)
    }
    };

    return {
        navigate,
        register,
        handleSubmit,
        errors,
        registerForm,
        loginForm,
    }
}