import { Link, useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-12">
      {/* Animatsiyali visual element */}
      <div className="relative flex items-center justify-center">
        <h1 className="text-9xl font-black text-gray-100 select-none tracking-widest sm:text-[13rem]">
          404
        </h1>
        <div className="absolute flex flex-col items-center gap-1">
          <span className="text-5xl sm:text-7xl animate-bounce">🛴</span>
          <span className="w-12 h-1.5 bg-gray-200 rounded-full animate-pulse"></span>
        </div>
      </div>

      {/* Sarlavha va matn */}
      <div className="max-w-md mt-4 space-y-3">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Oops! You've gone off-road
        </h2>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
          The page you are looking for doesn't exist or has been moved. Let's get you back on track!
        </p>
      </div>

      {/* Tugmalar */}
      <div className="flex flex-col sm:flex-row items-center gap-3.5 mt-8 w-full max-w-xs sm:max-w-none justify-center">
        <button
          onClick={() => navigate(-1)}
          className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold text-sm transition cursor-pointer active:scale-95"
        >
          Go Back
        </button>

        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#6F73EE] hover:bg-[#5b5fd1] text-white font-semibold text-sm transition cursor-pointer shadow-lg shadow-[#6F73EE]/25 active:scale-95"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;