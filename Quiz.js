// Placeholder Quiz Component
import { useState, useEffect } from 'react';

const questions = [
  { q: "What color is the sky?", a: ["Blue", "Green", "Red", "Yellow"], c: 0 },
  { q: "2 + 2 = ?", a: ["3", "4", "5", "6"], c: 1 },
  { q: "Do you like this quiz?", a: ["Yes", "No", "Maybe", "I'd pay to skip this"], c: 0 },
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(5);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const answer = (index) => {
    if (index === questions[step].c) setScore(s => s + 1);
    setTimer(5);
    setStep(s => s + 1);
  }

  if (step >= questions.length) return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold">Final Score: {score}/{questions.length}</h1>
      <p className="mt-4">Want a better score? Pay and we'll fake it 😏</p>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto mt-10 text-center">
      <h2 className="text-xl mb-2">Time left: {timer}s</h2>
      <h1 className="text-2xl font-bold mb-4">{questions[step].q}</h1>
      {questions[step].a.map((opt, idx) => (
        <button
          key={idx}
          className="block w-full my-2 bg-white text-black py-2 rounded hover:bg-gray-300"
          onClick={() => answer(idx)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}