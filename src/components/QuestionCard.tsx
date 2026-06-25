import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { generateAnswer } from "../services/openRouter";

interface Props {
  q: {
    id: string;
    difficulty: string;
    question: string;
    hint: string;
  };
}

export default function QuestionCard({
  q,
}: Props) {
  const [showHint, setShowHint] =
    useState(false);

  const [showDetails, setShowDetails] =
    useState(false);

  const [answer, setAnswer] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleDetails() {
    if (showDetails) {
      setShowDetails(false);
      return;
    }

    if (!answer) {
      setLoading(true);

      try {
        const result =
          await generateAnswer(
            q.question
          );

        setAnswer(result);
      } finally {
        setLoading(false);
      }
    }

    setShowDetails(true);
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <div className="flex justify-between mb-4">
        <span className="text-xs bg-blue-600 px-2 py-1 rounded">
          {q.difficulty}
        </span>
      </div>

      <h3 className="text-lg mb-4">
        {q.question}
      </h3>

      <div className="flex gap-2">
        <button
          onClick={() =>
            setShowHint(!showHint)
          }
          className="border border-zinc-700 px-3 py-1 rounded"
        >
          Hint
        </button>

        <button
          onClick={handleDetails}
          className="border border-zinc-700 px-3 py-1 rounded"
        >
          Show Details
        </button>
      </div>

      {showHint && (
        <div className="mt-4 bg-zinc-800 p-3 rounded">
          {q.hint}
        </div>
      )}

      {loading && (
        <div className="mt-4">
          Generating answer...
        </div>
      )}

      {showDetails && answer && (
<div className="mt-4 rounded-lg border border-zinc-700 bg-black p-5 overflow-auto">
    <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
            h1: ({ children }) => (
                <h1 className="text-green-400 font-mono text-2xl font-bold mb-4">
                    {children}
                </h1>
            ),
            h2: ({ children }) => (
                <h2 className="text-green-400 font-mono text-xl font-bold mt-5 mb-3">
                    {children}
                </h2>
            ),
            h3: ({ children }) => (
                <h3 className="text-green-400 font-mono text-lg font-semibold mt-4 mb-2">
                    {children}
                </h3>
            ),
            p: ({ children }) => (
                <p className="text-green-300 font-mono leading-8 mb-3">
                    {children}
                </p>
            ),
            ul: ({ children }) => (
                <ul className="list-disc pl-6 text-green-300 font-mono space-y-2">
                    {children}
                </ul>
            ),
            ol: ({ children }) => (
                <ol className="list-decimal pl-6 text-green-300 font-mono space-y-2">
                    {children}
                </ol>
            ),
            li: ({ children }) => (
                <li className="text-green-300 font-mono">
                    {children}
                </li>
            ),
            strong: ({ children }) => (
                <strong className="text-green-200 font-bold">
                    {children}
                </strong>
            ),
            code: ({ children }) => (
                <code className="bg-zinc-900 text-green-400 px-1 rounded font-mono">
                    {children}
                </code>
            ),
        }}
    >
        {answer}
    </ReactMarkdown>
</div>
      )}
    </div>
  );
}