import bookingNotification from "@/assets/booking-notification.svg";
import notificationOff from "@/assets/close-notification.svg";
import maintanenceNotification from "@/assets/maintainence-notification.svg";
import notificationOn from "@/assets/notification.svg";
import paymentNotification from "@/assets/payment-notification.svg";
import systemNotification from "@/assets/system-notification.svg";
import { useState } from "react";

function Notification() {
  // Function to get initial notifications from localStorage
  const getInitialNotifications = () => {
    try {
      const saved = localStorage.getItem("notificationSettings");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error("Error loading notification settings:", error);
    }

    // Default settings if localStorage is empty or error occurs
    return {
      bookingRequest: false,
      bookingConfirmation: false,
      bookingCancel: false,
      maintenanceReminder: false,
      maintenanceAlert: false,
      systemUpdate: false,
      systemAlert: false,
      paymentReceived: false,
      duePayment: false,
    };
  };

  const [notifications, setNotifications] = useState(getInitialNotifications);

  const toggleNotification = (key) => {
    setNotifications((prevState) => {
      const newState = {
        ...prevState,
        [key]: !prevState[key],
      };

      // Save to localStorage
      try {
        localStorage.setItem("notificationSettings", JSON.stringify(newState));
      } catch (error) {
        console.error("Error saving notification settings:", error);
      }

      return newState;
    });
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Booking Notifications */}
      <div className="bg-[#071218] text-light h-max shadow-[0px_0px_12px_4px_rgba(7,18,24,0.2)] border-[0.75px] border-white border-opacity-10 w-full p-4 flex flex-col gap-4 rounded">
        <div className="flex items-center gap-4">
          <img
            src={bookingNotification}
            alt="icon"
            className="w-6 sm:w-8 h-6 sm:h-8"
          />
          <h2 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
            Booking Notification
          </h2>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">New Booking Request</p>
          <img
            src={
              notifications.bookingRequest ? notificationOn : notificationOff
            }
            alt="icon"
            onClick={() => toggleNotification("bookingRequest")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">Booking Confirmation</p>
          <img
            src={
              notifications.bookingConfirmation
                ? notificationOn
                : notificationOff
            }
            alt="icon"
            onClick={() => toggleNotification("bookingConfirmation")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">Booking Cancel</p>
          <img
            src={notifications.bookingCancel ? notificationOn : notificationOff}
            alt="icon"
            onClick={() => toggleNotification("bookingCancel")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
      </div>

      {/* Maintenance Notifications */}
      <div className="bg-[#071218] text-light h-max shadow-[0px_0px_12px_4px_rgba(7,18,24,0.2)] border-[0.75px] border-white border-opacity-10 w-full p-4 flex flex-col gap-4 rounded">
        <div className="flex items-center gap-4">
          <img
            src={maintanenceNotification}
            alt="icon"
            className="w-5 sm:w-7 h-5 sm:h-7"
          />
          <h2 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
            Maintenance Notification
          </h2>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">
            Schedule Maintenance Reminders
          </p>
          <img
            src={
              notifications.maintenanceReminder
                ? notificationOn
                : notificationOff
            }
            alt="icon"
            onClick={() => toggleNotification("maintenanceReminder")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">
            Urgent Maintenance Alert
          </p>
          <img
            src={
              notifications.maintenanceAlert ? notificationOn : notificationOff
            }
            alt="icon"
            onClick={() => toggleNotification("maintenanceAlert")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
      </div>

      {/* System Notifications */}
      <div className="bg-[#071218] text-light h-max shadow-[0px_0px_12px_4px_rgba(7,18,24,0.2)] border-[0.75px] border-white border-opacity-10 w-full p-4 flex flex-col gap-4 rounded">
        <div className="flex items-center gap-4">
          <img
            src={systemNotification}
            alt="icon"
            className="w-5 sm:w-7 h-5 sm:h-7"
          />
          <h2 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
            System Notification
          </h2>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">System Update</p>
          <img
            src={notifications.systemUpdate ? notificationOn : notificationOff}
            alt="icon"
            onClick={() => toggleNotification("systemUpdate")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">System Alert</p>
          <img
            src={notifications.systemAlert ? notificationOn : notificationOff}
            alt="icon"
            onClick={() => toggleNotification("systemAlert")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
      </div>

      {/* Payment Notifications */}
      <div className="bg-[#071218] text-light h-max shadow-[0px_0px_12px_4px_rgba(7,18,24,0.2)] border-[0.75px] border-white border-opacity-10 w-full p-4 flex flex-col gap-4 rounded">
        <div className="flex items-center gap-4">
          <img
            src={paymentNotification}
            alt="icon"
            className="w-5 sm:w-7 h-5 sm:h-7"
          />
          <h2 className="text-base sm:text-lg lg:text-xl font-medium leading-[30px]">
            Payment Notification
          </h2>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">Payment Received</p>
          <img
            src={
              notifications.paymentReceived ? notificationOn : notificationOff
            }
            alt="icon"
            onClick={() => toggleNotification("paymentReceived")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm sm:text-base leading-6">Due Payment Alerts</p>
          <img
            src={notifications.duePayment ? notificationOn : notificationOff}
            alt="icon"
            onClick={() => toggleNotification("duePayment")}
            className="transition-all duration-300 ease-in-out hover:scale-110 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

export default Notification;
