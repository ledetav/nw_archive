import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import cp from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function projectOrderPlugin() {
  const virtualModuleId = 'virtual:project-order'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  function getProjectDates() {
    const dataDir = path.resolve(__dirname, 'src/data')
    if (!fs.existsSync(dataDir)) return {}

    const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.json'))
    const dates = {}

    for (const f of files) {
      const fullPath = path.join(dataDir, f)
      let timestamp = 0

      // 1. Попытка прочитать createdAt или order из самого JSON
      try {
        const content = JSON.parse(fs.readFileSync(fullPath, 'utf8'))
        if (content.createdAt) {
          const parsed = new Date(content.createdAt).getTime()
          if (!isNaN(parsed)) timestamp = parsed
        } else if (content.order !== undefined) {
          timestamp = Number(content.order) * 1000
        }
      } catch {
        // ignore
      }

      // 2. Если в JSON не указано, проверяем первый коммит добавления файла в Git
      if (!timestamp) {
        try {
          const gitPath = `src/data/${f}`
          const out = cp
            .execSync(`git log --diff-filter=A --format=%aI -1 -- "${gitPath}"`, {
              encoding: 'utf8',
              stdio: ['pipe', 'pipe', 'ignore'],
            })
            .trim()
          if (out) {
            const parsed = new Date(out).getTime()
            if (!isNaN(parsed)) timestamp = parsed
          }
        } catch {
          // ignore
        }
      }

      // 3. Fallback: время создания файла на диске
      if (!timestamp) {
        try {
          const stat = fs.statSync(fullPath)
          timestamp = stat.birthtimeMs || stat.ctimeMs || stat.mtimeMs || Date.now()
        } catch {
          timestamp = Date.now()
        }
      }

      dates[f] = timestamp
    }

    return dates
  }

  return {
    name: 'vite-plugin-project-order',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const dates = getProjectDates()
        return `export default ${JSON.stringify(dates)};`
      }
    },
    handleHotUpdate({ file, server }) {
      if (file.includes('src/data') && file.endsWith('.json')) {
        const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectOrderPlugin()],
  server: {
    host: true,
    port: 5173,
    watch: {
      usePolling: true,
      interval: 100,
    },
    hmr: {
      overlay: true,
    },
  },
})
