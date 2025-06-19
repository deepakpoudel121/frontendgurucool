"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { useUser } from "@clerk/nextjs"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { Footer } from "@/components/footer"
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Users, 
  Globe, 
  Star, 
  CheckCircle, 
  User,
  Calendar,
  MessageCircle,
  Award,
  Languages,
  GraduationCap,
  Loader2,
  CreditCard,
  Banknote
} from "lucide-react"

interface BookingFormData {
  subject: string
  gradeLevel: string
  preferredMode: string
  paymentMethod: string
  preferredTime: string
  message: string
}

const StarRating = ({ rating, totalReviews }: { rating: number; totalReviews: number }) => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating 
                ? 'fill-amber-400 text-amber-400' 
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-gray-600 dark:text-gray-400 ml-1 font-medium">
        {rating.toFixed(1)} ({totalReviews} reviews)
      </span>
    </div>
  )
}

const BookingCard = ({ teacher, onBook }: { teacher: any; onBook: (data: BookingFormData) => void }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    subject: '',
    gradeLevel: '',
    preferredMode: teacher.isOnline ? 'online' : 'in-person',
    paymentMethod: 'esewa',
    preferredTime: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await onBook(formData)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 sticky top-4">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            Rs. {teacher.hourlyRate}<span className="text-sm text-gray-500 dark:text-gray-400">/hr</span>
          </span>
          
        </div>
        <StarRating rating={teacher.rating} totalReviews={teacher.totalReviews} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Subject
          </label>
          <select
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select a subject</option>
            {teacher.subjects.map((subject: string) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Grade Level
          </label>
          <select
            value={formData.gradeLevel}
            onChange={(e) => setFormData({ ...formData, gradeLevel: e.target.value })}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select grade level</option>
            {teacher.gradeLevel.map((grade: string) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Class Mode
          </label>
          <div className="space-y-2">
            {teacher.isOnline && (
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="preferredMode"
                  value="online"
                  checked={formData.preferredMode === 'online'}
                  onChange={(e) => setFormData({ ...formData, preferredMode: e.target.value })}
                  className="border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  Online
                </span>
              </label>
            )}
            {teacher.isInPerson && (
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="preferredMode"
                  value="in-person"
                  checked={formData.preferredMode === 'in-person'}
                  onChange={(e) => setFormData({ ...formData, preferredMode: e.target.value })}
                  className="border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  In-Person
                </span>
              </label>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Payment Method
          </label>
          <div className="space-y-2">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="esewa"
                checked={formData.paymentMethod === 'esewa'}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 flex items-center gap-1">
                <CreditCard className="w-4 h-4" />
                eSewa
              </span>
            </label>
            {formData.preferredMode === 'in-person' && (
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={formData.paymentMethod === 'cash'}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 flex items-center gap-1">
                  <Banknote className="w-4 h-4" />
                  Cash (In-Person)
                </span>
              </label>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Preferred Time
          </label>
          <input
            type="text"
            value={formData.preferredTime}
            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
            placeholder="e.g., Weekdays 6-8 PM"
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Message (Optional)
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={3}
            placeholder="Any specific requirements or questions..."
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
            isSubmitting
              ? 'bg-gray-400 text-white cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105 active:scale-95'
          } flex items-center justify-center gap-2`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Calendar className="w-5 h-5" />
              Book Class
            </>
          )}
        </button>
      </form>
    </div>
  )
}

const TestimonialCard = ({ review }: { review: any }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
        <User className="w-5 h-5 text-gray-500" />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h4 className="font-medium text-gray-900 dark:text-white">{review.studentName}</h4>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {new Date(review.date).toLocaleDateString()}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= review.rating 
                    ? 'fill-amber-400 text-amber-400' 
                    : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {review.subject}
          </span>
        </div>
      </div>
    </div>
    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
      {review.comment}
    </p>
  </div>
)

export default function TeacherDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user, isLoaded } = useUser()
  const teacherId = params.id as Id<"teachers">
  
  const teacher = useQuery(api.teachers.getTeacherById, { teacherId })
  const createBooking = useMutation(api.teachers.createBookingRequest)

  const [bookingSuccess, setBookingSuccess] = useState(false)

  useEffect(() => {
    if (!isLoaded) return
    
    if (!user) {
      router.push(`/sign-in?redirect_url=${encodeURIComponent(window.location.pathname)}`)
    }
  }, [user, isLoaded, router])

  const handleBooking = async (formData: BookingFormData) => {
    if (!user) return

    try {
      const result = await createBooking({
        teacherId,
        studentName: user.fullName || user.firstName || 'Student',
        studentEmail: user.emailAddresses[0]?.emailAddress || '',
        ...formData
      })

      if (result.success) {
        setBookingSuccess(true)
        // Could also show a success modal or redirect
      }
    } catch (error) {
      console.error('Booking failed:', error)
      // Handle error - show error message
    }
  }

  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  if (teacher === undefined) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    )
  }

  if (teacher === null) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Teacher Not Found
            </h1>
            <Link
              href="/results"
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              ← Back to Search Results
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (bookingSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Booking Request Submitted!
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Your booking request has been sent to {teacher.name}. They will contact you soon to confirm the details.
            </p>
            <div className="space-y-3">
              <Link
                href="/results"
                className="block w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Back to Search
              </Link>
              <button
                onClick={() => setBookingSuccess(false)}
                className="block w-full py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                View Teacher Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
              <Link href="/">
                <Logo />
              </Link>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Teacher Profile Header */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                    {teacher.profileImage ? (
                      <img
                        src={teacher.profileImage}
                        alt={teacher.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-12 h-12 text-gray-400 dark:text-gray-500" />
                    )}
                  </div>
                  {teacher.verified && (
                    <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                        {teacher.name}
                      </h1>
                      <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">
                        {teacher.subjects.join(", ")} Teacher
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {teacher.isOnline && (
                        <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                          <Globe className="w-4 h-4" />
                          Online
                        </span>
                      )}
                      {teacher.isInPerson && (
                        <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          In-Person
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <StarRating rating={teacher.rating} totalReviews={teacher.totalReviews} />
                  </div>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                About {teacher.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {teacher.bio}
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  Teaching Experience
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Experience</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {teacher.experience} years
                    </span>
                  </div>
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Subjects</span>
                    <div className="text-right">
                      {teacher.subjects.map((subject: string, index: number) => (
                        <div key={index} className="font-medium text-gray-900 dark:text-white">
                          {subject}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Grade Levels</span>
                    <div className="text-right">
                      {teacher.gradeLevel.map((grade: string, index: number) => (
                        <div key={index} className="font-medium text-gray-900 dark:text-white">
                          {grade}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Location & Availability
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Location</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {teacher.location}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Response Time</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      Usually within 2 hours
                    </span>
                  </div>
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Available</span>
                    <div className="text-right">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {teacher.isOnline && "Online Classes"}
                      </div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {teacher.isInPerson && "In-Person Classes"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Languages Section */}
            {teacher.languages && teacher.languages.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Languages className="w-5 h-5" />
                  Languages
                </h3>
                <div className="flex flex-wrap gap-2">
                  {teacher.languages.map((language: string, index: number) => (
                    <span
                      key={index}
                      className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonials Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Student Reviews
              </h3>
              <div className="space-y-4">
                {teacher.testimonials && teacher.testimonials.length > 0 ? (
                  teacher.testimonials.map((review: any, index: number) => (
                    <TestimonialCard key={index} review={review} />
                  ))
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                    No reviews yet. Be the first to review this teacher!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <BookingCard teacher={teacher} onBook={handleBooking} />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}