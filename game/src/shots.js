export function shotMode(){const p=new URLSearchParams(location.search);return p.get('shot')||''}export function seedValue(){return Number(new URLSearchParams(location.search).get('seed')||1)}
