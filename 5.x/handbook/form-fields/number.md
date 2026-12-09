---
previousPath: element/form/field-number.md
subtitle: Form Field
shortname: Number
---
# Number Field

The `number` field renders a single line text box that takes numbers only. Other characters are dropped as they are typed, a comma is read as the decimal point, and the up and down arrow keys step the value. The value is saved as the digits typed, such as `12.50`, and an empty field is saved as `null`.

```yaml
your_age:
    label: Your Age
    type: number
```

The following [field properties](../form-fields.md) are supported and commonly used.

Property | Description
------------- | -------------
**label** | a name when displaying the form field to the user.
**default** | specifies a default string value, optional.
**comment** | places a descriptive comment below the field.
**min** | the lowest value, applied when the field loses focus. Default: `null`.
**max** | the highest value, applied when the field loses focus. Default: `null`.
**step** | the amount the arrow keys add or take away. Default: `1`.
**format** | displays the number with thousands separators while the plain number is saved, see [formatting numbers](#formatting-numbers).
**prefix** / **suffix** | text to display inside the input around the value, such as a currency symbol or unit, see [field adornments](../form-fields.md#field-adornments).

You may use the `min` and `max` properties to constrain the input by minimum and maximum values. The following holds the value between 1 and 100 when the field loses focus, and a minus sign cannot be typed when `min` is zero or more.

```yaml
your_age:
    label: Your Age
    type: number
    min: 1
    max: 100
```

Use the `step` property to control the increments that the up and down arrow keys increase or decrease the number by, this value defaults to **1**. A whole number step also opens the whole number keypad on mobile devices.

```yaml
your_age:
    label: Your Age
    type: number
    step: 10
```

## Formatting Numbers

Use the `format` property to display the number with thousands separators, while the field saves the plain number. For example, `1,250,000.00` is saved as `1250000.00`. Set the property to `true` to group the digits and keep the decimals as typed.

```yaml
price:
    label: Price
    type: number
    format: true
```

The property also accepts an array of options.

Option | Description
------------- | -------------
**decimals** | the number of decimal places, padded or rounded when the field loses focus.
**grouping** | set to `false` to leave out the thousands separators. Default: `true`.
**locale** | the locale used for the separators, such as `de`. Default: the application locale.

```yaml
price:
    label: Price
    type: number
    prefix: $
    format:
        decimals: 2
```

The separators appear as the number is typed. Rounding only affects the display, so a stored value of `999.995` displays as `1,000.00` with two decimals, and keeps its value unless the field is edited. Preview mode also displays the formatted number.

::: tip
The browser formats the number for every locale while it is edited. When the page first loads, the number is formatted on the server using the PHP `intl` extension, and only English locales are formatted when the extension is not installed.
:::

## Server-side Validation

If you would like to validate this field server-side on save to ensure that it is numeric. When working with tailor fields, use the `validation` property.

```yaml
your_age:
    label: Your Age
    type: number
    validation: numeric
```

When working with models, use the `$rules` property on your model, like so.

```php
public $rules = [
    'your_age' => ['numeric'],
];
```

For more information on model validation, please visit the [validation service article](../../backend/services/validation-rules.md#rule-numeric).
