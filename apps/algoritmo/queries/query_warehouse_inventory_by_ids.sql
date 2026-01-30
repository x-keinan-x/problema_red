SELECT
    wii.id AS "warehouse_inventory_item_id",
    edg.guide_number AS "Guia",
    i_sku.code AS "SKU",
    TO_CHAR(edg.guide_date, 'DD/MM/YYYY') AS "Fecha de Ingreso",
    isd.gloss AS "Glosa SKU",
    wii.available_quantity AS "Unidades",
    TO_CHAR(wii.due_date, 'DD/MM/YYYY') AS "Fecha de vencimiento",
    COALESCE(fcmtt.food_category_enum::text, f.name) AS "Categoria",
    fcmtt.meal_type AS "Tipo Comida",
    CASE
        WHEN isd.measurement_unit IN ('UNIT') THEN 1
        WHEN f.is_food = false AND p.consumption_amount IS NOT NULL AND p.days_interval IS NOT NULL AND p.beneficiaries_count IS NOT NULL AND p.beneficiaries_count > 0
            THEN (p.consumption_amount::NUMERIC * p.days_interval::NUMERIC) / p.beneficiaries_count::NUMERIC
        WHEN f.is_food = true THEN (isd.volume_weight / 1000.0) * p.rations_per_thousand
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
    isp.divisible AS "Divisible",
    CAST(isd.measurement_unit IN ('UNIT') AS INT) AS "Es unidad",
    CAST(CASE WHEN f.is_food = false THEN 1 ELSE 0 END AS INT) AS "No es consumible",
    fcmtt.assignment_order AS "Assignment Order",
    isp.quantity AS "Embalaje",
    isd.retirement_norm_days AS "Norma"
FROM warehouse_inventory_items wii
JOIN entry_dispatch_guide_items edgi
    ON wii.entry_dispatch_guide_item_id = edgi.id
JOIN entry_dispatch_guides edg
    ON edgi.entry_dispatch_guide_id = edg.id
JOIN internal_skus i_sku
    ON wii.sku_id = i_sku.id
JOIN internal_sku_details isd
    ON i_sku.id = isd.internal_sku_id
JOIN packagings isp
    ON edgi.packaging_id = isp.id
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
WHERE wii.id = ANY(SELECT jsonb_array_elements_text(CAST(:warehouse_inventory_item_ids AS jsonb))::uuid)
  AND wii.due_date >= CURRENT_DATE
  AND wii.available_quantity > 0
ORDER BY wii.due_date ASC;
