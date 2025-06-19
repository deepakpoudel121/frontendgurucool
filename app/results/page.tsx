"use client"

import { useState, Suspense, useEffect } from "react"
import { useRouter } from "next/navigation"
import { SearchBar } from "@/components/search-bar"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { Footer } from "@/components/footer"
import { Loader2, MapPin, Clock, Users, Filter, X, ChevronDown, Calendar, ChevronLeft, ChevronRight, Star, CheckCircle, Globe, User } from "lucide-react"
import { useUser } from "@clerk/nextjs"
import { SignedIn, SignedOut } from "@clerk/nextjs"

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

interface FilterState {
  subjects: string[];
  gradeLevel: string[];
  location: string;
  teachingMode: 'all' | 'online' | 'in-person';
  priceRange: [number, number];
  languages: string[];
}

const StarRating = ({ rating, totalReviews }: { rating: number; totalReviews: number }) => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating 
                ? 'fill-amber-400 text-amber-400' 
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
        {rating.toFixed(1)} ({totalReviews})
      </span>
    </div>
  )
}

const TeacherCard = ({ teacher }: { teacher: Teacher }) => {
  const router = useRouter()
  const [isBooking, setIsBooking] = useState(false)

  const handleBookClass = async () => {
    // Navigate to teacher detail page instead of direct booking
    router.push(`/teacher/${teacher._id}`)
  }

  const handleViewProfile = () => {
    router.push(`/teacher/${teacher._id}`)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 overflow-hidden group hover:-translate-y-1">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
              {teacher.profileImage ? (
                <img
                  src={teacher.profileImage}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-8 h-8 text-gray-400 dark:text-gray-500" />
              )}
            </div>
            {teacher.verified && (
              <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 
              className="text-lg font-semibold text-gray-900 dark:text-white truncate cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              onClick={handleViewProfile}
            >
              {teacher.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              {teacher.subjects.slice(0, 2).join(", ")}
              {teacher.subjects.length > 2 && ` +${teacher.subjects.length - 2} more`}
            </p>
            <div className="mt-2">
              <StarRating rating={teacher.rating} totalReviews={teacher.totalReviews} />
            </div>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="px-6 pb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {teacher.bio}
        </p>
      </div>

      {/* Details */}
      <div className="px-6 pb-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <MapPin className="w-4 h-4 text-gray-500" />
          <span>{teacher.location}</span>
          <div className="flex gap-1 ml-auto">
            {teacher.isOnline && (
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                <Globe className="w-3 h-3" />
                Online
              </span>
            )}
            {teacher.isInPerson && (
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                <Users className="w-3 h-3" />
                In-Person
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Users className="w-4 h-4 text-gray-500" />
          <span>Grades: {teacher.gradeLevel.join(", ")}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Clock className="w-4 h-4 text-gray-500" />
          <span>{teacher.experience} years experience</span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 flex items-center justify-between border-t border-gray-100 dark:border-gray-600">
        <div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            Rs. {teacher.hourlyRate}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">/hour</span>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleViewProfile}
            className="px-3 py-2 text-sm rounded-lg font-medium border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            View Profile
          </button>
          
          <button
            onClick={handleBookClass}
            className="px-4 py-2 rounded-lg font-medium transition-all duration-300 transform bg-primary dark:bg-white text-white dark:text-gray-900 hover:bg-primary-dark dark:hover:bg-gray-100 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Book Class
          </button>
        </div>
      </div>
    </div>
  )
}

const FilterPanel = ({ 
  filters, 
  onFiltersChange, 
  isOpen, 
  onToggle,
  availableLocations 
}: { 
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  isOpen: boolean;
  onToggle: () => void;
  availableLocations: string[];
}) => {
  // Nepal-focused subjects
  const subjects = ["Math", "Science", "English", "Computer Science"]
  
  // Nepal education system grade levels
  const gradeLevels = ["Primary","Secondary", "Higher Secondary", "Bachelor", "Masters"]
  
  // Languages commonly spoken in Nepal
  const languages = ["Nepali", "English", "Hindi"]

  return (
    <>
      {/* Mobile filter toggle */}
      <div className="lg:hidden mb-6">
        <button
          onClick={onToggle}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
        >
          <Filter className="w-4 h-4" />
          Filters
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Filter panel */}
      <div className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 sticky top-4 ${
        isOpen ? 'block' : 'hidden lg:block'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Filters</h3>
          <button
            onClick={onToggle}
            className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Location Filter */}
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Location</h4>
            <select
              value={filters.location}
              onChange={(e) => onFiltersChange({ ...filters, location: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-gray-500 focus:border-transparent"
            >
              <option value="">All Locations</option>
              {availableLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          {/* Subjects */}
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Subjects</h4>
            <div className="grid grid-cols-1 gap-2">
              {subjects.map((subject) => (
                <label key={subject} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.subjects.includes(subject)}
                    onChange={(e) => {
                      const newSubjects = e.target.checked
                        ? [...filters.subjects, subject]
                        : filters.subjects.filter(s => s !== subject)
                      onFiltersChange({ ...filters, subjects: newSubjects })
                    }}
                    className="rounded border-gray-300 dark:border-gray-600 text-gray-900 focus:ring-gray-500 dark:bg-gray-700"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{subject}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Grade Level */}
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Grade Level</h4>
            <div className="space-y-2">
              {gradeLevels.map((grade) => (
                <label key={grade} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.gradeLevel.includes(grade)}
                    onChange={(e) => {
                      const newGrades = e.target.checked
                        ? [...filters.gradeLevel, grade]
                        : filters.gradeLevel.filter(g => g !== grade)
                      onFiltersChange({ ...filters, gradeLevel: newGrades })
                    }}
                    className="rounded border-gray-300 dark:border-gray-600 text-gray-900 focus:ring-gray-500 dark:bg-gray-700"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{grade}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Teaching Mode */}
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Teaching Mode</h4>
            <div className="space-y-2">
              {[
                { value: 'all', label: 'All' },
                { value: 'online', label: 'Online Only' },
                { value: 'in-person', label: 'In-Person Only' }
              ].map((mode) => (
                <label key={mode.value} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="teachingMode"
                    value={mode.value}
                    checked={filters.teachingMode === mode.value}
                    onChange={(e) => onFiltersChange({ 
                      ...filters, 
                      teachingMode: e.target.value as 'all' | 'online' | 'in-person'
                    })}
                    className="border-gray-300 dark:border-gray-600 text-gray-900 focus:ring-gray-500 dark:bg-gray-700"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{mode.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range in Rupees */}
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Hourly Rate (NPR)</h4>
            <div className="space-y-2">
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={filters.priceRange[1]}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  priceRange: [filters.priceRange[0], parseInt(e.target.value)]
                })}
                className="w-full accent-gray-900 dark:accent-gray-100"
              />
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>Rs. {filters.priceRange[0]}</span>
                <span>Rs. {filters.priceRange[1]}</span>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Languages</h4>
            <div className="space-y-2">
              {languages.map((language) => (
                <label key={language} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.languages.includes(language)}
                    onChange={(e) => {
                      const newLanguages = e.target.checked
                        ? [...filters.languages, language]
                        : filters.languages.filter(l => l !== language)
                      onFiltersChange({ ...filters, languages: newLanguages })
                    }}
                    className="rounded border-gray-300 dark:border-gray-600 text-gray-900 focus:ring-gray-500 dark:bg-gray-700"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{language}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={() => onFiltersChange({
              subjects: [],
              gradeLevel: [],
              location: '',
              teachingMode: 'all',
              priceRange: [500, 5000],
              languages: []
            })}
            className="w-full px-4 py-2 text-sm text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </>
  )
}

function ResultsPageContent() {
  const router = useRouter()
  const { isSignedIn, isLoaded } = useUser()
  const [searchResults, setSearchResults] = useState<Teacher[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState<FilterState>({
    subjects: [],
    gradeLevel: [],
    location: '',
    teachingMode: 'all',
    priceRange: [500, 5000],
    languages: []
  })

  const ITEMS_PER_PAGE = 9

  useEffect(() => {
    if (!isLoaded) return

    if (!isSignedIn) {
      // Get the current URL including search parameters
      const currentUrl = window.location.pathname + window.location.search
      // Redirect to sign-in with the current URL as the redirect parameter
      router.push(`/sign-in?redirect_url=${encodeURIComponent(currentUrl)}`)
    }
  }, [isSignedIn, isLoaded, router])

  // Don't render anything while checking auth
  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    )
  }

  // Don't render anything if not signed in (redirect will happen)
  if (!isSignedIn) {
    return null
  }

  const handleSearchResults = (teachers: Teacher[]) => {
    try {
      setIsLoading(true)
      setSearchResults(teachers)
      // Update filters.location with the location from URL search params
      const searchParams = new URLSearchParams(window.location.search)
      const locationParam = searchParams.get('location')
      if (locationParam && locationParam !== filters.location) {
        setFilters(prev => ({ ...prev, location: locationParam }))
      }
      setError(null)
      setCurrentPage(1) // Reset to first page on new search
    } catch (err) {
      setError("Failed to load search results. Please try again.")
      setSearchResults([])
    } finally {
      setIsLoading(false)
    }
  }

  // Get unique locations from search results for the filter dropdown
  const availableLocations = [...new Set(searchResults.map(teacher => teacher.location))].sort()

  // Filter teachers based on current filters
  const filteredTeachers = searchResults.filter(teacher => {
    // Location filter - use case-insensitive partial matching to be consistent with backend
    if (filters.location && !teacher.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false
    }
    
    if (filters.subjects.length > 0 && !filters.subjects.some(subject => teacher.subjects.includes(subject))) {
      return false
    }
    if (filters.gradeLevel.length > 0 && !filters.gradeLevel.some(grade => teacher.gradeLevel.includes(grade))) {
      return false
    }
    if (filters.teachingMode === 'online' && !teacher.isOnline) {
      return false
    }
    if (filters.teachingMode === 'in-person' && !teacher.isInPerson) {
      return false
    }
    if (teacher.hourlyRate < filters.priceRange[0] || teacher.hourlyRate > filters.priceRange[1]) {
      return false
    }
    if (filters.languages.length > 0 && !filters.languages.some(lang => teacher.languages.includes(lang))) {
      return false
    }
    return true
  })

  // Simple pagination calculations
  const totalPages = Math.ceil(filteredTeachers.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedTeachers = filteredTeachers.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  // Reset to page 1 when filters change
  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  // Simple page change handler
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Simple Pagination component
  const Pagination = ({ currentPage, totalPages, onPageChange }: { 
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  }) => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex items-center justify-center gap-2 mt-8">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-2 rounded-lg transition-colors min-w-[40px] ${
                currentPage === page
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium'
                  : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="flex justify-center pt-4"><Link href="/"><Logo/></Link></div>

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between py-4 gap-4">
            {/* Logo - Hidden on mobile and tablet, visible on lg and up */}
            {/* Search Bar - Full width on mobile and tablet, adjusted on desktop */}
            <div className="w-full lg:w-[calc(100%-7rem)]">
              <SearchBar 
                onSearchResults={handleSearchResults} 
                isOnResultsPage={true}
              />
            </div>
            
            {/* Theme Toggle */}
            <div className="flex-shrink-0">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-4 sm:py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              isOpen={filtersOpen}
              onToggle={() => setFiltersOpen(!filtersOpen)}
              availableLocations={availableLocations}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results header */}
            {!isLoading && !error && searchResults.length > 0 && (
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  {filteredTeachers.length} Teacher{filteredTeachers.length !== 1 ? 's' : ''} Found
                </h2>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
                  Showing {Math.min(startIndex + 1, filteredTeachers.length)}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredTeachers.length)} of {filteredTeachers.length} results
                  {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
                </p>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-center items-center py-8 sm:py-12">
                <Loader2 className="h-6 w-6 sm:h-8 sm:w-8 animate-spin text-gray-600" />
              </div>
            )}

            {error && (
              <div className="text-center py-8 sm:py-12 text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            {!isLoading && !error && paginatedTeachers.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {paginatedTeachers.map((teacher) => (
                    <TeacherCard key={teacher._id} teacher={teacher} />
                  ))}
                </div>
                
                {/* Only show pagination if there are multiple pages */}
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}

            {!isLoading && !error && searchResults.length > 0 && filteredTeachers.length === 0 && (
              <div className="text-center py-8 sm:py-12 text-gray-600 dark:text-gray-400">
                <Filter className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                <p className="text-base sm:text-lg font-medium mb-2">No teachers match your filters</p>
                <p className="text-sm">Try adjusting your filter criteria to see more results.</p>
              </div>
            )}

            {!isLoading && !error && searchResults.length === 0 && (
              <div className="text-center py-8 sm:py-12 text-gray-600 dark:text-gray-400">
                <Users className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                <p className="text-base sm:text-lg font-medium mb-2">No teachers found</p>
                <p className="text-sm">Try adjusting your search parameters or check back later for new teachers.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TeacherSearchPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    }>
      <ResultsPageContent />
      <Footer />
    </Suspense>
  )
}