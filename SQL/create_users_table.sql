-- Create `users` table and insert team accounts
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `code` VARCHAR(50) NOT NULL,
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `first_name` VARCHAR(100),
  `middle_name` VARCHAR(100),
  `last_name` VARCHAR(100),
  `email_address` VARCHAR(150),
  `mobile_no` VARCHAR(20),
  `status` VARCHAR(20) DEFAULT 'active',
  `create_date` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`code`),
  UNIQUE KEY `uq_username` (`username`),
  UNIQUE KEY `uq_email` (`email_address`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- IT 306 Group 2 team accounts (plaintext passwords for dev — hashed on first login)
INSERT INTO `users` (`code`,`username`,`password`,`first_name`,`middle_name`,`last_name`,`email_address`,`mobile_no`,`status`) VALUES
('U001','Westlie','123456789','Westlie','R.','Casuncad','west@gmail.com','09171234567','active'),
('U002','Mharc','123456789','Mharc','S.','Cardenas','mharc@gmail.com','09179876543','active'),
('U003','Derick','123456789','Derick','B.','Boado','derick@gmail.com','09170001111','active'),
('U004','Cyra','123456789','Cyra',NULL,NULL,'cyra@gmail.com','09172223333','active'),
('U005','Eunice','123456789','Eunice',NULL,NULL,'eunice@gmail.com','09174445555','active');
