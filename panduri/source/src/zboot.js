/* The single-file builds carry their language packs and their style sheet DEFLATE-compressed (base64) to stay under
   16 MiB; this reads them back synchronously, so core.js still has the chosen language before the first screen.
   Raw DEFLATE (RFC 1951): stored, fixed and dynamic Huffman blocks. Not used by the installable app. */
window.PD_INFL=function(b){var s=atob(b),n=s.length,S=new Uint8Array(n),i;for(i=0;i<n;i++)S[i]=s.charCodeAt(i);var O=new Uint8Array(n*5+4096),op=0,ip=0,bb=0,bc=0,
LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],
CO=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
function g(k){while(bc<k){bb|=(S[ip++]|0)<<bc;bc+=8}var v=bb&((1<<k)-1);bb>>>=k;bc-=k;return v}
function T(L,o,m){var c=new Uint16Array(16),f=new Uint16Array(16),y=new Uint16Array(m),j,t=0;for(j=0;j<m;j++)c[L[o+j]]++;c[0]=0;for(j=0;j<16;j++){f[j]=t;t+=c[j]}for(j=0;j<m;j++)if(L[o+j])y[f[L[o+j]]++]=j;return{c:c,y:y}}
function D(t){var u=0,c=0,l=0;do{c=2*c+g(1);l++;u+=t.c[l];c-=t.c[l]}while(c>=0);return t.y[u+c]}
function W(k){if(op+k>O.length){var o=new Uint8Array(Math.max(O.length*2,op+k));o.set(O);O=o}}
var F,FD;function fixed(){var L=new Uint8Array(320);for(i=0;i<144;i++)L[i]=8;for(;i<256;i++)L[i]=9;for(;i<280;i++)L[i]=7;for(;i<288;i++)L[i]=8;for(i=288;i<318;i++)L[i]=5;F=T(L,0,288);FD=T(L,288,30)}
var last;do{last=g(1);var ty=g(2);if(ty===0){bb=0;bc=0;var len=S[ip]|S[ip+1]<<8;ip+=4;W(len);O.set(S.subarray(ip,ip+len),op);op+=len;ip+=len;continue}
var lt,dt;if(ty===1){if(!F)fixed();lt=F;dt=FD}else{var hl=g(5)+257,hd=g(5)+1,hc=g(4)+4,CL=new Uint8Array(19);for(i=0;i<hc;i++)CL[CO[i]]=g(3);var ct=T(CL,0,19),L2=new Uint8Array(hl+hd),k=0;
while(k<hl+hd){var y=D(ct);if(y<16)L2[k++]=y;else{var r,v=0;if(y===16){v=L2[k-1];r=3+g(2)}else if(y===17)r=3+g(3);else r=11+g(7);while(r--)L2[k++]=v}}lt=T(L2,0,hl);dt=T(L2,hl,hd)}
for(;;){var z=D(lt);if(z<256){W(1);O[op++]=z}else if(z===256)break;else{z-=257;var ln=LB[z]+g(LE[z]),q=D(dt),ds=DB[q]+g(DE[q]);W(ln);for(var e=0;e<ln;e++,op++)O[op]=O[op-ds]}}}while(!last);
return new TextDecoder('utf-8').decode(O.subarray(0,op))};
