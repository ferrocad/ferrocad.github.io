export const SITE = {
  name: 'FerroCAD',
  title: 'FerroCAD — Parametric 3D CAD, Built in Rust',
  description:
    'Native .FCStd workflows pairing script-first precision with direct viewport manipulation.',
  url: 'https://ferrocad.github.io',
  version: 'v0.1.7',
  github: 'https://github.com/ferrocad/ferrocad',
  webApp: 'https://ferrocad.github.io/app/',
  webRepo: 'https://github.com/ferrocad/app',
  issues: 'https://github.com/ferrocad/ferrocad/issues',
  releases: 'https://github.com/ferrocad/ferrocad/releases/latest',
  docs: 'https://ferrocad.github.io/docs/',
  tutorial: 'https://ferrocad.github.io/docs/tutorials/first-model.html',
  pythonApi: 'https://ferrocad.github.io/docs/python-api/',
  mods: 'https://ferrocad.github.io/docs/mods/',
  license: 'LGPL-2.1-or-later OR Apache-2.0',
  licenseUrls: [
    'https://spdx.org/licenses/LGPL-2.1-or-later.html',
    'https://spdx.org/licenses/Apache-2.0.html',
  ],
  downloads: {
    linuxAppImage:
      'https://github.com/ferrocad/ferrocad/releases/latest/download/ferrocad-x86_64.AppImage',
    linuxPartAppImage:
      'https://github.com/ferrocad/ferrocad/releases/latest/download/ferrocad-parametric-x86_64.AppImage',
    windowsZip:
      'https://github.com/ferrocad/ferrocad/releases/latest/download/ferrocad-windows-x86_64.zip',
  },
} as const;
