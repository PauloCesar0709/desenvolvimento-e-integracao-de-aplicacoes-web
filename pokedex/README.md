# Pokédex

**Consulte os 151 Pokémon originais, compare atributos, explore treinadores e monte sua lista de favoritos em uma interface rápida e responsiva — agora Full Stack, com API REST em Spring Boot e dados no MongoDB.**

[![Versão](https://img.shields.io/badge/Versão-v2.0.0-blue?style=for-the-badge)](#-status-do-projeto)
![React](https://img.shields.io/badge/React-19-007ec6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-007ec6?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-007ec6?style=for-the-badge&logo=tailwindcss&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-10-007ec6?style=for-the-badge&logo=eslint&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-007ec6?style=for-the-badge&logo=javascript&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5-007ec6?style=for-the-badge&logo=springboot&logoColor=white)
![Java](https://img.shields.io/badge/Java-17-007ec6?style=for-the-badge&logo=openjdk&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-007ec6?style=for-the-badge&logo=mongodb&logoColor=white)

</div>

---

## 📚 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [API REST](#-api-rest)
- [Configuração do MongoDB](#-configuração-do-mongodb)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autor](#-autor)

---

## 📝 Sobre o Projeto

A **Pokédex** é uma aplicação web de página única (SPA) para consultar Pokémon de forma rápida. Ela reúne, em uma só tela, tudo o que normalmente exige várias abas abertas: busca, filtro por tipo, atributos de combate, detalhes de cada criatura e o time de cada treinador.

**Como funciona:** os dados principais (151 Pokémon, 18 tipos e 12 treinadores) vêm do arquivo `Script_Pokedex.sql`, que é convertido para documentos e gravado no **MongoDB** pelo backend **Spring Boot**. O frontend React consome tudo pela **API REST** e permite cadastrar, editar e excluir Pokémon. A [PokéAPI](https://pokeapi.co/) segue como complemento opcional: fornece as artes oficiais e, no modal de detalhes, altura, peso e habilidades.

> Esta versão corresponde à **Atividade 04**: a Pokédex da Atividade 03 deixou de ler o `pokedex-data.json` e passou a usar `React → Spring Boot → MongoDB`.

**Identidade visual:** a interface imita o aparelho da Pokédex, com corpo vermelho, lente azul, luzes de status e uma "tela" clara para o conteúdo. Cada card recebe um brilho na cor do tipo principal do Pokémon.

---

## ✨ Funcionalidades Principais

- 🐾 **Catálogo completo:** os 151 Pokémon com número, nome, tipos e os 6 atributos (HP, Ataque, Defesa, Ataque Esp., Defesa Esp. e Velocidade) direto no card.
- 🔎 **Pesquisa instantânea:** por nome ou número, atualizando a lista a cada tecla. Aceita `25`, `025` e `#025`, e ignora acentos e maiúsculas.
- 🧬 **Filtro por tipo:** botões coloridos gerados a partir dos tipos presentes nos dados.
- 📄 **Detalhes do Pokémon:** modal com arte oficial, barras de atributos, total de pontos e dados extras da PokéAPI. Fecha com `Esc`, clique fora ou no botão ✕.
- ➕ **Cadastro de Pokémon:** botão "Novo Pokémon" abre um formulário (número, nome, até 2 tipos e os 6 atributos) que grava no MongoDB via `POST`.
- ✏️ **Edição e 🗑️ exclusão:** no modal de detalhes, "Editar" reabre o formulário (`PUT`) e "Excluir" pede confirmação antes de remover (`DELETE`).
- 🧑‍🚀 **Treinadores:** nome, quantidade de insígnias e time de cada um; clicar em um Pokémon do time abre seus detalhes.
- ⭐ **Favoritos:** marque Pokémon e filtre só por eles. A lista fica salva no navegador (`localStorage`).
- 📊 **Ordenação:** por número, nome ou qualquer um dos 6 atributos.
- 🎲 **Pokémon aleatório:** abre os detalhes de um Pokémon sorteado.
- 🚫 **Estado vazio:** mensagem clara e botão "Limpar filtros" quando nenhuma busca retorna resultado.
- 📱 **Responsivo:** de 1 coluna no celular até 4 colunas no desktop.
- ♿ **Acessível:** foco visível, navegação por teclado, rótulos para leitores de tela e respeito a `prefers-reduced-motion`.
- 🛟 **Resiliente:** se uma imagem ou a PokéAPI falhar, a aplicação continua funcionando (Poké Bola de fallback e mensagem discreta). Se o backend estiver fora do ar, aparece uma mensagem com o botão "Tentar novamente".

---

## 🛠 Tecnologias Utilizadas

| Camada | Tecnologia | Versão |
| :--- | :--- | :--- |
| Biblioteca de UI | [React](https://react.dev/) | 19 |
| Build tool / servidor de desenvolvimento | [Vite](https://vite.dev/) | 8 |
| Estilização | [Tailwind CSS](https://tailwindcss.com/) (via plugin `@tailwindcss/vite`) | 4 |
| Linguagem | JavaScript (ES2022, JSX) | — |
| Qualidade de código | [ESLint](https://eslint.org/) com `react-hooks` e `react-refresh` | 10 |
| Tipografia | [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) (títulos) e [Figtree](https://fonts.google.com/specimen/Figtree) (texto) | — |
| Backend / API REST | [Spring Boot](https://spring.io/projects/spring-boot) (Spring Web, Spring Data MongoDB, Validation) | 3.5 |
| Linguagem do backend | Java | 17+ |
| Banco de dados | [MongoDB](https://www.mongodb.com/) (preferencialmente [MongoDB Atlas](https://www.mongodb.com/atlas)) | — |
| Fonte dos dados | `Script_Pokedex.sql` (importado para o MongoDB) | — |
| Dados complementares (opcional) | [PokéAPI](https://pokeapi.com/) | v2 |

> **Requisitos de ambiente:** Node.js **20.19+** ou **22.12+** (exigência do Vite 8), **Java 17+** e **Maven 3.9+**.

---

## 🏗 Arquitetura

A aplicação é **Full Stack**, em três camadas:

```text
Script_Pokedex.sql
        ↓  (carga inicial feita pelo backend)
     MongoDB          coleções: pokemons, types, trainers
        ↓
Spring Boot REST API  Controller → Service → Repository → Model
        ↓  (fetch, JSON)
   React + Vite       App.jsx guarda o estado e distribui por props
```

### Backend (Spring Boot)

| Camada | Classes | Responsabilidade |
| :--- | :--- | :--- |
| Controller | `PokemonController`, `TypeController`, `TrainerController` | Endpoints REST e códigos HTTP |
| Service | `PokemonService`, `TypeService`, `TrainerService` | Regras: próximo número livre, ID duplicado (409), tipos válidos |
| Repository | `PokemonRepository`, `TypeRepository`, `TrainerRepository` | Acesso ao MongoDB com Spring Data (`MongoRepository`) |
| Model | `Pokemon`, `Stats`, `TypeRef`, `Type`, `Trainer` | Documentos das coleções |
| Seed | `SqlScriptParser`, `DataSeeder` | Lê os `INSERT` do `Script_Pokedex.sql` e popula as coleções vazias |
| Config / Exception | `CorsConfig`, `GlobalExceptionHandler` | CORS para o Vite e respostas de erro em JSON |

### Modelagem dos documentos

As 5 tabelas do script viram 3 coleções. As tabelas de relacionamento deixam de existir: os tipos ficam **embutidos** no Pokémon e o time fica como **lista de números** no treinador.

| Tabelas no SQL | Coleção no MongoDB |
| :--- | :--- |
| `Pokemon` + `Rel_Pokemon_Type` + `Types` | `pokemons` |
| `Types` | `types` |
| `Trainers` + `Rel_Trainer_Pokemon` | `trainers` |

```jsonc
// pokemons
{
  "_id": 25,
  "name": "Pikachu",
  "stats": { "hp": 35, "attack": 55, "defense": 30, "specialAttack": 50, "specialDefense": 40, "speed": 90 },
  "types": [ { "id": 5, "name": "Electric" } ]
}

// trainers
{ "_id": 1, "name": "Ash", "badges": 9, "pokemonIds": [25, 3, 6, 9, 131, 143] }
```

### Frontend (React)

### Árvore de componentes

```text
App
 ├── Header                 (navegação: Pokédex | Treinadores)
 ├── [view = "dex"]
 │    ├── SearchBar
 │    ├── TypeFilter
 │    ├── PokemonList
 │    │    └── PokemonCard   (× N)
 │    │         ├── PokemonImage
 │    │         └── TypeBadge
 │    └── EmptyState         (quando não há resultados)
 ├── [view = "trainers"]
 │    └── TrainerList
 │         └── PokemonImage
 └── PokemonDetails          (modal)
      ├── PokemonImage
      ├── TypeBadge
      └── StatBar            (× 6)
 └── PokemonForm             (modal de cadastro/edição)
 └── LoadState               (carregando / erro ao acessar a API)
```

### Fluxo de dados

1. `services/api.js` concentra as chamadas `fetch` à API REST. Ao abrir, o `App.jsx` busca Pokémon, tipos e treinadores; `utils/pokemon.js` mantém as cores dos tipos e as funções de busca e ordenação.
2. `App.jsx` guarda o estado da interface: seção ativa, texto da busca, tipo ativo, ordenação, filtro de favoritos, lista de favoritos e Pokémon selecionado.
3. A lista exibida é um **estado derivado**: um `useMemo` aplica busca, tipo, favoritos e ordenação sobre os 151 Pokémon, sem duplicar dados em estado.
4. Os componentes filhos disparam eventos (`onSelect`, `onToggleFavorite`, `onChange`, `onEdit`, `onDelete`) e o `App` atualiza o estado. Cadastro, edição e exclusão chamam a API primeiro e só então atualizam a lista local.
5. Ao abrir os detalhes, o `App` consulta `GET /api/pokemons/{id}` para exibir a versão mais recente gravada no banco.
6. O modal usa um hook próprio, `usePokeApiInfo`, que busca dados extras com `useEffect` e `AbortController`, cancelando a requisição ao fechar.

### Decisões e trade-offs

- **Sem biblioteca de estado global:** com poucos estados compartilhados, `useState` no `App` é suficiente e mais simples de ler.
- **Documentos com dados embutidos:** os tipos ficam dentro do Pokémon, então a lista inteira vem em uma única consulta, sem "joins". O nome do tipo é preenchido pelo backend a partir da coleção `types`, evitando nomes inconsistentes.
- **Carga inicial automática:** o backend popula o MongoDB a partir do `Script_Pokedex.sql` somente quando as coleções estão vazias, então as alterações feitas pela aplicação não são sobrescritas ao reiniciar.
- **Sem roteador:** a troca entre Pokédex e Treinadores é um estado simples. O trade-off é que a seção não aparece na URL, então não dá para compartilhar um link direto para ela.
- **Imagens por URL derivada do ID:** evita uma chamada de API por card (151 requisições) e usa o repositório de sprites da PokéAPI.

---

## 🌐 API REST

URL base: `http://localhost:8080/api`

| Método | Endpoint | Descrição | Respostas |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/pokemons` | Lista todos os Pokémon | 200 |
| `GET` | `/api/pokemons/{id}` | Busca um Pokémon pelo ID | 200, 404 |
| `POST` | `/api/pokemons` | Cadastra um Pokémon | 201, 400, 409 |
| `PUT` | `/api/pokemons/{id}` | Atualiza um Pokémon | 200, 400, 404 |
| `DELETE` | `/api/pokemons/{id}` | Remove um Pokémon | 204, 404 |
| `GET` | `/api/types` | Lista os tipos (filtro e formulário) | 200 |
| `GET` | `/api/trainers` | Lista os treinadores e seus times | 200 |

**Corpo do `POST` / `PUT`** (no `POST`, o `id` é opcional: sem ele, a API usa o próximo número livre; nos tipos basta enviar o `id`):

```json
{
  "id": 152,
  "name": "Chikorita",
  "stats": { "hp": 45, "attack": 49, "defense": 65, "specialAttack": 49, "specialDefense": 65, "speed": 45 },
  "types": [ { "id": 4 } ]
}
```

Erros voltam em JSON, por exemplo: `{ "status": 409, "error": "Conflict", "message": "Já existe um Pokémon com o número #25" }`.

Teste rápido com `curl` (ou use Postman, Insomnia ou Thunder Client):

```bash
curl http://localhost:8080/api/pokemons/25
curl -X POST http://localhost:8080/api/pokemons -H "Content-Type: application/json" \
  -d '{"name":"Chikorita","stats":{"hp":45,"attack":49,"defense":65,"specialAttack":49,"specialDefense":65,"speed":45},"types":[{"id":4}]}'
curl -X DELETE http://localhost:8080/api/pokemons/152
```

---

## 🔐 Configuração do MongoDB

As credenciais **não ficam no repositório**: o backend lê a string de conexão da variável de ambiente `MONGODB_URI` (ou de um arquivo `backend/.env`, que está no `.gitignore`).

### Opção A — MongoDB Atlas (recomendado)

1. Crie uma conta e um cluster gratuito (M0) em [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Em **Database Access**, crie um usuário e senha para o banco.
3. Em **Network Access**, libere o seu IP (ou `0.0.0.0/0` apenas para testes).
4. Em **Database → Connect → Drivers**, copie a string de conexão (`mongodb+srv://...`).
5. Copie o modelo e preencha com os seus dados:

```bash
cd backend
cp .env.example .env
```

```properties
MONGODB_URI=mongodb+srv://USUARIO:SENHA@SEU-CLUSTER.mongodb.net/pokedex?retryWrites=true&w=majority
MONGODB_DATABASE=pokedex
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

> Se a senha tiver caracteres especiais (`@`, `:`, `/`, `#`...), use a versão codificada para URL (por exemplo, `@` vira `%40`).

### Opção B — MongoDB local

Sem `.env`, o backend usa `mongodb://localhost:27017/pokedex`. Basta ter o MongoDB Community rodando na máquina (ou `docker run -d -p 27017:27017 mongo`).

### Variáveis disponíveis

| Variável | Padrão | Uso |
| :--- | :--- | :--- |
| `MONGODB_URI` | `mongodb://localhost:27017/pokedex` | String de conexão |
| `MONGODB_DATABASE` | `pokedex` | Nome do banco |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` | Origens do frontend (separadas por vírgula) |
| `SEED_ENABLED` | `true` | Liga/desliga a carga inicial |
| `SEED_RESET` | `false` | Com `true`, apaga as coleções e recarrega o `Script_Pokedex.sql` (use uma vez) |
| `SEED_SCRIPT_PATH` | `../Script_Pokedex.sql` | Caminho do script, relativo à pasta `backend/` |
| `PORT` | `8080` | Porta da API |

### Carga dos dados

Não é preciso importar nada manualmente. Na primeira execução, o `DataSeeder` lê o `Script_Pokedex.sql` e cria as coleções `types` (18), `pokemons` (151) e `trainers` (12). A carga acontece antes de a API abrir a porta 8080, então o frontend nunca recebe o banco pela metade. Para restaurar os dados originais, rode uma vez `SEED_RESET=true mvn spring-boot:run` (ou apague as coleções no Atlas) e depois reinicie normalmente.

---

## 🔧 Instalação e Execução

### Pré-requisitos

- **Node.js** 20.19+ ou 22.12+ e **npm**
- **Java** 17+ (JDK)
- **Maven** 3.9+ (`brew install maven` no macOS) — ou abra a pasta `backend/` no IntelliJ IDEA / VS Code com a extensão Java
- **MongoDB** (Atlas ou local, veja acima)
- **Git**

### Passo a passo

1. **Clone o repositório e entre na pasta do projeto:**

```bash
git clone https://github.com/PauloCesar0709/desenvolvimento-e-integracao-de-aplicacoes-web.git
cd desenvolvimento-e-integracao-de-aplicacoes-web/pokedex
```

2. **Configure o MongoDB** criando o `backend/.env` (veja [Configuração do MongoDB](#-configuração-do-mongodb)).

3. **Inicie o backend** (terminal 1):

```bash
cd backend
mvn spring-boot:run
```

☕ *A API estará disponível em **http://localhost:8080/api**. No primeiro start, o log mostra a carga das coleções.*

4. **Inicie o frontend** (terminal 2):

```bash
cd frontend
npm install
npm run dev
```

🎨 *A aplicação estará disponível em **http://localhost:5173**.*

> Se a API estiver em outro endereço, crie `frontend/.env` a partir do `frontend/.env.example` e ajuste `VITE_API_URL`.

### Scripts disponíveis

| Onde | Comando | O que faz |
| :--- | :--- | :--- |
| `backend/` | `mvn spring-boot:run` | Sobe a API REST |
| `backend/` | `mvn clean package` | Gera o `.jar` em `target/` |
| `frontend/` | `npm run dev` | Inicia o servidor de desenvolvimento com hot reload |
| `frontend/` | `npm run lint` | Analisa o código com o ESLint |
| `frontend/` | `npm run build` | Gera o build de produção na pasta `dist/` |
| `frontend/` | `npm run preview` | Serve localmente o build de produção |

---

## 📂 Estrutura de Pastas

```text
pokedex/
├── backend/                         # ☕ API REST (Spring Boot + MongoDB)
│   ├── src/main/java/com/pokedex/api/
│   │   ├── controller/              #    PokemonController, TypeController, TrainerController
│   │   ├── service/                 #    Regras de negócio
│   │   ├── repository/              #    Interfaces MongoRepository
│   │   ├── model/                   #    Pokemon, Stats, TypeRef, Type, Trainer
│   │   ├── seed/                    #    SqlScriptParser + DataSeeder (carga do SQL)
│   │   ├── config/                  #    CorsConfig
│   │   ├── exception/               #    Exceções e GlobalExceptionHandler
│   │   └── PokedexApiApplication.java
│   ├── src/main/resources/
│   │   └── application.properties   #    Configuração via variáveis de ambiente
│   ├── .env.example                 # 🔐 Modelo das variáveis (o .env real não vai pro Git)
│   └── pom.xml                      # 📦 Dependências Maven
│
├── frontend/                        # ⚛️ Pokédex React + Vite (Atividade 03)
│   ├── public/images/               # 🖼️ Imagem da Pokébola do cabeçalho
│   ├── src/
│   │   ├── components/              # 🧱 Componentes de interface
│   │   │   ├── Header.jsx           #    Lente, luzes e navegação entre seções
│   │   │   ├── SearchBar.jsx        #    Campo de pesquisa
│   │   │   ├── TypeFilter.jsx       #    Filtro por tipo
│   │   │   ├── PokemonList.jsx      #    Grade de cards (renderização com map)
│   │   │   ├── PokemonCard.jsx      #    Card com atributos e botão de favorito
│   │   │   ├── PokemonDetails.jsx   #    Modal de detalhes + editar/excluir
│   │   │   ├── PokemonForm.jsx      #    Modal de cadastro/edição
│   │   │   ├── PokemonImage.jsx     #    Imagem com fallback em SVG
│   │   │   ├── StatBar.jsx          #    Barra de atributo
│   │   │   ├── TypeBadge.jsx        #    Etiqueta colorida de tipo
│   │   │   ├── TrainerList.jsx      #    Treinadores e seus times
│   │   │   ├── LoadState.jsx        #    Carregando / erro da API
│   │   │   └── EmptyState.jsx       #    Mensagem de nenhum resultado
│   │   ├── services/
│   │   │   └── api.js               # 🌐 Chamadas à API REST
│   │   ├── utils/
│   │   │   └── pokemon.js           # 🛠️ Cores, busca, ordenação e URLs de imagens
│   │   ├── App.jsx                  # 🧠 Estado da interface e composição
│   │   ├── main.jsx                 # 🚪 Ponto de entrada
│   │   └── index.css                # 🎨 Tailwind + tema (paleta da Pokédex)
│   ├── .env.example                 #    URL da API (VITE_API_URL)
│   ├── eslint.config.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── docs/images/                     # 📸 Capturas de tela usadas neste README
├── Script_Pokedex.sql               # 🗄️ Fonte dos dados importados para o MongoDB
└── README.md                        # 📘 Este arquivo
```

### 🎨 Paleta de cores

| Cor | Hex | Uso |
| :--- | :--- | :--- |
| Vermelho Pokédex | `#d92d27` | Cabeçalho |
| Carcaça | `#1e1f26` | Fundo da página |
| Painel | `#2a2c36` | Botões e cartões escuros |
| Tela | `#eef3e8` | Cards e modal |
| Lente | `#2f9bf0` | Destaques e barras de atributo altas |
| Amarelo | `#ffcb05` | Foco, favoritos ativos e insígnias |

---

## 🎥 Demonstração

| Tela | Captura |
| :---: | :---: |
| **Pokédex (lista, busca e filtros)** | **Detalhes do Pokémon (modal)** |
| <img src="./docs/images/home.png" alt="Tela principal da Pokédex" width="380"> | <img src="./docs/images/detalhes.png" alt="Modal com os detalhes de um Pokémon" width="380"> |
| **Treinadores** | **Versão mobile** |
| <img src="./docs/images/treinadores.png" alt="Tela de treinadores" width="380"> | <img src="./docs/images/print-mobile.png" alt="Pokédex em tela de celular" width="180"> |

---

## 🔗 Documentações utilizadas

- 📖 **React:** [react.dev/reference/react](https://react.dev/reference/react)
- 📖 **Vite:** [vite.dev/config](https://vite.dev/config/)
- 📖 **Tailwind CSS v4:** [tailwindcss.com/docs](https://tailwindcss.com/docs)
- 📖 **ESLint:** [eslint.org/docs](https://eslint.org/docs/latest/)
- 📖 **Spring Boot:** [docs.spring.io/spring-boot](https://docs.spring.io/spring-boot/index.html)
- 📖 **Spring Data MongoDB:** [docs.spring.io/spring-data/mongodb](https://docs.spring.io/spring-data/mongodb/reference/)
- 📖 **MongoDB Atlas:** [mongodb.com/docs/atlas](https://www.mongodb.com/docs/atlas/)
- 📖 **PokéAPI:** [pokeapi.co/docs/v2](https://pokeapi.co/docs/v2) — consulta de altura, peso e habilidades
- 📖 **PokéAPI Sprites:** [github.com/PokeAPI/sprites](https://github.com/PokeAPI/sprites) — artes oficiais dos Pokémon

> ⚠️ Pokémon e seus personagens são marcas registradas da Nintendo, Creatures Inc. e Game Freak. Este é um projeto sem fins lucrativos, feito para estudo e demonstração.

---

## 👥 Autor

| 👤 Nome | :octocat: GitHub | 💼 LinkedIn |
| :--- | :---: | :---: |
| **Paulo Cesar** | [GitHub](https://github.com/PauloCesar0709) | [LinkedIn](https://www.linkedin.com/in/paulo-césar-desenvolvedor) |

---
