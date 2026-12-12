-- DELETE seed users
DELETE FROM user_data
WHERE redid > 900000000;

-- CREATE NEW SEED USERS
INSERT INTO user_data (redid, name, username, email, password_hash)
VALUES
  (900000001, 'Sam Snead', 'ssnead47', 'ssnead0482@sdsu.edu', '049c08021ab2a78750ccb6789518093568214ad388ab9d88ead944fe49a37ed1'),
  (900000002, 'Mary Stratford', 'strat_80', 'strat0482@sdsu.edu', '049c08021ab2a78750ccb6789518093568214ad388ab9d88ead944fe49a37ed1'),
  (900000003, 'Dan Sullivan Incumbent (R)', 'dsul', 'dsul0482@sdsu.edu', '049c08021ab2a78750ccb6789518093568214ad388ab9d88ead944fe49a37ed1'),
  (900000004, 'Dan Sullivan', 'dansully', 'dansully0482@sdsu.edu', '049c08021ab2a78750ccb6789518093568214ad388ab9d88ead944fe49a37ed1'),
  (900000005, 'Mary Peltola', 'maryp23', 'maryp0482@sdsu.edu', '049c08021ab2a78750ccb6789518093568214ad388ab9d88ead944fe49a37ed1');
