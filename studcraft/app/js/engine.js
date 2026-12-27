typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),l=arguments[2],u=l===void 0?t:l>>0,s=u<0?Math.max(t+u,0):Math.min(u,t);i<s;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var w=Math.imul,R7=ArrayBuffer.isView,ml=Math.clz32;N2(L7,"CharSequence"),N2(ga,"Comparable"),P(T7,"Number"),N2(P3,"Sequence"),P(z7,o,o,o,[P3]),P(W7),V0(Rl),P(u4,"Char",o,o,[ga]),N2(z1,"Collection"),N2(En,"Set",o,o,[z1]),N2(Y0,"List",o,o,[z1]),N2(m3,"Entry"),N2(r0,"Map"),N2(Bn,"MutableIterable"),V0(Ll),P(G1,"Enum",o,o,[ga]),V0(Tl),P(r1,"Long",o,T7,[ga]),N2(W1,"FunctionAdapter"),N1(ku,"Digit"),N1(mu,"Letter"),N2(F1,"Comparator"),N1(v9,"Unit"),P(c4,"AbstractCollection",o,o,[z1]),P(an,"AbstractMutableCollection",o,c4,[z1,Bn]),P(Vr,"IteratorImpl"),P(Iu,"ListIteratorImpl",o,Vr),P(m4,"AbstractMutableList",o,an,[z1,Bn,Y0]),N2(Hn,"RandomAccess"),P(or,"SubList",o,m4,[Hn]),P(S4,"AbstractMap",o,o,[r0]),P(_r,"AbstractMutableMap",o,S4,[r0]),P(In,"AbstractMutableSet",o,an,[z1,En,Bn]),V0(Mu),P(n2,"ArrayList",V,m4,[z1,Bn,Y0,Hn]),P(o4,"HashMap",x0,_r,[r0]),P(C3,"HashMapKeys",o,In,[z1,En,Bn]),P(en,"HashMapValues",o,an,[z1,Bn]),P(ln,"HashMapEntrySetBase",o,In,[z1,En,Bn]),P(d9,"HashMapEntrySet",o,ln),P(Ia),P(I3,"HashMapKeysDefault",o,In),P(qa),P(q3,"HashMapValuesDefault",o,an),P(Xn,"HashSet",Aa,In,[z1,En,Bn]),V0(Qu),P(qn,"Itr"),P(k9,"KeysItr",o,qn),P(p9,"ValuesItr",o,qn),P(xa,"EntriesItr",o,qn),P(n6,"EntryRef",o,o,[m3]);function rc(n){var r;n:{var t;if(O(n,z1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,l;if(i!=null&&O(i,m3)?l=this.v6(i):l=!1,!l){r=!1;break n}}r=!0}return r}N2(Zu,"InternalMap"),P(r2,"InternalHashMap",w9,o,[Zu]),P(hr,"LinkedHashMap",j0,o4,[r0]),N1(Vu,"EmptyHolder"),P(An,"LinkedHashSet",cr,Xn,[z1,En,Bn]),N2(jt,"Continuation"),P(Je,"InterceptedCoroutine",o,o,[jt]),P(x3,"CoroutineImpl",o,Je,[jt]),N1(ct,"CompletedContinuation",o,o,[jt]),P(E9,o,o,x3),P($n,"Exception",ls,Error),P(_4,"RuntimeException",as,$n),P(dt,"UnsupportedOperationException",Kn,_4),P(dr,"IllegalArgumentException",rs,_4),P(wt,"NoSuchElementException",C2,_4),P(gt,"IndexOutOfBoundsException",ss,_4),P(r6,"IllegalStateException",vs,_4),P(kt,"ConcurrentModificationException",B9,_4),P(pt,"ArithmeticException",_s,_4),P(mt,"NumberFormatException",hs,dr),P(bt,"Error",ds,Error),P(Ze,"NoWhenBranchMatchedException",I9,_4),P(Ve,"NullPointerException",q9,_4),P(n8,"ClassCastException",A9,_4),P(gr,"KClassImpl"),P(t8,"PrimitiveKClassImpl",o,gr),N1(gs,"NothingKClassImpl",o,gr),N2(Ma,"KProperty1"),P(Pa,"CharacterCodingException",ps,$n),P(Z2,"StringBuilder",I2,o,[L7]),V0(l8),P(sn,"Regex"),P(j9,"RegexOption",o,G1),P(a6,"MatchGroup"),N2(si,"MatchNamedGroupCollection",o,o,[z1]),P(Et,o,o,c4,[si]),P(b4,"AbstractList",o,c4,[Y0]),P(s8,o,o,b4),P(e6),P(i6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(l6,"AbstractIterator"),P(Ct,"SubList",o,b4,[Hn]),P(It,"IteratorImpl"),P(Rs,"ListIteratorImpl",o,It),V0(M3),P(_8),P(h8),V0(Fs),P(u6,"AbstractSet",o,c4,[En]),P(qt,o,o,u6),P(At,o,o,c4),V0(c8),V0(Ns),P(g2,"ArrayDeque",L9,m4),N1(w8,"EmptyIterator"),N1(y4,"EmptyList",o,o,[Y0,Hn]),P(Er,"IndexedValue"),P(z9,"IndexingIterable"),P(g8,"IndexingIterator"),N2(Ws,"MapWithDefault",o,o,[r0]),N1(R4,"EmptyMap",o,o,[r0]),P(k8,"IntIterator"),P(p8,"SequenceScope",o,o,o,[1]),P(j3,"SequenceBuilderIterator",j3,p8,[jt],[1]),P(m8),P(b8,"TransformingSequence",o,o,[P3]),P(y8),P(E8,"FilteringSequence",o,o,[P3]),N2(W9,"DropTakeSequence",o,o,[P3]),P(B8),P(Pt,"DropSequence",o,o,[P3,W9]),N1(fn,"EmptySet",o,o,[En]),P(K9,o,o,l6),P(L4,"RingBuffer",o,b4,[Hn]),Cd(s6,x3,o,[1]),N1(C8,"ReverseOrderComparator",o,o,[F1]),N1(I8,"NaturalOrderComparator",o,o,[F1]),P(v6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(Zs,"Key");function _C(n){}N2(ik,"ContinuationInterceptor"),N1(Da,"EmptyCoroutineContext"),P(q8,"CoroutineSingletons",o,G1),P(Br,"EnumEntriesList",o,b4,[Y0,Hn]),V0(tv),P(Yn,"IntProgression"),P(Q4,"IntRange",o,Yn),P(A8,"IntProgressionIterator",o,k8),V0(ni),N1(fv,"State"),P(R8,"LinesIterator"),P(L8),P(T8,"DelimitedRangesSequence",o,o,[P3]),P(ui,o,o,o,[P3]),P(Wa,"UnsafeLazyImpl"),N1(hv,"UNINITIALIZED_VALUE"),V0(dv),P(S3,"Failure"),P(F8,"NotImplementedError",F8,bt),P(Cr,"Pair"),P(s2,"Triple"),P(St,"BrickMarketplace",o,G1),P(n3,"MarketplaceQuote"),P(_6,"CostSuggestionActionType",o,G1),P(jn,"CostSavingSuggestion"),P(h6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(R3,"MarketplaceCartBuilder"),P(c6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(d6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(Ir,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(L3,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(w6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(Xa),N1(Tt,"MosaicConverterEngine"),P(D8,"MarketplaceCsvFormat",o,G1),N1(Sn,"MosaicExporter"),P(O3,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(D3,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(g6,"GeminiModelFailover",o,o,o,[2]),N1(Ei,"ImageRequestParser"),P(z8,"AvailabilityTier",o,G1),P(q1,"BrickColor"),P(a3,"PalettePreset",o,G1),P(K1,"BrickPartType",o,G1),P(Ja,"BuildStyle",o,G1),V0(_o),P(p6,"BackingSystem",o,G1),P(G8,"RarityPreference",o,G1),N1(_n,"BrickCatalog"),V0(Uo),P(t4,"SizePreset"),P(T4,"MosaicConfig",T4),P(F4,"PlacedPiece"),P(Tn,"TechnicPinConnection"),P(a7,"ValidationSeverity",o,G1),P(b6,"ValidationCategory",o,G1),P(C4,"ValidationIssue"),P(Wt,"ValidationReport"),P(hn,"PartBomLine"),P(W3,"StepFocusRegion"),P(Ut,"PlacedBefore",o,u6),P(cn,"BuildStep"),P(Xt,"PricingSummary"),P(U3,"MosaicResult"),P(e7,"PartCondition",o,G1),P(G2,"ByteSink",G2),N1(re,"Checksums"),P(Kt,"Bits"),N1(l7,"Deflate"),N1(u7,"ZipArchive"),N1(r5,"PngEncoder"),P(e5,"EdgeMode",o,G1),P(l5,"ImageFit",o,G1),P(Z4,"StudRect"),V0(b_),P(O4,"EdgeBuffer",O4),P($t,"SetStudStyle",o,G1),V0(o5),P(B6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(D4,"BuildExtras",D4),N1(te,"ImageSharpen"),P(l3,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(xr,"sam$kotlin_Comparator$0",o,o,[F1,W1]),V0(u3),P(Zt,"BuildLevel",o,G1),P(ee,"SetShortageException",o,$n),P(b5,"SetPoolLine"),P(W_,"SetContribution"),P(U_,"SetBuildReport"),P(X_,"SetFit"),P(y5,"StudPlan"),P(I6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(H3,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(q6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(N4,"ExtrasEngine"),N1(w7,"ConstrainedSolver"),N1(B5,"FramePartShapes"),P(k7,"Part3D"),P(K_,"Label"),P($_,"Picture"),P(J_,"Mesh"),P(A6,"DoubleList",A6),P(Pr,"IntList",Pr),N1(Vt,"FrameRender3D"),N1(p7,"FrameScene"),P(gn,"PdfPageWriter"),N1(b7,"PdfFont"),P(y7,"PageBuilder"),P(ra,"PartPictures",ra),P(ah,"FrameLine"),P(lh,"StepGroup"),P(M6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(P6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(j6,"InstructionPdf"),N1(N5,"MosaicRasterSize"),N1(fe,"BrickColorIds"),N1(oe,"BrickColorQuery"),P(he,"MirrorMode",o,G1),P(p2,"MosaicEditSession"),P(L6,"PixelImage"),N1(T6,"ImageTweaks"),P(A0,"FramePiece"),P(aa,"KitLine"),P(s3,"Kit"),P(ce),N1(T2,"MosaicFrame"),P(de,"IndexedImage"),P(O6,"Painter"),P(D6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(N6,"MosaicRaster"),P($5,"PixelDesign"),P(ea,"PixelDesignException",o,r6),P(Z5,"MiniJson"),P(G6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P(we),P(ge),N1(Z3,"PixelDesignAi"),P(ia,"Grid"),P(ke,"Resolved"),P(Tr,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(W6,"PlateBacking"),P(U6,"ProExportKind",o,G1),N1(X6,"ExportText"),P(H6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(f3,"LDrawModel"),N1(tl,"StudioPackage"),N1(x7,"ProExports"),P(ye,"RbColor"),V0(Rh),P(Ee,"RbPart"),V0(il),P(V3,"RebrickableCatalog"),P(Fh,"ColorRow"),P(Oh,"PartRow"),V0(ul),P(K6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),P($6,"RebrickableImporter",$6),N1(vl,"Csv"),P(nr,"StudPart"),N1(_3,"Rebrickable"),N1(G4,"StudParts"),P(hl,"MiniJson"),P(zh,"SetPartInfo"),P(Gh,"SetColorInfo"),P(Wh,"MosaicSetInfo"),V0(cl),P(Uh,"SetCatalog"),N1(Be,"SetLibrary"),P(c3,"PoolKey"),P(J6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),V0(P7),P(Ce,"PiecePool"),P(Xh,"SetSuggestion"),P(zr,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(va,"SetSuggester"),P(rr,"PickABrickRegion",o,G1),P(j7,"Bitmap"),N1(qe,"Color"),P(tr,"WebConfig"),P(Y6,"sam$kotlin_Comparator$0",o,o,[F1,W1]),N1(P1,"WebBridge"),V0(pl),P(g3,"Json");function L7(){}function ga(){}function T7(){}function tc(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,l=n.length-1|0;if(i<=l)do{var u=i;if(i=i+1|0,u1(r,n[u]))return u}while(i<=l)}return-1}function Pe(n){return n.length-1|0}function ac(n){return new Q4(0,ec(n))}function ec(n){return n.length-1|0}function ic(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,lc(n,I2(),r,t,a,e,i,l).toString()}function lc(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)ev(r,h,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function uc(n){return new Q4(0,oc(n))}function sc(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function bl(n){switch(n.length){case 0:return o0();case 1:return Q2(n[0]);default:return _c(n)}}function yl(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,hc(n,I2(),r,t,a,e,i,l).toString()}function El(n){switch(n.length){case 0:return Pn();case 1:return Ca(n[0]);default:return cc(n,m9(n.length))}}function Bl(n){var r;switch(n.length){case 0:r=o0();break;case 1:r=Q2(n[0]);break;default:var t=n.slice();r=Qr(t);break}return r}function vc(n){switch(n.length){case 0:return Pn();case 1:return Ca(n[0]);default:return Cl(n,m9(n.length))}}function fc(n){return dc(n,V())}function oc(n){return n.length-1|0}function _c(n){for(var r=S1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function hc(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)u!=null?r.e(u(h)):r.e(h.toString());else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function cc(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function Cl(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function dc(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,e!=null&&r.i(e)}return r}function wc(n,r){return gc(n,r)>=0}function Il(n){var r;switch(n.length){case 0:throw u2("Array is empty.");case 1:r=n[0];break;default:throw b1("Array has more than one element.")}return r}function gc(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function ql(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function d2(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,kc(n,I2(),r,t,a,e,i,l).toString()}function kc(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=n.j();n:for(;f.k();){var _=f.l();if(s=s+1|0,s>1&&r.e(t),i<0||s<=i)ev(r,_,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function n4(n){if(n.m())throw u2("List is empty.");return n.n(0)}function ur(n){if(O(n,z1)){var r;switch(n.o()){case 0:r=Pn();break;case 1:var t;O(n,Y0)?t=n.n(0):t=n.j().l(),r=Ca(t);break;default:r=je(n,m9(n.o()));break}return r}return Jg(je(n,cr()))}function yn(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw b1(a1(t))}if(r===0)return o0();if(O(n,z1)){if(r>=n.o())return Gn(n);if(r===1)return Q2(N7(n))}var a=0,e=S1(r),i=n.j();n:for(;i.k();){var l=i.l();if(e.i(l),a=a+1|0,a===r)break n}return D9(e)}function R0(n,r){if(O(n,z1)){if(n.o()<=1)return Gn(n);var t=fr(n),a=ft(t)?t:o1();return Fd(a,r),Qr(a)}var e=Se(n);return Kd(e,r),e}function Al(n,r){return Ac(n,r,r,!0)}function Ur(n){return Gn(xc(n))}function K2(n,r){if(O(r,z1)){var t=S1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=We(n);return Y4(a,r),a}}function F7(n){if(n.m())throw u2("List is empty.");return n.n(yr(n))}function O7(n){return n.m()?null:n.n(0)}function xl(n){return new z7(n)}function sr(n){if(O(n,z1)){if(n.o()<=1)return Gn(n);var r=fr(n),t=ft(r)?r:o1();return Od(t),Qr(t)}var a=Se(n);return $d(a),a}function pc(n,r){var t=n.j();if(!t.k())throw C2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function mc(n,r){var t=n.j();if(!t.k())throw C2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)>0&&(a=e)}return a}function Ml(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function bc(n){return R0(n,tk())}function D7(n){return We(n)}function ka(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function yc(n){return new z9(Sc(n))}function Ec(n){var r;if(O(n,z1)?r=n.o()<=1:r=!1,r)return Gn(n);var t=Se(n);return Dd(t),t}function Bc(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw b1(a1(t))}if(r===0)return Gn(n);var a;if(O(n,z1)){var e=n.o()-r|0;if(e<=0)return o0();if(e===1)return Q2(Mc(n));if(a=S1(e),O(n,Y0)){if(O(n,Hn)){var i=r,l=n.o();if(i<l)do{var u=i;i=i+1|0,a.i(n.n(u))}while(i<l)}else for(var s=n.q(r);s.k();){var f=s.l();a.i(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.i(c):_=_+1|0}return D9(a)}function N7(n){if(O(n,Y0))return n4(n);var r=n.j();if(!r.k())throw u2("Collection is empty.");return r.l()}function Cc(n){if(O(n,Y0))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function w2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Ic(n,r){var t=Hg(r);if(t.m())return Gn(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.i(i)}return a}function Gn(n){if(O(n,z1)){var r;switch(n.o()){case 0:r=o0();break;case 1:var t;O(n,Y0)?t=n.n(0):t=n.j().l(),r=Q2(t);break;default:r=D7(n);break}return r}return D9(Se(n))}function qc(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function je(n,r){for(var t=n.j();t.k();){var a=t.l();r.i(a)}return r}function Se(n){return O(n,z1)?D7(n):je(n,V())}function Ac(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,Qg(r,t);var e;if(O(n,Hn)?e=O(n,Y0):e=!1,e){var i=n.o(),l=(i/t|0)+((i%t|0)===0?0:1)|0,u=S1(l),s=0;n:for(;0<=s&&s<i;){var f=e2(r,i-s|0);if(f<r&&!a)break n;var _=S1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var d=n.n(c+s|0);_.i(d)}while(h<f);u.i(_),s=s+t|0}return u}for(var g=V(),k=Zg(n.j(),r,t,a,!1);k.k();){var p=k.l();g.i(p)}return g}function xc(n){var r;return O(n,z1)?r=qw(n):r=je(n,cr()),r}function Mc(n){if(O(n,Y0))return F7(n);var r=n.j();if(!r.k())throw u2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function Pc(n){if(O(n,Y0))return jc(n);var r=n.j();if(!r.k())throw u2("Collection is empty.");var t=r.l();if(r.k())throw b1("Collection has more than one element.");return t}function jc(n){var r;switch(n.o()){case 0:throw u2("List is empty.");case 1:r=n.n(0);break;default:throw b1("List has more than one element.")}return r}function z7(n){this.s_1=n}v(z7).j=function(){return this.s_1.j()};function Sc(n){return function(){return n.j()}}function P4(n,r){return r<=-2147483648?av().t_1:B3(n,r-1|0)}function G7(n,r){return Na.u(n,r,-1)}function e2(n,r){return n>r?r:n}function c0(n,r){return n<r?r:n}function Xr(n,r){return n<r?r:n}function Hr(n,r,t){if(r>t)throw b1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function x1(n,r,t){if(r>t)throw b1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function et(n,r,t){if(r>t)throw b1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function Wn(n,r){return _k(r>0,r),Na.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function Pl(n,r){return new b8(n,r)}function Rc(n,r){return new E8(n,!0,r)}function Lc(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw b1(a1(t))}var a;return r===0?a=n:O(n,W9)?a=n.y(r):a=new Pt(n,r),a}function Tc(n){var r=n.j();if(!r.k())return o0();var t=r.l();if(!r.k())return Q2(t);var a=V();for(a.i(t);r.k();)a.i(r.l());return a}function Fc(n,r){return Oc(new b8(n,r))}function jl(n){return new W7(n)}function Oc(n){var r=Dc(n,Nc);return O(r,P3)?r:o1()}function Dc(n,r){return new E8(n,!1,r)}function W7(n){this.z_1=n}v(W7).j=function(){return this.z_1.j()};function Nc(n){return n==null}function X4(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw b1(a1(t))}return h4(n,0,e2(r,n.length))}function zc(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw b1(a1(t))}return X4(n,c0(n.length-r|0,0))}function Gc(n){return C1(n)===1?D2(n,0):null}function hC(n){return n}function cC(n){return n}function Wc(n){var r=n&65535;return r}function y2(n,r){return n-r|0}function Uc(n,r){return y2(n.a1_1,r instanceof u4?r.a1_1:o1())}function Sl(n,r){return r9(n+r|0)}function vr(n,r){return n-r|0}function S2(n){return n}function $2(n){return String.fromCharCode(n)}function Xc(n,r){return r instanceof u4?n===r.a1_1:!1}function Hc(n){return n}function Rl(){U7=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var U7;function Kc(){return U7==null&&new Rl,U7}function u4(n){Kc(),this.a1_1=n}v(u4).l1=function(n){return y2(this.a1_1,n)},v(u4).d=function(n){return Uc(this,n)},v(u4).toString=function(){return $2(this.a1_1)},v(u4).equals=function(n){return Xc(this.a1_1,n)},v(u4).hashCode=function(){return Hc(this.a1_1)};function z1(){}function En(){}function Y0(){}function m3(){}function r0(){}function Bn(){}function Ll(){}var Re;function dC(){return Re}function G1(n,r){this.x1_1=n,this.y1_1=r}v(G1).z1=function(n){return r4(this.y1_1,n.y1_1)},v(G1).d=function(n){return this.z1(n instanceof G1?n:o1())},v(G1).equals=function(n){return this===n},v(G1).hashCode=function(){return cd(this)},v(G1).toString=function(){return this.x1_1};function J2(n){var r=n==null?null:a1(n);return r??"null"}function Tl(){X7=this,this.a2_1=new r1(0,-2147483648),this.b2_1=new r1(-1,2147483647),this.c2_1=8,this.d2_1=64}var X7;function $c(){return X7==null&&new Tl,X7}function r1(n,r){$c(),T7.call(this),this.e2_1=n,this.f2_1=r}v(r1).g2=function(n){return y3(this,n)},v(r1).d=function(n){return this.g2(n instanceof r1?n:o1())},v(r1).toString=function(){return Te(this,10)},v(r1).equals=function(n){var r;return n instanceof r1?r=K4(this,n):r=!1,r},v(r1).hashCode=function(){return rd(this)},v(r1).valueOf=function(){return j4(this)};function Jc(n){var r;return n<0?r=-n:r=n,r}function W1(){}function Kr(n){var r="BooleanArray",t=Yc(Array(n),!1);return t.$type$=r,t}function Yc(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function p4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function H7(){return $r(),Fl}var Fl;function K7(){return $r(),Ol}var Ol,Qc;function pa(){return $r(),Dl}var Dl;function $7(){return $r(),Nl}var Nl;function zl(){return $r(),Gl}var Gl;function Zc(n){return $r(),K7()[0]=n,new r1(pa()[$7()],pa()[zl()])}function X0(n){return $r(),(n|0)===n?U1(n):(K7()[0]=n,w(pa()[zl()],31)+pa()[$7()]|0)}var Wl;function $r(){Wl||(Wl=!0,Fl=new ArrayBuffer(8),Ol=new Float64Array(H7()),Qc=new Float32Array(H7()),Dl=new Int32Array(H7()),K7()[0]=-1,Nl=pa()[0]!==0?1:0,Gl=1-$7()|0)}function b3(){return b0(),Ul}var Ul;function Le(){return b0(),Xl}var Xl;function Hl(){return b0(),Kl}var Kl;function Vc(){return b0(),$l}var $l;function Un(){return b0(),Jl}var Jl;function Yl(){return b0(),Ql}var Ql,nd;function y3(n,r){if(b0(),K4(n,r))return 0;var t=tn(n),a=tn(r);return t&&!a?-1:!t&&a?1:tn(Jr(n,r))?-1:1}function H4(n){return b0(),n.e2_1}function j4(n){return b0(),n.f2_1*4294967296+td(n)}function Te(n,r){if(b0(),Yr(n))return"0";if(tn(n))if(K4(n,Un())){var t=p0(r),a=v4(n,t),e=H4(Jr(R2(a,t),n)),i=Te(a,r);return i+e.toString(r)}else return"-"+Te(s4(n),r);for(var l=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,u=it(Math.pow(r,l)),s=n,f="";;){var _=v4(s,u),h=H4(Jr(s,R2(_,u))),c=h.toString(r);if(s=_,Yr(s))return c+f;for(;c.length<l;)c="0"+c;f=c+f}}function K4(n,r){return b0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function rd(n){return b0(),n.e2_1^n.f2_1}function p0(n){return b0(),new r1(n,n<0?-1:0)}function tn(n){return b0(),n.f2_1<0}function Jr(n,r){return b0(),Y2(n,s4(r))}function td(n){return b0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function Yr(n){return b0(),n.f2_1===0&&n.e2_1===0}function R2(n,r){if(b0(),Yr(n))return b3();if(Yr(r))return b3();if(K4(n,Un()))return Zl(r)?Un():b3();if(K4(r,Un()))return Zl(n)?Un():b3();if(tn(n)){var t;return tn(r)?t=R2(s4(n),s4(r)):t=s4(R2(s4(n),r)),t}else if(tn(r))return s4(R2(n,s4(r)));if(Vl(n,Yl())&&Vl(r,Yl()))return it(j4(n)*j4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,l=n.e2_1&65535,u=r.f2_1>>>16|0,s=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,d=0,g=0;return g=g+w(l,_)|0,d=d+(g>>>16|0)|0,g=g&65535,d=d+w(i,_)|0,c=c+(d>>>16|0)|0,d=d&65535,d=d+w(l,f)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+w(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(l,s)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((w(a,_)+w(e,f)|0)+w(i,s)|0)+w(l,u)|0)|0,h=h&65535,new r1(d<<16|g,h<<16|c)}function s4(n){return b0(),Y2(ad(n),new r1(1,0))}function it(n){if(b0(),Zr(n))return b3();if(n<=-9223372036854776e3)return Un();if(n+1>=9223372036854776e3)return Vc();if(n<0)return s4(it(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new r1(t,a)}function Y2(n,r){b0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,l=r.f2_1>>>16|0,u=r.f2_1&65535,s=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,d=0;return d=d+(i+f|0)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+(e+s|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+u|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+l|0)|0,_=_&65535,new r1(c<<16|d,_<<16|h)}function Zl(n){return b0(),(n.e2_1&1)===1}function Vl(n,r){return b0(),y3(n,r)<0}function ad(n){return b0(),new r1(~n.e2_1,~n.f2_1)}function v4(n,r){if(b0(),Yr(r))throw us("division by zero");if(Yr(n))return b3();if(K4(n,Un())){if(K4(r,Le())||K4(r,Hl()))return Un();if(K4(r,Un()))return Le();var t=ma(n,1),a=ed(v4(t,r),1);if(K4(a,b3()))return tn(r)?Le():Hl();var e=Jr(n,R2(r,a));return Y2(a,v4(e,r))}else if(K4(r,Un()))return b3();if(tn(n)){var i;return tn(r)?i=v4(s4(n),s4(r)):i=s4(v4(s4(n),r)),i}else if(tn(r))return s4(v4(n,s4(r)));for(var l=b3(),u=n;ld(u,r);){for(var s=j4(u)/j4(r),f=Math.max(1,Math.floor(s)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=it(f),d=R2(c,r);tn(d)||id(d,u);)f=f-h,c=it(f),d=R2(c,r);Yr(c)&&(c=Le()),l=Y2(l,c),u=Jr(u,d)}return l}function ma(n,r){b0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new r1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function ed(n,r){b0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new r1(0,n.e2_1<<(t-32|0))}function id(n,r){return b0(),y3(n,r)>0}function ld(n,r){return b0(),y3(n,r)>=0}function nu(n,r){return b0(),Jr(n,R2(v4(n,r),r))}function lt(n,r){return b0(),new r1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function ud(n,r){return b0(),new r1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function Fe(n){b0();var r;return n instanceof r1?r=n:r=it(n),r}function sd(n){return b0(),vt(n)&&n.$type$==="LongArray"}function vd(n){return b0(),n!=null?sd(n):!1}var ru;function b0(){if(!ru){ru=!0,Ul=p0(0),Xl=p0(1),Kl=p0(-1),$l=new r1(-1,2147483647),Jl=new r1(0,-2147483648),Ql=p0(16777216);var n=Array;nd=new t8(n,"LongArray",vd)}}function D2(n,r){var t;return J7(n)?t=I1(n,r):t=n.b(r),t}function J7(n){return typeof n=="string"}function I1(n,r){return n.charCodeAt(r)}function C1(n){var r;return J7(n)?r=n.length:r=n.a(),r}function E3(n,r,t){var a;return J7(n)?a=h4(n,r,t):a=n.c(r,t),a}function fd(n){return ic(n,", ","[","]",o,o,_d)}function tu(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!_u(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var l=e;if(e=e+1|0,!u1(t[l],a[l]))return!1}while(e<i);return!0}function od(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=w(t,31)+M1(r[i])|0}while(a<e);return t}function _d(n){return a1(n)}function r4(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=au(n,r):r instanceof r1?a=au(n,j4(r)):a=eu(n,r),t=a;break;case"string":case"boolean":case"bigint":t=eu(n,r);break;default:t=hd(n,r);break}return t}function au(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function eu(n,r){return n<r?-1:n>r?1:0}function hd(n,r){return n.d(r)}function cd(n){return Y7(n)}function Y1(n){return n=n===o?null:n,Object.create(n)}function wC(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function Y7(n){if(!("kotlinHashCodeValue$"in n)){var r=iu(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function iu(){return Math.random()*4294967296|0}function a1(n){var r;return n==null?r="null":_u(n)?r="[...]":typeof n.toString!="function"?r=dd(n):r=n.toString(),r}function dd(n){return Object.prototype.toString.call(n)}function u1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(t9(n)&&t9(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!vt(n.$bound)||!vt(r.$bound))return!1;var i=n.$bound,l=r.$bound;return tu(i,l)}return n===r}function M1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():Y7(n);break;case"function":t=t9(n)?wd(n):Y7(n);break;case"number":t=X0(n);break;case"boolean":t=E2(n);break;case"string":t=i2(String(n));break;case"bigint":t=gd(n);break;case"symbol":t=kd(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function wd(n){var r=n.$flags;r=w(31,r)+M1(n.$id)|0;var t=w(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&vt(e)){var i=e;r=w(31,r)+od(i)|0}return r}function E2(n){return n?1231:1237}function i2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var l=n.charCodeAt(i);r=w(r,31)+l|0}while(i!==e);return r}function gd(n){var r=BigInt(32),t=BigInt(4294967295),a=Jc(n),e=0,i;n<0?i=-1:i=1;var l=i;n:for(;;){if(a==0)break n;var u=a&t,s=Number(u);e=w(31,e)+s|0,a=a>>r}return w(e,l)}function kd(n){var r=pd(n)?md():bd(),t=r.get(n);if(t!==o)return t;var a=iu();return r.set(n,a),a}function pd(n){return Symbol.keyFor(n)!=o}function md(){return Q7===o&&(Q7=new Map),Q7}function bd(){return Z7===o&&(Z7=new WeakMap),Z7}var Q7,Z7;function gC(n){var r="Should be lowered";throw z0(a1(r))}function kC(n){var r="Should be lowered";throw z0(a1(r))}function t0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function v(n){return n.prototype}function yd(n,r){var t;if(lu(n)){var a;if(lu(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function lu(n){return n===o}function Oe(n,r,t){V7(n,"message",yd(r,t)),V7(n,"cause",t),V7(n,"name",Object.getPrototypeOf(n).constructor.name)}function V7(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function Cn(){throw I9()}function Ed(){throw q9()}function o1(){throw A9()}function H0(n){var r;return n==null?Ed():r=n,r}function pC(){return su()}function uu(n,r,t,a,e,i){var l=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:l,defaultConstructor:t}}function P(n,r,t,a,e,i,l,u){var s="class";n9(s,n,r,t,a,e,i,l,u)}function n9(n,r,t,a,e,i,l,u,s){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=uu(n,t,a,u,s,l);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var d=i[h];h=h+1|0,Object.assign(_,d.prototype),_[d.Symbol]=!0}n==="interface"&&(r.Symbol=su())}function su(){return"#__interface_"+Bd()}function Bd(){return ba===o&&(ba=0),ba=ba+1|0,ba}var ba;function N1(n,r,t,a,e,i,l,u){var s="object";n9(s,n,r,t,a,e,i,l,u)}function N2(n,r,t,a,e,i,l,u){var s="interface";n9(s,n,r,t,a,e,i,l,u)}function Cd(n,r,t,a){P(n,"Lambda",o,r,t,a,o,o)}function mC(n,r,t,a){P(n,"Coroutine",o,r,t,a,o,o)}function bC(n,r,t,a){P(n,"FunctionReference",o,r,t,a,o,o)}function V0(n,r,t,a){N1(n,"Companion",o,r,t,a,o,o)}function vu(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var l=n[0],u=new l.constructor(r);l.$type$!=null&&(u.$type$=l.$type$),r=0;var s=0,f=n.length-1|0;if(s<=f)do{var _=s;s=s+1|0;var h=n[_],c=0,d=h.length-1|0;if(c<=d)do{var g=c;c=c+1|0;var k=r;r=k+1|0,u[k]=h[g]}while(g!==d)}while(_!==f);return u}function f4(n){return n<<24>>24}function U1(n){var r;return n instanceof r1?r=H4(n):r=Id(n),r}function Id(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function qd(n){return n<<16>>16}function r9(n){var r=U1(n),t=qd(r);return Wc(t)}function B3(n,r){return new Q4(n,r)}function Ad(){return st(),fu}var fu;function ut(){return st(),uu("class",o,o,o,o,o)}function De(n,r,t,a,e,i){return st(),a.get=a,a.set=e,a.callableName=n,xd(a,Md(r,e),t)}function xd(n,r,t){st(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function Md(n,r){return st(),Ad()[n][r==null?0:1]}function ya(n,r,t,a,e,i){return st(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var ou;function st(){if(!ou){ou=!0;var n=[ut(),ut()],r=[ut(),ut()];fu=[n,r,[ut(),ut()]]}}function _u(n){return vt(n)||R7(n)}function vt(n){return Array.isArray(n)}function t9(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function O(n,r){return n[r.Symbol]===!0}function ft(n){var r;return vt(n)?r=!n.$type$:r=!1,r}function Pd(n){var r;return typeof n=="number"?r=!0:r=n instanceof r1,r}function Ea(n){var r=typeof n;return r==="string"||r==="boolean"||Pd(n)||O(n,ga)}function B2(n){return typeof n=="string"||O(n,L7)}function yC(){return jd(),o}var o,hu;function jd(){hu||(hu=!0,o=void 0)}function Sd(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,q0.j2(t,a,n.length),n.fill(r,t,a)}function Ba(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw b1(a1(t))}var a=n.length,e;if(r<16||a<16)e=x9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function a9(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw b1(a1(t))}return Zw(n,r,null)}function Rd(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function e9(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw b1(a1(t))}var a=n.length,e;if(r<16||a<16)e=x9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Ld(n){var r=void 0;n.sort(r)}function cu(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw b1(a1(t))}var a=n.length,e;if(r<16||a<16)e=x9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Td(n,r){return tu(n,r)}function i9(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,q0.j2(t,a,n.length),n.fill(r,t,a)}function Qr(n){return new n2(n)}function Fd(n,r){n.length>1&&ju(n,r)}function Od(n){n.length>1&&nw(n)}function ot(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,q0.j2(t,a,n.length),n.fill(r,t,a)}function l9(n,r,t){for(var a=new Int32Array(t),e=0,i=0,l=0,u=0,s=n.length;u<s;){var f=I1(n,u);u=u+1|0;var _=r[S2(f)];if(i=i|(_&31)<<l,_<32){var h=e;e=h+1|0,a[h]=i,i=0,l=0}else l=l+5|0}return a}function Dd(n){var r=(n.o()/2|0)-1|0;if(r<0)return D;var t=yr(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function du(n){return wu(n)>=0}function wu(n){var r=S2(n),t=gu(pu().l2_1,r),a=r-pu().l2_1[t]|0;return a<10?a:-1}function gu(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function ku(){u9=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var u9;function pu(){return u9==null&&new ku,u9}function Nd(n){return zd(n)!==0}function zd(n){var r=S2(n),t=gu(Ne().m2_1,r),a=Ne().m2_1[t],e=(a+Ne().n2_1[t]|0)-1|0,i=Ne().o2_1[t];if(r>e)return 0;var l=i&3;if(l===0){var u=2,s=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,s=s+(i>>u&127)|0,s>r)return 3;if(u=u+7|0,s=s+(i>>u&127)|0,s>r)return 0;u=u+7|0}while(f<=1);return 3}if(i<=7)return l;var h=r-a|0,c=i<=31?h%2|0:h;return i>>w(2,c)&3}function mu(){s9=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=C1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=I1(n,e);r[S2(i)]=e}while(t<=a);var l="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",u=l9(l,r,222),s=new Int32Array(u.length),f=0,_=u.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?s[h]=u[h]:s[h]=s[h-1|0]+u[h]|0}while(f<=_);this.m2_1=s;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=l9(c,r,222);var d="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=l9(d,r,222)}var s9;function Ne(){return s9==null&&new mu,s9}function Gd(n){var r=S2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function F1(){}function ze(n){for(var r=j0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),l=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,l)}return r}function Zr(n){return n!==n}function Wd(n){var r;return n===0?r=0:r=1<<(31-ml(n)|0),r}function bu(n){return n===1/0||n===-1/0}function Ud(n){return Zc(n)}function Xd(n){return!bu(n)&&!Zr(n)}function v9(){}v(v9).toString=function(){return"kotlin.Unit"};var D;function EC(){return D}function fr(n){var r;return n.toArray!==void 0?r=n.toArray():r=Eu(n),r}function L0(n){return n<0&&jg(),n}function l2(n,r,t,a,e){q0.j2(a,e,n.length);var i=e-a|0;if(q0.j2(t,t+i|0,r.length),R7(r)&&R7(n)){var l=n.subarray(a,e);r.set(l,t)}else if(n!==r||t<=a){var u=0;if(u<i)do{var s=u;u=u+1|0,r[t+s|0]=n[a+s|0]}while(u<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function yu(n,r){return r}function Eu(n){return Sg(n)}function Hd(n,r){return Array(r)}function Q2(n){var r=[n];return new n2(r)}function Bu(n){return Gg([n])}function $4(n){return n<0&&Tg(),n}function Ca(n){return Yg([n])}function BC(n){return n}function Kd(n,r){Cu(n,r)}function $d(n){Cu(n,Qs())}function Cu(n,r){if(n.o()<=1)return D;var t=fr(n);ju(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function an(){c4.call(this)}v(an).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.i(a)&&(r=!0)}return r},v(an).toJSON=function(){return this.toArray()},v(an).s2=function(){};function Vr(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}v(Vr).k=function(){return this.t2_1<this.v2_1.o()},v(Vr).l=function(){if(!this.k())throw C2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},v(Vr).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw z0(a1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function Iu(n,r){this.c3_1=n,Vr.call(this,n),q0.d3(r,this.c3_1.o()),this.t2_1=r}function or(n,r,t){m4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,q0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}v(or).i3=function(n,r){q0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},v(or).n=function(n){return q0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},v(or).y2=function(n){q0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},v(or).k2=function(n,r){return q0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},v(or).o=function(){return this.h3_1},v(or).s2=function(){return this.f3_1.s2()};function m4(){an.call(this),this.x2_1=0}v(m4).i=function(n){return this.s2(),this.i3(this.o(),n),!0},v(m4).j=function(){return new Vr(this)},v(m4).r=function(n){return this.n1(n)>=0},v(m4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(m4).q=function(n){return new Iu(this,n)},v(m4).o1=function(n,r){return new or(this,n,r)},v(m4).equals=function(n){return n===this?!0:n!=null&&O(n,Y0)?q0.k3(this,n):!1},v(m4).hashCode=function(){return q0.l3(this)};function _r(){S4.call(this),this.o3_1=null,this.p3_1=null}v(_r).q3=function(){return new I3(this)},v(_r).r3=function(){return new q3(this)},v(_r).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},v(_r).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},v(_r).s2=function(){};function In(){an.call(this)}v(In).equals=function(n){return n===this?!0:n!=null&&O(n,En)?xt.v3(this,n):!1},v(In).hashCode=function(){return xt.w3(this)};function qu(n){if(!(n>=0)){var r="capacity must be non-negative.";throw b1(a1(r))}return Array(n)}function Ge(n,r,t){n.fill(null,r,t)}function Au(n,r){return a9(n,r)}function xu(n,r){n[r]=null}function Mu(){f9=this;var n=this,r=S1(0);r.h_1=!0,n.x3_1=r}var f9;function Pu(){return f9==null&&new Mu,f9}function Jd(n){var r=[];return n2.call(n,r),n}function V(){return Jd(Y1(v(n2)))}function Yd(n,r){var t=[];if(n2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw b1(a1(a))}return r}function S1(n){return Yd(n,Y1(v(n2)))}function Qd(n,r){var t=fr(n);return n2.call(r,t),r}function We(n){return Qd(n,Y1(v(n2)))}function Zd(n,r){var t=n.o();return n.g_1.length=n.o()+r|0,t}function o9(n,r){return q0.j3(r,n.o()),r}function Vd(n,r){return q0.d3(r,n.o()),r}function n2(n){Pu(),m4.call(this),this.g_1=n,this.h_1=!1}v(n2).y3=function(){return this.s2(),this.h_1=!0,this.o()>0?this:Pu().x3_1},v(n2).o=function(){return this.g_1.length},v(n2).n=function(n){return this.g_1[o9(this,n)]},v(n2).k2=function(n,r){this.s2(),o9(this,n);var t=this.g_1[n];return this.g_1[n]=r,t},v(n2).i=function(n){return this.s2(),this.g_1.push(n),this.x2_1=this.x2_1+1|0,!0},v(n2).i3=function(n,r){this.s2(),this.g_1.splice(Vd(this,n),0,r),this.x2_1=this.x2_1+1|0},v(n2).p=function(n){if(this.s2(),n.m())return!1;for(var r=Zd(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=L0(i);this.g_1[r+l|0]=e}return this.x2_1=this.x2_1+1|0,!0},v(n2).y2=function(n){this.s2(),o9(this,n),this.x2_1=this.x2_1+1|0;var r;return n===yr(this)?r=this.g_1.pop():r=this.g_1.splice(n,1)[0],r},v(n2).z3=function(){this.s2();var n=this;n.g_1=[],this.x2_1=this.x2_1+1|0},v(n2).n1=function(n){return tc(this.g_1,n)},v(n2).toString=function(){return fd(this.g_1)},v(n2).a4=function(){return[].slice.call(this.g_1)},v(n2).toArray=function(){return this.a4()},v(n2).s2=function(){if(this.h_1)throw Kn()};var Ue;function ju(n,r){if(Su()){var t=rw(r);n.sort(t)}else Ru(n,0,Pe(n),r)}function nw(n){if(Su()){var r=tw;n.sort(r)}else Ru(n,0,Pe(n),Qs())}function Su(){var n=Ue;if(n!=null)return n;Ue=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=aw;r.sort(e);var i=1,l=r.length;if(i<l)do{var u=i;i=i+1|0;var s=r[u-1|0],f=r[u];if((s&3)===(f&3)&&s>=f)return!1}while(i<l);return Ue=!0,!0}function Ru(n,r,t,a){var e=n.length,i=Array(e),l=_9(n,i,r,t,a);if(l!==n){var u=r;if(u<=t)do{var s=u;u=u+1|0,n[s]=l[s]}while(s!==t)}}function _9(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,l=_9(n,r,t,i,e),u=_9(n,r,i+1|0,a,e),s=l===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var d=l[f],g=u[_];e.compare(d,g)<=0?(s[c]=d,f=f+1|0):(s[c]=g,_=_+1|0)}else f<=i?(s[c]=l[f],f=f+1|0):(s[c]=u[_],_=_+1|0)}while(c!==a);return s}function rw(n){return function(r,t){return n.compare(r,t)}}function tw(n,r){return r4(n,r)}function aw(n,r){return(n&3)-(r&3)|0}function h9(n,r){return _r.call(r),o4.call(r),r.f4_1=n,r}function Lu(n){return h9(w9(),n),n}function x0(){return Lu(Y1(v(o4)))}function ew(n,r,t){return h9(Xu(n,r),t),t}function Tu(n,r){return ew(n,1,r),r}function iw(n){return Tu(n,Y1(v(o4)))}function Fu(n,r){return h9(fw(n),r),r}function c9(n){return Fu(n,Y1(v(o4)))}v(o4).z3=function(){this.f4_1.z3()},v(o4).r1=function(n){return this.f4_1.h4(n)},v(o4).s1=function(n){return this.f4_1.s1(n)},v(o4).q3=function(){return new C3(this.f4_1)},v(o4).r3=function(){return new en(this.f4_1)},v(o4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new d9(this.f4_1);this.g4_1=t,r=t}else r=n;return r},v(o4).t1=function(n){return this.f4_1.t1(n)},v(o4).r2=function(n,r){return this.f4_1.r2(n,r)},v(o4).o=function(){return this.f4_1.o()},v(o4).i4=function(n){return this.f4_1.i4(n)};function o4(){this.g4_1=null}function C3(n){In.call(this),this.j4_1=n}v(C3).o=function(){return this.j4_1.o()},v(C3).m=function(){return this.j4_1.o()===0},v(C3).r=function(n){return this.j4_1.h4(n)},v(C3).i=function(n){throw Kn()},v(C3).p=function(n){throw Kn()},v(C3).j=function(){return this.j4_1.k4()},v(C3).s2=function(){return this.j4_1.l4()};function en(n){an.call(this),this.m4_1=n}v(en).o=function(){return this.m4_1.o()},v(en).m=function(){return this.m4_1.o()===0},v(en).n4=function(n){return this.m4_1.s1(n)},v(en).r=function(n){return this.n4(n)},v(en).o4=function(n){throw Kn()},v(en).i=function(n){return this.o4(n)},v(en).p4=function(n){throw Kn()},v(en).p=function(n){return this.p4(n)},v(en).j=function(){return this.m4_1.q4()},v(en).s2=function(){return this.m4_1.l4()};function d9(n){ln.call(this,n)}v(d9).j=function(){return this.s4_1.t4()};function ln(n){In.call(this),this.s4_1=n}v(ln).o=function(){return this.s4_1.o()},v(ln).m=function(){return this.s4_1.o()===0},v(ln).u4=function(n){return this.s4_1.w4(n)},v(ln).r=function(n){return n!=null&&O(n,m3)?this.u4(n!=null&&O(n,m3)?n:o1()):!1},v(ln).v4=function(n){throw Kn()},v(ln).i=function(n){return this.v4(n!=null&&O(n,m3)?n:o1())},v(ln).p=function(n){throw Kn()},v(ln).m1=function(n){return this.s4_1.x4(n)},v(ln).s2=function(){return this.s4_1.l4()};function Ia(n){this.y4_1=n}v(Ia).k=function(){return this.y4_1.k()},v(Ia).l=function(){return this.y4_1.l().p1()},v(Ia).w2=function(){return this.y4_1.w2()};function I3(n){In.call(this),this.z4_1=n}v(I3).a5=function(n){throw Ye("Add is not supported on keys")},v(I3).i=function(n){return this.a5(n)},v(I3).h4=function(n){return this.z4_1.r1(n)},v(I3).r=function(n){return this.h4(n)},v(I3).j=function(){var n=this.z4_1.w1().j();return new Ia(n)},v(I3).o=function(){return this.z4_1.o()},v(I3).s2=function(){return this.z4_1.s2()};function qa(n){this.b5_1=n}v(qa).k=function(){return this.b5_1.k()},v(qa).l=function(){return this.b5_1.l().q1()},v(qa).w2=function(){return this.b5_1.w2()};function q3(n){an.call(this),this.c5_1=n}v(q3).o4=function(n){throw Ye("Add is not supported on values")},v(q3).i=function(n){return this.o4(n)},v(q3).n4=function(n){return this.c5_1.s1(n)},v(q3).r=function(n){return this.n4(n)},v(q3).j=function(){var n=this.c5_1.w1().j();return new qa(n)},v(q3).o=function(){return this.c5_1.o()},v(q3).s2=function(){return this.c5_1.s2()};function Xe(n,r){return In.call(r),Xn.call(r),r.d5_1=n,r}function Ou(n){return Xe(w9(),n),n}function Aa(){return Ou(Y1(v(Xn)))}function lw(n,r){Xe(Uu(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function Du(n,r,t){return Xe(Xu(n,r),t),t}function uw(n,r){return Du(n,1,r),r}function Nu(n){return uw(n,Y1(v(Xn)))}v(Xn).i=function(n){return this.d5_1.r2(n,!0)==null},v(Xn).r=function(n){return this.d5_1.h4(n)},v(Xn).m=function(){return this.d5_1.o()===0},v(Xn).j=function(){return this.d5_1.k4()},v(Xn).o=function(){return this.d5_1.o()};function Xn(){}function zu(n,r){return Wd(w(c0(r,1),3))}function Gu(n,r){return ml(r)+1|0}function Wu(n){if(n.o5_1.l5_1!==n.q5_1)throw os("The backing map has been modified after this entry was obtained.")}function sw(n){return He(8,n),n}function w9(){return sw(Y1(v(r2)))}function He(n,r){return r2.call(r,qu(n),null,new Int32Array(n),new Int32Array(zu(ht,n)),2,0),r}function Uu(n){return He(n,Y1(v(r2)))}function vw(n,r){return He(n.o(),r),r.i4(n),r}function fw(n){return vw(n,Y1(v(r2)))}function ow(n,r,t){if(He(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw b1(a1(a))}return t}function Xu(n,r){return ow(n,r,Y1(v(r2)))}function _t(n){return n.e5_1.length}function A3(n){return n.h5_1.length}function Ke(n){n.l5_1=n.l5_1+1|0}function Hu(n,r){_w(n,r)?$u(n,!0):hw(n,n.j5_1+r|0)}function _w(n,r){var t=_t(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(_t(n)/4|0)}function hw(n,r){if(r<0)throw es("too many elements");if(r>_t(n)){var t=q0.r5(_t(n),r);n.e5_1=Au(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:Au(e,t),n.g5_1=Ba(n.g5_1,t);var i=zu(ht,t);i>A3(n)&&Ju(n,i)}}function Ku(n){var r=n.f5_1;if(r!=null)return r;var t=qu(_t(n));return n.f5_1=t,t}function $e(n,r){return r==null?0:w(M1(r),-1640531527)>>>n.k5_1|0}function $u(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}Ge(n.e5_1,a,n.j5_1),e==null||Ge(e,a,n.j5_1),n.j5_1=a}function Ju(n,r){Ke(n),n.j5_1>n.m5_1&&$u(n,!1),n.h5_1=new Int32Array(r),n.k5_1=Gu(ht,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!cw(n,a))throw z0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function cw(n,r){for(var t=$e(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=A3(n)-1|0)}}function g9(n,r){for(var t=$e(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(u1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=A3(n)-1|0)}}function dw(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&u1(H0(n.f5_1)[t],r))return t}return-1}function Yu(n,r){n.l4();n:for(;;)for(var t=$e(n,r),a=e2(w(n.i5_1,2),A3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=_t(n)){Hu(n,1);continue n}var l=n.j5_1;n.j5_1=l+1|0;var u=l;return n.e5_1[u]=r,n.g5_1[u]=t,n.h5_1[t]=u+1|0,n.m5_1=n.m5_1+1|0,Ke(n),e>n.i5_1&&(n.i5_1=e),u}if(u1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){Ju(n,w(A3(n),2));continue n}var s=t;t=s-1|0,s===0&&(t=A3(n)-1|0)}}function ww(n,r){xu(n.e5_1,r);var t=n.f5_1;t==null||xu(t,r),gw(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,Ke(n)}function gw(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=A3(n)-1|0);var l=n.h5_1[t];if(e=e+1|0,e>n.i5_1||l===0)return n.h5_1[a]=0,D;var u=$e(n,n.e5_1[l-1|0]);((u-t|0)&(A3(n)-1|0))>=e&&(n.h5_1[a]=l,n.g5_1[l-1|0]=a,a=t,e=0)}}function kw(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function pw(n,r){var t=Yu(n,r.p1()),a=Ku(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return u1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function mw(n,r){if(r.m())return!1;Hu(n,r.o());for(var t=r.j(),a=!1;t.k();)pw(n,t.l())&&(a=!0);return a}function Qu(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var ht;function CC(){return ht}function qn(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}v(qn).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},v(qn).k=function(){return this.x5_1<this.w5_1.j5_1},v(qn).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw z0(a1(n))}this.w5_1.l4(),ww(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},v(qn).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw B9()};function k9(n){qn.call(this,n)}v(k9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw C2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function p9(n){qn.call(this,n)}v(p9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw C2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=H0(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function xa(n){qn.call(this,n)}v(xa).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw C2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new n6(this.w5_1,this.y5_1);return this.a6(),t},v(xa).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw C2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:M1(t),e=a??0,i=H0(this.w5_1.f5_1)[this.y5_1],l=i==null?null:M1(i),u=e^(l??0);return this.a6(),u},v(xa).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw C2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];u1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=H0(this.w5_1.f5_1)[this.y5_1];u1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function n6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}v(n6).p1=function(){return Wu(this),this.o5_1.e5_1[this.p5_1]},v(n6).q1=function(){return Wu(this),H0(this.o5_1.f5_1)[this.p5_1]},v(n6).equals=function(n){var r,t;return n!=null&&O(n,m3)?t=u1(n.p1(),this.p1()):t=!1,t?r=u1(n.q1(),this.q1()):r=!1,r},v(n6).hashCode=function(){var n=this.p1(),r=n==null?null:M1(n),t=r??0,a=this.q1(),e=a==null?null:M1(a);return t^(e??0)},v(n6).toString=function(){return J2(this.p1())+"="+J2(this.q1())};function r2(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=Gu(ht,A3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}v(r2).o=function(){return this.m5_1},v(r2).u6=function(){this.l4(),this.n5_1=!0},v(r2).s1=function(n){return dw(this,n)>=0},v(r2).t1=function(n){var r=g9(this,n);return r<0?null:H0(this.f5_1)[r]},v(r2).h4=function(n){return g9(this,n)>=0},v(r2).r2=function(n,r){var t=Yu(this,n),a=Ku(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},v(r2).i4=function(n){this.l4(),mw(this,n.w1())},v(r2).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);Ge(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||Ge(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,Ke(this)},v(r2).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&O(n,r0)?t=kw(this,n):t=!1,r=t}return r},v(r2).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},v(r2).toString=function(){var n=kr(2+w(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},v(r2).l4=function(){if(this.n5_1)throw Kn()},v(r2).w4=function(n){var r=g9(this,n.p1());return r<0?!1:u1(H0(this.f5_1)[r],n.q1())},v(r2).v6=function(n){return this.w4(O(n,m3)?n:o1())},v(r2).k4=function(){return new k9(this)},v(r2).q4=function(){return new p9(this)},v(r2).t4=function(){return new xa(this)};function Zu(){}function bw(n){return Lu(n),hr.call(n),n}function j0(){return bw(Y1(v(hr)))}function yw(n,r){return Tu(n,r),hr.call(r),r}function un(n){return yw(n,Y1(v(hr)))}function Ew(n,r){return Fu(n,r),hr.call(r),r}function Bw(n){return Ew(n,Y1(v(hr)))}v(hr).s2=function(){return this.f4_1.l4()};function hr(){}function Cw(n){return Ou(n),An.call(n),n}function cr(){return Cw(Y1(v(An)))}function Iw(n,r){return lw(n,r),An.call(r),r}function qw(n){return Iw(n,Y1(v(An)))}function Aw(n,r,t){return Du(n,r,t),An.call(t),t}function xw(n,r){return Aw(n,1,r),r}function m9(n){return xw(n,Y1(v(An)))}function Mw(n,r){return Xe(n,r),An.call(r),r}function Pw(n){return Mw(n,Y1(v(An)))}function Vu(){b9=this;var n=this,r=Uu(0);r.u6(),n.c7_1=Pw(r)}var b9;function jw(){return b9==null&&new Vu,b9}v(An).y3=function(){return this.d5_1.u6(),this.o()>0?this:jw().c7_1},v(An).s2=function(){return this.d5_1.l4()};function An(){}function Hn(){}function x3(n){Je.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}v(x3).m7=function(){return H0(this.l7_1)},v(x3).n7=function(n){for(var r=this,t=cv(n)?null:n,a=Rk(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===f6())return D;t=i,a=null}catch(c){var l=c;t=null,a=l}e.q7();var u=H0(e.f7_1);if(u instanceof x3)r=u;else{if(a!=null){var s=a,f=gv(s);u.r7(f)}else{var _=t,h=_;u.r7(h)}return D}}},v(x3).r7=function(n){return this.n7(n)};function ct(){}v(ct).m7=function(){var n="This continuation is already complete";throw z0(a1(n))},v(ct).n7=function(n){var r="This continuation is already complete";throw z0(a1(r))},v(ct).r7=function(n){return this.n7(n)},v(ct).toString=function(){return"This continuation is already complete"};var y9;function IC(){return y9}function Je(){this.p7_1=null}v(Je).q7=function(){var n=this.p7_1;n!=null&&n!==this&&H0(this.m7().s7(Y9)).t7(n),this.p7_1=y9};function Sw(n,r,t){return new E9(t,n,r,t)}function qC(n,r,t){throw new F8("It is intrinsic method")}function E9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,x3.call(this,O(n,jt)?n:o1())}v(E9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function Rw(n){return xn(n),dt.call(n),n}function Kn(){var n=Rw(Y1(v(dt)));return t0(n,Kn),n}function Lw(n,r){return wr(n,r),dt.call(r),r}function Ye(n){var r=Lw(n,Y1(v(dt)));return t0(r,Ye),r}function dt(){t0(this,dt)}function ns(n){return xn(n),dr.call(n),n}function rs(){var n=ns(Y1(v(dr)));return t0(n,rs),n}function ts(n,r){return wr(n,r),dr.call(r),r}function b1(n){var r=ts(n,Y1(v(dr)));return t0(r,b1),r}function dr(){t0(this,dr)}function xn(n){return is(n),_4.call(n),n}function as(){var n=xn(Y1(v(_4)));return t0(n,as),n}function wr(n,r){return Qe(n,r),_4.call(r),r}function es(n){var r=wr(n,Y1(v(_4)));return t0(r,es),r}function _4(){t0(this,_4)}function is(n){return Oe(n),$n.call(n),n}function ls(){var n=is(Y1(v($n)));return t0(n,ls),n}function Qe(n,r){return Oe(r,n),$n.call(r),r}function us(n){var r=Qe(n,Y1(v($n)));return t0(r,us),r}function $n(){t0(this,$n)}function Tw(n){return xn(n),wt.call(n),n}function C2(){var n=Tw(Y1(v(wt)));return t0(n,C2),n}function Fw(n,r){return wr(n,r),wt.call(r),r}function u2(n){var r=Fw(n,Y1(v(wt)));return t0(r,u2),r}function wt(){t0(this,wt)}function Ow(n){return xn(n),gt.call(n),n}function ss(){var n=Ow(Y1(v(gt)));return t0(n,ss),n}function Dw(n,r){return wr(n,r),gt.call(r),r}function Mn(n){var r=Dw(n,Y1(v(gt)));return t0(r,Mn),r}function gt(){t0(this,gt)}function Nw(n){return xn(n),r6.call(n),n}function vs(){var n=Nw(Y1(v(r6)));return t0(n,vs),n}function fs(n,r){return wr(n,r),r6.call(r),r}function z0(n){var r=fs(n,Y1(v(r6)));return t0(r,z0),r}function r6(){t0(this,r6)}function zw(n){return xn(n),kt.call(n),n}function B9(){var n=zw(Y1(v(kt)));return t0(n,B9),n}function Gw(n,r){return wr(n,r),kt.call(r),r}function os(n){var r=Gw(n,Y1(v(kt)));return t0(r,os),r}function kt(){t0(this,kt)}function Ww(n){return xn(n),pt.call(n),n}function _s(){var n=Ww(Y1(v(pt)));return t0(n,_s),n}function Uw(n,r){return wr(n,r),pt.call(r),r}function C9(n){var r=Uw(n,Y1(v(pt)));return t0(r,C9),r}function pt(){t0(this,pt)}function Xw(n){return ns(n),mt.call(n),n}function hs(){var n=Xw(Y1(v(mt)));return t0(n,hs),n}function Hw(n,r){return ts(n,r),mt.call(r),r}function cs(n){var r=Hw(n,Y1(v(mt)));return t0(r,cs),r}function mt(){t0(this,mt)}function Kw(n){return Oe(n),bt.call(n),n}function ds(){var n=Kw(Y1(v(bt)));return t0(n,ds),n}function $w(n,r){return Oe(r,n),bt.call(r),r}function bt(){t0(this,bt)}function Jw(n){return xn(n),Ze.call(n),n}function I9(){var n=Jw(Y1(v(Ze)));return t0(n,I9),n}function Ze(){t0(this,Ze)}function Yw(n){return xn(n),Ve.call(n),n}function q9(){var n=Yw(Y1(v(Ve)));return t0(n,q9),n}function Ve(){t0(this,Ve)}function Qw(n){return xn(n),n8.call(n),n}function A9(){var n=Qw(Y1(v(n8)));return t0(n,A9),n}function n8(){t0(this,n8)}function x9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var l=e,u=e;e=u+1|0,i[l]=n[u]}return r}function Zw(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function r8(n){return new Wa(n)}function I0(n){var r;if(Zr(n))throw b1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=U1(Math.round(n)),r}function ws(n){return n<0?-n|0:n}function Vw(n){var r;if(Zr(n))throw b1("Cannot round NaN value.");return n>j4(new r1(-1,2147483647))?r=new r1(-1,2147483647):n<j4(new r1(0,-2147483648))?r=new r1(0,-2147483648):r=Fe(Math.round(n)),r}function t8(n,r,t){gr.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}v(t8).l8=function(){return this.i8_1},v(t8).m8=function(){return this.j8_1};function gr(){}v(gr).equals=function(n){var r;return n instanceof gs?r=!1:n instanceof gr?r=u1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},v(gr).hashCode=function(){var n=this.m8(),r=n==null?null:i2(n);return r??0},v(gr).toString=function(){return"class "+this.m8()};function gs(){}function Ma(){}function ks(n){n.lastIndex=0}function ng(n){return Pa.call(n,null),n}function ps(){var n=ng(Y1(v(Pa)));return t0(n,ps),n}function Pa(n){Qe(n,this),t0(this,Pa)}function rg(n,r){return ms(r),r}function kr(n){return rg(n,Y1(v(Z2)))}function ms(n){return Z2.call(n,""),n}function I2(){return ms(Y1(v(Z2)))}function Z2(n){this.q6_1=n}v(Z2).a=function(){return this.q6_1.length},v(Z2).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(C1(r)-1|0))t=D2(r,n);else throw Mn("index: "+n+", length: "+this.a()+"}");return t},v(Z2).c=function(n,r){return h4(this.q6_1,n,r)},v(Z2).t6=function(n){return this.q6_1=this.q6_1+$2(n),this},v(Z2).e=function(n){return this.q6_1=this.q6_1+J2(n),this},v(Z2).n8=function(n,r,t){return this.o8(n??"null",r,t)},v(Z2).r6=function(n){return this.q6_1=this.q6_1+J2(n),this},v(Z2).p8=function(n){return this.q6_1=this.q6_1+n,this},v(Z2).q8=function(n){return this.s6(n.toString())},v(Z2).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},v(Z2).toString=function(){return this.q6_1},v(Z2).r8=function(){return this.q6_1="",this},v(Z2).o8=function(n,r,t){var a=a1(n);return q0.s8(r,t,a.length),this.q6_1=this.q6_1+h4(a,r,t),this};function a8(n){var r=$2(n).toUpperCase();return r.length>1?n:I1(r,0)}function tg(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:y2(n,128)<0?!1:du(n)||Nd(n)}function e8(n){return Gd(n)}function bs(n){return 48<=n&&n<=57?!0:y2(n,128)<0?!1:du(n)}function ag(n,r){return Te(n,ja(r))}function ja(n){if(!(2<=n&&n<=36))throw b1("radix "+n+" was not in valid range 2..36");return n}function ys(n){var r=+n,t;return Zr(r)&&!Cs(n)||r===0&&S8(n)?t=null:t=r,t}function Es(n){var r=G0(n),t;return r==null?P8(n):t=r,t}function yt(n){var r=+n;return(Zr(r)&&!Cs(n)||r===0&&S8(n))&&P8(n),r}function t6(n,r){return n.toString(ja(r))}function i8(n,r){var t=M8(n,r),a;return t==null?P8(n):a=t,a}function Bs(n){var r=wk(n),t;return r==null?P8(n):t=r,t}function Cs(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function M9(n,r){var t=y2(n,48)>=0&&y2(n,57)<=0?vr(n,48):y2(n,65)>=0&&y2(n,90)<=0?vr(n,65)+10|0:y2(n,97)>=0&&y2(n,122)<=0?vr(n,97)+10|0:y2(n,128)<0?-1:y2(n,65313)>=0&&y2(n,65338)<=0?vr(n,65313)+10|0:y2(n,65345)>=0&&y2(n,65370)<=0?vr(n,65345)+10|0:wu(n);return t>=r?-1:t}function eg(n,r,t){return sn.call(t,n,Ca(r)),t}function pr(n,r){return eg(n,r,Y1(v(sn)))}function ig(n,r){return sn.call(r,n,Pn()),r}function J4(n){return ig(n,Y1(v(sn)))}function l8(){P9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}v(l8).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},v(l8).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var P9;function u8(){return P9==null&&new l8,P9}function lg(n){return function(r){return fg(r,n)}}function sn(n,r){u8(),this.y8_1=n,this.z8_1=ur(r),this.a9_1=new RegExp(n,vg(r,"gu")),this.b9_1=null,this.c9_1=null}v(sn).d9=function(n){ks(this.a9_1);var r=this.a9_1.exec(a1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===C1(n)},v(sn).e9=function(n){return ks(this.a9_1),this.a9_1.test(a1(n))},v(sn).f9=function(n,r){if(r<0||r>C1(n))throw Mn("Start index out of bounds: "+r+", input length: "+C1(n));return As(this.a9_1,a1(n),r,this.a9_1)},v(sn).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},v(sn).h9=function(n,r){if(!Qn(r,92)&&!Qn(r,36)){var t=a1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,lg(r))},v(sn).i9=function(n,r){var t=this.g9(n);if(t==null)return a1(n);var a=0,e=C1(n),i=kr(e);do{var l=H0(t);i.n8(n,a,l.j9().n9()),i.e(r(l)),a=l.j9().o9()+1|0,t=l.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},v(sn).toString=function(){return this.a9_1.toString()};var Is;function ug(){if(Is)return D;Is=!0,qs=new j9("IGNORE_CASE",0,"i"),sg=new j9("MULTILINE",1,"m")}var qs,sg;function j9(n,r,t){G1.call(this,n,r),this.r9_1=t}function a6(n){this.s9_1=n}v(a6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},v(a6).hashCode=function(){return i2(this.s9_1)},v(a6).equals=function(n){return this===n?!0:!(!(n instanceof a6)||this.s9_1!==n.s9_1)};function vg(n,r){return d2(n,"",r,o,o,o,cg)}function As(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=B3(e.index,n.lastIndex-1|0);return new e6(i,e,a,r)}function fg(n,r){for(var t=0,a=I2();t<r.length;){var e=t;t=e+1|0;var i=I1(r,e);if(i===92){if(t===r.length)throw b1("The Char to be escaped is missing");var l=t;t=l+1|0,a.t6(I1(r,l))}else if(i===36){if(t===r.length)throw b1("Capturing group index is missing");if(I1(r,t)===123){t=t+1|0;var u=og(r,t);if(t===u)throw b1("Named capturing group reference should have a non-empty name");if(u===r.length||I1(r,u)!==125)throw b1("Named capturing group reference is missing trailing '}'");var s=h4(r,t,u),f=_g(n.t9(),s),_=f==null?null:f.s9_1;a.s6(_??""),t=u+1|0}else{var h=I1(r,t);if(!(48<=h&&h<=57))throw b1("Invalid capturing group reference");var c=n.t9(),d=hg(r,t,c.o()),g=Es(h4(r,t,d));if(g>=c.o())throw Mn("Group with index "+g+" does not exist");var k=c.n(g),p=k==null?null:k.s9_1;a.s6(p??""),t=d}}else a.t6(i)}return a.toString()}function og(n,r){var t=r;n:for(;t<n.length;){if(I1(n,t)===125)break n;t=t+1|0}return t}function _g(n,r){var t=O(n,si)?n:null,a;if(t==null)throw Ye("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function hg(n,r,t){var a=r+1|0,e=vr(I1(n,r),48);n:for(;;){var i;if(a<n.length){var l=I1(n,a);i=48<=l?l<=57:!1}else i=!1;if(!i)break n;var u=w(e,10)+vr(I1(n,a),48)|0;if(0<=u&&u<t)e=u,a=a+1|0;else break n}return a}function cg(n){return n.r9_1}function dg(n){return function(r){return n.n(r)}}function wg(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function gg(n,r){if(r<Vn(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function Et(n,r){this.v9_1=n,this.w9_1=r,c4.call(this)}v(Et).o=function(){return this.v9_1.length},v(Et).j=function(){var n=xl(zs(this));return Pl(n,dg(this)).j()},v(Et).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new a6(r),t},v(Et).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw b1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!wg(this.w9_1,a,n))throw b1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new a6(e!=null&&typeof e=="string"?e:o1()),i};function s8(n){this.ea_1=n,b4.call(this)}v(s8).o=function(){return this.ea_1.length},v(s8).n=function(n){var r=this.ea_1[n];return r??""};function e6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new Et(r,this),this.z9_1=null}v(e6).j9=function(){return this.x9_1},v(e6).q1=function(){var n=this.ba_1[0];return H0(n)},v(e6).t9=function(){return this.y9_1},v(e6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new s8(this.ba_1)}return H0(this.z9_1)},v(e6).l=function(){return As(this.ca_1,this.da_1,this.aa_1.m()?gg(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function mr(){return ug(),qs}var kg;function h4(n,r,t){return Sa(),n.substring(r,t)}function v8(n,r){return Sa(),n.substring(r)}function pg(n,r,t){if(t=t===o?!1:t,Sa(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var l=0;if(l<i)do{var u=l;l=l+1|0;var s=I1(n,u),f=I1(r,u);if(s!==f&&(s=a8(s),f=a8(f),s!==f)){var _=s,h=$2(_).toLowerCase();s=I1(h,0);var c=f,d=$2(c).toLowerCase();if(f=I1(d,0),s!==f)return y2(s,f)}}while(l<i);return a-e|0}else return r4(n,r)}function Bt(n){return Sa(),Eg(n,0,n.length,!1)}function i6(n){this.ga_1=n}v(i6).ha=function(n,r){return this.ga_1(n,r)},v(i6).compare=function(n,r){return this.ha(n,r)},v(i6).h2=function(){return this.ga_1},v(i6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(i6).hashCode=function(){return M1(this.h2())};function mg(n,r){return Sa(),pg(n,r,!0)}var xs;function Sa(){if(!xs){xs=!0;var n=mg;kg=new i6(n)}}function f8(n,r,t,a){a=a===o?!1:a;var e=new RegExp(u8().w8(r),a?"gui":"gu"),i=u8().x8(t);return n.replace(e,i)}function Jn(n,r,t){return t=t===o?!1:t,t?La(n,0,r,0,r.length,t):n.startsWith(r,0)}function Ra(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var l=I1(n,i),u=I1(r,i);if(!x8(l,u,t))return!1}while(a<e);return!0}function bg(n,r,t,a){return a=a===o?!1:a,a?La(n,t,r,0,r.length,a):n.startsWith(r,t)}function S9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(u8().w8($2(r)),a?"gui":"gu"),i=$2(t);return n.replace(e,i)}function yg(n,r,t){return t=t===o?!1:t,t?La(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function La(n,r,t,a,e,i){return i=i===o?!1:i,Ga(n,r,t,a,e,i)}function R9(){return o8(),Ms}var Ms;function Eg(n,r,t,a){if(o8(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw b1(a1(e))}for(var i=new Int8Array(w(t-r|0,3)),l=0,u=r;u<t;){var s=u;u=s+1|0;var f=I1(n,s),_=S2(f);if(_<128){var h=l;l=h+1|0,i[h]=f4(_)}else if(_<2048){var c=l;l=c+1|0,i[c]=f4(_>>6|192);var d=l;l=d+1|0,i[d]=f4(_&63|128)}else if(_<55296||_>=57344){var g=l;l=g+1|0,i[g]=f4(_>>12|224);var k=l;l=k+1|0,i[k]=f4(_>>6&63|128);var p=l;l=p+1|0,i[p]=f4(_&63|128)}else{var m=Bg(n,_,u,t,a);if(m<=0){var b=l;l=b+1|0,i[b]=R9()[0];var y=l;l=y+1|0,i[y]=R9()[1];var C=l;l=C+1|0,i[C]=R9()[2]}else{var B=l;l=B+1|0,i[B]=f4(m>>18|240);var I=l;l=I+1|0,i[I]=f4(m>>12&63|128);var q=l;l=q+1|0,i[q]=f4(m>>6&63|128);var x=l;l=x+1|0,i[x]=f4(m&63|128),u=u+1|0}}}return i.length===l?i:e9(i,l)}function Bg(n,r,t,a,e){if(o8(),!(55296<=r&&r<=56319)||t>=a)return Ps(0,t,e);var i=I1(n,t),l=S2(i);return 56320<=l&&l<=57343?65536+((r&1023)<<10)|0|l&1023:Ps(0,t,e)}function Ps(n,r,t){if(o8(),t)throw new Pa("Malformed sequence starting at "+(r-1|0));return-n|0}var js;function o8(){js||(js=!0,Ms=new Int8Array([-17,-65,-67]))}function Cg(n){return function(r){return r===n?"(this Collection)":J2(r)}}function c4(){}v(c4).r=function(n){var r;n:{var t;if(O(this,z1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=!0;break n}}r=!1}return r},v(c4).m1=function(n){var r;n:{var t;if(O(n,z1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},v(c4).m=function(){return this.o()===0},v(c4).toString=function(){return d2(this,", ","[","]",o,o,Cg(this))},v(c4).toArray=function(){return Eu(this)};function Ss(n){return n.ia_1=3,n.ka(),n.ia_1===1}function l6(){this.ia_1=0,this.ja_1=null}v(l6).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=Ss(this);break;default:throw b1("hasNext called when the iterator is in the FAILED state.")}return n},v(l6).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!Ss(this))throw C2();return this.ia_1=0,this.ja_1},v(l6).la=function(n){this.ja_1=n,this.ia_1=1},v(l6).ma=function(){this.ia_1=2};function Ct(n,r,t){b4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,q0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}v(Ct).n=function(n){return q0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},v(Ct).o=function(){return this.pa_1},v(Ct).o1=function(n,r){return q0.j2(n,r,this.pa_1),new Ct(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function It(n){this.ra_1=n,this.qa_1=0}v(It).k=function(){return this.qa_1<this.ra_1.o()},v(It).l=function(){if(!this.k())throw C2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function Rs(n,r){this.ua_1=n,It.call(this,n),q0.d3(r,this.ua_1.o()),this.qa_1=r}function M3(){this.i2_1=2147483639}v(M3).j3=function(n,r){if(n<0||n>=r)throw Mn("index: "+n+", size: "+r)},v(M3).d3=function(n,r){if(n<0||n>r)throw Mn("index: "+n+", size: "+r)},v(M3).j2=function(n,r,t){if(n<0||r>t)throw Mn("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw b1("fromIndex: "+n+" > toIndex: "+r)},v(M3).s8=function(n,r,t){if(n<0||r>t)throw Mn("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw b1("startIndex: "+n+" > endIndex: "+r)},v(M3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},v(M3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=w(31,r),i=a==null?null:M1(a);r=e+(i??0)|0}return r},v(M3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!u1(e,i))return!1}return!0};var q0;function AC(){return q0}function b4(){c4.call(this)}v(b4).j=function(){return new It(this)},v(b4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(b4).q=function(n){return new Rs(this,n)},v(b4).o1=function(n,r){return new Ct(this,n,r)},v(b4).equals=function(n){return n===this?!0:n!=null&&O(n,Y0)?q0.k3(this,n):!1},v(b4).hashCode=function(){return q0.l3(this)};function _8(n){this.va_1=n}v(_8).k=function(){return this.va_1.k()},v(_8).l=function(){return this.va_1.l().p1()};function h8(n){this.wa_1=n}v(h8).k=function(){return this.wa_1.k()},v(h8).l=function(){return this.wa_1.l().q1()};function Ig(n,r){return Ls(n,r.p1())+"="+Ls(n,r.q1())}function Ls(n,r){return r===n?"(this Map)":J2(r)}function Ts(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(u1(i.p1(),r)){a=i;break n}}a=null}return a}function Fs(){}var Os;function xC(){return Os}function qt(n){this.xa_1=n,u6.call(this)}v(qt).h4=function(n){return this.xa_1.r1(n)},v(qt).r=function(n){return this.h4(n)},v(qt).j=function(){var n=this.xa_1.w1().j();return new _8(n)},v(qt).o=function(){return this.xa_1.o()};function qg(n){return function(r){return Ig(n,r)}}function At(n){this.ya_1=n,c4.call(this)}v(At).n4=function(n){return this.ya_1.s1(n)},v(At).r=function(n){return this.n4(n)},v(At).j=function(){var n=this.ya_1.w1().j();return new h8(n)},v(At).o=function(){return this.ya_1.o()};function S4(){this.s3_1=null,this.t3_1=null}v(S4).r1=function(n){return Ts(this,n)!=null},v(S4).s1=function(n){var r=this.w1(),t;n:{var a;if(O(r,z1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(u1(i.q1(),n)){t=!0;break n}}t=!1}return t},v(S4).u3=function(n){if(!(n!=null&&O(n,m3)))return!1;var r=n.p1(),t=n.q1(),a=(O(this,r0)?this:o1()).t1(r);if(!u1(t,a))return!1;var e;return a==null?e=!(O(this,r0)?this:o1()).r1(r):e=!1,!e},v(S4).equals=function(n){if(n===this)return!0;if(!(n!=null&&O(n,r0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(O(r,z1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},v(S4).t1=function(n){var r=Ts(this,n);return r==null?null:r.q1()},v(S4).hashCode=function(){return M1(this.w1())},v(S4).m=function(){return this.o()===0},v(S4).o=function(){return this.w1().o()},v(S4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new qt(this)}return H0(this.s3_1)},v(S4).toString=function(){var n=this.w1();return d2(n,", ","{","}",o,o,qg(this))},v(S4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new At(this)}return H0(this.t3_1)};function c8(){}v(c8).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:M1(a);r=e+(i??0)|0}return r},v(c8).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var xt;function MC(){return xt}function u6(){c4.call(this)}v(u6).equals=function(n){return n===this?!0:n!=null&&O(n,En)?xt.v3(this,n):!1},v(u6).hashCode=function(){return xt.w3(this)};function Ag(n){return m4.call(n),g2.call(n),n.bb_1=O9().db_1,n}function L9(){return Ag(Y1(v(g2)))}function d8(n,r){if(r<0)throw z0("Deque is too big.");if(r<=n.bb_1.length)return D;if(n.bb_1===O9().db_1){var t=n,a=c0(r,10);return t.bb_1=Array(a),D}var e=q0.r5(n.bb_1.length,r);xg(n,e)}function xg(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;l2(a,t,0,e,i);var l=n.bb_1,u=n.bb_1.length-n.ab_1|0,s=n.ab_1;l2(l,t,u,0,s),n.ab_1=0,n.bb_1=t}function vn(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function Ds(n,r){return r===Pe(n.bb_1)?0:r+1|0}function T9(n,r){return r===0?Pe(n.bb_1):r-1|0}function Mg(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var l=e;if(e=e+1|0,!a.k())break n;n.bb_1[l]=a.l()}while(e<i);var u=0,s=n.ab_1;if(u<s)n:do{var f=u;if(u=u+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(u<s);n.cb_1=n.cb_1+t.o()|0}function Pg(n,r,t){r<t?ot(n.bb_1,null,r,t):(ot(n.bb_1,null,r,n.bb_1.length),ot(n.bb_1,null,0,t))}function br(n){n.x2_1=n.x2_1+1|0}function Ns(){F9=this;var n=this;n.db_1=[],this.eb_1=10}var F9;function O9(){return F9==null&&new Ns,F9}v(g2).o=function(){return this.cb_1},v(g2).m=function(){return this.cb_1===0},v(g2).fb=function(n){br(this),d8(this,this.cb_1+1|0),this.ab_1=T9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},v(g2).gb=function(n){br(this),d8(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[vn(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},v(g2).hb=function(){if(this.m())throw u2("ArrayDeque is empty.");br(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=Ds(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},v(g2).ib=function(){if(this.m())throw u2("ArrayDeque is empty.");br(this);var n=yr(this),r=vn(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},v(g2).jb=function(){return this.m()?null:this.ib()},v(g2).i=function(n){return this.gb(n),!0},v(g2).i3=function(n,r){if(q0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),D;if(n===0)return this.fb(r),D;br(this),d8(this,this.cb_1+1|0);var t=vn(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=T9(this,t),e=T9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,l=this.bb_1,u=this.ab_1,s=this.ab_1+1|0,f=a+1|0;l2(i,l,u,s,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,d=this.ab_1,g=this.bb_1.length;l2(_,h,c,d,g),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;l2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var b=this.cb_1,y=vn(this,this.ab_1+b|0);if(t<y){var C=this.bb_1,B=this.bb_1,I=t+1|0;l2(C,B,I,t,y)}else{var q=this.bb_1,x=this.bb_1;l2(q,x,1,0,y),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var A=this.bb_1,M=this.bb_1,j=t+1|0,T=this.bb_1.length-1|0;l2(A,M,j,t,T)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},v(g2).p=function(n){if(n.m())return!1;br(this),d8(this,this.cb_1+n.o()|0);var r=this.cb_1,t=vn(this,this.ab_1+r|0);return Mg(this,t,n),!0},v(g2).n=function(n){q0.j3(n,this.cb_1);var r=vn(this,this.ab_1+n|0);return this.bb_1[r]},v(g2).k2=function(n,r){q0.j3(n,this.cb_1);var t=vn(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},v(g2).r=function(n){return this.n1(n)!==-1},v(g2).n1=function(n){var r=this.cb_1,t=vn(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,u1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var l=this.ab_1,u=this.bb_1.length;if(l<u)do{var s=l;if(l=l+1|0,u1(n,this.bb_1[s]))return s-this.ab_1|0}while(l<u);var f=0;if(f<t)do{var _=f;if(f=f+1|0,u1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},v(g2).y2=function(n){if(q0.j3(n,this.cb_1),n===yr(this))return this.ib();if(n===0)return this.hb();br(this);var r=vn(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,l=this.ab_1;l2(a,e,i,l,r)}else{var u=this.bb_1,s=this.bb_1;l2(u,s,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,d=this.bb_1.length-1|0;l2(f,_,h,c,d)}this.bb_1[this.ab_1]=null,this.ab_1=Ds(this,this.ab_1)}else{var g=yr(this),k=vn(this,this.ab_1+g|0);if(r<=k){var p=this.bb_1,m=this.bb_1,b=r+1|0,y=k+1|0;l2(p,m,r,b,y)}else{var C=this.bb_1,B=this.bb_1,I=r+1|0,q=this.bb_1.length;l2(C,B,r,I,q),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var x=this.bb_1,A=this.bb_1,M=k+1|0;l2(x,A,0,1,M)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},v(g2).z3=function(){if(!this.m()){br(this);var n=this.cb_1,r=vn(this,this.ab_1+n|0);Pg(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},v(g2).kb=function(n){var r=n.length>=this.cb_1?n:Hd(n,this.cb_1),t=ft(r)?r:o1(),a=this.cb_1,e=vn(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,l=this.ab_1;l2(i,t,0,l,e)}else if(!this.m()){var u=this.bb_1,s=this.ab_1,f=this.bb_1.length;l2(u,t,0,s,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;l2(_,t,h,0,e)}var c=yu(this.cb_1,t);return ft(c)?c:o1()},v(g2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},v(g2).toArray=function(){return this.a4()};function g2(){O9(),this.ab_1=0,this.cb_1=0}function yr(n){return n.o()-1|0}function jg(){throw C9("Index overflow has happened.")}function Sg(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function f0(n){return n.length>0?Qr(n):o0()}function o0(){return Gs()}function Rg(n){var r;return n.length===0?r=V():r=new n2(n),r}function Lg(n){return fc(n)}function zs(n){return B3(0,n.o()-1|0)}function w8(){}v(w8).k=function(){return!1},v(w8).l=function(){throw C2()};var Mt;function PC(){return Mt}function D9(n){switch(n.o()){case 0:return o0();case 1:return Q2(n.n(0));default:return n}}function y4(){N9=this,this.lb_1=new r1(-1478467534,-1720727600)}v(y4).equals=function(n){var r;return n!=null&&O(n,Y0)?r=n.m():r=!1,r},v(y4).hashCode=function(){return 1},v(y4).toString=function(){return"[]"},v(y4).o=function(){return 0},v(y4).m=function(){return!0},v(y4).mb=function(n){return!1},v(y4).r=function(n){return!1;var r},v(y4).n=function(n){throw Mn("Empty list doesn't contain element at index "+n+".")},v(y4).nb=function(n){return-1},v(y4).n1=function(n){return-1;var r},v(y4).j=function(){return Mt},v(y4).q=function(n){if(n!==0)throw Mn("Index: "+n);return Mt},v(y4).o1=function(n,r){if(n===0&&r===0)return this;throw Mn("fromIndex: "+n+", toIndex: "+r)};var N9;function Gs(){return N9==null&&new y4,N9}function Tg(){throw C9("Count overflow has happened.")}function Er(n,r){this.ob_1=n,this.pb_1=r}v(Er).qb=function(){return this.ob_1},v(Er).rb=function(){return this.pb_1},v(Er).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+J2(this.pb_1)+")"},v(Er).hashCode=function(){var n=this.ob_1;return n=w(n,31)+(this.pb_1==null?0:M1(this.pb_1))|0,n},v(Er).equals=function(n){return this===n?!0:!(!(n instanceof Er)||this.ob_1!==n.ob_1||!u1(this.pb_1,n.pb_1))};function D1(n,r){var t;return O(n,z1)?t=n.o():t=r,t}function z9(n){this.sb_1=n}v(z9).j=function(){return new g8(this.sb_1())};function g8(n){this.tb_1=n,this.ub_1=0}v(g8).k=function(){return this.tb_1.k()},v(g8).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new Er(L0(n),this.tb_1.l())};function Fg(n,r){if(O(n,Ws))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw u2("Key "+J2(r)+" is missing in the map.");t=a;break n}return t}function Ws(){}function Us(n){if(O(n,z1)){var r;switch(n.o()){case 0:r=Fa();break;case 1:var t;O(n,Y0)?t=n.n(0):t=n.j().l(),r=Bu(t);break;default:r=Hs(n,un(n.o()));break}return r}return Og(Hs(n,j0()))}function Ta(n){return n.length>0?Dg(n,un(n.length)):Fa()}function Xs(n,r){var t=Bw(n);return t.i4(r),t}function z2(n,r){return Fg(n,r)}function Fa(){var n=Ng();return O(n,r0)?n:o1()}function Hs(n,r){return zg(r,n),r}function Og(n){var r;switch(n.o()){case 0:r=Fa();break;case 1:r=n;break;default:r=n;break}return r}function Dg(n,r){return Ks(r,n),r}function R4(){G9=this,this.wb_1=new r1(-888910638,1920087921)}v(R4).equals=function(n){var r;return n!=null&&O(n,r0)?r=n.m():r=!1,r},v(R4).hashCode=function(){return 0},v(R4).toString=function(){return"{}"},v(R4).o=function(){return 0},v(R4).m=function(){return!0},v(R4).xb=function(n){return!1},v(R4).r1=function(n){return this.xb(n)},v(R4).yb=function(n){return null},v(R4).t1=function(n){return this.yb(n)},v(R4).w1=function(){return H9()},v(R4).u1=function(){return H9()},v(R4).v1=function(){return Gs()};var G9;function Ng(){return G9==null&&new R4,G9}function zg(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function Ks(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),l=e.rb();n.r2(i,l)}}function Gg(n){var r=iw(n.length);return Ks(r,n),r}function Wg(n,r){return Ug(n,r,!0)}function Ug(n,r,t){if(!O(n,Hn))return Xg(O(n,Bn)?n:o1(),r,t);var a=0,e=0,i=yr(n);if(e<=i)n:do{var l=e;e=e+1|0;var u=n.n(l);if(r(u)===t)continue n;a!==l&&n.k2(a,u),a=a+1|0}while(l!==i);if(a<n.o()){var s=yr(n),f=a;if(f<=s)do{var _=s;s=s+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function Xg(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function Y4(n,r){if(O(r,z1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.i(e)&&(t=!0)}return t}function Hg(n){var r;return O(n,z1)?r=n:r=Gn(n),r}function k8(){}v(k8).l=function(){return this.bc()};function P3(){}function p8(){}function Kg(n){var r=new j3;return r.gc_1=Sw(n,r,r),r}function $g(n){if(n.k())return n.l();throw C2()}function $s(n){switch(n.dc_1){case 4:return C2();case 5:return z0("Iterator has failed.");default:return z0("Unexpected state of the iterator: "+n.dc_1)}}function j3(){p8.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}v(j3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(H0(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw $s(this)}this.dc_1=5;var n=H0(this.gc_1);this.gc_1=null;var r=D;n.r7(r)}},v(j3).l=function(){switch(this.dc_1){case 0:case 1:return $g(this);case 2:return this.dc_1=1,H0(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw $s(this)}},v(j3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,f6()},v(j3).hc=function(n){Lk(n),this.dc_1=4},v(j3).r7=function(n){return this.hc(n)},v(j3).m7=function(){return lk()};function m8(n){this.jc_1=n,this.ic_1=n.kc_1.j()}v(m8).l=function(){return this.jc_1.lc_1(this.ic_1.l())},v(m8).k=function(){return this.ic_1.k()};function b8(n,r){this.kc_1=n,this.lc_1=r}v(b8).j=function(){return new m8(this)};function Js(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,D}n.nc_1=0}function y8(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}v(y8).l=function(){if(this.nc_1===-1&&Js(this),this.nc_1===0)throw C2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},v(y8).k=function(){return this.nc_1===-1&&Js(this),this.nc_1===1};function E8(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}v(E8).j=function(){return new y8(this)};function W9(){}function Ys(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function B8(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}v(B8).l=function(){return Ys(this),this.tc_1.l()},v(B8).k=function(){return Ys(this),this.tc_1.k()};function Pt(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw b1(a1(t))}}v(Pt).y=function(n){var r=this.wc_1+n|0;return r<0?new Pt(this,n):new Pt(this.vc_1,r)},v(Pt).j=function(){return new B8(this)};function Pn(){return H9()}function U9(n){return vc(n)}function fn(){X9=this,this.xc_1=new r1(1993859828,793161749)}v(fn).equals=function(n){var r;return n!=null&&O(n,En)?r=n.m():r=!1,r},v(fn).hashCode=function(){return 0},v(fn).toString=function(){return"[]"},v(fn).o=function(){return 0},v(fn).m=function(){return!0},v(fn).mb=function(n){return!1},v(fn).r=function(n){return!1;var r},v(fn).yc=function(n){return n.m()},v(fn).m1=function(n){return this.yc(n)},v(fn).j=function(){return Mt};var X9;function H9(){return X9==null&&new fn,X9}function Jg(n){switch(n.o()){case 0:return Pn();case 1:return Ca(n.j().l());default:return n}}function Yg(n){return Cl(n,Nu(n.length))}function Qg(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw b1(a1(t))}}function Zg(n,r,t,a,e){return n.k()?Kg(rk(r,t,n,e,a,null)):Mt}function Vg(n,r){var t=Array(n);return L4.call(r,t,0),r}function nk(n){return Vg(n,Y1(v(L4)))}function K9(n){this.dd_1=n,l6.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}v(K9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function L4(n,r){if(b4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw b1(a1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw b1(a1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}v(L4).o=function(){return this.hd_1},v(L4).n=function(n){q0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},v(L4).id=function(){return this.hd_1===this.fd_1},v(L4).j=function(){return new K9(this)},v(L4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=a9(n,t)}else r=ft(n)?n:o1();for(var a=r,e=this.hd_1,i=0,l=this.gd_1;i<e&&l<this.fd_1;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;for(l=0;i<e;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;var u=yu(e,a);return ft(u)?u:o1()},v(L4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},v(L4).toArray=function(){return this.a4()},v(L4).jd=function(n){var r=e2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=a9(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new L4(i,this.hd_1)},v(L4).kd=function(n){if(this.id())throw z0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},v(L4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw b1(a1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw b1(a1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(ot(this.ed_1,null,a,this.fd_1),ot(this.ed_1,null,0,e)):ot(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function s6(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,x3.call(this,i)}v(s6).he=function(n,r){var t=this.ie(n,r);return t.i7_1=D,t.j7_1=null,t.o7()},v(s6).f8=function(n,r){return this.he(n instanceof p8?n:o1(),r)},v(s6).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=e2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=S1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=nk(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:We(this.fe_1),this),n===f6())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:We(this.fe_1),this),n===f6())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===f6())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.i(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===f6())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=S1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===f6())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return D;case 21:throw this.j7_1}}catch(u){var l=u;if(this.h7_1===21)throw l;this.g7_1=this.h7_1,this.j7_1=l}while(!0)},v(s6).ie=function(n,r){var t=new s6(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function rk(n,r,t,a,e,i){var l=new s6(n,r,t,a,e,i);return ya(function(u,s){return l.he(u,s)},1)}function Oa(n){if(!(n.length>0)){var r="Failed requirement.";throw b1(a1(r))}var t=ek(n);return new v6(t)}function _0(n,r){return n==null?r==null?0:-1:r==null?1:r4(n!=null&&Ea(n)?n:o1(),r)}function tk(){var n=$9;return O(n,F1)?n:o1()}function ak(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var l=i(n),u=i(r),s=_0(l,u);if(s!==0)return s}return 0}function C8(){}v(C8).je=function(n,r){return r4(r,n)},v(C8).compare=function(n,r){var t=n!=null&&Ea(n)?n:o1();return this.je(t,r!=null&&Ea(r)?r:o1())};var $9;function jC(){return $9}function I8(){}v(I8).je=function(n,r){return r4(n,r)},v(I8).compare=function(n,r){var t=n!=null&&Ea(n)?n:o1();return this.je(t,r!=null&&Ea(r)?r:o1())};var J9;function SC(){return J9}function Qs(){var n=J9;return O(n,F1)?n:o1()}function v6(n){this.ke_1=n}v(v6).ha=function(n,r){return this.ke_1(n,r)},v(v6).compare=function(n,r){return this.ha(n,r)},v(v6).h2=function(){return this.ke_1},v(v6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(v6).hashCode=function(){return M1(this.h2())};function ek(n){return function(r,t){return ak(r,t,n)}}function jt(){}function Zs(){}var Y9;function RC(){return Y9}function ik(){}function Da(){Q9=this,this.le_1=new r1(0,0)}v(Da).s7=function(n){return null},v(Da).hashCode=function(){return 0},v(Da).toString=function(){return"EmptyCoroutineContext"};var Q9;function lk(){return Q9==null&&new Da,Q9}function f6(){return fk()}var Vs;function uk(){if(Vs)return D;Vs=!0,nv=new q8("COROUTINE_SUSPENDED",0),sk=new q8("UNDECIDED",1),vk=new q8("RESUMED",2)}var nv,sk,vk;function q8(n,r){G1.call(this,n,r)}function fk(){return uk(),nv}function Br(n){b4.call(this),this.me_1=n}v(Br).o=function(){return this.me_1.length},v(Br).n=function(n){return q0.j3(n,this.me_1.length),this.me_1[n]},v(Br).ne=function(n){if(n===null)return!1;var r=ql(this.me_1,n.y1_1);return r===n},v(Br).r=function(n){return n instanceof G1?this.ne(n instanceof G1?n:o1()):!1},v(Br).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=ql(this.me_1,r);return t===n?r:-1},v(Br).n1=function(n){return n instanceof G1?this.oe(n instanceof G1?n:o1()):-1};function E4(n){return new Br(n)}function ok(n,r,t){var a;if(t>0)a=n>=r?r:r-rv(r,n,t)|0;else if(t<0)a=n<=r?r:r+rv(n,r,-t|0)|0;else throw b1("Step is zero.");return a}function rv(n,r,t){return Z9(Z9(n,t)-Z9(r,t)|0,t)}function Z9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function tv(){V9=this,this.t_1=new Q4(1,0)}var V9;function av(){return V9==null&&new tv,V9}function Q4(n,r){av(),Yn.call(this,n,r,1)}v(Q4).n9=function(){return this.v_1},v(Q4).o9=function(){return this.w_1},v(Q4).m=function(){return this.v_1>this.w_1},v(Q4).equals=function(n){var r;return n instanceof Q4?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},v(Q4).hashCode=function(){return this.m()?-1:w(31,this.v_1)+this.w_1|0},v(Q4).toString=function(){return""+this.v_1+".."+this.w_1};function A8(n,r,t){k8.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}v(A8).k=function(){return this.re_1},v(A8).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw C2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function ni(){}v(ni).u=function(n,r,t){return new Yn(n,r,t)};var Na;function LC(){return Na}function Yn(n,r,t){if(t===0)throw b1("Step must be non-zero.");if(t===-2147483648)throw b1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=ok(n,r,t),this.x_1=t}v(Yn).j=function(){return new A8(this.v_1,this.w_1,this.x_1)},v(Yn).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},v(Yn).equals=function(n){var r;return n instanceof Yn?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},v(Yn).hashCode=function(){return this.m()?-1:w(31,w(31,this.v_1)+this.w_1|0)+this.x_1|0},v(Yn).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function _k(n,r){if(!n)throw b1("Step must be positive, was: "+a1(r)+".")}function ev(n,r,t){t!=null?n.e(t(r)):r==null||B2(r)?n.e(r):r instanceof u4?n.t6(r.a1_1):n.e(a1(r))}function hk(n,r){var t=dk(n,r),a;if(t==null)throw b1("Char "+$2(n)+" is not a digit in the given radix="+r);return a=t,a}function ck(n){return 55296<=n?n<=57343:!1}function x8(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=a8(n),e=a8(r),i;if(a===e)i=!0;else{var l=$2(a).toLowerCase(),u=I1(l,0),s=$2(e).toLowerCase();i=u===I1(s,0)}return i}function dk(n,r){ja(r);var t=M9(n,r),a;return t>=0?a=t:a=null,a}function G0(n){return M8(n,10)}function M8(n,r){ja(r);var t=n.length;if(t===0)return null;var a,e,i,l=I1(n,0);if(y2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=-2147483648;else if(l===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var u=-59652323,s=u,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=M9(I1(n,h),r);if(c<0)return null;if(f<s)if(s===u){if(s=i/r|0,f<s)return null}else return null;if(f=w(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function P8(n){throw cs("Invalid number format: '"+n+"'")}function wk(n){return gk(n,10)}function gk(n,r){ja(r);var t=n.length;if(t===0)return null;var a,e,i,l=I1(n,0);if(y2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=new r1(0,-2147483648);else if(l===43)e=!1,i=new r1(1,-2147483648);else return null}else a=0,e=!1,i=new r1(1,-2147483648);var u=new r1(1,-2147483648),s=v4(u,p0(36)),f=s,_=new r1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var d=M9(I1(n,c),r);if(d<0)return null;if(y3(_,f)<0)if(K4(f,s)){var g=i;if(f=v4(g,p0(r)),y3(_,f)<0)return null}else return null;var k=_;_=R2(k,p0(r));var p=_,m=i,b=Y2(m,p0(d));if(y3(p,b)<0)return null;var y=_;_=Jr(y,p0(d))}while(h<t);return e?_:s4(_)}function Qn(n,r,t){return t=t===o?!1:t,za(n,r,o,t)>=0}function D0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=j8(n,r,o,t)>=0:a=ii(n,r,0,C1(n),t)>=0,a}function Zn(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return uv(n,$2(r[0]),t,a);for(var e=jl(yk(n,r,o,t,a)),i=S1(D1(e,10)),l=e.j();l.k();){var u=l.l(),s=sv(n,u);i.i(s)}return i}function za(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=p4([r]);e=vv(n,l,t,a)}else{var u=$2(r);e=n.indexOf(u,t)}return e}function iv(n,r,t,a){t=t===o?Vn(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=p4([r]);e=Ek(n,l,t,a)}else{var u=$2(r);e=n.lastIndexOf(u,t)}return e}function ri(n,r,t){t=t===o?n:t;var a=iv(n,r);return a===-1?t:h4(n,a+1|0,n.length)}function on(n,r,t){return t=t===o?32:t,a1(Bk(B2(n)?n:o1(),r,t))}function ti(n,r){return Ik(n,r)?v8(n,C1(r)):n}function ai(n,r){var t=B2(n)?n:o1(),a=0,e=C1(t)-1|0,i=!1;n:for(;a<=e;){var l=i?e:a,u=D2(t,l),s=wc(r,u);if(!i)s?a=a+1|0:i=!0;else if(s)e=e-1|0;else break n}var f=E3(t,a,e+1|0);return a1(f)}function ei(n){return new ui(n)}function lv(n,r){return qk(n,r)?h4(n,0,n.length-C1(r)|0):n}function kk(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(C1(e)>0)return uv(n,e,t,a)}for(var i=jl(Ak(n,r,o,t,a)),l=S1(D1(i,10)),u=i.j();u.k();){var s=u.l(),f=sv(n,s);l.i(f)}return l}function pk(n,r,t){t=t===o?n:t;var a=za(n,r);return a===-1?t:h4(n,0,a)}function mk(n,r,t){return t=t===o?32:t,a1(xk(B2(n)?n:o1(),r,t))}function bk(n,r,t){t=t===o?n:t;var a=za(n,r);return a===-1?t:h4(n,a+1|0,n.length)}function j8(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=ii(n,r,t,C1(n),a):e=n.indexOf(r,t),e}function ii(n,r,t,a,e,i){i=i===o?!1:i;var l=i?G7(e2(t,Vn(n)),c0(a,0)):B3(c0(t,0),e2(a,C1(n))),u;if(typeof n=="string"?u=typeof r=="string":u=!1,u){var s=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;if(s=s+_|0,La(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=l.v_1,d=l.w_1,g=l.x_1;if(g>0&&c<=d||g<0&&d<=c)do{var k=c;if(c=c+g|0,Ga(r,0,n,k,C1(r),e))return k}while(k!==d)}return-1}function d4(n){var r=0,t=C1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=D2(n,e),l=e8(i);if(!a)l?r=r+1|0:a=!0;else if(l)t=t-1|0;else break n}return E3(n,r,t+1|0)}function uv(n,r,t,a){li(a);var e=0,i=j8(n,r,e,t);if(i===-1||a===1)return Q2(a1(n));var l=a>0,u=S1(l?e2(a,10):10);n:do{var s=e,f=i,_=a1(E3(n,s,f));if(u.i(_),e=i+r.length|0,l&&u.o()===(a-1|0))break n;i=j8(n,r,e,t)}while(i!==-1);var h=e,c=C1(n),d=a1(E3(n,h,c));return u.i(d),u}function yk(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,li(e),new T8(n,t,e,jk(r,a))}function sv(n,r){return a1(E3(n,r.n9(),r.o9()+1|0))}function vv(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=Il(r),l=$2(i);return n.indexOf(l,t)}var u=c0(t,0),s=Vn(n);if(u<=s)do{var f=u;u=u+1|0;var _=D2(n,f),h;n:{for(var c=0,d=r.length;c<d;){var g=r[c];if(c=c+1|0,x8(g,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==s);return-1}function Vn(n){return C1(n)-1|0}function Ek(n,r,t,a){t=t===o?Vn(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=Il(r),l=$2(i);return n.lastIndexOf(l,t)}var u=e2(t,Vn(n));if(0<=u)do{var s=u;u=u+-1|0;var f=D2(n,s),_;n:{for(var h=0,c=r.length;h<c;){var d=r[h];if(h=h+1|0,x8(d,f,a)){_=!0;break n}}_=!1}if(_)return s}while(0<=u);return-1}function S8(n){var r;n:{for(var t=0;t<C1(n);){var a=D2(n,t);if(t=t+1|0,!e8(a)){r=!1;break n}}r=!0}return r}function Bk(n,r,t){if(t=t===o?32:t,r<0)throw b1("Desired length "+r+" is less than zero.");if(r<=C1(n))return E3(n,0,C1(n));var a=kr(r),e=1,i=r-C1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a.e(n),a}function Ck(n){var r;n:{var t=C1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=D2(n,a);if(!e8(e)){r=E3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function Ik(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?Jn(n,r):Ga(n,0,r,0,C1(r),t)}function fv(){this.te_1=0,this.ue_1=1,this.ve_1=2}var ov;function TC(){return ov}function R8(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}v(R8).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=C1(this.we_1),t=this.ye_1,a=C1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=D2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<C1(this.we_1)&&D2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},v(R8).l=function(){if(!this.k())throw C2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return a1(E3(t,r,n))};function qk(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?yg(n,r):Ga(n,C1(n)-C1(r)|0,r,0,C1(r),t)}function Ak(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,li(e);var i=Qr(r);return new T8(n,t,e,Sk(i,a))}function xk(n,r,t){if(t=t===o?32:t,r<0)throw b1("Desired length "+r+" is less than zero.");if(r<=C1(n))return E3(n,0,C1(n));var a=kr(r);a.e(n);var e=1,i=r-C1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a}function Ga(n,r,t,a,e,i){if(a<0||r<0||r>(C1(n)-e|0)||a>(C1(t)-e|0))return!1;var l=0;if(l<e)do{var u=l;if(l=l+1|0,!x8(D2(n,r+u|0),D2(t,a+u|0),i))return!1}while(l<e);return!0}function li(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw b1(a1(r))}return D}function _v(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>C1(n.gf_1.hf_1),r)n.ef_1=B3(n.cf_1,Vn(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=B3(n.cf_1,Vn(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=P4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function L8(n){this.gf_1=n,this.bf_1=-1,this.cf_1=x1(n.if_1,0,C1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}v(L8).l=function(){if(this.bf_1===-1&&_v(this),this.bf_1===0)throw C2();var n=this.ef_1,r=n instanceof Q4?n:o1();return this.ef_1=null,this.bf_1=-1,r},v(L8).k=function(){return this.bf_1===-1&&_v(this),this.bf_1===1};function T8(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}v(T8).j=function(){return new L8(this)};function Mk(n,r,t,a,e){if(!a&&r.o()===1){var i=Pc(r),l=e?Pk(n,i,t):j8(n,i,t);return l<0?null:E(l,i)}var u=e?G7(e2(t,Vn(n)),0):B3(c0(t,0),C1(n));if(typeof n=="string"){var s=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;s=s+_|0;var c;n:{for(var d=r.j();d.k();){var g=d.l();if(La(g,0,n,h,g.length,a)){c=g;break n}}c=null}var k=c;if(k!=null)return E(h,k)}while(h!==f)}else{var p=u.v_1,m=u.w_1,b=u.x_1;if(b>0&&p<=m||b<0&&m<=p)do{var y=p;p=p+b|0;var C;n:{for(var B=r.j();B.k();){var I=B.l();if(Ga(I,0,n,y,I.length,a)){C=I;break n}}C=null}var q=C;if(q!=null)return E(y,q)}while(y!==m)}return null}function Pk(n,r,t,a){t=t===o?Vn(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=ii(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function ui(n){this.lf_1=n}v(ui).j=function(){return new R8(this.lf_1)};function jk(n,r){return function(t,a){var e=vv(t,n,a,r);return e<0?null:E(e,1)}}function Sk(n,r){return function(t,a){var e=Mk(t,n,a,r,!1),i;return e==null?i=null:i=E(e.zb_1,e.ac_1.length),i}}function si(){}function Wa(n){this.mf_1=n,this.nf_1=Ua}v(Wa).q1=function(){return this.nf_1===Ua&&(this.nf_1=H0(this.mf_1)(),this.mf_1=null),this.nf_1},v(Wa).of=function(){return this.nf_1!==Ua},v(Wa).toString=function(){return this.of()?J2(this.q1()):"Lazy value not initialized yet."};function hv(){}var Ua;function FC(){return Ua}function OC(n){return n}function DC(n){return n}function cv(n){var r=n;return r instanceof S3}function Rk(n){var r;return n instanceof S3?r=n.pf_1:r=null,r}function dv(){}var wv;function NC(){return wv}function S3(n){this.pf_1=n}v(S3).equals=function(n){var r;return n instanceof S3?r=u1(this.pf_1,n.pf_1):r=!1,r},v(S3).hashCode=function(){return M1(this.pf_1)},v(S3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function Lk(n){var r=n;if(r instanceof S3)throw n.pf_1}function gv(n){return new S3(n)}function F8(n){n=n===o?"An operation is not implemented.":n,$w(n,this),t0(this,F8)}function Cr(n,r){this.zb_1=n,this.ac_1=r}v(Cr).toString=function(){return"("+J2(this.zb_1)+", "+J2(this.ac_1)+")"},v(Cr).qb=function(){return this.zb_1},v(Cr).rb=function(){return this.ac_1},v(Cr).hashCode=function(){var n=this.zb_1==null?0:M1(this.zb_1);return n=w(n,31)+(this.ac_1==null?0:M1(this.ac_1))|0,n},v(Cr).equals=function(n){return this===n?!0:!(!(n instanceof Cr)||!u1(this.zb_1,n.zb_1)||!u1(this.ac_1,n.ac_1))};function E(n,r){return new Cr(n,r)}function s2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}v(s2).toString=function(){return"("+J2(this.qf_1)+", "+J2(this.rf_1)+", "+J2(this.sf_1)+")"},v(s2).qb=function(){return this.qf_1},v(s2).rb=function(){return this.rf_1},v(s2).tf=function(){return this.sf_1},v(s2).hashCode=function(){var n=this.qf_1==null?0:M1(this.qf_1);return n=w(n,31)+(this.rf_1==null?0:M1(this.rf_1))|0,n=w(n,31)+(this.sf_1==null?0:M1(this.sf_1))|0,n},v(s2).equals=function(n){return this===n?!0:!(!(n instanceof s2)||!u1(this.qf_1,n.qf_1)||!u1(this.rf_1,n.rf_1)||!u1(this.sf_1,n.sf_1))};function zC(n){return n}function GC(n){return n}var kv;function o6(){if(kv)return D;kv=!0,pv=new St("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),mv=new St("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),bv=new St("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),yv=new St("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),Ev=new St("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var pv,mv,bv,yv,Ev;function Tk(){return o6(),[oi(),_i(),hi(),ci(),di()]}function vi(){return o6(),fi==null&&(fi=E4(Tk())),fi}var fi;function St(n,r,t,a,e,i,l){G1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=l}function n3(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}v(n3).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},v(n3).hashCode=function(){var n=this.bg_1.hashCode();return n=w(n,31)+X0(this.cg_1)|0,n=w(n,31)+this.dg_1|0,n=w(n,31)+this.eg_1|0,n=w(n,31)+X0(this.fg_1)|0,n=w(n,31)+i2(this.gg_1)|0,n},v(n3).equals=function(n){return this===n?!0:!(!(n instanceof n3)||!this.bg_1.equals(n.bg_1)||!u1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!u1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var Bv;function Rt(){if(Bv)return D;Bv=!0,Cv=new _6("SWAP_RARE_COLORS",0),Iv=new _6("SWITCH_MULTI_PLATE",1),qv=new _6("COMMON_RARITY_ONLY",2),Av=new _6("USE_BASEPLATES",3),xv=new _6("CONSOLIDATE_LOTS",4),Mv=new _6("STEP_DOWN_SIZE",5)}var Cv,Iv,qv,Av,xv,Mv;function _6(n,r){G1.call(this,n,r)}function jn(n,r,t,a,e,i,l,u){l=l===o?null:l,u=u===o?null:u,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=l,this.og_1=u}v(jn).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},v(jn).hashCode=function(){var n=i2(this.hg_1);return n=w(n,31)+this.ig_1.hashCode()|0,n=w(n,31)+i2(this.jg_1)|0,n=w(n,31)+i2(this.kg_1)|0,n=w(n,31)+X0(this.lg_1)|0,n=w(n,31)+i2(this.mg_1)|0,n=w(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=w(n,31)+(this.og_1==null?0:this.og_1)|0,n},v(jn).equals=function(n){return this===n?!0:!(!(n instanceof jn)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!u1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function Fk(n,r,t,a){var e=I2(),i="<INVENTORY>";e.s6(i).t6(10);for(var l=r.j();l.k();){var u=l.l(),s="  <ITEM>";e.s6(s).t6(10);var f="    <ITEMTYPE>P</ITEMTYPE>";e.s6(f).t6(10);var _="    <ITEMID>"+F3().dh(u.pg_1,t)+"</ITEMID>";e.s6(_).t6(10);var h="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";e.s6(h).t6(10);var c="    <MINQTY>"+u.rg_1+"</MINQTY>";e.s6(c).t6(10);var d="    <CONDITION>"+a.wh_1+"</CONDITION>";e.s6(d).t6(10);var g="  </ITEM>";e.s6(g).t6(10)}var k="</INVENTORY>";return e.s6(k).t6(10),e.toString()}function Ok(n,r,t){var a=I2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var l=i.l(),u=F3().dh(l.pg_1,t)+","+l.qg_1.eh_1+","+l.rg_1;a.s6(u).t6(10)}return a.toString()}function h6(n){this.zh_1=n}v(h6).ha=function(n,r){return this.zh_1(n,r)},v(h6).compare=function(n,r){return this.ha(n,r)},v(h6).h2=function(){return this.zh_1},v(h6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(h6).hashCode=function(){return M1(this.h2())};function Dk(n,r){var t=r.lg_1,a=n.lg_1;return _0(t,a)}function R3(){}v(R3).ai=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.di_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:Cn();break}return t},v(R3).fi=function(n,r,t){for(var a=F3().gi(n,t),e=0,i=a.j();i.k();){var l=i.l(),u=e;e=u+l.rg_1|0}for(var s=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),d=_;_=d+c.wg_1}for(var g=_,k=0,p=a.j();p.k();){var m=p.l(),b=k;k=b+m.xg_1}var y=k,C=y*1.04,B=Math.min(g,y)*.97,I=g*.48;return f0([new n3(oi(),g,f,s,0,this.ai(oi(),r)),new n3(_i(),y,f,s,Xr(g-y,0),this.ai(_i(),r)),new n3(hi(),C,f,s,Xr(g-C,0),this.ai(hi(),r)),new n3(ci(),B,f,s,Xr(g-B,0),this.ai(ci(),r)),new n3(di(),I,f,s,Xr(g-I,0),this.ai(di(),r))])},v(R3).hi=function(n,r,t,a){return t=t===o?Pn():t,a===o?this.fi(n,r,t):a.fi.call(this,n,r,t)},v(R3).ii=function(n,r,t,a){var e=I4.ki(n),i=F3().gi(e,t),l;switch(r.y1_1){case 1:case 2:l=Fk(this,i,e.li_1,a);break;case 0:l=F3().dj(e,zv(),t);break;case 3:l=F3().dj(e,Nv(),t);break;case 4:l=Ok(this,i,e.li_1);break;default:Cn();break}return l},v(R3).ej=function(n,r,t,a,e){return t=t===o?Pn():t,a=a===o?Ht():a,e===o?this.ii(n,r,t,a):e.ii.call(this,n,r,t,a)},v(R3).fj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+t+"_cart."+r.yf_1},v(R3).gj=function(n){if(n.xi_1!=null)return o0();for(var r=V(),t=n.li_1,a=n.vi_1,e=0,i=n.ui_1.j();i.k();){var l=i.l(),u=e;e=u+l.ah_1}var s=e,f=n.ui_1,_;n:{var h;if(O(f,z1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,d=f.j();d.k();){var g=d.l();!g.pg_1.rj_1&&(g.sg_1.equals(t2())||!g.tg_1)&&(c=c+1|0,$4(c))}_=c}var k=_;if(k>0&&s>.25&&r.i(new jn("swap_rare",Nk(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",s,"Auto-Swap Rare")),!t.xj_1.equals(L2())&&t.yj_1.equals(i3())){var p=n.mi_1/16,m=Math.ceil(p),b=U1(m),y=n.ni_1/16,C=Math.ceil(y),B=U1(C),I=w(b,B)*J8().sj_1+n.ri_1.o()*Ar().sj_1,q=n.mi_1/32,x=Math.ceil(q),A=U1(x),M=n.ni_1/32,j=Math.ceil(M),T=U1(j),R=w(A,T)*Y8().sj_1,F=I-R;F>1.5&&r.i(new jn("use_baseplates",Wk(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+w(A,T)+" thin 3811 baseplate(s) instead of "+w(b,B)+" Technic frames + pins \u2014 ideal if framing behind glass.",F,"Use Baseplates"))}if(t.xj_1.equals(G3())||t.xj_1.equals(Wi())){var S=a.mk_1*.22;S>1.5&&r.i(new jn("multi_plate",zk(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",S,"Use Multi-Plate"))}if(!t.ek_1.equals(Xi())&&(a.uk_1+a.vk_1|0)>=12){var N=Xr(a.ok_1+a.mk_1*.08,1);r.i(new jn("common_only",Gk(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",N,"Common Only"))}var G=n.ui_1,U;n:{var z;if(O(G,z1)?z=G.m():z=!1,z){U=0;break n}for(var X=0,K=G.j();K.k();){var Y=K.l();!Y.pg_1.rj_1&&Y.rg_1<=8&&(X=X+1|0,$4(X))}U=X}var $=U;if(t.ck_1<14&&$>=4){var Z=Hr($*.75,2.5,14);r.i(new jn("consolidate_lots",Uk(),"Merge "+$+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",Z,"Consolidate Lots"))}var J=n.mi_1>=80&&n.ni_1>=80?E(64,64):n.mi_1>=64&&n.ni_1>=64?E(48,48):n.mi_1>=48&&n.ni_1>=48?E(32,32):n.mi_1>=32&&n.ni_1>=32?E(24,24):null;if(J!=null){var H=J.qb(),Q=J.rb(),e1=w(H,Q)/w(n.mi_1,n.ni_1),n1=a.kk_1*(1-e1);n1>5&&r.i(new jn("step_down",Xk(),"Resize Grid from "+n.mi_1+"\xD7"+n.ni_1+" to "+H+"\xD7"+Q,"Cuts total stud count by "+U1((1-e1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+H+"\xD7"+Q,H,Q))}var i1=Dk,L=new h6(i1);return R0(r,L)};var Lt;function WC(){return Lt}function oi(){return o6(),pv}function _i(){return o6(),mv}function hi(){return o6(),bv}function ci(){return o6(),yv}function di(){return o6(),Ev}function Nk(){return Rt(),Cv}function zk(){return Rt(),Iv}function Gk(){return Rt(),qv}function Wk(){return Rt(),Av}function Uk(){return Rt(),xv}function Xk(){return Rt(),Mv}function Hk(n,r,t){var a=x1(t.uj_1,16,1024),e=x1(t.vj_1,16,1024),i=w(a,e),l;if(r.length===i)l=r.slice();else{for(var u=0,s=new Int32Array(i);u<i;){var f=u,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=n4(W().wk_1).eh_1,s[f]=_,u=u+1|0}l=s}var h=l,c;t.xj_1.equals(L2())?c=Za():c=t.yj_1;var d=c,g;if(t.jk_1.vl()){var k=I4.dl(h,a,e,t);g=k==null?null:k.el_1}else g=null;var p=g,m=Fr().bm(h,a,e,t,d,p);if(m!=null&&p!=null){var b=0,y=h.length-1|0;if(b<=y)do{var C=b;b=b+1|0,p[C]&&(h[C]=m.im(C,a))}while(b<=y)}var B=$1().cn(t.jm(o,o,o,o,d),a,e),I;if(B==null)I=m==null?null:m.dm_1;else if((m==null?null:m.dm_1)==null)I=B;else{for(var q=0,x=B.length,A=Kr(x);q<x;){var M=q;A[M]=B[M]||m.dm_1[M],q=q+1|0}I=A}var j=I,T;t.jk_1.vl()||j!=null?T=I4.dn(h,a,e,t,j):T=null;var R=T,F=$1().en(t.jm(o,o,o,o,d),a,e),S=j0(),N=0,G=h.length-1|0;if(N<=G)n:do{var U=N;N=N+1|0;var z=R==null?null:R.el_1;if((z==null?null:z[U])===!0)continue n;var X=h[U],K=S.t1(X),Y=(K??0)+1|0;S.r2(X,Y)}while(N<=G);for(var $=S.w1(),Z=rp,J=new c6(Z),H=R0($,J),Q=S1(D1(H,10)),e1=0,n1=H.j();n1.k();){var i1=n1.l(),L=e1;e1=L+1|0;var s1=L0(L),t1=E(i1.p1(),s1+1|0);Q.i(t1)}var l1=Us(Q),h1=Yk(n,a,e,d,tp(m)),v1=h1.qb(),k1=h1.rb(),E1=Qk(n,h,a,e,t,v1.o()+1|0,R),f1=Zk(n,E1,v1,k1,a,e,l1,t,R==null?null:R.gl_1,F),g1=f1.qb(),B1=f1.rb(),c1=Vk(n,a,e,E1,v1,k1,g1,d,t,R),p1=np(n,a,e,E1,v1,k1,l1,t,F),R1=t.jm(a,e,o,o,d),w1=R==null?null:R.gl_1,L1;w1==null?L1=null:L1=I4.fn(t.jk_1,w1,g1);var j1=L1,A1=R==null?null:R.el_1,m1=m==null?null:m.cm_1,d1=m==null?null:m.dm_1,_1=m==null?null:m.em_1;return new U3(R1,a,e,h,E1,v1,k1,c1,p1,g1,B1,l1,j1,A1,m1,d1,_1??0,F)}function Pv(n,r){for(var t=k0().hn(r),a=V(),e=t.j();e.k();){var i=e.l();r.ak_1.r(i.eh_1)||a.i(i)}var l=a;if(r.ek_1.equals(Xi())){for(var u=l,s=V(),f=u.j();f.k();){var _=f.l();_.hh_1.equals(E0())&&s.i(_)}l=s}var h=k0().in(r),c=k0().jn(h,r);if(c!=null){for(var d=l,g=V(),k=d.j();k.k();){var p=k.l();c.r(p.eh_1)&&g.i(p)}if(l=g,l.o()<2){for(var m=k0().ln(r),b=m??o0(),y=V(),C=b.j();C.k();){var B=C.l();r.ak_1.r(B.eh_1)||y.i(B)}l=y}if(!l.m())return l}else if(r.fk_1){for(var I=l,q=V(),x=I.j();x.k();){var A=x.l();W().kn(h,A.eh_1)&&q.i(A)}var M=q;M.o()>=2&&(l=M)}return l.o()>=2?l:f0([W().wk_1.n(0),W().wk_1.n(1)])}function Kk(n,r,t,a,e){var i=r.mn_1,l=r.nn_1,u;e.xj_1.equals(L2())?u=t*5/(a*6):u=t/a;var s=u,f=i/l,_,h,c,d;if(f>s){h=l;var g=l*s,k=I0(g);_=x1(k,1,i),c=(i-_|0)/2|0,d=0}else{_=i;var p=i/s,m=I0(p);h=x1(m,1,l),c=0,d=(l-h|0)/2|0}var b=new Int32Array(w(_,h));r.pn(b,0,_,c,d,_,h);var y=new Float32Array(w(w(t,a),3)),C=_/t,B=h/a,I=e.gk_1*255,q=e.hk_1,x=e.ik_1,A=0;if(A<a)do{var M=A;A=A+1|0;var j=x1(U1(M*B),0,h-1|0),T=j+1|0,R=U1((M+1|0)*B),F=Math.max(T,R),S=e2(F,h),N=0;if(N<t)do{var G=N;N=N+1|0;for(var U=x1(U1(G*C),0,_-1|0),z=U+1|0,X=U1((G+1|0)*C),K=Math.max(z,X),Y=e2(K,_),$=new r1(0,0),Z=new r1(0,0),J=new r1(0,0),H=0,Q=(S-j|0)/6|0,e1=Math.max(1,Q),n1=(Y-U|0)/6|0,i1=Math.max(1,n1),L=j;L<S;){for(var s1=w(L,_),t1=U;t1<Y;){var l1=b[s1+t1|0],h1=$,v1=Ae.qn(l1);$=Y2(h1,p0(v1));var k1=Z,E1=Ae.rn(l1);Z=Y2(k1,p0(E1));var f1=J,g1=Ae.sn(l1);J=Y2(f1,p0(g1)),H=H+1|0,t1=t1+i1|0}L=L+e1|0}var B1=j4($),c1=H,p1=B1/Math.max(1,c1),R1=j4(Z),w1=H,L1=R1/Math.max(1,w1),j1=j4(J),A1=H,m1=j1/Math.max(1,A1);p1=(p1-128)*q+128+I,L1=(L1-128)*q+128+I,m1=(m1-128)*q+128+I;var d1=.299*p1+.587*L1+.114*m1;p1=et(d1+(p1-d1)*x,0,255),L1=et(d1+(L1-d1)*x,0,255),m1=et(d1+(m1-d1)*x,0,255);var _1=w(w(M,t)+G|0,3);y[_1]=p1,y[_1+1|0]=L1,y[_1+2|0]=m1}while(N<t)}while(A<a);return y}function $k(n,r,t,a,e,i){var l=r.slice(),u=new Int32Array(w(t,a)),s=i.dk_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var d=w(_,t)+c|0,g=w(d,3),k=l[g],p=I0(k),m=x1(p,0,255),b=l[g+1|0],y=I0(b),C=x1(y,0,255),B=l[g+2|0],I=I0(B),q=x1(I,0,255),x=N3(m,C,q),A=Jk(n,x[0],x[1],x[2],e,i.ek_1);if(u[d]=A.eh_1,s>0){var M=(m-A.oh_1|0)*s,j=(C-A.ph_1|0)*s,T=(q-A.qh_1|0)*s;O8(t,a,l,M,j,T,c+1|0,_,7/16),O8(t,a,l,M,j,T,c-1|0,_+1|0,3/16),O8(t,a,l,M,j,T,c,_+1|0,5/16),O8(t,a,l,M,j,T,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return u}function Jk(n,r,t,a,e,i){for(var l=e.n(0),u=34028235e31,s=e.j();s.k();){var f=s.l(),_=W().tn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:Cn();break}h=c;break;case 2:h=0;break;default:Cn();break}var d=h,g=_+d;g<u&&(u=g,l=f)}return l}function jv(n,r,t,a,e,i){var l=r.slice();if(!i.m()){var u=0,s=l.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=i.t1(l[f]);_==null||(l[f]=_)}while(u<=s)}if(e<=1.5)return l;for(var h=j0(),c=0,d=l.length;c<d;){var g=l[c];c=c+1|0;var k=h.t1(g),p=(k??0)+1|0;h.r2(g,p)}for(var m=h.w1(),b=ap,y=new d6(b),C=R0(m,y),B=S1(D1(C,10)),I=C.j();I.k();){var q=I.l(),x=q.p1();B.i(x)}var A=B,M=V(),j=j0(),T=A.j();n:for(;T.k();){var R=T.l(),F=W().zk_1.t1(R),S;if(F==null)continue n;S=F;var N=S,G;r:{for(var U=M.j();U.k();){var z=U.l();if(W().un(N,z)<=e){G=z;break r}}G=null}var X=G;if(X!=null){var K=X.eh_1;j.r2(R,K)}else M.i(N),j.r2(R,R)}var Y=0,$=l.length-1|0;if(Y<=$)do{var Z=Y;Y=Y+1|0;var J=j.t1(l[Z]);J==null||(l[Z]=J)}while(Y<=$);return l}function Yk(n,r,t,a,e){var i;e===o?i=ep:i=e,e=i;var l=V(),u=V(),s=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=c0(U1(_),1),c=t/16,d=Math.ceil(c),g=c0(U1(d),1),k=W().al_1,p=J8(),m=0;if(m<g)do{var b=m;m=m+1|0;var y=0;if(y<h)do{var C=y;y=y+1|0;var B=w(C,16),I=w(b,16),q=r-B|0,x=Math.min(16,q),A=t-I|0,M=Math.min(16,A),j=s;s=j+1|0,l.i(new F4(j,p,k,B,I,x,M,0,C,b,E0(),!0,p.sj_1,p.tj_1))}while(y<h)}while(m<g);var T=0;if(T<g)do{var R=T;T=T+1|0;var F=0;if(F<h)do{var S=F;if(F=F+1|0,(S+1|0)<h){var N=(S+1|0)*16,G=w(R,16),U=t-G|0,z=Math.min(16,U);if(z>=6){var X=z*.25,K=Math.min(4,X);u.i(new Tn(N,G+K,!1));var Y=z*.75,$=Math.min(12,Y);u.i(new Tn(N,G+$,!1))}else u.i(new Tn(N,G+z*.5,!1))}if((R+1|0)<g){var Z=(R+1|0)*16,J=w(S,16),H=r-J|0,Q=Math.min(16,H);if(Q>=6){var e1=Q*.25,n1=Math.min(4,e1);u.i(new Tn(J+n1,Z,!0));var i1=Q*.75,L=Math.min(12,i1);u.i(new Tn(J+L,Z,!0))}else u.i(new Tn(J+Q*.5,Z,!0))}}while(F<h)}while(T<g);break;case 0:var s1=r/16,t1=Math.ceil(s1),l1=c0(U1(t1),1),h1=t/16,v1=Math.ceil(h1),k1=c0(U1(v1),1),E1=Fi(),f1=0;if(f1<k1)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<l1)do{var c1=B1;B1=B1+1|0;var p1=w(c1,16),R1=w(g1,16),w1=s;s=w1+1|0;var L1=e(c1,g1),j1=r-p1|0,A1=Math.min(16,j1),m1=t-R1|0,d1=Math.min(16,m1);l.i(new F4(w1,E1,L1,p1,R1,A1,d1,0,c1,g1,E0(),!0,E1.sj_1,E1.tj_1))}while(B1<l1)}while(f1<k1);break;case 2:case 4:var _1=H0(a.ao()),T1=r/_1,Q1=Math.ceil(T1),i0=c0(U1(Q1),1),a0=t/_1,n0=Math.ceil(a0),V1=c0(U1(n0),1),d0=_1===32?Y8():zi(),O1=0;if(O1<V1)do{var e0=O1;O1=O1+1|0;var H1=0;if(H1<i0)do{var J1=H1;H1=H1+1|0;var l0=w(J1,_1),u0=w(e0,_1),s0=s;s=s0+1|0;var m0=e(J1,e0),M0=r-l0|0,v0=Math.min(_1,M0),W0=t-u0|0,y0=Math.min(_1,W0);l.i(new F4(s0,d0,m0,l0,u0,v0,y0,0,J1,e0,E0(),!0,d0.sj_1,d0.tj_1))}while(H1<i0)}while(O1<V1);break;case 3:break;default:Cn();break}return E(l,u)}function Qk(n,r,t,a,e,i,l){l=l===o?null:l;var u={_v:i},s=V(),f=l==null?null:l.el_1,_=l==null?null:l.fl_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var d=0;if(d<t)n:do{var g=d;d=d+1|0;var k=w(c,t)+g|0,p=_[k],m;if(p==null)continue n;m=p;var b=m,y=W().zk_1.t1(r[k]),C=y??W().al_1,B=u._v;u._v=B+1|0,s.i(new F4(B,b,C,g,c,1,1,1,g/16|0,c/16|0,W().bo(b,C),W().kn(b,C.eh_1),W().co(b,C),W().do(b,C)))}while(d<t)}while(h<a);return s}switch(e.xj_1.y1_1){case 0:case 1:var I=k0().in(e),q=I.equals(B4()),x=0;if(x<a)do{var A=x;x=x+1|0;var M=0;if(M<t)n:do{var j=M;if(M=M+1|0,(f==null?null:f[w(A,t)+j|0])===!0)continue n;var T=r[w(A,t)+j|0],R=W().zk_1.t1(T),F=R??W().al_1,S=k0().eo(I,F.eh_1,e),N;!S&&!q&&e.fk_1&&W().kn(Dt(),F.eh_1)?N=Dt():N=I;var G=N,U=k0().eo(G,F.eh_1,e),z=u._v;u._v=z+1|0,s.i(new F4(z,G,F,j,A,1,1,1,j/16|0,A/16|0,W().bo(G,F),U,W().co(G,F),W().do(G,F)))}while(M<t)}while(x<a);break;case 2:var X=f==null?null:Rd(f),K=X??Kr(w(t,a)),Y=e.fk_1&&e.yj_1.equals(i3()),$=e.yj_1.ao();if($!=null){var Z=Wn(P4($,t),$),J=Z.v_1,H=Z.w_1,Q=Z.x_1;if(Q>0&&J<=H||Q<0&&H<=J)do{var e1=J;J=J+Q|0;var n1=0;if(n1<a)do{var i1=n1;n1=n1+1|0,Rv(t,K,r,e,s,u,e1-1|0,i1,2,1)}while(n1<a)}while(e1!==H);var L=Wn(P4($,a),$),s1=L.v_1,t1=L.w_1,l1=L.x_1;if(l1>0&&s1<=t1||l1<0&&t1<=s1)do{var h1=s1;s1=s1+l1|0;var v1=0;if(v1<t)do{var k1=v1;v1=v1+1|0,Rv(t,K,r,e,s,u,k1,h1-1|0,1,2)}while(v1<t)}while(h1!==t1)}var E1=f0([new s2(z3(),4,2),new s2(z3(),2,4),new s2(H8(),4,1),new s2(H8(),1,4),new s2(Li(),2,2),new s2(e3(),2,1),new s2(e3(),1,2),new s2(Nt(),1,1)]),f1=0;if(f1<a)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<t)n:do{var c1=B1;if(B1=B1+1|0,K[w(g1,t)+c1|0])continue n;var p1=r[w(g1,t)+c1|0],R1=W().zk_1.t1(p1),w1=R1??W().al_1,L1=!1,j1=E1.j();r:for(;j1.k();){var A1=j1.l(),m1=A1.qb(),d1=A1.rb(),_1=A1.tf();if((c1+d1|0)>t||(g1+_1|0)>a)continue r;if(Y){var T1=c1/16|0,Q1=((c1+d1|0)-1|0)/16|0,i0=g1/16|0,a0=((g1+_1|0)-1|0)/16|0;if(T1!==Q1||i0!==a0)continue r}if(w(d1,_1)>1&&e.fk_1&&!W().kn(m1,w1.eh_1))continue r;var n0=!0,V1=0;if(V1<_1)t:do{var d0=V1;V1=V1+1|0;var O1=0;if(O1<d1)do{var e0=O1;O1=O1+1|0;var H1=w(g1+d0|0,t)+(c1+e0|0)|0;if(K[H1]||r[H1]!==p1){n0=!1;break t}}while(O1<d1)}while(V1<_1);if(n0){var J1=0;if(J1<_1)do{var l0=J1;J1=J1+1|0;var u0=0;if(u0<d1)do{var s0=u0;u0=u0+1|0,K[w(g1+l0|0,t)+(c1+s0|0)|0]=!0}while(u0<d1)}while(J1<_1);var m0=W().kn(m1,w1.eh_1),M0=u._v;u._v=M0+1|0,s.i(new F4(M0,m1,w1,c1,g1,d1,_1,1,c1/16|0,g1/16|0,W().bo(m1,w1),m0,W().co(m1,w1),W().do(m1,w1))),L1=!0;break r}}if(!L1){K[w(g1,t)+c1|0]=!0;var v0=Nt(),W0=u._v;u._v=W0+1|0,s.i(new F4(W0,v0,w1,c1,g1,1,1,1,c1/16|0,g1/16|0,W().bo(v0,w1),W().kn(v0,w1.eh_1),W().co(v0,w1),W().do(v0,w1)))}}while(B1<t)}while(f1<a);break;case 3:var y0=Pn(),g0=a-1|0;if(0<=g0)do{var w0=g0;g0=g0+-1|0;for(var B0=cr(),C0=0;C0<t;){for(var a2=r[w(w0,t)+C0|0],A2=W().zk_1.t1(a2),h0=A2??W().al_1,P0=1;P0<4&&(C0+P0|0)<t&&r[(w(w0,t)+C0|0)+P0|0]===a2;)P0=P0+1|0;var U0=G7(P0,1),Q0=V(),K0=U0.v_1,Z0=U0.w_1,F0=U0.x_1;if(F0>0&&K0<=Z0||F0<0&&Z0<=K0)do{var f2=K0;K0=K0+F0|0;var x2=f2,i4=Sv(r3,x2);(x2===1||!e.fk_1||W().kn(i4,h0.eh_1))&&Q0.i(f2)}while(f2!==Z0);var O0=Q0,o2;if(e.fk_1&&w0<(a-1|0)){var _2;n:{for(var M2=O0.j();M2.k();){var $0=M2.l(),U2=C0+$0|0;if(U2===t||!y0.r(U2)){_2=$0;break n}}_2=null}var X2=_2;o2=X2??n4(O0)}else o2=n4(O0);var P2=o2,h2=Sv(n,P2),j2=u._v;u._v=j2+1|0,s.i(new F4(j2,h2,h0,C0,w0,P2,1,1,C0/16|0,w0/16|0,W().bo(h2,h0),W().kn(h2,h0.eh_1),W().co(h2,h0),W().do(h2,h0))),C0=C0+P2|0,C0<t&&B0.i(C0)}y0=B0}while(0<=g0);break;default:Cn();break}return s}function Sv(n,r){switch(r){case 4:return $8();case 3:return zt();case 2:return Ti();default:return K8()}}function Zk(n,r,t,a,e,i,l,u,s,f){s=s===o?null:s,f=f===o?o0():f;for(var _=j0(),h=r.j();h.k();){var c=h.l(),d=E(c.go_1,c.ho_1),g=_.t1(d),k=(g??0)+1|0;_.r2(d,k)}for(var p=t.j();p.k();){var m=p.l(),b=E(m.go_1,m.ho_1),y=_.t1(b),C=(y??0)+1|0;_.r2(b,C)}if(!a.m()){var B=E(Ar(),W().al_1),I=_.t1(B),q=(I??0)+a.o()|0;_.r2(B,q)}for(var x=f.j();x.k();){var A=x.l(),M=W().zk_1.t1(A.uo_1),j=E(A.to_1,M??W().al_1),T=_.t1(j),R=(T??0)+1|0;_.r2(j,R)}for(var F=_.w1(),S=S1(D1(F,10)),N=F.j();N.k();){var G=N.l(),U=G.p1(),z=G.q1(),X=U.qb(),K=U.rb(),Y=W().co(X,K),$=W().do(X,K),Z=W().bo(X,K),J=k0().eo(X,K.eh_1,u),H;if(s==null)H=null;else{var Q=s.gp(X,K.eh_1);H=Math.min(z,Q)}var e1=H,n1=e1??0,i1;s==null&&!X.rj_1&&!X.equals(B4())&&(!Z.equals(E0())||!J)?i1=W().hp(K,X):i1=null;var L=i1,s1;L==null?s1=null:s1=W().co(X,L);var t1=s1,l1=t1??Y,h1=(Y-l1)*z,v1=Math.max(0,h1),k1=Y*(z-n1|0),E1=$*(z-n1|0),f1;if(X.rj_1)f1=0;else{var g1=l.t1(K.eh_1);f1=g1??0}var B1=new hn(X,K,z,Z,J,Y,$,k1,E1,f1,L,v1,n1);S.i(B1)}for(var c1=S,p1=ip,R1=new Ir(p1),w1=lp(R1),L1=new Ir(w1),j1=R0(c1,L1),A1=V(),m1=j1.j();m1.k();){var d1=m1.l();d1.pg_1.rj_1||A1.i(d1)}for(var _1=0,T1=A1.j();T1.k();){var Q1=T1.l(),i0=_1;_1=i0+Q1.wg_1}for(var a0=_1,n0=V(),V1=j1.j();V1.k();){var d0=V1.l();d0.pg_1.rj_1&&n0.i(d0)}for(var O1=0,e0=n0.j();e0.k();){var H1=e0.l(),J1=O1;O1=J1+H1.wg_1}for(var l0=O1,u0=a0+l0,s0=0,m0=j1.j();m0.k();){var M0=m0.l(),v0=s0;s0=v0+M0.xg_1}for(var W0=s0,y0=V(),g0=j1.j();g0.k();){var w0=g0.l();!w0.pg_1.rj_1&&w0.sg_1.equals(t2())&&y0.i(w0)}for(var B0=0,C0=y0.j();C0.k();){var a2=C0.l(),A2=B0;B0=A2+a2.ah_1}var h0=B0,P0;if(u.xj_1.equals(m6())){for(var U0=0,Q0=r.j();Q0.k();){var K0=Q0.l(),Z0=U0,F0=w(K0.ko_1,K0.lo_1);U0=Z0+W().co(Nt(),K0.ho_1)*F0}var f2=U0,x2=f2-a0;P0=Math.max(0,x2)}else P0=0;var i4=P0,O0=r.o(),o2=Math.max(1,O0),_2;n:{var M2;if(O(r,z1)?M2=r.m():M2=!1,M2){_2=0;break n}for(var $0=0,U2=r.j();U2.k();){var X2=U2.l();X2.po_1.equals(E0())&&($0=$0+1|0,$4($0))}_2=$0}var P2=_2,h2;n:{var j2;if(O(r,z1)?j2=r.m():j2=!1,j2){h2=0;break n}for(var c2=0,l4=r.j();l4.k();){var b2=l4.l();b2.po_1.equals(T0())&&(c2=c2+1|0,$4(c2))}h2=c2}var V2=h2,J0;n:{var H2;if(O(r,z1)?H2=r.m():H2=!1,H2){J0=0;break n}for(var F2=0,nn=r.j();nn.k();){var pn=nn.l();pn.po_1.equals(t2())&&(F2=F2+1|0,$4(F2))}J0=F2}var mn=J0,rn=I0(P2*100/o2),W4=I0(mn*100/o2),x4=c0((100-rn|0)-W4|0,0),k4=w(e,i),U4=Math.max(1,k4),O2=new Xt(u0,W0,a0,l0,h0,i4,u0/U4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,j1.o(),rn,x4,W4);return E(j1,O2)}function Vk(n,r,t,a,e,i,l,u,s,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),d=c0(U1(c),1),g=t/16,k=Math.ceil(g),p=c0(U1(k),1),m=Kr(w(r,t)),b=0,y=a.j();y.k();){var C=y.l(),B=0,I=C.lo_1;if(B<I)do{var q=B;B=B+1|0;var x=0,A=C.ko_1;if(x<A)do{var M=x;x=x+1|0;var j=w(C.jo_1+q|0,r)+(C.io_1+M|0)|0;0<=j&&j<=(m.length-1|0)&&(m[j]&&(b=b+1|0),m[j]=!0)}while(x<A)}while(B<I)}var T=f==null?null:f.el_1,R=uc(m),F;n:{var S;if(O(R,z1)?S=R.m():S=!1,S){F=0;break n}var N=0,G=R.v_1,U=R.w_1;if(G<=U)do{var z=G;G=G+1|0;var X=z,K;m[X]?K=!1:K=(T==null?null:T[X])!==!0,K&&(N=N+1|0,$4(N))}while(z!==U);F=N}var Y=F,$=Y===0?X3():i7(),Z=Np(),J=Y===0?"100% Stud Foundation Verified":""+Y+" Unanchored Studs",H;switch(u.y1_1){case 1:H="All "+(T==null?w(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:H="All "+(T==null?w(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(T!=null?", and the plate itself fills every stud left off.":".");break;case 2:H="All "+(T==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:H="All "+(T==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:H="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:Cn();break}_.i(new C4("foundation_check",$,Z,J,H,Y));var Q;u.equals(i3())?Q=w(d-1|0,p)+w(p-1|0,d)|0:Q=0;var e1=Q;if(u.equals(i3())){var n1;e1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+e1+" panel seams.";var i1=n1;_.i(new C4("technic_pin_check",X3(),Ji(),e1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",i1,i.o()))}u.equals(Ln())&&w(d,p)>1&&_.i(new C4("plate_joint_check",X3(),Ji(),""+w(d,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var L=u.ao();if(L!=null){var s1=c0(((r+L|0)-1|0)/L|0,1),t1=c0(((t+L|0)-1|0)/L|0,1);if(w(s1,t1)>1){var l1=0,h1=Wn(P4(L,r),L),v1=h1.v_1,k1=h1.w_1,E1=h1.x_1;if(E1>0&&v1<=k1||E1<0&&k1<=v1)do{var f1=v1;v1=v1+E1|0;var g1;n:{var B1;if(O(a,z1)?B1=a.m():B1=!1,B1){g1=!1;break n}for(var c1=a.j();c1.k();){var p1=c1.l();if(p1.io_1<f1&&(p1.io_1+p1.ko_1|0)>f1){g1=!0;break n}}g1=!1}g1&&(l1=l1+1|0)}while(f1!==k1);var R1=Wn(P4(L,t),L),w1=R1.v_1,L1=R1.w_1,j1=R1.x_1;if(j1>0&&w1<=L1||j1<0&&L1<=w1)do{var A1=w1;w1=w1+j1|0;var m1;n:{var d1;if(O(a,z1)?d1=a.m():d1=!1,d1){m1=!1;break n}for(var _1=a.j();_1.k();){var T1=_1.l();if(T1.jo_1<A1&&(T1.jo_1+T1.lo_1|0)>A1){m1=!0;break n}}m1=!1}m1&&(l1=l1+1|0)}while(A1!==L1);var Q1=(s1-1|0)+(t1-1|0)|0,i0;n:{var a0;if(O(a,z1)?a0=a.m():a0=!1,a0){i0=0;break n}for(var n0=0,V1=a.j();V1.k();){var d0=V1.l();((d0.io_1/L|0)!==(((d0.io_1+d0.ko_1|0)-1|0)/L|0)||(d0.jo_1/L|0)!==(((d0.jo_1+d0.lo_1|0)-1|0)/L|0))&&(n0=n0+1|0,$4(n0))}i0=n0}var O1=i0,e0=L===32?"3811":"4186";_.i(new C4("baseplate_joint_check",l1===Q1?X3():ne(),Ji(),l1===Q1?""+w(s1,t1)+" Baseplates Joined on Top":""+(Q1-l1|0)+" of "+Q1+" Baseplate Seams Not Joined",e0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(l1===Q1?""+O1+" pieces on top sit across the seams and hold them.":(O1>0?"Only "+O1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),Q1-l1|0))}}var H1=0;if(s.xj_1.equals(L2())){for(var J1=0,l0=Array(t);J1<t;)l0[J1]=cr(),J1=J1+1|0;for(var u0=l0,s0=a.j();s0.k();){var m0=s0.l(),M0=m0.io_1+m0.ko_1|0;M0<r&&u0[m0.jo_1].i(M0)}var v0=1;if(v0<r)do{var W0=v0;v0=v0+1|0;var y0=0,g0=0,w0=0;if(w0<t)do{var B0=w0;w0=w0+1|0,u0[B0].r(W0)?(y0=y0+1|0,y0>g0&&(g0=y0)):y0=0}while(w0<t);g0>=4&&(H1=H1+1|0)}while(v0<r);var C0=H1===0?X3():ne(),a2=s_(),A2=H1===0?"Running-Bond Interlock Verified":""+H1+" Vertical Shear Seams",h0;H1===0?h0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":h0=""+H1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.i(new C4("seam_stagger_check",C0,a2,A2,h0,H1,H1>0&&!s.fk_1,"Enforce Seam Stagger"))}else if(s.xj_1.equals(m6())&&u.equals(i3())){var P0;n:{var U0;if(O(a,z1)?U0=a.m():U0=!1,U0){P0=0;break n}for(var Q0=0,K0=a.j();K0.k();){var Z0=K0.l();((Z0.io_1/16|0)!==(((Z0.io_1+Z0.ko_1|0)-1|0)/16|0)||(Z0.jo_1/16|0)!==(((Z0.jo_1+Z0.lo_1|0)-1|0)/16|0))&&(Q0=Q0+1|0,$4(Q0))}P0=Q0}var F0=P0;H1=F0;var f2=F0===0?X3():ne(),x2=s_(),i4=F0===0?"Modular Panel Seams Respected":""+F0+" Plates Cross Frame Seams",O0;F0===0?O0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":O0=""+F0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.i(new C4("module_seam_check",f2,x2,i4,O0,F0,F0>0,"Split at Frame Seams"))}_.i(new C4("collision_check",b===0?X3():i7(),zp(),b===0?"Zero Collisions & Legal Stud Pitch":""+b+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",b));for(var o2=V(),_2=a.j();_2.k();){var M2=_2.l();M2.qo_1||o2.i(M2)}var $0=o2,U2=$0.m()?X3():i7(),X2=Gp(),P2;$0.m()?P2="100% Real Official Mold \xD7 Color Combos":P2=""+$0.o()+" Unproduced Mold \xD7 Color Parts";var h2=P2,j2;if($0.m())j2="Every placed element ID & color combination exists in official production records.";else{var c2=k0().in(s);j2="Some selected colors were never produced in "+k0().ip(c2,s)+". Auto-fix substitutes legal production molds or colors."}var l4=j2,b2=$0.o(),V2=!$0.m();_.i(new C4("color_mold_legality",U2,X2,h2,l4,b2,V2,"Fix Illegal Parts"));var J0;if((f==null?null:f.gl_1)!=null)J0=o0();else{for(var H2=V(),F2=l.j();F2.k();){var nn=F2.l();!nn.pg_1.rj_1&&nn.sg_1.equals(t2())&&H2.i(nn)}J0=H2}for(var pn=J0,mn=0,rn=pn.j();rn.k();){var W4=rn.l(),x4=mn;mn=x4+W4.rg_1|0}var k4=mn;if(pn.m())_.i(new C4("rarity_ok",X3(),v_(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var U4=yn(pn,3).j();U4.k();){var O2=U4.l(),M4=O2.zg_1,Q6="rare_"+O2.qg_1.eh_1,fa=ne(),Z6=v_(),Gr=O2.qg_1.fh_1+" ("+O2.rg_1+"\xD7 "+k0().jp(O2.pg_1,s)+") is Rare/Retired",er;M4!=null?er="Est. $"+w3(O2.wg_1)+" ("+w3(O2.ug_1)+"/ea). Swap to Common "+M4.fh_1+" to save ~$"+w3(O2.ah_1)+".":er="High secondary-market scarcity increases build cost.";var V6=er,k3=M4!=null,On;M4==null?On=null:On="Swap \u2192 "+M4.fh_1;var ir=On;_.i(new C4(Q6,fa,Z6,Gr,V6,O2.rg_1,k3,ir,O2.qg_1.eh_1,M4==null?null:M4.eh_1,O2.ah_1))}var Dn;n:{var bn;if(O(_,z1)?bn=_.m():bn=!1,bn){Dn=0;break n}for(var Nn=0,p3=_.j();p3.k();){var oa=p3.l();oa.lp_1.equals(i7())&&(Nn=Nn+1|0,$4(Nn))}Dn=Nn}var xe=Dn,_a;n:{var nt;if(O(_,z1)?nt=_.m():nt=!1,nt){_a=0;break n}for(var lr=0,rt=_.j();rt.k();){var Me=rt.l();Me.lp_1.equals(ne())&&(lr=lr+1|0,$4(lr))}_a=lr}var Wr=_a,ha=x1((100-w(xe,25)|0)-w(Wr,8)|0,20,100);return new Wt(xe===0&&H1===0,ha,_,k4,$0.o(),H1,i.o(),d,p)}function np(n,r,t,a,e,i,l,u,s){s=s===o?o0():s;var f=V(),_=1,h=x0();if(!e.m()){var c=wi(n,e,i,l),d=_;_=d+1|0;var g;i.m()?g="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":g="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.i(new cn(d,"Assemble Structural Backing",g,"Foundation",!0,e,i,c,Pn(),new W3(0,0,r,t))),gi(h,e)}if(u.xj_1.equals(L2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,b=Math.max(0,m),y=V(),C=a.j();C.k();){var B=C.l(),I=B.jo_1;b<=I&&I<=p&&y.i(B)}var q=y;if(!q.m()){var x=t-p|0,A=t-b|0,M=_;_=M+1|0,f.i(new cn(M,"Brick Courses "+x+"\u2013"+A,"Press firmly to interlock running-bond seams across row "+x+" to "+A,"Rows "+x+"\u2013"+A,!1,q,o0(),wi(n,q,o0(),l),ki(h),new W3(0,b,r,(p-b|0)+1|0))),gi(h,q)}p=b-1|0}else{for(var j=r/16,T=Math.ceil(j),R=c0(U1(T),1),F=t/16,S=Math.ceil(F),N=c0(U1(S),1),G=j0(),U=a.j();U.k();){var z=U.l(),X=E(z.oo_1,z.no_1),K=G.t1(X),Y;if(K==null){var $=V();G.r2(X,$),Y=$}else Y=K;var Z=Y;Z.i(z)}var J=G,H=0;if(H<N)do{var Q=H;H=H+1|0;var e1=$2(Sl(65,Q)),n1=0;if(n1<R)n:do{var i1=n1;n1=n1+1|0;var L="Panel "+e1+(i1+1|0),s1=w(i1,16),t1=w(Q,16),l1=r-s1|0,h1=Math.min(16,l1),v1=t-t1|0,k1=Math.min(16,v1),E1=J.t1(E(Q,i1)),f1=E1??o0();if(f1.m())continue n;for(var g1=j0(),B1=f1.j();B1.k();){var c1=B1.l(),p1=c1.ho_1.eh_1,R1=g1.t1(p1),w1;if(R1==null){var L1=V();g1.r2(p1,L1),w1=L1}else w1=R1;var j1=w1;j1.i(c1)}for(var A1=g1.w1(),m1=up(l),d1=new L3(m1),_1=R0(A1,d1),T1=_1.o()>8?3:2,Q1=Al(_1,T1),i0=0,a0=Q1.j();a0.k();){var n0=a0.l(),V1=i0;i0=V1+1|0;for(var d0=L0(V1),O1=V(),e0=n0.j();e0.k();){var H1=e0.l(),J1=H1.q1();Y4(O1,J1)}for(var l0=O1,u0=V(),s0=n0.j();s0.k();){var m0=s0.l(),M0=W().zk_1.t1(m0.p1()),v0=M0==null?null:M0.fh_1;v0==null||u0.i(v0)}var W0=d2(u0," + "),y0=_;_=y0+1|0,f.i(new cn(y0,L+" \xB7 Pass "+(d0+1|0)+"/"+Q1.o(),"Place "+l0.o()+" elements: "+W0,L,!1,l0,o0(),wi(r3,l0,o0(),l),ki(h),new W3(s1,t1,h1,k1))),gi(h,l0)}}while(n1<R)}while(H<N)}for(var g0=u.xj_1.equals(L2()),w0=j0(),B0=s.j();B0.k();){var C0=B0.l(),a2=C0.ap_1,A2=w0.t1(a2),h0;if(A2==null){var P0=V();w0.r2(a2,P0),h0=P0}else h0=A2;var U0=h0;U0.i(C0)}for(var Q0=w0.w1(),K0=sp,Z0=new L3(K0),F0=R0(Q0,Z0),f2=S1(D1(F0,10)),x2=F0.j();x2.k();){for(var i4=x2.l(),O0=i4.p1(),o2=i4.q1(),_2=$1().vp(O0,g0,u.yj_1.ao()!=null),M2=_2.qb(),$0=_2.rb(),U2=new Xa(o2),X2=ze(U2),P2=X2.w1(),h2=S1(D1(P2,10)),j2=P2.j();j2.k();){var c2=j2.l(),l4=c2.p1(),b2=c2.q1(),V2=l4.qb(),J0=l4.rb(),H2=W().co(V2,J0),F2=W().do(V2,J0),nn=new hn(V2,J0,b2,W().bo(V2,J0),W().kn(V2,J0.eh_1),H2,F2,H2*b2,F2*b2,0);h2.i(nn)}var pn=vp,mn=new L3(pn),rn=R0(h2,mn),W4=E(O0,fp(M2,$0,o2,rn,r,t,h));f2.i(W4)}for(var x4=f2,k4=S1(f.o()+x4.o()|0),U4=V(),O2=x4.j();O2.k();){var M4=O2.l();g0&&M4.zb_1===0&&U4.i(M4)}for(var Q6=U4.j();Q6.k();){var fa=Q6.l();k4.i(fa.ac_1(0))}k4.p(f);for(var Z6=V(),Gr=x4.j();Gr.k();){var er=Gr.l();g0&&er.zb_1===0||Z6.i(er)}for(var V6=Z6.j();V6.k();){var k3=V6.l();k4.i(k3.ac_1(0))}for(var On=S1(D1(k4,10)),ir=0,Dn=k4.j();Dn.k();){var bn=Dn.l(),Nn=ir;ir=Nn+1|0;var p3=L0(Nn),oa=bn.wp_1===(p3+1|0)?bn:bn.gq(p3+1|0);On.i(oa)}return On}function wi(n,r,t,a){for(var e=j0(),i=r.j();i.k();){var l=i.l(),u=E(l.go_1,l.ho_1),s=e.t1(u),f=(s??0)+1|0;e.r2(u,f)}if(!t.m()){var _=E(Ar(),W().al_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var d=e.w1(),g=S1(D1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.p1(),b=p.q1(),y=m.qb(),C=m.rb(),B=W().co(y,C),I=W().do(y,C),q=W().bo(y,C),x=W().kn(y,C.eh_1),A=B*b,M=I*b,j;if(y.rj_1)j=0;else{var T=a.t1(C.eh_1);j=T??0}var R=new hn(y,C,b,q,x,B,I,A,M,j);g.i(R)}var F=op,S=new w6(F);return R0(g,S)}function c6(n){this.hq_1=n}v(c6).ha=function(n,r){return this.hq_1(n,r)},v(c6).compare=function(n,r){return this.ha(n,r)},v(c6).h2=function(){return this.hq_1},v(c6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(c6).hashCode=function(){return M1(this.h2())};function d6(n){this.iq_1=n}v(d6).ha=function(n,r){return this.iq_1(n,r)},v(d6).compare=function(n,r){return this.ha(n,r)},v(d6).h2=function(){return this.iq_1},v(d6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(d6).hashCode=function(){return M1(this.h2())};function Ir(n){this.jq_1=n}v(Ir).ha=function(n,r){return this.jq_1(n,r)},v(Ir).compare=function(n,r){return this.ha(n,r)},v(Ir).h2=function(){return this.jq_1},v(Ir).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Ir).hashCode=function(){return M1(this.h2())};function L3(n){this.kq_1=n}v(L3).ha=function(n,r){return this.kq_1(n,r)},v(L3).compare=function(n,r){return this.ha(n,r)},v(L3).h2=function(){return this.kq_1},v(L3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(L3).hashCode=function(){return M1(this.h2())};function w6(n){this.lq_1=n}v(w6).ha=function(n,r){return this.lq_1(n,r)},v(w6).compare=function(n,r){return this.ha(n,r)},v(w6).h2=function(){return this.lq_1},v(w6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(w6).hashCode=function(){return M1(this.h2())};function rp(n,r){var t=r.q1(),a=n.q1();return _0(t,a)}function tp(n){return function(r,t){var a=n,e;a==null?e=null:e=W().zk_1.t1(a.mq(r,t));var i=e;return i??W().al_1}}function O8(n,r,t,a,e,i,l,u,s){if(0<=l&&l<n&&(0<=u&&u<r)){var f=w(w(u,n)+l|0,3);t[f]=et(t[f]+a*s,0,255),t[f+1|0]=et(t[f+1|0]+e*s,0,255),t[f+2|0]=et(t[f+2|0]+i*s,0,255)}}function ap(n,r){var t=r.q1(),a=n.q1();return _0(t,a)}function ep(n,r){return W().al_1}function Rv(n,r,t,a,e,i,l,u,s,f){var _=w(u,n)+l|0,h=w((u+f|0)-1|0,n)+((l+s|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return D;var c=W().zk_1.t1(t[_]),d=c??W().al_1;if(a.fk_1&&!W().kn(e3(),d.eh_1))return D;r[_]=!0,r[h]=!0;var g=i._v;i._v=g+1|0,e.i(new F4(g,e3(),d,l,u,s,f,1,l/16|0,u/16|0,W().bo(e3(),d),W().kn(e3(),d.eh_1),W().co(e3(),d),W().do(e3(),d)))}function ip(n,r){var t=n.pg_1.rj_1,a=r.pg_1.rj_1;return _0(t,a)}function lp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,l=r.wg_1;e=_0(i,l)}return e}}function gi(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.fo_1,i=n.t1(e),l;if(i==null){var u=n.o();n.r2(e,u),l=u}else l=i}return D}function ki(n){return new Ut(n,n.o())}function up(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),l=i??99;return _0(e,l)}}function sp(n,r){var t=n.p1(),a=r.p1();return _0(t,a)}function Xa(n){this.nq_1=n}v(Xa).p2=function(){return this.nq_1.j()},v(Xa).oq=function(n){var r=W().zk_1.t1(n.uo_1);return E(n.to_1,r??W().al_1)},v(Xa).q2=function(n){return this.oq(n)};function vp(n,r){var t=r.rg_1,a=n.rg_1;return _0(t,a)}function fp(n,r,t,a,e,i,l){return function(u){return new cn(u,n,r+" ("+t.o()+" parts)","Frame",!0,o0(),o0(),a,ki(l),new W3(0,0,e,i))}}function op(n,r){var t=r.rg_1,a=n.rg_1;return _0(t,a)}function Tt(){}v(Tt).pq=function(n,r){if(r.jk_1.vl())return I4.pq(n,r);var t=x1(r.uj_1,16,1024),a=x1(r.vj_1,16,1024),e=Pv(this,r),i=Kk(this,n,t,a,r),l=$k(this,i,t,a,e,r),u=jv(this,l,t,a,r.ck_1,r.bk_1);return this.rq(a4.qq(u,t,a,r.jk_1.ul_1),r.jm(t,a))},v(Tt).sq=function(n){return Pv(this,n)},v(Tt).tq=function(n,r,t,a){return jv(this,n,r,t,a.ck_1,a.bk_1)},v(Tt).rq=function(n,r){return Hk(this,n,I4.uq(r))};var r3;function UC(){return r3}var Lv;function Ha(){if(Lv)return D;Lv=!0,Tv=new D8("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),Fv=new D8("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),Ov=new D8("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var Tv,Fv,Ov;function _p(){return Ha(),[Nv(),hp(),zv()]}function pi(){return Ha(),mi==null&&(mi=E4(_p())),mi}var mi;function D8(n,r,t,a,e,i){G1.call(this,n,r),this.xq_1=t,this.yq_1=a,this.zq_1=e,this.ar_1=i}function Dv(n,r,t){return k0().ip(r,t.li_1)}function T3(n,r){var t;return Qn(r,44)||Qn(r,34)||Qn(r,10)||Qn(r,13)?t='"'+f8(r,'"','""')+'"':t=r,t}function Sn(){bi=this,this.ch_1=Ta([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,1050),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,326),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,1103),E(65,82),E(49,503),E(10,8),E(9,7),E(236,1062),E(158,158),E(67,80),E(167,1136),E(241,1089)])}v(Sn).br=function(n){var r=this.ch_1.t1(n),t=r??k2().er(n);return t??n},v(Sn).dh=function(n,r){return n.equals(B4())?k0().jp(n,r):this.fr(n)},v(Sn).gr=function(n,r){var t;if(n.equals(B4())){var a=k0().mr(r),e=a==null?null:a.nr_1;t=e??"3024"}else{var i=W2().lr(n);t=i??n.jj_1}return t},v(Sn).fr=function(n){return n.equals(X8())?"3070":n.jj_1},v(Sn).rr=function(n,r){return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+r.zq_1+".csv"},v(Sn).gi=function(n,r){if(r.m())return n.ui_1;for(var t=n.ui_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.sr())||a.i(i)}return a},v(Sn).tr=function(n,r,t,a){var e=this.gi(n,t),i=I2();switch(r.y1_1){case 0:var l="Part,Color,Quantity,Is Spare";i.s6(l).t6(10);for(var u=e.j();u.k();){var s=u.l(),f=this.br(s.qg_1.eh_1),_=d2(f0([T3(this,this.gr(s.pg_1,n.li_1)),f.toString(),s.rg_1.toString(),"False"]),",");i.s6(_).t6(10)}break;case 1:var h="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";i.s6(h).t6(10);for(var c=e.j();c.k();){var d=c.l(),g=d2(f0(["P",T3(this,this.dh(d.pg_1,n.li_1)),T3(this,Dv(this,d.pg_1,n)),d.qg_1.eh_1.toString(),T3(this,k2().ur(d.qg_1)),d.rg_1.toString(),a.yh_1,T3(this,d.sg_1.yr_1),w3(d.vg_1),w3(d.xg_1)]),",");i.s6(g).t6(10)}break;case 2:var k="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";i.s6(k).t6(10);for(var p=e.j();p.k();){var m=p.l(),b=d2(f0([T3(this,this.dh(m.pg_1,n.li_1)),T3(this,Dv(this,m.pg_1,n)),m.qg_1.eh_1.toString(),T3(this,m.qg_1.fh_1),m.rg_1.toString(),T3(this,m.sg_1.xr_1),w3(m.ug_1),w3(m.wg_1)]),",");i.s6(b).t6(10)}break;default:Cn();break}return i.toString()},v(Sn).dj=function(n,r,t,a,e){return t=t===o?Pn():t,a=a===o?Ht():a,e===o?this.tr(n,r,t,a):e.tr.call(this,n,r,t,a)},v(Sn).zr=function(n){var r=I2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.mi_1+" x "+n.ni_1+" studs";r.s6(a).t6(10);var e="Style: "+n.li_1.xj_1.cs_1;r.s6(e).t6(10);var i="Backing: "+n.li_1.yj_1.xn_1;r.s6(i).t6(10);var l="Engineering Legality: "+(n.si_1.gs_1?"100% LEGAL":"Needs Review")+" ("+n.si_1.hs_1+"/100)";r.s6(l).t6(10);var u="Total Pieces: "+n.vi_1.rk_1+" ("+n.vi_1.sk_1+" unique lots)";r.s6(u).t6(10);var s="Estimated Cost (Pick a Brick New): $"+w3(n.vi_1.kk_1);r.s6(s).t6(10);var f="Estimated Cost (BrickLink Market): $"+w3(n.vi_1.lk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.ui_1.j();h.k();){var c=h.l(),d="- "+this.dh(c.pg_1,n.li_1)+" ("+k0().ps(c.pg_1,n.li_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+w3(c.wg_1)+" ["+c.sg_1.yr_1+"]";r.s6(d).t6(10)}return r.toString()};var bi;function F3(){return bi==null&&new Sn,bi}function Nv(){return Ha(),Tv}function hp(){return Ha(),Fv}function zv(){return Ha(),Ov}function N8(n,r){var t=J4("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:ys(a);return e??0}function O3(n){this.qs_1=n}v(O3).ha=function(n,r){return this.qs_1(n,r)},v(O3).compare=function(n,r){return this.ha(n,r)},v(O3).h2=function(){return this.qs_1},v(O3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(O3).hashCode=function(){return M1(this.h2())};function D3(n){this.rs_1=n}v(D3).ha=function(n,r){return this.rs_1(n,r)},v(D3).compare=function(n,r){return this.ha(n,r)},v(D3).h2=function(){return this.rs_1},v(D3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(D3).hashCode=function(){return M1(this.h2())};function cp(n,r){var t=D0(n,"flash")&&!D0(n,"lite")?0:D0(n,"flash")?1:2,a=D0(r,"flash")&&!D0(r,"lite")?0:D0(r,"flash")?1:2;return _0(t,a)}function dp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=D0(r,"preview")||D0(r,"exp")?1:0,l=D0(t,"preview")||D0(t,"exp")?1:0;e=_0(i,l)}return e}}function wp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=N8(t3(),t),l=N8(t3(),r);e=_0(i,l)}return e}}function gp(n,r){var t=D0(n,"preview")?1:0,a=D0(r,"preview")?1:0;return _0(t,a)}function kp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=N8(t3(),t),l=N8(t3(),r);e=_0(i,l)}return e}}function pp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=D0(r,"flash")?0:1,l=D0(t,"flash")?0:1;e=_0(i,l)}return e}}function g6(){yi=this,this.ss_1=f0(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}v(g6).ts=function(n,r){for(var t=Ur(n),a=V(),e=t.j();e.k();){var i=e.l(),l;if(i!==r&&Jn(i,"gemini")){var u=t3().ss_1,s;n:{var f;if(O(u,z1)?f=u.m():f=!1,f){s=!0;break n}for(var _=u.j();_.k();){var h=_.l();if(D0(i,h)){s=!1;break n}}s=!0}l=s}else l=!1;l&&a.i(i)}for(var c=V(),d=a.j();d.k();){var g=d.l();(D0(g,"flash")||D0(g,"pro"))&&c.i(g)}var k=c,p=cp,m=new O3(p),b=dp(m),y=new O3(b),C=wp(y),B=new O3(C),I=R0(k,B);return yn(K2(Q2(r),I),4)},v(g6).us=function(n){for(var r=Ur(n),t=V(),a=r.j();a.k();){var e=a.l();Jn(e,"gemini")&&D0(e,"image")&&t.i(e)}var i=t,l=gp,u=new D3(l),s=kp(u),f=new D3(s),_=pp(f),h=new D3(_);return yn(R0(i,h),3)},v(g6).vs=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!D0(a,"api key");break;default:t=!1;break}return t},v(g6).ws=function(n){var r=J4("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=Es(a.fa().n(1)),i=G0(a.fa().n(2)),l=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&l===5&&D0(n,"flash")?'{"thinkingBudget":0}':e===2&&l===5?'{"thinkingBudget":128}':null},v(g6).xs=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&pr("per[ _-]?day|free_tier|limit: 0",mr()).e9(r))return null;var t=J4('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:ys(e),l=Fe((i??(n===429?10:4))*1e3),u=Y2(l,p0(500)),s;return y3(u,new r1(4e4,0))<=0?s=u:s=null,s};var yi;function t3(){return yi==null&&new g6,yi}function Ei(){Bi=this,this.ys_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.zs_1=pr("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",mr()),this.at_1=pr("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",mr()),this.bt_1=pr("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",mr()),this.ct_1=pr("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",mr()),this.dt_1=pr("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",mr()),this.et_1=pr("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",mr())}v(Ei).ft=function(n){var r=a1(d4(B2(n)?n:o1()));if(C1(r)===0)return!1;var t=Jn(r,"can you",!0)||Jn(r,"could you",!0);if(!t&&this.zs_1.e9(r))return!1;var a=pr("^(can|could) you\\s+",mr()).h9(r,""),e=this.ct_1.g9(a),i=e==null?null:e.fa(),l=i==null?null:i.n(1);return this.at_1.e9(a)||l!=null&&!this.dt_1.e9(l)||this.bt_1.e9(a)||this.et_1.e9(a)};var Bi;function mp(){return Bi==null&&new Ei,Bi}var Gv;function Ka(){if(Gv)return D;Gv=!0,Wv=new z8("COMMON",0,"Common \xB7 Pick a Brick","Common"),Uv=new z8("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),Xv=new z8("RARE_RETIRED",2,"Rare / Retired","Rare")}var Wv,Uv,Xv;function bp(){return Ka(),[E0(),T0(),t2()]}function yp(){return Ka(),Ci==null&&(Ci=E4(bp())),Ci}var Ci;function z8(n,r,t,a){G1.call(this,n,r),this.xr_1=t,this.yr_1=a}function q1(n,r,t,a,e,i,l,u,s,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=l,this.lh_1=u,this.mh_1=s,this.nh_1=f,this.oh_1=H4(lt(ma(this.gh_1,16),new r1(255,0))),this.ph_1=H4(lt(ma(this.gh_1,8),new r1(255,0))),this.qh_1=H4(lt(this.gh_1,new r1(255,0)));var _=N3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}v(q1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},v(q1).hashCode=function(){var n=this.eh_1;return n=w(n,31)+i2(this.fh_1)|0,n=w(n,31)+this.gh_1.hashCode()|0,n=w(n,31)+this.hh_1.hashCode()|0,n=w(n,31)+X0(this.ih_1)|0,n=w(n,31)+E2(this.jh_1)|0,n=w(n,31)+E2(this.kh_1)|0,n=w(n,31)+E2(this.lh_1)|0,n=w(n,31)+E2(this.mh_1)|0,n=w(n,31)+E2(this.nh_1)|0,n},v(q1).equals=function(n){return this===n?!0:!(!(n instanceof q1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!K4(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!u1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var Hv;function Rn(){if(Hv)return D;Hv=!0,Kv=new a3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),$v=new a3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),Jv=new a3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),Yv=new a3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),Qv=new a3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),Zv=new a3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),Vv=new a3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),nf=new a3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),rf=new a3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var Kv,$v,Jv,Yv,Qv,Zv,Vv,nf,rf;function Ep(){return Rn(),[Ot(),Mp(),Pp(),W8(),jp(),Sp(),Rp(),Lp(),po()]}function k6(){return Rn(),Ii==null&&(Ii=E4(Ep())),Ii}var Ii;function a3(n,r,t,a){G1.call(this,n,r),this.it_1=t,this.jt_1=a}var tf;function X1(){if(tf)return D;tf=!0,af=new K1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),ef=new K1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),lf=new K1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),uf=new K1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),sf=new K1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),vf=new K1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),ff=new K1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),of=new K1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),_f=new K1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),hf=new K1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),cf=new K1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),df=new K1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),wf=new K1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),gf=new K1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),kf=new K1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),pf=new K1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),mf=new K1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),bf=new K1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),yf=new K1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),Ef=new K1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),Bf=new K1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),Cf=new K1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),If=new K1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),qf=new K1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),Af=new K1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),xf=new K1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),Mf=new K1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),Pf=new K1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),jf=new K1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),Sf=new K1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),Rf=new K1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),Lf=new K1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),Tf=new K1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),Ff=new K1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),Of=new K1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),Df=new K1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),Nf=new K1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),zf=new K1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),Gf=new K1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),Wf=new K1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),Uf=new K1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),Xf=new K1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),Hf=new K1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),Kf=new K1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),$f=new K1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),Jf=new K1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),Yf=new K1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),Qf=new K1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),Zf=new K1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),Vf=new K1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),no=new K1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var af,ef,lf,uf,sf,vf,ff,of,_f,hf,cf,df,wf,gf,kf,pf,mf,bf,yf,Ef,Bf,Cf,If,qf,Af,xf,Mf,Pf,jf,Sf,Rf,Lf,Tf,Ff,Of,Df,Nf,zf,Gf,Wf,Uf,Xf,Hf,Kf,$f,Jf,Yf,Qf,Zf,Vf,no;function Bp(){return X1(),[U8(),Dt(),Nt(),X8(),e3(),Li(),H8(),z3(),K8(),Ti(),zt(),$8(),Fi(),J8(),Y8(),Ar(),mo(),bo(),Oi(),Q8(),yo(),Eo(),Di(),Bo(),Co(),Io(),Ni(),Z8(),qo(),Ao(),xo(),Mo(),Po(),Qa(),B4(),zi(),jo(),V8(),So(),Ro(),Lo(),To(),Fo(),Oo(),Do(),Tp(),n7(),Gi(),No(),zo(),Go()]}function Cp(){return X1(),qi==null&&(qi=E4(Bp())),qi}var qi;function K1(n,r,t,a,e,i,l,u,s,f,_,h,c){G1.call(this,n,r),this.jj_1=t,this.kj_1=a,this.lj_1=e,this.mj_1=i,this.nj_1=l,this.oj_1=u,this.pj_1=s,this.qj_1=f,this.rj_1=_,this.sj_1=h,this.tj_1=c}var ro;function Ft(){if(ro)return D;ro=!0,to=new Ja("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",U8()),ao=new Ja("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",Dt()),eo=new Ja("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",Nt()),io=new Ja("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",K8())}var to,ao,eo,io;function Ip(){return Ft(),[G3(),Wi(),m6(),L2()]}function $a(){return Ft(),Ai==null&&(Ai=E4(Ip())),Ai}var Ai;function Ja(n,r,t,a,e,i){G1.call(this,n,r),this.cs_1=t,this.ds_1=a,this.es_1=e,this.fs_1=i}var lo;function qr(){if(lo)return D;lo=!0,uo=new p6("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),so=new p6("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),vo=new p6("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),fo=new p6("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),oo=new p6("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),xi==null&&new _o}var uo,so,vo,fo,oo;function _o(){xi=this,this.kt_1=f0([Ln(),i3(),Ui(),Wo(),Za()])}var xi;function qp(){return qr(),xi}function Ap(){return qr(),[Ln(),i3(),Ui(),Za(),Wo()]}function ho(){return qr(),Mi==null&&(Mi=E4(Ap())),Mi}var Mi;function p6(n,r,t,a,e){G1.call(this,n,r),this.xn_1=t,this.yn_1=a,this.zn_1=e}v(p6).ao=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var co;function Ya(){if(co)return D;co=!0,wo=new G8("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),go=new G8("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),ko=new G8("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var wo,go,ko;function xp(){return Ya(),[Xi(),r7(),t7()]}function Pi(){return Ya(),ji==null&&(ji=E4(xp())),ji}var ji;function G8(n,r,t,a,e){G1.call(this,n,r),this.nt_1=t,this.ot_1=a,this.pt_1=e}function _n(){Si=this,this.wk_1=f0([new q1(1,"White",new r1(-723724,0),E0(),1,!0,!0,!0,!0,!0),new q1(11,"Black",new r1(-14996940,0),E0(),1,!0,!0,!0,!0,!0),new q1(86,"Light Bluish Gray",new r1(-6249047,0),E0(),1,!0,!0,!0,!1,!1),new q1(85,"Dark Bluish Gray",new r1(-9671064,0),E0(),1.05,!0,!0,!0,!1,!1),new q1(5,"Bright Red",new r1(-3597815,0),E0(),1,!0,!0,!1,!1,!0),new q1(3,"Bright Yellow",new r1(-864969,0),E0(),1,!0,!0,!1,!1,!0),new q1(7,"Bright Blue",new r1(-16755265,0),E0(),1,!0,!0,!1,!1,!0),new q1(6,"Bright Green",new r1(-14452671,0),E0(),1.05,!0,!0,!1,!0,!1),new q1(4,"Bright Orange",new r1(-95720,0),E0(),1.1,!0,!1,!1,!1,!0),new q1(2,"Tan",new r1(-1782370,0),E0(),1.05,!0,!1,!1,!0,!1),new q1(88,"Reddish Brown",new r1(-10999278,0),E0(),1.05,!0,!1,!1,!0,!1),new q1(34,"Lime",new r1(-4462325,0),E0(),1.1,!0,!1,!1,!0,!0),new q1(156,"Medium Azure",new r1(-13193537,0),E0(),1.15,!0,!1,!1,!1,!0),new q1(63,"Dark Blue",new r1(-16108445,0),E0(),1.15,!0,!1,!1,!1,!0),new q1(59,"Dark Red",new r1(-9302513,0),E0(),1.15,!0,!1,!1,!0,!1),new q1(69,"Dark Tan",new r1(-6976909,0),E0(),1.15,!0,!1,!1,!0,!1),new q1(80,"Dark Green",new r1(-15186382,0),E0(),1.15,!0,!1,!1,!0,!1),new q1(110,"Bright Light Orange",new r1(-476355,0),E0(),1.15,!0,!1,!1,!0,!0),new q1(150,"Medium Nougat",new r1(-3379158,0),E0(),1.15,!0,!1,!1,!0,!1),new q1(120,"Dark Brown",new r1(-13295360,0),E0(),1.15,!0,!1,!1,!0,!1),new q1(42,"Medium Blue",new r1(-10841125,0),E0(),1.15,!0,!1,!1,!1,!0),new q1(71,"Magenta",new r1(-7194248,0),E0(),1.2,!0,!1,!1,!1,!0),new q1(104,"Bright Pink",new r1(-1790520,0),E0(),1.2,!0,!1,!1,!1,!0),new q1(89,"Dark Purple",new r1(-12634479,0),E0(),1.2,!0,!1,!1,!1,!0),new q1(39,"Dark Turquoise",new r1(-16740453,0),T0(),1.75,!0,!1,!1,!0,!0),new q1(220,"Coral",new r1(-38513,0),T0(),1.8,!0,!1,!1,!0,!0),new q1(153,"Dark Azure",new r1(-16282679,0),T0(),1.6,!0,!1,!1,!1,!0),new q1(105,"Bright Light Blue",new r1(-6306839,0),T0(),1.65,!0,!1,!1,!1,!0),new q1(103,"Bright Light Yellow",new r1(-4038,0),T0(),1.65,!0,!1,!1,!1,!0),new q1(48,"Sand Green",new r1(-6243156,0),T0(),1.85,!0,!1,!1,!0,!1),new q1(55,"Sand Blue",new r1(-10455903,0),T0(),1.85,!0,!1,!1,!0,!1),new q1(155,"Olive Green",new r1(-6579622,0),T0(),1.8,!0,!1,!1,!0,!1),new q1(154,"Lavender",new r1(-1976851,0),T0(),1.75,!0,!1,!1,!1,!0),new q1(157,"Medium Lavender",new r1(-5474118,0),T0(),1.75,!0,!1,!1,!1,!0),new q1(152,"Light Aqua",new r1(-5389376,0),T0(),1.8,!0,!1,!1,!0,!1),new q1(28,"Nougat",new r1(-3108504,0),T0(),1.85,!0,!1,!1,!0,!1),new q1(90,"Light Nougat",new r1(-600141,0),T0(),1.9,!0,!1,!1,!0,!1),new q1(36,"Bright Yellowish Green",new r1(-11821238,0),T0(),1.6,!0,!1,!1,!0,!1),new q1(115,"Pearl Gold",new r1(-5603538,0),T0(),1.95,!0,!1,!1,!0,!1),new q1(95,"Flat Silver",new r1(-7764088,0),T0(),1.7,!1,!1,!0,!1,!1),new q1(68,"Dark Orange",new r1(-5679872,0),T0(),1.75,!0,!1,!1,!0,!1),new q1(47,"Dark Pink",new r1(-3641184,0),T0(),1.75,!0,!1,!1,!1,!0),new q1(54,"Sand Purple",new r1(-8102268,0),t2(),9.5,!1,!1,!1,!1,!1),new q1(72,"Maersk Blue",new r1(-13266237,0),t2(),11.2,!1,!1,!1,!1,!1),new q1(25,"Salmon",new r1(-888738,0),t2(),8.4,!1,!1,!1,!1,!1),new q1(73,"Medium Violet",new r1(-7106076,0),t2(),7.8,!1,!1,!1,!1,!1),new q1(21,"Chrome Gold",new r1(-4479683,0),t2(),16.5,!1,!1,!1,!1,!1),new q1(99,"Very Light Bluish Gray",new r1(-1645600,0),t2(),6.2,!1,!1,!0,!1,!1)]),this.xk_1=f0([new q1(77,"Pearl Titanium",new r1(-12698567,0),T0(),1.8,!1,!1,!1,!1,!1),new q1(65,"Metallic Gold",new r1(-2380748,0),T0(),1.8,!1,!1,!1,!1,!1),new q1(49,"Very Light Gray",new r1(-1645606,0),t2(),4,!1,!1,!1,!1,!1),new q1(10,"Dark Gray",new r1(-9605540,0),t2(),3,!1,!1,!1,!1,!1),new q1(9,"Light Gray",new r1(-6577763,0),t2(),3,!1,!1,!1,!1,!1),new q1(236,"Vibrant Yellow",new r1(-1320960,0),T0(),1.8,!1,!1,!1,!1,!1),new q1(158,"Yellowish Green",new r1(-2101595,0),T0(),1.7,!1,!1,!1,!1,!1),new q1(67,"Metallic Silver",new r1(-5920332,0),T0(),1.8,!1,!1,!1,!1,!1),new q1(167,"Reddish Orange",new r1(-3519477,0),T0(),1.8,!1,!1,!1,!1,!1),new q1(241,"Warm Tan",new r1(-3366029,0),T0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=K2(this.wk_1,this.xk_1),t=c0(D1(r,10),16),a=un(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.yk_1=a;for(var u=this,s=W2().qt(this.yk_1.u1()),f=c0(D1(s,10),16),_=un(f),h=s.j();h.k();){var c=h.l(),d=c.eh_1;_.r2(d,c)}u.zk_1=Xs(this.yk_1,_),this.al_1=z2(this.zk_1,11),this.bl_1=z2(this.zk_1,85);for(var g=this,k=cr(),p=f0([54,72,25,73,21,99]),m=p.j();m.k();){var b=m.l();k.i(E(U8(),b)),k.i(E(z3(),b)),k.i(E(H8(),b)),k.i(E(zt(),b)),k.i(E($8(),b))}k.i(E(X8(),21)),k.i(E(e3(),21)),k.i(E(Li(),21)),k.i(E(K8(),21)),k.i(E(Ti(),21)),k.i(E(z3(),220)),k.i(E(zt(),220)),k.i(E(z3(),154)),k.i(E(zt(),154)),k.i(E(z3(),152)),k.i(E(z3(),95)),k.i(E($8(),95)),k.i(E(zt(),115)),k.i(E(z3(),90)),g.cl_1=k.y3()}v(_n).rt=function(){for(var n=this,r=W2().qt(this.yk_1.u1()),t=c0(D1(r,10),16),a=un(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.zk_1=Xs(this.yk_1,a)},v(_n).st=function(n){var r=this.yk_1;return(O(r,r0)?r:o1()).r1(n)},v(_n).kn=function(n,r){if(n.equals(J8())||n.equals(Ar()))return r===11;if(n.equals(Y8()))return Fr().xl_1.r(r);if(n.equals(zi()))return Fr().yl_1.r(r);if(n.equals(Fi()))return Fr().wl_1.r(r);if(n.equals(B4()))return!0;var t=W2().tt(n);return t!=null?t.r(r):!this.cl_1.r(E(n,r))},v(_n).ut=function(n){var r;switch(n.y1_1){case 0:for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(t2())||a.i(i)}r=a;break;case 1:for(var l=this.wk_1,u=V(),s=l.j();s.k();){var f=s.l();f.jh_1&&u.i(f)}r=u;break;case 2:for(var _=this.wk_1,h=V(),c=_.j();c.k();){var d=c.l();d.hh_1.equals(E0())&&h.i(d)}r=h;break;case 3:r=this.wk_1;break;case 4:for(var g=this.wk_1,k=V(),p=g.j();p.k();){var m=p.l();m.kh_1&&k.i(m)}r=k;break;case 5:for(var b=this.wk_1,y=V(),C=b.j();C.k();){var B=C.l();B.lh_1&&!B.hh_1.equals(t2())&&y.i(B)}r=y;break;case 6:for(var I=this.wk_1,q=V(),x=I.j();x.k();){var A=x.l();A.mh_1&&q.i(A)}r=q;break;case 7:for(var M=this.wk_1,j=V(),T=M.j();T.k();){var R=T.l();R.nh_1&&j.i(R)}r=j;break;case 8:for(var F=this.wk_1,S=V(),N=F.j();N.k();){var G=N.l();G.hh_1.equals(t2())||S.i(G)}r=S;break;default:Cn();break}return r},v(_n).bo=function(n,r){return n.rj_1?E0():!this.kn(n,r.eh_1)||r.hh_1.equals(t2())||r.hh_1.equals(T0())&&w(n.mj_1,n.nj_1)>=4?t2():r.hh_1},v(_n).co=function(n,r){if(n.rj_1)return n.sj_1;var t=r.hh_1.equals(t2())&&w(n.mj_1,n.nj_1)>=2?1.35:1;return Xr(n.sj_1*r.ih_1*t,.04)},v(_n).do=function(n,r){if(n.rj_1)return n.tj_1;var t=r.hh_1.equals(t2())&&w(n.mj_1,n.nj_1)>=2?1.45:1;return Xr(n.tj_1*r.ih_1*t,.02)},v(_n).hp=function(n,r){for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(E0())&&W().kn(r,i.eh_1)&&a.i(i)}var l=a,u;n:{var s=l.j();if(!s.k()){u=null;break n}var f=s.l();if(!s.k()){u=f;break n}var _=f,h=W().un(n,_);do{var c=s.l(),d=W().un(n,c);r4(h,d)>0&&(f=c,h=d)}while(s.k());u=f}var g=u;return g??this.al_1},v(_n).un=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},v(_n).tn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,l=t-a.th_1,u=e*e+i*i+l*l;return Math.sqrt(u)};var Si;function W(){return Si==null&&new _n,Si}function N3(n,r,t){var a=n/255,e=r/255,i=t/255,l;if(a>.04045){var u=(a+.055)/1.055;l=Math.pow(u,2.4)}else l=a/12.92;a=l;var s;if(e>.04045){var f=(e+.055)/1.055;s=Math.pow(f,2.4)}else s=e/12.92;e=s;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,d=(a*.2126729+e*.7151522+i*.072175)/1,g=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=Ri(c),p=Ri(d),m=Ri(g),b=116*p-16,y=500*(k-p),C=200*(p-m);return new Float32Array([b,y,C])}function Ri(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function E0(){return Ka(),Wv}function T0(){return Ka(),Uv}function t2(){return Ka(),Xv}function Ot(){return Rn(),Kv}function Mp(){return Rn(),$v}function Pp(){return Rn(),Jv}function W8(){return Rn(),Yv}function jp(){return Rn(),Qv}function Sp(){return Rn(),Zv}function Rp(){return Rn(),Vv}function Lp(){return Rn(),nf}function po(){return Rn(),rf}function U8(){return X1(),af}function Dt(){return X1(),ef}function Nt(){return X1(),lf}function X8(){return X1(),uf}function e3(){return X1(),sf}function Li(){return X1(),vf}function H8(){return X1(),ff}function z3(){return X1(),of}function K8(){return X1(),_f}function Ti(){return X1(),hf}function zt(){return X1(),cf}function $8(){return X1(),df}function Fi(){return X1(),wf}function J8(){return X1(),gf}function Y8(){return X1(),kf}function Ar(){return X1(),pf}function mo(){return X1(),mf}function bo(){return X1(),bf}function Oi(){return X1(),yf}function Q8(){return X1(),Ef}function yo(){return X1(),Bf}function Eo(){return X1(),Cf}function Di(){return X1(),If}function Bo(){return X1(),qf}function Co(){return X1(),Af}function Io(){return X1(),xf}function Ni(){return X1(),Mf}function Z8(){return X1(),Pf}function qo(){return X1(),jf}function Ao(){return X1(),Sf}function xo(){return X1(),Rf}function Mo(){return X1(),Lf}function Po(){return X1(),Tf}function Qa(){return X1(),Ff}function B4(){return X1(),Of}function zi(){return X1(),Df}function jo(){return X1(),Nf}function V8(){return X1(),zf}function So(){return X1(),Gf}function Ro(){return X1(),Wf}function Lo(){return X1(),Uf}function To(){return X1(),Xf}function Fo(){return X1(),Hf}function Oo(){return X1(),Kf}function Do(){return X1(),$f}function Tp(){return X1(),Jf}function n7(){return X1(),Yf}function Gi(){return X1(),Qf}function No(){return X1(),Zf}function zo(){return X1(),Vf}function Go(){return X1(),no}function G3(){return Ft(),to}function Wi(){return Ft(),ao}function m6(){return Ft(),eo}function L2(){return Ft(),io}function Ln(){return qr(),uo}function i3(){return qr(),so}function Ui(){return qr(),vo}function Za(){return qr(),fo}function Wo(){return qr(),oo}function Xi(){return Ya(),wo}function r7(){return Ya(),go}function t7(){return Ya(),ko}function Uo(){Hi=this,this.vt_1=f0([new t4("16\xD716",16,16,"Mini"),new t4("24\xD724",24,24,"Compact"),new t4("32\xD732",32,32,"Standard"),new t4("48\xD748",48,48,"Art Wall"),new t4("32\xD748",32,48,"Portrait"),new t4("48\xD732",48,32,"Wide"),new t4("64\xD764",64,64,"Gallery"),new t4("96\xD796",96,96,"Grand"),new t4("128\xD7128",128,128,"Huge"),new t4("256\xD7256",256,256,"Wall"),new t4("512\xD7512",512,512,"Giant"),new t4("1024\xD71024",1024,1024,"Max")])}var Hi;function Xo(){return Hi==null&&new Uo,Hi}function t4(n,r,t,a){Xo(),this.wt_1=n,this.xt_1=r,this.yt_1=t,this.zt_1=a}v(t4).toString=function(){return"SizePreset(label="+this.wt_1+", widthStuds="+this.xt_1+", heightStuds="+this.yt_1+", tag="+this.zt_1+")"},v(t4).hashCode=function(){var n=i2(this.wt_1);return n=w(n,31)+this.xt_1|0,n=w(n,31)+this.yt_1|0,n=w(n,31)+i2(this.zt_1)|0,n},v(t4).equals=function(n){return this===n?!0:!(!(n instanceof t4)||this.wt_1!==n.wt_1||this.xt_1!==n.xt_1||this.yt_1!==n.yt_1||this.zt_1!==n.zt_1)};function T4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?G3():a,e=e===o?Ln():e,i=i===o?Ot():i,l=l===o?Pn():l,u=u===o?Fa():u,s=s===o?8:s,f=f===o?!0:f,_=_===o?r7():_,h=h===o?!0:h,c=c===o?0:c,d=d===o?1.08:d,g=g===o?1.12:g,k=k===o?dn().au_1:k,this.uj_1=n,this.vj_1=r,this.wj_1=t,this.xj_1=a,this.yj_1=e,this.zj_1=i,this.ak_1=l,this.bk_1=u,this.ck_1=s,this.dk_1=f,this.ek_1=_,this.fk_1=h,this.gk_1=c,this.hk_1=d,this.ik_1=g,this.jk_1=k}v(T4).gu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return new T4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k)},v(T4).jm=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p){return n=n===o?this.uj_1:n,r=r===o?this.vj_1:r,t=t===o?this.wj_1:t,a=a===o?this.xj_1:a,e=e===o?this.yj_1:e,i=i===o?this.zj_1:i,l=l===o?this.ak_1:l,u=u===o?this.bk_1:u,s=s===o?this.ck_1:s,f=f===o?this.dk_1:f,_=_===o?this.ek_1:_,h=h===o?this.fk_1:h,c=c===o?this.gk_1:c,d=d===o?this.hk_1:d,g=g===o?this.ik_1:g,k=k===o?this.jk_1:k,p===o?this.gu(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k):p.gu.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k)},v(T4).toString=function(){return"MosaicConfig(widthStuds="+this.uj_1+", heightStuds="+this.vj_1+", lockAspectRatio="+this.wj_1+", buildStyle="+this.xj_1.toString()+", backingSystem="+this.yj_1.toString()+", palettePreset="+this.zj_1.toString()+", disabledColorIds="+a1(this.ak_1)+", forcedColorSwaps="+a1(this.bk_1)+", colorTolerance="+this.ck_1+", ditheringEnabled="+this.dk_1+", rarityPreference="+this.ek_1.toString()+", enforceLegalConnections="+this.fk_1+", brightness="+this.gk_1+", contrast="+this.hk_1+", saturation="+this.ik_1+", extras="+this.jk_1.toString()+")"},v(T4).hashCode=function(){var n=this.uj_1;return n=w(n,31)+this.vj_1|0,n=w(n,31)+E2(this.wj_1)|0,n=w(n,31)+this.xj_1.hashCode()|0,n=w(n,31)+this.yj_1.hashCode()|0,n=w(n,31)+this.zj_1.hashCode()|0,n=w(n,31)+M1(this.ak_1)|0,n=w(n,31)+M1(this.bk_1)|0,n=w(n,31)+X0(this.ck_1)|0,n=w(n,31)+E2(this.dk_1)|0,n=w(n,31)+this.ek_1.hashCode()|0,n=w(n,31)+E2(this.fk_1)|0,n=w(n,31)+X0(this.gk_1)|0,n=w(n,31)+X0(this.hk_1)|0,n=w(n,31)+X0(this.ik_1)|0,n=w(n,31)+this.jk_1.hashCode()|0,n},v(T4).equals=function(n){return this===n?!0:!(!(n instanceof T4)||this.uj_1!==n.uj_1||this.vj_1!==n.vj_1||this.wj_1!==n.wj_1||!this.xj_1.equals(n.xj_1)||!this.yj_1.equals(n.yj_1)||!this.zj_1.equals(n.zj_1)||!u1(this.ak_1,n.ak_1)||!u1(this.bk_1,n.bk_1)||!u1(this.ck_1,n.ck_1)||this.dk_1!==n.dk_1||!this.ek_1.equals(n.ek_1)||this.fk_1!==n.fk_1||!u1(this.gk_1,n.gk_1)||!u1(this.hk_1,n.hk_1)||!u1(this.ik_1,n.ik_1)||!this.jk_1.equals(n.jk_1))};function F4(n,r,t,a,e,i,l,u,s,f,_,h,c,d){this.fo_1=n,this.go_1=r,this.ho_1=t,this.io_1=a,this.jo_1=e,this.ko_1=i,this.lo_1=l,this.mo_1=u,this.no_1=s,this.oo_1=f,this.po_1=_,this.qo_1=h,this.ro_1=c,this.so_1=d}v(F4).toString=function(){return"PlacedPiece(id="+this.fo_1+", part="+this.go_1.toString()+", color="+this.ho_1.toString()+", x="+this.io_1+", y="+this.jo_1+", width="+this.ko_1+", height="+this.lo_1+", layer="+this.mo_1+", moduleCol="+this.no_1+", moduleRow="+this.oo_1+", rarityTier="+this.po_1.toString()+", isColorLegal="+this.qo_1+", pabUnitPrice="+this.ro_1+", blUnitPrice="+this.so_1+")"},v(F4).hashCode=function(){var n=this.fo_1;return n=w(n,31)+this.go_1.hashCode()|0,n=w(n,31)+this.ho_1.hashCode()|0,n=w(n,31)+this.io_1|0,n=w(n,31)+this.jo_1|0,n=w(n,31)+this.ko_1|0,n=w(n,31)+this.lo_1|0,n=w(n,31)+this.mo_1|0,n=w(n,31)+this.no_1|0,n=w(n,31)+this.oo_1|0,n=w(n,31)+this.po_1.hashCode()|0,n=w(n,31)+E2(this.qo_1)|0,n=w(n,31)+X0(this.ro_1)|0,n=w(n,31)+X0(this.so_1)|0,n},v(F4).equals=function(n){return this===n?!0:!(!(n instanceof F4)||this.fo_1!==n.fo_1||!this.go_1.equals(n.go_1)||!this.ho_1.equals(n.ho_1)||this.io_1!==n.io_1||this.jo_1!==n.jo_1||this.ko_1!==n.ko_1||this.lo_1!==n.lo_1||this.mo_1!==n.mo_1||this.no_1!==n.no_1||this.oo_1!==n.oo_1||!this.po_1.equals(n.po_1)||this.qo_1!==n.qo_1||!u1(this.ro_1,n.ro_1)||!u1(this.so_1,n.so_1))};function Tn(n,r,t,a){a=a===o?Ar():a,this.hu_1=n,this.iu_1=r,this.ju_1=t,this.ku_1=a}v(Tn).toString=function(){return"TechnicPinConnection(xStud="+this.hu_1+", yStud="+this.iu_1+", isHorizontalSeam="+this.ju_1+", part="+this.ku_1.toString()+")"},v(Tn).hashCode=function(){var n=X0(this.hu_1);return n=w(n,31)+X0(this.iu_1)|0,n=w(n,31)+E2(this.ju_1)|0,n=w(n,31)+this.ku_1.hashCode()|0,n},v(Tn).equals=function(n){return this===n?!0:!(!(n instanceof Tn)||!u1(this.hu_1,n.hu_1)||!u1(this.iu_1,n.iu_1)||this.ju_1!==n.ju_1||!this.ku_1.equals(n.ku_1))};var Ho;function Ki(){if(Ho)return D;Ho=!0,Ko=new a7("PASS",0),$o=new a7("WARNING",1),Jo=new a7("ERROR",2)}var Ko,$o,Jo;function a7(n,r){G1.call(this,n,r)}var Yo;function Gt(){if(Yo)return D;Yo=!0,Qo=new b6("FOUNDATION",0,"Foundation & Support"),Zo=new b6("TECHNIC_JOINTS",1,"Technic Pin Joints"),Vo=new b6("SEAM_STAGGER",2,"Seam Interlocking"),n_=new b6("COLLISION_TOLERANCE",3,"Geometry & Stress"),r_=new b6("COLOR_LEGALITY",4,"Official Mold & Color"),t_=new b6("RARITY_COST",5,"Rarity & Cost Impact")}var Qo,Zo,Vo,n_,r_,t_;function b6(n,r,t){G1.call(this,n,r),this.nu_1=t}function C4(n,r,t,a,e,i,l,u,s,f,_){i=i===o?0:i,l=l===o?!1:l,u=u===o?null:u,s=s===o?null:s,f=f===o?null:f,_=_===o?0:_,this.kp_1=n,this.lp_1=r,this.mp_1=t,this.np_1=a,this.op_1=e,this.pp_1=i,this.qp_1=l,this.rp_1=u,this.sp_1=s,this.tp_1=f,this.up_1=_}v(C4).toString=function(){return"ValidationIssue(id="+this.kp_1+", severity="+this.lp_1.toString()+", category="+this.mp_1.toString()+", title="+this.np_1+", detail="+this.op_1+", affectedCount="+this.pp_1+", canAutoFix="+this.qp_1+", suggestedFixLabel="+this.rp_1+", sourceColorId="+this.sp_1+", suggestedColorId="+this.tp_1+", estimatedSavingsUsd="+this.up_1+")"},v(C4).hashCode=function(){var n=i2(this.kp_1);return n=w(n,31)+this.lp_1.hashCode()|0,n=w(n,31)+this.mp_1.hashCode()|0,n=w(n,31)+i2(this.np_1)|0,n=w(n,31)+i2(this.op_1)|0,n=w(n,31)+this.pp_1|0,n=w(n,31)+E2(this.qp_1)|0,n=w(n,31)+(this.rp_1==null?0:i2(this.rp_1))|0,n=w(n,31)+(this.sp_1==null?0:this.sp_1)|0,n=w(n,31)+(this.tp_1==null?0:this.tp_1)|0,n=w(n,31)+X0(this.up_1)|0,n},v(C4).equals=function(n){return this===n?!0:!(!(n instanceof C4)||this.kp_1!==n.kp_1||!this.lp_1.equals(n.lp_1)||!this.mp_1.equals(n.mp_1)||this.np_1!==n.np_1||this.op_1!==n.op_1||this.pp_1!==n.pp_1||this.qp_1!==n.qp_1||this.rp_1!=n.rp_1||this.sp_1!=n.sp_1||this.tp_1!=n.tp_1||!u1(this.up_1,n.up_1))};function Wt(n,r,t,a,e,i,l,u,s){this.gs_1=n,this.hs_1=r,this.is_1=t,this.js_1=a,this.ks_1=e,this.ls_1=i,this.ms_1=l,this.ns_1=u,this.os_1=s}v(Wt).toString=function(){return"ValidationReport(isFullyLegal="+this.gs_1+", scorePercent="+this.hs_1+", checks="+a1(this.is_1)+", rarePieceCount="+this.js_1+", illegalPieceCount="+this.ks_1+", weakSeamCount="+this.ls_1+", technicPinCount="+this.ms_1+", moduleCols="+this.ns_1+", moduleRows="+this.os_1+")"},v(Wt).hashCode=function(){var n=E2(this.gs_1);return n=w(n,31)+this.hs_1|0,n=w(n,31)+M1(this.is_1)|0,n=w(n,31)+this.js_1|0,n=w(n,31)+this.ks_1|0,n=w(n,31)+this.ls_1|0,n=w(n,31)+this.ms_1|0,n=w(n,31)+this.ns_1|0,n=w(n,31)+this.os_1|0,n},v(Wt).equals=function(n){return this===n?!0:!(!(n instanceof Wt)||this.gs_1!==n.gs_1||this.hs_1!==n.hs_1||!u1(this.is_1,n.is_1)||this.js_1!==n.js_1||this.ks_1!==n.ks_1||this.ls_1!==n.ls_1||this.ms_1!==n.ms_1||this.ns_1!==n.ns_1||this.os_1!==n.os_1)};function hn(n,r,t,a,e,i,l,u,s,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=l,this.wg_1=u,this.xg_1=s,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}v(hn).sr=function(){return this.pg_1.jj_1+"_"+this.qg_1.eh_1},v(hn).ou=function(n,r,t,a,e,i,l,u,s,f,_,h,c){return new hn(n,r,t,a,e,i,l,u,s,f,_,h,c)},v(hn).pu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,l=l===o?this.vg_1:l,u=u===o?this.wg_1:u,s=s===o?this.xg_1:s,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,d===o?this.ou(n,r,t,a,e,i,l,u,s,f,_,h,c):d.ou.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c)},v(hn).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+J2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},v(hn).hashCode=function(){var n=this.pg_1.hashCode();return n=w(n,31)+this.qg_1.hashCode()|0,n=w(n,31)+this.rg_1|0,n=w(n,31)+this.sg_1.hashCode()|0,n=w(n,31)+E2(this.tg_1)|0,n=w(n,31)+X0(this.ug_1)|0,n=w(n,31)+X0(this.vg_1)|0,n=w(n,31)+X0(this.wg_1)|0,n=w(n,31)+X0(this.xg_1)|0,n=w(n,31)+this.yg_1|0,n=w(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=w(n,31)+X0(this.ah_1)|0,n=w(n,31)+this.bh_1|0,n},v(hn).equals=function(n){return this===n?!0:!(!(n instanceof hn)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!u1(this.ug_1,n.ug_1)||!u1(this.vg_1,n.vg_1)||!u1(this.wg_1,n.wg_1)||!u1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!u1(this.zg_1,n.zg_1)||!u1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function W3(n,r,t,a){this.qu_1=n,this.ru_1=r,this.su_1=t,this.tu_1=a}v(W3).toString=function(){return"StepFocusRegion(startX="+this.qu_1+", startY="+this.ru_1+", width="+this.su_1+", height="+this.tu_1+")"},v(W3).hashCode=function(){var n=this.qu_1;return n=w(n,31)+this.ru_1|0,n=w(n,31)+this.su_1|0,n=w(n,31)+this.tu_1|0,n},v(W3).equals=function(n){return this===n?!0:!(!(n instanceof W3)||this.qu_1!==n.qu_1||this.ru_1!==n.ru_1||this.su_1!==n.su_1||this.tu_1!==n.tu_1)};function Fp(n){return function(r){return r.q1()<n.vu_1}}function Op(n){return n.p1()}function Ut(n,r){u6.call(this),this.uu_1=n,this.vu_1=r}v(Ut).o=function(){return this.vu_1},v(Ut).wu=function(n){var r=this.uu_1.t1(n);return(r??2147483647)<this.vu_1},v(Ut).r=function(n){return n!=null&&typeof n=="number"?this.wu(n!=null&&typeof n=="number"?n:o1()):!1},v(Ut).j=function(){var n=xl(this.uu_1.w1()),r=Rc(n,Fp(this));return Pl(r,Op).j()};function cn(n,r,t,a,e,i,l,u,s,f){this.wp_1=n,this.xp_1=r,this.yp_1=t,this.zp_1=a,this.aq_1=e,this.bq_1=i,this.cq_1=l,this.dq_1=u,this.eq_1=s,this.fq_1=f}v(cn).xu=function(n,r,t,a,e,i,l,u,s,f){return new cn(n,r,t,a,e,i,l,u,s,f)},v(cn).gq=function(n,r,t,a,e,i,l,u,s,f,_){return n=n===o?this.wp_1:n,r=r===o?this.xp_1:r,t=t===o?this.yp_1:t,a=a===o?this.zp_1:a,e=e===o?this.aq_1:e,i=i===o?this.bq_1:i,l=l===o?this.cq_1:l,u=u===o?this.dq_1:u,s=s===o?this.eq_1:s,f=f===o?this.fq_1:f,_===o?this.xu(n,r,t,a,e,i,l,u,s,f):_.xu.call(this,n,r,t,a,e,i,l,u,s,f)},v(cn).toString=function(){return"BuildStep(stepNumber="+this.wp_1+", title="+this.xp_1+", subtitle="+this.yp_1+", panelTag="+this.zp_1+", isStructuralStep="+this.aq_1+", newPieces="+a1(this.bq_1)+", newPins="+a1(this.cq_1)+", stepParts="+a1(this.dq_1)+", previousPieceIds="+a1(this.eq_1)+", focusRegion="+this.fq_1.toString()+")"},v(cn).hashCode=function(){var n=this.wp_1;return n=w(n,31)+i2(this.xp_1)|0,n=w(n,31)+i2(this.yp_1)|0,n=w(n,31)+i2(this.zp_1)|0,n=w(n,31)+E2(this.aq_1)|0,n=w(n,31)+M1(this.bq_1)|0,n=w(n,31)+M1(this.cq_1)|0,n=w(n,31)+M1(this.dq_1)|0,n=w(n,31)+M1(this.eq_1)|0,n=w(n,31)+this.fq_1.hashCode()|0,n},v(cn).equals=function(n){return this===n?!0:!(!(n instanceof cn)||this.wp_1!==n.wp_1||this.xp_1!==n.xp_1||this.yp_1!==n.yp_1||this.zp_1!==n.zp_1||this.aq_1!==n.aq_1||!u1(this.bq_1,n.bq_1)||!u1(this.cq_1,n.cq_1)||!u1(this.dq_1,n.dq_1)||!u1(this.eq_1,n.eq_1)||!this.fq_1.equals(n.fq_1))};function Xt(n,r,t,a,e,i,l,u,s,f,_,h){this.kk_1=n,this.lk_1=r,this.mk_1=t,this.nk_1=a,this.ok_1=e,this.pk_1=i,this.qk_1=l,this.rk_1=u,this.sk_1=s,this.tk_1=f,this.uk_1=_,this.vk_1=h}v(Xt).toString=function(){return"PricingSummary(pabTotalUsd="+this.kk_1+", blTotalUsd="+this.lk_1+", surfaceElementsPabUsd="+this.mk_1+", structuralBackingPabUsd="+this.nk_1+", rarePremiumPabUsd="+this.ok_1+", multiPlateSavingsUsd="+this.pk_1+", costPerStudPabUsd="+this.qk_1+", totalPieces="+this.rk_1+", uniqueLots="+this.sk_1+", commonPercent="+this.tk_1+", uncommonPercent="+this.uk_1+", rarePercent="+this.vk_1+")"},v(Xt).hashCode=function(){var n=X0(this.kk_1);return n=w(n,31)+X0(this.lk_1)|0,n=w(n,31)+X0(this.mk_1)|0,n=w(n,31)+X0(this.nk_1)|0,n=w(n,31)+X0(this.ok_1)|0,n=w(n,31)+X0(this.pk_1)|0,n=w(n,31)+X0(this.qk_1)|0,n=w(n,31)+this.rk_1|0,n=w(n,31)+this.sk_1|0,n=w(n,31)+this.tk_1|0,n=w(n,31)+this.uk_1|0,n=w(n,31)+this.vk_1|0,n},v(Xt).equals=function(n){return this===n?!0:!(!(n instanceof Xt)||!u1(this.kk_1,n.kk_1)||!u1(this.lk_1,n.lk_1)||!u1(this.mk_1,n.mk_1)||!u1(this.nk_1,n.nk_1)||!u1(this.ok_1,n.ok_1)||!u1(this.pk_1,n.pk_1)||!u1(this.qk_1,n.qk_1)||this.rk_1!==n.rk_1||this.sk_1!==n.sk_1||this.tk_1!==n.tk_1||this.uk_1!==n.uk_1||this.vk_1!==n.vk_1)};function U3(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m){c=c===o?null:c,d=d===o?null:d,g=g===o?null:g,k=k===o?null:k,p=p===o?0:p,m=m===o?o0():m,this.li_1=n,this.mi_1=r,this.ni_1=t,this.oi_1=a,this.pi_1=e,this.qi_1=i,this.ri_1=l,this.si_1=u,this.ti_1=s,this.ui_1=f,this.vi_1=_,this.wi_1=h,this.xi_1=c,this.yi_1=d,this.zi_1=g,this.aj_1=k,this.bj_1=p,this.cj_1=m}v(U3).yu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m){return new U3(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m)},v(U3).zu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m,b){return n=n===o?this.li_1:n,r=r===o?this.mi_1:r,t=t===o?this.ni_1:t,a=a===o?this.oi_1:a,e=e===o?this.pi_1:e,i=i===o?this.qi_1:i,l=l===o?this.ri_1:l,u=u===o?this.si_1:u,s=s===o?this.ti_1:s,f=f===o?this.ui_1:f,_=_===o?this.vi_1:_,h=h===o?this.wi_1:h,c=c===o?this.xi_1:c,d=d===o?this.yi_1:d,g=g===o?this.zi_1:g,k=k===o?this.aj_1:k,p=p===o?this.bj_1:p,m=m===o?this.cj_1:m,b===o?this.yu(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m):b.yu.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m)},v(U3).toString=function(){return"MosaicResult(config="+this.li_1.toString()+", widthStuds="+this.mi_1+", heightStuds="+this.ni_1+", studColorIds="+a1(this.oi_1)+", pieces="+a1(this.pi_1)+", backingPieces="+a1(this.qi_1)+", technicPins="+a1(this.ri_1)+", validationReport="+this.si_1.toString()+", buildSteps="+a1(this.ti_1)+", bomLines="+a1(this.ui_1)+", pricing="+this.vi_1.toString()+", colorNumberMap="+a1(this.wi_1)+", setReport="+J2(this.xi_1)+", emptyStuds="+a1(this.yi_1)+", plateColorId="+this.zi_1+", plateStuds="+a1(this.aj_1)+", plateSkipped="+this.bj_1+", framePieces="+a1(this.cj_1)+")"},v(U3).hashCode=function(){var n=this.li_1.hashCode();return n=w(n,31)+this.mi_1|0,n=w(n,31)+this.ni_1|0,n=w(n,31)+M1(this.oi_1)|0,n=w(n,31)+M1(this.pi_1)|0,n=w(n,31)+M1(this.qi_1)|0,n=w(n,31)+M1(this.ri_1)|0,n=w(n,31)+this.si_1.hashCode()|0,n=w(n,31)+M1(this.ti_1)|0,n=w(n,31)+M1(this.ui_1)|0,n=w(n,31)+this.vi_1.hashCode()|0,n=w(n,31)+M1(this.wi_1)|0,n=w(n,31)+(this.xi_1==null?0:M1(this.xi_1))|0,n=w(n,31)+(this.yi_1==null?0:M1(this.yi_1))|0,n=w(n,31)+(this.zi_1==null?0:this.zi_1)|0,n=w(n,31)+(this.aj_1==null?0:M1(this.aj_1))|0,n=w(n,31)+this.bj_1|0,n=w(n,31)+M1(this.cj_1)|0,n},v(U3).equals=function(n){return this===n?!0:!(!(n instanceof U3)||!this.li_1.equals(n.li_1)||this.mi_1!==n.mi_1||this.ni_1!==n.ni_1||!u1(this.oi_1,n.oi_1)||!u1(this.pi_1,n.pi_1)||!u1(this.qi_1,n.qi_1)||!u1(this.ri_1,n.ri_1)||!this.si_1.equals(n.si_1)||!u1(this.ti_1,n.ti_1)||!u1(this.ui_1,n.ui_1)||!this.vi_1.equals(n.vi_1)||!u1(this.wi_1,n.wi_1)||!u1(this.xi_1,n.xi_1)||!u1(this.yi_1,n.yi_1)||this.zi_1!=n.zi_1||!u1(this.aj_1,n.aj_1)||this.bj_1!==n.bj_1||!u1(this.cj_1,n.cj_1))};var a_;function Va(){if(a_)return D;a_=!0,e_=new e7("NEW",0,"N","New","New"),i_=new e7("USED",1,"U","Used","Used"),l_=new e7("MIXED",2,"X","Mixed (new or used)","Any")}var e_,i_,l_;function Dp(){return Va(),[Ht(),f_(),o_()]}function u_(){return Va(),$i==null&&($i=E4(Dp())),$i}var $i;function e7(n,r,t,a,e){G1.call(this,n,r),this.wh_1=t,this.xh_1=a,this.yh_1=e}function X3(){return Ki(),Ko}function ne(){return Ki(),$o}function i7(){return Ki(),Jo}function Np(){return Gt(),Qo}function Ji(){return Gt(),Zo}function s_(){return Gt(),Vo}function zp(){return Gt(),n_}function Gp(){return Gt(),r_}function v_(){return Gt(),t_}function Ht(){return Va(),e_}function f_(){return Va(),i_}function o_(){return Va(),l_}function Yi(n,r){if((n.bv_1+r|0)<=n.av_1.length)return D;for(var t=w(n.av_1.length,2);t<(n.bv_1+r|0);)t=w(t,2);n.av_1=e9(n.av_1,t)}function G2(n){n=n===o?4096:n,this.av_1=new Int8Array(c0(n,16)),this.bv_1=0}v(G2).cv=function(n){Yi(this,1);var r=this.av_1,t=this.bv_1;this.bv_1=t+1|0,r[t]=f4(n)},v(G2).dv=function(n){this.cv(n),this.cv(n>>>8|0)},v(G2).ev=function(n){this.dv(n),this.dv(n>>>16|0)},v(G2).fv=function(n){this.cv(n>>>24|0),this.cv(n>>>16|0),this.cv(n>>>8|0),this.cv(n)},v(G2).gv=function(n,r,t){Yi(this,t-r|0);var a=this.av_1,e=this.bv_1,i=n;l2(i,a,e,r,t),this.bv_1=this.bv_1+(t-r|0)|0},v(G2).hv=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.gv(n,r,t),e=D):e=a.gv.call(this,n,r,t),e},v(G2).iv=function(n){Yi(this,n.length);for(var r=0,t=n.length;r<t;){var a=I1(n,r);r=r+1|0;var e=this.av_1,i=this.bv_1;this.bv_1=i+1|0;var l=S2(a);e[i]=f4(l)}},v(G2).jv=function(){return e9(this.av_1,this.bv_1)};function re(){Qi=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var l=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.kv_1=t}v(re).lv=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.kv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},v(re).mv=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.lv(n,r,t):a.lv.call(this,n,r,t)},v(re).nv=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,l=Math.min(e,i);a<l;){var u=r,s=a;a=s+1|0,r=u+(n[s]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var Qi;function Zi(){return Qi==null&&new re,Qi}function Kt(n){this.ov_1=n,this.pv_1=0,this.qv_1=0}v(Kt).rv=function(n,r){for(this.pv_1=this.pv_1|n<<this.qv_1,this.qv_1=this.qv_1+r|0;this.qv_1>=8;)this.ov_1.cv(this.pv_1),this.pv_1=this.pv_1>>>8|0,this.qv_1=this.qv_1-8|0},v(Kt).sv=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.rv(t,r)},v(Kt).tv=function(n){var r;return n<144?(this.sv(48+n|0,8),r=D):n<256?(this.sv((400+n|0)-144|0,9),r=D):n<280?(this.sv(n-256|0,7),r=D):(this.sv((192+n|0)-280|0,8),r=D),r},v(Kt).uv=function(){this.qv_1>0&&(this.ov_1.cv(this.pv_1),this.pv_1=0,this.qv_1=0)};function Wp(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.xv_1[e]<=r?t=e:a=e-1|0}return t}function __(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function h_(n,r,t,a){if((a+2|0)>=n.length)return D;var e=__(n,a);r[a&32767]=t[e],t[e]=a}function l7(){Vi=this;var n=this;n.vv_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.wv_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.xv_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.yv_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),l=y6().vv_1.length-1|0;if(0<=l)do{var u=l;l=l+-1|0;var s;if(u===28)s=258;else{var f=(y6().vv_1[u]+(1<<y6().wv_1[u])|0)-1|0;s=Math.min(258,f)}var _=s,h=y6().vv_1[u];if(h<=_)do{var c=h;h=h+1|0,i[c]=u}while(c!==_)}while(0<=l);i[258]=28,e.zv_1=i}v(l7).aw=function(n){var r=new G2((n.length/3|0)+64|0),t=new Kt(r);t.rv(1,1),t.rv(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,l=new Int32Array(32768),u=0;u<n.length;){var s=0,f=0;if((u+2|0)<n.length){var _=i[__(n,u)],h=24,c=n.length-u|0,d=Math.min(258,c);n:for(;;){var g;if(_>=0&&(u-_|0)<=32768){var k=h;h=k-1|0,g=k>0}else g=!1;if(!g)break n;if(s===0||n[_+s|0]===n[u+s|0]){for(var p=0;p<d&&n[_+p|0]===n[u+p|0];)p=p+1|0;if(p>s&&(s=p,f=u-_|0,p===d))break n}var m=l[_&32767];if(m>=_)break n;_=m}}if(s>=3){var b=this.zv_1[s];t.tv(257+b|0),this.wv_1[b]>0&&t.rv(s-this.vv_1[b]|0,this.wv_1[b]);var y=Wp(this,f);t.sv(y,5),this.yv_1[y]>0&&t.rv(f-this.xv_1[y]|0,this.yv_1[y]);for(var C=s>64?8:1,B=0;B<s;)h_(n,l,i,u+B|0),B=B+C|0;u=u+s|0}else t.tv(n[u]&255),h_(n,l,i,u),u=u+1|0}return t.tv(256),t.uv(),r.jv()},v(l7).bw=function(n){var r=new G2((n.length/3|0)+64|0);return r.cv(120),r.cv(1),r.hv(this.aw(n)),r.fv(Zi().nv(n)),r.jv()};var Vi;function y6(){return Vi==null&&new l7,Vi}function u7(){}v(u7).cw=function(n){var r,t,a,e;if(C1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var l=0;l<C1(n);){var u=D2(n,l);l=l+1|0;var s,f,_,h;if(tg(u)?h=S2(u)<128:h=!1,h?_=!0:_=u===46,_?f=!0:f=u===95,f?s=!0:s=u===45,!s){i=!1;break n}}i=!0}r=i}else r=!1;return r},v(u7).dw=function(n){for(var r=S1(D1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.i(e)}if(ur(r).o()!==n.o()){var i="Duplicate ZIP entry";throw b1(a1(i))}for(var l=new G2(65536),u=new G2(1024),s=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.cw(h)){var d="Unsafe ZIP entry name";throw b1(a1(d))}var g=y6().aw(c),k=Zi().mv(c),p=l.bv_1;l.ev(67324752),l.dv(20),l.dv(0),l.dv(8),l.dv(0),l.dv(s),l.ev(k),l.ev(g.length),l.ev(c.length),l.dv(h.length),l.dv(0),l.iv(h),l.hv(g),u.ev(33639248),u.dv(45),u.dv(20),u.dv(0),u.dv(8),u.dv(0),u.dv(s),u.ev(k),u.ev(g.length),u.ev(c.length),u.dv(h.length),u.dv(0),u.dv(0),u.dv(0),u.dv(0),u.ev(0),u.ev(p),u.iv(h)}var m=l.bv_1,b=u.jv();return l.hv(b),l.ev(101010256),l.dv(0),l.dv(0),l.dv(n.o()),l.dv(n.o()),l.ev(b.length),l.ev(m),l.dv(0),l.jv()};var n5;function XC(){return n5}function s7(n,r,t){var a=new G2(t.length+4|0);a.iv(r),a.hv(t);var e=a.jv();n.fv(t.length),n.hv(e),n.fv(Zi().mv(e))}function r5(){}v(r5).ew=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===w(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var l="Failed requirement.";throw b1(a1(l))}var u=new Int8Array(w(n+1|0,r)),s=0;if(s<r)do{var f=s;s=s+1|0;var _=w(f,n+1|0)+1|0,h=w(f,n),c=w(f+1|0,n),d=a;l2(d,u,_,h,c)}while(s<r);for(var g=new G2((u.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var b=k[p];p=p+1|0,g.cv(b)}var y=new G2(13);y.fv(n),y.fv(r),y.cv(8),y.cv(3),y.cv(0),y.cv(0),y.cv(0),s7(g,"IHDR",y.jv());for(var C=new G2(w(t.length,3)),B=0,I=t.length;B<I;){var q=t[B];B=B+1|0,C.cv(q>>>16|0),C.cv(q>>>8|0),C.cv(q)}return s7(g,"PLTE",C.jv()),s7(g,"IDAT",y6().bw(u)),s7(g,"IEND",new Int8Array(0)),g.jv()};var t5;function HC(){return t5}var c_;function v7(){if(c_)return D;c_=!0,d_=new e5("BORDER",0,"Border","B"),w_=new e5("REDUCE",1,"Reduce image","R")}var d_,w_;function Up(){return v7(),[c5(),ae()]}function Xp(){return v7(),a5==null&&(a5=E4(Up())),a5}var a5;function e5(n,r,t,a){G1.call(this,n,r),this.hw_1=t,this.iw_1=a}var g_;function f7(){if(g_)return D;g_=!0,k_=new l5("FIT",0,"Fit whole image","F"),p_=new l5("CROP",1,"Crop to fill","C")}var k_,p_;function Hp(){return f7(),[j_(),S_()]}function Kp(){return f7(),i5==null&&(i5=E4(Hp())),i5}var i5;function l5(n,r,t,a){G1.call(this,n,r),this.lw_1=t,this.mw_1=a}function Z4(n,r,t,a){this.nw_1=n,this.ow_1=r,this.pw_1=t,this.qw_1=a}v(Z4).rw=function(){return w(this.pw_1,this.qw_1)},v(Z4).sw=function(n,r){return n>=this.nw_1&&r>=this.ow_1&&n<(this.nw_1+this.pw_1|0)&&r<(this.ow_1+this.qw_1|0)},v(Z4).toString=function(){return"StudRect(x="+this.nw_1+", y="+this.ow_1+", w="+this.pw_1+", h="+this.qw_1+")"},v(Z4).hashCode=function(){var n=this.nw_1;return n=w(n,31)+this.ow_1|0,n=w(n,31)+this.pw_1|0,n=w(n,31)+this.qw_1|0,n},v(Z4).equals=function(n){return this===n?!0:!(!(n instanceof Z4)||this.nw_1!==n.nw_1||this.ow_1!==n.ow_1||this.pw_1!==n.pw_1||this.qw_1!==n.qw_1)};function m_(n,r,t,a){var e=c0(a-4|0,0);if((r+t|0)<=e)return E(r,t);var i=w(r,e)/(r+t|0)|0;return E(i,e2(e-i|0,t))}function b_(){this.tw_1=40,this.uw_1=4}var y_;function KC(){return y_}function O4(n,r,t,a,e,i,l,u){n=n===o?c5():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,l=l===o?j_():l,u=u===o?null:u,this.vw_1=n,this.ww_1=r,this.xw_1=t,this.yw_1=a,this.zw_1=e,this.ax_1=i,this.bx_1=l,this.cx_1=u}v(O4).vl=function(){return this.ww_1>0||this.xw_1>0||this.yw_1>0||this.zw_1>0},v(O4).dx=function(n,r,t,a,e){var i=m_(this,this.zw_1,this.xw_1,n),l=i.qb(),u=i.rb(),s=m_(this,this.ww_1,this.yw_1,r),f=s.qb(),_=s.rb(),h=(n-l|0)-u|0,c=(r-f|0)-_|0;if(this.bx_1.equals(S_())||t<=0||a<=0)return new Z4(l,f,h,c);var d=p0(t),g=e?6:1,k=R2(d,p0(g)),p=p0(a),m=e?5:1,b=R2(p,p0(m)),y=h,C=R2(Fe(h),b),B=R2(C,p0(2)),I=Y2(B,k),q=R2(k,p0(2)),x=H4(v4(I,q));if(x>c){x=c;var A=R2(Fe(c),k),M=R2(A,p0(2)),j=Y2(M,b),T=R2(b,p0(2));y=H4(v4(j,T))}return y=x1(y,1,h),x=x1(x,1,c),new Z4(l+((h-y|0)/2|0)|0,f+((c-x|0)/2|0)|0,y,x)},v(O4).ex=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.dx(n,r,t,a,e):i.dx.call(this,n,r,t,a,e)},v(O4).fx=function(n,r,t,a,e,i,l,u){return new O4(n,r,t,a,e,i,l,u)},v(O4).gx=function(n,r,t,a,e,i,l,u,s){return n=n===o?this.vw_1:n,r=r===o?this.ww_1:r,t=t===o?this.xw_1:t,a=a===o?this.yw_1:a,e=e===o?this.zw_1:e,i=i===o?this.ax_1:i,l=l===o?this.bx_1:l,u=u===o?this.cx_1:u,s===o?this.fx(n,r,t,a,e,i,l,u):s.fx.call(this,n,r,t,a,e,i,l,u)},v(O4).toString=function(){return"EdgeBuffer(mode="+this.vw_1.toString()+", top="+this.ww_1+", right="+this.xw_1+", bottom="+this.yw_1+", left="+this.zw_1+", colorId="+this.ax_1+", fit="+this.bx_1.toString()+", imageRect="+J2(this.cx_1)+")"},v(O4).hashCode=function(){var n=this.vw_1.hashCode();return n=w(n,31)+this.ww_1|0,n=w(n,31)+this.xw_1|0,n=w(n,31)+this.yw_1|0,n=w(n,31)+this.zw_1|0,n=w(n,31)+this.ax_1|0,n=w(n,31)+this.bx_1.hashCode()|0,n=w(n,31)+(this.cx_1==null?0:this.cx_1.hashCode())|0,n},v(O4).equals=function(n){return this===n?!0:!(!(n instanceof O4)||!this.vw_1.equals(n.vw_1)||this.ww_1!==n.ww_1||this.xw_1!==n.xw_1||this.yw_1!==n.yw_1||this.zw_1!==n.zw_1||this.ax_1!==n.ax_1||!this.bx_1.equals(n.bx_1)||!u1(this.cx_1,n.cx_1))};var E_;function E6(){if(E_)return D;E_=!0,B_=new $t("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",f0([o7(),s5(),v5(),f5()])),C_=new $t("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",f0([v5(),f5(),o7(),s5()])),I_=new $t("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",Q2(o7())),q_=new $t("ONLY_ROUND",3,"Round only","Round tiles and round plates",f0([o7(),s5()])),A_=new $t("ONLY_SQUARE",4,"Square only","Square tiles and plates",f0([v5(),f5()]))}var B_,C_,I_,q_,A_;function $p(){return E6(),[_7(),Vp(),nm(),rm(),tm()]}function x_(){return E6(),u5==null&&(u5=E4($p())),u5}var u5;function $t(n,r,t,a,e){G1.call(this,n,r),this.jx_1=t,this.kx_1=a,this.lx_1=e}function o7(){return U8()}function s5(){return Dt()}function v5(){return X8()}function f5(){return Nt()}function Jp(n,r){var t=Zn(r,p4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=Xp(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.iw_1===t.n(0)){e=l;break n}}e=null}var u=e,s;if(u==null)return null;s=u;var f=s,_=B3(1,4),h=S1(D1(_,10)),c=_.v_1,d=_.w_1;if(c<=d)do{var g=c;c=c+1|0;var k=g,p=G0(t.n(k)),m;if(p==null)m=null;else{var b;0<=p&&p<=40?b=p:b=null,m=b}var y=m,C;if(y==null)return null;C=y;var B=C;h.i(B)}while(g!==d);var I=h,q=G0(t.n(5)),x;if(q==null)x=null;else{var A,M=W().zk_1;(O(M,r0)?M:o1()).r1(q)?A=q:A=null,x=A}var j=x,T;if(j==null)return null;T=j;var R=T,F=Kp(),S;n:{for(var N=F.j();N.k();){var G=N.l();if(G.mw_1===t.n(6)){S=G;break n}}S=null}var U=S,z;if(U==null)return null;z=U;var X=z,K;if(t.o()===11){var Y=B3(7,10),$=S1(D1(Y,10)),Z=Y.v_1,J=Y.w_1;if(Z<=J)do{var H=Z;Z=Z+1|0;var Q=H,e1=G0(t.n(Q)),n1;if(e1==null)n1=null;else{var i1;0<=e1&&e1<=1024?i1=e1:i1=null,n1=i1}var L=n1,s1;if(L==null)return null;s1=L;var t1=s1;$.i(t1)}while(H!==J);var l1=$;if(l1.n(2)<1||l1.n(3)<1||(l1.n(0)+l1.n(2)|0)>1024||(l1.n(1)+l1.n(3)|0)>1024)return null;K=new Z4(l1.n(0),l1.n(1),l1.n(2),l1.n(3))}else K=null;var h1=K;return new O4(f,I.n(0),I.n(1),I.n(2),I.n(3),R,X,h1)}function Yp(n,r){for(var t=j0(),a=Zn(r,p4([43])).j();a.k();){var e=a.l(),i=iv(e,58);if(i<1)return null;var l=h4(e,0,i);if(!n.du_1.d9(l))return null;var u=G0(v8(e,i+1|0)),s;if(u==null)s=null;else{var f;1<=u&&u<=99?f=u:f=null,s=f}var _=s,h;if(_==null)return null;h=_;var c=h;t.r2(l,c)}return t.o()<=50?t:null}function o5(){_5=this,this.au_1=new D4,this.bu_1=2e3,this.cu_1=J4("[A-Za-z0-9_=,;:+.\\-]*"),this.du_1=J4("[A-Za-z0-9.\\-]{1,24}"),this.eu_1=J4("[A-Za-z0-9.\\-]{1,40}"),this.fu_1=99}v(o5).mx=function(n){if(n==null||C1(n)===0)return this.au_1;if(n.length>2e3||!this.cu_1.d9(n))return null;for(var r=this.au_1,t=!1,a=Zn(n,p4([59])).j();a.k();){var e=a.l(),i=za(e,61);if(i!==1)return null;var l=v8(e,2),u=I1(e,0),s;if(u===101){var f=r,_=Jp(this,l),h;if(_==null)return null;h=_,s=f.nx(h)}else if(u===111){var c;if(l==="1")c=r.nx(o,!0);else return null;s=c}else if(u===115){var d=r,g=Yp(this,l),k;if(g==null)return null;k=g,s=d.nx(o,o,k)}else if(u===112){var p;if(l==="1")p=r.nx(o,o,o,!0);else return null;s=p}else if(u===116){var m=r,b=x_(),y;n:{for(var C=b.j();C.k();){var B=C.l();if(B.x1_1===l){y=B;break n}}y=null}var I=y,q;if(I==null)return null;q=I,s=m.nx(o,o,o,o,q)}else if(u===104){var x=r,A=G0(l),M;if(A==null)M=null;else{var j;1<=A&&A<=100?j=A:j=null,M=j}var T=M,R;if(T==null)return null;R=T,s=x.nx(o,o,o,o,o,R)}else if(u===99){var F=r,S=G0(l),N;if(S==null)N=null;else{var G;1<=S&&S<=100?G=S:G=null,N=G}var U=N,z;if(U==null)return null;z=U,s=F.nx(o,o,o,o,o,o,z)}else if(u===98){var X=r,K=G0(l),Y;if(K==null)Y=null;else{var $;Fr().zl_1.r(K)?$=K:$=null,Y=$}var Z=Y,J;if(Z==null)return null;J=Z,s=X.nx(o,o,o,o,o,o,o,J)}else if(u===119){var H;if(l==="0")H=r.nx(o,o,o,o,o,o,o,o,!1);else return null;s=H}else if(u===109){for(var Q=Zn(l,p4([43])),e1=S1(D1(Q,10)),n1=Q.j();n1.k();){var i1=n1.l(),L=G0(i1),s1;if(L==null)s1=null;else{var t1;L===0||Fr().zl_1.r(L)?t1=L:t1=null,s1=t1}var l1=s1,h1;if(l1==null)return null;h1=l1;var v1=h1;e1.i(v1)}var k1=e1;if(k1.o()>256)return null;s=r.nx(o,o,o,o,o,o,o,o,o,k1)}else if(u===102){var E1=r,f1=G0(l),g1;if(f1==null)g1=null;else{var B1;$1().km_1.r(f1)?B1=f1:B1=null,g1=B1}var c1=g1,p1;if(c1==null)return null;p1=c1,s=E1.nx(o,o,o,o,o,o,o,o,o,o,o,p1)}else if(u===103){var R1;if(l==="0")t=!0,R1=r.nx(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=R1}else if(u===108){var w1=r,L1=G0(l),j1;L1==null?j1=null:j1=a4.ox(L1);var A1=j1,m1;if(A1==null)return null;m1=A1,s=w1.nx(o,o,o,o,o,o,o,o,o,o,o,o,o,m1)}else if(u===117){var d1=r,_1;dn().eu_1.d9(l)?_1=l:_1=null;var T1=_1,Q1;if(T1==null)return null;Q1=T1,s=d1.nx(o,o,o,o,o,o,o,o,o,o,Q1)}else return null;r=s}return r.sl_1!=null&&!t?r.nx(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var _5;function dn(){return _5==null&&new o5,_5}function B6(n){this.px_1=n}v(B6).ha=function(n,r){return this.px_1(n,r)},v(B6).compare=function(n,r){return this.ha(n,r)},v(B6).h2=function(){return this.px_1},v(B6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(B6).hashCode=function(){return M1(this.h2())};function Qp(n,r){var t=n.p1(),a=r.p1();return _0(t,a)}function Zp(n){return n.p1()+":"+n.q1()}function D4(n,r,t,a,e,i,l,u,s,f,_,h,c,d){dn(),n=n===o?new O4:n,r=r===o?!1:r,t=t===o?Fa():t,a=a===o?!1:a,e=e===o?_7():e,i=i===o?0:i,l=l===o?0:l,u=u===o?null:u,s=s===o?!0:s,f=f===o?o0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,d=d===o?null:d,this.hl_1=n,this.il_1=r,this.jl_1=t,this.kl_1=a,this.ll_1=e,this.ml_1=i,this.nl_1=l,this.ol_1=u,this.pl_1=s,this.ql_1=f,this.rl_1=_,this.sl_1=h,this.tl_1=c,this.ul_1=d}v(D4).qx=function(){var n;return this.il_1?n=!this.jl_1.m():n=!1,n},v(D4).rx=function(){return this.ml_1>0||this.nl_1>0},v(D4).vl=function(){return this.hl_1.vl()||this.qx()||this.rx()},v(D4).sx=function(){var n=V();if(this.hl_1.vl()){var r=this.hl_1.cx_1,t;r==null?t=null:t=","+r.nw_1+","+r.ow_1+","+r.pw_1+","+r.qw_1;var a=t,e=a??"";n.i("e="+this.hl_1.vw_1.iw_1+","+this.hl_1.ww_1+","+this.hl_1.xw_1+","+this.hl_1.yw_1+","+this.hl_1.zw_1+","+this.hl_1.ax_1+","+this.hl_1.bx_1.mw_1+e)}if(this.il_1&&n.i("o=1"),!this.jl_1.m()){var i=this.jl_1.w1(),l=Qp,u=new B6(l),s=R0(i,u);n.i("s="+d2(s,"+",o,o,o,o,Zp))}this.kl_1&&n.i("p=1"),this.ll_1.equals(_7())||n.i("t="+this.ll_1.x1_1),this.ml_1>0&&n.i("h="+this.ml_1),this.nl_1>0&&n.i("c="+this.nl_1),this.ol_1!=null&&n.i("b="+this.ol_1),this.pl_1||n.i("w=0");var f=this.ql_1,_;n:{var h;if(O(f,z1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var d=c.l();if(d!==0){_=!0;break n}}_=!1}_&&n.i("m="+d2(this.ql_1,"+")),this.rl_1!=null&&n.i("u="+this.rl_1),this.sl_1!=null&&n.i("f="+this.sl_1),this.sl_1!=null&&!this.tl_1&&n.i("g=0"),this.ul_1!=null&&n.i("l="+this.ul_1.vx_1);var g=n.y3();return d2(g,";")},v(D4).ey=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return new D4(n,r,t,a,e,i,l,u,s,f,_,h,c,d)},v(D4).nx=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){return n=n===o?this.hl_1:n,r=r===o?this.il_1:r,t=t===o?this.jl_1:t,a=a===o?this.kl_1:a,e=e===o?this.ll_1:e,i=i===o?this.ml_1:i,l=l===o?this.nl_1:l,u=u===o?this.ol_1:u,s=s===o?this.pl_1:s,f=f===o?this.ql_1:f,_=_===o?this.rl_1:_,h=h===o?this.sl_1:h,c=c===o?this.tl_1:c,d=d===o?this.ul_1:d,g===o?this.ey(n,r,t,a,e,i,l,u,s,f,_,h,c,d):g.ey.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d)},v(D4).toString=function(){return"BuildExtras(edge="+this.hl_1.toString()+", setsEnabled="+this.il_1+", selection="+a1(this.jl_1)+", includeSpares="+this.kl_1+", studStyle="+this.ll_1.toString()+", sharpen="+this.ml_1+", clarity="+this.nl_1+", plateColorId="+this.ol_1+", plateShowThrough="+this.pl_1+", plateMix="+a1(this.ql_1)+", studPart="+this.rl_1+", frameColorId="+this.sl_1+", frameHanger="+this.tl_1+", level="+J2(this.ul_1)+")"},v(D4).hashCode=function(){var n=this.hl_1.hashCode();return n=w(n,31)+E2(this.il_1)|0,n=w(n,31)+M1(this.jl_1)|0,n=w(n,31)+E2(this.kl_1)|0,n=w(n,31)+this.ll_1.hashCode()|0,n=w(n,31)+this.ml_1|0,n=w(n,31)+this.nl_1|0,n=w(n,31)+(this.ol_1==null?0:this.ol_1)|0,n=w(n,31)+E2(this.pl_1)|0,n=w(n,31)+M1(this.ql_1)|0,n=w(n,31)+(this.rl_1==null?0:i2(this.rl_1))|0,n=w(n,31)+(this.sl_1==null?0:this.sl_1)|0,n=w(n,31)+E2(this.tl_1)|0,n=w(n,31)+(this.ul_1==null?0:this.ul_1.hashCode())|0,n},v(D4).equals=function(n){return this===n?!0:!(!(n instanceof D4)||!this.hl_1.equals(n.hl_1)||this.il_1!==n.il_1||!u1(this.jl_1,n.jl_1)||this.kl_1!==n.kl_1||!this.ll_1.equals(n.ll_1)||this.ml_1!==n.ml_1||this.nl_1!==n.nl_1||this.ol_1!=n.ol_1||this.pl_1!==n.pl_1||!u1(this.ql_1,n.ql_1)||this.rl_1!=n.rl_1||this.sl_1!=n.sl_1||this.tl_1!==n.tl_1||!u1(this.ul_1,n.ul_1))};function M_(n,r){return((w(77,r>>16&255)+w(150,r>>8&255)|0)+w(29,r&255)|0)>>8}function Jt(n,r,t,a,e,i){var l=new Int32Array(r.length),u=i?a:t,s=i?t:a,f=i?1:t,_=0;if(_<u)do{var h=_;_=_+1|0;var c=i?w(h,t):h,d=0,g=-e|0;if(g<=e)do{var k=g;g=g+1|0,d=d+r[c+w(x1(k,0,s-1|0),f)|0]|0}while(k!==e);var p=w(2,e)+1|0,m=0;if(m<s)do{var b=m;m=m+1|0,l[c+w(b,f)|0]=(d+e|0)/p|0,d=d+(r[c+w(e2((b+e|0)+1|0,s-1|0),f)|0]-r[c+w(c0(b-e|0,0),f)|0]|0)|0}while(m<s)}while(_<u);return l}function h5(n,r,t,a,e){var i=Jt(n,r,t,a,e,!0);return i=Jt(n,i,t,a,e,!1),i=Jt(n,i,t,a,e,!0),Jt(n,i,t,a,e,!1)}function P_(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function te(){this.fy_1=2,this.gy_1=6,this.hy_1=64,this.iy_1=24}v(te).jy=function(n,r){return x1(n/c0(r,1)|0,1,24)},v(te).ky=function(n,r,t,a,e,i){if(n.length!==w(r,t)){var l="Failed requirement.";throw b1(a1(l))}var u=x1(a,0,100),s=x1(e,0,100);if(u===0&&s===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=M_(Yt,n[c]),f=f+1|0}var d=h,g=Math.max(r,t),k=this.jy(g,i),p=u>0?h5(this,d,r,t,k):null,m=s>0?h5(this,d,r,t,e2(w(k,4),48)):null,b=new Int32Array(n.length),y=0;if(y<t)do{var C=y;y=y+1|0;var B=0;if(B<r)n:do{var I=B;B=B+1|0;var q=w(C,r)+I|0,x=d[q],A=0;if(p!=null&&(A=A+(w(w(P_(this,x-p[q]|0,2),u),2)/100|0)|0),m!=null&&(A=A+(w(w(P_(this,x-m[q]|0,6),s),w(x,255-x|0))/3251200|0)|0),A=x1(A,-64,64),A===0){b[q]=n[q];continue n}var M=x,j=x,T=C-1|0,R=Math.max(0,T),F=t-1|0,S=C+1|0,N=Math.min(F,S);if(R<=N)do{var G=R;R=R+1|0;var U=I-1|0,z=Math.max(0,U),X=r-1|0,K=I+1|0,Y=Math.min(X,K);if(z<=Y)do{var $=z;z=z+1|0;var Z=d[w(G,r)+$|0];Z<M&&(M=Z),Z>j&&(j=Z)}while($!==Y)}while(G!==N);var J=x+A|0,H=M-24|0,Q=Math.max(0,H),e1=j+24|0,n1=Math.min(255,e1);A=x1(J,Q,n1)-x|0;var i1=n[q];b[q]=i1&-16777216|x1((i1>>16&255)+A|0,0,255)<<16|x1((i1>>8&255)+A|0,0,255)<<8|x1((i1&255)+A|0,0,255)}while(B<r)}while(y<t);return b},v(te).ly=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,l=Math.max(1,i),u=((r+l|0)-1|0)/l|0,s=((t+l|0)-1|0)/l|0,f=0,_=w(u,s),h=new Int32Array(_);f<_;){var c=f;h[c]=w(M_(Yt,n[w(w(c/u|0,l),r)+w(c%u|0,l)|0]),16),f=f+1|0}var d=h,g=Math.max(u,s),k=this.jy(g,a),p=Jt(this,Jt(this,d,u,s,1,!0),u,s,1,!1),m=Math.max(2,k),b=h5(this,d,u,s,m),y=new r1(0,0),C=new r1(0,0),B=0,I=d.length-1|0;if(B<=I)do{var q=B;B=B+1|0;var x=d[q]-p[q]|0,A=d[q]-b[q]|0,M=y,j=x<0?-x|0:x;y=Y2(M,p0(j));var T=C,R=A<0?-A|0:A;C=Y2(T,p0(R))}while(B<=I);var F=C,S=d.length,N=v4(F,p0(S));if(y3(N,new r1(16,0))<0)return 0;var G=y,U=R2(G,p0(100)),z=H4(v4(U,C));return x1(78-(w(z,3)/2|0)|0,15,70)};var Yt;function $C(){return Yt}function c5(){return v7(),d_}function ae(){return v7(),w_}function j_(){return f7(),k_}function S_(){return f7(),p_}function _7(){return E6(),B_}function Vp(){return E6(),C_}function nm(){return E6(),I_}function rm(){return E6(),q_}function tm(){return E6(),A_}function Qt(n,r,t){var a=r[0]-t[0],e=r[1]-t[1],i=r[2]-t[2];return a*a+e*e+i*i}function am(n,r,t,a){var e=d5(r),i=d5(t),l=d5(a),u=(e*.4124+i*.3576+l*.1805)/.95047,s=e*.2126+i*.7152+l*.0722,f=(e*.0193+i*.1192+l*.9505)/1.08883,_=w5(u),h=w5(s),c=w5(f);return new Float64Array([116*h-16,500*(_-h),200*(h-c)])}function l3(n){this.my_1=n}v(l3).ha=function(n,r){return this.my_1(n,r)},v(l3).compare=function(n,r){return this.ha(n,r)},v(l3).h2=function(){return this.my_1},v(l3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(l3).hashCode=function(){return M1(this.h2())};function xr(n){this.ny_1=n}v(xr).ha=function(n,r){return this.ny_1(n,r)},v(xr).compare=function(n,r){return this.ha(n,r)},v(xr).h2=function(){return this.ny_1},v(xr).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(xr).hashCode=function(){return M1(this.h2())};function R_(n,r){return x1(w(I0(r/2),2),16,n)}function wn(n,r){var t=n.t1(r),a;if(t==null){var e=W().zk_1.t1(r),i;e==null?i=null:i=am(a4,H4(lt(ma(e.gh_1,16),new r1(255,0))),H4(lt(ma(e.gh_1,8),new r1(255,0))),H4(lt(e.gh_1,new r1(255,0))));var l=i,u;l==null?u=new Float64Array([50,0,0]):u=l;var s=u;n.r2(r,s),a=s}else a=t;return a}function em(n){return function(r,t){var a=z2(n,r),e=z2(n,t);return _0(a,e)}}function im(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r|0,l=-t|0;e=_0(i,l)}return e}}function lm(n,r,t,a){return function(e,i){for(var l=0,u=n.j();u.k();){var s=u.l(),f=l,_=z2(r,s),h=z2(t,s),c=Qt(a4,wn(a,s),wn(a,e));l=f+_*Math.min(h,c)}for(var d=l,g=0,k=n.j();k.k();){var p=k.l(),m=g,b=z2(r,p),y=z2(t,p),C=Qt(a4,wn(a,p),wn(a,i));g=m+b*Math.min(y,C)}var B=g;return _0(d,B)}}function um(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r;e=_0(i,t)}return e}}function sm(n,r){var t=n.q1(),a=r.q1();return _0(t,a)}function vm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=_0(i,l)}return e}}function d5(n){var r=n/255,t;if(r<=.04045)t=r/12.92;else{var a=(r+.055)/1.055;t=Math.pow(a,2.4)}return t}function w5(n){var r;return n>216/24389?r=Math.cbrt(n):r=(24389/27*n+16)/116,r}var L_;function C6(){if(L_)return D;L_=!0,T_=new Zt("BEGINNER",0,1,"Beginner","Super simple: one 16 \xD7 16 plate, 3 colors in big patches, no frame",16,3,!1,!0,!1,!1),F_=new Zt("MID",1,2,"Mid","Easy: up to 32 \xD7 32, 5 colors in clear patches, no frame",32,5,!1,!0,!1,!1),O_=new Zt("ADVANCED",2,3,"Advanced","Up to 64 \xD7 64 and 11 colors, a frame if you like",64,11,!1,!1,!0,!1),D_=new Zt("EXPERT",3,4,"Expert","Up to 128 \xD7 128 and 23 colors, blended shading, frame and wall hanger",128,23,!0,!1,!0,!0),N_=new Zt("MASTER",4,5,"Master","No limits: any size, every color, all the extras",null,null,!0,!1,!0,!0),a4==null&&new u3}var T_,F_,O_,D_,N_;function u3(){}v(u3).ox=function(n){var r=h7(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.vx_1===n){t=e;break n}}t=null}return t},v(u3).oy=function(n){for(var r=n.mi_1,t=n.ni_1,a=n.oi_1,e=V(),i=0,l=a.length;i<l;){var u=a[i];i=i+1|0,u>=0&&e.i(u)}var s=Ur(e).o(),f=n.li_1.jk_1,_=h7(),h;n:{for(var c=_.j();c.k();){var d=c.l(),g;if(d.yx_1==null?g=!0:g=Math.max(r,t)<=d.yx_1,g){h=d;break n}}throw u2("Collection contains no element matching the predicate.")}var k=h,p=h7(),m;n:{for(var b=p.j();b.k();){var y=b.l();if(y.zx_1==null||s<=y.zx_1){m=y;break n}}throw u2("Collection contains no element matching the predicate.")}var C=m,B=this.py(a,r,t),I=B<=.01?k5():B<=.03?z_():B<=.08?p5():B<=.18?m5():G_(),q=f.sl_1==null?k5():f.tl_1?m5():p5(),x=f0([k,C,I,q]),A;n:{var M=x.j();if(!M.k())throw C2();var j=M.l();if(!M.k()){A=j;break n}var T=j.vx_1;do{var R=M.l(),F=R.vx_1;r4(T,F)<0&&(j=R,T=F)}while(M.k());A=j}return A},v(u3).py=function(n,r,t){if(r<=0||t<=0||n.length<w(r,t))return 0;var a=0,e=0,i=0;if(i<t)do{var l=i;i=i+1|0;var u=0;if(u<r)n:do{var s=u;u=u+1|0;var f=n[w(l,r)+s|0];if(f<0)continue n;e=e+1|0;var _=s>0&&n[(w(l,r)+s|0)-1|0]===f||s<(r-1|0)&&n[(w(l,r)+s|0)+1|0]===f||l>0&&n[w(l-1|0,r)+s|0]===f||l<(t-1|0)&&n[w(l+1|0,r)+s|0]===f;_||(a=a+1|0)}while(u<r)}while(i<t);return e===0?0:a/e},v(u3).qy=function(n,r,t){var a=n.yx_1,e;if(a==null)return E(r,t);e=a;var i=e,l=Math.max(r,t);return l<=i?E(r,t):r>=t?E(i,R_(i,t*i/r)):E(R_(i,r*i/t),i)},v(u3).qq=function(n,r,t,a){if(a==null)return n;var e=a.zx_1,i;e==null?i=null:i=a4.ry(n,e);var l=i,u=l??n;return a.by_1&&(u=this.sy(u,r,t)),u},v(u3).ry=function(n,r){for(var t=x0(),a=0,e=n.length;a<e;){var i=n[a];if(a=a+1|0,i>=0){var l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}}if(t.o()<=r)return n;for(var s=x0(),f=sr(t.u1()),_=em(t),h=new l3(_),c=im(h),d=new l3(c),g=Rg([pc(f,d)]),k=x0(),p=f.j();p.k();){var m=p.l();k.r2(m,Qt(a4,wn(s,m),wn(s,g.n(0))))}for(var b=k;g.o()<r;){for(var y=V(),C=f.j();C.k();){var B=C.l();g.r(B)||y.i(B)}var I=y,q=lm(f,t,b,s),x=new l3(q),A=um(x),M=new l3(A),j=mc(I,M);g.i(j);for(var T=f.j();T.k();){var R=T.l(),F=z2(b,R),S=Qt(this,wn(s,R),wn(s,j)),N=Math.min(F,S);b.r2(R,N)}}for(var G=x0(),U=t.u1().j();U.k();){var z=U.l(),X;if(g.r(z))X=z;else{var K;n:{var Y=g.j();if(!Y.k())throw C2();var $=Y.l();if(!Y.k()){K=$;break n}var Z=$,J=Qt(a4,wn(s,z),wn(s,Z));do{var H=Y.l(),Q=Qt(a4,wn(s,z),wn(s,H));r4(J,Q)>0&&($=H,J=Q)}while(Y.k());K=$}X=K}var e1=X;G.r2(z,e1)}for(var n1=0,i1=n.length,L=new Int32Array(i1);n1<i1;){var s1=n1,t1=n[s1];L[s1]=t1<0?t1:z2(G,t1),n1=n1+1|0}return L},v(u3).sy=function(n,r,t){var a=n,e=0;if(e<2)do{var i=e;e=e+1|0;var l=a.slice(),u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;f=f+1|0;var h=a[w(s,r)+_|0];if(h<0)continue n;var c=x0(),d=!1,g=-1;if(g<=1)do{var k=g;g=g+1|0;var p=-1;if(p<=1)r:do{var m=p;if(p=p+1|0,m===0&&k===0)continue r;var b=_+m|0,y=s+k|0;if(!(0<=b&&b<r)||!(0<=y&&y<t))continue r;var C=a[w(y,r)+b|0];if(C<0)continue r;C===h&&(m===0||k===0)&&(d=!0);var B=c.t1(C),I=(B??0)+1|0;c.r2(C,I)}while(p<=1)}while(g<=1);if(!d){var q=c.w1(),x=sm,A=new xr(x),M=vm(A),j=new xr(M),T=Ml(q,j);T==null||(l[w(s,r)+_|0]=T.p1())}}while(f<r)}while(u<t);a=l}while(e<2);return a};var a4;function JC(){return a4}function fm(){return C6(),[k5(),z_(),p5(),m5(),G_()]}function h7(){return C6(),g5==null&&(g5=E4(fm())),g5}var g5;function Zt(n,r,t,a,e,i,l,u,s,f,_){G1.call(this,n,r),this.vx_1=t,this.wx_1=a,this.xx_1=e,this.yx_1=i,this.zx_1=l,this.ay_1=u,this.by_1=s,this.cy_1=f,this.dy_1=_}function k5(){return C6(),T_}function z_(){return C6(),F_}function p5(){return C6(),O_}function m5(){return C6(),D_}function G_(){return C6(),N_}function ee(n,r,t){Qe(n,this),t0(this,ee),this.ty_1=r,this.uy_1=t}function b5(n,r,t,a){this.vy_1=n,this.wy_1=r,this.xy_1=t,this.yy_1=a}v(b5).zy=function(){return c0(this.yy_1-this.xy_1|0,0)};function W_(n,r,t,a){this.az_1=n,this.bz_1=r,this.cz_1=t,this.dz_1=a}function U_(n,r,t,a,e,i,l,u,s,f,_){this.ez_1=n,this.fz_1=r,this.gz_1=t,this.hz_1=a,this.iz_1=e,this.jz_1=i,this.kz_1=l,this.lz_1=u,this.mz_1=s,this.nz_1=f,this.oz_1=_}function X_(n,r,t,a,e){this.pz_1=n,this.qz_1=r,this.rz_1=t,this.sz_1=a,this.tz_1=e}function y5(n,r,t){this.el_1=n,this.fl_1=r,this.gl_1=t}function om(n,r,t,a,e,i){var l=i.jk_1,u=c9(d3.vz(l).wz(l.ll_1));if(!e&&a>0){var s=l.hl_1.ax_1,f=u.t1(l.hl_1.ax_1),_=(f??0)-a|0;u.r2(s,_)}for(var h=u.w1(),c=V(),d=h.j();d.k();){var g=d.l(),k;if(g.q1()>0){var p=W().zk_1,m=g.p1();k=(O(p,r0)?p:o1()).r1(m)}else k=!1;k&&c.i(g)}for(var b=hm,y=new I6(b),C=R0(c,y),B=0,I=C.o(),q=new Int32Array(I);B<I;){var x=B;q[x]=C.n(x).p1(),B=B+1|0}for(var A=q,M=0,j=C.o(),T=new Int32Array(j);M<j;){var R=M;T[R]=C.n(R).q1(),M=M+1|0}for(var F=T,S=g7.yz(r,t.pw_1,t.qw_1,A,F,i.dk_1),N=0,G=S.length,U=new Int32Array(G);N<G;){var z=N;U[z]=A[S[z]],N=N+1|0}return U}function _m(n,r,t){for(var a=Nr.a10(),e=c9(t),i=r.jl_1.w1(),l=km,u=new q6(l),s=R0(i,u),f=V(),_=s.j();_.k();){var h=_.l(),c;n:{var d=h.p1(),g=h.q1(),k=a.e10_1.t1(d),p;if(k==null){c=null;break n}else p=k;for(var m=p,b=0,y=0;(y+3|0)<m.p10_1.length;){var C=a.b10_1.n(m.p10_1[y]),B=C.s10_1;if(B!=null){var I=new c3(B,a.c10_1.n(m.p10_1[y+1|0]).w10_1),q=w(m.p10_1[y+2|0]+(r.kl_1?m.p10_1[y+3|0]:0)|0,g),x=e.t1(I),A=x??0,M=Math.min(q,A);if(M>0){var j=A-M|0;e.r2(I,j),b=b+M|0}}y=y+4|0}c=new W_(m.h10_1,m.i10_1,g,b)}var T=c;T==null||f.i(T)}return f}function I6(n){this.a11_1=n}v(I6).ha=function(n,r){return this.a11_1(n,r)},v(I6).compare=function(n,r){return this.ha(n,r)},v(I6).h2=function(){return this.a11_1},v(I6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(I6).hashCode=function(){return M1(this.h2())};function H3(n){this.b11_1=n}v(H3).ha=function(n,r){return this.b11_1(n,r)},v(H3).compare=function(n,r){return this.ha(n,r)},v(H3).h2=function(){return this.b11_1},v(H3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(H3).hashCode=function(){return M1(this.h2())};function q6(n){this.c11_1=n}v(q6).ha=function(n,r){return this.c11_1(n,r)},v(q6).compare=function(n,r){return this.ha(n,r)},v(q6).h2=function(){return this.c11_1},v(q6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(q6).hashCode=function(){return M1(this.h2())};function E5(n){var r=n*1e3;return I0(r)/1e3}function hm(n,r){var t=n.p1(),a=r.p1();return _0(t,a)}function H_(n,r,t,a){for(var e=n.ll_1.lx_1.j();e.k();){var i=e.l(),l=new c3(i,a),u=r.t1(l),s;if(u==null){var f=t.gp(i,a);r.r2(l,f),s=f}else s=u;var _=s;if(_>0){var h=_-1|0;return r.r2(l,h),i}}return n4(n.ll_1.lx_1)}function cm(n,r){var t=r.yy_1,a=n.yy_1;return _0(t,a)}function dm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.vy_1.y1_1,l=t.vy_1.y1_1;e=_0(i,l)}return e}}function wm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.wy_1.eh_1,l=t.wy_1.eh_1;e=_0(i,l)}return e}}function gm(n){return n.jj_1}function km(n,r){var t=n.p1(),a=r.p1();return _0(t,a)}function N4(){this.ji_1=11}v(N4).d11=function(n){return n.xj_1.equals(L2())?c5():n.jk_1.hl_1.vw_1},v(N4).uq=function(n){return n.jk_1.qx()?n.jm(o,o,o,G3(),n.yj_1.equals(Za())?Ln():n.yj_1):n},v(N4).e11=function(n,r,t,a,e){var i=d3.vz(n),l=i.f11(n.ll_1),u=n.hl_1.vl()?n.hl_1.ex(r,t,a,e):new Z4(0,0,r,t),s=n.hl_1.vl()&&n.hl_1.vw_1.equals(ae()),f=s?0:w(r,t)-u.rw()|0,_;if(f>0){var h=i.wz(n.ll_1).t1(n.hl_1.ax_1);_=h??0}else _=0;var c=_,d=u.rw()+f|0;return new X_(d<=l&&f<=c,d,l,f,c)},v(N4).g11=function(n,r,t,a,e){var i=r>=t,l=i?t/r:r/t,u=d3.vz(n).f11(n.ll_1),s=n.hl_1.vl()&&n.hl_1.vw_1.equals(ae()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=x1(I0(_*l),16,1024),c=i?E(_,h):E(h,_),d=c.qb(),g=c.rb();if(!s&&w(d,g)>u)continue n;if(this.e11(n,d,g,a,e).pz_1)return E(d,g)}while(16<=f);return null},v(N4).h11=function(n,r,t,a,e){var i=this.e11(n,r,t,a,e);if(i.pz_1)return null;var l;if(i.sz_1>i.tz_1){var u=W().zk_1.t1(n.hl_1.ax_1),s=u==null?null:u.fh_1,f=s??"that color";l="The border needs "+i.sz_1+" "+f+" pieces, but your sets have "+i.tz_1+"."}else l=""+r+" x "+t+" needs "+i.qz_1+" pieces, but your sets have "+i.rz_1+" usable 1x1 pieces.";return l},v(N4).i11=function(n){return n.qx()?d3.vz(n).wz(n.ll_1):null},v(N4).pq=function(n,r){var t=this.uq(r),a=x1(t.uj_1,16,1024),e=x1(t.vj_1,16,1024),i=t.jk_1,l=t.xj_1.equals(L2());if(i.qx()){var u=this.h11(i,a,e,n.mn_1,n.nn_1);if(u!=null){var s=I4.g11(i,a,e,n.mn_1,n.nn_1),f=s==null?null:s.zb_1;throw new ee(u,f,s==null?null:s.ac_1)}}var _=i.hl_1.vl()?i.hl_1.dx(a,e,n.mn_1,n.nn_1,l):new Z4(0,0,a,e),h=new Int32Array(w(n.mn_1,n.nn_1));if(n.pn(h,0,n.mn_1,0,0,n.mn_1,n.nn_1),i.rx()){var c=Yt,d=h,g=_.pw_1,k=_.qw_1,p=Math.max(g,k);h=c.ky(d,n.mn_1,n.nn_1,i.ml_1,i.nl_1,p)}for(var m=this.j11(h,n.mn_1,n.nn_1,_.pw_1,_.qw_1,t,l),b=i.hl_1.vl()&&this.d11(t).equals(ae()),y=b?11:i.hl_1.ax_1,C=i.qx()?om(this,m,_,w(a,e)-_.rw()|0,b,t):a4.qq(r3.tq(g7.k11(m,_.pw_1,_.qw_1,r3.sq(t),t.ek_1,t.dk_1),_.pw_1,_.qw_1,t),_.pw_1,_.qw_1,i.ul_1),B=0,I=w(a,e),q=new Int32Array(I);B<I;)q[B]=y,B=B+1|0;var x=q,A=0,M=_.qw_1;if(A<M)do{var j=A;A=A+1|0;var T=w(_.ow_1+j|0,a)+_.nw_1|0,R=w(j,_.pw_1),F=w(j+1|0,_.pw_1),S=C;l2(S,x,T,R,F)}while(A<M);var N=i.hl_1.vl()?i.nx(i.hl_1.gx(o,o,o,o,o,o,o,_)):i;return r3.rq(x,t.jm(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,N))},v(N4).j11=function(n,r,t,a,e,i,l){var u=l?a*5/(e*6):a/e,s=r/t,f,_,h,c;s>u?(_=t,f=x1(I0(t*u),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=x1(I0(r/u),1,t),h=0,c=(t-_|0)/2|0);var d=E5(i.gk_1)*255,g=E5(i.hk_1),k=E5(i.ik_1),p=new Int32Array(w(w(a,e),3)),m=0;if(m<e)do{var b=m;m=m+1|0;var y=x1(w(b,_)/e|0,0,_-1|0),C=y+1|0,B=w(b+1|0,_)/e|0,I=Math.max(C,B),q=e2(I,_),x=0;if(x<a)do{var A=x;x=x+1|0;for(var M=x1(w(A,f)/a|0,0,f-1|0),j=M+1|0,T=w(A+1|0,f)/a|0,R=Math.max(j,T),F=e2(R,f),S=new r1(0,0),N=new r1(0,0),G=new r1(0,0),U=0,z=(q-y|0)/6|0,X=Math.max(1,z),K=(F-M|0)/6|0,Y=Math.max(1,K),$=y;$<q;){for(var Z=M;Z<F;){var J=n[(w(c+$|0,r)+h|0)+Z|0],H=S,Q=J>>16&255;S=Y2(H,p0(Q));var e1=N,n1=J>>8&255;N=Y2(e1,p0(n1));var i1=G,L=J&255;G=Y2(i1,p0(L)),U=U+1|0,Z=Z+Y|0}$=$+X|0}var s1=(j4(S)/U-128)*g+128+d,t1=(j4(N)/U-128)*g+128+d,l1=(j4(G)/U-128)*g+128+d,h1=.299*s1+.587*t1+.114*l1;s1=h1+(s1-h1)*k,t1=h1+(t1-h1)*k,l1=h1+(l1-h1)*k;var v1=w(w(b,a)+A|0,3);p[v1]=x1(I0(s1),0,255),p[v1+1|0]=x1(I0(t1),0,255),p[v1+2|0]=x1(I0(l1),0,255)}while(x<a)}while(m<e);return p},v(N4).dn=function(n,r,t,a,e){var i=a.jk_1,l=i.hl_1.vl()&&this.d11(a).equals(ae());if(!l&&!i.qx()&&e==null)return null;var u=i.hl_1.cx_1,s=u??(i.hl_1.vl()?i.hl_1.ex(r,t,r,t):new Z4(0,0,r,t)),f;if(l||e!=null){for(var _=0,h=w(r,t),c=Kr(h);_<h;){var d=_,g;l&&!s.sw(d%r|0,d/r|0)?g=!0:g=(e==null?null:e[d])===!0,c[d]=g,_=_+1|0}f=c}else f=null;var k=f;if(!i.qx())return new y5(k,null,null);var p=d3.vz(i),m=w(r,t),b=Array(m),y=x0(),C=0,B=n.length-1|0;if(C<=B)do{var I=C;C=C+1|0;var q;(k==null?null:k[I])!==!0?q=!s.sw(I%r|0,I/r|0):q=!1,q&&(b[I]=H_(i,y,p,n[I]))}while(C<=B);var x=0,A=(t+15|0)/16|0;if(x<A)do{var M=x;x=x+1|0;var j=0,T=(r+15|0)/16|0;if(j<T)do{var R=j;j=j+1|0;var F=w(M,16),S=w(M,16)+16|0,N=Math.min(t,S);if(F<N)do{var G=F;F=F+1|0;var U=w(R,16),z=w(R,16)+16|0,X=Math.min(r,z);if(U<X)do{var K=U;U=U+1|0;var Y=w(G,r)+K|0,$;(k==null?null:k[Y])!==!0?$=b[Y]==null:$=!1,$&&(b[Y]=H_(i,y,p,n[Y]))}while(U<X)}while(F<N)}while(j<T)}while(x<A);return new y5(k,b,p)},v(N4).dl=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.dn(n,r,t,a,e):i.dn.call(this,n,r,t,a,e)},v(N4).fn=function(n,r,t){for(var a=n.ll_1,e=c0(D1(t,10),16),i=un(e),l=t.j();l.k();){var u=l.l(),s=E(new c3(u.pg_1,u.qg_1.eh_1),u.rg_1);i.r2(s.zb_1,s.ac_1)}for(var f=i,_=r.ep_1.u1(),h=V(),c=_.j();c.k();){var d=c.l();a.lx_1.r(d.l11_1)&&h.i(d)}for(var g=h,k=f.u1(),p=V(),m=k.j();m.k();){var b=m.l();a.lx_1.r(b.l11_1)&&p.i(b)}for(var y=Ur(K2(g,p)),C=V(),B=y.j();B.k();){var I=B.l(),q=W().zk_1.t1(I.m11_1),x;if(q==null)x=null;else{var A=r.gp(I.l11_1,I.m11_1),M=f.t1(I);x=new b5(I.l11_1,q,A,M??0)}var j=x;j==null||C.i(j)}for(var T=C,R=cm,F=new H3(R),S=dm(F),N=new H3(S),G=wm(N),U=new H3(G),z=R0(T,U),X=0,K=t.j();K.k();){var Y=K.l(),$=X;X=$+c0(Y.rg_1-Y.bh_1|0,0)|0}for(var Z=X,J=V(),H=z.j();H.k();){var Q=H.l();Q.yy_1>0&&J.i(Q)}for(var e1=S1(D1(J,10)),n1=J.j();n1.k();){var i1=n1.l(),L=i1.vy_1;e1.i(L)}for(var s1=Ur(e1),t1=V(),l1=z.j();l1.k();){var h1=l1.l();h1.vy_1.equals(Dt())&&t1.i(h1)}for(var v1=0,k1=t1.j();k1.k();){var E1=k1.l(),f1=v1,g1=r.fp_1.t1(E1.wy_1.eh_1),B1=g1??0;v1=f1+x1(E1.yy_1-(E1.xy_1-B1|0)|0,0,B1)|0}var c1=v1,p1=V();s1.o()>1&&p1.i("This build mixes "+d2(s1,", ",o,o,o,o,gm)+". Their shapes and shine differ, so choose a single stud style for a more even look."),c1>0&&p1.i(""+c1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.kl_1&&p1.i("Spare parts are included. Sets ship only a few of each, and not every set has them."),Z>0&&p1.i(""+Z+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var R1=p1.y3(),w1=0,L1=z.j();L1.k();){var j1=L1.l(),A1=w1;w1=A1+j1.yy_1|0}for(var m1=w1,d1=0,_1=z.j();_1.k();){var T1=_1.l(),Q1=d1;d1=Q1+T1.xy_1|0}for(var i0=d1,a0=0,n0=z.j();n0.k();){var V1=n0.l(),d0=a0;a0=d0+V1.zy()|0}for(var O1=a0,e0=0,H1=t.j();H1.k();){var J1=H1.l(),l0=e0;e0=l0+J1.wg_1}for(var u0=e0,s0=0,m0=t.j();m0.k();){var M0=m0.l(),v0=s0;s0=v0+M0.xg_1}for(var W0=s0,y0=0,g0=t.j();g0.k();){var w0=g0.l(),B0=y0;y0=B0+w0.ug_1*w0.bh_1}var C0=y0;return new U_(z,m1,i0,O1,u0,W0,C0,s1,c1,_m(this,n,f),R1)},v(N4).ki=function(n){if(n.xi_1==null)return n;for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,l;if(i<=0)l=null;else{var u=e.ug_1*i,s=e.vg_1*i;l=e.pu(o,o,i,o,o,o,o,u,s,o,o,o,0)}var f=l;f==null||t.i(f)}var _=t;return n.zu(o,o,o,o,o,o,o,o,o,_)};var I4;function YC(){return I4}function pm(n,r,t,a,e,i,l,u,s,f,_){var h=_.length,c=new Int32Array(w(h,a)),d=0,g=e.length-1|0;if(d<=g)do{var k=d;d=d+1|0;var p=w(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(d<=g);var m=0;if(m<h)do{var b=m;m=m+1|0;var y=1;if(y<a)do{var C=y;y=y+1|0;var B=w(b,a)+C|0;c[B]=c[B]+c[(w(b,a)+C|0)-1|0]|0}while(y<a)}while(m<h);for(var I=0,q=new Int32Array(h);I<h;){var x=I,A=l[x]/25|0;q[x]=Math.max(2,A),I=I+1|0}for(var M=q,j=0,T=r.length,R=new Int32Array(T);j<T;){var F=j;R[F]=w(r[F],16),j=j+1|0}for(var S=R,N=l.slice(),G=new Int32Array(h),U=new Int32Array(e.length),z=0,X=Array(h);z<h;){var K=z;X[K]=z2(W().zk_1,_[K]),z=z+1|0}var Y=X,$=0;if($<a)do{var Z=$;$=$+1|0;var J=0;if(J<t)do{var H=J;J=J+1|0;var Q=w(Z,t)+H|0,e1=x1((S[w(Q,3)]+8|0)>>4,0,255),n1=x1((S[w(Q,3)+1|0]+8|0)>>4,0,255),i1=x1((S[w(Q,3)+2|0]+8|0)>>4,0,255),L=N3(e1,n1,i1),s1=L[0]*32,t1=I0(s1),l1=L[1]*32,h1=I0(l1),v1=L[2]*32,k1=I0(v1),E1=-1,f1=2147483647,g1=-1,B1=2147483647,c1=0;if(c1<h)n:do{var p1=c1;if(c1=c1+1|0,N[p1]<=0)continue n;var R1=t1-u[p1]|0,w1=h1-s[p1]|0,L1=k1-f[p1]|0,j1=((w(R1,R1)+w(w1,w1)|0)+w(L1,L1)|0)+i[p1]|0;j1<B1&&(B1=j1,g1=p1),G[p1]<(c[w(p1,a)+Z|0]+M[p1]|0)&&j1<f1&&(f1=j1,E1=p1)}while(c1<h);var A1=E1>=0?E1:g1;U[Q]=A1,N[A1]=N[A1]-1|0,G[A1]=G[A1]+1|0;var m1=w(w(e1-Y[A1].oh_1|0,16),58)/100|0,d1=w(w(n1-Y[A1].ph_1|0,16),58)/100|0,_1=w(w(i1-Y[A1].qh_1|0,16),58)/100|0;d7(t,a,S,m1,d1,_1,H+1|0,Z,7),d7(t,a,S,m1,d1,_1,H-1|0,Z+1|0,3),d7(t,a,S,m1,d1,_1,H,Z+1|0,5),d7(t,a,S,m1,d1,_1,H+1|0,Z+1|0,1)}while(J<t)}while($<a);return U}function Mr(n,r,t,a,e,i,l,u){var s=n[l]-r[u]|0,f=t[l]-a[u]|0,_=e[l]-i[u]|0;return(w(s,s)+w(f,f)|0)+w(_,_)|0}function mm(n){return function(r){return n[r]}}function bm(n){return n}function c7(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return D;var f=w(w(u,n)+l|0,3);t[f]=x1(t[f]+(w(a,s)/16|0)|0,0,4080),t[f+1|0]=x1(t[f+1|0]+(w(e,s)/16|0)|0,0,4080),t[f+2|0]=x1(t[f+2|0]+(w(i,s)/16|0)|0,0,4080)}function d7(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return D;var f=w(w(u,n)+l|0,3);t[f]=x1(t[f]+(w(a,s)/16|0)|0,0,4080),t[f+1|0]=x1(t[f+1|0]+(w(e,s)/16|0)|0,0,4080),t[f+2|0]=x1(t[f+2|0]+(w(i,s)/16|0)|0,0,4080)}function w7(){this.xz_1=32}v(w7).yz=function(n,r,t,a,e,i){var l=w(r,t),u=a.length;if(!(u>0&&sc(e)>=l)){var s="Not enough pieces";throw b1(a1(s))}var f=new Int32Array(u),_=new Int32Array(u),h=new Int32Array(u),c=0;if(c<u)do{var d=c;c=c+1|0;var g=z2(W().zk_1,a[d]),k=N3(g.oh_1,g.ph_1,g.qh_1),p=k[0]*32;f[d]=I0(p);var m=k[1]*32;_[d]=I0(m);var b=k[2]*32;h[d]=I0(b)}while(c<u);var y=new Int32Array(l),C=new Int32Array(l),B=new Int32Array(l),I=0;if(I<l)do{var q=I;I=I+1|0;var x=N3(n[w(q,3)],n[w(q,3)+1|0],n[w(q,3)+2|0]),A=x[0]*32;y[q]=I0(A);var M=x[1]*32;C[q]=I0(M);var j=x[2]*32;B[q]=I0(j)}while(I<l);var T=new Int32Array(u),R=new Int32Array(l),F=new Int32Array(l),S=new Int32Array(u),N=0;if(N<48)do{var G=N;N=N+1|0,Sd(S,0);var U=0;if(U<l)do{var z=U;U=U+1|0;var X=-1,K=2147483647,Y=2147483647,$=0;if($<u)do{var Z=$;$=$+1|0;var J=Mr(y,f,C,_,B,h,z,Z)+T[Z]|0;J<K?(Y=K,K=J,X=Z):J<Y&&(Y=J)}while($<u);R[z]=X,F[z]=Y===2147483647?536870911:Y-K|0;var H=X;S[H]=S[H]+1|0}while(U<l);var Q=!1,e1=0;if(e1<u)r:do{var n1=e1;e1=e1+1|0;var i1=S[n1]-e[n1]|0;if(i1<=0)continue r;Q=!0;var L=new Int32Array(S[n1]),s1=0,t1=0;if(t1<l)do{var l1=t1;if(t1=t1+1|0,R[l1]===n1){var h1=s1;s1=h1+1|0,L[h1]=F[l1]}}while(t1<l);Ld(L),T[n1]=e2((T[n1]+e2(L[i1-1|0],16777216)|0)+1|0,268435456)}while(e1<u)}while(Q&&N<48);var v1=0;if(v1<u)n:do{var k1=v1;if(v1=v1+1|0,S[k1]<=e[k1])continue n;var E1=P4(0,l),f1=V(),g1=E1.v_1,B1=E1.w_1;if(g1<=B1)do{var c1=g1;g1=g1+1|0,R[c1]===k1&&f1.i(c1)}while(c1!==B1);var p1=f1,R1=mm(F),w1=R0(p1,Oa([R1,bm])),L1=w1.j();r:for(;L1.k();){var j1=L1.l();if(S[k1]<=e[k1])break r;var A1=-1,m1=2147483647,d1=0;if(d1<u)do{var _1=d1;if(d1=d1+1|0,_1!==k1&&S[_1]<e[_1]){var T1=Mr(y,f,C,_,B,h,j1,_1);T1<m1&&(m1=T1,A1=_1)}}while(d1<u);R[j1]=A1,S[k1]=S[k1]-1|0;var Q1=A1;S[Q1]=S[Q1]+1|0}}while(v1<u);if(i)return pm(this,n,r,t,R,T,e,f,_,h,a);var i0=0;if(i0<2)do{var a0=i0;i0=i0+1|0;var n0=0;if(n0<l)do{var V1=n0;n0=n0+1|0;var d0=Mr(y,f,C,_,B,h,V1,R[V1]),O1=R[V1],e0=d0,H1=0;if(H1<u)do{var J1=H1;if(H1=H1+1|0,S[J1]<e[J1]){var l0=Mr(y,f,C,_,B,h,V1,J1);l0<e0&&(e0=l0,O1=J1)}}while(H1<u);if(O1!==R[V1]){var u0=R[V1];S[u0]=S[u0]-1|0;var s0=O1;S[s0]=S[s0]+1|0,R[V1]=O1}}while(n0<l)}while(i0<2);var m0=49734321,M0=w(l,6),v0=0;if(v0<M0)do{var W0=v0;v0=v0+1|0,m0=w(m0,1103515245)+12345|0;var y0=((m0>>>8|0)&1048575)%l|0;m0=w(m0,1103515245)+12345|0;var g0=((m0>>>8|0)&1048575)%l|0,w0=R[y0],B0=R[g0];w0!==B0&&(Mr(y,f,C,_,B,h,y0,B0)+Mr(y,f,C,_,B,h,g0,w0)|0)<(Mr(y,f,C,_,B,h,y0,w0)+Mr(y,f,C,_,B,h,g0,B0)|0)&&(R[y0]=B0,R[g0]=w0)}while(v0<M0);return R},v(w7).k11=function(n,r,t,a,e,i){for(var l=a.o(),u=new Int32Array(l),s=new Int32Array(l),f=new Int32Array(l),_=0,h=new Float64Array(l);_<l;){var c=_,d;if(!e.equals(r7()))d=0;else{var g;switch(a.n(c).hh_1.y1_1){case 0:g=0;break;case 1:g=4.8;break;case 2:g=14.5;break;default:Cn();break}d=g}h[c]=d,_=_+1|0}var k=h,p=0;if(p<l)do{var m=p;p=p+1|0;var b=N3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),y=b[0]*32;u[m]=I0(y);var C=b[1]*32;s[m]=I0(C);var B=b[2]*32;f[m]=I0(B)}while(p<l);for(var I=0,q=n.length,x=new Int32Array(q);I<q;){var A=I;x[A]=w(n[A],16),I=I+1|0}var M=x,j=new Int32Array(w(r,t)),T=0;if(T<t)do{var R=T;T=T+1|0;var F=0;if(F<r)n:do{var S=F;F=F+1|0;var N=w(R,r)+S|0,G=x1((M[w(N,3)]+8|0)>>4,0,255),U=x1((M[w(N,3)+1|0]+8|0)>>4,0,255),z=x1((M[w(N,3)+2|0]+8|0)>>4,0,255),X=N3(G,U,z),K=X[0]*32,Y=I0(K),$=X[1]*32,Z=I0($),J=X[2]*32,H=I0(J),Q=0,e1=17976931348623157e292,n1=0;if(n1<l)do{var i1=n1;n1=n1+1|0;var L=Y-u[i1]|0,s1=Z-s[i1]|0,t1=H-f[i1]|0,l1=(w(L,L)+w(s1,s1)|0)+w(t1,t1)|0,h1=Math.sqrt(l1)/32+k[i1];h1<e1&&(e1=h1,Q=i1)}while(n1<l);if(j[N]=a.n(Q).eh_1,!i)continue n;var v1=w(w(G-a.n(Q).oh_1|0,16),58)/100|0,k1=w(w(U-a.n(Q).ph_1|0,16),58)/100|0,E1=w(w(z-a.n(Q).qh_1|0,16),58)/100|0;c7(r,t,M,v1,k1,E1,S+1|0,R,7),c7(r,t,M,v1,k1,E1,S-1|0,R+1|0,3),c7(r,t,M,v1,k1,E1,S,R+1|0,5),c7(r,t,M,v1,k1,E1,S+1|0,R+1|0,1)}while(F<r)}while(T<t);return j};var g7;function QC(){return g7}function B5(){}v(B5).n11=function(){return d2(f0([`0 FILE 3811.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3811s01.dat
1 16 316 0 316 4 0 0 0 1 0 0 0 4 1-4disc.dat
1 16 -316 0 316 -4 0 0 0 1 0 0 0 4 1-4disc.dat
1 16 -316 0 -316 -4 0 0 0 1 0 0 0 -4 1-4disc.dat
1 16 316 0 -316 4 0 0 0 1 0 0 0 -4 1-4disc.dat
4 16 -316 0 316 -316 0 320 316 0 320 316 0 316
4 16 316 0 -316 316 0 -320 -316 0 -320 -316 0 -316
4 16 320 0 -316 -320 0 -316 -320 0 316 320 0 316
1 16 -240 0 240 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -240 0 80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -240 0 -80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -240 0 -240 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -80 0 240 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -80 0 80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -80 0 -80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -80 0 -240 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 80 0 240 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 80 0 80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 80 0 -80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 80 0 -240 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 240 0 240 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 240 0 80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 240 0 -80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 240 0 -240 1 0 0 0 1 0 0 0 1 stug8.dat
0 FILE 4186.dat
1 16 -320 0 320 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 0 0 320 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 320 0 320 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 -320 0 0 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 320 0 0 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 -320 0 -320 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 0 0 -320 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 320 0 -320 1 0 0 0 1 0 0 0 1 stug-16x16.dat
1 16 -476 2 0 0 952 0 -2 0 0 0 0 480 box4o8a.dat
4 16 -480 4 -476 -480 4 476 -476 4 480 -476 4 -480
4 16 476 4 -480 476 4 480 480 4 476 480 4 -476
1 16 476 4 476 4 0 0 0 -1 0 0 0 4 1-4chrd.dat
1 16 -476 4 476 -4 0 0 0 -1 0 0 0 4 1-4chrd.dat
1 16 476 4 -476 4 0 0 0 -1 0 0 0 -4 1-4chrd.dat
1 16 -476 4 -476 -4 0 0 0 -1 0 0 0 -4 1-4chrd.dat
1 16 480 2 0 0 -1 0 0 0 2 -476 0 0 rect2p.dat
1 16 -480 2 0 0 1 0 0 0 2 476 0 0 rect2p.dat
1 16 476 0 476 4 0 0 0 4 0 0 0 4 1-4cylo.dat
1 16 -476 0 476 -4 0 0 0 4 0 0 0 4 1-4cylo.dat
1 16 476 0 -476 4 0 0 0 4 0 0 0 -4 1-4cylo.dat
1 16 -476 0 -476 -4 0 0 0 4 0 0 0 -4 1-4cylo.dat
4 16 -480 0 476 -480 0 -476 -476 0 -480 -476 0 480
4 16 476 0 480 476 0 -480 480 0 -476 480 0 476
1 16 476 0 476 4 0 0 0 1 0 0 0 4 1-4chrd.dat
1 16 -476 0 476 -4 0 0 0 1 0 0 0 4 1-4chrd.dat
1 16 476 0 -476 4 0 0 0 1 0 0 0 -4 1-4chrd.dat
1 16 -476 0 -476 -4 0 0 0 1 0 0 0 -4 1-4chrd.dat
0 FILE 91405.dat
1 16 -80 0 80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 80 0 80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 80 0 -80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 -80 0 -80 1 0 0 0 1 0 0 0 1 stug8.dat
1 16 0 8 0 160 0 0 0 -8 0 0 0 -160 box5.dat
4 16 -156 8 156 -160 8 160 160 8 160 156 8 156
4 16 156 8 156 160 8 160 160 8 -160 156 8 -156
4 16 156 8 -156 160 8 -160 -160 8 -160 -156 8 -156
4 16 -156 8 -156 -160 8 -160 -160 8 160 -156 8 156
4 16 156 4 156 156 4 -156 -156 4 -156 -156 4 156
1 16 -138.5 6 138.5 0 -17.5 0 2 0 0 0 0 17.5 box2-5.dat
1 16 -156 6 100 0 -1 0 2 0 0 0 0 19 rect.dat
1 16 -156 6 60 0 -1 0 2 0 0 0 0 19 rect.dat
1 16 -156 6 20 0 -1 0 2 0 0 0 0 19 rect.dat
1 16 -156 6 -20 0 -1 0 2 0 0 0 0 19 rect.dat
1 16 -156 6 -60 0 -1 0 2 0 0 0 0 19 rect.dat
1 16 -156 6 -100 0 -1 0 2 0 0 0 0 19 rect.dat
1 16 -138.5 6 -138.5 0 0 -17.5 2 0 0 0 -17.5 0 box2-5.dat
1 16 -100 6 -156 0 0 -19 2 0 0 0 -1 0 rect.dat
1 16 -60 6 -156 0 0 -19 2 0 0 0 -1 0 rect.dat
1 16 -20 6 -156 0 0 -19 2 0 0 0 -1 0 rect.dat
1 16 20 6 -156 0 0 -19 2 0 0 0 -1 0 rect.dat
1 16 60 6 -156 0 0 -19 2 0 0 0 -1 0 rect.dat
1 16 100 6 -156 0 0 -19 2 0 0 0 -1 0 rect.dat
1 16 138.5 6 -138.5 0 17.5 0 2 0 0 0 0 -17.5 box2-5.dat
1 16 156 6 -100 0 1 0 2 0 0 0 0 -19 rect.dat
1 16 156 6 -60 0 1 0 2 0 0 0 0 -19 rect.dat
1 16 156 6 -20 0 1 0 2 0 0 0 0 -19 rect.dat
1 16 156 6 20 0 1 0 2 0 0 0 0 -19 rect.dat
1 16 156 6 60 0 1 0 2 0 0 0 0 -19 rect.dat
1 16 156 6 100 0 1 0 2 0 0 0 0 -19 rect.dat
1 16 138.5 6 138.5 0 0 17.5 2 0 0 0 17.5 0 box2-5.dat
1 16 100 6 156 0 0 19 2 0 0 0 1 0 rect.dat
1 16 60 6 156 0 0 19 2 0 0 0 1 0 rect.dat
1 16 20 6 156 0 0 19 2 0 0 0 1 0 rect.dat
1 16 -20 6 156 0 0 19 2 0 0 0 1 0 rect.dat
1 16 -60 6 156 0 0 19 2 0 0 0 1 0 rect.dat
1 16 -100 6 156 0 0 19 2 0 0 0 1 0 rect.dat
1 16 -120 4 140 0 0 -1 0 -1 0 1 0 0 s/91405s01.dat
1 16 -80 4 140 0 0 -1 0 -1 0 1 0 0 s/91405s01.dat
1 16 -40 4 140 0 0 -1 0 -1 0 1 0 0 s/91405s01.dat
1 16 0 4 140 0 0 -1 0 -1 0 1 0 0 s/91405s01.dat
1 16 40 4 140 0 0 -1 0 -1 0 1 0 0 s/91405s01.dat
1 16 80 4 140 0 0 -1 0 -1 0 1 0 0 s/91405s01.dat
1 16 120 4 140 0 0 -1 0 -1 0 1 0 0 s/91405s01.dat
1 16 140 4 120 1 0 0 0 -1 0 0 0 1 s/91405s01.dat
1 16 140 4 80 1 0 0 0 -1 0 0 0 1 s/91405s01.dat
1 16 140 4 40 1 0 0 0 -1 0 0 0 1 s/91405s01.dat
1 16 140 4 0 1 0 0 0 -1 0 0 0 1 s/91405s01.dat
1 16 140 4 -40 1 0 0 0 -1 0 0 0 1 s/91405s01.dat
1 16 140 4 -80 1 0 0 0 -1 0 0 0 1 s/91405s01.dat
1 16 140 4 -120 1 0 0 0 -1 0 0 0 1 s/91405s01.dat
1 16 120 4 -140 0 0 1 0 -1 0 -1 0 0 s/91405s01.dat
1 16 80 4 -140 0 0 1 0 -1 0 -1 0 0 s/91405s01.dat
1 16 40 4 -140 0 0 1 0 -1 0 -1 0 0 s/91405s01.dat
1 16 0 4 -140 0 0 1 0 -1 0 -1 0 0 s/91405s01.dat
1 16 -40 4 -140 0 0 1 0 -1 0 -1 0 0 s/91405s01.dat
1 16 -80 4 -140 0 0 1 0 -1 0 -1 0 0 s/91405s01.dat
1 16 -120 4 -140 0 0 1 0 -1 0 -1 0 0 s/91405s01.dat
1 16 -140 4 -120 -1 0 0 0 -1 0 0 0 -1 s/91405s01.dat
1 16 -140 4 -80 -1 0 0 0 -1 0 0 0 -1 s/91405s01.dat
1 16 -140 4 -40 -1 0 0 0 -1 0 0 0 -1 s/91405s01.dat
1 16 -140 4 0 -1 0 0 0 -1 0 0 0 -1 s/91405s01.dat
1 16 -140 4 40 -1 0 0 0 -1 0 0 0 -1 s/91405s01.dat
1 16 -140 4 80 -1 0 0 0 -1 0 0 0 -1 s/91405s01.dat
1 16 -140 4 120 -1 0 0 0 -1 0 0 0 -1 s/91405s01.dat
1 16 -100 4 -120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -60 4 -120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -20 4 -120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 20 4 -120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 60 4 -120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 100 4 -120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -100 4 -80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -60 4 -80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -20 4 -80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 20 4 -80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 60 4 -80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 100 4 -80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -100 4 -40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -60 4 -40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -20 4 -40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 20 4 -40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 60 4 -40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 100 4 -40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -100 4 0 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -60 4 0 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -20 4 0 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 20 4 0 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 60 4 0 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 100 4 0 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -100 4 40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -60 4 40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -20 4 40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 20 4 40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 60 4 40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 100 4 40 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -100 4 80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -60 4 80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -20 4 80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 20 4 80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 60 4 80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 100 4 80 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -100 4 120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -60 4 120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 -20 4 120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 20 4 120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 60 4 120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 100 4 120 1 0 0 0 -1 0 0 0 1 s/91405s02.dat
1 16 120 4 -100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 120 4 -60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 120 4 -20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 120 4 20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 120 4 60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 120 4 100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 80 4 -100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 80 4 -60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 80 4 -20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 80 4 20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 80 4 60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 80 4 100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 40 4 -100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 40 4 -60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 40 4 -20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 40 4 20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 40 4 60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 40 4 100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 0 4 -100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 0 4 -60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 0 4 -20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 0 4 20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 0 4 60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 0 4 100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -40 4 -100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -40 4 -60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -40 4 -20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -40 4 20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -40 4 60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -40 4 100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -80 4 -100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -80 4 -60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -80 4 -20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -80 4 20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -80 4 60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -80 4 100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -120 4 -100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -120 4 -60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -120 4 -20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -120 4 20 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -120 4 60 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
1 16 -120 4 100 0 0 -1 0 -1 0 1 0 0 s/91405s02.dat
0 FILE 4282.dat
1 16 0 8 0 156 0 0 0 -4 0 0 0 16 box5.dat
4 16 160 8 20 156 8 16 -156 8 16 -160 8 20
4 16 160 8 -20 -160 8 -20 -156 8 -16 156 8 -16
4 16 160 8 20 160 8 -20 156 8 -16 156 8 16
4 16 -160 8 20 -156 8 16 -156 8 -16 -160 8 -20
1 16 0 8 0 160 0 0 0 -8 0 0 0 20 box5.dat
1 16 150 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 130 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 110 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 90 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -90 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -110 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -130 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -150 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 150 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 130 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 110 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 90 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -90 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -110 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -130 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -150 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 2445.dat
1 16 0 8 0 116 0 0 0 -4 0 0 0 16 box5.dat
4 16 120 8 20 116 8 16 -116 8 16 -120 8 20
4 16 120 8 -20 -120 8 -20 -116 8 -16 116 8 -16
4 16 120 8 20 120 8 -20 116 8 -16 116 8 16
4 16 -120 8 20 -116 8 16 -116 8 -16 -120 8 -20
1 16 0 8 0 120 0 0 0 -8 0 0 0 20 box5.dat
1 16 110 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 90 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -90 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -110 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 110 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 90 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -90 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -110 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3034.dat
1 16 0 8 0 76 0 0 0 -4 0 0 0 16 box5.dat
4 16 80 8 20 76 8 16 -76 8 16 -80 8 20
4 16 80 8 -20 -80 8 -20 -76 8 -16 76 8 -16
4 16 80 8 20 80 8 -20 76 8 -16 76 8 16
4 16 -80 8 20 -76 8 16 -76 8 -16 -80 8 -20
1 16 0 8 0 80 0 0 0 -8 0 0 0 20 box5.dat
1 16 70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3795.dat
1 16 0 8 0 56 0 0 0 -4 0 0 0 16 box5.dat
4 16 -60 8 20 -56 8 16 56 8 16 60 8 20
4 16 60 8 -20 56 8 -16 -56 8 -16 -60 8 -20
4 16 60 8 20 56 8 16 56 8 -16 60 8 -20
4 16 -60 8 -20 -56 8 -16 -56 8 16 -60 8 20
1 16 0 8 0 60 0 0 0 -8 0 0 0 20 box5.dat
1 16 50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3020.dat
1 16 0 8 0 36 0 0 0 -4 0 0 0 16 box5.dat
4 16 40 8 20 36 8 16 -36 8 16 -40 8 20
4 16 -40 8 -20 -36 8 -16 36 8 -16 40 8 -20
4 16 40 8 -20 36 8 -16 36 8 16 40 8 20
4 16 -40 8 20 -36 8 16 -36 8 -16 -40 8 -20
1 16 0 8 0 40 0 0 0 -8 0 0 0 20 box5.dat
1 16 30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 11212.dat
1 16 0 4 0 1 0 0 0 -1 0 0 0 1 stug4-2x2.dat
1 16 0 8 0 30 0 0 0 -8 0 0 0 30 box5.dat
1 16 0 8 0 26 0 0 0 -4 0 0 0 26 box5.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stug-3x3.dat
4 16 30 8 30 26 8 26 -26 8 26 -30 8 30
4 16 -30 8 -30 -26 8 -26 26 8 -26 30 8 -30
4 16 30 8 -30 26 8 -26 26 8 26 30 8 30
4 16 -30 8 30 -26 8 26 -26 8 -26 -30 8 -30
0 FILE 3008.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3008s01.dat
4 16 80 0 -10 -80 0 -10 -80 24 -10 80 24 -10
0 FILE 3009.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3009s01.dat
4 16 -60 0 -10 -60 24 -10 60 24 -10 60 0 -10
0 FILE 3010.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3010s01.dat
4 16 -40 24 -10 40 24 -10 40 0 -10 -40 0 -10
0 FILE 3004.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3004s01.dat
4 16 -20 24 -10 20 24 -10 20 0 -10 -20 0 -10
0 FILE 3005.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3005s01.dat
4 16 -10 24 -10 10 24 -10 10 0 -10 -10 0 -10
0 FILE 2357.dat
4 16 10 24 30 6 24 26 -6 24 26 -10 24 30
4 16 -10 24 30 -6 24 26 -6 24 -6 -10 24 -10
4 16 -10 24 -10 -6 24 -6 26 24 -6 30 24 -10
4 16 30 24 -10 26 24 -6 26 24 6 30 24 10
4 16 30 24 10 26 24 6 6 24 6 10 24 10
4 16 10 24 10 6 24 6 6 24 26 10 24 30
4 16 6 4 6 26 4 6 26 4 -6 -6 4 -6
4 16 6 4 26 6 4 6 -6 4 -6 -6 4 26
4 16 30 0 10 10 0 10 -10 0 -10 30 0 -10
4 16 -10 0 30 -10 0 -10 10 0 10 10 0 30
1 16 20 12 0 0 10 0 12 0 0 0 0 10 box2-5.dat
1 16 0 12 20 0 10 0 12 0 0 0 0 10 box2-5.dat
1 16 6.707 13.75 6.707 0 -2.464 0.707 -9.75 0 0 0 -2.464 -0.707 box3u2p.dat
2 24 6 23.5 7.414 6 23.5 6
2 24 6 23.5 6 7.414 23.5 6
3 16 4.95 23.5 3.535 3.535 23.5 4.95 6 23.5 6
3 16 4.95 23.5 3.535 6 23.5 6 7.414 23.5 6
3 16 3.535 23.5 4.95 6 23.5 7.414 6 23.5 6
1 16 10 12 10 0 -20 0 12 0 0 0 0 -20 box2-5.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 20 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 0 20 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 14 16 0 6 0 10 0 0 0 0 10 box2-5.dat
1 16 16 14 0 0 10 0 10 0 0 0 0 6 box2-5.dat
1 16 10 14 10 0 -16 0 10 0 0 0 0 -16 box2-5.dat
0 FILE 4162.dat
4 16 -80 0 -10 80 0 -10 80 0 10 -80 0 10
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/4162s01.dat
0 FILE 6636.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/6636s01.dat
4 16 60 0 -10 60 0 10 -60 0 10 -60 0 -10
0 FILE 2431.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/2431s01.dat
4 16 40 0 -10 40 0 10 -40 0 10 -40 0 -10
0 FILE 3069b.dat
4 16 20 0 -10 20 0 10 -20 0 10 -20 0 -10
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3069bs01.dat
0 FILE 3070b.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/3070bs01.dat
4 16 -10 0 10 -10 0 -10 10 0 -10 10 0 10
0 FILE 14719.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/14719s01.dat
4 16 30 0 10 10 0 10 -10 0 -10 30 0 -10
4 16 10 0 10 10 0 30 -10 0 30 -10 0 -10
0 FILE 3021.dat
1 16 0 8 0 26 0 0 0 -4 0 0 0 16 box5.dat
4 16 30 8 20 26 8 16 -26 8 16 -30 8 20
4 16 -30 8 -20 -26 8 -16 26 8 -16 30 8 -20
4 16 30 8 -20 26 8 -16 26 8 16 30 8 20
4 16 -30 8 20 -26 8 16 -26 8 -16 -30 8 -20
1 16 0 8 0 30 0 0 0 -8 0 0 0 20 box5.dat
1 16 20 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -20 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 20 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -20 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3022.dat
1 16 0 8 0 16 0 0 0 -4 0 0 0 16 box5.dat
4 16 20 8 20 16 8 16 -16 8 16 -20 8 20
4 16 -20 8 -20 -16 8 -16 16 8 -16 20 8 -20
4 16 20 8 -20 16 8 -16 16 8 16 20 8 20
4 16 -20 8 20 -16 8 16 -16 8 -16 -20 8 -20
1 16 0 8 0 20 0 0 0 -8 0 0 0 20 box5.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3460.dat
1 16 0 8 0 76 0 0 0 -4 0 0 0 6 box5.dat
4 16 80 8 10 76 8 6 -76 8 6 -80 8 10
4 16 -80 8 10 -76 8 6 -76 8 -6 -80 8 -10
4 16 -80 8 -10 -76 8 -6 76 8 -6 80 8 -10
4 16 80 8 -10 76 8 -6 76 8 6 80 8 10
1 16 0 8 0 80 0 0 0 -8 0 0 0 10 box5.dat
1 16 70 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3666.dat
1 16 0 8 0 56 0 0 0 -4 0 0 0 6 box5.dat
4 16 60 8 10 56 8 6 -56 8 6 -60 8 10
4 16 -60 8 10 -56 8 6 -56 8 -6 -60 8 -10
4 16 -60 8 -10 -56 8 -6 56 8 -6 60 8 -10
4 16 60 8 -10 56 8 -6 56 8 6 60 8 10
1 16 0 8 0 60 0 0 0 -8 0 0 0 10 box5.dat
1 16 50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3710.dat
1 16 0 8 0 36 0 0 0 -4 0 0 0 6 box5.dat
4 16 40 8 10 36 8 6 -36 8 6 -40 8 10
4 16 -40 8 10 -36 8 6 -36 8 -6 -40 8 -10
4 16 -40 8 -10 -36 8 -6 36 8 -6 40 8 -10
4 16 40 8 -10 36 8 -6 36 8 6 40 8 10
1 16 0 8 0 40 0 0 0 -8 0 0 0 10 box5.dat
1 16 30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3023.dat
1 16 0 8 0 16 0 0 0 -4 0 0 0 6 box5.dat
4 16 20 8 10 16 8 6 -16 8 6 -20 8 10
4 16 -20 8 10 -16 8 6 -16 8 -6 -20 8 -10
4 16 -20 8 -10 -16 8 -6 16 8 -6 20 8 -10
4 16 20 8 -10 16 8 -6 16 8 6 20 8 10
1 16 0 8 0 20 0 0 0 -8 0 0 0 10 box5.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3024.dat
1 16 0 8 0 6 0 0 0 -4 0 0 0 6 box5.dat
4 16 10 8 10 6 8 6 -6 8 6 -10 8 10
4 16 -10 8 10 -6 8 6 -6 8 -6 -10 8 -10
4 16 -10 8 -10 -6 8 -6 6 8 -6 10 8 -10
4 16 10 8 -10 6 8 -6 6 8 6 10 8 10
1 16 0 8 0 10 0 0 0 -8 0 0 0 10 box5.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 2420.dat
4 16 10 8 30 6 8 26 -6 8 26 -10 8 30
4 16 -10 8 30 -6 8 26 -6 8 -6 -10 8 -10
4 16 -10 8 -10 -6 8 -6 26 8 -6 30 8 -10
4 16 30 8 -10 26 8 -6 26 8 6 30 8 10
4 16 30 8 10 26 8 6 6 8 6 10 8 10
4 16 10 8 10 6 8 6 6 8 26 10 8 30
4 16 26 4 -6 -6 4 -6 6 4 6 26 4 6
4 16 6 4 26 6 4 6 -6 4 -6 -6 4 26
4 16 30 0 10 10 0 10 -10 0 -10 30 0 -10
4 16 10 0 10 10 0 30 -10 0 30 -10 0 -10
1 16 20 4 0 0 10 0 4 0 0 0 0 10 box2-5.dat
1 16 0 4 20 0 10 0 4 0 0 0 0 10 box2-5.dat
1 16 10 4 10 0 -20 0 4 0 0 0 0 -20 box2-5.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 20 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 0 20 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 6 16 0 6 0 2 0 0 0 0 10 box2-5.dat
1 16 16 6 0 0 10 0 2 0 0 0 0 6 box2-5.dat
1 16 10 6 10 0 -16 0 2 0 0 0 0 -16 box2-5.dat
0 FILE 3003.dat
1 16 0 24 0 16 0 0 0 -20 0 0 0 16 box5.dat
4 16 20 24 20 16 24 16 -16 24 16 -20 24 20
4 16 -20 24 20 -16 24 16 -16 24 -16 -20 24 -20
4 16 -20 24 -20 -16 24 -16 16 24 -16 20 24 -20
4 16 20 24 -20 16 24 -16 16 24 16 20 24 20
1 16 0 24 0 20 0 0 0 -24 0 0 0 20 box5.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3738.dat
1 16 0 0 0 80 0 0 0 8 0 0 0 20 box4.dat
1 16 0 4 0 76 0 0 0 4 0 0 0 16 box4.dat
1 16 60 4 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 40 4 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 20 4 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 0 4 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 -20 4 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 -40 4 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 -60 4 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 60 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 40 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 20 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 0 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 -20 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 -40 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 -60 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 60 0 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
1 16 40 0 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
1 16 20 0 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
1 16 0 0 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
1 16 -20 0 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
1 16 -40 0 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
1 16 -60 0 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
4 16 80 8 20 76 8 16 -76 8 16 -80 8 20
4 16 -80 8 20 -76 8 16 -76 8 -16 -80 8 -20
4 16 -80 8 -20 -76 8 -16 76 8 -16 80 8 -20
4 16 80 8 -20 76 8 -16 76 8 16 80 8 20
1 16 60 4 0 8 0 0 0 -1 0 0 0 8 4-4ndis.dat
1 16 40 4 0 8 0 0 0 -1 0 0 0 8 4-4ndis.dat
1 16 20 4 0 8 0 0 0 -1 0 0 0 8 4-4ndis.dat
1 16 0 4 0 8 0 0 0 -1 0 0 0 8 4-4ndis.dat
1 16 -20 4 0 8 0 0 0 -1 0 0 0 8 4-4ndis.dat
1 16 -40 4 0 8 0 0 0 -1 0 0 0 8 4-4ndis.dat
1 16 -60 4 0 8 0 0 0 -1 0 0 0 8 4-4ndis.dat
4 16 76 4 16 68 4 8 -68 4 8 -76 4 16
4 16 -76 4 16 -68 4 8 -68 4 -8 -76 4 -16
4 16 -76 4 -16 -68 4 -8 68 4 -8 76 4 -16
4 16 76 4 -16 68 4 -8 68 4 8 76 4 16
4 16 52 4 8 52 4 -8 48 4 -8 48 4 8
4 16 32 4 8 32 4 -8 28 4 -8 28 4 8
4 16 12 4 8 12 4 -8 8 4 -8 8 4 8
4 16 -8 4 8 -8 4 -8 -12 4 -8 -12 4 8
4 16 -28 4 8 -28 4 -8 -32 4 -8 -32 4 8
4 16 -48 4 8 -48 4 -8 -52 4 -8 -52 4 8
1 16 60 0 0 6 0 0 0 1 0 0 0 6 4-4ndis.dat
1 16 40 0 0 6 0 0 0 1 0 0 0 6 4-4ndis.dat
1 16 20 0 0 6 0 0 0 1 0 0 0 6 4-4ndis.dat
1 16 0 0 0 6 0 0 0 1 0 0 0 6 4-4ndis.dat
1 16 -20 0 0 6 0 0 0 1 0 0 0 6 4-4ndis.dat
1 16 -40 0 0 6 0 0 0 1 0 0 0 6 4-4ndis.dat
1 16 -60 0 0 6 0 0 0 1 0 0 0 6 4-4ndis.dat
4 16 80 0 -20 66 0 -6 -66 0 -6 -80 0 -20
4 16 -80 0 -20 -66 0 -6 -66 0 6 -80 0 20
4 16 -80 0 20 -66 0 6 66 0 6 80 0 20
4 16 80 0 20 66 0 6 66 0 -6 80 0 -20
4 16 54 0 -6 54 0 6 46 0 6 46 0 -6
4 16 34 0 -6 34 0 6 26 0 6 26 0 -6
4 16 14 0 -6 14 0 6 6 0 6 6 0 -6
4 16 -6 0 -6 -6 0 6 -14 0 6 -14 0 -6
4 16 -26 0 -6 -26 0 6 -34 0 6 -34 0 -6
4 16 -46 0 -6 -46 0 6 -54 0 6 -54 0 -6
1 16 70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -70 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE 3702.dat
1 16 -20 18 0 1 0 0 0 1 0 0 0 1 cylj4x8.dat
1 16 -40 18 0 1 0 0 0 1 0 0 0 1 cylj4x8.dat
1 16 -60 18 0 1 0 0 0 1 0 0 0 1 cylj4x8.dat
1 16 0 18 0 1 0 0 0 1 0 0 0 1 cylj4x8.dat
1 16 20 18 0 1 0 0 0 1 0 0 0 1 cylj4x8.dat
1 16 40 18 0 1 0 0 0 1 0 0 0 1 cylj4x8.dat
1 16 60 18 0 1 0 0 0 1 0 0 0 1 cylj4x8.dat
1 16 20 10 10 1 0 0 0 0 1 0 -1 0 peghole.dat
1 16 20 10 -10 1 0 0 0 0 1 0 1 0 peghole.dat
1 16 40 10 10 1 0 0 0 0 1 0 -1 0 peghole.dat
1 16 40 10 -10 1 0 0 0 0 1 0 1 0 peghole.dat
1 16 60 10 10 1 0 0 0 0 1 0 -1 0 peghole.dat
1 16 60 10 -10 1 0 0 0 0 1 0 1 0 peghole.dat
1 16 0 10 10 1 0 0 0 0 1 0 -1 0 peghole.dat
1 16 0 10 -10 1 0 0 0 0 1 0 1 0 peghole.dat
1 16 -20 10 10 1 0 0 0 0 1 0 -1 0 peghole.dat
1 16 -20 10 -10 1 0 0 0 0 1 0 1 0 peghole.dat
1 16 -40 10 10 1 0 0 0 0 1 0 -1 0 peghole.dat
1 16 -40 10 -10 1 0 0 0 0 1 0 1 0 peghole.dat
1 16 -60 10 10 1 0 0 0 0 1 0 -1 0 peghole.dat
1 16 -60 10 -10 1 0 0 0 0 1 0 1 0 peghole.dat
2 24 76 24 6 -76 24 6
2 24 76 24 -6 -76 24 -6
2 24 80 24 10 -80 24 10
2 24 80 24 -10 -80 24 -10
1 16 10 10 0 2 0 0 0 -6 0 0 0 6 box5-4a.dat
1 16 30 10 0 2 0 0 0 -6 0 0 0 6 box5-4a.dat
1 16 50 10 0 2 0 0 0 -6 0 0 0 6 box5-4a.dat
1 16 -10 10 0 2 0 0 0 -6 0 0 0 6 box5-4a.dat
1 16 -30 10 0 2 0 0 0 -6 0 0 0 6 box5-4a.dat
1 16 -50 10 0 2 0 0 0 -6 0 0 0 6 box5-4a.dat
1 16 72 14 0 0 0 4 0 -10 0 -6 0 0 box2-5.dat
1 16 -72 14 0 0 0 -4 0 -10 0 6 0 0 box2-5.dat
1 16 20 10 6 8 0 0 0 0 8 0 -12 0 2-4cyli.dat
1 16 40 10 6 8 0 0 0 0 8 0 -12 0 2-4cyli.dat
1 16 60 10 6 8 0 0 0 0 8 0 -12 0 2-4cyli.dat
1 16 0 10 6 8 0 0 0 0 8 0 -12 0 2-4cyli.dat
1 16 -20 10 6 8 0 0 0 0 8 0 -12 0 2-4cyli.dat
1 16 -40 10 6 8 0 0 0 0 8 0 -12 0 2-4cyli.dat
1 16 -60 10 6 8 0 0 0 0 8 0 -12 0 2-4cyli.dat
1 16 68 7 0 0 -1 0 -3 0 0 0 0 -6 rect2p.dat
1 16 -68 7 0 0 1 0 -3 0 0 0 0 6 rect2p.dat
1 16 20 10 6 8 0 0 0 0 8 0 1 0 2-4ndis.dat
1 16 20 10 -6 8 0 0 0 0 8 0 -1 0 2-4ndis.dat
1 16 40 10 6 8 0 0 0 0 8 0 1 0 2-4ndis.dat
1 16 40 10 -6 8 0 0 0 0 8 0 -1 0 2-4ndis.dat
1 16 60 10 6 8 0 0 0 0 8 0 1 0 2-4ndis.dat
1 16 60 10 -6 8 0 0 0 0 8 0 -1 0 2-4ndis.dat
1 16 0 10 6 8 0 0 0 0 8 0 1 0 2-4ndis.dat
1 16 0 10 -6 8 0 0 0 0 8 0 -1 0 2-4ndis.dat
1 16 -20 10 6 8 0 0 0 0 8 0 1 0 2-4ndis.dat
1 16 -20 10 -6 8 0 0 0 0 8 0 -1 0 2-4ndis.dat
1 16 -40 10 6 8 0 0 0 0 8 0 1 0 2-4ndis.dat
1 16 -40 10 -6 8 0 0 0 0 8 0 -1 0 2-4ndis.dat
1 16 -60 10 6 8 0 0 0 0 8 0 1 0 2-4ndis.dat
1 16 -60 10 -6 8 0 0 0 0 8 0 -1 0 2-4ndis.dat
4 16 12 18 6 12 10 6 8 10 6 8 18 6
4 16 12 18 -6 8 18 -6 8 10 -6 12 10 -6
4 16 32 18 6 32 10 6 28 10 6 28 18 6
4 16 32 18 -6 28 18 -6 28 10 -6 32 10 -6
4 16 52 18 6 52 10 6 48 10 6 48 18 6
4 16 52 18 -6 48 18 -6 48 10 -6 52 10 -6
4 16 -8 18 6 -8 10 6 -12 10 6 -12 18 6
4 16 -8 18 -6 -12 18 -6 -12 10 -6 -8 10 -6
4 16 -28 18 6 -28 10 6 -32 10 6 -32 18 6
4 16 -28 18 -6 -32 18 -6 -32 10 -6 -28 10 -6
4 16 -48 18 6 -48 10 6 -52 10 6 -52 18 6
4 16 -48 18 -6 -52 18 -6 -52 10 -6 -48 10 -6
4 16 76 24 6 76 4 6 68 4 6 68 18 6
4 16 76 24 -6 68 18 -6 68 4 -6 76 4 -6
4 16 -68 18 6 -68 4 6 -76 4 6 -76 24 6
4 16 -68 18 -6 -76 24 -6 -76 4 -6 -68 4 -6
4 16 76 24 6 68 18 6 -68 18 6 -76 24 6
4 16 76 24 -6 -76 24 -6 -68 18 -6 68 18 -6
4 16 80 24 10 76 24 6 -76 24 6 -80 24 10
4 16 80 24 -10 -80 24 -10 -76 24 -6 76 24 -6
4 16 80 24 10 80 24 -10 76 24 -6 76 24 6
4 16 -80 24 10 -76 24 6 -76 24 -6 -80 24 -10
1 16 20 10 8 6 0 0 0 0 6 0 -16 0 4-4cyli.dat
1 16 40 10 8 6 0 0 0 0 6 0 -16 0 4-4cyli.dat
1 16 60 10 8 6 0 0 0 0 6 0 -16 0 4-4cyli.dat
1 16 0 10 8 6 0 0 0 0 6 0 -16 0 4-4cyli.dat
1 16 -20 10 8 6 0 0 0 0 6 0 -16 0 4-4cyli.dat
1 16 -40 10 8 6 0 0 0 0 6 0 -16 0 4-4cyli.dat
1 16 -60 10 8 6 0 0 0 0 6 0 -16 0 4-4cyli.dat
1 16 20 10 6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 40 10 6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 0 10 6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 -20 10 6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 -40 10 6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 20 10 -6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 40 10 -6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 0 10 -6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 -20 10 -6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 -40 10 -6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 60 10 6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 60 10 -6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 -60 10 6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 -60 10 -6 8 0 0 0 0 8 0 -1 0 2-4edge.dat
1 16 0 24 0 0 0 -80 0 -24 0 -10 0 0 box3u2p.dat
1 16 20 10 10 8 0 0 0 0 8 0 -1 0 4-4ndis.dat
1 16 20 10 -10 8 0 0 0 0 8 0 1 0 4-4ndis.dat
1 16 40 10 10 8 0 0 0 0 8 0 -1 0 4-4ndis.dat
1 16 40 10 -10 8 0 0 0 0 8 0 1 0 4-4ndis.dat
1 16 60 10 10 8 0 0 0 0 8 0 -1 0 4-4ndis.dat
1 16 60 10 -10 8 0 0 0 0 8 0 1 0 4-4ndis.dat
1 16 0 10 10 8 0 0 0 0 8 0 -1 0 4-4ndis.dat
1 16 0 10 -10 8 0 0 0 0 8 0 1 0 4-4ndis.dat
1 16 -20 10 10 8 0 0 0 0 8 0 -1 0 4-4ndis.dat
1 16 -20 10 -10 8 0 0 0 0 8 0 1 0 4-4ndis.dat
1 16 -40 10 10 8 0 0 0 0 8 0 -1 0 4-4ndis.dat
1 16 -40 10 -10 8 0 0 0 0 8 0 1 0 4-4ndis.dat
1 16 -60 10 10 8 0 0 0 0 8 0 -1 0 4-4ndis.dat
1 16 -60 10 -10 8 0 0 0 0 8 0 1 0 4-4ndis.dat
4 16 12 18 10 8 18 10 8 2 10 12 2 10
4 16 12 18 -10 12 2 -10 8 2 -10 8 18 -10
4 16 32 18 10 28 18 10 28 2 10 32 2 10
4 16 32 18 -10 32 2 -10 28 2 -10 28 18 -10
4 16 52 18 10 48 18 10 48 2 10 52 2 10
4 16 52 18 -10 52 2 -10 48 2 -10 48 18 -10
`,`4 16 -8 18 10 -12 18 10 -12 2 10 -8 2 10
4 16 -8 18 -10 -8 2 -10 -12 2 -10 -12 18 -10
4 16 -28 18 10 -32 18 10 -32 2 10 -28 2 10
4 16 -28 18 -10 -28 2 -10 -32 2 -10 -32 18 -10
4 16 -48 18 10 -52 18 10 -52 2 10 -48 2 10
4 16 -48 18 -10 -48 2 -10 -52 2 -10 -52 18 -10
4 16 80 24 10 -80 24 10 -68 18 10 68 18 10
4 16 80 24 -10 68 18 -10 -68 18 -10 -80 24 -10
4 16 80 0 10 68 2 10 -68 2 10 -80 0 10
4 16 80 0 -10 -80 0 -10 -68 2 -10 68 2 -10
4 16 80 24 10 68 18 10 68 2 10 80 0 10
4 16 80 24 -10 80 0 -10 68 2 -10 68 18 -10
4 16 -80 24 10 -80 0 10 -68 2 10 -68 18 10
4 16 -80 24 -10 -68 18 -10 -68 2 -10 -80 0 -10
1 16 30 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
1 16 50 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
1 16 70 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
1 16 -30 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
1 16 -50 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
1 16 -70 0 0 1 0 0 0 1 0 0 0 1 stud2.dat
0 FILE 2780.dat
1 16 0 0 0 0 1 0 0 0 1 1 0 0 confric5.dat
1 16 0 0 0 0 -1 0 0 0 1 1 0 0 confric5.dat
0 FILE 6558.dat
1 16 -10 0 0 0 1 0 0 0 1 1 0 0 confric5.dat
1 16 10 0 0 0 -1 0 0 0 1 1 0 0 confric6.dat
1 16 -10 0 0 0 -1 0 0 0 1 1 0 0 confric8.dat
0 FILE 67139.dat
3 16 -6.293 -2.063 0.014 -6.293 -4.077 -11.404 -6.293 -2.063 -11.404
3 16 -6.293 -2.063 0.014 -6.293 -4.077 0.014 -6.293 -4.077 -11.404
3 16 -5.091 -2.063 3.713 -5.946 -4.077 1.863 -5.946 -2.063 1.863
3 16 -5.091 -2.063 3.713 -5.091 -4.077 3.713 -5.946 -4.077 1.863
3 16 -1.945 -2.063 5.999 -3.709 -4.077 5.104 -3.709 -2.063 5.104
3 16 -1.945 -2.063 5.999 -1.945 -4.077 5.999 -3.709 -4.077 5.104
3 16 0 -2.063 6.281 -1.945 -4.077 5.999 -1.945 -2.063 5.999
3 16 0 -2.063 6.281 0 -4.077 6.281 -1.945 -4.077 5.999
3 16 11.707 -4.077 12.096 -11.707 -4.077 12.096 0 -4.077 6.281
3 16 -11.707 -4.077 12.096 -3.709 -4.077 5.104 -1.945 -4.077 5.999
3 16 -11.707 -4.077 12.096 -5.946 -4.077 1.863 -5.091 -4.077 3.713
3 16 -6.293 -4.077 -11.404 -6.293 -4.077 0.014 -11.707 -4.077 12.096
3 16 -6.293 -2.063 -11.404 -7.803 -2.063 0.014 -6.293 -2.063 0.014
3 16 -6.293 -2.063 -11.404 -7.803 -2.063 -11.736 -7.803 -2.063 0.014
3 16 -5.091 -2.063 3.713 -7.477 -2.063 2.33 -6.642 -2.063 4.645
3 16 -5.091 -2.063 3.713 -5.946 -2.063 1.863 -7.477 -2.063 2.33
3 16 -3.709 -2.063 5.104 -2.99 -2.063 7.453 -1.945 -2.063 5.999
3 16 -3.709 -2.063 5.104 -5.007 -2.063 6.298 -2.99 -2.063 7.453
3 16 -1.945 -2.063 5.999 0 -2.063 7.873 0 -2.063 6.281
3 16 -1.945 -2.063 5.999 -2.99 -2.063 7.453 0 -2.063 7.873
3 16 -7.803 -0.05 -9.09 -8.794 0 0.014 -7.803 0 0.014
3 16 -7.803 -0.05 -9.09 -8.794 0 -11.902 -8.794 0 0.014
3 16 -7.312 0 2.307 -7.418 0 5.112 -6.313 0 4.6
3 16 -7.312 0 2.307 -8.36 0 2.563 -7.418 0 5.112
3 16 -4.842 0 6.275 -3.513 0 8.181 -2.99 0 7.453
3 16 -4.842 0 6.275 -5.656 0 6.895 -3.513 0 8.181
3 16 -2.99 0 7.453 0 0 8.81 0 0 7.873
3 16 -2.99 0 7.453 -3.513 0 8.181 0 0 8.81
3 16 -7.803 -2.063 0.014 -7.803 -0.05 -9.09 -7.803 0 0.014
3 16 -7.803 -2.063 0.014 -7.803 -2.063 -11.736 -7.803 -0.05 -9.09
3 16 -6.642 -2.063 4.645 -7.312 0 2.307 -6.313 0 4.6
3 16 -6.642 -2.063 4.645 -7.477 -2.063 2.33 -7.312 0 2.307
3 16 -2.99 -2.063 7.453 -4.842 0 6.275 -2.99 0 7.453
3 16 -2.99 -2.063 7.453 -5.007 -2.063 6.298 -4.842 0 6.275
3 16 0 -2.063 7.873 -2.99 0 7.453 0 0 7.873
3 16 0 -2.063 7.873 -2.99 -2.063 7.453 -2.99 0 7.453
3 16 -8.794 0 -11.902 -9.785 -0.805 0.014 -8.794 0 0.014
3 16 -8.794 0 -11.902 -9.785 -0.805 -12.069 -9.785 -0.805 0.014
3 16 -7.418 0 5.112 -9.243 -0.805 2.796 -8.194 -0.805 5.578
3 16 -7.418 0 5.112 -8.36 0 2.563 -9.243 -0.805 2.796
3 16 -5.656 0 6.895 -4.035 -0.805 8.908 -3.513 0 8.181
3 16 -5.656 0 6.895 -6.305 -0.805 7.491 -4.035 -0.805 8.908
3 16 -3.513 0 8.181 0 -0.805 9.747 0 0 8.81
3 16 -3.513 0 8.181 -4.035 -0.805 8.908 0 -0.805 9.747
3 16 -6.293 -2.063 -11.404 -6.293 -4.077 -11.404 -7.824 -2.063 -17.118
3 16 -7.824 -0.805 -17.118 -7.803 -2.063 -11.736 -7.824 -2.063 -17.118
3 16 -7.824 -0.805 -17.118 -7.803 -0.05 -9.09 -7.803 -2.063 -11.736
3 16 -6.293 -2.063 -11.404 -7.824 -2.063 -17.118 -7.803 -2.063 -11.736
3 16 -7.824 -0.805 -17.118 -7.824 -2.063 -17.118 -8.832 -0.805 -20.88
3 16 -9.785 -0.805 -12.069 -8.794 0 -11.902 -8.832 -0.805 -20.88
3 16 -8.794 0 -11.902 -7.824 -0.805 -17.118 -8.832 -0.805 -20.88
3 16 -8.794 0 -11.902 -7.803 -0.05 -9.09 -7.824 -0.805 -17.118
3 16 -7.418 0 5.112 -6.305 -0.805 7.491 -5.656 0 6.895
3 16 -7.418 0 5.112 -8.194 -0.805 5.578 -6.305 -0.805 7.491
3 16 -6.313 0 4.6 -5.656 0 6.895 -4.842 0 6.275
3 16 -6.313 0 4.6 -7.418 0 5.112 -5.656 0 6.895
3 16 -6.313 0 4.6 -5.007 -2.063 6.298 -6.642 -2.063 4.645
3 16 -6.313 0 4.6 -4.842 0 6.275 -5.007 -2.063 6.298
3 16 -5.091 -2.063 3.713 -5.007 -2.063 6.298 -3.709 -2.063 5.104
3 16 -5.091 -2.063 3.713 -6.642 -2.063 4.645 -5.007 -2.063 6.298
3 16 -3.709 -2.063 5.104 -5.091 -4.077 3.713 -5.091 -2.063 3.713
3 16 -3.709 -2.063 5.104 -3.709 -4.077 5.104 -5.091 -4.077 3.713
3 16 -8.794 0 0.014 -9.243 -0.805 2.796 -8.36 0 2.563
3 16 -8.794 0 0.014 -9.785 -0.805 0.014 -9.243 -0.805 2.796
3 16 -7.803 0 0.014 -8.36 0 2.563 -7.312 0 2.307
3 16 -7.803 0 0.014 -8.794 0 0.014 -8.36 0 2.563
3 16 -7.803 0 0.014 -7.477 -2.063 2.33 -7.803 -2.063 0.014
3 16 -7.803 0 0.014 -7.312 0 2.307 -7.477 -2.063 2.33
3 16 -6.293 -2.063 0.014 -7.477 -2.063 2.33 -5.946 -2.063 1.863
3 16 -6.293 -2.063 0.014 -7.803 -2.063 0.014 -7.477 -2.063 2.33
3 16 -5.946 -2.063 1.863 -6.293 -4.077 0.014 -6.293 -2.063 0.014
3 16 -5.946 -2.063 1.863 -5.946 -4.077 1.863 -6.293 -4.077 0.014
3 16 -5.091 -4.077 3.713 -3.709 -4.077 5.104 -11.707 -4.077 12.096
3 16 -6.293 -4.077 0.014 -5.946 -4.077 1.863 -11.707 -4.077 12.096
3 16 -11.707 -4.077 -28.179 -6.293 -4.077 -11.404 -11.707 -4.077 12.096
3 16 -11.784 -6.52 14.79 -10.801 -10.144 30.22 -10.801 -10.144 14.79
3 16 -11.784 -6.52 14.79 -11.784 -6.52 30.22 -10.801 -10.144 30.22
3 16 -12.615 -4.744 14.79 -11.784 -6.52 30.22 -11.784 -6.52 14.79
3 16 -12.615 -4.744 14.79 -12.615 -4.744 30.22 -11.784 -6.52 30.22
3 16 -12.281 -3.816 14.79 -12.615 -4.744 30.22 -12.615 -4.744 14.79
3 16 -12.281 -3.816 14.79 -12.281 -3.816 30.22 -12.615 -4.744 30.22
3 16 -11.333 -3.48 14.79 -12.281 -3.816 30.22 -12.281 -3.816 14.79
3 16 -11.333 -3.48 14.79 -11.333 -3.48 30.22 -12.281 -3.816 30.22
3 16 -10.801 -10.144 14.79 -11.784 -13.767 30.22 -11.784 -13.767 14.79
3 16 -10.801 -10.144 14.79 -10.801 -10.144 30.22 -11.784 -13.767 30.22
3 16 -11.784 -13.767 14.79 -12.615 -15.543 30.22 -12.615 -15.543 14.79
3 16 -11.784 -13.767 14.79 -11.784 -13.767 30.22 -12.615 -15.543 30.22
3 16 -12.615 -15.543 14.79 -12.281 -16.471 30.22 -12.281 -16.471 14.79
3 16 -12.615 -15.543 14.79 -12.615 -15.543 30.22 -12.281 -16.471 30.22
3 16 -12.281 -16.471 14.79 -11.333 -16.807 30.22 -11.333 -16.807 14.79
3 16 -12.281 -16.471 14.79 -12.281 -16.471 30.22 -11.333 -16.807 30.22
3 16 11.333 -16.807 14.79 12.615 -15.543 14.79 11.784 -13.767 14.79
3 16 11.333 -16.807 14.79 12.281 -16.471 14.79 12.615 -15.543 14.79
3 16 -40.275 -3.851 28.207 -43.418 -4.694 12.096 -40.275 -3.851 12.096
3 16 -40.275 -3.851 28.207 -43.418 -4.694 28.207 -43.418 -4.694 12.096
3 16 -43.418 -4.694 28.207 -45.721 -6.997 12.096 -43.418 -4.694 12.096
3 16 -43.418 -4.694 28.207 -45.721 -6.997 28.207 -45.721 -6.997 12.096
3 16 -45.721 -6.997 28.207 -46.564 -10.144 12.096 -45.721 -6.997 12.096
3 16 -45.721 -6.997 28.207 -46.564 -10.144 28.207 -46.564 -10.144 12.096
3 16 -33.978 -10.144 28.207 -34.821 -6.997 12.096 -33.978 -10.144 12.096
3 16 -33.978 -10.144 28.207 -34.821 -6.997 28.207 -34.821 -6.997 12.096
3 16 -34.821 -6.997 28.207 -37.125 -4.694 12.096 -34.821 -6.997 12.096
3 16 -34.821 -6.997 28.207 -37.125 -4.694 28.207 -37.125 -4.694 12.096
3 16 -37.125 -4.694 28.207 -40.275 -3.851 12.096 -37.125 -4.694 12.096
3 16 -37.125 -4.694 28.207 -40.275 -3.851 28.207 -40.275 -3.851 12.096
3 16 -48.711 -5.396 30.221 -50 -10.144 12.096 -50 -10.144 30.221
3 16 -43.418 -4.694 28.207 -40.275 -2.34 28.207 -44.173 -3.386 28.207
3 16 -43.418 -4.694 28.207 -40.275 -3.851 28.207 -40.275 -2.34 28.207
3 16 -45.721 -6.997 28.207 -44.173 -3.386 28.207 -47.029 -6.242 28.207
3 16 -45.721 -6.997 28.207 -43.418 -4.694 28.207 -44.173 -3.386 28.207
3 16 -46.564 -10.144 28.207 -47.029 -6.242 28.207 -48.075 -10.144 28.207
3 16 -46.564 -10.144 28.207 -45.721 -6.997 28.207 -47.029 -6.242 28.207
3 16 -48.075 -10.144 30.221 -47.029 -6.242 28.207 -47.029 -6.242 30.221
3 16 -48.075 -10.144 30.221 -48.075 -10.144 28.207 -47.029 -6.242 28.207
3 16 -44.173 -3.386 28.207 -47.029 -6.242 30.221 -47.029 -6.242 28.207
3 16 -44.173 -3.386 28.207 -44.173 -3.386 30.221 -47.029 -6.242 30.221
3 16 -44.173 -3.386 28.207 -40.275 -2.34 30.221 -44.173 -3.386 30.221
3 16 -44.173 -3.386 28.207 -40.275 -2.34 28.207 -40.275 -2.34 30.221
3 16 -34.821 -6.997 28.207 -32.468 -10.144 28.207 -33.513 -6.242 28.207
3 16 -34.821 -6.997 28.207 -33.978 -10.144 28.207 -32.468 -10.144 28.207
3 16 -37.125 -4.694 28.207 -33.513 -6.242 28.207 -36.37 -3.386 28.207
3 16 -37.125 -4.694 28.207 -34.821 -6.997 28.207 -33.513 -6.242 28.207
3 16 -40.275 -3.851 28.207 -36.37 -3.386 28.207 -40.275 -2.34 28.207
3 16 -40.275 -3.851 28.207 -37.125 -4.694 28.207 -36.37 -3.386 28.207
3 16 -33.513 -6.242 30.221 -32.468 -10.144 28.207 -32.468 -10.144 30.221
3 16 -33.513 -6.242 30.221 -33.513 -6.242 28.207 -32.468 -10.144 28.207
3 16 -40.275 -2.34 28.207 -36.37 -3.386 30.221 -40.275 -2.34 30.221
3 16 -40.275 -2.34 28.207 -36.37 -3.386 28.207 -36.37 -3.386 30.221
3 16 -36.37 -3.386 28.207 -33.513 -6.242 30.221 -36.37 -3.386 30.221
3 16 -36.37 -3.386 28.207 -33.513 -6.242 28.207 -33.513 -6.242 30.221
3 16 -48.711 -5.396 30.221 -48.075 -10.144 30.221 -47.029 -6.242 30.221
3 16 -48.711 -5.396 30.221 -50 -10.144 30.221 -48.075 -10.144 30.221
3 16 -47.029 -6.242 30.221 -45.258 -1.65 30.221 -48.711 -5.396 30.221
3 16 -47.029 -6.242 30.221 -44.173 -3.386 30.221 -45.258 -1.65 30.221
3 16 -44.173 -3.386 30.221 -40.275 -0.855 30.221 -45.258 -1.65 30.221
3 16 -44.173 -3.386 30.221 -40.275 -2.34 30.221 -40.275 -0.855 30.221
3 16 -36.37 -3.386 30.221 -40.275 -0.855 30.221 -40.275 -2.34 30.221
3 16 -36.37 -3.386 30.221 -34.451 -0.855 30.221 -40.275 -0.855 30.221
3 16 -48.711 -14.891 30.221 -50 -10.144 12.096 -48.711 -14.891 12.096
3 16 -48.711 -14.891 30.221 -50 -10.144 30.221 -50 -10.144 12.096
3 16 -45.258 -18.637 30.221 -48.711 -14.891 12.096 -45.258 -18.637 12.096
3 16 -45.258 -18.637 30.221 -48.711 -14.891 30.221 -48.711 -14.891 12.096
3 16 -45.258 -18.637 30.221 -40.275 -19.432 12.096 -40.275 -19.432 30.221
3 16 -45.258 -18.637 30.221 -45.258 -18.637 12.096 -40.275 -19.432 12.096
3 16 -43.418 -15.593 12.096 -40.275 -16.437 28.207 -40.275 -16.437 12.096
3 16 -43.418 -15.593 12.096 -43.418 -15.593 28.207 -40.275 -16.437 28.207
3 16 -45.721 -13.29 12.096 -43.418 -15.593 28.207 -43.418 -15.593 12.096
3 16 -45.721 -13.29 12.096 -45.721 -13.29 28.207 -43.418 -15.593 28.207
3 16 -46.564 -10.144 12.096 -45.721 -13.29 28.207 -45.721 -13.29 12.096
3 16 -46.564 -10.144 12.096 -46.564 -10.144 28.207 -45.721 -13.29 28.207
3 16 -34.821 -13.29 12.096 -33.978 -10.144 28.207 -33.978 -10.144 12.096
3 16 -34.821 -13.29 12.096 -34.821 -13.29 28.207 -33.978 -10.144 28.207
3 16 -37.125 -15.593 12.096 -34.821 -13.29 28.207 -34.821 -13.29 12.096
3 16 -37.125 -15.593 12.096 -37.125 -15.593 28.207 -34.821 -13.29 28.207
3 16 -40.275 -16.437 12.096 -37.125 -15.593 28.207 -37.125 -15.593 12.096
3 16 -40.275 -16.437 12.096 -40.275 -16.437 28.207 -37.125 -15.593 28.207
3 16 -40.275 -17.947 28.207 -43.418 -15.593 28.207 -44.173 -16.901 28.207
3 16 -40.275 -17.947 28.207 -40.275 -16.437 28.207 -43.418 -15.593 28.207
3 16 -44.173 -16.901 28.207 -45.721 -13.29 28.207 -47.029 -14.045 28.207
3 16 -44.173 -16.901 28.207 -43.418 -15.593 28.207 -45.721 -13.29 28.207
3 16 -47.029 -14.045 28.207 -46.564 -10.144 28.207 -48.075 -10.144 28.207
3 16 -47.029 -14.045 28.207 -45.721 -13.29 28.207 -46.564 -10.144 28.207
3 16 -47.029 -14.045 28.207 -48.075 -10.144 30.221 -47.029 -14.045 30.221
3 16 -47.029 -14.045 28.207 -48.075 -10.144 28.207 -48.075 -10.144 30.221
3 16 -47.029 -14.045 30.221 -44.173 -16.901 28.207 -47.029 -14.045 28.207
3 16 -47.029 -14.045 30.221 -44.173 -16.901 30.221 -44.173 -16.901 28.207
3 16 -40.275 -17.947 30.221 -44.173 -16.901 28.207 -44.173 -16.901 30.221
3 16 -40.275 -17.947 30.221 -40.275 -17.947 28.207 -44.173 -16.901 28.207
3 16 -32.468 -10.144 28.207 -34.821 -13.29 28.207 -33.513 -14.045 28.207
3 16 -32.468 -10.144 28.207 -33.978 -10.144 28.207 -34.821 -13.29 28.207
3 16 -33.513 -14.045 28.207 -37.125 -15.593 28.207 -36.37 -16.901 28.207
3 16 -33.513 -14.045 28.207 -34.821 -13.29 28.207 -37.125 -15.593 28.207
3 16 -36.37 -16.901 28.207 -40.275 -16.437 28.207 -40.275 -17.947 28.207
3 16 -36.37 -16.901 28.207 -37.125 -15.593 28.207 -40.275 -16.437 28.207
3 16 -32.468 -10.144 28.207 -33.513 -14.045 30.221 -32.468 -10.144 30.221
3 16 -32.468 -10.144 28.207 -33.513 -14.045 28.207 -33.513 -14.045 30.221
3 16 -36.37 -16.901 30.221 -40.275 -17.947 28.207 -40.275 -17.947 30.221
3 16 -36.37 -16.901 30.221 -36.37 -16.901 28.207 -40.275 -17.947 28.207
3 16 -33.513 -14.045 30.221 -36.37 -16.901 28.207 -36.37 -16.901 30.221
3 16 -33.513 -14.045 30.221 -33.513 -14.045 28.207 -36.37 -16.901 28.207
3 16 -40.275 -19.432 30.221 -34.451 -19.432 12.096 -34.451 -19.432 30.221
3 16 -40.275 -19.432 30.221 -40.275 -19.432 12.096 -34.451 -19.432 12.096
3 16 -48.075 -10.144 30.221 -48.711 -14.891 30.221 -47.029 -14.045 30.221
3 16 -48.075 -10.144 30.221 -50 -10.144 30.221 -48.711 -14.891 30.221
3 16 -47.029 -14.045 30.221 -45.258 -18.637 30.221 -44.173 -16.901 30.221
3 16 -47.029 -14.045 30.221 -48.711 -14.891 30.221 -45.258 -18.637 30.221
3 16 -44.173 -16.901 30.221 -40.275 -19.432 30.221 -40.275 -17.947 30.221
3 16 -44.173 -16.901 30.221 -45.258 -18.637 30.221 -40.275 -19.432 30.221
3 16 -36.37 -16.901 30.221 -40.275 -19.432 30.221 -34.451 -19.432 30.221
3 16 -36.37 -16.901 30.221 -40.275 -17.947 30.221 -40.275 -19.432 30.221
3 16 -20.143 -3.851 12.096 -17 -4.694 28.207 -20.143 -3.851 28.207
3 16 -20.143 -3.851 12.096 -17 -4.694 12.096 -17 -4.694 28.207
3 16 -14.697 -6.997 12.096 -13.854 -10.144 28.207 -14.697 -6.997 28.207
3 16 -14.697 -6.997 12.096 -13.854 -10.144 12.096 -13.854 -10.144 28.207
3 16 -26.44 -10.144 12.096 -25.597 -6.997 28.207 -26.44 -10.144 28.207
3 16 -26.44 -10.144 12.096 -25.597 -6.997 12.096 -25.597 -6.997 28.207
3 16 -25.597 -6.997 12.096 -23.293 -4.694 28.207 -25.597 -6.997 28.207
3 16 -25.597 -6.997 12.096 -23.293 -4.694 12.096 -23.293 -4.694 28.207
3 16 -23.293 -4.694 12.096 -20.143 -3.851 28.207 -23.293 -4.694 28.207
3 16 -23.293 -4.694 12.096 -20.143 -3.851 12.096 -20.143 -3.851 28.207
3 16 -20.143 -2.34 28.207 -17 -4.694 28.207 -16.245 -3.386 28.207
3 16 -20.143 -2.34 28.207 -20.143 -3.851 28.207 -17 -4.694 28.207
3 16 -13.389 -6.242 28.207 -13.854 -10.144 28.207 -12.344 -10.144 28.207
3 16 -13.389 -6.242 28.207 -14.697 -6.997 28.207 -13.854 -10.144 28.207
3 16 -20.143 -2.34 30.221 -16.245 -3.386 28.207 -16.245 -3.386 30.221
3 16 -20.143 -2.34 30.221 -20.143 -2.34 28.207 -16.245 -3.386 28.207
3 16 -27.95 -10.144 28.207 -25.597 -6.997 28.207 -26.905 -6.242 28.207
3 16 -27.95 -10.144 28.207 -26.44 -10.144 28.207 -25.597 -6.997 28.207
3 16 -26.905 -6.242 28.207 -23.293 -4.694 28.207 -24.048 -3.386 28.207
3 16 -26.905 -6.242 28.207 -25.597 -6.997 28.207 -23.293 -4.694 28.207
3 16 -24.048 -3.386 28.207 -20.143 -3.851 28.207 -20.143 -2.34 28.207
3 16 -24.048 -3.386 28.207 -23.293 -4.694 28.207 -20.143 -3.851 28.207
3 16 -27.95 -10.144 28.207 -26.905 -6.242 30.221 -27.95 -10.144 30.221
3 16 -27.95 -10.144 28.207 -26.905 -6.242 28.207 -26.905 -6.242 30.221
3 16 -24.048 -3.386 30.221 -20.143 -2.34 28.207 -20.143 -2.34 30.221
3 16 -24.048 -3.386 30.221 -24.048 -3.386 28.207 -20.143 -2.34 28.207
3 16 -26.905 -6.242 30.221 -24.048 -3.386 28.207 -24.048 -3.386 30.221
3 16 -26.905 -6.242 30.221 -26.905 -6.242 28.207 -24.048 -3.386 28.207
3 16 -24.048 -3.386 30.221 -34.451 -0.855 30.221 -36.37 -3.386 30.221
3 16 -24.048 -3.386 30.221 -25.967 -0.855 30.221 -34.451 -0.855 30.221
3 16 -16.245 -3.386 30.221 -20.143 -0.855 30.221 -20.143 -2.34 30.221
3 16 -16.245 -3.386 30.221 -15.16 -0.805 30.22 -20.143 -0.855 30.221
3 16 -20.143 -0.855 30.221 -24.048 -3.386 30.221 -20.143 -2.34 30.221
3 16 -20.143 -0.855 30.221 -25.967 -0.855 30.221 -24.048 -3.386 30.221
3 16 -17 -15.593 28.207 -20.143 -17.947 28.207 -16.245 -16.901 28.207
3 16 -17 -15.593 28.207 -20.143 -16.437 28.207 -20.143 -17.947 28.207
3 16 -13.854 -10.144 28.207 -13.389 -14.045 28.207 -12.344 -10.144 28.207
3 16 -13.854 -10.144 28.207 -14.697 -13.29 28.207 -13.389 -14.045 28.207
3 16 -16.245 -16.901 28.207 -20.143 -17.947 30.221 -16.245 -16.901 30.221
3 16 -16.245 -16.901 28.207 -20.143 -17.947 28.207 -20.143 -17.947 30.221
3 16 -25.597 -13.29 28.207 -27.95 -10.144 28.207 -26.905 -14.045 28.207
3 16 -25.597 -13.29 28.207 -26.44 -10.144 28.207 -27.95 -10.144 28.207
3 16 -23.293 -15.593 28.207 -26.905 -14.045 28.207 -24.048 -16.901 28.207
3 16 -23.293 -15.593 28.207 -25.597 -13.29 28.207 -26.905 -14.045 28.207
3 16 -20.143 -16.437 28.207 -24.048 -16.901 28.207 -20.143 -17.947 28.207
3 16 -20.143 -16.437 28.207 -23.293 -15.593 28.207 -24.048 -16.901 28.207
3 16 -26.905 -14.045 30.221 -27.95 -10.144 28.207 -27.95 -10.144 30.221
3 16 -26.905 -14.045 30.221 -26.905 -14.045 28.207 -27.95 -10.144 28.207
3 16 -20.143 -17.947 28.207 -24.048 -16.901 30.221 -20.143 -17.947 30.221
3 16 -20.143 -17.947 28.207 -24.048 -16.901 28.207 -24.048 -16.901 30.221
3 16 -24.048 -16.901 28.207 -26.905 -14.045 30.221 -24.048 -16.901 30.221
3 16 -24.048 -16.901 28.207 -26.905 -14.045 28.207 -26.905 -14.045 30.221
3 16 -27.95 -10.144 30.221 -33.513 -14.045 30.221 -26.905 -14.045 30.221
3 16 -27.95 -10.144 30.221 -32.468 -10.144 30.221 -33.513 -14.045 30.221
3 16 -24.048 -16.901 30.221 -33.513 -14.045 30.221 -36.37 -16.901 30.221
3 16 -24.048 -16.901 30.221 -26.905 -14.045 30.221 -33.513 -14.045 30.221
3 16 -16.245 -16.901 30.221 -20.143 -19.432 30.221 -13.433 -19.432 30.221
3 16 -16.245 -16.901 30.221 -20.143 -17.947 30.221 -20.143 -19.432 30.221
3 16 -24.048 -16.901 30.221 -20.143 -19.432 30.221 -20.143 -17.947 30.221
3 16 -24.048 -16.901 30.221 -25.967 -19.432 30.221 -20.143 -19.432 30.221
3 16 -20.143 -19.432 12.096 -13.433 -19.432 30.221 -20.143 -19.432 30.221
3 16 -20.143 -19.432 12.096 -13.433 -19.432 12.096 -13.433 -19.432 30.221
3 16 -34.451 -19.432 12.096 -25.967 -19.432 30.221 -34.451 -19.432 30.221
3 16 -34.451 -19.432 12.096 -25.967 -19.432 12.096 -25.967 -19.432 30.221
3 16 -17 -15.593 28.207 -20.143 -16.437 12.096 -20.143 -16.437 28.207
3 16 -17 -15.593 28.207 -17 -15.593 12.096 -20.143 -16.437 12.096
3 16 -13.854 -10.144 28.207 -14.697 -13.29 12.096 -14.697 -13.29 28.207
3 16 -13.854 -10.144 28.207 -13.854 -10.144 12.096 -14.697 -13.29 12.096
3 16 -25.597 -13.29 28.207 -26.44 -10.144 12.096 -26.44 -10.144 28.207
3 16 -25.597 -13.29 28.207 -25.597 -13.29 12.096 -26.44 -10.144 12.096
3 16 -23.293 -15.593 28.207 -25.597 -13.29 12.096 -25.597 -13.29 28.207
3 16 -23.293 -15.593 28.207 -23.293 -15.593 12.096 -25.597 -13.29 12.096
3 16 -20.143 -16.437 28.207 -23.293 -15.593 12.096 -23.293 -15.593 28.207
3 16 -20.143 -16.437 28.207 -20.143 -16.437 12.096 -23.293 -15.593 12.096
3 16 -25.967 -19.432 12.096 -20.143 -19.432 30.221 -25.967 -19.432 30.221
3 16 -25.967 -19.432 12.096 -20.143 -19.432 12.096 -20.143 -19.432 30.221
3 16 -33.513 -6.242 30.221 -24.048 -3.386 30.221 -36.37 -3.386 30.221
3 16 -33.513 -6.242 30.221 -26.905 -6.242 30.221 -24.048 -3.386 30.221
3 16 -33.513 -6.242 30.221 -27.95 -10.144 30.221 -26.905 -6.242 30.221
3 16 -33.513 -6.242 30.221 -32.468 -10.144 30.221 -27.95 -10.144 30.221
3 16 -34.451 -19.432 30.221 -24.048 -16.901 30.221 -36.37 -16.901 30.221
3 16 -34.451 -19.432 30.221 -25.967 -19.432 30.221 -24.048 -16.901 30.221
3 16 -23.293 -15.593 12.096 -34.451 -19.432 12.096 -37.125 -15.593 12.096
3 16 -23.293 -15.593 12.096 -25.967 -19.432 12.096 -34.451 -19.432 12.096
3 16 -34.821 -13.29 12.096 -26.44 -10.144 12.096 -25.597 -13.29 12.096
3 16 -34.821 -13.29 12.096 -33.978 -10.144 12.096 -26.44 -10.144 12.096
3 16 -34.821 -6.997 12.096 -26.44 -10.144 12.096 -33.978 -10.144 12.096
3 16 -34.821 -6.997 12.096 -25.597 -6.997 12.096 -26.44 -10.144 12.096
3 16 -37.125 -4.694 12.096 -25.597 -6.997 12.096 -34.821 -6.997 12.096
3 16 -37.125 -4.694 12.096 -23.293 -4.694 12.096 -25.597 -6.997 12.096
3 16 -37.125 -4.694 12.096 -40.275 -3.851 12.096 -40.275 -3.322 12.096
3 16 -47.239 -10.144 12.096 -48.711 -14.891 12.096 -50 -10.144 12.096
3 16 -48.711 -14.891 12.096 -46.564 -10.144 12.096 -45.721 -13.29 12.096
3 16 -46.564 -10.144 12.096 -48.711 -14.891 12.096 -47.239 -10.144 12.096
3 16 -43.418 -15.593 12.096 -48.711 -14.891 12.096 -45.721 -13.29 12.096
3 16 -43.418 -15.593 12.096 -45.258 -18.637 12.096 -48.711 -14.891 12.096
3 16 -43.418 -15.593 12.096 -40.275 -19.432 12.096 -45.258 -18.637 12.096
3 16 -43.418 -15.593 12.096 -40.275 -16.437 12.096 -40.275 -19.432 12.096
3 16 -37.125 -15.593 12.096 -40.275 -19.432 12.096 -40.275 -16.437 12.096
3 16 -37.125 -15.593 12.096 -34.451 -19.432 12.096 -40.275 -19.432 12.096
3 16 -20.143 -3.851 12.096 -40.275 -3.322 12.096 -13.433 -3.322 12.096
3 16 -23.293 -4.694 12.096 -40.275 -3.322 12.096 -20.143 -3.851 12.096
3 16 -13.433 -3.322 12.096 -17 -4.694 12.096 -20.143 -3.851 12.096
3 16 -13.854 -10.144 12.096 -13.433 -3.322 12.096 -13.433 -19.432 12.096
3 16 -13.854 -10.144 12.096 -14.697 -6.997 12.096 -13.433 -3.322 12.096
3 16 -20.143 -19.432 12.096 -17 -15.593 12.096 -13.433 -19.432 12.096
3 16 -20.143 -19.432 12.096 -20.143 -16.437 12.096 -17 -15.593 12.096
3 16 -20.143 -19.432 12.096 -23.293 -15.593 12.096 -20.143 -16.437 12.096
3 16 -20.143 -19.432 12.096 -25.967 -19.432 12.096 -23.293 -15.593 12.096
3 16 -13.389 -6.242 28.207 -17 -4.694 28.207 -14.697 -6.997 28.207
3 16 -13.389 -6.242 28.207 -16.245 -3.386 28.207 -17 -4.694 28.207
3 16 -14.697 -6.997 28.207 -17 -4.694 12.096 -14.697 -6.997 12.096
3 16 -14.697 -6.997 28.207 -17 -4.694 28.207 -17 -4.694 12.096
3 16 -16.245 -16.901 28.207 -14.697 -13.29 28.207 -17 -15.593 28.207
3 16 -16.245 -16.901 28.207 -13.389 -14.045 28.207 -14.697 -13.29 28.207
3 16 -17 -15.593 28.207 -14.697 -13.29 12.096 -17 -15.593 12.096
3 16 -17 -15.593 28.207 -14.697 -13.29 28.207 -14.697 -13.29 12.096
3 16 -17 -15.593 12.096 -14.697 -13.29 12.096 -13.433 -19.432 12.096
3 16 -48.711 -5.396 -30.193 -50 -10.144 -30.193 -50 -10.144 -12.069
3 16 -43.418 -4.694 -12.069 -40.275 -3.851 -28.18 -40.275 -3.851 -12.069
3 16 -43.418 -4.694 -12.069 -43.418 -4.694 -28.18 -40.275 -3.851 -28.18
3 16 -45.721 -6.997 -12.069 -43.418 -4.694 -28.18 -43.418 -4.694 -12.069
3 16 -45.721 -6.997 -12.069 -45.721 -6.997 -28.18 -43.418 -4.694 -28.18
3 16 -46.564 -10.144 -12.069 -45.721 -6.997 -28.18 -45.721 -6.997 -12.069
3 16 -46.564 -10.144 -12.069 -46.564 -10.144 -28.18 -45.721 -6.997 -28.18
3 16 -34.821 -6.997 -12.069 -33.978 -10.144 -28.18 -33.978 -10.144 -12.069
3 16 -34.821 -6.997 -12.069 -34.821 -6.997 -28.18 -33.978 -10.144 -28.18
3 16 -37.125 -4.694 -12.069 -34.821 -6.997 -28.18 -34.821 -6.997 -12.069
3 16 -37.125 -4.694 -12.069 -37.125 -4.694 -28.18 -34.821 -6.997 -28.18
3 16 -40.275 -3.851 -12.069 -37.125 -4.694 -28.18 -37.125 -4.694 -12.069
3 16 -40.275 -3.851 -12.069 -40.275 -3.851 -28.18 -37.125 -4.694 -28.18
3 16 -50 -10.144 -12.069 -48.711 -14.891 -30.193 -48.711 -14.891 -12.069
3 16 -50 -10.144 -12.069 -50 -10.144 -30.193 -48.711 -14.891 -30.193
3 16 -48.711 -14.891 -12.069 -45.258 -18.637 -30.193 -45.258 -18.637 -12.069
3 16 -48.711 -14.891 -12.069 -48.711 -14.891 -30.193 -45.258 -18.637 -30.193
3 16 -45.258 -18.637 -12.069 -40.275 -19.432 -30.193 -40.275 -19.432 -12.069
3 16 -45.258 -18.637 -12.069 -45.258 -18.637 -30.193 -40.275 -19.432 -30.193
3 16 -40.275 -19.432 -12.069 -34.451 -19.432 -30.193 -34.451 -19.432 -12.069
3 16 -40.275 -19.432 -12.069 -40.275 -19.432 -30.193 -34.451 -19.432 -30.193
3 16 -48.711 -5.396 -30.193 -48.075 -10.144 -30.193 -50 -10.144 -30.193
3 16 -48.711 -5.396 -30.193 -47.029 -6.242 -30.193 -48.075 -10.144 -30.193
3 16 -45.258 -1.65 -30.193 -47.029 -6.242 -30.193 -48.711 -5.396 -30.193
3 16 -45.258 -1.65 -30.193 -44.173 -3.386 -30.193 -47.029 -6.242 -30.193
3 16 -40.275 -0.855 -30.193 -44.173 -3.386 -30.193 -45.258 -1.65 -30.193
3 16 -40.275 -0.855 -30.193 -40.275 -2.34 -30.193 -44.173 -3.386 -30.193
3 16 -40.275 -2.34 -28.18 -43.418 -4.694 -28.18 -44.173 -3.386 -28.18
3 16 -40.275 -2.34 -28.18 -40.275 -3.851 -28.18 -43.418 -4.694 -28.18
3 16 -44.173 -3.386 -28.18 -45.721 -6.997 -28.18 -47.029 -6.242 -28.18
3 16 -44.173 -3.386 -28.18 -43.418 -4.694 -28.18 -45.721 -6.997 -28.18
3 16 -47.029 -6.242 -28.18 -46.564 -10.144 -28.18 -48.075 -10.144 -28.18
3 16 -47.029 -6.242 -28.18 -45.721 -6.997 -28.18 -46.564 -10.144 -28.18
3 16 -47.029 -6.242 -28.18 -48.075 -10.144 -30.193 -47.029 -6.242 -30.193
3 16 -47.029 -6.242 -28.18 -48.075 -10.144 -28.18 -48.075 -10.144 -30.193
3 16 -47.029 -6.242 -28.18 -44.173 -3.386 -30.193 -44.173 -3.386 -28.18
3 16 -47.029 -6.242 -28.18 -47.029 -6.242 -30.193 -44.173 -3.386 -30.193
3 16 -44.173 -3.386 -28.18 -40.275 -2.34 -30.193 -40.275 -2.34 -28.18
3 16 -44.173 -3.386 -28.18 -44.173 -3.386 -30.193 -40.275 -2.34 -30.193
3 16 -32.468 -10.144 -28.18 -34.821 -6.997 -28.18 -33.513 -6.242 -28.18
3 16 -32.468 -10.144 -28.18 -33.978 -10.144 -28.18 -34.821 -6.997 -28.18
3 16 -33.513 -6.242 -28.18 -37.125 -4.694 -28.18 -36.37 -3.386 -28.18
3 16 -33.513 -6.242 -28.18 -34.821 -6.997 -28.18 -37.125 -4.694 -28.18
3 16 -40.275 -2.34 -28.18 -37.125 -4.694 -28.18 -40.275 -3.851 -28.18
3 16 -40.275 -2.34 -28.18 -36.37 -3.386 -28.18 -37.125 -4.694 -28.18
3 16 -33.513 -6.242 -28.18 -32.468 -10.144 -30.193 -32.468 -10.144 -28.18
3 16 -33.513 -6.242 -28.18 -33.513 -6.242 -30.193 -32.468 -10.144 -30.193
3 16 -40.275 -2.34 -28.18 -36.37 -3.386 -30.193 -36.37 -3.386 -28.18
3 16 -40.275 -2.34 -28.18 -40.275 -2.34 -30.193 -36.37 -3.386 -30.193
3 16 -36.37 -3.386 -28.18 -33.513 -6.242 -30.193 -33.513 -6.242 -28.18
3 16 -36.37 -3.386 -28.18 -36.37 -3.386 -30.193 -33.513 -6.242 -30.193
3 16 -40.275 -0.855 -30.193 -36.37 -3.386 -30.193 -40.275 -2.34 -30.193
3 16 -40.275 -0.855 -30.193 -34.451 -0.855 -30.193 -36.37 -3.386 -30.193
3 16 -34.451 -19.432 -30.193 -25.967 -19.432 -12.069 -34.451 -19.432 -12.069
3 16 -34.451 -19.432 -30.193 -25.967 -19.432 -30.193 -25.967 -19.432 -12.069
3 16 -40.275 -16.437 -28.18 -43.418 -15.593 -12.069 -40.275 -16.437 -12.069
3 16 -40.275 -16.437 -28.18 -43.418 -15.593 -28.18 -43.418 -15.593 -12.069
3 16 -43.418 -15.593 -28.18 -45.721 -13.29 -12.069 -43.418 -15.593 -12.069
3 16 -43.418 -15.593 -28.18 -45.721 -13.29 -28.18 -45.721 -13.29 -12.069
3 16 -45.721 -13.29 -28.18 -46.564 -10.144 -12.069 -45.721 -13.29 -12.069
3 16 -45.721 -13.29 -28.18 -46.564 -10.144 -28.18 -46.564 -10.144 -12.069
3 16 -33.978 -10.144 -28.18 -34.821 -13.29 -12.069 -33.978 -10.144 -12.069
3 16 -33.978 -10.144 -28.18 -34.821 -13.29 -28.18 -34.821 -13.29 -12.069
3 16 -34.821 -13.29 -28.18 -37.125 -15.593 -12.069 -34.821 -13.29 -12.069
3 16 -34.821 -13.29 -28.18 -37.125 -15.593 -28.18 -37.125 -15.593 -12.069
3 16 -37.125 -15.593 -28.18 -40.275 -16.437 -12.069 -37.125 -15.593 -12.069
3 16 -37.125 -15.593 -28.18 -40.275 -16.437 -28.18 -40.275 -16.437 -12.069
3 16 -48.075 -10.144 -30.193 -48.711 -14.891 -30.193 -50 -10.144 -30.193
3 16 -48.075 -10.144 -30.193 -47.029 -14.045 -30.193 -48.711 -14.891 -30.193
3 16 -47.029 -14.045 -30.193 -45.258 -18.637 -30.193 -48.711 -14.891 -30.193
3 16 -47.029 -14.045 -30.193 -44.173 -16.901 -30.193 -45.258 -18.637 -30.193
3 16 -40.275 -19.432 -30.193 -44.173 -16.901 -30.193 -40.275 -17.947 -30.193
3 16 -40.275 -19.432 -30.193 -45.258 -18.637 -30.193 -44.173 -16.901 -30.193
3 16 -44.173 -16.901 -28.18 -40.275 -16.437 -28.18 -40.275 -17.947 -28.18
3 16 -44.173 -16.901 -28.18 -43.418 -15.593 -28.18 -40.275 -16.437 -28.18
3 16 -47.029 -14.045 -28.18 -43.418 -15.593 -28.18 -44.173 -16.901 -28.18
3 16 -47.029 -14.045 -28.18 -45.721 -13.29 -28.18 -43.418 -15.593 -28.18
3 16 -48.075 -10.144 -28.18 -45.721 -13.29 -28.18 -47.029 -14.045 -28.18
3 16 -48.075 -10.144 -28.18 -46.564 -10.144 -28.18 -45.721 -13.29 -28.18
3 16 -47.029 -14.045 -28.18 -48.075 -10.144 -30.193 -48.075 -10.144 -28.18
3 16 -47.029 -14.045 -28.18 -47.029 -14.045 -30.193 -48.075 -10.144 -30.193
3 16 -44.173 -16.901 -28.18 -47.029 -14.045 -30.193 -47.029 -14.045 -28.18
3 16 -44.173 -16.901 -28.18 -44.173 -16.901 -30.193 -47.029 -14.045 -30.193
3 16 -40.275 -17.947 -28.18 -44.173 -16.901 -30.193 -44.173 -16.901 -28.18
3 16 -40.275 -17.947 -28.18 -40.275 -17.947 -30.193 -44.173 -16.901 -30.193
3 16 -33.513 -14.045 -28.18 -33.978 -10.144 -28.18 -32.468 -10.144 -28.18
3 16 -33.513 -14.045 -28.18 -34.821 -13.29 -28.18 -33.978 -10.144 -28.18
3 16 -36.37 -16.901 -28.18 -34.821 -13.29 -28.18 -33.513 -14.045 -28.18
3 16 -36.37 -16.901 -28.18 -37.125 -15.593 -28.18 -34.821 -13.29 -28.18
3 16 -40.275 -17.947 -28.18 -37.125 -15.593 -28.18 -36.37 -16.901 -28.18
3 16 -40.275 -17.947 -28.18 -40.275 -16.437 -28.18 -37.125 -15.593 -28.18
3 16 -32.468 -10.144 -28.18 -33.513 -14.045 -30.193 -33.513 -14.045 -28.18
3 16 -32.468 -10.144 -28.18 -32.468 -10.144 -30.193 -33.513 -14.045 -30.193
3 16 -36.37 -16.901 -28.18 -40.275 -17.947 -30.193 -40.275 -17.947 -28.18
3 16 -36.37 -16.901 -28.18 -36.37 -16.901 -30.193 -40.275 -17.947 -30.193
3 16 -33.513 -14.045 -28.18 -36.37 -16.901 -30.193 -36.37 -16.901 -28.18
3 16 -33.513 -14.045 -28.18 -33.513 -14.045 -30.193 -36.37 -16.901 -30.193
3 16 -40.275 -19.432 -30.193 -36.37 -16.901 -30.193 -34.451 -19.432 -30.193
3 16 -40.275 -19.432 -30.193 -40.275 -17.947 -30.193 -36.37 -16.901 -30.193
3 16 -17 -4.694 -28.179 -20.143 -3.851 -12.069 -20.143 -3.851 -28.179
3 16 -17 -4.694 -28.179 -17 -4.694 -12.069 -20.143 -3.851 -12.069
3 16 -17 -4.694 -28.179 -14.697 -6.997 -12.069 -17 -4.694 -12.069
3 16 -17 -4.694 -28.179 -14.697 -6.997 -28.179 -14.697 -6.997 -12.069
3 16 -13.854 -10.144 -28.179 -14.697 -6.997 -12.069 -14.697 -6.997 -28.179
`,`3 16 -13.854 -10.144 -28.179 -13.854 -10.144 -12.069 -14.697 -6.997 -12.069
3 16 -25.597 -6.997 -28.179 -26.44 -10.144 -12.069 -26.44 -10.144 -28.179
3 16 -25.597 -6.997 -28.179 -25.597 -6.997 -12.069 -26.44 -10.144 -12.069
3 16 -23.293 -4.694 -28.179 -25.597 -6.997 -12.069 -25.597 -6.997 -28.179
3 16 -23.293 -4.694 -28.179 -23.293 -4.694 -12.069 -25.597 -6.997 -12.069
3 16 -20.143 -3.851 -28.179 -23.293 -4.694 -12.069 -23.293 -4.694 -28.179
3 16 -20.143 -3.851 -28.179 -20.143 -3.851 -12.069 -23.293 -4.694 -12.069
3 16 -17 -4.694 -28.179 -20.143 -2.34 -28.179 -16.245 -3.386 -28.179
3 16 -17 -4.694 -28.179 -20.143 -3.851 -28.179 -20.143 -2.34 -28.179
3 16 -14.697 -6.997 -28.179 -15.198 -4.077 -28.207 -11.707 -4.077 -28.179
3 16 -13.854 -10.144 -28.179 -14.697 -6.997 -28.179 -11.707 -4.077 -28.179
3 16 -15.198 -4.077 -28.207 -16.245 -3.386 -30.193 -15.198 -4.077 -30.221
3 16 -15.198 -4.077 -28.207 -16.245 -3.386 -28.179 -16.245 -3.386 -30.193
3 16 -16.245 -3.386 -28.179 -20.143 -2.34 -30.193 -16.245 -3.386 -30.193
3 16 -16.245 -3.386 -28.179 -20.143 -2.34 -28.179 -20.143 -2.34 -30.193
3 16 -25.597 -6.997 -28.179 -27.95 -10.144 -28.179 -26.905 -6.242 -28.179
3 16 -25.597 -6.997 -28.179 -26.44 -10.144 -28.179 -27.95 -10.144 -28.179
3 16 -23.293 -4.694 -28.179 -26.905 -6.242 -28.179 -24.048 -3.386 -28.179
3 16 -23.293 -4.694 -28.179 -25.597 -6.997 -28.179 -26.905 -6.242 -28.179
3 16 -20.143 -3.851 -28.179 -24.048 -3.386 -28.179 -20.143 -2.34 -28.179
3 16 -20.143 -3.851 -28.179 -23.293 -4.694 -28.179 -24.048 -3.386 -28.179
3 16 -26.905 -6.242 -30.193 -27.95 -10.144 -28.179 -27.95 -10.144 -30.193
3 16 -26.905 -6.242 -30.193 -26.905 -6.242 -28.179 -27.95 -10.144 -28.179
3 16 -20.143 -2.34 -28.179 -24.048 -3.386 -30.193 -20.143 -2.34 -30.193
3 16 -20.143 -2.34 -28.179 -24.048 -3.386 -28.179 -24.048 -3.386 -30.193
3 16 -24.048 -3.386 -28.179 -26.905 -6.242 -30.193 -24.048 -3.386 -30.193
3 16 -24.048 -3.386 -28.179 -26.905 -6.242 -28.179 -26.905 -6.242 -30.193
3 16 -20.143 -0.855 -30.193 -24.048 -3.386 -30.193 -25.967 -0.855 -30.193
3 16 -20.143 -0.855 -30.193 -20.143 -2.34 -30.193 -24.048 -3.386 -30.193
3 16 -24.048 -3.386 -30.193 -34.451 -0.855 -30.193 -25.967 -0.855 -30.193
3 16 -24.048 -3.386 -30.193 -36.37 -3.386 -30.193 -34.451 -0.855 -30.193
3 16 -15.196 -19.432 -30.193 -20.143 -19.432 -12.069 -20.143 -19.432 -30.193
3 16 -15.196 -19.432 -30.193 -13.433 -19.432 -12.069 -20.143 -19.432 -12.069
3 16 -20.143 -17.947 -28.179 -17 -15.593 -28.179 -16.245 -16.901 -28.179
3 16 -20.143 -17.947 -28.179 -20.143 -16.437 -28.179 -17 -15.593 -28.179
3 16 -15.198 -16.16 -28.179 -17 -15.593 -28.179 -14.697 -13.29 -28.179
3 16 -15.198 -16.16 -28.179 -16.245 -16.901 -28.179 -17 -15.593 -28.179
3 16 -14.697 -13.29 -28.179 -13.854 -10.144 -28.179 -11.707 -16.16 -28.179
3 16 -20.143 -17.947 -30.193 -16.245 -16.901 -28.179 -16.245 -16.901 -30.193
3 16 -20.143 -17.947 -30.193 -20.143 -17.947 -28.179 -16.245 -16.901 -28.179
3 16 -27.95 -10.144 -28.179 -25.597 -13.29 -28.179 -26.905 -14.045 -28.179
3 16 -27.95 -10.144 -28.179 -26.44 -10.144 -28.179 -25.597 -13.29 -28.179
3 16 -26.905 -14.045 -28.179 -23.293 -15.593 -28.179 -24.048 -16.901 -28.179
3 16 -26.905 -14.045 -28.179 -25.597 -13.29 -28.179 -23.293 -15.593 -28.179
3 16 -24.048 -16.901 -28.179 -20.143 -16.437 -28.179 -20.143 -17.947 -28.179
3 16 -24.048 -16.901 -28.179 -23.293 -15.593 -28.179 -20.143 -16.437 -28.179
3 16 -27.95 -10.144 -28.179 -26.905 -14.045 -30.193 -27.95 -10.144 -30.193
3 16 -27.95 -10.144 -28.179 -26.905 -14.045 -28.179 -26.905 -14.045 -30.193
3 16 -24.048 -16.901 -30.193 -20.143 -17.947 -28.179 -20.143 -17.947 -30.193
3 16 -24.048 -16.901 -30.193 -24.048 -16.901 -28.179 -20.143 -17.947 -28.179
3 16 -26.905 -14.045 -30.193 -24.048 -16.901 -28.179 -24.048 -16.901 -30.193
3 16 -26.905 -14.045 -30.193 -26.905 -14.045 -28.179 -24.048 -16.901 -28.179
3 16 -26.905 -14.045 -30.193 -32.468 -10.144 -30.193 -27.95 -10.144 -30.193
3 16 -26.905 -14.045 -30.193 -33.513 -14.045 -30.193 -32.468 -10.144 -30.193
3 16 -20.143 -19.432 -30.193 -25.967 -19.432 -12.069 -25.967 -19.432 -30.193
3 16 -20.143 -19.432 -30.193 -20.143 -19.432 -12.069 -25.967 -19.432 -12.069
3 16 -24.048 -16.901 -30.193 -33.513 -14.045 -30.193 -26.905 -14.045 -30.193
3 16 -24.048 -16.901 -30.193 -36.37 -16.901 -30.193 -33.513 -14.045 -30.193
3 16 -20.143 -16.437 -12.069 -17 -15.593 -28.179 -20.143 -16.437 -28.179
3 16 -20.143 -16.437 -12.069 -17 -15.593 -12.069 -17 -15.593 -28.179
3 16 -14.697 -13.29 -28.179 -17 -15.593 -12.069 -14.697 -13.29 -12.069
3 16 -14.697 -13.29 -28.179 -17 -15.593 -28.179 -17 -15.593 -12.069
3 16 -14.697 -13.29 -12.069 -13.854 -10.144 -28.179 -14.697 -13.29 -28.179
3 16 -14.697 -13.29 -12.069 -13.854 -10.144 -12.069 -13.854 -10.144 -28.179
3 16 -26.44 -10.144 -12.069 -25.597 -13.29 -28.179 -26.44 -10.144 -28.179
3 16 -26.44 -10.144 -12.069 -25.597 -13.29 -12.069 -25.597 -13.29 -28.179
3 16 -25.597 -13.29 -12.069 -23.293 -15.593 -28.179 -25.597 -13.29 -28.179
3 16 -25.597 -13.29 -12.069 -23.293 -15.593 -12.069 -23.293 -15.593 -28.179
3 16 -23.293 -15.593 -12.069 -20.143 -16.437 -28.179 -23.293 -15.593 -28.179
3 16 -23.293 -15.593 -12.069 -20.143 -16.437 -12.069 -20.143 -16.437 -28.179
3 16 -33.513 -6.242 -30.193 -24.048 -3.386 -30.193 -26.905 -6.242 -30.193
3 16 -33.513 -6.242 -30.193 -36.37 -3.386 -30.193 -24.048 -3.386 -30.193
3 16 -32.468 -10.144 -30.193 -26.905 -6.242 -30.193 -27.95 -10.144 -30.193
3 16 -32.468 -10.144 -30.193 -33.513 -6.242 -30.193 -26.905 -6.242 -30.193
3 16 -36.37 -16.901 -30.193 -25.967 -19.432 -30.193 -34.451 -19.432 -30.193
3 16 -36.37 -16.901 -30.193 -24.048 -16.901 -30.193 -25.967 -19.432 -30.193
3 16 -40.275 -2.063 -8.07 -37.024 -2.063 -5.624 -36.237 -2.063 -6.987
3 16 -40.275 -2.063 -8.07 -40.275 -2.063 -6.496 -37.024 -2.063 -5.624
3 16 -36.237 -2.063 -6.987 -34.641 -2.063 -3.241 -33.278 -2.063 -4.028
3 16 -36.237 -2.063 -6.987 -37.024 -2.063 -5.624 -34.641 -2.063 -3.241
3 16 -33.278 -2.063 -4.028 -33.769 -2.063 0.014 -32.195 -2.063 0.014
3 16 -33.278 -2.063 -4.028 -34.641 -2.063 -3.241 -33.769 -2.063 0.014
3 16 -32.195 -2.063 0.014 -33.318 -0.05 -4.005 -33.278 -2.063 -4.028
3 16 -32.195 -2.063 0.014 -32.242 -0.05 0.014 -33.318 -0.05 -4.005
3 16 -33.278 -2.063 -4.028 -36.26 -0.05 -6.946 -36.237 -2.063 -6.987
3 16 -33.278 -2.063 -4.028 -33.318 -0.05 -4.005 -36.26 -0.05 -6.946
3 16 -36.237 -2.063 -6.987 -40.275 -0.05 -8.023 -40.275 -2.063 -8.07
3 16 -36.237 -2.063 -6.987 -36.26 -0.05 -6.946 -40.275 -0.05 -8.023
3 16 -48.362 -2.063 0.014 -45.916 -2.063 -3.241 -47.279 -2.063 -4.028
3 16 -48.362 -2.063 0.014 -46.788 -2.063 0.014 -45.916 -2.063 -3.241
3 16 -47.279 -2.063 -4.028 -43.534 -2.063 -5.624 -44.321 -2.063 -6.987
3 16 -47.279 -2.063 -4.028 -45.916 -2.063 -3.241 -43.534 -2.063 -5.624
3 16 -44.321 -2.063 -6.987 -40.275 -2.063 -6.496 -40.275 -2.063 -8.07
3 16 -44.321 -2.063 -6.987 -43.534 -2.063 -5.624 -40.275 -2.063 -6.496
3 16 -47.279 -2.063 -4.028 -48.316 -0.05 0.014 -48.362 -2.063 0.014
3 16 -47.279 -2.063 -4.028 -47.239 -0.05 -4.005 -48.316 -0.05 0.014
3 16 -40.275 -2.063 -8.07 -44.297 -0.05 -6.946 -44.321 -2.063 -6.987
3 16 -40.275 -2.063 -8.07 -40.275 -0.05 -8.023 -44.297 -0.05 -6.946
3 16 -44.321 -2.063 -6.987 -47.239 -0.05 -4.005 -47.279 -2.063 -4.028
3 16 -44.321 -2.063 -6.987 -44.297 -0.05 -6.946 -47.239 -0.05 -4.005
3 16 -36.237 -2.063 7.014 -40.275 -2.063 6.524 -40.275 -2.063 8.097
3 16 -36.237 -2.063 7.014 -37.024 -2.063 5.651 -40.275 -2.063 6.524
3 16 -33.278 -2.063 4.056 -37.024 -2.063 5.651 -36.237 -2.063 7.014
3 16 -33.278 -2.063 4.056 -34.641 -2.063 3.269 -37.024 -2.063 5.651
3 16 -32.195 -2.063 0.014 -34.641 -2.063 3.269 -33.278 -2.063 4.056
3 16 -32.195 -2.063 0.014 -33.769 -2.063 0.014 -34.641 -2.063 3.269
3 16 -33.278 -2.063 4.056 -32.242 -0.05 0.014 -32.195 -2.063 0.014
3 16 -33.278 -2.063 4.056 -33.318 -0.05 4.032 -32.242 -0.05 0.014
3 16 -36.237 -2.063 7.014 -33.318 -0.05 4.032 -33.278 -2.063 4.056
3 16 -36.237 -2.063 7.014 -36.26 -0.05 6.974 -33.318 -0.05 4.032
3 16 -40.275 -2.063 8.097 -36.26 -0.05 6.974 -36.237 -2.063 7.014
3 16 -40.275 -2.063 8.097 -40.275 -0.05 8.051 -36.26 -0.05 6.974
3 16 -47.279 -2.063 4.056 -46.788 -2.063 0.014 -48.362 -2.063 0.014
3 16 -47.279 -2.063 4.056 -45.916 -2.063 3.269 -46.788 -2.063 0.014
3 16 -44.321 -2.063 7.014 -45.916 -2.063 3.269 -47.279 -2.063 4.056
3 16 -44.321 -2.063 7.014 -43.534 -2.063 5.651 -45.916 -2.063 3.269
3 16 -40.275 -2.063 8.097 -43.534 -2.063 5.651 -44.321 -2.063 7.014
3 16 -40.275 -2.063 8.097 -40.275 -2.063 6.524 -43.534 -2.063 5.651
3 16 -48.362 -2.063 0.014 -47.239 -0.05 4.032 -47.279 -2.063 4.056
3 16 -48.362 -2.063 0.014 -48.316 -0.05 0.014 -47.239 -0.05 4.032
3 16 -44.321 -2.063 7.014 -40.275 -0.05 8.051 -40.275 -2.063 8.097
3 16 -44.321 -2.063 7.014 -44.297 -0.05 6.974 -40.275 -0.05 8.051
3 16 -47.279 -2.063 4.056 -44.297 -0.05 6.974 -44.321 -2.063 7.014
3 16 -47.279 -2.063 4.056 -47.239 -0.05 4.032 -44.297 -0.05 6.974
3 16 -40.275 -18.174 6.524 -37.024 -2.063 5.651 -37.024 -18.174 5.652
3 16 -40.275 -18.174 6.524 -40.275 -2.063 6.524 -37.024 -2.063 5.651
3 16 -37.024 -18.174 5.652 -34.641 -2.063 3.269 -34.641 -18.174 3.269
3 16 -37.024 -18.174 5.652 -37.024 -2.063 5.651 -34.641 -2.063 3.269
3 16 -34.641 -18.174 3.269 -33.769 -2.063 0.014 -33.769 -18.174 0.014
3 16 -34.641 -18.174 3.269 -34.641 -2.063 3.269 -33.769 -2.063 0.014
3 16 -46.789 -18.174 0.014 -45.916 -2.063 3.269 -45.917 -18.174 3.269
3 16 -46.789 -18.174 0.014 -46.788 -2.063 0.014 -45.916 -2.063 3.269
3 16 -45.917 -18.174 3.269 -43.534 -2.063 5.651 -43.534 -18.174 5.652
3 16 -45.917 -18.174 3.269 -45.916 -2.063 3.269 -43.534 -2.063 5.651
3 16 -43.534 -18.174 5.652 -40.275 -2.063 6.524 -40.275 -18.174 6.524
3 16 -43.534 -18.174 5.652 -43.534 -2.063 5.651 -40.275 -2.063 6.524
3 16 -37.024 -18.174 -5.624 -40.275 -2.063 -6.496 -40.275 -18.174 -6.496
3 16 -37.024 -18.174 -5.624 -37.024 -2.063 -5.624 -40.275 -2.063 -6.496
3 16 -34.641 -18.174 -3.241 -37.024 -2.063 -5.624 -37.024 -18.174 -5.624
3 16 -34.641 -18.174 -3.241 -34.641 -2.063 -3.241 -37.024 -2.063 -5.624
3 16 -33.769 -18.174 0.014 -34.641 -2.063 -3.241 -34.641 -18.174 -3.241
3 16 -33.769 -18.174 0.014 -33.769 -2.063 0.014 -34.641 -2.063 -3.241
3 16 -45.917 -18.174 -3.241 -46.788 -2.063 0.014 -46.789 -18.174 0.014
3 16 -45.917 -18.174 -3.241 -45.916 -2.063 -3.241 -46.788 -2.063 0.014
3 16 -43.534 -18.174 -5.624 -45.916 -2.063 -3.241 -45.917 -18.174 -3.241
3 16 -43.534 -18.174 -5.624 -43.534 -2.063 -5.624 -45.916 -2.063 -3.241
3 16 -40.275 -18.174 -6.496 -43.534 -2.063 -5.624 -43.534 -18.174 -5.624
3 16 -40.275 -18.174 -6.496 -40.275 -2.063 -6.496 -43.534 -2.063 -5.624
3 16 -36.237 -18.174 -6.987 -40.275 -18.174 -6.496 -40.275 -18.174 -8.07
3 16 -36.237 -18.174 -6.987 -37.024 -18.174 -5.624 -40.275 -18.174 -6.496
3 16 -33.278 -18.174 -4.028 -37.024 -18.174 -5.624 -36.237 -18.174 -6.987
3 16 -33.278 -18.174 -4.028 -34.641 -18.174 -3.241 -37.024 -18.174 -5.624
3 16 -32.195 -18.174 0.014 -34.641 -18.174 -3.241 -33.278 -18.174 -4.028
3 16 -32.195 -18.174 0.014 -33.769 -18.174 0.014 -34.641 -18.174 -3.241
3 16 -33.278 -18.174 -4.028 -32.242 -20.187 0.014 -32.195 -18.174 0.014
3 16 -33.278 -18.174 -4.028 -33.319 -20.187 -4.005 -32.242 -20.187 0.014
3 16 -36.237 -18.174 -6.987 -33.319 -20.187 -4.005 -33.278 -18.174 -4.028
3 16 -36.237 -18.174 -6.987 -36.26 -20.187 -6.946 -33.319 -20.187 -4.005
3 16 -40.275 -18.174 -8.07 -36.26 -20.187 -6.946 -36.237 -18.174 -6.987
3 16 -40.275 -18.174 -8.07 -40.275 -20.187 -8.023 -36.26 -20.187 -6.946
3 16 -47.279 -18.174 -4.028 -46.789 -18.174 0.014 -48.362 -18.174 0.014
3 16 -47.279 -18.174 -4.028 -45.917 -18.174 -3.241 -46.789 -18.174 0.014
3 16 -44.321 -18.174 -6.987 -45.917 -18.174 -3.241 -47.279 -18.174 -4.028
3 16 -44.321 -18.174 -6.987 -43.534 -18.174 -5.624 -45.917 -18.174 -3.241
3 16 -40.275 -18.174 -8.07 -43.534 -18.174 -5.624 -44.321 -18.174 -6.987
3 16 -40.275 -18.174 -8.07 -40.275 -18.174 -6.496 -43.534 -18.174 -5.624
3 16 -48.362 -18.174 0.014 -47.239 -20.187 -4.005 -47.279 -18.174 -4.028
3 16 -48.362 -18.174 0.014 -48.315 -20.187 0.014 -47.239 -20.187 -4.005
3 16 -44.321 -18.174 -6.987 -40.275 -20.187 -8.023 -40.275 -18.174 -8.07
3 16 -44.321 -18.174 -6.987 -44.297 -20.187 -6.946 -40.275 -20.187 -8.023
3 16 -47.279 -18.174 -4.028 -44.297 -20.187 -6.946 -44.321 -18.174 -6.987
3 16 -47.279 -18.174 -4.028 -47.239 -20.187 -4.005 -44.297 -20.187 -6.946
3 16 -40.275 -18.174 8.097 -37.024 -18.174 5.652 -36.237 -18.174 7.014
3 16 -40.275 -18.174 8.097 -40.275 -18.174 6.524 -37.024 -18.174 5.652
3 16 -36.237 -18.174 7.014 -34.641 -18.174 3.269 -33.278 -18.174 4.056
3 16 -36.237 -18.174 7.014 -37.024 -18.174 5.652 -34.641 -18.174 3.269
3 16 -33.278 -18.174 4.056 -33.769 -18.174 0.014 -32.195 -18.174 0.014
3 16 -33.278 -18.174 4.056 -34.641 -18.174 3.269 -33.769 -18.174 0.014
3 16 -32.195 -18.174 0.014 -33.319 -20.187 4.032 -33.278 -18.174 4.056
3 16 -32.195 -18.174 0.014 -32.242 -20.187 0.014 -33.319 -20.187 4.032
3 16 -33.278 -18.174 4.056 -36.26 -20.187 6.974 -36.237 -18.174 7.014
3 16 -33.278 -18.174 4.056 -33.319 -20.187 4.032 -36.26 -20.187 6.974
3 16 -36.237 -18.174 7.014 -40.275 -20.187 8.05 -40.275 -18.174 8.097
3 16 -36.237 -18.174 7.014 -36.26 -20.187 6.974 -40.275 -20.187 8.05
3 16 -48.362 -18.174 0.014 -45.917 -18.174 3.269 -47.279 -18.174 4.056
3 16 -48.362 -18.174 0.014 -46.789 -18.174 0.014 -45.917 -18.174 3.269
3 16 -47.279 -18.174 4.056 -43.534 -18.174 5.652 -44.321 -18.174 7.014
3 16 -47.279 -18.174 4.056 -45.917 -18.174 3.269 -43.534 -18.174 5.652
3 16 -44.321 -18.174 7.014 -40.275 -18.174 6.524 -40.275 -18.174 8.097
3 16 -44.321 -18.174 7.014 -43.534 -18.174 5.652 -40.275 -18.174 6.524
3 16 -47.279 -18.174 4.056 -48.315 -20.187 0.014 -48.362 -18.174 0.014
3 16 -47.279 -18.174 4.056 -47.239 -20.187 4.032 -48.315 -20.187 0.014
3 16 -40.275 -18.174 8.097 -44.297 -20.187 6.974 -44.321 -18.174 7.014
3 16 -40.275 -18.174 8.097 -40.275 -20.187 8.05 -44.297 -20.187 6.974
3 16 -44.321 -18.174 7.014 -47.239 -20.187 4.032 -47.279 -18.174 4.056
3 16 -44.321 -18.174 7.014 -44.297 -20.187 6.974 -47.239 -20.187 4.032
3 16 -32.242 -0.05 0.014 -31.927 -0.05 -4.808 -33.318 -0.05 -4.005
3 16 -32.242 -0.05 0.014 -30.636 -0.05 0.014 -31.927 -0.05 -4.808
3 16 -33.318 -0.05 -4.005 -35.457 -0.05 -8.337 -36.26 -0.05 -6.946
3 16 -33.318 -0.05 -4.005 -31.927 -0.05 -4.808 -35.457 -0.05 -8.337
3 16 -36.26 -0.05 -6.946 -40.274 -0.05 -9.629 -40.275 -0.05 -8.023
3 16 -36.26 -0.05 -6.946 -35.457 -0.05 -8.337 -40.274 -0.05 -9.629
3 16 -47.239 -0.05 -4.005 -49.922 -0.05 0.014 -48.316 -0.05 0.014
3 16 -47.239 -0.05 -4.005 -48.63 -0.05 -4.808 -49.922 -0.05 0.014
3 16 -40.275 -0.05 -8.023 -45.1 -0.05 -8.337 -44.297 -0.05 -6.946
3 16 -40.275 -0.05 -8.023 -40.274 -0.05 -9.629 -45.1 -0.05 -8.337
3 16 -44.297 -0.05 -6.946 -48.63 -0.05 -4.808 -47.239 -0.05 -4.005
3 16 -44.297 -0.05 -6.946 -45.1 -0.05 -8.337 -48.63 -0.05 -4.808
3 16 -33.318 -0.05 4.032 -30.636 -0.05 0.014 -32.242 -0.05 0.014
3 16 -33.318 -0.05 4.032 -31.927 -0.05 4.835 -30.636 -0.05 0.014
3 16 -36.26 -0.05 6.974 -31.927 -0.05 4.835 -33.318 -0.05 4.032
3 16 -36.26 -0.05 6.974 -35.476 -0.05 8.365 -31.927 -0.05 4.835
3 16 -40.275 -0.05 8.051 -35.476 -0.05 8.365 -36.26 -0.05 6.974
3 16 -40.275 -0.05 8.051 -40.293 -0.05 9.657 -35.476 -0.05 8.365
3 16 -48.316 -0.05 0.014 -48.63 -0.05 4.835 -47.239 -0.05 4.032
3 16 -48.316 -0.05 0.014 -49.922 -0.05 0.014 -48.63 -0.05 4.835
3 16 -44.297 -0.05 6.974 -40.293 -0.05 9.657 -40.275 -0.05 8.051
3 16 -44.297 -0.05 6.974 -45.1 -0.05 8.365 -40.293 -0.05 9.657
3 16 -47.239 -0.05 4.032 -45.1 -0.05 8.365 -44.297 -0.05 6.974
3 16 -47.239 -0.05 4.032 -48.63 -0.05 4.835 -45.1 -0.05 8.365
3 16 -33.319 -20.187 -4.005 -30.636 -20.187 0.014 -32.242 -20.187 0.014
3 16 -33.319 -20.187 -4.005 -31.927 -20.187 -4.808 -30.636 -20.187 0.014
3 16 -36.26 -20.187 -6.946 -31.927 -20.187 -4.808 -33.319 -20.187 -4.005
3 16 -36.26 -20.187 -6.946 -35.457 -20.187 -8.337 -31.927 -20.187 -4.808
3 16 -40.275 -20.187 -8.023 -35.457 -20.187 -8.337 -36.26 -20.187 -6.946
3 16 -40.275 -20.187 -8.023 -40.274 -20.187 -9.629 -35.457 -20.187 -8.337
3 16 -48.315 -20.187 0.014 -48.63 -20.187 -4.808 -47.239 -20.187 -4.005
3 16 -48.315 -20.187 0.014 -50 -20.187 0.014 -48.63 -20.187 -4.808
3 16 -44.297 -20.187 -6.946 -40.274 -20.187 -9.629 -40.275 -20.187 -8.023
3 16 -44.297 -20.187 -6.946 -45.1 -20.187 -8.337 -40.274 -20.187 -9.629
3 16 -47.239 -20.187 -4.005 -45.1 -20.187 -8.337 -44.297 -20.187 -6.946
3 16 -47.239 -20.187 -4.005 -48.63 -20.187 -4.808 -45.1 -20.187 -8.337
3 16 -32.242 -20.187 0.014 -31.927 -20.187 4.835 -33.319 -20.187 4.032
3 16 -32.242 -20.187 0.014 -30.636 -20.187 0.014 -31.927 -20.187 4.835
3 16 -33.319 -20.187 4.032 -35.457 -20.187 8.365 -36.26 -20.187 6.974
3 16 -33.319 -20.187 4.032 -31.927 -20.187 4.835 -35.457 -20.187 8.365
3 16 -36.26 -20.187 6.974 -40.274 -20.187 9.657 -40.275 -20.187 8.05
3 16 -36.26 -20.187 6.974 -35.457 -20.187 8.365 -40.274 -20.187 9.657
3 16 -48.63 -20.187 4.835 -48.315 -20.187 0.014 -47.239 -20.187 4.032
3 16 -48.63 -20.187 4.835 -50 -20.187 0.014 -48.315 -20.187 0.014
3 16 -40.275 -20.187 8.05 -45.1 -20.187 8.365 -44.297 -20.187 6.974
3 16 -40.275 -20.187 8.05 -40.274 -20.187 9.657 -45.1 -20.187 8.365
3 16 -44.297 -20.187 6.974 -48.63 -20.187 4.835 -47.239 -20.187 4.032
3 16 -44.297 -20.187 6.974 -45.1 -20.187 8.365 -48.63 -20.187 4.835
3 16 -30.636 -3.314 0.014 -31.927 -20.187 -4.808 -31.927 -3.318 -4.808
3 16 -30.636 -3.314 0.014 -30.636 -20.187 0.014 -31.927 -20.187 -4.808
3 16 -31.917 -3.318 4.835 -30.636 -20.187 0.014 -30.636 -3.314 0.014
3 16 -31.917 -3.318 4.835 -31.927 -20.187 4.835 -30.636 -20.187 0.014
3 16 -35.467 -3.318 8.365 -31.927 -20.187 4.835 -31.917 -3.318 4.835
3 16 -35.467 -3.318 8.365 -35.457 -20.187 8.365 -31.927 -20.187 4.835
3 16 -40.274 -20.187 9.657 -35.467 -3.318 8.365 -40.284 -3.314 9.657
3 16 -40.274 -20.187 9.657 -35.457 -20.187 8.365 -35.467 -3.318 8.365
3 16 -43.599 -4.148 8.795 -40.274 -20.187 9.657 -40.284 -3.314 9.657
3 16 -45.109 -5.734 8.365 -40.274 -20.187 9.657 -43.599 -4.148 8.795
3 16 -45.1 -20.187 8.365 -40.274 -20.187 9.657 -45.109 -5.734 8.365
3 16 -47.261 -10.143 6.199 -48.63 -20.187 4.835 -45.1 -20.187 8.365
3 16 -47.261 -10.143 6.199 -48.63 -10.135 4.835 -48.63 -20.187 4.835
3 16 -50 -10.144 -12.069 -48.63 -10.127 -4.808 -50 -10.144 0.014
3 16 -40.274 -20.187 -9.629 -43.599 -4.148 -8.748 -40.274 -3.318 -9.629
3 16 -40.274 -20.187 -9.629 -45.1 -5.726 -8.337 -43.599 -4.148 -8.748
3 16 -45.1 -5.726 -8.337 -40.274 -20.187 -9.629 -45.1 -20.187 -8.337
3 16 -35.457 -3.318 -8.337 -40.274 -20.187 -9.629 -40.274 -3.318 -9.629
3 16 -35.457 -3.318 -8.337 -35.457 -20.187 -8.337 -40.274 -20.187 -9.629
3 16 -31.927 -3.318 -4.808 -35.457 -20.187 -8.337 -35.457 -3.318 -8.337
3 16 -31.927 -3.318 -4.808 -31.927 -20.187 -4.808 -35.457 -20.187 -8.337
3 16 -30.636 -0.855 0.014 -31.927 -0.05 -4.808 -30.636 -0.05 0.014
3 16 -30.636 -0.855 0.014 -31.927 -0.855 -4.808 -31.927 -0.05 -4.808
3 16 -35.457 -0.855 -8.337 -31.927 -0.05 -4.808 -31.927 -0.855 -4.808
3 16 -35.457 -0.855 -8.337 -35.457 -0.05 -8.337 -31.927 -0.05 -4.808
3 16 -40.274 -0.855 -9.629 -35.457 -0.05 -8.337 -35.457 -0.855 -8.337
3 16 -40.274 -0.855 -9.629 -40.274 -0.05 -9.629 -35.457 -0.05 -8.337
3 16 -45.1 -0.05 -8.337 -40.274 -0.855 -9.629 -45.258 -1.65 -8.337
3 16 -45.1 -0.05 -8.337 -40.274 -0.05 -9.629 -40.274 -0.855 -9.629
3 16 -45.258 -1.65 -8.337 -48.63 -0.05 -4.808 -45.1 -0.05 -8.337
3 16 -45.258 -1.65 -8.337 -48.711 -5.396 -4.808 -48.63 -0.05 -4.808
3 16 -30.636 -0.855 0.014 -31.927 -0.05 4.835 -31.927 -0.855 4.835
3 16 -30.636 -0.855 0.014 -30.636 -0.05 0.014 -31.927 -0.05 4.835
3 16 -31.927 -0.855 4.835 -35.476 -0.05 8.365 -35.476 -0.855 8.365
3 16 -31.927 -0.855 4.835 -31.927 -0.05 4.835 -35.476 -0.05 8.365
3 16 -35.476 -0.855 8.365 -40.293 -0.05 9.657 -40.292 -0.855 9.657
3 16 -35.476 -0.855 8.365 -35.476 -0.05 8.365 -40.293 -0.05 9.657
3 16 -45.258 -1.65 8.365 -48.63 -0.05 4.835 -48.711 -5.396 4.835
3 16 -45.258 -1.65 8.365 -45.1 -0.05 8.365 -48.63 -0.05 4.835
3 16 -40.292 -0.855 9.657 -45.1 -0.05 8.365 -45.258 -1.65 8.365
3 16 -40.292 -0.855 9.657 -40.293 -0.05 9.657 -45.1 -0.05 8.365
3 16 -37.125 -15.593 -12.069 -25.597 -13.29 -12.069 -34.821 -13.29 -12.069
3 16 -37.125 -15.593 -12.069 -23.293 -15.593 -12.069 -25.597 -13.29 -12.069
3 16 -34.821 -13.29 -12.069 -26.44 -10.144 -12.069 -33.978 -10.144 -12.069
3 16 -34.821 -13.29 -12.069 -25.597 -13.29 -12.069 -26.44 -10.144 -12.069
3 16 -33.978 -10.144 -12.069 -25.597 -6.997 -12.069 -34.821 -6.997 -12.069
3 16 -33.978 -10.144 -12.069 -26.44 -10.144 -12.069 -25.597 -6.997 -12.069
3 16 -40.275 -3.851 -12.069 -37.125 -4.694 -12.069 -40.275 -3.322 -12.069
3 16 -43.599 -4.148 -12.069 -40.275 -3.851 -12.069 -40.275 -3.322 -12.069
3 16 -43.599 -4.148 -12.069 -43.418 -4.694 -12.069 -40.275 -3.851 -12.069
3 16 -45.721 -6.997 -12.069 -43.599 -4.148 -12.069 -46.478 -7.172 -12.069
3 16 -45.721 -6.997 -12.069 -43.418 -4.694 -12.069 -43.599 -4.148 -12.069
3 16 -46.564 -10.144 -12.069 -46.478 -7.172 -12.069 -47.239 -10.144 -12.069
3 16 -46.564 -10.144 -12.069 -45.721 -6.997 -12.069 -46.478 -7.172 -12.069
3 16 -48.711 -14.891 -12.069 -47.239 -10.144 -12.069 -50 -10.144 -12.069
3 16 -46.564 -10.144 -12.069 -48.711 -14.891 -12.069 -45.721 -13.29 -12.069
3 16 -46.564 -10.144 -12.069 -47.239 -10.144 -12.069 -48.711 -14.891 -12.069
3 16 -43.418 -15.593 -12.069 -48.711 -14.891 -12.069 -45.258 -18.637 -12.069
3 16 -43.418 -15.593 -12.069 -45.721 -13.29 -12.069 -48.711 -14.891 -12.069
3 16 -40.275 -19.432 -12.069 -43.418 -15.593 -12.069 -45.258 -18.637 -12.069
3 16 -40.275 -19.432 -12.069 -40.275 -16.437 -12.069 -43.418 -15.593 -12.069
3 16 -37.125 -15.593 -12.069 -40.275 -19.432 -12.069 -34.451 -19.432 -12.069
3 16 -37.125 -15.593 -12.069 -40.275 -16.437 -12.069 -40.275 -19.432 -12.069
3 16 -17 -4.694 -12.069 -13.433 -3.322 -12.069 -20.143 -3.851 -12.069
3 16 -13.854 -10.144 -12.069 -14.697 -13.29 -12.069 -13.433 -19.432 -12.069
3 16 -20.143 -19.432 -12.069 -17 -15.593 -12.069 -20.143 -16.437 -12.069
3 16 -20.143 -19.432 -12.069 -13.433 -19.432 -12.069 -17 -15.593 -12.069
3 16 -23.293 -15.593 -12.069 -20.143 -19.432 -12.069 -20.143 -16.437 -12.069
3 16 -23.293 -15.593 -12.069 -25.967 -19.432 -12.069 -20.143 -19.432 -12.069
3 16 -40.275 -3.322 -12.069 -20.143 -3.851 -12.069 -13.433 -3.322 -12.069
3 16 -23.293 -4.694 -12.069 -20.143 -3.851 -12.069 -40.275 -3.322 -12.069
3 16 -15.198 -16.16 -30.193 -16.245 -16.901 -28.179 -15.198 -16.16 -28.179
3 16 -15.198 -16.16 -30.193 -16.245 -16.901 -30.193 -16.245 -16.901 -28.179
3 16 -15.198 -16.16 -30.193 -11.707 -16.16 -28.179 -11.327 -16.16 -30.193
3 16 -15.198 -16.16 -30.193 -15.198 -16.16 -28.179 -11.707 -16.16 -28.179
3 16 -11.707 -4.077 -28.179 -15.198 -4.077 -30.221 -11.327 -4.077 -30.193
3 16 -11.707 -4.077 -28.179 -15.198 -4.077 -28.207 -15.198 -4.077 -30.221
3 16 -11.327 -16.16 -30.193 -7.824 -18.173 -17.118 -11.327 -19.432 -30.193
3 16 -11.327 -16.16 -30.193 -6.293 -16.16 -11.404 -7.824 -18.173 -17.118
3 16 -6.293 -16.16 -11.404 -6.293 -18.173 0.014 -6.293 -18.173 -11.404
3 16 -6.293 -16.16 -11.404 -6.293 -16.16 0.014 -6.293 -18.173 0.014
3 16 -5.946 -16.16 1.863 -5.091 -18.173 3.713 -5.946 -18.173 1.863
3 16 -5.946 -16.16 1.863 -5.091 -16.16 3.713 -5.091 -18.173 3.713
3 16 -3.709 -16.16 5.104 -1.945 -18.173 5.999 -3.709 -18.173 5.104
3 16 -3.709 -16.16 5.104 -1.945 -16.16 5.999 -1.945 -18.173 5.999
3 16 -1.945 -16.16 5.999 0 -18.173 6.281 -1.945 -18.173 5.999
3 16 -1.945 -16.16 5.999 0 -16.16 6.281 0 -18.173 6.281
3 16 -11.707 -16.16 12.096 11.707 -4.077 12.096 11.707 -16.16 12.096
3 16 -11.707 -16.16 12.096 -11.707 -4.077 12.096 11.707 -4.077 12.096
3 16 -1.945 -16.16 5.999 -11.707 -16.16 12.096 0 -16.16 6.281
3 16 -3.709 -16.16 5.104 -11.707 -16.16 12.096 -1.945 -16.16 5.999
3 16 -5.946 -16.16 1.863 -11.707 -16.16 12.096 -5.091 -16.16 3.713
3 16 -6.293 -16.16 0.014 -6.293 -16.16 -11.404 -11.707 -16.16 12.096
3 16 -3.513 -20.237 8.181 0 -19.432 9.747 -4.035 -19.432 8.908
3 16 -3.513 -20.237 8.181 0 -20.237 8.81 0 -19.432 9.747
3 16 -4.035 -19.432 8.908 -5.656 -20.237 6.895 -3.513 -20.237 8.181
3 16 -4.035 -19.432 8.908 -6.305 -19.432 7.491 -5.656 -20.237 6.895
3 16 -9.243 -19.432 2.796 -7.418 -20.237 5.112 -8.194 -19.432 5.578
3 16 -9.243 -19.432 2.796 -8.36 -20.237 2.563 -7.418 -20.237 5.112
3 16 -8.794 -20.237 -11.902 -9.785 -19.432 0.014 -9.785 -19.432 -12.069
3 16 -8.794 -20.237 -11.902 -8.794 -20.237 0.014 -9.785 -19.432 0.014
3 16 -6.293 -18.173 -11.404 -7.803 -18.173 0.014 -7.803 -18.173 -11.736
3 16 -6.293 -18.173 -11.404 -6.293 -18.173 0.014 -7.803 -18.173 0.014
3 16 -7.477 -18.173 2.33 -5.091 -18.173 3.713 -6.642 -18.173 4.645
3 16 -7.477 -18.173 2.33 -5.946 -18.173 1.863 -5.091 -18.173 3.713
3 16 -3.709 -18.173 5.104 -2.99 -18.173 7.453 -5.007 -18.173 6.298
3 16 -3.709 -18.173 5.104 -1.945 -18.173 5.999 -2.99 -18.173 7.453
3 16 -1.945 -18.173 5.999 0 -18.173 7.873 -2.99 -18.173 7.453
3 16 -1.945 -18.173 5.999 0 -18.173 6.281 0 -18.173 7.873
3 16 -7.803 -20.187 -9.09 -8.794 -20.237 0.014 -8.794 -20.237 -11.902
3 16 -7.803 -20.187 -9.09 -7.803 -20.237 0.014 -8.794 -20.237 0.014
3 16 -7.312 -20.237 2.307 -7.418 -20.237 5.112 -8.36 -20.237 2.563
3 16 -7.312 -20.237 2.307 -6.313 -20.237 4.6 -7.418 -20.237 5.112
3 16 -4.842 -20.237 6.275 -3.513 -20.237 8.181 -5.656 -20.237 6.895
3 16 -4.842 -20.237 6.275 -2.99 -20.237 7.453 -3.513 -20.237 8.181
3 16 -2.99 -20.237 7.453 0 -20.237 8.81 -3.513 -20.237 8.181
3 16 -2.99 -20.237 7.453 0 -20.237 7.873 0 -20.237 8.81
3 16 -7.803 -20.187 -9.09 -7.803 -18.173 0.014 -7.803 -20.237 0.014
3 16 -7.803 -20.187 -9.09 -7.803 -18.173 -11.736 -7.803 -18.173 0.014
3 16 -7.312 -20.237 2.307 -6.642 -18.173 4.645 -6.313 -20.237 4.6
3 16 -7.312 -20.237 2.307 -7.477 -18.173 2.33 -6.642 -18.173 4.645
3 16 -4.842 -20.237 6.275 -2.99 -18.173 7.453 -2.99 -20.237 7.453
3 16 -4.842 -20.237 6.275 -5.007 -18.173 6.298 -2.99 -18.173 7.453
3 16 -2.99 -20.237 7.453 0 -18.173 7.873 0 -20.237 7.873
3 16 -2.99 -20.237 7.453 -2.99 -18.173 7.453 0 -18.173 7.873
3 16 -13.433 -3.322 -12.069 -35.457 -3.318 -8.337 -40.275 -3.322 -12.069
3 16 -35.457 -3.318 -8.337 -13.433 -3.322 -12.069 -31.927 -3.318 -4.808
3 16 -40.275 -3.851 12.096 -43.599 -4.148 12.096 -40.275 -3.322 12.096
3 16 -40.275 -3.851 12.096 -43.418 -4.694 12.096 -43.599 -4.148 12.096
3 16 -43.599 -4.148 12.096 -45.721 -6.997 12.096 -46.478 -7.172 12.096
3 16 -43.599 -4.148 12.096 -43.418 -4.694 12.096 -45.721 -6.997 12.096
3 16 -46.478 -7.172 12.096 -46.564 -10.144 12.096 -47.239 -10.144 12.096
3 16 -46.478 -7.172 12.096 -45.721 -6.997 12.096 -46.564 -10.144 12.096
3 16 -45.258 -1.65 -8.337 -48.711 -5.396 -30.193 -48.711 -5.396 -4.808
3 16 -45.258 -1.65 -8.337 -45.258 -1.65 -30.193 -48.711 -5.396 -30.193
3 16 -40.274 -0.855 -9.629 -45.258 -1.65 -30.193 -45.258 -1.65 -8.337
3 16 -40.274 -0.855 -9.629 -40.275 -0.855 -30.193 -45.258 -1.65 -30.193
3 16 -34.451 -0.855 -30.193 -40.274 -0.855 -9.629 -35.457 -0.855 -8.337
3 16 -34.451 -0.855 -30.193 -40.275 -0.855 -30.193 -40.274 -0.855 -9.629
3 16 -47.239 -10.144 -12.069 -46.342 -7.172 -6.986 -47.241 -10.16 -6.195
3 16 -47.239 -10.144 -12.069 -46.478 -7.172 -12.069 -46.342 -7.172 -6.986
3 16 -45.1 -5.726 -8.337 -46.342 -7.172 -6.986 -46.478 -7.172 -12.069
3 16 -35.457 -3.318 -8.337 -40.274 -3.318 -9.629 -40.275 -3.322 -12.069
3 16 -40.284 -3.314 9.657 -43.599 -4.148 12.096 -43.599 -4.148 8.795
3 16 -40.284 -3.314 9.657 -40.275 -3.322 12.096 -43.599 -4.148 12.096
3 16 -45.109 -5.734 8.365 -43.599 -4.148 8.795 -43.599 -4.148 12.096
3 16 -47.239 -10.144 12.096 -46.478 -7.172 6.985 -46.478 -7.172 12.096
3 16 -47.239 -10.144 12.096 -47.261 -10.143 6.199 -46.478 -7.172 6.985
3 16 -47.239 -10.144 -12.069 -48.63 -10.127 -4.808 -50 -10.144 -12.069
3 16 -45.1 -5.726 -8.337 -43.599 -4.148 -12.069 -43.599 -4.148 -8.748
3 16 -45.1 -5.726 -8.337 -46.478 -7.172 -12.069 -43.599 -4.148 -12.069
3 16 -40.274 -3.318 -9.629 -43.599 -4.148 -12.069 -40.275 -3.322 -12.069
3 16 -40.274 -3.318 -9.629 -43.599 -4.148 -8.748 -43.599 -4.148 -12.069
3 16 -40.284 -3.314 9.657 -35.467 -3.318 8.365 -40.275 -3.322 12.096
3 16 -46.478 -7.172 12.096 -45.109 -5.734 8.365 -43.599 -4.148 12.096
3 16 -46.478 -7.172 12.096 -46.478 -7.172 6.985 -45.109 -5.734 8.365
3 16 -45.1 -20.187 -8.337 -46.342 -7.172 -6.986 -45.1 -5.726 -8.337
3 16 -47.241 -10.16 -6.195 -46.342 -7.172 -6.986 -45.1 -20.187 -8.337
3 16 -48.63 -10.135 4.835 -47.261 -10.143 6.199 -47.239 -10.144 12.096
3 16 -46.478 -7.172 6.985 -45.1 -20.187 8.365 -45.109 -5.734 8.365
3 16 -47.261 -10.143 6.199 -45.1 -20.187 8.365 -46.478 -7.172 6.985
3 16 -48.711 -5.396 30.221 -48.711 -5.396 4.835 -50 -10.144 12.096
3 16 -45.258 -1.65 8.365 -48.711 -5.396 30.221 -45.258 -1.65 30.221
3 16 -45.258 -1.65 8.365 -48.711 -5.396 4.835 -48.711 -5.396 30.221
3 16 -40.292 -0.855 9.657 -45.258 -1.65 30.221 -40.275 -0.855 30.221
3 16 -40.292 -0.855 9.657 -45.258 -1.65 8.365 -45.258 -1.65 30.221
3 16 -34.451 -0.855 30.221 -40.292 -0.855 9.657 -40.275 -0.855 30.221
3 16 -34.451 -0.855 30.221 -35.476 -0.855 8.365 -40.292 -0.855 9.657
3 16 -35.476 -0.855 8.365 -25.967 -0.855 30.221 -31.927 -0.855 4.835
3 16 -35.476 -0.855 8.365 -34.451 -0.855 30.221 -25.967 -0.855 30.221
3 16 -25.967 -0.855 -30.193 -35.457 -0.855 -8.337 -31.927 -0.855 -4.808
3 16 -25.967 -0.855 -30.193 -34.451 -0.855 -30.193 -35.457 -0.855 -8.337
3 16 -13.389 -6.242 28.207 -16.245 -3.386 30.221 -16.245 -3.386 28.207
3 16 -13.389 -6.242 28.207 -13.389 -6.242 30.221 -16.245 -3.386 30.221
3 16 -12.344 -10.144 28.207 -13.389 -6.242 30.221 -13.389 -6.242 28.207
3 16 -12.344 -10.144 28.207 -12.344 -10.144 30.221 -13.389 -6.242 30.221
3 16 -16.245 -16.901 28.207 -13.389 -14.045 30.221 -13.389 -14.045 28.207
3 16 -16.245 -16.901 28.207 -16.245 -16.901 30.221 -13.389 -14.045 30.221
3 16 -13.389 -14.045 28.207 -12.344 -10.144 30.221 -12.344 -10.144 28.207
3 16 -13.389 -14.045 28.207 -13.389 -14.045 30.221 -12.344 -10.144 30.221
`,`3 16 -12.615 -15.543 30.22 -13.389 -14.045 30.221 -16.245 -16.901 30.221
3 16 -12.615 -15.543 30.22 -11.784 -13.767 30.22 -13.389 -14.045 30.221
3 16 -11.784 -13.767 30.22 -12.344 -10.144 30.221 -13.389 -14.045 30.221
3 16 -11.784 -13.767 30.22 -10.801 -10.144 30.22 -12.344 -10.144 30.221
3 16 -12.344 -10.144 30.221 -11.784 -6.52 30.22 -13.389 -6.242 30.221
3 16 -12.344 -10.144 30.221 -10.801 -10.144 30.22 -11.784 -6.52 30.22
3 16 -13.389 -6.242 30.221 -12.615 -4.744 30.22 -16.245 -3.386 30.221
3 16 -13.389 -6.242 30.221 -11.784 -6.52 30.22 -12.615 -4.744 30.22
3 16 -16.245 -3.386 30.221 -12.281 -3.816 30.22 -15.16 -0.805 30.22
3 16 -16.245 -3.386 30.221 -12.615 -4.744 30.22 -12.281 -3.816 30.22
3 16 -11.333 -16.807 30.22 -12.281 -16.471 30.22 -13.433 -19.432 30.221
3 16 -13.433 -3.322 12.096 -13.433 -19.432 -12.069 -13.433 -19.432 12.096
3 16 -13.433 -3.322 12.096 -13.433 -3.322 -12.069 -13.433 -19.432 -12.069
3 16 -6.293 -16.16 -11.404 -6.293 -18.173 -11.404 -7.824 -18.173 -17.118
3 16 -7.824 -19.432 -17.118 -7.803 -18.173 -11.736 -7.803 -20.187 -9.09
3 16 -7.824 -19.432 -17.118 -7.824 -18.173 -17.118 -7.803 -18.173 -11.736
3 16 -7.824 -18.173 -17.118 -6.293 -18.173 -11.404 -7.803 -18.173 -11.736
3 16 -8.794 -20.237 -11.902 -7.824 -19.432 -17.118 -7.803 -20.187 -9.09
3 16 -8.794 -20.237 -11.902 -8.832 -19.432 -20.88 -7.824 -19.432 -17.118
3 16 -8.794 -20.237 -11.902 -9.785 -19.432 -12.069 -8.832 -19.432 -20.88
3 16 -7.418 -20.237 5.112 -6.305 -19.432 7.491 -8.194 -19.432 5.578
3 16 -7.418 -20.237 5.112 -5.656 -20.237 6.895 -6.305 -19.432 7.491
3 16 -5.656 -20.237 6.895 -6.313 -20.237 4.6 -4.842 -20.237 6.275
3 16 -5.656 -20.237 6.895 -7.418 -20.237 5.112 -6.313 -20.237 4.6
3 16 -6.313 -20.237 4.6 -5.007 -18.173 6.298 -4.842 -20.237 6.275
3 16 -6.313 -20.237 4.6 -6.642 -18.173 4.645 -5.007 -18.173 6.298
3 16 -5.007 -18.173 6.298 -5.091 -18.173 3.713 -3.709 -18.173 5.104
3 16 -5.007 -18.173 6.298 -6.642 -18.173 4.645 -5.091 -18.173 3.713
3 16 -5.091 -16.16 3.713 -3.709 -18.173 5.104 -5.091 -18.173 3.713
3 16 -5.091 -16.16 3.713 -3.709 -16.16 5.104 -3.709 -18.173 5.104
3 16 -8.794 -20.237 0.014 -9.243 -19.432 2.796 -9.785 -19.432 0.014
3 16 -8.794 -20.237 0.014 -8.36 -20.237 2.563 -9.243 -19.432 2.796
3 16 -8.36 -20.237 2.563 -7.803 -20.237 0.014 -7.312 -20.237 2.307
3 16 -8.36 -20.237 2.563 -8.794 -20.237 0.014 -7.803 -20.237 0.014
3 16 -7.803 -20.237 0.014 -7.477 -18.173 2.33 -7.312 -20.237 2.307
3 16 -7.803 -20.237 0.014 -7.803 -18.173 0.014 -7.477 -18.173 2.33
3 16 -7.477 -18.173 2.33 -6.293 -18.173 0.014 -5.946 -18.173 1.863
3 16 -7.477 -18.173 2.33 -7.803 -18.173 0.014 -6.293 -18.173 0.014
3 16 -6.293 -16.16 0.014 -5.946 -18.173 1.863 -6.293 -18.173 0.014
3 16 -6.293 -16.16 0.014 -5.946 -16.16 1.863 -5.946 -18.173 1.863
3 16 -3.709 -16.16 5.104 -5.091 -16.16 3.713 -11.707 -16.16 12.096
3 16 -5.946 -16.16 1.863 -6.293 -16.16 0.014 -11.707 -16.16 12.096
3 16 -30.636 -3.314 0.014 -13.433 -3.322 -12.069 -13.433 -3.322 12.096
3 16 -6.293 -16.16 -11.404 -11.327 -16.16 -30.193 -11.707 -16.16 -28.179
3 16 -11.707 -16.16 -28.179 -11.707 -4.077 12.096 -11.707 -16.16 12.096
3 16 -11.707 -16.16 -28.179 -11.707 -4.077 -28.179 -11.707 -4.077 12.096
3 16 -50 -10.144 0.014 -48.63 -20.187 -4.808 -50 -20.187 0.014
3 16 -50 -10.144 0.014 -48.63 -10.127 -4.808 -48.63 -20.187 -4.808
3 16 -50 -10.144 0.014 -48.63 -20.187 4.835 -48.63 -10.135 4.835
3 16 -50 -10.144 0.014 -50 -20.187 0.014 -48.63 -20.187 4.835
3 16 -48.711 -5.396 -4.808 -48.711 -5.396 -30.193 -50 -10.144 -12.069
3 16 -48.711 -5.396 4.835 -50 -10.144 0.014 -50 -10.144 12.096
3 16 -50 -10.144 12.096 -50 -10.144 0.014 -48.63 -10.135 4.835
3 16 -49.922 -0.05 0.014 -48.711 -5.396 4.835 -48.63 -0.05 4.835
3 16 -49.922 -0.05 0.014 -50 -10.144 0.014 -48.711 -5.396 4.835
3 16 -48.711 -5.396 -4.808 -49.922 -0.05 0.014 -48.63 -0.05 -4.808
3 16 -48.711 -5.396 -4.808 -50 -10.144 0.014 -49.922 -0.05 0.014
3 16 -50 -10.144 0.014 -48.711 -5.396 -4.808 -50 -10.144 -12.069
3 16 -31.927 -0.855 -4.808 -20.143 -0.855 -30.193 -25.967 -0.855 -30.193
3 16 -31.927 -0.855 -4.808 -30.636 -0.855 0.014 -20.143 -0.855 -30.193
3 16 -15.192 -0.827 -30.193 -20.143 -0.855 -30.193 -30.636 -0.855 0.014
3 16 -31.927 -0.855 4.835 -20.143 -0.855 30.221 -30.636 -0.855 0.014
3 16 -31.927 -0.855 4.835 -25.967 -0.855 30.221 -20.143 -0.855 30.221
3 16 -15.16 -0.805 30.22 -30.636 -0.855 0.014 -20.143 -0.855 30.221
3 16 -15.192 -0.827 -30.193 -8.832 -0.805 -20.88 -11.327 -0.805 -30.193
3 16 -15.192 -0.827 -30.193 -9.785 -0.805 -12.069 -8.832 -0.805 -20.88
3 16 -30.636 -0.855 0.014 -8.194 -0.805 5.578 -9.243 -0.805 2.796
3 16 -30.636 -0.855 0.014 -15.16 -0.805 30.22 -8.194 -0.805 5.578
3 16 -11.333 -0.805 30.22 0 -0.805 9.747 -4.035 -0.805 8.908
3 16 -6.305 -0.805 7.491 -11.333 -0.805 30.22 -4.035 -0.805 8.908
3 16 -6.305 -0.805 7.491 -15.16 -0.805 30.22 -11.333 -0.805 30.22
3 16 -9.785 -0.805 0.014 -30.636 -0.855 0.014 -9.243 -0.805 2.796
3 16 -9.785 -0.805 -12.069 -30.636 -0.855 0.014 -9.785 -0.805 0.014
3 16 -9.785 -0.805 -12.069 -15.192 -0.827 -30.193 -30.636 -0.855 0.014
3 16 -15.16 -0.805 30.22 -6.305 -0.805 7.491 -8.194 -0.805 5.578
3 16 -8.832 -19.432 -20.88 -9.785 -19.432 -12.069 -13.433 -19.432 -12.069
3 16 -13.433 -19.432 -12.069 -9.785 -19.432 0.014 -13.433 -19.432 12.096
3 16 -13.433 -19.432 -12.069 -9.785 -19.432 -12.069 -9.785 -19.432 0.014
3 16 -9.243 -19.432 2.796 -13.433 -19.432 12.096 -9.785 -19.432 0.014
3 16 -8.194 -19.432 5.578 -13.433 -19.432 12.096 -9.243 -19.432 2.796
3 16 -13.433 -19.432 12.096 -8.194 -19.432 5.578 -6.305 -19.432 7.491
3 16 -13.433 -19.432 30.221 -6.305 -19.432 7.491 -4.035 -19.432 8.908
3 16 -13.433 -19.432 12.096 -6.305 -19.432 7.491 -13.433 -19.432 30.221
3 16 -13.433 -19.432 30.221 0 -19.432 9.747 13.433 -19.432 30.221
3 16 -13.433 -19.432 30.221 -4.035 -19.432 8.908 0 -19.432 9.747
3 16 -15.192 -0.827 -30.193 -11.327 -4.077 -30.193 -15.198 -4.077 -30.221
3 16 -15.192 -0.827 -30.193 -11.327 -0.805 -30.193 -11.327 -4.077 -30.193
3 16 -7.824 -2.063 -17.118 -11.327 -0.805 -30.193 -8.832 -0.805 -20.88
3 16 -7.824 -2.063 -17.118 -11.327 -4.077 -30.193 -11.327 -0.805 -30.193
3 16 -7.824 -2.063 -17.118 -6.293 -4.077 -11.404 -11.327 -4.077 -30.193
3 16 -12.281 -3.816 30.22 -11.333 -0.805 30.22 -15.16 -0.805 30.22
3 16 -12.281 -3.816 30.22 -11.333 -3.48 30.22 -11.333 -0.805 30.22
3 16 -11.333 -3.48 30.22 11.333 -0.805 30.22 -11.333 -0.805 30.22
3 16 -11.333 -3.48 30.22 11.333 -3.48 30.22 11.333 -0.805 30.22
3 16 -11.327 -19.432 -30.193 -7.824 -18.173 -17.118 -8.832 -19.432 -20.88
3 16 -11.327 -19.432 -30.193 -8.832 -19.432 -20.88 -13.433 -19.432 -12.069
3 16 -20.143 -19.432 -30.193 -24.048 -16.901 -30.193 -20.143 -17.947 -30.193
3 16 -20.143 -19.432 -30.193 -25.967 -19.432 -30.193 -24.048 -16.901 -30.193
3 16 -20.143 -19.432 -30.193 -16.245 -16.901 -30.193 -15.196 -19.432 -30.193
3 16 -20.143 -19.432 -30.193 -20.143 -17.947 -30.193 -16.245 -16.901 -30.193
3 16 -15.196 -19.432 -30.193 -16.245 -16.901 -30.193 -15.198 -16.16 -30.193
3 16 -47.241 -10.16 -6.195 -48.63 -20.187 -4.808 -48.63 -10.127 -4.808
3 16 -47.241 -10.16 -6.195 -45.1 -20.187 -8.337 -48.63 -20.187 -4.808
3 16 -11.327 -16.16 -30.193 -15.196 -19.432 -30.193 -15.198 -16.16 -30.193
3 16 -11.327 -16.16 -30.193 -11.327 -19.432 -30.193 -15.196 -19.432 -30.193
3 16 -11.327 -19.432 -30.193 -13.433 -19.432 -12.069 -15.196 -19.432 -30.193
3 16 -15.192 -0.827 -30.193 -15.198 -4.077 -30.221 -16.245 -3.386 -30.193
3 16 -16.245 -3.386 -30.193 -20.143 -0.855 -30.193 -15.192 -0.827 -30.193
3 16 -16.245 -3.386 -30.193 -20.143 -2.34 -30.193 -20.143 -0.855 -30.193
3 16 -12.615 -15.543 30.22 -13.433 -19.432 30.221 -12.281 -16.471 30.22
3 16 -12.615 -15.543 30.22 -16.245 -16.901 30.221 -13.433 -19.432 30.221
3 16 -23.293 -15.593 12.096 -34.821 -13.29 12.096 -25.597 -13.29 12.096
3 16 -23.293 -15.593 12.096 -37.125 -15.593 12.096 -34.821 -13.29 12.096
3 16 -37.125 -4.694 12.096 -40.275 -3.322 12.096 -23.293 -4.694 12.096
3 16 -25.597 -6.997 -12.069 -37.125 -4.694 -12.069 -34.821 -6.997 -12.069
3 16 -25.597 -6.997 -12.069 -23.293 -4.694 -12.069 -37.125 -4.694 -12.069
3 16 -35.467 -3.318 8.365 -13.433 -3.322 12.096 -40.275 -3.322 12.096
3 16 -13.433 -3.322 12.096 -35.467 -3.318 8.365 -31.917 -3.318 4.835
3 16 -13.433 -3.322 -12.069 -30.636 -3.314 0.014 -31.927 -3.318 -4.808
3 16 -37.125 -15.593 -12.069 -25.967 -19.432 -12.069 -23.293 -15.593 -12.069
3 16 -37.125 -15.593 -12.069 -34.451 -19.432 -12.069 -25.967 -19.432 -12.069
3 16 -50 -10.144 12.096 -48.63 -10.135 4.835 -47.239 -10.144 12.096
3 16 -47.239 -10.144 -12.069 -47.241 -10.16 -6.195 -48.63 -10.127 -4.808
3 16 -14.697 -13.29 -12.069 -17 -15.593 -12.069 -13.433 -19.432 -12.069
3 16 -13.433 -3.322 -12.069 -13.854 -10.144 -12.069 -13.433 -19.432 -12.069
3 16 -13.433 -3.322 -12.069 -14.697 -6.997 -12.069 -13.854 -10.144 -12.069
3 16 -14.697 -13.29 12.096 -13.854 -10.144 12.096 -13.433 -19.432 12.096
3 16 6.293 -4.077 -11.404 6.293 -2.063 0.014 6.293 -2.063 -11.404
3 16 6.293 -4.077 -11.404 6.293 -4.077 0.014 6.293 -2.063 0.014
3 16 5.946 -4.077 1.863 5.091 -2.063 3.713 5.946 -2.063 1.863
3 16 5.946 -4.077 1.863 5.091 -4.077 3.713 5.091 -2.063 3.713
3 16 3.709 -4.077 5.104 1.945 -2.063 5.999 3.709 -2.063 5.104
3 16 3.709 -4.077 5.104 1.945 -4.077 5.999 1.945 -2.063 5.999
3 16 1.945 -4.077 5.999 0 -2.063 6.281 1.945 -2.063 5.999
3 16 1.945 -4.077 5.999 0 -4.077 6.281 0 -2.063 6.281
3 16 1.945 -4.077 5.999 11.707 -4.077 12.096 0 -4.077 6.281
3 16 3.709 -4.077 5.104 11.707 -4.077 12.096 1.945 -4.077 5.999
3 16 5.946 -4.077 1.863 11.707 -4.077 12.096 5.091 -4.077 3.713
3 16 6.293 -4.077 0.014 6.293 -4.077 -11.404 11.707 -4.077 12.096
3 16 0 -0.805 9.747 3.513 0 8.181 0 0 8.81
3 16 0 -0.805 9.747 4.035 -0.805 8.908 3.513 0 8.181
3 16 5.656 0 6.895 4.035 -0.805 8.908 6.305 -0.805 7.491
3 16 5.656 0 6.895 3.513 0 8.181 4.035 -0.805 8.908
3 16 9.243 -0.805 2.796 7.418 0 5.112 8.194 -0.805 5.578
3 16 9.243 -0.805 2.796 8.36 0 2.563 7.418 0 5.112
3 16 8.794 0 -11.902 9.785 -0.805 0.014 9.785 -0.805 -12.069
3 16 8.794 0 -11.902 8.794 0 0.014 9.785 -0.805 0.014
3 16 6.293 -2.063 -11.404 7.803 -2.063 0.014 7.803 -2.063 -11.736
3 16 6.293 -2.063 -11.404 6.293 -2.063 0.014 7.803 -2.063 0.014
3 16 7.477 -2.063 2.33 5.091 -2.063 3.713 6.642 -2.063 4.645
3 16 7.477 -2.063 2.33 5.946 -2.063 1.863 5.091 -2.063 3.713
3 16 3.709 -2.063 5.104 2.99 -2.063 7.453 5.007 -2.063 6.298
3 16 3.709 -2.063 5.104 1.945 -2.063 5.999 2.99 -2.063 7.453
3 16 1.945 -2.063 5.999 0 -2.063 7.873 2.99 -2.063 7.453
3 16 1.945 -2.063 5.999 0 -2.063 6.281 0 -2.063 7.873
3 16 7.803 -0.05 -9.09 8.794 0 0.014 8.794 0 -11.902
3 16 7.803 -0.05 -9.09 7.803 0 0.014 8.794 0 0.014
3 16 7.312 0 2.307 7.418 0 5.112 8.36 0 2.563
3 16 7.312 0 2.307 6.313 0 4.6 7.418 0 5.112
3 16 4.842 0 6.275 3.513 0 8.181 5.656 0 6.895
3 16 4.842 0 6.275 2.99 0 7.453 3.513 0 8.181
3 16 2.99 0 7.453 0 0 8.81 3.513 0 8.181
3 16 2.99 0 7.453 0 0 7.873 0 0 8.81
3 16 7.803 -0.05 -9.09 7.803 -2.063 0.014 7.803 0 0.014
3 16 7.803 -0.05 -9.09 7.803 -2.063 -11.736 7.803 -2.063 0.014
3 16 7.312 0 2.307 6.642 -2.063 4.645 6.313 0 4.6
3 16 7.312 0 2.307 7.477 -2.063 2.33 6.642 -2.063 4.645
3 16 4.842 0 6.275 2.99 -2.063 7.453 2.99 0 7.453
3 16 4.842 0 6.275 5.007 -2.063 6.298 2.99 -2.063 7.453
3 16 2.99 0 7.453 0 -2.063 7.873 0 0 7.873
3 16 2.99 0 7.453 2.99 -2.063 7.453 0 -2.063 7.873
3 16 6.293 -4.077 -11.404 6.293 -2.063 -11.404 7.824 -2.063 -17.118
3 16 7.824 -0.805 -17.118 7.803 -2.063 -11.736 7.803 -0.05 -9.09
3 16 7.824 -0.805 -17.118 7.824 -2.063 -17.118 7.803 -2.063 -11.736
3 16 7.824 -2.063 -17.118 6.293 -2.063 -11.404 7.803 -2.063 -11.736
3 16 7.824 -2.063 -17.118 7.824 -0.805 -17.118 8.832 -0.805 -20.88
3 16 8.794 0 -11.902 7.824 -0.805 -17.118 7.803 -0.05 -9.09
3 16 8.794 0 -11.902 8.832 -0.805 -20.88 7.824 -0.805 -17.118
3 16 8.794 0 -11.902 9.785 -0.805 -12.069 8.832 -0.805 -20.88
3 16 6.305 -0.805 7.491 7.418 0 5.112 5.656 0 6.895
3 16 6.305 -0.805 7.491 8.194 -0.805 5.578 7.418 0 5.112
3 16 5.656 0 6.895 6.313 0 4.6 4.842 0 6.275
3 16 5.656 0 6.895 7.418 0 5.112 6.313 0 4.6
3 16 6.313 0 4.6 5.007 -2.063 6.298 4.842 0 6.275
3 16 6.313 0 4.6 6.642 -2.063 4.645 5.007 -2.063 6.298
3 16 5.007 -2.063 6.298 5.091 -2.063 3.713 3.709 -2.063 5.104
3 16 5.007 -2.063 6.298 6.642 -2.063 4.645 5.091 -2.063 3.713
3 16 5.091 -4.077 3.713 3.709 -2.063 5.104 5.091 -2.063 3.713
3 16 5.091 -4.077 3.713 3.709 -4.077 5.104 3.709 -2.063 5.104
3 16 9.243 -0.805 2.796 8.794 0 0.014 8.36 0 2.563
3 16 9.243 -0.805 2.796 9.785 -0.805 0.014 8.794 0 0.014
3 16 8.36 0 2.563 7.803 0 0.014 7.312 0 2.307
3 16 8.36 0 2.563 8.794 0 0.014 7.803 0 0.014
3 16 7.803 0 0.014 7.477 -2.063 2.33 7.312 0 2.307
3 16 7.803 0 0.014 7.803 -2.063 0.014 7.477 -2.063 2.33
3 16 7.477 -2.063 2.33 6.293 -2.063 0.014 5.946 -2.063 1.863
3 16 7.477 -2.063 2.33 7.803 -2.063 0.014 6.293 -2.063 0.014
3 16 6.293 -4.077 0.014 5.946 -2.063 1.863 6.293 -2.063 0.014
3 16 6.293 -4.077 0.014 5.946 -4.077 1.863 5.946 -2.063 1.863
3 16 3.709 -4.077 5.104 5.091 -4.077 3.713 11.707 -4.077 12.096
3 16 5.946 -4.077 1.863 6.293 -4.077 0.014 11.707 -4.077 12.096
3 16 6.293 -4.077 -11.404 11.707 -4.077 -28.179 11.707 -4.077 12.096
3 16 10.801 -10.144 30.22 11.784 -6.52 14.79 10.801 -10.144 14.79
3 16 10.801 -10.144 30.22 11.784 -6.52 30.22 11.784 -6.52 14.79
3 16 11.784 -6.52 30.22 12.615 -4.744 14.79 11.784 -6.52 14.79
3 16 11.784 -6.52 30.22 12.615 -4.744 30.22 12.615 -4.744 14.79
3 16 12.615 -4.744 30.22 12.281 -3.816 14.79 12.615 -4.744 14.79
3 16 12.615 -4.744 30.22 12.281 -3.816 30.22 12.281 -3.816 14.79
3 16 12.281 -3.816 30.22 11.333 -3.48 14.79 12.281 -3.816 14.79
3 16 12.281 -3.816 30.22 11.333 -3.48 30.22 11.333 -3.48 14.79
3 16 -11.333 -3.48 14.79 -12.615 -4.744 14.79 -11.784 -6.52 14.79
3 16 -11.333 -3.48 14.79 -12.281 -3.816 14.79 -12.615 -4.744 14.79
3 16 11.784 -13.767 30.22 10.801 -10.144 14.79 11.784 -13.767 14.79
3 16 11.784 -13.767 30.22 10.801 -10.144 30.22 10.801 -10.144 14.79
3 16 12.615 -15.543 30.22 11.784 -13.767 14.79 12.615 -15.543 14.79
3 16 12.615 -15.543 30.22 11.784 -13.767 30.22 11.784 -13.767 14.79
3 16 12.281 -16.471 30.22 12.615 -15.543 14.79 12.281 -16.471 14.79
3 16 12.281 -16.471 30.22 12.615 -15.543 30.22 12.615 -15.543 14.79
3 16 11.333 -16.807 30.22 12.281 -16.471 14.79 11.333 -16.807 14.79
3 16 11.333 -16.807 30.22 12.281 -16.471 30.22 12.281 -16.471 14.79
3 16 48.711 -5.396 30.221 50 -10.144 30.221 50 -10.144 12.096
3 16 43.418 -4.694 12.096 40.275 -3.851 28.207 40.275 -3.851 12.096
3 16 43.418 -4.694 12.096 43.418 -4.694 28.207 40.275 -3.851 28.207
3 16 45.721 -6.997 12.096 43.418 -4.694 28.207 43.418 -4.694 12.096
3 16 45.721 -6.997 12.096 45.721 -6.997 28.207 43.418 -4.694 28.207
3 16 46.564 -10.144 12.096 45.721 -6.997 28.207 45.721 -6.997 12.096
3 16 46.564 -10.144 12.096 46.564 -10.144 28.207 45.721 -6.997 28.207
3 16 34.821 -6.997 12.096 33.978 -10.144 28.207 33.978 -10.144 12.096
3 16 34.821 -6.997 12.096 34.821 -6.997 28.207 33.978 -10.144 28.207
3 16 37.125 -4.694 12.096 34.821 -6.997 28.207 34.821 -6.997 12.096
3 16 37.125 -4.694 12.096 37.125 -4.694 28.207 34.821 -6.997 28.207
3 16 40.275 -3.851 12.096 37.125 -4.694 28.207 37.125 -4.694 12.096
3 16 40.275 -3.851 12.096 40.275 -3.851 28.207 37.125 -4.694 28.207
3 16 40.275 -2.34 28.207 43.418 -4.694 28.207 44.173 -3.386 28.207
3 16 40.275 -2.34 28.207 40.275 -3.851 28.207 43.418 -4.694 28.207
3 16 44.173 -3.386 28.207 45.721 -6.997 28.207 47.029 -6.242 28.207
3 16 44.173 -3.386 28.207 43.418 -4.694 28.207 45.721 -6.997 28.207
3 16 47.029 -6.242 28.207 46.564 -10.144 28.207 48.075 -10.144 28.207
3 16 47.029 -6.242 28.207 45.721 -6.997 28.207 46.564 -10.144 28.207
3 16 47.029 -6.242 28.207 48.075 -10.144 30.221 47.029 -6.242 30.221
3 16 47.029 -6.242 28.207 48.075 -10.144 28.207 48.075 -10.144 30.221
3 16 47.029 -6.242 30.221 44.173 -3.386 28.207 47.029 -6.242 28.207
3 16 47.029 -6.242 30.221 44.173 -3.386 30.221 44.173 -3.386 28.207
3 16 40.275 -2.34 30.221 44.173 -3.386 28.207 44.173 -3.386 30.221
3 16 40.275 -2.34 30.221 40.275 -2.34 28.207 44.173 -3.386 28.207
3 16 32.468 -10.144 28.207 34.821 -6.997 28.207 33.513 -6.242 28.207
3 16 32.468 -10.144 28.207 33.978 -10.144 28.207 34.821 -6.997 28.207
3 16 33.513 -6.242 28.207 37.125 -4.694 28.207 36.37 -3.386 28.207
3 16 33.513 -6.242 28.207 34.821 -6.997 28.207 37.125 -4.694 28.207
3 16 36.37 -3.386 28.207 40.275 -3.851 28.207 40.275 -2.34 28.207
3 16 36.37 -3.386 28.207 37.125 -4.694 28.207 40.275 -3.851 28.207
3 16 32.468 -10.144 28.207 33.513 -6.242 30.221 32.468 -10.144 30.221
3 16 32.468 -10.144 28.207 33.513 -6.242 28.207 33.513 -6.242 30.221
3 16 36.37 -3.386 30.221 40.275 -2.34 28.207 40.275 -2.34 30.221
3 16 36.37 -3.386 30.221 36.37 -3.386 28.207 40.275 -2.34 28.207
3 16 33.513 -6.242 30.221 36.37 -3.386 28.207 36.37 -3.386 30.221
3 16 33.513 -6.242 30.221 33.513 -6.242 28.207 36.37 -3.386 28.207
3 16 40.275 -0.855 30.221 36.37 -3.386 30.221 40.275 -2.34 30.221
3 16 40.275 -0.855 30.221 34.451 -0.855 30.221 36.37 -3.386 30.221
3 16 48.711 -5.396 30.221 48.075 -10.144 30.221 50 -10.144 30.221
3 16 48.711 -5.396 30.221 47.029 -6.242 30.221 48.075 -10.144 30.221
3 16 45.258 -1.65 30.221 47.029 -6.242 30.221 48.711 -5.396 30.221
3 16 45.258 -1.65 30.221 44.173 -3.386 30.221 47.029 -6.242 30.221
3 16 40.275 -0.855 30.221 44.173 -3.386 30.221 45.258 -1.65 30.221
3 16 40.275 -0.855 30.221 40.275 -2.34 30.221 44.173 -3.386 30.221
3 16 45.258 -18.637 12.096 40.275 -19.432 30.221 40.275 -19.432 12.096
3 16 45.258 -18.637 12.096 45.258 -18.637 30.221 40.275 -19.432 30.221
3 16 48.711 -14.891 12.096 45.258 -18.637 30.221 45.258 -18.637 12.096
3 16 48.711 -14.891 12.096 48.711 -14.891 30.221 45.258 -18.637 30.221
3 16 50 -10.144 12.096 48.711 -14.891 30.221 48.711 -14.891 12.096
3 16 50 -10.144 12.096 50 -10.144 30.221 48.711 -14.891 30.221
3 16 40.275 -16.437 28.207 43.418 -15.593 12.096 40.275 -16.437 12.096
3 16 40.275 -16.437 28.207 43.418 -15.593 28.207 43.418 -15.593 12.096
3 16 43.418 -15.593 28.207 45.721 -13.29 12.096 43.418 -15.593 12.096
3 16 43.418 -15.593 28.207 45.721 -13.29 28.207 45.721 -13.29 12.096
3 16 45.721 -13.29 28.207 46.564 -10.144 12.096 45.721 -13.29 12.096
3 16 45.721 -13.29 28.207 46.564 -10.144 28.207 46.564 -10.144 12.096
3 16 33.978 -10.144 28.207 34.821 -13.29 12.096 33.978 -10.144 12.096
3 16 33.978 -10.144 28.207 34.821 -13.29 28.207 34.821 -13.29 12.096
3 16 34.821 -13.29 28.207 37.125 -15.593 12.096 34.821 -13.29 12.096
3 16 34.821 -13.29 28.207 37.125 -15.593 28.207 37.125 -15.593 12.096
3 16 37.125 -15.593 28.207 40.275 -16.437 12.096 37.125 -15.593 12.096
3 16 37.125 -15.593 28.207 40.275 -16.437 28.207 40.275 -16.437 12.096
3 16 43.418 -15.593 28.207 40.275 -17.947 28.207 44.173 -16.901 28.207
3 16 43.418 -15.593 28.207 40.275 -16.437 28.207 40.275 -17.947 28.207
3 16 45.721 -13.29 28.207 44.173 -16.901 28.207 47.029 -14.045 28.207
3 16 45.721 -13.29 28.207 43.418 -15.593 28.207 44.173 -16.901 28.207
3 16 46.564 -10.144 28.207 47.029 -14.045 28.207 48.075 -10.144 28.207
3 16 46.564 -10.144 28.207 45.721 -13.29 28.207 47.029 -14.045 28.207
3 16 48.075 -10.144 30.221 47.029 -14.045 28.207 47.029 -14.045 30.221
3 16 48.075 -10.144 30.221 48.075 -10.144 28.207 47.029 -14.045 28.207
3 16 44.173 -16.901 28.207 47.029 -14.045 30.221 47.029 -14.045 28.207
3 16 44.173 -16.901 28.207 44.173 -16.901 30.221 47.029 -14.045 30.221
3 16 44.173 -16.901 28.207 40.275 -17.947 30.221 44.173 -16.901 30.221
3 16 44.173 -16.901 28.207 40.275 -17.947 28.207 40.275 -17.947 30.221
3 16 34.821 -13.29 28.207 32.468 -10.144 28.207 33.513 -14.045 28.207
3 16 34.821 -13.29 28.207 33.978 -10.144 28.207 32.468 -10.144 28.207
3 16 37.125 -15.593 28.207 33.513 -14.045 28.207 36.37 -16.901 28.207
3 16 37.125 -15.593 28.207 34.821 -13.29 28.207 33.513 -14.045 28.207
3 16 40.275 -16.437 28.207 36.37 -16.901 28.207 40.275 -17.947 28.207
3 16 40.275 -16.437 28.207 37.125 -15.593 28.207 36.37 -16.901 28.207
3 16 33.513 -14.045 30.221 32.468 -10.144 28.207 32.468 -10.144 30.221
3 16 33.513 -14.045 30.221 33.513 -14.045 28.207 32.468 -10.144 28.207
3 16 40.275 -17.947 28.207 36.37 -16.901 30.221 40.275 -17.947 30.221
3 16 40.275 -17.947 28.207 36.37 -16.901 28.207 36.37 -16.901 30.221
3 16 36.37 -16.901 28.207 33.513 -14.045 30.221 36.37 -16.901 30.221
3 16 36.37 -16.901 28.207 33.513 -14.045 28.207 33.513 -14.045 30.221
3 16 40.275 -19.432 30.221 36.37 -16.901 30.221 34.451 -19.432 30.221
3 16 40.275 -19.432 30.221 40.275 -17.947 30.221 36.37 -16.901 30.221
3 16 40.275 -19.432 12.096 34.451 -19.432 30.221 34.451 -19.432 12.096
3 16 40.275 -19.432 12.096 40.275 -19.432 30.221 34.451 -19.432 30.221
3 16 48.075 -10.144 30.221 48.711 -14.891 30.221 50 -10.144 30.221
3 16 48.075 -10.144 30.221 47.029 -14.045 30.221 48.711 -14.891 30.221
3 16 47.029 -14.045 30.221 45.258 -18.637 30.221 48.711 -14.891 30.221
3 16 47.029 -14.045 30.221 44.173 -16.901 30.221 45.258 -18.637 30.221
3 16 40.275 -19.432 30.221 44.173 -16.901 30.221 40.275 -17.947 30.221
3 16 40.275 -19.432 30.221 45.258 -18.637 30.221 44.173 -16.901 30.221
3 16 17 -4.694 28.207 20.143 -3.851 12.096 20.143 -3.851 28.207
3 16 17 -4.694 28.207 17 -4.694 12.096 20.143 -3.851 12.096
3 16 13.854 -10.144 28.207 14.697 -6.997 12.096 14.697 -6.997 28.207
3 16 13.854 -10.144 28.207 13.854 -10.144 12.096 14.697 -6.997 12.096
3 16 25.597 -6.997 28.207 26.44 -10.144 12.096 26.44 -10.144 28.207
3 16 25.597 -6.997 28.207 25.597 -6.997 12.096 26.44 -10.144 12.096
3 16 23.293 -4.694 28.207 25.597 -6.997 12.096 25.597 -6.997 28.207
3 16 23.293 -4.694 28.207 23.293 -4.694 12.096 25.597 -6.997 12.096
3 16 20.143 -3.851 28.207 23.293 -4.694 12.096 23.293 -4.694 28.207
3 16 20.143 -3.851 28.207 20.143 -3.851 12.096 23.293 -4.694 12.096
3 16 17 -4.694 28.207 20.143 -2.34 28.207 16.245 -3.386 28.207
3 16 17 -4.694 28.207 20.143 -3.851 28.207 20.143 -2.34 28.207
3 16 13.854 -10.144 28.207 13.389 -6.242 28.207 12.344 -10.144 28.207
3 16 13.854 -10.144 28.207 14.697 -6.997 28.207 13.389 -6.242 28.207
3 16 16.245 -3.386 28.207 20.143 -2.34 30.221 16.245 -3.386 30.221
3 16 16.245 -3.386 28.207 20.143 -2.34 28.207 20.143 -2.34 30.221
3 16 25.597 -6.997 28.207 27.95 -10.144 28.207 26.905 -6.242 28.207
3 16 25.597 -6.997 28.207 26.44 -10.144 28.207 27.95 -10.144 28.207
3 16 23.293 -4.694 28.207 26.905 -6.242 28.207 24.048 -3.386 28.207
3 16 23.293 -4.694 28.207 25.597 -6.997 28.207 26.905 -6.242 28.207
3 16 20.143 -3.851 28.207 24.048 -3.386 28.207 20.143 -2.34 28.207
3 16 20.143 -3.851 28.207 23.293 -4.694 28.207 24.048 -3.386 28.207
3 16 26.905 -6.242 30.221 27.95 -10.144 28.207 27.95 -10.144 30.221
3 16 26.905 -6.242 30.221 26.905 -6.242 28.207 27.95 -10.144 28.207
3 16 20.143 -2.34 28.207 24.048 -3.386 30.221 20.143 -2.34 30.221
3 16 20.143 -2.34 28.207 24.048 -3.386 28.207 24.048 -3.386 30.221
3 16 24.048 -3.386 28.207 26.905 -6.242 30.221 24.048 -3.386 30.221
3 16 24.048 -3.386 28.207 26.905 -6.242 28.207 26.905 -6.242 30.221
3 16 34.451 -0.855 30.221 24.048 -3.386 30.221 36.37 -3.386 30.221
3 16 34.451 -0.855 30.221 25.967 -0.855 30.221 24.048 -3.386 30.221
3 16 16.245 -3.386 30.221 20.143 -0.855 30.221 15.16 -0.805 30.22
3 16 16.245 -3.386 30.221 20.143 -2.34 30.221 20.143 -0.855 30.221
3 16 20.143 -0.855 30.221 24.048 -3.386 30.221 25.967 -0.855 30.221
3 16 20.143 -0.855 30.221 20.143 -2.34 30.221 24.048 -3.386 30.221
3 16 15.446 -19.432 30.221 20.143 -19.432 12.096 20.143 -19.432 30.221
3 16 15.446 -19.432 30.221 13.433 -19.432 12.096 20.143 -19.432 12.096
3 16 34.451 -19.432 30.221 25.967 -19.432 12.096 34.451 -19.432 12.096
3 16 34.451 -19.432 30.221 25.967 -19.432 30.221 25.967 -19.432 12.096
3 16 20.143 -17.947 28.207 17 -15.593 28.207 16.245 -16.901 28.207
3 16 20.143 -17.947 28.207 20.143 -16.437 28.207 17 -15.593 28.207
3 16 13.389 -14.045 28.207 13.854 -10.144 28.207 12.344 -10.144 28.207
3 16 13.389 -14.045 28.207 14.697 -13.29 28.207 13.854 -10.144 28.207
3 16 20.143 -17.947 30.221 16.245 -16.901 28.207 16.245 -16.901 30.221
3 16 20.143 -17.947 30.221 20.143 -17.947 28.207 16.245 -16.901 28.207
3 16 27.95 -10.144 28.207 25.597 -13.29 28.207 26.905 -14.045 28.207
3 16 27.95 -10.144 28.207 26.44 -10.144 28.207 25.597 -13.29 28.207
3 16 26.905 -14.045 28.207 23.293 -15.593 28.207 24.048 -16.901 28.207
3 16 26.905 -14.045 28.207 25.597 -13.29 28.207 23.293 -15.593 28.207
3 16 24.048 -16.901 28.207 20.143 -16.437 28.207 20.143 -17.947 28.207
3 16 24.048 -16.901 28.207 23.293 -15.593 28.207 20.143 -16.437 28.207
3 16 27.95 -10.144 28.207 26.905 -14.045 30.221 27.95 -10.144 30.221
3 16 27.95 -10.144 28.207 26.905 -14.045 28.207 26.905 -14.045 30.221
3 16 24.048 -16.901 30.221 20.143 -17.947 28.207 20.143 -17.947 30.221
3 16 24.048 -16.901 30.221 24.048 -16.901 28.207 20.143 -17.947 28.207
3 16 26.905 -14.045 30.221 24.048 -16.901 28.207 24.048 -16.901 30.221
3 16 26.905 -14.045 30.221 26.905 -14.045 28.207 24.048 -16.901 28.207
3 16 33.513 -14.045 30.221 27.95 -10.144 30.221 26.905 -14.045 30.221
3 16 33.513 -14.045 30.221 32.468 -10.144 30.221 27.95 -10.144 30.221
3 16 20.143 -19.432 30.221 25.967 -19.432 12.096 25.967 -19.432 30.221
3 16 20.143 -19.432 30.221 20.143 -19.432 12.096 25.967 -19.432 12.096
3 16 33.513 -14.045 30.221 24.048 -16.901 30.221 36.37 -16.901 30.221
3 16 33.513 -14.045 30.221 26.905 -14.045 30.221 24.048 -16.901 30.221
3 16 20.143 -19.432 30.221 16.245 -16.901 30.221 15.446 -19.432 30.221
3 16 20.143 -19.432 30.221 20.143 -17.947 30.221 16.245 -16.901 30.221
3 16 24.048 -16.901 30.221 20.143 -19.432 30.221 25.967 -19.432 30.221
3 16 24.048 -16.901 30.221 20.143 -17.947 30.221 20.143 -19.432 30.221
3 16 20.143 -16.437 12.096 17 -15.593 28.207 20.143 -16.437 28.207
3 16 20.143 -16.437 12.096 17 -15.593 12.096 17 -15.593 28.207
3 16 14.697 -13.29 12.096 13.854 -10.144 28.207 14.697 -13.29 28.207
3 16 14.697 -13.29 12.096 13.854 -10.144 12.096 13.854 -10.144 28.207
3 16 26.44 -10.144 12.096 25.597 -13.29 28.207 26.44 -10.144 28.207
3 16 26.44 -10.144 12.096 25.597 -13.29 12.096 25.597 -13.29 28.207
3 16 25.597 -13.29 12.096 23.293 -15.593 28.207 25.597 -13.29 28.207
3 16 25.597 -13.29 12.096 23.293 -15.593 12.096 23.293 -15.593 28.207
3 16 23.293 -15.593 12.096 20.143 -16.437 28.207 23.293 -15.593 28.207
3 16 23.293 -15.593 12.096 20.143 -16.437 12.096 20.143 -16.437 28.207
3 16 24.048 -3.386 30.221 33.513 -6.242 30.221 36.37 -3.386 30.221
3 16 24.048 -3.386 30.221 26.905 -6.242 30.221 33.513 -6.242 30.221
3 16 27.95 -10.144 30.221 33.513 -6.242 30.221 26.905 -6.242 30.221
3 16 27.95 -10.144 30.221 32.468 -10.144 30.221 33.513 -6.242 30.221
3 16 24.048 -16.901 30.221 34.451 -19.432 30.221 36.37 -16.901 30.221
3 16 24.048 -16.901 30.221 25.967 -19.432 30.221 34.451 -19.432 30.221
3 16 34.451 -19.432 12.096 23.293 -15.593 12.096 37.125 -15.593 12.096
3 16 34.451 -19.432 12.096 25.967 -19.432 12.096 23.293 -15.593 12.096
3 16 26.44 -10.144 12.096 34.821 -13.29 12.096 25.597 -13.29 12.096
3 16 26.44 -10.144 12.096 33.978 -10.144 12.096 34.821 -13.29 12.096
3 16 26.44 -10.144 12.096 34.821 -6.997 12.096 33.978 -10.144 12.096
3 16 26.44 -10.144 12.096 25.597 -6.997 12.096 34.821 -6.997 12.096
3 16 25.597 -6.997 12.096 37.125 -4.694 12.096 34.821 -6.997 12.096
3 16 25.597 -6.997 12.096 23.293 -4.694 12.096 37.125 -4.694 12.096
3 16 40.275 -3.851 12.096 37.125 -4.694 12.096 40.275 -3.322 12.096
3 16 48.711 -14.891 12.096 47.239 -10.144 12.096 50 -10.144 12.096
3 16 46.564 -10.144 12.096 48.711 -14.891 12.096 45.721 -13.29 12.096
3 16 46.564 -10.144 12.096 47.239 -10.144 12.096 48.711 -14.891 12.096
3 16 43.418 -15.593 12.096 48.711 -14.891 12.096 45.258 -18.637 12.096
3 16 43.418 -15.593 12.096 45.721 -13.29 12.096 48.711 -14.891 12.096
3 16 40.275 -19.432 12.096 43.418 -15.593 12.096 45.258 -18.637 12.096
3 16 40.275 -19.432 12.096 40.275 -16.437 12.096 43.418 -15.593 12.096
3 16 37.125 -15.593 12.096 40.275 -19.432 12.096 34.451 -19.432 12.096
3 16 37.125 -15.593 12.096 40.275 -16.437 12.096 40.275 -19.432 12.096
3 16 13.433 -3.322 12.096 13.854 -10.144 12.096 13.433 -19.432 12.096
3 16 13.433 -3.322 12.096 14.697 -6.997 12.096 13.854 -10.144 12.096
3 16 20.143 -19.432 12.096 17 -15.593 12.096 20.143 -16.437 12.096
3 16 20.143 -19.432 12.096 13.433 -19.432 12.096 17 -15.593 12.096
3 16 23.293 -15.593 12.096 20.143 -19.432 12.096 20.143 -16.437 12.096
3 16 23.293 -15.593 12.096 25.967 -19.432 12.096 20.143 -19.432 12.096
3 16 17 -4.694 28.207 13.389 -6.242 28.207 14.697 -6.997 28.207
3 16 17 -4.694 28.207 16.245 -3.386 28.207 13.389 -6.242 28.207
3 16 17 -4.694 12.096 14.697 -6.997 28.207 14.697 -6.997 12.096
3 16 17 -4.694 12.096 17 -4.694 28.207 14.697 -6.997 28.207
3 16 14.697 -13.29 28.207 16.245 -16.901 28.207 17 -15.593 28.207
3 16 14.697 -13.29 28.207 13.389 -14.045 28.207 16.245 -16.901 28.207
3 16 14.697 -13.29 12.096 17 -15.593 28.207 17 -15.593 12.096
3 16 14.697 -13.29 12.096 14.697 -13.29 28.207 17 -15.593 28.207
3 16 14.697 -13.29 12.096 17 -15.593 12.096 13.433 -19.432 12.096
3 16 13.433 -19.432 12.096 15.446 -19.432 30.221 13.433 -19.432 30.221
3 16 40.275 -3.851 -28.18 43.418 -4.694 -12.069 40.275 -3.851 -12.069
3 16 40.275 -3.851 -28.18 43.418 -4.694 -28.18 43.418 -4.694 -12.069
3 16 43.418 -4.694 -28.18 45.721 -6.997 -12.069 43.418 -4.694 -12.069
3 16 43.418 -4.694 -28.18 45.721 -6.997 -28.18 45.721 -6.997 -12.069
3 16 45.721 -6.997 -28.18 46.564 -10.144 -12.069 45.721 -6.997 -12.069
3 16 45.721 -6.997 -28.18 46.564 -10.144 -28.18 46.564 -10.144 -12.069
3 16 33.978 -10.144 -28.18 34.821 -6.997 -12.069 33.978 -10.144 -12.069
3 16 33.978 -10.144 -28.18 34.821 -6.997 -28.18 34.821 -6.997 -12.069
3 16 34.821 -6.997 -28.18 37.125 -4.694 -12.069 34.821 -6.997 -12.069
3 16 34.821 -6.997 -28.18 37.125 -4.694 -28.18 37.125 -4.694 -12.069
3 16 37.125 -4.694 -28.18 40.275 -3.851 -12.069 37.125 -4.694 -12.069
3 16 37.125 -4.694 -28.18 40.275 -3.851 -28.18 40.275 -3.851 -12.069
3 16 25.967 -19.432 -12.069 34.451 -19.432 -30.193 34.451 -19.432 -12.069
3 16 25.967 -19.432 -12.069 25.967 -19.432 -30.193 34.451 -19.432 -30.193
`,`3 16 50 -10.144 -30.193 48.711 -5.396 -30.193 50 -10.144 -12.069
3 16 48.075 -10.144 -30.193 48.711 -5.396 -30.193 50 -10.144 -30.193
3 16 48.075 -10.144 -30.193 47.029 -6.242 -30.193 48.711 -5.396 -30.193
3 16 47.029 -6.242 -30.193 45.258 -1.65 -30.193 48.711 -5.396 -30.193
3 16 47.029 -6.242 -30.193 44.173 -3.386 -30.193 45.258 -1.65 -30.193
3 16 44.173 -3.386 -30.193 40.275 -0.855 -30.193 45.258 -1.65 -30.193
3 16 44.173 -3.386 -30.193 40.275 -2.34 -30.193 40.275 -0.855 -30.193
3 16 43.418 -4.694 -28.18 40.275 -2.34 -28.18 44.173 -3.386 -28.18
3 16 43.418 -4.694 -28.18 40.275 -3.851 -28.18 40.275 -2.34 -28.18
3 16 45.721 -6.997 -28.18 44.173 -3.386 -28.18 47.029 -6.242 -28.18
3 16 45.721 -6.997 -28.18 43.418 -4.694 -28.18 44.173 -3.386 -28.18
3 16 46.564 -10.144 -28.18 47.029 -6.242 -28.18 48.075 -10.144 -28.18
3 16 46.564 -10.144 -28.18 45.721 -6.997 -28.18 47.029 -6.242 -28.18
3 16 48.075 -10.144 -30.193 47.029 -6.242 -28.18 47.029 -6.242 -30.193
3 16 48.075 -10.144 -30.193 48.075 -10.144 -28.18 47.029 -6.242 -28.18
3 16 44.173 -3.386 -30.193 47.029 -6.242 -28.18 44.173 -3.386 -28.18
3 16 44.173 -3.386 -30.193 47.029 -6.242 -30.193 47.029 -6.242 -28.18
3 16 40.275 -2.34 -30.193 44.173 -3.386 -28.18 40.275 -2.34 -28.18
3 16 40.275 -2.34 -30.193 44.173 -3.386 -30.193 44.173 -3.386 -28.18
3 16 34.821 -6.997 -28.18 32.468 -10.144 -28.18 33.513 -6.242 -28.18
3 16 34.821 -6.997 -28.18 33.978 -10.144 -28.18 32.468 -10.144 -28.18
3 16 37.125 -4.694 -28.18 33.513 -6.242 -28.18 36.37 -3.386 -28.18
3 16 37.125 -4.694 -28.18 34.821 -6.997 -28.18 33.513 -6.242 -28.18
3 16 37.125 -4.694 -28.18 40.275 -2.34 -28.18 40.275 -3.851 -28.18
3 16 37.125 -4.694 -28.18 36.37 -3.386 -28.18 40.275 -2.34 -28.18
3 16 32.468 -10.144 -30.193 33.513 -6.242 -28.18 32.468 -10.144 -28.18
3 16 32.468 -10.144 -30.193 33.513 -6.242 -30.193 33.513 -6.242 -28.18
3 16 36.37 -3.386 -30.193 40.275 -2.34 -28.18 36.37 -3.386 -28.18
3 16 36.37 -3.386 -30.193 40.275 -2.34 -30.193 40.275 -2.34 -28.18
3 16 33.513 -6.242 -30.193 36.37 -3.386 -28.18 33.513 -6.242 -28.18
3 16 33.513 -6.242 -30.193 36.37 -3.386 -30.193 36.37 -3.386 -28.18
3 16 36.37 -3.386 -30.193 40.275 -0.855 -30.193 40.275 -2.34 -30.193
3 16 36.37 -3.386 -30.193 34.451 -0.855 -30.193 40.275 -0.855 -30.193
3 16 48.711 -14.891 -30.193 50 -10.144 -12.069 48.711 -14.891 -12.069
3 16 48.711 -14.891 -30.193 50 -10.144 -30.193 50 -10.144 -12.069
3 16 45.258 -18.637 -30.193 48.711 -14.891 -12.069 45.258 -18.637 -12.069
3 16 45.258 -18.637 -30.193 48.711 -14.891 -30.193 48.711 -14.891 -12.069
3 16 40.275 -19.432 -30.193 45.258 -18.637 -12.069 40.275 -19.432 -12.069
3 16 40.275 -19.432 -30.193 45.258 -18.637 -30.193 45.258 -18.637 -12.069
3 16 43.418 -15.593 -12.069 40.275 -16.437 -28.18 40.275 -16.437 -12.069
3 16 43.418 -15.593 -12.069 43.418 -15.593 -28.18 40.275 -16.437 -28.18
3 16 45.721 -13.29 -12.069 43.418 -15.593 -28.18 43.418 -15.593 -12.069
3 16 45.721 -13.29 -12.069 45.721 -13.29 -28.18 43.418 -15.593 -28.18
3 16 46.564 -10.144 -12.069 45.721 -13.29 -28.18 45.721 -13.29 -12.069
3 16 46.564 -10.144 -12.069 46.564 -10.144 -28.18 45.721 -13.29 -28.18
3 16 34.821 -13.29 -12.069 33.978 -10.144 -28.18 33.978 -10.144 -12.069
3 16 34.821 -13.29 -12.069 34.821 -13.29 -28.18 33.978 -10.144 -28.18
3 16 37.125 -15.593 -12.069 34.821 -13.29 -28.18 34.821 -13.29 -12.069
3 16 37.125 -15.593 -12.069 37.125 -15.593 -28.18 34.821 -13.29 -28.18
3 16 40.275 -16.437 -12.069 37.125 -15.593 -28.18 37.125 -15.593 -12.069
3 16 40.275 -16.437 -12.069 40.275 -16.437 -28.18 37.125 -15.593 -28.18
3 16 48.075 -10.144 -30.193 48.711 -14.891 -30.193 47.029 -14.045 -30.193
3 16 48.075 -10.144 -30.193 50 -10.144 -30.193 48.711 -14.891 -30.193
3 16 47.029 -14.045 -30.193 45.258 -18.637 -30.193 44.173 -16.901 -30.193
3 16 47.029 -14.045 -30.193 48.711 -14.891 -30.193 45.258 -18.637 -30.193
3 16 44.173 -16.901 -30.193 40.275 -19.432 -30.193 40.275 -17.947 -30.193
3 16 44.173 -16.901 -30.193 45.258 -18.637 -30.193 40.275 -19.432 -30.193
3 16 40.275 -16.437 -28.18 44.173 -16.901 -28.18 40.275 -17.947 -28.18
3 16 40.275 -16.437 -28.18 43.418 -15.593 -28.18 44.173 -16.901 -28.18
3 16 43.418 -15.593 -28.18 47.029 -14.045 -28.18 44.173 -16.901 -28.18
3 16 43.418 -15.593 -28.18 45.721 -13.29 -28.18 47.029 -14.045 -28.18
3 16 45.721 -13.29 -28.18 48.075 -10.144 -28.18 47.029 -14.045 -28.18
3 16 45.721 -13.29 -28.18 46.564 -10.144 -28.18 48.075 -10.144 -28.18
3 16 48.075 -10.144 -30.193 47.029 -14.045 -28.18 48.075 -10.144 -28.18
3 16 48.075 -10.144 -30.193 47.029 -14.045 -30.193 47.029 -14.045 -28.18
3 16 47.029 -14.045 -30.193 44.173 -16.901 -28.18 47.029 -14.045 -28.18
3 16 47.029 -14.045 -30.193 44.173 -16.901 -30.193 44.173 -16.901 -28.18
3 16 44.173 -16.901 -30.193 40.275 -17.947 -28.18 44.173 -16.901 -28.18
3 16 44.173 -16.901 -30.193 40.275 -17.947 -30.193 40.275 -17.947 -28.18
3 16 33.978 -10.144 -28.18 33.513 -14.045 -28.18 32.468 -10.144 -28.18
3 16 33.978 -10.144 -28.18 34.821 -13.29 -28.18 33.513 -14.045 -28.18
3 16 34.821 -13.29 -28.18 36.37 -16.901 -28.18 33.513 -14.045 -28.18
3 16 34.821 -13.29 -28.18 37.125 -15.593 -28.18 36.37 -16.901 -28.18
3 16 37.125 -15.593 -28.18 40.275 -17.947 -28.18 36.37 -16.901 -28.18
3 16 37.125 -15.593 -28.18 40.275 -16.437 -28.18 40.275 -17.947 -28.18
3 16 33.513 -14.045 -30.193 32.468 -10.144 -28.18 33.513 -14.045 -28.18
3 16 33.513 -14.045 -30.193 32.468 -10.144 -30.193 32.468 -10.144 -28.18
3 16 40.275 -17.947 -30.193 36.37 -16.901 -28.18 40.275 -17.947 -28.18
3 16 40.275 -17.947 -30.193 36.37 -16.901 -30.193 36.37 -16.901 -28.18
3 16 36.37 -16.901 -30.193 33.513 -14.045 -28.18 36.37 -16.901 -28.18
3 16 36.37 -16.901 -30.193 33.513 -14.045 -30.193 33.513 -14.045 -28.18
3 16 36.37 -16.901 -30.193 40.275 -19.432 -30.193 34.451 -19.432 -30.193
3 16 36.37 -16.901 -30.193 40.275 -17.947 -30.193 40.275 -19.432 -30.193
3 16 34.451 -19.432 -30.193 40.275 -19.432 -12.069 34.451 -19.432 -12.069
3 16 34.451 -19.432 -30.193 40.275 -19.432 -30.193 40.275 -19.432 -12.069
3 16 20.143 -3.851 -12.069 17 -4.694 -28.179 20.143 -3.851 -28.179
3 16 20.143 -3.851 -12.069 17 -4.694 -12.069 17 -4.694 -28.179
3 16 14.697 -6.997 -12.069 17 -4.694 -28.179 17 -4.694 -12.069
3 16 14.697 -6.997 -12.069 14.697 -6.997 -28.179 17 -4.694 -28.179
3 16 14.697 -6.997 -12.069 13.854 -10.144 -28.179 14.697 -6.997 -28.179
3 16 14.697 -6.997 -12.069 13.854 -10.144 -12.069 13.854 -10.144 -28.179
3 16 26.44 -10.144 -12.069 25.597 -6.997 -28.179 26.44 -10.144 -28.179
3 16 26.44 -10.144 -12.069 25.597 -6.997 -12.069 25.597 -6.997 -28.179
3 16 25.597 -6.997 -12.069 23.293 -4.694 -28.179 25.597 -6.997 -28.179
3 16 25.597 -6.997 -12.069 23.293 -4.694 -12.069 23.293 -4.694 -28.179
3 16 23.293 -4.694 -12.069 20.143 -3.851 -28.179 23.293 -4.694 -28.179
3 16 23.293 -4.694 -12.069 20.143 -3.851 -12.069 20.143 -3.851 -28.179
3 16 20.143 -2.34 -28.179 17 -4.694 -28.179 16.245 -3.386 -28.179
3 16 20.143 -2.34 -28.179 20.143 -3.851 -28.179 17 -4.694 -28.179
3 16 15.198 -4.077 -28.207 17 -4.694 -28.179 14.697 -6.997 -28.179
3 16 15.198 -4.077 -28.207 16.245 -3.386 -28.179 17 -4.694 -28.179
3 16 11.707 -4.077 -28.179 13.854 -10.144 -28.179 11.707 -16.16 -28.179
3 16 16.245 -3.386 -30.193 15.198 -4.077 -28.207 15.198 -4.077 -30.221
3 16 16.245 -3.386 -30.193 16.245 -3.386 -28.179 15.198 -4.077 -28.207
3 16 20.143 -2.34 -30.193 16.245 -3.386 -28.179 16.245 -3.386 -30.193
3 16 20.143 -2.34 -30.193 20.143 -2.34 -28.179 16.245 -3.386 -28.179
3 16 27.95 -10.144 -28.179 25.597 -6.997 -28.179 26.905 -6.242 -28.179
3 16 27.95 -10.144 -28.179 26.44 -10.144 -28.179 25.597 -6.997 -28.179
3 16 26.905 -6.242 -28.179 23.293 -4.694 -28.179 24.048 -3.386 -28.179
3 16 26.905 -6.242 -28.179 25.597 -6.997 -28.179 23.293 -4.694 -28.179
3 16 24.048 -3.386 -28.179 20.143 -3.851 -28.179 20.143 -2.34 -28.179
3 16 24.048 -3.386 -28.179 23.293 -4.694 -28.179 20.143 -3.851 -28.179
3 16 27.95 -10.144 -28.179 26.905 -6.242 -30.193 27.95 -10.144 -30.193
3 16 27.95 -10.144 -28.179 26.905 -6.242 -28.179 26.905 -6.242 -30.193
3 16 24.048 -3.386 -30.193 20.143 -2.34 -28.179 20.143 -2.34 -30.193
3 16 24.048 -3.386 -30.193 24.048 -3.386 -28.179 20.143 -2.34 -28.179
3 16 26.905 -6.242 -30.193 24.048 -3.386 -28.179 24.048 -3.386 -30.193
3 16 26.905 -6.242 -30.193 26.905 -6.242 -28.179 24.048 -3.386 -28.179
3 16 20.143 -0.855 -30.193 24.048 -3.386 -30.193 20.143 -2.34 -30.193
3 16 20.143 -0.855 -30.193 25.967 -0.855 -30.193 24.048 -3.386 -30.193
3 16 34.451 -0.855 -30.193 24.048 -3.386 -30.193 25.967 -0.855 -30.193
3 16 34.451 -0.855 -30.193 36.37 -3.386 -30.193 24.048 -3.386 -30.193
3 16 17 -15.593 -28.179 20.143 -17.947 -28.179 16.245 -16.901 -28.179
3 16 17 -15.593 -28.179 20.143 -16.437 -28.179 20.143 -17.947 -28.179
3 16 15.198 -16.16 -28.179 11.707 -16.16 -28.179 14.697 -13.29 -28.179
3 16 13.854 -10.144 -28.179 14.697 -13.29 -28.179 11.707 -16.16 -28.179
3 16 16.245 -16.901 -28.179 20.143 -17.947 -30.193 16.245 -16.901 -30.193
3 16 16.245 -16.901 -28.179 20.143 -17.947 -28.179 20.143 -17.947 -30.193
3 16 25.597 -13.29 -28.179 27.95 -10.144 -28.179 26.905 -14.045 -28.179
3 16 25.597 -13.29 -28.179 26.44 -10.144 -28.179 27.95 -10.144 -28.179
3 16 23.293 -15.593 -28.179 26.905 -14.045 -28.179 24.048 -16.901 -28.179
3 16 23.293 -15.593 -28.179 25.597 -13.29 -28.179 26.905 -14.045 -28.179
3 16 20.143 -16.437 -28.179 24.048 -16.901 -28.179 20.143 -17.947 -28.179
3 16 20.143 -16.437 -28.179 23.293 -15.593 -28.179 24.048 -16.901 -28.179
3 16 26.905 -14.045 -30.193 27.95 -10.144 -28.179 27.95 -10.144 -30.193
3 16 26.905 -14.045 -30.193 26.905 -14.045 -28.179 27.95 -10.144 -28.179
3 16 20.143 -17.947 -28.179 24.048 -16.901 -30.193 20.143 -17.947 -30.193
3 16 20.143 -17.947 -28.179 24.048 -16.901 -28.179 24.048 -16.901 -30.193
3 16 24.048 -16.901 -28.179 26.905 -14.045 -30.193 24.048 -16.901 -30.193
3 16 24.048 -16.901 -28.179 26.905 -14.045 -28.179 26.905 -14.045 -30.193
3 16 32.468 -10.144 -30.193 26.905 -14.045 -30.193 27.95 -10.144 -30.193
3 16 32.468 -10.144 -30.193 33.513 -14.045 -30.193 26.905 -14.045 -30.193
3 16 33.513 -14.045 -30.193 24.048 -16.901 -30.193 26.905 -14.045 -30.193
3 16 33.513 -14.045 -30.193 36.37 -16.901 -30.193 24.048 -16.901 -30.193
3 16 20.143 -19.432 -12.069 15.196 -19.432 -30.193 20.143 -19.432 -30.193
3 16 20.143 -19.432 -12.069 13.433 -19.432 -12.069 15.196 -19.432 -30.193
3 16 17 -15.593 -28.179 20.143 -16.437 -12.069 20.143 -16.437 -28.179
3 16 17 -15.593 -28.179 17 -15.593 -12.069 20.143 -16.437 -12.069
3 16 17 -15.593 -12.069 14.697 -13.29 -28.179 14.697 -13.29 -12.069
3 16 17 -15.593 -12.069 17 -15.593 -28.179 14.697 -13.29 -28.179
3 16 13.854 -10.144 -28.179 14.697 -13.29 -12.069 14.697 -13.29 -28.179
3 16 13.854 -10.144 -28.179 13.854 -10.144 -12.069 14.697 -13.29 -12.069
3 16 25.597 -13.29 -28.179 26.44 -10.144 -12.069 26.44 -10.144 -28.179
3 16 25.597 -13.29 -28.179 25.597 -13.29 -12.069 26.44 -10.144 -12.069
3 16 23.293 -15.593 -28.179 25.597 -13.29 -12.069 25.597 -13.29 -28.179
3 16 23.293 -15.593 -28.179 23.293 -15.593 -12.069 25.597 -13.29 -12.069
3 16 20.143 -16.437 -28.179 23.293 -15.593 -12.069 23.293 -15.593 -28.179
3 16 20.143 -16.437 -28.179 20.143 -16.437 -12.069 23.293 -15.593 -12.069
3 16 25.967 -19.432 -12.069 20.143 -19.432 -30.193 25.967 -19.432 -30.193
3 16 25.967 -19.432 -12.069 20.143 -19.432 -12.069 20.143 -19.432 -30.193
3 16 24.048 -3.386 -30.193 33.513 -6.242 -30.193 26.905 -6.242 -30.193
3 16 24.048 -3.386 -30.193 36.37 -3.386 -30.193 33.513 -6.242 -30.193
3 16 26.905 -6.242 -30.193 32.468 -10.144 -30.193 27.95 -10.144 -30.193
3 16 26.905 -6.242 -30.193 33.513 -6.242 -30.193 32.468 -10.144 -30.193
3 16 25.967 -19.432 -30.193 36.37 -16.901 -30.193 34.451 -19.432 -30.193
3 16 25.967 -19.432 -30.193 24.048 -16.901 -30.193 36.37 -16.901 -30.193
3 16 37.024 -2.063 -5.624 40.275 -2.063 -8.07 36.237 -2.063 -6.987
3 16 37.024 -2.063 -5.624 40.275 -2.063 -6.496 40.275 -2.063 -8.07
3 16 34.641 -2.063 -3.241 36.237 -2.063 -6.987 33.278 -2.063 -4.028
3 16 34.641 -2.063 -3.241 37.024 -2.063 -5.624 36.237 -2.063 -6.987
3 16 33.769 -2.063 0.014 33.278 -2.063 -4.028 32.195 -2.063 0.014
3 16 33.769 -2.063 0.014 34.641 -2.063 -3.241 33.278 -2.063 -4.028
3 16 33.318 -0.05 -4.005 32.195 -2.063 0.014 33.278 -2.063 -4.028
3 16 33.318 -0.05 -4.005 32.242 -0.05 0.014 32.195 -2.063 0.014
3 16 36.26 -0.05 -6.946 33.278 -2.063 -4.028 36.237 -2.063 -6.987
3 16 36.26 -0.05 -6.946 33.318 -0.05 -4.005 33.278 -2.063 -4.028
3 16 40.275 -0.05 -8.023 36.237 -2.063 -6.987 40.275 -2.063 -8.07
3 16 40.275 -0.05 -8.023 36.26 -0.05 -6.946 36.237 -2.063 -6.987
3 16 45.916 -2.063 -3.241 48.362 -2.063 0.014 47.279 -2.063 -4.028
3 16 45.916 -2.063 -3.241 46.788 -2.063 0.014 48.362 -2.063 0.014
3 16 43.534 -2.063 -5.624 47.279 -2.063 -4.028 44.321 -2.063 -6.987
3 16 43.534 -2.063 -5.624 45.916 -2.063 -3.241 47.279 -2.063 -4.028
3 16 40.275 -2.063 -6.496 44.321 -2.063 -6.987 40.275 -2.063 -8.07
3 16 40.275 -2.063 -6.496 43.534 -2.063 -5.624 44.321 -2.063 -6.987
3 16 48.316 -0.05 0.014 47.279 -2.063 -4.028 48.362 -2.063 0.014
3 16 48.316 -0.05 0.014 47.239 -0.05 -4.005 47.279 -2.063 -4.028
3 16 44.297 -0.05 -6.946 40.275 -2.063 -8.07 44.321 -2.063 -6.987
3 16 44.297 -0.05 -6.946 40.275 -0.05 -8.023 40.275 -2.063 -8.07
3 16 47.239 -0.05 -4.005 44.321 -2.063 -6.987 47.279 -2.063 -4.028
3 16 47.239 -0.05 -4.005 44.297 -0.05 -6.946 44.321 -2.063 -6.987
3 16 40.275 -2.063 6.524 36.237 -2.063 7.014 40.275 -2.063 8.097
3 16 40.275 -2.063 6.524 37.024 -2.063 5.651 36.237 -2.063 7.014
3 16 37.024 -2.063 5.651 33.278 -2.063 4.056 36.237 -2.063 7.014
3 16 37.024 -2.063 5.651 34.641 -2.063 3.269 33.278 -2.063 4.056
3 16 34.641 -2.063 3.269 32.195 -2.063 0.014 33.278 -2.063 4.056
3 16 34.641 -2.063 3.269 33.769 -2.063 0.014 32.195 -2.063 0.014
3 16 32.242 -0.05 0.014 33.278 -2.063 4.056 32.195 -2.063 0.014
3 16 32.242 -0.05 0.014 33.318 -0.05 4.032 33.278 -2.063 4.056
3 16 33.318 -0.05 4.032 36.237 -2.063 7.014 33.278 -2.063 4.056
3 16 33.318 -0.05 4.032 36.26 -0.05 6.974 36.237 -2.063 7.014
3 16 36.26 -0.05 6.974 40.275 -2.063 8.097 36.237 -2.063 7.014
3 16 36.26 -0.05 6.974 40.275 -0.05 8.051 40.275 -2.063 8.097
3 16 46.788 -2.063 0.014 47.279 -2.063 4.056 48.362 -2.063 0.014
3 16 46.788 -2.063 0.014 45.916 -2.063 3.269 47.279 -2.063 4.056
3 16 45.916 -2.063 3.269 44.321 -2.063 7.014 47.279 -2.063 4.056
3 16 45.916 -2.063 3.269 43.534 -2.063 5.651 44.321 -2.063 7.014
3 16 43.534 -2.063 5.651 40.275 -2.063 8.097 44.321 -2.063 7.014
3 16 43.534 -2.063 5.651 40.275 -2.063 6.524 40.275 -2.063 8.097
3 16 47.239 -0.05 4.032 48.362 -2.063 0.014 47.279 -2.063 4.056
3 16 47.239 -0.05 4.032 48.316 -0.05 0.014 48.362 -2.063 0.014
3 16 40.275 -0.05 8.051 44.321 -2.063 7.014 40.275 -2.063 8.097
3 16 40.275 -0.05 8.051 44.297 -0.05 6.974 44.321 -2.063 7.014
3 16 44.297 -0.05 6.974 47.279 -2.063 4.056 44.321 -2.063 7.014
3 16 44.297 -0.05 6.974 47.239 -0.05 4.032 47.279 -2.063 4.056
3 16 37.024 -2.063 5.651 40.275 -18.174 6.524 37.024 -18.174 5.652
3 16 37.024 -2.063 5.651 40.275 -2.063 6.524 40.275 -18.174 6.524
3 16 34.641 -2.063 3.269 37.024 -18.174 5.652 34.641 -18.174 3.269
3 16 34.641 -2.063 3.269 37.024 -2.063 5.651 37.024 -18.174 5.652
3 16 33.769 -2.063 0.014 34.641 -18.174 3.269 33.769 -18.174 0.014
3 16 33.769 -2.063 0.014 34.641 -2.063 3.269 34.641 -18.174 3.269
3 16 45.916 -2.063 3.269 46.789 -18.174 0.014 45.917 -18.174 3.269
3 16 45.916 -2.063 3.269 46.788 -2.063 0.014 46.789 -18.174 0.014
3 16 43.534 -2.063 5.651 45.917 -18.174 3.269 43.534 -18.174 5.652
3 16 43.534 -2.063 5.651 45.916 -2.063 3.269 45.917 -18.174 3.269
3 16 40.275 -2.063 6.524 43.534 -18.174 5.652 40.275 -18.174 6.524
3 16 40.275 -2.063 6.524 43.534 -2.063 5.651 43.534 -18.174 5.652
3 16 40.275 -2.063 -6.496 37.024 -18.174 -5.624 40.275 -18.174 -6.496
3 16 40.275 -2.063 -6.496 37.024 -2.063 -5.624 37.024 -18.174 -5.624
3 16 37.024 -2.063 -5.624 34.641 -18.174 -3.241 37.024 -18.174 -5.624
3 16 37.024 -2.063 -5.624 34.641 -2.063 -3.241 34.641 -18.174 -3.241
3 16 34.641 -2.063 -3.241 33.769 -18.174 0.014 34.641 -18.174 -3.241
3 16 34.641 -2.063 -3.241 33.769 -2.063 0.014 33.769 -18.174 0.014
3 16 46.788 -2.063 0.014 45.917 -18.174 -3.241 46.789 -18.174 0.014
3 16 46.788 -2.063 0.014 45.916 -2.063 -3.241 45.917 -18.174 -3.241
3 16 45.916 -2.063 -3.241 43.534 -18.174 -5.624 45.917 -18.174 -3.241
3 16 45.916 -2.063 -3.241 43.534 -2.063 -5.624 43.534 -18.174 -5.624
3 16 43.534 -2.063 -5.624 40.275 -18.174 -6.496 43.534 -18.174 -5.624
3 16 43.534 -2.063 -5.624 40.275 -2.063 -6.496 40.275 -18.174 -6.496
3 16 40.275 -18.174 -6.496 36.237 -18.174 -6.987 40.275 -18.174 -8.07
3 16 40.275 -18.174 -6.496 37.024 -18.174 -5.624 36.237 -18.174 -6.987
3 16 37.024 -18.174 -5.624 33.278 -18.174 -4.028 36.237 -18.174 -6.987
3 16 37.024 -18.174 -5.624 34.641 -18.174 -3.241 33.278 -18.174 -4.028
3 16 34.641 -18.174 -3.241 32.195 -18.174 0.014 33.278 -18.174 -4.028
3 16 34.641 -18.174 -3.241 33.769 -18.174 0.014 32.195 -18.174 0.014
3 16 32.242 -20.187 0.014 33.278 -18.174 -4.028 32.195 -18.174 0.014
3 16 32.242 -20.187 0.014 33.319 -20.187 -4.005 33.278 -18.174 -4.028
3 16 33.319 -20.187 -4.005 36.237 -18.174 -6.987 33.278 -18.174 -4.028
3 16 33.319 -20.187 -4.005 36.26 -20.187 -6.946 36.237 -18.174 -6.987
3 16 36.26 -20.187 -6.946 40.275 -18.174 -8.07 36.237 -18.174 -6.987
3 16 36.26 -20.187 -6.946 40.275 -20.187 -8.023 40.275 -18.174 -8.07
3 16 46.789 -18.174 0.014 47.279 -18.174 -4.028 48.362 -18.174 0.014
3 16 46.789 -18.174 0.014 45.917 -18.174 -3.241 47.279 -18.174 -4.028
3 16 45.917 -18.174 -3.241 44.321 -18.174 -6.987 47.279 -18.174 -4.028
3 16 45.917 -18.174 -3.241 43.534 -18.174 -5.624 44.321 -18.174 -6.987
3 16 43.534 -18.174 -5.624 40.275 -18.174 -8.07 44.321 -18.174 -6.987
3 16 43.534 -18.174 -5.624 40.275 -18.174 -6.496 40.275 -18.174 -8.07
3 16 47.239 -20.187 -4.005 48.362 -18.174 0.014 47.279 -18.174 -4.028
3 16 47.239 -20.187 -4.005 48.315 -20.187 0.014 48.362 -18.174 0.014
3 16 40.275 -20.187 -8.023 44.321 -18.174 -6.987 40.275 -18.174 -8.07
3 16 40.275 -20.187 -8.023 44.297 -20.187 -6.946 44.321 -18.174 -6.987
3 16 44.297 -20.187 -6.946 47.279 -18.174 -4.028 44.321 -18.174 -6.987
3 16 44.297 -20.187 -6.946 47.239 -20.187 -4.005 47.279 -18.174 -4.028
3 16 37.024 -18.174 5.652 40.275 -18.174 8.097 36.237 -18.174 7.014
3 16 37.024 -18.174 5.652 40.275 -18.174 6.524 40.275 -18.174 8.097
3 16 34.641 -18.174 3.269 36.237 -18.174 7.014 33.278 -18.174 4.056
3 16 34.641 -18.174 3.269 37.024 -18.174 5.652 36.237 -18.174 7.014
3 16 33.769 -18.174 0.014 33.278 -18.174 4.056 32.195 -18.174 0.014
3 16 33.769 -18.174 0.014 34.641 -18.174 3.269 33.278 -18.174 4.056
3 16 33.319 -20.187 4.032 32.195 -18.174 0.014 33.278 -18.174 4.056
3 16 33.319 -20.187 4.032 32.242 -20.187 0.014 32.195 -18.174 0.014
3 16 36.26 -20.187 6.974 33.278 -18.174 4.056 36.237 -18.174 7.014
3 16 36.26 -20.187 6.974 33.319 -20.187 4.032 33.278 -18.174 4.056
3 16 40.275 -20.187 8.05 36.237 -18.174 7.014 40.275 -18.174 8.097
3 16 40.275 -20.187 8.05 36.26 -20.187 6.974 36.237 -18.174 7.014
3 16 45.917 -18.174 3.269 48.362 -18.174 0.014 47.279 -18.174 4.056
3 16 45.917 -18.174 3.269 46.789 -18.174 0.014 48.362 -18.174 0.014
3 16 43.534 -18.174 5.652 47.279 -18.174 4.056 44.321 -18.174 7.014
3 16 43.534 -18.174 5.652 45.917 -18.174 3.269 47.279 -18.174 4.056
3 16 40.275 -18.174 6.524 44.321 -18.174 7.014 40.275 -18.174 8.097
3 16 40.275 -18.174 6.524 43.534 -18.174 5.652 44.321 -18.174 7.014
3 16 48.315 -20.187 0.014 47.279 -18.174 4.056 48.362 -18.174 0.014
3 16 48.315 -20.187 0.014 47.239 -20.187 4.032 47.279 -18.174 4.056
3 16 44.297 -20.187 6.974 40.275 -18.174 8.097 44.321 -18.174 7.014
3 16 44.297 -20.187 6.974 40.275 -20.187 8.05 40.275 -18.174 8.097
3 16 47.239 -20.187 4.032 44.321 -18.174 7.014 47.279 -18.174 4.056
3 16 47.239 -20.187 4.032 44.297 -20.187 6.974 44.321 -18.174 7.014
3 16 31.928 -0.05 -4.808 32.242 -0.05 0.014 33.318 -0.05 -4.005
3 16 31.928 -0.05 -4.808 30.636 -0.05 0.014 32.242 -0.05 0.014
3 16 35.457 -0.05 -8.337 33.318 -0.05 -4.005 36.26 -0.05 -6.946
3 16 35.457 -0.05 -8.337 31.928 -0.05 -4.808 33.318 -0.05 -4.005
3 16 40.274 -0.05 -9.629 36.26 -0.05 -6.946 40.275 -0.05 -8.023
3 16 40.274 -0.05 -9.629 35.457 -0.05 -8.337 36.26 -0.05 -6.946
3 16 49.922 -0.05 0.014 47.239 -0.05 -4.005 48.316 -0.05 0.014
3 16 49.922 -0.05 0.014 48.63 -0.05 -4.808 47.239 -0.05 -4.005
3 16 45.1 -0.05 -8.337 40.275 -0.05 -8.023 44.297 -0.05 -6.946
3 16 45.1 -0.05 -8.337 40.274 -0.05 -9.629 40.275 -0.05 -8.023
3 16 48.63 -0.05 -4.808 44.297 -0.05 -6.946 47.239 -0.05 -4.005
3 16 48.63 -0.05 -4.808 45.1 -0.05 -8.337 44.297 -0.05 -6.946
3 16 30.636 -0.05 0.014 33.318 -0.05 4.032 32.242 -0.05 0.014
3 16 30.636 -0.05 0.014 31.928 -0.05 4.835 33.318 -0.05 4.032
3 16 31.928 -0.05 4.835 36.26 -0.05 6.974 33.318 -0.05 4.032
3 16 31.928 -0.05 4.835 35.476 -0.05 8.365 36.26 -0.05 6.974
3 16 35.476 -0.05 8.365 40.275 -0.05 8.051 36.26 -0.05 6.974
3 16 35.476 -0.05 8.365 40.293 -0.05 9.657 40.275 -0.05 8.051
3 16 48.63 -0.05 4.835 48.316 -0.05 0.014 47.239 -0.05 4.032
3 16 48.63 -0.05 4.835 49.922 -0.05 0.014 48.316 -0.05 0.014
3 16 40.293 -0.05 9.657 44.297 -0.05 6.974 40.275 -0.05 8.051
3 16 40.293 -0.05 9.657 45.1 -0.05 8.365 44.297 -0.05 6.974
3 16 45.1 -0.05 8.365 47.239 -0.05 4.032 44.297 -0.05 6.974
3 16 45.1 -0.05 8.365 48.63 -0.05 4.835 47.239 -0.05 4.032
3 16 30.636 -20.187 0.014 33.319 -20.187 -4.005 32.242 -20.187 0.014
3 16 30.636 -20.187 0.014 31.928 -20.187 -4.808 33.319 -20.187 -4.005
3 16 31.928 -20.187 -4.808 36.26 -20.187 -6.946 33.319 -20.187 -4.005
3 16 31.928 -20.187 -4.808 35.457 -20.187 -8.337 36.26 -20.187 -6.946
3 16 35.457 -20.187 -8.337 40.275 -20.187 -8.023 36.26 -20.187 -6.946
3 16 35.457 -20.187 -8.337 40.274 -20.187 -9.629 40.275 -20.187 -8.023
3 16 48.63 -20.187 -4.808 48.315 -20.187 0.014 47.239 -20.187 -4.005
3 16 48.63 -20.187 -4.808 50 -20.187 0.014 48.315 -20.187 0.014
3 16 40.274 -20.187 -9.629 44.297 -20.187 -6.946 40.275 -20.187 -8.023
3 16 40.274 -20.187 -9.629 45.1 -20.187 -8.337 44.297 -20.187 -6.946
3 16 45.1 -20.187 -8.337 47.239 -20.187 -4.005 44.297 -20.187 -6.946
3 16 45.1 -20.187 -8.337 48.63 -20.187 -4.808 47.239 -20.187 -4.005
3 16 31.928 -20.187 4.835 32.242 -20.187 0.014 33.319 -20.187 4.032
3 16 31.928 -20.187 4.835 30.636 -20.187 0.014 32.242 -20.187 0.014
3 16 35.457 -20.187 8.365 33.319 -20.187 4.032 36.26 -20.187 6.974
3 16 35.457 -20.187 8.365 31.928 -20.187 4.835 33.319 -20.187 4.032
3 16 40.274 -20.187 9.657 36.26 -20.187 6.974 40.275 -20.187 8.05
3 16 40.274 -20.187 9.657 35.457 -20.187 8.365 36.26 -20.187 6.974
3 16 48.63 -20.187 4.835 48.315 -20.187 0.014 50 -20.187 0.014
3 16 48.63 -20.187 4.835 47.239 -20.187 4.032 48.315 -20.187 0.014
3 16 45.1 -20.187 8.365 40.275 -20.187 8.05 44.297 -20.187 6.974
3 16 45.1 -20.187 8.365 40.274 -20.187 9.657 40.275 -20.187 8.05
3 16 48.63 -20.187 4.835 44.297 -20.187 6.974 47.239 -20.187 4.032
3 16 48.63 -20.187 4.835 45.1 -20.187 8.365 44.297 -20.187 6.974
3 16 48.63 -10.127 -4.808 50 -10.144 -12.069 50 -10.144 0.014
3 16 30.636 -20.187 0.014 31.918 -3.318 4.835 30.636 -3.314 0.014
3 16 30.636 -20.187 0.014 31.928 -20.187 4.835 31.918 -3.318 4.835
3 16 31.928 -20.187 -4.808 30.636 -3.314 0.014 31.928 -3.318 -4.808
3 16 31.928 -20.187 -4.808 30.636 -20.187 0.014 30.636 -3.314 0.014
3 16 35.457 -20.187 -8.337 31.928 -3.318 -4.808 35.457 -3.318 -8.337
3 16 35.457 -20.187 -8.337 31.928 -20.187 -4.808 31.928 -3.318 -4.808
3 16 40.274 -20.187 -9.629 35.457 -3.318 -8.337 40.275 -3.318 -9.629
3 16 40.274 -20.187 -9.629 35.457 -20.187 -8.337 35.457 -3.318 -8.337
3 16 47.241 -10.16 -6.195 48.63 -20.187 -4.808 45.1 -20.187 -8.337
3 16 47.241 -10.16 -6.195 48.63 -10.127 -4.808 48.63 -20.187 -4.808
3 16 48.63 -20.187 -4.808 50 -10.144 0.014 50 -20.187 0.014
3 16 48.63 -20.187 -4.808 48.63 -10.127 -4.808 50 -10.144 0.014
3 16 43.599 -4.148 -8.748 40.274 -20.187 -9.629 40.275 -3.318 -9.629
3 16 45.1 -5.726 -8.337 40.274 -20.187 -9.629 43.599 -4.148 -8.748
3 16 40.274 -20.187 -9.629 45.1 -5.726 -8.337 45.1 -20.187 -8.337
3 16 31.928 -20.187 4.835 35.467 -3.318 8.365 31.918 -3.318 4.835
3 16 31.928 -20.187 4.835 35.457 -20.187 8.365 35.467 -3.318 8.365
3 16 40.274 -20.187 9.657 35.467 -3.318 8.365 35.457 -20.187 8.365
3 16 40.274 -20.187 9.657 40.284 -3.314 9.657 35.467 -3.318 8.365
3 16 40.274 -20.187 9.657 43.599 -4.148 8.795 40.284 -3.314 9.657
3 16 40.274 -20.187 9.657 45.109 -5.734 8.365 43.599 -4.148 8.795
3 16 45.1 -20.187 8.365 45.109 -5.734 8.365 40.274 -20.187 9.657
3 16 50 -10.144 0.014 48.63 -20.187 4.835 50 -20.187 0.014
3 16 50 -10.144 0.014 48.63 -10.135 4.835 48.63 -20.187 4.835
3 16 48.63 -20.187 4.835 47.261 -10.143 6.199 45.1 -20.187 8.365
3 16 48.63 -20.187 4.835 48.63 -10.135 4.835 47.261 -10.143 6.199
3 16 25.597 -13.29 -12.069 37.125 -15.593 -12.069 34.821 -13.29 -12.069
3 16 25.597 -13.29 -12.069 23.293 -15.593 -12.069 37.125 -15.593 -12.069
3 16 26.44 -10.144 -12.069 34.821 -13.29 -12.069 33.978 -10.144 -12.069
3 16 26.44 -10.144 -12.069 25.597 -13.29 -12.069 34.821 -13.29 -12.069
3 16 25.597 -6.997 -12.069 33.978 -10.144 -12.069 34.821 -6.997 -12.069
3 16 25.597 -6.997 -12.069 26.44 -10.144 -12.069 33.978 -10.144 -12.069
3 16 37.125 -4.694 -12.069 40.275 -3.851 -12.069 40.275 -3.322 -12.069
3 16 40.275 -3.851 -12.069 43.599 -4.148 -12.069 40.275 -3.322 -12.069
3 16 40.275 -3.851 -12.069 43.418 -4.694 -12.069 43.599 -4.148 -12.069
3 16 45.721 -6.997 -12.069 43.599 -4.148 -12.069 43.418 -4.694 -12.069
3 16 45.721 -6.997 -12.069 46.478 -7.172 -12.069 43.599 -4.148 -12.069
3 16 46.564 -10.144 -12.069 46.478 -7.172 -12.069 45.721 -6.997 -12.069
3 16 46.564 -10.144 -12.069 47.239 -10.144 -12.069 46.478 -7.172 -12.069
3 16 47.239 -10.144 -12.069 48.711 -14.891 -12.069 50 -10.144 -12.069
3 16 48.711 -14.891 -12.069 46.564 -10.144 -12.069 45.721 -13.29 -12.069
3 16 46.564 -10.144 -12.069 48.711 -14.891 -12.069 47.239 -10.144 -12.069
3 16 43.418 -15.593 -12.069 48.711 -14.891 -12.069 45.721 -13.29 -12.069
3 16 43.418 -15.593 -12.069 45.258 -18.637 -12.069 48.711 -14.891 -12.069
3 16 43.418 -15.593 -12.069 40.275 -19.432 -12.069 45.258 -18.637 -12.069
3 16 43.418 -15.593 -12.069 40.275 -16.437 -12.069 40.275 -19.432 -12.069
3 16 37.125 -15.593 -12.069 40.275 -19.432 -12.069 40.275 -16.437 -12.069
3 16 37.125 -15.593 -12.069 34.451 -19.432 -12.069 40.275 -19.432 -12.069
3 16 17 -4.694 -12.069 20.143 -3.851 -12.069 13.433 -3.322 -12.069
3 16 14.697 -13.29 -12.069 13.854 -10.144 -12.069 13.433 -19.432 -12.069
3 16 20.143 -19.432 -12.069 17 -15.593 -12.069 13.433 -19.432 -12.069
3 16 20.143 -19.432 -12.069 20.143 -16.437 -12.069 17 -15.593 -12.069
3 16 20.143 -19.432 -12.069 23.293 -15.593 -12.069 20.143 -16.437 -12.069
3 16 20.143 -19.432 -12.069 25.967 -19.432 -12.069 23.293 -15.593 -12.069
3 16 16.245 -16.901 -28.179 15.198 -16.16 -30.193 15.198 -16.16 -28.179
3 16 16.245 -16.901 -28.179 16.245 -16.901 -30.193 15.198 -16.16 -30.193
3 16 11.707 -16.16 -28.179 15.198 -16.16 -30.193 11.327 -16.16 -30.193
3 16 11.707 -16.16 -28.179 15.198 -16.16 -28.179 15.198 -16.16 -30.193
3 16 11.707 -4.077 -28.179 15.198 -4.077 -30.221 15.198 -4.077 -28.207
3 16 11.707 -4.077 -28.179 11.327 -4.077 -30.193 15.198 -4.077 -30.221
3 16 7.824 -18.173 -17.118 11.327 -16.16 -30.193 11.327 -19.432 -30.193
3 16 7.824 -18.173 -17.118 6.293 -16.16 -11.404 11.327 -16.16 -30.193
3 16 6.293 -18.173 0.014 6.293 -16.16 -11.404 6.293 -18.173 -11.404
3 16 6.293 -18.173 0.014 6.293 -16.16 0.014 6.293 -16.16 -11.404
3 16 5.091 -18.173 3.713 5.946 -16.16 1.863 5.946 -18.173 1.863
3 16 5.091 -18.173 3.713 5.091 -16.16 3.713 5.946 -16.16 1.863
3 16 1.945 -18.173 5.999 3.709 -16.16 5.104 3.709 -18.173 5.104
3 16 1.945 -18.173 5.999 1.945 -16.16 5.999 3.709 -16.16 5.104
3 16 0 -18.173 6.281 1.945 -16.16 5.999 1.945 -18.173 5.999
3 16 0 -18.173 6.281 0 -16.16 6.281 1.945 -16.16 5.999
3 16 11.707 -16.16 12.096 1.945 -16.16 5.999 0 -16.16 6.281
3 16 11.707 -16.16 12.096 3.709 -16.16 5.104 1.945 -16.16 5.999
3 16 11.707 -16.16 12.096 5.946 -16.16 1.863 5.091 -16.16 3.713
3 16 6.293 -16.16 -11.404 6.293 -16.16 0.014 11.707 -16.16 12.096
3 16 6.293 -18.173 -11.404 7.803 -18.173 0.014 6.293 -18.173 0.014
3 16 6.293 -18.173 -11.404 7.803 -18.173 -11.736 7.803 -18.173 0.014
3 16 5.091 -18.173 3.713 7.477 -18.173 2.33 6.642 -18.173 4.645
3 16 5.091 -18.173 3.713 5.946 -18.173 1.863 7.477 -18.173 2.33
3 16 3.709 -18.173 5.104 2.99 -18.173 7.453 1.945 -18.173 5.999
3 16 3.709 -18.173 5.104 5.007 -18.173 6.298 2.99 -18.173 7.453
3 16 1.945 -18.173 5.999 0 -18.173 7.873 0 -18.173 6.281
3 16 1.945 -18.173 5.999 2.99 -18.173 7.453 0 -18.173 7.873
3 16 7.803 -20.187 -9.09 8.794 -20.237 0.014 7.803 -20.237 0.014
3 16 7.803 -20.187 -9.09 8.794 -20.237 -11.902 8.794 -20.237 0.014
3 16 7.312 -20.237 2.307 7.418 -20.237 5.112 6.313 -20.237 4.6
3 16 7.312 -20.237 2.307 8.36 -20.237 2.563 7.418 -20.237 5.112
3 16 4.842 -20.237 6.275 3.513 -20.237 8.181 2.99 -20.237 7.453
3 16 4.842 -20.237 6.275 5.656 -20.237 6.895 3.513 -20.237 8.181
3 16 2.99 -20.237 7.453 0 -20.237 8.81 0 -20.237 7.873
3 16 2.99 -20.237 7.453 3.513 -20.237 8.181 0 -20.237 8.81
3 16 7.803 -18.173 0.014 7.803 -20.187 -9.09 7.803 -20.237 0.014
3 16 7.803 -18.173 0.014 7.803 -18.173 -11.736 7.803 -20.187 -9.09
3 16 6.642 -18.173 4.645 7.312 -20.237 2.307 6.313 -20.237 4.6
3 16 6.642 -18.173 4.645 7.477 -18.173 2.33 7.312 -20.237 2.307
3 16 2.99 -18.173 7.453 4.842 -20.237 6.275 2.99 -20.237 7.453
3 16 2.99 -18.173 7.453 5.007 -18.173 6.298 4.842 -20.237 6.275
3 16 0 -18.173 7.873 2.99 -20.237 7.453 0 -20.237 7.873
3 16 0 -18.173 7.873 2.99 -18.173 7.453 2.99 -20.237 7.453
3 16 8.794 -20.237 -11.902 9.785 -19.432 0.014 8.794 -20.237 0.014
3 16 8.794 -20.237 -11.902 9.785 -19.432 -12.069 9.785 -19.432 0.014
3 16 9.243 -19.432 2.796 7.418 -20.237 5.112 8.36 -20.237 2.563
3 16 9.243 -19.432 2.796 8.194 -19.432 5.578 7.418 -20.237 5.112
3 16 5.656 -20.237 6.895 4.035 -19.432 8.908 3.513 -20.237 8.181
3 16 5.656 -20.237 6.895 6.305 -19.432 7.491 4.035 -19.432 8.908
`,`3 16 3.513 -20.237 8.181 0 -19.432 9.747 0 -20.237 8.81
3 16 3.513 -20.237 8.181 4.035 -19.432 8.908 0 -19.432 9.747
3 16 35.457 -3.318 -8.337 13.433 -3.322 -12.069 40.275 -3.322 -12.069
3 16 13.433 -3.322 -12.069 35.457 -3.318 -8.337 31.928 -3.318 -4.808
3 16 43.599 -4.148 12.096 40.275 -3.851 12.096 40.275 -3.322 12.096
3 16 43.599 -4.148 12.096 43.418 -4.694 12.096 40.275 -3.851 12.096
3 16 45.721 -6.997 12.096 43.599 -4.148 12.096 46.478 -7.172 12.096
3 16 45.721 -6.997 12.096 43.418 -4.694 12.096 43.599 -4.148 12.096
3 16 46.564 -10.144 12.096 46.478 -7.172 12.096 47.239 -10.144 12.096
3 16 46.564 -10.144 12.096 45.721 -6.997 12.096 46.478 -7.172 12.096
3 16 48.711 -5.396 -4.808 50 -10.144 0.014 50 -10.144 -12.069
3 16 48.711 -5.396 -30.193 45.258 -1.65 -8.337 48.711 -5.396 -4.808
3 16 48.711 -5.396 -30.193 45.258 -1.65 -30.193 45.258 -1.65 -8.337
3 16 45.258 -1.65 -30.193 40.274 -0.855 -9.629 45.258 -1.65 -8.337
3 16 45.258 -1.65 -30.193 40.275 -0.855 -30.193 40.274 -0.855 -9.629
3 16 34.451 -0.855 -30.193 40.274 -0.855 -9.629 40.275 -0.855 -30.193
3 16 34.451 -0.855 -30.193 35.457 -0.855 -8.337 40.274 -0.855 -9.629
3 16 47.239 -10.144 -12.069 46.342 -7.172 -6.986 46.478 -7.172 -12.069
3 16 47.239 -10.144 -12.069 47.241 -10.16 -6.195 46.342 -7.172 -6.986
3 16 46.342 -7.172 -6.986 45.1 -5.726 -8.337 46.478 -7.172 -12.069
3 16 40.275 -3.318 -9.629 35.457 -3.318 -8.337 40.275 -3.322 -12.069
3 16 43.599 -4.148 12.096 40.284 -3.314 9.657 43.599 -4.148 8.795
3 16 43.599 -4.148 12.096 40.275 -3.322 12.096 40.284 -3.314 9.657
3 16 43.599 -4.148 8.795 45.109 -5.734 8.365 43.599 -4.148 12.096
3 16 46.478 -7.172 6.985 47.239 -10.144 12.096 46.478 -7.172 12.096
3 16 46.478 -7.172 6.985 47.261 -10.143 6.199 47.239 -10.144 12.096
3 16 48.63 -10.127 -4.808 47.239 -10.144 -12.069 50 -10.144 -12.069
3 16 43.599 -4.148 -12.069 45.1 -5.726 -8.337 43.599 -4.148 -8.748
3 16 43.599 -4.148 -12.069 46.478 -7.172 -12.069 45.1 -5.726 -8.337
3 16 40.275 -3.318 -9.629 43.599 -4.148 -12.069 43.599 -4.148 -8.748
3 16 40.275 -3.318 -9.629 40.275 -3.322 -12.069 43.599 -4.148 -12.069
3 16 35.467 -3.318 8.365 40.284 -3.314 9.657 40.275 -3.322 12.096
3 16 45.109 -5.734 8.365 46.478 -7.172 12.096 43.599 -4.148 12.096
3 16 45.109 -5.734 8.365 46.478 -7.172 6.985 46.478 -7.172 12.096
3 16 46.342 -7.172 -6.986 45.1 -20.187 -8.337 45.1 -5.726 -8.337
3 16 46.342 -7.172 -6.986 47.241 -10.16 -6.195 45.1 -20.187 -8.337
3 16 47.261 -10.143 6.199 48.63 -10.135 4.835 47.239 -10.144 12.096
3 16 45.1 -20.187 8.365 46.478 -7.172 6.985 45.109 -5.734 8.365
3 16 47.261 -10.143 6.199 46.478 -7.172 6.985 45.1 -20.187 8.365
3 16 48.711 -5.396 4.835 48.711 -5.396 30.221 50 -10.144 12.096
3 16 45.258 -1.65 8.365 48.711 -5.396 30.221 48.711 -5.396 4.835
3 16 45.258 -1.65 8.365 45.258 -1.65 30.221 48.711 -5.396 30.221
3 16 40.292 -0.855 9.657 45.258 -1.65 30.221 45.258 -1.65 8.365
3 16 40.292 -0.855 9.657 40.275 -0.855 30.221 45.258 -1.65 30.221
3 16 40.292 -0.855 9.657 34.451 -0.855 30.221 40.275 -0.855 30.221
3 16 40.292 -0.855 9.657 35.476 -0.855 8.365 34.451 -0.855 30.221
3 16 25.967 -0.855 30.221 35.476 -0.855 8.365 31.928 -0.855 4.835
3 16 25.967 -0.855 30.221 34.451 -0.855 30.221 35.476 -0.855 8.365
3 16 35.457 -0.855 -8.337 25.967 -0.855 -30.193 31.928 -0.855 -4.808
3 16 35.457 -0.855 -8.337 34.451 -0.855 -30.193 25.967 -0.855 -30.193
3 16 16.245 -3.386 30.221 13.389 -6.242 28.207 16.245 -3.386 28.207
3 16 16.245 -3.386 30.221 13.389 -6.242 30.221 13.389 -6.242 28.207
3 16 13.389 -6.242 30.221 12.344 -10.144 28.207 13.389 -6.242 28.207
3 16 13.389 -6.242 30.221 12.344 -10.144 30.221 12.344 -10.144 28.207
3 16 13.389 -14.045 30.221 16.245 -16.901 28.207 13.389 -14.045 28.207
3 16 13.389 -14.045 30.221 16.245 -16.901 30.221 16.245 -16.901 28.207
3 16 12.344 -10.144 30.221 13.389 -14.045 28.207 12.344 -10.144 28.207
3 16 12.344 -10.144 30.221 13.389 -14.045 30.221 13.389 -14.045 28.207
3 16 12.615 -15.543 30.22 13.389 -14.045 30.221 11.784 -13.767 30.22
3 16 12.615 -15.543 30.22 16.245 -16.901 30.221 13.389 -14.045 30.221
3 16 11.784 -13.767 30.22 12.344 -10.144 30.221 10.801 -10.144 30.22
3 16 11.784 -13.767 30.22 13.389 -14.045 30.221 12.344 -10.144 30.221
3 16 11.784 -6.52 30.22 12.344 -10.144 30.221 13.389 -6.242 30.221
3 16 11.784 -6.52 30.22 10.801 -10.144 30.22 12.344 -10.144 30.221
3 16 12.615 -4.744 30.22 13.389 -6.242 30.221 16.245 -3.386 30.221
3 16 12.615 -4.744 30.22 11.784 -6.52 30.22 13.389 -6.242 30.221
3 16 12.281 -3.816 30.22 16.245 -3.386 30.221 15.16 -0.805 30.22
3 16 12.281 -3.816 30.22 12.615 -4.744 30.22 16.245 -3.386 30.221
3 16 12.281 -16.471 30.22 13.433 -19.432 30.221 15.446 -19.432 30.221
3 16 12.281 -16.471 30.22 11.333 -16.807 30.22 13.433 -19.432 30.221
3 16 11.333 -16.807 30.22 -11.333 -16.807 14.79 -11.333 -16.807 30.22
3 16 11.333 -16.807 30.22 11.333 -16.807 14.79 -11.333 -16.807 14.79
3 16 13.433 -19.432 30.221 -11.333 -16.807 30.22 -13.433 -19.432 30.221
3 16 13.433 -19.432 30.221 11.333 -16.807 30.22 -11.333 -16.807 30.22
3 16 13.433 -3.322 -12.069 13.433 -19.432 12.096 13.433 -19.432 -12.069
3 16 13.433 -3.322 -12.069 13.433 -3.322 12.096 13.433 -19.432 12.096
3 16 6.293 -18.173 -11.404 6.293 -16.16 -11.404 7.824 -18.173 -17.118
3 16 7.824 -19.432 -17.118 7.803 -18.173 -11.736 7.824 -18.173 -17.118
3 16 7.824 -19.432 -17.118 7.803 -20.187 -9.09 7.803 -18.173 -11.736
3 16 6.293 -18.173 -11.404 7.824 -18.173 -17.118 7.803 -18.173 -11.736
3 16 7.824 -19.432 -17.118 7.824 -18.173 -17.118 8.832 -19.432 -20.88
3 16 9.785 -19.432 -12.069 8.794 -20.237 -11.902 8.832 -19.432 -20.88
3 16 8.794 -20.237 -11.902 7.824 -19.432 -17.118 8.832 -19.432 -20.88
3 16 8.794 -20.237 -11.902 7.803 -20.187 -9.09 7.824 -19.432 -17.118
3 16 7.418 -20.237 5.112 6.305 -19.432 7.491 5.656 -20.237 6.895
3 16 7.418 -20.237 5.112 8.194 -19.432 5.578 6.305 -19.432 7.491
3 16 6.313 -20.237 4.6 5.656 -20.237 6.895 4.842 -20.237 6.275
3 16 6.313 -20.237 4.6 7.418 -20.237 5.112 5.656 -20.237 6.895
3 16 6.313 -20.237 4.6 5.007 -18.173 6.298 6.642 -18.173 4.645
3 16 6.313 -20.237 4.6 4.842 -20.237 6.275 5.007 -18.173 6.298
3 16 5.091 -18.173 3.713 5.007 -18.173 6.298 3.709 -18.173 5.104
3 16 5.091 -18.173 3.713 6.642 -18.173 4.645 5.007 -18.173 6.298
3 16 3.709 -18.173 5.104 5.091 -16.16 3.713 5.091 -18.173 3.713
3 16 3.709 -18.173 5.104 3.709 -16.16 5.104 5.091 -16.16 3.713
3 16 8.794 -20.237 0.014 9.243 -19.432 2.796 8.36 -20.237 2.563
3 16 8.794 -20.237 0.014 9.785 -19.432 0.014 9.243 -19.432 2.796
3 16 7.803 -20.237 0.014 8.36 -20.237 2.563 7.312 -20.237 2.307
3 16 7.803 -20.237 0.014 8.794 -20.237 0.014 8.36 -20.237 2.563
3 16 7.803 -20.237 0.014 7.477 -18.173 2.33 7.803 -18.173 0.014
3 16 7.803 -20.237 0.014 7.312 -20.237 2.307 7.477 -18.173 2.33
3 16 6.293 -18.173 0.014 7.477 -18.173 2.33 5.946 -18.173 1.863
3 16 6.293 -18.173 0.014 7.803 -18.173 0.014 7.477 -18.173 2.33
3 16 5.946 -18.173 1.863 6.293 -16.16 0.014 6.293 -18.173 0.014
3 16 5.946 -18.173 1.863 5.946 -16.16 1.863 6.293 -16.16 0.014
3 16 5.091 -16.16 3.713 3.709 -16.16 5.104 11.707 -16.16 12.096
3 16 6.293 -16.16 0.014 5.946 -16.16 1.863 11.707 -16.16 12.096
3 16 13.433 -3.322 12.096 30.636 -3.314 0.014 31.918 -3.318 4.835
3 16 11.707 -16.16 -28.179 6.293 -16.16 -11.404 11.707 -16.16 12.096
3 16 11.707 -4.077 12.096 11.707 -16.16 -28.179 11.707 -16.16 12.096
3 16 11.707 -4.077 -28.179 11.707 -16.16 -28.179 11.707 -4.077 12.096
3 16 48.711 -5.396 -30.193 48.711 -5.396 -4.808 50 -10.144 -12.069
3 16 50 -10.144 0.014 50 -10.144 12.096 48.63 -10.135 4.835
3 16 31.928 -0.05 4.835 30.636 -0.855 0.014 31.928 -0.855 4.835
3 16 31.928 -0.05 4.835 30.636 -0.05 0.014 30.636 -0.855 0.014
3 16 35.476 -0.05 8.365 31.928 -0.855 4.835 35.476 -0.855 8.365
3 16 35.476 -0.05 8.365 31.928 -0.05 4.835 31.928 -0.855 4.835
3 16 40.293 -0.05 9.657 35.476 -0.855 8.365 40.292 -0.855 9.657
3 16 40.293 -0.05 9.657 35.476 -0.05 8.365 35.476 -0.855 8.365
3 16 40.292 -0.855 9.657 45.1 -0.05 8.365 40.293 -0.05 9.657
3 16 40.292 -0.855 9.657 45.258 -1.65 8.365 45.1 -0.05 8.365
3 16 45.258 -1.65 8.365 48.63 -0.05 4.835 45.1 -0.05 8.365
3 16 45.258 -1.65 8.365 48.711 -5.396 4.835 48.63 -0.05 4.835
3 16 48.711 -5.396 4.835 49.922 -0.05 0.014 48.63 -0.05 4.835
3 16 48.711 -5.396 4.835 49.966 -5.79 0.014 49.922 -0.05 0.014
3 16 49.922 -0.05 0.014 48.711 -5.396 -4.808 48.63 -0.05 -4.808
3 16 49.922 -0.05 0.014 49.966 -5.79 0.014 48.711 -5.396 -4.808
3 16 48.63 -0.05 -4.808 45.258 -1.65 -8.337 45.1 -0.05 -8.337
3 16 48.63 -0.05 -4.808 48.711 -5.396 -4.808 45.258 -1.65 -8.337
3 16 45.1 -0.05 -8.337 40.274 -0.855 -9.629 40.274 -0.05 -9.629
3 16 45.1 -0.05 -8.337 45.258 -1.65 -8.337 40.274 -0.855 -9.629
3 16 35.457 -0.05 -8.337 40.274 -0.855 -9.629 35.457 -0.855 -8.337
3 16 35.457 -0.05 -8.337 40.274 -0.05 -9.629 40.274 -0.855 -9.629
3 16 31.928 -0.05 -4.808 35.457 -0.855 -8.337 31.928 -0.855 -4.808
3 16 31.928 -0.05 -4.808 35.457 -0.05 -8.337 35.457 -0.855 -8.337
3 16 30.636 -0.05 0.014 31.928 -0.855 -4.808 30.636 -0.855 0.014
3 16 30.636 -0.05 0.014 31.928 -0.05 -4.808 31.928 -0.855 -4.808
3 16 50 -10.144 0.014 49.966 -5.79 0.014 48.711 -5.396 4.835
3 16 49.966 -5.79 0.014 50 -10.144 0.014 48.711 -5.396 -4.808
3 16 50 -10.144 0.014 48.711 -5.396 4.835 50 -10.144 12.096
3 16 11.333 -3.48 14.79 -11.333 -3.48 30.22 -11.333 -3.48 14.79
3 16 11.333 -3.48 14.79 11.333 -3.48 30.22 -11.333 -3.48 30.22
3 16 20.143 -0.855 -30.193 31.928 -0.855 -4.808 25.967 -0.855 -30.193
3 16 20.143 -0.855 -30.193 30.636 -0.855 0.014 31.928 -0.855 -4.808
3 16 20.143 -0.855 -30.193 15.192 -0.827 -30.193 30.636 -0.855 0.014
3 16 20.143 -0.855 30.221 31.928 -0.855 4.835 30.636 -0.855 0.014
3 16 20.143 -0.855 30.221 25.967 -0.855 30.221 31.928 -0.855 4.835
3 16 30.636 -0.855 0.014 15.16 -0.805 30.22 20.143 -0.855 30.221
3 16 8.194 -0.805 5.578 30.636 -0.855 0.014 9.243 -0.805 2.796
3 16 15.16 -0.805 30.22 30.636 -0.855 0.014 8.194 -0.805 5.578
3 16 0 -0.805 9.747 11.333 -0.805 30.22 4.035 -0.805 8.908
3 16 0 -0.805 9.747 -11.333 -0.805 30.22 11.333 -0.805 30.22
3 16 11.333 -0.805 30.22 6.305 -0.805 7.491 4.035 -0.805 8.908
3 16 11.333 -0.805 30.22 15.16 -0.805 30.22 6.305 -0.805 7.491
3 16 30.636 -0.855 0.014 9.785 -0.805 0.014 9.243 -0.805 2.796
3 16 30.636 -0.855 0.014 9.785 -0.805 -12.069 9.785 -0.805 0.014
3 16 30.636 -0.855 0.014 15.192 -0.827 -30.193 9.785 -0.805 -12.069
3 16 15.192 -0.827 -30.193 8.832 -0.805 -20.88 9.785 -0.805 -12.069
3 16 15.192 -0.827 -30.193 11.327 -0.805 -30.193 8.832 -0.805 -20.88
3 16 6.305 -0.805 7.491 15.16 -0.805 30.22 8.194 -0.805 5.578
3 16 9.785 -19.432 -12.069 8.832 -19.432 -20.88 13.433 -19.432 -12.069
3 16 9.785 -19.432 0.014 9.785 -19.432 -12.069 13.433 -19.432 -12.069
3 16 13.433 -19.432 12.096 9.785 -19.432 0.014 13.433 -19.432 -12.069
3 16 13.433 -19.432 12.096 9.243 -19.432 2.796 9.785 -19.432 0.014
3 16 8.194 -19.432 5.578 13.433 -19.432 12.096 6.305 -19.432 7.491
3 16 6.305 -19.432 7.491 13.433 -19.432 30.221 4.035 -19.432 8.908
3 16 13.433 -19.432 12.096 13.433 -19.432 30.221 6.305 -19.432 7.491
3 16 0 -19.432 9.747 4.035 -19.432 8.908 13.433 -19.432 30.221
3 16 11.327 -4.077 -30.193 15.192 -0.827 -30.193 15.198 -4.077 -30.221
3 16 11.327 -4.077 -30.193 11.327 -0.805 -30.193 15.192 -0.827 -30.193
3 16 11.327 -0.805 -30.193 7.824 -2.063 -17.118 8.832 -0.805 -20.88
3 16 11.327 -4.077 -30.193 7.824 -2.063 -17.118 11.327 -0.805 -30.193
3 16 11.327 -4.077 -30.193 6.293 -4.077 -11.404 7.824 -2.063 -17.118
3 16 12.281 -3.816 30.22 11.333 -0.805 30.22 11.333 -3.48 30.22
3 16 12.281 -3.816 30.22 15.16 -0.805 30.22 11.333 -0.805 30.22
3 16 8.832 -19.432 -20.88 11.327 -19.432 -30.193 13.433 -19.432 -12.069
3 16 24.048 -16.901 -30.193 20.143 -19.432 -30.193 20.143 -17.947 -30.193
3 16 24.048 -16.901 -30.193 25.967 -19.432 -30.193 20.143 -19.432 -30.193
3 16 16.245 -16.901 -30.193 20.143 -19.432 -30.193 15.196 -19.432 -30.193
3 16 16.245 -16.901 -30.193 20.143 -17.947 -30.193 20.143 -19.432 -30.193
3 16 16.245 -16.901 -30.193 15.196 -19.432 -30.193 15.198 -16.16 -30.193
3 16 15.196 -19.432 -30.193 11.327 -16.16 -30.193 15.198 -16.16 -30.193
3 16 15.196 -19.432 -30.193 11.327 -19.432 -30.193 11.327 -16.16 -30.193
3 16 13.433 -19.432 -12.069 11.327 -19.432 -30.193 15.196 -19.432 -30.193
3 16 15.198 -4.077 -30.221 15.192 -0.827 -30.193 16.245 -3.386 -30.193
3 16 16.245 -3.386 -30.193 20.143 -0.855 -30.193 20.143 -2.34 -30.193
3 16 16.245 -3.386 -30.193 15.192 -0.827 -30.193 20.143 -0.855 -30.193
3 16 16.245 -16.901 30.221 12.281 -16.471 30.22 15.446 -19.432 30.221
3 16 16.245 -16.901 30.221 12.615 -15.543 30.22 12.281 -16.471 30.22
3 16 34.821 -13.29 12.096 23.293 -15.593 12.096 25.597 -13.29 12.096
3 16 34.821 -13.29 12.096 37.125 -15.593 12.096 23.293 -15.593 12.096
3 16 40.275 -3.322 12.096 37.125 -4.694 12.096 23.293 -4.694 12.096
3 16 37.125 -4.694 -12.069 25.597 -6.997 -12.069 34.821 -6.997 -12.069
3 16 37.125 -4.694 -12.069 23.293 -4.694 -12.069 25.597 -6.997 -12.069
3 16 13.433 -3.322 12.096 35.467 -3.318 8.365 40.275 -3.322 12.096
3 16 35.467 -3.318 8.365 13.433 -3.322 12.096 31.918 -3.318 4.835
3 16 30.636 -3.314 0.014 13.433 -3.322 -12.069 31.928 -3.318 -4.808
3 16 25.967 -19.432 -12.069 37.125 -15.593 -12.069 23.293 -15.593 -12.069
3 16 25.967 -19.432 -12.069 34.451 -19.432 -12.069 37.125 -15.593 -12.069
3 16 48.63 -10.135 4.835 50 -10.144 12.096 47.239 -10.144 12.096
3 16 47.241 -10.16 -6.195 47.239 -10.144 -12.069 48.63 -10.127 -4.808
3 16 17 -15.593 -12.069 14.697 -13.29 -12.069 13.433 -19.432 -12.069
3 16 13.854 -10.144 -12.069 13.433 -3.322 -12.069 13.433 -19.432 -12.069
3 16 13.854 -10.144 -12.069 14.697 -6.997 -12.069 13.433 -3.322 -12.069
3 16 13.854 -10.144 12.096 14.697 -13.29 12.096 13.433 -19.432 12.096
3 16 -17 -4.694 -12.069 -14.697 -6.997 -12.069 -13.433 -3.322 -12.069
3 16 -13.433 -3.322 12.096 -14.697 -6.997 12.096 -17 -4.694 12.096
3 16 17 -4.694 12.096 14.697 -6.997 12.096 13.433 -3.322 12.096
3 16 13.433 -3.322 -12.069 14.697 -6.997 -12.069 17 -4.694 -12.069
3 16 -11.707 -16.16 12.096 11.707 -16.16 12.096 0 -16.16 6.281
3 16 -11.707 -4.077 12.096 -1.945 -4.077 5.999 0 -4.077 6.281
3 16 11.707 -16.16 -28.179 11.327 -16.16 -30.193 6.293 -16.16 -11.404
3 16 -6.293 -16.16 -11.404 -11.707 -16.16 -28.179 -11.707 -16.16 12.096
3 16 -7.824 -18.173 -17.118 -7.824 -19.432 -17.118 -8.832 -19.432 -20.88
3 16 7.824 -18.173 -17.118 11.327 -19.432 -30.193 8.832 -19.432 -20.88
3 16 13.433 -3.322 -12.069 30.636 -3.314 0.014 13.433 -3.322 12.096
3 16 13.433 -19.432 12.096 8.194 -19.432 5.578 9.243 -19.432 2.796
3 16 -12.615 -15.543 14.79 -11.333 -16.807 14.79 -11.784 -13.767 14.79
3 16 -12.615 -15.543 14.79 -12.281 -16.471 14.79 -11.333 -16.807 14.79
3 16 11.333 -3.48 14.79 -11.784 -6.52 14.79 11.784 -6.52 14.79
3 16 11.333 -3.48 14.79 -11.333 -3.48 14.79 -11.784 -6.52 14.79
3 16 12.615 -4.744 14.79 11.333 -3.48 14.79 11.784 -6.52 14.79
3 16 12.615 -4.744 14.79 12.281 -3.816 14.79 11.333 -3.48 14.79
3 16 -11.784 -13.767 14.79 11.333 -16.807 14.79 11.784 -13.767 14.79
3 16 -11.784 -13.767 14.79 -11.333 -16.807 14.79 11.333 -16.807 14.79
3 16 -10.801 -10.144 14.79 11.784 -6.52 14.79 -11.784 -6.52 14.79
3 16 -10.801 -10.144 14.79 10.801 -10.144 14.79 11.784 -6.52 14.79
3 16 -11.784 -13.767 14.79 10.801 -10.144 14.79 -10.801 -10.144 14.79
3 16 -11.784 -13.767 14.79 11.784 -13.767 14.79 10.801 -10.144 14.79
3 16 -30.636 -3.314 0.014 -13.433 -3.322 12.096 -31.917 -3.318 4.835
3 16 -11.707 -4.077 -28.179 -11.327 -4.077 -30.193 -6.293 -4.077 -11.404
3 16 6.293 -4.077 -11.404 11.327 -4.077 -30.193 11.707 -4.077 -28.179
3 16 17 -15.593 -28.179 15.198 -16.16 -28.179 14.697 -13.29 -28.179
3 16 17 -15.593 -28.179 16.245 -16.901 -28.179 15.198 -16.16 -28.179
3 16 15.198 -4.077 -28.207 14.697 -6.997 -28.179 11.707 -4.077 -28.179
3 16 11.707 -4.077 -28.179 14.697 -6.997 -28.179 13.854 -10.144 -28.179
3 16 -13.854 -10.144 -28.179 -11.707 -4.077 -28.179 -11.707 -16.16 -28.179
3 16 -11.707 -16.16 -28.179 -15.198 -16.16 -28.179 -14.697 -13.29 -28.179
3 16 -17 -4.694 -28.179 -15.198 -4.077 -28.207 -14.697 -6.997 -28.179
3 16 -17 -4.694 -28.179 -16.245 -3.386 -28.179 -15.198 -4.077 -28.207
3 16 20.143 -3.851 -12.069 40.275 -3.322 -12.069 13.433 -3.322 -12.069
3 16 23.293 -4.694 -12.069 40.275 -3.322 -12.069 20.143 -3.851 -12.069
3 16 20.143 -3.851 12.096 17 -4.694 12.096 13.433 -3.322 12.096
3 16 40.275 -3.322 12.096 20.143 -3.851 12.096 13.433 -3.322 12.096
3 16 23.293 -4.694 12.096 20.143 -3.851 12.096 40.275 -3.322 12.096
3 16 40.275 -3.322 -12.069 23.293 -4.694 -12.069 37.125 -4.694 -12.069
3 16 -23.293 -4.694 -12.069 -40.275 -3.322 -12.069 -37.125 -4.694 -12.069
2 24 -4.842 0 6.275 -6.313 0 4.6
2 24 -13.854 -10.144 -12.069 -14.697 -6.997 -12.069
2 24 6.313 0 4.6 4.842 0 6.275
2 24 37.125 -15.593 28.207 34.821 -13.29 28.207
2 24 43.418 -4.694 -12.069 40.275 -3.851 -12.069
2 24 40.275 -17.947 -28.18 36.37 -16.901 -28.18
2 24 7.312 0 2.307 6.313 0 4.6
2 24 16.245 -16.901 -30.193 15.198 -16.16 -30.193
2 24 6.293 -18.173 -11.404 6.293 -18.173 0.014
2 24 46.478 -7.172 6.985 45.109 -5.734 8.365
2 24 -6.293 -2.063 -11.404 -6.293 -2.063 0.014
2 24 -7.312 0 2.307 -7.803 0 0.014
2 24 -6.293 -4.077 -11.404 -11.327 -4.077 -30.193
2 24 -7.803 -0.05 -9.09 -7.803 0 0.014
2 24 -8.794 0 -11.902 -8.832 -0.805 -20.88
2 24 -5.946 -2.063 1.863 -6.293 -2.063 0.014
2 24 -6.293 -4.077 -11.404 -6.293 -4.077 0.014
2 24 7.803 -18.173 -11.736 7.803 -18.173 0.014
2 24 7.824 -18.173 -17.118 7.803 -18.173 -11.736
2 24 -7.803 -2.063 -11.736 -7.803 -2.063 0.014
2 24 -7.824 -2.063 -17.118 -7.803 -2.063 -11.736
2 24 -5.946 -4.077 1.863 -6.293 -4.077 0.014
2 24 6.293 -16.16 -11.404 6.293 -16.16 0.014
2 24 7.824 -19.432 -17.118 7.803 -20.187 -9.09
2 24 -11.707 -4.077 -28.179 -15.198 -4.077 -28.207
2 24 48.711 -14.891 -30.193 45.258 -18.637 -30.193
2 24 15.198 -4.077 -28.207 11.707 -4.077 -28.179
2 24 13.389 -14.045 30.221 12.344 -10.144 30.221
2 24 -40.275 -3.851 -28.18 -43.418 -4.694 -28.18
2 24 -33.978 -10.144 -28.18 -34.821 -13.29 -28.18
2 24 -3.709 -16.16 5.104 -5.091 -16.16 3.713
2 24 -5.091 -2.063 3.713 -5.946 -2.063 1.863
2 24 -12.615 -4.744 14.79 -12.615 -4.744 30.22
2 24 5.946 -4.077 1.863 5.091 -4.077 3.713
2 24 44.173 -3.386 -28.18 40.275 -2.34 -28.18
2 24 6.293 -18.173 0.014 5.946 -18.173 1.863
2 24 -13.433 -3.322 -12.069 -13.433 -3.322 12.096
2 24 -5.091 -4.077 3.713 -5.946 -4.077 1.863
2 24 -13.854 -10.144 -28.179 -14.697 -6.997 -28.179
2 24 34.821 -13.29 28.207 33.978 -10.144 28.207
2 24 37.125 -15.593 12.096 34.821 -13.29 12.096
2 24 43.599 -4.148 -8.748 40.275 -3.318 -9.629
2 24 7.803 -20.237 0.014 7.312 -20.237 2.307
2 24 45.721 -6.997 28.207 43.418 -4.694 28.207
2 24 43.418 -4.694 -28.18 40.275 -3.851 -28.18
2 24 -20.143 -2.34 -30.193 -24.048 -3.386 -30.193
2 24 -33.769 -18.174 0.014 -34.641 -18.174 3.269
2 24 12.615 -15.543 30.22 11.784 -13.767 30.22
2 24 48.075 -10.144 28.207 47.029 -14.045 28.207
2 24 -11.784 -13.767 14.79 -12.615 -15.543 14.79
2 24 -44.321 -2.063 7.014 -47.279 -2.063 4.056
2 24 -45.1 -0.05 8.365 -48.63 -0.05 4.835
2 24 24.048 -3.386 30.221 20.143 -2.34 30.221
2 24 43.534 -2.063 5.651 40.275 -2.063 6.524
2 24 45.1 -0.05 8.365 40.293 -0.05 9.657
2 24 23.293 -4.694 28.207 20.143 -3.851 28.207
2 24 40.274 -20.187 9.657 35.457 -20.187 8.365
2 24 -1.945 -2.063 5.999 -3.709 -2.063 5.104
2 24 -44.173 -16.901 -28.18 -47.029 -14.045 -28.18
2 24 -16.245 -16.901 -28.179 -20.143 -17.947 -28.179
2 24 40.275 -3.322 -12.069 13.433 -3.322 -12.069
2 24 -13.433 -3.322 -12.069 -40.275 -3.322 -12.069
2 24 40.275 -2.34 -28.18 36.37 -3.386 -28.18
2 24 40.275 -2.063 8.097 36.237 -2.063 7.014
2 24 -40.275 -17.947 -28.18 -44.173 -16.901 -28.18
2 24 -48.63 -20.187 -4.808 -50 -20.187 0.014
2 24 33.513 -6.242 30.221 32.468 -10.144 30.221
2 24 40.293 -0.05 9.657 35.476 -0.05 8.365
2 24 -1.945 -4.077 5.999 -3.709 -4.077 5.104
2 24 -35.457 -0.05 -8.337 -40.274 -0.05 -9.629
2 24 -40.275 -3.322 -12.069 -43.599 -4.148 -12.069
2 24 -11.707 -4.077 12.096 -11.707 -16.16 12.096
2 24 43.599 -4.148 8.795 40.284 -3.314 9.657
2 24 26.44 -10.144 28.207 25.597 -13.29 28.207
2 24 -30.636 -20.187 0.014 -31.927 -20.187 4.835
2 24 11.784 -13.767 30.22 10.801 -10.144 30.22
2 24 -40.275 -2.063 8.097 -44.321 -2.063 7.014
2 24 -40.293 -0.05 9.657 -45.1 -0.05 8.365
2 24 -35.457 -20.187 8.365 -40.274 -20.187 9.657
2 24 43.418 -15.593 -12.069 40.275 -16.437 -12.069
2 24 0 -2.063 6.281 -1.945 -2.063 5.999
2 24 0 0 7.873 -2.99 0 7.453
2 24 -17 -15.593 -12.069 -20.143 -16.437 -12.069
2 24 -33.278 -18.174 -4.028 -36.237 -18.174 -6.987
2 24 -31.927 -20.187 -4.808 -35.457 -20.187 -8.337
2 24 11.784 -6.52 30.22 10.801 -10.144 30.22
2 24 0 -4.077 6.281 -1.945 -4.077 5.999
2 24 0 -2.063 7.873 -2.99 -2.063 7.453
2 24 -12.281 -16.471 30.22 -12.615 -15.543 30.22
2 24 -17 -4.694 12.096 -20.143 -3.851 12.096
2 24 -48.711 -14.891 -12.069 -50 -10.144 -12.069
2 24 -40.275 -19.432 -12.069 -45.258 -18.637 -12.069
2 24 -34.641 -18.174 -3.241 -37.024 -18.174 -5.624
2 24 -33.319 -20.187 -4.005 -36.26 -20.187 -6.946
2 24 5.007 -18.173 6.298 2.99 -18.173 7.453
2 24 -37.024 -2.063 5.651 -40.275 -2.063 6.524
2 24 -35.476 -0.05 8.365 -40.293 -0.05 9.657
2 24 -35.457 -3.318 -8.337 -40.274 -3.318 -9.629
2 24 3.709 -4.077 5.104 1.945 -4.077 5.999
2 24 11.707 -4.077 12.096 -11.707 -4.077 12.096
2 24 -37.024 -18.174 -5.624 -40.275 -18.174 -6.496
2 24 -36.26 -20.187 -6.946 -40.275 -20.187 -8.023
2 24 -36.26 -20.187 6.974 -40.275 -20.187 8.05
2 24 45.258 -18.637 -12.069 40.275 -19.432 -12.069
2 24 -32.242 -20.187 0.014 -33.319 -20.187 4.032
2 24 50 -10.144 30.221 48.711 -14.891 30.221
2 24 46.564 -10.144 28.207 45.721 -13.29 28.207
2 24 -2.99 -2.063 7.453 -5.007 -2.063 6.298
2 24 -37.125 -4.694 -12.069 -40.275 -3.851 -12.069
2 24 -40.275 -19.432 -30.193 -45.258 -18.637 -30.193
2 24 -47.239 -20.187 -4.005 -48.315 -20.187 0.014
2 24 -44.297 -20.187 -6.946 -47.239 -20.187 -4.005
2 24 -33.319 -20.187 4.032 -36.26 -20.187 6.974
2 24 -45.1 -20.187 -8.337 -48.63 -20.187 -4.808
2 24 -31.927 -20.187 4.835 -35.457 -20.187 8.365
2 24 11.784 -6.52 14.79 10.801 -10.144 14.79
2 24 43.534 -18.174 -5.624 40.275 -18.174 -6.496
2 24 36.26 -20.187 -6.946 33.319 -20.187 -4.005
2 24 44.297 -20.187 -6.946 40.275 -20.187 -8.023
2 24 47.239 -20.187 4.032 44.297 -20.187 6.974
2 24 35.457 -20.187 -8.337 31.928 -20.187 -4.808
2 24 48.63 -20.187 4.835 45.1 -20.187 8.365
2 24 43.599 -4.148 12.096 40.275 -3.322 12.096
2 24 -7.803 -20.187 -9.09 -7.803 -20.237 0.014
2 24 -11.707 -16.16 -28.179 -11.707 -16.16 12.096
2 24 12.615 -4.744 14.79 12.281 -3.816 14.79
2 24 14.697 -13.29 12.096 13.854 -10.144 12.096
2 24 -30.636 -0.05 0.014 -31.927 -0.05 -4.808
2 24 26.905 -6.242 28.207 24.048 -3.386 28.207
2 24 43.599 -4.148 -12.069 40.275 -3.322 -12.069
2 24 -16.245 -3.386 -28.179 -20.143 -2.34 -28.179
2 24 -6.313 -20.237 4.6 -7.312 -20.237 2.307
2 24 -14.697 -6.997 -28.179 -17 -4.694 -28.179
2 24 33.513 -14.045 30.221 32.468 -10.144 30.221
2 24 25.597 -6.997 12.096 23.293 -4.694 12.096
2 24 26.44 -10.144 -12.069 25.597 -13.29 -12.069
2 24 -6.293 -16.16 -11.404 -6.293 -16.16 0.014
2 24 -6.293 -18.173 -11.404 -7.824 -18.173 -17.118
2 24 -5.946 -16.16 1.863 -6.293 -16.16 0.014
2 24 35.457 -20.187 8.365 31.928 -20.187 4.835
2 24 47.029 -6.242 28.207 44.173 -3.386 28.207
2 24 44.173 -16.901 -28.18 40.275 -17.947 -28.18
2 24 40.275 -2.063 -8.07 36.237 -2.063 -6.987
2 24 40.275 -3.318 -9.629 35.457 -3.318 -8.337
2 24 46.564 -10.144 -12.069 45.721 -13.29 -12.069
2 24 8.832 -19.432 -20.88 8.794 -20.237 -11.902
2 24 11.327 -4.077 -30.193 6.293 -4.077 -11.404
2 24 -2.99 0 7.453 -4.842 0 6.275
2 24 -40.275 -0.05 -8.023 -44.297 -0.05 -6.946
2 24 -15.198 -16.16 -30.193 -16.245 -16.901 -30.193
2 24 -4.842 -20.237 6.275 -6.313 -20.237 4.6
2 24 6.313 -20.237 4.6 4.842 -20.237 6.275
2 24 -20.143 -17.947 -28.179 -24.048 -16.901 -28.179
2 24 -6.642 -2.063 4.645 -7.477 -2.063 2.33
2 24 -11.707 -4.077 -28.179 -11.707 -4.077 12.096
2 24 5.946 -2.063 1.863 5.091 -2.063 3.713
2 24 44.173 -3.386 -30.193 40.275 -2.34 -30.193
2 24 14.697 -6.997 -28.179 13.854 -10.144 -28.179
2 24 17 -15.593 -12.069 14.697 -13.29 -12.069
2 24 6.293 -16.16 0.014 5.946 -16.16 1.863
2 24 13.433 -3.322 -12.069 13.433 -19.432 -12.069
2 24 -47.029 -6.242 -28.18 -48.075 -10.144 -28.18
2 24 -45.721 -13.29 -28.18 -46.564 -10.144 -28.18
2 24 -47.029 -14.045 -30.193 -48.075 -10.144 -30.193
2 24 -36.37 -16.901 -28.18 -40.275 -17.947 -28.18
2 24 -40.275 -2.063 -8.07 -44.321 -2.063 -6.987
2 24 -45.916 -2.063 3.269 -46.788 -2.063 0.014
2 24 -47.239 -0.05 4.032 -48.316 -0.05 0.014
2 24 -5.007 -18.173 6.298 -6.642 -18.173 4.645
2 24 34.821 -6.997 28.207 33.978 -10.144 28.207
2 24 16.245 -16.901 28.207 13.389 -14.045 28.207
2 24 20.143 -2.34 -28.179 16.245 -3.386 -28.179
2 24 -11.784 -6.52 14.79 -12.615 -4.744 14.79
2 24 -48.711 -5.396 -30.193 -50 -10.144 -30.193
2 24 -15.198 -16.16 -28.179 -16.245 -16.901 -28.179
2 24 -45.917 -18.174 -3.241 -46.789 -18.174 0.014
2 24 -31.927 -0.855 -4.808 -35.457 -0.855 -8.337
2 24 -47.239 -10.144 -12.069 -47.241 -10.16 -6.195
2 24 -47.261 -10.143 6.199 -47.239 -10.144 12.096
2 24 4.842 0 6.275 2.99 0 7.453
2 24 -10.801 -10.144 14.79 -11.784 -6.52 14.79
2 24 -33.978 -10.144 -12.069 -34.821 -6.997 -12.069
2 24 -34.821 -6.997 -12.069 -37.125 -4.694 -12.069
2 24 -40.275 -17.947 -30.193 -44.173 -16.901 -30.193
2 24 -25.597 -6.997 -12.069 -26.44 -10.144 -12.069
2 24 -40.275 -2.063 -6.496 -43.534 -2.063 -5.624
2 24 -34.641 -18.174 3.269 -37.024 -18.174 5.652
2 24 -43.534 -18.174 -5.624 -45.917 -18.174 -3.241
2 24 -32.242 -20.187 0.014 -33.319 -20.187 -4.005
2 24 -47.279 -18.174 -4.028 -48.362 -18.174 0.014
2 24 -44.321 -18.174 -6.987 -47.279 -18.174 -4.028
2 24 -33.278 -18.174 4.056 -36.237 -18.174 7.014
2 24 33.513 -6.242 28.207 32.468 -10.144 28.207
2 24 16.245 -3.386 -28.179 15.198 -4.077 -28.207
2 24 45.917 -18.174 3.269 43.534 -18.174 5.652
2 24 37.024 -18.174 -5.624 34.641 -18.174 -3.241
2 24 36.237 -18.174 -6.987 33.278 -18.174 -4.028
2 24 44.321 -18.174 -6.987 40.275 -18.174 -8.07
2 24 47.279 -18.174 4.056 44.321 -18.174 7.014
2 24 45.1 -20.187 -8.337 40.274 -20.187 -9.629
2 24 -33.318 -0.05 -4.005 -36.26 -0.05 -6.946
2 24 -33.769 -18.174 0.014 -34.641 -18.174 -3.241
2 24 15.198 -16.16 -28.179 11.707 -16.16 -28.179
2 24 -11.707 -16.16 -28.179 -15.198 -16.16 -28.179
2 24 6.642 -18.173 4.645 5.007 -18.173 6.298
2 24 5.091 -18.173 3.713 3.709 -18.173 5.104
2 24 -20.143 -16.437 -12.069 -23.293 -15.593 -12.069
2 24 -43.599 -4.148 -12.069 -46.478 -7.172 -12.069
2 24 40.274 -0.05 -9.629 35.457 -0.05 -8.337
2 24 45.258 -1.65 8.365 40.292 -0.855 9.657
2 24 -40.275 -2.34 -30.193 -44.173 -3.386 -30.193
2 24 -32.468 -10.144 -30.193 -33.513 -14.045 -30.193
2 24 50 -10.144 30.221 48.711 -5.396 30.221
2 24 34.821 -6.997 -28.18 33.978 -10.144 -28.18
2 24 36.237 -2.063 7.014 33.278 -2.063 4.056
2 24 -33.513 -6.242 -28.18 -36.37 -3.386 -28.18
2 24 -32.195 -2.063 0.014 -33.278 -2.063 -4.028
2 24 -47.239 -0.05 -4.005 -48.316 -0.05 0.014
2 24 -44.297 -0.05 -6.946 -47.239 -0.05 -4.005
2 24 -33.318 -0.05 4.032 -36.26 -0.05 6.974
2 24 -45.1 -0.05 -8.337 -48.63 -0.05 -4.808
2 24 -31.927 -0.05 4.835 -35.476 -0.05 8.365
2 24 11.707 -4.077 12.096 11.707 -16.16 12.096
2 24 20.143 -16.437 -28.179 17 -15.593 -28.179
2 24 20.143 -17.947 -30.193 16.245 -16.901 -30.193
2 24 36.26 -0.05 -6.946 33.318 -0.05 -4.005
2 24 44.297 -0.05 -6.946 40.275 -0.05 -8.023
2 24 47.239 -0.05 4.032 44.297 -0.05 6.974
2 24 35.457 -0.05 -8.337 31.928 -0.05 -4.808
2 24 48.63 -0.05 4.835 45.1 -0.05 8.365
2 24 20.143 -0.855 -30.193 11.327 -0.805 -30.193
2 24 -46.342 -7.172 -6.986 -47.241 -10.16 -6.195
2 24 -48.63 -10.135 4.835 -50 -10.144 0.014
2 24 44.173 -16.901 -30.193 40.275 -17.947 -30.193
2 24 40.275 -0.05 -8.023 36.26 -0.05 -6.946
2 24 -7.477 -2.063 2.33 -7.803 -2.063 0.014
2 24 7.477 -2.063 2.33 6.642 -2.063 4.645
2 24 -12.281 -16.471 14.79 -12.615 -15.543 14.79
2 24 -14.697 -6.997 12.096 -17 -4.694 12.096
2 24 -45.258 -18.637 -30.193 -48.711 -14.891 -30.193
2 24 -34.641 -2.063 -3.241 -37.024 -2.063 -5.624
2 24 5.007 -2.063 6.298 2.99 -2.063 7.453
2 24 40.275 -3.851 -28.18 37.125 -4.694 -28.18
2 24 -7.803 -0.05 -9.09 -7.824 -0.805 -17.118
2 24 7.824 -2.063 -17.118 6.293 -2.063 -11.404
2 24 50 -10.144 -12.069 48.711 -14.891 -12.069
2 24 -6.313 0 4.6 -7.312 0 2.307
2 24 -12.281 -3.816 14.79 -12.281 -3.816 30.22
2 24 37.024 -18.174 5.652 34.641 -18.174 3.269
2 24 7.803 -18.173 0.014 7.477 -18.173 2.33
2 24 -12.281 -16.471 14.79 -12.281 -16.471 30.22
2 24 -30.636 -0.855 0.014 -31.927 -0.855 4.835
2 24 -12.615 -15.543 14.79 -12.615 -15.543 30.22
2 24 -30.636 -0.05 0.014 -31.927 -0.05 4.835
2 24 -7.312 -20.237 2.307 -7.803 -20.237 0.014
2 24 26.44 -10.144 28.207 25.597 -6.997 28.207
2 24 27.95 -10.144 30.221 26.905 -6.242 30.221
2 24 -47.029 -6.242 -30.193 -48.075 -10.144 -30.193
2 24 -36.37 -16.901 -30.193 -40.275 -17.947 -30.193
2 24 -23.293 -15.593 -12.069 -25.597 -13.29 -12.069
2 24 -31.927 -0.05 -4.808 -35.457 -0.05 -8.337
2 24 -3.709 -18.173 5.104 -5.091 -18.173 3.713
2 24 14.697 -6.997 12.096 13.854 -10.144 12.096
2 24 17 -15.593 28.207 14.697 -13.29 28.207
2 24 20.143 -2.34 -30.193 16.245 -3.386 -30.193
2 24 -44.173 -3.386 -30.193 -47.029 -6.242 -30.193
2 24 -33.513 -14.045 -30.193 -36.37 -16.901 -30.193
2 24 -24.048 -3.386 -30.193 -26.905 -6.242 -30.193
2 24 -13.854 -10.144 -12.069 -14.697 -13.29 -12.069
2 24 -25.597 -13.29 -12.069 -26.44 -10.144 -12.069
2 24 48.075 -10.144 30.221 47.029 -14.045 30.221
2 24 36.37 -3.386 -30.193 33.513 -6.242 -30.193
2 24 40.275 -16.437 -12.069 37.125 -15.593 -12.069
2 24 47.029 -14.045 -30.193 44.173 -16.901 -30.193
2 24 26.905 -14.045 -30.193 24.048 -16.901 -30.193
2 24 37.024 -2.063 5.651 34.641 -2.063 3.269
2 24 36.26 -0.05 6.974 33.318 -0.05 4.032
2 24 46.478 -7.172 12.096 43.599 -4.148 12.096
2 24 -35.457 -0.855 -8.337 -40.274 -0.855 -9.629
2 24 3.709 -2.063 5.104 1.945 -2.063 5.999
2 24 12.281 -3.816 14.79 11.333 -3.48 14.79
2 24 48.711 -14.891 -12.069 45.258 -18.637 -12.069
2 24 40.284 -3.314 9.657 35.467 -3.318 8.365
2 24 12.615 -15.543 14.79 12.281 -16.471 14.79
`,`2 24 -40.275 -3.851 -12.069 -43.418 -4.694 -12.069
2 24 -33.978 -10.144 -12.069 -34.821 -13.29 -12.069
2 24 27.95 -10.144 30.221 26.905 -14.045 30.221
2 24 -13.854 -10.144 28.207 -14.697 -6.997 28.207
2 24 -40.275 -16.437 -12.069 -43.418 -15.593 -12.069
2 24 -43.418 -15.593 -12.069 -45.721 -13.29 -12.069
2 24 -40.275 -20.187 -8.023 -44.297 -20.187 -6.946
2 24 -47.279 -18.174 4.056 -48.362 -18.174 0.014
2 24 -1.945 -16.16 5.999 -3.709 -16.16 5.104
2 24 -2.99 -20.237 7.453 -4.842 -20.237 6.275
2 24 -12.344 -10.144 30.221 -13.389 -6.242 30.221
2 24 44.173 -3.386 30.221 40.275 -2.34 30.221
2 24 40.275 -18.174 6.524 37.024 -18.174 5.652
2 24 26.44 -10.144 -28.179 25.597 -13.29 -28.179
2 24 31.928 -20.187 -4.808 30.636 -20.187 0.014
2 24 -7.824 -19.432 -17.118 -11.327 -19.432 -30.193
2 24 -11.707 -4.077 -28.179 -11.707 -16.16 -28.179
2 24 24.048 -3.386 -28.179 20.143 -2.34 -28.179
2 24 7.824 -18.173 -17.118 6.293 -18.173 -11.404
2 24 -20.143 -16.437 -28.179 -23.293 -15.593 -28.179
2 24 -43.418 -4.694 -28.18 -45.721 -6.997 -28.18
2 24 -44.173 -3.386 -28.18 -47.029 -6.242 -28.18
2 24 -34.821 -13.29 -28.18 -37.125 -15.593 -28.18
2 24 -33.513 -14.045 -28.18 -36.37 -16.901 -28.18
2 24 -23.293 -4.694 -28.179 -25.597 -6.997 -28.179
2 24 -24.048 -3.386 -28.179 -26.905 -6.242 -28.179
2 24 -14.697 -13.29 -28.179 -17 -15.593 -28.179
2 24 -20.143 -17.947 -30.193 -24.048 -16.901 -30.193
2 24 37.125 -4.694 -28.18 34.821 -6.997 -28.18
2 24 36.37 -3.386 -28.18 33.513 -6.242 -28.18
2 24 45.721 -13.29 -28.18 43.418 -15.593 -28.18
2 24 47.029 -14.045 -28.18 44.173 -16.901 -28.18
2 24 17 -4.694 -28.179 14.697 -6.997 -28.179
2 24 26.905 -14.045 -28.179 24.048 -16.901 -28.179
2 24 25.597 -13.29 -28.179 23.293 -15.593 -28.179
2 24 -8.832 -19.432 -20.88 -8.794 -20.237 -11.902
2 24 27.95 -10.144 28.207 26.905 -6.242 28.207
2 24 -45.258 -1.65 -30.193 -48.711 -5.396 -30.193
2 24 -20.143 -2.34 -28.179 -24.048 -3.386 -28.179
2 24 -48.63 -10.127 -4.808 -50 -10.144 0.014
2 24 -47.241 -10.16 -6.195 -48.63 -10.127 -4.808
2 24 48.63 -10.135 4.835 47.261 -10.143 6.199
2 24 -26.905 -6.242 -28.179 -27.95 -10.144 -28.179
2 24 -31.917 -3.318 4.835 -35.467 -3.318 8.365
2 24 -11.327 -4.077 -30.193 -15.198 -4.077 -30.221
2 24 35.457 -3.318 -8.337 31.928 -3.318 -4.808
2 24 -33.978 -10.144 -28.18 -34.821 -6.997 -28.18
2 24 -25.597 -6.997 -28.179 -26.44 -10.144 -28.179
2 24 12.615 -4.744 30.22 12.281 -3.816 30.22
2 24 -34.821 -6.997 12.096 -37.125 -4.694 12.096
2 24 -43.418 -4.694 -12.069 -45.721 -6.997 -12.069
2 24 -34.821 -13.29 -12.069 -37.125 -15.593 -12.069
2 24 -23.293 -4.694 -12.069 -25.597 -6.997 -12.069
2 24 -14.697 -13.29 -12.069 -17 -15.593 -12.069
2 24 -36.237 -2.063 7.014 -40.275 -2.063 8.097
2 24 37.125 -4.694 -12.069 34.821 -6.997 -12.069
2 24 45.258 -18.637 -30.193 40.275 -19.432 -30.193
2 24 45.721 -13.29 -12.069 43.418 -15.593 -12.069
2 24 17 -4.694 -12.069 14.697 -6.997 -12.069
2 24 24.048 -16.901 -28.179 20.143 -17.947 -28.179
2 24 25.597 -13.29 -12.069 23.293 -15.593 -12.069
2 24 -40.275 -2.34 -28.18 -44.173 -3.386 -28.18
2 24 -32.468 -10.144 -28.18 -33.513 -14.045 -28.18
2 24 26.44 -10.144 12.096 25.597 -13.29 12.096
2 24 -36.26 -0.05 6.974 -40.275 -0.05 8.051
2 24 -43.599 -4.148 -8.748 -45.1 -5.726 -8.337
2 24 24.048 -16.901 -30.193 20.143 -17.947 -30.193
2 24 -14.697 -6.997 28.207 -17 -4.694 28.207
2 24 -13.389 -6.242 30.221 -16.245 -3.386 30.221
2 24 2.99 -2.063 7.453 0 -2.063 7.873
2 24 40.275 -3.851 -12.069 37.125 -4.694 -12.069
2 24 3.709 -16.16 5.104 1.945 -16.16 5.999
2 24 -5.007 -2.063 6.298 -6.642 -2.063 4.645
2 24 -3.709 -4.077 5.104 -5.091 -4.077 3.713
2 24 -26.905 -6.242 -30.193 -27.95 -10.144 -30.193
2 24 -24.048 -16.901 -28.179 -26.905 -14.045 -28.179
2 24 -31.927 -0.855 4.835 -35.476 -0.855 8.365
2 24 -13.433 -3.322 -12.069 -13.433 -19.432 -12.069
2 24 6.642 -2.063 4.645 5.007 -2.063 6.298
2 24 34.821 -6.997 12.096 33.978 -10.144 12.096
2 24 23.293 -4.694 -12.069 20.143 -3.851 -12.069
2 24 20.143 -17.947 -28.179 16.245 -16.901 -28.179
2 24 -32.468 -10.144 -28.18 -33.513 -6.242 -28.18
2 24 -45.916 -2.063 -3.241 -46.788 -2.063 0.014
2 24 -48.63 -0.05 -4.808 -49.922 -0.05 0.014
2 24 -11.327 -0.805 -30.193 -20.143 -0.855 -30.193
2 24 35.457 -0.855 -8.337 31.928 -0.855 -4.808
2 24 -11.327 -0.805 -30.193 -11.327 -4.077 -30.193
2 24 -11.327 -16.16 -30.193 -11.327 -19.432 -30.193
2 24 24.048 -3.386 -30.193 20.143 -2.34 -30.193
2 24 11.327 -16.16 -30.193 6.293 -16.16 -11.404
2 24 33.513 -14.045 28.207 32.468 -10.144 28.207
2 24 -50 -10.144 -12.069 -50 -10.144 12.096
2 24 -13.854 -10.144 12.096 -14.697 -6.997 12.096
2 24 -48.711 -14.891 -30.193 -50 -10.144 -30.193
2 24 40.275 -19.432 -30.193 11.327 -19.432 -30.193
2 24 -11.327 -19.432 -30.193 -40.275 -19.432 -30.193
2 24 -43.418 -15.593 -28.18 -45.721 -13.29 -28.18
2 24 -44.173 -16.901 -30.193 -47.029 -14.045 -30.193
2 24 -47.029 -14.045 -28.18 -48.075 -10.144 -28.18
2 24 -16.245 -16.901 -30.193 -20.143 -17.947 -30.193
2 24 -47.279 -2.063 4.056 -48.362 -2.063 0.014
2 24 40.275 -2.34 -30.193 36.37 -3.386 -30.193
2 24 40.275 -2.063 6.524 37.024 -2.063 5.651
2 24 40.275 -0.05 8.051 36.26 -0.05 6.974
2 24 16.245 -16.901 30.221 13.389 -14.045 30.221
2 24 -40.275 -16.437 -28.18 -43.418 -15.593 -28.18
2 24 -48.63 -0.05 4.835 -49.922 -0.05 0.014
2 24 -40.274 -3.318 -9.629 -43.599 -4.148 -8.748
2 24 -31.927 -3.318 -4.808 -35.457 -3.318 -8.337
2 24 43.418 -4.694 12.096 40.275 -3.851 12.096
2 24 20.143 -3.851 -28.179 17 -4.694 -28.179
2 24 -17 -4.694 -12.069 -20.143 -3.851 -12.069
2 24 -40.274 -0.05 -9.629 -45.1 -0.05 -8.337
2 24 40.275 -19.432 -12.069 13.433 -19.432 -12.069
2 24 -13.433 -19.432 -12.069 -40.275 -19.432 -12.069
2 24 -47.239 -20.187 4.032 -48.315 -20.187 0.014
2 24 2.99 0 7.453 0 0 7.873
2 24 4.842 -20.237 6.275 2.99 -20.237 7.453
2 24 12.281 -16.471 14.79 12.281 -16.471 30.22
2 24 46.564 -10.144 28.207 45.721 -6.997 28.207
2 24 27.95 -10.144 -30.193 26.905 -14.045 -30.193
2 24 33.278 -18.174 -4.028 32.195 -18.174 0.014
2 24 6.293 -4.077 0.014 5.946 -4.077 1.863
2 24 35.476 -0.855 8.365 31.928 -0.855 4.835
2 24 -6.293 -2.063 -11.404 -7.824 -2.063 -17.118
2 24 11.327 -0.805 -30.193 7.824 -0.805 -17.118
2 24 13.433 -19.432 -12.069 13.433 -19.432 12.096
2 24 27.95 -10.144 -28.179 26.905 -14.045 -28.179
2 24 35.467 -3.318 8.365 31.918 -3.318 4.835
2 24 45.109 -5.734 8.365 43.599 -4.148 8.795
2 24 -7.824 -0.805 -17.118 -11.327 -0.805 -30.193
2 24 48.711 -5.396 4.835 45.258 -1.65 8.365
2 24 48.711 -5.396 30.221 45.258 -1.65 30.221
2 24 7.803 -20.187 -9.09 7.803 -20.237 0.014
2 24 16.245 -16.901 -28.179 15.198 -16.16 -28.179
2 24 -36.37 -3.386 -30.193 -40.275 -2.34 -30.193
2 24 40.275 -0.855 -30.193 20.143 -0.855 -30.193
2 24 -20.143 -0.855 -30.193 -40.275 -0.855 -30.193
2 24 -34.821 -6.997 -28.18 -37.125 -4.694 -28.18
2 24 -40.275 -0.855 -30.193 -45.258 -1.65 -30.193
2 24 -36.37 -3.386 -28.18 -40.275 -2.34 -28.18
2 24 -44.321 -2.063 -6.987 -47.279 -2.063 -4.028
2 24 -43.534 -2.063 -5.624 -45.916 -2.063 -3.241
2 24 -33.278 -2.063 4.056 -36.237 -2.063 7.014
2 24 -34.641 -2.063 3.269 -37.024 -2.063 5.651
2 24 14.697 -13.29 28.207 13.854 -10.144 28.207
2 24 36.237 -2.063 -6.987 33.278 -2.063 -4.028
2 24 37.024 -2.063 -5.624 34.641 -2.063 -3.241
2 24 44.321 -2.063 -6.987 40.275 -2.063 -8.07
2 24 47.279 -2.063 4.056 44.321 -2.063 7.014
2 24 45.916 -2.063 3.269 43.534 -2.063 5.651
2 24 -33.769 -2.063 0.014 -34.641 -2.063 -3.241
2 24 -47.279 -2.063 -4.028 -48.362 -2.063 0.014
2 24 5.091 -2.063 3.713 3.709 -2.063 5.104
2 24 33.319 -20.187 -4.005 32.242 -20.187 0.014
2 24 -3.709 -2.063 5.104 -5.091 -2.063 3.713
2 24 -23.293 -15.593 -28.179 -25.597 -13.29 -28.179
2 24 -24.048 -16.901 -30.193 -26.905 -14.045 -30.193
2 24 -30.636 -3.314 0.014 -31.927 -3.318 -4.808
2 24 36.37 -16.901 30.221 33.513 -14.045 30.221
2 24 17 -15.593 12.096 14.697 -13.29 12.096
2 24 -32.468 -10.144 -30.193 -33.513 -6.242 -30.193
2 24 -37.024 -2.063 -5.624 -40.275 -2.063 -6.496
2 24 40.274 -0.855 -9.629 35.457 -0.855 -8.337
2 24 -37.125 -4.694 -28.18 -40.275 -3.851 -28.18
2 24 13.389 -14.045 28.207 12.344 -10.144 28.207
2 24 15.198 -4.077 -30.221 11.327 -4.077 -30.193
2 24 -10.801 -10.144 30.22 -11.784 -6.52 30.22
2 24 -13.854 -10.144 12.096 -14.697 -13.29 12.096
2 24 -25.597 -13.29 12.096 -26.44 -10.144 12.096
2 24 -45.721 -13.29 -12.069 -46.564 -10.144 -12.069
2 24 -40.275 -18.174 -6.496 -43.534 -18.174 -5.624
2 24 -40.274 -20.187 -9.629 -45.1 -20.187 -8.337
2 24 40.275 -16.437 12.096 37.125 -15.593 12.096
2 24 -12.344 -10.144 28.207 -13.389 -6.242 28.207
2 24 -45.917 -18.174 3.269 -46.789 -18.174 0.014
2 24 -40.275 -18.174 -8.07 -44.321 -18.174 -6.987
2 24 12.615 -4.744 14.79 11.784 -6.52 14.79
2 24 44.173 -3.386 28.207 40.275 -2.34 28.207
2 24 47.029 -6.242 30.221 44.173 -3.386 30.221
2 24 36.237 -18.174 7.014 33.278 -18.174 4.056
2 24 34.821 -6.997 -12.069 33.978 -10.144 -12.069
2 24 -11.784 -6.52 30.22 -12.615 -4.744 30.22
2 24 -45.721 -6.997 -12.069 -46.564 -10.144 -12.069
2 24 -37.125 -15.593 -12.069 -40.275 -16.437 -12.069
2 24 13.389 -6.242 28.207 12.344 -10.144 28.207
2 24 -12.281 -3.816 14.79 -12.615 -4.744 14.79
2 24 -45.258 -18.637 -12.069 -48.711 -14.891 -12.069
2 24 20.143 -16.437 12.096 17 -15.593 12.096
2 24 3.709 -18.173 5.104 1.945 -18.173 5.999
2 24 -12.281 -3.816 30.22 -12.615 -4.744 30.22
2 24 -23.293 -15.593 28.207 -25.597 -13.29 28.207
2 24 -43.534 -18.174 5.652 -45.917 -18.174 3.269
2 24 0 -20.237 7.873 -2.99 -20.237 7.453
2 24 20.143 -16.437 28.207 17 -15.593 28.207
2 24 -11.333 -3.48 14.79 -12.281 -3.816 14.79
2 24 -11.784 -13.767 30.22 -12.615 -15.543 30.22
2 24 -32.468 -10.144 28.207 -33.513 -6.242 28.207
2 24 -24.048 -16.901 28.207 -26.905 -14.045 28.207
2 24 -43.599 -4.148 8.795 -45.109 -5.734 8.365
2 24 -46.478 -7.172 12.096 -47.239 -10.144 12.096
2 24 -45.721 -6.997 12.096 -46.564 -10.144 12.096
2 24 -33.513 -6.242 28.207 -36.37 -3.386 28.207
2 24 -37.125 -15.593 12.096 -40.275 -16.437 12.096
2 24 2.99 -20.237 7.453 0 -20.237 7.873
2 24 -11.333 -3.48 30.22 -12.281 -3.816 30.22
2 24 -45.721 -6.997 28.207 -46.564 -10.144 28.207
2 24 -37.125 -15.593 28.207 -40.275 -16.437 28.207
2 24 -20.143 -17.947 30.221 -24.048 -16.901 30.221
2 24 -7.824 -19.432 -17.118 -7.803 -20.187 -9.09
2 24 45.258 -1.65 -30.193 40.275 -0.855 -30.193
2 24 23.293 -4.694 -28.179 20.143 -3.851 -28.179
2 24 45.258 -1.65 -8.337 40.274 -0.855 -9.629
2 24 -10.801 -10.144 14.79 -11.784 -13.767 14.79
2 24 43.418 -4.694 28.207 40.275 -3.851 28.207
2 24 20.143 -3.851 -12.069 17 -4.694 -12.069
2 24 -10.801 -10.144 30.22 -11.784 -13.767 30.22
2 24 -11.333 -16.807 14.79 -12.281 -16.471 14.79
2 24 -13.854 -10.144 28.207 -14.697 -13.29 28.207
2 24 -25.597 -13.29 28.207 -26.44 -10.144 28.207
2 24 -6.293 -16.16 -11.404 -11.327 -16.16 -30.193
2 24 36.26 -20.187 6.974 33.319 -20.187 4.032
2 24 27.95 -10.144 28.207 26.905 -14.045 28.207
2 24 40.292 -0.855 9.657 35.476 -0.855 8.365
2 24 -1.945 -18.173 5.999 -3.709 -18.173 5.104
2 24 1.945 -2.063 5.999 0 -2.063 6.281
2 24 40.275 -18.174 8.097 36.237 -18.174 7.014
2 24 -40.292 -0.855 9.657 -45.258 -1.65 8.365
2 24 0 -16.16 6.281 -1.945 -16.16 5.999
2 24 40.275 -16.437 28.207 37.125 -15.593 28.207
2 24 40.275 -20.187 -8.023 36.26 -20.187 -6.946
2 24 -11.333 -16.807 30.22 -12.281 -16.471 30.22
2 24 -40.275 -2.34 30.221 -44.173 -3.386 30.221
2 24 -32.468 -10.144 30.221 -33.513 -14.045 30.221
2 24 12.615 -15.543 14.79 11.784 -13.767 14.79
2 24 -5.091 -18.173 3.713 -5.946 -18.173 1.863
2 24 11.784 -13.767 14.79 10.801 -10.144 14.79
2 24 46.564 -10.144 12.096 45.721 -13.29 12.096
2 24 40.275 -17.947 -30.193 36.37 -16.901 -30.193
2 24 -13.433 -19.432 -12.069 -13.433 -19.432 12.096
2 24 -20.143 -3.851 -28.179 -23.293 -4.694 -28.179
2 24 -45.258 -1.65 -8.337 -48.711 -5.396 -4.808
2 24 -45.1 -5.726 -8.337 -46.342 -7.172 -6.986
2 24 12.281 -16.471 14.79 11.333 -16.807 14.79
2 24 -40.275 -3.851 12.096 -43.418 -4.694 12.096
2 24 -33.978 -10.144 12.096 -34.821 -13.29 12.096
2 24 40.275 -18.174 -8.07 36.237 -18.174 -6.987
2 24 11.333 -3.48 14.79 -11.333 -3.48 14.79
2 24 -40.275 -3.851 28.207 -43.418 -4.694 28.207
2 24 -45.258 -18.637 12.096 -48.711 -14.891 12.096
2 24 -33.978 -10.144 28.207 -34.821 -13.29 28.207
2 24 11.333 -3.48 30.22 -11.333 -3.48 30.22
2 24 -43.418 -4.694 12.096 -45.721 -6.997 12.096
2 24 -34.821 -13.29 12.096 -37.125 -15.593 12.096
2 24 -23.293 -4.694 12.096 -25.597 -6.997 12.096
2 24 -16.245 -3.386 28.207 -20.143 -2.34 28.207
2 24 50 -10.144 12.096 47.239 -10.144 12.096
2 24 -47.239 -10.144 12.096 -50 -10.144 12.096
2 24 -14.697 -13.29 12.096 -17 -15.593 12.096
2 24 -47.261 -10.143 6.199 -48.63 -10.135 4.835
2 24 0 -18.173 6.281 -1.945 -18.173 5.999
2 24 -43.599 -4.148 12.096 -46.478 -7.172 12.096
2 24 37.125 -4.694 12.096 34.821 -6.997 12.096
2 24 45.721 -13.29 12.096 43.418 -15.593 12.096
2 24 25.597 -13.29 12.096 23.293 -15.593 12.096
2 24 17 -4.694 12.096 14.697 -6.997 12.096
2 24 -43.418 -4.694 28.207 -45.721 -6.997 28.207
2 24 -44.173 -3.386 28.207 -47.029 -6.242 28.207
2 24 -34.821 -13.29 28.207 -37.125 -15.593 28.207
2 24 -33.513 -14.045 28.207 -36.37 -16.901 28.207
2 24 -23.293 -4.694 28.207 -25.597 -6.997 28.207
2 24 -24.048 -3.386 28.207 -26.905 -6.242 28.207
2 24 -20.143 -2.34 30.221 -24.048 -3.386 30.221
2 24 -20.143 -16.437 28.207 -23.293 -15.593 28.207
2 24 -14.697 -13.29 28.207 -17 -15.593 28.207
2 24 -13.389 -14.045 28.207 -16.245 -16.901 28.207
2 24 37.125 -4.694 28.207 34.821 -6.997 28.207
2 24 36.37 -3.386 28.207 33.513 -6.242 28.207
2 24 45.721 -13.29 28.207 43.418 -15.593 28.207
2 24 47.029 -14.045 28.207 44.173 -16.901 28.207
2 24 26.905 -14.045 28.207 24.048 -16.901 28.207
2 24 25.597 -13.29 28.207 23.293 -15.593 28.207
2 24 17 -4.694 28.207 14.697 -6.997 28.207
2 24 16.245 -3.386 28.207 13.389 -6.242 28.207
2 24 -45.721 -6.997 -28.18 -46.564 -10.144 -28.18
2 24 -37.125 -15.593 -28.18 -40.275 -16.437 -28.18
2 24 -32.195 -18.174 0.014 -33.278 -18.174 -4.028
2 24 -30.636 -20.187 0.014 -31.927 -20.187 -4.808
2 24 -40.274 -0.855 -9.629 -45.258 -1.65 -8.337
2 24 16.245 -3.386 -30.193 15.198 -4.077 -30.221
2 24 15.198 -16.16 -30.193 11.327 -16.16 -30.193
2 24 -11.327 -16.16 -30.193 -15.198 -16.16 -30.193
2 24 20.143 -16.437 -12.069 17 -15.593 -12.069
2 24 5.091 -16.16 3.713 3.709 -16.16 5.104
2 24 -33.978 -10.144 12.096 -34.821 -6.997 12.096
2 24 -25.597 -6.997 12.096 -26.44 -10.144 12.096
2 24 -37.024 -18.174 5.652 -40.275 -18.174 6.524
2 24 44.321 -2.063 7.014 40.275 -2.063 8.097
2 24 -26.905 -14.045 -28.179 -27.95 -10.144 -28.179
2 24 -33.978 -10.144 28.207 -34.821 -6.997 28.207
2 24 -32.468 -10.144 30.221 -33.513 -6.242 30.221
2 24 -40.275 -16.437 12.096 -43.418 -15.593 12.096
2 24 -43.418 -15.593 12.096 -45.721 -13.29 12.096
2 24 -24.048 -16.901 30.221 -26.905 -14.045 30.221
2 24 20.143 -3.851 12.096 17 -4.694 12.096
2 24 -34.821 -6.997 28.207 -37.125 -4.694 28.207
2 24 -36.37 -3.386 28.207 -40.275 -2.34 28.207
2 24 -33.513 -6.242 30.221 -36.37 -3.386 30.221
2 24 -25.597 -6.997 28.207 -26.44 -10.144 28.207
2 24 -45.258 -1.65 8.365 -48.711 -5.396 4.835
2 24 44.321 -18.174 7.014 40.275 -18.174 8.097
2 24 -44.321 -18.174 7.014 -47.279 -18.174 4.056
2 24 11.707 -16.16 12.096 -11.707 -16.16 12.096
2 24 -37.125 -4.694 12.096 -40.275 -3.851 12.096
2 24 -40.275 -0.05 8.051 -44.297 -0.05 6.974
2 24 -36.237 -18.174 7.014 -40.275 -18.174 8.097
2 24 -37.125 -4.694 28.207 -40.275 -3.851 28.207
2 24 -36.37 -3.386 30.221 -40.275 -2.34 30.221
2 24 -17 -15.593 12.096 -20.143 -16.437 12.096
2 24 -44.297 -20.187 6.974 -47.239 -20.187 4.032
2 24 20.143 -0.855 30.221 15.16 -0.805 30.22
2 24 -17 -15.593 -28.179 -20.143 -16.437 -28.179
2 24 -33.278 -2.063 -4.028 -36.237 -2.063 -6.987
2 24 13.389 -6.242 30.221 12.344 -10.144 30.221
2 24 -48.711 -5.396 30.221 -50 -10.144 30.221
2 24 -40.275 -17.947 28.207 -44.173 -16.901 28.207
2 24 11.333 -16.807 30.22 -11.333 -16.807 30.22
2 24 -40.275 -2.34 28.207 -44.173 -3.386 28.207
2 24 -32.468 -10.144 28.207 -33.513 -14.045 28.207
2 24 -40.275 -0.855 30.221 -45.258 -1.65 30.221
2 24 -40.275 -18.174 8.097 -44.321 -18.174 7.014
2 24 40.275 -3.851 12.096 37.125 -4.694 12.096
2 24 23.293 -15.593 12.096 20.143 -16.437 12.096
2 24 -20.143 -2.34 28.207 -24.048 -3.386 28.207
2 24 -40.274 -20.187 9.657 -45.1 -20.187 8.365
2 24 48.711 -14.891 30.221 45.258 -18.637 30.221
2 24 -20.143 -3.851 28.207 -23.293 -4.694 28.207
2 24 -45.258 -1.65 30.221 -48.711 -5.396 30.221
2 24 43.418 -15.593 12.096 40.275 -16.437 12.096
2 24 -47.029 -6.242 28.207 -48.075 -10.144 28.207
2 24 -45.721 -13.29 28.207 -46.564 -10.144 28.207
2 24 -36.37 -16.901 28.207 -40.275 -17.947 28.207
2 24 20.143 -2.34 28.207 16.245 -3.386 28.207
2 24 -47.029 -6.242 30.221 -48.075 -10.144 30.221
2 24 -43.418 -15.593 28.207 -45.721 -13.29 28.207
2 24 -47.029 -14.045 28.207 -48.075 -10.144 28.207
2 24 -36.37 -16.901 30.221 -40.275 -17.947 30.221
2 24 20.143 -2.34 30.221 16.245 -3.386 30.221
2 24 -40.275 -16.437 28.207 -43.418 -15.593 28.207
2 24 20.143 -3.851 28.207 17 -4.694 28.207
2 24 -44.173 -3.386 30.221 -47.029 -6.242 30.221
2 24 -33.513 -14.045 30.221 -36.37 -16.901 30.221
2 24 -24.048 -3.386 30.221 -26.905 -6.242 30.221
2 24 -20.143 -17.947 28.207 -24.048 -16.901 28.207
2 24 -13.389 -14.045 30.221 -16.245 -16.901 30.221
2 24 36.37 -3.386 30.221 33.513 -6.242 30.221
2 24 47.029 -14.045 30.221 44.173 -16.901 30.221
2 24 26.905 -14.045 30.221 24.048 -16.901 30.221
2 24 16.245 -3.386 30.221 13.389 -6.242 30.221
2 24 45.258 -18.637 12.096 40.275 -19.432 12.096
2 24 -32.195 -18.174 0.014 -33.278 -18.174 4.056
2 24 -40.275 -20.187 8.05 -44.297 -20.187 6.974
2 24 -40.275 -19.432 30.221 -45.258 -18.637 30.221
2 24 -45.721 -13.29 12.096 -46.564 -10.144 12.096
2 24 20.143 -17.947 28.207 16.245 -16.901 28.207
2 24 43.534 -18.174 5.652 40.275 -18.174 6.524
2 24 40.275 -0.855 30.221 20.143 -0.855 30.221
2 24 -20.143 -0.855 30.221 -40.275 -0.855 30.221
2 24 -15.16 -0.805 30.22 -20.143 -0.855 30.221
2 24 -40.275 -18.174 6.524 -43.534 -18.174 5.652
2 24 15.16 -0.805 30.22 -15.16 -0.805 30.22
2 24 44.297 -20.187 6.974 40.275 -20.187 8.05
2 24 40.275 -3.322 12.096 13.433 -3.322 12.096
2 24 -13.433 -3.322 12.096 -40.275 -3.322 12.096
2 24 -40.275 -2.063 6.524 -43.534 -2.063 5.651
2 24 45.258 -1.65 30.221 40.275 -0.855 30.221
2 24 -40.275 -19.432 12.096 -45.258 -18.637 12.096
2 24 -45.1 -20.187 8.365 -48.63 -20.187 4.835
2 24 45.1 -20.187 8.365 40.274 -20.187 9.657
2 24 -48.711 -14.891 12.096 -50 -10.144 12.096
2 24 -26.905 -6.242 30.221 -27.95 -10.144 30.221
2 24 -48.711 -14.891 30.221 -50 -10.144 30.221
2 24 -44.173 -16.901 30.221 -47.029 -14.045 30.221
2 24 40.275 -2.34 30.221 36.37 -3.386 30.221
2 24 -45.258 -18.637 30.221 -48.711 -14.891 30.221
2 24 -26.905 -6.242 28.207 -27.95 -10.144 28.207
2 24 -46.478 -7.172 6.985 -47.261 -10.143 6.199
2 24 20.143 -17.947 30.221 16.245 -16.901 30.221
2 24 -17 -15.593 28.207 -20.143 -16.437 28.207
2 24 -47.029 -14.045 30.221 -48.075 -10.144 30.221
2 24 -16.245 -16.901 28.207 -20.143 -17.947 28.207
2 24 -44.173 -16.901 28.207 -47.029 -14.045 28.207
2 24 40.275 -2.34 28.207 36.37 -3.386 28.207
2 24 -40.275 -17.947 30.221 -44.173 -16.901 30.221
2 24 40.275 -19.432 30.221 -40.275 -19.432 30.221
2 24 -16.245 -16.901 30.221 -20.143 -17.947 30.221
2 24 40.275 -3.851 28.207 37.125 -4.694 28.207
2 24 44.173 -16.901 30.221 40.275 -17.947 30.221
2 24 40.275 -19.432 12.096 13.433 -19.432 12.096
2 24 -13.433 -19.432 12.096 -40.275 -19.432 12.096
2 24 -45.109 -5.734 8.365 -46.478 -7.172 6.985
2 24 11.333 -16.807 14.79 -11.333 -16.807 14.79
2 24 -17 -4.694 28.207 -20.143 -3.851 28.207
2 24 -16.245 -3.386 30.221 -20.143 -2.34 30.221
2 24 -26.905 -14.045 30.221 -27.95 -10.144 30.221
2 24 0 -18.173 7.873 -2.99 -18.173 7.453
2 24 40.275 -17.947 30.221 36.37 -16.901 30.221
2 24 -15.198 -4.077 -30.221 -16.245 -3.386 -30.193
2 24 -5.946 -18.173 1.863 -6.293 -18.173 0.014
2 24 -33.769 -2.063 0.014 -34.641 -2.063 3.269
2 24 -20.143 -3.851 12.096 -23.293 -4.694 12.096
2 24 -26.905 -14.045 28.207 -27.95 -10.144 28.207
2 24 40.275 -17.947 28.207 36.37 -16.901 28.207
2 24 -12.344 -10.144 30.221 -13.389 -14.045 30.221
2 24 1.945 -16.16 5.999 0 -16.16 6.281
2 24 12.615 -4.744 30.22 11.784 -6.52 30.22
2 24 48.711 -14.891 12.096 45.258 -18.637 12.096
2 24 -35.467 -3.318 8.365 -40.284 -3.314 9.657
2 24 -17 -4.694 -28.179 -20.143 -3.851 -28.179
2 24 36.37 -16.901 28.207 33.513 -14.045 28.207
2 24 -36.26 -0.05 -6.946 -40.275 -0.05 -8.023
2 24 -36.237 -18.174 -6.987 -40.275 -18.174 -8.07
2 24 -35.457 -20.187 -8.337 -40.274 -20.187 -9.629
2 24 23.293 -15.593 -12.069 20.143 -16.437 -12.069
2 24 -12.344 -10.144 28.207 -13.389 -14.045 28.207
2 24 44.297 -0.05 6.974 40.275 -0.05 8.051
2 24 -40.284 -3.314 9.657 -43.599 -4.148 8.795
2 24 1.945 -18.173 5.999 0 -18.173 6.281
2 24 -20.143 -16.437 12.096 -23.293 -15.593 12.096
2 24 40.275 -18.174 -6.496 37.024 -18.174 -5.624
2 24 40.274 -20.187 -9.629 35.457 -20.187 -8.337
2 24 -30.636 -0.855 0.014 -31.927 -0.855 -4.808
2 24 -32.242 -0.05 0.014 -33.318 -0.05 4.032
2 24 5.946 -16.16 1.863 5.091 -16.16 3.713
2 24 -33.513 -6.242 -30.193 -36.37 -3.386 -30.193
2 24 -14.697 -6.997 -12.069 -17 -4.694 -12.069
2 24 -32.242 -0.05 0.014 -33.318 -0.05 -4.005
2 24 25.597 -6.997 28.207 23.293 -4.694 28.207
2 24 26.905 -6.242 30.221 24.048 -3.386 30.221
2 24 13.433 -3.322 12.096 13.433 -19.432 12.096
2 24 45.1 -0.05 -8.337 40.274 -0.05 -9.629
2 24 -23.293 -15.593 12.096 -25.597 -13.29 12.096
2 24 -43.534 -2.063 5.651 -45.916 -2.063 3.269
2 24 -44.297 -0.05 6.974 -47.239 -0.05 4.032
2 24 -48.63 -20.187 4.835 -50 -20.187 0.014
2 24 12.281 -3.816 30.22 11.333 -3.48 30.22
2 24 24.048 -3.386 28.207 20.143 -2.34 28.207
2 24 1.945 -4.077 5.999 0 -4.077 6.281
2 24 12.615 -15.543 30.22 12.281 -16.471 30.22
2 24 40.275 -20.187 8.05 36.26 -20.187 6.974
2 24 2.99 -18.173 7.453 0 -18.173 7.873
2 24 -13.433 -3.322 12.096 -13.433 -19.432 12.096
2 24 23.293 -4.694 12.096 20.143 -3.851 12.096
2 24 -20.143 -3.851 -12.069 -23.293 -4.694 -12.069
2 24 -36.237 -2.063 -6.987 -40.275 -2.063 -8.07
2 24 23.293 -15.593 -28.179 20.143 -16.437 -28.179
2 24 -13.389 -6.242 28.207 -16.245 -3.386 28.207
2 24 -2.99 -18.173 7.453 -5.007 -18.173 6.298
2 24 5.091 -4.077 3.713 3.709 -4.077 5.104
2 24 43.534 -2.063 -5.624 40.275 -2.063 -6.496
2 24 -15.198 -4.077 -28.207 -16.245 -3.386 -28.179
2 24 -7.803 -18.173 -11.736 -7.803 -18.173 0.014
2 24 -7.824 -18.173 -17.118 -7.803 -18.173 -11.736
2 24 -7.477 -18.173 2.33 -7.803 -18.173 0.014
2 24 7.477 -18.173 2.33 6.642 -18.173 4.645
2 24 11.327 -19.432 -30.193 7.824 -19.432 -17.118
2 24 -25.597 -13.29 -28.179 -26.44 -10.144 -28.179
2 24 -26.905 -14.045 -30.193 -27.95 -10.144 -30.193
2 24 40.275 -16.437 -28.18 37.125 -15.593 -28.18
2 24 -30.636 -3.314 0.014 -31.917 -3.318 4.835
2 24 14.697 -6.997 -12.069 13.854 -10.144 -12.069
2 24 5.946 -18.173 1.863 5.091 -18.173 3.713
2 24 -32.195 -2.063 0.014 -33.278 -2.063 4.056
2 24 -5.091 -16.16 3.713 -5.946 -16.16 1.863
2 24 -6.642 -18.173 4.645 -7.477 -18.173 2.33
2 24 50 -10.144 12.096 48.711 -14.891 12.096
2 24 7.312 -20.237 2.307 6.313 -20.237 4.6
2 24 26.44 -10.144 12.096 25.597 -6.997 12.096
2 24 -16.245 -3.386 -30.193 -20.143 -2.34 -30.193
2 24 -13.854 -10.144 -28.179 -14.697 -13.29 -28.179
2 24 -6.293 -18.173 -11.404 -6.293 -18.173 0.014
2 24 -35.476 -0.855 8.365 -40.292 -0.855 9.657
2 24 50 -10.144 -12.069 47.239 -10.144 -12.069
2 24 -47.239 -10.144 -12.069 -50 -10.144 -12.069
2 24 14.697 -6.997 28.207 13.854 -10.144 28.207
2 24 43.418 -15.593 -28.18 40.275 -16.437 -28.18
2 24 -40.275 -3.322 12.096 -43.599 -4.148 12.096
2 24 -46.478 -7.172 -12.069 -47.239 -10.144 -12.069
2 24 40.275 -2.063 -6.496 37.024 -2.063 -5.624
2 24 6.293 -2.063 -11.404 6.293 -2.063 0.014
2 24 47.279 -18.174 -4.028 44.321 -18.174 -6.987
2 24 48.63 -20.187 -4.808 45.1 -20.187 -8.337
2 24 37.125 -15.593 -12.069 34.821 -13.29 -12.069
2 24 50 -20.187 0.014 48.63 -20.187 4.835
2 24 11.327 -0.805 -30.193 11.327 -4.077 -30.193
2 24 11.327 -16.16 -30.193 11.327 -19.432 -30.193
2 24 6.293 -4.077 -11.404 6.293 -4.077 0.014
2 24 7.803 -2.063 0.014 7.477 -2.063 2.33
2 24 45.917 -18.174 -3.241 43.534 -18.174 -5.624
2 24 47.239 -20.187 -4.005 44.297 -20.187 -6.946
2 24 46.564 -10.144 -28.18 45.721 -13.29 -28.18
2 24 46.789 -18.174 0.014 45.917 -18.174 3.269
2 24 12.615 -15.543 14.79 12.615 -15.543 30.22
2 24 34.821 -13.29 12.096 33.978 -10.144 12.096
2 24 33.513 -6.242 -28.18 32.468 -10.144 -28.18
2 24 14.697 -13.29 -12.069 13.854 -10.144 -12.069
2 24 14.697 -13.29 -28.179 13.854 -10.144 -28.179
2 24 34.641 -2.063 -3.241 33.769 -2.063 0.014
2 24 31.928 -0.05 -4.808 30.636 -0.05 0.014
2 24 7.803 -0.05 -9.09 7.824 -0.805 -17.118
2 24 12.281 -3.816 14.79 12.281 -3.816 30.22
2 24 7.803 -2.063 -11.736 7.803 -2.063 0.014
2 24 7.824 -2.063 -17.118 7.803 -2.063 -11.736
2 24 48.315 -20.187 0.014 47.239 -20.187 4.032
2 24 46.564 -10.144 12.096 45.721 -6.997 12.096
2 24 26.44 -10.144 -12.069 25.597 -6.997 -12.069
2 24 47.239 -10.144 12.096 46.478 -7.172 12.096
2 24 7.803 -0.05 -9.09 7.803 0 0.014
2 24 11.707 -4.077 -28.179 11.707 -4.077 12.096
2 24 48.075 -10.144 -28.18 47.029 -14.045 -28.18
2 24 48.362 -18.174 0.014 47.279 -18.174 4.056
2 24 47.261 -10.143 6.199 46.478 -7.172 6.985
2 24 12.615 -4.744 14.79 12.615 -4.744 30.22
2 24 8.794 0 -11.902 8.832 -0.805 -20.88
2 24 48.075 -10.144 -30.193 47.029 -14.045 -30.193
2 24 31.928 -3.318 -4.808 30.636 -3.314 0.014
2 24 13.433 -3.322 -12.069 13.433 -3.322 12.096
2 24 50 -10.144 -30.193 48.711 -14.891 -30.193
2 24 7.803 0 0.014 7.312 0 2.307
2 24 17 -15.593 -28.179 14.697 -13.29 -28.179
2 24 25.597 -6.997 -12.069 23.293 -4.694 -12.069
2 24 6.293 -2.063 0.014 5.946 -2.063 1.863
2 24 33.278 -2.063 -4.028 32.195 -2.063 0.014
2 24 48.63 -10.127 -4.808 47.241 -10.16 -6.195
2 24 31.928 -0.855 -4.808 30.636 -0.855 0.014
2 24 11.707 -4.077 -28.179 11.707 -16.16 -28.179
2 24 48.075 -10.144 30.221 47.029 -6.242 30.221
2 24 11.707 -16.16 -28.179 11.707 -16.16 12.096
2 24 12.281 -16.471 30.22 11.333 -16.807 30.22
2 24 24.048 -16.901 28.207 20.143 -17.947 28.207
2 24 50 -10.144 -12.069 50 -10.144 12.096
2 24 47.029 -6.242 -28.18 44.173 -3.386 -28.18
2 24 45.721 -6.997 12.096 43.418 -4.694 12.096
2 24 48.075 -10.144 28.207 47.029 -6.242 28.207
2 24 34.641 -18.174 -3.241 33.769 -18.174 0.014
2 24 35.476 -0.05 8.365 31.928 -0.05 4.835
2 24 48.63 -0.05 -4.808 45.1 -0.05 -8.337
2 24 46.478 -7.172 -12.069 43.599 -4.148 -12.069
2 24 46.789 -18.174 0.014 45.917 -18.174 -3.241
2 24 48.315 -20.187 0.014 47.239 -20.187 -4.005
2 24 47.239 -10.144 -12.069 46.478 -7.172 -12.069
2 24 48.316 -0.05 0.014 47.239 -0.05 4.032
2 24 48.362 -18.174 0.014 47.279 -18.174 -4.028
2 24 50 -20.187 0.014 48.63 -20.187 -4.808
2 24 48.362 -2.063 0.014 47.279 -2.063 4.056
2 24 26.44 -10.144 -28.179 25.597 -6.997 -28.179
2 24 31.918 -3.318 4.835 30.636 -3.314 0.014
2 24 23.293 -15.593 28.207 20.143 -16.437 28.207
2 24 45.721 -6.997 -28.18 43.418 -4.694 -28.18
2 24 25.597 -6.997 -28.179 23.293 -4.694 -28.179
2 24 33.319 -20.187 4.032 32.242 -20.187 0.014
2 24 26.905 -6.242 -30.193 24.048 -3.386 -30.193
2 24 47.239 -0.05 -4.005 44.297 -0.05 -6.946
2 24 46.788 -2.063 0.014 45.916 -2.063 3.269
2 24 37.125 -15.593 -28.18 34.821 -13.29 -28.18
2 24 36.37 -16.901 -30.193 33.513 -14.045 -30.193
2 24 34.821 -13.29 -12.069 33.978 -10.144 -12.069
2 24 34.641 -18.174 3.269 33.769 -18.174 0.014
2 24 45.258 -18.637 30.221 40.275 -19.432 30.221
2 24 44.173 -16.901 28.207 40.275 -17.947 28.207
2 24 49.922 -0.05 0.014 48.63 -0.05 4.835
2 24 47.029 -6.242 -30.193 44.173 -3.386 -30.193
2 24 47.241 -10.16 -6.195 46.342 -7.172 -6.986
2 24 43.418 -15.593 28.207 40.275 -16.437 28.207
2 24 45.721 -6.997 -12.069 43.418 -4.694 -12.069
2 24 26.905 -6.242 -28.179 24.048 -3.386 -28.179
2 24 33.278 -18.174 4.056 32.195 -18.174 0.014
2 24 50 -10.144 0.014 48.63 -10.135 4.835
2 24 36.37 -16.901 -28.18 33.513 -14.045 -28.18
2 24 45.916 -2.063 -3.241 43.534 -2.063 -5.624
2 24 33.513 -6.242 -30.193 32.468 -10.144 -30.193
2 24 24.048 -16.901 30.221 20.143 -17.947 30.221
2 24 47.279 -2.063 -4.028 44.321 -2.063 -6.987
2 24 34.821 -13.29 -28.18 33.978 -10.144 -28.18
2 24 33.513 -14.045 -30.193 32.468 -10.144 -30.193
2 24 34.641 -2.063 3.269 33.769 -2.063 0.014
2 24 33.318 -0.05 4.032 32.242 -0.05 0.014
2 24 47.239 -10.144 -12.069 47.241 -10.16 -6.195
2 24 46.564 -10.144 -12.069 45.721 -6.997 -12.069
2 24 31.928 -0.05 4.835 30.636 -0.05 0.014
2 24 46.564 -10.144 -28.18 45.721 -6.997 -28.18
2 24 50 -10.144 -30.193 48.711 -5.396 -30.193
2 24 49.922 -0.05 0.014 48.63 -0.05 -4.808
2 24 48.075 -10.144 -30.193 47.029 -6.242 -30.193
2 24 46.342 -7.172 -6.986 45.1 -5.726 -8.337
2 24 48.711 -5.396 -30.193 45.258 -1.65 -30.193
2 24 27.95 -10.144 -28.179 26.905 -6.242 -28.179
2 24 48.362 -2.063 0.014 47.279 -2.063 -4.028
2 24 48.075 -10.144 -28.18 47.029 -6.242 -28.18
2 24 47.261 -10.143 6.199 47.239 -10.144 12.096
2 24 33.513 -14.045 -28.18 32.468 -10.144 -28.18
2 24 33.278 -2.063 4.056 32.195 -2.063 0.014
2 24 31.928 -0.855 4.835 30.636 -0.855 0.014
2 24 45.1 -5.726 -8.337 43.599 -4.148 -8.748
2 24 33.318 -0.05 -4.005 32.242 -0.05 0.014
2 24 27.95 -10.144 -30.193 26.905 -6.242 -30.193
2 24 31.928 -20.187 4.835 30.636 -20.187 0.014
2 24 46.788 -2.063 0.014 45.916 -2.063 -3.241
2 24 48.316 -0.05 0.014 47.239 -0.05 -4.005
2 24 48.711 -5.396 -4.808 45.258 -1.65 -8.337
2 24 50 -10.144 0.014 48.63 -10.127 -4.808
0 FILE 32523.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 s/32523s01.dat
4 16 9 10 20 9 -10 20 9 -10 -20 9 10 -20
0 FILE 32316.dat
1 16 0 -10 -40 9 0 0 0 1 0 0 0 -9 2-4edge.dat
1 16 0 10 -40 9 0 0 0 1 0 0 0 -9 2-4edge.dat
1 16 0 -10 -40 9 0 0 0 20 0 0 0 -9 2-4cyli.dat
1 16 0 -10 40 -9 0 0 0 1 0 0 0 9 2-4edge.dat
1 16 0 10 40 -9 0 0 0 1 0 0 0 9 2-4edge.dat
1 16 0 0 40 1 0 0 0 1 0 0 0 -1 beamhole.dat
1 16 0 0 20 1 0 0 0 1 0 0 0 -1 beamhole.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 -1 beamhole.dat
1 16 0 0 -20 1 0 0 0 1 0 0 0 -1 beamhole.dat
1 16 0 -10 40 -9 0 0 0 20 0 0 0 9 2-4cyli.dat
1 16 0 -8 -40 6 0 0 0 16 0 0 0 6 4-4cyli.dat
1 16 0 -10 -40 1 0 0 0 1 0 0 0 1 peghole.dat
1 16 0 10 -40 -1 0 0 0 -1 0 0 0 1 peghole.dat
`,`1 16 0 -10 -40 1 0 0 0 1 0 0 0 1 4-4ring8.dat
1 16 0 10 -40 -1 0 0 0 -1 0 0 0 1 4-4ring8.dat
1 16 9 0 0 0 -1 0 0 0 -10 40 0 0 rect2p.dat
1 16 -9 0 0 0 1 0 0 0 -10 -40 0 0 rect2p.dat
0 FILE s/3811s01.dat
1 16 0 2 320 316 0 0 0 0 2 0 -1 0 rect2p.dat
1 16 320 2 0 0 -1 0 0 0 2 316 0 0 rect2p.dat
1 16 0 2 -320 316 0 0 0 0 2 0 1 0 rect2p.dat
1 16 -320 2 0 0 1 0 0 0 2 316 0 0 rect2p.dat
1 16 316 4 316 4 0 0 0 1 0 0 0 4 1-4edge.dat
1 16 -316 4 316 -4 0 0 0 1 0 0 0 4 1-4edge.dat
1 16 -316 4 -316 -4 0 0 0 1 0 0 0 -4 1-4edge.dat
1 16 316 4 -316 4 0 0 0 1 0 0 0 -4 1-4edge.dat
1 16 316 0 316 4 0 0 0 1 0 0 0 4 1-4edge.dat
1 16 -316 0 316 -4 0 0 0 1 0 0 0 4 1-4edge.dat
1 16 -316 0 -316 -4 0 0 0 1 0 0 0 -4 1-4edge.dat
1 16 316 0 -316 4 0 0 0 1 0 0 0 -4 1-4edge.dat
1 16 316 4 316 4 0 0 0 -1 0 0 0 4 1-4disc.dat
1 16 -316 4 316 -4 0 0 0 -1 0 0 0 4 1-4disc.dat
1 16 -316 4 -316 -4 0 0 0 -1 0 0 0 -4 1-4disc.dat
1 16 316 4 -316 4 0 0 0 -1 0 0 0 -4 1-4disc.dat
4 16 316 4 316 316 4 320 -316 4 320 -316 4 316
4 16 -316 4 -316 -316 4 -320 316 4 -320 316 4 -316
4 16 320 4 316 -320 4 316 -320 4 -316 320 4 -316
1 16 316 0 316 4 0 0 0 4 0 0 0 4 1-4cyli.dat
1 16 -316 0 316 -4 0 0 0 4 0 0 0 4 1-4cyli.dat
1 16 -316 0 -316 -4 0 0 0 4 0 0 0 -4 1-4cyli.dat
1 16 316 0 -316 4 0 0 0 4 0 0 0 -4 1-4cyli.dat
0 FILE 1-4disc.dat
3 16 0 0 0 1 0 0 0.924 0 0.383
3 16 0 0 0 0.924 0 0.383 0.707 0 0.707
3 16 0 0 0 0.707 0 0.707 0.383 0 0.924
3 16 0 0 0 0.383 0 0.924 0 0 1
0 FILE stug8.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stug-8x8.dat
0 FILE stug-16x16.dat
1 16 -80 0 80 1 0 0 0 1 0 0 0 1 stug-8x8.dat
1 16 80 0 80 1 0 0 0 1 0 0 0 1 stug-8x8.dat
1 16 -80 0 -80 1 0 0 0 1 0 0 0 1 stug-8x8.dat
1 16 80 0 -80 1 0 0 0 1 0 0 0 1 stug-8x8.dat
0 FILE box4o8a.dat
2 24 1 0 1 1 1 1
2 24 -1 0 1 -1 1 1
2 24 1 0 -1 1 1 -1
2 24 -1 0 -1 -1 1 -1
4 16 -1 1 1 -1 0 1 1 0 1 1 1 1
4 16 -1 1 -1 -1 0 -1 -1 0 1 -1 1 1
4 16 1 1 -1 1 0 -1 -1 0 -1 -1 1 -1
4 16 1 1 1 1 0 1 1 0 -1 1 1 -1
0 FILE 1-4chrd.dat
4 16 0.924 0 0.383 0.383 0 0.924 0 0 1 1 0 0
3 16 0.707 0 0.707 0.383 0 0.924 0.924 0 0.383
0 FILE rect2p.dat
2 24 1 0 1 -1 0 1
2 24 -1 0 -1 1 0 -1
4 16 -1 0 1 -1 0 -1 1 0 -1 1 0 1
0 FILE 1-4cylo.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 1-4edge.dat
1 16 0 1 0 1 0 0 0 1 0 0 0 1 1-4edge.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 1-4cyli.dat
0 FILE box5.dat
2 24 1 1 1 -1 1 1
2 24 -1 1 1 -1 1 -1
2 24 -1 1 -1 1 1 -1
2 24 1 1 -1 1 1 1
2 24 1 0 1 -1 0 1
2 24 -1 0 1 -1 0 -1
2 24 -1 0 -1 1 0 -1
2 24 1 0 -1 1 0 1
2 24 1 0 1 1 1 1
2 24 -1 0 1 -1 1 1
2 24 1 0 -1 1 1 -1
2 24 -1 0 -1 -1 1 -1
4 16 -1 1 1 1 1 1 1 1 -1 -1 1 -1
4 16 -1 1 1 -1 0 1 1 0 1 1 1 1
4 16 -1 1 -1 -1 0 -1 -1 0 1 -1 1 1
4 16 1 1 -1 1 0 -1 -1 0 -1 -1 1 -1
4 16 1 1 1 1 0 1 1 0 -1 1 1 -1
0 FILE box2-5.dat
2 24 1 1 1 -1 1 1
2 24 1 1 -1 -1 1 -1
2 24 1 -1 1 -1 -1 1
2 24 -1 -1 1 -1 1 1
2 24 1 -1 1 1 1 1
2 24 -1 1 -1 -1 1 1
2 24 1 1 -1 1 1 1
4 16 1 1 1 1 1 -1 -1 1 -1 -1 1 1
4 16 1 1 1 -1 1 1 -1 -1 1 1 -1 1
0 FILE rect.dat
2 24 1 0 1 -1 0 1
2 24 -1 0 1 -1 0 -1
2 24 -1 0 -1 1 0 -1
2 24 1 0 -1 1 0 1
4 16 -1 0 1 -1 0 -1 1 0 -1 1 0 1
0 FILE s/91405s01.dat
1 16 -10 0 -2.5 1 0 0 0 -4 0 0 0 -1.5 box4-3p.dat
1 16 10 0 -2.5 1 0 0 0 -4 0 0 0 -1.5 box4-3p.dat
1 16 10 0 2.5 -1 0 0 0 -4 0 0 0 1.5 box4-3p.dat
1 16 -10 0 2.5 -1 0 0 0 -4 0 0 0 1.5 box4-3p.dat
1 16 -20 -4 0 1.414 0 1.414 0 1 0 -1.414 0 1.414 1-4ring3.dat
1 16 -20 -4 0 4.243 0 4.243 0 1 0 -4.243 0 4.243 1-4edge.dat
1 16 -20 -4 0 4.243 0 4.243 0 4 0 -4.243 0 4.243 1-4cyli.dat
1 16 -20 0 0 4.243 0 4.243 0 1 0 -4.243 0 4.243 1-4edge.dat
4 16 16 -4 1 -12.199 -4 1 -12 -4 0 16 -4 0
4 16 -12.199 -4 -1 16 -4 -1 16 -4 0 -12 -4 0
1 16 0 -2 1 9 0 0 0 0 2 0 -1 0 rect2p.dat
1 16 0 -2 -1 9 0 0 0 0 2 0 1 0 rect2p.dat
1 16 -11.805 -2 2.03 0 0.205 -0.6 2 0 0 0 -1.03 0 box2-7.dat
1 16 -11.805 -2 -2.03 0 0.205 -0.6 2 0 0 0 1.03 0 box2-7.dat
1 16 -13.476 -2 -4.359 -0.867 -1 0 0 0 2 -1.298 0 0 rect2p.dat
1 16 -13.476 -2 4.359 -0.867 -1 0 0 0 2 1.298 0 0 rect2p.dat
1 16 13.5 -2 1 2.5 0 0 0 0 2 0 -1 0 rect2p.dat
1 16 13.5 -2 -1 2.5 0 0 0 0 2 0 1 0 rect2p.dat
2 24 11 0 4 9 0 4
2 24 -9 0 4 -11 0 4
2 24 -9 0 -4 -11 0 -4
2 24 11 0 -4 9 0 -4
5 24 -12.609 -4 -3.061 -12.609 0 -3.061 -12 -2 0 -14.343 -2 -5.657
5 24 -12.609 -4 3.061 -12.609 0 3.061 -12 -2 0 -14.343 -2 5.657
5 24 -14.343 -4 5.657 -14.343 0 5.657 -12.609 -2 3.061 -16.939 -2 7.391
5 24 -14.343 -4 -5.657 -14.343 0 -5.657 -16.939 -2 -7.391 -12.609 -2 -3.061
0 FILE s/91405s02.dat
1 16 -10 0 -2.5 1 0 0 0 -4 0 0 0 -1.5 box4-3p.dat
1 16 10 0 -2.5 1 0 0 0 -4 0 0 0 -1.5 box4-3p.dat
1 16 10 0 2.5 -1 0 0 0 -4 0 0 0 1.5 box4-3p.dat
1 16 -10 0 2.5 -1 0 0 0 -4 0 0 0 1.5 box4-3p.dat
1 16 -20 -4 0 1.414 0 1.414 0 1 0 -1.414 0 1.414 1-4ring3.dat
1 16 -20 -4 0 4.243 0 4.243 0 1 0 -4.243 0 4.243 1-4edge.dat
1 16 -20 -4 0 4.243 0 4.243 0 4 0 -4.243 0 4.243 1-4cyli.dat
1 16 -20 0 0 4.243 0 4.243 0 1 0 -4.243 0 4.243 1-4edge.dat
1 16 20 -4 0 -1.414 0 -1.414 0 1 0 1.414 0 -1.414 1-4ring3.dat
1 16 20 -4 0 -4.243 0 -4.243 0 1 0 4.243 0 -4.243 1-4edge.dat
1 16 20 -4 0 -4.243 0 -4.243 0 4 0 4.243 0 -4.243 1-4cyli.dat
1 16 20 0 0 -4.243 0 -4.243 0 1 0 4.243 0 -4.243 1-4edge.dat
4 16 12.199 -4 1 -12.199 -4 1 -12 -4 0 12 -4 0
4 16 -12.199 -4 -1 12.199 -4 -1 12 -4 0 -12 -4 0
1 16 0 -2 1 9 0 0 0 0 2 0 -1 0 rect2p.dat
1 16 0 -2 -1 9 0 0 0 0 2 0 1 0 rect2p.dat
1 16 -11.805 -2 2.03 0 0.205 -0.6 2 0 0 0 -1.03 0 box2-7.dat
1 16 -11.805 -2 -2.03 0 0.205 -0.6 2 0 0 0 1.03 0 box2-7.dat
1 16 11.805 -2 -2.03 0 -0.205 0.6 2 0 0 0 1.03 0 box2-7.dat
1 16 11.805 -2 2.03 0 -0.205 0.6 2 0 0 0 -1.03 0 box2-7.dat
1 16 13.476 -2 4.359 0.867 1 0 0 0 2 1.298 0 0 rect2p.dat
1 16 13.476 -2 -4.359 0.867 1 0 0 0 2 -1.298 0 0 rect2p.dat
1 16 -13.476 -2 -4.359 -0.867 -1 0 0 0 2 -1.298 0 0 rect2p.dat
1 16 -13.476 -2 4.359 -0.867 -1 0 0 0 2 1.298 0 0 rect2p.dat
2 24 11 0 4 9 0 4
2 24 -9 0 4 -11 0 4
2 24 -9 0 -4 -11 0 -4
2 24 11 0 -4 9 0 -4
5 24 12.609 -4 3.061 12.609 0 3.061 12 -2 0 14.343 -2 5.657
5 24 12.609 -4 -3.061 12.609 0 -3.061 12 -2 0 14.343 -2 -5.657
5 24 -12.609 -4 -3.061 -12.609 0 -3.061 -12 -2 0 -14.343 -2 -5.657
5 24 -12.609 -4 3.061 -12.609 0 3.061 -12 -2 0 -14.343 -2 5.657
5 24 -14.343 -4 5.657 -14.343 0 5.657 -12.609 -2 3.061 -16.939 -2 7.391
5 24 -14.343 -4 -5.657 -14.343 0 -5.657 -16.939 -2 -7.391 -12.609 -2 -3.061
5 24 14.343 -4 -5.657 14.343 0 -5.657 12.609 -2 -3.061 16.939 -2 -7.391
5 24 14.343 -4 5.657 14.343 0 5.657 16.939 -2 7.391 12.609 -2 3.061
0 FILE stud.dat
1 16 0 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 0 -4 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 0 0 0 6 0 0 0 -4 0 0 0 6 4-4cyli.dat
1 16 0 -4 0 6 0 0 0 1 0 0 0 6 4-4disc.dat
0 FILE stug4-2x2.dat
0 FILE stug-3x3.dat
1 16 -20 0 -20 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -20 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -20 0 20 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 0 -20 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 0 0 20 1 0 0 0 1 0 0 0 1 stud.dat
1 16 20 0 -20 1 0 0 0 1 0 0 0 1 stud.dat
1 16 20 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 20 0 20 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE s/3008s01.dat
1 16 0 4 0 1 0 0 0 -5 0 0 0 1 stug3-1x7.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stug-1x8.dat
1 16 0 24 0 80 0 0 0 -24 0 0 0 10 box4t.dat
1 16 0 24 0 76 0 0 0 -20 0 0 0 6 box5.dat
4 16 80 24 10 76 24 6 -76 24 6 -80 24 10
4 16 -80 24 10 -76 24 6 -76 24 -6 -80 24 -10
4 16 -80 24 -10 -76 24 -6 76 24 -6 80 24 -10
4 16 80 24 -10 76 24 -6 76 24 6 80 24 10
0 FILE s/3009s01.dat
1 16 0 24 0 56 0 0 0 -20 0 0 0 6 box5.dat
4 16 60 24 10 56 24 6 -56 24 6 -60 24 10
4 16 -60 24 10 -56 24 6 -56 24 -6 -60 24 -10
4 16 -60 24 -10 -56 24 -6 56 24 -6 60 24 -10
4 16 60 24 -10 56 24 -6 56 24 6 60 24 10
2 24 60 0 10 -60 0 10
2 24 -60 0 10 -60 0 -10
2 24 -60 0 -10 60 0 -10
2 24 60 0 -10 60 0 10
2 24 60 24 10 -60 24 10
2 24 -60 24 10 -60 24 -10
2 24 -60 24 -10 60 24 -10
2 24 60 24 -10 60 24 10
2 24 60 24 10 60 0 10
2 24 -60 24 10 -60 0 10
2 24 60 24 -10 60 0 -10
2 24 -60 24 -10 -60 0 -10
4 16 -60 0 -10 60 0 -10 60 0 10 -60 0 10
4 16 -60 0 10 -60 24 10 -60 24 -10 -60 0 -10
4 16 60 0 10 60 24 10 -60 24 10 -60 0 10
4 16 60 0 -10 60 24 -10 60 24 10 60 0 10
1 16 50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE s/3010s01.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 stug-1x4.dat
1 16 0 4 0 1 0 0 0 -5 0 0 0 1 stug3-1x3.dat
1 16 0 24 0 -40 0 0 0 -24 0 0 0 10 box4t.dat
1 16 0 24 0 -36 0 0 0 -20 0 0 0 6 box5.dat
4 16 -36 24 -6 36 24 -6 40 24 -10 -40 24 -10
4 16 40 24 -10 36 24 -6 36 24 6 40 24 10
4 16 40 24 10 36 24 6 -36 24 6 -40 24 10
4 16 -40 24 10 -36 24 6 -36 24 -6 -40 24 -10
0 FILE s/3004s01.dat
1 16 0 24 0 16 0 0 0 -20 0 0 0 6 box5.dat
4 16 20 24 10 16 24 6 -16 24 6 -20 24 10
4 16 -20 24 10 -16 24 6 -16 24 -6 -20 24 -10
4 16 -20 24 -10 -16 24 -6 16 24 -6 20 24 -10
4 16 20 24 -10 16 24 -6 16 24 6 20 24 10
1 16 0 24 0 20 0 0 0 -24 0 0 0 10 box4t.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE s/3005s01.dat
1 16 0 0 0 0 0 1 0 1 0 -1 0 0 stud.dat
1 16 0 24 0 -10 0 0 0 -24 0 0 0 10 box4t.dat
1 16 0 24 0 -6 0 0 0 -20 0 0 0 6 box5.dat
4 16 -6 24 -6 6 24 -6 10 24 -10 -10 24 -10
4 16 10 24 -10 6 24 -6 6 24 6 10 24 10
4 16 6 24 6 -6 24 6 -10 24 10 10 24 10
4 16 -10 24 10 -6 24 6 -6 24 -6 -10 24 -10
0 FILE box3u2p.dat
2 24 1 1 1 -1 1 1
2 24 -1 1 -1 1 1 -1
2 24 1 0 1 -1 0 1
2 24 -1 0 -1 1 0 -1
2 24 1 1 1 1 1 -1
2 24 -1 1 1 -1 1 -1
2 24 1 1 1 1 0 1
2 24 1 1 -1 1 0 -1
2 24 -1 1 1 -1 0 1
2 24 -1 1 -1 -1 0 -1
4 16 -1 1 -1 -1 1 1 1 1 1 1 1 -1
4 16 -1 1 1 -1 0 1 1 0 1 1 1 1
4 16 1 1 -1 1 0 -1 -1 0 -1 -1 1 -1
0 FILE s/4162s01.dat
1 16 0 7 0 80 0 0 0 -7 0 0 0 10 box4.dat
1 16 0 8 0 76 0 0 0 -4 0 0 0 6 box5.dat
4 16 79 8 9 76 8 6 -76 8 6 -79 8 9
4 16 -79 8 9 -76 8 6 -76 8 -6 -79 8 -9
4 16 -79 8 -9 -76 8 -6 76 8 -6 79 8 -9
4 16 79 8 -9 76 8 -6 76 8 6 79 8 9
1 16 0 8 0 79 0 0 0 -1 0 0 0 9 box4.dat
4 16 80 7 10 79 7 9 -79 7 9 -80 7 10
4 16 -80 7 10 -79 7 9 -79 7 -9 -80 7 -10
4 16 -80 7 -10 -79 7 -9 79 7 -9 80 7 -10
4 16 80 7 -10 79 7 -9 79 7 9 80 7 10
1 16 0 4 0 1 0 0 0 -1 0 0 0 1 stug3-1x7.dat
0 FILE s/6636s01.dat
1 16 0 8 0 59 0 0 0 -1 0 0 0 9 box4.dat
1 16 0 7 0 60 0 0 0 -7 0 0 0 10 box4.dat
1 16 0 8 0 56 0 0 0 -4 0 0 0 6 box5.dat
1 16 0 4 0 1 0 0 0 -1 0 0 0 -1 stug3-1x5.dat
4 16 59 8 9 56 8 6 -56 8 6 -59 8 9
4 16 -59 8 9 -56 8 6 -56 8 -6 -59 8 -9
4 16 -59 8 -9 -56 8 -6 56 8 -6 59 8 -9
4 16 59 8 -9 56 8 -6 56 8 6 59 8 9
4 16 60 7 10 59 7 9 -59 7 9 -60 7 10
4 16 -60 7 10 -59 7 9 -59 7 -9 -60 7 -10
4 16 -60 7 -10 -59 7 -9 59 7 -9 60 7 -10
4 16 60 7 -10 59 7 -9 59 7 9 60 7 10
0 FILE s/2431s01.dat
1 16 0 0 0 40 0 0 0 7 0 0 0 10 box4.dat
1 16 0 7 0 39 0 0 0 1 0 0 0 9 box4.dat
1 16 0 8 0 36 0 0 0 -4 0 0 0 6 box5.dat
4 16 -39 8 9 -36 8 6 -36 8 -6 -39 8 -9
4 16 39 8 -9 36 8 -6 36 8 6 39 8 9
4 16 39 8 9 36 8 6 -36 8 6 -39 8 9
4 16 -39 8 -9 -36 8 -6 36 8 -6 39 8 -9
4 16 -40 7 10 -39 7 9 -39 7 -9 -40 7 -10
4 16 40 7 -10 39 7 -9 39 7 9 40 7 10
4 16 40 7 10 39 7 9 -39 7 9 -40 7 10
4 16 -40 7 -10 -39 7 -9 39 7 -9 40 7 -10
0 FILE s/3069bs01.dat
1 16 0 0 0 20 0 0 0 7 0 0 0 10 box4.dat
1 16 0 7 0 19 0 0 0 1 0 0 0 9 box4.dat
1 16 0 8 0 16 0 0 0 -4 0 0 0 6 box5.dat
4 16 -19 8 9 -16 8 6 -16 8 -6 -19 8 -9
4 16 19 8 -9 16 8 -6 16 8 6 19 8 9
4 16 19 8 9 16 8 6 -16 8 6 -19 8 9
4 16 -19 8 -9 -16 8 -6 16 8 -6 19 8 -9
4 16 -20 7 10 -19 7 9 -19 7 -9 -20 7 -10
4 16 20 7 -10 19 7 -9 19 7 9 20 7 10
4 16 20 7 10 19 7 9 -19 7 9 -20 7 10
4 16 -20 7 -10 -19 7 -9 19 7 -9 20 7 -10
0 FILE s/3070bs01.dat
1 16 0 0 0 10 0 0 0 7 0 0 0 10 box4.dat
1 16 0 8 0 6 0 0 0 -4 0 0 0 6 box5.dat
1 16 0 7 0 9 0 0 0 1 0 0 0 9 box4.dat
4 16 9 8 9 6 8 6 -6 8 6 -9 8 9
4 16 -9 8 9 -6 8 6 -6 8 -6 -9 8 -9
4 16 -9 8 -9 -6 8 -6 6 8 -6 9 8 -9
4 16 9 8 -9 6 8 -6 6 8 6 9 8 9
4 16 10 7 10 9 7 9 -9 7 9 -10 7 10
4 16 -10 7 10 -9 7 9 -9 7 -9 -10 7 -10
4 16 -10 7 -10 -9 7 -9 9 7 -9 10 7 -10
4 16 10 7 -10 9 7 -9 9 7 9 10 7 10
0 FILE s/14719s01.dat
4 16 26 4 -6 -6 4 -6 6 4 6 26 4 6
4 16 6 4 26 6 4 6 -6 4 -6 -6 4 26
1 16 0 6 16 0 6 0 2 0 0 0 0 10 box2-7.dat
1 16 16 6 0 0 10 0 2 0 0 0 0 6 box2-7.dat
1 16 10 6 10 0 -16 0 2 0 0 0 0 -16 box2-5.dat
2 24 6 8 6 6 4 6
4 16 29 8 9 26 8 6 6 8 6 9 8 9
4 16 29 8 -9 26 8 -6 26 8 6 29 8 9
4 16 -9 8 -9 -6 8 -6 26 8 -6 29 8 -9
4 16 -9 8 29 -6 8 26 -6 8 -6 -9 8 -9
4 16 9 8 29 6 8 26 -6 8 26 -9 8 29
4 16 9 8 9 6 8 6 6 8 26 9 8 29
1 16 10 7.5 10 0 -19 0 0.5 0 0 0 0 -19 box2-5.dat
1 16 19 7.5 0 0 10 0 0.5 0 0 0 0 9 box2-7.dat
1 16 0 7.5 19 0 9 0 0.5 0 0 0 0 10 box2-7.dat
2 24 9 8 9 9 7 9
4 16 9 7 9 10 7 10 30 7 10 29 7 9
4 16 29 7 9 30 7 10 30 7 -10 29 7 -9
4 16 29 7 -9 30 7 -10 -10 7 -10 -9 7 -9
4 16 -9 7 -9 -10 7 -10 -10 7 30 -9 7 29
4 16 -9 7 29 -10 7 30 10 7 30 9 7 29
4 16 9 7 29 10 7 30 10 7 10 9 7 9
1 16 10 3.5 10 0 -20 0 3.5 0 0 0 0 -20 box2-5.dat
1 16 20 3.5 0 0 10 0 3.5 0 0 0 0 10 box2-7.dat
1 16 0 3.5 20 0 10 0 3.5 0 0 0 0 10 box2-7.dat
2 24 10 7 10 10 0 10
0 FILE box4.dat
2 24 1 1 1 -1 1 1
2 24 -1 1 1 -1 1 -1
2 24 -1 1 -1 1 1 -1
2 24 1 1 -1 1 1 1
2 24 1 0 1 -1 0 1
2 24 -1 0 1 -1 0 -1
2 24 -1 0 -1 1 0 -1
2 24 1 0 -1 1 0 1
2 24 1 0 1 1 1 1
2 24 -1 0 1 -1 1 1
2 24 1 0 -1 1 1 -1
2 24 -1 0 -1 -1 1 -1
4 16 -1 1 1 -1 0 1 1 0 1 1 1 1
4 16 -1 1 -1 -1 0 -1 -1 0 1 -1 1 1
4 16 1 1 -1 1 0 -1 -1 0 -1 -1 1 -1
4 16 1 1 1 1 0 1 1 0 -1 1 1 -1
0 FILE 4-4edge.dat
2 24 1 0 0 0.924 0 0.383
2 24 0.924 0 0.383 0.707 0 0.707
2 24 0.707 0 0.707 0.383 0 0.924
2 24 0.383 0 0.924 0 0 1
2 24 0 0 1 -0.383 0 0.924
2 24 -0.383 0 0.924 -0.707 0 0.707
2 24 -0.707 0 0.707 -0.924 0 0.383
2 24 -0.924 0 0.383 -1 0 0
2 24 -1 0 0 -0.924 0 -0.383
2 24 -0.924 0 -0.383 -0.707 0 -0.707
2 24 -0.707 0 -0.707 -0.383 0 -0.924
2 24 -0.383 0 -0.924 0 0 -1
2 24 0 0 -1 0.383 0 -0.924
2 24 0.383 0 -0.924 0.707 0 -0.707
2 24 0.707 0 -0.707 0.924 0 -0.383
2 24 0.924 0 -0.383 1 0 0
0 FILE 4-4cyli.dat
4 16 1 1 0 0.924 1 0.383 0.924 0 0.383 1 0 0
5 24 1 0 0 1 1 0 0.924 0 0.383 0.924 0 -0.383
4 16 0.924 1 0.383 0.707 1 0.707 0.707 0 0.707 0.924 0 0.383
5 24 0.924 0 0.383 0.924 1 0.383 0.707 0 0.707 1 0 0
4 16 0.707 1 0.707 0.383 1 0.924 0.383 0 0.924 0.707 0 0.707
5 24 0.707 0 0.707 0.707 1 0.707 0.383 0 0.924 0.924 0 0.383
4 16 0.383 1 0.924 0 1 1 0 0 1 0.383 0 0.924
5 24 0.383 0 0.924 0.383 1 0.924 0 0 1 0.707 0 0.707
4 16 0 1 1 -0.383 1 0.924 -0.383 0 0.924 0 0 1
5 24 0 0 1 0 1 1 -0.383 0 0.924 0.383 0 0.924
4 16 -0.383 1 0.924 -0.707 1 0.707 -0.707 0 0.707 -0.383 0 0.924
5 24 -0.383 0 0.924 -0.383 1 0.924 -0.707 0 0.707 0 0 1
4 16 -0.707 1 0.707 -0.924 1 0.383 -0.924 0 0.383 -0.707 0 0.707
5 24 -0.707 0 0.707 -0.707 1 0.707 -0.924 0 0.383 -0.383 0 0.924
4 16 -0.924 1 0.383 -1 1 0 -1 0 0 -0.924 0 0.383
5 24 -0.924 0 0.383 -0.924 1 0.383 -1 0 0 -0.707 0 0.707
4 16 -1 1 0 -0.924 1 -0.383 -0.924 0 -0.383 -1 0 0
5 24 -1 0 0 -1 1 0 -0.924 0 -0.383 -0.924 0 0.383
4 16 -0.924 1 -0.383 -0.707 1 -0.707 -0.707 0 -0.707 -0.924 0 -0.383
5 24 -0.924 0 -0.383 -0.924 1 -0.383 -0.707 0 -0.707 -1 0 0
4 16 -0.707 1 -0.707 -0.383 1 -0.924 -0.383 0 -0.924 -0.707 0 -0.707
5 24 -0.707 0 -0.707 -0.707 1 -0.707 -0.383 0 -0.924 -0.924 0 -0.383
4 16 -0.383 1 -0.924 0 1 -1 0 0 -1 -0.383 0 -0.924
5 24 -0.383 0 -0.924 -0.383 1 -0.924 0 0 -1 -0.707 0 -0.707
4 16 0 1 -1 0.383 1 -0.924 0.383 0 -0.924 0 0 -1
5 24 0 0 -1 0 1 -1 0.383 0 -0.924 -0.383 0 -0.924
4 16 0.383 1 -0.924 0.707 1 -0.707 0.707 0 -0.707 0.383 0 -0.924
5 24 0.383 0 -0.924 0.383 1 -0.924 0.707 0 -0.707 0 0 -1
4 16 0.707 1 -0.707 0.924 1 -0.383 0.924 0 -0.383 0.707 0 -0.707
5 24 0.707 0 -0.707 0.707 1 -0.707 0.924 0 -0.383 0.383 0 -0.924
4 16 0.924 1 -0.383 1 1 0 1 0 0 0.924 0 -0.383
5 24 0.924 0 -0.383 0.924 1 -0.383 1 0 0 0.707 0 -0.707
0 FILE 4-4ndis.dat
3 16 0.924 0 0.383 1 0 0 1 0 1
3 16 0.707 0 0.707 0.924 0 0.383 1 0 1
3 16 0.383 0 0.924 0.707 0 0.707 1 0 1
3 16 0 0 1 0.383 0 0.924 1 0 1
3 16 -0.383 0 0.924 0 0 1 -1 0 1
3 16 -0.707 0 0.707 -0.383 0 0.924 -1 0 1
3 16 -0.924 0 0.383 -0.707 0 0.707 -1 0 1
3 16 -1 0 0 -0.924 0 0.383 -1 0 1
3 16 -0.924 0 -0.383 -1 0 0 -1 0 -1
3 16 -0.707 0 -0.707 -0.924 0 -0.383 -1 0 -1
3 16 -0.383 0 -0.924 -0.707 0 -0.707 -1 0 -1
3 16 0 0 -1 -0.383 0 -0.924 -1 0 -1
3 16 0.383 0 -0.924 0 0 -1 1 0 -1
3 16 0.707 0 -0.707 0.383 0 -0.924 1 0 -1
3 16 0.924 0 -0.383 0.707 0 -0.707 1 0 -1
3 16 1 0 0 0.924 0 -0.383 1 0 -1
0 FILE cylj4x8.dat
2 24 4 -1.235 0 3.696 -1.031 1.532
2 24 3.696 -1.031 1.532 3.064 -0.608 2.476
2 24 3.064 -0.608 2.476 2.828 -0.561 2.828
2 24 2.828 -0.561 2.828 1.532 -0.304 3.696
2 24 1.532 -0.304 3.696 0 0 4
4 16 4 0 0 3.696 0 1.532 3.696 -1.031 1.532 4 -1.235 0
4 16 3.696 0 1.532 3.064 0 2.476 3.064 -0.608 2.476 3.696 -1.031 1.532
4 16 3.064 0 2.476 2.828 0 2.828 2.828 -0.561 2.828 3.064 -0.608 2.476
4 16 2.828 0 2.828 1.532 0 3.696 1.532 -0.304 3.696 2.828 -0.561 2.828
3 16 1.532 0 3.696 0 0 4 1.532 -0.304 3.696
5 24 3.696 -1.031 1.532 3.696 0 1.532 2.828 0 2.828 4 0 0
5 24 2.828 -0.561 2.828 2.828 0 2.828 1.532 0 3.696 3.696 0 1.532
5 24 1.532 -0.304 3.696 1.532 0 3.696 0 0 4 2.828 0 2.828
2 24 -4 -1.235 0 -3.696 -1.031 1.532
2 24 -3.696 -1.031 1.532 -3.064 -0.608 2.476
2 24 -3.064 -0.608 2.476 -2.828 -0.561 2.828
2 24 -2.828 -0.561 2.828 -1.532 -0.304 3.696
2 24 -1.532 -0.304 3.696 0 0 4
4 16 -4 -1.235 0 -3.696 -1.031 1.532 -3.696 0 1.532 -4 0 0
4 16 -3.696 -1.031 1.532 -3.064 -0.608 2.476 -3.064 0 2.476 -3.696 0 1.532
4 16 -3.064 -0.608 2.476 -2.828 -0.561 2.828 -2.828 0 2.828 -3.064 0 2.476
4 16 -2.828 -0.561 2.828 -1.532 -0.304 3.696 -1.532 0 3.696 -2.828 0 2.828
3 16 -1.532 -0.304 3.696 0 0 4 -1.532 0 3.696
5 24 -3.696 -1.031 1.532 -3.696 0 1.532 -2.828 0 2.828 -4 0 0
5 24 -2.828 -0.561 2.828 -2.828 0 2.828 -1.532 0 3.696 -3.696 0 1.532
5 24 -1.532 -0.304 3.696 -1.532 0 3.696 0 0 4 -2.828 0 2.828
5 24 4 -1.235 0 4 0 0 3.696 0 -1.532 3.696 0 1.532
2 24 -4 -1.235 0 -3.696 -1.031 -1.532
2 24 -3.696 -1.031 -1.532 -3.064 -0.608 -2.476
2 24 -3.064 -0.608 -2.476 -2.828 -0.561 -2.828
2 24 -2.828 -0.561 -2.828 -1.532 -0.304 -3.696
2 24 -1.532 -0.304 -3.696 0 0 -4
4 16 -4 0 0 -3.696 0 -1.532 -3.696 -1.031 -1.532 -4 -1.235 0
4 16 -3.696 0 -1.532 -3.064 0 -2.476 -3.064 -0.608 -2.476 -3.696 -1.031 -1.532
4 16 -3.064 0 -2.476 -2.828 0 -2.828 -2.828 -0.561 -2.828 -3.064 -0.608 -2.476
4 16 -2.828 0 -2.828 -1.532 0 -3.696 -1.532 -0.304 -3.696 -2.828 -0.561 -2.828
3 16 -1.532 0 -3.696 0 0 -4 -1.532 -0.304 -3.696
5 24 -3.696 -1.031 -1.532 -3.696 0 -1.532 -2.828 0 -2.828 -4 0 0
5 24 -2.828 -0.561 -2.828 -2.828 0 -2.828 -1.532 0 -3.696 -3.696 0 -1.532
5 24 -1.532 -0.304 -3.696 -1.532 0 -3.696 0 0 -4 -2.828 0 -2.828
2 24 4 -1.235 0 3.696 -1.031 -1.532
2 24 3.696 -1.031 -1.532 3.064 -0.608 -2.476
2 24 3.064 -0.608 -2.476 2.828 -0.561 -2.828
2 24 2.828 -0.561 -2.828 1.532 -0.304 -3.696
2 24 1.532 -0.304 -3.696 0 0 -4
4 16 4 -1.235 0 3.696 -1.031 -1.532 3.696 0 -1.532 4 0 0
4 16 3.696 -1.031 -1.532 3.064 -0.608 -2.476 3.064 0 -2.476 3.696 0 -1.532
4 16 3.064 -0.608 -2.476 2.828 -0.561 -2.828 2.828 0 -2.828 3.064 0 -2.476
4 16 2.828 -0.561 -2.828 1.532 -0.304 -3.696 1.532 0 -3.696 2.828 0 -2.828
3 16 1.532 -0.304 -3.696 0 0 -4 1.532 0 -3.696
5 24 3.696 -1.031 -1.532 3.696 0 -1.532 2.828 0 -2.828 4 0 0
5 24 2.828 -0.561 -2.828 2.828 0 -2.828 1.532 0 -3.696 3.696 0 -1.532
5 24 1.532 -0.304 -3.696 1.532 0 -3.696 0 0 -4 2.828 0 -2.828
5 24 -4 -1.235 0 -4 0 0 -3.696 0 1.532 -3.696 0 -1.532
0 FILE peghole.dat
1 16 0 0 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 0 2 0 8 0 0 0 1 0 0 0 8 4-4edge.dat
1 16 0 2 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 0 2 0 2 0 0 0 1 0 0 0 2 4-4ring3.dat
1 16 0 0 0 8 0 0 0 2 0 0 0 8 4-4cyli.dat
0 FILE box5-4a.dat
2 24 -1 1 -1 -1 1 1
2 24 1 1 1 1 1 -1
2 24 -1 1 1 1 1 1
2 24 -1 1 -1 1 1 -1
4 16 1 1 1 1 1 -1 -1 1 -1 -1 1 1
2 24 -1 0 -1 -1 1 -1
2 24 -1 1 1 -1 0 1
4 16 -1 1 1 -1 1 -1 -1 0 -1 -1 0 1
2 24 1 0 -1 1 1 -1
2 24 1 1 1 1 0 1
4 16 1 1 -1 1 1 1 1 0 1 1 0 -1
4 16 1 1 1 -1 1 1 -1 0 1 1 0 1
4 16 -1 1 -1 1 1 -1 1 0 -1 -1 0 -1
0 FILE 2-4cyli.dat
4 16 0.924 1 0.383 0.924 0 0.383 1 0 0 1 1 0
4 16 0.707 1 0.707 0.707 0 0.707 0.924 0 0.383 0.924 1 0.383
4 16 0.383 1 0.924 0.383 0 0.924 0.707 0 0.707 0.707 1 0.707
4 16 0 1 1 0 0 1 0.383 0 0.924 0.383 1 0.924
4 16 -0.383 1 0.924 -0.383 0 0.924 0 0 1 0 1 1
4 16 -0.707 1 0.707 -0.707 0 0.707 -0.383 0 0.924 -0.383 1 0.924
4 16 -0.924 1 0.383 -0.924 0 0.383 -0.707 0 0.707 -0.707 1 0.707
4 16 -1 1 0 -1 0 0 -0.924 0 0.383 -0.924 1 0.383
5 24 1 1 0 1 0 0 1 1 -0.414 0.924 1 0.383
5 24 0.924 1 0.383 0.924 0 0.383 1 1 0 0.707 1 0.707
5 24 0.707 1 0.707 0.707 0 0.707 0.924 1 0.383 0.383 1 0.924
5 24 0.383 1 0.924 0.383 0 0.924 0.707 1 0.707 0 1 1
5 24 0 1 1 0 0 1 0.383 1 0.924 -0.383 1 0.924
5 24 -0.383 1 0.924 -0.383 0 0.924 0 1 1 -0.707 1 0.707
5 24 -0.707 1 0.707 -0.707 0 0.707 -0.383 1 0.924 -0.924 1 0.383
5 24 -0.924 1 0.383 -0.924 0 0.383 -0.707 1 0.707 -1 1 0
5 24 -1 1 0 -1 0 0 -0.924 1 0.383 -1 1 -0.414
0 FILE 2-4ndis.dat
3 16 0.924 0 0.383 1 0 0 1 0 1
3 16 0.707 0 0.707 0.924 0 0.383 1 0 1
3 16 0.383 0 0.924 0.707 0 0.707 1 0 1
3 16 0 0 1 0.383 0 0.924 1 0 1
3 16 -0.383 0 0.924 0 0 1 -1 0 1
3 16 -0.707 0 0.707 -0.383 0 0.924 -1 0 1
3 16 -0.924 0 0.383 -0.707 0 0.707 -1 0 1
3 16 -1 0 0 -0.924 0 0.383 -1 0 1
0 FILE 2-4edge.dat
2 24 1 0 0 0.924 0 0.383
2 24 0.924 0 0.383 0.707 0 0.707
2 24 0.707 0 0.707 0.383 0 0.924
2 24 0.383 0 0.924 0 0 1
2 24 0 0 1 -0.383 0 0.924
2 24 -0.383 0 0.924 -0.707 0 0.707
2 24 -0.707 0 0.707 -0.924 0 0.383
2 24 -0.924 0 0.383 -1 0 0
0 FILE stud2.dat
1 16 0 0 0 4 0 0 0 1 0 0 0 4 4-4edge.dat
1 16 0 0 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 0 -4 0 4 0 0 0 1 0 0 0 4 4-4edge.dat
1 16 0 -4 0 6 0 0 0 1 0 0 0 6 4-4edge.dat
1 16 0 -4 0 4 0 0 0 4 0 0 0 4 4-4cyli.dat
1 16 0 -4 0 6 0 0 0 4 0 0 0 6 4-4cyli.dat
1 16 0 -4 0 2 0 0 0 1 0 0 0 2 4-4ring2.dat
0 FILE confric5.dat
1 16 2.031 -1 -7.596 0 0 -1.031 -1 0 0 0 1 -0.205 rect1.dat
1 16 0 -2 0 3.061 0 7.391 0 2 0 -7.391 0 3.061 3-8cyli.dat
1 16 0 -2 0 3.061 0 7.391 0 1 0 -7.391 0 3.061 3-8edge.dat
1 16 2.031 -1 7.596 0 0 -1.031 -1 0 0 0 -1 0.205 rect1.dat
1 16 -2.031 -1 7.596 0 0 1.031 -1 0 0 0 -1 0.205 rect1.dat
1 16 0 -2 0 -3.061 0 -7.391 0 2 0 7.391 0 -3.061 3-8cyli.dat
1 16 0 -2 0 -3.061 0 -7.391 0 1 0 7.391 0 -3.061 3-8edge.dat
1 16 -2.031 -1 -7.596 0 0 1.031 -1 0 0 0 1 -0.205 rect1.dat
2 24 1 -2 -5.801 1 -2 -7.801
4 16 3.061 -2 -7.391 2.296 -2 -5.543 1 -2 -5.801 1 -2 -7.801
1 16 0 -2 0 0.765 0 1.848 0 1 0 -1.848 0 0.765 1-8ring3.dat
1 16 0 -2 0 1.848 0 0.765 0 1 0 -0.765 0 1.848 1-4ring3.dat
4 16 2.296 -2 5.543 3.061 -2 7.391 1 -2 7.801 1 -2 5.801
2 24 1 -2 5.801 1 -2 7.801
2 24 -1 -2 5.801 -1 -2 7.801
4 16 -3.061 -2 7.391 -2.296 -2 5.543 -1 -2 5.801 -1 -2 7.801
1 16 0 -2 0 -0.765 0 -1.848 0 1 0 1.848 0 -0.765 1-8ring3.dat
1 16 0 -2 0 -1.848 0 -0.765 0 1 0 0.765 0 -1.848 1-4ring3.dat
4 16 -2.296 -2 -5.543 -3.061 -2 -7.391 -1 -2 -7.801 -1 -2 -5.801
2 24 -1 -2 -5.801 -1 -2 -7.801
1 16 0 -8.5 -6 0 0 -1 -1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -8.5 -6 0 0 -1 -1 0 0 0 1 0.199 1-4ndis.dat
1 16 -1.648 -5.75 -5.672 0 0 -0.648 3.75 0 0 0 1 0.129 rect1.dat
1 16 0 -2 0 -2.296 0 -5.543 0 -7.5 0 -5.543 0 2.296 3-8cyli.dat
1 16 0 -2 0 -2.296 0 -5.543 0 -1 0 -5.543 0 2.296 3-8edge.dat
1 16 -1.648 -5.75 5.672 0 0 -0.648 3.75 0 0 0 -1 -0.129 rect1.dat
1 16 0 -8.5 6 0 0 -1 -1 0 0 0 -1 -0.199 1-4ndis.dat
1 16 0 -8.5 6 0 0 -1 -1 0 0 0 -1 -0.199 1-4edge.dat
1 16 0 -8.5 6 0 0 1 -1 0 0 0 1 -0.199 1-4edge.dat
1 16 0 -8.5 6 0 0 1 -1 0 0 0 -1 -0.199 1-4ndis.dat
1 16 1.648 -5.75 5.672 0 0 0.648 3.75 0 0 0 -1 -0.129 rect1.dat
1 16 0 -2 0 2.296 0 5.543 0 -7.5 0 5.543 0 -2.296 3-8cyli.dat
1 16 0 -2 0 2.296 0 5.543 0 -1 0 5.543 0 -2.296 3-8edge.dat
1 16 1.648 -5.75 -5.672 0 0 0.648 3.75 0 0 0 1 0.129 rect1.dat
1 16 0 -8.5 -6 0 0 1 -1 0 0 0 1 0.199 1-4ndis.dat
1 16 0 -8.5 -6 0 0 1 -1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -9.5 0 6 0 0 0 -2 0 0 0 6 4-4cyli.dat
1 16 6 -12.5 0 0 1 -0.199 1 0 0 0 0 1 1-4edge.dat
1 16 6 -12.5 0 0 -1 -0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 5.672 -14.75 1.648 0 -1 -0.129 -3.25 0 0 0 0 0.648 rect1.dat
1 16 0 -18 0 5.543 0 -2.296 0 6.5 0 2.296 0 5.543 3-8cyli.dat
1 16 0 -18 0 5.543 0 -2.296 0 1 0 2.296 0 5.543 3-8edge.dat
1 16 -5.672 -14.75 1.648 0 1 0.129 -3.25 0 0 0 0 0.648 rect1.dat
1 16 -6 -12.5 0 0 1 0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 -6 -12.5 0 0 1 0.199 1 0 0 0 0 1 1-4edge.dat
1 16 -6 -12.5 0 0 -1 0.199 1 0 0 0 0 -1 1-4edge.dat
1 16 -6 -12.5 0 0 1 0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 -5.672 -14.75 -1.648 0 1 0.129 -3.25 0 0 0 0 -0.648 rect1.dat
1 16 0 -18 0 -5.543 0 2.296 0 6.5 0 -2.296 0 -5.543 3-8cyli.dat
1 16 0 -18 0 -5.543 0 2.296 0 1 0 -2.296 0 -5.543 3-8edge.dat
1 16 5.672 -14.75 -1.648 0 -1 -0.129 -3.25 0 0 0 0 -0.648 rect1.dat
1 16 6 -12.5 0 0 -1 -0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 6 -12.5 0 0 -1 -0.199 1 0 0 0 0 -1 1-4edge.dat
2 24 6.301 -18 -1 5.801 -18 -1
4 16 6.301 -18 -1 6.005 -18 -2.488 5.543 -18 -2.296 5.801 -18 -1
4 16 6.005 -18 -2.488 4.596 -18 -4.596 4.243 -18 -4.243 5.543 -18 -2.296
4 16 4.596 -18 -4.596 2.488 -18 -6.005 2.296 -18 -5.543 4.243 -18 -4.243
4 16 2.488 -18 -6.005 0 -18 -6.5 0 -18 -6 2.296 -18 -5.543
4 16 0 -18 -6.5 -2.488 -18 -6.005 -2.296 -18 -5.543 0 -18 -6
4 16 -2.488 -18 -6.005 -4.596 -18 -4.596 -4.243 -18 -4.243 -2.296 -18 -5.543
4 16 -4.596 -18 -4.596 -6.005 -18 -2.488 -5.543 -18 -2.296 -4.243 -18 -4.243
4 16 -6.005 -18 -2.488 -6.301 -18 -1 -5.801 -18 -1 -5.543 -18 -2.296
2 24 -6.301 -18 -1 -5.801 -18 -1
2 24 -6.301 -18 1 -5.801 -18 1
4 16 -6.301 -18 1 -6.005 -18 2.488 -5.543 -18 2.296 -5.801 -18 1
4 16 -6.005 -18 2.488 -4.596 -18 4.596 -4.243 -18 4.243 -5.543 -18 2.296
4 16 -4.596 -18 4.596 -2.488 -18 6.005 -2.296 -18 5.543 -4.243 -18 4.243
4 16 -2.488 -18 6.005 0 -18 6.5 0 -18 6 -2.296 -18 5.543
4 16 0 -18 6.5 2.488 -18 6.005 2.296 -18 5.543 0 -18 6
4 16 2.488 -18 6.005 4.596 -18 4.596 4.243 -18 4.243 2.296 -18 5.543
4 16 4.596 -18 4.596 6.005 -18 2.488 5.543 -18 2.296 4.243 -18 4.243
4 16 6.005 -18 2.488 6.301 -18 1 5.801 -18 1 5.543 -18 2.296
2 24 6.301 -18 1 5.801 -18 1
1 16 6.153 -19 1.744 -0.148 -1 0 0 0 1 0.744 0 0 rect2p.dat
1 16 0 -18 0 6.005 0 -2.488 0 1 0 2.488 0 6.005 3-8edge.dat
1 16 0 -20 0 6.005 0 -2.488 0 2 0 2.488 0 6.005 3-8cyli.dat
1 16 0 -20 0 6.005 0 -2.488 0 2 0 2.488 0 6.005 3-8edge.dat
1 16 -6.153 -19 1.744 0.148 1 0 0 0 1 0.744 0 0 rect2p.dat
1 16 -6.153 -19 -1.744 0.148 1 0 0 0 1 -0.744 0 0 rect2p.dat
1 16 0 -18 0 -6.005 0 2.488 0 1 0 -2.488 0 -6.005 3-8edge.dat
1 16 0 -20 0 -6.005 0 2.488 0 2 0 -2.488 0 -6.005 3-8cyli.dat
1 16 0 -20 0 -6.005 0 2.488 0 2 0 -2.488 0 -6.005 3-8edge.dat
1 16 6.153 -19 -1.744 -0.148 -1 0 0 0 1 -0.744 0 0 rect2p.dat
1 16 4 -12.5 0 0 2 -0.199 1 0 0 0 0 1 1-4cyli.dat
1 16 4.801 -15.25 1 0 0 1 2.75 0 0 0 1 0 rect2p.dat
1 16 5.051 -19 1 1.25 0 0 0 0 -1 0 1 0 rect3.dat
4 16 3.696 -20 1.531 3.801 -20 1 6.301 -20 1 6.005 -20 2.488
4 16 2.828 -20 2.828 3.696 -20 1.531 6.005 -20 2.488 4.596 -20 4.596
4 16 1.531 -20 3.696 2.828 -20 2.828 4.596 -20 4.596 2.488 -20 6.005
4 16 0 -20 4 1.531 -20 3.696 2.488 -20 6.005 0 -20 6.5
4 16 -1.531 -20 3.696 0 -20 4 0 -20 6.5 -2.488 -20 6.005
4 16 -2.828 -20 2.828 -1.531 -20 3.696 -2.488 -20 6.005 -4.596 -20 4.596
4 16 -3.696 -20 1.531 -2.828 -20 2.828 -4.596 -20 4.596 -6.005 -20 2.488
4 16 -3.801 -20 1 -3.696 -20 1.531 -6.005 -20 2.488 -6.301 -20 1
1 16 -5.051 -19 1 1.25 0 0 0 0 -1 0 1 0 rect3.dat
1 16 -4.801 -15.25 1 0 0 1 2.75 0 0 0 1 0 rect2p.dat
1 16 -6 -12.5 0 0 2 0.199 1 0 0 0 0 1 1-4cyli.dat
1 16 -6 -12.5 0 0 2 0.199 1 0 0 0 0 -1 1-4cyli.dat
1 16 -4.801 -15.25 -1 0 0 1 2.75 0 0 0 -1 0 rect2p.dat
1 16 -5.051 -19 -1 1.25 0 0 0 0 -1 0 -1 0 rect3.dat
4 16 -3.696 -20 -1.531 -3.801 -20 -1 -6.301 -20 -1 -6.005 -20 -2.488
4 16 -2.828 -20 -2.828 -3.696 -20 -1.531 -6.005 -20 -2.488 -4.596 -20 -4.596
4 16 -1.531 -20 -3.696 -2.828 -20 -2.828 -4.596 -20 -4.596 -2.488 -20 -6.005
4 16 0 -20 -4 -1.531 -20 -3.696 -2.488 -20 -6.005 0 -20 -6.5
4 16 1.531 -20 -3.696 0 -20 -4 0 -20 -6.5 2.488 -20 -6.005
4 16 2.828 -20 -2.828 1.531 -20 -3.696 2.488 -20 -6.005 4.596 -20 -4.596
4 16 3.696 -20 -1.531 2.828 -20 -2.828 4.596 -20 -4.596 6.005 -20 -2.488
4 16 3.801 -20 -1 3.696 -20 -1.531 6.005 -20 -2.488 6.301 -20 -1
1 16 5.051 -19 -1 1.25 0 0 0 0 -1 0 -1 0 rect3.dat
1 16 4.801 -15.25 -1 0 0 1 2.75 0 0 0 -1 0 rect2p.dat
1 16 4 -12.5 0 0 2 -0.199 1 0 0 0 0 -1 1-4cyli.dat
1 16 4 -12.5 0 0 1 -0.199 1 0 0 0 0 1 1-4edge.dat
1 16 4 -12.5 0 0 1 -0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 3.748 -15.75 1.265 0 1 -0.053 -4.25 0 0 0 0 0.265 rect1.dat
1 16 0 -20 0 3.695 0 -1.531 0 8.5 0 1.531 0 3.695 3-8cyli.dat
1 16 0 -20 0 3.695 0 -1.531 0 1 0 1.531 0 3.695 3-8edge.dat
1 16 -3.748 -15.75 1.265 0 -1 0.053 -4.25 0 0 0 0 0.265 rect1.dat
1 16 -4 -12.5 0 0 -1 0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 -4 -12.5 0 0 1 0.199 1 0 0 0 0 1 1-4edge.dat
1 16 -4 -12.5 0 0 -1 0.199 1 0 0 0 0 -1 1-4edge.dat
1 16 -4 -12.5 0 0 -1 0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 -3.748 -15.75 -1.265 0 -1 0.053 -4.25 0 0 0 0 -0.265 rect1.dat
1 16 0 -20 0 -3.695 0 1.531 0 8.5 0 -1.531 0 -3.695 3-8cyli.dat
1 16 0 -20 0 -3.695 0 1.531 0 1 0 -1.531 0 -3.695 3-8edge.dat
1 16 3.748 -15.75 -1.265 0 1 -0.053 -4.25 0 0 0 0 -0.265 rect1.dat
1 16 4 -12.5 0 0 1 -0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 4 -12.5 0 0 -1 -0.199 1 0 0 0 0 -1 1-4edge.dat
1 16 0 -9.5 0 4 0 0 0 -2 0 0 0 4 4-4cyli.dat
1 16 0 -8.5 -4 0 0 -1 -1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -8.5 -4 0 0 -1 -1 0 0 0 -1 0.199 1-4ndis.dat
4 16 -1.531 -9.5 -3.695 -1 -9.5 -3.801 -1 0 -3.801 -1.531 0 -3.695
1 16 0 0 0 -1.531 0 -3.695 0 -9.5 0 -3.695 0 1.531 3-8cyli.dat
4 16 -1.531 0 3.695 -1 0 3.801 -1 -9.5 3.801 -1.531 -9.5 3.695
1 16 0 -8.5 4 0 0 -1 -1 0 0 0 1 -0.199 1-4ndis.dat
1 16 0 -8.5 4 0 0 -1 -1 0 0 0 -1 -0.199 1-4edge.dat
1 16 0 -8.5 4 0 0 1 -1 0 0 0 1 -0.199 1-4edge.dat
1 16 0 -8.5 4 0 0 1 -1 0 0 0 1 -0.199 1-4ndis.dat
4 16 1.531 -9.5 3.695 1 -9.5 3.801 1 0 3.801 1.531 0 3.695
1 16 0 0 0 1.531 0 3.695 0 -9.5 0 3.695 0 -1.531 3-8cyli.dat
4 16 1.531 0 -3.695 1 0 -3.801 1 -9.5 -3.801 1.531 -9.5 -3.695
1 16 0 -8.5 -4 0 0 1 -1 0 0 0 -1 0.199 1-4ndis.dat
1 16 0 -8.5 -4 0 0 1 -1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -8.5 -4 0 0 -1 -1 0 0 0 -2 0.199 1-4cyli.dat
1 16 -1 -5.25 -4.801 0 -1 0 -3.25 0 0 0 0 -1 rect2p.dat
1 16 -1 -1 -5.801 0 -1 0 1 0 0 0 0 2 rect2p.dat
`,`1 16 -1 -1 5.801 0 -1 0 1 0 0 0 0 2 rect2p.dat
1 16 -1 -5.25 4.801 0 -1 0 -3.25 0 0 0 0 -1 rect2p.dat
1 16 0 -8.5 6 0 0 -1 -1 0 0 0 -2 -0.199 1-4cyli.dat
1 16 0 -8.5 6 0 0 1 -1 0 0 0 -2 -0.199 1-4cyli.dat
1 16 1 -5.25 4.801 0 1 0 -3.25 0 0 0 0 -1 rect2p.dat
1 16 1 -1 5.801 0 1 0 1 0 0 0 0 2 rect2p.dat
1 16 1 -1 -5.801 0 1 0 1 0 0 0 0 2 rect2p.dat
1 16 1 -5.25 -4.801 0 1 0 -3.25 0 0 0 0 -1 rect2p.dat
1 16 0 -8.5 -4 0 0 1 -1 0 0 0 -2 0.199 1-4cyli.dat
1 16 4.243 -14 4.243 -0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 4.243 -14 4.243 0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 4.243 -14 4.243 -0.848 0.177 0 0 0 1 0.566 0.177 0 1-4cyli.dat
1 16 4.243 -14 4.243 0.566 0.177 0 0 0 1 -0.848 0.177 0 1-4cyli.dat
1 16 4.419 -14 4.419 -0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 4.419 -14 4.419 0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 4.419 -14 4.419 -0.848 -1 0 0 0 1 0.566 0 0 1-4chrd.dat
1 16 4.419 -14 4.419 0.566 -1 0 0 0 1 -0.848 0 0 1-4chrd.dat
1 16 3.483 -16 4.897 0.088 1 0 0 0 -2 0.088 0 0 rect3.dat
1 16 4.897 -16 3.483 0.088 -1 0 0 0 -2 0.088 0 0 rect3.dat
4 16 4.419 -13 4.419 3.572 -14 4.986 3.572 -18 4.986 4.419 -18 4.419
4 16 4.419 -18 4.419 4.986 -18 3.572 4.986 -14 3.572 4.419 -13 4.419
2 24 4.419 -18 4.419 3.572 -18 4.986
2 24 4.419 -18 4.419 4.986 -18 3.572
5 24 4.419 -13 4.419 4.419 -18 4.419 3.572 -16 4.986 4.986 -16 3.572
1 16 -4.243 -14 4.243 -0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 -4.243 -14 4.243 0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 -4.243 -14 4.243 -0.566 -0.177 0 0 0 1 -0.848 0.177 0 1-4cyli.dat
1 16 -4.243 -14 4.243 0.848 -0.177 0 0 0 1 0.566 0.177 0 1-4cyli.dat
1 16 -4.419 -14 4.419 -0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 -4.419 -14 4.419 0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 -4.419 -14 4.419 -0.566 1 0 0 0 1 -0.848 0 0 1-4chrd.dat
1 16 -4.419 -14 4.419 0.848 1 0 0 0 1 0.566 0 0 1-4chrd.dat
1 16 -4.897 -16 3.483 -0.088 1 0 0 0 -2 0.088 0 0 rect3.dat
1 16 -3.483 -16 4.897 -0.088 -1 0 0 0 -2 0.088 0 0 rect3.dat
4 16 -4.419 -13 4.419 -4.986 -14 3.572 -4.986 -18 3.572 -4.419 -18 4.419
4 16 -4.419 -18 4.419 -3.572 -18 4.986 -3.572 -14 4.986 -4.419 -13 4.419
2 24 -4.419 -18 4.419 -4.986 -18 3.572
2 24 -4.419 -18 4.419 -3.572 -18 4.986
5 24 -4.419 -13 4.419 -4.419 -18 4.419 -4.986 -16 3.572 -3.572 -16 4.986
1 16 -4.243 -14 -4.243 0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 -4.243 -14 -4.243 -0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 -4.243 -14 -4.243 0.848 -0.177 0 0 0 1 -0.566 -0.177 0 1-4cyli.dat
1 16 -4.243 -14 -4.243 -0.566 -0.177 0 0 0 1 0.848 -0.177 0 1-4cyli.dat
1 16 -4.419 -14 -4.419 0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 -4.419 -14 -4.419 -0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 -4.419 -14 -4.419 0.848 1 0 0 0 1 -0.566 0 0 1-4chrd.dat
1 16 -4.419 -14 -4.419 -0.566 1 0 0 0 1 0.848 0 0 1-4chrd.dat
1 16 -3.483 -16 -4.897 -0.088 -1 0 0 0 -2 -0.088 0 0 rect3.dat
1 16 -4.897 -16 -3.483 -0.088 1 0 0 0 -2 -0.088 0 0 rect3.dat
4 16 -4.419 -13 -4.419 -3.572 -14 -4.986 -3.572 -18 -4.986 -4.419 -18 -4.419
4 16 -4.419 -18 -4.419 -4.986 -18 -3.572 -4.986 -14 -3.572 -4.419 -13 -4.419
2 24 -4.419 -18 -4.419 -3.572 -18 -4.986
2 24 -4.419 -18 -4.419 -4.986 -18 -3.572
5 24 -4.419 -13 -4.419 -4.419 -18 -4.419 -3.572 -16 -4.986 -4.986 -16 -3.572
1 16 4.243 -14 -4.243 0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 4.243 -14 -4.243 -0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 4.243 -14 -4.243 0.566 0.177 0 0 0 1 0.848 -0.177 0 1-4cyli.dat
1 16 4.243 -14 -4.243 -0.848 0.177 0 0 0 1 -0.566 -0.177 0 1-4cyli.dat
1 16 4.419 -14 -4.419 0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 4.419 -14 -4.419 -0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 4.419 -14 -4.419 0.566 -1 0 0 0 1 0.848 0 0 1-4chrd.dat
1 16 4.419 -14 -4.419 -0.848 -1 0 0 0 1 -0.566 0 0 1-4chrd.dat
1 16 4.897 -16 -3.483 0.088 -1 0 0 0 -2 -0.088 0 0 rect3.dat
1 16 3.483 -16 -4.897 0.088 1 0 0 0 -2 -0.088 0 0 rect3.dat
4 16 4.419 -13 -4.419 4.986 -14 -3.572 4.986 -18 -3.572 4.419 -18 -4.419
4 16 4.419 -18 -4.419 3.572 -18 -4.986 3.572 -14 -4.986 4.419 -13 -4.419
2 24 4.419 -18 -4.419 4.986 -18 -3.572
2 24 4.419 -18 -4.419 3.572 -18 -4.986
5 24 4.419 -13 -4.419 4.419 -18 -4.419 4.986 -16 -3.572 3.572 -16 -4.986
1 16 4.243 -6 -4.243 -0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 4.243 -6 -4.243 0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 4.243 -6 -4.243 -0.848 0.177 0 0 0 -1 -0.566 -0.177 0 1-4cyli.dat
1 16 4.243 -6 -4.243 0.566 0.177 0 0 0 -1 0.848 -0.177 0 1-4cyli.dat
1 16 4.419 -6 -4.419 -0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 4.419 -6 -4.419 0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 4.419 -6 -4.419 -0.848 -1 0 0 0 -1 -0.566 0 0 1-4chrd.dat
1 16 4.419 -6 -4.419 0.566 -1 0 0 0 -1 0.848 0 0 1-4chrd.dat
1 16 3.483 -4 -4.897 0.088 1 0 0 0 2 -0.088 0 0 rect3.dat
1 16 4.897 -4 -3.483 0.088 -1 0 0 0 2 -0.088 0 0 rect3.dat
4 16 4.419 -7 -4.419 3.572 -6 -4.986 3.572 -2 -4.986 4.419 -2 -4.419
4 16 4.419 -2 -4.419 4.986 -2 -3.572 4.986 -6 -3.572 4.419 -7 -4.419
2 24 4.419 -2 -4.419 3.572 -2 -4.986
2 24 4.419 -2 -4.419 4.986 -2 -3.572
5 24 4.419 -7 -4.419 4.419 -2 -4.419 3.572 -4 -4.986 4.986 -4 -3.572
1 16 -4.243 -6 -4.243 -0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 -4.243 -6 -4.243 0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 -4.243 -6 -4.243 -0.566 -0.177 0 0 0 -1 0.848 -0.177 0 1-4cyli.dat
1 16 -4.243 -6 -4.243 0.848 -0.177 0 0 0 -1 -0.566 -0.177 0 1-4cyli.dat
1 16 -4.419 -6 -4.419 -0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 -4.419 -6 -4.419 0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 -4.419 -6 -4.419 -0.566 1 0 0 0 -1 0.848 0 0 1-4chrd.dat
1 16 -4.419 -6 -4.419 0.848 1 0 0 0 -1 -0.566 0 0 1-4chrd.dat
1 16 -4.897 -4 -3.483 -0.088 1 0 0 0 2 -0.088 0 0 rect3.dat
1 16 -3.483 -4 -4.897 -0.088 -1 0 0 0 2 -0.088 0 0 rect3.dat
4 16 -4.419 -7 -4.419 -4.986 -6 -3.572 -4.986 -2 -3.572 -4.419 -2 -4.419
4 16 -4.419 -2 -4.419 -3.572 -2 -4.986 -3.572 -6 -4.986 -4.419 -7 -4.419
2 24 -4.419 -2 -4.419 -4.986 -2 -3.572
2 24 -4.419 -2 -4.419 -3.572 -2 -4.986
5 24 -4.419 -7 -4.419 -4.419 -2 -4.419 -4.986 -4 -3.572 -3.572 -4 -4.986
1 16 -4.243 -6 4.243 0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 -4.243 -6 4.243 -0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 -4.243 -6 4.243 0.848 -0.177 0 0 0 -1 0.566 0.177 0 1-4cyli.dat
1 16 -4.243 -6 4.243 -0.566 -0.177 0 0 0 -1 -0.848 0.177 0 1-4cyli.dat
1 16 -4.419 -6 4.419 0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 -4.419 -6 4.419 -0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 -4.419 -6 4.419 0.848 1 0 0 0 -1 0.566 0 0 1-4chrd.dat
1 16 -4.419 -6 4.419 -0.566 1 0 0 0 -1 -0.848 0 0 1-4chrd.dat
1 16 -3.483 -4 4.897 -0.088 -1 0 0 0 2 0.088 0 0 rect3.dat
1 16 -4.897 -4 3.483 -0.088 1 0 0 0 2 0.088 0 0 rect3.dat
4 16 -4.419 -7 4.419 -3.572 -6 4.986 -3.572 -2 4.986 -4.419 -2 4.419
4 16 -4.419 -2 4.419 -4.986 -2 3.572 -4.986 -6 3.572 -4.419 -7 4.419
2 24 -4.419 -2 4.419 -3.572 -2 4.986
2 24 -4.419 -2 4.419 -4.986 -2 3.572
5 24 -4.419 -7 4.419 -4.419 -2 4.419 -3.572 -4 4.986 -4.986 -4 3.572
1 16 4.243 -6 4.243 0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 4.243 -6 4.243 -0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 4.243 -6 4.243 0.566 0.177 0 0 0 -1 -0.848 0.177 0 1-4cyli.dat
1 16 4.243 -6 4.243 -0.848 0.177 0 0 0 -1 0.566 0.177 0 1-4cyli.dat
1 16 4.419 -6 4.419 0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 4.419 -6 4.419 -0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 4.419 -6 4.419 0.566 -1 0 0 0 -1 -0.848 0 0 1-4chrd.dat
1 16 4.419 -6 4.419 -0.848 -1 0 0 0 -1 0.566 0 0 1-4chrd.dat
1 16 4.897 -4 3.483 0.088 -1 0 0 0 2 0.088 0 0 rect3.dat
1 16 3.483 -4 4.897 0.088 1 0 0 0 2 0.088 0 0 rect3.dat
4 16 4.419 -7 4.419 4.986 -6 3.572 4.986 -2 3.572 4.419 -2 4.419
4 16 4.419 -2 4.419 3.572 -2 4.986 3.572 -6 4.986 4.419 -7 4.419
2 24 4.419 -2 4.419 4.986 -2 3.572
2 24 4.419 -2 4.419 3.572 -2 4.986
5 24 4.419 -7 4.419 4.419 -2 4.419 4.986 -4 3.572 3.572 -4 4.986
0 FILE confric6.dat
1 16 0 -8.5 -6 0 0 -1 -1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -8.5 -6 0 0 -1 -1 0 0 0 1 0.199 1-4ndis.dat
4 16 -2.296 -9.5 -5.543 -2.296 0 -5.543 -1 0 -5.801 -1 -9.5 -5.801
1 16 0 0 0 -2.296 0 -5.543 0 -9.5 0 -5.543 0 2.296 3-8cyli.dat
4 16 -2.296 0 5.543 -2.296 -9.5 5.543 -1 -9.5 5.801 -1 0 5.801
1 16 0 -8.5 6 0 0 -1 -1 0 0 0 -1 -0.199 1-4ndis.dat
1 16 0 -8.5 6 0 0 -1 -1 0 0 0 -1 -0.199 1-4edge.dat
1 16 0 -8.5 6 0 0 1 -1 0 0 0 1 -0.199 1-4edge.dat
1 16 0 -8.5 6 0 0 1 -1 0 0 0 -1 -0.199 1-4ndis.dat
4 16 2.296 -9.5 5.543 2.296 0 5.543 1 0 5.801 1 -9.5 5.801
1 16 0 0 0 2.296 0 5.543 0 -9.5 0 5.543 0 -2.296 3-8cyli.dat
4 16 2.296 0 -5.543 2.296 -9.5 -5.543 1 -9.5 -5.801 1 0 -5.801
1 16 0 -8.5 -6 0 0 1 -1 0 0 0 1 0.199 1-4ndis.dat
1 16 0 -8.5 -6 0 0 1 -1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -9.5 0 6 0 0 0 -2 0 0 0 6 4-4cyli.dat
1 16 6 -12.5 0 0 1 -0.199 1 0 0 0 0 1 1-4edge.dat
1 16 6 -12.5 0 0 -1 -0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 5.672 -14.75 1.648 0 -1 -0.129 -3.25 0 0 0 0 0.648 rect1.dat
1 16 0 -18 0 5.543 0 -2.296 0 6.5 0 2.296 0 5.543 3-8cyli.dat
1 16 0 -18 0 5.543 0 -2.296 0 1 0 2.296 0 5.543 3-8edge.dat
1 16 -5.672 -14.75 1.648 0 1 0.129 -3.25 0 0 0 0 0.648 rect1.dat
1 16 -6 -12.5 0 0 1 0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 -6 -12.5 0 0 1 0.199 1 0 0 0 0 1 1-4edge.dat
1 16 -6 -12.5 0 0 -1 0.199 1 0 0 0 0 -1 1-4edge.dat
1 16 -6 -12.5 0 0 1 0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 -5.672 -14.75 -1.648 0 1 0.129 -3.25 0 0 0 0 -0.648 rect1.dat
1 16 0 -18 0 -5.543 0 2.296 0 6.5 0 -2.296 0 -5.543 3-8cyli.dat
1 16 0 -18 0 -5.543 0 2.296 0 1 0 -2.296 0 -5.543 3-8edge.dat
1 16 5.672 -14.75 -1.648 0 -1 -0.129 -3.25 0 0 0 0 -0.648 rect1.dat
1 16 6 -12.5 0 0 -1 -0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 6 -12.5 0 0 -1 -0.199 1 0 0 0 0 -1 1-4edge.dat
2 24 6.301 -18 -1 5.801 -18 -1
4 16 6.301 -18 -1 6.005 -18 -2.488 5.543 -18 -2.296 5.801 -18 -1
4 16 6.005 -18 -2.488 4.596 -18 -4.596 4.243 -18 -4.243 5.543 -18 -2.296
4 16 4.596 -18 -4.596 2.488 -18 -6.005 2.296 -18 -5.543 4.243 -18 -4.243
4 16 2.488 -18 -6.005 0 -18 -6.5 0 -18 -6 2.296 -18 -5.543
4 16 0 -18 -6.5 -2.488 -18 -6.005 -2.296 -18 -5.543 0 -18 -6
4 16 -2.488 -18 -6.005 -4.596 -18 -4.596 -4.243 -18 -4.243 -2.296 -18 -5.543
4 16 -4.596 -18 -4.596 -6.005 -18 -2.488 -5.543 -18 -2.296 -4.243 -18 -4.243
4 16 -6.005 -18 -2.488 -6.301 -18 -1 -5.801 -18 -1 -5.543 -18 -2.296
2 24 -6.301 -18 -1 -5.801 -18 -1
2 24 -6.301 -18 1 -5.801 -18 1
4 16 -6.301 -18 1 -6.005 -18 2.488 -5.543 -18 2.296 -5.801 -18 1
4 16 -6.005 -18 2.488 -4.596 -18 4.596 -4.243 -18 4.243 -5.543 -18 2.296
4 16 -4.596 -18 4.596 -2.488 -18 6.005 -2.296 -18 5.543 -4.243 -18 4.243
4 16 -2.488 -18 6.005 0 -18 6.5 0 -18 6 -2.296 -18 5.543
4 16 0 -18 6.5 2.488 -18 6.005 2.296 -18 5.543 0 -18 6
4 16 2.488 -18 6.005 4.596 -18 4.596 4.243 -18 4.243 2.296 -18 5.543
4 16 4.596 -18 4.596 6.005 -18 2.488 5.543 -18 2.296 4.243 -18 4.243
4 16 6.005 -18 2.488 6.301 -18 1 5.801 -18 1 5.543 -18 2.296
2 24 6.301 -18 1 5.801 -18 1
1 16 6.153 -19 1.744 -0.148 -1 0 0 0 1 0.744 0 0 rect2p.dat
1 16 0 -18 0 6.005 0 -2.488 0 1 0 2.488 0 6.005 3-8edge.dat
1 16 0 -20 0 6.005 0 -2.488 0 2 0 2.488 0 6.005 3-8cyli.dat
1 16 0 -20 0 6.005 0 -2.488 0 2 0 2.488 0 6.005 3-8edge.dat
1 16 -6.153 -19 1.744 0.148 1 0 0 0 1 0.744 0 0 rect2p.dat
1 16 -6.153 -19 -1.744 0.148 1 0 0 0 1 -0.744 0 0 rect2p.dat
1 16 0 -18 0 -6.005 0 2.488 0 1 0 -2.488 0 -6.005 3-8edge.dat
1 16 0 -20 0 -6.005 0 2.488 0 2 0 -2.488 0 -6.005 3-8cyli.dat
1 16 0 -20 0 -6.005 0 2.488 0 2 0 -2.488 0 -6.005 3-8edge.dat
1 16 6.153 -19 -1.744 -0.148 -1 0 0 0 1 -0.744 0 0 rect2p.dat
1 16 4 -12.5 0 0 2 -0.199 1 0 0 0 0 1 1-4cyli.dat
1 16 4.801 -15.25 1 0 0 1 2.75 0 0 0 1 0 rect2p.dat
1 16 5.051 -19 1 1.25 0 0 0 0 -1 0 1 0 rect3.dat
4 16 3.696 -20 1.531 3.801 -20 1 6.301 -20 1 6.005 -20 2.488
4 16 2.828 -20 2.828 3.696 -20 1.531 6.005 -20 2.488 4.596 -20 4.596
4 16 1.531 -20 3.696 2.828 -20 2.828 4.596 -20 4.596 2.488 -20 6.005
4 16 0 -20 4 1.531 -20 3.696 2.488 -20 6.005 0 -20 6.5
4 16 -1.531 -20 3.696 0 -20 4 0 -20 6.5 -2.488 -20 6.005
4 16 -2.828 -20 2.828 -1.531 -20 3.696 -2.488 -20 6.005 -4.596 -20 4.596
4 16 -3.696 -20 1.531 -2.828 -20 2.828 -4.596 -20 4.596 -6.005 -20 2.488
4 16 -3.801 -20 1 -3.696 -20 1.531 -6.005 -20 2.488 -6.301 -20 1
1 16 -5.051 -19 1 1.25 0 0 0 0 -1 0 1 0 rect3.dat
1 16 -4.801 -15.25 1 0 0 1 2.75 0 0 0 1 0 rect2p.dat
1 16 -6 -12.5 0 0 2 0.199 1 0 0 0 0 1 1-4cyli.dat
1 16 -6 -12.5 0 0 2 0.199 1 0 0 0 0 -1 1-4cyli.dat
1 16 -4.801 -15.25 -1 0 0 1 2.75 0 0 0 -1 0 rect2p.dat
1 16 -5.051 -19 -1 1.25 0 0 0 0 -1 0 -1 0 rect3.dat
4 16 -3.696 -20 -1.531 -3.801 -20 -1 -6.301 -20 -1 -6.005 -20 -2.488
4 16 -2.828 -20 -2.828 -3.696 -20 -1.531 -6.005 -20 -2.488 -4.596 -20 -4.596
4 16 -1.531 -20 -3.696 -2.828 -20 -2.828 -4.596 -20 -4.596 -2.488 -20 -6.005
4 16 0 -20 -4 -1.531 -20 -3.696 -2.488 -20 -6.005 0 -20 -6.5
4 16 1.531 -20 -3.696 0 -20 -4 0 -20 -6.5 2.488 -20 -6.005
4 16 2.828 -20 -2.828 1.531 -20 -3.696 2.488 -20 -6.005 4.596 -20 -4.596
4 16 3.696 -20 -1.531 2.828 -20 -2.828 4.596 -20 -4.596 6.005 -20 -2.488
4 16 3.801 -20 -1 3.696 -20 -1.531 6.005 -20 -2.488 6.301 -20 -1
1 16 5.051 -19 -1 1.25 0 0 0 0 -1 0 -1 0 rect3.dat
1 16 4.801 -15.25 -1 0 0 1 2.75 0 0 0 -1 0 rect2p.dat
1 16 4 -12.5 0 0 2 -0.199 1 0 0 0 0 -1 1-4cyli.dat
1 16 4 -12.5 0 0 1 -0.199 1 0 0 0 0 1 1-4edge.dat
1 16 4 -12.5 0 0 1 -0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 3.748 -15.75 1.265 0 1 -0.053 -4.25 0 0 0 0 0.265 rect1.dat
1 16 0 -20 0 3.695 0 -1.531 0 8.5 0 1.531 0 3.695 3-8cyli.dat
1 16 0 -20 0 3.695 0 -1.531 0 1 0 1.531 0 3.695 3-8edge.dat
1 16 -3.748 -15.75 1.265 0 -1 0.053 -4.25 0 0 0 0 0.265 rect1.dat
1 16 -4 -12.5 0 0 -1 0.199 1 0 0 0 0 1 1-4ndis.dat
1 16 -4 -12.5 0 0 1 0.199 1 0 0 0 0 1 1-4edge.dat
1 16 -4 -12.5 0 0 -1 0.199 1 0 0 0 0 -1 1-4edge.dat
1 16 -4 -12.5 0 0 -1 0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 -3.748 -15.75 -1.265 0 -1 0.053 -4.25 0 0 0 0 -0.265 rect1.dat
1 16 0 -20 0 -3.695 0 1.531 0 8.5 0 -1.531 0 -3.695 3-8cyli.dat
1 16 0 -20 0 -3.695 0 1.531 0 1 0 -1.531 0 -3.695 3-8edge.dat
1 16 3.748 -15.75 -1.265 0 1 -0.053 -4.25 0 0 0 0 -0.265 rect1.dat
1 16 4 -12.5 0 0 1 -0.199 1 0 0 0 0 -1 1-4ndis.dat
1 16 4 -12.5 0 0 -1 -0.199 1 0 0 0 0 -1 1-4edge.dat
1 16 0 -9.5 0 4 0 0 0 -2 0 0 0 4 4-4cyli.dat
1 16 0 -8.5 -4 0 0 -1 -1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -8.5 -4 0 0 -1 -1 0 0 0 -1 0.199 1-4ndis.dat
4 16 -1.531 -9.5 -3.695 -1 -9.5 -3.801 -1 0 -3.801 -1.531 0 -3.695
1 16 0 0 0 -1.531 0 -3.695 0 -9.5 0 -3.695 0 1.531 3-8cyli.dat
4 16 -1.531 0 3.695 -1 0 3.801 -1 -9.5 3.801 -1.531 -9.5 3.695
1 16 0 -8.5 4 0 0 -1 -1 0 0 0 1 -0.199 1-4ndis.dat
1 16 0 -8.5 4 0 0 -1 -1 0 0 0 -1 -0.199 1-4edge.dat
1 16 0 -8.5 4 0 0 1 -1 0 0 0 1 -0.199 1-4edge.dat
1 16 0 -8.5 4 0 0 1 -1 0 0 0 1 -0.199 1-4ndis.dat
4 16 1.531 -9.5 3.695 1 -9.5 3.801 1 0 3.801 1.531 0 3.695
1 16 0 0 0 1.531 0 3.695 0 -9.5 0 3.695 0 -1.531 3-8cyli.dat
4 16 1.531 0 -3.695 1 0 -3.801 1 -9.5 -3.801 1.531 -9.5 -3.695
1 16 0 -8.5 -4 0 0 1 -1 0 0 0 -1 0.199 1-4ndis.dat
1 16 0 -8.5 -4 0 0 1 -1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -8.5 -4 0 0 -1 -1 0 0 0 -2 0.199 1-4cyli.dat
1 16 -1 -4.25 -4.801 0 -1 0 -4.25 0 0 0 0 -1 rect2p.dat
1 16 -1 -4.25 4.801 0 -1 0 -4.25 0 0 0 0 -1 rect2p.dat
1 16 0 -8.5 6 0 0 -1 -1 0 0 0 -2 -0.199 1-4cyli.dat
1 16 0 -8.5 6 0 0 1 -1 0 0 0 -2 -0.199 1-4cyli.dat
1 16 1 -4.25 4.801 0 1 0 -4.25 0 0 0 0 -1 rect2p.dat
1 16 1 -4.25 -4.801 0 1 0 -4.25 0 0 0 0 -1 rect2p.dat
1 16 0 -8.5 -4 0 0 1 -1 0 0 0 -2 0.199 1-4cyli.dat
1 16 4.243 -14 4.243 -0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 4.243 -14 4.243 0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 4.243 -14 4.243 -0.848 0.177 0 0 0 1 0.566 0.177 0 1-4cyli.dat
1 16 4.243 -14 4.243 0.566 0.177 0 0 0 1 -0.848 0.177 0 1-4cyli.dat
1 16 4.419 -14 4.419 -0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 4.419 -14 4.419 0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 4.419 -14 4.419 -0.848 -1 0 0 0 1 0.566 0 0 1-4chrd.dat
1 16 4.419 -14 4.419 0.566 -1 0 0 0 1 -0.848 0 0 1-4chrd.dat
1 16 3.483 -16 4.897 0.088 1 0 0 0 -2 0.088 0 0 rect3.dat
1 16 4.897 -16 3.483 0.088 -1 0 0 0 -2 0.088 0 0 rect3.dat
4 16 4.419 -13 4.419 3.572 -14 4.986 3.572 -18 4.986 4.419 -18 4.419
4 16 4.419 -18 4.419 4.986 -18 3.572 4.986 -14 3.572 4.419 -13 4.419
2 24 4.419 -18 4.419 3.572 -18 4.986
2 24 4.419 -18 4.419 4.986 -18 3.572
5 24 4.419 -13 4.419 4.419 -18 4.419 3.572 -16 4.986 4.986 -16 3.572
1 16 -4.243 -14 4.243 -0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 -4.243 -14 4.243 0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 -4.243 -14 4.243 -0.566 -0.177 0 0 0 1 -0.848 0.177 0 1-4cyli.dat
1 16 -4.243 -14 4.243 0.848 -0.177 0 0 0 1 0.566 0.177 0 1-4cyli.dat
1 16 -4.419 -14 4.419 -0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 -4.419 -14 4.419 0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 -4.419 -14 4.419 -0.566 1 0 0 0 1 -0.848 0 0 1-4chrd.dat
1 16 -4.419 -14 4.419 0.848 1 0 0 0 1 0.566 0 0 1-4chrd.dat
1 16 -4.897 -16 3.483 -0.088 1 0 0 0 -2 0.088 0 0 rect3.dat
1 16 -3.483 -16 4.897 -0.088 -1 0 0 0 -2 0.088 0 0 rect3.dat
4 16 -4.419 -13 4.419 -4.986 -14 3.572 -4.986 -18 3.572 -4.419 -18 4.419
4 16 -4.419 -18 4.419 -3.572 -18 4.986 -3.572 -14 4.986 -4.419 -13 4.419
2 24 -4.419 -18 4.419 -4.986 -18 3.572
2 24 -4.419 -18 4.419 -3.572 -18 4.986
5 24 -4.419 -13 4.419 -4.419 -18 4.419 -4.986 -16 3.572 -3.572 -16 4.986
1 16 -4.243 -14 -4.243 0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 -4.243 -14 -4.243 -0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 -4.243 -14 -4.243 0.848 -0.177 0 0 0 1 -0.566 -0.177 0 1-4cyli.dat
1 16 -4.243 -14 -4.243 -0.566 -0.177 0 0 0 1 0.848 -0.177 0 1-4cyli.dat
1 16 -4.419 -14 -4.419 0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 -4.419 -14 -4.419 -0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 -4.419 -14 -4.419 0.848 1 0 0 0 1 -0.566 0 0 1-4chrd.dat
1 16 -4.419 -14 -4.419 -0.566 1 0 0 0 1 0.848 0 0 1-4chrd.dat
1 16 -3.483 -16 -4.897 -0.088 -1 0 0 0 -2 -0.088 0 0 rect3.dat
1 16 -4.897 -16 -3.483 -0.088 1 0 0 0 -2 -0.088 0 0 rect3.dat
4 16 -4.419 -13 -4.419 -3.572 -14 -4.986 -3.572 -18 -4.986 -4.419 -18 -4.419
4 16 -4.419 -18 -4.419 -4.986 -18 -3.572 -4.986 -14 -3.572 -4.419 -13 -4.419
2 24 -4.419 -18 -4.419 -3.572 -18 -4.986
2 24 -4.419 -18 -4.419 -4.986 -18 -3.572
5 24 -4.419 -13 -4.419 -4.419 -18 -4.419 -3.572 -16 -4.986 -4.986 -16 -3.572
1 16 4.243 -14 -4.243 0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 4.243 -14 -4.243 -0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 4.243 -14 -4.243 0.566 0.177 0 0 0 1 0.848 -0.177 0 1-4cyli.dat
1 16 4.243 -14 -4.243 -0.848 0.177 0 0 0 1 -0.566 -0.177 0 1-4cyli.dat
1 16 4.419 -14 -4.419 0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 4.419 -14 -4.419 -0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 4.419 -14 -4.419 0.566 -1 0 0 0 1 0.848 0 0 1-4chrd.dat
1 16 4.419 -14 -4.419 -0.848 -1 0 0 0 1 -0.566 0 0 1-4chrd.dat
1 16 4.897 -16 -3.483 0.088 -1 0 0 0 -2 -0.088 0 0 rect3.dat
1 16 3.483 -16 -4.897 0.088 1 0 0 0 -2 -0.088 0 0 rect3.dat
4 16 4.419 -13 -4.419 4.986 -14 -3.572 4.986 -18 -3.572 4.419 -18 -4.419
4 16 4.419 -18 -4.419 3.572 -18 -4.986 3.572 -14 -4.986 4.419 -13 -4.419
2 24 4.419 -18 -4.419 4.986 -18 -3.572
2 24 4.419 -18 -4.419 3.572 -18 -4.986
5 24 4.419 -13 -4.419 4.419 -18 -4.419 4.986 -16 -3.572 3.572 -16 -4.986
1 16 4.243 -6 -4.243 -0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 4.243 -6 -4.243 0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 4.243 -6 -4.243 -0.848 0.177 0 0 0 -1 -0.566 -0.177 0 1-4cyli.dat
1 16 4.243 -6 -4.243 0.566 0.177 0 0 0 -1 0.848 -0.177 0 1-4cyli.dat
1 16 4.419 -6 -4.419 -0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 4.419 -6 -4.419 0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 4.419 -6 -4.419 -0.848 -1 0 0 0 -1 -0.566 0 0 1-4chrd.dat
1 16 4.419 -6 -4.419 0.566 -1 0 0 0 -1 0.848 0 0 1-4chrd.dat
1 16 3.483 -3 -4.897 0 1 -0.088 3 0 0 0 0 0.088 rect2p.dat
1 16 4.897 -3 -3.483 0 -1 -0.088 3 0 0 0 0 0.088 rect2p.dat
4 16 4.419 -7 -4.419 3.572 -6 -4.986 3.572 0 -4.986 4.419 0 -4.419
4 16 4.419 0 -4.419 4.986 0 -3.572 4.986 -6 -3.572 4.419 -7 -4.419
5 24 4.419 -7 -4.419 4.419 0 -4.419 3.572 -4 -4.986 4.986 -4 -3.572
1 16 -4.243 -6 -4.243 -0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 -4.243 -6 -4.243 0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 -4.243 -6 -4.243 -0.566 -0.177 0 0 0 -1 0.848 -0.177 0 1-4cyli.dat
1 16 -4.243 -6 -4.243 0.848 -0.177 0 0 0 -1 -0.566 -0.177 0 1-4cyli.dat
1 16 -4.419 -6 -4.419 -0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 -4.419 -6 -4.419 0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 -4.419 -6 -4.419 -0.566 1 0 0 0 -1 0.848 0 0 1-4chrd.dat
1 16 -4.419 -6 -4.419 0.848 1 0 0 0 -1 -0.566 0 0 1-4chrd.dat
1 16 -4.897 -3 -3.483 0 1 0.088 3 0 0 0 0 0.088 rect2p.dat
1 16 -3.483 -3 -4.897 0 -1 0.088 3 0 0 0 0 0.088 rect2p.dat
4 16 -4.419 -7 -4.419 -4.986 -6 -3.572 -4.986 0 -3.572 -4.419 0 -4.419
4 16 -4.419 0 -4.419 -3.572 0 -4.986 -3.572 -6 -4.986 -4.419 -7 -4.419
5 24 -4.419 -7 -4.419 -4.419 0 -4.419 -4.986 -4 -3.572 -3.572 -4 -4.986
1 16 -4.243 -6 4.243 0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 -4.243 -6 4.243 -0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 -4.243 -6 4.243 0.848 -0.177 0 0 0 -1 0.566 0.177 0 1-4cyli.dat
1 16 -4.243 -6 4.243 -0.566 -0.177 0 0 0 -1 -0.848 0.177 0 1-4cyli.dat
1 16 -4.419 -6 4.419 0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 -4.419 -6 4.419 -0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 -4.419 -6 4.419 0.848 1 0 0 0 -1 0.566 0 0 1-4chrd.dat
1 16 -4.419 -6 4.419 -0.566 1 0 0 0 -1 -0.848 0 0 1-4chrd.dat
1 16 -3.483 -3 4.897 0 -1 -0.088 3 0 0 0 0 0.088 rect2p.dat
1 16 -4.897 -3 3.483 0 1 -0.088 3 0 0 0 0 0.088 rect2p.dat
4 16 -4.419 -7 4.419 -3.572 -6 4.986 -3.572 0 4.986 -4.419 0 4.419
4 16 -4.419 0 4.419 -4.986 0 3.572 -4.986 -6 3.572 -4.419 -7 4.419
5 24 -4.419 -7 4.419 -4.419 0 4.419 -3.572 -4 4.986 -4.986 -4 3.572
1 16 4.243 -6 4.243 0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 4.243 -6 4.243 -0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 4.243 -6 4.243 0.566 0.177 0 0 0 -1 -0.848 0.177 0 1-4cyli.dat
1 16 4.243 -6 4.243 -0.848 0.177 0 0 0 -1 0.566 0.177 0 1-4cyli.dat
1 16 4.419 -6 4.419 0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 4.419 -6 4.419 -0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 4.419 -6 4.419 0.566 -1 0 0 0 -1 -0.848 0 0 1-4chrd.dat
1 16 4.419 -6 4.419 -0.848 -1 0 0 0 -1 0.566 0 0 1-4chrd.dat
1 16 4.897 -3 3.483 0 -1 0.088 3 0 0 0 0 0.088 rect2p.dat
1 16 3.483 -3 4.897 0 1 0.088 3 0 0 0 0 0.088 rect2p.dat
4 16 4.419 -7 4.419 4.986 -6 3.572 4.986 0 3.572 4.419 0 4.419
4 16 4.419 0 4.419 3.572 0 4.986 3.572 -6 4.986 4.419 -7 4.419
5 24 4.419 -7 4.419 4.419 0 4.419 4.986 -4 3.572 3.572 -4 4.986
4 16 5.728 -1.1 -2.373 4.95 -1.1 -3.537 4.986 0 -3.572 5.774 0 -2.392
4 16 6.2 -1.1 0 5.728 -1.1 -2.373 5.774 0 -2.392 6.25 0 0
4 16 5.728 -1.1 2.373 6.2 -1.1 0 6.25 0 0 5.774 0 2.392
4 16 4.95 -1.1 3.537 5.728 -1.1 2.373 5.774 0 2.392 4.986 0 3.572
4 16 5.543 -2 -2.296 4.809 -2 -3.395 4.95 -1.1 -3.537 5.728 -1.1 -2.373
4 16 6 -2 0 5.543 -2 -2.296 5.728 -1.1 -2.373 6.2 -1.1 0
4 16 5.543 -2 2.296 6 -2 0 6.2 -1.1 0 5.728 -1.1 2.373
4 16 4.809 -2 3.395 5.543 -2 2.296 5.728 -1.1 2.373 4.95 -1.1 3.537
2 24 4.986 0 -3.572 4.95 -1.1 -3.537
2 24 4.809 -2 -3.396 4.95 -1.1 -3.537
2 24 5.543 -2 -2.296 4.809 -2 -3.396
2 24 5.543 -2 -2.296 6 -2 0
2 24 6 -2 0 5.543 -2 2.296
2 24 5.543 -2 2.296 4.809 -2 3.396
2 24 4.809 -2 3.396 4.95 -1.1 3.537
2 24 4.986 0 3.572 4.95 -1.1 3.537
5 24 5.774 0 -2.392 4.986 0 -3.572 4.384 -1.1 -4.384 5.728 1.1 -2.373
5 24 5.774 0 -2.392 5.728 -1.1 -2.373 6.25 0 0 4.419 0 -4.419
5 24 6.25 0 0 5.774 0 -2.392 5.728 -1.1 -2.373 6.2 1.1 0
5 24 6.25 0 0 6.2 -1.1 0 5.774 0 2.392 5.774 0 -2.392
5 24 6.25 0 0 5.774 0 2.392 5.728 -1.1 2.373 6.2 1.1 0
5 24 5.774 0 2.392 5.728 -1.1 2.373 4.419 0 4.419 6.25 0 0
5 24 5.774 0 2.392 4.986 0 3.572 4.384 -1.1 4.384 5.728 1.1 2.373
5 24 4.95 -1.1 -3.537 5.728 -1.1 -2.373 4.242 -2 -4.242 5.774 0 -2.392
5 24 5.543 -2 -2.296 5.728 -1.1 -2.373 6.2 -1.1 0 4.384 -1.1 -4.384
5 24 5.728 -1.1 -2.373 6.2 -1.1 0 5.543 -2 -2.296 6.25 0 0
5 24 6 -2 0 6.2 -1.1 0 5.728 -1.1 2.373 5.728 -1.1 -2.373
5 24 5.728 -1.1 2.373 6.2 -1.1 0 5.543 -2 2.296 6.25 0 0
5 24 5.543 -2 2.296 5.728 -1.1 2.373 4.384 -1.1 4.384 6.2 -1.1 0
5 24 4.95 -1.1 3.537 5.728 -1.1 2.373 4.242 -2 4.242 5.774 0 2.393
4 16 -5.728 -1.1 2.373 -4.95 -1.1 3.537 -4.986 0 3.572 -5.774 0 2.392
4 16 -6.2 -1.1 0 -5.728 -1.1 2.373 -5.774 0 2.392 -6.25 0 0
4 16 -5.728 -1.1 -2.373 -6.2 -1.1 0 -6.25 0 0 -5.774 0 -2.392
4 16 -4.95 -1.1 -3.537 -5.728 -1.1 -2.373 -5.774 0 -2.392 -4.986 0 -3.572
4 16 -5.543 -2 2.296 -4.809 -2 3.395 -4.95 -1.1 3.537 -5.728 -1.1 2.373
4 16 -6 -2 0 -5.543 -2 2.296 -5.728 -1.1 2.373 -6.2 -1.1 0
4 16 -5.543 -2 -2.296 -6 -2 0 -6.2 -1.1 0 -5.728 -1.1 -2.373
4 16 -4.809 -2 -3.395 -5.543 -2 -2.296 -5.728 -1.1 -2.373 -4.95 -1.1 -3.537
2 24 -4.986 0 3.572 -4.95 -1.1 3.537
2 24 -4.809 -2 3.396 -4.95 -1.1 3.537
2 24 -5.543 -2 2.296 -4.809 -2 3.396
2 24 -5.543 -2 2.296 -6 -2 0
2 24 -6 -2 0 -5.543 -2 -2.296
2 24 -5.543 -2 -2.296 -4.809 -2 -3.396
2 24 -4.809 -2 -3.396 -4.95 -1.1 -3.537
2 24 -4.986 0 -3.572 -4.95 -1.1 -3.537
5 24 -5.774 0 2.392 -4.986 0 3.572 -4.384 -1.1 4.384 -5.728 1.1 2.373
5 24 -5.774 0 2.392 -5.728 -1.1 2.373 -6.25 0 0 -4.419 0 4.419
5 24 -6.25 0 0 -5.774 0 2.392 -5.728 -1.1 2.373 -6.2 1.1 0
5 24 -6.25 0 0 -6.2 -1.1 0 -5.774 0 -2.392 -5.774 0 2.392
5 24 -6.25 0 0 -5.774 0 -2.392 -5.728 -1.1 -2.373 -6.2 1.1 0
5 24 -5.774 0 -2.392 -5.728 -1.1 -2.373 -4.419 0 -4.419 -6.25 0 0
5 24 -5.774 0 -2.392 -4.986 0 -3.572 -4.384 -1.1 -4.384 -5.728 1.1 -2.373
5 24 -4.95 -1.1 3.537 -5.728 -1.1 2.373 -4.242 -2 4.242 -5.774 0 2.392
5 24 -5.543 -2 2.296 -5.728 -1.1 2.373 -6.2 -1.1 0 -4.384 -1.1 4.384
5 24 -5.728 -1.1 2.373 -6.2 -1.1 0 -5.543 -2 2.296 -6.25 0 0
5 24 -6 -2 0 -6.2 -1.1 0 -5.728 -1.1 -2.373 -5.728 -1.1 2.373
5 24 -5.728 -1.1 -2.373 -6.2 -1.1 0 -5.543 -2 -2.296 -6.25 0 0
5 24 -5.543 -2 -2.296 -5.728 -1.1 -2.373 -4.384 -1.1 -4.384 -6.2 -1.1 0
5 24 -4.95 -1.1 -3.537 -5.728 -1.1 -2.373 -4.242 -2 -4.242 -5.774 0 -2.393
0 FILE confric8.dat
1 16 0 -12.5 6 0 0 -1 1 0 0 0 1 -0.199 1-4edge.dat
1 16 0 -12.5 6 0 0 -1 1 0 0 0 -1 -0.199 1-4ndis.dat
4 16 -2.296 -11.5 5.543 -2.296 -20 5.543 -1 -20 5.801 -1 -11.5 5.801
1 16 0 -20 0 -2.296 0 -5.543 0 8.5 0 5.543 0 -2.296 3-8cyli.dat
4 16 -2.296 -20 -5.543 -2.296 -11.5 -5.543 -1 -11.5 -5.801 -1 -20 -5.801
1 16 0 -12.5 -6 0 0 -1 1 0 0 0 1 0.199 1-4ndis.dat
1 16 0 -12.5 -6 0 0 -1 1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -12.5 -6 0 0 1 1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -12.5 -6 0 0 1 1 0 0 0 1 0.199 1-4ndis.dat
4 16 2.296 -11.5 -5.543 2.296 -20 -5.543 1 -20 -5.801 1 -11.5 -5.801
1 16 0 -20 0 2.296 0 5.543 0 8.5 0 -5.543 0 2.296 3-8cyli.dat
4 16 2.296 -20 5.543 2.296 -11.5 5.543 1 -11.5 5.801 1 -20 5.801
1 16 0 -12.5 6 0 0 1 1 0 0 0 -1 -0.199 1-4ndis.dat
1 16 0 -12.5 6 0 0 1 1 0 0 0 -1 -0.199 1-4edge.dat
1 16 0 -11.501 0 6 0 0 0 3 0 0 0 -6 4-4cyli.dat
1 16 0 -7.5 6 0 0 1 -1 0 0 0 1 -0.199 1-4edge.dat
1 16 0 -7.5 6 0 0 1 -1 0 0 0 -1 -0.199 1-4ndis.dat
1 16 1.648 -5.25 5.672 0 0 0.648 3.25 0 0 0 -1 -0.129 rect1.dat
1 16 0 -2 0 2.296 0 5.543 0 -6.5 0 5.543 0 -2.296 3-8cyli.dat
1 16 0 -2 0 2.296 0 5.543 0 -1 0 5.543 0 -2.296 3-8edge.dat
1 16 1.648 -5.25 -5.672 0 0 0.648 3.25 0 0 0 1 0.129 rect1.dat
1 16 0 -7.5 -6 0 0 1 -1 0 0 0 1 0.199 1-4ndis.dat
1 16 0 -7.5 -6 0 0 1 -1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -7.5 -6 0 0 -1 -1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -7.5 -6 0 0 -1 -1 0 0 0 1 0.199 1-4ndis.dat
1 16 -1.648 -5.25 -5.672 0 0 -0.648 3.25 0 0 0 1 0.129 rect1.dat
1 16 0 -2 0 -2.296 0 -5.543 0 -6.5 0 -5.543 0 2.296 3-8cyli.dat
1 16 0 -2 0 -2.296 0 -5.543 0 -1 0 -5.543 0 2.296 3-8edge.dat
1 16 -1.648 -5.25 5.672 0 0 -0.648 3.25 0 0 0 -1 -0.129 rect1.dat
1 16 0 -7.5 6 0 0 -1 -1 0 0 0 -1 -0.199 1-4ndis.dat
1 16 0 -7.5 6 0 0 -1 -1 0 0 0 -1 -0.199 1-4edge.dat
2 24 -1 -2 7.801 -1 -2 5.801
4 16 -1 -2 7.801 -3.061 -2 7.391 -2.296 -2 5.543 -1 -2 5.801
1 16 0 -2 0 -0.765 0 -1.848 0 1 0 1.848 0 -0.765 1-8ring3.dat
1 16 0 -2 0 -1.848 0 -0.765 0 1 0 0.765 0 -1.848 1-4ring3.dat
4 16 -3.061 -2 -7.391 -1 -2 -7.801 -1 -2 -5.801 -2.296 -2 -5.543
2 24 -1 -2 -7.801 -1 -2 -5.801
2 24 1 -2 -7.801 1 -2 -5.801
4 16 1 -2 -7.801 3.061 -2 -7.391 2.296 -2 -5.543 1 -2 -5.801
1 16 0 -2 0 0.765 0 1.848 0 1 0 -1.848 0 0.765 1-8ring3.dat
1 16 0 -2 0 1.848 0 0.765 0 1 0 -0.765 0 1.848 1-4ring3.dat
4 16 3.061 -2 7.391 1 -2 7.801 1 -2 5.801 2.296 -2 5.543
2 24 1 -2 7.801 1 -2 5.801
1 16 2.031 -1 7.596 0 0 -1.031 -1 0 0 0 -1 0.205 rect1.dat
1 16 0 -2 0 3.061 0 7.391 0 -1 0 7.391 0 -3.061 3-8edge.dat
1 16 0 0 0 3.061 0 7.391 0 -2 0 7.391 0 -3.061 3-8cyli.dat
1 16 2.031 -1 -7.596 0 0 1.031 -1 0 0 0 1 0.205 rect1.dat
1 16 -2.031 -1 -7.596 0 0 -1.031 -1 0 0 0 1 0.205 rect1.dat
1 16 0 -2 0 -3.061 0 -7.391 0 -1 0 -7.391 0 3.061 3-8edge.dat
1 16 0 0 0 -3.061 0 -7.391 0 -2 0 -7.391 0 3.061 3-8cyli.dat
1 16 -2.031 -1 7.596 0 0 -1.031 -1 0 0 0 -1 -0.205 rect1.dat
1 16 0 -7.5 4 0 0 1 -1 0 0 0 2 -0.199 1-4cyli.dat
1 16 1 -4.751 4.801 0 1 0 -2.75 0 0 0 0 1 rect2p.dat
1 16 1 -1 5.801 0 1 0 1 0 0 0 0 2 rect2p.dat
1 16 1 -4.751 -4.801 0 1 0 -2.75 0 0 0 0 1 rect2p.dat
1 16 1 -1 -5.801 0 1 0 1 0 0 0 0 2 rect2p.dat
1 16 0 -7.5 -6 0 0 1 -1 0 0 0 2 0.199 1-4cyli.dat
1 16 0 -7.5 -6 0 0 -1 -1 0 0 0 2 0.199 1-4cyli.dat
1 16 -1 -4.751 -4.801 0 -1 0 -2.75 0 0 0 0 1 rect2p.dat
1 16 -1 -1 -5.801 0 -1 0 1 0 0 0 0 2 rect2p.dat
1 16 -1 -4.751 4.801 0 -1 0 -2.75 0 0 0 0 1 rect2p.dat
1 16 -1 -1 5.801 0 -1 0 1 0 0 0 0 2 rect2p.dat
1 16 0 -7.5 4 0 0 -1 -1 0 0 0 2 -0.199 1-4cyli.dat
1 16 0 -7.5 4 0 0 1 -1 0 0 0 1 -0.199 1-4edge.dat
1 16 0 -7.5 4 0 0 1 -1 0 0 0 1 -0.199 1-4ndis.dat
4 16 1.531 -8.5 3.695 1 -8.5 3.801 1 0 3.801 1.531 0 3.695
1 16 0 0 0 1.531 0 3.695 0 -8.5 0 3.695 0 -1.531 3-8cyli.dat
4 16 1.531 0 -3.695 1 0 -3.801 1 -8.5 -3.801 1.531 -8.5 -3.695
1 16 0 -7.5 -4 0 0 1 -1 0 0 0 -1 0.199 1-4ndis.dat
1 16 0 -7.5 -4 0 0 1 -1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -7.5 -4 0 0 -1 -1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -7.5 -4 0 0 -1 -1 0 0 0 -1 0.199 1-4ndis.dat
4 16 -1.531 -8.5 -3.695 -1 -8.5 -3.801 -1 0 -3.801 -1.531 0 -3.695
1 16 0 0 0 -1.531 0 -3.695 0 -8.5 0 -3.695 0 1.531 3-8cyli.dat
4 16 -1.531 0 3.695 -1 0 3.801 -1 -8.5 3.801 -1.531 -8.5 3.695
1 16 0 -7.5 4 0 0 -1 -1 0 0 0 1 -0.199 1-4ndis.dat
1 16 0 -7.5 4 0 0 -1 -1 0 0 0 -1 -0.199 1-4edge.dat
1 16 0 -11.501 0 4 0 0 0 3 0 0 0 -4 4-4cyli.dat
1 16 0 -12.5 4 0 0 -1 1 0 0 0 1 -0.199 1-4edge.dat
`,`1 16 0 -12.5 4 0 0 -1 1 0 0 0 1 -0.199 1-4ndis.dat
4 16 -1.531 -11.5 3.695 -1 -11.5 3.801 -1 -20 3.801 -1.531 -20 3.695
1 16 0 -20 0 -1.531 0 -3.695 0 8.5 0 3.695 0 -1.531 3-8cyli.dat
4 16 -1.531 -20 -3.695 -1 -20 -3.801 -1 -11.5 -3.801 -1.531 -11.5 -3.695
1 16 0 -12.5 -4 0 0 -1 1 0 0 0 -1 0.199 1-4ndis.dat
1 16 0 -12.5 -4 0 0 -1 1 0 0 0 1 0.199 1-4edge.dat
1 16 0 -12.5 -4 0 0 1 1 0 0 0 -1 0.199 1-4edge.dat
1 16 0 -12.5 -4 0 0 1 1 0 0 0 -1 0.199 1-4ndis.dat
4 16 1.531 -11.5 -3.695 1 -11.5 -3.801 1 -20 -3.801 1.531 -20 -3.695
1 16 0 -20 0 1.531 0 3.695 0 8.5 0 -3.695 0 1.531 3-8cyli.dat
4 16 1.531 -20 3.695 1 -20 3.801 1 -11.5 3.801 1.531 -11.5 3.695
1 16 0 -12.5 4 0 0 1 1 0 0 0 1 -0.199 1-4ndis.dat
1 16 0 -12.5 4 0 0 1 1 0 0 0 -1 -0.199 1-4edge.dat
1 16 0 -12.5 4 0 0 -1 1 0 0 0 2 -0.199 1-4cyli.dat
1 16 -1 -16.25 4.801 0 -1 0 3.75 0 0 0 0 1 rect2p.dat
1 16 -1 -16.25 -4.801 0 -1 0 3.75 0 0 0 0 1 rect2p.dat
1 16 0 -12.5 -6 0 0 -1 1 0 0 0 2 0.199 1-4cyli.dat
1 16 0 -12.5 -6 0 0 1 1 0 0 0 2 0.199 1-4cyli.dat
1 16 1 -16.25 -4.801 0 1 0 3.75 0 0 0 0 1 rect2p.dat
1 16 1 -16.25 4.801 0 1 0 3.75 0 0 0 0 1 rect2p.dat
1 16 0 -12.5 4 0 0 1 1 0 0 0 2 -0.199 1-4cyli.dat
1 16 4.243 -6 -4.243 -0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 4.243 -6 -4.243 0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 4.243 -6 -4.243 -0.848 0.177 0 0 0 -1 -0.566 -0.177 0 1-4cyli.dat
1 16 4.243 -6 -4.243 0.566 0.177 0 0 0 -1 0.848 -0.177 0 1-4cyli.dat
1 16 4.419 -6 -4.419 -0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 4.419 -6 -4.419 0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 4.419 -6 -4.419 -0.848 -1 0 0 0 -1 -0.566 0 0 1-4chrd.dat
1 16 4.419 -6 -4.419 0.566 -1 0 0 0 -1 0.848 0 0 1-4chrd.dat
1 16 3.483 -4 -4.897 0.088 1 0 0 0 2 -0.088 0 0 rect3.dat
1 16 4.897 -4 -3.483 0.088 -1 0 0 0 2 -0.088 0 0 rect3.dat
4 16 4.419 -7 -4.419 3.572 -6 -4.986 3.572 -2 -4.986 4.419 -2 -4.419
4 16 4.419 -2 -4.419 4.986 -2 -3.572 4.986 -6 -3.572 4.419 -7 -4.419
2 24 4.419 -2 -4.419 3.572 -2 -4.986
2 24 4.419 -2 -4.419 4.986 -2 -3.572
5 24 4.419 -7 -4.419 4.419 -2 -4.419 3.572 -4 -4.986 4.986 -4 -3.572
1 16 -4.243 -6 -4.243 -0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 -4.243 -6 -4.243 0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 -4.243 -6 -4.243 -0.566 -0.177 0 0 0 -1 0.848 -0.177 0 1-4cyli.dat
1 16 -4.243 -6 -4.243 0.848 -0.177 0 0 0 -1 -0.566 -0.177 0 1-4cyli.dat
1 16 -4.419 -6 -4.419 -0.566 1 0 0 0 -1 0.848 0 0 1-4edge.dat
1 16 -4.419 -6 -4.419 0.848 1 0 0 0 -1 -0.566 0 0 1-4edge.dat
1 16 -4.419 -6 -4.419 -0.566 1 0 0 0 -1 0.848 0 0 1-4chrd.dat
1 16 -4.419 -6 -4.419 0.848 1 0 0 0 -1 -0.566 0 0 1-4chrd.dat
1 16 -4.897 -4 -3.483 -0.088 1 0 0 0 2 -0.088 0 0 rect3.dat
1 16 -3.483 -4 -4.897 -0.088 -1 0 0 0 2 -0.088 0 0 rect3.dat
4 16 -4.419 -7 -4.419 -4.986 -6 -3.572 -4.986 -2 -3.572 -4.419 -2 -4.419
4 16 -4.419 -2 -4.419 -3.572 -2 -4.986 -3.572 -6 -4.986 -4.419 -7 -4.419
2 24 -4.419 -2 -4.419 -4.986 -2 -3.572
2 24 -4.419 -2 -4.419 -3.572 -2 -4.986
5 24 -4.419 -7 -4.419 -4.419 -2 -4.419 -4.986 -4 -3.572 -3.572 -4 -4.986
1 16 -4.243 -6 4.243 0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 -4.243 -6 4.243 -0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 -4.243 -6 4.243 0.848 -0.177 0 0 0 -1 0.566 0.177 0 1-4cyli.dat
1 16 -4.243 -6 4.243 -0.566 -0.177 0 0 0 -1 -0.848 0.177 0 1-4cyli.dat
1 16 -4.419 -6 4.419 0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 -4.419 -6 4.419 -0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 -4.419 -6 4.419 0.848 1 0 0 0 -1 0.566 0 0 1-4chrd.dat
1 16 -4.419 -6 4.419 -0.566 1 0 0 0 -1 -0.848 0 0 1-4chrd.dat
1 16 -3.483 -4 4.897 -0.088 -1 0 0 0 2 0.088 0 0 rect3.dat
1 16 -4.897 -4 3.483 -0.088 1 0 0 0 2 0.088 0 0 rect3.dat
4 16 -4.419 -7 4.419 -3.572 -6 4.986 -3.572 -2 4.986 -4.419 -2 4.419
4 16 -4.419 -2 4.419 -4.986 -2 3.572 -4.986 -6 3.572 -4.419 -7 4.419
2 24 -4.419 -2 4.419 -3.572 -2 4.986
2 24 -4.419 -2 4.419 -4.986 -2 3.572
5 24 -4.419 -7 4.419 -4.419 -2 4.419 -3.572 -4 4.986 -4.986 -4 3.572
1 16 4.243 -6 4.243 0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 4.243 -6 4.243 -0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 4.243 -6 4.243 0.566 0.177 0 0 0 -1 -0.848 0.177 0 1-4cyli.dat
1 16 4.243 -6 4.243 -0.848 0.177 0 0 0 -1 0.566 0.177 0 1-4cyli.dat
1 16 4.419 -6 4.419 0.566 1 0 0 0 -1 -0.848 0 0 1-4edge.dat
1 16 4.419 -6 4.419 -0.848 1 0 0 0 -1 0.566 0 0 1-4edge.dat
1 16 4.419 -6 4.419 0.566 -1 0 0 0 -1 -0.848 0 0 1-4chrd.dat
1 16 4.419 -6 4.419 -0.848 -1 0 0 0 -1 0.566 0 0 1-4chrd.dat
1 16 4.897 -4 3.483 0.088 -1 0 0 0 2 0.088 0 0 rect3.dat
1 16 3.483 -4 4.897 0.088 1 0 0 0 2 0.088 0 0 rect3.dat
4 16 4.419 -7 4.419 4.986 -6 3.572 4.986 -2 3.572 4.419 -2 4.419
4 16 4.419 -2 4.419 3.572 -2 4.986 3.572 -6 4.986 4.419 -7 4.419
2 24 4.419 -2 4.419 4.986 -2 3.572
2 24 4.419 -2 4.419 3.572 -2 4.986
5 24 4.419 -7 4.419 4.419 -2 4.419 4.986 -4 3.572 3.572 -4 4.986
1 16 4.243 -14 4.243 -0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 4.243 -14 4.243 0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 4.243 -14 4.243 -0.848 0.177 0 0 0 1 0.566 0.177 0 1-4cyli.dat
1 16 4.243 -14 4.243 0.566 0.177 0 0 0 1 -0.848 0.177 0 1-4cyli.dat
1 16 4.419 -14 4.419 -0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 4.419 -14 4.419 0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 4.419 -14 4.419 -0.848 -1 0 0 0 1 0.566 0 0 1-4chrd.dat
1 16 4.419 -14 4.419 0.566 -1 0 0 0 1 -0.848 0 0 1-4chrd.dat
1 16 3.483 -17 4.897 0 1 -0.088 -3 0 0 0 0 -0.088 rect2p.dat
1 16 4.897 -17 3.483 0 -1 -0.088 -3 0 0 0 0 -0.088 rect2p.dat
4 16 4.419 -13 4.419 3.572 -14 4.986 3.572 -20 4.986 4.419 -20 4.419
4 16 4.419 -20 4.419 4.986 -20 3.572 4.986 -14 3.572 4.419 -13 4.419
5 24 4.419 -13 4.419 4.419 -20 4.419 3.572 -16 4.986 4.986 -16 3.572
1 16 -4.243 -14 4.243 -0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 -4.243 -14 4.243 0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 -4.243 -14 4.243 -0.566 -0.177 0 0 0 1 -0.848 0.177 0 1-4cyli.dat
1 16 -4.243 -14 4.243 0.848 -0.177 0 0 0 1 0.566 0.177 0 1-4cyli.dat
1 16 -4.419 -14 4.419 -0.566 1 0 0 0 1 -0.848 0 0 1-4edge.dat
1 16 -4.419 -14 4.419 0.848 1 0 0 0 1 0.566 0 0 1-4edge.dat
1 16 -4.419 -14 4.419 -0.566 1 0 0 0 1 -0.848 0 0 1-4chrd.dat
1 16 -4.419 -14 4.419 0.848 1 0 0 0 1 0.566 0 0 1-4chrd.dat
1 16 -4.897 -17 3.483 0 1 0.088 -3 0 0 0 0 -0.088 rect2p.dat
1 16 -3.483 -17 4.897 0 -1 0.088 -3 0 0 0 0 -0.088 rect2p.dat
4 16 -4.419 -13 4.419 -4.986 -14 3.572 -4.986 -20 3.572 -4.419 -20 4.419
4 16 -4.419 -20 4.419 -3.572 -20 4.986 -3.572 -14 4.986 -4.419 -13 4.419
5 24 -4.419 -13 4.419 -4.419 -20 4.419 -4.986 -16 3.572 -3.572 -16 4.986
1 16 -4.243 -14 -4.243 0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 -4.243 -14 -4.243 -0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 -4.243 -14 -4.243 0.848 -0.177 0 0 0 1 -0.566 -0.177 0 1-4cyli.dat
1 16 -4.243 -14 -4.243 -0.566 -0.177 0 0 0 1 0.848 -0.177 0 1-4cyli.dat
1 16 -4.419 -14 -4.419 0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 -4.419 -14 -4.419 -0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 -4.419 -14 -4.419 0.848 1 0 0 0 1 -0.566 0 0 1-4chrd.dat
1 16 -4.419 -14 -4.419 -0.566 1 0 0 0 1 0.848 0 0 1-4chrd.dat
1 16 -3.483 -17 -4.897 0 -1 -0.088 -3 0 0 0 0 -0.088 rect2p.dat
1 16 -4.897 -17 -3.483 0 1 -0.088 -3 0 0 0 0 -0.088 rect2p.dat
4 16 -4.419 -13 -4.419 -3.572 -14 -4.986 -3.572 -20 -4.986 -4.419 -20 -4.419
4 16 -4.419 -20 -4.419 -4.986 -20 -3.572 -4.986 -14 -3.572 -4.419 -13 -4.419
5 24 -4.419 -13 -4.419 -4.419 -20 -4.419 -3.572 -16 -4.986 -4.986 -16 -3.572
1 16 4.243 -14 -4.243 0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 4.243 -14 -4.243 -0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 4.243 -14 -4.243 0.566 0.177 0 0 0 1 0.848 -0.177 0 1-4cyli.dat
1 16 4.243 -14 -4.243 -0.848 0.177 0 0 0 1 -0.566 -0.177 0 1-4cyli.dat
1 16 4.419 -14 -4.419 0.566 1 0 0 0 1 0.848 0 0 1-4edge.dat
1 16 4.419 -14 -4.419 -0.848 1 0 0 0 1 -0.566 0 0 1-4edge.dat
1 16 4.419 -14 -4.419 0.566 -1 0 0 0 1 0.848 0 0 1-4chrd.dat
1 16 4.419 -14 -4.419 -0.848 -1 0 0 0 1 -0.566 0 0 1-4chrd.dat
1 16 4.897 -17 -3.483 0 -1 0.088 -3 0 0 0 0 -0.088 rect2p.dat
1 16 3.483 -17 -4.897 0 1 0.088 -3 0 0 0 0 -0.088 rect2p.dat
4 16 4.419 -13 -4.419 4.986 -14 -3.572 4.986 -20 -3.572 4.419 -20 -4.419
4 16 4.419 -20 -4.419 3.572 -20 -4.986 3.572 -14 -4.986 4.419 -13 -4.419
5 24 4.419 -13 -4.419 4.419 -20 -4.419 4.986 -16 -3.572 3.572 -16 -4.986
4 16 5.728 -18.9 2.373 4.95 -18.9 3.537 4.986 -20 3.572 5.774 -20 2.392
4 16 6.2 -18.9 0 5.728 -18.9 2.373 5.774 -20 2.392 6.25 -20 0
4 16 5.728 -18.9 -2.373 6.2 -18.9 0 6.25 -20 0 5.774 -20 -2.392
4 16 4.95 -18.9 -3.537 5.728 -18.9 -2.373 5.774 -20 -2.392 4.986 -20 -3.572
4 16 5.543 -18 2.296 4.809 -18 3.395 4.95 -18.9 3.537 5.728 -18.9 2.373
4 16 6 -18 0 5.543 -18 2.296 5.728 -18.9 2.373 6.2 -18.9 0
4 16 5.543 -18 -2.296 6 -18 0 6.2 -18.9 0 5.728 -18.9 -2.373
4 16 4.809 -18 -3.395 5.543 -18 -2.296 5.728 -18.9 -2.373 4.95 -18.9 -3.537
2 24 4.986 -20 3.572 4.95 -18.9 3.537
2 24 4.809 -18 3.396 4.95 -18.9 3.537
2 24 5.543 -18 2.296 4.809 -18 3.396
2 24 5.543 -18 2.296 6 -18 0
2 24 6 -18 0 5.543 -18 -2.296
2 24 5.543 -18 -2.296 4.809 -18 -3.396
2 24 4.809 -18 -3.396 4.95 -18.9 -3.537
2 24 4.986 -20 -3.572 4.95 -18.9 -3.537
5 24 5.774 -20 2.392 4.986 -20 3.572 4.384 -18.9 4.384 5.728 -21.1 2.373
5 24 5.774 -20 2.392 5.728 -18.9 2.373 6.25 -20 0 4.419 -20 4.419
5 24 6.25 -20 0 5.774 -20 2.392 5.728 -18.9 2.373 6.2 -21.1 0
5 24 6.25 -20 0 6.2 -18.9 0 5.774 -20 -2.392 5.774 -20 2.392
5 24 6.25 -20 0 5.774 -20 -2.392 5.728 -18.9 -2.373 6.2 -21.1 0
5 24 5.774 -20 -2.392 5.728 -18.9 -2.373 4.419 -20 -4.419 6.25 -20 0
5 24 5.774 -20 -2.392 4.986 -20 -3.572 4.384 -18.9 -4.384 5.728 -21.1 -2.373
5 24 4.95 -18.9 3.537 5.728 -18.9 2.373 4.242 -18 4.242 5.774 -20 2.392
5 24 5.543 -18 2.296 5.728 -18.9 2.373 6.2 -18.9 0 4.384 -18.9 4.384
5 24 5.728 -18.9 2.373 6.2 -18.9 0 5.543 -18 2.296 6.25 -20 0
5 24 6 -18 0 6.2 -18.9 0 5.728 -18.9 -2.373 5.728 -18.9 2.373
5 24 5.728 -18.9 -2.373 6.2 -18.9 0 5.543 -18 -2.296 6.25 -20 0
5 24 5.543 -18 -2.296 5.728 -18.9 -2.373 4.384 -18.9 -4.384 6.2 -18.9 0
5 24 4.95 -18.9 -3.537 5.728 -18.9 -2.373 4.242 -18 -4.242 5.774 -20 -2.393
4 16 -5.728 -18.9 -2.373 -4.95 -18.9 -3.537 -4.986 -20 -3.572 -5.774 -20 -2.392
4 16 -6.2 -18.9 0 -5.728 -18.9 -2.373 -5.774 -20 -2.392 -6.25 -20 0
4 16 -5.728 -18.9 2.373 -6.2 -18.9 0 -6.25 -20 0 -5.774 -20 2.392
4 16 -4.95 -18.9 3.537 -5.728 -18.9 2.373 -5.774 -20 2.392 -4.986 -20 3.572
4 16 -5.543 -18 -2.296 -4.809 -18 -3.395 -4.95 -18.9 -3.537 -5.728 -18.9 -2.373
4 16 -6 -18 0 -5.543 -18 -2.296 -5.728 -18.9 -2.373 -6.2 -18.9 0
4 16 -5.543 -18 2.296 -6 -18 0 -6.2 -18.9 0 -5.728 -18.9 2.373
4 16 -4.809 -18 3.395 -5.543 -18 2.296 -5.728 -18.9 2.373 -4.95 -18.9 3.537
2 24 -4.986 -20 -3.572 -4.95 -18.9 -3.537
2 24 -4.809 -18 -3.396 -4.95 -18.9 -3.537
2 24 -5.543 -18 -2.296 -4.809 -18 -3.396
2 24 -5.543 -18 -2.296 -6 -18 0
2 24 -6 -18 0 -5.543 -18 2.296
2 24 -5.543 -18 2.296 -4.809 -18 3.396
2 24 -4.809 -18 3.396 -4.95 -18.9 3.537
2 24 -4.986 -20 3.572 -4.95 -18.9 3.537
5 24 -5.774 -20 -2.392 -4.986 -20 -3.572 -4.384 -18.9 -4.384 -5.728 -21.1 -2.373
5 24 -5.774 -20 -2.392 -5.728 -18.9 -2.373 -6.25 -20 0 -4.419 -20 -4.419
5 24 -6.25 -20 0 -5.774 -20 -2.392 -5.728 -18.9 -2.373 -6.2 -21.1 0
5 24 -6.25 -20 0 -6.2 -18.9 0 -5.774 -20 2.392 -5.774 -20 -2.392
5 24 -6.25 -20 0 -5.774 -20 2.392 -5.728 -18.9 2.373 -6.2 -21.1 0
5 24 -5.774 -20 2.392 -5.728 -18.9 2.373 -4.419 -20 4.419 -6.25 -20 0
5 24 -5.774 -20 2.392 -4.986 -20 3.572 -4.384 -18.9 4.384 -5.728 -21.1 2.373
5 24 -4.95 -18.9 -3.537 -5.728 -18.9 -2.373 -4.242 -18 -4.242 -5.774 -20 -2.392
5 24 -5.543 -18 -2.296 -5.728 -18.9 -2.373 -6.2 -18.9 0 -4.384 -18.9 -4.384
5 24 -5.728 -18.9 -2.373 -6.2 -18.9 0 -5.543 -18 -2.296 -6.25 -20 0
5 24 -6 -18 0 -6.2 -18.9 0 -5.728 -18.9 2.373 -5.728 -18.9 -2.373
5 24 -5.728 -18.9 2.373 -6.2 -18.9 0 -5.543 -18 2.296 -6.25 -20 0
5 24 -5.543 -18 2.296 -5.728 -18.9 2.373 -4.384 -18.9 4.384 -6.2 -18.9 0
5 24 -4.95 -18.9 3.537 -5.728 -18.9 2.373 -4.242 -18 4.242 -5.774 -20 2.393
0 FILE s/32523s01.dat
1 16 0 0 0 1 0 0 0 1 0 0 0 1 beamhole.dat
1 16 0 0 -20 1 0 0 0 1 0 0 0 1 beamhole.dat
1 16 0 0 20 1 0 0 0 1 0 0 0 1 connhole.dat
1 16 0 -10 20 9 0 0 0 20 0 0 0 9 2-4cyli.dat
1 16 0 -10 20 9 0 0 0 1 0 0 0 9 2-4edge.dat
1 16 0 10 20 -9 0 0 0 -1 0 0 0 9 2-4edge.dat
1 16 0 -10 -20 -9 0 0 0 20 0 0 0 -9 2-4cyli.dat
1 16 0 -10 -20 -9 0 0 0 1 0 0 0 -9 2-4edge.dat
1 16 0 10 -20 9 0 0 0 -1 0 0 0 -9 2-4edge.dat
2 24 9 10 -20 9 10 20
2 24 9 -10 20 9 -10 -20
1 16 -9 0 0 0 1 0 0 0 10 20 0 0 rect2p.dat
0 FILE beamhole.dat
1 16 0 -10 10 1 0 0 0 8 0 0 0 1 npeghol2.dat
1 16 0 10 10 -1 0 0 0 -8 0 0 0 1 npeghol2.dat
1 16 0 -8 0 6 0 0 0 16 0 0 0 6 4-4cyli.dat
1 16 0 -10 0 1 0 0 0 1 0 0 0 1 peghole.dat
1 16 0 10 0 -1 0 0 0 -1 0 0 0 1 peghole.dat
1 16 0 -10 0 1 0 0 0 1 0 0 0 1 4-4ring8.dat
1 16 0 10 0 -1 0 0 0 -1 0 0 0 1 4-4ring8.dat
0 FILE 4-4ring8.dat
4 16 9 0 0 8.315 0 3.444 7.391 0 3.062 8 0 0
4 16 8.315 0 3.444 6.364 0 6.364 5.657 0 5.657 7.391 0 3.062
4 16 6.364 0 6.364 3.444 0 8.315 3.062 0 7.391 5.657 0 5.657
4 16 3.444 0 8.315 0 0 9 0 0 8 3.062 0 7.391
4 16 0 0 9 -3.444 0 8.315 -3.062 0 7.391 0 0 8
4 16 -3.444 0 8.315 -6.364 0 6.364 -5.657 0 5.657 -3.062 0 7.391
4 16 -6.364 0 6.364 -8.315 0 3.444 -7.391 0 3.062 -5.657 0 5.657
4 16 -8.315 0 3.444 -9 0 0 -8 0 0 -7.391 0 3.062
4 16 -9 0 0 -8.315 0 -3.444 -7.391 0 -3.062 -8 0 0
4 16 -8.315 0 -3.444 -6.364 0 -6.364 -5.657 0 -5.657 -7.391 0 -3.062
4 16 -6.364 0 -6.364 -3.444 0 -8.315 -3.062 0 -7.391 -5.657 0 -5.657
4 16 -3.444 0 -8.315 0 0 -9 0 0 -8 -3.062 0 -7.391
4 16 0 0 -9 3.444 0 -8.315 3.062 0 -7.391 0 0 -8
4 16 3.444 0 -8.315 6.364 0 -6.364 5.657 0 -5.657 3.062 0 -7.391
4 16 6.364 0 -6.364 8.315 0 -3.444 7.391 0 -3.062 5.657 0 -5.657
4 16 8.315 0 -3.444 9 0 0 8 0 0 7.391 0 -3.062
0 FILE 1-4edge.dat
2 24 1 0 0 0.924 0 0.383
2 24 0.924 0 0.383 0.707 0 0.707
2 24 0.707 0 0.707 0.383 0 0.924
2 24 0.383 0 0.924 0 0 1
0 FILE 1-4cyli.dat
4 16 1 1 0 0.924 1 0.383 0.924 0 0.383 1 0 0
5 24 1 0 0 1 1 0 0.924 0 0.383 1 0 -1
4 16 0.924 1 0.383 0.707 1 0.707 0.707 0 0.707 0.924 0 0.383
5 24 0.924 0 0.383 0.924 1 0.383 0.707 0 0.707 1 0 0
4 16 0.707 1 0.707 0.383 1 0.924 0.383 0 0.924 0.707 0 0.707
5 24 0.707 0 0.707 0.707 1 0.707 0.383 0 0.924 0.924 0 0.383
4 16 0.383 1 0.924 0 1 1 0 0 1 0.383 0 0.924
5 24 0.383 0 0.924 0.383 1 0.924 0 0 1 0.707 0 0.707
5 24 0 0 1 0 1 1 0.383 0 0.924 -1 0 1
0 FILE stug-8x8.dat
1 16 -40 0 -40 1 0 0 0 1 0 0 0 1 stug-4x4.dat
1 16 -40 0 40 1 0 0 0 1 0 0 0 1 stug-4x4.dat
1 16 40 0 -40 1 0 0 0 1 0 0 0 1 stug-4x4.dat
1 16 40 0 40 1 0 0 0 1 0 0 0 1 stug-4x4.dat
0 FILE box4-3p.dat
2 24 1 1 1 -1 1 1
2 24 -1 1 1 -1 1 -1
2 24 1 1 -1 1 1 1
2 24 -1 0 1 -1 0 -1
2 24 1 0 -1 1 0 1
2 24 1 0 1 1 1 1
2 24 -1 0 1 -1 1 1
2 24 1 0 -1 1 1 -1
2 24 -1 0 -1 -1 1 -1
4 16 1 1 -1 -1 1 -1 -1 1 1 1 1 1
4 16 -1 1 1 -1 0 1 1 0 1 1 1 1
4 16 -1 1 -1 -1 0 -1 -1 0 1 -1 1 1
4 16 1 1 1 1 0 1 1 0 -1 1 1 -1
0 FILE 1-4ring3.dat
4 16 4 0 0 3.696 0 1.531 2.772 0 1.148 3 0 0
4 16 3.696 0 1.531 2.828 0 2.828 2.121 0 2.121 2.772 0 1.148
4 16 2.828 0 2.828 1.531 0 3.696 1.148 0 2.772 2.121 0 2.121
4 16 1.531 0 3.696 0 0 4 0 0 3 1.148 0 2.772
0 FILE box2-7.dat
2 24 -1 1 -1 -1 1 1
2 24 1 1 1 1 1 -1
4 16 -1 1 1 1 1 1 1 1 -1 -1 1 -1
2 24 -1 1 1 -1 -1 1
2 24 1 1 1 1 -1 1
4 16 1 -1 1 1 1 1 -1 1 1 -1 -1 1
2 24 -1 1 1 1 1 1
0 FILE 4-4disc.dat
3 16 0 0 0 1 0 0 0.924 0 0.383
3 16 0 0 0 0.924 0 0.383 0.707 0 0.707
3 16 0 0 0 0.707 0 0.707 0.383 0 0.924
3 16 0 0 0 0.383 0 0.924 0 0 1
3 16 0 0 0 0 0 1 -0.383 0 0.924
3 16 0 0 0 -0.383 0 0.924 -0.707 0 0.707
3 16 0 0 0 -0.707 0 0.707 -0.924 0 0.383
3 16 0 0 0 -0.924 0 0.383 -1 0 0
3 16 0 0 0 -1 0 0 -0.924 0 -0.383
3 16 0 0 0 -0.924 0 -0.383 -0.707 0 -0.707
3 16 0 0 0 -0.707 0 -0.707 -0.383 0 -0.924
3 16 0 0 0 -0.383 0 -0.924 0 0 -1
3 16 0 0 0 0 0 -1 0.383 0 -0.924
3 16 0 0 0 0.383 0 -0.924 0.707 0 -0.707
3 16 0 0 0 0.707 0 -0.707 0.924 0 -0.383
3 16 0 0 0 0.924 0 -0.383 1 0 0
0 FILE stug3-1x7.dat
0 FILE stug-1x8.dat
1 16 -70 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 50 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 70 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE box4t.dat
2 24 1 1 1 -1 1 1
2 24 -1 1 1 -1 1 -1
2 24 -1 1 -1 1 1 -1
2 24 1 1 -1 1 1 1
2 24 1 0 1 -1 0 1
2 24 -1 0 1 -1 0 -1
2 24 -1 0 -1 1 0 -1
2 24 1 0 -1 1 0 1
2 24 1 0 1 1 1 1
2 24 -1 0 1 -1 1 1
2 24 1 0 -1 1 1 -1
2 24 -1 0 -1 -1 1 -1
4 16 1 1 1 1 1 -1 -1 1 -1 -1 1 1
4 16 1 1 1 -1 1 1 -1 0 1 1 0 1
4 16 -1 1 1 -1 1 -1 -1 0 -1 -1 0 1
4 16 1 1 -1 1 1 1 1 0 1 1 0 -1
0 FILE stug-1x4.dat
1 16 -30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 0 1 0 0 0 1 0 0 0 1 stud.dat
1 16 30 0 0 1 0 0 0 1 0 0 0 1 stud.dat
0 FILE stug3-1x3.dat
0 FILE stug3-1x5.dat
0 FILE 4-4ring3.dat
4 16 -1.531 0 3.696 -1.148 0 2.772 0 0 3 0 0 4
4 16 -2.828 0 2.828 -2.121 0 2.121 -1.148 0 2.772 -1.531 0 3.696
4 16 -3.696 0 1.531 -2.772 0 1.148 -2.121 0 2.121 -2.828 0 2.828
4 16 -4 0 0 -3 0 0 -2.772 0 1.148 -3.696 0 1.531
4 16 -3.696 0 -1.531 -2.772 0 -1.148 -3 0 0 -4 0 0
4 16 -2.828 0 -2.828 -2.121 0 -2.121 -2.772 0 -1.148 -3.696 0 -1.531
4 16 -1.531 0 -3.696 -1.148 0 -2.772 -2.121 0 -2.121 -2.828 0 -2.828
4 16 0 0 -4 0 0 -3 -1.148 0 -2.772 -1.531 0 -3.696
4 16 1.531 0 -3.696 1.148 0 -2.772 0 0 -3 0 0 -4
4 16 2.828 0 -2.828 2.121 0 -2.121 1.148 0 -2.772 1.531 0 -3.696
4 16 3.696 0 -1.531 2.772 0 -1.148 2.121 0 -2.121 2.828 0 -2.828
4 16 4 0 0 3 0 0 2.772 0 -1.148 3.696 0 -1.531
4 16 3.696 0 1.531 2.772 0 1.148 3 0 0 4 0 0
4 16 2.828 0 2.828 2.121 0 2.121 2.772 0 1.148 3.696 0 1.531
4 16 1.531 0 3.696 1.148 0 2.772 2.121 0 2.121 2.828 0 2.828
4 16 0 0 4 0 0 3 1.148 0 2.772 1.531 0 3.696
0 FILE 4-4ring2.dat
4 16 -1.148 0 2.772 -0.765 0 1.848 0 0 2 0 0 3
4 16 -2.121 0 2.121 -1.414 0 1.414 -0.765 0 1.848 -1.148 0 2.772
4 16 -2.772 0 1.148 -1.848 0 0.765 -1.414 0 1.414 -2.121 0 2.121
4 16 -3 0 0 -2 0 0 -1.848 0 0.765 -2.772 0 1.148
4 16 -2.772 0 -1.148 -1.848 0 -0.765 -2 0 0 -3 0 0
4 16 -2.121 0 -2.121 -1.414 0 -1.414 -1.848 0 -0.765 -2.772 0 -1.148
4 16 -1.148 0 -2.772 -0.765 0 -1.848 -1.414 0 -1.414 -2.121 0 -2.121
4 16 0 0 -3 0 0 -2 -0.765 0 -1.848 -1.148 0 -2.772
4 16 1.148 0 -2.772 0.765 0 -1.848 0 0 -2 0 0 -3
4 16 2.121 0 -2.121 1.414 0 -1.414 0.765 0 -1.848 1.148 0 -2.772
4 16 2.772 0 -1.148 1.848 0 -0.765 1.414 0 -1.414 2.121 0 -2.121
4 16 3 0 0 2 0 0 1.848 0 -0.765 2.772 0 -1.148
4 16 2.772 0 1.148 1.848 0 0.765 2 0 0 3 0 0
4 16 2.121 0 2.121 1.414 0 1.414 1.848 0 0.765 2.772 0 1.148
4 16 1.148 0 2.772 0.765 0 1.848 1.414 0 1.414 2.121 0 2.121
4 16 0 0 3 0 0 2 0.765 0 1.848 1.148 0 2.772
0 FILE rect1.dat
2 24 1 0 -1 1 0 1
4 16 -1 0 1 -1 0 -1 1 0 -1 1 0 1
0 FILE 3-8cyli.dat
4 16 0.924 1 0.383 0.924 0 0.383 1 0 0 1 1 0
4 16 0.707 1 0.707 0.707 0 0.707 0.924 0 0.383 0.924 1 0.383
4 16 0.383 1 0.924 0.383 0 0.924 0.707 0 0.707 0.707 1 0.707
4 16 0 1 1 0 0 1 0.383 0 0.924 0.383 1 0.924
4 16 -0.383 1 0.924 -0.383 0 0.924 0 0 1 0 1 1
4 16 -0.707 1 0.707 -0.707 0 0.707 -0.383 0 0.924 -0.383 1 0.924
5 24 1 1 0 1 0 0 1 1 -0.414 0.924 1 0.383
5 24 0.924 1 0.383 0.924 0 0.383 1 1 0 0.707 1 0.707
5 24 0.707 1 0.707 0.707 0 0.707 0.924 1 0.383 0.383 1 0.924
5 24 0.383 1 0.924 0.383 0 0.924 0.707 1 0.707 0 1 1
5 24 0 1 1 0 0 1 0.383 1 0.924 -0.383 1 0.924
5 24 -0.383 1 0.924 -0.383 0 0.924 0 1 1 -0.707 1 0.707
5 24 -0.707 1 0.707 -0.707 0 0.707 -0.383 1 0.924 -1 1 0.414
0 FILE 3-8edge.dat
2 24 1 0 0 0.924 0 0.383
2 24 0.924 0 0.383 0.707 0 0.707
2 24 0.707 0 0.707 0.383 0 0.924
2 24 0.383 0 0.924 0 0 1
2 24 0 0 1 -0.383 0 0.924
2 24 -0.383 0 0.924 -0.707 0 0.707
0 FILE 1-8ring3.dat
4 16 4 0 0 3.696 0 1.531 2.772 0 1.148 3 0 0
4 16 3.696 0 1.531 2.828 0 2.828 2.121 0 2.121 2.772 0 1.148
0 FILE 1-4ndis.dat
3 16 0.924 0 0.383 1 0 0 1 0 1
3 16 0.707 0 0.707 0.924 0 0.383 1 0 1
3 16 0.383 0 0.924 0.707 0 0.707 1 0 1
3 16 0 0 1 0.383 0 0.924 1 0 1
0 FILE rect3.dat
2 24 1 0 1 -1 0 1
2 24 1 0 1 1 0 -1
2 24 -1 0 1 -1 0 -1
4 16 -1 0 1 -1 0 -1 1 0 -1 1 0 1
0 FILE connhole.dat
1 16 0 10 0 1 0 0 0 -1 0 0 0 1 peghole.dat
1 16 0 10 0 1 0 0 0 -1 0 0 0 -1 4-4ring8.dat
1 16 0 -8 0 6 0 0 0 16 0 0 0 6 4-4cyli.dat
1 16 0 -10 0 1 0 0 0 1 0 0 0 1 4-4ring8.dat
1 16 0 -10 0 1 0 0 0 1 0 0 0 1 peghole.dat
0 FILE npeghol2.dat
1 16 0 0 -10 6.36 0 -6.36 0 1 0 6.36 0 6.36 1-4edge.dat
1 16 0 1 -10 6.36 0 -6.36 0 1 0 6.36 0 6.36 1-4edge.dat
1 16 0 0 -10 6.36 0 -6.36 0 1 0 6.36 0 6.36 1-4cyli.dat
1 16 0 0 10 6.36 0 -6.36 0 1 0 -6.36 0 -6.36 1-4edge.dat
1 16 0 1 10 6.36 0 -6.36 0 1 0 -6.36 0 -6.36 1-4edge.dat
1 16 0 0 10 6.36 0 -6.36 0 1 0 -6.36 0 -6.36 1-4cyli.dat
4 16 6.36 1 -3.64 6.36 1 3.64 3.442 1 1.69 3.442 1 -1.69
4 16 3.442 1 -1.69 3.442 1 1.69 0 1 1.006 0 1 -1.006
4 16 0 1 -1.006 0 1 1.006 -3.442 1 1.69 -3.442 1 -1.69
4 16 -3.442 1 -1.69 -3.442 1 1.69 -6.36 1 3.64 -6.36 1 -3.64
1 16 6.36 0.5 0 0 1 0 0.5 0 0 0 0 3.64 rect.dat
1 16 -6.36 0.5 0 0 -1 0 0.5 0 0 0 0 3.64 rect.dat
4 16 9 0 1 6.36 0 3.64 6.36 0 -3.64 9 0 -1
1 16 0 0 -10 9 0 0 0 1 0 0 0 9 1-8ndis.dat
1 16 0 0 10 9 0 0 0 1 0 0 0 -9 1-8ndis.dat
4 16 -9 0 -1 -6.36 0 -3.64 -6.36 0 3.64 -9 0 1
1 16 0 0 10 -9 0 0 0 1 0 0 0 -9 1-8ndis.dat
1 16 0 0 -10 -9 0 0 0 1 0 0 0 9 1-8ndis.dat
0 FILE stug-4x4.dat
1 16 -20 0 -20 1 0 0 0 1 0 0 0 1 stug-2x2.dat
1 16 -20 0 20 1 0 0 0 1 0 0 0 1 stug-2x2.dat
1 16 20 0 20 1 0 0 0 1 0 0 0 1 stug-2x2.dat
1 16 20 0 -20 1 0 0 0 1 0 0 0 1 stug-2x2.dat
0 FILE 1-8ndis.dat
3 16 0.924 0 0.383 1 0 0 1 0 1
3 16 0.707 0 0.707 0.924 0 0.383 1 0 1
0 FILE stug-2x2.dat
1 16 -10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 -10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 -10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
1 16 10 0 10 1 0 0 0 1 0 0 0 1 stud.dat
`]),"")};var C5;function ZC(){return C5}function k7(n,r,t,a,e,i,l,u){u=u===o?0:u,this.o11_1=n,this.p11_1=r,this.q11_1=t,this.r11_1=a,this.s11_1=e,this.t11_1=i,this.u11_1=l,this.v11_1=u}function K_(n,r,t){this.w11_1=n,this.x11_1=r,this.y11_1=t}function $_(n,r){this.z11_1=n,this.a12_1=r}function J_(n,r,t,a,e,i){this.b12_1=n,this.c12_1=r,this.d12_1=t,this.e12_1=a,this.f12_1=e,this.g12_1=i}function I5(n){var r=n.h12_1,t=Ma;return De("files",1,t,Pm(),null),r.q1()}function q5(n,r){var t=n.i12_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var l;n:{var u=I5(v2()),s=r.toLowerCase();if(!u.r1(s)){l=null;break n}var f=new A6,_=new Pr,h=new A6,c=new Pr,d=new A6,g=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=v2(),p=r.toLowerCase();Y_(k,p,g,16,f,_,h,c,d,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),b=f.a4(),y=0;y<b.length;){var C=0;if(C<3)do{var B=C;C=C+1|0,b[y+B|0]<m[B]&&(m[B]=b[y+B|0]),b[y+B|0]>m[B+3|0]&&(m[B+3|0]=b[y+B|0])}while(C<3);y=y+3|0}l=new J_(b,_.a4(),h.a4(),c.a4(),d.a4(),m)}var I=l;t.r2(a,I),i=I}else i=e;return i}function Y_(n,r,t,a,e,i,l,u,s,f){var _=I5(n).t1(r),h;if(_==null)return D;h=_;var c=h;if(f>12)return D;var d=c.j();n:for(;d.k();){var g=d.l(),k=Zn(g,p4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var b=p;m[b]=yt(k.n(2+b|0)),p=p+1|0}var y=m,C=new Float64Array(12);C[0]=ie(t,y[0],y[1],y[2]),C[1]=le(t,y[0],y[1],y[2]),C[2]=ue(t,y[0],y[1],y[2]);var B=0;if(B<3)do{var I=B;B=B+1|0;var q=0;if(q<3)do{var x=q;q=q+1|0,C[(3+w(I,3)|0)+x|0]=t[3+w(I,3)|0]*y[3+x|0]+t[(3+w(I,3)|0)+1|0]*y[6+x|0]+t[(3+w(I,3)|0)+2|0]*y[9+x|0]}while(q<3)}while(B<3);Y_(n,d2(k.o1(14,k.o())," "),C,x5(a,k.n(1)),e,i,l,u,s,f+1|0);break;case"2":if(k.o()<8)continue n;for(var A=0,M=new Float64Array(6);A<6;){var j=A;M[j]=yt(k.n(2+j|0)),A=A+1|0}var T=M;l.t12(ie(t,T[0],T[1],T[2])),l.t12(le(t,T[0],T[1],T[2])),l.t12(ue(t,T[0],T[1],T[2])),l.t12(ie(t,T[3],T[4],T[5])),l.t12(le(t,T[3],T[4],T[5])),l.t12(ue(t,T[3],T[4],T[5])),u.u12(x5(a,k.n(1)));break;case"3":case"4":var R=k.n(0)==="3"?3:4;if(k.o()<(2+w(R,3)|0))continue n;for(var F=0,S=w(R,3),N=new Float64Array(S);F<S;){var G=F;N[G]=yt(k.n(2+G|0)),F=F+1|0}var U=N,z=x5(a,k.n(1)),X=0,K=R-2|0;if(X<K)do{var Y=X;X=X+1|0;for(var $=new Int32Array([0,Y+1|0,Y+2|0]),Z=0,J=$.length;Z<J;){var H=$[Z];Z=Z+1|0,e.t12(ie(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0])),e.t12(le(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0])),e.t12(ue(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0]))}}while(X<K);var Q=0,e1=R-2|0;if(Q<e1)do{var n1=Q;Q=Q+1|0,i.u12(z)}while(Q<e1);break;case"5":if(k.o()<14)continue n;for(var i1=0,L=new Float64Array(12);i1<12;){var s1=i1;L[s1]=yt(k.n(2+s1|0)),i1=i1+1|0}var t1=L,l1=0;if(l1<4)do{var h1=l1;l1=l1+1|0,s.t12(ie(t,t1[w(h1,3)],t1[w(h1,3)+1|0],t1[w(h1,3)+2|0])),s.t12(le(t,t1[w(h1,3)],t1[w(h1,3)+1|0],t1[w(h1,3)+2|0])),s.t12(ue(t,t1[w(h1,3)],t1[w(h1,3)+1|0],t1[w(h1,3)+2|0]))}while(l1<4);break}}}function ym(n,r,t){return Em(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function Em(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((w(t,3)+255|0)/4|0)<<16|((w(a,3)+255|0)/4|0)<<8|((w(e,3)+255|0)/4|0)}function Bm(n,r,t,a,e,i,l){var u=r[1]-r[0],s=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],d=s*c-f*h,g=f*_-u*c,k=u*h-s*_,p=d*d+g*g+k*k,m=Math.sqrt(p);if(m===0)return 6;d=d/m,g=g/m,k=k/m;var b=-.48*e+.36*i,y=-.8*l,C=(-.48*i-.36*e)*l,B=d*b+g*y+k*C;B<0&&(B=-B);var I=U1(B*8+.5);return I>8?8:I}function Cm(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,l=(r>>8&255)*e,u=(r&255)*e;return a&&(i=i*.42+255*.58,l=l*.42+255*.58,u=u*.42+255*.58),A5(n,i)<<16|A5(n,l)<<8|A5(n,u)}function A5(n,r){var t=U1(r+.5);return t<0?0:t>255?255:t}function Im(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function qm(n,r,t,a,e,i,l,u,s,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return D;var c=r[0],d=r[1],g=r[2],k=Math.min(c,d,g),p=U1(k),m=r[0],b=r[1],y=r[2],C=Math.max(m,b,y),B=U1(C)+1|0,I=t[0],q=t[1],x=t[2],A=Math.min(I,q,x),M=U1(A),j=t[0],T=t[1],R=t[2],F=Math.max(j,T,R),S=U1(F)+1|0;p<0&&(p=0),M<0&&(M=0),B>(e-1|0)&&(B=e-1|0),S>(i-1|0)&&(S=i-1|0);var N=M,G=S;if(N<=G)do{var U=N;N=N+1|0;var z=U+.5,X=p,K=B;if(X<=K)n:do{var Y=X;X=X+1|0;var $=Y+.5,Z=(r[2]-r[1])*(z-t[1])-(t[2]-t[1])*($-r[1]),J=(r[0]-r[2])*(z-t[2])-(t[0]-t[2])*($-r[2]),H=(r[1]-r[0])*(z-t[0])-(t[1]-t[0])*($-r[0]);if(h<0&&(Z=-Z,J=-J,H=-H),Z<0||J<0||H<0)continue n;var Q=Z+J+H;if(Q===0)continue n;var e1=(Z*a[0]+J*a[1]+H*a[2])/Q,n1=w(U,e)+Y|0;e1<l[n1]&&(l[n1]=e1,u[n1]=f,s[n1]=_)}while(Y!==K)}while(U!==G)}function Q_(n,r,t,a,e,i,l,u,s,f,_,h){var c=e-r,d=Math.abs(c),g=i-t,k=Math.abs(g),p=Math.max(d,k),m=U1(p*2)+1|0,b=0;if(b<=m)n:do{var y=b;b=b+1|0;var C=y/m,B=U1(r+(e-r)*C),I=U1(t+(i-t)*C);if(B<0||I<0||B>=u||I>=s)continue n;var q=a+(l-a)*C,x=w(I,u)+B|0;q<=f[x]+1.5&&(_[x]=h)}while(y!==m)}function Am(n,r,t,a){var e=x0(),i=new Pr,l=new Int8Array(r.length),u=0,s=r.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.s12_1>=256)_=xm(n,_,i),h=H0(e.t1(_));else{h=i.s12_1;var c=_,d=h;e.r2(c,d),i.u12(_)}l[f]=f4(h)}while(u<=s);return new de(t,a,i.a4(),l)}function xm(n,r,t){var a=t.n(0),e=2147483647,i=0,l=t.s12_1;if(i<l)do{var u=i;i=i+1|0;var s=t.n(u),f=(s>>16&255)-(r>>16&255)|0,_=(s>>8&255)-(r>>8&255)|0,h=(s&255)-(r&255)|0,c=(w(f,f)+w(_,_)|0)+w(h,h)|0;c<e&&(e=c,a=s)}while(i<l);return a}function A6(){this.p12_1=new Float64Array(256),this.q12_1=0}v(A6).t12=function(n){this.q12_1===this.p12_1.length&&(this.p12_1=cu(this.p12_1,w(this.q12_1,2)));var r=this.p12_1,t=this.q12_1;this.q12_1=t+1|0,r[t]=n},v(A6).a4=function(){return cu(this.p12_1,this.q12_1)};function Pr(){this.r12_1=new Int32Array(64),this.s12_1=0}v(Pr).u12=function(n){this.s12_1===this.r12_1.length&&(this.r12_1=Ba(this.r12_1,w(this.s12_1,2)));var r=this.r12_1,t=this.s12_1;this.s12_1=t+1|0,r[t]=n},v(Pr).n=function(n){return this.r12_1[n]},v(Pr).a4=function(){return Ba(this.r12_1,this.s12_1)};function Mm(){for(var n=x0(),r="",t=V(),a=Zn(C5.n11(),p4([10])).j();a.k();){var e=a.l();if(Jn(e,"0 FILE ")){var i=r;if(C1(i)>0){var l=r,u=t;n.r2(l,u)}var s=v8(e,7);r=a1(d4(B2(s)?s:o1())),t=V()}else S8(e)||t.i(e)}var f=r;if(C1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function Pm(){return ya(function(n){return I5(n)},1,0,0)}function ie(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function le(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function ue(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function x5(n,r){var t=G0(r),a=t??16;return a===16?n:a}function K3(n,r,t,a,e){return a*n+e*r*t}function $3(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function jr(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function Z_(n,r,t,a,e,i,l,u,s,f){var _=K3(e,i,l,u,f),h=$3(i,l,e,u,s,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function V_(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function jm(n,r,t,a,e,i,l){return function(u,s,f){return Z_(n,r,t,a,e,i,l,u,s,f),D}}function Sm(n,r,t,a,e,i,l,u){return function(s,f,_){return Z_(r,t,a,e,i,l,u,n.q11_1+n.t11_1[0]*s+n.t11_1[1]*f+n.t11_1[2]*_,n.r11_1+n.t11_1[3]*s+n.t11_1[4]*f+n.t11_1[5]*_,n.s11_1+n.t11_1[6]*s+n.t11_1[7]*f+n.t11_1[8]*_),D}}function Vt(){M5=this;var n=this;n.h12_1=r8(Mm),this.i12_1=x0(),this.j12_1=.8,this.k12_1=.6,this.l12_1=.8,this.m12_1=.6,this.n12_1=16777215,this.o12_1=14722342}v(Vt).v12=function(n,r,t,a,e,i){var l=a?-1:1,u=.8,s=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)V_(e,jm(f,_,h,c,u,l,s));else{var d=n.j();n:for(;d.k();){var g=d.l(),k=q5(this,g.o11_1),p;if(k==null)continue n;p=k;var m=p;V_(m.g12_1,Sm(g,f,_,h,c,u,l,s))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var b=12,y=r-b*2,C=_._v-f._v,B=y/Math.max(C,1),I=t-b*2,q=c._v-h._v,x=I/Math.max(q,1),A=Math.min(B,x),M=(r-(_._v-f._v)*A)/2-f._v*A,j=(t-(c._v-h._v)*A)/2-h._v*A,T=w(r,t),R=0,F=new Float64Array(T);R<T;)F[R]=17976931348623157e292,R=R+1|0;for(var S=F,N=0,G=new Int32Array(T);N<T;)G[N]=16777215,N=N+1|0;for(var U=G,z=0,X=new Int32Array(T);z<T;)X[z]=-1,z=z+1|0;for(var K=X,Y=new Float64Array(3),$=new Float64Array(3),Z=new Float64Array(3),J=new Float64Array(3),H=new Float64Array(3),Q=new Float64Array(3),e1=V(),n1=0,i1=n.j();i1.k();){var L=i1.l(),s1=n1;n1=s1+1|0;var t1=L0(s1);n:{var l1=q5(v2(),L.o11_1),h1;if(l1==null)break n;h1=l1;for(var v1=h1,k1=L.u11_1===0||L.u11_1===2,E1=v1.b12_1,f1=0,g1=0;f1<E1.length;){var B1=0;if(B1<3)do{var c1=B1;B1=B1+1|0;var p1=E1[f1+w(c1,3)|0],R1=E1[(f1+w(c1,3)|0)+1|0],w1=E1[(f1+w(c1,3)|0)+2|0];J[c1]=L.q11_1+L.t11_1[0]*p1+L.t11_1[1]*R1+L.t11_1[2]*w1,H[c1]=L.r11_1+L.t11_1[3]*p1+L.t11_1[4]*R1+L.t11_1[5]*w1,Q[c1]=L.s11_1+L.t11_1[6]*p1+L.t11_1[7]*R1+L.t11_1[8]*w1,Y[c1]=K3(u,l,s,J[c1],Q[c1])*A+M,$[c1]=$3(l,s,u,J[c1],H[c1],Q[c1])*A+j,Z[c1]=jr(s,l,u,J[c1],H[c1],Q[c1])}while(B1<3);var L1=v1.c12_1[g1],j1=ym(v2(),L1,L.p11_1),A1=Bm(v2(),J,H,Q,u,s,l);qm(v2(),Y,$,Z,r,t,S,U,K,Cm(v2(),j1,A1,k1),t1),f1=f1+9|0,g1=g1+1|0}var m1=Im(v2(),L.p11_1,k1),d1=v1.d12_1;for(f1=0;f1<d1.length;){v2();var _1=d1[f1],T1=d1[f1+1|0],Q1=d1[f1+2|0],i0=L.q11_1+L.t11_1[0]*_1+L.t11_1[1]*T1+L.t11_1[2]*Q1,a0=L.r11_1+L.t11_1[3]*_1+L.t11_1[4]*T1+L.t11_1[5]*Q1,n0=L.s11_1+L.t11_1[6]*_1+L.t11_1[7]*T1+L.t11_1[8]*Q1,V1=K3(u,l,s,i0,n0)*A+M,d0=$3(l,s,u,i0,a0,n0)*A+j,O1=jr(s,l,u,i0,a0,n0),e0=new s2(V1,d0,O1),H1=e0.qb(),J1=e0.rb(),l0=e0.tf();v2();var u0=d1[f1+3|0],s0=d1[f1+4|0],m0=d1[f1+5|0],M0=L.q11_1+L.t11_1[0]*u0+L.t11_1[1]*s0+L.t11_1[2]*m0,v0=L.r11_1+L.t11_1[3]*u0+L.t11_1[4]*s0+L.t11_1[5]*m0,W0=L.s11_1+L.t11_1[6]*u0+L.t11_1[7]*s0+L.t11_1[8]*m0,y0=K3(u,l,s,M0,W0)*A+M,g0=$3(l,s,u,M0,v0,W0)*A+j,w0=jr(s,l,u,M0,v0,W0),B0=new s2(y0,g0,w0),C0=B0.qb(),a2=B0.rb(),A2=B0.tf();Q_(v2(),H1,J1,l0,C0,a2,A2,r,t,S,U,m1),f1=f1+6|0}var h0=v1.f12_1;for(f1=0;f1<h0.length;){v2();var P0=h0[f1],U0=h0[f1+1|0],Q0=h0[f1+2|0],K0=L.q11_1+L.t11_1[0]*P0+L.t11_1[1]*U0+L.t11_1[2]*Q0,Z0=L.r11_1+L.t11_1[3]*P0+L.t11_1[4]*U0+L.t11_1[5]*Q0,F0=L.s11_1+L.t11_1[6]*P0+L.t11_1[7]*U0+L.t11_1[8]*Q0,f2=K3(u,l,s,K0,F0)*A+M,x2=$3(l,s,u,K0,Z0,F0)*A+j,i4=jr(s,l,u,K0,Z0,F0),O0=new s2(f2,x2,i4);v2();var o2=h0[f1+3|0],_2=h0[f1+4|0],M2=h0[f1+5|0],$0=L.q11_1+L.t11_1[0]*o2+L.t11_1[1]*_2+L.t11_1[2]*M2,U2=L.r11_1+L.t11_1[3]*o2+L.t11_1[4]*_2+L.t11_1[5]*M2,X2=L.s11_1+L.t11_1[6]*o2+L.t11_1[7]*_2+L.t11_1[8]*M2,P2=K3(u,l,s,$0,X2)*A+M,h2=$3(l,s,u,$0,U2,X2)*A+j,j2=jr(s,l,u,$0,U2,X2),c2=new s2(P2,h2,j2);v2();var l4=h0[f1+6|0],b2=h0[f1+7|0],V2=h0[f1+8|0],J0=L.q11_1+L.t11_1[0]*l4+L.t11_1[1]*b2+L.t11_1[2]*V2,H2=L.r11_1+L.t11_1[3]*l4+L.t11_1[4]*b2+L.t11_1[5]*V2,F2=L.s11_1+L.t11_1[6]*l4+L.t11_1[7]*b2+L.t11_1[8]*V2,nn=K3(u,l,s,J0,F2)*A+M,pn=$3(l,s,u,J0,H2,F2)*A+j,mn=jr(s,l,u,J0,H2,F2),rn=new s2(nn,pn,mn);v2();var W4=h0[f1+9|0],x4=h0[f1+10|0],k4=h0[f1+11|0],U4=L.q11_1+L.t11_1[0]*W4+L.t11_1[1]*x4+L.t11_1[2]*k4,O2=L.r11_1+L.t11_1[3]*W4+L.t11_1[4]*x4+L.t11_1[5]*k4,M4=L.s11_1+L.t11_1[6]*W4+L.t11_1[7]*x4+L.t11_1[8]*k4,Q6=K3(u,l,s,U4,M4)*A+M,fa=$3(l,s,u,U4,O2,M4)*A+j,Z6=jr(s,l,u,U4,O2,M4),Gr=new s2(Q6,fa,Z6),er=(c2.qf_1-O0.qf_1)*(rn.rf_1-O0.rf_1)-(c2.rf_1-O0.rf_1)*(rn.qf_1-O0.qf_1),V6=(c2.qf_1-O0.qf_1)*(Gr.rf_1-O0.rf_1)-(c2.rf_1-O0.rf_1)*(Gr.qf_1-O0.qf_1);er*V6>0&&Q_(v2(),O0.qf_1,O0.rf_1,O0.sf_1,c2.qf_1,c2.rf_1,c2.sf_1,r,t,S,U,m1),f1=f1+12|0}if(i&&L.u11_1===1&&L.v11_1>0){var k3=v1.g12_1,On=(k3[0]+k3[3])/2,ir=k3[1],Dn=(k3[2]+k3[5])/2;v2();var bn=L.q11_1+L.t11_1[0]*On+L.t11_1[1]*ir+L.t11_1[2]*Dn,Nn=L.r11_1+L.t11_1[3]*On+L.t11_1[4]*ir+L.t11_1[5]*Dn,p3=L.s11_1+L.t11_1[6]*On+L.t11_1[7]*ir+L.t11_1[8]*Dn,oa=K3(u,l,s,bn,p3)*A+M,xe=$3(l,s,u,bn,Nn,p3)*A+j,_a=jr(s,l,u,bn,Nn,p3),nt=new s2(oa,xe,_a),lr=nt.qb(),rt=nt.rb();lr>6&&rt>6&&lr<(r-6|0)&&rt<(t-6|0)&&e1.i(new K_(lr/r,rt/t,L.v11_1))}}}var Me=Kr(T),Wr=0;if(Wr<t)do{var ha=Wr;Wr=Wr+1|0;var ca=0;if(ca<r)n:do{var S7=ca;ca=ca+1|0;var tt=w(ha,r)+S7|0,at=K[tt];if(at<0||n.n(at).u11_1!==1)continue n;var da=!1;(S7===0||K[tt-1|0]!==at||S7===(r-1|0)||K[tt+1|0]!==at||ha===0||K[tt-r|0]!==at||ha===(t-1|0)||K[tt+r|0]!==at)&&(da=!0),da&&(Me[tt]=!0)}while(ca<r)}while(Wr<t);var wa=0;if(wa<T)do{var zn=wa;if(wa=wa+1|0,Me[zn]){U[zn]=14722342;var nc=zn%r|0;(nc+1|0)<r&&K[zn+1|0]!==K[zn]&&(U[zn+1|0]=14722342),(zn+r|0)<T&&K[zn+r|0]!==K[zn]&&(U[zn+r|0]=14722342)}}while(wa<T);return new $_(Am(this,U,r,t),e1)},v(Vt).w12=function(n,r,t,a,e,i,l){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,l===o?this.v12(n,r,t,a,e,i):l.v12.call(this,n,r,t,a,e,i)},v(Vt).x12=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=q5(this,a.o11_1),i;if(e==null)continue n;i=e;var l=i,u=0;if(u<8)do{var s=u;u=u+1|0;var f=(s&1)===0?l.g12_1[0]:l.g12_1[3],_=(s&2)===0?l.g12_1[1]:l.g12_1[4],h=(s&4)===0?l.g12_1[2]:l.g12_1[5],c=a.q11_1+a.t11_1[0]*f+a.t11_1[1]*_+a.t11_1[2]*h,d=a.r11_1+a.t11_1[3]*f+a.t11_1[4]*_+a.t11_1[5]*h,g=a.s11_1+a.t11_1[6]*f+a.t11_1[7]*_+a.t11_1[8]*h;c<r[0]&&(r[0]=c),d<r[1]&&(r[1]=d),g<r[2]&&(r[2]=g),c>r[3]&&(r[3]=c),d>r[4]&&(r[4]=d),g>r[5]&&(r[5]=g)}while(u<8)}return r},v(Vt).y12=function(n,r,t){for(var a=this.x12(n),e=t?-1:1,i=.8,l=.6,u=a[0],s=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var d=_[h];h=h+1|0;for(var g=new Float64Array([a[2],a[5]]),k=0,p=g.length;k<p;){var m=g[k];k=k+1|0;var b=-(-d*l+m*e*i)*.6;b>f&&(f=b,u=d,s=m)}}var y=r*20,C=u===a[0]?a[0]:a[3]-y,B=s===a[2]?a[2]:a[5]-y;return new Float64Array([C,a[1],B,C+y,a[4],B+y])};var M5;function v2(){return M5==null&&new Vt,M5}function p7(){P5=this;var n=this;n.z12_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.a13_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.b13_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.c13_1=[this.z12_1,this.a13_1,e,i]}v(p7).d13=function(n,r,t,a,e,i){var l=W().zk_1.t1(n.uo_1),u;l==null?u=null:u=l.oh_1<<16|l.ph_1<<8|l.qh_1;var s=u,f=s??1780276,_=Z1.j13(n.to_1);if(n.bp_1>=0)return new k7(_,f,w((w(2,n.vo_1)+1|0)-r|0,10),n.zo_1,w(t-(w(2,n.wo_1)+1|0)|0,10),this.c13_1[n.bp_1],a,e);var h=i?0:w(t-(w(2,n.wo_1)+n.yo_1|0)|0,10);return new k7(_,f,w((w(2,n.vo_1)+n.xo_1|0)-r|0,10),n.zo_1,h,n.dp_1?this.b13_1:n.cp_1||n.yo_1>n.xo_1?this.a13_1:this.z12_1,a,e)},v(p7).k13=function(n,r,t,a){var e=n.length>4?n[4]:86,i=W().zk_1.t1(e),l;i==null?l=null:l=i.oh_1<<16|i.ph_1<<8|i.qh_1;var u=l,s=u??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var d=n[0];d<(n[0]+n[2]|0);)h.i(new k7(_,s,w(w(2,d+(f/2|0)|0)-r|0,10),8,w(t-w(2,c+(f/2|0)|0)|0,10),this.z12_1,a)),d=d+f|0;c=c+f|0}return h};var P5;function J3(){return P5==null&&new p7,P5}function S0(n,r){var t=I0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+on(i.toString(),2,48)}function se(n,r,t){n.m13_1.s6(j5(n,r,16)).t6(32).s6(j5(n,r,8)).t6(32).s6(j5(n,r,0)).t6(32).s6(t).t6(10)}function j5(n,r,t){return S0(n,(r>>t&255)/255)}function m7(n,r,t,a,e,i,l){n.m13_1.s6(S0(n,r)).t6(32).s6(S0(n,t)).t6(32).s6(S0(n,a)).t6(32).s6(S0(n,e)).t6(32).s6(S0(n,i)).t6(32).s6(S0(n,l)).s6(" c ")}function gn(n){this.l13_1=n,this.m13_1=kr(16384),this.n13_1=V()}v(gn).o13=function(n,r,t,a,e){var i=this.n13_1,l;n:{for(var u=0,s=i.j();s.k();){var f=s.l();if(f===n){l=u;break n}u=u+1|0}l=-1}var _=l;_<0&&(this.n13_1.i(n),_=this.n13_1.o()-1|0),this.p13("P"+(_+1|0),r,t,a,e)},v(gn).q13=function(n,r,t,a,e){se(this,e,"rg"),this.m13_1.s6(S0(this,n)).t6(32).s6(S0(this,this.l13_1-r-a)).t6(32).s6(S0(this,t)).t6(32).s6(S0(this,a)).s6(` re f
`)},v(gn).r13=function(n,r,t,a,e,i){se(this,e,"RG"),this.m13_1.s6(S0(this,i)).s6(" w ").s6(S0(this,n)).t6(32).s6(S0(this,this.l13_1-r-a)).t6(32).s6(S0(this,t)).t6(32).s6(S0(this,a)).s6(` re S
`)},v(gn).s13=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.r13(n,r,t,a,e,i),u=D):u=l.r13.call(this,n,r,t,a,e,i),u},v(gn).t13=function(n,r,t,a,e,i){se(this,e,"RG"),this.m13_1.s6(S0(this,i)).s6(" w ").s6(S0(this,n)).t6(32).s6(S0(this,this.l13_1-r)).s6(" m ").s6(S0(this,t)).t6(32).s6(S0(this,this.l13_1-a)).s6(` l S
`)},v(gn).u13=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.t13(n,r,t,a,e,i),u=D):u=l.t13.call(this,n,r,t,a,e,i),u},v(gn).v13=function(n,r,t,a){var e=t*.5523,i=this.l13_1-r;se(this,a,"rg"),this.m13_1.s6(S0(this,n+t)).t6(32).s6(S0(this,i)).s6(" m "),m7(this,n+t,i+e,n+e,i+t,n,i+t),m7(this,n-e,i+t,n-t,i+e,n-t,i),m7(this,n-t,i-e,n-e,i-t,n,i-t),m7(this,n+e,i-t,n+t,i-e,n+t,i),this.m13_1.s6(`h f
`)},v(gn).w13=function(n,r,t,a,e,i,l,u){var s=t;if(u>0&&na().y13(s,a,i)>u){n:for(;;){var f,_=s;if(C1(_)>0?f=na().y13(s+"...",a,i)>u:f=!1,!f)break n;s=zc(s,1)}var h=s;s=a1(Ck(B2(h)?h:o1()))+"..."}var c=l?n-na().y13(s,a,i)/2:n;se(this,e,"rg"),this.m13_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(S0(this,a)).s6(" Tf ").s6(S0(this,c)).t6(32).s6(S0(this,this.l13_1-r)).s6(" Td <").s6(na().z13(s)).s6(`> Tj ET
`)},v(gn).a14=function(n,r,t,a,e,i,l,u,s){e=e===o?1119e3:e,i=i===o?!1:i,l=l===o?!1:l,u=u===o?0:u;var f;return s===o?(this.w13(n,r,t,a,e,i,l,u),f=D):f=s.w13.call(this,n,r,t,a,e,i,l,u),f},v(gn).p13=function(n,r,t,a,e){this.m13_1.s6("q ").s6(S0(this,a)).s6(" 0 0 ").s6(S0(this,e)).t6(32).s6(S0(this,r)).t6(32).s6(S0(this,this.l13_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function b7(){S5=this;var n=this;n.x13_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}v(b7).y13=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var l=I1(n,e);e=e+1|0;var u=a,s=this.x13_1,f=S2(l)-32|0,_;0<=f&&f<=(s.length-1|0)?_=s[f]:_=600,a=u+_|0}return a/1e3*r*(t?1.07:1)},v(b7).z13=function(n){for(var r=w(n.length,2),t=kr(r),a=0,e=n.length;a<e;){var i=I1(n,a);a=a+1|0;var l,u,s=S2(i);if(32<=s&&s<=126)u=!0;else{var f=S2(i);u=160<=f?f<=255:!1}u?l=S2(i):i===8211?l=150:i===8212?l=151:i===8226?l=149:l=63;var _=l;t.s6(on(t6(_,16),2,48))}return t.toString()};var S5;function na(){return S5==null&&new b7,S5}function x6(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function R5(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function ve(n,r){var t=I0(r*100);return"$"+(t/100|0)+"."+on((t%100|0).toString(),2,48)}function y7(n){this.b14_1=n,this.c14_1=V()}v(y7).d14=function(){var n=new gn(792);return this.c14_1.i(n),n};function Rm(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function ra(){this.e14_1=x0()}v(ra).f14=function(n,r){var t=this.e14_1,a=E(n,r),e=t.t1(a),i;if(e==null){var l=new A0(n,r,0,0,n.mj_1,n.nj_1,0,0),u=v2().w12(Q2(J3().d13(l,n.mj_1,n.nj_1,3,0,!1)),180,130).z11_1;t.r2(a,u),i=u}else i=e;return i};function nh(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return o0();var e=a,i=Wn(P4(0,t),e),l=V(),u=i.v_1,s=i.w_1,f=i.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=_,c=Wn(P4(0,r),e),d=S1(D1(c,10)),g=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&g<=k||p<0&&k<=g)do{var m=g;g=g+p|0;var b=m,y=new Int32Array([b,h,e,e,86]);d.i(y)}while(m!==k);var C=d;Y4(l,C)}while(_!==s);return l}function L5(n,r,t,a,e,i){i=i===o?7.5:i,r.v13(t,a,i+1.2,16777215),r.v13(t,a,i,1976635),r.a14(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function rh(n,r,t,a,e,i,l,u,s,f,_,h,c,d){_=_===o?null:_,c=c===o?!1:c,d=d===o?new ra:d;for(var g=V(),k=t.j();k.k();){var p=k.l();p.ap_1===a&&g.i(p)}for(var m=g,b=S1(D1(m,10)),y=m.j();y.k();){var C=y.l(),B=C.zo_1;b.i(B)}var I=ur(b),q=a===4?sr(I):bc(I),x;if(e)x=Q2(m);else{for(var A=S1(D1(q,10)),M=q.j();M.k();){for(var j=M.l(),T=V(),R=m.j();R.k();){var F=R.l();F.zo_1===j&&T.i(F)}A.i(T)}x=A}for(var S=x,N=V(),G=t.j();G.k();){var U=G.l();U.ap_1<a&&N.i(U)}var z=D7(N),X=_??0,K;if(c){var Y;n:{var $;if(O(t,z1)?$=t.m():$=!1,$){Y=!1;break n}for(var Z=t.j();Z.k();){var J=Z.l();if(J.ap_1===1&&J.zo_1===0){Y=!0;break n}}Y=!1}K=Y}else K=!1;var H=K,Q=u.m()&&H?nh(n,i,l):u,e1;if(H&&a===1&&_!=null?e1=!Q.m():e1=!1,e1){var n1=r.d14();n1.a14(40,52,"Step "+X+": Lay the baseplates on the back ring",17,o,!0,o,532),n1.a14(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var i1=S1(D1(z,10)),L=z.j();L.k();){var s1=L.l(),t1=J3().d13(s1,i,l,0,0,!1);i1.i(t1)}for(var l1=i1,h1=V(),v1=Q.j();v1.k();){var k1=v1.l(),E1=J3().k13(k1,i,l,1);Y4(h1,E1)}for(var f1=K2(l1,h1),g1=j0(),B1=Q.j();B1.k();){var c1=B1.l(),p1=c1[2]===48?"48 x 48 baseplate":c1[2]===32?"32 x 32 baseplate":"16 x 16 plate",R1=g1.t1(p1),w1=(R1??0)+1|0;g1.r2(p1,w1)}var L1=g1.w1();n1.a14(40,96,d2(L1,"   ",o,o,o,o,Um),11,o,!0),th(n,n1,f1,112,!1,null),n1.a14(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),X=X+1|0}for(var j1=0,A1=S.j();A1.k();){var m1=A1.l(),d1=j1;j1=d1+1|0;var _1=L0(d1),T1=r.d14(),Q1=s;if(_!=null&&(Q1=f8(s,"Step "+_,"Step "+X)),S.o()>1){var i0=Q1;Q1=i0+(a===2?" (course "+(_1+1|0)+" of "+S.o()+")":a===3?"":" (part "+(_1+1|0)+" of "+S.o()+")")}T1.a14(40,52,Q1,17,o,!0,o,532);var a0=f;S.o()>1&&_1>0&&a===2&&(a0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),T1.a14(40,70,a0,9.5,4937059,o,o,532);var n0=T5(kn(),m1);if(e){var V1=14*((n0.o()+1|0)/2|0)+40,d0=ih(kn(),T1,t,m1,z,i,l,u,40,96,532,696-V1-60,h),O1=d0+24;T1.a14(40,O1,"Parts for this step",10.5,o,!0),O1=O1+16;for(var e0=0,H1=n0.j();H1.k();){var J1=H1.l(),l0=e0;e0=l0+1|0;var u0=L0(l0),s0=40+(u0%2|0)*(532/2),m0=O1+w(u0/2|0,14),M0=h.t1(E(J1.g14_1,J1.h14_1.eh_1));T1.a14(s0,m0,""+(M0??0),9.5,o,!0),T1.q13(s0+20,m0-9,15,11,x6(kn(),J1.h14_1)),T1.s13(s0+20,m0-9,15,11,13751771),T1.a14(s0+40,m0,"x"+J1.i14_1+"  "+J1.g14_1.jj_1+" "+J1.g14_1.kj_1+", "+k2().ur(J1.h14_1),8.5,o,o,o,532/2-46)}T1.a14(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059)}else{var v0=6,W0=532/v0,y0=((n0.o()+v0|0)-1|0)/v0|0,g0=84,w0=y0*70+8;T1.q13(40,g0,532,w0,15987958);for(var B0=0,C0=n0.j();C0.k();){var a2=C0.l(),A2=B0;B0=A2+1|0;var h0=L0(A2),P0=40+(h0%v0|0)*W0,U0=g0+6+(h0/v0|0)*70;T1.o13(d.f14(a2.g14_1,a2.h14_1.eh_1),P0+(W0-66)/2,U0,66,48);var Q0=kn(),K0=P0+12,Z0=U0+9,F0=h.t1(E(a2.g14_1,a2.h14_1.eh_1));L5(Q0,T1,K0,Z0,F0??0),T1.a14(P0+W0/2,U0+62,""+a2.i14_1+"x",11,o,!0,!0)}var f2;if(a===4)f2=!0;else{var x2;!c&&a<=1?x2=!u.m():x2=!1,f2=x2}var i4=f2,O0=H?a>=1:!0,o2;if(O0){for(var _2=V(),M2=Q.j();M2.k();){var $0=M2.l(),U2=J3().k13($0,i,l,2);Y4(_2,U2)}o2=_2}else o2=o0();for(var X2=o2,P2=S1(D1(z,10)),h2=z.j();h2.k();){var j2=h2.l(),c2=J3().d13(j2,i,l,0,0,!1);P2.i(c2)}for(var l4=K2(X2,P2),b2=S1(D1(m1,10)),V2=m1.j();V2.k();){var J0=V2.l(),H2=J3(),F2=h.t1(E(J0.to_1,J0.uo_1)),nn=H2.d13(J0,i,l,1,F2??0,!1);b2.i(nn)}for(var pn=K2(l4,b2),mn=kn(),rn=g0+w0+10,W4=S1(D1(m1,10)),x4=m1.j();x4.k();){var k4=x4.l(),U4=J3().d13(k4,i,l,1,0,!1);W4.i(U4)}th(mn,T1,pn,rn,i4,W4),T1.a14(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059)}Y4(z,m1),X=X+1|0}return X}function th(n,r,t,a,e,i){var l=736-a,u=l*.52,s=l-u-8,f=532,_=v2().w12(t,U1(f*2.4),U1(u*2.4),e);r.o13(_.z11_1,40,a,f,u);var h;if(i==null)h=null;else{var c=v2().x12(i),d;c[3]-c[0]<=400&&c[5]-c[2]<=400?d=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):d=null,h=d}var g=h,k=g??v2().y12(t,8,e),p=a+u+8,m=v2().v12(t,U1(f*2),U1(s*2),e,k,!0);r.s13(40,p,f,s,13751771),r.o13(m.z11_1,40,p,f,s);for(var b=m.a12_1.j();b.k();){var y=b.l();L5(n,r,40+y.w11_1*f,p+y.x11_1*s,y.y11_1,6.5)}}function ah(n,r,t){this.g14_1=n,this.h14_1=r,this.i14_1=t}function T5(n,r){for(var t=j0(),a=r.j();a.k();){var e=a.l(),i=E(e.to_1,e.uo_1),l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}for(var s=t.w1(),f=S1(D1(s,10)),_=s.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=W().zk_1.t1(c.ac_1),k=new ah(c.zb_1,g??W().al_1,d);f.i(k)}var p=Xm,m=new M6(p);return R0(f,m)}function eh(n,r){for(var t=T5(n,r),a=S1(D1(t,10)),e=0,i=t.j();i.k();){var l=i.l(),u=e;e=u+1|0;var s=L0(u),f=E(E(l.g14_1,l.h14_1.eh_1),s+1|0);a.i(f)}return Us(a)}function Lm(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function ih(n,r,t,a,e,i,l,u,s,f,_,h,c){for(var d=0,g=0,k=i-1|0,p=l-1|0,m=t.j();m.k();)for(var b=m.l(),y=$1().j14(b).j();y.k();){var C=y.l(),B=C.qb(),I=C.rb(),q=d;d=Math.min(q,B);var x=g;g=Math.min(x,I);var A=k;k=Math.max(A,B);var M=p;p=Math.max(M,I)}var j=(k-d|0)+1|0,T=(p-g|0)+1|0,R=_/j,F=h/T,S=Math.min(R,F),N=s+(_-S*j)/2-d*S,G=f-g*S;r.q13(N,G,i*S,l*S,15987958);for(var U=u.j();U.k();){var z=U.l();r.r13(N+z[0]*S,G+z[1]*S,z[2]*S,z[3]*S,10265519,.6)}r.r13(N,G,i*S,l*S,4937059,.6);var X=e.j();n:for(;X.k();){var K=X.l(),Y=W().zk_1.t1(K.uo_1),$;if(Y==null)continue n;$=Y;for(var Z=$,J=$1().j14(K).j();J.k();){var H=J.l(),Q=H.qb(),e1=H.rb();r.q13(N+Q*S,G+e1*S,S+.2,S+.2,Lm(n,Z))}}var n1=S*.75,i1=Math.min(10,n1),L=a.j();n:for(;L.k();){var s1=L.l(),t1=W().zk_1.t1(s1.uo_1),l1;if(t1==null)continue n;l1=t1;for(var h1=l1,v1=$1().j14(s1),k1=v1.j();k1.k();){var E1=k1.l(),f1=E1.qb(),g1=E1.rb();r.q13(N+f1*S,G+g1*S,S+.2,S+.2,x6(n,h1))}if(s1.bp_1<0){if(r.r13(N+s1.vo_1*S,G+s1.wo_1*S,s1.xo_1*S,s1.yo_1*S,1119e3,.8),i1>=3){var B1=N+(s1.vo_1+s1.xo_1/2)*S,c1=G+(s1.wo_1+s1.yo_1/2)*S+i1*.36,p1=c.t1(E(s1.to_1,s1.uo_1));r.a14(B1,c1,""+(p1??0),i1,R5(n,h1),!0,!0)}}else{for(var R1=v1.j();R1.k();){var w1=R1.l(),L1=w1.qb(),j1=w1.rb();r.r13(N+L1*S,G+j1*S,S,S,1119e3,.8)}if(i1>=3){var A1=N+(s1.vo_1+.5)*S,m1=G+(s1.wo_1+.5)*S+i1*.36,d1=c.t1(E(s1.to_1,s1.uo_1));r.a14(A1,m1,""+(d1??0),i1,R5(n,h1),!0,!0)}}}return G+(p+1|0)*S}function Tm(n,r,t){for(var a=0,e=r.c14_1.j();e.k();){var i=e.l(),l=a;a=l+1|0;var u=L0(l);u>0&&(i.u13(40,758,572,758,13751771),i.a14(40,770,t,8,4937059,o,o,360),i.a14(512,770,"Page "+(u+1|0)+" of "+r.c14_1.o(),8,4937059))}}function Fm(n,r,t,a){r.q13(0,0,612,96,1976635),r.a14(40,46,t,24,16777215,!0,o,532),r.a14(40,72,"Building instructions",12,13358561);var e=Om(n,a),i=532,l=470,u=l*e,s=Math.min(i,u),f=s/e,_=(612-s)/2;r.p13("Im1",_,120,s,f),r.s13(_,120,s,f,13751771);for(var h=120+f+34,c=Km,d=Lg([E("Size",""+a.mi_1+" x "+a.ni_1+" studs ("+c(a.mi_1)+" x "+c(a.ni_1)+" cm)"),n.q14_1()?E("Build level",a4.oy(a).wx_1):null,E("Pieces",""+a.vi_1.rk_1),E("Lots",""+a.vi_1.sk_1),E("Style",a.li_1.xj_1.cs_1),E("Backing",a.li_1.yj_1.xn_1),E("Estimated cost",ve(n,a.vi_1.kk_1)+" Pick a Brick, "+ve(n,a.vi_1.lk_1)+" BrickLink")]),g=0,k=d.j();k.k();){var p=k.l(),m=g;g=m+1|0;var b=L0(m),y=p.qb(),C=p.rb(),B=h+w(b,17);r.a14(40,B,y,10,4937059),r.a14(132,B,C,10,o,!0,o,440)}r.a14(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function Om(n,r){var t=z5.r14(r);return t.zb_1/t.ac_1}function Dm(n,r,t){for(var a=$m,e=Jm,i=R0(t.ui_1,Oa([a,e,Ym(t)])),l=36,u=0,s=Al(i,l).j();s.k();){var f=s.l(),_=u;u=_+1|0;var h=L0(_),c=r.d14();c.a14(40,52,h===0?"Parts list":"Parts list (continued)",18,o,!0),c.a14(40,70,""+t.vi_1.rk_1+" pieces in "+t.vi_1.sk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var d=new Float64Array([40,70,102,144,302,440,472,506]),g=f0(["","No.","Qty","Part","Color","BL","LD","Est."]),k=92,p=0,m=g.j();m.k();){var b=m.l(),y=p;p=y+1|0;var C=L0(y);c.a14(d[C],k,b,8.5,4937059,!0)}c.u13(40,k+5,572,k+5,13751771),k=k+19;for(var B=f.j();B.k();){var I=B.l();c.q13(40,k-10,18,13,x6(kn(),I.qg_1)),c.s13(40,k-10,18,13,13751771),c.a14(d[1],k,I.pg_1.rj_1?"-":I.yg_1.toString(),9,o,!0),c.a14(d[2],k,"x"+I.rg_1,9),c.a14(d[3],k,k0().jp(I.pg_1,t.li_1)+" "+k0().ip(I.pg_1,t.li_1),9,o,o,o,152),c.a14(d[4],k,k2().ur(I.qg_1),9,o,o,o,132),c.a14(d[5],k,I.qg_1.eh_1.toString(),9),c.a14(d[6],k,k2().s14(I.qg_1.eh_1).toString(),9),c.a14(d[7],k,ve(kn(),I.wg_1),9),k=k+17.5}}}function lh(n,r,t,a,e,i,l){this.t14_1=n,this.u14_1=r,this.v14_1=t,this.w14_1=a,this.x14_1=e,this.y14_1=i,this.z14_1=l}function Nm(n,r){for(var t=V(),a={_v:V()},e=r.ti_1.j();e.k();){var i=e.l(),l;a._v.m()?l=!1:l=n4(a._v).zp_1!==i.zp_1||i.aq_1,l&&F5(a,t),a._v.i(i),i.aq_1&&F5(a,t)}return F5(a,t),t}function zm(n,r,t){r.a14(40,52,"Section map",18,o,!0),r.a14(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.mi_1,l=e/t.ni_1,u=Math.min(i,l),s=(612-u*t.mi_1)/2,f=92,_=Qm,h=0,c=t.ni_1;if(h<c)do{var d=h;h=h+1|0;for(var g=0;g<t.mi_1;){var k=t.oi_1[w(d,t.mi_1)+g|0],p=t.yi_1,m=(p==null?null:p[w(d,t.mi_1)+g|0])===!0,b=1;n:for(;;){var y;if((g+b|0)<t.mi_1&&t.oi_1[(w(d,t.mi_1)+g|0)+b|0]===k){var C=t.yi_1;y=(C==null?null:C[(w(d,t.mi_1)+g|0)+b|0])===!0===m}else y=!1;if(!y)break n;b=b+1|0}if(!m){var B=W().zk_1.t1(k);B==null||r.q13(s+g*u,f+d*u,b*u+.2,u+.2,_(B))}g=g+b|0}}while(h<c);var I=(t.mi_1+15|0)/16|0,q=(t.ni_1+15|0)/16|0,x=0;if(x<q)do{var A=x;x=x+1|0;var M=0;if(M<I)do{var j=M;M=M+1|0;var T=w(j,16),R=w(A,16),F=t.mi_1-T|0,S=Math.min(16,F),N=t.ni_1-R|0,G=Math.min(16,N);r.r13(s+T*u,f+R*u,S*u,G*u,1119e3,1.2);var U=Math.min(S,G)*u*.34,z=Math.min(22,U),X=s+(T+S/2)*u,K=f+(R+G/2)*u;r.v13(X,K,z*.9,16777215),r.a14(X,K+z*.36,$2(Sl(65,A))+(j+1|0),z,o,!0,!0)}while(M<I)}while(x<q)}function Gm(n,r,t,a){r.a14(40,52,a.t14_1,17,o,!0,o,532),r.a14(40,70,a.u14_1,9.5,4937059,o,o,532);var e=92,i=e/t.mi_1,l=64/t.ni_1,u=Math.min(i,l),s=572-t.mi_1*u;r.q13(s,84,t.mi_1*u,t.ni_1*u,15067115),r.q13(s+a.w14_1*u,84+a.x14_1*u,a.y14_1*u,a.z14_1*u,14034984),r.s13(s,84,t.mi_1*u,t.ni_1*u,4937059),r.a14(40,96,"Columns "+(a.w14_1+1|0)+"-"+(a.w14_1+a.y14_1|0)+", rows "+(a.x14_1+1|0)+"-"+(a.x14_1+a.z14_1|0),9.5,o,!0);for(var f=160,_=a.v14_1,h=V(),c=_.j();c.k();){var d=c.l(),g=d.dq_1;Y4(h,g)}for(var k=j0(),p=h.j();p.k();){var m=p.l(),b=E(m.pg_1,m.qg_1.eh_1),y=k.t1(b),C;if(y==null){var B=V();k.r2(b,B),C=B}else C=y;var I=C;I.i(m)}var q=k.o(),x=14*((q+1|0)/2|0)+30,A=Math.min(350,x),M=792-f-A-62,j=512/a.y14_1,T=M/a.z14_1,R=Math.min(j,T),F=(612-R*a.y14_1)/2+8,S=f,N;if(n4(a.v14_1).aq_1)N=o0();else{for(var G=a.v14_1,U=V(),z=G.j();z.k();){var X=z.l(),K=X.bq_1;Y4(U,K)}N=U}var Y=N;if(n4(a.v14_1).aq_1){r.q13(F,S,a.y14_1*R,a.z14_1*R,2830394);for(var $=t.qi_1.j();$.k();){var Z=$.l();r.r13(F+Z.io_1*R,S+Z.jo_1*R,Z.ko_1*R,Z.lo_1*R,16777215,1.2)}for(var J=t.ri_1.j();J.k();){var H=J.l(),Q=F+H.hu_1*R,e1=S+H.iu_1*R,n1=R*.32,i1=Math.max(2.5,n1);r.v13(Q,e1,i1,16765952)}}else r.q13(F,S,a.y14_1*R,a.z14_1*R,15987958);var L=Hr(R*.46,4,12),s1=Y.j();n:for(;s1.k();){var t1=s1.l(),l1=F+(t1.io_1-a.w14_1|0)*R,h1=S+(t1.jo_1-a.x14_1|0)*R,v1=t1.ko_1*R,k1=t1.lo_1*R;if(k0().a15(t1.go_1,t.li_1)){var E1=l1+v1/2,f1=h1+k1/2,g1=Math.min(v1,k1);r.v13(E1,f1,g1*.47,x6(n,t1.ho_1))}else r.q13(l1+.4,h1+.4,v1-.8,k1-.8,x6(n,t1.ho_1));var B1=t.wi_1.t1(t1.ho_1.eh_1),c1;if(B1==null)continue n;c1=B1;var p1=c1,R1=0,w1=t1.lo_1;if(R1<w1)do{var L1=R1;R1=R1+1|0;var j1=0,A1=t1.ko_1;if(j1<A1)do{var m1=j1;j1=j1+1|0,r.a14(l1+(m1+.5)*R,h1+(L1+.5)*R+L*.36,p1.toString(),L,R5(n,t1.ho_1),!0,!0)}while(j1<A1)}while(R1<w1)}var d1=0,_1=a.y14_1;if(d1<=_1)do{var T1=d1;d1=d1+1|0,r.t13(F+T1*R,S,F+T1*R,S+a.z14_1*R,((a.w14_1+T1|0)%4|0)===0?4937059:13751771,((a.w14_1+T1|0)%4|0)===0?.7:.25)}while(T1!==_1);var Q1=0,i0=a.z14_1;if(Q1<=i0)do{var a0=Q1;Q1=Q1+1|0,r.t13(F,S+a0*R,F+a.y14_1*R,S+a0*R,((a.x14_1+a0|0)%4|0)===0?4937059:13751771,((a.x14_1+a0|0)%4|0)===0?.7:.25)}while(a0!==i0);var n0=R*.6,V1=Math.min(7.5,n0),d0=R<11?4:1,O1=0,e0=a.y14_1;if(O1<e0)do{var H1=O1;O1=O1+1|0,(H1===0||(((a.w14_1+H1|0)+1|0)%d0|0)===0)&&r.a14(F+(H1+.5)*R,S-4,""+((a.w14_1+H1|0)+1|0),V1,4937059,o,!0)}while(O1<e0);var J1=0,l0=a.z14_1;if(J1<l0)do{var u0=J1;J1=J1+1|0,(u0===0||(((a.x14_1+u0|0)+1|0)%d0|0)===0)&&r.a14(F-4-na().y13(""+((a.x14_1+u0|0)+1|0),V1,!1),S+(u0+.5)*R+V1*.36,""+((a.x14_1+u0|0)+1|0),V1,4937059)}while(J1<l0);var s0=S+a.z14_1*R+24;r.a14(40,s0,"Parts for this section",10.5,o,!0),s0=s0+16;for(var m0=a.v14_1,M0=V(),v0=m0.j();v0.k();){var W0=v0.l(),y0=W0.dq_1;Y4(M0,y0)}for(var g0=j0(),w0=M0.j();w0.k();){var B0=w0.l(),C0=E(B0.pg_1,B0.qg_1.eh_1),a2=g0.t1(C0),A2;if(a2==null){var h0=V();g0.r2(C0,h0),A2=h0}else A2=a2;var P0=A2;P0.i(B0)}for(var U0=g0.v1(),Q0=S1(D1(U0,10)),K0=U0.j();K0.k();){for(var Z0=K0.l(),F0=n4(Z0),f2=0,x2=Z0.j();x2.k();){var i4=x2.l(),O0=f2;f2=O0+i4.rg_1|0}var o2=f2,_2=E(F0,o2);Q0.i(_2)}for(var M2=Zm,$0=new P6(M2),U2=R0(Q0,$0),X2=w(c0(U1((746-s0)/14),1),2),P2=0,h2=yn(U2,X2).j();h2.k();){var j2=h2.l(),c2=P2;P2=c2+1|0;var l4=L0(c2),b2=j2.qb(),V2=j2.rb(),J0=40+(l4%2|0)*(532/2),H2=s0+w(l4/2|0,14);r.q13(J0,H2-9,15,11,x6(kn(),b2.qg_1)),r.s13(J0,H2-9,15,11,13751771);var F2=b2.pg_1.rj_1?"":"#"+b2.yg_1+" ";r.a14(J0+20,H2,F2+" x"+V2+"  "+k0().ps(b2.pg_1,t.li_1)+", "+k2().ur(b2.qg_1)+" (BL "+b2.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}U2.o()>X2&&r.a14(40,750,"+"+(U2.o()-X2|0)+" more lots: see the parts list.",8,4937059)}function uh(n,r,t,a){var e=new G2(262144),i=V();e.iv(`%PDF-1.4
`);var l=37,u=S2(l);e.cv(u);for(var s=new Int32Array([226,227,207,211]),f=0,_=s.length;f<_;){var h=s[f];f=f+1|0,e.cv(h)}var c=10,d=S2(c);e.cv(d);var g=7,k=zs(t),p=d2(k," ",o,o,o,o,Vm(g));Y3(i,e,nb(e)),Y3(i,e,rb(e,t,p)),Y3(i,e,tb(e)),Y3(i,e,ab(e)),Y3(i,e,eb(a,e)),Y3(i,e,ib(e,r));for(var m=V(),b=t.j();b.k();)for(var y=b.l(),C=y.n13_1.j();C.k();){var B=C.l(),I;n:{var q;if(O(m,z1)?q=m.m():q=!1,q){I=!0;break n}for(var x=m.j();x.k();){var A=x.l();if(A===B){I=!1;break n}}I=!0}I&&m.i(B)}for(var M=g+w(t.o(),2)|0,j=0,T=t.j();T.k();){var R=T.l(),F=j;j=F+1|0;for(var S=L0(F),N=(g+w(S,2)|0)+1|0,G=R.n13_1,U=S1(D1(G,10)),z=0,X=G.j();X.k();){var K=X.l(),Y=z;z=Y+1|0;var $=L0(Y)+1|0,Z;n:{for(var J=0,H=m.j();H.k();){var Q=H.l();if(Q===K){Z=J;break n}J=J+1|0}Z=-1}var e1=" /P"+$+" "+(M+Z|0)+" 0 R";U.i(e1)}var n1=d2(U,"");Y3(i,e,lb(e,N,n1)),Y3(i,e,ub(R,e))}for(var i1=m.j();i1.k();){var L=i1.l();Y3(i,e,sb(L,e))}var s1=e.bv_1;e.iv(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var t1=i.j();t1.k();){var l1=t1.l();e.iv(on(l1.toString(),10,48)+` 00000 n 
`)}return e.iv(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+s1+`
%%EOF
`),e.jv()}function M6(n){this.b15_1=n}v(M6).ha=function(n,r){return this.b15_1(n,r)},v(M6).compare=function(n,r){return this.ha(n,r)},v(M6).h2=function(){return this.b15_1},v(M6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(M6).hashCode=function(){return M1(this.h2())};function P6(n){this.c15_1=n}v(P6).ha=function(n,r){return this.c15_1(n,r)},v(P6).compare=function(n,r){return this.ha(n,r)},v(P6).h2=function(){return this.c15_1},v(P6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(P6).hashCode=function(){return M1(this.h2())};function Wm(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function Um(n){return""+n.q1()+" x "+n.p1()}function Xm(n,r){var t=n.g14_1.y1_1,a=r.g14_1.y1_1;return _0(t,a)}function Hm(){return!0}function Km(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function $m(n){return n.pg_1.rj_1}function Jm(n){return n.yg_1}function Ym(n){return function(r){return k0().jp(r.pg_1,n.li_1)}}function F5(n,r){if(n._v.m())return D;var t=n4(n._v).fq_1,a=n4(n._v).wp_1,e=F7(n._v).wp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,l=i+": "+n4(n._v).zp_1,u=n4(n._v).yp_1,s;n._v.o()===1?s=u:s=null;var f=s;r.i(new lh(l,f??"Place one color group at a time, in the order listed.",n._v,t.qu_1,t.ru_1,t.su_1,t.tu_1)),n._v=V()}function Qm(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function Zm(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return _0(t,a)}function Y3(n,r,t){n.i(r.bv_1),r.iv(""+n.o()+` 0 obj
`),t(),r.iv(`
endobj
`)}function O5(n,r,t){var a=y6().bw(t);n.iv("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.hv(a),n.iv(`
endstream`)}function Vm(n){return function(r){return""+(n+w(r,2)|0)+" 0 R"}}function nb(n){return function(){return n.iv("<< /Type /Catalog /Pages 2 0 R >>"),D}}function rb(n,r,t){return function(){return n.iv("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),D}}function tb(n){return function(){return n.iv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),D}}function ab(n){return function(){return n.iv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),D}}function eb(n,r){return function(){for(var t=w(n.f15_1.length,6),a=kr(t),e=n.f15_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(on(t6(u&16777215,16),6,48))}var s=a.toString();return O5(r,"/Type /XObject /Subtype /Image /Width "+n.d15_1+" /Height "+n.e15_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.f15_1.length-1|0)+" <"+s+">]",n.g15_1),D}}function ib(n,r){return function(){for(var t=r,a=S1(C1(t)),e=0;e<C1(t);){var i=D2(t,e);e=e+1|0;var l=S2(i),u=on(t6(l,16),4,48);a.i(u)}return n.iv("<< /Title <FEFF"+d2(a,"")+"> /Creator <"+na().z13("StudCraft")+"> >>"),D}}function lb(n,r,t){return function(){return n.iv("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),D}}function ub(n,r){return function(){return O5(r,"",Bt(n.m13_1.toString())),D}}function sb(n,r){return function(){for(var t=w(n.f15_1.length,6),a=kr(t),e=n.f15_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(on(t6(u&16777215,16),6,48))}var s=a.toString();return O5(r,"/Type /XObject /Subtype /Image /Width "+n.d15_1+" /Height "+n.e15_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.f15_1.length-1|0)+" <"+s+">]",n.g15_1),D}}function j6(){D5=this,this.k14_1=612,this.l14_1=792,this.m14_1=40,this.n14_1=4937059,this.o14_1=13751771,this.p14_1=1976635;var n=this;n.q14_1=Hm}v(j6).h15=function(n,r){var t=v3.i15(n),a=new y7(t);Fm(this,a.d14(),t,r),Dm(this,a,r),zm(this,a.d14(),r);for(var e=r.cj_1,i=S1(D1(e,10)),l=e.j();l.k();){var u=l.l(),s=u.ap_1;i.i(s)}for(var f=sr(ur(i)),_=0,h=new ra,c=r.li_1.xj_1.equals(L2()),d=Nm(this,r).j();d.k();){var g=d.l(),k,p=O7(g.v14_1);if((p==null?null:p.zp_1)==="Frame"?k=_<f.o():k=!1,k){var m=f.n(_);_=_+1|0,rh(this,a,r.cj_1,m,c,r.mi_1,r.ni_1,this.j15(r),g.t14_1,n4(g.v14_1).yp_1,o,eh(this,r.cj_1),r.li_1.yj_1.ao()!=null,h)}else Gm(this,a.d14(),r,g)}for(var b=0,y=a.c14_1.j();y.k();){var C=y.l(),B=b;b=B+1|0;var I=L0(B);I>0&&(C.u13(40,758,572,758,13751771),C.a14(40,770,t,8,4937059,o,o,360),C.a14(512,770,"Page "+(I+1|0)+" of "+a.c14_1.o(),8,4937059))}return uh(this,t,a.c14_1,m2().u15(r,1200))},v(j6).v15=function(n,r,t,a,e,i,l,u){var s=v3.i15(n),f=new y7(s),_=T5(this,r),h=eh(this,r),c=f.d14();c.q13(0,0,612,96,1976635),c.a14(40,46,s,24,16777215,!0,o,532),c.a14(40,72,"Frame building instructions",12,13358561);var d=new ra,g;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.ap_1!==4&&k.i(m)}g=ih(this,c,r,k,o0(),t,a,l,40,120,532,430,h)}else{for(var b=l.m()&&i?nh(this,t,a):l,y=V(),C=b.j();C.k();){var B=C.l(),I=J3().k13(B,t,a,3);Y4(y,I)}for(var q=y,x=V(),A=r.j();A.k();){var M=A.l();M.ap_1!==4&&x.i(M)}for(var j=S1(D1(x,10)),T=x.j();T.k();){var R=T.l(),F=J3().d13(R,t,a,3,0,!1);j.i(F)}var S=K2(q,j);c.o13(v2().w12(S,U1(532*2.4),U1(430*2.4)).z11_1,40,120,532,430),g=550}for(var N=g,G=0,U=_.j();U.k();){var z=U.l();G=G+z.i14_1*W().co(z.g14_1,z.h14_1)}for(var X=0,K=_.j();K.k();){var Y=K.l();X=X+Y.i14_1*W().do(Y.g14_1,Y.h14_1)}for(var $=Wm,Z=K2(K2(f0([E("Goes around",""+t+" x "+a+" studs ("+$(t)+" x "+$(a)+" cm)"),E("Parts",""+r.o()+" in "+_.o()+" lots")]),u),Q2(E("Estimated cost",ve(this,G)+" Pick a Brick, "+ve(this,X)+" BrickLink"))),J=0,H=Z.j();H.k();){var Q=H.l(),e1=J;J=e1+1|0;var n1=L0(e1),i1=Q.qb(),L=Q.rb(),s1=N+34+w(n1,17);c.a14(40,s1,i1,10,4937059),c.a14(132,s1,L,10,o,!0,o,440)}c.a14(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var t1=f.d14();t1.a14(40,52,"Parts list",18,o,!0),t1.a14(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var l1=96,h1=_.j();h1.k();){var v1=h1.l();if(e){var k1=t1,E1=l1,f1=h.t1(E(v1.g14_1,v1.h14_1.eh_1));k1.a14(40,E1,""+(f1??0),11,o,!0),t1.q13(64,l1-10,18,13,x6(this,v1.h14_1)),t1.s13(64,l1-10,18,13,13751771)}else{var g1=t1,B1=48,c1=l1-4,p1=h.t1(E(v1.g14_1,v1.h14_1.eh_1));L5(this,g1,B1,c1,p1??0),t1.o13(d.f14(v1.g14_1,v1.h14_1.eh_1),60,l1-16,30,22)}t1.a14(94,l1,"x"+v1.i14_1,10,o,!0),t1.a14(126,l1,v1.g14_1.jj_1+" "+v1.g14_1.kj_1,10,o,o,o,220),t1.a14(356,l1,k2().ur(v1.h14_1)+" (BL "+v1.h14_1.eh_1+")",10,o,o,o,190),l1=l1+25,l1>732&&(t1=f.d14(),t1.a14(40,52,"Parts list (continued)",18,o,!0),l1=84)}for(var R1=1,w1=S1(D1(r,10)),L1=r.j();L1.k();){var j1=L1.l(),A1=j1.ap_1;w1.i(A1)}for(var m1=sr(ur(w1)).j();m1.k();){var d1=m1.l(),_1=$1().vp(d1,e,i),T1=_1.qb(),Q1=_1.rb();R1=rh(this,f,r,d1,e,t,a,l,"Step "+R1+": "+f8(T1,"Frame \xB7 ",""),Rm(this,d1,Q1,l.m()&&!i),R1,h,i,d)}Tm(this,f,s);var i0=new Int32Array([16777215]),a0=new Int8Array([0]);return uh(this,s,f.c14_1,new de(1,1,i0,a0))},v(j6).w15=function(n,r,t,a,e,i,l,u,s){return e=e===o?!1:e,i=i===o?!1:i,l=l===o?o0():l,u=u===o?o0():u,s===o?this.v15(n,r,t,a,e,i,l,u):s.v15.call(this,n,r,t,a,e,i,l,u)},v(j6).j15=function(n){for(var r=n.qi_1,t=S1(D1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.io_1,e.jo_1,e.ko_1,e.lo_1,e.ho_1.eh_1]);t.i(i)}return t},v(j6).x15=function(n,r){for(var t=r.cj_1,a=S1(D1(t,10)),e=t.j();e.k();){var i=e.l(),l=i.uo_1;a.i(l)}for(var u=ur(a),s=V(),f=u.j();f.k();){var _=f.l(),h=W().zk_1.t1(_),c;h==null?c=null:c=k2().ur(h);var d=c;d==null||s.i(d)}var g=sr(s);return this.v15(n+" frame",r.cj_1,r.mi_1,r.ni_1,r.li_1.xj_1.equals(L2()),r.li_1.yj_1.ao()!=null,this.j15(r),f0([E("Backing",r.li_1.yj_1.xn_1),E("Color",d2(g,", "))]))};var D5;function kn(){return D5==null&&new j6,D5}function N5(){}v(N5).r14=function(n){var r=m2().u15(n,240);return E(r.d15_1,r.e15_1)};var z5;function VC(){return z5}function fe(){G5=this,this.cr_1=Ta([E(5,"Red"),E(3,"Yellow"),E(7,"Blue"),E(6,"Green"),E(4,"Orange"),E(36,"Bright Green"),E(77,"Pearl Dark Gray"),E(236,"Neon Yellow"),E(241,"Medium Tan")]),this.dr_1=Ta([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,353),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,330),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,87),E(65,82),E(49,503),E(10,8),E(9,7),E(236,368),E(158,326),E(67,80),E(167,402),E(241,371)])}v(fe).ur=function(n){var r=this.cr_1.t1(n.eh_1),t;if(r==null){var a;if(W().st(n.eh_1))a=null;else{var e=W2().y15(n.eh_1);a=e==null?null:e.g16_1}t=a}else t=r;var i=t;return i??n.fh_1},v(fe).s14=function(n){var r=this.dr_1.t1(n),t;if(r==null){var a=W2().y15(n),e;if(a==null)e=null;else{var i=a.b16_1;e=i??a.z15_1}t=e}else t=r;var l=t,u;if(l==null){var s="No LDraw color for BrickLink "+n;throw z0(a1(s))}else u=l;return u},v(fe).er=function(n){var r=W2().y15(n);return r==null?null:r.z15_1};var G5;function k2(){return G5==null&&new fe,G5}function oe(){}v(oe).h16=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var l=W().ut(r),u=Aa(),s=l.j();s.k();){var f=s.l(),_=f.eh_1;u.i(_)}i=u}e=i}for(var h=e,c=a1(d4(B2(n)?n:o1())).toLowerCase(),d=X4(c,40),g=a??W().wk_1,k=V(),p=g.j();p.k();){var m=p.l(),b;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var y,C,B,I,q;if(C1(d)===0)q=!0;else{var x=m.fh_1.toLowerCase();q=D0(x,d)}if(q)I=!0;else{var A=k2().ur(m).toLowerCase();I=D0(A,d)}I?B=!0:B=m.eh_1.toString()===d,B?C=!0:C="bl"+d=="bl"+m.eh_1,C?y=!0:y=k2().s14(m.eh_1).toString()===d,b=y}else b=!1;b&&k.i(m)}return k},v(oe).i16=function(n,r,t,a,e){var i;if(e==null)i=null;else{var l;e.m()?l=null:l=e,i=l}var u=i,s;if(u==null){var f;a==null?f=null:f=W().ut(a);var _=f,h=_??o0(),c;h.m()?c=W().wk_1:c=h,s=c}else s=u;var d=s,g=N3(x1(n,0,255),x1(r,0,255),x1(t,0,255)),k;n:{var p=d.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var b=m,y=W().tn(g[0],g[1],g[2],b);do{var C=p.l(),B=W().tn(g[0],g[1],g[2],C);r4(y,B)>0&&(m=C,y=B)}while(p.k());k=m}var I=k;return I??W().al_1},v(oe).j16=function(n){var r=a1(d4(B2(n)?n:o1())),t=ti(r,"#"),a;n:{for(var e=0;e<C1(t);){var i=D2(t,e);if(e=e+1|0,!Qn("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var l;switch(t.length){case 3:for(var u=0,s=0;s<C1(t);){var f=D2(t,s);s=s+1|0;var _=u,h=hk(f,16);u=_<<8|w(h,17)}l=u;break;case 6:l=i8(t,16);break;default:l=null;break}return l};var _e;function nI(){return _e}var sh;function ta(){if(sh)return D;sh=!0,vh=new he("NONE",0,"Off",!1,!1),fh=new he("HORIZONTAL",1,"Left-right",!0,!1),oh=new he("VERTICAL",2,"Top-bottom",!1,!0),_h=new he("BOTH",3,"Both",!0,!0)}var vh,fh,oh,_h;function vb(){return ta(),[hh(),ob(),_b(),hb()]}function fb(){return ta(),W5==null&&(W5=E4(vb())),W5}var W5;function he(n,r,t,a,e){G1.call(this,n,r),this.m16_1=t,this.n16_1=a,this.o16_1=e}function Sr(n){n.z16_1.z3();var r=0,t=n.v16_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.t16_1;if((e==null?null:e[a])!==!0){var i=n.z16_1,l=n.v16_1[a],u=n.z16_1.t1(n.v16_1[a]),s=(u??0)+1|0;i.r2(l,s)}}while(r<=t)}function E7(n,r){var t=W().zk_1;if(!(O(t,r0)?t:o1()).r1(r)){var a="Not a catalog color";throw b1(a1(a))}return D}function S6(n,r,t,a){var e;if(n.v16_1[r]===t)e=!0;else{var i=n.t16_1;e=(i==null?null:i[r])===!0}if(e)return D;var l;if(n.s16_1!=null){var u=n.z16_1.t1(t),s=u??0,f=n.s16_1.t1(t);l=s>=(f??0)}else l=!1;if(l)return n.a17_1=n.a17_1+1|0,D;if(!(O(a,r0)?a:o1()).r1(r)){var _=n.v16_1[r];a.r2(r,_)}var h=n.z16_1,c=n.v16_1[r],d=n.z16_1.t1(n.v16_1[r]),g=(d??1)-1|0;h.r2(c,g);var k=n.z16_1,p=n.z16_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.v16_1[r]=t}function R6(n,r){for(var t=S1(w(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),l=e.q1();n.v16_1[i]!==l&&(t.i(i),t.i(l),t.i(n.v16_1[i]))}return t.m()?!1:(n.w16_1.gb(ka(t)),n.w16_1.cb_1>n.r16_1&&n.w16_1.hb(),n.x16_1.z3(),!0)}function B7(n,r,t,a){var e=V();return e.i(E(r,t)),a.n16_1&&e.i(E((n.p16_1-1|0)-r|0,t)),a.o16_1&&e.i(E(r,(n.q16_1-1|0)-t|0)),a.n16_1&&a.o16_1&&e.i(E((n.p16_1-1|0)-r|0,(n.q16_1-1|0)-t|0)),e.y3()}function C7(n,r,t,a,e,i,l){if(n.v16_1[l]===t&&!n.b17(l)&&(S6(n,l,r,a),n.v16_1[l]===r)){var u=i._v;i._v=u+1|0,e[u]=l}}function p2(n,r,t,a,e,i,l){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,l=l===o?null:l,this.p16_1=n,this.q16_1=r,this.r16_1=e,this.s16_1=i,this.t16_1=l;var u=this;u.u16_1=t.slice();var s=this;s.v16_1=a.slice(),this.w16_1=L9(),this.x16_1=L9(),this.y16_1=null,this.z16_1=x0(),this.a17_1=0;var f,_,h,c=this.p16_1;if(1<=c&&c<=256){var d=this.q16_1;h=1<=d?d<=256:!1}else h=!1;if(h?_=t.length===w(this.p16_1,this.q16_1):_=!1,_?f=a.length===t.length:f=!1,!f){var g="Invalid grid";throw b1(a1(g))}var k,p;n:{for(var m=0,b=t.length;m<b;){var y=t[m];m=m+1|0;var C=W().zk_1;if(!(O(C,r0)?C:o1()).r1(y)){p=!1;break n}}p=!0}if(p){var B;n:{for(var I=0,q=a.length;I<q;){var x=a[I];I=I+1|0;var A=W().zk_1;if(!(O(A,r0)?A:o1()).r1(x)){B=!1;break n}}B=!0}k=B}else k=!1;if(!k){var M="Unknown color";throw b1(a1(M))}if(!(this.t16_1==null||this.t16_1.length===t.length)){var j="Invalid mask";throw b1(a1(j))}Sr(this)}v(p2).b17=function(n){var r=this.t16_1;return(r==null?null:r[n])===!0},v(p2).c17=function(n){var r=this.s16_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.z16_1.t1(n);t=e-(i??0)|0}return t},v(p2).d17=function(){var n=this.s16_1,r;if(n==null)r=null;else{for(var t=j0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},v(p2).e17=function(){return this.v16_1.slice()},v(p2).f17=function(){return!this.w16_1.m()},v(p2).g17=function(){return!this.x16_1.m()},v(p2).h17=function(){return!Td(this.v16_1,this.u16_1)},v(p2).i17=function(){var n=ac(this.v16_1),r;n:{var t;if(O(n,z1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var l=e;e=e+1|0;var u=l;this.v16_1[u]!==this.u16_1[u]&&(a=a+1|0,$4(a))}while(l!==i);r=a}return r},v(p2).j17=function(){this.y16_1==null&&(this.y16_1=j0())},v(p2).k17=function(){var n=this.y16_1,r;if(n==null)return!1;r=n;var t=r;return this.y16_1=null,R6(this,t)},v(p2).l17=function(n,r,t,a,e){t==null||E7(this,t);var i=x1(a,1,16),l=(-(i-1|0)|0)/2|0;this.a17_1=0;var u;n:{var s=this.y16_1;if(s!=null){for(var f=B7(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),d=l,g=l+i|0;if(d<g)do{var k=d;d=d+1|0;var p=l,m=l+i|0;if(p<m)r:do{var b=p;p=p+1|0;var y=h+b|0,C=c+k|0;if(!(0<=y&&y<this.p16_1)||!(0<=C&&C<this.q16_1))continue r;var B=w(C,this.p16_1)+y|0;S6(this,B,t??this.u16_1[B],s)}while(p<m)}while(d<g)}u=!0;break n}for(var I=j0(),q=B7(this,n,r,e).j();q.k();){var x=q.l(),A=x.qb(),M=x.rb(),j=l,T=l+i|0;if(j<T)do{var R=j;j=j+1|0;var F=l,S=l+i|0;if(F<S)r:do{var N=F;F=F+1|0;var G=A+N|0,U=M+R|0;if(!(0<=G&&G<this.p16_1)||!(0<=U&&U<this.q16_1))continue r;var z=w(U,this.p16_1)+G|0;S6(this,z,t??this.u16_1[z],I)}while(F<S)}while(j<T)}u=R6(this,I)}return u},v(p2).m17=function(n,r,t,a,e,i,l){var u=n,s=r,f=ws(t-n|0),_=-ws(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,d=f+_|0,g=!1;n:for(;;){if(g=this.l17(u,s,e,i,l)||g,u===t&&s===a)break n;var k=w(2,d);k>=_&&(d=d+_|0,u=u+h|0),k<=f&&(d=d+f|0,s=s+c|0)}return g},v(p2).n17=function(n,r,t,a){if(E7(this,t),!(0<=n&&n<this.p16_1)||!(0<=r&&r<this.q16_1))return!1;var e;n:{this.a17_1=0;var i=j0(),l=B7(this,n,r,a).j();r:for(;l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=w(f,this.p16_1)+s|0,h=this.v16_1[_];if(h===t)continue r;var c=new Int32Array(this.v16_1.length),d=0,g={_v:0};if(this.b17(_)||(S6(this,_,t,i),this.v16_1[_]!==t))continue r;var k=g._v;for(g._v=k+1|0,c[k]=_;d<g._v;){var p=d;d=p+1|0;var m=c[p],b=m%this.p16_1|0;b>0&&C7(this,t,h,i,c,g,m-1|0),(b+1|0)<this.p16_1&&C7(this,t,h,i,c,g,m+1|0),m>=this.p16_1&&C7(this,t,h,i,c,g,m-this.p16_1|0),(m+this.p16_1|0)<this.v16_1.length&&C7(this,t,h,i,c,g,m+this.p16_1|0)}}if(this.a17_1>0){for(var y=i.w1().j();y.k();){var C=y.l(),B=C.p1(),I=C.q1();this.v16_1[B]=I}Sr(this),e=!1;break n}var q=this.y16_1;if(q!=null){for(var x=i.w1().j();x.k();){var A=x.l(),M=A.p1(),j=A.q1();(O(q,r0)?q:o1()).r1(M)||q.r2(M,j)}e=!0;break n}e=R6(this,i)}return e},v(p2).o17=function(n,r){if(E7(this,r),n===r)return!1;var t;n:{this.a17_1=0;var a=j0(),e=0,i=this.v16_1.length-1|0;if(e<=i)do{var l=e;e=e+1|0,this.v16_1[l]===n&&S6(this,l,r,a)}while(e<=i);if(this.a17_1>0){for(var u=a.w1().j();u.k();){var s=u.l(),f=s.p1(),_=s.q1();this.v16_1[f]=_}Sr(this),t=!1;break n}var h=this.y16_1;if(h!=null){for(var c=a.w1().j();c.k();){var d=c.l(),g=d.p1(),k=d.q1();(O(h,r0)?h:o1()).r1(g)||h.r2(g,k)}t=!0;break n}t=R6(this,a)}return t},v(p2).p17=function(n,r,t,a,e,i){e==null||E7(this,e);var l=Math.min(n,t),u=x1(l,0,this.p16_1-1|0),s=Math.max(n,t),f=x1(s,0,this.p16_1-1|0),_=Math.min(r,a),h=x1(_,0,this.q16_1-1|0),c=Math.max(r,a),d=x1(c,0,this.q16_1-1|0),g;n:{this.a17_1=0;var k=j0(),p=h;if(p<=d)do{var m=p;p=p+1|0;var b=u;if(b<=f)do{var y=b;b=b+1|0;for(var C=B7(this,y,m,i).j();C.k();){var B=C.l(),I=B.qb(),q=B.rb(),x=w(q,this.p16_1)+I|0;S6(this,x,e??this.u16_1[x],k)}}while(y!==f)}while(m!==d);if(this.a17_1>0){for(var A=k.w1().j();A.k();){var M=A.l(),j=M.p1(),T=M.q1();this.v16_1[j]=T}Sr(this),g=!1;break n}var R=this.y16_1;if(R!=null){for(var F=k.w1().j();F.k();){var S=F.l(),N=S.p1(),G=S.q1();(O(R,r0)?R:o1()).r1(N)||R.r2(N,G)}g=!0;break n}g=R6(this,k)}return g},v(p2).q17=function(n){var r;if(n.length===this.v16_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var l=W().zk_1;if(!(O(l,r0)?l:o1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var u="Invalid grid";throw b1(a1(u))}this.k17();var s;n:{this.a17_1=0;var f=j0(),_=0,h=this.v16_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,S6(this,c,n[c],f)}while(_<=h);if(this.a17_1>0){for(var d=f.w1().j();d.k();){var g=d.l(),k=g.p1(),p=g.q1();this.v16_1[k]=p}Sr(this),s=!1;break n}var m=this.y16_1;if(m!=null){for(var b=f.w1().j();b.k();){var y=b.l(),C=y.p1(),B=y.q1();(O(m,r0)?m:o1()).r1(C)||m.r2(C,B)}s=!0;break n}s=R6(this,f)}return s},v(p2).r17=function(){this.k17();var n=this.w16_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.v16_1[t[a]]=t[a+1|0],a=a+3|0;return Sr(this),this.x16_1.gb(t),!0},v(p2).s17=function(){this.k17();var n=this.x16_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.v16_1[t[a]]=t[a+2|0],a=a+3|0;return Sr(this),this.w16_1.gb(t),!0},v(p2).t17=function(){this.k17();var n=j0(),r=0,t=this.v16_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.v16_1[a]!==this.u16_1[a]){var e=this.v16_1[a];n.r2(a,e),this.v16_1[a]=this.u16_1[a]}}while(r<=t);return Sr(this),R6(this,n)};function L6(n,r,t){if(this.u17_1=n,this.v17_1=r,this.w17_1=t,!(this.u17_1>0&&this.v17_1>0&&this.w17_1.length===w(this.u17_1,this.v17_1))){var a="Invalid image";throw b1(a1(a))}}function I7(n,r){return U1(Hr(n,0,100)/100*r)}function T6(){}v(T6).x17=function(n){var r=new Int32Array(n.w17_1.length),t=0,a=n.v17_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.u17_1;if(i<l)do{var u=i;i=i+1|0,r[w(u,n.v17_1)+((n.v17_1-1|0)-e|0)|0]=n.w17_1[w(e,n.u17_1)+u|0]}while(i<l)}while(t<a);return new L6(n.v17_1,n.u17_1,r)},v(T6).y17=function(n){var r=new Int32Array(n.w17_1.length),t=0,a=n.v17_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.u17_1;if(i<l)do{var u=i;i=i+1|0,r[w((n.u17_1-1|0)-u|0,n.v17_1)+e|0]=n.w17_1[w(e,n.u17_1)+u|0]}while(i<l)}while(t<a);return new L6(n.v17_1,n.u17_1,r)},v(T6).z17=function(n){var r=new Int32Array(n.w17_1.length),t=0,a=n.v17_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.u17_1;if(i<l)do{var u=i;i=i+1|0,r[w(e,n.u17_1)+((n.u17_1-1|0)-u|0)|0]=n.w17_1[w(e,n.u17_1)+u|0]}while(i<l)}while(t<a);return new L6(n.u17_1,n.v17_1,r)},v(T6).a18=function(n){var r=new Int32Array(n.w17_1.length),t=0,a=n.v17_1;if(t<a)do{var e=t;t=t+1|0;var i=n.w17_1,l=w((n.v17_1-1|0)-e|0,n.u17_1),u=w(e,n.u17_1),s=w(e+1|0,n.u17_1),f=i;l2(f,r,l,u,s)}while(t<a);return new L6(n.u17_1,n.v17_1,r)},v(T6).b18=function(n,r,t,a,e){var i=e2(I7(r,n.u17_1),n.u17_1-1|0),l=e2(I7(t,n.v17_1),n.v17_1-1|0),u=c0((n.u17_1-i|0)-I7(a,n.u17_1)|0,1),s=c0((n.v17_1-l|0)-I7(e,n.v17_1)|0,1),f=new Int32Array(w(u,s)),_=0;if(_<s)do{var h=_;_=_+1|0;var c=n.w17_1,d=w(h,u),g=w(l+h|0,n.u17_1)+i|0,k=(w(l+h|0,n.u17_1)+i|0)+u|0,p=c;l2(p,f,d,g,k)}while(_<s);return new L6(u,s,f)};var F6;function rI(){return F6}function hh(){return ta(),vh}function ob(){return ta(),fh}function _b(){return ta(),oh}function hb(){return ta(),_h}function A0(n,r,t,a,e,i,l,u,s,f,_){s=s===o?-1:s,f=f===o?!1:f,_=_===o?!1:_,this.to_1=n,this.uo_1=r,this.vo_1=t,this.wo_1=a,this.xo_1=e,this.yo_1=i,this.zo_1=l,this.ap_1=u,this.bp_1=s,this.cp_1=f,this.dp_1=_}v(A0).toString=function(){return"FramePiece(part="+this.to_1.toString()+", colorId="+this.uo_1+", x="+this.vo_1+", y="+this.wo_1+", w="+this.xo_1+", h="+this.yo_1+", top="+this.zo_1+", step="+this.ap_1+", corner="+this.bp_1+", turn="+this.cp_1+", stand="+this.dp_1+")"},v(A0).hashCode=function(){var n=this.to_1.hashCode();return n=w(n,31)+this.uo_1|0,n=w(n,31)+this.vo_1|0,n=w(n,31)+this.wo_1|0,n=w(n,31)+this.xo_1|0,n=w(n,31)+this.yo_1|0,n=w(n,31)+this.zo_1|0,n=w(n,31)+this.ap_1|0,n=w(n,31)+this.bp_1|0,n=w(n,31)+E2(this.cp_1)|0,n=w(n,31)+E2(this.dp_1)|0,n},v(A0).equals=function(n){return this===n?!0:!(!(n instanceof A0)||!this.to_1.equals(n.to_1)||this.uo_1!==n.uo_1||this.vo_1!==n.vo_1||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1||this.yo_1!==n.yo_1||this.zo_1!==n.zo_1||this.ap_1!==n.ap_1||this.bp_1!==n.bp_1||this.cp_1!==n.cp_1||this.dp_1!==n.dp_1)};function ch(n,r){for(var t=0,a=0,e=n.c18_1.j();e.k();){var i=e.l();if(i.ap_1!==4)for(var l=$1().j14(i).j();l.k();){var u=l.l(),s=t,f=r(u);t=Math.min(s,f);var _=a,h=r(u);a=Math.max(_,h)}}return(a-t|0)+1|0}function cb(n){return n.zb_1}function db(n){return n.ac_1}function Fn(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h;for(var c=t,d=n.g18(e,u,h).j();d.k();){var g=d.l(),k=g.qb(),p=g.rb();r.i(l?new A0(p,s,c,a,k,i,f,_):new A0(p,s,a,c,i,k,f,_)),c=c+k|0}}function dh(n,r,t,a,e,i,l){l=l===o?!1:l;for(var u=f0([E(-1,-1),E(t-2|0,-1),E(-1,a-2|0),E(t-2|0,a-2|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();r.i(new A0(Eo(),e,f,_,3,3,i,0))}if(l)return Rr(n,r,2,-1,t-4|0,!0,e,i,0),Rr(n,r,2,a-1|0,t-4|0,!0,e,i,0),Rr(n,r,2,-1,a-4|0,!1,e,i,0),Rr(n,r,2,t-1|0,a-4|0,!1,e,i,0),D;Fn(n,r,2,-1,t-4|0,2,!0,n.tm_1,e,i,0),Fn(n,r,2,a-1|0,t-4|0,2,!0,n.tm_1,e,i,0),Fn(n,r,2,-1,a-4|0,2,!1,n.tm_1,e,i,0),Fn(n,r,2,t-1|0,a-4|0,2,!1,n.tm_1,e,i,0)}function wh(n,r,t,a,e,i){for(var l=n.h18(e,i),u=(l-8|0)/24|0,s=e+l|0,f=i+10|0,_=s+10|0,h=(_-f|0)===40?zo():Go(),c=n.i18(t).j();c.k();){var d=c.l();r.i(new A0(Oi(),11,d-4|0,-1,8,2,e,4));var g=0;if(g<u)do{var k=g;g=g+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.i(new A0(Di(),11,d-4|0,m,8,1,(e+8|0)+w(24,k)|0,4))}while(p<=0)}while(g<u);r.i(new A0(n7(),11,d-4|0,-1,8,1,s,4)),r.i(new A0(n7(),11,d-4|0,0,8,1,s,4)),r.i(new A0(Ar(),11,d-1|0,-1,2,2,_,4,o,!0));for(var b=new Int32Array([-2,-1,1,2]),y=0,C=b.length;y<C;){var B=b[y];y=y+1|0,r.i(new A0(Gi(),11,(d+B|0)-1|0,0,2,1,_,4,o,!0))}r.i(new A0(No(),11,d-3|0,1,6,3,s+20|0,4));for(var I=new Int32Array([-3,3]),q=0,x=I.length;q<x;){var A=I[q];q=q+1|0,r.i(new A0(h,11,(d+A|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.i(new A0(Ar(),11,(d+A|0)-1|0,-2,2,2,f,4,o,!0)),r.i(new A0(Gi(),11,(d+A|0)-1|0,-1,2,1,_,4,o,!0))}}for(var M=new Int32Array([2,t-4|0]),j=0,T=M.length;j<T;){var R=M[j];j=j+1|0,r.i(new A0(V8(),11,R,a-1|0,2,2,e,4));var F=0;if(F<=u)do{var S=F;F=F+1|0,r.i(new A0(Do(),11,R,a-1|0,2,2,(e+8|0)+w(24,S)|0,4))}while(S!==u)}}function gh(n,r,t,a,e){Wg(r,pb(e));for(var i={_v:1},l=n.i18(t).j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_=n.j18((f-4|0)-i._v|0,n.um_1);U5(r,a,i,e,s===0?Ec(_):_),U5(r,a,i,e,Q2(E(8,n7())))}U5(r,a,i,e,n.j18((t-1|0)-i._v|0,n.um_1))}function Rr(n,r,t,a,e,i,l,u,s){for(var f=t,_=n.k18(e,n.vm_1),h=(_??o0()).j();h.k();){var c=h.l(),d=c.qb(),g=c.rb();r.i(i?new A0(g,l,f,a,d,2,u,s):new A0(g,l,a,f,2,d,u,s)),f=f+d|0}}function wb(n,r,t,a,e,i){var l=V(),u=Math.max(r,4),s=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,Lr($1(),l,0,0,u-1|0,s-1|0,a,8-w(24,h+1|0)|0,2,Z8(),$1().um_1,(h%2|0)===0)}while(_<f);return i&&Lr($1(),l,0,0,u-1|0,s-1|0,a,(8-w(24,f)|0)-8|0,3,Qa(),$1().ym_1),l.y3()}function aa(n,r,t){this.l18_1=n,this.m18_1=r,this.n18_1=t}v(aa).toString=function(){return"KitLine(part="+this.l18_1.toString()+", colorId="+this.m18_1+", quantity="+this.n18_1+")"},v(aa).hashCode=function(){var n=this.l18_1.hashCode();return n=w(n,31)+this.m18_1|0,n=w(n,31)+this.n18_1|0,n},v(aa).equals=function(n){return this===n?!0:!(!(n instanceof aa)||!this.l18_1.equals(n.l18_1)||this.m18_1!==n.m18_1||this.n18_1!==n.n18_1)};function s3(n,r,t,a){this.c18_1=n,this.d18_1=r,this.e18_1=t,this.f18_1=a}v(s3).o18=function(){return this.c18_1.o()},v(s3).p18=function(){return ch(this,cb)},v(s3).q18=function(){return ch(this,db)},v(s3).r18=function(){for(var n=0,r=this.d18_1.j();r.k();){var t=r.l(),a=n,e=W().zk_1.t1(t.m18_1),i;e==null?i=null:i=W().co(t.l18_1,e);var l=i;n=a+t.n18_1*(l??t.l18_1.sj_1)}return n},v(s3).s18=function(){for(var n=0,r=this.d18_1.j();r.k();){var t=r.l(),a=n,e=W().zk_1.t1(t.m18_1),i;e==null?i=null:i=W().do(t.l18_1,e);var l=i;n=a+t.n18_1*(l??t.l18_1.tj_1)}return n},v(s3).t18=function(){return this.u18(Ht())},v(s3).u18=function(n){var r=I2();r.s6(`<INVENTORY>
`);for(var t=this.d18_1.j();t.k();){var a=t.l();r.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+a.l18_1.jj_1+`</ITEMID>
    <COLOR>`+a.m18_1+`</COLOR>
`),r.s6("    <MINQTY>"+a.n18_1+`</MINQTY>
    <CONDITION>`+n.wh_1+`</CONDITION>
  </ITEM>
`)}return r.s6(`</INVENTORY>
`),r.toString()},v(s3).v18=function(n,r,t){var a=I2(),e=O7(this.d18_1),i=e==null?null:e.m18_1,l;if(i==null)l=null;else{var u=W().zk_1.t1(i);l=u==null?null:u.fh_1}var s=l,f=s??"Color "+i;a.s6("Frame "+this.e18_1+" x "+this.f18_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.d18_1.j();h.k();){var c=h.l(),d=_;_=d+1|0;var g=L0(d)+1|0,k=W().zk_1.t1(c.m18_1),p=k==null?null:k.fh_1;a.s6(""+g+". "+c.n18_1+" x "+c.l18_1.kj_1+" ("+c.l18_1.jj_1+"), "+(p??f)+`
`)}return a.toString()};function Lr(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h,r.i(new A0(f,l,t,a,2,2,u,s,1)),r.i(new A0(f,l,e,a,2,2,u,s,2)),r.i(new A0(f,l,e,i,2,2,u,s,3)),r.i(new A0(f,l,t,i,2,2,u,s,0)),Fn(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,l,u,s,h),Fn(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,l,u,s,h),Fn(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,l,u,s,h),Fn(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,l,u,s,h)}function gb(n,r,t,a){var e=V();Fn($1(),e,-1,t,r+2|0,1,!0,$1().um_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var l=i;i=i+-1|0;for(var u=new Int32Array([-1,r]),s=0,f=u.length;s<f;){var _=u[s];s=s+1|0,e.i(new A0(Ni(),a,_,l,1,1,w(-((t-1|0)-l|0)|0,24),2))}}while(0<=i);return Fn($1(),e,-1,-1,r+2|0,1,!0,$1().um_1,a,w(-t|0,24),2),Fn($1(),e,-1,-1,r+2|0,1,!0,$1().ym_1,a,w(-t|0,24)-8|0,3),e.y3()}function kb(n,r,t){switch(r){case 0:return t?E("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):E("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return E("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?E("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):E("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return E("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function pb(n){return function(r){return r.ap_1===2&&r.zo_1===n&&r.wo_1===-1&&r.yo_1===1&&r.bp_1<0}}function U5(n,r,t,a,e){for(var i=e.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb();n.i(new A0(s,r,t._v,-1,u,1,a,2)),t._v=t._v+u|0}}function ce(n){this.w18_1=n}v(ce).p2=function(){return this.w18_1.j()},v(ce).oq=function(n){return E(n.to_1,n.uo_1)},v(ce).q2=function(n){return this.oq(n)};function mb(n){return n.l18_1.y1_1}function bb(n){return n.m18_1}function T2(){X5=this,this.km_1=f0([11,1,86,85,88,2,69,5,7]),this.lm_1=0,this.mm_1=1,this.nm_1=2,this.om_1=3,this.pm_1="1 0 0 0 1 0 0 0 1",this.qm_1="0 0 1 0 1 0 -1 0 0",this.rm_1="0 1 0 0 0 1 1 0 0";var n=this;n.sm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.tm_1=f0([E(16,mo()),E(12,bo()),E(8,Oi()),E(6,Q8()),E(4,yo())]),this.um_1=f0([E(8,Di()),E(6,Bo()),E(4,Co()),E(2,Io()),E(1,Ni())]),this.vm_1=K2(this.tm_1,f0([E(3,jo()),E(2,V8())])),this.wm_1=f0([E(8,So()),E(6,Ro()),E(4,Lo()),E(2,To()),E(1,Fo())]),this.xm_1=11,this.ym_1=f0([E(8,qo()),E(6,Ao()),E(4,xo()),E(2,Mo()),E(1,Po())]),this.zm_1=32,this.an_1=4,this.bn_1=12}v(T2).x18=function(n){return n.xj_1.equals(L2())||!n.yj_1.equals(Za())},v(T2).y18=function(n,r,t){if(n.xj_1.equals(L2()))return E(r,t);var a=n.yj_1.ao(),e=a??16;return E(w(((r+e|0)-1|0)/e|0,e),w(((t+e|0)-1|0)/e|0,e))},v(T2).g18=function(n,r,t){if(n<=0)return o0();var a=F7(r);if(t&&n>=3)return K2(K2(Q2(a),this.j18(n-2|0,r)),Q2(a));for(var e=V(),i=n,l=r.j();l.k();)for(var u=l.l();i>=u.zb_1;)e.i(u),i=i-u.zb_1|0;return e},v(T2).j18=function(n,r,t,a){return t=t===o?!1:t,a===o?this.g18(n,r,t):a.g18.call(this,n,r,t)},v(T2).en=function(n,r,t){var a=n.jk_1.sl_1,e;if(a==null)return o0();e=a;var i=e;if(!this.x18(n))return o0();var l=this.y18(n,r,t),u=l.qb(),s=l.rb();return n.xj_1.equals(L2())?gb(this,r,t,i):n.yj_1.ao()!=null?this.a19(u,s,i,1,!0,n.jk_1.tl_1):n.yj_1.equals(i3())?this.z18(u,s,i,40,2,n.jk_1.tl_1):this.z18(u,s,i,16,1,n.jk_1.tl_1)},v(T2).cn=function(n,r,t){if(n.jk_1.sl_1==null||n.xj_1.equals(L2())||n.yj_1.ao()==null)return null;for(var a=this.y18(n,r,t),e=a.qb(),i=a.rb(),l=0,u=w(r,t),s=Kr(u);l<u;){var f=l,_=f%r|0,h=f/r|0;s[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),l=l+1|0}return s},v(T2).h18=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},v(T2).i18=function(n){if(n<32)return Q2(n/2|0);var r=w((n/4|0)/16|0,16)+6|0;return f0([r,n-r|0])},v(T2).k18=function(n,r){if(n===0)return o0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.k18(n-a.zb_1|0,r);if(e!=null)return K2(Q2(a),e)}}return null},v(T2).a19=function(n,r,t,a,e,i){var l=V();dh($1(),l,n,r,t,16,!0),Lr($1(),l,-1,-1,n,r,t,8,1,Oo(),$1().wm_1);for(var u=f0([E(-1,-1),E(n-1|0,-1),E(-1,r-1|0),E(n-1|0,r-1|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();l.i(new A0(V8(),t,f,_,2,2,0,1))}Rr($1(),l,1,-1,n-2|0,!0,t,0,1),Rr($1(),l,1,r-1|0,n-2|0,!0,t,0,1),Rr($1(),l,1,-1,r-2|0,!1,t,0,1),Rr($1(),l,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var d=h;h=h+1|0,Lr($1(),l,-1,-1,n,r,t,w(-24,d+1|0),2,Z8(),$1().um_1,(d%2|0)===0)}while(h<c);if(e){var g=$1(),k=Math.max(a,1);Lr(g,l,-1,-1,n,r,t,w(-24,k)-8|0,3,Qa(),$1().ym_1)}return Lr($1(),l,0,0,n-1|0,r-1|0,t,-8,3,Qa(),$1().ym_1),i&&(gh($1(),l,n,t,-24),wh($1(),l,n,r,24,-24)),l.y3()},v(T2).z18=function(n,r,t,a,e,i){var l=V();dh($1(),l,n,r,t,a);var u=Wn(P4(16,n),16),s=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;s=s+_|0;var c=Wn(P4(0,r),16),d=c.v_1,g=c.w_1,k=c.x_1;if(k>0&&d<=g||k<0&&g<=d)do{var p=d;d=d+k|0;for(var m=new Int32Array([3,11]),b=0,y=m.length;b<y;){var C=m[b];b=b+1|0,l.i(new A0(Q8(),t,h-3|0,p+C|0,6,2,a,1))}}while(p!==g)}while(h!==f);var B=Wn(P4(16,r),16),I=B.v_1,q=B.w_1,x=B.x_1;if(x>0&&I<=q||x<0&&q<=I)do{var A=I;I=I+x|0;var M=Wn(P4(0,n),16),j=M.v_1,T=M.w_1,R=M.x_1;if(R>0&&j<=T||R<0&&T<=j)do{var F=j;j=j+R|0;for(var S=new Int32Array([3,11]),N=0,G=S.length;N<G;){var U=S[N];N=N+1|0,l.i(new A0(Q8(),t,F+U|0,A-3|0,2,6,a,1))}}while(F!==T)}while(A!==q);var z=0;if(z<e)do{var X=z;z=z+1|0,Lr($1(),l,-1,-1,n,r,t,a-w(24,X+1|0)|0,2,Z8(),$1().um_1,(X%2|0)===0)}while(z<e);return Lr($1(),l,-1,-1,n,r,t,(a-w(24,e)|0)-8|0,3,Qa(),$1().ym_1),i&&(gh($1(),l,n,t,a-24|0),wh($1(),l,n,r,a+8|0,a-24|0)),l.y3()},v(T2).b19=function(n,r,t,a,e,i){if(i){var l=Math.max(n,12),u=Math.max(r,12),s=Math.max(a,1);return this.a19(l,u,t,s,e,!0)}return wb(this,n,r,t,a,e)},v(T2).c19=function(n,r,t,a,e,i){for(var l=this.b19(n,r,t,a,e,i),u=new ce(l),s=ze(u),f=S1(s.o()),_=s.w1().j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=new aa(c.zb_1,c.ac_1,d);f.i(g)}var k=f,p=mb,m=R0(k,Oa([p,bb])),b=i?12:4,y=Math.max(n,b),C=Math.max(r,b);return new s3(l,m,y,C)},v(T2).d19=function(n,r){var t=k2().s14(r.uo_1),a=Z1.j13(r.to_1),e=n.li_1.xj_1.equals(L2());if(r.bp_1>=0){var i=w((w(2,r.vo_1)+1|0)-n.mi_1|0,10),l=w(n.ni_1-(w(2,r.wo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.zo_1+" "+l+" "+this.sm_1[r.bp_1]+" "+a}var u=w((w(2,r.vo_1)+r.xo_1|0)-n.mi_1|0,10),s=e?0:w(n.ni_1-(w(2,r.wo_1)+r.yo_1|0)|0,10);return"1 "+t+" "+u+" "+r.zo_1+" "+s+" "+(r.dp_1?"0 1 0 0 0 1 1 0 0":r.cp_1||r.yo_1>r.xo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},v(T2).j14=function(n){if(n.bp_1<0){var r=P4(n.wo_1,n.wo_1+n.yo_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var l=i,u=P4(n.vo_1,n.vo_1+n.xo_1|0),s=S1(D1(u,10)),f=u.v_1,_=u.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,d=E(c,l);s.i(d)}while(h!==_);var g=s;Y4(t,g)}while(i!==e);return t}var k;switch(n.bp_1){case 1:k=E(1,1);break;case 2:k=E(-1,1);break;case 3:k=E(-1,-1);break;default:k=E(1,-1);break}var p=k.qb(),m=k.rb();return f0([E(n.vo_1,n.wo_1),E(n.vo_1+p|0,n.wo_1),E(n.vo_1,n.wo_1+m|0)])},v(T2).e19=function(n){var r;if(n.li_1.xj_1.equals(L2())){for(var t=n.cj_1,a=V(),e=t.j();e.k();){var i=e.l();i.ap_1!==3&&a.i(i)}r=a}else{for(var l=n.cj_1,u=V(),s=l.j();s.k();){var f=s.l();f.ap_1===3&&u.i(f)}r=u}return r},v(T2).f19=function(n){for(var r=new Int32Array(4),t=this.e19(n).j();t.k();)for(var a=t.l(),e=this.j14(a).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=r[0],f=-l|0;r[0]=Math.max(s,f);var _=r[1],h=-u|0;r[1]=Math.max(_,h);var c=r[2],d=(l+1|0)-n.mi_1|0;r[2]=Math.max(c,d);var g=r[3],k=(u+1|0)-n.ni_1|0;r[3]=Math.max(g,k)}return r},v(T2).vp=function(n,r,t){if(t&&!r)switch(n){case 0:return E("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return E("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return E("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?E("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):kb(this,n,r)};var X5;function $1(){return X5==null&&new T2,X5}function de(n,r,t,a){this.d15_1=n,this.e15_1=r,this.f15_1=t,this.g15_1=a}function yb(n,r){var t,a=r.oi_1,e;n:{for(var i=0,l=a.length;i<l;){var u=a[i];if(i=i+1|0,m2().s15_1.r(u)){e=!0;break n}}e=!1}return e?t=n.r15_1:t=n.p15_1,t}function kh(n,r){for(var t=cr(),a=r.oi_1,e=0,i=a.length;e<i;){var l=a[e];e=e+1|0,t.i(l)}for(var u=r.pi_1.j();u.k();){var s=u.l(),f=s.ho_1.eh_1;t.i(f)}var _=r.zi_1;if(_!=null){t.i(_);for(var h=r.qi_1.j();h.k();){var c=h.l(),d=c.ho_1.eh_1;t.i(d)}}for(var g=r.cj_1.j();g.k();){var k=g.l(),p=k.uo_1;t.i(p)}for(var m=V(),b=t.j();b.k();){var y=b.l(),C,B=m2().q15_1;(O(B,r0)?B:o1()).r1(y)?C=!1:C=W().zk_1.t1(y)!=null,C&&m.i(y)}var I=m;if(I.m())return E(yb(n,r),n.q15_1);for(var q=(256-n.r15_1.length|0)/3|0,x=n.r15_1.length,A=I.o(),M=Math.min(q,A),j=Ba(n.r15_1,x+w(M,3)|0),T=c9(n.q15_1),R=0,F=yn(I,q).j();F.k();){var S=F.l(),N=R;R=N+1|0;var G=L0(N),U=z2(W().zk_1,S),z=m2().r15_1.length+w(G,3)|0;j[z]=Q3(m2(),U,1),j[z+1|0]=Q3(m2(),U,.72),j[z+2|0]=Q3(m2(),U,1.16),T.r2(S,z)}for(var X=T.u1(),K=V(),Y=X.j();Y.k();){var $=Y.l(),Z=W().zk_1.t1($);Z==null||K.i(Z)}for(var J=K,H=Bc(I,q).j();H.k();){var Q=H.l(),e1=z2(W().zk_1,Q),n1;n:{var i1=J.j();if(!i1.k()){n1=null;break n}var L=i1.l();if(!i1.k()){n1=L;break n}var s1=L,t1=W().un(e1,s1);do{var l1=i1.l(),h1=W().un(e1,l1);r4(t1,h1)>0&&(L=l1,t1=h1)}while(i1.k());n1=L}var v1=n1;if(v1!=null){var k1=z2(T,v1.eh_1);T.r2(Q,k1)}}return E(j,T)}function Q3(n,r,t){return H5(t,r.oh_1)<<16|H5(t,r.ph_1)<<8|H5(t,r.qh_1)}function O6(n,r){this.g19_1=n,this.h19_1=r,this.i19_1=new Int8Array(w(this.g19_1,this.h19_1))}v(O6).j19=function(n){return i9(this.i19_1,f4(n))},v(O6).k19=function(n,r,t,a,e){var i=Math.max(0,n),l=this.g19_1,u=n+t|0,s=Math.min(l,u),f=Math.max(0,r),_=this.h19_1,h=r+a|0,c=Math.min(_,h);if(i>=s)return D;var d=f;if(d<c)do{var g=d;d=d+1|0,i9(this.i19_1,f4(e),w(g,this.g19_1)+i|0,w(g,this.g19_1)+s|0)}while(d<c)},v(O6).v13=function(n,r,t,a){var e=U1(r-t),i=Math.max(0,e),l=this.h19_1-1|0,u=U1(r+t)+1|0,s=Math.min(l,u),f=i;if(f<=s)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var d=Math.sqrt(c),g=n-d-.5,k=Math.ceil(g),p=U1(k),m=Math.max(0,p),b=this.g19_1-1|0,y=n+d-.5,C=Math.floor(y),B=U1(C),I=Math.min(b,B);m<=I&&i9(this.i19_1,f4(a),w(_,this.g19_1)+m|0,(w(_,this.g19_1)+I|0)+1|0)}while(_!==s)},v(O6).l19=function(n,r,t,a,e){for(var i=n.toString(),l=w(w(i.length,4),a)-a|0,u=r-(l/2|0)|0,s=t-(w(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=I1(i,f);f=f+1|0;var c=m2().t15_1[vr(h,48)],d=0;if(d<5)do{var g=d;d=d+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,I1(c,w(g,3)+p|0)===49&&this.k19(u+w(p,a)|0,s+w(g,a)|0,a,a,e)}while(k<3)}while(d<5);u=u+w(4,a)|0}};function ph(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function D6(n){this.m19_1=n}v(D6).ha=function(n,r){return this.m19_1(n,r)},v(D6).compare=function(n,r){return this.ha(n,r)},v(D6).h2=function(){return this.m19_1},v(D6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(D6).hashCode=function(){return M1(this.h2())};function H5(n,r){return x1(U1(r*n),0,255)}function Eb(n,r){var t=n.q1(),a=r.q1();return _0(t,a)}function N6(){K5=this,this.k15_1=0,this.l15_1=1,this.m15_1=2,this.n15_1=3,this.o15_1=4;var n=this,r=new Int32Array(4+w(W().wk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=W().wk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=L0(i);r[4+w(l,3)|0]=Q3(m2(),e,1),r[(4+w(l,3)|0)+1|0]=Q3(m2(),e,.72),r[(4+w(l,3)|0)+2|0]=Q3(m2(),e,1.16)}n.p15_1=r;for(var u=this,s=yc(K2(W().wk_1,W().xk_1)),f=c0(D1(s,10),16),_=un(f),h=s.j();h.k();){var c=h.l(),d=c.qb(),g=c.rb(),k=E(g.eh_1,4+w(d,3)|0);_.r2(k.zb_1,k.ac_1)}u.q15_1=_;for(var p=this,m=Ba(this.p15_1,4+w(W().wk_1.o()+W().xk_1.o()|0,3)|0),b=0,y=W().xk_1.j();y.k();){var C=y.l(),B=b;b=B+1|0;var I=L0(B),q=4+w(W().wk_1.o()+I|0,3)|0;m[q]=Q3(m2(),C,1),m[q+1|0]=Q3(m2(),C,.72),m[q+2|0]=Q3(m2(),C,1.16)}p.r15_1=m;for(var x=this,A=W().xk_1,M=Aa(),j=A.j();j.k();){var T=j.l(),R=T.eh_1;M.i(R)}x.s15_1=M;var F=this;F.t15_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}v(N6).u15=function(n,r){var t=n.li_1.xj_1.equals(L2()),a=$1().f19(n),e=(n.mi_1+a[0]|0)+a[2]|0,i=(n.ni_1+a[1]|0)+a[3]|0,l=r/e|0,u=(w(r,5)/6|0)/i|0,s=Math.min(l,u),f;if(t)f=s;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,d=Math.max(3,c),g=t?w(d,6)/5|0:d,k=d/2|0,p=Math.max(4,k),m=new O6(w(e,d)+w(p,2)|0,w(i,g)+w(p,2)|0),b=p+w(a[0],d)|0,y=p+w(a[1],g)|0;m.j19(0);var C=d/24|0,B=Math.max(1,C),I=kh(this,n),q=I.qb(),x=I.rb(),A=n.zi_1,M;A==null?M=null:M=x.t1(A);var j=M;if(j!=null){for(var T=n.qi_1.j();T.k();){var R=T.l(),F=b+w(R.io_1,d)|0,S=y+w(R.jo_1,g)|0,N=w(R.ko_1,d),G=w(R.lo_1,g),U=x.t1(R.ho_1.eh_1);m.k19(F,S,N,G,U??j)}var z=n.yi_1;if(z!=null&&!t){var X=0,K=z.length-1|0;if(X<=K)do{var Y=X;if(X=X+1|0,z[Y]){var $=Y%n.mi_1|0,Z=Y/n.mi_1|0,J=n.qi_1,H;n:{for(var Q=J.j();Q.k();){var e1=Q.l();if($>=e1.io_1&&$<(e1.io_1+e1.ko_1|0)&&Z>=e1.jo_1&&Z<(e1.jo_1+e1.lo_1|0)){H=e1;break n}}H=null}var n1=H,i1=b+($+.5)*d,L=y+(Z+.5)*g,s1=d*.3,t1;n1==null?t1=null:t1=x.t1(n1.ho_1.eh_1);var l1=t1;m.v13(i1,L,s1,(l1??j)+2|0)}}while(X<=K)}}var h1=$1().e19(n).j();n:for(;h1.k();){var v1=h1.l(),k1=x.t1(v1.uo_1),E1;if(k1==null)continue n;E1=k1;for(var f1=E1,g1=$1().j14(v1).j();g1.k();){var B1=g1.l(),c1=B1.qb(),p1=B1.rb();m.k19(b+w(c1,d)|0,y+w(p1,g)|0,d,g,f1)}v1.bp_1<0&&(m.k19(b+w(v1.vo_1,d)|0,y+w(v1.wo_1,g)|0,w(v1.xo_1,d),B,f1+1|0),m.k19(b+w(v1.vo_1,d)|0,y+w(v1.wo_1,g)|0,B,w(v1.yo_1,g),f1+1|0))}var R1=n.pi_1.j();n:for(;R1.k();){var w1=R1.l(),L1=x.t1(w1.ho_1.eh_1),j1;if(L1==null)continue n;j1=L1;var A1=j1,m1=b+w(w1.io_1,d)|0,d1=y+w(w1.jo_1,g)|0,_1=w(w1.ko_1,d),T1=w(w1.lo_1,g);if(k0().a15(w1.go_1,n.li_1)){var Q1=m1+_1/2,i0=d1+T1/2,a0=Math.min(_1,T1)/2-B;m.v13(Q1,i0,a0,A1+1|0);var n0=d/14|0,V1=Math.max(1,n0);m.v13(Q1,i0,a0-V1,A1),k0().n19(w1.go_1,n.li_1)&&m.v13(Q1,i0,a0*.58,A1+2|0)}else{m.k19(m1+B|0,d1+B|0,_1-w(B,2)|0,T1-w(B,2)|0,A1+1|0);var d0=d/14|0,O1=Math.max(1,d0);if(m.k19((m1+B|0)+O1|0,(d1+B|0)+O1|0,_1-w(B+O1|0,2)|0,T1-w(B+O1|0,2)|0,A1),k0().n19(w1.go_1,n.li_1)&&!t){var e0=0,H1=w1.lo_1;if(e0<H1)do{var J1=e0;e0=e0+1|0;var l0=0,u0=w1.ko_1;if(l0<u0)do{var s0=l0;l0=l0+1|0,m.v13(m1+(s0+.5)*d,d1+(J1+.5)*g,d*.3,A1+2|0)}while(l0<u0)}while(e0<H1)}}}return new de(m.g19_1,m.h19_1,q,m.i19_1)},v(N6).o19=function(n,r,t){return r=r===o?2880:r,t===o?this.u15(n,r):t.u15.call(this,n,r)},v(N6).p19=function(n,r){var t=n.mi_1,a=n.ni_1,e=Math.max(t,a)+3|0,i=r/e|0,l=8192/e|0,u=Math.max(3,l),s=Math.min(14,u),f=x1(i,s,40),_=f>=10,h=_?4:16,c=f/10|0,d=Math.max(1,c),g=f+(f/2|0)|0,k=w(n.mi_1,f)/w(f,4)|0,p=Math.max(1,k),m=((n.wi_1.o()+p|0)-1|0)/p|0,b=w(m,f+6|0)+f|0,y=kh(this,n),C=y.qb(),B=y.rb(),I=new O6((g+w(n.mi_1,f)|0)+f|0,(g+w(n.ni_1,f)|0)+b|0);I.j19(1);var q=0,x=n.ni_1;if(q<x)do{var A=q;q=q+1|0;var M=0,j=n.mi_1;if(M<j)n:do{var T=M;M=M+1|0;var R=n.yi_1;if((R==null?null:R[w(A,n.mi_1)+T|0])===!0)continue n;var F=n.oi_1[w(A,n.mi_1)+T|0],S=W().zk_1.t1(F),N;if(S==null)continue n;N=S;var G=N,U=g+w(T,f)|0,z=g+w(A,f)|0;if(I.k19(U,z,f,f,z2(B,F)),_){var X=n.wi_1.t1(F);I.l19(X??0,U+(f/2|0)|0,z+(f/2|0)|0,d,ph(this,G))}}while(M<j)}while(q<x);var K=0,Y=n.mi_1;if(K<=Y)do{var $=K;K=K+1|0,I.k19((g+w($,f)|0)-(($%16|0)===0?1:0)|0,g,($%16|0)===0?3:1,w(n.ni_1,f),($%16|0)===0?2:3)}while($!==Y);var Z=0,J=n.ni_1;if(Z<=J)do{var H=Z;Z=Z+1|0,I.k19(g,(g+w(H,f)|0)-((H%16|0)===0?1:0)|0,w(n.mi_1,f),(H%16|0)===0?3:1,(H%16|0)===0?2:3)}while(H!==J);var Q=0,e1=n.mi_1;if(Q<e1)do{var n1=Q;Q=Q+1|0,(n1===0||((n1+1|0)%h|0)===0)&&I.l19(n1+1|0,(g+w(n1,f)|0)+(f/2|0)|0,g/2|0,d,2)}while(Q<e1);var i1=0,L=n.ni_1;if(i1<L)do{var s1=i1;i1=i1+1|0,(s1===0||((s1+1|0)%h|0)===0)&&I.l19(s1+1|0,g/2|0,(g+w(s1,f)|0)+(f/2|0)|0,d,2)}while(i1<L);for(var t1=(g+w(n.ni_1,f)|0)+(f/2|0)|0,l1=n.wi_1.w1(),h1=Eb,v1=new D6(h1),k1=0,E1=R0(l1,v1).j();E1.k();){var f1=E1.l(),g1=k1;k1=g1+1|0;var B1=L0(g1);n:{var c1=f1.p1(),p1=f1.q1(),R1=W().zk_1.t1(c1),w1;if(R1==null)break n;w1=R1;var L1=w1,j1=g+w(w(B1%p|0,f),4)|0,A1=t1+w(B1/p|0,f+6|0)|0;I.k19(j1,A1,w(f,2),f,z2(B,c1)),I.l19(p1,j1+f|0,A1+(f/2|0)|0,d,ph(m2(),L1))}}return new de(I.g19_1,I.h19_1,C,I.i19_1)},v(N6).q19=function(n,r,t){return r=r===o?2880:r,t===o?this.p19(n,r):t.p19.call(this,n,r)},v(N6).r19=function(n){return t5.ew(n.d15_1,n.e15_1,n.f15_1,n.g15_1)};var K5;function m2(){return K5==null&&new N6,K5}function $5(n,r,t,a){this.s19_1=n,this.t19_1=r,this.u19_1=t,this.v19_1=a;var e,i,l=this.t19_1;if(1<=l&&l<=256){var u=this.u19_1;i=1<=u?u<=256:!1}else i=!1;if(i?e=this.v19_1.length===w(this.t19_1,this.u19_1):e=!1,!e){var s="Invalid design";throw b1(a1(s))}}function ea(n){fs(n,this),t0(this,ea)}function z6(n){for(;n.x19_1<n.w19_1.length&&e8(I1(n.w19_1,n.x19_1));)n.x19_1=n.x19_1+1|0}function J5(n,r,t){if(!bg(n.w19_1,r,n.x19_1))throw z0("Check failed.");return n.x19_1=n.x19_1+r.length|0,t}function Bb(n){for(var r=n.x19_1;n.x19_1<n.w19_1.length&&(bs(I1(n.w19_1,n.x19_1))||Qn("+-.eE",I1(n.w19_1,n.x19_1)));)n.x19_1=n.x19_1+1|0;return yt(h4(n.w19_1,r,n.x19_1))}function mh(n){n.x19_1=n.x19_1+1|0;for(var r=I2();;){var t=n.x19_1;n.x19_1=t+1|0;var a=I1(n.w19_1,t);if(a===34)return r.toString();if(a===92){var e=n.x19_1;n.x19_1=e+1|0;var i=I1(n.w19_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(r9(i8(h4(n.w19_1,n.x19_1,n.x19_1+4|0),16))),n.x19_1=n.x19_1+4|0):r.t6(i)}else r.t6(a)}}function Cb(n){if(n.y19_1=n.y19_1+1|0,!(n.y19_1<20))throw z0("Check failed.");n.x19_1=n.x19_1+1|0;var r=V();if(z6(n),I1(n.w19_1,n.x19_1)===93)return n.x19_1=n.x19_1+1|0,n.y19_1=n.y19_1-1|0,r;n:for(;;){r.i(n.z19()),z6(n);var t=n.x19_1;n.x19_1=t+1|0;var a=I1(n.w19_1,t);if(a===44)continue n;if(a===93)return n.y19_1=n.y19_1-1|0,r;throw z0(a1("array"))}}function Ib(n){if(n.y19_1=n.y19_1+1|0,!(n.y19_1<20))throw z0("Check failed.");n.x19_1=n.x19_1+1|0;var r=j0();if(z6(n),I1(n.w19_1,n.x19_1)===125)return n.x19_1=n.x19_1+1|0,n.y19_1=n.y19_1-1|0,r;n:for(;;){if(z6(n),I1(n.w19_1,n.x19_1)!==34)throw z0("Check failed.");var t=mh(n);z6(n);var a=n.x19_1;if(n.x19_1=a+1|0,I1(n.w19_1,a)!==58)throw z0("Check failed.");var e=n.z19();r.r2(t,e),z6(n);var i=n.x19_1;n.x19_1=i+1|0;var l=I1(n.w19_1,i);if(l===44)continue n;if(l===125)return n.y19_1=n.y19_1-1|0,r;throw z0(a1("object"))}}function bh(n,r){return d2(r,"; ",o,o,o,o,Mb)}function Y5(n,r,t){var a=J4("[\\u0000-\\u001F]+").h9(r," "),e=a1(d4(B2(a)?a:o1()));return X4(e,t)}function qb(n,r,t){var a=W().zk_1.t1(r),e;if(a==null)return N7(t);e=a;var i=e,l;n:{var u=t.j();if(!u.k()){l=null;break n}var s=u.l();if(!u.k()){l=s;break n}var f=s,_=W().zk_1.t1(f),h;_==null?h=null:h=W().tn(_.rh_1,_.sh_1,_.th_1,i);var c=h,d=c??34028235e31;do{var g=u.l(),k=W().zk_1.t1(g),p;k==null?p=null:p=W().tn(k.rh_1,k.sh_1,k.th_1,i);var m=p,b=m??34028235e31;r4(d,b)>0&&(s=g,d=b)}while(u.k());l=s}var y=l;return y??N7(t)}function Q5(n,r){for(var t=new Z2('"'),a=0,e=r.length;a<e;){var i=I1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):y2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function yh(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=l!=null&&typeof l=="string"?l:null,f=s==null?null:Gc(s),_,h=f;if((h==null?null:new u4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var d;if(u!=null&&typeof u=="string"){var g=_e.j16(u),k;g==null?k=null:k=Ab(z4(),g,t);var p=k,m;if(p==null){var b;r:{for(var y=t.j();y.k();){var C=y.l(),B,I=a1(d4(B2(u)?u:o1()));if(Ra(C.fh_1,I,!0))B=!0;else{var q=k2().ur(C),x=a1(d4(B2(u)?u:o1()));B=Ra(q,x,!0)}if(B){b=C;break r}}b=null}m=b}else m=p;d=m}else if(u!=null&&typeof u=="number"){var A;r:{for(var M=t.j();M.k();){var j=M.l();if(j.eh_1===U1(u)){A=j;break r}}A=null}d=A}else d=null;var T=d,R;if(T==null)continue n;R=T;var F=R,S=new u4(c),N=F.eh_1;a.r2(S,N)}}function Ab(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,l;n:{for(var u=t.j();u.k();){var s=u.l();if(s.oh_1===a&&s.ph_1===e&&s.qh_1===i){l=s;break n}}l=null}var f=l;if(f!=null)return f;var _=N3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var d=c.l();if(!c.k()){h=d;break n}var g=d,k=W().tn(_[0],_[1],_[2],g);do{var p=c.l(),m=W().tn(_[0],_[1],_[2],p);r4(k,m)>0&&(d=p,k=m)}while(c.k());h=d}var b=h;return b??W().al_1}function xb(n,r,t,a,e,i){for(var l=e2(r.o(),512),u=yn(r,l),s=S1(D1(u,10)),f=u.j();f.k();){var _=f.l(),h=_.length;s.i(h)}var c=new ge(s),d=ze(c).w1(),g;n:{var k=d.j();if(!k.k()){g=null;break n}var p=k.l();if(!k.k()){g=p;break n}var m=p.q1();do{var b=k.l(),y=b.q1();r4(m,y)<0&&(p=b,m=y)}while(k.k());g=p}for(var C=g,B=x1(H0(C).p1(),1,512),I=x0(),q=yn(r,l).j();q.k();)for(var x=q.l(),A=0;A<C1(x);){var M=D2(x,A);A=A+1|0;var j=e.t1(new u4(M));if(j!=null){var T=I.t1(j),R=(T??0)+1|0;I.r2(j,R)}}var F=I.w1(),S;n:{var N=F.j();if(!N.k()){S=null;break n}var G=N.l();if(!N.k()){S=G;break n}var U=G.q1();do{var z=N.l(),X=z.q1();r4(U,X)<0&&(G=z,U=X)}while(N.k());S=G}for(var K=S,Y=K==null?null:K.p1(),$=Y??Cc(e.v1()),Z=$??n4(i).eh_1,J=0,H=w(t,a),Q=new Int32Array(H);J<H;){var e1=J,n1=e1%t|0,i1=e1/t|0,L=r.n(e2(w(i1,l)/a|0,l-1|0)),s1=w(n1,B)/t|0,t1;if(s1<L.length){var l1=e.t1(new u4(I1(L,s1)));t1=l1??Z}else t1=Z;Q[e1]=t1,J=J+1|0}return Q}function Z5(n,r){this.w19_1=n,this.x19_1=r,this.y19_1=0}v(Z5).z19=function(){if(z6(this),this.x19_1>=this.w19_1.length)throw z0(a1("end"));var n=I1(this.w19_1,this.x19_1);return n===123?Ib(this):n===91?Cb(this):n===34?mh(this):n===116?J5(this,"true",!0):n===102?J5(this,"false",!1):n===110?J5(this,"null",null):Bb(this)};function G6(n){this.a1a_1=n}v(G6).ha=function(n,r){return this.a1a_1(n,r)},v(G6).compare=function(n,r){return this.ha(n,r)},v(G6).h2=function(){return this.a1a_1},v(G6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(G6).hashCode=function(){return M1(this.h2())};function Mb(n){return z4().g1a(n)+" "+k2().ur(n)}function we(n){this.h1a_1=n}v(we).p2=function(){return this.h1a_1.j()},v(we).oq=function(n){return n},v(we).q2=function(n){return this.oq(n)};function Pb(n,r){var t=r.q1(),a=n.q1();return _0(t,a)}function ge(n){this.i1a_1=n}v(ge).p2=function(){return this.i1a_1.j()},v(ge).oq=function(n){return n},v(ge).q2=function(n){return this.oq(n)};function Z3(){V5=this,this.b1a_1=400,this.c1a_1=300,this.d1a_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.e1a_1=126,this.f1a_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}v(Z3).j1a=function(n){for(var r=k0().jn(k0().in(n),n),t=k0().hn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.i(i)}var l;if(a.m()){var u=k0().ln(n);l=u??k0().hn(n)}else l=a;for(var s=l,f=V(),_=s.j();_.k();){var h=_.l();n.ak_1.r(h.eh_1)||f.i(h)}var c;return f.m()?c=s:c=f,c},v(Z3).g1a=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+on(t6(r,16),6,48).toUpperCase()},v(Z3).k1a=function(n,r,t,a){return"Design: "+Y5(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+bh(this,a)+"."},v(Z3).l1a=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+Y5(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+bh(this,e)+".")},v(Z3).m1a=function(n,r,t,a){if(a.length!==w(r,t)){var e="Invalid grid";throw b1(a1(e))}for(var i=bl(a),l=new we(i),u=ze(l).w1(),s=Pb,f=new G6(s),_=R0(u,f),h=S1(D1(_,10)),c=_.j();c.k();){var d=c.l(),g=d.p1();h.i(g)}for(var k=h,p=x0(),m=0,b=k.j();b.k();){var y=b.l(),C=m;m=C+1|0;var B=L0(C),I=new u4(B<89?I1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",B):z2(p,qb(z4(),y,p.u1())).a1_1);p.r2(y,I)}var q=I2();q.s6('{"name":').s6(Q5(this,X4(n,60))).s6(',"palette":{');for(var x=p.w1(),A=V(),M=x.j();M.k();){var j=M.l(),T=p.w1(),R;n:{for(var F=T.j();F.k();){var S=F.l();if(S.q1().equals(j.q1())){R=S;break n}}throw u2("Collection contains no element matching the predicate.")}R.p1()===j.p1()&&A.i(j)}for(var N=0,G=A.j();G.k();){var U=G.l(),z=N;N=z+1|0;var X=L0(z),K=U.p1(),Y=U.q1().a1_1;X>0&&q.t6(44);var $=W().zk_1.t1(K),Z=$??W().al_1;q.s6(Q5(z4(),$2(Y))).t6(58).s6(Q5(z4(),z4().g1a(Z)))}q.s6('},"rows":[');var J=0;if(J<t)do{var H=J;J=J+1|0,H>0&&q.t6(44),q.t6(34);var Q=0;if(Q<r)do{var e1=Q;Q=Q+1|0,q.t6(z2(p,a[w(H,r)+e1|0]).a1_1)}while(Q<r);q.t6(34)}while(J<t);return q.s6("]}").toString()},v(Z3).n1a=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var l="Invalid size";throw b1(a1(l))}if(!(e==null||e.length===w(r,t))){var u="Invalid grid";throw b1(a1(u))}var s;a.m()?s=W().wk_1:s=a;var f=s,_=this.o1a(n),h;if(_==null)throw new ea("The AI didn't return a design. Try again or reword it.");h=_;var c=h,d=j0(),g;i==null?g=null:g=this.o1a(i);var k=g,p=k==null?null:k.t1("palette"),m=p!=null&&O(p,r0)?p:null;m==null||yh(z4(),m,f,d);var b=c.t1("palette"),y=b!=null&&O(b,r0)?b:null;y==null||yh(z4(),y,f,d);var C=c.t1("name"),B=C!=null&&typeof C=="string"?C:null,I;B==null?I=null:I=Y5(z4(),B,60);var q=I,x=q??"",A=c.t1("rows"),M=A!=null&&O(A,Y0)?A:null,j;if(M==null)j=null;else{for(var T=V(),R=M.j();R.k();){var F=R.l(),S=F!=null&&typeof F=="string"?F:null;S==null||T.i(S)}j=T}var N=j,G;if(N==null)G=null;else{for(var U=V(),z=N.j();z.k();){var X=z.l();C1(X)>0&&U.i(X)}G=U}var K=G,Y=c.t1("patches"),$=Y!=null&&O(Y,Y0)?Y:null;if(!(K==null||K.m())){if(d.m())throw new ea("The AI's design had no colors.");return new $5(x,r,t,xb(this,K,r,t,d,f))}if(e!=null&&$!=null){var Z=e.slice(),J=0,H=yn($,400).j();n:for(;H.k();){var Q=H.l(),e1=Q!=null&&O(Q,r0)?Q:null,n1;if(e1==null)continue n;n1=e1;var i1=n1,L=(O(i1,r0)?i1:o1()).t1("x"),s1=L!=null&&typeof L=="number"?L:null,t1=s1==null?null:U1(s1),l1;if(t1==null)continue n;l1=t1;var h1=l1,v1=(O(i1,r0)?i1:o1()).t1("y"),k1=v1!=null&&typeof v1=="number"?v1:null,E1=k1==null?null:U1(k1),f1;if(E1==null)continue n;f1=E1;var g1=f1,B1=(O(i1,r0)?i1:o1()).t1("rows"),c1=B1!=null&&O(B1,Y0)?B1:null,p1;if(c1==null)p1=null;else{for(var R1=V(),w1=c1.j();w1.k();){var L1=w1.l(),j1=L1!=null&&typeof L1=="string"?L1:null;j1==null||R1.i(j1)}p1=R1}var A1=p1,m1;if(A1==null)continue n;m1=A1;for(var d1=m1,_1=0,T1=yn(d1,t).j();T1.k();){var Q1=T1.l(),i0=_1;_1=i0+1|0;var a0=L0(i0);r:{var n0=g1+a0|0;if(!(0<=n0&&n0<t))break r;for(var V1=0,d0=X4(Q1,r),O1=0;O1<C1(d0);){var e0=D2(d0,O1);O1=O1+1|0;var H1=V1;V1=H1+1|0;var J1=h1+H1|0,l0=d.t1(new u4(e0));0<=J1&&J1<r&&e0!==126&&l0!=null&&(Z[w(n0,r)+J1|0]=l0,J=J+1|0)}}}}if(J===0)throw new ea("The AI didn't change anything. Try describing the change differently.");return new $5(x,r,t,Z)}throw new ea("The AI's answer had no rows to build.")},v(Z3).o1a=function(n){if(n.length>6e5)return null;var r=za(n,123);if(r<0)return null;var t;try{var a=new Z5(n,r).z19(),e=a!=null&&O(a,r0)?a:null;t=e}catch(s){var i;if(s instanceof Error){var l=s;i=gv(l)}else throw s;t=i}var u=t;return cv(u)?null:u};var V5;function z4(){return V5==null&&new Z3,V5}function ia(n,r,t){this.p1a_1=n,this.q1a_1=r,this.r1a_1=t}v(ia).toString=function(){return"Grid(cols="+this.p1a_1+", rows="+this.q1a_1+", side="+this.r1a_1+")"},v(ia).hashCode=function(){var n=this.p1a_1;return n=w(n,31)+this.q1a_1|0,n=w(n,31)+this.r1a_1|0,n},v(ia).equals=function(n){return this===n?!0:!(!(n instanceof ia)||this.p1a_1!==n.p1a_1||this.q1a_1!==n.q1a_1||this.r1a_1!==n.r1a_1)};function ke(n,r,t,a,e,i){a=a===o?o0():a,e=e===o?1:e,i=i===o?16:i,this.cm_1=n,this.dm_1=r,this.em_1=t,this.fm_1=a,this.gm_1=e,this.hm_1=i}v(ke).mq=function(n,r){var t=w2(this.fm_1,w(r,this.gm_1)+n|0);return t??this.cm_1},v(ke).im=function(n,r){return this.mq((n%r|0)/this.hm_1|0,(n/r|0)/this.hm_1|0)};function Tr(n){this.s1a_1=n}v(Tr).ha=function(n,r){return this.s1a_1(n,r)},v(Tr).compare=function(n,r){return this.ha(n,r)},v(Tr).h2=function(){return this.s1a_1},v(Tr).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Tr).hashCode=function(){return M1(this.h2())};function pe(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[w(e,n)+a|0])!==!0:i=!1,i}function jb(n,r){var t=n.q1(),a=r.q1();return _0(t,a)}function Sb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=_0(i,l)}return e}}function W6(){nl=this,this.wl_1=f0([11,1,86,85,2,69,6,36,7,5,3,88]),this.xl_1=f0([11,86,1,6,7,2]),this.yl_1=f0([86,1,2,3,5,6,7,9,36]),this.zl_1=ur(K2(K2(this.wl_1,this.xl_1),this.yl_1)),this.am_1=256}v(W6).t1a=function(n){return n.equals(Ln())||n.ao()!=null},v(W6).u1a=function(n){switch(n.y1_1){case 0:return this.wl_1;case 2:return this.xl_1;case 4:return this.yl_1;default:return o0()}},v(W6).v1a=function(n,r,t){if(!this.t1a(n))return null;var a=n.ao(),e=a??16,i=((r+e|0)-1|0)/e|0,l=Math.max(1,i),u=((t+e|0)-1|0)/e|0,s=Math.max(1,u);return new ia(l,s,e)},v(W6).bm=function(n,r,t,a,e,i){if(!this.t1a(e))return null;var l=this.u1a(e),u=a.jk_1.ol_1,s;if(u==null)s=null;else{var f;l.r(u)?f=u:f=null,s=f}var _=s,h=_??this.w1a(n,r,t,l,i),c=H0(this.v1a(e,r,t)),d=a.jk_1.ql_1,g=w(c.p1a_1,c.q1a_1),k=S1(g),p=0;if(p<g)do{var m=p;p=p+1|0;var b=d.o()===g&&l.r(d.n(m))?d.n(m):h;k.i(b)}while(p<g);var y=k,C=new ke(h,null,0,y,c.p1a_1,c.r1a_1);if(!a.jk_1.pl_1)return C;for(var B={_v:0},I=0,q=n.length,x=Kr(q);I<q;){var A=I,M;(i==null?null:i[A])!==!0?M=n[A]===C.im(A,r):M=!1;var j=M;j&&(B._v=B._v+1|0),x[A]=j,I=I+1|0}var T=x;return new ke(h,B._v>0?T:null,B._v,y,c.p1a_1,c.r1a_1)},v(W6).w1a=function(n,r,t,a,e){if(a.m())return W().al_1.eh_1;var i=x0(),l=0,u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!pe(r,t,e,_,s))continue n;var h=!pe(r,t,e,_-1|0,s)||!pe(r,t,e,_+1|0,s)||!pe(r,t,e,_,s-1|0)||!pe(r,t,e,_,s+1|0);if(!h)continue n;l=l+1|0;var c=n[w(s,r)+_|0],d=i.t1(c),g=(d??0)+1|0;i.r2(c,g)}while(f<r)}while(u<t);if(l===0)return n4(a);var k=i.w1(),p=jb,m=new Tr(p),b=Sb(m),y=new Tr(b),C=H0(Ml(k,y)).p1();if(a.r(C))return C;var B;n:{var I=a.j();if(!I.k()){B=null;break n}var q=I.l();if(!I.k()){B=q;break n}var x=q,A=i.t1(x),M=A??0;do{var j=I.l(),T=i.t1(j),R=T??0;r4(M,R)<0&&(q=j,M=R)}while(I.k());B=q}var F=H0(B),S=i.t1(F);if(w(S??0,4)>=l)return F;var N=W().zk_1.t1(C),G;if(N==null)return n4(a);G=N;var U=G,z;n:{var X=a.j();if(!X.k()){z=null;break n}var K=X.l();if(!X.k()){z=K;break n}var Y=K,$=W().zk_1.t1(Y),Z;$==null?Z=null:Z=W().un(U,$);var J=Z,H=J??34028235e31;do{var Q=X.l(),e1=W().zk_1.t1(Q),n1;e1==null?n1=null:n1=W().un(U,e1);var i1=n1,L=i1??34028235e31;r4(H,L)>0&&(K=Q,H=L)}while(X.k());z=K}return H0(z)};var nl;function Fr(){return nl==null&&new W6,nl}var Eh;function Or(){if(Eh)return D;Eh=!0,Bh=new U6("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),Ch=new U6("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),Ih=new U6("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),qh=new U6("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),Ah=new U6("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),xh=new U6("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var Bh,Ch,Ih,qh,Ah,xh;function Rb(){return Or(),[Fb(),Ob(),Sh(),Db(),Nb(),zb()]}function Lb(){return Or(),rl==null&&(rl=E4(Rb())),rl}var rl;function U6(n,r,t,a,e,i){G1.call(this,n,r),this.z1a_1=t,this.a1b_1=a,this.b1b_1=e,this.c1b_1=i}function X6(){}v(X6).d1b=function(n,r){for(var t=I2(),a=0,e=n.length;a<e;){var i=I1(n,a);a=a+1|0;var l=S2(i),u=l<32||(127<=l?l<=159:!1)||l===8232||l===8233||(8234<=l?l<=8238:!1)||(8294<=l?l<=8297:!1)||l===65279||ck(i);t.t6(u?32:i)}var s=t.toString(),f=a1(d4(B2(s)?s:o1())),_=J4("\\s+").h9(f," "),h=X4(_,60),c=a1(d4(B2(h)?h:o1())),d;return C1(c)===0?d=r:d=c,d},v(X6).i15=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.d1b(n,r):t.d1b.call(this,n,r)},v(X6).e1b=function(n){var r=this.i15(n).toLowerCase(),t=J4("[^a-z0-9]+").h9(r,"_"),a=ai(X4(ai(t,p4([95])),32),p4([95])),e;return C1(a)===0?e="studcraft_mosaic":e=a,e},v(X6).f1b=function(n,r,t){return this.e1b(n)+"_"+r.mi_1+"x"+r.ni_1+"_"+t.a1b_1+"."+t.b1b_1},v(X6).g1b=function(n){for(var r=this.i15(n),t=S1(C1(r)),a=0;a<C1(r);){var e=D2(r,a);a=a+1|0;var i,l=S2(e);32<=l&&l<=126?i=e:i=63;var u=new u4(i);t.i(u)}return"StudCraft mosaic: "+d2(t,"")};var v3;function tI(){return v3}function Mh(n,r){return r.li_1.xj_1.equals(L2())}function q7(n,r,t){return w(t-r.mi_1|0,10)}function A7(n,r,t){return w(r.ni_1-t|0,10)}function N0(n,r,t){r.s6(t).s6(`\r
`)}function me(n,r,t,a){N0(n,r,"0 FILE "+t),N0(n,r,"0 "+v3.g1b(a)),N0(n,r,"0 Name: "+t),N0(n,r,"0 Author: StudCraft")}function Ph(n,r,t){for(var a=t.qi_1.j();a.k();){var e=a.l();N0(Z1,r,Z1.h1b(t,e))}for(var i=t.ri_1.j();i.k();){var l=i.l();N0(Z1,r,Z1.i1b(t,l))}}function H6(n){this.j1b_1=n}v(H6).ha=function(n,r){return this.j1b_1(n,r)},v(H6).compare=function(n,r){return this.ha(n,r)},v(H6).h2=function(){return this.j1b_1},v(H6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(H6).hashCode=function(){return M1(this.h2())};function jh(n){var r=w(U1(n)/16|0,16);return r+x1(U1(n-r+.5),3,13)|0}function Tb(n,r){var t=n.p1(),a=r.p1();return _0(t,a)}function f3(){this.e13_1="1 0 0 0 1 0 0 0 1",this.f13_1="0 0 1 0 1 0 -1 0 0",this.g13_1=8,this.h13_1=26,this.i13_1=24}v(f3).j13=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.jj_1+".dat"}},v(f3).k1b=function(n,r){var t=k2().s14(r.ho_1.eh_1),a=q7(this,n,w(2,r.io_1)+r.ko_1|0),e=k0().l1b(r.go_1,n.li_1);if(Mh(this,n))return"1 "+t+" "+a+" "+w(-((n.ni_1-1|0)-r.jo_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=A7(this,n,w(2,r.jo_1)+r.lo_1|0),l=r.lo_1>r.ko_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+l+" "+e},v(f3).h1b=function(n,r){var t;switch(r.go_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=q7(this,n,w(2,r.io_1+t|0)),e=A7(this,n,w(2,r.jo_1+t|0));return"1 "+k2().s14(r.ho_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.j13(r.go_1)},v(f3).i1b=function(n,r){var t=k2().s14(11),a;return r.ju_1?a="1 "+t+" "+q7(this,n,w(2,jh(r.hu_1)))+" 26 "+A7(this,n,w(2,U1(r.iu_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+q7(this,n,w(2,U1(r.hu_1)))+" 26 "+A7(this,n,w(2,jh(r.iu_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},v(f3).m1b=function(n,r,t){var a=I2();me(Z1,a,t,n),r.qi_1.m()||(Ph(Z1,a,r),N0(Z1,a,"0 STEP"));var e;if(Mh(Z1,r)){for(var i=r.cj_1,l=V(),u=i.j();u.k();){var s=u.l();s.ap_1===0&&l.i(s)}e=l}else e=o0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();N0(Z1,a,$1().d19(r,h))}N0(Z1,a,"0 STEP")}var c=Nu(r.pi_1.o()),d=r.ti_1.j();n:for(;d.k();){var g=d.l();if(g.aq_1)continue n;for(var k=g.bq_1,p=V(),m=k.j();m.k();){var b=m.l();b.mo_1>=1&&c.i(b.fo_1)&&p.i(b)}var y=p;if(y.m())continue n;for(var C=y.j();C.k();){var B=C.l();N0(Z1,a,Z1.k1b(r,B))}N0(Z1,a,"0 STEP")}for(var I=r.pi_1,q=V(),x=I.j();x.k();){var A=x.l();c.i(A.fo_1)&&q.i(A)}var M=q;if(!M.m()){for(var j=M.j();j.k();){var T=j.l();N0(Z1,a,Z1.k1b(r,T))}N0(Z1,a,"0 STEP")}for(var R=Ic(r.cj_1,ur(f)),F=j0(),S=R.j();S.k();){var N=S.l(),G=N.ap_1,U=F.t1(G),z;if(U==null){var X=V();F.r2(G,X),z=X}else z=U;var K=z;K.i(N)}for(var Y=F.w1(),$=Tb,Z=new H6($),J=R0(Y,Z).j();J.k();){for(var H=J.l().q1(),Q=H.j();Q.k();){var e1=Q.l();N0(Z1,a,$1().d19(r,e1))}N0(Z1,a,"0 STEP")}return N0(Z1,a,"0 NOFILE"),a.toString()},v(f3).n1b=function(n,r,t,a){return t=t===o?v3.e1b(n)+".ldr":t,a===o?this.m1b(n,r,t):a.m1b.call(this,n,r,t)},v(f3).o1b=function(n,r){var t=I2(),a=v3.e1b(n)+".mpd";me(Z1,t,a,n),r.qi_1.m()||(N0(Z1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),N0(Z1,t,"0 STEP")),N0(Z1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),N0(Z1,t,"0 STEP"),r.cj_1.m()||(N0(Z1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),N0(Z1,t,"0 STEP")),N0(Z1,t,"0 NOFILE"),r.qi_1.m()||(me(Z1,t,"backing_frame.ldr",n+" backing"),Ph(Z1,t,r),N0(Z1,t,"0 NOFILE")),me(Z1,t,"mosaic_surface.ldr",n+" surface");for(var e=r.pi_1.j();e.k();){var i=e.l();N0(Z1,t,Z1.k1b(r,i))}if(N0(Z1,t,"0 NOFILE"),!r.cj_1.m()){me(Z1,t,"mosaic_frame.ldr",n+" frame");for(var l=r.cj_1.j();l.k();){var u=l.l();N0(Z1,t,$1().d19(r,u))}N0(Z1,t,"0 NOFILE")}return t.toString()},v(f3).p1b=function(n){return((n.pi_1.o()+n.qi_1.o()|0)+n.ri_1.o()|0)+n.cj_1.o()|0};var Z1;function aI(){return Z1}function tl(){}v(tl).h15=function(n,r){var t=new Int8Array([-17,-69,-65]),a=Bt(Z1.m1b(n,r,v3.e1b(n)+".io")),e=vu([t,a]),i='{"version":"2.26.10_1","total_parts":'+Z1.p1b(r)+',"parts_db_version":200}';return n5.dw(f0([E("model.ldr",e),E("thumbnail.png",m2().r19(m2().u15(r,512))),E("errorPartList.err",Bt("[]")),E(".info",Bt(i))]))};var al;function eI(){return al}function x7(){}v(x7).f1b=function(n,r,t){return v3.f1b(n,r,t)},v(x7).q1b=function(n,r,t){var a;switch(t.y1_1){case 0:a=m2().r19(m2().o19(r));break;case 1:a=m2().r19(m2().q19(r));break;case 2:a=kn().h15(n,r);break;case 3:a=al.h15(n,r);break;case 4:a=Bt(Z1.n1b(n,r));break;case 5:a=Bt(Z1.o1b(n,r));break;default:Cn();break}return a};var be;function iI(){return be}function Fb(){return Or(),Bh}function Ob(){return Or(),Ch}function Sh(){return Or(),Ih}function Db(){return Or(),qh}function Nb(){return Or(),Ah}function zb(){return Or(),xh}function ye(n,r,t,a,e,i,l,u){this.z15_1=n,this.a16_1=r,this.b16_1=t,this.c16_1=a,this.d16_1=e,this.e16_1=i,this.f16_1=l,this.g16_1=u}function Rh(){el=this,this.r1b_1=J4("pr\\d|pat\\d")}var el;function Lh(){return el==null&&new Rh,el}function Ee(n,r,t,a,e,i){Lh(),this.s1b_1=n,this.t1b_1=r,this.u1b_1=t,this.v1b_1=a,this.w1b_1=e,this.x1b_1=i}v(Ee).y1b=function(){return Lh().r1b_1.e9(this.s1b_1)||D0(this.v1b_1," Print",!0)||D0(this.v1b_1,"Pattern",!0)},v(Ee).z1b=function(){return q4().h1c(this.v1b_1)};function la(n,r){var t=S9(S9(S9(r,9,32),10,32),13,32),a=a1(d4(B2(t)?t:o1()));return X4(a,200)}function Gb(n,r){var t=t6(r&16777215,16).toUpperCase();return on(t,6,48)}function il(){ll=this,this.i1c_1="StudCraft Rebrickable catalog 1",this.j1c_1=2e4,this.k1c_1=2e3,this.l1c_1=J4("[A-Za-z0-9.\\-]{1,40}")}v(il).m1c=function(n){var r;if(n==null||C1(n)===0?r=!0:r=!Jn(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",l=Lc(ei(n),1).j();n:for(;l.k();){var u=l.l();if(C1(u)===0)continue n;var s=Zn(u,p4([9]));switch(s.n(0)){case"S":if(s.o()!==3)return null;e=s.n(1),i=s.n(2);break;case"C":if(s.o()!==9||t.o()>=2e3)return null;var f=G0(s.n(1)),_;if(f==null)return null;_=f;var h=_,c=G0(s.n(2)),d;if(c==null)d=null;else{var g;1<=c&&c<=99999?g=c:g=null,d=g}var k=d,p;if(k==null)return null;p=k;var m=p,b,y=s.n(3);if(C1(y)===0)b=null;else{var C=G0(s.n(3)),B;if(C==null)return null;B=C,b=B}var I=b,q=s.n(4),x;q.length===6?x=q:x=null;var A=x,M=A==null?null:M8(A,16),j;if(M==null)return null;j=M;var T=j,R=s.n(5)==="1",F=G0(s.n(6)),S;if(F==null)return null;S=F;var N=new ye(h,m,I,T,R,S,s.n(7),s.n(8));t.i(N);break;case"P":if(s.o()!==7||a.o()>=2e4||!this.l1c_1.d9(s.n(1))||!this.l1c_1.d9(s.n(2))||!this.l1c_1.d9(s.n(3)))return null;var G,U=s.n(6);if(C1(U)===0)G=new Int32Array(0);else{for(var z=Zn(s.n(6),p4([44])),X=S1(D1(z,10)),K=z.j();K.k();){var Y=K.l(),$=G0(Y),Z;if($==null)return null;Z=$;var J=Z;X.i(J)}G=ka(X)}var H=G,Q=new Ee(s.n(1),s.n(2),s.n(3),s.n(5),s.n(4),H);a.i(Q);break;default:return null}}return a.m()?null:new V3(t,a,e,i)};var ll;function o3(){return ll==null&&new il,ll}function Wb(n){return n.y1b()}function Ub(n){return-n.x1b_1.length|0}function Xb(n){return n.v1b_1}function Hb(n){return n.s1b_1}function Kb(n){return function(){for(var r=n.o1c_1,t=V(),a=r.j();a.k();){var e=a.l();e.z1b()&&t.i(e)}var i=t,l=Wb,u=Ub,s=Xb;return R0(i,Oa([l,u,s,Hb]))}}function $b(){return ya(function(n){return n.v1c()},1,0,1)}function V3(n,r,t,a){o3(),this.n1c_1=n,this.o1c_1=r,this.p1c_1=t,this.q1c_1=a;for(var e=this,i=this.o1c_1,l=c0(D1(i,10),16),u=un(l),s=i.j();s.k();){var f=s.l(),_=f.s1b_1;u.r2(_,f)}e.r1c_1=u;for(var h=this,c=x0(),d=this.o1c_1.j();d.k();){var g=d.l(),k=g.t1b_1;if(!(O(c,r0)?c:o1()).r1(k)){var p=g.t1b_1;c.r2(p,g)}}h.s1c_1=c;for(var m=this,b=this.n1c_1,y=c0(D1(b,10),16),C=un(y),B=b.j();B.k();){var I=B.l(),q=I.a16_1;C.r2(q,I)}m.t1c_1=C;var x=this;x.u1c_1=r8(Kb(this))}v(V3).w1c=function(n){var r=this.r1c_1.t1(n);return r??this.s1c_1.t1(n)},v(V3).y15=function(n){return this.t1c_1.t1(n)},v(V3).v1c=function(){var n=this.u1c_1,r=Ma;return De("studChoices",1,r,$b(),null),n.q1()},v(V3).x1c=function(){return this.n1c_1.m()&&this.p1c_1==="BrickCraft"},v(V3).y1c=function(){var n;if(this.x1c()){var r=this.o1c_1,t;n:{var a;if(O(r,z1)?a=r.m():a=!1,a){t=0;break n}for(var e=0,i=r.j();i.k();){var l=i.l();l.z1b()&&(e=e+1|0,$4(e))}t=e}n=""+t+" 1x1 elements built in, with the colors each is made in (Rebrickable data, "+this.q1c_1+")"}else{var u=this.o1c_1,s;n:{var f;if(O(u,z1)?f=u.m():f=!1,f){s=0;break n}for(var _=0,h=u.j();h.k();){var c=h.l();c.z1b()&&(_=_+1|0,$4(_))}s=_}n=""+s+" 1x1 elements, "+this.n1c_1.o()+" colors, from "+this.p1c_1+" ("+this.q1c_1+")"}return n},v(V3).sx=function(){var n=I2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6(la(o3(),this.p1c_1)).t6(9).s6(la(o3(),this.q1c_1)).t6(10);for(var r=this.n1c_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.z15_1).t6(9).q8(t.a16_1).t6(9),e=t.b16_1;a.r6(e??"").t6(9).s6(Gb(o3(),t.c16_1)).t6(9).q8(t.d16_1?1:0).t6(9).q8(t.e16_1).t6(9).s6(la(o3(),t.f16_1)).t6(9).s6(la(o3(),t.g16_1)).t6(10)}for(var i=this.o1c_1.j();i.k();){var l=i.l();n.s6("P	").s6(l.s1b_1).t6(9).s6(l.t1b_1).t6(9).s6(l.u1b_1).t6(9).s6(la(o3(),l.w1b_1)).t6(9).s6(la(o3(),l.v1b_1)).t6(9).s6(yl(l.x1b_1,",")).t6(10)}return n.toString()};function Th(n,r){var t=ri(ri(r,47),92).toLowerCase();return lv(t,".gz")}function Jb(n,r){var t=a1(d4(B2(r)?r:o1())),a=lv(ti(t,"["),"]"),e=O7(kk(a,['", "','","'])),i=e??"",l=a1(d4(B2(i)?i:o1())),u=ai(l,p4([34]));return X4(u,80)}function Fh(n,r,t,a){this.z1c_1=n,this.a1d_1=r,this.b1d_1=t,this.c1d_1=a}function Oh(n,r){this.d1d_1=n,this.e1d_1=r}function ul(){sl=this,this.a1c_1=U9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.b1c_1=J4("[A-Za-z0-9.\\-]{1,40}"),this.c1c_1=J4("(\\d+) x (\\d+)"),this.d1c_1=f0(["Duplo","Sticker","Non-LEGO"]),this.e1c_1=U9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.f1c_1=Ta([E("6141","4073"),E("3070b","3070")]),this.g1c_1=Ta([E("98138","Tile Round 1 x 1"),E("6141","Plate Round 1 x 1"),E("3024","Plate 1 x 1"),E("3070b","Tile 1 x 1 with Groove"),E("3023","Plate 1 x 2"),E("3022","Plate 2 x 2"),E("3710","Plate 1 x 4"),E("3020","Plate 2 x 4"),E("3005","Brick 1 x 1"),E("3004","Brick 1 x 2"),E("3622","Brick 1 x 3"),E("3010","Brick 1 x 4")])}v(ul).h1c=function(n){var r=this.c1c_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var sl;function q4(){return sl==null&&new ul,sl}function K6(n){this.f1d_1=n}v(K6).ha=function(n,r){return this.f1d_1(n,r)},v(K6).compare=function(n,r){return this.ha(n,r)},v(K6).h2=function(){return this.f1d_1},v(K6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(K6).hashCode=function(){return M1(this.h2())};function q2(n,r){return n.n1(r)}function ua(n,r){for(;n.k();){var t=n.l();S8(t)||r(M7.g1d(t))}}function Yb(n,r,t){return function(a){var e=w2(a,n),i;e==null?i=null:i=a1(d4(B2(e)?e:o1()));var l=i,u=l??"",s=w2(a,r),f;s==null?f=null:f=a1(d4(B2(s)?s:o1()));var _=f,h=_==null?null:G0(_),c;if(h==null)return D;c=h;var d=c,g;if(q4().b1c_1.d9(u)){var k=t.q1d_1,p=k.t1(u),m;if(p==null){var b=Aa();k.r2(u,b),m=b}else m=p;m.i(d),g=D}return D}}function Qb(n,r,t,a,e,i){return function(l){var u=w2(l,n),s=u==null?null:G0(u),f;if(s==null)return D;f=s;var _=f,h=w2(l,r),c;h==null?c=null:c=a1(d4(B2(h)?h:o1()));var d=c,g;if(d==null)g=null;else{var k;d.length===6?k=d:k=null,g=k}var p=g,m=p==null?null:M8(p,16),b;if(m==null)return D;b=m;var y=b,C=t.h1d_1,B=w2(l,a),I=(B==null?null:Ra(B,"true",!0))===!0,q=w2(l,e),x=q==null?null:G0(q),A=x??0,M=w2(l,i),j=M??"",T=new Fh(y,I,A,X4(j,80));return C.r2(_,T),D}}function Zb(n,r,t,a,e,i){return function(l){var u;if(n>=0&&!Ra(w2(l,n),"true",!0))return D;var s=w2(l,r),f=s==null?null:G0(s),_;if(f==null)return D;_=f;var h=_,c=w2(l,t),d=c==null?null:G0(c),g;if(d==null)return D;g=d;var k=g,p=w2(l,a),m;if(p==="BL"){var b,y=e.i1d_1;if(!(O(y,r0)?y:o1()).r1(h)){e.i1d_1.r2(h,k);var C=e.j1d_1,B=q4(),I=w2(l,i),q=I??"",x=Jb(B,q);C.r2(h,x),b=D}m=b}else if(p==="LD"){var A,M=e.k1d_1;(O(M,r0)?M:o1()).r1(h)||(e.k1d_1.r2(h,k),A=D),m=A}return D}}function Vb(n,r,t,a){return function(e){var i=w2(e,n),l=i??"",u=w2(e,r),s=u??"",f;if(q4().b1c_1.d9(l)&&(q4().h1c(s)||q4().e1c_1.r(l))){var _=t.l1d_1,h=new Oh(X4(s,160),"");_.r2(l,h);var c=w2(e,a);c==null||t.m1d_1.r2(l,c),f=D}return D}}function ny(n,r,t){return function(a){var e=n.n1d_1,i=w2(a,r),l=i??"",u=w2(a,t),s=u??"";return e.r2(l,s),D}}function ry(n,r,t,a,e){return function(i){var l;if(n>=0&&!Ra(w2(i,n),"true",!0))return D;var u=w2(i,r),s=u??"",f=w2(i,t),_=f??"",h;if(!q4().b1c_1.d9(_))return D;var c=w2(i,a),d;if(c==="BL"){var g,k=e.o1d_1;(O(k,r0)?k:o1()).r1(s)||(e.o1d_1.r2(s,_),g=D),d=g}else if(c==="LD"){var p,m=e.p1d_1;(O(m,r0)?m:o1()).r1(s)||(e.p1d_1.r2(s,_),p=D),d=p}return D}}function ty(n,r){var t=n.z15_1,a=r.z15_1;return _0(t,a)}function $6(){q4(),this.h1d_1=x0(),this.i1d_1=x0(),this.j1d_1=x0(),this.k1d_1=x0(),this.l1d_1=x0(),this.m1d_1=x0(),this.n1d_1=x0(),this.o1d_1=x0(),this.p1d_1=x0(),this.q1d_1=x0(),this.r1d_1=cr()}v($6).s1d=function(n){return q4().a1c_1.r(Th(q4(),n))},v($6).t1d=function(n,r){var t=Th(q4(),n),a=ei(r).j();if(!a.k())return!1;var e=M7.g1d(ti(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=q2(e,"part_num"),l=q2(e,"color_id");if(i<0||l<0)return!1;ua(a,Yb(i,l,this));break;case"colors.csv":var u=q2(e,"id"),s=q2(e,"name"),f=q2(e,"rgb"),_=q2(e,"is_trans"),h=q2(e,"y2");if(u<0||s<0||f<0)return!1;ua(a,Qb(u,f,this,_,h,s));break;case"color_mappings.csv":var c=q2(e,"id"),d=q2(e,"ext_system"),g=q2(e,"ext_id"),k=q2(e,"ext_descr"),p=q2(e,"is_export_id");if(c<0||d<0||g<0)return!1;ua(a,Zb(p,c,g,d,this,k));break;case"parts.csv":var m=q2(e,"part_num"),b=q2(e,"name"),y=q2(e,"part_cat_id");if(m<0||b<0)return!1;ua(a,Vb(m,b,this,y));break;case"part_categories.csv":var C=q2(e,"id"),B=q2(e,"name");if(C<0||B<0)return!1;ua(a,ny(this,C,B));break;case"part_mappings.csv":var I=q2(e,"part_num"),q=q2(e,"ext_system"),x=q2(e,"ext_id"),A=q2(e,"is_export_id");if(I<0||q<0||x<0)return!1;ua(a,ry(A,I,x,q,this));break;default:return!1}return this.r1d_1.i(t),!0},v($6).u1d=function(n,r){if(this.q1d_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw b1(a1(t))}for(var a=j0(),e=W2().v1d().j();e.k();){var i=e.l(),l=i.z15_1;a.r2(l,i)}var u=this.i1d_1.w1().j();n:for(;u.k();){var s=u.l(),f=s.p1(),_=s.q1(),h=this.h1d_1.t1(f),c=a.t1(f),d=h==null?null:h.z1c_1,g;d==null?g=c==null?null:c.c16_1:g=d;var k=g,p;if(k==null)continue n;p=k;var m=p,b=this.k1d_1.t1(f),y;b==null?y=c==null?null:c.b16_1:y=b;var C=y,B=h==null?null:h.a1d_1,I;B==null?I=c==null?null:c.d16_1:I=B;var q=I,x=q??!1,A=h==null?null:h.b1d_1,M;A==null?M=c==null?null:c.e16_1:M=A;var j=M,T=j??0,R=h==null?null:h.c1d_1,F;R==null?F=c==null?null:c.f16_1:F=R;var S=F,N=S??"Color "+f,G=this.j1d_1.t1(f),U;if(G==null)U=null;else{var z;C1(G)>0?z=G:z=null,U=z}var X=U,K;X==null?K=c==null?null:c.g16_1:K=X;var Y=K,$;Y==null?$=h==null?null:h.c1d_1:$=Y;var Z=$,J=new ye(f,_,C,m,x,T,N,Z??"");a.r2(f,J)}var H=this.h1d_1.w1().j();n:for(;H.k();){var Q=H.l(),e1=Q.p1(),n1=Q.q1(),i1=a.t1(e1),L;if(i1==null)continue n;L=i1;var s1=L,t1=this.k1d_1.t1(e1),l1=new ye(e1,s1.a16_1,t1??s1.b16_1,n1.z1c_1,n1.a1d_1,n1.b1d_1,n1.c1d_1,s1.g16_1);a.r2(e1,l1)}for(var h1=j0(),v1=a.v1().j();v1.k();){var k1=v1.l(),E1;if(k1.z15_1>=0&&k1.a16_1>0){var f1=k1.a16_1;E1=!(O(h1,r0)?h1:o1()).r1(f1)}else E1=!1;if(E1){var g1=k1.a16_1;h1.r2(g1,k1)}}for(var B1=h1.v1(),c1=c0(D1(B1,10),16),p1=un(c1),R1=B1.j();R1.k();){var w1=R1.l(),L1=E(w1.z15_1,w1.a16_1);p1.r2(L1.zb_1,L1.ac_1)}var j1=p1,A1=this.l1d_1.m()?Gn(q4().e1c_1):Gn(this.l1d_1.u1()),m1=V(),d1=sr(A1).j();n:for(;d1.k();){var _1=d1.l(),T1=this.l1d_1.t1(_1),Q1=this.n1d_1,i0=this.m1d_1.t1(_1),a0=(O(Q1,r0)?Q1:o1()).t1(i0),n0=a0??"",V1=q4().d1c_1,d0;r:{var O1;if(O(V1,z1)?O1=V1.m():O1=!1,O1){d0=!1;break r}for(var e0=V1.j();e0.k();){var H1=e0.l();if(D0(n0,H1,!0)){d0=!0;break r}}d0=!1}if(d0)continue n;var J1=this.q1d_1.t1(_1),l0;if(J1==null)l0=null;else{for(var u0=V(),s0=J1.j();s0.k();){var m0=s0.l(),M0=j1.t1(m0);M0==null||u0.i(M0)}l0=u0}var v0=l0,W0=v0==null?null:Ur(v0),y0=W0==null?null:sr(W0),g0=y0==null?null:ka(y0),w0;if(g0==null)continue n;w0=g0;var B0=w0;if(B0.length===0)continue n;var C0=T1==null?null:T1.d1d_1,a2=C0??q4().g1c_1.t1(_1),A2=a2??"Rebrickable part "+_1,h0=this.o1d_1.t1(_1),P0=h0??q4().f1c_1.t1(_1),U0=P0??_1,Q0=this.p1d_1.t1(_1),K0=new Ee(_1,U0,Q0??_1,A2,n0,B0);if(m1.i(K0),m1.o()>=2e4)break n}if(m1.m()){var Z0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw b1(a1(Z0))}var F0=h1.v1(),f2=ty,x2=new K6(f2),i4=R0(F0,x2);return new V3(i4,m1,X4(ri(n,47),120),r)};function vl(){}v(vl).g1d=function(n){if(!Qn(n,34))return Zn(n,p4([44]));for(var r=V(),t=I2(),a=!1,e=0;e<n.length;){var i=I1(n,e);if(a&&i===34&&(e+1|0)<n.length&&I1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var l=t.toString();r.i(l),t.r8()}else t.t6(i);e=e+1|0}var u=t.toString();return r.i(u),r};var M7;function lI(){return M7}function nr(n,r,t,a){this.nr_1=n,this.or_1=r,this.pr_1=t,this.qr_1=a}v(nr).w1d=function(){return D0(this.qr_1,"Round",!0)},v(nr).x1d=function(){return!Jn(this.qr_1,"Tile",!0)&&!D0(this.qr_1,"Tile ",!0)},v(nr).toString=function(){return"StudPart(rb="+this.nr_1+", bl="+this.or_1+", ld="+this.pr_1+", name="+this.qr_1+")"},v(nr).hashCode=function(){var n=i2(this.nr_1);return n=w(n,31)+i2(this.or_1)|0,n=w(n,31)+i2(this.pr_1)|0,n=w(n,31)+i2(this.qr_1)|0,n},v(nr).equals=function(n){return this===n?!0:!(!(n instanceof nr)||this.nr_1!==n.nr_1||this.or_1!==n.or_1||this.pr_1!==n.pr_1||this.qr_1!==n.qr_1)};function Dh(n){var r=n.kr_1,t=Ma;return De("bundledByBl",1,t,uy(),null),r.q1()}function ay(){var n=ei(`
0|11|0|05131D|0|2027|Black|
1|7|1|0055BF|0|2027|Blue|
2|6|2|237841|0|2026|Green|
3|39|3|008F9B|0|2026|Dark Turquoise|
4|5|4|C91A09|0|2027|Red|
5|47|5|C870A0|0|2026|Dark Pink|
6|8|6|583927|0|2006|Brown|
7|9|7|9BA19D|0|2007|Light Gray|
8|10|8|6D6E5C|0|2006|Dark Gray|
9|62|9|B4D2E3|0|2007|Light Blue|
10|36|10|4B9F4A|0|2026|Bright Green|
11|40|11|55A5AF|0|2004|Light Turquoise|
12|25|12|F2705E|0|2000|Salmon|
13|23|13|FC97AC|0|2005|Pink|
14|3|14|F2CD37|0|2026|Yellow|
15|1|15|FFFFFF|0|2027|White|
17|38|17|C2DAB8|0|2005|Light Green|
18|33|18|FBE696|0|2005|Light Yellow|
19|2|19|E4CD9E|0|2027|Tan|
20|44|20|C9CAE2|0|2002|Light Violet|
21|46|21|D4D5C9|0|2006|Glow In Dark Opaque|
22|24|22|81007B|0|2005|Purple|
23|109|23|2032B0|0|2006|Dark Blue-Violet|
25|4|25|FE8A18|0|2026|Orange|
26|71|26|923978|0|2026|Magenta|
27|34|27|BBE90B|0|2026|Lime|
28|69|28|958A73|0|2026|Dark Tan|
29|104|29|E4ADC8|0|2026|Bright Pink|
30|157|30|AC78BA|0|2026|Medium Lavender|
31|154|31|E1D5ED|0|2026|Lavender|
33|14|33|0020A0|1|2026|Trans-Dark Blue|
34|20|34|84B68D|1|2026|Trans-Green|
35|108|35|D9E4A7|1|2026|Trans-Bright Green|
36|17|36|C91A09|1|2026|Trans-Red|
40|13|40|635F52|1|2025|Trans-Brown|Trans-Black
41|15|43|AEEFEC|1|2026|Trans-Light Blue|
42|16|42|F8F184|1|2024|Trans-Neon Green|
43|113|39|C1DFF0|1|2006|Trans-Very Lt Blue|Trans-Aqua
45|50|37|DF6695|1|2026|Trans-Dark Pink|
46|19|46|F5CD2F|1|2026|Trans-Yellow|
47|12|47|FCFCFC|1|2026|Trans-Clear|
52|51|52|A5A5CB|1|2026|Trans-Purple|
54|121|54|DAB000|1|2005|Trans-Neon Yellow|
57|18|38|FF800D|1|2025|Trans-Neon Orange|
60|57|60|645A4C|0|2005|Chrome Antique Brass|
61|52|61|6C96BF|0|2006|Chrome Blue|
62|64|62|3CB371|0|1999|Chrome Green|
63|82|63|AA4D8E|0|2018|Chrome Pink|
64|122|64|1B2A34|0|2020|Chrome Black|
68|96|68|F3CF9B|0|2002|Very Light Orange|
69|93|69|CD6298|0|2006|Light Purple|
70|88|70|582A12|0|2026|Reddish Brown|
71|86|71|A0A5A9|0|2026|Light Bluish Gray|
72|85|72|6C6E68|0|2026|Dark Bluish Gray|
73|42|73|5A93DB|0|2026|Medium Blue|
74|37|74|73DCA1|0|2005|Medium Green|
75|116|75|05131D|0|2006|Speckle Black-Copper|
76|117|76|6C6E68|0|2006|Speckle DBGray-Silver|
77|56|77|FECCCF|0|1994|Light Pink|Rose Pink
78|90|78|F6D7B3|0|2026|Light Nougat|
79|60|79|FFFFFF|0|2008|Milky White|
80|67|80|A5A9B4|0|2026|Metallic Silver|
81|70|81|899B5F|0|2002|Metallic Green|
82|65|82|DBAC34|0|2026|Metallic Gold|
84|150|84|AA7D55|0|2026|Medium Nougat|
85|89|85|3F3691|0|2026|Dark Purple|
86|91|86|7C503A|0|2006|Light Brown|
89|97|89|4C61DB|0|2005|Royal Blue|
92|28|92|D09168|0|2026|Nougat|
100|26|100|FEBABD|0|2002|Light Salmon|
110|43|110|4354A3|0|2008|Violet|
112|73|112|6874CA|0|2004|Medium Bluish Violet|Medium Violet
114|100|114|DF6695|1|2024|Glitter Trans-Dark Pink|
115|76|115|C7D23C|0|2005|Medium Lime|
117|101|117|FFFFFF|1|2023|Glitter Trans-Clear|
118|41|118|B3D7D1|0|2006|Aqua|
120|35|120|D9E4A7|0|2008|Light Lime|
125|32|125|F9BA61|0|2004|Light Orange|
129|102|129|A5A5CB|1|2025|Glitter Trans-Purple|
132|111|132|05131D|0|2013|Speckle Black-Silver|
133|151|133|05131D|0|2011|Speckle Black-Gold|
134|84|134|AE7A59|0|2008|Copper|
135|66|135|9CA3A8|0|2011|Pearl Light Gray|
137|78|137|7988A1|0|2006|Pearl Sand Blue|
142|61|142|DCBC81|0|2005|Pearl Light Gold|
143|74|41|CFE2F7|1|2018|Trans-Medium Blue|
150|119|150|ABADAC|0|2004|Pearl Very Light Gray|
151|99|151|E6E3E0|0|2013|Very Light Bluish Gray|
158|158|326|DFEEA5|0|2026|Yellowish Green|
178|81|178|B48455|0|2006|Flat Dark Gold|
179|95|179|898788|0|2026|Flat Silver|
182|98|57|F08F1C|1|2026|Trans-Orange|
183|83|183|F2F3F2|0|2021|Pearl White|
191|110|191|F8BB3D|0|2026|Bright Light Orange|
212|105|212|9FC3E9|0|2026|Bright Light Blue|
216|27|216|B31004|0|2001|Rust|
226|103|226|FFF03A|0|2026|Bright Light Yellow|
230|107|45|E4ADC8|1|2006|Trans-Pink|
232|87|232|7DBFDD|0|2007|Sky Blue|
236|114|44|96709F|1|2006|Trans-Light Purple|
272|63|272|0A3463|0|2027|Dark Blue|
288|80|288|184632|0|2026|Dark Green|
294|118|294|BDC6AD|1|2011|Glow In Dark Trans|
297|115|297|AA7F2E|0|2026|Pearl Gold|
308|120|308|352100|0|2026|Dark Brown|
320|59|320|720E0F|0|2026|Dark Red|
321|153|321|078BC9|0|2027|Dark Azure|
322|156|322|36AEBF|0|2026|Medium Azure|
323|152|323|ADC3C0|0|2026|Light Aqua|
326|155|330|9B9A5A|0|2026|Olive Green|
334|21|334|BBA53D|0|2026|Chrome Gold|
335|58|335|D67572|0|2004|Sand Red|
351|94|351|F785B1|0|2005|Medium Dark Pink|
366|29|366|FA9C1C|0|2005|Earth Orange|
373|54|373|845E84|0|2003|Sand Purple|
378|48|378|A0BCAC|0|2026|Sand Green|
379|55|379|6074A1|0|2026|Sand Blue|
383|22|383|E0E0E0|0|2026|Chrome Silver|
450|106|450|B67B50|0|1991|Fabuland Brown|
462|31|462|FFA70B|0|2007|Medium Orange|
484|68|484|A95500|0|2026|Dark Orange|
503|49|503|E6E3DA|0|2004|Very Light Gray|
1000|159|329|D9D9D9|0|2026|Glow in Dark White|
1001|245|219|9391E4|0|2007|Medium Violet|Lilac
1002|163|339|C0F500|1|2018|Glitter Trans-Neon Green|
1003|162|302|68BCC5|1|2024|Glitter Trans-Light Blue|
1004|164|231|FCB76D|1|2006|Trans-Flame Yellowish Orange|Trans Light Orange
1007|227|218|8E5597|0|2007|Reddish Lilac|Clikits Lavender
1012|160|509|EF9121|0|1987|Fabuland Orange|
1013|123|30001|F4F4F4|0|1963|Modulex White|Mx White
1014|124|30032|AFB5C7|0|1963|Modulex Light Bluish Gray|Mx Light Bluish Gray
1015|125|30002|9C9C9C|0|1963|Modulex Light Gray|Mx Light Gray
1016|126|30040|595D60|0|1963|Modulex Charcoal Gray|Mx Charcoal Gray
1017|127|31000|6B5A5A|0|1963|Modulex Tile Gray|Mx Tile Gray
1018|128|30003|4D4C52|0|1963|Modulex Black|Mx Black
1019|131|30054|330000|0|1963|Modulex Tile Brown|Mx Tile Brown
1020|134|30004|5C5030|0|1963|Modulex Terracotta|Mx Terracotta
1021|132|30009|907450|0|1963|Modulex Brown|Mx Brown
1022|133|30005|DEC69C|0|1963|Modulex Buff|Mx Buff
1023|129|30010|B52C20|0|1963|Modulex Red|Mx Red
1024|130|30033|F45C40|0|1963|Modulex Pink Red|Mx Pink Red
1025|135|30012|F47B30|0|1963|Modulex Orange|Mx Orange
1026|136|30039|F7AD63|0|1963|Modulex Light Orange|Mx Light Orange
1027|137|30035|FFE371|0|1963|Modulex Light Yellow|Mx Light Yellow
1028|138|30006|FED557|0|1963|Modulex Ochre Yellow|Mx Ochre Yellow
1029|139|30015|BDC618|0|1963|Modulex Lemon|Mx Lemon
1030|141|30014|7DB538|0|1963|Modulex Pastel Green|Mx Pastel Green
1031|140|30007|7C9051|0|1963|Modulex Olive Green|Mx Olive Green
1032|142|30034|27867E|0|1963|Modulex Aqua Green|Mx Aqua Green
1033|146|30008|467083|0|1963|Modulex Teal Blue|Mx Teal Blue
1034|143|31001|0057A6|0|1963|Modulex Tile Blue|Mx Tile Blue
1035|144|30038|61AFFF|0|1963|Modulex Medium Blue|Mx Medium Blue
1036|145|30011|68AECE|0|1963|Modulex Pastel Blue|Mx Pastel Blue
1037|147|30037|BD7D85|0|1963|Modulex Violet|Mx Violet
1038|148|30016|F785B1|0|1963|Modulex Pink|Mx Pink
1039|149|30000|FFFFFF|0|1963|Modulex Clear|Mx Clear
1040|210|30082|595D60|0|1963|Modulex Foil Dark Gray|Mx Foil Dark Gray
1041|211|30083|9C9C9C|0|1963|Modulex Foil Light Gray|Mx Foil Light Gray
1042|212|30084|006400|0|1963|Modulex Foil Dark Green|Mx Foil Dark Green
1043|213|30085|7DB538|0|1963|Modulex Foil Light Green|Mx Foil Light Green
1044|214|30086|0057A6|0|1963|Modulex Foil Dark Blue|Mx Foil Dark Blue
1045|215|30087|68AECE|0|1963|Modulex Foil Light Blue|Mx Foil Light Blue
1046|216|30088|4B0082|0|1963|Modulex Foil Violet|Mx Foil Violet
1047|217|30089|8B0000|0|1963|Modulex Foil Red|Mx Foil Red
1048|218|30090|FED557|0|1963|Modulex Foil Yellow|Mx Foil Yellow
1049|219|30091|F7AD63|0|1963|Modulex Foil Orange|Mx Foil Orange
1050|220|353|FF698F|0|2026|Coral|
1051|72||5AC4DA|0|2011|Pastel Blue|Maersk Blue
1052|222|341|F08F1C|1|2020|Glitter Trans-Orange|
1053|223|362|68BCC5|1|2026|Opal Trans-Light Blue|Satin Trans-Light Blue
1054|224|364|CE1D9B|1|2026|Opal Trans-Dark Pink|Satin Trans-Dark Pink
1055|228|360|FCFCFC|1|2026|Opal Trans-Clear|Satin White
1056|229|363|583927|1|2023|Opal Trans-Brown|Satin Trans-Black
1057|226|227|C9E788|1|2006|Trans-Light Bright Green|
1058|221|285|94E5AB|1|2006|Trans-Light Green|
1059|230|365|8320B7|1|2026|Opal Trans-Purple|Satin Trans-Purple
1060|233|367|84B68D|1|2026|Opal Trans-Bright Green|Satin Trans-Bright Green
1061|232|10366|0020A0|1|2026|Opal Trans-Dark Blue|Satin Trans-Dark Blue
1062|236|368|EBD800|0|2026|Vibrant Yellow|Neon Yellow
1063|249|346|B46A00|0|2020|Pearl Copper|Reddish Copper
1065|235|189|AC8247|0|2006|Reddish Gold|
1066|161|180|DD982E|0|2005|Curry|Dark Yellow
1067|225||AD6140|0|2004|Dark Nougat|
1068|231|123|EE5434|0|2004|Bright Reddish Orange|Dark Salmon
1069|252||D60026|0|2006|Pearl Red|
1070|254|185|0059A3|0|2009|Pearl Blue|
1071|253||008E3C|0|2006|Pearl Green|
1072|255|187|57392C|0|2006|Pearl Brown|
1073|244|83|0A1327|0|2006|Pearl Black|
1074|247||009ECE|0|2004|Duplo Blue|Little Robots Blue
1076|171|10015|FFF230|0|1992|Duplo Lime|Lemon
1077|248|510|78FC78|0|1986|Fabuland Lime|
1083|237|176|945148|0|2001|Two-tone Copper|Bionicle Copper
1084|238|178|AB673A|0|2002|Two-tone Gold|Bionicle Gold
1085|239|179|737271|0|2002|Two-tone Silver|Bionicle Silver
1088|240|370|755945|0|2026|Medium Brown|
1089|241|371|CCA373|0|2026|Warm Tan|Medium Tan
1091|172|225|FFCB78|0|2004|Warm Yellowish Orange|
1092|250|300|764D3B|0|2012|Metallic Copper|
1093|246|220|9195CA|0|2011|Light Lilac|
1094|234|284|8D73B3|1|2006|Trans-Medium Purple|
1095|251|10375|635F52|1|2026|Trans-Black|Trans-Black (2023)
1103|77|87|3E3C39|0|2026|Pearl Titanium|Pearl Dark Gray
1136|167|402|CA4C0B|0|2026|Reddish Orange|
1137|169|422|915C3C|0|2026|Sienna Brown|Sienna
1138|168|423|5E3F33|0|2026|Umber Brown|Umber
1139|170|376|F5CD2F|1|2026|Opal Trans-Yellow|Satin Trans-Yellow
1140|165||EC4612|0|1999|Neon Orange|
1141|166||D2FC43|0|1999|Neon Green|
1142|242||5D5C36|0|2001|Dark Olive Green|
1145|173|424|DD9E47|0|2026|Ochre Yellow|
1146|175|430|F6B7BF|0|2026|Warm Pink|
1147|174|431|A3A9FF|0|2026|Blue Violet|
9999|0||05131D|0|2026|[No Color/Any Color]|(Not Applicable)
`);return Tc(Fc(n,ey))}function ey(n){var r=Zn(n,p4([124]));if(r.o()!==8)return null;var t=G0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=G0(r.n(1)),l;if(i==null)return null;l=i;var u=l;if(e<0||u<=0)return null;var s=G0(r.n(2)),f=i8(r.n(3),16),_=r.n(4)==="1",h=G0(r.n(5)),c=h??0,d=r.n(6),g=r.n(7),k;C1(g)===0?k=r.n(6):k=g;var p=k;return new ye(e,u,s,f,_,c,d,p)}function iy(){return ya(function(n){return n.v1d()},1,0,2)}function ly(){for(var n=W2().v1d(),r=c0(D1(n,10),16),t=un(r),a=n.j();a.k();){var e=a.l(),i=e.a16_1;t.r2(i,e)}return t}function uy(){return ya(function(n){return Dh(n)},1,0,3)}function _3(){fl=this,this.hr_1=null,this.ir_1=null;var n=this;n.jr_1=r8(ay);var r=this;r.kr_1=r8(ly)}v(_3).y1d=function(n){var r=this.hr_1,t;if(r==null)t=null;else{var a;r!==W2().ir_1?a=r:a=null,t=a}var e=t;this.ir_1=o3().m1c(n),this.z1d(e)},v(_3).v1d=function(){var n=this.jr_1,r=Ma;return De("bundledColors",1,r,iy(),null),n.q1()},v(_3).z1d=function(n){var r=this;r.hr_1=n??this.ir_1,W().rt()},v(_3).y15=function(n){var r=this.hr_1,t=r==null?null:r.y15(n);return t??Dh(this).t1(n)},v(_3).a1e=function(){var n=this.hr_1,r;if(n==null)return this.v1d();r=n;for(var t=r,a=t.n1c_1,e=Aa(),i=a.j();i.k();){var l=i.l(),u=l.a16_1;e.i(u)}for(var s=e,f=this.v1d(),_=V(),h=f.j();h.k();){var c=h.l();s.r(c.a16_1)||_.i(c)}return K2(t.n1c_1,_)},v(_3).qt=function(n){for(var r=this.a1e(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.a16_1)||t.i(e)}for(var i=S1(D1(t,10)),l=t.j();l.k();){var u=l.l(),s=u.e16_1>=2025,f=new q1(u.a16_1,u.f16_1,ud(new r1(-16777216,0),p0(u.c16_1)),s?T0():t2(),s?1.8:4,!1,!1,!1,!1,!1);i.i(f)}return i},v(_3).lr=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return Jn(n.x1_1,"FRAME_")?n.jj_1:null}},v(_3).tt=function(n){var r=this.hr_1,t;if(r==null)return null;t=r;var a=t,e=this.lr(n),i;if(e==null)return null;i=e;var l=i,u=a.w1c(l),s=u==null?null:u.x1b_1;return s==null?null:El(s)};var fl;function W2(){return fl==null&&new _3,fl}function sy(n){return n.hh_1.y1_1}function vy(n){return n.fh_1}function G4(){ol=this,this.gn_1=U9([G3(),Wi()])}v(G4).mr=function(n){var r=n.jk_1.rl_1,t;if(r==null)return null;t=r;var a=t;if(!this.gn_1.r(n.xj_1))return null;var e=W2().hr_1,i=e==null?null:e.w1c(a);return i!=null?new nr(i.s1b_1,i.t1b_1,i.u1b_1,i.v1b_1):new nr(a,a,a,"Rebrickable part "+a)},v(G4).in=function(n){return this.mr(n)!=null?B4():n.xj_1.fs_1},v(G4).jn=function(n,r){var t;if(n.equals(B4())){var a=this.mr(r),e;if(a==null)e=null;else{var i=W2().hr_1,l=i==null?null:i.w1c(a.nr_1),u=l==null?null:l.x1b_1;e=u==null?null:El(u)}t=e}else t=W2().tt(n);return t},v(G4).eo=function(n,r,t){var a;if(n.equals(B4())){var e=this.jn(n,t),i=e==null?null:e.r(r);a=i??!0}else a=W().kn(n,r);return a},v(G4).ln=function(n){var r=this.jn(this.in(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var l=i.l(),u=W().zk_1.t1(l);u==null||e.i(u)}var s=e,f=sy;return R0(s,Oa([f,vy]))},v(G4).hn=function(n){if(n.zj_1.equals(po())){var r=this.ln(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??W().ut(Ot())}return W().ut(n.zj_1)},v(G4).jp=function(n,r){var t;if(n.equals(B4())){var a=this.mr(r),e=a==null?null:a.or_1;t=e??"3024"}else t=n.jj_1;return t},v(G4).l1b=function(n,r){var t;if(n.equals(B4())){var a=this.mr(r),e=a==null?null:a.pr_1;t=(e??"3024")+".dat"}else t=Z1.j13(n);return t},v(G4).ip=function(n,r){var t;if(n.equals(B4())){var a=this.mr(r),e=a==null?null:a.qr_1;t=e??n.kj_1}else t=n.kj_1;return t},v(G4).ps=function(n,r){var t;if(n.equals(B4())){var a=this.mr(r),e=a==null?null:a.qr_1,i=e==null?null:X4(e,28);t=i??n.lj_1}else t=n.lj_1;return t},v(G4).a15=function(n,r){var t;if(n.equals(B4())){var a=this.mr(r);t=(a==null?null:a.w1d())===!0}else t=n.qj_1;return t},v(G4).n19=function(n,r){var t;if(n.equals(B4())){var a=this.mr(r);t=(a==null?null:a.x1d())!==!1}else t=n.pj_1;return t};var ol;function k0(){return ol==null&&new G4,ol}function Dr(n){for(;n.c1e_1<n.b1e_1.length&&y2(I1(n.b1e_1,n.c1e_1),32)<=0;)n.c1e_1=n.c1e_1+1|0}function _l(n){Dr(n);var r=I1(n.b1e_1,n.c1e_1),t;return r===123?t=fy(n):r===91?t=oy(n):r===34?t=Nh(n):r===116?(n.c1e_1=n.c1e_1+4|0,t=!0):r===102?(n.c1e_1=n.c1e_1+5|0,t=!1):r===110?(n.c1e_1=n.c1e_1+4|0,t=null):t=_y(n),t}function fy(n){var r=j0();if(n.c1e_1=n.c1e_1+1|0,Dr(n),I1(n.b1e_1,n.c1e_1)===125)return n.c1e_1=n.c1e_1+1|0,r;for(;;){Dr(n);var t=Nh(n);Dr(n);var a=n.c1e_1;if(n.c1e_1=a+1|0,I1(n.b1e_1,a)!==58){var e="Bad object";throw b1(a1(e))}var i=_l(n);r.r2(t,i),Dr(n);var l=n.c1e_1;n.c1e_1=l+1|0;var u=I1(n.b1e_1,l);if(u!==44){if(u===125)return r;var s="Bad object";throw z0(a1(s))}}}function oy(n){var r=V();if(n.c1e_1=n.c1e_1+1|0,Dr(n),I1(n.b1e_1,n.c1e_1)===93)return n.c1e_1=n.c1e_1+1|0,r;for(;;){r.i(_l(n)),Dr(n);var t=n.c1e_1;n.c1e_1=t+1|0;var a=I1(n.b1e_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw z0(a1(e))}}}function Nh(n){var r=n.c1e_1;if(n.c1e_1=r+1|0,I1(n.b1e_1,r)!==34){var t="Bad string";throw b1(a1(t))}for(var a=I2();;){var e=n.c1e_1;n.c1e_1=e+1|0;var i=I1(n.b1e_1,e);if(i===34)return a.toString();if(i===92){var l=n.c1e_1;n.c1e_1=l+1|0;var u=I1(n.b1e_1,l);u===110?a.t6(10):u===116?a.t6(9):u===114?a.t6(13):u===98?a.t6(8):u===102?a.t6(12):u===117?(a.t6(r9(i8(h4(n.b1e_1,n.c1e_1,n.c1e_1+4|0),16))),n.c1e_1=n.c1e_1+4|0):a.t6(u)}else a.t6(i)}}function _y(n){for(var r=n.c1e_1;n.c1e_1<n.b1e_1.length&&(bs(I1(n.b1e_1,n.c1e_1))||Qn("+-.eE",I1(n.b1e_1,n.c1e_1)));)n.c1e_1=n.c1e_1+1|0;return yt(h4(n.b1e_1,r,n.c1e_1))}function hl(n){this.b1e_1=n,this.c1e_1=0}v(hl).d1e=function(){var n=_l(this);if(Dr(this),this.c1e_1!==this.b1e_1.length){var r="Trailing data";throw b1(a1(r))}return n};function zh(n,r,t,a,e){this.q10_1=n,this.r10_1=r,this.s10_1=t,this.t10_1=a,this.u10_1=e}function Gh(n,r,t,a,e){this.v10_1=n,this.w10_1=r,this.x10_1=t,this.y10_1=a,this.z10_1=e}function Wh(n,r,t,a,e,i,l,u,s,f){this.g10_1=n,this.h10_1=r,this.i10_1=t,this.j10_1=a,this.k10_1=e,this.l10_1=i,this.m10_1=l,this.n10_1=u,this.o10_1=s,this.p10_1=f}function h3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:o1()}function sa(n,r){var t=n.t1(r);return U1(t!=null&&typeof t=="number"?t:o1())}function cl(){}v(cl).e1e=function(n){for(var r=new hl(n).d1e(),t=r!=null&&O(r,r0)?r:o1(),a=t.t1("parts"),e=a!=null&&O(a,Y0)?a:o1(),i=S1(D1(e,10)),l=e.j();l.k();){var u=l.l(),s=h3(u,"id"),f=h3(u,"name"),_=Cp(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(u1(d.x1_1,u.t1("studcraft"))){h=d;break n}}h=null}var g=new zh(s,f,h,h3(u,"role"),h3(u,"bl"));i.i(g)}for(var k=i,p=t.t1("colors"),m=p!=null&&O(p,Y0)?p:o1(),b=S1(D1(m,10)),y=m.j();y.k();){var C=y.l(),B=new Gh(sa(C,"rb"),sa(C,"bl"),sa(C,"ld"),h3(C,"name"),u1(C.t1("finish"),"special"));b.i(B)}for(var I=b,q=t.t1("sets"),x=q!=null&&O(q,Y0)?q:o1(),A=S1(D1(x,10)),M=x.j();M.k();){for(var j=M.l(),T=j.t1("counts"),R=T!=null&&O(T,r0)?T:o1(),F=h3(j,"num"),S=h3(j,"number"),N=h3(j,"name"),G=sa(j,"year"),U=h3(j,"theme"),z=sa(j,"pieces"),X=h3(j,"category"),K=u1(j.t1("lowYield"),!0),Y=sa(R,"surface1x1"),$=j.t1("inv"),Z=$!=null&&O($,Y0)?$:o1(),J=0,H=Z.o(),Q=new Int32Array(H);J<H;){var e1=J;Q[e1]=U1(Z.n(e1)),J=J+1|0}var n1=new Wh(F,S,N,G,U,z,X,K,Y,Q);A.i(n1)}var i1=A;return new Uh(k,I,i1)};var dl;function uI(){return dl}function Uh(n,r,t){this.b10_1=n,this.c10_1=r,this.d10_1=t;for(var a=this,e=this.d10_1,i=c0(D1(e,10),16),l=un(i),u=e.j();u.k();){var s=u.l(),f=s.g10_1;l.r2(f,s)}a.e10_1=l;for(var _=this,h=this.d10_1,c=S1(D1(h,10)),d=h.j();d.k();){var g=d.l(),k=g.m10_1;c.i(k)}_.f10_1=Ur(c)}function Be(){this.zz_1=null}v(Be).f1e=function(){return this.zz_1},v(Be).g1e=function(n){var r=this.zz_1,t;if(r==null){var a=dl.e1e(n);Nr.zz_1=a,t=a}else t=r;return t},v(Be).a10=function(){var n=this.zz_1,r;n:if(n==null){var t="Set data is not loaded";throw z0(a1(t))}else{r=n;break n}return r};var Nr;function sI(){return Nr}function c3(n,r){this.l11_1=n,this.m11_1=r}v(c3).toString=function(){return"PoolKey(part="+this.l11_1.toString()+", colorId="+this.m11_1+")"},v(c3).hashCode=function(){var n=this.l11_1.hashCode();return n=w(n,31)+this.m11_1|0,n},v(c3).equals=function(n){return this===n?!0:!(!(n instanceof c3)||!this.l11_1.equals(n.l11_1)||this.m11_1!==n.m11_1)};function J6(n){this.h1e_1=n}v(J6).ha=function(n,r){return this.h1e_1(n,r)},v(J6).compare=function(n,r){return this.ha(n,r)},v(J6).h2=function(){return this.h1e_1},v(J6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(J6).hashCode=function(){return M1(this.h2())};function hy(n,r){var t=n.p1(),a=r.p1();return _0(t,a)}function cy(n){return n.p1()+":"+n.q1()}function P7(){this.uz_1=null}v(P7).i1e=function(n,r,t){var a=x0(),e=x0(),i=r.w1().j();n:for(;i.k();){var l=i.l(),u=l.p1(),s=l.q1(),f=n.e10_1.t1(u),_;if(f==null)continue n;_=f;for(var h=_,c=h.p10_1,d=0;(d+3|0)<c.length;){var g=n.b10_1.n(c[d]),k=n.c10_1.n(c[d+1|0]).w10_1,p=w(c[d+2|0]+(t?c[d+3|0]:0)|0,s),m=g.s10_1;if(m!=null&&p>0){var b=new c3(m,k),y=a.t1(b),C=(y??0)+p|0;if(a.r2(b,C),g.q10_1==="85861"){var B=e.t1(k),I=(B??0)+p|0;e.r2(k,I)}}d=d+4|0}}return new Ce(a,e)},v(P7).vz=function(n){var r=n.jl_1.w1(),t=hy,a=new J6(t),e=R0(r,a),i=d2(e,o,o,o,o,o,cy)+"|"+n.kl_1,l=this.uz_1;if(l!=null){if(l.zb_1===i)return l.ac_1}var u=this.i1e(Nr.a10(),n.jl_1,n.kl_1);return d3.uz_1=E(i,u),u};var d3;function vI(){return d3}function Ce(n,r){this.ep_1=n,this.fp_1=r}v(Ce).gp=function(n,r){var t=this.ep_1.t1(new c3(n,r));return t??0},v(Ce).wz=function(n){for(var r=x0(),t=this.ep_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.lx_1.r(e.l11_1)){var l=e.m11_1,u=r.t1(e.m11_1),s=(u??0)+i|0;r.r2(l,s)}}return r},v(Ce).f11=function(n){for(var r=0,t=this.ep_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),l=a.q1();r=e+(n.lx_1.r(i.l11_1)?l:0)|0}return r};function Xh(n,r){this.j1e_1=n,this.k1e_1=r}function dy(n,r){var t=n.m1e_1;if(t!=null){if(t.zb_1===r)return t.ac_1}for(var a=r.d10_1,e=V(),i=a.j();i.k();){var l=i.l();l.n10_1||e.i(l)}for(var u=S1(D1(e,10)),s=e.j();s.k();){var f=s.l(),_=E(f,d3.i1e(r,Bu(E(f.g10_1,1)),!1).wz(_7()));u.i(_)}var h=u;return n.m1e_1=E(r,h),h}function zr(n){this.n1e_1=n}v(zr).ha=function(n,r){return this.n1e_1(n,r)},v(zr).compare=function(n,r){return this.ha(n,r)},v(zr).h2=function(){return this.n1e_1},v(zr).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(zr).hashCode=function(){return M1(this.h2())};function wy(n,r){var t=n.k1e_1,a=r.k1e_1;return _0(t,a)}function gy(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=w(r.j1e_1.l10_1,r.k1e_1),l=w(t.j1e_1.l10_1,t.k1e_1);e=_0(i,l)}return e}}function va(){this.l1e_1=11,this.m1e_1=null}v(va).o1e=function(n){for(var r=x0(),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0;var i=r.t1(e),l=(i??0)+1|0;r.r2(e,l)}return r},v(va).p1e=function(n,r,t){if(r==null||n.m())return o0();for(var a=V(),e=dy(this,r).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=1,f=!0,_=n.w1().j();n:for(;_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=u.t1(c),k=g??0;if(k<=0){f=!1;break n}var p=s,m=((d+k|0)-1|0)/k|0;if(s=Math.max(p,m),s>11){f=!1;break n}}f&&a.i(new Xh(l,s))}var b=wy,y=new zr(b),C=gy(y),B=new zr(C);return yn(R0(a,B),t)},v(va).q1e=function(n,r,t,a){return r=r===o?Nr.f1e():r,t=t===o?3:t,a===o?this.p1e(n,r,t):a.p1e.call(this,n,r,t)},v(va).r1e=function(n){return(n.k1e_1>1?""+n.k1e_1+" of ":"")+(n.j1e_1.h10_1+" "+n.j1e_1.i10_1)};var Ie;function fI(){return Ie}var Hh;function ky(){if(Hh)return D;Hh=!0,Kh=new rr("US",0,"en-us","United States (en-us)"),py=new rr("UK",1,"en-gb","United Kingdom (en-gb)"),my=new rr("DE",2,"de-de","Germany (de-de)"),by=new rr("FR",3,"fr-fr","France (fr-fr)"),yy=new rr("DK",4,"da-dk","Denmark (da-dk)"),Ey=new rr("CA",5,"en-ca","Canada (en-ca)"),By=new rr("AU",6,"en-au","Australia (en-au)"),Cy=new rr("JP",7,"ja-jp","Japan (ja-jp)")}var Kh,py,my,by,yy,Ey,By,Cy;function rr(n,r,t,a){G1.call(this,n,r),this.di_1=t,this.ei_1=a}function Iy(){return ky(),Kh}function qy(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function j7(n,r,t){this.mn_1=n,this.nn_1=r,this.on_1=t}v(j7).pn=function(n,r,t,a,e,i,l){var u=0;if(u<l)do{var s=u;u=u+1|0;var f=w(e+s|0,this.mn_1)+a|0,_=this.on_1,h=r+w(s,t)|0,c=f+i|0,d=_;l2(d,n,h,f,c)}while(u<l)};function qe(){}v(qe).qn=function(n){return n>>16&255},v(qe).rn=function(n){return n>>8&255},v(qe).sn=function(n){return n&255};var Ae;function oI(){return Ae}function w3(n){if(Zr(n)||bu(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=Vw(t*100),i=v4(e,p0(100)).toString(),l=nu(e,p0(100));a=i+"."+on(l.toString(),2,48)}else{var u=t.toString(),s=Bs(pk(u,46)),f=mk(bk(u,46,""),3,48),_=R2(s,p0(100)),h=Y2(_,Bs(h4(f,0,2))),c=y2(I1(f,2),53)>=0?1:0,d=Y2(h,p0(c)),g=v4(d,p0(100)).toString(),k=nu(d,p0(100));a=g+"."+on(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function tr(n,r,t,a,e,i,l,u,s,f,_,h,c){c=c===o?"":c,this.s1e_1=n,this.t1e_1=r,this.u1e_1=t,this.v1e_1=a,this.w1e_1=e,this.x1e_1=i,this.y1e_1=l,this.z1e_1=u,this.a1f_1=s,this.b1f_1=f,this.c1f_1=_,this.d1f_1=h,this.e1f_1=c}v(tr).f1f=function(){var n=x1(this.s1e_1,16,1024),r=x1(this.t1e_1,16,1024),t=$a(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.u1e_1){a=i;break n}}throw u2("Collection contains no element matching the predicate.")}var l=a,u=ho(),s;n:{for(var f=u.j();f.k();){var _=f.l();if(_.x1_1===this.v1e_1){s=_;break n}}throw u2("Collection contains no element matching the predicate.")}var h=s,c=k6(),d;n:{for(var g=c.j();g.k();){var k=g.l();if(k.x1_1===this.w1e_1){d=k;break n}}throw u2("Collection contains no element matching the predicate.")}var p=d,m=Pi(),b;n:{for(var y=m.j();y.k();){var C=y.l();if(C.x1_1===this.x1e_1){b=C;break n}}throw u2("Collection contains no element matching the predicate.")}var B=b,I=Hr(this.y1e_1,0,32),q=this.z1e_1,x=this.a1f_1,A=Hr(this.b1f_1,-.35,.35),M=Hr(this.c1f_1,.7,1.5),j=Hr(this.d1f_1,.5,1.6),T=dn().mx(this.e1f_1),R=T??dn().au_1;return new T4(n,r,o,l,h,p,o,o,I,q,B,x,A,M,j,R)};function $h(n,r){for(var t=K2(r.qi_1,r.pi_1),a=V(),e=t.j();e.k();){var i=e.l(),l=f0([i.fo_1,i.io_1,i.jo_1,i.ko_1,i.lo_1,i.ho_1.eh_1,i.mo_1,k0().a15(i.go_1,r.li_1)?1:0,k0().n19(i.go_1,r.li_1)?1:0]);Y4(a,l)}return a}function ar(n){var r=n.g1f_1,t;n:if(r==null){var a="No mosaic yet";throw z0(a1(a))}else{t=r;break n}return t}function Jh(n,r){var t=Lb(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw u2("Collection contains no element matching the predicate.")}return a}function w4(n){var r=n.j1f_1,t;n:if(r==null){var a="No edit session";throw z0(a1(a))}else{t=r;break n}return t}function wl(n,r){var t=fb(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var l=a;return l??hh()}function Yh(n,r){var t;return r>=0?t=r:t=null,t}function gl(n,r){var t=z4(),a=k6(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===r){e=l;break n}}e=null}var u=e;return t.j1a(new T4(o,o,o,o,o,u??Ot()))}function Y6(n){this.k1f_1=n}v(Y6).ha=function(n,r){return this.k1f_1(n,r)},v(Y6).compare=function(n,r){return this.ha(n,r)},v(Y6).h2=function(){return this.k1f_1},v(Y6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,W1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Y6).hashCode=function(){return M1(this.h2())};function Ay(n){return function(r){var t=n.message;r.n1f("shortage",t??"Your sets don't have enough pieces.");var a=n.ty_1;r.o1f("fitW",a??0);var e=n.uy_1;return r.o1f("fitH",e??0),D}}function xy(n){return function(r){return r.o1f("width",n.mi_1),r.o1f("height",n.ni_1),r.p1f("pieces",$h(y1(),n)),D}}function My(n){return function(r){var t=n.message;return r.n1f("shortage",t??""),D}}function Py(n){return'{"code":'+n.vx_1+',"title":"'+n.wx_1+'","detail":"'+n.xx_1+'","blending":'+n.ay_1+',"frame":'+n.cy_1+',"hanger":'+n.dy_1+"}"}function jy(n){return function(){return n}}function Sy(n,r){return n.q1f(Ry(r)),D}function Ry(n){return function(r){return r.n1f("name",n),D}}function Ly(n,r){return n.q1f(Ty(r)),D}function Ty(n){return function(r){return r.n1f("num",n.g10_1),r.n1f("number",n.h10_1),r.n1f("name",n.i10_1),r.o1f("year",n.j10_1),r.n1f("category",n.m10_1),r.o1f("pieces",n.l10_1),r.o1f("studs",n.o10_1),r.r1f("lowYield",n.n10_1),D}}function Fy(n,r){return n.q1f(Oy(r)),D}function Oy(n){return function(r){return r.n1f("id",n.x1_1),r.n1f("title",n.jx_1),r.n1f("detail",n.kx_1),D}}function Dy(n){return function(r){r.s1f("categories",n.f10_1,Sy),r.s1f("sets",n.d10_1,Ly);var t=x_();return r.s1f("styles",t,Fy),D}}function Ny(n){n.o1f("capacity",0),n.o1f("total",0),n.r1f("fits",!1),n.o1f("fitW",0),n.o1f("fitH",0);var r=o0();return n.s1f("colors",r,zy),D}function zy(n,r){return D}function Gy(n,r){var t=r.q1(),a=n.q1();return _0(t,a)}function Wy(n,r){return n.q1f(Uy(r)),D}function Uy(n){return function(r){return r.o1f("id",n.p1()),r.o1f("qty",n.q1()),D}}function Xy(n,r,t,a,e,i,l,u,s){return function(f){f.o1f("capacity",n.rz_1),f.o1f("needed",n.qz_1),f.r1f("fits",n.pz_1);var _=r,h=_==null?null:_.zb_1;f.o1f("fitW",h??0);var c=r,d=c==null?null:c.ac_1;f.o1f("fitH",d??0),f.o1f("total",qc(t.ep_1.v1()));var g=I4.h11(a,e,i,l,u);return g==null||f.n1f("message",g),f.s1f("colors",s,Wy),D}}function Hy(n){return function(r){return r.r1f("ok",!0),r.n1f("text",n.sx()),r.n1f("summary",n.y1c()),D}}function Ky(n){return function(r){r.r1f("ok",!1);var t=n.message;return r.n1f("error",t??"That file has no Rebrickable elements."),D}}function $y(n,r){return n.q1f(Jy(r)),D}function Jy(n){return function(r){return r.n1f("rb",n.s1b_1),r.n1f("bl",n.t1b_1),r.n1f("name",n.v1b_1),r.o1f("colors",n.x1b_1.length),D}}function Yy(n){return function(r){return r.s1f("items",n,$y),D}}function Qy(n){for(var r=W().zk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();W().st(e.eh_1)||t.i(e)}var i=t;return n.s1f("items",i,Zy),D}function Zy(n,r){return n.q1f(Vy(r)),D}function Vy(n){return function(r){return r.o1f("id",n.eh_1),r.n1f("name",n.fh_1),r.n1f("blName",k2().ur(n)),r.o1f("ldraw",k2().s14(n.eh_1)),r.o1f("r",n.oh_1),r.o1f("g",n.ph_1),r.o1f("b",n.qh_1),r.n1f("tier",n.hh_1.x1_1),D}}function nE(n){return function(r){return r.n1f("name",n.s19_1),r.p1f("cells",bl(n.v19_1)),D}}function rE(n){return function(r){var t=n.message;return r.n1f("error",t??"The answer could not be read."),D}}function tE(n,r){return function(t){t.o1f("qty",n.n18_1),t.n1f("part",n.l18_1.jj_1),t.n1f("name",n.l18_1.kj_1);var a;if(n.m18_1===r)a="";else{var e=W().zk_1.t1(n.m18_1),i=e==null?null:e.fh_1;a=i??""}return t.n1f("color",a),D}}function aE(n){return function(r,t){return r.q1f(tE(t,n)),D}}function eE(n,r,t,a,e){return function(i){return i.o1f("width",n.e18_1),i.o1f("height",n.f18_1),i.o1f("parts",n.o18()),i.o1f("outsideWidth",n.p18()),i.o1f("outsideHeight",n.q18()),i.t1f("pab",n.r18()),i.t1f("bricklink",n.s18()),i.n1f("xml",n.t18()),i.n1f("xmlUSED",n.u18(f_())),i.n1f("xmlMIXED",n.u18(o_())),i.n1f("text",n.v18(r,t,a)),i.s1f("lines",n.d18_1,aE(e)),D}}function iE(n){var r=W().wk_1;n.s1f("colors",r,lE);var t=W().xk_1;n.s1f("setColors",t,sE);var a=$a();n.s1f("styles",a,fE),n.p1f("frameColors",$1().km_1);var e=qp().kt_1;n.s1f("backings",e,_E);var i=k6();n.s1f("palettes",i,cE);var l=Pi();n.s1f("rarities",l,wE);var u=Xo().vt_1;n.s1f("sizes",u,kE);var s=pi();n.s1f("csvFormats",s,mE);var f=vi();return n.s1f("marketplaces",f,yE),D}function lE(n,r){return n.q1f(uE(r)),D}function uE(n){return function(r){return r.o1f("id",n.eh_1),r.n1f("name",n.fh_1),r.n1f("blName",k2().ur(n)),r.o1f("ldraw",k2().s14(n.eh_1)),r.o1f("r",n.oh_1),r.o1f("g",n.ph_1),r.o1f("b",n.qh_1),r.n1f("tier",n.hh_1.x1_1),D}}function sE(n,r){return n.q1f(vE(r)),D}function vE(n){return function(r){return r.o1f("id",n.eh_1),r.n1f("name",n.fh_1),r.n1f("blName",k2().ur(n)),r.o1f("ldraw",k2().s14(n.eh_1)),r.o1f("r",n.oh_1),r.o1f("g",n.ph_1),r.o1f("b",n.qh_1),r.n1f("tier",n.hh_1.x1_1),D}}function fE(n,r){return n.q1f(oE(r)),D}function oE(n){return function(r){return r.n1f("id",n.x1_1),r.n1f("title",n.cs_1),r.n1f("description",n.es_1),D}}function _E(n,r){return n.q1f(hE(r)),D}function hE(n){return function(r){r.n1f("id",n.x1_1),r.n1f("title",n.xn_1),r.n1f("description",n.zn_1),r.p1f("plateColors",Fr().u1a(n));var t=n.ao();return r.o1f("side",t??0),D}}function cE(n,r){return n.q1f(dE(r)),D}function dE(n){return function(r){return r.n1f("id",n.x1_1),r.n1f("title",n.it_1),r.n1f("description",n.jt_1),D}}function wE(n,r){return n.q1f(gE(r)),D}function gE(n){return function(r){return r.n1f("id",n.x1_1),r.n1f("title",n.nt_1),r.n1f("description",n.pt_1),D}}function kE(n,r){return n.q1f(pE(r)),D}function pE(n){return function(r){return r.n1f("label",n.wt_1),r.o1f("w",n.xt_1),r.o1f("h",n.yt_1),r.n1f("tag",n.zt_1),D}}function mE(n,r){return n.q1f(bE(r)),D}function bE(n){return function(r){return r.n1f("id",n.x1_1),r.n1f("title",n.xq_1),r.n1f("description",n.yq_1),D}}function yE(n,r){return n.q1f(EE(r)),D}function EE(n){return function(r){return r.n1f("id",n.x1_1),r.n1f("title",n.wf_1),r.n1f("badge",n.xf_1),r.n1f("howTo",n.ag_1),D}}function BE(n,r){return n.q1f(CE(r)),D}function CE(n){return function(r){return r.n1f("text",n),D}}function IE(n,r){return n.q1f(qE(r)),D}function qE(n){return function(r){return r.n1f("number",n.az_1),r.n1f("name",n.bz_1),r.o1f("qty",n.cz_1),r.o1f("used",n.dz_1),D}}function AE(n,r){return n.q1f(xE(r)),D}function xE(n){return function(r){return r.n1f("part",n.vy_1.jj_1),r.n1f("partName",n.vy_1.lj_1),r.o1f("colorId",n.wy_1.eh_1),r.n1f("colorName",n.wy_1.fh_1),r.o1f("available",n.xy_1),r.o1f("used",n.yy_1),D}}function ME(n){return function(r){return r.o1f("used",n.fz_1),r.o1f("available",n.gz_1),r.o1f("left",n.gz_1-n.fz_1|0),r.o1f("shortage",n.hz_1),r.t1f("additionalPab",n.iz_1),r.t1f("additionalBl",n.jz_1),r.t1f("ownedValue",n.kz_1),r.s1f("notes",n.oz_1,BE),r.s1f("sets",n.nz_1,IE),r.s1f("lines",n.ez_1,AE),D}}function PE(n,r){return n.q1f(jE(r)),D}function jE(n){return function(r){return r.t1f("x",n.hu_1),r.t1f("y",n.iu_1),D}}function SE(n,r){return function(t){t.n1f("part",k0().jp(n.pg_1,r.li_1)),t.n1f("partName",k0().ip(n.pg_1,r.li_1)),t.o1f("colorId",n.qg_1.eh_1),t.n1f("colorName",n.qg_1.fh_1),t.o1f("qty",n.rg_1),t.n1f("rarity",n.sg_1.yr_1),t.r1f("legal",n.tg_1),t.r1f("structural",n.pg_1.rj_1),t.t1f("pabUnit",n.ug_1),t.t1f("blUnit",n.vg_1),t.t1f("pabTotal",n.wg_1),t.t1f("blTotal",n.xg_1),t.o1f("code",n.yg_1),t.o1f("owned",n.bh_1);var a=n.zg_1;return a==null||t.n1f("alt",a.fh_1),D}}function RE(n){return function(r,t){return r.q1f(SE(t,n)),D}}function LE(n){return function(r){var t=n.vi_1;return r.t1f("pab",t.kk_1),r.t1f("bl",t.lk_1),r.t1f("surface",t.mk_1),r.t1f("backing",t.nk_1),r.t1f("rare",t.ok_1),r.t1f("multiSave",t.pk_1),r.t1f("perStud",t.qk_1),r.o1f("pieces",t.rk_1),r.o1f("lots",t.sk_1),r.o1f("common",t.tk_1),r.o1f("uncommon",t.uk_1),r.o1f("rarePct",t.vk_1),D}}function TE(n,r){return n.q1f(FE(r)),D}function FE(n){return function(r){return r.n1f("severity",n.lp_1.x1_1),r.n1f("category",n.mp_1.nu_1),r.n1f("title",n.np_1),r.n1f("detail",n.op_1),D}}function OE(n){return function(r){var t=n.si_1;return r.r1f("legal",t.gs_1),r.o1f("score",t.hs_1),r.s1f("checks",t.is_1,TE),D}}function DE(n,r){return function(t){return t.n1f("part",k0().ps(n.pg_1,r.li_1)),t.o1f("colorId",n.qg_1.eh_1),t.n1f("colorName",n.qg_1.fh_1),t.o1f("qty",n.rg_1),t.o1f("code",n.yg_1),D}}function NE(n){return function(r,t){return r.q1f(DE(t,n)),D}}function zE(n,r){return function(t){t.o1f("n",n.wp_1),t.n1f("title",n.xp_1),t.n1f("subtitle",n.yp_1),t.n1f("tag",n.zp_1),t.r1f("structural",n.aq_1);for(var a=n.bq_1,e=S1(D1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.fo_1;e.i(u)}return t.p1f("ids",e),t.o1f("pinCount",n.cq_1.o()),t.p1f("focus",f0([n.fq_1.qu_1,n.fq_1.ru_1,n.fq_1.su_1,n.fq_1.tu_1])),t.s1f("parts",n.dq_1,NE(r)),D}}function GE(n){return function(r,t){return r.q1f(zE(t,n)),D}}function WE(n,r){return n.q1f(UE(r)),D}function UE(n){return function(r){return r.n1f("id",n.bg_1.x1_1),r.n1f("title",n.bg_1.wf_1),r.n1f("badge",n.bg_1.xf_1),r.t1f("total",n.cg_1),r.t1f("save",n.fg_1),r.n1f("url",n.gg_1),D}}function XE(n,r){return n.q1f(HE(r)),D}function HE(n){return function(r){return r.n1f("title",n.jg_1),r.n1f("detail",n.kg_1),r.t1f("save",n.lg_1),D}}function KE(n,r){return n.q1f($E(r)),D}function $E(n){return function(r){return r.n1f("num",n.j1e_1.g10_1),r.o1f("copies",n.k1e_1),r.n1f("label",Ie.r1e(n)),D}}function JE(n,r,t){return function(a){a.o1f("width",n.mi_1),a.o1f("height",n.ni_1);var e=n.oi_1,i=Qr(e);a.p1f("grid",i),a.p1f("pieces",$h(y1(),n));var l;(n.li_1.jk_1.vl()||n.li_1.jk_1.rl_1!=null||n.li_1.jk_1.sl_1!=null)&&(a.n1f("extras",n.li_1.jk_1.sx()),l=D);var u=$1().e19(n),s;if(!u.m()){for(var f=V(),_=u.j();_.k();){var h=_.l(),c=f0([h.vo_1,h.wo_1,h.xo_1,h.yo_1,h.uo_1,h.bp_1]);Y4(f,c)}a.p1f("frame",f);var d=$1().f19(n),g=Qr(d);a.p1f("frameMargins",g),a.o1f("frameParts",n.cj_1.o()),s=D}var k=n.zi_1;k==null||(a.o1f("plateColor",k),a.o1f("plateSaved",n.bj_1)),a.p1f("plateChoices",Fr().u1a(n.li_1.yj_1));var p=n.xi_1;p==null||(a.u1f("setReport"),a.q1f(ME(p))),a.s1f("pins",n.ri_1,PE),a.s1f("bom",n.ui_1,RE(n)),a.u1f("pricing"),a.q1f(LE(n)),a.o1f("level",a4.oy(n).vx_1),a.u1f("validation"),a.q1f(OE(n)),a.s1f("steps",n.ti_1,GE(n)),a.s1f("quotes",r,WE),a.s1f("suggestions",t,XE);var m=n.li_1.jk_1.il_1?o0():Ie.q1e(Ie.o1e(n.oi_1));return a.s1f("setIdeas",m,KE),D}}function g4(n){return ag(Ud(n),16)}function Qh(n){return""+n.fo_1+","+n.go_1.x1_1+","+n.ho_1.eh_1+","+n.io_1+","+n.jo_1+","+n.ko_1+","+n.lo_1+","+n.mo_1+","+n.no_1+","+n.oo_1+","+n.po_1.x1_1+","+n.qo_1+","+g4(n.ro_1)+","+g4(n.so_1)}function Zh(n){var r=g4(n.ug_1),t=g4(n.vg_1),a=g4(n.wg_1),e=g4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+g4(n.ah_1)}function A4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?G3():e,i=i===o?i3():i,new tr(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function V4(n,r,t,a,e,i,l,u,s,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?G3():t,a=a===o?i3():a,e=e===o?Ot():e,i=i===o?r7():i,l=l===o?8:l,u=u===o?!0:u,s=s===o?!0:s,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new tr(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,l,u,s,f,_,h)}function P1(){kl=this,this.g1f_1=null,this.h1f_1="FRAME_PDF",this.i1f_1=new T4,this.j1f_1=null}v(P1).v1f=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===w(r,t))){var e="Invalid image buffer";throw b1(a1(e))}var i=r3.pq(new j7(r,t,n),a.f1f());return y1().g1f_1=i,i},v(P1).w1f=function(n,r,t,a){var e;try{e=this.x1f(this.v1f(n,r,t,a))}catch(s){var i;if(s instanceof ee){var l=s,u=e4;i=u.y1f(Ay(l))}else throw s;e=i}return e},v(P1).z1f=function(n,r,t,a){var e;try{var i=r3.pq(new j7(r,t,n),a.f1f()),l=e4;e=l.y1f(xy(i))}catch(_){var u;if(_ instanceof ee){var s=_,f=e4;u=f.y1f(My(s))}else throw _;e=u}return e},v(P1).a1g=function(n){Nr.g1e(n)},v(P1).b1g=function(){var n=h7();return"["+d2(n,",",o,o,o,o,Py)+"]"},v(P1).c1g=function(n){var r=kn();r.q14_1=jy(n)},v(P1).d1g=function(n,r,t){var a=a4.ox(n),e;if(a==null)return new Int32Array([r,t]);e=a;var i=e,l=a4.qy(i,r,t),u=l.qb(),s=l.rb();return new Int32Array([u,s])},v(P1).e1g=function(){var n=Nr.a10(),r=e4;return r.y1f(Dy(n))},v(P1).f1g=function(n,r,t,a,e){var i=dn().mx(n),l=i??dn().au_1;if(l.jl_1.m()){var u=e4;return u.y1f(Ny)}var s=d3.vz(l),f=I4.e11(l,r,t,a,e),_=I4.g11(l,r,t,a,e),h=s.wz(l.ll_1).w1(),c=Gy,d=new Y6(c),g=R0(h,d),k=e4;return k.y1f(Xy(f,_,s,l,r,t,a,e,g))},v(P1).g1g=function(n){return dn().mx(n)!=null},v(P1).h1g=function(n,r,t,a){return Yt.ly(n,r,t,a)},v(P1).i1g=function(n,r){var t=r.f1f(),a;if(n.length===w(t.uj_1,t.vj_1)){var e;n:{for(var i=0,l=n.length;i<l;){var u=n[i];i=i+1|0;var s=W().zk_1;if(!(O(s,r0)?s:o1()).r1(u)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw b1(a1(f))}var _=r3.rq(n,t);return y1().g1f_1=_,_},v(P1).j1g=function(n,r){return n==="FRAME_PDF"?kn().x15(v3.i15(r),ar(this)):be.q1b(r,ar(this),Jh(this,n))},v(P1).k1g=function(n,r){return n==="FRAME_PDF"?f8(be.f1b(r,ar(this),Sh()),"_instructions.pdf","_frame_instructions.pdf"):be.f1b(r,ar(this),Jh(this,n))},v(P1).l1g=function(n,r,t,a,e,i){var l=$1().c19(n,r,t,a,e,i),u=W().zk_1.t1(t),s=u==null?null:u.fh_1,f=s??"Color "+t,_=f0([E("Color",f),E("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),E("Shows inside",""+(l.e18_1-2|0)+" x "+(l.f18_1-2|0)+" studs")]);return kn().w15("Frame "+l.e18_1+" x "+l.f18_1,l.c18_1,l.e18_1,l.f18_1,o,i,o,_)},v(P1).m1g=function(n,r,t){var a=_e,e=k6(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===r){i=u;break n}}i=null}var s=i,f=yp(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var d=a.h16(n,s,_,k0().ln(this.i1f_1)),g=S1(D1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.eh_1;g.i(m)}return ka(g)},v(P1).n1g=function(n,r){var t=_e,a=n>>16&255,e=n>>8&255,i=n&255,l=k6(),u;n:{for(var s=l.j();s.k();){var f=s.l();if(f.x1_1===r){u=f;break n}}u=null}return t.i16(a,e,i,u,k0().ln(this.i1f_1)).eh_1},v(P1).o1g=function(n,r,t){var a=this,e=$a(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}i=null}var s=i,f=s??G3(),_=k6(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var g=h,k=g??Ot(),p=dn().mx(t);a.i1f_1=new T4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??dn().au_1)},v(P1).p1g=function(){var n=k0().ln(this.i1f_1),r=n==null?null:n.o();return r??-1},v(P1).q1g=function(n){return new $6().s1d(n)},v(P1).r1g=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw b1(a1(i))}var l=new $6,u=0,s=n.length-1|0;if(u<=s)do{var f=u;u=u+1|0,l.t1d(n[f],r[f])}while(u<=s);var _=l.u1d(t,a),h=e4;e=h.y1f(Hy(_))}catch(k){var c;if(k instanceof dr){var d=k,g=e4;c=g.y1f(Ky(d))}else throw k;e=c}return e},v(P1).s1g=function(n){W2().y1d(n);var r=W2().hr_1,t=r==null?null:r.y1c();return t??""},v(P1).t1g=function(n){var r=W2(),t;C1(n)===0?t=null:t=o3().m1c(n),r.z1d(t);var a=W2().hr_1,e=a==null?null:a.y1c();return e??""},v(P1).u1g=function(n,r){var t=W2().hr_1,a;if(t==null)return"[]";a=t;for(var e=a,i=a1(d4(B2(n)?n:o1())).toLowerCase(),l=e.v1c(),u=V(),s=l.j();s.k();){var f=s.l(),_;if(r||!f.y1b()){var h,c,d;if(C1(i)===0)d=!0;else{var g=f.v1b_1.toLowerCase();d=D0(g,i)}if(d)c=!0;else{var k=f.s1b_1.toLowerCase();c=Jn(k,i)}c?h=!0:h=f.t1b_1.toLowerCase()===i,_=h}else _=!1;_&&u.i(f)}var p=yn(u,300),m=e4;return m.y1f(Yy(p))},v(P1).v1g=function(n){var r=W2().hr_1,t=r==null?null:r.w1c(n),a;t==null?a=null:a=t.v1b_1+" ("+t.t1b_1+")";var e=a;return e??""},v(P1).w1g=function(){var n=e4;return n.y1f(Qy)},v(P1).x1g=function(n,r,t,a){this.j1f_1=new p2(n,r,t,a)},v(P1).y1g=function(n,r,t,a,e,i){var l=dn().mx(e),u=l??dn().au_1,s=$a(),f;n:{for(var _=s.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,d=new T4(n,r,o,c??G3(),o,o,o,o,o,o,o,o,o,o,o,u),g=I4.dl(a,n,r,I4.uq(d)),k=g==null?null:g.el_1;this.j1f_1=new p2(n,r,t,a,o,I4.i11(u),k)},v(P1).z1g=function(n){var r=w4(this).c17(n);return r??-1},v(P1).a1h=function(){var n=w4(this).d17(),r=n==null?null:sr(n),t=r==null?null:ka(r);return t??new Int32Array(0)},v(P1).b1h=function(){return w4(this).a17_1},v(P1).c1h=function(){for(var n=w4(this),r=0,t=w(n.p16_1,n.q16_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.b17(e)?1:0,r=r+1|0}return a},v(P1).d1h=function(){return w4(this).j17()},v(P1).e1h=function(){return w4(this).k17()},v(P1).f1h=function(n,r,t,a,e,i,l){return w4(this).m17(n,r,t,a,Yh(this,e),i,wl(this,l))},v(P1).g1h=function(n,r,t,a){return w4(this).n17(n,r,t,wl(this,a))},v(P1).h1h=function(n,r){return w4(this).o17(n,r)},v(P1).i1h=function(n,r,t,a,e,i){return w4(this).p17(n,r,t,a,Yh(this,e),wl(this,i))},v(P1).j1h=function(n){return w4(this).q17(n)},v(P1).k1h=function(){return w4(this).r17()},v(P1).l1h=function(n,r,t,a){return z4().k1a(n,r,t,gl(this,a))},v(P1).m1h=function(n,r,t,a,e){return z4().l1a(n,r,t,a,gl(this,e))},v(P1).n1h=function(n,r,t,a){return z4().m1a(n,r,t,a)},v(P1).o1h=function(n,r,t,a,e,i){var l;try{var u=z4(),s=gl(this,a),f;e.length!==0?f=e:f=null;var _=f,h;C1(i)===0?h=null:h=i;var c=h,d=u.n1a(n,r,t,s,_,c),g=e4;l=g.y1f(nE(d))}catch(b){var k;if(b instanceof $n){var p=b,m=e4;k=m.y1f(rE(p))}else throw b;l=k}return l},v(P1).p1h=function(){return w4(this).s17()},v(P1).q1h=function(){return w4(this).t17()},v(P1).r1h=function(){return w4(this).e17()},v(P1).s1h=function(){var n=w4(this);return new Int32Array([n.f17()?1:0,n.g17()?1:0,n.h17()?1:0,n.i17()])},v(P1).t1h=function(n,r,t,a,e,i,l,u){var s=new L6(r,t,n),f;switch(a){case"rotateLeft":f=F6.y17(s);break;case"rotateRight":f=F6.x17(s);break;case"flipH":f=F6.z17(s);break;case"flipV":f=F6.a18(s);break;case"crop":f=F6.b18(s,e,i,l,u);break;default:var _="Unknown tweak";throw z0(a1(_))}var h=f,c=new Int32Array([h.u17_1,h.v17_1]),d=h.w17_1;return vu([c,d])},v(P1).u1h=function(n,r){var t=F3(),a=ar(this),e=pi(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw u2("Collection contains no element matching the predicate.")}var s=i,f=u_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.dj(a,s,o,d??Ht())},v(P1).v1h=function(n){var r=F3(),t=ar(this),a=pi(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw u2("Collection contains no element matching the predicate.")}return r.rr(t,e)},v(P1).w1h=function(n,r){var t=Lt,a=ar(this),e=vi(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw u2("Collection contains no element matching the predicate.")}var s=i,f=u_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.ej(a,s,o,d??Ht())},v(P1).x1h=function(n){var r=Lt,t=ar(this),a=vi(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw u2("Collection contains no element matching the predicate.")}return r.fj(t,e)},v(P1).y1h=function(){return F3().zr(ar(this))},v(P1).z1h=function(n,r,t,a,e,i){var l=$1().c19(n,r,t,a,e,i),u=e4;return u.y1f(eE(l,a,e,i,t))},v(P1).a1i=function(){var n=e4;return n.y1f(iE)},v(P1).x1f=function(n){var r=Lt.hi(n,Iy()),t=Lt.gj(n),a=e4;return a.y1f(JE(n,r,t))},v(P1).b1i=function(n){var r=I2(),t=r.s6("grid "),a=yl(n.oi_1,",");t.s6(a).t6(10);for(var e=n.qi_1.j();e.k();){var i=e.l(),l=r.s6("B "),u=Qh(i);l.s6(u).t6(10)}for(var s=n.pi_1.j();s.k();){var f=s.l(),_=r.s6("P "),h=Qh(f);_.s6(h).t6(10)}for(var c=n.ri_1.j();c.k();){var d=c.l();r.s6("T "+g4(d.hu_1)+","+g4(d.iu_1)+","+d.ju_1+`
`)}for(var g=n.ui_1.j();g.k();){var k=g.l(),p=r.s6("L "),m=Zh(k);p.s6(m).t6(10)}var b=n.vi_1,y="price "+g4(b.kk_1)+","+g4(b.lk_1)+","+g4(b.mk_1)+","+g4(b.nk_1)+","+g4(b.ok_1)+","+g4(b.pk_1)+","+g4(b.qk_1)+","+b.rk_1+","+b.sk_1+","+b.tk_1+","+b.uk_1+","+b.vk_1;r.s6(y).t6(10);var C=n.si_1,B="valid "+C.gs_1+","+C.hs_1+","+C.js_1+","+C.ks_1+","+C.ls_1+","+C.ms_1+","+C.ns_1+","+C.os_1;r.s6(B).t6(10);for(var I=C.is_1.j();I.k();){var q=I.l(),x="C "+q.kp_1+"|"+q.lp_1.toString()+"|"+q.np_1+"|"+q.op_1+"|"+q.pp_1+"|"+q.qp_1+"|"+q.rp_1+"|"+q.tp_1;r.s6(x).t6(10)}for(var A=n.ti_1.j();A.k();){for(var M=A.l(),j=M.bq_1,T=S1(D1(j,10)),R=j.j();R.k();){var F=R.l(),S=F.fo_1;T.i(S)}var N="S "+M.wp_1+"|"+M.xp_1+"|"+M.yp_1+"|"+M.zp_1+"|"+M.aq_1+"|"+a1(T)+"|"+M.cq_1.o()+"|"+M.eq_1.o()+"|"+M.fq_1.toString();r.s6(N).t6(10);for(var G=M.dq_1.j();G.k();){var U=G.l(),z=r.s6("SP "),X=Zh(U);z.s6(X).t6(10)}}for(var K=n.wi_1.w1().j();K.k();){var Y=K.l(),$=Y.p1(),Z=Y.q1(),J="N "+$+"="+Z;r.s6(J).t6(10)}var H=n.yi_1,Q;if(H==null)Q=null;else{for(var e1=0,n1=0,i1=H.length;n1<i1;){var L=H[n1];n1=n1+1|0,L&&(e1=e1+1|0)}Q=e1}var s1="PL "+n.zi_1+" "+n.bj_1+" "+Q;return r.s6(s1).t6(10),r.toString()},v(P1).c1i=function(){return f0([E("sharpen",A4("h=60")),E("clarity",A4("c=50")),E("both",A4("h=100;c=100",o,o,!1)),E("border",A4("e=B,2,3,4,1,11,F")),E("reduce-crop",A4("e=R,3,3,3,3,1,C")),E("reduce-multi",A4("e=R,1,2,3,4,1,F",o,o,o,m6())),E("sets",A4("o=1;s=31203-1:1")),E("sets-nodither",A4("o=1;s=40179-1:2",32,32,!1)),E("sets-border",A4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),E("plate-match",A4("",o,o,o,o,Ln())),E("plate-manual",A4("b=85",o,o,o,o,Ln())),E("plate-off",A4("w=0",o,o,o,o,Ln())),E("plate-reduce-multi",A4("e=R,2,2,2,2,1,F;b=86",o,o,o,m6(),Ln())),E("plate-sets",A4("o=1;s=31203-1:1",o,o,o,o,Ln())),E("baseplate-match",A4("",o,o,o,o,Ui()))])},v(P1).d1i=function(){var n=V();n.i(E("default",V4()));for(var r=$a().j();r.k();)for(var t=r.l(),a=ho().j();a.k();){var e=a.l();n.i(E("style-"+t.x1_1+"-"+e.x1_1,V4(48,32,t,e)))}for(var i=k6().j();i.k();){var l=i.l();n.i(E("palette-"+l.x1_1,V4(o,o,o,o,l,t7())))}for(var u=Pi().j();u.k();){var s=u.l();n.i(E("rarity-"+s.x1_1,V4(o,o,o,o,W8(),s)))}n.i(E("no-dither",V4(o,o,o,o,o,o,o,!1)));var f=m6(),_=W8(),h=t7();n.i(E("not-legal",V4(o,o,f,o,_,h,o,o,!1)));var c=L2(),d=W8(),g=t7();return n.i(E("wall-not-legal",V4(o,o,c,o,d,g,o,o,!1))),n.i(E("tol0",V4(o,o,o,o,o,o,0))),n.i(E("tol20",V4(o,o,o,o,o,o,20))),n.i(E("tone",V4(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.i(E("small",V4(16,16))),n.i(E("portrait",V4(32,48))),n.i(E("max",V4(96,96,m6()))),n.y3()};var kl;function y1(){return kl==null&&new P1,kl}function YE(n){n.m1f_1||n.l1f_1.t6(44),n.m1f_1=!1}function Vh(n,r){n.l1f_1.t6(34);for(var t=0,a=r.length;t<a;){var e=I1(r,t);if(t=t+1|0,e===34)n.l1f_1.s6('\\"');else if(e===92)n.l1f_1.s6("\\\\");else{var i,l;if(S2(e)<32?l=!0:l=e===8232,l?i=!0:i=e===8233,i){var u=n.l1f_1.s6("\\u"),s=S2(e);u.s6(on(t6(s,16),4,48))}else n.l1f_1.t6(e)}}n.l1f_1.t6(34)}function pl(){}v(pl).y1f=function(n){var r=I2();return new g3(r).q1f(n),r.toString()};var e4;function _I(){return e4}function g3(n){this.l1f_1=n,this.m1f_1=!0}v(g3).u1f=function(n){YE(this),Vh(this,n),this.l1f_1.t6(58),this.m1f_1=!0},v(g3).n1f=function(n,r){this.u1f(n),Vh(this,r),this.m1f_1=!1},v(g3).o1f=function(n,r){this.u1f(n),this.l1f_1.q8(r),this.m1f_1=!1},v(g3).t1f=function(n,r){this.u1f(n),this.l1f_1.s6(Xd(r)?r.toString():"0"),this.m1f_1=!1},v(g3).r1f=function(n,r){this.u1f(n),this.l1f_1.p8(r),this.m1f_1=!1},v(g3).p1f=function(n,r){this.u1f(n),this.l1f_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,L0(i)>0&&this.l1f_1.t6(44),this.l1f_1.q8(e)}this.l1f_1.t6(93),this.m1f_1=!1},v(g3).q1f=function(n){this.l1f_1.t6(123),this.m1f_1=!0,n(this),this.l1f_1.t6(125),this.m1f_1=!1},v(g3).s1f=function(n,r,t){this.u1f(n),this.l1f_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),l=a;a=l+1|0,L0(l)>0&&this.l1f_1.t6(44),this.m1f_1=!0,t(this,i)}this.l1f_1.t6(93),this.m1f_1=!1};function QE(){return y1().a1i()}function ZE(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){return y1().x1f(y1().v1f(n,r,t,new tr(a,e,i,l,u,s,f,_,h,c,d,g)))}function VE(n,r,t,a,e,i,l,u,s,f,_,h,c){return y1().x1f(y1().i1g(n,new tr(r,t,a,e,i,l,u,s,f,_,h,c)))}function nB(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return y1().w1f(n,r,t,new tr(a,e,i,l,u,s,f,_,h,c,d,g,k))}function rB(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return y1().z1f(n,r,t,new tr(a,e,i,l,u,s,f,_,h,c,d,g,k))}function tB(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return y1().x1f(y1().i1g(n,new tr(r,t,a,e,i,l,u,s,f,_,h,c,d)))}function aB(n){return y1().a1g(n)}function eB(){return y1().e1g()}function iB(n){return y1().c1g(n)}function lB(){return y1().b1g()}function uB(n,r,t){return y1().d1g(n,r,t)}function sB(n,r,t,a,e){return y1().f1g(n,r,t,a,e)}function vB(n){return y1().g1g(n)}function fB(n,r,t,a){return y1().h1g(n,r,t,a)}function oB(n,r,t,a,e,i){return y1().y1g(n,r,t,a,e,i)}function _B(n){return y1().z1g(n)}function hB(){return y1().a1h()}function cB(){return y1().b1h()}function dB(){return y1().c1h()}function wB(n,r){return y1().j1g(n,r)}function gB(n,r){return y1().k1g(n,r)}function kB(n,r,t){return y1().m1g(n,r,t)}function pB(n,r){return y1().n1g(n,r)}function mB(n,r,t){return y1().o1g(n,r,t)}function bB(){return y1().p1g()}function yB(n){return y1().q1g(n)}function EB(n,r,t,a){return y1().r1g(n,r,t,a)}function BB(n){return y1().s1g(n)}function CB(n){return y1().t1g(n)}function IB(n,r){return y1().u1g(n,r)}function qB(n){return y1().v1g(n)}function AB(){return y1().w1g()}function xB(n,r,t,a){return y1().x1g(n,r,t,a)}function MB(){return y1().d1h()}function PB(){return y1().e1h()}function jB(n,r,t,a,e,i,l){return y1().f1h(n,r,t,a,e,i,l)}function SB(n,r,t,a){return y1().g1h(n,r,t,a)}function RB(n,r){return y1().h1h(n,r)}function LB(n,r,t,a,e,i){return y1().i1h(n,r,t,a,e,i)}function TB(){return y1().k1h()}function FB(){return y1().p1h()}function OB(n){return y1().j1h(n)}function DB(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function NB(n,r,t,a){return y1().l1h(n,r,t,a)}function zB(n,r,t,a,e){return y1().m1h(n,r,t,a,e)}function GB(n,r,t,a){return y1().n1h(n,r,t,a)}function WB(n,r,t,a,e,i){return y1().o1h(n,r,t,a,e,i)}function UB(n){var r=t3().ws(n);return r??""}function XB(n,r){var t=t3().xs(n,r),a=t==null?null:H4(t);return a??-1}function HB(){return y1().q1h()}function KB(){return y1().r1h()}function $B(){return y1().s1h()}function JB(n,r,t,a,e,i,l,u){return y1().t1h(n,r,t,a,e,i,l,u)}function YB(n,r){return y1().u1h(n,r)}function QB(n){return y1().v1h(n)}function ZB(n,r){return y1().w1h(n,r)}function VB(n,r,t,a,e,i){return y1().l1g(n,r,t,a,e,i)}function nC(n,r,t,a,e,i){return y1().z1h(n,r,t,a,e,i)}function rC(n){return y1().x1h(n)}function tC(){return y1().y1h()}function aC(n,r,t){for(var a=y1().d1i(),e=S1(D1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb(),f=u+`
`+y1().b1i(y1().v1f(n,r,t,s));e.i(f)}return fr(e)}function eC(n,r,t,a){y1().a1g(a);for(var e=y1().c1i(),i=S1(D1(e,10)),l=e.j();l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=s+`
`+y1().b1i(y1().v1f(n,r,t,f));i.i(_)}return fr(i)}function iC(n){return mp().ft(n)}function lC(n,r){var t=t3().ts(Bl(n),r);return fr(t)}function uC(n){var r=t3().us(Bl(n));return fr(r)}function sC(n,r){return t3().vs(n,r)}function vC(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function fC(n){return qy(n)}function oC(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}v(r2).x4=rc,Re=new Ll,D=new v9,Ue=null,ht=new Qu,y9=new ct,q0=new M3,Os=new Fs,xt=new c8,Mt=new w8,$9=new C8,J9=new I8,Y9=new Zs,Na=new ni,ov=new fv,Ua=new hv,wv=new dv,Lt=new R3,r3=new Tt,n5=new u7,t5=new r5,y_=new b_,Yt=new te,a4=new u3,I4=new N4,g7=new w7,C5=new B5,z5=new N5,_e=new oe,F6=new T6,v3=new X6,Z1=new f3,al=new tl,be=new x7,M7=new vl,dl=new cl,Nr=new Be,d3=new P7,Ie=new va,Ae=new qe,e4=new pl;export{fB as autoSharpen,uB as buildLevelSize,lB as buildLevelsJson,sC as canTryNextModel,QE as catalogJson,ZE as convertMosaic,nB as convertMosaicExtras,oC as defaultModel,NB as designDescribeAsk,GB as designEncode,WB as designParse,zB as designRefineAsk,DB as designSystem,vC as drawingInstructions,OB as editApply,MB as editBegin,PB as editEnd,SB as editFill,$B as editFlags,KB as editGrid,hB as editLimited,jB as editLine,dB as editLockedMask,xB as editOpen,oB as editOpenExtras,LB as editRect,FB as editRedo,cB as editRefused,_B as editRemaining,RB as editReplace,HB as editRevert,TB as editUndo,ZB as exportCart,rC as exportCartName,YB as exportCsv,QB as exportCsvName,wB as exportProBytes,gB as exportProName,tC as exportSummary,AB as extraColorsJson,vB as extrasValid,nC as frameKitJson,VB as frameKitPdf,XB as geminiRetryWait,UB as geminiThinking,fC as imagePrompt,iC as isImageRequest,aB as loadSets,pB as nearestColor,uC as orderImageModels,lC as orderTextModels,eC as parityExtrasRun,aC as parityRun,bB as partColorCount,sB as poolJson,rB as previewMosaicExtras,BB as rebrickableBuiltIn,EB as rebrickableImport,CB as rebrickableInstall,yB as rebrickableWants,VE as rebuildMosaic,tB as rebuildMosaicExtras,kB as searchColors,eB as setListJson,mB as setPartContext,iB as showBuildLevel,IB as studChoicesJson,qB as studPartName,JB as tweakImage};
