import React from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Hero } from "./components/sections/Hero";
import { Problem } from "./components/sections/Problem";
import { HowItWorks } from "./components/sections/HowItWorks";
import { FitDemo } from "./components/sections/FitDemo";
import { OutfitMatching } from "./components/sections/OutfitMatching";
import { B2B } from "./components/sections/B2B";
import { Future } from "./components/sections/Future";
import { Pricing } from "./components/sections/Pricing";
import { Waitlist } from "./components/sections/Waitlist";
import { Footer } from "./components/sections/Footer";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground dark selection:bg-primary/30">
      <Hero />
      <Problem />
      <HowItWorks />
      <FitDemo />
      <OutfitMatching />
      <B2B />
      <Future />
      <Pricing />
      <Waitlist />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={Home} />
            <Route>
              <div className="min-h-screen flex items-center justify-center bg-background text-foreground dark">
                <div className="text-center">
                  <h1 className="text-4xl font-bold">404</h1>
                  <p className="text-muted-foreground mt-2">Page not found</p>
                </div>
              </div>
            </Route>
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
