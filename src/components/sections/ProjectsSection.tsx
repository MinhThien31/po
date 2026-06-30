import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LiveProjectButton } from "../ui/LiveProjectButton";
import { FadeIn } from "../ui/FadeIn";
import horseRacingHome from "../../assets/projects/horse-racing/home.png";
import horseRacingDashboard from "../../assets/projects/horse-racing/dashboard.png";
import horseRacingBetting from "../../assets/projects/horse-racing/betting.png";
import coachgHome from "../../assets/projects/coach/1.png";
import coachDashboard from "../../assets/projects/coach/2.png";
import coachBetting from "../../assets/projects/coach/3.png";
import aigHome from "../../assets/projects/ai/4.png";
import aiDashboard from "../../assets/projects/ai/5.png";
import aiBetting from "../../assets/projects/ai/6.png";
const projects = [
  {
    num: "01",
    label: "Client",
    name: "CoachFinder Platform",
    link: "https://www.minhthien.io.vn/",
    images: {
      leftTop: coachDashboard,
      leftBottom: coachBetting,
      right: coachgHome,
    },
  },
  {
    num: "02",
    label: "Client",
    name: "Horse Racing Management",
    link: "https://horseracing.id.vn/",
    images: {
      leftTop: horseRacingDashboard,
      leftBottom: horseRacingBetting,
      right: horseRacingHome,
    },
  },
  {
    num: "03",
    label: "Personal",
    name: "Sport Companion AI",
    link: "https://ai.minhthien.io.vn/",
    images: {
      leftTop: aigHome,
      leftBottom: aiBetting,
      right: aiDashboard,
    },
  },
];

function ProjectCard({
  project,
  i,
  targetScale,
}: {
  project: any;
  i: number;
  targetScale: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] flex items-center justify-center sticky top-24 md:top-32"
      style={{ top: `calc(6rem + ${i * 28}px)` }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top" }}
        className="w-full max-w-6xl mx-auto rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-6 md:gap-8 h-full max-h-[80vh]"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 shrink-0">
          <div className="flex gap-6 md:gap-10 items-end">
            <span className="text-[#D7E2EA] font-black text-[clamp(3rem,10vw,140px)] leading-none -mb-2 md:-mb-4">
              {project.num}
            </span>
            <div className="flex flex-col gap-1 md:gap-2 mb-2 md:mb-4">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs md:text-sm">
                {project.label}
              </span>
              <h3 className="text-[#D7E2EA] font-medium uppercase text-[clamp(1.5rem,3vw,3rem)] leading-none">
                {project.name}
              </h3>
            </div>
          </div>
          <div className="mb-2 md:mb-4">
            <LiveProjectButton href={project.link} />
          </div>
        </div>

        <div className="flex gap-4 sm:gap-6 flex-1 min-h-0">
          <div className="w-[40%] flex flex-col gap-4 sm:gap-6 h-full">
            <div className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] h-[clamp(130px,16vw,230px)] shrink-0">
              <img
                src={project.images.leftTop}
                alt="Project Preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] flex-1 min-h-0">
              <img
                src={project.images.leftBottom}
                alt="Project Preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="w-[60%] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] h-full">
            <img
              src={project.images.right}
              alt="Project Preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-30 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none tracking-tight">
          Project
        </h2>
      </FadeIn>

      <div className="relative">
        {projects.map((project, i) => {
          const targetScale = 1 - (projects.length - 1 - i) * 0.03;
          return (
            <ProjectCard
              key={project.num}
              project={project}
              i={i}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}
