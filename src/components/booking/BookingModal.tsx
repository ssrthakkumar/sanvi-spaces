import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, User, MessageSquare } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useCreateBooking } from "@workspace/api-client-react";

const SERVICE_OPTIONS = [
  { value: "interior-design", label: "Interior Design" },
  { value: "renovation", label: "Flat Renovation" },
  { value: "commercial-spaces", label: "Commercial Spaces" },
  { value: "custom-furniture", label: "Custom Furniture" },
] as const;

type ServiceValue = typeof SERVICE_OPTIONS[number]["value"];

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  serviceType: z.enum(["renovation", "interior-design", "commercial-spaces", "custom-furniture"]),
  preferredDate: z.string().min(1, "Please select a date"),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: ServiceValue;
  title?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  defaultService = "interior-design",
  title = "Book Your Free Site Visit",
}: BookingModalProps) {
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      serviceType: defaultService,
      preferredDate: "",
      message: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset({
        name: "",
        phone: "",
        serviceType: defaultService,
        preferredDate: "",
        message: "",
      });
    }
  }, [isOpen, defaultService]);

  const createBooking = useCreateBooking({
    mutation: {
      onSuccess: () => {
        toast({
          title: "Booked Successfully!",
          description: "Thank you! We'll contact you soon to confirm your appointment.",
          className: "bg-charcoal-900 border-gold text-white",
        });
        onClose();
      },
      onError: () => {
        toast({
          title: "Submission Failed",
          description: "There was an issue submitting your request. Please try again.",
          variant: "destructive",
        });
      },
    },
  });

  const onSubmit = (data: BookingFormValues) => {
    createBooking.mutate({ data });
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-charcoal-900 border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-charcoal-950">
              <div>
                <h2 className="text-2xl font-display font-semibold text-white">{title}</h2>
                <p className="text-sm text-white/50 mt-1 font-sans">Take the first step towards your dream space.</p>
              </div>
              <button onClick={onClose} className="text-white/50 hover:text-white transition-colors p-2">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 space-y-5">
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/70 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      {...form.register("name")}
                      className="w-full bg-charcoal-950 border border-white/10 pl-10 pr-4 py-3 text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all placeholder:text-white/20 text-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  {form.formState.errors.name && (
                    <p className="text-red-400 text-xs mt-1">{form.formState.errors.name.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/70 mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      {...form.register("phone")}
                      className="w-full bg-charcoal-950 border border-white/10 pl-10 pr-4 py-3 text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all placeholder:text-white/20 text-sm"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                  {form.formState.errors.phone && (
                    <p className="text-red-400 text-xs mt-1">{form.formState.errors.phone.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Type */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/70 mb-2">Service Needed</label>
                    <select
                      {...form.register("serviceType")}
                      className="w-full bg-charcoal-950 border border-white/10 px-4 py-3 text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm appearance-none cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-white/70 mb-2">Preferred Date</label>
                    <input
                      type="date"
                      {...form.register("preferredDate")}
                      className="w-full bg-charcoal-950 border border-white/10 px-4 py-3 text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm [color-scheme:dark]"
                    />
                    {form.formState.errors.preferredDate && (
                      <p className="text-red-400 text-xs mt-1">{form.formState.errors.preferredDate.message}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/70 mb-2">Message (Optional)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 w-4 h-4 text-white/30" />
                    <textarea
                      {...form.register("message")}
                      rows={3}
                      className="w-full bg-charcoal-950 border border-white/10 pl-10 pr-4 py-3 text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all placeholder:text-white/20 text-sm resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-14 text-base mt-6"
                disabled={createBooking.isPending}
              >
                {createBooking.isPending ? "Submitting..." : "Confirm Appointment"}
              </Button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
