import React from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";

export function OutfitMatching() {
  const matches = [
    { type: "Top", name: "Oxford Cotton Shirt", match: "94%" },
    { type: "Bottom", name: "Slim Fit Chinos", match: "88%" },
    { type: "Footwear", name: "Minimalist Sneakers", match: "97%" }
  ];

  return (
    <section className="py-24 px-6 border-t border-border/50 bg-background relative overflow-hidden">
      <div className="absolute -left-1/4 top-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        <div className="w-full lg:w-1/2 order-2 lg:order-1 relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-6 h-[200px] flex flex-col justify-between"
              >
                <div className="text-xs text-muted-foreground uppercase">Base Item</div>
                <div>
                  <div className="text-lg font-medium">Classic Denim Jacket</div>
                  <div className="text-sm text-muted-foreground mt-1">Size M • Indigo</div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-secondary/20 border border-primary/20 rounded-xl p-6 glow-border"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-4 h-4 text-primary" />
                  <span className="text-xs text-primary font-mono uppercase">AI Suggestions</span>
                </div>
                <div className="space-y-4">
                  {matches.map((item, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <div>
                        <div className="text-xs text-muted-foreground">{item.type}</div>
                        <div className="text-sm font-medium">{item.name}</div>
                      </div>
                      <div className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                        {item.match}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="space-y-4 pt-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-card border border-border rounded-xl p-6 h-[250px] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div className="text-xs text-muted-foreground uppercase">Style Profile</div>
                  <div>
                    <div className="text-2xl font-light italic mb-2">"Smart Casual"</div>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-[10px] px-2 py-1 rounded-full border border-border">Weekend</span>
                      <span className="text-[10px] px-2 py-1 rounded-full border border-border">Spring/Fall</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <motion.h2 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Context-Aware <br /><span className="text-muted-foreground">Wardrobe Assembly.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Fit is only half the equation. Our engine understands style taxonomy, color theory, and seasonal appropriateness to build complete, cohesive outfits around any single item.
          </motion.p>
          <motion.ul 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4 text-muted-foreground"
          >
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
              Proportions matched across layers
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
              Color palette compatibility scoring
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
              Personal style preference weighting
            </li>
          </motion.ul>
        </div>

      </div>
    </section>
  );
}
