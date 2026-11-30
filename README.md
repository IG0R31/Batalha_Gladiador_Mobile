# Batalha-Gladiador Mobile

Projeto de batalha de gladiadores, desenvolvido junto com meu colega de sala João Betoni.

Sistema mobile focado no gerenciamento, recrutamento e combate automatizado de gladiadores (autobattler), onde a estratégia reside na gestão de recursos e composição dos combatentes. Sem inputs dinâmicos em combate: o resultado da luta deriva dos atributos sorteados e da sorte.

## Visão Geral do Projeto

Cada usuário registrado administra sua própria carteira de combatentes. O jogador compra gladiadores com créditos, personaliza seu nome, descrição e tier e os envia para a arena.

A batalha compara os atributos dos dois gladiadores + um fator de sorte (`java.util.Random`): o vencedor acumula vitórias (subindo no ranking), enquanto o perdedor morre.

Esta versão é focada na adaptação do projeto original para dispositivos mobile, utilizando JavaScript, React Native e Expo Go para testes.

O escopo e as principais funcionalidades do projeto original foram mantidos, adaptando a comunicação entre frontend e backend para uma API REST.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Build Backend | Maven |
| Linguagem Backend | Java 25 |
| Framework Backend | Spring Boot **4.1.1** |
| API REST | Spring Web (MVC) + JSON |
| Persistência | Spring Data JPA + Hibernate |
| Validação | Jakarta Bean Validation |
| Banco de Dados | MySQL (schema `batalha_gladiador`) |
| Linguagem Frontend | JavaScript |
| Framework Mobile | React Native + Expo |
| Navegação | React Navigation |
| Armazenamento Local | AsyncStorage |
| Estilização | React Native StyleSheet |
| Dev Backend | Spring Boot DevTools |
| Dev Frontend | Expo Go + Metro Bundler |

O backend utiliza empacotamento `war` e roda com Tomcat embarcado na porta `8080`.

O frontend é executado através do comando `npx expo start`, utilizando a porta `8081` por padrão.

A comunicação entre o frontend e o backend é realizada através de uma API REST, utilizando requisições HTTP e transferência de dados no formato JSON.

---

## Schema do Banco de Dados

```sql
CREATE TABLE usuario(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    creditos INT NOT NULL DEFAULT 1000,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha VARCHAR(150) NOT NULL
);

CREATE TABLE gladiador(
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    nome VARCHAR(150) NOT NULL,
    descricao VARCHAR(150),
    batalhas_vencidas INT NOT NULL DEFAULT 0,
    status ENUM('VIVO','MORTO') NOT NULL DEFAULT 'VIVO',
    aparencia INT NOT NULL,
    tier ENUM('BRONZE','PRATA','OURO','PLATINA') NOT NULL DEFAULT 'BRONZE',
    forca DOUBLE NOT NULL,
    agilidade DOUBLE NOT NULL,
    stamina DOUBLE NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuario(id)
);
```

---

## Funcionalidades Implementadas

### Usuários e Economia

- **Cadastro** (`/api/usuarios/cadastro`) — cadastro com nome, email e senha, com email único validado pelo Service e pelo banco de dados.
- **Login/Logout** — gerenciamento da sessão do usuário através de `HttpSession` no backend e `AsyncStorage` no frontend.
- **Identificação do usuário** — utilização do cabeçalho HTTP `X-Usuario-Id` como alternativa à sessão.
- **Créditos** — saldo inicial de **1000 créditos**, utilizados para o recrutamento de gladiadores.
- **Validação de saldo** — impede o recrutamento de gladiadores quando o usuário possui créditos insuficientes.

| Tier | Custo de recrutamento |
|---|---:|
| BRONZE | 250 créditos |
| PRATA | 350 créditos |
| OURO | 600 créditos |

### Gladiadores (CRUD)

- **Criar** — formulário com nome, descrição e tier do gladiador.
- **Consultar** — visualização dos gladiadores e seus respectivos atributos, status e quantidade de batalhas vencidas.
- **Pesquisar** — barra de pesquisa por parte do nome (`findByNomeContainingIgnoreCase`), com busca global.
- **Atualizar** — alteração da descrição pela tela de detalhes do gladiador.
- **Deletar** — exclusão de gladiadores pela tela de detalhes.
- **Visualização de gladiadores alheios** — gladiadores pertencentes a outros usuários são exibidos em modo somente leitura, sem possibilidade de edição ou exclusão.
- **Atributos** — geração automática dos atributos de força, agilidade e stamina durante o recrutamento.
- **Aparência** — utilização de sprites para representação visual dos gladiadores na aplicação mobile.

- **Ranking** - Função Ranking ordenado por vitórias de maneira crescente ou decrescente.

- Alterações após a primeira versão: Implementação completa de Bean Validation, confirmação de exclusão de personagem, ordenação de ranking.

- ---

## Instruções de Execução

### Pré-requisitos

- Java JDK 25
- Maven
- MySQL Server
- Node.js e npm
- Expo Go (para testes em dispositivos móveis)

### 1. Configuração do Banco de Dados

Crie o banco de dados no MySQL:

```sql
CREATE DATABASE batalha_gladiador;
USE batalha_gladiador;
```

Execute o script SQL disponível na seção **Schema do Banco de Dados** deste README.

### 2. Configuração do Backend

No arquivo `src/main/resources/application.properties`, configure as credenciais de acesso ao MySQL:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/batalha_gladiador
spring.datasource.username=root
spring.datasource.password=SUA_SENHA
```

Carregue as dependências do Maven e execute a classe `BatalhaGladiadorApplication.java` pela IDE ou utilize o comando:

```bash
mvn spring-boot:run
```

O backend estará disponível na porta `8080`.

### 3. Configuração do Frontend

No terminal, dentro do diretório do projeto, instale as dependências:

```bash
npm install
```

Para testes em um dispositivo físico, localize o endereço IPv4 do computador utilizando o comando abaixo (Windows):

```bash
ipconfig
```

No arquivo `config.js`, configure as seguintes variáveis:

```javascript
const NO_CELULAR_FISICO = true;
const IP_DA_MAQUINA = "IP_DO_COMPUTADOR";
```

A API deverá apontar para a porta `8080`, utilizada pelo backend.

Para testes em um emulador Android ou navegador, altere `NO_CELULAR_FISICO` para `false`.

### 4. Executando a Aplicação Mobile

Inicialize o Expo:

```bash
npx expo start
```

Escaneie o QR Code gerado no terminal utilizando o Expo Go (Android) ou a câmera do dispositivo (iOS).

O computador e o dispositivo móvel devem estar conectados à mesma rede, permitindo a comunicação entre o aplicativo e o backend.

### 5. Portas Utilizadas

| Serviço | Porta |
|---|---|
| MySQL | 3306 |
| Spring Boot (Backend) | 8080 |
| Expo / Metro Bundler (Frontend) | 8081 |

**Importante:** o MySQL, o Spring Boot e o Expo devem estar em execução simultaneamente para o funcionamento completo da aplicação.
