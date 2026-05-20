"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Users, Send, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  responsibilities: {
    title: string;
    bullets: string[];
  }[];
}

const jobs: JobOpening[] = [
  {
    id: "ba-01",
    title: "Technology Proficient Business Analyst",
    department: "Product & Technology",
    location: "Pune, India (Hybrid)",
    type: "Full-Time",
    description: "We are seeking a highly skilled and technology-proficient Business Analyst to join our dynamic team. The ideal candidate will possess a strong background in both business and technology, with the ability to bridge the gap between business needs and technological solutions. You will play a crucial role in understanding business processes, identifying opportunities for improvement, and translating requirements into actionable technology solutions.",
    responsibilities: [
      {
        title: "Technology Integration",
        bullets: [
          "Leverage a deep understanding of technology to assess and recommend appropriate solutions that align with business goals.",
          "Collaborate with IT teams to ensure seamless integration of technology solutions with existing systems and infrastructure."
        ]
      },
      {
        title: "Data Analysis",
        bullets: [
          "Analyze large sets of data to derive meaningful insights and support data-driven decision-making.",
          "Work closely with data engineers and scientists to design and implement data solutions that meet business requirements."
        ]
      },
      {
        title: "User Acceptance Testing (UAT)",
        bullets: [
          "Collaborate with end-users to define and execute UAT plans.",
          "Ensure that implemented solutions meet business requirements and are user-friendly."
        ]
      },
      {
        title: "Continuous Improvement",
        bullets: [
          "Stay informed about industry trends and emerging technologies to identify opportunities for process optimization and innovation."
        ]
      }
    ]
  },
  {
    id: "pm-02",
    title: "Product Manager (Travel Loans)",
    department: "Lending Products",
    location: "Pune, India (Onsite)",
    type: "Full-Time",
    description: "We are looking for an experienced and innovative Product Manager to build our Travel Loans portfolio and drive business development initiatives. The successful candidate will be responsible for developing and managing a suite of travel loan products, as well as identifying and capitalizing on business growth opportunities within the travel finance sector. The ideal candidate will possess a deep understanding of consumer lending, a strategic mindset, and a proven track record of successfully bringing financial products to market.",
    responsibilities: [
      {
        title: "Product Development",
        bullets: [
          "Lead the end-to-end product development lifecycle for travel loans, from ideation to launch.",
          "Collaborate with cross-functional teams including marketing, technology, and risk management to design and enhance travel loan products."
        ]
      },
      {
        title: "Business Development",
        bullets: [
          "Identify and cultivate strategic partnerships within the travel industry to expand the reach of travel loan products.",
          "Develop and maintain relationships with key stakeholders, including travel agencies, tour operators, and financial institutions."
        ]
      },
      {
        title: "Market Positioning",
        bullets: [
          "Define and execute the go-to-market strategy for travel loan products.",
          "Position the travel loan offerings competitively in the market, considering pricing, features, and customer value propositions."
        ]
      }
    ]
  }
];

export default function Career() {
  const [activeJob, setActiveJob] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    resume: "",
    coverLetter: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        position: "",
        resume: "",
        coverLetter: ""
      });
    }, 4000);
  };

  const handleToggleJob = (id: string) => {
    setActiveJob(activeJob === id ? null : id);
  };

  return (
    <div className="flex-1 bg-white">
      {/* 1. Page Header Section */}
      <section className="relative w-full py-16 sm:py-24 bg-gradient-to-br from-mint to-white border-b border-primary/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,155,53,0.06),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Work With Us
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-charcoal leading-none">
              Join Our Team
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base font-semibold max-w-xl leading-relaxed">
              We are always happy to connect with talented, innovative, and driven people. Discover how you can make a positive impact on consumer finance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Culture Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Culture Text */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
                Corporate Culture
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal leading-tight">
                Empowering Financial Talent
              </h2>
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                At Grownet Finance, we believe that absolute transparency and digital execution start with our people. We foster an environment of continuous learning, fast iteration, and ethical design. If you are passionate about building seamless consumer lending products, we look forward to meeting you!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-5 bg-zinc-50 border border-zinc-200/60 rounded-2xl flex gap-3">
                  <Users className="w-6 h-6 text-primary flex-shrink-0" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-charcoal">Dynamic Teams</h4>
                    <p className="text-zinc-500 text-xs font-medium">Work with veteran cross-functional experts.</p>
                  </div>
                </div>
                <div className="p-5 bg-zinc-50 border border-zinc-200/60 rounded-2xl flex gap-3">
                  <Briefcase className="w-6 h-6 text-primary flex-shrink-0" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-charcoal">Great Growth</h4>
                    <p className="text-zinc-500 text-xs font-medium">Accelerated roles and leadership tracks.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Culture Graphic */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md lg:max-w-none aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-zinc-100">
                <img
                  src="/assets/static/media/Career.cf652f65661099a9b972.jpg"
                  alt="Grownet Careers Culture"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Job Openings Accordion */}
      <section className="py-20 bg-zinc-50 border-t border-b border-zinc-150">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Open Positions
            </span>
            <h2 className="font-display text-3xl font-extrabold text-charcoal">
              Career Opportunities
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-md mx-auto">
              Find the perfect alignment for your professional skillsets and help shape the future of digital lending.
            </p>
          </div>

          {/* Accordion Container */}
          <div className="space-y-4 text-left">
            {jobs.map((job) => {
              const isOpen = activeJob === job.id;
              return (
                <div
                  key={job.id}
                  className="bg-white border border-zinc-200/80 rounded-3xl overflow-hidden shadow-sm transition-all duration-300"
                >
                  {/* Header Button */}
                  <button
                    onClick={() => handleToggleJob(job.id)}
                    className="w-full px-6 py-5 flex items-center justify-between hover:bg-zinc-50 transition-premium"
                  >
                    <div className="space-y-1 pr-4">
                      <h3 className="text-base sm:text-lg font-bold text-charcoal">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-2.5 text-xs text-zinc-500 font-semibold">
                        <span className="bg-zinc-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-zinc-400" /> {job.department}
                        </span>
                        <span className="bg-zinc-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-zinc-400" /> {job.location}
                        </span>
                        <span className="bg-zinc-100 px-2 py-0.5 rounded-md text-primary">
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-zinc-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-zinc-400" />
                      )}
                    </div>
                  </button>

                  {/* Body Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-zinc-100 space-y-6 text-sm">
                          <p className="text-zinc-600 leading-relaxed font-medium">
                            {job.description}
                          </p>

                          {/* Responsibilities list */}
                          <div className="space-y-4">
                            <h4 className="text-charcoal font-extrabold uppercase text-xs tracking-wider">
                              Key Responsibilities:
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                              {job.responsibilities.map((resp) => (
                                <div key={resp.title} className="space-y-2">
                                  <h5 className="font-bold text-charcoal text-sm flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-primary" /> {resp.title}
                                  </h5>
                                  <ul className="list-disc pl-5 text-zinc-500 space-y-1.5 leading-relaxed text-xs">
                                    {resp.bullets.map((bullet, bIdx) => (
                                      <li key={bIdx}>{bullet}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Quick Apply CTA */}
                          <div className="pt-4 border-t border-zinc-50 flex justify-end">
                            <button
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, position: job.title }));
                                const element = document.getElementById("apply-form");
                                element?.scrollIntoView({ behavior: "smooth" });
                              }}
                              className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg shadow-md transition-premium"
                            >
                              Apply For This Position
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. Application Form Section */}
      <section id="apply-form" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal">
              Submit Your Application
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm mx-auto">
              Ready to take the leap? Provide your details below and we will review your profile immediately.
            </p>
          </div>

          {/* Form */}
          <div className="bg-zinc-50 border border-zinc-200/60 rounded-3xl p-6 md:p-10 relative">
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter Your Full Name"
                  className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold transition-premium"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold transition-premium"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal uppercase tracking-wider">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter 10-Digit Mobile"
                    className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold transition-premium"
                  />
                </div>
              </div>

              {/* Position Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal uppercase tracking-wider">Applied Position</label>
                <select
                  required
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold transition-premium"
                >
                  <option value="">-- Select Open Position --</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.title}>{job.title}</option>
                  ))}
                  <option value="Other">Other / General Talent Pool</option>
                </select>
              </div>

              {/* Mock Resume */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal uppercase tracking-wider">Resume Upload (Mock File Link)</label>
                <input
                  type="text"
                  required
                  value={formData.resume}
                  onChange={(e) => setFormData({ ...formData, resume: e.target.value })}
                  placeholder="Paste your LinkedIn, Google Drive, or Portfolio link here"
                  className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold transition-premium"
                />
              </div>

              {/* Cover Letter */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal uppercase tracking-wider">Message / Cover Letter</label>
                <textarea
                  rows={4}
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  placeholder="Tell us why you would be an excellent fit for Grownet Finance..."
                  className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold transition-premium"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-5 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg hover:shadow-primary/20 transform active:scale-95 transition-premium text-center flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Application
              </button>

            </form>

            {/* Success Overlay */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/95 rounded-3xl flex flex-col items-center justify-center p-6 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal">
                    Application Submitted Successfully!
                  </h3>
                  <p className="text-zinc-500 text-sm max-w-sm mx-auto font-medium">
                    Thank you, <strong className="text-charcoal">{formData.name}</strong>! Our recruitment board will review your profile for the <strong className="text-charcoal">{formData.position}</strong> role and respond within 3 business days.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </section>

    </div>
  );
}
