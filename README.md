# Kurt Editor — produção
Next.js (App Router) + TypeScript + Tailwind + GSAP/Lenis/Three.js, Supabase (banco leve), Resend opcional.
## Rodar local
`npm install && npm run dev` — sem env vars, o site roda com dados locais e o agendamento apenas registra no log.
## Variáveis (Vercel → Settings → Environment Variables)
Ver `.env.example`. Nunca commitar valores. `ADMIN_PASSWORD_HASH` = sha256 hex da senha do admin.
## Supabase
Rodar `supabase/migrations/20261217000000_schema_inicial.sql` no SQL Editor (ou `supabase db push`).
## Deploy
Vercel conectado ao GitHub: push na `main` publica. Resend: quando houver chave, preencher `RESEND_API_KEY`, `BOOKING_FROM_EMAIL`, `KURT_NOTIFICATION_EMAIL`.
