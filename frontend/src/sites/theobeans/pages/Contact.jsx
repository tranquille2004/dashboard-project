import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook } from 'lucide-react';
import { siteData } from '../data/mock';
import { useLanguage } from '../context/LanguageContext';
import { IMG } from '@/utils/imageHelper';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const API = process.env.REACT_APP_BACKEND_URL + '/api';
      const fullName = `${formData.firstName} ${formData.lastName}`.trim() || formData.email;
      const res = await fetch(`${API}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          site: 'theobeans',
          name: fullName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message || ''
        })
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-16 bg-[#F5EDE0]">
      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-cover bg-center py-32 md:py-40 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(109, 76, 65, 0.70), rgba(109, 76, 65, 0.70)), url(${IMG('/api/images/contact/contact-hero.jpg')})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#6D4C41'
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-[0.3em] text-white">
            {t.contact.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-light text-gray-900 mb-6">
                  Theo Beans Export
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t.contact.firstName}
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6D4C41] focus:border-transparent transition-all"
                        data-testid="contact-firstname-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t.contact.lastName}
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6D4C41] focus:border-transparent transition-all"
                        data-testid="contact-lastname-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.contact.email} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6D4C41] focus:border-transparent transition-all"
                      data-testid="contact-email-input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.contact.phone} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6D4C41] focus:border-transparent transition-all"
                      data-testid="contact-phone-input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.contact.message}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6D4C41] focus:border-transparent transition-all resize-none"
                      data-testid="contact-message-input"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-[#6D4C41] text-white py-3 rounded-lg hover:bg-[#3E2723] transition-colors font-light tracking-wide shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                    data-testid="contact-submit-button"
                  >
                    {status === 'submitting' ? '...' : t.contact.send}
                  </button>

                  {status === 'success' && (
                    <p className="text-green-700 text-sm text-center bg-green-50 p-3 rounded-lg" data-testid="contact-success-message">
                      ✓ {t.contact.successMessage || 'Message sent successfully. We will reply soon.'}
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="text-red-700 text-sm text-center bg-red-50 p-3 rounded-lg" data-testid="contact-error-message">
                      {t.contact.errorMessage || 'An error occurred. Please try again or contact us by email.'}
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Photo Gallery */}
              <div className="grid grid-cols-2 gap-4">
                {siteData.contact.images.map((img, index) => (
                  <div key={index} className="rounded-lg overflow-hidden shadow-md aspect-square">
                    <img
                      src={IMG(img)}
                      alt={`Contact ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy" style={{ opacity: 1 }}
                    />
                  </div>
                ))}
              </div>

              {/* Contact Details */}
              <div className="bg-gray-50 p-8 rounded-lg space-y-6 shadow-md">
                <div className="flex items-start space-x-4">
                  <Mail className="text-[#6D4C41] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-gray-900 mb-1">Email</p>
                    <a
                      href={`mailto:${siteData.contact.email}`}
                      className="text-gray-700 hover:text-[#6D4C41] transition-colors"
                    >
                      {siteData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="text-[#6D4C41] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-gray-900 mb-1">{t.contact.phone}</p>
                    <a
                      href={`tel:${siteData.contact.phone}`}
                      className="text-gray-700 hover:text-[#6D4C41] transition-colors"
                    >
                      {siteData.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#6D4C41] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-gray-900 mb-1">{t.contact.address}</p>
                    <p className="text-gray-700">{siteData.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Facebook className="text-[#6D4C41] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-gray-900 mb-1">{t.contact.facebook}</p>
                    <a
                      href={`https://${siteData.contact.facebook}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:text-[#6D4C41] transition-colors"
                    >
                      {siteData.contact.facebook}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
