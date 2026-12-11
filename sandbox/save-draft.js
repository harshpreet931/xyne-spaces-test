import { saveDraft } from './api'
import { setStatus } from './status'

export async function onComposerBlur(channelId, text) {
  await saveDraft(channelId, text)
  setStatus('Draft saved')
}
