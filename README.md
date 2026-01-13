# ⏰ Clock Time Range Picker (Pure JavaScript)

A **lightweight, dependency-free, reusable clock-style time range picker**
built with **pure JavaScript**, supporting **12h / 24h**, **JSON output**,
**validation**, **mobile support**, and **smooth animations**.

✅ No jQuery  
✅ No frameworks  
✅ No Web Components  
✅ Works with forms & APIs  

---

## 📁 Project Structure

```
clock-time-range-picker/
│
├── dist/
│   ├── clock-time-range-picker.js
│   └── style.css
│
├── examples/
│   ├── basic.html
│   ├── form-submit.html
│   └── json-output.html
│
├── README.md
└── LICENSE
```

---

## ✨ Features

- 🕒 Clock-style hour & minute selection
- ⏱ Configurable minute step (5, 10, 15, 30…)
- 🌓 12-hour (AM/PM) or true 24-hour mode
- 📦 JSON output (API-ready)
- ✔ End time validation (end > start)
- 🎯 Single input UI
- 🖱 Click outside to close
- 📱 Mobile touch support
- 🎨 Dark mode (per picker)
- 🔁 Multiple pickers per page
- ⚡ Smooth open/close animation

---

## 📦 Installation

### 1️⃣ Include CSS
```html
<link rel="stylesheet" href="dist/style.css">
```

### 2️⃣ Include JavaScript
```html
<script src="dist/clock-time-range-picker.js"></script>
```

---

## 🚀 Basic Usage

### HTML
```html
<div class="wrapper">
  <input class="time-range-input form-control"
         placeholder="hh:mm – hh:mm"
         readonly>

  <input type="hidden" name="office_start">
  <input type="hidden" name="office_end">
</div>
```

### JavaScript
```js
new ClockTimeRangePicker(".time-range-input");
```

---

## ⚙ Configuration Options

```js
new ClockTimeRangePicker(".time-range-input", {
    autoClose: true,
    minuteStep: 15,
    format24: true,
    output: "json"
});
```

| Option | Type | Default | Description |
|------|------|--------|------------|
| `autoClose` | boolean | `true` | Auto close picker |
| `minuteStep` | number | `5` | Minute interval |
| `format24` | boolean | `false` | Enable 24-hour mode |
| `output` | string | `"string"` | `"string"` or `"json"` |

---

## 🕒 12-Hour vs 24-Hour Mode

### 12-Hour
```js
format24: false
```
Output:
```
9:15 AM – 6:45 PM
```

### 24-Hour
```js
format24: true
```
Output:
```
08:15 – 18:45
```

---

## 📦 JSON Output (API Ready)

When `output: "json"` is enabled:

```json
{
  "start": "08:15",
  "end": "18:45",
  "startMinutes": 495,
  "endMinutes": 1125
}
```

### JavaScript Access
```js
input.valueJson;
```

### Dataset Access
```js
JSON.parse(input.dataset.value);
```

---

## 📝 Form Submit with JavaScript

### HTML
```html
<form id="timeForm">
  <input class="time-range-input" readonly>
  <input type="hidden" name="time_json">
  <button type="submit">Submit</button>
</form>
```

### JavaScript
```js
document.getElementById("timeForm").addEventListener("submit", e => {
    e.preventDefault();

    const input = document.querySelector(".time-range-input");

    if (!input.valueJson) {
        alert("Please select a time range");
        return;
    }

    document.querySelector("[name=time_json]").value =
        JSON.stringify(input.valueJson);

    console.log("Submitted JSON:", input.valueJson);
});
```

---

## 🧩 Backend Examples

### PHP
```php
$data = json_decode($_POST['time_json'], true);
```

### Laravel
```php
$request->input('time_json');
```

### Node / Express
```js
req.body.time_json;
```

---

## 📱 Mobile Support

- Touch friendly
- Tap outside to close
- Responsive layout
- No hover dependency

---

## 🌐 Browser Support

| Browser | Supported |
|------|-----------|
| Chrome | ✅ |
| Firefox | ✅ |
| Edge | ✅ |
| Safari | ✅ |
| Mobile Browsers | ✅ |

---

## 📄 License

MIT License — free for personal and commercial use.

---

## ❤️ Credits

Built with ❤️ using **pure JavaScript**.
