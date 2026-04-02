import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(8, 'Valid phone number required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});
type FormValues = z.infer<typeof formSchema>;
export function ContactSection() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });
  const onSubmit = async (data: FormValues) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    toast.success('Message sent successfully!', {
      description: "We'll get back to you within 24 hours.",
    });
    reset();
  };
  return (
    <section id="contact" className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <span className="text-sand font-bold tracking-widest uppercase text-sm block mb-4">Contact Us</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">Let's Build Your Vision Together</h2>
          <p className="text-muted-foreground text-lg mb-12">
            Have a project in mind? Our team of experts is ready to help you navigate your construction journey in Mauritius.
          </p>
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-sand/10 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6 text-sand" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">Our Headquarters</h4>
                <p className="text-muted-foreground">Bel Air, Flacq District, Mauritius</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-sand/10 rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="h-6 w-6 text-sand" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">Phone Support</h4>
                <p className="text-muted-foreground">+230 5555 1234 / +230 5555 5678</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-sand/10 rounded-2xl flex items-center justify-center shrink-0">
                <Mail className="h-6 w-6 text-sand" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">Email Address</h4>
                <p className="text-muted-foreground">inquiries@asbconstruction.mu</p>
              </div>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 md:p-10 rounded-3xl"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground/80">Full Name</label>
                <Input
                  {...register('name')}
                  placeholder="John Doe"
                  className={errors.name ? 'border-destructive' : ''}
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground/80">Email</label>
                <Input
                  {...register('email')}
                  placeholder="john@example.com"
                  className={errors.email ? 'border-destructive' : ''}
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/80">Phone Number</label>
              <Input
                {...register('phone')}
                placeholder="+230 5555 5555"
                className={errors.phone ? 'border-destructive' : ''}
              />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/80">Project Details</label>
              <Textarea
                {...register('message')}
                placeholder="Tell us about your project..."
                rows={4}
                className={errors.message ? 'border-destructive' : ''}
              />
              {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-sand hover:bg-sand/90 text-charcoal font-bold py-6 rounded-xl group"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}