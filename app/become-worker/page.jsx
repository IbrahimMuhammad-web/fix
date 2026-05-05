'use client';

import { useState } from 'react';
import { submitToWhatsApp } from '../utils/whatsapp';

export default function BecomeWorker() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    location: '',
    age: '',
    skills: [],
    experience: '',
    availability: '',
    bankDetails: '',
    references: '',
    motivation: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const services = ['Cleaning', 'Laundry', 'Cooking', 'Home Assistance', 'Errands', 'Gardening', 'Delivery', 'Repairs'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter(s => s !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phoneNumber || formData.skills.length === 0) {
      alert('Please fill in all required fields');
      return;
    }

    const dataToSubmit = {
      ...formData,
      skills: formData.skills.join(', ')
    };

    submitToWhatsApp(dataToSubmit);
    
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        fullName: '',
        phoneNumber: '',
        email: '',
        location: '',
        age: '',
        skills: [],
        experience: '',
        availability: '',
        bankDetails: '',
        references: '',
        motivation: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="pt-20 md:pt-32 pb-32 md:pb-16">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-dw-charcoal mb-4">
              Become a Worker
            </h1>
            <p className="text-lg text-dw-olive">
              Join our network of skilled professionals earning halal income through honest work. Fair prices. Real opportunities. Your reputation matters.
            </p>
          </div>

          <div className="bg-dw-light p-8 md:p-10 rounded-xl shadow-sm border border-dw-sand">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-dw-forest text-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                  ✓
                </div>
                <h2 className="text-2xl font-bold text-dw-charcoal mb-2">Application Submitted!</h2>
                <p className="text-dw-olive">
                  Thank you for applying. We'll review your information and contact you within 48 hours to verify your details and get you started.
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
                    placeholder="Your full name"
                    required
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
                  <label htmlFor="email" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Email Address (Optional)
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
                  <label htmlFor="location" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Location / Area
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Area you serve in Abuja"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div>

                <div>
                  <label htmlFor="age" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Your age"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-dw-charcoal mb-3">
                    What Skills Do You Have? *
                  </label>
                  <div className="space-y-2">
                    {services.map((service) => (
                      <label key={service} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="skills"
                          value={service}
                          checked={formData.skills.includes(service)}
                          onChange={handleChange}
                          className="w-4 h-4 text-dw-forest border-dw-warm rounded focus:ring-dw-forest"
                        />
                        <span className="ml-2 text-dw-charcoal">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Years of Experience
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  >
                    <option value="">Select experience level...</option>
                    <option value="Less than 1 year">Less than 1 year</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="availability" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Availability
                  </label>
                  <select
                    id="availability"
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  >
                    <option value="">Select availability...</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Flexible">Flexible/As needed</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bankDetails" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Bank Details (Account Number & Bank Name)
                  </label>
                  <textarea
                    id="bankDetails"
                    name="bankDetails"
                    value={formData.bankDetails}
                    onChange={handleChange}
                    placeholder="Provide your account details for payments. Format: Account Name, Account Number, Bank Name"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10 resize-none"
                    rows="2"
                  />
                </div>

                <div>
                  <label htmlFor="references" className="block text-sm font-bold text-dw-charcoal mb-2">
                    References (Names & Phone Numbers)
                  </label>
                  <textarea
                    id="references"
                    name="references"
                    value={formData.references}
                    onChange={handleChange}
                    placeholder="Previous clients or employers who can vouch for your work quality and reliability"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10 resize-none"
                    rows="3"
                  />
                </div>

                <div>
                  <label htmlFor="motivation" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Why Do You Want to Join Digital Works?
                  </label>
                  <textarea
                    id="motivation"
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleChange}
                    placeholder="Tell us about yourself. What drives you? What are your goals?"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10 resize-none"
                    rows="4"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-4 text-lg font-bold"
                >
                  Submit Application via WhatsApp
                </button>

                <p className="text-xs text-dw-olive text-center">
                  By submitting, you agree to our terms of service and verification process. We'll be in touch within 48 hours.
                </p>
              </form>
            )}
          </div>

          <div className="mt-8 bg-dw-cream p-6 rounded-lg border border-dw-sand">
            <h3 className="font-bold text-dw-charcoal mb-3">What We Look For</h3>
            <ul className="space-y-2 text-sm text-dw-olive">
              <li>✓ Reliability and punctuality</li>
              <li>✓ Quality workmanship</li>
              <li>✓ Honest communication</li>
              <li>✓ Willingness to learn and improve</li>
              <li>✓ Fair pricing and respect for clients</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
