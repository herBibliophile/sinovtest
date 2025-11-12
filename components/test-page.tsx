"use client"

import { useState } from "react"
import { ChevronRight, CheckCircle, Circle, TrendingUp } from "lucide-react"

interface TestPageProps {
  user: any
}

const testsData = [
  {
    id: 1,
    title: "Boshlang'ich ta'lim",
    description: "Boshlang'ich ta'lim bo'yicha attestatsiya testi",
    level: "Boshlang'ich",
    questions: 50,
    time: 120,
    score: 0,
    completed: false,
  },
  {
    id: 2,
    title: "Ona tili va adabiyot",
    description: "O'zbek sinflar uchun ona tili va adabiyot",
    level: "O'rta",
    questions: 50,
    time: 90,
    score: 0,
    completed: false,
  },
  {
    id: 3,
    title: "Maktabgacha ta'lim muassasalari",
    description: "Tarbiyachilarga oid attestatsiya testi",
    level: "O'rta",
    questions: 50,
    time: 90,
    score: 0,
    completed: false,
  },
  {
    id: 4,
    title: "Ingliz tili",
    description: "Ingliz tilini bilish darajasini aniqlash",
    level: "Boshlang'ich",
    questions: 50,
    time: 90,
    score: 0,
    completed: false,
  },
  {
    id: 5,
    title: "Rus tili",
    description: "Milliy maktablarda rus tili testi",
    level: "O'rta",
    questions: 50,
    time: 90,
    score: 0,
    completed: false,
  },
  {
    id: 6,
    title: "Boshlang'ich ta'lim (Kasbiy)",
    description: "Kasbiy sertifikat uchun boshlang'ich ta'lim",
    level: "Yuqori",
    questions: 50,
    time: 120,
    score: 0,
    completed: false,
  },
]

const popularTestsData = [
  {
    id: "pop1",
    title: "Boshlang'ich ta'lim",
    category: "Attestatsiya",
    rating: 4.8,
    participants: 23440,
    duration: 120,
    questions: 50,
    isFree: true,
  },
  {
    id: "pop2",
    title: "Ona tili va adabiyot (o'zbek sinflar uchun)",
    category: "Attestatsiya",
    rating: 4.8,
    participants: 15161,
    duration: 90,
    questions: 50,
    isFree: true,
  },
  {
    id: "pop3",
    title: "Maktabgacha ta'lim muassasalari tarbiyachisi",
    category: "Attestatsiya",
    rating: 4.7,
    participants: 14836,
    duration: 90,
    questions: 50,
    isFree: true,
  },
  {
    id: "pop4",
    title: "Ingliz tili",
    category: "Attestatsiya",
    rating: 4.7,
    participants: 12774,
    duration: 90,
    questions: 50,
    isFree: true,
  },
  {
    id: "pop5",
    title: "Rus tili (milliy maktablarda)",
    category: "Attestatsiya",
    rating: 4.7,
    participants: 11556,
    duration: 90,
    questions: 50,
    isFree: true,
  },
  {
    id: "pop6",
    title: "Boshlang'ich ta'lim",
    category: "Kasbiy sertifikat",
    rating: 4.8,
    participants: 6104,
    duration: 120,
    questions: 50,
    isFree: true,
  },
]

const questionsData: Record<number, Array<any>> = {
  1: [
    {
      id: 1,
      question: "JavaScript qaysi sonda joylashgan?",
      options: ["HTML", "Browser", "Node.js", "Hammasi"],
      correct: 3,
    },
    {
      id: 2,
      question: "var, let, const orasidagi farq nima?",
      options: ["Scope farqi", "Hoisting farqi", "Reassignment farqi", "Hammasi to'g'ri"],
      correct: 3,
    },
    {
      id: 3,
      question: "Promise nima uchun foydali?",
      options: ["Async kod yozish", "Error handling", "Callback hell oldini olish", "Hammasi"],
      correct: 3,
    },
  ],
  2: [
    {
      id: 1,
      question: "useState hook qanday ishlaydi?",
      options: ["State o'zgaruvchisini belgilaydi", "State updating funksiyasini qaytaradi", "Ikkalasi", "Hechbiri"],
      correct: 2,
    },
  ],
}

export function TestPage({ user }: TestPageProps) {
  const [activeTest, setActiveTest] = useState<number | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResult, setShowResult] = useState(false)
  const [showPopularTests, setShowPopularTests] = useState(false)

  const test = activeTest ? testsData.find((t) => t.id === activeTest) : null
  const questions = activeTest ? questionsData[activeTest] || [] : []

  if (activeTest && questions.length > 0) {
    const question = questions[currentQuestion]

    if (showResult) {
      const correct = Object.entries(answers).filter(
        ([key, val]) => questions[Number.parseInt(key)]?.correct === val,
      ).length

      return (
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="bg-card border border-border rounded-xl p-8 text-center animate-in fade-in duration-500">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Test Yakunlandi!</h2>
            <p className="text-muted-foreground mb-8">{test?.title}</p>

            <div className="bg-secondary rounded-lg p-8 mb-8">
              <div className="text-5xl font-bold text-primary mb-2">
                {Math.round((correct / questions.length) * 100)}%
              </div>
              <p className="text-muted-foreground">
                {correct} / {questions.length} to\'g\'ri
              </p>
            </div>

            <button
              onClick={() => {
                setActiveTest(null)
                setCurrentQuestion(0)
                setAnswers({})
                setShowResult(false)
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-medium transition-all duration-300 smooth-scale"
            >
              Ortga Qaytish
            </button>
          </div>
        </div>
      )
    }

    return (
      <div className="max-w-2xl mx-auto px-4 py-8 animate-in fade-in duration-500">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-foreground">{test?.title}</h2>
            <span className="text-sm text-muted-foreground">
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-card border border-border rounded-xl p-8 mb-8">
          <h3 className="text-xl font-semibold mb-6">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((option: string, idx: number) => (
              <button
                key={idx}
                onClick={() => {
                  setAnswers({ ...answers, [currentQuestion]: idx + 1 })
                }}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                  answers[currentQuestion] === idx + 1
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  {answers[currentQuestion] === idx + 1 ? (
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="flex-1 py-3 border border-border rounded-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ← Oldingi
          </button>
          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={() => setShowResult(true)}
              className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors smooth-scale"
            >
              Yakunlash
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
              className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors smooth-scale"
            >
              Keyingi →
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-3xl font-bold mb-8 animate-in fade-in duration-500">Mavjud Testlar</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {testsData.map((test, index) => (
          <div
            key={test.id}
            className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 smooth-scale animate-in fade-in slide-in-from-bottom"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">{test.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{test.description}</p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  test.level === "Boshlang'ich"
                    ? "bg-green-500/20 text-green-400"
                    : test.level === "O'rta"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-red-500/20 text-red-400"
                }`}
              >
                {test.level}
              </span>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">{test.questions} savol</span>
              <span className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">{test.time} min</span>
            </div>

            <button
              onClick={() => setActiveTest(test.id)}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2"
            >
              Testni Ishla
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 pt-12 border-t border-border">
        <div className="flex items-center gap-3 mb-8">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h2 className="text-3xl font-bold">Eng ommabop testlar</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularTestsData.map((test, index) => (
            <div
              key={test.id}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 smooth-scale animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${(index + testsData.length) * 100}ms` }}
            >
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold flex-1">{test.title}</h3>
                  {test.isFree && (
                    <span className="ml-2 text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 whitespace-nowrap">
                      Bepul
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mb-3">{test.category}</p>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Reyting:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">{test.rating}</span>
                    <span className="text-yellow-400">★</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Ishtirokchi:</span>
                  <span className="font-semibold">{test.participants.toLocaleString("uz-UZ")}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Vaqt:</span>
                  <span className="font-semibold">{test.duration} min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Savollar:</span>
                  <span className="font-semibold">{test.questions}</span>
                </div>
              </div>

              <button className="w-full bg-primary/20 hover:bg-primary/30 text-primary py-2 rounded-lg font-medium transition-all duration-300 border border-primary/30">
                Testni Ko'rish
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="text-primary hover:text-primary/80 font-medium flex items-center justify-center gap-2 mx-auto transition-colors">
            Yana ko'rsatish
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
