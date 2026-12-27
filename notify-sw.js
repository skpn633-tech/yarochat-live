self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  const scope=self.registration.scope
  const pages=await clients.matchAll({type:'window',includeUncontrolled:true})
  const page=pages.find(c=>c.url.startsWith(scope))
  if(page)return page.focus()
  return clients.openWindow(scope)
 })())
})
