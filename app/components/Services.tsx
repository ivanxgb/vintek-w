"use client";

import { motion } from "framer-motion";
import { Brain, Shield, Code, Users } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Leverage the power of LLMs and predictive models to automate workflows and gain insights.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect your infrastructure with advanced threat detection and zero-trust architecture.",
  },
  {
    icon: Code,
    title: "Custom Software",
    description: "Bespoke solutions built with modern stacks to solve your unique business challenges.",
  },
  {
    icon: Users,
    title: "B2C Platforms",
    description: "Scalable consumer-facing applications designed for high engagement and retention.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 border-t border-neutral-800 bg-neutral-950/50">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
            Our Expertise.
          </h2>
          <p className="text-neutral-400 text-xl max-w-2xl">
            Comprehensive digital solutions to drive growth and security.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-800 border border-neutral-800">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-background p-8 hover:bg-neutral-900 transition-colors group"
            >
              <service.icon className="w-12 h-12 mb-6 text-white group-hover:text-neutral-300 transition-colors" />
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

