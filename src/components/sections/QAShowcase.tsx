'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, FileText, ListChecks, Play, Bug, RefreshCw, CheckCircle2, ChevronRight } from 'lucide-react';

const STEPS = [
  {
    id: 1, short: 'REQ',
    title: 'Requirement Review',
    icon: ClipboardList,
    color: '#3987FF',
    desc: 'Memahami kebutuhan fungsional aplikasi, memastikan scope pengujian jelas, dan mengidentifikasi fitur-fitur yang perlu diuji berdasarkan spesifikasi.',
  },
  {
    id: 2, short: 'PLAN',
    title: 'Test Scenario',
    icon: FileText,
    color: '#35D6E8',
    desc: 'Menyusun skenario pengujian berdasarkan alur fungsi aplikasi — mencakup happy path, edge case, dan negative scenario.',
  },
  {
    id: 3, short: 'EXEC',
    title: 'Functional Testing',
    icon: Play,
    color: '#a78bfa',
    desc: 'Menjalankan test case secara sistematis dan mencatat hasil aktual vs expected. Setiap kasus ditandai Pass, Fail, atau Blocked.',
  },
  {
    id: 4, short: 'BUG',
    title: 'Bug Identification',
    icon: Bug,
    color: '#f87171',
    desc: 'Mengidentifikasi kesalahan, ketidaksesuaian, atau perilaku tak terduga dari aplikasi dibandingkan requirement yang ditetapkan.',
  },
  {
    id: 5, short: 'RPT',
    title: 'Bug Reporting',
    icon: ListChecks,
    color: '#f59e0b',
    desc: 'Mendokumentasikan bug dengan lengkap — Bug ID, judul, severity, langkah reproduksi, expected vs actual result, dan environment.',
  },
  {
    id: 6, short: 'RE',
    title: 'Retesting',
    icon: RefreshCw,
    color: '#34d399',
    desc: 'Melakukan pengujian ulang setelah developer memperbaiki bug untuk memastikan perbaikan berhasil dan sesuai ekspektasi.',
  },
  {
    id: 7, short: 'REG',
    title: 'Regression Testing',
    icon: RefreshCw,
    color: '#35D6E8',
    desc: 'Memastikan perbaikan bug tidak merusak fungsi-fungsi lain yang sebelumnya sudah berjalan dengan baik.',
  },
  {
    id: 8, short: 'SIGN',
    title: 'Final Verification',
    icon: CheckCircle2,
    color: '#10b981',
    desc: 'Verifikasi akhir bahwa semua critical/high bug sudah resolved, coverage memenuhi kriteria, dan aplikasi siap production.',
  },
];

const DEMO_CASES = [
  { id: 'TC-001', scenario: 'Login dengan kredensial valid', expected: 'Berhasil masuk ke dashboard', status: 'PASS' as const },
  { id: 'TC-002', scenario: 'Submit data absensi valid', expected: 'Data tersimpan & muncul di laporan', status: 'PASS' as const },
  { id: 'TC-003', scenario: 'Login password salah 3x', expected: 'Akun terkunci sementara', status: 'FAIL' as const },
];

const DEMO_BUG = {
  id: 'BR-001', severity: 'Medium',
  title: 'Date field menerima format tidak valid',
  steps: ['Buka menu Absensi', 'Isi tanggal dengan "32/13/2024"', 'Klik Simpan'],
  expected: 'Sistem menampilkan error validasi format tanggal',
  actual: 'Data tersimpan tanpa validasi apapun',
};

export function QAShowcase() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];
  const StepIcon = step.icon;

  return (
    <section id="qa" className="py-24" style={{ background: '#111C2E' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
          <p className="font-mono text-xs mb-2" style={{ color: '#35D6E8' }}>// QA_TESTING_WORKFLOW</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#F5F7FA' }}>
            Software Testing Process
          </h2>
          <p className="text-base max-w-lg" style={{ color: '#A8B3C5' }}>
            Pendekatan manual testing terstruktur dari requirement review hingga final verification sebelum go-live.
          </p>
        </motion.div>

        {/* Workflow steps — horizontal scrollable on mobile */}
        <div className="mb-6 overflow-x-auto pb-2">
          <div className="flex items-center gap-0 min-w-max">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              const isDone = i < active;
              return (
                <div key={s.id} className="flex items-center">
                  <button
                    onClick={() => setActive(i)}
                    className="flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl transition-all duration-150 group"
                    style={{
                      background: isActive ? `${s.color}15` : 'transparent',
                      border: isActive ? `1px solid ${s.color}40` : '1px solid transparent',
                      minWidth: 76,
                    }}
                  >
                    <div className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150"
                      style={{
                        background: isActive ? s.color : isDone ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${isActive ? s.color : isDone ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.1)'}`,
                      }}>
                      {isDone
                        ? <CheckCircle2 size={16} style={{ color: '#10b981' }} />
                        : <Icon size={16} style={{ color: isActive ? '#fff' : '#5A6478' }} />
                      }
                    </div>
                    <span className="font-mono text-xs font-bold"
                      style={{ color: isActive ? s.color : '#5A6478' }}>{s.short}</span>
                    <span className="text-xs text-center leading-tight hidden sm:block"
                      style={{ color: isActive ? '#F5F7FA' : '#5A6478', maxWidth: 68 }}>{s.title}</span>
                  </button>
                  {i < STEPS.length - 1 && (
                    <ChevronRight size={14} className="mx-0.5 shrink-0"
                      style={{ color: i < active ? '#10b981' : 'rgba(255,255,255,0.1)' }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active step description */}
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl p-6 mb-12 flex items-start gap-5"
            style={{ background: '#17243A', border: `1px solid ${step.color}25` }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${step.color}18` }}>
              <StepIcon size={22} style={{ color: step.color }} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-mono text-xs" style={{ color: step.color }}>
                  STEP {step.id}/{STEPS.length}
                </span>
                <span className="w-1 h-1 rounded-full" style={{ background: step.color }} />
                <span className="text-xs" style={{ color: '#5A6478' }}>{step.short}</span>
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#F5F7FA' }}>{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#A8B3C5' }}>{step.desc}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Demo section */}
        <div className="rounded-xl px-4 py-2 mb-8 inline-flex items-center gap-2"
          style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#f59e0b' }} />
          <span className="text-xs font-mono" style={{ color: '#f59e0b' }}>
            DEMO ILLUSTRATION — Bukan dokumentasi project nyata
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Demo Test Cases */}
          <div>
            <p className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: '#F5F7FA' }}>
              <ListChecks size={15} style={{ color: '#3987FF' }} />
              Demo Test Cases
            </p>
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ background: 'rgba(57,135,255,0.08)' }}>
                    <th className="px-4 py-2.5 text-left font-semibold" style={{ color: '#5A6478' }}>ID</th>
                    <th className="px-4 py-2.5 text-left font-semibold" style={{ color: '#5A6478' }}>Scenario</th>
                    <th className="px-4 py-2.5 text-left font-semibold" style={{ color: '#5A6478' }}>Expected</th>
                    <th className="px-4 py-2.5 text-center font-semibold" style={{ color: '#5A6478' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {DEMO_CASES.map((tc, i) => (
                    <tr key={tc.id}
                      style={{ background: i % 2 === 0 ? 'rgba(23,36,58,0.5)' : 'rgba(11,18,32,0.4)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                      <td className="px-4 py-3 font-mono" style={{ color: '#3987FF' }}>{tc.id}</td>
                      <td className="px-4 py-3" style={{ color: '#A8B3C5' }}>{tc.scenario}</td>
                      <td className="px-4 py-3" style={{ color: '#A8B3C5' }}>{tc.expected}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{
                            background: tc.status === 'PASS' ? 'rgba(16,185,129,0.12)' : 'rgba(248,113,113,0.12)',
                            color: tc.status === 'PASS' ? '#10b981' : '#f87171',
                          }}>
                          {tc.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Demo Bug Report */}
          <div>
            <p className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: '#F5F7FA' }}>
              <Bug size={15} style={{ color: '#f87171' }} />
              Demo Bug Report
            </p>
            <div className="rounded-xl p-5 flex flex-col gap-4"
              style={{ background: '#17243A', border: '1px solid rgba(248,113,113,0.15)' }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs" style={{ color: '#5A6478' }}>{DEMO_BUG.id}</span>
                  <p className="text-sm font-bold mt-0.5" style={{ color: '#F5F7FA' }}>{DEMO_BUG.title}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold shrink-0"
                  style={{ background: 'rgba(245,158,11,0.12)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.2)' }}>
                  {DEMO_BUG.severity}
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#3987FF' }}>Steps to Reproduce</p>
                <ol className="flex flex-col gap-1">
                  {DEMO_BUG.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#A8B3C5' }}>
                      <span className="font-mono shrink-0" style={{ color: '#5A6478' }}>{i + 1}.</span>{s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#10b981' }}>Expected</p>
                  <p className="text-xs" style={{ color: '#A8B3C5' }}>{DEMO_BUG.expected}</p>
                </div>
                <div className="p-3 rounded-lg" style={{ background: 'rgba(248,113,113,0.06)', border: '1px solid rgba(248,113,113,0.15)' }}>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#f87171' }}>Actual</p>
                  <p className="text-xs" style={{ color: '#A8B3C5' }}>{DEMO_BUG.actual}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
