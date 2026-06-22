import { Router } from 'express'
import { readFile, writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

const router = Router()
const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'profile.json')

async function ensureDataFile() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true })
  }
  if (!existsSync(DATA_FILE)) {
    await writeFile(DATA_FILE, JSON.stringify({ profile: {}, habits: [] }, null, 2))
  }
}

router.get('/', async (req, res) => {
  await ensureDataFile()
  const raw = await readFile(DATA_FILE, 'utf-8')
  res.json(JSON.parse(raw))
})

router.post('/', async (req, res) => {
  await ensureDataFile()
  const { profile, habits } = req.body ?? {}

  const payload = {
    profile: profile ?? {},
    habits: habits ?? [],
    updatedAt: new Date().toISOString()
  }

  await writeFile(DATA_FILE, JSON.stringify(payload, null, 2))
  res.json(payload)
})

export default router
