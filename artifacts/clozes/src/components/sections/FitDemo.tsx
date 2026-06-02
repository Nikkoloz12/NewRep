import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Activity, Loader2, RefreshCcw } from "lucide-react";

export function FitDemo() {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [form, setForm] = useState({
    item: "Classic Denim Jacket",
    height: "180",
    weight: "75",
    build: "Athletic"
  });

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setStep(2);
    }, 2500);
  };

  return (
    <section className="py-24 px-6 relative" id="demo">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Live Fit Intelligence</h2>
          <p className="text-muted-foreground">Test the Clozes engine. Select a garment and input basic metrics.</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-1 overflow-hidden relative glow-border shadow-2xl shadow-primary/5">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          
          <div className="bg-background rounded-xl p-6 md:p-10 relative">
            <AnimatePresence mode="wait">
              {step === 1 && !isAnalyzing && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <label className="text-sm font-medium text-muted-foreground block">Target Garment</label>
                      <select 
                        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors appearance-none"
                        value={form.item}
                        onChange={(e) => setForm({...form, item: e.target.value})}
                      >
                        <option>Classic Denim Jacket</option>
                        <option>Oxford Cotton Shirt</option>
                        <option>Slim Fit Chinos</option>
                      </select>
                    </div>
                    
                    <div className="space-y-4">
                      <label className="text-sm font-medium text-muted-foreground block">Body Build</label>
                      <select 
                        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors appearance-none"
                        value={form.build}
                        onChange={(e) => setForm({...form, build: e.target.value})}
                      >
                        <option>Athletic</option>
                        <option>Slim</option>
                        <option>Average</option>
                        <option>Broad</option>
                      </select>
                    </div>

                    <div className="space-y-4">
                      <label className="text-sm font-medium text-muted-foreground block">Height (cm)</label>
                      <input 
                        type="number" 
                        value={form.height}
                        onChange={(e) => setForm({...form, height: e.target.value})}
                        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="text-sm font-medium text-muted-foreground block">Weight (kg)</label>
                      <input 
                        type="number"
                        value={form.weight}
                        onChange={(e) => setForm({...form, weight: e.target.value})}
                        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="pt-6">
                    <button 
                      onClick={handleAnalyze}
                      className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <Activity className="w-5 h-5" />
                      Run Fit Analysis
                    </button>
                  </div>
                </motion.div>
              )}

              {isAnalyzing && (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-20 flex flex-col items-center justify-center space-y-6"
                >
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <div className="text-center">
                    <h3 className="text-xl font-medium mb-2">Analyzing Geometry...</h3>
                    <p className="text-sm text-muted-foreground font-mono">Mapping {form.item} dimensions to {form.build} profile</p>
                  </div>
                  <div className="w-64 h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2.5, ease: "easeInOut" }}
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && !isAnalyzing && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <div className="flex justify-between items-start border-b border-border pb-6">
                    <div>
                      <h3 className="text-2xl font-bold">{form.item}</h3>
                      <p className="text-muted-foreground">Profile: {form.height}cm / {form.weight}kg / {form.build}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-primary">89%</div>
                      <div className="text-sm text-muted-foreground uppercase tracking-wide">Fit Match</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Comfort Score</span>
                          <span className="font-mono">82/100</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-white w-[82%]" />
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Mobility Index</span>
                          <span className="font-mono">91/100</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-white w-[91%]" />
                        </div>
                      </div>

                      <div className="pt-4 space-y-3">
                        <div className="flex justify-between items-center text-sm py-2 border-b border-border/50">
                          <span className="text-muted-foreground">Chest Tightness</span>
                          <span className="text-yellow-400 font-medium">Medium</span>
                        </div>
                        <div className="flex justify-between items-center text-sm py-2 border-b border-border/50">
                          <span className="text-muted-foreground">Shoulder Range</span>
                          <span className="text-green-400 font-medium">Optimal</span>
                        </div>
                        <div className="flex justify-between items-center text-sm py-2 border-b border-border/50">
                          <span className="text-muted-foreground">Sleeve Length</span>
                          <span className="text-green-400 font-medium">Perfect</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-secondary/30 rounded-xl p-6 border border-border flex flex-col justify-center text-center">
                      <div className="text-sm text-muted-foreground uppercase tracking-widest mb-2">Recommended Size</div>
                      <div className="text-6xl font-bold mb-4 text-foreground">Medium</div>
                      <p className="text-sm text-muted-foreground mb-6">Based on a 94% confidence threshold for your body geometry.</p>
                      
                      <button 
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
    </section>
  );
}
