'use client';

import { useState } from 'react';
import { submitToWhatsApp } from '../utils/whatsapp';

export default function RequestWorker() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    location: '',
    serviceType: '',
    serviceDescription: '',
    preferredDate: '',
    additionalNotes: ''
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
    
    if (!formData.fullName || !formData.phoneNumber || !formData.serviceType) {
      alert('Please fill in all required fields');
      return;
    }

    submitToWhatsApp(formData);
    
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        fullName: '',
        phoneNumber: '',
        email: '',
        location: '',
        serviceType: '',
        serviceDescription: '',
        preferredDate: '',

        additionalNotes: ''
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
              Request a Worker
            </h1>
            <p className="text-lg text-dw-olive">
              Tell us what you need, and we'll find the right person for the job. It's simple, transparent, and fair.
            </p>
          </div>

          <div className="bg-dw-light p-8 md:p-10 rounded-xl shadow-sm border border-dw-sand">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-dw-forest text-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                  ✓
                </div>
                <h2 className="text-2xl font-bold text-dw-charcoal mb-2">Request Sent!</h2>
                <p className="text-dw-olive">
                  Your request has been sent to WhatsApp. We'll review it and find the perfect worker for you within 24 hours.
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
                    Location / Address
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Your address or area in Abuja"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div>

                <div>
                  <label htmlFor="serviceType" className="block text-sm font-bold text-dw-charcoal mb-2">
                    What Service Do You Need? *
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  >
                    <option value="">Select a service...</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Laundry">Laundry</option>
                    <option value="Cooking">Cooking</option>
                    <option value="Home Assistance">Home Assistance</option>
                    <option value="Errands">Errands</option>
                    <option value="Gardening">Gardening</option>
                    <option value="Delivery">Delivery</option>
                    <option value="Repairs">Repairs</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="serviceDescription" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Describe the Work
                  </label>
                  <textarea
                    id="serviceDescription"
                    name="serviceDescription"
                    value={formData.serviceDescription}
                    onChange={handleChange}
                    placeholder="Be specific. What exactly needs to be done? How long will it take?"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10 resize-none"
                    rows="4"
                  />
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div>

                {/* <div>
                  <label htmlFor="preferredTime" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div> */}

                {/* <div>
                  <label htmlFor="estimatedBudget" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Estimated Budget (Naira)
                  </label>
                  <input
                    type="number"
                    id="estimatedBudget"
                    name="estimatedBudget"
                    value={formData.estimatedBudget}
                    onChange={handleChange}
                    placeholder="5,000 - 50,000"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10"
                  />
                </div> */}

                <div>
                  <label htmlFor="additionalNotes" className="block text-sm font-bold text-dw-charcoal mb-2">
                    Anything Else?
                  </label>
                  <textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    value={formData.additionalNotes}
                    onChange={handleChange}
                    placeholder="Special instructions, preferences, or questions?"
                    className="w-full px-4 py-3 border border-dw-warm rounded-lg focus:outline-none focus:border-dw-forest focus:ring-2 focus:ring-dw-forest focus:ring-opacity-10 resize-none"
                    rows="3"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-4 text-lg font-bold"
                >
                  Send Request via WhatsApp
                </button>

                <p className="text-xs text-dw-olive text-center">
                  By submitting, you agree to our terms of service. We'll contact you within 24 hours.
                </p>
              </form>
            )}
          </div>

          <div className="mt-8 bg-dw-cream p-6 rounded-lg border border-dw-sand">
            <h3 className="font-bold text-dw-charcoal mb-3">How This Works</h3>
            <ul className="space-y-2 text-sm text-dw-olive">
              <li>✓ You submit your request</li>
              <li>✓ We verify and match you with a worker</li>
              <li>✓ You discuss details and agree on price</li>
              <li>✓ Payment is held safely until work is complete</li>
              <li>✓ You can leave a review to help others</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
