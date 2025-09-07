import ChatHeader from "../components/ChatHeader";
import ChatInput from "../components/ChatInput";
import MessageBoard from "../components/MessageBoard";
import { useState } from "react";
import { dummyData } from "./hooks/useChat";

export default function ChatPage() {
    const [comments, setComments] = useState(dummyData.results[0].comments);

    const addMessage = (msg: { type: string; message: string; sender: string }) => {
        setComments((prev) => [
            ...prev,
            {
                ...msg,
                id: prev.length ? (prev[prev.length - 1].id + 1) : 1,
            },
        ]);
    };

    return (
        <div className="h-screen w-screen flex flex-col justify-start items-center md:gap-1">
            <ChatHeader />
            <MessageBoard comments={comments} />
            <ChatInput addMessage={addMessage} />
        </div>
    );
}
