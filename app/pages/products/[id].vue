<script setup lang="ts">
import { getProducts, type Product } from '~~/shared/utils/products'

interface ProductPayload {
  generatedAt: string
  generatedAtIso: string
  product: Product
}

const route = useRoute()

function readId() {
  const raw = route.params.id
  return Number(Array.isArray(raw) ? raw[0] : raw)
}

const requestFetch = useRequestFetch()

const { data, error } = await useAsyncData(
  () => `product-${readId()}`,
  () => requestFetch<ProductPayload>(`/api/products/${readId()}`)
)

if (error.value || !data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Товар не найден',
    fatal: true
  })
}

const page = computed(() => data.value as ProductPayload)
const otherProducts = computed(() =>
  getProducts().filter((product) => product.id !== page.value.product.id)
)
const { addToCart } = useCart()

useSeoMeta({
  title: () => `${page.value.product.title} — solara`,
  description: () => page.value.product.details
})
</script>

<template>
  <div class="product-page">
    <p class="render-note">
      SSG: HTML сгенерирован один раз при сборке —
      <time :datetime="page.generatedAtIso">{{ page.generatedAt }}</time>
    </p>

    <NuxtLink to="/products" class="back">← В каталог</NuxtLink>
    <ProductDetails :product="page.product" @add-to-cart="addToCart" />

    <nav class="others" aria-label="Другие товары">
      <h2>Другие товары</h2>
      <ul>
        <li v-for="product in otherProducts" :key="product.id">
          <NuxtLink :to="`/products/${product.id}`">{{ product.title }} — ${{ product.price }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.back {
  display: inline-block;
  margin: 0 0 20px;
  color: #635bff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.back:hover {
  text-decoration: underline;
}

.others {
  margin-top: 28px;
}

.others h2 {
  margin: 0 0 12px;
  font-size: 18px;
}

.others ul {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.others a {
  color: #3d35c4;
  font-weight: 600;
  text-decoration: none;
}

.others a:hover {
  text-decoration: underline;
}
</style>
