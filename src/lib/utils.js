import { ROLES } from "@/components/constant";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatDistanceToNow, format, isValid, parseISO } from "date-fns";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format a date to show relative time (e.g., "1 day ago", "2 hours ago")
 * @param {string|Date} dateInput - The date to format
 * @returns {string} - Formatted relative time string
 */
export const formatRelativeTime = (dateInput) => {
  if (!dateInput) return "Unknown";

  let date;

  // Handle different date input types
  if (typeof dateInput === "string") {
    date = parseISO(dateInput);
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    return "Invalid date";
  }

  // Check if date is valid
  if (!isValid(date)) {
    return "Invalid date";
  }

  try {
    // Get relative time (e.g., "about 1 hour ago")
    const relativeTime = formatDistanceToNow(date, { addSuffix: true });

    // Clean up the text to match your desired format
    return relativeTime
      .replace("about ", "") // Remove "about"
      .replace("almost ", "") // Remove "almost"
      .replace("over ", "") // Remove "over"
      .replace("less than a minute", "just now")
      .replace("1 minute", "1 minute")
      .replace(/(\d+) minutes?/, "$1 minutes")
      .replace(/(\d+) hours?/, "$1 hour")
      .replace(/(\d+) days?/, "$1 day")
      .replace(/(\d+) months?/, "$1 month")
      .replace(/(\d+) years?/, "$1 year");
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Invalid date";
  }
};

/**
 * Format date with fallback options
 * @param {string|Date} dateInput - The date to format
 * @param {Object} options - Formatting options
 * @returns {string} - Formatted date string
 */
export const formatDateWithFallback = (dateInput, options = {}) => {
  const {
    showRelative = true,
    fallbackFormat = "MMM dd, yyyy",
    maxDaysForRelative = 7,
  } = options;

  if (!dateInput) return "Unknown";

  let date;

  if (typeof dateInput === "string") {
    date = parseISO(dateInput);
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    return "Invalid date";
  }

  if (!isValid(date)) {
    return "Invalid date";
  }

  // Calculate days difference
  const now = new Date();
  const diffInMs = now - date;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  // Show relative time for recent dates, absolute date for older ones
  if (showRelative && diffInDays <= maxDaysForRelative) {
    return formatRelativeTime(dateInput);
  } else {
    return format(date, fallbackFormat);
  }
};

export function flatten(arr) {
  return arr.reduce(
    (acc, val) =>
      Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val),
    []
  );
}

export function htmlToPlainText(htmlString) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");
  return doc.body.textContent || "";
}

/**
 * Navigate to messages with user parameter and handle cache updates
 * @param {Function} navigate - React Router navigate function
 * @param {Object} user - Current authenticated user
 * @param {Object} targetUser - User to start conversation with
 * @param {Object} queryClient - React Query client for cache management
 */
export const navigateToMessages = (navigate, user, targetUser, queryClient) => {
  if (!targetUser?.handle) {
    console.error("Target user handle is required for navigation");
    return;
  }

  const userRole = ROLES[user?.role_id];
  const messagePath = `/dashboard/${userRole}/messages?user=${targetUser.handle}`;

  // Check if user exists in chat list cache
  const chatListData = queryClient.getQueryData(["chat-list"]);
  const userExists = chatListData?.data?.some(
    (chat) => chat?.sender?.handle === targetUser.handle
  );

  if (!userExists && targetUser) {
    // Add user to chat list cache before navigation
    queryClient.setQueryData(["chat-list"], (old) => {
      if (!old?.data) return old;

      const newChatEntry = {
        id: Date.now(), // temporary ID
        sender: {
          id: targetUser.id,
          handle: targetUser.handle,
          first_name: targetUser.first_name,
          last_name: targetUser.last_name,
          avatar: targetUser.avatar,
        },
        sender_id: targetUser.id,
        receiver_id: user?.id,
        text: null, // No last message yet
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      return {
        ...old,
        data: [newChatEntry, ...old.data],
      };
    });
  }

  // Navigate with user data in state for backup
  navigate(messagePath, {
    state: { newUser: targetUser },
  });
};

export const formatDateTime = (isoDate) => {
  const date = new Date(isoDate);

  if (isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

export const getTotalExperience = (experienceArray) => {
  if (!experienceArray || !experienceArray.length) return "No experience";

  let totalMonths = 0;

  experienceArray.forEach((exp) => {
    const from = new Date(exp.from);
    const to = new Date(exp.to);

    const yearsDiff = to.getFullYear() - from.getFullYear();
    const monthsDiff = to.getMonth() - from.getMonth();

    totalMonths += yearsDiff * 12 + monthsDiff;
  });

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years >= 1 && months > 0) return `${years} year(s), ${months} month(s)`;
  if (years >= 1) return `${years} year(s)`;
  return `${months} month(s)`;
};
