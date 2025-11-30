import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const paymentMethods = [
  { name: "bKash", image: "https://i.imgur.com/YlA4ntz.jpeg" },
  { name: "Nagad", image: "https://i.imgur.com/OVVwQwG.png" },
  { name: "Visa", image: "https://i.imgur.com/z4ya6Nb.png" },
  { name: "Binance", image: "https://i.imgur.com/niXu9TD.png" },
];

const PaymentMethods = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Payment Methods
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-8">
          {paymentMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="glass-card p-4 rounded-xl"
            >
              <img
                src={method.image}
                alt={method.name}
                className="h-12 w-auto object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section divider glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-blue to-transparent opacity-30" />
    </section>
  );
};

export default PaymentMethods;
