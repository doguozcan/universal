# Universal

A multilingual starter kit for building applications with the [IVAN stack](https://github.com/doguozcan/ivan).

# Tech Stack

<table>
  <tr>
    <td>Backend</td>
    <td><a href="https://adonisjs.com">Adonis</a>. A backend-first, batteries-included, type-safe framework for building robust server-side applications.</td>
  </tr>

  <tr>
    <td>Frontend</td>
    <td><a href="https://vuejs.org">Vue</a>. An approachable, performant, and versatile framework for building reactive user interfaces.</td>
  </tr>

  <tr>
    <td>Bridge</td>
    <td><a href="https://inertiajs.com">Inertia</a>. A seamless bridge between Adonis and Vue, enabling SPA experiences with server-side routing.</td>
  </tr>

  <tr>
    <td>Components</td>
    <td><a href="https://ui.nuxt.com">Nuxt UI</a>. A collection of beautifully designed, accessible, and customizable UI components.</td>
  </tr>

  <tr>
    <td>Localization</td>
    <td><a href="https://docs.adonisjs.com/guides/digging-deeper/i18n">Adonis i18n</a>. Translations, validation messages, dates and numbers in the language of the user.</td>
  </tr>
</table>

# Screenshots

## Home (English)

![Home page in English](docs/screenshots/home.png)

## Sign Up (Turkish)

![Sign up page in Turkish](docs/screenshots/sign-up.png)

## Dashboard (French)

![Dashboard page in French](docs/screenshots/dashboard.png)

## Server Error

![Server error page](docs/screenshots/server-error.png)

# Installation

## Initialize the project

```bash
npm init adonisjs@latest -- -K="doguozcan/universal" project
```

## Navigate to the project directory

```bash
cd project
```

## Execute seeders

```bash
node ace db:seed
```

## Start the development server

```bash
npm run dev
```

Sign in with the test user `dogu_ozcan@example.com` and the password `password`, or sign up to create a brand new account.
