import { FileText, Sparkles, BookOpen, HelpCircle } from "lucide-react";

export default function Featuressection() {
  const features = [
    {
      icon: FileText,
      title: "Previous Year Question Papers",
      text: "Access an organized archive of previous year question papers and frequently asked semester exam questions to focus on high-impact topics.",
    },
    {
      icon: Sparkles,
      title: "24/7 AI Study Buddy",
      text: "Get instant academic assistance through our built-in AI chatbot. Ask questions, clarify doubts, and receive step-by-step explanations.",
    },
    {
      icon: BookOpen,
      title: "Well-Organized Notes",
      text: "Open structured notes for every subject with key topics, chapter summaries, and linked video lectures to make revision effortless.",
    },
    {
      icon: HelpCircle,
      title: "Exam-Ready Practice",
      text: "Focus your last-minute preparation with topic-wise study resources designed for maximum clarity in minimal time.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid sm:grid-cols-2 gap-6">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
