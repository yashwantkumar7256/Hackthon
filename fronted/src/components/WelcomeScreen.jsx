import { Sparkles, Code, BookOpen, Brain } from "lucide-react";

const WelcomeScreen = ({ onSelect }) => {

  const suggestions = [
    {
      icon: <Code />,
      title: "Learning progress",
      question: "What programming topics have I completed?"
    },
    {
      icon: <BookOpen />,
      title: "Study assistance",
      question: "Help me create a learning roadmap."
    },
    {
      icon: <Brain />,
      title: "Test my knowledge",
      question: "Ask me five React questions."
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[65vh] px-4">

      <div className="w-16 h-16 bg-violet-100 text-violet-600 rounded-2xl flex items-center justify-center mb-5">
        <Sparkles size={32} />
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 text-center">
        How can I help you?
      </h1>

      <p className="text-slate-500 mt-3 text-center">
        Your personal AI assistant that remembers your learning journey.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-10 w-full max-w-3xl">

        {suggestions.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item.question)}
            className="text-left bg-white border border-slate-200 rounded-2xl p-5 hover:border-violet-400 hover:shadow-md transition"
          >

            <div className="text-violet-600 mb-3">
              {item.icon}
            </div>

            <h3 className="font-semibold text-slate-800">
              {item.title}
            </h3>

            <p className="text-xs text-slate-500 mt-2">
              {item.question}
            </p>

          </button>
        ))}

      </div>

    </div>
  );
};

export default WelcomeScreen;