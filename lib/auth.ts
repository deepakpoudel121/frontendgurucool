// lib/auth.ts

import { apiClient, AuthResponse } from "./api";

// Token storage keys
const TOKEN_KEY = "auth_token";
const USER_KEY = "user_data";

export class AuthService {
  // Store authentication data
  static setAuthData(token: string, user: any): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  }

  // Get stored token
  static getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  }

  // Get stored user data
  static getUser(): any | null {
    if (typeof window !== "undefined") {
      const userData = localStorage.getItem(USER_KEY);
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  }

  // Check if user is authenticated
  static isAuthenticated(): boolean {
    return this.getToken() !== null;
  }

  // Check if user is a tutor
  static isTutor(): boolean {
    const user = this.getUser();
    return user?.user_type === "tutor";
  }

  // Check if user is a student
  static isStudent(): boolean {
    const user = this.getUser();
    return user?.user_type === "student";
  }

  // Clear authentication data (logout)
  static clearAuthData(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  }

  // Login method
  static async login(email: string, password: string) {
    const response = await apiClient.login({ email, password });

    if (response.success && response.data) {
      this.setAuthData(response.data.token, response.data.user);
    }

    return response;
  }

  // Register method
  static async register(userData: any) {
    const response = await apiClient.register(userData);

    if (response.success && response.data) {
      this.setAuthData(response.data.token, response.data.user);
    }

    return response;
  }

  // Logout method
  static async logout(): Promise<void> {
    const token = this.getToken();

    if (token) {
      try {
        await apiClient.logout(token);
      } catch (error) {
        console.error("Logout error:", error);
      }
    }

    this.clearAuthData();
  }

  // Verify token validity
  static async verifyToken(): Promise<boolean> {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const response = await apiClient.verifyToken(token);
      return response.success;
    } catch (error) {
      return false;
    }
  }
}
