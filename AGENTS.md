# AGENTS.md — DLH Carpentry

## Objetivo do projeto

Este repositório é um protótipo de site para a DLH Carpentry, uma empresa de carpintaria australiana. O objetivo é demonstrar uma presença digital profissional, apresentar trabalhos e serviços e facilitar pedidos de orçamento no futuro. Ainda não é o site oficial da empresa.

- Comunique-se com Hudson em português do Brasil.
- Todo o conteúdo voltado aos clientes deve estar em inglês australiano (en-AU).
- Não trate o protótipo como um lançamento comercial autorizado.

## Stack e arquitetura

- Se o projeto ainda não estiver inicializado, prefira Next.js (App Router), TypeScript, Tailwind CSS e npm, quando solicitada a implementação.
- Se já houver uma estrutura funcional, respeite-a e verifique as dependências antes de alterá-la.
- Use componentes reutilizáveis, nomes claros e uma arquitetura simples. Evite dependências e abstrações desnecessárias.
- Mantenha o lockfile versionado e configure o .gitignore para dependências, arquivos de build e variáveis de ambiente locais.
- Documente no README os comandos de instalação, desenvolvimento e validação quando a aplicação estiver disponível.

## Design e experiência

- Desenvolva mobile-first, com atenção especial à navegação e ao desempenho em iPhones.
- Crie uma identidade visual original, profissional e adequada ao setor de carpintaria na Austrália.
- Priorize fotos de qualidade, boa tipografia, contraste, navegação acessível e chamadas para ação claras.
- Considere páginas ou seções de apresentação, serviços, portfólio e contato/pedido de orçamento, de acordo com o escopo solicitado.
- Otimize imagens, carregamento e SEO básico; respeite preferências de movimento reduzido.
- Não copie interfaces, marcas ou conteúdo de outros sites.

- Use `public/brand/dlh-carpentry-logo.png` como logo e referência visual do protótipo. Preserve o PNG original em resolução integral; crie versões derivadas otimizadas para o site quando necessário. A identidade proposta ainda depende de aprovação da empresa.

## Conteúdo e privacidade

- Não invente serviços, obras concluídas, avaliações, certificações, licenças, seguros, preços ou dados de contato.
- Use somente imagens autorizadas; identifique claramente conteúdo provisório e nunca apresente imagens ilustrativas como obras reais da empresa.
- Solicite confirmação de informações comerciais antes de tratá-las como definitivas.
- Não inclua chaves de API, senhas, dados pessoais de clientes ou informações confidenciais no Git. Este repositório é público.
- Não envie mensagens, receba pagamentos, colete dados reais de clientes ou publique o site como oficial sem autorização explícita.

## Fluxo de trabalho do agente

1. Leia este arquivo, o README e as instruções mais específicas dos diretórios relevantes antes de trabalhar.
2. Inspecione a estrutura do projeto, o git status e o código existente.
3. Faça alterações pequenas e focadas no pedido atual. Preserve alterações do usuário e não descarte trabalho existente.
4. Valide com os scripts disponíveis no package.json: lint, verificação de tipos, testes e build, conforme aplicável.
5. Se houver ferramentas de navegador disponíveis, teste visualmente o site em tamanhos de tela de celular e desktop, incluindo navegação, botões e estados de erro.
6. Corrija problemas encontrados ou informe claramente o que não foi possível verificar.
7. Ao terminar, descreva as alterações, as validações realizadas e os próximos passos. Atualize a documentação quando necessário.

## Git e publicação

- Use mensagens de commit claras e mantenha mudanças relacionadas agrupadas.
- Não faça force push, não reescreva histórico e não sobrescreva alterações alheias.
- Faça commit, push, deploy ou mudanças externas somente quando solicitado ou autorizado.
- Mantenha qualquer demonstração como protótipo até a aprovação do responsável pela empresa.
- Antes de publicar, verifique se o plano de hospedagem é adequado à finalidade do site.

## Critérios de conclusão

Uma tarefa está concluída quando atende ao pedido, mantém a aplicação funcional, respeita as regras acima e informa quais verificações foram efetivamente executadas.
