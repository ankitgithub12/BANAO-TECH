import FloatingAvatars from '../components/FloatingAvatars';
import Button from '../components/Button';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <FloatingAvatars />
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-mesh pointer-events-none opacity-50"></div>
      <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-purple/20 blur-[120px] rounded-full"></div>
      <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-primary/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
          Beautiful Landing Page <br />
          <span className="text-gradient-primary">Design for You</span>
        </h1>
        <p className="text-lg md:text-xl opacity-60 max-w-2xl mx-auto mb-10">
          A good design is not only aesthetically pleasing, but also functional.
          It should be able to solve the problem and serve the purpose.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" className="w-full sm:w-auto px-8 py-4 text-lg">
            Download template
          </Button>
        </div>

        {/* Mockup Image Area */}
        <div className="mt-20 relative px-4">
          <div className="relative z-10 mx-auto max-w-5xl aspect-[16/9] bg-[color:--color-surface] border border-[color:--color-border-main] rounded-3xl overflow-hidden shadow-2xl">
            {/* This will be replaced with actual dashboard screenshot or mockup */}
            <div className="w-full h-full flex flex-col p-4 md:p-8">
              <div className="flex gap-4 mb-8">
                <div className="w-1/4 h-32 bg-[color:--color-border-main] rounded-2xl animate-pulse"></div>
                <div className="w-1/2 h-32 bg-[color:--color-border-main] rounded-2xl animate-pulse"></div>
                <div className="w-1/4 h-32 bg-[color:--color-border-main] rounded-2xl animate-pulse"></div>
              </div>
              <div className="flex-1 bg-[color:--color-border-main] rounded-2xl animate-pulse"></div>
            </div>
          </div>
          {/* Decorative shapes around mockup */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square bg-gradient-to-b from-primary-purple/10 to-transparent blur-3xl opacity-50"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
