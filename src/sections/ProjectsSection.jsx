import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/portfolio";
import { motion } from "framer-motion";

const Tag = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[10px] font-poppins text-codee">
    {children}
  </span>
);

const ProjectsSection = () => {
  return (
    <section className="bg-navi text-white h-[calc(100vh-5rem)] overflow-hidden flex items-center relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-codee rounded-full blur-[120px]"
        />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col mb-12"
        >
          <p className="font-poppins text-codee text-sm uppercase tracking-widest">
            projects
          </p>
          <h2 className="font-verbatim text-6xl uppercase mt-2 leading-none">
            Selected
            work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const isMore = project.title === "More";
            return (
              <motion.a
                key={project.title}
                href={project.href}
                target={project.href?.startsWith("http") ? "_blank" : undefined}
                rel={
                  project.href?.startsWith("http") ? "noreferrer" : undefined
                }
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative h-full rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-xl p-6 transition-all duration-500 hover:bg-white/[0.07] overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-poppins text-2xl font-bold group-hover:text-codee transition-colors duration-300">
                      {project.title}
                    </h3>
                    <motion.span
                      whileHover={{ rotate: 45 }}
                      className="text-white/30 group-hover:text-codee transition-all duration-300"
                    >
                      <FiArrowUpRight size={24} />
                    </motion.span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-white/50 font-poppins leading-relaxed">
                    {(project.description || []).map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>

                  {!isMore && project.tags?.length ? (
                    <div className="mt-8 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                  ) : null}

                  {isMore && project.links?.length ? (
                    <div className="mt-8 space-y-3 font-poppins">
                      {project.links.map((l) => (
                        <div
                          key={l.label}
                          className="text-sm font-medium border-b border-white/10 pb-1 group-hover:border-codee/30 transition-colors"
                        >
                          {l.label}
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {!isMore ? (
                    <div className="mt-10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-poppins text-white/30 group-hover:text-white/60 transition-colors">
                      <span>{project.status}</span>
                      <span>{project.year}</span>
                    </div>
                  ) : null}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
