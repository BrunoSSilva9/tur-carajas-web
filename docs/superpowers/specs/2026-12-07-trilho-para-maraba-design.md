# Trilho Pará — redesenho do protótipo para Marabá (PA)

Data: 2026-12-07 · Branch: `feature/trilho-para-maraba` (a partir de `dev`)

## Intenção e porquê

O protótipo "Tur Carajás" (Canaã dos Carajás) ficou em 2º lugar no Hacka Start no Futuro 2026. A equipe vai apresentá-lo na **Câmara Municipal de Marabá na manhã de 2026-12-08**. O objetivo dessa apresentação é **visibilidade**: mostrar aos vereadores o que o app pode ser para Marabá, não entregar um produto pronto. Para isso o app precisa parecer nativo de Marabá desde a primeira tela e passar pela demo sem nada que gere desconfiança.

## Metas

1. **Nova marca: Trilho Pará.** Nome, logo, favicon, `<title>` e todos os textos das telas. Nenhum "Tur Carajás", "Canaã", "Carajás" (como cidade) ou "EcoTur" visível.
2. **Conteúdo 100% de Marabá**, real e pesquisado: atrativos, restaurantes, hospedagens e eventos.
3. **Destaque "Natal em Marabá" na Home**: pontos com decoração natalina de 2026 (tema "O encontro").
4. **Questionário com interesses de Marabá.**
5. **Roteiro gerado a partir das respostas**, com regras simples (é o primeiro item a sair se faltar tempo).
6. **Crédito de toda foto de terceiros**, visível no app.

## Fora do escopo (não metas)

- Backend, login, cadastro de negócios, painel da prefeitura. Entram como "próximos passos" no pitch.
- Seletor de cidade, com Canaã e Marabá juntos. Foi considerado (abordagem B) e ficou para depois.
- Persistência (`localStorage`/Zustand `persist`), compartilhar de verdade, Meus Roteiros funcional.
- Refazer a tela `PerfilNegocio` (não está no fluxo principal da demo).

## Antimetas (falha mesmo que "funcione")

- **Informação inventada apresentada como real.** Evento, preço, nota ou endereço que não existe. Na frente da Câmara isso destrói a credibilidade. Se algo for ilustrativo, a tela diz isso. Se não puder ser confirmado, fica de fora.
- Restos visíveis de Canaã (foto, nome, texto) em qualquer tela da demo.
- Imagens quebradas no dia (links externos que expiram).
- Quebrar o build ou o deploy na véspera.

## Restrições

- **Prazo:** pronto e no ar antes do início da manhã de 2026-12-08.
- Manter a stack atual (Vite + React 19 + TS + Tailwind 4 + Zustand + React Router). Nenhuma dependência nova.
- A versão de Canaã fica preservada: `dev` e `main` não são alteradas até a equipe decidir. A tag `v1-canaa-hackastart` aponta para `dev` atual.
- Mobile-first (a demo provavelmente será num celular ou projetada em modo celular).

## Abordagens consideradas

| | Abordagem | Prós | Contras |
|---|---|---|---|
| **A (escolhida)** | Trocar cidade e marca mantendo a estrutura do app | Cabe no prazo; reaproveita todas as telas e a camada de serviços; risco baixo | O app fica "de uma cidade só" |
| B | Seletor de cidade (Canaã + Marabá) | Mostra a escala regional, combina com "Trilho Pará" | Dobra conteúdo e revisão, risco alto na véspera. Vira "próximo passo" no pitch |
| C | Demo estática (telas fixas ou slides clicáveis) | Rápida | Joga fora o que já funciona; vereador que testar percebe |

A equipe escolheu **A**.

## Decisões já tomadas

### Marca
- Nome: **Trilho Pará** (escolhido entre Trilho Norte / Trilho Pará / Trilho Amazônia / Trilhô). O "Trilho" remete a trilha/roteiro e à ferrovia, que faz parte da história de Marabá (Estação Ferroviária Histórica).
- Paleta puxada para o **rio** (Tocantins/Itacaiúnas): primária azul-petróleo/teal; o laranja de pôr do sol continua como secundária. Muda **só os valores** dos tokens em `src/index.css`, mantendo os nomes (`--color-primary`, etc.), para não mexer nas classes das telas.
- Logo: o atual é um PNG de Canaã (`src/assets/caraj_s_photoroom.png`, importado em `Header.tsx`). Vai ser trocado por um logotipo SVG novo (ícone + "Trilho Pará"), também usado como favicon.
- `index.html`: `lang="pt-BR"`, `<title>Trilho Pará</title>`.
- Localização no Header: "Marabá, PA".

### Conteúdo (pesquisa feita pelo Claude, em fontes públicas)
Já levantados para Marabá, ainda a confirmar e completar na pesquisa:
- **Atrativos:** Praia do Tucunaré (ilha fluvial que só aparece de maio a outubro, acesso de barco pela orla), Orla do Rio Tocantins / Orla Encontro dos Rios, Praia do Geladinho, Museu Municipal Francisco Coelho, Parque Zoobotânico, Casa do Artesão, Estação Ferroviária Histórica, Praça Duque de Caxias, Marabá Pioneira (núcleo histórico).
- **Natal 2026** (luzes acesas em 1º/12, depois da chegada do Papai Noel pelo Rio Tocantins; organização da FCCM; tema "O encontro"): árvore de 40 m com dois túneis de luz na entrada da Marabá Pioneira; árvore de 20 m na Orla Encontro dos Rios; casinha do Papai Noel no coreto da Praça Duque de Caxias; Natal de Luz na Praça da Liberdade; árvores de 12 m na Praça do Maçom, Praça dos Sonhos, Praça da Liberdade, Rotatória do KM-6 e Rotatória de Morada Nova.
- **Festas e shows de fim de ano promovidos pelo município** (pedido da equipe após a aprovação):
  - **Réveillon de Marabá**: em 2026-12-07 a programação da virada 2026/27 **ainda não tinha sido anunciada**. Entra como evento "programação a anunciar", com o contexto da edição anterior: 30 e 31/12, Complexo Cultural do bairro Santa Rosa (Marabá Pioneira), organização da Secretaria Municipal de Cultura, shows de Joelma, Michele Andrade e Zezé Di Camargo, mais de 40 mil pessoas na primeira noite (fonte: site da Prefeitura).
  - **Natal de Luz / programação natalina da FCCM**: entra como evento, com os locais confirmados acima. Datas de espetáculos (houve edição com apresentações em 18 e 19/12 em frente ao Museu Municipal) só entram se a pesquisa confirmar que são de 2026.
  - Fonte a consultar na implementação: o calendário turístico da SEMTUR (`semtur.maraba.pa.gov.br/calendario-turistico/`) e as notícias de `maraba.pa.gov.br`.
- **Restaurantes e hospedagens:** a pesquisar (nomes e bairros reais; nota/avaliações só se houver fonte).
- **Eventos:** só eventos reais com fonte. O que não tiver data confirmada aparece como "data a confirmar". O arquivo `eventos.mock.json` (fictício) sai.
- **Fotos:** a equipe autorizou usar fotos de jornais e outros veículos **com crédito da fonte**. As fotos são **baixadas para `public/images/`** (nada de link externo, que pode quebrar no dia).

### Crédito de imagem
- Novos campos opcionais nos tipos de conteúdo: `creditoImagem` (ex.: "Foto: Portal Debate") e `fonteImagemUrl`.
- O crédito aparece sobre a foto (texto pequeno no canto) nos cards e nas telas de detalhe.
- O README ganha uma seção "Créditos de imagens" listando todas as fontes.

### Hospedagem: quartos e preços
Hoje os quartos e preços são placeholders. Decisão: só mostrar preço quando houver fonte. Sem fonte, a seção de quartos mostra "Consulte valores diretamente com a hospedagem" e um botão de contato (WhatsApp/telefone, se houver).

### Questionário: novos interesses
Substituem os de Canaã (cachoeiras, cavernas, trilhas na floresta, observação de aves):
- Praias de Rio & Banho (Tucunaré, Geladinho)
- Orla & Pôr do Sol no Encontro dos Rios
- Passeios de Barco
- História, Museus & Ferrovia
- Gastronomia Paraense & Peixes de Rio
- Artesanato & Cultura Local
- Natal & Eventos da Cidade
- Fotografia

O tipo `InteresseViagem` muda junto, assim como o estado inicial do store.

### Roteiro gerado a partir das respostas (regras simples)
- Cada atrativo ou restaurante ganha `interesses: InteresseViagem[]`, `duracaoMin`, `custoEstimado` (0 = gratuito) e, se quiser, `sazonal` (ex.: "maio–outubro").
- Geração: filtra pelos interesses escolhidos → respeita o orçamento → o número de paradas vem da duração (2–3h: 2; meio dia: 3; dia inteiro: 4–5; fim de semana: 2 dias de 3–4) → encaixa um restaurante perto do horário do almoço → monta horários em sequência.
- Totais (duração, custo estimado) são **calculados**, não fixos. A distância em km sai, porque não temos coordenadas confiáveis. No lugar entra o número de paradas.
- O selo "Gerado com Inteligência EcoTur" vira algo honesto, como "Montado com base nas suas respostas".
- Atrativos sazonais fora da época (a Praia do Tucunaré em dezembro) não entram no roteiro e aparecem no catálogo com o aviso "Disponível de maio a outubro".
- Se faltar tempo: mantém um roteiro fixo, mas de Marabá e com dados reais.

### Outras telas
- **Home:** textos e destaques de Marabá, mais a seção "Natal em Marabá".
- **Meus Roteiros:** os exemplos fixos são reescritos com lugares de Marabá; as imagens `lh3.googleusercontent.com` são trocadas por fotos locais.
- **Roteiro / EstadoVazio:** sai Canaã, saem as imagens externas.
- **Perfil:** os textos de Canaã são revistos.
- **README:** novo nome, nova cidade, créditos, aviso de protótipo.

## Ordem de prioridade (o que sai primeiro se faltar tempo: de baixo para cima)

1. Marca e paleta (nome, logo, favicon, cores, textos sem Canaã)
2. Conteúdo de Marabá + fotos com crédito (atrativos, restaurantes, hospedagens)
3. Natal em Marabá na Home + eventos reais
4. Questionário com novos interesses
5. Meus Roteiros / EstadoVazio / Perfil sem resquícios
6. Roteiro gerado pelas respostas

## Verificação antes da apresentação

- `npm run build` e `npm run lint` passando.
- Busca no código por `Canaã|Canaa|Carajás|Carajas|EcoTur|googleusercontent` sem nenhum resultado visível ao usuário. "Estrada de Ferro Carajás" é aceitável como fato histórico.
- Passar por todas as rotas no navegador em tamanho de celular: sem imagem quebrada, toda foto de terceiro com crédito.
- Deploy acessível por URL (preview da Vercel da branch, ou merge combinado com a equipe).

## Deixado para quem implementa

- Tom exato da paleta e desenho do logo SVG, seguindo a direção "rio".
- Quantidade final de itens por categoria (meta: 12–15 atrativos, 6–8 restaurantes, 4–6 hospedagens), conforme o que a pesquisa encontrar com fonte.
- Layout do crédito de foto e da seção de Natal, dentro do estilo visual que já existe.
- Escolha de quais fotos usar, sempre com crédito.
