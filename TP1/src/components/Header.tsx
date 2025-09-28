import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Header() {
  const [abrir, setAbrir] = useState(false);

  return (
    <header className="bg-emerald-50 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* LOGO */}
        <div className="w-20 h-20 text-2xl font-bold text-blue-600">
          <FlotarImagen src={"./public/logo.png"} />
        </div>

        {/* MENU ESCRITO (solo PC) */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-600">Inicio</a>
          <a href="#funciones" className="hover:text-blue-600">Servicios</a>
          <a href="#precios" className="hover:text-blue-600">Planes y Precios</a>
          <a href="#" className="hover:text-blue-600">Contacto</a>
        </nav>

        {/* ICONO SÁNDWICH (solo móvil) */}
        <button
          className="md:hidden text-3xl text-gray-700 focus:outline-none"
          onClick={() => setAbrir(!abrir)}
        >
          {abrir ? <i className="bi bi-x"></i> : <i className="bi bi-list"></i>}
        </button>
      </div>

      {/* MENU DESPLEGABLE (solo móvil) */}
      {abrir && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="flex flex-col space-y-2 px-4 py-3 text-gray-700 font-medium">
            <a href="#" onClick={() => setAbrir(!abrir)} className="hover:text-blue-600">Inicio</a>
            <a href="#funciones"onClick={() => setAbrir(!abrir)} className="hover:text-blue-600">Servicios</a>
            <a href="#precios" onClick={() => setAbrir(!abrir)}className="hover:text-blue-600">Planes y Precios</a>
            <a href="#" onClick={() => setAbrir(!abrir)}className="hover:text-blue-600">Contacto</a>
          </nav>
        </div>
      )}
    </header>
  );



  function FlotarImagen({ src }: { src: string }) {
        // Parallax suave al hacer scroll
        const { scrollYProgress } = useScroll();
        const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
        return (<motion.div 
          className="relative" 
          style={{ y }} 
          initial={{ opacity: 0, scale: 0.96 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} > 
          {/* Imagen flotante con loop */} 
          <motion.img src={src} alt="Demo del sistema de cobranzas" 
          className="w-full h-full object-cover" 
          animate={{ y: [0, -20, 0], rotate: [0, 6.5, 0] }} 
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }} 
          /> {/* Brillos */} 
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[120%] h-48 bg-gradient-to-t from-blue-600/20 to-transparent blur-2xl" /> 
          </motion.div> );
}
}