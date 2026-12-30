// provider data, synchronized at 2026-12-30T08:30:48.582Z

/** Simplified provider entry with scheme patterns and endpoint. */
export interface SimplifiedProvider {
  /** Scheme patterns (protocol-relative globs with * wildcards) */
  s: string[];
  /** Endpoint URL (protocol-relative, format=json) */
  e: string;
}

export const providers: SimplifiedProvider[] = [
  {
    "s": [
      "//11plus.co/posts/*",
      "//11plus.co/fan-arena/*",
      "//11plus.co/rules/*",
      "//11plus.co/notices/*",
      "//11plus.co/embed/posts/*",
      "//www.11plus.co/posts/*",
      "//www.11plus.co/fan-arena/*",
      "//www.11plus.co/rules/*",
      "//www.11plus.co/notices/*",
      "//www.11plus.co/embed/posts/*"
    ],
    "e": "//11plus.co/oembed"
  },
  {
    "s": [
      "//app.1mind.com/embed/*",
      "//app.1mind.com/embed/*/*",
      "//app.dev.1mind.com/embed/*",
      "//app.dev.1mind.com/embed/*/*"
    ],
    "e": "//app.1mind.com/oembed"
  },
  {
    "s": [
      "//www.23hq.com/*/photo/*"
    ],
    "e": "//www.23hq.com/23/oembed"
  },
  {
    "s": [
      "//playout.3qsdn.com/embed/*"
    ],
    "e": "//playout.3qsdn.com/oembed"
  },
  {
    "s": [
      "//3speak.tv/watch?v=*",
      "//www.3speak.tv/watch?v=*",
      "//3speak.tv/shorts?v=*",
      "//www.3speak.tv/shorts?v=*"
    ],
    "e": "//3speak.tv/oembed"
  },
  {
    "s": [
      "//store.abraia.me/*"
    ],
    "e": "//api.abraia.me/oembed"
  },
  {
    "s": [
      "//play.acast.com/s/*",
      "//shows.acast.com/*/episodes/*"
    ],
    "e": "//oembed.acast.com/v1/embed-player"
  },
  {
    "s": [
      "//secure.actblue.com/donate/*"
    ],
    "e": "//secure.actblue.com/cf/oembed"
  },
  {
    "s": [
      "//adilo.bigcommand.com/watch/*"
    ],
    "e": "//adilo.bigcommand.com/web/oembed"
  },
  {
    "s": [
      "//vod.afreecatv.com/player/",
      "//v.afree.ca/ST/",
      "//vod.afreecatv.com/ST/",
      "//vod.afreecatv.com/PLAYER/STATION/",
      "//play.afreecatv.com/"
    ],
    "e": "//openapi.afreecatv.com/oembed/embedinfo"
  },
  {
    "s": [
      "//www.aistockradars.com/company/*",
      "//aistockradars.com/company/*"
    ],
    "e": "//www.aistockradars.com/api/oembed"
  },
  {
    "s": [
      "//altium.com/viewer/*"
    ],
    "e": "//viewer.altium.com/shell/oembed"
  },
  {
    "s": [
      "//app.altrulabs.com/*/*?answer_id=*",
      "//app.altrulabs.com/player/*"
    ],
    "e": "//api.altrulabs.com/api/v1/social/oembed"
  },
  {
    "s": [
      "//amcharts.page/*/*",
      "//chart.amcharts.com/*/*"
    ],
    "e": "//live.amcharts.com/api/oembed"
  },
  {
    "s": [
      "//amtraker.com/trains/*",
      "//amtraker.com/trains/*/*",
      "//*.amtraker.com/trains/*",
      "//*.amtraker.com/trains/*/*"
    ],
    "e": "//api.amtraker.com/v3/oembed"
  },
  {
    "s": [
      "//www.animatron.com/project/*",
      "//animatron.com/project/*"
    ],
    "e": "//animatron.com/oembed/json"
  },
  {
    "s": [
      "//animoto.com/play/*"
    ],
    "e": "//animoto.com/oembeds/create"
  },
  {
    "s": [
      "//anniemusic.app/t/*",
      "//anniemusic.app/p/*"
    ],
    "e": "//api.anniemusic.app/api/v1/oembed"
  },
  {
    "s": [
      "//appforcestudio.com/playground/*"
    ],
    "e": "//us-central1-themerax-cc903.cloudfunctions.net/playgroundApi/oembed"
  },
  {
    "s": [
      "//podcasts.apple.com/*"
    ],
    "e": "//podcasts.apple.com/api/oembed"
  },
  {
    "s": [
      "//storymaps.arcgis.com/stories/*"
    ],
    "e": "//storymaps.arcgis.com/oembed"
  },
  {
    "s": [
      "//artnap.com/artwork/*"
    ],
    "e": "//artnap.com/oembed"
  },
  {
    "s": [
      "//*.studio.assemblrworld.com/creation/*",
      "//studio.assemblrworld.com/creation/*",
      "//*.app-edu.assemblrworld.com/Creation/*",
      "//app-edu.assemblrworld.com/Creation/*",
      "//assemblr.world/*",
      "//editor.assemblrworld.com/*",
      "//*.assemblrworld.com/creation/*",
      "//*.assemblrworld.com/Creation/*"
    ],
    "e": "//studio.assemblrworld.com/api/oembed"
  },
  {
    "s": [
      "//assistloop.ai/embed/canva/*"
    ],
    "e": "//assistloop.ai/api/oembed"
  },
  {
    "s": [
      "//atlantisdatasolutions.com/*/*",
      "//atlantisdatasolutions.com/embed/chart/*/*",
      "//atlantisdatasolutions.com/yield-curves",
      "//atlantisdatasolutions.com/sovereign-yield-curves",
      "//atlantisdatasolutions.com/screener",
      "//atlantisdatasolutions.com/bubble-chart-screener",
      "//atlantisdatasolutions.com/embed/yield-curve",
      "//atlantisdatasolutions.com/embed/sovereign-curve",
      "//atlantisdatasolutions.com/embed/screener",
      "//atlantisdatasolutions.com/embed/europe-screener",
      "//atlantisdatasolutions.com/embed/rankings/*"
    ],
    "e": "//atlantisdatasolutions.com/oembed"
  },
  {
    "s": [
      "//audio.com/*",
      "//www.audio.com/*"
    ],
    "e": "//api.audio.com/oembed"
  },
  {
    "s": [
      "//audioboom.com/channels/*",
      "//audioboom.com/channel/*",
      "//audioboom.com/playlists/*",
      "//audioboom.com/podcasts/*",
      "//audioboom.com/podcast/*",
      "//audioboom.com/posts/*",
      "//audioboom.com/episodes/*"
    ],
    "e": "//audioboom.com/publishing/oembed.json"
  },
  {
    "s": [
      "//audioclip.naver.com/channels/*/clips/*",
      "//audioclip.naver.com/audiobooks/*"
    ],
    "e": "//audioclip.naver.com/oembed"
  },
  {
    "s": [
      "//audiomack.com/*/song/*",
      "//audiomack.com/*/album/*",
      "//audiomack.com/*/playlist/*"
    ],
    "e": "//audiomack.com/oembed"
  },
  {
    "s": [
      "//podcasts.audiomeans.fr/*"
    ],
    "e": "//podcasts.audiomeans.fr/services/oembed"
  },
  {
    "s": [
      "//audiosfx.org/audio/*",
      "//audiosfx.org/playlist/*"
    ],
    "e": "//audiosfx.org/api/oembed"
  },
  {
    "s": [
      "//audius.co/*"
    ],
    "e": "//audius.co/oembed"
  },
  {
    "s": [
      "//backtracks.fm/*/*/e/*",
      "//backtracks.fm/*/s/*/*",
      "//backtracks.fm/*/*/*/*/e/*/*",
      "//backtracks.fm/*"
    ],
    "e": "//backtracks.fm/oembed"
  },
  {
    "s": [
      "//balsamiq.cloud/*"
    ],
    "e": "//balsamiq.cloud/oembed"
  },
  {
    "s": [],
    "e": "//www.beautiful.ai/api/oembed"
  },
  {
    "s": [
      "//www.behance.net/gallery/*/*",
      "//www.behance.net/*/services/*/*"
    ],
    "e": "//www.behance.net/services/oembed"
  },
  {
    "s": [
      "//beta.quellensuche.de/*"
    ],
    "e": "//beta.quellensuche.de/api/oembed"
  },
  {
    "s": [],
    "e": "//api.bitchute.com/oembed/"
  },
  {
    "s": [
      "//blackfire.io/profiles/*/graph",
      "//blackfire.io/profiles/compare/*/graph"
    ],
    "e": "//blackfire.io/oembed"
  },
  {
    "s": [
      "//blogcast.host/embed/*",
      "//blogcast.host/embedly/*"
    ],
    "e": "//blogcast.host/oembed"
  },
  {
    "s": [
      "//bsky.app/profile/*/post/*"
    ],
    "e": "//embed.bsky.app/oembed"
  },
  {
    "s": [
      "//bondbyisin.com/bond/*",
      "//bondbyisin.com/swap-curves*",
      "//bondbyisin.com/embed/bond-price/*",
      "//bondbyisin.com/embed/swap-curve*",
      "//www.bondbyisin.com/bond/*",
      "//www.bondbyisin.com/swap-curves*",
      "//www.bondbyisin.com/embed/bond-price/*",
      "//www.bondbyisin.com/embed/swap-curve*"
    ],
    "e": "//bondbyisin.com/oembed"
  },
  {
    "s": [
      "//www.bookingmood.com/embed/*/*"
    ],
    "e": "//bookingmood.com/api/oembed"
  },
  {
    "s": [
      "//www.bornetube.dk/media/*",
      "//www.bornetube.dk/video/*"
    ],
    "e": "//www.bornetube.dk/media/lasync/oembed/"
  },
  {
    "s": [
      "//boxofficebuz.com/embed/video/*"
    ],
    "e": "//api.boxofficebuz.com/v2/oembed"
  },
  {
    "s": [
      "//players.brightcove.net/*/*/index.html?videoId=*",
      "//players.brightcove.net/*/*/index.html?playlistId=*",
      "//bcove.video/*"
    ],
    "e": "//oembed.brightcove.com/"
  },
  {
    "s": [
      "//budgetpixel.com/p/*",
      "//budgetpixel.com/sfx/*",
      "//budgetpixel.com/background-music/*"
    ],
    "e": "//budgetpixel.com/oembed"
  },
  {
    "s": [
      "//www.bumper.com/oembed/bumper",
      "//www.bumper.com/oembed-s/bumper"
    ],
    "e": "//www.bumper.com/oembed/bumper"
  },
  {
    "s": [
      "//player.mediadelivery.net/*",
      "//iframe.mediadelivery.net/*",
      "//video.bunnycdn.com/*"
    ],
    "e": "//video.bunnycdn.com/OEmbed"
  },
  {
    "s": [
      "//buttondown.email/*"
    ],
    "e": "//buttondown.email/embed"
  },
  {
    "s": [
      "//cmc.byzart.eu/files/*"
    ],
    "e": "//cmc.byzart.eu/oembed/"
  },
  {
    "s": [
      "//cacoo.com/diagrams/*"
    ],
    "e": "//cacoo.com/oembed.json"
  },
  {
    "s": [
      "//calget.com/calendar-embed/*"
    ],
    "e": "//calget.com/oembed"
  },
  {
    "s": [
      "//www.canva.com/design/*/view"
    ],
    "e": "//www.canva.com/_oembed"
  },
  {
    "s": [
      "//canvastera.com/s/*",
      "//www.canvastera.com/s/*"
    ],
    "e": "//canvastera.com/oembed"
  },
  {
    "s": [
      "//carbon.music/*",
      "//www.carbon.music/*"
    ],
    "e": "//carbon.music/oembed"
  },
  {
    "s": [
      "//carbonvoice.app/s/*",
      "//carbonvoice.app/m/*",
      "//carbonvoice.app/c/*"
    ],
    "e": "//carbonvoice.app/api/oembed"
  },
  {
    "s": [
      "//www.cassetta.fm/post/*",
      "//cassetta.fm/post/*"
    ],
    "e": "//www.cassetta.fm/api/oembed"
  },
  {
    "s": [
      "//castle.xyz/d/*"
    ],
    "e": "//castle.xyz/api/oembed"
  },
  {
    "s": [
      "//www.castmake-ai.com/c/*/episodes/*"
    ],
    "e": "//castmake-ai.com/api/embed"
  },
  {
    "s": [
      "//img.catbo.at/*"
    ],
    "e": "//img.catbo.at/oembed.json"
  },
  {
    "s": [
      "//embeds.celero.io/*"
    ],
    "e": "//api.celero.io/api/oembed"
  },
  {
    "s": [
      "//view.ceros.com/*"
    ],
    "e": "//view.ceros.com/oembed"
  },
  {
    "s": [
      "//chanceindex.com/odds/*"
    ],
    "e": "//chanceindex.com/api/oembed"
  },
  {
    "s": [
      "//public.chartblocks.com/c/*"
    ],
    "e": "//embed.chartblocks.com/1.0/oembed"
  },
  {
    "s": [
      "//chroco.ooo/mypage/*",
      "//chroco.ooo/story/*"
    ],
    "e": "//chroco.ooo/embed"
  },
  {
    "s": [
      "//www.circlezeroeight.com/features/*",
      "//www.circlezeroeight.com/news/*",
      "//www.circlezeroeight.com/sport/*",
      "//www.circlezeroeight.com/style/*",
      "//www.circlezeroeight.com/culture/*"
    ],
    "e": "//www.circlezeroeight.com/api/oembed"
  },
  {
    "s": [
      "//www.circuitlab.com/circuit/*"
    ],
    "e": "//www.circuitlab.com/circuit/oembed/"
  },
  {
    "s": [
      "//clipform.io/*"
    ],
    "e": "//api.clipform.io/v1/oembed"
  },
  {
    "s": [
      "//www.clipland.com/v/*"
    ],
    "e": "//www.clipland.com/api/oembed"
  },
  {
    "s": [
      "//clueso.site/*"
    ],
    "e": "//clueso.site/api/oembed"
  },
  {
    "s": [
      "//clyp.it/*",
      "//clyp.it/playlist/*"
    ],
    "e": "//api.clyp.it/oembed/"
  },
  {
    "s": [
      "//codebender.cc/project*"
    ],
    "e": "//codebender.cc/oembed"
  },
  {
    "s": [
      "//codehs.com/editor/share_abacus/*"
    ],
    "e": "//codehs.com/api/sharedprogram/1/oembed/"
  },
  {
    "s": [
      "//codepen.io/*"
    ],
    "e": "//codepen.io/api/oembed"
  },
  {
    "s": [
      "//codepoints.net/*",
      "//www.codepoints.net/*"
    ],
    "e": "//codepoints.net/api/v1/oembed"
  },
  {
    "s": [
      "//codesandbox.io/s/*",
      "//codesandbox.io/embed/*"
    ],
    "e": "//codesandbox.io/oembed"
  },
  {
    "s": [
      "//www.collegehumor.com/video/*"
    ],
    "e": "//www.collegehumor.com/oembed.json"
  },
  {
    "s": [
      "//coloringmonster.com/coloring-page/*",
      "//coloringmonster.com/monsterpieces/*"
    ],
    "e": "//coloringmonster.com/oembed"
  },
  {
    "s": [
      "//commaful.com/play/*"
    ],
    "e": "//commaful.com/api/oembed/"
  },
  {
    "s": [
      "//coub.com/view/*",
      "//coub.com/embed/*"
    ],
    "e": "//coub.com/api/oembed.json"
  },
  {
    "s": [
      "//crumb.sh/*"
    ],
    "e": "//crumb.sh/oembed/"
  },
  {
    "s": [
      "//cueup.io/user/*/sounds/*"
    ],
    "e": "//gql.cueup.io/oembed"
  },
  {
    "s": [
      "//*.curated.co/*"
    ],
    "e": "//api.curated.co/oembed"
  },
  {
    "s": [
      "//dcalculators.com/*/*/*/"
    ],
    "e": "//dcalculators.com/oembed"
  },
  {
    "s": [
      "//app.dadan.io/*",
      "//stage.dadan.io/*"
    ],
    "e": "//app.dadan.io/api/video/oembed"
  },
  {
    "s": [
      "//www.dailymotion.com/video/*",
      "//geo.dailymotion.com/player.html?video=*"
    ],
    "e": "//www.dailymotion.com/services/oembed"
  },
  {
    "s": [
      "//dalexni.com/i/*"
    ],
    "e": "//dalexni.com/oembed/"
  },
  {
    "s": [
      "//datawrapper.dwcdn.net/*"
    ],
    "e": "//api.datawrapper.de/v3/oembed/"
  },
  {
    "s": [
      "//debatr.tv/d/*",
      "//debatr.tv/t/*",
      "//debatr.tv/embed/*"
    ],
    "e": "//debatr.tv/api/oembed"
  },
  {
    "s": [
      "//app.demofly.ai/s/*",
      "//demofly.ai/s/*"
    ],
    "e": "//app.demofly.ai/api/oembed"
  },
  {
    "s": [
      "//*.deseret.com/*"
    ],
    "e": "//embed.deseret.com/"
  },
  {
    "s": [
      "//*.deviantart.com/art/*",
      "//*.deviantart.com/*#/d*",
      "//fav.me/*",
      "//sta.sh/*",
      "//*.deviantart.com/*/art/*"
    ],
    "e": "//backend.deviantart.com/oembed"
  },
  {
    "s": [
      "//www.ultimedia.com/central/video/edit/id/*/topic_id/*/",
      "//www.ultimedia.com/default/index/videogeneric/id/*/showtitle/1/viewnc/1",
      "//www.ultimedia.com/default/index/videogeneric/id/*"
    ],
    "e": "//www.ultimedia.com/api/search/oembed"
  },
  {
    "s": [
      "//*.docdroid.net/*",
      "//docdro.id/*",
      "//*.docdroid.com/*"
    ],
    "e": "//www.docdroid.net/api/oembed"
  },
  {
    "s": [
      "//docswell.com/s/*/*",
      "//www.docswell.com/s/*/*"
    ],
    "e": "//www.docswell.com/service/oembed"
  },
  {
    "s": [
      "//www.documentcloud.org/documents/*"
    ],
    "e": "//api.www.documentcloud.org/api/oembed"
  },
  {
    "s": [
      "//dotsub.com/view/*"
    ],
    "e": "//dotsub.com/services/oembed"
  },
  {
    "s": [
      "//www.dreambroker.com/channel/*/*"
    ],
    "e": "//dreambroker.com/channel/oembed"
  },
  {
    "s": [
      "//d.tube/v/*"
    ],
    "e": "//api.d.tube/oembed"
  },
  {
    "s": [
      "//ecency.com/@*/*",
      "//ecency.com/*/@*/*"
    ],
    "e": "//ecency.com/api/oembed"
  },
  {
    "s": [],
    "e": "//www.edumedia-sciences.com/oembed.json"
  },
  {
    "s": [],
    "e": "//www.edumedia-sciences.com/oembed.xml"
  },
  {
    "s": [
      "//egliseinfo.catholique.fr/*"
    ],
    "e": "//egliseinfo.catholique.fr/api/oembed"
  },
  {
    "s": [
      "//electiontracker.eu/*"
    ],
    "e": "//electiontracker.eu/oembed"
  },
  {
    "s": [
      "//elevenlabs.io/*"
    ],
    "e": "//elevenlabs.io/next/oembed"
  },
  {
    "s": [
      "//www.elupedia.fr/elus/*",
      "//www.elupedia.fr/scrutins/*"
    ],
    "e": "//www.elupedia.fr/api/oembed"
  },
  {
    "s": [
      "//www.embases.com/e/*"
    ],
    "e": "//www.embases.com/api/oembed"
  },
  {
    "s": [
      "//embedery.com/widget/*"
    ],
    "e": "//embedery.com/api/oembed"
  },
  {
    "s": [
      "//eshendetesia.com/businesses/*",
      "//eshendetesia.com/posts/*",
      "//eshendetesia.com/doctor/*",
      "//eshendetesia.com/events/*",
      "//eshendetesia.com/jobs/*",
      "//eshendetesia.com/commerce/product/*",
      "//eshendetesia.com/commerce/classified/*",
      "//eshendetesia.com/services/modules/*",
      "//eshendetesia.com/s/*"
    ],
    "e": "//eshendetesia.com/api/v1/seo/oembed"
  },
  {
    "s": [
      "//e-shendetesia.com/businesses/*",
      "//e-shendetesia.com/posts/*",
      "//e-shendetesia.com/doctor/*",
      "//e-shendetesia.com/events/*",
      "//e-shendetesia.com/jobs/*",
      "//e-shendetesia.com/commerce/product/*",
      "//e-shendetesia.com/commerce/classified/*",
      "//e-shendetesia.com/services/modules/*",
      "//e-shendetesia.com/s/*"
    ],
    "e": "//e-shendetesia.com/api/v1/seo/oembed"
  },
  {
    "s": [
      "//ethfiddle.com/*"
    ],
    "e": "//ethfiddle.com/services/oembed/"
  },
  {
    "s": [
      "//evt.live/*",
      "//evt.live/*/*",
      "//live.eventlive.pro/*",
      "//live.eventlive.pro/*/*"
    ],
    "e": "//evt.live/api/oembed"
  },
  {
    "s": [
      "//app.everviz.com/embed/*"
    ],
    "e": "//api.everviz.com/oembed"
  },
  {
    "s": [
      "//cdn.everwall.com/hubs/iframe/*"
    ],
    "e": "//cdn.everwall.com/hubs/oembed"
  },
  {
    "s": [
      "//everypage.co/*"
    ],
    "e": "//everypage.co/oembed"
  },
  {
    "s": [
      "//www.facebook.com/*/posts/*",
      "//www.facebook.com/*/activity/*",
      "//www.facebook.com/*/photos/*",
      "//www.facebook.com/photo.php?fbid=*",
      "//www.facebook.com/photos/*",
      "//www.facebook.com/permalink.php?story_fbid=*",
      "//www.facebook.com/media/set?set=*",
      "//www.facebook.com/questions/*",
      "//www.facebook.com/notes/*/*/*"
    ],
    "e": "//graph.facebook.com/v16.0/oembed_post"
  },
  {
    "s": [
      "//www.facebook.com/*/videos/*",
      "//www.facebook.com/video.php?id=*",
      "//www.facebook.com/video.php?v=*"
    ],
    "e": "//graph.facebook.com/v16.0/oembed_video"
  },
  {
    "s": [
      "//www.facebook.com/*"
    ],
    "e": "//graph.facebook.com/v16.0/oembed_page"
  },
  {
    "s": [
      "//faithlifetv.com/items/*",
      "//faithlifetv.com/items/resource/*/*",
      "//faithlifetv.com/media/*",
      "//faithlifetv.com/media/assets/*",
      "//faithlifetv.com/media/resource/*/*"
    ],
    "e": "//faithlifetv.com/api/oembed"
  },
  {
    "s": [
      "//faxo.com/*"
    ],
    "e": "//faxo.com/oembed"
  },
  {
    "s": [
      "//haus.fazen.co/embed/music/*"
    ],
    "e": "//haus.fazen.co/api/oembed"
  },
  {
    "s": [
      "//www.figma.com/file/*",
      "//www.figma.com/design/*",
      "//www.figma.com/board/*",
      "//www.figma.com/slides/*",
      "//www.figma.com/buzz/*",
      "//www.figma.com/site/*",
      "//www.figma.com/make/*"
    ],
    "e": "//www.figma.com/api/oembed"
  },
  {
    "s": [
      "//app.filestage.io/step/**"
    ],
    "e": "//app.filestage.io/oembed"
  },
  {
    "s": [
      "//*.fireworktv.com/*",
      "//*.fireworktv.com/embed/*/v/*"
    ],
    "e": "//www.fireworktv.com/oembed"
  },
  {
    "s": [
      "//www.fite.tv/watch/*"
    ],
    "e": "//www.fite.tv/oembed"
  },
  {
    "s": [
      "//flat.io/score/*",
      "//*.flat.io/score/*"
    ],
    "e": "//flat.io/services/oembed"
  },
  {
    "s": [
      "//*.flickr.com/photos/*",
      "//flic.kr/p/*",
      "//flic.kr/s/*",
      "//*.*.flickr.com/*/*"
    ],
    "e": "//www.flickr.com/services/oembed/"
  },
  {
    "s": [
      "//flipbookmaker.co/v/*"
    ],
    "e": "//flipbookmaker.co/oembed"
  },
  {
    "s": [
      "//public.flourish.studio/visualisation/*",
      "//public.flourish.studio/story/*"
    ],
    "e": "//app.flourish.studio/api/v1/oembed"
  },
  {
    "s": [
      "//flowhub.org/f/*",
      "//flowhub.org/s/*"
    ],
    "e": "//flowhub.org/o/embed"
  },
  {
    "s": [
      "//fomr.io/s/*",
      "//www.fomr.io/s/*"
    ],
    "e": "//api.fomr.io/public/oembed"
  },
  {
    "s": [
      "//fooday.app/*/reviews/*",
      "//fooday.app/*/spots/*"
    ],
    "e": "//fooday.app/oembed"
  },
  {
    "s": [
      "//forms.form-data.com/*"
    ],
    "e": "//forms.form-data.com/api/oembed"
  },
  {
    "s": [
      "//fiso.foxsports.com.au/isomorphic-widget/*"
    ],
    "e": "//fiso.foxsports.com.au/oembed"
  },
  {
    "s": [
      "//framatube.org/w/*"
    ],
    "e": "//framatube.org/services/oembed"
  },
  {
    "s": [
      "//framebuzz.com/v/*"
    ],
    "e": "//framebuzz.com/oembed/"
  },
  {
    "s": [
      "//framer.com/share/*",
      "//framer.com/embed/*"
    ],
    "e": "//api.framer.com/web/oembed"
  },
  {
    "s": [
      "//framerate.tv/watch/*"
    ],
    "e": "//framerate.tv/api/oembed"
  },
  {
    "s": [
      "//frequencing.com/track/*",
      "//frequencing.com/post/*",
      "//frequencing.com/user/*/playlists/*",
      "//frequencing.com/groups/*"
    ],
    "e": "//frequencing.com/api/oembed"
  },
  {
    "s": [
      "//fritube.ch/v/*"
    ],
    "e": "//fritube.ch/services/oembed"
  },
  {
    "s": [
      "//fullscreencountdown.com/*",
      "//www.fullscreencountdown.com/*"
    ],
    "e": "//fullscreencountdown.com/oembed"
  },
  {
    "s": [
      "//www.gentoon.ai/community/posts/*",
      "//www.gentoon.ai/*/community/posts/*",
      "//gentoon.ai/community/posts/*",
      "//gentoon.ai/*/community/posts/*",
      "//www.gentoon.ai/embed/post/*"
    ],
    "e": "//www.gentoon.ai/api/oembed"
  },
  {
    "s": [
      "//geometryviewer.com/v/*",
      "//www.geometryviewer.com/v/*"
    ],
    "e": "//geometryviewer.com/oembed"
  },
  {
    "s": [
      "//gty.im/*"
    ],
    "e": "//embed.gettyimages.com/oembed"
  },
  {
    "s": [
      "//www.gifnote.com/play/*"
    ],
    "e": "//www.gifnote.com/services/oembed"
  },
  {
    "s": [
      "//gigngo.org/watch/*",
      "//gigngo.org/embed/*"
    ],
    "e": "//gigngo.org/oembed"
  },
  {
    "s": [
      "//giphy.com/gifs/*",
      "//giphy.com/clips/*",
      "//gph.is/*",
      "//media.giphy.com/media/*/giphy.gif"
    ],
    "e": "//giphy.com/services/oembed"
  },
  {
    "s": [],
    "e": "//gloria.tv/oembed/"
  },
  {
    "s": [
      "//view.gmetri.com/*",
      "//*.gmetri.com/*"
    ],
    "e": "//embed.gmetri.com/oembed/"
  },
  {
    "s": [
      "//app.gong.io/call?id=*"
    ],
    "e": "//app.gong.io/oembed"
  },
  {
    "s": [
      "//www.good-for-job.jp/slides/*"
    ],
    "e": "//www.good-for-job.jp/api/oembed"
  },
  {
    "s": [
      "//grain.co/highlight/*",
      "//grain.co/share/*",
      "//grain.com/share/*"
    ],
    "e": "//api.grain.com/_/api/oembed"
  },
  {
    "s": [
      "//gumlet.tv/watch/*",
      "//play.gumlet.io/embed/*"
    ],
    "e": "//api.gumlet.com/v1/oembed"
  },
  {
    "s": [
      "//gw2fashions.com/fashion/*"
    ],
    "e": "//gw2fashions.com/fashion/oembed"
  },
  {
    "s": [
      "//gyazo.com/*"
    ],
    "e": "//api.gyazo.com/api/oembed"
  },
  {
    "s": [
      "//core.hash.ai/@*"
    ],
    "e": "//api.hash.ai/oembed"
  },
  {
    "s": [
      "//hdr.show/view/*"
    ],
    "e": "//hdr.show/api/oembed"
  },
  {
    "s": [
      "//hearthis.at/*/*/",
      "//hearthis.at/*/set/*/"
    ],
    "e": "//hearthis.at/oembed/?format=json"
  },
  {
    "s": [
      "//heyzine.com/flip-book/*",
      "//*.hflip.co/*",
      "//*.aflip.in/*"
    ],
    "e": "//heyzine.com/api1/oembed"
  },
  {
    "s": [
      "//player.hihaho.com/*"
    ],
    "e": "//player.hihaho.com/services/oembed"
  },
  {
    "s": [
      "//*.hippovideo.io/*"
    ],
    "e": "//www.hippovideo.io/services/oembed"
  },
  {
    "s": [
      "//cdn.hivo.com.au/*",
      "//cdn.digital-assets.uq.edu.au/*",
      "//cdn.southerndesigngroup.com/*",
      "//freedom.hivocdn.com/*",
      "//cdn.cockburn.wa.gov.au/*",
      "//cdn.somnomed.com/*",
      "//cdn.snowtunnel.com/*",
      "//cdn.brenclosures.com.au/*"
    ],
    "e": "//app.hivo.com.au/api/drupal/oembed"
  },
  {
    "s": [
      "//homey.app/f/*",
      "//homey.app/*/flow/*"
    ],
    "e": "//homey.app/api/oembed/flow"
  },
  {
    "s": [
      "//huffduffer.com/*/*"
    ],
    "e": "//huffduffer.com/oembed"
  },
  {
    "s": [
      "//www.hulu.com/watch/*"
    ],
    "e": "//www.hulu.com/api/oembed.json"
  },
  {
    "s": [
      "//icosa.gallery/view/*"
    ],
    "e": "//api.icosa.gallery/v1/oembed"
  },
  {
    "s": [
      "//oembed.ideamapper.com/*"
    ],
    "e": "//oembed.ideamapper.com/oembed"
  },
  {
    "s": [
      "//*.idomoo.com/*"
    ],
    "e": "//oembed.idomoo.com/oembed"
  },
  {
    "s": [
      "//www.ifixit.com/Guide/View/*"
    ],
    "e": "//www.ifixit.com/Embed"
  },
  {
    "s": [
      "//ifttt.com/recipes/*"
    ],
    "e": "//www.ifttt.com/oembed/"
  },
  {
    "s": [
      "//*.videocdn.net/player/*",
      "//*.videocdn.net/watch/video/*",
      "//*.videocdn.net/watch/live/*",
      "//*.euvideocdn.com/player/*",
      "//*.euvideocdn.com/watch/video/*",
      "//*.euvideocdn.com/watch/live/*"
    ],
    "e": "//app.ignitevideo.cloud/api/oembed"
  },
  {
    "s": [
      "//www.iheart.com/podcast/*",
      "//www.iheart.com/live/*",
      "//www.iheart.com/artist/*",
      "//www.iheart.com/playlist/*",
      "//www.iheart.com/favorites/*"
    ],
    "e": "//www.iheart.com/oembed"
  },
  {
    "s": [
      "//qr.imenupro.com/*"
    ],
    "e": "//qr.imenupro.com/api/oembed"
  },
  {
    "s": [
      "//player.indacolive.com/player/jwp/clients/*"
    ],
    "e": "//player.indacolive.com/services/oembed"
  },
  {
    "s": [
      "//infogram.com/*"
    ],
    "e": "//infogram.com/oembed"
  },
  {
    "s": [
      "//*.infoveave.net/E/*",
      "//*.infoveave.net/P/*"
    ],
    "e": "//infoveave.net/services/oembed/"
  },
  {
    "s": [
      "//www.injurymap.com/exercises/*"
    ],
    "e": "//www.injurymap.com/services/oembed"
  },
  {
    "s": [
      "//www.inoreader.com/oembed/"
    ],
    "e": "//www.inoreader.com/oembed/api/"
  },
  {
    "s": [
      "//*.inphood.com/*"
    ],
    "e": "//api.inphood.com/oembed"
  },
  {
    "s": [
      "//insighttimer.com/*"
    ],
    "e": "//widgets.insighttimer.com/services/oembed"
  },
  {
    "s": [
      "//instagram.com/*/p/*",
      "//www.instagram.com/*/p/*",
      "//instagram.com/p/*",
      "//instagr.am/p/*",
      "//www.instagram.com/p/*",
      "//www.instagr.am/p/*",
      "//instagram.com/tv/*",
      "//instagr.am/tv/*",
      "//www.instagram.com/tv/*",
      "//www.instagr.am/tv/*",
      "//www.instagram.com/reel/*",
      "//instagram.com/reel/*",
      "//instagr.am/reel/*",
      "//www.instagram.com/*/reel/*",
      "//instagram.com/*/reel/*"
    ],
    "e": "//graph.facebook.com/v16.0/instagram_oembed"
  },
  {
    "s": [
      "//ppa.insticator.com/embed-unit/*"
    ],
    "e": "//www.insticator.com/oembed"
  },
  {
    "s": [
      "//issuu.com/*/docs/*"
    ],
    "e": "//issuu.com/oembed"
  },
  {
    "s": [
      "//samay.itabtechinfosys.com/*"
    ],
    "e": "//samay.itabtechinfosys.com/oembed/"
  },
  {
    "s": [
      "//jawafdehi.org/case/*"
    ],
    "e": "//api.jawafdehi.org/oembed/"
  },
  {
    "s": [
      "//jovian.ml/*",
      "//jovian.ml/viewer*",
      "//*.jovian.ml/*",
      "//jovian.ai/*",
      "//jovian.ai/viewer*",
      "//*.jovian.ai/*",
      "//jovian.com/*",
      "//jovian.com/viewer*",
      "//*.jovian.com/*"
    ],
    "e": "//api.jovian.com/oembed.json"
  },
  {
    "s": [
      "//play.juntos.live/solo/*",
      "//play.juntos.live/host/quiz/*"
    ],
    "e": "//play.juntos.live/api/oembed"
  },
  {
    "s": [
      "//www.justspin.cc/workouts/*"
    ],
    "e": "//www.justspin.cc/api/oembed"
  },
  {
    "s": [
      "//keystonepractice.co/tools/*",
      "//keystonepractice.co/embed/*"
    ],
    "e": "//keystonepractice.co/api/oembed"
  },
  {
    "s": [
      "//www.kickstarter.com/projects/*"
    ],
    "e": "//www.kickstarter.com/services/oembed"
  },
  {
    "s": [
      "//halaman.email/form/*",
      "//aplikasi.kirim.email/form/*"
    ],
    "e": "//halaman.email/service/oembed"
  },
  {
    "s": [
      "//www.kitchenbowl.com/recipe/*"
    ],
    "e": "//www.kitchenbowl.com/oembed"
  },
  {
    "s": [
      "//knowledgepad.co/#/knowledge/*"
    ],
    "e": "//api.spoonacular.com/knowledge/oembed"
  },
  {
    "s": [
      "//kommodo.ai/recordings/*",
      "//kommodo.ai/guides/*"
    ],
    "e": "//kommodo.ai/api/oembed"
  },
  {
    "s": [
      "//kubit.ai/*",
      "//*.kubit.ai/*"
    ],
    "e": "//kubit.ai/services/oembed"
  },
  {
    "s": [
      "//kurozora.app/episodes/*",
      "//kurozora.app/songs/*"
    ],
    "e": "//kurozora.app/oembed"
  },
  {
    "s": [
      "//landofassets.com/*",
      "//landofassets.com/*/assets",
      "//landofassets.com/*/assets/*",
      "//landofassets.com/*/assets/*/embed"
    ],
    "e": "//api.landofassets.com/oembed"
  },
  {
    "s": [
      "//www.laude.org/impact/*",
      "//laude.org/impact/*",
      "//www.laude.org/im/*",
      "//laude.org/im/*"
    ],
    "e": "//laude.org/api/oembed"
  },
  {
    "s": [
      "//leaguemakerapp.com/competitions/*",
      "//leaguemakerapp.com/*/competitions/*",
      "//leaguemakerapp.com/c/*",
      "//www.leaguemakerapp.com/competitions/*",
      "//www.leaguemakerapp.com/*/competitions/*",
      "//www.leaguemakerapp.com/c/*"
    ],
    "e": "//leaguemakerapp.com/oembed"
  },
  {
    "s": [
      "//learningapps.org/*"
    ],
    "e": "//learningapps.org/oembed.php"
  },
  {
    "s": [
      "//lepoly.com/*/assets/*",
      "//lepoly.com/s/*"
    ],
    "e": "//lepoly.com/oembed"
  },
  {
    "s": [
      "//pod.univ-lille.fr/video/*"
    ],
    "e": "//pod.univ-lille.fr/video/oembed"
  },
  {
    "s": [
      "//place.line.me/businesses/*"
    ],
    "e": "//place.line.me/oembed"
  },
  {
    "s": [
      "//linkstackz.com/irf/*",
      "//linkstackz.com/post/*"
    ],
    "e": "//api.linkstackz.com/oembed"
  },
  {
    "s": [
      "//livecodes.io/",
      "//livecodes.io/?*",
      "//*.livecodes.io/",
      "//*.livecodes.io/?*"
    ],
    "e": "//livecodes.io/oembed"
  },
  {
    "s": [
      "//livid.com/watch/*",
      "//livid.com/showcase/*"
    ],
    "e": "//livid.com/oembed"
  },
  {
    "s": [
      "//longplayplatform.com/browse/*",
      "//longplayplatform.com/embed/*",
      "//longplayplatform.com/u/*/c/*"
    ],
    "e": "//longplayplatform.com/oembed"
  },
  {
    "s": [
      "//loom.com/i/*",
      "//loom.com/share/*"
    ],
    "e": "//www.loom.com/v1/oembed"
  },
  {
    "s": [
      "//lottiefiles.com/*",
      "//*.lottiefiles.com/*",
      "//*.lottie.host/*",
      "//lottie.host/*"
    ],
    "e": "//embed.lottiefiles.com/oembed"
  },
  {
    "s": [
      "//app.ludus.one/*"
    ],
    "e": "//app.ludus.one/oembed"
  },
  {
    "s": [
      "//*.lumiere.is/v/*"
    ],
    "e": "//admin.lumiere.is/api/services/oembed"
  },
  {
    "s": [
      "//mado.show/d/*"
    ],
    "e": "//mado.show/api/oembed"
  },
  {
    "s": [
      "//marbellawire.com/*"
    ],
    "e": "//api.marbellawire.com/oembed"
  },
  {
    "s": [
      "//marimo.app/*"
    ],
    "e": "//marimo.app/oembed"
  },
  {
    "s": [
      "//mathembed.com/latex?inputText=*"
    ],
    "e": "//mathembed.com/oembed"
  },
  {
    "s": [],
    "e": "//my.matterport.com/api/v1/models/oembed/"
  },
  {
    "s": [
      "//me.me/i/*"
    ],
    "e": "//me.me/oembed"
  },
  {
    "s": [
      "//mdstrm.com/embed/*",
      "//mdstrm.com/live-stream/*",
      "//mdstrm.com/image/*"
    ],
    "e": "//mdstrm.com/oembed"
  },
  {
    "s": [
      "//medienarchiv.zhdk.ch/entries/*",
      "//zhdk.medienarchiv.ch/entries/*"
    ],
    "e": "//medienarchiv.zhdk.ch/oembed.json"
  },
  {
    "s": [
      "//memestack.ai/gallery/*"
    ],
    "e": "//api.memestack.ai/v1/oembed"
  },
  {
    "s": [
      "//mermaid.ink/img/*",
      "//mermaid.ink/svg/*"
    ],
    "e": "//mermaid.ink/services/oembed"
  },
  {
    "s": [
      "//*.microsoftstream.com/video/*",
      "//*.microsoftstream.com/channel/*"
    ],
    "e": "//web.microsoftstream.com/oembed"
  },
  {
    "s": [
      "//mirame360.com/embed/*",
      "//mirame360.com/embed/tour/*",
      "//mirame360.com/video/url/*",
      "//mirame360.com/tour/*",
      "//mirame360.com/user/*/media/*"
    ],
    "e": "//mirame360.com/api/oembed/"
  },
  {
    "s": [
      "//miro.com/app/board/*"
    ],
    "e": "//miro.com/api/v1/oembed"
  },
  {
    "s": [
      "//miro.com/video-player/*"
    ],
    "e": "//miro.com/video-player/oembed"
  },
  {
    "s": [
      "//www.mixcloud.com/*/*/"
    ],
    "e": "//www.mixcloud.com/oembed/"
  },
  {
    "s": [
      "//mixpanel.com/*",
      "//*.mixpanel.com/*"
    ],
    "e": "//mixpanel.com/api/app/embed/oembed/"
  },
  {
    "s": [
      "//www.mobypicture.com/user/*/view/*",
      "//moby.to/*"
    ],
    "e": "//api.mobypicture.com/oEmbed"
  },
  {
    "s": [
      "//moob.app/p/*"
    ],
    "e": "//moob.app/api/oembed"
  },
  {
    "s": [
      "//musicboxmaniacs.com/explore/melody/*"
    ],
    "e": "//musicboxmaniacs.com/embed/"
  },
  {
    "s": [
      "//mybeweeg.com/w/*"
    ],
    "e": "//mybeweeg.com/services/oembed"
  },
  {
    "s": [
      "//mysqlexplain.com/explain/*",
      "//embed.mysqlexplain.com/explain/*"
    ],
    "e": "//api.mysqlexplain.com/v2/oembed.json"
  },
  {
    "s": [
      "//*.nanoo.tv/link/*",
      "//nanoo.tv/link/*",
      "//*.nanoo.pro/link/*",
      "//nanoo.pro/link/*",
      "//media.zhdk.ch/signatur/*",
      "//new.media.zhdk.ch/signatur/*"
    ],
    "e": "//www.nanoo.tv/services/oembed"
  },
  {
    "s": [
      "//www.nb.no/items/*"
    ],
    "e": "//api.nb.no/catalog/v1/oembed"
  },
  {
    "s": [
      "//naturalatlas.com/*",
      "//naturalatlas.com/*/*",
      "//naturalatlas.com/*/*/*",
      "//naturalatlas.com/*/*/*/*"
    ],
    "e": "//naturalatlas.com/oembed.json"
  },
  {
    "s": [
      "//naver.me/*",
      "//m.naver.com/shorts/*"
    ],
    "e": "//m.naver.com/shorts/oEmbed"
  },
  {
    "s": [
      "//ndla.no/*",
      "//ndla.no/article/*",
      "//ndla.no/audio/*",
      "//ndla.no/concept/*",
      "//ndla.no/image/*",
      "//ndla.no/video/*"
    ],
    "e": "//ndla.no/oembed"
  },
  {
    "s": [
      "//nebula.tv/videos/*"
    ],
    "e": "//nebula.tv/api/oembed"
  },
  {
    "s": [
      "//beta.nebula.tv/videos/*"
    ],
    "e": "//beta.nebula.tv/api/oembed"
  },
  {
    "s": [
      "//cloud.needle.tools/-/assets/*/file",
      "//cloud.needle.tools/view?file=*",
      "//*.needle.run/*"
    ],
    "e": "//cloud.needle.tools/oembed"
  },
  {
    "s": [
      "//*.neetorecord.com/watch/*"
    ],
    "e": "//api.neetorecord.com/api/v1/oembed"
  },
  {
    "s": [
      "//netforge.ai/b/*",
      "//www.netforge.ai/b/*"
    ],
    "e": "//netforge.ai/oembed"
  },
  {
    "s": [
      "//*.nfb.ca/film/*"
    ],
    "e": "//www.nfb.ca/remote/services/oembed/"
  },
  {
    "s": [
      "//ninjascore.com/match/*",
      "//ninjascore.com/*/match/*",
      "//ninjascore.com/league/*",
      "//ninjascore.com/*/league/*",
      "//ninjascore.com/team/*",
      "//ninjascore.com/*/team/*",
      "//ninjascore.com/embed/*"
    ],
    "e": "//ninjascore.com/oembed"
  },
  {
    "s": [
      "//northlink.cc/t/*",
      "//northlink.cc/r/*",
      "//northlink.cc/@*"
    ],
    "e": "//northlink.cc/oembed"
  },
  {
    "s": [
      "//nouncify.com/i/*",
      "//nouncify.com/brand/*",
      "//nouncify.com/e/*",
      "//sandbox.nouncify.com/i/*",
      "//sandbox.nouncify.com/brand/*",
      "//sandbox.nouncify.com/e/*"
    ],
    "e": "//nouncify.com/api/oembed"
  },
  {
    "s": [
      "//observablehq.com/@*/*",
      "//observablehq.com/d/*",
      "//observablehq.com/embed/*"
    ],
    "e": "//api.observablehq.com/oembed"
  },
  {
    "s": [
      "//www.odds.com.au/*",
      "//odds.com.au/*"
    ],
    "e": "//www.odds.com.au/api/oembed/"
  },
  {
    "s": [
      "//song.link/*",
      "//album.link/*",
      "//artist.link/*",
      "//playlist.link/*",
      "//pods.link/*",
      "//mylink.page/*",
      "//odesli.co/*"
    ],
    "e": "//song.link/oembed"
  },
  {
    "s": [
      "//odysee.com/*/*",
      "//odysee.com/*"
    ],
    "e": "//odysee.com/$/oembed"
  },
  {
    "s": [
      "//official.fm/tracks/*",
      "//official.fm/playlists/*"
    ],
    "e": "//official.fm/services/oembed.json"
  },
  {
    "s": [
      "//offsetmap.com/embed/chart*",
      "//offsetmap.com/embed/map*"
    ],
    "e": "//offsetmap.com/oembed"
  },
  {
    "s": [
      "//omniscope.me/*"
    ],
    "e": "//omniscope.me/_global_/oembed/json"
  },
  {
    "s": [
      "//omny.fm/shows/*"
    ],
    "e": "//omny.fm/oembed"
  },
  {
    "s": [
      "//orbitvu.co/001/*/ov3601/view",
      "//orbitvu.co/001/*/ov3601/*/view",
      "//orbitvu.co/001/*/ov3602/*/view",
      "//orbitvu.co/001/*/2/orbittour/*/view",
      "//orbitvu.co/001/*/1/2/orbittour/*/view"
    ],
    "e": "//orbitvu.co/service/oembed"
  },
  {
    "s": [
      "//origits.com/v/*"
    ],
    "e": "//origits.net/oembed"
  },
  {
    "s": [
      "//origits.com/v/*"
    ],
    "e": "//origits.com/oembed"
  },
  {
    "s": [
      "//embed.orizn.app/frame/*",
      "//embed.orizn.app/widgets/*"
    ],
    "e": "//embed.orizn.app/api/oembed"
  },
  {
    "s": [
      "//outplayed.tv/media/*"
    ],
    "e": "//outplayed.tv/oembed"
  },
  {
    "s": [
      "//outset-vtt.gg/compendium/srd-5.2/*"
    ],
    "e": "//outset-vtt.gg/api/public/oembed"
  },
  {
    "s": [
      "//overflow.io/s/*",
      "//overflow.io/embed/*"
    ],
    "e": "//overflow.io/services/oembed"
  },
  {
    "s": [
      "//padlet.com/*"
    ],
    "e": "//padlet.com/oembed/"
  },
  {
    "s": [
      "//*.tv.pandavideo.com.br/embed/?v=*",
      "//*.tv.pandavideo.com.br/*/playlist.m3u8",
      "//dashboard.pandavideo.com.br/#/videos/*"
    ],
    "e": "//api-v2.pandavideo.com.br/oembed"
  },
  {
    "s": [
      "//app.parler.com/post/*",
      "//app.parler.com/b/*"
    ],
    "e": "//app.parler.com/oembed"
  },
  {
    "s": [
      "//app.parta.io/core/embed/*",
      "//*.parta.io/core/embed/*"
    ],
    "e": "//app.parta.io/core/oembed"
  },
  {
    "s": [
      "//pastery.net/*",
      "//www.pastery.net/*"
    ],
    "e": "//www.pastery.net/oembed"
  },
  {
    "s": [
      "//peertube.tv/w/*"
    ],
    "e": "//peertube.tv/services/oembed"
  },
  {
    "s": [
      "//picjury.app/p/*"
    ],
    "e": "//picjury.app/oembed"
  },
  {
    "s": [
      "//tools.pinpoll.com/embed/*"
    ],
    "e": "//tools.pinpoll.com/oembed"
  },
  {
    "s": [
      "//www.pinterest.com/*"
    ],
    "e": "//www.pinterest.com/oembed.json"
  },
  {
    "s": [
      "//player.pitchhub.com/en/public/player/*"
    ],
    "e": "//player.pitchhub.com/en/public/oembed"
  },
  {
    "s": [
      "//store.pixdor.com/place-marker-widget/*/show",
      "//store.pixdor.com/map/*/show"
    ],
    "e": "//store.pixdor.com/oembed"
  },
  {
    "s": [
      "//plinth.it/model-viewer/*/*"
    ],
    "e": "//plinth.it/model-viewer/oembed"
  },
  {
    "s": [
      "//app.plusdocs.com/*/snapshots/*",
      "//app.plusdocs.com/*/pages/edit/*",
      "//app.plusdocs.com/*/pages/share/*"
    ],
    "e": "//app.plusdocs.com/oembed"
  },
  {
    "s": [
      "//*.podbean.com/e/*"
    ],
    "e": "//api.podbean.com/v1/oembed"
  },
  {
    "s": [
      "//podcast.pizza/shows/*",
      "//www.podcast.pizza/shows/*"
    ],
    "e": "//podcast.pizza/oembed"
  },
  {
    "s": [
      "//*.polldaddy.com/s/*",
      "//*.polldaddy.com/poll/*",
      "//*.polldaddy.com/ratings/*"
    ],
    "e": "//polldaddy.com/oembed/"
  },
  {
    "s": [
      "//portfolium.com/entry/*"
    ],
    "e": "//api.portfolium.com/oembed"
  },
  {
    "s": [
      "//prezi.com/v/*",
      "//*.prezi.com/v/*"
    ],
    "e": "//prezi.com/v/oembed"
  },
  {
    "s": [
      "//puzzel.org/*/*/play?p=*",
      "//puzzel.org/*/*/embed?p=*"
    ],
    "e": "//puzzel.org/api/oembed"
  },
  {
    "s": [
      "//www.pyzia.app/dashboard?*",
      "//pyzia.app/dashboard?*",
      "//www.pyzia.app/embed/chart?*",
      "//pyzia.app/embed/chart?*"
    ],
    "e": "//www.pyzia.app/api/oembed"
  },
  {
    "s": [
      "//qtpi.gg/fashion/*"
    ],
    "e": "//qtpi.gg/fashion/oembed"
  },
  {
    "s": [
      "//quartr.com/*",
      "//web.quartr.com/*"
    ],
    "e": "//web.quartr.com/api/oembed"
  },
  {
    "s": [
      "//quellensuche.de/*"
    ],
    "e": "//quellensuche.de/api/oembed"
  },
  {
    "s": [
      "//www.quiz.biz/quizz-*.html"
    ],
    "e": "//www.quiz.biz/api/oembed"
  },
  {
    "s": [
      "//www.quizz.biz/quizz-*.html"
    ],
    "e": "//www.quizz.biz/api/oembed"
  },
  {
    "s": [
      "//www.rcvis.com/v/*",
      "//www.rcvis.com/visualize=*",
      "//www.rcvis.com/ve/*",
      "//www.rcvis.com/visualizeEmbedded=*"
    ],
    "e": "//animatron.com/oembed"
  },
  {
    "s": [
      "//record.so/r/*",
      "//record.so/embed/*",
      "//record.so/p/*"
    ],
    "e": "//api.record.so/oembed"
  },
  {
    "s": [
      "//reddit.com/r/*/comments/*/*",
      "//www.reddit.com/r/*/comments/*/*"
    ],
    "e": "//www.reddit.com/oembed"
  },
  {
    "s": [
      "//redlof-medien.de/*",
      "//www.redlof-medien.de/*"
    ],
    "e": "//redlof-medien.de/wp-json/oembed/1.0/embed"
  },
  {
    "s": [
      "//show.wexcreator.com/*",
      "//showroom.redlof-medien.de/*"
    ],
    "e": "//api.wexcreator.com/oembed/"
  },
  {
    "s": [
      "//rwire.com/*"
    ],
    "e": "//publisher.releasewire.com/oembed/"
  },
  {
    "s": [
      "//rendermate.com/link/*"
    ],
    "e": "//rendermate.com/oembed"
  },
  {
    "s": [
      "//repl.it/@*/*",
      "//replit.com/@*/*"
    ],
    "e": "//replit.com/data/oembed"
  },
  {
    "s": [
      "//www.reverbnation.com/*",
      "//www.reverbnation.com/*/songs/*"
    ],
    "e": "//www.reverbnation.com/oembed"
  },
  {
    "s": [
      "//risky.biz/*"
    ],
    "e": "//risky.biz/oembed"
  },
  {
    "s": [
      "//roomshare.jp/post/*",
      "//roomshare.jp/en/post/*"
    ],
    "e": "//roomshare.jp/en/oembed.json"
  },
  {
    "s": [
      "//roosterteeth.com/*"
    ],
    "e": "//roosterteeth.com/oembed"
  },
  {
    "s": [
      "//rumble.com/*",
      "//rumble.com/shorts/*"
    ],
    "e": "//rumble.com/api/Media/oembed.json"
  },
  {
    "s": [
      "//www.rushes.cc/video/*",
      "//www.rushes.cc/embed/*",
      "//rushes.cc/video/*",
      "//rushes.cc/embed/*"
    ],
    "e": "//api.rushes.cc/oembed"
  },
  {
    "s": [
      "//app2.sagenverse.com/embed/*"
    ],
    "e": "//app2.sagenverse.com/oembed"
  },
  {
    "s": [
      "//octopus.saooti.com/main/pub/podcast/*"
    ],
    "e": "//octopus.saooti.com/oembed"
  },
  {
    "s": [
      "//videos.sapo.pt/*"
    ],
    "e": "//videos.sapo.pt/oembed"
  },
  {
    "s": [
      "//www.satcat.com/sats/*"
    ],
    "e": "//www.satcat.com/api/sats/oembed"
  },
  {
    "s": [
      "//api.satoplayer.com/players/embed/*"
    ],
    "e": "//api.satoplayer.com/players/oembed"
  },
  {
    "s": [
      "//sbedit.net/*"
    ],
    "e": "//sbedit.net/oembed/"
  },
  {
    "s": [
      "//app.scibly.com/public/courses/*",
      "//app.scibly.com/embed/courses/*",
      "//app.scibly.com/en/public/courses/*",
      "//app.scibly.com/en/embed/courses/*",
      "//app.scibly.com/de/public/courses/*",
      "//app.scibly.com/de/embed/courses/*"
    ],
    "e": "//app.scibly.com/api/oembed"
  },
  {
    "s": [
      "//console.screen9.com/*",
      "//*.screen9.tv/*"
    ],
    "e": "//api.screen9.com/oembed"
  },
  {
    "s": [
      "//www.screencast.com/*"
    ],
    "e": "//api.screencast.com/external/oembed"
  },
  {
    "s": [
      "//www.screenr.com/*/"
    ],
    "e": "//www.screenr.com/api/oembed.json"
  },
  {
    "s": [
      "//www.scribblemaps.com/maps/view/*",
      "//scribblemaps.com/maps/view/*"
    ],
    "e": "//scribblemaps.com/api/services/oembed.json"
  },
  {
    "s": [
      "//www.scribd.com/doc/*"
    ],
    "e": "//www.scribd.com/services/oembed/"
  },
  {
    "s": [
      "//embed.sendtonews.com/oembed/*"
    ],
    "e": "//embed.sendtonews.com/services/oembed"
  },
  {
    "s": [
      "//shared-file-kappa.vercel.app/file/*"
    ],
    "e": "//shared-file-kappa.vercel.app/file/api/oembed"
  },
  {
    "s": [
      "//shoudio.com/*",
      "//shoud.io/*"
    ],
    "e": "//shoudio.com/api/oembed"
  },
  {
    "s": [
      "//app.getshow.io/iframe/*",
      "//*.getshow.io/share/*"
    ],
    "e": "//api.getshow.io/oembed.json"
  },
  {
    "s": [
      "//showtheway.io/to/*"
    ],
    "e": "//showtheway.io/oembed"
  },
  {
    "s": [
      "//simplecast.com/s/*"
    ],
    "e": "//simplecast.com/oembed"
  },
  {
    "s": [
      "//onsizzle.com/i/*"
    ],
    "e": "//onsizzle.com/oembed"
  },
  {
    "s": [
      "//www.sketch.com/s/*",
      "//www.sketch.com/preview/*"
    ],
    "e": "//graphql.sketch.cloud/embed/oembed"
  },
  {
    "s": [
      "//sketchfab.com/*models/*",
      "//sketchfab.com/*/folders/*"
    ],
    "e": "//sketchfab.com/oembed"
  },
  {
    "s": [
      "//skhema.com/embed/e/*",
      "//skhema.com/embed/c/*"
    ],
    "e": "//skhema.com/api/oembed"
  },
  {
    "s": [
      "//www.skoletube.dk/media/*",
      "//www.skoletube.dk/video/*",
      "//www.studietube.dk/media/*",
      "//www.studietube.dk/video/*"
    ],
    "e": "//www.skoletube.dk/media/lasync/oembed/"
  },
  {
    "s": [
      "//slidesfly.xyz/d/*"
    ],
    "e": "//slidesfly.com/api/oembed"
  },
  {
    "s": [
      "//www.slideshare.net/*/*",
      "//fr.slideshare.net/*/*",
      "//de.slideshare.net/*/*",
      "//es.slideshare.net/*/*",
      "//pt.slideshare.net/*/*"
    ],
    "e": "//www.slideshare.net/api/oembed/2"
  },
  {
    "s": [
      "//smashnotes.com/p/*",
      "//smashnotes.com/p/*/e/* - https://smashnotes.com/p/*/e/*/s/*"
    ],
    "e": "//smashnotes.com/services/oembed"
  },
  {
    "s": [
      "//smol.xyz/*"
    ],
    "e": "//smol.xyz/oembed"
  },
  {
    "s": [
      "//www.smrthi.com/book/*"
    ],
    "e": "//www.smrthi.com/api/oembed"
  },
  {
    "s": [
      "//*.smugmug.com/*"
    ],
    "e": "//api.smugmug.com/services/oembed/"
  },
  {
    "s": [
      "//*.socialcast.se/b/*",
      "//*.socialcast.se/embed/*"
    ],
    "e": "//api.socialcast.se/v2/public/oembed"
  },
  {
    "s": [
      "//www.socialexplorer.com/*/explore",
      "//www.socialexplorer.com/*/view",
      "//www.socialexplorer.com/*/edit",
      "//www.socialexplorer.com/*/embed"
    ],
    "e": "//www.socialexplorer.com/services/oembed/"
  },
  {
    "s": [
      "//vod.sooplive.com/player/",
      "//v.afree.ca/ST/",
      "//vod.sooplive.com/ST/",
      "//vod.sooplive.com/PLAYER/STATION/",
      "//play.sooplive.com/"
    ],
    "e": "//openapi.sooplive.com/oembed/embedinfo"
  },
  {
    "s": [
      "//soundcloud.com/*",
      "//on.soundcloud.com/*",
      "//soundcloud.app.goog.gl/*"
    ],
    "e": "//soundcloud.com/oembed"
  },
  {
    "s": [
      "//speakerdeck.com/*/*"
    ],
    "e": "//speakerdeck.com/oembed.json"
  },
  {
    "s": [
      "//open.spotify.com/*",
      "spotify:*",
      "//spotify.link/*"
    ],
    "e": "//open.spotify.com/oembed"
  },
  {
    "s": [
      "//*.spotlightr.com/watch/*",
      "//*.spotlightr.com/publish/*",
      "//*.cdn.spotlightr.com/watch/*",
      "//*.cdn.spotlightr.com/publish/*"
    ],
    "e": "//api.spotlightr.com/getOEmbed"
  },
  {
    "s": [
      "//*.spreaker.com/*"
    ],
    "e": "//api.spreaker.com/oembed"
  },
  {
    "s": [
      "//sproutvideo.com/videos/*",
      "//*.vids.io/videos/*"
    ],
    "e": "//sproutvideo.com/oembed.json"
  },
  {
    "s": [
      "//spyke.social/p/*",
      "//spyke.social/u/*",
      "//spyke.social/g/*",
      "//spyke.social/c/*",
      "//www.spyke.social/p/*",
      "//www.spyke.social/u/*",
      "//www.spyke.social/g/*",
      "//www.spyke.social/c/*"
    ],
    "e": "//api.spyke.social/embed/oembed"
  },
  {
    "s": [
      "//purl.stanford.edu/*"
    ],
    "e": "//purl.stanford.edu/embed.json"
  },
  {
    "s": [
      "//stem.fm/session/*",
      "//www.stem.fm/session/*",
      "//stem.fm/s/*",
      "//www.stem.fm/s/*"
    ],
    "e": "//www.stem.fm/oembed"
  },
  {
    "s": [
      "//strawpoll.com/*"
    ],
    "e": "//strawpoll.com/api/oembed"
  },
  {
    "s": [
      "//streamable.com/*"
    ],
    "e": "//api.streamable.com/oembed.json"
  },
  {
    "s": [
      "//s3m.io/*",
      "//23m.io/*"
    ],
    "e": "//streamio.com/api/v1/oembed"
  },
  {
    "s": [
      "//streetartcities.com/markers/*"
    ],
    "e": "//streetartcities.com/oembed"
  },
  {
    "s": [
      "//www.sudomemo.net/watch/*",
      "//archive.sudomemo.net/watch/*",
      "//flipnot.es/*"
    ],
    "e": "//www.sudomemo.net/oembed"
  },
  {
    "s": [
      "//supercut.ai/share/*"
    ],
    "e": "//supercut.ai/oembed"
  },
  {
    "s": [
      "//www.sutori.com/story/*"
    ],
    "e": "//www.sutori.com/api/oembed"
  },
  {
    "s": [
      "//sway.com/*",
      "//www.sway.com/*"
    ],
    "e": "//sway.com/api/v1.0/oembed"
  },
  {
    "s": [
      "//sway.office.com/*"
    ],
    "e": "//sway.office.com/api/v1.0/oembed"
  },
  {
    "s": [
      "//synthcamp.net/r/*"
    ],
    "e": "//synthcamp.net/api/oembed"
  },
  {
    "s": [
      "//share.synthesia.io/*"
    ],
    "e": "//69jr5v75rc.execute-api.eu-west-1.amazonaws.com/prod/v2/oembed"
  },
  {
    "s": [
      "//techpostcast.com/headline-topic-programs/*"
    ],
    "e": "//techpostcast.com/oembed/"
  },
  {
    "s": [
      "//ted.com/talks/*",
      "//www.ted.com/talks/*",
      "//embed.ted.com/talks/*"
    ],
    "e": "//www.ted.com/services/v1/oembed.json"
  },
  {
    "s": [
      "//tegula.io/m/*",
      "//www.tegula.io/m/*",
      "//tegula.io/c/*",
      "//www.tegula.io/c/*",
      "//tegula.io/cat.html?model=*",
      "//www.tegula.io/cat.html?model=*"
    ],
    "e": "//tegula.io/api/oembed/"
  },
  {
    "s": [
      "//www.tella.com/video/*",
      "//tella.com/video/*",
      "//www.tella.tv/video/*",
      "//tella.video/*"
    ],
    "e": "//www.tella.tv/api/oembed"
  },
  {
    "s": [
      "//rest-prod.tenet.textexpander.com/share/*"
    ],
    "e": "//rest-prod.tenet.textexpander.com/oembed"
  },
  {
    "s": [
      "//hubspot-media-bridge.thedamconsultants.com/*"
    ],
    "e": "//hubspot-media-bridge.thedamconsultants.com/oembed/"
  },
  {
    "s": [
      "//www.nytimes.com/svc/oembed",
      "//nytimes.com/*",
      "//*.nytimes.com/*"
    ],
    "e": "//www.nytimes.com/svc/oembed/json/"
  },
  {
    "s": [
      "//theprototype.app/s/*",
      "//theprototype.app/e/*",
      "//theprototype.app/p/*"
    ],
    "e": "//theprototype.app/oembed"
  },
  {
    "s": [
      "//theysaidso.com/image/*"
    ],
    "e": "//theysaidso.com/extensions/oembed/"
  },
  {
    "s": [
      "//www.threads.com/*/post/*",
      "//threads.com/*/post/*",
      "//www.threads.com/t/*",
      "//threads.com/t/*",
      "//www.threads.net/*/post/*",
      "//threads.net/*/post/*",
      "//www.threads.net/t/*",
      "//threads.net/t/*"
    ],
    "e": "//graph.threads.com/v1.0/oembed"
  },
  {
    "s": [
      "//www.tickcounter.com/widget/*",
      "//www.tickcounter.com/countdown/*",
      "//www.tickcounter.com/countup/*",
      "//www.tickcounter.com/ticker/*",
      "//www.tickcounter.com/clock/*",
      "//www.tickcounter.com/worldclock/*",
      "//www.tickcounter.com/embed/*",
      "//www.tickcounter.com/full/*"
    ],
    "e": "//www.tickcounter.com/oembed"
  },
  {
    "s": [
      "//www.tiktok.com/*",
      "//www.tiktok.com/*/video/*"
    ],
    "e": "//www.tiktok.com/oembed"
  },
  {
    "s": [
      "//tixfox.co/e/*",
      "//tixfox.co/o/*"
    ],
    "e": "//tixfox.co/api/oembed"
  },
  {
    "s": [
      "//tksn.me/*",
      "//*.tksn.me/*"
    ],
    "e": "//tksn.me/api/oembed/"
  },
  {
    "s": [
      "//tlexdr.com/episode/*"
    ],
    "e": "//tlexdr.com/oembed"
  },
  {
    "s": [
      "//tonicaudio.com/take/*",
      "//tonicaudio.com/song/*",
      "//tnic.io/song/*",
      "//tnic.io/take/*"
    ],
    "e": "//tonicaudio.com/oembed"
  },
  {
    "s": [
      "//www.toornament.com/tournaments/*/information",
      "//www.toornament.com/tournaments/*/registration/",
      "//www.toornament.com/tournaments/*/matches/schedule",
      "//www.toornament.com/tournaments/*/stages/*/"
    ],
    "e": "//widget.toornament.com/oembed"
  },
  {
    "s": [
      "//www.topy.se/image/*"
    ],
    "e": "//www.topy.se/oembed/"
  },
  {
    "s": [
      "//app-test.totango.com/*"
    ],
    "e": "//app-test.totango.com/oembed"
  },
  {
    "s": [
      "//trackspace.upitup.com/*"
    ],
    "e": "//trackspace.upitup.com/oembed"
  },
  {
    "s": [
      "//trinitymedia.ai/player/*",
      "//trinitymedia.ai/player/*/*",
      "//trinitymedia.ai/player/*/*/*"
    ],
    "e": "//trinitymedia.ai/services/oembed"
  },
  {
    "s": [
      "//trycli.com/e/*",
      "//trycli.com/*/*"
    ],
    "e": "//trycli.com/api/oembed"
  },
  {
    "s": [
      "//*.tumblr.com/post/*",
      "//www.tumblr.com/*"
    ],
    "e": "//www.tumblr.com/oembed/1.0"
  },
  {
    "s": [
      "//tuvelia.com/embed/*",
      "//www.tuvelia.com/embed/*"
    ],
    "e": "//tuvelia.com/oembed"
  },
  {
    "s": [
      "//www.tuxx.be/*"
    ],
    "e": "//www.tuxx.be/services/oembed"
  },
  {
    "s": [
      "//play.tvcf.co.kr/*",
      "//*.tvcf.co.kr/*"
    ],
    "e": "//play.tvcf.co.kr/rest/oembed"
  },
  {
    "s": [
      "//twinmotion.unrealengine.com/presentation/*",
      "//twinmotion.unrealengine.com/panorama/*"
    ],
    "e": "//twinmotion.unrealengine.com/oembed"
  },
  {
    "s": [
      "//twitter.com/*",
      "//twitter.com/*/status/*",
      "//*.twitter.com/*/status/*"
    ],
    "e": "//publish.twitter.com/oembed"
  },
  {
    "s": [
      "//app.typecel.io/*/*",
      "//app.typecel.io/embed/*/*"
    ],
    "e": "//app.typecel.io/api/oembed"
  },
  {
    "s": [],
    "e": "//typlog.com/oembed"
  },
  {
    "s": [
      "//u-poll.com/p/*"
    ],
    "e": "//u-poll.com/oembed"
  },
  {
    "s": [
      "//uapod.univ-antilles.fr/video/*"
    ],
    "e": "//uapod.univ-antilles.fr/oembed"
  },
  {
    "s": [
      "//map.cam.ac.uk/*"
    ],
    "e": "//map.cam.ac.uk/oembed/"
  },
  {
    "s": [
      "//mediatheque.univ-paris1.fr/video/*"
    ],
    "e": "//mediatheque.univ-paris1.fr/oembed"
  },
  {
    "s": [
      "//pod.u-pec.fr/video/*"
    ],
    "e": "//pod.u-pec.fr/oembed"
  },
  {
    "s": [
      "//*.ustream.tv/*",
      "//*.ustream.com/*"
    ],
    "e": "//www.ustream.tv/oembed"
  },
  {
    "s": [
      "//*.ustudio.com/embed/*",
      "//*.ustudio.com/embed/*/*"
    ],
    "e": "//app.ustudio.com/api/v2/oembed"
  },
  {
    "s": [
      "//vectree.io/c/*"
    ],
    "e": "//vectree.io/api/oembed"
  },
  {
    "s": [
      "//versedb.com/title/*",
      "//versedb.com/series/*",
      "//versedb.com/issue/*",
      "//versedb.com/event/*",
      "//versedb.com/creator/*"
    ],
    "e": "//versedb.com/oembed"
  },
  {
    "s": [
      "//www.vevo.com/*"
    ],
    "e": "//www.vevo.com/oembed"
  },
  {
    "s": [
      "//videfit.com/videos/*"
    ],
    "e": "//videfit.com/oembed"
  },
  {
    "s": [
      "//videobot.com/embed/*"
    ],
    "e": "//videobot.com/embed/oembed"
  },
  {
    "s": [
      "//vidlink.it/videos/*",
      "//www.vidlink.it/videos/*"
    ],
    "e": "//www.vidlink.it/api/oembed"
  },
  {
    "s": [
      "//vidmount.com/*"
    ],
    "e": "//vidmount.com/oembed"
  },
  {
    "s": [
      "//*.vidyard.com/*",
      "//*.hubs.vidyard.com/*"
    ],
    "e": "//api.vidyard.com/dashboard/v1.1/oembed"
  },
  {
    "s": [
      "//vimeo.com/*",
      "//vimeo.com/album/*/video/*",
      "//vimeo.com/channels/*/*",
      "//vimeo.com/groups/*/videos/*",
      "//vimeo.com/ondemand/*/*",
      "//player.vimeo.com/video/*",
      "//vimeo.com/event/*/*"
    ],
    "e": "//vimeo.com/api/oembed.json"
  },
  {
    "s": [
      "//share.viostream.com/*"
    ],
    "e": "//play.viostream.com/oembed"
  },
  {
    "s": [
      "//www.viously.com/*/*"
    ],
    "e": "//www.viously.com/oembed"
  },
  {
    "s": [
      "//vizdom.dev/link/*"
    ],
    "e": "//vizdom.dev/api/v1/oembed"
  },
  {
    "s": [
      "//vizzlo.com/d/*",
      "//vizzlo.com/share/*",
      "//vizzlo.com/embed/*"
    ],
    "e": "//vizzlo.com/oembed"
  },
  {
    "s": [
      "//eu.vizzlo.com/d/*",
      "//eu.vizzlo.com/share/*",
      "//eu.vizzlo.com/embed/*"
    ],
    "e": "//eu.vizzlo.com/oembed"
  },
  {
    "s": [
      "//vlipsy.com/*"
    ],
    "e": "//vlipsy.com/oembed"
  },
  {
    "s": [
      "//www.vlive.tv/video/*"
    ],
    "e": "//www.vlive.tv/oembed"
  },
  {
    "s": [
      "//*.vouchfor.com/*"
    ],
    "e": "//embed.vouchfor.com/v1/oembed"
  },
  {
    "s": [
      "//article.voxsnap.com/*/*"
    ],
    "e": "//data.voxsnap.com/oembed"
  },
  {
    "s": [
      "//watchpeoplefight.com/watch/*"
    ],
    "e": "//watchpeoplefight.com/api/oembed"
  },
  {
    "s": [
      "//watch.wave.video/*",
      "//embed.wave.video/*"
    ],
    "e": "//embed.wave.video/oembed"
  },
  {
    "s": [
      "//www.web3isgoinggreat.com/?id=*",
      "//www.web3isgoinggreat.com/single/*",
      "//www.web3isgoinggreat.com/embed/*"
    ],
    "e": "//www.web3isgoinggreat.com/api/oembed"
  },
  {
    "s": [
      "//play.wecandeo.com/video/v/*"
    ],
    "e": "//play.wecandeo.com/oembed/"
  },
  {
    "s": [
      "//www.wewtalk.com/voice/*",
      "//wewtalk.com/voice/*"
    ],
    "e": "//www.wewtalk.com/api/oembed"
  },
  {
    "s": [
      "//whimsical.com/*",
      "//whimsical.com/*/*"
    ],
    "e": "//whimsical.com/api/oembed"
  },
  {
    "s": [
      "//whyp.it/tracks/*",
      "//whyp.it/collections/*",
      "//www.whyp.it/tracks/*",
      "//www.whyp.it/collections/*"
    ],
    "e": "//api.whyp.it/api/oembed"
  },
  {
    "s": [
      "//www.wikitolica.com/*/*/"
    ],
    "e": "//www.wikitolica.com/oembed"
  },
  {
    "s": [
      "//wimsta.com/*-calculator/",
      "//wimsta.com/*-formula/",
      "//wimsta.com/220-minus-age/",
      "//wimsta.com/max-heart-rate-women/",
      "//wimsta.com/embed/*/"
    ],
    "e": "//wimsta.com/oembed"
  },
  {
    "s": [
      "//fast.wistia.com/embed/iframe/*",
      "//fast.wistia.com/embed/playlists/*",
      "//*.wistia.com/medias/*",
      "//*.wistia.com/s/*"
    ],
    "e": "//fast.wistia.com/oembed.json"
  },
  {
    "s": [
      "//*.wizer.me/learn/*",
      "//*.wizer.me/preview/*"
    ],
    "e": "//app.wizer.me/api/oembed.json"
  },
  {
    "s": [
      "//wokwi.com/share/*"
    ],
    "e": "//wokwi.com/api/oembed"
  },
  {
    "s": [
      "//*.wolframcloud.com/*"
    ],
    "e": "//www.wolframcloud.com/oembed"
  },
  {
    "s": [
      "//wordpress.com/*",
      "//*.wordpress.com/*",
      "//*.*.wordpress.com/*",
      "//wp.me/*"
    ],
    "e": "//public-api.wordpress.com/oembed/"
  },
  {
    "s": [
      "//worldeventtrading.com/predictions/*",
      "//www.worldeventtrading.com/predictions/*"
    ],
    "e": "//www.worldeventtrading.com/api/oembed"
  },
  {
    "s": [
      "//wppaste.com/p/*"
    ],
    "e": "//wppaste.com/api/oembed"
  },
  {
    "s": [
      "//x.com/*",
      "//x.com/*/status/*",
      "//*.x.com/*/status/*"
    ],
    "e": "//publish.x.com/oembed"
  },
  {
    "s": [
      "//youpick.best/ranking/*"
    ],
    "e": "//youpick.best/api/oembed"
  },
  {
    "s": [
      "//*.youtube.com/watch*",
      "//*.youtube.com/v/*",
      "//youtu.be/*",
      "//*.youtube.com/playlist?list=*",
      "//youtube.com/playlist?list=*",
      "//*.youtube.com/shorts*",
      "//youtube.com/shorts*",
      "//*.youtube.com/embed/*",
      "//*.youtube.com/live*",
      "//youtube.com/live*"
    ],
    "e": "//www.youtube.com/oembed"
  },
  {
    "s": [
      "//www.yumpu.com/*/document/view/*/*"
    ],
    "e": "//www.yumpu.com/services/oembed"
  },
  {
    "s": [
      "//app.zeplin.io/project/*/screen/*",
      "//app.zeplin.io/project/*/screen/*/version/*",
      "//app.zeplin.io/project/*/styleguide/components?coid=*",
      "//app.zeplin.io/styleguide/*/components?coid=*"
    ],
    "e": "//app.zeplin.io/embed"
  },
  {
    "s": [
      "//app.zingsoft.com/embed/*",
      "//app.zingsoft.com/view/*"
    ],
    "e": "//app.zingsoft.com/oembed"
  },
  {
    "s": [
      "//*.znipe.tv/*"
    ],
    "e": "//api.znipe.tv/v3/oembed/"
  },
  {
    "s": [
      "//srv2.zoomable.ca/viewer.php*"
    ],
    "e": "//srv2.zoomable.ca/oembed"
  }
]
