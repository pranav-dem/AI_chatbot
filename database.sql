CREATE DATABASE ai_chatbot_db;

USE ai_chatbot_db;

CREATE TABLE chat_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role VARCHAR(10),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
