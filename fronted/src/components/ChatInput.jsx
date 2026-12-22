import { Send } from "lucide-react";
import { useState } from "react";

const ChatInput = ({ onSend, loading }) => {

  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.trim() || loading) return;

    onSend(question);
    setQuestion("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto w-full"
    >

      <div className="flex items-end gap-3 bg-white border border-slate-300 rounded-2xl p-3 shadow-sm focus-within:border-violet-500">

        <textarea
          rows="1"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Ask anything..."
          className="flex-1 resize-none outline-none bg-transparent p-2 text-sm max-h-32"
        />

        <button
          type="submit"
          disabled={!question.trim() || loading}
          className="bg-violet-600 text-white p-3 rounded-xl disabled:opacity-40 hover:bg-violet-700 transition"
        >
          <Send size={19} />
        </button>

      </div>

      <p className="text-center text-xs text-slate-400 mt-3">
        AI can make mistakes. Verify important information.
      </p>

    </form>
  );
};

export default ChatInput;