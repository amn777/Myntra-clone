export const products = [
  { id: 1, brand: "H&M", desc: "Floral Wrap Midi Dress", emoji: "👗", price: 1299, old: 2999, off: 57, bg: "#fce4f3", rating: 4.3, count: "2.1k", category: "Women", subcategory: "Dresses", sizes: ["XS", "S", "M", "L", "XL"], colors: ["Pink", "White", "Blue"] },
  { id: 2, brand: "Nike", desc: "Air Max 270 Sneakers", emoji: "👟", price: 5999, old: 8999, off: 33, bg: "#e3f2fd", rating: 4.6, count: "5.4k", category: "Men", subcategory: "Footwear", sizes: ["6", "7", "8", "9", "10", "11"], colors: ["White", "Black", "Red"] },
  { id: 3, brand: "Zara", desc: "Slim Fit Chino Pants", emoji: "👖", price: 2499, old: 4999, off: 50, bg: "#f3e5f5", rating: 4.1, count: "890", category: "Men", subcategory: "Bottoms", sizes: ["28", "30", "32", "34", "36"], colors: ["Beige", "Navy", "Olive"] },
  { id: 4, brand: "Mango", desc: "Premium Leather Tote Bag", emoji: "👜", price: 3799, old: 6999, off: 46, bg: "#fff3e0", rating: 4.5, count: "1.2k", category: "Women", subcategory: "Bags", sizes: ["One Size"], colors: ["Brown", "Black", "Tan"] },
  { id: 5, brand: "Puma", desc: "Windbreaker Sports Jacket", emoji: "🧥", price: 3299, old: 5499, off: 40, bg: "#e8f5e9", rating: 4.4, count: "3.3k", category: "Men", subcategory: "Jackets", sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Black", "Blue", "Green"] },
  { id: 6, brand: "Levi's", desc: "501 Original Fit Jeans", emoji: "👕", price: 4499, old: 7999, off: 44, bg: "#e0f7fa", rating: 4.7, count: "8.9k", category: "Men", subcategory: "Bottoms", sizes: ["28", "30", "32", "34", "36"], colors: ["Blue", "Black", "Grey"] },
  { id: 7, brand: "Fossil", desc: "Gen 5E Smartwatch", emoji: "⌚", price: 12999, old: 19999, off: 35, bg: "#fbe9e7", rating: 4.5, count: "1.8k", category: "Accessories", subcategory: "Watches", sizes: ["One Size"], colors: ["Silver", "Gold", "Black"] },
  { id: 8, brand: "MAC", desc: "Matte Lipstick Ruby Red", emoji: "💄", price: 1699, old: 2499, off: 32, bg: "#fce4f3", rating: 4.2, count: "4.5k", category: "Beauty", subcategory: "Makeup", sizes: ["One Size"], colors: ["Ruby Woo", "Russian Red", "Velvet Teddy"] },
  { id: 9, brand: "Adidas", desc: "Ultraboost 22 Running Shoes", emoji: "👟", price: 7999, old: 12999, off: 38, bg: "#f1f8e9", rating: 4.8, count: "6.2k", category: "Men", subcategory: "Footwear", sizes: ["6", "7", "8", "9", "10", "11"], colors: ["White", "Black", "Grey"] },
  { id: 10, brand: "Forever 21", desc: "Ribbed Crop Top", emoji: "👚", price: 799, old: 1499, off: 47, bg: "#fff8e1", rating: 3.9, count: "3.1k", category: "Women", subcategory: "Tops", sizes: ["XS", "S", "M", "L"], colors: ["White", "Black", "Pink", "Yellow"] },
  { id: 11, brand: "Raymond", desc: "Formal Blazer Slim Fit", emoji: "🥼", price: 6999, old: 12999, off: 46, bg: "#e8eaf6", rating: 4.6, count: "780", category: "Men", subcategory: "Formal", sizes: ["38", "40", "42", "44", "46"], colors: ["Navy", "Charcoal", "Black"] },
  { id: 12, brand: "Lakme", desc: "9-to-5 Foundation SPF 25", emoji: "🧴", price: 549, old: 799, off: 31, bg: "#fce4f3", rating: 4.1, count: "9.8k", category: "Beauty", subcategory: "Skincare", sizes: ["One Size"], colors: ["Ivory", "Beige", "Sand"] },
  { id: 13, brand: "Aurelia", desc: "Anarkali Kurta with Palazzo", emoji: "👘", price: 2199, old: 3999, off: 45, bg: "#fff3e0", rating: 4.4, count: "2.3k", category: "Women", subcategory: "Ethnic", sizes: ["XS", "S", "M", "L", "XL", "XXL"], colors: ["Red", "Blue", "Green", "Yellow"] },
  { id: 14, brand: "Skybags", desc: "Unisex Laptop Backpack 30L", emoji: "🎒", price: 1899, old: 3499, off: 46, bg: "#e3f2fd", rating: 4.3, count: "4.1k", category: "Accessories", subcategory: "Bags", sizes: ["One Size"], colors: ["Black", "Blue", "Grey"] },
  { id: 15, brand: "Woodland", desc: "Waterproof Hiking Boots", emoji: "🥾", price: 4999, old: 7999, off: 37, bg: "#efebe9", rating: 4.5, count: "1.5k", category: "Men", subcategory: "Footwear", sizes: ["6", "7", "8", "9", "10", "11"], colors: ["Brown", "Tan", "Black"] },
  { id: 16, brand: "Global Desi", desc: "Printed Maxi Skirt", emoji: "👗", price: 1399, old: 2799, off: 50, bg: "#fce4f3", rating: 4.0, count: "1.1k", category: "Women", subcategory: "Bottoms", sizes: ["XS", "S", "M", "L", "XL"], colors: ["Multicolor", "Blue", "Pink"] }
];

export const categories = [
  { label: "Dresses", emoji: "👗", bg: "#fce4f3", filter: "Dresses" },
  { label: "Footwear", emoji: "👟", bg: "#e3f2fd", filter: "Footwear" },
  { label: "Bags", emoji: "👜", bg: "#f3e5f5", filter: "Bags" },
  { label: "Tops", emoji: "👕", bg: "#e8f5e9", filter: "Tops" },
  { label: "Jackets", emoji: "🧥", bg: "#fff8e1", filter: "Jackets" },
  { label: "Beauty", emoji: "💄", bg: "#fbe9e7", filter: "Beauty" },
  { label: "Watches", emoji: "⌚", bg: "#e0f7fa", filter: "Watches" },
  { label: "Ethnic", emoji: "👘", bg: "#fff3e0", filter: "Ethnic" }
];

export const banners = [
  { label: "Limited Offer", title: "End of Season Sale", sub: "Up to 80% off on top brands", emoji: "🛍️", bg: "linear-gradient(135deg, #101827 0%, #1d3557 55%, #ff3f6c 100%)" },
  { label: "New Arrivals", title: "Summer Collection 2026", sub: "Fresh styles just dropped", emoji: "☀️", bg: "linear-gradient(135deg, #ff3f6c 0%, #ff7a59 100%)" },
  { label: "Exclusive", title: "Premium Brands", sub: "Zara, H&M, Mango and more", emoji: "✨", bg: "linear-gradient(135deg, #1f2937 0%, #6d28d9 100%)" }
];
