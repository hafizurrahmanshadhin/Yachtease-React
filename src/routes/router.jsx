import ReviewTestimonial from '@/components/shared/ReviewTestimonial';
import ForgetPassword from '@/pages/auth/ForgetPassword';
import ForgetPasswordVerify from '@/pages/auth/ForgetPasswordVerify';
import ResetPassword from '@/pages/auth/ResetPassword';
import Pricing from '@/pages/main/Pricing';
import RedirectToDashboard from '@/pages/RedirectToDashboard';
import { createBrowserRouter } from 'react-router';
import ApplicantProfile from '../components/ApplicantProfile';
import ChangeEmailAddress from '../components/ChangeEmailAddress';
import ChangePassword from '../components/ChangePassword';
import ChangePhoneNumber from '../components/ChangePhoneNumber';
import ChoosePlan from '../components/ChoosePlan';
import { ROLES } from '../components/constant';
import DeleteAccount from '../components/DeleteAccount';
import Logout from '../components/Logout';
import ManageOrderDetails from '../components/ManageOrderDetails';
import Payment from '../components/Payment';
import Success from '../components/register/Success';
import AuthProvider from '../contexts/auth.context';
import DashboardLayout from '../layouts/DashboardLayout';
import MainLayout from '../layouts/MainLayout';
import ManageOrders from '../layouts/ManageOrders';
import ProfileLayout from '../layouts/ProfileLayout';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import VerifyEmail from '../pages/auth/VerifyEmail';
import CrewAccountOverview from '../pages/crew/CrewAccountOverview';
import Blog from '../pages/main/Blog';
import BlogDetails from '../pages/main/BlogDetails';
import Home from '../pages/main/Home';
import Solution from '../pages/main/Solution';
import PaymentSuccess from '../pages/payment/PaymentSuccess';
import Security from '../pages/Security';
import BillingInformation from '../pages/shared/BillingInformation';
import Cart from '../pages/shared/Cart';
import Checkout from '../pages/shared/Checkout';
import ChooseAccessPlan from '../pages/shared/ChooseAccessPlan';
import Dashboard from '../pages/shared/Dashboard';
import Message from '../pages/shared/Message';
import MyJob from '../pages/shared/MyJob';
import Notification from '../pages/shared/Notification';
import OrderHistoryDetails from '../pages/shared/OrderHistoryDetails';
import PaymentHistory from '../pages/shared/PaymentHistory';
import PurchaseSuccess from '../pages/shared/PurchaseSuccess';
import SubscriptionPaymentDetails from '../pages/SubscriptionPaymentDetails';
import SupplierAccountOverview from '../pages/supplier/AccountOverview';
import AllProducts from '../pages/supplier/AllProducts';
import ManageProducts from '../pages/supplier/ManageProducts';
import ProductDetails from '../pages/supplier/ProductDetails';
import SupplierDashboardHome from '../pages/supplier/SupplierDashboardHome';
import AccountOverview from '../pages/yacht/AccountOverview';
import CreateJobPost from '../pages/yacht/CreateJobPost';
import Crew from '../pages/yacht/Crew';
import CrewDetails from '../pages/yacht/CrewDetails';
import EditJobPost from '../pages/yacht/EditJobPost';
import Freelancer from '../pages/yacht/Freelancer';
import FreelancerDetails from '../pages/yacht/FreelancerDetails';
import ManageApplicants from '../pages/yacht/ManageApplicants';
import MyJobs from '../pages/yacht/MyJobs';
import SupplierDetails from '../pages/yacht/SupplierDetails';
import Suppliers from '../pages/yacht/Suppliers';
import YachtDashboardHome from '../pages/yacht/YachtDashboardHome';
import PageTitle from '../PageTitle';
import ProtectedRoute from './protected-route';
import SubscribedRoute from './subscribed-route';

const router = createBrowserRouter([
  {
    element: <AuthProvider />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: (
              <PageTitle>
                <Home />
              </PageTitle>
            ),
          },
          {
            path: '/solution',
            element: (
              <PageTitle title="Solution">
                <Solution />
              </PageTitle>
            ),
          },
          {
            path: '/pricing',
            element: (
              <PageTitle title="Pricing">
                <Pricing />
              </PageTitle>
            ),
          },
          {
            path: '/blog',
            element: (
              <PageTitle title="Blog">
                <Blog />
              </PageTitle>
            ),
          },
          {
            path: '/blog/:id',
            element: (
              <PageTitle title="Blog Details">
                <BlogDetails />
              </PageTitle>
            ),
          },
        ],
      },
      {
        path: '/auth',
        children: [
          {
            path: 'register',
            element: (
              <PageTitle title="Register">
                <Register />
              </PageTitle>
            ),
          },
          {
            path: 'login',
            element: (
              <PageTitle title="Login">
                <Login />
              </PageTitle>
            ),
          },
          {
            path: 'verify',
            element: (
              <PageTitle title="Verify Email">
                <VerifyEmail />
              </PageTitle>
            ),
          },
          {
            path: 'forget-password',
            element: (
              <PageTitle title="Forget Password">
                <ForgetPassword />
              </PageTitle>
            ),
          },
          {
            path: 'forget-password/verify',
            element: (
              <PageTitle title="Verify Reset Code">
                <ForgetPasswordVerify />
              </PageTitle>
            ),
          },
          {
            path: 'forget-password/reset',
            element: (
              <PageTitle title="Reset Password">
                <ResetPassword />
              </PageTitle>
            ),
          },
          {
            path: 'choose-plan',
            element: (
              <ProtectedRoute
                permittedRoles={[
                  ROLES.YACHT,
                  ROLES.SUPPLIER,
                  ROLES.CREW,
                  ROLES.FREELANCER,
                ]}
              >
                <PageTitle title="Choose Plan">
                  <ChooseAccessPlan />
                </PageTitle>
              </ProtectedRoute>
            ),
          },
          {
            path: 'success',
            element: (
              <PageTitle title="Success">
                <Success />
              </PageTitle>
            ),
          },
          {
            path: 'logout',
            element: (
              <PageTitle title="Logout">
                <Logout />
              </PageTitle>
            ),
          },
        ],
      },
      {
        path: '/dashboard',
        element: <RedirectToDashboard />, // to redirect on user specific dashboard
      },
      {
        path: '/dashboard/yacht',
        element: (
          <ProtectedRoute permittedRoles={[ROLES.YACHT]}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: 'my-profile',
            element: <ProfileLayout />,
            children: [
              {
                index: true,
                element: <AccountOverview />,
              },
              {
                path: 'billing-information',
                element: <BillingInformation />,
              },
              {
                path: 'billing-information/choose-plan',
                element: <ChoosePlan />,
              },
              {
                path: 'billing-information/payment',
                element: <Payment />,
              },
              // {
              //   path: "billing-information/cancel-subscription",
              //   element: <CancelSubscription />
              // },
              {
                path: 'security',
                element: <Security />,
              },
              {
                path: 'security/change-password',
                element: <ChangePassword />,
              },
              {
                path: 'security/change-email',
                element: <ChangeEmailAddress />,
              },
              {
                path: 'security/change-number',
                element: <ChangePhoneNumber />,
              },
              {
                path: 'security/delete-account',
                element: <DeleteAccount />,
              },
              {
                path: 'notification',
                element: <Notification />,
              },
              {
                path: 'reviews',
                element: <ReviewTestimonial />,
              },
              {
                path: 'payment-history',
                element: <PaymentHistory />,
              },
              {
                path: 'payment-history/subscription-payment-details/:id',
                element: <SubscriptionPaymentDetails />,
              },
              {
                path: 'payment-history/order-history-details/:id',
                element: <OrderHistoryDetails />,
              },
            ],
          },
          {
            path: '/dashboard/yacht',
            element: <SubscribedRoute />,
            children: [
              {
                index: true,
                element: <YachtDashboardHome />,
              },
              {
                path: 'my-job',
                element: <MyJobs />,
              },
              {
                path: 'my-job/create-job',
                element: (
                  <PageTitle title="Create Job Post">
                    <CreateJobPost />
                  </PageTitle>
                ),
              },
              {
                path: 'my-job/edit-job/:slug',
                element: (
                  <PageTitle title="Edit Job Post">
                    <EditJobPost />
                  </PageTitle>
                ),
              },
              {
                path: 'manage-applicants',
                element: <ManageApplicants />,
              },
              {
                path: 'manage-applicants/:slug',
                element: <ApplicantProfile />,
              },
              {
                path: 'suppliers',
                element: <Suppliers />,
              },
              {
                path: 'suppliers/supplier-details/:id',
                element: <SupplierDetails />,
              },
              {
                path: 'suppliers/supplier-details/all-products',
                element: <AllProducts />,
              },
              {
                path: 'suppliers/supplier-details/product-details/:id',
                element: <ProductDetails />,
              },
              {
                path: 'cart',
                element: <Cart />,
              },
              {
                path: 'checkout',
                element: <Checkout />,
              },
              {
                path: 'purchase-success',
                element: <PurchaseSuccess />,
              },
              {
                path: 'crews',
                element: <Crew />,
              },
              {
                path: 'crews/crew-details/:id',
                element: <CrewDetails />,
              },
              {
                path: 'freelancers',
                element: <Freelancer />,
              },
              {
                path: 'freelancers/freelancer-details/:id',
                element: <FreelancerDetails />,
              },
              {
                path: 'messages',
                element: (
                  <PageTitle title="Message">
                    <Message />
                  </PageTitle>
                ),
              },
            ],
          },
        ],
      },
      {
        path: '/dashboard/supplier',
        element: (
          <ProtectedRoute permittedRoles={[ROLES.SUPPLIER]}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: 'my-profile',
            element: <ProfileLayout />,
            children: [
              {
                index: true,
                element: (
                  <PageTitle title="Supplier Dashboard | Account Overview">
                    <SupplierAccountOverview />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information',
                element: (
                  <PageTitle title="Supplier Dashboard | Billing Information">
                    <BillingInformation />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information/choose-plan',
                element: (
                  <PageTitle title="Supplier Dashboard | Choose Plan">
                    <ChoosePlan />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information/payment',
                element: (
                  <PageTitle title="Supplier Dashboard | Payment">
                    <Payment />
                  </PageTitle>
                ),
              },
              {
                path: 'security',
                element: (
                  <PageTitle title="Supplier Dashboard | Security">
                    <Security />
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-password',
                element: (
                  <PageTitle title="Supplier Dashboard | Change Password">
                    <ChangePassword />,
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-email',
                element: (
                  <PageTitle title="Supplier Dashboard | Change Email">
                    <ChangeEmailAddress />
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-number',
                element: (
                  <PageTitle title="Supplier Dashboard | Change Number">
                    <ChangePhoneNumber />
                  </PageTitle>
                ),
              },
              {
                path: 'security/delete-account',
                element: (
                  <PageTitle title="Supplier Dashboard | Delete Account">
                    <DeleteAccount />
                  </PageTitle>
                ),
              },
              {
                path: 'notification',
                element: (
                  <PageTitle title="Supplier Dashboard | Notification">
                    <Notification />
                  </PageTitle>
                ),
              },
              {
                path: 'reviews',
                element: (
                  <PageTitle title="Supplier Dashboard | Reviews">
                    <ReviewTestimonial />
                  </PageTitle>
                ),
              },
              {
                path: 'payment-history',
                element: (
                  <PageTitle title="Supplier Dashboard | Payment History">
                    <PaymentHistory />
                  </PageTitle>
                ),
              },
              {
                path: 'payment-history/subscription-payment-details/:id',
                element: (
                  <PageTitle title="Supplier Dashboard | Payment Details">
                    <SubscriptionPaymentDetails />
                  </PageTitle>
                ),
              },
            ],
          },
          {
            path: '/dashboard/supplier',
            element: <SubscribedRoute />,
            children: [
              {
                index: true,
                element: (
                  <PageTitle title="Supplier Dashboard">
                    <SupplierDashboardHome />
                  </PageTitle>
                ),
              },
              {
                path: 'my-job',
                element: (
                  <PageTitle title="My Job">
                    <MyJob />
                  </PageTitle>
                ),
              },
              {
                path: 'manage-products',
                element: (
                  <PageTitle title="Supplier Manage Products">
                    <ManageProducts />
                  </PageTitle>
                ),
              },
              {
                path: 'manage-orders',
                element: (
                  <PageTitle title="Supplier Manage Orders">
                    <ManageOrders />
                  </PageTitle>
                ),
              },
              {
                path: 'manage-orders/:id',
                element: (
                  <PageTitle title="Supplier Manage Orders">
                    <ManageOrderDetails />
                  </PageTitle>
                ),
              },
              {
                path: 'messages',
                element: (
                  <PageTitle title="Message">
                    <Message />
                  </PageTitle>
                ),
              },
            ],
          },
        ],
      },
      {
        path: '/dashboard/crew',
        element: (
          <ProtectedRoute permittedRoles={[ROLES.CREW]}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: 'my-profile',
            element: <ProfileLayout />,
            children: [
              {
                index: true,
                element: (
                  <PageTitle title="Crew Dashboard | Account Overview">
                    <CrewAccountOverview />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information',
                element: (
                  <PageTitle title="Crew Dashboard | Billing Information">
                    <BillingInformation />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information/choose-plan',
                element: (
                  <PageTitle title="Crew Dashboard | Choose Plan">
                    <ChoosePlan />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information/payment',
                element: (
                  <PageTitle title="Crew Dashboard | Payment">
                    <Payment />
                  </PageTitle>
                ),
              },
              {
                path: 'security',
                element: (
                  <PageTitle title="Crew Dashboard | Security">
                    <Security />
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-password',
                element: (
                  <PageTitle title="Crew Dashboard | Change Password">
                    <ChangePassword />,
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-email',
                element: (
                  <PageTitle title="Crew Dashboard | Change Email">
                    <ChangeEmailAddress />
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-number',
                element: (
                  <PageTitle title="Crew Dashboard | Change Number">
                    <ChangePhoneNumber />
                  </PageTitle>
                ),
              },
              {
                path: 'security/delete-account',
                element: (
                  <PageTitle title="Crew Dashboard | Delete Account">
                    <DeleteAccount />
                  </PageTitle>
                ),
              },
              {
                path: 'notification',
                element: (
                  <PageTitle title="Crew Dashboard | Notification">
                    <Notification />
                  </PageTitle>
                ),
              },
              {
                path: 'reviews',
                element: (
                  <PageTitle title="Crew Dashboard | Reviews">
                    <ReviewTestimonial />
                  </PageTitle>
                ),
              },
              {
                path: 'payment-history',
                element: (
                  <PageTitle title="Crew Dashboard | Payment History">
                    <PaymentHistory />
                  </PageTitle>
                ),
              },
              {
                path: 'payment-history/subscription-payment-details/:id',
                element: (
                  <PageTitle title="Crew Dashboard | Payment Details">
                    <SubscriptionPaymentDetails />
                  </PageTitle>
                ),
              },
            ],
          },
          {
            path: '/dashboard/crew',
            element: <SubscribedRoute />,
            children: [
              {
                index: true,
                element: (
                  <PageTitle title="Crew Dashboard">
                    <Dashboard />
                  </PageTitle>
                ),
              },

              {
                path: 'my-job',
                element: (
                  <PageTitle title="My Job">
                    <MyJob />
                  </PageTitle>
                ),
              },
              {
                path: 'messages',
                element: (
                  <PageTitle title="Message">
                    <Message />
                  </PageTitle>
                ),
              },
            ],
          },
        ],
      },
      {
        path: '/dashboard/freelancer',
        element: (
          <ProtectedRoute permittedRoles={[ROLES.FREELANCER]}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: 'my-profile',
            element: <ProfileLayout />,
            children: [
              {
                index: true,
                element: (
                  <PageTitle title="Crew Dashboard | Account Overview">
                    <CrewAccountOverview />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information',
                element: (
                  <PageTitle title="Crew Dashboard | Billing Information">
                    <BillingInformation />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information/choose-plan',
                element: (
                  <PageTitle title="Crew Dashboard | Choose Plan">
                    <ChoosePlan />
                  </PageTitle>
                ),
              },
              {
                path: 'billing-information/payment',
                element: (
                  <PageTitle title="Crew Dashboard | Payment">
                    <Payment />
                  </PageTitle>
                ),
              },
              {
                path: 'security',
                element: (
                  <PageTitle title="Crew Dashboard | Security">
                    <Security />
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-password',
                element: (
                  <PageTitle title="Crew Dashboard | Change Password">
                    <ChangePassword />,
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-email',
                element: (
                  <PageTitle title="Crew Dashboard | Change Email">
                    <ChangeEmailAddress />
                  </PageTitle>
                ),
              },
              {
                path: 'security/change-number',
                element: (
                  <PageTitle title="Crew Dashboard | Change Number">
                    <ChangePhoneNumber />
                  </PageTitle>
                ),
              },
              {
                path: 'security/delete-account',
                element: (
                  <PageTitle title="Crew Dashboard | Delete Account">
                    <DeleteAccount />
                  </PageTitle>
                ),
              },
              {
                path: 'notification',
                element: (
                  <PageTitle title="Crew Dashboard | Notification">
                    <Notification />
                  </PageTitle>
                ),
              },
              {
                path: 'reviews',
                element: (
                  <PageTitle title="Freelancer Dashboard | Reviews">
                    <ReviewTestimonial />
                  </PageTitle>
                ),
              },
              {
                path: 'payment-history',
                element: (
                  <PageTitle title="Crew Dashboard | Payment History">
                    <PaymentHistory />
                  </PageTitle>
                ),
              },
              {
                path: 'payment-history/subscription-payment-details/:id',
                element: (
                  <PageTitle title="Crew Dashboard | Payment Details">
                    <SubscriptionPaymentDetails />
                  </PageTitle>
                ),
              },
            ],
          },
          {
            path: '/dashboard/freelancer',
            element: <SubscribedRoute />,
            children: [
              {
                index: true,
                element: (
                  <PageTitle title="Freelancer Dashboard">
                    <Dashboard />
                  </PageTitle>
                ),
              },
              {
                path: 'my-job',
                element: (
                  <PageTitle title="My Job">
                    <MyJob />
                  </PageTitle>
                ),
              },
              {
                path: 'messages',
                element: (
                  <PageTitle title="Message">
                    <Message />
                  </PageTitle>
                ),
              },
            ],
          },
        ],
      },
      {
        path: '/payment-success',
        element: <PaymentSuccess />,
      },
    ],
  },
]);

export default router;
