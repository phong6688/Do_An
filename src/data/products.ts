export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  subcategory: string;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  discount?: number;
  trending?: boolean;
  newArrival?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Pure black cotton men T-shirt",
    price: 250,
    image: "/assets/img/product1.png",
    category: "Men",
    subcategory: "T-Shirt",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Our men black t-shirt offers a classic fit and is made from high-quality pure cotton materials to keep you feeling and looking great.",
    discount: 25,
    newArrival: true
  },
  {
    id: 2,
    name: "Gray color cotton men T-shirt",
    price: 220,
    image: "/assets/img/product2.png",
    category: "Men",
    subcategory: "T-Shirt",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Classic gray t-shirt with premium cotton feel, perfect for everyday wear.",
    discount: 8
  },
  {
    id: 3,
    name: "Gray color cotton women T-shirt",
    price: 350,
    image: "/assets/img/product3.png",
    category: "Women",
    subcategory: "Tops",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Stylish gray t-shirt for women, designed for comfort and elegance.",
    discount: 12,
    trending: true
  },
  {
    id: 4,
    name: "Men casual check shirt",
    price: 350,
    image: "/assets/img/product26.png",
    category: "Men",
    subcategory: "Shirts",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "A versatile check shirt that works for both casual and semi-formal occasions.",
    discount: 12
  },
  {
    id: 5,
    name: "Satin silk sleeping wear",
    price: 220,
    image: "/assets/img/product5.png",
    category: "Women",
    subcategory: "Dresses",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Luxurious satin silk material for the ultimate comfort during sleep.",
    newArrival: true
  },
  {
    id: 6,
    name: "Top gorgeous woman dress",
    price: 550,
    image: "/assets/img/product6.png",
    category: "Women",
    subcategory: "Dresses",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "A stunning dress that makes a statement at any party or event.",
    trending: true
  },
  {
    id: 7,
    name: "Velvet touch women tops",
    price: 750,
    image: "/assets/img/product7.png",
    category: "Women",
    subcategory: "Tops",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Soft velvet fabric that feels amazing against the skin.",
    newArrival: true
  },
  {
    id: 8,
    name: "Pretty woman peach long dress",
    price: 290,
    image: "/assets/img/product27.png",
    category: "Women",
    subcategory: "Dresses",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Elegant peach long dress, perfect for summer evenings.",
    trending: true
  },
  {
    id: 9,
    name: "Young woman pink mini dress",
    price: 190,
    image: "/assets/img/product28.png",
    category: "Women",
    subcategory: "Dresses",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Cute and playful pink mini dress for a youthful look."
  },
  {
    id: 10,
    name: "Premium men blue denim jacket",
    price: 250,
    image: "/assets/img/product8.png",
    category: "Men",
    subcategory: "Suits",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Durable blue denim jacket that never goes out of style."
  },
  {
    id: 11,
    name: "Awesome striped casual shirt",
    price: 210,
    image: "/assets/img/product9.png",
    category: "Men",
    subcategory: "Shirts",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Classic striped shirt for a polished casual look.",
    discount: 8
  },
  {
    id: 12,
    name: "Cotton black suit for men",
    price: 450,
    image: "/assets/img/product11.png",
    category: "Men",
    subcategory: "Suits",
    rating: 4.5,
    reviews: 5,
    stock: 12,
    description: "Sharp black suit for formal events, made from breathable cotton.",
    discount: 12,
    trending: true
  }
];
