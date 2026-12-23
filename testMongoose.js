const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var Spice = require('./models/spice.js').Spice

var spice = new Spice({
    title: "Шафран иранский",
    nick: "shafran",
})

spice.save();
