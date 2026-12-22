export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xs">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <img
            className="w-full h-72 sm:h-80 object-cover"
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
            alt="Students collaborating on QueHUB"
            loading="lazy"
          />
        </div>

        <div className="text-slate-700 leading-relaxed space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            About QueHUB
          </h2>
          <p>
            We are a group of passionate Computer Science and IT students who built
            QueHUB to make exam preparation faster, smarter, and more accessible for
            everyone.
          </p>
          <p>
            Our mission is simple — bring essential resources like previous year
            question papers, important topics, AI-powered doubt solving, and
            well-structured notes into one clean, distraction-free place.
          </p>
        </div>
      </div>
    </section>
  );
}
