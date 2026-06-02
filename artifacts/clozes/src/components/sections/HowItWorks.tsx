import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Input Dimensions",
    description: "Share basic measurements: height, weight, and general body shape. Our AI establishes a baseline profile.",
    active: true
  },
  {
    num: "02",
    title: "Neural Analysis",
    description: "The Clozes Engine maps the garment's technical specs against your unique body geometry in 3D space.",
    active: false
  },
  {
    num: "03",
    title: "Predictive Fit",
    description: "Receive detailed comfort scores, tightness heatmaps, and a definitive size recommendation before you buy.",
    active: false
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-secondary/30 relative overflow-hidden" id="how-it-works">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
            >
              Intelligence <br /><span className="text-muted-foreground">In Motion.</span>
            </motion.h2>
            
            <div className="space-y-8 mt-12">
              {steps.map((step, idx) => (
                <motion.div 
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex gap-6 group cursor-default"
                >
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-mono text-sm border ${idx === 0 ? 'bg-primary/10 border-primary text-primary shadow-[0_0_15px_rgba(var(--primary),0.3)]' : 'border-border text-muted-foreground group-hover:border-primary/50 transition-colors'}`}>
                      {step.num}
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="w-[1px] h-full bg-border my-2 group-hover:bg-primary/30 transition-colors" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className={`text-xl font-semibold mb-2 ${idx === 0 ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground/80'}`}>{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative h-[600px] rounded-2xl border border-border bg-card overflow-hidden">
            {/* Simulated AI scanning visualization */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
            
            <motion.div 
              className="absolute left-0 right-0 h-[2px] bg-primary/80 shadow-[0_0_20px_rgba(var(--primary),0.8)]"
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-[400px] border border-primary/30 rounded-[100px] relative">
                <div className="absolute top-1/4 -left-4 w-8 h-[1px] bg-primary/50" />
                <div className="absolute top-1/4 left-full w-4 h-[1px] bg-primary/50" />
                <div className="absolute top-1/2 -left-8 w-12 h-[1px] bg-primary/50" />
                <div className="absolute top-1/2 left-full w-8 h-[1px] bg-primary/50" />
                
                <motion.div 
                  className="absolute inset-0 border-2 border-primary/20 rounded-[100px]"
                  animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>

            {/* Overlay UI elements */}
            <div className="absolute top-6 left-6 px-3 py-1 bg-background/80 backdrop-blur border border-border rounded text-xs font-mono text-primary flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              ANALYSIS_ACTIVE
            </div>
            
            <div className="absolute bottom-6 right-6 px-3 py-1 bg-background/80 backdrop-blur border border-border rounded text-xs font-mono text-muted-foreground flex flex-col gap-1">
              <span>VOL: 24,051cm³</span>
              <span>GEO: M-TYPE</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
