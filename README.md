# Task Manager — Frontend

Interface web desenvolvida em **Angular 17** para o gerenciamento de tarefas, consumindo a API REST do backend Spring Boot.

---

## Tecnologias

- Angular 17 (Standalone Components)
- TypeScript
- Reactive Forms
- HttpClient
- CSS puro (responsivo)

---

## Pré-requisitos

- Node.js >= 18
- Angular CLI 17: `npm install -g @angular/cli@17`

---

## Instalação

```bash
# Acesse a pasta do frontend
cd task-manager/task-manager-front

# Instale as dependências
npm install
```

---

## Executando o projeto

> ⚠️ O backend deve estar rodando em `http://localhost:8081` antes de iniciar o frontend.

```bash
ng build

ng serve
```

Acesse: [http://localhost:4200](http://localhost:4200)

O proxy está configurado em `proxy.conf.json` para redirecionar `/api/*` ao backend, evitando problemas de CORS em desenvolvimento.

---

## Funcionalidades

- ✅ Listar tarefas com filtro por **status** e **prioridade**
- ✅ Criar nova tarefa com validação de campos
- ✅ Editar tarefa existente
- ✅ Remover tarefa com confirmação
- ✅ Feedback visual de sucesso e erro
- ✅ Contador de tarefas totais e concluídas
- ✅ Layout responsivo (mobile e desktop)

---

## Estrutura do projeto

```
src/app/
├── models/
│   └── task.model.ts          # Interfaces e tipos (Task, TaskStatus, TaskPriority)
├── services/
│   └── task.service.ts        # Serviço HTTP para consumo da API
├── components/
│   ├── task-form/             # Formulário de criação e edição
│   └── task-list/             # Listagem de tarefas com ações
├── app.component.ts           # Componente raiz
└── app.config.ts              # Configuração do HttpClient
```

---

## Proxy de desenvolvimento

O arquivo `proxy.conf.json` redireciona as chamadas `/api/*` para o backend:

```json
{
  "/api": {
    "target": "http://localhost:8081",
    "secure": false,
    "changeOrigin": true
  }
}
```

---

## Build para produção

```bash
ng build --configuration production
```

Os artefatos gerados estarão em `dist/task-manager-front/`.

## Para o Backend API

Consulte o repositório [task-manager](https://github.com/lenington/task-manager)
