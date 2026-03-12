import type { Question } from '../types/question'

export const pythonQuestions: Question[] = [
  {
    id: 'python-1',
    topic: 'python',
    difficulty: 'easy',
    type: 'code',
    language: 'python',
    title: 'pandas groupby Revenue Summary',
    description:
      'Calculate daily revenue by product category using pandas groupby and named aggregation.',
    starterCode: `import pandas as pd

# df columns: date, product_id, category, quantity, unit_price
# Calculate: daily revenue (quantity * unit_price) per category

# Add revenue column first
df['revenue'] = df['quantity'] * df['unit_price']

# Group by date and category, aggregate revenue
result = df.groupby(['date', 'category']).agg(
    # Add your named aggregations here
).reset_index()

print(result.head())`,
    hints: [
      "Use named agg syntax: col_name=('source_col', 'agg_function')",
      'You need total_revenue (sum), order_count (count), avg_order_value (mean)',
      'reset_index() makes date and category regular columns again',
    ],
    tags: ['pandas', 'groupby', 'aggregation'],
    idealAnswer: `df['revenue'] = df['quantity'] * df['unit_price']
result = df.groupby(['date', 'category']).agg(
    total_revenue=('revenue', 'sum'),
    order_count=('product_id', 'count'),
    avg_order_value=('revenue', 'mean')
).reset_index()
print(result.sort_values(['date', 'total_revenue'], ascending=[True, False]))`,
    explanation:
      "Named aggregation syntax: df.groupby(keys).agg(new_col=(source_col, func)). Much more readable than dict syntax. reset_index() converts groupby index back to columns. Adding sort_values makes output more useful.",
    timeLimit: 300,
  },
  {
    id: 'python-2',
    topic: 'python',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'Handling Missing Data',
    description:
      'You have a time-series DataFrame with daily temperatures. Some days are missing values. Which approach is most appropriate?',
    options: [
      "Always use dropna() to remove all rows with NaN — clean data is essential",
      "Use fillna(method='ffill') to forward-fill — carry last known temperature forward for short gaps, then flag large gaps",
      'Replace all NaN with the global mean — simple and unbiased',
      'Missing values in time-series are always acceptable — never fill them',
    ],
    correctAnswer:
      "Use fillna(method='ffill') to forward-fill — carry last known temperature forward for short gaps, then flag large gaps",
    hints: [
      'Dropping rows removes valid data and creates discontinuities in time-series',
      "For time-series, temporal proximity matters — yesterday's temperature is better than the global mean",
      "But long gaps shouldn't be filled — they indicate data problems worth flagging",
    ],
    tags: ['missing-data', 'fillna', 'time-series'],
    idealAnswer:
      "Use fillna(method='ffill') to forward-fill — carry last known temperature forward for short gaps, then flag large gaps",
    explanation:
      'Time-series imputation: forward-fill (ffill) uses temporal proximity — yesterday\'s temperature is a better estimate than the global mean. But flag gaps > N days as data quality issues. dropna() creates discontinuities. Global mean ignores seasonality. Context determines the best strategy.',
    timeLimit: 180,
  },
  {
    id: 'python-3',
    topic: 'python',
    difficulty: 'easy',
    type: 'code',
    language: 'python',
    title: 'pandas Merge Types',
    description:
      'Merge orders with customers to get customer name on each order. Show results for all 4 merge types and explain when each produces different row counts.',
    starterCode: `import pandas as pd

orders = pd.DataFrame({'order_id': [1,2,3,4], 'customer_id': [1,2,3,99], 'amount': [100,200,300,400]})
customers = pd.DataFrame({'customer_id': [1,2,3,4], 'name': ['Alice','Bob','Charlie','Diana']})

# customer_id 99 in orders has no customer
# customer_id 4 in customers has no orders

# Perform all 4 merges:
# inner, left, right, outer`,
    hints: [
      'inner: only matching rows in both tables',
      'left: all rows from left + matching from right (NaN for no match)',
      'right: all rows from right + matching from left',
      'outer: all rows from both (NaN where no match)',
    ],
    tags: ['pandas', 'merge', 'join-types'],
    idealAnswer: `inner = pd.merge(orders, customers, on='customer_id', how='inner')  # 3 rows
left = pd.merge(orders, customers, on='customer_id', how='left')   # 4 rows
right = pd.merge(orders, customers, on='customer_id', how='right')  # 4 rows
outer = pd.merge(orders, customers, on='customer_id', how='outer')  # 5 rows
print('inner:', len(inner), 'left:', len(left), 'right:', len(right), 'outer:', len(outer))`,
    explanation:
      'INNER: intersection (only matches). LEFT: all left rows + matching right (left join). RIGHT: all right rows + matching left. OUTER: union of both. For analytics: use LEFT JOIN to keep all facts with optional dimension attributes.',
    timeLimit: 360,
  },
  {
    id: 'python-4',
    topic: 'python',
    difficulty: 'hard',
    type: 'code',
    language: 'python',
    title: 'Window Functions with transform',
    description:
      "Calculate the running total of revenue per customer and each order's rank within its customer, preserving the original DataFrame shape.",
    starterCode: `import pandas as pd

orders = pd.DataFrame({
    'order_id': range(1, 11),
    'customer_id': [1,1,1,2,2,3,3,3,3,4],
    'order_date': pd.date_range('2024-01-01', periods=10),
    'revenue': [100, 200, 150, 300, 250, 50, 75, 100, 125, 400]
})

# Add columns:
# running_revenue: cumulative sum of revenue per customer (in date order)
# revenue_rank: rank of this order within the customer (1=highest)`,
    hints: [
      'Use groupby().transform() to get group-level calculations at original row level',
      'For cumulative sum: groupby().transform(lambda x: x.expanding().sum())',
      "For rank: groupby()['revenue'].rank(ascending=False, method='dense')",
    ],
    tags: ['pandas', 'window-functions', 'transform'],
    idealAnswer: `orders = orders.sort_values(['customer_id', 'order_date'])
orders['running_revenue'] = orders.groupby('customer_id')['revenue'].transform(lambda x: x.cumsum())
orders['revenue_rank'] = orders.groupby('customer_id')['revenue'].rank(ascending=False, method='dense').astype(int)
print(orders)`,
    explanation:
      "transform() applies a function to each group and returns a Series with the same index as the original DataFrame — no need to merge back. cumsum() gives running total. rank() within group replaces SQL's RANK() OVER (PARTITION BY customer ORDER BY revenue DESC).",
    timeLimit: 540,
  },
  {
    id: 'python-5',
    topic: 'python',
    difficulty: 'hard',
    type: 'code',
    language: 'python',
    title: 'dbt-core Python API',
    description:
      "Write Python code to programmatically run a specific dbt model and its tests using the dbt-core API.",
    starterCode: `# Run dbt model 'fct_orders' and its tests programmatically
import subprocess
import json

# Using subprocess approach (most reliable)
# Run the model
# Run its tests
# Parse the results`,
    hints: [
      "The most reliable approach is subprocess.run(['dbt', 'run', '--select', 'model_name'])",
      'dbt returns exit code 0 for success, non-zero for failure',
      'Parse target/run_results.json for detailed results',
    ],
    tags: ['dbt', 'python', 'automation'],
    idealAnswer: `import subprocess
import json
import os

def run_dbt_model(model_name: str, project_dir: str) -> dict:
    run_result = subprocess.run(
        ['dbt', 'run', '--select', model_name, '--profiles-dir', project_dir],
        cwd=project_dir, capture_output=True, text=True
    )
    test_result = subprocess.run(
        ['dbt', 'test', '--select', model_name, '--profiles-dir', project_dir],
        cwd=project_dir, capture_output=True, text=True
    )
    results_path = os.path.join(project_dir, 'target', 'run_results.json')
    with open(results_path) as f:
        results = json.load(f)
    return {
        'run_success': run_result.returncode == 0,
        'test_success': test_result.returncode == 0,
        'results': results
    }`,
    explanation:
      'dbt provides a Python API (dbt.cli.main) but subprocess is more stable across dbt versions. Key pattern: run model, run tests, parse target/run_results.json. Exit code 0 = success. This pattern works in Airflow, Prefect, and custom orchestrators.',
    timeLimit: 600,
  },
  {
    id: 'python-6',
    topic: 'python',
    difficulty: 'medium',
    type: 'scenario',
    title: 'CSV Data Type Inference Issues',
    description:
      "You get this error: 'ValueError: could not convert string to float: 1,234.56'. What is wrong and how do you fix it? The CSV has European number formatting.",
    hints: [
      'European locales use comma as thousands separator: 1,234.56 = 1234.56',
      'pandas read_csv has a thousands parameter for this',
      'Also watch for European decimal separator: 1.234,56 uses period as thousands and comma as decimal',
    ],
    tags: ['pandas', 'csv', 'data-types'],
    idealAnswer:
      "Problem: European number format uses comma as thousands separator (1,234.56) which pandas cannot parse as float by default. Fix: pd.read_csv('file.csv', thousands=',') strips commas from numbers. For European format with comma as decimal: pd.read_csv('file.csv', decimal=',', thousands='.'). Also common: df['amount'] = df['amount'].str.replace(',', '').astype(float). Always inspect raw data with df.dtypes and df.head() after loading.",
    explanation:
      'CSV number format issues are extremely common with European data sources. The thousands and decimal parameters in read_csv handle locale-specific formatting. Always validate dtypes after loading and spot-check values that look wrong.',
    timeLimit: 300,
  },
  {
    id: 'python-7',
    topic: 'python',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'Vectorization vs apply vs Loop',
    description:
      "You need to multiply 'price' column by 'quantity' column for 10 million rows. Rank these approaches by performance (fastest first):",
    options: [
      'Loop > apply > vectorized — loops are most controllable',
      "vectorized (df['price'] * df['quantity']) > apply > loop — vectorized operations use optimised NumPy",
      'apply > vectorized > loop — apply parallelises automatically',
      'All three are equivalent — pandas optimises all approaches',
    ],
    correctAnswer:
      "vectorized (df['price'] * df['quantity']) > apply > loop — vectorized operations use optimised NumPy",
    hints: [
      'pandas operations on entire columns use NumPy under the hood',
      'apply() uses Python-level iteration — similar to a loop but with overhead',
      'Vectorized ops on 10M rows take milliseconds; loops take minutes',
    ],
    tags: ['performance', 'vectorization', 'pandas'],
    idealAnswer:
      "vectorized (df['price'] * df['quantity']) > apply > loop — vectorized operations use optimised NumPy",
    explanation:
      'Vectorized (df.col1 * df.col2): fastest — operates on entire arrays using optimised NumPy C code. apply(lambda row: ...): Python-level iteration, 10-100x slower than vectorized. Loop (for i in df.iterrows()): slowest — pure Python, avoid on large DataFrames. Rule: if it can be vectorized, vectorize it.',
    timeLimit: 180,
  },
  {
    id: 'python-8',
    topic: 'python',
    difficulty: 'easy',
    type: 'multiple_choice',
    title: 'Parquet vs CSV',
    description:
      'When should you choose Parquet format over CSV for storing analytical data?',
    options: [
      "Always use CSV — it's human-readable and universally compatible",
      'Use Parquet when you need: columnar storage for fast aggregations, compression (5-10x smaller), schema enforcement, and compatibility with Spark/dbt/pandas at scale',
      'Parquet is only useful for files over 10GB — CSV is fine for smaller files',
      'Parquet requires special software — CSV is always the safer choice',
    ],
    correctAnswer:
      'Use Parquet when you need: columnar storage for fast aggregations, compression (5-10x smaller), schema enforcement, and compatibility with Spark/dbt/pandas at scale',
    hints: [
      'Parquet stores data column-by-column, CSV stores row-by-row',
      'Columnar storage means reading only the columns you need',
      'Parquet preserves data types; CSV is always strings until parsed',
    ],
    tags: ['parquet', 'csv', 'file-formats'],
    idealAnswer:
      'Use Parquet when you need: columnar storage for fast aggregations, compression (5-10x smaller), schema enforcement, and compatibility with Spark/dbt/pandas at scale',
    explanation:
      'Parquet: columnar (read only needed columns), compressed (5-10x vs CSV), schema-enforced (data types preserved), splittable (parallel reads). Use for analytical workloads, data lakes, dbt seeds at scale. CSV: use for small files, human-readable needs, or when compatibility is critical.',
    timeLimit: 150,
  },
  {
    id: 'python-9',
    topic: 'python',
    difficulty: 'medium',
    type: 'code',
    language: 'python',
    title: 'Data Profiling Function',
    description:
      'Write a data_profile() function that returns null count, null percentage, unique count, min, max, and mean for each column in a DataFrame.',
    starterCode: `import pandas as pd
import numpy as np

def data_profile(df: pd.DataFrame) -> pd.DataFrame:
    """Return a profile DataFrame with stats for each column."""
    # Build profile for each column
    pass

# Test it
df = pd.DataFrame({'a': [1,2,None,4,5], 'b': ['x','y','y',None,'z'], 'c': [1.1,2.2,3.3,4.4,5.5]})
print(data_profile(df))`,
    hints: [
      'Build a dict of stats per column, then pd.DataFrame(stats_list)',
      'For numeric columns: df[col].min(), max(), mean()',
      'For non-numeric: min/max still work (alphabetical), mean returns NaN',
    ],
    tags: ['data-profiling', 'pandas', 'data-quality'],
    idealAnswer: `def data_profile(df: pd.DataFrame) -> pd.DataFrame:
    stats = []
    for col in df.columns:
        null_count = df[col].isna().sum()
        stats.append({
            'column': col,
            'dtype': str(df[col].dtype),
            'null_count': null_count,
            'null_pct': round(null_count / len(df) * 100, 2),
            'unique_count': df[col].nunique(),
            'min': df[col].min() if not df[col].empty else None,
            'max': df[col].max() if not df[col].empty else None,
            'mean': round(df[col].mean(), 4) if pd.api.types.is_numeric_dtype(df[col]) else None
        })
    return pd.DataFrame(stats).set_index('column')`,
    explanation:
      'Data profiling is a fundamental AE skill. Key stats: null rate (data quality indicator), unique count (cardinality for join keys), min/max (range validation), mean (sanity check for numeric). Extend with: standard deviation, most common values, sample values.',
    timeLimit: 420,
  },
  {
    id: 'python-10',
    topic: 'python',
    difficulty: 'medium',
    type: 'multiple_choice',
    title: 'pivot_table vs groupby',
    description:
      'When should you use pandas pivot_table instead of groupby for data analysis?',
    options: [
      'pivot_table is always better — it handles edge cases automatically',
      'Use pivot_table when you need a 2D cross-tabulation (rows=one dimension, columns=another dimension) and want to see data as a matrix',
      'groupby is deprecated — always use pivot_table',
      'pivot_table only works with numeric data — use groupby for strings',
    ],
    correctAnswer:
      'Use pivot_table when you need a 2D cross-tabulation (rows=one dimension, columns=another dimension) and want to see data as a matrix',
    hints: [
      'pivot_table produces a spreadsheet-like matrix layout',
      'groupby produces a long-format DataFrame',
      'Which is easier to read: long format or wide matrix for comparing regions vs months?',
    ],
    tags: ['pivot-table', 'groupby', 'pandas'],
    idealAnswer:
      'Use pivot_table when you need a 2D cross-tabulation (rows=one dimension, columns=another dimension) and want to see data as a matrix',
    explanation:
      "groupby gives long format (one row per group). pivot_table gives wide format matrix (rows=one dim, columns=another). Use pivot_table for cross-tabs: df.pivot_table(values='revenue', index='region', columns='month', aggfunc='sum'). Both handle aggregation but pivot_table auto-creates the matrix layout. Use groupby for further processing; pivot_table for reporting.",
    timeLimit: 180,
  },
]
