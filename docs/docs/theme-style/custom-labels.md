
> 兼容说明：旧文章中使用的 `joe-*` 自定义标签仍保留兼容；新文章建议使用下方 `virelo-*` 标签。

## 居中标题



```HTML
<virelo-mtitle title="牛鞭牛鞭"></virelo-mtitle>
```

行内代码


```
`Virelo`
```

## 代码块

```HTML
\```html
<html>
  <head>
    <title>标题</title>
  </head>
  <body>
    <p>远上寒山石径斜，白云生处有人家。</p>
  </body>
</html>
\```
```

### 表格元素

## 居中


```text
| 表头 1 | 表头 2 | 表头 3 |
| :----: | :----: | :----: |
| 内容 1 | 内容 2 | 内容 3 |
```

## 右对齐


```text
| 表头 1 | 表头 2 | 表头 3 |
| -----: | -----: | -----: |
| 内容 1 | 内容 2 | 内容 3 |
```

### 按钮元素

## 多彩按钮



```HTML
<virelo-abtn color="#409eff" content="多彩按钮"></virelo-abtn>
```

## 带图标按钮


```HTML
<virelo-abtn icon="fa-bell" content="带图标按钮"></virelo-abtn>
```

## 圆角按钮



```HTML
<virelo-abtn radius="12px" content="圆角按钮"></virelo-abtn>
```

## 搭配在一起使用


```HTML
<virelo-abtn
  color="#409eff"
  icon="fa-bell"
  href="#"
  radius="3px"
  content="搭配在一起"></virelo-abtn>
```

## 便条按钮


```HTML
<virelo-anote href="#" type="secondary" content="便条按钮"></virelo-anote>
<virelo-anote icon="fa-bus" href="#" type="success" content="便条按钮"></virelo-anote>
<virelo-anote icon="fa-bus" href="#" type="warning" content="便条按钮"></virelo-anote>
<virelo-anote icon="fa-bus" href="#" type="error" content="便条按钮"></virelo-anote>
<virelo-anote icon="fa-bus" href="#" type="info" content="便条按钮"></virelo-anote>
```

## 复制按钮


```HTML
<virelo-copy
  title="点击复制"
  content="这是一段美好的鸡汤文"
  color="green"
  bold></virelo-copy>
```

## 标签按钮


```HTML
<virelo-anote
  icon="fa-download"
  href="#"
  type="success"
  content="标签按钮"></virelo-anote>
```

## 网盘按钮



```HTML
<virelo-cloud type="default" url="" password=""></virelo-cloud>
<virelo-cloud type="360" url="" password=""></virelo-cloud>
<virelo-cloud type="bd" url="" password="bn6f"></virelo-cloud>
<virelo-cloud type="ty" url="" password=""></virelo-cloud>
<virelo-cloud type="ct" url="" password=""></virelo-cloud>
<virelo-cloud type="wy" url="" password=""></virelo-cloud>
<virelo-cloud type="github" url="" password=""></virelo-cloud>
<virelo-cloud type="gitee" url="" password=""></virelo-cloud>
<virelo-cloud type="lz" url="" password=""></virelo-cloud>
<virelo-cloud type="ad" url="" password=""></virelo-cloud>
```

### 装饰元素

## 分割线

---

## 跑马灯

<span class="virelo_lamp"></span>

```HTML
<span class="virelo_lamp"></span>
```

## 进度条


```HTML
<virelo-progress percentage="50%" color="#6ce766"></virelo-progress>
```

## 彩色虚线

```HTML
<virelo-dotted></virelo-dotted>
<virelo-dotted startcolor="#1772e8" endcolor="#4cd327"></virelo-dotted>
```

## Tabs


```HTML
<virelo-tabs>
  <div class="_tpl">
    {tabs-pane 第一个}单身狗的故事{/tabs-pane}
    {tabs-pane 第二个}小说家的故事{/tabs-pane}
  </div>
</virelo-tabs>
```

## 时间线

```HTML
<virelo-timeline>
 <div class="_tpl">
   {timeline-item 2020}10元{/timeline-item}
   {timeline-item 2021}20元{/timeline-item}
   {timeline-item 2022}100元{/timeline-item}
 </div>
</virelo-timeline>
```

## 视频播放


```HTML
<virelo-dplayer src="https://stream7.iqilu.com/10339/upload_transcode/202002/17/20200217101826WjyFCbUXQ2.mp4"></virelo-dplayer>
```

## Bilibili 视频


```HTML
<virelo-bilibili bvid="BV12h411k7vr"></virelo-bilibili>
```

## PDF预览


```HTML
<virelo-pdf src="/upload/Node的设计与实现-0a7b571b1a5b4a0d8f810a253afe7077.pdf"></virelo-pdf>
```

## 网易云歌单

```HTML
<virelo-mlist id="6800335663"></virelo-mlist>
```

## 网易云单曲


```HTML
<virelo-music id="1303046498"></virelo-music>
```

## 音乐播放器

```HTML
<virelo-mp3
  name="天生狂野-柴古唐斯主题曲"
  url="https://bbchin.com/upload/2022/04/%E5%A4%A9%E7%94%9F%E7%8B%82%E9%87%8E-%E6%9F%B4%E5%8F%A4%E5%94%90%E6%96%AF%E4%B8%BB%E9%A2%98%E6%9B%B2.mp3"
  theme="red"
  cover="https://bbchin.com/upload/2022/04/cgts.png"
  autoplay></virelo-mp3>
```

### 提示元素



```HTML
<virelo-message type="info" content="普通消息"></virelo-message>
<virelo-message type="warning" content="警告消息"></virelo-message>
<virelo-message type="error" content="错误消息"></virelo-message>
```

### 提示注意事项

> 以上大部分为 webcomponents 组件，且仅在使用 Virelo 主题时才能生效，请根据实际情况使用。
>
> 组件定义文件见主题目录下的 assets/js/custom.js。
