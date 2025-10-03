import { useState, FormEvent } from 'react';

export default function Contacto() {
  const [motivo, setMotivo] = useState('');
  const [showError, setShowError] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    pais: '',
    email: '',
    convencimiento: ''
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const { nombre, apellido, pais, email, convencimiento } = formData;

    // Validar campos obligatorios
    if (!nombre.trim() || !apellido.trim() || !pais || !email.trim() || !motivo) {
      setShowError(true);
      return;
    }

    // Si el motivo es "diseño", validar también el campo de convencimiento
    if (motivo === 'diseño' && !convencimiento) {
      setShowError(true);
      return;
    }

    // Si todo está correcto, ocultar mensaje de error
    setShowError(false);

    const data = {
      nombre,
      apellido,
      pais,
      email,
      motivo,
      convencimiento: motivo === 'diseño' ? convencimiento : ''
    };

    console.log('Formulario enviado:', data);
    alert('Formulario enviado correctamente');
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 pt-20 sm:pt-24 lg:pt-28">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16 xl:gap-20">
        {/* Contenido izquierdo */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-white mb-8 sm:mb-12 lg:mb-16 xl:mb-20">
            ¡Comienza a diferenciarte<br />del resto!
          </h1>
          <div className="text-white space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10">
            <p className="text-lg sm:text-2xl lg:text-3xl xl:text-4xl">1. Rellena el formulario con tu correo electrónico</p>
            <p className="text-lg sm:text-2xl lg:text-3xl xl:text-4xl">2. Me pongo en contacto contigo</p>
            <p className="text-lg sm:text-2xl lg:text-3xl xl:text-4xl">3. Diseñamos tu camiseta ideal</p>
          </div>
        </div>

        {/* Formulario derecho */}
        <div className="w-full lg:w-1/2 lg:max-w-xl">
          <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 xl:p-10 shadow-2xl">
            <h2 className="mb-4 sm:mb-6 lg:mb-8 text-lg sm:text-xl lg:text-2xl">Formulario de contacto</h2>
            
            <form onSubmit={handleSubmit}>
              {/* Nombre */}
              <div className="mb-4 sm:mb-6 lg:mb-7">
                <label htmlFor="nombre" className="block mb-1.5 sm:mb-2 lg:mb-2.5 text-sm sm:text-base lg:text-lg">
                  Nombre:
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                  className="w-full px-3 py-2.5 lg:px-4 lg:py-3 border border-black/10 rounded-lg bg-input-background focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all text-sm sm:text-base lg:text-lg"
                />
              </div>

              {/* Apellido */}
              <div className="mb-4 sm:mb-6 lg:mb-7">
                <label htmlFor="apellido" className="block mb-1.5 sm:mb-2 lg:mb-2.5 text-sm sm:text-base lg:text-lg">
                  Apellido:
                </label>
                <input
                  type="text"
                  id="apellido"
                  name="apellido"
                  value={formData.apellido}
                  onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                  required
                  className="w-full px-3 py-2.5 lg:px-4 lg:py-3 border border-black/10 rounded-lg bg-input-background focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all text-sm sm:text-base lg:text-lg"
                />
              </div>

              {/* País */}
              <div className="mb-4 sm:mb-6 lg:mb-7">
                <label htmlFor="pais" className="block mb-1.5 sm:mb-2 lg:mb-2.5 text-sm sm:text-base lg:text-lg">
                  País en el que resides ahora:
                </label>
                <select
                  id="pais"
                  name="pais"
                  value={formData.pais}
                  onChange={(e) => setFormData({ ...formData, pais: e.target.value })}
                  required
                  className="w-full px-3 py-2.5 lg:px-4 lg:py-3 pr-10 border border-black/10 rounded-lg bg-input-background appearance-none cursor-pointer focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2724%27%20height=%2724%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27currentColor%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpolyline%20points=%276%209%2012%2015%2018%209%27%3E%3C/polyline%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.5rem_center] bg-[length:1.25rem] text-sm sm:text-base lg:text-lg"
                >
                  <option value="">Selecciona un país</option>
                  <option value="españa">España</option>
                  <option value="méxico">México</option>
                  <option value="argentina">Argentina</option>
                  <option value="venezuela">Venezuela</option>
                  <option value="chile">Chile</option>
                  <option value="colombia">Colombia</option>
                  <option value="perú">Perú</option>
                  <option value="uruguay">Uruguay</option>
                  <option value="paraguay">Paraguay</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              {/* Correo electrónico */}
              <div className="mb-4 sm:mb-6 lg:mb-7">
                <label htmlFor="email" className="block mb-1.5 sm:mb-2 lg:mb-2.5 text-sm sm:text-base lg:text-lg">
                  Correo electrónico:
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-3 py-2.5 lg:px-4 lg:py-3 border border-black/10 rounded-lg bg-input-background focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all text-sm sm:text-base lg:text-lg"
                />
              </div>

              {/* Motivo de contacto */}
              <div className="mb-4 sm:mb-6 lg:mb-7">
                <label htmlFor="motivo" className="block mb-1.5 sm:mb-2 lg:mb-2.5 text-sm sm:text-base lg:text-lg">
                  Motivo de contacto:
                </label>
                <select
                  id="motivo"
                  name="motivo"
                  value={motivo}
                  onChange={(e) => {
                    setMotivo(e.target.value);
                    if (e.target.value !== 'diseño') {
                      setFormData({ ...formData, convencimiento: '' });
                    }
                  }}
                  required
                  className="w-full px-3 py-2.5 lg:px-4 lg:py-3 pr-10 border border-black/10 rounded-lg bg-input-background appearance-none cursor-pointer focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2724%27%20height=%2724%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27currentColor%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpolyline%20points=%276%209%2012%2015%2018%209%27%3E%3C/polyline%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.5rem_center] bg-[length:1.25rem] text-sm sm:text-base lg:text-lg"
                >
                  <option value="">Selecciona un motivo</option>
                  <option value="diseño">Quiero un diseño personalizado</option>
                  <option value="negocio">Oferta de negocio</option>
                  <option value="duda">Duda</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              {/* Campo condicional - Solo si motivo es "diseño personalizado" */}
              {motivo === 'diseño' && (
                <div className="mb-4 sm:mb-6 lg:mb-7">
                  <label htmlFor="convencimiento" className="block mb-1.5 sm:mb-2 lg:mb-2.5 text-sm sm:text-base lg:text-lg">
                    ¿Cómo de convencido estás de la compra?
                  </label>
                  <select
                    id="convencimiento"
                    name="convencimiento"
                    value={formData.convencimiento}
                    onChange={(e) => setFormData({ ...formData, convencimiento: e.target.value })}
                    required={motivo === 'diseño'}
                    className="w-full px-3 py-2.5 lg:px-4 lg:py-3 pr-10 border border-black/10 rounded-lg bg-input-background appearance-none cursor-pointer focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/10 transition-all bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2724%27%20height=%2724%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27currentColor%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpolyline%20points=%276%209%2012%2015%2018%209%27%3E%3C/polyline%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.5rem_center] bg-[length:1.25rem] text-sm sm:text-base lg:text-lg"
                  >
                    <option value="">Selecciona tu nivel de convencimiento</option>
                    <option value="10">10% estoy tanteando</option>
                    <option value="30">30% no estoy seguro</option>
                    <option value="50">50% "fifty fifty"</option>
                    <option value="75">75% lo más probable es que lo haga</option>
                    <option value="100">100% estoy seguro de que sí</option>
                  </select>
                </div>
              )}

              {/* Mensaje de error */}
              {showError && (
                <div className="text-red-600 bg-red-50 px-3 py-2.5 lg:px-4 lg:py-3 rounded-lg mb-4 sm:mb-6 lg:mb-7 text-sm sm:text-base lg:text-lg">
                  Rellena todos los campos
                </div>
              )}

              {/* Botón de enviar */}
              <button
                type="submit"
                className="w-full px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-3.5 bg-gradient-to-r from-red-500 to-orange-300 text-white rounded-lg transition-opacity hover:opacity-90 active:opacity-80 text-sm sm:text-base lg:text-lg"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
