import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Church, Heart, Users, Shield, Star, Award } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-secondary/30 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Our Story & Heart
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Founded on the principles of grace and truth, we are a family dedicated 
            to following Christ and loving our neighbors.
          </p>
        </div>
      </section>

      {/* Pastor Bio */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Meet Pastor Sam Oye</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Pastor Sam has been serving in ministry for over 20 years. His passion is to see lives 
              transformed by the gospel and to build a church that reflects the heart of God. 
              With a background in theology and a heart for community development, he brings a 
              unique blend of deep biblical insight and practical compassion.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              He is married to Sarah, and together they have three children. When he's not at the church, 
              you can find him hiking, reading a good book, or enjoying a cup of coffee with a friend.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Award className="text-primary w-6 h-6" />
                <span className="font-medium">M.Div. Theology</span>
              </div>
              <div className="flex items-center gap-3">
                <Star className="text-primary w-6 h-6" />
                <span className="font-medium">20+ Years Ministry</span>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-square rounded-full overflow-hidden border-8 border-secondary shadow-2xl max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000"
                alt="Pastor John"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <Card className="p-10 border-none shadow-xl bg-background">
            <CardContent className="p-0">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Shield className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To lead people into a growing relationship with Jesus Christ by creating environments 
                where they can experience God's grace, learn His truth, and find their purpose in His kingdom.
              </p>
            </CardContent>
          </Card>

          <Card className="p-10 border-none shadow-xl bg-background">
            <CardContent className="p-0">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Heart className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be a vibrant, multi-generational community that impacts our city and the world with 
                the hope of the gospel, serving as a beacon of light and a sanctuary of peace.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These are the pillars that support everything we do as a ministry.
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Authenticity", icon: Heart, desc: "Real people, real faith, real life." },
            { title: "Excellence", icon: Star, desc: "Giving our best for God's glory." },
            { title: "Generosity", icon: Users, desc: "Living with open hands and hearts." },
            { title: "Growth", icon: Church, desc: "Always learning, always becoming more like Christ." },
          ].map((value) => (
            <div key={value.title} className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6">
                <value.icon className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-2">{value.title}</h4>
              <p className="text-muted-foreground text-sm">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
