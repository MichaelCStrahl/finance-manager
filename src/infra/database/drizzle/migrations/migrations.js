// This file is required for Expo/React Native SQLite migrations - https://orm.drizzle.team/quick-sqlite/expo

import m0000 from './20260728212232_groovy_hex/migration.sql'
import m0001 from './20261203193328_fixed_amount_as_total/migration.sql'
import m0002 from './20261203210000_occurrence_amount_overrides/migration.sql'

export default {
  migrations: {
    '20260728212232_groovy_hex': m0000,
    '20261203193328_fixed_amount_as_total': m0001,
    '20261203210000_occurrence_amount_overrides': m0002,
  },
}
