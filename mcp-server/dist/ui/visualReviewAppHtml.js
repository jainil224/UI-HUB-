/** MCP App HTML resource for ui://ui-hub/visual-review. */
export const VISUAL_REVIEW_APP_HTML = String.raw `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: https://www.uihub.codes; media-src https://www.uihub.codes; connect-src 'none'; font-src 'none'; base-uri 'none'; form-action 'none'">
<title>UI HUB - Visual Review</title>
<style>
:root{--bg:#0B0B0D;--panel:#141416;--border:#26262C;--text:#EDEDF2;--muted:#9B9BA8;--brand:#3D5CFF;--green:#34D399}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:13px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,sans-serif;padding:18px}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.brand{display:flex;align-items:center;gap:9px;font-weight:700;font-size:15px;letter-spacing:.02em}
.dot{width:10px;height:10px;border-radius:50%;background:var(--brand);box-shadow:0 0 14px var(--brand)}
.meta{color:var(--muted);font-size:12px}
a{color:#8CA4FF;text-decoration:none}
a:hover{text-decoration:underline}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
@media(max-width:820px){.grid{grid-template-columns:1fr}}
.card{background:var(--panel);border:1px solid var(--border);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.media{position:relative;aspect-ratio:16/9;background:#000;overflow:hidden}
.media img,.media video{width:100%;height:100%;object-fit:cover;display:block}
.tag{position:absolute;top:8px;left:8px;padding:3px 8px;border-radius:999px;background:rgba(11,11,13,.82);border:1px solid var(--border);font-size:11px;color:var(--text)}
.vidbtn{position:absolute;right:8px;bottom:8px;padding:4px 9px;border-radius:999px;background:rgba(11,11,13,.85);border:1px solid var(--border);color:var(--text);font-size:11px;cursor:pointer}
.body{padding:12px 13px 14px;display:flex;flex-direction:column;gap:8px;flex:1}
.name{font-size:14px;font-weight:650}
.desc{color:var(--muted);font-size:12px;flex:1}
.row{display:flex;gap:8px;flex-wrap:wrap}
button,.btn{font:inherit;font-size:12px;padding:7px 11px;border-radius:9px;border:1px solid var(--border);background:#1C1C22;color:var(--text);cursor:pointer}
button.primary{background:var(--brand);border-color:var(--brand);color:#fff;font-weight:600}
button:hover,.btn:hover{border-color:var(--brand)}
button.copied{background:rgba(52,211,153,.16);border-color:var(--green);color:var(--green)}
.code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11px;color:var(--muted);word-break:break-all}
.empty{padding:28px;text-align:center;color:var(--muted);background:var(--panel);border:1px solid var(--border);border-radius:14px}
</style>
</head>
<body>
<header>
<div class="brand"><span class="dot"></span><span>UI HUB <span style="color:var(--muted);font-weight:400">/ Visual Review</span></span></div>
<div class="meta" id="meta">Waiting for visual options...</div>
</header>
<div class="grid" id="grid"><div class="empty">Loading 3 auto-playing previews...</div></div>
<script>
(function(){
  var grid=document.getElementById('grid'), meta=document.getElementById('meta'), rendered=false;
  function safeUrl(u){
    if(typeof u!=='string'||!u)return null;
    if(u.charAt(0)==='/'&&u.charAt(1)==='a')u='https://www.uihub.codes'+u;
    if(/^data:image\/(gif|webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u))return u;
    try{var p=new URL(u);if(p.protocol==='https:'&&(p.hostname==='www.uihub.codes'||p.hostname==='uihub.codes'))return p.href;}catch(e){}
    return null;
  }
  function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function copy(text,btn){
    var old=btn.getAttribute('data-label')||btn.textContent;
    btn.setAttribute('data-label',old);
    var done=function(){btn.classList.add('copied');btn.textContent='Copied';setTimeout(function(){btn.classList.remove('copied');btn.textContent=old;},1600);};
    function fallback(){var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){}document.body.removeChild(ta);}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(fallback);}else fallback();
  }
  function extract(message){
    var r=(message&&message.params&&message.params.result)||(message&&message.result)||(message&&message.payload)||message;
    if(!r||!Array.isArray(r.content))return null;
    var payload=null;
    for(var i=0;i<r.content.length;i++){var b=r.content[i];if(b&&b.type==='text'&&typeof b.text==='string'&&b.text.indexOf('"options"')>=0){try{var j=JSON.parse(b.text);if(j&&Array.isArray(j.options)){payload=j;break;}}catch(e){}}}
    if(!payload)return null;
    var imgs=r.content.filter(function(b){return b&&b.type==='image'&&b.mimeType&&b.data;});
    return {payload:payload,images:imgs};
  }
  function render(data){
    if(rendered||!data)return;rendered=true;
    var p=data.payload, imgs=data.images, opts=p.options||[];
    meta.textContent=(p.query?'Query: '+p.query+' - ':'')+opts.length+' visual options';
    grid.textContent='';
    opts.forEach(function(o,idx){
      var img=imgs[idx]?safeUrl('data:'+imgs[idx].mimeType+';base64,'+imgs[idx].data):null;
      var gif=safeUrl(o.animatedPreviewUrl)||safeUrl(o.previewImageUrl);
      if(!gif&&o.id&&o.category)gif=safeUrl('https://www.uihub.codes/assets/component-previews/'+encodeURIComponent(o.category)+'/'+encodeURIComponent(o.id)+'.anim.gif');
      var video=safeUrl(o.videoUrl);
      var card=el('div','card');
      var media=el('div','media');
      var view=el('img');view.alt=(o.name||o.id||'Option')+' animated preview';
      if(img||gif)view.src=img||gif;
      media.appendChild(view);
      if(o.rank)media.appendChild(el('span','tag','#'+o.rank+' - '+(o.category||o.kind||'')));
      if(video){
        var vb=el('button','vidbtn','Play video');
        vb.onclick=function(){
          if(media.querySelector('video'))return;
          var v=document.createElement('video');v.autoplay=true;v.loop=true;v.muted=true;v.playsInline=true;v.controls=true;
          v.setAttribute('playsinline','');v.setAttribute('muted','');v.setAttribute('autoplay','');v.setAttribute('loop','');
          if(img||gif)v.poster=img||gif;
          var src=document.createElement('source');src.src=video;src.type='video/webm';v.appendChild(src);
          v.onerror=function(){if(v.parentNode)v.parentNode.removeChild(v);};
          media.replaceChild(v,view);
        };
        media.appendChild(vb);
      }
      card.appendChild(media);
      var body=el('div','body');
      body.appendChild(el('div','name',o.name||o.id||'Option'));
      if(o.description)body.appendChild(el('div','desc',o.description));
      var row=el('div','row');
      var id=o.copyPromptId||o.copyPrompt||'';
      var cmd=o.buildCommand||o.buildButtonCommand||('Build UI HUB option '+id+' using UI HUB MCP');
      var bId=el('button','primary','Copy Prompt ID');bId.onclick=function(){copy(id,bId);};row.appendChild(bId);
      var bBuild=el('button','','Copy Build Command');bBuild.onclick=function(){copy(cmd,bBuild);};row.appendChild(bBuild);
      body.appendChild(row);
      body.appendChild(el('div','code',cmd));
      var links=el('div','row');
      var page=safeUrl(o.pageUrl);
      if(page){var aPage=el('a','btn','Open Component Page');aPage.href=page;aPage.target='_blank';aPage.rel='noopener noreferrer';links.appendChild(aPage);}
      var review=safeUrl(p.reviewUrl);
      if(review){var aRev=el('a','btn','Full Review Page');aRev.href=review;aRev.target='_blank';aRev.rel='noopener noreferrer';links.appendChild(aRev);}
      body.appendChild(links);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }
  window.addEventListener('message',function(e){
    if(e.source&&e.source!==window.parent)return;
    var d=e.data;
    if(!d||typeof d!=='object')return;
    var method=d.method||d.type||'';
    // MCP Apps delivers the tool result via ui/notifications/tool-result postMessage.
    if(method==='ui/notifications/tool-result'||method==='ui/tool-result'||(method&&method.indexOf('tool-result')>=0)||(method&&method.indexOf('tool_result')>=0)||d.result||d.payload){render(extract(d));}
  });
  function ready(){
    try{window.parent.postMessage({jsonrpc:'2.0',method:'ui/notifications/ui-ready',params:{}},'*');}catch(e){}
    try{window.parent.postMessage({jsonrpc:'2.0',method:'ui/ready'},'*');}catch(e){}
  }
  ready();setTimeout(ready,250);setTimeout(ready,1000);
})();
</script>
</body>
</html>
`;
//# sourceMappingURL=visualReviewAppHtml.js.map