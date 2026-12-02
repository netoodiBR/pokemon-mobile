# Poké Sorteio ------- Pokémon Aleatório

Aplicativo mobile. O objetivo é consultar a PokéAPI e apresentar Pokémon aleatórios (IDs de 1 a 100), com imagem, nome e peso em quilogramas.

## Tecnologias

- Ionic 8
- Angular 19 com NgModules (sem componentes standalone)
- TypeScript, HTML e SCSS
- HttpClient, RxJS (Observable e subscribe)
- PokéAPI REST

## Funcionalidades

- **Pokémon Aleatório:** botão “Buscar Pokémon” para consultar um Pokémon aleatório.
- **Outro Pokémon Aleatório:** botão “Buscar Outro Pokémon”, com consulta e dados independentes da primeira tela.
- Navegação por abas inferiores, indicador de carregamento, tratamento de erros e conversão do peso de hectogramas para quilogramas (`weight / 10`).
- O sorteio é feito a cada clique; por ser aleatório, um mesmo Pokémon pode sair novamente.

## Como instalar e executar

Pré-requisitos: Node.js 22 LTS (22.12 ou superior), npm e conexão com a internet.

Na pasta do projeto, onde está o `package.json`, execute:

```bash
npm install
npm start
```

Abra `http://localhost:4200` no navegador. Para visualizar no formato de celular, use o modo responsivo das ferramentas de desenvolvedor do navegador.

Se preferir utilizar a CLI do Ionic:

```bash
npx @ionic/cli serve
```

Para gerar a versão de produção:

```bash
npm run build
```

## Organização

```text
src/app/
├── home/             # Primeira tela
├── outro-pokemon/    # Segunda tela
├── tabs/             # Navegação entre as telas
├── models/           # Interface TypeScript do Pokémon
├── services/         # Consulta HTTP à PokéAPI e sorteio de ID
├── app.component.ts
├── app-routing.module.ts
└── app.module.ts
```

Endpoint: `GET https://pokeapi.co/api/v2/pokemon/{id}`.

O serviço retorna um `Observable<Pokemon>`. Cada página utiliza `subscribe()` para armazenar sua própria resposta e `finalize()` para encerrar o carregamento em caso de sucesso ou erro.

## Roteiro de teste manual

1. Abra o aplicativo e confirme que aparecem duas abas na parte inferior.
2. Na primeira aba, clique em “Buscar Pokémon” e confira a imagem, o nome e o peso em kg.
3. Realize várias buscas e verifique que os IDs ficam entre 1 e 100.
4. Vá para a segunda aba e confirme que ela possui seu próprio estado. Clique em “Buscar Outro Pokémon” e observe os dados retornados.
5. Volte à primeira aba e verifique que a busca na segunda não sobrescreveu seus dados.
6. Para observar o carregamento, use a opção de rede lenta das ferramentas de desenvolvedor do navegador.
7. Com o aplicativo já aberto, desative a rede e faça outra busca. Verifique a mensagem de erro; reative a rede e tente novamente.
8. Confira que a aplicação continua legível no modo responsivo para celulares.

## Solução de problemas

Caso o aplicativo apresente uma tela branca ao iniciar,
verifique se as dependências estão instaladas corretamente.

Limpe o cache do Angular:

```bash
npx ng cache clean
```

Execute novamente:

```bash
npm start
```

## API

[Documentação da PokéAPI](https://pokeapi.co/docs/v2#pokemon)
