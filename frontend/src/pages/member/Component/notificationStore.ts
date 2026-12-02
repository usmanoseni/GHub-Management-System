import { useSyncExternalStore } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Apple,
  CalendarDays,
  Dumbbell,
  Megaphone,
  Star,
  Trophy,
} from "lucide-react";

export interface NotificationItem {
  id: number;
  title: string;
  description: string;
  time: string;
  type: string;
  category: string;
  read: boolean;
  icon: LucideIcon;
  color: string;
}

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: "Upcoming Class Reminder",
    description:
      "Your Strength Training class is tomorrow at 6:00 PM. Be ready!",
    time: "2h ago",
    type: "event",
    category: "Events",
    read: false,
    icon: CalendarDays,
    color: "bg-green-600",
  },
  {
    id: 2,
    title: "Membership Renewal",
    description:
      "Your membership will expire in 7 days. Renew now to avoid interruption.",
    time: "3h ago",
    type: "message",
    category: "Messages",
    read: false,
    icon: Star,
    color: "bg-[#082b3c]",
  },
  {
    id: 3,
    title: "New Workout Plan",
    description:
      "A new personalized workout plan is available in your dashboard.",
    time: "1d ago",
    type: "update",
    category: "Updates",
    read: true,
    icon: Dumbbell,
    color: "bg-green-600",
  },
  {
    id: 4,
    title: "GHub Fitness Challenge",
    description:
      "Join our 30-Day Fitness Challenge and stand a chance to win exciting rewards!",
    time: "2d ago",
    type: "event",
    category: "Events",
    read: true,
    icon: Trophy,
    color: "bg-[#082b3c]",
  },
  {
    id: 5,
    title: "Nutrition Tip",
    description:
      "Include more vegetables in your meals for better overall health.",
    time: "3d ago",
    type: "update",
    category: "Updates",
    read: true,
    icon: Apple,
    color: "bg-green-600",
  },
  {
    id: 6,
    title: "System Update",
    description:
      "We've improved the booking experience. Enjoy a smoother session!",
    time: "5d ago",
    type: "message",
    category: "Messages",
    read: true,
    icon: Megaphone,
    color: "bg-[#082b3c]",
  },
  {
    id: 7,
    title: "Welcome to GHub!",
    description:
      "Thanks for being a valued member. Let's achieve more together!",
    time: "1w ago",
    type: "update",
    category: "Updates",
    read: true,
    icon: Star,
    color: "bg-green-600",
  },
];

let notifications = initialNotifications;
const listeners = new Set<() => void>();

const subscribeToNotifications = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getNotifications = () => notifications;

const publishNotifications = () => {
  listeners.forEach((listener) => listener());
};

export const useNotifications = () =>
  useSyncExternalStore(
    subscribeToNotifications,
    getNotifications,
    getNotifications,
  );

export const markNotificationAsRead = (id: number) => {
  const notification = notifications.find((item) => item.id === id);
  if (!notification || notification.read) return;

  notifications = notifications.map((item) =>
    item.id === id ? { ...item, read: true } : item,
  );
  publishNotifications();
};

export const markAllNotificationsAsRead = () => {
  if (notifications.every((item) => item.read)) return;

  notifications = notifications.map((item) => ({ ...item, read: true }));
  publishNotifications();
};
