import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/Login';

import LibreriaLanding from './pages/Libreria/LibreriaLanding';
import Categoria from './pages/Libreria/Categoria';
import LibroDetalle from './pages/Libreria/LibroDetalle';
import MisLibros from './pages/Libreria/MisLibros';
import Comprar from './pages/Libreria/Comprar';

import CoworkingLanding from './pages/Coworking/CoworkingLanding';
import EspacioDetalle from './pages/Coworking/EspacioDetalle';
import Reservar from './pages/Coworking/Reservar';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Públicas */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Librería - protegidas */}
        <Route path="/libreria" element={
          <ProtectedRoute><LibreriaLanding /></ProtectedRoute>
        } />
        <Route path="/libreria/categoria/:id" element={
          <ProtectedRoute><Categoria /></ProtectedRoute>
        } />
        <Route path="/libreria/libro/:id" element={
          <ProtectedRoute><LibroDetalle /></ProtectedRoute>
        } />
        <Route path="/libreria/mis-libros" element={
          <ProtectedRoute><MisLibros /></ProtectedRoute>
        } />
        <Route path="/libreria/comprar/:id" element={
          <ProtectedRoute><Comprar /></ProtectedRoute>
        } />

        {/* Co-working - protegidas */}
        <Route path="/coworking" element={
          <ProtectedRoute><CoworkingLanding /></ProtectedRoute>
        } />
        <Route path="/coworking/espacio/:id" element={
          <ProtectedRoute><EspacioDetalle /></ProtectedRoute>
        } />
        <Route path="/coworking/reservar/:id" element={
          <ProtectedRoute><Reservar /></ProtectedRoute>
        } />
      </Route>
    </Routes>
  );
}

export default App
