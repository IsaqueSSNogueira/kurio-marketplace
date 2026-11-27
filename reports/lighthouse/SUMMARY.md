# Lighthouse — Relatório de auditoria

## 1. Metodologia

As auditorias foram realizadas utilizando o build otimizado da aplicação, servido pelo Vite Preview, com o ambiente de mocking ativo.

Foram realizadas três medições para cada combinação de página e perfil, totalizando 12 auditorias.

### Ambiente

- Sistema operacional: Windows.
- Lighthouse: 13.6.0.
- Navegador: Google Chrome em modo headless.
- Servidor: Vite Preview.
- URL: http://localhost:4173.
- Perfis: desktop e mobile.
- Configuração: `lighthouse.ps1`, disponível na raiz do projeto.
- APIs e comunicação em tempo real simuladas pelo MSW.

### Páginas avaliadas

| Página | Rota |
| --- | --- |
| Início | `/` |
| Detalhes do NFT | `/nft/nft-001` |

Os resultados apresentados correspondem à mediana das três medições de cada combinação.

## 2. Resultados de referência

Os resultados desta seção correspondem à rodada de auditorias realizada antes da expansão final do catálogo, da compressão complementar dos assets e dos últimos refinamentos da interface mobile.

As métricas são preservadas como referência de desempenho até a conclusão de uma nova rodada de auditorias.

| Página | Perfil | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Home | Desktop | 98 | 100 | 96 | 83 |
| Detalhes | Desktop | 99 | 100 | 96 | 83 |
| Home | Mobile | 74 | 94 | 96 | 83 |
| Detalhes | Mobile | 75 | 100 | 96 | 83 |

## 3. Metas estabelecidas

| Categoria | Meta |
| --- | ---: |
| Performance | >= 90 |
| Accessibility | >= 95 |
| Best Practices | >= 95 |
| SEO | >= 90 |

### Atendimento às metas na auditoria de referência

| Categoria | Combinações aprovadas |
| --- | ---: |
| Performance | 2 de 4 |
| Accessibility | 3 de 4 |
| Best Practices | 4 de 4 |
| SEO | 0 de 4 |
| Total | 9 de 16 |

A auditoria de referência atingiu nove das dezesseis metas individuais, considerando as quatro categorias avaliadas nas quatro combinações de página e perfil.

## 4. Métricas de performance

| Página | Perfil | LCP (ms) | CLS | TBT (ms) |
| --- | --- | ---: | ---: | ---: |
| Home | Desktop | 834.48 | 0.0006 | 104 |
| Detalhes | Desktop | 801.53 | 0.0003 | 68 |
| Home | Mobile | 3631.81 | 0.0000 | 663 |
| Detalhes | Mobile | 3559.70 | 0.0860 | 584 |

### Definição das métricas

- LCP (Largest Contentful Paint): tempo necessário para apresentar o maior elemento de conteúdo visível.
- CLS (Cumulative Layout Shift): medida de instabilidade visual causada por deslocamentos inesperados.
- TBT (Total Blocking Time): tempo acumulado de bloqueio da thread principal durante o carregamento.

## 5. Análise dos resultados

### Performance

As auditorias desktop atingiram as metas estabelecidas, com pontuações de 98 e 99.

No perfil mobile, as pontuações ficaram abaixo da meta, principalmente em conjunto com o aumento do LCP e do TBT.

As auditorias identificaram oportunidades relacionadas a:

- Redução de JavaScript não utilizado.
- Tempo de inicialização da aplicação.
- Descoberta antecipada do recurso responsável pelo LCP.
- Cadeia de dependências de rede.
- Recursos que bloqueiam a renderização.
- Trabalho realizado na thread principal.

A inicialização do ambiente de mocking antes da renderização é uma possível contribuição para o custo inicial da aplicação, mas seu impacto individual não foi medido.

Essa inicialização foi preservada por ser necessária ao funcionamento independente da aplicação e à interceptação das primeiras requisições.

Como oportunidades de evolução, destacam-se o carregamento sob demanda de módulos, a revisão do bundle inicial e a otimização da descoberta dos recursos visuais prioritários.

### Acessibilidade

As páginas desktop e a página de detalhes mobile alcançaram pontuação 100.

A página inicial mobile apresentou pontuação 94, ficando um ponto abaixo da meta.

As auditorias identificaram oportunidades relacionadas a:

- Hierarquia dos elementos de título.
- Dimensão e espaçamento das áreas interativas.

Esses pontos representam oportunidades de refinamento da interface mobile.

Após a auditoria de referência, foram realizados ajustes na navegação, nas categorias do catálogo e na organização das ações da conta.

Essas alterações procuram melhorar a utilização em telas menores, mas seu impacto sobre a pontuação de acessibilidade ainda depende de nova avaliação.

A pontuação automatizada não substitui a validação manual de acessibilidade.

### Boas práticas

Todas as combinações alcançaram pontuação 96, superando a meta estabelecida.

Foram identificadas ocorrências relacionadas a mensagens de erro no console do navegador, que permanecem como pontos de investigação.

A origem específica dessas ocorrências deve ser analisada a partir dos relatórios detalhados e das condições de execução.

### SEO

Todas as combinações apresentaram pontuação 83, abaixo da meta estabelecida.

As auditorias identificaram problemas relacionados à descrição da página e ao arquivo robots.txt.

Como melhoria futura, recomenda-se revisar os metadados das páginas e configurar adequadamente as diretivas de indexação.

Embora a aplicação seja uma demonstração frontend com APIs simuladas, os critérios de SEO continuam relevantes para a avaliação técnica estabelecida.

## 6. Otimizações realizadas após a auditoria de referência

### Expansão e organização do catálogo

O catálogo foi expandido para 39 NFTs com imagens principais individuais.

Os assets são distribuídos localmente junto à aplicação e associados às fixtures utilizando `import.meta.glob`.

Essa abordagem facilita a manutenção dos recursos e evita dependências externas para o carregamento das imagens.

A ampliação do catálogo aumenta a variedade visual disponível, mas também exige atenção ao tamanho dos recursos distribuídos.

### Compressão complementar das imagens

Durante a análise de um build posterior à auditoria de referência, foram identificadas cinco imagens com tamanho significativamente superior ao restante do catálogo.

| Asset | Tamanho antes da compressão complementar |
| --- | ---: |
| `nft-5.png` | 2.252,03 kB |
| `nft-6.png` | 2.603,00 kB |
| `nft-7.png` | 2.671,18 kB |
| `nft-8.png` | 2.502,55 kB |
| `nft-9.png` | 2.753,74 kB |
| Total | 12.782,50 kB |

Esses cinco arquivos representavam aproximadamente 12,8 MB de recursos estáticos antes da compressão complementar.

Foi realizada a compressão das imagens, mantendo seus nomes, formato e referências utilizadas pelas fixtures.

A otimização busca:

- Reduzir o volume de dados transferidos.
- Reduzir o custo de carregamento dos recursos visuais.
- Melhorar a experiência em dispositivos móveis.
- Preservar a qualidade visual necessária à apresentação dos NFTs.

O tamanho final dos arquivos deve ser confirmado pelo build posterior à compressão.

O impacto sobre LCP, TBT e a pontuação de performance deve ser confirmado por uma nova rodada de auditorias.

### Refinamentos da interface mobile

Foram realizados ajustes relacionados a:

- Organização dos controles de navegação.
- Remoção de ações redundantes de logout.
- Compactação do menu da conta.
- Identificação acessível das ações de perfil.
- Espaçamento das categorias do catálogo.
- Redução do deslocamento vertical alternado dos cards.
- Controle da imagem secundária do carrossel.

Essas mudanças foram desenvolvidas como melhorias da experiência de uso da aplicação, não como simplificações exclusivas para a execução do Lighthouse.

## 7. Decisões e limitações

Dentro do prazo disponível, foram priorizados os fluxos funcionais, a integração entre REST e Socket.IO, a integridade das operações simuladas, a responsividade e a estabilidade dos testes automatizados.

As auditorias de referência foram executadas com a aplicação e suas funcionalidades, sem remover recursos exclusivamente para melhorar as pontuações.

A aplicação mantém o ambiente de mocking ativo durante a execução do build de produção.

O desempenho observado em um ambiente inteiramente simulado não representa necessariamente o comportamento de uma aplicação integrada a um backend real.

Os resultados representam as condições locais de execução e podem variar conforme hardware, navegador e condições de rede.

As métricas anteriores aos refinamentos finais não devem ser interpretadas como comprovação do desempenho da versão posterior às otimizações.

## 8. Reprodução das auditorias

Instale as dependências:

```bash
npm ci
```

Gere o build otimizado:

```bash
npm run build
```

Inicie o servidor de preview:

```bash
npm run preview
```

Em outro terminal, execute:

```bash
npm run audit
```

O script `lighthouse.ps1` realiza três auditorias para cada combinação de página e perfil.

A execução considera:

- Página inicial em desktop.
- Página inicial em mobile.
- Detalhes do NFT em desktop.
- Detalhes do NFT em mobile.

Os resultados devem ser consolidados utilizando a mediana das três medições de cada combinação.

As auditorias devem utilizar o cenário padrão do ambiente simulado.

## 9. Relatórios completos

A rodada completa de auditorias gera 24 arquivos:

- 12 relatórios HTML.
- 12 relatórios JSON.

Cada página e perfil possui três execuções independentes.

Os arquivos HTML permitem visualizar os resultados e diagnósticos apresentados pelo Lighthouse.

Os arquivos JSON permitem consultar os resultados detalhados, configurações, métricas e diagnósticos de cada auditoria.

### Organização dos arquivos

```text
reports/lighthouse/
├── home-desktop-1.report.html
├── home-desktop-1.report.json
├── home-desktop-2.report.html
├── home-desktop-2.report.json
├── home-desktop-3.report.html
├── home-desktop-3.report.json
├── home-mobile-1.report.html
├── home-mobile-1.report.json
├── home-mobile-2.report.html
├── home-mobile-2.report.json
├── home-mobile-3.report.html
├── home-mobile-3.report.json
├── detail-desktop-1.report.html
├── detail-desktop-1.report.json
├── detail-desktop-2.report.html
├── detail-desktop-2.report.json
├── detail-desktop-3.report.html
├── detail-desktop-3.report.json
├── detail-mobile-1.report.html
├── detail-mobile-1.report.json
├── detail-mobile-2.report.html
├── detail-mobile-2.report.json
├── detail-mobile-3.report.html
├── detail-mobile-3.report.json
└── SUMMARY.md
```

## 10. Considerações finais

A auditoria de referência demonstrou resultados acima das metas de performance no desktop e resultados satisfatórios em acessibilidade e boas práticas na maior parte das combinações.

Os principais pontos de evolução identificados estão relacionados à performance mobile e aos critérios de SEO.

A compressão complementar das imagens e os refinamentos da interface representam medidas adotadas para melhorar a experiência da aplicação.

Uma nova execução das auditorias é necessária para quantificar o impacto dessas alterações e consolidar os resultados da versão final.