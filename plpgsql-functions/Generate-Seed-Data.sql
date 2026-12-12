-- DELETE seed data
DELETE FROM wait_report
WHERE user_redid > 900000000;

DELETE FROM comment
WHERE user_redid > 900000000;

-- INSERT Wait Reports
INSERT INTO wait_report (user_redid, eatery_name, wait_time, busyness)
VALUES
  (900000001, 'Olive Oil Mediterranean', 8, 1),
  (900000001, 'Shake Smart', 5, 1),
  (900000001, 'Aztec Market', 12, 2),
  (900000001, 'Trujillo''s Taco Shop', 18, 3),
  (900000001, 'East Commons', 25, 4),
  (900000001, 'Oggi''s Pizza Express', 15, 2),
  (900000001, 'Olive Oil Mediterranean', 14, 2),
  (900000002, 'Shake Smart', 11, 2),
  (900000002, 'Aztec Market', 22, 3),
  (900000002, 'Trujillo''s Taco Shop', 8, 1),
  (900000002, 'East Commons', 17, 3),
  (900000003, 'Oggi''s Pizza Express', 28, 4),
  (900000003, 'Olive Oil Mediterranean', 20, 3),
  (900000003, 'Shake Smart', 3, 1),
  (900000003, 'Aztec Market', 7, 1),
  (900000004, 'Trujillo''s Taco Shop', 25, 4),
  (900000004, 'East Commons', 10, 2),
  (900000004, 'Oggi''s Pizza Express', 12, 2),
  (900000004, 'Olive Oil Mediterranean', 6, 1),
  (900000005, 'Shake Smart', 19, 3),
  (900000004, 'Aztec Market', 16, 2),
  (900000004, 'Trujillo''s Taco Shop', 14, 2),
  (900000004, 'East Commons', 32, 4),
  (900000005, 'Oggi''s Pizza Express', 21, 3),
  (900000005, 'Olive Oil Mediterranean', 11, 2),
  (900000005, 'Shake Smart', 8, 1),
  (900000005, 'Aztec Market', 27, 4),
  (900000005, 'Trujillo''s Taco Shop', 20, 3),
  (900000005, 'East Commons', 14, 2),
  (900000005, 'Oggi''s Pizza Express', 9, 1);

-- INSERT comments
INSERT INTO comment (user_redid, eatery_name, text, rating)
VALUES
  (900000001, 'Olive Oil Mediterranean', 'The chicken shawarma bowl was delicious. Great portions for the price!', 5),
  (900000002, 'Shake Smart', 'Quick service and a pretty good smoothie. Perfect between classes.', 4),
  (900000003, 'Aztec Market', 'Convenient location, but the checkout line gets ridiculous during lunch.', 3),
  (900000004, 'Trujillo''s Taco Shop', 'Their carne asada tacos are amazing. Definitely one of my favorite spots.', 5),
  (900000005, 'East Commons', 'Lots of food options, but finding somewhere to sit can be difficult.', 3),
  (900000001, 'Oggi''s Pizza Express', 'Pizza was fresh and cheesy. Service was a little slower than expected.', 4),
  (900000002, 'Olive Oil Mediterranean', 'Really good Mediterranean food. The hummus is especially worth trying.', 5),
  (900000003, 'Shake Smart', 'A bit overpriced for the amount you get. Smoothie tasted fine though.', 3),
  (900000004, 'Aztec Market', 'Great for grabbing snacks when you are in a hurry.', 4),
  (900000005, 'Trujillo''s Taco Shop', 'Long wait, but the food was hot and worth it.', 4),
  (900000001, 'East Commons', 'The variety is nice, but some stations run out of food pretty early.', 3),
  (900000002, 'Oggi''s Pizza Express', 'Solid pizza and friendly staff. Would definitely come back.', 5),
  (900000003, 'Olive Oil Mediterranean', 'Good food, reasonable wait, and generous portions.', 4),
  (900000004, 'Shake Smart', 'Ordered a protein shake and got exactly what I wanted. Very convenient.', 5),
  (900000005, 'Aztec Market', 'Prices are a little high, but it is convenient when you need something quickly.', 3),
  (900000001, 'Trujillo''s Taco Shop', 'The burrito was fantastic. One of the better lunch options on campus.', 5),
  (900000002, 'East Commons', 'Food was decent, but the dining area was pretty crowded.', 3),
  (900000003, 'Oggi''s Pizza Express', 'Good portions and tasty pizza. Took longer than it should have.', 4),
  (900000004, 'Olive Oil Mediterranean', 'Fresh ingredients and great flavor. Highly recommend the falafel.', 5),
  (900000005, 'Shake Smart', 'Fast, convenient, and consistently good.', 4);
