# Unified Dashboard Layout

## Overview

The `DashboardLayout` component is a unified dashboard layout that conditionally renders sidebar items based on user role. It replaces the previous role-specific layouts (`CrewDashboardLayout`, `FreelancerDashboardLayout`, `SupplierDashboardLayout`, and `YachtDashboardLayout`) with a single, maintainable component.

## Features

### Role-Based Sidebar Navigation

The layout automatically detects the user role from the current URL path and renders the appropriate sidebar items:

- **Base Items** (all roles):

  - Dashboard
  - My Job
  - Messages

- **Supplier-specific items**:

  - Manage Products
  - Manage Orders

- **Yacht-specific items**:

  - Manage Applicants
  - Suppliers
  - Crew
  - Freelancers

- **Crew & Freelancer**: Only base items

### Role-Specific Components

- **Cart Icon**: Only displayed for yacht users
- **Notification Paths**: Automatically generated based on user role
- **Dashboard Paths**: Dynamically constructed for each role

## How It Works

### Role Detection

The layout detects the user role from the URL path:

```javascript
const getUserRole = () => {
  const pathSegments = location.pathname.split('/');
  const dashboardIndex = pathSegments.findIndex(
    (segment) => segment === 'dashboard'
  );
  if (dashboardIndex !== -1 && pathSegments[dashboardIndex + 1]) {
    return pathSegments[dashboardIndex + 1]; // yacht, supplier, crew, freelancer
  }
  return user?.role?.name?.toLowerCase() || 'yacht';
};
```

### Sidebar Data Generation

Sidebar items are generated dynamically based on the detected role:

```javascript
const getSidebarData = (userRole) => {
  const baseItems = [
    { path: `/dashboard/${userRole}`, label: 'Dashboard', icon: dashboardIcon },
    { path: `/dashboard/${userRole}/my-job`, label: 'My Job', icon: jobIcon },
    {
      path: `/dashboard/${userRole}/messages`,
      label: 'Messages',
      icon: envelopIcon,
    },
  ];

  const roleSpecificItems = {
    supplier: [
      /* supplier-specific items */
    ],
    yacht: [
      /* yacht-specific items */
    ],
  };

  return [...baseItems, ...(roleSpecificItems[userRole] || [])];
};
```

## Usage

The layout is automatically used by the router for all dashboard routes:

```javascript
// In router.jsx
{
  path: '/dashboard/yacht',
  element: (
    <ProtectedRoute permittedRoles={[ROLES.YACHT]}>
      <DashboardLayout />
    </ProtectedRoute>
  ),
  children: [/* yacht-specific routes */]
}
```

## Benefits

1. **Maintainability**: Single layout component instead of 4 separate ones
2. **Consistency**: Ensures consistent UI/UX across all dashboard types
3. **Scalability**: Easy to add new roles or modify existing ones
4. **Code Reuse**: Eliminates code duplication
5. **Dynamic**: Automatically adapts to user role without manual configuration

## Migration

The old role-specific layouts have been replaced:

- ❌ `CrewDashboardLayout`
- ❌ `FreelancerDashboardLayout`
- ❌ `SupplierDashboardLayout`
- ❌ `YachtDashboardLayout`
- ✅ `DashboardLayout` (unified)

All existing functionality is preserved while providing a more maintainable solution.
