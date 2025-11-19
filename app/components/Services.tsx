"use client";

import { motion } from "framer-motion";
import { Brain, Shield, Code, Users, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Inteligencia Artificial",
    description: "Aprovecha el poder de los LLMs y modelos predictivos para automatizar flujos de trabajo y obtener insights valiosos.",
    color: "text-primary",
  },
  {
    icon: Shield,
    title: "Ciberseguridad",
    description: "Protege tu infraestructura con detección avanzada de amenazas y arquitectura Zero-Trust.",
    color: "text-secondary",
  },
  {
    icon: Code,
    title: "Software a Medida",
    description: "Soluciones personalizadas construidas con tecnologías modernas para resolver los desafíos únicos de tu negocio.",
    color: "text-white",
  },
  {
    icon: Users,
    title: "Plataformas B2C",
    description: "Aplicaciones escalables orientadas al consumidor, diseñadas para maximizar el engagement y la retención.",
    color: "text-accent",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 border-t border-white/10 bg-neutral-950/50">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
              Nuestra <span className="text-primary">Experiencia.</span>
            </h2>
            <p className="text-neutral-400 text-xl max-w-2xl">
              Soluciones digitales integrales para impulsar el crecimiento y la seguridad.
            </p>
          </div>
          <div className="hidden md:block mb-2">
             <div className="h-px w-32 bg-primary/50" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-background p-8 hover:bg-white/5 transition-all group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity ${service.color}`}>
                <ArrowUpRight className="w-6 h-6" />
              </div>
              
              <service.icon className={`w-12 h-12 mb-6 ${service.color} transition-colors`} />
              
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                {service.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors">
                {service.description}
              </p>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary group-hover:w-full transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
