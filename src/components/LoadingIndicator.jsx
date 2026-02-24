export default function LoadingIndicator() {
  return (
    <div className="flex items-center gap-3 mt-3">

      {/* Avatar */}
      <div className="w-9 h-9 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/40">
        A
      </div>

      {/* Typing Bubble */}
      <div className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl backdrop-blur-md flex items-center gap-2">

        {/* Text */}
        <span className="text-gray-300 text-sm">
          Agent is typing
        </span>

        {/* Animated Dots */}
        <span className="flex gap-1">
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>
        </span>

      </div>
    </div>
  );
}