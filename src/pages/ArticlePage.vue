<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { articles, formatDate } from '../articles'
import NotFoundPage from './NotFoundPage.vue'

const route = useRoute()
const article = computed(() => articles.find((item) => item.slug === route.params.slug))
</script>

<template>
  <article v-if="article" class="article-page">
    <RouterLink to="/" class="back-link">← Nazaj na naslovnico</RouterLink>
    <p class="eyebrow"><span class="red-dot"></span> Iz uredništva</p>
    <h1>{{ article.title }}</h1>
    <p class="article-deck">{{ article.description }}</p>
    <div class="byline article-byline">
      <span>{{ article.author }}</span><span class="byline-dot">·</span><time :datetime="article.date">{{ formatDate(article.date) }}</time>
    </div>
    <div class="article-body" v-html="article.html"></div>
    <div class="article-end">✳</div>
    <RouterLink to="/" class="read-link">Nazaj na naslovnico <span aria-hidden="true">↗</span></RouterLink>
  </article>
  <NotFoundPage v-else />
</template>
