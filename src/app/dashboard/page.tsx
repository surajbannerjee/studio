
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { 
  Zap, Flame, Droplets, Dumbbell, CigaretteOff, 
  Moon, Sun, Sunrise, Sunset, CheckCircle2, 
  LayoutDashboard, User, Plus, TrendingUp, Utensils, 
  ArrowUpRight, Info, LogOut, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { generateMotivationQuote } from "@/ai/flows/daily-motivation-quote-generation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from "recharts";

const MOCK_TRANSFORMATION_DATA = [
  { week: "W1", weight: 92 },
  { week: "W2", weight: 90.5 },
  { week: "W3", weight: 89 },
  { week: "W4", weight: 88.2 },
  { week: "W5", weight: 86.5 },
];

const MOCK_HABITS = {
  morning: [
    { id: "h1", title: "Wake up at 5 AM", time: "5:00 AM", icon: Sunrise },
    { id: "h2", title: "Drink Water", time: "5:10 AM", icon: Droplets },
    { id: "h3", title: "Bodyweight Workout", time: "5:30 AM", icon: Dumbbell },
    { id: "h4", title: "Meditation", time: "6:30 AM", icon: Moon },
  ],
  day: [
    { id: "h5", title: "High Protein Meal", icon: Utensils },
    { id: "h6", title: "No Junk Food", icon: ShieldCheck },
    { id: "h7", title: "Practice/Study", icon: Zap },
  ],
  night: [
    { id: "h8", title: "Sleep before 11 PM", time: "11:00 PM", icon: Sunset },
    { id: "h9", title: "No Phone in bed", icon: CigaretteOff },
  ]
};

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [greeting, setGreeting] = useState("");
  const [quote, setQuote] = useState("");
  const [activeTab, setActiveTab] = useState("routine");
  const [waterIntake, setWaterIntake] = useState(65);
  const [smokingCount, setSmokingCount] = useState(2);
  const [completedHabits, setCompletedHabits] = useState<string[]>([]);
  const [isMorning, setIsMorning] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUser(u);
        loadMotivation(u.displayName || "Warrior");
      } else {
        router.push("/login");
      }
    });

    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
    setIsMorning(hour < 12);

    return () => unsubscribe();
  }, []);

  const loadMotivation = async (name: string) => {
    try {
      const res = await generateMotivationQuote({
        currentStreak: 12,
        fatLossProgressPercentage: 35,
        smokingReductionCount: 2,
        waterIntakePercentage: 65,
        goals: ["Lose belly fat", "Remove chest fat"],
        isMorning: new Date().getHours() < 12
      });
      setQuote(res.quote);
    } catch (e) {
      setQuote("Keep pushing forward. তোমার চেষ্টা বৃথা যাবে না।");
    }
  };

  const toggleHabit = (id: string) => {
    setCompletedHabits(prev => 
      prev.includes(id) ? prev.filter(h => h !== id) : [...prev, id]
    );
    // Haptic simulation animation logic could be here
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  const totalHabitsCount = Object.values(MOCK_HABITS).flat().length;
  const progressPercent = Math.round((completedHabits.length / totalHabitsCount) * 100);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24 font-body select-none">
      {/* Top Header */}
      <header className="p-6 pt-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-muted-foreground font-medium text-sm flex items-center gap-2">
              {isMorning ? <Sunrise className="w-4 h-4 text-primary" /> : <Sunset className="w-4 h-4 text-primary" />}
              {greeting}, {user?.displayName?.split(' ')[0] || "Warrior"}
            </h3>
            <h1 className="text-2xl font-headline font-bold">DisciplineX Matrix</h1>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout} className="rounded-2xl glass border-white/5">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>

        {/* Motivational Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden rounded-3xl p-6 glass border-primary/20 bg-gradient-to-br from-primary/10 via-background to-secondary/10"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap className="w-16 h-16 text-primary fill-primary" />
          </div>
          <p className="text-lg font-headline font-semibold leading-snug italic relative z-10">
            "{quote}"
          </p>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-bold text-primary uppercase tracking-widest">
              <Flame className="w-3 h-3 fill-primary" /> 12 Day Streak
            </div>
            <div className="text-xs text-muted-foreground font-medium">
              Daily Wisdom • GenAI
            </div>
          </div>
        </motion.div>
      </header>

      {/* Main Content Area */}
      <main className="px-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="rounded-3xl glass border-white/5 overflow-hidden">
            <CardContent className="p-5 flex flex-col justify-between h-full space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <span className="text-[10px] font-bold text-primary">+2.4%</span>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Weight</p>
                <h4 className="text-2xl font-headline font-bold">86.5 <span className="text-xs text-muted-foreground">kg</span></h4>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-3xl glass border-white/5 overflow-hidden">
            <CardContent className="p-5 flex flex-col justify-between h-full space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Droplets className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-[10px] font-bold text-secondary">8/12 glasses</span>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Hydration</p>
                <h4 className="text-2xl font-headline font-bold">65 <span className="text-xs text-muted-foreground">%</span></h4>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Selection */}
        <Tabs defaultValue="routine" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full h-14 bg-card rounded-2xl p-1 border border-white/5">
            <TabsTrigger value="routine" className="flex-1 rounded-xl font-headline font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Routine</TabsTrigger>
            <TabsTrigger value="health" className="flex-1 rounded-xl font-headline font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Health</TabsTrigger>
            <TabsTrigger value="analytics" className="flex-1 rounded-xl font-headline font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Data</TabsTrigger>
          </TabsList>

          <TabsContent value="routine" className="mt-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Daily Routine Checklist */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-headline font-bold">Daily Protocol</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-muted-foreground">{progressPercent}% Done</span>
                  <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      className="h-full bg-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Habit Sections */}
              {Object.entries(MOCK_HABITS).map(([section, habits]) => (
                <div key={section} className="space-y-3">
                  <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">{section}</h3>
                  <div className="space-y-3">
                    {habits.map((habit) => (
                      <motion.div
                        key={habit.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleHabit(habit.id)}
                        className={`flex items-center gap-4 p-4 rounded-3xl border transition-all duration-300 ${
                          completedHabits.includes(habit.id) 
                            ? 'bg-primary/10 border-primary/40' 
                            : 'bg-card border-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${
                          completedHabits.includes(habit.id) ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                        }`}>
                          <habit.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-semibold text-sm transition-all ${
                            completedHabits.includes(habit.id) ? 'text-primary line-through opacity-70' : ''
                          }`}>
                            {habit.title}
                          </h4>
                          {habit.time && <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">{habit.time}</p>}
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          completedHabits.includes(habit.id) ? 'bg-primary border-primary' : 'border-white/20'
                        }`}>
                          {completedHabits.includes(habit.id) && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="health" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Water Tracker Animated */}
            <Card className="rounded-3xl glass border-white/5 overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-headline font-bold text-lg">Water Intake</h3>
                    <p className="text-sm text-muted-foreground">Keep it flowing.</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-secondary">{waterIntake}%</span>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Goal 3L</p>
                  </div>
                </div>
                <div className="relative h-40 bg-muted/20 rounded-2xl overflow-hidden border border-white/5">
                  <motion.div 
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    style={{ height: `${waterIntake}%` }}
                    className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-secondary/80 to-secondary/40 backdrop-blur-sm"
                  >
                    <div className="absolute top-0 left-0 w-full h-2 bg-white/20 blur-sm" />
                  </motion.div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                     <Droplets className="w-12 h-12 text-secondary opacity-30 animate-pulse" />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map(i => (
                    <Button key={i} variant="outline" className="rounded-xl border-white/5 glass text-xs" onClick={() => setWaterIntake(Math.min(100, waterIntake + 10))}>
                      +250ml
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Smoking Reduction */}
            <Card className="rounded-3xl bg-destructive/5 border-destructive/20 overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-destructive/20 flex items-center justify-center">
                      <CigaretteOff className="w-5 h-5 text-destructive" />
                    </div>
                    <div>
                      <h3 className="font-headline font-bold text-lg">Smoking Monitor</h3>
                      <p className="text-sm text-destructive/80 font-medium">Goal: Zero</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-destructive">{smokingCount}</span>
                    <p className="text-[10px] font-bold text-destructive/60 uppercase">Today</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1 rounded-xl border-destructive/20 bg-destructive/10 text-destructive font-bold"
                    onClick={() => setSmokingCount(s => Math.max(0, s - 1))}
                  >
                    Reduce
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 rounded-xl border-white/5 glass font-bold"
                    onClick={() => setSmokingCount(s => s + 1)}
                  >
                    Add Count
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {/* Weight Transformation Chart */}
             <Card className="rounded-3xl glass border-white/5 p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-headline font-bold text-lg">Weight Transformation</h3>
                    <p className="text-xs text-muted-foreground">-5.5kg total loss</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_TRANSFORMATION_DATA}>
                      <defs>
                        <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#BEF264" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#BEF264" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="week" stroke="#ffffff40" axisLine={false} tickLine={false} style={{fontSize: 10}} />
                      <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                      <Tooltip 
                        contentStyle={{backgroundColor: '#1a1d17', border: '1px solid #ffffff10', borderRadius: '12px'}}
                        itemStyle={{color: '#BEF264'}}
                      />
                      <Area type="monotone" dataKey="weight" stroke="#BEF264" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
             </Card>

             <div className="grid grid-cols-2 gap-4">
               <Card className="rounded-3xl glass border-white/5 p-4 space-y-2">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Consistency</p>
                  <h4 className="text-xl font-headline font-bold text-primary">94%</h4>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="w-[94%] h-full bg-primary" />
                  </div>
               </Card>
               <Card className="rounded-3xl glass border-white/5 p-4 space-y-2">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Avg Water</p>
                  <h4 className="text-xl font-headline font-bold text-secondary">2.8L</h4>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-secondary" />
                  </div>
               </Card>
             </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Floating Bottom Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-16 rounded-3xl glass border-white/10 p-1.5 flex items-center justify-between z-50">
        <Button variant="ghost" className={`flex-1 rounded-2xl h-full flex flex-col items-center justify-center gap-1 transition-all ${activeTab === 'routine' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`} onClick={() => setActiveTab('routine')}>
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Dash</span>
        </Button>
        <Button variant="ghost" className={`flex-1 rounded-2xl h-full flex flex-col items-center justify-center gap-1 transition-all ${activeTab === 'health' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`} onClick={() => setActiveTab('health')}>
          <Activity className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Health</span>
        </Button>
        <div className="flex-1 flex justify-center">
          <Button className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground shadow-[0_0_20px_rgba(190,242,100,0.4)] transition-transform active:scale-90">
            <Plus className="w-6 h-6" />
          </Button>
        </div>
        <Button variant="ghost" className={`flex-1 rounded-2xl h-full flex flex-col items-center justify-center gap-1 transition-all ${activeTab === 'diet' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`} onClick={() => setActiveTab('diet')}>
          <Utensils className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Diet</span>
        </Button>
        <Button variant="ghost" className={`flex-1 rounded-2xl h-full flex flex-col items-center justify-center gap-1 transition-all ${activeTab === 'analytics' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`} onClick={() => setActiveTab('analytics')}>
          <TrendingUp className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Stats</span>
        </Button>
      </nav>

      {/* Diet Overlay/Content (Simplified for demo) */}
      <AnimatePresence>
        {activeTab === 'diet' && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed inset-0 bg-background z-[60] overflow-y-auto pt-8 px-6 pb-24"
          >
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-headline font-bold tracking-tight">Fuel Matrix</h1>
              <Button variant="ghost" size="icon" onClick={() => setActiveTab('routine')} className="rounded-full glass border-white/5">
                <ChevronRight className="w-6 h-6 rotate-90" />
              </Button>
            </div>
            
            <div className="space-y-6">
              <Card className="rounded-3xl glass border-white/5 overflow-hidden">
                <div className="relative h-48">
                  <img src="https://picsum.photos/seed/disciplinex-2/400/300" alt="Breakfast" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-2 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest">Recommended</span>
                    <h3 className="text-xl font-headline font-bold mt-1 text-foreground">Egg & Veggie Oats</h3>
                  </div>
                </div>
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Protein</p>
                      <p className="text-lg font-bold text-primary">24g</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Calories</p>
                      <p className="text-lg font-bold">320</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Timing</p>
                      <p className="text-lg font-bold text-secondary">07:30 AM</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/5">
                    <p className="text-sm text-muted-foreground italic">"High bioavailability protein sources for maximum muscle recovery."</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl glass border-white/5 overflow-hidden">
                <div className="relative h-48">
                  <img src="https://picsum.photos/seed/disciplinex-3/400/300" alt="Lunch" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-2 py-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-widest">Hostel Friendly</span>
                    <h3 className="text-xl font-headline font-bold mt-1 text-foreground">Chicken & Brown Rice</h3>
                  </div>
                </div>
                <CardContent className="p-5 space-y-3">
                   <div className="flex items-center gap-6">
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Protein</p>
                      <p className="text-lg font-bold text-primary">38g</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Calories</p>
                      <p className="text-lg font-bold">450</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Timing</p>
                      <p className="text-lg font-bold text-secondary">01:30 PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
