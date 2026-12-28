if(location.origin==='https://orjuwanalmotarafi.com' &&
  ['/', '/portfolio', '/portfolio/'].includes(location.pathname) &&
  !location.search && !location.hash && !navigator.globalPrivacyControl &&
  navigator.doNotTrack!=='1' && window.top===window.self && !document.querySelector('script[data-cf-beacon]')){
  const tag=document.createElement('script')
  tag.src='https://static.cloudflareinsights.com/beacon.min.js'
  tag.async=true
  tag.referrerPolicy='no-referrer'
  tag.dataset.cfBeacon=JSON.stringify({token:'cb9b1b51ce854e9abed40815ebe5ef4a'})
  document.head.append(tag)
 }