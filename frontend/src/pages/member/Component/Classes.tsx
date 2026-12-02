
import type { FitnessClass } from "./classesData";

type ClassCardProps = Omit<FitnessClass, "id"> & {
  onBook: () => void;
};

const levelStyles = {
  Beginner: "bg-blue-100 text-blue-600",
  Intermediate: "bg-amber-100 text-amber-600",
  Advanced: "bg-red-100 text-red-600",
};

const dateStyles: Record<string, string> = {
  Today: "bg-green-100 text-green-600",
  Tomorrow: "bg-violet-100 text-violet-600",
};

export default function ClassCard({
  title,
  image,
  time,
  dateLabel,
  description,
  instructor,
  level,
  onBook,
}: ClassCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-green-50/20 p-3 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center">
      {/* Class Image */}
      <div className="h-40 md:min-h-full w-full shrink-0 overflow-hidden rounded-lg sm:h-28 sm:w-32 lg:w-40">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Class Details */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* Title and Date */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-montserrat text-sm font-semibold text-[#082b3c] line-clamp-1">
              {title}
            </h3>

            <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-4 shrink-0"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <span className="line-clamp-1" >{time}</span>
            </div>
          </div>

          <span
            className={`shrink-0   px-2 py-1 text-[10px] font-medium ${
              dateStyles[dateLabel] ??
              "bg-gray-100 text-gray-600"
            }`}
          >
            {dateLabel}
          </span>
        </div>

        {/* Description */}
        <p className="line-clamp-2 text-xs leading-4 text-gray-600">
          {description}
        </p>

        {/* Instructor, Level and Booking */}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 text-xs text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-4 shrink-0"
              >
                <path
                  fillRule="evenodd"
                  d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                  clipRule="evenodd"
                />
              </svg>

              <span>{instructor}</span>
            </div>

            <span
              className={`rounded-md px-2 py-1 text-[10px] font-medium ${
                levelStyles[level]
              }`}
            >
              {level}
            </span>
          </div>

         <button
           type="button"
           onClick={onBook}
           className='bg-amber-600 text-white py-1 rounded-md px-3 text-sm hover:bg-amber-500 cursor-pointer duration-200 ease-in-out'
         >
           book now
         </button>
        </div>
      </div>
    </div>
  );
}
