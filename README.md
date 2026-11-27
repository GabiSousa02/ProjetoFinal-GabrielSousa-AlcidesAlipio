# Coleção de Filmes

Uma aplicação de coleção de filmes desenvolvida com React e Express, que permite aos utilizadores explorar, pesquisar, filtrar, adicionar e eliminar filmes.

Desenvolvido por Gabriel Sousa e Alcides Alipio. Alcides Alipio foi o responsável pela adição de filmes (Feature A), enquanto o Gabriel Sousa implementou a exploração e eliminação de filmes (Feature B).

A Feature C foi desenvolvida em conjunto, com Alcides Alipio foi o responsável pela implementação do lado do cliente e Gabriel Sousa foi o responsável pela implementação do lado do servidor.

## Executar o projeto

Clona o repositório e instala as dependências em ambos os diretórios.

```bash
git clone https://github.com/GabiSousa02/ProjetoFinal-GabrielSousa-AlcidesAlipio
cd ProjetoFinal-GabrielSousa-AlcidesAlipio
```

### Executar via Bash

Abre dois terminais: um para o servidor e outro para o cliente.

#### Servidor

```bash
cd server
npm install
npm run start
```

#### Cliente

```bash
cd client
npm install
npm run build
npm run preview
```

O cliente ficará disponível no endereço indicado pelo Vite (normalmente http://localhost:4173).

Nota: O servidor de pré-visualização do Vite destina-se a visualizar localmente a versão de produção e a testar a aplicação antes da sua implementação. Não é recomendado como servidor de produção.

## API

### Exemplo da estrutura de dados de um filme

```json
{
    "id": 1,
    "title": "Interstellar",
    "year": 2014,
    "director": "Christopher Nolan",
    "genre": "Sci-Fi",
    "rating": 8.6
}
```

### Headers

| Header       | Valor            | Descrição                            |
| ------------ | ---------------- | ------------------------------------ |
| Content-Type | application-json | Formato dos dados enviados no pedido |

### Endpoints

| Método   | Endpoint          | Descrição               |
| -------- | ----------------- | ----------------------- |
| `GET`    | `/api/movies`     | Devolve todos os filmes |
| `POST`   | `/api/movies`     | Cria um filme           |
| `Delete` | `/api/movies/:id` | Apaga um filme          |

#### `Get /api/movies`
---

Obtém os filmes da coleção, permitindo filtragem e paginação opcionais.

**Query Parameters**

| Parâmetro  | Tipo     | Obrigatório | Descrição                       |
| ---------- | -------- | :---------: | ------------------------------- |
| `title`    | `string` | Não         | Filtra pelo titulo do filme     |
| `year`     | `number` | Não         | Filtra pelo ano de lançamento   |
| `director` | `string` | Não         | Filtra pelo realizador          |
| `genre`    | `string` | Não         | Filtra pelo género              |
| `rating`   | `number` | Não         | Filtra pela classificação       |
| `page`     | `number` | Não         | Número de pagina (default: `1`) |
| `count`    | `number` | Não         | Movies per page (default: 10)   |

**Respostas:**

- `200 OK` — Devolve uma lista de filmes que corresponde aos filtros e aos parâmetros de paginação fornecidos.
- `400 Bad Request` — Parâmetros de consulta inválidos.
- `500 Internal Server Error` — Erro inesperado no servidor.

#### `Post /api/movies` 
---

Cria um novo filme na coleção.

**Request Body:**

| Campo	     | Tipo     | Obrigatório | Descrição              |
| ---------- | -------- | :---------: | ---------------------- |
| `name`     | `string` | Sim         | Titulo do filme        |
| `year`     | `number` | Sim         | Ano de lançamento      |
| `director` | `string` | Sim         | Realizador do filme    |
| `genre`    | `string` | Sim         | Género do filme        |
| `rating`   | `number` | Sim         | Classificação do filme |

**Respostas:**

- `201 Created` — Devolve o filme acabado de criar, incluindo o `id` gerado.
- `400 Bad Request` — Existem campos obrigatórios em falta ou os dados fornecidos são inválidos.
- `500 Internal Server Error` — Erro inesperado no servidor.

#### `Delete /api/movies/:id`
---

Elimina um filme da coleção através do seu identificador único.

**Path Parameters**

| Parâmetro | Tipo     | Obrigatório | Descrição              |
| --------- | -------- | :---------: | ---------------------- |
| `id`      | `number` | Sim         | Identificador do filme |

**Respostas:**

- `204 No Content` — Filme eliminado com sucesso. Não é devolvido qualquer conteúdo no corpo da resposta.
- `404 Not Found` — O filme não existe.
- `500 Internal Server Error` — Erro inesperado no servidor.

### Error Respostas

Todos os endpoints da API seguem uma estrutura padronizada para as respostas de erro.

### Response Structure

```json
{
    "status": 400,
    "error": "error_code",
    "message": "Uma descrição do erro em linguagem simples",
    "data": []
}
```

| Campo	     | Tipo     | Descrição                               |
| ---------- | -------- | --------------------------------------- |
| `status`   | `number` | Código de estado HTTP associado ao erro |
| `error`    | `string` | Identificador único do erro             |
| `message`  | `string` | Explicação do erro em linguagem simples |
| `data`     | `array`  | Informação adicional associada ao erro  |

### Códigos de erro

| HTTP Status | Código de Erro          | Descrição                                             | Data                                          |
| ----------- | ----------------------- | ----------------------------------------------------- | --------------------------------------------- |
| `400`       | `missing_fields`        | Um ou mais campos obrigatórios estão em falta         | Lista com os nomes dos campos em falta        |
| `400`       | `invalid_fields`        | Um ou mais campos fornecidos contêm valores inválidos | Lista com os nomes dos campos inválidos       |
| `404`       | `movie_not_found`       | O filme pedido não existe                             | Não aplicável                                 |
| `409`       | `duplicate_movie`       | Já existe um filme com o mesmo identificador          | Pode incluir detalhes sobre o filme existente |
| `500`       | `internal_server_error` | Ocorreu um erro inesperado no servidor                | Não aplicável                                 |