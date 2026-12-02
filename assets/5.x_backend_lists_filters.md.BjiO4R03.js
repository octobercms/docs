import{_ as p,r as s,o,c as l,e as a,a as c,s as i}from"./chunks/framework.CXcwiNg-.js";const m=JSON.parse('{"title":"Filtering Records - October CMS - 5.x","titleTemplate":false,"description":"Add filters above a backend list so users can narrow down the records it shows.","frontmatter":{"previousPath":"extend/lists/filters.md","subtitle":"Add filters above a backend list so users can narrow down the records it shows."},"headers":[{"level":2,"title":"Adding Filters to a List","slug":"adding-filters-to-a-list","link":"#adding-filters-to-a-list","children":[]},{"level":2,"title":"Defining Filter Scopes","slug":"defining-filter-scopes","link":"#defining-filter-scopes","children":[]},{"level":2,"title":"Filter Dependencies","slug":"filter-dependencies","link":"#filter-dependencies","children":[{"level":3,"title":"Filtering Scopes in the Model","slug":"filtering-scopes-in-the-model","link":"#filtering-scopes-in-the-model","children":[{"level":4,"title":"See Also","slug":"see-also","link":"#see-also","children":[]}]}]}],"relativePath":"5.x/backend/lists/filters.md","filePath":"5.x/backend/lists/filters.md"}'),r={name:"5.x/backend/lists/filters.md"};function u(k,n,d,h,y,g){const e=s("pre-heading"),t=s("post-heading");return o(),l("div",null,[a(e),n[0]||(n[0]=c("h1",null,"Filtering Records",-1)),a(t),n[1]||(n[1]=i(`<p>Filters appear above a list and let users narrow down its records, for example by category, status or date. You define each filter as a scope in a <strong>scopes.yaml</strong> file, usually stored in the model&#39;s configuration directory, then point the list configuration to it.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token comment"># config_list.yaml</span>

<span class="token comment"># ...</span>

<span class="token comment"># Displays the list filter</span>
<span class="token key atrule">filter</span><span class="token punctuation">:</span> $/acme/blog/models/post/scopes.yaml
</code></pre></div><h2 id="adding-filters-to-a-list"><a href="#adding-filters-to-a-list" class="header-anchor">#</a> Adding Filters to a List</h2><p>The <a href="./list-controller.html">List Controller</a> and <a href="./../relations/relation-controller.html">Relation Controller</a> behaviors support filters. Add a <strong>filter</strong> property to the behavior configuration, as shown above, and the available filters are shown above the list. The property refers to a filter scopes file or supplies an array with the configuration.</p><h2 id="defining-filter-scopes"><a href="#defining-filter-scopes" class="header-anchor">#</a> Defining Filter Scopes</h2><div class="custom-block aside"><p>The available filter scope properties can be found on the <a href="./../../handbook/filter-scopes.html">filter scope definitions</a> page.</p></div><p>The filter scopes file contains a set of <strong>scopes</strong>. Each scope is an aspect by which the list can be filtered. The following example shows a typical filter scopes file.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token comment"># scopes.yaml</span>
<span class="token key atrule">scopes</span><span class="token punctuation">:</span>

    <span class="token key atrule">category</span><span class="token punctuation">:</span>
        <span class="token key atrule">label</span><span class="token punctuation">:</span> Category
        <span class="token key atrule">modelClass</span><span class="token punctuation">:</span> Acme\\Blog\\Models\\Category
        <span class="token key atrule">conditions</span><span class="token punctuation">:</span> category_id in (<span class="token punctuation">:</span>value)
        <span class="token key atrule">nameFrom</span><span class="token punctuation">:</span> name

    <span class="token key atrule">status</span><span class="token punctuation">:</span>
        <span class="token key atrule">label</span><span class="token punctuation">:</span> Status
        <span class="token key atrule">type</span><span class="token punctuation">:</span> group
        <span class="token key atrule">conditions</span><span class="token punctuation">:</span> status in (<span class="token punctuation">:</span>value)
        <span class="token key atrule">options</span><span class="token punctuation">:</span>
            <span class="token key atrule">pending</span><span class="token punctuation">:</span> Pending
            <span class="token key atrule">active</span><span class="token punctuation">:</span> Active
            <span class="token key atrule">closed</span><span class="token punctuation">:</span> Closed

    <span class="token key atrule">published</span><span class="token punctuation">:</span>
        <span class="token key atrule">label</span><span class="token punctuation">:</span> Hide published
        <span class="token key atrule">type</span><span class="token punctuation">:</span> checkbox
        <span class="token key atrule">default</span><span class="token punctuation">:</span> <span class="token number">1</span>
        <span class="token key atrule">conditions</span><span class="token punctuation">:</span> is_published &lt;<span class="token punctuation">&gt;</span> true

    <span class="token key atrule">approved</span><span class="token punctuation">:</span>
        <span class="token key atrule">label</span><span class="token punctuation">:</span> Approved
        <span class="token key atrule">type</span><span class="token punctuation">:</span> switch
        <span class="token key atrule">default</span><span class="token punctuation">:</span> <span class="token number">2</span>
        <span class="token key atrule">conditions</span><span class="token punctuation">:</span>
            <span class="token punctuation">-</span> is_approved &lt;<span class="token punctuation">&gt;</span> true
            <span class="token punctuation">-</span> is_approved = true

    <span class="token key atrule">created_at</span><span class="token punctuation">:</span>
        <span class="token key atrule">label</span><span class="token punctuation">:</span> Date
        <span class="token key atrule">type</span><span class="token punctuation">:</span> date
        <span class="token key atrule">conditions</span><span class="token punctuation">:</span>
            <span class="token key atrule">after</span><span class="token punctuation">:</span> created_at <span class="token punctuation">&gt;</span>= &#39;<span class="token punctuation">:</span>value&#39;
            <span class="token key atrule">between</span><span class="token punctuation">:</span> created_at <span class="token punctuation">&gt;</span>= &#39;<span class="token punctuation">:</span>after&#39; AND created_at &lt;= &#39;<span class="token punctuation">:</span>before&#39;
</code></pre></div><p>The <code>conditions</code> property specifies a raw where query statement to apply to the list query, and its format depends on the scope type. See <a href="./../../handbook/filter-scopes.html">Filter Scopes</a> for every scope type and property.</p><h2 id="filter-dependencies"><a href="#filter-dependencies" class="header-anchor">#</a> Filter Dependencies</h2><p>A scope can depend on other scopes by defining the <code>dependsOn</code> property. When a scope it depends on changes, the scope resets and updates on the server, so you can change the options it provides.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token key atrule">country</span><span class="token punctuation">:</span>
    <span class="token key atrule">label</span><span class="token punctuation">:</span> Country
    <span class="token key atrule">type</span><span class="token punctuation">:</span> group
    <span class="token key atrule">conditions</span><span class="token punctuation">:</span> country_id in (<span class="token punctuation">:</span>value)
    <span class="token key atrule">modelClass</span><span class="token punctuation">:</span> October\\Test\\Models\\Location
    <span class="token key atrule">options</span><span class="token punctuation">:</span> getCountryOptions

<span class="token key atrule">city</span><span class="token punctuation">:</span>
    <span class="token key atrule">label</span><span class="token punctuation">:</span> City
    <span class="token key atrule">type</span><span class="token punctuation">:</span> group
    <span class="token key atrule">conditions</span><span class="token punctuation">:</span> city_id in (<span class="token punctuation">:</span>value)
    <span class="token key atrule">modelClass</span><span class="token punctuation">:</span> October\\Test\\Models\\Location
    <span class="token key atrule">options</span><span class="token punctuation">:</span> getCityOptions
    <span class="token key atrule">dependsOn</span><span class="token punctuation">:</span> country
</code></pre></div><p>In this example, the <code>city</code> scope refreshes when the <code>country</code> scope changes. A scope that defines the <code>dependsOn</code> property is passed all current scope objects of the Filter widget, including their current values, keyed by the scope names.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">getCountryOptions</span><span class="token punctuation">(</span><span class="token punctuation">)</span>
<span class="token punctuation">{</span>
    <span class="token keyword">return</span> <span class="token class-name static-context">Country</span><span class="token operator">::</span><span class="token function">lists</span><span class="token punctuation">(</span><span class="token string single-quoted-string">&#39;name&#39;</span><span class="token punctuation">,</span> <span class="token string single-quoted-string">&#39;id&#39;</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
<span class="token punctuation">}</span>

<span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">getCityOptions</span><span class="token punctuation">(</span><span class="token variable">$scopes</span> <span class="token operator">=</span> <span class="token constant">null</span><span class="token punctuation">)</span>
<span class="token punctuation">{</span>
    <span class="token keyword">if</span> <span class="token punctuation">(</span><span class="token operator">!</span><span class="token keyword">empty</span><span class="token punctuation">(</span><span class="token variable">$scopes</span><span class="token punctuation">[</span><span class="token string single-quoted-string">&#39;country&#39;</span><span class="token punctuation">]</span><span class="token operator">-&gt;</span><span class="token property">value</span><span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token punctuation">{</span>
        <span class="token keyword">return</span> <span class="token class-name static-context">City</span><span class="token operator">::</span><span class="token function">whereIn</span><span class="token punctuation">(</span><span class="token string single-quoted-string">&#39;country_id&#39;</span><span class="token punctuation">,</span> <span class="token variable">$scopes</span><span class="token punctuation">[</span><span class="token string single-quoted-string">&#39;country&#39;</span><span class="token punctuation">]</span><span class="token operator">-&gt;</span><span class="token property">value</span><span class="token punctuation">)</span><span class="token operator">-&gt;</span><span class="token function">lists</span><span class="token punctuation">(</span><span class="token string single-quoted-string">&#39;name&#39;</span><span class="token punctuation">,</span> <span class="token string single-quoted-string">&#39;id&#39;</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
    <span class="token punctuation">}</span>
    <span class="token keyword">else</span> <span class="token punctuation">{</span>
        <span class="token keyword">return</span> <span class="token class-name static-context">City</span><span class="token operator">::</span><span class="token function">lists</span><span class="token punctuation">(</span><span class="token string single-quoted-string">&#39;name&#39;</span><span class="token punctuation">,</span> <span class="token string single-quoted-string">&#39;id&#39;</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
    <span class="token punctuation">}</span>
<span class="token punctuation">}</span>
</code></pre></div><h3 id="filtering-scopes-in-the-model"><a href="#filtering-scopes-in-the-model" class="header-anchor">#</a> Filtering Scopes in the Model</h3><p>To change scope properties based on other scope values, such as hiding a scope, override the <code>filterScopes</code> method in the model. The method takes two arguments: <code>$scopes</code> is an object holding the scopes already defined by the scope configuration, and <code>$context</code> is the active filter context.</p><div class="language-php extra-class"><pre class="language-php"><code><span class="token keyword">public</span> <span class="token keyword">function</span> <span class="token function-definition function">filterScopes</span><span class="token punctuation">(</span><span class="token variable">$scopes</span><span class="token punctuation">,</span> <span class="token variable">$context</span> <span class="token operator">=</span> <span class="token constant">null</span><span class="token punctuation">)</span>
<span class="token punctuation">{</span>
    <span class="token keyword">if</span> <span class="token punctuation">(</span><span class="token variable">$scopes</span><span class="token operator">-&gt;</span><span class="token property">disable_roles</span><span class="token operator">-&gt;</span><span class="token property">value</span><span class="token punctuation">)</span> <span class="token punctuation">{</span>
        <span class="token variable">$scopes</span><span class="token operator">-&gt;</span><span class="token property">roles</span><span class="token operator">-&gt;</span><span class="token property">hidden</span> <span class="token operator">=</span> <span class="token constant boolean">true</span><span class="token punctuation">;</span>
    <span class="token punctuation">}</span>
<span class="token punctuation">}</span>
</code></pre></div><p>This logic hides the <code>roles</code> scope when the <code>disable_roles</code> scope is checked. It runs when the filter first loads, and again whenever a scope dependency updates the filter. Here are the matching filter scope definitions.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token key atrule">disable_roles</span><span class="token punctuation">:</span>
    <span class="token key atrule">type</span><span class="token punctuation">:</span> checkbox
    <span class="token key atrule">label</span><span class="token punctuation">:</span> Disable Roles

<span class="token key atrule">roles</span><span class="token punctuation">:</span>
    <span class="token key atrule">type</span><span class="token punctuation">:</span> text
    <span class="token key atrule">label</span><span class="token punctuation">:</span> Role
    <span class="token key atrule">dependsOn</span><span class="token punctuation">:</span> disable_roles
</code></pre></div><h4 id="see-also"><a href="#see-also" class="header-anchor">#</a> See Also</h4><div class="custom-block also"><ul><li><a href="./../../handbook/filter-scopes.html">Filter Scopes</a></li><li><a href="./extending.html#extending-filter-scopes">Extending Filter Scopes</a></li><li><a href="./filter-widgets.html">Custom Filter Widgets</a></li><li><a href="./../forms/field-dependencies.html">Field Dependencies</a></li></ul></div>`,21))])}const b=p(r,[["render",u]]);export{m as __pageData,b as default};
