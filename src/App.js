import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import { CartProvider } from './context/CartContext'; // ajusta la ruta
import HomePage from './pages/User/HomePage';
import Login from './pages/Admin/loginAdmin';
import Inicio from './pages/Admin/Inicio';
import Inventario from './pages/Admin/Inventario';
import Preguntas from './pages/Admin/Preguntas';
import Chats from './pages/Admin/Chats';
import Perfil from './pages/Admin/Perfil';
import CrearCategorias from './pages/Admin/administrar-categorias';
import CategoriaSeleccionada from './pages/User/CategoriaSeleccionada';
import PerfilUsuario from './pages/Admin/PerfilUsuario';
import Configuracion from './pages/Admin/Configuracion';
import Recomendaciones from './pages/User/Recomendaciones';
import LoginUser from './pages/User/LoginUser';
import UserRegister from './pages/User/UserRegister';
import Categorias from './pages/User/Categorias';
import TodCategrias from './pages/User/TodCategorias';
import ListaDeProductos from './pages/User/ListaDeProductos';
import TodosLosProductos from './pages/User/TodosLosProductos';
import Carrito from './pages/User/Carrito';
import Consejos from './pages/User/Consejos'; 
import ResultadosBusqueda from './pages/User/ResultadosBusqueda';

function App() {
  return (
    <NotificationProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Rutas públicas (solo para no autenticados) */}
            <Route path="/loginUser" element={<LoginUser />} />
            <Route path="/registerUser" element={<UserRegister />} />
            <Route path="/loginAdmin" element={<Login />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/consejos" element={<Consejos />} />
            <Route path="/resultados" element={<ResultadosBusqueda />} />

            {/* Rutas protegidas para USUARIOS normales */}
            <Route path="/HomePage" element={<HomePage />} />
            <Route path="/perfilusuario" element={<PerfilUsuario />} />
            <Route path="/Recomendaciones" element={<Recomendaciones />} />
            <Route path="/categoria-seleccionada/:id" element={<CategoriaSeleccionada />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/todcategorias" element={<TodCategrias />} />
            <Route path="/lista-productos/:id" element={<ListaDeProductos />} />
            <Route path="/productos" element={<TodosLosProductos />} />
            <Route path="/carrito" element={<Carrito />} />
            {/* Rutas protegidas para ADMINS */}
            <Route path="/Inicio" element={<Inicio />} />
            <Route path="/Inventario" element={<Inventario />} />
            <Route path="/Preguntas" element={<Preguntas />} />
            <Route path="/Chats" element={<Chats />} />
            <Route path="/PerfildeTienda" element={<Perfil />} />
            <Route path="/administrar-categorias" element={<CrearCategorias />} />
            <Route path="/configuracion" element={<Configuracion />} />
          </Routes>
        </Router>
      </CartProvider>
    </NotificationProvider>
  );
}

export default App;