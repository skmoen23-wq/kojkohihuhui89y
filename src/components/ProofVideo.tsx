import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect } from "react";

const ProofVideo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    // Load Wistia player script
    const script1 = document.createElement("script");
    script1.src = "https://fast.wistia.com/player.js";
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement("script");
    script2.src = "https://fast.wistia.com/embed/8v9h4b058a.js";
    script2.async = true;
    script2.type = "module";
    document.body.appendChild(script2);

    return () => {
      document.body.removeChild(script1);
      document.body.removeChild(script2);
    };
  }, []);

  return (
    <section id="proof" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Proof Video
          </h2>
          <p className="text-xl text-muted-foreground">
            See the results of my optimization settings in action
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="gradient-border rounded-2xl overflow-hidden glow-effect">
            <div className="bg-card p-2">
              <div
                dangerouslySetInnerHTML={{
                  __html: `
                    <style>
                      wistia-player[media-id='8v9h4b058a']:not(:defined) { 
                        background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/8v9h4b058a/swatch'); 
                        display: block; 
                        filter: blur(5px); 
                        padding-top:56.25%; 
                      }
                    </style>
                    <wistia-player media-id="8v9h4b058a" aspect="1.7777777777777777"></wistia-player>
                  `,
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Section divider glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-blue to-transparent opacity-30" />
    </section>
  );
};

export default ProofVideo;
