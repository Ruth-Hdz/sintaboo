import React, { useState, useEffect } from 'react';
import iconList from "../../utils/iconList";
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useNotification } from "../../context/NotificationContext";
import Sidebar from "./Sidebar";

const AdministrarCategorias = () => {
  // Estado para controlar sidebar colapsado
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleSidebar = () => setIsCollapsed(prev => !prev);

  // Estados para el formulario
  const [nombre, setNombre] = useState('');
  const [iconoSeleccionado, setIconoSeleccionado] = useState('');
  const [mostrarSelector, setMostrarSelector] = useState(false);

  // Estados para las categorías
  const [categorias, setCategorias] = useState([]);
  const [categoriaEditando, setCategoriaEditando] = useState(null);
  const [loading, setLoading] = useState(true);

  // Usar el contexto de notificaciones
  const { showNotification } = useNotification();

  // Cargar categorías al montar el componente
  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8000/api/categorias');
      if (!response.ok) throw new Error('Error al cargar categorías');

      const data = await response.json();
      setCategorias(data);
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      showNotification('Error al cargar categorías', 'error');
      setLoading(false);
    }
  };

  // Manejar el envío del formulario (crear o actualizar)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre || !iconoSeleccionado) {
      showNotification('Por favor, completa todos los campos', 'error');
      return;
    }

    try {
      const url = categoriaEditando
        ? `http://localhost:8000/api/categorias/${categoriaEditando.id}`
        : 'http://localhost:8000/api/categorias';

      const method = categoriaEditando ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, icono: iconoSeleccionado }),
      });

      const data = await response.json();

      if (response.ok) {
        showNotification(
          categoriaEditando
            ? 'Categoría actualizada correctamente'
            : 'Categoría creada correctamente',
          'success'
        );

        // Limpiar formulario y recargar categorías
        setNombre('');
        setIconoSeleccionado('');
        setCategoriaEditando(null);
        cargarCategorias();
      } else {
        throw new Error(data.message || 'Error en la respuesta del servidor');
      }
    } catch (err) {
      console.error('Error:', err);
      showNotification(
        err.message || (categoriaEditando
          ? 'Error al actualizar categoría'
          : 'Error al crear categoría'),
        'error'
      );
    }
  };

  // Editar una categoría
  const handleEditar = (categoria) => {
    setCategoriaEditando(categoria);
    setNombre(categoria.nombre);
    setIconoSeleccionado(categoria.icono);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Eliminar una categoría
  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/api/categorias/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        showNotification('Categoría eliminada correctamente', 'success');
        cargarCategorias();
      } else {
        throw new Error(data.message || 'Error al eliminar categoría');
      }
    } catch (err) {
      console.error('Error:', err);
      showNotification(err.message || 'Error al eliminar categoría', 'error');
    }
  };

  // Cancelar edición
  const cancelarEdicion = () => {
    setCategoriaEditando(null);
    setNombre('');
    setIconoSeleccionado('');
  };

  // Seleccionar icono
  const seleccionarIcono = (iconId) => {
    setIconoSeleccionado(iconId);
    setMostrarSelector(false);
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar con control de colapso */}
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />

      {/* Contenido principal con margen izquierdo dinámico */}
      <main
        className={`flex-1 transition-all duration-300 p-4 max-w-full ${
          isCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <h1 className="text-2xl font-bold mb-6 text-purple-900">Administrar Categorías</h1>

        {/* Formulario */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {categoriaEditando ? 'Editar Categoría' : 'Crear Nueva Categoría'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block mb-1 font-medium text-gray-700">
                Nombre de la categoría
              </label>
              <input
                id="nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Ejemplo: Juguetes"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Icono</label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMostrarSelector(!mostrarSelector)}
                  className="w-full flex items-center justify-between border border-gray-300 rounded px-3 py-2 bg-white"
                >
                  {iconoSeleccionado ? (
                    <div className="flex items-center">
                      {iconList.find(icon => icon.id === iconoSeleccionado)?.icon}
                      <span className="ml-2">
                        {iconList.find(icon => icon.id === iconoSeleccionado)?.name}
                      </span>
                    </div>
                  ) : (
                    <span className="text-gray-400">Selecciona un icono</span>
                  )}
                  <svg
                    className={`w-5 h-5 ml-2 transition-transform ${mostrarSelector ? 'transform rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {mostrarSelector && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg max-h-60 overflow-y-auto">
                    <div className="grid grid-cols-4 gap-2 p-2">
                      {iconList.map((icon, index) => (
                        <button
                          key={`${icon.id}-${index}`}
                          onClick={() => seleccionarIcono(icon.id)}
                          className={`p-2 rounded flex flex-col items-center justify-center ${
                            iconoSeleccionado === icon.id ? 'bg-purple-100 text-purple-800' : 'hover:bg-gray-100'
                          }`}
                          title={icon.name}
                        >
                          <div className="text-xl mb-1">{icon.icon}</div>
                          <span className="text-xs">{icon.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                className="flex-1 bg-purple-900 text-white py-2 rounded hover:bg-purple-800 transition flex items-center justify-center"
              >
                {categoriaEditando ? 'Actualizar Categoría' : 'Crear Categoría'}
              </button>

              {categoriaEditando && (
                <button
                  type="button"
                  onClick={cancelarEdicion}
                  className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition flex items-center justify-center"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Lista de categorías */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Lista de Categorías</h2>
            <span className="text-gray-500">
              Total: {loading ? 'Cargando...' : categorias.length}
            </span>
          </div>

          {loading ? (
            <div className="text-center py-8">Cargando categorías...</div>
          ) : categorias.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No hay categorías registradas</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Icono</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {categorias.map((categoria) => (
                    <tr key={categoria.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{categoria.nombre}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-lg mr-2">
                            {iconList.find(icon => icon.id === categoria.icono)?.icon || categoria.icono}
                          </span>
                          <span className="text-sm text-gray-500">
                            {iconList.find(icon => icon.id === categoria.icono)?.name || categoria.icono}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleEditar(categoria)}
                          className="text-indigo-600 hover:text-indigo-900 mr-4"
                          title="Editar"
                        >
                          <FaEdit className="inline" />
                        </button>
                        <button
                          onClick={() => handleEliminar(categoria.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Eliminar"
                        >
                          <FaTrash className="inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdministrarCategorias;
