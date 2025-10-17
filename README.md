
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


### ✅ Fixing Access Issues in Strapi

If you're having trouble accessing your Strapi API (for example, `GET` requests to your `Post` collection aren't working), follow these steps to update your permissions:

1. **Go to**:
   `Settings` → `Users & Permissions Plugin` → `Roles`

2. **Select the** `Public` **role**.

3. **Scroll to the** `Post` **section**.

4. **Enable** the following permissions:

   * `find` (to allow fetching multiple posts)
   * `findOne` (to allow fetching a single post)

5. **Click the "Save" button** to apply your changes.

---

### 🛠 Understanding Key Sections in Strapi

* **Content Manager**
  This is where you **add, edit, or delete entries** in your Collection Types (like `Post`) and Single Types. Think of it as your content dashboard.

* **Content-Type Builder**
  This section is used to **create and structure your data models**, including:

  * **Collection Types** (e.g., a blog `Post`)
  * **Single Types** (e.g., a `Homepage` or `About Us` page)
  * **Components**, which are reusable blocks that can be added to both Collection and Single Types

---

### More info on complex Strapi scenarios involving linked components

When Strapi content becomes complex or involves linking to other components, the default Strapi APIs do not automatically return the full content. To access data from specific components or linked components, you need to use the interactive query builder. This tool makes it easier to specify exactly which component data you want to retrieve. Without explicitly indicating the components or linked components you require, the API response will exclude their content.

For more information, see the [Strapi Interactive Query Builder documentation](https://docs.strapi.io/cms/api/rest/interactive-query-builder).

### 🧠 What is Strapi?

**Strapi** is a **headless CMS** (Content Management System) built with Node.js. It lets you create structured content through a user-friendly admin panel and exposes it via a fully customizable **REST or GraphQL API**.

Key features:

* ✅ Customizable content types
* 🧩 Plugin system (e.g., GraphQL, i18n, Email, Uploads)
* 🔐 User roles & permissions
* 💾 Works with SQL and NoSQL databases (e.g., SQLite, PostgreSQL, MongoDB)
* 💻 Built with JavaScript/TypeScript – developer friendly

---


Strapi does allow external authentication and gives role-based permission to manage content and content-type builder separately.

And other things **Strapi** allows us to do:

1. **Custom APIs** – Easily create and extend REST or GraphQL APIs.
2. **Content Localization** – Manage content in multiple languages.
3. **Custom Plugins** – Build or install plugins to extend functionality.
4. **Media Library** – Manage and upload media files with built-in storage options.
5. **Webhook Support** – Automate workflows via webhooks.
6. **Flexible Data Modeling** – Use the Content-Type Builder or define models programmatically.
7. **Headless CMS** – Fully decoupled; use with any frontend (React, Vue, etc.).
8. **Role-based Access Control (RBAC)** – Fine-grained access for both admins and public users.
9. **Custom Policies & Middleware** – Add authentication, authorization, and logic at route level.
10. **Database Agnostic** – Works with PostgreSQL, MySQL, SQLite, MongoDB (via community plugins).


### 🔗 Useful Links

* **Strapi Docs:** [https://docs.strapi.io/](https://docs.strapi.io/)
* **Next.js Docs:** [https://nextjs.org/docs](https://nextjs.org/docs)
* **Strapi + Next.js Tutorial:** [https://strapi.io/blog/nextjs-strapi-blog](https://strapi.io/blog/nextjs-strapi-blog)

---
