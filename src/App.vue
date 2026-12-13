<template>
  <div class="site-shell">
    <div class="topline">
      <div class="wrap topline-inner">
        <span>Neodvisno. Neobičajno. Vsak dan po svoje.</span>
        <span class="topline-right">Slovenija <span aria-hidden="true">✳</span> Svet</span>
      </div>
    </div>

    <header class="masthead wrap">
      <div class="masthead-side masthead-left">
        <span class="side-label">Pogled na svet</span>
        <span>z malo drugačne strani</span>
      </div>
      <RouterLink class="brand" to="/" aria-label="Iz zanesljivih virov, domača stran">
        <span class="brand-kicker">Časopis za radovedne</span>
        <span class="brand-name">Iz zanesljivih virov<span class="brand-dot">.</span></span>
        <span class="brand-subtitle">Vse, kar je vredno vzeti z rezervo.</span>
      </RouterLink>
      <div class="masthead-side masthead-right">
        <span class="side-label">Posebna izdaja</span>
        <span>za vsak slučaj</span>
      </div>
    </header>

    <nav class="navigation wrap" aria-label="Glavna navigacija">
      <RouterLink to="/">Naslovnica</RouterLink>
      <RouterLink to="/o-nas">O nas</RouterLink>
      <span class="nav-note">Dobrodošli na drugi strani novic <span aria-hidden="true">↗</span></span>
    </nav>

    <main class="wrap main-content">
      <RouterView />
    </main>

    <footer class="footer">
      <div class="wrap footer-inner">
        <div>
          <RouterLink class="footer-brand" to="/">Iz zanesljivih virov<span>.</span></RouterLink>
          <p>Za boljši pregled nad manj pomembnimi stvarmi.</p>
        </div>
        <div class="footer-end">
          <RouterLink to="/o-nas">O nas</RouterLink>
          <p>Satirična stran. Zgodbe so izmišljene.</p>
        </div>
      </div>
    </footer>
  </div>
</template>
