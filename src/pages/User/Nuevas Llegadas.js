import React, { useEffect, useState } from 'react';
import {
  FaChevronLeft,
  FaChevronRight,
  FaHeart,
  FaShoppingCart,
  FaRegStar,
  FaStar,
} from 'react-icons/fa';
import { useCart } from '../../context/CartContext';

const NuevasLlegadas = () => {
  const [productos, setProductos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchUltimosProductos = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/categorias/ultimos');
        const data = await res.json();
        setProductos(data || []);
      } catch (error) {
        console.error('Error al cargar últimos productos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUltimosProductos();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === productos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? productos.length - 1 : prevIndex - 1
    );
  };

  const renderStars = (rating = 0) => {
    const numericRating = Number(rating) || 0;
    return [...Array(5)].map((_, i) =>
      i < Math.floor(numericRating) ? (
        <FaStar key={i} className="text-yellow-400 text-sm" />
      ) : (
        <FaRegStar key={i} className="text-yellow-400 text-sm" />
      )
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500" />
      </div>
    );
  }

  if (productos.length === 0) {
    return (
      <div className="text-center py-6">
        <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2">
          <FaShoppingCart className="text-purple-600 text-base" />
        </div>
        <h3 className="text-sm font-semibold text-gray-800 mb-1">No hay nuevos productos</h3>
        <p className="text-gray-600 text-xs">Pronto añadiremos más artículos</p>
      </div>
    );
  }

  return (
    <section className="py-8 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-xl font-light text-gray-800 mb-1">Descubre nuestras</h2>
        <h3 className="text-2xl font-bold text-purple-700">Nuevas Llegadas</h3>
        <p className="mt-2 text-gray-600 text-sm">
          Los productos más recientes que hemos añadido para ti
        </p>
      </div>

      {/* Contenedor fijo para mostrar solo 1 card */}
      <div className="relative overflow-hidden mx-auto" style={{ width: '320px', height: '28rem' }}>
        {/* Contenedor flex con ancho dinámico y transform para el carrusel */}
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{
            width: `${productos.length * 320}px`,
            transform: `translateX(-${currentIndex * 320}px)`,
          }}
        >
          {productos.map((producto) => {
            const promedio = Number(producto.metricas?.promedio_estrellas) || 0;
            const corazones = producto.metricas?.corazones || 0;

            return (
              <div
                key={producto.id}
                className="flex-shrink-0 w-[320px] px-2 h-full"
              >
                <article className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col overflow-hidden relative">
                  <div className="h-48 bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden">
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

                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-lg font-bold text-purple-800">${producto.precio}</span>
                      <span className="flex items-center text-sm text-gray-500">
                        <FaHeart className="mr-1 text-pink-500" />
                        {corazones}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2">
                      {producto.nombre}
                    </h3>
                    <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                      {producto.descripcion}
                    </p>

                    <div className="flex items-center mb-2">
                      <div className="flex mr-2">{renderStars(promedio)}</div>
                      <span className="text-xs text-gray-500">({promedio.toFixed(1)})</span>
                    </div>

                    {/* Contenedor flex para disponibilidad y botón lado a lado */}
                    <div className="flex justify-between items-center mt-auto">
                      <span
                        className={`text-sm font-medium ${producto.stock > 0 ? 'text-green-600' : 'text-red-600'
                          }`}
                      >
                        {producto.stock > 0
                          ? `Disponible (${producto.stock})`
                          : 'Agotado'}
                      </span>

                      <button
                        className={`flex items-center justify-center py-2 px-4 rounded-lg transition-colors text-sm ${producto.stock > 0
                          ? 'bg-purple-600 hover:bg-purple-700 text-white'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        onClick={() => {
                          if (producto.stock > 0) addToCart(producto);
                        }}
                        disabled={producto.stock <= 0}
                      >
                        <FaShoppingCart className="mr-2" />
                        {producto.stock > 0 ? 'Añadir' : 'Agotado'}
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Flechas navegación */}
        <button
          onClick={prevSlide}
          className="absolute -left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-sm hover:bg-purple-100"
          aria-label="Anterior"
        >
          <FaChevronLeft className="text-purple-700 text-base" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute -right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-sm hover:bg-purple-100"
          aria-label="Siguiente"
        >
          <FaChevronRight className="text-purple-700 text-base" />
        </button>

      </div>

      {/* Indicadores */}
      <div className="flex justify-center mt-5">
        {productos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 mx-1 rounded-full ${currentIndex === index ? 'bg-purple-600' : 'bg-gray-300'
              }`}
            aria-label={`Producto ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default NuevasLlegadas;
