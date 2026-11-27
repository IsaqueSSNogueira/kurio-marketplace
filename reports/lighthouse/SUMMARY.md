# Lighthouse — Relatório de auditoria

## Metodologia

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

Os resultados apresentados correspondem à mediana das três medições de cada combinação.

## Resultados

| Página | Perfil | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Home | Desktop | 98 | 100 | 96 | 83 |
| Detalhes | Desktop | 99 | 100 | 96 | 83 |
| Home | Mobile | 74 | 94 | 96 | 83 |
| Detalhes | Mobile | 75 | 100 | 96 | 83 |

## Metas estabelecidas

| Categoria | Meta |
| --- | ---: |
| Performance | >= 90 |
| Accessibility | >= 95 |
| Best Practices | >= 95 |
| SEO | >= 90 |

## Métricas de performance

| Página | Perfil | LCP (ms) | CLS | TBT (ms) |
| --- | --- | ---: | ---: | ---: |
| Home | Desktop | 834.48 | 0.0006 | 104 |
| Detalhes | Desktop | 801.53 | 0.0003 | 68 |
| Home | Mobile | 3631.81 | 0.0000 | 663 |
| Detalhes | Mobile | 3559.70 | 0.0860 | 584 |

- LCP: Largest Contentful Paint.
- CLS: Cumulative Layout Shift.
- TBT: Total Blocking Time.

## Análise dos resultados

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

Como oportunidades de evolução, destacam-se o carregamento sob demanda de módulos, a revisão do bundle inicial e a otimização da descoberta dos recursos visuais prioritários.

### Acessibilidade

As páginas desktop e a página de detalhes mobile alcançaram pontuação 100.

A página inicial mobile apresentou pontuação 94, ficando um ponto abaixo da meta.

As auditorias identificaram oportunidades relacionadas a:

- Hierarquia dos elementos de título.
- Dimensão e espaçamento das áreas interativas.

Esses pontos representam oportunidades de refinamento da interface mobile.

A pontuação automatizada não substitui a validação manual de acessibilidade.

### Boas práticas

Todas as combinações alcançaram pontuação 96, superando a meta estabelecida.

Foram identificadas ocorrências relacionadas a mensagens de erro no console do navegador, que permanecem como pontos de investigação.

### SEO

Todas as combinações apresentaram pontuação 83, abaixo da meta estabelecida.

As auditorias identificaram problemas relacionados à descrição da página e ao arquivo robots.txt.

Como melhoria futura, recomenda-se revisar os metadados das páginas e configurar adequadamente as diretivas de indexação.

## Decisões e limitações

Dentro do prazo disponível, foram priorizados os fluxos funcionais, a integração entre REST e Socket.IO, a integridade das operações simuladas, a responsividade e a estabilidade dos testes automatizados.

As auditorias foram executadas com a aplicação e suas funcionalidades, sem remover recursos exclusivamente para melhorar as pontuações.

Os resultados representam as condições locais de execução e podem variar conforme hardware, navegador e condições de rede.

## Relatórios completos

Este diretório contém os 24 arquivos gerados pelo Lighthouse:

- 12 relatórios HTML.
- 12 relatórios JSON.

Cada página e perfil possui três execuções independentes.

Os arquivos JSON permitem consultar os resultados detalhados, configurações, métricas e diagnósticos de cada auditoria.