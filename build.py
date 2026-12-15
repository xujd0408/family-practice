from pathlib import Path
import json
here=Path(__file__).resolve().parent
def read(s):return (here/s).read_text(encoding='utf-8')
def js(s):return s.replace('</','<\\/')
page=read('index.template.html').replace('/* LEGACY_DATA */',read('legacy.js')).replace('/* MATH_DATA */','const MATH='+js(read('geometry.json'))+';').replace('/* GUIDE_DATA */',js(json.dumps(read('chemistry-guide.html'),ensure_ascii=False)))
extra=[json.loads(f.read_text(encoding='utf-8')) for f in sorted((here/'banks').glob('*.json'))]
page=page.replace('/* EXTRA_BANKS */',js(json.dumps(extra,ensure_ascii=False)))
out=here/'public' ;out.mkdir(exist_ok=True)
(out/'index.html').write_text(page,encoding='utf-8')
(out/'.nojekyll').touch()
