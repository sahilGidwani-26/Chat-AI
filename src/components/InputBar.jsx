import { useState, useRef } from "react";
import { Mic } from "lucide-react";

export default function InputBar({ onSend }) {
    const [input, setInput] = useState("");
    const [listening, setListening] = useState(false);
    // const recognitionRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        onSend(input);
        setInput("");
    };

    const startListening = () => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            console.error(" Speech Recognition not supported");
            alert("Speech Recognition not supported in this browser");
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.interimResults = true;
        recognition.continuous = false;

        recognition.onstart = () => {
            console.log(" Mic started...");
            setListening(true);
        };

        recognition.onresult = (event) => {
            let transcript = "";

            for (let i = 0; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }

            console.log(" say:", transcript);
            setInput(transcript);
        };

        recognition.onerror = (event) => {
            console.error(" Speech Error:", event.error);
        };

        recognition.onend = () => {
            console.log(" Mic stopped.");
            setListening(false);
        };

        recognition.start();
    };
    return (
        <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 p-4 border-t border-white/10"
        >
            <input
                className="flex-1 bg-white/10 text-white placeholder-gray-400 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />


            <button
                type="button"
                onClick={startListening}
                className={`w-11 h-11 flex items-center justify-center rounded-full transition ${listening ? "bg-red-500 animate-pulse" : "bg-cyan-500 hover:bg-cyan-400" } text-white shadow-lg`} >
                <Mic size={20} />
            </button>

            <button
                type="submit"
                className="bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-full shadow-lg shadow-cyan-500/40 transition"
            >
                Send
            </button>
        </form>
    );
}