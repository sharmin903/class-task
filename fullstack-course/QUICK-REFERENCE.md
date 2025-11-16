# 📖 Quick Reference Guide

A handy reference for common concepts, syntax, and commands you'll use throughout the course.

## HTML Quick Reference

### Basic Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
</head>
<body>
    <!-- Content here -->
</body>
</html>
```

### Common Elements
```html
<!-- Headings -->
<h1>Main Heading</h1>
<h2>Subheading</h2>

<!-- Paragraph -->
<p>This is a paragraph.</p>

<!-- Link -->
<a href="https://example.com">Link Text</a>

<!-- Image -->
<img src="image.jpg" alt="Description">

<!-- List -->
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
</ul>

<!-- Form -->
<form action="/submit" method="POST">
    <input type="text" name="username" required>
    <button type="submit">Submit</button>
</form>
```

## CSS Quick Reference

### Selectors
```css
/* Element */
p { color: blue; }

/* Class */
.my-class { color: red; }

/* ID */
#my-id { color: green; }

/* Descendant */
div p { color: purple; }

/* Child */
div > p { color: orange; }

/* Pseudo-class */
a:hover { color: pink; }
```

### Box Model
```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 2px solid black;
    margin: 10px;
    box-sizing: border-box; /* Recommended */
}
```

### Flexbox
```css
.container {
    display: flex;
    justify-content: center; /* horizontal */
    align-items: center; /* vertical */
    gap: 1rem;
}
```

### Grid
```css
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
}
```

### Responsive Design
```css
/* Mobile first */
.element { width: 100%; }

/* Tablet */
@media (min-width: 768px) {
    .element { width: 50%; }
}

/* Desktop */
@media (min-width: 1024px) {
    .element { width: 33.33%; }
}
```

## JavaScript Quick Reference

### Variables
```javascript
const name = "John"; // Cannot reassign
let age = 25; // Can reassign
var old = "avoid"; // Old way, avoid
```

### Data Types
```javascript
const string = "Hello";
const number = 42;
const boolean = true;
const array = [1, 2, 3];
const object = { key: "value" };
const nullValue = null;
const undefinedValue = undefined;
```

### Functions
```javascript
// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}

// Arrow function
const greet = (name) => `Hello, ${name}!`;

// Arrow function (multiple lines)
const calculate = (a, b) => {
    const sum = a + b;
    return sum;
};
```

### Arrays
```javascript
const arr = [1, 2, 3, 4, 5];

arr.push(6); // Add to end
arr.pop(); // Remove from end
arr.unshift(0); // Add to start
arr.shift(); // Remove from start

// Iteration
arr.forEach(item => console.log(item));
arr.map(item => item * 2);
arr.filter(item => item > 2);
arr.reduce((sum, item) => sum + item, 0);
```

### Objects
```javascript
const person = {
    name: "John",
    age: 30,
    greet() {
        return `Hello, I'm ${this.name}`;
    }
};

// Access properties
person.name; // Dot notation
person["age"]; // Bracket notation

// Destructuring
const { name, age } = person;
```

### Async/Await
```javascript
// Promise
fetch('https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));

// Async/Await
async function fetchData() {
    try {
        const response = await fetch('https://api.example.com/data');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
```

### DOM Manipulation
```javascript
// Select elements
const element = document.getElementById('myId');
const elements = document.querySelectorAll('.myClass');

// Modify content
element.textContent = 'New text';
element.innerHTML = '<strong>Bold text</strong>';

// Modify attributes
element.setAttribute('class', 'new-class');
element.classList.add('another-class');
element.classList.remove('old-class');
element.classList.toggle('active');

// Create and append
const newDiv = document.createElement('div');
newDiv.textContent = 'Hello';
document.body.appendChild(newDiv);

// Event listeners
element.addEventListener('click', () => {
    console.log('Clicked!');
});
```

## Node.js Quick Reference

### File System
```javascript
const fs = require('fs');

// Read file (async)
fs.readFile('file.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});

// Write file
fs.writeFile('file.txt', 'content', (err) => {
    if (err) throw err;
    console.log('File written');
});

// Promises version
const fs = require('fs').promises;
const data = await fs.readFile('file.txt', 'utf8');
```

### HTTP Server
```javascript
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

## Express.js Quick Reference

### Basic Setup
```javascript
const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    res.send('Hello World');
});

app.post('/api/users', (req, res) => {
    const user = req.body;
    res.status(201).json(user);
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

### REST API Routes
```javascript
// GET all
app.get('/api/items', (req, res) => {
    res.json(items);
});

// GET one
app.get('/api/items/:id', (req, res) => {
    const item = items.find(i => i.id === req.params.id);
    res.json(item);
});

// POST (create)
app.post('/api/items', (req, res) => {
    const newItem = req.body;
    items.push(newItem);
    res.status(201).json(newItem);
});

// PUT (update)
app.put('/api/items/:id', (req, res) => {
    const item = items.find(i => i.id === req.params.id);
    Object.assign(item, req.body);
    res.json(item);
});

// DELETE
app.delete('/api/items/:id', (req, res) => {
    items = items.filter(i => i.id !== req.params.id);
    res.status(204).send();
});
```

## Git Commands

```bash
# Initialize repository
git init

# Clone repository
git clone <url>

# Check status
git status

# Add files
git add .
git add filename.js

# Commit
git commit -m "Commit message"

# Push to remote
git push origin main

# Pull from remote
git pull origin main

# Create branch
git branch feature-name
git checkout feature-name
# Or combined:
git checkout -b feature-name

# Merge branch
git checkout main
git merge feature-name
```

## NPM Commands

```bash
# Initialize project
npm init
npm init -y # Skip questions

# Install package
npm install package-name
npm install -D package-name # Dev dependency
npm install -g package-name # Global

# Install from package.json
npm install

# Run script
npm run script-name
npm start
npm test

# Update packages
npm update

# Remove package
npm uninstall package-name
```

## HTTP Status Codes

### Success (2xx)
- **200** OK - Request succeeded
- **201** Created - Resource created
- **204** No Content - Success, no content to return

### Client Errors (4xx)
- **400** Bad Request - Invalid request
- **401** Unauthorized - Authentication required
- **403** Forbidden - No permission
- **404** Not Found - Resource not found
- **422** Unprocessable Entity - Validation error

### Server Errors (5xx)
- **500** Internal Server Error - Server error
- **503** Service Unavailable - Server overloaded

## Keyboard Shortcuts (VS Code)

- **Ctrl/Cmd + S** - Save
- **Ctrl/Cmd + /** - Toggle comment
- **Ctrl/Cmd + D** - Select next occurrence
- **Alt + Up/Down** - Move line up/down
- **Shift + Alt + Down** - Copy line down
- **Ctrl/Cmd + P** - Quick file open
- **Ctrl/Cmd + Shift + P** - Command palette
- **Ctrl/Cmd + `** - Toggle terminal
- **F12** - Go to definition
- **Ctrl/Cmd + Space** - Trigger suggestions

## Browser DevTools

- **F12** - Open DevTools
- **Ctrl/Cmd + Shift + C** - Inspect element
- **Ctrl/Cmd + Shift + J** - Console
- **Ctrl/Cmd + Shift + M** - Toggle device toolbar (responsive)
- **Ctrl/Cmd + R** - Reload page
- **Ctrl/Cmd + Shift + R** - Hard reload (clear cache)

---

*Bookmark this page for quick reference throughout your learning journey!*
