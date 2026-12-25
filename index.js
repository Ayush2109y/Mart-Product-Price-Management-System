const express = require('express');
const app = express();
const path = require('path');
const { type } = require('os');
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.urlencoded({extended:true}));

const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/Store')
.then(()=>console.log("CONNECTED"))
.catch(err => {
    console.log("OH NO ERROR");
    console.log(err);
});

const Product = require('./models/product');
const { name } = require('ejs');

app.listen(3000,()=>{
    console.log("LISTENING TO PORT 3000");
    res.render('products')
})

app.get('/products',async function(req,res) {
    const products = await Product.find({});
    res.render('products/index',{products:products});
});

app.get('/show/:id',async function(req,res) {
    const {id} = req.params;
    const product = await Product.findById(id);
    res.render('products/show',{product:product})
});

app.get('/newProduct',(req,res)=>{
    res.render('products/new');
})

app.use(express.urlencoded({ extended: true }));
app.post('/newProduct',async function(req,res) {
    const {name,price,category} = req.body;
    const product = new Product({
        name:name,
        price:price,
        category:category
    });
    await product.save();
    res.redirect('products');
});
const methodOverride = require('method-override');
const { urlencoded } = require('body-parser');
app.use(methodOverride('_method'));

app.delete('/delete/:id',async function(req,res) {
    const {id} = req.params;
    await Product.findByIdAndDelete(id);
    res.redirect('/products');
});


app.get('/patch/:id',async function(req,res){
    const {id} = req.params;
    let product = await Product.findById(id);
    res.render('products/patch',{product,id});
});
app.patch('/patch/:id',async function(req,res) {
    const {id} = req.params;
    const {price} = req.body;
    await Product.findByIdAndUpdate(id,{price:price},{new:true,runValidators:true});
    res.redirect(`/show/${id}`);
});