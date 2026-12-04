# Alireza Ghorbanpoor’s academic website

This site uses [al-folio](https://github.com/alshedivat/al-folio) and Jekyll. The About, Research, Publications, Projects, and CV pages live in `_pages/`. Project write-ups are in `_projects/`, the bibliography is in `_bibliography/papers.bib`, and the web CV is in `_data/cv.yml`.

For a local preview, run `bundle install` and then `bundle exec jekyll serve`, or follow the [al-folio installation guide](https://github.com/alshedivat/al-folio/blob/main/docs/INSTALL.md). GitHub Actions builds the site on pull requests. For deployment, the template workflow builds the site on `main` and updates the `gh-pages` branch.
