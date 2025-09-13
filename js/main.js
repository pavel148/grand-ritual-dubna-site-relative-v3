
function toggleNav(){
  const nav = document.getElementById('nav');
  nav.classList.toggle('open');
}
document.addEventListener('click', (e)=>{
  const nav = document.getElementById('nav');
  if(!nav) return;
  const isBurger = e.target.closest('.burger');
  const isNav = e.target.closest('#nav');
  if(!isBurger && !isNav){
    nav.classList.remove('open');
  }
});
