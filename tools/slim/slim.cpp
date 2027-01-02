#include <vector>
#include <array>
#include <map>
#include <unordered_map>
#include <algorithm>
#include <numeric>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstdint>
using namespace std; typedef double D; struct V{D x,y,z;};
static V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};} static D dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static V cr(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static V un(V a){D l=sqrt(dot(a,a));return l>0?V{a.x/l,a.y/l,a.z/l}:V{0,0,0};} struct Pl{V n;D d;}; struct T{int v[3],c;bool on;};
int main(int ac,char**av){ FILE*f=fopen(av[1],"rb"),*o=fopen(av[2],"wb"); const D TOL=atof(av[3]),REL=atof(av[4]),THIN=atof(av[5]),CRE=cos(34*M_PI/180),KEEP=cos(33*M_PI/180); int nm; fread(&nm,4,1,f); fwrite(&nm,4,1,o); long a0=0,a1=0;
 for(int m=0;m<nm;m++){ int h[3]; fread(h,4,3,f); int nv=h[1],nt=h[2]; vector<float> P(nv*3); vector<int> C(nv),I(nt*4); fread(P.data(),4,nv*3,f); fread(C.data(),4,nv,f); fread(I.data(),4,nt*4,f);
  vector<V> X; vector<int> id(nv),cls; map<array<float,3>,int> mp; for(int i=0;i<nv;i++){array<float,3>k={P[i*3],P[i*3+1],P[i*3+2]};auto it=mp.emplace(k,(int)X.size());if(it.second){X.push_back({k[0],k[1],k[2]});cls.push_back(C[i]);}id[i]=it.first->second;}
  int n=X.size(); vector<T> R; vector<vector<int>> A(n); for(int i=0;i<nt;i++){T t{{id[I[i*4]],id[I[i*4+1]],id[I[i*4+2]]},I[i*4+3],true}; if(t.v[0]==t.v[1]||t.v[1]==t.v[2]||t.v[0]==t.v[2]){continue;} for(int k=0;k<3;k++)A[t.v[k]].push_back(R.size()); R.push_back(t);}
  auto nr=[&](int a,int b,int c){return un(cr(X[b]-X[a],X[c]-X[a]));}; vector<int> root(n); iota(root.begin(),root.end(),0); auto top=[&](int i){while(root[i]!=i)i=root[i]=root[root[i]];return i;}; for(auto&t:R){int a=top(t.v[0]),b=top(t.v[1]),c=top(t.v[2]);root[a]=root[b]=root[c]=min(a,min(b,c));}
  {map<int,vector<int>> G;for(size_t i=0;i<R.size();i++)G[top(R[i].v[0])].push_back(i);long cut=0;for(auto&g:G){auto&L=g.second;if(L.size()<8||L.size()>90)continue;V o=X[g.first],s{0,0,0},d{0,0,0};D al=0,vol=0,mx=0;for(int t:L){auto&r=R[t];V c=cr(X[r.v[1]]-X[r.v[0]],X[r.v[2]]-X[r.v[0]]);D l=sqrt(dot(c,c));al+=l;s.x+=c.x;s.y+=c.y;s.z+=c.z;vol+=dot(c,X[r.v[0]]-o);if(l>mx)mx=l,d=un(c);}
   if(sqrt(dot(s,s))>.25*al)continue;D up=0,dn=0;for(int t:L){auto&r=R[t];V c=cr(X[r.v[1]]-X[r.v[0]],X[r.v[2]]-X[r.v[0]]);D k=dot(un(c),d),l=sqrt(dot(c,c));if(k>.35)up+=l;if(k<-.35)dn+=l;}if(fabs(vol)/3/up>THIN||up+dn<.62*al||dn<.5*up)continue;
   for(int t:L){auto&r=R[t];if(dot(nr(r.v[0],r.v[1],r.v[2]),d)<=.35)r.on=false,cut++;}}
   if(cut){vector<T> K;for(auto&t:R)if(t.on)K.push_back(t);R=K;for(auto&a:A)a.clear();for(size_t i=0;i<R.size();i++)for(int k=0;k<3;k++)A[R[i].v[k]].push_back(i);}}
  vector<array<D,6>> B(n,{1e9,1e9,1e9,-1e9,-1e9,-1e9}); for(int i=0;i<n;i++){auto&b=B[top(i)];D q[3]={X[i].x,X[i].y,X[i].z};for(int k=0;k<3;k++){b[k]=min(b[k],q[k]);b[k+3]=max(b[k+3],q[k]);}}
  vector<D> tol(n); vector<char> lock(n,0),crease(n,0),dirty(n,1); for(int i=0;i<n;i++){auto&b=B[top(i)];tol[i]=min(TOL,REL*sqrt(pow(b[3]-b[0],2)+pow(b[4]-b[1],2)+pow(b[5]-b[2],2)));}
  vector<vector<Pl>> Q(n); auto add=[&](int v,Pl q){for(auto&a:Q[v])if(dot(a.n,q.n)>1-1e-9&&fabs(a.d-q.d)<tol[v]*.02)return;Q[v].push_back(q);};
  unordered_map<uint64_t,vector<int>> E; auto ek=[](int a,int b){return a<b?(uint64_t)a<<32|b:(uint64_t)b<<32|a;};
  for(size_t i=0;i<R.size();i++){auto&t=R[i];V q=nr(t.v[0],t.v[1],t.v[2]);bool mix=cls[t.v[0]]!=cls[t.v[1]]||cls[t.v[1]]!=cls[t.v[2]];for(int k=0;k<3;k++){add(t.v[k],{q,dot(q,X[t.v[k]])});if(mix)lock[t.v[k]]=1;E[ek(t.v[k],t.v[(k+1)%3])].push_back(i);}}
  for(auto&e:E){int a=e.first>>32,b=(int)(e.first&0xffffffff);auto&L=e.second;V q=nr(R[L[0]].v[0],R[L[0]].v[1],R[L[0]].v[2]);bool edge=L.size()!=2,sharp=edge;if(!edge){V r=nr(R[L[1]].v[0],R[L[1]].v[1],R[L[1]].v[2]);if(dot(q,r)<CRE)sharp=true;if(R[L[0]].c!=R[L[1]].c)edge=true;}
   if(sharp)crease[a]=crease[b]=1; if(edge){V g=un(cr(X[b]-X[a],q));Pl p{g,dot(g,X[a])};add(a,p);add(b,p);}}
  auto clean=[&](int v){auto&L=A[v];L.erase(remove_if(L.begin(),L.end(),[&](int t){return!R[t].on;}),L.end());};
  auto ring=[&](int v){vector<int> u;for(int t:A[v])for(int k=0;k<3;k++)if(R[t].v[k]!=v)u.push_back(R[t].v[k]);sort(u.begin(),u.end());u.erase(unique(u.begin(),u.end()),u.end());return u;};
  for(int pass=0;pass<20;pass++){long ch=0;for(int v=0;v<n;v++){if(!dirty[v]||lock[v])continue;dirty[v]=0;clean(v);if(A[v].empty()||Q[v].size()>120)continue;auto N=ring(v);int best=-1;D bc=1e99;
    for(int u:N){if(cls[u]!=cls[v]||(crease[v]&&!crease[u]))continue;D e=0;for(auto&p:Q[v]){e=max(e,fabs(dot(p.n,X[u])-p.d));if(e>tol[v])break;}if(e>tol[v])continue;V d=X[u]-X[v];D c=e*1e3/tol[v]+sqrt(dot(d,d));if(c>=bc)continue;
     clean(u);int sh=0,cm=0;for(int t:A[v])for(int k=0;k<3;k++)if(R[t].v[k]==u)sh++;auto M=ring(u);for(int q:N)if(q!=u&&binary_search(M.begin(),M.end(),q))cm++;if(cm!=sh)continue;
     bool ok=true;map<uint64_t,vector<pair<V,int>>> W;auto put=[&](const int*w,V q){for(int k=0;k<3;k++)W[ek(w[k],w[(k+1)%3])].push_back({q,0});};
     for(int t:A[v]){auto&r=R[t];if(r.v[0]==u||r.v[1]==u||r.v[2]==u)continue;int w[3];for(int k=0;k<3;k++)w[k]=r.v[k]==v?u:r.v[k];V g=cr(X[w[1]]-X[w[0]],X[w[2]]-X[w[0]]);D l=sqrt(dot(g,g)),lm=0;for(int k=0;k<3;k++){V s=X[w[(k+1)%3]]-X[w[k]];lm=max(lm,dot(s,s));}if(l<1e-4*lm||l<1e-14){ok=false;break;}V q=un(g);if(dot(q,nr(r.v[0],r.v[1],r.v[2]))<.86){ok=false;break;}put(w,q);}
     if(!ok)continue;auto side=[&](int x){for(int t:A[x]){auto&r=R[t];if(!r.on||r.v[0]==v||r.v[1]==v||r.v[2]==v)continue;V q=nr(r.v[0],r.v[1],r.v[2]);for(int k=0;k<3;k++){auto it=W.find(ek(r.v[k],r.v[(k+1)%3]));if(it!=W.end())it->second.push_back({q,t+1});}}};
     vector<int> S=N;for(int x:S)side(x);for(auto&w:W){int a=w.first>>32,b=(int)(w.first&0xffffffff);if(crease[a]&&crease[b])continue;V*q0=0;auto&L=w.second;for(size_t i=0;i<L.size()&&ok;i++)for(size_t j=i+1;j<L.size();j++)if(L[i].second!=L[j].second||!L[i].second)if(dot(L[i].first,L[j].first)<KEEP){ok=false;break;}(void)q0;if(!ok)break;}
     if(ok){best=u;bc=c;}}
    if(best<0)continue;for(int t:A[v]){auto&r=R[t];if(r.v[0]==best||r.v[1]==best||r.v[2]==best){r.on=false;continue;}for(int k=0;k<3;k++)if(r.v[k]==v)r.v[k]=best;A[best].push_back(t);}for(auto&p:Q[v])add(best,p);for(int u:N)dirty[u]=1;A[v].clear();ch++;}
   if(!ch)break;}
  vector<int> nw(n,-1);vector<float> op;vector<int> oi;for(auto&t:R)if(t.on){for(int k=0;k<3;k++){int&w=nw[t.v[k]];if(w<0){w=op.size()/3;V p=X[t.v[k]];op.push_back(p.x);op.push_back(p.y);op.push_back(p.z);}oi.push_back(w);}oi.push_back(t.c);}
  int g[3]={h[0],(int)op.size()/3,(int)oi.size()/4};fwrite(g,4,3,o);fwrite(op.data(),4,op.size(),o);fwrite(oi.data(),4,oi.size(),o);a0+=nt;a1+=g[2];if(ac>6)printf("  #%d %d -> %d\n",h[0],nt,g[2]);}
 fclose(o);printf("sai số %g: %ld -> %ld tam giác (-%.0f%%)\n",TOL,a0,a1,100.*(a0-a1)/a0);}
