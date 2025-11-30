import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, Settings, Zap, Clock, Lock, TrendingUp, Headphones } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Multitasking Made Easy",
    description: "I optimize your PC to handle multiple tasks without slowing down. Whether you're running design software, digital marketing tools, or just managing a ton of apps, your system will handle it all like a breeze.",
  },
  {
    icon: Settings,
    title: "Full-System Optimization",
    description: "I go beyond just tweaking a few settings. From CPU to RAM and graphics, I make sure your entire system is running at peak performance—no matter what you're working on.",
  },
  {
    icon: Zap,
    title: "Speed & Stability",
    description: "Your PC will run faster and stay stable—even with heavy tasks or multiple apps open. I eliminate lag, crashes, and slowdowns so you can get more done, faster.",
  },
  {
    icon: Clock,
    title: "Long-Term Solution",
    description: "Once I optimize your PC, it stays that way. You won't need constant updates or reconfigurations. My adjustments are designed to last, saving you time and hassle.",
  },
  {
    icon: Lock,
    title: "Hidden Performance Boosts",
    description: "I use advanced, lesser-known settings to boost your system's performance. These aren't the usual fixes you find online, but custom tweaks that I've perfected through research and experience.",
  },
  {
    icon: TrendingUp,
    title: "Real-World Results",
    description: "I don't just talk about improvements—I show them. You'll see faster load times, smoother multitasking, and better overall performance, with proof to back it up.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance for your needs",
  },
];

const WhyChoose = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Why Choose My Services
          </h2>
          <p className="text-xl text-foreground max-w-3xl mx-auto">
            Professional game optimization and hidden settings that give you the competitive advantage
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl hover:shadow-xl hover:shadow-purple/20 transition-all duration-300 group"
            >
              <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-magenta/20 via-purple/20 to-blue/20 group-hover:from-magenta/30 group-hover:via-purple/30 group-hover:to-blue/30 transition-all">
                <feature.icon className="w-8 h-8 text-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section divider glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-purple to-transparent opacity-30" />
    </section>
  );
};

export default WhyChoose;
