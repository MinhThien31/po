import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LiveProjectButton } from "../ui/LiveProjectButton";
import { FadeIn } from "../ui/FadeIn";

type Project = {
  num: string;
  label: string;
  name: string;
  role: string;
  period: string;
  link: string;
  summary: string;
  highlights: string[];
  stack: string[];
  focus: string[];
};

const projects: Project[] = [
  {
    num: "01",
    label: "Client",
    name: "CoachFinder Platform",
    role: "Full-stack Developer",
    period: "3/2026 - 5/2026",
    link: "https://www.minhthien.io.vn/",
    summary:
      "Sports coaching platform for coach discovery, booking, schedules, video library, wallet, progress tracking, notifications, and admin dashboards.",
    highlights: [
      "Built the React, TypeScript, Vite frontend and Java Spring Boot backend with MySQL.",
      "Implemented real-time chat and video-call signalling with STOMP over SockJS/WebSocket, JWT-authenticated connections, and WebRTC ICE/TURN setup.",
      "Developed layered REST APIs with controller-service-repository architecture, DTO validation, pagination, filtering, and role-based workflows.",
      "Integrated upload flows for video and image media with Cloudinary, plus coach video management, trainee submissions, likes, saves, analytics, and dashboards.",
      "Connected an AI exercise-analysis service that processes workout videos, extracts pose keypoints, detects reps, scores form quality, and returns Vietnamese coaching feedback.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Spring Boot",
      "MySQL",
      "JWT",
      "WebSocket",
      "WebRTC",
      "Cloudinary",
      "AWS EC2",
    ],
    focus: ["Coach discovery", "Booking workflow", "Realtime communication", "AI video feedback"],
  },
  {
    num: "02",
    label: "Client",
    name: "Horse Racing Management",
    role: "Backend Developer",
    period: "5/2026 - Present",
    link: "https://horseracing.id.vn/",
    summary:
      "Spring Boot backend for a horse racing system covering user/auth, role applications, owner-horse-jockey workflows, tournaments, racing schedules, betting, notifications, wallet, deposits, withdrawals, and admin finance.",
    highlights: [
      "Designed secure REST APIs with Spring Security, JWT, custom authentication filters, RBAC guards, DTO validation, exception handling, OpenAPI documentation, and audit logging.",
      "Implemented KYC for CCCD OCR and face matching using FPT.AI, including multipart upload, Cloudinary storage, ID masking, duplicate-ID checks, age validation, and lifecycle states.",
      "Developed wallet and payment logic with ledger-style transactions, hold/capture/release flows, BigDecimal money handling, withdrawal review, callback logging, and ZaloPay integration.",
      "Built race lifecycle modules for registration approval, gate assignment, check-in, violation handling, draft/final results, leaderboard snapshots, prize sharing, and referee salary configuration.",
      "Set up CI/CD through GitHub Actions to build the Maven JAR and deploy to an Oracle Cloud server through SSH/SCP with systemd service restart and deployment metadata tracking.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "FPT.AI",
      "ZaloPay",
      "OpenAPI",
      "GitHub Actions",
      "Oracle Cloud",
    ],
    focus: ["Racing lifecycle", "KYC verification", "Wallet ledger", "CI/CD deployment"],
  },
  {
    num: "03",
    label: "Personal",
    name: "Sport Companion AI",
    role: "AI Backend",
    period: "3/2026 - 5/2026",
    link: "https://ai.minhthien.io.vn/",
    summary:
      "Video form analysis service for gym exercises using a pose-estimation pipeline and exercise-specific rules to score movement quality.",
    highlights: [
      "Built a Python FastAPI service using OpenCV and MediaPipe for squat, deadlift, bench press, push-up, bicep curl, and lateral raise analysis.",
      "Returned structured JSON reports with total reps, passed reps, average score, per-rep issues, skeleton keyframes, warnings, and natural-language coaching summaries.",
      "Dockerized the API and added health/docs endpoints, upload limits, CORS configuration, and automated unit/integration tests with pytest.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "OpenCV",
      "MediaPipe",
      "Docker",
      "Pytest",
      "Pose Estimation",
      "REST API",
    ],
    focus: ["Exercise analysis", "Pose keypoints", "Rep detection", "Coaching reports"],
  },
];

function ProjectCard({
  project,
  i,
  targetScale,
}: {
  project: Project;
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
      className="min-h-[1180px] sm:min-h-[1040px] md:min-h-0 md:h-[90vh] flex items-center justify-center relative md:sticky top-24 md:top-32"
      style={{ top: `calc(6rem + ${i * 28}px)` }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top" }}
        className="w-full max-w-6xl mx-auto rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-7 flex flex-col gap-6 md:gap-7 h-full md:max-h-[86vh] overflow-hidden"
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

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-4 sm:gap-6 flex-1 md:min-h-0 overflow-visible md:overflow-y-auto pr-1">
          <div className="flex flex-col gap-4 sm:gap-6 md:min-h-0">
            <div className="rounded-[28px] sm:rounded-[34px] md:rounded-[42px] border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.04] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="text-[#D7E2EA] text-sm sm:text-base font-semibold uppercase tracking-[0.18em]">
                  {project.role}
                </span>
                <span className="text-[#D7E2EA]/60 text-xs sm:text-sm font-medium">
                  {project.period}
                </span>
              </div>
              <p className="text-[#D7E2EA]/82 text-sm sm:text-base leading-relaxed">
                {project.summary}
              </p>
            </div>
            <div className="rounded-[28px] sm:rounded-[34px] md:rounded-[42px] border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.04] p-5 sm:p-6">
              <h4 className="text-[#D7E2EA]/60 uppercase tracking-[0.18em] text-xs sm:text-sm mb-4">
                Focus Areas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.focus.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[#D7E2EA]/14 bg-[#0C0C0C] px-4 py-3 text-[#D7E2EA] text-sm font-medium"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-[28px] sm:rounded-[34px] md:rounded-[42px] border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.04] p-5 sm:p-6 flex flex-col md:min-h-0">
            <h4 className="text-[#D7E2EA]/60 uppercase tracking-[0.18em] text-xs sm:text-sm mb-4">
              Technical Experience
            </h4>
            <ul className="space-y-3 md:space-y-2.5 text-[#D7E2EA]/82 text-sm sm:text-[15px] md:text-sm leading-relaxed">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D7E2EA]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 md:mt-4 pt-5 md:pt-4 border-t border-[#D7E2EA]/14">
              <h4 className="text-[#D7E2EA]/60 uppercase tracking-[0.18em] text-xs sm:text-sm mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D7E2EA]/18 bg-[#D7E2EA]/8 px-3 py-1.5 text-xs sm:text-sm text-[#D7E2EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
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
