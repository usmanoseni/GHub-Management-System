import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from "./Component/Navbar"
import Sidebar from './Component/Sidebar'
import QRScanner from "./Component/QRScanner"
import { toast } from 'sonner'
import MembershipPlans from './Component/MembershipPlans'
import { membershipData, type MembershipPlan } from "./Component/MembershipData";

import { CalendarDays } from 'lucide-react'
import { classData } from './Component/classesData'
import {
  getMemberProfile,
  getMemberProfileImage,
  type MemberProfileResponse,
} from '../../services/memberService' 

const Membership = () => {
   const attendance = 75;
  const circumference = 2 * Math.PI * 38;
  const progress = circumference - (attendance / 100) * circumference;
  const navigate = useNavigate()
  const [showQRScanner, setShowQRScanner] = useState(false);
      const [memberProfile, setMemberProfile] = useState<MemberProfileResponse | null>(null)
        const [memberImage, setMemberImage] = useState<string | null>(null)
        const [isMemberLoading, setIsMemberLoading] = useState(true)
        const [searchQuery, setSearchQuery] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false)
const handleSubscribe = (plan: MembershipPlan) => {
    console.log("Selected membership:", plan);
    
    // Connect your subscription/payment flow here
  };
        const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
          window.matchMedia('(min-width: 768px) and (max-width: 1023px)').matches
      )
        const filteredActivities = classData.filter((fitnessClass) =>
          fitnessClass.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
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

  const gymName =
    memberProfile?.gym?.gymName || memberProfile?.member.gym_id || 'Gym membership'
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
                {filteredActivities.length ? filteredActivities.map((fitnessClass) => (
                  <button
                    key={fitnessClass.id}
                    type="button"
                    onClick={() => navigate('/v1/member/book-class')}
                    className='py-2 px-2 font-medium flex justify-between w-full items-center cursor-pointer text-gray-800 hover:text-gray-600'
                  >
                    <span>{fitnessClass.title}</span>
                    <span className='bg-green-100 text-green-500 py-1 px-3 text-xs rounded-md'>
                      {fitnessClass.dateLabel}
                    </span>
                  </button>
                )) : (
                  <p className="px-2 py-3 text-sm text-gray-500">No matching activities or classes.</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className='bg-gradient-to-r from-rose-950 from-20% to-blue-950 to-65% text-white p-5 px-10 rounded-2xl grid md:grid-cols-2 justify-between '>
          <div className='flex flex-col space-y-1.5'>
              <span className='font-montserrat font-semibold text-amber-500'>Membership overview</span>
            <div className='text-3xl font-bold font-montserrat'>Your membership at <br /> {gymName}</div>
            <p className="w-[70%]">Review your member account, home branch, and membership information.</p>
            
            <div className='mt-3'>
              <button
                type="button"
                onClick={() => navigate('/v1/member/payment')}
                className='flex justify-center items-center gap-1 py-2 px-4 bg-white text-rose-950 rounded-xl cursor-pointer hover:transform hover:scale-105 hover:duration-400 hover:ease-in-out'
              >
                Manage payments
                <span className=''>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path fill-rule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
                </svg>
              </span>
            </button>
            </div>
          </div>
          {/* <div className='hidden md:flex justify-evenly'>
            <img
              key={slideImg}
              src={fruitSalad[slideImg]}
              alt=""
              className="anime-slide-in w-5/6 h-[13rem] object-contain"
            />
          </div> */}
        </div>

        <div className="mt-5 space-y-5">
          

          <div className='grid grid-cols-1 md:grid-cols-8 gap-2'>
            <div className='col-span-full md:col-span-5'>
              <div className=' flex justify-between items-center gap-1 rounded-2xl shadow max-h-48 bg-white p-4.5'>
              <div>
                <div className='flex justify-start gap-2 text-green-500'>
                <span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 0 1 3.16 5.337a45.6 45.6 0 0 1 2.006-.343v.256Zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 0 1-2.863 3.207 6.72 6.72 0 0 0 .857-3.294Z" clip-rule="evenodd" />
                  </svg>
                </span>
                <h1 className=" text-lg md:text-xl font-bold font-montserrat text-gray-900">My Membership</h1>
              </div>
              <div className='flex justify-between items-start gap-2 mt-1.5 w-full'>
                <div className='flex flex-col  justify-start items-start gap-2 mt-3 w-full'>
                  <div className='text-start '>
                    <div className='text-xl text-gray-800 font-semibold'> 3 month <span className='text-green-500 text-base'>Standard plan</span></div>
                    <p className='text-sm text-gray-700'>Full access to all gym facilities and classes</p>
                  </div>
                  <div className='flex justify-start items-center gap-2 w-full'>
                    <div className='flex justify-start items-center w-full '>
                 <CalendarDays className='text-gray-600' size={20} />
                <div className="flex flex-col gap-0.5 justify-start items-start p-2 px-3 ">
                  <span className='text-xs text-gray-600 line-clamp-1'>Renew Date</span>
                  <span className=' text-sm text-gray-800 font-medium line-clamp-1'>31 Dec, 2027</span>
                </div>
             </div>
                    <div className='flex justify-start items-center w-full border-l border-gray-300 px-2 '>
                 <CalendarDays className='text-gray-600' size={20} />
                <div className="flex flex-col gap-0.5 justify-start items-start p-2 px-3 ">
                  <span className='text-xs text-gray-600 line-clamp-1'>Remaining</span>
                  <span className=' text-sm text-green-600 font-medium line-clamp-1 '>65 days</span>
                </div>
             </div>
                  </div>
                </div>
                
              </div>
              </div>
              <div className='flex flex-col justify-start items-center gap-2  p-5 w-48 h-full rounded-2xl bg-green-100/50'>
                  <div className=' text-center flex flex-col justify-center items-center gap-1'>
                    <span className='text-green-500'>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12">
                    <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                    <span className='text-sm font-semibold'>You are Active !</span>
                    
                  </div>
                    <span className='text-[10px] text-gray-600 text-center '>Enjoy your workout </span>
                </div>
              </div>
              <div className='mt-6 space-y-4 border-l-4 border-green-500 bg-green-50/50 p-4 rounded-lg'>
                <div className='text-xl font-montserrat font-semibold'>Our Membership plans</div>
                <MembershipPlans
                  onSubscribe={handleSubscribe}
                  plans={membershipData}
                   currency="₦" />
               
             </div>
            </div>
            <div className='col-span-full md:col-span-3 space-y-4'>
               <div className=' max-h-[16rem] flex flex-col w-full justify-center items-center rounded-2xl shadow bg-white p-3'>
              <div className='grid grid-cols-2'>
                <div className='flex flex-col col-span-1 justify-center items-center  w-full'>
                  <div className="relative flex h-38 w-28 p-2 shrink-0 items-center justify-center">
                  <svg
                    className="-rotate-90 h-full w-full"
                    viewBox="0 0 100 100"
                  >
                    {/* Background Circle */}
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="9"
                    />

                    {/* Progress Circle */}
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#10be32"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={progress}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>

                  {/* Percentage */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-[#082b3c]">
                      {attendance}%
                    </span>
                  </div>
              
                </div>
                <div className='text-gray-500 text-sm font-medium'>Used</div>
              </div>
                <div className='flex  col-span-1 flex-col border-l border-gray-300'>
                  <div className="flex flex-col gap-1 justify-start items-start p-2 px-3  w-full">
                    <span className='text-xl lg:text-xl font-semibold '>2 Month 5 days</span>
                    <span className='text-sm text-gray-600 border-b border-gray-300 pb-2 w-full '>Duration Left </span>
                  </div>

                  <div className="flex flex-col gap-1 justify-start items-start p-2 px-3  w-full">
                    <span className='text-xl lg:text-xl  font-semibold '>$20,000</span>
                    <span className='text-sm text-gray-600  pb-2 w-full '>Last Paid</span>
                  </div>
                </div>
              </div>
              <div className=' border-t border-gray-300 mt-2 w-full '>
             <div className='flex justify-center items-center w-full '>
                 <CalendarDays className='text-gray-600' size={20} />
                <div className="flex flex-col gap-0.5 justify-start items-start p-2 px-3 ">
                  <span className='text-xs text-gray-600'>Renew Date</span>
                  <span className=' text-sm text-gray-800 font-medium'>31 Dec, 2027</span>
                </div>
             </div>
              </div>
              </div>
              < div className=' flex flex-col w-full h-[25rem] justify-start items-start rounded-2xl shadow bg-white p-3'>
                <div className='text-lg font-montserrat font-semibold flex justify-start items-center gap-1'>
                  <span className='text-green-500 '>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path d="M2.273 5.625A4.483 4.483 0 0 1 5.25 4.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 3H5.25a3 3 0 0 0-2.977 2.625ZM2.273 8.625A4.483 4.483 0 0 1 5.25 7.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 6H5.25a3 3 0 0 0-2.977 2.625ZM5.25 9a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3H15a.75.75 0 0 0-.75.75 2.25 2.25 0 0 1-4.5 0A.75.75 0 0 0 9 9H5.25Z" />
                  </svg>
                  </span>
                  <span>Payment History</span>
                </div>

                lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
              </div>
           </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <h2 className="font-semibold text-gray-900">Plan and renewal details</h2>
            <p className="mt-1 text-sm text-gray-700">
              Plan, price, and renewal dates are not included in the member profile data currently available.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Membership
