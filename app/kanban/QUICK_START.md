# Kanban Board - Quick Start

## 🚀 Run Immediately (No Setup)

```bash
npm run dev
```

Visit: **http://localhost:8800/kanban**

✅ Works with localStorage - no database needed!

## 📋 Quick Commands

### Development
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
```

### Database (Optional)
```bash
npx prisma generate  # Generate Prisma Client
npx prisma migrate dev  # Run migrations
npx prisma studio    # Open database GUI
```

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `N` | Add new task |
| `Escape` | Close dialog |
| `Tab` | Navigate form fields |
| `Enter` | Submit form |

## 🎯 Features at a Glance

### ✅ What Works Now
- Add, edit, delete tasks
- Drag & drop between columns
- Task labels and descriptions
- Optimistic updates
- Data persists in browser
- Fully responsive
- Dark mode design

### 🔜 Database Setup (5 minutes)

1. **Get Database URL** (choose one):
   - Supabase: https://supabase.com (Free tier)
   - PlanetScale: https://planetscale.com (Free tier)
   - Railway: https://railway.app (Free tier)

2. **Add to `.env`**:
   ```env
   DATABASE_URL="postgresql://..."
   ```

3. **Run Migrations**:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

4. **Done!** Restart dev server.

## 📁 Key Files

| File | Purpose |
|------|---------|
| `page.tsx` | Main page (Server Component) |
| `actions.ts` | Server Actions (mutations) |
| `components/KanbanBoard.tsx` | Main board logic |
| `lib/types.ts` | TypeScript types |
| `prisma/schema.prisma` | Database schema |

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js` → `theme.extend.colors`

### Add Columns
Edit `app/kanban/lib/types.ts` → `COLUMNS` array

### Modify Task Fields
1. Update `prisma/schema.prisma`
2. Run `npx prisma migrate dev`
3. Update `lib/types.ts`
4. Update `components/TaskDialog.tsx`

## 🐛 Troubleshooting

### Build Fails
```bash
rm -rf .next node_modules
npm install
npx prisma generate
npm run build
```

### Data Not Persisting
- Check browser console for errors
- Verify not in incognito mode
- Clear localStorage: `localStorage.clear()`

### Drag & Drop Not Working
- Check browser console
- Ensure @dnd-kit is installed
- Try different browser

## 📚 Documentation

- **Full Setup Guide**: `/KANBAN_SETUP.md`
- **Feature Details**: `app/kanban/FEATURES.md`
- **README**: `app/kanban/README.md`

## 🎯 Demo Flow

1. **Add Task**: Click "Add Task" or press `N`
2. **Fill Form**: Title (required), description, labels
3. **Drag Task**: Click grip icon, drag to new column
4. **Edit Task**: Hover card, click pencil icon
5. **Delete Task**: Hover card, click trash icon

## 💡 Tips

- Press `N` anywhere to quickly add tasks
- Hover cards to see edit/delete buttons
- Drag tasks between columns to change status
- Use labels to categorize tasks
- Add descriptions for detailed information

## 🚢 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Add `DATABASE_URL` to Vercel environment variables if using database.

## 📊 Tech Stack

- Next.js 15 (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- shadcn/ui
- @dnd-kit
- Prisma (optional)

## 🎓 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [@dnd-kit Docs](https://docs.dndkit.com/)
- [Prisma Docs](https://www.prisma.io/docs)

---

**Need help?** Check the full documentation in `KANBAN_SETUP.md`

