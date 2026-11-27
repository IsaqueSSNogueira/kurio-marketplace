# KURIO — NFT Marketplace

Marketplace de NFTs desenvolvido como solução para um desafio técnico de desenvolvimento frontend.

A aplicação simula uma plataforma de descoberta, gerenciamento e aquisição de colecionáveis digitais, incluindo autenticação, carrinho, carteiras, pagamentos e atualizações em tempo real.

Todas as operações financeiras e integrações com blockchain são simuladas.

## Tecnologias

- React
- TypeScript
- Vite
- TanStack Router
- TanStack Query
- Axios
- Tailwind CSS
- shadcn/ui
- MSW
- Socket.IO
- Playwright
- Lighthouse

## Funcionalidades

- Catálogo com busca, filtros, ordenação e paginação.
- Visualização dos detalhes e edições dos NFTs.
- Favoritos associados à conta do colecionador.
- Carrinho com persistência e aplicação de cupons.
- Cadastro, autenticação e gerenciamento de sessão.
- Gerenciamento de perfil e carteiras.
- Checkout com validação de disponibilidade e cotação.
- Pagamentos simulados e recuperação de pedidos.
- Prevenção de pedidos duplicados por idempotência.
- Atualizações de preço e disponibilidade em tempo real.
- Interfaces adaptadas para desktop e mobile.

### Variáveis de ambiente

A inicialização do MSW ocorre automaticamente, tanto no
desenvolvimento quanto no build de produção.

Não são necessárias credenciais de serviços externos ou
chaves privadas para executar a simulação.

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

A aplicação utiliza APIs simuladas pelo MSW, dispensando a instalação de um servidor backend ou banco de dados externo.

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

## Cupons

- `KURIO10`: desconto de 10%.
- `EXPIRED10`: cupom expirado, utilizado para testar falhas.

## Cenários simulados

O ambiente de mocking permite simular latência, falhas de requisição, expiração de sessão, recusa de pagamento e timeout durante a criação de pedidos.

As operações abaixo devem ser executadas no console do navegador, com a aplicação aberta.

### Consultar cenário

```javascript
await fetch("/api/mock/scenario")
  .then(response => response.json());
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

## Testes automatizados

Instale o navegador utilizado pelo Playwright:

```bash
npx playwright install chromium
```

### Testes funcionais

```bash
npm run test:e2e
```

Resultado da última execução funcional:

| Ambiente | Aprovados | Falhas |
| --- | --- | --- |
| Desktop | 26 | 0 |
| Mobile | 26 | 0 |
| Total | 52 | 0 |

Os testes contemplam autenticação, persistência, isolamento de carrinhos, catálogo, checkout, pagamentos, idempotência e atualizações em tempo real.

### Regressão visual

```bash
npm run test:visual
```

Para atualizar as referências visuais após alterações intencionais:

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

## Qualidade de código

```bash
npm run typecheck
npm run lint
```

## Auditoria Lighthouse

Inicie o preview do build otimizado:

```bash
npm run build
npm run preview
```

Em outro terminal, no Windows:

```bash
npm run audit
```

A configuração contempla três medições para cada combinação de página e perfil:

- Home desktop.
- Home mobile.
- Detalhes do NFT desktop.
- Detalhes do NFT mobile.

Os relatórios são armazenados em `reports/lighthouse`.

### Resultados — medianas

| Página | Perfil | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Home | Desktop | 98 | 100 | 96 | 83 |
| Detalhes | Desktop | 99 | 100 | 96 | 83 |
| Home | Mobile | 74 | 94 | 96 | 83 |
| Detalhes | Mobile | 75 | 100 | 96 | 83 |

Foram realizadas 12 auditorias, com relatórios
HTML e JSON versionados no repositório.

[Consultar análise completa e métricas](./reports/lighthouse/SUMMARY.md).

## Arquitetura

As decisões técnicas, estratégias de cache, contratos, gerenciamento de sessão, comunicação em tempo real e limitações estão documentadas em [ARCHITECTURE.md](./ARCHITECTURE.md).

## Natureza da aplicação

Este projeto é uma demonstração técnica. Não realiza transações financeiras reais, não se conecta a carteiras externas e não solicita credenciais reais.