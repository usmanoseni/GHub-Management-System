
import { CalendarDays, Clock, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { gymImg } from "../../../assets/asset";

interface BookedClassesProps {
  maxTips?: number;
  singleColumn?: boolean;
  viewAllTo?: string;
}

const BookedClasses = ({
  maxTips,
  singleColumn = false,
}: BookedClassesProps) => {
    const bookedClasses = [

    {
      id: 1,
      image: gymImg[0],
      title: "Yoga Session",
      time: "6:00 PM - 7:00 PM",
      day: "Today",
      date: "December 01, 2026",
      instructor: "John Doe",
      status: "Confirmed",
    },
    {
      id: 2,
      image: gymImg[5],
      title: "Strength Training",
      time: "8:00 AM - 9:00 AM",
      day: "Tomorrow",
      date: "December 02, 2026",
      instructor: "Michael Smith",
      status: "Confirmed",
    },
    {
      id: 3,
      image: gymImg[1],
      title: "Cardio Fitness",
      time: "5:00 PM - 6:00 PM",
      day: "Thursday",
      date: "December 03, 2026",
      instructor: "Sarah Johnson",
      status: "Confirmed",
    },
    {
      id: 4,
      image: gymImg[2],
      title: "Pilates Class",
      time: "7:00 AM - 8:00 AM",
      day: "Saturday",
      date: "December 05, 2026",
      instructor: "David James",
      status: "Confirmed",
    },
  ];

  const visibleClasses = maxTips
    ? bookedClasses.slice(0, maxTips)
    : bookedClasses;

  return (
    <div className="w-full bg-white">


      {/* Booked Classes */}
      {visibleClasses.length > 0 ? (
        <div
          className={`grid gap-3 ${
            singleColumn
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {visibleClasses.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col gap-3 border-b-1 border-gray-100  p-3 hover:border-emerald-100 hover:shadow-sm transition-all duration-300"
            >
              {/* Image and Class Details */}
              <div className="flex gap-3 items-center">
                <div className="w-14 h-14 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex-1 flex justify-between items-start min-w-0">
                    <div className="">
                    <h3 className="text-[12px] font-montserrat font-semibold text-[#082b3c] truncate line-clamp-1">
                        {item.title}
                        </h3>
                        <div className="flex items-center gap-1 mt-0.5 text-[11px] text-gray-600 line-clamp-1">
                            <Clock size={9} className="text-emerald-600" />
                            {item.time}
                        </div>
                    <p className="text-[11px] text-gray-500 mt-1">
                        Instructor: {item.instructor}
                    </p>

                    </div>
                    <div className="flex flex-col gap-1 justify-end items-end">
                        <span className="bg-amber-50 py-0.5 px-3 text-[10px] text-amber-600 ">{ item.day}</span>              
                        <span className="flex items-center gap-1 text-[8px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-full">
                            <CheckCircle2 size={10} />
                            {item.status}
                        </span>    
                    </div>
                          
                </div>
              </div>

              {/* Cancel Booking */}
              <button
                type="button"
                onClick={() => {
                  console.log("Cancel booking:", item.id);
                }}
                className="w-full flex items-center justify-center gap-2 border cursor-pointer border-red-100 text-red-500 hover:bg-red-500 hover:text-white rounded-lg py-2.5 text-xs font-semibold transition-colors"
              >
                <XCircle size={14} />
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <CalendarDays size={35} className="text-gray-300 mb-3" />
          <h3 className="text-sm font-semibold text-[#082b3c]">
            No Booked Classes
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            You haven't booked any fitness classes yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default BookedClasses;
