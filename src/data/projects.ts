import type { Project } from '../types/project'
import monvi from '../assets/monviFlowImage.png'
import clear from '../assets/clear-access.png'
import releaseboard from '../assets/releaseboard.png'

export const projects: Project[] = [
  {
    name: 'MonviFlow',
    repository: 'monvi-flow',
    image: {
      src: monvi,
      alt: 'Painel financeiro com fluxo de caixa mensal, despesas por categoria e limites de orçamento.',
      width: 1156,
      height: 924,
    },
    description:
      'Para acompanhar gastos em várias contas, criei um painel que reúne saldos, lançamentos e orçamentos por categoria.',
    decision:
      'Mantive os filtros de conta e período na URL. Assim, quem salva o link pode retomar a mesma consulta.',
    stack: 'Java · Spring Boot · React · PostgreSQL',
  },
  {
    name: 'ClearAccess',
    repository: 'clear-access',
    image: {
      src: clear,
      alt: 'Tela inicial do ClearAccess com campo de endereço e explicação dos dados do relatório.',
      width: 768,
      height: 514,
    },
    description:
      'Criei uma ferramenta que analisa páginas públicas e indica quais elementos têm problemas de acessibilidade, com detalhes sobre o impacto de cada ocorrência.',
    decision:
      'Separei a análise em um processo Node.js que executa o axe-core no Chromium. A API salva os relatórios para comparar o que surgiu ou foi resolvido entre duas análises.',
    stack: 'Java · Spring Boot · React · Node.js · PostgreSQL · axe-core',
  },
  {
    name: 'ReleaseBoard',
    repository: 'ReleaseBoard',
    status: 'Em desenvolvimento',
    image: {
      src: releaseboard,
      alt: 'Painel de demonstração do ReleaseBoard com quatro repositórios, nove PRs aprovados, três com pendências e uma lista de avaliações recentes.',
      width: 1440,
      height: 960,
    },
    description:
      'Criei o ReleaseBoard para responder a uma pergunta durante a revisão de código: quais testes ainda faltam neste pull request?',
    decision:
      'Usei os arquivos alterados e as regras de cada repositório para definir quais verificações cobrar. O relatório mostra quais já têm evidência e quais ainda precisam de registro.',
    stack: 'Java · Spring Boot · React · PostgreSQL',
  },
]
