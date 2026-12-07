# Aadarsh Ojha

Static academic portfolio built with Astro, Tailwind CSS, React, and self-hosted variable fonts. The site includes a downloadable public CV, an interactive 21 cm redshift calculator, research filters, expandable outreach entries, and click-to-load video players.

## 1. Install and preview

Download `aadarsh-ojha.zip` and run the following from the directory containing it. The commands assume Node.js 24 (or nvm), npm, unzip, Git, and GitHub CLI.

```bash
unzip aadarsh-ojha.zip
cd aadarsh-ojha
nvm install
nvm use
npm ci
npm run check
npm run build
npm run preview -- --host 127.0.0.1
```

Open the URL printed by Astro. For editing with live reload, stop preview and run `npm run dev`.

The included `public/cv.pdf` is based on the supplied CV with the street address and phone number removed. To replace it and add a portrait, run these commands after placing the two files in Downloads.

```bash
install -m 0644 ~/Downloads/Public_CV.pdf public/cv.pdf
install -m 0644 ~/Downloads/profile.jpg public/profile.jpg
```

The CV is served from `/cv.pdf` and the optional portrait from `/profile.jpg`. Use a genuinely public copy of your CV before committing it to Git. When a portrait is absent, the site uses a text-led hero.

## 2. Edit the profile and add video

Edit `src/data/profile.ts`. Fill `github`, `scholar`, and `youtube` with full HTTPS URLs. For YouTube, use your channel URL rather than an individual video URL. Add a channel banner at `public/media/channel.jpg` and set `banner: '/media/channel.jpg'` if you have one.

For each featured recording, save a thumbnail you can publish in `public/media/`, then add an entry to `videos` with the video's 11-character ID, title, category, and a root-relative `thumbnail` path. The optional `resources` array accepts objects with `label` and `url` for notebooks and slides. Keeping thumbnails local avoids any initial requests to YouTube. Playing a video loads the privacy-enhanced YouTube iframe. Verify that embedding is enabled for each recording.

The CV provides dates for several outreach entries. Review the roles and add dates for the remaining entries before publishing.

## 3. Deploy on GitHub Pages

The site uses a root URL. Use the special user-site repository named `USERNAME.github.io`. If you already have a user-site repository, integrate these files into that repository instead of creating another. The commands below assume a new repository.

```bash
gh auth login --hostname github.com --web --git-protocol https
gh auth setup-git
gh_user="$(gh api user --jq .login)"
pages_repo="$gh_user/$gh_user.github.io"

git init -b main
git add .
git commit -m "Build academic portfolio"
gh repo create "$pages_repo" --public --source . --remote origin
git push -u origin main

gh api --method POST "repos/$pages_repo/pages" -f build_type=workflow
gh workflow run deploy.yml --repo "$pages_repo" --ref main
```

If Pages is already enabled, use `gh api --method PUT "repos/$pages_repo/pages" -f build_type=workflow` in place of the POST. You can also set **Settings → Pages → Build and deployment → Source → GitHub Actions**. The explicit first workflow run follows Pages activation. Later pushes to `main` trigger the workflow automatically. Check the run on the repository's Actions tab or run these commands after the workflow appears.

```bash
gh run list --repo "$pages_repo" --workflow deploy.yml --limit 5
run_id="$(gh run list --repo "$pages_repo" --workflow deploy.yml --event workflow_dispatch --limit 1 --json databaseId --jq '.[0].databaseId')"
gh run watch "$run_id" --repo "$pages_repo" --exit-status
```

The initial URL is `https://USERNAME.github.io/`.

## 4. Connect your domain and enable HTTPS

Claim a domain through the [GitHub Student Developer Pack](https://education.github.com/pack). Use the registrar account's DNS editor if it hosts your DNS. In GitHub account **Settings → Pages → Add a domain**, verify the apex by adding the TXT record shown by GitHub and completing verification. Keep the TXT record.

In the same shell, run the following and enter your actual apex domain, such as `aadarsh.me`.

```bash
read -r -p 'Apex domain: ' site_domain
gh api --method PUT "repos/$pages_repo/pages" -f cname="$site_domain"
```

If the API rejects the domain while DNS is pending, set it in **Repository → Settings → Pages → Custom domain**, check the records below, and retry once DNS resolves. Add these records in Namecheap **Advanced DNS → Host Records**, Name.com **Manage DNS**, or the active DNS provider. Use the registrar's default TTL and replace conflicting apex address or `www` alias/forwarding records.

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | USERNAME.github.io. |

Enter your GitHub username in the CNAME target. Some registrar forms require omitting the final dot. The following displays your exact value and checks the public DNS.

```bash
printf '%s.github.io.\n' "$gh_user"
dig +short "$site_domain" A
dig +short "www.$site_domain" CNAME
```

After GitHub accepts the domain, update the placeholder and the canonical URL for future builds.

```bash
printf '%s\n' "$site_domain" > public/CNAME
gh variable set SITE_URL --repo "$pages_repo" --body "https://$site_domain"
git add public/CNAME
git commit -m "Set custom domain"
git push origin main
```

GitHub reads the domain from the Pages settings for Actions deployments. The supplied CNAME file records the hostname in the source. Once GitHub provisions the certificate, enable **Repository → Settings → Pages → Enforce HTTPS**, or run the following.

```bash
gh api --method PUT "repos/$pages_repo/pages" -F https_enforced=true
curl -I "https://$site_domain/"
curl -I "https://www.$site_domain/"
curl -I "http://$site_domain/"
```

The last two checks confirm the www and HTTP redirects to the canonical HTTPS site after DNS and TLS provisioning.

- [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub Pages HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [GitHub Pages REST API](https://docs.github.com/en/rest/pages/pages)
