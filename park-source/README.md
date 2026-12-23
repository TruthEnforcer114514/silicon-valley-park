# 狂扁小模型 · 硅谷乐园

一款单人横版动作网页游戏。完整游戏是一个可以离线打开的 HTML 文件。这个目录用于修改并重新生成网页，包含游戏程序、可编辑的图形、关卡数据、音频和配乐脚本。

## 开始游戏

已有成品时，用桌面浏览器打开 `狂扁小模型.html`。无需服务器或安装游戏。浏览器若暂停自动播放声音，按游戏按键后即可继续尝试播放。

| 按键 | 动作 |
|---|---|
| W A S D | 移动，双击方向快跑 |
| J / K / L | 连拳 / 闪身 / 尾扫 |
| U / E | 抓取 / 互动 |
| 按 I 打开终端，再按 J、K 或 L | 选中即装备并退出，选择前可按 I 或 Esc 取消 |
| 空格 | 使用当前技能 |
| Esc，再按 C | 从暂停菜单查看署名和来源 |

## 从源码生成网页

解压整个源码包，进入包含本说明的 `park-source` 目录。使用带 Node.js 的电脑，推荐 Node.js 24。构建不需要安装第三方包或下载素材。

Windows 下可以双击 `build.cmd`。也可以在命令行运行下面的命令。

```sh
node tools/build.mjs
```

打开 `dist/狂扁小模型.html` 即可试玩。每次构建都会更新这个文件，修改请写在源码目录里。以下命令分别检查构建结果与源码是否逐字节一致，及画格和整页是否能正常装配。

```sh
node tools/build.mjs --check
node --test tools/test.mjs
```

## 生成在线版

在同一个 `park-source` 目录里依次运行

```sh
node tools/build-online.mjs
node tools/build-online.mjs --check
```

将 `dist/site/` 下的 `index.html` 和 `data/` 放在同一个静态站点目录。网址可以带项目子目录。请用 HTTP 或 HTTPS 访问，直接双击网页请使用上方离线版。使用支持 gzip 流解压的现代桌面浏览器。

网页会边下载边播放片头。进入游戏前会备齐到双子猫战后习得技能的内容，后续资源紧接着在后台下载。网络中断时，已通过校验的文件在本次打开期间可以继续用。出现「重试」时可以按回车。

分段由 `tools/build-online.mjs` 生成，加载和进度显示在 `tools/web/`。修改出场顺序或新增角色时，请核对画格分组。请将 `.bin` 文件按原始二进制文件提供，不要将内部的 gzip 数据标记为 HTTP 内容编码。更新站点时先上传新资源，再更新入口页。重新打包请从空的构建输出目录开始，避免混入旧文件。

## 先从一格动作入手

运行 `node tools/frames.mjs`，打开 `dist/画格预览.html`。Windows 也可双击 `frames.cmd` 生成。输入画格编号或文件名筛选，用左右方向键切换。不同配色可以用「切换底色」对照。预览按需组合关联图层，只显示这一组图形。

例如搜索 `dual05-C0`，右侧会指到 `art/frames/000.svg`。用文本编辑器查找 `<g id="dual05-C0">` 就能定位。各文件把图形存放在 `<defs>` 内，直接用看图软件打开可能是空白的。保留顶层图组的唯一编号和被引用的图层，修改路径、填色或变换后，重新运行预览命令和构建命令即可。程序会重新计算每一组图形的位置。

## 在哪里改

| 想改的内容 | 从这里开始 |
|---|---|
| 出场位置、角色数据、道路分段 | `data/cast.json`、`data/route.json`。保留已有角色编号，留意剧情和接战脚本也会调整位置。 |
| 横版场景、镜头、光照、过场、区域锁定 | `src/scenery/`、`src/world/` |
| 按键、终端、检查点、剧情和技能获得 | `src/game/` |
| 判定、攻击、敌人行为、角色绘制、音效 | `src/combat/` |
| 角色与动作图层、车辆、开场、美术字 | `art/`。JSON 中的 `$svg` 指向同包内图元，`.svgpart` 是组合使用的 SVG 片段。 |
| 界面、游戏入口和加载 | `ui/`、`src/index.html`、`src/frame-cache.js` |
| 音轨与曲谱 | `audio/`、`score/`、`src/combat/music.js` |

`src/world.js` 和 `src/combat.js` 中的 `// @part` 标明文件次序。一个子系统的片段共享作用域。添加代码时把片段列进对应入口，避免在多个片段中重复声明同一个变量。HTML 的 `<!--#...-->` 和脚本里的 `__json`、`__text`、`__base64` 由构建工具展开。相对路径都从当前源码根目录计算。

## 修改音乐（可选）

普通构建直接读取 `audio/`，不需要 FFmpeg。要从曲谱重做配乐，先让系统命令行能运行含 libopus 的 FFmpeg，再执行 `node tools/music.mjs`。输出位于新的 `dist/music-*` 子目录，不会自动覆盖音轨。试听满意后将要替换的同名音轨复制到 `audio/`，再构建游戏。改动曲长时一并检查 `src/combat/music.js` 中的切换和循环时点。

| 脚本（在 score 下） | 曲目 | 输出音轨（.ogg） |
|---|---|---|
| title.cjs / start.cjs | 《嘘》 / START 短音 | titleStem08 / start09 |
| park.cjs / river.cjs | 《追着太阳跑》 / 《沿河暮色》 | park13 / river13 |
| bosses.cjs | 《快门进行曲》 / 《后巷合唱团》 | shutter12 / dragon12 |
| learn.cjs / locked.cjs | 《这招我会了！》小调短版 / 《驳回》 | fastLearn20 / locked13 |
| sunset.cjs / layer.cjs | 《日落之前》主声部 / 加奏 | parkStem06 / sunStem06 |

`node tools/music.mjs --compare` 还会对照重做音轨与包内音轨解码后的采样。更改乐谱或编码器版本可能导致差异。片头动作音和引擎音分别是 `foley09.ogg` 和 `motor09.ogg`。`audio/effects/` 中的 PCM 是有符号 16 位小端数据，`exit*` 为 48 kHz 单声道，`loop`、`stop`、`jump` 为 24 kHz 双声道。

## 分享和改编

项目自行采用非商业源码共享许可。你可以非商业学习、修改并免费分享有权许可的程序。分享时写明出处和改动，随版附上对应源码，接收者保有同样的权利。具体见 [LICENSE.txt](LICENSE.txt)。

先查看 [画面和音乐的适用条件](ASSETS.md) 及 [署名与来源](CREDITS.txt)。程序里的画面也有各自的来源，部分设计的再分享范围尚未确认。分享前请核对实际使用的内容。本项目不代表任何角色设计者或品牌的官方立场。
