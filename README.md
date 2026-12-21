# Portfólio Miguel Manuel
Next.js 15, React 19, TypeScript e Tailwind CSS 4. Node.js 20 ou superior.

## Executar localmente
```bash
npm install
npm run dev
```
Abrir http://localhost:3000.

## Publicar na Vercel
1. Extrair o ZIP e abrir a pasta do projeto.
2. Executar `npm install` e `npm run build` para validar.
3. Criar um repositório GitHub e carregar os ficheiros da pasta (não incluir node_modules).
4. Na Vercel, selecionar Add New > Project e importar o repositório. Framework: Next.js. Manter as opções padrão e clicar Deploy.

## Personalizar
- `app/page.tsx`: textos, experiência, formação e projetos.
- `app/globals.css`: cores, tipografia e layout responsivo.
- `public/curriculo.pdf`: substituir pelo CV mais recente antes de publicar. O PDF incluído contém telefone e e-mail; confirmar que pretende torná-los públicos. A indicação do primeiro ano foi atualizada no site, mas o PDF original ainda diz «Em curso».
- Os projetos estão marcados como planeados; substituir por trabalhos reais e respetivos links quando disponíveis. Não foram inventados perfis GitHub ou LinkedIn.
- O botão de contacto abre o cliente de e-mail do visitante; não há backend nem recolha de dados.

A compilação deve ser validada após instalar dependências; não foi executada no ambiente de criação.
