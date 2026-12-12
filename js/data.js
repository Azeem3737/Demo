// Domino Pizza & Fast Food — Complete Menu Data
const PIZZA_SIZES = {
  classic: [ {size:'Small 8"', price:600}, {size:'Medium 10"', price:900}, {size:'Large 13"', price:1350} ],
  special: [ {size:'Small 8"', price:620}, {size:'Medium 10"', price:950}, {size:'Large 13"', price:1400} ],
  dual:    [ {size:'Medium 10"', price:1100}, {size:'Large 13"', price:1650} ],
  new:     [ {size:'Medium 10"', price:1200}, {size:'Large 13"', price:1800} ],
  crust:   [ {size:'Medium 10"', price:1050}, {size:'Large 13"', price:1450} ],
};

const PIZZA_GROUPS = [
  { key:'classic', title:'Classic Flavour', flavours:['Chicken Tikka B.B.Q','Tandoori Pizza','Hot-N-Spicy','Chicken Achari','Mushrooms Pizza','Veggie Lover','Cheese Lover'] },
  { key:'special', title:'Special Flavour', flavours:['Domino Special','Malai Boti','Sausages Pizza','Bone Fire Pizza','Mughali Pizza','Special Fajita Pizza','Special Afghani Pizza','Creamy Pizza','Peri Peri Pizza','Crunchy Chicken Pizza','Half n Half Pizza','Shahi Pizza'] },
  { key:'dual',    title:'Dual Topping',   flavours:['Dual Kabab','Dual Chicken','Dual Cheese','Lazania Pizza','Kabab Lover','Kabab Crust Kababish'] },
  { key:'new',     title:'Special New Flavour', flavours:['Deep Dish Pizza','Extreme Pizza','Lava Pizza','Multan Sultan Pizza'] },
  { key:'crust',   title:'Crust House',    flavours:['Kabab Crust Pizza','Cheese Crust Pizza','Crown Crust Pizza','Chicken Crust Pizza','Behari Kabab Pizza','Kababish Pizza'] },
];

// Deals
const DEALS = [
  { id:'d1',  name:'Deal 1',  price:450,  items:['1 Chicken Burger','1 Regular Fries','1 Regular Drink'] },
  { id:'d2',  name:'Deal 2',  price:1150, items:['3 Leg Pieces'] },
  { id:'d3',  name:'Deal 3',  price:780,  items:['2 Leg Pieces'] },
  { id:'d4',  name:'Deal 4',  price:520,  items:['1 Zinger Burger','1 Regular Fries','1 Regular Drink'] },
  { id:'d5',  name:'Deal 5',  price:680,  items:['10 Hot Shots','1 Regular Fries','1 Regular Drink'] },
  { id:'d6',  name:'Deal 6',  price:380,  items:['1 Paratha Roll','1 Regular Fries','1 Regular Drink'] },
  { id:'d7',  name:'Deal 7',  price:2000, items:['3 Zinger Burgers','3 Chicken Burgers','1 Large Fries','1.5 Litre Drink'] },
  { id:'d8',  name:'Deal 8',  price:950,  items:['2 Zinger Burgers','1 Chicken Burger'] },
  { id:'d9',  name:'Deal 9',  price:650,  items:['1 Rice','4 Chicken Wings'] },
  { id:'d10', name:'Deal 10', price:680,  items:['10 Chicken Wings','1 Regular Fries','1 Regular Drink'] },
  { id:'d11', name:'Deal 11', price:1000, items:['3 Zinger Burgers'] },
  { id:'d12', name:'Deal 12', price:2700, items:['1 Large Pizza','4 Zinger Burgers','1.5 Litre Drink'] },
  { id:'d13', name:'Deal 13', price:600,  items:['1 Chicken Burger','1 Zinger Burger'] },
  { id:'d14', name:'Deal 14', price:550,  items:['1 Zinger Burger','3 Chicken Wings','1 Regular Drink'] },
  { id:'d15', name:'Deal 15', price:1330, items:['1 Medium Pizza','5 Wings','1 Litre Drink'] },
  { id:'d16', name:'Deal 16', price:550,  items:['10 Nuggets','1 Regular Drink'] },
  { id:'d17', name:'Deal 17', price:830,  items:['1 Small Pizza','4 Wings','1 Regular Drink'] },
  { id:'d18', name:'Deal 18', price:800,  items:['2 Zinger Burgers','1 Litre Drink'] },
  { id:'d19', name:'Deal 19', price:2950, items:['1 Small Pizza','1 Medium Pizza','1 Large Pizza','1.5 Litre Drink'] },
  { id:'d20', name:'Deal 20', price:1950, items:['3 Small Pizzas','1.5 Litre Drink'] },
  { id:'d21', name:'Deal 21', price:500,  items:['1 Chicken Burger','1 Chicken Paratha'] },
  { id:'d22', name:'Deal 22', price:550,  items:['5 Chicken Wings','5 Nuggets'] },
  { id:'d23', name:'Deal 23', price:630,  items:['1 Rice','5 Nuggets'] },
  { id:'d24', name:'Deal 24', price:1450, items:['4 Zinger Burgers','1 Litre Drink'] },
];

const HAPPY_DEALS = [
  { id:'h1', name:'Happy Deal 1', price:1400, items:['2 Small Pizzas','1 Paratha Roll'] },
  { id:'h2', name:'Happy Deal 2', price:2050, items:['2 Medium Pizzas','1 Zinger Burger'] },
  { id:'h3', name:'Happy Deal 3', price:3200, items:['2 Large Pizzas','1 Small Pizza'] },
  { id:'h4', name:'Happy Deal 4', price:4100, items:['3 Large Pizzas','1.5 Litre Drink'] },
  { id:'h5', name:'Happy Deal 5', price:2200, items:['1 Large Pizza','1 Medium Pizza'] },
  { id:'h6', name:'Happy Deal 6', price:1900, items:['1 Large Pizza','1 Small Pizza'] },
  { id:'h7', name:'Happy Deal 7', price:1450, items:['1 Medium Pizza','1 Small Pizza'] },
  { id:'h8', name:'Happy Deal 8', price:2350, items:['2 Medium Pizzas','1 Small Pizza'] },
];

const STUDENT_DEALS = [
  { id:'s1',  name:'Student Deal 1',  price:1050, items:['1 Rice 500g','1 Small Pizza','1 Litre Drink'] },
  { id:'s2',  name:'Student Deal 2',  price:380,  items:['1 Rice 500g','1 Regular Drink'] },
  { id:'s3',  name:'Student Deal 3',  price:1400, items:['1 Small Pizza','2 Zinger Burgers','1 Litre Drink'] },
  { id:'s4',  name:'Student Deal 4',  price:1700, items:['1 Medium Pizza','2 Zinger Burgers','1 Litre Drink'] },
  { id:'s5',  name:'Student Deal 5',  price:2450, items:['1 Large Pizza','3 Zinger Burgers','1.5 Litre Drink'] },
  { id:'s6',  name:'Student Deal 6',  price:3400, items:['4 Small Pizzas','3 Zinger Burgers','1 Litre Drink'] },
  { id:'s7',  name:'Student Deal 7',  price:1050, items:['1 Medium Pizza','1 Litre Drink'] },
  { id:'s8',  name:'Student Deal 8',  price:1500, items:['1 Large Pizza','1.5 Litre Drink'] },
  { id:'s9',  name:'Student Deal 9',  price:500,  items:['1 Fried Rice 500g','4 Chicken Wings'] },
  { id:'s10', name:'Student Deal 10', price:2150, items:['1 Large Pizza','2 Zinger Burgers','1.5 Litre Drink'] },
  { id:'s11', name:'Student Deal 11', price:2100, items:['1 Large Pizza','10 Wings','1.5 Litre Drink'] },
  { id:'s12', name:'Student Deal 12', price:1000, items:['1 Small Pizza','1 Zinger Burger','500ml Drink'] },
];

const FAMILY_DEALS = [
  { id:'f1', name:'Family Deal 1', price:3500, items:['1 Large Pizza','3 Zinger Burgers','10 Wings','10 Nuggets','1 Large Fries','1.5 Litre Drink'] },
  { id:'f2', name:'Family Deal 2', price:3500, items:['1 Large Pizza','2 Zinger Wraps','10 Wings','1 Large Pasta','1 Large Fries','1.5 Litre Drink'] },
];

// Simple items
const BURGERS = [
  { id:'b1', name:'Zinger Thai Burger', price:350 },
  { id:'b2', name:'Domino Special Burger', price:360 },
  { id:'b3', name:'Chicken Burger', price:300 },
  { id:'b4', name:'Tower Burger', price:550 },
  { id:'b5', name:'Special Pizza Burger', price:600 },
  { id:'b6', name:'Double Decker', price:600 },
  { id:'b7', name:'Jalapeno Zinger Burger', price:370 },
];

const RICE = [
  { id:'r1', name:'Chicken Fried Rice', price:500 },
  { id:'r2', name:'Masala Fried Rice', price:500 },
  { id:'r3', name:'Vegetable Fried Rice', price:500 },
  { id:'r4', name:'Chinese Fried Rice', price:500 },
  { id:'r5', name:'Egg Fried Rice', price:500 },
  { id:'r6', name:'Domino Special Rice', price:550 },
  { id:'r7', name:'Arabian Rice', price:650 },
  { id:'r8', name:'Kababish Fried Rice', price:700 },
];

const PARATHA_ROLL = [
  { id:'pr1', name:'Chicken Paratha Roll', price:280 },
  { id:'pr2', name:'Zinger Paratha Roll', price:320 },
  { id:'pr3', name:'Kabab Paratha Roll', price:320 },
  { id:'pr4', name:'Mughlai Paratha Roll', price:300 },
  { id:'pr5', name:'Fajita Paratha Roll', price:300 },
  { id:'pr6', name:'Malai Paratha Roll', price:300 },
  { id:'pr7', name:'Pizza Paratha Roll', price:500 },
  { id:'pr8', name:'Arabic Paratha Roll', price:300 },
];

const CRISPY_CHICKEN = [
  { id:'cc1', name:'Chest Piece', price:430 },
  { id:'cc2', name:'Leg Piece', price:380 },
  { id:'cc3', name:'10 Pcs Wings', price:570 },
  { id:'cc4', name:'10 Pcs Nuggets', price:500 },
  { id:'cc5', name:'10 Pcs Hot Shots', price:560 },
  { id:'cc6', name:'BBQ Wings', price:570 },
  { id:'cc7', name:'Oven Baked Wings', price:570 },
];

const PASTA = [
  { id:'pa1', name:'Creamy Pasta', prices:[{size:'Small',price:480},{size:'Large',price:650}] },
  { id:'pa2', name:'Crunchy Pasta', prices:[{size:'Small',price:500},{size:'Large',price:680}] },
  { id:'pa3', name:'Kababish Pasta', prices:[{size:'Small',price:500},{size:'Large',price:680}] },
  { id:'pa4', name:'Red Hot Pasta', prices:[{size:'Small',price:500},{size:'Large',price:680}] },
];

const WRAPS = [
  { id:'w1', name:'Tortilla Wrap', price:450 },
  { id:'w2', name:'Chicken Wrap', price:360 },
  { id:'w3', name:'Zinger Wrap', price:360 },
  { id:'w4', name:'Kababish Wrap', price:360 },
];

const SHAWARMA = [
  { id:'sh1', name:'Chicken Shawarma', price:200 },
  { id:'sh2', name:'Zinger Shawarma', price:300 },
  { id:'sh3', name:'Vegi Shawarma', price:180 },
  { id:'sh4', name:'Kababish Shawarma', price:280 },
  { id:'sh5', name:'Malai Shawarma', price:220 },
  { id:'sh6', name:'Mughlai Shawarma', price:220 },
  { id:'sh7', name:'Arabic Shawarma', price:250 },
];

const FRIES = [
  { id:'fr1', name:'Regular Fries', prices:[{size:'Small',price:200}] },
  { id:'fr2', name:'Family Fries', prices:[{size:'Regular',price:350}] },
  { id:'fr3', name:'Loaded Fries', prices:[{size:'Small',price:450},{size:'Large',price:650}] },
  { id:'fr4', name:'Cheese Fries', prices:[{size:'Small',price:400},{size:'Large',price:600}] },
];

const DIPS = [
  { id:'dp1', name:'Mayo Garlic', price:50 },
  { id:'dp2', name:'Peri Peri', price:50 },
  { id:'dp3', name:'BBQ Sauce', price:50 },
  { id:'dp4', name:'Special Sauce', price:50 },
  { id:'dp5', name:'Additional Cheese Slice', price:80 },
];

const CATEGORIES = [
  { id:'classic-pizza', name:'Classic Pizza', emoji:'🍕' },
  { id:'special-pizza', name:'Special Pizza', emoji:'🍕' },
  { id:'family-deals', name:'Family Deals', emoji:'👨‍👩‍👧' },
  { id:'burgers', name:'Burgers', emoji:'🍔' },
  { id:'rice', name:'Rice', emoji:'🍚' },
  { id:'pasta', name:'Pasta', emoji:'🍝' },
  { id:'wraps', name:'Wraps', emoji:'🌯' },
  { id:'fries', name:'Fries', emoji:'🍟' },
  { id:'shawarma', name:'Shawarma', emoji:'🌯' },
  { id:'crispy-chicken', name:'Crispy Chicken', emoji:'🍗' },
  { id:'paratha-roll', name:'Paratha Roll', emoji:'🌯' },
  { id:'dips', name:'Dips & Sauces', emoji:'🥫' },
];

const RESTAURANT = {
  name: 'Domino Pizza & Fast Food',
  address: 'Railway Road, Opposite Attock Pump, Dunyapur, Pakistan',
  phones: ['0346-7122697','0302-9173431','0308-7410034'],
  whatsapp: '923467122697',
  hours: '10:00 AM – 2:00 AM',
};