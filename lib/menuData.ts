export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image?: string
  isVeg: boolean
}

export interface MenuCategory {
  id: string
  name: string
  icon: string
  items: MenuItem[]
}

export const menuData: MenuCategory[] = [
  {
    id: 'veg-meals',
    name: 'Veg Meals',
    icon: '🥗',
    items: [
      {
        id: 'veg-meal-1',
        name: 'Paneer Tikka Masala',
        description: 'Soft paneer cheese in a creamy tomato-based sauce with aromatic spices',
        price: 280,
        category: 'veg-meals',
        isVeg: true,
      },
      {
        id: 'veg-meal-2',
        name: 'Chana Masala',
        description: 'Chickpeas cooked in an onion and tomato base with traditional spices',
        price: 200,
        category: 'veg-meals',
        isVeg: true,
      },
      {
        id: 'veg-meal-3',
        name: 'Mixed Vegetable Curry',
        description: 'Assorted vegetables in a light and flavorful curry sauce',
        price: 220,
        category: 'veg-meals',
        isVeg: true,
      },
      {
        id: 'veg-meal-4',
        name: 'Dal Makhani',
        description: 'Creamy lentil curry cooked with butter and spices',
        price: 240,
        category: 'veg-meals',
        isVeg: true,
      },
      {
        id: 'veg-meal-5',
        name: 'Aloo Gobi',
        description: 'Potatoes and cauliflower with turmeric and cumin',
        price: 180,
        category: 'veg-meals',
        isVeg: true,
      },
    ],
  },
  {
    id: 'chicken',
    name: 'Chicken',
    icon: '🍗',
    items: [
      {
        id: 'chicken-1',
        name: 'Chicken Tikka Masala',
        description: 'Tender chicken in a rich, aromatic creamy sauce',
        price: 350,
        category: 'chicken',
        isVeg: false,
      },
      {
        id: 'chicken-2',
        name: 'Tandoori Chicken',
        description: 'Marinated chicken grilled in our traditional tandoor oven',
        price: 320,
        category: 'chicken',
        isVeg: false,
      },
      {
        id: 'chicken-3',
        name: 'Butter Chicken',
        description: 'Succulent chicken pieces in a smooth butter and tomato sauce',
        price: 340,
        category: 'chicken',
        isVeg: false,
      },
      {
        id: 'chicken-4',
        name: 'Chicken Curry',
        description: 'Authentic chicken curry with traditional spices and herbs',
        price: 300,
        category: 'chicken',
        isVeg: false,
      },
      {
        id: 'chicken-5',
        name: 'Chicken Biryani Rice',
        description: 'Basmati rice with marinated chicken and fragrant spices',
        price: 380,
        category: 'chicken',
        isVeg: false,
      },
    ],
  },
  {
    id: 'biryani',
    name: 'Biryani',
    icon: '🍚',
    items: [
      {
        id: 'biryani-1',
        name: 'Hyderabadi Biryani',
        description: 'Traditional biryani with slow-cooked meat and fragrant rice',
        price: 400,
        category: 'biryani',
        isVeg: false,
      },
      {
        id: 'biryani-2',
        name: 'Mutton Biryani',
        description: 'Tender mutton layered with fragrant basmati rice',
        price: 420,
        category: 'biryani',
        isVeg: false,
      },
      {
        id: 'biryani-3',
        name: 'Paneer Biryani',
        description: 'Cottage cheese with aromatic rice and traditional spices',
        price: 340,
        category: 'biryani',
        isVeg: true,
      },
      {
        id: 'biryani-4',
        name: 'Vegetable Biryani',
        description: 'Mixed vegetables with fragrant biryani rice',
        price: 300,
        category: 'biryani',
        isVeg: true,
      },
      {
        id: 'biryani-5',
        name: 'Egg Biryani',
        description: 'Soft-boiled eggs layered with aromatic rice',
        price: 320,
        category: 'biryani',
        isVeg: true,
      },
    ],
  },
  {
    id: 'tiffins',
    name: 'Tiffins',
    icon: '🥘',
    items: [
      {
        id: 'tiffin-1',
        name: 'Masala Dosa',
        description: 'Crispy rice crepe with spiced potato filling and sambar',
        price: 150,
        category: 'tiffins',
        isVeg: true,
      },
      {
        id: 'tiffin-2',
        name: 'Idli & Sambar',
        description: 'Steamed rice cakes with spiced lentil curry',
        price: 120,
        category: 'tiffins',
        isVeg: true,
      },
      {
        id: 'tiffin-3',
        name: 'Vada Pav',
        description: 'Spiced potato fritter inside a bread roll',
        price: 80,
        category: 'tiffins',
        isVeg: true,
      },
      {
        id: 'tiffin-4',
        name: 'Upma',
        description: 'Savory semolina dish with vegetables and spices',
        price: 100,
        category: 'tiffins',
        isVeg: true,
      },
      {
        id: 'tiffin-5',
        name: 'Rava Dosa',
        description: 'Crispy semolina crepe with onion and green chili',
        price: 160,
        category: 'tiffins',
        isVeg: true,
      },
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    icon: '🥤',
    items: [
      {
        id: 'drink-1',
        name: 'Mango Lassi',
        description: 'Refreshing yogurt drink with fresh mango pulp',
        price: 80,
        category: 'drinks',
        isVeg: true,
      },
      {
        id: 'drink-2',
        name: 'Sweet Lassi',
        description: 'Traditional yogurt drink with sweetness and spices',
        price: 60,
        category: 'drinks',
        isVeg: true,
      },
      {
        id: 'drink-3',
        name: 'Masala Chai',
        description: 'Aromatic Indian tea with spices and milk',
        price: 40,
        category: 'drinks',
        isVeg: true,
      },
      {
        id: 'drink-4',
        name: 'Fresh Lemon Juice',
        description: 'Fresh lime juice with mint and special spices',
        price: 50,
        category: 'drinks',
        isVeg: true,
      },
      {
        id: 'drink-5',
        name: 'Sugarcane Juice',
        description: 'Fresh sugarcane juice with lemon and ginger',
        price: 70,
        category: 'drinks',
        isVeg: true,
      },
    ],
  },
]
