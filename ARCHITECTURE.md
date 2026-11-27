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
- `assets`: imagens, recursos gráficos e elementos utilizados na interface.
- `tests`: testes funcionais e regressão visual.
- `reports`: relatórios e resultados de auditorias.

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

Os componentes não acessam diretamente a persistência utilizada pelo backend simulado para executar operações de negócio.

As operações são realizadas por meio dos contratos da API.

Essa separação permite modificar as regras de negócio e a implementação dos serviços sem exigir alterações estruturais nos componentes visuais.

## 4. Inicialização da aplicação

O arquivo `main.tsx` inicializa o Service Worker do MSW antes de importar e renderizar a aplicação.

Após a inicialização dos mocks, a aplicação é renderizada dentro do QueryClientProvider.

Essa decisão evita que as primeiras requisições sejam executadas antes de o ambiente de simulação estar disponível.

O mesmo mecanismo é utilizado no desenvolvimento e no build de produção, permitindo que a aplicação publicada execute seus fluxos sem depender de um backend externo.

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

Exemplo:

```text
/?collection=all&sort=recent&page=1
```

Os parâmetros padrão são normalizados pelo roteamento, mantendo a URL como referência do estado de navegação do catálogo.

A navegação interna utiliza os recursos do TanStack Router para evitar recarregamentos completos desnecessários.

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
- Atualização otimista de favoritos, com recuperação em caso de falha.

O REST representa a fonte de verdade dos dados.

Eventos em tempo real sinalizam alterações e provocam a sincronização das consultas relevantes.

## 8. Autenticação e sessão

A autenticação é realizada por meio da API simulada.

O token de sessão permite recuperar a identidade do usuário após o recarregamento da página.

As operações privadas são associadas à identidade autenticada.

Senhas são processadas utilizando bcryptjs no ambiente simulado.

Durante logout ou troca de usuário, os dados privados em cache e as conexões associadas à sessão anterior são descartados ou reinicializados.

### Navegação e encerramento da sessão

A apresentação das ações de autenticação foi adaptada conforme o tamanho da tela.

No desktop, o cabeçalho disponibiliza acesso ao perfil e encerramento da sessão.

No mobile, o cabeçalho não apresenta uma ação independente de logout. O usuário pode acessar sua conta e encerrar a sessão pelo menu de gerenciamento do perfil.

O logout realizado pelo menu da conta redireciona o usuário à página inicial após a conclusão da operação.

Durante o encerramento da sessão, a ação apresenta estado de carregamento e tratamento de possíveis erros.

Essa decisão evita ações redundantes e reduz a quantidade de elementos interativos em telas menores.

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

Alterações relevantes de preço ou disponibilidade provocam a atualização dos dados e a necessidade de revisão da compra.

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

Após a confirmação, somente os itens e quantidades adquiridos são removidos do carrinho.

Pagamentos recusados não representam compras concluídas e preservam os itens para uma nova tentativa.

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

O hook `useRealtime` mantém um registro das versões recebidas por recurso durante o ciclo de vida de seu efeito.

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

## 13. Catálogo e gerenciamento de assets

O catálogo simulado foi expandido para 39 NFTs, cada um associado a uma imagem principal individual.

As imagens são armazenadas localmente no diretório `src/assets/nft/`.

O catálogo utiliza fixtures para representar informações como:

- Identificação do NFT.
- Nome e descrição.
- Categoria e coleção.
- Rede.
- Preço.
- Edições disponíveis.
- Quantidade em estoque.
- Data de publicação.
- Popularidade.

### Carregamento dos assets

A associação entre imagens e fixtures utiliza `import.meta.glob`, recurso disponibilizado pelo Vite.

As imagens são associadas aos registros seguindo uma sequência numérica definida.

Essa abordagem reduz a necessidade de imports individuais, facilita a manutenção do catálogo e permite que o processo de build resolva os caminhos dos assets.

Os assets são distribuídos junto à aplicação, evitando dependência de serviços externos de hospedagem de imagens.

### Otimização de imagens

Durante o refinamento da aplicação, foram identificadas imagens com tamanho significativamente superior ao restante dos assets.

As imagens mais pesadas foram submetidas a compressão, preservando seus nomes, formato e associação com os registros do catálogo.

A decisão busca reduzir o volume de dados transferidos e melhorar o carregamento em dispositivos com menor capacidade de processamento ou conexões limitadas.

O impacto dessa otimização deve ser avaliado por meio de uma nova execução das auditorias Lighthouse.

### Persistência e atualização dos assets

O build gera caminhos versionados para os recursos estáticos.

Como o ambiente simulado utiliza persistência local, dados armazenados em versões anteriores podem manter referências a caminhos antigos de imagens.

Quando necessário, o reset do ambiente simulado permite restaurar as fixtures correspondentes à versão atual da aplicação.

## 14. Responsividade e experiência do usuário

A interface foi construída utilizando o Figma como referência visual.

Foram priorizados os fluxos funcionais, a consistência da identidade visual e a adaptação das interações para dispositivos móveis.

### Navegação mobile

A página inicial utiliza uma barra de navegação inferior com cinco ações principais.

O acesso ao perfil ou à autenticação é apresentado de acordo com o estado da sessão.

A ação independente de logout foi removida da navegação inferior e do cabeçalho mobile, permanecendo disponível no menu da conta.

As funcionalidades indisponíveis do menu da conta foram ocultadas em dispositivos móveis, reduzindo a quantidade de conteúdo antes dos formulários e informações do usuário.

No desktop, essas opções permanecem representadas como recursos indisponíveis.

### Carrossel de destaques

O carrossel apresenta a imagem e as informações do NFT em destaque.

Na interface mobile, a imagem secundária representa o próximo item da sequência, funcionando como antecipação visual e controle de avanço.

A imagem secundária é derivada do índice ativo, evitando a manutenção de um estado independente para representar o próximo NFT.

O avanço manual reinicia o ciclo temporal do carrossel, permitindo que o usuário visualize o item selecionado antes de uma nova transição automática.

### Catálogo mobile

A apresentação das categorias foi adaptada para acomodar telas menores.

Os controles utilizam espaçamento e dimensões responsivas, com possibilidade de rolagem horizontal quando necessário.

A grade de NFTs preserva o deslocamento vertical alternado presente na referência visual, com redução do deslocamento de 32px para 16px no mobile.

Essa adaptação mantém a identidade visual da composição e reduz o espaço vertical necessário para apresentar os produtos.

### Demais decisões de UX

- Busca e filtros adaptados para telas menores.
- Formulários de autenticação adaptados para apresentação em tela cheia.
- Organização responsiva dos detalhes, carrinho e checkout.
- Preservação de informações essenciais para revisão da compra.
- Feedback para carregamento, falhas e operações assíncronas.
- Identificação acessível de ações representadas exclusivamente por ícones.
- Indicação de indisponibilidade de recursos fora do escopo funcional.

### Desvios e adaptações em relação ao Figma

Algumas composições apresentam diferenças de espaçamento, proporção e posicionamento em relação aos frames originais.

A versão mobile dos detalhes mantém elementos de navegação e recursos da galeria necessários à utilização da aplicação.

O carrinho utiliza uma organização responsiva que preserva a leitura dos valores, informações do produto e controles de quantidade.

O checkout mantém os campos necessários para validação dos dados do colecionador e seleção de carteira, mesmo quando determinados elementos não estão representados integralmente no frame mobile.

Imagens ilustrativas foram utilizadas como substituição e complementação dos assets de NFTs.

Ações sociais de autenticação e recursos editoriais fora do escopo não representam integrações reais.

Essas adaptações buscam equilibrar fidelidade visual, funcionalidade e usabilidade.

## 15. Testes e qualidade

O Playwright é utilizado para testes E2E e regressão visual.

Os testes funcionais são executados em Chromium, utilizando configurações desktop e mobile.

### Cobertura funcional

A suíte contempla cenários relacionados a:

- Cadastro e autenticação.
- Persistência e encerramento da sessão.
- Catálogo e acesso direto aos detalhes.
- Tratamento de NFTs inexistentes.
- Adição e remoção de itens do carrinho.
- Alteração de quantidades.
- Aplicação e remoção de cupons.
- Persistência do carrinho.
- Incorporação do carrinho do visitante após autenticação.
- Isolamento de dados entre usuários.
- Validação dos dados de pagamento.
- Confirmação e recusa de pedidos.
- Idempotência.
- Recuperação após timeout.
- Atualizações de preço e disponibilidade em tempo real.

### Resultado funcional de referência

Uma execução completa anterior aos refinamentos finais apresentou:

| Ambiente | Execuções aprovadas |
| --- | ---: |
| Desktop | 26 |
| Mobile | 26 |
| Total | 52 |

A execução foi concluída sem falhas.

Após essa execução, foram realizados refinamentos na interface, no catálogo, nos assets e na navegação de autenticação.

Os testes devem ser executados novamente para confirmar a estabilidade da versão final.

### Seletores e navegação

Os testes utilizam seletores semânticos, incluindo papéis acessíveis, nomes de controles e regiões da interface.

A localização do logout é associada ao menu da conta, permitindo reutilizar o mesmo fluxo nos perfis desktop e mobile.

As validações de navegação consideram o pathname da URL quando os parâmetros de pesquisa não representam uma condição relevante para o cenário.

Essa abordagem evita que parâmetros padrão do catálogo provoquem falhas indevidas em testes de autenticação.

### Regressão visual

A regressão visual contempla:

- Página inicial.
- Detalhes do NFT.
- Carrinho.
- Pagamento.

As páginas são avaliadas nos perfis desktop e mobile, totalizando oito combinações de referência.

Os snapshots devem corresponder à versão visual entregue.

Alterações intencionais na interface exigem revisão e atualização das imagens de referência antes de uma nova comparação visual.

### Auditoria Lighthouse

O Lighthouse é utilizado para avaliar performance, acessibilidade, boas práticas e SEO.

A metodologia, os resultados e as limitações da auditoria estão documentados em:

[`reports/lighthouse/SUMMARY.md`](reports/lighthouse/SUMMARY.md)

## 16. Decisões de desenvolvimento

Considerando o prazo disponível, o desenvolvimento foi organizado em etapas:

1. Análise do enunciado e identificação dos requisitos.
2. Mapeamento das telas e dos fluxos principais.
3. Definição da estrutura inicial de componentes e navegação.
4. Implementação dos contratos e do ambiente de mocking.
5. Desenvolvimento dos fluxos funcionais.
6. Integração das atualizações em tempo real.
7. Refinamento visual e responsividade.
8. Testes automatizados e auditorias.
9. Documentação e preparação da publicação.

A estratégia priorizou a construção de uma base funcional antes do refinamento final da interface.

As decisões arquiteturais buscaram reduzir o acoplamento entre componentes, serviços, regras de negócio e persistência simulada.

A expansão do catálogo e a otimização dos assets foram realizadas durante a etapa de refinamento, sem exigir alterações estruturais nos fluxos de compra.

## 17. Limitações conhecidas

- Não existe comunicação com blockchain ou serviços financeiros reais.
- A persistência é local ao ambiente do navegador.
- A segurança do backend é demonstrativa, não adequada para produção.
- Cada NFT possui uma imagem principal individual, mas as imagens internas de uma mesma galeria podem reutilizar o asset principal.
- Existem diferenças visuais em relação ao Figma.
- Recursos sociais, editoriais e outras funcionalidades fora do escopo não possuem integração real.
- A cobertura E2E ainda não contempla integralmente todos os cenários de perfil, carteiras, favoritos, filtros combinados, acessibilidade e reconexão previstos no enunciado.
- A restauração de foco dos diálogos após a adaptação mobile ainda exige validação específica.
- A simulação de falha genérica pode sofrer interferência de requisições concorrentes.
- Dados persistidos em versões anteriores podem exigir o reset do ambiente simulado para recuperar as referências atualizadas dos assets.
- Os resultados das auditorias dependem das condições de execução e devem corresponder à versão efetivamente avaliada.

## 18. Considerações finais

A arquitetura foi estruturada para separar a apresentação visual da comunicação, das regras de negócio e do estado remoto.

Essa separação facilita manutenção, evolução dos recursos, testes e uma futura substituição do ambiente simulado por serviços reais.

O projeto busca demonstrar a integração entre os principais fluxos de um marketplace, incluindo autenticação, catálogo, carrinho, pagamento, gerenciamento de conta e comunicação em tempo real.

As decisões e limitações registradas neste documento representam os compromissos adotados durante o desenvolvimento, considerando o escopo técnico e o prazo disponível.