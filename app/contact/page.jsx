'use client';

import { useState } from 'react';
import { submitToWhatsApp } from '../utils/whatsapp';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phoneNumber || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }

    submitToWhatsApp(formData);
    
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        subject: '',
        message: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="pt-20 md:pt-32 pb-16">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dw-charcoal mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-dw-olive max-w-2xl mx-auto">
            Questions? Feedback? Let us know how we can help. We're here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-dw-light p-8 rounded-xl border border-dw-sand text-center">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold text-dw-charcoal mb-2">WhatsApp</h3>
            <p className="text-dw-olive mb-6">
              Message us directly for instant support. Available 24/7.
            </p>
            <a
              href="https://wa.me/2348109999754"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              Open WhatsApp
            </a>
          </div>

          <div className="bg-dw-light p-8 rounded-xl border border-dw-sand text-center">
            <div className="text-5xl mb-4">📞</div>
            <h3 className="text-2xl font-bold text-dw-charcoal mb-2">Call Us</h3>
            <p className="text-dw-olive mb-6">
              Speak directly with our support team. Mon-Fri, 9am-6pm.
            </p>
            <a href="tel:+2348109999754" className="btn-primary inline-block">
              08109999754
            </a>
          </div>

          <div className="bg-dw-light p-8 rounded-xl border border-dw-sand text-center">
            <div className="text-5xl mb-4">✉️</div>
            <h3 className="text-2xl font-bold text-dw-charcoal mb-2">Email</h3>
            <p className="text-dw-olive mb-6">
              Send us an email. We'll respond within 24 hours.
            </p>
            <a href="mailto:support@digitalworks.ng" className="btn-primary inline-block">
              support@digitalworks.ng
            </a>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-dw-charcoal mb-8 text-center">
            Send Us a Message
          </h2>

          <div className="bg-dw-light p-8 md:p-10 rounded-xl shadow-sm border border-dw-sand">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-dw-forest text-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                  ✓
                </div>
                <h2 className="text-2xl font-bold text-dw-charcoal mb-2">Message Sent!</h2>
                <p className="text-dw-olive">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="+234 XXX XXX XXXX"
                    required
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  >
                    <option value="">Select a subject...</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Support">Support</option>
                    <option value="Complaint">Complaint</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Partnership">Partnership Inquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what's on your mind..."
                    required
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10 resize-none"
                    rows="5"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-4 text-lg font-bold"
                >
                  Send Message via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-dw-charcoal mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            <details className="bg-dw-light p-6 rounded-lg border border-dw-sand cursor-pointer group">
              <summary className="font-bold text-dw-charcoal flex items-center justify-between">
                How long does it take to find a worker?
                <span className="text-2xl group-open:rotate-180 transition">▶</span>
              </summary>
              <p className="text-dw-olive mt-4 text-sm">
                Typically within 24 hours. Once we receive your request, we review it and match you with a verified worker who matches your needs. Then you'll discuss details directly.
              </p>
            </details>

            <details className="bg-dw-light p-6 rounded-lg border border-dw-sand cursor-pointer group">
              <summary className="font-bold text-dw-charcoal flex items-center justify-between">
                How are workers verified?
                <span className="text-2xl group-open:rotate-180 transition">▶</span>
              </summary>
              <p className="text-dw-olive mt-4 text-sm">
                All workers go through a verification process that includes background checks, skills assessment, and reference verification. We want to ensure everyone is trustworthy and qualified.
              </p>
            </details>

            <details className="bg-dw-light p-6 rounded-lg border border-dw-sand cursor-pointer group">
              <summary className="font-bold text-dw-charcoal flex items-center justify-between">
                How are payments handled?
                <span className="text-2xl group-open:rotate-180 transition">▶</span>
              </summary>
              <p className="text-dw-olive mt-4 text-sm">
                Payments are handled directly between you and the worker. We recommend discussing and agreeing on rates before work begins. Payment protection is part of our service.
              </p>
            </details>

            <details className="bg-dw-light p-6 rounded-lg border border-dw-sand cursor-pointer group">
              <summary className="font-bold text-dw-charcoal flex items-center justify-between">
                What if I'm not satisfied with the work?
                <span className="text-2xl group-open:rotate-180 transition">▶</span>
              </summary>
              <p className="text-dw-olive mt-4 text-sm">
                We have a dispute resolution process. Contact us directly if there's an issue. We work to find a fair solution for both parties.
              </p>
            </details>

            <details className="bg-dw-light p-6 rounded-lg border border-dw-sand cursor-pointer group">
              <summary className="font-bold text-dw-charcoal flex items-center justify-between">
                Is there a service fee?
                <span className="text-2xl group-open:rotate-180 transition">▶</span>
              </summary>
              <p className="text-dw-olive mt-4 text-sm">
                We keep fees minimal. The price you agree with the worker is the price you pay. No hidden charges. We're focused on fair work and fair pay.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
