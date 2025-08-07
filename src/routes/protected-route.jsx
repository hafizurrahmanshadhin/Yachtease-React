import { Navigate } from 'react-router';
import { ROLES } from '../components/constant';
import { useAuth } from '../hook/auth.hook';

const ProtectedRoute = ({ children, permittedRoles }) => {
  const { token, user } = useAuth();

  if (!token) return <Navigate to="/auth/login" />;

  if (permittedRoles && !permittedRoles.includes(ROLES[user?.role_id])) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
