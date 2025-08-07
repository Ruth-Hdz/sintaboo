import React, { useState } from "react";
import Sidebar from "../../pages/Admin/Sidebar";
import { useNavigate } from "react-router-dom";

const Inicio = () => {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleAdministrarCategorias = () => {
    navigate("/administrar-categorias");
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />

      {/* Contenido principal ajusta margen según sidebar */}
      <main
        className={`flex-1 p-6 overflow-auto transition-all duration-300 ${isCollapsed ? "ml-20" : "ml-64"
          }`}
      >
        <h2 className="text-2xl font-semibold mb-4">Inicio</h2>
        <p className="mb-8 text-gray-700">
          SinTaboo trabaja contigo: responde, gestiona y vende con total
          discreción y estilo.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/*
  <div className="border border-red-400 rounded-lg overflow-hidden">
    <img
      src="https://via.placeholder.com/300x150.png?text=Preguntas+Frecuentes"
      alt="Preguntas Frecuentes"
      className="w-full h-32 object-cover"
    />
    <div className="p-4">
      <h3 className="text-sm font-medium">Preguntas Frecuentes</h3>
      <button className="mt-2 text-sm text-red-500 border border-red-500 px-3 py-1 rounded hover:bg-red-500 hover:text-white transition">
        Ver detalles
      </button>
    </div>
  </div>
*/}

          {/* Administrar Categorías */}
          <div
            className="border border-purple-700 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition flex flex-col justify-center items-center p-6 bg-purple-100 h-full"
            onClick={handleAdministrarCategorias}
          >
            <h3 className="text-lg font-semibold text-purple-900 mb-3">
              Administrar Categorías
            </h3>
            <p className="text-sm text-purple-700 mb-4 text-center">
              Crea, edita o elimina categorías para organizar tus productos.
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleAdministrarCategorias();
              }}
              className="text-sm text-purple-700 border border-purple-700 px-4 py-2 rounded hover:bg-purple-700 hover:text-white transition"
            >
              Ir a Administrar Categorías
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Inicio;
