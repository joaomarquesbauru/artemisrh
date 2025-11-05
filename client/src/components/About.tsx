import { useInView } from "@/hooks/useInView";

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
              <span className="text-white">A Nova Era do RH</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
                já começou!
              </span>
            </h2>
          </div>

          {/* Content */}
          <div className={`space-y-6 text-gray-300 text-lg leading-relaxed transition-all duration-1000 delay-200 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <p>
              O <span className="text-purple-300 font-semibold">RH 5.0</span> é um treinamento ao vivo que capacita profissionais a recrutar com <span className="text-purple-300 font-semibold">estratégia, agilidade e inteligência</span>, utilizando técnicas atuais e recursos de <span className="text-purple-300 font-semibold">Inteligência Artificial</span> aplicados ao RH.
            </p>

            <p>
              Você aprenderá métodos modernos de seleção, triagem e tomada de decisão, que elevam seus resultados e fortalecem seu posicionamento como referência na área.
            </p>
          </div>

          {/* Decorative line */}
          <div className={`mt-12 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent transition-all duration-1000 delay-400 ${isInView ? 'opacity-100' : 'opacity-0'}`} />
        </div>
      </div>
    </section>
  );
}
