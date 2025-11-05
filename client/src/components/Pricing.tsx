import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Zap, Flame } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function Pricing() {
  const { ref, isInView } = useInView();
  const whatsappLink = "https://chat.whatsapp.com/HLSPEkzptTBLidpH7qkTCW?mode=wwt";

  const includes = [
    "4 encontros ao vivo\n01, 08, 15 e 22 de dezembro de 2025.",
    "Certificado de participação.",
    "Comunidade e suporte exclusivo.",
    "Materiais e modelos prontos para usar.",
    "Acesso ao grupo de RH no WhatsApp.",
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <span className="text-white">Investimento e</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
              Benefícios
            </span>
          </h2>
        </div>

        {/* Pricing card */}
        <div className="max-w-2xl mx-auto">
          <Card
            className={`bg-gradient-to-br from-purple-900/30 to-purple-800/20 border-2 border-purple-500/40 p-8 md:p-12 relative overflow-hidden transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}
          >
            {/* Black Friday Badge - Enhanced */}
            <div className="absolute top-0 right-0 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white px-8 py-3 rounded-bl-2xl font-black text-base flex items-center space-x-2 shadow-lg shadow-red-600/50 animate-pulse">
              <Flame className="w-5 h-5" />
              <span>BLACK FRIDAY</span>
              <Flame className="w-5 h-5" />
            </div>

            {/* Price section */}
            <div className="text-center mb-12 pt-8">
              {/* Original price - moved to top */}
              <div className="mb-8">
                <p className="text-gray-400 text-sm mb-2">Valor original:</p>
                <div className="flex items-center justify-center space-x-3">
                  <span className="text-3xl text-gray-500 line-through">R$ 1.500,00</span>
                  <span className="text-sm bg-red-600/20 text-red-300 px-3 py-1 rounded-full font-bold text-base">-73%</span>
                </div>
              </div>

              {/* Payment options - Enhanced and moved to top */}
              <div className="border-2 border-purple-400/50 bg-gradient-to-r from-purple-900/40 to-purple-800/40 p-8 rounded-xl mb-8 shadow-lg shadow-purple-600/20">
                <p className="text-gray-300 mb-3 text-sm font-semibold">OU PARCELADO EM</p>
                <p className="text-5xl md:text-6xl font-black text-transparent bg-gradient-to-r from-purple-300 via-purple-200 to-purple-300 bg-clip-text mb-2">
                  12x de R$ 39,70
                </p>
              </div>

              {/* Main price */}
              <div className="mb-8">
                <p className="text-gray-400 text-sm mb-3">Ou à vista:</p>
                <div className="text-7xl md:text-8xl font-black bg-gradient-to-r from-purple-400 via-purple-300 to-purple-200 bg-clip-text text-transparent mb-2 drop-shadow-lg">
                  R$ 397
                </div>
                <p className="text-gray-300 text-lg font-semibold">à vista</p>
              </div>
            </div>

            {/* Includes section */}
            <div className="mb-8">
              <h3 className="text-white font-bold text-lg mb-6 text-center">Inclui:</h3>
              <div className="space-y-4">
                {includes.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 whitespace-pre-line">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-10 mb-6">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white font-bold text-lg py-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
                >
                  ➡ Quero garantir minha vaga agora
                </Button>
              </a>
            </div>

            {/* Trust message */}
            <p className="text-center text-gray-400 text-sm">
              Converse conosco no WhatsApp para tirar dúvidas.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
