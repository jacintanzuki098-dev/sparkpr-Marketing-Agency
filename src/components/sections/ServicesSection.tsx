import { Megaphone, Sparkles, Globe, Palette, Rocket, Heart, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const ServicesSection = () => {
  const mainServices = [
    {
      icon: Palette,
      title: "Marketing & Branding",
      description: "Campaign Strategy, Brand Positioning, Digital Ads, Visual Identity, and Market Research that sets you apart.",
      color: "text-primary"
    },
    {
      icon: Megaphone,
      title: "Public Relations",
      description: "Media Relations, Influencer Partnerships, Crisis Communications, Press Releases, and Reputation Management.",
      color: "text-accent"
    },
    {
      icon: Sparkles,
      title: "Digital Storytelling",
      description: "Content Creation, Social Media Management, SEO, Analytics, Video Production, and Brand Narratives.",
      color: "text-primary"
    }
  ];

  const specialties = [
    {
      icon: Globe,
      title: "Fashion PR Campaigns with Stylists",
      description: "Elevate your fashion brand with stunning campaigns that capture attention and drive engagement."
    },
    {
      icon: Rocket,
      title: "Tech Product Launches",
      description: "Launch your tech products with strategic PR that generates buzz and builds momentum."
    },
    {
      icon: Heart,
      title: "Faith-Based Campaigns",
      description: "Amplify donor impact with authentic storytelling that inspires generosity and change."
    },
    {
      icon: Users,
      title: "Community Engagement Storytelling",
      description: "Connect with communities through powerful narratives that drive real-world impact."
    }
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-primary">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Three powerful pillars that drive transformation for your brand
            </p>
          </div>

          {/* Main Services */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {mainServices.map((service, index) => (
              <Card 
                key={index} 
                className="border-2 hover:border-accent transition-smooth shadow-elegant hover:shadow-glow animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <service.icon className={`h-12 w-12 ${service.color} mb-4`} />
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Specialties */}
          <div className="bg-secondary rounded-2xl p-8 md:p-12 animate-fade-in">
            <h3 className="text-3xl font-black mb-8 text-primary text-center">
              Our Specialties
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {specialties.map((specialty, index) => (
                <div 
                  key={index} 
                  className="bg-background rounded-xl p-6 shadow-sm hover:shadow-elegant transition-smooth"
                >
                  <specialty.icon className="h-8 w-8 text-accent mb-4" />
                  <h4 className="text-xl font-bold mb-2 text-primary">{specialty.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{specialty.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
