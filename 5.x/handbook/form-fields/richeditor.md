---
previousPath: element/form/widget-richeditor.md
subtitle: Form Field
shortname: Rich Editor / WYSIWYG
---
# Rich Editor / WYSIWYG Field

`richeditor` - renders a visual editor for rich formatted text, also known as a WYSIWYG editor, built on [Tiptap](https://tiptap.dev). The content is saved as HTML.

```yaml
html_content:
    type: richeditor
    label: Contents
```

The following [field properties](../form-fields.md) are supported and commonly used.

Property | Description
------------- | -------------
**label** | a name when displaying the form field to the user.
**default** | specifies a default string value, optional.
**comment** | places a descriptive comment below the field.
**toolbar** | reference a named toolbar definition by its code. Example: `shop-content`
**toolbarButtons** | buttons to show on the editor toolbar. Example: `bold\|italic`
**size** | specifies a field size for fields that use it, for example, the textarea field. Options: `tiny`, `small`, `large`, `huge`, `giant`.
**showMargins** | set to `true` to include resizable document margins. Default: `false`.
**useLineBreaks** | uses line breaks instead of paragraph wrappers for each new line. Default `false`.
**editorOptions** | custom editor options as an array, see [advanced editor options](#advanced-editor-options).

You may specify how large the field size should be with the `size` property.

```yaml
html_content:
    type: richeditor
    label: Contents
    size: huge
```

Use the `toolbarButtons` property to specify custom buttons.

```yaml
html_content:
    type: richeditor
    label: Contents
    toolbarButtons: bold|italic|underline
```

The double-pipe `||` character can be used to include a separator with the buttons.

```yaml
toolbarButtons: bold|italic|underline||insertPageLink||undo|redo||clearFormatting
```

The available toolbar buttons are:

<div class="content-list" markdown="1">

- fullscreen
- bold
- italic
- underline
- strikeThrough
- subscript
- superscript
- fontFamily
- fontSize
- color
- emoticons
- inlineStyle
- paragraphStyle
- paragraphFormat
- align
- formatOL
- formatUL
- outdent
- indent
- quote
- insertHR
- insertLink
- insertPageLink
- insertImage
- insertVideo
- insertAudio
- insertFile
- insertTable
- insertSnippet
- undo
- redo
- clearFormatting
- selectAll
- html

</div>

::: tip
When the buttons are supplied as a list, such as a YAML array or the buttons of a toolbar definition, a `|` entry inserts a vertical separator line in the toolbar.
:::

## Toolbar Definitions

Toolbar definitions are named button configurations that can be shared by many rich editor fields and managed visually in the **Settings → Editor Settings → Toolbar Buttons** area. Each definition has a unique code, a label and a description explaining where it is used. Definitions are edited with a visual builder by dragging buttons between the toolbar and the available buttons palette.

The following definitions are included by default.

Code | Description
------------- | -------------
**default** | used by rich editors without a specific toolbar.
**minimal** | a compact toolbar for simple content.
**full** | every available button.

Use the `toolbar` property to reference a definition from a rich editor field. The same code can be shared by any number of fields, and updating the definition updates every field that references it.

```yaml
description:
    type: richeditor
    toolbar: shop-content
```

A definition with no buttons inherits the default toolbar. This makes it possible to give an area of the admin panel its own toolbar code without prescribing any buttons, the fields simply follow the default toolbar until the definition is customized. The visual builder displays the inherited buttons for empty definitions, and modifying them makes the definition independent from the default toolbar. Definitions that have been changed from their registered configuration display as modified, along with a **Reset to Default** option to restore them.

Administrators may also create their own definitions with new codes using the **Create Toolbar** button, which can then be referenced from form fields and blueprints in the same way.

### Registering a Toolbar Definition

Plugins register toolbar definitions using the `registerRichEditorToolbars` method of the [plugin registration file](../../backend/plugins/introduction.md). Each definition supplies a label and a description, along with an optional button list.

```php
public function registerRichEditorToolbars()
{
    return [
        'shop-content' => [
            'label' => 'Shop Content',
            'description' => 'Used by shop product and category descriptions.',
        ],
    ];
}
```

The definition above contains no buttons, so it inherits the default toolbar until an administrator customizes it. Specify the `buttons` value as a comma separated list to register an opinionated button set, which also acts as the baseline for the **Reset to Default** feature.

```php
public function registerRichEditorToolbars()
{
    return [
        'shop-content' => [
            'label' => 'Shop Content',
            'description' => 'Used by shop product and category descriptions.',
            'buttons' => 'paragraphFormat, bold, italic, |, insertImage, insertPageLink, html',
        ],
    ];
}
```

Registered definitions appear in the settings area automatically, where administrators can review and customize them. [Custom buttons](#registering-a-custom-button) registered in JavaScript can be included in a definition by their registered name.

## Toolbar Precedence

The toolbar button list is resolved for each editor from the first available source.

1. The field `toolbarButtons` property, used exactly as written.
2. The field `toolbar` property, resolved to its toolbar definition.
3. The **default** toolbar definition, when it has been customized.
4. The built-in default button list.

Custom buttons registered with a `toolbar` placement (see below) are added to the default toolbar automatically, and the default definition in the settings area displays them in place. Modifying the default toolbar stores the visible buttons exactly, making the placed buttons real entries that can be moved or removed. Every other source is used verbatim, so include the custom button name in the toolbar definition to display it there.

## Registering a Custom Button

Custom toolbar buttons are registered in JavaScript using the `oc.richEditor.registerButton` function. The API is available on every backend page, even when no rich editor is present.

```js
oc.richEditor.registerButton('insertCustomThing', {
    label: 'Insert Something',
    icon: 'icon-star',
    toolbar: 'end',
    undo: true,
    focus: true,
    onClick: function(editor) {
        editor.insertHtml('<strong>My Custom Thing!</strong>');
    }
});
```

Register the JavaScript globally on every backend page, so the button is available to every rich editor surface, including the form widget and the CMS editor.

```php
Event::listen('backend.page.beforeDisplay', function($controller) {
    $controller->addJs('/plugins/october/test/assets/js/custom-button.js');
});
```

::: warning
Call `registerButton` at the top level of your script, plain and module scripts both work. Do not wrap the call in `oc.pageReady()`. Registration must complete before the first editor on the page initializes, which is guaranteed for any script included in the page.
:::

The following properties are supported by the button definition.

Property | Description
------------- | -------------
**label** | the button tooltip and accessible label.
**icon** | an icon class name, for example `icon-star`, or custom markup as `{ html: '<svg>...</svg>' }`.
**toolbar** | where to place the button: `start`, `end`, `{ before: 'name' }` or `{ after: 'name' }`. Omit to register the command without placing it.
**separator** | inserts a separator line next to the button: `before`, `after` or `both`.
**undo** | records an undo step after the button action. Default: `false`.
**focus** | focuses the editor before the button action. Default: `true`.
**onClick** | function called when the button is clicked, receives the editor instance.

### The Editor Instance

The `onClick` function receives an editor object with the following methods. Use these methods to change the content, since the editor keeps the document as a structured model.

Method | Description
------------- | -------------
**insertHtml(html)** | inserts HTML at the cursor position.
**insertElement(element)** | inserts a DOM element or jQuery object.
**insertUiBlock(node)** | inserts a non-editable block element.
**getContent()** / **setContent(html)** | reads or replaces the document contents.
**saveSelection()** / **restoreSelection()** | preserves the selection around popups or dialogs.
**focus()** | focuses the editing surface.
**saveUndoStep()** | records an undo checkpoint.
**engine** | the editor engine name, `tiptap`.
**native** | the [Tiptap editor](https://tiptap.dev/docs/editor/api/editor) instance, for advanced use.

::: tip
Buttons registered with the previous `oc.richEditorRegisterButton` function continue to work when their callback inserts content with `this.html.insert`. Other methods of the previous editor are no longer available, so these buttons should be updated to use `oc.richEditor.registerButton` and the editor object methods.
:::

### Trigger a Modal from a Custom Button

Use the `oc.popup` JavaScript function to open a modal window.

```js
oc.popup({
    handler: 'onLoadPopup'
});
```

Use the `backend.ajax.beforeRunHandler` to register a global AJAX handler. The `makePartial` method can be called to render a partial with the modal contents inside.

```php
Event::listen('backend.ajax.beforeRunHandler', function ($controller, $handler) {
    if ($handler === 'onLoadPopup') {
        return $controller->makePartial('~/path/to/my/partials/_popup_form.php');
    }
});
```

## Advanced Editor Options

Use the `editorOptions` property to customize the editor. The following example inserts new images on the left and turns off image resizing.

```yaml
html_content:
    type: richeditor
    editorOptions:
        imageDefaultAlign: left
        imageResize: false
```

Several options are set for every rich editor from the **Settings → Editor Settings** area, including the paragraph formats, the style classes and the allowed HTML. Options defined on the field take priority over these settings. Options that are not listed below are ignored.

Option | Description
------------- | -------------
**paragraphFormat** | the paragraph formats, as keys (`N`, `H1` to `H6`, `PRE`) mapped to labels. Default: from Editor Settings.
**paragraphStyles** | paragraph CSS classes mapped to labels. Default: from Editor Settings.
**inlineStyles** | text CSS classes mapped to labels. Default: from Editor Settings.
**linkStyles** | link CSS classes mapped to labels. Default: from Editor Settings.
**imageStyles** | image CSS classes mapped to labels. Default: from Editor Settings.
**tableStyles** | table CSS classes mapped to labels. Default: from Editor Settings.
**tableCellStyles** | table cell CSS classes mapped to labels. Default: from Editor Settings.
**imageDefaultAlign** | where new images are placed: `left`, `center` or `right`. Default: `center`.
**imageResize** | allows images to be resized by dragging their handles. Default: `true`.
**imageAlignClasses** | the CSS classes for each image alignment, keyed by `left`, `center` and `right`.
**fontFamily** | CSS font stacks mapped to labels, offered by the `fontFamily` button.
**fontSize** | the sizes in pixels offered by the `fontSize` button.
**colors** | the hex colors offered by the `color` button.
**emoticons** | the emoji offered by the `emoticons` button.
**linkProtocols** | extra URL schemes allowed in links, in addition to the web, mail and phone schemes. Default: `['october']`, used by page links.
**allowTags** | tags kept as written in HTML that the editor has no tools for, such as `div` or `svg`, as an array or comma separated string. Default: from Editor Settings.
**allowAttrs** | attributes kept on any element, where a name ending in `*` matches a prefix, such as `data-*`. Default: from Editor Settings, or every attribute when that setting is empty.
**allowEmptyTags** | tags or `.class` names kept when they are empty, such as icon elements. Default: from Editor Settings.
**noWrapTags** | tags whose content is kept without a paragraph around it. Default: from Editor Settings.
**removeTags** | tags removed along with their contents before the content loads. Default: from Editor Settings.

::: tip
Setting `linkProtocols` on a field replaces the default, so include `october` in the list to keep page links working.
:::

## Media and Uploads

The image, video, audio and file buttons insert files from the media library, and files uploaded from the editor are stored in the media library. These features are available to administrators with access to the media library.

## Upgrading from Froala

Previous versions used the Froala editor, which has been replaced. Content saved by the previous editor opens as before, with the following differences.

- Image alignment and file link classes are saved with an `oc-` prefix, such as `oc-fil`, `oc-dib` and `oc-file`, in place of `fr-fil`, `fr-dib` and `fr-file`. The previous classes are converted when the content is opened in the editor, so themes that style the `fr-` classes should also style the `oc-` versions.
- The editing area uses the `rich-editor-content` CSS class in place of `fr-view`, and the custom styles from **Editor Settings** apply to it.
- Froala options in `editorOptions` are ignored, see the [supported options](#advanced-editor-options) above.
