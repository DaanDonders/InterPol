"use client";

import Link from "next/link";
import MapComponent from "../components/MapComponent";

const TODAY = new Date().toLocaleDateString("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
});

export default function Dashboard() {
    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col gap-6">
                <header className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span
                            aria-hidden
                            className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center text-lg font-bold"
                        >
                            P
                        </span>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Pollen dashboard
                            </h1>
                            <p className="text-xs text-gray-500 capitalize">
                                {TODAY}
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/"
                        className="px-3 py-1.5 text-sm rounded-full border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                    >
                        Voorkeuren
                    </Link>
                </header>

                <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col gap-4">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Pollenkaart Nederland
                        </h2>
                        <p className="text-xs text-gray-500">
                            Live pollendata, ververst elke 15 minuten
                        </p>
                    </div>
                    <MapComponent />
                </section>

                <p className="text-xs text-gray-500 text-center">
                    Gegevens via{" "}
                    <a
                        className="underline hover:text-gray-700"
                        href="https://open-meteo.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Open-Meteo Air Quality
                    </a>
                    .
                </p>
            </div>
        </main>
    );
}
