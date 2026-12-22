import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";

const ChatMessage = ({ message }) => {
  const isAI = message.role === "assistant";

  return (
    <div className={`flex gap-3 mb-7 ${isAI ? "" : "flex-row-reverse"}`}>

      <div
        className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${
          isAI
            ? "bg-violet-600 text-white"
            : "bg-slate-200 text-slate-700"
        }`}
      >
        {isAI ? <Bot size={20} /> : <User size={20} />}
      </div>

      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 ${
          isAI
            ? "bg-white border border-slate-200 text-slate-800"
            : "bg-violet-600 text-white"
        }`}
      >
        {isAI ? (
          <div className="prose prose-sm max-w-none">
            <ReactMarkdown>{message.text}</ReactMarkdown>
          </div>
        ) : (
          <p className="whitespace-pre-wrap text-sm">
            {message.text}
          </p>
        )}
      </div>

    </div>
  );
};

export default ChatMessage;