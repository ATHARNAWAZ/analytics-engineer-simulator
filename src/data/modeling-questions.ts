import type { Question } from '../types/question'

export const modelingQuestions: Question[] = [
  {
    id: 'modeling-1',
    topic: 'modeling',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'Star vs Snowflake Schema',
    description:
      'Your BI team queries a sales data mart heavily. Query performance is critical and the team is not technical. Which schema design should you choose?',
    options: [
      'Snowflake schema — normalised dimensions reduce storage and enforce data integrity',
      'Star schema — denormalised dimensions make queries simpler with fewer joins, better query performance',
      'Entity-relationship model — same as used in OLTP systems, most flexible',
      'Data Vault — best for all analytical workloads regardless of query patterns',
    ],
    correctAnswer:
      'Star schema — denormalised dimensions make queries simpler with fewer joins, better query performance',
    hints: [
      'Think about join complexity for non-technical users',
      'Snowflake schema has more tables and more joins',
      'Star schema trades storage for query simplicity and speed',
    ],
    tags: ['star-schema', 'snowflake-schema', 'dimensional-modeling'],
    idealAnswer:
      'Star schema — denormalised dimensions make queries simpler with fewer joins, better query performance',
    explanation:
      'Star schema has one fact table joined to denormalised dimension tables — simple, fast, easy to query. Snowflake schema normalises dimensions into sub-dimensions, reducing redundancy but adding joins. For BI with non-technical users and performance focus: star schema wins.',
    timeLimit: 180,
  },
  {
    id: 'modeling-2',
    topic: 'modeling',
    difficulty: 'hard',
    type: 'scenario',
    title: 'E-Commerce Star Schema Design',
    description:
      'Design a complete star schema for an e-commerce company. Include all fact and dimension tables with key columns. Business processes: orders, returns, customer sessions.',
    hints: [
      'Start with the business process: what event are you measuring?',
      'The grain of fct_orders is one row per order line item',
      'Dimensions answer WHO, WHAT, WHERE, WHEN, HOW about the fact',
    ],
    tags: ['star-schema', 'design', 'e-commerce'],
    companyContext: 'Zalando, About You, Otto — all ask this',
    idealAnswer:
      'Fact tables: fct_orders (order_id, date_key, customer_key, product_key, promotion_key, quantity, amount, discount_amount, shipping_cost), fct_returns (return_id, date_key, customer_key, product_key, order_key, return_reason, amount), fct_sessions (session_id, date_key, customer_key, device_key, page_views, time_on_site_secs, converted). Dimension tables: dim_date (date_key, date, day_of_week, month, quarter, year, is_holiday), dim_customer (customer_key, customer_id, name, segment, country, city, acquired_date), dim_product (product_key, product_id, name, category, subcategory, brand, price_band), dim_promotion (promotion_key, promo_code, discount_type, discount_value), dim_device (device_key, device_type, os, browser).',
    explanation:
      'Star schema: fact tables contain measurements and foreign keys to dimensions. Dimensions contain descriptive attributes. Grain is critical: fct_orders at order_line level allows analysis by product. Date dimension enables all time-based analysis.',
    timeLimit: 900,
  },
  {
    id: 'modeling-3',
    topic: 'modeling',
    difficulty: 'medium',
    type: 'text',
    title: 'SCD Types Comparison',
    description:
      'Explain SCD Type 1, Type 2, and Type 3 with a concrete example for each using customer address changes.',
    hints: [
      'Type 1: overwrite, no history. Type 2: new row, full history. Type 3: add column, limited history',
      'Think about what information is lost with each approach',
      'Type 2 requires effective dates or version numbers',
    ],
    tags: ['scd', 'slowly-changing-dimension', 'history'],
    idealAnswer:
      'SCD Type 1 (Overwrite): UPDATE the existing row. Customer moves from Berlin to Munich — the Berlin address is gone forever. Use when history does not matter. SCD Type 2 (New Row): INSERT a new row with new_valid_from = today, set old row\'s valid_to = yesterday. Customer row for Berlin: valid_from=2020-01-01, valid_to=2024-06-01. Munich row: valid_from=2024-06-01, valid_to=NULL. Full history preserved. Use for compliance, point-in-time analysis. SCD Type 3 (New Column): Add a \'previous_address\' column. current_address=Munich, previous_address=Berlin. Cheap but only 1 version of history.',
    explanation:
      'Type 1: simple, no history. Type 2: gold standard for analytics, full history, implemented in dbt with snapshots. Type 3: compromise, only one previous value. Type 2 is most common in dimensional modeling for attributes that change infrequently but matter historically.',
    timeLimit: 480,
  },
  {
    id: 'modeling-4',
    topic: 'modeling',
    difficulty: 'hard',
    type: 'multiple_choice',
    title: 'One Big Table vs Normalised',
    description:
      'A data analyst proposes combining all data into One Big Table (OBT) to simplify queries. What is the main risk of this approach at scale?',
    options: [
      'OBT is always better — fewer joins means faster queries and less complexity',
      'OBT causes data duplication (fan-out) when joining one-to-many relationships, inflating row counts and making aggregations incorrect',
      'Normalised models are impossible to query without advanced SQL knowledge',
      'OBT is only bad because it costs more storage — correctness is not affected',
    ],
    correctAnswer:
      'OBT causes data duplication (fan-out) when joining one-to-many relationships, inflating row counts and making aggregations incorrect',
    hints: [
      'What happens when a customer has 100 orders and you join customer data to orders?',
      'The customer row gets duplicated 100 times — what does SUM(revenue) return?',
      'Fan-out is the silent killer of OBT accuracy',
    ],
    tags: ['one-big-table', 'fan-out', 'data-modeling'],
    idealAnswer:
      'OBT causes data duplication (fan-out) when joining one-to-many relationships, inflating row counts and making aggregations incorrect',
    explanation:
      'OBT works for simple flat data but causes fan-out with one-to-many joins: if a customer has 100 orders, their customer attributes appear 100 times. SUM(customer.lifetime_value) would be 100x inflated. Normalised models prevent this by keeping facts and dimensions separate.',
    timeLimit: 180,
  },
  {
    id: 'modeling-5',
    topic: 'modeling',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'Kimball vs Inmon',
    description:
      'What is the key architectural difference between Kimball and Inmon approaches to data warehousing?',
    options: [
      'Kimball uses SQL; Inmon uses NoSQL databases',
      'Kimball builds dimensional models (star schemas) directly for business processes; Inmon builds a normalised enterprise data warehouse first, then data marts on top',
      'Inmon is for real-time data; Kimball is for batch processing only',
      'They are different names for the same methodology',
    ],
    correctAnswer:
      'Kimball builds dimensional models (star schemas) directly for business processes; Inmon builds a normalised enterprise data warehouse first, then data marts on top',
    hints: [
      "Think about 'bottom-up' vs 'top-down' approaches",
      'Kimball: start with business process, build star schema. Inmon: build enterprise model first',
      'dbt-style development is more aligned with Kimball\'s approach',
    ],
    tags: ['kimball', 'inmon', 'architecture'],
    idealAnswer:
      'Kimball builds dimensional models (star schemas) directly for business processes; Inmon builds a normalised enterprise data warehouse first, then data marts on top',
    explanation:
      'Kimball: bottom-up, business-process-focused, star schemas, fast time-to-value, widely used with dbt. Inmon: top-down, enterprise-wide normalised EDW first, data marts derived from it, longer implementation. Modern data stacks tend toward Kimball with Data Vault elements.',
    timeLimit: 180,
  },
  {
    id: 'modeling-6',
    topic: 'modeling',
    difficulty: 'easy',
    type: 'text',
    title: 'Grain Definition',
    description:
      'What is the grain of a fact table and why does it matter? Given fct_order_lines with columns: order_line_id, order_id, product_id, customer_id, quantity, amount — what is the grain?',
    hints: [
      "The grain answers: 'what does one row represent?'",
      'Look for the most granular unique identifier',
      'Getting the grain wrong causes incorrect aggregations',
    ],
    tags: ['grain', 'fact-table', 'dimensional-modeling'],
    idealAnswer:
      "The grain is 'one row per order line item' — the most granular level at which sales data is captured. It answers: 'what does each row represent?' Getting grain wrong is the most common modeling mistake. If you define grain as 'per order' but include line items, you get fan-out. The grain also determines what dimensions you can attach: at order-line grain, you can have product dimension; at order grain, you cannot. Always define grain explicitly before designing a fact table.",
    explanation:
      "Grain = what one row represents. fct_order_lines grain: one row per product per order (order_line_id is the PK). This allows product-level analysis. A coarser grain (one row per order) would lose product detail. Grain must be declared and consistent — mixing grains in one table is a serious modeling error.",
    timeLimit: 240,
  },
  {
    id: 'modeling-7',
    topic: 'modeling',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'Fact Table Types',
    description:
      "You're modeling customer subscription events. Subscriptions start, may pause, and eventually end. Which fact table type is most appropriate?",
    options: [
      'Transaction fact table — one row per subscription event (start, pause, end)',
      'Periodic snapshot fact table — one row per subscription per month',
      'Accumulating snapshot fact table — one row per subscription lifetime, updated as milestones are reached',
      'Dimension table — subscriptions are attributes, not facts',
    ],
    correctAnswer:
      'Accumulating snapshot fact table — one row per subscription lifetime, updated as milestones are reached',
    hints: [
      'Transaction facts are immutable — one row per event, never updated',
      'Periodic snapshots capture state at regular intervals (monthly balance)',
      'Accumulating snapshots track a single entity through its lifecycle stages',
    ],
    tags: ['fact-table-types', 'accumulating-snapshot', 'subscription'],
    idealAnswer:
      'Accumulating snapshot fact table — one row per subscription lifetime, updated as milestones are reached',
    explanation:
      'Transaction facts: immutable, one row per event. Periodic snapshots: state at regular intervals (account balance each month). Accumulating snapshots: track one entity (subscription) through lifecycle stages (started_date, paused_date, churned_date), updating the row as milestones occur. Best for pipeline/funnel tracking.',
    timeLimit: 180,
  },
  {
    id: 'modeling-8',
    topic: 'modeling',
    difficulty: 'hard',
    type: 'scenario',
    title: 'Bridge Tables',
    description:
      'Customers can have multiple loyalty tiers simultaneously (Gold for purchases, Silver for referrals). How do you model this many-to-many relationship in a dimensional model?',
    hints: [
      'A bridge table sits between the fact table and the multi-valued dimension',
      'The bridge table has one row per customer-tier combination',
      'Add a weighting factor to the bridge if aggregations need splitting',
    ],
    tags: ['bridge-table', 'many-to-many', 'dimensional-modeling'],
    idealAnswer:
      'Use a bridge table: dim_customer_loyalty_tiers (customer_key, tier_key, tier_source, weighting_factor). dim_loyalty_tier (tier_key, tier_name, tier_level, benefits). In queries: JOIN fct_orders f JOIN dim_customer_loyalty_tiers b ON f.customer_key = b.customer_key JOIN dim_loyalty_tier t ON b.tier_key = t.tier_key. Weighting factor (e.g., 0.5 for split attribution) prevents double-counting. Bridge tables are the standard Kimball solution for multi-valued dimensions.',
    explanation:
      'Multi-valued dimensions (multiple categories, multiple tiers) require bridge tables. Without a bridge, you either flatten into CSV columns (bad for querying) or fan out the fact rows (double-counting). Bridge tables are the clean Kimball solution.',
    timeLimit: 540,
  },
  {
    id: 'modeling-9',
    topic: 'modeling',
    difficulty: 'hard',
    type: 'scenario',
    title: 'SCD Design for Customer Segments',
    description:
      'Design an SCD Type 2 implementation for customer segments that change monthly. You have 10M customers and segments change for ~5% per month. What are the key design decisions?',
    hints: [
      'SCD Type 2 adds rows — how many rows after 2 years of monthly changes?',
      'Consider using dbt snapshots for implementation',
      'Think about query performance: how do analysts query current vs historical segment?',
    ],
    tags: ['scd-type-2', 'customer-segments', 'design'],
    companyContext: 'N26, Klarna, Zalando all track customer segments over time',
    idealAnswer:
      'Key decisions: (1) Columns: customer_key (surrogate), customer_id (NK), segment, valid_from, valid_to, is_current (boolean flag for easy filtering). (2) Scale: 10M customers x 5% monthly change x 24 months = ~12M history rows + 10M current = ~22M rows — manageable. (3) Surrogate key: use customer_key (not customer_id) as FK in fact tables so historical facts link to correct historical segment. (4) is_current flag: add for performance so analysts do WHERE is_current = TRUE instead of complex date logic. (5) Partitioning: partition by valid_from or is_current for performance. (6) Implementation: dbt snapshot with strategy=\'check\', check_cols=[\'segment\'].',
    explanation:
      "SCD Type 2 design requires thinking about: scale (row growth), query patterns (current vs historical), surrogate key strategy, and performance optimization (is_current flag). The surrogate key is critical: fact rows must link to the segment as it was at transaction time.",
    timeLimit: 720,
  },
  {
    id: 'modeling-10',
    topic: 'modeling',
    difficulty: 'hard',
    type: 'multiple_choice',
    title: 'Data Vault Concepts',
    description:
      'In Data Vault modeling, which statement correctly describes the three core component types?',
    options: [
      'Hubs store transaction data; Links store business keys; Satellites store history',
      'Hubs store unique business keys; Links store relationships between business keys; Satellites store descriptive attributes and history',
      'Hubs are like fact tables; Links are like dimension tables; Satellites store metadata only',
      'Hubs, Links and Satellites are all equivalent — just different names for tables',
    ],
    correctAnswer:
      'Hubs store unique business keys; Links store relationships between business keys; Satellites store descriptive attributes and history',
    hints: [
      'Data Vault separates structure (keys and relationships) from context (attributes)',
      'Hubs are the entities; Links are the relationships; Satellites are the attributes',
      'This separation enables auditing and parallel loading',
    ],
    tags: ['data-vault', 'hub', 'link', 'satellite'],
    idealAnswer:
      'Hubs store unique business keys; Links store relationships between business keys; Satellites store descriptive attributes and history',
    explanation:
      'Data Vault: Hubs (business keys, one row per unique entity like customer_id), Links (many-to-many relationships between hubs, like customer-order relationships), Satellites (descriptive attributes with history — all changes tracked with load_date). Designed for auditability, parallel loading, and schema flexibility.',
    timeLimit: 180,
  },
  {
    id: 'modeling-11',
    topic: 'modeling',
    difficulty: 'easy',
    type: 'multiple_choice',
    title: 'Surrogate vs Natural Keys',
    description:
      'Why do dimensional models use surrogate keys (integer sequences) instead of natural keys (customer_id from source system)?',
    options: [
      'Surrogate keys are required by all BI tools — natural keys cause errors',
      'Surrogate keys protect against source system changes (renumbering, merges), enable SCD Type 2 versioning, and improve join performance',
      'Natural keys are always preferred — surrogate keys are an outdated convention',
      'Surrogate keys are only needed when natural keys are strings, not integers',
    ],
    correctAnswer:
      'Surrogate keys protect against source system changes (renumbering, merges), enable SCD Type 2 versioning, and improve join performance',
    hints: [
      'What happens when two source systems merge and have overlapping customer IDs?',
      'SCD Type 2 needs two rows for the same customer_id — how do facts link to the right version?',
      'Integer sequence joins are faster than string joins at scale',
    ],
    tags: ['surrogate-key', 'natural-key', 'dimensional-modeling'],
    idealAnswer:
      'Surrogate keys protect against source system changes (renumbering, merges), enable SCD Type 2 versioning, and improve join performance',
    explanation:
      'Surrogate keys (seq integers) protect against: source system ID changes, system merges with overlapping IDs, and are required for SCD Type 2 (different surrogate key per version of same entity). They also join faster than long strings or UUIDs at scale.',
    timeLimit: 180,
  },
  {
    id: 'modeling-12',
    topic: 'modeling',
    difficulty: 'hard',
    type: 'scenario',
    title: 'Metrics Layer Design',
    description:
      "Your company calculates 'Monthly Active Users' differently in 3 different dashboards. Design a metrics layer solution to ensure consistency. What belongs in dbt marts vs the semantic layer?",
    hints: [
      'The semantic layer centralises metric definitions so all tools calculate the same way',
      'Marts provide the cleaned, grain-appropriate tables; the semantic layer defines how to aggregate them',
      'Think about: who changes the metric definition and where does the change propagate?',
    ],
    tags: ['metrics-layer', 'semantic-layer', 'consistency'],
    companyContext: 'Key architectural question at any company with 5+ analysts',
    idealAnswer:
      'Architecture: dbt marts provide clean, grain-correct tables (fct_user_activity at user-day grain). Semantic layer (dbt Semantic Layer / MetricFlow / Cube) defines MAU metric once: type=\'count_distinct\', measure=\'user_id\', time_window=\'28 days\'. All BI tools (Tableau, Looker, Metabase) query the semantic layer API, not raw tables — they get identical numbers. Marts belong in dbt: data transformation, joins, business logic. Semantic layer belongs in MetricFlow/Cube: metric definitions, dimensions, filters, time intelligence. Change metric definition once → all dashboards update.',
    explanation:
      "Metric inconsistency is a major pain point. Semantic layer solution: define metrics once in code (MetricFlow), deploy to a semantic layer API, point all BI tools at the API. This is the 'headless BI' pattern. dbt Semantic Layer, Cube.dev, and AtScale are common solutions.",
    timeLimit: 720,
  },
]
