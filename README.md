<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Rick_and_Morty.svg" alt="Rick and Morty" width="500">
</p>

<h2>Configuração</h2>

<ol>
  <li>Clone o repositório;</li>
  <li><code>composer install</code>;</li>
  <li><code>npm install</code>;</li>
  <li>Configure <code>.env</code> digitando seu username e password e com seu banco MySQL;</li>
  <li>Gere um APP_KEY digitando <code>php artisan key:generate</code>;</li>
  <li><code>php artisan migrate</code>;</li>
  <li><code>npm run dev</code> (em um terminal) e <code>php artisan serve</code> (em outro);</li>
  <li>Acesse <code>http://localhost:8000</code> ou <code>http://127.0.0.1:8000</code>;</li>
</ol>

<h2>Rotas principais</h2>

<ul>
  <li><code>/</code> - Lista de personagens com filtros e paginação.</li>
  <li><code>/characters/{id}</code> - Detalhe de um personagem.</li>
</ul>

<h2>Tecnologias</h2>

<ul>
  <li>Laravel</li>
  <li>React + Inertia</li>
  <li>Tailwind CSS</li>
  <li>MySQL</li>
</ul>