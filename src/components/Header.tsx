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
    <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-green-400 hover:text-green-300">
          SplatPicker
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          {loading ? null : user ? (
            <>
              <Link href="/mypage" className="hover:text-green-300">
                マイブキ
              </Link>
              <Link href="/recommend" className="bg-green-600 hover:bg-green-500 px-3 py-1.5 rounded text-white">
                ブキ診断
              </Link>
              <span className="text-gray-400">{user.nickname}</span>
              <button onClick={handleLogout} className="text-gray-400 hover:text-gray-200">
                ログアウト
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-green-300">ログイン</Link>
              <Link href="/register" className="bg-green-600 hover:bg-green-500 px-3 py-1.5 rounded text-white">
                登録
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
