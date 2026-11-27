<div align="center">

# KURIO

### NFT Marketplace

Uma experiência de descoberta, gerenciamento e aquisição de colecionáveis digitais.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![MSW](https://img.shields.io/badge/MSW-FF6A33?style=flat-square)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socket.io&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square)

[**Acessar aplicação**](https://kurio-marketplace-iota-neon.vercel.app/) · [Documentação técnica](./ARCHITECTURE.md) · [Auditoria Lighthouse](./reports/lighthouse/SUMMARY.md)

<br />

<img src="./docs/images/home-desktop.png" alt="Página inicial do KURIO Marketplace" width="100%" />

<br />

| Colecionáveis | Categorias | Redes simuladas |
| :---: | :---: | :---: |
| **39 NFTs** | **9 categorias** | **3 redes** |

</div>

---

## Sobre o projeto

O KURIO é um marketplace de NFTs desenvolvido como solução para um desafio técnico de desenvolvimento frontend.

A aplicação simula uma plataforma de descoberta, gerenciamento e aquisição de colecionáveis digitais, abrangendo desde a exploração do catálogo até a confirmação de um pagamento.

Além da implementação visual baseada no Figma, o projeto contempla comportamentos de uma aplicação real, como gerenciamento de sessão, persistência de dados, comunicação em tempo real, validação de operações, recuperação de falhas e prevenção de transações duplicadas.

Todas as operações financeiras e integrações com blockchain são simuladas.

## Experiência de uso

### Exploração e descoberta

O catálogo disponibiliza 39 colecionáveis com imagens individuais, organizados em categorias, redes e coleções.

A navegação permite pesquisar, filtrar, ordenar e explorar os produtos, preservando o contexto por meio dos parâmetros da URL.

<div align="center">
  <img src="./docs/images/catalog-desktop.png" alt="Catálogo de NFTs com busca e filtros" width="100%" />
</div>

### Detalhes dos colecionáveis

Cada NFT possui uma página dedicada com informações do produto, galeria, seleção de edição, disponibilidade, quantidade e ações de compra e favoritos.

<div align="center">
  <img src="./docs/images/detail-desktop.png" alt="Página de detalhes do Golden Beat" width="100%" />
</div>

### Experiência de compra

O fluxo de compra contempla gerenciamento do carrinho, aplicação de cupons, revisão da cotação, seleção de carteira e acompanhamento do pagamento.

<table>
  <tr>
    <td align="center">
      <img src="./docs/images/cart-desktop.png" alt="Carrinho com cupom aplicado" width="100%" />
      <sub><b>Carrinho</b></sub>
    </td>
    <td align="center">
      <img src="./docs/images/checkout-desktop.png" alt="Checkout e seleção de carteira" width="100%" />
      <sub><b>Checkout</b></sub>
    </td>
  </tr>
</table>

O pagamento confirmado gera um recibo com identificação da transação simulada, itens adquiridos, desconto, taxas e valor total.

<div align="center">
  <img src="./docs/images/confirmation-desktop.png" alt="Recibo de pagamento simulado" width="75%" />
</div>

### Experiência mobile

A interface mobile foi adaptada para facilitar a navegação, exploração do catálogo e realização de compras em telas menores.

A composição utiliza controles responsivos, navegação inferior, formulários adaptados e organização específica dos componentes de compra.

<table>
  <tr>
    <td align="center">
      <img src="./docs/images/home-mobile.png" alt="Página inicial mobile" width="230" />
    </td>
    <td align="center">
      <img src="./docs/images/cart-mobile.png" alt="Carrinho mobile" width="230" />
    </td>
    <td align="center">
      <img src="./docs/images/confirmation-mobile.png" alt="Confirmação de pagamento mobile" width="230" />
    </td>
  </tr>
  <tr>
    <td align="center"><b>Exploração</b></td>
    <td align="center"><b>Carrinho</b></td>
    <td align="center"><b>Confirmação</b></td>
  </tr>
</table>

---

## Estratégia de desenvolvimento

O desenvolvimento foi organizado considerando a complexidade dos requisitos, o prazo disponível e a necessidade de incorporar novas tecnologias durante a implementação.

Antes da construção da aplicação, foram realizadas a leitura do enunciado, a organização dos requisitos, a análise das telas de referência e o mapeamento dos principais fluxos.

A estratégia adotada foi construir uma base funcional e evoluir progressivamente sua implementação técnica e visual.

| Etapa | Objetivo |
| --- | --- |
| Planejamento | Compreender o escopo, identificar prioridades e mapear os fluxos. |
| Estruturação | Definir componentes, rotas e responsabilidades. |
| Mocking | Estabelecer contratos e simular o comportamento da API. |
| Implementação | Construir os fluxos de autenticação, catálogo, conta e compra. |
| Integração | Sincronizar o estado remoto e implementar comunicação em tempo real. |
| Refinamento | Aprimorar a identidade visual, responsividade e experiência de uso. |
| Validação | Executar testes automatizados e auditorias de qualidade. |
| Entrega | Organizar a documentação e disponibilizar a aplicação publicamente. |

O processo priorizou a funcionalidade dos fluxos principais, a consistência das operações e a separação das responsabilidades da aplicação.

Ferramentas de inteligência artificial foram utilizadas como apoio à implementação, revisão, resolução de problemas e aprendizado das tecnologias envolvidas.

## Funcionalidades

### Catálogo

- Catálogo com 39 NFTs e imagens individuais.
- Busca, filtros, ordenação e paginação.
- Persistência do contexto de navegação na URL.
- Carrossel de destaques.
- Visualização dos detalhes e edições dos NFTs.
- Controle de disponibilidade.
- Favoritos associados à conta do colecionador.

### Autenticação e conta

- Cadastro e autenticação.
- Recuperação da sessão após recarregamento.
- Tratamento de sessão expirada.
- Logout e troca de usuário.
- Gerenciamento de perfil.
- Alteração de senha e avatar.
- Cadastro e gerenciamento de carteiras.
- Isolamento lógico dos dados entre contas.

### Carrinho e checkout

- Carrinho com persistência.
- Incorporação dos itens do visitante após autenticação.
- Alteração de quantidades e remoção de itens.
- Aplicação e validação de cupons.
- Cálculos monetários com precisão decimal.
- Validação de disponibilidade e cotação.
- Seleção de carteira compatível com a rede.
- Pagamentos confirmados, pendentes e recusados.
- Recuperação de pedidos após timeout.
- Prevenção de pedidos duplicados por idempotência.
- Recibo baseado no snapshot da transação.

### Comunicação em tempo real

- Atualizações de preço e disponibilidade.
- Atualização do estado dos pedidos.
- Invalidação e reconciliação de consultas REST.
- Tratamento de eventos duplicados ou antigos.
- Revalidação de dados após reconexão.

### Interface

- Layout adaptado para desktop e mobile.
- Componentes reutilizáveis.
- Estados de carregamento, erro e sucesso.
- Feedback visual para operações assíncronas.
- Imagens armazenadas localmente e otimizadas.

## Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| React | Construção da interface e componentes. |
| TypeScript | Tipagem dos contratos e dados da aplicação. |
| Vite | Ambiente de desenvolvimento e build. |
| TanStack Router | Navegação e gerenciamento dos parâmetros da URL. |
| TanStack Query | Estado remoto, cache, mutations e invalidação. |
| Axios | Comunicação HTTP. |
| Tailwind CSS | Estilização e responsividade. |
| shadcn/ui | Componentes e primitivas de interface. |
| MSW | Simulação das APIs REST e conexões WebSocket. |
| Socket.IO | Comunicação em tempo real. |
| Decimal.js | Precisão dos cálculos monetários. |
| bcryptjs | Processamento de senhas no ambiente simulado. |
| Lucide React | Iconografia. |
| Playwright | Testes E2E e regressão visual. |
| Lighthouse | Auditorias de qualidade. |

## Arquitetura

A aplicação utiliza uma arquitetura orientada à separação de responsabilidades entre apresentação, estado remoto, comunicação, contratos e regras de negócio.

```mermaid
flowchart TD
    A[Interface React] --> B[Hooks e TanStack Query]
    B --> C[Serviços e Axios]
    C --> D[API REST simulada pelo MSW]
    D --> E[Handlers e regras de negócio]
    E --> F[Persistência simulada]
    E --> G[Eventos Socket.IO]
    G --> H[Validação de identidade e versão]
    H --> B
```

O REST representa a fonte de verdade dos dados.

Os eventos Socket.IO sinalizam alterações e provocam a invalidação das consultas relevantes, permitindo recuperar informações atualizadas por meio da API.

### Organização do projeto

```text
kurio-marketplace/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── docs/
│   └── images/
├── reports/
│   └── lighthouse/
├── tests/
├── ARCHITECTURE.md
├── README.md
├── lighthouse.ps1
├── package.json
└── package-lock.json
```

As decisões técnicas, estratégias de cache, contratos, gerenciamento de sessão, comunicação em tempo real e limitações estão detalhadas em:

[**ARCHITECTURE.md**](./ARCHITECTURE.md)

---

## Executando localmente

### Pré-requisitos

- Node.js compatível com a versão do Vite utilizada.
- npm.
- Google Chrome para auditorias Lighthouse.
- PowerShell para execução do script de auditoria disponibilizado.

### Instalação

```bash
git clone https://github.com/IsaqueSSNogueira/kurio-marketplace.git
cd kurio-marketplace
npm ci
```

### Desenvolvimento

```bash
npm run dev
```

Também é possível utilizar:

```bash
npm run dev:mock
```

A aplicação utiliza APIs simuladas pelo MSW, dispensando a instalação de um servidor backend ou banco de dados externo.

### Variáveis de ambiente

A inicialização do MSW ocorre automaticamente, tanto no desenvolvimento quanto no build de produção.

Não são necessárias credenciais de serviços externos, chaves privadas ou configuração adicional de variáveis de ambiente para executar a simulação.

### Build de produção

```bash
npm run build
npm run preview
```

### Aplicação publicada

A aplicação está disponível publicamente na Vercel:

[https://kurio-marketplace-iota-neon.vercel.app/](https://kurio-marketplace-iota-neon.vercel.app/)

## Credenciais de demonstração

| Usuário | E-mail | Senha |
| --- | --- | --- |
| Alex | alex@example.com | Teste123! |
| Morgan | morgan@example.com | Teste123! |

Também é possível cadastrar uma nova conta pela interface.

### Carteiras de demonstração

Para realizar compras, cadastre uma carteira compatível com a rede dos NFTs selecionados.

Exemplos de endereços destinados exclusivamente à simulação:

| Rede | Endereço |
| --- | --- |
| Ethereum | `0x742d35Cc6634C0532925a3b844Bc454e4438f44e` |
| Polygon | `0x742d35Cc6634C0532925a3b844Bc454e4438f44e` |
| Solana | `7YttLkHDoNj9wyDur5DKpNxVqD4K6KTN7GMrYwQhqB2m` |

Não é necessário possuir saldo, conectar uma carteira externa ou informar chaves privadas.

### Cupons

| Código | Comportamento |
| --- | --- |
| `KURIO10` | Desconto de 10%. |
| `EXPIRED10` | Cupom expirado, utilizado para testar falhas. |

## Cenários simulados

O ambiente de mocking permite simular diferentes condições de execução sem depender de serviços externos.

As operações abaixo devem ser executadas no console do navegador, com a aplicação aberta.

### Consultar cenário

```javascript
await fetch("/api/mock/scenario")
    .then(response => response.json());
```

### Simular latência

```javascript
await fetch("/api/mock/scenario", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        latency: 2000
    })
});
```

### Simular falha de requisição

```javascript
await fetch("/api/mock/scenario", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        failNextRequest: 500
    })
});
```

A próxima requisição elegível poderá retornar uma falha HTTP 500.

Consultas concorrentes podem consumir a falha configurada, portanto a ordem das requisições deve ser considerada durante a reprodução.

### Simular pagamento recusado

```javascript
await fetch("/api/mock/scenario", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        payment: "refused"
    })
});
```

Após configurar o cenário, realize uma tentativa de compra pelo checkout.

O pagamento recusado preserva os itens do carrinho para uma nova tentativa.

### Restaurar pagamento confirmado

```javascript
await fetch("/api/mock/scenario", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        payment: "confirmed"
    })
});
```

### Simular timeout após criação do pedido

```javascript
await fetch("/api/mock/scenario", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        timeoutAfterOrder: true
    })
});
```

Esse cenário permite avaliar a recuperação de pedidos cuja criação ocorreu antes da interrupção da resposta.

A estratégia de idempotência possibilita recuperar uma tentativa existente sem criar um segundo pedido para a mesma operação.

### Expirar sessão

```javascript
await fetch("/api/mock/session/expire", {
    method: "POST"
});
```

Execute uma operação autenticada para observar o tratamento da sessão expirada.

### Restaurar ambiente

```javascript
await fetch("/api/mock/reset", {
    method: "POST"
});

location.reload();
```

O reset restaura o estado inicial do ambiente simulado.

Essa operação remove as alterações realizadas durante a demonstração, incluindo dados simulados de contas, carrinhos e pedidos.

## Testes automatizados

O projeto utiliza Playwright para validar comportamentos funcionais e realizar comparações visuais nos perfis desktop e mobile.

### Instalação

```bash
npx playwright install chromium
```

### Testes funcionais

```bash
npm run test:e2e
```

### Distribuição da suíte funcional

| Área | Desktop | Mobile | Total |
| --- | ---: | ---: | ---: |
| Autenticação | 6 | 6 | 12 |
| Carrinho | 8 | 8 | 16 |
| Catálogo | 3 | 3 | 6 |
| Checkout | 3 | 3 | 6 |
| Idempotência | 3 | 3 | 6 |
| Comunicação em tempo real | 3 | 3 | 6 |
| **Total** | **26** | **26** | **52** |

O relatório funcional de 27/11/2026 contempla 52 execuções, com duração total aproximada de 9 minutos.

Entre os comportamentos avaliados estão:

- Cadastro, login, logout e expiração de sessão.
- Persistência e isolamento de carrinhos.
- Aplicação e remoção de cupons.
- Acesso direto aos detalhes de NFTs.
- Tratamento de recursos inexistentes.
- Compra com pagamento confirmado ou recusado.
- Validação dos dados do checkout.
- Prevenção de pedidos duplicados.
- Recuperação de pagamentos após timeout.
- Atualização de preços sem recarregar a página.
- Bloqueio de compra quando a cotação é alterada.

A cobertura automatizada contempla os principais fluxos implementados, mas não representa a totalidade dos cenários possíveis.

### Regressão visual

As comparações visuais contemplam quatro páginas em dois perfis de tela:

| Página | Desktop | Mobile |
| --- | :---: | :---: |
| Início | Sim | Sim |
| Detalhes do NFT | Sim | Sim |
| Carrinho | Sim | Sim |
| Pagamento | Sim | Sim |

Para executar:

```bash
npm run test:visual
```

Para atualizar as referências após alterações visuais intencionais:

```bash
npm run test:visual:update
```

### Executar toda a suíte

```bash
npm test
```

### Relatório HTML

```bash
npm run test:report
```

O relatório disponibiliza informações sobre as execuções e os artefatos associados a eventuais falhas.

## Qualidade de código

### Verificação de tipos

```bash
npm run typecheck
```

### Lint

```bash
npm run lint
```

## Auditoria Lighthouse

As auditorias são realizadas utilizando o build otimizado da aplicação, com o ambiente de mocking ativo.

A configuração contempla três medições independentes para cada combinação de página e perfil:

- Home desktop.
- Home mobile.
- Detalhes do NFT desktop.
- Detalhes do NFT mobile.

### Resultados de referência

| Página | Perfil | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Home | Desktop | 98 | 100 | 96 | 83 |
| Detalhes | Desktop | 99 | 100 | 96 | 83 |
| Home | Mobile | 74 | 94 | 96 | 83 |
| Detalhes | Mobile | 75 | 100 | 96 | 83 |

Os resultados representam as medianas de três medições por combinação.

Foram realizadas 12 auditorias, com relatórios HTML e JSON versionados no repositório.

Os valores apresentados correspondem à rodada de referência anterior aos refinamentos finais da interface e à compressão complementar dos assets.

### Métricas de performance

| Página | Perfil | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: |
| Home | Desktop | 834.48 ms | 0.0006 | 104 ms |
| Detalhes | Desktop | 801.53 ms | 0.0003 | 68 ms |
| Home | Mobile | 3631.81 ms | 0.0000 | 663 ms |
| Detalhes | Mobile | 3559.70 ms | 0.0860 | 584 ms |

Os principais pontos de evolução identificados estão relacionados à performance mobile, ao custo de inicialização da aplicação e aos critérios de SEO.

As limitações, justificativas, metodologia e oportunidades de otimização estão documentadas no relatório completo.

[**Consultar análise completa e métricas**](./reports/lighthouse/SUMMARY.md)

### Reproduzir auditorias

Inicie o preview do build otimizado:

```bash
npm run build
npm run preview
```

Em outro terminal, no Windows:

```bash
npm run audit
```

Os relatórios são armazenados em `reports/lighthouse`.

## Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm ci` | Instalar dependências a partir do lockfile. |
| `npm run dev` | Iniciar desenvolvimento. |
| `npm run dev:mock` | Iniciar desenvolvimento com mocks. |
| `npm run build` | Gerar build de produção. |
| `npm run preview` | Executar o build localmente. |
| `npm run typecheck` | Verificar tipos TypeScript. |
| `npm run lint` | Executar análise estática. |
| `npm test` | Executar toda a suíte de testes. |
| `npm run test:e2e` | Executar testes funcionais. |
| `npm run test:visual` | Executar regressão visual. |
| `npm run test:visual:update` | Atualizar referências visuais. |
| `npm run test:report` | Abrir relatório HTML. |
| `npm run audit` | Executar auditorias Lighthouse. |

## Limitações e oportunidades de evolução

O projeto foi desenvolvido como uma demonstração técnica, considerando o escopo e o prazo do desafio.

Entre as principais limitações e oportunidades estão:

- Ampliação da cobertura de testes automatizados.
- Refinamento de acessibilidade e navegação por teclado.
- Otimização adicional de performance mobile.
- Melhoria dos metadados relacionados a SEO.
- Ampliação da variedade de imagens internas das galerias.
- Evolução da simulação para uma integração com backend real.
- Refinamento de detalhes visuais em relação ao Figma.

As decisões arquiteturais e suas respectivas limitações estão detalhadas em [ARCHITECTURE.md](./ARCHITECTURE.md).

## Natureza da aplicação

Este projeto é uma demonstração técnica.

Não realiza transações financeiras reais, não se conecta a carteiras externas e não solicita credenciais reais.

As informações financeiras, transações, carteiras e operações de blockchain são exclusivamente simuladas.

---

<div align="center">

**KURIO — NFT Marketplace**

Desenvolvido por **Isaque Nogueira** como solução para o desafio técnico de desenvolvimento frontend da Jungle Gaming.

[GitHub](https://github.com/IsaqueSSNogueira) · [Aplicação](https://kurio-marketplace-iota-neon.vercel.app/) · [Arquitetura](./ARCHITECTURE.md)

</div>