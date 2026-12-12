WHAT FUNCTIONS ARE AVAILABLE:

FUNCTION		PURPOSE
submit_report		submit a wait report
sign_up			create a new user
get_overview		get info for the top 3 cards on the Analytics page
get_latest_reports	get info for latest reports card on the Report page
busyness_by_day		get info for the analytics page and the specific eatery pages
busyness_by_hour	get info for the analytics page and the specific eatery pages
get_comments		get the comments for an eatery on the specific eatery pages
get_eatery_cards	get info required to populate cards on the Discover page
get_live_data		helper method; should not be called directly
submit_comment		submit comments on eateries


WHAT ARE THE OTHER QUERY FILES:

The other files are destructive. They will create the tables, and create seed data, but will also ensure that before they create or insert anything, they reset the tables associated.


HOW DO I CALL A PL/PGSQL FUNCTION FROM THE CLIENT?

Simply POST to the website at the corresponding URI. Put the publishable (anonymous) API key in the header with the auth token (or if you used sessions--I did not, use whatever other auth tokens). If the function takes arguments, put them as json pairs in the POST body. I.e. <property>: <json_value>. Await the response and parse the json.

The following is an example of getting the eatery cards with get_eatery_cards():

const base_url = 'https://hvkprhztrfeqknzelvex.supabase.co/rest/v1/rpc';
const req_uri = '/get_eatery_cards';
const req_url = base_url + req_uri;

const response = await fetch(req_url, {
	method: 'POST',
	headers: {
		'Content-Type': 'application/json',
		'apikey': 'sb_publishable_RIUBlVX_DYFd-x0GrFh5Ig_Ld0rIe-j',
		'Authorization': 'Bearer sb_publishable_RIUBlVX_DYFd-x0GrFh5Ig_Ld0rIe-j'
	},
	body: JSON.stringify({
	})
});
const data_table = await response.json();
console.log(data_table);


WHAT CAN I COPY FROM ABOVE?

From the above example, that is our url. Set the req_uri to your desired function name, with a '/' prepended. Use those values for apikey and Authorization.


WHAT DOES THE BODY LOOK LIKE WITH AN ARGUMENT?

body: JSON.stringify({
	request_eatery: 'Aztec Market'
})


WHAT FUNCTIONS TAKE ARGUMENTS? WHAT ARE THE ARGUMENTS?

Consider the following PL/PGSQL function headers. The full functions are shared under the supabase SQL Editor "Shared Queries" disclosure triangle. The following are in the same order as they are at the top of the file.

CREATE OR REPLACE FUNCTION public.submit_report (
  p_user_redid INT,
  p_eatery_name VARCHAR(256),
  p_busyness INT,
  p_wait_time INT
)
CREATE OR REPLACE FUNCTION public.sign_up (
  p_redid INT,
  p_name VARCHAR(128),
  p_username VARCHAR(128),
  p_email VARCHAR(128),
  p_password_hash CHAR(64)
)
CREATE OR REPLACE FUNCTION public.get_overview (request_eatery VARCHAR(256))
CREATE OR REPLACE FUNCTION public.get_latest_reports ()
CREATE OR REPLACE FUNCTION public.busyness_by_day (request_eatery VARCHAR(256))
CREATE OR REPLACE FUNCTION public.busyness_by_hour (request_eatery VARCHAR(256))
CREATE OR REPLACE FUNCTION public.get_comments (request_eatery VARCHAR(256))
CREATE OR REPLACE FUNCTION public.get_eatery_cards ()
CREATE OR REPLACE FUNCTION public.submit_comment (
  p_user_redid INT,
  p_eatery_name VARCHAR(256),
  p_text VARCHAR(512),
  p_rating INT
)


WHAT GETS OUTPUTTED?

Consider the return tables from the same files on supabase. The following are in the same order as they are at the top of the file and as they are in the above section.

RETURNS TABLE (
  status BOOLEAN
)
RETURNS TABLE (
  status BOOLEAN
)
RETURNS TABLE (
  busiest_hour INT,
  highest_percent SMALLINT,
  best_hour INT,
  lowest_percent SMALLINT,
  live_wait INT,
  review_count INT
)
RETURNS TABLE (
  eatery_name VARCHAR(256),
  busyness SMALLINT,
  wait_time SMALLINT,
  user_name VARCHAR(128),
  days_ago INT
)
RETURNS TABLE (
  day INT,
  percent SMALLINT
)
RETURNS TABLE (
  hour INT,
  percent SMALLINT
)
RETURNS TABLE (
  text VARCHAR(512),
  rating SMALLINT,
  days_ago INT
)
RETURNS TABLE (
  eatery_name VARCHAR(256),
  location VARCHAR(64),
  description VARCHAR(512),
  live_wait_time INT,
  live_busyness VARCHAR(8),
  average_rating DECIMAL(3,2),
  review_count INT,
  pricyness VARCHAR(3),
  cuisine_type VARCHAR(64),
  open_time TIME,
  close_time TIME,
  meal_plan_options BOOLEAN,
  num_deals INT
)
RETURNS TABLE (
  status BOOLEAN
)


WHAT DOES THIS LOOK LIKE IN JSON ON THE CLIENT?

Exactly as one might expect. It is an array of rows, each containing key value pairs. Consider the following example for get_comments('Aztec Market')

# Client Sided Code
const base_url = 'https://hvkprhztrfeqknzelvex.supabase.co/rest/v1/rpc';
const req_uri = '/get_comments';
const req_url = base_url + req_uri;

const response = await fetch(req_url, {
	method: 'POST',
	headers: {
		'Content-Type': 'application/json',
		'apikey': 'sb_publishable_RIUBlVX_DYFd-x0GrFh5Ig_Ld0rIe-j',
		'Authorization': 'Bearer sb_publishable_RIUBlVX_DYFd-x0GrFh5Ig_Ld0rIe-j'
	},
	body: JSON.stringify({
		request_eatery: 'Aztec Market'
	})
});
const data_table = await response.json();
console.log(data_table);

# Console Output
[
	{
		"text":"Convenient location, but the checkout line gets ridiculous
		 during lunch.",
		"rating":3,
		"days_ago":1
	},

	{
		"text":"Great for grabbing snacks when you are in a hurry.",
		"rating":4,
		"days_ago":1
	},

	{
		"text":"Prices are a little high, but it is convenient when you need		        something quickly.",
		"rating":3,
		"days_ago":1
	}
]


WHAT SEED DATA IS AVAILABLE?

All the static tables are available in their entirety. The dynamic content like users and reports are very limited. Many wait reports should be submitted still. Comments, however, have been left.