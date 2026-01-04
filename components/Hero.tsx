import React from 'react';
import { ChevronRight } from './Icons';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-ios-pink/5 to-transparent rounded-[100%] blur-3xl -z-10 opacity-60" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-gradient-to-t from-blue-50 to-transparent rounded-[100%] blur-3xl -z-10 opacity-60" />

      <div className="w-full px-6 md:px-12 lg:px-20 text-center">


        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-ios-text mb-6 animate-blur-in">
          Digital presence,<br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-ios-text via-ios-text to-gray-500 selection:text-black">elevated.</span>
        </h1>

        <p className="text-lg md:text-xl text-ios-subtext max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up animate-delay-300">
          We craft pixel-perfect, high-performance websites for businesses that value aesthetics and conversion. iOS-grade fluidity for the web.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animate-delay-500">
          <a href="#pricing" className="group bg-ios-text text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/10 active:scale-95 flex items-center">
            View Plans
            <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#work" className="text-ios-text px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-white/50 hover:backdrop-blur-sm active:scale-95">
            See our work
          </a>
        </div>
      </div>

      {/* Floating Elements (Decorative) */}
      <div className="absolute bottom-20 left-10 md:left-20 animate-float opacity-50 hidden md:block">
        <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-gray-200/50 backdrop-blur-xl rotate-12"></div>
      </div>
      <div className="absolute top-40 right-10 md:right-20 animate-float opacity-50 hidden md:block" style={{ animationDelay: '2s' }}>
        <div className="w-12 h-12 rounded-full bg-ios-pink/10 backdrop-blur-xl"></div>
      </div>
    </section>
  );
};