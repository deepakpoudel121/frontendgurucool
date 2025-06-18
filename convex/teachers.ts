// convex/teachers.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const searchTeachers = query({
  args: {
    subject: v.optional(v.string()),
    location: v.optional(v.string()),
    classMode: v.optional(v.string()),
    gradeLevel: v.optional(v.string()),
    language: v.optional(v.string()),
    availability: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const teachers = await ctx.db.query("teachers").collect();

    // Filter by subject
    if (args.subject && args.subject.trim() !== "") {
      return teachers.filter(teacher =>
        teacher.subjects.some(subject =>
          subject.toLowerCase().includes(args.subject!.toLowerCase())
        )
      );
    }

    // Filter by location
    if (args.location && args.location.trim() !== "") {
      const location = args.location.toLowerCase();
      if (location === "online") {
        return teachers.filter(teacher => teacher.isOnline);
      } else {
        return teachers.filter(teacher =>
          teacher.location.toLowerCase().includes(location)
        );
      }
    }

    // Filter by class mode
    if (args.classMode === "online") {
      return teachers.filter(teacher => teacher.isOnline);
    } else if (args.classMode === "in-person") {
      return teachers.filter(teacher => teacher.isInPerson);
    }

    // Filter by grade level
    if (args.gradeLevel && args.gradeLevel !== "") {
      return teachers.filter(teacher =>
        teacher.gradeLevel.some(grade =>
          grade.toLowerCase().includes(args.gradeLevel!.toLowerCase())
        )
      );
    }

    // Filter by language
    if (args.language && args.language !== "") {
      return teachers.filter(teacher =>
        teacher.languages.some(lang =>
          lang.toLowerCase().includes(args.language!.toLowerCase())
        )
      );
    }

    // Filter by availability
    if (args.availability && args.availability !== "") {
      return teachers.filter(teacher =>
        teacher.availability.some(avail =>
          avail.toLowerCase().includes(args.availability!.toLowerCase())
        )
      );
    }

    return teachers.sort((a, b) => b.rating - a.rating);
  },
});

export const getAllTeachers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("teachers").collect();
  },
});

// Function to seed dummy data (run once)
export const seedTeachers = mutation({
  args: {},
  handler: async (ctx) => {
   const dummyTeachers = [
  {
    name: "Sita Sharma",
    email: "sita.sharma@email.com",
    subjects: ["Mathematics", "Science"],
    location: "Kathmandu",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["middle", "high"],
    languages: ["nepali", "english"],
    availability: ["weekdays", "mornings"],
    hourlyRate: 1200,
    rating: 4.8,
    totalReviews: 89,
    bio: "Experienced science and math teacher from Kathmandu with 6 years of teaching experience.",
    experience: 6,
    verified: true,
  },
  {
    name: "Ramesh Thapa",
    email: "ramesh.thapa@email.com",
    subjects: ["Social Studies", "Nepali"],
    location: "Pokhara",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["elementary", "middle"],
    languages: ["nepali"],
    availability: ["weekends", "evenings"],
    hourlyRate: 800,
    rating: 4.6,
    totalReviews: 64,
    bio: "Teaches Nepali and social studies with a focus on interactive storytelling and cultural awareness.",
    experience: 8,
    verified: true,
  },
  {
    name: "Anita Bhandari",
    email: "anita.bhandari@email.com",
    subjects: ["English", "Grammar"],
    location: "Butwal",
    isOnline: true,
    isInPerson: false,
    gradeLevel: ["middle", "high"],
    languages: ["nepali", "english"],
    availability: ["weekdays", "evenings"],
    hourlyRate: 1000,
    rating: 4.7,
    totalReviews: 101,
    bio: "English teacher with a passion for building strong grammar and communication skills.",
    experience: 5,
    verified: true,
  },
  {
    name: "Binod Yadav",
    email: "binod.yadav@email.com",
    subjects: ["Mathematics", "Accountancy"],
    location: "Janakpur",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["high", "college"],
    languages: ["nepali", "maithili", "english"],
    availability: ["weekdays"],
    hourlyRate: 1500,
    rating: 4.9,
    totalReviews: 75,
    bio: "Chartered accountant and math teacher with 10+ years of tutoring experience in Janakpur.",
    experience: 10,
    verified: true,
  },
  {
    name: "Sujata Rai",
    email: "sujata.rai@email.com",
    subjects: ["Science", "Biology"],
    location: "Dharan",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["middle", "high"],
    languages: ["nepali", "english"],
    availability: ["weekdays", "mornings"],
    hourlyRate: 900,
    rating: 4.6,
    totalReviews: 55,
    bio: "Biology teacher with a background in medical studies, excellent at visual teaching methods.",
    experience: 4,
    verified: true,
  },
  {
    name: "Prakash Shrestha",
    email: "prakash.shrestha@email.com",
    subjects: ["Computer Science", "Programming"],
    location: "Bhaktapur",
    isOnline: true,
    isInPerson: false,
    gradeLevel: ["high", "college"],
    languages: ["nepali", "english"],
    availability: ["weekends", "evenings"],
    hourlyRate: 3000,
    rating: 4.9,
    totalReviews: 112,
    bio: "Full-stack developer offering tutoring in Python, HTML/CSS, and web development.",
    experience: 7,
    verified: true,
  },
  {
    name: "Maya Gurung",
    email: "maya.gurung@email.com",
    subjects: ["History", "Civics"],
    location: "Pokhara",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["middle", "high"],
    languages: ["nepali", "english"],
    availability: ["weekdays"],
    hourlyRate: 700,
    rating: 4.4,
    totalReviews: 33,
    bio: "Engaging history teacher with emphasis on Nepalese and South Asian history.",
    experience: 3,
    verified: true,
  },
  {
    name: "Rajan Karki",
    email: "rajan.karki@email.com",
    subjects: ["Physics", "Mathematics"],
    location: "Chitwan",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["high", "college"],
    languages: ["nepali", "english"],
    availability: ["weekdays", "evenings"],
    hourlyRate: 1800,
    rating: 4.8,
    totalReviews: 99,
    bio: "Physics tutor focused on concept clarity and exam preparation strategies.",
    experience: 9,
    verified: true,
  },
  {
    name: "Laxmi Tamang",
    email: "laxmi.tamang@email.com",
    subjects: ["Nepali", "Moral Education"],
    location: "Hetauda",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["elementary", "middle"],
    languages: ["nepali"],
    availability: ["weekdays", "mornings"],
    hourlyRate: 600,
    rating: 4.5,
    totalReviews: 48,
    bio: "Dedicated teacher with emphasis on language development and character education.",
    experience: 6,
    verified: true,
  },
  {
    name: "Niraj Acharya",
    email: "niraj.acharya@email.com",
    subjects: ["Economics", "Business Studies"],
    location: "Biratnagar",
    isOnline: true,
    isInPerson: false,
    gradeLevel: ["high", "college"],
    languages: ["nepali", "english"],
    availability: ["weekends"],
    hourlyRate: 2500,
    rating: 4.7,
    totalReviews: 60,
    bio: "MBA graduate teaching microeconomics and business case studies.",
    experience: 5,
    verified: true,
  },
  {
    name: "Kabita Joshi",
    email: "kabita.joshi@email.com",
    subjects: ["Chemistry", "Science"],
    location: "Dhangadhi",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["middle", "high"],
    languages: ["nepali", "english"],
    availability: ["weekdays", "evenings"],
    hourlyRate: 1300,
    rating: 4.8,
    totalReviews: 82,
    bio: "Chemistry teacher with a lab-based teaching approach. Great for SEE and +2 level.",
    experience: 8,
    verified: true,
  },
  {
    name: "Manoj Lama",
    email: "manoj.lama@email.com",
    subjects: ["Computer", "ICT"],
    location: "Lalitpur",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["middle", "high"],
    languages: ["nepali", "english"],
    availability: ["weekdays", "evenings"],
    hourlyRate: 2000,
    rating: 4.9,
    totalReviews: 90,
    bio: "Teaches computer basics to advanced tools like MS Office, Python, and internet safety.",
    experience: 6,
    verified: true,
  },
  {
    name: "Rekha KC",
    email: "rekha.kc@email.com",
    subjects: ["Health Education", "Life Skills"],
    location: "Nepalgunj",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["elementary", "middle"],
    languages: ["nepali"],
    availability: ["weekdays"],
    hourlyRate: 900,
    rating: 4.3,
    totalReviews: 28,
    bio: "Certified counselor and life skills coach for children and teens.",
    experience: 4,
    verified: true,
  },
  {
    name: "Deepak Poudel",
    email: "deepak.poudel@email.com",
    subjects: ["C++", "DSA", "Web Development"],
    location: "Kathmandu",
    isOnline: true,
    isInPerson: false,
    gradeLevel: ["high", "college"],
    languages: ["nepali", "english"],
    availability: ["weekends", "evenings"],
    hourlyRate: 5000,
    rating: 5.0,
    totalReviews: 47,
    bio: "Software engineer with 5+ years of real-world coding and teaching experience.",
    experience: 5,
    verified: true,
  },
  {
    name: "Sunita Chaudhary",
    email: "sunita.chaudhary@email.com",
    subjects: ["Maithili", "Nepali", "Grammar"],
    location: "Rajbiraj",
    isOnline: true,
    isInPerson: true,
    gradeLevel: ["elementary", "middle"],
    languages: ["maithili", "nepali"],
    availability: ["weekdays"],
    hourlyRate: 700,
    rating: 4.5,
    totalReviews: 38,
    bio: "Focuses on strengthening regional language literacy with fun activities.",
    experience: 5,
    verified: true,
  }
];


    for (const teacher of dummyTeachers) {
      await ctx.db.insert("teachers", teacher);
    }

    return { success: true, count: dummyTeachers.length };
  },
});