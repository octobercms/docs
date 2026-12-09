---
previousPath: element/form/field-password.md
subtitle: Form Field
shortname: Password
---
# Password Field

The `password` field renders a single line password field and is used for capturing sensitive values, like passwords.

```yaml
user_password:
    label: Password
    type: password
```

The following [field properties](../form-fields.md) are commonly used.

Property | Description
------------- | -------------
**title** | title for the form field.
**comment** | places a descriptive comment below the field.
**revealable** | displays a button inside the input that shows and hides the value. Default: `true`.
**prefixIcon** | an icon to display inside the input before the value, see [field adornments](../form-fields.md#field-adornments).

A password field includes a button at the end of the input that shows what was typed, and pressing it again hides the value. The button is disabled when the field is read-only or disabled, and is left out in preview mode. Set the `revealable` property to `false` to remove the button, for a field whose value should never be shown on screen.

```yaml
api_secret:
    label: API Secret
    type: password
    revealable: false
```

::: tip
Take a look at the [Sensitive form widget](./sensitive.md) for a field that can capture and display sensitive values.
:::
