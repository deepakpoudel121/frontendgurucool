"use client"

import { motion } from "framer-motion"
import { CheckCircle, Calendar, CreditCard, Globe, Star, MessageSquare } from "lucide-react"

const benefits = [
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: "Verified & Vetted Tutors",
    description: "All tutors undergo thorough background checks and credential verification.",
  },
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: "Flexible Scheduling",
    description: "Book sessions that fit your schedule, with options for recurring lessons.",
  },
  {
    icon: <CreditCard className="h-8 w-8 text-primary" />,
    title: "Secure Payments",
    description: "Pay safely through our platform with multiple payment options.",
  },
  {
    icon: <Globe className="h-8 w-8 text-primary" />,
    title: "Online + Local Classes",
    description: "Choose between virtual lessons or in-person sessions based on your preference.",
  },
  {
    icon: <Star className="h-8 w-8 text-primary" />,
    title: "Honest Reviews",
    description: "Read authentic feedback from students who've taken lessons.",
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: "Multilingual Support",
    description: "Get assistance in Nepali, English, and other local languages for better communication.",
  },
]

export function WhyChooseUs() {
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
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Why Choose Us</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            We provide the best learning experience for our students
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 hover:shadow-lg transition-all border border-slate-200 dark:border-slate-700 hover:border-primary/50 group"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-white dark:bg-slate-700 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                  {benefit.icon}
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{benefit.title}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{benefit.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
