# Delivery App - Sistema de Delivery Mobile

Sistema de delivery desenvolvido em React com Vite, unificando funcionalidades de login, perfil de usuário e gerenciamento de endereços.

## 🚀 Tecnologias

- **React** 18.2.0
- **Vite** 5.0.8
- **React Router DOM** 6.20.0

## 📁 Estrutura do Projeto

```
src/
├── pages/
│   ├── Login/
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Register.jsx
│   │   ├── Register.css
│   │   ├── ForgotPassword.jsx
│   │   └── ForgotPassword.css
│   ├── Profile/
│   │   ├── Profile.jsx
│   │   └── Profile.css
│   └── Address/
│       ├── AddressList.jsx
│       ├── AddressList.css
│       ├── AddNewAddress.jsx
│       ├── AddNewAddress.css
│       ├── EditAddress.jsx
│       └── EditAddress.css
├── App.jsx
├── main.jsx
└── index.css
```

## 🎯 Funcionalidades

### Login
- Tela de login com validação
- Cadastro de novos usuários
- Recuperação de senha
- Login social (Facebook, Google, Apple)

### Perfil
- Visualização de dados do usuário
- Acesso a configurações
- Gerenciamento de notificações e pagamentos
- Logout

### Endereços
- Listagem de endereços
- Adicionar novo endereço
- Editar endereço existente
- Marcar endereço como favorito (Casa/Trabalho)

## 📦 Instalação

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute o projeto em modo de desenvolvimento:**
```bash
npm run dev
```

3. **Acesse no navegador:**
```
http://localhost:5173
```

## 🏗️ Build para Produção

```bash
npm run build
```

## 🎨 Rotas Disponíveis

- `/` - Redireciona para login
- `/login` - Tela de login
- `/register` - Tela de cadastro
- `/forgot-password` - Recuperação de senha
- `/profile` - Perfil do usuário
- `/addresses` - Lista de endereços
- `/addresses/new` - Adicionar novo endereço
- `/addresses/edit/:id` - Editar endereço

## 🎨 Paleta de Cores

- **Primary Orange:** #FF7622
- **Dark Background:** #121223
- **Light Background:** #F0F5FA
- **Text Dark:** #32343E
- **Text Light:** #7E8A97

## 👨‍💻 Desenvolvimento

O projeto foi desenvolvido convertendo 5 pastas HTML/CSS/JS separadas em um único projeto React moderno e organizado, seguindo as melhores práticas de componentização e roteamento.
