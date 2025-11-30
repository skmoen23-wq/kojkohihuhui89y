import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "./ui/button";
import PaymentModal from "./PaymentModal";

const packages = [
  {
    name: "Premium Package",
    price: "$8",
    features: [
      "Any game will run smoothly",
      "Increase CPU 30%",
      "Official Windows optimized",
      "Official Discord optimize",
      "RAM and CPU performance optimized",
      "Input device (mouse) performance optimized",
      "CPU overclocking optimized",
      "24/7 Support",
    ],
  },
  {
    name: "Diamond Package",
    price: "$10",
    features: [
      "Any editing software will run smoothly",
      "Increase CPU 80%",
      "Official Windows optimized",
      "1 Emulator optimized",
      "Graphics card optimized",
      "Input device (mouse, keyboard) performance optimized",
      "RAM and CPU performance optimized",
      "24/7 Support",
    ],
    featured: true,
  },
  {
    name: "Gold Package",
    price: "$15",
    features: [
      "Official Discord optimize",
      "Increase CPU 90%",
      "Any game will run smoothly",
      "Any editing software will run smoothly",
      "Official Emulator optimized",
      "2 Emulator optimized",
      "Graphics card optimized",
      "Any software will run smoothly in live or recording",
      "RAM and CPU performance optimized",
      "Input device (mouse, keyboard) performance optimized",
      "Game resolution and refresh rate configuration",
      "Reduced Windows startup time",
      "CPU overclocking optimized",
      "No joy stick stuck problem",
      "24/7 Support",
    ],
  },
  {
    name: "VIP Package",
    price: "$20",
    features: [
      "Official Discord optimize",
      "Increase CPU 97%",
      "Any game will run smoothly",
      "Any software will run smoothly in live or recording",
      "Any editing software will run smoothly",
      "Full optimized lite emulator",
      "Graphics card optimized",
      "RAM, CPU, GPU performance optimized",
      "Input device (mouse, keyboard, Monitor) performance optimized",
      "Display resolution and refresh rate configuration",
      "Reduced Windows startup time",
      "Reduced Windows power",
      "CPU overclocking optimized",
      "24/7 Live Support",
    ],
  },
];

const Packages = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedPackage, setSelectedPackage] = useState<typeof packages[0] | null>(null);

  return (
    <>
      <section id="packages" className="py-24 relative" ref={ref}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Choose Your Package
            </h2>
            <p className="text-xl text-muted-foreground">
              Select the perfect optimization package for your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`glass-card rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 relative ${
                  pkg.featured ? "ring-2 ring-purple glow-effect" : ""
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-magenta via-purple to-blue px-4 py-1 rounded-full text-sm font-semibold">
                    POPULAR
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2 gradient-text">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-foreground">{pkg.price}</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-5 h-5 text-purple flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => setSelectedPackage(pkg)}
                  className="w-full bg-gradient-to-r from-magenta via-purple to-blue text-white border-0 hover:shadow-xl hover:shadow-purple/50 transition-all duration-300"
                >
                  Buy Now
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section divider glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-magenta to-transparent opacity-30" />
      </section>

      {selectedPackage && (
        <PaymentModal
          isOpen={!!selectedPackage}
          onClose={() => setSelectedPackage(null)}
          selectedPackage={selectedPackage}
        />
      )}
    </>
  );
};

export default Packages;
