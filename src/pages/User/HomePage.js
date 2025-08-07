import Banner from './Banner';
import Categorias from './Categorias';
import Header from './Header';
import NuevasLlegadas from './Nuevas Llegadas';
import Recomendaciones from './Recomendaciones';
import Footer from './Footer';

function HomePage() {
  return (
    <div
      style={{
        width: '100vw',   // ancho total de viewport
        overflowX: 'hidden', // oculta cualquier overflow horizontal
        boxSizing: 'border-box' // para evitar cálculos de tamaño erróneos
      }}
    >
      <Header />
      <Banner />
      <Categorias />
      <Recomendaciones />
      <NuevasLlegadas />
      <Footer />
    </div>
  );
}

export default HomePage;