"use client";
import Header from "@/components/Header";
import Link from "next/link";
import { useAuth } from "@/lib/useAuth";

export default function Home() {
  const { user, loading } = useAuth();

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <h1 className="text-5xl font-bold">
            <span className="text-green-400">Splat</span>
            <span className="text-yellow-400">Picker</span>
          </h1>
          <p className="text-xl text-gray-300">
            スプラトゥーン3のブキ選びをAIがサポート
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            得意なブキを登録して、ルールとステージを選ぶだけ。
            AIがあなたにぴったりのブキを理由付きで提案します。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-3xl mb-3 font-bold text-green-400">1</div>
              <h3 className="text-lg font-bold mb-2">ユーザー登録</h3>
              <p className="text-gray-400 text-sm">ゲームネームとパスワードで簡単登録</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-3xl mb-3 font-bold text-yellow-400">2</div>
              <h3 className="text-lg font-bold mb-2">得意ブキを登録</h3>
              <p className="text-gray-400 text-sm">カテゴリから得意なブキを選んで登録</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-3xl mb-3 font-bold text-purple-400">3</div>
              <h3 className="text-lg font-bold mb-2">AIがブキ診断</h3>
              <p className="text-gray-400 text-sm">ルール・ステージを選ぶとAIが最適ブキを提案</p>
            </div>
          </div>

          <div className="mt-8">
            {!loading && (
              user ? (
                <Link
                  href="/recommend"
                  className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors"
                >
                  ブキ診断をはじめる
                </Link>
              ) : (
                <Link
                  href="/register"
                  className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors"
                >
                  無料で登録する
                </Link>
              )
            )}
          </div>
        </div>
      </main>
    </>
  );
}
