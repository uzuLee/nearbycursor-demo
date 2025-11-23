import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages 배포 시 레포지토리 이름으로 변경 (예: '/my-repo/')
  // 루트 도메인 사용 시 '/'로 설정
  base: '/nearbycursor-demo/',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist'
  }
})
