import type { Question } from '../types/question'

export const dbtQuestions: Question[] = [
  {
    id: 'dbt-1',
    topic: 'dbt',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'Materialisation Strategies',
    description:
      'You have a model that joins 5 large tables, runs in 20 minutes, and is queried by 50 analysts daily. Which materialisation should you use?',
    options: [
      'view — always up to date and no storage cost',
      'table — pre-computed, fast for analysts, refreshed on schedule',
      'ephemeral — compiled inline, no storage overhead',
      'incremental — append-only, fastest for large datasets',
    ],
    correctAnswer: 'table — pre-computed, fast for analysts, refreshed on schedule',
    hints: [
      'Think about who bears the query cost: the model or the analyst',
      'Views re-run the full query every time an analyst queries them',
      'Tables are pre-computed so analysts get instant results',
    ],
    tags: ['materialisation', 'table', 'view', 'incremental'],
    idealAnswer: 'table — pre-computed, fast for analysts, refreshed on schedule',
    explanation:
      'table materialisation pre-computes results once, making analyst queries fast. Views rerun the expensive 20-min query every time. Incremental is for appending new data, not improving read performance. Ephemeral cannot be queried directly.',
    timeLimit: 180,
  },
  {
    id: 'dbt-2',
    topic: 'dbt',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'Incremental Model',
    description:
      'Write an incremental dbt model for a large events table that only processes new events on each run. The table has an event_id (PK) and created_at timestamp.',
    starterCode: `{{ config(
    materialized='incremental',
    unique_key='event_id'
) }}

SELECT
    event_id,
    user_id,
    event_type,
    properties,
    created_at
FROM {{ source('raw', 'events') }}
-- Add incremental filter here`,
    hints: [
      'Use the is_incremental() macro to conditionally add the filter',
      'Compare created_at to the max value already in the model using this_',
      'this refers to the current model\'s table in the database',
    ],
    tags: ['incremental', 'is_incremental', 'performance'],
    companyContext: 'Universal dbt skill — asked at every AE interview',
    idealAnswer: `{{ config(materialized='incremental', unique_key='event_id') }}

SELECT event_id, user_id, event_type, properties, created_at
FROM {{ source('raw', 'events') }}
{% if is_incremental() %}
WHERE created_at > (SELECT MAX(created_at) FROM {{ this }})
{% endif %}`,
    explanation:
      'is_incremental() returns true when the model already exists and is not being run with --full-refresh. The this variable references the current model\'s table. On first run, all data loads; subsequent runs only process new records.',
    timeLimit: 600,
  },
  {
    id: 'dbt-3',
    topic: 'dbt',
    difficulty: 'easy',
    type: 'multiple_choice',
    title: 'Generic vs Singular Tests',
    description:
      'When would you write a singular test instead of using generic tests (not_null, unique, etc.)?',
    options: [
      'When you want faster test execution',
      "When testing complex business logic that cannot be expressed with generic test parameters, like 'refund amount must never exceed original order amount'",
      'Singular tests are deprecated in dbt — always use generic',
      'When you have more than 10 columns to test',
    ],
    correctAnswer:
      "When testing complex business logic that cannot be expressed with generic test parameters, like 'refund amount must never exceed original order amount'",
    hints: [
      'Generic tests cover standard data quality: not_null, unique, relationships',
      "What happens when your rule is business-specific and can't be parametrised?",
      'Singular tests are just SQL files that return failing rows',
    ],
    tags: ['testing', 'singular-test', 'generic-test'],
    idealAnswer:
      "When testing complex business logic that cannot be expressed with generic test parameters, like 'refund amount must never exceed original order amount'",
    explanation:
      'Generic tests (not_null, unique, accepted_values, relationships) cover standard data quality checks. Singular tests are custom SQL files in the tests/ directory for complex business rules that cannot be expressed with generic test parameters.',
    timeLimit: 150,
  },
  {
    id: 'dbt-4',
    topic: 'dbt',
    difficulty: 'medium',
    type: 'code',
    language: 'yaml',
    title: 'schema.yml with Tests',
    description:
      'Write a complete schema.yml for an orders model that includes not_null, unique, accepted_values, and relationships tests.',
    starterCode: `version: 2

models:
  - name: orders
    description: "One row per order"
    columns:
      - name: order_id
        # Add tests
      - name: customer_id
        # Add FK test
      - name: status
        # Add accepted values test
      - name: amount
        # Add not_null test`,
    hints: [
      'unique and not_null are the most common column tests',
      'relationships test checks foreign key integrity',
      'accepted_values takes a list of valid values',
    ],
    tags: ['schema.yml', 'testing', 'data-quality'],
    idealAnswer: `version: 2
models:
  - name: orders
    description: 'One row per order'
    columns:
      - name: order_id
        description: 'Primary key'
        tests:
          - unique
          - not_null
      - name: customer_id
        description: 'Foreign key to customers'
        tests:
          - not_null
          - relationships:
              to: ref('customers')
              field: customer_id
      - name: status
        tests:
          - accepted_values:
              values: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
      - name: amount
        tests:
          - not_null`,
    explanation:
      'schema.yml documents models and defines tests. unique+not_null on primary keys, relationships for FKs, accepted_values for enums. Run with dbt test to validate your data pipeline.',
    timeLimit: 420,
  },
  {
    id: 'dbt-5',
    topic: 'dbt',
    difficulty: 'hard',
    type: 'code',
    language: 'yaml',
    title: 'Semantic Layer Metric Definition',
    description:
      'Write a dbt Semantic Layer metric definition for monthly recurring revenue (MRR) with customer segment and country dimensions.',
    starterCode: `# Define MRR metric in dbt Semantic Layer
metrics:
  - name: mrr
    # Add metric definition`,
    hints: [
      'dbt Semantic Layer uses MetricFlow syntax with measure and dimension references',
      'Metrics need a type (simple, ratio, derived), a measure, and optional dimensions',
      'Time dimensions enable time-series filtering and aggregation',
    ],
    tags: ['semantic-layer', 'metricflow', 'metrics'],
    companyContext: 'Increasingly common at modern data stack companies',
    idealAnswer: `metrics:
  - name: mrr
    label: Monthly Recurring Revenue
    description: 'Total monthly recurring revenue'
    type: simple
    type_params:
      measure: total_mrr
    dimensions:
      - name: customer_segment
      - name: country
    filter: |
      {{ Dimension('subscription__status') }} = 'active'`,
    explanation:
      'dbt Semantic Layer (MetricFlow) defines metrics centrally so all BI tools get consistent calculations. type: simple aggregates a single measure. type: ratio divides two measures. Dimensions enable slicing and dicing.',
    timeLimit: 600,
  },
  {
    id: 'dbt-6',
    topic: 'dbt',
    difficulty: 'easy',
    type: 'multiple_choice',
    title: 'Sources vs Refs',
    description:
      'Why should you use source() for raw tables and ref() for dbt models, rather than hardcoding table names?',
    options: [
      'source() and ref() are just aliases — there is no functional difference',
      'source() and ref() enable dbt to build the DAG, handle environment-specific database/schema names, and track lineage automatically',
      'ref() only works in Snowflake; use hardcoded names for BigQuery',
      'source() is slower than hardcoding the table name directly',
    ],
    correctAnswer:
      'source() and ref() enable dbt to build the DAG, handle environment-specific database/schema names, and track lineage automatically',
    hints: [
      'Think about what happens when you deploy from dev to prod',
      'How does dbt know to run model A before model B?',
      'Lineage and the DAG depend on dbt knowing the relationships between objects',
    ],
    tags: ['source', 'ref', 'lineage', 'dag'],
    idealAnswer:
      'source() and ref() enable dbt to build the DAG, handle environment-specific database/schema names, and track lineage automatically',
    explanation:
      'ref() and source() do three things: (1) build the dependency graph so dbt runs models in correct order, (2) resolve environment-specific schemas (dev/prod), (3) enable lineage tracking in dbt docs. Hardcoded names break all three.',
    timeLimit: 150,
  },
  {
    id: 'dbt-7',
    topic: 'dbt',
    difficulty: 'medium',
    type: 'scenario',
    title: 'Debugging a Failed dbt Run',
    description:
      'Your dbt run fails with this error: \'Database Error: column "customer_tier" does not exist in relation "dev_schema.fct_orders"\'. The model fct_orders references dim_customers which has customer_tier. What is wrong and how do you fix it?',
    hints: [
      'Check the materialisation of dim_customers',
      'If dim_customers is a view, check what column it actually exposes',
      'Run dbt run --select dim_customers first to see if it succeeds',
    ],
    tags: ['debugging', 'troubleshooting', 'column-error'],
    companyContext: 'Scenario-based — tests real-world debugging skills',
    idealAnswer:
      'The most likely causes: (1) dim_customers is not yet built or is outdated — run dbt run --select dim_customers+ first. (2) customer_tier was added to dim_customers after fct_orders was last run — full-refresh dim_customers. (3) The column name has a typo. Fix: run dbt run --select dim_customers first to ensure it\'s up to date, then re-run fct_orders. If column genuinely does not exist, add it to dim_customers.',
    explanation:
      'This error means the referenced column does not exist in the actual table, not in the model SQL. Usually means the upstream model is stale. Solution: re-run upstream models first, or use --full-refresh.',
    timeLimit: 420,
  },
  {
    id: 'dbt-8',
    topic: 'dbt',
    difficulty: 'hard',
    type: 'code',
    language: 'sql',
    title: 'dbt Macro for Date Dimension',
    description:
      'Write a dbt macro that generates a date dimension table with date, day_of_week, week_number, month, quarter, year, and is_weekend.',
    starterCode: `{% macro generate_date_dimension(start_date, end_date) %}
  -- Generate date spine and add date attributes
{% endmacro %}`,
    hints: [
      'Use dbt-utils date_spine macro internally, or use generate_series',
      'Jinja2 lets you use for loops and if statements in macros',
      'Return a SELECT statement that can be used in a model',
    ],
    tags: ['macros', 'jinja', 'date-dimension'],
    idealAnswer: `{% macro generate_date_dimension(start_date, end_date) %}
SELECT
  date_day as date,
  EXTRACT(DOW FROM date_day) as day_of_week,
  DAYNAME(date_day) as day_name,
  EXTRACT(WEEK FROM date_day) as week_number,
  EXTRACT(MONTH FROM date_day) as month,
  MONTHNAME(date_day) as month_name,
  EXTRACT(QUARTER FROM date_day) as quarter,
  EXTRACT(YEAR FROM date_day) as year,
  CASE WHEN EXTRACT(DOW FROM date_day) IN (0, 6) THEN TRUE ELSE FALSE END as is_weekend
FROM (
  {{ dbt_utils.date_spine(datepart='day', start_date="'" ~ start_date ~ "'", end_date="'" ~ end_date ~ "'")}}
)
{% endmacro %}`,
    explanation:
      "Macros are reusable Jinja2 functions in dbt. They return SQL strings. Use dbt_utils.date_spine to generate the dates, then layer date attributes on top. Call with {{ generate_date_dimension('2020-01-01', '2025-12-31') }}.",
    timeLimit: 720,
  },
  {
    id: 'dbt-9',
    topic: 'dbt',
    difficulty: 'medium',
    type: 'text',
    title: 'dbt-utils Package',
    description:
      'What is the dbt-utils package and name 3 of the most useful macros it provides with a brief explanation of each.',
    hints: [
      'dbt-utils is the most popular dbt package in the dbt Hub',
      'Think about common SQL operations you write repeatedly',
      'surrogate_key, date_spine, and safe_divide are among the most used',
    ],
    tags: ['dbt-utils', 'packages', 'macros'],
    idealAnswer:
      'dbt-utils is a package of utility macros that solve common data engineering problems. Top 3: (1) surrogate_key([col1, col2]) — generates a MD5 hash surrogate key from multiple columns, avoiding manual CONCAT+MD5. (2) date_spine(datepart, start, end) — generates a continuous date series, essential for gap-filling in time-series. (3) safe_divide(numerator, denominator) — divides and returns NULL instead of error when denominator is 0.',
    explanation:
      'dbt-utils is maintained by dbt Labs and provides over 50 utility macros. Install via packages.yml. Essential macros: surrogate_key, date_spine, safe_divide, pivot, get_column_values, union_relations.',
    timeLimit: 360,
  },
  {
    id: 'dbt-10',
    topic: 'dbt',
    difficulty: 'hard',
    type: 'scenario',
    title: 'Model DAG Design',
    description:
      'Design a dbt model DAG for a fintech payment processing pipeline. Raw tables: raw_transactions, raw_customers, raw_merchants. Business requirement: analysts need a clean daily_payments mart with customer segments and merchant categories.',
    hints: [
      'Standard layers: staging → intermediate → marts',
      'Staging: 1-to-1 with source, just rename and cast',
      'Intermediate: business logic joins; marts: final aggregated views for analysts',
    ],
    tags: ['dag', 'model-design', 'layers'],
    companyContext: 'Architecture question — common at N26, Solaris, Paysafe',
    idealAnswer:
      'Staging (stg_): stg_transactions (cast types, rename), stg_customers (standardise fields), stg_merchants (clean categories). Intermediate (int_): int_transactions_enriched (join stg_transactions + stg_customers + stg_merchants, add customer_segment via CASE). Marts (fct_/dim_): dim_customers (customer attributes + segment), dim_merchants (merchant info + category), fct_daily_payments (aggregate int_transactions_enriched by day, customer_segment, merchant_category — the final analyst mart).',
    explanation:
      'Three-layer architecture: stg_ models clean raw sources (1:1 with source), int_ models apply business logic and joins, mart models (fct_/dim_) are the final analytics-ready tables. This separation makes debugging easy and reuse high.',
    timeLimit: 600,
  },
  {
    id: 'dbt-11',
    topic: 'dbt',
    difficulty: 'hard',
    type: 'code',
    language: 'yaml',
    title: 'dbt Snapshot for SCD Type 2',
    description:
      'Write a dbt snapshot to track changes in customer tier over time using SCD Type 2. The source is raw_customers with customer_id and tier columns.',
    starterCode: `{% snapshot customer_tier_snapshot %}

  {{
    config(
      -- Add snapshot config here
    )
  }}

  SELECT
    customer_id,
    tier,
    updated_at
  FROM {{ source('raw', 'customers') }}

{% endsnapshot %}`,
    hints: [
      "Snapshots use strategy: 'timestamp' or 'check'",
      'timestamp strategy compares updated_at to detect changes',
      'unique_key identifies the entity; updated_at tells dbt when it changed',
    ],
    tags: ['snapshots', 'scd-type-2', 'history'],
    idealAnswer: `{% snapshot customer_tier_snapshot %}
  {{ config(
    target_schema='snapshots',
    unique_key='customer_id',
    strategy='timestamp',
    updated_at='updated_at'
  ) }}
  SELECT customer_id, tier, updated_at
  FROM {{ source('raw', 'customers') }}
{% endsnapshot %}`,
    explanation:
      'dbt snapshots implement SCD Type 2 automatically. strategy=\'timestamp\' uses an updated_at column to detect changes. dbt adds dbt_valid_from, dbt_valid_to, dbt_scd_id columns. When a row changes, the old record gets dbt_valid_to set and a new record is inserted.',
    timeLimit: 540,
  },
  {
    id: 'dbt-12',
    topic: 'dbt',
    difficulty: 'medium',
    type: 'code',
    language: 'yaml',
    title: 'dbt Exposures',
    description:
      "What are dbt Exposures and write one for a Tableau dashboard called 'Executive KPI Dashboard' that depends on fct_orders and dim_customers.",
    starterCode: `# Define a dbt exposure
version: 2

exposures:`,
    hints: [
      'Exposures document downstream uses of your dbt models (BI tools, ML models, APIs)',
      'They show up in dbt docs lineage graph',
      'Type can be: dashboard, notebook, analysis, ml, application',
    ],
    tags: ['exposures', 'documentation', 'lineage'],
    idealAnswer: `version: 2
exposures:
  - name: executive_kpi_dashboard
    label: Executive KPI Dashboard
    type: dashboard
    maturity: high
    url: https://tableau.company.com/views/ExecutiveKPI
    description: 'C-suite KPI dashboard showing revenue, orders, and customer metrics'
    depends_on:
      - ref('fct_orders')
      - ref('dim_customers')
    owner:
      name: Analytics Team
      email: analytics@company.com`,
    explanation:
      'Exposures document downstream consumers (dashboards, notebooks, APIs) that depend on your dbt models. They appear in dbt docs lineage, helping teams understand impact of model changes and proving data products are being used.',
    timeLimit: 360,
  },
  {
    id: 'dbt-13',
    topic: 'dbt',
    difficulty: 'medium',
    type: 'text',
    title: 'Column-Level Lineage',
    description:
      'What is column-level lineage in dbt, how do you implement it, and why does it matter for data governance?',
    hints: [
      'Column-level lineage tracks which source column flows into which target column',
      'dbt 1.6+ added native column lineage via contracts and metacolumns',
      'Think about impact analysis: if a source column changes, which dashboards break?',
    ],
    tags: ['lineage', 'governance', 'documentation'],
    companyContext: 'Increasingly asked at companies with mature data governance',
    idealAnswer:
      'Column-level lineage tracks individual columns from source to consumption. Implementation in dbt: (1) Use model contracts (dbt 1.5+) with column type enforcement. (2) Document all columns in schema.yml. (3) Use dbt\'s --select column:column_name flag. (4) Integrate with data catalog tools (Atlan, DataHub) via dbt artifacts. Why it matters: when a source column changes type or is deprecated, column lineage instantly shows every downstream model and dashboard affected, enabling proactive impact analysis instead of reactive debugging.',
    explanation:
      "Column lineage is essential for data governance. Without it, changing a source column requires manually tracing all downstream impacts. With it, impact analysis is instant. Modern data catalogs consume dbt's manifest.json to build this lineage automatically.",
    timeLimit: 420,
  },
  {
    id: 'dbt-14',
    topic: 'dbt',
    difficulty: 'medium',
    type: 'scenario',
    title: 'dbt CI/CD Pipeline',
    description:
      'Describe what a good GitHub Actions CI/CD pipeline for a dbt project looks like. What commands run, in what order, and what should block a merge?',
    hints: [
      'Think about what you want to verify before code hits production',
      'dbt slim CI uses state comparison to only test changed models',
      'A failed test should block the merge — what counts as a failure?',
    ],
    tags: ['ci-cd', 'github-actions', 'testing'],
    idealAnswer:
      'Good dbt CI pipeline: (1) On PR open: dbt deps (install packages), dbt compile (check for syntax errors), dbt run --select state:modified+ --defer --state prod/ (run only changed models and their downstream), dbt test --select state:modified+ (test only changed models). (2) Block merge if: any dbt command exits non-zero, any test fails. (3) On merge to main: dbt run --target prod (full production run), dbt test --target prod, dbt docs generate and publish. Key: --defer uses prod state so you do not rebuild unchanged models in CI, saving cost.',
    explanation:
      'Slim CI uses state:modified+ to only run changed models, reducing CI time from hours to minutes. --defer resolves refs to production tables so CI models can join with prod data without running everything. Tests block merges to protect data quality.',
    timeLimit: 480,
  },
  {
    id: 'dbt-15',
    topic: 'dbt',
    difficulty: 'easy',
    type: 'multiple_choice',
    title: 'Environment Management',
    description:
      'In dbt profiles.yml, how do you separate dev, staging, and prod environments?',
    options: [
      'Use separate profiles.yml files for each environment',
      'Use targets within a profile — dev/staging/prod are targets with different schemas and credentials',
      'Set environment via environment variables only — profiles.yml is environment-agnostic',
      'Create separate dbt projects for each environment',
    ],
    correctAnswer:
      'Use targets within a profile — dev/staging/prod are targets with different schemas and credentials',
    hints: [
      'profiles.yml supports multiple targets per profile',
      "The default target is usually 'dev'",
      'In CI/CD you pass --target prod to override the default',
    ],
    tags: ['environments', 'profiles', 'deployment'],
    idealAnswer:
      'Use targets within a profile — dev/staging/prod are targets with different schemas and credentials',
    explanation:
      "dbt profiles.yml uses targets: dev (default, your personal schema), staging (shared integration environment), prod (production). Switch with --target prod. Use environment variables for credentials. This keeps dev work isolated while sharing the same project code.",
    timeLimit: 150,
  },
]
