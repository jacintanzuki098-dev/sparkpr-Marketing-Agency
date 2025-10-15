import { Target, Eye, Users } from "lucide-react";
import teamPhoto from "@/assets/team-photo.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-primary">
              Who We Are
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Spark PR is more than a creative agency — we're your partners in transformation. 
              We believe in the power of authentic storytelling to ignite change, build connections, 
              and amplify voices that matter.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-fade-in">
              <img
                src={teamPhoto}
                alt="Spark PR Team"
                className="rounded-2xl shadow-elegant w-full h-auto"
              />
            </div>
            
            <div className="space-y-8 animate-fade-in-up">
              <div className="bg-background rounded-xl p-6 shadow-elegant hover:shadow-glow transition-smooth">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-primary">Our Mission</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Empower voices of hope and transformation through authentic, creative campaigns 
                      that resonate and inspire action.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-xl p-6 shadow-elegant hover:shadow-glow transition-smooth">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Eye className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-primary">Our Vision</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      To be Africa's leading PR partner for charities, Christian organizations, 
                      and impactful brands that drive positive change.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-xl p-6 shadow-elegant hover:shadow-glow transition-smooth">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-primary">Our Values</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Authenticity, creativity, ethics, and representation guide everything we do. 
                      We amplify underrepresented voices with dignity and purpose.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
