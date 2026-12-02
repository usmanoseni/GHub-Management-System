import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Logo } from "../../../assets/asset"
import { X } from "lucide-react"
import { toast } from "sonner"
import { Link } from "react-router-dom"
import {
  getMemberProfile,
  getMemberProfileImage,
  getMemberGymLogo,
  clearMemberProfileCache,
  logoutMember,
} from "../../../services/memberService"
import { useNotifications } from "./notificationStore"


interface NavbarProps {
  sidebarOpen: boolean
  sidebarCollapsed: boolean
  onQRScan: () => void
  onToggleSidebar: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
  memberName?: string
  memberImage?: string | null
  gymName?: string
  branchName?: string
  branchLocation?: string
}

interface NavbarMemberData {
  memberName: string
  memberImage: string | null
  gymName: string
  branchName: string
  branchLocation: string
}

const Navbar = ({
  sidebarOpen,
  sidebarCollapsed,
  onQRScan,
  onToggleSidebar,
  searchQuery,
  onSearchChange,
  memberName: providedMemberName,
  memberImage: providedMemberImage,
  gymName: providedGymName,
  branchName: providedBranchName,
  branchLocation: providedBranchLocation,
}: NavbarProps) => {
  const navigate = useNavigate()
  const [fetchedMemberData, setFetchedMemberData] = useState<NavbarMemberData | null>(null)
  const [gymLogoUrl, setGymLogoUrl] = useState<string | null>(null)
  const notifications = useNotifications()
  const unreadNotificationCount = notifications.filter((notification) => !notification.read).length
  const memberName = providedMemberName ?? fetchedMemberData?.memberName ?? "Member"
  const memberImage = providedMemberName !== undefined
    ? providedMemberImage ?? null
    : fetchedMemberData?.memberImage ?? null
  const gymName = providedGymName ?? fetchedMemberData?.gymName ?? "Gym Center"
  const branchName = providedBranchName ?? fetchedMemberData?.branchName ?? "Branch"
  const branchLocation = providedBranchLocation ?? fetchedMemberData?.branchLocation ?? ""
  const memberInitial = memberName.trim().charAt(0).toUpperCase() || "M"

  useEffect(() => {
    if (providedMemberName !== undefined) return

    let isActive = true
    let imageUrl: string | null = null

    const loadMemberData = async () => {
      try {
        const response = await getMemberProfile()
        if (!isActive) return

        if (response.member.profile) {
          try {
            const image = await getMemberProfileImage()
            const nextImageUrl = URL.createObjectURL(image)
            if (!isActive) {
              URL.revokeObjectURL(nextImageUrl)
              return
            }
            imageUrl = nextImageUrl
          } catch {
            if (isActive) toast.error("Could not load the profile image in the navigation bar.")
          }
        }

        if (isActive) {
          setFetchedMemberData({
            memberName: `${response.member.firstName} ${response.member.lastname}`.trim(),
            memberImage: imageUrl,
            gymName: response.gym?.gymName || response.member.gym_id,
            branchName: response.branch?.branchName || response.member.branchcode,
            branchLocation: response.branch
              ? [response.branch.address.city, response.branch.address.state]
                  .filter(Boolean)
                  .join(", ")
              : "",
          })
        }
      } catch {
        if (isActive) {
          toast.error("Could not load member information for the navigation bar.")
        }
      }
    }

    void loadMemberData()
    return () => {
      isActive = false
      if (imageUrl) URL.revokeObjectURL(imageUrl)
    }
  }, [providedMemberName])

  useEffect(() => {
    let isActive = true
    let logoUrl: string | null = null

    const loadGymLogo = async () => {
      try {
        const response = await getMemberProfile()
        if (!isActive || !response.gym?.hasGymLogo) return

        try {
          const logo = await getMemberGymLogo()
          const nextLogoUrl = URL.createObjectURL(logo)
          if (!isActive) {
            URL.revokeObjectURL(nextLogoUrl)
            return
          }
          logoUrl = nextLogoUrl
          setGymLogoUrl(nextLogoUrl)
        } catch {
          if (isActive) toast.error("Could not load the gym logo in the navigation bar.")
        }
      } catch {
        if (isActive) toast.error("Could not load gym information for the navigation bar.")
      }
    }

    void loadGymLogo()
    return () => {
      isActive = false
      if (logoUrl) URL.revokeObjectURL(logoUrl)
    }
  }, [])

  const handleLogout = async () => {
    try {
      await logoutMember()
    } catch {
      toast.error("The server could not be notified, but you have been signed out on this device.")
    } finally {
      localStorage.removeItem("ghub_token")
      clearMemberProfileCache()
      navigate("/v1/auth/login", { replace: true })
    }
  }
  
  return (
    <nav className={`fixed top-0 z-10 h-15 w-full overflow-hidden  shadow-sm shadow-gray-200 md:w-[90%] ${
      sidebarCollapsed ? 'lg:w-[90%] xl:w-[95%]' : 'lg:w-[82%]'
    } right-0 px-6 py-2 md:px-2 md:pr-8 lg:pr-10 bg-white shadow-b-sm`}>
      <div className='flex justify-between items-center'>
        
        <div className='flex justify-center items-center gap-2'>
           
           <div className="md:hidden flex  justify-start items-center gap-1">
              <img src={Logo.ghub2} className="size-9" alt="" />
              <div className="flex flex-col justify-center items-start ">
                <div className="font-montserrat text-2xl font-bold text-[#082b3c] ">
                  <span className="bg-gradient-to-r from-emerald-600 to-blue-900 bg-clip-text text-transparent">G</span>
                  <span>Hub</span>
                </div>
                <div className="text-xs font-medium text-gray-800">Gym Management Platform</div>
              </div>
            </div>
          {/**the Gym Logo */}
          
          <div className="hidden md:flex gap-2 justify-center items-center">
            <div className='hidden md:flex justify-center items-center'>
                <img src={gymLogoUrl ?? Logo.ghub2} alt="" className='size-9' />
            </div>
            <div className="flex flex-col justify-start ">
              <div className="font-bold font-montserrat text-sm line-clamp-1">{gymName}</div>
              <div className="flex justify-start items-center gap-1">
                <span className="size-1 rounded-full bg-green-500 content-['']"></span>
                <span className="text-xs line-clamp-1">
                  {[ branchLocation].filter(Boolean).join(", ")}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hidden w-2/5 md:flex items-center border border-gray-400 rounded-md py-2 mr-2">
          <span className="px-1 text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="search activities, classes..."
            aria-label="Search activities and classes"
            className="min-w-0 grow outline-none text-gray-800 text-sm px-1 placeholder:text-gray-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="mr-2 rounded p-1 text-gray-500 cursor-pointer hover:bg-gray-100 hover:text-gray-800"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className='flex justify-start items-center gap-4'>
          <Link to={'/v1/member/notifications'} className='text-gray-700 cursor-pointer relative '>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
            </svg>
          {unreadNotificationCount > 0 && (
            <div
              aria-label={`${unreadNotificationCount} unread notifications`}
              className="absolute -top-1 -left-0.5 size-3 flex justify-center items-center bg-red-500 rounded-full text-xs p-2 text-white"
            >
              {unreadNotificationCount}
            </div>
          )}
          </Link >
            <button
              type="button"
              onClick={onQRScan}
              aria-label="Scan a QR code"
              title="Scan a QR code"
              className='text-gray-700 cursor-pointer'
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z" />
                </svg>
              </button>
              {/**dropdown Icon */}
              <button
                type="button"
                onClick={onToggleSidebar}
                aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
                aria-expanded={sidebarOpen}
                aria-controls="member-sidebar"
                className='text-gray-700 cursor-pointer md:hidden p-2 hover:bg-green-50 transition-all ease-in-out duration-300 '
              >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25" />
                    </svg>
              </button>
            <div className='hidden md:flex justify-center items-center gap-1.5'>
            {memberImage ? (
              <img src={memberImage} alt="" className="size-10 rounded-full object-cover" />
            ) : (
              <div className='bg-green-50 size-10 font-medium text-green-600 rounded-full flex justify-center items-center'>
                {memberInitial}
              </div>
            )}
            <div className='text-xs flex flex-col justify-center items-start gap-0.5'>
                <span className='text-gray-500 text-[10px]'>Member</span>
                <span className='font-medium line-clamp-1'>{memberName}</span>
            </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className='hidden md:flex justify-center items-center gap-1 text-xs font-medium cursor-pointer rounded-md bg-red-50 text-red-600 py-2 px-4 hover:text-red-700 transition-all ease-in-out duration-300'
              >
                  <span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                        </svg>
                  </span>
                  Logout
                  
              </button>
        </div>

         </div> 
    </nav>
  )
}

export default Navbar
