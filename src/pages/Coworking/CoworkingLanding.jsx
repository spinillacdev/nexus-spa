import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CoworkingLanding() {
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    // TODO: fetch('/api/coworking/spaces')
    setTimeout(() => {
      setSpaces([
        { id: 1, name: 'Mesa Individual M-01', type: 'individual', capacity: 1, occupied: true, occupiedBy: 'Sergio Pinilla', from: '09:00', until: '13:00' },
        { id: 2, name: 'Mesa Individual M-02', type: 'individual', capacity: 1, occupied: false, occupiedBy: null, from: null, until: null },
        { id: 3, name: 'Mesa Doble D-01', type: 'individual', capacity: 2, occupied: false, occupiedBy: null, from: null, until: null },
        { id: 4, name: 'Mesa Doble D-02', type: 'individual', capacity: 2, occupied: true, occupiedBy: 'Marta & Jorge', from: '10:30', until: '14:30' },
        { id: 5, name: 'Cabina de Enfoque C-01', type: 'focus', capacity: 1, occupied: true, occupiedBy: 'Laura Beltrán', from: '08:00', until: '12:00' },
        { id: 6, name: 'Cabina de Enfoque C-02', type: 'focus', capacity: 1, occupied: false, occupiedBy: null, from: null, until: null },
        { id: 7, name: 'Sala de Estudio Grupal G-01', type: 'group', capacity: 6, occupied: true, occupiedBy: 'Grupo TFG Telecomunicaciones', from: '11:00', until: '15:00' },
        { id: 8, name: 'Sala de Estudio Grupal G-02', type: 'group', capacity: 4, occupied: false, occupiedBy: null, from: null, until: null },
        { id: 9, name: 'Sala de Juntas Nexus', type: 'group', capacity: 10, occupied: false, occupiedBy: null, from: null, until: null },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  const filteredSpaces = filterType === 'all' 
    ? spaces 
    : spaces.filter(s => s.type === filterType);

  if (loading) return <div className="alert alert-info">Cargando mapa de espacios en tiempo real...</div>;

  return (
    <div>
      <div className="section-header">
        <h1 className="section-title">Espacios de Co-working</h1>
        <p className="section-subtitle">Mapa de ocupación en tiempo real de nuestra planta única.</p>
      </div>

      {/* Filtros rápidos de Tipo de Espacio */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <button 
          onClick={() => setFilterType('all')} 
          className={`btn btn-sm ${filterType === 'all' ? 'btn-primary' : 'btn-outline'}`}
        >
          🌐 Todos los Espacios ({spaces.length})
        </button>
        <button 
          onClick={() => setFilterType('individual')} 
          className={`btn btn-sm ${filterType === 'individual' ? 'btn-primary' : 'btn-outline'}`}
        >
          👤 Individuales / Dobles
        </button>
        <button 
          onClick={() => setFilterType('focus')} 
          className={`btn btn-sm ${filterType === 'focus' ? 'btn-primary' : 'btn-outline'}`}
        >
          🔇 Cabinas Insonorizadas
        </button>
        <button 
          onClick={() => setFilterType('group')} 
          className={`btn btn-sm ${filterType === 'group' ? 'btn-primary' : 'btn-outline'}`}
        >
          👥 Salas Grupales
        </button>
      </div>

      <div className="grid-container">
        {filteredSpaces.map((space) => (
          <div 
            key={space.id} 
            className="card"
            style={{ 
              borderTop: `5px solid ${space.occupied ? 'var(--danger-color)' : 'var(--success-color)'}` 
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className={`badge ${space.occupied ? 'badge-occupied' : 'badge-free'}`}>
                {space.occupied ? '🔴 Ocupado' : '🟢 Libre'}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 'bold' }}>
                Capacidad: {space.capacity}
              </span>
            </div>

            <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
              {space.name}
            </h3>

            <div className="card-body" style={{ fontSize: '0.9rem', minHeight: '5.5rem' }}>
              {space.occupied ? (
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--danger-light)', borderRadius: 'var(--radius-sm)', color: 'var(--danger-hover)' }}>
                  <p>👤 <strong>Ocupante:</strong> {space.occupiedBy}</p>
                  <p style={{ marginTop: '0.25rem' }}>⏰ <strong>Horario:</strong> {space.from} - {space.until}</p>
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>
                  ✨ Espacio completamente disponible para reservar hoy. Incluye conexión eléctrica y WiFi premium.
                </p>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
              <Link to={`/coworking/espacio/${space.id}`} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                Info
              </Link>
              {!space.occupied ? (
                <Link to={`/coworking/reservar/${space.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1.5 }}>
                  ⚡ Reservar
                </Link>
              ) : (
                <button className="btn btn-outline btn-sm" style={{ flex: 1.5, cursor: 'not-allowed', opacity: 0.6 }} disabled>
                  Ocupado
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
