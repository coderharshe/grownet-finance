"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { Landmark, Eye, Heart, Target } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const team: TeamMember[] = [
  {
    name: "ANIL GOBINDRAM CHANDIRANI",
    role: "Chairman",
    image: "/assets/external/api_grownetfinance_com/uploads/team/16gKn26Hn5ve8touTQJc_1708580191.jpg",
  },
  {
    name: "SUNIL KUMAR GURBAXANI",
    role: "Director and CEO",
    image: "/assets/external/api_grownetfinance_com/uploads/team/hrjTTewbODGp1Oo25jCQ_1708580693.jpg",
  },
  {
    name: "NILESH JASVANTBHAI THAKKAR",
    role: "Director",
    image: "/assets/external/api_grownetfinance_com/uploads/team/t7BpSLlSNpC5jJI5Spgp_1708580758.jpg",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 20 } },
};

export default function About() {
  return (
    <div className="flex-1 bg-white">
      {/* 1. Page Header Banner */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/about-banner.86e44cb276204e5076fc.jpg"
            alt="About Grownet Finance Banner"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/20 rounded-full text-white">
              Who We Are
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              About Grownet Finance
            </h1>
            <p className="text-zinc-300 text-sm sm:text-base font-semibold max-w-xl">
              Empowering individuals and businesses with dynamic credit pipelines, fast turn-around times, and absolute regulatory transparency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Core Story & Mission-Vision split */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story & Corporate Pillars */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="space-y-3">
                <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
                  Our Corporate Identity
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal">
                  Who Are We?
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Grownet is a leading financial service provider dedicated to offering a range of tailored solutions to meet your unique needs. With a team of seasoned professionals and a customer-centric approach, we take pride in building lasting relationships that go beyond transactions. Our commitment to your financial well-being sets us apart, and we look forward to being a part of your journey toward financial freedom. Avail of our loan services for travel, education, healthcare, and loan against mutual funds, and take the first step towards achieving your financial goals with Grownet.
                </p>
              </div>

              {/* Mission & Vision Rows */}
              <div className="space-y-6">
                
                {/* Mission Card */}
                <div className="flex gap-4 p-5 bg-zinc-50 border border-zinc-200/60 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    <img
                      src="/assets/static/media/mission.bb066d9753dac37e9ce64cea3c035f09.svg"
                      alt="Mission Icon"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold text-charcoal flex items-center gap-1.5">
                      Our Mission
                    </h4>
                    <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                      We understand that each financial need is unique, and our mission is to provide flexible, transparent, and customer-centric solutions that cater to your specific desires and empower you to achieve your milestones.
                    </p>
                  </div>
                </div>

                {/* Vision Card */}
                <div className="flex gap-4 p-5 bg-zinc-50 border border-zinc-200/60 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    <img
                      src="/assets/static/media/vision.ba5c94606340d3bb00bf5f516e7545ad.svg"
                      alt="Vision Icon"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold text-charcoal flex items-center gap-1.5">
                      Our Vision
                    </h4>
                    <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                      At Grownet, we envision a world where financial empowerment transcends boundaries, enabling individuals to pursue their dreams without constraints. Our vision is to be the catalyst in the form of financial support for travel loans, education loans, healthcare loans, and loan against mutual funds. We strive to redefine the landscape of these financial services through our commitment to transparency, customer-centric approach, and continuous innovation, making a positive and lasting impact on the lives of those availing our services.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Illustration Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md lg:max-w-none aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-zinc-100">
                <img
                  src="/assets/static/media/aboutInfo.4ccec0325c9fd3bd0c4a.jpg"
                  alt="Grownet Story Illustration"
                  className="w-full h-full object-cover hover:scale-105 transition-premium"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-16 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Core Principles
            </span>
            <h2 className="font-display text-3xl font-extrabold text-charcoal">
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Landmark,
                title: "Regulatory Compliance",
                desc: "Fully RBI-compliant NBFC operations with transparent lending norms and ethical practices.",
              },
              {
                icon: Eye,
                title: "100% Transparency",
                desc: "No hidden fees, no surprise charges. Every term is disclosed clearly before you sign.",
              },
              {
                icon: Heart,
                title: "Customer First",
                desc: "Our customers are the center of every product decision, process, and service interaction.",
              },
              {
                icon: Target,
                title: "Focused Innovation",
                desc: "Continuous digital innovation to simplify borrowing and reduce turn-around times dramatically.",
              },
            ].map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-zinc-200 rounded-3xl p-6 space-y-4 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-extrabold text-charcoal">{val.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed font-semibold">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Leadership Section */}
      <section className="py-20 bg-white border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Experienced Minds
            </span>
            <h2 className="font-display text-3xl font-extrabold text-charcoal">
              Our Leadership Team
            </h2>
            <p className="text-zinc-600 text-sm leading-relaxed">
              We love our team, and their stories are built on helping others get ahead. Meet the board driving Grownet Finance with ethics, transparency, and deep regulatory trust.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="group bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/20 transition-premium text-center"
              >
                {/* Photo */}
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-premium"
                  />
                </div>
                {/* Text */}
                <div className="p-6 bg-white border-t border-zinc-100 space-y-1">
                  <h4 className="text-base font-extrabold text-charcoal group-hover:text-primary transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-primary text-xs uppercase font-bold tracking-wider">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* 5. Bottom Help CTA block */}
      <section className="py-20 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl font-black text-charcoal">
            We Are Here To Help You!
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Your Financial Partner, Every Step of the Way! We are committed to providing personalized loans to fulfill your financial aspirations to help you achieve your goals.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-xl hover:shadow-primary/20 transition-premium"
            >
              Get In Touch With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
