// کپی کردن index.html به 404.html تا لینک‌های مستقیم روی GitHub Pages هم کار کنند.
import { copyFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
