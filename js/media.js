/* ============================================================
   Subodh Kumar — Real media manifest (auto-built from /work)
   Categories: video · saas · motion · social · carousel · fashion
   ============================================================ */
window.MEDIA = (function () {
  var P = 'assets/posters/';

  /* ---- Videos (poster + source). 9:16 unless ratio set ---- */
  var videos = [
    { src: 'work/sample 1.mp4',                          poster: P + 'sample1.jpg',        cat: 'video',  title: 'Short-Form Edit' },
    { src: 'work/draft 2.mp4',                           poster: P + 'draft2.jpg',         cat: 'video',  title: 'Promo Edit' },
    { src: 'work/gym 3rd draft.mp4',                     poster: P + 'gym.jpg',            cat: 'video',  title: 'Gym Brand Promo' },
    { src: 'work/starbucks.mp4',                         poster: P + 'starbucks.jpg',      cat: 'video',  title: 'Starbucks Spot' },
    { src: 'work/sample 2.mp4',                          poster: P + 'sample2.jpg',        cat: 'video',  title: 'Reel Edit' },
    { src: 'work/Portfolio saas video.mp4',             poster: P + 'portfolio-saas.jpg', cat: 'saas',   title: 'SaaS Walkthrough' },
    { src: 'work/Saas video.mp4',                        poster: P + 'saas.jpg',           cat: 'saas',   title: 'SaaS Product Demo', ratio: '16x9' },
    { src: 'work/Brand intro.mp4',                       poster: P + 'brand-intro.jpg',    cat: 'motion', title: 'Brand Intro' },
    { src: 'work/fashion brand project/launching.mp4',  poster: P + 'launching.jpg',      cat: 'motion', title: 'Launch Teaser' },
    { src: 'work/fashion brand project/fashion brand reels.mp4', poster: P + 'fashion-reels.jpg', cat: 'fashion', title: 'Fashion Reel' },
    { src: 'work/fashion brand project/jack reel 1.mp4', poster: P + 'jack-reel.jpg',      cat: 'fashion', title: 'Lookbook Reel' },
    { src: 'work/fashion brand project/ribbion reel.mp4',poster: P + 'ribbion.jpg',        cat: 'fashion', title: 'Ribbon Reel' }
  ];

  /* ---- Image galleries (swipeable in lightbox) ---- */
  function gal(title, cat, imgs) {
    return { type: 'gallery', title: title, cat: cat, cover: imgs[0], images: imgs, count: imgs.length };
  }
  var galleries = [
    gal('Carousel Design 01', 'carousel', [
      'work/carousel/1/1.jpg','work/carousel/1/2.jpg','work/carousel/1/3.jpg','work/carousel/1/4.jpg','work/carousel/1/5.jpg','work/carousel/1/6.jpg','work/carousel/1/7.jpg']),
    gal('Carousel Design 02', 'carousel', [
      'work/carousel/2/1.jpg','work/carousel/2/2.jpg','work/carousel/2/3.jpg','work/carousel/2/4.jpg','work/carousel/2/5.jpg','work/carousel/2/6.jpg','work/carousel/2/7.jpg']),
    gal('Carousel Design 03', 'carousel', [
      'work/carousel/3/Artboard 1.jpg','work/carousel/3/2.jpg','work/carousel/3/3.jpg','work/carousel/3/4.jpg','work/carousel/3/5.jpg','work/carousel/3/6.jpg','work/carousel/3/Artboard 1-1.jpg']),
    gal('Carousel Design 04', 'carousel', [
      'work/carousel/4/1.jpg','work/carousel/4/2.jpg','work/carousel/4/3.jpg','work/carousel/4/4.jpg','work/carousel/4/5C.jpg','work/carousel/4/6.jpg','work/carousel/4/7.jpg']),
    gal('Lookbook 01', 'fashion', ['work/fashion brand project/outfit 2/1.jpg','work/fashion brand project/outfit 2/2.jpg','work/fashion brand project/outfit 2/3.jpg','work/fashion brand project/outfit 2/4.jpg','work/fashion brand project/outfit 2/5.jpg']),
    gal('Lookbook 02', 'fashion', ['work/fashion brand project/outfit 3/1.jpg','work/fashion brand project/outfit 3/2.jpg','work/fashion brand project/outfit 3/3.jpg','work/fashion brand project/outfit 3/4.jpg','work/fashion brand project/outfit 3/5.jpg']),
    gal('Lookbook 03', 'fashion', ['work/fashion brand project/outfit 12/1.jpg','work/fashion brand project/outfit 12/2.jpg','work/fashion brand project/outfit 12/3.jpg','work/fashion brand project/outfit 12/4.jpg','work/fashion brand project/outfit 12/5.jpg']),
    gal('Lookbook 04', 'fashion', ['work/fashion brand project/outfit 13/1.jpg','work/fashion brand project/outfit 13/2.jpg','work/fashion brand project/outfit 13/3.jpg','work/fashion brand project/outfit 13/4.jpg','work/fashion brand project/outfit 13/5.jpg']),
    gal('Lookbook 05', 'fashion', ['work/fashion brand project/outfit 15/1.jpg','work/fashion brand project/outfit 15/2.jpg','work/fashion brand project/outfit 15/3.jpg','work/fashion brand project/outfit 15/4.jpg','work/fashion brand project/outfit 15/5.jpg']),
    gal('Lookbook 06', 'fashion', ['work/fashion brand project/outfit 17/1.jpg','work/fashion brand project/outfit 17/2.jpg','work/fashion brand project/outfit 17/3.jpg','work/fashion brand project/outfit 17/4.jpg','work/fashion brand project/outfit 17/5.jpg']),
    gal('Lookbook 07', 'fashion', ['work/fashion brand project/outfit 18/1.jpg','work/fashion brand project/outfit 18/2.jpg','work/fashion brand project/outfit 18/3.jpg','work/fashion brand project/outfit 18/4.jpg','work/fashion brand project/outfit 18/5.jpg'])
  ];

  /* ---- Social media designs (single image) ---- */
  var socialFiles = [
    'work/social media design/1st creative post.jpg',
    'work/social media design/reeti re 2.jpg',
    'work/social media design/opal.jpg',
    'work/social media design/coffee second draft.jpg',
    'work/social media design/novelty model shoot cr 1.jpg',
    'work/social media design/rose day.jpg',
    'work/social media design/dental creative 1.jpg',
    'work/social media design/reeti re 3.jpg',
    'work/social media design/floral spouts.jpg',
    'work/social media design/valentine week gift.jpg',
    'work/social media design/noveltyyy 4.jpg',
    'work/social media design/rover.jpg',
    'work/social media design/pratham 6aug story.jpg',
    'work/social media design/reeti re 4.jpg',
    'work/social media design/fold hiring.jpg',
    'work/social media design/noveltyyy 5.jpg',
    'work/social media design/sartaz creative  11.png',
    'work/social media design/centre hole.jpg',
    'work/social media design/pick any.jpg',
    'work/social media design/novelty new 1.jpg',
    'work/social media design/sukhman creativeeeeeeeeeeeeee.jpg',
    'work/social media design/pratham storyyy 8auhg.jpg',
    'work/social media design/angle valve  color change.jpg',
    'work/social media design/reeti re 112.jpg',
    'work/social media design/pratham 10aug_PhotoGrid.png'
  ];
  var social = socialFiles.map(function (f) {
    return { type: 'image', cat: 'social', title: 'Social Media Design', src: f };
  });

  /* ---- Assemble interleaved tile list ---- */
  var vtiles = videos.map(function (v) {
    return { type: 'video', cat: v.cat, title: v.title, src: v.src, poster: v.poster, ratio: v.ratio || '9x16' };
  });

  var tiles = []
    .concat(vtiles.slice(0, 5))       // lead with motion-heavy reels
    .concat(galleries.slice(4, 7))    // a few lookbooks
    .concat(social.slice(0, 6))
    .concat(vtiles.slice(5, 8))       // saas + brand intro
    .concat(galleries.slice(0, 4))    // carousels
    .concat(social.slice(6, 14))
    .concat(vtiles.slice(8))          // remaining fashion reels
    .concat(galleries.slice(7))       // remaining lookbooks
    .concat(social.slice(14));

  /* ---- Hero reel wall (vertical posters only) ---- */
  var heroReels = vtiles.filter(function (v) { return v.ratio === '9x16'; });

  return { tiles: tiles, videos: vtiles, galleries: galleries, social: social, heroReels: heroReels };
})();
