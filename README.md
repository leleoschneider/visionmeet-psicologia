# Guia do Desenvolvedor - Projeto Vision Meet

Este documento serve como guia técnico central para o desenvolvimento e manutenção da plataforma Vision Meet.

---

## 1. Visão Geral do Projeto

O **Vision Meet** é uma aplicação web desenvolvida em **Angular** com **Firebase** como backend. O objetivo é criar um marketplace para conectar psicólogos a supervisores clínicos.

-   **Frontend:** Single-Page Application (SPA) construída com Angular.
-   **Backend:** Firebase (Authentication para usuários e Firestore para banco de dados).

---

## 2. Stack de Tecnologias

-   **Framework Principal:** Angular 12+
-   **Linguagem:** TypeScript 4+
-   **Backend as a Service (BaaS):** Firebase
    -   `@angular/fire` para integração.
    -   **Authentication:** Gerenciamento de usuários (login, cadastro).
    -   **Firestore:** Banco de dados NoSQL para perfis, ofertas de supervisão, etc.
-   **Estilização:** CSS3 / SCSS
-   **Gerenciador de Pacotes:** NPM

---

## 3. Configuração do Ambiente de Desenvolvimento

### Pré-requisitos
-   Node.js (versão 14 ou superior)
-   Angular CLI (`npm install -g @angular/cli`)

### Passos para Instalação

1.  **Instale as dependências do projeto:**
    ```bash
    npm install
    ```

2.  **Configure as variáveis de ambiente do Firebase:**
    -   Este projeto precisa se conectar a um projeto Firebase para funcionar.
    -   Acesse o arquivo `src/environments/environment.ts`.
    -   Substitua o objeto `firebaseConfig` pelas credenciais do seu projeto Firebase.

    ```typescript
    // src/environments/environment.ts
    export const environment = {
      production: false,
      firebaseConfig: {
        apiKey: "COLE_SUA_API_KEY_AQUI",
        authDomain: "COLE_SEU_AUTH_DOMAIN_AQUI",
        projectId: "COLE_SEU_PROJECT_ID_AQUI",
        storageBucket: "COLE_SEU_STORAGE_BUCKET_AQUI",
        messagingSenderId: "COLE_SEU_MESSAGING_SENDER_ID_AQUI",
        appId: "COLE_SEU_APP_ID_AQUI"
      }
    };
    ```
    > **Importante:** Faça o mesmo no arquivo `src/environments/environment.prod.ts` se for fazer o build de produção.

3.  **Inicie o servidor de desenvolvimento:**
    ```bash
    ng serve
    ```
    A aplicação estará disponível em `http://localhost:4200/`.

---

## 4. Estrutura do Projeto

A estrutura de pastas principal segue as convenções do Angular:

src/
├── app/
│ ├── components/ # Componentes reutilizáveis (botões, cards, etc.)
│ ├── pages/ # Componentes de página (home, login, perfil)
│ ├── services/ # Lógica de negócio e comunicação com Firebase
│ │ ├── auth.service.ts
│ │ └── firestore.service.ts
│ ├── models/ # Interfaces e tipos de dados (User, Oferta)
│ ├── guards/ # Guards de rota (ex: AuthGuard)
│ └── app-routing.module.ts
├── assets/ # Imagens, fontes e outros arquivos estáticos
└── environments/ # Configurações de ambiente (Firebase)

code
Code
download
content_copy
expand_less
### Principais Módulos e Serviços

-   **`AuthService`**: Responsável por toda a lógica de autenticação (login, cadastro, logout, verificação de usuário logado) com o Firebase Authentication.
-   **`FirestoreService`**: Responsável por todas as operações de CRUD (Create, Read, Update, Delete) com o banco de dados Firestore (buscar perfis, criar ofertas, etc.).
-   **`AuthGuard`**: Guardião de rotas que impede o acesso a páginas protegidas por usuários não autenticados.

---

## 5. Scripts NPM

-   **`npm start` ou `ng serve`**: Inicia o servidor de desenvolvimento.
-   **`npm run build` ou `ng build`**: Compila a aplicação para produção na pasta `dist/`.
-   **`npm test` ou `ng test`**: Executa os testes unitários (Karma).
-   **`npm run lint` ou `ng lint`**: Analisa o código em busca de erros de estilo.

---

## 6. Backend (Firebase)

### Coleções no Firestore

As principais coleções no banco de dados são:

-   `users`: Armazena os dados de perfil de todos os usuários (Psicólogos e Supervisores). O ID do documento é o mesmo `uid` do Firebase Auth.
-   `ofertas-supervisao`: Armazena todas as ofertas de supervisão criadas pelos Supervisores.

### Regras de Segurança

As regras de segurança do Firestore devem ser configuradas para garantir que:
-   Um usuário só possa editar o seu próprio perfil.
-   Apenas usuários autenticados possam ler dados da plataforma.
-   Apenas Supervisores possam criar ou editar `ofertas-supervisao`.

---

## 7. Próximos Passos e Melhorias (TODO)

-   [ ] Implementar um sistema de chat em tempo real (ex: usando Firestore).
-   [ ] Integrar um gateway de pagamento para transações na plataforma.
-   [ ] Refatorar o sistema de avaliação para ser mais robusto.
-   [ ] Criar testes unitários para os principais serviços (`AuthService`, `FirestoreService`).