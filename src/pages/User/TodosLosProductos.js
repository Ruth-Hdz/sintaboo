import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaStar, FaRegStar, FaChevronLeft } from 'react-icons/fa';
import { FiLoader } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

const TodosLosProductos = () => {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:8000/api/productos/todproductos');
        if (!res.ok) throw new Error('Error al cargar productos');
        const data = await res.json();
        setProductos(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProductos();
  }, []);

  const renderStars = (rating = 0) => {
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
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-purple-600 mb-6 hover:text-purple-800 transition-colors"
      >
        <FaChevronLeft className="mr-1" /> Volver atrás
      </button>

      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-purple-700">Todos los productos</h2>
        <p className="mt-4 text-gray-600">
          {productos.length} {productos.length === 1 ? 'producto disponible' : 'productos disponibles'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {productos.map((producto) => (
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
                  {producto.metricas?.corazones || 0}
                </span>

              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">{producto.nombre}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{producto.descripcion}</p>

              <div className="flex items-center mb-4">
                <div className="flex mr-2">{renderStars(producto.metricas?.promedio_estrellas)}</div>
                <span className="text-xs text-gray-500">
                  ({producto.metricas?.promedio_estrellas || "0.0"})
                </span>
              </div>


              <div className="flex justify-between items-center">
                <span className={`text-sm ${producto.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {producto.stock > 0 ? `Disponible (${producto.stock})` : 'Agotado'}
                </span>
                <button
                  className={`flex items-center justify-center ${producto.stock > 0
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
          </article>
        ))}
      </div>
    </section>
  );
};

export default TodosLosProductos;