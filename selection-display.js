window.addEventListener('DOMContentLoaded',()=>{
  const book=document.getElementById('book'),volume=document.getElementById('volume'),lesson=document.getElementById('lessonNo');
  const sizes={HSK:6,YCT:6,'Chinese Made Easy':5,'美洲华语':10,'美国学生 IB 中文':0,'其他':0};
  function sync(){document.getElementById('stat-lesson').textContent=[book.value,volume.value,lesson.value.trim()||'未指定课次'].join(' · ')}
  function updateVolumes(){const previous=volume.value,n=sizes[book.value]||0;volume.replaceChildren();const names=n?Array.from({length:n},(_,i)=>book.value==='美洲华语'?`美洲华语${i+1}`:book.value==='Chinese Made Easy'?`Chinese Made Easy${i+1}`:`${book.value}${i+1}`):['不分册'];for(const name of names){const option=document.createElement('option');option.textContent=name;volume.append(option)}if(names.includes(previous))volume.value=previous;sync()}
  book.addEventListener('change',updateVolumes);volume.addEventListener('change',sync);lesson.addEventListener('input',sync);updateVolumes();
  lesson.addEventListener('input',e=>{if(e.isTrusted)lesson.dataset.manual='true'});
  function detect(text){const match=text.match(/第\s*([一二三四五六七八九十百\d]+)\s*课|LESSON\s*(\d+)|课次\s*[:：]?\s*(\d+)/i);const value=match?.[1]||match?.[2]||match?.[3];if(value&&!lesson.dataset.manual){lesson.value=`第${value}课`;lesson.dispatchEvent(new Event('input'))}}
  document.getElementById('sourceFile').addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;detect(file.name);try{const ext=file.name.split('.').pop().toLowerCase();let text='';if(ext==='txt'||ext==='md')text=await file.text();else if(ext==='docx'&&window.mammoth)text=(await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()})).value;else if(ext==='pdf'&&window.pdfjsLib){const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;for(let p=1;p<=Math.min(pdf.numPages,12);p++){const page=await pdf.getPage(p);text+=(await page.getTextContent()).items.map(x=>x.str).join(' ')+'\n';if(/第\s*[一二三四五六七八九十百\d]+\s*课|LESSON\s*\d+/i.test(text))break}}detect(text)}catch{}});
});

