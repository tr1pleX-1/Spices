var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Шафран и Дым' });
});

/* Страница Шафрана */
router.get('/shafran', function(req, res, next) {
    res.send("<h1>Страница Шафрана</h1>")
});

/* Страница Паприки */
router.get('/paprika', function(req, res, next) {
    res.send("<h1>Страница Паприки</h1>")
});

/* Страница Кардамона */
router.get('/kardamon', function(req, res, next) {
    res.send("<h1>Страница Кардамона</h1>")
});

module.exports = router;
