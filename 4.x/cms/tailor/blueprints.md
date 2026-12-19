---
subtitle: The template structure for your website content.
---
# Blueprints

## Entry

An entry blueprint is the standard content structure used to define areas of your website. The content structures and entries can be organised in different ways as we describe in more detail here.

The `entry` type supports multiple entries and should be used when no other variant applies.

```yaml
handle: Team\Member
type: entry
name: Team Member

fields:
    name:
        label: First Name
        type: text
```

The following properties are supported by the entry blueprint.

Property | Description
-------- | -------------
**handle** | A meaningful and unique code to identify the entry.
**type** | The blueprint type which can be a variant of `entry`, `single`, `structure` or `stream`.
**name** | The label to display when working with this entry.
**fields** | form fields belonging to the group, see [backend form fields](../../element/form-fields.md).
**groups** | references a group of form fields placing the entry in group mode (see below).
**structure** | structure configuration supplied when using the `structure` type.
**drafts** | enables drafts for this entry. Default: `false`
**softDeletes** | enables soft deletion for this entry. Default: `true`
**multisite** | enables multisite for this entry, sync records between group, locale or all sites. Supported values: `true`, `false`, `sync`, `locale`, `all`. Default: `false`
**pagefinder** | includes blueprint type in the [pagefinder form widget](../../element/form/widget-pagefinder.md), supported values: `true`, `false`, `item`, `list` or array (see below). Default: `true`
**defaultSort** | used by the `entry` and `stream` types, sets a default sorting column and direction when user preference is not defined. Supports a string or an array with keys `column` and `direction`. The direction can be `asc` for ascending (default) or `desc` for descending order.
**customMessages** | customize the messages used in the user interface (see below).
**showExport** | displays a toolbar button for exporting records. Default: `true`.
**showImport** | displays a toolbar button for importing records. Default: `true`.
**modelClass** | replaces the PHP model class with a [custom model instance](./models.md).
**permissions** | customize the permission `code` and `label` registered for this blueprint (see below).

### Entry Variants

While an entry type has no specific behavior, there are also several variants that can be used for organizing content. The following types are variants of an entry.

- **entry** is a basic entry for common purposes.
- **single** is a single entry with dedicated fields, eg: Contact Us Page.
- **structure** is a defined structure of entries, eg: Documentation Pages.
- **stream** is a stream of time stamped entries, eg: Blog Posts.

#### Single Entries

The `single` type will force a single entry for each section definition. This is useful for one-off content, such as a Home page or Contact Us page. The following defines a **Homepage** section with a Welcome Message (`welcome_message`) text field.

```yaml
handle: Homepage
type: single
name: Homepage Content

fields:
    welcome_message:
        label: Welcome Message
        type: text
```

#### Structure Entries

The `structure` type allows multiple structured entries, allowing for parent-child relationships to exist. This is useful for nested content, such as a Documentation section. Entries of the type `structure` are sortable. Their sort order can be adjusted by dragging them in the list view. The following defines a **Documentation** tree section with an Article Content (`article_content`) markdown field.

```yaml
handle: Docs\Article
type: structure
name: Documentation Article

fields:
    content:
        label: Article Content
        type: markdown
```

By default structures support unlimited nesting, however, you may specify a maximum depth for the tree using `maxDepth` in the `structure` property. In the next example there can only be a top level and a second level.

```yaml
# ...
type: structure

structure:
    maxDepth: 2
    # ...
```

The following values are supported by the `structure` property.

Property | Description
-------- | -------------
**maxDepth** | Maximum depth for the structure. Default: `0` for unlimited.
**treeExpanded** | if tree nodes should be expanded by default. Default: `true`
**showReorder** | displays an interface for reordering records. Default: `true`
**showSorting** | allows sorting records, disables the structure when sorted. Default: `true`

#### Stream Entries

The `stream` type is used for time-based entries that are often listed in chronological order. This is useful for publishing recent activity, such as a Blog section. The following defines a **Blog** feed section with a Post Content (`content`) rich editor field.

```yaml
handle: Blog\Post
type: stream
name: Blog Post

fields:
    content:
        label: Post Content
        type: richeditor
```

The `defaultSort` property is used to set the default sorting column when the blueprint record is displayed as a list. This will be set to the published date by default.

```yaml
handle: Blog\Post
type: stream
name: Blog Post

defaultSort:
    column: title
    direction: asc
```

### Content Groups

All entries optionally support the ability to define multiple content groups for a section. For example, a blog section may have a regular post and a featured post, and these are two entry groups.

Entry groups are defined by the **groups** property in the section blueprint file and different **fields** can be specified for each type. The selected group value is available as the `content_group` attribute on the record.

```yaml
handle: Blog\Post
type: stream
name: Blog Post

groups:
    regular_post:
        name: Regular Post
        fields:
            # ...

    featured_post:
        name: Featured Post
        fields:
            # ...
```

::: tip
It is recommended to use [mixin blueprints](#mixin) to group common field definitions.
:::

### Custom Messages

Specify the `customMessages` property to override the default messages used by the interface. The values can be plain text or can refer to a [localization string](../../extend/multisite/localization.md).

```yaml
customMessages:
    buttonCreate: Create New Event
```

The following messages are available to override as custom messages.

::: details View the list of available messages
Message | Default Message
------------- | -------------
**buttonCreate** | Create :name Entry
**titleIndexList** | Manage :name Entries
**titleCreateForm** | Create :name
**titleUpdateForm** | Update :name
**pagefinderItemType** | :name Entry
**pagefinderListType** | All :name Entries
:::

### Disabling Required Fields

The entry record will require the `title` and `slug` fields to be populated before they can be saved, additionally, the `slug` field must also be unique. You may modify this functionality by overriding these fields in your blueprint. Either by setting the `validation` property to **false** or setting the `hidden` property to **true** and hiding it from the user interface. The following example will disable the validation for both fields and hide the slug field.

```yaml
fields:
    title:
        validation: false

    slug:
        hidden: true
```

### Page Finder Configuration

By default, all entries are included in the [page finder](../../element/form/widget-pagefinder.md) lookup values. This can be disabled by setting the **pagefinder** to `false`.

```yaml
pagefinder: false
```

You may restrict the page finder context to only allow locating the page as a single `item` (e.g. Blog Post) or a `list` of items (e.g. All Blog Posts), or when set to `all` will display both.

```yaml
pagefinder: item
pagefinder: list
```

The page finder will automatically resolve the `id`, `code`, `slug` and `fullslug` attributes and use them as replacements in the [page URL parameters](../themes/pages.md). You may specify custom **replacements** as an array using the **pagefinder** properties, including the optional **context** from above.

```yaml
pagefinder:
    context: list
    replacements: []
```

Each replacement key should match a URL parameter name and use a dot notation path to the attribute value. Take the following URL example for a blog post page.

```ini
url = "/blog/post/:author/:category/:slug/:id"
```

The following **replacements** will set the `:author` parameter to the related author slug attribute value, and the `:category` parameter to the first related categories slug attribute value.

```yaml
pagefinder:
    replacements:
        author: author.slug
        category: categories.0.slug
```

### Custom Permissions

Every blueprint registers permissions in the admin panel, and by default the permission code is based on the blueprint UUID and the label is based on the blueprint name. When multiple blueprints share the same name, the `permissions` property is used to make them easier to identify.

```yaml
name: Tag
handle: Blog\Tag

permissions:
    label: Blog Tags
```

Specify a custom `code` to give the permission a readable code, this can also be used to share a single permission definition between multiple blueprints by giving them the same code.

```yaml
permissions:
    code: blog_tags
    label: Blog Tags
```

The following values are supported by the `permissions` property.

Property | Description
-------- | -------------
**code** | a custom permission code used in place of the blueprint UUID.
**label** | a custom label to display in the permissions editor.

## Submission

A submission blueprint is used to accept user generated content from the frontend of your website, such as blog comments, contact form submissions or product reviews. Submissions are captured on the frontend using the [submission component](../components/submission.md) and moderated in the admin panel.

The following defines a **Comment** submission with Name (`author_name`), Email Address (`author_email`) and Comment (`content`) fields, along with a reference to the blog post (`post`) being commented on.

```yaml
handle: Blog\Comment
type: submission
name: Comment

submission:
    titleTemplate: '{{ str_limit(content, 60) }}'

fields:
    author_name:
        label: Name
        type: text
        validation: required|min:2|max:100

    author_email:
        label: Email Address
        type: email
        validation: required|email

    content:
        label: Comment
        type: textarea
        validation: required|min:5|max:2000

    post:
        label: Post
        type: entries
        source: Blog\Post
        maxItems: 1
```

The following properties are supported by the submission blueprint.

Property | Description
-------- | -------------
**handle** | A meaningful and unique code to identify the entry.
**type** | set to `submission` for this blueprint type.
**name** | The label to display when working with this entry.
**fields** | form fields belonging to the group, see [backend form fields](../../element/form-fields.md).
**submission** | submission configuration supplied for this type (see below).

The following values are supported by the `submission` property.

Property | Description
-------- | -------------
**titleTemplate** | a Twig template used to build the record title (see below).
**notifyGroup** | an admin user group code to notify by email when a submission is received (see below).
**notifyEmail** | an email address, or a list of addresses, to notify when a submission is received (see below).
**notifyTemplate** | the mail template used for the notification. Default: `tailor:submission`
**notifyReplyTo** | field name used as the reply-to address for the notification. Default: `email`
**autoApprove** | approves submissions as they arrive, instead of holding them for moderation (see below). Default: `false`
**readOnly** | keeps the submitted values as they were received, so records cannot be created or edited in the admin panel (see below). Default: `false`
**spamSweepDays** | lookback window in days used when marking a record as spam, where other pending submissions from the same IP address are also rejected. Use `0` to disable the sweep. Default: `30`
**purgeRejectedDays** | number of days to keep rejected submissions before they are deleted forever. Use `0` to disable purging. Default: `30`

::: warning
Every field defined on a submission blueprint accepts user input from the frontend, so only define fields that visitors are allowed to populate.
:::

### Moderation Workflow

Submissions arrive with a **Pending** status and are hidden from the frontend until they are approved. The admin panel provides **Approve** and **Reject** buttons for moderating records, where rejected submissions are soft deleted and can be restored at any time.

Set the `autoApprove` property to `true` to skip moderation and approve submissions as they arrive, for example, when comments should appear on the website straight away, or for a contact form where nothing needs approving. Approved submissions can still be rejected or marked as spam.

```yaml
submission:
    autoApprove: true
```

Submissions can be edited in the admin panel by default, which is useful for fixing a typo in a comment. Set the `readOnly` property to `true` to keep the values exactly as the visitor submitted them, for example, on a contact form. Read only submissions cannot be created, edited or imported in the admin panel, and they can still be approved, rejected and marked as spam.

```yaml
submission:
    readOnly: true
```

The **Spam** button rejects the selected records and also rejects other pending submissions received from the same IP address within the `spamSweepDays` window. Submissions that have already been approved are never affected by the sweep, unless they were approved automatically with the `autoApprove` property.

Rejected submissions are deleted forever after the `purgeRejectedDays` retention period has passed. This clean up happens automatically when viewing the submissions list in the admin panel.

Every submission automatically captures the visitor IP address and user agent in the `submitted_ip` and `submitted_user_agent` attributes. These are available as a list column, a filter scope and as read-only fields when viewing the record.

### Multi-Step Fields

Fields on a submission blueprint can be assigned to a step using the `tags` property, which accepts a single tag or an array of tags. This groups fields so they can be captured across several steps by a [multi-step submission form](../components/submission.md#multi-step-forms).

```yaml
fields:
    rating:
        label: Rating
        type: dropdown
        validation: required
        tags: step1

    comments:
        label: Comments
        type: textarea
        validation: required|max:2000
        tags: step2
```

Each step validates only the fields tagged for that step, so a required field on a later step never prevents an earlier step from being saved.

::: tip
When your site runs behind a proxy or CDN, configure the [trusted proxy settings](../../setup/configuration.md) so the correct visitor IP address is captured.
:::

### Record Titles

Submissions generate their record title automatically since there is no title field presented to the visitor. Use the `titleTemplate` property to build the title from the submitted field values, where every field is available as a Twig variable, along with a `record` variable for accessing related records.

```yaml
submission:
    titleTemplate: '{{ author_name }} on {{ record.post.title }}'
```

When no template is configured, the title falls back to the first available value from the `name`, `subject`, `author_name`, `full_name` or `email` fields, otherwise a random reference is generated, for example, **Submission #GNNWPWFK**.

### Email Notifications

Use the `notifyGroup` property to send an email notification to an [admin user group](../../extend/backend/users.md#groups) every time a submission is received. The value is the group code, found in the admin panel by navigating to **Settings → Team → Manage Groups**.

```yaml
submission:
    notifyGroup: contact-team
```

To notify people without an admin account, use the `notifyEmail` property with an email address or a list of addresses. It can be used on its own or combined with `notifyGroup`, where an address found in both is only included once.

```yaml
submission:
    notifyEmail:
        - sales@example.com
        - support@example.com
```

Notifications are sent with the generic `tailor:submission` mail template, listing the submitted field values with a link to moderate the record in the admin panel. Use the `notifyTemplate` property to specify a custom [mail template](../../extend/system/sending-mail.md), where every field is available as a Twig variable, along with the following variables.

Variable | Description
-------- | -------------
**fields** | the submitted field values as an array of `label` and `value` pairs.
**title** | the generated record title.
**blueprintName** | the name of the submission blueprint.
**recordUrl** | a link to the record in the admin panel.
**record** | the submission record for accessing related records.

```yaml
submission:
    notifyGroup: contact-team
    notifyTemplate: blog:new-comment
```

When the submission contains a valid email address, it is used as the reply-to address for the notification, letting moderators respond directly from their mail client. The address is taken from the `email` field by default and the `notifyReplyTo` property can specify a different field name.

```yaml
submission:
    notifyGroup: contact-team
    notifyReplyTo: author_email
```

Notification failures never lose a submission since the record is saved first, and any mail errors are captured in the event log without interrupting the visitor.

## Global

Globals are used to define globally available content for your website. The field values are often used in [CMS layouts](../../cms/themes/layouts.md) and contain settings, such as social networking links.

The following defines a **Footer Config** global with a Facebook Link (`facebook_link`) text field.

```yaml
handle: Site\Footer
type: global
name: Footer Config

fields:
    facebook_link:
        label: Facebook Link
        type: text
```

The following properties are supported by the global blueprint.

Property | Description
-------- | -------------
**handle** | A meaningful and unique code to identify the entry.
**name** | The label to display when working with this entry.
**fields** | form fields belonging to the group, see [backend form fields](../../element/form-fields.md).
**multisite** | enables multisite for this entry, supported values: `true`, `false`. Default: `false`
**formSize** | the settings form size, supported values: `tiny`, `small`, `medium`, `large`, `huge`, `giant`, `adaptive`. Default: `huge`.
**permissions** | customize the permission `code` and `label` registered for this blueprint (see [Custom Permissions](#custom-permissions)).

## Mixin

Mixins are groups of fields that are used to avoid repetition when defining content structures. For example, a Location field may be used in several places, yet we can define it once using a mixin definition.

The following defines a **Location** collection with Country (`country_code`) and State (`state_code`) text fields.

```yaml
handle: Fields\Location
type: mixin
name: Location

fields:
    country_code:
        label: Country
        type: text

    state_code:
        label: State
        type: text
```

The following properties are supported by the mixin blueprint.

Property | Description
-------- | -------------
**handle** | A meaningful and unique code to identify the entry.
**name** | The label to display when working with this entry.
**fields** | form fields belonging to the group, see [backend form fields](../../element/form-fields.md).

::: tip
Consider prefixing the mixin file and field names with an underscore (\_) to make the blueprint type easy to find. For example: `_location_fields.yaml`
:::

### Using the Mixin

To include these fields in your entries, like any other form field, use the `type` of **mixin** and reference the UUID or handle in the `source` property.

```yaml
_location_fields:
    type: mixin
    source: Fields\Location
```

See the [Mixin field](../../element/content/field-mixin.md) for more information on using mixins.

#### See Also

::: also
* [Mixin Content Field](../../element/content/field-mixin.md)
:::
