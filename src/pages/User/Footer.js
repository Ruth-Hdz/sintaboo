import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import PrivacyModal from '../User/PrivacyModal';

const Footer = () => {
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <>
      <footer className="bg-black px-4 md:px-20 py-6 flex flex-col md:flex-row justify-between items-center text-white text-xs gap-y-4">
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo SinTaboo" className="w-8 h-8 rounded-full" />
          <span className="text-base font-semibold text-white">
            <span className="text-[#FF7E5D]">Sin</span>Taboo
          </span>
        </div>

        <div className="flex space-x-6">
          <button
            onClick={() => setShowPrivacy(true)}
            className="hover:underline focus:outline-none"
          >
            Aviso de privacidad
          </button>
          <Link to="#" className="hover:underline">Contacto</Link>
        </div>

        <span className="text-[10px] text-gray-400 text-center md:text-right">
          © 2025 SinTaboo. Todos los derechos reservados.
        </span>
      </footer>

      {showPrivacy && <PrivacyModal onClose={() => setShowPrivacy(false)} />}
    </>
  );
};

export default Footer;
