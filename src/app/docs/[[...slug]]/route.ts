import fs from 'node:fs/promises'
import path from 'node:path'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const BUILD_DIR = path.join(process.cwd(), 'docs-preview', 'build')

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}

async function readIfExists(filePath: string) {
  try {
    const stat = await fs.stat(filePath)
    if (!stat.isFile()) return null
    return await fs.readFile(filePath)
  } catch {
    return null
  }
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params

  if (slug.length === 1 && (slug[0] === 'contact' || slug[0] === 'sandbox')) {
    return NextResponse.redirect(new URL('/contact', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3003'))
  }

  const safeSegments = slug.filter((segment) => segment && segment !== '.' && segment !== '..' && !segment.includes('\\'))
  const relativePath = safeSegments.join('/')
  if (relativePath.includes('..')) {
    return new NextResponse('Not found', { status: 404 })
  }

  const base = path.resolve(BUILD_DIR)
  const candidates: string[] = []

  if (!relativePath) {
    candidates.push(path.join(base, 'index.html'))
  } else {
    candidates.push(path.join(base, relativePath))
    candidates.push(path.join(base, `${relativePath}.html`))
    candidates.push(path.join(base, relativePath, 'index.html'))
  }

  let filePath: string | undefined
  let data: Buffer | null = null

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate)
    if (!resolved.startsWith(base + path.sep) && resolved !== base) continue
    const content = await readIfExists(resolved)
    if (content) {
      filePath = resolved
      data = content
      break
    }
  }

  if (!data || !filePath) {
    const notFound = await readIfExists(path.join(base, '404.html'))
    if (notFound) {
      return new NextResponse(new Uint8Array(notFound), {
        status: 404,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      })
    }
    return new NextResponse('Not found', { status: 404 })
  }

  const extension = path.extname(filePath).toLowerCase()
  const contentType = MIME_TYPES[extension] || 'application/octet-stream'
  const isHtml = extension === '.html'

  return new NextResponse(new Uint8Array(data), {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': isHtml ? 'public, max-age=0, must-revalidate' : 'public, max-age=31536000, immutable',
    },
  })
}
