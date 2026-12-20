[![build-shotcut-linux](https://github.com/mltframework/shotcut/workflows/build-shotcut-linux/badge.svg)](https://github.com/mltframework/shotcut/actions?query=workflow%3Abuild-shotcut-linux+is%3Acompleted+branch%3Amaster)
[![build-shotcut-macos](https://github.com/mltframework/shotcut/workflows/build-shotcut-macos/badge.svg)](https://github.com/mltframework/shotcut/actions?query=workflow%3Abuild-shotcut-macos+is%3Acompleted+branch%3Amaster)
[![build-shotcut-windows](https://github.com/mltframework/shotcut/workflows/build-shotcut-windows/badge.svg)](https://github.com/mltframework/shotcut/actions?query=workflow%3Abuild-shotcut-windows+is%3Acompleted+branch%3Amaster)

# Shotcut - 免费、开源、跨平台的**视频编辑器**

<div align="center">

<img src="https://www.shotcut.org/assets/img/screenshots/Shotcut-18.11.18.png" alt="截图" />

</div>

- 功能特性：https://www.shotcut.org/features/
- 路线图：https://www.shotcut.org/roadmap/

## 安装

二进制版本会定期构建，可从 https://www.shotcut.org/download/ 获取。

## 贡献者

- Dan Dennedy <<http://www.dennedy.org>>：主要作者
- Brian Matherly <<code@brianmatherly.com>>：贡献者

## 依赖项

Shotcut 的直接依赖（动态链接或运行时强依赖）包括：

- [MLT](https://www.mltframework.org/)：多媒体创作框架
- [Qt 6（最低 6.4）](https://www.qt.io/)：应用与界面框架
- [FFTW](https://fftw.org/)
- [FFmpeg](https://www.ffmpeg.org/)：多媒体格式与编解码库
- [Frei0r](https://www.dyne.org/software/frei0r/)：视频插件
- [SDL](http://www.libsdl.org/)：跨平台音频播放

更完整的列表（包括间接依赖和随附打包的依赖）请见 https://shotcut.org/credits/。

## 许可证

GPLv3。参见 [COPYING](https://github.com/mltframework/shotcut/blob/master/COPYING)。

## 如何构建

**警告**：构建 Shotcut 只应留给 Beta 测试人员或清楚自己在做什么的贡献者。

### Qt Creator

构建并试用 Shotcut 开发版最快的方式是通过 [Qt Creator](https://www.qt.io/download#qt-creator)。

### 从命令行构建

首先，检查依赖项是否已满足，并确认各种路径已正确设置，以便找到不同的库和头文件（Qt、MLT、frei0r 等）。

#### 配置

在一个用于构建的新目录中（与源代码分开）：

```
cmake -DCMAKE_INSTALL_PREFIX=/usr/local/ /path/to/shotcut
```

我们建议在上面的命令中添加 `-GNinja` 来使用 Ninja 生成器。

#### 构建

```
cmake --build .
```

#### 安装

如果不执行安装，Shotcut 在运行时可能会失败，因为它找不到运行时读取的 QML 文件。

```
cmake --install .
```

## 翻译

如果你想将 Shotcut 翻译成其他语言，请使用 [Transifex](https://explore.transifex.com/ddennedy/shotcut/)。
