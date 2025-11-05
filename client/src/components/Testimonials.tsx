import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Testimonial {
  id: number;
  image: string;
}

const testimonials: Testimonial[] = [
  { id: 1, image: "/testimonial-1.jpg" },
  { id: 2, image: "/testimonial-2.jpg" },
  { id: 3, image: "/testimonial-3.jpg" },
  { id: 4, image: "/testimonial-4.jpg" },
  { id: 5, image: "/testimonial-5.jpg" },
  { id: 6, image: "/testimonial-6.jpg" },
  { id: 7, image: "/testimonial-7.jpg" },
  { id: 8, image: "/testimonial-8.jpg" },
  { id: 9, image: "/testimonial-9.jpg" },
  { id: 10, image: "/testimonial-10.jpg" },
];

export default function Testimonials() {
  const { ref, isInView } = useInView();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 relative overflow-hidden bg-white"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50 to-white pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${
              isInView ? "animate-fade-in-up" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="text-gray-900">O que nossos</span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-purple-500 bg-clip-text text-transparent">
              clientes dizem
            </span>
          </h2>

          <p
            className={`text-gray-600 text-lg transition-all duration-1000 delay-200 ${
              isInView ? "animate-fade-in-up" : "opacity-0 translate-y-10"
            }`}
          >
            Resultados reais que comprovam nossa entrega
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`max-w-5xl mx-auto transition-all duration-1000 ${
            isInView ? "animate-fade-in-up" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Images carousel */}
          <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 md:p-12 shadow-lg">
            {/* Main image */}
            <div className="relative overflow-hidden rounded-xl mb-8">
              <img
                src={testimonials[currentIndex].image}
                alt={`Depoimento ${currentIndex + 1}`}
                className="w-full h-auto object-cover transition-opacity duration-500"
              />
            </div>

            {/* Navigation arrows */}
            <div className="flex justify-between items-center mb-8">
              <button
                onClick={goToPrevious}
                className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-600 transition-all duration-300 transform hover:scale-110"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Dots */}
              <div className="flex gap-2 flex-wrap justify-center max-w-xs">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-purple-600 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Ir para depoimento ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-600 transition-all duration-300 transform hover:scale-110"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Counter */}
            <div className="text-center text-gray-600 text-sm">
              {currentIndex + 1} de {testimonials.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
