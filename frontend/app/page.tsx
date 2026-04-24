"use client";

import { useCallback, useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

const POLLEN_TYPES = ["bomen", "grassen", "kruiden"] as const;
const SEVERITIES = ["mild", "matig", "ernstig"] as const;

type PollenType = (typeof POLLEN_TYPES)[number];
type Severity = (typeof SEVERITIES)[number];

const isSeverity = (v: string): v is Severity =>
  (SEVERITIES as readonly string[]).includes(v);

type Preferences = {
  sessionId: string;
  pollenTypes: PollenType[];
  severity: Severity | null;
};

type Editable = Pick<Preferences, "pollenTypes" | "severity">;

export default function Home() {
  const [prefs, setPrefs] = useState<Preferences | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadPrefs = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch(`${API}/api/preferences`, { credentials: "include" });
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
    }
  }

  function togglePollen(type: PollenType) {
    if (!prefs) return;
    const nextTypes = prefs.pollenTypes.includes(type)
      ? prefs.pollenTypes.filter((t) => t !== type)
      : [...prefs.pollenTypes, type];
    save({ pollenTypes: nextTypes, severity: prefs.severity });
  }

  function onSeverityChange(value: string) {
    if (!prefs) return;
    const next: Severity | null =
      value === "" ? null : isSeverity(value) ? value : null;
    save({ pollenTypes: prefs.pollenTypes, severity: next });
  }

  if (!prefs && error) {
    return (
      <main className="max-w-xl mx-auto p-10">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={loadPrefs}
          className="px-4 py-2 rounded border border-gray-400 hover:bg-gray-100"
        >
          Opnieuw proberen
        </button>
      </main>
    );
  }

  if (!prefs) {
    return <main className="max-w-xl mx-auto p-10">Laden…</main>;
  }

  return (
    <main className="max-w-xl mx-auto p-10">
      <h1 className="text-2xl font-bold mb-4">Pollen voorkeuren</h1>
      <p className="text-sm text-gray-600 mb-6">
        Session id: <code className="font-mono">{prefs.sessionId}</code>
      </p>

      <fieldset className="mb-6 border border-gray-300 rounded p-4">
        <legend className="text-sm font-semibold px-1">
          Type pollen (meerdere mogelijk)
        </legend>
        {POLLEN_TYPES.map((t) => (
          <label key={t} className="block my-1">
            <input
              type="checkbox"
              checked={prefs.pollenTypes.includes(t)}
              onChange={() => togglePollen(t)}
              className="mr-2"
            />
            {t}
          </label>
        ))}
      </fieldset>

      <fieldset className="mb-6 border border-gray-300 rounded p-4">
        <legend className="text-sm font-semibold px-1">Ernst</legend>
        <select
          value={prefs.severity ?? ""}
          onChange={(e) => onSeverityChange(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1"
        >
          <option value="">— weet ik niet —</option>
          {SEVERITIES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </fieldset>

      {error && <p className="text-red-600">{error}</p>}
    </main>
  );
}
