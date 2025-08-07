import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaStar, FaRegStar, FaChevronLeft } from 'react-icons/fa';
import { FiLoader } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

const ListaDeProductos = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [categoriaData, setCategoriaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchCategoria = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('http://localhost:8000/api/categorias/con-productos');
        if (!res.ok) throw new Error('Error al cargar categorías');
        const todasCategorias = await res.json();
        const categoriaFiltrada = todasCategorias.find(c => String(c.id) === id);
        if (!categoriaFiltrada) throw new Error('Categoría no encontrada');
        setCategoriaData(categoriaFiltrada);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoria();
  }, [id]);

  const renderStars = (rating = 4) => {
    return [...Array(5)].map((_, i) =>
      i < Math.floor(rating) ? (
        <FaStar key={i} className="text-yellow-400" />
      ) : (
        <FaRegStar key={i} className="text-yellow-400" />
      )
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <FiLoader className="animate-spin text-4xl text-purple-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-purple-800 mb-4">{error}</h2>
        <button
          onClick={() => navigate('/categorias')}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Volver a categorías
        </button>
      </div>
    );
  }

  if (!categoriaData) return null;

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-purple-600 mb-6 hover:text-purple-800 transition-colors"
      >
        <FaChevronLeft className="mr-1" /> Volver atrás
      </button>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-light text-gray-800 mb-2">Lista de productos</h2>
        <h3 className="text-4xl font-bold text-purple-700">
          {location.state?.nombreCategoria || categoriaData.nombre}
        </h3>
        <p className="mt-4 text-gray-600">
          {categoriaData.productos_count} {categoriaData.productos_count === 1 ? 'producto disponible' : 'productos disponibles'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {categoriaData.productos?.map((producto) => (
          <article
            key={producto.id}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
          >
            <div className="h-48 bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center overflow-hidden">
              <img
                src={`http://localhost:8000${producto.imagen}`}
                alt={producto.nombre}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/300x300?text=Imagen+no+disponible';
                }}
              />
            </div>

            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xl font-bold text-purple-800">${producto.precio}</span>
                <span className="flex items-center text-sm text-gray-500">
                  <FaHeart className="mr-1 text-pink-500" />
                  {producto.metricas?.corazones ?? 0}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">{producto.nombre}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{producto.descripcion}</p>

              <div className="flex items-center mb-4">
                <div className="flex mr-2">
                  {renderStars(Math.round(parseFloat(producto.metricas?.promedio_estrellas) || 0))}
                </div>
                <span className="text-xs text-gray-500">
                  ({parseFloat(producto.metricas?.promedio_estrellas || 0).toFixed(1)})
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className={`text-sm ${producto.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {producto.stock > 0 ? `Disponible (${producto.stock})` : 'Agotado'}
                </span>
                <button
                  className={`flex items-center justify-center ${
                    producto.stock > 0 
                      ? 'bg-purple-600 hover:bg-purple-700' 
                      : 'bg-gray-400 cursor-not-allowed'
                  } text-white py-2 px-4 rounded-lg transition-colors`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (producto.stock > 0) {
                      addToCart(producto);
                    }
                  }}
                  disabled={producto.stock <= 0}
                >
                  <FaShoppingCart className="mr-2" />
                  {producto.stock > 0 ? 'Añadir' : 'Agotado'}
                </button>
              </div>
            </div>

            {producto.stock > 0 && (
              <div className="absolute top-4 left-4 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-bold">
                Disponible
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ListaDeProductos;
