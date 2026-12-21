'use server'

import { mkdir, writeFile } from 'fs/promises'
import path from 'path'
import { put } from '@vercel/blob'
import { isAdmin } from '@/lib/admin-auth'

export async function uploadImage(formData: FormData) {
  if (!(await isAdmin())) throw new Error('Unauthorized')

  const file = formData.get('file')
  if (!(file instanceof File) || file.size === 0) {
    return { error: 'Ni izbrane datoteke.' }
  }
  if (!file.type.startsWith('image/')) {
    return { error: 'Datoteka mora biti slika.' }
  }

  const ext = file.name.split('.').pop() || 'jpg'
  const filename = `${crypto.randomUUID()}.${ext}`

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const dir = path.join(process.cwd(), 'public', 'uploads')
      await mkdir(dir, { recursive: true })
      await writeFile(
        path.join(dir, filename),
        Buffer.from(await file.arrayBuffer()),
      )
      return { url: `/uploads/${filename}` }
    } catch (err) {
      console.error('Local upload failed:', err)
      return { error: 'Nalaganje v shrambo ni uspelo. Poskusite znova.' }
    }
  }

  const key = `aam/${filename}`

  try {
    const blob = await put(key, file, {
      access: 'public',
      addRandomSuffix: false,
      contentType: file.type,
    })
    return { url: blob.url }
  } catch (err) {
    console.error('Blob upload failed:', err)
    return { error: 'Nalaganje v shrambo ni uspelo. Poskusite znova.' }
  }
}
