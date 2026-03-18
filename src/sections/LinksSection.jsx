import { FiGlobe, FiArrowRight } from "react-icons/fi";
import {
  FaGithub,
  FaDiscord,
  FaTiktok,
  FaInstagram,
  FaXTwitter,
  FaTelegram,
} from "react-icons/fa6";
import { links } from "../data/portfolio";
import { motion } from "framer-motion";

const Row = ({ icon: Icon, label, value, href, index }) => (
  <motion.a
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
    href={href}
    target={href?.startsWith("http") ? "_blank" : undefined}
    rel={href?.startsWith("http") ? "noreferrer" : undefined}
    className="group flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-xl px-6 py-5 hover:bg-white/[0.07] hover:border-codee/30 transition-all duration-300"
  >
    <div className="flex items-center gap-4">
      <div className="p-2.5 rounded-lg bg-white/5 text-white/50 group-hover:bg-codee group-hover:text-black transition-all duration-300">
        <Icon size={20} />
      </div>
      <div className="flex flex-col">
        <span className="font-poppins text-xs text-white/40 uppercase tracking-widest group-hover:text-codee transition-colors font-medium">
          {label}
        </span>
        <span className="font-poppins text-lg text-white font-bold tracking-tight">
          {value}
        </span>
      </div>
    </div>
    <div className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-codee">
      <FiArrowRight size={20} />
    </div>
  </motion.a>
);

const LinksSection = () => {
  return (
    <section className="bg-navi text-white h-[calc(100vh-5rem)] overflow-hidden flex items-center relative">
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-codee rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500 rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-poppins text-codee text-sm uppercase tracking-[0.4em] mb-2 font-semibold">
            Connections
          </p>
          <h2 className="font-verbatim text-6xl uppercase tracking-tighter">
            Find me on the web
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mx-auto">
          {/* Main Website Block */}
          <div className="h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-full rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-2xl p-8 flex flex-col justify-center relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-codee/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 text-center space-y-6">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-codee/10 flex items-center justify-center text-codee group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                  <FiGlobe size={40} />
                </div>
                <div>
                  <h3 className="font-verbatim text-3xl uppercase mb-2">
                    Primary Portfolio
                  </h3>
                  <p className="text-white/50 font-poppins text-sm max-w-[250px] mx-auto italic">
                    Explore my full digital playground and experiments
                  </p>
                </div>
                <a
                  href={links.website.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-codee text-black font-verbatim uppercase text-sm tracking-wider rounded-lg hover:bg-white transition-all duration-300"
                >
                  Visit Website <FiArrowRight />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Social Grid */}
          <div className="grid grid-cols-1 gap-4">
            <Row
              icon={FaGithub}
              label={links.social1[0].label}
              value={links.social1[0].value}
              href={links.social1[0].href}
              index={1}
            />
            <Row
              icon={FaDiscord}
              label={links.social1[1].label}
              value={links.social1[1].value}
              href={links.social1[1].href}
              index={2}
            />
            <Row
              icon={FaTelegram}
              label={links.social3[1].label}
              value={links.social3[1].value}
              href={links.social3[1].href}
              index={3}
            />
            <Row
              icon={FaInstagram}
              label={links.social2[1].label}
              value={links.social2[1].value}
              href={links.social2[1].href}
              index={4}
            />
            <Row
              icon={FaTiktok}
              label={links.social2[0].label}
              value={links.social2[0].value}
              href={links.social2[0].href}
              index={5}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LinksSection;
