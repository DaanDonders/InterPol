"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

const POLLEN_TYPES = ["bomen", "grassen", "kruiden"] as const;
const SEVERITIES = ["mild", "matig", "ernstig"] as const;

type PollenType = (typeof POLLEN_TYPES)[number];
type Severity = (typeof SEVERITIES)[number];

const POLLEN_LABELS: Record<PollenType, string> = {
  bomen: "Boompollen",
  grassen: "Graspollen",
  kruiden: "Kruidpollen",
};

const SEVERITY_LABELS: Record<Severity, string> = {
  mild: "Mild",
  matig: "Matig",
  ernstig: "Ernstig",
};

type Preferences = {
  sessionId: string;
  pollenTypes: PollenType[];
  severity: Severity | null;
};

type Editable = Pick<Preferences, "pollenTypes" | "severity">;

export default function Home() {
  const [prefs, setPrefs] = useState<Preferences | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadPrefs = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch(`${API}/api/preferences`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error(await res.text());
      setPrefs(await res.json());
    } catch (e) {
      console.error(e);
      setError("Kan voorkeuren niet laden");
    }
  }, []);

  useEffect(() => {
    loadPrefs();
  }, [loadPrefs]);

  async function save(next: Editable) {
    if (!prefs) return;
    const previous = prefs;
    setPrefs({ ...prefs, ...next });
    setError(null);
    setSaving(true);
    try {
      const res = await fetch(`${API}/api/preferences`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error(await res.text());
      setPrefs(await res.json());
    } catch (e) {
      console.error(e);
      setError("Opslaan mislukt");
      setPrefs(previous);
    } finally {
      setSaving(false);
    }
  }

  function togglePollen(type: PollenType) {
    if (!prefs) return;
    const nextTypes = prefs.pollenTypes.includes(type)
      ? prefs.pollenTypes.filter((t) => t !== type)
      : [...prefs.pollenTypes, type];
    save({ pollenTypes: nextTypes, severity: prefs.severity });
  }

  function setSeverity(value: Severity | null) {
    if (!prefs) return;
    save({ pollenTypes: prefs.pollenTypes, severity: value });
  }

  if (!prefs && error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-sm w-full flex flex-col gap-3 text-center">
          <p className="text-red-600">{error}</p>
          <button
            onClick={loadPrefs}
            className="px-4 py-2 rounded-full border border-gray-300 hover:bg-gray-50 text-sm"
          >
            Opnieuw proberen
          </button>
        </div>
      </main>
    );
  }

  if (!prefs) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500">
        Laden…
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-6 py-8 flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center text-lg font-bold"
            >
              P
            </span>
            <h1 className="text-2xl font-bold text-gray-900">Voorkeuren</h1>
          </div>
          <Link
            href="/dashboard"
            className="px-3 py-1.5 text-sm rounded-full border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Dashboard
          </Link>
        </header>

        <p className="text-sm text-gray-600">
          Sessie:{" "}
          <code className="font-mono text-xs bg-white border border-gray-200 rounded px-1.5 py-0.5">
            {prefs.sessionId}
          </code>
        </p>

        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col gap-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">
              Pollensoorten
            </h2>
            <p className="text-xs text-gray-500">
              Selecteer waar je gevoelig voor bent.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {POLLEN_TYPES.map((t) => {
              const active = prefs.pollenTypes.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => togglePollen(t)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                    active
                      ? "bg-emerald-500 text-white border-emerald-500"
                      : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {POLLEN_LABELS[t]}
                </button>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col gap-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">
              Ernst van klachten
            </h2>
            <p className="text-xs text-gray-500">Optioneel.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={prefs.severity === null}
              onClick={() => setSeverity(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                prefs.severity === null
                  ? "bg-emerald-500 text-white border-emerald-500"
                  : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
              }`}
            >
              Weet ik niet
            </button>
            {SEVERITIES.map((s) => {
              const active = prefs.severity === s;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSeverity(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                    active
                      ? "bg-emerald-500 text-white border-emerald-500"
                      : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {SEVERITY_LABELS[s]}
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex items-center justify-between text-xs">
          <span aria-live="polite" className="text-gray-500">
            {saving ? "Opslaan…" : ""}
          </span>
          {error && <span className="text-red-600">{error}</span>}
        </div>
      </div>
    </main>
  );
}
