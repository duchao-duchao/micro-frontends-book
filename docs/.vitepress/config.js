import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '微前端学习指南',
  description: '深入理解微前端架构与实践',
  
  // 主题配置
  themeConfig: {
    // 网站标题
    siteTitle: '微前端学习指南',
    
    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      // { text: '实战案例', link: '/examples/' },
      // { text: '最佳实践', link: '/best-practices/' }
    ],

    // 侧边栏
    sidebar: {
      '/guide/': [
        {
          text: '基础概念',
          items: [
            { text: '什么是微前端', link: '/guide/what-is-microfrontend' },
          ]
        },
        {
          text: '核心技术',
          items: [
            { text: 'Single-SPA', link: '/guide/single-spa' },
            { text: 'Module Federation', link: '/guide/module-federation' },
            { text: 'qiankun', link: '/guide/qiankun' }
          ]
        }
      ],
      // '/examples/': [
      //   {
      //     text: '实战案例',
      //     items: [
      //       { text: 'React + Vue 混合应用', link: '/examples/react-vue' },
      //       { text: '多团队协作项目', link: '/examples/multi-team' },
      //       { text: '渐进式迁移', link: '/examples/migration' }
      //     ]
      //   }
      // ],
      // '/best-practices/': [
      //   {
      //     text: '最佳实践',
      //     items: [
      //       { text: '架构设计', link: '/best-practices/architecture' },
      //       { text: '性能优化', link: '/best-practices/performance' },
      //       { text: '部署策略', link: '/best-practices/deployment' }
      //     ]
      //   }
      // ]
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/duchao-duchao/micro-frontends-book' }
    ],

    // 页脚
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2024 微前端实战指南'
    },

    // 搜索
    search: {
      provider: 'local'
    }
  },

  // 构建配置
  base: '/',
  outDir: '../dist',
  
  // Markdown 配置
  markdown: {
    lineNumbers: true
  }
})