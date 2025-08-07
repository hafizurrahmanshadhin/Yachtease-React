import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import crossIcon from '../../assets/cross.svg';
import logo from '../../assets/logo.png';
import { useAuth } from '../../hook/auth.hook';
import ProfileDropdown from './ProfileDropdown';

const navItems = [
  {
    label: 'Home',
    link: '/',
  },
  {
    label: 'Solution',
    link: '/solution',
  },
  {
    label: 'Pricing',
    link: '/pricing',
  },
  {
    label: 'Blog',
    link: '/blog',
  },
];

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { isLoggedIn } = useAuth();

  // handle menu icon togglebar
  const handleMenuIcon = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when clicking outside or on close icon
  const handleCloseMenu = () => {
    setIsOpen(false);
  };

  // Effect to track scroll position
  useEffect(() => {
    const handleScroll = () => {
      let threshold = 172; // Default value

      // Determine threshold based on screen width
      if (window.innerWidth < 768) {
        threshold = 83;
      } else if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        threshold = 92;
      }

      // Set sticky state based on scroll position
      if (window.scrollY > threshold) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav>
      <div
        className={` ${
          isSticky
            ? 'shadow-lg py-5 backdrop-blur-md'
            : 'py-5 sm:py-8 md:py-10 lg:py-12 xl:py-14 2xl:py-[60px]'
        } z-50 transition-all duration-500 fixed w-full top-0`}
      >
        <div className="container">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="max-w-[120px] md:max-w-[145px] lg:w-full">
              <img className="w-full object-cover" src={logo} alt="logo" />
            </Link>
            <div className="hidden lg:flex items-center justify-between gap-7">
              {navItems?.map((item, idx) => (
                <NavLink
                  key={idx}
                  to={item.link}
                  className={({ isActive }) =>
                    `2xl:text-2xl xl:text-xl lg:text-lg md:text-md text-sm leading-[30px] font-normal px-1.5 hover:text-primary duration-300 ${
                      isActive ? 'text-primary' : 'text-light'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            {isLoggedIn ? (
              <ProfileDropdown />
            ) : (
              <div className="hidden lg:flex items-center gap-5">
                <Link to="/auth/login" className="btn btn-outline text-center">
                  Login
                </Link>
                <Link
                  to="/auth/register"
                  className="btn btn-primary text-center"
                >
                  Register
                </Link>
              </div>
            )}
            {/* for small screen menu icon */}
            <div className="block lg:hidden" onClick={handleMenuIcon}>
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
        </div>
      </div>

      {/* for small screen side bar */}
      <div
        className={`fixed left-0 top-0 sidebar h-full w-[350px] lg:hidden p-8 bg-dark transition-all duration-500 z-[80] ${
          isOpen ? 'translate-x-0' : '-translate-x-[350px]'
        }`}
      >
        <div className="flex flex-col justify-center gap-8">
          <div className="flex items-center justify-between gap-2.5">
            <Link
              onClick={handleCloseMenu}
              to="/"
              className="max-w-[145px] w-full"
            >
              <img className="w-full object-cover" src={logo} alt="logo" />
            </Link>
            <div onClick={handleCloseMenu} className="w-5 h-5">
              <img
                src={crossIcon}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-7">
            {navItems?.map((item, idx) => (
              <NavLink
                key={idx}
                to={item.link}
                className={({ isActive }) =>
                  `text-lg font-Inter leading-[30px] font-normal px-1.5 hover:text-primary duration-300 ${
                    isActive ? 'text-primary' : 'text-light'
                  }`
                }
                onClick={handleCloseMenu}
              >
                {item.label}
              </NavLink>
            ))}
            {isLoggedIn ? (
              <ProfileDropdown />
            ) : (
              <div className="flex flex-col gap-5">
                <Link
                  to="/auth/login"
                  className="btn btn-outline text-xl text-center"
                >
                  Login
                </Link>
                <Link
                  to="/auth/register"
                  className="btn btn-primary text-xl text-center"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Overlay */}
      <div
        className={`fixed right-0 top-0 h-full w-full z-[40] lg:hidden bg-black opacity-40 transition-transform duration-500 ease-in-out origin-right ${
          isOpen ? 'scale-x-100' : 'scale-x-0'
        }`}
        onClick={handleCloseMenu}
      ></div>
    </nav>
  );
};

export default Navbar;
