import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simulación de login. En producción harías fetch a tu API.
    if (email.trim() && password.trim()) {
      login({ email, name: email.split('@')[0] });
      navigate('/');
    } else {
      setError('Completa todos los campos');
    }
  };

  return (
    <div className="form-card">
      <h1 className="form-title">Iniciar sesión</h1>
      <p className="form-subtitle">Ingresa tus credenciales para acceder a la Librería y Co-working de Nexus</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="ejemplo@comunidadunir.es"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        {error && <p className="form-error">{error}</p>}
        
        <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1.5rem' }}>
          Ingresar
        </button>
      </form>
    </div>
  );
}
