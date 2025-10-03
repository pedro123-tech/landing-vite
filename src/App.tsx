import { useState } from 'react';
import jerseyImage from 'figma:asset/76ee1612a58fa87fa2af8dd840d0393921a9c6c5.png';
import CasosDeExito from './components/CasosDeExito';
import Disenos from './components/Disenos';
import Contacto from './components/Contacto';
import Header from './components/Header';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-500 to-orange-300">
      {/* Fixed Header */}
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      
      {/* Page Content */}
      {currentPage === 'casos' ? (
        <CasosDeExito />
      ) : currentPage === 'disenos' ? (
        <Disenos />
      ) : currentPage === 'contacto' ? (
        <Contacto />
      ) : (
        <main className="px-4 sm:px-6 lg:px-8 xl:px-16 py-8 sm:py-12 lg:py-16 xl:py-20 pt-20 sm:pt-24 lg:pt-28 xl:pt-32">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-20 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8 sm:space-y-10 lg:space-y-12 xl:space-y-14">
              {/* Hero Title */}
              <div>
                <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight mb-3 sm:mb-4 lg:mb-5">
                  Adquiere un <span className="underline decoration-2 underline-offset-4">diseño</span>
                </h1>
                <h2 className="text-white text-xl sm:text-2xl lg:text-3xl xl:text-4xl leading-tight">
                  personalizado para tu equipo
                </h2>
              </div>

              {/* Bullet Points */}
              <div className="space-y-4 sm:space-y-5 lg:space-y-6">
                <div className="flex items-start text-white text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed">
                  <span className="text-white mr-3 sm:mr-4 flex-shrink-0 text-lg sm:text-xl lg:text-2xl">•</span>
                  <p>
                    Pásame el escudo y patrocinadores y dime los colores 
                    que quieras usar y del diseño me encargo yo.
                  </p>
                </div>
                <div className="flex items-start text-white text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed">
                  <span className="text-white mr-3 sm:mr-4 flex-shrink-0 text-lg sm:text-xl lg:text-2xl">•</span>
                  <p>
                    O si tu ya tienes pensado uno sigo tus instrucciones 
                    para crear la camiseta que tienes en mente.
                  </p>
                </div>
              </div>

              {/* Pricing and CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 lg:gap-8 pt-2 sm:pt-4">
                <div className="text-white">
                  <p className="text-base sm:text-lg lg:text-xl xl:text-2xl leading-snug">Por 19,99€ 3 diseños</p>
                  <p className="text-base sm:text-lg lg:text-xl xl:text-2xl leading-snug">diferentes entre sí</p>
                </div>
                <button 
                  onClick={() => handleNavigate('contacto')}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 sm:px-6 lg:px-7 xl:px-8 py-2.5 sm:py-3 lg:py-3.5 rounded-lg transition-colors text-sm sm:text-base lg:text-lg w-full sm:w-auto"
                >
                  Quiero un diseño personalizado
                </button>
              </div>
            </div>

            {/* Right Column - Jersey Image */}
            <div className="flex justify-center lg:justify-end mt-6 lg:mt-0">
              <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl">
                <img 
                  src={jerseyImage} 
                  alt="Diseños de camisetas personalizadas" 
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
        </main>
      )}
    </div>
  );
}