import { useEffect, useState } from "react";
import { skillCategories } from "./data/skills";
import { generateQuestions } from "./services/openRouter";
import type { Question } from "./services/openRouter";
import QuestionCard from "./components/QuestionCard";
import Footer from "./components/Footer";

export default function App() {
  const [selectedSkills, setSelectedSkills] =
    useState<string[]>([]);

  const [questions, setQuestions] =
    useState<Question[]>([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const savedQuestions =
      localStorage.getItem("questions");

    const savedSkills =
      localStorage.getItem("skills");

    if (savedQuestions) {
      setQuestions(
        JSON.parse(savedQuestions)
      );
    }

    if (savedSkills) {
      setSelectedSkills(
        JSON.parse(savedSkills)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "questions",
      JSON.stringify(questions)
    );

    localStorage.setItem(
      "skills",
      JSON.stringify(selectedSkills)
    );
  }, [questions, selectedSkills]);

  function addSkill(skill: string) {
    if (
      !skill ||
      selectedSkills.includes(skill)
    )
      return;

    setSelectedSkills([
      ...selectedSkills,
      skill,
    ]);
  }

 function removeSkill(skill: string) {

  const updatedSkills =
    selectedSkills.filter(
      s => s !== skill
    );

  setSelectedSkills(updatedSkills);

  const updatedQuestions =
    questions.filter(
      q => q.skill !== skill
    );

  setQuestions(updatedQuestions);

  localStorage.setItem(
    "skills",
    JSON.stringify(updatedSkills)
  );

  localStorage.setItem(
    "questions",
    JSON.stringify(updatedQuestions)
  );
}

  async function handleGenerate() {
    if (!selectedSkills.length)
      return;

    setLoading(true);

    try {
      const data =
        await generateQuestions(
          selectedSkills
        );

      setQuestions(data);
    } catch (err) {
      console.error(err);
      alert(
        "Unable to generate questions."
      );
    }

    setLoading(false);
  }

  return (
<div className="min-h-screen flex flex-col bg-[#111] text-white">
      <div className="max-w-6xl mx-auto p-6">

        <h1 className="text-3xl font-bold">
          AI Interview Question Generator
        </h1>

        <p className="text-zinc-500">
        Developed by <a href="https://www.linkedin.com/in/sumit-ringane-1990/" className="text-blue-500 hover:underline">Sumit Ringane</a>. This tool generates technical interview questions based on selected skills using AI.
        </p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex gap-3 flex-wrap">

<select
    defaultValue=""
    onChange={(e) => addSkill(e.target.value)}
    className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2"
    style={{ width: "70%" }}
>
    <option value="">Select Skill</option>

    {
    Object.entries(skillCategories).map(
        ([category, skills]) => (
            <optgroup
                key={category}
                label={category}
            >
                {skills.map((skill) => (
                    <option
                        key={skill}
                        value={skill}
                    >
                        {skill}
                    </option>
                ))}
            </optgroup>
        )
    )
    
    }
</select>

          <button
            onClick={handleGenerate}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          >
            Generate Questions
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {selectedSkills.map((skill) => (
            <div
              key={skill}
              className="bg-zinc-800 px-3 py-1 rounded-full flex gap-2 items-center"
            >
              <span>{skill}</span>

              <button
                onClick={() =>
                  removeSkill(skill)
                }
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>
              Questions Loaded
            </span>

            <span>
              {questions.length}
            </span>
          </div>

          <div className="bg-zinc-800 h-2 rounded">
            <div
              className="bg-green-500 h-2 rounded"
              style={{
                width: `${Math.min(
                  questions.length * 10,
                  100
                )}%`,
              }}
            />
          </div>
        </div>

        {loading && (
          <div className="text-center py-10">
            Generating Questions...
          </div>
        )}

        <div  className="space-y-4 pb-20"style={{ minHeight: "50vh" }}>
          {questions.map((q) => (
            <QuestionCard
              key={q.id}
              q={q}
            />
          ))}
        </div>
        
          <Footer/>
      </div>
    </div>
  );
}