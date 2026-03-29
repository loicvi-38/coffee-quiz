"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

type Personality = "Bold Adventurer" | "Sweet Enthusiast" | "Social Butterfly" | "Artisan Snob";

const coffeeData: Record<Personality, { coffee: string; tagline: string; emoji: string }> = {
  "Bold Adventurer": { coffee: "Double Espresso", tagline: "You live for intensity", emoji: "⚡" },
  "Sweet Enthusiast": { coffee: "Caramel Latte", tagline: "Life's too short for bitter", emoji: "🍬" },
  "Social Butterfly": { coffee: "Cappuccino", tagline: "Coffee is better with company", emoji: "🦋" },
  "Artisan Snob": { coffee: "Pour-Over, Single Origin", tagline: "You know what you like", emoji: "🎨" },
};

interface ResultsProps {
  answers: Personality[];
  onReset: () => void;
}

export default function Results({ answers, onReset }: ResultsProps) {
  const counts: Record<Personality, number> = {
    "Bold Adventurer": 0,
    "Sweet Enthusiast": 0,
    "Social Butterfly": 0,
    "Artisan Snob": 0,
  };

  answers.forEach((a) => {
    counts[a]++;
  });

  const total = answers.length;

  const sorted = (Object.keys(counts) as Personality[]).sort(
    (a, b) => counts[b] - counts[a]
  );

  const topPersonality = sorted[0];

  useEffect(() => {
    // Burst from both sides
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { x: 0.2, y: 0.6 },
      colors: ["#8B5A2B", "#C4956A", "#EDE0CF", "#F5EFE6", "#fff"],
    });
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { x: 0.8, y: 0.6 },
      colors: ["#8B5A2B", "#C4956A", "#EDE0CF", "#F5EFE6", "#fff"],
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "#F5EFE6" }}>
      <div className="w-full max-w-lg">
        <div
          className="rounded-3xl p-8 mb-4"
          style={{
            background: "#FFFDF8",
            border: "1px solid #EDE0CF",
            boxShadow: "0 8px 40px rgba(139, 90, 43, 0.12)",
          }}
        >
          <div className="text-center mb-6">
            <div className="text-4xl mb-3">☕</div>
            <h1
              className="text-3xl font-bold mb-2"
              style={{ fontFamily: "'Playfair Display', serif", color: "#3D2B1F" }}
            >
              Your Coffee Personality
            </h1>
            <p style={{ color: "#C4956A", fontSize: "15px" }}>
              You're mostly a{" "}
              <span className="font-bold" style={{ color: "#8B5A2B" }}>
                {topPersonality}
              </span>
              !
            </p>
          </div>

          <div className="space-y-4">
            {sorted.map((personality, index) => {
              const pct = Math.round((counts[personality] / total) * 100);
              const data = coffeeData[personality];
              const isTop = index === 0;

              return (
                <div
                  key={personality}
                  className="rounded-2xl p-4"
                  style={{
                    background: isTop ? "#FDF6EE" : "white",
                    border: `1.5px solid ${isTop ? "#8B5A2B" : "#EDE0CF"}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span
                        className="font-bold text-base"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          color: "#3D2B1F",
                        }}
                      >
                        {data.emoji} {personality}
                      </span>
                      {isTop && (
                        <span
                          className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{ background: "#8B5A2B", color: "white" }}
                        >
                          Your top match
                        </span>
                      )}
                      <p className="text-sm mt-0.5" style={{ color: "#C4956A" }}>
                        {data.coffee} — <em>{data.tagline}</em>
                      </p>
                    </div>
                    <span
                      className="text-2xl font-bold ml-4"
                      style={{ color: "#8B5A2B", fontFamily: "'Playfair Display', serif" }}
                    >
                      {pct}%
                    </span>
                  </div>
                  <div
                    className="w-full rounded-full h-2"
                    style={{ background: "#EDE0CF" }}
                  >
                    <div
                      className="h-2 rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        background: isTop ? "#8B5A2B" : "#C4956A",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Loyalty program CTA */}
          <div
            className="mt-6 rounded-2xl p-5 text-center"
            style={{ background: "#FDF6EE", border: "1.5px solid #C4956A" }}
          >
            <p
              className="font-bold text-base mb-1"
              style={{ fontFamily: "'Playfair Display', serif", color: "#3D2B1F" }}
            >
              Save your coffee identity ☕
            </p>
            <p className="text-sm mb-4" style={{ color: "#8B5A2B" }}>
              Update your Basecamp Rewards profile with your coffee personality and get personalized drink recommendations every visit.
            </p>
            <a
              href="#"
              className="inline-block w-full py-3 rounded-xl font-bold text-white text-sm transition-colors"
              style={{ background: "#8B5A2B" }}
              onMouseOver={(e) => (e.currentTarget.style.background = "#6B4421")}
              onMouseOut={(e) => (e.currentTarget.style.background = "#8B5A2B")}
            >
              Update My Rewards Profile →
            </a>
          </div>

          <button
            onClick={onReset}
            className="w-full mt-3 py-3 rounded-2xl font-bold transition-colors text-sm"
            style={{
              background: "white",
              border: "1.5px solid #EDE0CF",
              color: "#8B5A2B",
              fontFamily: "'Lato', sans-serif",
            }}
            onMouseOver={(e) => (e.currentTarget.style.borderColor = "#C4956A")}
            onMouseOut={(e) => (e.currentTarget.style.borderColor = "#EDE0CF")}
          >
            Take it again ↩
          </button>
        </div>
      </div>
    </div>
  );
}
