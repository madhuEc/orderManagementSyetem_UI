export interface User {
    id: string;
    email: string;
    fullName: string;
    role: string;
}

export interface AuthResponse {
    token: string;
    user: User;
    message?: string;
}

export interface LoginRequest {
    email: string;
    password: string;
    remember?: boolean;
}
