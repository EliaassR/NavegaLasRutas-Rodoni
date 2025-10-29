const PRODUCTS = [
  { id: 1, title: "Figura Dragón", price: 4500, category: "figuras", img: "/img/dragon.png", description: "Figura 3D de dragón, 12cm, PLA premium." },
  { id: 2, title: "Figura Caballero", price: 5200, category: "figuras", img: "/img/knight.png", description: "Caballero medieval 10cm, detalles finos." },
  { id: 3, title: "Base circular 80mm", price: 900, category: "accesorios", img: "/img/base.png", description: "Base para miniaturas, texturizada." },
  { id: 4, title: "Soporte expositor", price: 1500, category: "accesorios", img: "/img/stand.png", description: "Soporte acrílico para vitrinas." },
  { id: 5, title: "Figura Alien", price: 6100, category: "figuras", img: "/img/alien.png", description: "Alien 14cm, acabado mate." },
];

export const getProducts = () =>
  new Promise((resolve) => setTimeout(() => resolve(PRODUCTS), 500));

export const getProductById = (id) =>
  new Promise((resolve) =>
    setTimeout(() => resolve(PRODUCTS.find(p => p.id === Number(id))), 500)
  );
