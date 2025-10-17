
## 📝 Running the Strapi Blog Demo

### 🔧 1. Start the Frontend (Next.js)

Navigate to the `blog-frontend` directory and run:

```bash
npm install   # Run this if you haven't installed dependencies yet
npm run dev   # Starts the Next.js development server
# or
npm run start # Starts the production server after building with `npm run build`
```

* This starts the frontend on **[http://localhost:3000](http://localhost:3000)** by default.
* The frontend fetches blog posts and data from the Strapi backend via API requests.

---

### 🚀 2. Start the Strapi Backend

Navigate to the `strapi-blog` directory and run:

```bash
npm install         # Only needed if you haven’t installed dependencies yet
npm run dev         # Starts Strapi in development mode
# or
npm run strapi develop
```

* This starts Strapi on **[http://localhost:1337](http://localhost:1337)** by default.
* When you run Strapi for the first time, it will prompt you to create an **Admin user** account.
* The development mode allows live-reloading and access to content type builder and plugin customization.

---

### 📺 3. Access the Frontend

Once the frontend is running:

* Open [http://localhost:3000](http://localhost:3000) in your browser.
* You'll see the blog site that pulls content (posts, authors, etc.) from the Strapi backend.

---

### 🔐 4. Access the Strapi Admin Panel

Once the backend is running:

* Open [http://localhost:1337/admin](http://localhost:1337/admin) in your browser.
* Login or register your Admin user to access the dashboard.
* From here, you can:

  * Create and manage **Content Types** (e.g., Posts, Categories, Authors)
  * Add or edit **entries** in the database
  * Manage **media files** via the Media Library
  * Set **Roles & Permissions** for public and authenticated users
  * Enable or disable **API access** for each content type

---

### 🧠 What is Strapi?

**Strapi** is a **headless CMS** (Content Management System) built with Node.js. It lets you create structured content through a user-friendly admin panel and exposes it via a fully customizable **REST or GraphQL API**.

Key features:

* ✅ Customizable content types
* 🧩 Plugin system (e.g., GraphQL, i18n, Email, Uploads)
* 🔐 User roles & permissions
* 💾 Works with SQL and NoSQL databases (e.g., SQLite, PostgreSQL, MongoDB)
* 💻 Built with JavaScript/TypeScript – developer friendly

---

### 🔗 Useful Links

* **Strapi Docs:** [https://docs.strapi.io/](https://docs.strapi.io/)
* **Next.js Docs:** [https://nextjs.org/docs](https://nextjs.org/docs)
* **Strapi + Next.js Tutorial:** [https://strapi.io/blog/nextjs-strapi-blog](https://strapi.io/blog/nextjs-strapi-blog)

---
