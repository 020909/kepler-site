import { initBotId } from 'botid/client/core'

// Vercel BotID: an invisible check on form posts, no CAPTCHA. The database limits still apply behind it.
initBotId({ protect: [{ path: '/api/forms', method: 'POST' }] })
