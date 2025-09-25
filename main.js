let stars= document.getElementById('stars');
let moon= document.getElementById('moon');
let mountains3= document.getElementById('mountains3');
let mountains4= document.getElementById('mountains4');
let river= document.getElementById('river');
let baot6= document.getElementById('boat');
let nouvil= document.querySelector('.nouvil');

window.onscroll = function(){
    stars.style.left= scrollY +'px';
    moon.style.top= scrollY * 3 +'px';
    mountains3.style.top= scrollY * 2+'px';
    mountains4.style.top= scrollY * 1.5+'px';
    river.style.top= scrollY +'px';
    baot6.style.top= scrollY +'px';
    baot6.style.left= scrollY * 3+'px';
    nouvil.style.fontSize= scrollY +'px';
    if (scrollY  >= 67){

       nouvil.style.fontSize= 67 +'px';
       nouvil.style.position= 'fixed';
       
       if(scrollY>=478){
        nouvil.style.display= 'none';
       }else {
        nouvil.style.display= 'block';
       }
    
    if(scrollY>= 127){
        document.querySelector('.main').style.background = 'linear-gradient(#376281,#10001f)';
       
    } else {
          document.querySelector('.main').style.background = 'linear-gradient(#200016,#10001f)';  
        }
        }

}