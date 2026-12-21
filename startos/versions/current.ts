import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.18.0:0',
  releaseNotes: {
    en_US: `Updated Lightning Terminal to 0.18.0, with Taproot Assets 0.9.0, Loop 0.36.2, Pool 0.7.4 and Faraday 0.2.21.

- Back up Lightning Terminal in StartOS before updating. Taproot Assets and Loop upgrade their databases, and StartOS blocks downgrades.
- Taproot Assets upgrades its database on the first start after this update. Let it finish; on a large node it can take a few minutes.
- Taproot Assets now verifies TLS certificates by default when connecting to universe servers, proof couriers and auth mailboxes.

[Full release notes](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.0)`,
    es_ES: `Lightning Terminal actualizado a 0.18.0, con Taproot Assets 0.9.0, Loop 0.36.2, Pool 0.7.4 y Faraday 0.2.21.

- Haga una copia de seguridad de Lightning Terminal en StartOS antes de actualizar. Taproot Assets y Loop actualizan sus bases de datos y StartOS impide volver a una versión anterior.
- Taproot Assets actualiza su base de datos en el primer inicio tras esta actualización. Déjelo terminar; en un nodo grande puede tardar unos minutos.
- Taproot Assets ahora verifica por defecto los certificados TLS de los servidores de universo, mensajeros de pruebas y buzones de autenticación a los que se conecta.

[Notas de la versión completas](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.0)`,
    de_DE: `Lightning Terminal auf 0.18.0 aktualisiert, mit Taproot Assets 0.9.0, Loop 0.36.2, Pool 0.7.4 und Faraday 0.2.21.

- Erstellen Sie vor dem Update in StartOS eine Sicherung von Lightning Terminal. Taproot Assets und Loop aktualisieren ihre Datenbanken, und StartOS verhindert ein Downgrade.
- Taproot Assets aktualisiert beim ersten Start nach diesem Update seine Datenbank. Lassen Sie den Vorgang abschließen; auf einem großen Knoten kann er einige Minuten dauern.
- Taproot Assets prüft jetzt standardmäßig die TLS-Zertifikate der Universe-Server, Proof-Kuriere und Auth-Postfächer, mit denen es sich verbindet.

[Vollständige Versionshinweise](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.0)`,
    pl_PL: `Zaktualizowano Lightning Terminal do 0.18.0, z Taproot Assets 0.9.0, Loop 0.36.2, Pool 0.7.4 i Faraday 0.2.21.

- Przed aktualizacją wykonaj w StartOS kopię zapasową Lightning Terminal. Taproot Assets i Loop aktualizują swoje bazy danych, a StartOS blokuje powrót do starszej wersji.
- Taproot Assets aktualizuje swoją bazę danych przy pierwszym uruchomieniu po tej aktualizacji. Pozwól jej się zakończyć; na dużym węźle może to potrwać kilka minut.
- Taproot Assets domyślnie weryfikuje teraz certyfikaty TLS serwerów universe, kurierów dowodów i skrzynek uwierzytelniania, z którymi się łączy.

[Pełne informacje o wydaniu](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.0)`,
    fr_FR: `Lightning Terminal mis à jour vers 0.18.0, avec Taproot Assets 0.9.0, Loop 0.36.2, Pool 0.7.4 et Faraday 0.2.21.

- Sauvegardez Lightning Terminal dans StartOS avant la mise à jour. Taproot Assets et Loop mettent à jour leurs bases de données et StartOS bloque le retour à une version antérieure.
- Taproot Assets met à jour sa base de données au premier démarrage après cette mise à jour. Laissez-la se terminer ; sur un nœud volumineux, cela peut prendre quelques minutes.
- Taproot Assets vérifie désormais par défaut les certificats TLS des serveurs d’univers, coursiers de preuves et boîtes d’authentification auxquels il se connecte.

[Notes de version complètes](https://github.com/lightninglabs/lightning-terminal/releases/tag/v0.18.0)`,
  },
  migrations: {
    // 0.18.0:0 data cannot return to 0.17.x. A later version that allows downgrades must spin this off as a historical node.
    down: IMPOSSIBLE,
  },
})
