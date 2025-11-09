# Database Schema

## Entity Relationship Diagram

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Vendors   │         │   Invoices   │         │  Customers │
├─────────────┤         ├──────────────┤         ├─────────────┤
│ vendor_id   │◄───────┤│ invoice_id   │───────►│ customer_id │
│ name        │         │ invoice_number│        │ name        │
│ contact_*   │         │ invoice_date │        │ contact_*   │
└─────────────┘         │ due_date     │        └─────────────┘
                        │ status       │
                        │ total_amount │
                        │ currency     │
                        └──────┬───────┘
                               │
                ┌──────────────┴──────────────┐
                │                            │
        ┌───────▼────────┐         ┌────────▼────────┐
        │  Line Items    │         │    Payments     │
        ├────────────────┤         ├─────────────────┤
        │ line_item_id   │         │ payment_id      │
        │ invoice_id     │         │ invoice_id      │
        │ description    │         │ payment_date    │
        │ category       │         │ amount          │
        │ quantity       │         │ payment_method  │
        │ unit_price     │         │ status          │
        │ amount         │         └─────────────────┘
        └────────────────┘
```

## Tables

### vendors
Stores vendor information.

| Column | Type | Description |
|--------|------|-------------|
| vendor_id | String (UUID) | Primary key |
| name | String | Vendor name |
| contact_email | String (nullable) | Contact email |
| contact_phone | String (nullable) | Contact phone |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

### customers
Stores customer information.

| Column | Type | Description |
|--------|------|-------------|
| customer_id | String (UUID) | Primary key |
| name | String | Customer name |
| contact_email | String (nullable) | Contact email |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

### invoices
Stores invoice records.

| Column | Type | Description |
|--------|------|-------------|
| invoice_id | String (UUID) | Primary key |
| invoice_number | String | Unique invoice number |
| vendor_id | String (UUID) | Foreign key to vendors |
| customer_id | String (UUID) | Foreign key to customers |
| invoice_date | DateTime | Invoice date |
| due_date | DateTime | Due date |
| status | Enum | Status: pending, paid, overdue, cancelled |
| total_amount | Decimal(12,2) | Total invoice amount |
| currency | String | Currency code (default: USD) |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

### line_items
Stores invoice line items.

| Column | Type | Description |
|--------|------|-------------|
| line_item_id | String (UUID) | Primary key |
| invoice_id | String (UUID) | Foreign key to invoices |
| description | String | Line item description |
| category | String | Expense category |
| quantity | Decimal(10,2) | Quantity |
| unit_price | Decimal(12,2) | Unit price |
| amount | Decimal(12,2) | Total amount |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

### payments
Stores payment records.

| Column | Type | Description |
|--------|------|-------------|
| payment_id | String (UUID) | Primary key |
| invoice_id | String (UUID) | Foreign key to invoices |
| payment_date | DateTime | Payment date |
| amount | Decimal(12,2) | Payment amount |
| payment_method | Enum | Method: credit_card, wire_transfer, check, ach, other |
| status | Enum | Status: pending, completed, failed, refunded |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

## Relationships

- **Vendor → Invoice**: One-to-Many
- **Customer → Invoice**: One-to-Many
- **Invoice → LineItem**: One-to-Many (Cascade delete)
- **Invoice → Payment**: One-to-Many (Cascade delete)

## Indexes

- `invoices.invoice_number`: Unique index
- `invoices.vendor_id`: Foreign key index
- `invoices.customer_id`: Foreign key index
- `invoices.invoice_date`: Index for date queries
- `line_items.invoice_id`: Foreign key index
- `payments.invoice_id`: Foreign key index


