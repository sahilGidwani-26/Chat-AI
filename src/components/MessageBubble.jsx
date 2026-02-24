export default function MessageBubble({ role, text, isError }) {
  const isUser = role === "user";

  return (
    <div className={`flex items-end gap-3 ${isUser ? "justify-end" : "justify-start"}`}>

      {/* Agent Avatar */}
      {!isUser && (
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/50">
            A
          </div>
        </div>
      )}

      {/* Bubble */}
      <div
  className={`px-5 py-3 max-w-md text-sm backdrop-blur-md border rounded-xl
    ${
      isError
        ? "bg-red-500/20 border-red-400 text-red-300"
        : isUser
        ? "bg-cyan-500/20 border-cyan-400/30 text-white"
        : "bg-white/10 border-white/20 text-gray-200"
    }`}
>
  {text}
</div>

      {/* User Avatar */}
      {isUser && (
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/50">
            U
          </div>
        </div>
      )}
    </div>
  );
}