const fs = require('node:fs/promises');
const path = require('node:path');
const { AndroidConfig, withAndroidManifest, withDangerousMod } = require('expo/config-plugins');

// Acceso HTTP al directorio de Consultoría y a la Auth interna por VPN.
const networkSecurityConfig = `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="false">binarianet.com</domain>
        <domain includeSubdomains="false">svr-test2</domain>
    </domain-config>
</network-security-config>
`;

module.exports = function withConsultoriaHttp(config) {
  config = withAndroidManifest(config, (config) => {
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);
    app.$['android:networkSecurityConfig'] = '@xml/consultoria_network_security';
    return config;
  });

  return withDangerousMod(config, ['android', async (config) => {
    const dir = path.join(config.modRequest.platformProjectRoot, 'app', 'src', 'main', 'res', 'xml');
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, 'consultoria_network_security.xml'), networkSecurityConfig);
    return config;
  }]);
};
