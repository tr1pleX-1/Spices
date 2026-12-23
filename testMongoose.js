const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var schema = mongoose.Schema({ name: String })

schema.methods.smell = function(){
    console.log(this.name + " пахнет на всю кухню")
}

const Spice = mongoose.model('Spice', schema);

const pinch = new Spice({ name: 'Шафран' });
pinch.save().then(() => pinch.smell());
