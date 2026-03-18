import { motion } from "framer-motion";
import { 
  Wand2, Layers, SlidersHorizontal, MonitorPlay, Users, Mic2, 
  ChevronRight, Play, Upload, Scissors, Palette, Download, Star, Quote
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

// --- Sections ---

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-transparent blur-[100px] rounded-full" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-sm text-muted-foreground mb-8">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            Lumina v2.0 is now live
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight mb-8 leading-[1.1]">
            Edit video like a <br className="hidden md:block" />
            <span className="text-gradient-primary">pro. In your browser.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto font-light">
            Timeline editing, AI-powered color grading, and real-time collaboration. 
            No massive downloads, no expensive hardware required.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto group">
              <Play className="w-4 h-4 mr-2 group-hover:text-primary transition-colors" />
              Watch Demo
            </Button>
          </div>
        </motion.div>

        {/* Mock UI Editor CSS Art */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 mx-auto max-w-6xl glass-panel rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(99,102,241,0.15)]"
        >
          {/* Top Bar */}
          <div className="h-12 bg-black/40 border-b border-white/5 flex items-center px-4 justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="text-xs text-muted-foreground font-mono">my_awesome_project.lumn</div>
            <div className="w-16" /> {/* Spacer */}
          </div>

          <div className="flex h-[400px] md:h-[600px] bg-[#0c0c0e]">
            {/* Sidebar Tools */}
            <div className="w-16 border-r border-white/5 bg-black/20 flex flex-col items-center py-4 gap-6">
              {[MousePointerClickIcon, Scissors, TypeIcon, ImageIcon, MusicIcon].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-white/10 hover:text-white cursor-pointer transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
              ))}
            </div>

            <div className="flex-1 flex flex-col">
              {/* Preview Area */}
              <div className="flex-1 p-4 md:p-8 flex items-center justify-center bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')]">
                <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden relative shadow-2xl ring-1 ring-white/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-emerald-500/30 mix-blend-overlay" />
                  {/* Abstract shapes pretending to be video content */}
                  <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/40 rounded-full blur-3xl animate-pulse" />
                  <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/40 rounded-full blur-3xl" />
                  
                  {/* Playback controls overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex justify-center">
                    <div className="flex items-center gap-4 text-white">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-white/20"><Play className="w-4 h-4 fill-current" /></Button>
                      <div className="text-xs font-mono">00:01:23 / 00:05:00</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="h-48 md:h-64 border-t border-white/5 bg-black/40 p-4 overflow-hidden flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Timeline</span>
                  <div className="flex gap-2">
                    <div className="w-4 h-4 rounded-sm bg-white/10" />
                    <div className="w-4 h-4 rounded-sm bg-white/10" />
                  </div>
                </div>
                
                <div className="flex-1 relative space-y-2 mt-2">
                  {/* Playhead */}
                  <div className="absolute top-0 bottom-0 left-[30%] w-px bg-red-500 z-10 shadow-[0_0_10px_rgba(239,68,68,1)]">
                    <div className="absolute -top-1 -left-1.5 border-[6px] border-transparent border-t-red-500" />
                  </div>

                  {/* Tracks */}
                  <div className="h-10 bg-white/5 rounded-md flex p-1 gap-1 items-center relative group">
                    <div className="absolute left-2 text-[10px] text-white/30 font-mono">V1</div>
                    <div className="ml-12 h-full bg-gradient-to-r from-blue-600 to-blue-500 rounded flex-1 flex items-center px-2 shadow-inner border border-blue-400/50">
                      <span className="text-[10px] font-medium text-white/80 truncate">A-Roll_01.mp4</span>
                    </div>
                    <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded w-1/4 flex items-center px-2 shadow-inner border border-blue-300/50">
                      <span className="text-[10px] font-medium text-white/80 truncate">A-Roll_02.mp4</span>
                    </div>
                  </div>

                  <div className="h-10 bg-white/5 rounded-md flex p-1 gap-1 items-center relative">
                    <div className="absolute left-2 text-[10px] text-white/30 font-mono">V2</div>
                    <div className="ml-[40%] h-full bg-gradient-to-r from-purple-600 to-purple-500 rounded w-1/3 flex items-center px-2 shadow-inner border border-purple-400/50">
                      <span className="text-[10px] font-medium text-white/80 truncate">B-Roll_overlay.mp4</span>
                    </div>
                  </div>

                  <div className="h-10 bg-white/5 rounded-md flex p-1 gap-1 items-center relative">
                    <div className="absolute left-2 text-[10px] text-white/30 font-mono">A1</div>
                    <div className="ml-12 h-full bg-gradient-to-r from-emerald-600 to-emerald-500 rounded w-[80%] flex items-center justify-center shadow-inner border border-emerald-400/50 opacity-80">
                      {/* Audio waveform mockup */}
                      <div className="flex items-center gap-[2px] h-full py-1 opacity-50 w-full overflow-hidden">
                        {Array.from({length: 50}).map((_, i) => (
                          <div key={i} className="w-1 bg-white rounded-full" style={{ height: `${Math.max(10, Math.random() * 100)}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Layers,
      title: "Multi-track timeline",
      description: "Infinite video, audio, and graphics tracks. Precisely arrange your story with frame-accurate snapping."
    },
    {
      icon: Wand2,
      title: "AI-powered editing",
      description: "Automatically remove silences, generate subtitles, and color correct with a single click."
    },
    {
      icon: SlidersHorizontal,
      title: "Color grading",
      description: "Professional color wheels, curves, and LUT support to achieve the perfect cinematic look."
    },
    {
      icon: MonitorPlay,
      title: "4K export",
      description: "Render blazing fast up to 4K resolution at 60fps right from your browser using WebGL."
    },
    {
      icon: Users,
      title: "Real-time collaboration",
      description: "Invite your team to leave frame-specific comments or edit simultaneously like Google Docs."
    },
    {
      icon: Mic2,
      title: "Audio mixing",
      description: "Advanced equalization, compression, and spatial audio panning for immersive soundscapes."
    }
  ];

  return (
    <section id="features" className="py-24 bg-black/20 border-y border-white/5 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Everything you need. <br/><span className="text-muted-foreground">Nothing you don't.</span></h2>
          <p className="text-muted-foreground text-lg">We stripped away the clutter of legacy software to build a tool focused purely on creative flow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:bg-white/[0.04] transition-colors group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkflowSection() {
  const steps = [
    { icon: Upload, title: "Import", desc: "Drag and drop media instantly" },
    { icon: Scissors, title: "Edit", desc: "Cut, trim, and arrange intuitively" },
    { icon: Palette, title: "Grade", desc: "Apply pro color and effects" },
    { icon: Download, title: "Export", desc: "Render to any platform" },
  ];

  return (
    <section id="workflow" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-16">A workflow that just flows</h2>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 relative max-w-5xl mx-auto">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-10" />
          
          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center relative z-10 w-full">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="w-24 h-24 rounded-full glass-panel flex items-center justify-center mb-6 shadow-xl relative group"
              >
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/40 transition-colors" />
                <step.icon className="w-10 h-10 text-white relative z-10" />
              </motion.div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground max-w-[150px]">{step.desc}</p>
              
              {i < steps.length - 1 && (
                <ChevronRight className="md:hidden w-6 h-6 text-muted-foreground my-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TemplatesSection() {
  const categories = ["YouTube", "Instagram Reels", "Cinematic", "Corporate"];
  
  return (
    <section id="templates" className="py-24 bg-black/20 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Start with a template. <br/>Make it your own.</h2>
            <p className="text-muted-foreground text-lg">Hundreds of professionally crafted templates to jumpstart your project.</p>
          </div>
          <Button variant="outline">Browse All Templates</Button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat, i) => (
            <button key={i} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${i === 0 ? 'bg-white text-black' : 'bg-white/5 text-muted-foreground hover:bg-white/10'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Template Grid using CSS gradients instead of images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Vlog Starter", from: "from-orange-500", to: "to-pink-500", duration: "05:20" },
            { title: "Tech Review", from: "from-cyan-500", to: "to-blue-500", duration: "12:05" },
            { title: "Cinematic Travel", from: "from-emerald-500", to: "to-teal-700", duration: "03:45" },
            { title: "Podcast Highlight", from: "from-purple-500", to: "to-indigo-500", duration: "00:59" },
            { title: "Fitness Routine", from: "from-rose-500", to: "to-red-600", duration: "08:30" },
            { title: "Product Launch", from: "from-slate-700", to: "to-slate-900", duration: "02:15" },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className={`aspect-video rounded-xl mb-4 relative overflow-hidden bg-gradient-to-br ${item.from} ${item.to}`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-90 group-hover:scale-100">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/60 backdrop-blur-sm text-xs font-mono font-medium">
                  {item.duration}
                </div>
              </div>
              <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{categories[i % categories.length]} • 4K UHD</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      desc: "Perfect for hobbyists and quick edits.",
      features: ["720p Export", "Basic transitions", "5GB Cloud storage", "Community support"],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Pro",
      price: "$19",
      period: "/mo",
      desc: "For serious creators who need more power.",
      features: ["4K Export", "AI auto-captions", "Color grading tools", "100GB Cloud storage", "Priority support"],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Studio",
      price: "$49",
      period: "/mo",
      desc: "For teams and professional production.",
      features: ["8K Export", "Real-time collaboration", "Custom LUTs", "Unlimited storage", "24/7 Dedicated support"],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Simple, transparent pricing</h2>
          <p className="text-muted-foreground text-lg">No hidden fees, no surprise limits. Upgrade when you need to.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl ${plan.popular ? 'bg-gradient-to-b from-primary/20 to-background border-primary shadow-[0_0_40px_rgba(99,102,241,0.2)] border-2' : 'glass-panel'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground mb-6 h-10">{plan.desc}</p>
              <div className="mb-8">
                <span className="text-5xl font-display font-extrabold">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <ChevronRight className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm font-medium">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button variant={plan.popular ? "primary" : "outline"} className="w-full">
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const quotes = [
    {
      text: "Lumina completely changed how our agency works. Being able to review cuts in real-time in the browser without exporting versions saves us hours every day.",
      author: "Sarah Jenkins",
      role: "Creative Director",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
      text: "I was skeptical about a browser-based editor, but the 4K playback is smoother than my native desktop apps. The AI tools are just the cherry on top.",
      author: "Marcus Chen",
      role: "YouTube Creator (2M+ Subs)",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
    },
    {
      text: "The color grading engine is incredible. It reads professional LUTs flawlessly and the scopes are fast and responsive. A massive achievement.",
      author: "David Alaba",
      role: "Senior Colorist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-black/20 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold">Loved by creators</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {quotes.map((quote, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-panel p-8 rounded-2xl relative"
            >
              <Quote className="w-10 h-10 text-white/10 absolute top-6 right-6" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-primary text-primary" />)}
              </div>
              <p className="text-lg leading-relaxed mb-8">"{quote.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                {/* testimonial user portrait */}
                <img src={quote.avatar} alt={quote.author} className="w-12 h-12 rounded-full object-cover border border-white/20" />
                <div>
                  <h5 className="font-bold">{quote.author}</h5>
                  <p className="text-sm text-muted-foreground">{quote.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-20" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] mix-blend-overlay" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto glass-panel p-12 rounded-3xl border-white/20 shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to create your masterpiece?</h2>
          <p className="text-xl text-white/80 mb-10">Join over 100,000 creators making better videos faster.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="primary" size="lg" className="text-lg px-10">Start Free Trial</Button>
            <Button variant="outline" size="lg" className="text-lg px-10">Contact Sales</Button>
          </div>
          <p className="mt-6 text-sm text-white/50">No credit card required. 14-day free trial.</p>
        </motion.div>
      </div>
    </section>
  );
}

// Icons for mockup
function MousePointerClickIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/></svg>;
}
function TypeIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>;
}
function ImageIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>;
}
function MusicIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <FeaturesSection />
        <WorkflowSection />
        <TemplatesSection />
        <PricingSection />
        <TestimonialsSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
