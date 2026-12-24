export default {
  fetch(request) {
    const url = new URL(request.url)
    return Response.redirect(`https://larkstep.app${url.pathname}${url.search}`, 301)
  },
}
