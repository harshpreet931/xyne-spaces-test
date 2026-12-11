export function mergeSettings(orgDefaults, userSettings) {
  return Object.assign(orgDefaults, userSettings)
}
