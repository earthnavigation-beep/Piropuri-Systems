export type UserRole = 'admin' | 'engineer' | 'teacher' | 'sub' | 'student';

export interface UserProfile {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    role: UserRole;
    createdAt: number;
}
