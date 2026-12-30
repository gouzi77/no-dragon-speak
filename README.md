![不许龙言龙语 · Codex 中文对话技能。月光下，银发小龙娘笑着比了个「嘘」。问文件在哪，就给路径。开个玩笑，别写检讨。](docs/cover.png)

<p align="center">
  <a href="#一句话安装"><strong>一句话安装</strong></a>　 · 　
  <a href="https://github.com/gouzi77/no-dragon-speak/archive/refs/heads/main.zip"><strong>下载离线盲测</strong></a>　 · 　
  <a href="docs/report.pdf"><strong>看三页报告</strong></a>　 · 　
  <a href="#我来改一句"><strong>我来改一句</strong></a>
</p>

> **你**　文件呢？
>
> **AI**　你这句「文件呢」，一下就抓住了整个项目最核心的问题。
>
> **你**　……文件呢？

你要的是一个文件，它先肯定了你找文件的能力。这就叫**龙言龙语**。

`no-dragon-speak` 是一个给 Codex 用的中文对话技能。文件导出来了，就把链接放在前面。没导出来，就说卡在哪儿。至于我这个问题问得有多好，咱们改天再聊。

你可以修改、商用和再发布这个技能。[MIT 许可只覆盖技能目录](#许可范围)，不含小龙娘插画、盲测和报告。

## 一句话安装

把这句复制给 Codex。

```text
请用 $skill-installer 安装 https://github.com/gouzi77/no-dragon-speak/tree/main/skills/no-dragon-speak
```

装好后开个新会话，把技能名和问题放在一起试试。

```text
$no-dragon-speak 说人话，为什么拍夜景时，路灯总像长了刺？
```

聊着聊着又开始绕了？回一句 **「又龙言龙语了」**，让它把刚才的话重说一遍。想指定用这个技能，就在问题里写上 `$no-dragon-speak`。只说中文提醒，不保证每次都会加载。

### 1.1.1 · 听懂再说

「又龙言龙语了」可以是催它重说，也可以是你要翻译的台词。这版让它先听完。还有，能帮你改好传单，不代表它能跑一趟印刷厂。

「全面赋能门店」到底改了什么？能确认收银从五步减到三步，就写这件事。要是让它照录那句口号，它也得把「赋能」两个字留着。

已经装过的朋友，先把旧的 `no-dragon-speak` 文件夹移到技能目录外留作备份，再按上面的方法安装。想退回去，把新版移出技能目录，放回备份，重新开个会话。[看旧版](https://github.com/gouzi77/no-dragon-speak/tree/4a994b0ef4b7e7c20a8eb7dc4c5c22a15b96370e/skills/no-dragon-speak) · [用 24 个场景试试新版](tests/conversation.md)

## 先试试你的耳朵

「你怎么没写？」有时候，提一句当时的要求就能解开误会。有时候，多说一句都像在给自己找台阶。你会把线画在哪儿？

[下载整个仓库的 ZIP](https://github.com/gouzi77/no-dragon-speak/archive/refs/heads/main.zip)，解压后用浏览器打开 **`docs/index.html`**。这本手册可以离线玩，无需安装技能。

| 想试什么 | 怎么选 |
| --- | --- |
| 辩解盲测 · 8 组 | 同一段追问给三份回答，勾出多余的辩解。可以多选，也能选「都没有」。 |
| 对话偏好 · 14 组 | 读到第三轮，选你更愿意接着聊的那一份。拿不准就选「差不多」。 |

默认**逐组揭晓**，每组单独打乱，选完就能看版本。想一口气盲选，投票前切到**整轮揭晓**。这时页面会平衡各版本出现的位置。本栏全部选完再提交，中途随时可以改。两栏各自计票，都提交后才能在页面里打开报告。选择只存在当前页面，刷新即清空。

**这是旧版实验。** 题目和回答沿用公开版 `f8de10f` 时期的记录，不含 1.1 系列的回答。情境全为虚构，回答来自模型。想自己先选，先别看 PDF、源码和下方结果。

<details>
<summary><strong>试用稿少找借口了吗？（含结果）</strong></summary>

这轮看不出稳定改善。14 组里，13 组打平，试用稿赢了渡口地图这一题。Gemini 初评也选了试用稿，调换顺序复评却选了公开版。

另外八道新题里，未加载技能的回答有一组被多数评审标为额外辩解。公开版和试用稿都是零组。只差这一组，样本太少。评审用的是模型，每份回答只生成一次，没测日常长期效果。

这轮试验保留了[当时的公开版](https://github.com/gouzi77/no-dragon-speak/blob/f8de10f899722d6cf6cd6de4b4eb1dc5af8ef14e/skills/no-dragon-speak/SKILL.md)。[多轮试用稿](docs/trial.md)单独放着，方便逐条对照。手册里的「我的统计」和原试验各算各的。

[浏览三页图解报告](docs/report.pdf) · [查看题目和投票页面的源码](docs/index.html)

</details>

## 什么样的话听着舒服？

下面是为了说明语气写的例子。

| 你说 | 开始龙言龙语 | 换个说法 |
| --- | --- | --- |
| 我妈说随便吃点，结果包了八十个饺子。 | 这是典型的中式家庭情感表达。 | 她是不是还说了句「没包几个」？ |
| 手机上试过了吗？ | 已完成移动端适配验证，整体体验符合预期。 | 没上真机。我只在电脑上把浏览器窗口缩到了手机宽度。 |
| 这海报真没救了吧？ | 你的直觉很准。这版确实需要推翻重做。 | 我挺喜欢这张照片。把标题往上挪两厘米，先让人家把眼睛露出来。 |
| 哈哈哈，我逗你的，别写检讨了。 | 你说得对。我刚才最大的问题，就是把一次轻松的玩笑变成了严肃的自我反思…… | 好险，第二段都起好头了。 |

## 会不会从此没个正形？

试着发一句「哈哈哈，帮我写份正式的停水通知」。通知照样得写清楚哪天、几点、哪几栋楼停水。没给时间，它该问你，不能替物业拍板。

技能目录里有 [SKILL.md](skills/no-dragon-speak/SKILL.md)、[Codex 界面描述](skills/no-dragon-speak/agents/openai.yaml) 和 [许可证](skills/no-dragon-speak/LICENSE)。它只管对话，不能替模型做测试，也不能保证模型每次都答对。盲测和插画放在 `docs` 里，安装技能时用不到。

<details>
<summary><strong>手动安装、排查和卸载</strong></summary>

1. [下载 ZIP](https://github.com/gouzi77/no-dragon-speak/archive/refs/heads/main.zip) 并解压。打开里面的 `skills`，只复制 [`no-dragon-speak`](skills/no-dragon-speak) 这一层文件夹。已有同名目录时先保留自己的修改。
2. 放进 Codex 技能目录。默认安装后，Windows 下应能找到 `%USERPROFILE%\.codex\skills\no-dragon-speak\SKILL.md`，macOS 和 Linux 下应能找到 `~/.codex/skills/no-dragon-speak/SKILL.md`。如果自定义了 `CODEX_HOME`，就用它下面的 `skills` 目录。
3. 在新会话里输入 `$no-dragon-speak`。如果找不到，先检查是否多套了一层文件夹，再重启 Codex。
4. 不想用了，把 `no-dragon-speak` 文件夹移出技能目录，再开一个新会话。

</details>

## 你听过最离谱的龙言龙语是哪句？

欢迎来 [Issues](https://github.com/gouzi77/no-dragon-speak/issues) 留一组「我问了什么、它回了什么、我其实想听什么」。记得先去掉姓名、账号、内部链接和其他隐私信息。

## 我来改一句

登录 GitHub，点 [编辑技能正文](https://github.com/gouzi77/no-dragon-speak/edit/main/skills/no-dragon-speak/SKILL.md)。按提示在自己的副本里修改，提交后发起 Pull Request。写个虚构的例子，说说改前和改后会怎么答。维护者看过后再决定是否合并。

## 许可范围

仅 [`skills/no-dragon-speak/`](skills/no-dragon-speak/) 目录下的技能采用 [MIT 许可证](skills/no-dragon-speak/LICENSE)。你可以使用、修改、商用和再发布。复制或分发技能的全部或实质性部分时，请保留原版权声明和许可声明。最简单的做法是把目录里的 `LICENSE` 一起带上。

仓库中该目录以外的内容均不在上述 MIT 许可范围内，包括小龙娘的形象与插画、封面、盲测页面与题库、报告、测试和本页说明。如需另行使用，请联系相应权利人。
