# Movies
<p>Movie search page with features:</p>
<ul>
    <li>when the page loads user sees a daily popular films list (according to the API version);</li>
    <li>user can find a movie by name (by search), after submitting he/she will see a list of films;</li>
    <li>when user clicks on a movie card (on the popular movies list  or on the search results list) he/she is
     redirected to the page with movie description information;</li>
    <li>when user clicks on the favorites icon  - this movie adds to favorites list
    ;</li>
    <li>user has an ability to edit the favorite movies list on the Favorites page (delete movies from the list)</li>
</ul>

<h2>Task</h2>
<a href="https://redmine.codeit.com.ua/issues/53452" target="_blank">https://redmine.codeit.com.ua/issues/53452</a>

<h2>Installation</h2>
<ol>
    <li>Clone repository <code>https://gitlab.codeit.com.ua/InnaBondarenko/movies.git</code></li>
    <li>From the root directory run command <code>npm install</code> (this'll install node_modules)</li>
    <li>Run command <code>npm run build</code> to compile files to dist/ directory</li>
    <li>To start local development with auto-watcher run command <code>npm run start</code></li>
    <li>All changes should be done in <code>src</code> folder</li>
</ol>

<h2>Using</h2>
<p>Open index.html from dist/ directory</p>

<h2>Commands</h2>
<ul>
    <li>Webpack development with watcher: <code>npm run start</code></li>
    <li>Webpack development: <code>npm run dev</code></li>
    <li>Webpack production: <code>npm run build</code></li>
</ul>