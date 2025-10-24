import { MessageCircleIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

function NoChatsFound() {
  const { setActiveTab } = useChatStore();

  return (
    <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
        <MessageCircleIcon className="w-8 h-8 text-emerald-600" />
      </div>
      <div>
        <h4 className="text-slate-900 font-medium mb-1">No conversations yet</h4>
        <p className="text-slate-600 text-sm px-6">Start a new chat by selecting a contact from the contacts tab</p>
      </div>
      <button
        onClick={() => setActiveTab("contacts")}
        className="px-4 py-2 text-sm text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
      >
        Find contacts
      </button>
    </div>
  );
}
export default NoChatsFound;
