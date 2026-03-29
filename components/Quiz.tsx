"use client";

import { useState } from "react";
import Results from "./Results";

type Personality = "Bold Adventurer" | "Sweet Enthusiast" | "Social Butterfly" | "Artisan Snob";

interface Answer {
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "Which Hogwarts house would you actually be in?",
    answers: [
      { text: "Gryffindor — head first, ask questions later", personality: "Bold Adventurer" },
      { text: "Hufflepuff — loyal, warm, always brings snacks", personality: "Social Butterfly" },
      { text: "Slytherin — you have taste and you know it", personality: "Artisan Snob" },
      { text: "Ravenclaw — but make it aesthetically pleasing", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "Pick your Netflix binge:",
    answers: [
      { text: "Action thriller you finish in one night", personality: "Bold Adventurer" },
      { text: "Comfort rewatch you've seen 5 times", personality: "Social Butterfly" },
      { text: "Prestige drama everyone's talking about", personality: "Artisan Snob" },
      { text: "Reality show you're slightly embarrassed about", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "Your ideal Saturday morning:",
    answers: [
      { text: "Up early, workout, cold plunge", personality: "Bold Adventurer" },
      { text: "Brunch with friends, no plans after", personality: "Social Butterfly" },
      { text: "Farmers market, then a long read", personality: "Artisan Snob" },
      { text: "Pajamas, pastries, and a good playlist", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "Pick a road trip role:",
    answers: [
      { text: "Driver — you set the pace", personality: "Bold Adventurer" },
      { text: "Navigator who also controls the music", personality: "Social Butterfly" },
      { text: "The one who researched the best stops", personality: "Artisan Snob" },
      { text: "Backseat with snacks and vibes", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "Your go-to movie genre:",
    answers: [
      { text: "Action / sci-fi — the bigger the stakes the better", personality: "Bold Adventurer" },
      { text: "Rom-com — you're not ashamed", personality: "Sweet Enthusiast" },
      { text: "Indie drama — you cry and you like it", personality: "Artisan Snob" },
      { text: "Whatever the group picks", personality: "Social Butterfly" },
    ],
  },
  {
    question: "A new restaurant opens nearby. You:",
    answers: [
      { text: "Make a reservation opening week", personality: "Bold Adventurer" },
      { text: "Wait for a friend to suggest it", personality: "Social Butterfly" },
      { text: "Read every review before going", personality: "Artisan Snob" },
      { text: "Go if the dessert menu looks good", personality: "Sweet Enthusiast" },
    ],
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const handleAnswer = (answer: Answer, index: number) => {
    setSelected(index);
    setTimeout(() => {
      const newAnswers = [...answers, answer.personality];
      if (currentQuestion < questions.length - 1) {
        setAnswers(newAnswers);
        setCurrentQuestion(currentQuestion + 1);
        setSelected(null);
      } else {
        setAnswers(newAnswers);
        setShowResults(true);
      }
    }, 300);
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setSelected(null);
  };

  if (showResults) {
    return <Results answers={answers} onReset={handleReset} />;
  }

  const q = questions[currentQuestion];
  const progress = ((currentQuestion) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "#F5EFE6" }}>
      <div className="w-full max-w-lg">
        <div
          className="rounded-3xl p-8"
          style={{
            background: "#FFFDF8",
            border: "1px solid #EDE0CF",
            boxShadow: "0 8px 40px rgba(139, 90, 43, 0.12)",
          }}
        >
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#C4956A" }}>
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <div className="w-full rounded-full h-2" style={{ background: "#EDE0CF" }}>
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: "#8B5A2B" }}
              />
            </div>
          </div>

          {/* Coffee icon + question */}
          <div className="text-center mb-6">
            <div className="text-4xl mb-4">☕</div>
            <h1
              className="text-2xl font-semibold leading-snug"
              style={{ fontFamily: "'Playfair Display', serif", color: "#3D2B1F" }}
            >
              {q.question}
            </h1>
          </div>

          {/* Answer options */}
          <div className="space-y-3">
            {q.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(answer, index)}
                className="w-full text-left rounded-2xl px-5 py-4 transition-all duration-150 font-normal"
                style={{
                  border: `1.5px solid ${selected === index ? "#8B5A2B" : "#EDE0CF"}`,
                  background: selected === index ? "#FDF6EE" : "white",
                  color: "#5C3D2E",
                  fontSize: "15px",
                  fontFamily: "'Lato', sans-serif",
                  cursor: selected !== null ? "default" : "pointer",
                }}
                onMouseOver={(e) => {
                  if (selected === null) {
                    e.currentTarget.style.borderColor = "#C4956A";
                    e.currentTarget.style.background = "#FDF6EE";
                  }
                }}
                onMouseOut={(e) => {
                  if (selected !== index) {
                    e.currentTarget.style.borderColor = "#EDE0CF";
                    e.currentTarget.style.background = "white";
                  }
                }}
              >
                {answer.text}
              </button>
            ))}
          </div>
        </div>

        {/* Basecamp Coffee branding */}
        <p className="text-center mt-4 text-sm" style={{ color: "#C4956A" }}>
          ☕ Basecamp Coffee — Find your perfect cup
        </p>
      </div>
    </div>
  );
}
