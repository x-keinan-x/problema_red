BEGIN;

CREATE INDEX IF NOT EXISTS idx_wii_due_date_available
    ON warehouse_inventory_items (due_date, available_quantity)
    WHERE available_quantity > 0;

CREATE INDEX IF NOT EXISTS idx_wii_entry_dispatch_item
    ON warehouse_inventory_items (entry_dispatch_guide_item_id);

CREATE INDEX IF NOT EXISTS idx_edgi_entry_dispatch_guide
    ON entry_dispatch_guide_items (entry_dispatch_guide_id);

CREATE INDEX IF NOT EXISTS idx_wii_sku
    ON warehouse_inventory_items (sku_id);

CREATE INDEX IF NOT EXISTS idx_isd_internal_sku
    ON internal_sku_details (internal_sku_id);

CREATE INDEX IF NOT EXISTS idx_products_family
    ON products (family_id);

CREATE INDEX IF NOT EXISTS idx_fcmtp_product
    ON food_categories_meal_type_tuples_to_products (product_id);

CREATE INDEX IF NOT EXISTS idx_db_status_id
    ON donation_boxes (status, id);

CREATE INDEX IF NOT EXISTS idx_dbi_box_expiration_quantity
    ON donation_box_items (donation_box_id, expiration_date)
    WHERE quantity > 0;


COMMIT;