import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <div className="navbar-container">
          <NavLink to="/" className="navbar-brand">NEXUS</NavLink>
          
          <nav>
            <ul className="navbar-links">
              <li>
                <NavLink 
                  to="/" 
                  className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                  end
                >
                  Inicio
                </NavLink>
              </li>
              {isAuthenticated && (
                <>
                  <li>
                    <NavLink 
                      to="/libreria" 
                      className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                    >
                      Librería
                    </NavLink>
                  </li>
                  <li>
                    <NavLink 
                      to="/coworking" 
                      className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                    >
                      Co-working
                    </NavLink>
                  </li>
                  <li>
                    <NavLink 
                      to="/libreria/mis-libros" 
                      className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                    >
                      Mis Libros
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </nav>

          <div className="navbar-user">
            {isAuthenticated ? (
              <>
                <span className="user-tag">{user?.name || user?.email}</span>
                <button onClick={handleLogout} className="btn btn-outline btn-sm">
                  Cerrar sesión
                </button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn-primary btn-sm">
                Iniciar sesión
              </NavLink>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 Nexus - Librería Universitaria y Espacio Multifuncional</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.7 }}>
          Proyecto Transversal del Máster en Desarrollo Web SPA
        </p>
      </footer>
    </div>
  );
}
