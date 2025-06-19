// convex/teachers.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";


export const getTeacherById = query({
  args: { teacherId: v.id("teachers") },
  handler: async (ctx, args) => {
    console.log("Looking for teacher with ID:", args.teacherId);
    const teacher = await ctx.db.get(args.teacherId);
    console.log("Found teacher:", teacher ? teacher.name : "Not found");
    return teacher;
  },
});

// Also add this mutation to handle booking requests
export const createBookingRequest = mutation({
  args: {
    teacherId: v.id("teachers"),
    studentName: v.string(),
    studentEmail: v.string(),
    subject: v.string(),
    gradeLevel: v.string(),
    preferredMode: v.string(), // 'online' or 'in-person'
    paymentMethod: v.string(), // 'esewa' or 'cash'
    message: v.optional(v.string()),
    preferredTime: v.string(),
  },
  handler: async (ctx, args) => {
    // You can add this table to your schema later
    // For now, we'll just return success
    return { 
      success: true, 
      message: "Booking request submitted successfully!",
      bookingId: `booking_${Date.now()}`
    };
  },
});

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

export const getTeacherIds = query({
  args: {},
  handler: async (ctx) => {
    const teachers = await ctx.db.query("teachers").collect();
    return teachers.map(teacher => ({
      id: teacher._id,
      name: teacher.name
    }));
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
    testimonials: [
      {
        studentName: "Priya Sharma",
        rating: 5,
        comment: "Excellent teacher! Very patient and explains concepts clearly. My math grades improved significantly.",
        subject: "Mathematics",
        date: "2024-01-15"
      },
      {
        studentName: "Raj Patel",
        rating: 4,
        comment: "Great teaching style and always available for doubts. Highly recommend for science subjects.",
        subject: "Science",
        date: "2024-01-10"
      }
    ]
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
    testimonials: [
      {
        studentName: "Anita Singh",
        rating: 5,
        comment: "Amazing teacher with deep subject knowledge. Makes learning fun and interactive.",
        subject: "Social Studies",
        date: "2024-01-08"
      },
      {
        studentName: "Suresh Kumar",
        rating: 4,
        comment: "Very knowledgeable and explains complex topics in simple terms. Great for exam preparation.",
        subject: "Nepali",
        date: "2024-01-05"
      }
    ]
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
    testimonials: [
      {
        studentName: "Meera Joshi",
        rating: 5,
        comment: "Best teacher I've ever had! Makes difficult subjects easy to understand.",
        subject: "English",
        date: "2024-01-03"
      },
      {
        studentName: "Amit Thapa",
        rating: 4,
        comment: "Professional and punctual. Always prepared with study materials and examples.",
        subject: "Grammar",
        date: "2024-01-01"
      }
    ]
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
    testimonials: [
      {
        studentName: "Kavita Rai",
        rating: 5,
        comment: "Wonderful teaching methodology. My confidence has improved a lot.",
        subject: "Mathematics",
        date: "2023-12-28"
      },
      {
        studentName: "Rahul Bhandari",
        rating: 4,
        comment: "Clear communication and excellent problem-solving approach. Highly recommended!",
        subject: "Accountancy",
        date: "2023-12-25"
      }
    ]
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
    testimonials: [
      {
        studentName: "Pooja Gurung",
        rating: 5,
        comment: "Very supportive and encouraging. Helped me overcome my fear of the subject.",
        subject: "Biology",
        date: "2023-12-20"
      },
      {
        studentName: "Arjun Tamang",
        rating: 4,
        comment: "Great experience learning from this teacher. Very methodical approach.",
        subject: "Science",
        date: "2023-12-18"
      }
    ]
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
    testimonials: [
      {
        studentName: "Deepak Poudel",
        rating: 5,
        comment: "Excellent coding instructor! Makes complex programming concepts easy to understand.",
        subject: "Programming",
        date: "2024-01-12"
      },
      {
        studentName: "Sunita Chaudhary",
        rating: 5,
        comment: "Best programming teacher ever! Practical approach with real-world examples.",
        subject: "Computer Science",
        date: "2024-01-08"
      }
    ]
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
    testimonials: [
      {
        studentName: "Kabita Joshi",
        rating: 4,
        comment: "Makes history come alive with interesting stories and facts.",
        subject: "History",
        date: "2023-12-15"
      },
      {
        studentName: "Manoj Lama",
        rating: 4,
        comment: "Great teacher for civics. Explains government concepts clearly.",
        subject: "Civics",
        date: "2023-12-10"
      }
    ]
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
    testimonials: [
      {
        studentName: "Rekha KC",
        rating: 5,
        comment: "Amazing physics teacher! Makes difficult concepts easy to understand.",
        subject: "Physics",
        date: "2024-01-14"
      },
      {
        studentName: "Deepak Poudel",
        rating: 4,
        comment: "Great problem-solving approach. Helped me excel in physics.",
        subject: "Mathematics",
        date: "2024-01-10"
      }
    ]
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
    testimonials: [
      {
        studentName: "Niraj Acharya",
        rating: 4,
        comment: "Excellent Nepali teacher. Makes language learning fun and engaging.",
        subject: "Nepali",
        date: "2023-12-22"
      },
      {
        studentName: "Kabita Joshi",
        rating: 5,
        comment: "Wonderful moral education teacher. Helps build good character.",
        subject: "Moral Education",
        date: "2023-12-18"
      }
    ]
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
    testimonials: [
      {
        studentName: "Manoj Lama",
        rating: 5,
        comment: "Outstanding economics teacher! Real-world examples make concepts clear.",
        subject: "Economics",
        date: "2024-01-16"
      },
      {
        studentName: "Rekha KC",
        rating: 4,
        comment: "Great business studies instructor. Practical knowledge and experience.",
        subject: "Business Studies",
        date: "2024-01-12"
      }
    ]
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
    testimonials: [
      {
        studentName: "Laxmi Tamang",
        rating: 5,
        comment: "Best chemistry teacher! Lab experiments make learning exciting.",
        subject: "Chemistry",
        date: "2024-01-13"
      },
      {
        studentName: "Niraj Acharya",
        rating: 4,
        comment: "Excellent teaching methods. Chemistry is now my favorite subject.",
        subject: "Science",
        date: "2024-01-09"
      }
    ]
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
    testimonials: [
      {
        studentName: "Rajan Karki",
        rating: 5,
        comment: "Fantastic computer teacher! Makes technology accessible to everyone.",
        subject: "Computer",
        date: "2024-01-11"
      },
      {
        studentName: "Maya Gurung",
        rating: 4,
        comment: "Great ICT instructor. Practical skills for the digital age.",
        subject: "ICT",
        date: "2024-01-07"
      }
    ]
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
    testimonials: [
      {
        studentName: "Laxmi Tamang",
        rating: 4,
        comment: "Wonderful life skills teacher. Helps build confidence and character.",
        subject: "Life Skills",
        date: "2023-12-28"
      },
      {
        studentName: "Kabita Joshi",
        rating: 4,
        comment: "Great health education instructor. Important knowledge for students.",
        subject: "Health Education",
        date: "2023-12-24"
      }
    ]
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
    testimonials: [
      {
        studentName: "Prakash Shrestha",
        rating: 5,
        comment: "Outstanding programming instructor! Real-world projects and practical coding.",
        subject: "C++",
        date: "2024-01-17"
      },
      {
        studentName: "Manoj Lama",
        rating: 5,
        comment: "Best DSA teacher! Complex algorithms made simple and understandable.",
        subject: "DSA",
        date: "2024-01-14"
      },
      {
        studentName: "Rajan Karki",
        rating: 5,
        comment: "Excellent web development mentor. Modern technologies and best practices.",
        subject: "Web Development",
        date: "2024-01-10"
      }
    ]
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
    testimonials: [
      {
        studentName: "Binod Yadav",
        rating: 4,
        comment: "Great Maithili teacher! Preserves our cultural language heritage.",
        subject: "Maithili",
        date: "2023-12-30"
      },
      {
        studentName: "Sita Sharma",
        rating: 4,
        comment: "Excellent grammar teacher. Strong foundation in language skills.",
        subject: "Grammar",
        date: "2023-12-26"
      }
    ]
  }
];

    for (const teacher of dummyTeachers) {
      await ctx.db.insert("teachers", teacher);
    }

    return { success: true, count: dummyTeachers.length };
  },
});

// Function to add testimonials to existing teachers
export const addTestimonialsToExistingTeachers = mutation({
  args: {},
  handler: async (ctx) => {
    const teachers = await ctx.db.query("teachers").collect();
    
    if (teachers.length === 0) {
      return { success: false, message: "No teachers found." };
    }

    const testimonialsData = [
      {
        studentName: "Priya Sharma",
        rating: 5,
        comment: "Excellent teacher! Very patient and explains concepts clearly. My math grades improved significantly.",
        subject: "Mathematics",
        date: "2024-01-15"
      },
      {
        studentName: "Raj Patel",
        rating: 4,
        comment: "Great teaching style and always available for doubts. Highly recommend for science subjects.",
        subject: "Science",
        date: "2024-01-10"
      },
      {
        studentName: "Anita Singh",
        rating: 5,
        comment: "Amazing teacher with deep subject knowledge. Makes learning fun and interactive.",
        subject: "English",
        date: "2024-01-08"
      },
      {
        studentName: "Suresh Kumar",
        rating: 4,
        comment: "Very knowledgeable and explains complex topics in simple terms. Great for exam preparation.",
        subject: "Physics",
        date: "2024-01-05"
      },
      {
        studentName: "Meera Joshi",
        rating: 5,
        comment: "Best teacher I've ever had! Makes difficult subjects easy to understand.",
        subject: "Chemistry",
        date: "2024-01-03"
      },
      {
        studentName: "Amit Thapa",
        rating: 4,
        comment: "Professional and punctual. Always prepared with study materials and examples.",
        subject: "Computer Science",
        date: "2024-01-01"
      },
      {
        studentName: "Kavita Rai",
        rating: 5,
        comment: "Wonderful teaching methodology. My confidence has improved a lot.",
        subject: "Mathematics",
        date: "2023-12-28"
      },
      {
        studentName: "Rahul Bhandari",
        rating: 4,
        comment: "Clear communication and excellent problem-solving approach. Highly recommended!",
        subject: "Science",
        date: "2023-12-25"
      },
      {
        studentName: "Pooja Gurung",
        rating: 5,
        comment: "Very supportive and encouraging. Helped me overcome my fear of the subject.",
        subject: "English",
        date: "2023-12-20"
      },
      {
        studentName: "Arjun Tamang",
        rating: 4,
        comment: "Great experience learning from this teacher. Very methodical approach.",
        subject: "History",
        date: "2023-12-18"
      }
    ];

    let updatedCount = 0;
    
    // Update each teacher with testimonials
    for (let i = 0; i < teachers.length; i++) {
      const teacher = teachers[i];
      const testimonialIndex = i % testimonialsData.length;
      const testimonial = testimonialsData[testimonialIndex];
      
      // Create 2-3 testimonials for each teacher
      const teacherTestimonials = [
        testimonial,
        testimonialsData[(i + 1) % testimonialsData.length],
        testimonialsData[(i + 2) % testimonialsData.length]
      ];
      
      await ctx.db.patch(teacher._id, {
        testimonials: teacherTestimonials
      });
      
      updatedCount++;
    }

    return { success: true, count: updatedCount };
  },
});