import { useEffect, useState } from 'react';
import amazonCertificate from '../../assets/certificates/amazon-junior-software-developer.png';
import projectManagementCertificate from '../../assets/certificates/project-management-principles.png';
import webDesignCertificate from '../../assets/certificates/web-design-for-everybody.png';
import uxCertificate from '../../assets/certificates/user-experience-research-design.svg';
import softwareLifecycleCertificate from '../../assets/certificates/software-development-lifecycle.png';
import certNexusCertificate from '../../assets/certificates/certnexus-ethical-emerging-technologist.png';
import oopJavaCertificate from '../../assets/certificates/object-oriented-programming-java.png';
import academicSkillsCertificate from '../../assets/certificates/academic-skills-university-success.png';

const row1Original = [
  amazonCertificate,
  projectManagementCertificate,
  webDesignCertificate,
  uxCertificate
];

const row2Original = [
  softwareLifecycleCertificate,
  certNexusCertificate,
  oopJavaCertificate,
  academicSkillsCertificate
];

const row1 = [...row1Original, ...row1Original, ...row1Original];
const row2 = [...row2Original, ...row2Original, ...row2Original];

export function MarqueeSection() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('marquee-section');
      if (section) {
        const sectionTop = section.offsetTop;
        const currentOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
        setOffset(currentOffset);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="marquee-section" className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-3">
      <div 
        className="flex gap-3 will-change-transform whitespace-nowrap"
        style={{ transform: `translateX(${offset - 200}px)` }}
      >
        {row1.map((src, i) => (
          <img key={`r1-${i}`} src={src} alt="Project Preview" className="w-[420px] h-[270px] rounded-2xl object-cover shrink-0" loading="lazy" />
        ))}
      </div>
      
      <div 
        className="flex gap-3 will-change-transform whitespace-nowrap"
        style={{ transform: `translateX(${-(offset - 200)}px)` }}
      >
        {row2.map((src, i) => (
          <img key={`r2-${i}`} src={src} alt="Project Preview" className="w-[420px] h-[270px] rounded-2xl object-cover shrink-0" loading="lazy" />
        ))}
      </div>
    </section>
  );
}
