import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { formatServerTime } from '../../shared/utils/products'

export interface BuildStamp {
  generatedAt: string
  generatedAtIso: string
}

const stampFile = join(process.cwd(), '.data', 'ssg-build-time.json')

export function writeBuildStamp(): BuildStamp {
  const date = new Date()
  const stamp: BuildStamp = {
    generatedAt: formatServerTime(date),
    generatedAtIso: date.toISOString()
  }

  mkdirSync(dirname(stampFile), { recursive: true })
  writeFileSync(stampFile, JSON.stringify(stamp))
  return stamp
}

export function readBuildStamp(): BuildStamp {
  if (!existsSync(stampFile)) {
    return writeBuildStamp()
  }

  return JSON.parse(readFileSync(stampFile, 'utf8')) as BuildStamp
}
