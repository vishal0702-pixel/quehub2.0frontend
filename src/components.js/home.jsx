import { useEffect } from "react";
import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { GraduationCap } from "lucide-react";
import { checkUser } from "../authsllice";
import Landingpage from "./landingpage";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Years from "../pages/years";
import SubjectCard from "../pages/subjectcard";
import Chaptername from "../pages/chaptername";
import TopicsNotes from "../pages/topicscontent";
import Aisupport from "../pages/aisupport";

function RequireAuth({ children }) {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname, message: "Please log in to chat with Neo AI Tutor." }}
      />
    );
  }

  return children;
}

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
        <GraduationCap className="w-8 h-8" />
      </div>
      <h1 className="text-5xl font-extrabold text-slate-900 mb-3">404</h1>
      <p className="text-slate-600 max-w-md mb-8">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default function Home() {
  const { authChecked } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkUser());
  }, [dispatch]);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md animate-pulse">
          <GraduationCap className="w-6 h-6" />
        </div>
        <p className="text-sm font-medium text-slate-500">Loading QueHUB...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Landingpage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/year" element={<Years />} />
      <Route path="/subject/:year/getsubject" element={<SubjectCard />} />
      <Route path="/chapter/:subjectname/getchapters" element={<Chaptername />} />
      <Route path="/topics/:chaptername/gettopics" element={<TopicsNotes />} />
      <Route path="/aisupport" element={<Navigate to="/ai/chat" replace />} />
      <Route
        path="/ai/chat"
        element={
          <RequireAuth>
            <Aisupport />
          </RequireAuth>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
