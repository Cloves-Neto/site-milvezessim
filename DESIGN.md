# DESIGN.md — Landing Page Mil Vezes Sim

## 1. Direção Criativa
- **Posicionamento:** Encontro entre editorial de casamento contemporâneo, rede social de comunidade e produto digital premium.
- **Narrativa:** A comunidade é o diferencial principal; o planejamento é o benefício funcional; as experiências são o motivo emocional para permanecer e compartilhar.
- **Hero escolhido:** **Magazine Spread** (divisão editorial 50/50 com fotografia em sangria, revelação em `clip-path`, parallax suave via spring no desktop e cartão interativo do aplicativo cruzando a divisão).

## 2. Tokens de Cor (Sincronizados com `app-milvezessim/DESIGN.md`)
| Token | Hex | Uso |
|---|---|---|
| `--color-cream` | `#FAF7F0` | Fundo principal e superfícies de leitura |
| `--color-champagne` | `#F3E8D6` | Superfícies editoriais secundárias e seções alternadas |
| `--color-wine-deep` | `#4E1C23` | Títulos editoriais de alto contraste e blocos de impacto |
| `--color-wine` | `#7F2F38` | Ação primária, CTAs, curtidas e destaques |
| `--color-olive` | `#5D6443` | Kickers editoriais, selos de planejamento e progresso |
| `--color-sage` | `#909873` | Apoio botânico sutil |
| `--color-rose` / `--color-blush` | `#E9C3BA` / `#F4E1DC` | Bordas delicadas e badges afetivos pontuais |
| `--color-cocoa` / `--color-muted` | `#584842` / `#8A7B74` | Corpo de texto e metadados |
| `--color-gold` | `#B39A62` | Detalhes pontuais |

## 3. Tipografia
- **Editorial / Manchetes:** `Cormorant Garamond`, serif (`tracking-[-0.015em]` a `-0.02em`).
- **Interface / Leitura:** `DM Sans`, sans-serif (`tabular-nums` em contadores, datas e valores).
- **Assinatura:** `Pinyon Script`, cursive — restrita à marca e peças de contagem regressiva.

## 4. Motion & Design Engineering (Emil Kowalski)
- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` para entradas, microinterações e menu mobile.
- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` para a revelação editorial em `clip-path` da fotografia do Hero.
- Propriedades animadas: exclusivamente `transform`, `opacity` e `clip-path` (zero `transition: all`, zero animação de `max-height`/`top`/`left`).
- Press feedback tátil `.pressable:active { transform: scale(0.97) }` (`160ms`).
- Hover effects restritos a `@media (hover: hover) and (pointer: fine)` para evitar sticky hover em touch.
- `prefers-reduced-motion: reduce` desativa deslocamentos, parallax e `clip-path`, preservando clareza instantânea.

## 5. Responsividade & Estabilidade Visual
- Validação em `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px` e `1920px`.
- Todas as imagens possuem `width` e `height` explícitos + `aspect-*` para evitar Cumulative Layout Shift (CLS).
- `overflow-x: clip` global e pills horizontais roláveis com `.no-scrollbar` em viewports móveis.
