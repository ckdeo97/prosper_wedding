// 시안용 사진 목록. 나중에 인스타 연동 시 GitHub Actions가 이 자리에 insta.json을 자동으로 만들어 넣음.
// 형식은 insta.json과 같게: 최신순, 슬롯 번호(data-slot)는 이 배열의 순서.
window.PHOTOS = [
  "01","12","09","14","04","08","02","03","05","06","07","10","11","13"
].map((n,i)=>({ src:`asset/gallery/${n}.jpg`, alt:"프로스퍼 스냅 웨딩 사진", permalink:"https://www.instagram.com/" }));
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("img[data-slot]").forEach(img=>{
    const p = PHOTOS[+img.dataset.slot % PHOTOS.length];
    img.src = p.src; if(!img.alt) img.alt = p.alt;
  });
});
