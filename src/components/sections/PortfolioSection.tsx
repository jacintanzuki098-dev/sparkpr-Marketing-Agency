import fashionImage from "@/assets/portfolio-fashion.jpg";
import techImage from "@/assets/portfolio-tech.jpg";
import communityImage from "@/assets/portfolio-community.jpg";

const PortfolioSection = () => {
  const projects = [
    {
      image: fashionImage,
      title: "Fashion PR Showcase",
      category: "Fashion & Lifestyle",
      description: "Stunning campaigns that blend style, storytelling, and social impact."
    },
    {
      image: techImage,
      title: "Tech Launch Events",
      category: "Technology",
      description: "Innovative product launches that generate buzz and drive adoption."
    },
    {
      image: communityImage,
      title: "Community Storytelling",
      category: "Social Impact",
      description: "Authentic narratives that inspire change and amplify voices."
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-primary">
              Our Work
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stories that spark change, campaigns that inspire action
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-elegant hover:shadow-glow transition-smooth">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[400px] object-cover group-hover:scale-110 transition-smooth duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent opacity-80 group-hover:opacity-90 transition-smooth" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-black mb-2">{project.title}</h3>
                    <p className="text-white/90 leading-relaxed">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in">
            <p className="text-muted-foreground mb-6">
              Ready to see your brand transform?
            </p>
            <button
              onClick={() => {
                const element = document.getElementById("contact");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-accent hover:text-accent/80 font-bold text-lg underline transition-smooth"
            >
              Let's create something amazing together →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
