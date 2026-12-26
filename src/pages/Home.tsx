import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT, SITE_FEATURES } from '../data/siteContent';

const Home: React.FC = () => {
  const { hero, trustBadges, aboutPreview, servicesOverview, testimonials, finalCta } =
    HOME_CONTENT;

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-right md:bg-center"
            style={{ backgroundImage: `url("${hero.backgroundImageUrl}")` }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-secondary/90 via-secondary/60 to-secondary/15 dark:from-dark/95 dark:via-dark/70 dark:to-dark/40" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-10 py-24 md:py-32 lg:py-40">
          <div className="max-w-[700px] flex flex-col gap-6">
            <span className="inline-block px-3 py-1 rounded-full bg-white/50 backdrop-blur-sm dark:bg-blue-900/40 text-primary text-xs font-bold tracking-wide w-fit border border-primary/20 dark:border-blue-800">
              {hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white drop-shadow-sm">
              {hero.titlePrefix}{' '}
              <span className="text-primary italic">{hero.titleAccent}</span>
            </h1>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-normal max-w-lg bg-white/30 dark:bg-transparent backdrop-blur-sm p-2 rounded-lg">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to={hero.primaryCta.to}
                className="h-14 px-8 flex items-center justify-center rounded-full bg-primary text-white font-bold text-lg shadow-xl shadow-primary/30 dark:shadow-none hover:bg-primary-hover hover:scale-105 transition-all duration-300"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                to={hero.secondaryCta.to}
                className="h-14 px-8 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md dark:bg-slate-800 border border-white/50 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-lg hover:bg-white dark:hover:bg-slate-700 hover:shadow-lg transition-all duration-300"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Badges */}
      <section className="py-8 bg-white dark:bg-dark-surface border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10 flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {trustBadges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 font-bold text-base md:text-lg dark:text-slate-300"
            >
              <span className="material-symbols-outlined">{badge.icon}</span> {badge.label}
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-secondary dark:bg-dark">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-10">
          <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 md:p-12 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col md:flex-row gap-10 items-center">
            <div className="w-full md:w-1/2 aspect-[4/5] md:aspect-square relative rounded-xl overflow-hidden shrink-0 group">
              <div
                className="w-full h-full bg-cover bg-top transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url("${aboutPreview.imageUrl}")` }}
              />
            </div>
            <div className="flex flex-col gap-6 w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {aboutPreview.heading}
              </h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                {aboutPreview.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  to="/about"
                  className="bg-primary/10 hover:bg-primary/20 text-primary dark:text-blue-300 dark:hover:bg-blue-900/30 font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2 w-fit"
                >
                  {aboutPreview.ctaLabel}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white dark:bg-dark-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">
                {servicesOverview.eyebrow}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                {servicesOverview.heading}
              </h3>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg">
                {servicesOverview.subtitle}
              </p>
            </div>
            <Link
              to="/services"
              className="hidden md:flex items-center gap-1 text-primary font-bold hover:underline"
            >
              View full service menu{' '}
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesOverview.items.map((service) => (
              <Link
                key={service.title}
                to="/services"
                className="group bg-secondary dark:bg-dark p-7 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 dark:hover:shadow-none transition-all duration-300 flex flex-col"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${service.iconWrapperClass}`}
                >
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                  {service.title}
                </h4>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-3">
                  {service.subtitle}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>
                <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  Learn more
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (hidden until real client testimonials are added) */}
      {SITE_FEATURES.showTestimonials && testimonials.items.length > 0 && (
        <section className="py-24 bg-secondary dark:bg-dark">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {testimonials.heading}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">{testimonials.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.items.map((item) => (
                <div
                  key={item.author}
                  className="bg-white dark:bg-dark-surface p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex text-yellow-400 mb-4 text-sm">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className="material-symbols-outlined fill-current">
                          star
                        </span>
                      ))}
                    </div>
                    <p className="text-slate-900 dark:text-gray-200 italic mb-6">{item.quote}</p>
                  </div>
                  <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-700 pt-4">
                    <div
                      className="w-10 h-10 rounded-full bg-cover bg-center"
                      style={{ backgroundImage: `url("${item.avatarUrl}")` }}
                    />
                    <div>
                      <p className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.author}
                      </p>
                      <p className="text-xs text-slate-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-primary dark:bg-blue-900 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{finalCta.heading}</h2>
            <p className="text-white/90 text-lg mb-8 max-w-lg mx-auto">{finalCta.subtitle}</p>
            <Link
              to="/booking"
              className="inline-block bg-white text-primary font-bold py-4 px-8 rounded-full shadow-lg hover:bg-slate-100 transition-all transform hover:scale-105"
            >
              {finalCta.buttonLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;