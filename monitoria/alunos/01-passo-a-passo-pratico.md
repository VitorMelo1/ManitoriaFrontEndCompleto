# Passo a passo pratico

## 1) Criar estrutura HTML
- Objetivo: organizar a pagina com semantica.
- O que fazer: usar `header`, `main`, `section`, `footer`.
- Resultado esperado: estrutura basica pronta e legivel.

## 2) Criar navbar
- Objetivo: facilitar navegacao.
- O que fazer: adicionar links de ancora para as secoes.
- Resultado esperado: clique no menu rola para blocos corretos.

## 3) Criar formulario
- Objetivo: coletar dados da solicitacao.
- O que fazer: incluir campos nome, email, tipo, origem e destino.
- Resultado esperado: formulario completo na tela.

## 4) Associar labels aos inputs
- Objetivo: melhorar acessibilidade.
- O que fazer: garantir `for` no `label` com `id` correspondente.
- Resultado esperado: clicar no label foca o campo.

## 5) Criar area de mensagem
- Objetivo: dar feedback ao usuario.
- O que fazer: inserir elemento com `role="status"` e `aria-live="polite"`.
- Resultado esperado: espaco preparado para mensagens dinamicas.

## 6) Validar formulario com JavaScript
- Objetivo: bloquear envio invalido.
- O que fazer: checar campos vazios e email invalido antes do sucesso.
- Resultado esperado: erros claros quando dados estao incorretos.

## 7) Usar `textContent`
- Objetivo: exibir mensagem com seguranca.
- O que fazer: atualizar mensagem com `element.textContent`.
- Resultado esperado: feedback sem interpretar HTML de entrada.

## 8) Criar mapa com Leaflet
- Objetivo: renderizar mapa interativo.
- O que fazer: carregar CDN e inicializar `L.map`.
- Resultado esperado: mapa visivel com base OSM.

## 9) Adicionar marcador
- Objetivo: mostrar pontos importantes.
- O que fazer: usar `L.marker` para origem e destino.
- Resultado esperado: marcadores no mapa.

## 10) Adicionar rota
- Objetivo: mostrar trajeto.
- O que fazer: usar `L.Routing.control` com waypoints.
- Resultado esperado: linha de rota entre os pontos.

## 11) Criar explicacao de API REST
- Objetivo: conectar teoria com projeto.
- O que fazer: adicionar cards de GET, POST, PUT, PATCH e DELETE.
- Resultado esperado: secao API clara e didatica.

## 12) Testar no DevTools
- Objetivo: aprender a depurar.
- O que fazer: abrir Console, Elements e Network.
- Resultado esperado: identificar ao menos um ponto de verificacao.

## 13) Melhorar acessibilidade
- Objetivo: tornar interface mais inclusiva.
- O que fazer: revisar alt, foco visivel e contraste.
- Resultado esperado: navegacao mais clara para todos.

## 14) Rodar Lighthouse (se possivel)
- Objetivo: medir qualidade.
- O que fazer: executar auditoria e analisar recomendacoes.
- Resultado esperado: lista de melhorias priorizada.

