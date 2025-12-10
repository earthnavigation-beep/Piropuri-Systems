"use client";

import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
    const { user, logout } = useAuth();

    return (
        <div>
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">ようこそ、{user?.displayName} さん！</h3>
                    <span className="px-3 py-1 text-sm font-semibold text-blue-800 bg-blue-100 rounded-full">
                        {user?.role?.toUpperCase()}
                    </span>
                </div>
                <p className="text-gray-600">
                    ここはあなたのダッシュボードです。アプリケーションを構築するにつれて、ウィジェットや機能を追加できます。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Placeholder Cards */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">統計</h4>
                    <p className="text-gray-500">データはまだありません。</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">最近のアクティビティ</h4>
                    <p className="text-gray-500">最近のアクティビティはありません。</p>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">クイックアクション</h4>
                    <button
                        onClick={logout}
                        className="mt-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-200"
                    >
                        ログアウト
                    </button>
                </div>
            </div>
        </div>
    );
}
