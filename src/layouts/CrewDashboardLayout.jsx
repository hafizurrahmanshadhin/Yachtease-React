import { useAuth } from '@/hook/auth.hook';
import { cn } from '@/lib/utils';
import { Lock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import bellIcon from '../assets/bell.svg';
import crossIcon from '../assets/cross.svg';
import dashboardIcon from '../assets/dashboard.svg';
import envelopIcon from '../assets/envelop.svg';
import logo from '../assets/logo.png';
import logoutIcon from '../assets/logout.svg';
import jobIcon from '../assets/my-job.svg';
import searchIcon from '../assets/search.svg';
import Notification from '../components/shared/Notification';
import ProfileDropdown from '../components/shared/ProfileDropdown';

function CrewDashboardLayout() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const scrollAreaRef = useRef(null);
  const [openNotify, setOpenNotify] = useState(false);
  const notifyRef = useRef(null);
  const notifyIconRef = useRef(null);
  const { user } = useAuth();

  const handleToggleNotify = () => {
    setOpenNotify((prev) => !prev);
  };

  const supplierOwnerData = [
    {
      path: '/dashboard/crew',
      label: 'Dashboard',
      icon: dashboardIcon,
      isForSubscribers: true,
    },
    {
      path: '/dashboard/crew/my-job',
      label: 'My Job',
      icon: jobIcon,
      isForSubscribers: true,
    },
    {
      path: '/dashboard/crew/messages',
      label: 'Messages',
      icon: envelopIcon,
      isForSubscribers: true,
    },
  ];

  const stopParentScroll = (event) => {
    event.stopPropagation();
  };

  // handle menu icon togglebar
  const handleMenuIcon = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when clicking outside or on close icon
  const handleCloseMenu = () => {
    setIsOpen(false);
  };

  const handleLogout = () => {
    navigate('/auth/logout/');
  };

  // show active dashboard navbar
  const isDashboardActive = (pathname) => {
    return (
      pathname.includes('/my-profile/') || pathname.includes('/create-job')
    );
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      console.log({
        notifyRef: notifyRef.current,
        notifyIconRef: notifyIconRef.current,
        event: event.target,
      });
      if (
        notifyRef.current &&
        !notifyRef.current.contains(event.target) &&
        !notifyIconRef.current.contains(event.target)
      ) {
        setOpenNotify(false);
      }
    };
    if (openNotify) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openNotify]);

  // scroll to top on path change
  useEffect(() => {
    scrollAreaRef.current?.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <>
      <div className="flex h-screen overflow-hidden bg-dark pl-0 pr-3 sm:pr-7 lg:px-7 py-5 gap-7 root">
        <ScrollRestoration />
        {/* supplier dashboard sidebar start */}
        <div
          className={`fixed top-0 lg:static text-white w-64 h-full px-3 py-10 bg-[#091820] rounded-lg -translate-x-64 lg:translate-x-0 lg:flex flex-col justify-between transition-all duration-500 z-[100] ${
            isOpen ? 'translate-x-0.5' : '-translate-x-64'
          }`}
        >
          <div className="flex flex-col gap-10">
            <div className="flex items-center justify-between gap-2.5">
              <Link to="/" className="max-w-[145px] w-full lg:mx-auto">
                <img className="w-full object-cover" src={logo} alt="logo" />
              </Link>
              <div
                onClick={handleCloseMenu}
                className="w-4 h-4 block lg:hidden"
              >
                <img
                  src={crossIcon}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
            </div>
            <nav className="space-y-4">
              {supplierOwnerData.map(
                ({ path, label, icon, isForSubscribers }) => (
                  <NavLink
                    onClick={handleCloseMenu}
                    key={path}
                    to={isForSubscribers && !user?.isSubscribed ? '#' : path}
                    disabled={isForSubscribers && !user?.isSubscribed}
                    className={cn(
                      'p-2.5 rounded flex items-center gap-2 font-Inter text-sm sm:text-base',
                      isForSubscribers && !user?.isSubscribed && 'opacity-50',
                      {
                        'bg-[#0E2431] border-r-2 border-primary':
                          location.pathname === path ||
                          (location.pathname.startsWith(path + '/') &&
                            path !== '/dashboard/crew') ||
                          (path === '/dashboard/crew' &&
                            isDashboardActive(location.pathname)),
                      }
                    )}
                  >
                    <img src={icon} alt="" /> {label}
                    {isForSubscribers && !user?.isSubscribed && (
                      <Lock className="w-4 h-4 ml-auto" />
                    )}
                  </NavLink>
                )
              )}
            </nav>
          </div>
          <div className="mt-10">
            <button
              onClick={handleLogout}
              className={`flex items-center gap-2 p-2.5 rounded ${
                isOpen ? 'w-full' : 'w-max'
              } font-Inter text-base`}
            >
              <img src={logoutIcon} alt="icon" /> Logout
            </button>
          </div>
        </div>
        {/* supplier dashboard sidebar end */}
        <div className="flex-1 flex flex-col overflow-hidden w-full pl-3 sm:pl-7 lg:pl-0">
          {/* supplier dashboard header start */}
          <header className="flex max-[918px]:flex-col-reverse flex-row max-[918px]:gap-4 gap-6  items-center max-[918px]:items-center justify-between pb-4 sm:pb-5 header">
            <label className="flex items-center gap-3 rounded-lg border border-white border-opacity-20 px-3 sm:px-6 py-3 w-full max-w-[412px] bg-[#091820]">
              <img src={searchIcon} alt="icon" />
              <input
                type="text"
                placeholder="Search"
                className="w-full border-none outline-none bg-inherit text-base font-Inter text-[#7D8592]"
              />
            </label>

            <div className="flex items-center max-[918px]:flex-row-reverse flex-row justify-end gap-6 w-full">
              <div className="flex items-center max-[918px]:w-full max-[918px]:justify-end gap-2 sm:gap-6 relative">
                <div
                  ref={notifyIconRef}
                  className="rounded-lg border border-white border-opacity-20 p-3 bg-[#091820] cursor-pointer"
                  onClick={handleToggleNotify}
                >
                  <Link to="/dashboard/crew/my-profile/notification">
                    <img src={bellIcon} alt="icon" />
                  </Link>
                </div>
                {openNotify && (
                  <div
                    ref={notifyRef}
                    className="overflow-auto absolute top-[55px] right-0 z-[200] sm:right-[20%] text-white w-[350px] h-max bg-[#091820] shadow-[0px_0px_12px_4px_rgba(252,254,232,0.1)]"
                  >
                    <Notification />
                  </div>
                )}
                <ProfileDropdown />
              </div>
              <div
                className="block lg:hidden [transform:rotateY(180deg)]"
                onClick={handleMenuIcon}
              >
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  color="#fff"
                  height="30"
                  width="30"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M4 6h16"></path>
                  <path d="M7 12h13"></path>
                  <path d="M10 18h10"></path>
                </svg>
              </div>
            </div>
          </header>
          {/* supplier dashboard header end */}
          <div
            className="flex-1 font-Inter h-[calc(100vh-73px)] overflow-auto scrollbar-hide" // pt-4 sm:pt-5
            onWheel={stopParentScroll}
            ref={scrollAreaRef}
          >
            <Outlet />
          </div>
        </div>
        {/* Overlay */}
        <div
          className={`fixed right-0 top-0 h-full w-full z-[90] lg:hidden bg-black opacity-40 transition-transform duration-500 ease-in-out origin-right ${
            isOpen ? 'scale-x-100' : 'scale-x-0 '
          }`}
          onClick={handleCloseMenu}
        ></div>
      </div>
    </>
  );
}

export default CrewDashboardLayout;
