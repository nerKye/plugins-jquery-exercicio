### Exercício Módulo 10 - Plugins jQuery

## Dicas

- O carousel slick utiliza a ID do campo para atribuir funções.
- A semântica de escrita do HTML e jQuery utilizam o idioma inglês.
- O jQuery plugin só executa depois que o jQuery carregar na página.

## O que foi corrigido

- **Ordem dos scripts:** o jQuery era carregado depois dos plugins (mask e validate). Agora ele vem primeiro, e a versão foi atualizada para a 3.7.1.
- **Carousel:** o slick era chamado em `#carousel`, mas a div tem o ID `carousel-imagens`. O seletor foi corrigido e a inicialização foi para o `main.js`. Também entraram estilos para as imagens.
- **Máscaras:** o método do plugin se chama `mask`, e não `mascara`. O placeholder do CEP foi corrigido para `01234-567`.
- **Validação:** as regras usam o nome em inglês, `required`, e não `requerido`. Telefone, CPF e CEP ganharam `minlength` para não aceitar números pela metade.
- **Fonte:** o link do Google Fonts usava a sintaxe nova no endereço antigo. Agora usa `css2`.
