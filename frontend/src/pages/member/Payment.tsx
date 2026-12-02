import { useEffect, useState } from 'react'
import NavBar from "./Component/Navbar"
import Sidebar from './Component/Sidebar'
import QRScanner from "./Component/QRScanner"
import { toast } from 'sonner'
import ErrorHandle from './Component/ErrorHandler'
import {
  getMemberProfile,
  getMemberProfileImage,
  type MemberProfileResponse,
} from '../../services/memberService' 

const Payment = () => {
   const [showQRScanner, setShowQRScanner] = useState(false);
      const [memberProfile, setMemberProfile] = useState<MemberProfileResponse | null>(null)
        const [memberImage, setMemberImage] = useState<string | null>(null)
        const [isMemberLoading, setIsMemberLoading] = useState(true)
        const [searchQuery, setSearchQuery] = useState("")
        const [sidebarOpen, setSidebarOpen] = useState(false)
        const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
          window.matchMedia('(min-width: 768px) and (max-width: 1023px)').matches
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
        <ErrorHandle/>
     </section>
    </main>
  )
}

export default Payment
