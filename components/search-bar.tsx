"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, MapPin, Book, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"

interface Teacher {
  _id: string;
  name: string;
  email: string;
  subjects: string[];
  location: string;
  isOnline: boolean;
  isInPerson: boolean;
  gradeLevel: string[];
  languages: string[];
  availability: string[];
  hourlyRate: number;
  rating: number;
  totalReviews: number;
  bio: string;
  experience: number;
  profileImage?: string;
  verified: boolean;
}

interface SearchBarProps {
  onSearchResults?: (teachers: Teacher[]) => void;
  isOnResultsPage?: boolean; // New prop to determine if we're on results page
}

export function SearchBar({ onSearchResults, isOnResultsPage = false }: SearchBarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [classMode, setClassMode] = useState<"online" | "in-person">("online")
  const [searchFormParams, setSearchFormParams] = useState({
    subject: "",
    location: "",
    gradeLevel: "",
    language: "",
    availability: ""
  })
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Initialize form with URL parameters if on results page
  useEffect(() => {
    if (isOnResultsPage && searchParams) {
      setSearchFormParams({
        subject: searchParams.get("subject") || "",
        location: searchParams.get("location") || "",
        gradeLevel: searchParams.get("gradeLevel") || "",
        language: searchParams.get("language") || "",
        availability: searchParams.get("availability") || ""
      })
      setClassMode((searchParams.get("classMode") as "online" | "in-person") || "online")
      
      // Trigger search automatically if we have parameters
      if (searchParams.get("subject") || searchParams.get("location")) {
        setIsSearching(true)
      }
    }
  }, [isOnResultsPage, searchParams])

  // Query that triggers when search parameters change (only on results page)
  const searchResults = useQuery(
    (api as any).teachers.searchTeachers,
    (isSearching && isOnResultsPage) ? {
      ...searchFormParams,
      classMode,
      subject: searchFormParams.subject || undefined,
      location: searchFormParams.location || undefined,
      gradeLevel: searchFormParams.gradeLevel || undefined,
      language: searchFormParams.language || undefined,
      availability: searchFormParams.availability || undefined
    } : "skip"
  )

  useEffect(() => {
    if (searchResults && onSearchResults && isOnResultsPage) {
      onSearchResults(searchResults)
    }
  }, [searchResults, onSearchResults, isOnResultsPage])

  const handleSearch = () => {
    setError(null)
    if (!searchFormParams.subject && !searchFormParams.location) {
      setError("Please enter at least a subject or location")
      return
    }

    // Create URL search parameters
    const urlParams = new URLSearchParams()
    if (searchFormParams.subject) urlParams.set("subject", searchFormParams.subject)
    if (searchFormParams.location) urlParams.set("location", searchFormParams.location)
    if (searchFormParams.gradeLevel) urlParams.set("gradeLevel", searchFormParams.gradeLevel)
    if (searchFormParams.language) urlParams.set("language", searchFormParams.language)
    if (searchFormParams.availability) urlParams.set("availability", searchFormParams.availability)
    urlParams.set("classMode", classMode)

    if (isOnResultsPage) {
      // If we're already on results page, just update the URL and trigger search
      router.push(`/results?${urlParams.toString()}`)
      setIsSearching(true)
    } else {
      // Navigate to results page with search parameters
      router.push(`/results?${urlParams.toString()}`)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setSearchFormParams(prev => ({
      ...prev,
      [field]: value
    }))
    // Reset search state when filters change
    if (isOnResultsPage) {
      setIsSearching(false)
    }
  }

  return (
    <section className="py-8 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-4 md:p-6"
        >
          {/* Mobile and Desktop Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-4">
            {/* Subject - Full width on mobile, 5/12 on tablet, 4/12 on desktop */}
            <div className="md:col-span-5 lg:col-span-4 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Book className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Subject (e.g. Math, English)"
                value={searchFormParams.subject}
                onChange={(e) => handleInputChange("subject", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
                className="pl-10 w-full h-12 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Location - Full width on mobile, 4/12 on tablet, 3/12 on desktop */}
            <div className="md:col-span-4 lg:col-span-3 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="City or 'Online'"
                value={searchFormParams.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
                className="pl-10 w-full h-12 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Class Mode Toggle - Hidden on tablet (md), visible on mobile and desktop */}
            <div className="md:hidden lg:block lg:col-span-3">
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

            {/* Search Button - Full width on mobile, 3/12 on tablet, 2/12 on desktop */}
            <div className="md:col-span-3 lg:col-span-2">
              <Button 
                onClick={handleSearch}
                disabled={searchResults === undefined && isSearching}
                className="w-full h-12 bg-primary hover:bg-primary-dark shadow-md disabled:opacity-50"
              >
                <Search className="h-5 w-5 mr-2" />
                {searchResults === undefined && isSearching ? "Loading..." : "Search"}
              </Button>
            </div>

            {/* Additional Filters Row */}
            <div className="md:col-span-12 lg:col-span-12 flex flex-wrap gap-2 mt-2">
              {/* Class Mode Selector for Tablet - Only visible on tablet */}
              <select 
                value={classMode}
                onChange={(e) => setClassMode(e.target.value as "online" | "in-person")}
                className="hidden md:block lg:hidden px-3 py-1 text-sm rounded-full dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="online">Online Classes</option>
                <option value="in-person">In-Person Classes</option>
              </select>
              
              <select 
                value={searchFormParams.gradeLevel}
                onChange={(e) => handleInputChange("gradeLevel", e.target.value)}
                className="px-3 py-1 text-sm rounded-full dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">Grade Level</option>
                <option value="elementary">Elementary</option>
                <option value="middle">Middle School</option>
                <option value="high">High School</option>
                <option value="college">College</option>
              </select>
              <select 
                value={searchFormParams.language}
                onChange={(e) => handleInputChange("language", e.target.value)}
                className="px-3 py-1 text-sm rounded-full dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">Language</option>
                <option value="english">English</option>
                <option value="nepali">Nepali</option>
                <option value="hindi">Hindi</option>
                <option value="japanese">Japanese</option>
                <option value="spanish">Spanish</option>
              </select>
              <select 
                value={searchFormParams.availability}
                onChange={(e) => handleInputChange("availability", e.target.value)}
                className="px-3 py-1 text-sm rounded-full dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">Availability</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends</option>
                <option value="evenings">Evenings</option>
                <option value="mornings">Mornings</option>
              </select>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sm text-red-500"
            >
              {error}
            </motion.div>
          )}

          {/* Search Results Summary */}
        </motion.div>
      </div>
    </section>
  )
}