# Arquitetura — KURIO Marketplace

## 1. Visão geral

O KURIO é uma aplicação frontend que simula a experiência de um marketplace de NFTs, utilizando uma arquitetura orientada a componentes, serviços, hooks e contratos tipados.

A aplicação foi desenvolvida para funcionar de maneira independente de servidores externos, utilizando o MSW para simular APIs REST e conexões Socket.IO.

A proposta é reproduzir comportamentos de uma aplicação real, mesmo em um ambiente inteiramente simulado.

## 2. Organização e responsabilidades

A arquitetura separa as responsabilidades da aplicação em:

- `components`: componentes visuais e interfaces reutilizáveis.
- `pages`: composição das telas e coordenação dos fluxos.
- `hooks`: integração entre componentes, consultas, mutations e regras de interação.
- `services`: comunicação HTTP, configuração de cache, sessão e conexão Socket.IO.
- `types`: contratos e estruturas de dados TypeScript.
- `mocks`: simulação da API, persistência, fixtures, eventos e cenários.
- `tests`: testes funcionais e regressão visual.

## 3. Comunicação e fluxo de dados

A comunicação segue a estrutura:

```text
Interface React
      |
      v
Hooks / TanStack Query
      |
      v
Serviços / Axios
      |
      v
API REST interceptada pelo MSW
      |
      v
Handlers / Regras de negócio
      |
      v
Persistência simulada
```

Os componentes não acessam diretamente a persistência utilizada pelo backend simulado.

As operações de negócio são executadas por meio dos contratos da API.

## 4. Inicialização da aplicação

O arquivo `main.tsx` inicializa o Service Worker do MSW antes de importar e renderizar a aplicação.

Após a inicialização dos mocks, a aplicação é renderizada dentro do QueryClientProvider.

Essa decisão evita que as primeiras requisições sejam executadas antes de o ambiente de simulação estar disponível.

O mesmo mecanismo é utilizado no desenvolvimento e no build de produção.

## 5. Roteamento

O TanStack Router organiza a navegação entre as diferentes áreas:

| Rota | Responsabilidade |
| --- | --- |
| `/` | Início e catálogo |
| `/nft/$nftId` | Detalhes do NFT |
| `/cart` | Carrinho |
| `/checkout` | Pagamento |
| `/confirmation/$orderId` | Confirmação |
| `/profile` | Perfil do colecionador |
| `/wallets` | Gerenciamento de carteiras |
| `/favorites` | NFTs favoritos |

O catálogo utiliza parâmetros da URL para representar filtros, busca, ordenação e paginação, permitindo recuperar o contexto de navegação.

## 6. Integração REST

O Axios centraliza a comunicação HTTP com a API simulada.

Os handlers MSW são separados por domínio:

| Handler | Responsabilidade |
| --- | --- |
| `auth.handlers` | Cadastro, autenticação e sessão |
| `nft.handlers` | Catálogo e detalhes dos NFTs |
| `cart.handlers` | Itens, quantidades, cupons e cotação |
| `profile.handlers` | Dados do colecionador e senha |
| `wallet.handlers` | Cadastro e gerenciamento de carteiras |
| `order.handlers` | Pedidos, pagamentos e recuperação |
| `favorite.handlers` | Gerenciamento de favoritos |
| `realtime.handlers` | Controle de alterações em tempo real |
| `scenario.handlers` | Configuração dos cenários simulados |

### Endpoints de controle e sessão

| Método | Endpoint | Responsabilidade |
| --- | --- | --- |
| GET | `/api/health` | Verificação da API |
| GET | `/api/auth/session` | Consulta da sessão |
| GET | `/api/mock/scenario` | Consulta do cenário |
| POST | `/api/mock/scenario` | Configuração do cenário |
| POST | `/api/mock/reset` | Restauração do ambiente |
| POST | `/api/mock/session/expire` | Expiração simulada da sessão |
| POST | `/api/mock/nft/update` | Alteração simulada de NFT |

Os demais contratos são definidos nos handlers, serviços e tipos correspondentes a cada domínio.

Os endpoints administrativos existem exclusivamente para demonstração e testes.

### Tratamento de erros

A API simulada utiliza respostas HTTP para representar sucessos, conflitos, falhas de validação, autenticação e indisponibilidade.

Os estados de carregamento, erro e sucesso são tratados pelos hooks e apresentados na interface.

## 7. Gerenciamento de estado e cache

O TanStack Query é utilizado como responsável pelo estado remoto.

O estado local do React é reservado principalmente para interações, formulários, seleção de opções e controle de componentes.

A estratégia de cache contempla:

- Chaves de consulta relacionadas ao recurso e seus parâmetros.
- Identificação da sessão nas consultas privadas.
- Invalidação após mutations.
- Revalidação após eventos Socket.IO.
- Limpeza de dados privados durante mudanças de autenticação.
- Continuidade visual durante consultas paginadas.

O REST representa a fonte de verdade dos dados.

Eventos em tempo real sinalizam alterações e provocam a sincronização das consultas relevantes.

## 8. Autenticação e sessão

A autenticação é realizada por meio da API simulada.

O token de sessão permite recuperar a identidade do usuário após o recarregamento da página.

As operações privadas são associadas à identidade autenticada.

Senhas são processadas utilizando bcryptjs no ambiente simulado.

Durante logout ou troca de usuário, os dados privados em cache e as conexões associadas à sessão anterior são descartados ou reinicializados.

### Limitação de segurança

Como toda a aplicação é executada no navegador, a persistência simulada não constitui uma fronteira real de segurança.

A implementação demonstra isolamento lógico entre contas, mas não substitui um backend de produção com autenticação, autorização e armazenamento seguros.

## 9. Carrinho e precisão monetária

O carrinho pode existir tanto para visitantes quanto para usuários autenticados.

Ao realizar login, os itens do visitante são incorporados ao contexto do usuário seguindo as regras da simulação.

As operações de alteração de quantidade respeitam a disponibilidade das edições.

Valores monetários são representados por strings decimais, utilizando Decimal.js para evitar imprecisões decorrentes de cálculos com ponto flutuante.

Subtotal, desconto, taxa de rede e total são determinados pela API simulada.

A cotação retornada pela API é utilizada como referência para o checkout.

## 10. Checkout e idempotência

O processo de compra contempla:

1. Validação dos dados do colecionador.
2. Seleção de carteira compatível com a rede.
3. Consulta e revisão da cotação.
4. Envio do pedido com chave de idempotência.
5. Acompanhamento do estado do pagamento.
6. Confirmação após resposta efetiva da simulação.

Os pedidos podem assumir estados pendente, confirmado e recusado.

A chave de idempotência é preservada para permitir a recuperação de tentativas interrompidas e evitar a criação de pedidos duplicados.

Em caso de timeout, o fluxo permite recuperar o pedido existente ou reenviar a tentativa utilizando a mesma chave.

Quando os valores ou a disponibilidade são alterados, a cotação precisa ser revisada novamente.

O recibo utiliza o snapshot do pedido confirmado, preservando os valores da transação independentemente de alterações futuras no catálogo.

## 11. Comunicação em tempo real

A comunicação utiliza Socket.IO, com interceptação das conexões WebSocket pelo MSW e adaptação por meio de `@mswjs/socket.io-binding`.

Os eventos percorrem o cliente Socket.IO. A interface não simula diretamente as alterações de estado.

### Contratos de eventos

| Evento | Direção | Finalidade |
| --- | --- | --- |
| `session.subscribe` | Cliente para servidor simulado | Associar a conexão à sessão |
| `nft.updated` | Servidor simulado para cliente | Informar alteração de NFT |
| `order.updated` | Servidor simulado para cliente | Informar alteração de pedido |

Os eventos de NFT incluem a identificação do recurso e sua versão.

Os eventos de pedido incluem a identificação do pedido, do usuário e sua versão.

Os contratos tipados estão definidos em `src/types/realtime.types.ts`.

### Reconciliação REST e Socket.IO

```text
Alteração no ambiente simulado
             |
             v
       Evento Socket.IO
             |
             v
    Validação de identidade
          e versão
             |
             v
    Invalidação das queries
             |
             v
       Nova consulta REST
             |
             v
      Interface atualizada
```

O hook `useRealtime` mantém um registro das versões recebidas por recurso durante o ciclo da conexão.

Eventos duplicados ou com versões anteriores à última recebida são ignorados.

Eventos privados de pedidos são validados considerando a identidade e o token da sessão atual.

### Reconexão

Ao estabelecer uma conexão, o cliente:

- Inscreve novamente a sessão.
- Invalida consultas de NFTs.
- Invalida consultas do carrinho.
- Invalida consultas de pedidos da sessão autenticada.

Essa estratégia recupera informações que possam ter sido alteradas durante uma desconexão.

Listeners e conexões são removidos durante a limpeza do efeito.

## 12. Mocking e cenários

O MSW simula os contratos REST, as respostas HTTP e as conexões em tempo real.

O ambiente permite controlar:

- Latência.
- Falhas de requisição.
- Resultado do pagamento.
- Timeout após criação do pedido.
- Expiração da sessão.
- Alterações nos dados dos NFTs.
- Restauração do estado inicial.

Os endpoints administrativos não são afetados pela interceptação global de latência e falhas.

A falha genérica de próxima requisição pode ser consumida por uma consulta concorrente. Portanto, cenários específicos exigem controle da ordem das requisições.

## 13. Responsividade e experiência do usuário

A interface foi construída utilizando o Figma como referência visual.

Foram priorizados os fluxos funcionais, a consistência da identidade visual e a adaptação das interações para dispositivos móveis.

Entre as decisões adotadas:

- Navegação inferior na página inicial mobile.
- Busca e filtros adaptados para telas menores.
- Formulários de autenticação adaptados para apresentação em tela cheia.
- Organização responsiva dos detalhes, carrinho e checkout.
- Preservação de informações essenciais para revisão da compra.
- Feedback para carregamento, falhas e operações assíncronas.

### Desvios e adaptações

Algumas composições apresentam diferenças de espaçamento, proporção e posicionamento em relação aos frames originais.

O checkout mantém os campos necessários para validação dos dados do colecionador e seleção de carteira, mesmo quando determinados elementos não estão representados integralmente no frame mobile.

Imagens ilustrativas foram utilizadas como substituição e complementação dos assets de NFTs.

Ações sociais de autenticação e recursos editoriais fora do escopo não representam integrações reais.

## 14. Testes e qualidade

O Playwright é utilizado para testes E2E e regressão visual.

Os testes funcionais são executados em Chromium, utilizando configurações desktop e mobile.

A última execução funcional após a adaptação responsiva apresentou:

- 26 cenários aprovados em desktop.
- 26 cenários aprovados em mobile.
- 52 execuções aprovadas.
- Nenhuma falha.

A regressão visual contempla início, detalhe, carrinho e pagamento.

O Lighthouse é utilizado para avaliar performance, acessibilidade, boas práticas e SEO.

## 15. Limitações conhecidas

- Não existe comunicação com blockchain ou serviços financeiros reais.
- A persistência é local ao ambiente do navegador.
- A segurança do backend é demonstrativa, não adequada para produção.
- As galerias utilizam imagens simuladas, podendo repetir o mesmo asset.
- Existem diferenças visuais em relação ao Figma.
- A cobertura E2E ainda não contempla integralmente todos os cenários de perfil, carteiras, favoritos, filtros combinados, acessibilidade e reconexão previstos no enunciado.
- A restauração de foco dos diálogos após a adaptação mobile ainda exige validação específica.
- A simulação de falha genérica pode sofrer interferência de requisições concorrentes.

## 16. Considerações finais

A arquitetura foi estruturada para separar a apresentação visual da comunicação, das regras de negócio e do estado remoto.

Essa separação facilita manutenção, evolução dos recursos, testes e uma futura substituição do ambiente simulado por serviços reais.