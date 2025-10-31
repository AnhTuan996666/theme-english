/* global require */
"use strict";

const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const babel = require("gulp-babel");
const uglify = require("gulp-uglify");
const rename = require("gulp-rename");
const cleanCSS = require("gulp-clean-css");
const plumber = require("gulp-plumber");
const sourcemaps = require('gulp-sourcemaps');

const paths = {
  vietis: {
    styles: {
      src: "src/sass/**/*.scss",
      dest: "assets/css",
    },
    scripts: {
      src: "src/scripts/**/*.js",
      dest: "assets/js",
    },
  },
};

function styles(path) {
  return gulp
    .src(path.styles.src)
    .pipe(sourcemaps.init({loadMaps: true}))
    .pipe(sass())
    .pipe(cleanCSS())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(path.styles.dest))
    .pipe(gulp.dest(path.styles.dest, { sourcemaps: true }));
}

function scripts(path) {
  return gulp
    .src(path.scripts.src)
    .pipe(sourcemaps.init({loadMaps: true}))
    .pipe(plumber())
    .pipe(uglify())
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(path.scripts.dest))
    .pipe(gulp.dest(path.scripts.dest, { sourcemaps: true }));
}

function watch() {
  gulp.watch(paths.vietis.scripts.src, function () {
    return scripts(paths.vietis);
  });
  gulp.watch(paths.vietis.styles.src, function () {
    return styles(paths.vietis);
  });
}

exports.default = watch;
