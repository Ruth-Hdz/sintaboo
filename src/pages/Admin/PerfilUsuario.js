import React, { useState } from 'react';
import Sidebar from './Sidebar';

const PerfilUsuario = () => {
  const [usuario, setUsuario] = useState({
    nombre: 'Ruth Hernández',
    correo: 'ruth@example.com',
    telefono: '5512345678',
    foto: 'https://i.pravatar.cc/150?img=3',
  });

  // Estado para controlar si el sidebar está colapsado
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Función para alternar el colapso
  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuario({ ...usuario, [name]: value });
  };

  const handleGuardar = () => {
    // Aquí puedes hacer el fetch o axios para guardar
    console.log('Datos guardados:', usuario);
    alert('Cambios guardados correctamente');
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar recibe el estado y función */}
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />

      {/* Contenedor principal ajusta margen según sidebar */}
      <div
        className={`bg-white p-6 rounded-lg shadow-md max-w-xl space-y-4 transition-all duration-300 ${
          isCollapsed ? 'ml-20' : 'ml-80'
        }`}
        style={{ width: '100%' }}
      >
        <div className="flex items-center space-x-4">
          <img
            src={usuario.foto}
            alt="Perfil"
            className="w-24 h-24 rounded-full object-cover border"
          />
          <input
            type="text"
            name="foto"
            value={usuario.foto}
            onChange={handleChange}
            className="border px-2 py-1 w-full"
            placeholder="URL de la foto de perfil"
          />
        </div>

        <input
          type="text"
          name="nombre"
          value={usuario.nombre}
          onChange={handleChange}
          className="border px-3 py-2 w-full rounded"
          placeholder="Nombre"
        />

        <input
          type="email"
          name="correo"
          value={usuario.correo}
          onChange={handleChange}
          className="border px-3 py-2 w-full rounded"
          placeholder="Correo electrónico"
        />

        <input
          type="tel"
          name="telefono"
          value={usuario.telefono}
          onChange={handleChange}
          className="border px-3 py-2 w-full rounded"
          placeholder="Teléfono"
        />

        <button
          onClick={handleGuardar}
          className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
        >
          Guardar Cambios
        </button>
      </div>
    </div>
  );
};

export default PerfilUsuario;
