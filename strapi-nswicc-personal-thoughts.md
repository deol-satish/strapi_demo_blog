- We can use Strapi to manage Events, Posts/Announcements, and main pages.  
- One downside is that version upgrades can sometimes break custom plugins or extensions, so updates need to be tested carefully.  
- From my understanding, Strapi is primarily a content management system, meaning our custom frontend must handle how the content is displayed.  
- That means our frontend UI layout is mostly fixed. We can customise a bit, but not much. We cannot drag and drop web elements and stuff.  
- The admin UI is very user-friendly and very easy to manage content, and it includes roles and permissions for controlling data access and edits.  
- We can configure Strapi to use PostgreSQL.
- Strapi also allows for role-based access to content manager and allows for external authentication using JWT etc..

---

Overall, it’s a useful and easy-to-use tool that fits well for managing and updating content without developer involvement.

In essence, I feel like it is a UI to manage our database — nothing much. There is still a lot of other things in the project to consider, but Strapi is very good at what it does.

---


When Strapi content becomes complex or involves linking to other components, the default Strapi APIs do not automatically return the full content. To access data from specific components or linked components, you need to use the interactive query builder. This tool makes it easier to specify exactly which component data you want to retrieve. Without explicitly indicating the components or linked components you require, the API response will exclude their content.

For more information, see the [Strapi Interactive Query Builder documentation](https://docs.strapi.io/cms/api/rest/interactive-query-builder).


