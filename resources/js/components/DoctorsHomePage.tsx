import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// ---------------------- Helpers / Hooks ----------------------
const useCountdown = (targetDate: Date) => {
  const [timeLeft, setTimeLeft] = useState<number>(targetDate.getTime() - new Date().getTime());
  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(targetDate.getTime() - new Date().getTime()), 1000);
    return () => clearInterval(interval);
  }, [targetDate]);
  const days = Math.max(0, Math.floor(timeLeft / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((timeLeft / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((timeLeft / (1000 * 60)) % 60));
  const seconds = Math.max(0, Math.floor((timeLeft / 1000) % 60));
  return { days, hours, minutes, seconds, isOver: timeLeft <= 0 };
};

const useCarousel = <T,>(items: T[], visibleCount = 3, intervalTime = 5000) => {
  const [startIndex, setStartIndex] = useState(0);
  const savedInterval = useRef<number | null>(null);
  useEffect(() => {
    if (savedInterval.current) window.clearInterval(savedInterval.current);
    savedInterval.current = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length);
    }, intervalTime);
    return () => {
      if (savedInterval.current) window.clearInterval(savedInterval.current);
    };
  }, [items.length, intervalTime]);
  const visibleItems = Array.from({ length: Math.min(visibleCount, items.length) }, (_, i) => items[(startIndex + i) % items.length]);
  const goTo = (index: number) => {
    const idx = ((index % items.length) + items.length) % items.length;
    setStartIndex(idx);
    if (savedInterval.current) window.clearInterval(savedInterval.current);
    savedInterval.current = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length);
    }, intervalTime);
  };
  return { visibleItems, startIndex, length: items.length, goTo };
};

// ---------------------- Dummy Data ----------------------
const courses = [
  { id: 1, title: "FCPS Comprehensive Course", bullets: ["Theory + Viva + OSCE", "Batch size limited", "Mock exams & feedback"], price: "৳ 25,000" },
  { id: 2, title: "MRCP Part 1 & 2 Prep", bullets: ["Exam-focused lectures", "Question banks & timed tests", "Clinical case reviews"], price: "৳ 30,000" },
  { id: 3, title: "Clinical Skills & Viva Booster", bullets: ["One-to-one viva practice", "Clinical reasoning drills", "Video-based learning"], price: "৳ 12,000" },
];

const teachers = [
  { name: "Dr. A", desc: "Expert in FCPS & MRCP" },
  { name: "Dr. B", desc: "Clinical Skills Specialist" },
  { name: "Dr. C", desc: "Viva & Theory Coach" },
  { name: "Dr. D", desc: "Medical Trainer" },
  { name: "Dr. E", desc: "Exam Strategy Mentor" },
];

const testimonials = [
  { text: "Excellent coaching! Highly recommend.", name: "Student 1" },
  { text: "Practical examples helped me a lot.", name: "Student 2" },
  { text: "Top-notch guidance.", name: "Student 3" },
  { text: "Very useful course.", name: "Student 4" },
  { text: "I passed with confidence thanks to them.", name: "Student 5" },
];

// ---------------------- Motion Variants ----------------------
const fadeLeft = { hidden: { opacity: 0, x: -100 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const fadeRight = { hidden: { opacity: 0, x: 100 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

const AnimatedCardWrapper: React.FC<{ index: number; children: React.ReactNode }> = ({ index, children }) => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.15 });
  const variant = index % 2 === 0 ? fadeLeft : fadeRight;
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={variant} className="w-full">
      {children}
    </motion.div>
  );
};

// ---------------------- Components ----------------------
const Hero: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 py-14 flex flex-col lg:flex-row items-center gap-10 overflow-hidden">
    <AnimatedCardWrapper index={0}>
      <div className="lg:w-1/2">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
          FCPS & MRCP Coaching for Doctors
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          পরীক্ষার প্রস্তুতি—Theory, Viva, OSCE, clinical skills-সব। কম ব্যাচ, mock exams, feedback।
        </p>
      </div>
    </AnimatedCardWrapper>

    <AnimatedCardWrapper index={1}>
      <div className="lg:w-1/2 w-full">
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 shadow-lg">
          <div className="rounded-lg overflow-hidden bg-white">
            <img
              alt="hero"
              src="https://images.unsplash.com/photo-1580281657521-8aa0f6b0b9d0?q=80&w=1200&auto=format&fit=crop"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>
      </div>
    </AnimatedCardWrapper>
  </section>
);

const Courses: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 py-12 mt-10 overflow-hidden">
    <h3 className="text-3xl font-bold mb-4 text-center">Our Featured Courses</h3>
    <p className="text-slate-600 mb-8 text-center">Learn with expert doctors and prepare efficiently</p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full max-w-7xl mx-auto">
      {courses.map((c, i) => (
        <AnimatedCardWrapper key={c.id} index={i}>
          <div className="w-full max-w-sm bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transform hover:-translate-y-3 transition-all duration-500">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-xl text-[#4f46e5]">{c.title}</h4>
              <span className="text-lg font-extrabold text-[#facc15]">{c.price}</span>
            </div>
            <ul className="space-y-3">
              {c.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-2 h-2 mt-2 rounded-full bg-gradient-to-r from-[#4f46e5] to-[#facc15]" />
                  <span className="text-slate-800">{b}</span>
                </li>
              ))}
            </ul>
            <button className="mt-6 w-full py-2 bg-gradient-to-r from-[#1e88c9] to-[#1565c0] text-white font-semibold rounded-md transition-all duration-300 hover:from-[#1565c0] hover:to-[#1e88c9] cursor-pointer">
              Enroll Now
            </button>
          </div>
        </AnimatedCardWrapper>
      ))}
    </div>
  </section>
);

const UpcomingCourse: React.FC = () => {
  const fcpsDate = new Date("2025-11-15T00:00:00");
  const mrcpDate = new Date("2025-11-20T00:00:00");
  const fcpsCountdown = useCountdown(fcpsDate);
  const mrcpCountdown = useCountdown(mrcpDate);
  const formatCountdown = ({ days, hours, minutes, seconds }: ReturnType<typeof useCountdown>) =>
    `${days}d ${hours}h ${minutes}m ${seconds}s`;

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 bg-[#e3f2fd] rounded-xl mt-12 overflow-hidden">
      <AnimatedCardWrapper index={0}>
        <h3 className="text-2xl font-bold mb-2">Upcoming Courses</h3>
        <p className="text-slate-700">FCPS: 15 November, 2025 | MRCP: 20 November, 2025</p>
      </AnimatedCardWrapper>

      <AnimatedCardWrapper index={1}>
        <div className="mt-4 text-center text-xl font-semibold text-[#1e88c9]">
          FCPS Countdown: {formatCountdown(fcpsCountdown)} <br />
          MRCP Countdown: {formatCountdown(mrcpCountdown)}
        </div>
      </AnimatedCardWrapper>
    </section>
  );
};

// ---------------------- Teachers ----------------------
const TeachersCarousel: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 py-12 mt-12 overflow-hidden">
    <h3 className="text-3xl font-bold mb-4 text-center text-[#1e88c9]">Our Doctors</h3>
    <p className="text-slate-600 mb-8 text-center">Meet our expert doctors who guide you to success</p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full max-w-7xl mx-auto">
      {teachers.map((t, i) => (
        <AnimatedCardWrapper key={i} index={i}>
          <div className="w-full max-w-sm bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transform hover:-translate-y-3 transition-all duration-500 flex flex-col items-center text-center">
            <div className="w-28 h-28 mb-4 rounded-full overflow-hidden border-2 border-gradient-to-r from-[#1e88c9] to-[#1565c0]">
              <img src={`/img/doctor-${i + 1}.webp`} alt={t.name} className="w-full h-full object-cover" />
            </div>
            <h4 className="font-bold text-xl text-[#1e88c9]">{t.name}</h4>
            <p className="text-slate-800 mt-2">{t.desc}</p>
            <button className="mt-6 w-full py-2 bg-gradient-to-r from-[#1e88c9] to-[#1565c0] text-white font-semibold rounded-md transition-all duration-300 hover:from-[#1565c0] hover:to-[#1e88c9] cursor-pointer">
              View Profile
            </button>
          </div>
        </AnimatedCardWrapper>
      ))}
    </div>
  </section>
);

// ---------------------- Testimonials ----------------------
const TestimonialsCarousel: React.FC = () => {
  const INITIAL_COUNT = 3;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const handleShowMore = () => setVisibleCount((prev) => Math.min(prev + 3, testimonials.length));
  const handleShowLess = () => setVisibleCount(INITIAL_COUNT);
  const visibleTestimonials = testimonials.slice(0, visibleCount);

  return (
    <section className="w-full py-24 bg-gradient-to-r from-[#e0f2ff] via-white to-[#e0f7ff] relative overflow-hidden flex flex-col items-center">
      <h3 className="text-4xl font-extrabold text-[#1e88c9] mb-12 text-center">Our Students Say</h3>
      <div className="absolute -top-16 -left-16 w-64 h-64 bg-[#1e88c9]/10 rounded-full -z-10"></div>
      <div className="absolute -bottom-16 -right-16 w-96 h-96 bg-[#1565c0]/10 rounded-full -z-10"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full max-w-7xl px-4">
        {visibleTestimonials.map((item, idx) => (
          <AnimatedCardWrapper key={idx} index={idx}>
            <div className="w-full max-w-sm bg-white/30 backdrop-blur-lg rounded-2xl p-6 shadow-[0_20px_40px_rgba(30,136,201,0.25)] hover:shadow-[0_25px_50px_rgba(30,136,201,0.35)] transform hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#1e88c9] mb-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.17 6A5 5 0 002 11v7h5v-7H4a3 3 0 013-3h.17zM17.17 6A5 5 0 0012 11v7h5v-7h-3a3 3 0 013-3h.17z" />
              </svg>
              <p className="text-slate-900 text-base mb-3">{item.text}</p>
              <h4 className="font-semibold text-[#1565c0] mt-auto text-right">— {item.name}</h4>
            </div>
          </AnimatedCardWrapper>
        ))}
      </div>
      <div className="mt-8 flex gap-4">
        {visibleCount < testimonials.length && (
          <button onClick={handleShowMore} className="px-6 py-3 bg-[#1e88c9] text-white font-semibold rounded-md hover:bg-[#1565c0] transition-colors duration-300">Show More</button>
        )}
        {visibleCount > INITIAL_COUNT && (
          <button onClick={handleShowLess} className="px-6 py-3 bg-[#facc15] text-white font-semibold rounded-md hover:bg-[#eab308] transition-colors duration-300">Show Less</button>
        )}
      </div>
    </section>
  );
};

// ---------------------- Main Page ----------------------
const DoctorsHomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-800 overflow-x-hidden">
      <Navbar />
      <main className="py-8">
        <Hero />
        <Courses />
        <UpcomingCourse />
        <TeachersCarousel />
        <TestimonialsCarousel />
      </main>
      <Footer />
    </div>
  );
};

export default DoctorsHomePage;
