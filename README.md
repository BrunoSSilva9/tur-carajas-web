# Trilho Pará

Plataforma digital de turismo para **Marabá (PA)**. Monta roteiros sob medida para o visitante e conecta quem chega à cidade com seus atrativos, eventos e negócios locais, num único lugar.

O projeto nasceu como **Tur Carajás** (Canaã dos Carajás) e ficou em **2º lugar no Hacka Start no Futuro 2026** (eixo Turismo). Esta versão foi redesenhada para Marabá para ser apresentada na Câmara Municipal. A versão original está preservada na tag `v1-canaa-hackastart`.

> **Protótipo.** Os dados de atrativos, restaurantes, hospedagens e eventos são reais e vêm de fontes públicas (ver "Créditos de imagens e fontes"). Preços de hospedagem não são exibidos por falta de fonte confirmada. Login, cadastro de negócios e reservas ainda não existem.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) (mobile-first)
- [React Router](https://reactrouter.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) (estado do questionário)
- Testes com o runner nativo do Node (`node --test`, Node 24+)

Nesta etapa o projeto é **somente frontend**. Os dados ficam em JSON (`src/data/`) e são acessados por uma camada de serviços (`src/services/`) que simula chamadas de API. Quando houver backend, basta trocar a implementação interna desses serviços.

## Como rodar localmente

```bash
npm install
npm run dev     # servidor de desenvolvimento
npm test        # testes (conteúdo, regras e roteiro)
npm run build   # build de produção
```

## Estrutura de pastas

```
src/
├── components/
│   ├── ui/           # botões, badges, crédito de foto
│   └── layout/       # Header, BottomNav, Layout
├── pages/
│   ├── Home/         # destaque "Natal em Marabá"
│   ├── Questionario/
│   ├── Roteiro/
│   ├── Catalogo/
│   ├── Eventos/
│   ├── Hospedagem/
│   ├── MeusRoteiros/
│   ├── Perfil/
│   └── PerfilNegocio/
├── data/             # atrativos, restaurantes, hospedagem, negocios, eventos (JSON)
├── services/         # camada de acesso aos dados (hoje lê JSON local)
├── lib/              # regras puras e testadas (sazonalidade, preço, roteiro)
├── hooks/
├── constants/
├── types/
├── router/
└── store/            # Zustand
```

## Créditos de imagens e fontes

Todas as fotos de terceiros mostram o crédito sobre a imagem no app. A lista completa de fontes (textos, dados e fotos) está em [docs/fontes-conteudo-maraba.md](docs/fontes-conteudo-maraba.md). Em resumo:

- **SEMTUR Marabá** (semtur.maraba.pa.gov.br): fotos e descrições dos pontos turísticos.
- **Prefeitura de Marabá** (maraba.pa.gov.br): fotos do Natal 2026 e do Réveillon.
- **Portal Debate** (debatecarajas.com.br): notícias e foto do Natal 2026.
- **Wikimedia Commons**: Túllio F (CC BY-SA 4.0) e Hallel (domínio público).
- **Restaurant Guru**: fotos, notas e endereços dos restaurantes.
- **KAYAK**: foto do Golden Ville Hotel.
- **Trip.com**: fotos do Hotel del Príncipe, do Itacaiunas Hotel e do Augusto Palace Hotel.

## Convenção de branches

- `main`: branch estável
- `dev`: branch de integração
- `feature/nome-da-tela`: branches de desenvolvimento de cada tela ou funcionalidade
