<script setup>
import { articles, formatDate } from '../articles'

const [lead, ...rest] = articles
</script>

<template>
  <div class="section-bar">
    <span>Naslovnica</span>
    <span>Novice z drugega zornega kota <span aria-hidden="true">✳</span></span>
  </div>

  <section class="intro">
    <div>
      <p class="eyebrow"><span class="red-dot"></span> Dobro obveščeni, po svoje</p>
      <h1>Novice, ki jih<br /><em>niste pričakovali.</em></h1>
    </div>
    <p class="intro-copy">Za trenutke, ko je resničnost že sama po sebi dovolj nenavadna.</p>
  </section>

  <section v-if="lead" class="lead-grid" aria-label="Najnovejši članek">
    <div class="lead-copy">
      <div class="article-label"><span>V ospredju</span><span class="label-line"></span><span>01</span></div>
      <RouterLink :to="`/novice/${lead.slug}`" class="headline-link">
        <h2>{{ lead.title }}</h2>
      </RouterLink>
      <p class="lead-description">{{ lead.description }}</p>
      <div class="byline">
        <span>{{ lead.author }}</span><span class="byline-dot">·</span><time :datetime="lead.date">{{ formatDate(lead.date) }}</time>
      </div>
      <RouterLink :to="`/novice/${lead.slug}`" class="read-link">Preberi zgodbo <span aria-hidden="true">↗</span></RouterLink>
    </div>
    <RouterLink :to="`/novice/${lead.slug}`" class="lead-art" aria-label="Preberi najnovejšo zgodbo">
      <span class="art-corner">IZ POSEBNE IZDAJE</span>
      <span class="art-paper" aria-hidden="true">
        <span class="art-paper-top">IZ ZANESLJIVIH VIROV</span>
        <span class="art-paper-line"></span>
        <span class="art-paper-title">DOBRO<br />OBVEŠČENI<span>.</span></span>
        <span class="art-paper-rule"></span>
        <span class="art-paper-bottom">VSE JE POD NADZOROM*<br /><small>* kolikor nam je znano</small></span>
      </span>
      <span class="art-stamp" aria-hidden="true">PREVERJENO<br /><strong>✓</strong><br />SKORAJ</span>
      <span class="art-caption">ILUSTRACIJA: UREDNIŠTVO</span>
    </RouterLink>
  </section>

  <section v-if="rest.length" class="more-news">
    <div class="section-heading"><h2>Še iz uredništva</h2><span>Vredno vaše pozornosti <span aria-hidden="true">↗</span></span></div>
    <div class="article-grid">
      <article v-for="article in rest" :key="article.slug" class="article-card">
        <time :datetime="article.date">{{ formatDate(article.date) }}</time>
        <RouterLink :to="`/novice/${article.slug}`"><h3>{{ article.title }}</h3></RouterLink>
        <p>{{ article.description }}</p>
        <RouterLink :to="`/novice/${article.slug}`" class="read-link">Preberi zgodbo <span aria-hidden="true">↗</span></RouterLink>
      </article>
    </div>
  </section>
  <section v-else-if="lead" class="editor-note">
    <span class="note-icon" aria-hidden="true">✳</span>
    <div><strong>Šele začenjamo.</strong><p>V uredništvu že pripravljamo nove zgodbe. Ostanite z nami.</p></div>
    <span class="note-signoff">Vaše uredništvo <span aria-hidden="true">↗</span></span>
  </section>
  <p v-else>Trenutno še ni objavljenih člankov.</p>
</template>
