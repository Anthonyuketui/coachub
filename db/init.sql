CREATE TABLE clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  goal TEXT
);

INSERT INTO clients (name, email, goal) VALUES
('Tony Uketui', 'tony@example.com', 'Lose 10kg in 12 weeks'),
('Ada Obi', 'ada@example.com', 'Build muscle mass'),
('John Doe', 'john@example.com', 'Get fit for wedding');


CREATE TABLE photos (
  id SERIAL PRIMARY KEY,
  client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
  photo_url TEXT NOT NULL,
  label VARCHAR(50),  -- e.g., "before", "after"
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
