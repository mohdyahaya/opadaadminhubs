import React, { useState, useEffect } from "react";
import { BookingModal } from "@/components/BookingModal";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { SiWhatsapp, SiInstagram, SiX, SiFacebook, SiTiktok, SiYoutube } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import articles from "@/data/articles";
import mohammedImg from "@assets/profile_pic_1779460443746.png";
import rabiImg from "@assets/RABI_PASS_1779460467644.jpg";
import martinImg from "@assets/Martin_Emene.jpeg";
import officeImg from "@assets/office-setting.png";
import { 
  Building2, 
  Phone, 
  CalendarDays, 
  FileText, 
  MessageSquare, 
  Briefcase, 
  Menu,
  X,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
  UserCheck,
  Zap,
  BarChart3,
  Star,
  Quote,
  Share2,
  Gift,
  Copy,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

// --- Form Schema ---
const SERVICE_OPTIONS = [
  "Virtual / Personal Assistant",
  "Diary & Calendar Management",
  "Email & Correspondence Management",
  "HR & Recruitment Support",
  "Bookkeeping & Financial Admin",
  "Document Preparation & Typing",
  "Procurement & Vendor Management",
  "Other / Not sure yet",
] as const;

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  company: z.string().min(2, { message: "Company name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  service: z.string().min(1, { message: "Please select a service." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPlan, setBookingPlan] = useState<string | undefined>();
  const [copied, setCopied] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [showMobileCTA, setShowMobileCTA] = useState(false);

  const openBooking = (plan?: string) => {
    setBookingPlan(plan);
    setBookingOpen(true);
  };
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowMobileCTA(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof contactFormSchema>) {
    const lines = [
      `Hi Opada Admin Hubs! I'd like to enquire about your services.`,
      ``,
      `*Name:* ${values.name}`,
      `*Company:* ${values.company}`,
      `*Email:* ${values.email}`,
      values.phone ? `*Phone:* ${values.phone}` : null,
      `*Service Interested In:* ${values.service}`,
      ``,
      `*Message:*`,
      values.message,
    ]
      .filter((l) => l !== null)
      .join("\n");

    const encoded = encodeURIComponent(lines);
    window.open(`https://wa.me/2348138344154?text=${encoded}`, "_blank", "noopener,noreferrer");

    toast({
      title: "Opening WhatsApp…",
      description: "Your message is pre-filled and ready to send.",
    });
    form.reset();
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl tracking-tighter">
                OH
              </div>
              <span className={`font-bold text-xl tracking-tight ${isScrolled ? "text-primary" : "text-primary"}`}>
                OPADA ADMIN HUBS
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-about">About</button>
              <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-services">Services</button>
              <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-pricing">Pricing</button>
              <button onClick={() => scrollToSection('contact')} className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-contact">Contact</button>
              <Link href="/blog" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-blog">Blog</Link>
              <Button onClick={() => scrollToSection('contact')} size="lg" className="rounded-full shadow-lg shadow-primary/20" data-testid="button-get-started">
                Get Started
              </Button>
            </nav>

            {/* Mobile Nav Toggle */}
            <button 
              className="md:hidden p-2 text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t p-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('about')} className="text-left py-2 px-4 hover:bg-slate-50 rounded-md font-medium">About</button>
            <button onClick={() => scrollToSection('services')} className="text-left py-2 px-4 hover:bg-slate-50 rounded-md font-medium">Services</button>
            <button onClick={() => scrollToSection('pricing')} className="text-left py-2 px-4 hover:bg-slate-50 rounded-md font-medium">Pricing</button>
            <button onClick={() => scrollToSection('contact')} className="text-left py-2 px-4 hover:bg-slate-50 rounded-md font-medium">Contact</button>
            <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-left py-2 px-4 hover:bg-slate-50 rounded-md font-medium block">Blog</Link>
            <Button onClick={() => { setMobileMenuOpen(false); setBookingOpen(true); }} className="w-full mt-2">Book Consultation</Button>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-28 pb-0 overflow-hidden bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Left: Text */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="pb-16 md:pb-24 pt-6 md:pt-10"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/8 border border-primary/20 text-sm font-semibold text-primary mb-8">
                  <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                  Premium Nigerian Business Support
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08] mb-6">
                  Your Office,{" "}
                  <span className="text-primary relative inline-block">
                    Professionally
                    <svg className="absolute -bottom-1 left-0 w-full" height="8" viewBox="0 0 200 8" preserveAspectRatio="none">
                      <path d="M0 6 Q 100 0 200 6" stroke="#1e3a5f" strokeWidth="2.5" fill="none" opacity="0.35" />
                    </svg>
                  </span>{" "}
                  Managed.
                </h1>

                <p className="text-lg text-slate-500 mb-8 leading-relaxed max-w-lg">
                  Administrative & secretarial support for Nigerian businesses so you can focus on growth while we handle the daily operations.
                </p>

                {/* Mini stats row */}
                <div className="flex items-center gap-6 mb-10 pb-10 border-b border-slate-100">
                  {[
                    { value: "50+", label: "Businesses served" },
                    { value: "4.9★", label: "Client rating" },
                    { value: "100%", label: "Confidential" },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="text-2xl font-extrabold text-primary">{s.value}</p>
                      <p className="text-xs text-slate-400 mt-0.5 leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="text-base px-8 py-5 rounded-full shadow-lg shadow-primary/25"
                    onClick={() => setBookingOpen(true)}
                    data-testid="hero-btn-primary"
                  >
                    Book Free Consultation
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-base px-8 py-5 rounded-full"
                    onClick={() => scrollToSection('services')}
                    data-testid="hero-btn-secondary"
                  >
                    View Services
                  </Button>
                </div>
              </motion.div>

              {/* Right: Image panel */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="hidden md:block relative h-[620px]"
              >
                {/* Main image card */}
                <div className="absolute inset-0 rounded-tl-[48px] rounded-bl-[48px] overflow-hidden">
                  <img
                    src={officeImg}
                    alt="Professional office"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
                </div>

                {/* Floating location chip */}
                <div className="absolute top-8 left-8 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl border border-white/60">
                  <p className="text-xs text-slate-400 font-medium">Headquartered in</p>
                  <p className="text-sm font-bold text-slate-900">Abuja, FCT 🇳🇬</p>
                </div>

                {/* Floating testimonial card */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl border border-white/60">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">AC</div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">Amcon Consulting Ltd</p>
                      <div className="flex gap-0.5 mt-0.5">
                        {[...Array(5)].map((_, i) => <Star key={i} size={11} className="text-amber-400 fill-amber-400" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    "Opada transformed how we manage our operations. We saved 20+ hours a week on admin tasks alone."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust / Stats bar */}
        <section className="bg-slate-900 py-8">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: "50+", label: "Businesses Served" },
                { value: "4.9 / 5", label: "Average Client Rating" },
                { value: "₦0", label: "Recruitment Cost to You" },
                { value: "NDA", label: "100% Confidential" },
              ].map((s) => (
                <div key={s.label} className="text-white">
                  <p className="text-2xl md:text-3xl font-extrabold">{s.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl">
                  {/* Office photo */}
                  <img
                    src={officeImg}
                    alt="Professional office setting"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Gradient overlay — stronger at bottom so text stays readable */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
                  {/* Text content pinned to bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-5">
                      <Building2 size={24} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold mb-1">Efficient.</h3>
                    <h3 className="text-3xl font-bold mb-1 text-white/70">Reliable.</h3>
                    <h3 className="text-3xl font-bold text-white/40">Professional.</h3>
                  </div>
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-blue-50 rounded-full -z-10"></div>
                <div className="absolute top-1/4 -left-8 w-24 h-24 bg-slate-100 rounded-full -z-10"></div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
              >
                <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">About Us</h2>
                <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                  The executive support your business deserves.
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Opada Admin Hubs is a professional administrative outsourcing service designed to help businesses manage daily office operations efficiently without the cost of hiring full-time secretarial staff.
                </p>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  We provide flexible, reliable, and technology-driven support solutions tailored to the modern Nigerian business landscape, allowing you to focus on what matters most: growing your enterprise.
                </p>
                
                <ul className="space-y-4 mb-8">
                  {['Cost-effective alternative to full-time staff', 'Technology-driven approach', 'Highly trained professional team'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <CheckCircle2 className="text-primary shrink-0" size={20} />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <Button variant="link" className="px-0 text-primary group" onClick={() => scrollToSection('services')}>
                  Explore our services <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Meet the Team Section */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">Our People</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-4">Meet the team</h3>
              <p className="text-lg text-slate-600">The professionals dedicated to keeping your business running at its best.</p>
            </div>

            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={staggerContainer}
            >
              {[
                {
                  name: "Mohammed Yahaya",
                  role: "Managing Director",
                  bio: "Leads the vision and strategic direction of Opada Admin Hubs, ensuring every client receives world-class administrative support.",
                  img: mohammedImg,
                  initials: "MY",
                  color: "bg-primary",
                },
                {
                  name: "Rabi Garba Tumba",
                  role: "HR Manager",
                  bio: "Oversees talent acquisition, staff welfare, and professional development — making sure the right people power every client engagement.",
                  img: rabiImg,
                  initials: "RG",
                  color: "bg-violet-600",
                },
                {
                  name: "Martin Emene",
                  role: "Graphic Designer",
                  bio: "Brings creativity and visual precision to every brand and document deliverable, making Opada's output consistently polished and professional.",
                  img: martinImg,
                  initials: "ME",
                  color: "bg-emerald-600",
                },
              ].map((member, i) => (
                <motion.div
                  key={i}
                  variants={fadeIn}
                  data-testid={`card-team-${i}`}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* Photo */}
                  <div className="relative h-72 bg-slate-100 overflow-hidden">
                    {member.img ? (
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className={`w-full h-full ${member.color} flex items-center justify-center`}>
                        <span className="text-6xl font-bold text-white/80">{member.initials}</span>
                      </div>
                    )}
                    {/* Role badge overlay */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent px-5 py-4">
                      <p className="text-white text-xs font-semibold uppercase tracking-widest">{member.role}</p>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="p-6 flex flex-col gap-2 flex-1">
                    <h4 className="text-lg font-bold text-slate-900">{member.name}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed flex-1">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">Our Services</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-4">Comprehensive Office Solutions</h3>
              <p className="text-lg text-slate-600">Everything you need to keep your operations running smoothly, structured into three core domains.</p>
            </div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              {/* Card 1 */}
              <motion.div variants={fadeIn} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                  <FileText size={28} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">Administrative Support</h4>
                <ul className="space-y-3">
                  {[
                    "Office coordination",
                    "Professional document typing",
                    "Digital & physical file management",
                    "Comprehensive reporting"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 2 */}
              <motion.div variants={fadeIn} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                  <CalendarDays size={28} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">Secretarial Services</h4>
                <ul className="space-y-3">
                  {[
                    "Professional call handling",
                    "Calendar & scheduling management",
                    "Inbox & email management",
                    "Meeting coordination & minutes"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 3 */}
              <motion.div variants={fadeIn} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                  <Briefcase size={28} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">Business Support</h4>
                <ul className="space-y-3">
                  {[
                    "Proactive client follow-ups",
                    "Dedicated WhatsApp support channel",
                    "Remote executive assistance",
                    "Vendor & supplier coordination"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Who We Serve Section */}
        <section className="py-16 bg-slate-50 border-y border-slate-100">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">Industries We Support</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Built for Nigerian Business Community</h3>
            <p className="text-slate-500 mb-10 max-w-xl mx-auto">From solo founders to established firms — if your business needs admin support, we have you covered.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Law Firms & Legal Practices",
                "Real Estate Agencies",
                "Healthcare Clinics",
                "Consulting Firms",
                "NGOs & Nonprofits",
                "Startups & SMEs",
                "Financial Services",
                "Tech Companies",
                "Construction & Engineering",
                "Educational Institutions",
              ].map((industry) => (
                <span
                  key={industry}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-full text-sm font-medium shadow-sm hover:border-primary hover:text-primary transition-colors cursor-default"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 bg-white border-y border-slate-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">Process</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h3>
              <p className="text-lg text-slate-600">A seamless onboarding process designed to integrate our support directly into your workflow.</p>
            </div>

            <div className="relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>

              <motion.div 
                className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={staggerContainer}
              >
                {[
                  { icon: MessageSquare, title: "Consultation", desc: "We discuss your specific needs." },
                  { icon: ClipboardList, title: "Plan Selection", desc: "Choose the right tier for you." },
                  { icon: UserCheck, title: "Assignment", desc: "Matched with a dedicated professional." },
                  { icon: Zap, title: "Execution", desc: "We handle the daily tasks seamlessly." },
                  { icon: BarChart3, title: "Reporting", desc: "Regular updates on completed work." }
                ].map((step, index) => (
                  <motion.div key={index} variants={fadeIn} className="flex flex-col items-center text-center group">
                    <div className="w-20 h-20 rounded-full bg-white border-4 border-slate-50 shadow-md flex items-center justify-center mb-6 text-primary group-hover:scale-110 group-hover:border-primary/20 transition-all duration-300 relative z-10">
                      <step.icon size={28} />
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center border-2 border-white">
                        {index + 1}
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-sm text-slate-600 px-2">{step.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Blog / Resources Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
              <div>
                <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">Resources</h2>
                <h3 className="text-4xl font-bold text-slate-900 mb-3">Insights for smarter business</h3>
                <p className="text-lg text-slate-600 max-w-xl">Practical tips and perspectives on running leaner, more productive operations.</p>
              </div>
              <Link href="/blog" className="shrink-0 text-sm font-semibold text-primary hover:underline underline-offset-2 flex items-center gap-1" data-testid="link-blog-all">
                View all articles <ArrowRight size={14} />
              </Link>
            </div>

            <motion.div
              className="grid md:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={staggerContainer}
            >
              {articles.map((post, i) => (
                <motion.article
                  key={post.slug}
                  variants={fadeIn}
                  data-testid={`card-blog-${i}`}
                  className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {/* Colour band top */}
                  <div className={`h-1.5 w-full ${post.color}`} />

                  <div className="p-6 flex flex-col flex-1 gap-4">
                    {/* Meta */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${post.categoryColor}`}>{post.category}</span>
                      <span className="text-xs text-slate-400">{post.readTime}</span>
                    </div>

                    {/* Title */}
                    <h4 className="font-bold text-slate-900 text-base leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h4>

                    {/* Excerpt */}
                    <p className="text-sm text-slate-500 leading-relaxed flex-1">{post.excerpt}</p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-full ${post.color} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                          {post.initials}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-700 leading-none">{post.author}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{post.date}</p>
                        </div>
                      </div>
                      <Link href={`/blog/${post.slug}`} className="text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all" data-testid={`link-blog-read-${i}`}>
                        Read <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 via-white to-primary/5 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">Testimonials</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-4">What our clients say</h3>
              <p className="text-lg text-slate-600">Businesses across Nigeria trust us to keep their operations running smoothly.</p>
            </div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={staggerContainer}
            >
              {[
                {
                  name: "Chidinma Okafor",
                  role: "CEO",
                  company: "Okafor & Associates Law Firm",
                  initials: "CO",
                  color: "bg-blue-600",
                  quote: "Before Opada, I was drowning in scheduling and client emails. Now my calendar manages itself and I get daily summaries. I genuinely don't know how I ran a practice without this.",
                  rating: 5,
                },
                {
                  name: "Emeka Nwosu",
                  role: "Founder",
                  company: "Nwosu Real Estate Ltd",
                  initials: "EN",
                  color: "bg-emerald-600",
                  quote: "The response time is incredible. My assigned assistant handles property inquiries, follow-ups, and documentation faster than any in-house staff I've had. Worth every naira.",
                  rating: 5,
                },
                {
                  name: "Fatima Al-Amin",
                  role: "Director",
                  company: "Al-Amin Consulting Group",
                  initials: "FA",
                  color: "bg-violet-600",
                  quote: "We engaged the Executive plan for our Abuja office and the difference was immediate. Our consultants now focus entirely on client delivery while Opada handles the rest.",
                  rating: 5,
                },
                {
                  name: "Tunde Adeyemi",
                  role: "Managing Partner",
                  company: "Adeyemi & Co. Chartered Accountants",
                  initials: "TA",
                  color: "bg-amber-600",
                  quote: "The Professional plan is perfectly priced for our size. Tax season used to mean chaos — this year it was just another month. That says everything.",
                  rating: 5,
                },
                {
                  name: "Ngozi Eze",
                  role: "CEO",
                  company: "Eze Healthcare Solutions",
                  initials: "NE",
                  color: "bg-rose-600",
                  quote: "I was sceptical about outsourcing admin. Three months in, I've reclaimed over 20 hours a week. The team is discreet, professional, and always a step ahead.",
                  rating: 5,
                },
                {
                  name: "Babatunde Lawal",
                  role: "Co-Founder",
                  company: "Lawal & Partners Architects",
                  initials: "BL",
                  color: "bg-cyan-600",
                  quote: "Client follow-ups, project documentation, meeting notes — it all just happens. Our clients think we have a large admin team. We have Opada Admin Hubs.",
                  rating: 5,
                },
              ].map((t, i) => (
                <motion.div
                  key={i}
                  variants={fadeIn}
                  data-testid={`card-testimonial-${i}`}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Quote icon */}
                  <Quote size={28} className="text-primary/20 shrink-0" />

                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="text-slate-700 text-sm leading-relaxed flex-1">"{t.quote}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-2 border-t border-slate-50">
                    <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Summary bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 text-center"
            >
              {[
                { value: "98%", label: "Client satisfaction" },
                { value: "50+", label: "Businesses served" },
                { value: "4.9 / 5", label: "Average rating" },
              ].map((stat, i) => (
                <div key={i} data-testid={`stat-${i}`}>
                  <p className="text-3xl font-extrabold text-primary">{stat.value}</p>
                  <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">Pricing</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-4">Transparent, predictable plans</h3>
              <p className="text-lg text-slate-600">Select the level of support that matches your current business volume.</p>
            </div>

            {/* Billing toggle */}
            <div className="flex items-center justify-center gap-4 mb-14">
              <span className={`text-sm font-medium transition-colors ${billingCycle === "monthly" ? "text-slate-900" : "text-slate-400"}`}>Monthly</span>
              <button
                onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
                data-testid="toggle-billing"
                className={`relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${billingCycle === "yearly" ? "bg-primary" : "bg-slate-300"}`}
                aria-label="Toggle billing cycle"
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${billingCycle === "yearly" ? "translate-x-7" : "translate-x-0"}`}
                />
              </button>
              <span className={`text-sm font-medium transition-colors ${billingCycle === "yearly" ? "text-slate-900" : "text-slate-400"}`}>
                Yearly
              </span>
              {billingCycle === "yearly" && (
                <span className="text-xs font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-full animate-pulse">
                  Save 10%
                </span>
              )}
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
              {[
                {
                  name: "Starter",
                  desc: "Perfect for solopreneurs and small businesses.",
                  monthlyPrice: 50,
                  features: ["20 hours of support monthly", "Basic email management", "Standard document typing", "WhatsApp support line"],
                  highlight: false,
                  testId: "starter",
                },
                {
                  name: "Professional",
                  desc: "Comprehensive support for growing teams.",
                  monthlyPrice: 125,
                  features: ["50 hours of support monthly", "Full inbox & calendar management", "Meeting coordination", "Client follow-ups & reporting", "Dedicated assistant"],
                  highlight: true,
                  testId: "professional",
                },
                {
                  name: "Executive",
                  desc: "Premium, unrestricted support for corporate clients.",
                  monthlyPrice: 250,
                  features: ["100+ hours of support monthly", "Full suite of admin services", "Priority response time", "Custom workflows", "Strategic executive assistance"],
                  highlight: false,
                  testId: "executive",
                },
              ].map((plan) => {
                const displayPrice = billingCycle === "yearly"
                  ? Math.round(plan.monthlyPrice * 0.9)
                  : plan.monthlyPrice;
                const originalPrice = plan.monthlyPrice;
                const isYearly = billingCycle === "yearly";

                return (
                  <div
                    key={plan.name}
                    className={`rounded-3xl p-8 relative ${plan.highlight
                      ? "bg-primary text-white shadow-2xl shadow-primary/30 md:-translate-y-4 transform"
                      : "bg-white border border-slate-200 shadow-sm"}`}
                  >
                    {plan.highlight && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-sm">
                        ⭐ Most Popular
                      </div>
                    )}

                    <h4 className={`text-xl font-bold mb-2 ${plan.highlight ? "text-white" : "text-slate-900"}`}>{plan.name}</h4>
                    <p className={`mb-6 text-sm h-10 ${plan.highlight ? "text-white/80" : "text-slate-500"}`}>{plan.desc}</p>

                    <div className="mb-2">
                      <span className={`text-4xl font-extrabold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                        ₦{displayPrice}k
                      </span>
                      <span className={`ml-1 text-sm ${plan.highlight ? "text-white/70" : "text-slate-400"}`}>/mo</span>
                    </div>

                    <div className="mb-7 h-5">
                      {isYearly && (
                        <p className={`text-xs ${plan.highlight ? "text-white/60" : "text-slate-400"}`}>
                          <span className="line-through">₦{originalPrice}k/mo</span>
                          <span className="ml-2 font-semibold text-green-400">10% off</span>
                        </p>
                      )}
                    </div>

                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, i) => (
                        <li key={i} className={`flex items-center gap-3 text-sm ${plan.highlight ? "text-white" : "text-slate-700"}`}>
                          <CheckCircle2 className={plan.highlight ? "text-white shrink-0" : "text-primary shrink-0"} size={18} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full rounded-full ${plan.highlight ? "bg-white text-primary hover:bg-slate-100" : ""}`}
                      variant={plan.highlight ? "default" : "outline"}
                      onClick={() => openBooking(plan.name)}
                      data-testid={`button-choose-${plan.testId}`}
                    >
                      Get Started
                    </Button>
                  </div>
                );
              })}
            </div>

            {billingCycle === "yearly" && (
              <p className="text-center text-sm text-slate-400 mt-8">
                Yearly plans are billed as a single annual payment. 30-day cancellation policy applies.
              </p>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-14">
                <h2 className="text-primary font-semibold tracking-wider uppercase mb-3 text-sm">FAQ</h2>
                <h3 className="text-4xl font-bold text-slate-900 mb-4">Common questions answered</h3>
                <p className="text-lg text-slate-600">Everything you need to know before getting started.</p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
              >
                <Accordion type="single" collapsible className="space-y-3" data-testid="faq-accordion">
                  {[
                    {
                      q: "How quickly can we get started?",
                      a: "Once you book a consultation and select your plan, onboarding typically takes 24–48 hours. We assign your dedicated assistant, set up communication channels, and begin supporting your operations — often within the same business day for Professional and Executive clients.",
                    },
                    {
                      q: "Can I change my plan as my business grows?",
                      a: "Absolutely. You can upgrade or downgrade your plan at the start of any new billing cycle. Many clients start on the Starter plan and scale to Professional as their volume increases. Just reach out to your account contact and we'll handle the transition seamlessly.",
                    },
                    {
                      q: "How do you handle confidential business information?",
                      a: "Confidentiality is central to everything we do. All our professionals operate under strict non-disclosure agreements. We use secure, encrypted communication tools and your business data is never shared, stored on personal devices, or used for any purpose outside your service scope.",
                    },
                    {
                      q: "What does 'hours of support' actually mean?",
                      a: "It refers to active working hours dedicated exclusively to your business tasks — typing documents, managing your inbox, coordinating meetings, handling calls, and more. Your assistant logs time transparently, and you receive a weekly activity report so you always know exactly how your hours were used.",
                    },
                    {
                      q: "Do I get the same assistant every time?",
                      a: "Yes. We believe consistency builds trust. You are assigned a dedicated professional who learns your workflow, preferences, and communication style. In the rare event of absence, a trained backup is briefed in advance so there is no disruption to your operations.",
                    },
                    {
                      q: "Is there a contract or minimum commitment period?",
                      a: "Our plans are billed monthly with no long-term contracts required. You are free to cancel at any time with 30 days' notice. We earn your continued business through the quality of our work — not contractual lock-in.",
                    },
                    {
                      q: "Do you work with businesses outside Abuja?",
                      a: "Yes. While we are headquartered in Abuja and serve many FCT-based businesses, our services are fully remote-capable. We currently support clients across Lagos, Port Harcourt, Kano, and several diaspora-owned Nigerian businesses operating internationally.",
                    },
                    {
                      q: "What communication tools do you use?",
                      a: "We adapt to whatever tools your business already uses — WhatsApp, email, Google Workspace, Microsoft 365, Slack, or phone calls. There is no requirement to change your existing workflow; we integrate into it.",
                    },
                  ].map((item, i) => (
                    <AccordionItem
                      key={i}
                      value={`item-${i}`}
                      data-testid={`faq-item-${i}`}
                      className="border border-slate-200 rounded-xl px-6 shadow-none data-[state=open]:border-primary/30 data-[state=open]:bg-primary/[0.02] transition-colors"
                    >
                      <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-5 text-base">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-slate-600 leading-relaxed pb-5 text-sm">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>

              {/* Still have questions CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-12 text-center bg-slate-50 rounded-2xl p-8 border border-slate-100"
              >
                <p className="text-slate-700 font-semibold text-lg mb-2">Still have questions?</p>
                <p className="text-slate-500 text-sm mb-6">Our team is happy to walk you through anything before you commit.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={() => setBookingOpen(true)}
                    className="rounded-full px-6"
                    data-testid="button-faq-book"
                  >
                    Book a free consultation
                  </Button>
                  <a
                    href="https://wa.me/2348138344154"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-faq-whatsapp"
                  >
                    <Button variant="outline" className="rounded-full px-6 w-full sm:w-auto gap-2">
                      <SiWhatsapp size={16} className="text-[#25D366]" />
                      Chat on WhatsApp
                    </Button>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-primary text-white overflow-hidden relative">
          {/* Decorative rings */}
          <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full border-[20px] border-white/10"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full border-[10px] border-white/10"></div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-white/80 font-semibold tracking-wider uppercase mb-3 text-sm">Get in touch</h2>
                <h3 className="text-4xl font-bold mb-6">Ready to streamline your operations?</h3>
                <p className="text-lg text-white/90 mb-10 leading-relaxed max-w-md">
                  Send us a message today to schedule your free consultation. Discover how our administrative hubs can save you time and money.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/70">Call us directly</p>
                      <p className="font-semibold text-lg">+234 813 834 4154</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <MessageSquare className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/70">Email support</p>
                      <a href="mailto:info@opadaadminhubs.com" className="font-semibold text-lg hover:underline underline-offset-2" data-testid="link-email">info@opadaadminhubs.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <Building2 className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/70">Location</p>
                      <p className="font-semibold text-lg">Abuja, FCT, Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-2xl text-slate-900">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Your Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="bg-slate-50 border-slate-200" {...field} data-testid="input-name" />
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
                            <FormLabel className="text-slate-700">Company Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Acme Ltd" className="bg-slate-50 border-slate-200" {...field} data-testid="input-company" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700">Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" className="bg-slate-50 border-slate-200" {...field} data-testid="input-email" />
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
                          <FormLabel className="text-slate-700">Phone / WhatsApp <span className="text-slate-400 font-normal">(optional)</span></FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+234 800 000 0000" className="bg-slate-50 border-slate-200" {...field} data-testid="input-phone" />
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
                          <FormLabel className="text-slate-700">Service you're interested in</FormLabel>
                          <FormControl>
                            <select
                              {...field}
                              data-testid="select-service"
                              className="w-full h-10 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors appearance-none cursor-pointer"
                            >
                              <option value="" disabled>Select a service…</option>
                              {SERVICE_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your administrative needs..." 
                              className="min-h-[120px] bg-slate-50 border-slate-200 resize-none" 
                              {...field} 
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button type="submit" size="lg" className="w-full rounded-full gap-2" data-testid="button-submit-contact">
                      <SiWhatsapp size={18} />
                      Send via WhatsApp
                    </Button>
                    <p className="text-center text-xs text-slate-400">Your details will open as a pre-filled WhatsApp message ready to send.</p>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </section>

        {/* Referral Section */}
        <section className="py-20 bg-slate-50 border-t border-slate-100">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                <Gift size={30} className="text-primary" />
              </div>

              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                Know a business that needs this?
              </h3>
              <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto leading-relaxed">
                If Opada Admin Hubs has made a difference in how you run your business, share it with a colleague. Help them reclaim their time too.
              </p>

              {/* Referral message preview card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-8 text-left shadow-sm max-w-xl mx-auto">
                <div className="flex items-center gap-2 mb-3">
                  <SiWhatsapp size={16} className="text-[#25D366]" />
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ready-to-send message</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "Hey! I've been using Opada Admin Hubs for my office admin and it's been a game changer. They handle scheduling, emails, documents, and more — professionally. If you want to free up your time and run a tighter operation, check them out. WhatsApp: +234 906 158 3551 or visit opadaadminhubs.com"
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent("Hey! I've been using Opada Admin Hubs for my office admin and it's been a game changer. They handle scheduling, emails, documents, and more — professionally. If you want to free up your time and run a tighter operation, check them out. WhatsApp: +234 906 158 3551 or visit opadaadminhubs.com")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-referral-whatsapp"
                >
                  <Button className="rounded-full px-6 gap-2 bg-[#25D366] hover:bg-[#1da855] text-white w-full sm:w-auto">
                    <SiWhatsapp size={16} />
                    Share on WhatsApp
                  </Button>
                </a>

                <Button
                  variant="outline"
                  className="rounded-full px-6 gap-2"
                  data-testid="button-referral-copy"
                  onClick={() => {
                    navigator.clipboard.writeText("Hey! I've been using Opada Admin Hubs for my office admin and it's been a game changer. They handle scheduling, emails, documents, and more — professionally. If you want to free up your time and run a tighter operation, check them out. WhatsApp: +234 906 158 3551 or visit opadaadminhubs.com");
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2500);
                  }}
                >
                  {copied ? (
                    <><Check size={15} className="text-green-600" /> Copied!</>
                  ) : (
                    <><Copy size={15} /> Copy message</>
                  )}
                </Button>

                <a
                  href="mailto:?subject=You%20should%20try%20Opada%20Admin%20Hubs&body=Hey!%20I've%20been%20using%20Opada%20Admin%20Hubs%20for%20my%20office%20admin%20and%20it%27s%20been%20a%20game%20changer.%20They%20handle%20scheduling%2C%20emails%2C%20documents%2C%20and%20more%20%E2%80%94%20professionally.%20If%20you%20want%20to%20free%20up%20your%20time%20and%20run%20a%20tighter%20operation%2C%20check%20them%20out.%20WhatsApp%3A%20%2B234%20906%20158%203551%20or%20visit%20opadaadminhubs.com"
                  data-testid="link-referral-email"
                >
                  <Button variant="outline" className="rounded-full px-6 gap-2 w-full sm:w-auto">
                    <Share2 size={15} />
                    Share via Email
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
        {/* Main footer grid */}
        <div className="container mx-auto px-4 md:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm tracking-tighter">OH</div>
              <span className="font-bold text-white text-lg">Opada Admin Hubs</span>
            </div>
            <p className="text-sm leading-relaxed mb-5 text-slate-400">
              Professional administrative outsourcing for Nigerian businesses. Based in Abuja, serving the nation.
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { icon: SiInstagram, label: "Instagram", color: "hover:text-pink-400" },
                { icon: FaLinkedin,  label: "LinkedIn",  color: "hover:text-sky-400" },
                { icon: SiX,         label: "X",         color: "hover:text-white" },
                { icon: SiFacebook,  label: "Facebook",  color: "hover:text-blue-400" },
                { icon: SiTiktok,    label: "TikTok",    color: "hover:text-white" },
              ].map(({ icon: Icon, label, color }) => (
                <a key={label} href="#" aria-label={label} data-testid={`link-social-${label.toLowerCase()}`}
                  className={`w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500 transition-colors duration-200 ${color} hover:bg-slate-700`}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services col */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {["Administrative Support", "Secretarial Services", "Business Support", "HR & Recruitment", "Bookkeeping & Finance", "Document Preparation"].map((s) => (
                <li key={s}>
                  <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors text-left">{s}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company col */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => scrollToSection('pricing')} className="hover:text-white transition-colors">Pricing</button></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog & Resources</Link></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contact</button></li>
              <li><button onClick={() => setBookingOpen(true)} className="hover:text-white transition-colors">Book Consultation</button></li>
            </ul>
          </div>

          {/* Contact col */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={15} className="mt-0.5 text-primary shrink-0" />
                <a href="tel:+2348138344154" className="hover:text-white transition-colors">+234 906 158 3551</a>
              </li>
              <li className="flex items-start gap-2">
                <MessageSquare size={15} className="mt-0.5 text-primary shrink-0" />
                <a href="https://wa.me/2348138344154" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp us</a>
              </li>
              <li className="flex items-start gap-2">
                <FileText size={15} className="mt-0.5 text-primary shrink-0" />
                <a href="mailto:info@opadaadminhubs.com" className="hover:text-white transition-colors break-all">info@opadaadminhubs.com</a>
              </li>
              <li className="flex items-start gap-2">
                <Building2 size={15} className="mt-0.5 text-primary shrink-0" />
                <span>Abuja, Federal Capital Territory, Nigeria</span>
              </li>
            </ul>
            <div className="mt-6">
              <Button
                size="sm"
                className="rounded-full text-xs px-5"
                onClick={() => setBookingOpen(true)}
              >
                Book Free Consultation
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 py-6">
          <div className="container mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Opada Admin Hubs. All rights reserved.</p>
            <p>Powered by <span className="text-slate-300">Opada Technology Company</span></p>
            <div className="flex items-center gap-4">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} initialPlan={bookingPlan} />

      {/* Sticky Mobile CTA */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-slate-200 px-4 py-3 flex items-center gap-3 shadow-2xl"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: showMobileCTA ? 0 : 100, opacity: showMobileCTA ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-800">Ready to delegate your admin?</p>
          <p className="text-xs text-slate-400">Free consultation — no commitment</p>
        </div>
        <Button
          size="sm"
          className="rounded-full px-5 shrink-0"
          onClick={() => setBookingOpen(true)}
        >
          Book Now
        </Button>
        <a
          href="https://wa.me/2348138344154"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center shrink-0"
        >
          <SiWhatsapp size={18} className="text-white" />
        </a>
      </motion.div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/2348138344154"
        target="_blank"
        rel="noopener noreferrer"
        data-testid="button-whatsapp-float"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white pl-4 pr-5 py-3 rounded-full shadow-lg shadow-green-500/30 font-semibold text-sm"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
      >
        <SiWhatsapp size={20} />
        Chat with us
      </motion.a>
    </div>
  );
}
