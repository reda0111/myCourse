# Full Stack JavaScript Learning Platform

تطبيق تعليمي شامل لتعلم Full Stack Development باستخدام جافا سكريبت — يجمع بين Express.js في الخلفية و HTML/CSS/JS في الواجهة الأمامية.

## 🎯 الميزات

- **Server Backend:** Express.js مع REST APIs
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Real-time Communication:** API endpoints للتواصل بين Frontend و Backend
- **VS Code Integration:** إعدادات احترافية للتطوير والتصحيح
- **Code Quality:** ESLint + Prettier للتنسيق والفحص
- **Responsive Design:** واجهة متجاوبة على جميع الأجهزة
- **Multilingual:** دعم اللغة العربية والإنجليزية

## 📁 هيكل المشروع

```
fullstack-js-learning/
├── .vscode/
│   ├── settings.json      # إعدادات VS Code
│   ├── launch.json        # تكوين التصحيح
│   └── tasks.json         # المهام المخصصة
├── src/
│   └── server.js          # Express server
├── public/
│   ├── index.html         # الصفحة الرئيسية
│   ├── style.css          # الأنماط
│   └── script.js          # عمليات Frontend
├── package.json           # اعتماديات المشروع
├── .eslintrc.json         # ESLint config
├── .prettierrc.json       # Prettier config
└── README.md              # توثيق المشروع
```

## 🚀 البدء السريع

### 1. تثبيت Dependencies

```bash
npm install
```

### 2. تشغيل السرفر

#### الوضع العادي:

```bash
npm start
```

#### الوضع التطويري (مع nodemon):

```bash
npm run dev
```

### 3. فتح المتصفح

افتح المتصفح واذهب إلى:

```
http://localhost:3000
```

## 📚 API Endpoints

### GET `/api/hello`

رسالة ترحيب من السرفر.

**مثال الرد:**

```json
{
  "message": "مرحبا بك في تطبيق Full Stack JavaScript!",
  "timestamp": "2026-02-02T10:30:00.000Z",
  "status": "success"
}
```

### GET `/api/data`

الحصول على قائمة المواضيع التعليمية.

**مثال الرد:**

```json
{
  "topics": [
    "HTML & CSS Basics",
    "JavaScript Fundamentals",
    ...
  ],
  "level": "Beginner to Intermediate"
}
```

### POST `/api/message`

إرسال رسالة للسرفر ليعالجها وترجعها.

**طلب:**

```json
{
  "message": "مرحبا"
}
```

**مثال الرد:**

```json
{
  "received": "مرحبا",
  "processed": "مرحبا",
  "timestamp": "2026-02-02T10:30:00.000Z",
  "status": "success"
}
```

## 🔧 أوامر npm

```bash
npm start          # تشغيل السرفر العادي
npm run dev        # تشغيل مع nodemon (للتطوير)
npm run lint       # فحص الأخطاء باستخدام ESLint
npm run format     # تنسيق الكود باستخدام Prettier
```

## 🎓 إعدادات VS Code

### ميزات إعدادات VS Code:

- ✅ **Auto Format on Save:** تنسيق تلقائي عند الحفظ
- ✅ **Linting:** فحص أخطاء الكود الفورية
- ✅ **Debugging:** تصحيح عبر Chrome/Node Debugger
- ✅ **Tasks:** تشغيل npm commands مباشرة من VS Code
- ✅ **Exclude:** تجاهل `node_modules` و `dist` من البحث

### اختصارات مفيدة:

| الاختصار       | الإجراء                  |
| -------------- | ------------------------ |
| `F5`           | بدء التصحيح (Debug)      |
| `Ctrl+Shift+B` | تشغيل Task (npm install) |
| `Ctrl+Shift+D` | فتح Debug view           |
| `Ctrl+Shift+P` | فتح Command Palette      |
| `Alt+Up/Down`  | تحريك السطر              |
| `Ctrl+/`       | تعليق/إلغاء تعليق        |

## 🐛 التصحيح (Debugging)

### التصحيح في Backend (Node.js):

1. ضع breakpoints في `src/server.js`
2. اضغط `F5` أو اختر "Debug with nodemon" من Command Palette
3. سيتوقف التنفيذ عند أول breakpoint

### التصحيح في Frontend (Chrome):

1. اضغط `F12` في المتصفح لفتح Developer Tools
2. استخدم Console tab لرؤية console.log outputs
3. استخدم Network tab لرؤية API requests

## 📖 دليل التعلم الخطوة بخطوة

### الخطوة 1: فهم البنية

- اقرأ `server.js` لفهم كيف يعمل Express
- ادرس `index.html` و `style.css` للواجهة الأمامية
- تابع `script.js` لفهم العمليات على الجانب الأمامي

### الخطوة 2: التعديل والتجريب

- عدّل الرسالة الترحيبية في `server.js`
- أضف endpoint جديد
- عدّل styling في `style.css`

### الخطوة 3: التصحيح والفحص

```bash
npm run lint      # اكتشف الأخطاء
npm run format    # نسّق الكود تلقائياً
```

### الخطوة 4: بناء ميزات جديدة

- أضف endpoint جديد في `server.js`
- استدعها من `script.js` باستخدام `fetch()`
- عدّل الواجهة لعرض البيانات الجديدة

## 🌟 نصائح احترافية

### 1. استخدام Console للتصحيح

```javascript
// في script.js
console.log('Debug:', data);
console.warn('Warning:', error);
console.error('Error:', error);
```

### 2. التعامل مع الأخطاء (Error Handling)

```javascript
try {
  const response = await fetch('/api/endpoint');
  const data = await response.json();
} catch (error) {
  console.error('Error:', error);
}
```

### 3. استخدام المتغيرات البيئية

قم بإنشاء `.env` file:

```
PORT=3000
NODE_ENV=development
```

### 4. Git Workflow

```bash
git init
git add .
git commit -m "initial commit"
```

## 📝 متطلبات النظام

- Node.js v14+ (أفضل v18+)
- npm v6+
- VS Code (اختياري ولكن موصى به)
- متصفح حديث (Chrome, Edge, Firefox)

## 🦙 كيفية تثبيت Ollama

Ollama هو أداة لتشغيل نماذج اللغة الكبيرة محلياً.

### على Windows 10:

1. قم بزيارة الموقع الرسمي: https://ollama.com/download وتحميل مثبت Windows.

2. قم بتشغيل الملف المثبت واتبع التعليمات على الشاشة لإكمال التثبيت.

3. بعد التثبيت، افتح Command Prompt أو PowerShell وتحقق من التثبيت:

   ```
   ollama --version
   ```

4. قم بسحب نموذج للبدء، على سبيل المثال:

   ```
   ollama pull qwen2.5-coder:7b
   ```

5. قم بتشغيل النموذج:
   ```
   ollama run qwen2.5-coder:7b
   ```

إذا واجهت مشاكل، تأكد من أن نظامك يلبي المتطلبات (Windows 10 أو أحدث، مع تمكين الافتراضية في BIOS إذا لزم الأمر).

## 🔗 موارد إضافية

- [Express.js Documentation](https://expressjs.com/)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSS-Tricks](https://css-tricks.com/)
- [Web.dev](https://web.dev/)

## 📞 الدعم والمساعدة

إذا واجهت مشاكل:

1. تحقق من وجود Node.js:

   ```bash
   node -v
   npm -v
   ```

2. أعد تثبيت المشاريع:

   ```bash
   rm -rf node_modules
   npm install
   ```

3. تأكد من أن السرفر يعمل على المنفذ الصحيح:
   ```bash
   netstat -an | find "3000"
   ```

## 📄 الترخيص

هذا المشروع مرخص تحت MIT License

---

**Created with ❤️ for JavaScript Learners**
