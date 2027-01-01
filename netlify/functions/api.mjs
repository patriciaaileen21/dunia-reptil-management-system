const $=s=>document.querySelector(s);const app=$('#app');let csrf='',me=null,selected=null,products=[];
const routes={login:'/login',dashboard:'/owner/dashboard',masterTx:'/owner/master/transaksi',masterPr:'/owner/master/produk',masterCu:'/owner/master/pelanggan',
masterSu:'/owner/master/supplier',account:'/owner/akun?role=owner',txForm:'/admin/transaksi/baru',cuForm:'/admin/pelanggan/baru',txList:'/admin/transaksi',
prAdmin:'/admin/produk',prForm:'/gudang/produk/baru',restock:'/gudang/restock',stock:'/gudang/stok',suForm:'/purchasing/supplier/baru',suList:'/purchasing/
supplier',prPurch:'/purchasing/produk'};
const cfg={
'/owner/master/transaksi':{title:'Data Master Transaksi',nav:'Data Master',tabs:[['Transaksi','/owner/master/transaksi'],['Produk','/owner/master/produk'],[
'Pelanggan','/owner/master/pelanggan'],['Supplier','/owner/master/supplier']],api:'/api/transactions',cols:['ID Transaksi','Tanggal Transaksi','Sumber
Penjualan','Pilih Produk','Qty','Diskon','Harga Jual','Total Pembayaran','Metode Pembayaran','Catatan'],keys:['id_transaksi','tgl_transaksi','sumber_penjualan',
'pilih_produk','qty','diskon','harga_jual','total_pembayaran','metode_pembayaran','catatan'],export:'transactions'},
'/owner/master/produk':{title:'Data Master Produk',nav:'Data Master',tabs:[['Transaksi','/owner/master/transaksi'],['Produk','/owner/master/produk'],[
'Pelanggan','/owner/master/pelanggan'],['Supplier','/owner/master/supplier']],api:'/api/products',cols:['ID Produk','Nama Produk','Tanggal Masuk','Stok Saat
Ini','Satuan','Stok Minimum','Harga Beli','Harga Jual','Nama Vendor','Catatan'],keys:['id_produk','nama_produk','tgl_masuk','stok_saat_ini','satuan',
'stok_minimum','harga_beli','harga_jual','nama_vendor','catatan'],export:'products'},
'/owner/master/pelanggan':{title:'Data Master Pelanggan',nav:'Data Master',tabs:[['Transaksi','/owner/master/transaksi'],['Produk','/owner/master/produk'],[
'Pelanggan','/owner/master/pelanggan'],['Supplier','/owner/master/supplier']],api:'/api/customers',cols:['ID Pelanggan','Nama Pelanggan','Nomor Telepon','Kota /
Domisili'],keys:['id_pelanggan','nama_pelanggan','nomor_telepon','kota_domisili'],export:'customers'},
'/owner/master/supplier':{title:'Data Master Supplier',nav:'Data Master',tabs:[['Transaksi','/owner/master/transaksi'],['Produk','/owner/master/produk'],[
'Pelanggan','/owner/master/pelanggan'],['Supplier','/owner/master/supplier']],api:'/api/suppliers',cols:['ID Supplier','Nama Vendor','Kontak Person (PIC)',
'Nomor Telepon','Alamat','Catatan'],keys:['id_supplier','nama_vendor','kontak_pic','nomor_telepon','alamat','catatan'],export:'suppliers'},
'/admin/transaksi':{title:'Data Transaksi',nav:'Data Transaksi',api:'/api/transactions',cols:['ID Transaksi','Tanggal Transaksi','Sumber Penjualan','Pilih
Produk','Qty','Diskon','Harga Jual','Total Pembayaran','Metode Pembayaran','Catatan'],keys:['id_transaksi','tgl_transaksi','sumber_penjualan','pilih_produk',
'qty','diskon','harga_jual','total_pembayaran','metode_pembayaran','catatan'],select:true},
'/admin/produk':{title:'Data Produk',nav:'Data Produk',api:'/api/products',cols:['ID Produk','Nama Produk','Stok Saat Ini','Satuan','Harga Jual','Status
Stok'],keys:['id_produk','nama_produk','stok_saat_ini','satuan','harga_jual','status_stok']},
'/gudang/stok':{title:'Pemantauan Stok',nav:'Pemantauan Stok',api:'/api/products/monitoring',cols:['ID Restock','Tanggal Restock','Nama Produk','Qty Masuk',
'Stok Saat Ini','Nama Vendor','Catatan'],keys:['id_restock','tgl_restok','nama_produk','qty_masuk','stok_saat_ini','nama_vendor','catatan']},
'/purchasing/supplier':{title:'Data Supplier',nav:'Data Supplier',api:'/api/suppliers',cols:['ID Supplier','Nama Vendor','Kontak Person (PIC)','Nomor Telepon',
'Alamat','Catatan'],keys:['id_supplier','nama_vendor','kontak_pic','nomor_telepon','alamat','catatan']},
'/purchasing/produk':{title:'Data Produk',nav:'Data Produk',api:'/api/products',cols:['ID Produk','Nama Produk','Stok Saat Ini','Satuan','Harga Beli','Harga
Jual','Nama Vendor','Catatan'],keys:['id_produk','nama_produk','stok_saat_ini','satuan','harga_beli','harga_jual','nama_vendor','catatan']}
};
const menus={owner:[['Dashboard','/owner/dashboard'],['Data Master','/owner/master/transaksi'],['Kelola Akun','/owner/akun?role=owner']],admin:[['Form
Transaksi','/admin/transaksi/baru'],['Form Pelanggan','/admin/pelanggan/baru'],['Data Transaksi','/admin/transaksi'],['Data Produk','/admin/produk']],gudang:[[
'Form Produk','/gudang/produk/baru'],['Form Restock','/gudang/restock'],['Pemantauan Stok','/gudang/stok']],purchasing:[['Form Supplier','/purchasing/supplier/
baru'],['Data Supplier','/purchasing/supplier'],['Data Produk','/purchasing/produk']]};
const formConfigs={
'/admin/transaksi/baru':{title:'Form Transaksi',api:'/api/transactions',fields:[['id_transaksi','ID Transaksi','text',true],['tgl_transaksi','Tanggal
Transaksi','date',true],['sumber_penjualan','Sumber Penjualan','select',false,['Shopee','Offline']],['id_produk','Pilih Produk','product',false],['qty','Qty',
'number'],['diskon','Diskon','number'],['harga_jual','Harga Jual','number',true],['total_pembayaran','Total Pembayaran','number',true],['metode_pembayaran',
'Metode Pembayaran','select',false,['Shopee Pay','Transfer Bank','Cash']],['catatan','Catatan','text']],actions:['Simpan','Edit','Hapus'],list:'/admin/
transaksi'},
'/admin/pelanggan/baru':{title:'Form Pelanggan',api:'/api/customers',fields:[['id_pelanggan','ID Pelanggan','text',true],['nama_pelanggan','Nama Pelanggan',
'text'],['nomor_telepon','Nomor WhatsApp','tel'],['kota_domisili','Kota / Domisili','text']],actions:['Simpan','Edit','Hapus'],banner:true},
'/gudang/produk/baru':{title:'Form Produk',api:'/api/products',fields:[['id_produk','ID Produk','text'],['nama_produk','Nama Produk','text'],['tgl_masuk',
'Tanggal Masuk','date',true],['stok_saat_ini','Qty','number'],['satuan','Satuan','text'],['stok_minimum','Stok Minimum','number'],['harga_beli','Harga Beli',
'number'],['harga_jual','Harga Jual','number'],['nama_vendor','Nama Vendor','vendor'],['catatan','Catatan','text']],actions:['Simpan','Edit','Hapus']},
'/gudang/restock':{title:'Form Restock',api:'/api/restocks',fields:[['id_restock','ID Restock','text',true],['tgl_restok','Tanggal Restock','date',true],[
'id_produk','Nama Produk','productName'],['qty_masuk','Qty Masuk','number'],['id_supplier','Nama Vendor','vendorSelect'],['catatan','Catatan','text']],actions:[
'Simpan','Edit','Hapus'],photos:'restock'},
'/purchasing/supplier/baru':{title:'Form Supplier',api:'/api/suppliers',fields:[['id_supplier','ID Supplier','text',true],['nama_vendor','Nama Vendor','text'],
['kontak_pic','Kontak Person (PIC)','text'],['nomor_telepon','Nomor Telepon','tel'],['alamat','Alamat','text'],['catatan','Catatan','text']],actions:['Simpan',
'Edit','Hapus'],photos:'supplier'}
};
function el(tag,attrs={},txt){const n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>{if(k==='class')n.className=v;else if(k==='text')n.
textContent=v;else n.setAttribute(k,v)});if(txt!==undefined)n.textContent=txt;return n}
async function req(url,method='GET',data){const opt={method,headers:{'Content-Type':'application/json'}};if(method!=='GET'){opt.headers['X-CSRF-Token']=csrf;
opt.body=JSON.stringify(data||{});}const r=await fetch(url,opt);let d={};try{d=await r.json()}catch{}if(!r.ok){if(r.status===401){location.href='/login';throw
Error('Sesi berakhir')}throw Error(d.error||'Permintaan gagal')}return d}
function current(){return location.pathname.replace(/\/$/,'')||'/login'}function goto(url){location.href=url}
function brand(){const b=el('img',{class:'brand-logo',src:'/assets/logo.png',alt:'Logo Dunia Reptil'});return b}
function shell(path,title,content){app.replaceChildren();const root=el('div',{class:'shell'}),side=el('aside',{class:'sidebar'}),sb=el('div',{class:'side-
brand'});sb.append(brand(),el('strong',{},'Dunia Reptil Management System'));side.append(sb);const nav=el('nav',{class:'nav'});(menus[me.role]||[]).forEach(([
label,url])=>{const a=el('a',{href:url},label);const base=url.split('?')[0];if((path===base)||(path.startsWith('/owner/master/')&&base==='/owner/master/
transaksi')||(path.startsWith('/owner/akun')&&base==='/owner/akun'))a.classList.add('active');nav.append(a)});side.append(nav);const out=el('button',{class:
'logout'},'Logout');out.onclick=async()=>{try{await req('/api/auth/logout','POST',{});}finally{csrf='';goto('/login')}};side.append(out);const work=el(
'section',{class:'workspace'}),inner=el('div',{class:'content'});if(title)inner.append(el('h1',{class:'page-title'},title));inner.append(content);work.append(
inner);root.append(side,work);app.append(root)}
function formatRupiah(value){
if(value===null||value===undefined||value==='')return '';
const number=Number(value);
if(!Number.isFinite(number))return '';
return 'Rp'+number.toLocaleString('id-ID',{maximumFractionDigits:0});
}
function formatTanggal(value){
if(!value)return '';
const s=String(value);
const dateOnly=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
const date=dateOnly?new Date(Number(dateOnly[1]),Number(dateOnly[2])-1,Number(dateOnly[3])):new Date(value);
if(Number.isNaN(date.getTime()))return s;
return date.toLocaleDateString('id-ID',{timeZone:'Asia/Jakarta',day:'2-digit',month:'long',year:'numeric'});
}
function makeTable(cols,rows,keys,onrow){const wrap=el('div',{class:'table-wrap'}),table=el('table',{class:'data-table'}),thead=el('thead'),tr=el('tr');cols.
forEach(c=>tr.append(el('th',{},c)));thead.append(tr);const tb=el('tbody');rows.forEach(row=>{const r=el('tr');keys.forEach(k=>{const cell=el('td');cell.
textContent=row[k]??'';r.append(cell)});if(onrow)r.addEventListener('click',()=>onrow(row));tb.append(r)});table.append(thead,tb);wrap.append(table);return
wrap}
async function listPage(path,c){const content=el('div');if(c.tabs){const tabs=el('div',{class:'tabs'});c.tabs.forEach(([t,u])=>{const a=el('a',{href:u},t);if(
path===u)a.classList.add('active');tabs.append(a)});const exp=el('button',{class:'export'},'n Export to Spreadsheets');exp.onclick=async()=>{try{const d=await
req('/api/owner/export?table='+c.export);const csv=[Object.keys(d.rows[0]||{}).join(','),...d.rows.map(x=>Object.values(x).map(v=>'"'+String(v??'').replaceAll(
'"','""')+'"').join(','))].join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.
download=c.export+'.csv';a.click();URL.revokeObjectURL(a.href)}catch(e){alert(e.message)}};tabs.append(exp);content.append(tabs)}const d=await req(c.api);const
tableRows=(d.rows||[]).map(row=>{const formatted={...row};if(path==='/owner/master/produk')formatted.tgl_masuk=formatTanggal(row.tgl_masuk);if(path==='/owner/
master/transaksi')formatted.tgl_transaksi=formatTanggal(row.tgl_transaksi);if(path==='/admin/transaksi'){formatted.tgl_transaksi=formatTanggal(row.
tgl_transaksi);formatted.diskon=formatRupiah(row.diskon);formatted.harga_jual=formatRupiah(row.harga_jual);formatted.total_pembayaran=formatRupiah(row.
total_pembayaran)}if(path==='/admin/produk')formatted.harga_jual=formatRupiah(row.harga_jual);if(path==='/gudang/stok')formatted.tgl_restok=formatTanggal(row.
tgl_restok);return formatted});content.append(makeTable(c.cols,tableRows,c.keys,c.select?row=>{goto('/admin/transaksi/baru?edit='+encodeURIComponent(row.
id_transaksi))}:null));shell(path,c.title,content)}
async function accountPage(){const role=new URLSearchParams(location.search).get('role')||'owner';if(!['owner','admin','gudang','purchasing'].includes(
role))return goto('/owner/akun?role=owner');const content=el('div');const tabs=el('div',{class:'tabs'});['owner','admin','gudang','purchasing'].forEach(r=>{
const a=el('a',{href:'/owner/akun?role='+r},r[0].toUpperCase()+r.slice(1));if(role===r)a.classList.add('active');tabs.append(a)});content.append(tabs);const
data=await req('/api/users?role='+role);const form=el('section',{class:'form-panel account-form'});form.append(el('h3',{},'Form Edit / Hapus / Tambah Akun'));
const fields=el('div',{class:'form-grid'});[['nama_lengkap','Nama','text'],['email','Email','email'],['password','Password Baru','password'],[
'confirm_password','Konfirmasi Password Baru','password']].forEach(([k,l,t])=>fields.append(makeField(k,l,t)));form.append(fields);let chosen='';const
actions=el('div',{class:'form-actions'});[['Tambah','btn-add'],['Edit','btn-edit'],['Hapus','btn-delete'],['Batal','btn-cancel']].forEach(([label,cls])=>{const
b=el('button',{class:cls},label);b.onclick=async()=>{const values=readFields(fields);try{if(label==='Batal'){chosen='';fields.querySelectorAll('input').forEach(
x=>x.value='');return}if(label==='Hapus'){if(!chosen)return alert('Pilih akun pada tabel terlebih dahulu.');if(!confirm('Nonaktifkan akun ini?'))return;await
req('/api/users/'+chosen,'DELETE',{});}else{values.role=role;if(label==='Tambah')await req('/api/users','POST',values);else{if(!chosen)return alert('Pilih akun
pada tabel terlebih dahulu.');await req('/api/users/'+chosen,'PUT',values);}}goto('/owner/akun?role='+role)}catch(e){alert(e.message)}};actions.append(b)});
form.append(actions);const table=makeTable(['ID Login','Nama Lengkap','Email','Role','Last Login'],(data.rows||[]).map(row=>({...row,last_login:row.
last_login?new Date(row.last_login).toLocaleString('id-ID',{timeZone:'Asia/Jakarta',day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',
second:'2-digit',hour12:false})+' WIB':'Belum pernah login'})),['id_login','nama_lengkap','email','role','last_login'],row=>{chosen=row.id_login;setFields(
fields,{nama_lengkap:row.nama_lengkap,email:row.email})});content.append(table,form);shell('/owner/akun','Kelola Akun – '+role[0].toUpperCase()+role.slice(1),
content)}
function makeField(key,label,type='text',readonly=false,opts){const wrap=el('div',{class:'field'});wrap.append(el('label',{for:'f_'+key},label));let input;if(
type==='select'||type==='product'||type==='productName'||type==='vendor'||type==='vendorSelect'){input=el('select',{id:'f_'+key,name:key});input.append(el(
'option',{value:''},''));if(opts)opts.forEach(v=>input.append(el('option',{value:v},v)));}else input=el('input',{id:'f_'+key,name:key,type:type==='date'?'date':
type==='number'?'number':type==='tel'?'tel':type==='password'?'password':'text'});if(readonly){input.readOnly=true;input.classList.add('readonly')}if(
type==='number'){input.min='0';input.step='any'}wrap.append(input);return wrap}
function readFields(box){const o={};box.querySelectorAll('input,select,textarea').forEach(x=>o[x.name]=x.value);return o}function setFields(box,o){box.
querySelectorAll('input,select,textarea').forEach(x=>{if(o[x.name]!==undefined)x.value=o[x.name]??''})}
async function loadLookups(){const p=await req(me.role==='admin'?'/api/products?mode=lookup':'/api/products');const s=me.role==='gudang'?await req('/api/
suppliers'):{rows:[]};products=p.rows||[];return {products,suppliers:s.rows||[]}}
async function formPage(path,c){const content=el('div');const panel=el('section',{class:'form-panel'}),grid=el('div',{class:'form-grid'});const lookups=['/
admin/transaksi/baru','/gudang/restock','/gudang/produk/baru'].includes(path)?await loadLookups():null;c.fields.forEach(([key,label,type,ro,opts])=>{let field;
if(type==='product'||type==='productName'||type==='vendor'||type==='vendorSelect'){field=makeField(key,label,'select',ro);const select=field.querySelector(
'select');if(type==='product'||type==='productName')lookups.products.forEach(p=>select.append(el('option',{value:p.id_produk},p.nama_produk)));else if(
type==='vendor')lookups.suppliers.forEach(s=>select.append(el('option',{value:s.nama_vendor},s.nama_vendor)));else lookups.suppliers.forEach(s=>select.append(
el('option',{value:s.id_supplier},s.nama_vendor)));}else{const displayType=path==='/admin/transaksi/baru'&&(
key==='harga_jual'||key==='total_pembayaran')?'text':type;field=makeField(key,label,displayType,ro,opts)}if(key==='catatan'||key==='alamat')field.classList.add(
'full');grid.append(field)});panel.append(grid);const actions=el('div',{class:'form-actions'});c.actions.forEach(label=>{const cls=label==='Simpan'?'btn-save':
label==='Edit'?'btn-edit':label==='Hapus'?'btn-delete':'btn-cancel';const b=el('button',{class:cls},label);b.onclick=async()=>{const v=readFields(grid);try{if(
label==='Simpan'){if(path==='/admin/transaksi/baru'){const p=products.find(x=>x.id_produk===v.id_produk);v.diskon=Number(v.diskon||0);v.qty=Number(v.qty);if(v.
harga_jual)v.harga_jual=Number(String(v.harga_jual).replace(/[^\d-]/g,''));if(v.total_pembayaran)v.total_pembayaran=Number(String(v.total_pembayaran).replace(/[
^\d-]/g,''));const saved=await req(c.api,'POST',v);grid.querySelector('[name=id_transaksi]').value=saved.id_transaksi||'';alert('Transaksi berhasil disimpan.');
}else if(path==='/gudang/produk/baru'){const sup=lookups.suppliers.find(s=>s.nama_vendor===v.nama_vendor);v.id_supplier=sup?.id_supplier||null;v.
stok_saat_ini=Number(v.stok_saat_ini);v.stok_minimum=Number(v.stok_minimum);v.harga_beli=Number(v.harga_beli);v.harga_jual=Number(v.harga_jual);const
saved=await req(c.api,'POST',v);grid.querySelector('[name=id_produk]').value=saved.row?.id_produk||'';alert('Produk berhasil disimpan.')}else if(path==='/
gudang/restock'){v.qty_masuk=Number(v.qty_masuk);const saved=await req(c.api,'POST',v);grid.querySelector('[name=id_restock]').value=saved.id_restock||'';alert(
'Restock berhasil disimpan.')}else{const saved=await req(c.api,'POST',v);const idField=grid.querySelector('[name=id_pelanggan],[name=id_supplier]');if(
idField)idField.value=saved.row?.id_pelanggan||saved.row?.id_supplier||'';}grid.querySelectorAll('input,select').forEach(x=>{if(!x.readOnly)x.value=''});}else
if(label==='Edit'){const idkey=Object.keys(v).find(k=>k.startsWith('id_'));const idval=v[idkey];if(!idval)return alert('Pilih data terlebih dahulu.');if(
path==='/admin/transaksi/baru'){if(v.harga_jual)v.harga_jual=Number(String(v.harga_jual).replace(/[^\d-]/g,''));if(v.total_pembayaran)v.total_pembayaran=Number(
String(v.total_pembayaran).replace(/[^\d-]/g,''));v.diskon=Number(v.diskon||0);v.qty=Number(v.qty||0);await req(c.api+'/'+idval,'PUT',v)}else await req(c.api+'/
'+idval,'PUT',v);alert('Data berhasil diperbarui.')}else if(label==='Hapus'){const idkey=Object.keys(v).find(k=>k.startsWith('id_'));if(!v[idkey])return alert(
'Masukkan/pilih ID data terlebih dahulu.');if(!confirm('Hapus data ini?'))return;await req(c.api+'/'+v[idkey],'DELETE',{});alert('Data berhasil dinonaktifkan.
')}}catch(e){alert(e.message)}};actions.append(b)});panel.append(actions);content.append(panel);if(c.banner){const img=el('img',{class:'banner',src:'/assets/
crocodile-banner.jpg',alt:'Buaya di tepi rawa'});content.append(img)}if(c.photos){const row=el('div',{class:'photo-row'});for(let i=1;i<=3;i++)row.append(el(
'img',{src:`/assets/${c.photos}-${i}.jpg`,alt:'Foto reptil'}));content.append(row)}
if(path==='/admin/transaksi/baru'){const prod=grid.querySelector('[name=id_produk]'),qty=grid.querySelector('[name=qty]'),disc=grid.querySelector('[
name=diskon]'),price=grid.querySelector('[name=harga_jual]'),total=grid.querySelector('[name=total_pembayaran]');const update=()=>{const p=products.find(x=>x.
id_produk===prod.value);const harga=p?Number(p.harga_jual):0;const jumlah=Number(qty.value||0);const diskon=Number(disc.value||0);price.value=p?formatRupiah(
harga):'';total.value=p&&qty.value?formatRupiah(Math.max(0,harga*jumlah-diskon)):''};[prod,qty,disc].forEach(x=>x.addEventListener('input',update));const
now=new Date();grid.querySelector('[name=tgl_transaksi]').value=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta'}).format(now);const editId=new
URLSearchParams(location.search).get('edit');if(editId){try{const r=(await req('/api/transactions/'+encodeURIComponent(editId))).row;setFields(grid,r);update(
)}catch(e){alert(e.message)}}}
if(path==='/gudang/produk/baru'){grid.querySelector('[name=tgl_masuk]').value=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta'}).format(new Date())}if(
path==='/gudang/restock'){grid.querySelector('[name=tgl_restok]').value=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta'}).format(new Date())}shell(
path,c.title,content)}
async function dashboard(){const content=el('div');const date=el('div',{class:'dashboard-date'});date.append(el('div',{class:'date-'},'Tanggal Hari Ini'));
const today=el('div',{class:'date-chip'});date.append(today,el('div',{class:'date-rule'}));content.append(date);const top=el('div',{class:'dash-top'}),
filter=el('section',{class:'panel filter-panel'});const filterTitle=el('div',{class:'filter-title'});filterTitle.style.cssText='display:flex;align-items:center;
justify-content:space-between;width:100%;';filterTitle.append(el('h3',{},'Tanggal Transaksi'));const reset=el('button',{type:'button',title:'Refresh Filter',
'aria-label':'Refresh Filter'},'n');reset.style.cssText='background:transparent;border:none;box-shadow:none;padding:0 4px;font-size:22px;line-height:1;cursor:
pointer;color:inherit;transform:translateY(-5px);';filterTitle.append(reset);filter.append(filterTitle);const row=el('div',{class:'filter-row'}),start=el(
'input',{type:'date'}),end=el('input',{type:'date'});start.setAttribute('aria-label','Tanggal Mulai');end.setAttribute('aria-label','Tanggal Selesai');row.
append(start,end);const range1=el('input',{type:'range',min:0,max:100,value:0}),range2=el('input',{type:'range',min:0,max:100,value:100});range1.
className=range2.className='range-pair';filter.append(row,range1,range2);top.append(filter);const kpis=el('div',{class:'kpis'});['Total Pendapatan','Total
Pendapatan','Total Keuntungan','Total Pendapatan'].forEach(t=>{const k=el('div',{class:'kpi'});k.append(el('strong',{},t),el('span',{},'Rp0'));kpis.append(k)});
top.append(kpis);content.append(top);const mid=el('div',{class:'dash-middle'}),pie=el('section',{class:'chart-panel'}),line=el('section',{class:'chart-panel'});
pie.append(el('h3',{},'Pendapatan Setiap Channel Penjualan'));line.append(el('h3',{},'Grafik Tren Penjualan'),el('div',{class:'empty-chart'}));mid.append(pie,
line);content.append(mid);const bottom=el('div',{class:'dash-bottom'}),stock=el('section',{class:'chart-panel'}),best=el('section',{class:'chart-panel'});stock.
append(el('h3',{},'Daftar Stok Menipis dan Habis'));best.append(el('h3',{},'Lima Produk Terlaris'),el('div',{class:'empty-chart'}));const st=el('table',{class:
'stock-table'}),head=el('tr');['ID Produk','Nama Produk','Jumlah'].forEach(x=>head.append(el('th',{},x)));st.append(el('thead'));st.querySelector('thead').
append(head);st.append(el('tbody'));stock.append(st);bottom.append(stock,best);content.append(bottom);
async function refresh(){const q=new URLSearchParams();if(start.value)q.set('start',start.value);if(end.value)q.set('end',end.value);const d=await req('/api/
owner/dashboard?'+q);today.textContent=d.today;const vals=[d.kpi.revenue,d.kpi.revenue,d.kpi.profit,d.kpi.revenue];kpis.querySelectorAll('span').forEach((x,
i)=>x.textContent=formatRupiah(vals[i]));st.querySelector('tbody').replaceChildren();(d.low_stock||[]).forEach(x=>{const r=el('tr');[x.id_produk,x.nama_produk,
x.jumlah].forEach(v=>r.append(el('td',{},String(v))));st.querySelector('tbody').append(r)});pie.querySelectorAll('.chart-area').forEach(x=>x.remove());if((d.
channels||[]).length){const area=el('div',{class:'chart-area pie-layout'});const total=d.channels.reduce((a,x)=>a+Number(x.total),0);const shopee=Number(d.
channels.find(x=>x.sumber_penjualan==='Shopee')?.total||0),offline=Number(d.channels.find(x=>x.sumber_penjualan==='Offline')?.total||0);const pct=total?shopee/
total*100:0;const circle=el('div',{class:'pie-chart'});circle.style.background=`conic-gradient(#f6a04d 0 ${pct}%,#ffda4d ${pct}% 100%)`;const legend=el('div',{
class:'pie-legend'});legend.append(el('p',{},`Shopee ${formatRupiah(shopee)}`),el('p',{},`Offline ${formatRupiah(offline)}`));area.append(circle,legend);pie.
append(area)}
const lc=line.querySelector('.empty-chart');lc.replaceChildren();if((d.trends||[]).length){const trends=d.trends;const svg=document.createElementNS('http://
www.w3.org/2000/svg','svg');const NS='http://www.w3.org/2000/svg';svg.setAttribute('viewBox','0 0 560 240');svg.setAttribute('width','100%');svg.setAttribute(
'role','img');svg.setAttribute('aria-label','Grafik tren penjualan');const left=65,right=535,top=20,bottomY=185,chartHeight=bottomY-top,chartWidth=right-left;
const values=trends.map(x=>Number(x.total)||0);const maxValue=Math.max(...values,1);const scaleMax=Math.ceil(maxValue/4)*4||4;const svgElement=(tag,attrs={},
textValue)=>{const node=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,String(value)));if(
textValue!==undefined)node.textContent=textValue;return node};const compactRupiah=value=>value>=1000000000?'Rp'+(value/1000000000).toFixed(1)+' M':
value>=1000000?'Rp'+(value/1000000).toFixed(1)+' jt':value>=1000?'Rp'+(value/1000).toFixed(0)+' rb':'Rp'+value.toLocaleString('id-ID');for(let i=0;i<=4;i++){
const y=bottomY-(i/4)*chartHeight;const value=(scaleMax/4)*i;svg.append(svgElement('line',{x1:left,y1:y,x2:right,y2:y,stroke:'#dedede','stroke-width':1}));svg.
append(svgElement('text',{x:left-8,y:y+4,'text-anchor':'end','font-size':10,fill:'#666'},compactRupiah(value)))}svg.append(svgElement('line',{x1:left,y1:top,x2:
left,y2:bottomY,stroke:'#777','stroke-width':1.2}));svg.append(svgElement('line',{x1:left,y1:bottomY,x2:right,y2:bottomY,stroke:'#777','stroke-width':1.2}));
const points=trends.map((item,index)=>({x:left+index*chartWidth/Math.max(trends.length-1,1),y:bottomY-(Number(item.total)||0)/scaleMax*chartHeight,item}));svg.
append(svgElement('polyline',{points:points.map(p=>`${p.x},${p.y}`).join(' '),fill:'none',stroke:'#87964d','stroke-width':3,'stroke-linejoin':'round','stroke-
linecap':'round'}));points.forEach(p=>svg.append(svgElement('circle',{cx:p.x,cy:p.y,r:3.5,fill:'#87964d',stroke:'#fff','stroke-width':1.5})));points.forEach((p,
index)=>{const rawDate=p.item.tgl_transaksi||p.item.tanggal||p.item.periode||p.item.bulan||p.item.date||String(index+1);let label=String(rawDate);if(/^\d{4}-\d{
2}-\d{2}/.test(label))label=formatTanggal(label);if(label.length>12)label=label.slice(0,12);svg.append(svgElement('text',{x:p.x,y:bottomY+17,'text-anchor':
'middle','font-size':9,fill:'#666'},label))});svg.append(svgElement('text',{x:12,y:12,'font-size':10,fill:'#555'},'Total Penjualan (Rp)'));svg.append(
svgElement('text',{x:(left+right)/2,y:230,'text-anchor':'middle','font-size':10,fill:'#555'},'Tanggal Transaksi'));lc.append(svg)}
const bc=best.querySelector('.empty-chart');bc.replaceChildren();if((d.best_sellers||[]).length){d.best_sellers.forEach(x=>{const wrap=el('div');wrap.style.
cssText='display:flex;align-items:center;gap:10px;margin:10px 0';wrap.append(el('span',{text:x.nama_produk}));const bar=el('div');bar.style.cssText=`height:
13px;background:#b7aa80;width:${Math.max(2,Number(x.qty)/Math.max(...d.best_sellers.map(y=>Number(y.qty)))*65)}%`;wrap.append(bar,el('small',{text:String(x.
qty)}));bc.append(wrap)})}}
const todayDate=new Date();const base=new Date(todayDate);base.setDate(base.getDate()-365);const iso=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/
Jakarta'}).format(d);const fromSlider=v=>{const d=new Date(base);d.setDate(base.getDate()+Math.round(Number(v)*365/100));return iso(d)};const toSlider=v=>{if(
!v)return 0;return Math.max(0,Math.min(100,Math.round((new Date(v)-base)/86400000*100/365)))};reset.onclick=()=>{start.value='';end.value='';range1.value=0;
range2.value=100;refresh()};[start,end].forEach(x=>x.addEventListener('change',()=>{if(x===start)range1.value=toSlider(x.value);else range2.value=toSlider(x.
value);refresh()}));range1.oninput=()=>{if(Number(range1.value)>Number(range2.value))range1.value=range2.value;start.value=fromSlider(range1.value)};range1.
onchange=refresh;range2.oninput=()=>{if(Number(range2.value)<Number(range1.value))range2.value=range1.value;end.value=fromSlider(range2.value)};range2.
onchange=refresh;await refresh();shell('/owner/dashboard','',content)}
async function login(){app.replaceChildren();const page=el('div',{class:'login-page'}),left=el('div');const loginBrand=el('div',{class:'login-brand'});
loginBrand.append(brand(),el('span',{},'Dunia Reptil Management System'));left.append(loginBrand,el('div',{class:'welcome'},'Selamat Datang\nKembali'));const
card=el('form',{class:'login-card'});card.append(el('h2',{},'Silahkan Login Terlebih Dahulu!'));const email=makeField('email','Email','email');const
pass=makeField('password','Password','password');email.querySelector('input').placeholder='(Masukkan Email)';pass.querySelector('input').placeholder='(Masukkan
Password)';card.append(email,pass);const msg=el('div');card.append(msg);const btn=el('button',{class:'login-submit',type:'submit'},'Login');card.append(btn);
card.onsubmit=async e=>{e.preventDefault();msg.textContent='';try{const d=await req('/api/auth/login','POST',{email:email.querySelector('input').value,password:
pass.querySelector('input').value});csrf=d.csrf_token;goto(({owner:'/owner/dashboard',admin:'/admin/transaksi/baru',gudang:'/gudang/produk/baru',purchasing:'/
purchasing/supplier/baru'})[d.user.role]);}catch(err){msg.className='message';msg.textContent=err.message}};page.append(left,card);app.append(page)}
async function boot(){const path=current();if(path==='/login'||path==='/'){return login()}try{const d=await req('/api/me');me=d.user;csrf=d.csrf_token}catch{
return goto('/login')}const rolePath=path.startsWith('/owner')?'owner':path.startsWith('/admin')?'admin':path.startsWith('/gudang')?'gudang':path.startsWith('/
purchasing')?'purchasing':null;if(!rolePath||rolePath!==me.role){return goto(({owner:'/owner/dashboard',admin:'/admin/transaksi/baru',gudang:'/gudang/produk/
baru',purchasing:'/purchasing/supplier/baru'})[me.role])}if(path==='/owner/dashboard')return dashboard();if(path.startsWith('/owner/akun'))return accountPage();
if(cfg[path])return listPage(path,cfg[path]);if(formConfigs[path])return formPage(path,formConfigs[path]);goto(({owner:'/owner/dashboard',admin:'/admin/
transaksi/baru',gudang:'/gudang/produk/baru',purchasing:'/purchasing/supplier/baru'})[me.role])}
boot().catch(e=>{app.replaceChildren(el('div',{class:'message'},e.message))});
