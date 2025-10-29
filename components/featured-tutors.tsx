"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, MapPin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "../lib/api";
interface Tutor {
  id?: number;
  first_name: string;
  last_name: string;
  photo?: string;
  subjects?: string;
  rating?: number;
  location?: string;
  email?: string;
}

export function FeaturedTutors() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [loading, setLoading] = useState(true);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // ✅ Fetch tutors dynamically from Laravel API
  useEffect(() => {
    const fetchTutors = async () => {
      try {
        const response = await apiClient.fetchTutors();
        console.log("Tutors API response:", response);

        if (response.success && response.data) {
          // ✅ Laravel pagination response fix:
          const apiTutors = Array.isArray(response.data)
            ? response.data
            : response.data.data; // when using paginate()

          if (Array.isArray(apiTutors)) {
            setTutors(apiTutors);
          } else {
            console.warn("Unexpected tutor data format:", response.data);
            setTutors([]);
          }
        } else {
          console.error("API returned error:", response.message);
          setTutors([]);
        }
      } catch (error) {
        console.error("Failed to load tutors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTutors();
  }, []);

  if (loading) {
    return (
      <section className="py-16 text-center">
        <p className="text-slate-600 dark:text-slate-300">
          Loading featured tutors...
        </p>
      </section>
    );
  }

  if (!tutors.length) {
    return (
      <section className="py-16 text-center">
        <p className="text-slate-600 dark:text-slate-300">
          No tutors available at the moment.
        </p>
      </section>
    );
  }

  return (
    <section
      id="tutors"
      className="py-16 bg-gradient-to-br from-blue-50/50 to-slate-50 dark:from-slate-800 dark:to-slate-900"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Featured Tutors
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Learn from our top-rated professional educators
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {tutors.map((tutor, index) => (
            <motion.div
              key={tutor.id || index}
              variants={item}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-slate-700 rounded-xl shadow-lg border border-slate-200 dark:border-slate-600 overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all"
            >
              <div className="p-6 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-3 border-primary shadow-md">
                  <img
                    src={tutor.photo || "/placeholder.svg"}
                    alt={tutor.first_name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-center text-slate-900 dark:text-white">
                  {tutor.first_name}
                  {tutor.last_name}
                </h3>
                <p className="text-primary text-sm mt-1 text-center font-medium">
                  {tutor.subjects}
                </p>
                <div className="flex items-center mt-2">
                  <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                  <span className="ml-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {tutor.rating ?? "N/A"}
                  </span>
                </div>
                <div className="flex items-center mt-2 text-slate-600 dark:text-slate-400 text-sm">
                  <Mail className="h-4 w-4 mr-1" />
                  <span>{tutor.email || "Location not provided"}</span>
                </div>
                <Button className="mt-4 w-full bg-primary hover:bg-primary-dark text-white shadow-md">
                  View Profile
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-white"
          >
            View All Tutors
          </Button>
        </div>
      </div>
    </section>
  );
}
