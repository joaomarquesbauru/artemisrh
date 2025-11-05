import { useInView } from "@/hooks/useInView";

export default function AboutMe() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className={`flex justify-center transition-all duration-1000 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
              <div className="relative w-full max-w-md">
                <img
                  src="/about-me.jpg"
                  alt="Laís Campos"
                  className="w-full h-auto rounded-lg shadow-2xl object-cover"
                />
              </div>
            </div>

            {/* Text Content */}
            <div className={`space-y-6 transition-all duration-1000 delay-100 ${isInView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Quem sou eu
              </h2>

              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p>
                  <span className="font-semibold text-purple-600">Eu gosto de gente.</span> Gosto de ouvir histórias, entender trajetórias e conectar talentos a oportunidades que realmente façam sentido — para pessoas e empresas.
                </p>

                <p>
                  Trabalho com Recrutamento, Seleção e Desenvolvimento porque acredito que quando a pessoa está no lugar certo, ela floresce. E quando isso acontece dentro de uma empresa, todo o time cresce junto.
                </p>

                <p>
                  Meu propósito é transformar processos seletivos em experiências mais humanas, claras e acolhedoras, onde candidatos se sintam respeitados e empresas encontrem profissionais alinhados com sua cultura.
                </p>

                <p>
                  Se você busca apoio para contratar melhor, desenvolver pessoas ou fortalecer sua marca empregadora, podemos construir isso juntos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
