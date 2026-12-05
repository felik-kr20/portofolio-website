'use client';

import { useState, useCallback } from 'react';

interface Fields {
  nama: string;
  company: string;
  email: string;
  whatsapp: string;
}

interface Errors {
  nama?: string;
  company?: string;
  email?: string;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useCVEmailForm(onSuccess?: () => void) {
  const [fields, setFields] = useState<Fields>({ nama: '', company: '', email: '', whatsapp: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  }, []);

  const validate = (): boolean => {
    const newErrors: Errors = {};
    if (!fields.nama.trim()) newErrors.nama = 'Nama lengkap wajib diisi.';
    if (!fields.company.trim()) newErrors.company = 'Nama perusahaan wajib diisi.';
    if (!fields.email.trim()) {
      newErrors.email = 'Email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      newErrors.email = 'Format email tidak valid.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setErrorMessage('');

    try {
      // 1. Save to Google Sheets via Apps Script
      const res = await fetch('/api/cv-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: fields.nama.trim(),
          company: fields.company.trim(),
          email: fields.email.trim().toLowerCase(),
          whatsapp: fields.whatsapp.trim(),
        }),
      });

      if (!res.ok) throw new Error('Gagal menyimpan data. Coba lagi.');

      setStatus('success');
      onSuccess?.();

      // 2. Open CV print dialog after short delay
      setTimeout(() => {
        window.open('/cv?pdf=1', '_blank');
      }, 800);

    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Terjadi kesalahan. Silakan coba lagi.');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields, onSuccess]);

  const reset = useCallback(() => {
    setFields({ nama: '', company: '', email: '', whatsapp: '' });
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
  }, []);

  return { fields, errors, status, errorMessage, handleChange, handleSubmit, reset };
}
