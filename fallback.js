window.addEventListener('DOMContentLoaded',()=>{
  const source=document.getElementById('sourceFile');
  if(!source)return;
  const plainPdf=async file=>{const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;let out='';for(let p=1;p<=pdf.numPages;p++){const page=await pdf.getPage(p),c=await page.getTextContent();out+=c.items.map(x=>x.str).join(' ')+'\n'}return out};
  const ocrPdf=async file=>{if(!window.Tesseract)throw new Error('OCR组件加载失败，请检查网络连接');const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;let out='';for(let p=1;p<=pdf.numPages;p++){const page=await pdf.getPage(p),viewport=page.getViewport({scale:1.5}),canvas=document.createElement('canvas');canvas.width=viewport.width;canvas.height=viewport.height;await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;const result=await Tesseract.recognize(canvas,'chi_sim+eng');out+=result.data.text+'\n'}return out};
  source.addEventListener('change',async e=>{
    const file=e.target.files[0],ext=file&&file.name.split('.').pop().toLowerCase();
    if(!file||!['pdf','docx'].includes(ext))return;
    await new Promise(r=>setTimeout(r,900));
    if(hasSource)return;
    try{
      let text=ext==='pdf'?await plainPdf(file):(await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()})).value;if(ext==='pdf'&&text.replace(/\s/g,'').length<20){const state=document.getElementById('fileState');state.innerHTML='<b>正在 OCR：</b> '+file.name+'<br/><span>这是扫描件，正在识别页面文字，请稍候…</span>';text=await ocrPdf(file)}
      const sentences=[...new Set(text.split(/[。！？!?\n]+/).map(x=>x.trim()).filter(x=>x.length>=6))].slice(0,20);
      const words=[...new Set((text.match(/[\u4e00-\u9fff]{2,6}/g)||[]))].slice(0,30);
      if(!sentences.length&&!words.length)throw new Error('没有识别到课文文字');
      data.choice=sentences.slice(0,12).map(s=>[`${s}。根据课文，下面哪项正确？`,['符合课文内容','不符合课文内容','课文没有提到'],'A']);
      data.word=words.slice(0,20).map((w,i)=>[`请根据课文完成：____`,[w,words[i+1]||'词语',words[i+2]||'内容'],'A']);
      data.order=sentences.slice(0,12).map(s=>{const parts=s.split(/[，,、；;]/).filter(Boolean);return [parts.length>1?parts.join(' / ')+'。':s+'。',s+'。']});
      data.ask=sentences.slice(0,12).map(s=>[s+'。','请根据课文内容设计问题。']);
      data.compound=words.slice(0,12).map(w=>[w,'请结合课文写出意思或组词']);
      data.translate=sentences.slice(0,10).map(s=>[s,'请翻译成英文']);
      data.measure=[];data.match=[];data.passage=[];hasSource=true;
      const state=document.getElementById('fileState');state.innerHTML='<b>已识别课本内容：</b> '+file.name+'<br/><span>检测到课文/例句内容，已按句子、词汇和课文理解建立练习。</span>';render();
    }catch(err){document.getElementById('fileState').innerHTML='<b>识别提示：</b> '+err.message+'<br/><span>如果是扫描版课本，请先进行 OCR。</span>'}
  });
});

