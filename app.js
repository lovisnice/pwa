if ('serviceWorker' in navigator)
{
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(regstration => {
                console.log('Service Worker on', regstration)
                
            })
            .catch(error => {console.log('SW REG error',error)})
    });
}