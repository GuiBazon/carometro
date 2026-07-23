# API - Carômetro Digital
> O sistema Carômetro Digital visa contribuir para a organização escolar, disponibilizando ao usuário a praticidade
> de manter as informações de todos os alunos da instituição organizadas em um só lugar.

---

## Backend-Carometro
Este repositório é referente a API do sistema carômetro, responsável por gerenciar usuários, controle do sistema e aplicação das regras de negócios

---

## Técnologias utilizadas
![Node [JS]](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MySQL](https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white)

---

## Como executar o projeto

### 1. Clonar o repositório
```bash
git clone https://github.com/GuiBazon/Backend-Carometro.git
cd Backend-Carometro
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Configurar variáveis de ambiente
Crie um arquivo ```.env``` na raiz com as seguintes variáveis:
```bash
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=nome_do_banco
DB_CONNECTION_LIMIT=10
```
Dica: Utilize o banco de exemplo em mysql_init/carometro_script.sql (ou utilize o backup mysql_init/carometro_backup.sql)

### 4. Iniciar o servidor
```bash
npm start
```
A API será iniciada na porta especificada (padrão: 5000).
Exemplo: http://localhost:5000

---

## Repositórios oficiais
### Frontend
[Carometro Web](https://github.com/R4faelMendes/Web-Carometro.git) <br>
[Carometro Mobile](https://github.com/BryanMoreira0717/Mobile-Carometro.git)

### Backend
[API - Carometro](https://github.com/GuiBazon/Backend-Carometro.git)

---

## Documentação do projeto
[Notion - Documentação](https://www.notion.so/Documenta-o-Car-metro-Digital-30cdd60eaefc80a88e69d2ed88605d5d?source=copy_link)
