import { Link } from "react-router-dom";
import { BarChart2, BrainCircuit, Boxes, Users } from "lucide-react";

const Homepage = ({ isDark }) => {
  const textColor = isDark ? "text-[#DEDED0]" : "text-[#0D1B2A]";
  const subText = isDark ? "text-[#BABF8F]" : "text-[#415A77]";
  const cardBg = isDark ? "bg-[#1B263B]" : "bg-[#DEDED0]";
  const borderColor = isDark ? "border-[#415A77]" : "border-[#BABF8F]";
  const accent = "text-[#BABF8F]";

  const cards = [
    {
      icon: BarChart2,
      title: "Usage Analytics",
      path: "/usage",
      description: "Track real-time network usage & optimize bandwidth.",
    },
    {
      icon: BrainCircuit,
      title: "AI Insights",
      path: "/ai-insights",
      description: "Get AI-driven monetization opportunities.",
    },
    {
      icon: Boxes,
      title: "Inventory Plans",
      path: "/inventory",
      description: "Manage services and program 5G APIs easily.",
    },
    {
      icon: Users,
      title: "Customer Intelligence",
      path: "/customers",
      description: "Understand user behavior & boost engagement.",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 mt-10 px-4 md:px-10">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Link
            key={index}
            to={card.path}
            className={`${cardBg} hover:bg-[#415A77] ${textColor} p-4 rounded-xl shadow-md transition-all min-h-[120px] flex flex-col justify-between`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`${accent} w-5 h-5`} />
              <h2 className="text-lg font-semibold">{card.title}</h2>
            </div>
            <p className={`text-xs ${subText}`}>{card.description}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default Homepage;
