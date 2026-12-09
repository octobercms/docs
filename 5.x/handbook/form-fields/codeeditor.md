---
previousPath: element/form/widget-codeeditor.md
subtitle: Form Field
shortname: Code Editor
---
# Code Editor Field

`codeeditor` - renders a plaintext editor for formatted code or markup. Note the options may be inherited by the code editor preferences defined for the Administrator in the back-end.

```yaml
css_content:
    type: codeeditor
    size: huge
    language: html
```

The following [field properties](../form-fields.md) are supported and commonly used.

Property | Description
------------- | -------------
**label** | a name when displaying the form field to the user.
**default** | specifies a default string value, optional.
**comment** | places a descriptive comment below the field.
**language** | code language, for example, php, css, javascript, html. Default: `php`.
**showGutter** | shows a gutter with line numbers. Default: `true`.
**showToolbar** | shows a toolbar above the editor with buttons for undo, redo, find, replace, format code, word wrap and fullscreen. Default: `false`.
**wordWrap** | breaks long lines on to a new line. Set to `true`, `fluid`, `40` or `80` to wrap at the respective column, or `false` to disable. Default: `fluid`.
**fontSize** | the text font size. Default: 12.
**theme** | the color theme: `vs`, `vs-dark`, `hc-black` or `hc-light`. Default: the color scheme from the administrator's preferences.
**useEmmet** | expands Emmet abbreviations in markup and stylesheets. Default: `true`.
