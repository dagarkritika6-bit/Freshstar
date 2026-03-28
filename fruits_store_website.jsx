import React, { useEffect, useMemo, useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Star,
  Truck,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Plus,
  Minus,
  User,
  CreditCard,
  CheckCircle2,
  Heart,
  ArrowLeft,
  Package,
  TicketPercent,
  Shield,
  Filter,
  Clock3,
  Sparkles,
  MessageCircle,
  Globe,
  Leaf,
  ChevronDown,
  BadgePercent,
  SlidersHorizontal,
  MapPinned,
  Clock,
  Database,
  Layers3,
  Store,
  PackageCheck,
  IndianRupee,
} from "lucide-react";

export default function FruitsStoreWebsite() {
  const fruitImage = "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=900&q=80";
  const vegetableImage = "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80";
  const exoticImage = "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=900&q=80";
  const comboImage = "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=900&q=80";
  const subscriptionImage = "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=80";

  const productGalleries = {
  "Fresh Cherry": [
    "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=80"
  ],
  "Rainier Cherry": [
    "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=80"
  ],
  "Fig (Fresh Anjeer)": [
    "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80"
  ],
  "Button Mushroom (Premium Grade)": [
    "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=900&q=80"
  ],
  "Pak Choi": [
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80"
  ]
};

  const exactProductImages = {
    "Apple (Shimla)": "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=900&q=80",
    "Apple (Granny Smith)": "https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=900&q=80",
    "Apple (Honeycrisp)": "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=900&q=80",
    "Apple (Fuji)": "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=900&q=80",
    "Apple (Red Delicious)": "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?auto=format&fit=crop&w=900&q=80",
    "Apple – Washington USA Royal Gala": "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=900&q=80",
    "Apple – Royal Gala (Italy)": "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=900&q=80",
    "Apple – Italy Crisp & Sweet": "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=900&q=80",
    "Green Apple": "https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&w=900&q=80",
    "Banana (Robusta)": "https://images.unsplash.com/photo-1574226516831-e1dff420e37f?auto=format&fit=crop&w=900&q=80",
    "Banana (Yelakki / Elaichi Banana)": "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=900&q=80",
    "Orange (Nagpur)": "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=900&q=80",
    "Orange (Navel)": "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=900&q=80",
    "Orange (Valencia)": "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=900&q=80",
    "Kinnow / Malta": "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=900&q=80",
    "Grapes (Green)": "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=900&q=80",
    "Grapes (Black)": "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=900&q=80",
    "Grapes (Red)": "https://images.unsplash.com/photo-1515778767554-32117e7373b1?auto=format&fit=crop&w=900&q=80",
    "Grapes – Red Globe (With Seeds)": "https://images.unsplash.com/photo-1515778767554-32117e7373b1?auto=format&fit=crop&w=900&q=80",
    "Grapes – Red Seedless": "https://images.unsplash.com/photo-1515778767554-32117e7373b1?auto=format&fit=crop&w=900&q=80",
    "Mango (Alphonso)": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
    "Mango (Kesar)": "https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=900&q=80",
    "Mango (Langda)": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
    "Mango (Dasheri)": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
    "Papaya": "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=900&q=80",
    "Pineapple": "https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=900&q=80",
    "Pomegranate": "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80",
    "Organic Pomegranate": "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80",
    "Watermelon": "https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=900&q=80",
    "Muskmelon (Kharbuja)": "https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80",
    "Japan Melon": "https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80",
    "Sweet Lime (Mosambi)": "https://images.unsplash.com/photo-1582281298055-e25b84a30b0b?auto=format&fit=crop&w=900&q=80",
    "Guava": "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?auto=format&fit=crop&w=900&q=80",
    "Sapota (Chiku)": "https://images.unsplash.com/photo-1631292784640-2b24be784d5d?auto=format&fit=crop&w=900&q=80",
    "Custard Apple (Sitaphal)": "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80",
    "Litchi": "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80",
    "Logan Lychee": "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80",
    "Jamun": "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80",
    "Coconut (Whole)": "https://images.unsplash.com/photo-1581375273702-25a7d2f6fd7a?auto=format&fit=crop&w=900&q=80",
    "Coconut (Tender)": "https://images.unsplash.com/photo-1581375273702-25a7d2f6fd7a?auto=format&fit=crop&w=900&q=80",
    "Dates (Fresh)": "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=900&q=80",
    "Kimia Gold Dates": "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=900&q=80",
    "Strawberry (Fresh)": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "Raspberry (Fresh)": "https://images.unsplash.com/photo-1577069861033-55d04cec4ef5?auto=format&fit=crop&w=900&q=80",
    "Blueberry (Fresh)": "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=900&q=80",
    "Blackberry": "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80",
    "Cranberry (Fresh)": "https://images.unsplash.com/photo-1577003833619-76bbd7f82948?auto=format&fit=crop&w=900&q=80",
    "Mulberry": "https://images.unsplash.com/photo-1596591606875-2d347ba9c155?auto=format&fit=crop&w=900&q=80",
    "Gooseberry – Husk Cherry": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
    "Passion Fruit – Purple": "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=900&q=80",
    "Fresh Cherry": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "Red Cherry (Sweet)": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "Dark Cherry (Black / Bing)": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "Rainier Cherry": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "Sour Cherry (Tart)": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80",
    "Avocado": "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?auto=format&fit=crop&w=900&q=80",
    "Kiwi (Green)": "https://images.unsplash.com/photo-1610917040803-1fccf9623064?auto=format&fit=crop&w=900&q=80",
    "Dragon Fruit – Red": "https://images.unsplash.com/photo-1528821154947-1aa3d1b74941?auto=format&fit=crop&w=900&q=80",
    "Pear (Beauty Pear)": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80",
    "Plum": "https://images.unsplash.com/photo-1629828874514-51d8f87e5f1f?auto=format&fit=crop&w=900&q=80",
    "Peach": "https://images.unsplash.com/photo-1629828874514-51d8f87e5f1f?auto=format&fit=crop&w=900&q=80",
    "Nectarine": "https://images.unsplash.com/photo-1629828874514-51d8f87e5f1f?auto=format&fit=crop&w=900&q=80",
    "Fig (Fresh Anjeer)": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80",
    "Persimmon (Amarphal)": "https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80",
    "Mangosteen": "https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=900&q=80",
    "Indian Jujube (Ber / Bor)": "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=900&q=80",
    "Jackfruit (Kathal / Fanas)": "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=900&q=80",
    "Indian Gooseberry (Amla)": "https://images.unsplash.com/photo-1615485925873-d6cb375aab0a?auto=format&fit=crop&w=900&q=80",
    "Wood Apple (Bael)": "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=900&q=80",
    "Star Fruit (Kamrakh)": "https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80",
    "Grapefruit": "https://images.unsplash.com/photo-1577234286642-fc512a5f8f11?auto=format&fit=crop&w=900&q=80",
    "Baby Mandarin (Mini Oranges)": "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=900&q=80",
    "Potato (Regular)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Potato (Baby)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Sweet Potato": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Onion (Red)": "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80",
    "Onion (White)": "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80",
    "Onion (Yellow)": "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80",
    "Shallots (Small Onion)": "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80",
    "Carrot (Orange)": "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80",
    "Carrot (Red/Desi)": "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80",
    "Beetroot": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Radish (White)": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Radish (Pink)": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Radish (Red)": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Turnip": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Turnip Greens": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Yam (Suran)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Elephant Foot Yam (Zimikand)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Colocasia Root (Arvi)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Kachalu (Small Yam)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Cassava (Tapioca)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Spring Onion Bulb": "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80",
    "Lotus Root": "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Spinach (Palak)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Fenugreek Leaves (Methi)": "https://images.unsplash.com/photo-1625944525533-473f1c8a3f3b?auto=format&fit=crop&w=900&q=80",
    "Fenugreek Stems": "https://images.unsplash.com/photo-1625944525533-473f1c8a3f3b?auto=format&fit=crop&w=900&q=80",
    "Dill Leaves (Suva / Shepu)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Amaranthus Green (Tandelja / Chaulai)": "https://images.unsplash.com/photo-1604908176997-4311c45e0f2b?auto=format&fit=crop&w=900&q=80",
    "Amaranthus Red (Lal Bhaji)": "https://images.unsplash.com/photo-1604908176997-4311c45e0f2b?auto=format&fit=crop&w=900&q=80",
    "Mint Leaves (Pudina / Fudina)": "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=900&q=80",
    "Coriander Leaves": "https://images.unsplash.com/photo-1604908176997-4311c45e0f2b?auto=format&fit=crop&w=900&q=80",
    "Curry Leaves": "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=900&q=80",
    "Bathua": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Gongura": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Malabar Spinach (Basale Soppu)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Mustard Leaves (Sarson)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Drumstick Leaves (Moringa)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Colocasia Leaves (Arvi Patra)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Onion Leaves (Pyaz Bhaji)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Kulfa / Purslane": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Cabbage (Green)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Cauliflower": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Bottle Gourd (Dudhi / Lauki)": "https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80",
    "Ridge Gourd (Turai)": "https://images.unsplash.com/photo-1592928302636-c83cf1e1c9e1?auto=format&fit=crop&w=900&q=80",
    "Sponge Gourd": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "Bitter Gourd (Karela)": "https://images.unsplash.com/photo-1592928302636-c83cf1e1c9e1?auto=format&fit=crop&w=900&q=80",
    "Snake Gourd (Chichinda)": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "Ivy Gourd (Tindora)": "https://images.unsplash.com/photo-1592928302636-c83cf1e1c9e1?auto=format&fit=crop&w=900&q=80",
    "Pumpkin": "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=900&q=80",
    "Ash Gourd (Petha)": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "Pointed Gourd (Parwal)": "https://images.unsplash.com/photo-1592928302636-c83cf1e1c9e1?auto=format&fit=crop&w=900&q=80",
    "Tinda (Apple Gourd)": "https://images.unsplash.com/photo-1592928302636-c83cf1e1c9e1?auto=format&fit=crop&w=900&q=80",
    "Kantola / Spiny Gourd": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "French Beans – Fanshi (Gujarati)": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Cluster Beans (Gawar)": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Cowpea (Chawli)": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Papdi (Flat Beans)": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Hyacinth Beans – Valor / Sem": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Surti Valor": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Peas (Fresh)": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Sweet Corn": "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80",
    "Baby Corn": "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80",
    "Drumstick (Stick / Pod)": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Tomato (Desi)": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
    "Tomato (Hybrid)": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
    "Tomato (Cherry)": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
    "Cucumber (Desi)": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "Cucumber (English)": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "Capsicum (Green)": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Green Chilli (Long)": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Green Chilli (Medium)": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Green Chilli (Small)": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Red Chilli (Fresh)": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Okra (Bhindi)": "https://images.unsplash.com/photo-1664289240756-2ee7ef1d0e2b?auto=format&fit=crop&w=900&q=80",
    "Raw Banana": "https://images.unsplash.com/photo-1574226516831-e1dff420e37f?auto=format&fit=crop&w=900&q=80",
    "Raw Papaya": "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=900&q=80",
    "Brinjal / Ringan – Black Long": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
    "Brinjal / Ringan – Big Round (Bhartha Special)": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
    "Brinjal / Ringan – Small Green (Ravya)": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
    "Brinjal / Ringan – Small Purple (Ravya)": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
    "Brinjal / Ringan – Small White": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
    "Lemon": "https://images.unsplash.com/photo-1582281298055-e25b84a30b0b?auto=format&fit=crop&w=900&q=80",
    "Ginger": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Thai Ginger (Galangal)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Turmeric (Mature)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Green Turmeric (Fresh / Kacchi Haldi)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Amba Halder (Mango Turmeric)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Garlic": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Spring Garlic": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Garlic – Peeled": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Lemongrass": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Coriander Root": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Kaffir Lime Leaves": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Chilli – Picador": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Iceberg Lettuce": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Romaine Lettuce": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Butterhead Lettuce": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Lollo Rosso Lettuce": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Leafy Lettuce": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Baby Spinach": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Arugula (Rocket / Roquette Wild)": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "American Kale": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Swiss Chard": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Thai Mix Greens": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Microgreen Mix": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "Edible Flowers": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
    "Asparagus": "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=900&q=80",
    "White Asparagus": "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=900&q=80",
    "Baby Carrots": "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80",
    "Black Carrot": "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80",
    "Rainbow Coloured Carrots": "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80",
    "Parsnip": "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80",
    "Celery": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    "Celery Root (Celeriac)": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    "Leeks": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    "Bell Pepper – Red": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Bell Pepper – Yellow": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Bell Pepper – Orange": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Bangkok Red Chilli (Long)": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Thai Bird Chilli": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80",
    "Zucchini – Green": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "Zucchini – Yellow": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80",
    "Snow Peas": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Pak Choi": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    "Bok Choy": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    "Chinese Cabbage (Napa)": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Brussels Sprouts": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Red Cabbage": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Button Mushroom (Premium Grade)": "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80",
    "Cremini Mushroom": "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80",
    "King Oyster Mushroom": "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=900&q=80",
    "Shimeji Mushroom – White": "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=900&q=80",
    "Enoki Mushroom": "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=900&q=80",
    "Portobello Mushroom": "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80",
    "Italian Basil": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Thyme (Fresh)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Oregano (Fresh)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Rosemary (Fresh)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Sage (Fresh)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Chives (Fresh)": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Curled Parsley": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Edamame – Fresh": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Frozen Edamame – With Pods": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Frozen Edamame – Peeled": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Mung Sprouts": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    "Organic Palak": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    "Organic Methi": "https://images.unsplash.com/photo-1625944525533-473f1c8a3f3b?auto=format&fit=crop&w=900&q=80",
    "Organic Tandelja": "https://images.unsplash.com/photo-1604908176997-4311c45e0f2b?auto=format&fit=crop&w=900&q=80",
    "Organic Tomato": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
    "Organic Banana": "https://images.unsplash.com/photo-1574226516831-e1dff420e37f?auto=format&fit=crop&w=900&q=80",
    "Organic Mango": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
    "Organic Ginger": "https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80",
    "Organic Sweet Potato": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
    "Mixed Fruit Basket": "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=900&q=80",
    "Mixed Vegetable Basket": "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=900&q=80",
    "Leafy Greens Combo": "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=900&q=80",
    "Daily Cooking Veg Box": "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=900&q=80",
    "Organic Veg Box": "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=900&q=80",
    "Weekly Fruit Box": "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=80"
  };

  const productImageRules = [
    { keywords: ["honeycrisp"], images: ["https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["fuji"], images: ["https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["granny smith", "green apple"], images: ["https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["apple"], images: ["https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["banana"], images: ["https://images.unsplash.com/photo-1574226516831-e1dff420e37f?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["orange", "kinnow", "malta", "mosambi", "mandarin", "grapefruit"], images: ["https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1582281298055-e25b84a30b0b?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["grapes"], images: ["https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1515778767554-32117e7373b1?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["mango"], images: ["https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["papaya"], images: ["https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["pineapple"], images: ["https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["pomegranate"], images: ["https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["watermelon"], images: ["https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["muskmelon", "japan melon", "melon"], images: ["https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["guava"], images: ["https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["sapota", "chiku"], images: ["https://images.unsplash.com/photo-1631292784640-2b24be784d5d?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["custard apple", "sitaphal"], images: ["https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["litchi", "lychee"], images: ["https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["jamun", "blackberry", "mulberry"], images: ["https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["dates", "kimia"], images: ["https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["strawberry"], images: ["https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["raspberry"], images: ["https://images.unsplash.com/photo-1577069861033-55d04cec4ef5?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["blueberry"], images: ["https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["cranberry"], images: ["https://images.unsplash.com/photo-1577003833619-76bbd7f82948?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["gooseberry", "amla"], images: ["https://images.unsplash.com/photo-1615485925873-d6cb375aab0a?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["passion fruit"], images: ["https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["cherry"], images: ["https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["pear"], images: ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["plum", "peach", "nectarine"], images: ["https://images.unsplash.com/photo-1629828874514-51d8f87e5f1f?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["jujube", "ber"], images: ["https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["coconut"], images: ["https://images.unsplash.com/photo-1581375273702-25a7d2f6fd7a?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["avocado"], images: ["https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["kiwi"], images: ["https://images.unsplash.com/photo-1610917040803-1fccf9623064?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["dragon fruit"], images: ["https://images.unsplash.com/photo-1528821154947-1aa3d1b74941?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["fig", "anjeer"], images: ["https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["persimmon"], images: ["https://images.unsplash.com/photo-1603048719539-9ecb4b2bc5f5?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["mangosteen"], images: ["https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["jackfruit", "kathal", "fanas"], images: ["https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["wood apple", "bael", "star fruit", "kamrakh"], images: ["https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["potato", "sweet potato", "yam", "suran", "cassava", "arvi", "kachalu"], images: ["https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["onion", "shallot", "spring onion"], images: ["https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["carrot", "parsnip"], images: ["https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["beetroot", "radish", "turnip", "lotus root"], images: ["https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["spinach", "palak", "methi", "dill", "mint", "coriander", "curry leaves", "mustard", "moringa", "purslane", "bathua", "gongura", "amaranthus", "malabar spinach", "colocasia leaves", "onion leaves"], images: ["https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1604908176997-4311c45e0f2b?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["cabbage", "cauliflower", "broccoli", "brussels sprouts", "napa"], images: ["https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["bottle gourd", "lauki", "dudhi", "ridge gourd", "turai", "sponge gourd", "bitter gourd", "karela", "snake gourd", "ivy gourd", "tindora", "pumpkin", "ash gourd", "parwal", "tinda", "kantola", "zucchini", "cucumber"], images: ["https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1592928302636-c83cf1e1c9e1?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["beans", "gawar", "chawli", "papdi", "valor", "peas", "snow peas", "edamame", "mung sprouts", "sweet corn", "baby corn", "drumstick"], images: ["https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["tomato"], images: ["https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["capsicum", "bell pepper", "chilli"], images: ["https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["okra", "bhindi"], images: ["https://images.unsplash.com/photo-1664289240756-2ee7ef1d0e2b?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["brinjal", "eggplant", "ringan"], images: ["https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["lemon", "lime"], images: ["https://images.unsplash.com/photo-1582281298055-e25b84a30b0b?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["ginger", "galangal", "turmeric", "garlic", "lemongrass", "basil", "thyme", "oregano", "rosemary", "sage", "chives", "parsley", "kaffir"], images: ["https://images.unsplash.com/photo-1615485500784-8e990f9900f7?auto=format&fit=crop&w=900&q=80"] },
    { keywords: ["lettuce", "kale", "swiss chard", "mix greens", "microgreen", "pak choi", "bok choy", "celery", "leeks", "asparagus", "mushroom"], images: ["https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"] }
  ];

  const inferProductGallery = (name, category) => {
    if (productGalleries[name]) return productGalleries[name];
    if (exactProductImages[name]) return [exactProductImages[name]];
    const lower = name.toLowerCase();
    const rule = productImageRules.find((entry) => entry.keywords.some((keyword) => lower.includes(keyword)));
    if (rule) return rule.images;
    if (category === "Combos") return [comboImage];
    if (category === "Subscriptions") return [subscriptionImage];
    if (category === "Vegetables") return [vegetableImage];
    if (["Exotic", "Organic"].includes(category)) return [exoticImage];
    return [fruitImage];
  };

  const inferProductImage = (name, category) => inferProductGallery(name, category)[0];

  const makeProduct = (id, name, category, sizes, options = {}) => ({
    id,
    name,
    category,
    rating: options.rating ?? 4.7,
    emoji: options.emoji ?? "🥬",
    image: inferProductImage(name, category),
    gallery: inferProductGallery(name, category),
    description: options.description ?? `Fresh ${name.toLowerCase()} sourced for daily delivery.`,
    badge: options.badge ?? (category === "Exotic" ? "Exotic" : category === "Organic" ? "Organic" : category === "Combos" ? "Combo" : category === "Subscriptions" ? "Subscription" : category === "Vegetables" ? "Farm Fresh" : "Fresh"),
    longDescription: options.longDescription ?? `${name} selected for quality, freshness, and doorstep delivery across Ahmedabad and Gujarat.`,
    inStock: options.inStock ?? true,
    stockCount: options.stockCount ?? 12,
    sizes,
  });

  const gramSizes = (base250, base500, base1000) => [
    { label: "250 Gram", price: base250, unit: "250 g" },
    { label: "500 Gram", price: base500, unit: "500 g" },
    { label: "1 Kg", price: base1000, unit: "1 kg" },
  ];

  const pieceSizes = (a, b, c, labels = ["1 Piece", "2 Pieces", "4 Pieces"]) => [
    { label: labels[0], price: a, unit: labels[0].toLowerCase() },
    { label: labels[1], price: b, unit: labels[1].toLowerCase() },
    { label: labels[2], price: c, unit: labels[2].toLowerCase() },
  ];

  const dozenSizes = [
    { label: "6 Pieces", price: 35, unit: "half dozen" },
    { label: "12 Pieces", price: 60, unit: "1 dozen" },
    { label: "24 Pieces", price: 115, unit: "2 dozen" },
  ];

  const comboSizes = [
    { label: "Mini Combo", price: 249, unit: "box" },
    { label: "Family Combo", price: 499, unit: "box" },
    { label: "Mega Combo", price: 899, unit: "box" },
  ];

  const subscriptionSizes = [
    { label: "Starter Box", price: 299, unit: "weekly" },
    { label: "Family Box", price: 549, unit: "weekly" },
    { label: "Premium Box", price: 899, unit: "weekly" },
  ];

  let nextId = 1;
  const products = [
    ...[
      "Apple (Shimla)", "Apple (Granny Smith)", "Apple (Honeycrisp)", "Apple (Fuji)", "Apple (Red Delicious)",
      "Apple – Washington USA Royal Gala", "Apple – Royal Gala (Italy)", "Apple – Italy Crisp & Sweet", "Green Apple",
      "Orange (Nagpur)", "Orange (Navel)", "Orange (Valencia)", "Kinnow / Malta", "Grapes (Green)", "Grapes (Black)",
      "Grapes (Red)", "Grapes – Red Globe (With Seeds)", "Grapes – Red Seedless", "Mango (Alphonso)", "Mango (Kesar)",
      "Mango (Langda)", "Mango (Dasheri)", "Papaya", "Pineapple", "Pomegranate", "Watermelon", "Muskmelon (Kharbuja)",
      "Japan Melon", "Sweet Lime (Mosambi)", "Guava", "Sapota (Chiku)", "Custard Apple (Sitaphal)", "Litchi", "Logan Lychee",
      "Jamun", "Dates (Fresh)", "Kimia Gold Dates", "Strawberry (Fresh)", "Raspberry (Fresh)", "Blueberry (Fresh)",
      "Blackberry", "Cranberry (Fresh)", "Mulberry", "Gooseberry – Husk Cherry", "Passion Fruit – Purple", "Fresh Cherry",
      "Red Cherry (Sweet)", "Dark Cherry (Black / Bing)", "Rainier Cherry", "Sour Cherry (Tart)", "Pear (Beauty Pear)", "Plum",
      "Peach", "Nectarine", "Indian Jujube (Ber / Bor)", "Indian Gooseberry (Amla)", "Grapefruit", "Baby Mandarin (Mini Oranges)"
    ].map((name) => makeProduct(nextId++, name, "Fruits", gramSizes(35, 65, 120), { emoji: "🍎" })),

    ...[
      "Banana (Robusta)", "Banana (Yelakki / Elaichi Banana)"
    ].map((name) => makeProduct(nextId++, name, "Fruits", dozenSizes, { emoji: "🍌", badge: "Popular" })),

    ...[
      "Coconut (Whole)", "Coconut (Tender)", "Avocado", "Kiwi (Green)", "Dragon Fruit – Red", "Fig (Fresh Anjeer)",
      "Persimmon (Amarphal)", "Mangosteen", "Jackfruit (Kathal / Fanas)", "Wood Apple (Bael)", "Star Fruit (Kamrakh)"
    ].map((name) => makeProduct(nextId++, name, "Exotic", pieceSizes(49, 89, 169), { emoji: "🥭", image: exoticImage })),

    ...[
      "Potato (Regular)", "Potato (Baby)", "Sweet Potato", "Onion (Red)", "Onion (White)", "Onion (Yellow)", "Shallots (Small Onion)",
      "Carrot (Orange)", "Carrot (Red/Desi)", "Beetroot", "Radish (White)", "Radish (Pink)", "Radish (Red)", "Turnip", "Turnip Greens",
      "Yam (Suran)", "Elephant Foot Yam (Zimikand)", "Colocasia Root (Arvi)", "Kachalu (Small Yam)", "Cassava (Tapioca)",
      "Spring Onion Bulb", "Lotus Root", "Spinach (Palak)", "Fenugreek Leaves (Methi)", "Fenugreek Stems", "Dill Leaves (Suva / Shepu)",
      "Amaranthus Green (Tandelja / Chaulai)", "Amaranthus Red (Lal Bhaji)", "Mint Leaves (Pudina / Fudina)", "Coriander Leaves", "Curry Leaves",
      "Bathua", "Gongura", "Malabar Spinach (Basale Soppu)", "Mustard Leaves (Sarson)", "Drumstick Leaves (Moringa)",
      "Colocasia Leaves (Arvi Patra)", "Onion Leaves (Pyaz Bhaji)", "Kulfa / Purslane", "Cabbage (Green)", "Cauliflower",
      "Bottle Gourd (Dudhi / Lauki)", "Ridge Gourd (Turai)", "Sponge Gourd", "Bitter Gourd (Karela)", "Snake Gourd (Chichinda)",
      "Ivy Gourd (Tindora)", "Pumpkin", "Ash Gourd (Petha)", "Pointed Gourd (Parwal)", "Tinda (Apple Gourd)", "Kantola / Spiny Gourd",
      "French Beans – Fanshi (Gujarati)", "Cluster Beans (Gawar)", "Cowpea (Chawli)", "Papdi (Flat Beans)", "Hyacinth Beans – Valor / Sem",
      "Surti Valor", "Peas (Fresh)", "Sweet Corn", "Baby Corn", "Drumstick (Stick / Pod)", "Tomato (Desi)", "Tomato (Hybrid)",
      "Tomato (Cherry)", "Cucumber (Desi)", "Cucumber (English)", "Capsicum (Green)", "Green Chilli (Long)", "Green Chilli (Medium)",
      "Green Chilli (Small)", "Red Chilli (Fresh)", "Okra (Bhindi)", "Raw Banana", "Raw Papaya", "Brinjal / Ringan – Black Long",
      "Brinjal / Ringan – Big Round (Bhartha Special)", "Brinjal / Ringan – Small Green (Ravya)", "Brinjal / Ringan – Small Purple (Ravya)",
      "Brinjal / Ringan – Small White", "Lemon", "Ginger", "Thai Ginger (Galangal)", "Turmeric (Mature)", "Green Turmeric (Fresh / Kacchi Haldi)",
      "Amba Halder (Mango Turmeric)", "Garlic", "Spring Garlic", "Garlic – Peeled", "Lemongrass", "Coriander Root", "Kaffir Lime Leaves", "Chilli – Picador"
    ].map((name) => makeProduct(nextId++, name, "Vegetables", gramSizes(18, 32, 60), { emoji: "🥬", image: vegetableImage })),

    ...[
      "Iceberg Lettuce", "Romaine Lettuce", "Butterhead Lettuce", "Lollo Rosso Lettuce", "Leafy Lettuce", "Baby Spinach", "Arugula (Rocket / Roquette Wild)",
      "American Kale", "Swiss Chard", "Thai Mix Greens", "Microgreen Mix", "Edible Flowers", "Asparagus", "White Asparagus", "Baby Carrots",
      "Black Carrot", "Rainbow Coloured Carrots", "Parsnip", "Celery", "Celery Root (Celeriac)", "Leeks", "Bell Pepper – Red", "Bell Pepper – Yellow",
      "Bell Pepper – Orange", "Bangkok Red Chilli (Long)", "Thai Bird Chilli", "Zucchini – Green", "Zucchini – Yellow", "Snow Peas", "Pak Choi",
      "Bok Choy", "Chinese Cabbage (Napa)", "Brussels Sprouts", "Red Cabbage", "Button Mushroom (Premium Grade)", "Cremini Mushroom",
      "King Oyster Mushroom", "Shimeji Mushroom – White", "Enoki Mushroom", "Portobello Mushroom", "Italian Basil", "Thyme (Fresh)",
      "Oregano (Fresh)", "Rosemary (Fresh)", "Sage (Fresh)", "Chives (Fresh)", "Curled Parsley", "Edamame – Fresh", "Frozen Edamame – With Pods",
      "Frozen Edamame – Peeled", "Mung Sprouts"
    ].map((name) => makeProduct(nextId++, name, "Exotic", gramSizes(45, 85, 165), { emoji: "🥑", image: exoticImage })),

    ...[
      "Organic Pomegranate", "Organic Palak", "Organic Methi", "Organic Tandelja", "Organic Tomato", "Organic Banana", "Organic Mango", "Organic Ginger", "Organic Sweet Potato"
    ].map((name) => makeProduct(nextId++, name, "Organic", gramSizes(28, 55, 105), { emoji: "🌱", image: exoticImage, badge: "Organic" })),

    ...[
      "Mixed Fruit Basket", "Mixed Vegetable Basket", "Leafy Greens Combo", "Daily Cooking Veg Box", "Organic Veg Box"
    ].map((name) => makeProduct(nextId++, name, "Combos", comboSizes, { emoji: "🧺", image: comboImage, badge: "Combo" })),

    makeProduct(nextId++, "Weekly Fruit Box", "Subscriptions", subscriptionSizes, { emoji: "📦", image: subscriptionImage, badge: "Subscription" }),
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Regular Customer",
      rating: 5,
      text: "The fruits always arrive fresh and neatly packed. The ordering process is super easy and delivery is really fast.",
    },
    {
      name: "Rohan Patel",
      role: "Family Buyer",
      rating: 5,
      text: "Best local fruit website demo I have seen. Clean design, quick checkout, and the product pages look premium.",
    },
    {
      name: "Neha Joshi",
      role: "Health Enthusiast",
      rating: 5,
      text: "Love the category filters, coupon section, and the simple mobile experience. It feels like a real online store.",
    },
  ];

  const categories = ["All", "Fruits", "Vegetables", "Exotic", "Organic", "Combos", "Subscriptions"];

  const [activePage, setActivePage] = useState("home");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState(
    Object.fromEntries(products.map((product) => [product.id, product.sizes[0].label]))
  );
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "Ahmedabad",
    pincode: "",
    notes: "",
    deliverySlot: "Morning",
    savedAddressId: "home",
  });
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [otpStep, setOtpStep] = useState("send");
  const [otpValue, setOtpValue] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("1234");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [sortBy, setSortBy] = useState("featured");
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const [addressBook] = useState([
    { id: "home", label: "Home", address: "Satellite Road, Ahmedabad", city: "Ahmedabad", pincode: "380015" },
    { id: "office", label: "Office", address: "Prahladnagar, Ahmedabad", city: "Ahmedabad", pincode: "380051" },
  ]);
  const [trackingSteps] = useState([
    { id: 1, label: "Order placed" },
    { id: 2, label: "Packed" },
    { id: 3, label: "Out for delivery" },
    { id: 4, label: "Delivered" },
  ]);
  const [orderHistory, setOrderHistory] = useState([
    { id: "FB1001", date: "2026-03-24", status: "Delivered", items: 3, total: 420, payment: "UPI" },
    { id: "FB1002", date: "2026-03-26", status: "On the way", items: 2, total: 260, payment: "Cash on Delivery" },
  ]);

  const filteredProducts = useMemo(() => {
    const visible = products.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
    const sorted = [...visible];
    if (sortBy === "price_low") sorted.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
    if (sortBy === "price_high") sorted.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
    if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [search, activeCategory, sortBy]);

  const fallbackImage =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23f7fee7'/><circle cx='220' cy='230' r='90' fill='%23f59e0b'/><circle cx='420' cy='220' r='95' fill='%2322c55e'/><circle cx='580' cy='300' r='100' fill='%23ef4444'/><text x='400' y='520' text-anchor='middle' font-size='46' font-family='Arial' fill='%23165f46'>Fresh Fruits</text></svg>";

  const handleImageError = (event) => {
    event.currentTarget.src = fallbackImage;
  };

  const getSelectedSize = (product) => {
    const currentLabel = selectedSizes[product.id] || product.sizes[0].label;
    return product.sizes.find((size) => size.label === currentLabel) || product.sizes[0];
  };

  const changeSize = (productId, label) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: label }));
  };

  const addToCart = (product) => {
    const selectedSize = getSelectedSize(product);

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.selectedSizeLabel === selectedSize.label
      );

      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.selectedSizeLabel === selectedSize.label
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          qty: 1,
          price: selectedSize.price,
          unit: selectedSize.unit,
          selectedSizeLabel: selectedSize.label,
        },
      ];
    });
  };

  const updateQty = (id, selectedSizeLabel, change) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.selectedSizeLabel === selectedSizeLabel
            ? { ...item, qty: Math.max(0, item.qty + change) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const openProductPage = (product) => {
    setSelectedProduct(product);
    setSelectedGalleryIndex(0);
    setActivePage("product");
    setMobileOpen(false);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
  };

  const selectedAddress = addressBook.find((item) => item.id === checkoutForm.savedAddressId) || addressBook[0];

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCharge = cartCount > 0 ? 40 : 0;
  const discountAmount =
    appliedCoupon === "FRUIT10"
      ? Math.round(totalPrice * 0.1)
      : appliedCoupon === "FRESH50"
        ? Math.min(50, totalPrice)
        : 0;
  const grandTotal = Math.max(0, totalPrice + deliveryCharge - discountAmount);

  const goToCheckout = () => {
    setActivePage("checkout");
    setMobileOpen(false);
  };

  const placeOrder = () => {
    const newOrder = {
      id: `FB${1000 + orderHistory.length + 1}`,
      date: "2026-03-27",
      status: paymentMethod === "cod" ? "Confirmed" : "Paid",
      items: cartCount,
      total: grandTotal,
      payment:
        paymentMethod === "upi"
          ? "UPI"
          : paymentMethod === "card"
            ? "Card Payment"
            : "Cash on Delivery",
    };

    setOrderPlaced(true);
    setOrderHistory((prev) => [newOrder, ...prev]);
    setCart([]);
    setCouponCode("");
    setAppliedCoupon("");
    setCouponMessage("");
    setActivePage("payment");
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();

    if (authMode === "login") {
      if (otpStep === "send") {
        setGeneratedOtp("1234");
        setOtpStep("verify");
        return;
      }

      if (otpValue === generatedOtp) {
        setIsLoggedIn(true);
        setActivePage("home");
        setOtpStep("send");
        setOtpValue("");
        setAuthForm({ name: "", email: "", password: "", confirmPassword: "" });
      }
      return;
    }

    setIsLoggedIn(true);
    setActivePage("home");
    setOtpStep("send");
    setOtpValue("");
    setAuthForm({ name: "", email: "", password: "", confirmPassword: "" });
  };

  const applyCoupon = () => {
    const normalized = couponCode.trim().toUpperCase();

    if (normalized === "FRUIT10" || normalized === "FRESH50") {
      setAppliedCoupon(normalized);
      setCouponMessage(
        normalized === "FRUIT10"
          ? "FRUIT10 applied: 10% discount added."
          : "FRESH50 applied: ₹50 discount added."
      );
      return;
    }

    setAppliedCoupon("");
    setCouponMessage("Invalid coupon. Try FRUIT10 or FRESH50.");
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setActivePage("payment");
  };

  const NavButton = ({ id, label }) => (
    <button
      onClick={() => {
        setActivePage(id);
        setMobileOpen(false);
      }}
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
        activePage === id
          ? "bg-green-700 text-white"
          : "text-slate-700 hover:bg-green-50 hover:text-green-700"
      }`}
    >
      {label}
    </button>
  );

  const openShopCategory = (category) => {
    setActivePage("shop");
    setActiveCategory(category);
    setMobileOpen(false);
  };

  const ShopTabButton = ({ label, category }) => {
    const isActive = activePage === "shop" && activeCategory === category;
    return (
      <button
        onClick={() => openShopCategory(category)}
        className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
          isActive
            ? "bg-green-700 text-white"
            : "text-slate-700 hover:bg-green-50 hover:text-green-700"
        }`}
      >
        {label}
      </button>
    );
  };

  const selectedProductSize = getSelectedSize(selectedProduct);
  const wishlistProducts = products.filter((item) => wishlist.includes(item.id));
  const displayedGallery = selectedProduct?.gallery?.length ? selectedProduct.gallery : [selectedProduct.image];

  useEffect(() => {
    if (!selectedProduct?.gallery?.[selectedGalleryIndex]) setSelectedGalleryIndex(0);
  }, [selectedProduct, selectedGalleryIndex]);

  const ProductCard = ({ item }) => {
    const selectedSize = getSelectedSize(item);
    const wishlisted = wishlist.includes(item.id);

    return (
      <div className="overflow-hidden rounded-[2rem] bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
        <button className="w-full text-left" onClick={() => openProductPage(item)}>
          <div className="relative h-52 overflow-hidden bg-slate-100">
            <img src={item.image} alt={item.name} onError={handleImageError} className="h-full w-full object-cover" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-orange-600 shadow-sm">
              {item.badge}
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.description}</p>
              </div>
              <span className="text-3xl">{item.emoji}</span>
            </div>
            <div className="mt-3 flex items-center gap-1 text-sm text-slate-600">
              <Star className="h-4 w-4 fill-current" /> {item.rating} • {item.category}
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className={`rounded-full px-2.5 py-1 font-semibold ${item.inStock ? "bg-lime-100 text-green-700" : "bg-rose-100 text-rose-700"}`}>
                {item.inStock ? `In stock (${item.stockCount})` : "Out of stock"}
              </span>
            </div>
          </div>
        </button>

        <div className="px-5 pb-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Choose size</p>
          <div className="grid grid-cols-3 gap-2">
            {item.sizes.map((size) => (
              <button
                key={size.label}
                onClick={() => changeSize(item.id, size.label)}
                className={`rounded-xl border px-2 py-2 text-xs font-semibold ${
                  selectedSize.label === size.label
                    ? "border-green-700 bg-green-50 text-green-700"
                    : "border-slate-200 text-slate-600 hover:border-green-300"
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
          <div>
            <p className="text-xl font-extrabold text-green-700">₹{selectedSize.price}</p>
            <p className="text-xs text-slate-500">{selectedSize.unit}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toggleWishlist(item.id)}
              className={`rounded-2xl border px-3 py-2 text-sm font-semibold ${wishlisted ? "border-rose-300 bg-rose-50 text-rose-600" : "border-slate-300"}`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
            </button>
            <button
              onClick={() => openProductPage(item)}
              className="rounded-2xl border border-slate-300 px-4 py-2 text-sm font-semibold"
            >
              View
            </button>
            <button
              disabled={!item.inStock}
              onClick={() => addToCart(item)}
              className="rounded-2xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-white to-orange-50 text-slate-800">
      <header className="sticky top-0 z-30 border-b border-green-100 bg-white/95 backdrop-blur shadow-sm">
        <div className="border-b border-slate-100 bg-green-700 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 text-xs font-medium md:flex-row md:items-center md:justify-between md:px-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1"><Truck className="h-3.5 w-3.5" /> Same day delivery</span>
              <span className="inline-flex items-center gap-1"><BadgePercent className="h-3.5 w-3.5" /> Fresh offers available</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> +91 78745 57772</span>
              <span className="inline-flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> info@freshstar.com</span>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <button onClick={() => setActivePage("home")} className="flex items-center gap-3 text-left shrink-0">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-700 text-white shadow-sm">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-green-700">FreshStar</h1>
              <p className="text-xs text-slate-500">Fresh Fruits & Vegetables Delivered Daily</p>
            </div>
          </button>

          <div className="hidden flex-1 lg:block">
            <div className="relative mx-auto max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search apples, bananas, mangoes..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 outline-none focus:border-green-500 focus:bg-white"
              />
            </div>
          </div>

          <nav className="hidden items-center gap-2 md:flex">
            <NavButton id="home" label="Home" />
            <ShopTabButton label="Fruits" category="Fruits" />
            <ShopTabButton label="Vegetables" category="Vegetables" />
            <ShopTabButton label="Exotic" category="Exotic" />
            <ShopTabButton label="Combos" category="Combos" />
            <NavButton id="about" label="About" />
            <NavButton id="contact" label="Contact" />
            <NavButton id="orders" label="Orders" />
            <NavButton id="wishlist" label={`Wishlist (${wishlist.length})`} />
            <button
              onClick={() => setActivePage("cart")}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-green-50 hover:text-green-700"
            >
              Cart ({cartCount})
            </button>
            <button
              onClick={() => {
                if (isLoggedIn) {
                  setIsLoggedIn(false);
                  setActivePage("home");
                } else {
                  setActivePage("auth");
                  setAuthMode("login");
                }
              }}
              className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
            >
              {isLoggedIn ? "Logout" : "Login / Signup"}
            </button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setActivePage("cart")}
              className="rounded-xl border border-slate-200 p-2"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
            <button
              onClick={() => setMobileOpen((s) => !s)}
              className="rounded-xl border border-slate-200 p-2"
              aria-label="Open menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-green-100 bg-white px-4 py-4 md:hidden">
            <div className="mb-4 relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search fruits..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <NavButton id="home" label="Home" />
              <button onClick={() => openShopCategory("Fruits")} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${activePage === "shop" && activeCategory === "Fruits" ? "bg-green-700 text-white" : "text-slate-700 hover:bg-green-50 hover:text-green-700"}`}>Fruits</button>
              <button onClick={() => openShopCategory("Vegetables")} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${activePage === "shop" && activeCategory === "Vegetables" ? "bg-green-700 text-white" : "text-slate-700 hover:bg-green-50 hover:text-green-700"}`}>Vegetables</button>
              <button onClick={() => openShopCategory("Exotic")} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${activePage === "shop" && activeCategory === "Exotic" ? "bg-green-700 text-white" : "text-slate-700 hover:bg-green-50 hover:text-green-700"}`}>Exotic</button>
              <button onClick={() => openShopCategory("Combos")} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${activePage === "shop" && activeCategory === "Combos" ? "bg-green-700 text-white" : "text-slate-700 hover:bg-green-50 hover:text-green-700"}`}>Combos</button>
              <NavButton id="about" label="About" />
              <NavButton id="contact" label="Contact" />
              <NavButton id="orders" label="Orders" />
              <NavButton id="wishlist" label={`Wishlist (${wishlist.length})`} />
              <NavButton id="cart" label={`Cart (${cartCount})`} />
              <button
                onClick={() => {
                  setActivePage("auth");
                  setAuthMode("login");
                  setMobileOpen(false);
                }}
                className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white"
              >
                {isLoggedIn ? "Account" : "Login / Signup"}
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        {activePage === "home" && (
          <div className="space-y-12">
            <section className="overflow-hidden rounded-[2rem] bg-white shadow-md">
              <div className="border-b border-slate-100 bg-slate-50 px-6 py-3">
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <button onClick={() => openShopCategory("Fruits")} className={`rounded-full px-4 py-1 ${activePage === "shop" && activeCategory === "Fruits" ? "bg-green-700 text-white" : "bg-white border"}`}>Fruits</button>
                  <button onClick={() => openShopCategory("Vegetables")} className={`rounded-full px-4 py-1 ${activePage === "shop" && activeCategory === "Vegetables" ? "bg-green-700 text-white" : "bg-white border"}`}>Vegetables</button>
                  <button onClick={() => openShopCategory("Exotic")} className={`rounded-full px-4 py-1 ${activePage === "shop" && activeCategory === "Exotic" ? "bg-green-700 text-white" : "bg-white border"}`}>Exotic Fruits</button>
                  <button onClick={() => openShopCategory("Organic")} className={`rounded-full px-4 py-1 ${activePage === "shop" && activeCategory === "Organic" ? "bg-green-700 text-white" : "bg-white border"}`}>Organic</button>
                  <button onClick={() => openShopCategory("Combos")} className={`rounded-full px-4 py-1 ${activePage === "shop" && activeCategory === "Combos" ? "bg-green-700 text-white" : "bg-white border"}`}>Combos</button>
                  <button onClick={() => openShopCategory("Subscriptions")} className={`rounded-full px-4 py-1 ${activePage === "shop" && activeCategory === "Subscriptions" ? "bg-green-700 text-white" : "bg-white border"}`}>Subscriptions</button>
                </div>
              </div>
              <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="p-8 md:p-12">
                  <span className="inline-flex rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
                    100% Fresh • Same Day Delivery
                  </span>
                  <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
                    Fresh Fruits Delivered <span className="text-orange-500">Fast</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-lg text-slate-600">
                    FreshStar now uses more product-specific images instead of broad dummy placeholders, so the catalog looks closer to a real grocery app.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setActivePage("shop")}
                      className="rounded-2xl bg-green-700 px-6 py-3 font-semibold text-white shadow hover:bg-green-800"
                    >
                      Shop Now
                    </button>
                    <button
                      onClick={() => openProductPage(products[2])}
                      className="rounded-2xl border border-slate-300 bg-white px-6 py-3 font-semibold hover:bg-slate-50"
                    >
                      View Best Seller
                    </button>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl bg-lime-50 p-4 shadow-sm">
                      <Truck className="h-6 w-6 text-green-700" />
                      <p className="mt-2 text-sm font-semibold">Fast delivery</p>
                    </div>
                    <div className="rounded-2xl bg-orange-50 p-4 shadow-sm">
                      <Clock3 className="h-6 w-6 text-orange-500" />
                      <p className="mt-2 text-sm font-semibold">Easy ordering</p>
                    </div>
                    <div className="rounded-2xl bg-green-50 p-4 shadow-sm">
                      <Sparkles className="h-6 w-6 text-green-700" />
                      <p className="mt-2 text-sm font-semibold">Premium quality</p>
                    </div>
                  </div>
                </div>

                <div className="relative h-full min-h-[340px] lg:min-h-[520px]">
                  <img
                    src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1200&q=80"
                    alt="Fresh fruit banner"
                    onError={handleImageError}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-green-900/40 via-transparent to-orange-400/20" />
                  <div className="absolute bottom-5 left-5 rounded-[1.5rem] bg-white/90 px-5 py-4 shadow-lg backdrop-blur">
                    <p className="text-sm text-slate-500">Today’s highlight</p>
                    <p className="text-xl font-extrabold text-slate-800">Farm Fresh Mango Collection</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[2rem] bg-white p-6 shadow-md">
                <Truck className="h-8 w-8 text-green-700" />
                <h3 className="mt-3 text-xl font-bold">Fast Delivery</h3>
                <p className="mt-2 text-slate-600">Quick doorstep delivery for fresh fruits and vegetables.</p>
              </div>
              <div className="rounded-[2rem] bg-white p-6 shadow-md">
                <ShieldCheck className="h-8 w-8 text-green-700" />
                <h3 className="mt-3 text-xl font-bold">Quality Checked</h3>
                <p className="mt-2 text-slate-600">Each fruit is selected for freshness and quality.</p>
              </div>
              <div className="rounded-[2rem] bg-white p-6 shadow-md">
                <User className="h-8 w-8 text-green-700" />
                <h3 className="mt-3 text-xl font-bold">Easy Account Flow</h3>
                <p className="mt-2 text-slate-600">OTP login, signup, and checkout made simple for users.</p>
              </div>
            </section>

            <section>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold">Popular fruits</h3>
                <button onClick={() => setActivePage("shop")} className="font-semibold text-green-700">
                  View all
                </button>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {products.filter((item) => item.category === "Fruits").slice(0, 4).map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            </section>

            <section>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold">Fresh vegetables</h3>
                <button onClick={() => openShopCategory("Vegetables")} className="font-semibold text-green-700">
                  View all
                </button>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {products.filter((item) => item.category === "Vegetables").slice(0, 4).map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            </section>

            <section className="rounded-[2rem] bg-white p-6 shadow-md md:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-extrabold">What customers say</h3>
                  <p className="text-slate-600">Real-looking testimonials to make the website feel more trustworthy and premium.</p>
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {testimonials.map((item) => (
                  <div key={item.name} className="rounded-[1.5rem] bg-lime-50 p-5">
                    <div className="mb-3 flex gap-1">
                      {Array.from({ length: item.rating }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current text-orange-500" />
                      ))}
                    </div>
                    <p className="text-slate-700">“{item.text}”</p>
                    <div className="mt-4">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-slate-500">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activePage === "shop" && (
          <div>
            <div className="mb-8 rounded-[2rem] bg-white p-5 shadow-sm md:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-3xl font-extrabold">Shop Fresh Products</h2>
                  <p className="text-slate-600">Browse fruits, vegetables, exotic items, combos, and subscriptions with working category tabs.</p>
                </div>
                <div className="relative w-full lg:max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search fruits..."
                    className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 outline-none focus:border-green-500"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
                  <SlidersHorizontal className="h-4 w-4" /> Sort
                </div>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 outline-none">
                  <option value="featured">Featured</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">Name A-Z</option>
                </select>
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
                  <Filter className="h-4 w-4" /> Categories
                </div>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      activeCategory === category
                        ? "bg-green-700 text-white"
                        : "bg-green-50 text-green-700 hover:bg-green-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="mt-10 rounded-[2rem] bg-white p-10 text-center shadow-md">
                <p className="text-lg font-semibold">No products found.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-4 rounded-2xl bg-green-700 px-5 py-2 font-semibold text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        )}

        {activePage === "product" && (
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div className="rounded-[2rem] bg-white p-6 shadow-md md:p-8">
              <button
                onClick={() => setActivePage("shop")}
                className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Shop
              </button>
              <div className="overflow-hidden rounded-[2rem] bg-slate-100">
                <img src={displayedGallery[selectedGalleryIndex]} alt={selectedProduct.name} onError={handleImageError} className="h-80 w-full object-cover md:h-[28rem]" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {displayedGallery.map((image, index) => (
                  <button key={`${selectedProduct.id}-${index}`} onClick={() => setSelectedGalleryIndex(index)} className={`overflow-hidden rounded-2xl border ${selectedGalleryIndex === index ? "border-green-700" : "border-slate-200"}`}>
                    <img src={image} alt={`${selectedProduct.name} ${index + 1}`} onError={handleImageError} className="h-24 w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-md">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600">
                  {selectedProduct.badge}
                </span>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                  {selectedProduct.category}
                </span>
              </div>
              <h2 className="mt-4 text-4xl font-extrabold">{selectedProduct.name}</h2>
              <div className="mt-3 flex items-center gap-2 text-slate-600">
                <Star className="h-4 w-4 fill-current" />
                <span>{selectedProduct.rating} rating</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className={`rounded-full px-3 py-1 font-semibold ${selectedProduct.inStock ? "bg-lime-100 text-green-700" : "bg-rose-100 text-rose-700"}`}>{selectedProduct.inStock ? `In stock • ${selectedProduct.stockCount} left` : "Out of stock"}</span>
                <span className="rounded-full bg-sky-100 px-3 py-1 font-semibold text-sky-700">Delivery: {checkoutForm.deliverySlot}</span>
              </div>
              <p className="mt-5 leading-7 text-slate-600">{selectedProduct.longDescription}</p>

              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Select weight / quantity</p>
                <div className="grid grid-cols-3 gap-3">
                  {selectedProduct.sizes.map((size) => (
                    <button
                      key={size.label}
                      onClick={() => changeSize(selectedProduct.id, size.label)}
                      className={`rounded-2xl border px-3 py-3 text-sm font-semibold ${
                        selectedProductSize.label === size.label
                          ? "border-green-700 bg-green-50 text-green-700"
                          : "border-slate-200 text-slate-600 hover:border-green-300"
                      }`}
                    >
                      <div>{size.label}</div>
                      <div className="mt-1 text-xs opacity-70">₹{size.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-end gap-3">
                <div>
                  <p className="text-4xl font-extrabold text-green-700">₹{selectedProductSize.price}</p>
                  <p className="text-sm text-slate-500">{selectedProductSize.unit}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => addToCart(selectedProduct)}
                  className="rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => {
                    addToCart(selectedProduct);
                    setActivePage("cart");
                  }}
                  className="rounded-2xl border border-slate-300 px-6 py-3 font-semibold"
                >
                  Buy Now
                </button>
                <button onClick={() => toggleWishlist(selectedProduct.id)} className={`rounded-2xl border p-3 ${wishlist.includes(selectedProduct.id) ? "border-rose-300 bg-rose-50 text-rose-600" : "border-slate-300"}`}>
                  <Heart className={`h-5 w-5 ${wishlist.includes(selectedProduct.id) ? "fill-current" : ""}`} />
                </button>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl bg-lime-50 p-4 text-sm text-slate-700">Farm fresh quality</div>
                <div className="rounded-2xl bg-orange-50 p-4 text-sm text-slate-700">Fast delivery available</div>
                <div className="rounded-2xl bg-green-50 p-4 text-sm text-slate-700">Secure checkout</div>
              </div>
            </div>
          </div>
        )}

        {activePage === "auth" && (
          <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-8 shadow-md md:p-10">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-3xl font-extrabold">{authMode === "login" ? "Login with OTP" : "Create Account"}</h2>
                <p className="mt-3 text-slate-600">
                  {authMode === "login"
                    ? "Use your email and verify with OTP. Demo OTP is 1234."
                    : "Signup to create your fruit store account."}
                </p>
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => {
                      setAuthMode("login");
                      setOtpStep("send");
                      setOtpValue("");
                    }}
                    className={`rounded-2xl px-5 py-2 font-semibold ${
                      authMode === "login" ? "bg-green-700 text-white" : "bg-slate-100"
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setAuthMode("signup");
                      setOtpStep("send");
                      setOtpValue("");
                    }}
                    className={`rounded-2xl px-5 py-2 font-semibold ${
                      authMode === "signup" ? "bg-green-700 text-white" : "bg-slate-100"
                    }`}
                  >
                    Signup
                  </button>
                </div>
                {authMode === "login" && (
                  <div className="mt-6 rounded-2xl bg-lime-50 p-4 text-sm text-slate-700">
                    Demo OTP flow: enter email → send OTP → verify 1234
                  </div>
                )}
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === "signup" && (
                  <input
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                    placeholder="Full name"
                  />
                )}
                <input
                  type="email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                  placeholder="Email address"
                />
                {authMode === "signup" && (
                  <>
                    <input
                      type="password"
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                      placeholder="Password"
                    />
                    <input
                      type="password"
                      value={authForm.confirmPassword}
                      onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                      placeholder="Confirm password"
                    />
                  </>
                )}
                {authMode === "login" && otpStep === "verify" && (
                  <input
                    value={otpValue}
                    onChange={(e) => setOtpValue(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                    placeholder="Enter 4-digit OTP"
                    maxLength={4}
                  />
                )}
                <button className="w-full rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600">
                  {authMode === "login"
                    ? otpStep === "send"
                      ? "Send OTP"
                      : "Verify OTP"
                    : "Create Account"}
                </button>
              </form>
            </div>
          </div>
        )}

        {activePage === "about" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-md">
              <h2 className="text-3xl font-extrabold">About FreshStar</h2>
              <p className="mt-4 leading-7 text-slate-600">
                FreshStar is a modern online fruits and vegetables store demo. It now includes a cleaner header,
                better shopping flow, real product size selection, and a polished ecommerce experience.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                This layout is perfect for a local fruit shop, grocery startup, farm delivery service, or fresh produce business.
              </p>
              <button
                onClick={() => setActivePage("contact")}
                className="mt-6 rounded-2xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
              >
                Contact Us
              </button>
            </div>
            <div className="rounded-[2rem] bg-white p-8 shadow-md">
              <h3 className="text-2xl font-bold">Why choose us?</h3>
              <div className="mt-5 space-y-4 text-slate-600">
                <div className="rounded-2xl bg-lime-50 p-4">Fresh fruits and vegetables sourced daily</div>
                <div className="rounded-2xl bg-orange-50 p-4">Flexible weight and quantity options</div>
                <div className="rounded-2xl bg-green-50 p-4">Easy cart and checkout flow</div>
                <div className="rounded-2xl bg-yellow-50 p-4">Mobile-friendly modern design</div>
              </div>
            </div>
          </div>
        )}

        {activePage === "contact" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-md">
              <h2 className="text-3xl font-extrabold">Contact Us</h2>
              <div className="mt-6 space-y-4 text-slate-700">
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-green-700" /> +91 78745 57772</div>
                <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-green-700" /> info@freshstar.com</div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-green-700" /> Ahmedabad, Gujarat</div>
              </div>
              <button
                onClick={() => setActivePage("shop")}
                className="mt-6 rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
              >
                Start Shopping
              </button>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-md">
              <h3 className="text-2xl font-bold">Quick Message</h3>
              <div className="mt-4 space-y-4">
                <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Your name" />
                <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Your email" />
                <textarea className="min-h-[120px] w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Write your message" />
                <button className="rounded-2xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === "cart" && (
          <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
            <div className="rounded-[2rem] bg-white p-6 shadow-md">
              <h2 className="text-3xl font-extrabold">Your Cart</h2>
              {cart.length === 0 ? (
                <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-8 text-center">
                  <p className="text-lg font-semibold">Your cart is empty.</p>
                  <button
                    onClick={() => setActivePage("shop")}
                    className="mt-4 rounded-2xl bg-green-700 px-6 py-3 font-semibold text-white"
                  >
                    Go to Shop
                  </button>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.selectedSizeLabel}`} className="flex flex-col gap-4 rounded-[1.5rem] border border-slate-100 p-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-4">
                        <button onClick={() => openProductPage(item)} className="h-20 w-20 overflow-hidden rounded-2xl bg-slate-100">
                          <img src={item.image} alt={item.name} onError={handleImageError} className="h-full w-full object-cover" />
                        </button>
                        <div>
                          <button onClick={() => openProductPage(item)} className="text-left text-lg font-bold hover:text-green-700">
                            {item.name}
                          </button>
                          <p className="text-sm text-slate-500">{item.selectedSizeLabel} • ₹{item.price}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateQty(item.id, item.selectedSizeLabel, -1)} className="rounded-xl border p-2"><Minus className="h-4 w-4" /></button>
                        <span className="min-w-6 text-center font-semibold">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.selectedSizeLabel, 1)} className="rounded-xl border p-2"><Plus className="h-4 w-4" /></button>
                      </div>
                      <div className="text-lg font-extrabold text-green-700">₹{item.price * item.qty}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-md">
              <h3 className="text-2xl font-bold">Order Summary</h3>
              <div className="mt-5 space-y-3 text-slate-700">
                <div className="flex justify-between"><span>Items</span><span>{cartCount}</span></div>
                <div className="flex justify-between"><span>Address</span><span>{selectedAddress.label}</span></div>
                <div className="flex justify-between"><span>Slot</span><span>{checkoutForm.deliverySlot}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>₹{deliveryCharge}</span></div>
                <div className="flex justify-between"><span>Subtotal</span><span>₹{totalPrice}</span></div>
                {appliedCoupon && (
                  <div className="flex justify-between text-green-700"><span>Coupon ({appliedCoupon})</span><span>-₹{discountAmount}</span></div>
                )}
                <div className="flex justify-between border-t pt-3 text-lg font-extrabold"><span>Total</span><span>₹{grandTotal}</span></div>
              </div>

              <div className="mt-5 rounded-2xl border border-dashed border-orange-200 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <TicketPercent className="h-4 w-4 text-orange-500" /> Apply Coupon
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter code"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                  />
                  <button
                    onClick={applyCoupon}
                    className="rounded-2xl bg-green-700 px-4 py-3 font-semibold text-white"
                  >
                    Apply
                  </button>
                </div>
                <p className="mt-2 text-sm text-slate-500">Try FRUIT10 or FRESH50</p>
                {couponMessage && <p className="mt-2 text-sm text-green-700">{couponMessage}</p>}
              </div>

              <button
                disabled={cart.length === 0}
                onClick={goToCheckout}
                className="mt-6 w-full rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Proceed to Checkout
              </button>
              <button
                onClick={() => setActivePage("shop")}
                className="mt-3 w-full rounded-2xl border border-slate-300 px-6 py-3 font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {activePage === "checkout" && (
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
            <form onSubmit={handleCheckoutSubmit} className="rounded-[2rem] bg-white p-8 shadow-md">
              <h2 className="text-3xl font-extrabold">Checkout Form</h2>
              <p className="mt-2 text-slate-600">Enter delivery details to continue to payment.</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <input required value={checkoutForm.fullName} onChange={(e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Full name" />
                <input required value={checkoutForm.phone} onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Phone number" />
                <input required type="email" value={checkoutForm.email} onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3 md:col-span-2" placeholder="Email address" />
                <input required value={checkoutForm.address} onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3 md:col-span-2" placeholder="Street address" />
                <div>
                  <p className="mb-2 text-sm font-semibold text-slate-600">Saved address</p>
                  <select value={checkoutForm.savedAddressId} onChange={(e) => {
                    const next = addressBook.find((item) => item.id === e.target.value);
                    setCheckoutForm({ ...checkoutForm, savedAddressId: e.target.value, address: next?.address ?? checkoutForm.address, city: next?.city ?? checkoutForm.city, pincode: next?.pincode ?? checkoutForm.pincode });
                  }} className="w-full rounded-2xl border border-slate-200 px-4 py-3">
                    {addressBook.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                  </select>
                </div>
                <input required value={checkoutForm.city} onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="City" />
                <input required value={checkoutForm.pincode} onChange={(e) => setCheckoutForm({ ...checkoutForm, pincode: e.target.value })} className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Pincode" />
                <div className="md:col-span-2">
                  <p className="mb-2 text-sm font-semibold text-slate-600">Delivery slot</p>
                  <div className="grid grid-cols-2 gap-3">
                    {["Morning", "Evening"].map((slot) => (
                      <button type="button" key={slot} onClick={() => setCheckoutForm({ ...checkoutForm, deliverySlot: slot })} className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${checkoutForm.deliverySlot === slot ? "border-green-700 bg-green-50 text-green-700" : "border-slate-200 text-slate-600"}`}>
                        <Clock className="mr-2 inline h-4 w-4" /> {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea value={checkoutForm.notes} onChange={(e) => setCheckoutForm({ ...checkoutForm, notes: e.target.value })} className="min-h-[120px] rounded-2xl border border-slate-200 px-4 py-3 md:col-span-2" placeholder="Delivery notes" />
              </div>
              <button type="submit" disabled={cart.length === 0} className="mt-6 rounded-2xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50">
                Continue to Payment
              </button>
            </form>

            <div className="rounded-[2rem] bg-white p-6 shadow-md">
              <h3 className="text-2xl font-bold">Checkout Summary</h3>
              <div className="mt-5 space-y-3 text-slate-700">
                <div className="flex justify-between"><span>Items</span><span>{cartCount}</span></div>
                <div className="flex justify-between"><span>Subtotal</span><span>₹{totalPrice}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>₹{deliveryCharge}</span></div>
                {appliedCoupon && (
                  <div className="flex justify-between text-green-700"><span>Coupon ({appliedCoupon})</span><span>-₹{discountAmount}</span></div>
                )}
                <div className="flex justify-between border-t pt-3 text-lg font-extrabold"><span>Total</span><span>₹{grandTotal}</span></div>
              </div>
            </div>
          </div>
        )}

        {activePage === "payment" && (
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.8fr]">
            <div className="rounded-[2rem] bg-white p-8 shadow-md">
              <h2 className="flex items-center gap-3 text-3xl font-extrabold">
                <CreditCard className="h-8 w-8 text-green-700" /> Payment Page
              </h2>
              <p className="mt-3 text-slate-600">Choose a payment method and confirm your order.</p>

              <div className="mt-6 space-y-4">
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 p-4">
                  <div>
                    <p className="font-semibold">UPI</p>
                    <p className="text-sm text-slate-500">Pay using Google Pay, PhonePe, Paytm</p>
                  </div>
                  <input type="radio" checked={paymentMethod === "upi"} onChange={() => setPaymentMethod("upi")} />
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 p-4">
                  <div>
                    <p className="font-semibold">Card Payment</p>
                    <p className="text-sm text-slate-500">Debit card / Credit card</p>
                  </div>
                  <input type="radio" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} />
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 p-4">
                  <div>
                    <p className="font-semibold">Cash on Delivery</p>
                    <p className="text-sm text-slate-500">Pay when order arrives</p>
                  </div>
                  <input type="radio" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                </label>
              </div>

              {paymentMethod === "card" && (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <input className="rounded-2xl border border-slate-200 px-4 py-3 md:col-span-2" placeholder="Card number" />
                  <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="Expiry" />
                  <input className="rounded-2xl border border-slate-200 px-4 py-3" placeholder="CVV" />
                  <input className="rounded-2xl border border-slate-200 px-4 py-3 md:col-span-2" placeholder="Cardholder name" />
                </div>
              )}

              {paymentMethod === "upi" && (
                <div className="mt-6">
                  <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Enter UPI ID" />
                </div>
              )}

              <button onClick={placeOrder} className="mt-6 rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600">
                {paymentMethod === "card" ? "Pay Securely" : paymentMethod === "upi" ? "Pay via UPI" : "Place COD Order"}
              </button>
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-700">
                <div className="flex items-center gap-2 font-semibold text-amber-700"><IndianRupee className="h-4 w-4" /> Razorpay integration placeholder</div>
                <p className="mt-1">Ready for Razorpay checkout integration when live keys are added.</p>
              </div>

              {orderPlaced && (
                <div className="mt-6 rounded-[2rem] bg-green-50 p-6 text-green-800">
                  <div className="flex items-center gap-3 text-xl font-bold">
                    <CheckCircle2 className="h-6 w-6" /> Order placed successfully
                  </div>
                  <p className="mt-2">Your payment demo is complete and your fruit order has been confirmed.</p>
                </div>
              )}
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-md">
              <h3 className="text-2xl font-bold">Payment Summary</h3>
              <div className="mt-5 space-y-3 text-slate-700">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{totalPrice}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>₹{deliveryCharge}</span></div>
                {appliedCoupon && (
                  <div className="flex justify-between text-green-700"><span>Coupon ({appliedCoupon})</span><span>-₹{discountAmount}</span></div>
                )}
                <div className="flex justify-between border-t pt-3 text-lg font-extrabold"><span>Total</span><span>₹{grandTotal}</span></div>
              </div>
            </div>
          </div>
        )}

        {activePage === "wishlist" && (
          <div className="space-y-6">
            <div>
              <h2 className="flex items-center gap-3 text-3xl font-extrabold"><Heart className="h-8 w-8 text-rose-500" /> Wishlist</h2>
              <p className="mt-2 text-slate-600">Save your favorite items and add them to cart later.</p>
            </div>
            {wishlistProducts.length === 0 ? (
              <div className="rounded-[2rem] bg-white p-10 text-center shadow-md">
                <p className="text-lg font-semibold">Your wishlist is empty.</p>
                <button onClick={() => setActivePage("shop")} className="mt-4 rounded-2xl bg-green-700 px-5 py-2 font-semibold text-white">Browse products</button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {wishlistProducts.map((item) => <ProductCard key={item.id} item={item} />)}
              </div>
            )}
          </div>
        )}

        {activePage === "orders" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-3 text-3xl font-extrabold">
                  <Package className="h-8 w-8 text-green-700" /> Order History
                </h2>
                <p className="mt-2 text-slate-600">View all placed orders and their current status.</p>
              </div>
              <button onClick={() => setActivePage("shop")} className="rounded-2xl border border-slate-300 px-5 py-3 font-semibold">
                Shop More
              </button>
            </div>

            <div className="grid gap-4">
              {orderHistory.map((order) => (
                <div key={`${order.id}-tracking`} className="rounded-[2rem] bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <div><p className="text-sm text-slate-500">Tracking</p><p className="font-semibold text-slate-800">{order.id}</p></div>
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">{order.status}</span>
                  </div>
                  <div className="grid gap-3 md:grid-cols-4">
                    {trackingSteps.map((step) => {
                      const active = step.label === "Delivered" ? order.status === "Delivered" : step.label === "Out for delivery" ? ["Delivered", "Out for delivery", "On the way"].includes(order.status) : true;
                      return <div key={step.id} className={`rounded-2xl border p-4 text-sm ${active ? "border-green-200 bg-green-50 text-green-700" : "border-slate-200 text-slate-500"}`}><div className="font-semibold">{step.label}</div></div>;
                    })}
                  </div>
                </div>
              ))}
              {orderHistory.map((order) => (
                <div key={order.id} className="rounded-[2rem] bg-white p-6 shadow-md">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm text-slate-500">Order ID</p>
                      <h3 className="text-xl font-bold">{order.id}</h3>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Date</p>
                      <p className="font-semibold">{order.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Items</p>
                      <p className="font-semibold">{order.items}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Payment</p>
                      <p className="font-semibold">{order.payment}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Total</p>
                      <p className="font-extrabold text-green-700">₹{order.total}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Status</p>
                      <span className="inline-flex rounded-full bg-lime-100 px-3 py-1 text-sm font-semibold text-green-700">
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-md">
              <div className="flex items-start gap-3">
                <Shield className="mt-1 h-5 w-5 text-green-700" />
                <div>
                  <h3 className="text-lg font-bold">Safe demo flow</h3>
                  <p className="mt-1 text-slate-600">
                    OTP login, coupon codes, wishlist, delivery slots, address book, tracking, payment placeholders, and smarter product-specific image mapping are now connected in the demo website.
                  </p>
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm"><Store className="mb-2 h-5 w-5 text-green-700" /> Admin panel layout ready</div>
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm"><Database className="mb-2 h-5 w-5 text-green-700" /> Real database placeholder</div>
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm"><Layers3 className="mb-2 h-5 w-5 text-green-700" /> Product gallery and stock system added</div>
                  </div>
                  <p className="sr-only">
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <a
        href="https://wa.me/917874557772"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-4 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl hover:bg-green-600 md:bottom-6"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {cartCount > 0 && activePage !== "cart" && (
        <div className="fixed bottom-4 left-1/2 z-20 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-[1.5rem] bg-green-700 p-3 text-white shadow-2xl md:hidden">
          <button onClick={() => setActivePage("cart")} className="flex w-full items-center justify-between">
            <div>
              <p className="text-sm opacity-90">{cartCount} item(s) in cart</p>
              <p className="font-bold">View Cart</p>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">Total</p>
              <p className="font-bold">₹{grandTotal}</p>
            </div>
          </button>
        </div>
      )}

      <footer className="mt-12 border-t border-green-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4 md:px-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-700 text-white shadow-sm">
                <Leaf className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-green-700">FreshStar</h3>
                <p className="text-sm text-slate-500">Fresh Fruits & Vegetables Delivered Daily</p>
              </div>
            </div>
            <p className="text-sm leading-6 text-slate-600">
              Fresh fruits and vegetables, combo fruit boxes, and weekly subscription delivery for Ahmedabad and Gujarat customers.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-slate-800">Quick Links</h4>
            <div className="space-y-3 text-sm text-slate-600">
              <button onClick={() => setActivePage("home")} className="block hover:text-green-700">Home</button>
              <button onClick={() => setActivePage("shop")} className="block hover:text-green-700">Shop</button>
              <button onClick={() => setActivePage("about")} className="block hover:text-green-700">About</button>
              <button onClick={() => setActivePage("contact")} className="block hover:text-green-700">Contact</button>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-slate-800">Customer Support</h4>
            <div className="space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-green-700" /> +91 78745 57772</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-green-700" /> info@freshstar.com</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-green-700" /> Ahmedabad, India</p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-slate-800">Follow Us</h4>
            <div className="mb-4 flex gap-3">
              <a href="https://wa.me/917874557772" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-600 hover:bg-green-50 hover:text-green-700"><MessageCircle className="h-5 w-5" /></a>
              <a href="mailto:info@freshstar.com" className="rounded-full bg-slate-100 p-3 text-slate-600 hover:bg-green-50 hover:text-green-700"><Mail className="h-5 w-5" /></a>
              <a href="https://freshstar.example" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-600 hover:bg-green-50 hover:text-green-700"><Globe className="h-5 w-5" /></a>
            </div>
            <p className="text-sm text-slate-600">Stay connected for fresh arrivals, offers, and seasonal fruit updates.</p>
          </div>
        </div>

        <div className="border-t border-slate-100">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-6">
            <p>© 2026 FreshStar. All rights reserved.</p>
            <div className="flex flex-wrap gap-4">
              <button className="hover:text-green-700">Privacy Policy</button>
              <button className="hover:text-green-700">Terms & Conditions</button>
              <button className="hover:text-green-700">Refund Policy</button>
              <button className="hover:text-green-700">Admin Panel</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
