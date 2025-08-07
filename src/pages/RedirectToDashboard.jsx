import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { ROLES } from '../components/constant';
import { useAuth } from '../hook/auth.hook';

export default function RedirectToDashboard() {
  const { user } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/dashboard/${ROLES[user?.role_id]}`);
  }, [user]);

  return <Navigate to={`/dashboard/${ROLES[user?.role_id]}`} />;
}
