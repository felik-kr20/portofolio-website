'use client';

import { motion } from 'framer-motion';
import { WorkExperience as WorkExperienceType } from '@/data/portfolio';
import { ExperienceEntry } from '@/components/ui/ExperienceEntry';

interface WorkExperienceProps {
  data: WorkExperienceType[];
}

export function WorkExperience({ data }: WorkExperienceProps) {
  return (
    <section id="experience" className="py-24" style={{ background: '#111C2E' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-14">
          <p className="font-mono text-xs mb-2" style={{ color: '#35D6E8' }}>// WORK_EXPERIENCE</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#F5F7FA' }}>
            Professional Journey
          </h2>
          <p className="text-base max-w-lg" style={{ color: '#A8B3C5' }}>
            Over 4 years of hands-on experience across IT service, field support, and security implementation.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl">
          {data.map((exp, i) => (
            <ExperienceEntry
              key={exp.id}
              experience={exp}
              index={i}
              isLast={i === data.length - 1}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
