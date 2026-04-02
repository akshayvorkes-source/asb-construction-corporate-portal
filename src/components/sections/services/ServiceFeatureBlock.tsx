import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
interface ServiceFeatureBlockProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  image: string;
  reversed?: boolean;
}
export function ServiceFeatureBlock({
  icon: Icon,
  title,
  description,
  features,
  image,
  reversed = false
}: ServiceFeatureBlockProps) {
  return (
    <section className="section-container">
      <div className={cn(
        "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center",
        reversed ? "lg:flex-row-reverse" : ""
      )}>
        <motion.div
          initial={{ opacity: 0, x: reversed ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={cn("space-y-8", reversed ? "lg:order-2" : "")}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-sand/10 flex items-center justify-center border border-sand/20">
              <Icon className="h-8 w-8 text-sand" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          </div>
          <p className="text-lg text-white/60 leading-relaxed">
            {description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-sand shrink-0" />
                <span className="text-white/80 font-medium">{feature}</span>
              </div>
            ))}
          </div>
          <div className="h-1 w-24 bg-sand rounded-full" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={cn(
            "relative aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-white/10 group",
            reversed ? "lg:order-1" : ""
          )}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-sand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
      </div>
    </section>
  );
}