import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import arrowIcon from '../../assets/arrow-down.svg';
import avatarPng from '../../assets/avatar.png';
import billingInfo from '../../assets/billing-info.svg';
import logoutIcon from '../../assets/logout.svg';
import paymentHistory from '../../assets/payment-history.svg';
import profileIcon from '../../assets/profile.svg';
import { useAuth } from '../../hook/auth.hook';
import { ROLES } from '../constant';

export default function ProfileDropdown() {
  const [showProfileNavbar, setShowProfileNavbar] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const profileNavbarRef = useRef();
  const scrollAreaRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: profileIcon,
      path: `/dashboard/${ROLES[user?.role_id]}`,
    },
    {
      id: 'account',
      label: 'My Account',
      icon: profileIcon,
      path: `/dashboard/${ROLES[user?.role_id]}/my-profile/`,
    },
    {
      id: 'billing',
      label: 'Billing Information',
      icon: billingInfo,
      path: `/dashboard/${
        ROLES[user?.role_id]
      }/my-profile/billing-information/`,
    },
    {
      id: 'payment',
      label: 'Payment History',
      icon: paymentHistory,
      path: `/dashboard/${ROLES[user?.role_id]}/my-profile/payment-history/`,
    },
    { id: 'logout', label: 'Logout', icon: logoutIcon, path: '/auth/logout/' },
  ];

  const handleShowNavbar = () => {
    setShowProfileNavbar(!showProfileNavbar);
  };

  const handleItemClick = (id, path) => {
    setActiveItem(id);
    setShowProfileNavbar(false);
    navigate(path);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileNavbarRef.current &&
        !profileNavbarRef.current.contains(event.target)
      ) {
        setShowProfileNavbar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // scroll to top on path change
  useEffect(() => {
    scrollAreaRef.current?.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative rounded-lg border border-white border-opacity-20 py-2.5 px-2 sm:px-4 bg-[#091820] flex items-center gap-1.5 sm:gap-3 min-w-[200px] justify-between">
      <div className="w-[25px] sm:w-[30px] h-[25px] sm:h-[30px] rounded-full overflow-hidden shrink-0">
        <img
          className="w-full h-full object-cover"
          src={user?.avatar || avatarPng}
          alt="icon"
        />
      </div>
      <div
        onClick={handleShowNavbar}
        className="flex items-center gap-1 cursor-pointer flex-1 justify-between"
      >
        <p className="text-white font-Inter text-xs sm:text-sm lg:text-base shrink-0">
          <span className="capitalize">{user?.first_name}</span>{' '}
          <span className="capitalize">{user?.last_name}</span>
        </p>
        <img
          src={arrowIcon}
          alt="icon"
          className={`cursor-pointer w-4 sm:w-6 h-4 sm:h-6 shrink-0 transition-all duration-300 ${
            showProfileNavbar ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </div>

      {/* profile navbar */}
      {showProfileNavbar && (
        <div
          ref={profileNavbarRef}
          className="z-[20] w-full absolute left-0 top-[110%] right-0 flex flex-col gap-2 sm:gap-6 py-2.5 px-2 sm:p-4 text-light bg-[#050E13] border-[0.75px] border-white border-opacity-10 rounded-md h-max"
        >
          {menuItems.map(({ id, label, icon, path }) => (
            <div
              key={id}
              onClick={() => handleItemClick(id, path)}
              className="flex items-center gap-2 sm:gap-4 cursor-pointer"
            >
              <img
                src={icon}
                alt="icon"
                className="w-3 sm:w-4 h-3 sm:h-4 shrink-0"
              />
              <p
                className={`text-sm sm:text-base font-semibold shrink-0 leading-6 ${
                  activeItem === id ? 'text-white' : 'text-[#B5BCC1]'
                }`}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
