'use client';

import { motion } from 'framer-motion';
import { WorkExperience as WorkExperienceType } from '@/data/portfolio';
import { ExperienceEntry } from '@/components/ui/ExperienceEntry';

interface WorkExperienceProps { data: WorkExperienceType[]; }

export function WorkExperience({ data }: WorkExperienceProps) {
  return (
    <section id="experience" className="py-24" style={{ background: '#fff' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: '#2563EB' }}>Work Experience</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#17243A' }}>Professional Journey</h2>
          <p className="text-base max-w-lg" style={{ color: '#526176' }}>
            Over 4 years of experience across IT service, field support, and security implementation.
          </p>
        </motion.div>
        <div className="max-w-3xl">
          {data.map((exp, i) => (
            <ExperienceEntry key={exp.id} experience={exp} index={i} isLast={i === data.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
