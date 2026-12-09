---
previousPath: extend/lists/list-controller.md#configuring-the-list-behavior
subtitle: Controller Configuration
---
# config_list.yaml

The configuration file referred in the `$listConfig` property is defined in YAML format. The file should be placed into the controller's [views directory](../../backend/panel/controllers.md). Below is an example of a typical list behavior configuration file.

```yaml
# config_list.yaml
title: Blog Posts
list: ~/plugins/acme/blog/models/post/columns.yaml
modelClass: Acme\Blog\Models\Post
recordUrl: acme/blog/posts/update/:id
```

The following properties are required in the list configuration file.

Property | Description
------------- | -------------
**title** | a title for this list.
**list** | a configuration array or reference to a list column definition file, see [list columns](../list-columns.md).
**modelClass** | a model class name, the list data is loaded from this model.

The configuration properties listed below are optional.

Property | Description
------------- | -------------
**filter** | filter configuration, see [list filters](../../backend/lists/filters.md).
**recordUrl** | link each list record to another page. Eg: **users/update:id**. The `:id` part is replaced with the record identifier. This allows you to link the list behavior and the [form behavior](../../backend/forms/form-controller.md).
**recordOnClick** | custom JavaScript code to execute when clicking on a record.
**noRecordsMessage** | a message to display when no records are found, can refer to a [localization string](../../backend/localization/backend.md).
**deleteMessage** | a message to display when records are bulk deleted, can refer to a [localization string](../../backend/localization/backend.md).
**noRecordsDeletedMessage** | a message to display when a bulk delete action is triggered, but no records were deleted, can refer to a [localization string](../../backend/localization/backend.md).
**recordsPerPage** | records to display per page, use 0 for no pages. Default: `0`
**perPageOptions** | options for number of items per page. Default: `[20, 40, 80, 100, 120]`
**showPageNumbers** | displays page numbers with pagination. Disable this to improve list performance when working with large tables. Default: `true`
**toolbar** | reference to a Toolbar Widget configuration file, or an array with configuration (see below).
**showSorting** | displays the sorting link on each column. Default: `true`
**defaultSort** | sets a default sorting column and direction when user preference is not defined. Supports a string or an array with keys `column` and `direction`. The direction can be `asc` for ascending (default) or `desc` for descending order.
**showCheckboxes** | displays checkboxes next to each record. Default: `false`.
**showSetup** | displays the list column set up button. Default: `false`.
**structure** | enables a structured list, see the [sorting records article](../../backend/lists/sorting.md) for more details.
**customViewPath** | specify a custom view path to override partials used by the list, optional.
**customPageName** | specify a custom variable name to use in the page URL for paginated records. Set to `false` to disable storing the page number in the URL. Default: `page`.

## Adding a Toolbar

To include a toolbar with the list, add the following configuration to the list configuration YAML file:

```yaml
toolbar:
    buttons: list_toolbar
    search:
        prompt: Find records
```

The toolbar configuration allows:

Property | Description
------------- | -------------
**buttons** | a reference to a controller partial file with the toolbar buttons, eg: **_list_toolbar.php**, or the [toolbar button definitions](#toolbar-button-definitions) as an array or a YAML file.
**search** | reference to a Search Widget configuration file, or an array with configuration.

The search configuration supports the following properties:

Property | Description
------------- | -------------
**prompt** | a placeholder to display when there is no active search, can refer to a [localization string](../../backend/localization/backend.md).
**mode** | defines the search strategy to either contain all words, any word or exact phrase. Supported options: `all`, `any`, `exact`. Default: `all`.
**scope** | specifies a [model query scope](../../backend/data/model-queries.md) method defined in the **list model** to apply to the search query. The first argument will contain the query object (as per a regular scope method), the second will contain the search term, and the third will be an array of the columns to be searched.
**searchOnEnter** | setting this to true will make the search widget wait for the Enter key to be pressed before it starts searching (the default behavior is that it starts searching automatically after someone enters something into the search field and then pauses for a short moment).  Default: `false`.

### Toolbar Button Definitions

The `buttons` property can define the toolbar buttons in YAML, in place of a partial. Supply the definitions as an array, or reference a YAML file that defines them in a `buttons` property. Reference the file with an absolute path, such as one starting with `$`, since a plain name refers to a controller partial.

```yaml
toolbar:
    buttons: $/acme/blog/controllers/posts/list_toolbar.yaml
    search:
        prompt: Find records
```

```yaml
# list_toolbar.yaml
buttons:
    create:
        label: New Post
        icon: ph ph-plus
        type: primary
        url: acme/blog/posts/create
    delete:
        label: Delete Selected
        icon: ph ph-trash
        handler: onDelete
        confirm: Delete the selected posts?
        checked: true
```

The following properties are supported for each button.

Property | Description
------------- | -------------
**label** | text to display on the button.
**icon** | icon CSS class for the button, e.g. `ph ph-plus`.
**type** | the button style. Supported values: `default`, `primary`, `secondary`, `danger`, `success`, `warning`, `info`. Default: `default`.
**outline** | uses the outline variant of the style. Default: `false`
**url** | makes the button a link to a backend URL.
**handler** | makes the button call an AJAX handler.
**popup** | used with `handler`, opens the handler response in a popup. Default: `false`
**confirm** | a confirmation message to show before the request is sent.
**requestData** | an array of data to send with the request.
**checked** | links the button to the list checkboxes, disabled until rows are checked and sending their values with the request as `checked`. Set to `single` to require exactly one checked row. Default: `false`
**items** | button definitions to display in a dropdown menu.
**group** | used with `items`, displays the items side by side as a button group. Default: `false`
**header** | displays a menu item as a heading for the items below it.
**partial** | renders a controller partial in place of the button, which receives the definition as `$button`.
**align** | set to `end` to place the button at the end of the toolbar.
**hotkey** | a key combination that clicks the button, e.g. `shift+n`.
**attributes** | an array of HTML attributes to add to the button.
**visible** | set to `false` to hide the button, or to the name of a controller method that returns a boolean. Default: `true`
**disabled** | disables the button, set to `true` or to the name of a controller method. Default: `false`
**active** | marks the button as pressed, or a menu item with a check, set to `true` or to the name of a controller method. Default: `false`
**permissions** | the [permissions](../../backend/panel/permissions.md) that the current backend user must have to see the button. Supports either a string for a single permission or an array of permissions of which only one is needed to grant access.

A button with `items` opens a dropdown menu, and when it also has a `url` or `handler` of its own, it becomes a split button, where the caret opens the menu. Items take the same properties as buttons and may contain their own `items` to open a submenu. Set an entry to the word `divider` to draw a line between buttons or menu items.

```yaml
buttons:
    actions:
        label: Actions
        checked: true
        items:
            publish:
                label: Publish
                handler: onPublishPosts
            deleteDivider: divider
            delete:
                label: Delete
                type: danger
                handler: onDelete
                confirm: Delete the selected posts?
```

The same button definitions are used by the [actions list column](../list-columns/actions.md) to display a menu on each row.

### Toolbar Partial

The toolbar buttons partial referred above should contain the toolbar control definition with some buttons. The partial could also contain a [scoreboard control](https://octobercms.com/docs/ui/scoreboard) with charts. Example of a toolbar partial with the **New Post** button referring to the **create** action provided by the [form behavior](../../backend/forms/form-controller.md):

```php
<div data-control="toolbar">
    <a href="<?= Backend::url('acme/blog/posts/create') ?>"
        class="btn btn-primary">
        <i class="ph ph-plus"></i>
        New Post
    </a>
</div>
```

When using list checkboxes, you may toggle a button's enabled state with the `data-list-checked-trigger` attribute.

```php
<button
    type="button"
    class="btn btn-primary"
    data-list-checked-trigger>
    Delete Selected
</button>
```

You may also pass the checked values to an AJAX request using the `data-list-checked-request` attribute.

```php
<button
    type="button"
    class="btn btn-primary"
    data-request="onDelete"
    data-list-checked-request>
    Delete Selected
</button>
```

## Filtering the List

To filter a list by user defined input, add the following list configuration to the YAML file:

```yaml
filter: $/acme/blog/models/post/scopes.yaml
```

The **filter** property should make reference to a [filter configuration file](../../backend/lists/filters.md) path or supply an array with the configuration.
