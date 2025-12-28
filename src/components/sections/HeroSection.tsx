import { useEffect, useState } from "react";
import { Award, Users, TrendingUp } from "lucide-react";
import counselorImage from "@/assets/counselor-portrait.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const HeroSection = () => {
  const [experience, setExperience] = useState(0);
  const [clients, setClients] = useState(0);
  const [awards, setAwards] = useState(0);
  const leftContent = useScrollAnimation();
  const rightContent = useScrollAnimation();

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const experienceTarget = 12;
    const clientsTarget = 100;
    const awardsTarget = 10;

    const experienceIncrement = experienceTarget / steps;
    const clientsIncrement = clientsTarget / steps;
    const awardsIncrement = awardsTarget / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setExperience(Math.min(Math.floor(experienceIncrement * currentStep), experienceTarget));
      setClients(Math.min(Math.floor(clientsIncrement * currentStep), clientsTarget));
      setAwards(Math.min(Math.floor(awardsIncrement * currentStep), awardsTarget));

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 bg-gradient-subtle overflow-hidden"
    >
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div 
              ref={leftContent.ref}
              className={`space-y-8 text-center lg:text-left transition-all duration-1000 ${
                leftContent.isVisible 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-12'
              }`}
            >
              {/* Hero Title */}
              <div className="space-y-4 animate-fade-in">
                <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight">
                  BLESS KOFI ASIEDU
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground">
                  Licensed Professional Counsellor
                </p>
              </div>

              {/* Metrics - Smaller */}
              <div className="grid grid-cols-3 gap-4 py-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-center lg:justify-start gap-1 text-primary">
                    <TrendingUp size={20} />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground">
                    {experience}+
                  </div>
                  <div className="text-xs text-muted-foreground font-medium">Years Experience</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center lg:justify-start gap-1 text-primary">
                    <Users size={20} />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground">
                    {clients}+
                  </div>
                  <div className="text-xs text-muted-foreground font-medium">Clients Helped</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center lg:justify-start gap-1 text-primary">
                    <Award size={20} />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground">
                    {awards}+
                  </div>
                  <div className="text-xs text-muted-foreground font-medium">Awards Received</div>
                </div>
              </div>

              {/* Main Tagline */}
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                  Find Direction, Not Speed
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground">
                  Save Time, Money & Resources with Professional Guidance and Support
                </p>
              </div>

              {/* Purpose Statement */}
              <div className="bg-card rounded-2xl p-6 shadow-soft">
                <p className="text-base text-card-foreground leading-relaxed">
                  Explore the significance of counselling in promoting mental health, emotional
                  well-being, and personal growth. Bless Kofi Asiedu helps you heal past hurts and
                  equips you with the tools to build fulfilling, lasting relationships.
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div 
              ref={rightContent.ref}
              className={`relative transition-all duration-1000 delay-300 ${
                rightContent.isVisible 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-12'
              }`}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-medium">
                <img
                  src={counselorImage}
                  alt="Bless Kofi Asiedu - Professional Counsellor"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>
              {/* Decorative element */}
              <div className="absolute -z-10 top-8 -right-8 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute -z-10 -bottom-8 -left-8 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
