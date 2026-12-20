import { useEffect, useState } from 'react'
import Field from './Field'
import './App.css'

const github = 'https://github.com/larrygo4git'
const topics = [
  {
    title: 'LLM Inference',
    path: 'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
    zh: '批处理和缓存策略如何影响大语言模型的首字延迟与吞吐量？',
    en: 'How do batching and caching affect time to first token and throughput?',
  },
  {
    title: 'Distributed Systems',
    path: 'M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4M5 16v-4h14v4',
    zh: '当模型跨越多张 GPU 时，怎样让计算与通信并行，减少设备等待？',
    en: 'How can computation overlap with communication to reduce idle time across GPUs?',
  },
  {
    title: 'Observability',
    path: 'M1 12h5l4-10 4 20 4-10h5',
    zh: '如何沿着一次请求的完整路径，找出排队、传输和计算各自的耗时？',
    en: 'How much of a request is spent waiting, transferring data or computing?',
  },
]

export default function App() {
  const [english, setEnglish] = useState(() => localStorage.getItem('language') === 'en')
  const t = (zh: string, en: string) => english ? en : zh
  useEffect(() => {
    document.documentElement.lang = english ? 'en' : 'zh-CN'
    localStorage.setItem('language', english ? 'en' : 'zh')
  }, [english])

  return (
    <>
      <header id="top">
        <div className="wrap bar">
          <a className="brand" href="#top"><img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" />Larry Lai</a>
          <nav aria-label={t('主导航', 'Main navigation')}>
            <a href="#focus">{t('研究方向', 'Research')}</a>
            <a href="#work">{t('项目', 'Projects')}</a>
            <button onClick={() => setEnglish(!english)} lang={english ? 'zh-CN' : 'en'}>
              {t('EN', '中文')}
            </button>
          </nav>
        </div>
      </header>
      <main>
        <section className="wrap hero">
          <div className="intro">
            <div className="eyebrow"><span />AI SYSTEMS</div>
            <h1>Larry Lai<b>.</b></h1>
            <p>{t('从模型推理到分布式计算，我关注如何让 AI 系统在有限的算力下，更快、更稳定地响应每一次请求。',
              'I explore how inference and distributed computing can make AI systems faster and more reliable on limited hardware.')}</p>
            <div className="actions">
              <a className="primary" href="#work">{t('查看项目', 'View projects')} <span>↓</span></a>
              <a href={github}>GitHub <span>↗</span></a>
            </div>
          </div>
          <Field english={english} />
        </section>
        <section className="wrap block" id="focus">
          <h2><small>01 /</small>{t('研究方向', 'Research interests')}</h2>
          <div className="cards">
            {topics.map(topic => (
              <article key={topic.title}>
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d={topic.path}/></svg>
                <h3>{topic.title}</h3>
                <p>{t(topic.zh, topic.en)}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap block" id="work">
          <h2><small>02 /</small>{t('项目', 'Projects')}</h2>
          <a className="project" href={github + '/ai'}>
            <div>
              <h3>{t('个人主页与三维粒子实验', 'Personal site and 3D particle study')}</h3>
              <p>React · TypeScript · Vite · Canvas</p>
            </div>
            <span aria-label={t('项目仓库', 'Repository')}>↗</span>
          </a>
          <a className="more" href={github + '?tab=repositories'}>{t('浏览全部公开仓库', 'All public repositories')} ↗</a>
        </section>
      </main>
      <footer className="wrap bar">
        <a href={github}>@larrygo4git</a>
        <a href="#top">{t('回到顶部', 'Back to top')} ↑</a>
      </footer>
    </>
  )
}
