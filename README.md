# oral-lab · 口语练习工作站

极简的双语口语练习站。31 期素材，逐句音频，词汇墙，词根分组。

纯静态，没有后端，没有构建步骤——打开就能用。

## 用法

在线版：仓库开启 GitHub Pages 后直接访问。  
本地版：克隆后打开 `docs/index.html`。

```bash
git clone https://github.com/Spinozaivan/oral-lab
open oral-lab/docs/index.html
```

## 里面有什么

| 模块 | 说明 |
|---|---|
| **31 期素材** | 按难度分组的口语话题，每期一段对话或独白 |
| **逐句音频** | 每句单独切片，点单句复读，不用拖进度条 |
| **词汇墙** | 把每期的高频词抽出来，集中过一遍 |
| **词根分组** | 按词根归类，一次记一串 |

## 目录

```
docs/
├── index.html      入口页
├── app.js          交互逻辑
├── data.js         素材数据
├── detail.js       单期详情页
├── vocab.js        词汇与词根
├── styles.css
├── audio/          逐句音频
├── assets/         图片等静态资源
├── _v1/ _v2/       早期版本，留档
└── .nojekyll       让 GitHub Pages 不做 Jekyll 处理
```

## 为什么做成纯静态

口语材料本身不依赖账号、不依赖云端。做成静态站点，克隆下来就能离线练，不用注册、不会因为某个服务下线就失效。

## 加新的一期

1. 把音频切好放进 `docs/audio/<期号>/`
2. 在 `docs/data.js` 里加一条素材
3. 新词补进 `docs/vocab.js`

## License

未指定。教学使用请随意，商用请先开 issue。
