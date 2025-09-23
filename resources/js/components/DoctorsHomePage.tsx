import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import '../css/hikmahmedical-btn.css';
import { UserGroupIcon, AcademicCapIcon, ClockIcon, StarIcon } from '@heroicons/react/24/outline';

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

// ---------------------- Hero Components ----------------------
const Hero: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 w-full relative overflow-hidden flex flex-col lg:flex-row items-center gap-10 bg-gradient-to-b from-[#e0f2ff] to-white py-10">
    {/* Text Content */}
    <AnimatedCardWrapper index={0}>
      <div className="flex flex-col justify-center flex-1 text-center lg:text-left">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
          FCPS & MRCP Coaching for Doctors
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          পরীক্ষার প্রস্তুতি—Theory, Viva, OSCE, clinical skills-সব। কম ব্যাচ, mock exams, feedback।
        </p>

        {/* Small Stats Cards */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm rounded-lg p-3">
            <UserGroupIcon className="w-6 h-6 mb-1" style={{ color: '#00a6f4' }} />
            <span className="text-sm font-medium">Running Students</span>
            <span className="font-bold text-lg mt-1">120+</span>
          </div>
          <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm rounded-lg p-3">
            <AcademicCapIcon className="w-6 h-6 mb-1" style={{ color: '#00a6f4' }} />
            <span className="text-sm font-medium">Course Completed</span>
            <span className="font-bold text-lg mt-1">350+</span>
          </div>
          <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm rounded-lg p-3">
            <ClockIcon className="w-6 h-6 mb-1" style={{ color: '#00a6f4' }} />
            <span className="text-sm font-medium">Service in Last</span>
            <span className="font-bold text-lg mt-1">3yrs</span>
          </div>
          <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm rounded-lg p-3">
            <StarIcon className="w-6 h-6 mb-1" style={{ color: '#00a6f4' }} />
            <span className="text-sm font-medium">Students Rating</span>
            <span className="font-bold text-lg mt-1">4.8/5</span>
          </div>
        </div>
      </div>
    </AnimatedCardWrapper>

    {/* Image Content */}
    <AnimatedCardWrapper index={1}>
      <div className="flex-1 flex justify-center items-center">
        <div className="bg-blue-100 pl-3 pb-3 border-l border-b border-blue-50">
          <div className="overflow-hidden bg-white">
            <img
              alt="hero"
              src="/images/hero-1.webp"
              className="w-full max-h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </AnimatedCardWrapper>
  </section>
);


// ---------------------- Upcoming Course ----------------------
const UpcomingCourse: React.FC = () => {
  const fcpsDate = new Date("2025-11-15T00:00:00");
  const mrcpDate = new Date("2025-11-20T00:00:00");
  const bcsDate = new Date("2025-12-01T00:00:00");
  const mbbsDate = new Date("2025-12-28T00:00:00");

  const fcpsCountdown = useCountdown(fcpsDate);
  const mrcpCountdown = useCountdown(mrcpDate);
  const bcsCountdown = useCountdown(bcsDate);
  const mbbsCountdown = useCountdown(mbbsDate);

  const formatCountdown = ({
    days,
    hours,
    minutes,
    seconds,
  }: ReturnType<typeof useCountdown>) =>
    `${days}d ${hours}h ${minutes}m ${seconds}s`;

  const courses = [
    {
      courseName: "FCPS",
      title: "Specialized Preparation Course",
      price: "৳ 13,600",
      batch: "Batch 12",
      countdown: formatCountdown(fcpsCountdown),
      date: "15 November, 2025",
      totalSeats: 275,
      availableSeats: 25,
      duration: "6 Months",
      weeklyClasses: "3 Days / Week",
      record: true,
      support: true,
      image: "/images/fcps.png",
    },
    {
      courseName: "MRCP",
      title: "Comprehensive Prep with Mock Tests",
      price: "৳ 15,000",
      batch: "Batch 08",
      countdown: formatCountdown(mrcpCountdown),
      date: "20 November, 2025",
      totalSeats: 368,
      availableSeats: 12,
      duration: "5 Months",
      weeklyClasses: "4 Days / Week",
      record: true,
      support: true,
      image: "/images/mrcp.png",
    },
    {
      courseName: "BCS",
      title: "General BCS Preparation Program",
      price: "৳ 10,000",
      batch: "Batch 20",
      countdown: formatCountdown(bcsCountdown),
      date: "01 December, 2025",
      totalSeats: 459,
      availableSeats: 367,
      duration: "8 Months",
      weeklyClasses: "5 Days / Week",
      record: true,
      support: true,
      image: "/images/bcs.png",
    },
    {
      courseName: "MBBS",
      title: "General MBBS Preparation Program",
      price: "৳ 17,000",
      batch: "Batch 13",
      countdown: formatCountdown(mbbsCountdown),
      date: "28 December, 2025",
      totalSeats: 459,
      availableSeats: 367,
      duration: "3 Months",
      weeklyClasses: "5 Days / Week",
      record: true,
      support: true,
      image: "/images/fcps.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 mt-12">
      <h3 className="text-3xl font-bold mb-10 text-center text-[#1e88c9]">
        Upcoming Courses
      </h3>

      {/* Grid with center alignment */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-2 m-a justify-items-center">
        {courses.map((course, i) => (
          <AnimatedCardWrapper key={i} index={i}>
            <div className="w-full max-w-sm mx-auto bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl py-0 shadow-2xl hover:shadow-3xl transform hover:-translate-y-4 transition-all duration-400 flex flex-col">
              
              {/* Image with only top rounded */}
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.courseName}
                  className="w-full h-20 object-cover rounded-t-xl"
                />
              </div>

              {/* Card Content */}
              <div className="p-4 flex-1 flex flex-col text-center">
                <h5 className="text-xl font-bold text-[#0d47a1]">
                  {course.courseName}
                </h5>

                <div className="text-center my-3">
                  <p className="text-2xl font-extrabold text-[#d32f2f]">
                    {course.price}
                  </p>
                </div>

                {/* Top Info Row */}
                <div className="flex justify-between items-center mt-2 space-x-2 text-sm">
                  <div className="flex items-center justify-center bg-blue-50 px-2 py-1 rounded-md w-auto flex-none">
                  On {course.date.slice(0, 6)}
                  </div>
                  <div className="flex items-center justify-center bg-green-50 px-2 py-1 rounded-md w-auto flex-none font-semibold text-[#1e88c9]">
                    {course.countdown.split("d")[0]}d Left
                  </div>
                  <div className="flex items-center justify-center bg-yellow-50 px-2 py-1 rounded-md w-auto flex-none">
                    {course.batch}
                  </div>
                </div>


                {/* Details */}
                <div className="mt-3 text-sm text-slate-700 space-y-1">
                  <div className="flex justify-between bg-green-50 px-3 py-1 rounded-md">
                    <span className="font-medium">Duration:</span>
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <div className="flex justify-between bg-green-50 px-3 py-1 rounded-md">
                    <span className="font-medium">Weekly Classes:</span>
                    <span className="font-semibold">
                      {course.weeklyClasses}
                    </span>
                  </div>
                  <div className="flex justify-between bg-green-50 px-3 py-1 rounded-md">
                    <span className="font-medium">Class Record:</span>
                    <span
                      className={`font-semibold ${
                        course.record ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {course.record ? "Available" : "Not Available"}
                    </span>
                  </div>
                </div>

                <div className="flex-1"></div>

                {/* Seats Info */}
                <div className="mt-3 pt-3 border-t text-sm text-slate-700 flex justify-between items-center">
                  <div className="flex justify-between bg-blue-50 px-2 py-1 rounded-md flex-1 mr-2">
                    <span className="font-medium">Seats:</span>
                    <span className="font-semibold">{course.totalSeats}</span>
                  </div>
                  <div className="flex justify-between bg-yellow-50 px-2 py-1 rounded-md flex-1">
                    <span className="font-medium">Available:</span>
                    <span className="font-semibold text-[#d32f2f]">
                      {course.availableSeats}
                    </span>
                  </div>
                </div>

                <button className="hikmahmedical-btn mt-4">Enroll Now</button>
              </div>
            </div>
          </AnimatedCardWrapper>
        ))}
      </div>
    </section>
  );
};





// ---------------------- Why Take Our Course ----------------------
const WhyTakeOurCourse: React.FC = () => {
  const points = [
    {
      title: "Expert Doctors",
      description:
        "Learn from highly qualified and experienced doctors who provide practical insights and personalized guidance.",
    },
    {
      title: "Comprehensive Curriculum",
      description:
        "Our courses cover all essential topics thoroughly, including theory, practical skills, mock exams, and viva preparation.",
    },
    {
      title: "Flexible Learning",
      description:
        "Attend live online Zoom sessions or watch recorded lectures at your convenience to fit your schedule.",
    },
    {
      title: "Personalized Feedback",
      description:
        "Receive individual feedback on mock exams and performance to identify strengths and areas for improvement.",
    },
  ];

  const fadeLeft = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } };
  const fadeRight = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } };

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 mt-12">
      <h3 className="text-3xl font-bold mb-6 text-center text-[#1e88c9]">
        Why Take Our Course?
      </h3>
      <p className="text-slate-700 text-center mb-16">
        We provide a structured learning experience combining theory, practical exercises, and personalized guidance to ensure your success.
      </p>

      <div className="space-y-20">
        {points.map((point, idx) => (
          <div
            key={idx}
            className={`flex flex-col md:flex-row items-center md:items-start ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8`}
          >
            {/* Text content */}
            <motion.div
              className="md:w-1/2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={idx % 2 === 0 ? fadeLeft : fadeRight}
            >
              <h4 className="text-2xl font-semibold text-[#0d47a1]">{point.title}</h4>
              <p className="text-slate-700 mt-2">{point.description}</p>
            </motion.div>

            {/* Image */}
            <motion.div
              className="md:w-1/2 h-64 rounded-lg overflow-hidden"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={idx % 2 === 0 ? fadeRight : fadeLeft}
            >
              <img
                src="/images/course-1.webp"
                alt={point.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};





// ---------------------- Featured Courses (Updated) ----------------------
const FeaturedCourses: React.FC = () => {
  const featured = [
    {
      courseName: "FCPS Comprehensive",
      title: "Theory + Viva + OSCE",
      price: "৳ 25,000",
      duration: "6 Months",
      weeklyClasses: "3 Days / Week",
      record: true,
      support: true,
      image: "/images/fcps.png",
    },
    {
      courseName: "MRCP Part 1 & 2",
      title: "Exam-focused Lectures",
      price: "৳ 30,000",
      duration: "5 Months",
      weeklyClasses: "4 Days / Week",
      record: true,
      support: true,
      image: "/images/mrcp.png",
    },
    {
      courseName: "Clinical Skills Booster",
      title: "One-to-one Viva Practice",
      price: "৳ 12,000",
      duration: "3 Months",
      weeklyClasses: "2 Days / Week",
      record: true,
      support: true,
      image: "/images/bcs.png",
    },
    {
      courseName: "Advanced MBBS Prep",
      title: "Full Clinical Coverage",
      price: "৳ 17,000",
      duration: "4 Months",
      weeklyClasses: "3 Days / Week",
      record: true,
      support: true,
      image: "/images/fcps.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 mt-12">
      <h3 className="text-3xl font-bold mb-10 text-center text-[#1e88c9]">
        Featured Courses
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
        {featured.map((course, i) => (
          <AnimatedCardWrapper key={i} index={i}>
            <div className="w-full max-w-sm mx-auto bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl py-0 shadow-2xl hover:shadow-3xl transform hover:-translate-y-4 transition-all duration-400 flex flex-col">
              {/* Image */}
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.courseName}
                  className="w-full h-20 object-cover rounded-t-xl"
                />
              </div>

              {/* Card Content */}
              <div className="p-4 flex-1 flex flex-col text-center">
                <h5 className="text-xl font-bold text-[#0d47a1]">
                  {course.courseName}
                </h5>
                <p className="text-sm text-slate-700 my-2">{course.title}</p>

                <div className="text-center my-2">
                  <p className="text-2xl font-extrabold text-[#d32f2f]">
                    {course.price}
                  </p>
                </div>


                {/* Details */}
                <div className="mt-3 text-sm text-slate-700 space-y-1">
                  <div className="flex justify-between bg-blue-50 px-3 py-1 rounded-md">
                    <span className="font-medium">Duration:</span>
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <div className="flex justify-between bg-blue-50 px-3 py-1 rounded-md">
                    <span className="font-medium">Weekly Classes:</span>
                    <span className="font-semibold">{course.weeklyClasses}</span>
                  </div>
                  <div className="flex justify-between bg-blue-50 px-3 py-1 rounded-md">
                    <span className="font-medium">Class Record:</span>
                    <span className={`font-semibold ${course.record ? "text-green-600" : "text-red-600"}`}>
                      {course.record ? "Available" : "Not Available"}
                    </span>
                  </div>
                </div>

                <button className="hikmahmedical-btn mt-4">View Details</button>
              </div>
            </div>
          </AnimatedCardWrapper>
        ))}
      </div>
    </section>
  );
};





// ---------------------- Teachers ----------------------
const TeachersCarousel: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 py-12 my-12 overflow-hidden">
    <h3 className="text-3xl font-bold mb-4 text-center text-[#1e88c9]">Our Doctors</h3>
    <p className="text-slate-600 mb-8 text-center">Meet our expert doctors who guide you to success</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
      {[
        { name: "Dr. Nayem", desc: "Expert in FCPS & MRCP", img: "doctor-DrNayem.jpeg" },
        { name: "Dr. B", desc: "Clinical Skills Specialist", img: "doctor-DrNayem.jpeg" },
        { name: "Dr. C", desc: "Viva & Theory Coach", img: "doctor-DrNayem.jpeg" },
        { name: "Dr. D", desc: "Medical Trainer", img: "doctor-DrNayem.jpeg" },
        { name: "Dr. E", desc: "Exam Strategy Mentor", img: "doctor-DrNayem.jpeg" },
      ].map((t, i) => (
        <AnimatedCardWrapper key={i} index={i}>
          <div className="w-full max-w-sm mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-400 flex flex-col items-center text-center">
            <div className="w-28 h-28 mb-4 rounded-full overflow-hidden border-2 border-gradient-to-r from-[#1e88c9] to-[#1565c0]">
              <img src={`/images/${t.img}`} alt={t.name} className="w-full h-full object-cover" />
            </div>
            <h4 className="font-bold text-xl text-[#1e88c9]">{t.name}</h4>
            <p className="text-slate-800 mt-2">{t.desc}</p>
          </div>
        </AnimatedCardWrapper>
      ))}
    </div>
  </section>
);





// ---------------------- Course Overview ----------------------
const CourseOverview: React.FC = () => {
  const courses = [
    {
      id: 1,
      title: "FCPS Comprehensive Course",
      bullets: [
        "Theory + Viva + OSCE",
        "Mock exams & personalized feedback",
        "Clinical skills development",
      ],
      online: true,
      record: true,
      description:
        "This comprehensive FCPS course is designed for aspiring specialists. It covers theory, viva, and OSCE preparation in detail. Students receive mock exams and personalized feedback to identify strengths and weaknesses. Clinical skills are emphasized to ensure practical competence in real-world scenarios.",
    },
    {
      id: 2,
      title: "MRCP Part 1 & 2 Prep",
      bullets: [
        "Exam-focused lectures",
        "Interactive Zoom sessions",
        "Clinical case reviews",
      ],
      online: true,
      record: true,
      description:
        "Prepare for MRCP Part 1 and 2 with focused, exam-oriented lectures. Interactive Zoom sessions allow direct engagement with expert doctors. Clinical case reviews help strengthen diagnostic reasoning. Recorded sessions enable students to revisit complex topics anytime for thorough understanding.",
    },
    {
      id: 3,
      title: "Clinical Skills & Viva Booster",
      bullets: [
        "One-to-one viva practice",
        "Clinical reasoning drills",
        "Video-based learning",
      ],
      online: true,
      record: true,
      description:
        "Enhance your clinical skills and viva performance through personalized guidance. One-to-one sessions allow focused practice and feedback. Clinical reasoning drills develop problem-solving abilities. Video-based learning ensures flexible practice and revision at your own pace.",
    },
    {
      id: 4,
      title: "BCS Preparation Program",
      bullets: [
        "General BCS subjects coverage",
        "Mock tests & performance review",
        "Recorded online lectures",
      ],
      online: true,
      record: true,
      description:
        "This BCS preparation program offers comprehensive coverage of general subjects. Mock tests and performance reviews help identify areas for improvement. Recorded online lectures provide flexibility in learning. Students gain both theoretical knowledge and exam practice to maximize success.",
    },
  ];

  const fadeLeft = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } };
  const fadeRight = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } };

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 mt-12">
      <h3 className="text-3xl font-bold mb-6 text-center text-[#1e88c9]">
        Course Overview
      </h3>
      <p className="text-slate-700 text-center mb-16">
        Learn from expert doctors through structured online Zoom sessions. Each course is designed to provide thorough theoretical knowledge, practical skills, and recorded sessions for flexible learning.
      </p>

      <div className="space-y-20">
        {courses.map((course, idx) => (
          <div
            key={course.id}
            className={`flex flex-col md:flex-row items-center md:items-start ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8`}
          >
            {/* Text content */}
            <motion.div
              className="md:w-1/2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={idx % 2 === 0 ? fadeLeft : fadeRight}
            >
              <h4 className="text-2xl font-semibold text-[#0d47a1]">{course.title}</h4>
              <ul className="list-disc list-inside space-y-1 text-slate-700 mt-2">
                {course.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <p className="text-slate-700 mt-2">{course.description}</p>
              <p className="text-sm text-slate-600 mt-1">
                Mode: {course.online ? "Online via Zoom" : "Offline"} | {course.record ? "Recorded sessions available" : "No recordings"}
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              className="md:w-1/2 h-64 rounded-lg overflow-hidden"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={idx % 2 === 0 ? fadeRight : fadeLeft}
            >
              <img
                src="/images/course-1.webp"
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};





// ---------------------- Testimonials ----------------------
const TestimonialsCarousel: React.FC = () => {
  const INITIAL_COUNT = 3;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const testimonials = [
    { text: "Excellent coaching! Highly recommend.", name: "Student 1" },
    { text: "Practical examples helped me a lot.", name: "Student 2" },
    { text: "Top-notch guidance.", name: "Student 3" },
    { text: "Very useful course.", name: "Student 4" },
    { text: "I passed with confidence thanks to them.", name: "Student 5" },
  ];
  const totalTestimonials = testimonials.length;
  const handleShowMore = () => setVisibleCount(prev => Math.min(prev + 3, totalTestimonials));
  const handleShowLess = () => setVisibleCount(INITIAL_COUNT);
  const visibleTestimonials = testimonials.slice(0, visibleCount);

  return (
    <section className="max-w-7xl mx-auto px-6 w-full relative overflow-hidden flex flex-col lg:flex-row items-center gap-10 bg-gradient-to-b from-[#e0f2ff] py-14">
      <div className="w-full flex flex-col items-center">
        <h3 className="text-4xl font-extrabold text-[#1e88c9] mb-12 text-center">Our Students Say</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full max-w-7xl px-4">
          {visibleTestimonials.map((item, idx) => (
            <AnimatedCardWrapper key={idx} index={idx}>
              <div className="w-full max-w-sm mx-auto bg-white/30 backdrop-blur-lg rounded-2xl p-6 shadow-[0_20px_40px_rgba(30,136,201,0.25)] hover:shadow-[0_25px_50px_rgba(30,136,201,0.35)] transform hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between">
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
          {visibleCount < totalTestimonials && <button onClick={handleShowMore} className="hikmahmedical-btn">Show More</button>}
          {visibleCount > INITIAL_COUNT && <button onClick={handleShowLess} className="hikmahmedical-btn">Show Less</button>}
        </div>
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
        <UpcomingCourse />
        <WhyTakeOurCourse /> 
        <FeaturedCourses /> 
        <TeachersCarousel />
        <CourseOverview />
        <TestimonialsCarousel />
      </main>
      <Footer />
    </div>
  );
};


export default DoctorsHomePage;
