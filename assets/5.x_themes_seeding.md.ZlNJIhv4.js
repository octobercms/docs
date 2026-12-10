import{_ as o,r as e,o as p,c as r,e as s,a as i,s as l}from"./chunks/framework.CXcwiNg-.js";const f=JSON.parse('{"title":"Seeding Themes - October CMS - 5.x","titleTemplate":false,"description":"Ship sample content with a theme, including blueprints, language files, media and database records.","frontmatter":{"previousPath":"cms/themes/seeding-themes.md","subtitle":"Ship sample content with a theme, including blueprints, language files, media and database records."},"headers":[{"level":2,"title":"Seeding a Theme","slug":"seeding-a-theme","link":"#seeding-a-theme","children":[]},{"level":2,"title":"Seed Directory Structure","slug":"seed-directory-structure","link":"#seed-directory-structure","children":[]},{"level":2,"title":"Importing Blueprints","slug":"importing-blueprints","link":"#importing-blueprints","children":[]},{"level":2,"title":"Importing Language Files","slug":"importing-language-files","link":"#importing-language-files","children":[]},{"level":2,"title":"Importing Data","slug":"importing-data","link":"#importing-data","children":[{"level":3,"title":"Tailor Entry Data","slug":"tailor-entry-data","link":"#tailor-entry-data","children":[]},{"level":3,"title":"Media File Data","slug":"media-file-data","link":"#media-file-data","children":[]},{"level":3,"title":"File Attachment Data","slug":"file-attachment-data","link":"#file-attachment-data","children":[{"level":4,"title":"Using Media Library Paths","slug":"using-media-library-paths","link":"#using-media-library-paths","children":[]},{"level":4,"title":"Using Theme-relative Paths","slug":"using-theme-relative-paths","link":"#using-theme-relative-paths","children":[]},{"level":4,"title":"See Also","slug":"see-also","link":"#see-also","children":[]}]}]}],"relativePath":"5.x/themes/seeding.md","filePath":"5.x/themes/seeding.md"}'),c={name:"5.x/themes/seeding.md"};function u(d,a,h,g,m,k){const n=e("pre-heading"),t=e("post-heading");return p(),r("div",null,[s(n),a[0]||(a[0]=i("h1",null,"Seeding Themes",-1)),s(t),a[1]||(a[1]=l(`<p>A theme can include seed content that is imported when the theme is set up, such as <a href="./tailor/introduction.html">Tailor blueprints</a>, language files, media files and database records. Seed content lives in the theme&#39;s <strong>seeds</strong> directory, and the <code>theme:seed</code> command imports it.</p><div class="language-bash extra-class"><pre class="language-bash"><code>php artisan theme:seed mywebsite
</code></pre></div><h2 id="seeding-a-theme"><a href="#seeding-a-theme" class="header-anchor">#</a> Seeding a Theme</h2><p>The <code>theme:seed</code> command takes the theme directory name.</p><div class="language-bash extra-class"><pre class="language-bash"><code>php artisan theme:seed <span class="token operator">&lt;</span>theme name<span class="token operator">&gt;</span>
</code></pre></div><p>Blueprints are imported into a nested directory by default. Add the <code>--root</code> option to import them into the root blueprints directory instead.</p><div class="language-bash extra-class"><pre class="language-bash"><code>php artisan theme:seed <span class="token operator">&lt;</span>theme name<span class="token operator">&gt;</span> <span class="token parameter variable">--root</span>
</code></pre></div><div class="custom-block tip"><p>You can also seed a theme in the admin panel. Go to <strong>Settings → Site Theme</strong> and select <strong>Manage → Seed Content</strong> for the theme.</p></div><h2 id="seed-directory-structure"><a href="#seed-directory-structure" class="header-anchor">#</a> Seed Directory Structure</h2><p>The following example shows a seed directory. The <strong>blueprints</strong> directory holds the blueprints the theme uses, the <strong>lang</strong> directory holds language files, and the <strong>data.yaml</strong> file describes how to import content into the database.</p><pre class="dir-container"><code><p>├── themes
|   └── mywebsite
|       └── <code>seeds</code>  <em>← Theme Seed Directory</em>
|           ├── blueprints
|           |   └── post.yaml  <em>← Blueprint File</em>
|           ├── lang
|           |   └── en.json  <em>← Language File</em>
|           ├── media
|           |   └── banner.jpg  <em>← Media File</em>
|           ├── data
|           |   ├── blog-posts.json  <em>← Data File</em>
|           |   └── media-files.json
|           └── data.yaml  <em>← Seeding Script</em></p>
</code></pre><h2 id="importing-blueprints"><a href="#importing-blueprints" class="header-anchor">#</a> Importing Blueprints</h2><p>Place blueprint files in the <strong>seeds/blueprints</strong> directory. No configuration is needed. When seeding, every blueprint is copied to the <strong>app/blueprints</strong> directory, inside a new directory with the same name as the theme, for example <strong>app/blueprints/mywebsite</strong>.</p><div class="custom-block aside"><p>Blueprints don&#39;t depend on any specific file or directory structure, so you can move them around freely.</p></div><div class="custom-block tip"><p>Blueprints don&#39;t always need to be imported with seeding. They can be included in the theme&#39;s <strong>blueprints</strong> directory instead. See the <a href="./tailor/introduction.html">Tailor Overview</a> to learn more.</p></div><h2 id="importing-language-files"><a href="#importing-language-files" class="header-anchor">#</a> Importing Language Files</h2><p>Language files are optional. Place <a href="./../backend/localization/backend.html">JSON language files</a> in the <strong>seeds/lang</strong> directory to import them into the <strong>app/lang</strong> directory. This lets you translate labels and other descriptions inside blueprints. If a language file already exists in the application language directory, the language strings are merged together.</p><h2 id="importing-data"><a href="#importing-data" class="header-anchor">#</a> Importing Data</h2><p>The <strong>data.yaml</strong> file describes the content to import into the database. In the following example, two sets of data are imported, one for Tailor entries and one for media files.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token punctuation">-</span>
    <span class="token key atrule">name</span><span class="token punctuation">:</span> Blog Post Data
    <span class="token key atrule">class</span><span class="token punctuation">:</span> Tailor\\Models\\RecordImport
    <span class="token key atrule">file</span><span class="token punctuation">:</span> seeds/data/blog<span class="token punctuation">-</span>posts.json
    <span class="token key atrule">attributes</span><span class="token punctuation">:</span>
        <span class="token key atrule">file_format</span><span class="token punctuation">:</span> json
        <span class="token key atrule">blueprint_uuid</span><span class="token punctuation">:</span> edcd102e<span class="token punctuation">-</span>0525<span class="token punctuation">-</span>4e4d<span class="token punctuation">-</span>b07e<span class="token punctuation">-</span>633ae6c18db6
<span class="token punctuation">-</span>
    <span class="token key atrule">name</span><span class="token punctuation">:</span> Media File Data
    <span class="token key atrule">class</span><span class="token punctuation">:</span> Media\\Models\\MediaLibraryItemImport
    <span class="token key atrule">file</span><span class="token punctuation">:</span> seeds/data/media<span class="token punctuation">-</span>files.json
    <span class="token key atrule">attributes</span><span class="token punctuation">:</span>
        <span class="token key atrule">file_format</span><span class="token punctuation">:</span> json
</code></pre></div><p>The file defines an array, where each item supports the following properties.</p><div class="table"><table tabindex="0"><thead><tr><th>Property</th><th>Description</th></tr></thead><tbody><tr><td><strong>name</strong></td><td>a name for the import step, displayed to the user.</td></tr><tr><td><strong>class</strong></td><td>a model that extends the interface of <code>Backend\\Models\\ImportModel</code>.</td></tr><tr><td><strong>file</strong></td><td>the JSON data file that contains the content to import.</td></tr><tr><td><strong>attributes</strong></td><td>a list of attributes to set on the import model before importing.</td></tr></tbody></table></div><h3 id="tailor-entry-data"><a href="#tailor-entry-data" class="header-anchor">#</a> Tailor Entry Data</h3><p>Use the <code>Tailor\\Models\\RecordImport</code> class to import records into a Tailor blueprint, identified by the <code>blueprint_uuid</code> attribute. The following JSON file imports blog categories. Each item in the array creates a record with the supplied attributes. Providing an <strong>id</strong> attribute lets records link to each other across imports.</p><div class="language-json extra-class"><pre class="language-json"><code><span class="token punctuation">[</span>
    <span class="token punctuation">{</span>
        <span class="token property">&quot;id&quot;</span><span class="token operator">:</span> <span class="token number">1</span><span class="token punctuation">,</span>
        <span class="token property">&quot;title&quot;</span><span class="token operator">:</span> <span class="token string">&quot;Announcements&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;slug&quot;</span><span class="token operator">:</span> <span class="token string">&quot;announcements&quot;</span>
    <span class="token punctuation">}</span><span class="token punctuation">,</span>
    <span class="token punctuation">{</span>
        <span class="token property">&quot;id&quot;</span><span class="token operator">:</span> <span class="token number">2</span><span class="token punctuation">,</span>
        <span class="token property">&quot;title&quot;</span><span class="token operator">:</span> <span class="token string">&quot;News&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;slug&quot;</span><span class="token operator">:</span> <span class="token string">&quot;news&quot;</span>
    <span class="token punctuation">}</span>
<span class="token punctuation">]</span>
</code></pre></div><h3 id="media-file-data"><a href="#media-file-data" class="header-anchor">#</a> Media File Data</h3><p>Use the <code>Media\\Models\\MediaLibraryItemImport</code> class to import files into the media library. Each item sets a <strong>type</strong> of either <code>file</code> or <code>folder</code>, a <strong>path</strong> for the destination in the media library, and a <strong>source</strong> for the source file or folder, relative to the theme directory.</p><div class="language-json extra-class"><pre class="language-json"><code><span class="token punctuation">[</span>
    <span class="token punctuation">{</span>
        <span class="token property">&quot;type&quot;</span><span class="token operator">:</span> <span class="token string">&quot;folder&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;path&quot;</span><span class="token operator">:</span> <span class="token string">&quot;my-theme/announcements&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;source&quot;</span><span class="token operator">:</span> <span class="token string">&quot;seeds/media/announcements&quot;</span>
    <span class="token punctuation">}</span><span class="token punctuation">,</span>
    <span class="token punctuation">{</span>
        <span class="token property">&quot;type&quot;</span><span class="token operator">:</span> <span class="token string">&quot;folder&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;path&quot;</span><span class="token operator">:</span> <span class="token string">&quot;my-theme/news/2025&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;source&quot;</span><span class="token operator">:</span> <span class="token string">&quot;seeds/media/news&quot;</span>
    <span class="token punctuation">}</span><span class="token punctuation">,</span>
    <span class="token punctuation">{</span>
        <span class="token property">&quot;type&quot;</span><span class="token operator">:</span> <span class="token string">&quot;file&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;path&quot;</span><span class="token operator">:</span> <span class="token string">&quot;my-theme/banner.jpg&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;source&quot;</span><span class="token operator">:</span> <span class="token string">&quot;seeds/media/banner.jpg&quot;</span>
    <span class="token punctuation">}</span>
<span class="token punctuation">]</span>
</code></pre></div><h3 id="file-attachment-data"><a href="#file-attachment-data" class="header-anchor">#</a> File Attachment Data</h3><p>When you seed Tailor entries that have file attachment fields (<code>attachOne</code> or <code>attachMany</code>), you can reference the files to attach to the imported records. Files can come from the <strong>media library</strong> or from <strong>theme-relative paths</strong> on disk.</p><p>For <code>attachOne</code> relations, the value is a single path string. For <code>attachMany</code> relations, the value is an array of path strings.</p><h4 id="using-media-library-paths"><a href="#using-media-library-paths" class="header-anchor">#</a> Using Media Library Paths</h4><p>If you seed your media files first using <code>MediaLibraryItemImport</code>, reference them by their media-relative path. Make sure the media import step comes <strong>before</strong> the record import step in <strong>data.yaml</strong>.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token punctuation">-</span>
    <span class="token key atrule">name</span><span class="token punctuation">:</span> Media File Data
    <span class="token key atrule">class</span><span class="token punctuation">:</span> Media\\Models\\MediaLibraryItemImport
    <span class="token key atrule">file</span><span class="token punctuation">:</span> seeds/data/media<span class="token punctuation">-</span>files.json
    <span class="token key atrule">attributes</span><span class="token punctuation">:</span>
        <span class="token key atrule">file_format</span><span class="token punctuation">:</span> json
<span class="token punctuation">-</span>
    <span class="token key atrule">name</span><span class="token punctuation">:</span> Blog Post Data
    <span class="token key atrule">class</span><span class="token punctuation">:</span> Tailor\\Models\\RecordImport
    <span class="token key atrule">file</span><span class="token punctuation">:</span> seeds/data/blog<span class="token punctuation">-</span>posts.json
    <span class="token key atrule">attributes</span><span class="token punctuation">:</span>
        <span class="token key atrule">file_format</span><span class="token punctuation">:</span> json
        <span class="token key atrule">blueprint_uuid</span><span class="token punctuation">:</span> edcd102e<span class="token punctuation">-</span>0525<span class="token punctuation">-</span>4e4d<span class="token punctuation">-</span>b07e<span class="token punctuation">-</span>633ae6c18db6
</code></pre></div><p>In the record data file, reference the media paths directly.</p><div class="language-json extra-class"><pre class="language-json"><code><span class="token punctuation">[</span>
    <span class="token punctuation">{</span>
        <span class="token property">&quot;id&quot;</span><span class="token operator">:</span> <span class="token number">1</span><span class="token punctuation">,</span>
        <span class="token property">&quot;title&quot;</span><span class="token operator">:</span> <span class="token string">&quot;My Post&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;slug&quot;</span><span class="token operator">:</span> <span class="token string">&quot;my-post&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;featured_image&quot;</span><span class="token operator">:</span> <span class="token string">&quot;my-theme/hero.jpg&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;gallery&quot;</span><span class="token operator">:</span> <span class="token punctuation">[</span>
            <span class="token string">&quot;my-theme/photo1.jpg&quot;</span><span class="token punctuation">,</span>
            <span class="token string">&quot;my-theme/photo2.jpg&quot;</span>
        <span class="token punctuation">]</span>
    <span class="token punctuation">}</span>
<span class="token punctuation">]</span>
</code></pre></div><h4 id="using-theme-relative-paths"><a href="#using-theme-relative-paths" class="header-anchor">#</a> Using Theme-relative Paths</h4><p>You can also reference files in the theme directory without importing them to the media library first. Place the files in the theme&#39;s <strong>seeds</strong> directory and reference them by their path relative to the theme root.</p><pre class="dir-container"><code><p>├── themes
|   └── mywebsite
|       └── seeds
|           ├── files
|           |   ├── hero.jpg
|           |   ├── photo1.jpg
|           |   └── photo2.jpg
|           ├── data
|           |   └── blog-posts.json
|           └── data.yaml</p>
</code></pre><div class="language-json extra-class"><pre class="language-json"><code><span class="token punctuation">[</span>
    <span class="token punctuation">{</span>
        <span class="token property">&quot;id&quot;</span><span class="token operator">:</span> <span class="token number">1</span><span class="token punctuation">,</span>
        <span class="token property">&quot;title&quot;</span><span class="token operator">:</span> <span class="token string">&quot;My Post&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;slug&quot;</span><span class="token operator">:</span> <span class="token string">&quot;my-post&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;featured_image&quot;</span><span class="token operator">:</span> <span class="token string">&quot;seeds/files/hero.jpg&quot;</span><span class="token punctuation">,</span>
        <span class="token property">&quot;gallery&quot;</span><span class="token operator">:</span> <span class="token punctuation">[</span>
            <span class="token string">&quot;seeds/files/photo1.jpg&quot;</span><span class="token punctuation">,</span>
            <span class="token string">&quot;seeds/files/photo2.jpg&quot;</span>
        <span class="token punctuation">]</span>
    <span class="token punctuation">}</span>
<span class="token punctuation">]</span>
</code></pre></div><h4 id="see-also"><a href="#see-also" class="header-anchor">#</a> See Also</h4><div class="custom-block also"><ul><li><a href="./tailor/introduction.html">Tailor Overview</a></li><li><a href="./tailor/blueprints.html">Blueprints</a></li><li><a href="./sites/localization.html">Theme Localization</a></li></ul></div>`,42))])}const b=o(c,[["render",u]]);export{f as __pageData,b as default};
