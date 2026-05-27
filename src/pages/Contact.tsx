import React from 'react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, MessageCircle, Globe, Users } from 'lucide-react';
import { mockApi } from '../lib/mockStore';

interface SectionVisibility {
  id: string;
  name: string;
  title: string;
  visible: boolean;
  page: string;
}

export function Contact() {
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    'contact-info': true,
    'contact-form': true,
    map: true,
    'contact-features': true,
    'contact-cta': true
  });

  // State for form inputs
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');

  // Handler to submit form data to WhatsApp
  const handleWhatsappSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappNumber = '+94774225570';

    // Construct the message body from the form inputs
    const message = `
*New Inquiry via Website Contact Form*

*Name:* ${formName}
*Email:* ${formEmail}
*Subject:* ${formSubject}

*Message:*
${formMessage}
    `.trim();

    // URL-encode the message
    const encodedMessage = encodeURIComponent(message);

    // Construct the full WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open the link in a new tab
    window.open(whatsappUrl, '_blank');

    // Clear the form after submission
    setFormName('');
    setFormEmail('');
    setFormSubject('');
    setFormMessage('');
  };

  useEffect(() => {
    const fetchSectionVisibility = async () => {
      try {
        const sections = await mockApi.getSectionVisibility('contact');
        const visibilityMap = sections.reduce((acc: Record<string, boolean>, section: SectionVisibility) => {
          acc[section.name] = section.visible;
          return acc;
        }, {});
        setVisibleSections(visibilityMap);
      } catch (error) {
        console.error('Failed to fetch section visibility:', error);
      }
    };

    fetchSectionVisibility();
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "+94 77 422 5570",
      description: "Monday to Friday, 9:00 AM - 6:00 PM"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@impactacademy.com",
      description: "We'll respond within 24 hours"
    },
    {
      icon: MapPin,
      title: "Location",
      details: "122/1, Hakmana Road",
      description: "Deiyandara, (Matara)"
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock assistance for our students"
    },
    {
      icon: MessageCircle,
      title: "Quick Response",
      description: "Get answers to your queries within 24 hours"
    },
    {
      icon: Globe,
      title: "Islandwide Reach",
      description: "Supporting students from over 25 districts"
    },
    {
      icon: Users,
      title: "Dedicated Team",
      description: "Expert staff ready to help you succeed"
    }
  ];

  return (
    <main className="bg-white">
      {/* Hero Section */}
      {visibleSections['contact-info'] && (
      <div className="bg-[#002147] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Have questions about our courses? We're here to help you start your
              English learning journey.
            </p>
          </motion.div>
        </div>
      </div>
      )}

      {/* Contact Information */}
      {visibleSections['contact-info'] && (
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
              >
                <div className="bg-[#002147] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <info.icon className="h-8 w-8 text-[#002147]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{info.title}</h3>
                <p className="text-[#002147] font-medium mb-2">{info.details}</p>
                <p className="text-gray-600">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* Contact Form and Map */}
      {(visibleSections['contact-form'] || visibleSections.map) && (
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
              <form onSubmit={handleWhatsappSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#002147] focus:border-[#002147]"
                    placeholder="John Doe"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#002147] focus:border-[#002147]"
                    placeholder="john@example.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#002147] focus:border-[#002147]"
                    placeholder="How can we help?"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#002147] focus:border-[#002147]"
                    rows={4}
                    placeholder="Your message here..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#002147] text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send via WhatsApp
                </button>
              </form>
            </motion.div>

            {/* <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <h2 className="text-2xl font-semibold mb-6">Visit Our Office</h2>
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-[#002147] mr-3" />
                  <span>122/1, Hakmana Road, Deiyandara, Matara</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-6 w-6 text-[#002147] mr-3" />
                  <span>Monday - Friday: 9:00 AM - 6:00 PM</span>
                </div>
              </div>
              <div className="w-full h-64 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.492161006588!2d80.5534!3d5.9485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwNTYnNTQuNiJOIDgwwrAzMycxMi4yIkU!5e0!3m2!1sen!2slk!4v1631234567890!5m2!1sen!2slk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div> */}
          </div>
        </div>
      </div>
      )}

      {/* Features */}
      {visibleSections['contact-features'] && (
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-[#002147] bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-[#002147]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* CTA Section */}
      {visibleSections['contact-cta'] && (
      <div className="bg-[#002147] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-[#F2CF1D] mb-8 text-lg">
              Book a free consultation with our academic advisors
            </p>
            <button className="bg-white text-[#002147] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#F2CF1D] transition-colors">
              Schedule a Call
            </button>
          </motion.div>
        </div>
      </div>
      )}
    </main>
  );
}