import { getStaticPaths } from './shared/utils/products'
import { writeBuildStamp } from './server/utils/build-stamp'

const productRoutes = getStaticPaths()

if (process.env.npm_lifecycle_event === 'dev') {
  writeBuildStamp()
}

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: true,
  css: ['~/styles/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'solara — Digital Store',
      meta: [
        {
          name: 'description',
          content: 'Интернет-магазин цифровых товаров solara'
        }
      ]
    }
  },
  routeRules: {
    '/': { redirect: '/products' },
    '/products': { ssr: true, prerender: false },
    '/products/**': { prerender: true }
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: productRoutes
    }
  },
  hooks: {
    'prerender:routes'(ctx) {
      writeBuildStamp()

      for (const route of productRoutes) {
        ctx.routes.add(route)
      }
    }
  }
})
