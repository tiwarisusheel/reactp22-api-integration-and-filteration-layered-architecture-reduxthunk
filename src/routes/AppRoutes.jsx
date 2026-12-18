import { createBrowserRouter, RouterProvider } from "react-router";
import PublicProtectedRoute from "./protectedRoutes/PublicProtectedRoutes";
import AuthLayout from "../app/layout/AuthLayout";
import LoginPage from "../features/auth/ui/pages/LoginPage";
import RegisterPage from "../features/auth/ui/pages/RegisterPage";
import MainProtectedRoute from "./protectedRoutes/MainProtectedRoute";
import MainLayout from "../app/layout/MainLayout";
import HomePage from "../shared/ui/pages/HomePage";
import CartPage from "../features/cart/ui/pages/CartPage";
import OrdersPage from "../features/orders/ui/pages/OrdersPage";
import ProductsPage from "../features/products/ui/pages/ProductsPage";
import AboutPage from "../shared/ui/pages/AboutPage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { hydrateUserAction } from "../features/auth/state/authAction";


const AppRoutes = () => {
    const dispatch = useDispatch();

    useEffect(()=>{
        (()=>{
            try {
                dispatch(hydrateUserAction());
            } catch (error) {
                console.log("error in hydration..", error)
            }
        })();
    },[])

    const router = createBrowserRouter([
        {
            path:"/",
            element: <PublicProtectedRoute />,
            children:[
                {
                    path:"",
                    element:<AuthLayout />,
                    children:[
                        {
                            path:"",
                            element:<LoginPage />
                        },
                        {
                            path:"register",
                            element:<RegisterPage />
                        }
                    ]
                }
            ]
        },
        {
            path:"/main",
            element:<MainProtectedRoute />,
            children:[
                {
                    path:"",
                    element:<MainLayout />,
                    children:[
                        {
                            path:"",
                            element:<HomePage />
                        },
                        {
                            path:"cart",
                            element:<CartPage />
                        },
                        {
                            path:"orders",
                            element:<OrdersPage />
                        },
                        {
                            path:"products",
                            element:<ProductsPage />
                        },
                        {
                            path:"about",
                            element:<AboutPage />
                        },
                    ]
                },
            ]
        },
    ]);


  return <RouterProvider router={router} />
}

export default AppRoutes