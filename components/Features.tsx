import React from 'react';
import { Zap, Shield, Globe, ArrowRight } from './Icons';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => (
  <div
    className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-gray-200/30 transition-all duration-500 hover:-translate-y-1 group"
    style={{ animationDelay: delay }}
  >
    <div className="w-12 h-12 rounded-2xl bg-gray-50 text-ios-text flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-ios-pink/10 group-hover:text-ios-pink transition-all duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3 text-ios-text">{title}</h3>
    <p className="text-ios-subtext leading-relaxed mb-6">{description}</p>
    <div className="flex items-center text-sm font-medium text-ios-text group-hover:text-ios-pink transition-colors">
      Learn more <ArrowRight className="ml-1 w-4 h-4" />
    </div>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="process" className="py-32 bg-white relative">
      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-ios-text mb-6 tracking-tight">
            Designed for <br />
            <span className="text-gray-400">modern growth.</span>
          </h2>
          <p className="text-xl text-ios-subtext max-w-xl">
            We don't just build websites; we build comprehensive digital systems designed to scale with your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Zap size={24} />}
            title="Blazing Fast"
            description="Optimized for speed with 99+ Lighthouse scores. We use the latest tech stack to ensure your customers never wait."
            delay="0s"
          />
          <FeatureCard
            icon={<Shield size={24} />}
            title="Secure by Default"
            description="Enterprise-grade security implementation. Your data and your customer's data are protected with industry standards."
            delay="0.1s"
          />
          <FeatureCard
            icon={<Globe size={24} />}
            title="Global Scale"
            description="Content Delivery Networks ensure your site loads instantly, whether your customer is in New York or Tokyo."
            delay="0.2s"
          />
        </div>
      </div>
    </section>
  );
};