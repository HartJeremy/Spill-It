import json,re,sys,numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer,ENGLISH_STOP_WORDS
from sklearn.metrics.pairwise import cosine_similarity
c=json.load(open(sys.argv[1]))
# Remove recurring question scaffolding and legacy trailing instructions; compare content terms and phrase-shape.
stops=set(ENGLISH_STOP_WORDS)|set('p q name tell share want answer question group room player person people someone somebody something thing things most really kind sort type feel think ever always like would could favorite favourite pick choose one make way'.split())
synonyms={'movie':'film','films':'film','movies':'film','tv':'television','show':'television','drinks':'beverage','drink':'beverage','sips':'beverage','sip':'beverage','workplace':'work','job':'work','career':'work','friends':'friend','friendship':'friend','partner':'relationship','couples':'relationship','couple':'relationship','relationships':'relationship','schooldays':'childhood','kid':'childhood','child':'childhood','kids':'childhood','vacation':'travel','holiday':'travel','trip':'travel','trips':'travel','traveling':'travel','travelling':'travel','rules':'rule','regrets':'regret','mistakes':'mistake','failed':'failure','failing':'failure','embarrassed':'embarrassing','embarrassment':'embarrassing','humiliated':'embarrassing','scared':'fear','afraid':'fear','fears':'fear','worries':'worry','anxiety':'worry','worried':'worry','anxious':'worry','help':'support','helping':'support','helped':'support','assistance':'support','caring':'care','kindness':'care','appreciation':'gratitude','appreciate':'gratitude','grateful':'gratitude','thankful':'gratitude','praise':'compliment','compliments':'compliment','arguments':'disagreement','conflict':'disagreement','argument':'disagreement','disagree':'disagreement','boundaries':'boundary','limits':'boundary','expectations':'expectation','obligations':'obligation','responsibilities':'responsibility','dependable':'reliable','dependability':'reliable','reliability':'reliable','belonging':'included','inclusion':'included','welcome':'included','welcoming':'included','noticed':'notice','notices':'notice','noticing':'notice','habits':'habit','routine':'habit','ritual':'habit','traditions':'tradition','celebrating':'celebrate','celebration':'celebrate'}
def clean(s):
 s=re.sub(r'\{[pq]\}|share if you want|the room (?:chooses|judges|votes).*',' ',s.lower())
 t=re.findall(r"[a-z0-9]+",s)
 return ' '.join(synonyms.get(w,w) for w in t if w not in stops and len(w)>1)
texts=[clean(x['text']) for x in c]
a=TfidfVectorizer(ngram_range=(1,2),sublinear_tf=True).fit_transform(texts)
b=TfidfVectorizer(analyzer='char_wb',ngram_range=(3,5),sublinear_tf=True).fit_transform(texts)
A=cosine_similarity(a);B=cosine_similarity(b)
S=.76*A+.24*B
np.fill_diagonal(S,0)
pairs=[]
for i in range(len(c)):
 for j in range(i):
  if S[i,j]>=.30 or (i>=996 and S[i,j]>=.23):
   pairs.append((float(S[i,j]),i,j))
pairs.sort(reverse=True)
print('Cards:',len(c),'All unordered pairs:',len(c)*(len(c)-1)//2,'Flagged pairs:',len(pairs),'Flagged new/old or new/new:',sum(i>=996 for _,i,j in pairs))
with open(sys.argv[2],'w') as f:
 for v,i,j in pairs:
  f.write(f'{v:.3f} {i}/{j} {c[i]["pack"]} ({c[i]["type"]}): {c[i]["text"]}  |  {c[j]["pack"]} ({c[j]["type"]}): {c[j]["text"]}\n')
