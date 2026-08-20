const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md transition-opacity">
      <div className="relative flex items-center justify-center">
        {/* Aylanuvchi tashqi halqa */}
        <div className="w-20 h-20 border-4 border-[#6F73EE]/20 border-t-[#6F73EE] rounded-full animate-spin"></div>
        
        {/* Ichki pulsatsiyalanuvchi matn */}
        <span className="absolute font-black text-[#6F73EE] text-xs tracking-widest animate-pulse">
          KUGOO
        </span>
      </div>

      <p className="mt-4 text-sm font-medium text-gray-500 tracking-wide animate-pulse">
        Loading, please wait...
      </p>
    </div>
  );
};

export default Loading;