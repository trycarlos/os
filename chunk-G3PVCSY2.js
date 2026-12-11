var m="__carlos_frame_ready__",h=n=>{try{return new URL(n).origin}catch{return""}},w=(n,t,e=()=>!1)=>{let r=n,o=typeof r.permissionRequest=="object"&&r.permissionRequest!==null?r.permissionRequest:{},i=typeof r.permission=="string"?r.permission:typeof o.permission=="string"?o.permission:"",l=r.request??o.request,s=typeof l=="object"&&l!==null?l:null,u=s!==null&&typeof s.url=="string"?s.url:typeof r.url=="string"?r.url:"";if((i==="download"||i==="media"&&e())&&s!==null&&typeof s.allow=="function")try{s.allow(),t("info","permission allowed "+i+" "+u);return}catch(c){t("warn","could not allow "+i+": "+String(c))}try{s!==null&&typeof s.deny=="function"?s.deny():s!==null&&typeof s.cancel=="function"?s.cancel():typeof r.preventDefault=="function"&&r.preventDefault()}catch(c){t("warn","could not deny "+i+": "+String(c))}t("info","permission denied "+i+" "+u)},b=n=>{let t=n,e=typeof t.window=="object"&&t.window!==null?t.window:null,r=e!==null&&typeof e.targetUrl=="string"?e.targetUrl:typeof t.targetUrl=="string"?t.targetUrl:"",o=e!==null&&typeof e.attach=="function"?e.attach:null;return{url:r,attach:o}},v=(n,t)=>{if(t===null)return[];let e="";try{e=new URL(n).origin}catch{return[]}let r=[e+"/*"],o=t.runAt==="document-start"?"document-start":"document-idle",i=[];return t.css.length>0&&i.push({name:"carlos-app-adapter-css",css:{code:t.css},urlPatterns:r,runAt:o}),t.js.length>0&&i.push({name:"carlos-app-adapter-js",js:{code:t.js},urlPatterns:r,runAt:o}),i},A=n=>{if(typeof n.setZoom=="function")try{Promise.resolve(n.setZoom(1)).catch(()=>{})}catch{}},f=n=>`(() => {
  const token = ${JSON.stringify(n)};
  const editable = (node) => node instanceof Element && (node.isContentEditable || node.matches("input:not([type]), input[type=text], input[type=search], input[type=url], input[type=email], input[type=password], input[type=number], input[type=tel], textarea"));
  const attrs = (node) => ({ tag: node.tagName.toLowerCase(), type: node.getAttribute("type") || "", inputmode: node.getAttribute("inputmode") || "", enterkeyhint: node.getAttribute("enterkeyhint") || "", autocapitalize: node.getAttribute("autocapitalize") || "", autocorrect: node.getAttribute("autocorrect") || "", spellcheck: node.getAttribute("spellcheck") || "", multiline: node instanceof HTMLTextAreaElement || node.isContentEditable });
  const typeOf = (node) => (node.getAttribute("type") || "").toLowerCase();
  const roleOf = (node) => {
    if (!(node instanceof HTMLInputElement)) return "";
    const type = typeOf(node);
    const auto = (node.getAttribute("autocomplete") || "").toLowerCase();
    if (type === "password") {
      if (auto.indexOf("new-password") !== -1) return "new-password";
      const form = node.form;
      if (form && form.querySelectorAll('input[type="password"]').length >= 2) return "new-password";
      return "password";
    }
    if (type === "email" || type === "text" || type === "") {
      if (auto.indexOf("username") !== -1 || auto.indexOf("email") !== -1 || type === "email") return "username";
      const form = node.form;
      if (form) {
        const inputs = Array.prototype.slice.call(form.querySelectorAll("input"));
        const at = inputs.indexOf(node);
        const next = at >= 0 ? inputs[at + 1] : null;
        if (next && typeOf(next) === "password") return "username";
      }
    }
    return "";
  };
  const usernameOf = (form) => {
    if (!form) return "";
    for (const input of form.querySelectorAll("input")) if (roleOf(input) === "username") return input.value;
    return "";
  };
  const report = (node) => console.log(token + JSON.stringify({ edit: true, field: attrs(node), origin: location.origin, role: roleOf(node) }));
  addEventListener("focusin", (event) => {
    if (editable(event.target)) report(event.target);
  }, true);
  addEventListener("focusout", (event) => {
    if (editable(event.target)) console.log(token + JSON.stringify({ edit: false, origin: location.origin }));
  }, true);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && editable(document.activeElement)) report(document.activeElement);
  });
  const sent = [];
  const sendLogin = (form) => {
    if (!form) return;
    let password = "";
    for (const input of form.querySelectorAll('input[type="password"]')) if (input.value) { password = input.value; break; }
    if (!password) return;
    const username = usernameOf(form);
    const key = JSON.stringify([username, password]);
    if (sent.indexOf(key) !== -1) return;
    sent.push(key);
    console.log(token + JSON.stringify({ login: { username: username, password: password }, origin: location.origin }));
  };
  document.addEventListener("submit", (event) => {
    if (event.target instanceof HTMLFormElement) sendLogin(event.target);
  }, true);
  document.addEventListener("keydown", (event) => {
    const node = event.target;
    if (event.key === "Enter" && node instanceof HTMLInputElement && typeOf(node) === "password") sendLogin(node.form);
  }, true);
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest("button, input[type=submit], input[type=image]");
    if (!button || (button instanceof HTMLButtonElement && button.type !== "submit")) return;
    sendLogin(button instanceof HTMLButtonElement ? button.form : button.closest("form"));
  }, true);
})();`,S=n=>Array.isArray(n)?n.some(t=>t===!0):n===!0,O=(n,t=["http://*/*","https://*/*"])=>[{name:"carlos-fields",js:{code:f(n)},urlPatterns:t,runAt:"document-start",allFrames:!0,matchAboutBlank:!0}],d=n=>`(() => {
  const token = ${JSON.stringify(n)};
  addEventListener("carlos-access", (event) => {
    const detail = event.detail;
    if (typeof detail !== "string" || detail.length > 2000) return;
    let access;
    try { access = JSON.parse(detail); } catch (error) { return; }
    console.log(token + JSON.stringify({ access, origin: location.origin }));
  }, true);
})();`,x=(n,t=["http://*/*","https://*/*"])=>[{name:"carlos-access",js:{code:d(n)},urlPatterns:t,runAt:"document-start",allFrames:!0,matchAboutBlank:!0}],y=["camera","microphone","location","clipboard-read"],g=["camera","microphone","location"],E=(n,t)=>{if(typeof t!="string"||n.length===0||!t.startsWith(n))return null;let e;try{e=JSON.parse(t.slice(n.length))}catch{return null}if(typeof e!="object"||e===null||Array.isArray(e))return null;let r=e,o=r.origin;if(typeof o!="string"||o.length===0||o.length>2048)return null;let i=r.access;if(typeof i!="object"||i===null||Array.isArray(i))return null;let l=i;if(JSON.stringify(l).length>2e3)return null;let s=l.id;if(typeof s!="string"||s.length<1||s.length>64)return null;let u=l.want,a=l.stopped;if(Array.isArray(u)&&a===void 0){if(u.length===0)return null;let c=[];for(let p of u){if(typeof p!="string"||!y.includes(p)||c.includes(p))return null;c.push(p)}return{origin:o,ask:{id:s,want:c}}}return typeof a=="string"&&u===void 0&&g.includes(a)?{origin:o,stopped:{id:s,permission:a}}:null},L=(n,t)=>`(() => { window.dispatchEvent(new CustomEvent("carlos-access-answer", { detail: JSON.stringify({ id: ${JSON.stringify(n)}, allowed: ${t===!0?"true":"false"} }) })); })();`,N=(n,t)=>{if(typeof t!="string"||n.length===0||!t.startsWith(n))return null;try{let e=JSON.parse(t.slice(n.length));if(typeof e!="object"||e===null||typeof e.edit!="boolean")return null;let r=typeof e.field=="object"&&e.field!==null?e.field:null,o=typeof e.origin=="string"&&e.origin.length<=2048?e.origin:"",i=["password","new-password","username"],l=typeof e.role=="string"&&i.includes(e.role)?e.role:"";return{edit:e.edit,field:r,origin:o,role:l}}catch{return null}},j=(n,t)=>{if(typeof t!="string"||n.length===0||!t.startsWith(n))return null;try{let e=JSON.parse(t.slice(n.length));if(typeof e!="object"||e===null||Array.isArray(e))return null;let r=e.origin,o=e.login;if(typeof r!="string"||r.length===0||r.length>2048||typeof o!="object"||o===null||Array.isArray(o))return null;let i=o.username,l=o.password;return typeof i!="string"||i.length>512||typeof l!="string"||l.length===0||l.length>4096?null:{origin:r,login:{username:i,password:l}}}catch{return null}};export{m as a,h as b,w as c,b as d,v as e,A as f,S as g,O as h,x as i,E as j,L as k,N as l,j as m};
