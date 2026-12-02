import { useEffect, useState } from 'react'
import NavBar from "./Component/Navbar"
import Sidebar from './Component/Sidebar'
import QRScanner from "./Component/QRScanner"
import { X } from 'lucide-react'
import { toast } from 'sonner'
import {
  getMemberProfile,
  getMemberProfileImage,
  type MemberProfileResponse,
} from '../../services/memberService' 

import {
  ChevronRight,
  CheckCheck,
  Bell,
} from "lucide-react";
import {
  markAllNotificationsAsRead,
  markNotificationAsRead,
  useNotifications,
  type NotificationItem,
} from "./Component/notificationStore";

const filters = ["All", "Unread", "Messages", "Events", "Updates"];

const Notification = () => {
   const [showQRScanner, setShowQRScanner] = useState(false);
    const [memberProfile, setMemberProfile] = useState<MemberProfileResponse | null>(null)
      const [memberImage, setMemberImage] = useState<string | null>(null)
      const [isMemberLoading, setIsMemberLoading] = useState(true)
      const [searchQuery, setSearchQuery] = useState("")
      const [sidebarOpen, setSidebarOpen] = useState(false)
      const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
        window.matchMedia('(min-width: 768px) and (max-width: 1023px)').matches
    )
      const activities = ["Yoga Session", "Strength Training"]
      const filteredActivities = activities.filter((activity) =>
        activity.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
      const memberName = memberProfile
        ? `${memberProfile.member.firstName} ${memberProfile.member.lastname}`.trim()
        : isMemberLoading
          ? 'Loading...'
          : 'Member'
    
      useEffect(() => {
        let isActive = true
        let imageUrl: string | null = null
    
        const loadMemberProfile = async () => {
          try {
            const response = await getMemberProfile()
            if (!isActive) return
            setMemberProfile(response)
    
            if (response.member.profile) {
              try {
                const image = await getMemberProfileImage()
                const nextImageUrl = URL.createObjectURL(image)
                if (!isActive) {
                  URL.revokeObjectURL(nextImageUrl)
                  return
                }
                imageUrl = nextImageUrl
                setMemberImage(nextImageUrl)
              } catch {
                if (isActive) toast.error('Could not load your profile image.')
              }
            }
          } catch {
            if (isActive) toast.error('Could not load your member profile.')
          } finally {
            if (isActive) setIsMemberLoading(false)
          }
        }
    
        void loadMemberProfile()
        return () => {
          isActive = false
          if (imageUrl) URL.revokeObjectURL(imageUrl)
        }
      }, [])
    const notifications = useNotifications()
    const [selectedNotification, setSelectedNotification] =
      useState<NotificationItem | null>(null);

  const [activeFilter, setActiveFilter] = useState("All");

    useEffect(() => {
      if (!selectedNotification) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") setSelectedNotification(null);
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedNotification]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Unread") return !notification.read;

    return notification.category === activeFilter;
  });

  // Mark all notifications as read
  const markAllAsRead = () => {
    markAllNotificationsAsRead()
  };

  // Mark an individual notification as read
  const handleNotificationClick = (notification: NotificationItem) => {
    markNotificationAsRead(notification.id)
    setSelectedNotification({ ...notification, read: true });
  };

  // Filter counts
  const getFilterCount = (filter: string) => {
    if (filter === "All") return notifications.length;

    if (filter === "Unread") return unreadCount;

    return notifications.filter(
      (item) => item.category === filter
    ).length;
  };

  return (

       <main className={`bg-green-50/30 min-h-screen relative w-full md:w-[90%] top-15 p-2 left-0 md:left-[10%] ${
        sidebarCollapsed
          ? 'lg:w-[90%] lg:left-[10%] xl:w-[95%] xl:left-[5%]'
          : 'lg:w-[82%] lg:left-[18%]'
      }`}>
      
        <NavBar
                  sidebarOpen={sidebarOpen}
                  sidebarCollapsed={sidebarCollapsed}
              onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
              onQRScan={() => setShowQRScanner(true)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              memberName={memberName}
              memberImage={memberImage}
              gymName={memberProfile?.gym?.gymName || memberProfile?.member.gym_id || 'Gym membership'}
              branchName={memberProfile?.branch?.branchName || memberProfile?.member.branchcode || 'Branch'}
              branchLocation={
                memberProfile?.branch
                  ? [memberProfile.branch.address.city, memberProfile.branch.address.state]
                      .filter(Boolean)
                      .join(', ')
                  : ''
              }
                />
                <Sidebar
                  isOpen={sidebarOpen}
                  isCollapsed={sidebarCollapsed}
                  onToggleCollapsed={() => setSidebarCollapsed(!sidebarCollapsed)}
                  onClose={() => setSidebarOpen(false)}
                />
                {showQRScanner && (
                  <QRScanner onClose={() => setShowQRScanner(false)} />
      )}

      
      <section>
          {searchQuery.trim() && (
          <div className='hidden md:block absolute top-0 z-30 left-0 pl-[15%] xl:pl-[20%] w-full h-full bg-gray-800/20'>
            <div className='bg-white shadow p-2 h-[50vh] lg:w-4/5'>
              <div className='mt-2'>
                {filteredActivities.length ? filteredActivities.map((activity) => (
                  <button
                    key={activity}
                    type="button"
                    className='py-2 px-2 font-medium flex justify-between w-full items-center cursor-pointer text-gray-800 hover:text-gray-600'
                  >
                    <span>{activity}</span>
                    <span className='bg-green-100 text-green-500 py-1 px-3 text-xs rounded-md'>today</span>
                  </button>
                )) : (
                  <p className="px-2 py-3 text-sm text-gray-500">No matching activities or classes.</p>
                )}
              </div>
            </div>
          </div>
        )}
      <div className="w-full flex flex-col gap-5">

        {/* Notification Heading */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

          <div className="flex items-center gap-3 my-3">
            {/* <Bell size={38} className="text-green-600" /> */}

            <div>
              <h1 className="text-2xl font-montserrat font-bold text-[#082b3c]">
                Notifications
              </h1>

              <p className="text-sm text-gray-600">
                Stay updated with the latest news, events and updates from GHub.
              </p>
            </div>
          </div>

          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center justify-center gap-2 px-4 py-2 border border-green-600 text-green-600 rounded-xl text-sm font-medium hover:bg-green-600 cursor-pointer hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <CheckCheck size={18} />
            Mark All as Read
          </button>

        </div>

        {/* Notification Container */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 md:p-4">

          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition ${
                  activeFilter === filter
                    ? "bg-green-600 text-white"
                    : "border border-gray-200 text-gray-600 hover:border-green-600 hover:text-green-600"
                }`}
              >
                {filter} ({getFilterCount(filter)})
              </button>
            ))}

          </div>

          {/* Notification Items */}
          <div className="flex flex-col">

            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => {
                const Icon = notification.icon;

                return (
                  <button
                    key={notification.id}
                    onClick={() =>
                      handleNotificationClick(notification)
                    }
                    className={`w-full flex items-center gap-3 md:gap-5 p-3 md:p-4 text-left border-b border-gray-100 rounded-xl transition hover:bg-gray-50 ${
                      !notification.read
                        ? "bg-green-50/70"
                        : "bg-white"
                    }`}
                  >

                    {/* Notification Icon */}
                    <div className="relative shrink-0">

                      <div
                        className={`${notification.color} w-11 h-11 md:w-14 md:h-14 rounded-full flex items-center justify-center`}
                      >
                        <Icon
                          size={24}
                          className="text-white"
                        />
                      </div>

                      {!notification.read && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
                      )}

                    </div>

                    {/* Notification Content */}
                    <div className="flex-1 min-w-0">

                      <h3 className="text-sm md:text-base font-montserrat font-semibold text-[#082b3c]">
                        {notification.title}
                      </h3>

                      <p className="text-xs md:text-sm text-gray-600 mt-1 line-clamp-2">
                        {notification.description}
                      </p>

                    </div>

                    {/* Time and Status */}
                    <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:gap-4 shrink-0">

                      <span className="text-xs md:text-sm text-gray-500 whitespace-nowrap">
                        {notification.time}
                      </span>

                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          notification.read
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-amber-100 text-amber-600 border border-amber-300"
                        }`}
                      >
                        {notification.read ? "Read" : "Unread"}
                      </span>

                      <ChevronRight
                        size={20}
                        className="hidden sm:block text-gray-500"
                      />
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <Bell size={35} className="text-gray-300 mb-3" />

                <h3 className="font-semibold text-[#082b3c]">
                  No notifications found
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  There are no notifications in this category.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>

    {selectedNotification && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4"
        onClick={() => setSelectedNotification(null)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notification-detail-title"
          className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-green-600">
                {selectedNotification.category}
              </p>
              <h2
                id="notification-detail-title"
                className="mt-1 text-xl font-semibold text-[#082b3c]"
              >
                {selectedNotification.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSelectedNotification(null)}
              aria-label="Close notification"
              className="rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>
          <p className="whitespace-pre-wrap text-gray-700">
            {selectedNotification.description}
          </p>
          <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 text-sm text-gray-500">
            <span>{selectedNotification.time}</span>
            <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-600">
              Read
            </span>
          </div>
        </div>
      </div>
    )}

    </main>
  )
}

export default Notification
