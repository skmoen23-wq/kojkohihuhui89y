import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";
import ace2k7Img from "@/assets/reviews/ace2k7.jpg";
import gamerzCrunchImg from "@/assets/reviews/gamerz-crunch.jpg";
import ismailHossainImg from "@/assets/reviews/ismail-hossain.jpg";
import mehediHasanImg from "@/assets/reviews/mehedi-hasan.jpg";
import sanjoyMallickImg from "@/assets/reviews/sanjoy-mallick.jpg";
import tmbloxImg from "@/assets/reviews/tmblox.jpg";
import funguyImg from "@/assets/reviews/funguy.jpg";
import ismotAraRozyImg from "@/assets/reviews/ismot-ara-rozy.jpg";
import jordanLeeImg from "@/assets/reviews/jordan-lee.jpg";
import edsonDuarteImg from "@/assets/reviews/edson-duarte.jpg";
import mohammadNomanImg from "@/assets/reviews/mohammad-noman.jpg";
import sakibIslamImg from "@/assets/reviews/sakib-islam.jpg";
import arjunMehtaImg from "@/assets/reviews/arjun-mehta.jpg";
import ayeleenImg from "@/assets/reviews/ayeleen.jpg";
import timgoImg from "@/assets/reviews/timgo.jpg";
import mariaAkterImg from "@/assets/reviews/maria-akter.jpg";

const reviews = [
  {
    name: "Ace2k7",
    role: "Content Creator",
    country: "United States",
    image: ace2k7Img,
    text: "Liger Moen absolutely crushed it with my PC optimization! As a content creator, my system was always running into bottlenecks, especially when I was juggling game streams and editing videos for my channel. But after working with Liger, everything's running smooth as butter. My system is now faster than ever, and I'm experiencing zero lag during gameplay or editing, which is a game-changer for my workflow. The best part? He tailored everything to exactly what I needed no generic fixes, just top-tier solutions. If you're a gamer, streamer, or creator who wants to take their PC performance to the next level, I highly recommend reaching out to Liger Moen. You won't regret it!",
  },
  {
    name: "Gamerz Crunch",
    role: "Content Creator",
    country: "India",
    image: gamerzCrunchImg,
    text: "As a content creator from Brazil, I've been blown away by how much this platform has improved my performance. The optimization features allowed me to stream and edit videos effortlessly, without any lags or interruptions.",
  },
  {
    name: "Ismail Hossain",
    role: "Graphic Designer",
    country: "Bangladesh",
    image: ismailHossainImg,
    text: "Being a graphic designer, my work demands high-performing software. This optimizer has made a huge difference, making my Adobe programs run without a glitch even with heavy files. I couldn't ask for a better tool.",
  },
  {
    name: "Mehedi Hasan",
    role: "Graphic Designer",
    country: "Pakistan",
    image: mehediHasanImg,
    text: "Using Liger Moen's PC optimizer was a total game-changer. My PC feels incredibly fast now, and even when running multiple design programs at once, it never slows down. Highly recommend for professionals.",
  },
  {
    name: "Sanjoy Mallick",
    role: "Digital Marketer",
    country: "India",
    image: sanjoyMallickImg,
    text: "I've been struggling with an annoying Aim Shake issue for ages, but once I used the optimizer, the problem was completely gone! It's made my digital marketing tasks smoother and way more efficient.",
  },
  {
    name: "TmBlox",
    role: "Content Creator",
    country: "China",
    image: tmbloxImg,
    text: "I can't believe how much smoother my streaming setup has become! No more buffering or crashes. This optimizer has seriously elevated my content creation experience, and I couldn't be happier with the results.",
  },
  {
    name: "Funguy",
    role: "Gamer",
    country: "United States",
    image: funguyImg,
    text: "Playing games with this optimization has been a whole new experience. No more lag, no more stuttering everything runs smoothly now, and my viewers have even noticed the improvement. This is a must for gamers!",
  },
  {
    name: "Ismot Ara Rozy",
    role: "Streamer",
    country: "Bangladesh",
    image: ismotAraRozyImg,
    text: "Streaming used to be a nightmare with constant interruptions, but after using the optimization tool, my PC is running flawlessly. I can now stream without a single glitch, and my audience has noticed the difference.",
  },
  {
    name: "Jordan Lee",
    role: "Video Editor",
    country: "United Kingdom",
    image: jordanLeeImg,
    text: "As a video editor, my PC is constantly under pressure with large files. After using this optimizer, the software runs faster than ever. I can now edit without slowdowns or freezing, making my workflow much more efficient.",
  },
  {
    name: "Edson Hamamura Duarte",
    role: "Content Creator",
    country: "Brazil",
    image: edsonDuarteImg,
    text: "I'm from Brazil. This platform has been a game-changer for my business! The optimization settings helped me stream and edit videos without any performance issues.",
  },
  {
    name: "Mohammad Noman Hassan",
    role: "Graphic Designer",
    country: "Bangladesh",
    image: mohammadNomanImg,
    text: "My Adobe software runs smoothly even with large files.",
  },
  {
    name: "Sakib Islam",
    role: "Graphic Designer",
    country: "Pakistan",
    image: sakibIslamImg,
    text: "After installing Liger Moen's optimizer, my PC became very smooth.",
  },
  {
    name: "Arjun Mehta",
    role: "Digital Marketer",
    country: "India",
    image: arjunMehtaImg,
    text: "Aim Shake problem completely resolved.",
  },
  {
    name: "Ayeleen",
    role: "Content Creator",
    country: "Turkey",
    image: ayeleenImg,
    text: "Best optimization I ever took. Works perfectly.",
  },
  {
    name: "Timgo",
    role: "Gamer",
    country: "USA",
    image: timgoImg,
    text: "My streaming setup has never been smoother.",
  },
  {
    name: "Maria Akter",
    role: "Streamer",
    country: "Bangladesh",
    image: mariaAkterImg,
    text: "My stream quality improved dramatically — no more lag or stutter.",
  },
];

const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Client Reviews
          </h2>
          <p className="text-xl text-muted-foreground">
            Trusted by professionals worldwide
          </p>
        </motion.div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="glass-card p-6 rounded-2xl hover:shadow-xl hover:shadow-purple/10 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-shrink-0">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-purple/30"
                  />
                </div>

                <div className="flex-1">
                  <div className="mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{review.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {review.role} • {review.country}
                    </p>
                  </div>

                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-purple text-purple" />
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{review.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section divider glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-magenta to-transparent opacity-30" />
    </section>
  );
};

export default Reviews;
