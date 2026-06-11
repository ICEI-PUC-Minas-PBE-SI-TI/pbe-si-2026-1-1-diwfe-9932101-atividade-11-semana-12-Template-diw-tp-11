# Trabalho Prático - Semana 12

Nesta atividade, vamos trabalhar com uma API de mercado para montar uma interface de visualização de filmes. Para isso, vamos utilizar a [The Movie Database (TMDB) API](https://developer.themoviedb.org/docs/getting-started). A página resultante deve listar os resultados de uma requisição HTTP em formato de cards e deve incluir uma funcionalidade de pesquisa ou filtro. 

## Informações Gerais

- Nome: Pedro Henrique Santos de Jesus
- Matrícula: 1529847


## Endpoints utilizados

Foram utilizados os seguintes endpoints da API The Movie DB:

Filmes populares:
https://api.themoviedb.org/3/movie/popular
Filmes bem avaliados:
https://api.themoviedb.org/3/movie/top_rated
Filmes em cartaz:
https://api.themoviedb.org/3/movie/now_playing
Pesquisa por nome:
https://api.themoviedb.org/3/search/movie


## Prints do trabalho


### LISTA DE CARDS COM FILMES 

![CARDS COM FILMES](public/img/cards_filmes.png)

### RESULTADO DE UMA PESQUISA

![RESULTADO PESQUISA](public/img/pesquisas.png)

## Breve descrição do fluxo

A aplicação realiza uma requisição à API The Movie DB usando Fetch API e recebe os dados dos filmes em formato JSON.  
Depois, o JavaScript trata essas informações, separando dados como título, poster, ano, nota e sinopse.  
Por fim, os filmes são renderizados dinamicamente na página em formato de cards usando manipulação do DOM.
