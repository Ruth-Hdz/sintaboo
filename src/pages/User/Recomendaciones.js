import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaHeart, FaShoppingCart, FaStar, FaRegStar } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';

const Recomendaciones = () => {
  const [productos, setProductos] = useState([]);
  const [mostrarTodos, setMostrarTodos] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchRecomendados = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/productos/recomendados');
        if (res.data.success) {
          const dataTransformada = res.data.data.map((item) => {
            const promedio = parseFloat(item.metricas?.promedio_estrellas || 0);
            return {
              id: item.id,
              precio: item.precio,
              nombre: item.nombre,
              descripcion: item.descripcion,
              ventas: item.metricas?.corazones || 0,
              rating: Math.round(promedio),
              promedioReal: promedio,
              imagen: `http://localhost:8000${item.imagen}`,
              destacado: promedio >= 4.0,
              stock: item.stock || 10
            };
          });
          setProductos(dataTransformada);
        }
      } catch (error) {
        console.error('Error al cargar recomendaciones:', error);
      }
    };
    fetchRecomendados();
  }, []);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      i < rating
        ? <FaStar key={i} className="text-amber-400 text-sm" />
        : <FaRegStar key={i} className="text-amber-400 text-sm" />
    ));
  };

  const productosMostrados = mostrarTodos ? productos : productos.slice(0, 4);

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-light text-gray-800 mb-2">Descubre Nuestras</h2>
        <h3 className="text-4xl font-bold text-purple-700">Recomendaciones Exclusivas</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {productosMostrados.map((producto) => (
          <article
            key={producto.id}
            className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col overflow-hidden"
          >

            {/* Imagen con altura fija y redondeado arriba */}
            <div className="h-40 w-full overflow-hidden rounded-t-lg bg-gray-100">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/300x200?text=Imagen+no+disponible';
                }}
              />
            </div>

            <div className="p-4 flex flex-col flex-grow">
              {/* Precio y corazones */}
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-purple-700">${producto.precio}</span>
                <span className="flex items-center text-gray-500 text-sm">
                  <FaHeart className="mr-1 text-pink-500" />
                  {producto.ventas}
                </span>
              </div>

              {/* Nombre */}
              <h3 className="text-md font-medium text-gray-900 mb-1 line-clamp-2">
                {producto.nombre}
              </h3>

              {/* Descripción corta */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                {producto.descripcion}
              </p>

              {/* Stock */}
              <p
                className={`text-sm font-semibold mb-4 ${producto.stock === 0
                  ? 'text-red-600'
                  : producto.stock <= 5
                    ? 'text-yellow-600'
                    : 'text-green-600'
                  }`}
              >
                {producto.stock === 0
                  ? 'Agotado'
                  : producto.stock <= 5
                    ? `¡Solo quedan ${producto.stock}!`
                    : `Disponible (${producto.stock})`}
              </p>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex mr-2">
                  {renderStars(producto.rating)}
                </div>
                <span className="text-xs text-gray-500">({producto.promedioReal.toFixed(1)})</span>
              </div>

              {/* Botón añadir alineado a la derecha */}
              <div className="mt-auto flex justify-end">
                <button
                  className={`flex items-center justify-center py-2 px-4 rounded-lg text-white text-sm font-semibold transition-colors ${producto.stock > 0
                    ? 'bg-purple-600 hover:bg-purple-700'
                    : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (producto.stock > 0) {
                      addToCart({
                        id: producto.id,
                        nombre: producto.nombre,
                        precio: producto.precio,
                        imagen: producto.imagen,
                        stock: producto.stock,
                      });
                    }
                  }}
                  disabled={producto.stock <= 0}
                >
                  <FaShoppingCart className="mr-2" />
                  {producto.stock > 0 ? 'Añadir' : 'Agotado'}
                </button>
              </div>
            </div>

            {/* Badge destacado si aplica */}
            {producto.destacado && (
              <div className="absolute top-3 right-3 bg-yellow-200 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full shadow">
                Destacado
              </div>
            )}
          </article>

        ))}
      </div>

      {productos.length > 4 && (
        <div className="text-center mt-10">
          <button
            onClick={() => setMostrarTodos(!mostrarTodos)}
            className="inline-flex items-center px-6 py-3 border border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white rounded-full transition-colors"
          >
            {mostrarTodos ? "Mostrar menos" : "Ver más recomendaciones"}
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
};

export default Recomendaciones;