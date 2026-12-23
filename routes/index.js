var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Шафран и Дым' });
});

/* Страница Шафрана */
router.get('/shafran', function(req, res, next) {
    res.render('spice', {
        title: "Шафран иранский",
        picture: "/images/shafran.svg",
        desc: "Длинные нити сорта сарголь высшей категории: медовый, сенной аромат и золотой цвет. Для паэльи, ризотто и плова."
    });
});

/* Страница Паприки */
router.get('/paprika', function(req, res, next) {
    res.render('spice', {
        title: "Паприка копчёная",
        picture: "/images/paprika.svg",
        desc: "Пиментон де ла Вера, копчённый на дубовых дровах. Для чоризо, паэльи, фасоли и запечённого картофеля."
    });
});

/* Страница Кардамона */
router.get('/kardamon', function(req, res, next) {
    res.render('spice', {
        title: "Кардамон зелёный",
        picture: "/images/kardamon.svg",
        desc: "Эвкалипт, цитрус и мята в одной коробочке. Для кофе по-арабски, масала-чая, булочек и плова."
    });
});

module.exports = router;
