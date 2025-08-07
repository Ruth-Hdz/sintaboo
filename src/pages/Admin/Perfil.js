import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import logoDefault from "../../assets/logo.png"; // Imagen por defecto
import { FiEdit, FiSave, FiCamera } from "react-icons/fi";

const PerfilTienda = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleSidebar = () => setIsCollapsed((prev) => !prev);

  const [editMode, setEditMode] = useState(false);
  const [perfil, setPerfil] = useState({
    logo: "",
    descripcion: "",
    telefono: "",
    correo: "",
    direccion: "",
    horario_atencion: "",
    facebook: "",
    instagram: "",
    twitter: "",
    logoFile: null,
  });

  // Obtener datos del perfil al cargar
  useEffect(() => {
    const fetchPerfil = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/perfil-tienda");
        const data = await response.json();

        setPerfil((prev) => ({
          ...prev,
          logo: data.logo || "",
          descripcion: data.descripcion || "",
          telefono: data.telefono || "",
          correo: data.correo || "",
          direccion: data.direccion || "",
          horario_atencion: data.horario_atencion || "",
          facebook: data.facebook || "",
          instagram: data.instagram || "",
          twitter: data.twitter || "",
        }));
      } catch (error) {
        console.error("Error al cargar el perfil de la tienda:", error);
      }
    };

    fetchPerfil();
  }, []);

  // Manejar inputs de texto
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPerfil((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Manejar cambio de imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPerfil((prev) => ({
        ...prev,
        logoFile: file,
        logo: URL.createObjectURL(file),
      }));
    }
  };

  // Guardar cambios
  const toggleEditMode = async () => {
    if (editMode) {
      const formData = new FormData();
      formData.append("descripcion", perfil.descripcion);
      formData.append("telefono", perfil.telefono);
      formData.append("correo", perfil.correo);
      formData.append("direccion", perfil.direccion);
      formData.append("horario_atencion", perfil.horario_atencion);
      formData.append("facebook", perfil.facebook);
      formData.append("instagram", perfil.instagram);
      formData.append("twitter", perfil.twitter);
      if (perfil.logoFile) {
        formData.append("logo", perfil.logoFile);
      }

      try {
        const response = await fetch("http://localhost:8000/api/perfil-tienda", {
          method: "PUT",
          body: formData,
        });

        if (!response.ok) throw new Error("Error al guardar el perfil");

        const updated = await response.json();
        console.log("Guardado:", updated);

        const refreshed = await fetch("http://localhost:8000/api/perfil-tienda");
        const data = await refreshed.json();
        setPerfil((prev) => ({
          ...prev,
          ...data,
          logoFile: null,
        }));
      } catch (err) {
        console.error("Error al guardar el perfil:", err);
      }
    }

    setEditMode((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />

      <main
        className={`flex-1 p-6 text-white max-w-4xl mx-auto transition-all duration-300 ${
          isCollapsed ? "ml-20" : "ml-64"
        }`}
      >
        <section className="bg-[#2e2450] rounded p-6 shadow-md">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Perfil de la Tienda</h2>
            <button
              onClick={toggleEditMode}
              className="flex items-center gap-2 bg-purple-900 px-4 py-2 rounded hover:opacity-90 transition"
              title={editMode ? "Guardar cambios" : "Editar perfil"}
            >
              {editMode ? <FiSave size={18} /> : <FiEdit size={18} />}
              <span>{editMode ? "Guardar" : "Editar"}</span>
            </button>
          </div>

          <div className="flex justify-center mb-6 relative">
            <img
              src={
                perfil.logo
                  ? perfil.logo.startsWith("/uploads")
                    ? `http://localhost:8000${perfil.logo}`
                    : perfil.logo
                  : logoDefault
              }
              alt="Logo de tienda"
              className="w-28 h-28 object-cover rounded-full border-4 border-white shadow-lg"
            />
            {editMode && (
              <label className="absolute bottom-0 right-[calc(50%-14px)] bg-purple-800 hover:bg-purple-700 p-2 rounded-full cursor-pointer">
                <FiCamera size={16} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {editMode ? (
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                name="descripcion"
                value={perfil.descripcion}
                onChange={handleChange}
                placeholder="Descripción"
                className="w-full p-2 rounded bg-white text-black"
              />
              <input
                type="text"
                name="telefono"
                value={perfil.telefono}
                onChange={handleChange}
                placeholder="Teléfono"
                className="w-full p-2 rounded bg-white text-black"
              />
              <input
                type="email"
                name="correo"
                value={perfil.correo}
                onChange={handleChange}
                placeholder="Correo"
                className="w-full p-2 rounded bg-white text-black"
              />
              <input
                type="text"
                name="direccion"
                value={perfil.direccion}
                onChange={handleChange}
                placeholder="Dirección"
                className="w-full p-2 rounded bg-white text-black"
              />
              <input
                type="text"
                name="horario_atencion"
                value={perfil.horario_atencion}
                onChange={handleChange}
                placeholder="Horario de atención"
                className="w-full p-2 rounded bg-white text-black"
              />
              <input
                type="text"
                name="facebook"
                value={perfil.facebook}
                onChange={handleChange}
                placeholder="Facebook"
                className="w-full p-2 rounded bg-white text-black"
              />
              <input
                type="text"
                name="instagram"
                value={perfil.instagram}
                onChange={handleChange}
                placeholder="Instagram"
                className="w-full p-2 rounded bg-white text-black"
              />
              <input
                type="text"
                name="twitter"
                value={perfil.twitter}
                onChange={handleChange}
                placeholder="Twitter"
                className="w-full p-2 rounded bg-white text-black"
              />
            </form>
          ) : (
            <div className="space-y-5">
              <p><strong>Descripción:</strong> {perfil.descripcion}</p>
              <p><strong>Teléfono:</strong> {perfil.telefono}</p>
              <p><strong>Correo:</strong> {perfil.correo}</p>
              <p><strong>Dirección:</strong> {perfil.direccion}</p>
              <p><strong>Horario:</strong> {perfil.horario_atencion}</p>
              <p><strong>Facebook:</strong> {perfil.facebook}</p>
              <p><strong>Instagram:</strong> {perfil.instagram}</p>
              <p><strong>Twitter:</strong> {perfil.twitter}</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default PerfilTienda;
