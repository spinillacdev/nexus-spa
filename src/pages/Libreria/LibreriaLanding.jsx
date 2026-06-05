import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function LibreriaLanding() {
  const [topBooks, setTopBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedYearFilter, setSelectedYearFilter] = useState('all');

  useEffect(() => {
    // TODO: Reemplazar por fetch real a tu API simulada
    // fetch('/api/books/top')
    setTimeout(() => {
      setTopBooks([
        { 
          id: 1, 
          title: 'Introducción a React 19', 
          author: 'Dr. Lucas Martín', 
          sales: 450, 
          year: 2025, 
          price: 29.99,
          rating: 5,
          cover: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 2, 
          title: 'Patrones de Diseño en Web', 
          author: 'Sofía Guevara', 
          sales: 380, 
          year: 2024, 
          price: 34.50,
          rating: 4,
          cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 3, 
          title: 'El Algoritmo Maestro', 
          author: 'Pedro Domingo', 
          sales: 310, 
          year: 2022, 
          price: 19.99,
          rating: 5,
          cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 4, 
          title: 'Arquitecturas SPA Modernas', 
          author: 'Carlos Pérez', 
          sales: 290, 
          year: 2025, 
          price: 42.00,
          rating: 5,
          cover: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 5, 
          title: 'Base de Datos NoSQL', 
          author: 'Ana Gómez', 
          sales: 250, 
          year: 2023, 
          price: 27.99,
          rating: 4,
          cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 6, 
          title: 'Revista Science Vol. 45', 
          author: 'Science Editorial', 
          sales: 210, 
          year: 2025, 
          price: 12.00,
          rating: 5,
          cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 7, 
          title: 'UX/UI Para Desarrolladores', 
          author: 'Marta Soler', 
          sales: 180, 
          year: 2024, 
          price: 24.99,
          rating: 4,
          cover: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 8, 
          title: 'Historia de la Computación', 
          author: 'Alan Turing Trust', 
          sales: 150, 
          year: 2021, 
          price: 18.50,
          rating: 5,
          cover: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 9, 
          title: 'Sistemas Distribuidos', 
          author: 'Roberto Rey', 
          sales: 120, 
          year: 2023, 
          price: 39.99,
          rating: 4,
          cover: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&q=80'
        },
        { 
          id: 10, 
          title: 'Revista ACM Transactions', 
          author: 'ACM Pubs', 
          sales: 95, 
          year: 2025, 
          price: 15.00,
          rating: 5,
          cover: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=300&q=80'
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const handleYearChange = (e) => {
    setSelectedYearFilter(e.target.value);
  };

  // Filtrado de libros (demo para filtros de año de publicación)
  const filteredBooks = topBooks.filter(book => {
    if (selectedYearFilter === 'all') return true;
    if (selectedYearFilter === 'recent') return book.year >= 2024;
    if (selectedYearFilter === 'old') return book.year < 2024;
    return true;
  });

  if (loading) return <div className="alert alert-info">Cargando catálogo y libros más vendidos...</div>;

  const categorias = [
    { id: 'tecnologia', name: 'Ingeniería y Tecnología' },
    { id: 'ciencias', name: 'Ciencias Exactas' },
    { id: 'humanidades', name: 'Humanidades e Historia' },
    { id: 'revistas', name: 'Revistas Científicas' }
  ];

  return (
    <div>
      <div className="section-header">
        <h1 className="section-title">Librería Universitaria</h1>
        <p className="section-subtitle">Catálogo de material didáctico, publicaciones periódicas y de investigación.</p>
      </div>

      <div className="sidebar-layout">
        {/* Sidebar con Categorías y Filtros */}
        <aside className="sidebar">
          <div>
            <h3 className="sidebar-title">Colecciones</h3>
            <ul className="sidebar-list" style={{ marginBottom: '2.5rem' }}>
              {categorias.map(cat => (
                <li key={cat.id}>
                  <Link to={`/libreria/categoria/${cat.id}`} className="sidebar-item-link">
                    📁 {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="sidebar-title">Filtros Avanzados</h3>
            <div className="form-group">
              <label className="form-label" htmlFor="year-filter">Año de Edición</label>
              <select 
                id="year-filter" 
                className="form-control" 
                value={selectedYearFilter}
                onChange={handleYearChange}
                style={{ cursor: 'pointer' }}
              >
                <option value="all">Todas las ediciones</option>
                <option value="recent">Recientes (2024 - 2026)</option>
                <option value="old">Anteriores (antes de 2024)</option>
              </select>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.5rem', fontFamily: 'Inter, sans-serif' }}>
              Mostrando {filteredBooks.length} volúmenes de {topBooks.length} totales.
            </p>
          </div>
        </aside>

        {/* Contenido Principal: Top 10 Libros */}
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            Libros más vendidos de las últimas semanas
          </h2>
          
          <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
            {filteredBooks.map((book, index) => (
              <div key={book.id} className="card">
                {/* Visualizador de Portada Física */}
                <div className="book-cover-wrapper">
                  <div 
                    className="book-cover" 
                    style={{ backgroundImage: `url(${book.cover})` }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontFamily: 'Inter, sans-serif' }}>
                  <span className="user-tag" style={{ backgroundColor: 'var(--secondary-light)', color: 'var(--secondary-color)', fontSize: '0.75rem', fontWeight: 'bold' }}>
                    Top #{index + 1}
                  </span>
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
                  <Link to={`/libreria/libro/${book.id}`} className="btn btn-outline btn-sm" style={{ flex: 1, padding: '0.6rem 0' }}>
                    Ver Ficha
                  </Link>
                  <Link to={`/libreria/comprar/${book.id}`} className="btn btn-primary btn-sm" style={{ flex: 1.2, padding: '0.6rem 0' }}>
                    Comprar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
