"use client"

import { useState } from "react"
import { Search, MapPin, Book, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function SearchBar() {
  const [classMode, setClassMode] = useState<"online" | "in-person">("online")

  return (
    <section className="py-8 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-4 md:p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Subject */}
            <div className="md:col-span-4 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Book className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Subject (e.g. Math, English)"
                className="pl-10 w-full h-12 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Location */}
            <div className="md:col-span-3 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="City or 'Online'"
                className="pl-10 w-full h-12 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Class Mode Toggle */}
            <div className="md:col-span-3">
              <div className="flex h-12 rounded-lg border border-slate-300 dark:border-slate-600 overflow-hidden">
                <button
                  onClick={() => setClassMode("online")}
                  className={`flex-1 flex items-center justify-center gap-2 transition-colors ${
                    classMode === "online"
                      ? "bg-primary text-white"
                      : "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  <Globe className="h-4 w-4" />
                  <span>Online</span>
                </button>
                <button
                  onClick={() => setClassMode("in-person")}
                  className={`flex-1 flex items-center justify-center gap-2 transition-colors ${
                    classMode === "in-person"
                      ? "bg-primary text-white"
                      : "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  <MapPin className="h-4 w-4" />
                  <span>In-Person</span>
                </button>
              </div>
            </div>

            {/* Search Button */}
            <div className="md:col-span-2">
              <Button className="w-full h-12 bg-primary hover:bg-primary-dark shadow-md">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>

            {/* Additional Filters */}
            <div className="md:col-span-12 flex flex-wrap gap-2 mt-2">
              <select className="px-3 py-1 text-sm rounded-full dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="">Grade Level</option>
                <option value="elementary">Elementary</option>
                <option value="middle">Middle School</option>
                <option value="high">High School</option>
                <option value="college">College</option>
              </select>
              <select className="px-3 py-1 text-sm rounded-full dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="">Language</option>
                <option value="english">English</option>
                <option value="nepali">Nepali</option>
                <option value="hindi">Hindi</option>
                <option value="japanese">Japanese</option>
              </select>
              <select className="px-3 py-1 text-sm rounded-full dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="">Availability</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="evenings">Evenings</option>
                <option value="mornings">Mornings</option>
              </select>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
