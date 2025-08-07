import React, { useState } from 'react';
import Sidebar from './Sidebar';

const Configuracion = ({ isSuperAdmin = true }) => {
  const [activeOption, setActiveOption] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleOption = (option) => {
    setActiveOption(activeOption === option ? null : option);
  };

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <div className="flex">
      {/* Sidebar fijo */}
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />

      {/* Contenido principal */}
      <div
        className={`transition-all duration-300 flex flex-col p-8 w-full min-h-screen bg-white ${
          isCollapsed ? 'pl-24' : 'pl-64'
        }`}
      >
        <h1 className="text-3xl font-bold mb-6 text-[#230341]">Configuración</h1>

        <div className="bg-white shadow-lg rounded-lg p-6 max-w-4xl space-y-4">
          <p className="text-gray-700">
            Aquí podrás configurar opciones del sistema, preferencias, notificaciones y más.
          </p>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => toggleOption('cambiarPassword')}
              className="text-left text-sm text-gray-600 hover:text-[#230341] font-medium"
            >
              🔒 Cambiar contraseña
            </button>
            {activeOption === 'cambiarPassword' && (
              <div className="pl-4 space-y-2">
                <input type="password" placeholder="Contraseña actual" className="border p-2 rounded w-full" />
                <input type="password" placeholder="Nueva contraseña" className="border p-2 rounded w-full" />
                <input type="password" placeholder="Repetir nueva contraseña" className="border p-2 rounded w-full" />
              </div>
            )}

            <button
              onClick={() => toggleOption('modoOscuro')}
              className="text-left text-sm text-gray-600 hover:text-[#230341] font-medium"
            >
              🌙 Modo oscuro
            </button>
            {activeOption === 'modoOscuro' && (
              <div className="pl-4">
                <p className="text-sm">Opción para activar/desactivar modo oscuro (próximamente)</p>
              </div>
            )}

            <button
              onClick={() => toggleOption('notificaciones')}
              className="text-left text-sm text-gray-600 hover:text-[#230341] font-medium"
            >
              🔔 Notificaciones
            </button>
            {activeOption === 'notificaciones' && (
              <div className="pl-4 space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" />
                  <span>Recibir correos sobre actividad</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" />
                  <span>Notificaciones push</span>
                </label>
              </div>
            )}

            <button
              onClick={() => toggleOption('eliminarCuenta')}
              className="text-left text-sm text-gray-600 hover:text-[#230341] font-medium"
            >
              🛑 Eliminar cuenta
            </button>
            {activeOption === 'eliminarCuenta' && (
              <div className="pl-4 space-y-2">
                <p className="text-sm text-red-600">¿Estás seguro? Esta acción es irreversible.</p>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                  Confirmar eliminación
                </button>
              </div>
            )}

            {isSuperAdmin && (
              <>
                <button
                  onClick={() => toggleOption('modificarAdmins')}
                  className="text-left text-sm text-gray-600 hover:text-[#230341] font-medium"
                >
                  ✏️ Modificar contraseñas de administradores
                </button>
                {activeOption === 'modificarAdmins' && (
                  <div className="pl-4 space-y-2">
                    <input type="email" placeholder="Correo del administrador" className="border p-2 rounded w-full" />
                    <input type="password" placeholder="Nueva contraseña" className="border p-2 rounded w-full" />
                    <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                      Actualizar contraseña
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="mt-6">
            <button className="bg-[#FF7E5D] text-white px-4 py-2 rounded hover:bg-[#e6694d] transition">
              Guardar cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configuracion;
