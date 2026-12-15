const BASIC=[
['镁燃烧','Mg O2','MgO',[2,1,2],'最小公倍数法','先看氧原子：O₂与MgO的氧数不同。',['氧原子最小公倍数为2，MgO配2、O₂配1。','右边有2个Mg，左边Mg配2。','核对并确认系数最简。'],'点燃'],
['氢气燃烧','H2 O2','H2O',[2,1,2],'最小公倍数法','先配氧，再配氢。',['O₂有2个氧，水前配2。','右侧氢原子为4，H₂前配2。','核对氢氧原子及最简比。'],'点燃'],
['铁在氧气中燃烧','Fe O2','Fe3O4',[3,2,1],'观察法','先观察Fe₃O₄的铁和氧。',['Fe₃O₄暂定1，含3个铁、4个氧。','Fe前配3，O₂前配2。','两边Fe3、O4，系数已最简。'],'点燃'],
['铝燃烧','Al O2','Al2O3',[4,3,2],'奇数配偶法','氧一侧为偶数、一侧为奇数。',['Al₂O₃前配2，右侧氧变为6。','O₂前配3，左侧氧也为6。','右侧铝4个，Al配4。'],'点燃'],
['磷燃烧','P O2','P2O5',[4,5,2],'最小公倍数法','氧原子数2与5的最小公倍数。',['2和5的最小公倍数为10。','O₂配5，P₂O₅配2。','右侧磷4个，P配4。'],'点燃'],
['氯酸钾分解','KClO3','KCl O2',[2,2,3],'奇数配偶法','氧的3与2先配成相同偶数。',['KClO₃前配2，得到6个氧。','O₂前配3，氧数相等。','左侧K和Cl各2个，KCl前配2。'],'MnO₂催化、加热'],
['过氧化氢分解','H2O2','H2O O2',[2,2,1],'观察法','先使氢相等，再观察剩余的氧。',['暂定H₂O₂为1，H₂O也为1。','剩余1个氧原子，O₂需1/2。','全部乘2，得2、2、1。'],'MnO₂催化'],
['锌与稀盐酸','Zn HCl','ZnCl2 H2',[1,2,1,1],'观察法','先看ZnCl₂中的氯。',['ZnCl₂定1，含2个氯。','HCl配2，得到2个氢。','H₂配1，Zn配1。'],''],
['一氧化碳还原氧化铁','Fe2O3 CO','Fe CO2',[1,3,2,3],'定一法','先定Fe₂O₃为1，利用碳守恒。',['Fe₂O₃定1，Fe配2。','CO与CO₂的系数相同，每个CO转化成CO₂多1个氧。','Fe₂O₃提供3个氧，因此CO和CO₂均配3。'],'高温'],
['甲烷完全燃烧','CH4 O2','CO2 H2O',[1,2,1,2],'定一法','燃烧按碳、氢、氧顺序。',['CH₄定1，碳为1，CO₂配1。','氢为4，H₂O配2。','右侧氧4个，O₂配2。'],'点燃']];
const ADV=[
['高锰酸钾分解','KMnO4','K2MnO4 MnO2 O2',[2,1,1,1],'观察法','先看钾，再看锰，最后看氧。',['K₂MnO₄暂定1，右侧K2个，KMnO₄配2。','左侧Mn2个，右侧已有1个，再配1个MnO₂。','左侧O8个，右侧前两种物质共6个O，剩余2个O由1个O₂补齐。'],'加热'],
['氧化铁与盐酸','Fe2O3 HCl','FeCl3 H2O',[1,6,2,3],'观察法','先配铁，再配氯，最后核对氢氧。',['Fe₂O₃定1，左侧Fe2个，FeCl₃配2。','右侧Cl为2×3＝6，HCl配6。','左侧H6个，H₂O配3；右侧O3个，与左侧相等。'],''],
['铝与盐酸','Al HCl','AlCl3 H2',[2,6,2,3],'奇数配偶法','氯化铝对应3个氢，H₂要求氢为偶数。',['若AlCl₃定1，需要3HCl，氢数为奇数。','AlCl₃配2，HCl配6，使H为偶数。','H₂配3，左侧Al配2。'],''],
['一氧化碳还原四氧化三铁','Fe3O4 CO','Fe CO2',[1,4,3,4],'定一法','定Fe₃O₄为1，利用碳守恒。',['Fe₃O₄定1，Fe配3。','CO与CO₂系数相同，每个CO变为CO₂多1个氧。','Fe₃O₄提供4个氧，CO与CO₂都配4。'],'高温'],
['氯化铁与氢氧化钙','FeCl3 Ca(OH)2','Fe(OH)3 CaCl2',[2,3,2,3],'原子团整体法＋最小公倍数法','OH原子团保持不变，找2和3的最小公倍数。',['OH数2和3的最小公倍数是6。','Ca(OH)₂配3，Fe(OH)₃配2。','右侧Fe2个，FeCl₃配2；左侧Ca3个，CaCl₂配3。','检查Cl左右各6个。'],''],
['氧化铁与硫酸','Fe2O3 H2SO4','Fe2(SO4)3 H2O',[1,3,1,3],'原子团整体法','把SO₄当作整体，先配硫酸根。',['Fe₂(SO₄)₃定1，有3个SO₄，H₂SO₄配3。','左侧H6个，H₂O配3。','左右Fe均为2，Fe₂O₃配1；氧均15个。'],''],
['硫酸铝与氢氧化钠','Al2(SO4)3 NaOH','Al(OH)3 Na2SO4',[1,6,2,3],'原子团整体法','先看SO₄，再依次配Na和Al。',['Al₂(SO₄)₃定1，有3个SO₄，Na₂SO₄配3。','右侧Na6个，NaOH配6。','左侧Al2个，Al(OH)₃配2。','OH左右均6个，核对所有元素。'],''],
['碳酸钠与盐酸','Na2CO3 HCl','NaCl H2O CO2',[1,2,2,1,1],'观察法','先配Na和Cl；CO₃已拆开，不能整体处理。',['Na₂CO₃定1，NaCl配2以配平Na。','右侧Cl2个，HCl配2。','H₂O配1、CO₂配1，分别配平H和C。','核对O：左侧3个，右侧1＋2＝3。'],''],
['乙醇完全燃烧','C2H5OH O2','CO2 H2O',[1,3,2,3],'定一法','先碳、再氢、最后氧，别漏掉乙醇中的氧。',['乙醇定1，C2个，CO₂配2。','乙醇H共6个，H₂O配3。','右侧O共2×2＋3＝7，乙醇自带1个O。','还需6个O，O₂配3。'],'点燃'],
['乙烷完全燃烧','C2H6 O2','CO2 H2O',[2,7,4,6],'定一法＋分数配平法','先碳、氢，最后氧；可以暂用分数。',['乙烷暂定1，C2个，CO₂配2。','H6个，H₂O配3。','右侧O共2×2＋3＝7，O₂暂配7/2。','所有系数同时乘2，得2、7、4、6。','核对C4、H12、O14，系数最简。'],'点燃']];
function parse(f){let i=0;function n(){let s='';while(i<f.length&&/\d/.test(f[i]))s+=f[i++];return s?+s:1}function group(){let a={};while(i<f.length&&f[i]!==')'){if(f[i]==='('){i++;let g=group();i++;let m=n();for(const k in g)a[k]=(a[k]||0)+g[k]*m}else{let m=f.slice(i).match(/^[A-Z][a-z]?/);if(!m)throw Error('Invalid formula '+f);i+=m[0].length;let k=m[0];a[k]=(a[k]||0)+n()}}return a}return group()}
function atoms(q,c){const sides=q.slice(1,3).map(s=>s.split(' '));let i=0;return sides.map(fs=>{let a={};for(const f of fs){let g=parse(f),v=c[i++];for(const k in g)a[k]=(a[k]||0)+g[k]*v}return a})}
const gcd=(a,b)=>b?gcd(b,a%b):a;function valid(q,c){if(c.length!==q[3].length||c.some(x=>!Number.isInteger(x)||x<=0)||c.reduce(gcd)!==1)return false;let [a,b]=atoms(q,c);return [...new Set([...Object.keys(a),...Object.keys(b)])].every(k=>a[k]===b[k])}
const sub=s=>s.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]);function eq(q,c){let i=0;return q.slice(1,3).map(s=>s.split(' ').map(f=>{let v=c?.[i++];return (v&&v!==1?v:'')+sub(f)}).join(' + ')).join(' → ')}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}function choices(q){let a=q[3],o=[a,a.map(x=>x*2)];for(let i=0;o.length<4&&i<a.length*4;i++){let b=a.slice();let j=i%a.length;b[j]=Math.max(1,b[j]+(i<a.length?1:i<2*a.length?-1:2));if(!valid(q,b)&&!o.some(c=>String(c)===String(b)))o.push(b)}return shuffle(o)}

