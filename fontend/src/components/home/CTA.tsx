import { CTA_PRIMARY } from '../../constants';

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in-up">
          Ready to Master Algorithms?
        </h2>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto animate-fade-in-up stagger-1">
          Join hundreds of learners practicing together. No scores, no leaderboards—just pure learning through constructive feedback.
        </p>
        <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105 animate-fade-in-up stagger-2">
          {CTA_PRIMARY}
        </button>
      </div>
    </section>
  );
}
