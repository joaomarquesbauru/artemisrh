import { Card } from "@/components/ui/card";
import { Users, Briefcase, TrendingUp } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface AudienceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function Audience() {
  const { ref, isInView } = useInView();

  const audiences: AudienceItem[] = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Profissionais de RH e Recrutadores",
      description: "Que querem se atualizar e crescer na carreira com as práticas mais modernas do mercado.",
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Empresários e Líderes",
      description: "Que buscam contratações mais assertivas e estratégicas para suas equipes.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Pessoas em Transição de Carreira",
      description: "Que desejam ingressar na área de RH com base sólida e conhecimento atualizado.",
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <span className="text-white">Para quem é</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
              este treinamento?
            </span>
          </h2>
        </div>

        {/* Audience cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {audiences.map((audience, index) => (
            <Card
              key={index}
              className={`bg-gradient-to-br from-purple-900/20 to-purple-800/10 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 p-8 group hover:shadow-lg hover:shadow-purple-500/10 text-center ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}
              style={{
                animation: isInView ? `fadeInUp 0.6s ease-out ${index * 100}ms both` : 'none'
              }}
            >
              <div className="flex flex-col items-center space-y-4">
                <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-gradient-to-br from-purple-600 to-purple-500 text-purple-200 group-hover:text-white transition-colors mx-auto">
                  {audience.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">
                    {audience.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
