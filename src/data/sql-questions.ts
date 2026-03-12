import type { Question } from '../types/question'

export const sqlQuestions: Question[] = [
  {
    id: 'sql-1',
    topic: 'sql',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'Window Functions: ROW_NUMBER vs RANK vs DENSE_RANK',
    description: "You're working at a fintech startup and need to deduplicate transactions. Write a query using ROW_NUMBER, RANK, and DENSE_RANK on a transactions table to show the differences between them.",
    starterCode: `-- transactions table: id, user_id, amount, created_at
SELECT
  id,
  user_id,
  amount,
  created_at,
  -- Add your window functions here
FROM transactions
WHERE user_id = 123;`,
    hints: [
      'Consider what happens when two rows have the same value in the ORDER BY clause',
      'ROW_NUMBER always gives unique sequential numbers, while RANK skips numbers after ties',
      'DENSE_RANK is like RANK but never skips numbers: 1,1,2 instead of 1,1,3',
    ],
    tags: ['window-functions', 'rank', 'deduplication'],
    companyContext: 'Common at N26, Klarna, Solaris',
    idealAnswer: `SELECT id, user_id, amount, created_at,
  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at) as row_num,
  RANK() OVER (PARTITION BY user_id ORDER BY amount DESC) as rank_num,
  DENSE_RANK() OVER (PARTITION BY user_id ORDER BY amount DESC) as dense_rank_num
FROM transactions
WHERE user_id = 123;`,
    explanation:
      'ROW_NUMBER gives unique sequential integers (1,2,3,4). RANK skips numbers after ties (1,1,3,4). DENSE_RANK never skips (1,1,2,3). For deduplication, ROW_NUMBER is typically best as it guarantees uniqueness.',
    timeLimit: 600,
  },
  {
    id: 'sql-2',
    topic: 'sql',
    difficulty: 'medium',
    type: 'code',
    language: 'sql',
    title: 'LAG/LEAD for Period-over-Period Comparison',
    description:
      "Calculate month-over-month revenue growth for an e-commerce platform. Use LAG to compare each month's revenue to the previous month.",
    starterCode: `-- monthly_revenue table: month_date, revenue
SELECT
  month_date,
  revenue,
  -- Calculate previous month revenue and growth %
FROM monthly_revenue
ORDER BY month_date;`,
    hints: [
      'LAG(column, 1) gets the value from the previous row',
      'Use PARTITION BY if you need separate calculations per region or product',
      'Growth % = (current - previous) / previous * 100',
    ],
    tags: ['window-functions', 'lag', 'period-over-period'],
    companyContext: 'Common at Zalando, About You, Otto',
    idealAnswer: `SELECT
  month_date,
  revenue,
  LAG(revenue, 1) OVER (ORDER BY month_date) as prev_month_revenue,
  revenue - LAG(revenue, 1) OVER (ORDER BY month_date) as revenue_diff,
  ROUND((revenue - LAG(revenue, 1) OVER (ORDER BY month_date))
    / LAG(revenue, 1) OVER (ORDER BY month_date) * 100, 2) as growth_pct
FROM monthly_revenue
ORDER BY month_date;`,
    explanation:
      'LAG(expr, offset) returns the value from N rows before the current row. LEAD(expr, offset) looks forward. Both require OVER() with ORDER BY. Always handle NULL for the first/last rows.',
    timeLimit: 480,
  },
  {
    id: 'sql-3',
    topic: 'sql',
    difficulty: 'easy',
    type: 'code',
    language: 'sql',
    title: 'Running Totals with SUM OVER',
    description:
      'Build a cumulative sales dashboard. Calculate a running total of sales that resets each month.',
    starterCode: `-- daily_sales table: sale_date, amount, region
SELECT
  sale_date,
  amount,
  -- Add running total partitioned by month
FROM daily_sales
ORDER BY sale_date;`,
    hints: [
      'SUM() OVER (ORDER BY column) gives cumulative sum',
      'Add PARTITION BY to reset the running total for each group',
      "Use DATE_TRUNC('month', sale_date) to partition by month",
    ],
    tags: ['window-functions', 'running-total', 'cumulative'],
    companyContext: 'Common at any e-commerce AE interview',
    idealAnswer: `SELECT
  sale_date,
  amount,
  SUM(amount) OVER (
    PARTITION BY DATE_TRUNC('month', sale_date)
    ORDER BY sale_date
  ) as running_total
FROM daily_sales
ORDER BY sale_date;`,
    explanation:
      'SUM() OVER (ORDER BY) gives a running total. Adding PARTITION BY resets it for each partition. The ORDER BY inside OVER() defines the accumulation direction.',
    timeLimit: 300,
  },
  {
    id: 'sql-4',
    topic: 'sql',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'CTEs vs Subqueries',
    description:
      'Which statement best describes when to use a CTE over a subquery?',
    options: [
      'CTEs are always faster than subqueries because they are cached',
      'CTEs improve readability and can be referenced multiple times in the same query, while subqueries are better for simple one-time use',
      'Subqueries should always be preferred because CTEs consume more memory',
      'CTEs and subqueries are completely interchangeable with no differences',
    ],
    correctAnswer:
      'CTEs improve readability and can be referenced multiple times in the same query, while subqueries are better for simple one-time use',
    hints: [
      'Think about code readability and reusability',
      'Consider what happens when you need to use the same derived result twice',
      'Most modern query optimizers treat CTEs and subqueries similarly performance-wise',
    ],
    tags: ['cte', 'subquery', 'query-design'],
    idealAnswer:
      'CTEs improve readability and can be referenced multiple times in the same query, while subqueries are better for simple one-time use',
    explanation:
      'CTEs (WITH clauses) improve query readability and can be referenced multiple times without repeating logic. Most query optimizers treat them similarly to subqueries performance-wise, though some materialise CTEs. Use CTEs for complex multi-step queries; subqueries for simple inline filters.',
    timeLimit: 180,
  },
  {
    id: 'sql-5',
    topic: 'sql',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'Self-Join for Hierarchical Data',
    description:
      "Query an org chart to find each employee and their manager's name. The employees table has employee_id, name, and manager_id (which references employee_id).",
    starterCode: `-- employees table: employee_id, name, manager_id
SELECT
  e.employee_id,
  e.name as employee_name,
  -- Get manager name via self-join
FROM employees e
-- Add self-join here`,
    hints: [
      'Join the table to itself using an alias',
      'The manager_id in the employee row matches the employee_id of the manager row',
      'Use LEFT JOIN to include employees with no manager (CEO)',
    ],
    tags: ['self-join', 'hierarchical', 'org-chart'],
    companyContext: 'Common at Delivery Hero, HelloFresh',
    idealAnswer: `SELECT
  e.employee_id,
  e.name as employee_name,
  m.name as manager_name
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id
ORDER BY e.employee_id;`,
    explanation:
      'Self-joins allow a table to join itself using different aliases. Use LEFT JOIN to preserve employees with no manager. For deep hierarchies, consider recursive CTEs.',
    timeLimit: 540,
  },
  {
    id: 'sql-6',
    topic: 'sql',
    difficulty: 'easy',
    type: 'code',
    language: 'sql',
    title: 'COALESCE and NULL Handling',
    description:
      'Clean up customer data where phone, email, and address can be NULL. Use COALESCE to provide fallback values and NULLIF to convert empty strings to NULL.',
    starterCode: `-- customers table: id, name, phone, email, address
SELECT
  id,
  name,
  -- Handle NULL phone with fallback
  -- Convert empty strings to NULL for email
  -- Provide default for missing address
FROM customers;`,
    hints: [
      'COALESCE returns the first non-NULL value from its arguments',
      "NULLIF(value, '') returns NULL when value equals empty string",
      "You can chain COALESCE with NULLIF: COALESCE(NULLIF(col, ''), 'default')",
    ],
    tags: ['null-handling', 'coalesce', 'data-quality'],
    idealAnswer: `SELECT
  id,
  name,
  COALESCE(phone, 'No phone on file') as phone,
  NULLIF(email, '') as email,
  COALESCE(NULLIF(address, ''), 'Address unknown') as address
FROM customers;`,
    explanation:
      "COALESCE(a, b, c) returns first non-NULL value. NULLIF(a, b) returns NULL when a equals b. Combined: COALESCE(NULLIF(col, ''), fallback) handles both empty strings and NULLs.",
    timeLimit: 300,
  },
  {
    id: 'sql-7',
    topic: 'sql',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'Date Spine Generation',
    description:
      'Generate a complete date spine for the last 90 days to fill gaps in daily metrics. Some days have no sales, but the dashboard must show all days.',
    starterCode: `-- Generate dates for last 90 days
-- Then LEFT JOIN to daily_sales
WITH date_spine AS (
  -- Generate your date series here
)
SELECT
  ds.date,
  COALESCE(s.revenue, 0) as revenue
FROM date_spine ds
-- Join to sales`,
    hints: [
      'In Snowflake/BigQuery: use GENERATOR() or GENERATE_DATE_ARRAY()',
      "In PostgreSQL: use generate_series(start_date, end_date, '1 day'::interval)",
      'LEFT JOIN the date spine to sales so all dates appear even with no sales',
    ],
    tags: ['date-spine', 'gap-filling', 'generate-series'],
    companyContext: 'Very common at Zalando, N26 for dashboard work',
    idealAnswer: `WITH date_spine AS (
  SELECT DATEADD(day, seq4(), DATEADD(day, -90, CURRENT_DATE)) as date
  FROM TABLE(GENERATOR(ROWCOUNT => 91))
),
daily_sales AS (
  SELECT DATE_TRUNC('day', created_at) as sale_date, SUM(amount) as revenue
  FROM orders
  GROUP BY 1
)
SELECT
  ds.date,
  COALESCE(s.revenue, 0) as revenue
FROM date_spine ds
LEFT JOIN daily_sales s ON ds.date = s.sale_date
ORDER BY ds.date;`,
    explanation:
      'Date spines fill gaps in time-series data. Generate a continuous sequence of dates, then LEFT JOIN to actual data, using COALESCE to replace NULL with 0 for missing days.',
    timeLimit: 720,
  },
  {
    id: 'sql-8',
    topic: 'sql',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'SCD Type 2 Query',
    description:
      "Query a Slowly Changing Dimension table to find each customer's address as of a specific date (2024-01-15). The table tracks historical changes.",
    starterCode: `-- customer_address_history: customer_id, address, valid_from, valid_to (NULL if current)
SELECT
  customer_id,
  address
FROM customer_address_history
-- Filter for the address valid on 2024-01-15`,
    hints: [
      "The record is valid if valid_from <= target_date AND (valid_to > target_date OR valid_to IS NULL)",
      'Use a parameter or hardcode the point-in-time date',
      'NULL in valid_to means the record is current (still active)',
    ],
    tags: ['scd-type-2', 'slowly-changing-dimension', 'point-in-time'],
    companyContext: 'Essential at any company with customer history tracking',
    idealAnswer: `SELECT customer_id, address
FROM customer_address_history
WHERE valid_from <= '2024-01-15'
  AND (valid_to > '2024-01-15' OR valid_to IS NULL);`,
    explanation:
      'SCD Type 2 stores history with valid_from/valid_to dates. To query point-in-time: valid_from <= target AND (valid_to > target OR valid_to IS NULL). The NULL check handles currently active records.',
    timeLimit: 540,
  },
  {
    id: 'sql-9',
    topic: 'sql',
    difficulty: 'medium',
    type: 'code',
    language: 'sql',
    title: 'Deduplication with ROW_NUMBER',
    description:
      'The source system has duplicate orders. Keep only the most recent version of each order based on updated_at timestamp.',
    starterCode: `-- orders table: order_id, customer_id, amount, status, updated_at
-- Some order_ids appear multiple times
WITH deduped AS (
  SELECT
    *,
    ROW_NUMBER() OVER (
      -- Partition and order to find latest record
    ) as rn
  FROM orders
)
SELECT * FROM deduped WHERE rn = 1;`,
    hints: [
      'PARTITION BY the business key (order_id) to group duplicates',
      'ORDER BY updated_at DESC puts the most recent record first',
      'Filter WHERE rn = 1 to keep only the first record per group',
    ],
    tags: ['deduplication', 'row-number', 'data-quality'],
    companyContext: 'Extremely common — every AE faces this',
    idealAnswer: `WITH deduped AS (
  SELECT *,
    ROW_NUMBER() OVER (
      PARTITION BY order_id
      ORDER BY updated_at DESC
    ) as rn
  FROM orders
)
SELECT order_id, customer_id, amount, status, updated_at
FROM deduped
WHERE rn = 1;`,
    explanation:
      'ROW_NUMBER() OVER (PARTITION BY key ORDER BY timestamp DESC) assigns 1 to the most recent record per key. Filtering WHERE rn = 1 returns exactly one row per business key — the deduplication pattern.',
    timeLimit: 420,
  },
  {
    id: 'sql-10',
    topic: 'sql',
    difficulty: 'easy',
    type: 'code',
    language: 'sql',
    title: 'CASE WHEN Customer Segmentation',
    description:
      'Segment customers into tiers based on their total lifetime spend: Platinum (>1000), Gold (500-1000), Silver (100-500), Bronze (<100).',
    starterCode: `-- customers table: customer_id, name, total_spend
SELECT
  customer_id,
  name,
  total_spend,
  -- Add tier segmentation
FROM customers
ORDER BY total_spend DESC;`,
    hints: [
      'CASE WHEN condition THEN result ELSE fallback END',
      'Order your conditions from most specific (highest) to least',
      'Use ELSE to catch all remaining cases',
    ],
    tags: ['case-when', 'segmentation', 'bucketing'],
    idealAnswer: `SELECT
  customer_id,
  name,
  total_spend,
  CASE
    WHEN total_spend > 1000 THEN 'Platinum'
    WHEN total_spend >= 500 THEN 'Gold'
    WHEN total_spend >= 100 THEN 'Silver'
    ELSE 'Bronze'
  END as tier
FROM customers
ORDER BY total_spend DESC;`,
    explanation:
      'CASE WHEN evaluates conditions in order, returning the first match. For range bucketing, order from highest to lowest. The ELSE clause handles any uncaught cases.',
    timeLimit: 240,
  },
  {
    id: 'sql-11',
    topic: 'sql',
    difficulty: 'medium',
    type: 'code',
    language: 'sql',
    title: 'Many-to-Many Join Handling',
    description:
      'Products can belong to multiple categories, and categories can have multiple products (via a bridge table). Write a query to get all products with their category names as a comma-separated list.',
    starterCode: `-- products: product_id, product_name
-- product_categories: product_id, category_id
-- categories: category_id, category_name
SELECT
  p.product_id,
  p.product_name,
  -- Aggregate categories into one field
FROM products p
-- Join through bridge table`,
    hints: [
      'Join through the bridge table: products → product_categories → categories',
      'Use STRING_AGG (or GROUP_CONCAT / LISTAGG) to combine category names',
      'GROUP BY the product fields to get one row per product',
    ],
    tags: ['many-to-many', 'bridge-table', 'string-agg'],
    idealAnswer: `SELECT
  p.product_id,
  p.product_name,
  STRING_AGG(c.category_name, ', ' ORDER BY c.category_name) as categories
FROM products p
JOIN product_categories pc ON p.product_id = pc.product_id
JOIN categories c ON pc.category_id = c.category_id
GROUP BY p.product_id, p.product_name
ORDER BY p.product_name;`,
    explanation:
      'Many-to-many relationships require a bridge table. Join through it, then aggregate the multiple rows into one using STRING_AGG (Postgres/Snowflake) or LISTAGG (Snowflake) or GROUP_CONCAT (MySQL).',
    timeLimit: 480,
  },
  {
    id: 'sql-12',
    topic: 'sql',
    difficulty: 'medium',
    type: 'code',
    language: 'sql',
    title: 'Percentile Calculations',
    description:
      'Calculate P50, P90, and P99 delivery times from order data to understand logistics performance.',
    starterCode: `-- deliveries table: delivery_id, order_id, delivery_hours
SELECT
  -- Calculate P50, P90, P99 of delivery_hours
FROM deliveries;`,
    hints: [
      'Use PERCENTILE_CONT for continuous (interpolated) percentiles',
      'PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY column) gives the median',
      'PERCENTILE_DISC returns an actual value from the dataset; PERCENTILE_CONT interpolates',
    ],
    tags: ['percentile', 'analytics', 'logistics'],
    companyContext: 'Common at Delivery Hero, Gorillas, Flink',
    idealAnswer: `SELECT
  PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY delivery_hours) as p50_hours,
  PERCENTILE_CONT(0.90) WITHIN GROUP (ORDER BY delivery_hours) as p90_hours,
  PERCENTILE_CONT(0.99) WITHIN GROUP (ORDER BY delivery_hours) as p99_hours
FROM deliveries;`,
    explanation:
      'PERCENTILE_CONT(fraction) WITHIN GROUP (ORDER BY column) calculates percentiles. P50=median, P90=90th percentile (90% of deliveries are faster). Use P99 to catch outliers.',
    timeLimit: 360,
  },
  {
    id: 'sql-13',
    topic: 'sql',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'Anti-Join Pattern',
    description:
      'Find all customers who have never placed an order. Write this using three different methods: NOT IN, NOT EXISTS, and LEFT JOIN with NULL check.',
    starterCode: `-- customers: customer_id, email
-- orders: order_id, customer_id, amount

-- Method 1: NOT IN

-- Method 2: NOT EXISTS

-- Method 3: LEFT JOIN`,
    hints: [
      'NOT IN is simple but fails if the subquery returns any NULL values',
      'NOT EXISTS is generally safest and most performant with proper indexes',
      'LEFT JOIN anti-join: join and filter WHERE the right side IS NULL',
    ],
    tags: ['anti-join', 'not-exists', 'not-in'],
    companyContext: 'Classic SQL interview question at all DACH tech companies',
    idealAnswer: `-- Method 1: NOT IN (careful with NULLs)
SELECT customer_id, email FROM customers
WHERE customer_id NOT IN (
  SELECT customer_id FROM orders WHERE customer_id IS NOT NULL
);

-- Method 2: NOT EXISTS (recommended)
SELECT c.customer_id, c.email FROM customers c
WHERE NOT EXISTS (
  SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id
);

-- Method 3: LEFT JOIN
SELECT c.customer_id, c.email
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;`,
    explanation:
      'Anti-joins find non-matching rows. NOT IN fails with NULLs in the subquery. NOT EXISTS is safest — it short-circuits and handles NULLs correctly. LEFT JOIN + IS NULL is readable and equally performant.',
    timeLimit: 600,
  },
  {
    id: 'sql-14',
    topic: 'sql',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'Pivot Wide to Long Transformation',
    description:
      'Transform a wide monthly metrics table into a long format for easier analysis. The source has columns: metric_name, jan_2024, feb_2024, mar_2024.',
    starterCode: `-- monthly_metrics: metric_name, jan_2024, feb_2024, mar_2024
-- Transform to: metric_name, month, value
SELECT metric_name, 'jan_2024' as month, jan_2024 as value FROM monthly_metrics
-- Add remaining months using UNION ALL`,
    hints: [
      'UNION ALL is the portable approach — one SELECT per month',
      'Snowflake/BigQuery have UNPIVOT syntax for this',
      "The long format enables easier filtering: WHERE month = 'jan_2024'",
    ],
    tags: ['pivot', 'unpivot', 'data-transformation'],
    idealAnswer: `SELECT metric_name, 'jan_2024' as month, jan_2024 as value FROM monthly_metrics
UNION ALL
SELECT metric_name, 'feb_2024' as month, feb_2024 as value FROM monthly_metrics
UNION ALL
SELECT metric_name, 'mar_2024' as month, mar_2024 as value FROM monthly_metrics
ORDER BY metric_name, month;`,
    explanation:
      'Unpivoting wide to long: UNION ALL is portable across all warehouses. Snowflake supports UNPIVOT syntax. Long format is better for time-series analysis and works naturally with window functions.',
    timeLimit: 540,
  },
  {
    id: 'sql-15',
    topic: 'sql',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'Query Optimization',
    description:
      'Your query on a 10-billion-row Snowflake table takes 45 minutes. Which optimization would have the MOST impact?',
    options: [
      'Add SELECT * to retrieve all columns for flexibility',
      "Ensure the WHERE clause filters on the table's partition/cluster key so Snowflake can prune micro-partitions",
      'Increase the warehouse size from XL to 4XL regardless of the query pattern',
      'Add ORDER BY to all intermediate CTEs to pre-sort the data',
    ],
    correctAnswer:
      "Ensure the WHERE clause filters on the table's partition/cluster key so Snowflake can prune micro-partitions",
    hints: [
      'Think about how columnar databases physically store data',
      'Snowflake uses micro-partition pruning based on cluster keys',
      "Warehouse size helps parallelism but won't fix a full table scan",
    ],
    tags: ['query-optimization', 'snowflake', 'micro-partitions'],
    idealAnswer:
      "Ensure the WHERE clause filters on the table's partition/cluster key so Snowflake can prune micro-partitions",
    explanation:
      'Micro-partition pruning is the most impactful optimization in Snowflake. Filtering on cluster keys lets Snowflake skip entire micro-partitions. SELECT * and unnecessary ORDER BY hurt performance. Warehouse sizing is secondary to query design.',
    timeLimit: 180,
  },
]
