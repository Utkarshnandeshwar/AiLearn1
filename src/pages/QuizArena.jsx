import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { Award, Sparkles, CheckCircle2, XCircle, HelpCircle, RotateCcw, Trophy, Loader2 } from 'lucide-react';

const QuizArena = () => {
  const [topic, setTopic] = useState('');
  const [generating, setGenerating] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const { showToast } = useToast();

  const handleGenerateQuiz = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      showToast('Please enter a quiz topic', 'error');
      return;
    }

    setGenerating(true);
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSubmitted(false);

    try {
      const res = await api.post('/quiz/generate', { topic, numberOfQuestions: 5 });
      if (res.data?.quizJson) {
        const parsed = JSON.parse(res.data.quizJson);
        setQuestions(parsed);
        showToast('AI MCQ Quiz generated! Good luck!', 'success');
      }
    } catch (err) {
      showToast(err || 'Failed to generate quiz', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleSelectOption = (qIndex, optionIndex) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  const handleSubmitQuiz = async () => {
    let calculatedScore = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answerIndex) {
        calculatedScore += 1;
      }
    });

    setScore(calculatedScore);
    setSubmitted(true);

    try {
      await api.post('/quiz/result', {
        topic,
        score: calculatedScore,
        totalQuestions: questions.length,
        quizDataJson: JSON.stringify(questions),
      });
      showToast(`Quiz completed! You scored ${calculatedScore}/${questions.length}`, 'success');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Award className="w-6 h-6 text-amber-400" /> AI MCQ Quiz Arena
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Test your conceptual mastery with AI-generated multiple-choice questions, explanations & instant scoring.
        </p>
      </div>

      {questions.length === 0 ? (
        <div className="max-w-xl mx-auto glass-panel p-8 rounded-3xl border border-slate-800 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/10">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Generate Your AI Quiz</h2>
            <p className="text-xs text-slate-400 mt-1">Enter any subject or sub-topic to begin your challenge</p>
          </div>

          <form onSubmit={handleGenerateQuiz} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Quiz Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Operating System Deadlocks, Java Polymorphism"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={generating}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {generating ? 'Creating MCQ Questions...' : 'Generate 5 MCQ Questions'}
            </button>
          </form>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Top Progress Bar */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">
              Topic: <strong className="text-amber-400">{topic}</strong>
            </span>
            <span className="text-xs font-bold text-slate-400">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>

          {/* Question Card */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-6">
            <h3 className="text-sm md:text-base font-bold text-white leading-snug">
              {currentIndex + 1}. {questions[currentIndex]?.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {questions[currentIndex]?.options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[currentIndex] === optIdx;
                const isCorrect = questions[currentIndex]?.answerIndex === optIdx;

                let optionStyle = 'glass-card border-slate-800 text-slate-300 hover:bg-slate-800';
                if (submitted) {
                  if (isCorrect) optionStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-300 font-semibold';
                  else if (isSelected && !isCorrect) optionStyle = 'bg-rose-950/60 border-rose-500 text-rose-300 font-semibold';
                } else if (isSelected) {
                  optionStyle = 'bg-amber-950/40 border-amber-500 text-amber-300 font-semibold shadow-md';
                }

                return (
                  <div
                    key={optIdx}
                    onClick={() => handleSelectOption(currentIndex, optIdx)}
                    className={`p-4 rounded-2xl border text-xs cursor-pointer transition-all flex items-center justify-between ${optionStyle}`}
                  >
                    <span>{opt}</span>
                    {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {submitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400" />}
                  </div>
                );
              })}
            </div>

            {/* Explanation box after submission */}
            {submitted && (
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                <strong className="text-amber-400 font-bold block mb-1">💡 Answer Explanation:</strong>
                {questions[currentIndex]?.explanation}
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl glass-card text-xs font-semibold text-slate-300 disabled:opacity-40"
              >
                Previous
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex((prev) => prev + 1)}
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold transition-all"
                >
                  Next Question
                </button>
              ) : !submitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all"
                >
                  Submit & Score Quiz
                </button>
              ) : (
                <button
                  onClick={() => setQuestions([])}
                  className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Start New Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizArena;
