# Renthub

## Overview

Renthub is a rental listing web application built with **Angular 19** that allows users to create, update, preview, and manage apartment listings. The application includes authentication with route guards, reactive form validation, modular feature-based architecture, and a clean, user-friendly UI. It demonstrates real-world Angular concepts such as lazy-loaded modules, shared components, and service-based data handling.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Features

`Authentication for Login`

Local login with email & password (no external API).
AuthGuard to protect restricted routes.
Login data persisted in localStorage.

`Apartments Management`

Create, update, preview.
Validation on all forms (Reactive Forms).
Amenities selection and rent details with conditions.
Preview modal before posting.

`Bonus`

Bonus: additional UI improvements for a clean look.

`Routing`

Modular routing setup with lazy-loaded modules.
Guarded routes for authenticated users.

`Code Organization`

Feature modules (apartment, auth, home, etc.).
Shared and reusable components.
Services for data and authentication handling.

## Credentials for Demo

email: manisha@gmail.com
password: Manisha123

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
