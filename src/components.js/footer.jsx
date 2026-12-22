import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                Que<span className="text-indigo-600">HUB</span>
              </span>
            </Link>
            <p className="mt-2 text-sm text-slate-500 max-w-sm">
              Your unified academic hub for notes, PYQs, video lectures, and AI-powered
              doubt resolution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <Link to="/" className="hover:text-indigo-600 transition-colors">
              Home
            </Link>
            <Link to="/year" className="hover:text-indigo-600 transition-colors">
              Resources
            </Link>
            <Link to="/ai/chat" className="hover:text-indigo-600 transition-colors">
              Neo AI Tutor
            </Link>
            <Link to="/login" className="hover:text-indigo-600 transition-colors">
              Log in
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {[
              { icon: FaTwitter, label: "Twitter", href: "https://twitter.com" },
              { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com" },
              { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
              { icon: FaGithub, label: "GitHub", href: "https://github.com" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <span>© {year} QueHUB. All rights reserved.</span>
          <span>Made for college &amp; engineering students.</span>
        </div>
      </div>
    </footer>
  );
}
