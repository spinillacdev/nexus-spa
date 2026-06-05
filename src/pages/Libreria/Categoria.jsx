import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Categoria() {
  const { id } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const categorias = [
    { id: 'tecnologia', name: 'Ingeniería y Tecnología' },
    { id: 'ciencias', name: 'Ciencias Exactas' },
    { id: 'humanidades', name: 'Humanidades e Historia' },
    { id: 'revistas', name: 'Revistas Científicas' }
  ];

  useEffect(() => {
    setLoading(true);
    // TODO: fetch(`/api/categories/${id}/books`)
    setTimeout(() => {
      // Mock data según categoría seleccionada con portadas y ratings
      if (id === 'tecnologia') {
        setItems([
          { id: 1, title: 'Introducción a React 19', author: 'Dr. Lucas Martín', year: 2025, price: 29.99, rating: 5, cover: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=300&q=80' },
          { id: 4, title: 'Arquitecturas SPA Modernas', author: 'Carlos Pérez', year: 2025, price: 42.00, rating: 5, cover: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=300&q=80' },
          { id: 9, title: 'Sistemas Distribuidos', author: 'Roberto Rey', year: 2023, price: 39.99, rating: 4, cover: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&q=80' }
        ]);
      } else if (id === 'revistas') {
        setItems([
          { id: 6, title: 'Revista Science Vol. 45', author: 'Science Editorial', year: 2025, price: 12.00, rating: 5, cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=300&q=80' },
          { id: 10, title: 'Revista ACM Transactions', author: 'ACM Pubs', year: 2025, price: 15.00, rating: 5, cover: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=300&q=80' }
        ]);
      } else {
        setItems([
          { id: 11, title: `Manual de Estudio: ${id.toUpperCase()}`, author: 'Prof. Juan Ramos', year: 2024, price: 19.99, rating: 4, cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=300&q=80' },
          { id: 12, title: `Lecturas Recomendadas de ${id.toUpperCase()}`, author: 'Varios Autores', year: 2023, price: 22.50, rating: 4, cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80' }
        ]);
      }
      setLoading(false);
    }, 400);
  }, [id]);

  return (
    <div>
      <div className="section-header">
        <h1 className="section-title">Colección: {categorias.find(c => c.id === id)?.name || id}</h1>
        <p className="section-subtitle">Explora los tomos específicos asignados a esta división bibliográfica.</p>
      </div>

      <div className="sidebar-layout">
        <aside className="sidebar">
          <h3 className="sidebar-title">Colecciones</h3>
          <ul className="sidebar-list">
            <li>
              <Link to="/libreria" className="sidebar-item-link">
                🏠 Volver a Inicio
              </Link>
            </li>
            {categorias.map(cat => (
              <li key={cat.id}>
                <Link 
                  to={`/libreria/categoria/${cat.id}`} 
                  className={`sidebar-item-link ${cat.id === id ? 'active' : ''}`}
                >
                  📁 {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          {loading ? (
            <div className="alert alert-info">Cargando material académico...</div>
          ) : (
            <>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                Resultados de la Colección ({items.length})
              </h2>
              
              <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
                {items.map((book) => (
                  <div key={book.id} className="card">
                    <div className="book-cover-wrapper">
                      <div 
                        className="book-cover" 
                        style={{ backgroundImage: `url(${book.cover})` }}
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.5rem', fontFamily: 'Inter, sans-serif' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 'bold' }}>
                        {book.year}
                      </span>
                    </div>

                    <h3 className="card-title" style={{ fontSize: '1.1rem', minHeight: '2.4rem', lineHeight: '1.25', margin: '0.25rem 0' }}>
                      {book.title}
                    </h3>

                    <p className="card-subtitle" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                      Por {book.author}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1rem', fontSize: '0.85rem', color: '#eab308' }}>
                      {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
                    </div>

                    <p style={{ margin: '0 0 1.25rem', fontSize: '1.1rem', color: 'var(--secondary-color)', fontWeight: '800', fontFamily: 'Inter, sans-serif' }}>
                      {book.price.toFixed(2)}€
                    </p>

                    <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/libreria/libro/${book.id}`} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                        Ficha
                      </Link>
                      <Link to={`/libreria/comprar/${book.id}`} className="btn btn-primary btn-sm" style={{ flex: 1.2 }}>
                        Comprar
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
