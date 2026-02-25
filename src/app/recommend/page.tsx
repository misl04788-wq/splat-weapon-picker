"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Header from "@/components/Header";
import { useAuth } from "@/lib/useAuth";
import { RULES } from "@/lib/stages";
import { STAGES } from "@/lib/stages";

type Recommendation = {
  weaponName: string;
  reason: string;
  tips: string;
};

export default function RecommendPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [rule, setRule] = useState("");
  const [stage, setStage] = useState("");
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rule || !stage) return;

    setError("");
    setLoading(true);
    setRecommendations([]);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rule, stage }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      setRecommendations(data.recommendations || []);
    } catch {
      setError("通信エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return null;
  if (!user) return null;

  const rankColors = [
    "from-amber-400 to-yellow-500",
    "from-slate-300 to-slate-400",
    "from-amber-600 to-amber-700",
  ];

  const rankLabels = ["1st", "2nd", "3rd"];

  return (
    <>
      <Header />
      <main className="relative min-h-[calc(100vh-56px)]">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 hidden lg:block">
          <Image
            src="/hero-bicycle.png"
            alt=""
            fill
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-slate-950" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-6 text-gradient animate-fade-in-up">ブキ診断</h1>

          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5 mb-8 animate-fade-in-up-delay-1">
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">ルール</label>
              <select
                value={rule}
                onChange={(e) => setRule(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                required
              >
                <option value="">ルールを選択...</option>
                {RULES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1.5">ステージ</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                required
              >
                <option value="">ステージを選択...</option>
                {STAGES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !rule || !stage}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold py-3 rounded-xl transition-all text-lg hover:shadow-lg hover:shadow-indigo-500/25"
            >
              {loading ? "分析中..." : "ブキを診断する"}
            </button>
          </form>

          {error && (
            <div className="bg-red-900/40 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg mb-6 animate-fade-in-up">
              {error}
            </div>
          )}

          {loading && (
            <div className="text-center py-16 animate-fade-in-up">
              <div className="inline-block w-10 h-10 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-slate-400">最適なブキを分析しています...</p>
            </div>
          )}

          {recommendations.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-200 animate-fade-in-up">
                <span className="text-indigo-400">{rule}</span>
                <span className="text-slate-500 mx-2">x</span>
                <span className="text-purple-400">{stage}</span>
                <span className="text-slate-400 ml-2">のおすすめ</span>
              </h2>
              {recommendations.map((rec, i) => (
                <div
                  key={i}
                  className={`glass rounded-2xl p-6 border-glow ${
                    i === 0 ? "animate-fade-in-up" : i === 1 ? "animate-fade-in-up-delay-1" : "animate-fade-in-up-delay-2"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`bg-gradient-to-br ${rankColors[i] || rankColors[2]} text-slate-900 text-xs font-black w-9 h-9 rounded-full flex items-center justify-center`}>
                      {rankLabels[i] || i + 1}
                    </span>
                    <h3 className="text-xl font-bold text-gradient-warm">{rec.weaponName}</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="glass-light rounded-lg p-3">
                      <span className="text-indigo-400 font-bold text-xs uppercase tracking-wide">推薦理由</span>
                      <p className="text-slate-300 mt-1">{rec.reason}</p>
                    </div>
                    <div className="glass-light rounded-lg p-3">
                      <span className="text-purple-400 font-bold text-xs uppercase tracking-wide">立ち回りポイント</span>
                      <p className="text-slate-300 mt-1">{rec.tips}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
