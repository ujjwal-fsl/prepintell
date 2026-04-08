-- RECOMMENDED: Clean Reinsert
-- This safely remaps the chapters to their corresponding dynamic subject_id

delete from chapters;

insert into chapters (id, subject_id, name, order_index)
select gen_random_uuid(), s.id, c.name, c.order_index
from subjects s
join (
  values
    ('Physics', 'Units and Measurements', 1),
    ('Physics', 'Kinematics', 2),
    ('Physics', 'Laws of Motion', 3),

    ('Chemistry', 'Some Basic Concepts of Chemistry', 1),
    ('Chemistry', 'Atomic Structure', 2),
    ('Chemistry', 'Chemical Bonding', 3),

    ('Botany', 'The Living World', 1),
    ('Botany', 'Biological Classification', 2),
    ('Botany', 'Plant Kingdom', 3),

    ('Zoology', 'Animal Kingdom', 1),
    ('Zoology', 'Structural Organisation in Animals', 2),
    ('Zoology', 'Human Physiology', 3)

) as c(subject_name, name, order_index)
on s.name = c.subject_name;

-- VERIFICATION
select ch.name, s.name as subject
from chapters ch
join subjects s on ch.subject_id = s.id;
