self.addEventListener('push',e=>e.waitUntil((async()=>{
 const data=e.data.json(),call=data.kind==='call'
 const windows=await clients.matchAll({type:'window',includeUncontrolled:true})
 if(data.kind==='update')return self.registration.showNotification('YaroChat · '+data.version,{body:'अपडेट उपलब्ध है · Open to update',tag:'release',icon:'./yarochat-192.png'});
 if(windows.some(c=>c.url.startsWith(self.registration.scope)&&c.visibilityState==='visible'))return
 const when=new Date(data.at).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
 await self.registration.showNotification('YaroChat',{body:(call?'कॉल आ रही है':data.kind==='group'?'नया ग्रुप संदेश':'नया संदेश')+' · '+when,icon:'./yarochat-192.png',timestamp:data.at,...(call?{tag:'ring236',requireInteraction:true,vibrate:[600,250,600,250,600]}:{})})
})()))
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  const scope=self.registration.scope
  const pages=await clients.matchAll({type:'window',includeUncontrolled:true})
  const matches=pages.filter(c=>c.url.startsWith(scope))
  const page=matches.find(c=>c.id===event.notification.data?.clientId)||matches[0]
  if(page){await page.focus();if(event.notification.data?.restore)page.postMessage({restore:true});return}
  return clients.openWindow(scope)
 })())
})
