"use client";

import CareerPathExplorer from "@/components/CareerPathExplorer";
import { useEffect, useState } from "react";

interface Skill {
  name: string;
  category: string;
}

interface Role {
  name: string;
  level: string;
}

interface MissingSkill {
  name: string;
  category: string;
}

export default function Home() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [targetRole, setTargetRole] = useState("");

  const [missingSkills, setMissingSkills] = useState<MissingSkill[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOptions() {
      try {
        const response = await fetch("/api/options");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load options");
        }

        setSkills(data.skills);
        setRoles(data.roles);
      } catch (error) {
        console.error(error);
        setError("Unable to load skills and roles.");
      } finally {
        setLoadingOptions(false);
      }
    }

    fetchOptions();
  }, []);

  function toggleSkill(skillName: string) {
    setSelectedSkills((previous) => {
      if (previous.includes(skillName)) {
        return previous.filter((skill) => skill !== skillName);
      }

      return [...previous, skillName];
    });

    setHasAnalyzed(false);
    setMissingSkills([]);
  }

  async function analyzeSkillGap() {
    if (!targetRole) {
      setError("Please select a target role before analyzing.");
      return;
    }

    setError("");
    setAnalyzing(true);
    setMissingSkills([]);
    setHasAnalyzed(false);

    try {
      const response = await fetch("/api/skill-gap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          targetRole,
          currentSkills: selectedSkills,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setMissingSkills(data.missingSkills);
      setHasAnalyzed(true);
    } catch (error) {
      console.error(error);
      setError("Something went wrong while analyzing your skills.");
    } finally {
      setAnalyzing(false);
    }
  }

  if (loadingOptions) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-5" />

          <h2 className="text-xl font-semibold">
            Loading SkillGraph
          </h2>

          <p className="text-slate-400 mt-2">
            Connecting to your career graph...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full" />

        <div className="absolute top-[400px] right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-8 md:px-10 md:py-12">

        {/* Navbar */}

        <nav className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/20">
              S
            </div>

            <div>
              <h2 className="font-bold text-lg">SkillGraph</h2>

              <p className="text-xs text-slate-500">
                Graph-powered career intelligence
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-sm text-slate-400">

            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

            CognoDB Connected
          </div>
        </nav>


        {/* Hero */}

        <section className="text-center max-w-4xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm mb-6">

            <span className="w-2 h-2 rounded-full bg-blue-400" />

            GRAPH-POWERED CAREER INTELLIGENCE

          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">

            Discover your

            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              next learning path.
            </span>

          </h1>

          <p className="text-lg md:text-xl text-slate-400 mt-6 max-w-2xl mx-auto leading-relaxed">

            Explore relationships between skills, technologies and career
            roles. Find exactly what you need to learn to reach your next
            professional goal.

          </p>

        </section>


        {/* Stats */}

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">

          <div className="bg-slate-900/70 backdrop-blur border border-slate-800 rounded-2xl p-5">
            <p className="text-2xl font-bold text-blue-400">
              {skills.length}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Skills mapped
            </p>
          </div>

          <div className="bg-slate-900/70 backdrop-blur border border-slate-800 rounded-2xl p-5">
            <p className="text-2xl font-bold text-purple-400">
              {roles.length}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Career roles
            </p>
          </div>

          <div className="bg-slate-900/70 backdrop-blur border border-slate-800 rounded-2xl p-5">
            <p className="text-2xl font-bold text-emerald-400">
              {selectedSkills.length}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Your skills
            </p>
          </div>

          <div className="bg-slate-900/70 backdrop-blur border border-slate-800 rounded-2xl p-5">
            <p className="text-2xl font-bold text-pink-400">
              {targetRole ? "1" : "0"}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Target selected
            </p>
          </div>

        </section>


        {/* Main Analyzer */}

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8">


          {/* Skills */}

          <section className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">

            <div className="flex items-start justify-between mb-8">

              <div>

                <p className="text-blue-400 text-sm font-semibold tracking-wider mb-2">
                  STEP 01
                </p>

                <h2 className="text-3xl font-bold">
                  What do you know?
                </h2>

                <p className="text-slate-400 mt-2">
                  Select all the technologies and concepts you already know.
                </p>

              </div>

              <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold">
                {selectedSkills.length}
              </div>

            </div>


            {/* Selected Skills */}

            {selectedSkills.length > 0 && (

              <div className="mb-6">

                <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">
                  Selected skills
                </p>

                <div className="flex flex-wrap gap-2">

                  {selectedSkills.map((skill) => (

                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className="px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-sm hover:bg-red-500/10 hover:border-red-500/30 transition"
                    >
                      {skill} ×
                    </button>

                  ))}

                </div>

              </div>

            )}


            {/* Skill Grid */}

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

              {skills.map((skill) => {

                const isSelected = selectedSkills.includes(skill.name);

                return (

                  <button
                    key={skill.name}
                    onClick={() => toggleSkill(skill.name)}
                    className={`group relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-blue-500 bg-blue-500/15 shadow-lg shadow-blue-500/10"
                        : "border-slate-800 bg-slate-950/50 hover:border-slate-600 hover:-translate-y-0.5"
                    }`}
                  >

                    {isSelected && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-xs">
                        ✓
                      </div>
                    )}

                    <p className="font-semibold pr-6">
                      {skill.name}
                    </p>

                    <p className="text-xs text-slate-500 mt-2">
                      {skill.category}
                    </p>

                  </button>

                );
              })}

            </div>

          </section>


          {/* Analysis Panel */}

          <section className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl h-fit lg:sticky lg:top-6">

            <p className="text-purple-400 text-sm font-semibold tracking-wider mb-2">
              STEP 02
            </p>

            <h2 className="text-3xl font-bold">
              Choose your goal
            </h2>

            <p className="text-slate-400 mt-2 mb-8">
              Select the role you want to prepare for.
            </p>


            <label className="block text-sm text-slate-400 mb-2">
              Target role
            </label>

            <select
              value={targetRole}
              onChange={(event) => {
                setTargetRole(event.target.value);
                setHasAnalyzed(false);
                setMissingSkills([]);
              }}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 outline-none focus:border-purple-500 transition"
            >
              <option value="">Choose a career role</option>

              {roles.map((role) => (
                <option key={role.name} value={role.name}>
                  {role.name} — {role.level}
                </option>
              ))}

            </select>


            {/* Analyze Button */}

            <button
              onClick={analyzeSkillGap}
              disabled={analyzing}
              className="w-full mt-5 rounded-xl p-4 font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-blue-600/20"
            >
              {analyzing
                ? "Analyzing your graph..."
                : "Analyze Skill Gap →"}
            </button>


            {error && (

              <div className="mt-5 border border-red-500/30 bg-red-500/10 p-4 rounded-xl text-red-300 text-sm">
                {error}
              </div>

            )}


            {/* Before Analysis */}

            {!hasAnalyzed && !error && (

              <div className="mt-8 border border-dashed border-slate-700 rounded-2xl p-6 text-center">

                <div className="text-3xl mb-3">
                  ◎
                </div>

                <p className="font-medium">
                  Ready to analyze
                </p>

                <p className="text-sm text-slate-500 mt-2">
                  Select your skills and target role to discover your learning gaps.
                </p>

              </div>

            )}


            {/* Results */}

            {hasAnalyzed && (

              <div className="mt-8">

                {missingSkills.length > 0 ? (

                  <>
                    <div className="flex justify-between items-end mb-5">

                      <div>

                        <p className="text-sm text-slate-500">
                          GRAPH ANALYSIS COMPLETE
                        </p>

                        <h3 className="text-2xl font-bold mt-1">
                          Skills to learn
                        </h3>

                      </div>

                      <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/20 text-purple-300 text-sm">
                        {missingSkills.length} missing
                      </span>

                    </div>


                    <div className="space-y-3">

                      {missingSkills.map((skill, index) => (

                        <div
                          key={skill.name}
                          className="group flex items-center gap-4 bg-slate-950/70 border border-slate-800 hover:border-purple-500/40 rounded-xl p-4 transition"
                        >

                          <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-300 font-bold text-sm">
                            {String(index + 1).padStart(2, "0")}
                          </div>

                          <div>

                            <p className="font-semibold">
                              {skill.name}
                            </p>

                            <p className="text-sm text-slate-500">
                              {skill.category}
                            </p>

                          </div>

                        </div>

                      ))}

                    </div>
                  </>

                ) : (

                  <div className="border border-emerald-500/20 bg-emerald-500/5 rounded-2xl p-6 text-center">

                    <div className="text-4xl mb-3">
                      🎉
                    </div>

                    <h3 className="text-xl font-bold text-emerald-400">
                      You're ready!
                    </h3>

                    <p className="text-slate-400 text-sm mt-2">
                      You already have all the mapped skills for this role.
                    </p>

                  </div>

                )}

              </div>

            )}

          </section>

        </div>


        {/* Career Path Explorer */}

        <div className="mt-10">

          <div className="mb-5">

            <p className="text-purple-400 text-sm font-semibold tracking-wider">
              STEP 03
            </p>

            <h2 className="text-3xl font-bold mt-2">
              Explore the graph
            </h2>

            <p className="text-slate-400 mt-2">
              Follow multi-hop relationships between technologies and discover possible learning paths.
            </p>

          </div>

          <CareerPathExplorer skills={skills} />

        </div>


        {/* Footer */}

        <footer className="mt-16 pt-8 border-t border-slate-800 text-center text-sm text-slate-600">

          SkillGraph · Powered by Next.js + CognoDB Graph Database

        </footer>

      </div>
    </main>
  );
}