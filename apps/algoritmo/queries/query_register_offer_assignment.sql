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
inventory_update AS (
    UPDATE warehouse_inventory_items wii
    SET
        assigned_quantity = COALESCE(wii.assigned_quantity, 0) + oii.quantity,
        available_quantity = GREATEST(COALESCE(wii.available_quantity, 0) - oii.quantity, 0),
        updated_at = NOW()
    FROM offer_items_insert oii
    WHERE wii.id = oii.warehouse_inventory_item_id
    RETURNING wii.id
),
center_inventory_items_update AS (
    UPDATE center_inventory_items cii
    SET
        stock = cii.stock + oii.quantity,
        days_covered = CAST(:days_covered AS integer),
        center_supply_request_id = COALESCE(cii.center_supply_request_id, CAST(:center_supply_request_id AS uuid)),
        updated_at = NOW()
    FROM offer_items_insert oii
    JOIN warehouse_inventory_items wii ON wii.id = oii.warehouse_inventory_item_id
    WHERE cii.center_id = CAST(:center_id AS uuid)
      AND cii.warehouse_inventory_item_id = oii.warehouse_inventory_item_id
    RETURNING cii.id
),
center_inventory_items_insert AS (
    INSERT INTO center_inventory_items (center_id, center_supply_request_id, warehouse_inventory_item_id, due_date, delivery_date, stock, days_covered, is_assigned)
    SELECT 
        CAST(:center_id AS uuid),
        CAST(:center_supply_request_id AS uuid),
        oii.warehouse_inventory_item_id,
        wii.due_date,
        CURRENT_TIMESTAMP,
        oii.quantity,
        CAST(:days_covered AS integer),
        FALSE
    FROM offer_items_insert oii
    JOIN warehouse_inventory_items wii ON wii.id = oii.warehouse_inventory_item_id
    WHERE NOT EXISTS (
        SELECT 1 
        FROM center_inventory_items cii
        WHERE cii.center_id = CAST(:center_id AS uuid)
          AND cii.warehouse_inventory_item_id = oii.warehouse_inventory_item_id
    )
    RETURNING id
),
center_offer_insert AS (
    INSERT INTO center_offers (center_supply_request_id, offer_id, channel)
    SELECT
        CAST(:center_supply_request_id AS uuid),
        (SELECT id FROM new_offer),
        CAST(:channel AS distribution_channel)
    WHERE :center_supply_request_id IS NOT NULL
    RETURNING id
)
SELECT
    (SELECT id FROM new_offer) AS offer_id,
    (SELECT COUNT(*) FROM offer_items_insert) AS items_created,
    (SELECT COUNT(*) FROM center_inventory_items_insert) AS center_items_inserted,
    (SELECT COUNT(*) FROM center_inventory_items_update) AS center_items_updated;

