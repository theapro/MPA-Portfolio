import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import bgUrl from "../assets/image.png";
import { motion } from "framer-motion";
import { FiHexagon, FiZap, FiLayout, FiBox, FiCpu } from "react-icons/fi";

const About = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const carouselItems = [
    {
      id: 1,
      title: "Artistry",
      description: "Exploring creativity through visual expression",
      icon: FiHexagon,
    },
    {
      id: 2,
      title: "Web Development",
      description: "Building responsive, dynamic websites",
      icon: FiCpu,
    },
    {
      id: 3,
      title: "Graphic Design",
      description: "Designing impactful visuals with precision",
      icon: FiZap,
    },
    {
      id: 4,
      title: "Web Design",
      description: "Creating user-friendly and aesthetic websites",
      icon: FiLayout,
    },
    {
      id: 5,
      title: "3D Artistry",
      description: "Bringing ideas to life through 3D design",
      icon: FiBox,
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "cubic-bezier(0.23, 1, 0.32, 1)",
    centerMode: true,
    centerPadding: "0px",
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section
      className="h-[calc(100vh-5rem)] bg-black relative overflow-hidden flex flex-col justify-center"
      style={{
        backgroundImage: `url(${bgUrl})`,
        backgroundPosition: "center right",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-0" />

      <div className="container relative z-10 px-6 sm:px-12 flex flex-col items-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl text-center mb-12"
        >
          <p className="font-poppins text-codee text-xs uppercase tracking-[0.4em] mb-2 font-bold">
            Biography
          </p>
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-verbatim uppercase leading-snug tracking-tight mb-4">
            I AM <span className="text-codee">APRO</span>
          </h1>
          <p className="text-white/70 text-base sm:text-lg font-poppins leading-relaxed max-w-2xl mx-auto pl-6 italic">
            I'm a passionate digital creator who bridges the gap between design
            and development. With a keen eye for aesthetics and a love for clean
            code, I craft experiences that are both beautiful and functional.
            When I'm not immersed in pixels and code, you'll find me exploring
            new design trends or enjoying the perfect cup of coffee.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`w-full max-w-[960px] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} transition-all duration-1000`}
        >
          <Slider {...settings}>
            {carouselItems.map((item) => (
              <div key={item.id} className="px-2">
                <div className="group bg-white/[0.03] border border-white/5 backdrop-blur-xl p-6 rounded-2xl hover:bg-white/[0.08] hover:border-codee/40 transition-all duration-500 flex flex-col items-center text-center h-[200px] justify-center">
                  <div className="mb-3 p-3 rounded-full bg-white/5 text-codee group-hover:bg-codee group-hover:text-black transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6">
                    <item.icon size={26} />
                  </div>
                  <h3 className="text-white font-verbatim uppercase text-base sm:text-lg mb-1 tracking-wide group-hover:text-codee transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-[10px] sm:text-[11px] font-poppins uppercase tracking-widest line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-codee/20 to-transparent" />
    </section>
  );
};

export default About;
