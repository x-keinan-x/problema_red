SELECT
    dbi.id AS "donation_box_item_id",
    db.donation_correlative_id AS "Correlativo",

    i_sku.code AS "SKU",
    isd.gloss AS "Glosa SKU",

    TO_CHAR(dbi.created_at, 'DD/MM/YYYY') AS "Fecha de Ingreso",
    TO_CHAR(dbi.expiration_date, 'DD/MM/YYYY') AS "Fecha de vencimiento",

    dbi.quantity AS "Unidades",

    COALESCE(fcmtt.food_category_enum::text, f.name) AS "Categoria",
    fcmtt.meal_type AS "Tipo Comida",

    CASE
        WHEN isd.measurement_unit IN ('UNIT') THEN 1
        WHEN f.is_food = false
             AND p.consumption_amount IS NOT NULL
             AND p.days_interval IS NOT NULL
             AND p.beneficiaries_count IS NOT NULL
             AND p.beneficiaries_count > 0
            THEN (p.consumption_amount::NUMERIC * p.days_interval::NUMERIC)
                 / p.beneficiaries_count::NUMERIC
        WHEN f.is_food = true
            THEN (isd.volume_weight / 1000.0) * p.rations_per_thousand
        ELSE 1
    END AS "Porciones",

    CASE
        WHEN p.priority = 'VERY_HIGH' THEN 5
        WHEN p.priority = 'HIGH' THEN 4
        WHEN p.priority = 'NORMAL' THEN 3
        WHEN p.priority = 'LOW' THEN 2
        WHEN p.priority = 'VERY_LOW' THEN 1
        ELSE 3
    END AS "Prioridad",

    COALESCE(seal_data.seals, '') AS "Sellos",

    1 AS "Divisible",
    CAST(isd.measurement_unit IN ('UNIT') AS INT) AS "Es unidad",
    CAST(CASE WHEN f.is_food = false THEN 1 ELSE 0 END AS INT) AS "No es consumible",

    fcmtt.assignment_order AS "Assignment Order",
    1 AS "Embalaje",
    isd.retirement_norm_days AS "Norma"

FROM donation_boxes db
JOIN donation_box_items dbi
    ON dbi.donation_box_id = db.id

JOIN internal_skus i_sku
    ON dbi.internal_sku_id = i_sku.id

JOIN internal_sku_details isd
    ON isd.internal_sku_id = i_sku.id

JOIN products p
    ON i_sku.product_id = p.id

LEFT JOIN families f
    ON p.family_id = f.id

LEFT JOIN food_categories_meal_type_tuples_to_products fcmtp
    ON p.id = fcmtp.product_id

LEFT JOIN food_category_meal_type_tuples fcmtt
    ON fcmtp.food_category_meal_type_id = fcmtt.id

LEFT JOIN LATERAL (
    SELECT ARRAY_TO_STRING(ARRAY_AGG(DISTINCT s.gloss), ', ') AS seals
    FROM seal_to_internal_sku_details stisd
    JOIN seals s
        ON stisd.seal_id = s.id
    WHERE stisd.internal_sku_detail_id = isd.id
) seal_data ON TRUE

WHERE db.status = 'PROCESSED'
  AND dbi.quantity > 0
  AND dbi.expiration_date >= CURRENT_DATE

ORDER BY dbi.expiration_date ASC;
