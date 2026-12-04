/* Shared spreadsheet range and point-mode controller. No storage or calculation changes. */
(function(root){
"use strict";
const parse=ref=>{const m=/^([A-Z]+)([1-9]\d*)$/.exec(String(ref));if(!m)return null;let col=0;for(const ch of m[1])col=col*26+ch.charCodeAt(0)-64;return{col,row:+m[2]}};
function colName(n){let s="";while(n>0){n--;s=String.fromCharCode(65+n%26)+s;n=Math.floor(n/26)}return s}
function rectangle(a,b){const x=parse(a),y=parse(b);if(!x||!y)return null;const l=Math.min(x.col,y.col),r=Math.max(x.col,y.col),t=Math.min(x.row,y.row),z=Math.max(x.row,y.row),first=colName(l)+t,last=colName(r)+z;return {l,r,t,z,first,last,ref:first===last?first:first+":"+last,count:(r-l+1)*(z-t+1)}}
function draft(el){if(!el)return null;if(typeof el.value==="string")return {value:el.value,start:el.selectionStart??el.value.length,end:el.selectionEnd??el.value.length};if(el.isContentEditable){const s=el.ownerDocument.getSelection(),v=el.textContent||"";if(!s?.rangeCount||!el.contains(s.anchorNode)||!el.contains(s.focusNode))return {value:v,start:v.length,end:v.length};const range=s.getRangeAt(0),prefix=range.cloneRange();prefix.selectNodeContents(el);prefix.setEnd(range.startContainer,range.startOffset);const start=prefix.toString().length;return{value:v,start,end:start+range.toString().length}}return null}
function write(el,value,caret){if(typeof el.value==="string"){el.value=value;el.setSelectionRange(caret,caret)}else{el.textContent=value;const range=el.ownerDocument.createRange(),s=el.ownerDocument.getSelection();range.setStart(el.firstChild||el,el.firstChild?caret:0);range.collapse(true);s.removeAllRanges();s.addRange(range)}el.dispatchEvent(new Event("input",{bubbles:true}))}
function insertion(d,last,editor){if(!d||!d.value.startsWith("=")||d.start<1)return null;if(last?.editor===editor&&last.value===d.value&&last.caret===d.start&&d.start===d.end)return {prefix:d.value.slice(0,last.start),suffix:d.value.slice(d.end),start:last.start};const prefix=d.value.slice(0,d.start),suffix=d.value.slice(d.end);const quoted=(prefix.match(/"/g)||[]).length%2===1;if(quoted)return null;if(d.start!==d.end||/[=+\-*/^(;,:<>&$]\s*$/.test(prefix))return{prefix,suffix,start:d.start};return null}
function attach(table,{getEditor=()=>null,getSelected=()=>null,onRange=()=>{},onSelectRange=()=>{}}={}){
 let anchor=null,range=null,gesture=null,last=null,suppress=false;
 const cell=e=>e?.closest?.("td[data-cell],td[data-ti8-ref]");
 const refAt=(x,y)=>{const td=cell(table.ownerDocument.elementFromPoint(x,y));return td&&table.contains(td)?(td.dataset.cell||td.dataset.ti8Ref):null};
 function paint(a,b,point=false){range=rectangle(a,b);if(!range)return;for(const td of table.querySelectorAll("td[data-cell],td[data-ti8-ref]")){const p=parse((td.dataset.cell||td.dataset.ti8Ref)),inside=p&&p.col>=range.l&&p.col<=range.r&&p.row>=range.t&&p.row<=range.z;td.classList.toggle("ti8-range-cell",!!inside&&!point);td.classList.toggle("ti8-reference-cell",!!inside&&point);td.classList.toggle("ti8-range-top",!!inside&&p.row===range.t);td.classList.toggle("ti8-range-bottom",!!inside&&p.row===range.z);td.classList.toggle("ti8-range-left",!!inside&&p.col===range.l);td.classList.toggle("ti8-range-right",!!inside&&p.col===range.r)}table.dataset.selectedRange=range.ref;onRange(range,point)}
 function clear(){range=null;delete table.dataset.selectedRange;for(const td of table.querySelectorAll("td[data-cell],td[data-ti8-ref]"))for(const cls of ["ti8-range-cell","ti8-reference-cell","ti8-range-top","ti8-range-bottom","ti8-range-left","ti8-range-right"])td.classList.remove(cls);onRange(null,false)}
 function point(g,end){const r=rectangle(g.start,end);if(!r)return;const value=g.insert.prefix+r.ref+g.insert.suffix,caret=g.insert.start+r.ref.length;write(g.editor,value,caret);last={editor:g.editor,value,caret,start:g.insert.start};paint(g.start,end,true)}
 table.classList.add("ti8-range-enabled");
 table.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary)return;const td=cell(e.target);if(!td||!table.contains(td))return;suppress=false;const ref=(td.dataset.cell||td.dataset.ti8Ref),editor=getEditor(),own=editor&&(cell(editor)?.dataset.cell||cell(editor)?.dataset.ti8Ref)===ref;
 const insert=!own&&editor&&insertion(draft(editor),last,editor);
 if(insert){e.preventDefault();e.stopImmediatePropagation();gesture={id:e.pointerId,start:ref,end:ref,editor,insert,point:true};point(gesture,ref);return}
 last=null;
 if(e.shiftKey&&anchor){e.preventDefault();e.stopImmediatePropagation();gesture={id:e.pointerId,start:anchor,end:ref,point:false,shift:true};paint(anchor,ref);return}
 // Allow the host's normal single-click and edit behavior.
 anchor=ref;gesture={id:e.pointerId,start:ref,end:ref,point:false};clear();
 },true);
 table.ownerDocument.addEventListener("pointermove",e=>{if(!gesture||gesture.id!==e.pointerId)return;if(!table.isConnected){gesture=null;return}const end=refAt(e.clientX,e.clientY);if(!end||end===gesture.end)return;gesture.end=end;gesture.drag=true;if(gesture.point){e.preventDefault();point(gesture,end)}else{paint(gesture.start,end);e.preventDefault()}},true);
 function finish(e,cancel=false){if(!gesture||gesture.id!==e.pointerId)return;const g=gesture;gesture=null;if(cancel){clear();last=null;return}if(g.point||g.drag||g.shift){suppress=true;e.preventDefault();e.stopImmediatePropagation();if(!g.point){onSelectRange(g.start);paint(g.start,g.end)}}else{paint(g.start,g.start)}}
 table.ownerDocument.addEventListener("pointerup",e=>finish(e),true);
 table.ownerDocument.addEventListener("pointercancel",e=>finish(e,true),true);
 // The compatibility click after a reference pick or drag must never change the active editor.
 table.addEventListener("click",e=>{if(suppress){suppress=false;e.preventDefault();e.stopImmediatePropagation()}},true);
 table.addEventListener("dblclick",e=>{if(suppress||getEditor()&&last?.editor===getEditor()){e.preventDefault();e.stopImmediatePropagation()}},true);
 table.ownerDocument.addEventListener("keydown",e=>{if(!table.isConnected)return;const editor=getEditor(),target=e.target;if(e.key==="Escape"||e.key==="Enter"||e.key==="Tab"){if(editor||table.contains(target)){last=null;clear()}return}if(!e.shiftKey||editor||!table.contains(target))return;const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!delta)return;const active=(cell(target)?.dataset.cell||cell(target)?.dataset.ti8Ref)||getSelected();if(!active)return;anchor=anchor||active;const end=table.dataset.rangeEnd||active,p=parse(end);if(!p)return;const next=colName(p.col+delta[0])+(p.row+delta[1]);if(!table.querySelector('td[data-cell="'+next+'"],td[data-ti8-ref="'+next+'"]'))return;e.preventDefault();e.stopImmediatePropagation();table.dataset.rangeEnd=next;paint(anchor,next)},true);
 // Reset keyboard extension on new pointer gesture.
 table.addEventListener("pointerdown",()=>{delete table.dataset.rangeEnd},true);
 return {clear,range:()=>range,rectangle};
}
root.TI8Selection={attach,rectangle,insertion};
})(globalThis);