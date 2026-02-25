"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";

export default function RegisterPage() {
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      router.push("/mypage");
    } catch {
      setError("通信エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="relative min-h-[calc(100vh-56px)] flex items-center justify-center px-4">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/hero-beach.png"
            alt=""
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
        </div>

        {/* Form */}
        <div className="relative z-10 w-full max-w-md glass rounded-2xl p-8 glow animate-fade-in-up">
          <h1 className="text-2xl font-bold text-center mb-8 text-gradient">ユーザー登録</h1>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-900/40 border border-red-500/50 text-red-300 px-4 py-2 rounded-lg text-sm">
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">ゲームネーム（2〜20文字）</label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                required
                minLength={2}
                maxLength={20}
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">パスワード（4文字以上）</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                required
                minLength={4}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold py-3 rounded-lg transition-all hover:shadow-lg hover:shadow-indigo-500/25"
            >
              {loading ? "登録中..." : "登録する"}
            </button>
          </form>
          <p className="text-center text-slate-400 text-sm mt-6">
            既にアカウントがある方は
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 ml-1 transition-colors">
              ログイン
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
