import{_ as o,r as a,o as p,c,e as s,a as l,s as i}from"./chunks/framework.CXcwiNg-.js";const v=JSON.parse('{"title":"Custom Form Widgets - October CMS - 5.x","titleTemplate":false,"description":"Build your own field type for backend forms with a form widget.","frontmatter":{"previousPath":"extend/forms/form-widgets.md","subtitle":"Build your own field type for backend forms with a form widget."},"headers":[{"level":2,"title":"Creating a Form Widget","slug":"creating-a-form-widget","link":"#creating-a-form-widget","children":[]},{"level":2,"title":"Registering a Form Widget","slug":"registering-a-form-widget","link":"#registering-a-form-widget","children":[]},{"level":2,"title":"Adding Widget Properties","slug":"adding-widget-properties","link":"#adding-widget-properties","children":[]},{"level":2,"title":"Loading Form Data","slug":"loading-form-data","link":"#loading-form-data","children":[]},{"level":2,"title":"Saving Form Data","slug":"saving-form-data","link":"#saving-form-data","children":[{"level":4,"title":"See Also","slug":"see-also","link":"#see-also","children":[]}]}],"relativePath":"5.x/backend/forms/form-widgets.md","filePath":"5.x/backend/forms/form-widgets.md"}'),r={name:"5.x/backend/forms/form-widgets.md"};function d(u,n,k,g,m,h){const e=a("pre-heading"),t=a("post-heading");return p(),c("div",null,[s(e),n[0]||(n[0]=l("h1",null,"Custom Form Widgets",-1)),s(t),n[1]||(n[1]=i(`<p>A form widget adds a new control type to backend forms, such as a color picker or a date picker. Build one when the built-in <a href="./../../handbook/form-fields.html">form fields</a> don&#39;t provide the input you need.</p><div class="language-bash extra-class"><pre class="language-bash"><code>php artisan create:formwidget Acme.Blog ColorPicker
</code></pre></div><p>The <code>create:formwidget</code> command generates a form widget class, a view and basic asset files. The first argument is the author and plugin name, and the second is the form widget class name.</p><h2 id="creating-a-form-widget"><a href="#creating-a-form-widget" class="header-anchor">#</a> Creating a Form Widget</h2><p>Form widget classes live in the <strong>formwidgets</strong> directory of a plugin. The inner directory is named after the widget class in lowercase, and holds the widget&#39;s partials and assets.</p><pre class="dir-container"><code><p>├── <code>formwidgets</code>
|   ├── colorpicker
|   |   ├── partials
|   |   |   └── _colorpicker.php  <em>← Partial File</em>
|   |   └── assets
|   |       ├── js
|   |       |   └── colorpicker.js  <em>← JavaScript File</em>
|   |       └── css
|   |           └── colorpicker.css  <em>← StyleSheet File</em>
|   └── ColorPicker.php  <em>← Widget Class</em></p>
</code></pre><p>Form widget classes must extend the <code>Backend\\Classes\\FormWidgetBase</code> class. Every widget has a <code>render</code> method that returns its markup.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">namespace</span> <span class="token package">Backend<span class="token punctuation">\\</span>FormWidgets</span><span class="token punctuation">;</span>

<span class="token keyword">use</span> <span class="token package">Backend<span class="token punctuation">\\</span>Classes<span class="token punctuation">\\</span>FormWidgetBase</span><span class="token punctuation">;</span>

<span class="token keyword">class</span> <span class="token class-name-definition class-name">ColorPicker</span> <span class="token keyword">extends</span> <span class="token class-name">FormWidgetBase</span>
<span class="token punctuation">{</span>
    <span class="token comment">/**
     * @var string defaultAlias to identify this widget.
     */</span>
    <span class="token keyword">protected</span> <span class="token variable">$defaultAlias</span> <span class="token operator">=</span> <span class="token string single-quoted-string">&#39;colorpicker&#39;</span><span class="token punctuation">;</span>

    <span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">render</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span><span class="token punctuation">}</span>
<span class="token punctuation">}</span>
</code></pre></div><p>To include the widget&#39;s CSS and JavaScript files, override the <code>loadAssets</code> method and call <code>addCss</code> and <code>addJs</code>, as the generated class does.</p><h2 id="registering-a-form-widget"><a href="#registering-a-form-widget" class="header-anchor">#</a> Registering a Form Widget</h2><p>Plugins should register their form widgets by overriding the <code>registerFormWidgets</code> method in the <a href="./../plugins/extending.html">plugin registration file</a>. The method returns an array with the widget class as the key and the widget short code as the value.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">registerFormWidgets</span><span class="token punctuation">(</span><span class="token punctuation">)</span>
<span class="token punctuation">{</span>
    <span class="token keyword">return</span> <span class="token punctuation">[</span>
        <span class="token class-name class-name-fully-qualified static-context"><span class="token punctuation">\\</span>Backend<span class="token punctuation">\\</span>FormWidgets<span class="token punctuation">\\</span>ColorPicker</span><span class="token operator">::</span><span class="token keyword">class</span> <span class="token operator">=&gt;</span> <span class="token string single-quoted-string">&#39;colorpicker&#39;</span><span class="token punctuation">,</span>
        <span class="token class-name class-name-fully-qualified static-context"><span class="token punctuation">\\</span>Backend<span class="token punctuation">\\</span>FormWidgets<span class="token punctuation">\\</span>DatePicker</span><span class="token operator">::</span><span class="token keyword">class</span> <span class="token operator">=&gt;</span> <span class="token string single-quoted-string">&#39;datepicker&#39;</span>
    <span class="token punctuation">]</span><span class="token punctuation">;</span>
<span class="token punctuation">}</span>
</code></pre></div><p>The short code is optional. Use it as the field <code>type</code> in the <a href="./../../handbook/form-fields.html">form field definitions</a>, and make it unique to avoid conflicts with other form fields.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token key atrule">color</span><span class="token punctuation">:</span>
    <span class="token key atrule">label</span><span class="token punctuation">:</span> Color
    <span class="token key atrule">type</span><span class="token punctuation">:</span> colorpicker
</code></pre></div><h2 id="adding-widget-properties"><a href="#adding-widget-properties" class="header-anchor">#</a> Adding Widget Properties</h2><p>Form widgets may have properties that are set in the <a href="./../../handbook/form-fields.html">form field configuration</a>. Define the configurable properties on the class, then call the <code>fillFromConfig</code> method in the <code>init</code> method to populate them.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">class</span> <span class="token class-name-definition class-name">DatePicker</span> <span class="token keyword">extends</span> <span class="token class-name">FormWidgetBase</span>
<span class="token punctuation">{</span>
    <span class="token comment">//</span>
    <span class="token comment">// Configurable properties</span>
    <span class="token comment">//</span>

    <span class="token comment">/**
     * @var string mode for display: datetime, date, time.
     */</span>
    <span class="token keyword">public</span> <span class="token variable">$mode</span> <span class="token operator">=</span> <span class="token string single-quoted-string">&#39;datetime&#39;</span><span class="token punctuation">;</span>

    <span class="token comment">/**
     * @var string minDate is the minimum/earliest date that can be selected.
     * eg: 2000-01-01
     */</span>
    <span class="token keyword">public</span> <span class="token variable">$minDate</span> <span class="token operator">=</span> <span class="token constant">null</span><span class="token punctuation">;</span>

    <span class="token comment">/**
     * @var string maxDate is the maximum/latest date that can be selected.
     * eg: 2020-12-31
     */</span>
    <span class="token keyword">public</span> <span class="token variable">$maxDate</span> <span class="token operator">=</span> <span class="token constant">null</span><span class="token punctuation">;</span>

    <span class="token comment">//</span>
    <span class="token comment">// Object properties</span>
    <span class="token comment">//</span>

    <span class="token comment">/**
     * {@inheritDoc}
     */</span>
    <span class="token keyword">protected</span> <span class="token variable">$defaultAlias</span> <span class="token operator">=</span> <span class="token string single-quoted-string">&#39;datepicker&#39;</span><span class="token punctuation">;</span>

    <span class="token comment">/**
     * {@inheritDoc}
     */</span>
    <span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">init</span><span class="token punctuation">(</span><span class="token punctuation">)</span>
    <span class="token punctuation">{</span>
        <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token function">fillFromConfig</span><span class="token punctuation">(</span><span class="token punctuation">[</span>
            <span class="token string single-quoted-string">&#39;mode&#39;</span><span class="token punctuation">,</span>
            <span class="token string single-quoted-string">&#39;minDate&#39;</span><span class="token punctuation">,</span>
            <span class="token string single-quoted-string">&#39;maxDate&#39;</span><span class="token punctuation">,</span>
        <span class="token punctuation">]</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
    <span class="token punctuation">}</span>

    <span class="token comment">// ...</span>
<span class="token punctuation">}</span>
</code></pre></div><p>The property values can then be set in the <a href="./../../handbook/form-fields.html">form field definition</a> that uses the widget.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token key atrule">born_at</span><span class="token punctuation">:</span>
    <span class="token key atrule">label</span><span class="token punctuation">:</span> Date of Birth
    <span class="token key atrule">type</span><span class="token punctuation">:</span> datepicker
    <span class="token key atrule">mode</span><span class="token punctuation">:</span> date
    <span class="token key atrule">minDate</span><span class="token punctuation">:</span> <span class="token datetime number">1984-04-12</span>
    <span class="token key atrule">maxDate</span><span class="token punctuation">:</span> <span class="token datetime number">2014-04-23</span>
</code></pre></div><h2 id="loading-form-data"><a href="#loading-form-data" class="header-anchor">#</a> Loading Form Data</h2><p>A form widget&#39;s main job is to load and save a value on your model. When the widget renders, it requests its stored value with the <code>getLoadValue</code> method. The <code>getId</code> and <code>getFieldName</code> methods return a unique identifier and a name for the HTML element used in the form. Pass these values to the widget partial at render time.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">render</span><span class="token punctuation">(</span><span class="token punctuation">)</span>
<span class="token punctuation">{</span>
    <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token property">vars</span><span class="token punctuation">[</span><span class="token string single-quoted-string">&#39;id&#39;</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token function">getId</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
    <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token property">vars</span><span class="token punctuation">[</span><span class="token string single-quoted-string">&#39;name&#39;</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token function">getFieldName</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
    <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token property">vars</span><span class="token punctuation">[</span><span class="token string single-quoted-string">&#39;value&#39;</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token function">getLoadValue</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span>

    <span class="token keyword">return</span> <span class="token variable">$this</span><span class="token operator">-&gt;</span><span class="token function">makePartial</span><span class="token punctuation">(</span><span class="token string single-quoted-string">&#39;myformwidget&#39;</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
<span class="token punctuation">}</span>
</code></pre></div><p>The widget can send the user&#39;s input back with an input element. In the <strong>myformwidget</strong> partial, render the element using the prepared variables.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>input</span> <span class="token attr-name">id</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span><span class="token php language-php"><span class="token delimiter important">&lt;?=</span> <span class="token variable">$id</span> <span class="token delimiter important">?&gt;</span></span><span class="token punctuation">&quot;</span></span> <span class="token attr-name">name</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span><span class="token php language-php"><span class="token delimiter important">&lt;?=</span> <span class="token variable">$name</span> <span class="token delimiter important">?&gt;</span></span><span class="token punctuation">&quot;</span></span> <span class="token attr-name">value</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">&quot;</span><span class="token php language-php"><span class="token delimiter important">&lt;?=</span> <span class="token function">e</span><span class="token punctuation">(</span><span class="token variable">$value</span><span class="token punctuation">)</span> <span class="token delimiter important">?&gt;</span></span><span class="token punctuation">&quot;</span></span> <span class="token punctuation">/&gt;</span></span>
</code></pre></div><h2 id="saving-form-data"><a href="#saving-form-data" class="header-anchor">#</a> Saving Form Data</h2><p>When the form saves, the widget&#39;s <code>getSaveValue</code> method is called to get the value to store. Override the method in your form widget class to change the value.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">getSaveValue</span><span class="token punctuation">(</span><span class="token variable">$value</span><span class="token punctuation">)</span>
<span class="token punctuation">{</span>
    <span class="token keyword">return</span> <span class="token variable">$value</span><span class="token punctuation">;</span>
<span class="token punctuation">}</span>
</code></pre></div><p>Some widgets should not save anything, for example a widget that only displays information. Return the <code>FormField::NO_SAVE_DATA</code> constant from the <code>Backend\\Classes\\FormField</code> class to have the value ignored.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">getSaveValue</span><span class="token punctuation">(</span><span class="token variable">$value</span><span class="token punctuation">)</span>
<span class="token punctuation">{</span>
    <span class="token keyword">return</span> <span class="token class-name class-name-fully-qualified static-context"><span class="token punctuation">\\</span>Backend<span class="token punctuation">\\</span>Classes<span class="token punctuation">\\</span>FormField</span><span class="token operator">::</span><span class="token constant">NO_SAVE_DATA</span><span class="token punctuation">;</span>
<span class="token punctuation">}</span>
</code></pre></div><h4 id="see-also"><a href="#see-also" class="header-anchor">#</a> See Also</h4><div class="custom-block also"><ul><li><a href="./../../handbook/form-fields.html">Form Fields</a></li><li><a href="./../../handbook/form-fields.html#custom-field-types">Custom Field Types</a></li><li><a href="./../panel/widgets.html">Widgets</a></li><li><a href="./../lists/filter-widgets.html">Custom Filter Widgets</a></li><li><a href="./../lists/list-widgets.html">Custom List Widgets</a></li></ul></div>`,31))])}const w=o(r,[["render",d]]);export{v as __pageData,w as default};
