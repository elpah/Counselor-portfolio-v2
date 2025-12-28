import { GraduationCap, Award, Briefcase, Heart } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const AboutSection = () => {
  const header = useScrollAnimation();
  const leftGrid = useScrollAnimation();
  const rightGrid = useScrollAnimation();
  const bottomCard = useScrollAnimation();
  
  return (
    <section id="about" className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div 
            ref={header.ref}
            className={`text-center mb-16 space-y-4 transition-all duration-1000 ${
              header.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              About Bless Kofi Asiedu
            </h2>
            <p className="text-xl text-muted-foreground">
              Licensed Professional with Years of Proven Excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div 
              ref={leftGrid.ref}
              className={`space-y-6 transition-all duration-1000 ${
                leftGrid.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    Licensed Professional
                  </h3>
                  <p className="text-muted-foreground">
                    Licensed with the Ghana Psychology Council with several years of counselling
                    experience
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    Executive Leadership
                  </h3>
                  <p className="text-muted-foreground">
                    CEO of Kissel Group and COO of Express Group, demonstrating exceptional
                    leadership skills
                  </p>
                </div>
              </div>
            </div>

            <div 
              ref={rightGrid.ref}
              className={`space-y-6 transition-all duration-1000 delay-300 ${
                rightGrid.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    Academic Expertise
                  </h3>
                  <p className="text-muted-foreground">
                    Lecturer teaching Counselling, Psychology, and Education courses at two
                    universities in Ghana
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    Passionate Approach
                  </h3>
                  <p className="text-muted-foreground">
                    Natural passion for counselling combined with expertise makes him a
                    sought-after professional
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div 
            ref={bottomCard.ref}
            className={`bg-card rounded-2xl p-8 md:p-12 shadow-soft transition-all duration-1000 ${
              bottomCard.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-lg text-card-foreground leading-relaxed mb-6">
              Bless Kofi Asiedu is a seasoned counselling professional, licensed with the Ghana
              Psychology Council, with several years of experience in counselling. He has achieved
              remarkable results and earned numerous referrals.
            </p>
            <p className="text-lg text-card-foreground leading-relaxed mb-6">
              Bless serves as CEO of Kissel Group and COO of Express Group. As a lecturer, he
              teaches Counselling, Psychology, and Education courses at two universities in Ghana.
            </p>
            <p className="text-lg text-card-foreground leading-relaxed">
              His natural passion for counselling, combined with his expertise and experience,
              makes him a sought-after professional. Combining therapeutic techniques with love
              coaching expertise, Bless Kofi empowers you to build healthy relationships and create
              the fulfilling love life you deserve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
