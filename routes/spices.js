var express = require('express')
var router = express.Router()
var Spice = require('../models/spice').Spice;

/* Страница специй */
router.get("/:nick", async function(req, res, next) {
    var spices = await Spice.find({nick: req.params.nick});
    console.log(spices)
    if(!spices.length) return next(new Error("Такой специи нет в лавке «Шафран и Дым»"))
    var spice = spices[0];
    res.render('spice', {
        title: spice.title,
        picture: spice.avatar,
        desc: spice.desc
    })
});

module.exports = router;
