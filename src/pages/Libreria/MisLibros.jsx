import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function MisLibros() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: fetch('/api/user/books')
    setTimeout(() => {
      setBooks([
        { id: 1, title: 'Introducción a React 19', author: 'Dr. Lucas Martín', purchaseDate: '01/05/2026', format: 'Digital (PDF / ePUB)' },
        { id: 3, title: 'El Algoritmo Maestro', author: 'Pedro Domingo', purchaseDate: '15/04/2026', format: 'Físico (Retirar en Cafetería)' },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  if (loading) return <div className="alert alert-info">Cargando tus adquisiciones...</div>;

  return (
    <div>
      <div className="section-header">
        <h1 className="section-title">Mis Libros Adquiridos</h1>
        <p className="section-subtitle">Accede a tus recursos académicos comprados o listos para retirar.</p>
      </div>

      {books.length === 0 ? (
        <div className="alert alert-info" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📖</div>
          <h3>Aún no has adquirido ningún libro</h3>
          <p style={{ margin: '0.5rem 0 1.5rem', color: 'var(--text-muted)' }}>
            Explora nuestro catálogo y comienza a construir tu biblioteca académica.
          </p>
          <Link to="/libreria" className="btn btn-primary">
            Ir a la Librería
          </Link>
        </div>
      ) : (
        <div className="grid-container">
          {books.map((book) => (
            <div key={book.id} className="card" style={{ borderLeft: '4px solid var(--secondary-color)' }}>
              <span className="badge badge-free" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem', fontSize: '0.75rem' }}>
                Adquirido
              </span>
              <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{book.title}</h3>
              <p className="card-subtitle" style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Por {book.author}</p>
              
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                <p>📅 <strong>Comprado:</strong> {book.purchaseDate}</p>
                <p>📦 <strong>Formato:</strong> {book.format}</p>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem' }}>
                <Link to={`/libreria/libro/${book.id}`} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                  Ficha Técnica
                </Link>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => alert('Abriendo lector digital (simulado)...')}>
                  {book.format.includes('Digital') ? '💻 Leer Online' : '📍 Ubicación'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
