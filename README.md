# TMDB CLI

Ferramenta de linha de comando que mostra listas de filmes do [TMDB](https://www.themoviedb.org/) no terminal: em cartaz, populares, mais bem avaliados e próximas estreias.

Projeto do [roadmap.sh](https://roadmap.sh/projects/tmdb-cli).

> Em desenvolvimento.

## Funcionalidades

- Mostra os filmes de quatro categorias, escolhidas com a opção `--type`
- Exibe posição, título, ano de lançamento e nota média de cada filme
- Traz os títulos em português do Brasil, quando o TMDB tem a tradução
- Avisa quando a categoria não existe, o token está ausente ou inválido, ou a API falha

## Requisitos

- [Node.js](https://nodejs.org/) 22 ou superior
- Conta no TMDB e um token de acesso (gratuito para uso não comercial)

Não usa bibliotecas externas.

## Instalação

```bash
git clone https://github.com/rigelsss/tmdb-cli-tool.git
cd tmdb-cli-tool
```

### Configuração do token

1. Nas configurações da sua conta no TMDB, abra a seção **API** e copie o **API Read Access Token** (o texto longo, não a chave curta).
2. Crie um arquivo `.env` na pasta do projeto, seguindo o modelo do `.env.example`:

```
TMDB_TOKEN=seu_token_aqui
```

O `.env` está no `.gitignore` e não deve ser enviado ao GitHub.

## Uso

Execute os comandos dentro da pasta do projeto:

```bash
node index.js --type popular
```

| Opção | Categoria | Título da lista |
|---|---|---|
| `--type playing` | Em cartaz | `Filmes em cartaz` |
| `--type popular` | Populares | `Filmes populares` |
| `--type top` | Mais bem avaliados | `Filmes mais bem avaliados` |
| `--type upcoming` | Próximas estreias | `Próximas estreias` |

Exemplo do formato da saída (dados ilustrativos):

```
Filmes populares

1. Cidade de Deus (2002) | nota 8,4
2. Central do Brasil (1998) | nota 8,0
3. Filme Sem Data (sem data) | sem nota
```

Cada consulta mostra a primeira página de resultados da API.

## Mensagens

| Situação | Mensagem | Código de saída |
|---|---|---|
| `--type` ausente, sem valor ou opção desconhecida | `uso: node index.js --type <playing\|popular\|top\|upcoming>` | 1 |
| Categoria inexistente | `Erro: categoria inválida: terror. Use playing, popular, top ou upcoming.` | 1 |
| Token ausente | `Erro: defina TMDB_TOKEN no arquivo .env.` | 1 |
| Token recusado pela API | `Erro: token do TMDB inválido.` | 1 |
| Limite de requisições atingido | `Erro: limite de requisições do TMDB atingido. Tente novamente mais tarde.` | 1 |
| Outro erro da API | `Erro: a API do TMDB respondeu com o status 500.` | 1 |
| Sem conexão | `Erro: não foi possível conectar à API do TMDB.` | 1 |
| Lista vazia | `Nenhum filme encontrado.` | 0 |

## Testes

```bash
npm test
```

## Organização do código

- `index.js`: lê a opção `--type`, chama as outras partes e mostra o resultado
- `tmdb.js`: faz a requisição à API do TMDB
- `formatar.js`: transforma um filme em uma linha de texto
- `tests/`: testes da formatação
- `.env.example`: modelo do arquivo de configuração, sem o token real

## Decisões

- O token fica no `.env`, fora do código e do repositório.
- O token vai no cabeçalho `Authorization`, e não na URL, para não aparecer em endereços copiados ou registrados.
- A formatação é separada da requisição, então os testes rodam sem internet e sem token.
- Sem bibliotecas externas: `fetch`, `node:util` e `node:test` já vêm com o Node.js.

## Tecnologias

JavaScript, Node.js, `fetch`, `node:util`, `node:test`.

## Créditos

This product uses the TMDB API but is not endorsed or certified by TMDB.
