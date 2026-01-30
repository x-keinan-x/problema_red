WITH raw_items AS (
    SELECT
        (item ->> 'warehouse_inventory_item_id')::uuid AS warehouse_inventory_item_id,
        GREATEST((item ->> 'quantity')::int, 0) AS quantity
    FROM jsonb_array_elements(CAST(:offer_items AS jsonb)) AS item
),
aggregated_items AS (
    SELECT warehouse_inventory_item_id, SUM(quantity) AS quantity
    FROM raw_items
    WHERE warehouse_inventory_item_id IS NOT NULL
    GROUP BY warehouse_inventory_item_id
),
new_offer AS (
    INSERT INTO offers (status, type, accepted_by, observations)
    VALUES ('PENDING', 'AUTOMATIC', NULL, NULLIF(:observations, ''))
    RETURNING id
),
offer_items_insert AS (
    INSERT INTO offer_items (warehouse_inventory_item_id, offer_id, quantity, is_assigned)
    SELECT ai.warehouse_inventory_item_id, (SELECT id FROM new_offer), ai.quantity, FALSE
    FROM aggregated_items ai
    RETURNING warehouse_inventory_item_id, quantity
),
simulation_offer_insert AS (
    INSERT INTO simulation_offers (simulation_id, offer_id, center_id)
    VALUES (
        CAST(:simulation_id AS uuid),
        (SELECT id FROM new_offer),
        CAST(:center_id AS uuid)
    )
    RETURNING id
)
SELECT
    (SELECT id FROM new_offer) AS offer_id,
    (SELECT COUNT(*) FROM offer_items_insert) AS items_created,
    (SELECT id FROM simulation_offer_insert) AS simulation_offer_id;
