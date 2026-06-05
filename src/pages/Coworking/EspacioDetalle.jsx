import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function EspacioDetalle() {
  const { id } = useParams();
  const [space, setSpace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: fetch(`/api/coworking/spaces/${id}`)
    setTimeout(() => {
      const db = {
        1: { name: 'Mesa Individual M-01', capacity: 1, type: 'Individual', occupied: true, desc: 'Mesa de estudio óptima equipada con silla ergonómica Herman Miller, lámpara regulable de lectura, y un panel separador acústico para máxima concentración.', features: ['Enchufes AC', 'USB-C de carga rápida', 'Wifi 6', 'Luz cálida'] },
        2: { name: 'Mesa Individual M-02', capacity: 1, type: 'Individual', occupied: false, desc: 'Mesa de estudio óptima equipada con silla ergonómica Herman Miller, lámpara regulable de lectura, y un panel separador acústico para máxima concentración.', features: ['Enchufes AC', 'USB-C de carga rápida', 'Wifi 6', 'Luz cálida'] },
        3: { name: 'Mesa Doble D-01', capacity: 2, type: 'Doble', occupied: false, desc: 'Mesa amplia ideal para realizar trabajos en pareja o proyectos conjuntos de investigación, con tomas eléctricas independientes para ambos usuarios.', features: ['Tomas eléctricas dobles', 'Pizarra blanca portátil', 'Vistas al jardín exterior', 'Wifi 6'] },
        4: { name: 'Mesa Doble D-02', capacity: 2, type: 'Doble', occupied: true, desc: 'Mesa amplia ideal para realizar trabajos en pareja o proyectos conjuntos de investigación, con tomas eléctricas independientes para ambos usuarios.', features: ['Tomas eléctricas dobles', 'Pizarra blanca portátil', 'Vistas al jardín exterior', 'Wifi 6'] },
        5: { name: 'Cabina de Enfoque C-01', capacity: 1, type: 'Enfoque Insonorizado', occupied: true, desc: 'Módulo completamente insonorizado (pod acústico) idóneo para realizar videollamadas académicas, entrevistas online o redactar sin ninguna distracción exterior.', features: ['Aislamiento acústico completo', 'Ventilación activa', 'Iluminación LED regulable', 'Tomas Ethernet & AC'] },
        7: { name: 'Sala de Estudio Grupal G-01', capacity: 6, type: 'Grupal Colaborativo', occupied: true, desc: 'Sala cerrada equipada con pantalla de TV de 55 pulgadas para proyectar diapositivas, pizarra de cristal de pared completa y aislamiento acústico moderado.', features: ['Pantalla Smart TV 55"', 'Pizarra de cristal', 'Climatización individual', 'Mesa de conferencias'] },
      };

      const found = db[id] || {
        name: `Espacio de Co-working ${id}`,
        capacity: 4,
        type: 'Espacio Flexible',
        occupied: false,
        desc: 'Un espacio moderno perfectamente acondicionado dentro de la planta única de la librería Nexus, diseñado para apoyar el estudio autónomo o el trabajo grupal.',
        features: ['Tomas AC', 'Wifi 6 de alta velocidad', 'Luz natural']
      };

      setSpace({ id, ...found });
      setLoading(false);
    }, 400);
  }, [id]);

  if (loading) return <div className="alert alert-info">Cargando detalles del espacio de co-working...</div>;
  if (!space) return <div className="alert alert-danger">Espacio de trabajo no encontrado en el mapa.</div>;

  return (
    <div style={{ padding: '2rem 0' }}>
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
        <Link to="/coworking" className="btn btn-outline btn-sm">
          ← Volver a Espacios
        </Link>
      </div>

      <div className="detail-container">
        <div className="detail-header">
          <div>
            <span className={`badge ${space.occupied ? 'badge-occupied' : 'badge-free'}`} style={{ marginBottom: '0.75rem' }}>
              {space.occupied ? 'Ocupado actualmente' : 'Disponible para reserva'}
            </span>
            <h1 className="detail-title">{space.name}</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Clasificación: <strong>{space.type}</strong>
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-light)', display: 'block', fontWeight: 'bold' }}>Capacidad máx.</span>
            <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary-color)' }}>{space.capacity} {space.capacity === 1 ? 'persona' : 'personas'}</span>
          </div>
        </div>

        <div className="detail-meta">
          <div className="detail-meta-item">
            <span className="detail-meta-label">Planta: </span>
            <span>Planta Baja (Única)</span>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">Código: </span>
            <span style={{ fontFamily: 'monospace' }}>NEX-CW{space.id}</span>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">Acceso: </span>
            <span>Estudiantes UNIR</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-main)' }}>
            Descripción del Espacio
          </h3>
          <p className="detail-body" style={{ fontSize: '1rem' }}>{space.desc}</p>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-main)' }}>
            Equipamiento & Amenities Incluidos
          </h3>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', listStyle: 'none' }}>
            {space.features.map((feat, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                ✅ {feat}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem', marginTop: '1rem' }}>
          {!space.occupied ? (
            <Link to={`/coworking/reservar/${space.id}`} style={{ flex: 1 }}>
              <button className="btn btn-secondary btn-block" style={{ padding: '1rem' }}>
                ⚡ Reservar este Espacio ahora
              </button>
            </Link>
          ) : (
            <button className="btn btn-outline" style={{ flex: 1, padding: '1rem', cursor: 'not-allowed', opacity: 0.6 }} disabled>
              🚫 Espacio Ocupado (No disponible para reservas)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
