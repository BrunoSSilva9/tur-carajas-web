# Trilho Pará (Marabá) — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformar o protótipo "Tur Carajás" (Canaã dos Carajás) no **Trilho Pará** para Marabá (PA), com conteúdo real e fotos creditadas, pronto para a apresentação na Câmara na manhã de 2026-12-08.

**Architecture:** Mantém a estrutura atual (React + camada de serviços sobre JSON). Muda os valores dos tokens de cor, a marca, os dados em `src/data/` e as fotos em `public/images/`, e acrescenta dois módulos puros testáveis em `src/lib/`: a geração de roteiro e as regras de sazonalidade e preço. Os testes usam o runner nativo do Node 24 (`node --test`, que já remove os tipos do TypeScript), sem dependência nova.

**Tech Stack:** Vite 8, React 19, TypeScript 6, Tailwind 4, Zustand 5, React Router 7, Node 24 (`node:test`).

**Spec:** `docs/superpowers/specs/2026-12-07-trilho-para-maraba-design.md`

## Global Constraints

- Nome do app: **Trilho Pará**. Cidade: **Marabá, PA**.
- Nenhuma dependência nova no `package.json`.
- Nenhum texto visível com `Canaã`, `Canaa`, `Tur Carajás` ou `EcoTur`. "Estrada de Ferro Carajás" e "Serra dos Carajás" são permitidos como fatos.
- Nenhuma imagem servida de URL externa. Toda foto fica em `public/images/...`.
- Toda foto de terceiro tem `creditoImagem` no formato `"Foto: <Veículo/Autor>"`, visível sobre a imagem.
- Nenhum dado inventado apresentado como real: nota, avaliações, preço, data e endereço só com fonte. Sem fonte, o campo fica ausente. Evento sem data confirmada usa `dataLabel: "Data a confirmar"` ou `"Programação a anunciar"`.
- Os nomes dos tokens de cor em `src/index.css` não mudam, só os valores.
- Commits em português, no padrão `feat:` / `fix:` / `chore:` / `docs:`, terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Ordem de corte se faltar tempo: a Task 7 sai primeiro. Nesse caso a Task 6 mantém um roteiro fixo, só que com paradas reais de Marabá.

## Review Focus

1. **Hospedagem sem quartos com preço:** a barra inferior de `HospedagemDetalhe` hoje calcula `Math.min(...[0])` e mostraria "R$ 0". O esperado é mostrar "Consultar valores". Coberto pelo teste `precoAPartirDe` (Task 2).
2. **Questionário sem nenhum interesse marcado:** o roteiro não pode ficar vazio. Coberto pelo teste "fallback sem interesses" (Task 7).
3. **Atrativo sazonal fora da época** (Praia do Tucunaré em dezembro): fica fora do roteiro e mostra "Disponível de maio a outubro" no catálogo. Coberto pelos testes `disponivelNoMes` (Task 2) e "exclui sazonal" (Task 7).
4. **Foto que não foi baixada ou caminho errado no JSON:** a imagem quebraria na demo. Coberto pelo teste de conteúdo "toda imagem existe em public/" (Task 4).
5. **Orçamento econômico com poucas opções baratas:** o roteiro relaxa o filtro em vez de ficar vazio. Coberto pelo teste "relaxa orçamento" (Task 7).

---

### Task 1: Marca Trilho Pará e paleta do rio

**Files:**
- Modify: `src/index.css` (tokens `--color-primary*`)
- Create: `src/assets/logo-trilho-para.svg`
- Modify: `src/components/layout/Header.tsx` (linhas 2, 9, 15)
- Modify: `public/favicon.svg` (substituir), `index.html`
- Delete: `src/assets/caraj_s_photoroom.png`, `public/favicon.png`

**Interfaces:**
- Produces: o asset `src/assets/logo-trilho-para.svg`, importado como `logo` no Header.

- [ ] **Step 1: Trocar os valores dos tokens primários em `src/index.css`** (os secundários, laranja, ficam como estão):
  `--color-primary: #005b73; --color-on-primary: #ffffff; --color-primary-container: #00788f; --color-on-primary-container: #c4f1ff; --color-primary-fixed: #b8eaff; --color-primary-fixed-dim: #7fd0ea; --color-on-primary-fixed: #001f29; --color-on-primary-fixed-variant: #004d61;`. Também trocar `--color-on-surface-variant` para `#3f484c` (o atual é esverdeado).
- [ ] **Step 2: Criar `src/assets/logo-trilho-para.svg`:** ícone de trilho ou caminho cruzando ondas de rio em `#005b73` e `#fe932c`, mais o texto "Trilho Pará". Também uma versão só do ícone, quadrada (viewBox `0 0 64 64`), salva como `public/favicon.svg`.
- [ ] **Step 3: Header:** importar `logo-trilho-para.svg`, com `alt="Trilho Pará"`; texto de localização `"Marabá, PA"`.
- [ ] **Step 4: `index.html`:** `lang="pt-BR"`, `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`, `<title>Trilho Pará</title>`. Apagar `public/favicon.png` e o PNG antigo do logo.
- [ ] **Step 5: Verificar**
  Run: `npm run build && npm run lint`
  Expected: build sem erros; oxlint com exit 0.
- [ ] **Step 6: Commit** — `feat: nova marca Trilho Pará e paleta inspirada no rio`

---

### Task 2: Tipos de conteúdo, crédito de foto e regras puras (sazonalidade e preço)

**Files:**
- Modify: `src/types/index.ts`
- Create: `src/lib/regrasConteudo.ts`, `src/lib/regrasConteudo.test.ts`
- Create: `src/components/ui/CreditoFoto.tsx`
- Modify: `src/pages/Catalogo/CardItem.tsx`, `src/pages/Catalogo/Catalogo.tsx`, `src/pages/Hospedagem/HospedagemDetalhe.tsx`, `src/pages/Eventos/EventoCard.tsx`, `src/pages/Eventos/EventoDetalhe.tsx`, `src/pages/Eventos/categoriaEventoInfo.ts`
- Modify: `package.json` (script `test`), `tsconfig.app.json` (excluir testes)

**Interfaces:**
- Produces (em `src/types/index.ts`):
  ```ts
  export interface ConteudoBase {
    id: string; nome: string; categoria: Categoria; descricaoCurta: string
    localizacao: Localizacao; contatoWhatsapp?: string; imagem: string
    creditoImagem?: string; fonteImagemUrl?: string
    nota?: number; avaliacoes?: number
    interesses?: InteresseViagem[]   // usado pelo roteiro
    duracaoMin?: number              // tempo típico de visita
    custoEstimado?: number           // R$ por pessoa; 0 = gratuito
    mesesDisponiveis?: number[]      // 1–12; ausente = ano todo
    sazonalLabel?: string            // ex.: "Disponível de maio a outubro"
    destaqueNatal?: boolean          // aparece em "Natal em Marabá"
  }
  export type Atrativo = ConteudoBase
  export type Negocio = ConteudoBase
  export type Restaurante = ConteudoBase
  export interface Hospedagem extends ConteudoBase { descricaoCompleta?: string; amenidades?: string[]; quartos?: QuartoHospedagem[] }
  export type CategoriaEvento = 'cultura' | 'gastronomia' | 'natureza-aventura' | 'esporte' | 'festas-fim-de-ano'
  // Evento ganha: imagem?: string; creditoImagem?: string; fonteUrl?: string
  ```
- Produces (em `src/lib/regrasConteudo.ts`):
  - `disponivelNoMes(item: Pick<ConteudoBase, 'mesesDisponiveis'>, mes: number): boolean`
  - `precoAPartirDe(quartos?: QuartoHospedagem[]): number | null`
- Produces: `<CreditoFoto credito?: string />`, um rótulo pequeno sobre a imagem, posicionado com `absolute bottom-1 left-1`, que não renderiza nada se não houver crédito. `CardItem` ganha as props `creditoImagem?: string` e `sazonalLabel?: string`.

- [ ] **Step 1: Infraestrutura de teste.** Em `package.json`, adicionar `"test": "node --test \"src/**/*.test.ts\""`. Em `tsconfig.app.json`, adicionar `"exclude": ["src/**/*.test.ts"]` (os testes usam `node:` sem tipos no app; o `tsc -b` não deve checá-los). Nos testes, importar módulos com extensão `.ts` explícita e usar `import type` para tipos.
- [ ] **Step 2: Escrever os testes que falham** em `src/lib/regrasConteudo.test.ts`:
  ```ts
  test('disponivelNoMes: sem mesesDisponiveis está sempre disponível', () => assert.equal(disponivelNoMes({}, 12), true))
  test('disponivelNoMes: Tucunaré (5–10) indisponível em dezembro', () => assert.equal(disponivelNoMes({ mesesDisponiveis: [5,6,7,8,9,10] }, 12), false))
  test('disponivelNoMes: Tucunaré disponível em julho', () => assert.equal(disponivelNoMes({ mesesDisponiveis: [5,6,7,8,9,10] }, 7), true))
  test('precoAPartirDe: sem quartos retorna null', () => { assert.equal(precoAPartirDe(undefined), null); assert.equal(precoAPartirDe([]), null) })
  test('precoAPartirDe: retorna o menor precoNoite', () => assert.equal(precoAPartirDe([{ id:'a', nome:'A', capacidade:'2', precoNoite:220 }, { id:'b', nome:'B', capacidade:'2', precoNoite:180 }]), 180))
  ```
- [ ] **Step 3: Rodar** `npm test`. Expected: FAIL (módulo inexistente).
- [ ] **Step 4: Implementar** os tipos e o `src/lib/regrasConteudo.ts`.
- [ ] **Step 5: Rodar** `npm test`. Expected: 5 testes PASS.
- [ ] **Step 6: Ligar na interface.**
  - `HospedagemDetalhe` usa `precoAPartirDe`. Quando for `null`, a seção de quartos mostra "Consulte valores diretamente com a hospedagem" e a barra inferior mostra "Consultar valores" com um link `https://wa.me/<contatoWhatsapp>` se houver contato (sem contato, o botão some).
  - `CardItem` renderiza `<CreditoFoto>` e, se `sazonalLabel` existir e o item não estiver disponível no mês atual (`disponivelNoMes(item, new Date().getMonth()+1)`, calculado em `Catalogo.tsx`), mostra um selo com o `sazonalLabel`.
  - `EventoCard` e `EventoDetalhe` mostram `imagem` (se houver) com `<CreditoFoto>` e um link "Fonte" para `fonteUrl`.
  - `categoriaEventoInfo` ganha `'festas-fim-de-ano': { label: 'Natal & Réveillon', classeBadge: 'bg-secondary-container text-on-secondary-container', classePlaceholder: 'from-secondary/70 to-primary/70' }`.
- [ ] **Step 7: Verificar** com `npm run build && npm run lint && npm test`: tudo verde.
- [ ] **Step 8: Commit** — `feat: crédito de fotos, sazonalidade e preço sob consulta`

---

### Task 3: Questionário com interesses de Marabá

**Files:**
- Modify: `src/types/index.ts` (`InteresseViagem`), `src/constants/interesses.ts`, `src/store/questionarioStore.ts` (`estadoInicial.interesses`)
- Modify: textos de `src/pages/Questionario/Questionario.tsx` e `src/pages/Questionario/etapas/*.tsx` que citam Canaã ou ecoturismo; `src/pages/Perfil/Perfil.tsx` (rótulos)

**Interfaces:**
- Produces:
  ```ts
  export type InteresseViagem =
    | 'praias-de-rio' | 'orla-por-do-sol' | 'passeios-de-barco' | 'historia-ferrovia'
    | 'gastronomia-regional' | 'artesanato-cultura' | 'natal-eventos' | 'fotografia'
  ```
  `opcoesInteresses` com estes rótulos e ícones (Material Symbols): Praias de Rio & Banho (`beach_access`), Orla & Pôr do Sol no Encontro dos Rios (`wb_twilight`), Passeios de Barco (`sailing`), História, Museus & Ferrovia (`train`), Gastronomia Paraense & Peixes de Rio (`restaurant`), Artesanato & Cultura Local (`palette`), Natal & Eventos da Cidade (`celebration`), Fotografia (`photo_camera`).
  `estadoInicial.interesses = ['orla-por-do-sol', 'gastronomia-regional', 'natal-eventos']`.

- [ ] **Step 1:** Atualizar o tipo, as constantes e o store.
- [ ] **Step 2:** Reescrever os textos das etapas para Marabá (ex.: "Quanto tempo você tem para explorar Marabá?").
- [ ] **Step 3: Verificar** com `npm run build && npm run lint && npm test`. O `tsc` acusa qualquer valor antigo esquecido.
- [ ] **Step 4: Commit** — `feat: questionário com interesses de Marabá`

---

### Task 4: Pesquisa e conteúdo real de Marabá (dados + fotos)

**Files:**
- Replace: `src/data/atrativos.json`, `src/data/restaurantes.json`, `src/data/hospedagem.json`, `src/data/negocios.json`
- Create: `src/data/eventos.json` · Delete: `src/data/eventos.mock.json`
- Modify: `src/services/eventosService.ts`, `src/services/hospedagemService.ts` (comentários e caminho)
- Replace: `public/images/atrativos/*`, `public/images/restaurantes/*`, `public/images/hospedagem/*`. Create: `public/images/eventos/*`. Apagar todas as fotos de Canaã.
- Create: `src/data/conteudo.test.ts`

**Interfaces:**
- Consumes: `ConteudoBase`, `Hospedagem`, `Evento` (Task 2); `InteresseViagem` com os valores novos (Task 3).
- Produces: dados nos mesmos formatos de arquivo de hoje (`atrativos.json`, `restaurantes.json` e `negocios.json` são arrays; `hospedagem.json` é `{ _aviso, hospedagem: [] }`; `eventos.json` é `{ _aviso, eventos: [] }`). O `_aviso` passa a descrever as fontes, não dados fictícios.

**Regras de pesquisa (valem para todo item):**
- Fontes: site da Prefeitura (`maraba.pa.gov.br`), SEMTUR (`semtur.maraba.pa.gov.br/calendario-turistico/`), Portal Debate (`debatecarajas.com.br`), Correio de Carajás, O Liberal, Diário do Pará/DOL, G1 Pará, Wikimedia Commons, Google Maps (nome, bairro, nota).
- Foto: baixar o arquivo, salvar como `public/images/<tipo>/<id>.jpg` (ou `.png`) e preencher `creditoImagem: "Foto: <Veículo>"` e `fonteImagemUrl` com a página de origem.
- Nota/avaliações só se lidas numa fonte na hora. Preço de quarto só com fonte. Na dúvida, o campo fica ausente.
- Todo item de atrativo ou restaurante preenche `interesses`, `duracaoMin` e `custoEstimado` (estimativa razoável de visita, usada só no cálculo do roteiro; `0` para espaço público).
- Registrar a fonte de cada item no README (Task 6 escreve a seção; aqui basta guardar a lista em `docs/fontes-conteudo-maraba.md`).

**Conteúdo mínimo:**
- **Atrativos (12–15):** Praia do Tucunaré (`mesesDisponiveis: [5,6,7,8,9,10]`, `sazonalLabel: "Disponível de maio a outubro"`), Orla Sebastião Miranda / Orla Encontro dos Rios, Praia do Geladinho (confirmar se também é sazonal), Museu Municipal Francisco Coelho, Parque Zoobotânico, Casa do Artesão, Estação Ferroviária Histórica, Praça Duque de Caxias, Praça São Félix de Valois / Marabá Pioneira. **Natal (com `destaqueNatal: true`):** Árvore de 40 m com túneis de luz (entrada da Marabá Pioneira), Árvore de 20 m da Orla Encontro dos Rios, Casinha do Papai Noel (coreto da Praça Duque de Caxias), Natal de Luz da Praça da Liberdade.
- **Restaurantes (6–8)** com peixe e culinária regional em destaque. **Hospedagens (4–6)**.
- **Negócios (≥1):** Casa do Artesão ou uma feira ou mercado municipal de Marabá.
- **Eventos (só reais):** Natal de Luz / programação natalina da FCCM 2026 (tema "O encontro"; datas só se confirmadas para 2026); Réveillon de Marabá 2026/27 com `dataLabel: "Programação a anunciar"` e a descrição da edição anterior (30–31/12, Complexo Cultural do bairro Santa Rosa, Secretaria de Cultura, +40 mil pessoas na primeira noite); outros eventos do calendário SEMTUR de dez/2026–jan/2027, se houver. Categoria `'festas-fim-de-ano'` para os de fim de ano.

- [ ] **Step 1: Escrever o teste de conteúdo** `src/data/conteudo.test.ts`, que importa os JSONs com `with { type: 'json' }` e verifica:
  ```ts
  test('toda imagem local existe em public/')        // para cada item com imagem != '': existsSync('public' + imagem)
  test('toda foto tem creditoImagem')                // imagem != '' ⇒ creditoImagem começa com 'Foto: '
  test('nenhuma imagem externa')                     // !imagem.startsWith('http')
  test('nenhum resquício de Canaã nos dados')        // JSON.stringify(todos) não casa /Canaã|Canaa/i
  test('atrativos e restaurantes têm dados de roteiro') // interesses.length>0, duracaoMin>0, custoEstimado>=0
  test('há ao menos 3 itens com destaqueNatal')
  test('Praia do Tucunaré é sazonal maio–outubro')   // mesesDisponiveis deep-equal [5,6,7,8,9,10]
  ```
- [ ] **Step 2: Rodar** `npm test`. Expected: FAIL (os dados atuais ainda são de Canaã).
- [ ] **Step 3: Pesquisar e escrever os dados + baixar as fotos**, seguindo as regras acima. Atualizar `eventosService` para importar `eventos.json` e remover o comentário de "dados fictícios".
- [ ] **Step 4: Rodar** `npm test`. Expected: todos PASS.
- [ ] **Step 5: Verificar** com `npm run build`: sem erros.
- [ ] **Step 6: Commit** — `feat: conteúdo real de Marabá com fotos creditadas`

---

### Task 5: Home com "Natal em Marabá" e telas de Eventos

**Files:**
- Modify: `src/pages/Home/Home.tsx`, `src/pages/Eventos/Eventos.tsx`, `src/pages/Eventos/FiltrosEventosModal.tsx` (se listar categorias fixas)

**Interfaces:**
- Consumes: `listarAtrativos()` filtrando `destaqueNatal === true`; `listarEventos()`; `CreditoFoto` (Task 2).

- [ ] **Step 1: Home:**
  - Hero passa a dizer "Viva Marabá, a cidade do encontro dos rios", com foto da orla e crédito.
  - Localização "Marabá, PA".
  - Nova seção **"Natal em Marabá"**: rolagem horizontal de cards dos atrativos `destaqueNatal`, com o subtítulo "Tema 2026: O encontro", cada card linkando para o catálogo.
  - Os destaques que já existem trocam o conteúdo de Canaã por Marabá.
  - Um card "Réveillon: programação a anunciar" que leva a `/eventos`.
- [ ] **Step 2: Eventos:** textos de Marabá; o filtro inclui a categoria `festas-fim-de-ano`; nenhum aviso de "dados fictícios".
- [ ] **Step 3: Verificar** com `npm run build && npm run lint`, e depois `npm run dev` para abrir `/` e `/eventos` em largura 390px: seção de Natal visível, fotos carregando, créditos legíveis.
- [ ] **Step 4: Commit** — `feat: destaque Natal em Marabá e eventos de fim de ano`

---

### Task 6: Remover resquícios de Canaã e atualizar README

**Files:**
- Modify: `src/pages/MeusRoteiros/MeusRoteiros.tsx`, `src/pages/Roteiro/EstadoVazio.tsx`, `src/pages/Roteiro/tipos.ts`, `src/pages/Roteiro/Roteiro.tsx` (textos), `src/pages/Catalogo/Catalogo.tsx`, `src/pages/Perfil/Perfil.tsx`, `src/pages/PerfilNegocio/PerfilNegocio.tsx` (só texto), `README.md`
- Create: `src/sem-residuos.test.ts`

- [ ] **Step 1: Escrever o teste** `src/sem-residuos.test.ts`: percorre `src/**/*.{ts,tsx,json}` (exceto `*.test.ts`) e `index.html` e verifica que nenhum casa com `/Canaã|Canaa|Tur Carajás|EcoTur|googleusercontent/i`.
- [ ] **Step 2: Rodar** `npm test`. Expected: FAIL, listando os arquivos com resíduos.
- [ ] **Step 3: Limpar.**
  - `MeusRoteiros`: os 3 exemplos passam a usar lugares de Marabá e fotos locais (`/images/...`).
  - `EstadoVazio`: textos e imagens locais.
  - `tipos.ts`: `paradasIniciais` passa a usar paradas reais de Marabá. É o fallback, caso a Task 7 seja cortada.
  - `Roteiro.tsx`: o selo vira "Montado com base nas suas respostas" e o título vira "Seu Roteiro em Marabá".
  - Os demais textos trocam Canaã por Marabá.
- [ ] **Step 4: README:**
  - Nome e descrição do Trilho Pará (Marabá; origem no Hacka Start 2026, 2º lugar).
  - Estrutura de pastas atualizada (sem `styles/`; com `lib/`, Eventos, Hospedagem).
  - Comando `npm test`.
  - Seção **"Créditos de imagens e fontes"** gerada a partir de `docs/fontes-conteudo-maraba.md`.
  - Aviso de que é um protótipo.
- [ ] **Step 5: Rodar** `npm test && npm run build && npm run lint`. Expected: tudo PASS.
- [ ] **Step 6: Commit** — `chore: remove resquícios de Canaã e atualiza README`

---

### Task 7: Roteiro gerado a partir das respostas *(primeiro corte se faltar tempo)*

**Files:**
- Create: `src/lib/gerarRoteiro.ts`, `src/lib/gerarRoteiro.test.ts`
- Modify: `src/pages/Roteiro/tipos.ts` (`Parada` ganha `dia?: number`), `src/pages/Roteiro/Roteiro.tsx`

**Interfaces:**
- Consumes: `RespostaQuestionario`, `ConteudoBase` (Task 2); `disponivelNoMes` (Task 2); `Parada` (`tipos.ts`).
- Produces:
  ```ts
  export interface RoteiroGerado { paradas: Parada[]; duracaoTotalMin: number; custoTotal: number; dias: 1 | 2 }
  export function gerarRoteiro(resposta: RespostaQuestionario, atrativos: ConteudoBase[], restaurantes: ConteudoBase[], hoje: Date): RoteiroGerado
  ```

**Regras (o algoritmo que os testes não determinam sozinhos):**
1. Elegíveis: itens com `duracaoMin` e `disponivelNoMes(item, hoje.getMonth()+1)`.
2. Orçamento, como teto de `custoEstimado` por item: `baixo` ≤ 20, `medio` ≤ 80, `alto` sem teto. Se sobrarem menos itens do que o necessário, completar com os excluídos de menor custo.
3. Pontuação = número de `interesses` em comum com a resposta. Ordenar por pontuação desc e depois `nota` desc. Itens com pontuação 0 só entram para completar (o que garante que o roteiro nunca fica vazio).
4. Quantidade de atrativos: `'2-3h'` → 2; `'meio-dia'` → 3; `'dia-inteiro'` → 4; `'fim-de-semana'` → 3 por dia, em 2 dias.
5. Restaurante (o de maior pontuação e dentro do orçamento): 1 por dia em `dia-inteiro` e `fim-de-semana`, entrando como a parada que começa logo depois das 11:30; em `meio-dia`, só se `gastronomia-regional` estiver nos interesses; em `2-3h`, nunca.
6. Horários: cada dia começa às 09:00; cada parada dura `duracaoMin`; entre paradas há 30 min (`deslocamentoProximo: "~30 min de deslocamento"`; a última do dia fica sem).
7. `Parada.infoExtra` é `"Gratuito"` se o custo for 0, senão `"Custo est.: R$ <valor>"`. `categoria` e `categoriaCor` vêm de um mapa por `Categoria`, no mesmo estilo dos badges do `CardItem`.
8. `duracaoTotalMin` é a soma das durações e deslocamentos de todos os dias; `custoTotal` é a soma de `custoEstimado`.

- [ ] **Step 1: Escrever os testes que falham** em `src/lib/gerarRoteiro.test.ts`, com fixtures próprios (8 atrativos e 3 restaurantes inventados *só no teste*, incluindo um com `mesesDisponiveis: [5..10]` e um com custo 50):
  ```ts
  test('2-3h gera exatamente 2 paradas e nenhum restaurante')
  test('dia-inteiro gera 5 paradas com exatamente 1 restaurante')
  test('a primeira parada casa com algum interesse escolhido')
  test('exclui sazonal fora da época')               // hoje = 2026-12-08 ⇒ item [5..10] ausente
  test('orçamento baixo exclui custo > 20 quando há alternativas')
  test('relaxa orçamento quando faltam opções baratas') // fixture só com 1 item ≤20 ⇒ ainda gera 2 paradas
  test('fallback sem interesses não fica vazio')      // interesses: [] ⇒ paradas.length === 2 (2-3h)
  test('horários sequenciais começam 09:00 com 30 min entre paradas')
  test('custoTotal é a soma dos custos')
  test('fim-de-semana gera dias=2 e paradas com dia 1 e 2')
  ```
- [ ] **Step 2: Rodar** `npm test`. Expected: FAIL (módulo inexistente).
- [ ] **Step 3: Implementar `gerarRoteiro`** seguindo as regras.
- [ ] **Step 4: Rodar** `npm test`. Expected: 10 testes PASS.
- [ ] **Step 5: Ligar no `Roteiro.tsx`:**
  - Carregar os atrativos e restaurantes via serviços e calcular com `gerarRoteiro(resposta, ..., new Date())`.
  - Inicializar o `paradas` do estado com o resultado; `AjustarParadasModal` continua funcionando sobre ele.
  - Os 3 indicadores viram: Duração (formatada `XhYY`), Custo est. (`R$ X` ou "Gratuito") e **Paradas** (N), no lugar de "Deslocamento 18 km".
  - Para fim de semana, mostrar um cabeçalho "Dia 1" / "Dia 2" na lista.
  - `paradasIniciais` deixa de ser usado aqui.
- [ ] **Step 6: Verificar** com `npm run build && npm run lint && npm test`, e depois no navegador: responder o questionário duas vezes com respostas diferentes (ex.: "2-3h + econômico + Natal" vs "dia inteiro + gastronomia") e confirmar que os roteiros diferem e que a Praia do Tucunaré não aparece.
- [ ] **Step 7: Commit** — `feat: roteiro montado a partir das respostas do questionário`

---

### Task 8: Verificação final e publicação

- [ ] **Step 1:** Rodar `npm test && npm run build && npm run lint`. Expected: tudo verde.
- [ ] **Step 2:** Com `npm run dev`, em largura 390px, passar por todas as rotas: `/`, `/questionario` (5 etapas), `/roteiro`, `/catalogo` (todas as abas), um `/hospedagem/:id` sem preço, `/eventos`, um `/eventos/:id`, `/meus-roteiros` e `/perfil`. Sem imagem quebrada, todo crédito visível, nenhum texto de Canaã.
- [ ] **Step 3: Confirmar com a equipe antes de publicar** (é a ação que vai a público). Depois: `git push -u origin feature/trilho-para-maraba` e conferir a URL de preview da Vercel. Se a equipe quiser a URL principal, combinar o merge em `dev`/`main`.
- [ ] **Step 4:** Testar a URL publicada no celular (rota direta `/eventos` também, por causa do rewrite SPA).
