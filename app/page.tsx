"use client";

import Image from "next/image";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-black dark:to-gray-900">
        <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
          Yuklanmoqda...
        </p>
      </div>
    );
  }

  // Foydalanuvchi kirgan bo'lsa
  if (session?.user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 dark:from-black dark:to-gray-900 p-4">
        <main className="flex flex-col items-center gap-8 py-12 px-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              Xush kelibsiz!
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {session.user.name}
            </p>
          </div>

          {/* Foydalanuvchi rasmi */}
          {session.user.image && (
            <Image
              src={session.user.image}
              alt="Profil rasmi"
              width={120}
              height={120}
              className="rounded-full border-4 border-green-500 shadow-lg"
            />
          )}

          {/* Foydalanuvchi ma'lumotlari */}
          <div className="w-full space-y-3 bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Ism:</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {session.user.name}
              </p>
            </div>
            {session.user.email && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Email:
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                  {session.user.email}
                </p>
              </div>
            )}
          </div>

          {/* Chiqish tugmasi */}
          <button
            onClick={() => signOut()}
            className="w-full px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md"
          >
            Chiqish
          </button>
        </main>
      </div>
    );
  }

  // Foydalanuvchi kirmagan bo'lsa
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-black dark:to-gray-900 p-4">
      <main className="flex flex-col items-center gap-8 py-12 px-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Tizimga kirish
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Google yoki GitHub orqali ro'yxatdan o'ting
          </p>
        </div>

        {/* Login tugmalari */}
        <div className="w-full space-y-3">
          {/* Google tugmasi */}
          <button
            onClick={() => signIn("google")}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors duration-200"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M12 2L2 10l10-2 10 2-10-8z"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Google orqali kirish
          </button>

          {/* GitHub tugmasi */}
          <button
            onClick={() => signIn("github")}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub orqali kirish
          </button>
        </div>

        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            Xavfsiz ro'yxatdan o'tish uchun ishonchli provayderiga tashabbusi
            bering
          </p>
        </div>
      </main>
    </div>
  );
}
