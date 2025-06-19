// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  teachers: defineTable({
    name: v.string(),
    email: v.string(),
    subjects: v.array(v.string()),
    location: v.string(),
    isOnline: v.boolean(),
    isInPerson: v.boolean(),
    gradeLevel: v.array(v.string()),
    languages: v.array(v.string()),
    availability: v.array(v.string()),
    hourlyRate: v.number(),
    rating: v.number(),
    totalReviews: v.number(),
    bio: v.string(),
    experience: v.number(),
    profileImage: v.optional(v.string()),
    verified: v.boolean(),
    testimonials: v.optional(v.array(v.object({
      studentName: v.string(),
      rating: v.number(),
      comment: v.string(),
      date: v.string(),
      subject: v.string(),
    }))),
  }).index("by_subjects", ["subjects"])
    .index("by_location", ["location"])
    .index("by_online", ["isOnline"])
    .index("by_in_person", ["isInPerson"]),
});