CREATE TABLE IF NOT EXISTS users (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(255) UNIQUE NOT NULL,
  password   VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS prompts (
  id         SERIAL PRIMARY KEY,
  text       TEXT NOT NULL,
  date       DATE UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS submissions (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER REFERENCES users(id),
  prompt_id  INTEGER REFERENCES prompts(id),
  image_url  TEXT,
  caption    TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS feedback (
  id            SERIAL PRIMARY KEY,
  reviewer_id   INTEGER REFERENCES users(id),
  submission_id INTEGER REFERENCES submissions(id),
  strength      TEXT,
  weakness      TEXT,
  created_at    TIMESTAMP DEFAULT NOW()
);