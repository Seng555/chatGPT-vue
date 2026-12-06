# chatGPT-vue

A chat interface built with Vue 2. The conversation sits on the left, the list of bots and
people you can talk to sits on the right, and pressing send posts the prompt to a backend that
returns the reply.

I wrote this to learn the Vue CLI stack properly: router, store, a component library and a
real HTTP call, instead of another single file example.

## What is in here

```
client/            the Vue 2 application
client/public/bots.json   the bot list shown in the sidebar
```

Stack: Vue 2.6 with the Vue CLI, `vue-router` for the panels, `vuex` for the conversation
state, `mint-ui` and `font-awesome` for the interface, `axios` for the requests. The interface
text is in Lao and English.

## Run

```bash
cd client
npm install
npm run dev        # http://localhost:8080
npm run build      # static output in client/dist
npm run lint
```

## The backend

The client posts the prompt to a companion server that talks to the model. That server is not
in this repository, so a fresh clone renders the interface but the send button has nowhere to
go.

If you want to run it end to end, copy `client/.env.example` to `client/.env` and set `VUE_APP_API_BASE_URL` to your server, or add a small Express service that accepts `{ prompt, botId }` and returns the reply text. The shape
the client expects is a single reply string; anything richer needs a matching change in the
store.

## Notes

- Vue 2 is end of life. This is kept as a record of the stack I learned on; new work should be
  Vue 3 with the composition API and Vite.
- `bots.json` holds the personas shown in the sidebar. Adding an entry there is enough to add
  a bot, as long as the backend knows the same id.
- No tests. The only piece with real logic is the store action that sends a prompt and appends
  the reply, which would be the first thing to cover.

