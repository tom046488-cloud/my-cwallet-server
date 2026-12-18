require('https').get('https://ipify.org', r => {
  r.on('data', d => console.log('MY_EXACT_IP:', d.toString()));
});
setInterval(() => {}, 10000);

