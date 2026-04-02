import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, Loader2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
const contactSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(8, 'Valid phone number required'),
  serviceType: z.string().min(1, 'Please select a service type'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  file: z.any().optional(),
});
type ContactValues = z.infer<typeof contactSchema>;
export function ContactForm() {
  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { serviceType: '' }
  });
  const onSubmit = async (data: ContactValues) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Submission data:', data);
    toast.success('Inquiry received!', {
      description: "Our architectural consultants will contact you within 24 business hours.",
    });
    reset();
  };
  return (
    <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] border-white/10 bg-white/5">
      <h3 className="text-2xl font-bold text-white mb-8">Send an Inquiry</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-white/80 ml-1">Full Name</label>
            <Input {...register('name')} placeholder="e.g. Jean Pierre" className={errors.name ? 'border-destructive' : 'bg-white/5 border-white/10'} />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-white/80 ml-1">Email Address</label>
            <Input {...register('email')} placeholder="jean@domain.mu" className={errors.email ? 'border-destructive' : 'bg-white/5 border-white/10'} />
            {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-white/80 ml-1">Phone Number</label>
            <Input {...register('phone')} placeholder="+230 5555 1234" className={errors.phone ? 'border-destructive' : 'bg-white/5 border-white/10'} />
            {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-white/80 ml-1">Service Type</label>
            <Select onValueChange={(val) => setValue('serviceType', val)}>
              <SelectTrigger className={errors.serviceType ? 'border-destructive' : 'bg-white/5 border-white/10 text-white'}>
                <SelectValue placeholder="Select a service..." />
              </SelectTrigger>
              <SelectContent className="bg-charcoal border-white/10 text-white">
                <SelectItem value="residential">Residential Construction</SelectItem>
                <SelectItem value="commercial">Commercial Development</SelectItem>
                <SelectItem value="renovation">Renovation & Fit-out</SelectItem>
                <SelectItem value="management">Project Management</SelectItem>
              </SelectContent>
            </Select>
            {errors.serviceType && <p className="text-xs text-destructive mt-1">{errors.serviceType.message}</p>}
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-white/80 ml-1">Message Details</label>
          <Textarea 
            {...register('message')} 
            placeholder="Tell us about your project vision, location, and requirements..." 
            rows={5}
            className={errors.message ? 'border-destructive' : 'bg-white/5 border-white/10'} 
          />
          {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-white/80 ml-1">Upload Project Brief (Optional)</label>
          <div className="relative">
            <input 
              type="file" 
              className="hidden" 
              id="file-upload" 
              onChange={(e) => setValue('file', e.target.files?.[0])}
            />
            <label 
              htmlFor="file-upload"
              className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:bg-white/5 hover:border-sand/50 transition-all text-white/60 text-sm"
            >
              <Upload className="h-4 w-4" /> Click to upload PDF or Images
            </label>
          </div>
        </div>
        <Button 
          type="submit" 
          disabled={isSubmitting} 
          className="w-full bg-sand hover:bg-sand/90 text-charcoal font-bold py-7 rounded-2xl text-lg shadow-glow group"
        >
          {isSubmitting ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Send Inquiry
              <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}