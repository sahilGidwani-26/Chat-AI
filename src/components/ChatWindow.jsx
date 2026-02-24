import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages }) {
    return (
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {messages.map((msg, index) => (
                <MessageBubble
                    key={index}
                    role={msg.role}
                    text={msg.text}
                    isError={msg.isError}
                />
            ))}
        </div>
    );
}