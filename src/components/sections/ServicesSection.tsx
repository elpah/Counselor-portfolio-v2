import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  User,
  Briefcase,
  Mic,
  MessageSquare,
  Heart,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import individualCounselingImg from "@/assets/individual-counseling.jpg";
import groupCounselingImg from "@/assets/group-counseling.jpg";
import careerCoachingImg from "@/assets/career-coaching.jpg";
import conferenceSpeakingImg from "@/assets/conference-speaking.jpg";
import facilitatingImg from "@/assets/facilitating.jpg";
import relationshipCounselingImg from "@/assets/relationship-counseling.jpg";

const services = [
  {
    icon: User,
    name: "Individual Counselling",
    description:
      "Personalized one-on-one sessions tailored to your unique needs and challenges. Work through personal issues, develop coping strategies, and achieve your mental health goals in a confidential and supportive environment.",
    benefits: [
      "Confidential sessions",
      "Personalized treatment plans",
      "Flexible scheduling",
    ],
    image: individualCounselingImg,
  },
  {
    icon: Users,
    name: "Group Counselling",
    description:
      "Join supportive group sessions where you can share experiences, gain insights, and heal together with others facing similar challenges. Benefit from collective wisdom and peer support.",
    benefits: ["Shared experiences", "Peer support", "Cost-effective"],
    image: groupCounselingImg,
  },
  {
    icon: Briefcase,
    name: "Career Coaching",
    description:
      "Professional guidance to help you navigate your career path, overcome workplace challenges, and achieve your professional aspirations. Get expert advice on career transitions and development.",
    benefits: ["Goal setting", "Career planning", "Professional development"],
    image: careerCoachingImg,
  },
  {
    icon: Mic,
    name: "Conference Speaking",
    description:
      "Engaging and informative presentations on mental health, personal development, and counselling topics for conferences, seminars, and corporate events. Inspire and educate your audience.",
    benefits: ["Expert insights", "Engaging delivery", "Customized topics"],
    image: conferenceSpeakingImg,
  },
  {
    icon: MessageSquare,
    name: "Facilitating",
    description:
      "Expert facilitation for workshops, training sessions, and group discussions. Create productive and engaging learning environments that promote growth and understanding.",
    benefits: ["Interactive sessions", "Skill building", "Group dynamics"],
    image: facilitatingImg,
  },
  {
    icon: Heart,
    name: "Relationship Counselling",
    description:
      "Specialized counselling focused on building healthy, fulfilling relationships. Learn to heal past hurts, improve communication, and create lasting, meaningful connections.",
    benefits: [
      "Communication skills",
      "Conflict resolution",
      "Emotional healing",
    ],
    image: relationshipCounselingImg,
  },
];

const ServicesSection = () => {
  const header = useScrollAnimation();

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div
            ref={header.ref}
            className={`text-center mb-16 space-y-4 transition-all duration-1000 ${
              header.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Comprehensive Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional counselling services designed to support your journey
              towards mental health, emotional well-being, and personal growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              const cardAnimation = useScrollAnimation();
              return (
                <div
                  key={index}
                  ref={cardAnimation.ref}
                  className={`transition-all duration-700 ${
                    cardAnimation.isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <Card className="group relative overflow-hidden hover:shadow-small transition-all duration-500 border-border hover:border-primary/50 h-full">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-40 transition-opacity duration-500 z-0"
                      style={{ backgroundImage: `url(${service.image})` }}
                    />

                    <CardContent className="relative p-8 space-y-6 z-10">
                      <div className="flex items-start gap-4 items-center">
                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                          <Icon
                            className="text-primary group-hover:text-primary-foreground transition-colors"
                            size={30}
                          />
                        </div>
                        <div>
                          <h3 className="text-2xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                            {service.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-muted-foreground group-hover:text-gray-700 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="space-y-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-sm text-muted-foreground group-hover:text-gray-700">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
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

export default ServicesSection;
