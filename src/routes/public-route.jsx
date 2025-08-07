import { useAuth } from '@/hooks/auth.hook';
import { Navigate } from 'react-router';

const PublicRoute = ({ children }) => {
  const { token } = useAuth();
  if (token) return <Navigate to="/" />;
  return children;
};

export default PublicRoute;
