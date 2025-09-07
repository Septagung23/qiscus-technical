import { useEffect, useRef } from "react";

interface MessageProps {
    comments: Array<{
        id: number;
        type: string;
        message: string;
        sender: string;
    }>;
}

export default function MessageBoard({ comments }: MessageProps) {
    const agentId = "agent@mail.com";
    const bottomref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        bottomref.current?.scrollIntoView({ behavior: "smooth" });
    }, [comments]);

    return (
        <div className="flex-1 w-full overflow-y-auto p-4 bg-gray-100 md:rounded-t-2xl">
            {comments.map((com) => {
                const isMine = com.sender === agentId;
                return (
                    <div
                        key={com.id}
                        className={`flex items-start gap-2 ${isMine ? "justify-start" : "justify-end"} mb-2`}
                    >
                        {isMine && (
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                                {com.sender.slice(0, 2).toUpperCase()}
                            </div>
                        )}
                        {com.type === "text" && (
                            <div className={"bg-white p-2 rounded-lg shadow max-w-xs text-left"}>
                                {com.message}
                            </div>
                        )}
                        {com.type === "image" && (
                            <img src={com.message} alt="image-message" className="w-48 h-48 object-cover rounded-lg shadow" />
                        )}
                        {com.type === "video" && (
                            <video controls className="rounded-lg shadow max-w-xs">
                                <source src={com.message} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        )}
                        {com.type === "pdf" && (
                            <a
                                href={com.message}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 underline"
                            >
                                📄 View PDF
                            </a>
                        )}
                        {!isMine && (
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                                {com.sender.slice(0, 2).toUpperCase()}
                            </div>
                        )}
                    </div>
                );
            })}
            <div ref={bottomref}></div>
        </div>
    );
}
