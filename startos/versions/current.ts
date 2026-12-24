import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.18.1:0',
  releaseNotes: {
    en_US: `Updated Lightning Terminal to 0.18.1, with Taproot Assets 0.9.2. Syncing with Taproot Assets universe servers uses less memory, requests to universe proof couriers are allowed more time before timing out, and an unknown LND channel type is handled gracefully.

[Full release notes](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.1)`,
    es_ES: `Lightning Terminal actualizado a 0.18.1, con Taproot Assets 0.9.2. La sincronización con los servidores de universo de Taproot Assets usa menos memoria, las solicitudes a los mensajeros de pruebas de universo disponen de más tiempo antes de agotarse y un tipo de canal de LND desconocido se gestiona correctamente.

[Notas de la versión completas](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.1)`,
    de_DE: `Lightning Terminal auf 0.18.1 aktualisiert, mit Taproot Assets 0.9.2. Die Synchronisierung mit Universe-Servern von Taproot Assets benötigt weniger Arbeitsspeicher, Anfragen an Universe-Proof-Kuriere haben mehr Zeit bis zur Zeitüberschreitung, und ein unbekannter LND-Kanaltyp wird sauber behandelt.

[Vollständige Versionshinweise](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.1)`,
    pl_PL: `Zaktualizowano Lightning Terminal do 0.18.1, z Taproot Assets 0.9.2. Synchronizacja z serwerami universe Taproot Assets zużywa mniej pamięci, żądania do kurierów dowodów universe mają więcej czasu przed przekroczeniem limitu, a nieznany typ kanału LND jest poprawnie obsługiwany.

[Pełne informacje o wydaniu](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.1)`,
    fr_FR: `Lightning Terminal mis à jour vers 0.18.1, avec Taproot Assets 0.9.2. La synchronisation avec les serveurs d’univers de Taproot Assets utilise moins de mémoire, les requêtes aux coursiers de preuves d’univers disposent de plus de temps avant expiration et un type de canal LND inconnu est géré correctement.

[Notes de version complètes](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.1)`,
  },
  migrations: {
    // 0.18.0:0 data cannot return to 0.17.x. A later version that allows downgrades must spin this off as a historical node.
    down: IMPOSSIBLE,
  },
})
