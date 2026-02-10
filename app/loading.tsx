export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-pink-50">
      <div className="flex flex-col items-center gap-4">
        {/* Heart pulse */}
        <div className="relative">
          <div className="h-16 w-16 animate-ping rounded-full bg-pink-300 opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-16 w-16 animate-pulse rounded-full bg-pink-500 shadow-lg" />
          </div>
        </div>

        {/* Text */}
        <p className="text-lg font-semibold text-pink-700">
          Loading your Valentine surprise...
        </p>
      </div>
    </div>
  );
}
