import { FEATURES } from '../../constants';

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose LotusQuizz?
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            A platform designed for serious learners who want to master algorithms through real problems and expert feedback.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
            <div className="h-full p-8 bg-slate-700/40 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 border border-slate-600/50">
              {/* Icon */}
              <div className="text-5xl mb-4">{feature.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
