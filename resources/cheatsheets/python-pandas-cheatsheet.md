# Pandas Cheat Sheet

Quick reference for common pandas operations in data analysis.

---

## 📥 Loading Data

```python
import pandas as pd

# From CSV
df = pd.read_csv('file.csv')

# From Excel
df = pd.read_excel('file.xlsx', sheet_name='Sheet1')

# From dictionary
df = pd.DataFrame({'col1': [1, 2], 'col2': [3, 4]})
```

## 👀 Viewing Data

```python
df.head()         # First 5 rows
df.tail()         # Last 5 rows
df.shape          # (rows, columns)
df.info()         # Data types and memory
df.describe()     # Summary statistics
df.columns        # Column names
df.dtypes         # Data types
```

## 🔍 Selecting Data

```python
# Single column (returns Series)
df['column_name']
df.column_name

# Multiple columns (returns DataFrame)
df[['col1', 'col2']]

# Rows by index
df.loc[0]              # By label
df.iloc[0]             # By position
df.loc[0:5]            # Range by label
df.iloc[0:5]           # Range by position

# Rows and columns
df.loc[0:5, ['col1', 'col2']]
df.iloc[0:5, 0:2]
```

## 🎯 Filtering Data

```python
# Single condition
df[df['age'] > 30]

# Multiple conditions
df[(df['age'] > 30) & (df['salary'] > 50000)]
df[(df['dept'] == 'Sales') | (df['dept'] == 'Marketing')]

# Using isin
df[df['city'].isin(['NYC', 'LA', 'Chicago'])]

# Using query
df.query('age > 30 and salary > 50000')
```

## 🔧 Data Cleaning

```python
# Missing values
df.isnull().sum()              # Count nulls
df.dropna()                    # Drop rows with nulls
df.fillna(0)                   # Fill with value
df.fillna(df.mean())           # Fill with mean

# Duplicates
df.duplicated().sum()          # Count duplicates
df.drop_duplicates()           # Remove duplicates

# Rename columns
df.rename(columns={'old': 'new'})

# Change data type
df['col'] = df['col'].astype('int')
df['date'] = pd.to_datetime(df['date'])
```

## 📊 Aggregations

```python
# Basic stats
df['col'].mean()
df['col'].median()
df['col'].std()
df['col'].min()
df['col'].max()
df['col'].sum()
df['col'].count()
df['col'].value_counts()

# Group by
df.groupby('category')['value'].mean()
df.groupby(['cat1', 'cat2']).agg({
    'value1': 'sum',
    'value2': 'mean'
})
```

## ➕ Creating Columns

```python
# Direct assignment
df['new_col'] = df['col1'] + df['col2']

# Conditional
df['category'] = df['value'].apply(lambda x: 'High' if x > 100 else 'Low')

# Using np.where
import numpy as np
df['flag'] = np.where(df['score'] >= 50, 'Pass', 'Fail')
```

## 🔗 Merging Data

```python
# Merge (like SQL JOIN)
pd.merge(df1, df2, on='key')
pd.merge(df1, df2, left_on='key1', right_on='key2', how='left')
# how: 'inner', 'left', 'right', 'outer'

# Concat (stack)
pd.concat([df1, df2])                    # Vertical
pd.concat([df1, df2], axis=1)            # Horizontal
```

## 📝 Sorting

```python
df.sort_values('column')                  # Ascending
df.sort_values('column', ascending=False) # Descending
df.sort_values(['col1', 'col2'])          # Multiple columns
df.sort_index()                           # By index
```

## 💾 Saving Data

```python
df.to_csv('output.csv', index=False)
df.to_excel('output.xlsx', index=False)
df.to_json('output.json')
```

---

## 🚀 Pro Tips

1. **Chain operations** for cleaner code:
   ```python
   result = (df
       .query('age > 25')
       .groupby('department')['salary']
       .mean()
       .sort_values(ascending=False))
   ```

2. **Use `.copy()`** when creating subsets to avoid warnings:
   ```python
   subset = df[df['age'] > 30].copy()
   ```

3. **Check memory usage**:
   ```python
   df.memory_usage(deep=True)
   ```

4. **Optimize data types** for large datasets:
   ```python
   df['category'] = df['category'].astype('category')
   ```

---

*DLP Resources | v1.0*

