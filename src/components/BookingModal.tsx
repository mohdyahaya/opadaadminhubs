import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays, Clock, User, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const TIME_SLOTS = [
  "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM",  "2:00 PM",
  "3:00 PM", "4:00 PM",
];

const SERVICES = [
  "Administrative Support",
  "Secretarial Services",
  "Business Support",
  "Executive Package",
  "Not sure yet",
];

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  company: z.string().min(2, "Please enter your company name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  service: z.string().min(1, "Please select a service."),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const PLAN_SERVICE_MAP: Record<string, string> = {
  "Starter": "Administrative Support",
  "Professional": "Secretarial Services",
  "Executive": "Executive Package",
};

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialPlan?: string;
}

export function BookingModal({ open, onOpenChange, initialPlan }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [dateError, setDateError] = useState(false);
  const [timeError, setTimeError] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { name: "", company: "", phone: "", service: "" },
  });

  useEffect(() => {
    if (open && initialPlan) {
      form.setValue("service", PLAN_SERVICE_MAP[initialPlan] ?? "");
    }
  }, [open, initialPlan]);

  const handleStep1Next = () => {
    const hasDate = !!selectedDate;
    const hasTime = !!selectedTime;
    setDateError(!hasDate);
    setTimeError(!hasTime);
    if (hasDate && hasTime) setStep(2);
  };

  const handleSubmit = (data: BookingFormData) => {
    const dateStr = selectedDate!.toLocaleDateString("en-NG", {
      weekday: "long", year: "numeric", month: "long", day: "numeric",
    });

    const message = [
      "Hello Opada Admin Hubs,",
      "",
      "I would like to book a consultation:",
      "",
      ...(initialPlan ? [`*Plan selected:* ${initialPlan}`, ""] : []),
      `*Name:* ${data.name}`,
      `*Company:* ${data.company}`,
      `*Phone:* ${data.phone}`,
      `*Service of interest:* ${data.service}`,
      `*Preferred date:* ${dateStr}`,
      `*Preferred time:* ${selectedTime}`,
      "",
      "Please confirm availability. Thank you!",
    ].join("\n");

    const url = `https://wa.me/2349061583551?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStep(3);
  };

  const handleClose = (val: boolean) => {
    if (!val) {
      setTimeout(() => {
        setStep(1);
        setSelectedDate(undefined);
        setSelectedTime(null);
        setDateError(false);
        setTimeError(false);
        form.reset();
      }, 300);
    }
    onOpenChange(val);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[560px] p-0 overflow-hidden rounded-2xl">
        {/* Progress bar */}
        {step < 3 && (
          <div className="h-1 bg-muted w-full">
            <motion.div
              className="h-full bg-primary"
              animate={{ width: step === 1 ? "50%" : "100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          </div>
        )}

        <div className="p-6">
          <AnimatePresence mode="wait">

            {/* ── Step 1: Date & Time ── */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <DialogHeader className="mb-5">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="text-primary" size={20} />
                      <span className="text-xs font-semibold uppercase tracking-widest text-primary">Step 1 of 2</span>
                    </div>
                    {initialPlan && (
                      <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {initialPlan} Plan
                      </span>
                    )}
                  </div>
                  <DialogTitle className="text-xl font-bold">Choose a date & time</DialogTitle>
                  <DialogDescription>Pick when you'd like your consultation call.</DialogDescription>
                </DialogHeader>

                <div className="flex justify-center mb-1">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(d) => { setSelectedDate(d); setDateError(false); }}
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0)) || date.getDay() === 0 || date.getDay() === 6}
                    data-testid="calendar-booking"
                  />
                </div>
                {dateError && (
                  <p className="text-destructive text-sm text-center mb-2">Please select a date.</p>
                )}

                <div className="mt-4">
                  <div className="flex items-center gap-1.5 mb-3">
                    <Clock size={14} className="text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">Available time slots</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        data-testid={`timeslot-${slot.replace(/\s|:/g, "-")}`}
                        onClick={() => { setSelectedTime(slot); setTimeError(false); }}
                        className={`text-sm py-2 rounded-lg border font-medium transition-all ${
                          selectedTime === slot
                            ? "bg-primary text-primary-foreground border-primary shadow-md"
                            : "border-border hover:border-primary hover:text-primary"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {timeError && (
                    <p className="text-destructive text-sm mt-2">Please select a time slot.</p>
                  )}
                </div>

                <Button
                  className="w-full mt-6 rounded-xl"
                  size="lg"
                  onClick={handleStep1Next}
                  data-testid="button-booking-next"
                >
                  Continue <ArrowRight size={16} className="ml-1" />
                </Button>
              </motion.div>
            )}

            {/* ── Step 2: Details ── */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <DialogHeader className="mb-5">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="text-primary" size={20} />
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary">Step 2 of 2</span>
                  </div>
                  <DialogTitle className="text-xl font-bold">Your details</DialogTitle>
                  <DialogDescription>
                    {selectedDate?.toLocaleDateString("en-NG", { weekday: "long", month: "long", day: "numeric" })} at {selectedTime}
                  </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Amaka Obi" data-testid="input-booking-name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Zenith Ventures Ltd" data-testid="input-booking-company" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone / WhatsApp Number</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. +234 800 000 0000" data-testid="input-booking-phone" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service of Interest</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-booking-service">
                                <SelectValue placeholder="Select a service..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {SERVICES.map((s) => (
                                <SelectItem key={s} value={s} data-testid={`option-service-${s}`}>{s}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex gap-3 pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1 rounded-xl"
                        onClick={() => setStep(1)}
                        data-testid="button-booking-back"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1 rounded-xl bg-[#25D366] hover:bg-[#1da855] text-white"
                        size="lg"
                        data-testid="button-booking-submit"
                      >
                        <SiWhatsapp size={18} className="mr-2" />
                        Send via WhatsApp
                      </Button>
                    </div>
                  </form>
                </Form>
              </motion.div>
            )}

            {/* ── Step 3: Confirmation ── */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="py-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 20 }}
                  className="flex justify-center mb-4"
                >
                  <CheckCircle2 size={56} className="text-[#25D366]" />
                </motion.div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Request Sent!</h2>
                <p className="text-muted-foreground mb-1">
                  Your consultation request has been sent to Opada Admin Hubs on WhatsApp.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  They'll confirm your appointment shortly.
                </p>
                <Button
                  className="rounded-xl px-8"
                  onClick={() => handleClose(false)}
                  data-testid="button-booking-done"
                >
                  Done
                </Button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
