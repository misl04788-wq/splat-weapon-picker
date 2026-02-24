"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { useAuth } from "@/lib/useAuth";
import { WEAPONS, WEAPON_CATEGORIES, type WeaponCategory } from "@/lib/weapons";

type UserWeapon = {
  id: number;
  weaponName: string;
};

export default function MyPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [myWeapons, setMyWeapons] = useState<UserWeapon[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<WeaponCategory>("シューター");
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState<string | null>(null);

  const fetchMyWeapons = useCallback(async () => {
    const res = await fetch("/api/myweapons");
    if (res.ok) {
      const data = await res.json();
      setMyWeapons(data);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
    if (user) {
      fetchMyWeapons();
    }
  }, [user, authLoading, router, fetchMyWeapons]);

  const addWeapon = async (weaponName: string) => {
    setAdding(weaponName);
    try {
      const res = await fetch("/api/myweapons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weaponName }),
      });
      if (res.ok) {
        await fetchMyWeapons();
      }
    } finally {
      setAdding(null);
    }
  };

  const removeWeapon = async (id: number) => {
    const res = await fetch(`/api/myweapons/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMyWeapons((prev) => prev.filter((w) => w.id !== id));
    }
  };

  const myWeaponNames = new Set(myWeapons.map((w) => w.weaponName));

  const filteredWeapons = WEAPONS.filter((w) => {
    if (w.category !== selectedCategory) return false;
    if (search && !w.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (authLoading) return null;
  if (!user) return null;

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">マイブキ管理</h1>

        {/* 登録済みブキ */}
        <section className="mb-8">
          <h2 className="text-lg font-bold text-green-400 mb-3">
            登録済みの得意ブキ（{myWeapons.length}件）
          </h2>
          {myWeapons.length === 0 ? (
            <p className="text-gray-500">まだブキが登録されていません。下から追加しましょう。</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {myWeapons.map((w) => (
                <span
                  key={w.id}
                  className="bg-green-900/50 border border-green-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2"
                >
                  {w.weaponName}
                  <button
                    onClick={() => removeWeapon(w.id)}
                    className="text-red-400 hover:text-red-300 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* ブキ追加 */}
        <section>
          <h2 className="text-lg font-bold text-yellow-400 mb-3">ブキを追加</h2>

          {/* 検索 */}
          <input
            type="text"
            placeholder="ブキ名で検索..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white mb-4 focus:outline-none focus:border-green-500"
          />

          {/* カテゴリタブ */}
          <div className="flex flex-wrap gap-2 mb-4">
            {WEAPON_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  selectedCategory === cat
                    ? "bg-green-600 text-white"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ブキ一覧 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredWeapons.map((w) => {
              const isAdded = myWeaponNames.has(w.name);
              return (
                <div
                  key={w.name}
                  className={`flex items-center justify-between bg-gray-800 border rounded px-4 py-3 ${
                    isAdded ? "border-green-700 bg-green-900/20" : "border-gray-700"
                  }`}
                >
                  <div>
                    <div className="font-medium">{w.name}</div>
                    <div className="text-xs text-gray-500">
                      サブ: {w.sub} / SP: {w.special}
                    </div>
                  </div>
                  {isAdded ? (
                    <span className="text-green-400 text-sm">登録済み</span>
                  ) : (
                    <button
                      onClick={() => addWeapon(w.name)}
                      disabled={adding === w.name}
                      className="bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white text-sm px-3 py-1 rounded transition-colors"
                    >
                      {adding === w.name ? "..." : "追加"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}
