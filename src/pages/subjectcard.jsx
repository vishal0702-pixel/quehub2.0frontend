import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  BookOpen,
  ChevronRight,
  Search,
  FileText,
  ArrowRight,
  AlertCircle,
  Loader2,
  X,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import axiosclient from "../utils/axiosclient";
import {
  formatYearLabel,
  getApiErrorMessage,
  safeExternalUrl,
} from "../utils/formatters";
import Navbar from "../components.js/navbar";
import Footer from "../components.js/footer";

const SUBJECT_GRADIENTS = [
  "from-indigo-500 to-blue-500",
  "from-violet-500 to-indigo-500",
  "from-sky-500 to-cyan-500",
  "from-emerald-500 to-teal-500",
  "from-pink-500 to-rose-500",
  "from-amber-500 to-orange-500",
];

function SubjectCard() {
  const { year } = useParams();
  const decodedYear = decodeURIComponent(year || "");
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // PYQ Modal state
  const [pyqSubject, setPyqSubject] = useState(null);
  const [pyqDocs, setPyqDocs] = useState([]);
  const [pyqLoading, setPyqLoading] = useState(false);
  const [pyqError, setPyqError] = useState(null);

  const navigate = useNavigate();

  const fetchSubjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosclient.get(
        `/subject/${encodeURIComponent(decodedYear)}/getsubject`
      );
      setSubjects(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load subjects for this year."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (decodedYear) {
      fetchSubjects();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decodedYear]);

  const filteredSubjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return subjects;
    return subjects.filter((s) =>
      (s.subjectname || "").toLowerCase().includes(q)
    );
  }, [subjects, search]);

  const handleOpenChapters = (subjectname) => {
    navigate(`/chapter/${encodeURIComponent(subjectname)}/getchapters`);
  };

  const handleOpenPyqs = async (e, subjectname) => {
    e.stopPropagation();
    setPyqSubject(subjectname);
    setPyqDocs([]);
    setPyqError(null);
    setPyqLoading(true);
    try {
      const response = await axiosclient.get(
        `/pyq/${encodeURIComponent(subjectname)}/getpyq`
      );
      setPyqDocs(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setPyqError(getApiErrorMessage(err, "Failed to load PYQs for this subject."));
    } finally {
      setPyqLoading(false);
    }
  };

  const closePyqModal = () => {
    setPyqSubject(null);
    setPyqDocs([]);
    setPyqError(null);
  };

  const pyqFiles = pyqDocs.flatMap((doc) => doc.files || []);
  const yearLabel = formatYearLabel(decodedYear);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500 mb-6">
          <Link to="/" className="hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/year" className="hover:text-indigo-600 transition-colors">
            Academic Years
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-slate-900">{yearLabel}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {yearLabel} Subjects
            </h1>
            <p className="mt-2 text-slate-600">
              Open a subject to explore chapters, notes, videos, or view PYQs directly.
            </p>
          </div>

          {subjects.length > 0 && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search subjects..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          )}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            <p className="text-sm font-medium">Loading subjects...</p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-white border border-rose-200 rounded-2xl p-8 text-center max-w-lg mx-auto shadow-xs">
            <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-900">Couldn&apos;t load subjects</h2>
            <p className="text-sm text-slate-600 mt-1 mb-5">{error}</p>
            <button
              type="button"
              onClick={fetchSubjects}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredSubjects.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-lg mx-auto">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-900">
              {search ? "No matching subjects" : "No subjects found"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {search
                ? `No subjects match "${search}".`
                : `No subjects have been added for ${yearLabel} yet.`}
            </p>
          </div>
        )}

        {!loading && !error && filteredSubjects.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSubjects.map((subj, idx) => {
              const gradient = SUBJECT_GRADIENTS[idx % SUBJECT_GRADIENTS.length];
              return (
                <div
                  key={subj._id}
                  onClick={() => handleOpenChapters(subj.subjectname)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenChapters(subj.subjectname);
                    }
                  }}
                  className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col"
                >
                  <div
                    className={`h-24 bg-gradient-to-br ${gradient} p-5 flex items-end justify-between text-white`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold bg-white/20 px-2.5 py-1 rounded-full">
                      {yearLabel}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {subj.subjectname}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 flex-1">
                      Chapters, topic notes, video tutorials, and past year papers.
                    </p>

                    <div className="mt-5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenChapters(subj.subjectname);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Chapters
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleOpenPyqs(e, subj.subjectname)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 text-sm font-medium transition-colors cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        PYQs
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* PYQ Modal */}
      {pyqSubject && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closePyqModal}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  PYQs — {pyqSubject}
                </h2>
                <p className="text-xs text-slate-500">Previous Year Question Papers</p>
              </div>
              <button
                type="button"
                onClick={closePyqModal}
                aria-label="Close modal"
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              {pyqLoading && (
                <div className="flex flex-col items-center justify-center py-10 gap-2 text-slate-500">
                  <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
                  <span className="text-sm">Loading PYQs...</span>
                </div>
              )}

              {!pyqLoading && pyqError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{pyqError}</span>
                </div>
              )}

              {!pyqLoading && !pyqError && pyqFiles.length === 0 && (
                <div className="text-center py-10 text-slate-500">
                  <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700">
                    No PYQs uploaded yet
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Check back later for previous year question papers.
                  </p>
                </div>
              )}

              {!pyqLoading && !pyqError && pyqFiles.length > 0 && (
                <ul className="space-y-2.5">
                  {pyqFiles.map((file, idx) => {
                    const href = safeExternalUrl(file.link);
                    return (
                      <li key={file._id || idx}>
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-9 h-9 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                                <FileText className="w-4 h-4" />
                              </div>
                              <span className="text-sm font-medium text-slate-800 truncate">
                                {file.title || `Question Paper ${idx + 1}`}
                              </span>
                            </div>
                            <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                          </a>
                        ) : (
                          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500">
                            {file.title || `Question Paper ${idx + 1}`} (link unavailable)
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default SubjectCard;
