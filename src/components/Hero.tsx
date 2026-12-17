import { Award, MapPin } from 'lucide-react';

const Hero = () => {
  // const scrollToSection = (sectionId: string) => {
  //   const element = document.getElementById(sectionId);
  //   element?.scrollIntoView({ behavior: 'smooth' });
  // };

  return (
    <section id="home" className="relative bg-black px-4 pb-4 pt-10 md:pb-6 md:pt-14">
      {/* Background Video Placeholder */}
      {/* <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-gradient-to-r from-sky-500/20 to-orange-500/20"></div>
      </div> */}

      <div className="relative z-10 mx-auto w-full text-center md:w-[80%] lg:w-[75%]">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold leading-snug text-white md:text-4xl">
              Aerial cinematography for Film, Tourism, Real Estate, and more.
            </h1>
          </div>

          {/* <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button
              onClick={() => scrollToSection('portfolio')}
              className="flex items-center space-x-2 bg-[#06B391] hover:bg-[#0A7389] text-white px-8 py-4 rounded-lg transition-all transform hover:scale-105 font-semibold text-lg"
            >
              <Play className="h-5 w-5" />
              <span>View Portfolio</span>
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center space-x-2 border-2 border-[#06B391] text-[#0A7389] hover:bg-[#a47764] hover:text-white px-8 py-4 rounded-lg transition-all transform hover:scale-105 font-semibold text-lg"
            >
              <span>Get Quote</span>
            </button>
          </div> */}

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <div className="flex items-center space-x-2 text-gray-400">
              <Award className="h-5 w-5 text-[#06B391]" />
              <span>Japan Category 2 &amp; EU A2 Certified</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <MapPin className="h-5 w-5 text-[#06B391]" />
              <span>Based in Tokyo · Germany &amp; Spain · Travel Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;