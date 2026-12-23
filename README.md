# Roots Bakery — Sistema (Fase 1)

Site público + painel administrativo da Roots Bakery. Next.js (App Router, TypeScript) +
Tailwind CSS + Supabase (banco de dados, autenticação e storage de fotos).

## Rodando localmente

Pré-requisitos: Node.js 20+.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Para simular o build de produção:

```bash
npm run build
npm run start
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

| Variável | Para que serve |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase (Settings → API). Pública, pode ir no client. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave anon/publishable do Supabase (Settings → API). Pública, protegida pelas políticas de RLS do banco. |
| `ADMIN_EMAILS` | Lista de e-mails autorizados a entrar em `/admin`, separados por vírgula (ex: `dono@rootsbakery.com`). Enquanto vazia, qualquer e-mail que fizer login vê a tela "aguardando liberação de acesso" em vez do painel. |

`.env.local` já está preenchido neste checkout com a URL e a chave anon do projeto Supabase
real da Roots Bakery (`ewmpqpgdjsggelqhcpii`) — ele **não é commitado** (está no `.gitignore`).
`ADMIN_EMAILS` está vazio de propósito: quem for configurar o deploy final deve preencher com
o(s) e-mail(s) do dono da padaria.

## Autenticação do admin

Login é feito por **magic link** (Supabase Auth, `signInWithOtp`) em `/admin/login` — não existe
senha em nenhum lugar do código. Depois de clicar no link do e-mail, a rota
`src/app/auth/callback/route.ts` troca o código pela sessão e redireciona para `/admin`.

A autorização de quem pode realmente usar o painel é feita comparando o e-mail da sessão contra
a variável de ambiente `ADMIN_EMAILS` (ver `src/lib/admin.ts`), checada no layout
`src/app/admin/(dashboard)/layout.tsx` antes de renderizar qualquer página de `/admin/*`.

**Decisão de implementação:** o prompt original deixava em aberto usar uma tabela `admin_emails`
no banco (com RLS) ou a variável de ambiente — e indicava preferência pela env var. Fui por esse
caminho: é mais simples, não exige policy adicional no Supabase, e para uma padaria com 1-2
administradores não há necessidade de gerenciar isso via banco nesta fase. Nenhuma tabela
`admin_emails` foi criada.

## Estrutura de rotas

**Público** (`src/app/(public)/`, sem login):
- `/` — vitrine com cardápio da semana, botão de pedido, WhatsApp e seção "Sobre"
- `/pedido` — carrinho, escolha de horário de retirada e confirmação via WhatsApp
- `/cadastro` — cadastro de cliente (nome, WhatsApp, e-mail)
- `/feedback` — avaliação de 1 a 5 estrelas + comentário

**Admin** (`src/app/admin/`, login obrigatório):
- `/admin/login` — magic link
- `/admin` — dashboard (pedidos do dia/semana, produtos mais pedidos, clientes novos)
- `/admin/cardapio` — CRUD de produtos, com upload de foto para o Supabase Storage
- `/admin/pedidos` — lista de pedidos, marcar como retirado/cancelado
- `/admin/clientes` — lista com busca + cadastro manual (reaproveita o formulário de `/cadastro`)
- `/admin/configuracoes` — horário de retirada, WhatsApp do negócio, endereço, Instagram, texto
  "Sobre"

## Banco de dados (Supabase)

O schema (`produtos`, `clientes`, `pedidos`, `feedbacks`, `settings`) já existia no projeto
Supabase antes desta implementação e não foi alterado. Os tipos TypeScript em
`src/types/database.ts` foram gerados a partir do schema remoto real via MCP do Supabase.

A única mudança feita no projeto Supabase durante esta implementação foi criar o bucket de
Storage público `produtos` (para as fotos dos produtos) com políticas de leitura pública e
escrita restrita a usuários autenticados — necessário para o upload de foto em
`/admin/cardapio`. Se o upload não for usado, o campo "Foto" também aceita colar uma URL direta.

## Outras decisões tomadas durante a implementação

- **Fuso horário da retirada:** o horário escolhido em `/pedido` é enviado ao banco com offset
  fixo `-03:00` (horário de Brasília, sem horário de verão desde 2019), e a listagem em
  `/admin/pedidos` exibe tudo convertido para `America/Sao_Paulo`. Isso evita que o pedido fique
  gravado com 3h de diferença caso o servidor rode em UTC (comum em hospedagem serverless).
- **Dashboard "hoje/semana"** (`/admin`) também usa `America/Sao_Paulo` para decidir onde começa
  o dia/semana, pelo mesmo motivo.
- **Next.js 16 renomeou `middleware.ts` para `proxy.ts`** (função exportada precisa se chamar
  `proxy`, não `middleware`) — o arquivo está em `src/proxy.ts`, responsável por manter a sessão
  do Supabase Auth renovada a cada request.
- **Fotos usam `<img>` em vez de `next/image`:** como as URLs de foto podem vir de qualquer
  origem (Supabase Storage ou uma URL colada manualmente em Configurações/Cardápio),
  `next/image` exigiria uma lista fixa de domínios permitidos. Para não travar o upload com uma
  URL de domínio não previsto, optei por `<img>` simples nesta fase.
- **Sem tabela `admin_emails`** — ver seção "Autenticação do admin" acima.

## Checklist para ir ao ar

- [ ] Conectar o repositório ao Vercel e configurar lá as mesmas variáveis de `.env.local`
      (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ADMIN_EMAILS`)
- [ ] Preencher `ADMIN_EMAILS` com o e-mail real do dono da padaria (hoje está vazio de propósito)
- [ ] Em **Configurações** (`/admin/configuracoes`), preencher os dados reais: WhatsApp do
      negócio, endereço, Instagram, horário de retirada e o texto "Sobre a Roots Bakery"
      (hoje tudo aparece como placeholder "[...em breve]" na home)
- [ ] Em **Cardápio** (`/admin/cardapio`), cadastrar os produtos reais da semana com fotos
- [ ] No Supabase, em Authentication → URL Configuration, adicionar a URL de produção (Vercel)
      às Redirect URLs permitidas, para o magic link funcionar em produção (hoje só localhost
      funciona em dev)
- [ ] Conferir se o fuso horário do projeto Supabase não introduz inconsistência adicional além
      da já tratada no código (ver "Outras decisões tomadas")

## O que NÃO foi implementado nesta fase (por escopo)

Financeiro detalhado, disparo de e-mail em massa, e listagem/resposta de feedback no admin —
tudo isso fica para as próximas fases, conforme combinado.
