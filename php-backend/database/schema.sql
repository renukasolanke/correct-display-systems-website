-- Correct Display Systems - MySQL 8 / MariaDB Schema (Hostinger Production)
-- Engine: InnoDB | Charset: utf8mb4_unicode_ci

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_number` VARCHAR(8) NOT NULL,
  `slug` VARCHAR(100) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `subtitle` VARCHAR(255) NOT NULL,
  `product_count` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_categories_number` (`category_number`),
  UNIQUE KEY `uq_categories_slug` (`slug`),
  UNIQUE KEY `uq_categories_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `products` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `product_code` VARCHAR(16) NOT NULL,
  `slug` VARCHAR(140) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `category_id` INT UNSIGNED NOT NULL,
  `description` TEXT NOT NULL,
  `variants_label` VARCHAR(255) NOT NULL,
  `variants_json` JSON NOT NULL,
  `sizes_label` VARCHAR(255) NOT NULL,
  `standard_sizes_json` JSON NOT NULL,
  `has_special_order_4x10` TINYINT(1) NOT NULL DEFAULT 0,
  `is_consumable_accessory` TINYINT(1) NOT NULL DEFAULT 0,
  `custom_order_allowed` TINYINT(1) NOT NULL DEFAULT 1,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_products_code` (`product_code`),
  UNIQUE KEY `uq_products_slug` (`slug`),
  KEY `idx_products_category` (`category_id`),
  CONSTRAINT `fk_products_category`
    FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `customers` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `email_normalized` VARCHAR(160) NOT NULL,
  `mobile_number` VARCHAR(32) NOT NULL,
  `normalized_mobile` VARCHAR(32) NOT NULL,
  `company_name` VARCHAR(150) NOT NULL DEFAULT '',
  `city_location` VARCHAR(120) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_customers_email_norm` (`email_normalized`),
  KEY `idx_customers_mobile` (`normalized_mobile`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference_number` VARCHAR(32) NOT NULL,
  `idempotency_key` VARCHAR(128) NOT NULL,
  `customer_id` BIGINT UNSIGNED NOT NULL,
  `category_id` INT UNSIGNED NULL,
  `product_id` INT UNSIGNED NULL,
  `product_code` VARCHAR(16) NOT NULL DEFAULT 'GENERAL',
  `product_name` VARCHAR(160) NOT NULL,
  `product_category` VARCHAR(120) NOT NULL,
  `is_general_enquiry` TINYINT(1) NOT NULL DEFAULT 0,
  `required_quantity` INT UNSIGNED NOT NULL DEFAULT 1,
  `board_height` DECIMAL(10,2) NULL,
  `board_width` DECIMAL(10,2) NULL,
  `measurement_unit` ENUM('Feet','Inches','Millimeters') NULL,
  `standard_size_selection` VARCHAR(140) NOT NULL DEFAULT '',
  `dimensions_summary` VARCHAR(255) NOT NULL,
  `surface_preference` VARCHAR(140) NOT NULL DEFAULT 'To be recommended',
  `mounting_preference` ENUM('Wall Mounted','With Stand','Not Sure','Not Applicable') NOT NULL DEFAULT 'Not Sure',
  `installation_required` ENUM('Yes','No','Not Sure') NOT NULL DEFAULT 'Not Sure',
  `additional_requirements` TEXT NULL,
  `consent_accepted` TINYINT(1) NOT NULL DEFAULT 1,
  `consent_accepted_at` DATETIME NOT NULL,
  `status` ENUM('new','under_review','quoted','closed') NOT NULL DEFAULT 'new',
  `company_email_status` ENUM('sent','failed','not_configured') NOT NULL DEFAULT 'not_configured',
  `customer_email_status` ENUM('sent','failed','not_configured') NOT NULL DEFAULT 'not_configured',
  `ip_hash` CHAR(64) NOT NULL,
  `user_agent` VARCHAR(255) NOT NULL DEFAULT '',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_enquiries_ref` (`reference_number`),
  UNIQUE KEY `uq_enquiries_idempotency` (`idempotency_key`),
  KEY `idx_enquiries_customer` (`customer_id`),
  KEY `idx_enquiries_product` (`product_id`),
  KEY `idx_enquiries_ip_created` (`ip_hash`, `created_at`),
  KEY `idx_enquiries_created` (`created_at`),
  CONSTRAINT `fk_enquiries_customer`
    FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT `fk_enquiries_category`
    FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT `fk_enquiries_product`
    FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `quotations` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `quotation_number` VARCHAR(32) NOT NULL,
  `enquiry_id` BIGINT UNSIGNED NOT NULL,
  `customer_id` BIGINT UNSIGNED NOT NULL,
  `status` ENUM('draft','sent','accepted','declined') NOT NULL DEFAULT 'draft',
  `notes` TEXT NULL,
  `valid_until` DATE NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_quotations_number` (`quotation_number`),
  KEY `idx_quotations_enquiry` (`enquiry_id`),
  KEY `idx_quotations_customer` (`customer_id`),
  CONSTRAINT `fk_quotations_enquiry`
    FOREIGN KEY (`enquiry_id`) REFERENCES `enquiries` (`id`)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT `fk_quotations_customer`
    FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `mobile_number` VARCHAR(32) NOT NULL DEFAULT '',
  `subject` VARCHAR(180) NOT NULL DEFAULT 'General Contact Message',
  `message` TEXT NOT NULL,
  `ip_hash` CHAR(64) NOT NULL,
  `status` ENUM('new','replied','archived') NOT NULL DEFAULT 'new',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contact_messages_created` (`created_at`),
  KEY `idx_contact_messages_ip` (`ip_hash`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
