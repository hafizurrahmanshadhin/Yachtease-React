import OrderHistory from "@/components/OrderHistory";
import SubscriptionPaymentHistory from "@/components/SubscriptionPaymentHistory";
import { useAuth } from "@/hook/auth.hook";
import { use } from "react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";

function PaymentHistory() {
  const [activeTab, setActiveTab] = useState("Subscription Payment History");
  const location = useLocation();
  const { user } = useAuth();

  const userRole = user?.role?.name?.toLowerCase();

  const tabs =
    userRole === "yacht"
      ? [
          {
            label: "Subscription Payment History",
            component: <SubscriptionPaymentHistory />,
            path: `/dashboard/${userRole}/my-profile/payment-history/subscription-payment-details/`,
          },
          {
            label: "Order History",
            component: <OrderHistory />,
            path: `/dashboard//${userRole}/my-profile/payment-history/order-history-details/:id`,
          },
        ]
      : [
          {
            label: "Subscription Payment History",
            component: <SubscriptionPaymentHistory />,
            path: `/dashboard//${userRole}/my-profile/payment-history/subscription-payment-details`,
          },
        ];

  const handleActiveTab = (label) => {
    setActiveTab(label);
  };

  // Check if navigation state contains an activeTab value
  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);
  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto scrollbar-custom mb-2 sticky inset-0 bg-opacity-90 py-2 sm:py-4 lg:py-6 bg-dark z-[15]">
        <div className="flex gap-8 w-full">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => handleActiveTab(tab.label)}
              className={`pb-4 text-base shrink-0 relative ${
                activeTab === tab.label ? "text-primary" : "text-gray-400"
              }`}
            >
              {tab.label}{" "}
              {activeTab === tab.label && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-[2px] mb-1 opacity-40" />
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="w-full">
        {tabs.find((tab) => tab.label === activeTab)?.component || (
          <SubscriptionPaymentHistory />
        )}
      </div>
    </div>
  );
}

export default PaymentHistory;
