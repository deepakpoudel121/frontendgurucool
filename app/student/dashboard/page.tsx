"use client";

import { useState, useEffect } from "react";
import {
  BookOpen,
  Calendar,
  Headphones,
  MessageSquare,
  Bookmark,
  HelpCircle,
  Users,
  Settings,
  Bell,
  Search,
} from "lucide-react";

export default function StudentDashboard() {
  const [activeSlide, setActiveSlide] = useState(0);

  const banners = [
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200",
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200",
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200",
  ];

  const books = [
    {
      title: "भोलाको सपना",
      image: "https://covers.openlibrary.org/b/id/11153244-L.jpg",
    },
    {
      title: "मालति मङ्गल",
      image: "https://covers.openlibrary.org/b/id/11153248-L.jpg",
    },
    {
      title: "जनजीवनका कथा",
      image: "https://covers.openlibrary.org/b/id/11153309-L.jpg",
    },
    {
      title: "Chetan Bhagat",
      image: "https://covers.openlibrary.org/b/id/12345678-L.jpg",
    },
    {
      title: "सर्जिकल रेजिडेन्सी",
      image: "https://covers.openlibrary.org/b/id/98765432-L.jpg",
    },
    {
      title: "सपना किनारहरू",
      image: "https://covers.openlibrary.org/b/id/11058324-L.jpg",
    },
  ];

  const audios = [
    {
      title: "Podcast 1",
      image:
        "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=800",
    },
    {
      title: "Podcast 2",
      image:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800",
    },
    {
      title: "Podcast 3",
      image:
        "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=800",
    },
  ];

  // Auto slide banners
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col fixed left-0 top-0 bottom-0 overflow-y-auto">
        <div className="px-6 py-6 border-b">
          <h1 className="text-2xl font-bold text-gray-800"> GuruCool</h1>
        </div>

        <nav className="flex-1 p-4 text-sm">
          <div className="mb-4">
            <p className="text-gray-500 uppercase mb-2 tracking-wide">
              Explore
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <BookOpen className="w-5 h-5 text-blue-600" /> Dashboard
              </li>
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <BookOpen className="w-5 h-5 text-blue-600" /> Browse Course
              </li>
            </ul>
          </div>

          <div className="mb-4">
            <p className="text-gray-500 uppercase mb-2 tracking-wide">
              Syllabus
            </p>
          </div>

          <div className="mb-4">
            <p className="text-gray-500 uppercase mb-2 tracking-wide">Learn</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <BookOpen className="w-5 h-5 text-blue-600" /> Live Class
              </li>
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <Calendar className="w-5 h-5 text-blue-600" /> Test
              </li>
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <Headphones className="w-5 h-5 text-blue-600" /> Audios
              </li>
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <Bookmark className="w-5 h-5 text-blue-600" /> Saved Contents
              </li>
            </ul>
          </div>

          <div className="mb-4">
            <p className="text-gray-500 uppercase mb-2 tracking-wide">
              Communication
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <MessageSquare className="w-5 h-5 text-blue-600" /> Ask
              </li>
            </ul>
          </div>

          <div>
            <p className="text-gray-500 uppercase mb-2 tracking-wide">Others</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <Calendar className="w-5 h-5 text-blue-600" /> Events
              </li>
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <HelpCircle className="w-5 h-5 text-blue-600" /> Blog
              </li>
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <Users className="w-5 h-5 text-blue-600" /> Alumni
              </li>
              <li className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 cursor-pointer font-medium">
                <Settings className="w-5 h-5 text-blue-600" /> Support
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-64">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b sticky top-0 z-10">
          <div className="flex items-center w-1/2">
            <div className="flex items-center w-full bg-gray-100 rounded-lg px-4 py-2">
              <Search className="w-5 h-5 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent outline-none w-full text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <select className="border rounded-md px-3 py-1 text-sm">
              <option>EN</option>
              <option>NP</option>
            </select>
            <Bell className="w-6 h-6 text-gray-700 cursor-pointer" />
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold cursor-pointer">
              A
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-6 grid grid-cols-12 gap-6">
          {/* Left Content */}
          <div className="col-span-9 space-y-6">
            {/* Banner */}
            <section>
              <h2 className="text-lg font-bold mb-2">Banner</h2>
              <div className="relative w-full h-56 overflow-hidden rounded-xl">
                {banners.map((banner, index) => (
                  <img
                    key={index}
                    src={banner}
                    alt="banner"
                    className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ${
                      index === activeSlide ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
            </section>

            {/* Book Section */}
            <section>
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-bold">Book</h2>
                <p className="text-blue-600 cursor-pointer text-sm font-semibold">
                  View More
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {books.map((book, i) => (
                  <div
                    key={i}
                    className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
                  >
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-2 text-center text-sm font-medium">
                      {book.title}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Audio Section */}
            <section>
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-bold">Audio</h2>
                <p className="text-blue-600 cursor-pointer text-sm font-semibold">
                  View More
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {audios.map((audio, i) => (
                  <div
                    key={i}
                    className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
                  >
                    <img
                      src={audio.image}
                      alt={audio.title}
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-2 text-center text-sm font-medium">
                      {audio.title}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-3 space-y-6">
            {/* Calendar */}
            <section className="bg-white border rounded-xl shadow-sm p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">October 2025</span>
                <div className="flex gap-2 text-gray-400 text-sm">
                  <span>{"<"}</span>
                  <span>{">"}</span>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-700">
                {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                  <div key={d} className="font-semibold">
                    {d}
                  </div>
                ))}
                {Array.from({ length: 31 }).map((_, i) => (
                  <div
                    key={i}
                    className={`py-2 rounded-full ${
                      i + 1 === 23
                        ? "bg-blue-600 text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <div className="flex mt-4 justify-between">
                <button className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
                  0 Live Classes
                </button>
                <button className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                  1 Mock Tests
                </button>
              </div>
            </section>

            {/* Event Section */}
            <section className="bg-white border rounded-xl shadow-sm p-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-gray-200 rounded-full"></div>
                <div>
                  <h3 className="font-semibold text-sm">Ambition Guru</h3>
                  <p className="text-xs text-gray-500 mb-2">10 hours ago</p>
                  <p className="text-sm text-gray-700">
                    भाईटीका दाजाभाई र दिदीबहिनीबीचको माया र स्नेहको पर्व हो...
                  </p>
                </div>
              </div>
              <div className="mt-3 rounded-xl overflow-hidden">
                <img
                  src="/event.jpg"
                  alt="event"
                  className="w-full h-40 object-cover"
                />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
