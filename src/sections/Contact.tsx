import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  User,
  Package,
  FileText,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { whatsappLink } from '@/lib/whatsapp';

const CONTACTS = [
  { icon: Phone, label: 'Phone', value: '+91 99432 69660', href: 'tel:+919943269660' },
  { icon: MessageSquare, label: 'WhatsApp', value: '+91 82708 39507', href: whatsappLink(), external: true },
  { icon: Mail, label: 'Email', value: 'sharmilaleafware@gmail.com', href: 'mailto:sharmilaleafware@gmail.com' },
  { icon: Instagram, label: 'Instagram', value: '@sharmilaleafware', href: 'https://instagram.com/sharmilaleafware', external: true },
];

const INQUIRY_TYPES = [
  'Wholesale / Bulk Purchase',
  'Export & International Partnership',
  'Retail Purchase Inquiry',
  'Custom Size / OEM Manufacturing',
  'General Question',
];

const PRODUCT_OPTIONS = [
  'All Products / Full Range',
  'Round Areca Leaf Plates',
  'Square Areca Leaf Plates',
  'Areca Leaf Bowls',
  'Heart Shape Bowls',
  'Oval Areca Plates',
  'Areca Leaf Containers',
  'Wooden Cutlery',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: INQUIRY_TYPES[0],
    product: PRODUCT_OPTIONS[0],
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const constructWhatsAppMessage = () => {
    const text =
      `*NEW CONTACT ENQUIRY - SHARMILA LEAFWARE*\n` +
      `--------------------------------\n` +
      `*Name:* ${formData.name || 'Not provided'}\n` +
      `*Phone:* ${formData.phone || 'Not provided'}\n` +
      `*Email:* ${formData.email || 'Not provided'}\n` +
      `*Inquiry Type:* ${formData.inquiryType}\n` +
      `*Product:* ${formData.product}\n` +
      (formData.message.trim() ? `*Message:* ${formData.message}\n` : '') +
      `--------------------------------\n` +
      `Sent via Sharmila Leafware Website Contact Form`;
    return text;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setError('Please fill in your Name, Phone Number, and Email Address.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      inquiryType: INQUIRY_TYPES[0],
      product: PRODUCT_OPTIONS[0],
      message: '',
    });
    setSubmitted(false);
    setError('');
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 overflow-hidden bg-[#FAF3E8]">
      {/* Decorative leaf blur shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1F4D36]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C8A45D]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-padding relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Contact Us"
          title={
            <>
              Let's Start a <span className="gold-text">Conversation</span>
            </>
          }
          subtitle="Whether you're a distributor, exporter, hotel, retailer, or event planner — send us a message or reach out directly."
        />

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form Card (First on mobile & 7 columns on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 order-1 lg:order-2 p-6 sm:p-8 lg:p-10 rounded-[28px] bg-white border border-[#1F4D36]/15 shadow-xl"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1F4D36]/10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#C8A45D]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8A45D]" />
                  Enquiry Form
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1F4D36] font-medium mt-1">
                  Send Us a Message
                </h3>
              </div>
            </div>

            {submitted ? (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1F4D36] flex items-center justify-center mb-4 border border-emerald-300 shadow-inner">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <h4 className="font-serif text-2xl font-medium text-[#1F4D36] mb-2">
                  Thank You, {formData.name}!
                </h4>
                <p className="font-sans text-sm text-[#475569] max-w-md mb-6 leading-relaxed">
                  Your inquiry regarding <strong className="text-[#1F4D36]">{formData.inquiryType}</strong> has been received. Our team will review your message and reply to <strong className="text-[#1F4D36]">{formData.email}</strong> within 24 hours.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                  <a
                    href={whatsappLink(constructWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-forest flex-1 justify-center bg-[#25D366] hover:bg-[#1EBE5B] border-[#25D366] text-white py-3.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send on WhatsApp Now</span>
                  </a>
                  <button
                    onClick={handleReset}
                    className="btn-secondary-forest flex-1 justify-center py-3.5"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-sans">
                    {error}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className="block font-sans text-xs font-semibold text-[#1F4D36] uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A45D]" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF3E8]/80 border border-[#1F4D36]/20 text-sm text-[#1F4D36] placeholder-[#475569]/60 focus:outline-none focus:border-[#C8A45D] focus:ring-1 focus:ring-[#C8A45D] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block font-sans text-xs font-semibold text-[#1F4D36] uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A45D]" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF3E8]/80 border border-[#1F4D36]/20 text-sm text-[#1F4D36] placeholder-[#475569]/60 focus:outline-none focus:border-[#C8A45D] focus:ring-1 focus:ring-[#C8A45D] transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-sans text-xs font-semibold text-[#1F4D36] uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A45D]" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ramesh@example.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF3E8]/80 border border-[#1F4D36]/20 text-sm text-[#1F4D36] placeholder-[#475569]/60 focus:outline-none focus:border-[#C8A45D] focus:ring-1 focus:ring-[#C8A45D] transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Inquiry Type */}
                  <div>
                    <label className="block font-sans text-xs font-semibold text-[#1F4D36] uppercase tracking-wider mb-1.5">
                      Inquiry Type
                    </label>
                    <div className="relative">
                      <HelpCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A45D]" />
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF3E8]/80 border border-[#1F4D36]/20 text-sm text-[#1F4D36] focus:outline-none focus:border-[#C8A45D] focus:ring-1 focus:ring-[#C8A45D] transition-all appearance-none cursor-pointer"
                      >
                        {INQUIRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Product Interest */}
                  <div>
                    <label className="block font-sans text-xs font-semibold text-[#1F4D36] uppercase tracking-wider mb-1.5">
                      Product Required
                    </label>
                    <div className="relative">
                      <Package className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A45D]" />
                      <select
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF3E8]/80 border border-[#1F4D36]/20 text-sm text-[#1F4D36] focus:outline-none focus:border-[#C8A45D] focus:ring-1 focus:ring-[#C8A45D] transition-all appearance-none cursor-pointer"
                      >
                        {PRODUCT_OPTIONS.map((prod) => (
                          <option key={prod} value={prod}>
                            {prod}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-sans text-xs font-semibold text-[#1F4D36] uppercase tracking-wider mb-1.5">
                    Your Message / Requirements
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-[#C8A45D]" />
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please share details such as quantity needed, target delivery date, or specific product sizes..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF3E8]/80 border border-[#1F4D36]/20 text-sm text-[#1F4D36] placeholder-[#475569]/60 focus:outline-none focus:border-[#C8A45D] focus:ring-1 focus:ring-[#C8A45D] transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary-forest w-full sm:w-auto flex-1 justify-center py-3.5"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappLink(constructWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-sans text-xs font-semibold uppercase tracking-wider text-[#1F4D36] bg-[#FAF3E8] border border-[#1F4D36]/30 hover:border-[#C8A45D] hover:bg-white transition-all shadow-sm shrink-0"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>

          {/* Contact Details Card (5 columns on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 order-2 lg:order-1 p-6 sm:p-8 lg:p-10 rounded-[28px] bg-white border border-[#1F4D36]/15 shadow-xl"
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1F4D36] mb-2 font-medium">
              Direct Contact Details
            </h3>
            <p className="font-sans text-sm text-[#475569] mb-6 font-light">
              We respond to all wholesale & export inquiries within 24 hours.
            </p>

            <div className="space-y-3.5">
              {CONTACTS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-3.5 rounded-[20px] bg-[#FAF3E8] border border-[#1F4D36]/10 hover:border-[#C8A45D] hover:bg-white transition-all duration-300 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#1F4D36]/20 flex items-center justify-center shrink-0 group-hover:border-[#C8A45D]">
                    <c.icon className="w-4 h-4 text-[#1F4D36]" strokeWidth={1.8} />
                  </div>
                  <div className="text-left overflow-hidden">
                    <p className="font-sans text-[10px] tracking-[0.2em] text-[#C8A45D] uppercase font-bold mb-0.5">
                      {c.label}
                    </p>
                    <p className="font-sans text-sm font-medium text-[#1F4D36] group-hover:text-[#C8A45D] transition-colors truncate">
                      {c.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Location & Hours */}
            <div className="space-y-3.5 mt-3.5">
              {/* Location */}
              <div className="p-3.5 rounded-[20px] bg-[#FAF3E8] border border-[#1F4D36]/10 text-left">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#1F4D36]/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#1F4D36]" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="font-sans text-[10px] tracking-[0.2em] text-[#C8A45D] uppercase font-bold mb-0.5">
                      Manufacturing Plant
                    </p>
                    <p className="font-sans text-sm font-light text-[#334155] leading-relaxed">
                      Mullakkadu, Thoothukudi,
                      <br />
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="p-3.5 rounded-[20px] bg-[#FAF3E8] border border-[#1F4D36]/10 flex items-center gap-4 text-left">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#1F4D36]/20 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#1F4D36]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-[0.2em] text-[#C8A45D] uppercase font-bold mb-0.5">
                    Business Hours
                  </p>
                  <p className="font-sans text-sm font-light text-[#334155]">
                    Mon–Sat: 9:00 AM – 6:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

