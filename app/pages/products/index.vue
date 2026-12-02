<script setup lang="ts">
import { formatServerTime, getProducts, type Product } from '~~/shared/utils/products'

interface CatalogPayload {
  fetchedAt: string
  fetchedAtIso: string
  products: Product[]
}

const { data, error } = await useAsyncData('catalog', (): CatalogPayload => {
  return {
    fetchedAt: formatServerTime(),
    fetchedAtIso: new Date().toISOString(),
    products: getProducts()
  }
})

if (error.value || !data.value) {
  throw createError({
    statusCode: 500,
    statusMessage: 'Не удалось загрузить каталог',
    fatal: true
  })
}

const catalog = computed(() => data.value as CatalogPayload)
const { addToCart } = useCart()

useSeoMeta({
  title: 'Каталог — solara',
  description: 'Актуальные цены и наличие цифровых товаров. Страница рендерится на сервере при каждом запросе.'
})
</script>

<template>
  <div>
    <p class="render-note">
      SSR: HTML собран на сервере при этом запросе —
      <time :datetime="catalog.fetchedAtIso">{{ catalog.fetchedAt }}</time>
    </p>
    <ProductList :products="catalog.products" @add-to-cart="addToCart" />
  </div>
</template>
