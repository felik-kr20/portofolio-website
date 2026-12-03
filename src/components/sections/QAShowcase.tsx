'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, FileText, ListChecks, Play, Bug, RefreshCw, CheckCircle2, ChevronRight } from 'lucide-react';

const STEPS = [
  { id: 1, short: 'REQ',  title: 'Requirement Review',   icon: ClipboardList, color: '#2563EB',
    desc: 'Memahami kebutuhan fungsional aplikasi, memastikan scope pengujian jelas, dan mengidentifikasi fitur yang perlu diuji berdasarkan spesifikasi.' },
  { id: 2, short: 'PLAN', title: 'Test Scenario',         icon: FileText,      color: '#0891B2',
    desc: 'Menyusun skenario pengujian berdasarkan alur fungsi aplikasi — mencakup happy path, edge case, dan negative scenario.' },
  { id: 3, short: 'EXEC', title: 'Functional Testing',    icon: Play,          color: '#7C3AED',
    desc: 'Menjalankan test case secara sistematis dan mencatat hasil aktual vs expected. Setiap kasus ditandai Pass, Fail, atau Blocked.' },
  { id: 4, short: 'BUG',  title: 'Bug Identification',    icon: Bug,           color: '#DC2626',
    desc: 'Mengidentifikasi kesalahan, ketidaksesuaian, atau perilaku tak terduga dari aplikasi dibandingkan requirement yang ditetapkan.' },
  { id: 5, short: 'RPT',  title: 'Bug Reporting',         icon: ListChecks,    color: '#D97706',
    desc: 'Mendokumentasikan bug — Bug ID, judul, severity, langkah reproduksi, expected vs actual result, dan environment.' },
  { id: 6, short: 'RE',   title: 'Retesting',             icon: RefreshCw,     color: '#16A34A',
    desc: 'Melakukan pengujian ulang setelah developer memperbaiki bug untuk memastikan perbaikan berhasil dan sesuai ekspektasi.' },
  { id: 7, short: 'REG',  title: 'Regression Testing',    icon: RefreshCw,     color: '#0891B2',
    desc: 'Memastikan perbaikan bug tidak merusak fungsi-fungsi lain yang sebelumnya sudah berjalan dengan baik.' },
  { id: 8, short: 'SIGN', title: 'Final Verification',    icon: CheckCircle2,  color: '#16A34A',
    desc: 'Verifikasi akhir bahwa semua critical/high bug sudah resolved, coverage memenuhi kriteria, dan aplikasi siap production.' },
];

const DEMO_CASES = [
  { id: 'TC-001', scenario: 'Login dengan kredensial valid',  expected: 'Berhasil masuk ke dashboard',    status: 'PASS' as const },
  { id: 'TC-002', scenario: 'Submit data absensi valid',      expected: 'Data tersimpan & muncul di laporan', status: 'PASS' as const },
  { id: 'TC-003', scenario: 'Login password salah 3x',        expected: 'Akun terkunci sementara',        status: 'FAIL' as const },
];

const DEMO_BUG = {
  id: 'BR-001', severity: 'Medium', title: 'Date field menerima format tidak valid',
  steps: ['Buka menu Absensi', 'Isi tanggal dengan "32/13/2024"', 'Klik Simpan'],
  expected: 'Sistem menampilkan error validasi format tanggal',
  actual: 'Data tersimpan tanpa validasi apapun',
};

export function QAShowcase() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section id="qa" className="py-24" style={{ background: '#fff' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: '#2563EB' }}>QA & Testing</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#17243A' }}>Software Testing Workflow</h2>
          <p className="text-base max-w-lg" style={{ color: '#526176' }}>
            Pendekatan manual testing terstruktur dari requirement review hingga final verification sebelum go-live.
          </p>
        </motion.div>

        {/* Steps — horizontal scroll on mobile */}
        <div className="overflow-x-auto pb-2 mb-6">
          <div className="flex items-center gap-0 min-w-max">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              const isDone = i < active;
              return (
                <div key={s.id} className="flex items-center">
                  <button onClick={() => setActive(i)}
                    className="flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl transition-all duration-150"
                    style={{ background: isActive ? `${s.color}08` : 'transparent', border: isActive ? `1px solid ${s.color}25` : '1px solid transparent', minWidth: 76 }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                      style={{
                        background: isActive ? s.color : isDone ? 'rgba(22,163,74,0.1)' : '#F5F7FB',
                        border: `1px solid ${isActive ? s.color : isDone ? 'rgba(22,163,74,0.3)' : '#E2E8F0'}`,
                      }}>
                      {isDone
                        ? <CheckCircle2 size={16} style={{ color: '#16A34A' }} />
                        : <Icon size={16} style={{ color: isActive ? '#fff' : '#94A3B8' }} />
                      }
                    </div>
                    <span className="text-xs font-bold" style={{ color: isActive ? s.color : '#94A3B8' }}>{s.short}</span>
                    <span className="text-xs text-center hidden sm:block" style={{ color: isActive ? '#17243A' : '#94A3B8', maxWidth: 68 }}>{s.title}</span>
                  </button>
                  {i < STEPS.length - 1 && (
                    <ChevronRight size={14} className="mx-0.5 shrink-0"
                      style={{ color: i < active ? '#16A34A' : '#E2E8F0' }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active step panel */}
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl p-6 mb-12 flex items-start gap-5"
            style={{ background: '#F5F7FB', border: `1px solid ${step.color}20` }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${step.color}10` }}>
              <step.icon size={22} style={{ color: step.color }} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-semibold" style={{ color: step.color }}>Step {step.id}/{STEPS.length}</span>
                <span className="w-1 h-1 rounded-full" style={{ background: step.color }} />
                <span className="text-xs" style={{ color: '#94A3B8' }}>{step.short}</span>
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#17243A' }}>{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#526176' }}>{step.desc}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Demo label */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
          style={{ background: 'rgba(217,119,6,0.08)', border: '1px solid rgba(217,119,6,0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#D97706' }} />
          <span className="text-xs font-semibold" style={{ color: '#D97706' }}>
            DEMO ILLUSTRATION — Bukan dokumentasi project nyata
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Test Cases */}
          <div>
            <p className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: '#17243A' }}>
              <ListChecks size={15} style={{ color: '#2563EB' }} />Demo Test Cases
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #E2E8F0' }}>
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ background: '#F5F7FB' }}>
                    {['ID', 'Scenario', 'Expected', 'Status'].map(h => (
                      <th key={h} className="px-4 py-2.5 text-left font-semibold" style={{ color: '#94A3B8' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DEMO_CASES.map((tc, i) => (
                    <tr key={tc.id} style={{ borderTop: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFBFF' }}>
                      <td className="px-4 py-3 font-mono font-semibold" style={{ color: '#2563EB' }}>{tc.id}</td>
                      <td className="px-4 py-3" style={{ color: '#526176' }}>{tc.scenario}</td>
                      <td className="px-4 py-3" style={{ color: '#526176' }}>{tc.expected}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{
                            background: tc.status === 'PASS' ? 'rgba(22,163,74,0.1)' : 'rgba(220,38,38,0.1)',
                            color: tc.status === 'PASS' ? '#16A34A' : '#DC2626',
                          }}>{tc.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bug Report */}
          <div>
            <p className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: '#17243A' }}>
              <Bug size={15} style={{ color: '#DC2626' }} />Demo Bug Report
            </p>
            <div className="rounded-2xl p-5 flex flex-col gap-4"
              style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-mono" style={{ color: '#94A3B8' }}>{DEMO_BUG.id}</span>
                  <p className="text-sm font-bold mt-0.5" style={{ color: '#17243A' }}>{DEMO_BUG.title}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold shrink-0"
                  style={{ background: 'rgba(217,119,6,0.1)', color: '#D97706', border: '1px solid rgba(217,119,6,0.2)' }}>
                  {DEMO_BUG.severity}
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#2563EB' }}>Steps to Reproduce</p>
                <ol className="flex flex-col gap-1">
                  {DEMO_BUG.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#526176' }}>
                      <span className="font-semibold shrink-0" style={{ color: '#94A3B8' }}>{i + 1}.</span>{s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl" style={{ background: 'rgba(22,163,74,0.06)', border: '1px solid rgba(22,163,74,0.15)' }}>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#16A34A' }}>Expected</p>
                  <p className="text-xs" style={{ color: '#526176' }}>{DEMO_BUG.expected}</p>
                </div>
                <div className="p-3 rounded-xl" style={{ background: 'rgba(220,38,38,0.06)', border: '1px solid rgba(220,38,38,0.15)' }}>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#DC2626' }}>Actual</p>
                  <p className="text-xs" style={{ color: '#526176' }}>{DEMO_BUG.actual}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
