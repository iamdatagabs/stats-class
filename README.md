# A Meta é o Método

Landing page institucional dos cursos de formação científica da **Morgenstern Passos**.

> A ciência começa com uma pergunta. O método nos ajuda a encontrar respostas.

## Stack
- HTML5 semântico
- CSS3 responsivo
- JavaScript vanilla
- Netlify para hospedagem e deploy contínuo

## Estrutura
```text
.
├── index.html
├── css/style.css
├── js/main.js
├── netlify.toml
└── README.md
```

## Configurar formulários
Edite o objeto `FORM_LINKS` em `js/main.js`:
- `estatistica`: lista de espera de Estatística para NÃO Estatísticos;
- `probabilidade`: lista de interesse de A arte da incerteza;
- `prato`: lista de interesse de Do Prato ao Paper.

Enquanto os endereços estiverem vazios, os botões informam que o formulário ainda não foi conectado.

## Publicação no Netlify
1. Acesse **Add new site → Import an existing project**.
2. Conecte o GitHub e selecione `iamdatagabs/stats-class`.
3. Branch de produção: `main`.
4. Build command: vazio.
5. Publish directory: `.`.
6. Confirme o deploy.

Cada push na branch `main` dispara um novo deploy.

## Antes do lançamento
- [ ] Inserir os links reais dos formulários.
- [ ] Substituir os monogramas temporários pelas fotografias autorizadas dos professores.
- [ ] Revisar as biografias.
- [ ] Completar a programação de Do Prato ao Paper.
- [ ] Adicionar domínio próprio, se desejado.
- [ ] Testar links e experiência em dispositivos móveis.

## Licença
MIT — consulte o arquivo [LICENSE](LICENSE).
