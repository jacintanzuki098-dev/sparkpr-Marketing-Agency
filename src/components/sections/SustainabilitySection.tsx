import { Leaf, Users, Volume2, Shield } from "lucide-react";
import sustainabilityImage from "@/assets/sustainability.jpg";

const SustainabilitySection = () => {
  const values = [
    {
      icon: Leaf,
      title: "Eco-Conscious Campaigns",
      description: "We promote sustainable shoots and campaigns that respect our planet and communities."
    },
    {
      icon: Shield,
      title: "Dignity & Representation",
      description: "Every story we tell honors the dignity and humanity of the people we feature."
    },
    {
      icon: Volume2,
      title: "Amplifying Voices",
      description: "We champion underrepresented communities through authentic, powerful storytelling."
    },
    {
      icon: Users,
      title: "Inclusive Storytelling",
      description: "Diversity isn't a checkbox—it's the foundation of meaningful creative work."
    }
  ];

  return (
    <section id="sustainability" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-primary">
              Sustainability & Ethics
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We believe great storytelling comes with great responsibility
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div className="animate-fade-in order-2 md:order-1">
              <img
                src={sustainabilityImage}
                alt="Sustainability and Ethics"
                className="rounded-2xl shadow-elegant w-full h-auto"
              />
            </div>
            
            <div className="space-y-6 animate-fade-in-up order-1 md:order-2">
              {values.map((value, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 bg-secondary rounded-xl p-6 hover:shadow-elegant transition-smooth"
                >
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-center text-white animate-fade-in">
            <h3 className="text-3xl font-black mb-4">
              Our Commitment to You
            </h3>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto opacity-90">
              At Spark PR, ethics aren't optional—they're essential. We partner with brands 
              who share our commitment to positive impact, sustainable practices, and authentic 
              representation. Together, we create campaigns that don't just look good—they do good.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
