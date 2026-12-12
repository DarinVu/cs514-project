-- DELETE all existing data from static tables
DELETE FROM deal;
DELETE FROM tag;
DELETE FROM menu_item;
DELETE FROM hours;
DELETE FROM eatery;
DELETE FROM busyness_to_string;

-- INSERT all static data, as written below, into the tables
INSERT INTO eatery (name, cuisine_type, meal_plan_available, pricyness, location, description)
VALUES
	('Olive Oil Mediterranean', 'Mediterranean', true, '$$', 'Ellen Ochoa Pavillion', 'Shawarma plates and falafel wraps. Vegan and diet friendly.'),
	('Shake Smart', 'Smothies & bowls', true, '$$', 'Aztec Recreation Center', 'Protein shakes and açaí bowls next to the gym. Order ahead.'),
	('Aztec Market', 'Grab & go', true, '$', 'Aztec Student Union, Level 1', 'Convenience store plus a sandwich counter. Best bet when you have fifteen minutes between classes.'),
	('Trujillo''s Taco Shop', 'Mexican', false, '$$', 'College Ave, by Arcos', 'Carne asada fries that have ended many a study session early.'),
	('East Commons', 'Food hall', true, '$$', 'East Commons, Level 1', 'The big all-you-care-to-eat dining hall. Several stations, so the line moves faster than it looks.'),
	('Oggi''s Pizza Express', 'Pizza', true, '$$', 'Aztec Student Union, Level 2', 'Slices by the pie or by the slice. Gets slammed right after noon.');

INSERT INTO hours (eatery_name, day_of_the_week, open_time, close_time)
VALUES
	('Olive Oil Mediterranean', 1, '09:00:00', '19:00:00'),
	('Olive Oil Mediterranean', 2, '09:00:00', '19:00:00'),
	('Olive Oil Mediterranean', 3, '09:00:00', '19:00:00'),
	('Olive Oil Mediterranean', 4, '09:00:00', '19:00:00'),
	('Olive Oil Mediterranean', 5, '09:00:00', '14:00:00'),
	('Shake Smart', 1, '07:00:00', '22:00:00'),
	('Shake Smart', 2, '07:00:00', '22:00:00'),
	('Shake Smart', 3, '07:00:00', '22:00:00'),
	('Shake Smart', 4, '07:00:00', '22:00:00'),
	('Shake Smart', 5, '07:00:00', '20:00:00'),
	('Shake Smart', 6, '09:00:00', '20:00:00'),
	('Shake Smart', 7, '09:00:00', '20:00:00'),
	('Aztec Market', 1, '07:00:00', '22:00:00'),
	('Aztec Market', 2, '07:00:00', '22:00:00'),
	('Aztec Market', 3, '07:00:00', '22:00:00'),
	('Aztec Market', 4, '07:00:00', '22:00:00'),
	('Aztec Market', 5, '07:00:00', '21:00:00'),
	('Aztec Market', 6, '09:00:00', '15:00:00'),
	('Trujillo''s Taco Shop', 1, '10:30:00', '01:00:00'),
	('Trujillo''s Taco Shop', 2, '10:30:00', '01:00:00'),
	('Trujillo''s Taco Shop', 3, '10:30:00', '01:30:00'),
	('Trujillo''s Taco Shop', 4, '10:30:00', '02:00:00'),
	('Trujillo''s Taco Shop', 5, '10:30:00', '03:00:00'),
	('Trujillo''s Taco Shop', 6, '10:30:00', '03:00:00'),
	('Trujillo''s Taco Shop', 7, '10:30:00', '01:30:00'),
	('East Commons', 1, '09:30:00', '20:00:00'),
	('East Commons', 2, '09:30:00', '20:00:00'),
	('East Commons', 3, '09:30:00', '20:00:00'),
	('East Commons', 4, '09:30:00', '20:00:00'),
	('East Commons', 5, '09:30:00', '17:00:00'),
	('Oggi''s Pizza Express', 1, '11:00:00', '21:00:00'),
	('Oggi''s Pizza Express', 2, '11:00:00', '21:00:00'),
	('Oggi''s Pizza Express', 3, '11:00:00', '21:00:00'),
	('Oggi''s Pizza Express', 4, '11:00:00', '21:00:00'),
	('Oggi''s Pizza Express', 5, '12:00:00', '20:00:00'),
	('Oggi''s Pizza Express', 6, '12:00:00', '20:00:00');

INSERT INTO busyness_to_string (id, text)
VALUES
  (1, 'Not busy'),
	(2, 'Steady'),
	(3, 'Busy'),
	(4, 'Packed');

INSERT INTO menu_item (eatery_name, name, ingredients_list, price)
VALUES
	('Olive Oil Mediterranean', 'Chicken Shawarma Plate', 'Rice, salad, hummus, pita.', 12.95),
	('Olive Oil Mediterranean', 'Falafel Wrap', 'Falafel, pickled veg, tahini.', 8.75),
	('Olive Oil Mediterranean', 'Hummus & Pita', 'House hummus, warm pita, olive oil.', 5.25),
	('Shake Smart', 'Peanut Butter Power', 'Banana, PB, whey, almond milk.', 7.95),
	('Shake Smart', 'Açaí Bowl', 'Açaí, granola, strawberry, honey drizzle.', 9.50),
	('Shake Smart', 'Green Machine', 'Spinach, kale, pineapple, mango.', 7.50),
	('Aztec Market', 'Turkey Pesto Sandwich', 'On ciabatta, pressed to order.', 8.95),
	('Aztec Market', 'Overnight Oats', 'Rolled oats, almond milk, berries.', 4.50),
	('Aztec Market', 'Cold Brew', '16 oz, free refills with a reusable cup.', 3.25),
	('Trujillo''s Taco Shop', 'Carne Asada Fries', 'Fries, asada, cheese, guac, sour cream. Shareable.', 10.50),
	('Trujillo''s Taco Shop', 'Bean & Cheese Burrito', 'The $4 lifesaver.', 4.25),
	('Trujillo''s Taco Shop', 'Three Street Tacos', 'Corn tortillas, onion, cilantro, salsa verde.', 7.50),
	('East Commons', 'Build-Your-Own Bowl', 'Rice or greens base, pick a protein and three toppings.', 11.50),
	('East Commons', 'Grill Burger', 'Quarter-pound patty, fries included.', 9.75),
	('East Commons', 'Soup & Salad Bar', 'Rotating daily soup with unlimited salad bar.', 8.00),
	('Oggi''s Pizza Express', 'Pepperoni Slice', 'New York style, reheated to order.', 4.75),
	('Oggi''s Pizza Express', 'Veggie Pie (14")', 'Bell pepper, onion, mushroom, olive.', 18.00),
	('Oggi''s Pizza Express', 'Garlic Knots', 'Six knots with marinara.', 5.50);

INSERT INTO tag (eatery_name, menu_item_name, text)
VALUES
	('Olive Oil Mediterranean', 'Chicken Shawarma Plate', 'popular'),
	('Olive Oil Mediterranean', 'Chicken Shawarma Plate', 'high protein'),
	('Olive Oil Mediterranean', 'Falafel Wrap', 'vegan'),
	('Olive Oil Mediterranean', 'Falafel Wrap', 'healthy'),
	('Olive Oil Mediterranean', 'Hummus & Pita', 'vegan'),
	('Olive Oil Mediterranean', 'Hummus & Pita', 'cheap'),
	('Shake Smart', 'Peanut Butter Power', 'popular'),
	('Shake Smart', 'Peanut Butter Power', 'high protein'),
	('Shake Smart', 'Açaí Bowl', 'healthy'),
	('Shake Smart', 'Green Machine', 'healthy'),
	('Shake Smart', 'Green Machine', 'vegan'),
	('Aztec Market', 'Turkey Pesto Sandwich', 'popular'),
	('Aztec Market', 'Overnight Oats', 'healthy'),
	('Aztec Market', 'Overnight Oats', 'vegan'),
	('Aztec Market', 'Cold Brew', 'cheap'),
	('Trujillo''s Taco Shop', 'Carne Asada Fries', 'popular'),
	('Trujillo''s Taco Shop', 'Bean & Cheese Burrito', 'cheap'),
	('Trujillo''s Taco Shop', 'Bean & Cheese Burrito', 'vegetarian'),
	('Trujillo''s Taco Shop', 'Three Street Tacos', 'popular'),
	('East Commons', 'Build-Your-Own Bowl', 'popular'),
	('East Commons', 'Build-Your-Own Bowl', 'vegetarian option'),
	('East Commons', 'Grill Burger', 'popular'),
	('East Commons', 'Soup & Salad Bar', 'healthy'),
	('East Commons', 'Soup & Salad Bar', 'vegan option'),
	('Oggi''s Pizza Express', 'Pepperoni Slice', 'cheap'),
	('Oggi''s Pizza Express', 'Pepperoni Slice', 'popular'),
	('Oggi''s Pizza Express', 'Veggie Pie (14")', 'vegetarian'),
	('Oggi''s Pizza Express', 'Veggie Pie (14")', 'shareable'),
	('Oggi''s Pizza Express', 'Garlic Knots', 'vegetarian');

INSERT INTO deal (name, eatery_name, description, duration)
VALUES
	('Falafel Friday', 'Olive Oil Mediterranean', 'Falafel wrap and hummus for $11.', 'FRI'),
	('Post-Workout Happy Hour', 'Shake Smart', '$2 off any shake from 4-6pm with an ARC check-in.', 'MON-FRI'),
	('Early Bird Coffee', 'Aztec Market', '$1 drip coffee before 9am.', 'MON-FRI'),
	('Taco Tuesday', 'Trujillo''s Taco Shop', '$2 street tacos all day, dine-in or takeout.', 'TUE'),
	('Meal Plan Double Swipe', 'East Commons', 'Use two swipes for a guest after 7pm.', 'FRI, SAT'),
	('Slice + Drink Combo', 'Oggi''s Pizza Express', 'Any slice with a fountain drink for $6.', 'Every Day');
