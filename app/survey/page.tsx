'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "What habit do you want to quit?",
    placeholder: "e.g., Porn, Smoking, Alcohol, Social Media..."
  },
  {
    id: 2,
    question: "Since when have you had this habit?",
    placeholder: "e.g., 5 years, since college..."
  },
  {
    id: 3,
    question: "Do you get frustrated with yourself afterwards?",
    placeholder: "Be honest with yourself..."
  },
  {
    id: 4,
    question: "How many times have you tried to quit?",
    placeholder: "Count them all..."
  },
  {
    id: 5,
    question: "Could you tell your parents about this habit?",
    placeholder: "Think about it..."
  },
  {
    id: 6,
    question: "If this habit continues for 1 more year, what will break?",
    placeholder: "Your relationships? Your health? Your dreams?"
  }
];

export default function SurveyPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [showMirror, setShowMirror] = useState(false);
  const router = useRouter();

  const handleSubmit = () => {
    if (currentAnswer.trim()) {
      const newAnswers = [...answers, currentAnswer];
      setAnswers(newAnswers);
      setCurrentAnswer('');

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        localStorage.setItem('surveyAnswers', JSON.stringify(newAnswers));
        setShowMirror(true);
      }
    }
  };

  const handleContinue = () => {
    router.push('/pricing');
  };

  if (showMirror) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.1),transparent_50%)]"></div>
          </div>
        </div>

        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl text-center"
          >
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-orange-500/50">
              <h2 className="text-4xl font-bold text-white mb-6">
                The Truth
              </h2>
              <p className="text-2xl text-gray-300 mb-8 leading-relaxed">
                You think you're in control, but your habit is controlling you.
              </p>
              <p className="text-xl text-gray-400 mb-12">
                Every day you wait is another day lost. The person you could be is waiting on the other side of this decision.
              </p>
              <motion.button
                onClick={handleContinue}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-12 py-4 rounded-lg text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Buy Your Freedom Plan
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.1),transparent_50%)]"></div>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col px-6 py-12">
        <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col">
          <div className="mb-8">
            <div className="flex gap-1">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    index <= currentQuestion ? 'bg-orange-500' : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-400 text-sm mt-2">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {answers.map((answer, index) => (
                  <div key={index} className="flex justify-end">
                    <div className="bg-orange-500/20 border border-orange-500/50 rounded-2xl rounded-tr-none px-6 py-4 max-w-md">
                      <p className="text-white">{answer}</p>
                    </div>
                  </div>
                ))}

                <div className="flex justify-start">
                  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl rounded-tl-none px-6 py-4 max-w-md">
                    <p className="text-white text-lg">
                      {questions[currentQuestion].question}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 border border-white/10">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder={questions[currentQuestion].placeholder}
                  className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                />
                <motion.button
                  onClick={handleSubmit}
                  disabled={!currentAnswer.trim()}
                  className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send size={20} />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
