export const menuItems = [
  {
    category: 'Coffee',
    name: 'Caramel Macchiato',
    description: 'Espresso, steamed milk, vanilla, and a slow caramel finish.',
    price: 'Rs. 620',
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    category: 'Coffee',
    name: 'Signature Latte',
    description: 'Velvety milk poured over rich house espresso.',
    price: 'Rs. 540',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    category: 'Tea',
    name: 'Karak Chai',
    description: 'Bold tea simmered with milk, cardamom, and cafe spices.',
    price: 'Rs. 260',
    image: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    category: 'Desserts',
    name: 'Chocolate Fudge Cake',
    description: 'Deep cocoa sponge layered with glossy chocolate ganache.',
    price: 'Rs. 690',
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    category: 'Fast Food',
    name: 'Crispy Chicken Burger',
    description: 'Golden fried chicken, fresh lettuce, cheese, and house sauce.',
    price: 'Rs. 790',
    image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    category: 'Cold Drinks',
    name: 'Iced Mocha',
    description: 'Chilled espresso with cocoa, milk, and a smooth cream top.',
    price: 'Rs. 590',
    image: 'https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export const favoriteItems = [
  ['Spanish Latte', 'Creamy espresso with a gently sweet finish.', 'Rs. 610', 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=85'],
  ['Classic Cappuccino', 'Balanced foam, espresso, and roasted aroma.', 'Rs. 520', 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=85'],
  ['Blueberry Cheesecake', 'Silky cream cheese over a buttery biscuit base.', 'Rs. 720', 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85'],
  ['Club Sandwich', 'Triple-layer toast with chicken, egg, and fresh salad.', 'Rs. 850', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85'],
  ['Mint Lemonade', 'Fresh mint, lemon, ice, and a crisp sparkling lift.', 'Rs. 390', 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=800&q=85'],
  ['Belgian Waffle', 'Warm waffle with berries, cream, and maple drizzle.', 'Rs. 760', 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=85'],
].map(([name, description, price, image]) => ({ name, description, price, image }));

export const galleryImages = [
  ['Cafe counter', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85'],
  ['Latte art', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85'],
  ['Fresh croissants', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85'],
  ['Cafe seating', 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85'],
  ['Dessert plate', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85'],
  ['Coffee service', 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85'],
].map(([alt, src]) => ({ alt, src }));
