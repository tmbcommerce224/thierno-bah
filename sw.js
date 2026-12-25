self.addEventListener('fetch',e=>{let u=e.request.url;if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||u.includes('/firebasejs/')))return;
e.respondWith(fetch(e.request).then(r=>{let c=r.clone();caches.open('tmb').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
