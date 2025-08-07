import { useEffect, useState } from 'react';
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from 'react-router';
import { ROLES } from '../components/constant';
import { useAuth } from '../hook/auth.hook';

function ProfileLayout() {
  const [activeTab, setActiveTab] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // Define tabs based on the base path
  const tabs = [
    {
      label: 'Account Overview',
      path: `/dashboard/${ROLES[user?.role_id]}/my-profile/`,
    },
    {
      label: 'Billing Information',
      path: [
        `/dashboard/${ROLES[user?.role_id]}/my-profile/billing-information/`,
        `/dashboard/${
          ROLES[user?.role_id]
        }/my-profile/billing-information/choose-plan`,
      ],
    },
    {
      label: 'Payment History',
      path: `/dashboard/${ROLES[user?.role_id]}/my-profile/payment-history/`,
    },
    {
      label: 'Security',
      path: `/dashboard/${ROLES[user?.role_id]}/my-profile/security/`,
    },
    {
      label: 'Notification',
      path: `/dashboard/${ROLES[user?.role_id]}/my-profile/notification/`,
    },
    // {
    //   label: 'Reviews & Testimonials',
    //   path: `/dashboard/${ROLES[user?.role_id]}/my-profile/reviews/`,
    // },
  ];

  const handleActiveTab = (label, path) => {
    setActiveTab(label);
    if (Array.isArray(path)) {
      navigate(path[0]);
    } else {
      navigate(path);
    }
  };

  useEffect(() => {
    const currentTab = tabs.find((tab) =>
      Array.isArray(tab.path)
        ? tab.path.includes(location.pathname)
        : tab.path === location.pathname
    );
    if (currentTab) {
      setActiveTab(currentTab.label);
      navigate(currentTab.path);
    }
  }, [location.pathname]);

  return (
    <>
      <div className="flex flex-col relative">
        <ScrollRestoration />
        <div className="w-full overflow-x-auto scrollbar-custom sticky inset-0 bg-opacity-90 py-2 sm:py-4 lg:py-6 mb-2 bg-dark z-[5]">
          <div className="flex space-x-8 w-full">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => handleActiveTab(tab.label, tab.path)}
                className={`pb-4 text-base shrink-0 relative ${
                  activeTab === tab.label ? 'text-primary' : 'text-gray-400'
                }`}
              >
                {tab.label}{' '}
                {activeTab === tab.label && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] mb-1 opacity-40" />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="w-full h-max">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default ProfileLayout;
