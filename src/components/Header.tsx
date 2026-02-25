"use client";
import Link from "next/link";
import { useAuth } from "@/lib/useAuth";
import { useRouter } from "next/navigation";

export default function Header() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <header className="glass sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gradient hover:opacity-80 transition-opacity">
          SplatPicker
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          {loading ? null : user ? (
            <>
              <Link href="/mypage" className="text-slate-300 hover:text-indigo-300 transition-colors">
                マイブキ
              </Link>
              <Link href="/recommend" className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-lg text-white transition-colors">
                ブキ診断
              </Link>
              <span className="text-slate-400">{user.nickname}</span>
              <button onClick={handleLogout} className="text-slate-400 hover:text-slate-200 transition-colors">
                ログアウト
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-slate-300 hover:text-indigo-300 transition-colors">ログイン</Link>
              <Link href="/register" className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-lg text-white transition-colors">
                登録
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
