
import { RefreshCw } from "lucide-react";
import error404 from "../../../assets/404.png" 

interface ErrorHandleProps {
  statusCode?: number;
  title?: string;
  message?: string;
}

const ErrorHandle = ({
  statusCode = 404,
  title,
  message,
}: ErrorHandleProps) => {
  const errorDetails: Record<number, { title: string; message: string }> = {
    403: {
      title: "Access Denied",
      message: "You don't have permission to access this page.",
    },
    404: {
      title: "Page Not Found",
      message: "Sorry, the page you're looking for doesn't exist or may have been moved.",
    },
    500: {
      title: "Internal Server Error",
      message: "Something went wrong on our server. Please try again later.",
    },
    503: {
      title: "Service Unavailable",
      message: "Our service is temporarily unavailable. Please try again shortly.",
    },
  };

  const error = errorDetails[statusCode] || errorDetails[500];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-10">
          <div className="w-full max-w-lg text-center">
              
            <div className="mx-auto w-full flex justify-center items-center">
                  <img src={error404} className="size-70" alt="" />
            </div>

  
        {/* Error Information */}
        <h2 className="mt-5 text-2xl font-bold text-[#082b3c]">
          {title || error.title}
        </h2>

        <p className="mt-3 text-gray-500 leading-7">
          {message || error.message}
        </p>

     
        <button
          onClick={() => window.location.reload()}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700"
        >
          <RefreshCw size={15} />
          Try Again
        </button>

        <p className="mt-12 text-xs text-gray-400">
          © {new Date().getFullYear()} GHub Management System. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default ErrorHandle;
