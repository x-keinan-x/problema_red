WITH selected_store AS (
    SELECT id, coord_lat, coord_lng
    FROM offeror_stores
    WHERE :offeror_store_id IS NOT NULL
      AND id = :offeror_store_id
)
SELECT
    c.id AS "Id centro",
    c.name AS "Nombre",
    cc.amount_of_beneficiary AS "Beneficiarios",
    CASE
        WHEN c.priority = 'VERY_HIGH' THEN 5
        WHEN c.priority = 'HIGH' THEN 4
        WHEN c.priority = 'NORMAL' THEN 3
        WHEN c.priority = 'LOW' THEN 2
        WHEN c.priority = 'VERY_LOW' THEN 1
        ELSE 3
    END AS "Prioridad",
    COALESCE(seal_data.seals, '') AS "Sellos",
    CASE WHEN cc.applies_basket THEN 1 ELSE 0 END AS "Canasta",
    0 AS "Despensa Social",
    CASE
        WHEN :offeror_store_id IS NULL THEN 0
        WHEN os.coord_lat IS NOT NULL AND os.coord_lng IS NOT NULL 
             AND c.coord_lat IS NOT NULL AND c.coord_lng IS NOT NULL
        THEN (
            6371 * acos(
                cos(radians(CAST(c.coord_lat AS NUMERIC))) *
                cos(radians(CAST(os.coord_lat AS NUMERIC))) *
                cos(radians(CAST(os.coord_lng AS NUMERIC)) - radians(CAST(c.coord_lng AS NUMERIC))) +
                sin(radians(CAST(c.coord_lat AS NUMERIC))) *
                sin(radians(CAST(os.coord_lat AS NUMERIC)))
            )
        )
        ELSE NULL
    END AS "Distancia"
FROM center_configuration cc
JOIN centers c
    ON cc.center_id = c.id
LEFT JOIN selected_store os
    ON TRUE
LEFT JOIN LATERAL (
    SELECT ARRAY_TO_STRING(ARRAY_AGG(DISTINCT s.gloss), ', ') AS seals
    FROM seal_to_center_configuration stcc
    JOIN seals s
        ON stcc.seal_id = s.id
    WHERE stcc.center_configuration_id = cc.id
) seal_data ON TRUE
WHERE c.deleted_at IS NULL
  AND (
        :center_id IS NULL
        OR c.id = :center_id
      )
ORDER BY c.name ASC;