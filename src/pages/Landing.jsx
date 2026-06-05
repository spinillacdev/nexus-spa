import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div>
      <div className="section-header" style={{ textAlign: 'center', padding: '3rem 0 2rem' }}>
        <h1 className="section-title" style={{ fontSize: '3rem' }}>Bienvenido a NEXUS</h1>
        <p className="section-subtitle" style={{ fontSize: '1.25rem' }}>
          El espacio definitivo que conecta la lectura, el co-working académico y el buen café.
        </p>
      </div>

      <div className="grid-2-col" style={{ marginTop: '1rem' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📚</div>
          <h2 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Librería Universitaria</h2>
          <p className="card-body">
            Navega por nuestro catálogo de libros, revistas especializadas y recursos académicos. 
            ¡Encuentra tus textos de estudio recomendados y haz tu pedido en un clic!
          </p>
          <div style={{ marginTop: 'auto' }}>
            <Link to="/libreria" className="btn btn-primary btn-block">
              Explorar Catálogo
            </Link>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💻</div>
          <h2 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Espacio de Co-working</h2>
          <p className="card-body">
            Salas de reuniones y mesas individuales con todo lo que necesitas para concentrarte. 
            Consulta el plano en tiempo real de nuestra planta única, comprueba la disponibilidad y reserva tu sitio.
          </p>
          <div style={{ marginTop: 'auto' }}>
            <Link to="/coworking" className="btn btn-secondary btn-block">
              Ver Disponibilidad
            </Link>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>☕</div>
          <h2 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Cafetería de Especialidad</h2>
          <p className="card-body">
            Café tostado artesanalmente, infusiones y repostería recién horneada para acompañar tus largas jornadas de estudio o de lectura relajada en nuestro salón multifuncional.
          </p>
          <div style={{ marginTop: 'auto' }}>
            <button className="btn btn-outline btn-block" disabled style={{ cursor: 'not-allowed' }}>
              Próximamente (Cafetería)
            </button>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎭</div>
          <h2 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Eventos & Cultura</h2>
          <p className="card-body">
            Presentaciones de libros, talleres literarios, debates estudiantiles y encuentros comunitarios. Mantente conectado con el corazón cultural del campus universitario.
          </p>
          <div style={{ marginTop: 'auto' }}>
            <button className="btn btn-outline btn-block" disabled style={{ cursor: 'not-allowed' }}>
              Próximamente (Eventos)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
