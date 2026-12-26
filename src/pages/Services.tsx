import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_INTRO, FAQ_REMINDER, FAQ_SECTIONS } from '../data/faqContent';
import { SERVICES_CONTENT } from '../data/siteContent';

const Services: React.FC = () => {
  const { hero, packagesEyebrow, packagesHeading, packages, whyChoose } = SERVICES_CONTENT;
  const [activeStageId, setActiveStageId] = useState<string>('all');

  const visibleSections =
    activeStageId === 'all'
      ? FAQ_SECTIONS
      : FAQ_SECTIONS.filter((section) => section.id === activeStageId);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative py-16 bg-white dark:bg-dark-surface">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-10 pointer-events-none"
          style={{ backgroundImage: `url("${hero.backgroundImageUrl}")` }}
        />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            {hero.heading}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">{hero.subtitle}</p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="py-20 px-4 bg-secondary dark:bg-dark">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">
              {packagesEyebrow}
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              {packagesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={
                  pkg.featured
                    ? 'flex flex-col rounded-2xl bg-white dark:bg-dark-surface p-8 shadow-md hover:shadow-xl transition-all border-2 border-primary relative overflow-hidden'
                    : 'flex flex-col rounded-2xl bg-white dark:bg-dark-surface p-8 shadow-sm hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700 relative overflow-hidden'
                }
              >
                {/* Full-tile flower background at low opacity for legibility */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                  <div
                    className="w-full h-full bg-cover bg-center opacity-25 dark:opacity-15"
                    style={{ backgroundImage: `url("${pkg.backgroundImageUrl}")` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/85 via-white/60 to-white/25 dark:from-dark-surface/95 dark:via-dark-surface/80 dark:to-dark-surface/55" />
                </div>

                {pkg.featured && (
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary z-20" />
                )}

                <div className="relative z-10 flex flex-col flex-1">
                  <div className="mb-4">
                    <div className="flex flex-col-reverse lg:flex-row lg:justify-between lg:items-start gap-2 lg:gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="size-[52px] rounded-xl bg-white p-1 border border-slate-200/80 dark:border-slate-600 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                          <img
                            src={pkg.backgroundImageUrl}
                            alt=""
                            aria-hidden="true"
                            className="w-full h-full object-contain"
                          />
                        </span>
                        <div>
                          <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                            {pkg.name}
                          </h3>
                          <p className="text-sm font-medium text-primary leading-snug mt-0.5">
                            {pkg.subtitle}
                          </p>
                        </div>
                      </div>
                      {pkg.badge && (
                        <span
                          className={`${pkg.badgeClass} text-xs font-bold px-3 py-1 rounded-full shrink-0 self-end lg:self-auto`}
                        >
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1.5 mt-3">
                      <span className="text-4xl font-black text-slate-900 dark:text-white leading-none">
                        {pkg.price}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-medium">
                        {pkg.unit}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{pkg.note}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="h-px bg-slate-200/80 dark:bg-slate-700 w-full mb-4" />
                  <ul className="flex-1 space-y-2.5 mb-6">
                    {pkg.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200"
                      >
                        <span className="material-symbols-outlined text-primary text-lg leading-5">
                          check
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/booking"
                    className={
                      pkg.featured
                        ? 'w-full py-3 rounded-xl bg-primary text-white font-bold text-center hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 dark:shadow-none'
                        : 'w-full py-3 rounded-xl bg-slate-100/90 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors'
                    }
                  >
                    {pkg.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-500 dark:text-slate-400">
              Don&apos;t see exactly what you need?{' '}
              <Link to="/contact" className="text-primary font-bold hover:underline">
                Contact Charlene for a custom care plan.
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Feature Section */}
      <div className="py-20 bg-white dark:bg-dark-surface">
        <div className="max-w-[960px] mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            {whyChoose.heading}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            {whyChoose.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChoose.features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-slate-100 dark:border-slate-700 bg-secondary dark:bg-dark hover:-translate-y-1 transition-transform"
              >
                <div className="inline-flex p-3 rounded-full bg-primary/10 text-primary mb-4">
                  <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Five Stages of a Flower & FAQ Section */}
      <section id="faq" className="py-20 bg-secondary dark:bg-dark scroll-mt-24">
        <div className="max-w-[920px] mx-auto px-4">
          {/* Intro */}
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-bold tracking-wider uppercase text-xs mb-3">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">
              {FAQ_INTRO.heading}
            </h2>
            <p className="text-lg font-serif italic text-primary mb-6">{FAQ_INTRO.lead}</p>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed max-w-2xl mx-auto">
              {FAQ_INTRO.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Stage Filter Tabs */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-12"
            role="tablist"
            aria-label="Filter FAQs by stage"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeStageId === 'all'}
              onClick={() => setActiveStageId('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                activeStageId === 'all'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white dark:bg-dark-surface text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary/40'
              }`}
            >
              All Stages
            </button>
            {FAQ_SECTIONS.map((section) => {
              const active = activeStageId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStageId(section.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white dark:bg-dark-surface text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary/40'
                  }`}
                >
                  {section.stageNumber ? `${section.stageNumber}. ${section.title}` : section.title}
                </button>
              );
            })}
          </div>

          {/* Stage Sections */}
          <div className="space-y-12">
            {visibleSections.map((section) => (
              <div key={section.id} className="space-y-5">
                <div className="bg-white/80 dark:bg-dark-surface/80 rounded-2xl p-6 border border-slate-200/70 dark:border-slate-700">
                  <div className="flex items-start gap-4">
                    <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">{section.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white">
                        {section.stageNumber
                          ? `${section.stageNumber}. ${section.title}`
                          : section.title}
                        {section.subtitle && (
                          <span className="text-slate-500 dark:text-slate-400 font-normal">
                            {' '}
                            — {section.subtitle}
                          </span>
                        )}
                      </h3>
                      {section.tagline && (
                        <p className="text-sm italic text-primary mt-1">{section.tagline}</p>
                      )}
                      {section.intro && (
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                          {section.intro}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {section.items.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-xl bg-white dark:bg-dark-surface p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer shadow-sm border border-slate-100 dark:border-slate-800"
                    >
                      <summary className="flex items-center justify-between gap-3 text-slate-900 dark:text-white font-bold text-base md:text-lg">
                        <h4>{faq.question}</h4>
                        <span className="material-symbols-outlined shrink-0 transition group-open:-rotate-180">
                          expand_more
                        </span>
                      </summary>
                      <div className="mt-4 space-y-3 leading-relaxed text-slate-600 dark:text-slate-300 text-sm">
                        {faq.paragraphs.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                        {faq.bullets && (
                          <ul className="list-disc pl-5 space-y-1.5">
                            {faq.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                        {faq.closingParagraph && <p>{faq.closingParagraph}</p>}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Closing Reminder */}
          <div className="mt-16 rounded-2xl bg-white dark:bg-dark-surface p-8 md:p-10 text-center border border-primary/20 shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
              {FAQ_REMINDER.heading}
            </h3>
            <div className="space-y-3 text-slate-600 dark:text-slate-300 text-base leading-relaxed max-w-2xl mx-auto">
              {FAQ_REMINDER.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="font-bold text-slate-900 dark:text-white pt-2">
                {FAQ_REMINDER.highlight}
              </p>
            </div>
            <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
              {FAQ_REMINDER.signOff}
              <br />
              <span className="font-semibold text-primary">{FAQ_REMINDER.signature}</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;