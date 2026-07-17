-- ============================================================================
-- Downtown Digital Den — sample data seed for the /app dashboard.
-- Run AFTER schema.sql. Safe-ish to re-run: clears app data first.
-- ============================================================================

-- Reset (dev only — remove or guard in production)
truncate table public.messages, public.conversations, public.opportunities,
  public.appointments, public.reviews, public.contacts restart identity cascade;

-- Pipeline stages
insert into public.pipeline_stages (id, name, sort) values
  ('new', 'New Lead', 1),
  ('qualified', 'Qualified', 2),
  ('proposal', 'Proposal Sent', 3),
  ('won', 'Won', 4)
on conflict (id) do update set name = excluded.name, sort = excluded.sort;

-- Contacts
insert into public.contacts (name, email, phone, company, tags, stage) values
  ('Sarah Johnson', 'sarah@brightsmiledental.com', '(701) 555-0142', 'Bright Smile Dental', array['Lead','Hot'], 'Qualified'),
  ('Mike Reynolds', 'mike@reynoldshvac.com', '(701) 555-0198', 'Reynolds HVAC', array['Client'], 'Won'),
  ('Elena Cruz', 'elena@cruzlaw.com', '(701) 555-0111', 'Cruz Law Group', array['Lead'], 'New'),
  ('David Park', 'david@parkfitness.com', '(701) 555-0173', 'Park Fitness Co.', array['Lead','Follow-up'], 'Proposal'),
  ('Tanya Boldt', 'tanya@boldtroofing.com', '(701) 555-0155', 'Boldt Roofing', array['Client'], 'Won'),
  ('Chris Nolan', 'chris@nolanautorepair.com', '(701) 555-0120', 'Nolan Auto Repair', array['Lead'], 'Qualified');

-- Opportunities (link by contact email)
insert into public.opportunities (title, contact_id, value, stage_id)
select 'Website + CRM Setup', id, 4800, 'new' from public.contacts where email = 'elena@cruzlaw.com';
insert into public.opportunities (title, contact_id, value, stage_id)
select 'Full Operating Partner Plan', id, 2400, 'qualified' from public.contacts where email = 'sarah@brightsmiledental.com';
insert into public.opportunities (title, contact_id, value, stage_id)
select 'AI Receptionist + Automation', id, 1800, 'qualified' from public.contacts where email = 'chris@nolanautorepair.com';
insert into public.opportunities (title, contact_id, value, stage_id)
select 'Branding + Marketing Retainer', id, 3200, 'proposal' from public.contacts where email = 'david@parkfitness.com';
insert into public.opportunities (title, contact_id, value, stage_id)
select 'Growth Plan (annual)', id, 12000, 'won' from public.contacts where email = 'mike@reynoldshvac.com';
insert into public.opportunities (title, contact_id, value, stage_id)
select 'Reputation + Reviews', id, 900, 'won' from public.contacts where email = 'tanya@boldtroofing.com';

-- Appointments
insert into public.appointments (title, contact_id, starts_at, duration, status)
select 'Strategy Call', id, now() + interval '1 day', 30, 'confirmed' from public.contacts where email = 'sarah@brightsmiledental.com';
insert into public.appointments (title, contact_id, starts_at, duration, status)
select 'Onboarding — Reynolds HVAC', id, now() + interval '1 day 3 hours', 60, 'confirmed' from public.contacts where email = 'mike@reynoldshvac.com';
insert into public.appointments (title, contact_id, starts_at, duration, status)
select 'Proposal Review', id, now() + interval '2 days', 45, 'pending' from public.contacts where email = 'david@parkfitness.com';

-- Conversations + messages
with cv as (
  insert into public.conversations (contact_id, channel, unread)
  select id, 'sms', true from public.contacts where email = 'sarah@brightsmiledental.com'
  returning id
)
insert into public.messages (conversation_id, direction, body)
select id, 'inbound', 'Hi! Saw your site — do you handle Google reviews too?' from cv
union all
select id, 'outbound', 'We do! It''s part of our Reputation module. Want a quick call?' from cv
union all
select id, 'inbound', 'That sounds perfect — when can we start?' from cv;

with cv as (
  insert into public.conversations (contact_id, channel, unread)
  select id, 'email', true from public.contacts where email = 'david@parkfitness.com'
  returning id
)
insert into public.messages (conversation_id, direction, body)
select id, 'inbound', 'Attached the logo files you asked for.' from cv;

-- Reviews
insert into public.reviews (author, rating, body, source, sentiment) values
  ('Mike Reynolds', 5, 'Downtown Digital Den runs our entire digital operation. One team, zero headaches.', 'Google', 'positive'),
  ('Tanya Boldt', 5, 'Our phone hasn''t stopped ringing since they set up our site and reviews.', 'Google', 'positive'),
  ('Jordan M.', 4, 'Great work overall, communication could be a touch faster.', 'Facebook', 'neutral');
