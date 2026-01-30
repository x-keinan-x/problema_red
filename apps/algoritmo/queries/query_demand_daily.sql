WITH meal_type_demand AS (
    SELECT
        od.day_of_week,
        fcmtt.food_category_enum::TEXT AS categoria,
        odmtd.meal_type::TEXT AS tipo_comida,
        fcmtt.assignment_order AS assignment_order,
        odmtd.quantity AS cantidad
    FROM operation_day_meal_type_details odmtd
    JOIN operation_days od
        ON odmtd.operation_day_id = od.id
    JOIN center_configuration cc
        ON od.center_configuration_id = cc.id
    JOIN food_category_meal_type_tuples fcmtt
        ON odmtd.meal_type = fcmtt.meal_type
    WHERE od.is_active = TRUE
      AND cc.center_id = :center_id
),
non_food_demand AS (
    SELECT
        od.day_of_week,
        f.name AS categoria,
        NULL::TEXT AS tipo_comida,
        NULL::SMALLINT AS assignment_order,
        odnfd.quantity AS cantidad
    FROM operation_day_non_food_details odnfd
    JOIN operation_days od
        ON odnfd.operation_day_id = od.id
    JOIN center_configuration cc
        ON od.center_configuration_id = cc.id
    JOIN families f
        ON odnfd.family_id = f.id
    WHERE od.is_active = TRUE
      AND cc.center_id = :center_id
),
combined_demand AS (
    SELECT * FROM meal_type_demand
    UNION ALL
    SELECT * FROM non_food_demand
)
SELECT
    categoria,
    tipo_comida,
    MAX(assignment_order) AS "Assignment Order",
    COALESCE(SUM(CASE WHEN day_of_week = 'MONDAY' THEN cantidad ELSE 0 END), 0) AS "Lunes",
    COALESCE(SUM(CASE WHEN day_of_week = 'TUESDAY' THEN cantidad ELSE 0 END), 0) AS "Martes",
    COALESCE(SUM(CASE WHEN day_of_week = 'WEDNESDAY' THEN cantidad ELSE 0 END), 0) AS "Miercoles",
    COALESCE(SUM(CASE WHEN day_of_week = 'THURSDAY' THEN cantidad ELSE 0 END), 0) AS "Jueves",
    COALESCE(SUM(CASE WHEN day_of_week = 'FRIDAY' THEN cantidad ELSE 0 END), 0) AS "Viernes",
    COALESCE(SUM(CASE WHEN day_of_week = 'SATURDAY' THEN cantidad ELSE 0 END), 0) AS "Sabado",
    COALESCE(SUM(CASE WHEN day_of_week = 'SUNDAY' THEN cantidad ELSE 0 END), 0) AS "Domingo",
    'Centro' AS "Origen",
    NULL::TEXT AS "Equivalente"
FROM combined_demand
GROUP BY categoria, tipo_comida
ORDER BY COALESCE(MAX(assignment_order), 9999), tipo_comida, categoria;