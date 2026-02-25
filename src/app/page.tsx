"use client";
import Header from "@/components/Header";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/useAuth";

export default function Home() {
  const { user, loading } = useAuth();

  return (
    <>
      <Header />
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-stars.png"
            alt=""
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-black mb-4 animate-fade-in-up">
            <span className="text-gradient">Splat</span>
            <span className="text-gradient-warm">Picker</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-3 animate-fade-in-up-delay-1">
            スプラトゥーン3のブキ選びをサポート
          </p>
          <p className="text-slate-400 max-w-xl mx-auto mb-10 animate-fade-in-up-delay-2">
            得意なブキを登録して、ルールとステージを選ぶだけ。
            XP上位データに基づいた分析で最適なブキを提案します。
          </p>

          <div className="animate-fade-in-up-delay-3">
            {!loading && (
              user ? (
                <Link
                  href="/recommend"
                  className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all glow hover:scale-105"
                >
                  ブキ診断をはじめる
                </Link>
              ) : (
                <Link
                  href="/register"
                  className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all glow hover:scale-105"
                >
                  無料で登録する
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <h2 className="text-2xl font-bold text-center text-gradient mb-12">使い方</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass rounded-xl p-6 border-glow animate-fade-in-up">
            <div className="text-4xl mb-4 font-black text-indigo-400">01</div>
            <h3 className="text-lg font-bold mb-2 text-slate-100">ユーザー登録</h3>
            <p className="text-slate-400 text-sm">ゲームネームとパスワードで簡単登録</p>
          </div>
          <div className="glass rounded-xl p-6 border-glow animate-fade-in-up-delay-1">
            <div className="text-4xl mb-4 font-black text-purple-400">02</div>
            <h3 className="text-lg font-bold mb-2 text-slate-100">得意ブキを登録</h3>
            <p className="text-slate-400 text-sm">カテゴリから得意なブキを選んで登録</p>
          </div>
          <div className="glass rounded-xl p-6 border-glow animate-fade-in-up-delay-2">
            <div className="text-4xl mb-4 font-black text-amber-400">03</div>
            <h3 className="text-lg font-bold mb-2 text-slate-100">ブキ診断</h3>
            <p className="text-slate-400 text-sm">ルール・ステージを選ぶと最適ブキを提案</p>
          </div>
        </div>
      </section>
    </>
  );
}
