-- 1. إنشاء الجدول من جديد بالأعمدة الصح
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT,
    price NUMERIC(10,2),
    image TEXT,
    description TEXT,
    stock INT NOT NULL DEFAULT 0
);

-- 2. إضافة الـ  منتجات
INSERT INTO products (name, category, price, image, description, stock)
VALUES
('Pro Performance T-Shirt', 'clothing', 49.99, 'photo/t-shirt.jpg', 'Breathable and comfortable', 0),
('Athletic Leggings', 'clothing', 79.99, 'photo/Athletic Leggings.jpg', 'High-waist athletic leggings', 0),
('Running Shorts', 'clothing', 39.99, 'photo/shorts.jpg', 'Lightweight and moisture-wicking', 0),
('Premium Running Shoes', 'shoes', 129.99, 'photo/shorts.jpg', 'Professional running', 0),
('Basketball Sneakers', 'shoes', 139.99, 'photo/shorts.jpg', 'High-top basketball', 0),
('Training Shoes', 'shoes', 109.99, 'photo/shorts.jpg', 'Versatile training', 0),
('Sports Watch', 'accessories', 199.99, 'photo/shorts.jpg', 'Smart sports watch', 0),
('Wireless Earbuds', 'accessories', 99.99, 'photo/shorts.jpg', 'Water-resistant', 0);

