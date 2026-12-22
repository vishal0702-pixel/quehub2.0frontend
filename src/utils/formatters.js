const YEAR_LABELS = {
  first_year: "1st Year",
  second_year: "2nd Year",
  third_year: "3rd Year",
  fourth_year: "4th Year",
};

const YEAR_SUBTITLES = {
  first_year: "Foundations, math, physics, and core engineering basics",
  second_year: "Core branch subjects, data structures, and fundamentals",
  third_year: "Advanced specialization, systems, and lab resources",
  fourth_year: "Final year electives, projects, and placement prep",
};

export function formatYearLabel(year) {
  if (!year) return "Academic Year";
  if (YEAR_LABELS[year]) return YEAR_LABELS[year];
  return String(year)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getYearSubtitle(year) {
  return (
    YEAR_SUBTITLES[year] ||
    "Browse subjects, structured chapter notes, videos, and PYQs"
  );
}

export function safeExternalUrl(url) {
  if (!url || typeof url !== "string") return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function getApiErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  if (error?.message === "Network Error") {
    return "Cannot reach the server. Please check your connection and try again.";
  }
  return error?.message || fallback;
}
