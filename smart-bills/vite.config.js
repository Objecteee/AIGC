import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {createStyleImportPlugin} from 'vite-plugin-style-import'
import path from 'path'
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    createStyleImportPlugin({
      libs: [
        {
          libraryName: 'zarm',
          esModule: true,
          resolveStyle: (name) => {
            return `zarm/es/${name}/style/css`;
          },
        },
      ]
    })],
    css:{
        modules:{
          localsConvention:'dashesOnly'
        }
      },
    resolve: {
      alias:{
        //__dirname 是当前文件的绝对路径
        '@': path.resolve(__dirname, 'src'),
        'utils':path.resolve(__dirname,'src/utils'),
      }
    },
    server:{
      proxy:{
        '/api':{
          target:'http://127.0.0.1:7001/',
          changeOrigin:true,
          // 重写
          rewrite:(path)=>path.replace(/^\/api/,'')
        }
      }
    }
})
