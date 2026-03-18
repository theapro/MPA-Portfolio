import { FaGithub, FaLinkedin, FaXTwitter, FaInstagram } from "react-icons/fa6";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
  FiSend,
} from "react-icons/fi";
import { contact } from "../data/portfolio";
import { motion } from "framer-motion";

const SocialCard = ({ icon: Icon, label, href, index }) => (
  <motion.a
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    href={href}
    target="_blank"
    rel="noreferrer"
    className="group flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-codee/40 hover:bg-white/[0.06] transition-all duration-300"
  >
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-lg bg-white/5 text-white/40 group-hover:bg-codee group-hover:text-black transition-colors">
        <Icon size={18} />
      </div>
      <span className="font-poppins text-sm font-medium text-white/70 group-hover:text-white transition-colors">
        {label}
      </span>
    </div>
    <FiArrowUpRight
      className="text-white/20 group-hover:text-codee transition-colors"
      size={18}
    />
  </motion.a>
);

const ContactSection = () => {
  return (
    <section className="bg-navi text-white h-[calc(100vh-5rem)] overflow-hidden flex items-center relative">
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-codee/5 rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10">
        <div className="w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="font-poppins text-codee text-sm uppercase tracking-[0.4em] mb-2 font-semibold">
              Get in touch
            </p>
            <h2 className="font-verbatim text-6xl uppercase tracking-tighter leading-none">
              Let's create
              <br />
              something <span className="text-codee">cool</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-xl"
              >
                <p className="font-poppins text-xs uppercase tracking-widest text-white/30 mb-6 font-bold">
                  Details
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-codee group-hover:bg-codee group-hover:text-black transition-all">
                      <FiMail size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-white/30 font-bold">
                        Email
                      </p>
                      <p className="font-poppins text-sm text-white/80 group-hover:text-white transition-colors">
                        {contact.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-codee group-hover:bg-codee group-hover:text-black transition-all">
                      <FiPhone size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-white/30 font-bold">
                        Phone
                      </p>
                      <p className="font-poppins text-sm text-white/80 group-hover:text-white transition-colors">
                        {contact.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-codee">
                      <FiMapPin size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-white/30 font-bold">
                        Location
                      </p>
                      <p className="font-poppins text-sm text-white/80">
                        {contact.city}, {contact.region}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.a
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                href={`mailto:${contact.email}`}
                className="flex items-center justify-center gap-3 w-full py-5 rounded-2xl bg-codee text-black font-verbatim uppercase text-sm tracking-widest hover:bg-white hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-xl shadow-codee/10"
              >
                <FiSend size={18} /> Send a Message
              </motion.a>
            </div>

            {/* Social Grid */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SocialCard
                  icon={FaGithub}
                  label="GitHub"
                  href="https://github.com/theapro"
                  index={0}
                />
                <SocialCard
                  icon={FaLinkedin}
                  label="LinkedIn"
                  href="#"
                  index={1}
                />
                <SocialCard
                  icon={FaXTwitter}
                  label="Twitter / X"
                  href="#"
                  index={2}
                />
                <SocialCard
                  icon={FaInstagram}
                  label="Instagram"
                  href="#"
                  index={3}
                />
              </div>

              {/* Decorative CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-8 p-12 rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center text-center group"
              >
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-4 group-hover:border-codee/50 transition-colors duration-500">
                  <div className="w-2 h-2 bg-codee rounded-full animate-ping" />
                </div>
                <p className="font-poppins text-white/40 text-sm max-w-xs">
                  Currently open for new opportunities and interesting
                  collaborations.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
