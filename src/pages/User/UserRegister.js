import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import { Link, useNavigate } from 'react-router-dom';
import PrivacyModal from '../User/PrivacyModal';
import Footer from './Footer';
const UserRegister = () => {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!aceptaPrivacidad) {
      alert('Debes aceptar el aviso de privacidad para continuar.');
      return;
    }

    try {
      const res = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          apellido,
          email: correo,
          password,
          acepta_terminos: aceptaPrivacidad,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert('Usuario registrado correctamente');
        navigate('/loginUser');
      } else {
        alert(data.message || 'Error en registro');
      }
    } catch (error) {
      alert('Error al conectar con el servidor');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#230341] text-white">
      {/* HEADER */}
      <header className="flex items-center px-6 md:px-20 py-4 bg-black">
        <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-full" />
          <h1 className="text-2xl font-bold">
            <span style={{ color: '#FF7E5D' }}>Sin</span>Taboo
          </h1>
        </a>

      </header>

      {/* MAIN */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8">
        <h2 className="text-xl mb-6 font-semibold text-center">Registro de Usuario</h2>

        <div className="rounded-lg border border-white p-6 w-full max-w-sm">
          <form onSubmit={handleRegister} className="space-y-4 text-white">
            <div>
              <label className="block mb-1">Nombre</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full rounded-md px-3 py-2 bg-[#b3a8e1] text-gray-900 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-1">Apellido</label>
              <input
                type="text"
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
                className="w-full rounded-md px-3 py-2 bg-[#b3a8e1] text-gray-900 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-1">Correo Electrónico</label>
              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className="w-full rounded-md px-3 py-2 bg-[#b3a8e1] text-gray-900 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-1">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md px-3 py-2 bg-[#b3a8e1] text-gray-900 focus:outline-none"
                required
              />
            </div>

            <div className="flex items-start text-sm">
              <input
                type="checkbox"
                id="aceptaPrivacidad"
                checked={aceptaPrivacidad}
                onChange={(e) => setAceptaPrivacidad(e.target.checked)}
                className="mt-1 mr-2"
                required
              />
              <label htmlFor="aceptaPrivacidad">
                Acepto el{' '}
                <button
                  type="button"
                  onClick={() => setShowPrivacy(true)}
                  className="text-purple-400 hover:underline"
                >
                  aviso de privacidad
                </button>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2 mt-2 text-white border border-white rounded-md hover:bg-white hover:text-[#230341] transition-colors duration-300"
            >
              Registrarse
            </button>
          </form>

          <p className="mt-4 text-center text-gray-400 text-sm">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/loginUser" className="text-purple-400 hover:underline">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </main>

      {/* FOOTER */}
      {/* FOOTER */}
      <Footer />


      {/* MODAL DE PRIVACIDAD */}
      {showPrivacy && <PrivacyModal onClose={() => setShowPrivacy(false)} />}
    </div>
  );
};

export default UserRegister;
