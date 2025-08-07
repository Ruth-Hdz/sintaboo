import React, { useEffect, useState } from 'react';
import { FaUser, FaSearch, FaShoppingCart, FaTruck } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom'; // Importa Link
import logo from '../../assets/logo.png';
import axios from 'axios';
import { API_URL } from '../../services/apiConfig';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const [categorias, setCategorias] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState({
    products: [],
    categories: []
  });
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navigate = useNavigate();

  // Obtiene el contador del carrito desde el contexto
  const { cartCount } = useCart();

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await axios.get(`${API_URL}/categorias`);
        setCategorias(res.data);
      } catch (error) {
        console.error("Error al obtener categorías:", error);
      }
    };

    fetchCategorias();
  }, []);

  const handleSearch = (e) => {
  e.preventDefault();
  if (!searchTerm.trim()) return;
  navigate(`/resultados?q=${encodeURIComponent(searchTerm.trim())}`);
  setShowSearch(false);
  setSearchTerm('');
};


  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (showSearch) {
      setSearchTerm('');
      setSearchResults({ products: [], categories: [] });
    }
  };

  const navigateToResult = (type, id) => {
    if (type === 'product') {
      navigate(`/producto/${id}`);
    } else {
      navigate(`/categoria/${id}`);
    }
    setShowSearch(false);
    setSearchTerm('');
  };

  return (
    <header>
      {/* Top Header */}
      <div className="flex justify-between items-center p-3 bg-[#230341]">
        {/* Logo + Nombre */}
        <div className="flex items-center space-x-2 pl-6 sm:flex hidden">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-full" />
          <h1 className="text-2xl font-bold text-white">
            <span className="text-[#FF7E5D]">Sin</span>Taboo
          </h1>
        </div>


        {/* Main Navigation con iconos y links */}
        <div className="flex text-white p-3 bg-[#230341] justify-center space-x-10">
          {/* Recomendaciones */}
          <div
            className="flex items-center space-x-2 cursor-pointer hover:text-pink-400 transition"
            onClick={() => navigate('/Recomendaciones')}
          >
            <span>🔥</span>
            <span>Recomendaciones</span>
          </div>

          {/* Categorías */}
          <div
            className="flex items-center space-x-2 cursor-pointer hover:text-pink-400 transition"
            onClick={() => navigate('/todcategorias')}
          >
            <span>📂 Categorías</span>
          </div>

          {/* Nuevas Adquisiciones */}
          <div
            className="flex items-center space-x-2 cursor-pointer hover:text-pink-400 transition"
            onClick={() => navigate('/consejos')}
          >
            <span>🆕</span>
            <span>Consejos</span>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-8 text-white pr-10">
          <div className="relative">
            <FaSearch
              className="cursor-pointer"
              onClick={toggleSearch}
            />
            {showSearch && (
              <div className="absolute right-0 top-10 w-72 bg-white rounded-md shadow-lg z-50">
                <form onSubmit={handleSearch} className="p-2">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="¿Qué estás buscando?"
                    className="w-full p-2 border rounded text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
                    autoFocus
                  />
                </form>

                {(searchResults.products.length > 0 || searchResults.categories.length > 0) && (
                  <div className="max-h-60 overflow-y-auto">
                    {searchResults.categories.length > 0 && (
                      <div className="px-2 py-1">
                        <h3 className="font-bold text-gray-700 px-2">Categorías</h3>
                        {searchResults.categories.map(cat => (
                          <div
                            key={cat.id}
                            className="p-2 hover:bg-gray-100 cursor-pointer text-gray-800"
                            onClick={() => navigateToResult('category', cat.id)}
                          >
                            {cat.nombre}
                          </div>
                        ))}
                      </div>
                    )}

                    {searchResults.products.length > 0 && (
                      <div className="px-2 py-1">
                        <h3 className="font-bold text-gray-700 px-2">Productos</h3>
                        {searchResults.products.map(product => (
                          <div
                            key={product.id}
                            className="p-2 hover:bg-gray-100 cursor-pointer text-gray-800 flex items-center"
                            onClick={() => navigateToResult('product', product.id)}
                          >
                            <img
                              src={product.imagenUrl || '/placeholder-product.jpg'}
                              alt={product.nombre}
                              className="w-8 h-8 mr-2 rounded"
                            />
                            <span>{product.nombre}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="relative">
            <FaUser
              className="cursor-pointer text-white hover:text-pink-400 transition duration-300"
              size={20}
              onClick={() => setShowUserMenu(!showUserMenu)}
            />

            {showUserMenu && (
              <div className="absolute right-0 mt-3 w-48 bg-white text-[#230341] rounded-lg shadow-2xl border border-purple-200 z-50 animate-fadeIn">
                {/* Flechita arriba del menú */}
                <div className="absolute -top-2 right-3 w-3 h-3 bg-white rotate-45 border-l border-t border-purple-200"></div>

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    navigate('/loginUser');
                  }}
                  className="flex items-center w-full px-4 py-3 hover:bg-purple-100 transition duration-200 rounded-t-lg"
                >
                  <span className="mr-2">🔐</span> Iniciar Sesión
                </button>

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    navigate('/registerUser');
                  }}
                  className="flex items-center w-full px-4 py-3 hover:bg-purple-100 transition duration-200 rounded-b-lg"
                >
                  <span className="mr-2">📝</span> Registrarse
                </button>
              </div>
            )}
          </div>



          <div className="relative cursor-pointer" style={{ zIndex: 100 }}>
            {/* Usando Link para garantizar la navegación */}
            <Link to="/carrito" className="text-white">
              <FaShoppingCart />
            </Link>
            {/* Mostrar el contador del carrito */}
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2 bg-red-600 text-xs text-white rounded-full w-5 h-5 flex items-center justify-center"
                style={{ zIndex: 101 }}
              >
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Shipping Bar */}
      <div className="flex items-center justify-center p-2 text-white bg-[#C4A7E7]">
        <FaTruck className="mr-2" />
        <span className="font-medium">Envío gratuito para artículos con un valor total de hasta $ 180</span>
      </div>
    </header>
  );
};

export default Header;