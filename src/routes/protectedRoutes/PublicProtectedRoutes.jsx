import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router"

const PublicProtectedRoutes = () => {
   const {user, isLoading} = useSelector((store)=> store.auth);

   if(isLoading) return <h1>Loading State....</h1>

     if(user){
      return <Navigate to={"/main"} />
     }

  return <Outlet />
}

export default PublicProtectedRoutes