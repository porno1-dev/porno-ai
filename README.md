# PORNO.IA

Frontend estático inicial para GitHub Pages.

## Estrutura
- `index.html`: catálogo e página inicial.
- `styles.css`: identidade visual responsiva.
- `app.js`: interações locais e confirmação de idade apenas visual.
- `adm/index.html`: placeholder do painel administrativo.

## Publicação no GitHub Pages
1. Abra Settings → Pages no repositório.
2. Em Build and deployment, selecione Deploy from a branch.
3. Selecione a branch `main` e a pasta `/(root)`.
4. Salve e aguarde a URL publicada.

## Próximos passos
Conectar Supabase, configurar autenticação real, RLS, storage privado e Edge Functions. Não colocar chaves secretas no frontend. A confirmação de idade atual é apenas visual e não é uma verificação legal.

O catálogo deve usar integrações autorizadas, links de origem e metadados permitidos; não baixar ou redistribuir mídia sem direitos e autorização.
