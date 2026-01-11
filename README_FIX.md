# Project Setup & Troubleshooting

If you are seeing "No UI/UX" or styling, please follow these steps:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Clean Cache (Optional if issues persist)**:
   - Delete the `.next` folder.

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   open [http://localhost:3000](http://localhost:3000)

4. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

**Note**: Do not open the files directly (e.g., `file:///C:/...`). You must run the server.

## Fixes Applied
- Converted `postcss.config.mjs` and `next.config.mjs` to CommonJS (`.js`) to ensure compatibility.
- Cleaned project cache.
