import { useEffect, useState, useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Sparkles,
  Search,
  AlertCircle,
  Loader2,
  BookOpen,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { FaFilePdf, FaYoutube } from "react-icons/fa";
import axiosclient from "../utils/axiosclient";
import { getApiErrorMessage, safeExternalUrl } from "../utils/formatters";
import Navbar from "../components.js/navbar";
import Footer from "../components.js/footer";

function TopicsNotes() {
  const { chaptername } = useParams();
  const decodedChapter = decodeURIComponent(chaptername || "");
  const [topics, setTopics] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchTopics = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosclient.get(
        `/topics/${encodeURIComponent(decodedChapter)}/gettopics`
      );
      setTopics(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load topics for this chapter."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (decodedChapter) {
      fetchTopics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decodedChapter]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter((t) => {
      const desc = t.description || t.discription || "";
      return (
        (t.topicname || "").toLowerCase().includes(q) ||
        desc.toLowerCase().includes(q)
      );
    });
  }, [topics, search]);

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
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Chapters
          </button>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-slate-900">{decodedChapter}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {decodedChapter}
            </h1>
            <p className="mt-2 text-slate-600">
              Topic notes, PDFs, and curated video lectures for this chapter.
            </p>
          </div>

          {topics.length > 0 && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          )}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            <p className="text-sm font-medium">Loading topics...</p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-white border border-rose-200 rounded-2xl p-8 text-center max-w-lg mx-auto">
            <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-900">
              Couldn&apos;t load topics
            </h2>
            <p className="text-sm text-slate-600 mt-1 mb-5">{error}</p>
            <button
              type="button"
              onClick={fetchTopics}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredTopics.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-lg mx-auto">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-900">
              {search ? "No matching topics" : "No topics available yet"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {search
                ? `No topics match "${search}".`
                : "Study notes and videos for this chapter will appear here soon."}
            </p>
          </div>
        )}

        {!loading && !error && filteredTopics.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTopics.map((topic) => {
              const description = topic.description || topic.discription;
              const notes = Array.isArray(topic.notes) ? topic.notes : [];
              const videos = Array.isArray(topic.videos) ? topic.videos : [];

              return (
                <article
                  key={topic._id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all flex flex-col"
                >
                  <h2 className="text-xl font-bold text-slate-900">
                    {topic.topicname}
                  </h2>
                  {description && (
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {description}
                    </p>
                  )}

                  {/* Notes */}
                  <div className="mt-5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                      Notes ({notes.length})
                    </h3>
                    {notes.length > 0 ? (
                      <ul className="space-y-2">
                        {notes.map((note, index) => {
                          const href = safeExternalUrl(note.link);
                          return (
                            <li key={note._id || index}>
                              {href ? (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 transition-colors"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                                      <FaFilePdf className="text-sm" />
                                    </span>
                                    <span className="text-sm font-medium text-slate-800 truncate">
                                      {note.title}
                                    </span>
                                  </div>
                                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                </a>
                              ) : (
                                <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-500">
                                  {note.title} (invalid link)
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-400 italic">
                        No notes available yet.
                      </p>
                    )}
                  </div>

                  {/* Videos */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                      Videos ({videos.length})
                    </h3>
                    {videos.length > 0 ? (
                      <ul className="space-y-2">
                        {videos.map((video, index) => {
                          const href = safeExternalUrl(video.videolink);
                          return (
                            <li key={video._id || index}>
                              {href ? (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-red-50/70 border border-slate-200 hover:border-red-200 transition-colors"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                                      <FaYoutube className="text-base" />
                                    </span>
                                    <span className="text-sm font-medium text-slate-800 truncate">
                                      {video.title}
                                    </span>
                                  </div>
                                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                </a>
                              ) : (
                                <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-500">
                                  {video.title} (invalid link)
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-400 italic">
                        No videos available yet.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* AI Doubt Support CTA */}
        <section className="mt-16 bg-gradient-to-r from-indigo-50 via-white to-violet-50 border border-indigo-200 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Neo AI Study Buddy
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Need help understanding {decodedChapter}?
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Ask Neo to break down tough concepts into short, numbered steps with simple
              examples.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/ai/chat")}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Open AI Chat Box
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default TopicsNotes;
