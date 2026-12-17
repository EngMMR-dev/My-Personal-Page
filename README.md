# Portfólio profissional — Matheus Marcondes Ramos

Portfólio em português, inglês e espanhol para candidaturas em engenharia, operações e digitalização. Desenvolvido com Angular, TypeScript e CSS.

## Executar localmente

Instale o Node.js 24 e abra o terminal nesta pasta.

```powershell
npm ci
npm start
```

Abra http://localhost:4200. Para gerar a versão de produção, execute `npm run build`. Os arquivos ficam em `dist/portfolio/browser`.

## Navegação

Depois das experiências, dois cards com fotos levam às páginas de competências e de projetos. Formação e idiomas, as soluções em Power Platform e os contatos ficam na página inicial.

- Início: `#/`
- Competências, habilidades e softwares em `#/competencias` (o endereço anterior `#/habilidades` também funciona)
- Projetos em destaque em `#/projetos`
- Seção da página inicial: `#/?section=conhecimentos`

O navegador mantém o histórico e permite abrir links diretamente. A navegação por hash funciona em hospedagem estática sem configuração de rotas no servidor.

## Publicar no GitHub Pages

1. Envie o repositório ao GitHub com a branch principal chamada `main`.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**.
3. Execute o workflow **Deploy to GitHub Pages** em Actions ou envie uma alteração à branch `main`.
4. Consulte o endereço exibido no ambiente `github-pages` após a conclusão.

O workflow usa o caminho fornecido pelo GitHub Pages como base do build.

## Editar o conteúdo

- `src/app/content.ts` reúne os textos da página inicial nos três idiomas.
- `src/app/skill-details.ts` reúne os textos dos cards, os atalhos dos projetos e a página de competências.
- `src/app/power-network.component.ts` define o diagrama de integrações compartilhado pela página inicial e pelo card de dados.
- `src/app/consulting.component.ts` contém o texto sobre soluções em Power Platform nos três idiomas.
- Os ícones em `public/integrations/` identificam produtos no diagrama de integração. As fontes são [Power Platform](https://github.com/jpsantoscosta/cloud-diagram-icons/tree/main/icons/microsoft/power-platform/product), [Microsoft 365](https://github.com/DamoBird365/microsoft-cloud-icons/tree/master/icons/microsoft-365) e [Power BI](https://github.com/microsoft/PowerBI-Icons).
- `src/app/python-example.ts` seleciona o trecho do projeto de diagramas de fases e aplica o destaque de sintaxe.
- `src/app/python-source.ts` contém o código do arquivo `REAL SCRIPT.py`, com as entidades HTML decodificadas. Para atualizar essa cópia após editar o arquivo original, execute `node tools/import-python-example.mjs`.
- `src/app/gallery.ts` reúne fotos e legendas das experiências e habilidades. Guarde as imagens das habilidades em `public/skills/`. Python usa a prévia do código e dispensa imagem.
- `public/gallery/` contém as fotos otimizadas para a web.
- `src/app/navigation.service.ts` controla a navegação.
- `src/app/home.component.html`, `src/app/skills.component.html` e `src/app/projects.component.html` definem as páginas.
- `src/styles.css` contém o visual responsivo e os estilos de impressão.
- `public/process.svg` contém o esquema conceitual da capa.

O botão **Currículo** abre a impressão do navegador. É possível salvar o documento como PDF no idioma selecionado.

## Revisão antes de divulgar

Confira o cargo, as descrições dos projetos, as fotos e os contatos. Acrescente resultados mensuráveis apenas quando puder divulgá-los e confirmá-los.
