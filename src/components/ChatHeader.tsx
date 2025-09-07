import { EllipsisVertical } from "lucide-react"
import { dummyData } from "../pages/hooks/useChat"

export default function ChatHeader() {
    return (
        <nav
            className="w-full h-16 px-2 
        bg-blue-500 text-white 
        md:rounded-b-2xl 
        flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-gray-400 text-white flex items-center justify-center text-lg">
                    {dummyData.results[0].room.participant[1].name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex flex-col items-start">
                    <h2 className="font-semibold text-xl">
                        {dummyData.results[0].room.participant[1].name}
                    </h2 >
                    <p className="font-mediumtext-sm">+1234567890</p>
                </div>
            </div>

            <button className="bg-blue-500">
                <EllipsisVertical />
            </button>
        </nav>
    )
}
