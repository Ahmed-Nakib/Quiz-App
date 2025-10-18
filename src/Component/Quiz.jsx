import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { data } from "../data/data";

export default function Quiz() {

  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[index])
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center text-white p-4">
      <div className="bg-gray-800/70 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8 w-full max-w-md transition-all duration-300 hover:scale-[1.01]">
        {/* Title */}
        <h1 className="text-3xl font-bold text-green-400 text-center mb-2">
          Quiz App
        </h1>
        <hr className="border-gray-700 mb-6" />

        {/* Question */}
        <h2 className="text-lg font-semibold mb-4">
          {index+1} {question.question}
        </h2>

        {/* Options */}
        <ul className="space-y-3">
          
            <li
              className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
            >
              {question.option1}
            </li>

            <li
              className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
            >
              {question.option2}
            </li>
            <li
              className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
            >
              {question.option3}
            </li>
            <li
              className="bg-gray-700/60 hover:bg-green-600/70 transition-all rounded-xl p-3 cursor-pointer border border-gray-600 hover:border-green-400"
            >
              {question.option4}
            </li>

        </ul>

        {/* Next Button */}
        <button className="mt-6 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 transition-all text-black font-semibold py-2 rounded-full">
          Next <ArrowRight className="w-4 h-4" />
        </button>

        {/* Progress */}
        <div className="text-sm text-gray-400 text-center mt-4">
          1 of 5 questions
        </div>
      </div>
    </div>
  );
}
