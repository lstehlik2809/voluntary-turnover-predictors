# Predictors of voluntary employee turnover

[Explore the 57 predictors](https://lstehlik2809.github.io/voluntary-turnover-predictors/) · [Read the blog post](https://blog-about-people-analytics.netlify.app/posts/2021-12-12-overview-of-predictors-of-voluntary-employee-turnover/)

This browser version of Luděk Stehlík’s original Shiny app plots the absolute value of each corrected correlation against its standard error. The signs inside the points show direction. Select a point to see its definition and signed estimate. Select an outlined group repeatedly to see each predictor at those coordinates, or choose one by name.

The dashed lines show medians for the current selection. Filters and search also apply to both tables and their CSV, Excel and clipboard exports. The axes remain fixed.

## Data and interpretation

The 57 records in [data.js](docs/data.js) come from the original app’s dataTable.RDS. Estimates are based on [Rubenstein et al., Table 2](https://doi.org/10.1111/peps.12226). When the authors report estimates with and without the Hom et al. (2008) outlier, the app uses the estimates excluding it.

Significance labels are preserved from the original data. Actionability is Luděk Stehlík’s assessment. These associations do not demonstrate causality or predict which individual employees will leave.

## Run locally

Open [docs/index.html](docs/index.html) in a browser. All chart, filter and export logic runs locally in plain JavaScript. Only linked resources such as the paper require an internet connection. GitHub Pages serves the docs directory on main.
