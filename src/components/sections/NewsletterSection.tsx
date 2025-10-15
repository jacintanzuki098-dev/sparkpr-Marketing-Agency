import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const NewsletterSection = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Please enter your email",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Success!",
      description: "You've been subscribed to our newsletter."
    });

    setEmail("");
  };

  return (
    <section className="py-16 bg-gradient-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <Mail className="h-12 w-12 text-white mx-auto mb-4" />
          <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
            Stay Inspired
          </h3>
          <p className="text-lg text-white/90 mb-8">
            Subscribe to Spark and get creative insights, PR tips, and industry news delivered to your inbox.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 backdrop-blur-sm flex-1"
            />
            <Button 
              type="submit"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-glow"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
