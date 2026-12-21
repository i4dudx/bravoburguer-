# Bravo Burger

Cardápio digital de demonstração, aberto por QR code na mesa. A hamburgueria é fictícia, e os preços e textos são exemplos.

## Pastas

- `cardapio/`: o site. É só esta pasta que vai para a hospedagem.
  - `index.html`: página, estilos e itens (lista `ITENS`)
  - `img/`: fotos
  - `3d/`: modelos 3D e o visualizador
- `logo/`: arquivos da marca
- `ferramentas/`: scripts que deixam os modelos 3D leves para celular

## Ver no computador

```
node serve.js
```

Depois abra http://localhost:4317

## Hospedar na Vercel

Ao importar o repositório, escolha `cardapio` em **Root Directory** e **Other** em Framework Preset. Não há comando de build.

## Adicionar o 3D a outro item

1. Reduza o arquivo original com `ferramentas/reduz.mjs` e acerte cor e tamanho com `ferramentas/acabamento.mjs`.
2. Salve o modelo em `cardapio/3d/<id>.glb`, em metros e com a base no chão.
3. No item, dentro de `ITENS`, acrescente `m3d:1`.

A câmera só abre em endereço HTTPS e em celulares compatíveis.
