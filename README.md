# 🖨️ Neoprint.in – Business Website

> Complete Digital Marketing & AI Automation Solutions  
> Live: [https://neoprint.in](https://neoprint.in)

---

## 📁 Project Structure

```
neoprint/
├── index.html                  # Home page
├── services.html               # Services page
├── portfolio.html              # Portfolio / Case Studies
├── contact.html                # Contact page
├── staticwebapp.config.json    # Azure Static Web Apps routing
├── azure-pipelines.yml         # Azure DevOps CI/CD pipeline
└── assets/
    ├── css/
    │   └── style.css           # Main stylesheet
    └── js/
        └── main.js             # JavaScript (nav, forms, filters)
```

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Fonts | Google Fonts (Syne + DM Sans) |
| Hosting | Azure Static Web Apps |
| CI/CD | Azure DevOps Pipelines (YAML) |
| Source Control | GitHub |

---

## ⚙️ Azure DevOps CI/CD Pipeline

The pipeline (`azure-pipelines.yml`) runs automatically on every push to `main`:

```
Push to main
    ↓
Stage 1: Build & Validate
  ✔ Check all HTML files exist
  ✔ Check CSS/JS assets
  ✔ Copy & publish artifact
    ↓
Stage 2: Deploy
  ✔ Download artifact
  ✔ Deploy to Azure Static Web Apps
  ✔ Live at neoprint.in
```

### Setup Steps

1. **Create Azure Static Web App** in Azure Portal
2. **Copy the deployment token** from Azure Portal → Static Web App → Manage Token
3. In **Azure DevOps** → Pipelines → Library → Add variable:
   - Name: `AZURE_STATIC_WEB_APPS_API_TOKEN`
   - Value: *(paste token)* → Mark as secret ✅
4. Update `azure-pipelines.yml`:
   - `azureSubscription` → your service connection name
   - `staticWebAppName` → your Static Web App name
5. **Create pipeline** in Azure DevOps → point to this repo → select `azure-pipelines.yml`
6. Push to `main` → pipeline runs → site deploys automatically ✅

---

## 🌐 Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, services overview, why us, CTA |
| Services | `services.html` | Detailed service descriptions & process |
| Portfolio | `portfolio.html` | Case studies with filter by category |
| Contact | `contact.html` | Contact form (WhatsApp), FAQ |

---

## 📞 Contact

- **WhatsApp:** +91 7702434892
- **Email:** hello@neoprint.in
- **Location:** Hyderabad, India

---

*Built with ❤️ in Hyderabad | Deployed via Azure DevOps*
