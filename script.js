let arr = []
let women = [{ src: "women_clothes/dress/women's dress1.jpg", alt: "Dress 1", text: "Women Pleated Green Dress", price: "&#8377;649", id: 21 },
{ src: "women_clothes/dress/women's dress2.jpg", alt: "Dress 2", text: "Women Maxi Multicolor Dress", price: "&#8377;879", id: 22 },
{ src: "women_clothes/dress/women's dress3.jpg", alt: "Dress 3", text: "Women Fit and Flare Peach Dress", price: "&#8377;999", id: 23 },
{ src: "women_clothes/dress/women's dress4.jpg", alt: "Dress 4", text: "Women Gown Black Dress", price: "&#8377;959", id: 24 },
{ src: "women_clothes/dress/women's dress5.jpg", alt: "Dress 5", text: "Women Fit and Flare Pink Dress", price: "&#8377;849", id: 25 },

{ src: "women_clothes/kurta/women's kurta1.jpg", alt: "Kurta 1", text: "Women Printed Pure Cotton Straight Kurta  (Pink)", price: "&#8377;589", id: 26 },
{ src: "women_clothes/kurta/women's kurta2.jpg", alt: "Kurta 2", text: "Pure Cotton Salwar Suit Material Floral Print", price: "&#8377;699", id: 27 },
{ src: "women_clothes/kurta/women's kurta3.jpg", alt: "Kurta 3", text: "Georgette Salwar Suit Material Embroidered", price: "&#8377;659", id: 28 },
{ src: "women_clothes/kurta/women's kurta4.jpg", alt: "Kurta 4", text: "Women Floral Print Viscose Rayon Straight Kurta", price: "&#8377;759", id: 29 },
{ src: "women_clothes/kurta/women's kurta5.jpg", alt: "Kurta 5", text: "Women A-line Black Dress", price: "&#8377;959", id: 30 },

{ src: "women_clothes/top/women's top1.jpg", alt: "Top 1", text: "Casual Regular Sleeves Printed Women Multicolor Top", price: "&#8377;989", id: 31 },
{ src: "women_clothes/top/women's top2.jpg", alt: "Top 2", text: "Casual Regular Sleeves Solid Women Pink Top", price: "&#8377;489", id: 32 },
{ src: "women_clothes/top/women's top3.jpg", alt: "Top 3", text: "Women Round Neck Cotton Blend Black Top", price: "&#8377;799", id: 33 },
{ src: "women_clothes/top/women's top4.jpg", alt: "Top 4", text: "Women Regular Fit Solid Cut Away Collar Casual Shirt", price: "&#8377;579", id: 34 },
{ src: "women_clothes/top/women's top5.jpg", alt: "Top 5", text: "Printed Women Round Neck Pure Cotton Multicolor T-Shirt", price: "&#8377;649", id: 35 },

{ src: "women_clothes/jacket/women's jacket1.jpg", alt: "Jacket 1", text: "Women Fit and Flare Black Jacket", price: "&#8377;789", id: 36 },
{ src: "women_clothes/jacket/women's jacket2.jpg", alt: "Jacket 2", text: "Women Solid Parka Jacket", price: "&#8377;679", id: 37 },
{ src: "women_clothes/jacket/women's jacket3.jpg", alt: "Jacket 3", text: "Women Solid Fleece Jacket", price: "&#8377;649", id: 38 },
{ src: "women_clothes/jacket/women's jacket4.jpg", alt: "Jacket 4", text: "Women Solid Jacket", price: "&#8377;559", id: 39 },
{ src: "women_clothes/jacket/women's jacket5.jpg", alt: "Jacket 5", text: "Women Solid Denim Jacket", price: "&#8377;499", id: 40 },
]

let men = [{ src: "men_clothes/shirt/men's shirt 1.jpg", alt: "Shirt 1", text: "Men Slim Fit Checkered Spread Collar Casual Shirt", price: "&#8377;399", id: 1 },
{ src: "men_clothes/shirt/men's shirt 2.jpg", alt: "Shirt 2", text: "Men Slim Fit Solid Spread Collar Casual Shirt", price: "&#8377;459", id: 2 },
{ src: "men_clothes/shirt/men's shirt 3.jpg", alt: "Shirt 3", text: "Men Slim Fit Solid Collar Casual Black Shirt", price: "&#8377;499", id: 3 },
{ src: "men_clothes/shirt/men's shirt 4.jpg", alt: "Shirt 4", text: "Men Slim Fit Solid Button Down Collar Casual Shirt", price: "&#8377;359", id: 4 },
{ src: "men_clothes/shirt/men's shirt 5.jpg", alt: "Shirt 5", text: "Men Slim Fit Solid Collar Casual White Shirt", price: "&#8377;549", id: 5 },

{ src: "men_clothes/pant/men's pant 1.jpg", alt: "Pant 1", text: "Men Slim Mid Rise Blue Jeans", price: "&#8377;359", id: 6 },
{ src: "men_clothes/pant/men's pant 2.jpg", alt: "Pant 2", text: "Men Slim Fit Cream Cotton Blend Trousers", price: "&#8377;399", id: 7 },
{ src: "men_clothes/pant/men's pant 3.jpg", alt: "Pant 3", text: "Men Tapered Fit Mid Rise Blue Jeans", price: "&#8377;459", id: 8 },
{ src: "men_clothes/pant/men's pant 4.jpg", alt: "Pant 4", text: "Men Regular Fit Beige Cotton Blend Trousers", price: "&#8377;549", id: 9 },
{ src: "men_clothes/pant/men's pant 5.jpg", alt: "Pant 5", text: "Men Slim Fit Khaki Cotton Blend Trousers", price: "&#8377;499", id: 10 },

{ src: "men_clothes/jacket/men's jacket 1.jpg", alt: "Jacket 1", text: "Men Solid Single Breasted Party Jacket", price: "&#8377;489", id: 11 },
{ src: "men_clothes/jacket/men's jacket 2.jpeg", alt: "Jacket 2", text: "Men Single Breasted - 2 button Solid Suit", price: "&#8377;499", id: 12 },
{ src: "men_clothes/jacket/men's jacket 3.jpeg", alt: "Jacket 3", text: "Men Solid Single Breasted Casual Jacket (Blue)", price: "&#8377;799", id: 13 },
{ src: "men_clothes/jacket/men's jacket 4.jpg", alt: "Jacket 4", text: "Men Solid Single Breasted Casual Jacket (Black)", price: "&#8377;479", id: 14 },
{ src: "men_clothes/jacket/men's jacket 5.jpg", alt: "Jacket 5", text: "Men Single Breasted - 2 button Solid Suit", price: "&#8377;649", id: 15 },

{ src: "men_clothes/combo/men-combo-pack 1.jpg", alt: "Combo 1", text: "Men Regular Fit Printed Casual Shirt With Pant", price: "&#8377;599", id: 16 },
{ src: "men_clothes/combo/men-combo-pack 2.jpg", alt: "Combo 2", text: "Men Slim Fit Solid Ribbed Collar Casual Shirt With Pant", price: "&#8377;589", id: 17 },
{ src: "men_clothes/combo/men-combo-pack 3.jpg", alt: "Combo 3", text: "Men Regular Fit Printed Casual Shirt With Black Pant", price: "&#8377;699", id: 18 },
{ src: "men_clothes/combo/men-combo-pack 4.jpg", alt: "Combo 4", text: "Men Slim Fit Solid Collar Casual Shirt With Pant", price: "&#8377;759", id: 19 },
{ src: "men_clothes/combo/men-combo-pack 5.jpg", alt: "Combo 5", text: "Men Slim Fit Solid White Casual Shirt With Pant", price: "&#8377;569", id: 20 },
]

let child = [{ src: "child_clothes/dress/child's dress1.jpg", alt: "Dress 1", text: "Baby Girls Short/Mid Thigh Festive/Wedding Dress", price: "&#8377;599", id: 41 },
{ src: "child_clothes/dress/child's dress2.jpg", alt: "Dress 2", text: "Baby Girls Maxi/Full Length Party Coloured Dress", price: "&#8377;659", id: 42 },
{ src: "child_clothes/dress/child's dress3.jpg", alt: "Dress 3", text: "Girls Midi/Knee Length Casual Dress (Maroon, Cap Sleeve)", price: "&#8377;699", id: 43 },
{ src: "child_clothes/dress/child's dress4.jpg", alt: "Dress 4", text: "Disney Princess Girls Below Knee Casual Dress", price: "&#8377;759", id: 44 },
{ src: "child_clothes/dress/child's dress5.jpg", alt: "Dress 5", text: "Girls Maxi/Full Length Casual Blue Dress", price: "&#8377;799", id: 45 },

{ src: "child_clothes/jacket/child's jacket1.jpg", alt: "Jacket 1", text: "Baby Boys Casual T-shirt Shorts  (Grey)", price: "&#8377;699", id: 46 },
{ src: "child_clothes/jacket/child's jacket2.jpg", alt: "Jacket 2", text: "Baby Boys & Baby Girls Casual T-shirt Track Pants", price: "&#8377;789", id: 47 },
{ src: "child_clothes/jacket/child's jacket3.jpg", alt: "Jacket 3", text: "Baby Boys & Baby Girls Party(Festive) T-shirt Shorts", price: "&#8377;749", id: 48 },
{ src: "child_clothes/jacket/child's jacket4.jpg", alt: "Jacket 4", text: "Baby Boys Casual T-shirt Pyjama", price: "&#8377;759", id: 49 },
{ src: "child_clothes/jacket/child's jacket5.jpg", alt: "Jacket 5", text: "Baby Boys Casual T-shirt Track Pants", price: "&#8377;669", id: 50 },
]

let accessories = [{ src: "accessories/bag1.jpg", alt: "Bag 1", text: "Men Casual, Formal Maroon Leather Wallet(5 Card Slots)", price: "&#8377;599", id: 51 },
{ src: "accessories/bag2.jpg", alt: "Bag 2", text: "Men tourist bag backpack for hiking trekking camping(Multicolor)", price: "&#8377;1059", id: 52 },
{ src: "accessories/bag3.jpg", alt: "Bag 3", text: "Women Shoulder Bag - Barbie Pink", price: "&#8377;1199", id: 53 },
{ src: "accessories/bag4.jpg", alt: "Bag 4", text: "Women Pink Hand-held Bag", price: "&#8377;959", id: 54 },
{ src: "accessories/bag5.jpg", alt: "Bag 5", text: "Medium 22 L Laptop Backpack Casual Bag (Grey)", price: "&#8377;849", id: 55 },

{ src: "accessories/phone1.jpg", alt: "Phone 1", text: "ZEBRONICS Rapid Charge, Flash Connect Bluetooth  (Black, In the Ear)", price: "&#8377;359", id: 56 },
{ src: "accessories/phone2.jpg", alt: "Phone 2", text: "Aroma NB119 Dual Pairing Neckband Bluetooth  (Midnight Black, In the Ear)", price: "&#8377;369", id: 57 },
{ src: "accessories/phone3.jpg", alt: "Phone 3", text: "A Wall Charger for Mobile with Detachable Cable  (White, Cable Included)", price: "&#8377;459", id: 58 },
{ src: "accessories/phone4.jpg", alt: "Phone 4", text: "boAt Rockerz 450, Soft Padded Earcups Bluetooth  (Aqua Blue, On the Ear)", price: "&#8377;849", id: 59 },
{ src: "accessories/phone5.jpg", alt: "Phone 5", text: "AI Voice Assistant Smartwatch  (Jet Black Strap, Regular)", price: "&#8377;699", id: 60 },

{ src: "accessories/shoes1.jpg", alt: "Shoes 1", text: "Sneakers For Women  (White, Pink , 7)", price: "&#8377;899", id: 61 },
{ src: "accessories/shoes2.jpg", alt: "Shoes 2", text: "Stylish Casual Sports Shoe Sneakers For Women(Purple , 4)", price: "&#8377;589", id: 62 },
{ src: "accessories/shoes3.jpg", alt: "Shoes 3", text: "GLOBAL Sports shoes, Stylish Running Shoes For Men  (Multicolor , 10)", price: "&#8377;899", id: 63 },
{ src: "accessories/shoes4.jpg", alt: "Shoes 4", text: "Men Sandal  (Olive , 7)", price: "&#8377;659", id: 64 },
{ src: "accessories/shoes5.jpg", alt: "Shoes 5", text: "Collection: Baby Pack of 3 Booties  (Red, Yellow, Black)", price: "&#8377;669", id: 65 },
]
function run() {
    let data = (window.location.href).split("/")[(window.location.href).split("/").length - 1].split(".")[0];
    if (data == "women") {
        arr = women;
    }
    if (data == "men") {
        arr = men;
    }
    if (data == "child") {
        arr = child;
    }
    if (data == "accessories") {
        arr = accessories;
    }
    execute();
}
run();

function execute() {
    const container = document.getElementById('grid');

    arr.forEach((item, index) => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
<img src="${item.src}" alt="${item.alt}">
<h3>${item.text}</h3>
<p class="price">${item.price}</p>
<button class="cart" onclick="addToCart(${index})">Add to Cart</button> `;
        container.appendChild(productDiv);
    });
}

function addToCart(id) {
    //console.log(id);
    const data = JSON.parse(localStorage.getItem("task"))
    const name = localStorage.getItem("name");
    let user;
    data.forEach((ele) => {
        if (ele.email == name) {
            user = ele;
        }
    })
    if (user) {
        //console.log(user.cart);
        let flag = 0;
        user.cart.forEach((section) => {
            if (section.id == arr[id].id) {
                section.qty = section.qty + 1;
                flag = 1;
            }
        })
        //  console.log(flag);
        if (flag == 0) {
            let detail = arr[id]
            detail.qty = 1;
            user.cart.push(detail);
        }
        //console.log(user.cart)
        data.forEach((ele) => {
            if (ele.email == name) {
                ele.cart = user.cart;
            }
        })
        // console.log(data);
        localStorage.setItem("task", JSON.stringify(data));
    }
}