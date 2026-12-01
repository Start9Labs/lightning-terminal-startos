import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.17.12:2',
  releaseNotes: {
    en_US:
      'While LND is starting, the health check says Lightning Terminal is waiting for it.',
    es_ES:
      'Mientras LND se inicia, la comprobación de estado indica que Lightning Terminal lo está esperando.',
    de_DE:
      'Während LND startet, zeigt die Statusprüfung an, dass Lightning Terminal darauf wartet.',
    pl_PL:
      'Podczas uruchamiania LND kontrola stanu informuje, że Lightning Terminal na nie czeka.',
    fr_FR:
      'Pendant le démarrage de LND, la vérification d’état indique que Lightning Terminal l’attend.',
  },
  migrations: {},
})
