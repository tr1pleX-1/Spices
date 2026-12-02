const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

const Spice = mongoose.model('Spice', { name: String });

const pinch = new Spice({ name: 'Шафран' });
pinch.save().then(() => console.log('Апчхи!'));
