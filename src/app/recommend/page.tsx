"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">ブキ診断</h1>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div>
            <label className="block text-sm text-gray-400 mb-1">ルール</label>
            <select
              value={rule}
              onChange={(e) => setRule(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-green-500"
              required
            >
              <option value="">ルールを選択...</option>
              {RULES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">ステージ</label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-green-500"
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
            className="w-full bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition-colors text-lg"
          >
            {loading ? "AIが分析中..." : "ブキを診断する"}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-400">AIがあなたに最適なブキを分析しています...</p>
          </div>
        )}

        {recommendations.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-green-400">
              {rule} × {stage} のおすすめブキ
            </h2>
            {recommendations.map((rec, i) => (
              <div
                key={i}
                className="bg-gray-800 border border-gray-700 rounded-lg p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-green-600 text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold text-yellow-400">{rec.weaponName}</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-green-400 font-bold">推薦理由：</span>
                    <span className="text-gray-300">{rec.reason}</span>
                  </div>
                  <div>
                    <span className="text-purple-400 font-bold">立ち回りポイント：</span>
                    <span className="text-gray-300">{rec.tips}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
