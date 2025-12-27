import { APP_NAME, APP_TAGLINE, CTA_PRIMARY, CTA_SECONDARY } from '../../constants';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 -z-10" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-block mb-6 px-4 py-2 bg-blue-900/50 rounded-full border border-blue-700">
          <span className="text-blue-300 text-sm font-medium">✨ Welcome to the Future of Learning</span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-6 leading-tight animate-fade-in-up">
          {APP_NAME}
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto animate-fade-in-up stagger-1">
          {APP_TAGLINE}
        </p>

        {/* Description */}
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in-up stagger-2">
          Join a community of learners solving algorithm problems. Get expert reviews on your code, 
          understand your mistakes, and grow through collaborative feedback.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up stagger-3">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105 shadow-lg">
            {CTA_PRIMARY}
          </button>
          <button className="px-8 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition transform hover:scale-105 shadow-lg">
            {CTA_SECONDARY}
          </button>
        </div>

        {/* Stats preview */}
        <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto animate-fade-in-up stagger-4">
          <div>
            <div className="text-2xl font-bold text-blue-400">1000+</div>
            <div className="text-sm text-gray-400">Problems</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400">500+</div>
            <div className="text-sm text-gray-400">Learners</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-pink-400">10K+</div>
            <div className="text-sm text-gray-400">Reviews</div>
          </div>
        </div>
      </div>
    </section>
  );
}
