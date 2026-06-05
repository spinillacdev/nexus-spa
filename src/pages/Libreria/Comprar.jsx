import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Comprar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [format, setFormat] = useState('digital');

  useEffect(() => {
    // TODO: fetch(`/api/books/${id}`)
    setTimeout(() => {
      const booksDb = {
        1: { title: 'Introducción a React 19', price: 29.99, author: 'Dr. Lucas Martín' },
        2: { title: 'Patrones de Diseño en Web', price: 34.50, author: 'Sofía Guevara' },
        3: { title: 'El Algoritmo Maestro', price: 19.99, author: 'Pedro Domingo' },
        4: { title: 'Arquitecturas SPA Modernas', price: 42.00, author: 'Carlos Pérez' },
        5: { title: 'Base de Datos NoSQL', price: 27.99, author: 'Ana Gómez' },
        6: { title: 'Revista Science Vol. 45', price: 12.00, author: 'Science Editorial' },
      };

      const found = booksDb[id] || { title: `Libro Académico Especial (ID: ${id})`, price: 24.99, author: 'Facultad de Ciencias de la UNIR' };
      setBook({ id, ...found });
      setLoading(false);
    }, 400);
  }, [id]);

  const handlePurchase = (e) => {
    e.preventDefault();
    setPurchasing(true);
    // TODO: POST /api/books/${id}/purchase
    setTimeout(() => {
      alert('¡Compra académica simulada realizada con éxito!');
      navigate('/libreria/mis-libros');
    }, 1000);
  };

  if (loading) return <div className="alert alert-info">Cargando datos del pedido...</div>;
  if (!book) return <div className="alert alert-danger">Recurso académico no encontrado.</div>;

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="form-card" style={{ maxWidth: '550px' }}>
        <h1 className="form-title" style={{ color: 'var(--primary-color)' }}>Checkout Académico</h1>
        <p className="form-subtitle">Finaliza tu adquisición del material didáctico.</p>

        <form onSubmit={handlePurchase}>
          <div style={{ backgroundColor: 'var(--bg-color)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px dashed var(--border-color)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.25rem' }}>Resumen del pedido</h3>
            <p style={{ fontSize: '0.95rem', fontWeight: '600' }}>{book.title}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Por {book.author}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
              <span style={{ fontWeight: '700' }}>Total a Pagar:</span>
              <span style={{ fontWeight: '800', color: 'var(--secondary-color)', fontSize: '1.15rem' }}>{book.price.toFixed(2)}€</span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Elige el formato de entrega</label>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <label style={{ flex: 1, padding: '1rem', border: `1px solid ${format === 'digital' ? 'var(--primary-color)' : 'var(--border-color)'}`, borderRadius: 'var(--radius-sm)', display: 'block', cursor: 'pointer', backgroundColor: format === 'digital' ? 'var(--primary-light)' : 'transparent', transition: 'var(--transition)' }}>
                <input 
                  type="radio" 
                  name="format" 
                  value="digital" 
                  checked={format === 'digital'} 
                  onChange={() => setFormat('digital')}
                  style={{ marginRight: '0.5rem' }}
                />
                <strong>💻 Digital</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Descarga inmediata en tu portal.</p>
              </label>

              <label style={{ flex: 1, padding: '1rem', border: `1px solid ${format === 'physical' ? 'var(--primary-color)' : 'var(--border-color)'}`, borderRadius: 'var(--radius-sm)', display: 'block', cursor: 'pointer', backgroundColor: format === 'physical' ? 'var(--primary-light)' : 'transparent', transition: 'var(--transition)' }}>
                <input 
                  type="radio" 
                  name="format" 
                  value="physical" 
                  checked={format === 'physical'} 
                  onChange={() => setFormat('physical')}
                  style={{ marginRight: '0.5rem' }}
                />
                <strong>📦 Físico</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Recogida en caja de Nexus.</p>
              </label>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <Link to={`/libreria/libro/${book.id}`} className="btn btn-outline" style={{ flex: 1 }}>
              Cancelar
            </Link>
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ flex: 2 }}
              disabled={purchasing}
            >
              {purchasing ? 'Procesando...' : 'Adquirir Recurso'}
            </button>
          </div>
          
          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '1.25rem' }}>
            🔒 Adquisición educativa simulada para fines académicos. No requiere datos de pago reales.
          </p>
        </form>
      </div>
    </div>
  );
}
