# Best Breeders S.A

Website for bestbreeders.co.za: puppies, cages, kennels, food and medication, a breeder marketplace, and dog advice.

- `app/` the website and the admin tools. Questions are in `app/faq.js`, breed details and crossbreeds in `app/breed-info.js`
- `server/` a small Node server with no packages: public site, admin sign-in, records, photos, client requests
- `deploy/` putting it on your own server, see [deploy/README.md](deploy/README.md)
- `tests/` server checks

Anything pushed to `main` goes live on the server within about two minutes. Client records, photos and passwords are never in this repository. They stay on the server.

Run it on your computer:

```bash
ADMIN_PASSWORD=choose-one DATA_DIR=./data npm start
```

Then open http://localhost:3000. Admin is at http://localhost:3000/admin/.

Run the checks:

```bash
npm test
```
