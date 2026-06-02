import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Loader2, RefreshCcw } from "lucide-react";

const garments = [
  { label: "Classic Denim Jacket", image: "/images/garment-jacket.png" },
  { label: "Oxford Cotton Shirt", image: "/images/garment-shirt.png" },
  { label: "Slim Fit Chinos", image: "/images/garment-jeans.png" },
];

export function FitDemo() {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [form, setForm] = useState({
    item: garments[0].label,
    height: "180",
    weight: "75",
    build: "Athletic",
  });

  const selectedGarment = garments.find((g) => g.label === form.item) ?? garments[0];

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setStep(2);
    }, 2500);
  };

  return (
    <section className="py-24 px-6 relative" id="demo">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Live Fit Intelligence</h2>
          <p className="text-muted-foreground">Test the Clozes engine. Select a garment and input basic metrics.</p>
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden relative glow-border shadow-2xl shadow-primary/5">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Garment preview column */}
            <div className="lg:col-span-2 bg-secondary/30 relative overflow-hidden min-h-[300px] lg:min-h-auto">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedGarment.image}
                  src={selectedGarment.image}
                  alt={selectedGarment.label}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1 font-mono">Selected</div>
                <div className="text-sm font-medium text-foreground">{selectedGarment.label}</div>
              </div>
            </div>

            {/* Controls / results column */}
            <div className="lg:col-span-3 p-6 md:p-8">
              <AnimatePresence mode="wait">
                {step === 1 && !isAnalyzing && (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest block mb-2">Target Garment</label>
                        <select
                          data-testid="select-garment"
                          className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors appearance-none"
                          value={form.item}
                          onChange={(e) => setForm({ ...form, item: e.target.value })}
                        >
                          {garments.map((g) => (
                            <option key={g.label}>{g.label}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest block mb-2">Body Build</label>
                        <select
                          data-testid="select-build"
                          className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors appearance-none"
                          value={form.build}
                          onChange={(e) => setForm({ ...form, build: e.target.value })}
                        >
                          {["Athletic", "Slim", "Average", "Broad"].map((b) => (
                            <option key={b}>{b}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest block mb-2">Height (cm)</label>
                        <input
                          type="number"
                          data-testid="input-height"
                          value={form.height}
                          onChange={(e) => setForm({ ...form, height: e.target.value })}
                          className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest block mb-2">Weight (kg)</label>
                        <input
                          type="number"
                          data-testid="input-weight"
                          value={form.weight}
                          onChange={(e) => setForm({ ...form, weight: e.target.value })}
                          className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>

                    <button
                      data-testid="button-analyze-fit"
                      onClick={handleAnalyze}
                      className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 glow-effect"
                    >
                      <Activity className="w-5 h-5" />
                      Run Fit Analysis
                    </button>
                  </motion.div>
                )}

                {isAnalyzing && (
                  <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-16 flex flex-col items-center justify-center space-y-6">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                    <div className="text-center">
                      <h3 className="text-xl font-medium mb-2">Analyzing Geometry…</h3>
                      <p className="text-sm text-muted-foreground font-mono">Mapping {form.item} → {form.build} profile</p>
                    </div>
                    <div className="w-64 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div className="h-full bg-primary" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2.5, ease: "easeInOut" }} />
                    </div>
                  </motion.div>
                )}

                {step === 2 && !isAnalyzing && (
                  <motion.div key="results" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
                    <div className="flex justify-between items-start border-b border-border pb-5">
                      <div>
                        <h3 className="text-xl font-bold">{form.item}</h3>
                        <p className="text-sm text-muted-foreground mt-0.5">{form.height}cm · {form.weight}kg · {form.build}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-4xl font-bold text-primary">89%</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-widest">Fit Match</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {[
                          { label: "Comfort Score", val: 82 },
                          { label: "Mobility Index", val: 91 },
                        ].map((m) => (
                          <div key={m.label}>
                            <div className="flex justify-between text-sm mb-1.5">
                              <span className="text-muted-foreground">{m.label}</span>
                              <span className="font-mono">{m.val}/100</span>
                            </div>
                            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                              <motion.div className="h-full bg-primary" initial={{ width: 0 }} animate={{ width: `${m.val}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
                            </div>
                          </div>
                        ))}

                        <div className="pt-2 space-y-2">
                          {[
                            { label: "Chest Tightness", value: "Medium", color: "text-amber-500 dark:text-amber-400" },
                            { label: "Shoulder Range", value: "Optimal", color: "text-emerald-600 dark:text-emerald-400" },
                            { label: "Sleeve Length", value: "Perfect", color: "text-emerald-600 dark:text-emerald-400" },
                          ].map((row) => (
                            <div key={row.label} className="flex justify-between items-center text-sm py-2 border-b border-border/50">
                              <span className="text-muted-foreground">{row.label}</span>
                              <span className={`font-medium ${row.color}`}>{row.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-secondary/30 rounded-xl p-5 border border-border flex flex-col justify-center text-center">
                        <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Recommended Size</div>
                        <div className="text-5xl font-bold mb-3">Medium</div>
                        <p className="text-xs text-muted-foreground mb-5">Based on a 94% confidence threshold for your body geometry.</p>
                        <button
                          data-testid="button-reset-analysis"
                          onClick={() => setStep(1)}
                          className="text-sm text-primary hover:text-primary/80 transition-colors flex items-center justify-center gap-2"
                        >
                          <RefreshCcw className="w-4 h-4" />
                          Run Another Analysis
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
