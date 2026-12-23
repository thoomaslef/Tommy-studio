/** Le launcher Tommy Studio (dépôt thoomaslef/tommy-launcher) : version publiée et archive à télécharger.
 *  À chaque nouvelle version : mettre à jour VERSION et SHA256 (affichés par tools/build_windows.sh du launcher),
 *  et joindre l'archive et l'installateur (TommyLauncher-Setup.exe) à une release « launcher-v<version> » du dépôt Tommy-studio. */
export const LAUNCHER = {
  version: '1.1.0',
  engine: '4.7.1',
  sha256: 'f5717997f818046e02dd831dc817c9585847c6fb079c8d00b2f809f8eb086738',
  /** Archive lue par la mise à jour automatique du launcher. */
  zip: 'https://github.com/thoomaslef/Tommy-studio/releases/latest/download/TommyLauncher-windows.zip',
  /** Installateur proposé par le bouton Télécharger du site. */
  setup: 'https://github.com/thoomaslef/Tommy-studio/releases/latest/download/TommyLauncher-Setup.exe',
  sizeMb: 27,
  page: 'https://www.tommy-studio.pro/#launcher',
};
