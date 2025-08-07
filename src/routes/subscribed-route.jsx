import { ROLES } from "@/components/constant";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hook/auth.hook";

const SubscribedRoute = ({ children }) => {
  const { token, user } = useAuth();

  useEffect(() => {
    if (user && !user?.isSubscribed) {
      toast.error("You must subscribe to a package to access this page!");
    }
  }, [user?.isSubscribed]);

  if (!token) return <Navigate to="/auth/login" />;

  if (user && !user?.isSubscribed) {
    return (
      <Navigate
        to={`/dashboard/${
          ROLES[user?.role_id]
        }/my-profile/billing-information/choose-plan`}
      />
    );
  }

  return <Outlet /> || children;
};

export default SubscribedRoute;
