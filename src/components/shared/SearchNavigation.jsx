import { useAuth } from '@/hook/auth.hook';
import { cn } from '@/lib/utils';
import { ChevronRight, Loader2, Search } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Define all available routes for search
const getAllRoutes = (userRole) => {
  const baseRoutes = [
    {
      path: `/dashboard/${userRole}`,
      label: 'Dashboard',
      category: 'Main',
      description: 'Main dashboard overview',
    },
    {
      path: `/dashboard/${userRole}/my-job`,
      label: 'My Job',
      category: 'Main',
      description: 'View and manage your jobs',
    },
    {
      path: `/dashboard/${userRole}/messages`,
      label: 'Messages',
      category: 'Communication',
      description: 'View and send messages',
    },
  ];

  const profileRoutes = [
    {
      path: `/dashboard/${userRole}/my-profile`,
      label: 'Account Overview',
      category: 'Profile',
      description: 'View your account information',
    },
    {
      path: `/dashboard/${userRole}/my-profile/billing-information`,
      label: 'Billing Information',
      category: 'Profile',
      description: 'Manage your billing and subscription',
    },
    {
      path: `/dashboard/${userRole}/my-profile/billing-information/choose-plan`,
      label: 'Choose Plan',
      category: 'Profile',
      description: 'Select a subscription plan',
    },
    {
      path: `/dashboard/${userRole}/my-profile/billing-information/payment`,
      label: 'Payment',
      category: 'Profile',
      description: 'Complete payment for your subscription',
    },
    {
      path: `/dashboard/${userRole}/my-profile/security`,
      label: 'Security Settings',
      category: 'Profile',
      description: 'Manage your account security',
    },
    {
      path: `/dashboard/${userRole}/my-profile/security/change-password`,
      label: 'Change Password',
      category: 'Profile',
      description: 'Update your account password',
    },
    {
      path: `/dashboard/${userRole}/my-profile/security/change-email`,
      label: 'Change Email',
      category: 'Profile',
      description: 'Update your email address',
    },
    {
      path: `/dashboard/${userRole}/my-profile/security/change-number`,
      label: 'Change Phone Number',
      category: 'Profile',
      description: 'Update your phone number',
    },
    {
      path: `/dashboard/${userRole}/my-profile/security/delete-account`,
      label: 'Delete Account',
      category: 'Profile',
      description: 'Permanently delete your account',
    },
    {
      path: `/dashboard/${userRole}/my-profile/notification`,
      label: 'Notifications',
      category: 'Profile',
      description: 'Manage your notification preferences',
    },
    {
      path: `/dashboard/${userRole}/my-profile/reviews`,
      label: 'Reviews & Testimonials',
      category: 'Profile',
      description: 'View and manage reviews',
    },
    {
      path: `/dashboard/${userRole}/my-profile/payment-history`,
      label: 'Payment History',
      category: 'Profile',
      description: 'View your payment history',
    },
  ];

  // Role-specific routes
  const roleSpecificRoutes = {
    yacht: [
      {
        path: '/dashboard/yacht/manage-applicants',
        label: 'Manage Applicants',
        category: 'Yacht Management',
        description: 'View and manage job applicants',
      },
      {
        path: '/dashboard/yacht/suppliers',
        label: 'Suppliers',
        category: 'Yacht Management',
        description: 'Browse and connect with suppliers',
      },
      {
        path: '/dashboard/yacht/suppliers/supplier-details/all-products',
        label: 'All Products',
        category: 'Yacht Management',
        description: 'Browse all products from supplier',
      },
      {
        path: '/dashboard/yacht/crews',
        label: 'Crew',
        category: 'Yacht Management',
        description: 'Find and manage crew members',
      },
      {
        path: '/dashboard/yacht/freelancers',
        label: 'Freelancers',
        category: 'Yacht Management',
        description: 'Browse available freelancers',
      },
      {
        path: '/dashboard/yacht/my-job/create-job',
        label: 'Create Job Post',
        category: 'Job Management',
        description: 'Create a new job posting',
      },
      {
        path: '/dashboard/yacht/cart',
        label: 'Shopping Cart',
        category: 'Shopping',
        description: 'View your cart items',
      },
      {
        path: '/dashboard/yacht/checkout',
        label: 'Checkout',
        category: 'Shopping',
        description: 'Complete your purchase',
      },
      {
        path: '/dashboard/yacht/purchase-success',
        label: 'Purchase Success',
        category: 'Shopping',
        description: 'View your successful purchase',
      },
    ],
    supplier: [
      {
        path: '/dashboard/supplier/manage-products',
        label: 'Manage Products',
        category: 'Product Management',
        description: 'Add, edit, and manage your products',
      },
      {
        path: '/dashboard/supplier/manage-orders',
        label: 'Manage Orders',
        category: 'Order Management',
        description: 'View and process customer orders',
      },
    ],
    crew: [
      {
        path: '/dashboard/crew',
        label: 'Crew Dashboard',
        category: 'Main',
        description: 'Main crew dashboard overview',
      },
    ],
    freelancer: [
      {
        path: '/dashboard/freelancer',
        label: 'Freelancer Dashboard',
        category: 'Main',
        description: 'Main freelancer dashboard overview',
      },
    ],
  };

  return [
    ...baseRoutes,
    ...profileRoutes,
    ...(roleSpecificRoutes[userRole] || []),
  ];
};

const SearchNavigation = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const resultsRef = useRef(null);
  const inputRef = useRef(null);
  const userRole = user?.role?.name?.toLowerCase() || 'yacht';
  const allRoutes = getAllRoutes(userRole);

  // Filter routes based on search query with improved search logic
  const filterRoutes = useCallback(
    (query) => {
      if (!query.trim()) return [];

      const lowercaseQuery = query.toLowerCase();
      const words = lowercaseQuery.split(' ').filter((word) => word.length > 0);

      return allRoutes
        .map((route) => {
          const searchText =
            `${route.label} ${route.category} ${route.description}`.toLowerCase();

          // Calculate relevance score
          let score = 0;
          let exactMatches = 0;

          words.forEach((word) => {
            if (route.label.toLowerCase().includes(word)) {
              score += 10; // Highest priority for label matches
              if (route.label.toLowerCase().startsWith(word)) {
                score += 5; // Bonus for starting with the word
              }
            }
            if (route.category.toLowerCase().includes(word)) {
              score += 5; // Medium priority for category matches
            }
            if (route.description.toLowerCase().includes(word)) {
              score += 2; // Lower priority for description matches
            }

            // Check for exact matches
            if (searchText.includes(word)) {
              exactMatches++;
            }
          });

          // Bonus for exact phrase match
          if (searchText.includes(lowercaseQuery)) {
            score += 15;
          }

          return { ...route, score, exactMatches };
        })
        .filter((route) => route.exactMatches > 0)
        .sort((a, b) => {
          // Sort by score (descending), then by exact matches (descending)
          if (b.score !== a.score) {
            return b.score - a.score;
          }
          return b.exactMatches - a.exactMatches;
        })
        .slice(0, 5) // Limit to 5 results
        .map(({ score, exactMatches, ...route }) => route); // Remove score and exactMatches from final result
    },
    [allRoutes]
  );

  // Handle search input change
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setSelectedIndex(0);
  };

  // Debounced search effect
  useEffect(() => {
    if (searchQuery.trim()) {
      setIsLoading(true);
      const timeoutId = setTimeout(() => {
        const results = filterRoutes(searchQuery);
        setSearchResults(results);
        setIsOpen(true);
        setIsLoading(false);
      }, 150);

      return () => clearTimeout(timeoutId);
    } else {
      setSearchResults([]);
      setIsOpen(false);
      setIsLoading(false);
    }
  }, [searchQuery]);

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen || searchResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < searchResults.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev > 0 ? prev - 1 : searchResults.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (searchResults[selectedIndex]) {
          navigateToRoute(searchResults[selectedIndex].path);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSearchQuery('');
        setSearchResults([]);
        break;
    }
  };

  // Navigate to selected route
  const navigateToRoute = (path) => {
    // For dynamic routes with parameters, we'll navigate to the base path
    // The actual parameter handling should be done by the target component
    if (path.includes('/:')) {
      // Extract the base path before the parameter
      const basePath = path.split('/:')[0];
      navigate(basePath);
    } else {
      navigate(path);
    }
    // Reset search state
    setIsOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setSelectedIndex(0);
    setIsFocused(false);
  };

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchQuery('');
        setSearchResults([]);
        setSelectedIndex(0);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    if (resultsRef.current && selectedIndex >= 0) {
      const selectedElement = resultsRef.current.children[selectedIndex];
      if (selectedElement) {
        selectedElement.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth',
        });
      }
    }
  }, [selectedIndex]);

  // Handle global keyboard shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      console.log({ e });
      // Cmd/Ctrl + K to focus search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <div className="relative w-full max-w-[412px]" ref={searchRef}>
      <div
        className={cn(
          'flex items-center gap-3 rounded-lg border px-3 sm:px-6 py-3 w-full bg-[#091820] transition-colors'
          //   {
          //     'border-primary border-opacity-50': isFocused,
          //     'border-white border-opacity-20': !isFocused,
          //   }
        )}
      >
        <Search className="w-5 h-5 text-[#7D8592]" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search pages... (Ctrl+K)"
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            setIsFocused(true);
            if (searchQuery.trim() && searchResults.length > 0) {
              setIsOpen(true);
            }
          }}
          onBlur={() => {
            setIsFocused(false);
          }}
          className="w-full border-none outline-none bg-inherit text-base font-Inter text-[#7D8592] placeholder-[#7D8592]"
        />
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#091820] border border-white border-opacity-20 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          {searchResults.length > 0 ? (
            <>
              <div ref={resultsRef}>
                {searchResults.map((result, index) => (
                  <div
                    key={result.path}
                    onClick={() => navigateToRoute(result.path)}
                    className={cn(
                      'flex items-center justify-between p-4 cursor-pointer hover:bg-[#0E2431] transition-colors',
                      {
                        'bg-[#0E2431]': index === selectedIndex,
                      }
                    )}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-medium text-sm">
                          {result.label}
                        </span>
                        <span className="text-[#7D8592] text-xs bg-[#0E2431] px-2 py-1 rounded">
                          {result.category}
                        </span>
                      </div>
                      <p className="text-[#7D8592] text-xs">
                        {result.description}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#7D8592]" />
                  </div>
                ))}
              </div>

              {/* Keyboard navigation hint */}
              <div className="px-4 py-2 border-t border-white border-opacity-10 bg-[#0E2431]">
                <p className="text-[#7D8592] text-xs">
                  Use ↑↓ to navigate, Enter to select, Esc to close
                </p>
              </div>
            </>
          ) : searchQuery.trim() ? (
            <div className="p-4 text-center">
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#7D8592]" />
                  <p className="text-[#7D8592] text-sm">Searching...</p>
                </div>
              ) : (
                <>
                  <p className="text-[#7D8592] text-sm">
                    No pages found for "{searchQuery}"
                  </p>
                  <p className="text-[#7D8592] text-xs mt-1">
                    Try different keywords
                  </p>
                </>
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default SearchNavigation;
