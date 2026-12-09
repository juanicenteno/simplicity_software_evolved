import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface ContactFormProps {
  accessKey?: string;
}

const NECESIDADES = [
  'Todavía no sé, quiero charlarlo',
  'Web con reservas directas',
  'Sistema de reservas',
  'Control de sobreventas',
  'Vouchers y fichas de cobro',
];

const VACIO = {
  name: '',
  alojamiento: '',
  email: '',
  telefono: '',
  necesidad: NECESIDADES[0],
  message: '',
  botcheck: '', // Campo trampa contra spam
};

const inputClass =
  'w-full rounded-xl border border-linea bg-crema px-4 py-3 text-[0.95rem] text-tinta placeholder:text-tinta-suave/60 focus:border-pino-500 focus:bg-white focus:outline-none transition-colors';
const labelClass = 'text-sm font-semibold text-tinta';

export const ContactForm: React.FC<ContactFormProps> = ({ accessKey }) => {
  const [formData, setFormData] = useState(VACIO);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const keyToUse = accessKey || import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY || '';

  const set = (campo: keyof typeof VACIO) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setFormData({ ...formData, [campo]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) return;

    if (!keyToUse || keyToUse === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      setStatus('error');
      setErrorMessage('El formulario no está configurado todavía. Escribime por WhatsApp, por favor.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: keyToUse,
          subject: `Consulta de ${formData.alojamiento || formData.name} (${formData.necesidad})`,
          from_name: 'Web de Simplicity',
          name: formData.name,
          alojamiento: formData.alojamiento,
          email: formData.email,
          telefono: formData.telefono || 'No indicado',
          necesidad: formData.necesidad,
          message: formData.message,
        }),
      });
      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData(VACIO);
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'No se pudo enviar el mensaje. Probá de nuevo o escribime por WhatsApp.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('No se pudo enviar por un problema de conexión. Probá de nuevo o escribime por WhatsApp.');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center py-8 text-center" role="status">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-pino-50 text-pino-700">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-tinta">¡Gracias! Recibí tu mensaje</h3>
        <p className="mt-2 max-w-sm text-tinta-suave">Te respondo en cuanto lo lea.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-secundario mt-6 text-sm">
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        checked={!!formData.botcheck}
        onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked ? 'spam' : '' })}
        style={{ display: 'none' }}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>Tu nombre *</span>
          <input type="text" required autoComplete="name" value={formData.name} onChange={set('name')} className={inputClass} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>Alojamiento y ciudad</span>
          <input
            type="text"
            placeholder="Ej: nombre del hotel, ciudad"
            value={formData.alojamiento}
            onChange={set('alojamiento')}
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>Email *</span>
          <input type="email" required autoComplete="email" value={formData.email} onChange={set('email')} className={inputClass} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>WhatsApp (opcional)</span>
          <input type="tel" autoComplete="tel" value={formData.telefono} onChange={set('telefono')} className={inputClass} />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className={labelClass}>¿Qué te interesa?</span>
        <select value={formData.necesidad} onChange={set('necesidad')} className={`${inputClass} cursor-pointer`}>
          {NECESIDADES.map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className={labelClass}>Contame qué te pasa hoy *</span>
        <textarea
          required
          rows={4}
          placeholder="Ej: tenemos 15 habitaciones, vendemos por Booking y por WhatsApp, y anotamos todo en una planilla."
          value={formData.message}
          onChange={set('message')}
          className={`${inputClass} resize-none leading-relaxed`}
        />
      </label>

      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button type="submit" disabled={status === 'submitting'} className="btn btn-primario w-full disabled:cursor-not-allowed disabled:opacity-60">
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Enviar consulta
          </>
        )}
      </button>
    </form>
  );
};
