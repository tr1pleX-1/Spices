# Шафран и Дым — лавка специй

Учебный проект на Node.js + Express + EJS + MongoDB по пособию
«Программирование: учебный проект на JavaScript» (Москалева Ю.П., 2024).
Вместо котов из пособия — специи лавки «Шафран и Дым».

Каждый пункт пособия выполнен в отдельной ветке (29 веток):

| Глава | Ветки |
|---|---|
| 4. Маршрутизаторы и шаблоны | `spices_4_1`, `spices_4_2`, `spices_4_3`, `spices_4_4` |
| 5. Навигация | `spices_5_1`, `spices_5_2` |
| 6. Модуль mongodb | `spices_6_1`, `spices_6_2`, `spices_6_3` |
| 7. Модуль mongoose | `spices_7_1`, `spices_7_2`, `spices_7_3` |
| 8. Отображение данных | `spices_8_1`, `spices_8_2`, `spices_8_3`, `spices_8_4` |
| 9. Cookie и Session | `spices_9_1` … `spices_9_5` |
| 10. Аутентификация | `spices_10_1` … `spices_10_8` |

Ветка `main` совпадает с `spices_4_1` — стартовый проект `express -e` и `.gitignore`.
В папке `design/` лежит исходный дизайн сайта (статичные страницы).

## Запуск

```
npm install
npm start            # http://localhost:3000
```

Начиная с главы 6 нужен запущенный MongoDB (`mongodb://localhost:27017`).
Наполнить базу: `node createDB.js` (с ветки `spices_6_3`).
