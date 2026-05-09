# PromptMaster App 🚀

Thank you for purchasing our professional prompt guide! We're glad you chose this tool. Everything is written in a way that's easy to understand, even for beginners, so you can launch a project and contribute it to GitHub without any hassle.

## 📥 How to launch a project? (Instructions for dummies)

1. Download and install Node.js
If you don't have it yet, go to the official website [nodejs.org](https://nodejs.org/), download and install the LTS version. This is a special program for running modern code.

2. Open the project folder in the terminal
- On Windows: Open the project folder, right-click an empty space, and select "Open in Terminal" or open the command prompt (cmd) and type "cd path_to_your_folder". - On a Mac: Open the folder, right-click -> New Terminal at Folder.

3. Install all the necessary modules (libraries) in the black window (terminal) that opens, type the following command and press Enter:
```bash
npm install
```
*Wait a couple of minutes for all the necessary package files to download (a `node_modules` folder will appear).*

4. Run the project on your computer
After successful installation, type:
```bash
npm run dev
```
A link will appear in the terminal, most likely `http://localhost:5173/` or `http://localhost:3000/`. Click it (or copy it into your browser), and the site will open! 🎉

## 🛠 Do you want to change the text, images, or prompts?

All prompts, tutorials, and tools are stored in a simple file:
- **`src/data.ts`** — open it with any text editor (we recommend downloading VS Code). There you'll see lists that can be easily translated into Russian or you can add your own prompts.

The appearance and logic are in the main file:
- **`src/App.tsx`**

## 🌐 How do I save a project to GitHub?

If you want to upload your code online (to avoid losing it or to share it with others):

1. **Sign up on GitHub**
Go to [github.com](https://github.com/) and create a free account.

2. **Create a new repository**
- Click the plus sign **"+"** in the upper right corner.
- Select **New repository**.
- Enter a name (for example, `PromptMaster`), set access to public or private, and click the green **Create repository** button.

3. **Upload code from your computer**
In your terminal (make sure the server is not running, or open a new window), type the commands one by one and press Enter.

*Initialize Git:*
```bash
git init
```
*Add all files:*
```bash
git add .
```
*Save (commit):*
```bash
git commit -m "first run"
```
*Now link your folder to the newly created repository on GitHub. Copy this command from the GitHub website (there will be a section labeled "...or push an existing repository from the command line"). It looks something like this:*
```bash
git branch -M main
git remote add origin https://github.com/YOUR_LOGIN/REPOSITORY_NAME.git
git push -u origin main
```

Done! If you refresh the GitHub page, all your code will be there!

---

Thanks again for your purchase. Happy generating and the most accurate prompts! ✨