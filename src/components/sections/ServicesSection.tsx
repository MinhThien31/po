import { FadeIn } from '../ui/FadeIn';

const services = [
  {
    num: "01",
    name: "Backend Development",
    desc: "Java, Spring Boot, RESTful APIs, JWT authentication, and WebSocket real-time communication for scalable backend systems."
  },
  {
    num: "02",
    name: "Frontend Development",
    desc: "React, TypeScript, Tailwind CSS, Material UI, and responsive UI implementation for seamless user experiences."
  },
  {
    num: "03",
    name: "Database Management",
    desc: "MySQL, Spring Data JPA, schema design, migration scripts, and transaction handling to ensure data integrity and performance."
  },
  {
    num: "04",
    name: "DevOps & Cloud",
    desc: "Docker, GitHub Actions CI/CD, AWS EC2, Oracle Cloud, Nginx, and Vercel for robust deployments and infrastructure management."
  },
  {
    num: "05",
    name: "AI & Integrations",
    desc: "FastAPI, OpenCV for video analysis, Cloudinary for media processing, and secure payment gateway integrations like ZaloPay."
  }
];

export function ServicesSection() {
  return (
    <section className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-20">
      <h2 className="text-[#0C0C0C] font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28">
        Services
      </h2>

      <div className="max-w-5xl mx-auto flex flex-col">
        {services.map((service, i) => (
          <FadeIn key={service.num} delay={i * 0.1} y={30} className="border-b border-[rgba(12,12,12,0.15)] last:border-b-0 py-8 sm:py-10 md:py-12 flex flex-col md:flex-row gap-6 md:gap-12 items-start md:items-center">
            <div className="text-[#0C0C0C] font-black text-[clamp(3rem,10vw,140px)] leading-none w-24 sm:w-32 md:w-48">
              {service.num}
            </div>
            <div className="flex flex-col gap-2 md:gap-4 flex-1">
              <h3 className="text-[#0C0C0C] font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)]">
                {service.name}
              </h3>
              <p className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] opacity-60">
                {service.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
