# Super Banda Choppao CRM

Esqueleto de CRM baseado no projeto `crm-white-label`, adaptado para o comercio **Super Banda Choppao**.

## Modulos incluidos

- Dashboard operacional
- Leads e funil Kanban
- Agenda
- Conversas e integracoes WhatsApp
- Disparos/campanhas
- Estoque
- Automacoes
- Configuracoes de marca, mensagens rapidas e integracoes

## Stack

- Next.js 15 com App Router
- React 19
- TypeScript
- Tailwind CSS
- Supabase Auth, Postgres, Storage e RLS
- OpenNext + Cloudflare Workers para deploy

## Estrutura

```txt
app/
  (auth)/        login e cadastro
  (app)/         area autenticada do CRM
  api/           webhooks, intake de leads e auth
components/
  app/           layout, sidebar e topbar
  dashboard/     indicadores operacionais
  ui/            componentes base
lib/
  supabase/      clientes e tipos
  leads/         regras de leads e metricas
  whatsapp/      providers WhatsApp
  theme/         tema por marca
supabase/
  migrations/    schema e politicas RLS
```

## Rodando localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Preencha `.env.local` com as chaves do Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
WHATSAPP_WEBHOOK_VERIFY_TOKEN=
```

## Banco de dados

Com Supabase CLI:

```bash
npx supabase link --project-ref SEU_PROJECT_REF
npx supabase db push
```

Ou execute os arquivos de `supabase/migrations/` em ordem no SQL Editor do Supabase.

## Branding inicial

- Nome comercial: `Super Banda Choppao`
- Slug sugerido: `super-banda-choppao`
- Cor de marca sugerida: `#f97316`
- Slogan sugerido: `Bebidas, atendimento e eventos em um so lugar`

O app continua multi-tenant, mas ja esta nomeado para esse projeto. Depois do primeiro cadastro, personalize logo, cor e contatos em **Configuracoes**.
