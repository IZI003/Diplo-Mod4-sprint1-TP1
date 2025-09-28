import { motion, useScroll, useTransform } from "framer-motion";
import Badges from "../components/Badges";
const features = [
        {
            icon: "Zap",
            title: "Recordatorios inteligentes",
            desc: "Flujos por WhatsApp/SMS/Email con reintentos y ventanas horarias.",
        },
        {
            icon: "Shield",
            title: "Pago en 1 clic",
            desc: "Enlaces dinámicos por deudor/factura (PSE, tarjeta; según tu pasarela).",
        },
        {
            icon: "Check",
            title: "Scoring y priorización",
            desc: "Atiende primero lo recuperable por monto, antigüedad e historial.",
        },
    ];

type PriceCardProps = {
  title: string;
  price: string | number;
  tag?: string;
  items: string[];
  cta: string;
  featured?: boolean;
  href?: string;
};
const steps = [
    { k: 1, t: "Conecta tu cartera", d: "Importa CSV o integra tu ERP/API." },
    { k: 2, t: "Configura flujos", d: "Plantillas, horarios y tramos de mora." },
    { k: 3, t: "Activa pagos", d: "Enlaces por deudor/factura en 1 clic." },
    { k: 4, t: "Mide y optimiza", d: "KPI, cohortes y experimentos semanales." },
];

export default function CobranzasLanding({
        heroSrc = './assets/imagenhome.png', // cambia por tu mockup/imagen
        headerOffset = "pt-28 md:pt-32", // ajusta según altura de tu header fijo
}) 
{
return (
        <main className="bg-white text-slate-900">
        {/* HERO */}
        <section className={`${headerOffset} pb-12 bg-gradient-to-b from-white to-slate-50`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 items-center gap-10">
        <div>
        <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
        >
        Recupera tu cartera 3× más rápido
        </motion.h1>
        <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 text-lg text-slate-600"
        >
        Automatiza recordatorios, facilita el pago y visualiza resultados en tiempo real.
        </motion.p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <a
        href="#cta"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-blue-700 text-white hover:bg-blue-800"
        >
        Probar gratis 14 días 
        </a>
        <a
        href="#demo"
        className="inline-flex items-center justify-center px-6 py-3 rounded-2xl border hover:border-blue-700 hover:text-blue-700"
        >
        Ver demo (5 min)
        </a>
        </div>
        <p className="mt-3 text-sm text-slate-500">
        Usado por pymes, colegios y clínicas para reducir mora 18–42% en 90 días.
        </p>
        </div>

        <div className="relative">
        <FloatingHeroImage src={heroSrc} />
        <Badges />
        </div>
        </div>
        </section>


        {/* FEATURES */}
        <section id="funciones" className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold">Todo lo que necesitas para cobrar a tiempo</h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ title, desc }) => (
        <motion.article
        
        key={title}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-2xl border bg-slate-50 hover:bg-white hover:shadow-sm transition"
        >
        <i className="bi bi-{icon}"></i>
        <h3 className="mt-3 font-semibold">{title}</h3>
        <p className="text-slate-600 mt-2">{desc}</p>
        </motion.article>
        ))}
        </div>
        </div>
        </section>



        {/* HOW IT WORKS */}
        <section id="como-funciona" className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold">Impleméntalo en 4 pasos</h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
        <motion.div
        key={s.k}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: i * 0.05 }}
        className="p-6 rounded-2xl border bg-white"
        >
        <div className="text-sm text-slate-500">Paso {s.k}</div>
        <h3 className="font-semibold">{s.t}</h3>
        <p className="text-slate-600 mt-2">{s.d}</p>
        </motion.div>
        ))}
        </div>
        </div>
        </section>


        {/* BENEFICIOS */}
        <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold">Beneficios clave</h2>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-slate-700">
        {[
        "Reduce mora 20–40% en 60–90 días.",
        "Hasta 70% menos tareas manuales.",
        "Mejor experiencia de pago.",
        "Decisiones con datos reales.",
        ].map((b) => (
        <motion.li
        key={b}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="p-4 rounded-xl border bg-slate-50"
        >
        {b}
        </motion.li>
        ))}
        </ul>
        </div>
        </section>

        {/* PRECIOS */}
        <section id="precios" className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold">Planes y precios</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
        <PriceCard title="Starter" price="$" tag="Para empezar" items={["500 contactos/mes","3 flujos","1 usuario"]} cta="Probar gratis" />
        <PriceCard title="Pro" price="$$" tag="Escala tu cobranza" featured items={["5,000 contactos/mes","Flujos ilimitados","KPI avanzados y scoring","Integraciones ERP + Pasarela"]} cta="Solicitar demo" />
        <PriceCard title="Enterprise" price="Custom" tag="A la medida" items={["Volumen alto & SLA","SSO y auditoría avanzada","Integraciones personalizadas"]} cta="Hablar con ventas" />
        </div>
        <p className="text-xs text-slate-500 mt-4">* Mensajería y comisiones de pasarela se facturan según proveedor.</p>
        </div>
        </section>


        {/* TESTIMONIOS */}
        <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold">Lo que dicen nuestros clientes</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
        <Testimonial
        quote="Reducimos la mora 32% en 3 meses. El enlace de pago fue clave."
        author="Laura G. – Directora Financiera"
        />
        <Testimonial
        quote="Pasamos de perseguir deudores a mirar KPIs. El equipo está feliz."
        author="Carlos R. – Jefe de Cartera"
        />
        </div>
        </div>
        </section>


        {/* FAQ */}
        <section id="faq" className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold">Preguntas frecuentes</h2>
        <div className="mt-6 space-y-4">
        <FaqItem q="¿Necesito cambiar mi pasarela de pagos?" a="No. Si ya usas una (p. ej., Wompi), nos integramos. Si no, te guiamos para activar una." />
        <FaqItem q="¿Cómo se actualizan los pagos en mi contabilidad?" a="Integración con ERP (Alegra/Siigo) o exportando CSV. Los pagos concilian contra la factura." />
        <FaqItem q="¿Puedo configurar promesas de pago?" a="Sí, con fecha/monto y seguimiento automático del cumplimiento." />
        </div>
        </div>
        </section>
        {/* CTA FINAL */}
        <section id="cta" className="py-16 bg-gradient-to-br from-blue-700 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold">Empieza a recuperar tu cartera hoy</h2>
        <p className="mt-3 text-blue-100">Activa tu prueba gratuita y configura tu primer flujo en menos de 15 minutos.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <a href="#" className="px-6 py-3 rounded-2xl bg-white text-blue-700 font-medium">Probar gratis 14 días</a>
        <a id="demo" href="#" className="px-6 py-3 rounded-2xl border border-white/40">Reservar demo</a>
        </div>
        </div>
        </section>
        </main>
        );
}

function FloatingHeroImage({ src }: { src: string }) {
        // Parallax suave al hacer scroll
        const { scrollYProgress } = useScroll();
        const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
        return (
        <motion.div
        className="relative"
        style={{ y }}
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        
        >
        {/* Imagen flotante con loop */}
       
        <motion.img
                src={src}
                alt="Demo del sistema de cobranzas"
                className="w-full h-full object-cover origin-center"
                initial={{ rotate: 0, scale: 0.01 }}                 // arranca pequeño (ajusta a gusto)
                whileInView={{
                    // 3 vueltas: 0°→360° (33%), 360°→720° (66%), 720°→1080° (100%)
                    rotate: [0, 120, 240, 360],

                    // escala por tercios: pequeño → mediano → grande → 100%
                    // ajusta los valores intermedios si quieres más/menos “salto”
                    scale: [0.01, 0.3, 0.6, 0.8],
                }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.5,                      // tiempo total de la animación
                    times: [0, 0.10, 0.20, 0.6],      // marcas: 0%, 33%, 66%, 100%
                    ease: "easeInOut",
                }}
                />



        {/* Brillos */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[120%] h-48 bg-gradient-to-t from-blue-600/20 to-transparent blur-2xl" />
        </motion.div>
        );
}


function PriceCard({ title, price, tag, items, cta, featured }: PriceCardProps) {
    return (
        <div
            className={`p-6 rounded-2xl bg-white flex flex-col border ${
            featured ? "border-blue-700 shadow-sm" : ""
            }`}
            >
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-slate-600 mt-1">{tag}</p>
                <div className="text-3xl font-extrabold mt-4">{price}</div>
                <ul className="mt-4 space-y-2 text-slate-700">
                    {
                        items.map((it: string) => (
                            <li key={it} className="flex items-start gap-2">
                             {it}
                            </li>
                        ))
                    }
                </ul>
                <a
                    href="#cta"
                    className={`mt-6 px-4 py-2 rounded-xl text-center border ${
                    featured ? "bg-blue-700 text-white hover:bg-blue-800 border-blue-700" : "hover:border-blue-700 hover:text-blue-700"
                    }`}
                    >
                    {cta}
                </a>
        </div>
    );
}

function Testimonial({ quote, author }: { quote: string; author: string }) {
    return (
        <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="p-6 rounded-2xl border bg-slate-50"
            >
            <p className="text-slate-700">“{quote}”</p>
            <footer className="mt-3 text-sm text-slate-500">{author}</footer>
        </motion.blockquote>
    );
}


function FaqItem({ q, a }: { q: string; a: string }) {
    return (
        <details className="p-4 rounded-xl border bg-white group">
            <summary className="font-medium cursor-pointer flex items-center justify-between">
                {q}
            </summary>
            <p className="mt-2 text-slate-600">{a}</p>
        </details>
    );
}