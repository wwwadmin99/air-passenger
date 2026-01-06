export const safeParseJson = <T>(maybeRawJson: string, fallback: T) => {
  try {
    return JSON.parse(maybeRawJson) as T
  } catch {
    return fallback
  }
}
