import { Card, CardContent } from "@/components/ui/card";
import { Users, User, Briefcase, Mic, MessageSquare } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import individualCounselingImg from "@/assets/individual-counseling.jpg";
import groupCounselingImg from "@/assets/group-counseling.jpg";
import careerCoachingImg from "@/assets/career-coaching.jpg";
import conferenceSpeakingImg from "@/assets/conference-speaking.jpg";
import facilitatingImg from "@/assets/facilitating.jpg";

const services = [
  {
    icon: User,
    name: "Individual Counselling",
    description: "One-on-one sessions focused on your personal growth and well-being",
    image: individualCounselingImg,
  },
  {
    icon: Users,
    name: "Group Counselling",
    description: "Supportive group sessions for shared experiences and healing",
    image: groupCounselingImg,
  },
  {
    icon: Briefcase,
    name: "Career Coaching",
    description: "Professional guidance to help you achieve your career goals",
    image: careerCoachingImg,
  },
  {
    icon: Mic,
    name: "Conference Speaking",
    description: "Engaging presentations on mental health and personal development",
    image: conferenceSpeakingImg,
  },
  {
    icon: MessageSquare,
    name: "Facilitating",
    description: "Expert facilitation for workshops and group discussions",
    image: facilitatingImg,
  },
];

const ServicesPreview = () => {
  const header = useScrollAnimation();
  
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div 
            ref={header.ref}
            className={`text-center mb-16 space-y-4 transition-all duration-1000 ${
              header.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Professional Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive counselling and coaching services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              const cardAnimation = useScrollAnimation();
              return (
                <div
                  key={index}
                  ref={cardAnimation.ref}
                  className={`transition-all duration-700 ${
                    cardAnimation.isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <Card className="group relative overflow-hidden hover:shadow-medium transition-all duration-500 border-border hover:border-primary/50 h-full"
                  >
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-0"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  
                  <CardContent className="relative p-6 space-y-4 z-10">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <Icon className="text-primary group-hover:text-primary-foreground transition-colors" size={28} />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {service.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
