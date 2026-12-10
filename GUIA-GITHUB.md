# Publicar o site pelo GitHub, no seu domínio

Este site está preparado para ser publicado pelo GitHub Pages. O arquivo
`.github/workflows/deploy-pages.yml` faz isso sozinho: cada alteração enviada ao
repositório gera a versão final do site e a publica.

O domínio configurado é **jamileoliveira.com** (arquivo `public/CNAME`).

## 1. Enviar o código para o GitHub (dentro do Lovable)

1. Abra **Project settings → Git**.
2. Conecte sua conta do GitHub e crie o repositório deste projeto.
3. O repositório é criado novo e privado; o conteúdo é enviado automaticamente.
   Ele fica em `github.com/jamilleoliveirah/nome-do-repositorio`.

## 2. Ativar a publicação no GitHub

1. No repositório, abra **Settings → Pages**.
2. Em **Source**, escolha **GitHub Actions**.
3. Abra a aba **Actions**: a publicação roda a cada envio.

## 3. Apontar o domínio

No GitHub, em **Settings → Pages → Custom domain**, confirme `jamileoliveira.com`
e marque **Enforce HTTPS**.

Depois, no provedor onde o domínio foi comprado, adicione:

| Tipo   | Nome  | Valor                          |
| ------ | ----- | ------------------------------ |
| A      | @     | 185.199.108.153                |
| A      | @     | 185.199.109.153                |
| A      | @     | 185.199.110.153                |
| A      | @     | 185.199.111.153                |
| CNAME  | www   | jamilleoliveirah.github.io     |

O certificado HTTPS é emitido pelo GitHub quando os registros acima já estão no ar.

## 4. Publicar de um subendereço (opcional)

Se o site ficar em `jamilleoliveirah.github.io/nome-do-repositorio`, defina a variável
`VITE_BASE` como `/nome-do-repositorio/` na etapa de build do workflow. Sem ela, o
site é publicado na raiz — que é o caso de um domínio próprio.

## Observações

- As imagens do site hoje estão dentro do projeto; nenhuma depende do Lovable.
- O site continua editável aqui. Cada mudança sincronizada com o GitHub republica.
- A prévia que aparece ao compartilhar o link (WhatsApp, Instagram) usa
  `public/og-image.jpg`. Se o site ficar em subendereço, troque
  `https://jamileoliveira.com/og-image.jpg` em `index.html` pelo endereço completo.
- Se o endereço final for outro, ajuste `public/CNAME` e o campo **Custom domain**.
