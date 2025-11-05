import { Mail, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-purple-900/10 to-background border-t border-purple-500/20 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Brand section */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-purple-500 rounded-full" />
                <span className="text-lg font-bold text-purple-300">Ártemis RH</span>
              </div>
              <p className="text-gray-400 text-sm text-center md:text-left">
                Assessoria e Consultoria de Recursos Humanos
              </p>
            </div>

            {/* Contact section */}
            <div className="flex flex-col items-center">
              <h4 className="font-semibold text-white mb-4">Contato</h4>
              <div className="flex flex-col items-center space-y-3">
                <div className="flex items-center space-x-2 text-gray-400 hover:text-purple-300 transition-colors">
                  <Instagram className="w-5 h-5" />
                  <a
                    href="https://www.instagram.com/laiscampos.rh?igsh=MXNlMnJtc2F6Nmw1dQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:underline"
                  >
                    @laiscampos.rh
                  </a>
                </div>
                <div className="flex items-center space-x-2 text-gray-400 hover:text-purple-300 transition-colors">
                  <Linkedin className="w-5 h-5" />
                  <a
                    href="https://www.linkedin.com/in/laiscamposrh?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:underline"
                  >
                    Laís Campos
                  </a>
                </div>
              </div>
            </div>

            {/* Links section */}
            <div className="flex flex-col items-center md:items-end">
              <h4 className="font-semibold text-white mb-4">Informações</h4>
              <button
                onClick={() => {
                  const element = document.createElement("div");
                  element.innerHTML = `
                    <div style="padding: 20px; background: #1a1428; color: #f8f8f8; border-radius: 8px; max-width: 500px;">
                      <h3 style="margin-bottom: 12px; color: #a78bfa;">Política de Privacidade</h3>
                      <p style="font-size: 14px; line-height: 1.6; color: #b0b0b0;">
                        Respeitamos sua privacidade. Os dados coletados são utilizados exclusivamente para comunicação sobre o treinamento RH 5.0 e não serão compartilhados com terceiros sem seu consentimento.
                      </p>
                    </div>
                  `;
                  alert("Política de Privacidade\n\nRespeitamos sua privacidade. Os dados coletados são utilizados exclusivamente para comunicação sobre o treinamento RH 5.0 e não serão compartilhados com terceiros sem seu consentimento.");
                }}
                className="text-sm text-gray-400 hover:text-purple-300 transition-colors"
              >
                Política de Privacidade
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent mb-8" />

          {/* Bottom footer */}
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © {currentYear} Ártemis RH. Todos os direitos reservados.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Desenvolvido com ❤️ para transformar o RH
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
