const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/Store')
.then(()=>console.log("CONNECTED"))
.catch(err => {
    console.log("OH NO ERROR");
    console.log(err);
});

const Product = require('./models/product');


const seedProducts = [
    {
        name:"Grape",
        price:80,
        category:'fruit'
    },
    {
        name:"White Chocolate",
        price:240,
        category:'dairy'
    },
    {
        name:"Cucumber",
        price:30,
        category:'vegetable'
    },
    {
        name:"Milk",
        price:40,
        category:'dairy'
    }
];

Product.insertMany(seedProducts) // if anything not validate then no one is insert
.then(res => console.log(res))
.catch(err => console.log(err));

