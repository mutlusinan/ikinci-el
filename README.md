# İkinci El App

![loginLogo](https://user-images.githubusercontent.com/19624037/167595368-21fdd706-5f68-411c-9348-6fc636039e98.png)

### You can preview the [**live demo**](https://ikinci-el.vercel.app/) here.


## About
This project developed for [**Patika.dev - Protein React Bootcamp**](https://www.patika.dev/bootcamp/protein-react-bootcamp) as final assessment. Design criterias, operating logic and API provided by bootcamp. 

## Installation
The original bootcamp API is gone; the app now talks to [Supabase](https://supabase.com) directly from the browser (Auth, Postgres with RLS, Storage).

1. Create a Supabase project and apply the schema + seed:
   ```bash
   supabase link --project-ref <project-ref>
   supabase db push --include-seed
   supabase config push
   ```
2. Copy `.env.example` to `.env.local` and fill in the project URL and publishable (anon) key.
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```

On Vercel, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`; `vercel.json` handles the Vite build and SPA routing.

### Keep-alive
Free Supabase projects pause after a week of inactivity. `.github/workflows/supabase-keepalive.yml` pings the REST API once a day; it needs the `SUPABASE_URL` and `SUPABASE_ANON_KEY` repository secrets.

## Technologies, libraries, packages & tools

| - | Description |
| ------------- |:-------------:|
| React 19 + Vite | Main library and build tool |
| React Router | Routing operations |
| Yup & Formik | Validation and warnings |
| Toastify | Notifications (toasters) |
| Supabase | Auth, database and image storage |
| clsx | Controlling classes with conditions |
| SCSS | CSS compiler |

## Screenshots
### Main Page
![main-page](https://user-images.githubusercontent.com/19624037/167590171-4ab12f98-d5f7-42a4-881f-481404f13ccd.png)
### Product Page
![product-page](https://user-images.githubusercontent.com/19624037/167591402-6ba029f1-c6e5-4a21-bd7f-379200c0c300.png)
### Offering Page
![offering-page](https://user-images.githubusercontent.com/19624037/167591427-b5994567-6c05-4ac7-a996-5e1d57412760.png)
### Profile Page
![my-page](https://user-images.githubusercontent.com/19624037/167591434-6c3d1406-11ec-4928-b404-41034853927a.png)
