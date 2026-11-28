"use client";

import { useState } from "react";

import {
  Bell,
  Package,
  Tag,
  ShieldCheck,
  CheckCheck,
  Inbox,
} from "lucide-react";

interface Notification {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: typeof Package;
  isRead: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Order Delivered",
    description: "Your order MH1001 has been delivered.",
    date: "19 Nov 2026",
    icon: Package,
    isRead: false,
  },
  {
    id: 2,
    title: "Special Offer",
    description: "Check out the latest offers on healthcare products.",
    date: "18 Nov 2026",
    icon: Tag,
    isRead: false,
  },
  {
    id: 3,
    title: "Account Security",
    description: "Your account information is safe and secure.",
    date: "17 Nov 2026",
    icon: ShieldCheck,
    isRead: true,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  const handleMarkAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification,
      ),
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      })),
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">
            Notifications
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your latest account updates.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-700 transition hover:bg-green-100"
          >
            <CheckCheck size={18} />
            Mark All as Read
          </button>
        )}
      </div>

      {/* Notification Summary */}
      <div className="mb-5 flex items-center gap-4 rounded-2xl border border-green-100 bg-green-50 p-4">
        <div className="rounded-xl bg-white p-3 text-green-700">
          <Bell size={23} />
        </div>

        <div>
          <p className="font-bold text-gray-900">
            {unreadCount} Unread Notifications
          </p>

          <p className="mt-1 text-xs text-gray-600">
            You have {notifications.length} total notifications.
          </p>
        </div>
      </div>

      {/* Notifications List */}
      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((notification) => {
            const Icon = notification.icon;

            return (
              <div
                key={notification.id}
                className={`flex gap-4 rounded-2xl border p-5 transition ${
                  notification.isRead
                    ? "border-gray-100 bg-white"
                    : "border-green-200 bg-green-50/50"
                }`}
              >
                {/* Icon */}
                <div className="relative h-fit rounded-xl bg-green-100 p-3 text-green-700">
                  <Icon size={21} />

                  {!notification.isRead && (
                    <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-green-600" />
                  )}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-gray-900">
                      {notification.title}
                    </h3>

                    {!notification.isRead && (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                        New
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    {notification.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-gray-400">{notification.date}</p>

                    {!notification.isRead && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="text-xs font-bold text-green-700 transition hover:text-green-900"
                      >
                        Mark as Read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
            <Inbox size={28} />
          </div>

          <h3 className="mt-4 font-bold text-gray-900">No Notifications</h3>

          <p className="mt-2 text-sm text-gray-500">
            You don't have any notifications right now.
          </p>
        </div>
      )}
    </div>
  );
}
