import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Reservar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [space, setSpace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('1');
  const [reserving, setReserving] = useState(false);

  useEffect(() => {
    // TODO: fetch(`/api/coworking/spaces/${id}`)
    setTimeout(() => {
      const db = {
        2: { name: 'Mesa Individual M-02' },
        3: { name: 'Mesa Doble D-01' },
        6: { name: 'Cabina de Enfoque C-02' },
        8: { name: 'Sala de Estudio Grupal G-02' },
        9: { name: 'Sala de Juntas Nexus' },
      };
      const found = db[id] || { name: `Espacio de Co-working ${id}` };
      setSpace({ id, ...found });
      setLoading(false);
    }, 400);
  }, [id]);

  const handleReserve = (e) => {
    e.preventDefault();
    setReserving(true);
    // TODO: POST /api/coworking/spaces/${id}/reserve
    setTimeout(() => {
      alert(`¡Reserva de ${space.name} completada con éxito!`);
      navigate('/coworking');
    }, 1000);
  };

  if (loading) return <div className="alert alert-info">Cargando formulario de reserva...</div>;
  if (!space) return <div className="alert alert-danger">Espacio de trabajo no encontrado.</div>;

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="form-card" style={{ maxWidth: '500px' }}>
        <h1 className="form-title" style={{ color: 'var(--secondary-color)' }}>Reservar Espacio</h1>
        <p className="form-subtitle">Completa el formulario para agendar tu horario de uso.</p>

        <form onSubmit={handleReserve}>
          <div style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', borderLeft: '4px solid var(--secondary-color)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 'bold', textTransform: 'uppercase' }}>Recurso Seleccionado</span>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginTop: '0.15rem' }}>{space.name}</h4>
          </div>

          <div className="form-group">
            <label className="form-label">Fecha de la Reserva</label>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Hora de Inicio</label>
            <input
              type="time"
              className="form-control"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Duración del Turno</label>
            <select
              className="form-control"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              style={{ cursor: 'pointer' }}
            >
              <option value="1">1 hora máxima</option>
              <option value="2">2 horas máximas</option>
              <option value="3">3 horas máximas</option>
              <option value="4">4 horas máximas (límite diario)</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <Link to="/coworking" className="btn btn-outline" style={{ flex: 1 }}>
              Volver
            </Link>
            <button 
              type="submit" 
              className="btn btn-secondary" 
              style={{ flex: 2 }}
              disabled={reserving}
            >
              {reserving ? 'Agendando...' : 'Confirmar Reserva'}
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '1.25rem' }}>
            📅 Recordatorio: Debes presentarte máximo 15 minutos tarde o tu reserva se liberará automáticamente para otros compañeros.
          </p>
        </form>
      </div>
    </div>
  );
}
