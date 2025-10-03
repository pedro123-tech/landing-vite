import barakaldoImage from 'figma:asset/11eb39440185d7e1fb0ceee0e7a01db0afc702cc.png';
import espanaImage from 'figma:asset/98387606fee9d79f6920200780eb7c68d9839695.png';
import sundayLeagueImage from 'figma:asset/e7b38125b93426674ba5fc5f814c9803241175ed.png';

export default function CasosDeExito() {
  return (
    <main className="px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 pt-20 sm:pt-24 lg:pt-28 max-w-7xl mx-auto">
        <h1 className="text-white mb-8 sm:mb-12 lg:mb-16 text-center">Casos de éxito</h1>
        
        {/* First Section - Barakaldo */}
        <section className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12 xl:gap-16 mb-12 sm:mb-16 lg:mb-20">
          <div className="flex-shrink-0 w-full lg:w-auto">
            <img 
              src={barakaldoImage} 
              alt="Camisetas Barakaldo"
              className="w-full lg:w-96 xl:w-[28rem] h-56 sm:h-64 lg:h-72 xl:h-80 object-cover rounded-2xl"
            />
          </div>
          <div className="text-white">
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl mb-3 sm:mb-4 lg:mb-6">
              Camisetas local y visitante del Barakaldo 25/26 equipo de 3ra división española.
            </h2>
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl leading-6 sm:leading-7 lg:leading-8">
              El baraka equipo de mis amores saca a concurso todos los años el diseño de sus equipaciones para esa temporada. Mi diseño hecho con el corazón salió ganador en la votación de socios.
            </p>
          </div>
        </section>

        {/* Second Section - España */}
        <section className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12 xl:gap-16 mb-12 sm:mb-16 lg:mb-20">
          <div className="flex-shrink-0 w-full lg:w-auto">
            <img 
              src={espanaImage} 
              alt="Equipación España"
              className="w-full lg:w-96 xl:w-[28rem] h-56 sm:h-64 lg:h-72 xl:h-80 object-cover rounded-2xl"
            />
          </div>
          <div className="text-white">
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl mb-3 sm:mb-4 lg:mb-6">
              Equipación fanmade de la selección española si existiese el imperio español.
            </h2>
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl leading-6 sm:leading-7 lg:leading-8">
              Este diseño que subí a TikTok se hizo viral y algún fabricante asiático vio la oportunidad de comercializarlo. Aunque me duela que me lo copiase no le culpo :)
            </p>
          </div>
        </section>

        {/* Third Section - Sunday League */}
        <section className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12 xl:gap-16">
          <div className="flex-shrink-0 w-full lg:w-auto">
            <img 
              src={sundayLeagueImage} 
              alt="Equipo Sunday League"
              className="w-full lg:w-96 xl:w-[28rem] h-56 sm:h-64 lg:h-72 xl:h-80 object-cover rounded-2xl"
            />
          </div>
          <div className="text-white">
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl mb-3 sm:mb-4 lg:mb-6">
              <strong>La equipación de mi equipo de los Sundayleague</strong>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl leading-6 sm:leading-7 lg:leading-8">
              Obviamente a mi equipo le añadí detalles que solo nosotros entendemos y logos de las empresas de algunos de nuestros padres.
            </p>
          </div>
        </section>
      </main>
  );
}