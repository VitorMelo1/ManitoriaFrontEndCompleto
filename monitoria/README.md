# Monitoria Unificada - Mapa Acessivel de Servicos

Este pacote organiza a monitoria em quatro blocos:

- `alunos/`: material objetivo para acompanhamento e entrega.
- `exemplo-guiado/`: versao para construir junto da turma, por etapas.

## Como usar este material

1. Estude os arquivos da pasta `monitor/` antes da aula.
2. Abra `exemplo-cola-monitor/` para revisar os conceitos completos.
3. Durante a monitoria, conduza a pratica usando `exemplo-guiado/`.
4. Entregue para os alunos os arquivos da pasta `alunos/`.

## Ordem recomendada para estudar antes da monitoria

1. `monitor/00-roteiro-geral-da-monitoria.md`
2. `monitor/01-o-que-estudar-antes.md`
3. `monitor/02-explicacao-do-projeto.md`
4. `monitor/03-roteiro-de-fala.md`
5. `monitor/04-codigo-comentado-para-cola.md`
6. `monitor/06-erros-comuns-e-como-corrigir.md`
7. `monitor/07-checklist-do-monitor.md`
8. `monitor/05-perguntas-e-respostas.md`

## Como executar os exemplos

Opcao 1 (simples): abrir `index.html` no navegador.

Opcao 2 (recomendada):

```bash
python -m http.server 5500
```

Depois acesse:

- `http://localhost:5500/monitoria/exemplo-cola-monitor/`
- `http://localhost:5500/monitoria/exemplo-guiado/`

## Dependencias usadas

- HTML, CSS e JavaScript puro
- Leaflet (CDN)
- Leaflet Routing Machine (CDN)
- Imagens 3D em `projeto-exemplo/assets/images`

