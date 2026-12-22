import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  CheckCircle2,
  BookOpen,
  FileText,
  Users,
  Sparkles,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import Navbar from "./navbar";
import Footer from "./footer";

export default function Landingpage() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      setTimeout(() => scrollToSection(targetId), 50);
    }
  }, [location.hash]);

  return (
    <div id="home" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onSectionNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 border-b border-slate-200/70">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[48rem] h-[24rem] rounded-full bg-gradient-to-r from-indigo-200/40 via-violet-200/40 to-pink-200/40 blur-3xl"
          />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-indigo-200 text-indigo-700 text-xs sm:text-sm font-medium shadow-xs mb-6">
              <GraduationCap className="w-4 h-4" />
              {isAuthenticated && user?.firstname
                ? `Welcome back, ${user.firstname}! Ready to study?`
                : "Built for Engineering & College Students"}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Everything you need to ace exams,{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text text-transparent">
                all in one hub.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Stop searching through scattered links and folders. Access organized
              year-wise subjects, chapter notes, video tutorials, past year question
              papers (PYQs), and instant help from your AI Study Buddy.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/year")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                Explore Resources
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate("/ai/chat")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold shadow-xs transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-indigo-600" />
                Ask Neo AI Tutor
              </button>
            </div>

            {/* Highlights Strip */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { label: "Academic Years", value: "1st – 4th" },
                { label: "Study Format", value: "Notes & Videos" },
                { label: "Exam Prep", value: "PYQ Archive" },
                { label: "Doubt Support", value: "24/7 AI Tutor" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/90 border border-slate-200 rounded-xl px-4 py-3.5 shadow-xs"
                >
                  <p className="text-base sm:text-lg font-bold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Features
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Why choose <span className="text-indigo-600">QueHUB</span>?
            </h2>
            <p className="mt-3 text-slate-600">
              A clean, distraction-free workspace designed to keep your exam preparation
              fast, structured, and effective.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: <BookOpen className="w-6 h-6 text-indigo-600" />,
                iconBg: "bg-indigo-50 border-indigo-100",
                title: "Organized Notes & Videos",
                desc: "Browse cleanly grouped chapters and topics with direct access to PDF notes and curated lecture links.",
              },
              {
                icon: <FileText className="w-6 h-6 text-pink-600" />,
                iconBg: "bg-pink-50 border-pink-100",
                title: "Past Year Questions (PYQs)",
                desc: "Quickly open previous year question papers right from each subject to spot key patterns and prepare smarter.",
              },
              {
                icon: <Sparkles className="w-6 h-6 text-violet-600" />,
                iconBg: "bg-violet-50 border-violet-100",
                title: "Neo AI Study Buddy",
                desc: "Stuck on a concept or problem? Ask Neo for short, step-by-step explanations, examples, and pseudo-code.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white border border-slate-200 rounded-2xl p-7 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center ${feature.iconBg}`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-5">
                  {feature.title}
                </h3>
                <p className="text-slate-600 mt-2.5 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="bg-white border-t border-slate-200/80 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                About QueHUB
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
                Built for students, by students
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                At <strong className="text-slate-900">QueHUB</strong>, our mission is
                simple: bring together the academic resources engineering students rely on
                in one organized place. No more lost Drive links, cluttered group chats,
                or endless searching before exams.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Structured by academic year, subject, chapter, and topic",
                  "Fast, clean light interface built for long study sessions",
                  "Integrated AI tutor tailored for B.Tech / engineering doubts",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
                <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <span>Helping college learners study smarter every semester.</span>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80"
                  alt="Students studying together"
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
