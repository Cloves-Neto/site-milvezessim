import { useEffect, useState } from 'react'
import { Instagram, MessageCircle, X } from 'lucide-react'
import { APP_URL, INSTAGRAM_URL, navLinks, WHATSAPP_URL } from '../data/content'
import { Logo } from './ui'

type LegalDoc = 'privacidade' | 'termos' | null

function LegalModal({ doc, onClose }: { doc: LegalDoc; onClose: () => void }) {
  useEffect(() => {
    if (!doc) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [doc, onClose])

  if (!doc) return null

  const isPrivacy = doc === 'privacidade'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-wine-deep/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[82vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-champagne bg-cream p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-champagne pb-4">
          <h3 id="legal-modal-title" className="font-serif text-2xl text-wine-deep sm:text-3xl">
            {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="pressable grid h-9 w-9 shrink-0 place-items-center rounded-full border border-champagne text-wine-deep"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-cocoa">
          {isPrivacy ? (
            <>
              <p>
                O <strong>Mil Vezes Sim</strong> respeita a privacidade das noivas e trata os dados cadastrados na plataforma apenas para viabilizar sua conta, perfil, publicações e ferramentas de planejamento.
              </p>
              <p>
                Informações do controle financeiro e tarefas privadas permanecem vinculadas exclusivamente à sua conta autenticada. Publicações no Confessionário oferecem opção de anonimato na exibição pública.
              </p>
              <p>
                Para dúvidas, solicitações de acesso ou exclusão de dados, entre em contato pelos canais oficiais informados no rodapé.
              </p>
            </>
          ) : (
            <>
              <p>
                Ao acessar e criar uma conta no <strong>Mil Vezes Sim</strong>, você concorda em utilizar a comunidade de forma respeitosa, colaborativa e alinhada ao propósito da plataforma.
              </p>
              <p>
                Não são permitidos conteúdos ofensivos, spam, divulgação enganosa ou violação de privacidade de terceiros. Cada usuária é responsável pelas publicações, comentários e negociações realizadas no Desapega Noiva.
              </p>
              <p>
                A plataforma pode evoluir funcionalidades e atualizar estes termos sempre que necessário para manter a segurança e a qualidade da comunidade.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null)

  return (
    <footer className="border-t border-champagne bg-cream pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#topo" aria-label="Mil Vezes Sim — início">
              <Logo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Rede social e plataforma de planejamento para noivas compartilharem experiências, organizarem preparativos e celebrarem cada etapa até o grande dia.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-olive">
              Navegação
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-cocoa">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-wine">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={APP_URL} className="font-medium text-wine hover:underline">
                  Acessar o app
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-olive">
              Canais &amp; Legal
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-cocoa">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-wine"
                >
                  <Instagram size={15} aria-hidden /> @milvezesim
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-wine"
                >
                  <MessageCircle size={15} aria-hidden /> Fale conosco
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacidade')}
                  className="transition-colors hover:text-wine"
                >
                  Política de privacidade
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('termos')}
                  className="transition-colors hover:text-wine"
                >
                  Termos de uso
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-champagne pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Mil Vezes Sim. Todos os direitos reservados.</p>
          <p className="font-serif italic text-wine/80">
            Mil momentos, mil histórias e um grande SIM.
          </p>
        </div>
      </div>

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  )
}
