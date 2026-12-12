(function loadPublishedReview(){
  const nav=document.querySelector('.reader-nav'),bar=document.querySelector('.progress');
  function scroll(){nav.classList.toggle('solid',scrollY>24);bar.style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}
  addEventListener('scroll',scroll,{passive:true});scroll();
  const images=Array.from(document.querySelectorAll('img[data-source]'));
  async function loadNext(){
    while(images.length){
      const img=images.shift();
      await new Promise(resolve=>{img.onload=img.onerror=resolve;if(img.dataset.sources){img.srcset=img.dataset.sources;img.removeAttribute('data-sources')}img.src=img.dataset.source;img.removeAttribute('data-source')});
    }
  }
  for(let n=0;n<3;n++)loadNext();
})();