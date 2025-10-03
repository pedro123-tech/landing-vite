import imperioEspanolImage from 'figma:asset/8d1240053948ec35988085ce4d64a46b96f9e7f8.png';
import riverPlateImage from 'figma:asset/ffe29d518676bd7f22e59f68bd07cf1a08f4bf44.png';
import realMurciaImage from 'figma:asset/d61a6022b045c1e18c321833b485d92c39f8d1d1.png';
import sevillaImage from 'figma:asset/443c62e9702d0bdc7dafd2dff01d07ede6d08184.png';
import realSociedadImage from 'figma:asset/cc885ac46f656fd6b461a587323e80fa5b9bc171.png';
import atleticoMadridImage from 'figma:asset/b52d2f84b53e5e5024802116fa05e37b7ba38c11.png';
import almeriaImage from 'figma:asset/f5fc96f24a91485dc2f32dcc5d74c90313afc0bd.png';
import villarrealImage from 'figma:asset/3c95e607990696568414e3076926039623ff5a68.png';
import dukiArgentinaImage from 'figma:asset/d4111503a0c970077b6225d2ce608e840a94f493.png';
import racingSantanderImage from 'figma:asset/9a8b7ff5e88e15066178ba4fb59bd62480575322.png';
import psgAdidasImage from 'figma:asset/7387f54826c240e07d4ee9f7602efeadbc2d405e.png';
import seleccionMexicanaImage from 'figma:asset/900d60c46c36a7690fed35c3ead51884f137b74f.png';
import realOviedoImage from 'figma:asset/3f3725e6b4c3b213daeaeeb44c8f764b08834e71.png';
import seleccionPanamenaImage from 'figma:asset/987b8dc7a30b2cfdd6eb09642232b553f8bb7219.png';
import milanKakaImage from 'figma:asset/1112f36df284c3a54f0136d9400aaf9c69dca2a0.png';
import benficaImage from 'figma:asset/0e7a182528337dab0285d3267050fea36d5f5c4b.png';
import gironaImage from 'figma:asset/999e9c0ef423ca084ac73450379072fea3b7e4c0.png';
import barcaImage from 'figma:asset/8b292dfa4b29e45da8db66a5d5050c5172447709.png';
import cadizImage from 'figma:asset/facee207bb48ecf42476beab3e3cf8ebfa906fd8.png';
import mallorcaImage from 'figma:asset/273482eed8f5c45f5bfa742e4f39fc2ffc0bf5bb.png';
import leganesImage from 'figma:asset/77af488ffb53ccfa5ac7d045640a7fd2c55ca7ba.png';
import japonDbzImage from 'figma:asset/ca59e702e003e245cdd6aa9494e11c018a3ab31f.png';
import barcaSenyeraImage from 'figma:asset/54ad5091b708519421a2f7910be754e4d5110127.png';
import leonesMontepinarImage from 'figma:asset/9016313dcfe24f20b5ec6d18c8eaa38b8df05470.png';
import realMadridNatosWaorImage from 'figma:asset/5edbb3c62f05223cb0d1419266406679fc473120.png';
import dortmundImage from 'figma:asset/7feda38086c65538bb8f74cf194b07ee9f7b6288.png';
import bayernMunichImage from 'figma:asset/a907eca7ae16e60a99abf647156e95777699c6bb.png';
import realMadridRetroImage from 'figma:asset/acf9f9c838c5d8c80bfd650d1b8d248155a488ba.png';

export default function Disenos() {
  const designs = [
    { title: "Imperio español", image: imperioEspanolImage },
    { title: "River plate", image: riverPlateImage },
    { title: "Real Murcia", image: realMurciaImage },
    { title: "Sevilla", image: sevillaImage },
    { title: "Real Sociedad", image: realSociedadImage },
    { title: "Atlético de Madrid", image: atleticoMadridImage },
    { title: "Almería", image: almeriaImage },
    { title: "Villarreal", image: villarrealImage },
    { title: "Duki x Argentina", image: dukiArgentinaImage },
    { title: "Racing de Santander", image: racingSantanderImage },
    { title: "PSG x Adidas", image: psgAdidasImage },
    { title: "Selección Mexicana", image: seleccionMexicanaImage },
    { title: "Real Oviedo", image: realOviedoImage },
    { title: "Selección Panameña", image: seleccionPanamenaImage },
    { title: "Milan x Kaká", image: milanKakaImage },
    { title: "Benfica", image: benficaImage },
    { title: "Girona", image: gironaImage },
    { title: "Barça", image: barcaImage },
    { title: "Cádiz", image: cadizImage },
    { title: "Mallorca", image: mallorcaImage },
    { title: "Leganés", image: leganesImage },
    { title: "Japón x DBZ", image: japonDbzImage },
    { title: "Barça Senyera", image: barcaSenyeraImage },
    { title: "Leones de Montepinar", image: leonesMontepinarImage },
    { title: "Real Madrid x Natos y Waor", image: realMadridNatosWaorImage },
    { title: "Dortmund", image: dortmundImage },
    { title: "Bayern de Múnich", image: bayernMunichImage },
    { title: "Real Madrid Retro", image: realMadridRetroImage }
  ];

  return (
    <main className="px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 pt-20 sm:pt-24 lg:pt-28">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white mb-8 sm:mb-12 lg:mb-16 text-center">Diseños</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {designs.map((design, index) => (
            <div key={index} className="mb-2 sm:mb-4">
              <h3 className="text-white mb-2 sm:mb-3 text-sm sm:text-base lg:text-lg">{design.title}</h3>
              <div className="bg-black/20 rounded-xl p-2 sm:p-3 lg:p-4">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img 
                    src={design.image}
                    alt={design.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-150"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
