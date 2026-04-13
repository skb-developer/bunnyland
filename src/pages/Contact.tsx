import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Get in <span className="text-bunny-pink">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Have questions? We'd love to hear from you. Reach out to us and start your child's journey today!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bunny-blue/5 p-10 md:p-16 rounded-[3rem] shadow-xl shadow-bunny-blue/5 border border-bunny-blue/10"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-12"
              >
                <div className="bg-bunny-green w-24 h-24 rounded-full flex items-center justify-center mx-auto text-white shadow-xl">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900">Message Sent!</h2>
                <p className="text-xl text-gray-600">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-bunny-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-bunny-blue/90 transition-all"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-lg font-bold text-gray-700 ml-2">Parent's Name</label>
                    <input
                      required
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-white px-6 py-4 rounded-2xl border border-bunny-blue/20 focus:outline-none focus:ring-2 focus:ring-bunny-blue/50 transition-all text-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-lg font-bold text-gray-700 ml-2">Child's Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Doe"
                      className="w-full bg-white px-6 py-4 rounded-2xl border border-bunny-blue/20 focus:outline-none focus:ring-2 focus:ring-bunny-blue/50 transition-all text-lg"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-lg font-bold text-gray-700 ml-2">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white px-6 py-4 rounded-2xl border border-bunny-blue/20 focus:outline-none focus:ring-2 focus:ring-bunny-blue/50 transition-all text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-lg font-bold text-gray-700 ml-2">Phone Number</label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full bg-white px-6 py-4 rounded-2xl border border-bunny-blue/20 focus:outline-none focus:ring-2 focus:ring-bunny-blue/50 transition-all text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-lg font-bold text-gray-700 ml-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full bg-white px-6 py-4 rounded-2xl border border-bunny-blue/20 focus:outline-none focus:ring-2 focus:ring-bunny-blue/50 transition-all text-lg resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-bunny-pink text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-bunny-pink/90 transition-all shadow-xl shadow-bunny-pink/20 flex items-center justify-center group"
                >
                  Send Message
                  <Send className="ml-3 h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-6 group">
                  <div className="bg-bunny-pink/10 p-4 rounded-2xl text-bunny-pink group-hover:bg-bunny-pink group-hover:text-white transition-all">
                    <MapPin className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Our Location</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      123 Bunny Lane, Playful District,<br />New Delhi, India - 110001
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-6 group">
                  <div className="bg-bunny-blue/10 p-4 rounded-2xl text-bunny-blue group-hover:bg-bunny-blue group-hover:text-white transition-all">
                    <Phone className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Call Us</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      +91 98765 43210<br />+91 11 2345 6789
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-6 group">
                  <div className="bg-bunny-yellow/20 p-4 rounded-2xl text-bunny-yellow-dark group-hover:bg-bunny-yellow group-hover:text-gray-900 transition-all">
                    <Mail className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Email Us</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      hello@bunnyland.edu<br />admissions@bunnyland.edu
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-6 group">
                  <div className="bg-bunny-green/10 p-4 rounded-2xl text-bunny-green group-hover:bg-bunny-green group-hover:text-white transition-all">
                    <Clock className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Working Hours</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      Mon - Fri: 8:00 AM - 4:00 PM<br />Sat: 9:00 AM - 1:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white aspect-video bg-gray-100 flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin className="h-16 w-16 text-bunny-pink mx-auto animate-bounce" />
                <p className="text-xl font-bold text-gray-500">Interactive Map Loading...</p>
              </div>
              <img 
                src="https://picsum.photos/seed/map/800/450?blur=2" 
                alt="Map background" 
                className="absolute inset-0 w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
