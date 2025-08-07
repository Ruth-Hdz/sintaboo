import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaQuestionCircle } from 'react-icons/fa';
import iconList from '../../utils/iconList'; // Importar tu lista de iconos predefinida

const Categorias = () => {
  const [categorias, setCategorias] = useState([]);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Función para obtener el componente de icono desde tu lista predefinida
  const getIconComponent = (iconId) => {
    const iconData = iconList.find(icon => icon.id === iconId);
    return iconData ? iconData.icon : <FaQuestionCircle className="text-3xl" />;
  };

  useEffect(() => {
  const fetchCategorias = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/categorias');
      const data = await res.json();

      // Filtrar categorías con productos activos > 0
      const categoriasFiltradas = data.filter(cat => cat.productos_activos > 0);

      const categoriasConIconos = categoriasFiltradas.map(cat => {
        return {
          ...cat,
          iconoComponente: getIconComponent(cat.icono)
        };
      });

      setCategorias(categoriasConIconos);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  fetchCategorias();
}, []);


  useEffect(() => {
    const checkScroll = () => {
      if (!containerRef.current) return;
      
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    };

    if (containerRef.current) {
      containerRef.current.addEventListener('scroll', checkScroll);
      checkScroll(); // Verificar estado inicial
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener('scroll', checkScroll);
      }
    };
  }, [categorias]);

  const scroll = (direction) => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const scrollAmount = container.clientWidth * 0.8;
    
    container.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });
  };

  const handleCategoriaClick = (categoriaId, categoriaNombre) => {
    navigate(`/categoria-seleccionada/${categoriaId}`, {
      state: { nombreCategoria: categoriaNombre }
    });
  };

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <div>
        <div className="relative text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-purple-700">
            Explora Nuestras Categorías
          </h3>
          <p className="text-gray-600 mt-2">
            Descubre nuestros productos por categoría
          </p>
        </div>

        <div className="relative">
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-purple-100 transition-all"
              aria-label="Desplazar a la izquierda"
            >
              <FaChevronLeft className="text-purple-700 text-xl" />
            </button>
          )}

          <div
            ref={containerRef}
            className="flex overflow-x-auto space-x-6 py-4 px-2 scrollbar-hide"
            style={{ scrollBehavior: 'smooth' }}
          >
            {categorias.map((cat) => (
              <div
                key={cat.id}
                onClick={() => handleCategoriaClick(cat.id, cat.nombre)}
                className="flex flex-col items-center w-32 px-4 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer hover:bg-purple-50 flex-shrink-0"
              >
                <div className="text-3xl mb-3 text-purple-600">
                  {cat.iconoComponente}
                </div>
                <span className="text-sm font-medium text-purple-900 text-center">
                  {cat.nombre}
                </span>
              </div>
            ))}
          </div>

          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-purple-100 transition-all"
              aria-label="Desplazar a la derecha"
            >
              <FaChevronRight className="text-purple-700 text-xl" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Categorias;