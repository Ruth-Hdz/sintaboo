import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { FaChevronLeft, FaHeart, FaShoppingCart } from 'react-icons/fa';

const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  return Array.from({ length: fullStars }, (_, i) => <span key={i}>⭐</span>);
};

const ResultadosBusqueda = () => {
  const [resultados, setResultados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  // Inicializa búsqueda con query param
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    setSearchTerm(q);
  }, [location.search]);

  // Busca cuando cambia searchTerm
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setResultados([]);
      return;
    }

    const fetchResultados = async () => {
      setLoading(true);
      try {
        const res = await axios.get('http://localhost:8000/api/busquedas/buscar', {
          params: { q: searchTerm }
        });

        if (res.data.success) {
          setResultados(res.data.data);
        } else {
          setResultados([]);
        }
      } catch (error) {
        console.error('Error al buscar:', error);
        setResultados([]);
      }
      setLoading(false);
    };

    fetchResultados();
  }, [searchTerm]);

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-purple-600 mb-6 hover:text-purple-800 transition-colors"
      >
        <FaChevronLeft className="mr-1" /> Volver atrás
      </button>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-light text-gray-800 mb-2">Resultados de búsqueda</h2>
        <input
          type="text"
          placeholder="Buscar productos o categorías..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md p-3 border rounded shadow focus:outline-none focus:ring-2 focus:ring-purple-600 text-black"
          autoFocus
        />
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Buscando...</p>
      ) : resultados.length === 0 ? (
        <p className="text-center text-red-500">No se encontraron resultados para "{searchTerm}"</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {resultados.map((item) => {
            if (item.tipo === 'producto') {
              return (
                <article
                  key={`producto-${item.id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 relative cursor-pointer"
                  onClick={() => navigate(`/producto/${item.id}`)}
                >
                  <div className="h-48 bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center overflow-hidden">
                    <img
                      src={`http://localhost:8000${item.imagen || item.imagen_url || ''}`}
                      alt={item.nombre}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/300x300?text=Imagen+no+disponible';
                      }}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xl font-bold text-purple-800">${item.precio}</span>
                      <span className="flex items-center text-sm text-gray-500">
                        <FaHeart className="mr-1 text-pink-500" />
                        {item.metricas?.corazones || Math.floor(Math.random() * 100) + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.nombre}</h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.descripcion}</p>
                    <div className="flex items-center mb-4">
                      <div className="flex mr-2">{renderStars(parseFloat(item.metricas?.promedio_estrellas) || 0)}</div>
                      <span className="text-xs text-gray-500">({item.metricas?.promedio_estrellas || '0.0'})</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-sm ${item.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {item.stock > 0 ? `Disponible (${item.stock})` : 'Agotado'}
                      </span>
                      <button
                        className={`flex items-center justify-center ${
                          item.stock > 0
                            ? 'bg-purple-600 hover:bg-purple-700'
                            : 'bg-gray-400 cursor-not-allowed'
                        } text-white py-2 px-4 rounded-lg transition-colors`}
                        disabled={item.stock <= 0}
                      >
                        <FaShoppingCart className="mr-2" />
                        {item.stock > 0 ? 'Añadir' : 'Agotado'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            } else if (item.tipo === 'categoria') {
              return (
                <article
                  key={`categoria-${item.id}`}
                  className="bg-purple-50 rounded-xl p-6 shadow-lg hover:shadow-xl cursor-pointer"
                  onClick={() => navigate(`/categoria/${item.id}`)}
                >
                  <h3 className="text-xl font-semibold text-purple-700 mb-2">{item.nombre}</h3>
                  <p className="text-gray-600 italic">Categoría</p>
                </article>
              );
            } else {
              return null;
            }
          })}
        </div>
      )}
    </section>
  );
};

export default ResultadosBusqueda;
