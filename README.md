# Form Builder

A powerful, interactive form builder application that allows users to create custom forms without writing code. Built with vanilla HTML, CSS, and JavaScript, this project demonstrates advanced DOM manipulation, event handling, and dynamic content generation.

## 🎯 Project Overview

The Form Builder is a fully functional form creation tool that enables non-technical users to:
- Add various field types (text, email, password, number, radio, checkbox, dropdown, textarea)
- Configure field properties (labels, placeholders, required status, options)
- Reorder fields using drag-and-drop
- Edit and delete fields
- Save form structures to localStorage
- Export generated forms as standalone HTML files
- Preview forms in real-time

This project is perfect for a web development portfolio as it showcases:
- Advanced JavaScript event handling
- Dynamic DOM element creation
- Drag-and-drop API implementation
- Local Storage API usage
- Modal dialog management
- Export functionality
- Responsive UI design

## ✨ Features

### Core Features
✅ **Multiple Field Types** - Text, Email, Password, Number, Radio, Checkbox, Dropdown, Textarea
✅ **Live Preview** - See your form as you build it
✅ **Field Configuration** - Set labels, placeholders, options, and required status
✅ **Edit Fields** - Modify any field after adding it
✅ **Delete Fields** - Remove unwanted fields with confirmation
✅ **Drag & Drop** - Reorder fields by dragging
✅ **Field Counter** - Shows how many fields are in your form

### Advanced Features
✅ **Form Persistence** - Auto-save forms to localStorage
✅ **Export to HTML** - Generate standalone HTML files
✅ **Dark Mode** - Toggle between light and dark themes
✅ **Form Validation** - Prevent empty labels and invalid configurations
✅ **XSS Protection** - HTML escaping for security
✅ **Responsive Design** - Works on desktop, tablet, and mobile

### UI/UX Features
✅ **Toast Notifications** - Visual feedback for actions
✅ **Help Modal** - Built-in documentation
✅ **Empty State** - Clear guidance when no fields exist
✅ **Smooth Animations** - Polished user interface
✅ **Accessibility** - Proper labels and semantic HTML
✅ **Modal Dialogs** - Clean, focused form configuration

## 🛠️ Technologies Used

- **HTML5** - Semantic structure with proper form elements
- **CSS3** - Flexbox, Grid, animations, media queries, CSS variables
- **JavaScript ES6+** - DOM manipulation, event handling, localStorage
- **Font Awesome** - Icons for UI elements

## 📁 Project Structure

```
FormBuilder/
│
├── index.html          # Main HTML with form builder interface
├── css/
│   └── style.css       # Complete styling with animations
├── js/
│   └── script.js       # All functionality and interactivity
└── README.md           # This file
```

## 🚀 How to Use

### Opening the Application
1. Open `index.html` in a modern web browser
2. The interface shows a two-column layout: field selection (left) and form preview (right)

### Adding Fields
1. **Click a field type button** on the left panel (e.g., "Text Input", "Email", "Radio Button")
2. **Configure the field** in the modal dialog that appears:
   - Enter the field label (required)
   - Optional: Add placeholder text (for text-like fields)
   - Optional: Add options (for radio, checkbox, dropdown fields)
   - Optional: Mark as required
3. **Click "Add Field"** to add it to your form
4. The field appears immediately in the preview

### Editing Fields
1. Click the **edit icon** (pencil) next to any field in the preview
2. Modify the field configuration in the modal
3. Click **"Update Field"** to save changes

### Deleting Fields
1. Click the **delete icon** (trash) next to any field
2. Confirm the deletion in the dialog
3. The field is removed immediately

### Reordering Fields
1. **Click and drag** the handle icon (six dots) on the left of any field
2. Drag the field to the desired position
3. Drop to reorder - the form updates in real-time

### Saving Your Form
1. Click **"Save Form"** button in the left panel
2. Your form structure is saved to browser localStorage
3. Click the button again to update the saved form
4. When you reload the page, your form will be automatically restored

### Exporting Your Form
1. Click **"Export HTML"** button in the left panel
2. A modal displays the complete HTML code
3. Click **"Copy to Clipboard"** to copy the code
4. Paste the HTML into your project
5. The exported form is fully styled and functional

### Clearing Your Form
1. Click **"Clear All"** button in the left panel
2. Confirm the action (cannot be undone)
3. All fields and saved data are deleted

## 📋 Supported Field Types

### Input Fields
- **Text Input** - Single-line text entry field
  - Supports placeholder text
  - Can be marked as required

- **Email** - Email address input with validation
  - Supports placeholder
  - Can be marked as required

- **Password** - Hidden password input
  - Supports placeholder
  - Can be marked as required

- **Number** - Numeric input only
  - Supports placeholder
  - Can be marked as required

### Selection Fields
- **Radio Button** - Select one option from multiple choices
  - Add options (one per line)
  - Can be marked as required

- **Checkbox** - Select multiple options
  - Add options (one per line)
  - Multiple selections allowed

- **Dropdown** - Select from dropdown list
  - Add options (one per line)
  - Can be marked as required

### Text Area
- **Textarea** - Multi-line text input
  - Supports placeholder
  - Can be marked as required

## 💾 Local Storage

Forms are automatically saved to localStorage under the key `formBuilder_v1`. Each field includes:
- Unique ID
- Field type
- Label
- Placeholder (if applicable)
- Options (for selection fields)
- Required status

The form loads automatically on page refresh.

## ⚙️ Configuration

To customize the Form Builder, edit these sections in `js/script.js`:

```javascript
// Storage and theme keys
const STORAGE_KEY = 'formBuilder_v1';
const THEME_KEY = 'formBuilderTheme_v1';
```

## 🎨 Color Scheme

### Light Mode (Default)
- Background: `#f5f8fc`
- Card: `#ffffff`
- Text: `#0c2330`
- Accent: `#2b8cff`
- Success: `#22c55e`
- Danger: `#ef4444`

### Dark Mode
- Background: `#0a1419`
- Card: `#1a2332`
- Text: `#e8f0f7`
- Accent: `#4a9eff`

All colors are CSS variables, making customization easy.

## 📱 Responsive Breakpoints

- **Desktop (1024px+)**: Full two-column layout
- **Tablet (768px - 1023px)**: Adjusted column widths
- **Mobile (480px - 767px)**: Stacked layout with field grid
- **Small Mobile (<480px)**: Single column, compact design

## ✅ Testing Checklist

- [x] Add all field types - works correctly
- [x] Configure field properties - saves properly
- [x] Edit existing fields - updates in real-time
- [x] Delete fields - removes with confirmation
- [x] Drag and drop - reorders smoothly
- [x] Save form - persists to localStorage
- [x] Load form - restores on page reload
- [x] Export HTML - generates valid HTML
- [x] Copy code - copies to clipboard
- [x] Dark mode - toggles and persists
- [x] Form validation - prevents empty labels
- [x] Responsive - works on all screen sizes
- [x] No console errors - clean output

## 🎁 Bonus Features Implemented

✨ **Drag & Drop Reordering** - HTML5 Drag & Drop API
✨ **Export as HTML** - Complete, styled, functional forms
✨ **Dark Mode** - Full theme support with persistence
✨ **Modal Dialogs** - Clean field configuration UI
✨ **Toast Notifications** - User feedback system
✨ **Real-time Preview** - See changes instantly
✨ **Help System** - Built-in documentation
✨ **XSS Protection** - HTML escaping for security
✨ **Form Auto-save** - localStorage integration

## 🔒 Security Features

- **XSS Prevention** - All user input is escaped before display
- **Input Validation** - Field labels are required
- **Safe Export** - Generated HTML is properly escaped
- **Session Storage** - Data stays in user's browser

## 🐛 Browser Compatibility

- ✅ Chrome (90+)
- ✅ Firefox (88+)
- ✅ Safari (14+)
- ✅ Edge (90+)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📚 Code Quality

- JSDoc comments on all functions
- Clear variable naming
- Organized code structure
- No external dependencies
- Minimal bundle size

## 🚀 Future Enhancement Ideas

1. **Field Groups** - Group related fields together
2. **Conditional Logic** - Show/hide fields based on responses
3. **Field Validation Rules** - Min/max length, patterns
4. **Theme Customization** - Custom colors and fonts
5. **Form Templates** - Pre-built form templates
6. **Collaboration** - Share forms via link
7. **Response Collection** - Collect and view submissions
8. **Field Duplication** - Quick duplicate existing fields
9. **Multi-page Forms** - Form sections/steps
10. **Import JSON** - Import form from JSON data

## 💡 Learning Outcomes

This project teaches:
1. **DOM Manipulation** - Creating, modifying, and removing elements
2. **Event Handling** - Click, drag, modal interactions
3. **Data Persistence** - localStorage API with JSON
4. **Drag and Drop** - HTML5 Drag & Drop API
5. **Modal Management** - Show/hide dialogs
6. **Form Generation** - Dynamic HTML code creation
7. **Responsive Design** - CSS media queries and flexible layouts
8. **Security** - XSS prevention through escaping
9. **User Experience** - Notifications, confirmations, validations
10. **Code Organization** - Functions, comments, best practices

## 📝 Code Documentation

All functions include:
- **JSDoc comments** explaining purpose
- **Parameter descriptions**
- **Return value explanations**
- **Inline comments** for complex logic

## 🎓 Perfect For

- **Portfolio Projects** - Demonstrates advanced JavaScript skills
- **Coding Interviews** - Shows practical web development knowledge
- **Learning** - Study DOM manipulation and event handling
- **Real Projects** - Can be used in actual web applications

## 📄 License

This project is free for educational and personal use.

## 👨‍💻 Author Notes

The Form Builder demonstrates professional-grade JavaScript development with proper error handling, user feedback, and responsive design. It showcases the ability to build complex interactive applications without frameworks, suitable for modern web development roles.

---

**Build amazing forms with ease! 🚀**
