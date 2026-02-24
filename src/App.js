import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import InputBar from "./components/InputBar";
import LoadingIndicator from "./components/LoadingIndicator";
import { mockAgentResponse } from "./mockAgent";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    // Add user message
    setMessages((prev) => [...prev, { role: "user", text }]);

    setLoading(true);

    try {
      const result = await mockAgentResponse(text);

      if (result.error) {
        setMessages((prev) => [
          ...prev,
          { role: "agent", text: result.error, isError: true },
        ]);
        setLoading(false);
        return;
      }

      let agentText = "";

      if (result.chosen_tool === "calculator") {
        agentText = `Result: ${result.response.result}`;

      } else if (result.chosen_tool === "memory_save") {
        agentText = `Got it  I’ll remember that your cat's name is ${result.response.value}.`;

      } else if (result.chosen_tool === "memory_read") {
        agentText = result.response.value
          ? `Your cat's name is ${result.response.value}`
          : "I don't know your cat's name yet.";

      } else {
        agentText = "Unknown response";
      }

      setMessages((prev) => [
        ...prev,
        { role: "agent", text: agentText, isError: false },
      ]);

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "agent", text: "Something went wrong.", isError: true },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] flex items-center justify-center">

      <div className="w-full h-screen flex flex-col backdrop-blur-lg bg-white/5 border border-white/10">
        {/* Header */}
        <div className="text-white text-center py-4 text-lg font-semibold border-b border-white/10">
         Baarez AI Chat
        </div>

        <ChatWindow messages={messages} />

        {loading && (
          <div className="px-6 pb-2 text-gray-300">
            <LoadingIndicator />
          </div>
        )}

        <InputBar onSend={handleSend} />

      </div>
    </div>
  );
}