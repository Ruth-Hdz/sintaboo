import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import consejo from '../../assets/consejo.png';

const Consejos = () => {
  const navigate = useNavigate();
  const [consejos, setConsejos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [consejoSeleccionado, setConsejoSeleccionado] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/consejos')
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar consejos');
        return res.json();
      })
      .then(data => {
        setConsejos(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleVerConsejo = (consejo) => setConsejoSeleccionado(consejo);
  const handleVolver = () => {
    if (consejoSeleccionado) setConsejoSeleccionado(null);
    else navigate('/');
  };

  if (loading) return <p className="p-8 text-center text-lg">Cargando consejos...</p>;
  if (error) return <p className="p-8 text-center text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white px-6 py-10">
      <button
        onClick={handleVolver}
        className="mb-8 text-sm text-purple-700 border border-purple-700 px-4 py-2 rounded-full hover:bg-purple-700 hover:text-white transition duration-200"
      >
        {consejoSeleccionado ? '← Volver a consejos' : '← Volver al inicio'}
      </button>

      {!consejoSeleccionado ? (
        <>
          <h1 className="text-4xl font-extrabold text-[#230341] mb-10 text-center">Consejos y Artículos</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {consejos.map((item) => (
              <div
                key={item.id}
                onClick={() => handleVerConsejo(item)}
                className="bg-white border border-purple-200 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 cursor-pointer p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-semibold text-purple-900 mb-3 text-balance text-center">
                    {item.titulo}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 text-center line-clamp-4">
                    {item.contenido}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleVerConsejo(item);
                  }}
                  className="self-center mt-4 text-sm font-medium text-purple-700 border border-purple-700 px-4 py-2 rounded-full hover:bg-purple-700 hover:text-white transition duration-200"
                >
                  Ver consejo
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="max-w-3xl mx-auto bg-white shadow-md rounded-2xl p-6 md:p-10">
          <h2 className="text-3xl font-bold text-purple-900 mb-6 text-center">
            {consejoSeleccionado.titulo}
          </h2>

          <img
            src={consejo}
            alt="Ilustración del consejo"
            className="w-full h-[250px] md:h-[350px] object-cover rounded-lg mb-6"
          />

          <p className="text-gray-700 whitespace-pre-line leading-relaxed text-justify">
            {consejoSeleccionado.contenido}
          </p>
        </div>
      )}
    </div>
  );
};

export default Consejos;
