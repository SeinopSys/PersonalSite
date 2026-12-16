let mix = require('laravel-mix');

let fs = require('fs');
let path = require('path');

const resourcesPath = fs.realpathSync(path.join(__dirname, 'resources'));

const jsFiles = fs.readdirSync(path.join(resourcesPath, 'js'));
const scssFiles = fs.readdirSync(path.join(resourcesPath, 'sass')).filter(str => /^(?!_)[^\\/]+$/.test(str));

mix.disableNotifications();

// const basename = (filename) => filename.replace(/\..+$/, '');

jsFiles.forEach(filename => {
  if (!filename.includes('.')) return;
  mix.ts(`resources/js/${filename}`, `js`);
});

scssFiles.forEach(filename => {
  if (!filename.includes('.')) return;
  mix.sass(`resources/sass/${filename}`, 'css');
});

// pdf.js and its worker for the bills page, loaded by the browser as-is (see resources/js/bills/pdf.ts).
// Both are ES modules, renamed to .js because nginx has no MIME type for .mjs and browsers won't run them without one.
mix.copy('node_modules/pdfjs-dist/legacy/build/pdf.min.mjs', 'public/js/pdf.v4.min.js');
mix.copy('node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs', 'public/js/pdf.worker.v4.min.js');

mix.autoload({ 'jquery': ['window.$', 'window.jQuery'] });

mix.preact();

mix.version();

mix.webpackConfig({
  resolve: {
    fallback: {
      'react-native-fs': false,
      fs: false,
    },
  },
});
