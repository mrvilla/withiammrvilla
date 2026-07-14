import { Home, Film, MapPin, Camera, Clapperboard, Compass } from 'lucide-react';
import GradientButton from './GradientButton';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Real Estate & Lifestyle",
      description: "Aerial photography and video that showcase properties and lifestyle locations from unique perspectives.",
      features: ["Property Showcases", "Neighborhood Overviews", "Lifestyle Visuals", "Listing Content"],
      popular: false
    },
    {
      icon: Film,
      title: "Aerial Cinematography",
      description: "Creative aerial visuals for films, commercials, documentaries, and branded storytelling.",
      features: ["Cinematic Aerial Footage", "Creative Visuals", "Production Support", "Color-Graded Deliverables"],
      popular: true
    },
    {
      icon: MapPin,
      title: "Travel & Tourism",
      description: "Destination films and travel visuals that capture place, atmosphere, and hospitality experiences.",
      features: ["Destination Films", "Tourism Campaigns", "Hospitality Content", "Location Storytelling"],
      popular: false
    },
    {
      icon: Clapperboard,
      title: "Events & Culture",
      description: "Aerial coverage for cultural events, performances, and documentary-style storytelling.",
      features: ["Event Coverage", "Cultural Documentaries", "Performance Visuals", "Location Scouting"],
      popular: false
    },
    {
      icon: Camera,
      title: "Social Media Content",
      description: "Vertical reels and short-form edits ready for Instagram, YouTube, and Facebook.",
      features: ["Reels & Shorts", "Promotional Cuts", "Platform-Ready Edits", "High-Res Deliverables"],
      popular: false
    },
    {
      icon: Compass,
      title: "Custom & Scouting",
      description: "Tailored aerial solutions and exploration shoots for unique creative or commercial briefs.",
      features: ["Custom Shot Lists", "Location Scouting", "Creative Collaborations", "Flexible Packages"],
      popular: false
    }
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From real estate and tourism to cinematic storytelling and social content,
            professional drone videography tailored to your project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className={`relative bg-black rounded-2xl p-8 border ${
                  service.popular
                    ? 'border-[#06B391] shadow-lg shadow-[#06B391]/20'
                    : 'border-gray-700'
                } transition-all hover:border-[#06B391] hover:shadow-lg hover:shadow-[#06B391]/10 group`}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#0A7389] text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="bg-[#06B391]/20 p-3 rounded-xl inline-flex mb-4 group-hover:bg-[#06B391]/30 transition-colors">
                    <IconComponent className="h-8 w-8 text-[#06B391]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2 text-gray-300">
                      <div className="w-1.5 h-1.5 bg-[#06B391] rounded-full"></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="bg-black rounded-2xl p-8 border border-gray-600">
            <h3 className="text-2xl font-bold text-white mb-4">Need Something Custom?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Every project is unique. We work closely with clients to create tailored aerial solutions
              that meet your specific requirements, timeline, and budget.
            </p>
            <GradientButton onClick={scrollToContact} className="text-white px-8 py-3 rounded-lg transition-colors font-semibold">
              Discuss Your Project
            </GradientButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
