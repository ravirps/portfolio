# Kanban Board - User Guide

## 🎯 How to Use

### ✏️ Editing Tasks (2 Ways)

1. **Double-click anywhere on the task card** - Opens edit modal instantly
2. **Hover and click the pencil icon** - Alternative way to edit

### 🎨 Moving Tasks Between Columns

**To drag a task:**

1. **Click and hold anywhere on the task card**
2. **Drag** the task to a new position or column
3. **Release** to drop the task

**Visual Feedback:**
- ✅ **Hover**: Card shadow increases, shows `grab` cursor (🤚)
- ✅ **Dragging**: Purple ring appears, card slightly scales up
- ✅ **Dropping**: Smooth animation to new position

### ➕ Adding New Tasks

**3 Ways to add a task:**

1. **Click "Add Task" button** - Top right of the board
2. **Press `N` key** - Quick keyboard shortcut
3. **Use the + button** - Same as "Add Task"

### 🗑️ Deleting Tasks

1. **Hover over a task card**
2. **Click the trash icon** that appears (red)
3. **Confirm deletion** in the popup

## 🎨 Visual Cues

### Task Card States

- **Default**: Gray border, slight shadow
- **Hover**: Larger shadow, icons appear
- **Dragging**: Purple ring, strong shadow, 50% opacity
- **Clickable**: Cursor changes to pointer

### Entire Card is Draggable

- **Cursor**: Grab hand (🤚) on hover
- **When dragging**: Grabbing hand (✊)
- **Visual**: Purple ring + slight scale effect

### Edit/Delete Buttons

- **Visibility**: Hidden by default, shown on hover
- **Edit**: Pencil icon (gray → white on hover)
- **Delete**: Trash icon (red)

## 🎯 Tips for Best Experience

### Dragging

✅ **Do:**
- Click and hold anywhere on the task card
- Drag smoothly to new position
- Drop on column headers for end of list
- Drop on tasks for specific position
- Release gently for smooth animation

❌ **Don't:**
- Double-click while dragging (opens edit modal)
- Rush the drag motion
- Click buttons while dragging

### Editing

✅ **Quick Edit:**
1. Double-click task card → Edit modal opens
2. Or hover and click pencil icon
3. Make changes
4. Click "Update Task"
5. See instant optimistic update

### Organization

💡 **Pro Tips:**
- Use **labels** to categorize tasks (bug, feature, urgent)
- Add **descriptions** for task details
- Move tasks **left to right** as they progress
- Keep columns organized with drag & drop

## 📱 Mobile Usage

On mobile devices:
- **Tap** task card to edit
- **Touch and hold** grip icon to drag
- **Swipe** columns horizontally to see all
- All features work on touch devices!

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `N` | Open new task dialog |
| `Escape` | Close dialog |
| `Tab` | Navigate form fields |
| `Enter` | Submit form |

## 🎨 Column Workflow

### Typical Flow

```
To Do → In Progress → Review → Done
  📋        🔧           👀      ✅
```

1. **To Do**: New tasks, planning phase
2. **In Progress**: Currently working on
3. **Review**: Completed, awaiting approval
4. **Done**: Finished and approved

## 🐛 Troubleshooting

### Task Won't Drag

**Solution:**
- Click and hold the card for a moment before dragging
- Check that the page has fully loaded
- Make sure you're not double-clicking (that opens edit)
- Refresh if needed

### Edit Modal Won't Open

**Solution:**
- Double-click the task card
- Or hover and click the pencil icon
- Make sure you're not dragging
- Check console for errors

### Changes Not Saving

**Solution:**
- Check browser console for errors
- Ensure localStorage is enabled
- Try refreshing the page

## 💾 Data Persistence

### Current Setup (localStorage)

- ✅ Data saves automatically on every change
- ✅ Persists across page refreshes
- ✅ Stores up to 5MB of data
- ⚠️ Clears when browser cache is cleared
- ⚠️ Not shared across devices

### Future Database Setup

When connected to PostgreSQL:
- ✅ Permanent storage
- ✅ Multi-device sync
- ✅ Multi-user support
- ✅ Backup and recovery

## 🎯 Feature Checklist

### ✅ Available Now

- [x] Add new tasks
- [x] Edit existing tasks
- [x] Delete tasks
- [x] Drag and drop
- [x] Move between columns
- [x] Add labels
- [x] Add descriptions
- [x] Keyboard shortcuts
- [x] Optimistic updates
- [x] localStorage persistence

### 🚧 Coming Soon

- [ ] Task assignments
- [ ] Due dates
- [ ] Comments
- [ ] File attachments
- [ ] Real-time collaboration
- [ ] Search and filter
- [ ] Task templates
- [ ] Export/Import

## 📚 Example Workflow

### Creating and Managing a Task

1. **Press `N`** or click "Add Task"
2. **Fill in details:**
   - Title: "Implement user authentication"
   - Description: "Add JWT-based auth with refresh tokens"
   - Labels: "backend, security"
   - Column: "To Do"
3. **Click "Create Task"**
4. **Task appears instantly** in To Do column
5. **Start work:** Drag card to "In Progress"
6. **Complete work:** Drag to "Review"
7. **After approval:** Drag to "Done"
8. **Edit if needed:** Double-click card → Update details

## 🎨 Visual Layout

```
┌─────────────────────────────────────────┐
│  🎯 Drag any task card to move          │
│  ✏️ Double-click task to edit           │
│  ⌨️ Press N to add new task             │
└─────────────────────────────────────────┘

┌──────────┬──────────┬──────────┬──────────┐
│ To Do    │ Progress │ Review   │ Done     │
├──────────┼──────────┼──────────┼──────────┤
│ [Task 1] │ [Task 3] │ [Task 5] │ [Task 1] │
│          │          │          │          │
│ [Task 2] │ [Task 4] │          │ [Task 2] │
└──────────┴──────────┴──────────┴──────────┘

Drag card to move • Double-click to edit
```

---

**Need more help?** Check the main README.md in this folder!

