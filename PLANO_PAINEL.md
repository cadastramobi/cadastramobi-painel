# 🏛️ Plano Estruturado — Painel Administrativo da Prefeitura

## CadastraMobi Painel

**Versão:** 1.0.0  
**Data:** Fevereiro 2026  
**Base:** Repositório `cadastramobi-portal`

---

## 📊 Análise do Repositório Portal

Após análise completa do `cadastramobi-portal`, foram identificadas as seguintes **tabelas e dados disponíveis** no Supabase:

| Tabela | Dados Relevantes para Prefeitura |
|--------|----------------------------------|
| `profiles` | Usuários cadastrados, CPF, status certificação, selo verificado, progresso do curso |
| `scooters` | Veículos registrados, chassi, marca, modelo, cor, ano, status ativo |
| `scooter_images` | Imagens dos veículos para verificação visual |
| `exam_sessions` | Sessões de prova, notas, aprovação/reprovação, tempo gasto |
| `questions` | Banco de questões do curso, dificuldade, categoria |
| `course_modules` | 4 módulos (Legislação, Segurança, Direção, Manutenção) |

---

## 🏗️ Arquitetura do Painel

### Stack Tecnológica (mesma do portal para consistência)

- **React 19** + TypeScript + **Vite 7**
- **Tailwind CSS 3.4** (tema institucional da prefeitura)
- **Supabase** (mesmo banco, mesma instância)
- **React Router v7** (navegação SPA)
- **React Query (TanStack)** (gerenciamento de estado assíncrono e cache)
- **Recharts** (gráficos e visualizações)
- **React Hook Form** + **Zod** (formulários e validação)
- **date-fns** (manipulação de datas)
- **jsPDF** (exportação PDF de relatórios)

### Autenticação

Login separado com verificação `is_admin = true` na tabela `profiles`

---

## 📐 Estrutura de Pastas

```
cadastramobi-painel/
├── public/
├── src/
│   ├── config/
│   │   ├── supabase.ts          # Cliente Supabase (mesma instância)
│   │   └── constants.ts         # Constantes do painel
│   ├── types/
│   │   ├── dashboard.types.ts   # Tipos dos KPIs e gráficos
│   │   ├── user.types.ts        # Reutilizado do portal
│   │   ├── scooter.types.ts     # Reutilizado do portal
│   │   └── report.types.ts      # Tipos de relatórios
│   ├── contexts/
│   │   └── AdminAuthContext.tsx  # Auth somente admin
│   ├── services/
│   │   ├── admin-auth.service.ts
│   │   ├── dashboard.service.ts # Queries agregadas para KPIs
│   │   ├── users.service.ts     # CRUD completo de usuários
│   │   ├── vehicles.service.ts  # Gestão de veículos
│   │   ├── certificates.service.ts
│   │   ├── courses.service.ts   # Gestão de módulos e questões
│   │   └── reports.service.ts   # Geração de relatórios
│   ├── hooks/
│   │   ├── useDashboardStats.ts
│   │   ├── useUsers.ts
│   │   ├── useVehicles.ts
│   │   └── useReports.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AdminLayout.tsx    # Layout com sidebar
│   │   │   ├── Sidebar.tsx        # Menu lateral
│   │   │   ├── Header.tsx         # Topbar com user info
│   │   │   └── Breadcrumb.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Table.tsx          # Tabela com paginação/filtros
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Loader.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── charts/
│   │   │   ├── BarChart.tsx
│   │   │   ├── PieChart.tsx
│   │   │   ├── LineChart.tsx
│   │   │   └── StatCard.tsx       # Card de KPI com ícone
│   │   └── features/
│   │       ├── UserDetail.tsx
│   │       ├── VehicleDetail.tsx
│   │       ├── CertificateViewer.tsx
│   │       └── ExportButton.tsx
│   ├── pages/
│   │   ├── auth/
│   │   │   └── AdminLogin.tsx
│   │   ├── Dashboard.tsx          # ⭐ Visão Geral
│   │   ├── Users.tsx              # ⭐ Gestão de Cidadãos
│   │   ├── UserDetail.tsx         # ⭐ Detalhe do Cidadão
│   │   ├── Vehicles.tsx           # ⭐ Frota de Veículos
│   │   ├── VehicleDetail.tsx      # ⭐ Detalhe do Veículo
│   │   ├── Certificates.tsx       # ⭐ Certificações
│   │   ├── CourseManagement.tsx   # ⭐ Gestão do Curso
│   │   ├── Questions.tsx          # ⭐ Banco de Questões
│   │   ├── Reports.tsx            # ⭐ Relatórios
│   │   └── Settings.tsx           # Configurações
│   ├── routes/
│   │   ├── index.tsx
│   │   └── AdminRoute.tsx
│   ├── utils/
│   │   ├── formatters.ts
│   │   ├── exportCSV.ts
│   │   └── exportPDF.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
└── README.md
```

---

## 📋 Visões (Páginas) Detalhadas

---

### 1️⃣ Dashboard — Visão Geral (`/dashboard`)

O coração do painel, com KPIs em tempo real para a gestão municipal.

#### Cards de KPI

| Indicador | Query Supabase | Ícone |
|-----------|---------------|-------|
| Total de Cidadãos Cadastrados | `COUNT(profiles)` | 👥 |
| Condutores Certificados | `COUNT(profiles WHERE has_verified_badge = true)` | ✅ |
| Veículos Registrados | `COUNT(scooters WHERE is_active = true)` | 🛴 |
| Taxa de Certificação | `certificados / total × 100` | 📊 |
| Módulos Completados (total) | Soma de módulos concluídos via `course_modules_progress` | 📚 |
| Novos Cadastros (últimos 30 dias) | `COUNT(profiles WHERE created_at > 30d)` | 📈 |

#### Gráficos

1. **Gráfico de Linha** — Evolução de cadastros e certificações por mês
   - Fonte: `profiles.created_at` e `profiles.certificate_issued_at`
   - Agrupado por mês

2. **Gráfico de Pizza** — Distribuição de progresso dos cidadãos
   - Sem curso iniciado
   - Em curso (1-3 módulos)
   - Certificado (4 módulos + selo)

3. **Gráfico de Barras** — Completamento por módulo
   - Legislação, Segurança, Direção, Manutenção
   - Fonte: `profiles.course_modules_progress`

4. **Gráfico de Barras Horizontal** — Top 10 marcas de veículos
   - Fonte: `scooters.brand` agrupado

#### Tabela Rápida

- Últimos 5 cadastros realizados
- Últimas 5 certificações emitidas

---

### 2️⃣ Gestão de Cidadãos (`/users`)

Listagem completa de todos os cidadãos cadastrados com busca avançada.

#### Tabela Principal

| Coluna | Fonte |
|--------|-------|
| Nome completo | `profiles.full_name` |
| CPF (mascarado) | `profiles.cpf` → `***.XXX.XXX-**` |
| Email | `profiles.email` |
| Data de nascimento | `profiles.birth_date` |
| Status do perfil | `profiles.profile_completed` |
| Progresso do curso | `profiles.course_modules_progress` (0-4 módulos) |
| Selo verificado | `profiles.has_verified_badge` |
| Nº de veículos | `COUNT(scooters WHERE user_id = X)` |
| Data de cadastro | `profiles.created_at` |

#### Filtros

- **Por status:** Todos | Certificados | Em progresso | Sem início
- **Por período de cadastro:** Data início — Data fim
- **Busca por:** Nome, CPF ou email

#### Ações

- 👁️ Ver detalhes do cidadão (redireciona para `/users/:id`)
- 📥 Exportar lista filtrada (CSV)

---

### 3️⃣ Detalhe do Cidadão (`/users/:id`)

Visão 360° de um cidadão específico.

#### Seções

1. **Dados Pessoais**
   - Nome completo, CPF, Email, Data de nascimento, Telefone
   - Data de cadastro, Última atualização
   - Status: Perfil completo (sim/não)

2. **Progresso do Curso**
   - Checklist visual de cada módulo (4 módulos)
   - Barra de progresso geral (0%, 25%, 50%, 75%, 100%)
   - Fonte: `profiles.course_modules_progress`

3. **Veículos Registrados**
   - Lista de veículos do cidadão com imagens miniatura
   - Chassi, marca, modelo, cor, ano
   - Fonte: `scooters WHERE user_id = X` + `scooter_images`

4. **Certificação**
   - Status: Certificado / Não certificado
   - ID do certificado: `profiles.certificate_id`
   - Data de emissão: `profiles.certificate_issued_at`
   - Selo verificado: `profiles.has_verified_badge`

5. **Histórico de Provas**
   - Sessões de exame: data, nota, aprovação, tempo gasto
   - Fonte: `exam_sessions WHERE user_id = X`

---

### 4️⃣ Frota de Veículos (`/vehicles`)

Visão da frota total de veículos elétricos da cidade.

#### KPIs

| Indicador | Query |
|-----------|-------|
| Total de veículos registrados | `COUNT(scooters WHERE is_active = true)` |
| Distribuição por marca | `GROUP BY brand` |
| Distribuição por ano | `GROUP BY year` |
| Média de veículos por condutor | `total_veiculos / total_condutores_com_veiculo` |

#### Tabela Principal

| Coluna | Fonte |
|--------|-------|
| Chassi | `scooters.chassis` |
| Marca | `scooters.brand` |
| Modelo | `scooters.model` |
| Cor | `scooters.color` |
| Ano | `scooters.year` |
| Proprietário | `profiles.full_name` (via `scooters.user_id`) |
| CPF do Proprietário | `profiles.cpf` (mascarado) |
| Status | `scooters.is_active` |
| Nº de imagens | `COUNT(scooter_images)` |
| Data de cadastro | `scooters.created_at` |

#### Filtros

- Por marca, modelo, ano
- Por status (ativo/inativo)
- Busca por chassi ou nome do proprietário

---

### 5️⃣ Detalhe do Veículo (`/vehicles/:id`)

Visão completa de um veículo específico.

#### Seções

1. **Dados do Veículo**
   - Chassi, Marca, Modelo, Cor, Ano
   - Status (ativo/inativo)
   - Data de cadastro

2. **Galeria de Imagens**
   - Grid com todas as imagens do veículo
   - Fonte: `scooter_images` + Supabase Storage (signed URLs)

3. **Dados do Proprietário**
   - Nome, CPF, Email
   - Status de certificação
   - Link para detalhe do cidadão

---

### 6️⃣ Certificações (`/certificates`)

Acompanhamento de todas as certificações emitidas.

#### KPIs

| Indicador | Query |
|-----------|-------|
| Total de certificados emitidos | `COUNT(profiles WHERE certificate_id IS NOT NULL)` |
| Emitidos este mês | `COUNT(... WHERE certificate_issued_at > inicio_mes)` |
| Taxa de certificação geral | `certificados / total_cadastros × 100` |
| Tempo médio para certificação | `AVG(certificate_issued_at - created_at)` |

#### Tabela Principal

| Coluna | Fonte |
|--------|-------|
| ID do Certificado | `profiles.certificate_id` |
| Nome | `profiles.full_name` |
| CPF (mascarado) | `profiles.cpf` |
| Email | `profiles.email` |
| Data de emissão | `profiles.certificate_issued_at` |
| Selo verificado | `profiles.has_verified_badge` |

#### Funcionalidades

- 🔍 Busca por ID de certificado, nome ou CPF
- ✅ Verificação rápida de certificado (modal)
- 📥 Exportar relatório de certificados (CSV/PDF)

---

### 7️⃣ Gestão do Curso (`/course-management`)

Gerenciar módulos e conteúdo educativo.

#### Listagem de Módulos

| Coluna | Fonte |
|--------|-------|
| Nº do módulo | `course_modules.module_number` |
| Título | `course_modules.title` |
| Tema | `course_modules.theme` |
| Duração do vídeo | `course_modules.video_duration` |
| Status | `course_modules.is_active` |
| Nº de questões | `COUNT(questions WHERE module_id = X)` |
| Taxa de completamento | Calculado via `profiles.course_modules_progress` |

#### Estatísticas por Módulo

- % de usuários que completaram cada módulo
- Módulo mais completado vs. menos completado
- Taxa de aprovação no quiz por módulo
- Gráfico comparativo entre módulos

#### Ações

- Editar módulo (título, descrição, vídeo, status)
- Ativar/Desativar módulo
- Ver questões do módulo

---

### 8️⃣ Banco de Questões (`/questions`)

CRUD completo de questões do curso.

#### Tabela Principal

| Coluna | Fonte |
|--------|-------|
| Texto da questão (truncado) | `questions.question_text` |
| Categoria | `questions.category` |
| Dificuldade | `questions.difficulty` |
| Módulo associado | `questions.module_id` → `course_modules.title` |
| Resposta correta | `questions.correct_answer` |
| Status | `questions.is_active` |
| Data de criação | `questions.created_at` |

#### Ações

- ➕ Criar nova questão (modal/formulário)
  - Texto, 4 opções (A/B/C/D), resposta correta, explicação
  - Dificuldade (fácil/médio/difícil), categoria, módulo
- ✏️ Editar questão existente
- 🔄 Ativar/Desativar questão
- 🗑️ Deletar questão

#### Filtros

- Por módulo associado
- Por dificuldade (fácil/médio/difícil)
- Por categoria
- Por status (ativa/inativa)

---

### 9️⃣ Relatórios (`/reports`)

Geração de relatórios para a gestão municipal.

#### Relatórios Disponíveis

| Relatório | Descrição | Dados |
|-----------|-----------|-------|
| **Relatório Geral** | Resumo executivo com todos os KPIs | Todos os indicadores consolidados |
| **Cidadãos Certificados** | Lista de todos os condutores habilitados | Nome, CPF, data certificação, veículos |
| **Frota Municipal** | Inventário completo de veículos registrados | Chassi, marca, modelo, proprietário |
| **Progresso Educacional** | Análise de engajamento no curso por módulo | Completamento por módulo, taxas de aprovação |
| **Análise Temporal** | Evolução mensal de cadastros e certificações | Dados mensais dos últimos 12 meses |
| **Relatório de Compliance** | % de condutores certificados vs. não certificados | Comparativo de compliance |

#### Formato de Exportação

- 📄 **CSV** — Para importar em planilhas (Excel, Google Sheets)
- 📑 **PDF** — Para impressão e apresentação formal

---

### 🔟 Configurações (`/settings`)

- Gerenciar administradores (ver/adicionar/remover admins)
- Configurações do sistema (mínimo de acertos no quiz, etc.)
- Informações da instância Supabase
- Versão do sistema

---

## 🎨 Design e Identidade Visual

### Paleta de Cores

- **Primária:** Azul marinho (#1e3a5f) — Institucional
- **Secundária:** Azul (#2563eb) — Ações e links
- **Sucesso:** Verde (#059669) — Certificados, aprovações
- **Alerta:** Amarelo (#d97706) — Em progresso
- **Erro:** Vermelho (#dc2626) — Reprovações, erros
- **Neutro:** Cinza (#6b7280) — Textos secundários
- **Background:** Cinza claro (#f3f4f6) — Fundo da aplicação

### Layout

- **Sidebar fixa** à esquerda (240px) com menu de navegação e logo
- **Header** no topo com nome do admin, breadcrumb e botão de logout
- **Área de conteúdo** principal com padding adequado
- **Responsivo** para tablets (sidebar recolhível) e desktops

### Componentes Visuais

- Cards de KPI com ícone, valor principal e variação %
- Tabelas com hover, zebra-striping e paginação
- Badges coloridos para status (Certificado, Em progresso, Pendente)
- Gráficos limpos com tooltip interativo
- Modais para ações rápidas (editar, criar, visualizar)

---

## 📦 Dependências do Projeto

### Produção

```json
{
  "@supabase/supabase-js": "^2.81.1",
  "@tanstack/react-query": "^5.90.8",
  "@hookform/resolvers": "^5.2.2",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.9.5",
  "react-hook-form": "^7.66.0",
  "recharts": "^2.15.0",
  "date-fns": "^4.1.0",
  "jspdf": "^4.1.0",
  "html2canvas": "^1.4.1",
  "zod": "^4.1.12"
}
```

### Desenvolvimento

```json
{
  "@vitejs/plugin-react": "^5.1.0",
  "@types/react": "^19.2.2",
  "@types/react-dom": "^19.2.2",
  "@types/node": "^24.10.0",
  "typescript": "~5.9.3",
  "vite": "^7.2.2",
  "tailwindcss": "^3.4.17",
  "@tailwindcss/forms": "^0.5.10",
  "autoprefixer": "^10.4.22",
  "postcss": "^8.5.6",
  "eslint": "^9.39.1",
  "typescript-eslint": "^8.46.3"
}
```

---

## 🔐 Segurança

- ✅ Login separado verificando `is_admin = true` no banco
- ✅ Todas as queries passam pelas **RLS policies** já configuradas para admins
- ✅ Session storage separada do portal (`storageKey: 'cadastramobi-admin-auth'`)
- ✅ Sem exposição de dados sensíveis (senhas nunca são acessadas)
- ✅ CPF mascarado nas listagens (visível apenas no detalhe)
- ✅ HTTPS obrigatório em produção
- ✅ Variáveis de ambiente para credenciais Supabase

---

## 🗄️ Queries Supabase Principais

### Dashboard KPIs

```sql
-- Total de cidadãos
SELECT COUNT(*) FROM profiles;

-- Condutores certificados
SELECT COUNT(*) FROM profiles WHERE has_verified_badge = true;

-- Veículos ativos
SELECT COUNT(*) FROM scooters WHERE is_active = true;

-- Novos cadastros (30 dias)
SELECT COUNT(*) FROM profiles WHERE created_at > NOW() - INTERVAL '30 days';

-- Certificados este mês
SELECT COUNT(*) FROM profiles 
WHERE certificate_issued_at >= DATE_TRUNC('month', NOW());

-- Progresso por módulo
SELECT 
  COUNT(*) FILTER (WHERE (course_modules_progress->>'module_1')::boolean = true) as mod1,
  COUNT(*) FILTER (WHERE (course_modules_progress->>'module_2')::boolean = true) as mod2,
  COUNT(*) FILTER (WHERE (course_modules_progress->>'module_3')::boolean = true) as mod3,
  COUNT(*) FILTER (WHERE (course_modules_progress->>'module_4')::boolean = true) as mod4
FROM profiles;

-- Top marcas de veículos
SELECT brand, COUNT(*) as total 
FROM scooters WHERE is_active = true 
GROUP BY brand ORDER BY total DESC LIMIT 10;
```

### Listagens com Joins

```sql
-- Veículos com proprietário
SELECT s.*, p.full_name, p.cpf, p.has_verified_badge,
  (SELECT COUNT(*) FROM scooter_images si WHERE si.scooter_id = s.id) as image_count
FROM scooters s
JOIN profiles p ON s.user_id = p.id
WHERE s.is_active = true
ORDER BY s.created_at DESC;

-- Cidadãos com contagem de veículos
SELECT p.*, 
  (SELECT COUNT(*) FROM scooters s WHERE s.user_id = p.id AND s.is_active = true) as vehicle_count
FROM profiles p
ORDER BY p.created_at DESC;
```

---

## 🚀 Plano de Implementação (Fases)

### Fase 1 — Scaffold e Configuração
1. Criar projeto Vite + React + TypeScript
2. Configurar Tailwind CSS com tema institucional
3. Configurar Supabase client
4. Criar variáveis de ambiente

### Fase 2 — Autenticação Admin
5. AdminAuthContext com verificação `is_admin`
6. Página de login admin
7. Rota protegida (AdminRoute)

### Fase 3 — Layout e Componentes Base
8. AdminLayout com sidebar e header
9. Componentes comuns (Table, Card, Badge, Modal, Button, Input)
10. Componentes de gráficos (StatCard, BarChart, PieChart, LineChart)

### Fase 4 — Dashboard
11. Service de dashboard com queries agregadas
12. Cards de KPIs
13. Gráficos interativos
14. Tabelas rápidas

### Fase 5 — Gestão de Cidadãos
15. Listagem com paginação e filtros
16. Busca por nome/CPF/email
17. Página de detalhe do cidadão

### Fase 6 — Frota de Veículos
18. Listagem com filtros
19. Detalhe do veículo com galeria
20. KPIs da frota

### Fase 7 — Certificações
21. Listagem de certificados
22. Verificação rápida
23. KPIs de certificação

### Fase 8 — Gestão do Curso e Questões
24. Listagem e edição de módulos
25. CRUD completo de questões
26. Estatísticas por módulo

### Fase 9 — Relatórios
27. Relatórios predefinidos
28. Exportação CSV
29. Exportação PDF

### Fase 10 — Polimento
30. Loading states e empty states
31. Responsividade completa
32. Tratamento de erros
33. README e documentação

---

## 📊 Métricas de Sucesso

O painel deve permitir à prefeitura responder facilmente:

- ❓ **Quantos cidadãos estão certificados?**
- ❓ **Quantos veículos elétricos estão registrados na cidade?**
- ❓ **Qual a taxa de adesão ao programa de certificação?**
- ❓ **Qual módulo do curso tem menor engajamento?**
- ❓ **Quais marcas de veículos são mais populares?**
- ❓ **Como está a evolução mensal de cadastros?**
- ❓ **Um certificado específico é válido?**
- ❓ **Quantos novos cadastros tivemos este mês?**

---

## 📄 Licença

Este projeto é um sistema privado para uso da prefeitura municipal.

---

## 👨‍💻 Desenvolvido por

**CadastraMobi**  
Plataforma de certificação de condutores de veículos elétricos de mobilidade.

---

*Última atualização: Fevereiro 2026*
