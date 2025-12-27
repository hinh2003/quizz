export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Choose a Problem',
      description: 'Browse curated algorithm challenges organized by pattern and difficulty',
    },
    {
      number: '02',
      title: 'Submit Your Solution',
      description: 'Share your code, explain your thinking, and submit for expert review',
    },
    {
      number: '03',
      title: 'Get Expert Feedback',
      description: 'Receive detailed comments on your logic, efficiency, and approach',
    },
    {
      number: '04',
      title: 'Learn & Improve',
      description: 'Understand your mistakes and refine your problem-solving skills',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            A simple, effective workflow designed for deep learning
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
              {/* Step card */}
              <div className="h-full">
              {/* Step number */}
              <div className="text-6xl font-bold text-slate-700 mb-4">
                {step.number}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>

                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-8 h-1 bg-gradient-to-r from-blue-400 to-transparent" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
