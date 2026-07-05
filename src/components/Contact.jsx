import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';

export default function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('idle');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setStatusType('idle');

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    if (!publicKey || !serviceId || !templateId) {
      setStatusType('error');
      setStatusMessage('Email delivery is not configured yet. Please add your EmailJS credentials in the environment settings.');
      return;
    }

    try {
      setIsSubmitting(true);
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatusType('success');
      setStatusMessage('Message sent successfully! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error);
      setStatusType('error');
      setStatusMessage('Sorry, something went wrong. Please email me directly at rukhsathossain2811@gmail.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-24 px-6 lg:px-12 bg-surface-light/30 dark:bg-surface-dark/30 backdrop-blur-sm border-t border-gray-200/50 dark:border-gray-800/50" id="contact">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Connect</span></h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            I'm currently available for freelance projects and open to new opportunities. Feel free to reach out to me directly or send a message below!
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.a
              className="w-full group"
              href="mailto:rukhsathossain2811@gmail.com"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center p-6 rounded-2xl bg-white dark:bg-[#110a1f] border border-gray-100 dark:border-gray-800 shadow-xl shadow-purple-900/5 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <i className="fa-regular fa-envelope text-2xl text-purple-600 dark:text-purple-400"></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Email Me</h3>
                  <p className="text-gray-600 dark:text-gray-400 break-all group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">rukhsathossain2811@gmail.com</p>
                </div>
              </div>
            </motion.a>
            <motion.a
              className="w-full group"
              href="tel:+1234567890"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center p-6 rounded-2xl bg-white dark:bg-[#110a1f] border border-gray-100 dark:border-gray-800 shadow-xl shadow-purple-900/5 hover:border-pink-500/50 hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-pink-100 dark:bg-pink-900/20 flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <i className="fa-solid fa-phone text-2xl text-pink-600 dark:text-pink-400"></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Call Me</h3>
                  <p className="text-gray-600 dark:text-gray-400 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">+8801736093199</p>
                </div>
              </div>
            </motion.a>
            <motion.a
              className="w-full group"
              href="https://wa.me/1234567890"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center p-6 rounded-2xl bg-white dark:bg-[#110a1f] border border-gray-100 dark:border-gray-800 shadow-xl shadow-purple-900/5 hover:border-green-500/50 hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <i className="fa-brands fa-whatsapp text-3xl text-green-600 dark:text-green-400"></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">WhatsApp</h3>
                  <p className="text-gray-600 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">Chat on WhatsApp</p>
                </div>
              </div>
            </motion.a>
            <motion.div
              className="flex items-center p-6 rounded-2xl bg-white dark:bg-[#110a1f] border border-gray-100 dark:border-gray-800 shadow-xl shadow-purple-900/5 hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <i className="fa-solid fa-share-nodes text-2xl text-blue-600 dark:text-blue-400"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Social Profiles</h3>
                <div className="flex items-center gap-4">
                  <a className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-300" href="https://www.facebook.com/rukhsat.ruksathossain/" title="Facebook" target="_blank" rel="noreferrer">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                  <a className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-blue-500 hover:text-white transition-all duration-300" href="https://www.linkedin.com/in/rukhsat-hossain-jim/" title="LinkedIn" target="_blank" rel="noreferrer">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                  <a className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all duration-300" href="https://github.com/Jim2811" title="GitHub" target="_blank" rel="noreferrer">
                    <i className="fa-brands fa-github"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div
            className="bg-white dark:bg-[#110a1f] p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl shadow-purple-900/5 relative overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h3>
            <form ref={formRef} className="space-y-5 relative z-10" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="name">Name</label>
                <input
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600"
                  id="name"
                  placeholder="Your Name"
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="email">Email</label>
                <input
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600"
                  id="email"
                  placeholder="your.email@example.com"
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="message">Message</label>
                <textarea
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600 resize-none h-32"
                  id="message"
                  placeholder="How can I help you?"
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              {statusMessage && (
                <p className={`text-sm ${statusType === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {statusMessage}
                </p>
              )}
              <motion.button
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-center shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:opacity-90 transition-all duration-300 transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                type="submit"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                transition={{ type: "spring", stiffness: 300 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <i className="fa-regular fa-paper-plane ml-2"></i>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}