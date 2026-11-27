<div align="center">

# KURIO — NFT Marketplace

**Descubra, colecione e explore o futuro da arte digital.**

Marketplace de NFTs desenvolvido como solução para o **desafio técnico de Desenvolvedor Front-end Júnior da Jungle Gaming**.

[**Acessar aplicação**](https://kurio-marketplace-iota-neon.vercel.app/) · [Arquitetura](./ARCHITECTURE.md) · [Relatório Lighthouse](./reports/lighthouse/SUMMARY.md)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

<br>

<img src="./src/assets/readme-img/tela-inicial-1.png" width="100%" alt="Página inicial do marketplace Kurio">

</div>

## Contexto do desafio — Jungle Gaming

O KURIO foi desenvolvido como parte do processo seletivo da **Jungle Gaming**, para a posição de **Desenvolvedor Front-end Júnior**.

A proposta do desafio técnico consiste na construção de um marketplace de NFTs, contemplando os fluxos de descoberta, compra e gerenciamento da conta do colecionador, com interfaces desktop e mobile, APIs simuladas e comunicação em tempo real.

O desenvolvimento foi realizado dentro do prazo de dois dias estabelecido para o desafio, considerando os requisitos técnicos, funcionais e visuais apresentados no enunciado.

Este repositório apresenta a solução desenvolvida para avaliação técnica e não constitui um produto oficial da Jungle Gaming.

## Sobre o projeto

O KURIO simula uma plataforma de descoberta, gerenciamento e aquisição de colecionáveis digitais, contemplando a jornada do usuário desde a exploração do catálogo até a confirmação de uma compra.

O projeto foi desenvolvido com foco na experiência do usuário, integração entre serviços, gerenciamento de estado, consistência das operações e tratamento de diferentes cenários de falha.

Todas as operações financeiras e integrações com blockchain são simuladas.

## Apresentação da aplicação

### Exploração e catálogo

O marketplace conta com 39 NFTs distribuídos entre nove categorias e três redes simuladas: Ethereum, Polygon e Solana.

O catálogo permite explorar coleções, realizar buscas, combinar filtros, ordenar resultados e navegar entre páginas.

<img src="./src/assets/readme-img/tela-inicial-2.png" width="100%" alt="Catálogo e filtros">

<img src="./src/assets/readme-img/tela-inicial-3.png" width="100%" alt="Catálogo e paginação">

### Detalhes dos NFTs

Cada NFT possui uma página dedicada, com informações do colecionável, preço, seleção de edição, quantidade disponível e ações de compra e favoritos.

<div align="center">
  <img src="./src/assets/readme-img/detalhes-nft-1.png" width="49%" alt="Golden Beat">
  <img src="./src/assets/readme-img/detalhes-nft-2.png" width="49%" alt="Violet Nomad">
</div>

### Carrinho de compras

Gerenciamento de quantidades, remoção de itens, aplicação de cupons e cálculo dos valores da operação.

<img src="./src/assets/readme-img/carrinho-nft.png" width="100%" alt="Carrinho de compras">

### Checkout e confirmação

O fluxo de pagamento contempla a identificação do colecionador, seleção de carteira compatível, revisão da cotação e confirmação simulada da transação.

<img src="./src/assets/readme-img/checkout.png" width="100%" alt="Checkout">

<img src="./src/assets/readme-img/pagamento.png" width="100%" alt="Confirmação da compra">

### Experiência mobile

A interface foi adaptada para dispositivos móveis, considerando navegação, disposição dos elementos, áreas interativas e continuidade dos fluxos de compra.

<div align="center">

<table>
  <tr>
    <th>Início</th>
    <th>Carrinho</th>
    <th>Confirmação</th>
  </tr>
  <tr>
    <td><img src="./src/assets/readme-img/mobile-inicio.png" width="260" alt="Início mobile"></td>
    <td><img src="./src/assets/readme-img/mobile-carrinho.png" width="260" alt="Carrinho mobile"></td>
    <td><img src="./src/assets/readme-img/mobile-pagamento.png" width="260" alt="Confirmação mobile"></td>
  </tr>
</table>

</div>

## Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| React | Construção da interface e componentes |
| TypeScript | Tipagem e contratos de dados |
| Vite | Ambiente de desenvolvimento e build |
| TanStack Router | Navegação e gerenciamento de rotas |
| TanStack Query | Estado assíncrono, cache e sincronização |
| Axios | Comunicação com a API REST |
| Tailwind CSS | Estilização e responsividade |
| shadcn/ui | Componentes de interface |
| MSW | Simulação de APIs e cenários de falha |
| Socket.IO | Comunicação em tempo real |
| Decimal.js | Precisão dos cálculos monetários |
| Playwright | Testes funcionais e regressão visual |
| Lighthouse | Auditorias de qualidade e performance |

## Funcionalidades

### Descoberta

- Catálogo com 39 NFTs.
- Busca, filtros, ordenação e paginação.
- Persistência dos filtros na URL.
- Visualização de detalhes e edições.
- Favoritos associados à conta do colecionador.

### Conta do colecionador

- Cadastro e autenticação.
- Gerenciamento e recuperação de sessão.
- Edição de perfil.
- Gerenciamento de carteiras.
- Isolamento dos dados entre usuários.

### Compra

- Carrinho com persistência.
- Preservação dos itens do visitante após autenticação.
- Aplicação e validação de cupons.
- Validação de estoque, preço e disponibilidade.
- Seleção de carteira compatível com a rede.
- Pagamentos simulados.
- Recuperação de pedidos.
- Prevenção de pedidos duplicados por idempotência.
- Confirmação com comprovante da operação.

### Integração

- APIs REST simuladas.
- Atualizações de preço e disponibilidade em tempo real.
- Sincronização entre REST e Socket.IO.
- Atualização otimista de favoritos.
- Tratamento de carregamento, erros e estados vazios.

## Processo de desenvolvimento

O desenvolvimento foi organizado a partir da análise dos requisitos do desafio técnico da Jungle Gaming, considerando as dependências entre funcionalidades, a complexidade das tecnologias solicitadas e o prazo disponível para entrega.

As etapas adotadas foram:

1. Análise do enunciado e identificação dos requisitos.
2. Mapeamento das telas, funcionalidades e fluxos.
3. Definição de prioridades e dependências técnicas.
4. Construção da estrutura inicial da aplicação.
5. Implementação das APIs simuladas.
6. Desenvolvimento dos fluxos funcionais.
7. Integração dos recursos de comunicação em tempo real.
8. Refinamento visual e adaptação para dispositivos móveis.
9. Testes automatizados, auditorias e documentação.

A estratégia adotada priorizou a construção de uma aplicação funcional, com atenção à integridade das operações e à experiência do usuário.

## Executando localmente

### Pré-requisitos

- Node.js compatível com a versão do Vite utilizada.
- npm.
- Google Chrome para auditorias Lighthouse.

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

Não são necessárias credenciais de serviços externos, variáveis de ambiente ou chaves privadas para executar a simulação.

### Build de produção

```bash
npm run build
npm run preview
```

## Credenciais de demonstração

| Usuário | E-mail | Senha |
| --- | --- | --- |
| Alex | alex@example.com | Teste123! |
| Morgan | morgan@example.com | Teste123! |

Também é possível cadastrar uma nova conta pela interface.

## Experimentando o fluxo de compra

1. Acesse a aplicação.
2. Entre utilizando uma conta de demonstração.
3. Escolha um NFT no catálogo.
4. Selecione a edição e a quantidade.
5. Adicione o NFT ao carrinho.
6. Aplique um cupom, se desejar.
7. Cadastre uma carteira fictícia compatível com a rede do NFT.
8. Prossiga para o checkout.
9. Confirme a compra.
10. Consulte o comprovante da transação simulada.

Nenhuma carteira externa precisa ser conectada.

### Cupons disponíveis

| Cupom | Comportamento |
| --- | --- |
| `KURIO10` | Desconto de 10% |
| `EXPIRED10` | Cupom expirado para reprodução de falhas |

## Cenários simulados

O ambiente de mocking permite simular latência, falhas de requisição, expiração de sessão, recusa de pagamento e timeout durante a criação de pedidos.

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

### Simular falha na próxima requisição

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

### Expirar sessão

```javascript
await fetch("/api/mock/session/expire", {
    method: "POST"
});
```

### Restaurar ambiente

```javascript
await fetch("/api/mock/reset", {
    method: "POST"
});

location.reload();
```

O reset restaura os dados simulados, permitindo iniciar uma nova demonstração.

## Testes automatizados

Os testes foram desenvolvidos com Playwright, contemplando ambientes desktop e mobile.

### Instalação

```bash
npx playwright install chromium
```

### Testes funcionais

```bash
npm run test:e2e
```

### Resultados registrados

| Ambiente | Aprovados | Falhas |
| --- | ---: | ---: |
| Desktop | 26 | 0 |
| Mobile | 26 | 0 |
| **Total** | **52** | **0** |

Os resultados correspondem à execução funcional completa registrada durante o desenvolvimento.

A cobertura inclui:

- Autenticação e persistência de sessão.
- Catálogo e acesso direto aos recursos.
- Gerenciamento e isolamento de carrinhos.
- Aplicação de cupons.
- Checkout e confirmação de pagamento.
- Pagamentos recusados.
- Idempotência e recuperação após timeout.
- Atualizações em tempo real.

A cobertura automatizada não representa uma validação exaustiva de todos os cenários possíveis.

### Regressão visual

```bash
npm run test:visual
```

Para atualizar as referências visuais após alterações intencionais:

```bash
npm run test:visual:update
```

As referências visuais contemplam as páginas de início, detalhes, carrinho e checkout nos perfis desktop e mobile.

### Executar toda a suíte

```bash
npm test
```

### Relatório HTML

```bash
npm run test:report
```

## Qualidade de código

```bash
npm run typecheck
npm run lint
```

## Auditoria Lighthouse

As auditorias foram realizadas utilizando o build otimizado da aplicação, com o ambiente de mocking ativo.

### Resultados registrados — medianas

| Página | Perfil | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Home | Desktop | 98 | 100 | 96 | 83 |
| Detalhes | Desktop | 99 | 100 | 96 | 83 |
| Home | Mobile | 74 | 94 | 96 | 83 |
| Detalhes | Mobile | 75 | 100 | 96 | 83 |

Foram realizadas 12 auditorias, com 24 relatórios HTML e JSON versionados no repositório.

Os resultados representam as medições registradas durante o desenvolvimento. Alterações posteriores de interface e otimização de imagens podem modificar essas pontuações.

### Reproduzindo as auditorias

Inicie o preview do build otimizado:

```bash
npm run build
npm run preview
```

Em outro terminal, no Windows:

```bash
npm run audit
```

A configuração contempla três medições para cada combinação:

- Home desktop.
- Home mobile.
- Detalhes do NFT desktop.
- Detalhes do NFT mobile.

Os relatórios são armazenados em `reports/lighthouse`.

[Consultar metodologia, métricas, análise e oportunidades de melhoria](./reports/lighthouse/SUMMARY.md).

## Arquitetura e decisões técnicas

As decisões técnicas foram documentadas separadamente para facilitar a compreensão e manutenção do projeto.

A documentação contempla:

- Organização da aplicação.
- Contratos REST e eventos.
- Gerenciamento de sessão.
- Estratégias de cache.
- Persistência e sincronização do carrinho.
- Atualizações otimistas.
- Idempotência.
- Reconciliação entre REST e Socket.IO.
- Decisões de UX.
- Limitações e oportunidades de evolução.

[Consultar documentação de arquitetura](./ARCHITECTURE.md).

## Deploy

A aplicação está disponibilizada publicamente através da Vercel, incluindo o ambiente de mocking necessário para a execução dos fluxos.

**URL:** https://kurio-marketplace-iota-neon.vercel.app/

## Natureza da aplicação

Este projeto foi desenvolvido exclusivamente como demonstração técnica para o processo seletivo da Jungle Gaming.

A aplicação não realiza transações financeiras reais, não se conecta a carteiras externas e não solicita credenciais reais.

---

<div align="center">

**KURIO — NFT Marketplace**

Desafio técnico de Front-end Júnior — **Jungle Gaming**

Desenvolvido por [Isaque Nogueira](https://github.com/IsaqueSSNogueira).

React · TypeScript · Front-end Development
 
</div>