// Đóng nút chọn nhạc cụ khi chạm ra ngoài, nhấn Esc hoặc quay lại trang
{const d=document.querySelector('.chon'),dong=()=>{d.open=false};addEventListener('pointerdown',e=>{if(!d.contains(e.target))dong()},true);addEventListener('keydown',e=>{if(e.key=='Escape'&&d.open){dong();d.firstElementChild.focus()}});addEventListener('pageshow',dong)}
