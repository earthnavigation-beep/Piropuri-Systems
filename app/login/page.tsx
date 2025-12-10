"use client";

import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const { user, signInWithGoogle } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push("/dashboard");
        }
    }, [user, router]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="p-8 bg-white rounded-lg shadow-md w-96 text-center">
                <h1 className="text-2xl font-bold mb-6 text-gray-800">ログイン</h1>
                <p className="mb-6 text-gray-600">ダッシュボードにアクセスするにはサインインしてください。</p>
                <button
                    onClick={signInWithGoogle}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition duration-200"
                >
                    Googleでサインイン
                </button>
            </div>
        </div>
    );
}
