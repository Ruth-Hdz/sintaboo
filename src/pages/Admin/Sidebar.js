import { Link } from 'react-router-dom';
import { 
  FaHome, FaBoxOpen, FaComments, FaUserEdit, FaCog, FaUserCircle, FaSignOutAlt
} from 'react-icons/fa';
import { 
TbLayoutSidebarLeftExpandFilled,  TbLayoutSidebarLeftCollapseFilled 
} from "react-icons/tb";
import logo from '../../assets/logo.png';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-[#230341] text-white flex flex-col px-4 py-6 transition-all duration-300
        ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      {/* Botón para contraer/expandir */}
      <button
        onClick={toggleSidebar}
        className="mb-6 self-end text-white text-xl hover:text-[#FF7E5D] focus:outline-none"
        aria-label="Toggle sidebar"
      >
        {isCollapsed ? (
          <TbLayoutSidebarLeftExpandFilled className="transform hover:scale-110 transition-transform" />
        ) : (
          <TbLayoutSidebarLeftCollapseFilled 
 className="transform hover:scale-110 transition-transform" />
        )}
      </button>

      {/* Logo */}
      {!isCollapsed && (
        <div className="flex items-center space-x-2 mb-10">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-full" />
          <h1 className="text-2xl font-bold">
            <span className="text-[#FF7E5D]">Sin</span>
            <span className="text-white">Taboo</span>
          </h1>
        </div>
      )}

      {/* Área de usuario */}
      <Link to="/perfilusuario" className="mb-8 flex items-center space-x-3 hover:opacity-90 transition">
        <label htmlFor="profilePic" className="cursor-pointer relative">
          <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
            <FaUserCircle className="text-2xl text-[#230341]" />
          </div>
          <input id="profilePic" type="file" className="hidden" />
        </label>
        {!isCollapsed && (
          <div>
            <p className="text-sm">Usuario</p>
            <p className="text-xs text-gray-300">Admin 1</p>
          </div>
        )}
      </Link>

      {/* Navegación */}
      <nav className="flex flex-col space-y-4 text-sm flex-grow">
        <Link to="/inicio" className="flex items-center space-x-3 hover:text-[#FF7E5D]">
          <FaHome />
          {!isCollapsed && <span>Inicio</span>}
        </Link>
        <Link to="/inventario" className="flex items-center space-x-3 hover:text-[#FF7E5D]">
          <FaBoxOpen />
          {!isCollapsed && <span>Inventario</span>}
        </Link>
        <Link to="/chats" className="flex items-center space-x-3 hover:text-[#FF7E5D]">
          <FaComments />
          {!isCollapsed && <span>Chats</span>}
        </Link>
        <Link to="/PerfildeTienda" className="flex items-center space-x-3 hover:text-[#FF7E5D]">
          <FaUserEdit />
          {!isCollapsed && <span>Editar perfil de tienda</span>}
        </Link>
        <Link to="/configuracion" className="flex items-center space-x-3 hover:text-[#FF7E5D]">
          <FaCog />
          {!isCollapsed && <span>Configuración</span>}
        </Link>
      </nav>

      {/* Cerrar sesión - al final */}
      <div className="mt-auto pt-4 border-t border-gray-700">
        <Link 
          to="/logout" 
          className="flex items-center space-x-3 hover:text-[#FF7E5D] transition-colors"
        >
          <FaSignOutAlt />
          {!isCollapsed && <span>Cerrar sesión</span>}
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;