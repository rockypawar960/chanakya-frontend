
-- Users table (mirrors JPA User entity, no auth.users dependency)
CREATE TABLE public.users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'USER',
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

-- Interest buckets for scoring
CREATE TABLE public.interest_buckets (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

-- Assessment questions
CREATE TABLE public.assessment_questions (
  id BIGSERIAL PRIMARY KEY,
  question_text TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  bucket_id BIGINT REFERENCES public.interest_buckets(id),
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  display_order INT NOT NULL DEFAULT 0
);

-- Careers
CREATE TABLE public.careers (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

-- Career-bucket weight mapping (for rule-based matching)
CREATE TABLE public.career_bucket_weights (
  id BIGSERIAL PRIMARY KEY,
  career_id BIGINT NOT NULL REFERENCES public.careers(id),
  bucket_id BIGINT NOT NULL REFERENCES public.interest_buckets(id),
  weight DECIMAL(5,2) NOT NULL DEFAULT 1.0,
  UNIQUE(career_id, bucket_id)
);

-- Career roadmap steps
CREATE TABLE public.career_roadmaps (
  id BIGSERIAL PRIMARY KEY,
  career_id BIGINT NOT NULL REFERENCES public.careers(id),
  level VARCHAR(20) NOT NULL,
  step_order INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  duration VARCHAR(50)
);

-- Career resources
CREATE TABLE public.career_resources (
  id BIGSERIAL PRIMARY KEY,
  career_id BIGINT NOT NULL REFERENCES public.careers(id),
  title VARCHAR(255) NOT NULL,
  url TEXT,
  type VARCHAR(50),
  level VARCHAR(20)
);

-- User assessment responses
CREATE TABLE public.assessment_responses (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES public.users(id),
  question_id BIGINT NOT NULL REFERENCES public.assessment_questions(id),
  answer VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

-- User recommendations (computed results)
CREATE TABLE public.recommendations (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES public.users(id),
  career_id BIGINT NOT NULL REFERENCES public.careers(id),
  match_score DECIMAL(5,2) NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  explanation TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

-- Seed interest buckets
INSERT INTO public.interest_buckets (name, description) VALUES
  ('LOGICAL', 'Logical and analytical thinking'),
  ('INTERPERSONAL', 'Working with people and collaboration'),
  ('CREATIVE', 'Creative expression and innovation'),
  ('ADAPTABILITY', 'Comfort with uncertainty'),
  ('ANALYTICAL', 'Data analysis and pattern recognition'),
  ('LEADERSHIP', 'Leading teams and initiatives'),
  ('HELPING', 'Helping and supporting others'),
  ('TECHNOLOGY', 'Interest in technology'),
  ('FINANCIAL', 'Financial stability priority'),
  ('BALANCE', 'Work-life balance priority');
