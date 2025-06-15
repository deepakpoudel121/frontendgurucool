"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { SignedOut, SignedIn, SignInButton } from "@clerk/nextjs"
import { Loader2 } from "lucide-react"
import { useState } from "react"

export function CtaSection() {
  const [isDashboardLoading, setIsDashboardLoading] = useState(false)
  const [isSignInLoading, setIsSignInLoading] = useState(false)

  const handleDashboard = () => {
    setIsDashboardLoading(true)
    // Simulate navigation to dashboard
    setTimeout(() => {
      setIsDashboardLoading(false)
      // Add your navigation logic here
      // router.push('/dashboard') or similar
    }, 1500)
  }

  const handleSignInClick = () => {
    setIsSignInLoading(true)
    // Don't reset this - let Clerk handle the redirect
  }

  return (
    <section
      id="become-tutor"
      className="py-16 bg-gradient-to-r from-primary via-primary-light to-primary text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/5"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Learning Journey Today</h2>
            <p className="text-xl mb-8 opacity-90">
              Whether you're looking to learn something new or share your expertise with others, we've got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Find a Tutor Button - Different behavior based on auth status */}
              <SignedOut>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    scale: [1, 1.02, 1],
                    boxShadow: [
                      "0 0 0 rgba(255,255,255,0)",
                      "0 0 20px rgba(255,255,255,0.3)",
                      "0 0 0 rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                >
                  <SignInButton>
                    <Button 
                      size="lg" 
                      className="bg-white text-primary hover:bg-slate-100 shadow-lg font-semibold"
                      onClick={handleSignInClick}
                      disabled={isSignInLoading}
                    >
                      {isSignInLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        'Find a Tutor'
                      )}
                    </Button>
                  </SignInButton>
                </motion.div>
              </SignedOut>

              <SignedIn>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    scale: [1, 1.02, 1],
                    boxShadow: [
                      "0 0 0 rgba(255,255,255,0)",
                      "0 0 20px rgba(255,255,255,0.3)",
                      "0 0 0 rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                >
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-slate-100 shadow-lg font-semibold"
                    onClick={handleDashboard}
                    disabled={isDashboardLoading}
                  >
                    {isDashboardLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Loading...
                      </>
                    ) : (
                      'Go to Dashboard'
                    )}
                  </Button>
                </motion.div>
              </SignedIn>

              {/* Become a Tutor Button - Different behavior based on auth status */}
              <SignedOut>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    scale: [1, 1.02, 1],
                    boxShadow: [
                      "0 0 0 rgba(255,255,255,0)",
                      "0 0 15px rgba(255,255,255,0.2)",
                      "0 0 0 rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                    delay: 0.5,
                  }}
                >
                  <SignInButton>
                    <Button
                      size="lg"
                      className="bg-white/20 hover:bg-white/30 text-white border-2 border-white/50 backdrop-blur-sm"
                      onClick={handleSignInClick}
                      disabled={isSignInLoading}
                    >
                      {isSignInLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        'Become a Tutor'
                      )}
                    </Button>
                  </SignInButton>
                </motion.div>
              </SignedOut>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}