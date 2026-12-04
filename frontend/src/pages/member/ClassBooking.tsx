import { useEffect, useState } from 'react'
import NavBar from "./Component/Navbar"
import Sidebar from './Component/Sidebar'
import QRScanner from "./Component/QRScanner"
import { toast } from 'sonner'
import ClassCard from './Component/Classes'
import { classData } from './Component/classesData'
import BookedClasses from './Component/BookedClasses'
import { X, RefreshCw, CalendarDays } from 'lucide-react'
import {
  getMemberProfile,
  getMemberProfileImage,
  type MemberProfileResponse,
} from '../../services/memberService' 

const ClassBooking = () => {
    const attendance = 85;
  const circumference = 2 * Math.PI * 38;
  const progress = circumference - (attendance / 100) * circumference;
   const [showQRScanner, setShowQRScanner] = useState(false);
   const [memberProfile, setMemberProfile] = useState<MemberProfileResponse | null>(null)
   const [memberImage, setMemberImage] = useState<string | null>(null)
   const [isMemberLoading, setIsMemberLoading] = useState(true)
   const [searchQuery, setSearchQuery] = useState("")
   const [searchbarDropDown, setSearchbarDropDown] = useState(false)
   const [selectedLevel, setSelectedLevel] = useState("All")
   const [appliedLevel, setAppliedLevel] = useState("All")
   const [sidebarOpen, setSidebarOpen] = useState(false)
   const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
     window.matchMedia('(min-width: 768px) and (max-width: 1023px)').matches
   )
   const filteredActivities = classData
     .filter((item) => appliedLevel === "All" || item.level === appliedLevel)
     .filter((item) =>
       item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
     )
     .map((item) => item.title)
   const filteredClasses = classData.filter((item) =>
     (appliedLevel === "All" || item.level === appliedLevel) &&
     item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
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

        {/**SEARCH BAR */}
        <div className="md:hidden w-full flex items-center border border-gray-400 rounded-md py-2 my-3">
          <span className="px-1 text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </span>
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setSearchbarDropDown(true)}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="search activities, classes..."
            aria-label="Search activities and classes"
            className="min-w-0 grow outline-none text-gray-800 text-sm px-1 placeholder:text-gray-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="mr-2 rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

           {searchbarDropDown &&(
          <div className='fixed inset-0 z-30 bg-gray-800/20 md:hidden'>
          <div className=' bg-white shadow p-2 h-[50vh] w-full '>
          <div className='flex justify-center items-center w-full gap-2 border-b-2 border-gray-400 py-2'>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="search activities, classes..."
              aria-label="Search activities and classes"
              autoFocus
              className='min-w-0 grow px-2 outline-none placeholder:text-gray-400 text-gray-800 text-sm'
            />
            <button
              type="button"
              onClick={() => {
                setSearchQuery("")
                setSearchbarDropDown(false)
              }}
              aria-label="Clear search and close search panel"
              className="rounded cursor-pointer p-1 text-gray-700 hover:bg-gray-100"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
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

        {/* Notification Heading */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

          <div className="flex items-center gap-3 my-3">
            {/* <Bell size={38} className="text-green-600" /> */}

            <div>
              <h1 className="text-2xl font-montserrat font-bold text-[#082b3c]">
                Book Classes
              </h1>

              <p className="text-sm text-gray-600">
                Stay updated with the latest news, events and updates from GHub.
              </p>
            </div>
          </div>

          <div className='flex gap-4 justify-center items-center'>
            <div className=" flex justify-center gap-2 items-center ">
              <label htmlFor="classLevel" className="mb-2 block text-xs font-medium text-[#082b3c]">
                Level
              </label>
              <select
                id="classLevel"
                value={selectedLevel}
                onChange={(event) => setSelectedLevel(event.target.value)}
                className="w-full rounded-lg border border-green-600 bg-green-50/20 px-3 py-2 text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 text-inter text-sm"
              >
                <option value="All">All</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                
              </select>
            </div>
             <button
            type="button"
            onClick={() => setAppliedLevel(selectedLevel)}
            className="flex items-center justify-center gap-2 px-6 py-2 border border-green-600 text-green-600 rounded-xl text-sm font-medium hover:bg-green-600 cursor-pointer hover:text-white transition disabled:opacity-40 disabled:cursor-not-allowed" >
            <RefreshCw size={18} />
            Filter
          </button>
         </div>

        </div>

        <div className='grid grid-cols-1  xl:grid-cols-4 gap-3 justify-center items-start w-full mt-5 space-y-5'>
          <div className='col-span-full  space-y-3 xl:col-span-3'>
            <div >
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredClasses.length ? filteredClasses.map((item) => (
                  <ClassCard
                    key={item.id}
                    title={item.title}
                    image={item.image}
                    time={item.time}
                    dateLabel={item.dateLabel}
                    description={item.description}
                    instructor={item.instructor}
                    level={item.level}
                    onBook={() => {
                      toast.success(`${item.title} booked successfully.`);
                    }}
                  />
                )) : (
                  <p className="col-span-full px-2 py-6 text-center text-sm text-gray-500">
                    No classes match your search and level filter.
                  </p>
                )}
              </div>
           </div>
          </div>
          <div  className='  col-span-full flex flex-col gap-3 xl:col-span-1' >
            <div className='bg-white shadow rounded-2xl  mb-6 lg:mb-0'>
            <div className="flex items-center gap-2 text-white text-sm font-medium bg-[#082b3c] rounded-t-2xl px-3 py-3.5 font-montserrat">
              <CalendarDays size={20} />
              <span>My Booking</span>
            </div>

            <div className=' h-[40vh] overflow-y-auto [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5'>
            <BookedClasses
              singleColumn={true}
            />
            </div>
            
            <div className='p-2 border-t border-gray-200'>
              <div className='flex items-center gap-2 text-gray-800 text-xs  bg-green-100 rounded-lg px-3 py-2.5'>
                <span className='text-green-600'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                  <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                </svg>

              </span>
              <span>You can cancel the booking at an hour before the class starts.</span>
            </div>
            </div>
            </div>
            <div className='bg-white group relative overflow-hidden transition-all duration-500 hover:-translate-y-1  shadow rounded-2xl grid gap-3 py-6 mb-4 grid-cols-2 text-center justify-center items-center'>
              <div className='flex flex-col justify-start items-center gap-3'>
                <div className='text-gray-500 text-sm font-medium'>Total Booked</div>
                <div className='text-4xl font-bold text-gray-800'>25</div>
              </div>
              <div className='flex flex-col justify-center items-center gap-3'>
                <div className='text-gray-500 text-sm font-medium'>Attendence</div>
                 <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">

            <svg
              className="-rotate-90 h-full w-full"
              viewBox="0 0 100 100"
            >
              {/* Background Circle */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="10"
              />

              {/* Progress Circle */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#10be32"
                strokeWidth="10"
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
              </div>
               <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-amber-500 transition-all duration-500 group-hover:w-full" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ClassBooking
