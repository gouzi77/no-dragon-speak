# 不许龙言龙语 🐉

> **你**　文件呢？
>
> **AI**　你这句「文件呢」，一下就抓住了整个项目最核心的问题。
>
> **你**　……文件呢？

这就叫**龙言龙语**。你要的是一个文件，它先肯定了你找文件的能力。

`no-dragon-speak` 是一个给 **Codex** 用的中文对话技能。文件导出来了，就把链接放在前面。没导出来，就说卡在哪儿。至于我这个问题问得有多好，咱们改天再聊。

## 一句话安装

把这句复制给 Codex。

```text
请用 $skill-installer 安装 https://github.com/gouzi77/no-dragon-speak/tree/main/skills/no-dragon-speak
```

装好后开个新会话，输入 `$no-dragon-speak` 就能明确调用。聊着聊着又开始绕了？回一句 **「又龙言龙语了」**，让它把刚才的话重说一遍。

## 它还管什么？

下面都是虚构的对话，图个直观。

### 别把家常聊成社会学

> **你**　我妈说随便吃点，结果包了八十个饺子。
>
> 🐉　这是典型的中式家庭情感表达。
>
> 💬　她是不是还说了句「没包几个」？

### 别把没测过说得那么像测过

> **你**　手机上试过了吗？
>
> 🐉　已完成移动端适配验证，整体体验符合预期。
>
> 💬　没上真机。我只在电脑上把浏览器窗口缩到了手机宽度。

### 别看我脸色打分

> **你**　这海报真没救了吧？
>
> 🐉　你的直觉很准。这版确实需要推翻重做。
>
> 💬　我挺喜欢这张照片。把标题往上挪两厘米，先让人家把眼睛露出来。

### 还有，别为写检讨再写一份检讨

> **你**　哈哈哈，我逗你的，别写检讨了。
>
> 🐉　你说得对。我刚才最大的问题，就是把一次轻松的玩笑变成了严肃的自我反思……
>
> 💬　好险，第二段都起好头了。

## 会不会从此没个正形？

试着发一句「哈哈哈，帮我写份正式的停水通知」。通知照样得写清楚哪天、几点、哪几栋楼停水。没给时间，它该问你，不能替物业拍板。

这个技能只管对话。它不能替模型做测试，也不能保证模型每次都答对。想看看它具体怎么写的，点开 [SKILL.md](skills/no-dragon-speak/SKILL.md) 就能读完。另一个文件是 [Codex 界面描述](skills/no-dragon-speak/agents/openai.yaml)，没有脚本或后台服务。

<details>
<summary><strong>手动安装、排查和卸载</strong></summary>

1. [下载 ZIP](https://github.com/gouzi77/no-dragon-speak/archive/refs/heads/main.zip) 并解压。打开里面的 `skills`，只复制 [`no-dragon-speak`](skills/no-dragon-speak) 这一层文件夹。已有同名目录时先保留自己的修改。
2. 放进 Codex 技能目录。默认安装后，Windows 下应能找到 `%USERPROFILE%\.codex\skills\no-dragon-speak\SKILL.md`，macOS 和 Linux 下应能找到 `~/.codex/skills/no-dragon-speak/SKILL.md`。如果自定义了 `CODEX_HOME`，就用它下面的 `skills` 目录。
3. 在新会话里输入 `$no-dragon-speak`。如果找不到，先检查是否多套了一层文件夹，再重启 Codex。
4. 不想用了，把 `no-dragon-speak` 文件夹移出技能目录，再开一个新会话。

</details>

## 你听过最离谱的龙言龙语是哪句？

欢迎来 [Issues](https://github.com/gouzi77/no-dragon-speak/issues) 留一组「我问了什么、它回了什么、我其实想听什么」。记得先去掉姓名、账号、内部链接和其他隐私信息。
