const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ----------------------
// Products
// ----------------------

let products = [
{
id:1,
name:"Classic Bag",
price:2499,
image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900",
offer:"20% OFF"
},
{
id:2,
name:"Luxury Tote",
price:3199,
image:"https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900",
offer:"NEW"
},
{
id:3,
name:"Modern Handbag",
price:1999,
image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900",
offer:"HOT"
}
];

// ----------------------
// Cart
// ----------------------

let cart=[];

// ----------------------
// Wishlist
// ----------------------

let wishlist=[];

// ----------------------
// Newsletter
// ----------------------

let subscribers=[];

// ----------------------
// Contact Messages
// ----------------------

let contacts=[];

// =====================
// HOME
// =====================

app.get("/",(req,res)=>{
res.json({
success:true,
message:"Elegant Bags Backend Running Successfully"
});
});

// =====================
// GET ALL PRODUCTS
// =====================

app.get("/products",(req,res)=>{
res.json(products);
});

// =====================
// GET PRODUCT BY ID
// =====================

app.get("/products/:id",(req,res)=>{

const id=parseInt(req.params.id);

const product=products.find(p=>p.id===id);

if(product){
res.json(product);
}
else{
res.status(404).json({
message:"Product Not Found"
});
}

});

// =====================
// CART
// =====================

app.get("/cart",(req,res)=>{
res.json(cart);
});

app.post("/cart",(req,res)=>{

const item=req.body;

cart.push(item);

res.json({
message:"Added To Cart",
cart
});

});

app.delete("/cart/:id",(req,res)=>{

const id=parseInt(req.params.id);

cart=cart.filter(item=>item.id!==id);

res.json({
message:"Item Removed",
cart
});

});

// =====================
// WISHLIST
// =====================

app.get("/wishlist",(req,res)=>{
res.json(wishlist);
});

app.post("/wishlist",(req,res)=>{

wishlist.push(req.body);

res.json({
message:"Added To Wishlist",
wishlist
});

});

// =====================
// NEWSLETTER
// =====================

app.post("/subscribe",(req,res)=>{

const {email}=req.body;

if(!email){

return res.status(400).json({
message:"Email Required"
});

}

subscribers.push(email);

res.json({
message:"Subscription Successful"
});

});

app.get("/subscribers",(req,res)=>{
res.json(subscribers);
});

// =====================
// CONTACT
// =====================

app.post("/contact",(req,res)=>{

const {name,email,message}=req.body;

contacts.push({
name,
email,
message
});

res.json({
message:"Message Sent Successfully"
});

});

app.get("/messages",(req,res)=>{
res.json(contacts);
});

// =====================
// SERVER
// =====================

app.listen(PORT,()=>{

console.log(`Server Running on http://localhost:${PORT}`);

});