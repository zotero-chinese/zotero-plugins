import type { PluginInfoBase } from './types.js'

/** Local catalog; selectors retain historical versions and discover new releases. */
export const plugins: PluginInfoBase[] = [
  {
    repo: '00sapo/zotero-sidebrowser',
    summaryZh: '在侧栏使用网页聊天服务，可随消息发送选定的论文元数据、批注与附件，需对应网页账户并受其服务额度限制。',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.1',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.1',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.1',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.1',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.0',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.0',
        assetName: 'sidebrowser.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.0',
        assetName: 'sidebrowser.xpi',
      },
    ],
    tags: [
      'ai',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: '00sapo/zotero-skimming',
    summaryZh: '为 PDF 句子评分并预览、保存重点高亮，基础评分可离线运行，摘要和语义比较需本地 Ollama 模型或自行配置远程 API。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-skimming.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-skimming.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: '018/zotcard',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v4.0',
        assetName: 'zotcard-4.0.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v4.0',
        assetName: 'zotcard-4.0.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v4.0',
        assetName: 'zotcard-4.0.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v4.0',
        assetName: 'zotcard-4.0.1.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v2.8',
        assetName: 'zotcard-2.8.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.3',
        assetName: 'zotcard-3.3.0.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: '018/zotero-excalidraw',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0',
        assetName: 'zotero-excalidraw-2.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0',
        assetName: 'zotero-excalidraw-2.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0',
        assetName: 'zotero-excalidraw-2.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.0',
        assetName: 'zotero-excalidraw-2.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1',
        assetName: 'zotero-excalidraw-1.1.0.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: '1654842532/zotero-ai-assistant',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.3',
        assetName: 'zotero-ai-assistant-v1.1.3.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: '1ywan/zotero-odh',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.6',
        assetName: 'zotero-odh.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.6',
        assetName: 'zotero-odh.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.6',
        assetName: 'zotero-odh.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.6',
        assetName: 'zotero-odh.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.5',
        assetName: 'zotero-odh.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: '4965898/zotero-AI-OCR',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.14.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.14.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.14.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.14.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.14.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.13.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.13.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.13.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.13.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.13.0/ai-ocr.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/4965898/Zotero-AI-OCR/releases/download/v1.9.7/ai-ocr.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: '4season/zotero-reading-shelf',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.3',
        assetName: 'zotero-reading-shelf-1.5.3.xpi',
      },
    ],
    tags: [
      'interface',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: '54yyyu/zotero-mcp',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.18.0',
        assetName: 'zotero-agent.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.18.0',
        assetName: 'zotero-agent.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.18.0',
        assetName: 'zotero-agent.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.18.0',
        assetName: 'zotero-agent.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.18.0',
        assetName: 'zotero-agent.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.18.0',
        assetName: 'zotero-agent.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.18.0',
        assetName: 'zotero-agent.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: '6forwater29/citation-dialogue',
    nameZh: '文献对话',
    summaryZh: '查看论文引文图谱，连接 Obsidian、Notion 和本地 MCP。',
    keywords: [
      '引文图谱',
      'Obsidian',
      'Notion',
      'MCP',
    ],
    releases: [],
    tags: [
      'visualization',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: '9tzicoo/zotero-true-color',
    nameZh: 'PDF 原色框选',
    summaryZh: '在 PDF 深色模式下框选图表，恢复选区原色，正文保持深色。选区仅在本次阅读中保留，不修改文件或批注。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，无需注册或购买第三方服务。',
    },
    keywords: [
      'True Color',
      '原色框选',
      '深色模式',
      '暗色模式',
      '图表配色',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Agoniedi/zotero-youyayi',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.5.0',
        assetName: 'youyayi-1.5.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.0',
        assetName: 'youyayi-1.5.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.5.0',
        assetName: 'youyayi-1.5.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.5.0',
        assetName: 'youyayi-1.5.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.5.0',
        assetName: 'youyayi-1.5.0.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ahulax/reference-pack',
    summaryZh: '从含 Zotero 引文的 DOCX、分类或所选条目整理和导出参考文献 PDF，并检查撤稿、重复引用和缺失信息。',
    disclosure: {
      pricing: [
        'freemium',
        'one-time',
      ],
      openSource: 'open',
      pricingNotes: '缺失 PDF 清单、编号副本和 CSV 免费，引文检查免费显示前 5 项。完整报告、合并 PDF 和索引等可一次性购买许可证解锁。',
    },
    keywords: [
      'Reference Pack',
      '参考文献合集',
      '引文检查',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '1.3.1',
        assetName: 'reference-pack.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.3.1',
        assetName: 'reference-pack.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'aidecameron/zotero-annotation-color-customizer',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: '1.1.2',
        assetName: 'annotation-color-customizer-1.1.2.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'airalinknowledge/zotero-book-splitter',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.14.2',
        assetName: 'zoterobooksplitter0.14.2.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'alansirius/Zotero-Exitem',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.2',
        assetName: 'zotero-exitem.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'AlexGrandbell/zotero-wdim',
    nameZh: '和意为',
    summaryZh: '在 PDF 选区或页面添加问号批注，标记阅读疑问。',
    keywords: [
      '问号',
      '批注',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'alexplaka/Zocrates',
    summaryZh: '提供文库问答、证据摘录与文献关系分析；需本地 Python 后端、模型 API 或本地模型，项目建议至少 8 GB 内存及约 7 GB 磁盘空间。',
    keywords: [
      'AI',
      '研究助手',
      '证据溯源',
      'MCP',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
      'visualization',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'alima-webdev/zotero-review-assistant',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.2',
        assetName: 'zotero-review-assistant.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Alioth5670/zotero-metadata-reconciler',
    nameZh: '文献版本核对',
    summaryZh: '查找论文的不同版本，预览来源与字段差异后核对文献类型和元数据，支持 Scholar、arXiv 和 DOI 信息补全。',
    keywords: [
      '文献版本核对',
      'Metadata Reconciler',
      '元数据',
      'Scholar',
      'arXiv',
      'DOI',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.22',
        assetName: 'metadata-reconciler-zotero10-0.1.22.xpi',
      },
    ],
    tags: [
      'metadata',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'all11250/zotero-selection-translator',
    nameZh: '划词翻译',
    summaryZh: '在阅读器中划词翻译并将译文保存到批注；AI 上下文开启时还会发送论文标题和摘要，API Key 明文保存在本机配置中。',
    keywords: [
      '划词翻译',
      'Selection Translator',
      'DeepL',
      'AI 翻译',
      '批注评论',
    ],
    releases: [],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'AllanChain/zotero-arxiv-workflow',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.4.3',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.3',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.3',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.3',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.6',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.2',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.2',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.2',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.1',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.1',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.1',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.0',
        assetName: 'zotero-arxiv-workflow.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Alleyf/zotero-duplicate-cleaner',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.15.6',
        assetName: 'zotero-dedup-plugin-0.15.6.xpi',
      },
    ],
    tags: [
      'utility',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ANDYPENG09/zotero-ima-sync',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.0.1',
        assetName: 'zotero-ima-sync-0.0.1.xpi',
      },
    ],
    tags: [
      'integration',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'anfang886/zotero-doi-column',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.1',
        assetName: 'doi-column.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ANGJustinl/zotero-plugin-hjfy',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.3',
        assetName: '-ar-xiv-.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Anze-Xie/Zotero-HoverGloss',
    summaryZh: '保存 Translate for Zotero 的划词译文，悬停时重新显示，可编辑或删除。译文保存在 Zotero 子笔记或本地文件中。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费，需搭配 Translate for Zotero。翻译费用取决于该插件中选择的翻译服务。',
    },
    keywords: [
      'HoverGloss',
      '悬浮译文',
      '划词翻译',
    ],
    releases: [],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Aquascend/zotero-metafolio',
    nameZh: '书目拾页',
    summaryZh: '从期刊文章、学位论文和中国专利 PDF 离线提取元数据，核对原文并修改后创建 Zotero 条目。',
    keywords: [
      'MetaFolio',
      'PDF 元数据',
      '离线识别',
      '期刊文章',
      '学位论文',
      '中国专利',
    ],
    releases: [],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Ares960826/zotero-grouptag',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.1',
        assetName: 'zotero-grouptag.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.1',
        assetName: 'zotero-grouptag.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.1',
        assetName: 'zotero-grouptag.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.2.1',
        assetName: 'zotero-grouptag.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'zotero-grouptag.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'arqueon/zotero-dux-theme',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.1',
        assetName: 'dux-theme%40arqueon.org.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.1',
        assetName: 'dux-theme%40arqueon.org.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.1',
        assetName: 'dux-theme%40arqueon.org.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.1',
        assetName: 'dux-theme%40arqueon.org.xpi',
      },
    ],
    tags: [
      'interface',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'arqueon/zotero-tagnavigator',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.0',
        assetName: 'zotero-tag-navigator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.0',
        assetName: 'zotero-tag-navigator.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.0',
        assetName: 'zotero-tag-navigator.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.0.0',
        assetName: 'zotero-tag-navigator.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.1',
        assetName: 'zotero-tag-navigator.xpi',
      },
    ],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'artkuo/ZotGlance',
    summaryZh: '在文献列表按空格显示标题、作者、摘要与附件等概览，支持按显示列和作者姓氏输入定位条目。',
    releases: [],
    tags: [
      'interface',
      'productivity',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'ashenp/palingo-zotero',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
        'usage-based',
      ],
      openSource: 'open',
      pricingNotes: '需登录 Palingo 账号。免费版每 30 天有 300 万积分，单篇最多 100 页；可订阅提高额度及页数上限，或另购积分补充额度。',
    },
    summaryZh: '将所选论文 PDF 上传至 Palingo 云端翻译，生成保留公式和排版的双语或单语 PDF 附件。',
    keywords: [
      'Palingo',
      'PDF 翻译',
      '双语对照',
      '全文翻译',
      '学术翻译',
    ],
    releases: [],
    tags: [
      'reader',
      'ai',
      'attachment',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Asianfleet/mineru-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.8',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.9.8',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.9.8',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.9.8',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.4',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.9.4',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.9.4',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.9.4',
        assetName: 'mineru-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.3',
        assetName: 'mineru-for-zotero.xpi',
      },
    ],
    tags: [
      'reader',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'asmpro7/provenance',
    summaryZh: '在本机将论文或草稿与文库 PDF 比较，显示文本重合、近似改写及附近引用情况，支持导出报告。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'provenance-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'provenance-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'provenance-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'provenance-1.0.0.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'assetfeed/zotero-assetfeed',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
      ],
      openSource: 'open',
      pricingNotes: '检测需使用 AssetFeed API Key。免费方案每月提供 100 点，更多额度可订阅付费方案。',
    },
    summaryZh: '将选定摘要或笔记发送至 AssetFeed 估计 AI 生成比例。需 API Key 和服务额度，密钥在本机配置中明文保存。',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.0.0',
        assetName: 'zotero-assetfeed-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.0.0',
        assetName: 'zotero-assetfeed-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.0',
        assetName: 'zotero-assetfeed-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-assetfeed-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-assetfeed-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'zotero-assetfeed-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'zotero-assetfeed-1.0.0.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Asstrole/zotero-atelier-organon',
    summaryZh: '科研 AI 工作台，可连接本地模型、云端模型和 CLI 助手，支持原文页码跳转和笔记回写。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: 'All plugin features, Blueprint Studio, and local Ollama / LM Studio / CLI agent routing are free. Optional cloud LLM providers use your own API key and bill usage separately.',
    },
    releases: [],
    tags: [
      'ai',
      'notes',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Asstrole/zotero-citation-provenance',
    summaryZh: '核查引文原句、印刷页码及撤稿状态，可选用 Crossref 和 OpenAlex，并导出核查结果。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: 'All features are free, including local verbatim quote and page-locator verification and opt-in public Crossref / OpenAlex retraction checks.',
    },
    releases: [],
    tags: [
      'writing',
      'reader',
      'productivity',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Asstrole/zotero-library-sentinel',
    summaryZh: '检查标题大小写、标签冲突、PDF 文件名、重复条目和缺失附件。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: 'All features are free.',
    },
    releases: [],
    tags: [
      'metadata',
      'attachment',
      'productivity',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Asstrole/zotero-taxonomy-constellation',
    summaryZh: '以可交互画布梳理跨文献关系，支持离线线索发现和 SVG 或 PDF 导出。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: 'All offline epistemic synthesis, Swanson A-B-C bridge detection, Reviewer #2 diagnostics, and SVG/PDF murals are free. Optional AI synthesis uses local Ollama or your own API key (provider bills usage separately).',
    },
    releases: [],
    tags: [
      'visualization',
      'notes',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Asstrole/zotero-taxonomy-notetaker',
    summaryZh: '为 Zotero 笔记添加文字配色、高亮快捷键和悬浮色板。可选 Obsidian 桥接需 ZotFlow 和已同步的条目。',
    releases: [],
    tags: [
      'notes',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Asstrole/zotero-taxonomy-triage',
    summaryZh: '整理 PDF 与笔记批注、生成摘要和可视化导出，支持可选 AI 辅助高亮。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: 'Offline annotation-driven Visual Books, Research Objectives, and Research Radar are free. Optional AI first-pass highlighting uses local Ollama / LM Studio or your own API key (provider bills usage separately).',
    },
    releases: [],
    tags: [
      'reader',
      'ai',
      'notes',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'astro-koko/deepseek-copilot-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.0',
        assetName: 'Deepseek.Copliot-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'Deepseek.Copliot-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.0',
        assetName: 'Deepseek.Copliot-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.2.0',
        assetName: 'Deepseek.Copliot-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'Deepseek.Copliot-1.0.1.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Ausanx/zotero-card-library',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.3',
        assetName: 'zotero-card-library.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'automatio-co/automatio-zotero',
    summaryZh: '让 Automatio 的 AI 在网上查找与选中文献或集合相关的资料，并将回答及来源保存为 Zotero 笔记。使用时会发送问题及条目元数据，包括摘要。',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
        'usage-based',
      ],
      openSource: 'open',
      pricingNotes: '插件本体免费。须注册 Automatio 账号并配置 API 密钥，服务按积分计量，注册赠送的额度用完后需购买付费套餐。',
    },
    keywords: [
      'Automatio',
      '文库问答',
      '相关研究',
      '来源笔记',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.0',
        assetName: 'automatio.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'automatio.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'automatio.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'automatio.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Avi7ii/Zotero-glass',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.50',
        assetName: 'Zotero-Glass-0.2.50.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.50',
        assetName: 'Zotero-Glass-0.2.50.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.49',
        assetName: 'Zotero-Glass-0.2.49.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Awaksy/Minimize-Zotero-To-Tray-fix',
    summaryZh: '将 Zotero 最小化到 Windows 托盘，支持重启、退出和全局热键。包含原生托盘助手，依赖 .NET Framework 4.x。',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v2.0.2',
        assetName: 'minimize-zotero-to-tray-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v2.0.2',
        assetName: 'minimize-zotero-to-tray-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v2.0.2',
        assetName: 'minimize-zotero-to-tray-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.2',
        assetName: 'minimize-zotero-to-tray-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.2',
        assetName: 'minimize-zotero-to-tray-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.2',
        assetName: 'minimize-zotero-to-tray-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.0.2',
        assetName: 'minimize-zotero-to-tray-2.0.2.xpi',
      },
    ],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'B3000Kcn/daily-folder-for-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '1.0.2',
        assetName: 'daily-folder-for-zotero-1.0.2.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'B3000Kcn/minimize-zotero-to-tray',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '1.1.5',
        assetName: 'minimize-zotero-to-tray-1.1.5.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Babylonehy/zetero-BabelDoc',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.4',
        assetName: 'babel-doc-side-by-side.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'BaiRuic/BibGenie',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.13.0',
        assetName: 'bibgenie-0.13.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.13.0',
        assetName: 'bibgenie-0.13.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.13.0',
        assetName: 'bibgenie-0.13.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.13.0',
        assetName: 'bibgenie-0.13.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.11.0',
        assetName: 'bibgenie-0.11.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.10.0',
        assetName: 'bibgenie-0.10.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.10.0',
        assetName: 'bibgenie-0.10.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.10.0',
        assetName: 'bibgenie-0.10.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.10.0',
        assetName: 'bibgenie-0.10.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.1',
        assetName: 'bibgenie-0.9.1.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ben-AI-cybersec/zotero-publication-rankings',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.4.1',
        assetName: 'publication-rankings-0.4.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.1',
        assetName: 'publication-rankings-0.4.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.1',
        assetName: 'publication-rankings-0.4.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.1',
        assetName: 'publication-rankings-0.4.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.1',
        assetName: 'publication-rankings-0.4.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.0',
        assetName: 'publication-rankings-0.4.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.0',
        assetName: 'publication-rankings-0.4.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.0',
        assetName: 'publication-rankings-0.4.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.0',
        assetName: 'publication-rankings-0.4.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.2',
        assetName: 'publication-rankings-0.3.2.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'bionux-th/Zotero-Translate-for-ReadingMode',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'V1.1.0',
        assetName: 'translate-for-readingmode-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V1.0.0',
        assetName: 'translate-for-readingmode-1.0.0.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'BlueBlueKitty/zotero-ainote',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.7',
        assetName: 'ainote.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Bowen-0x00/zotero-action-cmd',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: '1.0.2',
        assetName: 'zotero-action-cmd.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'BryceWG/zotero-ai-tags',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.3',
        assetName: 'zotero-ai-tags.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'bulletproof-system/zotero-maimemo-sync',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.3',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.3',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.3',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.3',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.2',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.2',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.2',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.2',
        assetName: 'zotero-maimemo-sync.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'zotero-maimemo-sync.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'burakadeveci/zotero-column-filters',
    summaryZh: '为文献列表的列标题添加筛选器，可按文本值或日期范围筛选。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费。',
    },
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.2',
        assetName: 'column-filters.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'burakadeveci/zotero-tags-column',
    summaryZh: '在文献列表中添加可排序的标签列。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费。',
    },
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.2',
        assetName: 'tags-column.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.2',
        assetName: 'tags-column.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.2',
        assetName: 'tags-column.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.2',
        assetName: 'tags-column.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'bwiernik/zotero-shortdoi',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v1.5.0',
        assetName: 'zotero-doi-manager-1.5.0.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'by1907047/zotero-management-bridge',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.2',
        assetName: 'zotero-management-bridge-0.4.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.2',
        assetName: 'zotero-management-bridge-0.4.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.2',
        assetName: 'zotero-management-bridge-0.4.2.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.2',
        assetName: 'zotero-management-bridge-0.4.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.1',
        assetName: 'zotero-management-bridge-0.4.1.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ca1773130n/hypepaper-zotero',
    summaryZh: '选中 arXiv 论文时，在条目面板显示论文摘要、代码链接和完整解析链接。解析已译成中文的论文显示中文摘要，其余显示英文摘要。启用后会把所选论文的 arXiv 编号和界面语言代码发送给 HypePaper。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件功能免费，无需注册。HypePaper 网站另有可选付费订阅。',
    },
    keywords: [
      'HypePaper',
      'arXiv',
      '论文摘要',
      '中文摘要',
      '论文解读',
      '论文代码',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.0',
        assetName: 'hypepaper-zotero-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'hypepaper-zotero-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.0',
        assetName: 'hypepaper-zotero-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.0',
        assetName: 'hypepaper-zotero-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.0',
        assetName: 'hypepaper-zotero-1.1.0.xpi',
      },
    ],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Cabdoge/pdf2notelink',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.0',
        assetName: 'pdf2notelink-0.4.0.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'cannolis/ZotRead',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zot-read.xpi',
      },
    ],
    tags: [
      'ai',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ChaoPlayer/zotero-glossary',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.16',
        assetName: 'zotero-glossary.xpi',
      },
    ],
    tags: [
      'notes',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'chen7447/item-pane-organizer-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.2',
        assetName: 'itempaneorganizer-1.4.2.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'chen7447/journal-tags',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'journal-tags.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'chen7447/rapidocr-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.0',
        assetName: 'pdf-ocr-for-zotero-2.1.0.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'chen7447/Rebootero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'Rebootero.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'chen7447/sci-download-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.1',
        assetName: 'sci-download-1.4.1.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'chen7447/word-translator-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v6.17.0',
        assetName: 'wordtranslator-6.17.0.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ChenglongMa/zoplicate',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v5.1.1',
        assetName: 'zoplicate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '4.0.0',
        assetName: 'zoplicate.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'zotero6',
        assetName: 'zoplicate.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'CHENYUZ-hub/zotero-literature-star-citation',
    releases: [],
    tags: [
      'interface',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Chikit-L/zotero-fulltext-translate',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.4',
        assetName: 'full-text-translate.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'citestamp/zotero-plugin',
    summaryZh: '核对引用对应的文献记录，查看 CiteStamp 引文图谱、反驳和复现记录，检索会向外部元数据与 CiteStamp 服务发送标识符或题名。',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.16',
        assetName: 'citestamp-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.16',
        assetName: 'citestamp-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.16',
        assetName: 'citestamp-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.16',
        assetName: 'citestamp-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.14',
        assetName: 'citestamp-1.0.14.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.14',
        assetName: 'citestamp-1.0.14.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.14',
        assetName: 'citestamp-1.0.14.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.14',
        assetName: 'citestamp-1.0.14.xpi',
      },
    ],
    tags: [
      'metadata',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'ckern-cn/zotero-wps-bridge',
    summaryZh: '在 WPS 文字中插入、编辑和刷新 Zotero 引文及参考文献，支持安装或修复 WPS 加载项。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，在本机运行。',
    },
    keywords: [
      'WPS Bridge',
      'WPS',
      '引文',
      '参考文献',
    ],
    releases: [],
    tags: [
      'writing',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'colin4k/renota-zotero',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
      ],
      openSource: 'closed',
      pricingNotes: '插件基础功能免费，知识库云同步需订阅 Pro。问答和翻译需自备模型接口，费用由所选服务商另计。',
    },
    summaryZh: '在 PDF、EPUB 和网页快照中结合阅读位置进行问答、翻译与知识检索，需自备模型 API Key；云同步为可选付费功能。',
    keywords: [
      '阅读助手',
      '知识库',
      'MCP',
      'EPUB',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'renota-zotero-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.0',
        assetName: 'renota-zotero-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.0',
        assetName: 'renota-zotero-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.0',
        assetName: 'renota-zotero-1.1.0.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'CommanderPho/zotero-desktop-annotation',
    summaryZh: '增强 PDF 阅读器批注的工具快捷键、文字样式记忆、复制粘贴及便笺图标显示。',
    keywords: [
      'Desktop Annotation',
      'PDF 批注',
      '快捷键',
      '样式记忆',
      '复制粘贴',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.0',
        assetName: 'zotero-desktop-annotation.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.0',
        assetName: 'zotero-desktop-annotation.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.0',
        assetName: 'zotero-desktop-annotation.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.0',
        assetName: 'zotero-desktop-annotation.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'cookjohn/zotero-mcp',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.10.0',
        assetName: 'zotero-mcp-plugin-1.10.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.10.0',
        assetName: 'zotero-mcp-plugin-1.10.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.10.0',
        assetName: 'zotero-mcp-plugin-1.10.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.10.0',
        assetName: 'zotero-mcp-plugin-1.10.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.10.0',
        assetName: 'zotero-mcp-plugin-1.10.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7.0',
        assetName: 'zotero-mcp-plugin-1.7.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.7.0',
        assetName: 'zotero-mcp-plugin-1.7.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.7.0',
        assetName: 'zotero-mcp-plugin-1.7.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.7.0',
        assetName: 'zotero-mcp-plugin-1.7.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.0',
        assetName: 'zotero-mcp-plugin-1.6.0.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Creling/Zotero-Metadata-Scraper',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'zotero-metadata-scraper.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'cube-lover/paperloom',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.9.6',
        assetName: 'paperloom-0.9.6.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.9.6',
        assetName: 'paperloom-0.9.6.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.9.6',
        assetName: 'paperloom-0.9.6.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Cuzimnero/zitatlotse',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.37.12',
        assetName: 'Zitatlotse-0.37.12.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.37.12',
        assetName: 'Zitatlotse-0.37.12.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.33.1',
        assetName: 'Zitatlotse-0.33.1.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Cydoimos/zotero-abbreviation-helper',
    summaryZh: '阅读 PDF 时悬停显示缩写词在论文中定义的全称，并提供基因、蛋白等名称的可选数据库查询链接。',
    keywords: [
      'Abbreviation Helper',
      '缩写',
      '全称',
      '悬停释义',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v3.0.0',
        assetName: 'abbreviation-helper-3.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.0.0',
        assetName: 'abbreviation-helper-3.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.0.0',
        assetName: 'abbreviation-helper-3.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.0.0',
        assetName: 'abbreviation-helper-3.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.0.0',
        assetName: 'abbreviation-helper-3.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.0',
        assetName: 'abbreviation-helper-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.2.0',
        assetName: 'abbreviation-helper-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.2.0',
        assetName: 'abbreviation-helper-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.2.0',
        assetName: 'abbreviation-helper-2.2.0.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Daaaaxianer/llm-paper-chat',
    description: 'AI sidebar for paper chat, study summaries, and literature reviews. Translate selected text or create layout-preserving full-PDF translations and bilingual PDFs with BabelDOC. Requires a model API.',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.2',
        assetName: 'llm-paper-chat-0.1.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.2',
        assetName: 'llm-paper-chat-0.1.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.1',
        assetName: 'llm-paper-chat-0.1.1.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'daeh/zotero-citation-tally',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.0.22',
        assetName: 'citation-tally.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.21',
        assetName: 'citation-tally.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.0.16',
        assetName: 'citation-tally.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.0.12',
        assetName: 'citation-tally.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.18',
        assetName: 'citation-tally.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'daeh/zotero-markdb-connect',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.1',
        assetName: 'markdb-connect.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.5',
        assetName: 'markdb-connect.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.2',
        assetName: 'markdb-connect.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.1',
        assetName: 'markdb-connect.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.0.27',
        assetName: 'markdb-connect-0.0.27.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.4',
        assetName: 'markdb-connect.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'daewaf/zotero-term-ai',
    nameZh: '论文术语 AI 解释',
    summaryZh: '通过自行配置的模型 API 解释 PDF 中选中的术语，将中文解释追加到高亮评论。',
    releases: [],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'david3684/zotero-tab-limiter',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.2',
        assetName: 'zotero-tab-limiter.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'DavidZilbert/zotero-quote-card',
    nameZh: '书摘卡片',
    summaryZh: '将 Zotero 阅读器中的 PDF 选区和高亮排版为摘录卡片，在本地导出为 PNG。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费，卡片在本地生成和导出。可选的摘录翻译使用 Translate for Zotero 的翻译服务，费用取决于所选服务。',
    },
    keywords: [
      'Quote Card',
      '书摘卡片',
      'PDF 批注',
      'PNG',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.16',
        assetName: 'zotero-quote-card.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'dawaltconley/zotero-center-pdf',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.7',
        assetName: 'center-pdf.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.7',
        assetName: 'center-pdf.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.7',
        assetName: 'center-pdf.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.7',
        assetName: 'center-pdf.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.5',
        assetName: 'center-pdf.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'daxiaxiong88/zotero-research',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.11.1',
        assetName: 'zotero-research-0.11.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.10',
        assetName: 'zotero-research-0.9.10.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'dcy456/kokoro-reader',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: 'PDF 朗读免费，无用量限制。下载语音模型后即可离线使用。',
    },
    summaryZh: '基于 Kokoro TTS 的离线 PDF 朗读，支持朗读单词。',
    keywords: [
      '朗读',
      '语音',
      'TTS',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'digitalartificialint-cmd/Zotero-Med-Impact',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'zoteromedimpact-v0.4.19',
        assetName: 'zotero-med-impact-0.4.19.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'zoteromedimpact-v0.4.19',
        assetName: 'zotero-med-impact-0.4.19.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'zoteromedimpact-v0.4.19',
        assetName: 'zotero-med-impact-0.4.19.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'zoteromedimpact-v0.4.18',
        assetName: 'zotero-med-impact-0.4.18.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Dirreke/zotero-metadata-translator',
    releases: [
      {
        targetZoteroVersion: '12',
        tagName: 'v0.3.1',
        assetName: 'metadata-translator.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.1',
        assetName: 'metadata-translator.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'metadata-translator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.1',
        assetName: 'metadata-translator.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.1',
        assetName: 'metadata-translator.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.1',
        assetName: 'metadata-translator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.0',
        assetName: 'metadata-translator.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'DjebbKhaled/ZoPreview',
    summaryZh: '按所选参考文献样式预览当前条目的引文。为 Zotero Preview 的兼容性分支。',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.0.0-zotero11',
        assetName: 'ZoteroPreview11_2.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.0-zotero11',
        assetName: 'ZoteroPreview11_2.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.0-zotero11',
        assetName: 'ZoteroPreview11_2.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.0-zotero11',
        assetName: 'ZoteroPreview11_2.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.0.0-zotero11',
        assetName: 'ZoteroPreview11_2.0.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.3-zotero11',
        assetName: 'ZoteroPreview11_1.1.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.3-zotero11',
        assetName: 'ZoteroPreview11_1.1.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.3-zotero11',
        assetName: 'ZoteroPreview11_1.1.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.3-zotero11',
        assetName: 'ZoteroPreview11_1.1.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.3-zotero11',
        assetName: 'ZoteroPreview11_1.1.3.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Dominic-DallOsto/zotero-annotations-count',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.6',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.6',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.6',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.6',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.6',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.3',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.3',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.3',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.3',
        assetName: 'zotero-annotations-count.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.2',
        assetName: 'zotero-annotations-count.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Dominic-DallOsto/zotero-pin-items',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.0',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.0',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.0',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.0',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.0',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.8',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.8',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.8',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.8',
        assetName: 'zotero-pin-items.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.7',
        assetName: 'zotero-pin-items.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Dominic-DallOsto/zotero-reading-list',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.8.2',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.8.2',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.8.2',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.8.2',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.8.2',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.3.2',
        assetName: 'zotero-reading-list-0.3.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.8.0-beta.0',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.8.0-beta.0',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.8.0-beta.0',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.8.0-beta.0',
        assetName: 'zotero-reading-list.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7.0',
        assetName: 'zotero-reading-list.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'DoraZemon/Co-Reader',
    summaryZh: '在 PDF 侧栏进行文本和截图问答、定位引文并导出笔记。插件免费，需自备模型 API 或配置本地模型。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.0',
        assetName: 'co-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.0',
        assetName: 'co-reader.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.0',
        assetName: 'co-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.6',
        assetName: 'co-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.6',
        assetName: 'co-reader.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.6',
        assetName: 'co-reader.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'dralkh/seerai',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '1.9.50',
        assetName: 'seerai.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.9.50',
        assetName: 'seerai.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.9.50',
        assetName: 'seerai.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.9.50',
        assetName: 'seerai.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.9.43',
        assetName: 'seerai.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.9.43',
        assetName: 'seerai.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.9.43',
        assetName: 'seerai.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.9.42',
        assetName: 'seerai.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'DreamPerday/PaperLens-Zotero',
    summaryZh: '在 Zotero PDF 侧栏提供结构化概览、全文逐段注解、结合原文的选文与图片问答、翻译及证据核对，并可在导入论文时自动补全出版信息与等级、按需选择 EasyScholar 等级数据集、将分区和等级写入条目标签以便在文献库筛选（查询 JCR 和中科院分区需配置 EasyScholar Key）。',
    keywords: [
      '论文问答',
      '精读',
      '结构化概览',
      '全文注解',
      '图片问答',
      '选文翻译',
      '证据核对',
      '期刊分区',
      'JCR',
      '中科院分区',
      'CCF',
      'CORE',
      '等级筛选',
      'EasyScholar',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Drew131382/zotero-paper-questions',
    summaryZh: '在侧栏生成论文概览、图解并按页码回看原文。AI 功能需自备 API、本地模型或已登录的本机 CLI。',
    releases: [],
    tags: [
      'ai',
      'reader',
      'visualization',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'DrinkTea905/zotero-paper-outline',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.9.0',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.9.0',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.9.0',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.9.0',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.9.0',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.8.1',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.8.1',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.8.1',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.8.1',
        assetName: 'paper-outline-gpt.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7.10',
        assetName: 'paper-outline-gpt.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'dschaehi/Zotero-Focused-Mode',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.0',
        assetName: 'zotero-focused-mode.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-focused-mode.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-focused-mode.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'zotero-focused-mode.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'zotero-focused-mode.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.7',
        assetName: 'zotero-focused-mode.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'dvanoni/notero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.2.0',
        assetName: 'notero-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.0',
        assetName: 'notero-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.3',
        assetName: 'notero-1.2.3.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.5.17',
        assetName: 'notero-0.5.17.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.0',
        assetName: 'notero-2.1.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.5.16',
        assetName: 'notero-0.5.17.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'edwintuan/pdf-ai-bookmarks',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'xpi',
        assetName: 'pdf-ai-bookmarks.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'xpi',
        assetName: 'pdf-ai-bookmarks.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.0.2',
        assetName: 'pdf-ai-bookmarks-1.0.2.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'EEEEgoose/ocrflow',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7.5',
        assetName: 'ocrflow-1.7.5.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'egh/zotxt',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v9.0.0',
        assetName: 'zotxt-9.0.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v7.0.0rc1',
        assetName: 'zotxt-7.0.0.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ekolyn/zotero-translator-next',
    aliases: [
      'ECHOUniverse/zotero-translator-next',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.13.0-beta.1',
        assetName: 'zotero-translator-next.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.13.0-beta.1',
        assetName: 'zotero-translator-next.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.12.1',
        assetName: 'zotero-translator-next.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'elsevoid/zotero-close-to-tray',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v1.0.1',
        assetName: 'close-to-tray-1.0.1.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ElsieHu/zot-owl',
    summaryZh: '提供双语对照、骨架图导读、划词提问和笔记核对；AI 功能需配置模型，可选接入 MinerU 和 Translate for Zotero。',
    keywords: [
      '双语阅读',
      '思维导图',
      '笔记核对',
      'MinerU',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'endoretic/zotero-wallpaper',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.1',
        assetName: 'zotero-wallpaper-0.3.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'zotero-wallpaper-0.3.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.0',
        assetName: 'zotero-wallpaper-0.3.0.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'equalang/equalang-zotero-plugin',
    disclosure: {
      pricing: [
        'usage-based',
      ],
      openSource: 'closed',
      pricingNotes: '插件可免费安装。翻译使用意扣账号的积分，新账号获赠试用积分，用尽后需充值。',
    },
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.10',
        assetName: 'equalang.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.10',
        assetName: 'equalang.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.10',
        assetName: 'equalang.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.10',
        assetName: 'equalang.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ET06731/zotero-paper2slides',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.3',
        assetName: 'paper2slide-v1.0.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.1',
        assetName: 'paper2slide.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'etShaw-zh/zotracer',
    description: 'An open-source Zotero plugin that tracks your reading, annotations and notes, helps you review your progress with a dashboard, and jumps back to any highlighted passage. Reading history stays on your device.',
    summaryZh: '自动记录 Zotero 中的阅读、批注和笔记，用活动热力图、趋势报告和里程碑回顾研究进展，并可从侧栏浏览批注、跳回原文。阅读记录保存在本地；AI 短标题、简评和洞察为可选功能，需自配模型 API 或本地模型。',
    keywords: [
      'ZoTracer',
      '阅读历史',
      '阅读统计',
      '阅读记录',
      '批注导航',
      '热力图',
      'Flomo',
    ],
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件及全部功能免费，源码以 AGPL-3.0-or-later 发布。AI 功能可选，使用云端模型时由服务商另行计费，也可配置本地模型。',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v3.0.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.0.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.0.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.0.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.0.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.1.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.1.0',
        assetName: 'zo-tracer.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.1.0',
        assetName: 'zo-tracer.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Fangziyang0910/zotero-ccf-plus',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.4',
        assetName: 'zotero-ccf-plus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.4',
        assetName: 'zotero-ccf-plus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.4',
        assetName: 'zotero-ccf-plus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.4',
        assetName: 'zotero-ccf-plus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.2',
        assetName: 'zotero-ccf-plus.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'FanlicyCMRX/zotero-side-notes',
    nameZh: '伴读笔记',
    summaryZh: '在 PDF 阅读器左侧打开 Zotero 原生笔记，支持双笔记分屏、悬浮窗和原文回跳。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费，无需购买第三方服务。',
    },
    keywords: [
      'Side Notes',
      '伴读笔记',
      '双笔记分屏',
    ],
    releases: [],
    tags: [
      'notes',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'federicotorrielli/zotero-metadata-hunter',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.11.0',
        assetName: 'metadatahunter%40federicotorrielli.github.io-0.11.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.8.1',
        assetName: 'metadatahunter%40federicotorrielli.github.io-0.8.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.1',
        assetName: 'metadatahunter%40federicotorrielli.github.io-0.8.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.8.1',
        assetName: 'metadatahunter%40federicotorrielli.github.io-0.8.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.0',
        assetName: 'metadatahunter%40federicotorrielli.github.io-0.8.0.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'fenghsu2019/zotero-mineru-obsidian',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.9',
        assetName: 'mineru-obsidian-sync-0.2.9.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.9',
        assetName: 'mineru-obsidian-sync-0.2.9.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.9',
        assetName: 'mineru-obsidian-sync-0.2.9.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.9',
        assetName: 'mineru-obsidian-sync-0.2.9.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.7',
        assetName: 'mineru-obsidian-sync-0.2.7.xpi',
      },
    ],
    tags: [
      'notes',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'fkguo/zotero-inspire',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v4.2.1',
        assetName: 'zotero-inspire.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.2.5',
        assetName: 'zotero-inspire.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.2.20',
        assetName: 'zotero-inspire-0.2.20.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.1.2',
        assetName: 'zotero-inspire.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.0.3',
        assetName: 'zotero-inspire.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'forrtproject/flora-zotero',
    aliases: [
      'forrtproject/fred_zotero',
    ],
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.1.15',
        assetName: 'replication-checker-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.1.15',
        assetName: 'replication-checker-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.15',
        assetName: 'replication-checker-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.15',
        assetName: 'replication-checker-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.15',
        assetName: 'replication-checker-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.15',
        assetName: 'replication-checker-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.15',
        assetName: 'replication-checker-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'custom',
        customLink: 'https://github.com/forrtproject/flora-zotero/releases/download/v0.1.14/replication-checker-for-zotero.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ForsakenDelusion/zotero-canvas-chat',
    summaryZh: '在 LLM-for-Zotero 中将论文问答组织成画布卡片，支持分支追问、原文跳转和笔记总结，需先安装并启用 LLM-for-Zotero。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.30',
        assetName: 'zotero-canvas-chat-0.4.30.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.30',
        assetName: 'zotero-canvas-chat-0.4.30.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.30',
        assetName: 'zotero-canvas-chat-0.4.30.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.30',
        assetName: 'zotero-canvas-chat-0.4.30.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'founden-bot/yap-zotero',
    nameZh: 'Yap 离线语音听写',
    summaryZh: '基于本地 Whisper WebAssembly 的离线语音听写与音频转录插件，可直接向选中条目生成子笔记并加载论文标题与作者词库，核心听写免费，可选 Yap Pro 解锁更长音频与词库上限。',
    description: 'Offline voice dictation and local audio file transcription for Zotero notes using on-device Whisper WebAssembly, with paper-aware vocabulary and zero cloud audio uploads.',
    keywords: [
      'voice dictation',
      'whisper',
      'speech to text',
      'offline',
      'audio transcription',
      '语音听写',
      '语音转文字',
      '离线语音',
    ],
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
        'one-time',
      ],
      openSource: 'open',
      pricingNotes: '实时本地听写、论文词库和不超过 10 分钟的音频转录免费。更长转录、自定义词库等功能可订阅或一次性购买 Yap Pro。',
    },
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'yap-zotero-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'yap-zotero-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.1',
        assetName: 'yap-zotero-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.1',
        assetName: 'yap-zotero-1.0.1.xpi',
      },
    ],
    tags: [
      'notes',
      'writing',
      'productivity',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'founden-bot/zotero-fwci',
    summaryZh: '在文献列表显示领域加权引用影响力（FWCI）、引用百分位和被引次数，并提供撤稿提示、他引统计和 CSV 导出。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费。通过 OpenAlex 查询 DOI、arXiv 编号或 PubMed ID，受免费额度限制，可选填自己的 OpenAlex API Key。',
    },
    keywords: [
      'FWCI',
      'OpenAlex',
      '引用影响力',
      '引用百分位',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.0',
        assetName: 'zotero-fwci.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'zotero-fwci.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.0',
        assetName: 'zotero-fwci.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Francis-Zxp/zotero-reading-card',
    nameZh: '读论文提问卡',
    summaryZh: '按三遍读法组织论文阅读、计时和笔记，可生成收获卡，也可导入外部 AI 的核对结果并生成批注。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，无需账号。交给 AI 的文本由插件复制到剪贴板，外部服务由用户选择。',
    },
    keywords: [
      'Reading Card',
      '三遍读法',
      '读论文',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.9.6',
        assetName: 'reading-card-1.9.6.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.9.6',
        assetName: 'reading-card-1.9.6.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.9.6',
        assetName: 'reading-card-1.9.6.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.9.6',
        assetName: 'reading-card-1.9.6.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.9.6',
        assetName: 'reading-card-1.9.6.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'franzbischoff/zotero-pdf-metadata',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: '0.5.6',
        assetName: 'zotero-pdf-metadata.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'fre-ms/zotLook',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.1',
        assetName: 'zotlook-1.4.1.xpi',
      },
    ],
    tags: [
      'attachment',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'frianasoa/Ze-Notes',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.1.0',
        assetName: 'zenotes-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.0',
        assetName: 'zenotes-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.1.0',
        assetName: 'zenotes-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.1.0',
        assetName: 'zenotes-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.1.0',
        assetName: 'zenotes-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v1.0.0-beta006',
        assetName: 'zenotes-v1.0.0-beta006.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.2.3',
        assetName: 'zenotes-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.3',
        assetName: 'zenotes-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.3',
        assetName: 'zenotes-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.3',
        assetName: 'zenotes-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.2.3',
        assetName: 'zenotes-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'zenotes-v1.2.0.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'FrLars21/ZoteroCitationCountsManager',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v2.0',
        assetName: 'zoterocitationcountsmanager-2.0.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'garlicwu/fanyipaiban-zotero',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.1',
        assetName: 'fanyi-paiban-pdf-translator.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'garlicwu/filetrans_ai',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.3',
        assetName: 'filetrans-ai-fulltext-translate.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'gaviiiinnnn/zotero-settings-sync',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.3',
        assetName: 'zotero-settings-sync.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'GenePad/wps-citation',
    summaryZh: '在 WPS 文字中插入和编辑 Zotero 引文、参考文献与笔记，支持刷新及与 Word 引文域互通；需安装 WPS。',
    keywords: [
      'WPS',
      '引文',
      '参考文献',
    ],
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.3.1',
        assetName: 'wps-citation-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.3.1',
        assetName: 'wps-citation-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.1',
        assetName: 'wps-citation-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.1',
        assetName: 'wps-citation-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.1',
        assetName: 'wps-citation-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.1',
        assetName: 'wps-citation-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.3.1',
        assetName: 'wps-citation-1.3.1.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'GinixStudy/zotero-browser',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.3',
        assetName: 'zotero-browser-v0.3.3.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'github-young/zotero-better-authors',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v6.0.1',
        assetName: 'zotero-better-authors.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'GOKORURI007/zotero-api-plus',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.1',
        assetName: 'zotero-api-plus.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'gracefullight/pkgs',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'zotero-plugin-uts@0.1.7',
        assetName: 'zotero-plugin-uts%400.1.7.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'zotero-plugin-uts@0.1.7',
        assetName: 'zotero-plugin-uts%400.1.7.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'zotero-plugin-uts@0.1.7',
        assetName: 'zotero-plugin-uts%400.1.7.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'zotero-plugin-uts@0.1.7',
        assetName: 'zotero-plugin-uts%400.1.7.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'zotero-plugin-uts@0.1.7',
        assetName: 'zotero-plugin-uts%400.1.7.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'zotero-plugin-uts@0.1.5',
        assetName: 'zotero-plugin-uts%400.1.5.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'zotero-plugin-uts@0.1.5',
        assetName: 'zotero-plugin-uts%400.1.5.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'zotero-plugin-uts@0.1.2',
        assetName: 'zotero-plugin-uts%400.1.2.xpi',
      },
    ],
    tags: [],
    discoverReleases: true,
  },
  {
    repo: 'GroundbreakerLhy/CCF-Rank',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.10.0',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.10.0',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.10.0',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.10.0',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.10.0',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.9.4',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.9.4',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.9.4',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.9.4',
        assetName: 'ccf-rank.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.8.0',
        assetName: 'ccf-rank.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'guaguastandup/zotero-pdf2zh',
    releases: [
      {
        targetZoteroVersion: '12',
        tagName: 'v4.4.5',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v4.4.5',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.4.5',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v4.4.5',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v4.4.5',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v4.4.5',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v4.2.0',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v4.2.0',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.2.0',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v4.2.0',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v4.2.0',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v4.2.0',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.1.7',
        assetName: 'zotero-pdf-2-zh.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'haitaibaobaobao-sketch/zotero-checkup',
    nameZh: 'Zotero 体检',
    summaryZh: '在 Windows 上检查 Zotero 的 Word / WPS 加载项、GB/T 7714 国标样式和数据目录，可从 Zotero 安装目录恢复缺失的 Word / WPS 模板。',
    keywords: [
      '体检',
      'WPS',
      'Word',
      '加载项',
      'Zotero.dotm',
    ],
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.2',
        assetName: 'zotero-checkup-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.2',
        assetName: 'zotero-checkup-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.2',
        assetName: 'zotero-checkup-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.2',
        assetName: 'zotero-checkup-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.2',
        assetName: 'zotero-checkup-1.0.2.xpi',
      },
    ],
    tags: [
      'writing',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'haitaibaobaobao-sketch/zotero-doi-batch',
    nameZh: 'DOI 批量导入',
    summaryZh: '粘贴一列 DOI 或论文标题，从 Crossref 批量抓取文献信息，一次建成 Zotero 条目。',
    keywords: [
      'DOI',
      '批量导入',
      'Crossref',
      '文献导入',
    ],
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.3',
        assetName: 'zotero-doi-batch-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.3',
        assetName: 'zotero-doi-batch-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.3',
        assetName: 'zotero-doi-batch-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.3',
        assetName: 'zotero-doi-batch-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.3',
        assetName: 'zotero-doi-batch-1.0.3.xpi',
      },
    ],
    tags: [
      'productivity',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'haitaibaobaobao-sketch/zotero-migrate-helper',
    nameZh: '文献迁移助手',
    summaryZh: '把 EndNote、小绿鲸、NoteExpress、Mendeley 等导出的文献文件批量导入 Zotero，自动识别格式。',
    keywords: [
      'EndNote',
      '文献迁移',
      'RIS',
      'BibTeX',
      '文献导入',
    ],
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.2',
        assetName: 'zotero-migrate-helper-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.2',
        assetName: 'zotero-migrate-helper-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.2',
        assetName: 'zotero-migrate-helper-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.2',
        assetName: 'zotero-migrate-helper-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.2',
        assetName: 'zotero-migrate-helper-1.0.2.xpi',
      },
    ],
    tags: [
      'integration',
      'productivity',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Haizhou-Xu/PaperRove',
    aliases: [
      'Haizhou-Xu/paper-lens',
    ],
    summaryZh: '在 PDF 侧栏精读、追问和回查引文，可收藏回答与选文、整理笔记并查看本地阅读统计。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'closed',
      pricingNotes: '插件免费，原创源码公开但未授予开源许可。AI 功能需自配本地模型或第三方服务，费用由所选服务商决定。',
    },
    keywords: [
      'PaperRove',
      'Paper Lens',
      '文献精读',
      '阅读统计',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.2',
        assetName: 'paperrove.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.2',
        assetName: 'paperrove.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.2',
        assetName: 'paperrove.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.2',
        assetName: 'paperrove.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.2',
        assetName: 'paperrove.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'haohaomin/zotero-codex',
    aliases: [
      'renhao12356578/zotero-codex',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.3',
        assetName: 'zotero-codex-0.8.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/haohaomin/zotero-codex/releases/download/v0.8.3/zotero-codex-0.8.3.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'haohaomin/zotero-except',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.3',
        assetName: 'zotero-except-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.3',
        assetName: 'zotero-except-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.3',
        assetName: 'zotero-except-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.3',
        assetName: 'zotero-except-1.0.3.xpi',
      },
    ],
    tags: [
      'utility',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'HaoshuaiXu/zotero-tag-manager',
    summaryZh: '在标签面板显示每个标签对应的条目数，可按使用频次排序，彩色标签保持置顶。计数随文库、分类和筛选条件变化。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费。',
    },
    keywords: [
      'Tag Manager',
      '标签计数',
      '标签排序',
    ],
    releases: [],
    tags: [
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'haozhihuiYmh150/zotero-agent',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.1',
        assetName: 'zotero-agent.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'HappyAny/zotero-turbo',
    summaryZh: '通过 MuPDF 原生库加速 PDF 渲染与全文处理，提供标签休眠、检索缓存、引文和数据库调优等功能，原生库支持 Windows x64、Linux x64 及 macOS Intel/Apple Silicon。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.15.2',
        assetName: 'zotero-turbo-0.15.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.15.2',
        assetName: 'zotero-turbo-0.15.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.15.2',
        assetName: 'zotero-turbo-0.15.2.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.15.2',
        assetName: 'zotero-turbo-0.15.2.xpi',
      },
    ],
    tags: [
      'reader',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'harper-zh/semantic-reading',
    nameZh: '语义阅读',
    summaryZh: '在 PDF 原页标示英文长句的意群、句法主干和逻辑关系，支持 Zotero 原生高亮与批注。文本分析在本机完成，当前适用于 Windows x64 和 Zotero 10.0.x。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'closed',
      pricingNotes: '个人和非商业用途免费，无订阅或 API 费用。源码可查阅，原创部分按仓库条款保留权利。',
    },
    keywords: [
      'Semantic Reading',
      '意群',
      '长难句',
      '句法分析',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'HDU-OrangeS/zotero-paper-chat',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'zotero-paper-chat-v0.1.2',
        assetName: 'zotero-paper-chat-0.1.2.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'heimi98/zotero-deduplicator',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.2.2',
        assetName: 'zotero-pdf-deduplicator.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.2',
        assetName: 'zotero-pdf-deduplicator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.2',
        assetName: 'zotero-pdf-deduplicator.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.1',
        assetName: 'zotero-pdf-deduplicator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.1',
        assetName: 'zotero-pdf-deduplicator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'zotero-pdf-deduplicator.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'heimi98/zotero-figure-overview',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.0',
        assetName: 'zotero-figure-overview.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-figure-overview.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-figure-overview.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'zotero-figure-overview.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.1',
        assetName: 'zotero-figure-overview.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.0',
        assetName: 'zotero-figure-overview.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'heimi98/zotero-patent',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.0',
        assetName: 'zotero-patent.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.0',
        assetName: 'zotero-patent.xpi',
      },
    ],
    tags: [
      'metadata',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'heimi98/zotero-random-read',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.1',
        assetName: 'zotero-reading-toolbox.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-reading-toolbox.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'zotero-reading-toolbox.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.2',
        assetName: 'zotero-random-read.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.2',
        assetName: 'zotero-random-read.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.1',
        assetName: 'zotero-random-read.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Helloxiaolaodi/Zotero-StaticSync',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.6',
        assetName: 'zotero-static-sync.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.0.2',
        assetName: 'zotero-static-sync-v0.0.2.xpi',
      },
    ],
    tags: [
      'integration',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'hesperos-lab/zotero-assistant',
    summaryZh: '适配 Zotero 7–11 的本地科研与 AI 文献精读工作台：提供中科院/JCR/CCF 期刊分区列、PDF 划词翻译与生词本，以及带页码多智能体精读、保留公式双语 PDF、手稿引文核查、PRISMA 2020 初筛与 Obsidian / MindLoom 双向同步，可直连本机 Claude Code、Codex 或自备 API。需 Windows 10/11 x64 或 Apple 芯片 Mac 本地桌面协同服务。',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
      ],
      openSource: 'closed',
      pricingNotes: '期刊指标、划词翻译和生词本免费免登录。引文核查、初筛、精读、双语 PDF 翻译和同步等功能试用 14 天后需订阅 Pro，第三方模型费用由服务商另计。',
    },
    keywords: [
      'Zotero Assistant',
      'AI精读',
      '双语翻译',
      '公式翻译',
      '划词翻译',
      '生词本',
      '期刊分区',
      '中科院分区',
      '影响因子',
      'JCR',
      'CCF',
      '引文核查',
      '假文献',
      'PRISMA',
      '综述矩阵',
      'Obsidian',
      'MindLoom',
      '科研智能体',
    ],
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v5.0.2',
        assetName: 'zotero-assistant.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v5.0.2',
        assetName: 'zotero-assistant.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v5.0.2',
        assetName: 'zotero-assistant.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v5.0.2',
        assetName: 'zotero-assistant.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v5.0.2',
        assetName: 'zotero-assistant.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v5.0.2',
        assetName: 'zotero-assistant.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v5.0.2',
        assetName: 'zotero-assistant.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'holamochi/ReaderKit',
    nameZh: '阅读工具箱',
    summaryZh: '在 PDF 中划词翻译、逐段对照翻译，向论文提问并跳转到引用页，也可整理阅读进度并保存 Zotero 笔记。划词翻译默认开启，选中的文字会直接发送给翻译服务，可在设置中关闭；段落翻译和问答在触发后才发送相关文本。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件功能免费，微软、火山和 Google 翻译均无需密钥。问答可接本机工具或自备模型 API，第三方服务按自身规则计费。',
    },
    keywords: [
      'Reader Kit',
      '阅读工具箱',
      '划词翻译',
      '对照翻译',
      '论文问答',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'reader-kit-v0.4.1',
        assetName: 'reader-kit.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: false,
    useReviewedReleases: true,
  },
  {
    repo: 'hsiaotung-tan/zotero-inplace-restore',
    summaryZh: '从开放来源补回缺失的 PDF，保留原附件条目和批注。',
    releases: [],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费。',
    },
  },
  {
    repo: 'hsiaotung-tan/zotero-native-proxy',
    summaryZh: '在 Zotero 设置中配置 HTTP、HTTPS 和 SOCKS5 代理。',
    releases: [],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费。',
    },
  },
  {
    repo: 'huachuanchuan/ZoteroFastRead',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.7',
        assetName: 'fastRead-0.5.7-Windows-Full.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.7',
        assetName: 'fastRead-0.5.7-Windows-Full.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.7',
        assetName: 'fastRead-0.5.7-Windows-Full.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.7',
        assetName: 'fastRead-0.5.7-Windows-Full.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.1',
        assetName: 'fastRead-Python.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.1',
        assetName: 'fastRead-Python.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.1',
        assetName: 'fastRead-Python.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.1',
        assetName: 'fastRead-Python.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.0',
        assetName: 'fastRead-Python.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'huahsinsun/zotero-google-scholar-citation-count',
    nameZh: 'Research Metrics 引用次数与期刊分区',
    summaryZh: '查询 OpenAlex、Crossref 和 Google Scholar 被引次数及 SJR 分区；此分支与原版同 ID，安装会替换原版，当前更新清单仍指向原项目。',
    description: 'Research Metrics fork: citation counts and SJR quartiles. Shares the original plugin ID and replaces it; this release still points to the original project for updates.',
    keywords: [
      '引用次数',
      'SJR',
      '期刊分区',
      'Research Metrics',
    ],
    releases: [],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'huahsinsun/zotero-reading-mentor',
    nameZh: '文献导师',
    summaryZh: '在阅读器侧栏结合全文、当前页、选段和批注进行问答，支持 Markdown、公式和页码跳转；需自行配置 OpenAI 兼容模型接口。',
    keywords: [
      'Reading Mentor',
      '文献伴读',
      'AI',
      'Qwen',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Huaisure/zotero-quick-copy-pdf',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.0',
        assetName: 'quick-copy-pdf-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'quick-copy-pdf-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.0',
        assetName: 'quick-copy-pdf-1.2.0.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'huhua113/zotero-medreader',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.5.2',
        assetName: 'MedReader-1.5.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.2',
        assetName: 'MedReader-1.5.2.xpi',
      },
    ],
    tags: [
      'interface',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'HuNeedHelp/zotero-tex-lens',
    nameZh: 'TeX Lens · 笔记公式预览',
    summaryZh: '在 Zotero 笔记正文和表格中离线预览 LaTeX 行内及独立公式，点击即可编辑源码。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'closed',
      pricingNotes: '全部功能免费，无需账号或外部服务。源码公开，当前未声明开源许可证。',
    },
    keywords: [
      'TeX Lens',
      'LaTeX',
      '公式预览',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'tex-lens-1.0.0.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Huoyuuu/zotero-ai-latex',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-ai-la-te-x.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Huoyuuu/zotero-github-links',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.3',
        assetName: 'zotero-git-hub-links.xpi',
      },
    ],
    tags: [
      'interface',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-djvu-converter',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.11.3',
        assetName: 'djvu-converter-1.11.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.11.3',
        assetName: 'djvu-converter-1.11.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.11.3',
        assetName: 'djvu-converter-1.11.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.11.3',
        assetName: 'djvu-converter-1.11.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.11.3',
        assetName: 'djvu-converter-1.11.3.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.11.1',
        assetName: 'djvu-converter-1.11.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.11.1',
        assetName: 'djvu-converter-1.11.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.11.1',
        assetName: 'djvu-converter-1.11.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.11.1',
        assetName: 'djvu-converter-1.11.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.11.1',
        assetName: 'djvu-converter-1.11.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.11.0',
        assetName: 'djvu-converter-1.11.0.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-feed-riffle',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.29.1',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.29.1',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.29.1',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.29.1',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.29.1',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.29.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.29.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.29.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.29.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.29.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.28.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.28.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.28.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.28.0',
        assetName: 'feed-riffle.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.27.1',
        assetName: 'feed-riffle.xpi',
      },
    ],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-latex-suite',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.0',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.6.5',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.5',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.5',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.5',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.5',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.1',
        assetName: 'latex-snippets.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.6.4',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.4',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.4',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.4',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.4',
        assetName: 'latex-suite.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.4',
        assetName: 'latex-suite.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-sentence-focus',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.42.4',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.42.4',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.42.4',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.42.4',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.42.4',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.42.2',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.42.2',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.42.2',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.42.2',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.42.2',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.41.0',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.41.0',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.41.0',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.41.0',
        assetName: 'sentence-focus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.39.0',
        assetName: 'sentence-focus.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-tag-explorer',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.11.2',
        assetName: 'tag-explorer.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.11.2',
        assetName: 'tag-explorer.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.0',
        assetName: 'tag-explorer.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.11.1',
        assetName: 'tag-explorer.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.11.1',
        assetName: 'tag-explorer.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.10.3',
        assetName: 'tag-explorer.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.11.0',
        assetName: 'tag-explorer.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-tag-fuzzy-search',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.4',
        assetName: 'tag-fuzzy-search.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.4',
        assetName: 'tag-fuzzy-search.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.4',
        assetName: 'tag-fuzzy-search.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.4',
        assetName: 'tag-fuzzy-search.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.4',
        assetName: 'tag-fuzzy-search.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.3',
        assetName: 'tag-fuzzy-search.xpi',
      },
    ],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-theorem-list',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.0',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.7.4',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.7.4',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.7.4',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.7.4',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.7.4',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.7.3',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.7.3',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.7.3',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.7.3',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.7.3',
        assetName: 'theorem-list.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.7.2',
        assetName: 'theorem-list.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ievlevpn/zotero-time-tracking',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.43.3',
        assetName: 'reading-time.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.43.3',
        assetName: 'reading-time.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.14.0',
        assetName: 'reading-time.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.43.2',
        assetName: 'reading-time.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.43.2',
        assetName: 'reading-time.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.43.1',
        assetName: 'reading-time.xpi',
      },
    ],
    tags: [
      'reader',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'iftechio/zotero-cocotranslate',
    disclosure: {
      pricing: [
        'subscription',
      ],
      openSource: 'open',
      pricingNotes: 'PDF 翻译提供免费体验额度。用尽后需订阅椰子 Pro 或 Max 才能继续翻译。',
    },
    nameZh: '椰子翻译',
    summaryZh: '通过椰子翻译在线服务生成保留版式的双语或纯译文 PDF，部分支持表格、图片翻译。',
    keywords: [
      '椰子翻译',
      'CocoTranslate',
      'PDF 翻译',
      '全文翻译',
      '双语对照',
      '论文翻译',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.2.2',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.2',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.2',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.2',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.2.2',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.0',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.0',
        assetName: 'cocotranslate.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.0',
        assetName: 'cocotranslate.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'iliasbeshimov/zotero-atlas',
    summaryZh: '搜索、安装和管理插件，显示第三方目录评分并可暂停未经其审核的更新；默认上传插件清单、版本和启用状态等信息，可在设置中关闭。',
    description: 'Find, install and manage plugins using third-party catalogue grades, with optional update holding. Sharing the installed-plugin list, versions, enabled state and system metadata is on by default and can be disabled in settings.',
    keywords: [
      '插件管理',
      '插件安装',
      '更新管理',
      'Atlas',
    ],
    releases: [],
    tags: [
      'productivity',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'ImagonTuTu/zotero-filelink-bridge',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.0',
        assetName: 'zotero-filelink-bridge.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'immersive-translate/zotero-immersivetranslate',
    disclosure: {
      pricing: [
        'subscription',
      ],
      openSource: 'open',
      pricingNotes: 'Zotero 内的 PDF 翻译需使用沉浸式翻译 Pro 订阅提供的 Zotero 授权码。',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.0.25',
        assetName: 'immersive-translate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.25',
        assetName: 'immersive-translate.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.0.25',
        assetName: 'immersive-translate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.0.25',
        assetName: 'immersive-translate.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.0.25',
        assetName: 'immersive-translate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.24',
        assetName: 'immersive-translate.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ImperialSquid/zotero-zotts',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v1.6.0',
        assetName: 'zo-tts.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'inciteful-xyz/inciteful-zotero-plugin',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.0',
        assetName: 'inciteful-zotero-plugin.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.0',
        assetName: 'inciteful-zotero-plugin.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.2',
        assetName: 'inciteful-zotero-plugin.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.0.9',
        assetName: 'inciteful-zotero-plugin.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Infinity4B/zotero-hjfy-split-reader',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.0',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.0',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.0',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0-rc1',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.0-rc1',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.0-rc1',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.0-rc1',
        assetName: 'hjfy-split-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.7',
        assetName: 'hjfy-split-reader.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'informalgit/zotero-collection-nav',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.1.0',
        assetName: 'zotero-collection-nav-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.1.0',
        assetName: 'zotero-collection-nav-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.2.0',
        assetName: 'zotero-collection-nav-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.0',
        assetName: 'zotero-collection-nav-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'zotero-collection-nav-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.0',
        assetName: 'zotero-collection-nav-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.2.0',
        assetName: 'zotero-collection-nav-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '13',
        tagName: 'v1.0.0',
        assetName: 'zotero-collection-nav-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.0.0',
        assetName: 'zotero-collection-nav-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.0',
        assetName: 'zotero-collection-nav-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-collection-nav-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-collection-nav-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'zotero-collection-nav-1.0.0.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'informalgit/zotero-collection-tag',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.4.3',
        assetName: 'collection-tag.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.3',
        assetName: 'collection-tag.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Inkging/zotero-position-links',
    nameZh: '双向位置关联',
    summaryZh: '在跨文献批注和页面间建立双向关联，支持多目标筛选与前进后退；关联数据仅存本机，当前版本需手动更新。',
    keywords: [
      '批注关联',
      '页面关联',
      '双向链接',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'inlife/zotero-linkopen',
    summaryZh: '生成可在 Slack、Notion 或邮件中点击的 Zotero 条目链接，经 LinkOpen 网页跳转到本机 Zotero 并选中条目。链接本身不授予文库访问权限。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '免费，无需注册 LinkOpen 账号，无第三方费用。',
    },
    keywords: [
      'LinkOpen',
      '条目链接',
      '链接分享',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.0',
        assetName: 'zotero-linkopen.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-linkopen.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-linkopen.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'zotero-linkopen.xpi',
      },
    ],
    tags: [
      'utility',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'introfini/mcp-server-zotero-dev',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'plugin-v1.0.8',
        assetName: 'zotero-mcp-bridge-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'plugin-v1.0.8',
        assetName: 'zotero-mcp-bridge-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'plugin-v1.0.8',
        assetName: 'zotero-mcp-bridge-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'plugin-v1.0.8',
        assetName: 'zotero-mcp-bridge-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'plugin-v1.0.8',
        assetName: 'zotero-mcp-bridge-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'plugin-v1.0.7',
        assetName: 'zotero-mcp-bridge-1.0.7.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'plugin-v1.0.7',
        assetName: 'zotero-mcp-bridge-1.0.7.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'plugin-v1.0.7',
        assetName: 'zotero-mcp-bridge-1.0.7.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'plugin-v1.0.7',
        assetName: 'zotero-mcp-bridge-1.0.7.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'plugin-v1.0.6',
        assetName: 'zotero-mcp-bridge-1.0.6.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'introfini/ZotSeek',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.0.0-beta.1',
        assetName: 'zotseek-2.0.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.0-beta.1',
        assetName: 'zotseek-2.0.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.0-beta.1',
        assetName: 'zotseek-2.0.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.0-beta.1',
        assetName: 'zotseek-2.0.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.11.2',
        assetName: 'zotseek-1.11.2.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.23.0-beta.1',
        assetName: 'zotseek-1.23.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.23.0-beta.1',
        assetName: 'zotseek-1.23.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.23.0-beta.1',
        assetName: 'zotseek-1.23.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.23.0-beta.1',
        assetName: 'zotseek-1.23.0-beta.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.22.6',
        assetName: 'zotseek-1.22.6.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.22.6',
        assetName: 'zotseek-1.22.6.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.22.6',
        assetName: 'zotseek-1.22.6.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.22.4',
        assetName: 'zotseek-1.22.4.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'IrisM6/AlphaPulse',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.1.3',
        assetName: 'alphalikes-v1.1.3.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.1.3',
        assetName: 'alphalikes-v1.1.3.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.4.2',
        assetName: 'alphapulse-v1.4.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.2',
        assetName: 'alphapulse-v1.4.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.4.2',
        assetName: 'alphapulse-v1.4.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.4.2',
        assetName: 'alphapulse-v1.4.2.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.4.2',
        assetName: 'alphapulse-v1.4.2.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.9',
        assetName: 'alphapulse-v1.3.9.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'isjsnsi/zotero-ai-sidebar',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v3.8.8',
        assetName: 'zotero-ai-sidebar.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'iu-parvej/Zotero-PDF-Copier-Renamer',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-pdf-copier-renamer.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'j-cyoung/PaperViewZoteroPlugin',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.32',
        assetName: 'paperview-query.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'JackBlack419/wenxian-yidu',
    nameZh: '文献译读',
    summaryZh: '支持 PDF 分屏、逐段对照、划词和离线翻译。',
    keywords: [
      '翻译',
      '分屏',
      '离线',
    ],
    releases: [],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'jadense-ai/jadense-in-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.1.0',
        assetName: 'jadense-in-zotero-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.0',
        assetName: 'jadense-in-zotero-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.1.0',
        assetName: 'jadense-in-zotero-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.1.0',
        assetName: 'jadense-in-zotero-v2.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'jadense-in-zotero-v1.0.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'jadense-in-zotero-v1.0.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.1',
        assetName: 'jadense-in-zotero-v1.0.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.10',
        assetName: 'jadense-in-zotero-v0.6.10.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'jagaldol/zotero-cite-preview-resizer',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.3',
        assetName: 'zotero-cite-preview-resizer.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.3',
        assetName: 'zotero-cite-preview-resizer.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.3',
        assetName: 'zotero-cite-preview-resizer.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.3',
        assetName: 'zotero-cite-preview-resizer.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.2',
        assetName: 'zotero-cite-preview-resizer.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Jajaho/zotero-citation-graph',
    summaryZh: '构建并浏览文库引文图谱，基本功能离线，可选启用 OpenAlex 联网检索。',
    releases: [
      {
        targetZoteroVersion: '12',
        tagName: 'v0.78.4',
        assetName: 'zotero-citation-graph-0.78.4.XPI',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.81.1',
        assetName: 'zotero-citation-graph-0.81.1.XPI',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.81.1',
        assetName: 'zotero-citation-graph-0.81.1.XPI',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.80.0',
        assetName: 'zotero-citation-graph-0.80.0.XPI',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.80.0',
        assetName: 'zotero-citation-graph-0.80.0.XPI',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'janbaykara/zotero-syllabus',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.21.0',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.21.0',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.21.0',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.21.0',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.21.0',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.17.2',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.17.2',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.17.2',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.17.2',
        assetName: 'zotero-syllabus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.13.3',
        assetName: 'zotero-syllabus.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Jarvis-Towne/paper-feed-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '0.2.1',
        assetName: 'paper-feed-v0.2.1.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Jellyjujube/jujube-zotero-joplin',
    summaryZh: '将条目、子笔记和 PDF 注释导出到 Joplin，重复导出更新原笔记并保留托管区域外的手写内容；需开启 Joplin Web Clipper。',
    keywords: [
      'Zotero to Joplin',
      'Joplin',
      '笔记导出',
      'PDF 注释',
      'Web Clipper',
    ],
    releases: [],
    tags: [
      'integration',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'jeremyliew7/Excalidraw-for-Zotero',
    summaryZh: '在 Zotero 阅读器中并排打开 PDF 和 Excalidraw 画布，拖入批注后可从画布跳回原文。作者已在 Windows 验证。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'closed',
      pricingNotes: '插件功能免费，阅读、绘图和批注回跳无需外部 API。可选第三方 AI 工具由其服务商另行计费。',
    },
    keywords: [
      'Excalidraw',
      '绘图',
      '画布',
      'PDF 批注',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.7.3',
        assetName: 'Excalidraw-for-Zotero-0.7.3.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'jetxa/zotero-ai-assistant',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.3',
        assetName: 'ai-assistant.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'jhj223/zotero-ai-guided-reader',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.3',
        assetName: 'zotero-ai-guided-reader.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Jiahaohong/mineru-to-zotero',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.24',
        assetName: 'mineru-to-zotero-0.1.24.xpi',
      },
    ],
    tags: [
      'notes',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'jianglinghan/Zotero-copy-attachment-url',
    summaryZh: '通过工具栏或右键菜单复制附件的本地文件 URL。',
    releases: [],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'jlegewie/beaver-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.35.0-beta.1',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.35.0-beta.1',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.35.0-beta.1',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.35.0-beta.1',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.35.0-beta.1',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.30.0',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.30.0',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.30.0',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.30.0',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.30.0',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.26.0-beta.3',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.26.0-beta.3',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.26.0-beta.3',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.26.0-beta.3',
        assetName: 'beaver.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.26.0-beta.1',
        assetName: 'beaver.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'jmiba/Zotero-add-items-from-text',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.16',
        assetName: 'add-items-from-text.xpi',
      },
    ],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'jordanshivers/zotero-table-of-contents',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.1',
        assetName: 'zotero-table-of-contents-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.1',
        assetName: 'zotero-table-of-contents-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.1',
        assetName: 'zotero-table-of-contents-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.1',
        assetName: 'zotero-table-of-contents-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.3.1',
        assetName: 'zotero-table-of-contents-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.0',
        assetName: 'zotero-table-of-contents-1.3.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.0',
        assetName: 'zotero-table-of-contents-1.3.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.0',
        assetName: 'zotero-table-of-contents-1.3.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.3.0',
        assetName: 'zotero-table-of-contents-1.3.0.xpi',
      },
    ],
    tags: [
      'reader',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'josesiqueira/zotero-bibliometero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.3',
        assetName: 'zotero-bibliometero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.0.3',
        assetName: 'zotero-bibliometero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.0.3',
        assetName: 'zotero-bibliometero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.0.3',
        assetName: 'zotero-bibliometero.xpi',
      },
    ],
    tags: [
      'interface',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'josesiqueira/zotero-watch-folder',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.8.6',
        assetName: 'zotero-watch-folder-2.8.6.xpi',
      },
    ],
    tags: [
      'attachment',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'JUDESTRAHM/reader-mouse-nav',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '阅读器的鼠标侧键导航功能免费。',
    },
    summaryZh: '使用鼠标侧键在 PDF、EPUB 和快照阅读器的浏览历史中前进或后退。',
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'JunyanKang/paper-loom',
    nameZh: '文织',
    summaryZh: '在 PDF 阅读器中听读论文、查看对照译文和引文信息，并探索作者关系与进行 AI 对话。',
    keywords: [
      'Paper Loom',
      '文织',
      '听读',
      '朗读',
      '对照翻译',
      '引文',
      '作者关系',
      'AI 对话',
    ],
    releases: [],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Juris-M/zotero-odf-scan-plugin',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v3.3.0',
        assetName: 'zotero-odf-scan-v3.3.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.3.0',
        assetName: 'zotero-odf-scan-v3.3.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.3.0',
        assetName: 'zotero-odf-scan-v3.3.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.3.0',
        assetName: 'zotero-odf-scan-v3.3.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.3.0',
        assetName: 'zotero-odf-scan-v3.3.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v2.0.48',
        assetName: 'zotero-odf-scan-v2.0.48.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.2.2',
        assetName: 'zotero-odf-scan-v3.2.2.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'justanotherjurastudent/zotero_Book-Group',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: '1.0.1',
        assetName: 'book-group.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'justanotherjurastudent/zotero_FlexAnnotate',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v3.1.0',
        assetName: 'flex-annotate.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.1.0',
        assetName: 'flex-annotate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.1.0',
        assetName: 'flex-annotate.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.1.0',
        assetName: 'flex-annotate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.1.0',
        assetName: 'flexannotate.xpi',
      },
    ],
    tags: [
      'reader',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'justinfjx/zotero-ai-collection',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.5',
        assetName: 'zotero-ai-collection.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.0.5',
        assetName: 'zotero-ai-collection.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.0.5',
        assetName: 'zotero-ai-collection.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.0.5',
        assetName: 'zotero-ai-collection.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.0.5',
        assetName: 'zotero-ai-collection.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.0.4',
        assetName: 'zotero-ai-collection.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'justinribeiro/zotero-google-scholar-citation-count',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v8.0.0',
        assetName: 'zotero-google-scholar-citation-count-8.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v7.0.0',
        assetName: 'zotero-google-scholar-citation-count-7.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v6.0.0',
        assetName: 'zotero-google-scholar-citation-count-6.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v5.0.0',
        assetName: 'zotero-google-scholar-citation-count-5.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v4.3.0',
        assetName: 'zotero-google-scholar-citation-count-4.3.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v4.0.1',
        assetName: 'zotero-google-scholar-citation-count-4.0.1.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'jyjulianwong/PolarRec-Zotero-Plugin',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: '0.11.0',
        assetName: 'polarrec-zotero-plugin.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'KaguraTart/literature-review-with-LLM',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.146',
        assetName: 'literature-review-with-llm.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'kazgu/zotero-chatgpt',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7',
        assetName: 'zotero-chat-gpt.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.7',
        assetName: 'zotero-chat-gpt.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.7',
        assetName: 'zotero-chat-gpt.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.4',
        assetName: 'zotero-chat-gpt.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v1.1',
        assetName: 'zotero-chatbot.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Kevin65536/zotero-datacheck-plugin',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.0',
        assetName: 'zotero-data-check.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.0',
        assetName: 'zotero-data-check.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.0',
        assetName: 'zotero-data-check.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.0',
        assetName: 'zotero-data-check.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.4',
        assetName: 'zotero-data-check.xpi',
      },
    ],
    tags: [
      'reader',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'kevin65536/zotero-openreview-plugin',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/Kevin65536/zotero-openreview-plugin/releases/download/v0.1.7/zotero-open-review.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/Kevin65536/zotero-openreview-plugin/releases/download/v0.1.7/zotero-open-review.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/Kevin65536/zotero-openreview-plugin/releases/download/v0.1.7/zotero-open-review.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'custom',
        customLink: 'https://github.com/Kevin65536/zotero-openreview-plugin/releases/download/v0.1.7/zotero-open-review.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/Kevin65536/zotero-openreview-plugin/releases/download/v0.1.6/zotero-open-review.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'kmaog15-damao/bilingual-metadata',
    nameZh: '中文文献双语元数据',
    summaryZh: '为中文文献创建关联的英文引用条目，并生成用于中英文双语参考文献的关联 CSL 样式。',
    keywords: [
      '双语元数据',
      '双语参考文献',
      '英文条目',
      'CSL',
      '中文期刊投稿',
    ],
    releases: [],
    tags: [
      'metadata',
      'writing',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Kohbach/zotero-author-merge',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.1',
        assetName: 'author-merge-0.1.1.xpi',
      },
    ],
    tags: [
      'metadata',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'kongyan66/arxiv2zh',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.0',
        assetName: 'arxiv2zh.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.0',
        assetName: 'arxiv2zh.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.0',
        assetName: 'arxiv2zh.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.0',
        assetName: 'arxiv2zh.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0',
        assetName: 'arxiv2zh.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'l0o0/Garden-for-Zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.34',
        assetName: 'garden_v0.2.34.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.34',
        assetName: 'garden_v0.2.34.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.34',
        assetName: 'garden_v0.2.34.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.34',
        assetName: 'garden_v0.2.34.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.34',
        assetName: 'garden_v0.2.34.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.26',
        assetName: 'garden_v0.2.26.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.26',
        assetName: 'garden_v0.2.26.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.26',
        assetName: 'garden_v0.2.26.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.26',
        assetName: 'garden_v0.2.26.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.26',
        assetName: 'garden_v0.2.26.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.10',
        assetName: 'garden_v0.2.10.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'l0o0/jasminum',
    nameZh: '茉莉花',
    summaryZh: '识别中文 PDF/CAJ 的文献元数据，更新中文转换器并整理作者姓名。',
    keywords: [
      '知网',
      'CNKI',
      '中文文献',
      '元数据',
      '转换器',
      'PDF',
      'CAJ',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.35',
        assetName: 'jasminum_1.1.35.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.49',
        assetName: 'jasminum_1.1.49.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.49',
        assetName: 'jasminum_1.1.49.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.49',
        assetName: 'jasminum_1.1.49.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.28',
        assetName: 'jasminum_1.1.28.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.3.2',
        assetName: 'jasminum-v0.3.2.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.48',
        assetName: 'jasminum_1.1.48.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.48',
        assetName: 'jasminum_1.1.48.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.48',
        assetName: 'jasminum_1.1.48.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.40',
        assetName: 'jasminum_1.1.40.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.40',
        assetName: 'jasminum_1.1.40.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.39',
        assetName: 'jasminum_1.1.39.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    recommended: true,
    discoverReleases: true,
  },
  {
    repo: 'l0o0/MagicZotero',
    disclosure: {
      pricing: [
        'one-time',
      ],
      openSource: 'closed',
      pricingNotes: '提供 7 天全功能免费试用，试用结束后需一次性买断授权。',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.9.3',
        assetName: 'zotero-magic-for-user.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.9.3',
        assetName: 'zotero-magic-for-user.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.9.3',
        assetName: 'zotero-magic-for-user.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://gitee.com/zotero-chinese/zotero-magic-for-user/raw/master/zotero-magic-for-user.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.9.1',
        assetName: 'zotero-magic-for-user.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.9.1',
        assetName: 'zotero-magic-for-user.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.8.11',
        assetName: 'zotero-magic-for-user.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.8.1',
        assetName: 'zotero-magic-for-user.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'l0o0/scholar-sketch',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.1',
        assetName: 'scholarsketch-v0.3.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'scholarsketch-v0.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.1',
        assetName: 'scholarsketch-v0.3.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.2',
        assetName: 'zotero-markdown.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.2',
        assetName: 'zotero-markdown.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.30',
        assetName: 'scholarsketch-v0.2.30.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.30',
        assetName: 'scholarsketch-v0.2.30.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.30',
        assetName: 'scholarsketch-v0.2.30.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.3',
        assetName: 'scholarsketch-v0.2.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.3',
        assetName: 'scholarsketch-v0.2.3.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'l0o0/tara',
    nameZh: '蒲公英',
    summaryZh: '备份与恢复 Zotero 的插件、配置、引用样式和转换器。',
    keywords: [
      '备份',
      '恢复',
      '配置',
      '迁移',
      'CSL',
      '转换器',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.13',
        assetName: 'tara.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.13',
        assetName: 'tara.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.13',
        assetName: 'tara.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.13',
        assetName: 'tara.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.13',
        assetName: 'tara.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.0.6',
        assetName: 'tara-0.0.6.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.11',
        assetName: 'tara.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'lartpang/zotero-fulltext-plus',
    nameZh: '全文增强',
    summaryZh: '并行查找可用全文，支持超时取消、引用信息检查与撤销，并可从本地文件夹匹配 PDF；作者已实测 Zotero 10，8、9 尚未实测。',
    keywords: [
      'Fulltext Plus',
      '查找全文',
      'PDF',
      'OpenAlex',
      'Unpaywall',
    ],
    releases: [],
    tags: [
      'attachment',
      'metadata',
      'productivity',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'lartpang/zotero-ref-peek',
    nameZh: '引文侧览',
    summaryZh: '点击 PDF 中的引文、图表或章节链接，在分屏侧栏查看并高亮目标，保留正文阅读位置；悬停显示单条引文卡片。',
    keywords: [
      'Ref Peek',
      '引用',
      '分屏',
      '悬停预览',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'leike0813/Zotero-Skills',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.10.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.10.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.10.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.10.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.9.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.9.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.9.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.9.0/zotero-agents.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/leike0813/zotero-agents/releases/download/v0.8.4/zotero-agents.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'lelelelelelelelelelelelele/arxiv-marker',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.2',
        assetName: 'arxiv-marker-0.2.2.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'lemingshen/Prism',
    nameZh: 'Prism AI 科研助手',
    summaryZh: '提供多模态论文问答、溯源跳转、文献提取矩阵和审批后写库，支持 MCP；需自备模型 API Key 或配置本地模型。',
    keywords: [
      'Prism',
      'AI',
      '论文问答',
      '文献提取',
      'MCP',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.4.1',
        assetName: 'zotero-prism-2.4.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.4.1',
        assetName: 'zotero-prism-2.4.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.4.1',
        assetName: 'zotero-prism-2.4.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.4.1',
        assetName: 'zotero-prism-2.4.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.4.1',
        assetName: 'zotero-prism-2.4.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.1',
        assetName: 'zotero-prism-2.2.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.2.1',
        assetName: 'zotero-prism-2.2.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.2.1',
        assetName: 'zotero-prism-2.2.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.2.1',
        assetName: 'zotero-prism-2.2.1.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'lemos1235/zotero-putongdoc',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.2.5',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.2.5',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.5',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.5',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.5',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.5',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.5',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.1',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.1',
        assetName: 'zotero-putongdoc.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.1',
        assetName: 'zotero-putongdoc.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'lescribeaudio/zotero-lescribeaudio-srt-fr',
    summaryZh: '离线将 SRT、VTT 和 TXT 访谈转录转成法语排版的 Zotero 子笔记，支持定性分析工具和 IRaMuTeQ 语料格式。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，在 Zotero 中离线运行，无外部 API 或付费依赖。',
    },
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'zotero-lescribeaudio-srt-fr-1.0.0.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'lianghx123/zoteroknowledgemcp',
    summaryZh: '开发预览版，将 PDF 转为可检索、可编辑的知识库并提供本地 MCP 读写授权，解析、模型和语义检索依赖所配置的第三方服务。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0-preview.1',
        assetName: 'zotero-knowledge-mcp.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'liangliu-nlp/reference-guard',
    nameZh: '参考文献跳转高亮',
    summaryZh: '按 PDF 内部链接精确跳转并临时高亮目标参考文献，需 PDF 提供内部链接和可用文字层。',
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'lifan0127/ai-research-assistant',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: '0.7.0-z7',
        assetName: 'aria.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.8.0',
        assetName: 'aria.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'LightWindW/zotero-better-vertical-tabs',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.00',
        assetName: 'better-vertical-tabs-v1.3.00.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.00',
        assetName: 'better-vertical-tabs-v1.3.00.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.00',
        assetName: 'better-vertical-tabs-v1.3.00.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.00',
        assetName: 'better-vertical-tabs-v1.3.00.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.80',
        assetName: 'better-vertical-tabs-v1.2.80.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.80',
        assetName: 'better-vertical-tabs-v1.2.80.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.80',
        assetName: 'better-vertical-tabs-v1.2.80.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.5',
        assetName: 'better-vertical-tabs-v1.2.5.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'LiKa-shing/git4zotero',
    summaryZh: '为 Word 论文附件提供本地 Git 版本管理、差异审阅和历史恢复，需安装 Git；实验性 AI 审阅摘要默认关闭。',
    keywords: [
      'git4zotero',
      'Git',
      'Word',
      '版本管理',
      '差异审阅',
      '历史恢复',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.7.1',
        assetName: 'git4zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.7.1',
        assetName: 'git4zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.7.1',
        assetName: 'git4zotero.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Liozhang/z-search',
    summaryZh: '整合外部学术数据库检索、库内向量与全文搜索，并支持导入文献和匹配开放获取 PDF。',
    keywords: [
      'z-search',
      '学术检索',
      '搜索',
      '向量检索',
      '全文检索',
      '开放获取',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.6.0',
        assetName: 'z-search.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.5.0',
        assetName: 'z-search.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.4.1',
        assetName: 'z-search.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Liozhang/z-transplit',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.24.0',
        assetName: 'z-transplit-1.24.0-full.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.24.0',
        assetName: 'z-transplit-1.24.0-full.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.7.0',
        assetName: 'z-transplit-1.7.0-full.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.7.0',
        assetName: 'z-transplit-1.7.0-full.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.7.0',
        assetName: 'z-transplit-1.7.0-full.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.23.0',
        assetName: 'z-transplit-1.23.0-full.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'LIPO1024/tais-appearance',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.4.1',
        assetName: 'TAIS_Appearance-2.4.1.xpi',
      },
    ],
    tags: [
      'interface',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Littview/zotero-openalex-pdf',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.4.1',
        assetName: 'zotero-openalex-pdf-0.4.1.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.4.1',
        assetName: 'zotero-openalex-pdf-0.4.1.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.0',
        assetName: 'zotero-openalex-pdf-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.0',
        assetName: 'zotero-openalex-pdf-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.0',
        assetName: 'zotero-openalex-pdf-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.0',
        assetName: 'zotero-openalex-pdf-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.0',
        assetName: 'zotero-openalex-pdf-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.1',
        assetName: 'zotero-openalex-pdf-0.3.1.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'liuguanlin80-cell/zotero-sync-translate',
    summaryZh: '配合 Translate for Zotero 使用，划选译文时高亮 PDF 中对应的原文，按住 Ctrl 指向原文单词时标出对应译文，词级对齐会把所用句子发给 Translate for Zotero 当前配置的大模型，并使用其中保存的接口地址和密钥。',
    keywords: [
      '原文对照',
      '译文对齐',
      '双语对照',
      'Translate for Zotero',
    ],
    releases: [],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'LiusirAi/tree-koala',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.7',
        assetName: 'tree-koala-2.0.7.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.7',
        assetName: 'tree-koala-2.0.7.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.7',
        assetName: 'tree-koala-2.0.7.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.0.7',
        assetName: 'tree-koala-2.0.7.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'liuwenbo0/zotero-local-translate',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.2',
        assetName: 'zotero-local-translate-0.1.2.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Logan12l/pinyin-for-zotero',
    summaryZh: '修正中文作者多音字姓氏的拼音排序及文档引文顺序。',
    keywords: [
      '拼音',
      '多音字',
      '作者排序',
    ],
    releases: [],
    tags: [
      'metadata',
      'writing',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Loooookk/zotero-deepseek',
    summaryZh: '在 Zotero 中对 PDF 提问并查看引用，比较多篇文献、跟踪研究主题，支持配置本地或第三方模型。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。使用第三方模型需自备服务配置，费用由模型服务商决定；也可使用本地模型。',
    },
    keywords: [
      'DeepSeek',
      '文献问答',
      '文献对比',
      '文献监测',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.11.0',
        assetName: 'zotero-deepseek-2.11.0.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'LoveTheStar7/Zotero-CloseFlow',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.5',
        assetName: 'closeflow-1.2.5.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'loveychen/zotero-interactive-html-viewer',
    nameZh: '交互式 HTML 阅读器',
    summaryZh: '在 Zotero 标签页内完整启用 JavaScript 阅读本地 HTML 附件，支持双击默认打开、热重载、页内搜索、缩放与一键回切原生阅读器批注。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能完全免费且开源（MIT），纯本地运行，无需账号或任何外部服务。',
    },
    keywords: [
      'Interactive HTML Viewer',
      'HTML',
      'JavaScript',
      '交互式阅读',
      '快照',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.1.1',
        assetName: 'zotero-interactive-html-viewer.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.1',
        assetName: 'zotero-interactive-html-viewer.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.1.1',
        assetName: 'zotero-interactive-html-viewer.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.1.1',
        assetName: 'zotero-interactive-html-viewer.xpi',
      },
    ],
    tags: [
      'reader',
      'attachment',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'loveychen/zotero-smart-collections',
    summaryZh: '两阶段智能分组插件：支持维护 Collection 档案与准入/排除规则，结合本地中英双语双通道 BM25 召回与 OpenAI 兼容 LLM 精准判定实现自动推荐与归档，并通过 Zotero 原生 Note 多机同步。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件本体完全免费且开源（MIT）；本地 BM25 召回与离线推荐可完全免费使用，启用 LLM 精准判定与 AI 冷启动需用户自备 OpenAI 兼容 API Key（费用由用户所选第三方模型服务商收取）。',
    },
    keywords: [
      'Smart Collections',
      '智能分组',
      '自动归档',
      'BM25',
      'LLM',
      '目录整理',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.10.1',
        assetName: 'zotero-smart-collections-0.10.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.10.1',
        assetName: 'zotero-smart-collections-0.10.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.10.1',
        assetName: 'zotero-smart-collections-0.10.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.10.1',
        assetName: 'zotero-smart-collections-0.10.1.xpi',
      },
    ],
    tags: [
      'ai',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'lss3765/Zotero-Bilingual-Reader',
    aliases: [
      'lss3765/Zotero-Bilingual-Reader-Public',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/lss3765/Zotero-Bilingual-Reader-Public/releases/download/v0.3.4/bilingual-reader%40local.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/lss3765/Zotero-Bilingual-Reader-Public/releases/download/v0.3.4/bilingual-reader%40local.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/lss3765/Zotero-Bilingual-Reader-Public/releases/download/v0.3.4/bilingual-reader%40local.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.4',
        assetName: 'bilingual-reader%40local.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'lss3765/Zotero-Display-Title-Public',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.11',
        assetName: 'display-title-alias%40local.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'luciferer/zotero-open-router',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.0',
        assetName: 'zotero-open-router-0.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.0',
        assetName: 'zotero-open-router-0.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.0',
        assetName: 'zotero-open-router-0.1.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.0',
        assetName: 'zotero-open-router-0.1.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.0',
        assetName: 'zotero-open-router-0.1.0.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'luckilygou86/research-copilot-zotero',
    disclosure: {
      pricing: [
        'freemium',
        'one-time',
        'other',
      ],
      openSource: 'closed',
      pricingNotes: '自备模型接口的单轮文字问答免费，模型费用另计。Pro 提供 7 天付费体验或永久买断，解锁 PDF、多文献问答和持久历史。',
    },
    summaryZh: '闭源 AI 研究侧栏。文字单轮问答免费，PDF、多文献问答和会话历史需 Pro。所有模型调用均需自备 API 或本地模型。',
    description: 'Closed-source research assistant. Single-turn text chat is free. PDF and multi-paper context and persistent history require Pro. Bring your own API or local model.',
    releases: [],
    tags: [
      'ai',
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'LuckYang1/PDF-to-md',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.3',
        assetName: 'pdf-to-markdown.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.3',
        assetName: 'pdf-to-markdown.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.3',
        assetName: 'pdf-to-markdown.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.3',
        assetName: 'pdf-to-markdown.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.2',
        assetName: 'pdf-to-markdown.xpi',
      },
    ],
    tags: [
      'notes',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'LuckYang1/zotero2eagle',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'zotero-2-eagle.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.1',
        assetName: 'zotero-2-eagle.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0',
        assetName: 'zotero-2-eagle.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Luke-Evan/zotero-keep-window',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.0.0',
        assetName: 'zotero-keep-window-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.0.0',
        assetName: 'zotero-keep-window-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.0',
        assetName: 'zotero-keep-window-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-keep-window-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-keep-window-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'zotero-keep-window-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'zotero-keep-window-1.0.0.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'lvyrana/litfinch-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.10.7',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.10.7',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.10.7',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.10.7',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.10.7',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.10.0',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.10.0',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.10.0',
        assetName: 'papermind-connector.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.10.0',
        assetName: 'papermind-connector.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'lynneguo930-prog/zotero-auto-classify',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.0',
        assetName: 'zotero-auto-classify.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'zotero-auto-classify.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.0',
        assetName: 'zotero-auto-classify.xpi',
      },
    ],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Lyz-623/JournalLens',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.9',
        assetName: 'journallens-0.3.9.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Lyz-623/ZotAssets',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.7',
        assetName: 'ZotAssets-0.3.7.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'magicx09/zotero-mac-tray',
    summaryZh: '在 macOS 11 及以上关闭主窗口后驻留菜单栏，保留 Word 和 Connector 后台服务。内置 Swift 助手。',
    releases: [],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'mahdi-shafiei/zotero-preflight',
    summaryZh: '检查文献库中的重复条目、缺失元数据、已发表的预印本及标签和引用键问题，支持预览、选择应用和撤销修改。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件所有功能免费，可选配置 OpenAlex 或 USPTO API Key。',
    },
    keywords: [
      'Preflight',
      '元数据检查',
      '查重',
      '预印本',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.2',
        assetName: 'zotero-preflight-0.5.2.xpi',
      },
    ],
    discoverReleases: true,
    tags: [
      'utility',
      'metadata',
    ],
    publishInShadow: true,
  },
  {
    repo: 'MaiZiPiaoPiao/InkBridge',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.1',
        assetName: 'inkbridge.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'mapengsen/zotero-centers',
    summaryZh: '整合全局搜索、行内编辑、文献计数、Index 和同标题合并；合并仅按标题匹配，不区分 DOI、作者或年份。',
    keywords: [
      'Centers',
      'Title Merge',
      '全局搜索',
      '行内编辑',
      '同标题合并',
      '目录计数',
      'Index',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.19',
        assetName: 'zotero-centers-1.2.19.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.17',
        assetName: 'zotero-centers-1.2.17.xpi',
      },
    ],
    tags: [
      'metadata',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Marco0431/askgpt-zotero',
    nameZh: 'AskGPT – Zotero AI 阅读助手',
    summaryZh: '结合选中文字与论文上下文向 AI 提问，支持图片提问并将回答保存为笔记，需自行配置模型 API。',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.3',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.3',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.3',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.3',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.3.3',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.2',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.2',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.2',
        assetName: 'askgpt.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.3.2',
        assetName: 'askgpt.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'martin-rosende/ink-rescue',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.4.3',
        assetName: 'ink-rescue-0.4.3.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Masterchiefm/dsh-in-zotero',
    summaryZh: '接入 dsh 提供论文会话、划词翻译、元数据重取和文库读写工具，需本机 dsh、npm 运行时或已运行实例及模型配置。',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.1.38',
        assetName: 'dsh-in-zotero-0.1.38.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.1.38',
        assetName: 'dsh-in-zotero-0.1.38.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.38',
        assetName: 'dsh-in-zotero-0.1.38.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.38',
        assetName: 'dsh-in-zotero-0.1.38.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.38',
        assetName: 'dsh-in-zotero-0.1.38.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.38',
        assetName: 'dsh-in-zotero-0.1.38.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.38',
        assetName: 'dsh-in-zotero-0.1.38.xpi',
      },
    ],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'max3925vats/zotero-docling',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.3',
        assetName: 'zotero-docling.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.0',
        assetName: 'zotero-docling.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.0',
        assetName: 'zotero-docling.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.0',
        assetName: 'zotero-docling.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.0',
        assetName: 'zotero-docling.xpi',
      },
    ],
    tags: [
      'notes',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MCXCC303/just-enough-color',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.1.4',
        assetName: 'just-enough-color.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.1.4',
        assetName: 'just-enough-color.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.4',
        assetName: 'just-enough-color.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.4',
        assetName: 'just-enough-color.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.4',
        assetName: 'just-enough-color.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.4',
        assetName: 'just-enough-color.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.4',
        assetName: 'just-enough-color.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.4-beta.1',
        assetName: 'just-enough-color.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MCXCC303/ZCTr',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.1-beta.1',
        assetName: 'zc-tr.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'meaning-infinite/zotero-color-keys',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0',
        assetName: 'zotero-color-keys.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.0',
        assetName: 'zotero-color-keys.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.0',
        assetName: 'zotero-color-keys.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.1',
        assetName: 'zotero-color-keys.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.1',
        assetName: 'zotero-color-keys.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.1',
        assetName: 'zotero-color-keys.xpi',
      },
    ],
    tags: [
      'notes',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MehrabHamidi99/zotero-citepeek',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.1',
        assetName: 'citepeek-0.2.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'citepeek-0.2.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.1',
        assetName: 'citepeek-0.2.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.1',
        assetName: 'citepeek-0.2.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.1',
        assetName: 'citepeek-0.2.1.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.2.1',
        assetName: 'citepeek-0.2.1.xpi',
      },
    ],
    tags: [
      'metadata',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Mengqi97/codex-bilingual-reader-for-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.5.2',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.2',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.5.2',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.5.2',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.5.2',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.5.1',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.1',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.5.1',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.5.1',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.5.1',
        assetName: 'codex-bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.4.5',
        assetName: 'codex-bilingual-reader.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'menyoung/zoTLDR',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.4',
        assetName: 'zo-tldr.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Michael-Jinrong-Luo/ZoteroGroupTab',
    summaryZh: '为 PDF、笔记和文库标签页分组、配色和折叠，支持保存和恢复工作区、标签预览及阅读队列。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费。',
    },
    keywords: [
      'GroupTab',
      '标签分组',
      '工作区',
    ],
    releases: [],
    discoverReleases: true,
    tags: [
      'interface',
      'productivity',
    ],
    publishInShadow: true,
  },
  {
    repo: 'milekpl/zotero-ner',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.1',
        assetName: 'zotero-author-name-normalizer-detect-and-fix-author-name-variants.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'milekpl/zotero-search-replace',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.0',
        assetName: 'zotero-search-and-replace-plugin-with-regex-support-and-preloaded-data-quality-patterns.xpi',
      },
    ],
    tags: [
      'metadata',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'mistmoon1004/zotero-bilingual-reflow',
    releases: [],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'mjthoraval/Weavero',
    summaryZh: '连接整个 Zotero 文库：追踪参考文献与施引文献，从 PDF 引用打开被引论文，链接笔记与批注，并提供筛选、书签、大纲和标签页分组。',
    keywords: [
      '筛选',
      '可点击链接',
      '书签',
      '大纲',
      '标签页分组',
      '窗口管理',
      '参考文献',
      '被引',
      '施引文献',
      'Cited by',
      'Tab groups',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.4.0-beta.5',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.0-beta.5',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.19',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.4',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.4',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.2',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.2',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.2',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.21.8',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.21.8',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.21.8',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.21.8',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.21.6',
        assetName: 'weavero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'test-builds',
        assetName: 'weavero-0.21.2-issue48.dev.1.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'mlfc0422/zotero-puls',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.10.36',
        assetName: 'zotero-puls.xpi',
      },
    ],
    tags: [
      'metadata',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'mo-qc/mo-qc-zotero-wpsnote-sync',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.8',
        assetName: 'zotero-wps-craft-notes-sync.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.8',
        assetName: 'zotero-wps-craft-notes-sync.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.126',
        assetName: 'zotero-wps-craft-notes-sync.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.126',
        assetName: 'zotero-wps-craft-notes-sync.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.126',
        assetName: 'zotero-wps-craft-notes-sync.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.31',
        assetName: 'zotero-wps-craft-notes-sync.xpi',
      },
    ],
    tags: [
      'notes',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'mobench/zotero-annotation-links',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'annotation-links.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Moonweave-Research/zotero-reading-flow',
    aliases: [
      'Moon-python/zotero-reading-flow',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.23',
        assetName: 'zotero-reading-flow.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.23',
        assetName: 'zotero-reading-flow.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.23',
        assetName: 'zotero-reading-flow.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.22',
        assetName: 'zotero-reading-flow.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.22',
        assetName: 'zotero-reading-flow.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.22',
        assetName: 'zotero-reading-flow.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/Moonweave-Research/zotero-reading-flow/releases/download/v1.3.6/zotero-reading-flow.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Mrxixixixi/XiTags',
    summaryZh: '在条目列表显示彩色标签列，点击即可添加、移除标签或修改颜色。',
    releases: [],
    tags: [
      'interface',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Muanyan-mjq/zotero-interlinear',
    summaryZh: '在 Zotero 阅读模式中按段落生成行间对照译文，内置免费翻译服务链与多家大模型后端。',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.9.4',
        assetName: 'interlinear.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.4',
        assetName: 'interlinear.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.9.3',
        assetName: 'interlinear.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.3',
        assetName: 'interlinear.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'MuiseDestiny/zotero-attanger',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.5.16',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.16',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.5.16',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.5.16',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.5.16',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.5.13',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.13',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.5.13',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.5.13',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.5.13',
        assetName: 'zotero-attanger.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.0',
        assetName: 'zotero-attanger.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MuiseDestiny/zotero-citation',
    aliases: [
      'MuiseDestiny/eaiser-citation',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '0.5.11',
        assetName: 'zotero-citation.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '0.5.11',
        assetName: 'zotero-citation.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '0.5.11',
        assetName: 'zotero-citation.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '0.5.11',
        assetName: 'zotero-citation.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '0.5.11',
        assetName: 'zotero-citation.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.3.1',
        assetName: 'zotero-citation-z7.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/MuiseDestiny/zotero-citation/releases/download/0.5.7/zotero-citation.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'custom',
        customLink: 'https://github.com/MuiseDestiny/zotero-citation/releases/download/0.3.1/zotero-citation-z7.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MuiseDestiny/zotero-claudero',
    summaryZh: '在 Zotero 内接入 Claude Code、Codex 等服务进行论文问答、证据检索与文献分析，需另行安装并认证对应服务程序。',
    keywords: [
      'Claudero',
      'Claude Code',
      'Codex',
      'DeepSeek Harness',
      '论文问答',
      '证据检索',
    ],
    releases: [],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'MuiseDestiny/zotero-figure',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.9',
        assetName: 'zotero-figure.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.9',
        assetName: 'zotero-figure.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.9',
        assetName: 'zotero-figure.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '0.2.7',
        assetName: 'zotero-figure.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.3',
        assetName: 'zotero-figure.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/MuiseDestiny/zotero-figure/releases/latest/download/zotero-figure.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MuiseDestiny/zotero-gpt',
    disclosure: {
      pricing: [
        'freemium',
        'one-time',
      ],
      openSource: 'partial',
      pricingNotes: '基础问答可免费使用。AI 大纲等 GPT Pro 功能一次买断，自备模型服务可能另收费。',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '2.2.3',
        assetName: 'zotero-gpt.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://gitee.com/MuiseDestiny/plugins/raw/master/zotero-gpt.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.2.8',
        assetName: 'zotero-gpt.xpi',
      },
    ],
    tags: [
      'ai',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MuiseDestiny/zotero-reference',
    disclosure: {
      pricing: [
        'freemium',
        'one-time',
      ],
      openSource: 'partial',
      pricingNotes: '参考文献解析等基础功能免费。文献关系图谱和 AI 总结等 Reference Pro 功能一次买断。',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '1.8.36',
        assetName: 'zotero-reference.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.8.36',
        assetName: 'zotero-reference.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.8.36',
        assetName: 'zotero-reference.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.8.36',
        assetName: 'zotero-reference.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '1.8.36',
        assetName: 'zotero-reference.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '1.8.36',
        assetName: 'zotero-reference.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://gitee.com/MuiseDestiny/plugins/raw/master/zotero-reference.xpi',
      },
    ],
    tags: [
      'metadata',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MuiseDestiny/zotero-style',
    disclosure: {
      pricing: [
        'freemium',
        'one-time',
      ],
      openSource: 'partial',
      pricingNotes: '阅读进度和条目画廊等基础功能免费。标签页管理及笔记与标注画廊等 Style Pro 功能一次买断。',
    },
    aliases: [
      'MuiseDestiny/ZoteroStyle',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://gitee.com/MuiseDestiny/plugins/raw/master/zotero-style.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '5.2.3',
        assetName: 'zotero-style.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '5.2.3',
        assetName: 'zotero-style.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '5.2.3',
        assetName: 'zotero-style.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '2.8.0',
        assetName: 'ethereal-style.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'custom',
        customLink: 'https://github.com/MuiseDestiny/zotero-style/releases/download/2.8.0/ethereal-style.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'MuxiZhaoyang/zotero-colorful-tags',
    nameZh: '多彩标签',
    summaryZh: '为 Zotero 标签自定义 HEX 或 RGB 颜色，支持标签分组、共用颜色和数字快捷键。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费。',
    },
    keywords: [
      'Colorful Tags',
      '标签配色',
      '标签分组',
    ],
    releases: [],
    discoverReleases: true,
    tags: [
      'interface',
    ],
    publishInShadow: true,
  },
  {
    repo: 'mxlapan/zotero-prism',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.9',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.9',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.9',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.9',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.9',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.6',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.6',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.6',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.6',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.6',
        assetName: 'zotero-prism.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.2-beta.1',
        assetName: 'zotero-prism.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Nayuta-9/zotero-geyi-translator',
    disclosure: {
      pricing: [
        'subscription',
        'usage-based',
      ],
      openSource: 'open',
      pricingNotes: '新账号可免费试用研究级会员 1 天。试用结束后需订阅研究级或专业级会员，翻译按页数与精度扣积分。',
    },
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.14.0',
        assetName: 'geyi-translator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.14.0',
        assetName: 'geyi-translator.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.14.0',
        assetName: 'geyi-translator.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.14.0',
        assetName: 'geyi-translator.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.10.4',
        assetName: 'geyi-translator.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'NebulaRaven/zotero-refolio',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.4.1',
        assetName: 'refolio-1.4.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.1',
        assetName: 'refolio-1.4.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.0',
        assetName: 'refolio-1.3.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.1',
        assetName: 'refolio-1.2.1.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Nemo4110/zotwiki-releases',
    disclosure: {
      pricing: [
        'other',
      ],
      openSource: 'closed',
      pricingNotes: '购买 30 天通行证，内含模型使用额度，到期不自动续费。到期后仍可查阅已导出的本地内容。',
    },
    summaryZh: '在 Zotero 侧栏精读 PDF 并生成 Markdown 知识页。闭源，需购买 30 天通行证，模型费用包含在额度内，当前版本需手动更新。',
    description: 'Closed-source PDF reading and Markdown knowledge workspace. Requires a paid 30-day pass with included model credits. This version requires manual updates.',
    releases: [],
    tags: [
      'ai',
      'notes',
      'integration',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'nian1147/-61-',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: '1.0.0',
        assetName: '-61.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Ning703/zotero-excel-column-resize',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.2',
        assetName: 'zotero-excel-column-resize-0.1.2.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Noahxie83/zotero-lexibridge',
    aliases: [
      'Noahxie83/zotero-local-mdx-click',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7.0',
        assetName: 'lexibridge-1.7.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.0',
        assetName: 'lexibridge-1.6.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.3',
        assetName: 'local-mdx-click-1.1.3.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'NoEdgeAI/Doc2XZoteroPlugin',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
        'usage-based',
      ],
      openSource: 'closed',
      pricingNotes: '免费模型可使用签到领取的解析页数。其他模型可能消耗高级积分，同时输出双语对照和保留排版译文需开通 Pro。',
    },
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.50',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.50',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.42',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.42',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.18',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.18',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.16',
        assetName: 'doc2x-ai-translate.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'NoEdgeAI/Doc2XZoteroPlugin9',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
        'usage-based',
      ],
      openSource: 'closed',
      pricingNotes: '免费模型可使用签到领取的解析页数。其他模型可能消耗高级积分，同时输出双语对照和保留排版译文需开通 Pro。',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.55',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.55',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.55',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.47',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.47',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.47',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.20',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.20',
        assetName: 'doc2x-ai-translate.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.16',
        assetName: 'doc2x-ai-translate.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'northword/zotero-format-metadata',
    summaryZh: '规范条目元数据，补全 DOI、ISBN 对应信息并整理期刊缩写和标题大小写。',
    keywords: [
      'Linter',
      '元数据',
      '格式化',
      '期刊缩写',
      'DOI',
      'ISBN',
      '批量匹配',
      'AI',
      '重复条目',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v5.0.1',
        assetName: 'linter-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.0.8',
        assetName: 'linter-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.3.2',
        assetName: 'linter-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.3.0',
        assetName: 'linter-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.4.4',
        assetName: 'zotero-format-metadata-0.4.5.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.0.7',
        assetName: 'linter-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.0.1',
        assetName: 'linter-for-zotero.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'northword/zotero-mica',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.1',
        assetName: 'mica-for-zotero.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'nutstore/zotero-plugin-nutstore',
    aliases: [
      'nutstore/zotero-plugin-nutstore-sso',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.2',
        assetName: 'nutstore.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.1.2',
        assetName: 'nutstore.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.1.2',
        assetName: 'nutstore.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.1.2',
        assetName: 'nutstore.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/nutstore/zotero-plugin-nutstore/releases/download/v2.1.2/nutstore.xpi',
      },
    ],
    tags: [
      'attachment',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'nyaru177/ccf-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.8',
        assetName: 'ccf-for-zotero-0.2.8-zotero10.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.8',
        assetName: 'ccf-for-zotero-0.2.8-zotero10.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.8',
        assetName: 'ccf-for-zotero-0.2.8-zotero10.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.8',
        assetName: 'ccf-for-zotero-0.2.8-zotero10.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.6',
        assetName: 'ccf-for-zotero-0.2.6-zotero10.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.6',
        assetName: 'ccf-for-zotero-0.2.6-zotero10.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.6',
        assetName: 'ccf-for-zotero-0.2.6-zotero10.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.6',
        assetName: 'ccf-for-zotero-0.2.6-zotero10.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.5',
        assetName: 'ccf-for-zotero-0.2.5-zotero10.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'NysaMisty/Batch-Citations',
    nameZh: '编号批量引用',
    summaryZh: '将 Word 正文与表格中的手写编号批量转换为 Zotero 动态引用，需 Windows 桌面版 Word、Zotero Word 插件及同版 Word 加载项。',
    keywords: [
      'Batch Citations',
      '编号批量引用',
      'Word',
      '手写编号',
      '动态引用',
    ],
    releases: [],
    tags: [
      'writing',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'occasional16/researchopia',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'zotero-plugin',
        assetName: 'researchopia-zotero-plugin-v0.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'zotero-plugin',
        assetName: 'researchopia-zotero-latest.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'zotero-plugin/v0.1.0',
        assetName: 'researchopia-zotero-plugin-v0.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'zotero-plugin/v0.9.0',
        assetName: 'researchopia-zotero-latest.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'oekeur/zotero-linked-mindmaps',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-linked-mindmaps.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'zotero-linked-mindmaps.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.1',
        assetName: 'zotero-linked-mindmaps.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-linked-mindmaps.xpi',
      },
    ],
    tags: [
      'notes',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'oekeur/zotero-timeline',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.0',
        assetName: 'zotero-timeline.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.9.0',
        assetName: 'zotero-timeline.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.9.0',
        assetName: 'zotero-timeline.xpi',
      },
    ],
    tags: [
      'notes',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'OneOneLiu/zotero-annotation-summary',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: '1.4.4',
        assetName: 'annotation-summary.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: '1.4.4',
        assetName: 'annotation-summary.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: '1.4.4',
        assetName: 'annotation-summary.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.4.4',
        assetName: 'annotation-summary.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.4.4',
        assetName: 'annotation-summary.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.4.4',
        assetName: 'annotation-summary.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '1.4.4',
        assetName: 'annotation-summary.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: '1.4.3',
        assetName: 'annotation-summary.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'onlyls/DocBoxTrans',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。使用大模型或有道等翻译服务需自备密钥，服务商可能另行收费。',
    },
    summaryZh: 'PDF 划词翻译、历史管理与跨页选区拼接，支持会话上下文增强及多种翻译服务，部分服务需自行配置密钥。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.8',
        assetName: 'doc-box-trans-for-zotero.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'oomol-lab/zotero-pdf-craft',
    disclosure: {
      pricing: [
        'subscription',
        'usage-based',
      ],
      openSource: 'open',
      pricingNotes: '翻译和 OCR 需要 PDF Craft 官方云端 API。新账号有试用额度，用尽后可充值点数或订阅。',
    },
    summaryZh: '保留排版翻译 PDF，并将扫描件转换为 EPUB 或 Markdown。需 PDF Craft 云端 API Key，试用额度用完后按点数计费，可充值或订阅。',
    description: 'Translate PDFs and convert scans through the PDF Craft cloud API. Requires an API key. Trial credits are followed by paid usage.',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.0',
        assetName: 'zotero-pdf-craft-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.0',
        assetName: 'zotero-pdf-craft-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.0',
        assetName: 'zotero-pdf-craft-1.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'zotero-pdf-craft-1.0.0.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'origin652/zotero-assistant',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.4',
        assetName: 'zotero-assistant.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ottersem/zotero-reference-linker',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-reference-linker-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'zotero-reference-linker-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.7',
        assetName: 'zotero-reference-linker-0.9.7.xpi',
      },
    ],
    tags: [
      'reader',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ouyangfeng2022/ZotMD',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.2',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.2',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.2',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.2',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.2',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.1',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.1',
        assetName: 'zotmd.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.1',
        assetName: 'zotmd.xpi',
      },
    ],
    tags: [
      'attachment',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'pandaAIGC/zotero-doi-fix',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.9',
        assetName: 'zotero-doi-fix.xpi',
      },
    ],
    tags: [
      'metadata',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'panhaoyu/zotero-categorial-tags',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.5',
        assetName: 'zotero-categorial-tags.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.5',
        assetName: 'zotero-categorial-tags.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.5',
        assetName: 'zotero-categorial-tags.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.5',
        assetName: 'zotero-categorial-tags.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.5',
        assetName: 'zotero-categorial-tags.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.3',
        assetName: 'zotero-categorial-tags.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'panhh0804/folio-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.17',
        assetName: 'Folio-1.0.17.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.17',
        assetName: 'Folio-1.0.17.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.13',
        assetName: 'Folio-1.0.13.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'paperlize/paperlize-zotero',
    summaryZh: '在 Zotero 阅读器内对论文提问，点击回答里的页码可回查 PDF 原文。提问会将问题、相关文献片段和必要上下文发往云端。',
    disclosure: {
      pricing: [
        'freemium',
        'usage-based',
      ],
      openSource: 'closed',
      pricingNotes: '需微信扫码登录，无需自备 API Key。提供每日免费点数，高阶模型或额外额度可购买点数包，具体以官网定价为准。',
    },
    keywords: [
      'Paperlize',
      '文献问答',
      '页码回跳',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'papersgpt/papersgpt-for-zotero',
    disclosure: {
      pricing: [
        'subscription',
        'one-time',
        'usage-based',
      ],
      openSource: 'open',
      pricingNotes: '提供限量免费试用，也可按月订阅或一次性买断。内置 AI 点数可另购，自备模型的费用由服务商另计。',
    },
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'papersgpt-v5.1.0',
        assetName: 'papersgpt-v5.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'papersgpt-v5.1.0',
        assetName: 'papersgpt-v5.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'papersgpt-v5.1.0',
        assetName: 'papersgpt-v5.1.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'papersgpt-v5.1.0',
        assetName: 'papersgpt-v5.1.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'papersgpt-v5.1.0',
        assetName: 'papersgpt-v5.1.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'papersgpt-v5.1.0',
        assetName: 'papersgpt-v5.1.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'papersgpt-v4.0.0',
        assetName: 'papersgpt-v4.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'papersgpt-v4.0.0',
        assetName: 'papersgpt-v4.0.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'papersgpt-v4.0.0',
        assetName: 'papersgpt-v4.0.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'papersgpt-v4.0.0',
        assetName: 'papersgpt-v4.0.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'papersgpt-v4.0.0',
        assetName: 'papersgpt-v4.0.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'papersgpt-v4.0.0',
        assetName: 'papersgpt-v4.0.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'papersgpt-v1.7.0',
        assetName: 'papersgpt-v1.7.0.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'pasiooooo/zotero-echoRead',
    summaryZh: '朗读 PDF、翻译选区并分析句子结构，可同步高亮。启用外部服务时可能发送原文和相关上下文。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '本地词典无需账号或 API Key。选用外部朗读、翻译或分析服务时，费用取决于服务商。',
    },
    keywords: [
      'EchoRead',
      'PDF 朗读',
      '划词翻译',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.0.2',
        assetName: 'Zotero-EchoRead-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.2',
        assetName: 'Zotero-EchoRead-2.0.2.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'pasiooooo/zotero-quickSwitcher',
    summaryZh: '通过键盘面板检索文献、切换阅读标签、跳转目录与大纲或运行命令，需 Zotero 10.0.7 或更新的 10.x。',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.1',
        assetName: 'zotero-quickswitcher-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-quickswitcher-1.0.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.0',
        assetName: 'zotero-quickswitcher-0.3.0.xpi',
      },
    ],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'pasiooooo/zotero-suppl',
    summaryZh: '连续阅读正文和补充 PDF，分类管理附件，并按引用键导出材料。作者建议与 ZotAssets 切换时先停用 ZotAssets。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费，采用 AGPL-3.0-or-later 许可。',
    },
    keywords: [
      'Zotero Suppl',
      '补充材料',
      '连续阅读',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.6',
        assetName: 'zotero-suppl-0.3.6.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.6',
        assetName: 'zotero-suppl-0.3.6.xpi',
      },
    ],
    tags: [
      'attachment',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'paulMrG2/zotero-highlight-descriptions',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.2',
        assetName: 'highlight-descriptions-1.3.2.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'PeberWang/zotero-sysdict-lookup',
    nameZh: '系统词典查词',
    summaryZh: '仅限 macOS，划词显示音标和简明英英释义，数据来自系统自带词典，支持离线查询。',
    keywords: [
      '划词',
      '词典',
      '音标',
      '英英',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'peekabooXT/Zotero_Paper_Classification_XT',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.23',
        assetName: 'xt-zotero-auto-classifier-1.3.23.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.23',
        assetName: 'xt-zotero-auto-classifier-1.3.23.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.23',
        assetName: 'xt-zotero-auto-classifier-1.3.23.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.22',
        assetName: 'xt-zotero-auto-classifier-1.3.22.xpi',
      },
    ],
    tags: [
      'ai',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'peterdresslar/zotero-gemini-notebook',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.1',
        assetName: 'zotero-gemini-notebook.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.1',
        assetName: 'zotero-gemini-notebook.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.1',
        assetName: 'zotero-gemini-notebook.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.1',
        assetName: 'zotero-gemini-notebook.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.0',
        assetName: 'zotero-gemini-notebook.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Philippyang21/zotero-pdf-helper',
    summaryZh: '为扫描 PDF 添加文字层，整理高亮文字并补充书目信息。',
    keywords: [
      'OCR',
      '扫描件',
      '文字层',
    ],
    releases: [],
    tags: [
      'attachment',
      'reader',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'phoenix8701-ctrl/readin-yidu',
    nameZh: 'ReadIN 译读',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
        'usage-based',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。ReadIN 阅读器提供长期免费版，翻译和 AI 超出额度可开通会员或充值。大陆版按作者公告自 12 月 26 日开始收费，国际版仍在内测。',
    },
    summaryZh: '从 Zotero 打开 ReadIN，可整页中英对照翻译、查看带页码的 AI 速读、选中提问，并将高亮和笔记回写 Zotero。需本机 Chrome 或 Edge，无需自备 API 密钥。插件免费。ReadIN 有免费版，用得多可以升级。',
    keywords: [
      'ReadIN',
      '译读',
      '翻译',
      '中英对照',
      '全文翻译',
      '双语对照',
      'AI 阅读',
      '论文速读',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.24.0',
        assetName: 'readin-yidu-0.24.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.24.0',
        assetName: 'readin-yidu-0.24.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.24.0',
        assetName: 'readin-yidu-0.24.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.24.0',
        assetName: 'readin-yidu-0.24.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.24.0',
        assetName: 'readin-yidu-0.24.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.13.0',
        assetName: 'readin-yidu-0.13.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.13.0',
        assetName: 'readin-yidu-0.13.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.0',
        assetName: 'readin-yidu-0.1.0.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'poesein/ZotQuery',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v3.1.38',
        assetName: 'ZotQuery-3.1.38.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.1.26',
        assetName: 'ZotQuery-3.1.26.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'poesein/ZotRadar',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v5.5.7',
        assetName: 'ZotRadar-5.5.7-zotero10.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v5.4.1',
        assetName: 'ZotRadar-5.4.1-zotero10.xpi',
      },
    ],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'pomolnc/zotero-graph-links',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.0',
        assetName: 'zotero-graph-0.6.0.xpi',
      },
    ],
    tags: [
      'interface',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ppavlidis/condense-info-view',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'condense-info-view.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'psiQAQ/zotero-agent',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.2.3',
        assetName: 'zotero-agent-2.2.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.3',
        assetName: 'zotero-agent-2.2.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.2.3',
        assetName: 'zotero-agent-2.2.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.2.3',
        assetName: 'zotero-agent-2.2.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.2.3',
        assetName: 'zotero-agent-2.2.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.2',
        assetName: 'zotero-agent-2.2.2.xpi',
      },
    ],
    tags: [
      'ai',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'PubPeerFoundation/pubpeer_zotero_plugin',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0159.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0159.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0159.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0159.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v1.0.4',
        assetName: 'zotero-pubpeer-1.0.4.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0147.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0147.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0147.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'builds',
        assetName: 'zotero-pubpeer-1.0.10.0147.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.9',
        assetName: 'zotero-pubpeer-1.0.9.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'purplelink-llc/purplelink-zotero',
    disclosure: {
      pricing: [
        'usage-based',
      ],
      openSource: 'open',
      pricingNotes: '每篇稿件需购买一次引文检查额度，无免费额度。检查时需将稿件 PDF 上传至 Purplelink。',
    },
    summaryZh: '上传稿件 PDF 至 Purplelink 检查可能遗漏的引文，报告保存为子笔记。每篇需购买一次检查额度，无免费额度。',
    description: 'Uploads the manuscript PDF to Purplelink and saves citation suggestions in a child note. Each scan requires a paid credit, with no free quota.',
    releases: [],
    tags: [
      'writing',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Qihoo360/zotero-yunpan-sync',
    nameZh: '360AI 云盘',
    summaryZh: '通过浏览器授权 360AI 云盘账号并配置 WebDAV，由 Zotero 将 PDF 等附件同步至云盘。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '免费账号可用 WebDAV，注册有 1 GB 空间，上传和下载流量不限。单文件上限目前约 50–300 MB，随服务策略调整。付费会员主要增加可用空间。',
    },
    keywords: [
      '360AI 云盘',
      '360 云盘',
      'WebDAV',
      '附件同步',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.5',
        assetName: '360aicloud.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.5',
        assetName: '360aicloud.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.5',
        assetName: '360aicloud.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.5',
        assetName: '360aicloud.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.5',
        assetName: '360aicloud.xpi',
      },
    ],
    tags: [
      'attachment',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'qingpy/zotero-pdf2md',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.2',
        assetName: 'zotero-pdf2md.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.2',
        assetName: 'zotero-pdf2md.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.2',
        assetName: 'zotero-pdf2md.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.2',
        assetName: 'zotero-pdf2md.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-pdf2md.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'QinSihan/zotero-paper-partner',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.2',
        assetName: 'paper-partner.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.2',
        assetName: 'paper-partner.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.2',
        assetName: 'paper-partner.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.2',
        assetName: 'paper-partner.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.1',
        assetName: 'paper-partner.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Qiujv/zotero-hashtags-column',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.1',
        assetName: 'zotero-hashtags-column.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'qiwei-ma/zotero-pdf-setHorizontal',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.3',
        assetName: 'set-horizontal-scroll.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.3',
        assetName: 'set-horizontal-scroll.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.3',
        assetName: 'set-horizontal-scroll.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.3',
        assetName: 'set-horizontal-scroll.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.2',
        assetName: 'set-horizontal-scroll.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'qnscholar/zotero-if',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.1',
        assetName: 'zoteroif-v1.6.1.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v1.5.0',
        assetName: 'ZoteroIF-v1.5.0.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'qrkks/zotero-annotation-markdown',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.16.5',
        assetName: 'zotero-annotation-markdown.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.16.5',
        assetName: 'zotero-annotation-markdown.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.16.5',
        assetName: 'zotero-annotation-markdown.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.16.4',
        assetName: 'zotero-annotation-markdown.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.16.4',
        assetName: 'zotero-annotation-markdown.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.12.1',
        assetName: 'zotero-annotation-markdown.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.12.1',
        assetName: 'zotero-annotation-markdown.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.11.0',
        assetName: 'zotero-annotation-markdown.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'QTH1225/Zotero-Cite-Autolink',
    summaryZh: '为正文引文与参考文献添加双向跳转，支持顺序编码制和著者—出版年制。作者已实测 Windows 版 Word。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，无试用限制或第三方 API 费用。',
    },
    keywords: [
      'Cite AutoLink',
      '参考文献跳转',
      'Word 引文链接',
    ],
    releases: [],
    tags: [
      'writing',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'quertt/zotero-keyword-highlighter',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v1.3.1',
        assetName: 'keyword-highlighter-v1.3.1.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'quillamio/bilingual-reader',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.7.0',
        assetName: 'bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.7.0',
        assetName: 'bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.1',
        assetName: 'bilingual-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.1',
        assetName: 'bilingual-reader.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Rafael-Silva-Oliveira/numify',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.2',
        assetName: 'numify.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Rafael-Silva-Oliveira/NZBridge',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.1',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.1',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.1',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.0',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.0',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.0',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.0',
        assetName: 'nz-bridge.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.1',
        assetName: 'nz-bridge.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Rafael-Silva-Oliveira/paperzorro',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.1',
        assetName: 'paperzorro.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Recatcher27/zotero-dsh-translate',
    nameZh: '译页',
    summaryZh: '在 Windows 10/11 x64 上通过 DeepSeek Harness 翻译 PDF，并由本地排版服务生成译文附件。需安装 DSH 桌面版、配套插件和排版服务。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件和本地排版服务免费。待译文字会通过 DSH 发给用户选定的模型提供方，费用由该服务商决定。',
    },
    keywords: [
      '译页',
      'DSH',
      'PDF 翻译',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.2',
        assetName: 'Zotero-DSH-Translate-1.3.2.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'RedkieZhang717/vocabu_text',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.6.4',
        assetName: 'zotero-vocab-book.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.6.4',
        assetName: 'zotero-vocab-book.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.6.4',
        assetName: 'zotero-vocab-book.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.6.4',
        assetName: 'zotero-vocab-book.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'redleafnew/delitemwithatt',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.2',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.2',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.2',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.2',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.2',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.1.06',
        assetName: 'delitemwithatt.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.1',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.1',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.1',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.1',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.1',
        assetName: 'del-item-with-attachment.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.0',
        assetName: 'del-item-with-attachment.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'redleafnew/zotero-updateifsE',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.23.0',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.22.4',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.22.4',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.22.4',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.22.0',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.13.0',
        assetName: 'greenfrog.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.22.3',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.22.3',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.22.3',
        assetName: 'green-frog.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.22.2',
        assetName: 'green-frog.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'replynow20/gemini-zotero',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: '0.4.6',
        assetName: 'gemini-zotero-v0.4.6.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'retorquere/zotero-better-bibtex',
    summaryZh: '管理和导出 BibTeX 参考文献数据，配合 LaTeX、Markdown 写作。',
    keywords: [
      'BBT',
      'LaTeX',
      'BibTeX',
      'BibLaTeX',
      'Markdown',
      '参考文献',
      '导出',
      '写作',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v9.0.27',
        assetName: 'zotero-better-bibtex-9.0.27.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v9.0.84',
        assetName: 'zotero-better-bibtex-9.0.84.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v9.0.84',
        assetName: 'zotero-better-bibtex-9.0.84.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v9.0.84',
        assetName: 'zotero-better-bibtex-9.0.84.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v9.0.84',
        assetName: 'zotero-better-bibtex-9.0.84.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v7.0.76',
        assetName: 'zotero-better-bibtex-7.0.76.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v6.7.269',
        assetName: 'zotero6-better-bibtex-6.7.269.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v9.0.77',
        assetName: 'zotero-better-bibtex-9.0.77.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v9.0.77',
        assetName: 'zotero-better-bibtex-9.0.77.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v9.0.77',
        assetName: 'zotero-better-bibtex-9.0.77.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v9.0.77',
        assetName: 'zotero-better-bibtex-9.0.77.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v9.0.71',
        assetName: 'zotero-better-bibtex-9.0.71.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v9.0.71',
        assetName: 'zotero-better-bibtex-9.0.71.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v9.0.71',
        assetName: 'zotero-better-bibtex-9.0.71.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v9.0.68',
        assetName: 'zotero-better-bibtex-9.0.68.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    recommended: true,
    discoverReleases: true,
  },
  {
    repo: 'retorquere/zotero-folder-import',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'builds',
        assetName: 'zotero-folder-import-1.0.2.0076.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'builds',
        assetName: 'zotero-folder-import-1.0.2.0076.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'builds',
        assetName: 'zotero-folder-import-1.0.2.0076.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.0.10',
        assetName: 'zotero-folder-import-0.0.10.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.0.9',
        assetName: 'zotero-folder-import-0.0.9.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.2',
        assetName: 'zotero-folder-import-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'builds',
        assetName: 'zotero-folder-import-0.0.9.45.62.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'retorquere/zotero-open-pdf',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.16',
        assetName: 'zotero-open-pdf-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.16',
        assetName: 'zotero-open-pdf-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.16',
        assetName: 'zotero-open-pdf-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.16',
        assetName: 'zotero-open-pdf-1.0.16.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.11',
        assetName: 'zotero-open-pdf-1.0.11.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.0.11',
        assetName: 'zotero-open-pdf-0.0.11.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.15',
        assetName: 'zotero-open-pdf-1.0.15.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.15',
        assetName: 'zotero-open-pdf-1.0.15.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.15',
        assetName: 'zotero-open-pdf-1.0.15.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.14',
        assetName: 'zotero-open-pdf-1.0.14.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'builds',
        assetName: 'zotero-open-pdf-1.0.11.105.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'retorquere/zotero-pmcid-fetcher',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.4',
        assetName: 'zotero-pmcid-fetcher-1.0.4.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.4',
        assetName: 'zotero-pmcid-fetcher-1.0.4.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.4',
        assetName: 'zotero-pmcid-fetcher-1.0.4.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.0.32',
        assetName: 'zotero-pmcid-fetcher-0.0.32.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.3',
        assetName: 'zotero-pmcid-fetcher-1.0.3.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'RickWashon/AstroZotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.5',
        assetName: 'AstroZotero-0.3.5.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.5',
        assetName: 'AstroZotero-0.3.5.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.5',
        assetName: 'AstroZotero-0.3.5.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.5',
        assetName: 'AstroZotero-0.3.5.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.4',
        assetName: 'AstroZotero-0.3.4.xpi',
      },
    ],
    tags: [
      'metadata',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'rikochyou/zotero-smart-clipboard-import',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.38',
        assetName: 'smart-clipboard-import.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Rimagination/journal-scout-zotero',
    summaryZh: '显示期刊指标与 CCF 会议等级，支持数值筛选和批量补全，可将确认结果写入条目 Extra 与插件标签。',
    keywords: [
      'Journal Scout',
      '期刊指标',
      '影响因子',
      '期刊分区',
      'CCF',
      '数值筛选',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.6',
        assetName: 'journal-scout-zotero-0.1.6.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.6',
        assetName: 'journal-scout-zotero-0.1.6.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.6',
        assetName: 'journal-scout-zotero-0.1.6.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.6',
        assetName: 'journal-scout-zotero-0.1.6.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.6',
        assetName: 'journal-scout-zotero-0.1.6.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.3.1',
        assetName: 'journal-scout-zotero-0.1.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.3.1',
        assetName: 'journal-scout-zotero-0.1.3.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.3.1',
        assetName: 'journal-scout-zotero-0.1.3.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.3.1',
        assetName: 'journal-scout-zotero-0.1.3.1.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'RoadToDream/ZotMeta',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1',
        assetName: 'zotmeta-2.1.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v1.1',
        assetName: 'zotmeta-1.1.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'roey-angel/zotero-semantic-tagger',
    summaryZh: '使用 Claude 从文库已有标签中自动选择标签，支持批量处理。',
    keywords: [
      '自动标签',
      'Claude',
    ],
    releases: [],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Royshare/zotero-spotlight',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.3',
        assetName: 'zotero-spotlight.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.3',
        assetName: 'zotero-spotlight.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.3',
        assetName: 'zotero-spotlight.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.3',
        assetName: 'zotero-spotlight.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.1',
        assetName: 'zotero-spotlight.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Rphone/zotero-tab-enhance',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.7',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.7',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.7',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.7',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.5',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.5',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.5',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.5',
        assetName: 'tab-enhance.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.4',
        assetName: 'tab-enhance.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Rsuiyi/Zotero_PaperLoom',
    nameZh: '文脉',
    summaryZh: '支持阅读偏好记忆、跨论文知识图谱和原文引用定位的 AI 阅读助手。',
    keywords: [
      'PaperLoom',
      '文脉',
      '阅读偏好',
      '记忆',
      '知识图谱',
      '多模态',
      '引用定位',
      'AI 对话',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'RTLiang/zotero-codex',
    summaryZh: '在 Zotero PDF 侧栏调用本机 Codex CLI 对文献提问或比较分析，并在 Codex 应用中继续对话。需安装并登录 Codex CLI。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。Codex 的订阅或 API 费用按所用账号和服务规则结算。',
    },
    keywords: [
      'Codex for Zotero',
      'Codex CLI',
      '文献问答',
    ],
    releases: [],
    tags: [
      'reader',
      'ai',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Running-Turtle1/zotero-pdf-text-style',
    summaryZh: '记忆 PDF 阅读器文字批注工具的颜色和字号，可跨文献、跨会话保留，也可设定固定默认样式。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，无第三方付费依赖。',
    },
    keywords: [
      'PDF Text Style',
      '文字批注',
      '字号',
      '颜色',
    ],
    releases: [],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'RzZ123/Better-Reading-for-Zotero',
    nameZh: '研笺 · Paperleaf',
    summaryZh: '对照多篇论文提问并点击页码回查 PDF，可在本机保存对话和双语笔记。使用云端模型会发送问题和选取的原文，上传完整 PDF 需另行确认。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部插件功能免费，可用本机 Ollama。自选第三方模型或翻译服务可能另行收费。',
    },
    keywords: [
      'Paperleaf',
      '研笺',
      '多篇问答',
      '划词翻译',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'samreading/zotero-mindmap',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '1.0.6',
        assetName: 'zotero-mindmap-plugin.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.0.6',
        assetName: 'zotero-mindmap-plugin.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.0.6',
        assetName: 'zotero-mindmap-plugin.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.0.6',
        assetName: 'zotero-mindmap-plugin.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '1.0.6',
        assetName: 'zotero-mindmap-plugin.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.0.5',
        assetName: 'zotero-mindmap-plugin.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Saytanz0815/annotation-color-memory',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.8',
        assetName: 'annotation-color-memory-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.8',
        assetName: 'annotation-color-memory-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.8',
        assetName: 'annotation-color-memory-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.8',
        assetName: 'annotation-color-memory-1.0.8.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.4',
        assetName: 'annotation-color-memory-1.0.4.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'sbilmis/zotero-project-manager',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.5.1',
        assetName: 'zpm-zotero-1.5.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.5.1',
        assetName: 'zpm-zotero-1.5.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.4.1',
        assetName: 'zpm-zotero-1.4.1.xpi',
      },
    ],
    tags: [
      'attachment',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ScienceLiveHub/science-live-platform',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.6',
        assetName: 'science-live.xpi',
      },
    ],
    tags: [
      'metadata',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'scigreat/zotbox',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'latest',
        assetName: 'onescholar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'latest',
        assetName: 'onescholar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'latest',
        assetName: 'onescholar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'latest',
        assetName: 'onescholar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'latest',
        assetName: 'onescholar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'latest',
        assetName: 'zotero-box.xpi',
      },
    ],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'SciImage/zotero-attachment-scanner',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.6.1',
        assetName: 'attachmentscanner-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.6.1',
        assetName: 'attachmentscanner-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.6.1',
        assetName: 'attachmentscanner-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.1',
        assetName: 'attachmentscanner-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.1',
        assetName: 'attachmentscanner-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.1',
        assetName: 'attachmentscanner-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.1',
        assetName: 'attachmentscanner-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.1',
        assetName: 'attachmentscanner-0.5.1.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'scitedotai/scite-zotero-plugin',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.5',
        assetName: 'scite-zotero-plugin-2.0.5.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'seojihyuk26/reference-search-zotero',
    summaryZh: '双击 PDF 参考文献通过 DOI、arXiv、Crossref 或搜索引擎打开原文，右键导入文献库，支持 DOI 查重及当前分类归档。',
    keywords: [
      '参考文献',
      'DOI',
      'arXiv',
      'Crossref',
    ],
    releases: [],
    tags: [
      'reader',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'serbernardo/zotero-assistente-ia',
    summaryZh: '使用用户配置的 AI 阅读、评价和比较论文，生成思维导图。',
    keywords: [
      'AI Assistant',
      '论文问答',
      '思维导图',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'ShamanStone/Zotero_snapshot_reviver',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'snapshot-reviver-1.0.1.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ShAn3003/ellipse-study-releases',
    summaryZh: '阅读工作区预览版，含垂直标签、阅读主题、翻译与可选 AI 问答。当前免费、闭源。可选同步会以可读记录同步普通 API 密钥和保存的会话。',
    description: 'Free closed-source reading workspace preview. Optional sync includes regular API keys and saved conversations in readable Zotero sync records.',
    releases: [],
    tags: [
      'interface',
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'shanbay/shanbay-translate',
    nameZh: '扇贝翻译',
    summaryZh: '在 Windows 和 macOS 的 PDF 阅读器中查词、划词翻译和分析长难句。全文翻译会上传整份 PDF，译文可另存为 PDF 附件。',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
      ],
      openSource: 'closed',
      pricingNotes: '需登录扇贝账号。免费版和会员均有每日积分，全文翻译每份 PDF 分别最多 10 页与 200 页。月卡和年卡到期不自动续费。',
    },
    keywords: [
      '扇贝翻译',
      'PDF 翻译',
      '划词翻译',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://media-zip1.baydn.com/admin-uploads/ytfhww/ff584ba5_bay-translate-zotero-0.1.14.zip',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    publishInShadow: true,
  },
  {
    repo: 'SHANGKAIJIE/zotero-dual-title',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.9',
        assetName: 'dual-title.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.9',
        assetName: 'dual-title.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.9',
        assetName: 'dual-title.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.9',
        assetName: 'dual-title.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.9',
        assetName: 'dual-title.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.8',
        assetName: 'dual-title.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'SHANGKAIJIE/zotero-hover-translate-eudic',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.8',
        assetName: 'hover-translate-eudic.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.8',
        assetName: 'hover-translate-eudic.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.8',
        assetName: 'hover-translate-eudic.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.8',
        assetName: 'hover-translate-eudic.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.7',
        assetName: 'hover-translate-eudic.xpi',
      },
    ],
    tags: [
      'reader',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'shengf314/FacetTags',
    summaryZh: '从文献题名、摘要和已有标签生成离线标签建议，支持交集筛选、同义词合并及标签显示排序。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件及内置功能免费。离线建议、筛选和标签合并无需 API，可选模型服务由服务商另行计费。',
    },
    keywords: [
      'FacetTags',
      '离线标签',
      '交集筛选',
      '标签合并',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.2.0',
        assetName: 'FacetTags-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.0',
        assetName: 'FacetTags-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.0',
        assetName: 'FacetTags-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.2.0',
        assetName: 'FacetTags-1.2.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.2.0',
        assetName: 'FacetTags-1.2.0.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'sheny-bio/marginalia',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v3.3.6',
        assetName: 'marginalia-ai-chat.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.3.6',
        assetName: 'marginalia-ai-chat.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.3.6',
        assetName: 'marginalia-ai-chat.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.3.6',
        assetName: 'marginalia-ai-chat.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.3.4',
        assetName: 'marginalia-ai-chat.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'shinmohuang/ZoteConf',
    summaryZh: '添加 arXiv 预印本时自动查找正式发表的会议或期刊版本，并原地更新条目。',
    keywords: [
      'arXiv',
      '预印本',
      '正式发表',
      '会议论文',
      'DBLP',
      'CCF',
    ],
    releases: [],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Shir0Ai/zotero-if-grid',
    nameZh: 'IF Grid 影响因子宫格视图',
    summaryZh: '以宫格或瀑布流浏览文献，显示并排序期刊影响因子；查询数据需配置自己的 EasyScholar Key。',
    keywords: [
      '影响因子',
      '宫格视图',
      '瀑布流',
      'EasyScholar',
    ],
    releases: [],
    tags: [
      'interface',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'skymagician/zotero-altmetric',
    summaryZh: '在文献列表显示并排序 Altmetric 关注分数，在条目面板查看新闻、政策文件等来源和报告。在线查询会向 Altmetric 提交文献标识符。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费，在线查询依赖 Altmetric 徽章服务，无需自备付费 API 密钥。',
    },
    keywords: [
      'Altmetric',
      '关注分数',
      '研究影响力',
    ],
    releases: [],
    tags: [
      'visualization',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'skymagician/zotero-citation-counts',
    nameZh: '被引次数 Plus',
    summaryZh: '从知网、Crossref 和 OpenAlex 等来源查询被引次数，支持批量查询、断点续查和表格导入，可在文献列表排序并记录计数来源。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费，部分知网数据可能需要已有的机构访问权限。',
    },
    keywords: [
      'Citation Counts Plus',
      '被引次数',
      '知网',
      'Crossref',
      'OpenAlex',
    ],
    releases: [],
    tags: [
      'metadata',
      'visualization',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'skymagician/zotero-quick-look',
    summaryZh: '在 macOS 上按空格预览本地 PDF、网页快照和笔记，支持方向键切换条目。需 macOS 14 或更新版本，安装包含 Apple Silicon 与 Intel 通用的原生预览程序。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，本地预览无需账号或付费服务。',
    },
    keywords: [
      'Quick Look',
      '快速预览',
      '空格预览',
      'macOS',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.8.0',
        assetName: 'zotero-quick-look.xpi',
      },
    ],
    tags: [
      'attachment',
      'reader',
    ],
    discoverReleases: false,
    useReviewedReleases: true,
  },
  {
    repo: 'skymagician/zotero-shortdoi',
    nameZh: 'DOI 管理 Plus',
    summaryZh: '批量查找、验证和转换 DOI，支持知网和 Crossref 查询以及离线匹配知网 RefWorks 导出记录，可逐条确认后写入。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。知网在线检索可能需要登录或机构权限，离线匹配无需联网。',
    },
    keywords: [
      'DOI Manager Plus',
      'DOI 补全',
      '短 DOI',
      'RefWorks',
    ],
    releases: [],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'skymagician/zotero-wordcloud',
    nameZh: '文献词云',
    summaryZh: '在本机统计所选条目或分类的标题、摘要、标签和作者，生成可回查条目的中英文词云，可导出图像和统计表。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，分词、统计与导出均在本机完成。',
    },
    keywords: [
      'Word Cloud',
      '词云',
      '词频统计',
    ],
    releases: [],
    tags: [
      'visualization',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'soheilsa-dev/byline-finder',
    summaryZh: '从网页快照、在线页面和 Wayback Machine 补全作者与发布日期，为 PDF 创建文献父条目，并显示来源及支持撤销。',
    keywords: [
      '网页作者',
      '发布日期',
      '元数据',
      'Wayback Machine',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.0.2',
        assetName: 'byline-finder-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.2',
        assetName: 'byline-finder-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.2',
        assetName: 'byline-finder-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.2',
        assetName: 'byline-finder-2.0.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.2',
        assetName: 'byline-finder-0.1.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.2',
        assetName: 'byline-finder-0.1.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.2',
        assetName: 'byline-finder-0.1.2.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'soheilsa-dev/research-atlas',
    summaryZh: '查询 OpenAlex、Crossref、PubMed 等数据库的关联论文，以关系图和排序列表展示结果。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费，无需账号或 API Key。OpenAlex 查询受网络每日免费额度限制。',
    },
    keywords: [
      'Research Atlas',
      '关联论文',
      '文献关系图',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.4.1',
        assetName: 'research-atlas-1.4.1.xpi',
      },
    ],
    tags: [
      'metadata',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'SolveSaint/RSSrch-for-Zotero',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.2.3',
        assetName: 'rssrch-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.2.3',
        assetName: 'rssrch-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.2.4',
        assetName: 'rssrch-v1.2.4.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.3',
        assetName: 'rssrch-v1.2.3.xpi',
      },
      {
        targetZoteroVersion: '13',
        tagName: 'v1.2.2',
        assetName: 'rssrch-v1.2.2.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.2.2',
        assetName: 'rssrch-v1.2.2.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.2.2',
        assetName: 'rssrch-v1.2.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.2',
        assetName: 'rssrch-v1.2.2.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.2',
        assetName: 'rssrch-v1.1.2.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'sonia1maslova/3D-brain',
    nameZh: '三维脑图谱助手',
    summaryZh: '在 Zotero 阅读器中选中脑区名称或坐标，在侧栏三维图谱中定位，并保存带原文页码链接的笔记。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有插件功能免费，无需订阅或购买第三方服务。',
    },
    keywords: [
      '3D_brain',
      '脑图谱',
      'MNI',
      'fMRI',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'custom',
        customLink: 'https://raw.githubusercontent.com/sonia1maslova/3D-brain/main/docs/downloads/3d-brain-zotero.xpi',
      },
    ],
    tags: [
      'reader',
      'visualization',
    ],
    publishInShadow: true,
  },
  {
    repo: 'soyami/zotero-pick2anki',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'release',
        assetName: 'zotero-pick2anki.xpi',
      },
    ],
    tags: [
      'reader',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'SRT117/LitMTrans-Zotero',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v2.2.0',
        assetName: 'litmtrans-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v2.2.0',
        assetName: 'litmtrans-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v2.2.0',
        assetName: 'litmtrans-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.0',
        assetName: 'litmtrans-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.2.0',
        assetName: 'litmtrans-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.2.0',
        assetName: 'litmtrans-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.2.0',
        assetName: 'litmtrans-2.2.0.xpi',
      },
      {
        targetZoteroVersion: '13',
        tagName: 'v2.1.8',
        assetName: 'litmtrans-2.1.8.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v2.1.8',
        assetName: 'litmtrans-2.1.8.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v2.1.8',
        assetName: 'litmtrans-2.1.8.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.1.8',
        assetName: 'litmtrans-2.1.8.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.1.8',
        assetName: 'litmtrans-2.1.8.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.1.8',
        assetName: 'litmtrans-2.1.8.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.1.8',
        assetName: 'litmtrans-2.1.8.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v2.1.1',
        assetName: 'litmtrans-2.1.1.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'sstraume97/zotero-highlight-popup-ui-plugin',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.9.0',
        assetName: 'streamline-highlight-popup-v0.9.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.0',
        assetName: 'streamline-highlight-popup-v0.9.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.9.0',
        assetName: 'streamline-highlight-popup-v0.9.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.9.0',
        assetName: 'streamline-highlight-popup-v0.9.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.9.0',
        assetName: 'streamline-highlight-popup-v0.9.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.0',
        assetName: 'streamline-highlight-popup-v0.8.0.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'StarKujo/zotero-wordbook',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.9',
        assetName: 'zotero-wordbook-0.1.9.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'StarryMilkyway/zotero-duidu',
    nameZh: '对读',
    summaryZh: '在阅读模式逐段对照原文和译文，将图表固定在右侧，支持自定义词库、手动修改译文和重接跨栏断段。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。默认的谷歌和微软翻译无需密钥；可选的智谱 GLM 或 OpenAI 兼容服务需自备密钥，费用由服务商决定。',
    },
    keywords: [
      'Duidu',
      '双语对读',
      '段落翻译',
      '词库',
    ],
    releases: [],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'steven-jianhao-li/zotero-AI-Butler',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v5.2.2',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v5.2.2',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v5.2.2',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v5.2.2',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v5.2.2',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v5.2.2',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v5.1.2-beta.6',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v5.1.2-beta.6',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v5.1.2-beta.6',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v5.1.2-beta.6',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v5.1.2-beta.6',
        assetName: 'zotero-ai-butler.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.1.0-beta.2',
        assetName: 'zotero-ai-butler.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'StevenGLee/zotero-author-browser',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.3',
        assetName: 'zotero-author-browser.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'stevepowell99/causalmap-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.7',
        assetName: 'causalmap-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.7',
        assetName: 'causalmap-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.7',
        assetName: 'causalmap-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.7',
        assetName: 'causalmap-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.5',
        assetName: 'causalmap-zotero.xpi',
      },
    ],
    tags: [
      'integration',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'STRUGGLE1999/zotero-ai-notes',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.0',
        assetName: 'zotero-ai-notes-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.0',
        assetName: 'zotero-ai-notes-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.1',
        assetName: 'zotero-ai-notes-0.4.1.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'study-233/zotero-pdf2zh-pro',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.9.11',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.9.11',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.9.11',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.9.11',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.0',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.9.9',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.9.9',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.9.9',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.8.1',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.8.1',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.8.1',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.8.0',
        assetName: 'zotero-pdf2zh-pro.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Sufjan0/Zoteroread1.3',
    summaryZh: '在阅读器侧栏提供划词翻译、图片解读、期刊影响因子和阅读进度。填充文献列表的影响因子列需安装 Ethereal Style。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。划词翻译和图片解读需自备 DeepSeek API Key，由服务商按用量计费。',
    },
    keywords: [
      'Zoteroread',
      '划词翻译',
      '图片解读',
      '阅读进度',
    ],
    releases: [],
    discoverReleases: true,
    tags: [
      'ai',
      'reader',
      'metadata',
    ],
    publishInShadow: true,
  },
  {
    repo: 'Sum-su/yaobian-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.6.1',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.1',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.1',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.1',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.1',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.2',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.2',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.2',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.2',
        assetName: 'yaobian.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.1',
        assetName: 'yaobian.xpi',
      },
    ],
    tags: [
      'interface',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Sum-su/zotero-js-bridge',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.15',
        assetName: 'zotero-js-bridge.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.15',
        assetName: 'zotero-js-bridge.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.15',
        assetName: 'zotero-js-bridge.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.15',
        assetName: 'zotero-js-bridge.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.15',
        assetName: 'zotero-js-bridge.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.14',
        assetName: 'zotero-js-bridge.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'SunflowerFusion/zotero-ai-paperpath',
    summaryZh: '在本机离线为中英文文献自动归类，仅支持 Windows x64。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费，分类模型在本机运行，无需 API Key 或付费服务。',
    },
    keywords: [
      'AI PaperPath',
      '文献归类',
      '离线分类',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.2',
        assetName: 'AI-PaperPath-1.0.2-Windows-x64.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.2',
        assetName: 'AI-PaperPath-1.0.2-Windows-x64.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.2',
        assetName: 'AI-PaperPath-1.0.2-Windows-x64.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.2',
        assetName: 'AI-PaperPath-1.0.2-Windows-x64.xpi',
      },
    ],
    tags: [
      'ai',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'superjackche/paper-autotranslate',
    summaryZh: '连接自托管的学术 PDF 翻译后端，支持后台排队翻译，并通过 WebDAV 将译文同步回 Zotero。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件和后端免费开源。需要自行部署后端，可使用默认的 Index-Translate 或自选模型；第三方 API 和自托管资源按所选服务计费。',
    },
    keywords: [
      'Paper AutoTranslate',
      '自托管翻译',
      'PDF 翻译队列',
      'WebDAV',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'Paper-AutoTranslate-0.3.3.xpi',
      },
    ],
    tags: [
      'attachment',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Suzuka24/paper-chat-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.9',
        assetName: 'paper-chat-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.9',
        assetName: 'paper-chat-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.7',
        assetName: 'paper-chat-for-zotero.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'swcxito/zotero-ai-bar',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.7.1-beta.4',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7.1-beta.4',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.7.1-beta.4',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.7.1-beta.4',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.7.1-beta.4',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.6.12',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.12',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.6.12',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.6.12',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.6.12',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.6.7',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.7',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.6.7',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.6.7',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.6.7',
        assetName: 'zotero-ai-bar.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.6.4',
        assetName: 'zotero-ai-bar.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'sxiaonuo/zotero-paper-nickname',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.4',
        assetName: 'zotero-paper-nickname.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.4',
        assetName: 'zotero-paper-nickname.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.4',
        assetName: 'zotero-paper-nickname.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.4',
        assetName: 'zotero-paper-nickname.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.4',
        assetName: 'zotero-paper-nickname.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'syt2/paper-chat-for-zotero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'V2.8.0',
        assetName: 'ai-paper-chat.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'V3.10.2',
        assetName: 'ai-paper-chat.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V3.10.2',
        assetName: 'ai-paper-chat.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V3.10.2',
        assetName: 'ai-paper-chat.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'V3.10.2',
        assetName: 'ai-paper-chat.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'V3.10.2',
        assetName: 'ai-paper-chat.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V3.7.0',
        assetName: 'ai-paper-chat.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    recommended: true,
    discoverReleases: true,
  },
  {
    repo: 'syt2/zotero-addons',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'V11.1.2',
        assetName: 'zotero-addons.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V11.1.2',
        assetName: 'zotero-addons.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V11.1.2',
        assetName: 'zotero-addons.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'V11.1.2',
        assetName: 'zotero-addons.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'V11.1.2',
        assetName: 'zotero-addons.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.6.0-6',
        assetName: 'zotero-addons.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'V10.0.1',
        assetName: 'zotero-addons.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'syt2/zotero-scipdf',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'V9.0.0',
        assetName: 'sci-pdf.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V9.0.0',
        assetName: 'sci-pdf.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V9.0.0',
        assetName: 'sci-pdf.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'V9.0.0',
        assetName: 'sci-pdf.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'V9.0.0',
        assetName: 'sci-pdf.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V8.1.1',
        assetName: 'sci-pdf.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'syt2/Zotero-TLDR',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: '1.0.7',
        assetName: 'zotero-tldr.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'T2ccc/zotero-everything-pdf',
    summaryZh: '按 PDF 首页的标题和作者匹配本机文件，预览后可补挂缺失附件或替换误挂附件。仅限 Windows，需安装并运行 Everything 的完整版。安装包支持 Zotero 10–11，作者确认在 10.0.11 上测试过。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件及所需的 Everything 均免费，查找和匹配在本机完成。',
    },
    keywords: [
      'Everything PDF',
      '补挂附件',
      '本地 PDF 匹配',
    ],
    releases: [],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'TangQi001/zotero-ai-assist',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v4.0.0-beta.1',
        assetName: 'fr-ai.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'taotaozsky2025-beep/zotero-var-highlighter',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.2',
        assetName: 'zotero-var-highlighter.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.2',
        assetName: 'zotero-var-highlighter.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.2',
        assetName: 'zotero-var-highlighter.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.2',
        assetName: 'zotero-var-highlighter.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'zotero-var-highlighter.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'tenglvjun/mktero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.16.0',
        assetName: 'mktero-0.16.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.16.0',
        assetName: 'mktero-0.16.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.16.0',
        assetName: 'mktero-0.16.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.16.0',
        assetName: 'mktero-0.16.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.16.0',
        assetName: 'mktero-0.16.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.13.1',
        assetName: 'mktero-0.13.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.13.1',
        assetName: 'mktero-0.13.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.13.1',
        assetName: 'mktero-0.13.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.13.1',
        assetName: 'mktero-0.13.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.0',
        assetName: 'mktero-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.5.0',
        assetName: 'mktero-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.5.0',
        assetName: 'mktero-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.5.0',
        assetName: 'mktero-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.2',
        assetName: 'mktero-0.4.2.xpi',
      },
    ],
    tags: [
      'reader',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'tgcsjk/zotero-md-translate',
    summaryZh: '将 PDF 翻译为 Markdown 附件，支持分屏对照和双向定位。可用内置 PDF.js 或云端 MinerU 解析，并通过本地 HTTP 接口与 CLI 联动。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。可用内置 PDF.js 和本机 Ollama，选用云端 MinerU 或翻译模型时，文档或待译内容会发给对应服务，费用由服务商决定。',
    },
    keywords: [
      'MD Translate',
      'Markdown 译文',
      'PDF 翻译',
      '分屏对照',
    ],
    releases: [],
    tags: [
      'reader',
      'attachment',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Theigrams/zotero-pdf-custom-rename',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: '1.1.0',
        assetName: 'zotero-pdf-rename.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'TheJieee/zotero-pdf-translate',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.0',
        assetName: 'zotero-pdf-translate-1.2.0.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'theRatramnus/RIOPACAddChapter',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.5',
        assetName: 'riopac-add-chapters.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'theRatramnus/Zotero-download-DigiVatLib-pdf',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v0.0.1',
        assetName: 'zotero-addon-template.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'thuoutmancoder/zotero-bilingual-pdf',
    nameZh: 'Zotero 双语全文翻译',
    summaryZh: '翻译科研 PDF，将译文或双语对照版另存为新附件，支持本地 CPU 版面分析、OCR 和公式识别。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'closed',
      pricingNotes: '插件和本地识别包免费。支持自配本地模型，选用付费翻译或校订服务时由服务商另行计费。',
    },
    keywords: [
      'Bilingual PDF',
      'PDF 翻译',
      '双语对照',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v4.0.6',
        assetName: 'zotero-bilingual-pdf-4.0.6.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.0.6',
        assetName: 'zotero-bilingual-pdf-4.0.6.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'tianlrz/zotero-reading-bilingual',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.3',
        assetName: 'zotero-reading-bilingual.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'tiberavonltd/estravon-plugin',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.5.0',
        assetName: 'estravon-0.5.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.1',
        assetName: 'estravon-0.5.1.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'TimeTrapzz/zotero-ccf-info',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.4',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.4',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.4',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.4',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.2',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.4.2',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.4.2',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.4.2',
        assetName: 'zotero-ccf-info.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.1',
        assetName: 'zotero-ccf-info.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'TomYU2023/Zone',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.10.10',
        assetName: 'zone-1.10.10.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.10.10',
        assetName: 'zone-1.10.10.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.2',
        assetName: 'zone-1.3.2-zotero10.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'UB-Mannheim/zotero-ocr',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '0.9.7.1',
        assetName: 'zotero-ocr-0.9.7.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '0.9.7.1',
        assetName: 'zotero-ocr-0.9.7.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '0.9.7.1',
        assetName: 'zotero-ocr-0.9.7.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '0.9.7.1',
        assetName: 'zotero-ocr-0.9.7.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '0.9.7.1',
        assetName: 'zotero-ocr-0.9.7.1.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.9.7.1',
        assetName: 'zotero-ocr-0.9.7.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '0.9.7',
        assetName: 'zotero-ocr-0.9.7.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '0.9.7',
        assetName: 'zotero-ocr-0.9.7.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '0.9.7',
        assetName: 'zotero-ocr-0.9.7.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '0.9.7',
        assetName: 'zotero-ocr-0.9.7.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '0.9.7',
        assetName: 'zotero-ocr-0.9.7.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '0.9.6',
        assetName: 'zotero-ocr-0.9.6.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Ueky2000/zotero-tab-manager',
    summaryZh: '管理已打开文献的标签页分组、颜色、折叠和备注，提供搜索与建议关闭功能。',
    releases: [],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'understandlxy/zotero-themes',
    summaryZh: '替换 Zotero 插件管理器、设置侧栏、工具栏和右键菜单中的常用插件图标，可预览和切换。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '主题全部功能免费，无需第三方付费服务。',
    },
    keywords: [
      'Zotero Themes',
      '主题',
      '插件图标',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.38',
        assetName: 'zotero-themes-1.1.38.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.38',
        assetName: 'zotero-themes-1.1.38.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'UtkuBilenDemir/zhessty',
    summaryZh: '把 PDF 或 EPUB 中的国际象棋图转为可操作棋盘，支持本地 Stockfish 分析、棋谱分支和 PGN 导出。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费，无需账号，无第三方费用。',
    },
    keywords: [
      'Zhessty',
      '国际象棋',
      'Stockfish',
      'PGN',
    ],
    releases: [],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Veiluna/babeldoc-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.1',
        assetName: 'babeldoc-for-zotero-1.1.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.1',
        assetName: 'babeldoc-for-zotero-1.1.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.1',
        assetName: 'babeldoc-for-zotero-1.1.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.1',
        assetName: 'babeldoc-for-zotero-1.1.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.3',
        assetName: 'babeldoc-for-zotero-0.8.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.8.3',
        assetName: 'babeldoc-for-zotero-0.8.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.3',
        assetName: 'babeldoc-for-zotero-0.8.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.8.3',
        assetName: 'babeldoc-for-zotero-0.8.3.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'vezzes/Zotero_Wordbook',
    summaryZh: '在 PDF 阅读器中查词和保存生词，可在文库中高亮已保存词汇，并通过 AnkiConnect 导出。在线翻译会发送选文和上下文。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费，支持离线词典。选用需要 API Key 的在线翻译服务时，费用由所选服务商决定。',
    },
    keywords: [
      'Wordbook',
      '生词本',
      'Anki',
    ],
    releases: [],
    discoverReleases: true,
    tags: [
      'reader',
      'integration',
    ],
    publishInShadow: true,
  },
  {
    repo: 'Visterainer/aidea-zotero',
    aliases: [
      'Visterainer/zoteroAI',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v4.3.2',
        assetName: 'AIdea-4.3.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.3.2',
        assetName: 'AIdea-4.3.2.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v4.3.2',
        assetName: 'AIdea-4.3.2.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v4.3.2',
        assetName: 'AIdea-4.3.2.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v4.3.2',
        assetName: 'AIdea-4.3.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.3.0',
        assetName: 'AIdea-4.3.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v4.3.0',
        assetName: 'AIdea-4.3.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v4.3.0',
        assetName: 'AIdea-4.3.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v4.3.0',
        assetName: 'AIdea-4.3.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/Visterainer/aidea-zotero/releases/download/v3.6.0/AIdea-3.6.0.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'volatile-static/Chartero',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.11.2',
        assetName: 'chartero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.11.2',
        assetName: 'chartero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.11.0',
        assetName: 'chartero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.10.0',
        assetName: 'chartero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '2.4.0',
        assetName: 'chartero.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '1.3.3',
        assetName: 'Chartero.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'vvvastrong/MarginMind',
    aliases: [
      'vastronghq/MarginMind',
    ],
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'custom',
        customLink: 'https://github.com/vastronghq/MarginMind/releases/download/v1.3.3/margin-mind.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'custom',
        customLink: 'https://github.com/vastronghq/MarginMind/releases/download/v1.3.3/margin-mind.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'custom',
        customLink: 'https://github.com/vastronghq/MarginMind/releases/download/v1.3.3/margin-mind.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/vastronghq/MarginMind/releases/download/v1.3.3/margin-mind.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'custom',
        customLink: 'https://github.com/vastronghq/MarginMind/releases/download/v1.3.3/margin-mind.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'custom',
        customLink: 'https://github.com/vastronghq/MarginMind/releases/download/v1.3.3/margin-mind.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'custom',
        customLink: 'https://github.com/vastronghq/MarginMind/releases/download/v1.3.3/margin-mind.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.3',
        assetName: 'margin-mind.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'walylz/zotero-last-closed-pdf',
    summaryZh: '双击文献条目或按回车时，自动打开该条目上次关闭的 PDF 附件，方便在原文和译文之间续读。记录仅保存在本机。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '所有功能免费，无第三方服务费用。',
    },
    keywords: [
      'Last Closed PDF',
      '上次关闭',
      '默认附件',
      '续读',
      '译文',
    ],
    releases: [],
    tags: [
      'attachment',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'wangqian06/zotero-pdf-background',
    aliases: [
      'q77190858/zotero-pdf-background',
    ],
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v2.3.0',
        assetName: 'zotero-pdf-backgroundv2.3.0.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.0.2',
        assetName: 'zotero-pdf-backgroundv0.0.2.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wangzikai01/zotero-row-colors',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-row-colors-1.0.1.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Waynehfut/Paper-Miner',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.29',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.29',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.29',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.29',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.29',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.28',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.28',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.28',
        assetName: 'paper-miner.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.28',
        assetName: 'paper-miner.xpi',
      },
    ],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wcmendes/MdBundle-for-Zotero',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.9.4',
        assetName: 'mdbundle.xpi',
      },
    ],
    tags: [
      'attachment',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'weilr/zotero-scholium',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v0.2.5',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.2.5',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.5',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.5',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.5',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.5',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.5',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '13',
        tagName: 'v0.2.3',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v0.2.3',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.3',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.3',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.3',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.3',
        assetName: 'scholium.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.3',
        assetName: 'scholium.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'When-zh/zotero-paper-offline-zh',
    nameZh: '论文离线译',
    summaryZh: '在 Windows 上将英文 PDF 和其他文档离线译为简体中文并另存附件，首次使用需下载约 1.35 GB 的本地模型。',
    description: 'Translate English PDFs and other documents into Simplified Chinese on Windows and save the translation as a separate attachment. The initial local model download is about 1.35 GB.',
    keywords: [
      '离线翻译',
      'PDF 翻译',
      'Windows',
      '本地模型',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v4.1.0',
        assetName: 'paper-zh-offline-4.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v4.1.0',
        assetName: 'paper-zh-offline-4.1.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v4.1.0',
        assetName: 'paper-zh-offline-4.1.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v4.1.0',
        assetName: 'paper-zh-offline-4.1.0.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
    publishInShadow: true,
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '当前版本公开免费下载，首次下载模型后在本机翻译，无需账号或付费 API。',
    },
  },
  {
    repo: 'WildDataX/suppr-zotero-plugin',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
        'usage-based',
      ],
      openSource: 'closed',
      pricingNotes: '免费账号可使用每日登录积分翻译，单个文件有大小限制。可订阅会员提高额度和文件上限，也可另购积分包。',
    },
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: '0.4.0',
        assetName: 'suppr.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wileyyugioh/zotmoov',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: '1.2.39',
        assetName: 'zotmoov-1.2.39-fx.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.2.39',
        assetName: 'zotmoov-1.2.39-fx.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.2.39',
        assetName: 'zotmoov-1.2.39-fx.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.2.39',
        assetName: 'zotmoov-1.2.39-fx.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '1.2.39',
        assetName: 'zotmoov-1.2.39-fx.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.2.37',
        assetName: 'zotmoov-1.2.37-fx.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.2.37',
        assetName: 'zotmoov-1.2.37-fx.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.2.37',
        assetName: 'zotmoov-1.2.37-fx.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '1.2.37',
        assetName: 'zotmoov-1.2.37-fx.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.2.33',
        assetName: 'zotmoov-1.2.33-fx.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: '1.2.33',
        assetName: 'zotmoov-1.2.33-fx.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: '1.2.33',
        assetName: 'zotmoov-1.2.33-fx.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: '1.2.33',
        assetName: 'zotmoov-1.2.33-fx.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: '1.2.32',
        assetName: 'zotmoov-1.2.32-fx.xpi',
      },
    ],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'williamslay/Zotero-FigureGuard',
    summaryZh: '在深色阅读模式下识别论文插图并恢复原始配色，支持手动调整保护范围，按附件缓存且不修改原 PDF。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.1',
        assetName: 'zotero-figure-guard-0.8.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.8.1',
        assetName: 'zotero-figure-guard-0.8.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.1',
        assetName: 'zotero-figure-guard-0.8.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.8.1',
        assetName: 'zotero-figure-guard-0.8.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.0',
        assetName: 'zotero-figure-guard-0.8.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.8.0',
        assetName: 'zotero-figure-guard-0.8.0.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.0',
        assetName: 'zotero-figure-guard-0.8.0.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.8.0',
        assetName: 'zotero-figure-guard-0.8.0.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'WilliamsLiang/zotero-skr',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.2.1',
        assetName: 'skr-zotero7-9-1.2.1.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'windfollowingheart/zotero-paper-agent',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v3.1.1',
        assetName: 'zotero-paper-agent.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'windingwind/bionic-for-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.3',
        assetName: 'bionic-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.0',
        assetName: 'bionic-for-zotero.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'windingwind/know-ur-zotero',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.0.6',
        assetName: 'know-ur-zotero.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'windingwind/zotero-actions-tags',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.7.1',
        assetName: 'actions-and-tags-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.7.1',
        assetName: 'actions-and-tags-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.5.2',
        assetName: 'actions-and-tags-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.3.0',
        assetName: 'actions-and-tags-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.3.0',
        assetName: 'zotero-tag.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v2.7.0-beta.1',
        assetName: 'actions-and-tags-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.7.0-beta.1',
        assetName: 'actions-and-tags-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.6.1',
        assetName: 'actions-and-tags-for-zotero.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'windingwind/zotero-better-notes',
    summaryZh: '将文献阅读与双链笔记结合，支持 Markdown 笔记和笔记导出。',
    keywords: [
      '笔记',
      '双链',
      'Markdown',
      '导出笔记',
      '知识管理',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v3.4.1',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.4.1',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.4.1',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.4.1',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.5.13',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: '1.0.4',
        assetName: 'zotero-better-notes.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v3.4.0-beta.2',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.4.0-beta.2',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.4.0-beta.2',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.4.0-beta.2',
        assetName: 'better-notes-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.3.3',
        assetName: 'better-notes-for-zotero.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    recommended: true,
    discoverReleases: true,
  },
  {
    repo: 'windingwind/zotero-pdf-translate',
    summaryZh: '在阅读器中划词翻译，翻译标题、摘要与批注，支持多种翻译引擎。',
    keywords: [
      '翻译',
      'PDF',
      '划词',
      '标题',
      '摘要',
      '批注',
      '词典',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.5.2',
        assetName: 'translate-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.4.8',
        assetName: 'translate-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.3.16',
        assetName: 'translate-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v1.0.28',
        assetName: 'zotero-pdf-translate.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v2.5.0-beta.2',
        assetName: 'translate-for-zotero.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    recommended: true,
    discoverReleases: true,
  },
  {
    repo: 'WindLX/paper_plane_x',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.0',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.0',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.0',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.0',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.1',
        assetName: 'paper-plane-x.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0',
        assetName: 'paper-plane-x.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'WncFht/texlate',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.1',
        assetName: 'texlate.xpi',
      },
    ],
    tags: [
      'ai',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wshanks/Zutilo',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v4.2.2',
        assetName: 'zutilo.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wu-uk/zotero-feishu',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.7.0',
        assetName: 'zotero-feishu-sync.xpi',
      },
    ],
    tags: [
      'integration',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wuok0618/zotero-sidemark',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'sidemark-1.1.0.xpi',
      },
    ],
    tags: [
      'notes',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'WWeiyiWang/BiRead',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.1.28-beta.34',
        assetName: 'BiRead-0.1.28-beta.34.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.28-beta.34',
        assetName: 'BiRead-0.1.28-beta.34.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.28-beta.34',
        assetName: 'BiRead-0.1.28-beta.34.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.28-beta.34',
        assetName: 'BiRead-0.1.28-beta.34.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.28-beta.31',
        assetName: 'BiRead-0.1.28-beta.31.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.28-beta.31',
        assetName: 'BiRead-0.1.28-beta.31.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.28-beta.31',
        assetName: 'BiRead-0.1.28-beta.31.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wwtwwwt/zotero-drawio-integration',
    releases: [],
    nameZh: 'drawio集成-使用流程图整理文献',
    summaryZh: '在zotero中绘制流程图整理文献思路，使用drawio。支持文献、笔记导入，双击定位等功能',
    keywords: [
      'drawio',
      '流程图',
      '思路图',
      '思维导图',
    ],
    tags: [
      'integration',
      'notes',
      'productivity',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'wwwzj26/zotero-locallink',
    nameZh: 'Zotero LocalLink · 本地文献关联助手',
    summaryZh: '在本地解析 PDF 参考文献并关联库内条目，支持引文高亮跳转和正反向引文查询。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'closed',
      pricingNotes: '所有功能免费，无需账号或第三方付费服务。源码公开，当前未声明许可证。',
    },
    keywords: [
      'LocalLink',
      '参考文献',
      '引文关联',
      '引文网络',
    ],
    releases: [],
    tags: [
      'interface',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'wyhao2333/zotero-paperpilot',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.2',
        assetName: 'paperpilot-1.0.2.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'paperpilot-1.0.1.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'wzs2004/zotero-duxiu-meta',
    nameZh: '读秀元数据',
    summaryZh: '从读秀、文津、豆瓣、Google Books、Open Library 匹配图书元数据，读秀需机构网络或 VPN，AI 批量匹配需配置模型 API。',
    keywords: [
      '读秀',
      '文津',
      '国家图书馆',
      '豆瓣',
      '图书',
      '元数据',
      'ISBN',
      '批量匹配',
      'AI',
    ],
    releases: [],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'xfl031129/zotero-pdf-outline-builder',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.2',
        assetName: 'zotero-pdf-outline-builder-windows-v0.1.2.xpi',
      },
    ],
    tags: [
      'reader',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'XiaoDuComrade/zotero-manual-sort',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'V0.3.0',
        assetName: 'zotero-manual-sort-0.3.0.xpi',
      },
    ],
    tags: [
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'XiaoDuComrade/zotero-margin-comments',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'V0.9.1',
        assetName: 'margin-comments-0.9.1.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'XiaoDuComrade/Zotero-margin-notes',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'V0.6.1',
        assetName: 'margin-notes-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V0.6.1',
        assetName: 'margin-notes-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'V0.6.1',
        assetName: 'margin-notes-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'V0.6.1',
        assetName: 'margin-notes-0.6.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V0.5.0',
        assetName: 'margin-notes-0.5.0.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'XiaoDuComrade/zotero-reading-heatmap',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'V7.7.10',
        assetName: 'reading-heatmap-0.7.10.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V7.7.10',
        assetName: 'reading-heatmap-0.7.10.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'V7.7.10',
        assetName: 'reading-heatmap-0.7.10.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'V7.7.10',
        assetName: 'reading-heatmap-0.7.10.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V0.7.7',
        assetName: 'reading-heatmap-0.7.7.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'xiaoxiao937/li-yue-zotero',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.1',
        assetName: 'li-yue-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.1',
        assetName: 'li-yue-1.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.0',
        assetName: 'li-yue-1.3.0.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'xiaoxuan353/zotero-paper-radar',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.6',
        assetName: 'paper-radar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.6',
        assetName: 'paper-radar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.6',
        assetName: 'paper-radar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.6',
        assetName: 'paper-radar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.3',
        assetName: 'paper-radar.xpi',
      },
    ],
    tags: [
      'ai',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'XinJZhou/zotero-copilot',
    aliases: [
      'lisontowind/zotero-copilot',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.45',
        assetName: 'zotero-copilot.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.45',
        assetName: 'zotero-copilot.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.45',
        assetName: 'zotero-copilot.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.30',
        assetName: 'zotero-copilot.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
    useReviewedReleases: true,
  },
  {
    repo: 'XinJZhou/zotero-mineru',
    aliases: [
      'lisontowind/zotero-mineru',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.88',
        assetName: 'zotero-mineru.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.88',
        assetName: 'zotero-mineru.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.88',
        assetName: 'zotero-mineru.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.70',
        assetName: 'zotero-mineru.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
    useReviewedReleases: true,
  },
  {
    repo: 'XinJZhou/zotero-tray',
    aliases: [
      'lisontowind/zotero-tray',
    ],
    summaryZh: '在 Windows 上关闭 Zotero 主窗口时隐藏到系统托盘，单击托盘恢复窗口，右键正常退出。',
    keywords: [
      '托盘',
      '关闭到托盘',
      '后台运行',
      'Windows',
    ],
    releases: [],
    tags: [
      'interface',
      'utility',
    ],
    discoverReleases: true,
    useReviewedReleases: true,
  },
  {
    repo: 'xiuxiuki/zotero-pdf2zh-batch',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.5pre',
        assetName: 'zotero-pdf2zh-batch-1.0.5pre.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'XoYaPeng/zotero-hide-fields',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.7',
        assetName: 'ZoteroHideFields-1.1.7.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'xrl-tjrxgq/zotero-draggable-reader-popup',
    nameZh: '阅读弹窗拖拽',
    summaryZh: '拖动阅读器中的选区、批注与预览浮窗，在当前标签页记住位置，双击手柄恢复跟随选区。',
    releases: [],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'XueDing2DeMao/zotero_obsidian',
    summaryZh: '将个人文库元数据与 PDF 批注单向同步到 Obsidian Markdown，保留个人笔记，无需 Obsidian 插件，可选公式识别需配置视觉模型。',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.6.1',
        assetName: 'zotero-obsidian-sync-v1.6.1.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.1',
        assetName: 'zotero-obsidian-sync-v1.6.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.6.1',
        assetName: 'zotero-obsidian-sync-v1.6.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.6.1',
        assetName: 'zotero-obsidian-sync-v1.6.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.6.1',
        assetName: 'zotero-obsidian-sync-v1.6.1.xpi',
      },
    ],
    tags: [
      'notes',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'xuhan-rgb/zotero-ai-sidebar',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.8.22',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.22',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.8.22',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.22',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.8.22',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.21',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.8.21',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.21',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.8.21',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.16',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.8.16',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.16',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.8.16',
        assetName: 'zotero-ai-sidebar.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.15',
        assetName: 'zotero-ai-sidebar.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'xujialiu/Zotero-OpenReader',
    aliases: [
      'xujialiu/Zotero-TTS',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.18.6',
        assetName: 'Zotero-OpenReader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.18.6',
        assetName: 'Zotero-OpenReader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.17.7',
        assetName: 'Zotero-OpenReader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/xujialiu/Zotero-OpenReader/releases/download/v1.16.8/zotero-tts.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/xujialiu/Zotero-OpenReader/releases/download/v1.16.6/zotero-tts.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.16.5',
        assetName: 'zotero-tts.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'xutaoya/paper-mind',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'V3.4.3',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V3.4.3',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V3.4.3',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'V3.4.3',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V3.4.2',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'V3.4.2',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'V3.4.2',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V3.3.4',
        assetName: 'paper-mind.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'V3.3.3',
        assetName: 'paper-mind.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'y-0768/zotero-manuscript-grid',
    nameZh: '稿纸格子',
    summaryZh: '在 PDF 阅读器中插入一字一格的稿纸式文字批注。',
    keywords: [
      '稿纸',
      '格子',
      '批注',
    ],
    releases: [],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'yanchou3/zotero-lastread-format',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.1',
        assetName: 'lastread-format%40yangc.dev.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'yangkaiHandsome/zotero_thinklens',
    summaryZh: '在 Zotero 中逐页翻译 PDF 论文，保留排版，双语对照阅读原文与译文。支持划词翻译、AI 解释及知识卡片与批注同步。免登录试译 3 页。翻译会发送选文及上下文、单页 PDF 或文字和文件指纹。发送到网页端精读时可能上传整篇论文。',
    disclosure: {
      pricing: [
        'freemium',
        'subscription',
      ],
      openSource: 'open',
      pricingNotes: '插件可免费安装。1.0.2 起可免登录试译 3 页。登录后可使用免费额度或付费会员，具体额度和页数上限以官网及账号页面为准。',
    },
    keywords: [
      'ThinkLens',
      'PDF 翻译',
      'PDF翻译',
      '论文翻译',
      '文献翻译',
      '双语对照',
      '双语翻译',
      '对照翻译',
      '整页翻译',
      '划词翻译',
      '原版式翻译',
      '保留排版',
      '知识卡片',
      '批注同步',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.3',
        assetName: 'zotero-thinklens-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.3',
        assetName: 'zotero-thinklens-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.3',
        assetName: 'zotero-thinklens-1.0.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.3',
        assetName: 'zotero-thinklens-1.0.3.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Yann10369/zotero-dual-reader',
    nameZh: '书页 · 双文档分屏',
    summaryZh: '拖动 PDF 标签，将两份文档并排显示，独立翻页并共用工具栏。拖动分隔线可调整宽度。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费，无需订阅或付费 API。',
    },
    keywords: [
      '分屏',
      '对照阅读',
      '双文档',
      'PDF',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.4',
        assetName: 'zotero-dual-reader.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Yann10369/zotero-pdf-focus',
    nameZh: '书页 · PDF 全屏阅读',
    summaryZh: '按 F11 隐藏界面，保留可停靠的批注工具条。支持全屏切换和自定义便签图标。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费，无需订阅或付费 API。',
    },
    keywords: [
      '专注阅读',
      '全屏',
      '批注',
      '便签',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.1',
        assetName: 'zotero-pdf-focus.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Yann10369/zotero-toc-preview',
    nameZh: '书页 · 目录识别',
    summaryZh: '从大纲底部启动离线 OCR，校对扫描目录并生成多级 PDF 书签。支持双击页外空白打开侧栏。需 Windows、Python 3.12、项目依赖及 OCR 语言组件。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费，无需订阅或付费 API。',
    },
    keywords: [
      '目录识别',
      'PDF 书签',
      'OCR',
      'Windows',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.2.0',
        assetName: 'zotero-toc-preview.xpi',
      },
    ],
    tags: [
      'reader',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Yann10369/zotero-watch-folder-selective',
    nameZh: '书页 · 文件夹监控',
    summaryZh: '按白名单链接外部 PDF 并保留目录层级，跟踪改名与内容更新。确认磁盘文件消失后会将链接附件移入回收站。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费，无需订阅或付费 API。',
    },
    keywords: [
      '监控文件夹',
      '链接附件',
      '外部文件',
      '白名单',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v2.8.6.13',
        assetName: 'zotero-watch-folder-selective.xpi',
      },
    ],
    tags: [
      'attachment',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'YanSH258/zotero-dailypaper',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.4.0',
        assetName: 'daily-paper-digest.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'yckbz/zotero-vectorize',
    summaryZh: '提供跨语言语义检索、PDF 段落跳转和后台向量索引，支持本地 MCP；默认本地推理，首次需下载模型，也可接入 Ollama 或模型 API。',
    keywords: [
      '语义搜索',
      '向量检索',
      '跨语言检索',
      'MCP',
      '本地模型',
    ],
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v1.1.0',
        assetName: 'zotero-vectorize.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v1.1.0',
        assetName: 'zotero-vectorize.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.0',
        assetName: 'zotero-vectorize.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'zotero-vectorize.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.0',
        assetName: 'zotero-vectorize.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.1.0',
        assetName: 'zotero-vectorize.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.1.0',
        assetName: 'zotero-vectorize.xpi',
      },
    ],
    tags: [
      'ai',
      'utility',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'yfengup/notion-item-opener-for-zotero',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v1.1.0',
        assetName: 'notion-item-opener-1.1.0.xpi',
      },
    ],
    tags: [
      'integration',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ygpdzd/zotero-mindmap-next',
    summaryZh: '在侧栏或独立窗口创建导图，把 PDF 批注拖为节点并回跳原文，支持跨文献引用、模板和可选 AI 编辑。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '全部功能免费。可选 AI 需自配模型，第三方服务商可能另行计费。',
    },
    keywords: [
      'Mindmap Next',
      '思维导图',
      '批注节点',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.1.110',
        assetName: 'zotero-mindmap-next-0.1.110.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.110',
        assetName: 'zotero-mindmap-next-0.1.110.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.1.110',
        assetName: 'zotero-mindmap-next-0.1.110.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.1.110',
        assetName: 'zotero-mindmap-next-0.1.110.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'yhmtsai/KeepZotero',
    releases: [
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.0',
        assetName: 'keepzotero-0.2.0-fx.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.0.2',
        assetName: 'keepzotero-0.0.2-fx.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Yihtsy/ZotLink',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.9.0',
        assetName: 'zotlink-0.9.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.0',
        assetName: 'zotlink-0.9.0.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.0',
        assetName: 'zotlink-0.3.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.8.0',
        assetName: 'zotlink-0.8.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.4.0',
        assetName: 'zotlink-0.4.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.20',
        assetName: 'zotlink-0.3.20.xpi',
      },
    ],
    tags: [
      'attachment',
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'yiiwang118/zotero-glossa',
    summaryZh: '支持文献对话、划词翻译、公式显示，并将回答保存为笔记。',
    keywords: [
      '论文问答',
      '划词翻译',
      '笔记',
    ],
    releases: [],
    tags: [
      'ai',
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'yilewang/llm-for-zotero',
    releases: [
      {
        targetZoteroVersion: '13',
        tagName: 'v3.9.25',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v3.9.25',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v3.9.25',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.9.25',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.9.25',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.9.25',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.9.25',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '13',
        tagName: 'v3.9.23',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '12',
        tagName: 'v3.9.23',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v3.9.23',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.9.23',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.9.23',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.9.23',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.9.23',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v3.9.11',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v3.9.11',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v3.9.11',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v3.9.11',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v3.9.11',
        assetName: 'llm-for-zotero.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v3.9.10',
        assetName: 'llm-for-zotero.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Yisen-Yang/hongdou-siyuan-bridge',
    summaryZh: '将红豆客户端的文献通过本机配对发送至思源生成引用，需思源端配套插件，发布包声明兼容 Zotero 7–10，Zotero 内实际使用待验证。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'hongdou-siyuan-bridge-0.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.1',
        assetName: 'hongdou-siyuan-bridge-0.3.1.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.1',
        assetName: 'hongdou-siyuan-bridge-0.3.1.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3.1',
        assetName: 'hongdou-siyuan-bridge-0.3.1.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'yiyangbyts/twintext-document-engine',
    disclosure: {
      pricing: [
        'freemium',
        'one-time',
        'subscription',
      ],
      openSource: 'partial',
      pricingNotes: '基础版免费。Pro 为一次性买断，使用自备翻译接口。Pro+ 按 30 天付费，含官方翻译额度。',
    },
    nameZh: 'TwinText 双语对照翻译',
    summaryZh: '在 PDF 阅读器中对照翻译并导出笔记或文件；基础版免费，Pro/Pro+ 付费，翻译依赖所选服务。安装包来自官网，GitHub 仅公开文档引擎。',
    description: 'TwinText PDF bilingual translation and export. Free basic edition with paid Pro/Pro+ features; text is sent to the selected translation service. The plugin package is supplied by twintext.tech; this GitHub repository contains the document engine only.',
    keywords: [
      'TwinText',
      '双语对照',
      '全文翻译',
      'PDF',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://twintext.tech/downloads/2.3.47/twintext.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: false,
    publishInShadow: true,
  },
  {
    repo: 'ysqander/listen2papers-zotero',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.1.0',
        assetName: 'listen2papers-zotero-0.1.0.xpi',
      },
    ],
    tags: [
      'reader',
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'yueneiqi/zotero2eagle',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.0.5',
        assetName: 'zotero-2-eagle.xpi',
      },
    ],
    tags: [
      'integration',
    ],
    discoverReleases: true,
  },
  {
    repo: 'yulong-ge/zotero-citation-preview',
    summaryZh: '在原生 PDF 引文浮窗展示匹配核验的论文元数据与摘要，向元数据服务发送当前引用组的检索信息。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2.0',
        assetName: 'citation-preview-0.2.0.xpi',
      },
    ],
    tags: [
      'reader',
      'metadata',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'Yuriyagn/zotero-pdf2zh',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.3',
        assetName: 'zotero-pdf2zh-0.2.3.xpi',
      },
    ],
    tags: [
      'ai',
      'attachment',
    ],
    discoverReleases: true,
  },
  {
    repo: 'yuweidong/zotero-texlink',
    summaryZh: '将 PDF 公式截图离线识别为 LaTeX，并写入可追溯的 Zotero 笔记。',
    keywords: [
      '公式识别',
      'LaTeX',
      'OCR',
      '离线',
      '笔记',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.1.0',
        assetName: 'zotero-texlink-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.1.0',
        assetName: 'zotero-texlink-1.1.0.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-texlink-1.0.1.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'yuwenfu9/zotero-huawei-drive',
    summaryZh: '以本机 WebDAV 同步附件到自己的华为云盘。插件免费，需华为云盘账号及会员，会员费用另付。',
    releases: [],
    tags: [
      'attachment',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'ZakeryZhu/Agent-for-Research',
    summaryZh: '集成在 Zotero 8–11 中的开源 AI 科研助手，支持库内检索、PDF 精读、文献综述和引文核查。自备模型 API Key 并安装浏览器扩展后，可联网检索学术数据库。也可直连 Codex、Claude Code、DeepSeek Harness 或 Antigravity。支持 Windows x64 和 macOS 15+ 的 Apple 芯片 Mac，实验性支持 Linux x86-64，首次使用需下载本地组件。',
    disclosure: {
      pricing: [
        'free',
      ],
      openSource: 'open',
      pricingNotes: '插件免费。模型服务及可选的联网检索和云端 OCR 费用取决于所选服务。',
    },
    keywords: [
      'Agent for Research',
      '文献问答',
      '文献综述',
      '引用回跳',
      'Codex',
      'Claude Code',
      'DeepSeek Harness',
      'Antigravity',
      'MCP',
      'AI科研助手',
      'PDF阅读',
      'OCR',
      '文献检索',
      '多文献对比',
      '联网检索',
      'PDF精读',
      '科研Agent',
      '科研智能体',
      'AI智能体',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3.129',
        assetName: 'zotero-research-agent-0.3.58.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.129',
        assetName: 'zotero-research-agent-0.3.58.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3.129',
        assetName: 'zotero-research-agent-0.3.58.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3.129',
        assetName: 'zotero-research-agent-0.3.58.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'ZBigFish/zotero-ccf-rank',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-ccf-rank.xpi',
      },
    ],
    tags: [
      'metadata',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zerolfl/zotero-split-view-reader',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.7.0',
        assetName: 'split-view-reader.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.7.0',
        assetName: 'split-view-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.7.0',
        assetName: 'split-view-reader.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.7.0',
        assetName: 'split-view-reader.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.3.0',
        assetName: 'split-view-reader.xpi',
      },
    ],
    tags: [
      'reader',
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zhangyehao/zotero-fulltext-assistant',
    nameZh: '全文助手',
    summaryZh: '批量获取并核验全文 PDF，支持浏览器下载目录检查及用户主动发起的科研通求助。',
    keywords: [
      '全文助手',
      'Fulltext Assistant',
      '全文获取',
      'PDF 下载',
      '科研通',
      '附件核验',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.3',
        assetName: 'zotero-fulltext-assistant-1.3.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.3.2',
        assetName: 'zotero-fulltext-assistant-1.3.2.xpi',
      },
    ],
    tags: [
      'attachment',
      'integration',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'zhi-11/zotero-ai-paragraph-notes',
    releases: [
      {
        targetZoteroVersion: '9',
        tagName: 'v0.01',
        assetName: 'ai-paragraph-notes-0.01.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zhi-11/zotero-ai-sidebar',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.9.5',
        assetName: 'zotero-click-translate.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zhongrubo/translation-notebook',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.6.93',
        assetName: 'translation-notebook-1.6.93.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.6.93',
        assetName: 'translation-notebook-1.6.93.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.6.93',
        assetName: 'translation-notebook-1.6.93.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.6.93',
        assetName: 'translation-notebook-1.6.93.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.6.93',
        assetName: 'translation-notebook-1.6.93.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.90',
        assetName: 'translation-notebook-1.0.90.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.90',
        assetName: 'translation-notebook-1.0.90.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.90',
        assetName: 'translation-notebook-1.0.90.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.90',
        assetName: 'translation-notebook-1.0.90.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'translation-notebook-1.0.1.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zhongrubo/zotero-annotation-filter',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.3',
        assetName: 'zotero-annotation-filter-0.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3',
        assetName: 'zotero-annotation-filter-0.3.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.3',
        assetName: 'zotero-annotation-filter-0.3.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.3',
        assetName: 'zotero-annotation-filter-0.3.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.3',
        assetName: 'zotero-annotation-filter-0.3.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.2',
        assetName: 'zotero-annotation-filter-0.2.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zhongrubo/zotero-tag-sort',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.2.0',
        assetName: 'zotero-tag-sort.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.0',
        assetName: 'zotero-tag-sort.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.2.0',
        assetName: 'zotero-tag-sort.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.2.0',
        assetName: 'zotero-tag-sort.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.2.0',
        assetName: 'zotero-tag-sort.xpi',
      },
      {
        targetZoteroVersion: '11',
        tagName: 'v1.0.2',
        assetName: 'zotero-tag-sort.xpi',
      },
    ],
    tags: [
      'interface',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zhouyi654/zotero-title-translator',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.12',
        assetName: 'zotero-title-translator-0.3.12.xpi',
      },
    ],
    tags: [
      'ai',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ZionDoki/confucius',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.4',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.4',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.4',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.4',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.6.0-beta.1',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.6.0-beta.1',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.6.0-beta.1',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.6.0-beta.1',
        assetName: 'confucius.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.5.1-beta.1',
        assetName: 'confucius.xpi',
      },
    ],
    tags: [
      'ai',
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'ZorroStardust/zotero-vim-plus',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v2.2.0',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.2.0',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.2.0',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.2.0',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.2.0',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v2.0.1',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v2.0.1',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v2.0.1',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v2.0.1',
        assetName: 'zoetero-vim-plus.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v1.10.0',
        assetName: 'zoetero-vim-plus.xpi',
      },
    ],
    tags: [
      'reader',
      'utility',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zotero-cita/zotero-cita',
    aliases: [
      'diegodlh/zotero-cita',
    ],
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v1.0.1',
        assetName: 'zotero-cita.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v1.0.1',
        assetName: 'zotero-cita.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v1.0.1',
        assetName: 'zotero-cita.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v1.0.1',
        assetName: 'zotero-cita.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'custom',
        customLink: 'https://github.com/diegodlh/zotero-cita/releases/download/v0.5.5/zotero-cita-v0.5.5.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://github.com/zotero-cita/zotero-cita/releases/download/v1.0.0-beta.28/zotero-cita.xpi',
      },
      {
        targetZoteroVersion: '6',
        tagName: 'v0.5.5',
        assetName: 'zotero-cita-v0.5.5.xpi',
      },
    ],
    tags: [
      'metadata',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zrqworkmail-cloud/sentence-translate',
    summaryZh: '点击 PDF 句子后高亮并在句下显示译文，需另行安装 Translate for Zotero 并配置翻译引擎。',
    keywords: [
      'Sentence Translate',
      '句子翻译',
      '点句翻译',
      'Translate for Zotero',
    ],
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v0.2.5',
        assetName: 'sentence-translate-0.2.5.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.3.1',
        assetName: 'sentence-translate-0.3.1.xpi',
      },
      {
        targetZoteroVersion: '9',
        tagName: 'v0.2.5',
        assetName: 'sentence-translate-0.2.5.xpi',
      },
      {
        targetZoteroVersion: '8',
        tagName: 'v0.2.5',
        assetName: 'sentence-translate-0.2.5.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.2.5',
        assetName: 'sentence-translate-0.2.5.xpi',
      },
    ],
    tags: [
      'reader',
      'ai',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'zxyl1003/Inthes',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'v0.10.60',
        assetName: 'inthes-0.10.60.xpi',
      },
      {
        targetZoteroVersion: '10',
        tagName: 'v0.10.49',
        assetName: 'inthes-0.10.49.xpi',
      },
    ],
    tags: [
      'ai',
      'reader',
    ],
    discoverReleases: true,
  },
  {
    repo: 'zyj101511/zotero-zotranslator',
    summaryZh: 'PDF 划词查询 Cambridge 词典或通过 DeepLX 翻译，词典使用第三方接口，DeepLX 服务需自行部署。',
    releases: [
      {
        targetZoteroVersion: '10',
        tagName: 'custom',
        customLink: 'https://raw.githubusercontent.com/zyj101511/zotero-zotranslator/v1.0.0/zotranslator-1.0.0.xpi',
      },
    ],
    tags: [
      'reader',
    ],
    discoverReleases: true,
    publishInShadow: true,
  },
  {
    repo: 'zzlb0224/zotero-annotation-manage',
    releases: [
      {
        targetZoteroVersion: '8',
        tagName: 'v0.8.2',
        assetName: 'zotero-annotation-manage.xpi',
      },
      {
        targetZoteroVersion: '7',
        tagName: 'v0.7.38',
        assetName: 'zotero-annotation-manage.xpi',
      },
    ],
    tags: [
      'notes',
    ],
    discoverReleases: true,
  },
  {
    repo: 'Zzq-02/zotero-vocab-builder',
    releases: [
      {
        targetZoteroVersion: '11',
        tagName: 'v1.3.0',
        assetName: 'zotero-vocab-builder.xpi',
      },
    ],
    tags: [
      'reader',
      'notes',
    ],
    discoverReleases: true,
  },
]

/** Small development sample. */
export const pluginsDev = plugins.filter(p => ['northword/zotero-format-metadata', 'windingwind/zotero-better-notes'].includes(p.repo))
