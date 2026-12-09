---
subtitle: Form Field
shortname: Phone
---
# Phone Field

`phone` - renders a phone number input with a country picker, saving the number in the international E.164 format.

```yaml
mobile:
    label: Mobile
    type: phone
    defaultCountry: AU
```

The following [field properties](../form-fields.md) are supported and commonly used.

Property | Description
------------- | -------------
**label** | a name when displaying the form field to the user.
**comment** | places a descriptive comment below the field.
**defaultCountry** | the country for numbers entered without a country code, as a two letter code such as `AU`. Default: the region of the backend locale.
**countries** | limits the country picker to a list of two letter country codes. Default: every country.
**preferredCountries** | a list of two letter country codes to show at the top of the country picker.
**readOnly** | displays the number with the country picker locked, and still saves its value. Default: `false`
**disabled** | displays the number with the country picker locked, and leaves it out of the saved data. Default: `false`

## Entering a Number

The number is formatted as it is typed, following the numbering rules of its country, and is saved without spaces or punctuation in the E.164 format, such as `+61412345678`. A number entered without a country code belongs to the `defaultCountry`, so `0412 345 678` entered in Australia is saved as `+61412345678`. Typing a number that starts with `+` selects its country automatically, and a stored number is displayed in the format of its own country.

When `defaultCountry` is not set, the field uses the region of the backend locale, such as `BR` for `pt-br`, otherwise the region of the browser language.

When the field loses focus, a number with the wrong length for its country is marked as invalid. This check only covers the length of the number, so use [model validation](../../backend/services/validation-rules.md) for stricter rules, such as only accepting mobile numbers. An empty field is saved as `null`.

## Choosing the Countries

The country picker displays the flag and calling code of each country. The `countries` property limits the list to a set of countries, and the `preferredCountries` property places some countries at the top of the list. The country of a stored number is always listed, so the number still displays correctly.

```yaml
office_phone:
    label: Office Phone
    type: phone
    defaultCountry: AU
    countries: [AU, NZ, GB, US, CA]
    preferredCountries: [AU, NZ]
```

## Preview Mode

In preview mode, the number is displayed as a link that calls the number, using the national format when it belongs to the default country and the international format otherwise.
