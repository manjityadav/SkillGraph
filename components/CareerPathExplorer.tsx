"use client";

import { useState } from "react";

interface Skill {
  name: string;
  category: string;
}

interface CareerPathExplorerProps {
  skills: Skill[];
}

export default function CareerPathExplorer({
  skills,
}: CareerPathExplorerProps) {
  const [selectedSkill, setSelectedSkill] = useState("");
  const [paths, setPaths] = useState<string[][]>([]);
  const [loading, setLoading] = useState(false);
  const [hasExplored, setHasExplored] = useState(false);
  const [error, setError] = useState("");

  async function explorePath() {
    if (!selectedSkill) {
      setError("Please select a starting skill.");
      return;
    }

    setLoading(true);
    setError("");
    setPaths([]);
    setHasExplored(false);

    try {
      const response = await fetch(
        `/api/career-path?skill=${encodeURIComponent(selectedSkill)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to explore career path");
      }

      setPaths(data.paths);
      setHasExplored(true);
    } catch (error) {
      console.error(error);
      setError("Something went wrong while exploring the learning path.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl shadow-2xl">

      {/* Background glow */}
      <div className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative p-6 md:p-8">

        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">

          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-purple-300">
              <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
              MULTI-HOP GRAPH TRAVERSAL
            </div>

            <h2 className="text-3xl font-bold tracking-tight">
              Career Path Explorer
            </h2>

            <p className="mt-3 leading-relaxed text-slate-400">
              Start from any skill and explore how technologies connect
              through multiple relationships in the graph.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-2xl">
            ⌘
          </div>

        </div>

        {/* Controls */}
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/50 p-4 md:p-5">

          <div className="flex flex-col gap-4 md:flex-row">

            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-slate-400">
                Starting skill
              </label>

              <select
                value={selectedSkill}
                onChange={(event) => {
                  setSelectedSkill(event.target.value);
                  setPaths([]);
                  setHasExplored(false);
                  setError("");
                }}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-4 text-white outline-none transition focus:border-purple-500"
              >
                <option value="">Choose where to start</option>

                {skills.map((skill) => (
                  <option key={skill.name} value={skill.name}>
                    {skill.name} — {skill.category}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={explorePath}
              disabled={loading}
              className="mt-auto rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Exploring graph..." : "Explore Path →"}
            </button>

          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Initial state */}
        {!hasExplored && !loading && !error && (
          <div className="mt-8 grid gap-4 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
              <p className="text-2xl">①</p>

              <h3 className="mt-4 font-semibold">
                Choose a skill
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Select any technology from your current skill graph.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
              <p className="text-2xl">②</p>

              <h3 className="mt-4 font-semibold">
                Traverse relationships
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                CognoDB follows connected nodes across multiple hops.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
              <p className="text-2xl">③</p>

              <h3 className="mt-4 font-semibold">
                Discover paths
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Explore possible learning journeys and technology connections.
              </p>
            </div>

          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/40 p-10 text-center">

            <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-purple-500 border-t-transparent" />

            <h3 className="font-semibold">
              Traversing the graph
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Finding connected skills across multiple hops...
            </p>

          </div>
        )}

        {/* No paths */}
        {hasExplored && !loading && paths.length === 0 && !error && (
          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/40 p-10 text-center">

            <div className="mb-4 text-4xl">
              ◎
            </div>

            <h3 className="text-xl font-semibold">
              No learning paths found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              There are currently no multi-hop paths mapped from this
              starting skill.
            </p>

          </div>
        )}

        {/* Results */}
        {hasExplored && paths.length > 0 && (
          <div className="mt-8">

            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

              <div>
                <p className="text-sm font-semibold tracking-wider text-emerald-400">
                  GRAPH EXPLORATION COMPLETE
                </p>

                <h3 className="mt-1 text-2xl font-bold">
                  Connected Learning Paths
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Starting from{" "}
                  <span className="font-medium text-blue-300">
                    {selectedSkill}
                  </span>
                </p>
              </div>

              <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                {paths.length} paths discovered
              </span>

            </div>

            <div className="grid gap-4">

              {paths.map((path, index) => (
                <div
                  key={`${path.join("-")}-${index}`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60 p-5 transition hover:border-purple-500/40"
                >

                  <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 opacity-60" />

                  <div className="mb-5 flex items-center justify-between">

                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-sm font-bold text-purple-300">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div>
                        <p className="font-semibold">
                          Learning Path {index + 1}
                        </p>

                        <p className="text-xs text-slate-500">
                          {path.length} connected nodes
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-400">
                      {path.length - 1} hops
                    </span>

                  </div>

                  <div className="flex flex-wrap items-center gap-2">

                    {path.map((skill, skillIndex) => {
                      const isFirst = skillIndex === 0;
                      const isLast = skillIndex === path.length - 1;

                      return (
                        <div
                          key={`${skill}-${skillIndex}`}
                          className="flex items-center gap-2"
                        >
                          <div
                            className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                              isFirst
                                ? "border-blue-500/40 bg-blue-500/10 text-blue-300"
                                : isLast
                                ? "border-purple-500/40 bg-purple-500/10 text-purple-300"
                                : "border-slate-700 bg-slate-900 text-slate-300"
                            }`}
                          >
                            {skill}
                          </div>

                          {skillIndex < path.length - 1 && (
                            <div className="flex items-center text-slate-600">
                              →
                            </div>
                          )}
                        </div>
                      );
                    })}

                  </div>

                </div>
              ))}

            </div>

          </div>
        )}

      </div>
    </section>
  );
}