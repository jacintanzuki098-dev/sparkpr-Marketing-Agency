import { Flame } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2 group">
      <div className="relative">
        <Flame className="h-8 w-8 text-accent animate-glow" />
        <div className="absolute inset-0 gradient-spark opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <span className="text-2xl font-black tracking-tight text-primary">
        Spark <span className="text-accent">PR</span>
      </span>
    </div>
  );
};

export default Logo;
