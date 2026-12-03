import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - Dynamic Graphic / Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background"></div>
        <div className="relative z-10 text-center px-12">
          <div className="inline-flex items-center justify-center p-4 bg-primary/20 rounded-2xl mb-8 border border-primary/30 backdrop-blur-xl">
            <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-text mb-4 tracking-tight">Reflect Your Mind</h1>
          <p className="text-textMuted text-lg max-w-md mx-auto">
            Your personal, AI-powered emotional journal. Discover patterns, track your mood, and grow.
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 -left-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-fear/20 rounded-full blur-3xl"></div>
      </div>

      {/* Right side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative z-10">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
