// Loaded before the example. The example then gets the answers saved on 26 December 2026, and the network stays unused.
import { readFileSync } from 'node:fs'

const answers = JSON.parse(readFileSync(process.env.ANSWERS, 'utf8'))

globalThis.fetch = async (url, { body }) => {
  const answer = answers[`${new URL(url).pathname} ${body}`]
  if (!answer) throw new Error(`No saved answer for ${url} ${body}`)
  return Response.json(answer)
}
