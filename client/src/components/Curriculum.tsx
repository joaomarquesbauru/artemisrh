import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface WeekContent {
  week: number;
  date: string;
  title: string;
  topics: string[];
}

export default function Curriculum() {
  const { ref, isInView } = useInView();

  const weeks: WeekContent[] = [
    {
      week: 1,
      date: "01 de dezembro",
      title: "Recrutamento Estratégico por Competências",
      topics: [
        "Como definir perfis e competências alinhadas à cultura da empresa.",
        "Mapeamento comportamental e identificação do fit ideal.",
      ],
    },
    {
      week: 2,
      date: "08 de dezembro",
      title: "Entrevistas de Alta Performance",
      topics: [
        "Técnicas de entrevista por competências.",
        "Perguntas que revelam o real potencial do candidato.",
      ],
    },
    {
      week: 3,
      date: "15 de dezembro",
      title: "Inteligência Artificial para RH",
      topics: [
        "Ferramentas e prompts de inteligência artificial que otimizam triagens e entrevistas.",
        "Automatização e análise assertiva de perfis de candidatos.",
      ],
    },
    {
      week: 4,
      date: "22 de dezembro",
      title: "O Recrutador RH 5.0 em Ação",
      topics: [
        "Como estruturar um processo seletivo moderno e mensurável.",
        "Employer branding e posicionamento estratégico de RH.",
      ],
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <span className="text-white">O que você vai</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
              aprender
            </span>
          </h2>
          <p className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-1000 delay-200 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            Conteúdo prático e aplicável desde o primeiro encontro.
          </p>
        </div>

        {/* Curriculum cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {weeks.map((week) => (
            <Card
              key={week.week}
              className={`bg-gradient-to-br from-purple-900/20 to-purple-800/10 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 p-6 group hover:shadow-lg hover:shadow-purple-500/10 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}
              style={{
                animation: isInView ? `fadeInUp 0.6s ease-out ${(week.week - 1) * 150}ms both` : 'none'
              }}
            >
              <div className="flex items-start space-x-4">
                {/* Week number badge */}
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-500 text-white font-bold text-lg">
                    {week.week}
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  {/* Week title and date */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-white">
                      Semana {week.week}
                    </h3>
                    <p className="text-sm text-purple-300 font-medium mt-1">
                      {week.date}
                    </p>
                  </div>
                  
                  {/* Topic title */}
                  <h4 className="text-lg font-semibold text-white mb-4">
                    {week.title}
                  </h4>
                  
                  {/* Topics list */}
                  <ul className="space-y-3">
                    {week.topics.map((topic, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
