!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define(["exports"],t):t((e="undefined"!=typeof globalThis?globalThis:e||self).jsyaml={})}(this,function(e){"use strict";function t(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var n,r,i,o,a,l,u,c,s,p,f,d,h,g,m,y,v,b,A,k,w,x,C,S,I,T,O,j,M,F,E,N,L,_,D,U,q,Y,K,R,H,B,P,W,$={},G={},Z={};function V(){if(n)return Z;function e(t){return(e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(t)}function t(e){return null==e}return n=1,Z.isNothing=t,Z.isObject=function(t){return"object"===e(t)&&null!==t},Z.toArray=function(e){return Array.isArray(e)?e:t(e)?[]:[e]},Z.repeat=function(e,t){for(var n="",r=0;r<t;r+=1)n+=e;return n},Z.isNegativeZero=function(e){return 0===e&&Number.NEGATIVE_INFINITY===1/e},Z.extend=function(e,t){if(t)for(var n=Object.keys(t),r=0,i=n.length;r<i;r+=1){var o=n[r];e[o]=t[o]}return e},Z}function J(){if(i)return r;function e(e,t){var n="",r=e.reason||"(unknown reason)";return e.mark?(e.mark.name&&(n+='in "'+e.mark.name+'" '),n+="("+(e.mark.line+1)+":"+(e.mark.column+1)+")",!t&&e.mark.snippet&&(n+="\n\n"+e.mark.snippet),r+" "+n):r}function t(t,n){Error.call(this),this.name="YAMLException",this.reason=t,this.mark=n,this.message=e(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=(new Error).stack||""}return i=1,t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t.prototype.toString=function(t){return this.name+": "+e(this,t)},r=t}function z(){if(u)return l;u=1;var e=J(),t=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],n=["scalar","sequence","mapping"];return l=function(r,i){var o,a;if(i=i||{},Object.keys(i).forEach(function(n){if(-1===t.indexOf(n))throw new e('Unknown option "'+n+'" is met in definition of "'+r+'" YAML type.')}),this.options=i,this.tag=r,this.kind=i.kind||null,this.resolve=i.resolve||function(){return!0},this.construct=i.construct||function(e){return e},this.instanceOf=i.instanceOf||null,this.predicate=i.predicate||null,this.represent=i.represent||null,this.representName=i.representName||null,this.defaultStyle=i.defaultStyle||null,this.multi=i.multi||!1,this.styleAliases=(o=i.styleAliases||null,a={},null!==o&&Object.keys(o).forEach(function(e){o[e].forEach(function(t){a[String(t)]=e})}),a),-1===n.indexOf(this.kind))throw new e('Unknown kind "'+this.kind+'" is specified for "'+r+'" YAML type.')}}function Q(){if(s)return c;s=1;var e=J(),t=z();function n(e,t){var n=[];return e[t].forEach(function(e){var t=n.length;n.forEach(function(n,r){n.tag===e.tag&&n.kind===e.kind&&n.multi===e.multi&&(t=r)}),n[t]=e}),n}function r(e){return this.extend(e)}return r.prototype.extend=function(i){var o=[],a=[];if(i instanceof t)a.push(i);else if(Array.isArray(i))a=a.concat(i);else{if(!i||!Array.isArray(i.implicit)&&!Array.isArray(i.explicit))throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");i.implicit&&(o=o.concat(i.implicit)),i.explicit&&(a=a.concat(i.explicit))}o.forEach(function(n){if(!(n instanceof t))throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(n.loadKind&&"scalar"!==n.loadKind)throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(n.multi)throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),a.forEach(function(n){if(!(n instanceof t))throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var l=Object.create(r.prototype);return l.implicit=(this.implicit||[]).concat(o),l.explicit=(this.explicit||[]).concat(a),l.compiledImplicit=n(l,"implicit"),l.compiledExplicit=n(l,"explicit"),l.compiledTypeMap=function(){var e={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}};function t(t){t.multi?(e.multi[t.kind].push(t),e.multi.fallback.push(t)):e[t.kind][t.tag]=e.fallback[t.tag]=t}for(var n=0,r=arguments.length;n<r;n+=1)arguments[n].forEach(t);return e}(l.compiledImplicit,l.compiledExplicit),l},c=r}function X(){if(f)return p;f=1;var e=z();return p=new e("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return null!==e?e:""}})}function ee(){if(h)return d;h=1;var e=z();return d=new e("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return null!==e?e:[]}})}function te(){if(m)return g;m=1;var e=z();return g=new e("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return null!==e?e:{}}})}function ne(){if(v)return y;v=1;var e=Q();return y=new e({explicit:[X(),ee(),te()]})}function re(){if(A)return b;A=1;var e=z();return b=new e("tag:yaml.org,2002:null",{kind:"scalar",resolve:function(e){if(null===e)return!0;var t=e.length;return 1===t&&"~"===e||4===t&&("null"===e||"Null"===e||"NULL"===e)},construct:function(){return null},predicate:function(e){return null===e},represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"})}function ie(){if(w)return k;w=1;var e=z();return k=new e("tag:yaml.org,2002:bool",{kind:"scalar",resolve:function(e){if(null===e)return!1;var t=e.length;return 4===t&&("true"===e||"True"===e||"TRUE"===e)||5===t&&("false"===e||"False"===e||"FALSE"===e)},construct:function(e){return"true"===e||"True"===e||"TRUE"===e},predicate:function(e){return"[object Boolean]"===Object.prototype.toString.call(e)},represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"})}function oe(){if(C)return x;C=1;var e=V(),t=z();function n(e){return e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102}function r(e){return e>=48&&e<=55}function i(e){return e>=48&&e<=57}function o(e){var t=e,n=1,r=t[0];if("-"!==r&&"+"!==r||("-"===r&&(n=-1),r=(t=t.slice(1))[0]),"0"===t)return 0;if("0"===r){if("b"===t[1])return n*parseInt(t.slice(2),2);if("x"===t[1])return n*parseInt(t.slice(2),16);if("o"===t[1])return n*parseInt(t.slice(2),8)}return n*parseInt(t,10)}return x=new t("tag:yaml.org,2002:int",{kind:"scalar",resolve:function(e){if(null===e)return!1;var t=e.length,a=0,l=!1;if(!t)return!1;var u=e[a];if("-"!==u&&"+"!==u||(u=e[++a]),"0"===u){if(a+1===t)return!0;if("b"===(u=e[++a])){for(a++;a<t;a++){if("0"!==(u=e[a])&&"1"!==u)return!1;l=!0}return l&&isFinite(o(e))}if("x"===u){for(a++;a<t;a++){if(!n(e.charCodeAt(a)))return!1;l=!0}return l&&isFinite(o(e))}if("o"===u){for(a++;a<t;a++){if(!r(e.charCodeAt(a)))return!1;l=!0}return l&&isFinite(o(e))}}for(;a<t;a++){if(!i(e.charCodeAt(a)))return!1;l=!0}return!!l&&isFinite(o(e))},construct:function(e){return o(e)},predicate:function(t){return"[object Number]"===Object.prototype.toString.call(t)&&t%1==0&&!e.isNegativeZero(t)},represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0o"+e.toString(8):"-0o"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}})}function ae(){if(I)return S;I=1;var e=V(),t=z(),n=new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),r=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");var i=/^[-+]?[0-9]+e/;return S=new t("tag:yaml.org,2002:float",{kind:"scalar",resolve:function(e){return null!==e&&(!!n.test(e)&&(!!isFinite(parseFloat(e,10))||r.test(e)))},construct:function(e){var t=e.toLowerCase(),n="-"===t[0]?-1:1;return"+-".indexOf(t[0])>=0&&(t=t.slice(1)),".inf"===t?1===n?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:".nan"===t?NaN:n*parseFloat(t,10)},predicate:function(t){return"[object Number]"===Object.prototype.toString.call(t)&&(t%1!=0||e.isNegativeZero(t))},represent:function(t,n){if(isNaN(t))switch(n){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===t)switch(n){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===t)switch(n){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(e.isNegativeZero(t))return"-0.0";var r=t.toString(10);return i.test(r)?r.replace("e",".e"):r},defaultStyle:"lowercase"})}function le(){return O?T:(O=1,T=ne().extend({implicit:[re(),ie(),oe(),ae()]}))}function ue(){return M?j:(M=1,j=le())}function ce(){if(E)return F;E=1;var e=z(),t=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),n=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");return F=new e("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:function(e){return null!==e&&(null!==t.exec(e)||null!==n.exec(e))},construct:function(e){var r=0,i=null,o=t.exec(e);if(null===o&&(o=n.exec(e)),null===o)throw new Error("Date resolve error");var a=+o[1],l=+o[2]-1,u=+o[3];if(!o[4])return new Date(Date.UTC(a,l,u));var c=+o[4],s=+o[5],p=+o[6];if(o[7]){for(r=o[7].slice(0,3);r.length<3;)r+="0";r=+r}o[9]&&(i=6e4*(60*+o[10]+ +(o[11]||0)),"-"===o[9]&&(i=-i));var f=new Date(Date.UTC(a,l,u,c,s,p,r));return i&&f.setTime(f.getTime()-i),f},instanceOf:Date,represent:function(e){return e.toISOString()}})}function se(){if(L)return N;L=1;var e=z();return N=new e("tag:yaml.org,2002:merge",{kind:"scalar",resolve:function(e){return"<<"===e||null===e}})}function pe(){if(D)return _;D=1;var e=z(),t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";return _=new e("tag:yaml.org,2002:binary",{kind:"scalar",resolve:function(e){if(null===e)return!1;for(var n=0,r=e.length,i=t,o=0;o<r;o++){var a=i.indexOf(e.charAt(o));if(!(a>64)){if(a<0)return!1;n+=6}}return n%8==0},construct:function(e){for(var n=e.replace(/[\r\n=]/g,""),r=n.length,i=t,o=0,a=[],l=0;l<r;l++)l%4==0&&l&&(a.push(o>>16&255),a.push(o>>8&255),a.push(255&o)),o=o<<6|i.indexOf(n.charAt(l));var u=r%4*6;return 0===u?(a.push(o>>16&255),a.push(o>>8&255),a.push(255&o)):18===u?(a.push(o>>10&255),a.push(o>>2&255)):12===u&&a.push(o>>4&255),new Uint8Array(a)},predicate:function(e){return"[object Uint8Array]"===Object.prototype.toString.call(e)},represent:function(e){for(var n="",r=0,i=e.length,o=t,a=0;a<i;a++)a%3==0&&a&&(n+=o[r>>18&63],n+=o[r>>12&63],n+=o[r>>6&63],n+=o[63&r]),r=(r<<8)+e[a];var l=i%3;return 0===l?(n+=o[r>>18&63],n+=o[r>>12&63],n+=o[r>>6&63],n+=o[63&r]):2===l?(n+=o[r>>10&63],n+=o[r>>4&63],n+=o[r<<2&63],n+=o[64]):1===l&&(n+=o[r>>2&63],n+=o[r<<4&63],n+=o[64],n+=o[64]),n}})}function fe(){if(q)return U;q=1;var e=z(),t=Object.prototype.hasOwnProperty,n=Object.prototype.toString;return U=new e("tag:yaml.org,2002:omap",{kind:"sequence",resolve:function(e){if(null===e)return!0;for(var r={},i=e,o=0,a=i.length;o<a;o+=1){var l=i[o],u=!1;if("[object Object]"!==n.call(l))return!1;var c=void 0;for(c in l)if(t.call(l,c)){if(u)return!1;u=!0}if(!u)return!1;if(t.call(r,c))return!1;Object.defineProperty(r,c,{value:!0})}return!0},construct:function(e){return null!==e?e:[]}})}function de(){if(K)return Y;K=1;var e=z(),t=Object.prototype.toString;return Y=new e("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:function(e){if(null===e)return!0;for(var n=e,r=new Array(n.length),i=0,o=n.length;i<o;i+=1){var a=n[i];if("[object Object]"!==t.call(a))return!1;var l=Object.keys(a);if(1!==l.length)return!1;r[i]=[l[0],a[l[0]]]}return!0},construct:function(e){if(null===e)return[];for(var t=e,n=new Array(t.length),r=0,i=t.length;r<i;r+=1){var o=t[r],a=Object.keys(o);n[r]=[a[0],o[a[0]]]}return n}})}function he(){if(H)return R;H=1;var e=z(),t=Object.prototype.hasOwnProperty;return R=new e("tag:yaml.org,2002:set",{kind:"mapping",resolve:function(e){if(null===e)return!0;var n=e;for(var r in n)if(t.call(n,r)&&null!==n[r])return!1;return!0},construct:function(e){return null!==e?e:{}}})}function ge(){return P?B:(P=1,B=ue().extend({implicit:[ce(),se()],explicit:[pe(),fe(),de(),he()]}))}function me(){if(W)return G;function e(t){return(e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(t)}W=1;var t=V(),n=J(),r=function(){if(a)return o;a=1;var e=V();function t(e,t,n,r,i){var o="",a="",l=Math.floor(i/2)-1;return r-t>l&&(t=r-l+(o=" ... ").length),n-r>l&&(n=r+l-(a=" ...").length),{str:o+e.slice(t,n).replace(/\t/g,"→")+a,pos:r-t+o.length}}function n(t,n){return e.repeat(" ",n-t.length)+t}return o=function(r,i){if(i=Object.create(i||null),!r.buffer)return null;i.maxLength||(i.maxLength=79),"number"!=typeof i.indent&&(i.indent=1),"number"!=typeof i.linesBefore&&(i.linesBefore=3),"number"!=typeof i.linesAfter&&(i.linesAfter=2);for(var o,a=/\r?\n|\r|\0/g,l=[0],u=[],c=-1;o=a.exec(r.buffer);)u.push(o.index),l.push(o.index+o[0].length),r.position<=o.index&&c<0&&(c=l.length-2);c<0&&(c=l.length-1);for(var s="",p=Math.min(r.line+i.linesAfter,u.length).toString().length,f=i.maxLength-(i.indent+p+3),d=1;d<=i.linesBefore&&!(c-d<0);d++){var h=t(r.buffer,l[c-d],u[c-d],r.position-(l[c]-l[c-d]),f);s=e.repeat(" ",i.indent)+n((r.line-d+1).toString(),p)+" | "+h.str+"\n"+s}var g=t(r.buffer,l[c],u[c],r.position,f);s+=e.repeat(" ",i.indent)+n((r.line+1).toString(),p)+" | "+g.str+"\n",s+=e.repeat("-",i.indent+p+3+g.pos)+"^\n";for(var m=1;m<=i.linesAfter&&!(c+m>=u.length);m++){var y=t(r.buffer,l[c+m],u[c+m],r.position-(l[c]-l[c+m]),f);s+=e.repeat(" ",i.indent)+n((r.line+m+1).toString(),p)+" | "+y.str+"\n"}return s.replace(/\n$/,"")}}(),i=ge(),l=Object.prototype.hasOwnProperty,u=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,c=/[\x85\u2028\u2029]/,s=/[,\[\]{}]/,p=/^(?:!|!!|![0-9A-Za-z-]+!)$/,f=/^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;function d(e){return Object.prototype.toString.call(e)}function h(e){return 10===e||13===e}function g(e){return 9===e||32===e}function m(e){return 9===e||32===e||10===e||13===e}function y(e){return 44===e||91===e||93===e||123===e||125===e}function v(e){if(e>=48&&e<=57)return e-48;var t=32|e;return t>=97&&t<=102?t-97+10:-1}function b(e){return 120===e?2:117===e?4:85===e?8:0}function A(e){return e>=48&&e<=57?e-48:-1}function k(e){switch(e){case 48:return"\0";case 97:return"";case 98:return"\b";case 116:case 9:return"\t";case 110:return"\n";case 118:return"\v";case 102:return"\f";case 114:return"\r";case 101:return"";case 32:return" ";case 34:return'"';case 47:return"/";case 92:return"\\";case 78:return"";case 95:return" ";case 76:return"\u2028";case 80:return"\u2029";default:return""}}function w(e){return e<=65535?String.fromCharCode(e):String.fromCharCode(55296+(e-65536>>10),56320+(e-65536&1023))}function x(e,t,n){"__proto__"===t?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,writable:!0,value:n}):e[t]=n}for(var C=new Array(256),S=new Array(256),I=0;I<256;I++)C[I]=k(I)?1:0,S[I]=k(I);function T(e,t){this.input=e,this.filename=t.filename||null,this.schema=t.schema||i,this.onWarning=t.onWarning||null,this.legacy=t.legacy||!1,this.json=t.json||!1,this.listener=t.listener||null,this.maxDepth="number"==typeof t.maxDepth?t.maxDepth:100,this.maxTotalMergeKeys="number"==typeof t.maxTotalMergeKeys?t.maxTotalMergeKeys:1e4,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.depth=0,this.totalMergeKeys=0,this.firstTabInLine=-1,this.documents=[],this.anchorMapTransactions=[]}function O(e,t){var i={name:e.filename,buffer:e.input.slice(0,-1),position:e.position,line:e.line,column:e.position-e.lineStart};return i.snippet=r(i),new n(t,i)}function j(e,t){throw O(e,t)}function M(e,t){e.onWarning&&e.onWarning.call(null,O(e,t))}function F(e,t,n){var r=e.anchorMapTransactions;if(0!==r.length){var i=r[r.length-1];l.call(i,t)||(i[t]={existed:l.call(e.anchorMap,t),value:e.anchorMap[t]})}e.anchorMap[t]=n}function E(e){return{position:e.position,line:e.line,lineStart:e.lineStart,lineIndent:e.lineIndent,firstTabInLine:e.firstTabInLine,tag:e.tag,anchor:e.anchor,kind:e.kind,result:e.result}}function N(e,t){e.position=t.position,e.line=t.line,e.lineStart=t.lineStart,e.lineIndent=t.lineIndent,e.firstTabInLine=t.firstTabInLine,e.tag=t.tag,e.anchor=t.anchor,e.kind=t.kind,e.result=t.result}var L={YAML:function(e,t,n){null!==e.version&&j(e,"duplication of %YAML directive"),1!==n.length&&j(e,"YAML directive accepts exactly one argument");var r=/^([0-9]+)\.([0-9]+)$/.exec(n[0]);null===r&&j(e,"ill-formed argument of the YAML directive");var i=parseInt(r[1],10),o=parseInt(r[2],10);1!==i&&j(e,"unacceptable YAML version of the document"),e.version=n[0],e.checkLineBreaks=o<2,1!==o&&2!==o&&M(e,"unsupported YAML version of the document")},TAG:function(e,t,n){var r;2!==n.length&&j(e,"TAG directive accepts exactly two arguments");var i=n[0];r=n[1],p.test(i)||j(e,"ill-formed tag handle (first argument) of the TAG directive"),l.call(e.tagMap,i)&&j(e,'there is a previously declared suffix for "'+i+'" tag handle'),f.test(r)||j(e,"ill-formed tag prefix (second argument) of the TAG directive");try{r=decodeURIComponent(r)}catch(t){j(e,"tag prefix is malformed: "+r)}e.tagMap[i]=r}};function _(e,t,n,r){if(t<n){var i=e.input.slice(t,n);if(r)for(var o=0,a=i.length;o<a;o+=1){var l=i.charCodeAt(o);9===l||l>=32&&l<=1114111||j(e,"expected valid JSON character")}else u.test(i)&&j(e,"the stream contains non-printable characters");e.result+=i}}function D(e){e.totalMergeKeys++,-1!==e.maxTotalMergeKeys&&e.totalMergeKeys>e.maxTotalMergeKeys&&j(e,"merge keys exceeded maxTotalMergeKeys ("+e.maxTotalMergeKeys+")")}function U(e,n,r,i){t.isObject(r)||j(e,"cannot merge mappings; the provided source object is unacceptable"),D(e);for(var o=Object.keys(r),a=0,u=o.length;a<u;a+=1){var c=o[a];D(e),l.call(n,c)||(x(n,c,r[c]),i[c]=!0)}}function q(t,n,r,i,o,a,u,c,s){var p=function(t){if(Array.isArray(t)){for(var n="",r=0;r<t.length;r++){if(20===r||256===n.length)return n+"...";var i=t[r];if(Array.isArray(i))return null;r>0&&(n+=",");var o=256-n.length;if(null==i)i="";else if("object"===e(i)){var a=d(i);"[object Object]"===a?i="[object Object]":"[object Uint8Array]"===a&&(i="[Binary]")}var l=String(i);if(l.length>o)return n+l.slice(0,o)+"...";n+=l}return n}if("object"===e(t)&&null!==t){var u=d(t);if("[object Object]"===u)return"[object Object]";if("[object Uint8Array]"===u)return null}return String(t)}(o);if(null===p&&j(t,Array.isArray(o)?"nested arrays are not supported inside keys":"binary keys are not supported"),o=p,null===n&&(n={}),"tag:yaml.org,2002:merge"===i)if(Array.isArray(a)){a.length>100&&j(t,"abnormal merge sequence size");for(var f=0,h=a.length;f<h;f+=1)U(t,n,a[f],r)}else U(t,n,a,r);else t.json||l.call(r,o)||!l.call(n,o)||(t.line=u||t.line,t.lineStart=c||t.lineStart,t.position=s||t.position,j(t,"duplicated mapping key")),x(n,o,a),delete r[o];return n}function Y(e){var t=e.input.charCodeAt(e.position);10===t?e.position++:13===t?(e.position++,10===e.input.charCodeAt(e.position)&&e.position++):j(e,"a line break is expected"),e.line+=1,e.lineStart=e.position,e.firstTabInLine=-1}function K(e,t,n){for(var r=0,i=e.input.charCodeAt(e.position);0!==i;){for(;g(i);)9===i&&-1===e.firstTabInLine&&(e.firstTabInLine=e.position),i=e.input.charCodeAt(++e.position);if(t&&35===i)do{i=e.input.charCodeAt(++e.position)}while(10!==i&&13!==i&&0!==i);if(!h(i))break;for(Y(e),i=e.input.charCodeAt(e.position),r++,e.lineIndent=0;32===i;)e.lineIndent++,i=e.input.charCodeAt(++e.position)}return-1!==n&&0!==r&&e.lineIndent<n&&M(e,"deficient indentation"),r}function R(e){var t=e.position,n=e.input.charCodeAt(t);return!(45!==n&&46!==n||n!==e.input.charCodeAt(t+1)||n!==e.input.charCodeAt(t+2)||(t+=3,0!==(n=e.input.charCodeAt(t))&&!m(n)))}function H(e,n){1===n?e.result+=" ":n>1&&(e.result+=t.repeat("\n",n-1))}function B(e,t){var n=e.tag,r=e.anchor,i=[],o=!1;if(-1!==e.firstTabInLine)return!1;null!==e.anchor&&F(e,e.anchor,i);for(var a=e.input.charCodeAt(e.position);0!==a&&(-1!==e.firstTabInLine&&(e.position=e.firstTabInLine,j(e,"tab characters must not be used in indentation")),45===a);){if(!m(e.input.charCodeAt(e.position+1)))break;if(o=!0,e.position++,K(e,!0,-1)&&e.lineIndent<=t)i.push(null),a=e.input.charCodeAt(e.position);else{var l=e.line;if(Q(e,t,3,!1,!0),i.push(e.result),K(e,!0,-1),a=e.input.charCodeAt(e.position),(e.line===l||e.lineIndent>t)&&0!==a)j(e,"bad indentation of a sequence entry");else if(e.lineIndent<t)break}}return!!o&&(e.tag=n,e.anchor=r,e.kind="sequence",e.result=i,!0)}function P(e,t,n){var r,i,o,a,l=e.tag,u=e.anchor,c={},s=Object.create(null),p=null,f=null,d=null,h=!1,y=!1;if(-1!==e.firstTabInLine)return!1;null!==e.anchor&&F(e,e.anchor,c);for(var v=e.input.charCodeAt(e.position);0!==v;){h||-1===e.firstTabInLine||(e.position=e.firstTabInLine,j(e,"tab characters must not be used in indentation"));var b=e.input.charCodeAt(e.position+1),A=e.line;if(63!==v&&58!==v||!m(b)){if(i=e.line,o=e.lineStart,a=e.position,!Q(e,n,2,!1,!0))break;if(e.line===A){for(v=e.input.charCodeAt(e.position);g(v);)v=e.input.charCodeAt(++e.position);if(58===v)m(v=e.input.charCodeAt(++e.position))||j(e,"a whitespace character is expected after the key-value separator within a block mapping"),h&&(q(e,c,s,p,f,null,i,o,a),p=f=d=null),y=!0,h=!1,r=!1,p=e.tag,f=e.result;else{if(!y)return e.tag=l,e.anchor=u,!0;j(e,"can not read an implicit mapping pair; a colon is missed")}}else{if(!y)return e.tag=l,e.anchor=u,!0;j(e,"can not read a block mapping entry; a multiline key may not be an implicit key")}}else 63===v?(h&&(q(e,c,s,p,f,null,i,o,a),p=f=d=null),y=!0,h=!0,r=!0):h?(h=!1,r=!0):j(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,v=b;if((e.line===A||e.lineIndent>t)&&(h&&(i=e.line,o=e.lineStart,a=e.position),Q(e,t,4,!0,r)&&(h?f=e.result:d=e.result),h||(q(e,c,s,p,f,d,i,o,a),p=f=d=null),K(e,!0,-1),v=e.input.charCodeAt(e.position)),(e.line===A||e.lineIndent>t)&&0!==v)j(e,"bad indentation of a mapping entry");else if(e.lineIndent<t)break}return h&&q(e,c,s,p,f,null,i,o,a),y&&(e.tag=l,e.anchor=u,e.kind="mapping",e.result=c),y}function $(e){var t,n,r=!1,i=!1,o=e.input.charCodeAt(e.position);if(33!==o)return!1;null!==e.tag&&j(e,"duplication of a tag property"),60===(o=e.input.charCodeAt(++e.position))?(r=!0,o=e.input.charCodeAt(++e.position)):33===o?(i=!0,t="!!",o=e.input.charCodeAt(++e.position)):t="!";var a=e.position;if(r){do{o=e.input.charCodeAt(++e.position)}while(0!==o&&62!==o);e.position<e.length?(n=e.input.slice(a,e.position),o=e.input.charCodeAt(++e.position)):j(e,"unexpected end of the stream within a verbatim tag")}else{for(;0!==o&&!m(o);)33===o&&(i?j(e,"tag suffix cannot contain exclamation marks"):(t=e.input.slice(a-1,e.position+1),p.test(t)||j(e,"named tag handle cannot contain such characters"),i=!0,a=e.position+1)),o=e.input.charCodeAt(++e.position);n=e.input.slice(a,e.position),s.test(n)&&j(e,"tag suffix cannot contain flow indicator characters")}n&&!f.test(n)&&j(e,"tag name cannot contain such characters: "+n);try{n=decodeURIComponent(n)}catch(t){j(e,"tag name is malformed: "+n)}return r?e.tag=n:l.call(e.tagMap,t)?e.tag=e.tagMap[t]+n:"!"===t?e.tag="!"+n:"!!"===t?e.tag="tag:yaml.org,2002:"+n:j(e,'undeclared tag handle "'+t+'"'),!0}function Z(e){var t=e.input.charCodeAt(e.position);if(38!==t)return!1;null!==e.anchor&&j(e,"duplication of an anchor property"),t=e.input.charCodeAt(++e.position);for(var n=e.position;0!==t&&!m(t)&&!y(t);)t=e.input.charCodeAt(++e.position);return e.position===n&&j(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(n,e.position),!0}function z(e,t,n,r){var i=E(e);return function(e){e.anchorMapTransactions.push(Object.create(null))}(e),N(e,t),e.tag=null,e.anchor=null,e.kind=null,e.result=null,P(e,n,r)&&"mapping"===e.kind?(function(e){var t=e.anchorMapTransactions.pop(),n=e.anchorMapTransactions;if(0!==n.length)for(var r=n[n.length-1],i=Object.keys(t),o=0,a=i.length;o<a;o+=1){var u=i[o];l.call(r,u)||(r[u]=t[u])}}(e),!0):(function(e){for(var t=e.anchorMapTransactions.pop(),n=Object.keys(t),r=n.length-1;r>=0;r-=1){var i=t[n[r]];i.existed?e.anchorMap[n[r]]=i.value:delete e.anchorMap[n[r]]}}(e),N(e,i),!1)}function Q(e,n,r,i,o){var a,u,c,s,p,f=1,d=!1,k=!1,x=null;e.depth>=e.maxDepth&&j(e,"nesting exceeded maxDepth ("+e.maxDepth+")"),e.depth+=1,null!==e.listener&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null;var I=a=u=4===r||3===r;if(i&&K(e,!0,-1)&&(d=!0,e.lineIndent>n?f=1:e.lineIndent===n?f=0:e.lineIndent<n&&(f=-1)),1===f)for(;;){var T=e.input.charCodeAt(e.position),O=E(e);if(d&&(33===T&&null!==e.tag||38===T&&null!==e.anchor))break;if(!$(e)&&!Z(e))break;null===x&&(x=O),K(e,!0,-1)?(d=!0,u=I,e.lineIndent>n?f=1:e.lineIndent===n?f=0:e.lineIndent<n&&(f=-1)):u=!1}if(u&&(u=d||o),1===f||4===r)if(s=1===r||2===r?n:n+1,p=e.position-e.lineStart,1===f)if(u&&(B(e,p)||P(e,p,s))||function(e,t){var n,r,i,o,a,l,u,c,s,p,f,d=!0,h=e.tag,g=e.anchor,y=Object.create(null),v=e.input.charCodeAt(e.position);if(91===v)a=93,c=!1,o=[];else{if(123!==v)return!1;a=125,c=!0,o={}}for(null!==e.anchor&&F(e,e.anchor,o),v=e.input.charCodeAt(++e.position);0!==v;){if(K(e,!0,t),(v=e.input.charCodeAt(e.position))===a)return e.position++,e.tag=h,e.anchor=g,e.kind=c?"mapping":"sequence",e.result=o,!0;d?44===v&&j(e,"expected the node content, but found ','"):j(e,"missed comma between flow collection entries"),f=null,l=u=!1,63===v&&m(e.input.charCodeAt(e.position+1))&&(l=u=!0,e.position++,K(e,!0,t)),n=e.line,r=e.lineStart,i=e.position,Q(e,t,1,!1,!0),p=e.tag,s=e.result,K(e,!0,t),v=e.input.charCodeAt(e.position),!u&&e.line!==n||58!==v||(l=!0,v=e.input.charCodeAt(++e.position),K(e,!0,t),Q(e,t,1,!1,!0),f=e.result),c?q(e,o,y,p,s,f,n,r,i):l?o.push(q(e,null,y,p,s,f,n,r,i)):o.push(s),K(e,!0,t),44===(v=e.input.charCodeAt(e.position))?(d=!0,v=e.input.charCodeAt(++e.position)):d=!1}j(e,"unexpected end of the stream within a flow collection")}(e,s))k=!0;else{var M=e.input.charCodeAt(e.position);null!==x&&I&&!u&&124!==M&&62!==M&&z(e,x,x.position-x.lineStart,s)||a&&function(e,n){var r,i,o=1,a=!1,l=!1,u=n,c=0,s=!1,p=e.input.charCodeAt(e.position);if(124===p)r=!1;else{if(62!==p)return!1;r=!0}for(e.kind="scalar",e.result="";0!==p;)if(43===(p=e.input.charCodeAt(++e.position))||45===p)1===o?o=43===p?3:2:j(e,"repeat of a chomping mode identifier");else{if(!((i=A(p))>=0))break;0===i?j(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):l?j(e,"repeat of an indentation width identifier"):(u=n+i-1,l=!0)}if(g(p)){do{p=e.input.charCodeAt(++e.position)}while(g(p));if(35===p)do{p=e.input.charCodeAt(++e.position)}while(!h(p)&&0!==p)}for(;0!==p;){for(Y(e),e.lineIndent=0,p=e.input.charCodeAt(e.position);(!l||e.lineIndent<u)&&32===p;)e.lineIndent++,p=e.input.charCodeAt(++e.position);if(!l&&e.lineIndent>u&&(u=e.lineIndent),h(p))c++;else{if(l||0!==u||j(e,"missing indentation for block scalar"),e.lineIndent<u){3===o?e.result+=t.repeat("\n",a?1+c:c):1===o&&a&&(e.result+="\n");break}r?g(p)?(s=!0,e.result+=t.repeat("\n",a?1+c:c)):s?(s=!1,e.result+=t.repeat("\n",c+1)):0===c?a&&(e.result+=" "):e.result+=t.repeat("\n",c):e.result+=t.repeat("\n",a?1+c:c),a=!0,l=!0,c=0;for(var f=e.position;!h(p)&&0!==p;)p=e.input.charCodeAt(++e.position);_(e,f,e.position,!1)}}return!0}(e,s)||function(e,t){var n,r,i=e.input.charCodeAt(e.position);if(39!==i)return!1;for(e.kind="scalar",e.result="",e.position++,n=r=e.position;0!==(i=e.input.charCodeAt(e.position));)if(39===i){if(_(e,n,e.position,!0),39!==(i=e.input.charCodeAt(++e.position)))return!0;n=e.position,e.position++,r=e.position}else h(i)?(_(e,n,r,!0),H(e,K(e,!1,t)),n=r=e.position):e.position===e.lineStart&&R(e)?j(e,"unexpected end of the document within a single quoted scalar"):(e.position++,g(i)||(r=e.position));j(e,"unexpected end of the stream within a single quoted scalar")}(e,s)||function(e,t){var n,r,i,o=e.input.charCodeAt(e.position);if(34!==o)return!1;for(e.kind="scalar",e.result="",e.position++,n=r=e.position;0!==(o=e.input.charCodeAt(e.position));){if(34===o)return _(e,n,e.position,!0),e.position++,!0;if(92===o){if(_(e,n,e.position,!0),h(o=e.input.charCodeAt(++e.position)))K(e,!1,t);else if(o<256&&C[o])e.result+=S[o],e.position++;else if((i=b(o))>0){for(var a=i,l=0;a>0;a--)(i=v(o=e.input.charCodeAt(++e.position)))>=0?l=(l<<4)+i:j(e,"expected hexadecimal character");e.result+=w(l),e.position++}else j(e,"unknown escape sequence");n=r=e.position}else h(o)?(_(e,n,r,!0),H(e,K(e,!1,t)),n=r=e.position):e.position===e.lineStart&&R(e)?j(e,"unexpected end of the document within a double quoted scalar"):(e.position++,g(o)||(r=e.position))}j(e,"unexpected end of the stream within a double quoted scalar")}(e,s)?k=!0:!function(e){var t=e.input.charCodeAt(e.position);if(42!==t)return!1;t=e.input.charCodeAt(++e.position);for(var n=e.position;0!==t&&!m(t)&&!y(t);)t=e.input.charCodeAt(++e.position);e.position===n&&j(e,"name of an alias node must contain at least one character");var r=e.input.slice(n,e.position);return l.call(e.anchorMap,r)||j(e,'unidentified alias "'+r+'"'),e.result=e.anchorMap[r],K(e,!0,-1),!0}(e)?function(e,t,n){var r,i,o,a,l,u,c=e.kind,s=e.result,p=e.input.charCodeAt(e.position);if(m(p)||y(p)||35===p||38===p||42===p||33===p||124===p||62===p||39===p||34===p||37===p||64===p||96===p)return!1;if(63===p||45===p){var f=e.input.charCodeAt(e.position+1);if(m(f)||n&&y(f))return!1}for(e.kind="scalar",e.result="",r=i=e.position,o=!1;0!==p;){if(58===p){var d=e.input.charCodeAt(e.position+1);if(m(d)||n&&y(d))break}else if(35===p){if(m(e.input.charCodeAt(e.position-1)))break}else{if(e.position===e.lineStart&&R(e)||n&&y(p))break;if(h(p)){if(a=e.line,l=e.lineStart,u=e.lineIndent,K(e,!1,-1),e.lineIndent>=t){o=!0,p=e.input.charCodeAt(e.position);continue}e.position=i,e.line=a,e.lineStart=l,e.lineIndent=u;break}}o&&(_(e,r,i,!1),H(e,e.line-a),r=i=e.position,o=!1),g(p)||(i=e.position+1),p=e.input.charCodeAt(++e.position)}return _(e,r,i,!1),!!e.result||(e.kind=c,e.result=s,!1)}(e,s,1===r)&&(k=!0,null===e.tag&&(e.tag="?")):(k=!0,null===e.tag&&null===e.anchor||j(e,"alias node should not have any properties")),null!==e.anchor&&F(e,e.anchor,e.result)}else 0===f&&(k=u&&B(e,p));if(null===e.tag)null!==e.anchor&&F(e,e.anchor,e.result);else if("?"===e.tag){null!==e.result&&"scalar"!==e.kind&&j(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"');for(var N=0,L=e.implicitTypes.length;N<L;N+=1)if((c=e.implicitTypes[N]).resolve(e.result)){e.result=c.construct(e.result),e.tag=c.tag,null!==e.anchor&&F(e,e.anchor,e.result);break}}else if("!"!==e.tag){if(l.call(e.typeMap[e.kind||"fallback"],e.tag))c=e.typeMap[e.kind||"fallback"][e.tag];else{c=null;for(var D=e.typeMap.multi[e.kind||"fallback"],U=0,W=D.length;U<W;U+=1)if(e.tag.slice(0,D[U].tag.length)===D[U].tag){c=D[U];break}}c||j(e,"unknown tag !<"+e.tag+">"),null!==e.result&&c.kind!==e.kind&&j(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+c.kind+'", not "'+e.kind+'"'),c.resolve(e.result,e.tag)?(e.result=c.construct(e.result,e.tag),null!==e.anchor&&F(e,e.anchor,e.result)):j(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")}return null!==e.listener&&e.listener("close",e),e.depth-=1,null!==e.tag||null!==e.anchor||k}function X(e){var t,n=e.position,r=!1;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap=Object.create(null),e.anchorMap=Object.create(null);0!==(t=e.input.charCodeAt(e.position))&&(K(e,!0,-1),t=e.input.charCodeAt(e.position),!(e.lineIndent>0||37!==t));){r=!0,t=e.input.charCodeAt(++e.position);for(var i=e.position;0!==t&&!m(t);)t=e.input.charCodeAt(++e.position);var o=e.input.slice(i,e.position),a=[];for(o.length<1&&j(e,"directive name must not be less than one character in length");0!==t;){for(;g(t);)t=e.input.charCodeAt(++e.position);if(35===t){do{t=e.input.charCodeAt(++e.position)}while(0!==t&&!h(t));break}if(h(t))break;for(i=e.position;0!==t&&!m(t);)t=e.input.charCodeAt(++e.position);a.push(e.input.slice(i,e.position))}0!==t&&Y(e),l.call(L,o)?L[o](e,o,a):M(e,'unknown document directive "'+o+'"')}K(e,!0,-1),0===e.lineIndent&&45===e.input.charCodeAt(e.position)&&45===e.input.charCodeAt(e.position+1)&&45===e.input.charCodeAt(e.position+2)?(e.position+=3,K(e,!0,-1)):r&&j(e,"directives end mark is expected"),Q(e,e.lineIndent-1,4,!1,!0),K(e,!0,-1),e.checkLineBreaks&&c.test(e.input.slice(n,e.position))&&M(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&R(e)?46===e.input.charCodeAt(e.position)&&(e.position+=3,K(e,!0,-1)):e.position<e.length-1&&j(e,"end of the stream or a document separator is expected")}function ee(e,t){t=t||{},0!==(e=String(e)).length&&(10!==e.charCodeAt(e.length-1)&&13!==e.charCodeAt(e.length-1)&&(e+="\n"),65279===e.charCodeAt(0)&&(e=e.slice(1)));var n=new T(e,t),r=e.indexOf("\0");for(-1!==r&&(n.position=r,j(n,"null byte is not allowed in input")),n.input+="\0";32===n.input.charCodeAt(n.position);)n.lineIndent+=1,n.position+=1;for(;n.position<n.length-1;)X(n);return n.documents}return G.loadAll=function(t,n,r){null!==n&&"object"===e(n)&&void 0===r&&(r=n,n=null);var i=ee(t,r);if("function"!=typeof n)return i;for(var o=0,a=i.length;o<a;o+=1)n(i[o])},G.load=function(e,t){var r=ee(e,t);if(0!==r.length){if(1===r.length)return r[0];throw new n("expected a single document in the stream, but found more")}},G}var ye,ve,be={};function Ae(){if(ye)return be;function e(t){return(e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(t)}ye=1;var t=V(),n=J(),r=ge(),i=Object.prototype.toString,o=Object.prototype.hasOwnProperty,a=65279,l={0:"\\0",7:"\\a",8:"\\b",9:"\\t",10:"\\n",11:"\\v",12:"\\f",13:"\\r",27:"\\e",34:'\\"',92:"\\\\",133:"\\N",160:"\\_",8232:"\\L",8233:"\\P"},u=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],c=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function s(e){var r,i,o=e.toString(16).toUpperCase();if(e<=255)r="x",i=2;else if(e<=65535)r="u",i=4;else{if(!(e<=4294967295))throw new n("code point within a string may not be greater than 0xFFFFFFFF");r="U",i=8}return"\\"+r+t.repeat("0",i-o.length)+o}function p(e){this.schema=e.schema||r,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=t.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=function(e,t){if(null===t)return{};for(var n={},r=Object.keys(t),i=0,a=r.length;i<a;i+=1){var l=r[i],u=String(t[l]);"!!"===l.slice(0,2)&&(l="tag:yaml.org,2002:"+l.slice(2));var c=e.compiledTypeMap.fallback[l];c&&o.call(c.styleAliases,u)&&(u=c.styleAliases[u]),n[l]=u}return n}(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType='"'===e.quotingType?2:1,this.forceQuotes=e.forceQuotes||!1,this.replacer="function"==typeof e.replacer?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function f(e,n){for(var r=t.repeat(" ",n),i=0,o="",a=e.length;i<a;){var l=void 0,u=e.indexOf("\n",i);-1===u?(l=e.slice(i),i=a):(l=e.slice(i,u+1),i=u+1),l.length&&"\n"!==l&&(o+=r),o+=l}return o}function d(e,n){return"\n"+t.repeat(" ",e.indent*n)}function h(e){return 32===e||9===e}function g(e){return e>=32&&e<=126||e>=161&&e<=55295&&8232!==e&&8233!==e||e>=57344&&e<=65533&&e!==a||e>=65536&&e<=1114111}function m(e){return g(e)&&e!==a&&13!==e&&10!==e}function y(e,t,n){var r=m(e),i=r&&!h(e);return(n?r:r&&44!==e&&91!==e&&93!==e&&123!==e&&125!==e)&&35!==e&&!(58===t&&!i)||m(t)&&!h(t)&&35===e||58===t&&i}function v(e,t){var n,r=e.charCodeAt(t);return r>=55296&&r<=56319&&t+1<e.length&&(n=e.charCodeAt(t+1))>=56320&&n<=57343?1024*(r-55296)+n-56320+65536:r}function b(e){return/^\n* /.test(e)}function A(e,t,n,r,i,o,l,u){var c,s,p=0,f=null,d=!1,m=!1,A=-1!==r,k=-1,w=g(s=v(e,0))&&s!==a&&!h(s)&&45!==s&&63!==s&&58!==s&&44!==s&&91!==s&&93!==s&&123!==s&&125!==s&&35!==s&&38!==s&&42!==s&&33!==s&&124!==s&&61!==s&&62!==s&&39!==s&&34!==s&&37!==s&&64!==s&&96!==s&&function(e){return!h(e)&&58!==e}(v(e,e.length-1));if(t||l)for(c=0;c<e.length;p>=65536?c+=2:c++){if(!g(p=v(e,c)))return 5;w=w&&y(p,f,u),f=p}else{for(c=0;c<e.length;p>=65536?c+=2:c++){if(10===(p=v(e,c)))d=!0,A&&(m=m||c-k-1>r&&" "!==e[k+1],k=c);else if(!g(p))return 5;w=w&&y(p,f,u),f=p}m=m||A&&c-k-1>r&&" "!==e[k+1]}return d||m?n>9&&b(e)?5:l?2===o?5:2:m?4:3:!w||l||i(e)?2===o?5:2:1}function k(e,t,r,i,o){e.dump=function(){if(0===t.length)return 2===e.quotingType?'""':"''";if(!e.noCompatMode&&(-1!==u.indexOf(t)||c.test(t)))return 2===e.quotingType?'"'+t+'"':"'"+t+"'";var a=e.indent*Math.max(1,r),p=-1===e.lineWidth?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-a),d=i||e.flowLevel>-1&&r>=e.flowLevel;switch(A(t,d,e.indent,p,function(t){return function(e,t){for(var n=0,r=e.implicitTypes.length;n<r;n+=1)if(e.implicitTypes[n].resolve(t))return!0;return!1}(e,t)},e.quotingType,e.forceQuotes&&!i,o)){case 1:return t;case 2:return"'"+t.replace(/'/g,"''")+"'";case 3:return"|"+w(t,e.indent)+x(f(t,a));case 4:return">"+w(t,e.indent)+x(f(function(e,t){var n,r,i=/(\n+)([^\n]*)/g,o=(l=e.indexOf("\n"),l=-1!==l?l:e.length,i.lastIndex=l,C(e.slice(0,l),t)),a="\n"===e[0]||" "===e[0];var l;for(;r=i.exec(e);){var u=r[1],c=r[2];n=" "===c[0],o+=u+(a||n||""===c?"":"\n")+C(c,t),a=n}return o}(t,p),a));case 5:return'"'+function(e){for(var t="",n=0,r=0;r<e.length;n>=65536?r+=2:r++){n=v(e,r);var i=l[n];!i&&g(n)?(t+=e[r],n>=65536&&(t+=e[r+1])):t+=i||s(n)}return t}(t)+'"';default:throw new n("impossible error: invalid scalar style")}}()}function w(e,t){var n=b(e)?String(t):"",r="\n"===e[e.length-1];return n+(r&&("\n"===e[e.length-2]||"\n"===e)?"+":r?"":"-")+"\n"}function x(e){return"\n"===e[e.length-1]?e.slice(0,-1):e}function C(e,t){if(""===e||" "===e[0])return e;for(var n,r,i=/ [^ ]/g,o=0,a=0,l=0,u="";n=i.exec(e);)(l=n.index)-o>t&&(r=a>o?a:l,u+="\n"+e.slice(o,r),o=r+1),a=l;return u+="\n",e.length-o>t&&a>o?u+=e.slice(o,a)+"\n"+e.slice(a+1):u+=e.slice(o),u.slice(1)}function S(e,t,n,r){for(var i="",o=e.tag,a=0,l=n.length;a<l;a+=1){var u=n[a];e.replacer&&(u=e.replacer.call(n,String(a),u)),(T(e,t+1,u,!0,!0,!1,!0)||void 0===u&&T(e,t+1,null,!0,!0,!1,!0))&&(r&&""===i||(i+=d(e,t)),e.dump&&10===e.dump.charCodeAt(0)?i+="-":i+="- ",i+=e.dump)}e.tag=o,e.dump=i||"[]"}function I(t,r,a){for(var l=a?t.explicitTypes:t.implicitTypes,u=0,c=l.length;u<c;u+=1){var s=l[u];if((s.instanceOf||s.predicate)&&(!s.instanceOf||"object"===e(r)&&r instanceof s.instanceOf)&&(!s.predicate||s.predicate(r))){if(a?s.multi&&s.representName?t.tag=s.representName(r):t.tag=s.tag:t.tag="?",s.represent){var p=t.styleMap[s.tag]||s.defaultStyle,f=void 0;if("[object Function]"===i.call(s.represent))f=s.represent(r,p);else{if(!o.call(s.represent,p))throw new n("!<"+s.tag+'> tag resolver accepts not "'+p+'" style');f=s.represent[p](r,p)}t.dump=f}return!0}}return!1}function T(e,t,r,o,a,l,u){e.tag=null,e.dump=r,I(e,r,!1)||I(e,r,!0);var c=i.call(e.dump),s=o;o&&(o=e.flowLevel<0||e.flowLevel>t);var p,f,h="[object Object]"===c||"[object Array]"===c;if(h&&(f=-1!==(p=e.duplicates.indexOf(r))),(null!==e.tag&&"?"!==e.tag||f||2!==e.indent&&t>0)&&(a=!1),f&&e.usedDuplicates[p])e.dump="*ref_"+p;else{if(h&&f&&!e.usedDuplicates[p]&&(e.usedDuplicates[p]=!0),"[object Object]"===c)o&&0!==Object.keys(e.dump).length?(!function(e,t,r,i){var o="",a=e.tag,l=Object.keys(r);if(!0===e.sortKeys)l.sort();else if("function"==typeof e.sortKeys)l.sort(e.sortKeys);else if(e.sortKeys)throw new n("sortKeys must be a boolean or a function");for(var u=0,c=l.length;u<c;u+=1){var s="";i&&""===o||(s+=d(e,t));var p=l[u],f=r[p];if(e.replacer&&(f=e.replacer.call(r,p,f)),T(e,t+1,p,!0,!0,!0)){var h=null!==e.tag&&"?"!==e.tag||e.dump&&e.dump.length>1024;h&&(e.dump&&10===e.dump.charCodeAt(0)?s+="?":s+="? "),s+=e.dump,h&&(s+=d(e,t)),T(e,t+1,f,!0,h)&&(e.dump&&10===e.dump.charCodeAt(0)?s+=":":s+=": ",o+=s+=e.dump)}}e.tag=a,e.dump=o||"{}"}(e,t,e.dump,a),f&&(e.dump="&ref_"+p+e.dump)):(!function(e,t,n){for(var r="",i=e.tag,o=Object.keys(n),a=0,l=o.length;a<l;a+=1){var u="";""!==r&&(u+=", "),e.condenseFlow&&(u+='"');var c=o[a],s=n[c];e.replacer&&(s=e.replacer.call(n,c,s)),T(e,t,c,!1,!1)&&(e.dump.length>1024&&(u+="? "),u+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),T(e,t,s,!1,!1)&&(r+=u+=e.dump))}e.tag=i,e.dump="{"+r+"}"}(e,t,e.dump),f&&(e.dump="&ref_"+p+" "+e.dump));else if("[object Array]"===c)o&&0!==e.dump.length?(e.noArrayIndent&&!u&&t>0?S(e,t-1,e.dump,a):S(e,t,e.dump,a),f&&(e.dump="&ref_"+p+e.dump)):(!function(e,t,n){for(var r="",i=e.tag,o=0,a=n.length;o<a;o+=1){var l=n[o];e.replacer&&(l=e.replacer.call(n,String(o),l)),(T(e,t,l,!1,!1)||void 0===l&&T(e,t,null,!1,!1))&&(""!==r&&(r+=","+(e.condenseFlow?"":" ")),r+=e.dump)}e.tag=i,e.dump="["+r+"]"}(e,t,e.dump),f&&(e.dump="&ref_"+p+" "+e.dump));else{if("[object String]"!==c){if("[object Undefined]"===c)return!1;if(e.skipInvalid)return!1;throw new n("unacceptable kind of an object to dump "+c)}"?"!==e.tag&&k(e,e.dump,t,l,s)}if(null!==e.tag&&"?"!==e.tag){var g=encodeURI("!"===e.tag[0]?e.tag.slice(1):e.tag).replace(/!/g,"%21");g="!"===e.tag[0]?"!"+g:"tag:yaml.org,2002:"===g.slice(0,18)?"!!"+g.slice(18):"!<"+g+">",e.dump=g+" "+e.dump}}return!0}function O(e,t){var n=[],r=[];j(e,n,r);for(var i=r.length,o=0;o<i;o+=1)t.duplicates.push(n[r[o]]);t.usedDuplicates=new Array(i)}function j(t,n,r){if(null!==t&&"object"===e(t)){var i=n.indexOf(t);if(-1!==i)-1===r.indexOf(i)&&r.push(i);else if(n.push(t),Array.isArray(t))for(var o=0,a=t.length;o<a;o+=1)j(t[o],n,r);else for(var l=Object.keys(t),u=0,c=l.length;u<c;u+=1)j(t[l[u]],n,r)}}return be.dump=function(e,t){var n=new p(t=t||{});n.noRefs||O(e,n);var r=e;return n.replacer&&(r=n.replacer.call({"":r},"",r)),T(n,0,r,!0,!0)?n.dump+"\n":""},be}var ke=t(function(){if(ve)return $;ve=1;var e=me(),t=Ae();function n(e,t){return function(){throw new Error("Function yaml."+e+" is removed in js-yaml 4. Use yaml."+t+" instead, which is now safe by default.")}}return $.Type=z(),$.Schema=Q(),$.FAILSAFE_SCHEMA=ne(),$.JSON_SCHEMA=le(),$.CORE_SCHEMA=ue(),$.DEFAULT_SCHEMA=ge(),$.load=e.load,$.loadAll=e.loadAll,$.dump=t.dump,$.YAMLException=J(),$.types={binary:pe(),float:ae(),map:te(),null:re(),pairs:de(),set:he(),timestamp:ce(),bool:ie(),int:oe(),merge:se(),omap:fe(),seq:ee(),str:X()},$.safeLoad=n("safeLoad","load"),$.safeLoadAll=n("safeLoadAll","loadAll"),$.safeDump=n("safeDump","dump"),$}()),we=ke.Type,xe=ke.Schema,Ce=ke.FAILSAFE_SCHEMA,Se=ke.JSON_SCHEMA,Ie=ke.CORE_SCHEMA,Te=ke.DEFAULT_SCHEMA,Oe=ke.load,je=ke.loadAll,Me=ke.dump,Fe=ke.YAMLException,Ee=ke.types,Ne=ke.safeLoad,Le=ke.safeLoadAll,_e=ke.safeDump;e.CORE_SCHEMA=Ie,e.DEFAULT_SCHEMA=Te,e.FAILSAFE_SCHEMA=Ce,e.JSON_SCHEMA=Se,e.Schema=xe,e.Type=we,e.YAMLException=Fe,e.default=ke,e.dump=Me,e.load=Oe,e.loadAll=je,e.safeDump=_e,e.safeLoad=Ne,e.safeLoadAll=Le,e.types=Ee,Object.defineProperty(e,"__esModule",{value:!0})});

;(()=>{
'use strict';
const licenses="MIT License\n\nCopyright (c) 2026 FlowFolder contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n\n\n(The MIT License)\n\nCopyright (C) 2011-2015 by Vitaly Puzrin\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in\nall copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN\nTHE SOFTWARE.\n\n\nMIT License\n\nCopyright (c) 2026 NameFerry contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n";
const lxKey='FlowFolder.language';
function firstLanguage() {
  try { return localStorage.getItem(lxKey)==='zh-CN'?'zh-CN':'en' } catch { return 'en' }
}
function rememberLanguage(code) {
  try { localStorage.setItem(lxKey,code) } catch { /* Storage is optional, including for local files. */ }
}
function updateSwitch(english) {
  document.documentElement.lang=english?'en':'zh-CN';
  document.getElementById('en').setAttribute('aria-pressed',String(english));
  document.getElementById('zh').setAttribute('aria-pressed',String(!english));
  document.querySelector('.lx-languages').setAttribute('aria-label',english?'Language':'语言');
}

// Bind only the initial page copy. User text, imported files and generated results are never traversed.
const lxPage={
  "FlowFolder · 自动化任务整理助手": "FlowFolder · Workflow organizer",
  "跳到主要内容": "Skip to content",
  "本机处理": "Local only",
  "使用帮助": "Help",
  "切换深浅色": "Switch theme",
  "返回刚才的整理进度": "Resume organizing",
  "把自动化任务": "Organize your ",
  "分门别类": "workflows",
  "打开项目，自动整理测试、打包、发布等任务。": "Group tests, builds and releases by purpose.",
  "先检查重名和引用，再导出整理好的副本。": "Check names and links before saving a separate copy.",
  "选择项目文件夹": "Choose a folder",
  "打开 ZIP 或文件": "Open ZIP or files",
  "也可直接拖入项目文件夹、ZIP 或": "Or drop a folder, ZIP or",
  "文件": "files here",
  "没有项目？用示例试试": "Practice with an example",
  "无需登录 GitHub": "No GitHub sign-in needed",
  "体验自动分组": "Group by purpose",
  "看看 12 个任务如何按用途归类": "Explore 12 workflows in a sample project",
  "练习解决重名": "Resolve duplicate names",
  "找出同名文件，避免相互覆盖": "Spot conflicting files before export",
  "第一次使用，应该选哪个文件？": "Which file should I open?",
  "如果你在 GitHub 下载了项目源码，直接打开下载的 ZIP。已经解压的项目，可以选包含": "Open a source ZIP from GitHub or select the project folder containing",
  "的文件夹，或直接多选这个目录里的工作流文件。浏览器可能把选择文件夹称为“上传”，这里的程序只在本机读取，不向网站发送文件。": ". You can also select several workflow files inside that folder. Your browser may say “Upload” when choosing a folder. FlowFolder reads files locally.",
  "普通文档、Windows 计划任务和手机自动化指令不适用。没有 GitHub 项目时，先试试上面的示例。": "This tool works with GitHub Actions workflows. Try one of the examples if you do not have a project.",
  "返回首页": "Home",
  "撤销": "Undo",
  "只下载文件名和分组，不含工作流内容": "Save names and groups only, without file contents",
  "保存清单": "Save list",
  "导出整理包": "Export ZIP",
  "逐项核对": "Review issues",
  "任务分组": "Groups",
  "全部任务": "All workflows",
  "新建分组": "New group",
  "搜索任务": "Search workflows",
  "搜索任务名称、文件名或触发条件": "Search names, files or triggers",
  "移动分组": "Move to group",
  "选择当前筛选下的全部任务": "Select all matching workflows",
  "任务名称": "Workflow",
  "触发条件": "Triggers",
  "所属分组": "Group",
  "检查": "Check",
  "没有匹配的任务。": "No matches. ",
  "查看全部任务": "Show all",
  "取消选择": "Clear selection",
  "上一页": "Previous page",
  "下一页": "Next page",
  "点击任务名查看详情，点击分组名称调整归类。检查仅覆盖常见配置和本地引用。": "Choose a workflow for details or a group to move it. Checks cover common settings and local references.",
  "不会修改原文件，也不会运行任务": "Originals stay intact. No workflows run here.",
  "关闭": "Close"
};
let lxEnglish=typeof document!=='undefined' && firstLanguage()==='en';
function lx(english,chinese) { return lxEnglish?english:chinese }
function lxInstall(onChange) {
  const setters=[];
  function bind(value,put) {
    const key=value.trim();
    if (!Object.hasOwn(lxPage,key)) return;
    const target=value.replace(key,()=>lxPage[key]);
    setters.push(()=>put(lx(target,value)));
  }
  const tree=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
  let node;
  while ((node=tree.nextNode())) {
    const ref=node;
    if (!ref.parentElement.closest('svg,script,style,code,pre,textarea,[contenteditable],.lx-languages'))
      bind(ref.data,v=>ref.data=v);
  }
  for (const el of document.querySelectorAll('[title],[aria-label],[placeholder],[alt],[label],[aria-description],[data-tip],[data-title]')) {
    for(const key of ['title','aria-label','placeholder','alt','label','aria-description','data-tip','data-title']) {
      if (el.hasAttribute(key)) bind(el.getAttribute(key),v=>el.setAttribute(key,v));
    }
  }
  function apply() {
    updateSwitch(lxEnglish);
    for(const set of setters) set();
  }
  apply();
  for (const id of ['en','zh']) {
    document.getElementById(id).addEventListener('click',()=>{
      if (lxEnglish===(id==='en')) return;
      lxEnglish=id==='en';
      rememberLanguage(lx('en','zh-CN'));
      apply();
      onChange();
    });
  }
}

function inputError(reason) {
  const error=new Error(reason);
  error.flowFolderInput=true;
  return error;
}

// Adapted from LXZipReed, MIT. See vendor/LXZipReed.LICENSE.txt.
// Both tools use the same conservative portability rules. This is not an
// implementation of any particular filesystem's collation tables.
const badChar = /[<>:"\\|?*\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/gu;
const device = /^(?:aux|con|prn|nul|conin\$|conout\$|(?:com|lpt)[1-9¹²³]) *(?:\.|$)/i;
const bytes = new TextEncoder();
const tooLong = s => s.length > 255 || bytes.encode(s).length > 255;
const keyOf = s => s.normalize('NFC').replace(/[. ]+$/u, '').toUpperCase().normalize('NFC');

function segments(name, dir) {
  if (dir && name.endsWith('/')) name = name.slice(0, -1);
  return name.split('/');
}

function componentIssues(s) {
  const problems = [];
  if (!s || s === '.' || s === '..' || /\p{Surrogate}/u.test(s)) problems.push('unsafe');
  if (s.match(badChar)) problems.push('invalid');
  if (device.test(s)) problems.push('device');
  if (/[. ]$/u.test(s)) problems.push('trailing');
  if (tooLong(s)) problems.push('long');
  return problems;
}

// Group complete subtrees by each sibling name. Mark *all* associated paths,
// including earlier entries and directories that only exist implicitly.
function inspect(items) {
  const issues = items.map(() => new Map());
  const root = new Map();
  const flagged = new Set();
  items.forEach(({name, dir = false}, i) => {
    const parts = segments(name, dir);
    let siblings = root;
    for (const [j, part] of parts.entries()) {
      for (const code of componentIssues(part)) issues[i].set(code, part);
      const isDir = dir || j < parts.length - 1;
      const key = keyOf(part);
      if (!siblings.has(key)) siblings.set(key, new Map());
      const group = siblings.get(key);
      const variant = (isDir ? 'd' : 'f') + part;
      if (!group.has(variant)) group.set(variant, {ids: [], children: new Map(), explicit: []});
      const branch = group.get(variant);
      branch.ids.push(i);
      if (j === parts.length - 1) {
        branch.explicit.push(i);
        if (branch.explicit.length > 1) {
          issues[branch.explicit[0]].set('duplicate', part);
          issues[i].set('duplicate', part);
        }
      }
      if (group.size > 1) flagged.add(group);
      siblings = branch.children;
    }
  });
  for (const group of flagged) {
    const branches = [...group.entries()];
    const firstKind = branches[0][0].charAt(0);
    const code = branches.some(([k]) => k[0] !== firstKind) ? 'kind' : 'alias';
    for (const [variant, branch] of branches) {
      const peer = branches[0][0] === variant ? branches[1] : branches[0];
      for (const i of branch.ids) issues[i].set(code, items[peer[1].ids[0]].name);
    }
  }
  return issues.map(row => [...row].map(([code, detail]) => ({code, detail})));
}

// Adapted from LXZipReed, MIT. See vendor/LXZipReed.LICENSE.txt.


// ZIP32, Store/Deflate. The reader never inflates or executes any payload.
// All offsets and lengths are checked against the next record boundary.
const MAX_BYTES = 128 * 1024 * 1024;
const maxEntries = 10000;
const utf = new TextEncoder();
const locSig = 0x04034b50, cenSig = 0x02014b50, endSig = 0x06054b50;
const view = a => new DataView(a.buffer, a.byteOffset, a.byteLength);
const equal = (a, b) => a.length === b.length && a.every((v, i) => b[i] === v);
const check = (ok, code = 'damaged') => { if (!ok) throw new Error(code); };

const crcTable = Uint32Array.from({length: 256}, (_, i) => {
  let n = i;
  for (let k = 0; k < 8; k++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
  return n;
});
function crc32(a) {
  let n = -1;
  for (const b of a) n = crcTable[(n ^ b) & 255] ^ (n >>> 8);
  return (n ^ -1) >>> 0;
}

function decode(raw) {
  try {return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw)}
  catch {return null}
}

function unicodeExtra(a, raw) {
  const d = view(a);
  let path = null;
  for (let i = 0; i < a.length;) {
    check(i + 4 <= a.length);
    const type = d.getUint16(i, true), len = d.getUint16(i + 2, true);
    i += 4;
    check(i + len <= a.length);
    check(type !== 1, 'zip64');
    check(type !== 0x9901, 'encrypted');
    if (type === 0x7075 && len > 5 && a[i] === 1 && d.getUint32(i + 1, true) === crc32(raw)) {
      const text = decode(a.subarray(i + 5, i + len), 'utf-8');
      check(text !== null && (path === null || path === text));
      path = text;
    }
    i += len;
  }
  return path;
}

function pathBudget(raw, total) {
  check(raw.length <= 2048 && total <= 2 * 1024 * 1024, 'limit');
  let count = 0;
  for (const c of raw) if (c === 47) count++;
  check(count <= 100, 'limit');
  return count;
}

function readZip(a) {
  check(a.length <= MAX_BYTES, 'limit');
  const d = view(a);
  const u16 = i => d.getUint16(i, true), u32 = i => d.getUint32(i, true);
  let end = a.length - 22;
  const low = Math.max(0, end - 65535);
  while (end >= low && (u32(end) !== endSig || end + 22 + u16(end + 20) !== a.length)) end--;
  check(end >= low);
  const count = u16(end + 10), start = u32(end + 16);
  check(!u16(end + 4) && !u16(end + 6) && u16(end + 8) === count, 'split');
  check(count !== 65535 && start !== 0xffffffff && u32(end + 12) !== 0xffffffff, 'zip64');
  check(count > 0, 'empty');
  check(count <= maxEntries, 'limit');
  check(start + u32(end + 12) === end);
  const entries = [];
  let p = start, total = 0, textBytes = 0, segmentsSeen = 0;
  for (let i = 0; i < count; i++) {
    check(p + 46 <= end && u32(p) === cenSig);
    const flags = u16(p + 8), method = u16(p + 10), crc = u32(p + 16);
    const size = u32(p + 20), full = u32(p + 24), offset = u32(p + 42);
    const n = u16(p + 28), x = u16(p + 30), c = u16(p + 32);
    check(n && p + 46 + n + x + c <= end);
    check(!u16(p + 34), 'split');
    check(!(flags & 0x2041), 'encrypted');
    check(!(flags & ~0x80e) && (method === 0 || method === 8), 'method');
    check(![size, full, offset].includes(0xffffffff), 'zip64');
    check(method !== 0 || full === size);
    const raw = a.subarray(p + 46, p + 46 + n);
    segmentsSeen += pathBudget(raw, total += n);
    check(segmentsSeen <= 100000, 'limit');
    check(!raw.includes(0));
    const dir = raw.at(-1) === 47;
    const attrs = u32(p + 38), type = (attrs >>> 16) & 0xf000;
    check([0, 0x4000, 0x8000].includes(type) && !(attrs & 0x400), 'special');
    check(!(type === 0x4000 || (attrs & 16)) || dir, 'special');
    check(!dir || (!full && !crc));
    const extra = unicodeExtra(a.subarray(p + 46 + n, p + 46 + n + x), raw);
    check(offset + 30 <= start && u32(offset) === locSig);
    check(u16(offset + 6) === flags && u16(offset + 8) === method && u16(offset + 26) === n);
    const dataAt = offset + 30 + n + u16(offset + 28);
    check(dataAt + size <= start && equal(a.subarray(offset + 30, offset + 30 + n), raw));
    const local = unicodeExtra(a.subarray(offset + 30 + n, dataAt), raw);
    check(!extra || !local || extra === local);
    let name = extra || local;
    if ((flags & 0x800) || (!name && raw.every(v => v < 128))) {
      const declared = decode(raw, 'utf-8');
      if (declared !== null) {
        check(!name || name === declared);
        name = declared;
      }
    }
    if (name !== null) {
      check(name.endsWith('/') === dir);
      const decoded = utf.encode(name);
      const depth = pathBudget(decoded, textBytes += decoded.length);
      if (extra || local) segmentsSeen += depth;
      check(segmentsSeen <= 100000, 'limit');
    }
    const descriptor = !!(flags & 8);
    for (const [k, expected] of [[14, crc], [18, size], [22, full]]) {
      check(u32(offset + k) === expected || (descriptor && !u32(offset + k)));
    }
    entries.push({raw, name, dir, method, crc, full, offset, descriptor, stamp: u32(p + 12),
      data: a.subarray(dataAt, dataAt + size), dataEnd: dataAt + size});
    p += 46 + n + x + c;
  }
  check(p === end);
  const sorted = [...entries].sort((b, c) => b.offset - c.offset);
  check(sorted[0].offset === 0);
  sorted.forEach((e, i) => {
    const next = sorted[i + 1]?.offset ?? start;
    const gap = next - e.dataEnd;
    if (!e.descriptor) return check(gap === 0);
    check(gap === 12 || (gap === 16 && u32(e.dataEnd) === 0x08074b50));
    check(u32(next - 12) === e.crc && u32(next - 8) === e.data.length && u32(next - 4) === e.full);
  });
  return entries;
}

function header(entry, raw, offset, central, flags) {
  const h = new Uint8Array(central ? 46 : 30);
  const d = view(h);
  const short = (i, n) => d.setUint16(i, n, true), long = (i, n) => d.setUint32(i, n, true);
  const t = central ? 6 : 4;
  long(0, central ? cenSig : locSig);
  short(t, 20);
  short(t + 2, flags);
  short(t + 4, entry.method);
  long(t + 6, entry.stamp);
  long(t + 10, entry.crc);
  long(t + 14, entry.data.length);
  long(t + 18, entry.full);
  short(t + 22, raw.length);
  if (central) {
    short(4, 20);
    long(38, entry.dir ? 16 : 0);
    long(42, offset);
  }
  return h;
}

function pack(entries) {
  let offset = 0, size = 0, total = 0, segmentsSeen = 0;
  const parts = [], directory = [];
  for (const e of entries) {
    const raw = e.raw;
    segmentsSeen += pathBudget(raw, total += raw.length);
    check(segmentsSeen <= 100000, 'limit');
    parts.push(header(e, raw, offset, false, e.flags), raw, e.data);
    directory.push(header(e, raw, offset, true, e.flags), raw);
    offset += 30 + raw.length + e.data.length;
    size += 46 + raw.length;
  }
  check(offset + size + 22 <= MAX_BYTES, 'limit');
  const end = new Uint8Array(22);
  const d = view(end);
  d.setUint32(0, endSig, true);
  d.setUint16(8, entries.length, true);
  d.setUint16(10, entries.length, true);
  d.setUint32(12, size, true);
  d.setUint32(16, offset, true);
  return new Blob([...parts, ...directory, end], {type: 'application/zip'});
}

function writeZip(entries, names) {
  check(entries.length > 0 && entries.length === names.length && entries.length <= maxEntries);
  const items = entries.map((e, i) => {
    const name = names[i];
    check(typeof name === 'string' && e.dir === name.endsWith('/'), 'unsafe');
    pathBudget(utf.encode(name), 0);
    return {name, dir: e.dir};
  });
  check(!inspect(items).some(row => row.length), 'unsafe');
  return pack(entries.map((e, i) => ({...e, raw: utf.encode(names[i]), flags: 0x800})));
}




const maxFile=512*1024;
const maxZip=MAX_BYTES;
const utf8=new TextEncoder();
function packFiles(files,compress){
  const names=[],items=[];
  for(const file of files){
    const data=typeof file.data==='string'?utf8.encode(file.data):file.data;
    names.push(file.path);
    items.push({dir:false,method:compress?8:0,stamp:0x58210000,crc:crc32(data),
      full:data.length,data:compress?compress(data):data});
  }
  return writeZip(items,names);
}
async function inflate(e) {
  if(e.full>maxFile)throw inputError(lx("Each workflow must fit within 512 KB.","工作流文件过大，单份最多 512 KB。"));
  const out=new Uint8Array(e.full);
  if(e.method===0)out.set(e.data);
  else {
    const r=new Blob([e.data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    let at=0;
    try {
      while(true){
        const {value,done}=await r.read();
        if(done)break;
        if(at+value.length>out.length)throw inputError('size');
        out.set(value,at);at+=value.length;
      }
      if(at!==e.full)throw inputError('size');
    }catch {try{await r.cancel()}catch{} throw inputError(lx("Unable to unpack this workflow. Extract the ZIP first and select the folder.","无法解压工作流，请先手动解压后选择文件夹。"))}
  }
  if(crc32(out)!==e.crc)throw inputError(lx("The workflow checksum failed. Download the ZIP again or use the original folder.","ZIP 内的工作流校验失败，请重新下载或选择原文件夹。"));
  return out;
}
function unzip(data){
  try {
    const entries=readZip(data);
    const result=[];
    for(const e of entries){
      if(e.dir)continue;
      const path=e.name??new TextDecoder('utf-8',{fatal:true}).decode(e.raw);
      if(/[\\\0]/.test(path)||path.split('/').some(k=>!k||k==='..'||k==='.')||/^[a-z]:/i.test(path))throw inputError('unsafe');
      result.push({path,size:e.full,read:()=>inflate(e)});
    }
    return result;
  }catch {
    throw inputError(lx("Could not read this ZIP. Verify that it is intact and unencrypted, or extract a trusted copy first.","无法读取此 ZIP。请确认文件完好且未加密，也可以解压可信的压缩包后选择项目文件夹。"));
  }
}






const flat='.github/workflows/', groupDir='FlowFolder/groups/', mapPath='FlowFolder/map.json';
const LIMIT=300,totalBytes=12*1024*1024;
const decoder=new TextDecoder('utf-8',{fatal:true});
const key=s=>s.normalize('NFC').toLowerCase().toUpperCase().normalize('NFC');
const yamlFile=name=>/^.+\.ya?ml$/.test(name);
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
function validPart(name){
 return typeof name==='string'&&name.length>0&&name.trim()===name&&!name.includes('/')&&key(name)!=='.GIT'&&
   inspect([{name}])[0].length===0;
}
const sections=[];
function refreshSections() {
 sections.splice(0,sections.length,lx("Tests","测试检查"),lx("Builds","构建打包"),lx("Deployment","发布部署"),lx("Docs","文档网站"),lx("Security","安全扫描"),lx("Maintenance","项目维护"),lx("Other","其他任务"));
}
refreshSections();
const rules=[
 [4,/\b(codeql|security|vulnerabilit\w*|audit|gosec|snyk|trivy|zizmor|govulncheck|scorecard)\b|安全|漏洞/],
 [3,/\b(docs?|documentation|wiki|pages|website|mkdocs|storybook)\b|文档|网站/],
 [2,/\b(release\w*|deploy\w*|publish\w*|production|staging|distribute|rollout)\b|部署|发布/],
 [5,/\b(issues?|triage|stale|dependabot|renovate|label\w*|sync|maintenance|cleanup|cache|prune|backport|bump|copilot|dependenc\w*)\b|维护|清理|依赖/],
 [0,/\b(tests?|testing|ci|lint\w*|checks?|format|e2e|coverage|integration|validation|verify|analysis|acceptance|tsc|typecheck)\b|测试|检查|校验/],
 [1,/\b(build\w*|compile\w*|docker|image|package|bundle|binary|make|pack)\b|编译|打包|构建/]
];
function classify(file,title,events=[]){
 for(const str of [file.replace(/\.ya?ml$/i,''),title]){
   const s=String(str).toLowerCase().replace(/[_./-]+/g,' ');
   for(const [idx,pattern] of rules)if(pattern.test(s))return sections[idx];
 }
 if(events.includes('release'))return sections[2];
 if(events.some(x=>['issues','issue_comment','schedule'].includes(x)))return sections[5];
 return sections[6];
}
function parse(data,name){
 const m={title:name,events:[],refs:[],watches:[],errors:[],jobs:0};
 let doc;
 try {
   const text=decoder.decode(data);
   // No custom YAML tags or executable schema. Only inspect the fields needed here.
   doc=globalThis.jsyaml.load(text,{schema:globalThis.jsyaml.FAILSAFE_SCHEMA,maxDepth:80,maxAliasCount:100});
 }catch(e){
   const at=e.mark?lx("near line ","第 ")+(e.mark.line+1)+lx(""," 行附近"):lx("encoding or format","文件编码或格式");
   m.errors.push(lx("Could not parse YAML. Check ","无法解析 YAML，请检查")+at +lx('.','。'));return m;
 }
 if(!obj(doc)||!obj(doc.jobs)||!Object.keys(doc.jobs).length){
   m.errors.push(lx("Missing or unreadable jobs. Check the file.","缺少可识别的 jobs 任务列表，请核对文件。"));return m;
 }
 if(typeof doc.name==='string'&&doc.name.trim())m.title=doc.name.trim().slice(0,512);
 const on=doc.on;
 const events=typeof on==='string'?[on]:Array.isArray(on)?on:obj(on)?Object.keys(on):[];
 if(!events.length||events.some(e=>typeof e!=='string'||!e))m.errors.push(lx("No valid on trigger found.","没有识别到触发条件 on。"));
 else m.events=events;
 const watches=on?.workflow_run?.workflows;
 if(watches!=null){
   const list=Array.isArray(watches)?watches:[watches];
   if(list.every(s=>typeof s==='string'))m.watches=list;
   else m.errors.push(lx("Check the workflow_run names.","需要核对 workflow_run 的任务名。"));
 }
 const jobs=Object.values(doc.jobs);
 m.jobs=jobs.length;
 if(jobs.length>512){m.errors.push(lx("Too many jobs to check fully.","任务过多，无法完整检查。"));return m}
 for(const job of jobs){
   if(!obj(job)){m.errors.push(lx("A job has invalid settings.","有任务没有有效配置。"));continue}
   if('uses' in job){
     const v=job.uses;
     if(typeof v!=='string'||!v.trim()||v.includes('$'+'{{'))m.errors.push(lx("A workflow reference needs manual review.","有工作流引用无法静态判断。"));
     else if(v.startsWith('./'+flat)&&validPart(v.slice(flat.length+2))&&yamlFile(v))m.refs.push(v.slice(flat.length+2));
     else if(v.startsWith('.')||!v.includes('@')||!v.includes('/'+flat))m.errors.push(lx("Local links must use ./.github/workflows/filename.yml.","请核对本地引用，应写成 ./.github/workflows/文件名.yml。"));
   }else if(!Array.isArray(job.steps)||!job.steps.length)m.errors.push(lx("A job lacks steps or uses.","有任务缺少 steps 或 uses。"));
 }
 m.refs=[...new Set(m.refs)];
 m.errors=[...new Set(m.errors)];
 return m;
}
async function fingerprint(data){
 const hash=new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',data));
 return Array.from(hash,n=>n.toString(16).padStart(2,'0')).join('');
}
const must=(ok,reason)=>{if(!ok)throw inputError(reason)};
async function readItem(f){
 must((f.size??f.data?.length??0)<=maxFile,lx("Keep each workflow or map under 512 KB.","单份工作流或清单过大，请限制在 512 KB 内。"));
 const b=f.data??await f.read();
 must(b instanceof Uint8Array&&b.length<=maxFile,lx("File too large or unsupported.","文件过大或格式不支持。"));
 return b;
}
function parseMap(raw){
 let m;
 try{m=JSON.parse(decoder.decode(raw))}catch{}
 must(m?.version===1&&Array.isArray(m.entries)&&m.entries.length<=LIMIT&&m.entries.length,lx("Cannot read the group map. Check FlowFolder/map.json.","分组清单无法读取，请检查 FlowFolder/map.json。"));
 const names=new Set();
 for(const e of m.entries){
   must(validPart(e?.name)&&yamlFile(e.name)&&validPart(e.group)&&/^[a-f0-9]{64}$/.test(e.sha256)&&!names.has(key(e.name)),lx("Duplicate or invalid group map entries.","分组清单含有重复或无效记录。"));
   names.add(key(e.name));
 }
 return m;
}
function locate(files,loose){
 const roots=new Set();
 if(!loose)for(const f of files){
   const matched=/^(.*?)(?:\.github\/workflows\/.+\.ya?ml|FlowFolder\/map\.json|FlowFolder\/groups\/.+\.ya?ml)$/i.exec(f.path);
   if(matched&&(!matched[1]||matched[1].endsWith('/')))roots.add(matched[1]);
 }
 must(roots.size<=1,lx("Multiple projects found. Choose one folder.","找到了多个项目。请一次选择一个项目文件夹。"));
 const prefix=[...roots][0]??'';
 const bare=!roots.size&&!loose&&files.some(f=>/^workflows\/[^/]+\.ya?ml$/i.test(f.path));
 const list=[];
 for(const file of files){
   const orig=file.path;
   if(!orig.startsWith(prefix))continue;
   let path=orig.slice(prefix.length);
   if(!loose&&path===mapPath){list.push({file,path,role:'map'});continue}
   if(!/\.ya?ml$/i.test(path))continue;
   if(bare&&path.startsWith('workflows/'))path='.github/'+path;
   if(!loose&&!path.startsWith(flat)&&!path.startsWith(groupDir))continue;
   const role=loose?'loose':path.startsWith(flat)?'flat':'group';
   const name=path.split('/').at(-1);
   must(!/^[a-z]:/i.test(orig)&&!orig.includes('\\')&&orig.split('/').every(s=>s&&s!=='.'&&s!=='..'),lx("Unsafe path detected. Choose a different input.","输入含有不安全的路径，请重新选择。"));
   must(validPart(name)&&yamlFile(name),lx("Use valid filenames with lowercase .yml or .yaml extensions.","文件名不适用或后缀不是小写 .yml / .yaml，请先改名。"));
   if(role==='flat')must(path===flat+name,lx("GitHub cannot use subfolders here. Select the workflow files directly.","工作流目录中存在子目录。GitHub 无法直接使用，请改为多选其中的工作流文件。"));
   list.push({file,path,name,role});
 }
 must(list.length>0,lx("No workflows found. Choose a project containing .github/workflows or select .yml or .yaml files.","没有找到工作流。请选择含 .github/workflows 的项目，或直接选择 .yml 或 .yaml 文件。"));
 must(list.length<=LIMIT*2+1,lx("Too many files. Select up to 300 workflows.","文件过多。一次最多整理 300 个任务。"));
 return {prefix,list};
}

async function openProject(files,{loose=false,label='',demo=false}={}){
 const {prefix,list}=locate(files,loose);
 const maps=list.filter(f=>f.role==='map');
 must(maps.length<2,lx("Multiple group maps found. Choose one source.","发现多个分组清单，无法确定来源。"));
 const rawMap=maps.length?await readItem(maps[0].file):null;
 const mapping=rawMap?parseMap(rawMap):{entries:[]};
 const entries=mapping.entries;
 must(list.length<=LIMIT+maps.length+entries.length,lx("Select at most 300 workflows.","一次最多整理 300 个工作流。"));
 const sides=[];
 let total=0;
 for(const f of list){
   if(f.role==='map')continue;
   const data=await readItem(f.file);
   total+=data.length;
   must(total<=totalBytes*(rawMap?2:1),lx("Workflow contents exceed 12 MB. Try a smaller batch.","工作流内容合计过大。一次最多处理 12 MB。"));
   sides.push({path:f.path,name:f.name,role:f.role,data,meta:parse(data,f.name)});
 }
 const rows=[];
 function add(parts,entry){
   const a=parts[0];
   const differ=!!entry&&(parts.length<2||parts.some(s=>s.hash!==a.hash));
   const changed=!!entry&&(differ||a.hash!==entry.sha256);
   const group=entry?.group??classify(a.name,a.meta.title,a.meta.events);
   rows.push({id:rows.length,sides:parts,target:a.name,original:a.name,group,choice:differ?-1:0,
     fixed:!!entry||a.role==='flat'||/^copilot-(setup-steps|code-review)\.yml$/i.test(a.name),
     managed:!!entry,changed,diverged:differ,base:entry?.sha256,meta:a.meta,issues:[]});
 }
 const used=new Set();
 if(rawMap){
   const byPath=new Map(sides.map(s=>[s.path,s]));
   must(byPath.size===sides.length,lx("Multiple files share the same path. Check the source.","资料有同路径重名。请先确认来源。"));
   for(const e of entries){
     const parts=[byPath.get(flat+e.name),byPath.get(groupDir+e.group+'/'+e.name)].filter(Boolean);
     must(parts.length,lx("Both copies of ","清单中的 ")+e.name+lx(" are missing. Reopen the full export."," 两份都缺失，请用完整副本重新打开。"));
     for(const s of parts){s.hash=await fingerprint(s.data);used.add(s)}
     add(parts,e);
   }
 }
 for(const s of sides){
   if(used.has(s))continue;
   must(s.role!=='group',lx("The group differs from the map. Select the project folder with its original map.","分组与清单不一致。请重新选择带有原始清单的 project 文件夹。"));
   add([s]);
 }
 must(rows.length>=1&&rows.length<=LIMIT,lx("Select between 1 and 300 workflows.","一次可整理 1 至 300 个工作流。"));
 const project={label:label||prefix.split('/').filter(Boolean).at(-1)||lx("Local workflows","本地工作流"),rows,rawMap,demo:demo||mapping.demo===true};
 review(project);
 return project;
}
function review(project){
 const {rows}=project;
 const targets=new Map(),titles=new Map(),groups=new Map(),byName=new Map(),edges=new Map();
 for(const r of rows){
   const side=r.sides[r.choice];
   r.meta=(side??r.sides[0]).meta;
   r.issues=side?[...r.meta.errors]:[r.sides.length===2?lx("Copies differ. Choose which version to use.","两份内容不一致，请选择要采用的版本。"):lx("A copy is missing. Confirm whether to keep the remaining file.","一个版本缺失，请确认是否保留剩下的一份。")];
   if(!validPart(r.target)||!yamlFile(r.target))r.issues.push(lx("Use a valid .yml or .yaml filename.","请输入有效的 .yml 或 .yaml 文件名。"));
   if(r.fixed&&r.target!==r.original)r.issues.push(lx("Existing workflows and special files must keep their original names.","原有任务及专用文件需要保留原文件名。"));
   if(r.target!==r.original&&/^copilot-(setup-steps|code-review)\.yml$/i.test(r.target))r.issues.push(lx("Reserved workflow name. Choose another.","这是专用任务名，请另选名称。"));
   if(!validPart(r.group))r.issues.push(lx("Choose another folder name.","请更换文件夹名称。"));
   for(const [map,k] of [[targets,key(r.target)],[groups,key(r.group)],[titles,r.meta.title]]){
     if(!map.has(k))map.set(k,[]);
     map.get(k).push(r);
   }
   byName.set(r.target,r);
 }
 for(const items of targets.values())if(items.length>1)for(const r of items)r.issues.push(lx("Files with this name would overwrite each other.","文件名重合，放在同一目录会相互覆盖。"));
 for(const items of groups.values())if(new Set(items.map(r=>r.group)).size>1)for(const r of items)r.issues.push(lx("Group names differ only by case or character form. Use one spelling.","分组名称仅大小写或字符形式不同，请使用统一写法。"));
 for(const r of rows){
   const refs=[];
   for(const ref of r.meta.refs){
     const to=byName.get(ref);
     if(!to)r.issues.push(lx("Missing workflow ","缺少引用的工作流 ")+ref+lx(". Import the full project.","，请导入完整项目。"));
     else {
       refs.push(to);
       if(!to.meta.events.includes('workflow_call'))r.issues.push(ref+lx(" does not declare workflow_call."," 没有声明可被其他任务调用。"));
     }
   }
   for(const name of r.meta.watches)if(titles.get(name)?.length!==1)r.issues.push(lx("Trigger “","触发来源 “")+name+lx("” is missing or ambiguous.","” 缺失或同名，无法确定。"));
   edges.set(r,refs);
 }
 const seen=new Set(),stack=[];
 function visit(r){
   const cycle=stack.indexOf(r);
   if(cycle>=0){for(const c of stack.slice(cycle))if(!c.issues.includes(lx("Circular workflow calls detected.","任务之间存在循环调用。")))c.issues.push(lx("Circular workflow calls detected.","任务之间存在循环调用。"));return}
   if(seen.has(r))return;
   seen.add(r);stack.push(r);
   for(const next of edges.get(r))visit(next);
   stack.pop();
 }
 rows.forEach(visit);
 return rows.filter(r=>r.issues.length).length;
}
function literalMD(s){
 const n=1+Math.max(0,...[...s.matchAll(/\x60+/g)].map(m=>m[0].length));
 const quote='\x60'.repeat(n);
 return quote+' '+s+' '+quote;
}
function summary(p){
 review(p);
 return [lx("# FlowFolder · Workflow list","# FlowFolder · 任务清单"),'',...p.rows.map(r=>'- '+literalMD(r.group)+' / '+literalMD(r.target)+(r.issues.length?lx(" (review)","（需核对）"):'')),''].join('\n');
}
async function archive(p){
 must(!review(p),lx("Review flagged workflows first.","请先核对所有标记的工作流。"));
 const files=[],entries=[],originals=[],rollback=[];
 const put=(path,data)=>files.push({path,data});
 const list=summary(p);
 let total=0;
 // Capture every choice before the first await, so a UI change cannot mix two versions.
 const snapshot=p.rows.map(r=>({name:r.target,group:r.group,chosen:r.sides[r.choice],sides:r.sides}));
 for(const {name,group,chosen,sides} of snapshot){
   total+=chosen.data.length;
   must(total<=totalBytes,lx("Selection too large. Work in batches.","选中内容过大，请分批处理。"));
   put('project/'+flat+name,chosen.data);
   put('project/'+groupDir+group+'/'+name,chosen.data);
   entries.push({name,group,sha256:await fingerprint(chosen.data)});
   for(const original of sides){
     const backup=String(originals.length+1).padStart(3,'0')+'/'+original.name;
     put('backup/'+backup,original.data);
     rollback.push({path:original.role==='loose'?backup:original.path,data:original.data});
     originals.push({from:original.path,backup});
   }
 }
 if(p.rawMap){
   put('backup/previous-map.json',p.rawMap);
   rollback.push({path:mapPath,data:p.rawMap});
 }
 put(lx("Originals.zip","恢复原件.zip"),new Uint8Array(await packFiles(rollback).arrayBuffer()));
 put('backup/index.json',JSON.stringify(originals,null,2));
 put('project/'+mapPath,JSON.stringify({version:1,demo:p.demo,entries},null,2));
 put(lx("Workflows.md","任务清单.md"),list);
 put(lx("Readme.txt","使用说明.txt"),(p.demo?lx("Example data. Keep out of real repositories.\r\n","当前为练习数据，不要直接提交到真实仓库。\r\n"):'')+instructions());
 return packFiles(files);
}
const instructions=()=>lx("This export contains workflow copies. It leaves your project untouched.\r\n","这是工作流副本，不包含整个项目。原项目没有被写入。\r\n")+
 lx("Extract Originals.zip to an empty folder. Loose files use numbered directories.\r\n","恢复原件.zip 可解压到空文件夹查看本次导入前的工作流。多选零散文件时按编号隔开同名文件。\r\n")+
 lx("project/FlowFolder/groups holds grouped files. project/.github/workflows holds the flat layout.\r\n","project/FlowFolder/groups 是按文件夹整理的副本。project/.github/workflows 是供 GitHub 读取的单层副本。\r\n")+
 lx("Reopen the ZIP or its project folder to compare edits and choose which version to keep. Retain map.json.\r\n","下次打开此 ZIP 或选择解压后的 project 目录。修改任一版本后，重新导入，对照差异，选择要保留的一份，再导出新包。请保留 map.json。\r\n")+
 lx("For recovery, backup/index.json maps original paths (from) to backup names (backup). Numbered directories preserve original bytes. The prior map, if any, is in previous-map.json.\r\n","需要还原时，backup/index.json 记录原位置 from 和备份 backup，编号目录内是原始字节。原分组清单如存在则在 previous-map.json。\r\n")+
 lx("Review changes on a separate branch. Keep the full ZIP outside your repository. Commit only trusted workflows you have permission to run.\r\n","应用到真实仓库前请在单独分支检查差异。不要把整个导出包提交到仓库。只有在确认内容可信且获准运行后才提交工作流。\r\n");


// Synthetic workflows. Never imported automatically, never executed by FlowFolder.
function examples(clash=false){
 const lines=[
 ['test.yml',lx("Automated tests","自动化测试"),'[push, pull_request]'],
 ['lint.yml',lx("Check formatting","代码格式检查"),'pull_request'],
 ['build-desktop.yml',lx("Build desktop app","打包桌面程序"),'workflow_dispatch'],
 ['docker-build.yml',lx("Build image","构建镜像"),'workflow_call'],
 ['release.yml',lx("Publish release","发布正式版本"),'workflow_dispatch','docker-build.yml'],
 ['deploy-preview.yml',lx("Deploy preview","部署预览版"),'pull_request'],
 ['docs.yml',lx("Update help","更新帮助文档"),'push'],
 ['codeql.yml',lx("Security","安全扫描"),'pull_request'],
 ['dependency-audit.yml',lx("Audit dependencies","依赖检查"),'workflow_dispatch'],
 ['issue-triage.yml',lx("Triage feedback","整理用户反馈"),'issues'],
 ['cleanup.yml',lx("Clean caches","清理旧缓存"),'workflow_dispatch'],
 ['translate.yml',lx("Sync translations","同步翻译"),'workflow_dispatch']
 ];
 if(clash){
   lines.length=4;
   lines[0][0]='web/test.yml';
   lines.push(['mobile/test.yml',lx("Mobile tests","移动端测试"),'push']);
 }
 return lines.map(([path,title,on,call])=>{
  const yaml=lx("# FlowFolder local example. Keep out of real projects.\nname: ","# FlowFolder 本地演示，请勿直接发布\nname: ")+title+'\non: '+on+'\njobs:\n  demo:\n'+
    (call?'    uses: ./.github/workflows/'+call+'\n':'    runs-on: ubuntu-latest\n    steps:\n      - run: echo "FlowFolder demo"\n');
  return {path,data:new TextEncoder().encode(yaml)};
 });
}

// Original 24px line icons
const shapes={
branch:'M6 8v8M6 14c0-5 12 1 12-6M9 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M9 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
open:'M3 19V5q0-1 1-1h6l3 3h7v3M3 19l3-8h16l-3 9H3z',
folders:'M2 14V4h7l2 2h7v2M6 20V9h6l2 2h8v9Z',
alert:'M12 3q1-1 2 1l8 15q0 2-2 2H4q-2 0-2-2L10 4q1-2 2-1ZM12 9v5m0 3h.01',
lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
back:'m10 5-7 7 7 7M3 12h18',
archive:'M3 3h18v5H3zM5 8v13h14V8M10 12h4',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
plus:'M4 12h16m-8-8v16',
search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0Zm-2 5 6 6',
move:'M21 11V7H12L9 4H3v16h11M13 16h9m-4-4 4 4-4 4',
folder:'M3 5h7l3 3h8v12H3z',
ok:'m5 12 5 5L20 6',

help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 0 1 6 0c0 2.6-3 2.5-3 5M12 17h.01',
moon:'M20.8 14a9 9 0 0 1-11-11 9.2 9.2 0 1 0 11 11Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',
upload:'M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6',
download:'M12 3v13m-5-5 5 5 5-5M4 15v6h16v-6',
arrow:'M4 12h16m-7-7 7 7-7 7',
spark:'M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6M19 17v4m-2-2h4',
shield:'M12 2q4 3 9 3 0 13-9 17Q3 18 3 5q5 0 9-3ZM8 12l3 3 5-6',
left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',close:'M5 5l14 14M19 5 5 19'
};
function icon(name){
 if(!shapes[name])throw new Error(name);
 return '<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[name]+'"/></svg>';
}

;(()=>{






const $=id=>document.getElementById(id);
const dlg=$('modal'), body=$('body'), actions=$('buttons');
let current=null, filter='',page=0,selected=new Set(),extra=[],history=[],demo=false;
let timer, busy=false, dark=matchMedia('(prefers-color-scheme:dark)').matches;
const per=12;
const colors=['#486cd9','#8958c1','#118367','#ae7221','#b64672','#297399','#637088'];
const triggers=()=>({push:lx("Push","推送代码"),pull_request:lx("Pull request","合并请求"),workflow_dispatch:lx("Manual","手动运行"),workflow_call:lx("Called by another workflow","被其他任务调用"),schedule:lx("Schedule","定时"),workflow_run:lx("After a workflow","其他任务完成"),issues:lx("Issue update","议题变动"),release:lx("Release","发布版本"),issue_comment:lx("New comment","新增评论"),pull_request_target:lx("Pull request update","合并请求更新")});
const unique=a=>[...new Set(a)];
function el(tag,text,cls,parent=body){
 const n=document.createElement(tag);
 if(text!=null)n.textContent=text;
 if(cls)n.className=cls;
 parent.append(n);return n;
}
function svg(n,name){
 const span=document.createElement('span');
 span.innerHTML=icon(name);
 n.prepend(span.firstChild);return n;
}
function button(parent,text,cls,fn,id){
 const b=el('button',text,cls,parent);b.onclick=fn;if(id)b.id=id;return b;
}
function paint(node,name){
 node.style.setProperty('--color',colors[sections.indexOf(name)]||'#6573ce');
}
function showTheme(){
 document.documentElement.dataset.theme=dark?'dark':'light';
 $('theme').innerHTML=icon(dark?'sun':'moon');
 $('theme').title=dark?lx("Use light theme","切换到浅色"):lx("Use dark theme","切换到深色");
 $('theme').setAttribute('aria-label',$('theme').title);
}
lxInstall(()=>{
 refreshSections();
 showTheme();
 notice();
 if(current){
   for(const row of current.rows)for(const side of row.sides) {
     if(side.meta.errors.length)side.meta=parse(side.data,side.name);
   }
   render();
 }
});
$('theme').onclick=()=>{dark=!dark;showTheme()};showTheme();

function notice(msg='',error=false){
 clearTimeout(timer);$('notice').textContent=msg;$('notice').className=error?'error':'';
 if(msg&&!busy)timer=setTimeout(()=>notice(),error?10000:3800);
}
function message(e){
 const s=String(e.message||'');
 return e.flowFolderInput?s:lx("Could not read these files. Check the input or select the workflow files directly.","无法处理这些文件。请检查文件是否完整，或直接多选工作流文件。");
}
function close(){if(!busy)dlg.close()}
$('close').onclick=close;
dlg.oncancel=e=>{if(busy)e.preventDefault()};
function modal(title,done=lx("Close","关闭")){
 body.replaceChildren();actions.replaceChildren();$('dialogError').textContent='';
 $('modalTitle').textContent=title;
 if(done)button(actions,done,'outline',close);
 dlg.showModal();body.scrollTop=0;
}
const error=s=>{$('dialogError').textContent=s};
function inputField(id,label,value){
 el('label',label).htmlFor=id;
 const n=el('input');n.id=id;n.value=value;n.autocomplete='off';n.spellcheck=false;return n;
}
function save(data,file,type){
 const a=document.createElement('a');
 const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));
 a.download=file;a.href=u;a.click();setTimeout(()=>URL.revokeObjectURL(u),45000);
}
const folderNames=()=>unique([...current.rows.map(r=>r.group),...extra]);
const counts=()=>current.rows.filter(r=>r.issues.length).length;
const events=r=>r.meta.events.map(k=>Object.hasOwn(triggers(),k)?triggers()[k]:k).join(lx(', ','、'))||lx("Unknown","未识别");
function matches(r){
 const s=$('query').value.toLowerCase().trim();
 return (!filter||(filter==='!'?r.issues.length:r.group===filter))&&
 [r.target,r.meta.title,r.group,events(r),...r.meta.events].some(f=>f.toLowerCase().includes(s));
}
const visible=()=>current.rows.filter(matches);
function applyFilter(value){
 filter=value;page=0;selected.clear();$('query').value='';render();
}
function controls(){
 const list=visible();
 $('checkAll').checked=!!list.length&&list.every(r=>selected.has(r.id));
 $('checkAll').indeterminate=selected.size>0&&!$('checkAll').checked;
 $('checkAll').disabled=!list.length;
 $('move').disabled=!selected.size;
 $('picked').textContent=selected.size?lx("Selected ","已选择 ")+selected.size+lx(" items"," 项"):lx("Showing ","共 ")+list.length+lx(" items"," 项");
 $('move').lastElementChild.textContent=selected.size?lx("Move ","移动 ")+selected.size+lx(" items"," 项"):lx("Move to group","移动分组");
 $('deselect').hidden=!selected.size;
}
function table(){
 const list=visible();
 const num=Math.ceil(list.length/per);
 page=Math.max(0,Math.min(page,num-1));
 $('rows').replaceChildren();
 $('total').textContent=lx("Workflow (","任务名称 (")+list.length+')';
 $('empty').hidden=!!list.length;
 for(const r of list.slice(page*per,(page+1)*per)){
   const row=el('div',null,'task grid',$('rows'));
   const c=el('input',null,null,row);c.type='checkbox';c.checked=selected.has(r.id);c.setAttribute('aria-label',lx("Select ","选择 ")+r.target);
   c.onchange=()=>{if(c.checked)selected.add(r.id);else selected.delete(r.id);controls()};
   const b=button(row,r.meta.title,'title',()=>details(r));
   b.setAttribute('aria-haspopup','dialog');
   el('small',r.target,null,b);
   el('span',events(r),'events',row);
   const g=svg(button(row,r.group,'group',()=>groupDialog([r])),'folder');
   g.title=lx("Move to a different group","移动到其他分组");g.setAttribute('aria-label',lx("Change the group for ","更改 ")+r.target+lx(". Current group is "," 的分组，当前为")+r.group);paint(g,r.group);
   const bad=!!r.issues.length;
   const btn=svg(button(row,bad?lx("Review","核对"):r.changed?lx("Chosen","已选"):lx("OK","通过"),'status'+(bad?' bad':''),()=>details(r)),bad?'alert':'ok');
   btn.title=r.issues.join('\n')||lx("Basic checks passed. View details.","通过基础检查，点击查看详情");
   btn.setAttribute('aria-label',r.target+' · '+btn.textContent);
 }
 $('page').textContent=(page+1)+' / '+num;
 $('pager').hidden=num<=1;
 $('prev').disabled=!page;$('next').disabled=page>=num-1;
 controls();
}
function render(){
 const n=review(current),names=folderNames();
 if((filter==='!'&&!n)||(filter&&filter!=='!'&&!names.includes(filter)))filter='';
 $('project').textContent=current.label;
 $('stats').textContent=current.rows.length+lx(" workflows · "," 个任务　·　")+unique(current.rows.map(r=>r.group)).length+lx(" groups · "," 个分组　·　")+(n?n+lx(" to review"," 项需核对"):lx("Basic checks passed","基础检查通过"));
 $('warning').textContent=lx("Review ","还有 ")+n+lx(" workflows before export. Select each name for details."," 个任务需要确认。点任务名称查看原因，处理后才能导出。");
 $('alert').hidden=!n;
 $('export').disabled=n>0;
 $('undo').disabled=!history.length;
 $('all').lastElementChild.textContent=current.rows.length;
 $('all').setAttribute('aria-pressed',filter==='');
 $('folders').replaceChildren();
 for(const name of names){
   const f=svg(button($('folders'),name,'filter',()=>applyFilter(name)),'folder');
   paint(f,name);
   f.setAttribute('aria-pressed',filter===name);
   el('span',current.rows.filter(r=>r.group===name).length,null,f);
 }
 table();
}
function store(){
 history.push({rows:current.rows.map(r=>[r.group,r.target,r.choice]),extra:extra.slice()});
 if(history.length>40)history.shift();
}
function changed(msg){
 close();selected.clear();page=0;filter='';$('query').value='';render();notice(msg);
}
$('undo').onclick=()=>{
 const old=history.pop();if(!old)return;
 current.rows.forEach((r,i)=>{[r.group,r.target,r.choice]=old.rows[i]});
 extra=old.extra;changed(lx("Last change undone.","已撤销上一步。"));
};
$('query').oninput=()=>{page=0;selected.clear();table()};
$('all').onclick=$('reset').onclick=()=>applyFilter('');
$('issues').onclick=()=>applyFilter('!');
$('checkAll').onchange=e=>{selected=new Set(e.target.checked?visible().map(r=>r.id):[]);table()};
$('deselect').onclick=()=>{selected.clear();table()};
$('next').onclick=()=>{page++;table()};
$('prev').onclick=()=>{page--;table()};
function groupDialog(rows){
 modal(rows.length?lx("Move to group","移动到分组"):lx("New group","新建分组"),lx("Cancel","取消"));
 if(rows.length){
   el('p',rows.length===1?rows[0].target:lx("Selected ","已选择 ")+rows.length+lx(" workflows"," 个任务"));
   el('label',lx("Existing group","已有分组")).htmlFor='existing';
   const sel=el('select');sel.id='existing';
   for(const n of unique([...folderNames(),...sections]))sel.add(new Option(n,n));
   sel.value=rows[0].group;
 }
 const field=inputField('folderName',rows.length?lx("Or enter a new group","或输入新分组名称"):lx("Group name","分组名称"),'');
 field.placeholder=lx("For example, Desktop","例如，Windows 版");
 el('p',rows.length?lx("A new group name overrides the selection. Filenames stay the same.","填写新名称时，以新名称为准。任务文件名不变。"):lx("Create a group, then use Move to group. Empty groups are excluded from exports.","先建分组，再通过“移动分组”放入任务。空分组不导出。"));
 function apply(){
   const g=field.value.trim()||$('existing')?.value;
   if(!validPart(g)||g.length>60||g==='!')return error(lx("Use 1–60 characters without slashes, reserved names or special symbols.","请填写 1 至 60 个字符，避免斜杠、保留名或特殊符号。"));
   const same=folderNames().find(s=>s.normalize('NFC').toUpperCase()===g.normalize('NFC').toUpperCase());
   if(same&&(!rows.length||same!==g))return error(lx("Similar group “","已有相近分组 “")+same+lx("” found. Use the existing spelling.","”，请使用同一个名称。"));
   store();
   if(rows.length)for(const r of rows)r.group=g;else extra.push(g);
   changed(rows.length?lx("Moved to “","已移动到“")+g+lx("”. You can undo this.","”，可撤销。"):lx("Created “","已创建“")+g +lx('”.','”。'));
 }
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)apply()};
 button(actions,rows.length?lx("Move","确认移动"):lx("Create group","创建分组"),'primary',apply,'applyGroup');
 if(!rows.length)field.focus();
}
$('move').onclick=()=>groupDialog(current.rows.filter(r=>selected.has(r.id)));
$('newFolder').onclick=()=>groupDialog([]);
function previewSide(side,title,open=false){
 const d=el('details');d.open=open;el('summary',title,null,d);
 try{
  const src=new TextDecoder('utf-8',{fatal:true}).decode(side.data);
  const pre=el('pre',src,null,d);pre.tabIndex=0;
 }catch{el('p',lx("Unable to display this file as UTF-8. Check its encoding.","无法按 UTF-8 显示。请检查文件编码。"),null,d)}
}
function details(r){
 modal(lx("Workflow details","任务详情"));
 el('h3',r.meta.title);
 el('p',lx("File · ","文件　")+r.target);
 el('p',lx("Triggers · ","触发　")+events(r)+'　·　'+r.meta.jobs+lx(" jobs"," 个作业"));
 el('p',lx("Group · ","分组　")+r.group);
 if(r.meta.refs.length)el('p',lx("Local calls · ","本地调用　")+r.meta.refs.join(lx(', ','、')));
 if(r.meta.watches.length)el('p',lx("Watches · ","监听任务　")+r.meta.watches.join(lx(', ','、')));
 const inbound=current.rows.filter(x=>x.meta.refs.includes(r.target));
 if(inbound.length)el('p',lx("Called by · ","被以下任务调用　")+inbound.map(x=>x.target).join(lx(', ','、')));
 for(const problem of r.issues)el('p',problem,'problem');
 if(r.diverged){
    el('h3',lx("Compare versions","核对两个版本"));
    el('p',lx("Expand the files below and choose a version. Both originals stay in the backup.","打开下方内容对照，再选要导出的版本。原始副本都会留在备份中。"));
    for(const [idx,s] of r.sides.entries()){
      const label=s.role==='flat'?lx("GitHub copy","GitHub 版"):lx("Grouped copy","分组版");
      const tag=s.hash===r.base?lx("Unchanged","与上次一致"):lx("Modified","已修改");
      previewSide(s,label+' · '+tag+lx(" · Show contents"," · 展开内容"));
      const b=button(body,lx("Use ","采用")+label,'outline selectSide',()=>{
        store();r.choice=idx;changed(lx("Selected ","已采用")+label+lx(". We will check again before export.","，导出前会再次核对。"));
      });
      b.dataset.side=s.role;b.setAttribute('aria-pressed',r.choice===idx);
    }
 }else{
    if(!r.fixed){
     const field=inputField('filename',lx("Name of the exported copy","导出文件名（仅影响副本）"),r.target);
     el('p',lx("Keep .yml or .yaml. External references will not change automatically.","请保留 .yml 或 .yaml 后缀。外部引用不会自动更改。"));
     const apply=()=>{
      const name=field.value.trim();
      if(!validPart(name)||!/^.+\.ya?ml$/.test(name))return error(lx("Enter a valid filename such as web-test.yml.","请填写有效的文件名，例如 web-test.yml。"));
      if(current.rows.some(x=>x!==r&&x.target.normalize('NFC').toUpperCase()===name.normalize('NFC').toUpperCase()))return error(lx("This name is taken. Choose another.","这个文件名已经被使用，请换一个。"));
      store();r.target=name;changed(lx("Export name updated. Original kept.","已设置导出文件名，原件不变。"));
     };
     field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)apply()};
     button(actions,lx("Apply name","应用文件名"),'primary',apply,'applyName');
    }
    el('h3',lx("Export locations","导出位置"));
    el('p',lx("GitHub copy · .github/workflows/","GitHub 版　.github/workflows/")+r.target);
    el('p',lx("Grouped copy · FlowFolder/groups/","分组版　FlowFolder/groups/")+r.group+'/'+r.target);
    if(r.changed)el('p',lx("Both copies agree and differ from the previous record.","两侧内容一致，和上次记录相比已有更新。"));
    const s=r.sides[0];
    previewSide(s,lx("View source · ","查看原文 · ")+s.path);
 }
}
$('list').onclick=()=>{
 save('\uFEFF'+summary(current),lx("FlowFolder-list.md","FlowFolder-清单.md"),'text/markdown;charset=utf-8');
 notice(lx("List download requested.","已请求保存分组和文件名清单。"));
};
$('export').onclick=()=>{
 if(review(current))return render();
 modal(lx("Export ZIP","导出整理包"),lx("Cancel","取消"));
 el('p',lx("Save copies of ","将导出 ")+current.rows.length+lx(" workflows. Extract the ZIP first. Your project stays intact."," 个工作流的副本。下载后请先解压，原项目保持不变。"));
 if(demo)el('p',lx("Practice data. Keep this example out of real projects.","这是练习数据，仅用于体验，请勿提交到真实项目。"),'problem');
 el('h3',lx("Grouped copies","按分组查看"));
 el('p',lx("project/FlowFolder/groups holds your groups. The map records their locations.","project/FlowFolder/groups　按照你选的分组存放，清单记录对应关系。"));
 el('h3',lx("GitHub layout","供 GitHub 读取"));
 el('p',lx("project/.github/workflows holds every file at one level. Review before committing. Nothing syncs automatically.","project/.github/workflows　所有工作流放在同一层。提交前请先人工检查，不会自动同步到 GitHub。"));
 el('h3',lx("Restore originals","恢复整理前的版本"));
 el('p',lx("Extract Originals.zip to an empty folder. Loose files use numbered subfolders. Keep the original backup.","恢复原件.zip　解压到空文件夹即可查看本次导入前的工作流。零散文件按编号保存。请保留最初的备份。"));
 el('p',lx("Includes full workflow text. Check for secrets before sharing. Reopen this ZIP to continue.","压缩包内含工作流全文，请先确认没有需要保密的配置。下次可直接重新打开下载的 ZIP。"),'problem');
 const b=button(actions,lx("Download ZIP","下载 ZIP"),'primary',async()=>{
    b.disabled=true;busy=true;b.textContent=lx("Packing…","正在打包…");
    try{
       const data=await archive(current);
       save(data,'FlowFolder-'+(demo?lx("Example-","示例-"):'')+Date.now()+'.zip');dlg.close();
       notice(lx("Look for the ZIP in your browser downloads.","已请求下载整理包。可在浏览器的下载列表中找到 ZIP 文件。"));
    }catch(e){error(message(e))}
    finally{busy=false;b.disabled=false;b.textContent=lx("Download ZIP","下载 ZIP")}
 },'build');
};
$('home').onclick=()=>{
 if(busy)return;
 $('board').hidden=true;$('start').hidden=false;$('resume').hidden=false;notice();
 $('choose').focus();
};
function enter(){
 $('start').hidden=true;$('board').hidden=false;notice();render();
 $('project').focus({preventScroll:true});window.scrollTo(0,0);
}
$('resume').onclick=enter;
async function load(loader,options={},practice=false){
 if(busy||dlg.open)return;
 busy=true;notice(lx("Reading workflows locally…","正在本机读取任务…"));
 try{
   const result=await openProject(await loader(),{...options,demo:practice});
   current=result;filter='';page=0;selected.clear();history=[];extra=[];demo=result.demo;
   $('query').value='';enter();
 }catch(e){busy=false;notice(message(e),true)}
 finally{busy=false}
}
$('sample').onclick=()=>load(()=>examples(false),{loose:true,label:lx("Example · Starbridge","示例 · 星桥应用")},true);
$('conflict').onclick=()=>load(()=>examples(true),{loose:true,label:lx("Example · Duplicate names","示例 · 同名文件")},true);
function fileItem(file,path=file.webkitRelativePath||file.name){
 return {path,size:file.size,read:async()=>new Uint8Array(await file.arrayBuffer())};
}
async function fromFiles(items,folder=false){
 if(!items.length)return notice(lx("The folder is empty or inaccessible.","文件夹为空，或浏览器未读取到文件。"),true);
 const zip=items.find(s=>/\.zip$/i.test(s.path));
 if(!folder&&zip){
  if(items.length!==1)return notice(lx("Open one ZIP file at a time.","一次请只打开一个 ZIP 文件。"),true);
  return load(async()=>{
   if(zip.size>maxZip)throw inputError(lx("ZIP exceeds 128 MB. Extract it first, then choose the project folder.","压缩包超过 128 MB。请解压后选择项目文件夹。"));
   return unzip(await zip.read());
  },{label:zip.path.split('/').at(-1).slice(0,-4)});
 }
 return load(()=>items,{loose:!folder,label:folder?items[0].path.split('/')[0]:lx("Selected workflows","已选工作流")});
}
for(const [id,target] of [['choose','folder'],['pick','files']]){
 $(id).onclick=()=>{if(!busy)$(target).click()};
 $(target).onchange=async e=>{
   const files=Array.from(e.target.files,f=>fileItem(f));e.target.value='';
   await fromFiles(files,target==='folder');
 };
}
async function droppedFolder(root){
 const result=[];
 async function visit(entry,base,depth){
   if(depth>6)return;
   if(entry.isFile){
     if(!/\.ya?ml$|^map\.json$/i.test(entry.name))return;
     const f=await new Promise((resolve,reject)=>entry.file(resolve,reject));
     result.push(fileItem(f,base+entry.name));
     return;
   }
   if(!entry.isDirectory)return;
   const reader=entry.createReader();
   for(;;){
     const children=await new Promise((resolve,reject)=>reader.readEntries(resolve,reject));
     if(!children.length)break;
     for(const child of children){
       if(!depth&&entry.name!=='workflows'&&!['.github','FlowFolder'].includes(child.name))continue;
       if(entry.name==='.github'&&child.name!=='workflows')continue;
       if(entry.name==='FlowFolder'&&depth===1&&!['groups','map.json'].includes(child.name))continue;
       await visit(child,base+entry.name+'/',depth+1);
     }
   }
 }
 await visit(root,'',0);return result;
}
document.addEventListener('dragover',e=>{
 e.preventDefault();if(!$('start').hidden)document.body.classList.add('drag');
});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('drag')});
document.addEventListener('drop',async e=>{
 e.preventDefault();document.body.classList.remove('drag');
 if(dlg.open||busy)return;
 if($('start').hidden)return notice(lx("Return home before choosing another project.","请先返回首页，再选择另一个项目。"),true);
 const entries=Array.from(e.dataTransfer.items,s=>s.webkitGetAsEntry?.()).filter(Boolean);
 try{
   if(entries.some(entry=>entry.isDirectory)){
     if(entries.length!==1)return notice(lx("Choose one project folder at a time.","一次请选择一个项目文件夹。"),true);
     await fromFiles(await droppedFolder(entries[0]),true);
   }else await fromFiles(Array.from(e.dataTransfer.files,f=>fileItem(f)));
 }catch{notice(lx("Cannot read the dropped folder. Try Choose a folder.","无法读取拖入的文件夹，请点击“选择项目文件夹”。"),true)}
});
$('help').onclick=()=>{
 modal(lx("Help","使用帮助"));
 for(const [h,p] of [
  [lx("1. Open a project","1. 选择项目"),lx("Try an example, open a source ZIP, choose a folder containing .github/workflows or select individual .yml and .yaml files. Keep your original project.","先用示例练习，或打开 GitHub 下载的源码 ZIP，或选含有 .github/workflows 的项目文件夹。也可多选 .yml 或 .yaml 文件。不要只选分组版去替换原项目。")],
  [lx("2. Organize workflows","2. 调整分组"),lx("The suggested groups use filenames, names and triggers. Choose a group to move one workflow, or select several to move them together. Undo reverses a change. Empty groups are skipped.","自动分组主要参考文件名、任务名称和触发条件。点分组名称移动任务。多选后可批量移动，点“撤销”可回退。空分组不会导出。")],
  [lx("3. Save a copy","3. 下载副本"),lx("The ZIP contains originals, grouped copies and a flat layout. Reopen the ZIP or the extracted project folder later. Review differences after editing a copy.","导出整理包会保留原件、分组版和 GitHub 版。以后可重新导入 ZIP 或解压后的 project 文件夹。修改一侧后需重新核对。")],
  [lx("Why does a row need review?","遇到“核对”怎么办？"),lx("Choose the name for details. Rename copies of loose files if they collide. Keep names inside projects. For missing references, open the full project. Correct invalid workflow settings before reopening.","点任务名看原因。单独导入的同名文件可给副本改名。项目内的任务保留原文件名。缺少引用时请导入完整项目。配置有误时请先在原文件中修正再打开。")],
  [lx("Can I commit the results?","我可以放心提交吗？"),lx("This tool checks common issues only. Review differences and trust the workflows before committing. Local group names have no effect on the GitHub website.","程序不检查所有语法和外部引用，也不保证运行成功。仅在信任工作流并检查差异后才考虑提交。按用途分组不会改变 GitHub 网站的展示。")],
  [lx("Limits","处理范围"),lx("UTF-8, 512 KB per workflow, up to 300 workflows and 12 MB in total. Standard unencrypted ZIP files up to 128 MB. Export before closing the tab or opening another project.","支持 UTF-8、单份 512 KB、最多 300 个工作流、合计 12 MB。ZIP 上限 128 MB，仅支持常规未加密 ZIP。新项目成功打开后会替换当前整理记录，关闭页面前请导出。")]
 ]){el('h3',h);el('p',p)}
};
$('about').onclick=()=>{
 modal(lx("About FlowFolder","关于 FlowFolder"));
 el('p',lx("An open-source local tool under the MIT License. It never uploads, runs or commits workflows.","本地开源工具 · MIT 许可证。工具不会上传项目、执行任务或自动提交。"));
 el('h3',lx("Open-source components","开源组件"));
 el('p',lx("Configuration parsing uses js-yaml 4.3.3. Archive tools are adapted from LXZipReed.","使用 js-yaml 4.3.3 读取配置，压缩包组件改编自 LXZipReed。"));
 const d=el('details');el('summary',lx("View licenses","查看许可证"),null,d);el('pre',licenses,null,d);
};

})();
})();
