import { skills } from "../data/portfolio";
import { FiCode, FiPenTool, FiServer, FiUsers } from "react-icons/fi";
import { motion } from "framer-motion";

const ProgressRow = ({ label, value }) => {
  return (
    <div className="space-y-2 group/row">
      <div className="flex items-center justify-between gap-4 font-poppins text-sm px-1">
        <span className="text-white/70 group-hover/row:text-white transition-colors">
          {label}
        </span>
        <span className="text-white/40 group-hover/row:text-codee transition-colors font-mono">
          {value}%
        </span>
      </div>
      <div className="h-[6px] w-full rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.max(0, Math.min(100, value))}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="h-full rounded-full bg-gradient-to-r from-codee to-emerald-400"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

const Card = ({ icon: Icon, title, items, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-xl p-6 hover:bg-white/[0.05] transition-all duration-300 group"
  >
    <h3 className="flex items-center gap-3 font-poppins text-lg font-bold text-white mb-6">
      <div className="p-2 rounded-lg bg-codee/10 text-codee group-hover:bg-codee group-hover:text-black transition-all duration-300">
        <Icon size={20} />
      </div>
      <span className="tracking-tight">{title}</span>
    </h3>
    <div className="space-y-5">
      {items.map((it) => (
        <ProgressRow key={it.label} label={it.label} value={it.value} />
      ))}
    </div>
  </motion.div>
);

const SkillsSection = () => {
  return (
    <section className="bg-navi text-white h-[calc(100vh-5rem)] overflow-hidden flex items-center relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-codee via-transparent to-transparent blur-[100px]" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-poppins text-codee text-sm uppercase tracking-[0.3em] mb-2 font-semibold">
            expertise
          </p>
          <h2 className="font-verbatim text-6xl uppercase tracking-tighter">
            Bring to the table
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            icon={FiCode}
            title="Frontend"
            items={skills.frontend}
            index={0}
          />
          <Card
            icon={FiServer}
            title="Backend"
            items={skills.backend}
            index={1}
          />
          <Card
            icon={FiPenTool}
            title="Design"
            items={skills.design}
            index={2}
          />
          <Card
            icon={FiUsers}
            title="Soft Skills"
            items={skills.soft}
            index={3}
          />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
