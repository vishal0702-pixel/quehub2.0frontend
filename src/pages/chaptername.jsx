import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ChevronRight,
  BookMarked,
  ArrowRight,
  Sparkles,
  Search,
  AlertCircle,
  Loader2,
  RefreshCw,
  FileText,
  ExternalLink,
} from "lucide-react";
import axiosclient from "../utils/axiosclient";
import { getApiErrorMessage, safeExternalUrl } from "../utils/formatters";
import Navbar from "../components.js/navbar";
import Footer from "../components.js/footer";

function Chaptername() {
  const { subjectname } = useParams();
  const decodedSubject = decodeURIComponent(subjectname || "");
  const [chapterlist, setChapterlist] = useState([]);
  const [pyqFiles, setPyqFiles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchChapters = async () => {
    setLoading(true);
    setError(null);
    try {
      const [chaptersRes, pyqRes] = await Promise.allSettled([
        axiosclient.get(`/chapter/${encodeURIComponent(decodedSubject)}/getchapters`),
        axiosclient.get(`/pyq/${encodeURIComponent(decodedSubject)}/getpyq`),
      ]);

      if (chaptersRes.status === "fulfilled") {
        setChapterlist(Array.isArray(chaptersRes.value.data) ? chaptersRes.value.data : []);
      } else {
        throw chaptersRes.reason;
      }

      if (pyqRes.status === "fulfilled" && Array.isArray(pyqRes.value.data)) {
        setPyqFiles(pyqRes.value.data.flatMap((doc) => doc.files || []));
      } else {
        setPyqFiles([]);
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load chapters for this subject."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (decodedSubject) {
      fetchChapters();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decodedSubject]);

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return chapterlist;
    return chapterlist.filter((c) => {
      const desc = c.description || c.discription || "";
      return (
        (c.chaptername || "").toLowerCase().includes(q) ||
        desc.toLowerCase().includes(q)
      );
    });
  }, [chapterlist, search]);

  const handleTopic = (chaptername) => {
    navigate(`/topics/${encodeURIComponent(chaptername)}/gettopics`);
  };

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
          <span className="font-medium text-slate-900">{decodedSubject}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {decodedSubject}
            </h1>
            <p className="mt-2 text-slate-600">
              Select a chapter to read topic notes and watch lecture videos.
            </p>
          </div>

          {chapterlist.length > 0 && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search chapters..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Left: Chapter list */}
          <div className="lg:col-span-2">
            {loading && (
              <div className="bg-white border border-slate-200 rounded-2xl py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
                <p className="text-sm font-medium">Loading chapters...</p>
              </div>
            )}

            {!loading && error && (
              <div className="bg-white border border-rose-200 rounded-2xl p-8 text-center">
                <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
                <h2 className="text-lg font-bold text-slate-900">
                  Couldn&apos;t load chapters
                </h2>
                <p className="text-sm text-slate-600 mt-1 mb-5">{error}</p>
                <button
                  type="button"
                  onClick={fetchChapters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
              </div>
            )}

            {!loading && !error && filteredChapters.length === 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                <BookMarked className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h2 className="text-lg font-bold text-slate-900">
                  {search ? "No matching chapters" : "No chapters available yet"}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  {search
                    ? `No chapters match "${search}".`
                    : "Chapters for this subject will appear here once added."}
                </p>
              </div>
            )}

            {!loading && !error && filteredChapters.length > 0 && (
              <div className="space-y-4">
                {filteredChapters.map((chapter, index) => {
                  const description = chapter.description || chapter.discription;
                  return (
                    <button
                      key={chapter._id}
                      type="button"
                      onClick={() => handleTopic(chapter.chaptername)}
                      className="w-full text-left group bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold text-sm flex items-center justify-center shrink-0">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {chapter.chaptername}
                          </h2>
                          {description ? (
                            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                              {description}
                            </p>
                          ) : (
                            <p className="text-sm text-slate-400 mt-1">
                              Click to explore topic notes and videos.
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-indigo-600 text-slate-500 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right sidebar: AI Tutor + PYQs */}
          <aside className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-50 via-white to-violet-50 border border-indigo-200 rounded-2xl p-6 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-4 shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Stuck on {decodedSubject}?
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Chat with Neo, your AI Study Buddy, for step-by-step explanations,
                examples, and quick exam revision.
              </p>
              <button
                type="button"
                onClick={() => navigate("/ai/chat")}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Open AI Tutor
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              <div className="flex items-center gap-2.5 mb-4">
                <FileText className="w-5 h-5 text-rose-500" />
                <h3 className="text-base font-bold text-slate-900">
                  Subject PYQs
                </h3>
              </div>

              {pyqFiles.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No previous year papers uploaded for this subject yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  {pyqFiles.map((file, idx) => {
                    const href = safeExternalUrl(file.link);
                    if (!href) return null;
                    return (
                      <li key={file._id || idx}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-sm text-slate-700 hover:text-indigo-700 transition-colors"
                        >
                          <span className="truncate font-medium">
                            {file.title || `Paper ${idx + 1}`}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Chaptername;
