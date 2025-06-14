"use client"

import { motion } from "framer-motion"
import { Calculator, BookOpen, Atom, TrendingUp, Code, Palette, Languages, GraduationCap } from "lucide-react"

const subjects = [
  {
    icon: <Calculator className="h-8 w-8" />,
    title: "Math",
    examples: "Algebra, Geometry, Calculus",
  },
  {
    icon: <BookOpen className="h-8 w-8" />,
    title: "English",
    examples: "Grammar, Writing, IELTS",
  },
  {
    icon: <Atom className="h-8 w-8" />,
    title: "Science",
    examples: "Physics, Chemistry, Biology",
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: "Accounting & Economics",
    examples: "Finance, Micro/Macro Economics",
  },
  {
    icon: <Code className="h-8 w-8" />,
    title: "Programming",
    examples: "Python, JavaScript, Web Development",
  },
  {
    icon: <Palette className="h-8 w-8" />,
    title: "Creative",
    examples: "Drawing, Music, Dance",
  },
  {
    icon: <Languages className="h-8 w-8" />,
    title: "Language Learning",
    examples: "Nepali, Hindi, Japanese, French",
  },
  {
    icon: <GraduationCap className="h-8 w-8" />,
    title: "Test Prep",
    examples: "SAT, GRE, GMAT, LSAT",
  },
]

export function SubjectsGrid() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section id="subjects" className="py-16 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Subjects You Can Learn</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Explore a wide range of subjects taught by expert tutors
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {subjects.map((subject, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-slate-700 rounded-xl shadow-md border border-slate-200 dark:border-slate-600 overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all group"
            >
              <div className="p-6">
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">{subject.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">{subject.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">{subject.examples}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
