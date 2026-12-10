// Sert les données de langue depuis un fichier texte base64 (format servi par l'hébergeur), puis charge le worker Tesseract.
(function(){
  const realFetch = self.fetch.bind(self);
  self.fetch = async function(url, opts){
    if (String(url).endsWith('eng.traineddata.gz')) {
      const r = await realFetch(new URL('eng-traineddata-b64.txt', self.location.href).href);
      if (!r.ok) return r;
      const bin = atob((await r.text()).trim());
      const u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return new Response(u, { status: 200 });
    }
    return realFetch(url, opts);
  };
  importScripts(new URL('worker.min.js', self.location.href).href);
})();
