-- Drop foreign key constraints that would prevent table deletions
ALTER TABLE IF EXISTS eatery
DROP CONSTRAINT IF EXISTS fk_hours;

ALTER TABLE IF EXISTS comment
DROP CONSTRAINT IF EXISTS fk_comment_redid,
DROP CONSTRAINT IF EXISTS fk_comment_eatery;

ALTER TABLE IF EXISTS wait_report
DROP CONSTRAINT IF EXISTS fk_wait_redid,
DROP CONSTRAINT IF EXISTS fk_wait_eatery,
DROP CONSTRAINT IF EXISTS fk_busyness;

ALTER TABLE IF EXISTS menu_item
DROP CONSTRAINT IF EXISTS fk_menu_eatery;

ALTER TABLE IF EXISTS tag
DROP CONSTRAINT IF EXISTS fk_tag_menu_item;

ALTER TABLE IF EXISTS deal
DROP CONSTRAINT IF EXISTS fk_deal_eatery;

-- Drop all tables
DROP TABLE IF EXISTS hours;
DROP TABLE IF EXISTS eatery;
DROP TABLE IF EXISTS user_data;
DROP TABLE IF EXISTS comment;
DROP TABLE IF EXISTS busyness_to_string;
DROP TABLE IF EXISTS wait_report;
DROP TABLE IF EXISTS menu_item;
DROP TABLE IF EXISTS tag;
DROP TABLE IF EXISTS deal;

-- CREATE TABLE statements for setting up tables anew
CREATE TABLE IF NOT EXISTS eatery (
    name VARCHAR(256) UNIQUE NOT NULL PRIMARY KEY,
    description VARCHAR(512) NOT NULL,
    cuisine_type VARCHAR(64) NOT NULL,
    meal_plan_available BOOLEAN NOT NULL,
    location VARCHAR(64) NOT NULL,
    pricyness VARCHAR(3) NOT NULL,
    CONSTRAINT valid_pricyness CHECK (pricyness IN ('$', '$$', '$$$'))
);

CREATE TABLE IF NOT EXISTS hours (
    eatery_name VARCHAR(256) NOT NULL,
    day_of_the_week SMALLINT NOT NULL,
    open_time TIME NOT NULL,
    close_time TIME NOT NULL,
    CONSTRAINT valid_day CHECK (day_of_the_week BETWEEN 1 AND 7),
    UNIQUE (eatery_name, day_of_the_week),
    PRIMARY KEY (eatery_name, day_of_the_week),
    CONSTRAINT fk_eatery_hours FOREIGN KEY (eatery_name) REFERENCES eatery (name)
);

CREATE TABLE IF NOT EXISTS user_data (
    redid INT UNIQUE NOT NULL PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    username VARCHAR(128) UNIQUE NOT NULL,
    email VARCHAR(128) UNIQUE NOT NULL,
    password_hash CHAR(64) NOT NULL,
    CONSTRAINT valid_redid CHECK (redid BETWEEN 100000000 AND 999999999),
    CONSTRAINT valid_email CHECK (email LIKE '%_@_%._%')
);

CREATE TABLE IF NOT EXISTS comment (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_redid INT NOT NULL,
    eatery_name VARCHAR(256) NOT NULL,
    text VARCHAR(512) NOT NULL,
    rating SMALLINT NOT NULL,
    date TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT valid_rating CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT fk_comment_redid FOREIGN KEY (user_redid) REFERENCES user_data (redid),
    CONSTRAINT fk_comment_eatery FOREIGN KEY (eatery_name) REFERENCES eatery (name)
);

CREATE TABLE IF NOT EXISTS busyness_to_string (
    id SMALLINT UNIQUE NOT NULL PRIMARY KEY,
    text VARCHAR(8) NOT NULL,
    CONSTRAINT valid_id CHECK (id BETWEEN 1 AND 4),
    CONSTRAINT valid_text CHECK (text IN ('Not busy', 'Steady', 'Busy', 'Packed'))
);

CREATE TABLE IF NOT EXISTS wait_report (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_redid INT NOT NULL,
    eatery_name VARCHAR(256) NOT NULL,
    wait_time SMALLINT NOT NULL,
    busyness SMALLINT NOT NULL,
    date TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_wait_redid FOREIGN KEY (user_redid) REFERENCES user_data (redid),
    CONSTRAINT fk_wait_eatery FOREIGN KEY (eatery_name) REFERENCES eatery (name),
    CONSTRAINT fk_busyness FOREIGN KEY (busyness) REFERENCES busyness_to_string (id)
);

CREATE TABLE IF NOT EXISTS menu_item (
    eatery_name VARCHAR(256) NOT NULL,
    name VARCHAR(256) NOT NULL,
    ingredients_list VARCHAR(512),
    price DECIMAL(4,2) NOT NULL,
    UNIQUE (eatery_name, name),
    PRIMARY KEY (eatery_name, name),
    CONSTRAINT fk_menu_eatery FOREIGN KEY (eatery_name) REFERENCES eatery (name)
);

CREATE TABLE IF NOT EXISTS tag (
    tag_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    eatery_name VARCHAR(256) NOT NULL,
    menu_item_name VARCHAR(256) NOT NULL,
    text VARCHAR(64) NOT NULL,
    CONSTRAINT fk_tag_menu_item FOREIGN KEY (eatery_name, menu_item_name) REFERENCES menu_item (eatery_name, name)
);

CREATE TABLE IF NOT EXISTS deal (
    name VARCHAR(256) UNIQUE NOT NULL PRIMARY KEY,
    eatery_name VARCHAR(256) NOT NULL,
    description VARCHAR(512) NOT NULL,
    duration VARCHAR(256) NOT NULL,
    CONSTRAINT fk_deal_eatery FOREIGN KEY (eatery_name) REFERENCES eatery (name)
);

-- Enabling RLS on each table
ALTER TABLE public.eatery
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.comment
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.wait_report
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.menu_item
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.tag
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.deal
ENABLE ROW LEVEL SECURITY;
