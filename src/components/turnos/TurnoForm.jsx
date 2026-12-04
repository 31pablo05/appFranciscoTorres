import { useMemo, useState } from 'react';
import { consultorios, site } from '../../data/site.js';

// Próximas fechas disponibles según los días del consultorio (desde mañana)
function proximasFechas(dias, cantidad = 8) {
  const out = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (out.length < cantidad) {
    if (dias.includes(d.getDay())) out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

function horarios(desde, hasta) {
  const slots = [];
  for (let t = desde; t < hasta; t += 0.5) {
    const h = Math.floor(t);
    const m = t % 1 ? '30' : '00';
    slots.push(`${String(h).padStart(2, '0')}:${m}`);
  }
  return slots;
}

const fmt = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const inputCls =
  'mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';
const labelCls = 'block text-sm font-semibold text-primary-dark';

export default function TurnoForm() {
  const [consultorioId, setConsultorioId] = useState(consultorios[0].id);
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState('');

  const c = consultorios.find((x) => x.id === consultorioId);
  const fechas = useMemo(() => proximasFechas(c.dias), [c]);
  const slots = useMemo(() => horarios(c.desde, c.hasta), [c]);

  const elegirConsultorio = (id) => {
    setConsultorioId(id);
    setFecha('');
    setHora('');
  };

  const enviar = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !fecha || !hora) {
      setError('Completá tu nombre, el día y el horario para continuar.');
      return;
    }
    setError('');
    const fechaTxt = cap(fmt.format(new Date(fecha)));
    const msg = [
      `Hola Francisco, soy ${nombre.trim()}.`,
      `Quisiera un turno en ${c.ciudad} el ${fechaTxt} a las ${hora} hs.`,
      motivo.trim() ? `Motivo de consulta: ${motivo.trim()}` : null,
      '¡Gracias!',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  return (
    <form onSubmit={enviar} noValidate className="space-y-6">
      <fieldset>
        <legend className={labelCls}>Consultorio</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {consultorios.map((x) => {
            const activo = x.id === consultorioId;
            return (
              <label
                key={x.id}
                className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                  activo ? 'border-primary bg-primary-soft/60' : 'border-line bg-white hover:border-primary/40'
                }`}
              >
                <input
                  type="radio"
                  name="consultorio"
                  value={x.id}
                  checked={activo}
                  onChange={() => elegirConsultorio(x.id)}
                  className="sr-only"
                />
                <span className="block font-display text-lg text-primary-dark">{x.ciudad}</span>
                <span className="block text-sm text-muted">
                  {x.diasTexto} · {x.horario} hs
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="nombre" className={labelCls}>Nombre y apellido</label>
        <input id="nombre" type="text" autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} className={inputCls} placeholder="Ej.: María González" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fecha" className={labelCls}>Día</label>
          <select id="fecha" value={fecha} onChange={(e) => setFecha(e.target.value)} className={inputCls}>
            <option value="">Elegí un día</option>
            {fechas.map((d) => (
              <option key={d.toISOString()} value={d.toISOString()}>{cap(fmt.format(d))}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hora" className={labelCls}>Horario preferido</label>
          <select id="hora" value={hora} onChange={(e) => setHora(e.target.value)} className={inputCls}>
            <option value="">Elegí un horario</option>
            {slots.map((s) => (
              <option key={s} value={s}>{s} hs</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="motivo" className={labelCls}>
          Motivo de consulta <span className="font-normal text-muted">(opcional)</span>
        </label>
        <textarea id="motivo" rows={3} value={motivo} onChange={(e) => setMotivo(e.target.value)} className={inputCls} placeholder="Ej.: dolor lumbar hace dos semanas" />
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-[#fbeee6] px-4 py-3 text-sm text-[#8a3b12]">{error}</p>
      )}

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Enviar solicitud por WhatsApp
      </button>
      <p className="text-sm text-muted">
        Se abre WhatsApp con el mensaje listo. Francisco te confirma la disponibilidad del turno.
      </p>
    </form>
  );
}
