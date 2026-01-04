import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-white relative">
      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="bg-ios-bg rounded-[40px] p-8 md:p-16 shadow-inner overflow-hidden relative">
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-ios-pink/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-ios-text mb-4">Ready to start?</h2>
            <p className="text-ios-subtext">Tell us about your project. We'll get back to you within 24 hours.</p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6 max-w-lg mx-auto">
            <div>
              <input
                type="text"
                placeholder="Name"
                required
                value={formState.name}
                onChange={e => setFormState({ ...formState, name: e.target.value })}
                className="w-full bg-white border-none p-4 rounded-xl shadow-sm text-ios-text placeholder-gray-400 focus:ring-2 focus:ring-ios-pink/20 transition-all"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                required
                value={formState.email}
                onChange={e => setFormState({ ...formState, email: e.target.value })}
                className="w-full bg-white border-none p-4 rounded-xl shadow-sm text-ios-text placeholder-gray-400 focus:ring-2 focus:ring-ios-pink/20 transition-all"
              />
            </div>
            <div>
              <textarea
                rows={4}
                placeholder="Tell us a bit about your idea..."
                required
                value={formState.message}
                onChange={e => setFormState({ ...formState, message: e.target.value })}
                className="w-full bg-white border-none p-4 rounded-xl shadow-sm text-ios-text placeholder-gray-400 focus:ring-2 focus:ring-ios-pink/20 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting' || status === 'success'}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 shadow-lg ${status === 'success' ? 'bg-green-500' : 'bg-ios-text hover:shadow-xl hover:-translate-y-1 active:scale-95'
                }`}
            >
              {status === 'submitting' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};