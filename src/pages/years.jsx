import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  ArrowRight,
  ChevronRight,
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import axiosclient from "../utils/axiosclient";
import {
  formatYearLabel,
  getYearSubtitle,
  getApiErrorMessage,
} from "../utils/formatters";
import Navbar from "../components.js/navbar";
import Footer from "../components.js/footer";

const CARD_ACCENTS = [
  {
    badge: "bg-indigo-50 text-indigo-700 border-indigo-100",
    bar: "from-indigo-500 to-blue-500",
    iconBg: "bg-indigo-50 text-indigo-600",
  },
  {
    badge: "bg-violet-50 text-violet-700 border-violet-100",
    bar: "from-violet-500 to-purple-500",
    iconBg: "bg-violet-50 text-violet-600",
  },
  {
    badge: "bg-sky-50 text-sky-700 border-sky-100",
    bar: "from-sky-500 to-cyan-500",
    iconBg: "bg-sky-50 text-sky-600",
  },
  {
    badge: "bg-pink-50 text-pink-700 border-pink-100",
    bar: "from-pink-500 to-rose-500",
    iconBg: "bg-pink-50 text-pink-600",
  },
];

function Years() {
  const [yeardata, setYeardata] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchYears = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosclient.get("/year");
      setYeardata(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load academic years."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchYears();
  }, []);

  const handleYearClick = (year) => {
    navigate(`/subject/${encodeURIComponent(year)}/getsubject`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
          <Link to="/" className="hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-slate-900">Academic Years</span>
        </nav>

        <div className="max-w-2xl mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Select your academic year
          </h1>
          <p className="mt-2.5 text-slate-600">
            Choose a year to browse subjects, organized chapter notes, video tutorials,
            and past year question papers.
          </p>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            <p className="text-sm font-medium">Loading academic years...</p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-white border border-rose-200 rounded-2xl p-8 text-center max-w-lg mx-auto shadow-xs">
            <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-900">Couldn&apos;t load years</h2>
            <p className="text-sm text-slate-600 mt-1 mb-5">{error}</p>
            <button
              type="button"
              onClick={fetchYears}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && yeardata.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-lg mx-auto">
            <CalendarDays className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-900">No academic years yet</h2>
            <p className="text-sm text-slate-500 mt-1">
              Academic resources will appear here once added to the database.
            </p>
          </div>
        )}

        {!loading && !error && yeardata.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {yeardata.map((yearObj, index) => {
              const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
              const label = formatYearLabel(yearObj.year);
              return (
                <button
                  key={yearObj._id}
                  type="button"
                  onClick={() => handleYearClick(yearObj.year)}
                  className="group text-left bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col"
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${accent.bar}`} />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${accent.iconBg}`}
                      >
                        <CalendarDays className="w-6 h-6" />
                      </div>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${accent.badge}`}
                      >
                        Year {index + 1}
                      </span>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {label}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                      {getYearSubtitle(yearObj.year)}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
                      Browse subjects
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Years;
