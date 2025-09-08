CREATE DATABASE currency_converter;
USE currency_converter;

CREATE TABLE history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    amount DECIMAL(10,2),
    from_currency VARCHAR(5),
    to_currency VARCHAR(5),
    result DECIMAL(10,2),
    converted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
