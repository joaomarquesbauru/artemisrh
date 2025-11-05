import { Card } from "@/components/ui/card";
import { CheckCircle2, Users, BookOpen, Award, Zap, Network, FileText } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function Benefits() {
  const { ref, isInView } = useInView();

  const benefits: Benefit[] = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Aprenda com quem já capacitou mais de 5.000 profissionais",
      description: "Experiência prática em RH com domínio em inteligência artificial aplicada a pessoas.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Metodologia prática, leve e aplicável desde o primeiro encontro",
      description: "Com foco em resultados reais e imediatos.",
    },
    {
      icon: <Network className="w-6 h-6" />,
      title: "Grupo exclusivo de networking no WhatsApp",
      description: "Dicas diárias, atualizações, tendências de mercado e networking entre profissionais de RH de todo o Brasil.",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Conteúdos alinhados às práticas modernas do mercado",
      description: "Unindo recrutamento por competências, inteligência artificial e branding empregador.",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Modelos e materiais prontos para usar",
      description: "Que você poderá aplicar imediatamente nos seus processos seletivos.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certificado para fortalecer currículo e LinkedIn",
      description: "Reconhecimento profissional de um treinamento de excelência.",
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
            <span className="text-white">Por que</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
              participar?
            </span>
          </h2>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className={`bg-gradient-to-br from-purple-900/20 to-purple-800/10 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 p-6 group hover:shadow-lg hover:shadow-purple-500/10 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}
              style={{
                animation: isInView ? `fadeInUp 0.6s ease-out ${index * 100}ms both` : 'none'
              }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-500 text-purple-200 group-hover:text-white transition-colors">
                    {benefit.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <a
            href="https://chat.whatsapp.com/HLSPEkzptTBLidpH7qkTCW?mode=wwt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white font-semibold text-lg px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
          >
            Quero aprender a recrutar no padrão 5.0 →
          </a>
        </div>
      </div>
    </section>
  );
}
