const products = [
    {
        id: 1,
        name: "1 Spot",
        price: 99.99,
        image:
            "https://image.iggm.com/web/image/monopolygo/400_111.png",
        description:
            "1 spot service"
    },
    {
        id: 2,
        name: "2 Spots",
        price: 99.99,
        image:
            "https://files.mmopixel.com/cdn-cgi/image/format=auto/2/efedca34ab574248a73d6edf14539998.png?x-oss-process=image/resize,m_lfit,l_300",
        description:
            "2 spots service"
    },
    {
        id: 3,
        name: "3 Spots",
        price: 99.99,
        image:
            "https://assets.mmoexp.com/images/202503/5e11e437cf4b21cfdf8ddae4d449e0b0b7785911.png",
        description:
            "3 spots service"
    },
    {
        id: 4,
        name: "4 Spots",
        price: 99.99,
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkca6AN-tYf_6JwNptzHhXF2ygILCepZh7Mg&s",
        description:
            "4 spots service"
    }
];
export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}