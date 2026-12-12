const P=[
{id:1,g:"Men",n:"Everyday crew tee",c:"Tops",p:599,t:"tee",col:"#2f6f6a",s:["S","M","L","XL"],o:[]},
{id:2,n:"Striped boxy tee",c:"Tops",p:749,t:"tee",col:"#c0503d",s:["XS","S","M","L"],o:["XS"]},
{id:3,n:"Oversized graphic tee",c:"Tops",p:899,t:"tee",col:"#e8a317",s:["M","L","XL","XXL"],o:[]},
{id:4,n:"Linen shirt",c:"Tops",p:1499,t:"tee",col:"#8aa4c8",s:["S","M","L","XL"],o:["XL"]},
{id:5,n:"Wrap midi dress",c:"Dresses",p:2299,t:"dress",col:"#7a3b69",s:["XS","S","M","L"],o:[]},
{id:6,n:"Summer slip dress",c:"Dresses",p:1899,t:"dress",col:"#d98c5f",s:["S","M","L"],o:["L"]},
{id:7,n:"Shirt dress",c:"Dresses",p:2599,t:"dress",col:"#3d5a80",s:["XS","S","M","L","XL"],o:[]},
{id:8,n:"Straight-fit jeans",c:"Bottoms",p:1999,t:"pants",col:"#34508a",s:["28","30","32","34"],o:["34"]},
{id:9,n:"Pleated chinos",c:"Bottoms",p:1799,t:"pants",col:"#a08c64",s:["28","30","32","34"],o:[]},
{id:10,n:"Jogger pants",c:"Bottoms",p:1299,t:"pants",col:"#4b4f58",s:["S","M","L","XL"],o:[]},
{id:11,n:"Denim jacket",c:"Outerwear",p:3299,t:"jacket",col:"#4a6fa5",s:["S","M","L","XL"],o:[]},
{id:12,n:"Quilted bomber",c:"Outerwear",p:3999,t:"jacket",col:"#2c3e2f",s:["M","L","XL"],o:["M"]}
];

const menIds = [1, 4, 8, 9, 10, 11, 12];

P.forEach(p => {
  if (!p.g) {
    p.g = menIds.includes(p.id) ? "Men" : "Women";
  }
});

P.push(
  // MEN — Tops
  {id:13,g:"Men",n:"Classic white shirt",c:"Tops",p:1299,t:"tee",col:"#f4f1e8",s:["S","M","L","XL"],o:[]},
  {id:14,g:"Men",n:"Relaxed black tee",c:"Tops",p:699,t:"tee",col:"#222222",s:["S","M","L","XL"],o:[]},
  {id:15,g:"Men",n:"Cotton polo tee",c:"Tops",p:999,t:"tee",col:"#536b55",s:["S","M","L","XL"],o:[]},
  {id:16,g:"Men",n:"Oversized beige tee",c:"Tops",p:799,t:"tee",col:"#c9b99b",s:["S","M","L","XL"],o:[]},
  {id:17,g:"Men",n:"Blue Oxford shirt",c:"Tops",p:1599,t:"tee",col:"#8aa4c8",s:["S","M","L","XL"],o:[]},

  // MEN — Bottoms
  {id:18,g:"Men",n:"Relaxed fit jeans",c:"Bottoms",p:2199,t:"pants",col:"#34508a",s:["28","30","32","34"],o:[]},
  {id:19,g:"Men",n:"Slim black trousers",c:"Bottoms",p:1899,t:"pants",col:"#292929",s:["28","30","32","34"],o:[]},
  {id:20,g:"Men",n:"Beige cargo pants",c:"Bottoms",p:1999,t:"pants",col:"#b9a27c",s:["28","30","32","34"],o:[]},
  {id:21,g:"Men",n:"Classic denim jeans",c:"Bottoms",p:1799,t:"pants",col:"#526b91",s:["28","30","32","34"],o:[]},
  {id:22,g:"Men",n:"Casual cotton shorts",c:"Bottoms",p:899,t:"pants",col:"#9c896c",s:["S","M","L","XL"],o:[]},

  // WOMEN — Tops
  {id:23,g:"Women",n:"Ribbed fitted top",c:"Tops",p:799,t:"tee",col:"#d7b4a5",s:["XS","S","M","L"],o:[]},
  {id:24,g:"Women",n:"White linen blouse",c:"Tops",p:1399,t:"tee",col:"#f1eee5",s:["XS","S","M","L"],o:[]},
  {id:25,g:"Women",n:"Satin evening top",c:"Tops",p:1199,t:"tee",col:"#76566e",s:["XS","S","M","L"],o:[]},
  {id:26,g:"Women",n:"Cropped denim shirt",c:"Tops",p:1499,t:"tee",col:"#7893b0",s:["XS","S","M","L"],o:[]},
  {id:27,g:"Women",n:"Classic black blouse",c:"Tops",p:1299,t:"tee",col:"#252525",s:["XS","S","M","L"],o:[]},

  // WOMEN — Dresses
  {id:28,g:"Women",n:"Floral summer dress",c:"Dresses",p:2199,t:"dress",col:"#d9a4a1",s:["XS","S","M","L"],o:[]},
  {id:29,g:"Women",n:"Black evening dress",c:"Dresses",p:2799,t:"dress",col:"#252525",s:["XS","S","M","L"],o:[]},
  {id:30,g:"Women",n:"Linen shirt dress",c:"Dresses",p:2399,t:"dress",col:"#c8b99c",s:["XS","S","M","L"],o:[]},
  {id:31,g:"Women",n:"Pleated midi dress",c:"Dresses",p:2599,t:"dress",col:"#899b8c",s:["XS","S","M","L"],o:[]},
  {id:32,g:"Women",n:"Ruched party dress",c:"Dresses",p:2899,t:"dress",col:"#864b61",s:["XS","S","M","L"],o:[]}
);

P.push(
  // ETHNIC WEAR
  {id:33,g:"Women",n:"Floral printed kurta",c:"Ethnic Wear",p:1299,t:"dress",col:"#d6a6a0",s:["S","M","L","XL"],o:[]},
  {id:34,g:"Women",n:"Cotton kurta set",c:"Ethnic Wear",p:1899,t:"dress",col:"#d6c6a5",s:["S","M","L","XL"],o:[]},
  {id:35,g:"Women",n:"Embroidered straight kurta",c:"Ethnic Wear",p:1599,t:"dress",col:"#7c8c78",s:["S","M","L","XL"],o:[]},
  {id:36,g:"Men",n:"Printed casual kurta",c:"Ethnic Wear",p:1499,t:"tee",col:"#b7a17e",s:["S","M","L","XL"],o:[]},

  // FOOTWEAR
  {id:37,g:"Men",n:"Classic white sneakers",c:"Footwear",p:2499,t:"pants",col:"#eee9df",s:["7","8","9","10"],o:[]},
  {id:38,g:"Women",n:"Everyday white sneakers",c:"Footwear",p:2199,t:"pants",col:"#f1eee8",s:["5","6","7","8"],o:[]},
  {id:39,g:"Men",n:"Casual leather loafers",c:"Footwear",p:2799,t:"pants",col:"#795b43",s:["7","8","9","10"],o:[]},
  {id:40,g:"Women",n:"Classic ballet flats",c:"Footwear",p:1499,t:"pants",col:"#c7a59a",s:["5","6","7","8"],o:[]},
  {id:41,g:"Women",n:"Minimal block heels",c:"Footwear",p:1999,t:"pants",col:"#8b5968",s:["5","6","7","8"],o:[]},

  // BAGS
  {id:42,g:"Women",n:"Everyday shoulder bag",c:"Bags",p:1799,t:"jacket",col:"#8b684e",s:["Free Size"],o:[]},
  {id:43,g:"Women",n:"Mini crossbody bag",c:"Bags",p:1299,t:"jacket",col:"#292929",s:["Free Size"],o:[]},
  {id:44,g:"Men",n:"Urban travel backpack",c:"Bags",p:1999,t:"jacket",col:"#3b4650",s:["Free Size"],o:[]},

  // ACCESSORIES
  {id:45,g:"Men",n:"Minimal wrist watch",c:"Accessories",p:2499,t:"jacket",col:"#292929",s:["Free Size"],o:[]},
  {id:46,g:"Women",n:"Gold hoop earrings",c:"Accessories",p:699,t:"jacket",col:"#c5a45d",s:["Free Size"],o:[]},
  {id:47,g:"Women",n:"Classic sunglasses",c:"Accessories",p:999,t:"jacket",col:"#292929",s:["Free Size"],o:[]},
  {id:48,g:"Men",n:"Leather belt",c:"Accessories",p:799,t:"jacket",col:"#76533e",s:["Free Size"],o:[]},
  {id:49,g:"Women",n:"Everyday tote bag",c:"Bags",p:1499,t:"jacket",col:"#c4ad8c",s:["Free Size"],o:[]},
  {id:50,g:"Men",n:"Casual baseball cap",c:"Accessories",p:599,t:"jacket",col:"#333333",s:["Free Size"],o:[]},
  {id:51,g:"Women",n:"Fashion pendant necklace",c:"Accessories",p:899,t:"jacket",col:"#c5a45d",s:["Free Size"],o:[]},
  {id:52,g:"Men",n:"Classic aviator sunglasses",c:"Accessories",p:1199,t:"jacket",col:"#454545",s:["Free Size"],o:[]}
);

P.push(
  // SPORTSWEAR
  {id:53,g:"Men",n:"Performance sports tee",c:"Tops",p:899,t:"tee",col:"#303d50",s:["S","M","L","XL"],o:[]},
  {id:54,g:"Women",n:"Activewear crop top",c:"Tops",p:799,t:"tee",col:"#a77b83",s:["XS","S","M","L"],o:[]},
  {id:55,g:"Men",n:"Training joggers",c:"Bottoms",p:1399,t:"pants",col:"#333333",s:["S","M","L","XL"],o:[]},
  {id:56,g:"Women",n:"High waist leggings",c:"Bottoms",p:999,t:"pants",col:"#292929",s:["XS","S","M","L"],o:[]},

  // WINTERWEAR
  {id:57,g:"Women",n:"Oversized knit sweater",c:"Outerwear",p:1999,t:"jacket",col:"#c5b49d",s:["S","M","L","XL"],o:[]},
  {id:58,g:"Men",n:"Classic hoodie",c:"Outerwear",p:1799,t:"jacket",col:"#59616b",s:["S","M","L","XL"],o:[]},
  {id:59,g:"Women",n:"Cropped denim jacket",c:"Outerwear",p:2299,t:"jacket",col:"#8299b4",s:["S","M","L"],o:[]},
  {id:60,g:"Men",n:"Puffer winter jacket",c:"Outerwear",p:3499,t:"jacket",col:"#333333",s:["M","L","XL"],o:[]},

  // FORMAL & SMART CASUAL
  {id:61,g:"Men",n:"Slim fit formal shirt",c:"Tops",p:1499,t:"tee",col:"#e8e5dc",s:["S","M","L","XL"],o:[]},
  {id:62,g:"Women",n:"Tailored formal trousers",c:"Bottoms",p:1799,t:"pants",col:"#333333",s:["XS","S","M","L"],o:[]},
  {id:63,g:"Men",n:"Formal navy blazer",c:"Outerwear",p:3999,t:"jacket",col:"#28374d",s:["S","M","L","XL"],o:[]},
  {id:64,g:"Women",n:"Elegant co-ord set",c:"Ethnic Wear",p:2499,t:"dress",col:"#b49b87",s:["S","M","L","XL"],o:[]},

  // MORE FASHION
  {id:65,g:"Women",n:"Printed maxi skirt",c:"Bottoms",p:1499,t:"dress",col:"#a66b70",s:["XS","S","M","L"],o:[]},
  {id:66,g:"Men",n:"Casual printed shirt",c:"Tops",p:1299,t:"tee",col:"#79918b",s:["S","M","L","XL"],o:[]},
  {id:67,g:"Women",n:"Pleated ethnic skirt",c:"Ethnic Wear",p:1899,t:"dress",col:"#a77c56",s:["S","M","L","XL"],o:[]},
  {id:68,g:"Men",n:"Cotton kurta set",c:"Ethnic Wear",p:2199,t:"tee",col:"#d2c5a8",s:["S","M","L","XL"],o:[]},

  // ACCESSORIES & BAGS
  {id:69,g:"Women",n:"Structured office handbag",c:"Bags",p:2199,t:"jacket",col:"#755443",s:["Free Size"],o:[]},
  {id:70,g:"Men",n:"Canvas everyday tote",c:"Bags",p:999,t:"jacket",col:"#b9a98d",s:["Free Size"],o:[]},
  {id:71,g:"Women",n:"Minimal silver bracelet",c:"Accessories",p:599,t:"jacket",col:"#b7b7b7",s:["Free Size"],o:[]},
  {id:72,g:"Men",n:"Sport digital watch",c:"Accessories",p:1599,t:"jacket",col:"#303030",s:["Free Size"],o:[]}
);

P.push(
  // WOMEN — WESTERN WEAR
  {id:73,g:"Women",n:"Satin wrap top",c:"Tops",p:1199,t:"tee",col:"#b68c91",s:["XS","S","M","L"],o:[]},
  {id:74,g:"Women",n:"Ruffle sleeve blouse",c:"Tops",p:1399,t:"tee",col:"#e4d6c6",s:["XS","S","M","L"],o:[]},
  {id:75,g:"Women",n:"Wide leg denim jeans",c:"Bottoms",p:2199,t:"pants",col:"#526b91",s:["26","28","30","32"],o:[]},
  {id:76,g:"Women",n:"Cargo utility pants",c:"Bottoms",p:1799,t:"pants",col:"#9b9277",s:["26","28","30","32"],o:[]},
  {id:77,g:"Women",n:"Floral maxi dress",c:"Dresses",p:2499,t:"dress",col:"#c58d91",s:["XS","S","M","L"],o:[]},
  {id:78,g:"Women",n:"One shoulder party dress",c:"Dresses",p:2899,t:"dress",col:"#67465b",s:["XS","S","M","L"],o:[]},

  // MEN — FASHION
  {id:79,g:"Men",n:"Textured polo shirt",c:"Tops",p:1199,t:"tee",col:"#7c8b79",s:["S","M","L","XL"],o:[]},
  {id:80,g:"Men",n:"Relaxed linen trousers",c:"Bottoms",p:1899,t:"pants",col:"#c5b69a",s:["28","30","32","34"],o:[]},
  {id:81,g:"Men",n:"Checked casual shirt",c:"Tops",p:1499,t:"tee",col:"#a66c62",s:["S","M","L","XL"],o:[]},
  {id:82,g:"Men",n:"Classic leather jacket",c:"Outerwear",p:4999,t:"jacket",col:"#4b3930",s:["M","L","XL"],o:[]},
  {id:83,g:"Men",n:"Slim fit black jeans",c:"Bottoms",p:1999,t:"pants",col:"#292929",s:["28","30","32","34"],o:[]},
  {id:84,g:"Men",n:"Minimal sweatshirt",c:"Outerwear",p:1699,t:"jacket",col:"#a5a5a0",s:["S","M","L","XL"],o:[]},

  // ETHNIC COLLECTION
  {id:85,g:"Women",n:"Embroidered festive suit",c:"Ethnic Wear",p:2999,t:"dress",col:"#a66d70",s:["S","M","L","XL"],o:[]},
  {id:86,g:"Women",n:"Printed anarkali kurta",c:"Ethnic Wear",p:1999,t:"dress",col:"#b99b80",s:["S","M","L","XL"],o:[]},
  {id:87,g:"Men",n:"Textured festive kurta",c:"Ethnic Wear",p:1799,t:"tee",col:"#c6b69c",s:["S","M","L","XL"],o:[]},
  {id:88,g:"Women",n:"Floral dupatta set",c:"Ethnic Wear",p:2299,t:"dress",col:"#8c9c85",s:["S","M","L","XL"],o:[]},

  // FOOTWEAR
  {id:89,g:"Women",n:"Everyday flat sandals",c:"Footwear",p:999,t:"pants",col:"#bd9b80",s:["5","6","7","8"],o:[]},
  {id:90,g:"Men",n:"Running sneakers",c:"Footwear",p:2499,t:"pants",col:"#424d5b",s:["7","8","9","10"],o:[]},
  {id:91,g:"Women",n:"Strappy evening heels",c:"Footwear",p:2199,t:"pants",col:"#8b5d69",s:["5","6","7","8"],o:[]},
  {id:92,g:"Men",n:"Casual slip-on shoes",c:"Footwear",p:1699,t:"pants",col:"#807365",s:["7","8","9","10"],o:[]},

  // BAGS & ACCESSORIES
  {id:93,g:"Women",n:"Quilted mini handbag",c:"Bags",p:1899,t:"jacket",col:"#292929",s:["Free Size"],o:[]},
  {id:94,g:"Men",n:"Classic leather wallet",c:"Accessories",p:899,t:"jacket",col:"#76533e",s:["Free Size"],o:[]},
  {id:95,g:"Women",n:"Pearl stud earrings",c:"Accessories",p:499,t:"jacket",col:"#e5dfd2",s:["Free Size"],o:[]},
  {id:96,g:"Men",n:"Classic analog watch",c:"Accessories",p:2799,t:"jacket",col:"#8c765b",s:["Free Size"],o:[]},
  {id:97,g:"Women",n:"Everyday mini backpack",c:"Bags",p:1599,t:"jacket",col:"#a17b70",s:["Free Size"],o:[]},
  {id:98,g:"Men",n:"Minimal leather bracelet",c:"Accessories",p:699,t:"jacket",col:"#665344",s:["Free Size"],o:[]},
  {id:99,g:"Women",n:"Oversized fashion sunglasses",c:"Accessories",p:999,t:"jacket",col:"#343434",s:["Free Size"],o:[]},
  {id:100,g:"Men",n:"Canvas casual sneakers",c:"Footwear",p:1899,t:"pants",col:"#d0c6b4",s:["7","8","9","10"],o:[]}
);
const SH = {
  tee: '<path d="M30 15 10 28l8 12 8-5v50h48V35l8 5 8-12-20-13Q50 28 30 15Z"/>',
  dress: '<path d="M40 8h20l-3 30 23 54H20l23-54Z"/>',
  pants: '<path d="M30 8h40l4 86H54L50 42l-4 52H26Z"/>',
  jacket: '<path d="M32 12 8 30l6 42 12-3v21h48V69l12 3 6-42-24-18-18 12Z"/><path d="M50 24v70" stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none"/>'
};

const photos = {
  1: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
  2: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",
  3: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85",
  4: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",
  5: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
  6: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
  7: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85",
  8: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
  9: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85",
  10: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85",
  11: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=85",
  12: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85"
};

const categoryPhotos = {
  "Tops": [
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"
  ],
  "Dresses": [
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85"
  ],
  "Bottoms": [
    "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85"
  ],
  "Outerwear": [
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=900&q=85"
  ],
  "Ethnic Wear": [
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1583391733956-6c78276477e9?auto=format&fit=crop&w=900&q=85"
  ],
  "Footwear": [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85"
  ],
  "Bags": [
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  ],
  "Accessories": [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85"
  ]
};

const productPhotos = {
  69: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
  70: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
  71: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
  72: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"
};

// Separate images for women's Style Studio products
const studioProductPhotos = {
  24: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
  62: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85",
  49: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85"
};

// REAL PRODUCT IMAGE MAPPING
const realProductImages = {
  24: "images/women-white-blouse.png",
  66: "images/men-olive-shirt.png"
};
const productImage = (p) => {
  const gallery = categoryPhotos[p.c] || categoryPhotos.Tops;

  return (
    realProductImages[p.id] ||
    p.img ||
    photos[p.id] ||
    productPhotos[p.id] ||
    gallery[(p.id - 1) % gallery.length]
  );
};
const img = p => `
  <img src="${productImage(p)}" alt="${p.n}" loading="lazy">
`;

const $ = s => document.querySelector(s);
const inr = n => "₹" + n.toLocaleString("en-IN");

let gender = "Men";
let cat = "All";
let term = "";
let sort = "featured";
let cart = [];
let pick = {};

try {
  cart = JSON.parse(localStorage.getItem("loomwell-cart") || "[]") || [];
} catch(e) {
  cart = [];
}

const save = () => {
  try {
    localStorage.setItem("loomwell-cart", JSON.stringify(cart));
  } catch(e) {}
};

P.forEach(p => {
  pick[p.id] = p.s.find(x => !p.o.includes(x));
});
function chips(){
  const categories = [
    "All",
    "Tops",
    "Dresses",
    "Bottoms",
    "Outerwear",
    "Ethnic Wear",
    "Footwear",
    "Bags",
    "Accessories"
  ];

  $("#chips").innerHTML =
    categories.map(c =>
      `<button class="chip" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`
    ).join("") +
    `<select id="sort" aria-label="Sort products">
      <option value="featured">Featured</option>
      <option value="low">Price: low to high</option>
      <option value="high">Price: high to low</option>
    </select>`;

  $("#sort").value = sort;
}

function shop() {
  let L = P.filter(p =>
    p.g === gender &&
    (cat === "All" || p.c === cat) &&
    (p.n + " " + p.c).toLowerCase().includes(term)
  );

  if (sort === "low") L.sort((a,b) => a.p-b.p);
  if (sort === "high") L.sort((a,b) => b.p-a.p);

  $("#grid").innerHTML = L.length
    ? L.map(p => `
      <article class="card">
        <div class="pic" data-view="${p.id}">
          ${img(p)}
        </div>

        <div class="info">
          <div>
            <h3 data-view="${p.id}" style="cursor:pointer">${p.n}</h3>
            <small>${p.c}</small>
          </div>

          <div class="price">${inr(p.p)}</div>

          <div class="sizes" role="group" aria-label="Size for ${p.n}">
            ${p.s.map(z => `
              <button class="sz"
                data-id="${p.id}"
                data-z="${z}"
                aria-pressed="${pick[p.id]===z}"
                ${p.o.includes(z) ? "disabled" : ""}>
                ${z}
              </button>
            `).join("")}
          </div>

          <button class="add" data-add="${p.id}">Add to cart</button>
        </div>
      </article>
    `).join("")
    : `<p class="empty">No products found in this collection.</p>`;

  $(".hero h1").textContent =
    gender === "Men" ? "Men's Everyday Collection." : "Women's Everyday Collection.";

  $(".hero p").textContent =
    gender === "Men"
      ? "Explore everyday essentials, shirts, denim and modern outerwear."
      : "Discover tops, dresses and effortless everyday styles.";
}

function renderHomeProducts() {
  const newArrivals = [...P].slice(-8).reverse();

  const bestSellers = [13, 5, 18, 28, 11, 42, 37, 57]
    .map(id => P.find(p => p.id === id))
    .filter(Boolean);

  const card = p => `
    <article class="home-product-card">
      <button class="home-product-image"
        data-view="${p.id}"
        aria-label="View ${p.n}">
        <img src="${productImage(p)}"
          alt="${p.n}"
          loading="lazy">
        <span class="quick-view">QUICK VIEW ↗</span>
      </button>

      <div class="home-product-meta">
        <div>
          <h3 data-view="${p.id}">${p.n}</h3>
          <p>${p.c}</p>
        </div>
        <strong>${inr(p.p)}</strong>
      </div>
    </article>`;

  const arrivals = document.querySelector("#newArrivalGrid");
  const best = document.querySelector("#bestSellerGrid");

  if (arrivals) arrivals.innerHTML = newArrivals.map(card).join("");
  if (best) best.innerHTML = bestSellers.map(card).join("");
}
function openProduct(id) {
  const p = P.find(x => x.id === Number(id));
  if (!p) return;

  $("#productDetails").innerHTML = `
    <div class="product-details-grid">
      <img src="${productImage(p)}" alt="${p.n}">

      <div>
        <small>${p.c} · ${p.g}</small>
        <h2>${p.n}</h2>
        <div class="price">${inr(p.p)}</div>

        <p class="product-description">
          Discover everyday style with this
          versatile wardrobe essential.
          Designed for comfortable everyday wear.
        </p>

        <strong>Select your size</strong>

        <div class="sizes">
          ${p.s.map(z => `
            <button
              class="sz modal-size"
              data-modal-size="${z}"
              aria-pressed="${pick[p.id] === z}"
              ${p.o.includes(z) ? "disabled" : ""}>
              ${z}
            </button>
          `).join("")}
        </div>

        <button class="add" data-modal-add="${p.id}">
          ADD TO CART · ${inr(p.p)}
        </button>
      </div>
    </div>
  `;

  $("#productOverlay").classList.add("active");
}

function closeProduct() {
  $("#productOverlay").classList.remove("active");
}

// CART TOTALS
function totals() {
  const sub = cart.reduce((a,i) => a + i.p * i.q, 0);
  const ship = sub === 0 || sub >= 2999 ? 0 : 99;

  return {
    sub,
    ship,
    tot: sub + ship
  };
}

function sumHtml(t) {
  return `
    <div>
      <span>Subtotal</span>
      <span>${inr(t.sub)}</span>
    </div>
    <div>
      <span>Delivery</span>
      <span>${t.ship ? inr(t.ship) : "Free"}</span>
    </div>
    <div class="tot">
      <span>Total</span>
      <span>${inr(t.tot)}</span>
    </div>
  `;
}

// UPDATE CART DISPLAY
function paint() {
  const t = totals();
  const n = cart.reduce((a,i) => a + i.q, 0);

  $("#cnt").textContent = n;

  $("#items").innerHTML = cart.length
    ? cart.map((i,k) => {
        const p = P.find(x => x.id === i.id);

        return `
          <div class="row">
            <div class="pic">${img(p)}</div>

            <div>
              <strong>${p.n}</strong>
              <br>
              <small>Size ${i.z} · ${inr(i.p)}</small>

              <div class="qty">
                <button data-q="${k}" data-d="-1">−</button>
                <span>${i.q}</span>
                <button data-q="${k}" data-d="1">+</button>
              </div>
            </div>

            <div style="text-align:right">
              <strong>${inr(i.p * i.q)}</strong>
              <br>
              <button class="rm" data-rm="${k}">Remove</button>
            </div>
          </div>
        `;
      }).join("")
    : `<p class="empty">Your cart is empty. Add something from the shop.</p>`;

  $("#sum").innerHTML =
    sumHtml(t) +
    `<a class="go" href="#checkout" aria-disabled="${!cart.length}">
      Go to checkout
    </a>`;

  $("#osl").innerHTML = cart.map(i => {
    const p = P.find(x => x.id === i.id);

    return `
      <div>
        <span>${p.n} (${i.z}) × ${i.q}</span>
        <span>${inr(i.p * i.q)}</span>
      </div>
    `;
  }).join("") || "<p>No items in your cart.</p>";

  $("#ost").innerHTML = sumHtml(t);

  save();
}

// NOTIFICATION
function toast(m) {
  const e = $("#toast");

  e.textContent = m;
  e.classList.add("on");

  clearTimeout(toast.t);

  toast.t = setTimeout(() => {
    e.classList.remove("on");
  }, 1600);
}

// CART DRAWER
function drawer(on) {
  $("#drawer").classList.toggle("on",on);
  $("#scrim").classList.toggle("on",on);
  $("#drawer").setAttribute("aria-hidden",!on);
}

// PAGE NAVIGATION
function route() {
  const co = location.hash === "#checkout";

  const home =
    location.hash === "" ||
    location.hash === "#home";

  $("#home").style.display =
    (!co && home) ? "block" : "none";

  $("#shop").style.display =
    (!co && !home) ? "block" : "none";

  $("#checkout").style.display =
    co ? "grid" : "none";

  if (co) {
    drawer(false);

    if (!cart.length && $("#done").style.display !== "block") {
      location.hash = "home";
      return;
    }
  }

  window.scrollTo(0,0);
}

// ALL CLICK EVENTS
document.addEventListener("click",e => {
  const b = e.target.closest("button,a,[data-view]");
  if (!b) return;

  if (b.hasAttribute("data-scroll-studio")) {
    $("#style-studio").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (b.hasAttribute("data-build-look")) {
    buildStudioLook();
    return;
  }

  if (b.dataset.studioSwap !== undefined) {
    swapStudioItem(Number(b.dataset.studioSwap));
    return;
  }

  if (b.hasAttribute("data-studio-add")) {
    addStudioLookToCart();
    return;
  }

  if (b.dataset.view) {
    openProduct(b.dataset.view);
    return;
  }

  if (b.dataset.modalSize) {
    const overlay = $("#productOverlay");

    overlay.querySelectorAll(".modal-size").forEach(btn => {
      btn.setAttribute(
        "aria-pressed",
        btn.dataset.modalSize === b.dataset.modalSize
      );
    });

    const id = Number(
      overlay.querySelector("[data-modal-add]").dataset.modalAdd
    );

    pick[id] = b.dataset.modalSize;
    return;
  }

  if (b.dataset.modalAdd) {
    const id = Number(b.dataset.modalAdd);
    const product = P.find(p => p.id === id);
    const size = pick[id];

    if (!size) {
      toast("Please select a size");
      return;
    }

    const existing = cart.find(
      item => item.id === id && item.z === size
    );

    if (existing) {
      existing.q++;
    } else {
      cart.push({
        id,
        z: size,
        p: product.p,
        q: 1
      });
    }

    paint();
    closeProduct();
    toast(product.n + " added to cart");
    return;
  }

  if (b.dataset.homeCategory) {
    gender = b.dataset.homeGender || gender;
    cat = b.dataset.homeCategory;
    term = "";

    $("#q").value = "";

    chips();
    shop();

    location.hash = gender.toLowerCase();
    return;
  }

  if (b.dataset.gender) {
    gender = b.dataset.gender;
    cat = "All";
    term = "";

    $("#q").value = "";

    document.querySelectorAll(".navlink").forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.gender === gender
      );
    });

    chips();
    shop();

    location.hash = gender.toLowerCase();
    return;
  }

  if (b.dataset.c) {
    cat = b.dataset.c;
    chips();
    shop();
  }

  else if (b.dataset.z) {
    pick[b.dataset.id] = b.dataset.z;
    shop();
  }

  else if (b.dataset.add) {
    const p = P.find(x => x.id == b.dataset.add);
    const z = pick[p.id];

    const existing = cart.find(
      i => i.id === p.id && i.z === z
    );

    if (existing) {
      existing.q++;
    } else {
      cart.push({
        id: p.id,
        z,
        p: p.p,
        q: 1
      });
    }

    paint();
    toast(p.n + " added to cart");
  }

  else if (b.dataset.q !== undefined) {
    const i = cart[Number(b.dataset.q)];

    i.q += Number(b.dataset.d);

    if (i.q < 1) {
      cart.splice(Number(b.dataset.q),1);
    }

    paint();
  }

  else if (b.dataset.rm !== undefined) {
    cart.splice(Number(b.dataset.rm),1);
    paint();
  }
});

// FILTER AND SEARCH EVENTS
$("#chips").addEventListener("change",e => {
  if (e.target.id === "sort") {
    sort = e.target.value;
    shop();
  }
});

$("#q").addEventListener("input",e => {
  term = e.target.value.trim().toLowerCase();
  shop();
});

// DRAWER BUTTONS
$("#open").onclick = () => drawer(true);
$("#close").onclick = () => drawer(false);
$("#scrim").onclick = () => drawer(false);

// QUICK VIEW CLOSE
$("#productClose").onclick = closeProduct;

$("#productOverlay").onclick = e => {
  if (e.target.id === "productOverlay") {
    closeProduct();
  }
};

document.addEventListener("keydown",e => {
  if (e.key === "Escape") {
    drawer(false);
    closeProduct();
  }
});

// CHECKOUT FORM
$("#form").addEventListener("submit",e => {
  e.preventDefault();

  if (!cart.length) {
    toast("Your cart is empty");
    return;
  }

  const id =
    "LW" + Math.floor(100000 + Math.random() * 900000);

  const t = totals();

  $("#donetxt").textContent =
    `Thanks, ${$("#fn").value}. Order ${id} for ${inr(t.tot)} will be delivered to ${$("#ci").value} (${$("#pay").value}).`;

  cart = [];
  paint();

  $("#form").parentElement.style.display = "none";
  $(".os").style.display = "none";
  $("#done").style.display = "block";
});

// PAGE HASH CHANGE
window.addEventListener("hashchange",() => {
  if (location.hash === "") {
    $("#form").parentElement.style.display = "";
    $(".os").style.display = "";
    $("#done").style.display = "none";
  }

  route();
});

// NEWSLETTER
const newsletterForm =
  document.querySelector("#newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit",e => {
    e.preventDefault();

    const message =
      document.querySelector("#newsletterMessage");

    message.textContent =
      "Thank you for joining the Loomwell list.";

    newsletterForm.reset();
  });
}


// ==============================
// LOOMWELL STYLE STUDIO
// ==============================

let currentStudioLook = [];
let studioBuildCount = 0;

function studioAvailable(g, category) {
  return P.filter(p =>
    p.g === g &&
    p.c === category &&
    p.s.some(size => !p.o.includes(size))
  );
}

function studioPick(g, category, mood, used) {
  const pool = studioAvailable(g, category).filter(p => !used.includes(p.id));
  if (!pool.length) return null;

  const moodWords = {
    Minimal: ["classic", "linen", "white", "straight", "slim", "minimal", "beige", "black"],
    Relaxed: ["relaxed", "oversized", "casual", "jogger", "cargo", "cotton"],
    Classic: ["classic", "formal", "oxford", "straight", "leather", "linen"],
    Statement: ["printed", "graphic", "floral", "satin", "party", "bold", "embroidered"]
  };

  const words = moodWords[mood] || moodWords.Minimal;
  const ranked = pool.map(p => {
    const name = p.n.toLowerCase();
    const score = words.reduce((total, word) => total + (name.includes(word) ? 2 : 0), 0);
    return { product: p, score };
  }).sort((a,b) => b.score - a.score);

  const bestScore = ranked[0].score;
  const best = ranked.filter(x => x.score === bestScore);
  const chosen = best[studioBuildCount % best.length].product;
  return chosen;
}

function buildStudioLook() {
  const g = $("#studioGender").value;
  const occasion = $("#studioOccasion").value;
  const mood = $("#studioMood").value;

  let categories;

  if (occasion === "Traditional") {
    categories = ["Ethnic Wear", "Footwear", "Accessories"];
  } else if (occasion === "Dinner") {
    categories = g === "Women"
      ? ["Dresses", "Footwear", "Bags"]
      : ["Tops", "Bottoms", "Footwear"];
  } else if (occasion === "Office") {
    categories = ["Tops", "Bottoms", g === "Women" ? "Bags" : "Footwear"];
  } else if (occasion === "Travel") {
    categories = ["Tops", "Bottoms", "Footwear", "Outerwear"];
  } else {
    categories = ["Tops", "Bottoms", "Footwear"];
  }

  const used = [];
  const look = [];

  categories.forEach(category => {
    const product = studioPick(g, category, mood, used);
    if (product) {
      used.push(product.id);
      look.push(product);
    }
  });

  // If the selected occasion has limited products, fill from available everyday categories.
  ["Tops", "Bottoms", "Footwear", "Accessories"].forEach(category => {
    if (look.length < 3 && !categories.includes(category)) {
      const product = studioPick(g, category, mood, used);
      if (product) {
        used.push(product.id);
        look.push(product);
      }
    }
  });

  if (!look.length) {
    $("#studioResult").innerHTML = `
      <div class="studio-empty">
        <span class="studio-empty-icon">✳</span>
        <div><strong>We're still styling this edit.</strong>
        <p>Try another occasion or customer group.</p></div>
      </div>`;
    return;
  }

  currentStudioLook = look;
  studioBuildCount++;
  renderStudioLook(g, occasion, mood);
}

function renderStudioLook(g, occasion, mood) {
  const total = currentStudioLook.reduce((sum,p) => sum + p.p, 0);

  const cards = currentStudioLook.map((p,index) => {
    const availableSizes = p.s.filter(size => !p.o.includes(size));
    const selectedSize = pick[p.id] && availableSizes.includes(pick[p.id])
      ? pick[p.id]
      : availableSizes[0];

    return `
      <article class="studio-item">
        <img class="studio-item-image" src="${productImage(p)}" alt="${p.n}">
        <div class="studio-item-info">
          <small>${p.c}</small>
          <strong>${p.n}</strong>
          <span class="studio-item-price">${inr(p.p)}</span>
        </div>
        <div class="studio-item-controls">
          <select aria-label="Choose size for ${p.n}" data-studio-size="${p.id}">
            ${availableSizes.map(size => `
              <option value="${size}" ${size === selectedSize ? "selected" : ""}>${size}</option>
            `).join("")}
          </select>
          <button type="button" data-studio-swap="${index}">SWAP ↻</button>
        </div>
      </article>
    `;
  }).join("");

  $("#studioResult").innerHTML = `
    <div class="studio-look-heading">
      <div>
        <span>YOUR ${mood.toUpperCase()} EDIT · ${occasion.toUpperCase()}</span>
        <h3>A look put together for you.</h3>
      </div>
      <strong class="studio-look-total">${inr(total)}</strong>
    </div>
    <div class="studio-items">${cards}</div>
    <button type="button" class="studio-add-all" data-studio-add>
      ADD THE COMPLETE LOOK TO CART ↗
    </button>
    <p class="studio-disclaimer">
      Outfit suggestions are generated from Loomwell's current product catalogue.
      You can change each size or swap any item before adding the look.
    </p>
  `;
}

function swapStudioItem(index) {
  const current = currentStudioLook[index];
  if (!current) return;

  const g = $("#studioGender").value;
  const mood = $("#studioMood").value;
  const used = currentStudioLook
    .filter((p,i) => i !== index)
    .map(p => p.id);

  const replacement = studioPick(g, current.c, mood, used);
  if (!replacement || replacement.id === current.id) {
    toast("No other item available in this category");
    return;
  }

  currentStudioLook[index] = replacement;
  renderStudioLook(
    g,
    $("#studioOccasion").value,
    mood
  );
}

function addStudioLookToCart() {
  if (!currentStudioLook.length) {
    toast("Build your look first");
    return;
  }

  currentStudioLook.forEach(p => {
    const sizeControl = document.querySelector(`[data-studio-size="${p.id}"]`);
    const size = sizeControl ? sizeControl.value : p.s.find(s => !p.o.includes(s));
    const existing = cart.find(item => item.id === p.id && item.z === size);

    if (existing) {
      existing.q++;
    } else {
      cart.push({ id: p.id, z: size, p: p.p, q: 1 });
    }
  });

  paint();
  toast("Your complete look has been added to the cart");
}

// Style Studio controls use the existing delegated click listener.

// INITIALIZE WEBSITE
chips();
shop();
renderHomeProducts();
paint();
route();