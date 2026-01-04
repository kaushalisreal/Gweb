import React from 'react';
import { Check } from './Icons';

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  onSelect: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({ title, price, description, features, isPopular, onSelect }) => {
  return (
    <div className={`relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full ${isPopular
      ? 'bg-ios-text text-white shadow-2xl shadow-gray-900/20'
      : 'bg-white text-ios-text border border-gray-200 shadow-sm hover:shadow-xl'
      }`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-ios-pink to-ios-pinkLight text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
          MOST POPULAR
        </div>
      )}

      <div className="mb-8">
        <h3 className={`text-xl font-semibold mb-2 ${isPopular ? 'text-gray-200' : 'text-gray-500'}`}>{title}</h3>
        <div className="flex items-baseline">
          <span className="text-4xl font-bold tracking-tight">{price}</span>
        </div>
        <p className={`mt-4 text-sm leading-relaxed ${isPopular ? 'text-gray-400' : 'text-gray-500'}`}>
          {description}
        </p>
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <Check className={`w-5 h-5 mr-3 shrink-0 ${isPopular ? 'text-ios-pink' : 'text-ios-text'}`} />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={onSelect}
        className={`w-full py-4 rounded-2xl font-medium text-sm transition-all duration-200 active:scale-95 ${isPopular
          ? 'bg-white text-black hover:bg-gray-100'
          : 'bg-black text-white hover:bg-gray-800'
          }`}
      >
        Choose {title}
      </button>
    </div>
  );
};

export const Pricing: React.FC = () => {
  const handleSelect = (plan: string) => {
    // Scroll to contact
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-32 bg-ios-bg relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] bg-gradient-to-tr from-white to-gray-100 rounded-full blur-3xl -z-10 opacity-70" />

      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-ios-text mb-6 tracking-tight">Simple, transparent pricing.</h2>
          <p className="text-xl text-ios-subtext">Choose the plan that fits your ambition.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          <PricingCard
            title="Essential"
            price="$1,999"
            description="Perfect for startups and small businesses needing a professional digital footprint."
            features={[
              "Custom Landing Page",
              "Mobile Responsive Design",
              "Contact Form Integration",
              "SEO Basics Setup",
              "1 Week Delivery",
              "1 Month Support"
            ]}
            onSelect={() => handleSelect('Essential')}
          />
          <PricingCard
            title="Professional"
            price="$4,999"
            description="A complete digital solution for growing businesses requiring more complexity."
            isPopular={true}
            features={[
              "Up to 5 Unique Pages",
              "CMS Integration (Content Management)",
              "Advanced Animations & Interactions",
              "Advanced SEO & Analytics",
              "Newsletter Integration",
              "3 Weeks Delivery",
              "3 Months Support"
            ]}
            onSelect={() => handleSelect('Professional')}
          />
          <PricingCard
            title="Visionary"
            price="Custom"
            description="For enterprises needing bespoke functionality, custom backends, or 3D experiences."
            features={[
              "Unlimited Pages",
              "Custom Web App Functionality",
              "3D Assets & WebGL",
              "User Authentication System",
              "E-commerce Functionality",
              "Priority Support 24/7",
              "Dedicated Account Manager"
            ]}
            onSelect={() => handleSelect('Visionary')}
          />
        </div>
      </div>
    </section>
  );
};