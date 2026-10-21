import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

// ─── Shared CV data (identical to cv/page.tsx) ────────────────────────────────
const softSkills = [
  'Manajemen waktu dan penentuan prioritas kerja',
  'Komunikasi efektif dengan user, client, dan tim',
  'Teamwork dan kolaborasi lintas divisi',
  'Problem solving dan analytical thinking',
  'Tanggung jawab dan disiplin kerja',
  'Adaptif terhadap teknologi dan sistem baru',
  'Teliti dalam testing dan troubleshooting',
  'Customer service oriented',
  'Mampu bekerja di bawah tekanan dan sistem standby',
];

const hardSkills = [
  'IT Support & Technical Support',
  'Troubleshooting hardware dan software',
  'Setup & konfigurasi PC, laptop, printer',
  'Testing & Quality Assurance aplikasi',
  'HRMS, POS/Kasir, TMS, Website System',
  'Project handling & PIC aplikasi',
  'Networking (LAN, WAN, Routing & Switching dasar)',
  'Linux Server (basic administration)',
  'Security Software (Carbon Black EDR)',
  'Monitoring Host to Host',
  'Instalasi UMPC',
  'Microsoft Word & Excel (reporting & dokumentasi)',
  'CCTV installation & basic maintenance',
];

const certifications = [
  {
    issuer: 'Balai Pelatihan dan Pengembangan Teknologi dan Komunikasi',
    items: [{ name: 'Skema Teknisi Utama Jaringan Komputer', date: '2-4 Mei 2018' }],
  },
  {
    issuer: 'Cisco Networking Academy',
    items: [
      { name: 'CCNA Routing and Switching Introduction to Network', date: '3 Agustus 2018' },
      { name: 'CCNA Routing and Switching Essentials', date: '6 Februari 2019' },
      { name: 'CCNA Security', date: '18 Agustus 2020' },
    ],
  },
];

const experiences = [
  {
    title: 'IT Service Staff',
    company: 'PT Sentra Inovasi Solusindo',
    period: 'Oktober 2023 – April 2027',
    items: [
      'Memberikan dukungan teknis (service) untuk perangkat PC, laptop, dan printer',
      'Menyiapkan dan melakukan konfigurasi perangkat pendukung operasional kerja',
      'Melakukan testing dan quality assurance aplikasi Kasir, HRMS, TMS, dan aplikasi Sales',
      'Melakukan setup serta menjadi PIC aplikasi HRMS untuk PT Thai Makmur dan PT Tri Boga Abadi',
      'Melakukan setup aplikasi kasir (Vireo POS) untuk customer UMKM dan memberikan training kepada customer/client',
      'Menjadi PIC Project aplikasi TMS (Tracking Management System) di PT Dino Logistics Perkasa',
      'Menjadi PIC Project aplikasi Petty Cash System di PT Dino Logistics Perkasa',
      'Menjadi PIC Project Website System di PT Dino Logistics Perkasa',
      'Melakukan testing dan implementasi proyek aplikasi Visualization Sequence Stacking for Big Part untuk PT Toyota',
      'Menjadi PIC Project aplikasi platform Messaging Channel',
      'Menjadi PIC Project aplikasi platform Bonusmu.id untuk PT Bintang Mahameru Utama',
      'Melakukan standby sebagai Call Center dan Host to Host untuk monitoring dan support sistem',
    ],
  },
  {
    title: 'IT Staff',
    company: 'PT Leader IT Service Solutions',
    period: 'Januari 2023 – Juli 2023',
    items: [
      'Bertugas di area pertambangan batu bara milik KPC Kalimantan Timur',
      'Melakukan instalasi UMPC pada unit kendaraan berat',
      'Melakukan pengecekan perangkat secara berkala',
      'Melakukan troubleshooting jika terjadi kendala pada perangkat',
    ],
  },
  {
    title: 'IT Support',
    company: 'PT Lintas Teknologi Indonesia',
    period: 'Juni 2021 – Oktober 2021',
    items: [
      'Bertugas sebagai IT Support di PT Lintas Teknologi Indonesia',
      'Melakukan implementasi security software Carbon Black EDR (APP/CTR) pada perangkat PT Telkomsel',
      'Membuat laporan pekerjaan harian tim IT',
    ],
  },
  {
    title: 'Magang',
    company: 'Kementerian Perindustrian',
    period: 'Agustus 2019 – September 2019',
    items: [
      'Memberikan dukungan administratif dan operasional kantor',
      'Melakukan pengecekan serta input data ke dalam database',
    ],
  },
];

// ─── Layout constants ─────────────────────────────────────────────────────────
const W  = 595.28;
const H  = 841.89;
const ML = 45;
const MR = 45;
const MT = 36;
const MB = 36;
const TW = W - ML - MR;

const FS_BODY   = 8.5;
const FS_SMALL  = 8;
const FS_SEC    = 9;
const FS_JOB    = 9;
const LH_BODY   = 12.5;
const LH_BULLET = 12;

// ─── Helper: wrap text into lines ────────────────────────────────────────────
function wrapText(
  text: string,
  maxWidth: number,
  fontSize: number,
  font: { widthOfTextAtSize: (t: string, s: number) => number }
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? current + ' ' + word : word;
    if (font.widthOfTextAtSize(test, fontSize) > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// ─── Height estimators ────────────────────────────────────────────────────────
function bulletHeight(
  text: string,
  maxWidth: number,
  fontSize: number,
  font: { widthOfTextAtSize: (t: string, s: number) => number }
): number {
  const lines = wrapText(text, maxWidth, fontSize, font);
  return lines.length * LH_BULLET;
}

// ─── Main generator ───────────────────────────────────────────────────────────
export async function generateCVPdf(): Promise<Uint8Array> {
  const doc  = await PDFDocument.create();
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const reg  = await doc.embedFont(StandardFonts.Helvetica);

  const black = rgb(0.07, 0.07, 0.07);
  const dark  = rgb(0.2,  0.2,  0.2);
  const gray  = rgb(0.4,  0.4,  0.4);
  const lgray = rgb(0.55, 0.55, 0.55);

  let page = doc.addPage([W, H]);
  let y = H - MT;

  // ── Page management ──────────────────────────────────────────────────────────
  const newPage = () => {
    page = doc.addPage([W, H]);
    y = H - MT;
  };

  const ensureSpace = (needed: number) => {
    if (y - needed < MB) newPage();
  };

  // ── Draw helpers ─────────────────────────────────────────────────────────────
  const text = (
    t: string, x: number, yPos: number, sz: number,
    font: typeof bold, color = black
  ) => page.drawText(t, { x, y: yPos, size: sz, font, color });

  const drawWrappedBullet = (
    str: string, x: number, indentX: number, maxW: number
  ) => {
    const lines = wrapText(str, maxW, FS_BODY, reg);
    ensureSpace(lines.length * LH_BULLET + 2);
    // bullet dot on first line
    text('•', x, y, FS_BODY, reg, dark);
    lines.forEach((line, i) => {
      text(line, indentX, y, FS_BODY, reg, black);
      if (i < lines.length - 1) y -= LH_BULLET;
    });
    y -= LH_BULLET;
  };

  const drawSection = (title: string) => {
    ensureSpace(20);
    y -= 6;
    text(title, ML, y, FS_SEC, bold, black);
    y -= 3;
    page.drawLine({
      start: { x: ML, y }, end: { x: W - MR, y },
      thickness: 0.75, color: dark,
    });
    y -= 8;
  };

  // ── HEADER ───────────────────────────────────────────────────────────────────
  const name = 'FELIK KRISWANTO';
  const nameW = bold.widthOfTextAtSize(name, 16);
  text(name, (W - nameW) / 2, y, 16, bold, black);
  y -= 17;

  const sub = 'IT Support & Technical Support Specialist';
  const subW = reg.widthOfTextAtSize(sub, 10);
  text(sub, (W - subW) / 2, y, 10, reg, gray);
  y -= 13;

  const contact = 'Felik103@gmail.com  |  +62 899-7671-236  |  Bekasi, Jawa Barat, Indonesia';
  const contactW = reg.widthOfTextAtSize(contact, FS_SMALL);
  text(contact, (W - contactW) / 2, y, FS_SMALL, reg, lgray);
  y -= 16;

  // ── RINGKASAN PROFIL ──────────────────────────────────────────────────────────
  drawSection('RINGKASAN PROFIL');
  const summaryLines = wrapText(
    'Profesional IT Support dengan pengalaman lebih dari 4 tahun di bidang IT sebagai IT Service Staff dan IT Support, dengan keahlian dalam technical support, implementasi sistem, testing aplikasi, serta penanganan project aplikasi seperti HRMS, POS/Kasir, TMS, dan Website System. Berpengalaman sebagai PIC project dan aplikasi, melakukan troubleshooting perangkat dan sistem, serta memberikan training kepada user dan client. Lulusan S1 Teknik Informatika konsentrasi Networking dari STMIK Nusa Mandiri Jakarta dengan IPK 3,61. Pribadi yang jujur, teliti, bertanggung jawab, komunikatif, dan adaptif terhadap teknologi baru.',
    TW, FS_BODY, reg
  );
  summaryLines.forEach(line => {
    text(line, ML, y, FS_BODY, reg, black);
    y -= LH_BODY;
  });
  y -= 2;

  // ── PENGALAMAN KERJA ──────────────────────────────────────────────────────────
  drawSection('PENGALAMAN KERJA');
  const bulletIndent = ML + 12;
  const bulletWidth  = TW - 12;

  for (const exp of experiences) {
    // Estimate height needed for this entry
    const bulletsTotalH = exp.items.reduce((sum, item) => {
      const lines = wrapText(item, bulletWidth, FS_BODY, reg);
      return sum + lines.length * LH_BULLET;
    }, 0);
    ensureSpace(LH_BODY + bulletsTotalH + 6);

    // Job header row
    const jobLabel = exp.title + ',  ' + exp.company;
    const periodW  = reg.widthOfTextAtSize(exp.period, FS_SMALL);
    text(jobLabel, ML, y, FS_JOB, bold, black);
    text(exp.period, W - MR - periodW, y, FS_SMALL, reg, lgray);
    y -= LH_BODY;

    // Bullet items
    for (const item of exp.items) {
      drawWrappedBullet(item, ML + 2, bulletIndent, bulletWidth);
    }
    y -= 3;
  }

  // ── PENDIDIKAN ───────────────────────────────────────────────────────────────
  drawSection('PENDIDIKAN');
  const eduEntries = [
    { label: 'S1 Teknik Informatika (Networking),  STMIK Nusa Mandiri Jakarta', period: '2016–2020', note: 'IPK: 3,61' },
    { label: 'SMK Teknik Komputer dan Jaringan,  SMK Tinta Emas Indonesia',     period: '2013–2016' },
    { label: 'SMP Negeri 10 Kota Bekasi,  Kota Bekasi, Jawa Barat',             period: '2010–2013' },
    { label: 'SD Negeri Padurenan 1,  Bekasi, Jawa Barat',                      period: '2004–2010' },
  ];
  for (const e of eduEntries) {
    ensureSpace(e.note ? 26 : 14);
    const pw = reg.widthOfTextAtSize(e.period, FS_SMALL);
    text(e.label,  ML,          y, FS_JOB,   bold, black);
    text(e.period, W - MR - pw, y, FS_SMALL, reg,  lgray);
    y -= LH_BODY;
    if (e.note) {
      text(e.note, ML + 8, y, FS_SMALL, reg, gray);
      y -= LH_BODY;
    }
  }
  y -= 2;

  // ── SERTIFIKASI ───────────────────────────────────────────────────────────────
  drawSection('SERTIFIKASI');
  for (const group of certifications) {
    ensureSpace(14 + group.items.length * LH_BULLET);
    text(group.issuer, ML, y, FS_BODY, bold, black);
    y -= LH_BODY;
    for (const item of group.items) {
      ensureSpace(LH_BULLET);
      const certLine = item.name + '  —  ' + item.date;
      text('•', ML + 2,  y, FS_BODY, reg, dark);
      text(certLine,     ML + 12, y, FS_BODY, reg, black);
      y -= LH_BULLET;
    }
    y -= 3;
  }

  // ── KETERAMPILAN (2 columns) ──────────────────────────────────────────────────
  drawSection('KETERAMPILAN');

  const colGap  = 16;
  const colW    = (TW - colGap) / 2;
  const col2X   = ML + colW + colGap;

  // Column headers
  ensureSpace(14);
  text('Soft Skill', ML,    y, FS_JOB, bold, black);
  text('Hard Skill', col2X, y, FS_JOB, bold, black);
  y -= 13;

  const maxSkills = Math.max(softSkills.length, hardSkills.length);
  for (let i = 0; i < maxSkills; i++) {
    ensureSpace(LH_BULLET + 2);

    if (softSkills[i]) {
      const sLines = wrapText(softSkills[i], colW - 12, FS_BODY, reg);
      text('•', ML + 2, y, FS_BODY, reg, dark);
      sLines.forEach((line, li) => {
        text(line, ML + 12, y, FS_BODY, reg, black);
        if (li < sLines.length - 1) y -= LH_BULLET;
      });
    }

    if (hardSkills[i]) {
      const hLines = wrapText(hardSkills[i], colW - 12, FS_BODY, reg);
      // reset y to row start for right column
      const rowY = y;
      text('•', col2X + 2, rowY, FS_BODY, reg, dark);
      hLines.forEach((line, li) => {
        text(line, col2X + 12, rowY - li * LH_BULLET, FS_BODY, reg, black);
      });
    }

    y -= LH_BULLET + 1;
  }

  return await doc.save();
}