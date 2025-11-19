self.addEventListener('install', (e)=>{
  console.log('sw install')
  self.skipWaiting()
})
self.addEventListener('activate', (e)=>{
  self.clients.claim()
})

self.addEventListener('push', function(event) {
  let data = {title: '이벤트 알림', body: '푸시 메시지 도착'}
  try { data = event.data.json() } catch(e){}
  const options = { body: data.body }
  event.waitUntil(self.registration.showNotification(data.title, options))
})

self.addEventListener('notificationclick', function(event) {
  event.notification.close()
  event.waitUntil(clients.openWindow('/'))
})
