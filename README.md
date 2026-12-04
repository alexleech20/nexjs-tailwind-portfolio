# AL – Developer Portfolio

My portfolio built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**.

## Run it

```bash
npm install
npm run dev
```

Simple as that.

Theme colours are the `sage` scale in `tailwind.config.ts`.

## Contact form TODO before deploy to alexanderleech.co.uk

The form posts to `app/api/contact/route.ts`, which validates the input and currently just logs it on the server. I will need to hook it up to an email service (Resend, Postmark, SendGrid) or a webhook before deploying. I have not got this working yet, frontend visually looks good though.

ToDo:

- Sort contact form.
- Sort out hosting through netlify or other free services, figure out how to deploy to my domain.
- Clean up browser console/ Next.js errors.
- Tidy up file structure maybe, alittle messy currently.
- I want to add a 'styleguide', display my reusable components there in a hidden URL.
- Run accessibility tools through.
- When contact form is working, write unit tests for it.
- Fix unknown rules in global.css
- Tidy up any unused files
