# ImageTo3D Studio (Protótipo Local)

Protótipo visual construído com **Next.js + TypeScript + TailwindCSS + React Three Fiber** para simular a geração de assets 3D a partir de imagem.

> Sem backend real, sem banco de dados, sem autenticação e sem APIs externas.

## Funcionalidades

- Landing page em estilo SaaS escuro/premium.
- Upload de imagem com preview local.
- Pipeline simulado com etapas:
  - Upload received
  - Analyzing image
  - Generating mesh
  - Applying texture
  - Optimizing asset
  - Complete
- Preview 3D mockado (objeto simples) via Three.js/R3F.
- Botões mockados de download (GLB, OBJ, Texture).

## Rodando localmente

1. Instale dependências:

```bash
npm install
```

2. Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

3. Acesse:

- http://localhost:3000

## Observações

- Este projeto é apenas para demonstração visual.
- Os downloads são botões mockados.
- O “modelo 3D gerado” é um placeholder de visualização.
