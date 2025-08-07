import React, { useEffect } from 'react';

const PrivacyTermsModal = ({ onClose }) => {
  // Bloquea scroll del body cuando se abre el modal
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 animate-fadeIn">
      {/* Contenedor */}
      <div className="bg-white text-gray-800 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col relative shadow-xl animate-scaleIn overflow-hidden">
        
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-purple-700 text-2xl"
          aria-label="Cerrar"
        >
          &times;
        </button>

        {/* Título */}
        <h2 className="text-3xl font-extrabold p-6 pb-3 border-b border-purple-200 text-center">
          Aviso de <span className="text-purple-600">Privacidad</span> y Términos
        </h2>

        {/* Contenido scrollable */}
        <div className="px-6 py-4 space-y-6 overflow-y-auto flex-1 text-sm leading-relaxed">
          
          {/* Aviso de privacidad */}
          <section className="space-y-3">
            <h3 className="font-semibold text-lg text-purple-700">Aviso de Privacidad</h3>
            <p>
              En <strong>SinTaboo S.A. de C.V.</strong> protegemos tu intimidad y datos personales. 
              Recabamos únicamente la información necesaria para procesar compras, 
              realizar envíos discretos, personalizar tu experiencia y brindarte soporte.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Datos:</strong> nombre, correo, dirección, teléfono, historial de pedidos, preferencias, datos de pago.</li>
              <li><strong>Finalidad:</strong> pedidos, entregas, servicio, mejoras, comunicaciones autorizadas.</li>
              <li><strong>Transferencias:</strong> solo a paqueterías y procesadores de pago para completar el servicio.</li>
            </ul>
            <p>
              Derechos ARCO: solicita acceso, rectificación, cancelación u oposición en <strong>privacidad@sintaboo.com</strong>.
            </p>
          </section>

          {/* Términos */}
          <section className="space-y-3">
            <h3 className="font-semibold text-lg text-purple-700">Términos y Condiciones (resumen)</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Edad mínima:</strong> 18 años (o autorización legal).</li>
              <li><strong>Ámbito:</strong> México.</li>
              <li><strong>Precios:</strong> en MXN con IVA, envío adicional salvo promos.</li>
              <li><strong>Devoluciones:</strong> por defecto o error de envío.</li>
              <li><strong>Responsabilidad:</strong> no cubrimos datos de envío erróneos.</li>
              <li><strong>Propiedad intelectual:</strong> contenido protegido, sin reproducción no autorizada.</li>
            </ul>
          </section>

          {/* Extra */}
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 space-y-3">
            <p><strong>Envíos discretos:</strong> embalaje neutro sin referencia al contenido.</p>
            <p><strong>Pagos:</strong> tarjetas, transferencias, métodos locales; reembolsos en mismo medio.</p>
            <p><strong>Seguridad:</strong> cifrado en tránsito y controles de acceso; notificación en caso de incidente.</p>
            <p className="text-xs italic">Última actualización: 7 agosto 2025. Versión vigente disponible en la app.</p>
          </div>
        </div>

        {/* Botón cerrar */}
        <div className="p-6 border-t border-purple-200 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full border border-purple-300 text-purple-700 hover:bg-purple-100 transition"
          >
            Cerrar
          </button>
        </div>
      </div>

      {/* Animaciones */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default PrivacyTermsModal;
