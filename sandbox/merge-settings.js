export function mergeSettings(orgDefaults, userSettings) {
  return { ...orgDefaults, ...userSettings }
}
