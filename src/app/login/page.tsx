
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { signInWithEmailAndPassword, signInWithPopup, onAuthStateChanged } from "firebase/auth";
import { auth, googleProvider, isConfigValid } from "@/lib/firebase";
import { Zap, Mail, Lock, LogIn, ChevronLeft, Loader2, UserCheck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // If real user is found, clear demo flag
        localStorage.removeItem("disciplinex_demo_mode");
        router.push("/dashboard");
      } else {
        setCheckingAuth(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConfigValid) {
      toast({
        variant: "destructive",
        title: "Configuration Missing",
        description: "Firebase API Key is missing. Please use Demo Mode or set up environment variables.",
      });
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Welcome Back",
        description: "Successfully signed in.",
      });
    } catch (error: any) {
      console.error("Login error:", error);
      let message = "Invalid credentials. Please try again.";
      if (error.code === 'auth/user-not-found') message = "No user found with this email.";
      if (error.code === 'auth/wrong-password') message = "Incorrect password.";
      if (error.code === 'auth/invalid-email') message = "Invalid email format.";
      
      toast({
        variant: "destructive",
        title: "Sign In Failed",
        description: message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!isConfigValid) {
      toast({
        variant: "destructive",
        title: "Configuration Missing",
        description: "Firebase is not configured. Google Sign-In requires a real project.",
      });
      return;
    }

    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Google Auth Error:", error);
      toast({
        variant: "destructive",
        title: "Google Login Failed",
        description: error.message || "Please ensure Google Auth is enabled in Firebase Console.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    // Set a flag to bypass auth check in dashboard
    localStorage.setItem("disciplinex_demo_mode", "true");
    toast({
      title: "Demo Mode Active",
      description: "Entering dashboard with guest privileges.",
    });
    router.push("/dashboard");
  };

  if (checkingAuth) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background p-6">
      <header className="flex items-center mb-8">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => router.push("/")}
          className="rounded-full hover:bg-white/5"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
      </header>

      <main className="flex-1 flex flex-col max-w-sm mx-auto w-full">
        {!isConfigValid && (
          <Alert variant="destructive" className="mb-6 rounded-2xl bg-destructive/10 border-destructive/20">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Firebase Not Connected</AlertTitle>
            <AlertDescription className="text-xs">
              Real authentication requires API keys. Use <strong>Demo Mode</strong> to explore.
            </AlertDescription>
          </Alert>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 border border-primary/20">
            <Zap className="w-8 h-8 text-primary fill-primary/20" />
          </div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Access Matrix</h1>
          <p className="text-muted-foreground mt-1 font-medium italic text-sm">Continue your transformation</p>
        </motion.div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="warrior@disciplinex.com"
                className="pl-10 h-12 rounded-xl bg-card border-white/5 focus-visible:ring-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="pl-10 h-12 rounded-xl bg-card border-white/5 focus-visible:ring-primary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <Button 
            type="submit" 
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
            disabled={loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Sign In"}
            {!loading && <LogIn className="ml-2 w-4 h-4" />}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-white/5" />
          </div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
            <span className="bg-background px-4 text-muted-foreground">Or</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            variant="outline"
            className="h-12 rounded-xl border-white/10 glass w-full"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Sign in with Google
          </Button>
          <Button
            variant="outline"
            className="h-12 rounded-xl border-primary/20 bg-primary/5 text-primary font-bold hover:bg-primary/10"
            onClick={handleDemoLogin}
          >
            <UserCheck className="mr-2 w-4 h-4" />
            Try Demo Mode
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          New warrior?{" "}
          <button onClick={() => router.push("/signup")} className="text-primary font-bold underline-offset-4 hover:underline">
            Join the Matrix
          </button>
        </p>
      </main>
    </div>
  );
}
