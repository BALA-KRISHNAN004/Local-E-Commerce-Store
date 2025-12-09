const categories = [
  "Fruits", "Vegetables", "Bakery", "Pantry", "Dairy & Eggs", 
  "Beverages", "Meat & Seafood", "Snacks", "Household", "Personal Care"
];

const products = [];

const generateProducts = () => {
  const items = {
    "Fruits": ["Apples", "Bananas", "Oranges", "Grapes", "Strawberries", "Blueberries", "Watermelon", "Pineapple", "Mango", "Peaches"],
    "Vegetables": ["Carrots", "Broccoli", "Spinach", "Potatoes", "Onions", "Tomatoes", "Peppers", "Cucumbers", "Lettuce", "Asparagus"],
    "Bakery": ["Sourdough Bread", "Bagels", "Croissants", "Muffins", "Cookies", "Brownies", "Whole Wheat Bread", "Baguette", "Donuts", "Cake"],
    "Pantry": ["Rice", "Pasta", "Flour", "Sugar", "Olive Oil", "Canned Beans", "Tomato Sauce", "Spices", "Honey", "Cereal"],
    "Dairy & Eggs": ["Milk", "Cheese", "Yogurt", "Butter", "Eggs", "Cream", "Cottage Cheese", "Sour Cream", "Almond Milk", "Oat Milk"],
    "Beverages": ["Coffee", "Tea", "Orange Juice", "Soda", "Water", "Lemonade", "Energy Drink", "Apple Juice", "Smoothie", "Hot Chocolate"],
    "Meat & Seafood": ["Chicken Breast", "Ground Beef", "Salmon", "Tuna", "Pork Chops", "Steak", "Bacon", "Shrimp", "Sausages", "Turkey"],
    "Snacks": ["Chips", "Popcorn", "Pretzels", "Nuts", "Chocolate Bar", "Granola Bars", "Crackers", "Dried Fruit", "Jerky", "Candy"],
    "Household": ["Paper Towels", "Toilet Paper", "Dish Soap", "Laundry Detergent", "Trash Bags", "Sponges", "Glass Cleaner", "Batteries", "Light Bulbs", "Foil"],
    "Personal Care": ["Shampoo", "Conditioner", "Soap", "Toothpaste", "Deodorant", "Lotion", "Sunscreen", "Razor", "Shaving Cream", "Mouthwash"]
  };

  // Specific Image Mapping - Corrected for Duplicates and Quality
  const itemImages = {
    // Fruits
    "Apples": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6",
    "Bananas": "https://images.unsplash.com/photo-1603833665858-e61d17a8622e",
    "Oranges": "https://images.unsplash.com/photo-1547514701-42782101795e",
    "Grapes": "https://images.unsplash.com/photo-1537640538965-1756e22e541a",
    "Strawberries": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6",
    "Blueberries": "https://images.unsplash.com/photo-1498557850523-fd3d118b962e",
    "Watermelon": "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18", // Fixed
    "Pineapple": "https://images.unsplash.com/photo-1550258987-190a2d41a8ba",
    "Mango": "https://images.unsplash.com/photo-1553279768-fa2549226591",
    "Peaches": "https://images.unsplash.com/photo-1629749177112-c286699ad070",

    // Vegetables
    "Carrots": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37",
    "Broccoli": "https://images.unsplash.com/photo-1459411621453-7fb8db8f85e5",
    "Spinach": "https://images.unsplash.com/photo-1576045057995-568f588f82fb",
    "Potatoes": "https://images.unsplash.com/photo-1518977676601-b53f82a6b696",
    "Onions": "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2",
    "Tomatoes": "https://images.unsplash.com/photo-1592672803605-b016b8d4c062",
    "Peppers": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83",
    "Cucumbers": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6",
    "Lettuce": "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1",
    "Asparagus": "https://images.unsplash.com/photo-1515471209610-dae1c92d8777",

    // Bakery
    "Sourdough Bread": "https://images.unsplash.com/photo-1589367920969-ab4e05bca252", // Fixed
    "Bagels": "https://images.unsplash.com/photo-1585478259506-8d2a57363688",
    "Croissants": "https://images.unsplash.com/photo-1555507036-ab1f4038808a",
    "Muffins": "https://images.unsplash.com/photo-1558401391-7899b4bd5bbf",
    "Cookies": "https://images.unsplash.com/photo-1499636136210-6f4ee9155bb9",
    "Brownies": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
    "Whole Wheat Bread": "https://images.unsplash.com/photo-1509440159596-0249088772ff",
    "Baguette": "https://images.unsplash.com/photo-1549931319-a545dcf3bc73",
    "Donuts": "https://images.unsplash.com/photo-1551024506-0bccd828d307",
    "Cake": "https://images.unsplash.com/photo-1578985545062-69928b1d9587",

    // Pantry
    "Rice": "https://images.unsplash.com/photo-1586201375761-83865001e31c",
    "Pasta": "https://images.unsplash.com/photo-1551462147-37885acc0401", // Fixed
    "Flour": "https://images.unsplash.com/photo-1627485937980-221c88ac04f9",
    "Sugar": "https://images.unsplash.com/photo-1581441363689-1f3c3c414635",
    "Olive Oil": "https://images.unsplash.com/photo-1474979266404-7eaacbcdcc3a",
    "Canned Beans": "https://images.unsplash.com/photo-1624502540032-4114251787c9",
    "Tomato Sauce": "https://images.unsplash.com/photo-1588612959458-9e677ee593f6",
    "Spices": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d",
    "Honey": "https://images.unsplash.com/photo-1587049352846-4a222e784d38",
    "Cereal": "https://images.unsplash.com/photo-1521483450065-b5410313a300",

    // Dairy & Eggs
    "Milk": "https://images.unsplash.com/photo-1550583724-b2692b85b150", // Fixed
    "Cheese": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d",
    "Yogurt": "https://images.unsplash.com/photo-1584278860047-22db9ff82bed",
    "Butter": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d",
    "Eggs": "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f",
    "Cream": "https://images.unsplash.com/photo-1626127117180-2fd657154790",
    "Cottage Cheese": "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af", // Fixed
    "Sour Cream": "https://images.unsplash.com/photo-1610453538466-dbf861502421", // Fixed
    "Almond Milk": "https://images.unsplash.com/photo-1627485938596-3c58b9f1d240",
    "Oat Milk": "https://images.unsplash.com/photo-1635327293523-8c414cc0777e",

    // Beverages
    "Coffee": "https://images.unsplash.com/photo-1559056199-641a0ac8b55e",
    "Tea": "https://images.unsplash.com/photo-1576092768241-dec231879fc3",
    "Orange Juice": "https://images.unsplash.com/photo-1621263764220-0160ca056126",
    "Soda": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97",
    "Water": "https://images.unsplash.com/photo-1564419320461-6870880221ad",
    "Lemonade": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd",
    "Energy Drink": "https://images.unsplash.com/photo-1588775224629-650a3dd9113f", // Fixed (generic drink)
    "Apple Juice": "https://images.unsplash.com/photo-1576673442511-7e39b6545c87",
    "Smoothie": "https://images.unsplash.com/photo-1610970881699-44a5587cabec",
    "Hot Chocolate": "https://images.unsplash.com/photo-1544787219-7f47ccb76574",

    // Meat & Seafood
    "Chicken Breast": "https://images.unsplash.com/photo-1615937691194-97dbd3f3dc29",
    "Ground Beef": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db",
    "Salmon": "https://images.unsplash.com/photo-1599084993091-1ea40932af86",
    "Tuna": "https://images.unsplash.com/photo-1534483509719-3feaee7c30da",
    "Pork Chops": "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f",
    "Steak": "https://images.unsplash.com/photo-1600891964092-4316c288032e",
    "Bacon": "https://images.unsplash.com/photo-1606851639904-9896b8a2e55e",
    "Shrimp": "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47",
    "Sausages": "https://images.unsplash.com/photo-1585325701165-351af916e581",
    "Turkey": "https://images.unsplash.com/photo-1605333036814-2c6c8dc58d7c",

    // Snacks
    "Chips": "https://images.unsplash.com/photo-1566478989037-eec170784d0b",
    "Popcorn": "https://images.unsplash.com/photo-1578849278619-e73505e9610f",
    "Pretzels": "https://images.unsplash.com/photo-1599818557767-db0366dcf5a6",
    "Nuts": "https://images.unsplash.com/photo-1615486971511-b92471676839",
    "Chocolate Bar": "https://images.unsplash.com/photo-1511381978503-e85a4e50110e",
    "Granola Bars": "https://images.unsplash.com/photo-1550989460-0adf9ea622e2",
    "Crackers": "https://images.unsplash.com/photo-1590080874088-e564811771ce",
    "Dried Fruit": "https://images.unsplash.com/photo-1596556637894-3d97f5db3e0c",
    "Jerky": "https://images.unsplash.com/photo-1612086971077-d0d5885c3b8b",
    "Candy": "https://images.unsplash.com/photo-1575224300306-1b8da36134ec",

    // Household
    "Paper Towels": "https://images.unsplash.com/photo-1583947215259-38e31be8751f",
    "Toilet Paper": "https://images.unsplash.com/photo-1583947581924-860bda6a26df",
    "Dish Soap": "https://images.unsplash.com/photo-1585842378081-5c02b3df5e0a",
    "Laundry Detergent": "https://images.unsplash.com/photo-1610557898031-419b6736ba01",
    "Trash Bags": "https://images.unsplash.com/photo-1622383563227-0440124550e3", // Fixed
    "Sponges": "https://images.unsplash.com/photo-1585842378054-ee2652636780",
    "Glass Cleaner": "https://images.unsplash.com/photo-1628102491629-778571d893a3",
    "Batteries": "https://images.unsplash.com/photo-1619655169956-659f80993092",
    "Light Bulbs": "https://images.unsplash.com/photo-1550537687-c91072c4792d",
    "Foil": "https://images.unsplash.com/photo-1617300756779-7fb8db8f85e5",

    // Personal Care
    "Shampoo": "https://images.unsplash.com/photo-1631729371254-42c2a89dd8da",
    "Conditioner": "https://images.unsplash.com/photo-1571781535014-5d55b467e218", // Fixed
    "Soap": "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec",
    "Toothpaste": "https://images.unsplash.com/photo-1559599189-fe84fea4eb8b",
    "Deodorant": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
    "Lotion": "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b",
    "Sunscreen": "https://images.unsplash.com/photo-1565576137-5674712c98d7",
    "Razor": "https://images.unsplash.com/photo-1616428385458-132d744f9814",
    "Shaving Cream": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
    "Mouthwash": "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8"
  };

  const defaultImages = {
    "Fruits": "https://images.unsplash.com/photo-1610832958506-aa56368176cf",
    "Vegetables": "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c",
    "Bakery": "https://images.unsplash.com/photo-1509440159596-0249088772ff",
    "Pantry": "https://images.unsplash.com/photo-1591189320094-5857124e3a8d",
    "Dairy & Eggs": "https://images.unsplash.com/photo-1628088062854-d1870b4553da",
    "Beverages": "https://images.unsplash.com/photo-1543599538-a6c4f6cc5c05",
    "Meat & Seafood": "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f",
    "Snacks": "https://images.unsplash.com/photo-1621939514649-28edd7c9a831",
    "Household": "https://images.unsplash.com/photo-1563453392212-326f5e854473",
    "Personal Care": "https://images.unsplash.com/photo-1556228578-8c89e6fb8f97"
  };

  for (const [category, itemList] of Object.entries(items)) {
    itemList.forEach((item, index) => {
      // Add standard Unsplash query params for optimization
      let imgUrl = itemImages[item] || defaultImages[category];
      if (imgUrl && !imgUrl.includes('?')) {
          imgUrl += '?auto=format&fit=crop&w=600&q=80';
      }
      
      products.push({
        name: item,
        image: imgUrl,
        description: `High quality ${item} for your daily needs.`,
        category: category,
        price: parseFloat((Math.random() * 20 + 1).toFixed(2)),
        countInStock: Math.floor(Math.random() * 50) + 1,
        rating: parseFloat((Math.random() * 2 + 3).toFixed(1)), // 3.0 to 5.0
        numReviews: Math.floor(Math.random() * 10),
        reviews: [], // Initialize empty reviews array
      });
    });
  }
};

generateProducts();

module.exports = products;
