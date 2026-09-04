import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';

interface ContactFormProps {
  accessKey?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ accessKey }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Sitio Web / Landing Page',
    budgetOrTimeline: '',
    message: '',
    botcheck: '' // Honeypot field for anti-spam
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const keyToUse = accessKey || import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY || '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot detection
    if (formData.botcheck) {
      return;
    }

    if (!keyToUse || keyToUse === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      setStatus('error');
      setErrorMessage('Falta configurar tu PUBLIC_WEB3FORMS_ACCESS_KEY en el archivo .env.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: keyToUse,
          subject: `Nuevo mensaje de contacto: ${formData.name} (${formData.projectType})`,
          from_name: 'Simplicity Software Web',
          name: formData.name,
          email: formData.email,
          project_type: formData.projectType,
          timeline_or_budget: formData.budgetOrTimeline || 'No especificado',
          message: formData.message
        })
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          projectType: 'Sitio Web / Landing Page',
          budgetOrTimeline: '',
          message: '',
          botcheck: ''
        });
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Ocurrió un error al enviar el mensaje. Por favor probá de nuevo.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Error de conexión al enviar el formulario. Podés escribirme directo por WhatsApp o email.');
    }
  };

  return (
    <div className="w-full">
      {status === 'success' ? (
        <div className="p-7 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex flex-col items-center text-center animate-snap-hero">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">¡Mensaje enviado correctamente!</h3>
          <p className="text-xs text-zinc-300 max-w-md leading-relaxed mb-5">
            Recibí tu consulta. Te voy a responder a la brevedad con un análisis inicial de cómo encarar tu proyecto.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="btn-tactile-secondary btn-snap px-5 py-2 text-xs font-mono"
          >
            Enviar otra consulta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Honeypot anti-spam field */}
          <input
            type="checkbox"
            name="botcheck"
            checked={!!formData.botcheck}
            onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked ? 'spam' : '' })}
            className="hidden"
            style={{ display: 'none' }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-mono text-zinc-400 font-medium">
                Nombre / Empresa <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Ej: Juan Pérez"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090e] border border-zinc-800 text-xs text-white placeholder:text-zinc-600 focus:border-amber-400 focus:outline-none transition-colors"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-mono text-zinc-400 font-medium">
                Email de contacto <span className="text-amber-400">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090e] border border-zinc-800 text-xs text-white placeholder:text-zinc-600 focus:border-amber-400 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Project Type */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-mono text-zinc-400 font-medium">
                Tipo de proyecto
              </label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090e] border border-zinc-800 text-xs text-zinc-200 focus:border-amber-400 focus:outline-none transition-colors cursor-pointer"
              >
                <option value="Sitio Web / Landing Page">Sitio Web / Landing Page</option>
                <option value="Sistema a Medida / SaaS">Sistema a Medida / SaaS</option>
                <option value="Automatización / Integración con IA">Automatización / Integración con IA</option>
                <option value="Comprobantes PDF / Formulario">Comprobantes PDF / Formulario</option>
                <option value="Otro">Otro desafío técnico</option>
              </select>
            </div>

            {/* Timeline / Target */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-mono text-zinc-400 font-medium">
                Plazo estimado o urgencia (opcional)
              </label>
              <input
                type="text"
                placeholder="Ej: Este mes, 2 semanas, urgente"
                value={formData.budgetOrTimeline}
                onChange={(e) => setFormData({ ...formData, budgetOrTimeline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090e] border border-zinc-800 text-xs text-white placeholder:text-zinc-600 focus:border-amber-400 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-mono text-zinc-400 font-medium">
              Contame sobre tu idea o problema a resolver <span className="text-amber-400">*</span>
            </label>
            <textarea
              required
              rows={4}
              placeholder="¿Qué necesitás construir, qué tiempos manejás o qué cuello de botella querés resolver?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090e] border border-zinc-800 text-xs text-white placeholder:text-zinc-600 focus:border-amber-400 focus:outline-none transition-colors resize-none leading-relaxed"
            />
          </div>

          {/* Error Banner */}
          {status === 'error' && (
            <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center gap-2 text-red-200 text-xs font-mono">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full btn-tactile-primary btn-snap py-3 px-6 flex items-center justify-center gap-2 text-xs font-bold mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-zinc-950" />
                <span>Enviando mensaje...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Enviar mensaje directo</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
