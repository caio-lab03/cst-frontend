# DESIGN.md — Plataforma CST

Plataforma institucional de formação e certificação de cuidadores (Instituto Santos Dumont, OPAS, Ministério da Saúde, SUS). O visual deve transmitir seriedade institucional, formação profissional e cuidado humano — não um LMS genérico nem um template de SaaS.

Todos os valores visuais vivem em `src/app/globals.css` (`:root` + `@theme inline`). Componentes não definem cores, raios ou sombras soltos.

## Cores

A marca já existente é preservada — não trocar por outra paleta.

| Token | Valor | Uso |
|---|---|---|
| `--color-primary` | `#2035fb` | Ação principal, links, navegação ativa, seleção |
| `--color-institutional` | `#16217d` | Superfícies e textos institucionais |
| `--color-accent` / `-subtle` | `#546af0` / `#e5e9fd` | Destaques informativos (encontros, apoio) |
| `--color-success` | `#059138` | Verde da marca |
| `--color-art-green` | `#44a744` | Verde da ilustração |
| `--color-ink` / `-muted` | `#1e2749` / `#5b6270` | Texto principal / secundário |
| `--color-background` | `#f4f4f2` | Fundo da aplicação |
| `--color-surface` | `#ffffff` | Folhas, cards, tabelas |
| `--color-border` | `#dcdcd7` | Filetes e divisórias |

Não usar as cores de todos os parceiros ao mesmo tempo. Logos institucionais mantêm proporção, cor e respiro originais.

## Tipografia

- Texto: **IBM Plex Sans** (400, 500, 600) — `--font-sans`.
- Dados: **IBM Plex Mono** (400, 500) — `font-mono` + `tabular-nums` (ou `.tabular`) para datas, horários, IDs, códigos de certificado, notas e indicadores.
- Títulos peso 600, tracking negativo proporcional ao tamanho (`-0.02em` no título de página, `-0.015em` no de seção). Corpo com tracking neutro.
- Rótulos: `.text-label` — 11px, MAIÚSCULAS, peso 600, `0.06em`.

## Superfícies, raios e sombras

- `.surface` — branco, filete de 1px, sombra mínima. Padrão de cards e folhas.
- `.surface-raised` — mesma coisa com sombra um pouco maior; navegação e painéis que ficam por cima do conteúdo.
- Raios: `4px` (sm), `6px` (md — botões, inputs), `8px` (lg — cards). Nada além disso, exceto avatares e trilhos de progresso.
- Separação vem dos filetes, não de sombras.

## Carimbos de situação (`StatusStamp`)

Componente principal de situação. Borda 1,5px, fundo transparente, texto e borda da mesma cor, 11px, MAIÚSCULAS, `0.06em`. O texto está sempre presente — a cor nunca é a única pista.

| Tom | Token | Cor | Situações |
|---|---|---|---|
| neutro | `--color-stamp-neutral` | `#4b5563` | não iniciado, convite cancelado, desativado |
| info | `--color-stamp-info` | `#16217d` | em andamento, convite enviado |
| aguardando | `--color-stamp-warning` | `#8a5700` | pendente, aguardando aprovação/validação |
| sucesso | `--color-stamp-success` | `#006d29` | ativo, concluído, aprovado, emitido |
| erro | `--color-stamp-danger` | `#951f19` | recusado, reprovado, expirado |

O mapeamento de cada estado real do backend para rótulo e tom fica em `src/lib/status.ts` — um único lugar.

Ao trocar de situação: escala 1,04 → 1 em 160ms (`.stamp`).

## Movimento

- Transições de 120–200ms com `--ease-out`.
- Botões: `active:scale-[0.98]`. Nada de "levantar" no hover.
- Sem animação de entrada em listas extensas; sem efeito que atrase a navegação.
- `prefers-reduced-motion: reduce` desliga animações e transições.

## Acessibilidade

`BarraAcessibilidade` (layout raiz) oferece texto de 100% a 150%, dois temas de alto contraste e o VLibras.

- Tamanhos de fonte e entrelinhas em `rem`, nunca em `px`: o aumento muda a fonte do `<html>`.
- Temas em `html[data-contraste]` no `globals.css`. Cor nova precisa de valor nos dois temas; textos com pelo menos 7:1 (`acessibilidade.test.ts`).
- Texto sobre fundo de cor cheia usa `text-on-solid`, não `text-white`.

## Carregamento e vazios

- Esqueletos (`.skeleton`) com o formato do conteúdo real — nunca spinner de tela inteira.
- Estados vazios com frase objetiva ("Nenhum convite registrado."), sem ilustração.

## Proibido

Gradientes decorativos, glassmorphism, cards coloridos com ícones gigantes, sombras pesadas, cantos muito arredondados, emojis, ilustrações genéricas, personagens 3D, gamificação infantil, gráficos decorativos, excesso de cor, "eyebrow" acima de título, dado inventado.

## Dados

Nenhum número, módulo, critério, nota ou contagem é inventado. Indicadores agregados são calculados no cliente a partir das listas reais da API (o backend não tem endpoint de agregação).

## Pendências que dependem de backend novo

Estas telas do brief não existem porque não há dados para elas — não aparecem no menu nem com dado fictício:

- Notificações
- Relatórios institucionais e pedagógicos
- Histórico / auditoria (trilha de eventos)
- Turmas
- Configurações da plataforma
- Atividades separadas de avaliação (discursiva, envio de arquivo, registro reflexivo)
- Progressão do Instrutor (formação → formador) — não há endpoint para mudar a etapa
- Elegibilidade de certificação com múltiplos critérios (hoje: nota ≥ 70 no módulo final)
- Descrição, objetivos e carga horária do módulo (a API só expõe id, título e progresso)
- Progresso individual de terceiros para Supervisor e Instrutor formador
- `total_pendencias` do `/dashboard` é um valor fixo no backend — não é exibido
