
import { useState } from "react";

interface MessageInputProps {
    addMessage: (msg: { type: string; message: string; sender: string }) => void;
}

export default function ChatInput({ addMessage }: MessageInputProps) {
    const [message, setMessage] = useState("");
    const account = {
        id: "customer@mail.com",
        name: "king customer",
        role: 2,
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim() === "") return;

        addMessage({
            type: "text",
            message,
            sender: account.id,
        });
        setMessage("");
    };

    return (
        <div className="w-full">
            <form className="flex items-center justify-center" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 border border-gray-300 rounded-lg py-2 px-4 mr-2"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white rounded-lg px-4 py-2"
                >
                    SEND
                </button>
            </form>
        </div>
    );
}
