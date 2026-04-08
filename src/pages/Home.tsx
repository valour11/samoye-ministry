import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Church, Users, Heart, BookOpen, Play, Calendar, MapPin, Clock, Music, Smile } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const whatWeDo = [
  { title: "Worship/Praise", icon: Music, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Counselling", icon: Smile, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Holy Communion", icon: Heart, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Baptism", icon: Church, desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
];

const sermons = [
  { title: "I seek your presence now", duration: "04:12" },
  { title: "You're faith and hope to me", duration: "04:12" },
  { title: "Grateful for happiness", duration: "04:12" },
  { title: "Mind Control", duration: "02:12" },
  { title: "Just Start", duration: "02:12" },
];

const events = [
  {
    title: "Trust in the lord with all your love",
    date: "Monday 20 April 2021 - Tuesday 21 April 2021",
    location: "Gotham Fan 221b, New York",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Trust in the lord with all your love",
    date: "Monday 20 April 2021 - Tuesday 21 April 2021",
    location: "Gotham Fan 221b, New York",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 6, hours: 12, minutes: 54, seconds: 24 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tighter"
          >
            Welcome to <br />
            <span className="text-primary relative inline-block">
              Samoye
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-2 left-0 h-2 bg-primary/20 rounded-full"
              />
            </span> <br />
            Ministries
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed font-medium"
          >
            A community dedicated to faith, hope, and love. Join us as we grow together in the light of Christ.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex gap-4"
          >
            <Button size="lg" className="rounded-md px-10 bg-primary hover:bg-primary/90 h-14 text-lg shadow-lg shadow-primary/20">
              Attend Now
            </Button>
            <Button size="lg" variant="outline" className="rounded-md px-10 h-14 text-lg border-2">
              Our Story
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="aspect-[4/5] md:aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1000"
              alt="Church Interior"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating badge like in image */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-primary/40 z-10"
          >
            Donate Now
          </motion.div>
          
          {/* Decorative element */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </section>

      {/* What We Do Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 tracking-tight">What We Do</h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            We are committed to serving our community through various ministries and programs designed to nurture spiritual growth and provide support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {whatWeDo.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="space-y-4 p-8 rounded-3xl bg-white/50 border border-border/50 hover:bg-white hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <item.icon className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sermons Section */}
      <section className="bg-secondary/30 py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-8 tracking-tight">Get better by hearing our sermons</h2>
            <div className="space-y-4">
              {sermons.map((sermon, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between p-6 bg-background rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group border border-transparent hover:border-primary/20"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                      <Play className="w-5 h-5 text-primary group-hover:text-white" />
                    </div>
                    <span className="font-bold text-lg">{sermon.title}</span>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">{sermon.duration}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
             <div className="bg-primary text-white p-12 rounded-[2.5rem] shadow-2xl shadow-primary/30 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-110 transition-transform duration-700" />
                <h3 className="text-3xl font-bold mb-6 relative z-10">Join with us, Subscribe our Newsletter</h3>
                <p className="mb-8 text-lg opacity-90 relative z-10">Stay updated with our latest messages, events, and community news delivered straight to your inbox.</p>
                <div className="flex flex-col sm:flex-row gap-3 relative z-10">
                  <Input placeholder="Your Email Address" className="bg-white/10 border-white/20 text-white placeholder:text-white/60 rounded-xl h-14" />
                  <Button variant="secondary" className="rounded-xl h-14 px-8 font-bold">Subscribe</Button>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Event Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white"
          >
            <img
              src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1000"
              alt="Event"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6 tracking-tight">God to Live Our Faith</h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-lg text-muted-foreground">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Monday 20 April 2021 - Tuesday 21 April 2021</span>
              </div>
              <div className="flex items-center gap-3 text-lg text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Gotham Fan 221b, New York</span>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4 mb-10">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="text-center p-4 rounded-2xl bg-secondary/50 border border-border/50">
                  <div className="text-4xl font-black text-primary">{value.toString().padStart(2, '0')}</div>
                  <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground mt-1">{unit}</div>
                </div>
              ))}
            </div>
            
            <Button size="lg" className="rounded-full px-10 bg-primary h-14 text-lg shadow-xl shadow-primary/20">Register Now</Button>
          </motion.div>
        </div>
      </section>

      {/* Recent Events Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6"
        >
          <h2 className="text-4xl font-bold tracking-tight">Upcoming events</h2>
          <div className="flex gap-3">
             <Button variant="outline" size="icon" className="rounded-full w-12 h-12 border-2"><Play className="w-4 h-4 rotate-180" /></Button>
             <Button variant="outline" size="icon" className="rounded-full w-12 h-12 bg-primary text-white border-primary shadow-lg shadow-primary/20"><Play className="w-4 h-4" /></Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <Card className="border-none shadow-xl overflow-hidden rounded-[2rem] group bg-white/50 backdrop-blur-sm border border-border/50 hover:shadow-2xl transition-all duration-500">
                <div className="aspect-video overflow-hidden relative">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <CardContent className="p-10">
                  <h3 className="text-2xl font-bold mb-6 group-hover:text-primary transition-colors">{event.title}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Calendar className="w-5 h-5 text-primary/60" />
                      <span className="font-medium">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="w-5 h-5 text-primary/60" />
                      <span className="font-medium">{event.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Worship Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="grid grid-cols-2 gap-6">
           <motion.div 
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white"
           >
              <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
           </motion.div>
           <motion.div 
             initial={{ opacity: 0, y: -40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl mt-16 border-4 border-white"
           >
              <img src="https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
           </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-8 tracking-tight leading-tight">We do worship and goodness for god</h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed font-medium">
            Join our vibrant worship community where we celebrate faith through music, prayer, and shared experiences.
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed opacity-80">
            Our services are designed to be inclusive and uplifting, providing a space for everyone to connect with the divine and find peace.
          </p>
          <Button size="lg" className="rounded-full px-12 bg-primary h-16 text-xl shadow-2xl shadow-primary/30">Learn More</Button>
        </motion.div>
      </section>
    </div>
  );
}
