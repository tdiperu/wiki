'use strict'

/* global WIKI */

/**
 * Media Players Renderer
 */
module.exports = {
  async init($, config) {
    // -> YouTube
    const youtubeRegex = WIKI.data.regex.youtube
    $('a').each((i, elm) => {
      const href = $(elm).attr('href')
      if (href) {
        const match = href.match(youtubeRegex)
        if (match && match[1]) {
          $(elm).replaceWith(`<div class="video-container youtube"><iframe src="https://www.youtube.com/embed/${match[1]}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen width="640" height="360"></iframe></div>`)
        }
      }
    })

    // -> Vimeo
    const vimeoRegex = WIKI.data.regex.vimeo
    $('a').each((i, elm) => {
      const href = $(elm).attr('href')
      if (href) {
        const match = href.match(vimeoRegex)
        if (match && match[1]) {
          $(elm).replaceWith(`<div class="video-container vimeo"><iframe src="https://player.vimeo.com/video/${match[1]}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen width="640" height="360"></iframe></div>`)
        }
      }
    })

    // -> Dailymotion
    const dailymotionRegex = WIKI.data.regex.dailymotion
    $('a').each((i, elm) => {
      const href = $(elm).attr('href')
      if (href) {
        const match = href.match(dailymotionRegex)
        if (match && match[1]) {
          $(elm).replaceWith(`<div class="video-container dailymotion"><iframe src="https://www.dailymotion.com/embed/video/${match[1]}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen width="640" height="360"></iframe></div>`)
        }
      }
    })
  }
}
