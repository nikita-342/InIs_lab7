import { getProductById } from '../../../shared/utils/products'
import { readBuildStamp } from '../../utils/build-stamp'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const product = getProductById(id)

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Товар не найден'
    })
  }

  const stamp = readBuildStamp()

  return {
    generatedAt: stamp.generatedAt,
    generatedAtIso: stamp.generatedAtIso,
    product
  }
})
