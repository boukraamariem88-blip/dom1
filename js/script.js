
function coeur(ele)
{
    ele.classList.toggle('text-danger')
}
function quant(x,id,price)
{
    const count1=document.getElementById(id)
    
    c=eval(count1.textContent+"+"+x.toString())
    if(c>0)
        count1.textContent=c
    else 
         count1.textContent="0"
    const  total=document.getElementsByClassName("total")[0]
    t=eval(total.textContent+"+"+price.toString())
    if(t>0)
        total.textContent=t
    else 
         total .textContent="0"
}
function supp(id)
{
    const card1=document.getElementById(id)
    card1.style.display="none"


}