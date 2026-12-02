var mongoose = require('mongoose')
var Schema = mongoose.Schema

var spiceSchema = new Schema({
    title: String,
    nick: {
        type: String,
        unique: true,
        required: true
    },
    avatar: String,
    desc: String,
    created: {
        type: Date,
        default: Date.now
    }
})

module.exports.Spice = mongoose.model("Spice", spiceSchema)
