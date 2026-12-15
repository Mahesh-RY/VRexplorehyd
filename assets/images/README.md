# Image library

Images are grouped by the page or destination they belong to. Keep descriptive filenames when replacing or adding images, and update the matching `src` in the page HTML or `background-image` in `css/style.css`.

```text
images/
├── brand/                     Site logo
├── home/                      Homepage cards and hero
├── destinations/
│   ├── india/                 Domestic destination cards
│   └── international/         International destination cards
├── services/                  Travel service and booking images
├── shared/                    Photos reused across multiple pages
└── pages/                     Individual page hero backgrounds
    ├── about/
    ├── booking-process/
    ├── contact/
    ├── faq/
    ├── legal/
    ├── packages/
    └── planning/
```

The `.hero-*` image paths are set in `css/style.css`. Page card image paths are set in the relevant `.html` file. The `shared/` folder contains images referenced by more than one page or section.
