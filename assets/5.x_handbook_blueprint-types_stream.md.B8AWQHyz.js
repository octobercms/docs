import{_ as o,r as s,o as p,c as l,e as a,a as r,s as c}from"./chunks/framework.CXcwiNg-.js";const f=JSON.parse('{"title":"Stream Blueprint - October CMS - 5.x","titleTemplate":false,"description":"Blueprint Type","frontmatter":{"previousPath":"cms/tailor/blueprints.md#stream-entries","subtitle":"Blueprint Type","shortname":"Stream"},"headers":[],"relativePath":"5.x/handbook/blueprint-types/stream.md","filePath":"5.x/handbook/blueprint-types/stream.md"}'),i={name:"5.x/handbook/blueprint-types/stream.md"};function u(d,e,k,m,h,y){const n=s("pre-heading"),t=s("post-heading");return p(),l("div",null,[a(n),e[0]||(e[0]=r("h1",null,"Stream Blueprint",-1)),a(t),e[1]||(e[1]=c(`<p>The <code>stream</code> type is used for time-based entries that are often listed in chronological order. This is useful for publishing recent activity, such as a Blog section. The following defines a <strong>Blog</strong> feed section with a Post Content (<code>content</code>) rich editor field.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token key atrule">handle</span><span class="token punctuation">:</span> Blog\\Post
<span class="token key atrule">type</span><span class="token punctuation">:</span> stream
<span class="token key atrule">name</span><span class="token punctuation">:</span> Blog Post

<span class="token key atrule">fields</span><span class="token punctuation">:</span>
    <span class="token key atrule">content</span><span class="token punctuation">:</span>
        <span class="token key atrule">label</span><span class="token punctuation">:</span> Post Content
        <span class="token key atrule">type</span><span class="token punctuation">:</span> richeditor
</code></pre></div><p>The <code>defaultSort</code> property is used to set the default sorting column when the blueprint record is displayed as a list. This will be set to the published date by default.</p><div class="language-yaml extra-class"><pre class="language-yaml"><code><span class="token key atrule">handle</span><span class="token punctuation">:</span> Blog\\Post
<span class="token key atrule">type</span><span class="token punctuation">:</span> stream
<span class="token key atrule">name</span><span class="token punctuation">:</span> Blog Post

<span class="token key atrule">defaultSort</span><span class="token punctuation">:</span>
    <span class="token key atrule">column</span><span class="token punctuation">:</span> title
    <span class="token key atrule">direction</span><span class="token punctuation">:</span> asc
</code></pre></div><p>The <a href="./entry.html">entry blueprint properties</a> are also supported, including <a href="./entry.html#content-groups">content groups</a> and <a href="./entry.html#custom-messages">custom messages</a>.</p>`,5))])}const _=o(i,[["render",u]]);export{f as __pageData,_ as default};
