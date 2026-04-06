import { questions } from "@/data/questions";
import QuestionCard from "@/components/QuestionCard";

export const metadata = {
  title: "Dashboard — JEE Practice Portal",
  description:
    "Attempt JEE practice questions with instant feedback. Test your knowledge in Physics, Chemistry, and Maths.",
};

export default function Dashboard() {
  return (
    <section className="relative min-h-[calc(100vh-65px)]">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-10 text-center">
          <h1 className="animate-fade-in-up text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Practice Questions
          </h1>
          <p
            className="animate-fade-in-up mt-3 text-neutral-400"
            style={{ animationDelay: "100ms" }}
          >
            Select an answer for each question. Results appear instantly.
          </p>

          {/* Subject pills */}
          <div
            className="animate-fade-in-up mt-5 flex flex-wrap justify-center gap-2"
            style={{ animationDelay: "200ms" }}
          >
            {["Physics", "Chemistry", "Mathematics"].map((subject) => (
              <span
                key={subject}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        {/* Questions */}
        <div className="stagger-children space-y-6">
          {questions.map((q, i) => (
            <QuestionCard key={q.id} question={q} index={i} />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-white/5 pt-8 text-center">
          <p className="text-sm text-neutral-500">
            ✨ More questions coming soon. Keep practicing!
          </p>
        </div>
      </div>
    </section>
  );
}
