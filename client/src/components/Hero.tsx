import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function Hero() {
  const { ref, isInView } = useInView();
  const whatsappLink = "https://chat.whatsapp.com/HLSPEkzptTBLidpH7qkTCW?mode=wwt";

  const benefits = [
    "4 semanas ao vivo",
    "Certificado de participação",
    "Grupo de RH no WhatsApp",
    "Inteligência Artificial para RH",
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10 md:pb-0">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo/Brand */}
          <div className={`flex items-center justify-center space-x-2 mb-6 transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
            <span className="text-sm font-semibold text-purple-400">Ártemis RH</span>
          </div>

          {/* Main Title */}
          <div className={`space-y-2 mb-6 transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-purple-200 bg-clip-text text-transparent">
                RH 5.0
              </span>
              <br />
              <span className="text-white">A Nova Era do</span>
              <br />
              <span className="text-white">Recrutamento</span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className={`text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8 transition-all duration-1000 delay-100 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            O treinamento que vai transformar a forma como você recruta talentos.
          </p>

          {/* Benefits */}
          <div className={`space-y-3 pt-4 mb-8 transition-all duration-1000 delay-200 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="flex items-start space-x-3 justify-center"
                style={{
                  animation: isInView ? `fadeInUp 0.6s ease-out ${index * 100}ms both` : 'none'
                }}
              >
                <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <div className="text-gray-200 whitespace-pre-line text-left">{benefit}</div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className={`pt-6 transition-all duration-1000 delay-300 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white font-semibold text-lg px-8 py-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
              >
                ➡ Quero garantir minha vaga agora.
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
