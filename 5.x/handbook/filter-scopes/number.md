---
previousPath: element/filter/scope-number.md
subtitle: Filter Scope
shortname: Number
---
# Number Scope

`number` - filter using a numeric value using `exact`, `between`, `greater` and `lesser` condition logic.

```yaml
age:
    label: Age
    type: number
    conditions:
        greater: true
```

The following properties are available for the filter.

Property | Description
------------- | -------------
**default** | specifies a default value for the filter.
**conditions** | for each condition, set to `true` or `false` to make it available, or as a string, can be custom SQL statement for selected conditions. Default: `true`.
**modelScope** | applies a [model query scope](../../backend/data/model-queries.md) method to the filter query, can be a model method name or a static PHP class method (`Class::method`). The first argument will contain the model that the widget will be attaching its value to, i.e. the parent model.
**prefix** | text to display inside the inputs before the value, such as a currency symbol.
**suffix** | text to display inside the inputs after the value, such as a unit.
**prefixIcon** | icon CSS class to display inside the inputs before the value.
**suffixIcon** | icon CSS class to display inside the inputs after the value.
**format** | displays the numbers with thousands separators, as `true` or an array of `decimals`, `grouping` and `locale` options, in the same way as the [number field](../form-fields/number.md#formatting-numbers).

The `prefix` and `suffix` text is also displayed around the value in the filter chip, in the same way as [field adornments](../form-fields.md#field-adornments), and the chip displays the value using the `format` when it is set.

```yaml
price:
    label: Price
    type: number
    prefix: $
    format:
        decimals: 2
```

The following `conditions` are available for filtering.

Condition | Description
------------- | -------------
**exact** | is matching the exact number
**between** | is between two supplied numbers
**greater** | is greater than the supplied number
**lesser** | is less than the supplied number

You may set `default` value to set the default filter value.

```yaml
age:
    label: Age
    type: number
    default: 14
```

You may pass custom SQL to the conditions as a string where `:value`, `:min` and `:max` contain the filtered values.

```yaml
age:
    label: Age
    type: number
    conditions:
        greater: age >= :value
        between: age >= :min and age <= :max
```

## PHP Interface

You may define a custom `modelScope` in the model using the following example.

```yaml
age:
    label: Age
    type: number
    modelScope: numberFilter
```

The **scopeNumberFilter** method definition with values found in `$scope->value`, `$scope->min` and `$scope->max`.

```php
function scopeNumberFilter($query, $scope)
{
    if ($scope->condition === 'equals') {
        $query->where('age', $scope->value);
    }
    elseif ($scope->condition === 'between') {
        $query
            ->where('age', '>=', $scope->min)
            ->where('age', '<=', $scope->max);
    }
    elseif ($scope->condition === 'greater') {
        $query->where('age', '>=', $scope->value);
    }
    else {
        $query->where('age', '<=', $scope->value);
    }
}
```
