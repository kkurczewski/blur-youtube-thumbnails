const SHORT_VIDEO = "a[href^='/shorts']"

/**
 * @param {Element} root
 * @param {VideoCallback} videoCallback
 */
async function homePageObserver(root, videoCallback) {
  const pageRoot = await find(root, "#page-manager > ytd-browse[page-subtype=home]")
  const scroll = await find(pageRoot, "#primary #contents")

  const recyclingCallback = recyclerCallback(videoCallback)
  const slotObserver = new DirectChildObserver(node => {
    // observe all slots for changes...
    if (node.matches(`:has(${SHORT_VIDEO})`)) {
      const shortsShelf = node.querySelector(`:only-of-type:has(> :nth-child(2) ${SHORT_VIDEO})`)
      shortsShelf.childNodes.forEach(/** Element */ short => {
        recyclingCallback(short)
      })
    } else if (node.matches(`:has(${VIDEO_LINK})`)) {
      // ...but apply blur only on videos or shorts
      recyclingCallback(node)
    }
  })

  observeDirectChildrens(scroll, node => slotObserver.observe(node))
}