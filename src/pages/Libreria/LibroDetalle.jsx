import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function LibroDetalle() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: fetch(`/api/books/${id}`)
    setTimeout(() => {
      // Mock data detallada y enriquecida
      const booksDb = {
        1: { title: 'Introducción a React 19', author: 'Dr. Lucas Martín', year: 2025, price: 29.99, rating: 5, category: 'Ingeniería y Tecnología', desc: 'Una guía integral sobre el desarrollo de interfaces de usuario modernas utilizando la última versión de React, cubriendo Server Components, Server Actions y optimizaciones de rendimiento.', cover: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=300&q=80' },
        2: { title: 'Patrones de Diseño en Web', author: 'Sofía Guevara', year: 2024, price: 34.50, rating: 4, category: 'Ingeniería y Tecnología', desc: 'Explora soluciones reutilizables para problemas comunes de desarrollo web. Este volumen cubre arquitecturas limpias, modulación avanzada y patrones SPA adaptados al ecosistema JavaScript moderno.', cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80' },
        3: { title: 'El Algoritmo Maestro', author: 'Pedro Domingo', year: 2022, price: 19.99, rating: 5, category: 'Ciencias Exactas', desc: 'Cómo la búsqueda del algoritmo de aprendizaje definitivo está transformando nuestro mundo y rediseñando los pilares de la inteligencia artificial.', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80' },
        4: { title: 'Arquitecturas SPA Modernas', author: 'Carlos Pérez', year: 2025, price: 42.00, rating: 5, category: 'Ingeniería y Tecnología', desc: 'Estudio avanzado sobre el enrutamiento del lado del cliente, la hidratación progresiva, la gestión de estado y el despliegue óptimo en entornos Cloud distribuidos.', cover: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=300&q=80' },
        5: { title: 'Base de Datos NoSQL', author: 'Ana Gómez', year: 2023, price: 27.99, rating: 4, category: 'Ingeniería y Tecnología', desc: 'Analiza los sistemas MongoDB, Cassandra y Redis, sus casos de uso en producción y el modelado de datos para alta disponibilidad y baja latencia.', cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=300&q=80' },
        6: { title: 'Revista Science Vol. 45', author: 'Science Editorial', year: 2025, price: 12.00, rating: 5, category: 'Revistas Científicas', desc: 'Última edición de la revista científica de referencia internacional. Incluye artículos destacados sobre computación cuántica y biomateriales aplicados.', cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=300&q=80' },
      };

      const foundBook = booksDb[id] || {
        title: `Libro Académico Especial (ID: ${id})`,
        author: 'Facultad de Ciencias de la UNIR',
        year: 2024,
        price: 24.99,
        rating: 4,
        category: 'General',
        desc: 'Un recurso educativo integral recomendado para las asignaturas del máster, diseñado para expandir conocimientos teóricos y prácticos con actividades guiadas.',
        cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80'
      };

      setBook({ id, ...foundBook });
      setLoading(false);
    }, 400);
  }, [id]);

  if (loading) return <div className="alert alert-info">Cargando detalles del libro...</div>;
  if (!book) return <div className="alert alert-danger">Libro no encontrado en el catálogo.</div>;

  return (
    <div style={{ padding: '2rem 0' }}>
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
        <Link to="/libreria" className="btn btn-outline btn-sm">
          ← Volver a Librería
        </Link>
      </div>

      <div className="detail-container">
        {/* Columna Izquierda: Portada 3D del Libro */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="book-cover-wrapper" style={{ width: '100%', height: 'auto', padding: '2.5rem 1rem', display: 'flex', justifyContent: 'center' }}>
            <div 
              className="book-cover" 
              style={{ backgroundImage: `url(${book.cover})`, width: '130px', height: '185px' }}
            />
          </div>
          <span className="badge badge-free" style={{ marginTop: '0.5rem', display: 'inline-block', textAlign: 'center', width: '100%' }}>
            {book.category}
          </span>
        </div>

        {/* Columna Derecha: Información completa */}
        <div>
          <div className="detail-header" style={{ marginBottom: '1rem', borderBottom: 'none' }}>
            <div>
              <h1 className="detail-title">{book.title}</h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Por <strong>{book.author}</strong>
              </p>
            </div>
            <div style={{ fontSize: '2.25rem', fontWeight: '800', color: 'var(--secondary-color)', marginTop: '0.5rem', fontFamily: 'Inter, sans-serif' }}>
              {book.price.toFixed(2)}€
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1.5rem', fontSize: '1rem', color: '#eab308' }}>
            {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
            <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginLeft: '0.5rem', fontFamily: 'Inter, sans-serif', fontWeight: 'bold' }}>
              ({book.rating}.0 Calificación)
            </span>
          </div>

          <div className="detail-meta">
            <div className="detail-meta-item">
              <span className="detail-meta-label">Año:</span>
              <span>{book.year}</span>
            </div>
            <div className="detail-meta-item">
              <span className="detail-meta-label">Código:</span>
              <span style={{ fontFamily: 'monospace' }}>NEX-B{book.id}</span>
            </div>
            <div className="detail-meta-item">
              <span className="detail-meta-label">Formato:</span>
              <span>Edición Impresa / Digital</span>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.75rem', color: 'var(--text-main)' }}>
              Sinopsis Académica
            </h3>
            <p className="detail-body" style={{ fontSize: '1rem', marginBottom: '2rem' }}>{book.desc}</p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
            <Link to={`/libreria/comprar/${book.id}`} style={{ flex: 1 }}>
              <button className="btn btn-primary btn-block" style={{ padding: '1rem' }}>
                Proceder a la Compra
              </button>
            </Link>
            <button className="btn btn-outline" style={{ padding: '1rem' }} onClick={() => alert('¡Guardado en tus favoritos!')}>
              ⭐ Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
