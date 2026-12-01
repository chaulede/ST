window.addEventListener('DOMContentLoaded',()=>{
  const heading=[...document.querySelectorAll('.step h3')].find(x=>x.textContent.includes('选择题型'));
  if(heading)heading.textContent='选择白板题型';
  const group=[...document.querySelectorAll('.group-title')].find(x=>x.textContent.includes('词汇与语法'));
  if(group)group.textContent='填空题 / 词汇语法';
  for(const [value,name] of [['measure','填空题 · 量词'],['word','填空题 · 词语']]){
    const input=document.querySelector(`input[value="${value}"]`);
    if(input?.nextSibling)input.nextSibling.textContent=' '+name+' ';
  }
});

