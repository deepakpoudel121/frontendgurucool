const BASE_URL = "http://127.0.0.1:8000/api";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  user_type?: "student" | "tutor";
  expertise?: string;
  bio?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface AuthResponse {
  user: {
    id: number;
    name: string;
    email: string;
    user_type: "student" | "tutor";
    expertise?: string;
    bio?: string;
    email_verified_at?: string;
    created_at: string;
    updated_at: string;
  };
  token: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || "An error occurred",
          errors: data.errors,
        };
      }

      return {
        success: true,
        data: data,
        message: data.message,
      };
    } catch (error) {
      console.error("API request failed:", error);
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  }

  // Auth methods
  async login(credentials: LoginData): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>("/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  }

  async register(userData: RegisterData): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>("/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  async logout(token: string): Promise<ApiResponse> {
    return this.request("/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async getUserProfile(token: string): Promise<ApiResponse<any>> {
    return this.request("/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Verify token is valid
  async verifyToken(token: string): Promise<ApiResponse> {
    return this.request("/verify-token", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  async fetchTutors(): Promise<ApiResponse<any>> {
    return this.request("/tutors");
  }
}

export const apiClient = new ApiClient(BASE_URL);

export const getAuthHeader = (token: string) => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
});
