# Ambrose Joel Portfolio: Edit, Upload and Connect Your Domain (ELI5)

Think of your website as a **folder of files**. A *host* is a computer that is always on and shows that folder to the world. A *domain* (ambrosejoel.com) is the street address. Namecheap sold you the address. Now you need a house (free hosting) and a signpost (DNS) that points the address to the house.

## What is in the folder

```
ambrose-portfolio/
├── index.html        the main page (all the text lives here)
├── thanks.html       shown after someone sends the contact form
├── 404.html          shown when a page does not exist
├── robots.txt        tells Google it can read your site
├── sitemap.xml       a map of your site for Google
├── css/style.css     colors, fonts, layout
├── js/main.js        menu button and the animated skills network
└── assets/
    ├── favicon.svg   the little icon in the browser tab
    └── img/          put your photo here
```

---

## Step 1. Personalize it (10 minutes)

1. **Resume:** save your resume as `Ambrose-Joel-Resume.pdf` and put it inside the `assets` folder. The "Download resume" button needs it.
2. **Photo:** save a portrait as `ambrose.jpg` (about 480 x 560 pixels) in `assets/img/`. Until you add it, a clean "AJ" monogram shows instead.
3. **Open `index.html` in Notepad or VS Code** and search for these:
   - `POS with a built-in ERP`: replace the short description with the real one. Add the modules, the tech you used, and a link if you have a demo or repo.
   - Each project card: check the text is accurate and the GitHub links open the right repository.
   - The "Sage 200 batch and lot plug-in" card describes work done for an employer. Make sure you are allowed to show it publicly, and keep the description general.
4. **See it on your computer:** double-click `index.html`. It opens in your browser.

Two things I left out on purpose: the "Tony Stark" testimonial from the old site (it is a template placeholder, and real clients' quotes will look much better), and the blog section (its links went nowhere). Add them back when you have real content.

---

## Step 2. Where to host it for free

| Host | Good for | Catch |
|---|---|---|
| **Netlify (recommended)** | You already use it. Free HTTPS, free custom domain, and the contact form works with no extra tools | Free plan has monthly limits that a portfolio will never reach |
| Cloudflare Pages | Very fast, generous free plan | Contact form needs a separate service |
| GitHub Pages | Lives next to your code | Contact form needs a separate service |

This guide uses **Netlify**, because your site is already there and the form just works.

---

## Step 3. Upload the site to Netlify

### Easiest: drag and drop

1. Unzip the download so you have a normal folder.
2. Log in at **app.netlify.com**.
3. Open your existing site (`ambrose-portfolio`) and click **Deploys**.
4. Drag the **ambrose-portfolio folder** (the one containing `index.html`) onto the box that says *"Drag and drop your project output folder here"*.
5. Wait about 20 seconds. Your site at `https://ambrose-portfolio.netlify.app` is now the new version.

To publish a change later, edit the files and drag the folder in again.

### Better long term: through GitHub (auto-updates)

You already have a `Portfolio` repo. Put these files in it, then every change you push goes live by itself.

1. Open a terminal inside the folder and run:
   ```
   git init
   git add .
   git commit -m "New portfolio"
   git branch -M main
   git remote add origin https://github.com/ambrosejoel/Portfolio.git
   git push -u origin main --force
   ```
   (`--force` replaces the old files in that repo. Skip it if you want to keep them.)
2. In Netlify: **Add new project, Import an existing project, GitHub**, choose `Portfolio`.
3. Leave *Build command* empty and set *Publish directory* to `.` (a single dot). Click **Deploy**.

---

## Step 4. Point ambrosejoel.com to the site

Goal: **www.ambrosejoel.com** is the main address, and **ambrosejoel.com** (without www) jumps to it automatically.

### 4a. Tell Netlify about your domain

1. In Netlify open your site, then **Domain management** (under *Site configuration*).
2. Click **Add a domain**, type `ambrosejoel.com`, click **Verify**, then **Add domain**. Netlify adds both `ambrosejoel.com` and `www.ambrosejoel.com`.
3. Next to `www.ambrosejoel.com` click **Options** and choose **Set as primary domain**. This makes the non-www address redirect to www.

### 4b. Tell Namecheap where to look

1. Log in to **Namecheap**, go to **Domain List**, and click **Manage** next to ambrosejoel.com.
2. On the **Domain** tab, check **Nameservers** says *Namecheap BasicDNS*.
3. Open the **Advanced DNS** tab.
4. **Delete** any old records Namecheap put there, such as a *URL Redirect Record* for `@` or a CNAME for `www` pointing to `parkingpage.namecheap.com`.
5. Click **Add New Record** and add these two:

| Type | Host | Value |
|---|---|---|
| ALIAS Record | `@` | `apex-loadbalancer.netlify.com` |
| CNAME Record | `www` | `ambrose-portfolio.netlify.app` |

6. Click the green tick to save each one.

Netlify's own page shows the exact values for your site. If they ever differ from the table, trust Netlify. If your Namecheap panel does not offer ALIAS, use an **A Record** with host `@` and value `75.2.60.5` instead.

### 4c. Turn on the padlock (HTTPS)

1. Wait 15 minutes to a few hours. Sometimes it takes up to 48 hours.
2. In Netlify, **Domain management**, scroll to **HTTPS** and click **Verify DNS configuration**, then **Provision certificate**.
3. Switch on **Force HTTPS** when it appears.
4. Visit `https://www.ambrosejoel.com` and `https://ambrosejoel.com`. Both should land on the new site.

---

## Step 5. Get contact form messages in your inbox

1. Send yourself a test message from the live site.
2. In Netlify go to **Forms**. You should see a form called `contact` with your test message.
3. Under **Form notifications**, click **Add notification, Email notification**, choose the `contact` form, and enter your email address.

The form only works on Netlify. If you move to another host, use a service like Formspree.

---

## If something goes wrong

- **Site shows Namecheap's parking page:** old records are still in Advanced DNS. Delete them and wait.
- **"DNS verification failed" in Netlify:** the records are wrong or have not spread yet. Re-check the table in Step 4b and wait an hour.
- **Padlock says "not secure":** finish Step 4c once DNS is working.
- **The old design still shows:** hard refresh with `Ctrl + Shift + R`.
- **Form messages do not arrive:** the form is only detected after a deploy. Redeploy once, then test again.
- **Menu or animation not working:** make sure the `css` and `js` folders were uploaded together with `index.html`.

## Make it easier to find on Google

After the domain works, open **search.google.com/search-console**, add `https://www.ambrosejoel.com`, and submit `https://www.ambrosejoel.com/sitemap.xml`. Also add the website address to your LinkedIn and GitHub profiles.
