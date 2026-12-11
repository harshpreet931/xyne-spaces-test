import { saveDraft } from './api'
import { setStatus } from './status'

export function onComposerBlur(channelId, text) {
  saveDraft(channelId, text)
  setStatus('Draft saved')
}
