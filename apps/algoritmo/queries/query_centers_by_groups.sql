SELECT DISTINCT ON (c.id) c.id, c.name
FROM centers c
INNER JOIN center_to_center_groups ctcg ON c.id = ctcg.center_id
WHERE ctcg.center_group_id = ANY(SELECT jsonb_array_elements_text(CAST(:center_group_ids AS jsonb))::uuid)
  AND c.deleted_at IS NULL
ORDER BY c.id;
