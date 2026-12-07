# Carômetro Digital

Projeto acadêmico de gestão escolar, desenvolvido em equipe no SENAI. Reúne uma API e aplicações web e mobile para organizar informações escolares.

## Estrutura

| Módulo | Tecnologia | Documentação |
| --- | --- | --- |
| `Backend-Carometro/` | Node.js, Express, MySQL | [API](Backend-Carometro/README.md) |
| `Web-Carometro/` | React, Vite, Material UI | [Web](Web-Carometro/README.md) |
| `Mobile-Carometro/` | React Native, Expo | [Mobile](Mobile-Carometro/) |

A API contém camadas de rotas, controllers, serviços, validações e acesso a dados. As dependências incluem autenticação com JWT e bcrypt.

## Desenvolvimento local

- Backend: copie `Backend-Carometro/.env.example` para `.env`, configure credenciais exclusivamente locais e prepare o MySQL. Execute `npm ci` e `npm run dev` na pasta do backend.
- Web: em `Web-Carometro/`, execute `npm ci` e `npm run dev`. Confira a configuração do endereço da API antes da integração.
- Mobile: em `Mobile-Carometro/`, execute `npm ci` e `npm start`. Configure o endereço da API acessível pelo dispositivo.

Consulte a documentação de cada módulo para detalhes. A integração completa ainda precisa ser revalidada.

## Privacidade e segurança

Este é um projeto acadêmico, não um serviço escolar em produção. Não utilize dados reais de estudantes, fotos, credenciais ou informações pessoais em demonstrações públicas. Revise os scripts SQL e dados de inicialização antes de publicar ou executar uma demonstração.

## Próximos passos

- Revisar configurações e dados de exemplo; preparar seed exclusivamente fictício.
- Validar a integração dos três módulos e documentar a configuração da API.
- Implementar testes automatizados de autenticação, autorização e operações principais.
- Preparar uma demonstração reproduzível com dados sintéticos.
