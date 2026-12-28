<div align="center">

# 🕰️ Digital Clock

**A soft, flip-card style clock built with plain HTML, CSS and JavaScript.**

![HTML5](https://img.shields.io/badge/HTML5-4a1e36?style=for-the-badge&logo=html5&logoColor=f6e3e6)
![CSS3](https://img.shields.io/badge/CSS3-6b2f4f?style=for-the-badge&logo=css&logoColor=f6e3e6)
![JavaScript](https://img.shields.io/badge/JavaScript-c98a98?style=for-the-badge&logo=javascript&logoColor=2e1022)

<br>

<img src="preview.png" alt="Digital Clock preview: three pink cards showing hours, minutes and seconds on a plum background" width="850">

</div>

---

## ✨ Features

- ⏱️ **Live time** with hours, minutes and seconds, updated every second
- 🌗 **12-hour format** with an AM/PM pill
- 📅 **Full date** showing weekday, month, day and year
- 🃏 **Flip-card look** with split cards, soft shadows and a rose edge
- 📱 **Responsive** sizing that adapts from phones to desktops
- 🪶 **Lightweight**, with no frameworks and no build step

## 🚀 Getting Started

```bash
git clone https://github.com/Priyanshu2272204/Digital-Clock.git
cd "Digital-Clock/Source Code"
```

Then open `index.html` in your browser. That's it!

> An internet connection is needed to load the Fraunces font. Without it, the clock falls back to Georgia.

## 📁 Project Structure

```text
Digital-Clock/
├── Source Code/
│   ├── index.html    # Page structure
│   ├── style.css     # Theme, cards and responsive sizing
│   └── script.js     # Time and date logic
├── Preview.mp4       # Short demo video
├── preview.png       # Screenshot
└── README.md
```

## ⚙️ How It Works

1. `new Date()` reads the current time from your device.
2. `hours % 12 || 12` converts it to 12-hour format.
3. `padStart(2, "0")` keeps every card at two digits.
4. `toLocaleDateString()` formats the date.
5. `setInterval()` refreshes the display every 1000 ms.

## 🎨 Color Palette

| Swatch | Name | Hex |
| :---: | :--- | :--- |
| ![](https://img.shields.io/badge/-%20%20%20%20-4a1e36?style=flat-square) | Plum | `#4a1e36` |
| ![](https://img.shields.io/badge/-%20%20%20%20-2e1022?style=flat-square) | Deep Plum | `#2e1022` |
| ![](https://img.shields.io/badge/-%20%20%20%20-f6e3e6?style=flat-square) | Petal | `#f6e3e6` |
| ![](https://img.shields.io/badge/-%20%20%20%20-e9cbd1?style=flat-square) | Petal Shade | `#e9cbd1` |
| ![](https://img.shields.io/badge/-%20%20%20%20-c98a98?style=flat-square) | Rose | `#c98a98` |

To restyle the clock, edit the variables in `:root` inside `style.css`.

## 🛣️ Ideas for the Future

- [ ] 12/24-hour toggle
- [ ] Animated card flip
- [ ] Theme switcher
- [ ] Alarm and stopwatch

## 🤝 Contributing

Suggestions and pull requests are welcome. Fork the repo, create a branch, and open a PR.

---

<div align="center">

Made with 💗 by [**Priyanshu**](https://github.com/Priyanshu2272204)

⭐ If you like this project, give it a star!

</div>
