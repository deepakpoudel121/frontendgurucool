"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Loader2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async (): Promise<void> => {
    try {
      // TODO: Replace with your actual API endpoint
      const response = await fetch("/api/auth/me");
      if (response.ok) {
        const userData: User = await response.json();
        setUser(userData);
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ): void => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      if (isMenuOpen) setIsMenuOpen(false);
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const handleLogout = async (): Promise<void> => {
    try {
      // TODO: Replace with your actual logout endpoint
      await fetch("/api/auth/logout", { method: "POST" });
      setIsAuthenticated(false);
      setUser(null);
      // Redirect to home or login page
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const UserAvatar: React.FC = () => (
    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
      {user?.name ? user.name.charAt(0).toUpperCase() : <User size={18} />}
    </div>
  );

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 md:pl-0">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo className="h-8 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#how-it-works"
              onClick={(e) => scrollToSection(e, "how-it-works")}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
            >
              How It Works
            </a>
            <a
              href="#subjects"
              onClick={(e) => scrollToSection(e, "subjects")}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
            >
              Subjects
            </a>
            <a
              href="#tutors"
              onClick={(e) => scrollToSection(e, "tutors")}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
            >
              Find Tutors
            </a>
            <a
              href="#become-tutor"
              onClick={(e) => scrollToSection(e, "become-tutor")}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
            >
              Become a Tutor
            </a>
            <a
              href="#support"
              onClick={(e) => scrollToSection(e, "support")}
              className="text-sm font-medium md:pr-4 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
            >
              Support
            </a>
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-3">
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin text-slate-500" />
            ) : isAuthenticated ? (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="focus:outline-none focus:ring-2 focus:ring-primary rounded-full">
                      <UserAvatar />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">
                          {user?.name || "User"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {user?.email || ""}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/profile">Profile</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/settings">Settings</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600"
                    >
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Link href="/dashboard">
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary-dark text-white shadow-sm"
                  >
                    Dashboard
                  </Button>
                </Link>
                <ThemeToggle />
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-300 text-slate-700 dark:text-slate-300"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary-dark text-white"
                  >
                    Sign Up
                  </Button>
                </Link>
                <ThemeToggle />
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            {isAuthenticated && !isLoading && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="focus:outline-none">
                    <UserAvatar />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">
                        {user?.name || "User"}
                      </p>
                      <p className="text-xs text-slate-500">
                        {user?.email || ""}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-600"
                  >
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-slate-600 dark:text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white dark:bg-slate-900 shadow-lg border-t border-slate-200 dark:border-slate-700"
        >
          <div className="px-4 pt-2 pb-6 space-y-3">
            <a
              href="#how-it-works"
              onClick={(e) => scrollToSection(e, "how-it-works")}
              className="block py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-primary"
            >
              How It Works
            </a>
            <a
              href="#subjects"
              onClick={(e) => scrollToSection(e, "subjects")}
              className="block py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-primary"
            >
              Subjects
            </a>
            <a
              href="#tutors"
              onClick={(e) => scrollToSection(e, "tutors")}
              className="block py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-primary"
            >
              Find Tutors
            </a>
            <a
              href="#become-tutor"
              onClick={(e) => scrollToSection(e, "become-tutor")}
              className="block py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-primary"
            >
              Become a Tutor
            </a>
            <a
              href="#support"
              onClick={(e) => scrollToSection(e, "support")}
              className="block py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-primary"
            >
              Support
            </a>

            {!isLoading && (
              <div className="pt-4 space-y-2">
                {isAuthenticated ? (
                  <Link href="/dashboard">
                    <Button className="w-full justify-center bg-primary hover:bg-primary-dark text-white">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/login">
                      <Button
                        variant="outline"
                        className="w-full justify-center border-slate-300 text-slate-700 dark:text-slate-300"
                      >
                        Login
                      </Button>
                    </Link>
                    <Link href="/signup">
                      <Button className="w-full justify-center bg-primary hover:bg-primary-dark text-white">
                        Sign Up
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
