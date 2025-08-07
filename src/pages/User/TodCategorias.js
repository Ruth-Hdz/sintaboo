import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiLoader } from 'react-icons/fi';
import { FaChevronLeft } from 'react-icons/fa';
import iconList from '../../utils/iconList'; // Importar la lista de iconos

const CategoriasUsuario = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Función para obtener el componente de icono
  const getIconComponent = (iconId) => {
    const iconData = iconList.find(icon => icon.id === iconId);
    return iconData ? iconData.icon : <span>Icono no encontrado</span>;
  };

  const fetchCategorias = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/api/categorias/con-productos');
      
      // Agregar componentes de icono a cada categoría
      const categoriasConIconos = response.data.map(categoria => ({
        ...categoria,
        iconoComponente: getIconComponent(categoria.icono)
      }));
      
      setCategorias(categoriasConIconos);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar las categorías');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  const handleCategoriaClick = (categoriaId, categoriaNombre) => {
    navigate(`/lista-productos/${categoriaId}`, {
      state: { nombreCategoria: categoriaNombre }
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <FiLoader className="animate-spin text-4xl text-[#2e2450]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 my-4">
        <p>{error}</p>
        <button 
          onClick={fetchCategorias}
          className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-purple-600 mb-6 hover:text-purple-800 transition-colors"
      >
        <FaChevronLeft className="mr-1" /> Volver atrás
      </button>

      <h2 className="text-3xl font-bold text-center text-[#2e2450] mb-8">Nuestras Categorías</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categorias.length > 0 ? (
          categorias.map((categoria) => (
            <div 
              key={categoria.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer"
              onClick={() => handleCategoriaClick(categoria.id, categoria.nombre)}
            >
              <div className="p-6">
                <div className="flex items-center justify-center text-5xl mb-4 text-[#2e2450]">
                  {categoria.iconoComponente} {/* Aquí se muestra el icono real */}
                </div>

                <h3 className="text-xl font-semibold text-center mb-2">{categoria.nombre}</h3>
                <p className="text-gray-600 text-center mb-4">
                  {categoria.productos.length} productos disponibles
                </p>
                
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {categoria.productos.slice(0, 2).map((producto) => (
                    <div key={producto.id} className="border rounded-lg p-2">
                      <img 
                        src={`http://localhost:8000${producto.imagen}`}
                        alt={producto.nombre}
                        className="w-full h-20 object-cover rounded"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/150?text=Imagen+no+disponible';
                        }}
                      />
                      <p className="text-sm font-medium mt-1 truncate">{producto.nombre}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCategoriaClick(categoria.id, categoria.nombre);
                  }}
                  className="w-full mt-6 text-center bg-[#2e2450] text-white py-2 px-4 rounded-lg hover:bg-[#3a2f66] transition"
                >
                  Ver todos
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-8 text-gray-500">
            No hay categorías disponibles
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoriasUsuario;