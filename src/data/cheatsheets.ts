import type { CheatSheetSection } from '../types/cheatsheet'

export const cheatsheets: CheatSheetSection[] = [
  // SQL Sections
  {
    id: 'sql-window-functions',
    topic: 'sql',
    title: 'Window Functions',
    content: `Window functions perform calculations across a set of rows related to the current row, without collapsing the result into a single row like GROUP BY does.

**Syntax:** \`function() OVER (PARTITION BY col ORDER BY col ROWS/RANGE frame)\`

**Key functions:**
- \`ROW_NUMBER()\` — unique sequential number (1,2,3,4)
- \`RANK()\` — skips after ties (1,1,3,4)
- \`DENSE_RANK()\` — never skips (1,1,2,3)
- \`LAG(col, n)\` — value from n rows before
- \`LEAD(col, n)\` — value from n rows ahead
- \`SUM() OVER (ORDER BY)\` — running total
- \`AVG() OVER (PARTITION BY)\` — group average without collapsing
- \`FIRST_VALUE() / LAST_VALUE()\` — first/last in window`,
    code: `-- Running total that resets each month
SELECT
  sale_date,
  amount,
  SUM(amount) OVER (
    PARTITION BY DATE_TRUNC('month', sale_date)
    ORDER BY sale_date
  ) as running_total,
  ROW_NUMBER() OVER (
    PARTITION BY customer_id
    ORDER BY created_at DESC
  ) as recency_rank
FROM sales;`,
    language: 'sql',
  },
  {
    id: 'sql-ctes',
    topic: 'sql',
    title: 'CTEs and Subqueries',
    content: `**CTE (Common Table Expression)** — named temporary result set defined with WITH clause.

**When to use CTEs:**
- Multi-step transformations (cleaner than nested subqueries)
- When the same subquery is referenced multiple times
- Recursive queries (org charts, hierarchies)

**When to use subqueries:**
- Simple one-time inline filters
- EXISTS / NOT EXISTS patterns

**Performance:** Most optimizers treat CTEs and subqueries identically. Some databases (PostgreSQL pre-12) materialise CTEs as an optimisation fence.`,
    code: `WITH monthly_revenue AS (
  SELECT
    DATE_TRUNC('month', order_date) as month,
    SUM(amount) as revenue
  FROM orders
  GROUP BY 1
),
growth AS (
  SELECT
    month,
    revenue,
    LAG(revenue) OVER (ORDER BY month) as prev_revenue
  FROM monthly_revenue
)
SELECT
  month,
  revenue,
  ROUND((revenue - prev_revenue) / prev_revenue * 100, 2) as growth_pct
FROM growth;`,
    language: 'sql',
  },
  {
    id: 'sql-joins',
    topic: 'sql',
    title: 'Join Types',
    content: `**INNER JOIN** — only rows matching in both tables
**LEFT JOIN** — all rows from left, matching from right (NULL if no match)
**RIGHT JOIN** — all rows from right, matching from left
**FULL OUTER JOIN** — all rows from both (NULL where no match)
**CROSS JOIN** — cartesian product (every row × every row)
**SELF JOIN** — table joined to itself (use aliases)

**Anti-join patterns (find non-matching rows):**
- \`LEFT JOIN ... WHERE right.id IS NULL\`
- \`NOT EXISTS (SELECT 1 FROM ...)\`
- \`NOT IN (...)\` — careful: fails with NULLs in subquery`,
    code: `-- Anti-join: customers with no orders
SELECT c.customer_id, c.email
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;

-- Self-join: employee + manager
SELECT
  e.name as employee,
  m.name as manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id;`,
    language: 'sql',
  },
  {
    id: 'sql-null-handling',
    topic: 'sql',
    title: 'NULL Handling',
    content: `NULLs in SQL represent unknown/missing values. They require special handling.

**Key rules:**
- \`NULL = NULL\` is NULL (not TRUE) — use \`IS NULL\` / \`IS NOT NULL\`
- Any arithmetic with NULL returns NULL
- NULL is ignored in aggregate functions (SUM, AVG, COUNT)
- COUNT(*) counts all rows; COUNT(col) ignores NULLs

**Functions:**
- \`COALESCE(a, b, c)\` — first non-NULL value
- \`NULLIF(a, b)\` — NULL when a = b, otherwise a
- \`IS DISTINCT FROM\` — NULL-safe equality check`,
    code: `-- Handle NULLs comprehensively
SELECT
  customer_id,
  -- Fallback chain
  COALESCE(preferred_name, first_name, 'Unknown') as display_name,
  -- Convert empty string to NULL first
  COALESCE(NULLIF(phone, ''), 'No phone') as phone,
  -- NULL-safe comparison
  CASE WHEN status IS NOT DISTINCT FROM 'active' THEN 1 ELSE 0 END as is_active
FROM customers;`,
    language: 'sql',
  },
  {
    id: 'sql-date-functions',
    topic: 'sql',
    title: 'Date Functions',
    content: `**Common date operations (varies by warehouse):**

| Operation | PostgreSQL | Snowflake | BigQuery |
|-----------|-----------|-----------|---------|
| Truncate to month | DATE_TRUNC('month', d) | DATE_TRUNC('month', d) | DATE_TRUNC(d, MONTH) |
| Add days | d + INTERVAL '7 days' | DATEADD(day, 7, d) | DATE_ADD(d, INTERVAL 7 DAY) |
| Date diff | DATEDIFF('day', d1, d2) | DATEDIFF(day, d1, d2) | DATE_DIFF(d1, d2, DAY) |
| Current date | CURRENT_DATE | CURRENT_DATE | CURRENT_DATE |
| Extract month | EXTRACT(MONTH FROM d) | MONTH(d) | EXTRACT(MONTH FROM d) |`,
    code: `-- Date spine generation (PostgreSQL)
WITH date_spine AS (
  SELECT generate_series(
    '2024-01-01'::date,
    '2024-12-31'::date,
    '1 day'::interval
  )::date as date
)
SELECT
  d.date,
  EXTRACT(DOW FROM d.date) as day_of_week,
  COALESCE(s.revenue, 0) as revenue
FROM date_spine d
LEFT JOIN daily_sales s ON d.date = s.sale_date;`,
    language: 'sql',
  },
  {
    id: 'sql-performance',
    topic: 'sql',
    title: 'Query Performance Tips',
    content: `**Snowflake-specific optimizations:**
1. **Filter on cluster keys** — enables micro-partition pruning (biggest impact)
2. **Avoid SELECT *** — read only needed columns
3. **Use result cache** — identical queries reuse cached results
4. **Warehouse sizing** — scale up for parallel queries, not slow queries
5. **Avoid cartesian products** — always verify JOIN conditions

**General SQL performance:**
- Filter early (push predicates into CTEs/subqueries)
- Avoid functions on indexed columns in WHERE clauses
- Use EXISTS instead of IN for large subqueries
- Limit ORDER BY to final output, not intermediate CTEs`,
    code: `-- Good: filters on cluster key early
SELECT customer_id, SUM(amount)
FROM orders
WHERE order_date >= '2024-01-01'  -- cluster key filter
  AND status = 'completed'
GROUP BY customer_id;

-- Bad: full scan then filter
SELECT customer_id, SUM(amount)
FROM orders
WHERE YEAR(order_date) = 2024  -- function prevents pruning
GROUP BY customer_id;`,
    language: 'sql',
  },

  // dbt Sections
  {
    id: 'dbt-materialisations',
    topic: 'dbt',
    title: 'Materialisation Strategies',
    content: `**view** — SQL stored, query runs every time. Best for: lightweight transformations, always-fresh data, low query frequency.

**table** — pre-computed and stored. Best for: expensive joins, high analyst query frequency, stable data.

**incremental** — append/merge new records only. Best for: large event tables, immutable data, reducing compute cost.

**ephemeral** — compiled inline, no storage. Best for: reusable snippets, intermediate logic, no direct querying needed.

**materialized view** — DB-native (Snowflake/BigQuery). Best for: near-real-time freshness with pre-computation.`,
    code: `-- Incremental model template
{{ config(
    materialized='incremental',
    unique_key='event_id',
    on_schema_change='sync_all_columns'
) }}

SELECT event_id, user_id, event_type, created_at
FROM {{ source('raw', 'events') }}

{% if is_incremental() %}
  WHERE created_at > (SELECT MAX(created_at) FROM {{ this }})
{% endif %}`,
    language: 'sql',
  },
  {
    id: 'dbt-schema-yml',
    topic: 'dbt',
    title: 'schema.yml Template',
    content: `The schema.yml file documents models and defines data quality tests. Run tests with \`dbt test\`.

**Built-in generic tests:**
- \`unique\` — no duplicate values
- \`not_null\` — no NULL values
- \`accepted_values\` — only specified values allowed
- \`relationships\` — foreign key referential integrity

**Custom tests:** Place SQL files in \`tests/\` directory. They should return zero rows when passing.`,
    code: `version: 2

models:
  - name: fct_orders
    description: "One row per order line item"
    columns:
      - name: order_id
        tests:
          - unique
          - not_null
      - name: customer_id
        tests:
          - not_null
          - relationships:
              to: ref('dim_customers')
              field: customer_id
      - name: status
        tests:
          - accepted_values:
              values: ['pending', 'shipped', 'delivered', 'cancelled']
      - name: amount
        tests:
          - not_null`,
    language: 'yaml',
  },
  {
    id: 'dbt-jinja-macros',
    topic: 'dbt',
    title: 'Jinja & Macros',
    content: `dbt uses Jinja2 templating to make SQL dynamic and reusable.

**Key Jinja patterns:**
- \`{{ ref('model_name') }}\` — reference another model
- \`{{ source('schema', 'table') }}\` — reference raw source
- \`{% if is_incremental() %}\` — conditional logic
- \`{{ this }}\` — current model's table reference
- \`{{ config(...) }}\` — model configuration
- \`{{ dbt_utils.surrogate_key(['col1', 'col2']) }}\` — generate hash key`,
    code: `-- Macro: generate surrogate key
{% macro generate_surrogate_key(columns) %}
  MD5(CONCAT_WS('|',
    {% for col in columns %}
      COALESCE(CAST({{ col }} AS VARCHAR), ''),
      {% if not loop.last %}, {% endif %}
    {% endfor %}
  ))
{% endmacro %}

-- Usage in model:
SELECT
  {{ generate_surrogate_key(['customer_id', 'order_date']) }} as surrogate_key,
  customer_id,
  order_date
FROM orders`,
    language: 'sql',
  },
  {
    id: 'dbt-utils',
    topic: 'dbt',
    title: 'dbt-utils Essential Macros',
    content: `Install: add \`dbt-labs/dbt_utils\` to packages.yml, run \`dbt deps\`.

**Most useful macros:**
- \`surrogate_key([cols])\` — MD5 hash from multiple columns
- \`date_spine(datepart, start, end)\` — continuous date series
- \`safe_divide(num, denom)\` — returns NULL instead of divide-by-zero error
- \`pivot(col, values, agg)\` — pivot long to wide
- \`union_relations([refs])\` — UNION ALL multiple models
- \`get_column_values(ref, col)\` — list of unique values for dynamic SQL`,
    code: `-- surrogate_key
SELECT
  {{ dbt_utils.surrogate_key(['customer_id', 'order_date']) }} as order_key,
  customer_id

-- date_spine
{{ dbt_utils.date_spine(
    datepart="day",
    start_date="'2024-01-01'",
    end_date="'2024-12-31'"
) }}

-- safe_divide
SELECT
  {{ dbt_utils.safe_divide('revenue', 'sessions') }} as revenue_per_session`,
    language: 'sql',
  },
  {
    id: 'dbt-snapshots',
    topic: 'dbt',
    title: 'Snapshots (SCD Type 2)',
    content: `dbt Snapshots automatically implement SCD Type 2 — tracking historical changes with \`dbt_valid_from\` and \`dbt_valid_to\` columns.

**Strategies:**
- \`timestamp\` — detects changes via an \`updated_at\` column
- \`check\` — compares specified column values

**Auto-added columns:**
- \`dbt_scd_id\` — unique key per snapshot row
- \`dbt_updated_at\` — when dbt last saw the record
- \`dbt_valid_from\` — when record became active
- \`dbt_valid_to\` — when record was superseded (NULL = current)`,
    code: `{% snapshot customer_snapshot %}

  {{ config(
    target_schema='snapshots',
    unique_key='customer_id',
    strategy='timestamp',
    updated_at='updated_at'
  ) }}

  SELECT customer_id, name, segment, tier, updated_at
  FROM {{ source('raw', 'customers') }}

{% endsnapshot %}

-- Query current records
SELECT * FROM {{ ref('customer_snapshot') }}
WHERE dbt_valid_to IS NULL;`,
    language: 'sql',
  },

  // Modeling Sections
  {
    id: 'modeling-star-schema',
    topic: 'modeling',
    title: 'Star Schema',
    content: `**Star schema** = one fact table + multiple dimension tables (denormalised).

**Fact tables:** contain measurements (revenue, quantity, count) and foreign keys to dimensions. Rows represent events or measurements.

**Dimension tables:** contain descriptive attributes (who, what, where, when). Denormalised for query simplicity.

**Grain:** the most granular level represented by one row. Must be explicitly defined.

**Naming conventions:**
- Fact tables: \`fct_orders\`, \`fct_sessions\`, \`fct_returns\`
- Dimension tables: \`dim_customer\`, \`dim_product\`, \`dim_date\``,
    code: `-- Star schema query example
SELECT
  d.year,
  d.quarter,
  c.segment,
  p.category,
  SUM(f.amount) as revenue,
  COUNT(DISTINCT f.order_id) as orders,
  AVG(f.amount) as avg_order_value
FROM fct_orders f
JOIN dim_date d ON f.date_key = d.date_key
JOIN dim_customer c ON f.customer_key = c.customer_key
JOIN dim_product p ON f.product_key = p.product_key
GROUP BY 1, 2, 3, 4
ORDER BY 1, 2, revenue DESC;`,
    language: 'sql',
  },
  {
    id: 'modeling-scd-types',
    topic: 'modeling',
    title: 'SCD Types Comparison',
    content: `| Type | Method | History | Storage | Use Case |
|------|--------|---------|---------|----------|
| Type 1 | Overwrite | None | Minimal | Correcting errors, non-historical attrs |
| Type 2 | New row | Full | Medium | Customer segment, address, status |
| Type 3 | New column | 1 previous value | Minimal | Rarely used, budget scenarios |
| Type 4 | History table | Full (separate) | High | Audit trails |
| Type 6 | Hybrid 1+2+3 | Full | High | Complex BI requirements |

**Type 2 implementation pattern:**
- Add \`valid_from\`, \`valid_to\`, \`is_current\` columns
- When change detected: set \`valid_to\` on old row, insert new row
- Query current: \`WHERE is_current = TRUE\`
- Query historical: \`WHERE valid_from <= date AND (valid_to > date OR valid_to IS NULL)\``,
    code: `-- SCD Type 2 point-in-time query
SELECT
  f.order_id,
  f.amount,
  c.segment as segment_at_purchase
FROM fct_orders f
JOIN dim_customer_history c
  ON f.customer_id = c.customer_id
  AND f.order_date >= c.valid_from
  AND (f.order_date < c.valid_to OR c.valid_to IS NULL);`,
    language: 'sql',
  },
  {
    id: 'modeling-fact-types',
    topic: 'modeling',
    title: 'Fact Table Types',
    content: `**Transaction fact table:** One immutable row per event. Never updated.
- Example: fct_orders (one row per order), fct_clicks (one row per click)
- Best for: sales, events, logs

**Periodic snapshot fact table:** One row per entity per time period. Replaced/inserted regularly.
- Example: fct_account_balances (one row per account per day)
- Best for: inventory, account balances, headcount

**Accumulating snapshot fact table:** One row per entity lifecycle. Updated as milestones occur.
- Example: fct_order_fulfillment (one row per order, updated through pick→pack→ship→deliver)
- Best for: pipelines, funnels, workflows, subscriptions`,
    code: `-- Accumulating snapshot: order fulfillment pipeline
SELECT
  order_id,
  placed_at,
  picked_at,
  packed_at,
  shipped_at,
  delivered_at,
  -- Derived metrics
  DATEDIFF('hour', placed_at, shipped_at) as hours_to_ship,
  DATEDIFF('hour', shipped_at, delivered_at) as delivery_hours,
  CASE WHEN delivered_at IS NOT NULL THEN 'complete' ELSE 'in_progress' END as status
FROM fct_order_fulfillment;`,
    language: 'sql',
  },
  {
    id: 'modeling-kimball-inmon',
    topic: 'modeling',
    title: 'Kimball vs Inmon vs Data Vault',
    content: `**Kimball (Bottom-Up):**
- Start with business process, build star schema
- Fast time-to-value, query-optimised
- Used by most dbt projects
- Risk: data silos if integrated poorly

**Inmon (Top-Down):**
- Build enterprise-wide normalised EDW first
- Data marts derived from EDW
- Consistent, integrated view of enterprise
- Longer initial implementation

**Data Vault:**
- Hubs (business keys) + Links (relationships) + Satellites (attributes)
- Highly auditable, parallel-loadable, flexible schema
- Great for compliance-heavy environments
- Complex to query without mart layer on top`,
  },
  {
    id: 'modeling-naming',
    topic: 'modeling',
    title: 'Naming Conventions',
    content: `**Standard layer naming:**

| Layer | Prefix | Example |
|-------|--------|---------|
| Staging | stg_ | stg_orders, stg_customers |
| Intermediate | int_ | int_orders_enriched |
| Fact tables | fct_ | fct_orders, fct_sessions |
| Dimension tables | dim_ | dim_customer, dim_date |
| Snapshot tables | scd_ / snap_ | scd_customers |
| Bridge tables | brd_ / bridge_ | brd_customer_tiers |

**Column naming:**
- Primary keys: \`[table_name]_key\` (surrogate) or \`[table_name]_id\` (natural)
- Foreign keys: same name as PK in referenced table
- Dates: suffix \`_at\` for timestamps, \`_date\` for dates
- Booleans: prefix \`is_\`, \`has_\`, \`did_\``,
  },

  // Python Sections
  {
    id: 'python-groupby',
    topic: 'python',
    title: 'pandas groupby & Aggregation',
    content: `**groupby + agg** is the pandas equivalent of SQL GROUP BY + aggregate functions.

**Named aggregation (recommended):**
\`df.groupby(keys).agg(new_name=(source_col, func))\`

**Common aggregation functions:**
- \`'sum'\`, \`'mean'\`, \`'median'\`, \`'std'\`
- \`'min'\`, \`'max'\`, \`'count'\`, \`'nunique'\`
- \`'first'\`, \`'last'\`
- Custom: \`lambda x: x.quantile(0.9)\`

**transform vs agg:** \`agg\` collapses to one row per group; \`transform\` returns group-level stats at original row level (for adding group context without merging).`,
    code: `import pandas as pd

# Named aggregation
result = df.groupby(['date', 'category']).agg(
    total_revenue=('revenue', 'sum'),
    order_count=('order_id', 'count'),
    avg_order=('revenue', 'mean'),
    p90_revenue=('revenue', lambda x: x.quantile(0.9))
).reset_index()

# transform: add group stats without losing rows
df['category_total'] = df.groupby('category')['revenue'].transform('sum')
df['pct_of_category'] = df['revenue'] / df['category_total']`,
    language: 'python',
  },
  {
    id: 'python-merge',
    topic: 'python',
    title: 'pandas merge (Joins)',
    content: `**pd.merge** is the pandas equivalent of SQL JOINs.

| SQL | pandas how= |
|-----|------------|
| INNER JOIN | 'inner' |
| LEFT JOIN | 'left' |
| RIGHT JOIN | 'right' |
| FULL OUTER JOIN | 'outer' |

**Key parameters:**
- \`on='col'\` — same column name in both
- \`left_on='col', right_on='col'\` — different names
- \`suffixes=('_left', '_right')\` — for duplicate column names
- \`validate='one_to_many'\` — assert join cardinality`,
    code: `import pandas as pd

# Standard left join (most common for analytics)
result = pd.merge(
    orders,
    customers,
    on='customer_id',
    how='left',
    suffixes=('_order', '_customer')
)

# Anti-join: orders with no customer
merged = pd.merge(orders, customers, on='customer_id', how='left', indicator=True)
no_customer = merged[merged['_merge'] == 'left_only']

# Validate cardinality
pd.merge(orders, customers, on='customer_id', how='left', validate='many_to_one')`,
    language: 'python',
  },
  {
    id: 'python-window',
    topic: 'python',
    title: 'Window Functions with transform',
    content: `pandas \`transform\` is the equivalent of SQL window functions — calculates group-level values while preserving row-level DataFrame shape.

**Common patterns:**
- Running total: \`.transform(lambda x: x.cumsum())\`
- Rank within group: \`.rank(ascending=False, method='dense')\`
- Group percent: \`df[col] / df.groupby(key)[col].transform('sum')\`
- Z-score within group: \`(df[col] - mean) / std\``,
    code: `import pandas as pd

df = df.sort_values(['customer_id', 'order_date'])

# Running total per customer
df['running_total'] = df.groupby('customer_id')['revenue'].transform('cumsum')

# Rank within customer (1 = highest revenue)
df['revenue_rank'] = df.groupby('customer_id')['revenue'].rank(
    ascending=False, method='dense'
).astype(int)

# Percent of customer total
df['pct_of_customer'] = df['revenue'] / df.groupby('customer_id')['revenue'].transform('sum')

# Z-score within category
df['revenue_zscore'] = df.groupby('category')['revenue'].transform(
    lambda x: (x - x.mean()) / x.std()
)`,
    language: 'python',
  },
  {
    id: 'python-data-quality',
    topic: 'python',
    title: 'Data Quality & Profiling',
    content: `**Essential data quality checks:**
- Null rates by column
- Duplicate rows / duplicate on business key
- Value range validation (negative amounts, future dates)
- Referential integrity (IDs that don't exist in lookup tables)
- Cardinality checks (expected unique count)

**Quick profiling commands:**
- \`df.info()\` — dtypes and null counts
- \`df.describe()\` — numeric stats
- \`df.nunique()\` — unique count per column
- \`df.isnull().sum() / len(df)\` — null rate`,
    code: `import pandas as pd

def data_profile(df: pd.DataFrame) -> pd.DataFrame:
    stats = []
    for col in df.columns:
        null_count = df[col].isna().sum()
        stats.append({
            'column': col,
            'dtype': str(df[col].dtype),
            'null_count': int(null_count),
            'null_pct': round(null_count / len(df) * 100, 2),
            'unique_count': df[col].nunique(),
            'min': df[col].min() if not df[col].empty else None,
            'max': df[col].max() if not df[col].empty else None,
            'mean': round(df[col].mean(), 4) if pd.api.types.is_numeric_dtype(df[col]) else None
        })
    return pd.DataFrame(stats).set_index('column')

# Quick checks
dup_rows = df.duplicated().sum()
dup_on_key = df.duplicated(subset=['order_id']).sum()`,
    language: 'python',
  },
  {
    id: 'python-parquet',
    topic: 'python',
    title: 'File Formats: Parquet vs CSV',
    content: `**Parquet (columnar format):**
- 5-10x smaller than CSV (Snappy/ZSTD compression)
- Reads only selected columns (huge speedup for wide tables)
- Preserves data types (no re-parsing needed)
- Splittable for parallel processing
- Native support in pandas, Spark, dbt seeds, BigQuery, Snowflake

**When to use CSV:**
- Human-readable requirement
- Compatibility with non-tech tools (Excel)
- Very small files where overhead doesn't matter
- Streaming line-by-line processing`,
    code: `import pandas as pd

# Write Parquet (much faster to read back)
df.to_parquet('data.parquet', compression='snappy', index=False)

# Read Parquet — only load needed columns
df = pd.read_parquet('data.parquet', columns=['customer_id', 'revenue', 'date'])

# Read CSV with European number formatting
df = pd.read_csv('data.csv',
    thousands=',',        # 1,234.56 -> 1234.56
    decimal='.',
    parse_dates=['date'],
    dtype={'id': str}     # prevent ID coercion to int
)

# Compare file sizes
import os
print(f"CSV: {os.path.getsize('data.csv') / 1e6:.1f} MB")
print(f"Parquet: {os.path.getsize('data.parquet') / 1e6:.1f} MB")`,
    language: 'python',
  },
]
