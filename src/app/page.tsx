
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      // Artificial splash delay for aesthetic effect
      const timer = setTimeout(() => setLoading(false), 1500);
      return () => clearTimeout(timer);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center shadow-[0_0_50px_rgba(190,242,100,0.3)]">
            <Zap className="w-12 h-12 text-primary-foreground fill-primary-foreground" />
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-10px] border-2 border-dashed border-primary/20 rounded-full" 
          />
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <h1 className="text-3xl font-headline font-bold tracking-tighter">DisciplineX</h1>
          <p className="text-muted-foreground mt-2 font-medium">Build the beast within.</p>
        </motion.div>
      </div>
    );
  }

  // If user is already logged in, the useEffect will handle the push. 
  // We return null here to avoid rendering the landing page briefly.
  if (user) return null;

  return (
    <div className="flex flex-col min-h-screen bg-background relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[80%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 max-w-sm"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs font-semibold text-primary">
            <ShieldCheck className="w-3 h-3" />
            ELITE TRANSFORMATION PLATFORM
          </div>
          
          <h1 className="text-5xl font-headline font-bold leading-[0.9] tracking-tight">
            MASTER YOUR <span className="text-primary italic">ROUTINE.</span>
          </h1>
          
          <p className="text-muted-foreground text-lg">
            High-protein diet, strict workout, and life-changing discipline. 
            <span className="block mt-2 font-semibold text-foreground italic">তোমার লক্ষ্য, আমাদের পথ।</span>
          </p>

          <div className="flex flex-col gap-3 pt-4">
            <Button 
              size="lg" 
              className="w-full h-14 text-lg font-headline font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground group"
              onClick={() => router.push("/signup")}
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full h-14 text-lg font-headline font-semibold rounded-2xl border-white/10 glass"
              onClick={() => router.push("/login")}
            >
              Sign In
            </Button>
          </div>
        </motion.div>
      </main>

      <footer className="p-8 text-center text-xs text-muted-foreground font-medium">
        &copy; 2026 DisciplineX Labs. Premium Discipline App.
      </footer>
    </div>
  );
}
