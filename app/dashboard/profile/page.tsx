"use client";

import { useAuth } from "@/context/AuthContext";
import { updateUserProfile } from "@/lib/firestore";
import { useState, useEffect, FormEvent } from "react";

export default function ProfilePage() {
    const { user, refreshProfile } = useAuth();
    const [displayName, setDisplayName] = useState("");
    const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");

    useEffect(() => {
        if (user?.displayName) {
            setDisplayName(user.displayName);
        }
    }, [user]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setStatus("saving");
        try {
            await updateUserProfile(user.uid, { displayName });
            await refreshProfile();
            setStatus("success");
            setTimeout(() => setStatus("idle"), 3000);
        } catch (error) {
            console.error("Error updating profile:", error);
            setStatus("error");
        }
    };

    if (!user) {
        // Should handle by layout, but for type safety
        return null;
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">プロフィール設定</h2>

            <div className="bg-white shadow-md rounded-lg p-6">
                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            役割 (ロール)
                        </label>
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                            {user.role?.toUpperCase() || "不明"}
                        </div>
                        <p className="mt-1 text-sm text-gray-500">
                            役割は管理者が管理しています。
                        </p>
                    </div>

                    <div>
                        <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 mb-2">
                            表示名
                        </label>
                        <input
                            type="text"
                            id="displayName"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="表示名を入力してください"
                        />
                    </div>

                    {status === "success" && (
                        <div className="p-4 bg-green-50 text-green-700 rounded-md">
                            プロフィールが正常に更新されました！
                        </div>
                    )}

                    {status === "error" && (
                        <div className="p-4 bg-red-50 text-red-700 rounded-md">
                            プロフィールの更新中にエラーが発生しました。権限を確認してください。
                        </div>
                    )}

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={status === "saving"}
                            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                        >
                            {status === "saving" ? "保存中..." : "変更を保存"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
