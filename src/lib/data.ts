import { Product } from "@/components/ProductCard";

export const PRODUCTS_DATA: Product[] = [
  // Mens
  { id: 1, title: "AK TECH MAX RUNNER", price: 12999, rating: 4.8, category: "Mens", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "URBAN UTILITY JACKET", price: 5499, rating: 4.5, category: "Mens", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "MENS GRAPHIC TEE", price: 1299, rating: 4.3, category: "Mens", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop" },
  { id: 4, title: "OVERSIZED HOODIE", price: 2499, rating: 4.7, category: "Mens", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" },
  { id: 5, title: "CARGO PANTS V2", price: 3499, rating: 4.6, category: "Mens", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop" },
  { id: 6, title: "MENS DENIM SHIRT", price: 2999, rating: 4.4, category: "Mens", image: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?q=80&w=800&auto=format&fit=crop" },

  // Womens
  { id: 7, title: "WOMENS CROPPED HOODIE", price: 2199, rating: 4.8, category: "Womens", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" },
  { id: 8, title: "NEON PLEATED SKIRT", price: 1899, rating: 4.5, category: "Womens", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" },
  { id: 9, title: "WOMENS UTILITY VEST", price: 3499, rating: 4.2, category: "Womens", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop" },
  { id: 10, title: "FLORAL SUMMER DRESS", price: 2999, rating: 4.9, category: "Womens", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop" },
  { id: 11, title: "CHUNKY PLATFORMS", price: 4999, rating: 4.6, category: "Womens", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop" },
  { id: 12, title: "WOMENS HIGH WAIST JEANS", price: 2499, rating: 4.7, category: "Womens", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop" },

  // Kids
  { id: 13, title: "KIDS BLOCK TEE", price: 999, rating: 4.9, category: "Kids", image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3db8?q=80&w=800&auto=format&fit=crop" },
  { id: 14, title: "MINI SNEAKERS V1", price: 3499, rating: 4.8, category: "Kids", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop" },
  { id: 15, title: "KIDS DENIM JACKET", price: 1999, rating: 4.5, category: "Kids", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=800&auto=format&fit=crop" },
  { id: 16, title: "PLAYTIME SHORTS SET", price: 1299, rating: 4.7, category: "Kids", image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop" },
  { id: 17, title: "KIDS BEANIE", price: 499, rating: 4.6, category: "Kids", image: "https://images.unsplash.com/photo-1618354691438-25af04ea84b9?q=80&w=800&auto=format&fit=crop" },
  { id: 18, title: "SUPERHERO PAJAMAS", price: 1499, rating: 4.9, category: "Kids", image: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=800&auto=format&fit=crop" },

  // Shoes
  { id: 19, title: "STREETWEAR SNEAKERS V2", price: 8999, rating: 4.4, category: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop" },
  { id: 20, title: "NEO CHUNKY BOOTS", price: 12499, rating: 4.7, category: "Shoes", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=800&auto=format&fit=crop" },
  { id: 21, title: "CLASSIC CANVAS", price: 2999, rating: 4.3, category: "Shoes", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop" },
  { id: 22, title: "AK TECH SLIDERS", price: 1499, rating: 4.5, category: "Shoes", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?q=80&w=800&auto=format&fit=crop" },
  { id: 23, title: "RUNNING PRO X", price: 9999, rating: 4.9, category: "Shoes", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=800&auto=format&fit=crop" },
  { id: 24, title: "HIGH TOP LEATHER", price: 8499, rating: 4.6, category: "Shoes", image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop" },

  // Wedding
  { id: 25, title: "WEDDING NEON BLAZER", price: 15999, rating: 5.0, category: "Wedding", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop" },
  { id: 26, title: "CLASSIC MEN'S TUX", price: 22999, rating: 4.8, category: "Wedding", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop" },
  { id: 27, title: "BRIDAL GOWN V1", price: 35000, rating: 4.9, category: "Wedding", image: "https://images.unsplash.com/photo-1518104593124-ac2e82a5eb9d?q=80&w=800&auto=format&fit=crop" },
  { id: 28, title: "BRIDESMAID DRESS", price: 8999, rating: 4.5, category: "Wedding", image: "https://images.unsplash.com/photo-1518104593124-ac2e82a5eb9d?q=80&w=800&auto=format&fit=crop" },
  { id: 29, title: "WEDDING BOUTONNIERE", price: 999, rating: 4.7, category: "Wedding", image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop" },
  { id: 30, title: "LEATHER OXFORDS", price: 6999, rating: 4.8, category: "Wedding", image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=800&auto=format&fit=crop" },

  // Couples
  { id: 31, title: "COUPLES MATCHING HOODIE", price: 6999, rating: 4.7, category: "Couples", image: "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?q=80&w=800&auto=format&fit=crop" },
  { id: 32, title: "HIS & HERS WATCHES", price: 18999, rating: 4.9, category: "Couples", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop" },
  { id: 33, title: "COUPLES SLEEPWEAR", price: 4500, rating: 4.5, category: "Couples", image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop" },
  { id: 34, title: "MATCHING SNEAKERS KIT", price: 14500, rating: 4.8, category: "Couples", image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?q=80&w=800&auto=format&fit=crop" },
  { id: 35, title: "KING & QUEEN TEES", price: 1999, rating: 4.4, category: "Couples", image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=800&auto=format&fit=crop" },
  { id: 36, title: "COUPLES BRACELETS", price: 1299, rating: 4.6, category: "Couples", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" },

  // Apparel
  { id: 37, title: "VINTAGE WASH TEE", price: 1299, rating: 4.4, category: "Apparel", image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3db8?q=80&w=800&auto=format&fit=crop" },
  { id: 38, title: "ESSENTIAL SWEATPANTS", price: 2499, rating: 4.8, category: "Apparel", image: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=800&auto=format&fit=crop" },
  { id: 39, title: "OVERSIZED FLANNEL", price: 1899, rating: 4.5, category: "Apparel", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=800&auto=format&fit=crop" },
  { id: 40, title: "TRACK SUIT SET", price: 5499, rating: 4.6, category: "Apparel", image: "https://images.unsplash.com/photo-1552062837-58fbcdab2e3e?q=80&w=800&auto=format&fit=crop" },
  { id: 41, title: "CROP TOP V1", price: 999, rating: 4.2, category: "Apparel", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop" },
  { id: 42, title: "TURTLENECK SWEATER", price: 2999, rating: 4.7, category: "Apparel", image: "https://images.unsplash.com/photo-1588145290611-37d4cd1231df?q=80&w=800&auto=format&fit=crop" },

  // Accessories
  { id: 43, title: "CYBER SHADES V2", price: 1999, rating: 4.2, category: "Accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop" },
  { id: 44, title: "HOLOGRAPHIC TOTE", price: 2499, rating: 4.6, category: "Accessories", image: "https://images.unsplash.com/photo-1597585573427-b67db4790a1e?q=80&w=800&auto=format&fit=crop" },
  { id: 45, title: "LEATHER WALLET", price: 1499, rating: 4.8, category: "Accessories", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop" },
  { id: 46, title: "AK TECH BACKPACK", price: 3999, rating: 4.7, category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop" },
  { id: 47, title: "SILVER CHAIN", price: 899, rating: 4.3, category: "Accessories", image: "https://images.unsplash.com/photo-1599643478514-4a1103eaed0c?q=80&w=800&auto=format&fit=crop" },
  { id: 48, title: "NEO BUCKET HAT", price: 1299, rating: 4.5, category: "Accessories", image: "https://images.unsplash.com/photo-1618354691438-25af04ea84b9?q=80&w=800&auto=format&fit=crop" },

  // Limited Edition
  { id: 49, title: "LIMITED NEON SERIES", price: 29999, rating: 5.0, category: "Limited Edition", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop" },
  { id: 50, title: "AK TECH GOLD WATCH", price: 45000, rating: 4.9, category: "Limited Edition", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=800&auto=format&fit=crop" },
  { id: 51, title: "DIAMOND GRILLZ", price: 85000, rating: 4.8, category: "Limited Edition", image: "https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=800&auto=format&fit=crop" },
  { id: 52, title: "SPACE BOOTS V1", price: 34999, rating: 4.7, category: "Limited Edition", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=800&auto=format&fit=crop" },
  { id: 53, title: "HOLOGRAPHIC JACKET", price: 18999, rating: 4.6, category: "Limited Edition", image: "https://images.unsplash.com/photo-1552062837-58fbcdab2e3e?q=80&w=800&auto=format&fit=crop" },
  { id: 54, title: "FOUNDERS EDITION TEE", price: 9999, rating: 5.0, category: "Limited Edition", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop" },
]
