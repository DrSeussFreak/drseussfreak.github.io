typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),l=arguments[2],u=l===void 0?t:l>>0,v=u<0?Math.max(t+u,0):Math.min(u,t);i<v;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var w=Math.imul,b7=ArrayBuffer.isView,el=Math.clz32;D2(E7,"CharSequence"),D2(sa,"Comparable"),P(B7,"Number"),D2(C3,"Sequence"),P(q7,o,o,o,[C3]),P(M7),e2(gl),P(a4,"Char",o,o,[sa]),D2(U1,"Collection"),D2(pn,"Set",o,o,[U1]),D2(Y0,"List",o,o,[U1]),D2(c3,"Entry"),D2(r0,"Map"),D2(mn,"MutableIterable"),e2(kl),P(K1,"Enum",o,o,[sa]),e2(pl),P(r1,"Long",o,B7,[sa]),D2(Y1,"FunctionAdapter"),D1(ru,"Digit"),D1(au,"Letter"),D2(z1,"Comparator"),D1(n9,"Unit"),P(f4,"AbstractCollection",o,o,[U1]),P(rn,"AbstractMutableCollection",o,f4,[mn,U1]),P(K6,"IteratorImpl"),P(vu,"ListIteratorImpl",o,K6),P(k4,"AbstractMutableList",o,rn,[mn,Y0,U1]),D2(Un,"RandomAccess"),P(i6,"SubList",o,k4,[Un]),P(P4,"AbstractMap",o,o,[r0]),P(l6,"AbstractMutableMap",o,P4,[r0]),P(bn,"AbstractMutableSet",o,rn,[mn,pn,U1]),e2(hu),P(l2,"ArrayList",V,k4,[mn,Y0,U1,Un]),P(u4,"HashMap",X0,l6,[r0]),P(p3,"HashMapKeys",o,bn,[mn,pn,U1]),P(tn,"HashMapValues",o,rn,[mn,U1]),P(an,"HashMapEntrySetBase",o,bn,[mn,pn,U1]),P(l9,"HashMapEntrySet",o,an),P(wa),P(m3,"HashMapKeysDefault",o,bn),P(ga),P(y3,"HashMapValuesDefault",o,rn),P(Wn,"HashSet",ka,bn,[mn,pn,U1]),e2(Ru),P(En,"Itr"),P(v9,"KeysItr",o,En),P(f9,"ValuesItr",o,En),P(pa,"EntriesItr",o,En),P(J6,"EntryRef",o,o,[c3]);function qh(n){var r;n:{var t;if(D(n,U1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,l;if(i!=null&&D(i,c3)?l=this.v6(i):l=!1,!l){r=!1;break n}}r=!0}return r}D2(Tu,"InternalMap"),P(V0,"InternalHashMap",u9,o,[Tu]),P(u6,"LinkedHashMap",M0,u4,[r0]),D1(Lu,"EmptyHolder"),P(Bn,"LinkedHashSet",s6,Wn,[mn,pn,U1]),D2(Ct,"Continuation"),P(Oe,"InterceptedCoroutine",o,o,[Ct]),P(E3,"CoroutineImpl",o,Oe,[Ct]),D1(ut,"CompletedContinuation",o,o,[Ct]),P(c9,o,o,E3),P(Hn,"Exception",Wu,Error),P(s4,"RuntimeException",Nu,Hn),P(st,"UnsupportedOperationException",Xn,s4),P(v6,"IllegalArgumentException",Ou,s4),P(vt,"NoSuchElementException",Z2,s4),P(ft,"IndexOutOfBoundsException",Xu,s4),P($6,"IllegalStateException",Hu,s4),P(ot,"ConcurrentModificationException",d9,s4),P(_t,"ArithmeticException",$u,s4),P(ht,"NumberFormatException",Yu,v6),P(ct,"Error",Zu,Error),P(ze,"NoWhenBranchMatchedException",g9,s4),P(Ge,"NullPointerException",k9,s4),P(We,"ClassCastException",p9,s4),P(o6,"KClassImpl"),P(Xe,"PrimitiveKClassImpl",o,o6),D1(ns,"NothingKClassImpl",o,o6),D2(ma,"KProperty1"),P(ya,"CharacterCodingException",ts,Hn),P(J2,"StringBuilder",C2,o,[E7]),e2($e),P(ln,"Regex"),P(E9,"RegexOption",o,K1),P(Q6,"MatchGroup"),D2(V9,"MatchNamedGroupCollection",o,o,[U1]),P(wt,o,o,f4,[V9]),P(p4,"AbstractList",o,f4,[Y0]),P(Qe,o,o,p4),P(Z6),P(V6,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(nr,"AbstractIterator"),P(kt,"SubList",o,p4,[Un]),P(pt,"IteratorImpl"),P(gs,"ListIteratorImpl",o,pt),e2(B3),P(r8),P(t8),e2(ms),P(rr,"AbstractSet",o,f4,[pn]),P(mt,o,o,rr),P(yt,o,o,f4),e2(a8),e2(Es),P(d2,"ArrayDeque",I9,k4),D1(i8,"EmptyIterator"),D1(m4,"EmptyList",o,o,[Y0,Un]),P(g6,"IndexedValue"),P(j9,"IndexingIterable"),P(l8,"IndexingIterator"),D2(Is,"MapWithDefault",o,o,[r0]),D1(M4,"EmptyMap",o,o,[r0]),P(u8,"IntIterator"),P(s8,"SequenceScope",o,o,o,[1]),P(I3,"SequenceBuilderIterator",I3,s8,[Ct],[1]),P(v8),P(f8,"TransformingSequence",o,o,[C3]),P(o8),P(_8,"FilteringSequence",o,o,[C3]),D2(R9,"DropTakeSequence",o,o,[C3]),P(h8),P(Bt,"DropSequence",o,o,[C3,R9]),D1(sn,"EmptySet",o,o,[pn]),P(O9,o,o,nr),P(j4,"RingBuffer",o,p4,[Un]),Yc(tr,E3,o,[1]),D1(c8,"ReverseOrderComparator",o,o,[z1]),D1(d8,"NaturalOrderComparator",o,o,[z1]),P(ar,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(Ts,"Key");function mB(n){}D2(Ag,"ContinuationInterceptor"),D1(qa,"EmptyCoroutineContext"),P(w8,"CoroutineSingletons",o,K1),P(k6,"EnumEntriesList",o,p4,[Y0,Un]),e2(Ds),P(Jn,"IntProgression"),P(K4,"IntRange",o,Jn),P(g8,"IntProgressionIterator",o,u8),e2(X9),D1(Ks,"State"),P(E8,"LinesIterator"),P(B8),P(C8,"DelimitedRangesSequence",o,o,[C3]),P(Z9,o,o,o,[C3]),P(Sa,"UnsafeLazyImpl"),D1(Ys,"UNINITIALIZED_VALUE"),e2(Zs),P(x3,"Failure"),P(I8,"NotImplementedError",I8,ct),P(p6,"Pair"),P(u2,"Triple"),P(It,"BrickMarketplace",o,K1),P(Zn,"MarketplaceQuote"),P(lr,"CostSuggestionActionType",o,K1),P(qn,"CostSavingSuggestion"),P(ur,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(A3,"MarketplaceCartBuilder"),P(sr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(vr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(m6,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(q3,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(fr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(Ta),D1(qt,"MosaicConverterEngine"),P(A8,"MarketplaceCsvFormat",o,K1),D1(Pn,"MosaicExporter"),P(j3,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(S3,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(or,"GeminiModelFailover",o,o,o,[2]),D1(ci,"ImageRequestParser"),P(P8,"AvailabilityTier",o,K1),P(x1,"BrickColor"),P(r3,"PalettePreset",o,K1),P(X1,"BrickPartType",o,K1),P(Da,"BuildStyle",o,K1),e2($f),P(hr,"BackingSystem",o,K1),P(M8,"RarityPreference",o,K1),D1(fn,"BrickCatalog"),e2(xo),P(V2,"SizePreset"),P(R4,"MosaicConfig",R4),P(T4,"PlacedPiece"),P(Sn,"TechnicPinConnection"),P(H8,"ValidationSeverity",o,K1),P(dr,"ValidationCategory",o,K1),P(b4,"ValidationIssue"),P(Lt,"ValidationReport"),P(on,"PartBomLine"),P(F3,"StepFocusRegion"),P(Ft,"PlacedBefore",o,rr),P(_n,"BuildStep"),P(Ot,"PricingSummary"),P(O3,"MosaicResult"),P(K8,"PartCondition",o,K1),P(N2,"ByteSink",N2),D1(Xa,"Checksums"),P(Nt,"Bits"),D1($8,"Deflate"),D1(Y8,"ZipArchive"),D1(Hi,"PngEncoder"),P($i,"EdgeMode",o,K1),P(Qi,"ImageFit",o,K1),P(J4,"StudRect"),e2(e_),P(L4,"EdgeBuffer",L4),P(zt,"SetStudStyle",o,K1),e2(t5),P(kr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(F4,"BuildExtras",F4),D1(Ha,"ImageSharpen"),P(Ja,"SetShortageException",o,Hn),P(l5,"SetPoolLine"),P(g_,"SetContribution"),P(k_,"SetBuildReport"),P(p_,"SetFit"),P(u5,"StudPlan"),P(pr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(N3,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(mr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(O4,"ExtrasEngine"),D1(e7,"ConstrainedSolver"),D1(v5,"FramePartShapes"),P(l7,"Part3D"),P(y_,"Label"),P(b_,"Picture"),P(E_,"Mesh"),P(yr,"DoubleList",yr),P(B6,"IntList",B6),D1(Ut,"FrameRender3D"),D1(u7,"FrameScene"),P(cn,"PdfPageWriter"),D1(v7,"PdfFont"),P(f7,"PageBuilder"),P(Ht,"PartPictures",Ht),P(M_,"FrameLine"),P(R_,"StepGroup"),P(Er,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(Br,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(Cr,"InstructionPdf"),D1(B5,"MosaicRasterSize"),D1(ne,"BrickColorIds"),D1(re,"BrickColorQuery"),P(ae,"MirrorMode",o,K1),P(g2,"MosaicEditSession"),P(Ar,"PixelImage"),D1(qr,"ImageTweaks"),P(x0,"FramePiece"),P(Jt,"KitLine"),P(e3,"Kit"),P(ee),D1(T2,"MosaicFrame"),P(ie,"IndexedImage"),P(Mr,"Painter"),P(jr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(Sr,"MosaicRaster"),P(j5,"PixelDesign"),P($t,"PixelDesignException",o,$6),P(L5,"MiniJson"),P(Tr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(le),P(ue),D1(H3,"PixelDesignAi"),P(Yt,"Grid"),P(se,"Resolved"),P(q6,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(Lr,"PlateBacking"),P(Fr,"ProExportKind",o,K1),D1(Or,"ExportText"),P(Dr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(l3,"LDrawModel"),D1(N5,"StudioPackage"),D1(g7,"ProExports"),P(_e,"RbColor"),e2(sh),P(he,"RbPart"),e2(W5),P(j6,"RebrickableCatalog"),P(oh,"ColorRow"),P(_h,"PartRow"),e2(X5),P(Nr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),P(zr,"RebrickableImporter",zr),D1(K5,"Csv"),P(J3,"StudPart"),D1($3,"Rebrickable"),D1(N4,"StudParts"),P(Q5,"MiniJson"),P(dh,"SetPartInfo"),P(wh,"SetColorInfo"),P(gh,"MosaicSetInfo"),e2(Z5),P(kh,"SetCatalog"),D1(ce,"SetLibrary"),P(s3,"PoolKey"),P(Gr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),e2(p7),P(de,"PiecePool"),P(ph,"SetSuggestion"),P(T6,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(na,"SetSuggester"),P(Y3,"PickABrickRegion",o,K1),P(m7,"Bitmap"),D1(ge,"Color"),P(Q3,"WebConfig"),P(Wr,"sam$kotlin_Comparator$0",o,o,[z1,Y1]),D1(T1,"WebBridge"),e2(al),P(o3,"Json");function E7(){}function sa(){}function B7(){}function Ph(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,l=n.length-1|0;if(i<=l)do{var u=i;if(i=i+1|0,u1(r,n[u]))return u}while(i<=l)}return-1}function ye(n){return n.length-1|0}function Mh(n){return new K4(0,jh(n))}function jh(n){return n.length-1|0}function Sh(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Rh(n,C2(),r,t,a,e,i,l).toString()}function Rh(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var v=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,v=v+1|0,v>1&&r.e(t),i<0||v<=i)zs(r,h,u);else break n}return i>=0&&v>i&&r.e(l),r.e(e),r}function Th(n){return new K4(0,Oh(n))}function Lh(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function il(n){switch(n.length){case 0:return o0();case 1:return K2(n[0]);default:return Dh(n)}}function ll(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Nh(n,C2(),r,t,a,e,i,l).toString()}function ul(n){switch(n.length){case 0:return An();case 1:return da(n[0]);default:return zh(n,o9(n.length))}}function sl(n){var r;switch(n.length){case 0:r=o0();break;case 1:r=K2(n[0]);break;default:var t=n.slice();r=X6(t);break}return r}function Fh(n){switch(n.length){case 0:return An();case 1:return da(n[0]);default:return vl(n,o9(n.length))}}function Oh(n){return n.length-1|0}function Dh(n){for(var r=M1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function Nh(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var v=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,v=v+1|0,v>1&&r.e(t),i<0||v<=i)u!=null?r.e(u(h)):r.e(h.toString());else break n}return i>=0&&v>i&&r.e(l),r.e(e),r}function zh(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function vl(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function Gh(n,r){return Wh(n,r)>=0}function fl(n){var r;switch(n.length){case 0:throw B2("Array is empty.");case 1:r=n[0];break;default:throw m1("Array has more than one element.")}return r}function Wh(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function ol(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function m2(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Uh(n,C2(),r,t,a,e,i,l).toString()}function Uh(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var v=0,f=n.j();n:for(;f.k();){var _=f.l();if(v=v+1|0,v>1&&r.e(t),i<0||v<=i)zs(r,_,u);else break n}return i>=0&&v>i&&r.e(l),r.e(e),r}function Y2(n){if(n.m())throw B2("List is empty.");return n.n(0)}function t6(n){if(D(n,U1)){var r;switch(n.o()){case 0:r=An();break;case 1:var t;D(n,Y0)?t=n.n(0):t=n.j().l(),r=da(t);break;default:r=be(n,o9(n.o()));break}return r}return kg(be(n,s6()))}function kn(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}if(r===0)return o0();if(D(n,U1)){if(r>=n.o())return Dn(n);if(r===1)return K2(A7(n))}var a=0,e=M1(r),i=n.j();n:for(;i.k();){var l=i.l();if(e.i(l),a=a+1|0,a===r)break n}return P9(e)}function S0(n,r){if(D(n,U1)){if(n.o()<=1)return Dn(n);var t=e6(n),a=at(t)?t:o1();return sd(a,r),X6(a)}var e=Ee(n);return kd(e,r),e}function _l(n,r){return Vh(n,r,r,!0)}function Qr(n){return Dn(nc(n))}function U2(n,r){if(D(r,U1)){var t=M1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=je(n);return H4(a,r),a}}function C7(n){if(n.m())throw B2("List is empty.");return n.n(w6(n))}function I7(n){return n.m()?null:n.n(0)}function hl(n){return new q7(n)}function O6(n){if(D(n,U1)){if(n.o()<=1)return Dn(n);var r=e6(n),t=at(r)?r:o1();return vd(t),X6(t)}var a=Ee(n);return pd(a),a}function Xh(n){return S0(n,Cg())}function x7(n){return je(n)}function va(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function Hh(n){return new j9(ec(n))}function Kh(n){var r;if(D(n,U1)?r=n.o()<=1:r=!1,r)return Dn(n);var t=Ee(n);return fd(t),t}function Jh(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}if(r===0)return Dn(n);var a;if(D(n,U1)){var e=n.o()-r|0;if(e<=0)return o0();if(e===1)return K2(rc(n));if(a=M1(e),D(n,Y0)){if(D(n,Un)){var i=r,l=n.o();if(i<l)do{var u=i;i=i+1|0,a.i(n.n(u))}while(i<l)}else for(var v=n.q(r);v.k();){var f=v.l();a.i(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.i(c):_=_+1|0}return P9(a)}function A7(n){if(D(n,Y0))return Y2(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");return r.l()}function $h(n){if(D(n,Y0))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function c2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Yh(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function Qh(n,r){var t=dg(r);if(t.m())return Dn(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.i(i)}return a}function Dn(n){if(D(n,U1)){var r;switch(n.o()){case 0:r=o0();break;case 1:var t;D(n,Y0)?t=n.n(0):t=n.j().l(),r=K2(t);break;default:r=x7(n);break}return r}return P9(Ee(n))}function Zh(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function be(n,r){for(var t=n.j();t.k();){var a=t.l();r.i(a)}return r}function Ee(n){return D(n,U1)?x7(n):be(n,V())}function Vh(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,mg(r,t);var e;if(D(n,Un)?e=D(n,Y0):e=!1,e){var i=n.o(),l=(i/t|0)+((i%t|0)===0?0:1)|0,u=M1(l),v=0;n:for(;0<=v&&v<i;){var f=t2(r,i-v|0);if(f<r&&!a)break n;var _=M1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var d=n.n(c+v|0);_.i(d)}while(h<f);u.i(_),v=v+t|0}return u}for(var g=V(),k=yg(n.j(),r,t,a,!1);k.k();){var p=k.l();g.i(p)}return g}function nc(n){var r;return D(n,U1)?r=Zd(n):r=be(n,s6()),r}function rc(n){if(D(n,Y0))return C7(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function tc(n){if(D(n,Y0))return ac(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");var t=r.l();if(r.k())throw m1("Collection has more than one element.");return t}function ac(n){var r;switch(n.o()){case 0:throw B2("List is empty.");case 1:r=n.n(0);break;default:throw m1("List has more than one element.")}return r}function q7(n){this.s_1=n}s(q7).j=function(){return this.s_1.j()};function ec(n){return function(){return n.j()}}function A4(n,r){return r<=-2147483648?Ns().t_1:k3(n,r-1|0)}function P7(n,r){return Pa.u(n,r,-1)}function t2(n,r){return n>r?r:n}function h0(n,r){return n<r?r:n}function D6(n,r){return n<r?r:n}function N6(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function q1(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function Zr(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function Nn(n,r){return Tg(r>0,r),Pa.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function cl(n,r){return new f8(n,r)}function ic(n,r){return new _8(n,!0,r)}function lc(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}var a;return r===0?a=n:D(n,R9)?a=n.y(r):a=new Bt(n,r),a}function uc(n){var r=n.j();if(!r.k())return o0();var t=r.l();if(!r.k())return K2(t);var a=V();for(a.i(t);r.k();)a.i(r.l());return a}function sc(n,r){return vc(new f8(n,r))}function dl(n){return new M7(n)}function vc(n){var r=fc(n,oc);return D(r,C3)?r:o1()}function fc(n,r){return new _8(n,!1,r)}function M7(n){this.z_1=n}s(M7).j=function(){return this.z_1.j()};function oc(n){return n==null}function W4(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw m1(t1(t))}return v4(n,0,t2(r,n.length))}function _c(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw m1(t1(t))}return W4(n,h0(n.length-r|0,0))}function hc(n){return C1(n)===1?O2(n,0):null}function yB(n){return n}function bB(n){return n}function cc(n){var r=n&65535;return r}function y2(n,r){return n-r|0}function dc(n,r){return y2(n.a1_1,r instanceof a4?r.a1_1:o1())}function wl(n,r){return H7(n+r|0)}function a6(n,r){return n-r|0}function j2(n){return n}function X2(n){return String.fromCharCode(n)}function wc(n,r){return r instanceof a4?n===r.a1_1:!1}function gc(n){return n}function gl(){j7=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var j7;function kc(){return j7==null&&new gl,j7}function a4(n){kc(),this.a1_1=n}s(a4).l1=function(n){return y2(this.a1_1,n)},s(a4).d=function(n){return dc(this,n)},s(a4).toString=function(){return X2(this.a1_1)},s(a4).equals=function(n){return wc(this.a1_1,n)},s(a4).hashCode=function(){return gc(this.a1_1)};function U1(){}function pn(){}function Y0(){}function c3(){}function r0(){}function mn(){}function kl(){}var S7;function EB(){return S7}function K1(n,r){this.x1_1=n,this.y1_1=r}s(K1).z1=function(n){return g4(this.y1_1,n.y1_1)},s(K1).d=function(n){return this.z1(n instanceof K1?n:o1())},s(K1).equals=function(n){return this===n},s(K1).hashCode=function(){return Dc(this)},s(K1).toString=function(){return this.x1_1};function Q2(n){var r=n==null?null:t1(n);return r??"null"}function pl(){R7=this,this.a2_1=new r1(0,-2147483648),this.b2_1=new r1(-1,2147483647),this.c2_1=8,this.d2_1=64}var R7;function pc(){return R7==null&&new pl,R7}function r1(n,r){pc(),B7.call(this),this.e2_1=n,this.f2_1=r}s(r1).g2=function(n){return w3(this,n)},s(r1).d=function(n){return this.g2(n instanceof r1?n:o1())},s(r1).toString=function(){return Ce(this,10)},s(r1).equals=function(n){var r;return n instanceof r1?r=U4(this,n):r=!1,r},s(r1).hashCode=function(){return Ic(this)},s(r1).valueOf=function(){return q4(this)};function mc(n){var r;return n<0?r=-n:r=n,r}function Y1(){}function z6(n){var r="BooleanArray",t=yc(Array(n),!1);return t.$type$=r,t}function yc(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function w4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function T7(){return G6(),ml}var ml;function L7(){return G6(),yl}var yl,bc;function fa(){return G6(),bl}var bl;function F7(){return G6(),El}var El;function Bl(){return G6(),Cl}var Cl;function Ec(n){return G6(),L7()[0]=n,new r1(fa()[F7()],fa()[Bl()])}function W0(n){return G6(),(n|0)===n?N1(n):(L7()[0]=n,w(fa()[Bl()],31)+fa()[F7()]|0)}var Il;function G6(){Il||(Il=!0,ml=new ArrayBuffer(8),yl=new Float64Array(T7()),bc=new Float32Array(T7()),bl=new Int32Array(T7()),L7()[0]=-1,El=fa()[0]!==0?1:0,Cl=1-F7()|0)}function d3(){return m0(),xl}var xl;function Be(){return m0(),Al}var Al;function ql(){return m0(),Pl}var Pl;function Bc(){return m0(),Ml}var Ml;function zn(){return m0(),jl}var jl;function Sl(){return m0(),Rl}var Rl,Cc;function w3(n,r){if(m0(),U4(n,r))return 0;var t=V4(n),a=V4(r);return t&&!a?-1:!t&&a?1:V4(W6(n,r))?-1:1}function Gn(n){return m0(),n.e2_1}function q4(n){return m0(),n.f2_1*4294967296+xc(n)}function Ce(n,r){if(m0(),U6(n))return"0";if(V4(n))if(U4(n,zn())){var t=k0(r),a=i4(n,t),e=Gn(W6(S2(a,t),n)),i=Ce(a,r);return i+e.toString(r)}else return"-"+Ce(e4(n),r);for(var l=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,u=Vr(Math.pow(r,l)),v=n,f="";;){var _=i4(v,u),h=Gn(W6(v,S2(_,u))),c=h.toString(r);if(v=_,U6(v))return c+f;for(;c.length<l;)c="0"+c;f=c+f}}function U4(n,r){return m0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function Ic(n){return m0(),n.e2_1^n.f2_1}function k0(n){return m0(),new r1(n,n<0?-1:0)}function V4(n){return m0(),n.f2_1<0}function W6(n,r){return m0(),H2(n,e4(r))}function xc(n){return m0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function U6(n){return m0(),n.f2_1===0&&n.e2_1===0}function S2(n,r){if(m0(),U6(n))return d3();if(U6(r))return d3();if(U4(n,zn()))return Tl(r)?zn():d3();if(U4(r,zn()))return Tl(n)?zn():d3();if(V4(n)){var t;return V4(r)?t=S2(e4(n),e4(r)):t=e4(S2(e4(n),r)),t}else if(V4(r))return e4(S2(n,e4(r)));if(Ll(n,Sl())&&Ll(r,Sl()))return Vr(q4(n)*q4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,l=n.e2_1&65535,u=r.f2_1>>>16|0,v=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,d=0,g=0;return g=g+w(l,_)|0,d=d+(g>>>16|0)|0,g=g&65535,d=d+w(i,_)|0,c=c+(d>>>16|0)|0,d=d&65535,d=d+w(l,f)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+w(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(l,v)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((w(a,_)+w(e,f)|0)+w(i,v)|0)+w(l,u)|0)|0,h=h&65535,new r1(d<<16|g,h<<16|c)}function e4(n){return m0(),H2(Ac(n),new r1(1,0))}function Vr(n){if(m0(),H6(n))return d3();if(n<=-9223372036854776e3)return zn();if(n+1>=9223372036854776e3)return Bc();if(n<0)return e4(Vr(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new r1(t,a)}function H2(n,r){m0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,l=r.f2_1>>>16|0,u=r.f2_1&65535,v=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,d=0;return d=d+(i+f|0)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+(e+v|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+u|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+l|0)|0,_=_&65535,new r1(c<<16|d,_<<16|h)}function Tl(n){return m0(),(n.e2_1&1)===1}function Ll(n,r){return m0(),w3(n,r)<0}function Ac(n){return m0(),new r1(~n.e2_1,~n.f2_1)}function i4(n,r){if(m0(),U6(r))throw Uu("division by zero");if(U6(n))return d3();if(U4(n,zn())){if(U4(r,Be())||U4(r,ql()))return zn();if(U4(r,zn()))return Be();var t=O7(n,1),a=qc(i4(t,r),1);if(U4(a,d3()))return V4(r)?Be():ql();var e=W6(n,S2(r,a));return H2(a,i4(e,r))}else if(U4(r,zn()))return d3();if(V4(n)){var i;return V4(r)?i=i4(e4(n),e4(r)):i=e4(i4(e4(n),r)),i}else if(V4(r))return e4(i4(n,e4(r)));for(var l=d3(),u=n;Mc(u,r);){for(var v=q4(u)/q4(r),f=Math.max(1,Math.floor(v)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=Vr(f),d=S2(c,r);V4(d)||Pc(d,u);)f=f-h,c=Vr(f),d=S2(c,r);U6(c)&&(c=Be()),l=H2(l,c),u=W6(u,d)}return l}function O7(n,r){m0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new r1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function qc(n,r){m0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new r1(0,n.e2_1<<(t-32|0))}function Pc(n,r){return m0(),w3(n,r)>0}function Mc(n,r){return m0(),w3(n,r)>=0}function Fl(n,r){return m0(),W6(n,S2(i4(n,r),r))}function D7(n,r){return m0(),new r1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function jc(n,r){return m0(),new r1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function Ie(n){m0();var r;return n instanceof r1?r=n:r=Vr(n),r}function Sc(n){return m0(),tt(n)&&n.$type$==="LongArray"}function Rc(n){return m0(),n!=null?Sc(n):!1}var Ol;function m0(){if(!Ol){Ol=!0,xl=k0(0),Al=k0(1),Pl=k0(-1),Ml=new r1(-1,2147483647),jl=new r1(0,-2147483648),Rl=k0(16777216);var n=Array;Cc=new Xe(n,"LongArray",Rc)}}function O2(n,r){var t;return N7(n)?t=I1(n,r):t=n.b(r),t}function N7(n){return typeof n=="string"}function I1(n,r){return n.charCodeAt(r)}function C1(n){var r;return N7(n)?r=n.length:r=n.a(),r}function g3(n,r,t){var a;return N7(n)?a=v4(n,r,t):a=n.c(r,t),a}function Tc(n){return Sh(n,", ","[","]",o,o,Fc)}function Dl(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!$l(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var l=e;if(e=e+1|0,!u1(t[l],a[l]))return!1}while(e<i);return!0}function Lc(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=w(t,31)+P1(r[i])|0}while(a<e);return t}function Fc(n){return t1(n)}function g4(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=Nl(n,r):r instanceof r1?a=Nl(n,q4(r)):a=zl(n,r),t=a;break;case"string":case"boolean":case"bigint":t=zl(n,r);break;default:t=Oc(n,r);break}return t}function Nl(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function zl(n,r){return n<r?-1:n>r?1:0}function Oc(n,r){return n.d(r)}function Dc(n){return z7(n)}function $1(n){return n=n===o?null:n,Object.create(n)}function BB(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function z7(n){if(!("kotlinHashCodeValue$"in n)){var r=Gl(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function Gl(){return Math.random()*4294967296|0}function t1(n){var r;return n==null?r="null":$l(n)?r="[...]":typeof n.toString!="function"?r=Nc(n):r=n.toString(),r}function Nc(n){return Object.prototype.toString.call(n)}function u1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(K7(n)&&K7(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!tt(n.$bound)||!tt(r.$bound))return!1;var i=n.$bound,l=r.$bound;return Dl(i,l)}return n===r}function P1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():z7(n);break;case"function":t=K7(n)?zc(n):z7(n);break;case"number":t=W0(n);break;case"boolean":t=b2(n);break;case"string":t=a2(String(n));break;case"bigint":t=Gc(n);break;case"symbol":t=Wc(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function zc(n){var r=n.$flags;r=w(31,r)+P1(n.$id)|0;var t=w(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&tt(e)){var i=e;r=w(31,r)+Lc(i)|0}return r}function b2(n){return n?1231:1237}function a2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var l=n.charCodeAt(i);r=w(r,31)+l|0}while(i!==e);return r}function Gc(n){var r=BigInt(32),t=BigInt(4294967295),a=mc(n),e=0,i;n<0?i=-1:i=1;var l=i;n:for(;;){if(a==0)break n;var u=a&t,v=Number(u);e=w(31,e)+v|0,a=a>>r}return w(e,l)}function Wc(n){var r=Uc(n)?Xc():Hc(),t=r.get(n);if(t!==o)return t;var a=Gl();return r.set(n,a),a}function Uc(n){return Symbol.keyFor(n)!=o}function Xc(){return G7===o&&(G7=new Map),G7}function Hc(){return W7===o&&(W7=new WeakMap),W7}var G7,W7;function CB(n){var r="Should be lowered";throw N0(t1(r))}function IB(n){var r="Should be lowered";throw N0(t1(r))}function t0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function s(n){return n.prototype}function Kc(n,r){var t;if(Wl(n)){var a;if(Wl(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function Wl(n){return n===o}function xe(n,r,t){U7(n,"message",Kc(r,t)),U7(n,"cause",t),U7(n,"name",Object.getPrototypeOf(n).constructor.name)}function U7(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function yn(){throw g9()}function Jc(){throw k9()}function o1(){throw p9()}function U0(n){var r;return n==null?Jc():r=n,r}function xB(){return Xl()}function Ul(n,r,t,a,e,i){var l=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:l,defaultConstructor:t}}function P(n,r,t,a,e,i,l,u){var v="class";X7(v,n,r,t,a,e,i,l,u)}function X7(n,r,t,a,e,i,l,u,v){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=Ul(n,t,a,u,v,l);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var d=i[h];h=h+1|0,Object.assign(_,d.prototype),_[d.Symbol]=!0}n==="interface"&&(r.Symbol=Xl())}function Xl(){return"#__interface_"+$c()}function $c(){return oa===o&&(oa=0),oa=oa+1|0,oa}var oa;function D1(n,r,t,a,e,i,l,u){var v="object";X7(v,n,r,t,a,e,i,l,u)}function D2(n,r,t,a,e,i,l,u){var v="interface";X7(v,n,r,t,a,e,i,l,u)}function Yc(n,r,t,a){P(n,"Lambda",o,r,t,a,o,o)}function AB(n,r,t,a){P(n,"Coroutine",o,r,t,a,o,o)}function qB(n,r,t,a){P(n,"FunctionReference",o,r,t,a,o,o)}function e2(n,r,t,a){D1(n,"Companion",o,r,t,a,o,o)}function Hl(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var l=n[0],u=new l.constructor(r);l.$type$!=null&&(u.$type$=l.$type$),r=0;var v=0,f=n.length-1|0;if(v<=f)do{var _=v;v=v+1|0;var h=n[_],c=0,d=h.length-1|0;if(c<=d)do{var g=c;c=c+1|0;var k=r;r=k+1|0,u[k]=h[g]}while(g!==d)}while(_!==f);return u}function l4(n){return n<<24>>24}function N1(n){var r;return n instanceof r1?r=Gn(n):r=Qc(n),r}function Qc(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function Zc(n){return n<<16>>16}function H7(n){var r=N1(n),t=Zc(r);return cc(t)}function k3(n,r){return new K4(n,r)}function Vc(){return rt(),Kl}var Kl;function nt(){return rt(),Ul("class",o,o,o,o,o)}function Ae(n,r,t,a,e,i){return rt(),a.get=a,a.set=e,a.callableName=n,nd(a,rd(r,e),t)}function nd(n,r,t){rt(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function rd(n,r){return rt(),Vc()[n][r==null?0:1]}function _a(n,r,t,a,e,i){return rt(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var Jl;function rt(){if(!Jl){Jl=!0;var n=[nt(),nt()],r=[nt(),nt()];Kl=[n,r,[nt(),nt()]]}}function $l(n){return tt(n)||b7(n)}function tt(n){return Array.isArray(n)}function K7(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function D(n,r){return n[r.Symbol]===!0}function at(n){var r;return tt(n)?r=!n.$type$:r=!1,r}function td(n){var r;return typeof n=="number"?r=!0:r=n instanceof r1,r}function ha(n){var r=typeof n;return r==="string"||r==="boolean"||td(n)||D(n,sa)}function E2(n){return typeof n=="string"||D(n,E7)}function PB(){return ad(),o}var o,Yl;function ad(){Yl||(Yl=!0,o=void 0)}function ed(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,I0.j2(t,a,n.length),n.fill(r,t,a)}function ca(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=m9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function J7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}return Ew(n,r,null)}function id(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function $7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=m9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function ld(n){var r=void 0;n.sort(r)}function Ql(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=m9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function ud(n,r){return Dl(n,r)}function Y7(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,I0.j2(t,a,n.length),n.fill(r,t,a)}function X6(n){return new l2(n)}function sd(n,r){n.length>1&&du(n,r)}function vd(n){n.length>1&&Cd(n)}function et(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,I0.j2(t,a,n.length),n.fill(r,t,a)}function Q7(n,r,t){for(var a=new Int32Array(t),e=0,i=0,l=0,u=0,v=n.length;u<v;){var f=I1(n,u);u=u+1|0;var _=r[j2(f)];if(i=i|(_&31)<<l,_<32){var h=e;e=h+1|0,a[h]=i,i=0,l=0}else l=l+5|0}return a}function fd(n){var r=(n.o()/2|0)-1|0;if(r<0)return F;var t=w6(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function Zl(n){return Vl(n)>=0}function Vl(n){var r=j2(n),t=nu(tu().l2_1,r),a=r-tu().l2_1[t]|0;return a<10?a:-1}function nu(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function ru(){Z7=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var Z7;function tu(){return Z7==null&&new ru,Z7}function od(n){return _d(n)!==0}function _d(n){var r=j2(n),t=nu(qe().m2_1,r),a=qe().m2_1[t],e=(a+qe().n2_1[t]|0)-1|0,i=qe().o2_1[t];if(r>e)return 0;var l=i&3;if(l===0){var u=2,v=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,v=v+(i>>u&127)|0,v>r)return 3;if(u=u+7|0,v=v+(i>>u&127)|0,v>r)return 0;u=u+7|0}while(f<=1);return 3}if(i<=7)return l;var h=r-a|0,c=i<=31?h%2|0:h;return i>>w(2,c)&3}function au(){V7=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=C1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=I1(n,e);r[j2(i)]=e}while(t<=a);var l="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",u=Q7(l,r,222),v=new Int32Array(u.length),f=0,_=u.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?v[h]=u[h]:v[h]=v[h-1|0]+u[h]|0}while(f<=_);this.m2_1=v;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=Q7(c,r,222);var d="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=Q7(d,r,222)}var V7;function qe(){return V7==null&&new au,V7}function hd(n){var r=j2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function z1(){}function Pe(n){for(var r=M0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),l=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,l)}return r}function H6(n){return n!==n}function cd(n){var r;return n===0?r=0:r=1<<(31-el(n)|0),r}function eu(n){return n===1/0||n===-1/0}function dd(n){return Ec(n)}function wd(n){return!eu(n)&&!H6(n)}function n9(){}s(n9).toString=function(){return"kotlin.Unit"};var F;function MB(){return F}function e6(n){var r;return n.toArray!==void 0?r=n.toArray():r=lu(n),r}function R0(n){return n<0&&ag(),n}function i2(n,r,t,a,e){I0.j2(a,e,n.length);var i=e-a|0;if(I0.j2(t,t+i|0,r.length),b7(r)&&b7(n)){var l=n.subarray(a,e);r.set(l,t)}else if(n!==r||t<=a){var u=0;if(u<i)do{var v=u;u=u+1|0,r[t+v|0]=n[a+v|0]}while(u<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function iu(n,r){return r}function lu(n){return eg(n)}function gd(n,r){return Array(r)}function K2(n){var r=[n];return new l2(r)}function uu(n){return og([n])}function nn(n){return n<0&&ig(),n}function da(n){return pg([n])}function jB(n){return n}function kd(n,r){su(n,r)}function pd(n){su(n,Rs())}function su(n,r){if(n.o()<=1)return F;var t=e6(n);du(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function rn(){f4.call(this)}s(rn).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.i(a)&&(r=!0)}return r},s(rn).toJSON=function(){return this.toArray()},s(rn).s2=function(){};function K6(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}s(K6).k=function(){return this.t2_1<this.v2_1.o()},s(K6).l=function(){if(!this.k())throw Z2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},s(K6).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw N0(t1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function vu(n,r){this.c3_1=n,K6.call(this,n),I0.d3(r,this.c3_1.o()),this.t2_1=r}function i6(n,r,t){k4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,I0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}s(i6).i3=function(n,r){I0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},s(i6).n=function(n){return I0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},s(i6).y2=function(n){I0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},s(i6).k2=function(n,r){return I0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},s(i6).o=function(){return this.h3_1},s(i6).s2=function(){return this.f3_1.s2()};function k4(){rn.call(this),this.x2_1=0}s(k4).i=function(n){return this.s2(),this.i3(this.o(),n),!0},s(k4).j=function(){return new K6(this)},s(k4).r=function(n){return this.n1(n)>=0},s(k4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},s(k4).q=function(n){return new vu(this,n)},s(k4).o1=function(n,r){return new i6(this,n,r)},s(k4).equals=function(n){return n===this?!0:n!=null&&D(n,Y0)?I0.k3(this,n):!1},s(k4).hashCode=function(){return I0.l3(this)};function l6(){P4.call(this),this.o3_1=null,this.p3_1=null}s(l6).q3=function(){return new m3(this)},s(l6).r3=function(){return new y3(this)},s(l6).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},s(l6).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},s(l6).s2=function(){};function bn(){rn.call(this)}s(bn).equals=function(n){return n===this?!0:n!=null&&D(n,pn)?bt.v3(this,n):!1},s(bn).hashCode=function(){return bt.w3(this)};function fu(n){if(!(n>=0)){var r="capacity must be non-negative.";throw m1(t1(r))}return Array(n)}function Me(n,r,t){n.fill(null,r,t)}function ou(n,r){return J7(n,r)}function _u(n,r){n[r]=null}function hu(){r9=this;var n=this,r=M1(0);r.h_1=!0,n.x3_1=r}var r9;function cu(){return r9==null&&new hu,r9}function md(n){var r=[];return l2.call(n,r),n}function V(){return md($1(s(l2)))}function yd(n,r){var t=[];if(l2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw m1(t1(a))}return r}function M1(n){return yd(n,$1(s(l2)))}function bd(n,r){var t=e6(n);return l2.call(r,t),r}function je(n){return bd(n,$1(s(l2)))}function Ed(n,r){var t=n.o();return n.g_1.length=n.o()+r|0,t}function t9(n,r){return I0.j3(r,n.o()),r}function Bd(n,r){return I0.d3(r,n.o()),r}function l2(n){cu(),k4.call(this),this.g_1=n,this.h_1=!1}s(l2).y3=function(){return this.s2(),this.h_1=!0,this.o()>0?this:cu().x3_1},s(l2).o=function(){return this.g_1.length},s(l2).n=function(n){return this.g_1[t9(this,n)]},s(l2).k2=function(n,r){this.s2(),t9(this,n);var t=this.g_1[n];return this.g_1[n]=r,t},s(l2).i=function(n){return this.s2(),this.g_1.push(n),this.x2_1=this.x2_1+1|0,!0},s(l2).i3=function(n,r){this.s2(),this.g_1.splice(Bd(this,n),0,r),this.x2_1=this.x2_1+1|0},s(l2).p=function(n){if(this.s2(),n.m())return!1;for(var r=Ed(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=R0(i);this.g_1[r+l|0]=e}return this.x2_1=this.x2_1+1|0,!0},s(l2).y2=function(n){this.s2(),t9(this,n),this.x2_1=this.x2_1+1|0;var r;return n===w6(this)?r=this.g_1.pop():r=this.g_1.splice(n,1)[0],r},s(l2).z3=function(){this.s2();var n=this;n.g_1=[],this.x2_1=this.x2_1+1|0},s(l2).n1=function(n){return Ph(this.g_1,n)},s(l2).toString=function(){return Tc(this.g_1)},s(l2).a4=function(){return[].slice.call(this.g_1)},s(l2).toArray=function(){return this.a4()},s(l2).s2=function(){if(this.h_1)throw Xn()};var Se;function du(n,r){if(wu()){var t=Id(r);n.sort(t)}else gu(n,0,ye(n),r)}function Cd(n){if(wu()){var r=xd;n.sort(r)}else gu(n,0,ye(n),Rs())}function wu(){var n=Se;if(n!=null)return n;Se=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=Ad;r.sort(e);var i=1,l=r.length;if(i<l)do{var u=i;i=i+1|0;var v=r[u-1|0],f=r[u];if((v&3)===(f&3)&&v>=f)return!1}while(i<l);return Se=!0,!0}function gu(n,r,t,a){var e=n.length,i=Array(e),l=a9(n,i,r,t,a);if(l!==n){var u=r;if(u<=t)do{var v=u;u=u+1|0,n[v]=l[v]}while(v!==t)}}function a9(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,l=a9(n,r,t,i,e),u=a9(n,r,i+1|0,a,e),v=l===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var d=l[f],g=u[_];e.compare(d,g)<=0?(v[c]=d,f=f+1|0):(v[c]=g,_=_+1|0)}else f<=i?(v[c]=l[f],f=f+1|0):(v[c]=u[_],_=_+1|0)}while(c!==a);return v}function Id(n){return function(r,t){return n.compare(r,t)}}function xd(n,r){return g4(n,r)}function Ad(n,r){return(n&3)-(r&3)|0}function e9(n,r){return l6.call(r),u4.call(r),r.f4_1=n,r}function ku(n){return e9(u9(),n),n}function X0(){return ku($1(s(u4)))}function qd(n,r,t){return e9(Au(n,r),t),t}function pu(n,r){return qd(n,1,r),r}function Pd(n){return pu(n,$1(s(u4)))}function mu(n,r){return e9(Td(n),r),r}function i9(n){return mu(n,$1(s(u4)))}s(u4).z3=function(){this.f4_1.z3()},s(u4).r1=function(n){return this.f4_1.h4(n)},s(u4).s1=function(n){return this.f4_1.s1(n)},s(u4).q3=function(){return new p3(this.f4_1)},s(u4).r3=function(){return new tn(this.f4_1)},s(u4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new l9(this.f4_1);this.g4_1=t,r=t}else r=n;return r},s(u4).t1=function(n){return this.f4_1.t1(n)},s(u4).r2=function(n,r){return this.f4_1.r2(n,r)},s(u4).o=function(){return this.f4_1.o()},s(u4).i4=function(n){return this.f4_1.i4(n)};function u4(){this.g4_1=null}function p3(n){bn.call(this),this.j4_1=n}s(p3).o=function(){return this.j4_1.o()},s(p3).m=function(){return this.j4_1.o()===0},s(p3).r=function(n){return this.j4_1.h4(n)},s(p3).i=function(n){throw Xn()},s(p3).p=function(n){throw Xn()},s(p3).j=function(){return this.j4_1.k4()},s(p3).s2=function(){return this.j4_1.l4()};function tn(n){rn.call(this),this.m4_1=n}s(tn).o=function(){return this.m4_1.o()},s(tn).m=function(){return this.m4_1.o()===0},s(tn).n4=function(n){return this.m4_1.s1(n)},s(tn).r=function(n){return this.n4(n)},s(tn).o4=function(n){throw Xn()},s(tn).i=function(n){return this.o4(n)},s(tn).p4=function(n){throw Xn()},s(tn).p=function(n){return this.p4(n)},s(tn).j=function(){return this.m4_1.q4()},s(tn).s2=function(){return this.m4_1.l4()};function l9(n){an.call(this,n)}s(l9).j=function(){return this.s4_1.t4()};function an(n){bn.call(this),this.s4_1=n}s(an).o=function(){return this.s4_1.o()},s(an).m=function(){return this.s4_1.o()===0},s(an).u4=function(n){return this.s4_1.w4(n)},s(an).r=function(n){return n!=null&&D(n,c3)?this.u4(n!=null&&D(n,c3)?n:o1()):!1},s(an).v4=function(n){throw Xn()},s(an).i=function(n){return this.v4(n!=null&&D(n,c3)?n:o1())},s(an).p=function(n){throw Xn()},s(an).m1=function(n){return this.s4_1.x4(n)},s(an).s2=function(){return this.s4_1.l4()};function wa(n){this.y4_1=n}s(wa).k=function(){return this.y4_1.k()},s(wa).l=function(){return this.y4_1.l().p1()},s(wa).w2=function(){return this.y4_1.w2()};function m3(n){bn.call(this),this.z4_1=n}s(m3).a5=function(n){throw De("Add is not supported on keys")},s(m3).i=function(n){return this.a5(n)},s(m3).h4=function(n){return this.z4_1.r1(n)},s(m3).r=function(n){return this.h4(n)},s(m3).j=function(){var n=this.z4_1.w1().j();return new wa(n)},s(m3).o=function(){return this.z4_1.o()},s(m3).s2=function(){return this.z4_1.s2()};function ga(n){this.b5_1=n}s(ga).k=function(){return this.b5_1.k()},s(ga).l=function(){return this.b5_1.l().q1()},s(ga).w2=function(){return this.b5_1.w2()};function y3(n){rn.call(this),this.c5_1=n}s(y3).o4=function(n){throw De("Add is not supported on values")},s(y3).i=function(n){return this.o4(n)},s(y3).n4=function(n){return this.c5_1.s1(n)},s(y3).r=function(n){return this.n4(n)},s(y3).j=function(){var n=this.c5_1.w1().j();return new ga(n)},s(y3).o=function(){return this.c5_1.o()},s(y3).s2=function(){return this.c5_1.s2()};function Re(n,r){return bn.call(r),Wn.call(r),r.d5_1=n,r}function yu(n){return Re(u9(),n),n}function ka(){return yu($1(s(Wn)))}function Md(n,r){Re(xu(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function bu(n,r,t){return Re(Au(n,r),t),t}function jd(n,r){return bu(n,1,r),r}function Eu(n){return jd(n,$1(s(Wn)))}s(Wn).i=function(n){return this.d5_1.r2(n,!0)==null},s(Wn).r=function(n){return this.d5_1.h4(n)},s(Wn).m=function(){return this.d5_1.o()===0},s(Wn).j=function(){return this.d5_1.k4()},s(Wn).o=function(){return this.d5_1.o()};function Wn(){}function Bu(n,r){return cd(w(h0(r,1),3))}function Cu(n,r){return el(r)+1|0}function Iu(n){if(n.o5_1.l5_1!==n.q5_1)throw Ju("The backing map has been modified after this entry was obtained.")}function Sd(n){return Te(8,n),n}function u9(){return Sd($1(s(V0)))}function Te(n,r){return V0.call(r,fu(n),null,new Int32Array(n),new Int32Array(Bu(lt,n)),2,0),r}function xu(n){return Te(n,$1(s(V0)))}function Rd(n,r){return Te(n.o(),r),r.i4(n),r}function Td(n){return Rd(n,$1(s(V0)))}function Ld(n,r,t){if(Te(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw m1(t1(a))}return t}function Au(n,r){return Ld(n,r,$1(s(V0)))}function it(n){return n.e5_1.length}function b3(n){return n.h5_1.length}function Le(n){n.l5_1=n.l5_1+1|0}function qu(n,r){Fd(n,r)?Mu(n,!0):Od(n,n.j5_1+r|0)}function Fd(n,r){var t=it(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(it(n)/4|0)}function Od(n,r){if(r<0)throw zu("too many elements");if(r>it(n)){var t=I0.r5(it(n),r);n.e5_1=ou(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:ou(e,t),n.g5_1=ca(n.g5_1,t);var i=Bu(lt,t);i>b3(n)&&ju(n,i)}}function Pu(n){var r=n.f5_1;if(r!=null)return r;var t=fu(it(n));return n.f5_1=t,t}function Fe(n,r){return r==null?0:w(P1(r),-1640531527)>>>n.k5_1|0}function Mu(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}Me(n.e5_1,a,n.j5_1),e==null||Me(e,a,n.j5_1),n.j5_1=a}function ju(n,r){Le(n),n.j5_1>n.m5_1&&Mu(n,!1),n.h5_1=new Int32Array(r),n.k5_1=Cu(lt,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!Dd(n,a))throw N0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function Dd(n,r){for(var t=Fe(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=b3(n)-1|0)}}function s9(n,r){for(var t=Fe(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(u1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=b3(n)-1|0)}}function Nd(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&u1(U0(n.f5_1)[t],r))return t}return-1}function Su(n,r){n.l4();n:for(;;)for(var t=Fe(n,r),a=t2(w(n.i5_1,2),b3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=it(n)){qu(n,1);continue n}var l=n.j5_1;n.j5_1=l+1|0;var u=l;return n.e5_1[u]=r,n.g5_1[u]=t,n.h5_1[t]=u+1|0,n.m5_1=n.m5_1+1|0,Le(n),e>n.i5_1&&(n.i5_1=e),u}if(u1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){ju(n,w(b3(n),2));continue n}var v=t;t=v-1|0,v===0&&(t=b3(n)-1|0)}}function zd(n,r){_u(n.e5_1,r);var t=n.f5_1;t==null||_u(t,r),Gd(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,Le(n)}function Gd(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=b3(n)-1|0);var l=n.h5_1[t];if(e=e+1|0,e>n.i5_1||l===0)return n.h5_1[a]=0,F;var u=Fe(n,n.e5_1[l-1|0]);((u-t|0)&(b3(n)-1|0))>=e&&(n.h5_1[a]=l,n.g5_1[l-1|0]=a,a=t,e=0)}}function Wd(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function Ud(n,r){var t=Su(n,r.p1()),a=Pu(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return u1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function Xd(n,r){if(r.m())return!1;qu(n,r.o());for(var t=r.j(),a=!1;t.k();)Ud(n,t.l())&&(a=!0);return a}function Ru(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var lt;function SB(){return lt}function En(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}s(En).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},s(En).k=function(){return this.x5_1<this.w5_1.j5_1},s(En).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw N0(t1(n))}this.w5_1.l4(),zd(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},s(En).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw d9()};function v9(n){En.call(this,n)}s(v9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function f9(n){En.call(this,n)}s(f9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=U0(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function pa(n){En.call(this,n)}s(pa).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new J6(this.w5_1,this.y5_1);return this.a6(),t},s(pa).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:P1(t),e=a??0,i=U0(this.w5_1.f5_1)[this.y5_1],l=i==null?null:P1(i),u=e^(l??0);return this.a6(),u},s(pa).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw Z2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];u1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=U0(this.w5_1.f5_1)[this.y5_1];u1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function J6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}s(J6).p1=function(){return Iu(this),this.o5_1.e5_1[this.p5_1]},s(J6).q1=function(){return Iu(this),U0(this.o5_1.f5_1)[this.p5_1]},s(J6).equals=function(n){var r,t;return n!=null&&D(n,c3)?t=u1(n.p1(),this.p1()):t=!1,t?r=u1(n.q1(),this.q1()):r=!1,r},s(J6).hashCode=function(){var n=this.p1(),r=n==null?null:P1(n),t=r??0,a=this.q1(),e=a==null?null:P1(a);return t^(e??0)},s(J6).toString=function(){return Q2(this.p1())+"="+Q2(this.q1())};function V0(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=Cu(lt,b3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}s(V0).o=function(){return this.m5_1},s(V0).u6=function(){this.l4(),this.n5_1=!0},s(V0).s1=function(n){return Nd(this,n)>=0},s(V0).t1=function(n){var r=s9(this,n);return r<0?null:U0(this.f5_1)[r]},s(V0).h4=function(n){return s9(this,n)>=0},s(V0).r2=function(n,r){var t=Su(this,n),a=Pu(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},s(V0).i4=function(n){this.l4(),Xd(this,n.w1())},s(V0).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);Me(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||Me(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,Le(this)},s(V0).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&D(n,r0)?t=Wd(this,n):t=!1,r=t}return r},s(V0).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},s(V0).toString=function(){var n=_6(2+w(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},s(V0).l4=function(){if(this.n5_1)throw Xn()},s(V0).w4=function(n){var r=s9(this,n.p1());return r<0?!1:u1(U0(this.f5_1)[r],n.q1())},s(V0).v6=function(n){return this.w4(D(n,c3)?n:o1())},s(V0).k4=function(){return new v9(this)},s(V0).q4=function(){return new f9(this)},s(V0).t4=function(){return new pa(this)};function Tu(){}function Hd(n){return ku(n),u6.call(n),n}function M0(){return Hd($1(s(u6)))}function Kd(n,r){return pu(n,r),u6.call(r),r}function en(n){return Kd(n,$1(s(u6)))}function Jd(n,r){return mu(n,r),u6.call(r),r}function $d(n){return Jd(n,$1(s(u6)))}s(u6).s2=function(){return this.f4_1.l4()};function u6(){}function Yd(n){return yu(n),Bn.call(n),n}function s6(){return Yd($1(s(Bn)))}function Qd(n,r){return Md(n,r),Bn.call(r),r}function Zd(n){return Qd(n,$1(s(Bn)))}function Vd(n,r,t){return bu(n,r,t),Bn.call(t),t}function nw(n,r){return Vd(n,1,r),r}function o9(n){return nw(n,$1(s(Bn)))}function rw(n,r){return Re(n,r),Bn.call(r),r}function tw(n){return rw(n,$1(s(Bn)))}function Lu(){_9=this;var n=this,r=xu(0);r.u6(),n.c7_1=tw(r)}var _9;function aw(){return _9==null&&new Lu,_9}s(Bn).y3=function(){return this.d5_1.u6(),this.o()>0?this:aw().c7_1},s(Bn).s2=function(){return this.d5_1.l4()};function Bn(){}function Un(){}function E3(n){Oe.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}s(E3).m7=function(){return U0(this.l7_1)},s(E3).n7=function(n){for(var r=this,t=Qs(n)?null:n,a=ak(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===er())return F;t=i,a=null}catch(c){var l=c;t=null,a=l}e.q7();var u=U0(e.f7_1);if(u instanceof E3)r=u;else{if(a!=null){var v=a,f=nv(v);u.r7(f)}else{var _=t,h=_;u.r7(h)}return F}}},s(E3).r7=function(n){return this.n7(n)};function ut(){}s(ut).m7=function(){var n="This continuation is already complete";throw N0(t1(n))},s(ut).n7=function(n){var r="This continuation is already complete";throw N0(t1(r))},s(ut).r7=function(n){return this.n7(n)},s(ut).toString=function(){return"This continuation is already complete"};var h9;function RB(){return h9}function Oe(){this.p7_1=null}s(Oe).q7=function(){var n=this.p7_1;n!=null&&n!==this&&U0(this.m7().s7(z9)).t7(n),this.p7_1=h9};function ew(n,r,t){return new c9(t,n,r,t)}function TB(n,r,t){throw new I8("It is intrinsic method")}function c9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,E3.call(this,D(n,Ct)?n:o1())}s(c9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function iw(n){return Cn(n),st.call(n),n}function Xn(){var n=iw($1(s(st)));return t0(n,Xn),n}function lw(n,r){return f6(n,r),st.call(r),r}function De(n){var r=lw(n,$1(s(st)));return t0(r,De),r}function st(){t0(this,st)}function Fu(n){return Cn(n),v6.call(n),n}function Ou(){var n=Fu($1(s(v6)));return t0(n,Ou),n}function Du(n,r){return f6(n,r),v6.call(r),r}function m1(n){var r=Du(n,$1(s(v6)));return t0(r,m1),r}function v6(){t0(this,v6)}function Cn(n){return Gu(n),s4.call(n),n}function Nu(){var n=Cn($1(s(s4)));return t0(n,Nu),n}function f6(n,r){return Ne(n,r),s4.call(r),r}function zu(n){var r=f6(n,$1(s(s4)));return t0(r,zu),r}function s4(){t0(this,s4)}function Gu(n){return xe(n),Hn.call(n),n}function Wu(){var n=Gu($1(s(Hn)));return t0(n,Wu),n}function Ne(n,r){return xe(r,n),Hn.call(r),r}function Uu(n){var r=Ne(n,$1(s(Hn)));return t0(r,Uu),r}function Hn(){t0(this,Hn)}function uw(n){return Cn(n),vt.call(n),n}function Z2(){var n=uw($1(s(vt)));return t0(n,Z2),n}function sw(n,r){return f6(n,r),vt.call(r),r}function B2(n){var r=sw(n,$1(s(vt)));return t0(r,B2),r}function vt(){t0(this,vt)}function vw(n){return Cn(n),ft.call(n),n}function Xu(){var n=vw($1(s(ft)));return t0(n,Xu),n}function fw(n,r){return f6(n,r),ft.call(r),r}function In(n){var r=fw(n,$1(s(ft)));return t0(r,In),r}function ft(){t0(this,ft)}function ow(n){return Cn(n),$6.call(n),n}function Hu(){var n=ow($1(s($6)));return t0(n,Hu),n}function Ku(n,r){return f6(n,r),$6.call(r),r}function N0(n){var r=Ku(n,$1(s($6)));return t0(r,N0),r}function $6(){t0(this,$6)}function _w(n){return Cn(n),ot.call(n),n}function d9(){var n=_w($1(s(ot)));return t0(n,d9),n}function hw(n,r){return f6(n,r),ot.call(r),r}function Ju(n){var r=hw(n,$1(s(ot)));return t0(r,Ju),r}function ot(){t0(this,ot)}function cw(n){return Cn(n),_t.call(n),n}function $u(){var n=cw($1(s(_t)));return t0(n,$u),n}function dw(n,r){return f6(n,r),_t.call(r),r}function w9(n){var r=dw(n,$1(s(_t)));return t0(r,w9),r}function _t(){t0(this,_t)}function ww(n){return Fu(n),ht.call(n),n}function Yu(){var n=ww($1(s(ht)));return t0(n,Yu),n}function gw(n,r){return Du(n,r),ht.call(r),r}function Qu(n){var r=gw(n,$1(s(ht)));return t0(r,Qu),r}function ht(){t0(this,ht)}function kw(n){return xe(n),ct.call(n),n}function Zu(){var n=kw($1(s(ct)));return t0(n,Zu),n}function pw(n,r){return xe(r,n),ct.call(r),r}function ct(){t0(this,ct)}function mw(n){return Cn(n),ze.call(n),n}function g9(){var n=mw($1(s(ze)));return t0(n,g9),n}function ze(){t0(this,ze)}function yw(n){return Cn(n),Ge.call(n),n}function k9(){var n=yw($1(s(Ge)));return t0(n,k9),n}function Ge(){t0(this,Ge)}function bw(n){return Cn(n),We.call(n),n}function p9(){var n=bw($1(s(We)));return t0(n,p9),n}function We(){t0(this,We)}function m9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var l=e,u=e;e=u+1|0,i[l]=n[u]}return r}function Ew(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function Ue(n){return new Sa(n)}function A0(n){var r;if(H6(n))throw m1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=N1(Math.round(n)),r}function Vu(n){return n<0?-n|0:n}function Bw(n){var r;if(H6(n))throw m1("Cannot round NaN value.");return n>q4(new r1(-1,2147483647))?r=new r1(-1,2147483647):n<q4(new r1(0,-2147483648))?r=new r1(0,-2147483648):r=Ie(Math.round(n)),r}function Xe(n,r,t){o6.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}s(Xe).l8=function(){return this.i8_1},s(Xe).m8=function(){return this.j8_1};function o6(){}s(o6).equals=function(n){var r;return n instanceof ns?r=!1:n instanceof o6?r=u1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},s(o6).hashCode=function(){var n=this.m8(),r=n==null?null:a2(n);return r??0},s(o6).toString=function(){return"class "+this.m8()};function ns(){}function ma(){}function rs(n){n.lastIndex=0}function Cw(n){return ya.call(n,null),n}function ts(){var n=Cw($1(s(ya)));return t0(n,ts),n}function ya(n){Ne(n,this),t0(this,ya)}function Iw(n,r){return as(r),r}function _6(n){return Iw(n,$1(s(J2)))}function as(n){return J2.call(n,""),n}function C2(){return as($1(s(J2)))}function J2(n){this.q6_1=n}s(J2).a=function(){return this.q6_1.length},s(J2).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(C1(r)-1|0))t=O2(r,n);else throw In("index: "+n+", length: "+this.a()+"}");return t},s(J2).c=function(n,r){return v4(this.q6_1,n,r)},s(J2).t6=function(n){return this.q6_1=this.q6_1+X2(n),this},s(J2).e=function(n){return this.q6_1=this.q6_1+Q2(n),this},s(J2).n8=function(n,r,t){return this.o8(n??"null",r,t)},s(J2).r6=function(n){return this.q6_1=this.q6_1+Q2(n),this},s(J2).p8=function(n){return this.q6_1=this.q6_1+n,this},s(J2).q8=function(n){return this.s6(n.toString())},s(J2).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},s(J2).toString=function(){return this.q6_1},s(J2).r8=function(){return this.q6_1="",this},s(J2).o8=function(n,r,t){var a=t1(n);return I0.s8(r,t,a.length),this.q6_1=this.q6_1+v4(a,r,t),this};function He(n){var r=X2(n).toUpperCase();return r.length>1?n:I1(r,0)}function xw(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:y2(n,128)<0?!1:Zl(n)||od(n)}function Ke(n){return hd(n)}function es(n){return 48<=n&&n<=57?!0:y2(n,128)<0?!1:Zl(n)}function Aw(n,r){return Ce(n,ba(r))}function ba(n){if(!(2<=n&&n<=36))throw m1("radix "+n+" was not in valid range 2..36");return n}function is(n){var r=+n,t;return H6(r)&&!ss(n)||r===0&&b8(n)?t=null:t=r,t}function ls(n){var r=H0(n),t;return r==null?m8(n):t=r,t}function dt(n){var r=+n;return(H6(r)&&!ss(n)||r===0&&b8(n))&&m8(n),r}function Y6(n,r){return n.toString(ba(r))}function Je(n,r){var t=p8(n,r),a;return t==null?m8(n):a=t,a}function us(n){var r=Dg(n),t;return r==null?m8(n):t=r,t}function ss(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function y9(n,r){var t=y2(n,48)>=0&&y2(n,57)<=0?a6(n,48):y2(n,65)>=0&&y2(n,90)<=0?a6(n,65)+10|0:y2(n,97)>=0&&y2(n,122)<=0?a6(n,97)+10|0:y2(n,128)<0?-1:y2(n,65313)>=0&&y2(n,65338)<=0?a6(n,65313)+10|0:y2(n,65345)>=0&&y2(n,65370)<=0?a6(n,65345)+10|0:Vl(n);return t>=r?-1:t}function qw(n,r,t){return ln.call(t,n,da(r)),t}function h6(n,r){return qw(n,r,$1(s(ln)))}function Pw(n,r){return ln.call(r,n,An()),r}function X4(n){return Pw(n,$1(s(ln)))}function $e(){b9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}s($e).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},s($e).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var b9;function Ye(){return b9==null&&new $e,b9}function Mw(n){return function(r){return Tw(r,n)}}function ln(n,r){Ye(),this.y8_1=n,this.z8_1=t6(r),this.a9_1=new RegExp(n,Rw(r,"gu")),this.b9_1=null,this.c9_1=null}s(ln).d9=function(n){rs(this.a9_1);var r=this.a9_1.exec(t1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===C1(n)},s(ln).e9=function(n){return rs(this.a9_1),this.a9_1.test(t1(n))},s(ln).f9=function(n,r){if(r<0||r>C1(n))throw In("Start index out of bounds: "+r+", input length: "+C1(n));return os(this.a9_1,t1(n),r,this.a9_1)},s(ln).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},s(ln).h9=function(n,r){if(!$n(r,92)&&!$n(r,36)){var t=t1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,Mw(r))},s(ln).i9=function(n,r){var t=this.g9(n);if(t==null)return t1(n);var a=0,e=C1(n),i=_6(e);do{var l=U0(t);i.n8(n,a,l.j9().n9()),i.e(r(l)),a=l.j9().o9()+1|0,t=l.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},s(ln).toString=function(){return this.a9_1.toString()};var vs;function jw(){if(vs)return F;vs=!0,fs=new E9("IGNORE_CASE",0,"i"),Sw=new E9("MULTILINE",1,"m")}var fs,Sw;function E9(n,r,t){K1.call(this,n,r),this.r9_1=t}function Q6(n){this.s9_1=n}s(Q6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},s(Q6).hashCode=function(){return a2(this.s9_1)},s(Q6).equals=function(n){return this===n?!0:!(!(n instanceof Q6)||this.s9_1!==n.s9_1)};function Rw(n,r){return m2(n,"",r,o,o,o,Dw)}function os(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=k3(e.index,n.lastIndex-1|0);return new Z6(i,e,a,r)}function Tw(n,r){for(var t=0,a=C2();t<r.length;){var e=t;t=e+1|0;var i=I1(r,e);if(i===92){if(t===r.length)throw m1("The Char to be escaped is missing");var l=t;t=l+1|0,a.t6(I1(r,l))}else if(i===36){if(t===r.length)throw m1("Capturing group index is missing");if(I1(r,t)===123){t=t+1|0;var u=Lw(r,t);if(t===u)throw m1("Named capturing group reference should have a non-empty name");if(u===r.length||I1(r,u)!==125)throw m1("Named capturing group reference is missing trailing '}'");var v=v4(r,t,u),f=Fw(n.t9(),v),_=f==null?null:f.s9_1;a.s6(_??""),t=u+1|0}else{var h=I1(r,t);if(!(48<=h&&h<=57))throw m1("Invalid capturing group reference");var c=n.t9(),d=Ow(r,t,c.o()),g=ls(v4(r,t,d));if(g>=c.o())throw In("Group with index "+g+" does not exist");var k=c.n(g),p=k==null?null:k.s9_1;a.s6(p??""),t=d}}else a.t6(i)}return a.toString()}function Lw(n,r){var t=r;n:for(;t<n.length;){if(I1(n,t)===125)break n;t=t+1|0}return t}function Fw(n,r){var t=D(n,V9)?n:null,a;if(t==null)throw De("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function Ow(n,r,t){var a=r+1|0,e=a6(I1(n,r),48);n:for(;;){var i;if(a<n.length){var l=I1(n,a);i=48<=l?l<=57:!1}else i=!1;if(!i)break n;var u=w(e,10)+a6(I1(n,a),48)|0;if(0<=u&&u<t)e=u,a=a+1|0;else break n}return a}function Dw(n){return n.r9_1}function Nw(n){return function(r){return n.n(r)}}function zw(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function Gw(n,r){if(r<Qn(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function wt(n,r){this.v9_1=n,this.w9_1=r,f4.call(this)}s(wt).o=function(){return this.v9_1.length},s(wt).j=function(){var n=hl(Bs(this));return cl(n,Nw(this)).j()},s(wt).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new Q6(r),t},s(wt).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw m1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!zw(this.w9_1,a,n))throw m1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new Q6(e!=null&&typeof e=="string"?e:o1()),i};function Qe(n){this.ea_1=n,p4.call(this)}s(Qe).o=function(){return this.ea_1.length},s(Qe).n=function(n){var r=this.ea_1[n];return r??""};function Z6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new wt(r,this),this.z9_1=null}s(Z6).j9=function(){return this.x9_1},s(Z6).q1=function(){var n=this.ba_1[0];return U0(n)},s(Z6).t9=function(){return this.y9_1},s(Z6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new Qe(this.ba_1)}return U0(this.z9_1)},s(Z6).l=function(){return os(this.ca_1,this.da_1,this.aa_1.m()?Gw(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function c6(){return jw(),fs}var Ww;function v4(n,r,t){return Ea(),n.substring(r,t)}function Ze(n,r){return Ea(),n.substring(r)}function Uw(n,r,t){if(t=t===o?!1:t,Ea(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var l=0;if(l<i)do{var u=l;l=l+1|0;var v=I1(n,u),f=I1(r,u);if(v!==f&&(v=He(v),f=He(f),v!==f)){var _=v,h=X2(_).toLowerCase();v=I1(h,0);var c=f,d=X2(c).toLowerCase();if(f=I1(d,0),v!==f)return y2(v,f)}}while(l<i);return a-e|0}else return g4(n,r)}function gt(n){return Ea(),Jw(n,0,n.length,!1)}function V6(n){this.ga_1=n}s(V6).ha=function(n,r){return this.ga_1(n,r)},s(V6).compare=function(n,r){return this.ha(n,r)},s(V6).h2=function(){return this.ga_1},s(V6).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(V6).hashCode=function(){return P1(this.h2())};function Xw(n,r){return Ea(),Uw(n,r,!0)}var _s;function Ea(){if(!_s){_s=!0;var n=Xw;Ww=new V6(n)}}function Ve(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ye().w8(r),a?"gui":"gu"),i=Ye().x8(t);return n.replace(e,i)}function Kn(n,r,t){return t=t===o?!1:t,t?Ca(n,0,r,0,r.length,t):n.startsWith(r,0)}function Ba(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var l=I1(n,i),u=I1(r,i);if(!k8(l,u,t))return!1}while(a<e);return!0}function Hw(n,r,t,a){return a=a===o?!1:a,a?Ca(n,t,r,0,r.length,a):n.startsWith(r,t)}function B9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ye().w8(X2(r)),a?"gui":"gu"),i=X2(t);return n.replace(e,i)}function Kw(n,r,t){return t=t===o?!1:t,t?Ca(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function Ca(n,r,t,a,e,i){return i=i===o?!1:i,ja(n,r,t,a,e,i)}function C9(){return n8(),hs}var hs;function Jw(n,r,t,a){if(n8(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw m1(t1(e))}for(var i=new Int8Array(w(t-r|0,3)),l=0,u=r;u<t;){var v=u;u=v+1|0;var f=I1(n,v),_=j2(f);if(_<128){var h=l;l=h+1|0,i[h]=l4(_)}else if(_<2048){var c=l;l=c+1|0,i[c]=l4(_>>6|192);var d=l;l=d+1|0,i[d]=l4(_&63|128)}else if(_<55296||_>=57344){var g=l;l=g+1|0,i[g]=l4(_>>12|224);var k=l;l=k+1|0,i[k]=l4(_>>6&63|128);var p=l;l=p+1|0,i[p]=l4(_&63|128)}else{var m=$w(n,_,u,t,a);if(m<=0){var y=l;l=y+1|0,i[y]=C9()[0];var b=l;l=b+1|0,i[b]=C9()[1];var C=l;l=C+1|0,i[C]=C9()[2]}else{var B=l;l=B+1|0,i[B]=l4(m>>18|240);var I=l;l=I+1|0,i[I]=l4(m>>12&63|128);var x=l;l=x+1|0,i[x]=l4(m>>6&63|128);var q=l;l=q+1|0,i[q]=l4(m&63|128),u=u+1|0}}}return i.length===l?i:$7(i,l)}function $w(n,r,t,a,e){if(n8(),!(55296<=r&&r<=56319)||t>=a)return cs(0,t,e);var i=I1(n,t),l=j2(i);return 56320<=l&&l<=57343?65536+((r&1023)<<10)|0|l&1023:cs(0,t,e)}function cs(n,r,t){if(n8(),t)throw new ya("Malformed sequence starting at "+(r-1|0));return-n|0}var ds;function n8(){ds||(ds=!0,hs=new Int8Array([-17,-65,-67]))}function Yw(n){return function(r){return r===n?"(this Collection)":Q2(r)}}function f4(){}s(f4).r=function(n){var r;n:{var t;if(D(this,U1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=!0;break n}}r=!1}return r},s(f4).m1=function(n){var r;n:{var t;if(D(n,U1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},s(f4).m=function(){return this.o()===0},s(f4).toString=function(){return m2(this,", ","[","]",o,o,Yw(this))},s(f4).toArray=function(){return lu(this)};function ws(n){return n.ia_1=3,n.ka(),n.ia_1===1}function nr(){this.ia_1=0,this.ja_1=null}s(nr).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=ws(this);break;default:throw m1("hasNext called when the iterator is in the FAILED state.")}return n},s(nr).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!ws(this))throw Z2();return this.ia_1=0,this.ja_1},s(nr).la=function(n){this.ja_1=n,this.ia_1=1},s(nr).ma=function(){this.ia_1=2};function kt(n,r,t){p4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,I0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}s(kt).n=function(n){return I0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},s(kt).o=function(){return this.pa_1},s(kt).o1=function(n,r){return I0.j2(n,r,this.pa_1),new kt(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function pt(n){this.ra_1=n,this.qa_1=0}s(pt).k=function(){return this.qa_1<this.ra_1.o()},s(pt).l=function(){if(!this.k())throw Z2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function gs(n,r){this.ua_1=n,pt.call(this,n),I0.d3(r,this.ua_1.o()),this.qa_1=r}function B3(){this.i2_1=2147483639}s(B3).j3=function(n,r){if(n<0||n>=r)throw In("index: "+n+", size: "+r)},s(B3).d3=function(n,r){if(n<0||n>r)throw In("index: "+n+", size: "+r)},s(B3).j2=function(n,r,t){if(n<0||r>t)throw In("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw m1("fromIndex: "+n+" > toIndex: "+r)},s(B3).s8=function(n,r,t){if(n<0||r>t)throw In("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw m1("startIndex: "+n+" > endIndex: "+r)},s(B3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},s(B3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=w(31,r),i=a==null?null:P1(a);r=e+(i??0)|0}return r},s(B3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!u1(e,i))return!1}return!0};var I0;function LB(){return I0}function p4(){f4.call(this)}s(p4).j=function(){return new pt(this)},s(p4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},s(p4).q=function(n){return new gs(this,n)},s(p4).o1=function(n,r){return new kt(this,n,r)},s(p4).equals=function(n){return n===this?!0:n!=null&&D(n,Y0)?I0.k3(this,n):!1},s(p4).hashCode=function(){return I0.l3(this)};function r8(n){this.va_1=n}s(r8).k=function(){return this.va_1.k()},s(r8).l=function(){return this.va_1.l().p1()};function t8(n){this.wa_1=n}s(t8).k=function(){return this.wa_1.k()},s(t8).l=function(){return this.wa_1.l().q1()};function Qw(n,r){return ks(n,r.p1())+"="+ks(n,r.q1())}function ks(n,r){return r===n?"(this Map)":Q2(r)}function ps(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(u1(i.p1(),r)){a=i;break n}}a=null}return a}function ms(){}var ys;function FB(){return ys}function mt(n){this.xa_1=n,rr.call(this)}s(mt).h4=function(n){return this.xa_1.r1(n)},s(mt).r=function(n){return this.h4(n)},s(mt).j=function(){var n=this.xa_1.w1().j();return new r8(n)},s(mt).o=function(){return this.xa_1.o()};function Zw(n){return function(r){return Qw(n,r)}}function yt(n){this.ya_1=n,f4.call(this)}s(yt).n4=function(n){return this.ya_1.s1(n)},s(yt).r=function(n){return this.n4(n)},s(yt).j=function(){var n=this.ya_1.w1().j();return new t8(n)},s(yt).o=function(){return this.ya_1.o()};function P4(){this.s3_1=null,this.t3_1=null}s(P4).r1=function(n){return ps(this,n)!=null},s(P4).s1=function(n){var r=this.w1(),t;n:{var a;if(D(r,U1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(u1(i.q1(),n)){t=!0;break n}}t=!1}return t},s(P4).u3=function(n){if(!(n!=null&&D(n,c3)))return!1;var r=n.p1(),t=n.q1(),a=(D(this,r0)?this:o1()).t1(r);if(!u1(t,a))return!1;var e;return a==null?e=!(D(this,r0)?this:o1()).r1(r):e=!1,!e},s(P4).equals=function(n){if(n===this)return!0;if(!(n!=null&&D(n,r0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(D(r,U1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},s(P4).t1=function(n){var r=ps(this,n);return r==null?null:r.q1()},s(P4).hashCode=function(){return P1(this.w1())},s(P4).m=function(){return this.o()===0},s(P4).o=function(){return this.w1().o()},s(P4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new mt(this)}return U0(this.s3_1)},s(P4).toString=function(){var n=this.w1();return m2(n,", ","{","}",o,o,Zw(this))},s(P4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new yt(this)}return U0(this.t3_1)};function a8(){}s(a8).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:P1(a);r=e+(i??0)|0}return r},s(a8).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var bt;function OB(){return bt}function rr(){f4.call(this)}s(rr).equals=function(n){return n===this?!0:n!=null&&D(n,pn)?bt.v3(this,n):!1},s(rr).hashCode=function(){return bt.w3(this)};function Vw(n){return k4.call(n),d2.call(n),n.bb_1=q9().db_1,n}function I9(){return Vw($1(s(d2)))}function e8(n,r){if(r<0)throw N0("Deque is too big.");if(r<=n.bb_1.length)return F;if(n.bb_1===q9().db_1){var t=n,a=h0(r,10);return t.bb_1=Array(a),F}var e=I0.r5(n.bb_1.length,r);ng(n,e)}function ng(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;i2(a,t,0,e,i);var l=n.bb_1,u=n.bb_1.length-n.ab_1|0,v=n.ab_1;i2(l,t,u,0,v),n.ab_1=0,n.bb_1=t}function un(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function bs(n,r){return r===ye(n.bb_1)?0:r+1|0}function x9(n,r){return r===0?ye(n.bb_1):r-1|0}function rg(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var l=e;if(e=e+1|0,!a.k())break n;n.bb_1[l]=a.l()}while(e<i);var u=0,v=n.ab_1;if(u<v)n:do{var f=u;if(u=u+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(u<v);n.cb_1=n.cb_1+t.o()|0}function tg(n,r,t){r<t?et(n.bb_1,null,r,t):(et(n.bb_1,null,r,n.bb_1.length),et(n.bb_1,null,0,t))}function d6(n){n.x2_1=n.x2_1+1|0}function Es(){A9=this;var n=this;n.db_1=[],this.eb_1=10}var A9;function q9(){return A9==null&&new Es,A9}s(d2).o=function(){return this.cb_1},s(d2).m=function(){return this.cb_1===0},s(d2).fb=function(n){d6(this),e8(this,this.cb_1+1|0),this.ab_1=x9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},s(d2).gb=function(n){d6(this),e8(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[un(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},s(d2).hb=function(){if(this.m())throw B2("ArrayDeque is empty.");d6(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=bs(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},s(d2).ib=function(){if(this.m())throw B2("ArrayDeque is empty.");d6(this);var n=w6(this),r=un(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},s(d2).jb=function(){return this.m()?null:this.ib()},s(d2).i=function(n){return this.gb(n),!0},s(d2).i3=function(n,r){if(I0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),F;if(n===0)return this.fb(r),F;d6(this),e8(this,this.cb_1+1|0);var t=un(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=x9(this,t),e=x9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,l=this.bb_1,u=this.ab_1,v=this.ab_1+1|0,f=a+1|0;i2(i,l,u,v,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,d=this.ab_1,g=this.bb_1.length;i2(_,h,c,d,g),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;i2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var y=this.cb_1,b=un(this,this.ab_1+y|0);if(t<b){var C=this.bb_1,B=this.bb_1,I=t+1|0;i2(C,B,I,t,b)}else{var x=this.bb_1,q=this.bb_1;i2(x,q,1,0,b),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var A=this.bb_1,j=this.bb_1,R=t+1|0,L=this.bb_1.length-1|0;i2(A,j,R,t,L)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},s(d2).p=function(n){if(n.m())return!1;d6(this),e8(this,this.cb_1+n.o()|0);var r=this.cb_1,t=un(this,this.ab_1+r|0);return rg(this,t,n),!0},s(d2).n=function(n){I0.j3(n,this.cb_1);var r=un(this,this.ab_1+n|0);return this.bb_1[r]},s(d2).k2=function(n,r){I0.j3(n,this.cb_1);var t=un(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},s(d2).r=function(n){return this.n1(n)!==-1},s(d2).n1=function(n){var r=this.cb_1,t=un(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,u1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var l=this.ab_1,u=this.bb_1.length;if(l<u)do{var v=l;if(l=l+1|0,u1(n,this.bb_1[v]))return v-this.ab_1|0}while(l<u);var f=0;if(f<t)do{var _=f;if(f=f+1|0,u1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},s(d2).y2=function(n){if(I0.j3(n,this.cb_1),n===w6(this))return this.ib();if(n===0)return this.hb();d6(this);var r=un(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,l=this.ab_1;i2(a,e,i,l,r)}else{var u=this.bb_1,v=this.bb_1;i2(u,v,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,d=this.bb_1.length-1|0;i2(f,_,h,c,d)}this.bb_1[this.ab_1]=null,this.ab_1=bs(this,this.ab_1)}else{var g=w6(this),k=un(this,this.ab_1+g|0);if(r<=k){var p=this.bb_1,m=this.bb_1,y=r+1|0,b=k+1|0;i2(p,m,r,y,b)}else{var C=this.bb_1,B=this.bb_1,I=r+1|0,x=this.bb_1.length;i2(C,B,r,I,x),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var q=this.bb_1,A=this.bb_1,j=k+1|0;i2(q,A,0,1,j)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},s(d2).z3=function(){if(!this.m()){d6(this);var n=this.cb_1,r=un(this,this.ab_1+n|0);tg(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},s(d2).kb=function(n){var r=n.length>=this.cb_1?n:gd(n,this.cb_1),t=at(r)?r:o1(),a=this.cb_1,e=un(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,l=this.ab_1;i2(i,t,0,l,e)}else if(!this.m()){var u=this.bb_1,v=this.ab_1,f=this.bb_1.length;i2(u,t,0,v,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;i2(_,t,h,0,e)}var c=iu(this.cb_1,t);return at(c)?c:o1()},s(d2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},s(d2).toArray=function(){return this.a4()};function d2(){q9(),this.ab_1=0,this.cb_1=0}function w6(n){return n.o()-1|0}function ag(){throw w9("Index overflow has happened.")}function eg(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function f0(n){return n.length>0?X6(n):o0()}function o0(){return Cs()}function Bs(n){return k3(0,n.o()-1|0)}function i8(){}s(i8).k=function(){return!1},s(i8).l=function(){throw Z2()};var Et;function DB(){return Et}function P9(n){switch(n.o()){case 0:return o0();case 1:return K2(n.n(0));default:return n}}function m4(){M9=this,this.lb_1=new r1(-1478467534,-1720727600)}s(m4).equals=function(n){var r;return n!=null&&D(n,Y0)?r=n.m():r=!1,r},s(m4).hashCode=function(){return 1},s(m4).toString=function(){return"[]"},s(m4).o=function(){return 0},s(m4).m=function(){return!0},s(m4).mb=function(n){return!1},s(m4).r=function(n){return!1;var r},s(m4).n=function(n){throw In("Empty list doesn't contain element at index "+n+".")},s(m4).nb=function(n){return-1},s(m4).n1=function(n){return-1;var r},s(m4).j=function(){return Et},s(m4).q=function(n){if(n!==0)throw In("Index: "+n);return Et},s(m4).o1=function(n,r){if(n===0&&r===0)return this;throw In("fromIndex: "+n+", toIndex: "+r)};var M9;function Cs(){return M9==null&&new m4,M9}function ig(){throw w9("Count overflow has happened.")}function g6(n,r){this.ob_1=n,this.pb_1=r}s(g6).qb=function(){return this.ob_1},s(g6).rb=function(){return this.pb_1},s(g6).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+Q2(this.pb_1)+")"},s(g6).hashCode=function(){var n=this.ob_1;return n=w(n,31)+(this.pb_1==null?0:P1(this.pb_1))|0,n},s(g6).equals=function(n){return this===n?!0:!(!(n instanceof g6)||this.ob_1!==n.ob_1||!u1(this.pb_1,n.pb_1))};function O1(n,r){var t;return D(n,U1)?t=n.o():t=r,t}function j9(n){this.sb_1=n}s(j9).j=function(){return new l8(this.sb_1())};function l8(n){this.tb_1=n,this.ub_1=0}s(l8).k=function(){return this.tb_1.k()},s(l8).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new g6(R0(n),this.tb_1.l())};function lg(n,r){if(D(n,Is))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw B2("Key "+Q2(r)+" is missing in the map.");t=a;break n}return t}function Is(){}function xs(n){if(D(n,U1)){var r;switch(n.o()){case 0:r=xa();break;case 1:var t;D(n,Y0)?t=n.n(0):t=n.j().l(),r=uu(t);break;default:r=qs(n,en(n.o()));break}return r}return ug(qs(n,M0()))}function Ia(n){return n.length>0?sg(n,en(n.length)):xa()}function As(n,r){var t=$d(n);return t.i4(r),t}function xn(n,r){return lg(n,r)}function xa(){var n=vg();return D(n,r0)?n:o1()}function qs(n,r){return fg(r,n),r}function ug(n){var r;switch(n.o()){case 0:r=xa();break;case 1:r=n;break;default:r=n;break}return r}function sg(n,r){return Ps(r,n),r}function M4(){S9=this,this.wb_1=new r1(-888910638,1920087921)}s(M4).equals=function(n){var r;return n!=null&&D(n,r0)?r=n.m():r=!1,r},s(M4).hashCode=function(){return 0},s(M4).toString=function(){return"{}"},s(M4).o=function(){return 0},s(M4).m=function(){return!0},s(M4).xb=function(n){return!1},s(M4).r1=function(n){return this.xb(n)},s(M4).yb=function(n){return null},s(M4).t1=function(n){return this.yb(n)},s(M4).w1=function(){return F9()},s(M4).u1=function(){return F9()},s(M4).v1=function(){return Cs()};var S9;function vg(){return S9==null&&new M4,S9}function fg(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function Ps(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),l=e.rb();n.r2(i,l)}}function og(n){var r=Pd(n.length);return Ps(r,n),r}function _g(n,r){return hg(n,r,!0)}function hg(n,r,t){if(!D(n,Un))return cg(D(n,mn)?n:o1(),r,t);var a=0,e=0,i=w6(n);if(e<=i)n:do{var l=e;e=e+1|0;var u=n.n(l);if(r(u)===t)continue n;a!==l&&n.k2(a,u),a=a+1|0}while(l!==i);if(a<n.o()){var v=w6(n),f=a;if(f<=v)do{var _=v;v=v+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function cg(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function H4(n,r){if(D(r,U1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.i(e)&&(t=!0)}return t}function dg(n){var r;return D(n,U1)?r=n:r=Dn(n),r}function u8(){}s(u8).l=function(){return this.bc()};function C3(){}function s8(){}function wg(n){var r=new I3;return r.gc_1=ew(n,r,r),r}function gg(n){if(n.k())return n.l();throw Z2()}function Ms(n){switch(n.dc_1){case 4:return Z2();case 5:return N0("Iterator has failed.");default:return N0("Unexpected state of the iterator: "+n.dc_1)}}function I3(){s8.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}s(I3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(U0(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw Ms(this)}this.dc_1=5;var n=U0(this.gc_1);this.gc_1=null;var r=F;n.r7(r)}},s(I3).l=function(){switch(this.dc_1){case 0:case 1:return gg(this);case 2:return this.dc_1=1,U0(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw Ms(this)}},s(I3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,er()},s(I3).hc=function(n){ek(n),this.dc_1=4},s(I3).r7=function(n){return this.hc(n)},s(I3).m7=function(){return qg()};function v8(n){this.jc_1=n,this.ic_1=n.kc_1.j()}s(v8).l=function(){return this.jc_1.lc_1(this.ic_1.l())},s(v8).k=function(){return this.ic_1.k()};function f8(n,r){this.kc_1=n,this.lc_1=r}s(f8).j=function(){return new v8(this)};function js(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,F}n.nc_1=0}function o8(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}s(o8).l=function(){if(this.nc_1===-1&&js(this),this.nc_1===0)throw Z2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},s(o8).k=function(){return this.nc_1===-1&&js(this),this.nc_1===1};function _8(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}s(_8).j=function(){return new o8(this)};function R9(){}function Ss(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function h8(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}s(h8).l=function(){return Ss(this),this.tc_1.l()},s(h8).k=function(){return Ss(this),this.tc_1.k()};function Bt(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw m1(t1(t))}}s(Bt).y=function(n){var r=this.wc_1+n|0;return r<0?new Bt(this,n):new Bt(this.vc_1,r)},s(Bt).j=function(){return new h8(this)};function An(){return F9()}function T9(n){return Fh(n)}function sn(){L9=this,this.xc_1=new r1(1993859828,793161749)}s(sn).equals=function(n){var r;return n!=null&&D(n,pn)?r=n.m():r=!1,r},s(sn).hashCode=function(){return 0},s(sn).toString=function(){return"[]"},s(sn).o=function(){return 0},s(sn).m=function(){return!0},s(sn).mb=function(n){return!1},s(sn).r=function(n){return!1;var r},s(sn).yc=function(n){return n.m()},s(sn).m1=function(n){return this.yc(n)},s(sn).j=function(){return Et};var L9;function F9(){return L9==null&&new sn,L9}function kg(n){switch(n.o()){case 0:return An();case 1:return da(n.j().l());default:return n}}function pg(n){return vl(n,Eu(n.length))}function mg(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw m1(t1(t))}}function yg(n,r,t,a,e){return n.k()?wg(Bg(r,t,n,e,a,null)):Et}function bg(n,r){var t=Array(n);return j4.call(r,t,0),r}function Eg(n){return bg(n,$1(s(j4)))}function O9(n){this.dd_1=n,nr.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}s(O9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function j4(n,r){if(p4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw m1(t1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw m1(t1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}s(j4).o=function(){return this.hd_1},s(j4).n=function(n){I0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},s(j4).id=function(){return this.hd_1===this.fd_1},s(j4).j=function(){return new O9(this)},s(j4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=J7(n,t)}else r=at(n)?n:o1();for(var a=r,e=this.hd_1,i=0,l=this.gd_1;i<e&&l<this.fd_1;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;for(l=0;i<e;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;var u=iu(e,a);return at(u)?u:o1()},s(j4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},s(j4).toArray=function(){return this.a4()},s(j4).jd=function(n){var r=t2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=J7(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new j4(i,this.hd_1)},s(j4).kd=function(n){if(this.id())throw N0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},s(j4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw m1(t1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw m1(t1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(et(this.ed_1,null,a,this.fd_1),et(this.ed_1,null,0,e)):et(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function tr(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,E3.call(this,i)}s(tr).he=function(n,r){var t=this.ie(n,r);return t.i7_1=F,t.j7_1=null,t.o7()},s(tr).f8=function(n,r){return this.he(n instanceof s8?n:o1(),r)},s(tr).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=t2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=M1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=Eg(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:je(this.fe_1),this),n===er())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:je(this.fe_1),this),n===er())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===er())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.i(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===er())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=M1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===er())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return F;case 21:throw this.j7_1}}catch(u){var l=u;if(this.h7_1===21)throw l;this.g7_1=this.h7_1,this.j7_1=l}while(!0)},s(tr).ie=function(n,r){var t=new tr(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function Bg(n,r,t,a,e,i){var l=new tr(n,r,t,a,e,i);return _a(function(u,v){return l.he(u,v)},1)}function Aa(n){if(!(n.length>0)){var r="Failed requirement.";throw m1(t1(r))}var t=xg(n);return new ar(t)}function b0(n,r){return n==null?r==null?0:-1:r==null?1:g4(n!=null&&ha(n)?n:o1(),r)}function Cg(){var n=D9;return D(n,z1)?n:o1()}function Ig(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var l=i(n),u=i(r),v=b0(l,u);if(v!==0)return v}return 0}function c8(){}s(c8).je=function(n,r){return g4(r,n)},s(c8).compare=function(n,r){var t=n!=null&&ha(n)?n:o1();return this.je(t,r!=null&&ha(r)?r:o1())};var D9;function NB(){return D9}function d8(){}s(d8).je=function(n,r){return g4(n,r)},s(d8).compare=function(n,r){var t=n!=null&&ha(n)?n:o1();return this.je(t,r!=null&&ha(r)?r:o1())};var N9;function zB(){return N9}function Rs(){var n=N9;return D(n,z1)?n:o1()}function ar(n){this.ke_1=n}s(ar).ha=function(n,r){return this.ke_1(n,r)},s(ar).compare=function(n,r){return this.ha(n,r)},s(ar).h2=function(){return this.ke_1},s(ar).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(ar).hashCode=function(){return P1(this.h2())};function xg(n){return function(r,t){return Ig(r,t,n)}}function Ct(){}function Ts(){}var z9;function GB(){return z9}function Ag(){}function qa(){G9=this,this.le_1=new r1(0,0)}s(qa).s7=function(n){return null},s(qa).hashCode=function(){return 0},s(qa).toString=function(){return"EmptyCoroutineContext"};var G9;function qg(){return G9==null&&new qa,G9}function er(){return Sg()}var Ls;function Pg(){if(Ls)return F;Ls=!0,Fs=new w8("COROUTINE_SUSPENDED",0),Mg=new w8("UNDECIDED",1),jg=new w8("RESUMED",2)}var Fs,Mg,jg;function w8(n,r){K1.call(this,n,r)}function Sg(){return Pg(),Fs}function k6(n){p4.call(this),this.me_1=n}s(k6).o=function(){return this.me_1.length},s(k6).n=function(n){return I0.j3(n,this.me_1.length),this.me_1[n]},s(k6).ne=function(n){if(n===null)return!1;var r=ol(this.me_1,n.y1_1);return r===n},s(k6).r=function(n){return n instanceof K1?this.ne(n instanceof K1?n:o1()):!1},s(k6).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=ol(this.me_1,r);return t===n?r:-1},s(k6).n1=function(n){return n instanceof K1?this.oe(n instanceof K1?n:o1()):-1};function S4(n){return new k6(n)}function Rg(n,r,t){var a;if(t>0)a=n>=r?r:r-Os(r,n,t)|0;else if(t<0)a=n<=r?r:r+Os(n,r,-t|0)|0;else throw m1("Step is zero.");return a}function Os(n,r,t){return W9(W9(n,t)-W9(r,t)|0,t)}function W9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function Ds(){U9=this,this.t_1=new K4(1,0)}var U9;function Ns(){return U9==null&&new Ds,U9}function K4(n,r){Ns(),Jn.call(this,n,r,1)}s(K4).n9=function(){return this.v_1},s(K4).o9=function(){return this.w_1},s(K4).m=function(){return this.v_1>this.w_1},s(K4).equals=function(n){var r;return n instanceof K4?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},s(K4).hashCode=function(){return this.m()?-1:w(31,this.v_1)+this.w_1|0},s(K4).toString=function(){return""+this.v_1+".."+this.w_1};function g8(n,r,t){u8.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}s(g8).k=function(){return this.re_1},s(g8).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw Z2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function X9(){}s(X9).u=function(n,r,t){return new Jn(n,r,t)};var Pa;function WB(){return Pa}function Jn(n,r,t){if(t===0)throw m1("Step must be non-zero.");if(t===-2147483648)throw m1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=Rg(n,r,t),this.x_1=t}s(Jn).j=function(){return new g8(this.v_1,this.w_1,this.x_1)},s(Jn).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},s(Jn).equals=function(n){var r;return n instanceof Jn?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},s(Jn).hashCode=function(){return this.m()?-1:w(31,w(31,this.v_1)+this.w_1|0)+this.x_1|0},s(Jn).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function Tg(n,r){if(!n)throw m1("Step must be positive, was: "+t1(r)+".")}function zs(n,r,t){t!=null?n.e(t(r)):r==null||E2(r)?n.e(r):r instanceof a4?n.t6(r.a1_1):n.e(t1(r))}function Lg(n,r){var t=Og(n,r),a;if(t==null)throw m1("Char "+X2(n)+" is not a digit in the given radix="+r);return a=t,a}function Fg(n){return 55296<=n?n<=57343:!1}function k8(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=He(n),e=He(r),i;if(a===e)i=!0;else{var l=X2(a).toLowerCase(),u=I1(l,0),v=X2(e).toLowerCase();i=u===I1(v,0)}return i}function Og(n,r){ba(r);var t=y9(n,r),a;return t>=0?a=t:a=null,a}function H0(n){return p8(n,10)}function p8(n,r){ba(r);var t=n.length;if(t===0)return null;var a,e,i,l=I1(n,0);if(y2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=-2147483648;else if(l===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var u=-59652323,v=u,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=y9(I1(n,h),r);if(c<0)return null;if(f<v)if(v===u){if(v=i/r|0,f<v)return null}else return null;if(f=w(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function m8(n){throw Qu("Invalid number format: '"+n+"'")}function Dg(n){return Ng(n,10)}function Ng(n,r){ba(r);var t=n.length;if(t===0)return null;var a,e,i,l=I1(n,0);if(y2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=new r1(0,-2147483648);else if(l===43)e=!1,i=new r1(1,-2147483648);else return null}else a=0,e=!1,i=new r1(1,-2147483648);var u=new r1(1,-2147483648),v=i4(u,k0(36)),f=v,_=new r1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var d=y9(I1(n,c),r);if(d<0)return null;if(w3(_,f)<0)if(U4(f,v)){var g=i;if(f=i4(g,k0(r)),w3(_,f)<0)return null}else return null;var k=_;_=S2(k,k0(r));var p=_,m=i,y=H2(m,k0(d));if(w3(p,y)<0)return null;var b=_;_=W6(b,k0(d))}while(h<t);return e?_:e4(_)}function $n(n,r,t){return t=t===o?!1:t,Ma(n,r,o,t)>=0}function O0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=y8(n,r,o,t)>=0:a=Y9(n,r,0,C1(n),t)>=0,a}function Yn(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return Us(n,X2(r[0]),t,a);for(var e=dl(Xg(n,r,o,t,a)),i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=Xs(n,u);i.i(v)}return i}function Ma(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=w4([r]);e=Hs(n,l,t,a)}else{var u=X2(r);e=n.indexOf(u,t)}return e}function Gs(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=w4([r]);e=Hg(n,l,t,a)}else{var u=X2(r);e=n.lastIndexOf(u,t)}return e}function H9(n,r,t){t=t===o?n:t;var a=Gs(n,r);return a===-1?t:v4(n,a+1|0,n.length)}function vn(n,r,t){return t=t===o?32:t,t1(Kg(E2(n)?n:o1(),r,t))}function K9(n,r){return $g(n,r)?Ze(n,C1(r)):n}function J9(n,r){var t=E2(n)?n:o1(),a=0,e=C1(t)-1|0,i=!1;n:for(;a<=e;){var l=i?e:a,u=O2(t,l),v=Gh(r,u);if(!i)v?a=a+1|0:i=!0;else if(v)e=e-1|0;else break n}var f=g3(t,a,e+1|0);return t1(f)}function $9(n){return new Z9(n)}function Ws(n,r){return Yg(n,r)?v4(n,0,n.length-C1(r)|0):n}function zg(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(C1(e)>0)return Us(n,e,t,a)}for(var i=dl(Qg(n,r,o,t,a)),l=M1(O1(i,10)),u=i.j();u.k();){var v=u.l(),f=Xs(n,v);l.i(f)}return l}function Gg(n,r,t){t=t===o?n:t;var a=Ma(n,r);return a===-1?t:v4(n,0,a)}function Wg(n,r,t){return t=t===o?32:t,t1(Zg(E2(n)?n:o1(),r,t))}function Ug(n,r,t){t=t===o?n:t;var a=Ma(n,r);return a===-1?t:v4(n,a+1|0,n.length)}function y8(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=Y9(n,r,t,C1(n),a):e=n.indexOf(r,t),e}function Y9(n,r,t,a,e,i){i=i===o?!1:i;var l=i?P7(t2(t,Qn(n)),h0(a,0)):k3(h0(t,0),t2(a,C1(n))),u;if(typeof n=="string"?u=typeof r=="string":u=!1,u){var v=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;if(v=v+_|0,Ca(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=l.v_1,d=l.w_1,g=l.x_1;if(g>0&&c<=d||g<0&&d<=c)do{var k=c;if(c=c+g|0,ja(r,0,n,k,C1(r),e))return k}while(k!==d)}return-1}function o4(n){var r=0,t=C1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=O2(n,e),l=Ke(i);if(!a)l?r=r+1|0:a=!0;else if(l)t=t-1|0;else break n}return g3(n,r,t+1|0)}function Us(n,r,t,a){Q9(a);var e=0,i=y8(n,r,e,t);if(i===-1||a===1)return K2(t1(n));var l=a>0,u=M1(l?t2(a,10):10);n:do{var v=e,f=i,_=t1(g3(n,v,f));if(u.i(_),e=i+r.length|0,l&&u.o()===(a-1|0))break n;i=y8(n,r,e,t)}while(i!==-1);var h=e,c=C1(n),d=t1(g3(n,h,c));return u.i(d),u}function Xg(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,Q9(e),new C8(n,t,e,rk(r,a))}function Xs(n,r){return t1(g3(n,r.n9(),r.o9()+1|0))}function Hs(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=fl(r),l=X2(i);return n.indexOf(l,t)}var u=h0(t,0),v=Qn(n);if(u<=v)do{var f=u;u=u+1|0;var _=O2(n,f),h;n:{for(var c=0,d=r.length;c<d;){var g=r[c];if(c=c+1|0,k8(g,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==v);return-1}function Qn(n){return C1(n)-1|0}function Hg(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=fl(r),l=X2(i);return n.lastIndexOf(l,t)}var u=t2(t,Qn(n));if(0<=u)do{var v=u;u=u+-1|0;var f=O2(n,v),_;n:{for(var h=0,c=r.length;h<c;){var d=r[h];if(h=h+1|0,k8(d,f,a)){_=!0;break n}}_=!1}if(_)return v}while(0<=u);return-1}function b8(n){var r;n:{for(var t=0;t<C1(n);){var a=O2(n,t);if(t=t+1|0,!Ke(a)){r=!1;break n}}r=!0}return r}function Kg(n,r,t){if(t=t===o?32:t,r<0)throw m1("Desired length "+r+" is less than zero.");if(r<=C1(n))return g3(n,0,C1(n));var a=_6(r),e=1,i=r-C1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a.e(n),a}function Jg(n){var r;n:{var t=C1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=O2(n,a);if(!Ke(e)){r=g3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function $g(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?Kn(n,r):ja(n,0,r,0,C1(r),t)}function Ks(){this.te_1=0,this.ue_1=1,this.ve_1=2}var Js;function UB(){return Js}function E8(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}s(E8).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=C1(this.we_1),t=this.ye_1,a=C1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=O2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<C1(this.we_1)&&O2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},s(E8).l=function(){if(!this.k())throw Z2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return t1(g3(t,r,n))};function Yg(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?Kw(n,r):ja(n,C1(n)-C1(r)|0,r,0,C1(r),t)}function Qg(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,Q9(e);var i=X6(r);return new C8(n,t,e,tk(i,a))}function Zg(n,r,t){if(t=t===o?32:t,r<0)throw m1("Desired length "+r+" is less than zero.");if(r<=C1(n))return g3(n,0,C1(n));var a=_6(r);a.e(n);var e=1,i=r-C1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a}function ja(n,r,t,a,e,i){if(a<0||r<0||r>(C1(n)-e|0)||a>(C1(t)-e|0))return!1;var l=0;if(l<e)do{var u=l;if(l=l+1|0,!k8(O2(n,r+u|0),O2(t,a+u|0),i))return!1}while(l<e);return!0}function Q9(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw m1(t1(r))}return F}function $s(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>C1(n.gf_1.hf_1),r)n.ef_1=k3(n.cf_1,Qn(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=k3(n.cf_1,Qn(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=A4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function B8(n){this.gf_1=n,this.bf_1=-1,this.cf_1=q1(n.if_1,0,C1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}s(B8).l=function(){if(this.bf_1===-1&&$s(this),this.bf_1===0)throw Z2();var n=this.ef_1,r=n instanceof K4?n:o1();return this.ef_1=null,this.bf_1=-1,r},s(B8).k=function(){return this.bf_1===-1&&$s(this),this.bf_1===1};function C8(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}s(C8).j=function(){return new B8(this)};function Vg(n,r,t,a,e){if(!a&&r.o()===1){var i=tc(r),l=e?nk(n,i,t):y8(n,i,t);return l<0?null:E(l,i)}var u=e?P7(t2(t,Qn(n)),0):k3(h0(t,0),C1(n));if(typeof n=="string"){var v=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;v=v+_|0;var c;n:{for(var d=r.j();d.k();){var g=d.l();if(Ca(g,0,n,h,g.length,a)){c=g;break n}}c=null}var k=c;if(k!=null)return E(h,k)}while(h!==f)}else{var p=u.v_1,m=u.w_1,y=u.x_1;if(y>0&&p<=m||y<0&&m<=p)do{var b=p;p=p+y|0;var C;n:{for(var B=r.j();B.k();){var I=B.l();if(ja(I,0,n,b,I.length,a)){C=I;break n}}C=null}var x=C;if(x!=null)return E(b,x)}while(b!==m)}return null}function nk(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=Y9(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function Z9(n){this.lf_1=n}s(Z9).j=function(){return new E8(this.lf_1)};function rk(n,r){return function(t,a){var e=Hs(t,n,a,r);return e<0?null:E(e,1)}}function tk(n,r){return function(t,a){var e=Vg(t,n,a,r,!1),i;return e==null?i=null:i=E(e.zb_1,e.ac_1.length),i}}function V9(){}function Sa(n){this.mf_1=n,this.nf_1=Ra}s(Sa).q1=function(){return this.nf_1===Ra&&(this.nf_1=U0(this.mf_1)(),this.mf_1=null),this.nf_1},s(Sa).of=function(){return this.nf_1!==Ra},s(Sa).toString=function(){return this.of()?Q2(this.q1()):"Lazy value not initialized yet."};function Ys(){}var Ra;function XB(){return Ra}function HB(n){return n}function KB(n){return n}function Qs(n){var r=n;return r instanceof x3}function ak(n){var r;return n instanceof x3?r=n.pf_1:r=null,r}function Zs(){}var Vs;function JB(){return Vs}function x3(n){this.pf_1=n}s(x3).equals=function(n){var r;return n instanceof x3?r=u1(this.pf_1,n.pf_1):r=!1,r},s(x3).hashCode=function(){return P1(this.pf_1)},s(x3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function ek(n){var r=n;if(r instanceof x3)throw n.pf_1}function nv(n){return new x3(n)}function I8(n){n=n===o?"An operation is not implemented.":n,pw(n,this),t0(this,I8)}function p6(n,r){this.zb_1=n,this.ac_1=r}s(p6).toString=function(){return"("+Q2(this.zb_1)+", "+Q2(this.ac_1)+")"},s(p6).qb=function(){return this.zb_1},s(p6).rb=function(){return this.ac_1},s(p6).hashCode=function(){var n=this.zb_1==null?0:P1(this.zb_1);return n=w(n,31)+(this.ac_1==null?0:P1(this.ac_1))|0,n},s(p6).equals=function(n){return this===n?!0:!(!(n instanceof p6)||!u1(this.zb_1,n.zb_1)||!u1(this.ac_1,n.ac_1))};function E(n,r){return new p6(n,r)}function u2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}s(u2).toString=function(){return"("+Q2(this.qf_1)+", "+Q2(this.rf_1)+", "+Q2(this.sf_1)+")"},s(u2).qb=function(){return this.qf_1},s(u2).rb=function(){return this.rf_1},s(u2).tf=function(){return this.sf_1},s(u2).hashCode=function(){var n=this.qf_1==null?0:P1(this.qf_1);return n=w(n,31)+(this.rf_1==null?0:P1(this.rf_1))|0,n=w(n,31)+(this.sf_1==null?0:P1(this.sf_1))|0,n},s(u2).equals=function(n){return this===n?!0:!(!(n instanceof u2)||!u1(this.qf_1,n.qf_1)||!u1(this.rf_1,n.rf_1)||!u1(this.sf_1,n.sf_1))};function $B(n){return n}function YB(n){return n}var rv;function ir(){if(rv)return F;rv=!0,tv=new It("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),av=new It("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),ev=new It("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),iv=new It("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),lv=new It("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var tv,av,ev,iv,lv;function ik(){return ir(),[ti(),ai(),ei(),ii(),li()]}function ni(){return ir(),ri==null&&(ri=S4(ik())),ri}var ri;function It(n,r,t,a,e,i,l){K1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=l}function Zn(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}s(Zn).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},s(Zn).hashCode=function(){var n=this.bg_1.hashCode();return n=w(n,31)+W0(this.cg_1)|0,n=w(n,31)+this.dg_1|0,n=w(n,31)+this.eg_1|0,n=w(n,31)+W0(this.fg_1)|0,n=w(n,31)+a2(this.gg_1)|0,n},s(Zn).equals=function(n){return this===n?!0:!(!(n instanceof Zn)||!this.bg_1.equals(n.bg_1)||!u1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!u1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var uv;function xt(){if(uv)return F;uv=!0,sv=new lr("SWAP_RARE_COLORS",0),vv=new lr("SWITCH_MULTI_PLATE",1),fv=new lr("COMMON_RARITY_ONLY",2),ov=new lr("USE_BASEPLATES",3),_v=new lr("CONSOLIDATE_LOTS",4),hv=new lr("STEP_DOWN_SIZE",5)}var sv,vv,fv,ov,_v,hv;function lr(n,r){K1.call(this,n,r)}function qn(n,r,t,a,e,i,l,u){l=l===o?null:l,u=u===o?null:u,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=l,this.og_1=u}s(qn).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},s(qn).hashCode=function(){var n=a2(this.hg_1);return n=w(n,31)+this.ig_1.hashCode()|0,n=w(n,31)+a2(this.jg_1)|0,n=w(n,31)+a2(this.kg_1)|0,n=w(n,31)+W0(this.lg_1)|0,n=w(n,31)+a2(this.mg_1)|0,n=w(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=w(n,31)+(this.og_1==null?0:this.og_1)|0,n},s(qn).equals=function(n){return this===n?!0:!(!(n instanceof qn)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!u1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function lk(n,r,t,a){var e=C2(),i="<INVENTORY>";e.s6(i).t6(10);for(var l=r.j();l.k();){var u=l.l(),v="  <ITEM>";e.s6(v).t6(10);var f="    <ITEMTYPE>P</ITEMTYPE>";e.s6(f).t6(10);var _="    <ITEMID>"+M3().dh(u.pg_1,t)+"</ITEMID>";e.s6(_).t6(10);var h="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";e.s6(h).t6(10);var c="    <MINQTY>"+u.rg_1+"</MINQTY>";e.s6(c).t6(10);var d="    <CONDITION>"+a.wh_1+"</CONDITION>";e.s6(d).t6(10);var g="  </ITEM>";e.s6(g).t6(10)}var k="</INVENTORY>";return e.s6(k).t6(10),e.toString()}function uk(n,r,t){var a=C2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var l=i.l(),u=M3().dh(l.pg_1,t)+","+l.qg_1.eh_1+","+l.rg_1;a.s6(u).t6(10)}return a.toString()}function ur(n){this.zh_1=n}s(ur).ha=function(n,r){return this.zh_1(n,r)},s(ur).compare=function(n,r){return this.ha(n,r)},s(ur).h2=function(){return this.zh_1},s(ur).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(ur).hashCode=function(){return P1(this.h2())};function sk(n,r){var t=r.lg_1,a=n.lg_1;return b0(t,a)}function A3(){}s(A3).ai=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.di_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:yn();break}return t},s(A3).fi=function(n,r,t){for(var a=M3().gi(n,t),e=0,i=a.j();i.k();){var l=i.l(),u=e;e=u+l.rg_1|0}for(var v=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),d=_;_=d+c.wg_1}for(var g=_,k=0,p=a.j();p.k();){var m=p.l(),y=k;k=y+m.xg_1}var b=k,C=b*1.04,B=Math.min(g,b)*.97,I=g*.48;return f0([new Zn(ti(),g,f,v,0,this.ai(ti(),r)),new Zn(ai(),b,f,v,D6(g-b,0),this.ai(ai(),r)),new Zn(ei(),C,f,v,D6(g-C,0),this.ai(ei(),r)),new Zn(ii(),B,f,v,D6(g-B,0),this.ai(ii(),r)),new Zn(li(),I,f,v,D6(g-I,0),this.ai(li(),r))])},s(A3).hi=function(n,r,t,a){return t=t===o?An():t,a===o?this.fi(n,r,t):a.fi.call(this,n,r,t)},s(A3).ii=function(n,r,t,a){var e=E4.ki(n),i=M3().gi(e,t),l;switch(r.y1_1){case 1:case 2:l=lk(this,i,e.li_1,a);break;case 0:l=M3().dj(e,Bv(),t);break;case 3:l=M3().dj(e,Ev(),t);break;case 4:l=uk(this,i,e.li_1);break;default:yn();break}return l},s(A3).ej=function(n,r,t,a,e){return t=t===o?An():t,a=a===o?Dt():a,e===o?this.ii(n,r,t,a):e.ii.call(this,n,r,t,a)},s(A3).fj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+t+"_cart."+r.yf_1},s(A3).gj=function(n){if(n.xi_1!=null)return o0();for(var r=V(),t=n.li_1,a=n.vi_1,e=0,i=n.ui_1.j();i.k();){var l=i.l(),u=e;e=u+l.ah_1}var v=e,f=n.ui_1,_;n:{var h;if(D(f,U1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,d=f.j();d.k();){var g=d.l();!g.pg_1.rj_1&&(g.sg_1.equals(n2())||!g.tg_1)&&(c=c+1|0,nn(c))}_=c}var k=_;if(k>0&&v>.25&&r.i(new qn("swap_rare",vk(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",v,"Auto-Swap Rare")),!t.xj_1.equals(R2())&&t.yj_1.equals(a3())){var p=n.mi_1/16,m=Math.ceil(p),y=N1(m),b=n.ni_1/16,C=Math.ceil(b),B=N1(C),I=w(y,B)*O8().sj_1+n.ri_1.o()*b6().sj_1,x=n.mi_1/32,q=Math.ceil(x),A=N1(q),j=n.ni_1/32,R=Math.ceil(j),L=N1(R),T=w(A,L)*D8().sj_1,O=I-T;O>1.5&&r.i(new qn("use_baseplates",_k(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+w(A,L)+" thin 3811 baseplate(s) instead of "+w(y,B)+" Technic frames + pins \u2014 ideal if framing behind glass.",O,"Use Baseplates"))}if(t.xj_1.equals(L3())||t.xj_1.equals(Ri())){var M=a.mk_1*.22;M>1.5&&r.i(new qn("multi_plate",fk(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",M,"Use Multi-Plate"))}if(!t.ek_1.equals(Li())&&(a.uk_1+a.vk_1|0)>=12){var N=D6(a.ok_1+a.mk_1*.08,1);r.i(new qn("common_only",ok(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",N,"Common Only"))}var G=n.ui_1,U;n:{var z;if(D(G,U1)?z=G.m():z=!1,z){U=0;break n}for(var X=0,K=G.j();K.k();){var Z=K.l();!Z.pg_1.rj_1&&Z.rg_1<=8&&(X=X+1|0,nn(X))}U=X}var $=U;if(t.ck_1<14&&$>=4){var Y=N6($*.75,2.5,14);r.i(new qn("consolidate_lots",hk(),"Merge "+$+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",Y,"Consolidate Lots"))}var J=n.mi_1>=80&&n.ni_1>=80?E(64,64):n.mi_1>=64&&n.ni_1>=64?E(48,48):n.mi_1>=48&&n.ni_1>=48?E(32,32):n.mi_1>=32&&n.ni_1>=32?E(24,24):null;if(J!=null){var H=J.qb(),Q=J.rb(),e1=w(H,Q)/w(n.mi_1,n.ni_1),n1=a.kk_1*(1-e1);n1>5&&r.i(new qn("step_down",ck(),"Resize Grid from "+n.mi_1+"\xD7"+n.ni_1+" to "+H+"\xD7"+Q,"Cuts total stud count by "+N1((1-e1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+H+"\xD7"+Q,H,Q))}var l1=sk,S=new ur(l1);return S0(r,S)};var At;function QB(){return At}function ti(){return ir(),tv}function ai(){return ir(),av}function ei(){return ir(),ev}function ii(){return ir(),iv}function li(){return ir(),lv}function vk(){return xt(),sv}function fk(){return xt(),vv}function ok(){return xt(),fv}function _k(){return xt(),ov}function hk(){return xt(),_v}function ck(){return xt(),hv}function dk(n,r,t){var a=q1(t.uj_1,16,1024),e=q1(t.vj_1,16,1024),i=w(a,e),l;if(r.length===i)l=r.slice();else{for(var u=0,v=new Int32Array(i);u<i;){var f=u,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=Y2(W().wk_1).eh_1,v[f]=_,u=u+1|0}l=v}var h=l,c;t.xj_1.equals(R2())?c=Ga():c=t.yj_1;var d=c,g;if(t.jk_1.ul()){var k=E4.dl(h,a,e,t);g=k==null?null:k.el_1}else g=null;var p=g,m=P6().am(h,a,e,t,d,p);if(m!=null&&p!=null){var y=0,b=h.length-1|0;if(y<=b)do{var C=y;y=y+1|0,p[C]&&(h[C]=m.hm(C,a))}while(y<=b)}var B=H1().bn(t.im(o,o,o,o,d),a,e),I;if(B==null)I=m==null?null:m.cm_1;else if((m==null?null:m.cm_1)==null)I=B;else{for(var x=0,q=B.length,A=z6(q);x<q;){var j=x;A[j]=B[j]||m.cm_1[j],x=x+1|0}I=A}var R=I,L;t.jk_1.ul()||R!=null?L=E4.cn(h,a,e,t,R):L=null;var T=L,O=H1().dn(t.im(o,o,o,o,d),a,e),M=M0(),N=0,G=h.length-1|0;if(N<=G)n:do{var U=N;N=N+1|0;var z=T==null?null:T.el_1;if((z==null?null:z[U])===!0)continue n;var X=h[U],K=M.t1(X),Z=(K??0)+1|0;M.r2(X,Z)}while(N<=G);for(var $=M.w1(),Y=Bk,J=new sr(Y),H=S0($,J),Q=M1(O1(H,10)),e1=0,n1=H.j();n1.k();){var l1=n1.l(),S=e1;e1=S+1|0;var s1=R0(S),a1=E(l1.p1(),s1+1|0);Q.i(a1)}var i1=xs(Q),_1=pk(n,a,e,d,Ck(m)),v1=_1.qb(),k1=_1.rb(),E1=mk(n,h,a,e,t,v1.o()+1|0,T),f1=yk(n,E1,v1,k1,a,e,i1,t,T==null?null:T.gl_1,O),g1=f1.qb(),B1=f1.rb(),h1=bk(n,a,e,E1,v1,k1,g1,d,t,T),p1=Ek(n,a,e,E1,v1,k1,i1,t,O),j1=t.im(a,e,o,o,d),d1=T==null?null:T.gl_1,S1;d1==null?S1=null:S1=E4.en(t.jk_1,d1,g1);var R1=S1,A1=T==null?null:T.el_1,y1=m==null?null:m.bm_1,w1=m==null?null:m.cm_1,c1=m==null?null:m.dm_1;return new O3(j1,a,e,h,E1,v1,k1,h1,p1,g1,B1,i1,R1,A1,y1,w1,c1??0,O)}function cv(n,r){for(var t=g0().gn(r),a=V(),e=t.j();e.k();){var i=e.l();r.ak_1.r(i.eh_1)||a.i(i)}var l=a;if(r.ek_1.equals(Li())){for(var u=l,v=V(),f=u.j();f.k();){var _=f.l();_.hh_1.equals(E0())&&v.i(_)}l=v}var h=g0().hn(r),c=g0().in(h,r);if(c!=null){for(var d=l,g=V(),k=d.j();k.k();){var p=k.l();c.r(p.eh_1)&&g.i(p)}if(l=g,l.o()<2){for(var m=g0().kn(r),y=m??o0(),b=V(),C=y.j();C.k();){var B=C.l();r.ak_1.r(B.eh_1)||b.i(B)}l=b}if(!l.m())return l}else if(r.fk_1){for(var I=l,x=V(),q=I.j();q.k();){var A=q.l();W().jn(h,A.eh_1)&&x.i(A)}var j=x;j.o()>=2&&(l=j)}return l.o()>=2?l:f0([W().wk_1.n(0),W().wk_1.n(1)])}function wk(n,r,t,a,e){var i=r.ln_1,l=r.mn_1,u;e.xj_1.equals(R2())?u=t*5/(a*6):u=t/a;var v=u,f=i/l,_,h,c,d;if(f>v){h=l;var g=l*v,k=A0(g);_=q1(k,1,i),c=(i-_|0)/2|0,d=0}else{_=i;var p=i/v,m=A0(p);h=q1(m,1,l),c=0,d=(l-h|0)/2|0}var y=new Int32Array(w(_,h));r.on(y,0,_,c,d,_,h);var b=new Float32Array(w(w(t,a),3)),C=_/t,B=h/a,I=e.gk_1*255,x=e.hk_1,q=e.ik_1,A=0;if(A<a)do{var j=A;A=A+1|0;var R=q1(N1(j*B),0,h-1|0),L=R+1|0,T=N1((j+1|0)*B),O=Math.max(L,T),M=t2(O,h),N=0;if(N<t)do{var G=N;N=N+1|0;for(var U=q1(N1(G*C),0,_-1|0),z=U+1|0,X=N1((G+1|0)*C),K=Math.max(z,X),Z=t2(K,_),$=new r1(0,0),Y=new r1(0,0),J=new r1(0,0),H=0,Q=(M-R|0)/6|0,e1=Math.max(1,Q),n1=(Z-U|0)/6|0,l1=Math.max(1,n1),S=R;S<M;){for(var s1=w(S,_),a1=U;a1<Z;){var i1=y[s1+a1|0],_1=$,v1=ke.pn(i1);$=H2(_1,k0(v1));var k1=Y,E1=ke.qn(i1);Y=H2(k1,k0(E1));var f1=J,g1=ke.rn(i1);J=H2(f1,k0(g1)),H=H+1|0,a1=a1+l1|0}S=S+e1|0}var B1=q4($),h1=H,p1=B1/Math.max(1,h1),j1=q4(Y),d1=H,S1=j1/Math.max(1,d1),R1=q4(J),A1=H,y1=R1/Math.max(1,A1);p1=(p1-128)*x+128+I,S1=(S1-128)*x+128+I,y1=(y1-128)*x+128+I;var w1=.299*p1+.587*S1+.114*y1;p1=Zr(w1+(p1-w1)*q,0,255),S1=Zr(w1+(S1-w1)*q,0,255),y1=Zr(w1+(y1-w1)*q,0,255);var c1=w(w(j,t)+G|0,3);b[c1]=p1,b[c1+1|0]=S1,b[c1+2|0]=y1}while(N<t)}while(A<a);return b}function gk(n,r,t,a,e,i){var l=r.slice(),u=new Int32Array(w(t,a)),v=i.dk_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var d=w(_,t)+c|0,g=w(d,3),k=l[g],p=A0(k),m=q1(p,0,255),y=l[g+1|0],b=A0(y),C=q1(b,0,255),B=l[g+2|0],I=A0(B),x=q1(I,0,255),q=R3(m,C,x),A=kk(n,q[0],q[1],q[2],e,i.ek_1);if(u[d]=A.eh_1,v>0){var j=(m-A.oh_1|0)*v,R=(C-A.ph_1|0)*v,L=(x-A.qh_1|0)*v;x8(t,a,l,j,R,L,c+1|0,_,7/16),x8(t,a,l,j,R,L,c-1|0,_+1|0,3/16),x8(t,a,l,j,R,L,c,_+1|0,5/16),x8(t,a,l,j,R,L,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return u}function kk(n,r,t,a,e,i){for(var l=e.n(0),u=34028235e31,v=e.j();v.k();){var f=v.l(),_=W().sn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:yn();break}h=c;break;case 2:h=0;break;default:yn();break}var d=h,g=_+d;g<u&&(u=g,l=f)}return l}function dv(n,r,t,a,e,i){var l=r.slice();if(!i.m()){var u=0,v=l.length-1|0;if(u<=v)do{var f=u;u=u+1|0;var _=i.t1(l[f]);_==null||(l[f]=_)}while(u<=v)}if(e<=1.5)return l;for(var h=M0(),c=0,d=l.length;c<d;){var g=l[c];c=c+1|0;var k=h.t1(g),p=(k??0)+1|0;h.r2(g,p)}for(var m=h.w1(),y=Ik,b=new vr(y),C=S0(m,b),B=M1(O1(C,10)),I=C.j();I.k();){var x=I.l(),q=x.p1();B.i(q)}var A=B,j=V(),R=M0(),L=A.j();n:for(;L.k();){var T=L.l(),O=W().zk_1.t1(T),M;if(O==null)continue n;M=O;var N=M,G;r:{for(var U=j.j();U.k();){var z=U.l();if(W().tn(N,z)<=e){G=z;break r}}G=null}var X=G;if(X!=null){var K=X.eh_1;R.r2(T,K)}else j.i(N),R.r2(T,T)}var Z=0,$=l.length-1|0;if(Z<=$)do{var Y=Z;Z=Z+1|0;var J=R.t1(l[Y]);J==null||(l[Y]=J)}while(Z<=$);return l}function pk(n,r,t,a,e){var i;e===o?i=xk:i=e,e=i;var l=V(),u=V(),v=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=h0(N1(_),1),c=t/16,d=Math.ceil(c),g=h0(N1(d),1),k=W().al_1,p=O8(),m=0;if(m<g)do{var y=m;m=m+1|0;var b=0;if(b<h)do{var C=b;b=b+1|0;var B=w(C,16),I=w(y,16),x=r-B|0,q=Math.min(16,x),A=t-I|0,j=Math.min(16,A),R=v;v=R+1|0,l.i(new T4(R,p,k,B,I,q,j,0,C,y,E0(),!0,p.sj_1,p.tj_1))}while(b<h)}while(m<g);var L=0;if(L<g)do{var T=L;L=L+1|0;var O=0;if(O<h)do{var M=O;if(O=O+1|0,(M+1|0)<h){var N=(M+1|0)*16,G=w(T,16),U=t-G|0,z=Math.min(16,U);if(z>=6){var X=z*.25,K=Math.min(4,X);u.i(new Sn(N,G+K,!1));var Z=z*.75,$=Math.min(12,Z);u.i(new Sn(N,G+$,!1))}else u.i(new Sn(N,G+z*.5,!1))}if((T+1|0)<g){var Y=(T+1|0)*16,J=w(M,16),H=r-J|0,Q=Math.min(16,H);if(Q>=6){var e1=Q*.25,n1=Math.min(4,e1);u.i(new Sn(J+n1,Y,!0));var l1=Q*.75,S=Math.min(12,l1);u.i(new Sn(J+S,Y,!0))}else u.i(new Sn(J+Q*.5,Y,!0))}}while(O<h)}while(L<g);break;case 0:var s1=r/16,a1=Math.ceil(s1),i1=h0(N1(a1),1),_1=t/16,v1=Math.ceil(_1),k1=h0(N1(v1),1),E1=Ai(),f1=0;if(f1<k1)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<i1)do{var h1=B1;B1=B1+1|0;var p1=w(h1,16),j1=w(g1,16),d1=v;v=d1+1|0;var S1=e(h1,g1),R1=r-p1|0,A1=Math.min(16,R1),y1=t-j1|0,w1=Math.min(16,y1);l.i(new T4(d1,E1,S1,p1,j1,A1,w1,0,h1,g1,E0(),!0,E1.sj_1,E1.tj_1))}while(B1<i1)}while(f1<k1);break;case 2:case 4:var c1=U0(a.zn()),L1=r/c1,Z1=Math.ceil(L1),i0=h0(N1(Z1),1),a0=t/c1,n0=Math.ceil(a0),V1=h0(N1(n0),1),c0=c1===32?D8():ji(),F1=0;if(F1<V1)do{var e0=F1;F1=F1+1|0;var W1=0;if(W1<i0)do{var J1=W1;W1=W1+1|0;var l0=w(J1,c1),u0=w(e0,c1),s0=v;v=s0+1|0;var p0=e(J1,e0),q0=r-l0|0,v0=Math.min(c1,q0),z0=t-u0|0,y0=Math.min(c1,z0);l.i(new T4(s0,c0,p0,l0,u0,v0,y0,0,J1,e0,E0(),!0,c0.sj_1,c0.tj_1))}while(W1<i0)}while(F1<V1);break;case 3:break;default:yn();break}return E(l,u)}function mk(n,r,t,a,e,i,l){l=l===o?null:l;var u={_v:i},v=V(),f=l==null?null:l.el_1,_=l==null?null:l.fl_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var d=0;if(d<t)n:do{var g=d;d=d+1|0;var k=w(c,t)+g|0,p=_[k],m;if(p==null)continue n;m=p;var y=m,b=W().zk_1.t1(r[k]),C=b??W().al_1,B=u._v;u._v=B+1|0,v.i(new T4(B,y,C,g,c,1,1,1,g/16|0,c/16|0,W().ao(y,C),W().jn(y,C.eh_1),W().bo(y,C),W().co(y,C)))}while(d<t)}while(h<a);return v}switch(e.xj_1.y1_1){case 0:case 1:var I=g0().hn(e),x=I.equals(y4()),q=0;if(q<a)do{var A=q;q=q+1|0;var j=0;if(j<t)n:do{var R=j;if(j=j+1|0,(f==null?null:f[w(A,t)+R|0])===!0)continue n;var L=r[w(A,t)+R|0],T=W().zk_1.t1(L),O=T??W().al_1,M=g0().do(I,O.eh_1,e),N;!M&&!x&&e.fk_1&&W().jn(jt(),O.eh_1)?N=jt():N=I;var G=N,U=g0().do(G,O.eh_1,e),z=u._v;u._v=z+1|0,v.i(new T4(z,G,O,R,A,1,1,1,R/16|0,A/16|0,W().ao(G,O),U,W().bo(G,O),W().co(G,O)))}while(j<t)}while(q<a);break;case 2:var X=f==null?null:id(f),K=X??z6(w(t,a)),Z=e.fk_1&&e.yj_1.equals(a3()),$=e.yj_1.zn();if($!=null){var Y=Nn(A4($,t),$),J=Y.v_1,H=Y.w_1,Q=Y.x_1;if(Q>0&&J<=H||Q<0&&H<=J)do{var e1=J;J=J+Q|0;var n1=0;if(n1<a)do{var l1=n1;n1=n1+1|0,gv(t,K,r,e,v,u,e1-1|0,l1,2,1)}while(n1<a)}while(e1!==H);var S=Nn(A4($,a),$),s1=S.v_1,a1=S.w_1,i1=S.x_1;if(i1>0&&s1<=a1||i1<0&&a1<=s1)do{var _1=s1;s1=s1+i1|0;var v1=0;if(v1<t)do{var k1=v1;v1=v1+1|0,gv(t,K,r,e,v,u,k1,_1-1|0,1,2)}while(v1<t)}while(_1!==a1)}var E1=f0([new u2(T3(),4,2),new u2(T3(),2,4),new u2(T8(),4,1),new u2(T8(),1,4),new u2(Ii(),2,2),new u2(t3(),2,1),new u2(t3(),1,2),new u2(St(),1,1)]),f1=0;if(f1<a)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<t)n:do{var h1=B1;if(B1=B1+1|0,K[w(g1,t)+h1|0])continue n;var p1=r[w(g1,t)+h1|0],j1=W().zk_1.t1(p1),d1=j1??W().al_1,S1=!1,R1=E1.j();r:for(;R1.k();){var A1=R1.l(),y1=A1.qb(),w1=A1.rb(),c1=A1.tf();if((h1+w1|0)>t||(g1+c1|0)>a)continue r;if(Z){var L1=h1/16|0,Z1=((h1+w1|0)-1|0)/16|0,i0=g1/16|0,a0=((g1+c1|0)-1|0)/16|0;if(L1!==Z1||i0!==a0)continue r}if(w(w1,c1)>1&&e.fk_1&&!W().jn(y1,d1.eh_1))continue r;var n0=!0,V1=0;if(V1<c1)t:do{var c0=V1;V1=V1+1|0;var F1=0;if(F1<w1)do{var e0=F1;F1=F1+1|0;var W1=w(g1+c0|0,t)+(h1+e0|0)|0;if(K[W1]||r[W1]!==p1){n0=!1;break t}}while(F1<w1)}while(V1<c1);if(n0){var J1=0;if(J1<c1)do{var l0=J1;J1=J1+1|0;var u0=0;if(u0<w1)do{var s0=u0;u0=u0+1|0,K[w(g1+l0|0,t)+(h1+s0|0)|0]=!0}while(u0<w1)}while(J1<c1);var p0=W().jn(y1,d1.eh_1),q0=u._v;u._v=q0+1|0,v.i(new T4(q0,y1,d1,h1,g1,w1,c1,1,h1/16|0,g1/16|0,W().ao(y1,d1),p0,W().bo(y1,d1),W().co(y1,d1))),S1=!0;break r}}if(!S1){K[w(g1,t)+h1|0]=!0;var v0=St(),z0=u._v;u._v=z0+1|0,v.i(new T4(z0,v0,d1,h1,g1,1,1,1,h1/16|0,g1/16|0,W().ao(v0,d1),W().jn(v0,d1.eh_1),W().bo(v0,d1),W().co(v0,d1)))}}while(B1<t)}while(f1<a);break;case 3:var y0=An(),w0=a-1|0;if(0<=w0)do{var d0=w0;w0=w0+-1|0;for(var B0=s6(),C0=0;C0<t;){for(var r2=r[w(d0,t)+C0|0],x2=W().zk_1.t1(r2),_0=x2??W().al_1,P0=1;P0<4&&(C0+P0|0)<t&&r[(w(d0,t)+C0|0)+P0|0]===r2;)P0=P0+1|0;var G0=P7(P0,1),Q0=V(),K0=G0.v_1,Z0=G0.w_1,L0=G0.x_1;if(L0>0&&K0<=Z0||L0<0&&Z0<=K0)do{var v2=K0;K0=K0+L0|0;var A2=v2,r4=wv(Vn,A2);(A2===1||!e.fk_1||W().jn(r4,_0.eh_1))&&Q0.i(v2)}while(v2!==Z0);var F0=Q0,f2;if(e.fk_1&&d0<(a-1|0)){var o2;n:{for(var q2=F0.j();q2.k();){var J0=q2.l(),z2=C0+J0|0;if(z2===t||!y0.r(z2)){o2=J0;break n}}o2=null}var G2=o2;f2=G2??Y2(F0)}else f2=Y2(F0);var P2=f2,_2=wv(n,P2),M2=u._v;u._v=M2+1|0,v.i(new T4(M2,_2,_0,C0,d0,P2,1,1,C0/16|0,d0/16|0,W().ao(_2,_0),W().jn(_2,_0.eh_1),W().bo(_2,_0),W().co(_2,_0))),C0=C0+P2|0,C0<t&&B0.i(C0)}y0=B0}while(0<=w0);break;default:yn();break}return v}function wv(n,r){switch(r){case 4:return F8();case 3:return Rt();case 2:return xi();default:return L8()}}function yk(n,r,t,a,e,i,l,u,v,f){v=v===o?null:v,f=f===o?o0():f;for(var _=M0(),h=r.j();h.k();){var c=h.l(),d=E(c.fo_1,c.go_1),g=_.t1(d),k=(g??0)+1|0;_.r2(d,k)}for(var p=t.j();p.k();){var m=p.l(),y=E(m.fo_1,m.go_1),b=_.t1(y),C=(b??0)+1|0;_.r2(y,C)}if(!a.m()){var B=E(b6(),W().al_1),I=_.t1(B),x=(I??0)+a.o()|0;_.r2(B,x)}for(var q=f.j();q.k();){var A=q.l(),j=W().zk_1.t1(A.to_1),R=E(A.so_1,j??W().al_1),L=_.t1(R),T=(L??0)+1|0;_.r2(R,T)}for(var O=_.w1(),M=M1(O1(O,10)),N=O.j();N.k();){var G=N.l(),U=G.p1(),z=G.q1(),X=U.qb(),K=U.rb(),Z=W().bo(X,K),$=W().co(X,K),Y=W().ao(X,K),J=g0().do(X,K.eh_1,u),H;if(v==null)H=null;else{var Q=v.fp(X,K.eh_1);H=Math.min(z,Q)}var e1=H,n1=e1??0,l1;v==null&&!X.rj_1&&!X.equals(y4())&&(!Y.equals(E0())||!J)?l1=W().gp(K,X):l1=null;var S=l1,s1;S==null?s1=null:s1=W().bo(X,S);var a1=s1,i1=a1??Z,_1=(Z-i1)*z,v1=Math.max(0,_1),k1=Z*(z-n1|0),E1=$*(z-n1|0),f1;if(X.rj_1)f1=0;else{var g1=l.t1(K.eh_1);f1=g1??0}var B1=new on(X,K,z,Y,J,Z,$,k1,E1,f1,S,v1,n1);M.i(B1)}for(var h1=M,p1=Ak,j1=new m6(p1),d1=qk(j1),S1=new m6(d1),R1=S0(h1,S1),A1=V(),y1=R1.j();y1.k();){var w1=y1.l();w1.pg_1.rj_1||A1.i(w1)}for(var c1=0,L1=A1.j();L1.k();){var Z1=L1.l(),i0=c1;c1=i0+Z1.wg_1}for(var a0=c1,n0=V(),V1=R1.j();V1.k();){var c0=V1.l();c0.pg_1.rj_1&&n0.i(c0)}for(var F1=0,e0=n0.j();e0.k();){var W1=e0.l(),J1=F1;F1=J1+W1.wg_1}for(var l0=F1,u0=a0+l0,s0=0,p0=R1.j();p0.k();){var q0=p0.l(),v0=s0;s0=v0+q0.xg_1}for(var z0=s0,y0=V(),w0=R1.j();w0.k();){var d0=w0.l();!d0.pg_1.rj_1&&d0.sg_1.equals(n2())&&y0.i(d0)}for(var B0=0,C0=y0.j();C0.k();){var r2=C0.l(),x2=B0;B0=x2+r2.ah_1}var _0=B0,P0;if(u.xj_1.equals(cr())){for(var G0=0,Q0=r.j();Q0.k();){var K0=Q0.l(),Z0=G0,L0=w(K0.jo_1,K0.ko_1);G0=Z0+W().bo(St(),K0.go_1)*L0}var v2=G0,A2=v2-a0;P0=Math.max(0,A2)}else P0=0;var r4=P0,F0=r.o(),f2=Math.max(1,F0),o2;n:{var q2;if(D(r,U1)?q2=r.m():q2=!1,q2){o2=0;break n}for(var J0=0,z2=r.j();z2.k();){var G2=z2.l();G2.oo_1.equals(E0())&&(J0=J0+1|0,nn(J0))}o2=J0}var P2=o2,_2;n:{var M2;if(D(r,U1)?M2=r.m():M2=!1,M2){_2=0;break n}for(var h2=0,t4=r.j();t4.k();){var p2=t4.l();p2.oo_1.equals(T0())&&(h2=h2+1|0,nn(h2))}_2=h2}var $2=_2,$0;n:{var W2;if(D(r,U1)?W2=r.m():W2=!1,W2){$0=0;break n}for(var L2=0,Q4=r.j();Q4.k();){var dn=Q4.l();dn.oo_1.equals(n2())&&(L2=L2+1|0,nn(L2))}$0=L2}var wn=$0,Z4=A0(P2*100/f2),z4=A0(wn*100/f2),I4=h0((100-Z4|0)-z4|0,0),d4=w(e,i),G4=Math.max(1,d4),F2=new Ot(u0,z0,a0,l0,_0,r4,u0/G4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,R1.o(),Z4,I4,z4);return E(R1,F2)}function bk(n,r,t,a,e,i,l,u,v,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),d=h0(N1(c),1),g=t/16,k=Math.ceil(g),p=h0(N1(k),1),m=z6(w(r,t)),y=0,b=a.j();b.k();){var C=b.l(),B=0,I=C.ko_1;if(B<I)do{var x=B;B=B+1|0;var q=0,A=C.jo_1;if(q<A)do{var j=q;q=q+1|0;var R=w(C.io_1+x|0,r)+(C.ho_1+j|0)|0;0<=R&&R<=(m.length-1|0)&&(m[R]&&(y=y+1|0),m[R]=!0)}while(q<A)}while(B<I)}var L=f==null?null:f.el_1,T=Th(m),O;n:{var M;if(D(T,U1)?M=T.m():M=!1,M){O=0;break n}var N=0,G=T.v_1,U=T.w_1;if(G<=U)do{var z=G;G=G+1|0;var X=z,K;m[X]?K=!1:K=(L==null?null:L[X])!==!0,K&&(N=N+1|0,nn(N))}while(z!==U);O=N}var Z=O,$=Z===0?D3():J8(),Y=vp(),J=Z===0?"100% Stud Foundation Verified":""+Z+" Unanchored Studs",H;switch(u.y1_1){case 1:H="All "+(L==null?w(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:H="All "+(L==null?w(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(L!=null?", and the plate itself fills every stud left off.":".");break;case 2:H="All "+(L==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:H="All "+(L==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:H="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:yn();break}_.i(new b4("foundation_check",$,Y,J,H,Z));var Q;u.equals(a3())?Q=w(d-1|0,p)+w(p-1|0,d)|0:Q=0;var e1=Q;if(u.equals(a3())){var n1;e1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+e1+" panel seams.";var l1=n1;_.i(new b4("technic_pin_check",D3(),Ni(),e1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",l1,i.o()))}u.equals(jn())&&w(d,p)>1&&_.i(new b4("plate_joint_check",D3(),Ni(),""+w(d,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var S=u.zn();if(S!=null){var s1=h0(((r+S|0)-1|0)/S|0,1),a1=h0(((t+S|0)-1|0)/S|0,1);if(w(s1,a1)>1){var i1=0,_1=Nn(A4(S,r),S),v1=_1.v_1,k1=_1.w_1,E1=_1.x_1;if(E1>0&&v1<=k1||E1<0&&k1<=v1)do{var f1=v1;v1=v1+E1|0;var g1;n:{var B1;if(D(a,U1)?B1=a.m():B1=!1,B1){g1=!1;break n}for(var h1=a.j();h1.k();){var p1=h1.l();if(p1.ho_1<f1&&(p1.ho_1+p1.jo_1|0)>f1){g1=!0;break n}}g1=!1}g1&&(i1=i1+1|0)}while(f1!==k1);var j1=Nn(A4(S,t),S),d1=j1.v_1,S1=j1.w_1,R1=j1.x_1;if(R1>0&&d1<=S1||R1<0&&S1<=d1)do{var A1=d1;d1=d1+R1|0;var y1;n:{var w1;if(D(a,U1)?w1=a.m():w1=!1,w1){y1=!1;break n}for(var c1=a.j();c1.k();){var L1=c1.l();if(L1.io_1<A1&&(L1.io_1+L1.ko_1|0)>A1){y1=!0;break n}}y1=!1}y1&&(i1=i1+1|0)}while(A1!==S1);var Z1=(s1-1|0)+(a1-1|0)|0,i0;n:{var a0;if(D(a,U1)?a0=a.m():a0=!1,a0){i0=0;break n}for(var n0=0,V1=a.j();V1.k();){var c0=V1.l();((c0.ho_1/S|0)!==(((c0.ho_1+c0.jo_1|0)-1|0)/S|0)||(c0.io_1/S|0)!==(((c0.io_1+c0.ko_1|0)-1|0)/S|0))&&(n0=n0+1|0,nn(n0))}i0=n0}var F1=i0,e0=S===32?"3811":"4186";_.i(new b4("baseplate_joint_check",i1===Z1?D3():Ua(),Ni(),i1===Z1?""+w(s1,a1)+" Baseplates Joined on Top":""+(Z1-i1|0)+" of "+Z1+" Baseplate Seams Not Joined",e0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(i1===Z1?""+F1+" pieces on top sit across the seams and hold them.":(F1>0?"Only "+F1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),Z1-i1|0))}}var W1=0;if(v.xj_1.equals(R2())){for(var J1=0,l0=Array(t);J1<t;)l0[J1]=s6(),J1=J1+1|0;for(var u0=l0,s0=a.j();s0.k();){var p0=s0.l(),q0=p0.ho_1+p0.jo_1|0;q0<r&&u0[p0.io_1].i(q0)}var v0=1;if(v0<r)do{var z0=v0;v0=v0+1|0;var y0=0,w0=0,d0=0;if(d0<t)do{var B0=d0;d0=d0+1|0,u0[B0].r(z0)?(y0=y0+1|0,y0>w0&&(w0=y0)):y0=0}while(d0<t);w0>=4&&(W1=W1+1|0)}while(v0<r);var C0=W1===0?D3():Ua(),r2=Xo(),x2=W1===0?"Running-Bond Interlock Verified":""+W1+" Vertical Shear Seams",_0;W1===0?_0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":_0=""+W1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.i(new b4("seam_stagger_check",C0,r2,x2,_0,W1,W1>0&&!v.fk_1,"Enforce Seam Stagger"))}else if(v.xj_1.equals(cr())&&u.equals(a3())){var P0;n:{var G0;if(D(a,U1)?G0=a.m():G0=!1,G0){P0=0;break n}for(var Q0=0,K0=a.j();K0.k();){var Z0=K0.l();((Z0.ho_1/16|0)!==(((Z0.ho_1+Z0.jo_1|0)-1|0)/16|0)||(Z0.io_1/16|0)!==(((Z0.io_1+Z0.ko_1|0)-1|0)/16|0))&&(Q0=Q0+1|0,nn(Q0))}P0=Q0}var L0=P0;W1=L0;var v2=L0===0?D3():Ua(),A2=Xo(),r4=L0===0?"Modular Panel Seams Respected":""+L0+" Plates Cross Frame Seams",F0;L0===0?F0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":F0=""+L0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.i(new b4("module_seam_check",v2,A2,r4,F0,L0,L0>0,"Split at Frame Seams"))}_.i(new b4("collision_check",y===0?D3():J8(),fp(),y===0?"Zero Collisions & Legal Stud Pitch":""+y+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",y));for(var f2=V(),o2=a.j();o2.k();){var q2=o2.l();q2.po_1||f2.i(q2)}var J0=f2,z2=J0.m()?D3():J8(),G2=op(),P2;J0.m()?P2="100% Real Official Mold \xD7 Color Combos":P2=""+J0.o()+" Unproduced Mold \xD7 Color Parts";var _2=P2,M2;if(J0.m())M2="Every placed element ID & color combination exists in official production records.";else{var h2=g0().hn(v);M2="Some selected colors were never produced in "+g0().hp(h2,v)+". Auto-fix substitutes legal production molds or colors."}var t4=M2,p2=J0.o(),$2=!J0.m();_.i(new b4("color_mold_legality",z2,G2,_2,t4,p2,$2,"Fix Illegal Parts"));var $0;if((f==null?null:f.gl_1)!=null)$0=o0();else{for(var W2=V(),L2=l.j();L2.k();){var Q4=L2.l();!Q4.pg_1.rj_1&&Q4.sg_1.equals(n2())&&W2.i(Q4)}$0=W2}for(var dn=$0,wn=0,Z4=dn.j();Z4.k();){var z4=Z4.l(),I4=wn;wn=I4+z4.rg_1|0}var d4=wn;if(dn.m())_.i(new b4("rarity_ok",D3(),Ho(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var G4=kn(dn,3).j();G4.k();){var F2=G4.l(),x4=F2.zg_1,Ur="rare_"+F2.qg_1.eh_1,ra=Ua(),Xr=Ho(),L6=F2.qg_1.fh_1+" ("+F2.rg_1+"\xD7 "+g0().ip(F2.pg_1,v)+") is Rare/Retired",V3;x4!=null?V3="Est. $"+f3(F2.wg_1)+" ("+f3(F2.ug_1)+"/ea). Swap to Common "+x4.fh_1+" to save ~$"+f3(F2.ah_1)+".":V3="High secondary-market scarcity increases build cost.";var Hr=V3,_3=x4!=null,Tn;x4==null?Tn=null:Tn="Swap \u2192 "+x4.fh_1;var n6=Tn;_.i(new b4(Ur,ra,Xr,L6,Hr,F2.rg_1,_3,n6,F2.qg_1.eh_1,x4==null?null:x4.eh_1,F2.ah_1))}var Ln;n:{var gn;if(D(_,U1)?gn=_.m():gn=!1,gn){Ln=0;break n}for(var Fn=0,h3=_.j();h3.k();){var ta=h3.l();ta.kp_1.equals(J8())&&(Fn=Fn+1|0,nn(Fn))}Ln=Fn}var pe=Ln,aa;n:{var Kr;if(D(_,U1)?Kr=_.m():Kr=!1,Kr){aa=0;break n}for(var r6=0,Jr=_.j();Jr.k();){var me=Jr.l();me.kp_1.equals(Ua())&&(r6=r6+1|0,nn(r6))}aa=r6}var F6=aa,ea=q1((100-w(pe,25)|0)-w(F6,8)|0,20,100);return new Lt(pe===0&&W1===0,ea,_,d4,J0.o(),W1,i.o(),d,p)}function Ek(n,r,t,a,e,i,l,u,v){v=v===o?o0():v;var f=V(),_=1,h=X0();if(!e.m()){var c=ui(n,e,i,l),d=_;_=d+1|0;var g;i.m()?g="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":g="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.i(new _n(d,"Assemble Structural Backing",g,"Foundation",!0,e,i,c,An(),new F3(0,0,r,t))),si(h,e)}if(u.xj_1.equals(R2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,y=Math.max(0,m),b=V(),C=a.j();C.k();){var B=C.l(),I=B.io_1;y<=I&&I<=p&&b.i(B)}var x=b;if(!x.m()){var q=t-p|0,A=t-y|0,j=_;_=j+1|0,f.i(new _n(j,"Brick Courses "+q+"\u2013"+A,"Press firmly to interlock running-bond seams across row "+q+" to "+A,"Rows "+q+"\u2013"+A,!1,x,o0(),ui(n,x,o0(),l),vi(h),new F3(0,y,r,(p-y|0)+1|0))),si(h,x)}p=y-1|0}else{for(var R=r/16,L=Math.ceil(R),T=h0(N1(L),1),O=t/16,M=Math.ceil(O),N=h0(N1(M),1),G=M0(),U=a.j();U.k();){var z=U.l(),X=E(z.no_1,z.mo_1),K=G.t1(X),Z;if(K==null){var $=V();G.r2(X,$),Z=$}else Z=K;var Y=Z;Y.i(z)}var J=G,H=0;if(H<N)do{var Q=H;H=H+1|0;var e1=X2(wl(65,Q)),n1=0;if(n1<T)n:do{var l1=n1;n1=n1+1|0;var S="Panel "+e1+(l1+1|0),s1=w(l1,16),a1=w(Q,16),i1=r-s1|0,_1=Math.min(16,i1),v1=t-a1|0,k1=Math.min(16,v1),E1=J.t1(E(Q,l1)),f1=E1??o0();if(f1.m())continue n;for(var g1=M0(),B1=f1.j();B1.k();){var h1=B1.l(),p1=h1.go_1.eh_1,j1=g1.t1(p1),d1;if(j1==null){var S1=V();g1.r2(p1,S1),d1=S1}else d1=j1;var R1=d1;R1.i(h1)}for(var A1=g1.w1(),y1=Pk(l),w1=new q3(y1),c1=S0(A1,w1),L1=c1.o()>8?3:2,Z1=_l(c1,L1),i0=0,a0=Z1.j();a0.k();){var n0=a0.l(),V1=i0;i0=V1+1|0;for(var c0=R0(V1),F1=V(),e0=n0.j();e0.k();){var W1=e0.l(),J1=W1.q1();H4(F1,J1)}for(var l0=F1,u0=V(),s0=n0.j();s0.k();){var p0=s0.l(),q0=W().zk_1.t1(p0.p1()),v0=q0==null?null:q0.fh_1;v0==null||u0.i(v0)}var z0=m2(u0," + "),y0=_;_=y0+1|0,f.i(new _n(y0,S+" \xB7 Pass "+(c0+1|0)+"/"+Z1.o(),"Place "+l0.o()+" elements: "+z0,S,!1,l0,o0(),ui(Vn,l0,o0(),l),vi(h),new F3(s1,a1,_1,k1))),si(h,l0)}}while(n1<T)}while(H<N)}for(var w0=u.xj_1.equals(R2()),d0=M0(),B0=v.j();B0.k();){var C0=B0.l(),r2=C0.zo_1,x2=d0.t1(r2),_0;if(x2==null){var P0=V();d0.r2(r2,P0),_0=P0}else _0=x2;var G0=_0;G0.i(C0)}for(var Q0=d0.w1(),K0=Mk,Z0=new q3(K0),L0=S0(Q0,Z0),v2=M1(O1(L0,10)),A2=L0.j();A2.k();){for(var r4=A2.l(),F0=r4.p1(),f2=r4.q1(),o2=H1().up(F0,w0,u.yj_1.zn()!=null),q2=o2.qb(),J0=o2.rb(),z2=new Ta(f2),G2=Pe(z2),P2=G2.w1(),_2=M1(O1(P2,10)),M2=P2.j();M2.k();){var h2=M2.l(),t4=h2.p1(),p2=h2.q1(),$2=t4.qb(),$0=t4.rb(),W2=W().bo($2,$0),L2=W().co($2,$0),Q4=new on($2,$0,p2,W().ao($2,$0),W().jn($2,$0.eh_1),W2,L2,W2*p2,L2*p2,0);_2.i(Q4)}var dn=jk,wn=new q3(dn),Z4=S0(_2,wn),z4=E(F0,Sk(q2,J0,f2,Z4,r,t,h));v2.i(z4)}for(var I4=v2,d4=M1(f.o()+I4.o()|0),G4=V(),F2=I4.j();F2.k();){var x4=F2.l();w0&&x4.zb_1===0&&G4.i(x4)}for(var Ur=G4.j();Ur.k();){var ra=Ur.l();d4.i(ra.ac_1(0))}d4.p(f);for(var Xr=V(),L6=I4.j();L6.k();){var V3=L6.l();w0&&V3.zb_1===0||Xr.i(V3)}for(var Hr=Xr.j();Hr.k();){var _3=Hr.l();d4.i(_3.ac_1(0))}for(var Tn=M1(O1(d4,10)),n6=0,Ln=d4.j();Ln.k();){var gn=Ln.l(),Fn=n6;n6=Fn+1|0;var h3=R0(Fn),ta=gn.vp_1===(h3+1|0)?gn:gn.fq(h3+1|0);Tn.i(ta)}return Tn}function ui(n,r,t,a){for(var e=M0(),i=r.j();i.k();){var l=i.l(),u=E(l.fo_1,l.go_1),v=e.t1(u),f=(v??0)+1|0;e.r2(u,f)}if(!t.m()){var _=E(b6(),W().al_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var d=e.w1(),g=M1(O1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.p1(),y=p.q1(),b=m.qb(),C=m.rb(),B=W().bo(b,C),I=W().co(b,C),x=W().ao(b,C),q=W().jn(b,C.eh_1),A=B*y,j=I*y,R;if(b.rj_1)R=0;else{var L=a.t1(C.eh_1);R=L??0}var T=new on(b,C,y,x,q,B,I,A,j,R);g.i(T)}var O=Rk,M=new fr(O);return S0(g,M)}function sr(n){this.gq_1=n}s(sr).ha=function(n,r){return this.gq_1(n,r)},s(sr).compare=function(n,r){return this.ha(n,r)},s(sr).h2=function(){return this.gq_1},s(sr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(sr).hashCode=function(){return P1(this.h2())};function vr(n){this.hq_1=n}s(vr).ha=function(n,r){return this.hq_1(n,r)},s(vr).compare=function(n,r){return this.ha(n,r)},s(vr).h2=function(){return this.hq_1},s(vr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(vr).hashCode=function(){return P1(this.h2())};function m6(n){this.iq_1=n}s(m6).ha=function(n,r){return this.iq_1(n,r)},s(m6).compare=function(n,r){return this.ha(n,r)},s(m6).h2=function(){return this.iq_1},s(m6).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(m6).hashCode=function(){return P1(this.h2())};function q3(n){this.jq_1=n}s(q3).ha=function(n,r){return this.jq_1(n,r)},s(q3).compare=function(n,r){return this.ha(n,r)},s(q3).h2=function(){return this.jq_1},s(q3).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(q3).hashCode=function(){return P1(this.h2())};function fr(n){this.kq_1=n}s(fr).ha=function(n,r){return this.kq_1(n,r)},s(fr).compare=function(n,r){return this.ha(n,r)},s(fr).h2=function(){return this.kq_1},s(fr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(fr).hashCode=function(){return P1(this.h2())};function Bk(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function Ck(n){return function(r,t){var a=n,e;a==null?e=null:e=W().zk_1.t1(a.lq(r,t));var i=e;return i??W().al_1}}function x8(n,r,t,a,e,i,l,u,v){if(0<=l&&l<n&&(0<=u&&u<r)){var f=w(w(u,n)+l|0,3);t[f]=Zr(t[f]+a*v,0,255),t[f+1|0]=Zr(t[f+1|0]+e*v,0,255),t[f+2|0]=Zr(t[f+2|0]+i*v,0,255)}}function Ik(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function xk(n,r){return W().al_1}function gv(n,r,t,a,e,i,l,u,v,f){var _=w(u,n)+l|0,h=w((u+f|0)-1|0,n)+((l+v|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return F;var c=W().zk_1.t1(t[_]),d=c??W().al_1;if(a.fk_1&&!W().jn(t3(),d.eh_1))return F;r[_]=!0,r[h]=!0;var g=i._v;i._v=g+1|0,e.i(new T4(g,t3(),d,l,u,v,f,1,l/16|0,u/16|0,W().ao(t3(),d),W().jn(t3(),d.eh_1),W().bo(t3(),d),W().co(t3(),d)))}function Ak(n,r){var t=n.pg_1.rj_1,a=r.pg_1.rj_1;return b0(t,a)}function qk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,l=r.wg_1;e=b0(i,l)}return e}}function si(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.eo_1,i=n.t1(e),l;if(i==null){var u=n.o();n.r2(e,u),l=u}else l=i}return F}function vi(n){return new Ft(n,n.o())}function Pk(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),l=i??99;return b0(e,l)}}function Mk(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function Ta(n){this.mq_1=n}s(Ta).p2=function(){return this.mq_1.j()},s(Ta).nq=function(n){var r=W().zk_1.t1(n.to_1);return E(n.so_1,r??W().al_1)},s(Ta).q2=function(n){return this.nq(n)};function jk(n,r){var t=r.rg_1,a=n.rg_1;return b0(t,a)}function Sk(n,r,t,a,e,i,l){return function(u){return new _n(u,n,r+" ("+t.o()+" parts)","Frame",!0,o0(),o0(),a,vi(l),new F3(0,0,e,i))}}function Rk(n,r){var t=r.rg_1,a=n.rg_1;return b0(t,a)}function qt(){}s(qt).oq=function(n,r){if(r.jk_1.ul())return E4.oq(n,r);var t=q1(r.uj_1,16,1024),a=q1(r.vj_1,16,1024),e=cv(this,r),i=wk(this,n,t,a,r),l=gk(this,i,t,a,e,r),u=dv(this,l,t,a,r.ck_1,r.bk_1);return this.pq(u,r.im(t,a))},s(qt).qq=function(n){return cv(this,n)},s(qt).rq=function(n,r,t,a){return dv(this,n,r,t,a.ck_1,a.bk_1)},s(qt).pq=function(n,r){return dk(this,n,E4.sq(r))};var Vn;function ZB(){return Vn}var kv;function La(){if(kv)return F;kv=!0,pv=new A8("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),mv=new A8("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),yv=new A8("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var pv,mv,yv;function Tk(){return La(),[Ev(),Lk(),Bv()]}function fi(){return La(),oi==null&&(oi=S4(Tk())),oi}var oi;function A8(n,r,t,a,e,i){K1.call(this,n,r),this.vq_1=t,this.wq_1=a,this.xq_1=e,this.yq_1=i}function bv(n,r,t){return g0().hp(r,t.li_1)}function P3(n,r){var t;return $n(r,44)||$n(r,34)||$n(r,10)||$n(r,13)?t='"'+Ve(r,'"','""')+'"':t=r,t}function Pn(){_i=this,this.ch_1=Ia([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,1050),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,326),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,1103),E(65,82),E(49,503),E(10,8),E(9,7),E(236,1062),E(158,158),E(67,80),E(167,1136),E(241,1089)])}s(Pn).zq=function(n){var r=this.ch_1.t1(n),t=r??w2().cr(n);return t??n},s(Pn).dh=function(n,r){return n.equals(y4())?g0().ip(n,r):this.dr(n)},s(Pn).er=function(n,r){var t;if(n.equals(y4())){var a=g0().jr(r),e=a==null?null:a.kr_1;t=e??"3024"}else{var i=_4().ir(n);t=i??n.jj_1}return t},s(Pn).dr=function(n){return n.equals(R8())?"3070":n.jj_1},s(Pn).or=function(n,r){return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+r.xq_1+".csv"},s(Pn).gi=function(n,r){if(r.m())return n.ui_1;for(var t=n.ui_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.pr())||a.i(i)}return a},s(Pn).qr=function(n,r,t,a){var e=this.gi(n,t),i=C2();switch(r.y1_1){case 0:var l="Part,Color,Quantity,Is Spare";i.s6(l).t6(10);for(var u=e.j();u.k();){var v=u.l(),f=this.zq(v.qg_1.eh_1),_=m2(f0([P3(this,this.er(v.pg_1,n.li_1)),f.toString(),v.rg_1.toString(),"False"]),",");i.s6(_).t6(10)}break;case 1:var h="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";i.s6(h).t6(10);for(var c=e.j();c.k();){var d=c.l(),g=m2(f0(["P",P3(this,this.dh(d.pg_1,n.li_1)),P3(this,bv(this,d.pg_1,n)),d.qg_1.eh_1.toString(),P3(this,w2().rr(d.qg_1)),d.rg_1.toString(),a.yh_1,P3(this,d.sg_1.vr_1),f3(d.vg_1),f3(d.xg_1)]),",");i.s6(g).t6(10)}break;case 2:var k="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";i.s6(k).t6(10);for(var p=e.j();p.k();){var m=p.l(),y=m2(f0([P3(this,this.dh(m.pg_1,n.li_1)),P3(this,bv(this,m.pg_1,n)),m.qg_1.eh_1.toString(),P3(this,m.qg_1.fh_1),m.rg_1.toString(),P3(this,m.sg_1.ur_1),f3(m.ug_1),f3(m.wg_1)]),",");i.s6(y).t6(10)}break;default:yn();break}return i.toString()},s(Pn).dj=function(n,r,t,a,e){return t=t===o?An():t,a=a===o?Dt():a,e===o?this.qr(n,r,t,a):e.qr.call(this,n,r,t,a)},s(Pn).wr=function(n){var r=C2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.mi_1+" x "+n.ni_1+" studs";r.s6(a).t6(10);var e="Style: "+n.li_1.xj_1.zr_1;r.s6(e).t6(10);var i="Backing: "+n.li_1.yj_1.wn_1;r.s6(i).t6(10);var l="Engineering Legality: "+(n.si_1.ds_1?"100% LEGAL":"Needs Review")+" ("+n.si_1.es_1+"/100)";r.s6(l).t6(10);var u="Total Pieces: "+n.vi_1.rk_1+" ("+n.vi_1.sk_1+" unique lots)";r.s6(u).t6(10);var v="Estimated Cost (Pick a Brick New): $"+f3(n.vi_1.kk_1);r.s6(v).t6(10);var f="Estimated Cost (BrickLink Market): $"+f3(n.vi_1.lk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.ui_1.j();h.k();){var c=h.l(),d="- "+this.dh(c.pg_1,n.li_1)+" ("+g0().ms(c.pg_1,n.li_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+f3(c.wg_1)+" ["+c.sg_1.vr_1+"]";r.s6(d).t6(10)}return r.toString()};var _i;function M3(){return _i==null&&new Pn,_i}function Ev(){return La(),pv}function Lk(){return La(),mv}function Bv(){return La(),yv}function q8(n,r){var t=X4("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:is(a);return e??0}function j3(n){this.ns_1=n}s(j3).ha=function(n,r){return this.ns_1(n,r)},s(j3).compare=function(n,r){return this.ha(n,r)},s(j3).h2=function(){return this.ns_1},s(j3).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(j3).hashCode=function(){return P1(this.h2())};function S3(n){this.os_1=n}s(S3).ha=function(n,r){return this.os_1(n,r)},s(S3).compare=function(n,r){return this.ha(n,r)},s(S3).h2=function(){return this.os_1},s(S3).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(S3).hashCode=function(){return P1(this.h2())};function Fk(n,r){var t=O0(n,"flash")&&!O0(n,"lite")?0:O0(n,"flash")?1:2,a=O0(r,"flash")&&!O0(r,"lite")?0:O0(r,"flash")?1:2;return b0(t,a)}function Ok(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=O0(r,"preview")||O0(r,"exp")?1:0,l=O0(t,"preview")||O0(t,"exp")?1:0;e=b0(i,l)}return e}}function Dk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=q8(n3(),t),l=q8(n3(),r);e=b0(i,l)}return e}}function Nk(n,r){var t=O0(n,"preview")?1:0,a=O0(r,"preview")?1:0;return b0(t,a)}function zk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=q8(n3(),t),l=q8(n3(),r);e=b0(i,l)}return e}}function Gk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=O0(r,"flash")?0:1,l=O0(t,"flash")?0:1;e=b0(i,l)}return e}}function or(){hi=this,this.ps_1=f0(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}s(or).qs=function(n,r){for(var t=Qr(n),a=V(),e=t.j();e.k();){var i=e.l(),l;if(i!==r&&Kn(i,"gemini")){var u=n3().ps_1,v;n:{var f;if(D(u,U1)?f=u.m():f=!1,f){v=!0;break n}for(var _=u.j();_.k();){var h=_.l();if(O0(i,h)){v=!1;break n}}v=!0}l=v}else l=!1;l&&a.i(i)}for(var c=V(),d=a.j();d.k();){var g=d.l();(O0(g,"flash")||O0(g,"pro"))&&c.i(g)}var k=c,p=Fk,m=new j3(p),y=Ok(m),b=new j3(y),C=Dk(b),B=new j3(C),I=S0(k,B);return kn(U2(K2(r),I),4)},s(or).rs=function(n){for(var r=Qr(n),t=V(),a=r.j();a.k();){var e=a.l();Kn(e,"gemini")&&O0(e,"image")&&t.i(e)}var i=t,l=Nk,u=new S3(l),v=zk(u),f=new S3(v),_=Gk(f),h=new S3(_);return kn(S0(i,h),3)},s(or).ss=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!O0(a,"api key");break;default:t=!1;break}return t},s(or).ts=function(n){var r=X4("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=ls(a.fa().n(1)),i=H0(a.fa().n(2)),l=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&l===5&&O0(n,"flash")?'{"thinkingBudget":0}':e===2&&l===5?'{"thinkingBudget":128}':null},s(or).us=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&h6("per[ _-]?day|free_tier|limit: 0",c6()).e9(r))return null;var t=X4('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:is(e),l=Ie((i??(n===429?10:4))*1e3),u=H2(l,k0(500)),v;return w3(u,new r1(4e4,0))<=0?v=u:v=null,v};var hi;function n3(){return hi==null&&new or,hi}function ci(){di=this,this.vs_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.ws_1=h6("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",c6()),this.xs_1=h6("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",c6()),this.ys_1=h6("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",c6()),this.zs_1=h6("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",c6()),this.at_1=h6("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",c6()),this.bt_1=h6("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",c6())}s(ci).ct=function(n){var r=t1(o4(E2(n)?n:o1()));if(C1(r)===0)return!1;var t=Kn(r,"can you",!0)||Kn(r,"could you",!0);if(!t&&this.ws_1.e9(r))return!1;var a=h6("^(can|could) you\\s+",c6()).h9(r,""),e=this.zs_1.g9(a),i=e==null?null:e.fa(),l=i==null?null:i.n(1);return this.xs_1.e9(a)||l!=null&&!this.at_1.e9(l)||this.ys_1.e9(a)||this.bt_1.e9(a)};var di;function Wk(){return di==null&&new ci,di}var Cv;function Fa(){if(Cv)return F;Cv=!0,Iv=new P8("COMMON",0,"Common \xB7 Pick a Brick","Common"),xv=new P8("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),Av=new P8("RARE_RETIRED",2,"Rare / Retired","Rare")}var Iv,xv,Av;function Uk(){return Fa(),[E0(),T0(),n2()]}function Xk(){return Fa(),wi==null&&(wi=S4(Uk())),wi}var wi;function P8(n,r,t,a){K1.call(this,n,r),this.ur_1=t,this.vr_1=a}function x1(n,r,t,a,e,i,l,u,v,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=l,this.lh_1=u,this.mh_1=v,this.nh_1=f,this.oh_1=Gn(D7(O7(this.gh_1,16),new r1(255,0))),this.ph_1=Gn(D7(O7(this.gh_1,8),new r1(255,0))),this.qh_1=Gn(D7(this.gh_1,new r1(255,0)));var _=R3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}s(x1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},s(x1).hashCode=function(){var n=this.eh_1;return n=w(n,31)+a2(this.fh_1)|0,n=w(n,31)+this.gh_1.hashCode()|0,n=w(n,31)+this.hh_1.hashCode()|0,n=w(n,31)+W0(this.ih_1)|0,n=w(n,31)+b2(this.jh_1)|0,n=w(n,31)+b2(this.kh_1)|0,n=w(n,31)+b2(this.lh_1)|0,n=w(n,31)+b2(this.mh_1)|0,n=w(n,31)+b2(this.nh_1)|0,n},s(x1).equals=function(n){return this===n?!0:!(!(n instanceof x1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!U4(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!u1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var qv;function Mn(){if(qv)return F;qv=!0,Pv=new r3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),Mv=new r3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),jv=new r3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),Sv=new r3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),Rv=new r3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),Tv=new r3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),Lv=new r3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),Fv=new r3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),Ov=new r3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var Pv,Mv,jv,Sv,Rv,Tv,Lv,Fv,Ov;function Hk(){return Mn(),[Mt(),Vk(),np(),j8(),rp(),tp(),ap(),ep(),ro()]}function _r(){return Mn(),gi==null&&(gi=S4(Hk())),gi}var gi;function r3(n,r,t,a){K1.call(this,n,r),this.ft_1=t,this.gt_1=a}var Dv;function G1(){if(Dv)return F;Dv=!0,Nv=new X1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),zv=new X1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),Gv=new X1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),Wv=new X1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),Uv=new X1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),Xv=new X1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),Hv=new X1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),Kv=new X1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),Jv=new X1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),$v=new X1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),Yv=new X1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),Qv=new X1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),Zv=new X1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),Vv=new X1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),nf=new X1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),rf=new X1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),tf=new X1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),af=new X1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),ef=new X1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),lf=new X1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),uf=new X1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),sf=new X1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),vf=new X1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),ff=new X1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),of=new X1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),_f=new X1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),hf=new X1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),cf=new X1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),df=new X1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),wf=new X1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),gf=new X1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),kf=new X1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),pf=new X1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),mf=new X1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),yf=new X1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),bf=new X1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),Ef=new X1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),Bf=new X1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),Cf=new X1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),If=new X1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),xf=new X1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),Af=new X1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),qf=new X1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),Pf=new X1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),Mf=new X1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),jf=new X1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),Sf=new X1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),Rf=new X1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),Tf=new X1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),Lf=new X1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),Ff=new X1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var Nv,zv,Gv,Wv,Uv,Xv,Hv,Kv,Jv,$v,Yv,Qv,Zv,Vv,nf,rf,tf,af,ef,lf,uf,sf,vf,ff,of,_f,hf,cf,df,wf,gf,kf,pf,mf,yf,bf,Ef,Bf,Cf,If,xf,Af,qf,Pf,Mf,jf,Sf,Rf,Tf,Lf,Ff;function Kk(){return G1(),[S8(),jt(),St(),R8(),t3(),Ii(),T8(),T3(),L8(),xi(),Rt(),F8(),Ai(),O8(),D8(),b6(),to(),ao(),qi(),N8(),eo(),io(),Pi(),lo(),uo(),so(),Mi(),z8(),vo(),fo(),oo(),_o(),ho(),za(),y4(),ji(),co(),G8(),wo(),go(),ko(),po(),mo(),yo(),bo(),ip(),W8(),Si(),Eo(),Bo(),Co()]}function Jk(){return G1(),ki==null&&(ki=S4(Kk())),ki}var ki;function X1(n,r,t,a,e,i,l,u,v,f,_,h,c){K1.call(this,n,r),this.jj_1=t,this.kj_1=a,this.lj_1=e,this.mj_1=i,this.nj_1=l,this.oj_1=u,this.pj_1=v,this.qj_1=f,this.rj_1=_,this.sj_1=h,this.tj_1=c}var Of;function Pt(){if(Of)return F;Of=!0,Df=new Da("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",S8()),Nf=new Da("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",jt()),zf=new Da("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",St()),Gf=new Da("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",L8())}var Df,Nf,zf,Gf;function $k(){return Pt(),[L3(),Ri(),cr(),R2()]}function Oa(){return Pt(),pi==null&&(pi=S4($k())),pi}var pi;function Da(n,r,t,a,e,i){K1.call(this,n,r),this.zr_1=t,this.as_1=a,this.bs_1=e,this.cs_1=i}var Wf;function y6(){if(Wf)return F;Wf=!0,Uf=new hr("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),Xf=new hr("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),Hf=new hr("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),Kf=new hr("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),Jf=new hr("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),mi==null&&new $f}var Uf,Xf,Hf,Kf,Jf;function $f(){mi=this,this.ht_1=f0([jn(),a3(),Ti(),Io(),Ga()])}var mi;function Yk(){return y6(),mi}function Qk(){return y6(),[jn(),a3(),Ti(),Ga(),Io()]}function Yf(){return y6(),yi==null&&(yi=S4(Qk())),yi}var yi;function hr(n,r,t,a,e){K1.call(this,n,r),this.wn_1=t,this.xn_1=a,this.yn_1=e}s(hr).zn=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var Qf;function Na(){if(Qf)return F;Qf=!0,Zf=new M8("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),Vf=new M8("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),no=new M8("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var Zf,Vf,no;function Zk(){return Na(),[Li(),U8(),X8()]}function bi(){return Na(),Ei==null&&(Ei=S4(Zk())),Ei}var Ei;function M8(n,r,t,a,e){K1.call(this,n,r),this.kt_1=t,this.lt_1=a,this.mt_1=e}function fn(){Bi=this,this.wk_1=f0([new x1(1,"White",new r1(-723724,0),E0(),1,!0,!0,!0,!0,!0),new x1(11,"Black",new r1(-14996940,0),E0(),1,!0,!0,!0,!0,!0),new x1(86,"Light Bluish Gray",new r1(-6249047,0),E0(),1,!0,!0,!0,!1,!1),new x1(85,"Dark Bluish Gray",new r1(-9671064,0),E0(),1.05,!0,!0,!0,!1,!1),new x1(5,"Bright Red",new r1(-3597815,0),E0(),1,!0,!0,!1,!1,!0),new x1(3,"Bright Yellow",new r1(-864969,0),E0(),1,!0,!0,!1,!1,!0),new x1(7,"Bright Blue",new r1(-16755265,0),E0(),1,!0,!0,!1,!1,!0),new x1(6,"Bright Green",new r1(-14452671,0),E0(),1.05,!0,!0,!1,!0,!1),new x1(4,"Bright Orange",new r1(-95720,0),E0(),1.1,!0,!1,!1,!1,!0),new x1(2,"Tan",new r1(-1782370,0),E0(),1.05,!0,!1,!1,!0,!1),new x1(88,"Reddish Brown",new r1(-10999278,0),E0(),1.05,!0,!1,!1,!0,!1),new x1(34,"Lime",new r1(-4462325,0),E0(),1.1,!0,!1,!1,!0,!0),new x1(156,"Medium Azure",new r1(-13193537,0),E0(),1.15,!0,!1,!1,!1,!0),new x1(63,"Dark Blue",new r1(-16108445,0),E0(),1.15,!0,!1,!1,!1,!0),new x1(59,"Dark Red",new r1(-9302513,0),E0(),1.15,!0,!1,!1,!0,!1),new x1(69,"Dark Tan",new r1(-6976909,0),E0(),1.15,!0,!1,!1,!0,!1),new x1(80,"Dark Green",new r1(-15186382,0),E0(),1.15,!0,!1,!1,!0,!1),new x1(110,"Bright Light Orange",new r1(-476355,0),E0(),1.15,!0,!1,!1,!0,!0),new x1(150,"Medium Nougat",new r1(-3379158,0),E0(),1.15,!0,!1,!1,!0,!1),new x1(120,"Dark Brown",new r1(-13295360,0),E0(),1.15,!0,!1,!1,!0,!1),new x1(42,"Medium Blue",new r1(-10841125,0),E0(),1.15,!0,!1,!1,!1,!0),new x1(71,"Magenta",new r1(-7194248,0),E0(),1.2,!0,!1,!1,!1,!0),new x1(104,"Bright Pink",new r1(-1790520,0),E0(),1.2,!0,!1,!1,!1,!0),new x1(89,"Dark Purple",new r1(-12634479,0),E0(),1.2,!0,!1,!1,!1,!0),new x1(39,"Dark Turquoise",new r1(-16740453,0),T0(),1.75,!0,!1,!1,!0,!0),new x1(220,"Coral",new r1(-38513,0),T0(),1.8,!0,!1,!1,!0,!0),new x1(153,"Dark Azure",new r1(-16282679,0),T0(),1.6,!0,!1,!1,!1,!0),new x1(105,"Bright Light Blue",new r1(-6306839,0),T0(),1.65,!0,!1,!1,!1,!0),new x1(103,"Bright Light Yellow",new r1(-4038,0),T0(),1.65,!0,!1,!1,!1,!0),new x1(48,"Sand Green",new r1(-6243156,0),T0(),1.85,!0,!1,!1,!0,!1),new x1(55,"Sand Blue",new r1(-10455903,0),T0(),1.85,!0,!1,!1,!0,!1),new x1(155,"Olive Green",new r1(-6579622,0),T0(),1.8,!0,!1,!1,!0,!1),new x1(154,"Lavender",new r1(-1976851,0),T0(),1.75,!0,!1,!1,!1,!0),new x1(157,"Medium Lavender",new r1(-5474118,0),T0(),1.75,!0,!1,!1,!1,!0),new x1(152,"Light Aqua",new r1(-5389376,0),T0(),1.8,!0,!1,!1,!0,!1),new x1(28,"Nougat",new r1(-3108504,0),T0(),1.85,!0,!1,!1,!0,!1),new x1(90,"Light Nougat",new r1(-600141,0),T0(),1.9,!0,!1,!1,!0,!1),new x1(36,"Bright Yellowish Green",new r1(-11821238,0),T0(),1.6,!0,!1,!1,!0,!1),new x1(115,"Pearl Gold",new r1(-5603538,0),T0(),1.95,!0,!1,!1,!0,!1),new x1(95,"Flat Silver",new r1(-7764088,0),T0(),1.7,!1,!1,!0,!1,!1),new x1(68,"Dark Orange",new r1(-5679872,0),T0(),1.75,!0,!1,!1,!0,!1),new x1(47,"Dark Pink",new r1(-3641184,0),T0(),1.75,!0,!1,!1,!1,!0),new x1(54,"Sand Purple",new r1(-8102268,0),n2(),9.5,!1,!1,!1,!1,!1),new x1(72,"Maersk Blue",new r1(-13266237,0),n2(),11.2,!1,!1,!1,!1,!1),new x1(25,"Salmon",new r1(-888738,0),n2(),8.4,!1,!1,!1,!1,!1),new x1(73,"Medium Violet",new r1(-7106076,0),n2(),7.8,!1,!1,!1,!1,!1),new x1(21,"Chrome Gold",new r1(-4479683,0),n2(),16.5,!1,!1,!1,!1,!1),new x1(99,"Very Light Bluish Gray",new r1(-1645600,0),n2(),6.2,!1,!1,!0,!1,!1)]),this.xk_1=f0([new x1(77,"Pearl Titanium",new r1(-12698567,0),T0(),1.8,!1,!1,!1,!1,!1),new x1(65,"Metallic Gold",new r1(-2380748,0),T0(),1.8,!1,!1,!1,!1,!1),new x1(49,"Very Light Gray",new r1(-1645606,0),n2(),4,!1,!1,!1,!1,!1),new x1(10,"Dark Gray",new r1(-9605540,0),n2(),3,!1,!1,!1,!1,!1),new x1(9,"Light Gray",new r1(-6577763,0),n2(),3,!1,!1,!1,!1,!1),new x1(236,"Vibrant Yellow",new r1(-1320960,0),T0(),1.8,!1,!1,!1,!1,!1),new x1(158,"Yellowish Green",new r1(-2101595,0),T0(),1.7,!1,!1,!1,!1,!1),new x1(67,"Metallic Silver",new r1(-5920332,0),T0(),1.8,!1,!1,!1,!1,!1),new x1(167,"Reddish Orange",new r1(-3519477,0),T0(),1.8,!1,!1,!1,!1,!1),new x1(241,"Warm Tan",new r1(-3366029,0),T0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=U2(this.wk_1,this.xk_1),t=h0(O1(r,10),16),a=en(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.yk_1=a;for(var u=this,v=_4().nt(this.yk_1.u1()),f=h0(O1(v,10),16),_=en(f),h=v.j();h.k();){var c=h.l(),d=c.eh_1;_.r2(d,c)}u.zk_1=As(this.yk_1,_),this.al_1=xn(this.zk_1,11),this.bl_1=xn(this.zk_1,85);for(var g=this,k=s6(),p=f0([54,72,25,73,21,99]),m=p.j();m.k();){var y=m.l();k.i(E(S8(),y)),k.i(E(T3(),y)),k.i(E(T8(),y)),k.i(E(Rt(),y)),k.i(E(F8(),y))}k.i(E(R8(),21)),k.i(E(t3(),21)),k.i(E(Ii(),21)),k.i(E(L8(),21)),k.i(E(xi(),21)),k.i(E(T3(),220)),k.i(E(Rt(),220)),k.i(E(T3(),154)),k.i(E(Rt(),154)),k.i(E(T3(),152)),k.i(E(T3(),95)),k.i(E(F8(),95)),k.i(E(Rt(),115)),k.i(E(T3(),90)),g.cl_1=k.y3()}s(fn).ot=function(){for(var n=this,r=_4().nt(this.yk_1.u1()),t=h0(O1(r,10),16),a=en(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.zk_1=As(this.yk_1,a)},s(fn).pt=function(n){var r=this.yk_1;return(D(r,r0)?r:o1()).r1(n)},s(fn).jn=function(n,r){if(n.equals(O8())||n.equals(b6()))return r===11;if(n.equals(D8()))return P6().wl_1.r(r);if(n.equals(ji()))return P6().xl_1.r(r);if(n.equals(Ai()))return P6().vl_1.r(r);if(n.equals(y4()))return!0;var t=_4().qt(n);return t!=null?t.r(r):!this.cl_1.r(E(n,r))},s(fn).rt=function(n){var r;switch(n.y1_1){case 0:for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(n2())||a.i(i)}r=a;break;case 1:for(var l=this.wk_1,u=V(),v=l.j();v.k();){var f=v.l();f.jh_1&&u.i(f)}r=u;break;case 2:for(var _=this.wk_1,h=V(),c=_.j();c.k();){var d=c.l();d.hh_1.equals(E0())&&h.i(d)}r=h;break;case 3:r=this.wk_1;break;case 4:for(var g=this.wk_1,k=V(),p=g.j();p.k();){var m=p.l();m.kh_1&&k.i(m)}r=k;break;case 5:for(var y=this.wk_1,b=V(),C=y.j();C.k();){var B=C.l();B.lh_1&&!B.hh_1.equals(n2())&&b.i(B)}r=b;break;case 6:for(var I=this.wk_1,x=V(),q=I.j();q.k();){var A=q.l();A.mh_1&&x.i(A)}r=x;break;case 7:for(var j=this.wk_1,R=V(),L=j.j();L.k();){var T=L.l();T.nh_1&&R.i(T)}r=R;break;case 8:for(var O=this.wk_1,M=V(),N=O.j();N.k();){var G=N.l();G.hh_1.equals(n2())||M.i(G)}r=M;break;default:yn();break}return r},s(fn).ao=function(n,r){return n.rj_1?E0():!this.jn(n,r.eh_1)||r.hh_1.equals(n2())||r.hh_1.equals(T0())&&w(n.mj_1,n.nj_1)>=4?n2():r.hh_1},s(fn).bo=function(n,r){if(n.rj_1)return n.sj_1;var t=r.hh_1.equals(n2())&&w(n.mj_1,n.nj_1)>=2?1.35:1;return D6(n.sj_1*r.ih_1*t,.04)},s(fn).co=function(n,r){if(n.rj_1)return n.tj_1;var t=r.hh_1.equals(n2())&&w(n.mj_1,n.nj_1)>=2?1.45:1;return D6(n.tj_1*r.ih_1*t,.02)},s(fn).gp=function(n,r){for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(E0())&&W().jn(r,i.eh_1)&&a.i(i)}var l=a,u;n:{var v=l.j();if(!v.k()){u=null;break n}var f=v.l();if(!v.k()){u=f;break n}var _=f,h=W().tn(n,_);do{var c=v.l(),d=W().tn(n,c);g4(h,d)>0&&(f=c,h=d)}while(v.k());u=f}var g=u;return g??this.al_1},s(fn).tn=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},s(fn).sn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,l=t-a.th_1,u=e*e+i*i+l*l;return Math.sqrt(u)};var Bi;function W(){return Bi==null&&new fn,Bi}function R3(n,r,t){var a=n/255,e=r/255,i=t/255,l;if(a>.04045){var u=(a+.055)/1.055;l=Math.pow(u,2.4)}else l=a/12.92;a=l;var v;if(e>.04045){var f=(e+.055)/1.055;v=Math.pow(f,2.4)}else v=e/12.92;e=v;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,d=(a*.2126729+e*.7151522+i*.072175)/1,g=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=Ci(c),p=Ci(d),m=Ci(g),y=116*p-16,b=500*(k-p),C=200*(p-m);return new Float32Array([y,b,C])}function Ci(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function E0(){return Fa(),Iv}function T0(){return Fa(),xv}function n2(){return Fa(),Av}function Mt(){return Mn(),Pv}function Vk(){return Mn(),Mv}function np(){return Mn(),jv}function j8(){return Mn(),Sv}function rp(){return Mn(),Rv}function tp(){return Mn(),Tv}function ap(){return Mn(),Lv}function ep(){return Mn(),Fv}function ro(){return Mn(),Ov}function S8(){return G1(),Nv}function jt(){return G1(),zv}function St(){return G1(),Gv}function R8(){return G1(),Wv}function t3(){return G1(),Uv}function Ii(){return G1(),Xv}function T8(){return G1(),Hv}function T3(){return G1(),Kv}function L8(){return G1(),Jv}function xi(){return G1(),$v}function Rt(){return G1(),Yv}function F8(){return G1(),Qv}function Ai(){return G1(),Zv}function O8(){return G1(),Vv}function D8(){return G1(),nf}function b6(){return G1(),rf}function to(){return G1(),tf}function ao(){return G1(),af}function qi(){return G1(),ef}function N8(){return G1(),lf}function eo(){return G1(),uf}function io(){return G1(),sf}function Pi(){return G1(),vf}function lo(){return G1(),ff}function uo(){return G1(),of}function so(){return G1(),_f}function Mi(){return G1(),hf}function z8(){return G1(),cf}function vo(){return G1(),df}function fo(){return G1(),wf}function oo(){return G1(),gf}function _o(){return G1(),kf}function ho(){return G1(),pf}function za(){return G1(),mf}function y4(){return G1(),yf}function ji(){return G1(),bf}function co(){return G1(),Ef}function G8(){return G1(),Bf}function wo(){return G1(),Cf}function go(){return G1(),If}function ko(){return G1(),xf}function po(){return G1(),Af}function mo(){return G1(),qf}function yo(){return G1(),Pf}function bo(){return G1(),Mf}function ip(){return G1(),jf}function W8(){return G1(),Sf}function Si(){return G1(),Rf}function Eo(){return G1(),Tf}function Bo(){return G1(),Lf}function Co(){return G1(),Ff}function L3(){return Pt(),Df}function Ri(){return Pt(),Nf}function cr(){return Pt(),zf}function R2(){return Pt(),Gf}function jn(){return y6(),Uf}function a3(){return y6(),Xf}function Ti(){return y6(),Hf}function Ga(){return y6(),Kf}function Io(){return y6(),Jf}function Li(){return Na(),Zf}function U8(){return Na(),Vf}function X8(){return Na(),no}function xo(){Fi=this,this.st_1=f0([new V2("16\xD716",16,16,"Mini"),new V2("24\xD724",24,24,"Compact"),new V2("32\xD732",32,32,"Standard"),new V2("48\xD748",48,48,"Art Wall"),new V2("32\xD748",32,48,"Portrait"),new V2("48\xD732",48,32,"Wide"),new V2("64\xD764",64,64,"Gallery"),new V2("96\xD796",96,96,"Grand"),new V2("128\xD7128",128,128,"Huge"),new V2("256\xD7256",256,256,"Wall"),new V2("512\xD7512",512,512,"Giant"),new V2("1024\xD71024",1024,1024,"Max")])}var Fi;function Ao(){return Fi==null&&new xo,Fi}function V2(n,r,t,a){Ao(),this.tt_1=n,this.ut_1=r,this.vt_1=t,this.wt_1=a}s(V2).toString=function(){return"SizePreset(label="+this.tt_1+", widthStuds="+this.ut_1+", heightStuds="+this.vt_1+", tag="+this.wt_1+")"},s(V2).hashCode=function(){var n=a2(this.tt_1);return n=w(n,31)+this.ut_1|0,n=w(n,31)+this.vt_1|0,n=w(n,31)+a2(this.wt_1)|0,n},s(V2).equals=function(n){return this===n?!0:!(!(n instanceof V2)||this.tt_1!==n.tt_1||this.ut_1!==n.ut_1||this.vt_1!==n.vt_1||this.wt_1!==n.wt_1)};function R4(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?L3():a,e=e===o?jn():e,i=i===o?Mt():i,l=l===o?An():l,u=u===o?xa():u,v=v===o?8:v,f=f===o?!0:f,_=_===o?U8():_,h=h===o?!0:h,c=c===o?0:c,d=d===o?1.08:d,g=g===o?1.12:g,k=k===o?hn().xt_1:k,this.uj_1=n,this.vj_1=r,this.wj_1=t,this.xj_1=a,this.yj_1=e,this.zj_1=i,this.ak_1=l,this.bk_1=u,this.ck_1=v,this.dk_1=f,this.ek_1=_,this.fk_1=h,this.gk_1=c,this.hk_1=d,this.ik_1=g,this.jk_1=k}s(R4).du=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){return new R4(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k)},s(R4).im=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p){return n=n===o?this.uj_1:n,r=r===o?this.vj_1:r,t=t===o?this.wj_1:t,a=a===o?this.xj_1:a,e=e===o?this.yj_1:e,i=i===o?this.zj_1:i,l=l===o?this.ak_1:l,u=u===o?this.bk_1:u,v=v===o?this.ck_1:v,f=f===o?this.dk_1:f,_=_===o?this.ek_1:_,h=h===o?this.fk_1:h,c=c===o?this.gk_1:c,d=d===o?this.hk_1:d,g=g===o?this.ik_1:g,k=k===o?this.jk_1:k,p===o?this.du(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k):p.du.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k)},s(R4).toString=function(){return"MosaicConfig(widthStuds="+this.uj_1+", heightStuds="+this.vj_1+", lockAspectRatio="+this.wj_1+", buildStyle="+this.xj_1.toString()+", backingSystem="+this.yj_1.toString()+", palettePreset="+this.zj_1.toString()+", disabledColorIds="+t1(this.ak_1)+", forcedColorSwaps="+t1(this.bk_1)+", colorTolerance="+this.ck_1+", ditheringEnabled="+this.dk_1+", rarityPreference="+this.ek_1.toString()+", enforceLegalConnections="+this.fk_1+", brightness="+this.gk_1+", contrast="+this.hk_1+", saturation="+this.ik_1+", extras="+this.jk_1.toString()+")"},s(R4).hashCode=function(){var n=this.uj_1;return n=w(n,31)+this.vj_1|0,n=w(n,31)+b2(this.wj_1)|0,n=w(n,31)+this.xj_1.hashCode()|0,n=w(n,31)+this.yj_1.hashCode()|0,n=w(n,31)+this.zj_1.hashCode()|0,n=w(n,31)+P1(this.ak_1)|0,n=w(n,31)+P1(this.bk_1)|0,n=w(n,31)+W0(this.ck_1)|0,n=w(n,31)+b2(this.dk_1)|0,n=w(n,31)+this.ek_1.hashCode()|0,n=w(n,31)+b2(this.fk_1)|0,n=w(n,31)+W0(this.gk_1)|0,n=w(n,31)+W0(this.hk_1)|0,n=w(n,31)+W0(this.ik_1)|0,n=w(n,31)+this.jk_1.hashCode()|0,n},s(R4).equals=function(n){return this===n?!0:!(!(n instanceof R4)||this.uj_1!==n.uj_1||this.vj_1!==n.vj_1||this.wj_1!==n.wj_1||!this.xj_1.equals(n.xj_1)||!this.yj_1.equals(n.yj_1)||!this.zj_1.equals(n.zj_1)||!u1(this.ak_1,n.ak_1)||!u1(this.bk_1,n.bk_1)||!u1(this.ck_1,n.ck_1)||this.dk_1!==n.dk_1||!this.ek_1.equals(n.ek_1)||this.fk_1!==n.fk_1||!u1(this.gk_1,n.gk_1)||!u1(this.hk_1,n.hk_1)||!u1(this.ik_1,n.ik_1)||!this.jk_1.equals(n.jk_1))};function T4(n,r,t,a,e,i,l,u,v,f,_,h,c,d){this.eo_1=n,this.fo_1=r,this.go_1=t,this.ho_1=a,this.io_1=e,this.jo_1=i,this.ko_1=l,this.lo_1=u,this.mo_1=v,this.no_1=f,this.oo_1=_,this.po_1=h,this.qo_1=c,this.ro_1=d}s(T4).toString=function(){return"PlacedPiece(id="+this.eo_1+", part="+this.fo_1.toString()+", color="+this.go_1.toString()+", x="+this.ho_1+", y="+this.io_1+", width="+this.jo_1+", height="+this.ko_1+", layer="+this.lo_1+", moduleCol="+this.mo_1+", moduleRow="+this.no_1+", rarityTier="+this.oo_1.toString()+", isColorLegal="+this.po_1+", pabUnitPrice="+this.qo_1+", blUnitPrice="+this.ro_1+")"},s(T4).hashCode=function(){var n=this.eo_1;return n=w(n,31)+this.fo_1.hashCode()|0,n=w(n,31)+this.go_1.hashCode()|0,n=w(n,31)+this.ho_1|0,n=w(n,31)+this.io_1|0,n=w(n,31)+this.jo_1|0,n=w(n,31)+this.ko_1|0,n=w(n,31)+this.lo_1|0,n=w(n,31)+this.mo_1|0,n=w(n,31)+this.no_1|0,n=w(n,31)+this.oo_1.hashCode()|0,n=w(n,31)+b2(this.po_1)|0,n=w(n,31)+W0(this.qo_1)|0,n=w(n,31)+W0(this.ro_1)|0,n},s(T4).equals=function(n){return this===n?!0:!(!(n instanceof T4)||this.eo_1!==n.eo_1||!this.fo_1.equals(n.fo_1)||!this.go_1.equals(n.go_1)||this.ho_1!==n.ho_1||this.io_1!==n.io_1||this.jo_1!==n.jo_1||this.ko_1!==n.ko_1||this.lo_1!==n.lo_1||this.mo_1!==n.mo_1||this.no_1!==n.no_1||!this.oo_1.equals(n.oo_1)||this.po_1!==n.po_1||!u1(this.qo_1,n.qo_1)||!u1(this.ro_1,n.ro_1))};function Sn(n,r,t,a){a=a===o?b6():a,this.eu_1=n,this.fu_1=r,this.gu_1=t,this.hu_1=a}s(Sn).toString=function(){return"TechnicPinConnection(xStud="+this.eu_1+", yStud="+this.fu_1+", isHorizontalSeam="+this.gu_1+", part="+this.hu_1.toString()+")"},s(Sn).hashCode=function(){var n=W0(this.eu_1);return n=w(n,31)+W0(this.fu_1)|0,n=w(n,31)+b2(this.gu_1)|0,n=w(n,31)+this.hu_1.hashCode()|0,n},s(Sn).equals=function(n){return this===n?!0:!(!(n instanceof Sn)||!u1(this.eu_1,n.eu_1)||!u1(this.fu_1,n.fu_1)||this.gu_1!==n.gu_1||!this.hu_1.equals(n.hu_1))};var qo;function Oi(){if(qo)return F;qo=!0,Po=new H8("PASS",0),Mo=new H8("WARNING",1),jo=new H8("ERROR",2)}var Po,Mo,jo;function H8(n,r){K1.call(this,n,r)}var So;function Tt(){if(So)return F;So=!0,Ro=new dr("FOUNDATION",0,"Foundation & Support"),To=new dr("TECHNIC_JOINTS",1,"Technic Pin Joints"),Lo=new dr("SEAM_STAGGER",2,"Seam Interlocking"),Fo=new dr("COLLISION_TOLERANCE",3,"Geometry & Stress"),Oo=new dr("COLOR_LEGALITY",4,"Official Mold & Color"),Do=new dr("RARITY_COST",5,"Rarity & Cost Impact")}var Ro,To,Lo,Fo,Oo,Do;function dr(n,r,t){K1.call(this,n,r),this.ku_1=t}function b4(n,r,t,a,e,i,l,u,v,f,_){i=i===o?0:i,l=l===o?!1:l,u=u===o?null:u,v=v===o?null:v,f=f===o?null:f,_=_===o?0:_,this.jp_1=n,this.kp_1=r,this.lp_1=t,this.mp_1=a,this.np_1=e,this.op_1=i,this.pp_1=l,this.qp_1=u,this.rp_1=v,this.sp_1=f,this.tp_1=_}s(b4).toString=function(){return"ValidationIssue(id="+this.jp_1+", severity="+this.kp_1.toString()+", category="+this.lp_1.toString()+", title="+this.mp_1+", detail="+this.np_1+", affectedCount="+this.op_1+", canAutoFix="+this.pp_1+", suggestedFixLabel="+this.qp_1+", sourceColorId="+this.rp_1+", suggestedColorId="+this.sp_1+", estimatedSavingsUsd="+this.tp_1+")"},s(b4).hashCode=function(){var n=a2(this.jp_1);return n=w(n,31)+this.kp_1.hashCode()|0,n=w(n,31)+this.lp_1.hashCode()|0,n=w(n,31)+a2(this.mp_1)|0,n=w(n,31)+a2(this.np_1)|0,n=w(n,31)+this.op_1|0,n=w(n,31)+b2(this.pp_1)|0,n=w(n,31)+(this.qp_1==null?0:a2(this.qp_1))|0,n=w(n,31)+(this.rp_1==null?0:this.rp_1)|0,n=w(n,31)+(this.sp_1==null?0:this.sp_1)|0,n=w(n,31)+W0(this.tp_1)|0,n},s(b4).equals=function(n){return this===n?!0:!(!(n instanceof b4)||this.jp_1!==n.jp_1||!this.kp_1.equals(n.kp_1)||!this.lp_1.equals(n.lp_1)||this.mp_1!==n.mp_1||this.np_1!==n.np_1||this.op_1!==n.op_1||this.pp_1!==n.pp_1||this.qp_1!=n.qp_1||this.rp_1!=n.rp_1||this.sp_1!=n.sp_1||!u1(this.tp_1,n.tp_1))};function Lt(n,r,t,a,e,i,l,u,v){this.ds_1=n,this.es_1=r,this.fs_1=t,this.gs_1=a,this.hs_1=e,this.is_1=i,this.js_1=l,this.ks_1=u,this.ls_1=v}s(Lt).toString=function(){return"ValidationReport(isFullyLegal="+this.ds_1+", scorePercent="+this.es_1+", checks="+t1(this.fs_1)+", rarePieceCount="+this.gs_1+", illegalPieceCount="+this.hs_1+", weakSeamCount="+this.is_1+", technicPinCount="+this.js_1+", moduleCols="+this.ks_1+", moduleRows="+this.ls_1+")"},s(Lt).hashCode=function(){var n=b2(this.ds_1);return n=w(n,31)+this.es_1|0,n=w(n,31)+P1(this.fs_1)|0,n=w(n,31)+this.gs_1|0,n=w(n,31)+this.hs_1|0,n=w(n,31)+this.is_1|0,n=w(n,31)+this.js_1|0,n=w(n,31)+this.ks_1|0,n=w(n,31)+this.ls_1|0,n},s(Lt).equals=function(n){return this===n?!0:!(!(n instanceof Lt)||this.ds_1!==n.ds_1||this.es_1!==n.es_1||!u1(this.fs_1,n.fs_1)||this.gs_1!==n.gs_1||this.hs_1!==n.hs_1||this.is_1!==n.is_1||this.js_1!==n.js_1||this.ks_1!==n.ks_1||this.ls_1!==n.ls_1)};function on(n,r,t,a,e,i,l,u,v,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=l,this.wg_1=u,this.xg_1=v,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}s(on).pr=function(){return this.pg_1.jj_1+"_"+this.qg_1.eh_1},s(on).lu=function(n,r,t,a,e,i,l,u,v,f,_,h,c){return new on(n,r,t,a,e,i,l,u,v,f,_,h,c)},s(on).mu=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,l=l===o?this.vg_1:l,u=u===o?this.wg_1:u,v=v===o?this.xg_1:v,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,d===o?this.lu(n,r,t,a,e,i,l,u,v,f,_,h,c):d.lu.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c)},s(on).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+Q2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},s(on).hashCode=function(){var n=this.pg_1.hashCode();return n=w(n,31)+this.qg_1.hashCode()|0,n=w(n,31)+this.rg_1|0,n=w(n,31)+this.sg_1.hashCode()|0,n=w(n,31)+b2(this.tg_1)|0,n=w(n,31)+W0(this.ug_1)|0,n=w(n,31)+W0(this.vg_1)|0,n=w(n,31)+W0(this.wg_1)|0,n=w(n,31)+W0(this.xg_1)|0,n=w(n,31)+this.yg_1|0,n=w(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=w(n,31)+W0(this.ah_1)|0,n=w(n,31)+this.bh_1|0,n},s(on).equals=function(n){return this===n?!0:!(!(n instanceof on)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!u1(this.ug_1,n.ug_1)||!u1(this.vg_1,n.vg_1)||!u1(this.wg_1,n.wg_1)||!u1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!u1(this.zg_1,n.zg_1)||!u1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function F3(n,r,t,a){this.nu_1=n,this.ou_1=r,this.pu_1=t,this.qu_1=a}s(F3).toString=function(){return"StepFocusRegion(startX="+this.nu_1+", startY="+this.ou_1+", width="+this.pu_1+", height="+this.qu_1+")"},s(F3).hashCode=function(){var n=this.nu_1;return n=w(n,31)+this.ou_1|0,n=w(n,31)+this.pu_1|0,n=w(n,31)+this.qu_1|0,n},s(F3).equals=function(n){return this===n?!0:!(!(n instanceof F3)||this.nu_1!==n.nu_1||this.ou_1!==n.ou_1||this.pu_1!==n.pu_1||this.qu_1!==n.qu_1)};function lp(n){return function(r){return r.q1()<n.su_1}}function up(n){return n.p1()}function Ft(n,r){rr.call(this),this.ru_1=n,this.su_1=r}s(Ft).o=function(){return this.su_1},s(Ft).tu=function(n){var r=this.ru_1.t1(n);return(r??2147483647)<this.su_1},s(Ft).r=function(n){return n!=null&&typeof n=="number"?this.tu(n!=null&&typeof n=="number"?n:o1()):!1},s(Ft).j=function(){var n=hl(this.ru_1.w1()),r=ic(n,lp(this));return cl(r,up).j()};function _n(n,r,t,a,e,i,l,u,v,f){this.vp_1=n,this.wp_1=r,this.xp_1=t,this.yp_1=a,this.zp_1=e,this.aq_1=i,this.bq_1=l,this.cq_1=u,this.dq_1=v,this.eq_1=f}s(_n).uu=function(n,r,t,a,e,i,l,u,v,f){return new _n(n,r,t,a,e,i,l,u,v,f)},s(_n).fq=function(n,r,t,a,e,i,l,u,v,f,_){return n=n===o?this.vp_1:n,r=r===o?this.wp_1:r,t=t===o?this.xp_1:t,a=a===o?this.yp_1:a,e=e===o?this.zp_1:e,i=i===o?this.aq_1:i,l=l===o?this.bq_1:l,u=u===o?this.cq_1:u,v=v===o?this.dq_1:v,f=f===o?this.eq_1:f,_===o?this.uu(n,r,t,a,e,i,l,u,v,f):_.uu.call(this,n,r,t,a,e,i,l,u,v,f)},s(_n).toString=function(){return"BuildStep(stepNumber="+this.vp_1+", title="+this.wp_1+", subtitle="+this.xp_1+", panelTag="+this.yp_1+", isStructuralStep="+this.zp_1+", newPieces="+t1(this.aq_1)+", newPins="+t1(this.bq_1)+", stepParts="+t1(this.cq_1)+", previousPieceIds="+t1(this.dq_1)+", focusRegion="+this.eq_1.toString()+")"},s(_n).hashCode=function(){var n=this.vp_1;return n=w(n,31)+a2(this.wp_1)|0,n=w(n,31)+a2(this.xp_1)|0,n=w(n,31)+a2(this.yp_1)|0,n=w(n,31)+b2(this.zp_1)|0,n=w(n,31)+P1(this.aq_1)|0,n=w(n,31)+P1(this.bq_1)|0,n=w(n,31)+P1(this.cq_1)|0,n=w(n,31)+P1(this.dq_1)|0,n=w(n,31)+this.eq_1.hashCode()|0,n},s(_n).equals=function(n){return this===n?!0:!(!(n instanceof _n)||this.vp_1!==n.vp_1||this.wp_1!==n.wp_1||this.xp_1!==n.xp_1||this.yp_1!==n.yp_1||this.zp_1!==n.zp_1||!u1(this.aq_1,n.aq_1)||!u1(this.bq_1,n.bq_1)||!u1(this.cq_1,n.cq_1)||!u1(this.dq_1,n.dq_1)||!this.eq_1.equals(n.eq_1))};function Ot(n,r,t,a,e,i,l,u,v,f,_,h){this.kk_1=n,this.lk_1=r,this.mk_1=t,this.nk_1=a,this.ok_1=e,this.pk_1=i,this.qk_1=l,this.rk_1=u,this.sk_1=v,this.tk_1=f,this.uk_1=_,this.vk_1=h}s(Ot).toString=function(){return"PricingSummary(pabTotalUsd="+this.kk_1+", blTotalUsd="+this.lk_1+", surfaceElementsPabUsd="+this.mk_1+", structuralBackingPabUsd="+this.nk_1+", rarePremiumPabUsd="+this.ok_1+", multiPlateSavingsUsd="+this.pk_1+", costPerStudPabUsd="+this.qk_1+", totalPieces="+this.rk_1+", uniqueLots="+this.sk_1+", commonPercent="+this.tk_1+", uncommonPercent="+this.uk_1+", rarePercent="+this.vk_1+")"},s(Ot).hashCode=function(){var n=W0(this.kk_1);return n=w(n,31)+W0(this.lk_1)|0,n=w(n,31)+W0(this.mk_1)|0,n=w(n,31)+W0(this.nk_1)|0,n=w(n,31)+W0(this.ok_1)|0,n=w(n,31)+W0(this.pk_1)|0,n=w(n,31)+W0(this.qk_1)|0,n=w(n,31)+this.rk_1|0,n=w(n,31)+this.sk_1|0,n=w(n,31)+this.tk_1|0,n=w(n,31)+this.uk_1|0,n=w(n,31)+this.vk_1|0,n},s(Ot).equals=function(n){return this===n?!0:!(!(n instanceof Ot)||!u1(this.kk_1,n.kk_1)||!u1(this.lk_1,n.lk_1)||!u1(this.mk_1,n.mk_1)||!u1(this.nk_1,n.nk_1)||!u1(this.ok_1,n.ok_1)||!u1(this.pk_1,n.pk_1)||!u1(this.qk_1,n.qk_1)||this.rk_1!==n.rk_1||this.sk_1!==n.sk_1||this.tk_1!==n.tk_1||this.uk_1!==n.uk_1||this.vk_1!==n.vk_1)};function O3(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m){c=c===o?null:c,d=d===o?null:d,g=g===o?null:g,k=k===o?null:k,p=p===o?0:p,m=m===o?o0():m,this.li_1=n,this.mi_1=r,this.ni_1=t,this.oi_1=a,this.pi_1=e,this.qi_1=i,this.ri_1=l,this.si_1=u,this.ti_1=v,this.ui_1=f,this.vi_1=_,this.wi_1=h,this.xi_1=c,this.yi_1=d,this.zi_1=g,this.aj_1=k,this.bj_1=p,this.cj_1=m}s(O3).vu=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m){return new O3(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m)},s(O3).wu=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m,y){return n=n===o?this.li_1:n,r=r===o?this.mi_1:r,t=t===o?this.ni_1:t,a=a===o?this.oi_1:a,e=e===o?this.pi_1:e,i=i===o?this.qi_1:i,l=l===o?this.ri_1:l,u=u===o?this.si_1:u,v=v===o?this.ti_1:v,f=f===o?this.ui_1:f,_=_===o?this.vi_1:_,h=h===o?this.wi_1:h,c=c===o?this.xi_1:c,d=d===o?this.yi_1:d,g=g===o?this.zi_1:g,k=k===o?this.aj_1:k,p=p===o?this.bj_1:p,m=m===o?this.cj_1:m,y===o?this.vu(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m):y.vu.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m)},s(O3).toString=function(){return"MosaicResult(config="+this.li_1.toString()+", widthStuds="+this.mi_1+", heightStuds="+this.ni_1+", studColorIds="+t1(this.oi_1)+", pieces="+t1(this.pi_1)+", backingPieces="+t1(this.qi_1)+", technicPins="+t1(this.ri_1)+", validationReport="+this.si_1.toString()+", buildSteps="+t1(this.ti_1)+", bomLines="+t1(this.ui_1)+", pricing="+this.vi_1.toString()+", colorNumberMap="+t1(this.wi_1)+", setReport="+Q2(this.xi_1)+", emptyStuds="+t1(this.yi_1)+", plateColorId="+this.zi_1+", plateStuds="+t1(this.aj_1)+", plateSkipped="+this.bj_1+", framePieces="+t1(this.cj_1)+")"},s(O3).hashCode=function(){var n=this.li_1.hashCode();return n=w(n,31)+this.mi_1|0,n=w(n,31)+this.ni_1|0,n=w(n,31)+P1(this.oi_1)|0,n=w(n,31)+P1(this.pi_1)|0,n=w(n,31)+P1(this.qi_1)|0,n=w(n,31)+P1(this.ri_1)|0,n=w(n,31)+this.si_1.hashCode()|0,n=w(n,31)+P1(this.ti_1)|0,n=w(n,31)+P1(this.ui_1)|0,n=w(n,31)+this.vi_1.hashCode()|0,n=w(n,31)+P1(this.wi_1)|0,n=w(n,31)+(this.xi_1==null?0:P1(this.xi_1))|0,n=w(n,31)+(this.yi_1==null?0:P1(this.yi_1))|0,n=w(n,31)+(this.zi_1==null?0:this.zi_1)|0,n=w(n,31)+(this.aj_1==null?0:P1(this.aj_1))|0,n=w(n,31)+this.bj_1|0,n=w(n,31)+P1(this.cj_1)|0,n},s(O3).equals=function(n){return this===n?!0:!(!(n instanceof O3)||!this.li_1.equals(n.li_1)||this.mi_1!==n.mi_1||this.ni_1!==n.ni_1||!u1(this.oi_1,n.oi_1)||!u1(this.pi_1,n.pi_1)||!u1(this.qi_1,n.qi_1)||!u1(this.ri_1,n.ri_1)||!this.si_1.equals(n.si_1)||!u1(this.ti_1,n.ti_1)||!u1(this.ui_1,n.ui_1)||!this.vi_1.equals(n.vi_1)||!u1(this.wi_1,n.wi_1)||!u1(this.xi_1,n.xi_1)||!u1(this.yi_1,n.yi_1)||this.zi_1!=n.zi_1||!u1(this.aj_1,n.aj_1)||this.bj_1!==n.bj_1||!u1(this.cj_1,n.cj_1))};var No;function Wa(){if(No)return F;No=!0,zo=new K8("NEW",0,"N","New","New"),Go=new K8("USED",1,"U","Used","Used"),Wo=new K8("MIXED",2,"X","Mixed (new or used)","Any")}var zo,Go,Wo;function sp(){return Wa(),[Dt(),Ko(),Jo()]}function Uo(){return Wa(),Di==null&&(Di=S4(sp())),Di}var Di;function K8(n,r,t,a,e){K1.call(this,n,r),this.wh_1=t,this.xh_1=a,this.yh_1=e}function D3(){return Oi(),Po}function Ua(){return Oi(),Mo}function J8(){return Oi(),jo}function vp(){return Tt(),Ro}function Ni(){return Tt(),To}function Xo(){return Tt(),Lo}function fp(){return Tt(),Fo}function op(){return Tt(),Oo}function Ho(){return Tt(),Do}function Dt(){return Wa(),zo}function Ko(){return Wa(),Go}function Jo(){return Wa(),Wo}function zi(n,r){if((n.yu_1+r|0)<=n.xu_1.length)return F;for(var t=w(n.xu_1.length,2);t<(n.yu_1+r|0);)t=w(t,2);n.xu_1=$7(n.xu_1,t)}function N2(n){n=n===o?4096:n,this.xu_1=new Int8Array(h0(n,16)),this.yu_1=0}s(N2).zu=function(n){zi(this,1);var r=this.xu_1,t=this.yu_1;this.yu_1=t+1|0,r[t]=l4(n)},s(N2).av=function(n){this.zu(n),this.zu(n>>>8|0)},s(N2).bv=function(n){this.av(n),this.av(n>>>16|0)},s(N2).cv=function(n){this.zu(n>>>24|0),this.zu(n>>>16|0),this.zu(n>>>8|0),this.zu(n)},s(N2).dv=function(n,r,t){zi(this,t-r|0);var a=this.xu_1,e=this.yu_1,i=n;i2(i,a,e,r,t),this.yu_1=this.yu_1+(t-r|0)|0},s(N2).ev=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.dv(n,r,t),e=F):e=a.dv.call(this,n,r,t),e},s(N2).fv=function(n){zi(this,n.length);for(var r=0,t=n.length;r<t;){var a=I1(n,r);r=r+1|0;var e=this.xu_1,i=this.yu_1;this.yu_1=i+1|0;var l=j2(a);e[i]=l4(l)}},s(N2).gv=function(){return $7(this.xu_1,this.yu_1)};function Xa(){Gi=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var l=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.hv_1=t}s(Xa).iv=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.hv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},s(Xa).jv=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.iv(n,r,t):a.iv.call(this,n,r,t)},s(Xa).kv=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,l=Math.min(e,i);a<l;){var u=r,v=a;a=v+1|0,r=u+(n[v]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var Gi;function Wi(){return Gi==null&&new Xa,Gi}function Nt(n){this.lv_1=n,this.mv_1=0,this.nv_1=0}s(Nt).ov=function(n,r){for(this.mv_1=this.mv_1|n<<this.nv_1,this.nv_1=this.nv_1+r|0;this.nv_1>=8;)this.lv_1.zu(this.mv_1),this.mv_1=this.mv_1>>>8|0,this.nv_1=this.nv_1-8|0},s(Nt).pv=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.ov(t,r)},s(Nt).qv=function(n){var r;return n<144?(this.pv(48+n|0,8),r=F):n<256?(this.pv((400+n|0)-144|0,9),r=F):n<280?(this.pv(n-256|0,7),r=F):(this.pv((192+n|0)-280|0,8),r=F),r},s(Nt).rv=function(){this.nv_1>0&&(this.lv_1.zu(this.mv_1),this.mv_1=0,this.nv_1=0)};function _p(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.uv_1[e]<=r?t=e:a=e-1|0}return t}function $o(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function Yo(n,r,t,a){if((a+2|0)>=n.length)return F;var e=$o(n,a);r[a&32767]=t[e],t[e]=a}function $8(){Ui=this;var n=this;n.sv_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.tv_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.uv_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.vv_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),l=wr().sv_1.length-1|0;if(0<=l)do{var u=l;l=l+-1|0;var v;if(u===28)v=258;else{var f=(wr().sv_1[u]+(1<<wr().tv_1[u])|0)-1|0;v=Math.min(258,f)}var _=v,h=wr().sv_1[u];if(h<=_)do{var c=h;h=h+1|0,i[c]=u}while(c!==_)}while(0<=l);i[258]=28,e.wv_1=i}s($8).xv=function(n){var r=new N2((n.length/3|0)+64|0),t=new Nt(r);t.ov(1,1),t.ov(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,l=new Int32Array(32768),u=0;u<n.length;){var v=0,f=0;if((u+2|0)<n.length){var _=i[$o(n,u)],h=24,c=n.length-u|0,d=Math.min(258,c);n:for(;;){var g;if(_>=0&&(u-_|0)<=32768){var k=h;h=k-1|0,g=k>0}else g=!1;if(!g)break n;if(v===0||n[_+v|0]===n[u+v|0]){for(var p=0;p<d&&n[_+p|0]===n[u+p|0];)p=p+1|0;if(p>v&&(v=p,f=u-_|0,p===d))break n}var m=l[_&32767];if(m>=_)break n;_=m}}if(v>=3){var y=this.wv_1[v];t.qv(257+y|0),this.tv_1[y]>0&&t.ov(v-this.sv_1[y]|0,this.tv_1[y]);var b=_p(this,f);t.pv(b,5),this.vv_1[b]>0&&t.ov(f-this.uv_1[b]|0,this.vv_1[b]);for(var C=v>64?8:1,B=0;B<v;)Yo(n,l,i,u+B|0),B=B+C|0;u=u+v|0}else t.qv(n[u]&255),Yo(n,l,i,u),u=u+1|0}return t.qv(256),t.rv(),r.gv()},s($8).yv=function(n){var r=new N2((n.length/3|0)+64|0);return r.zu(120),r.zu(1),r.ev(this.xv(n)),r.cv(Wi().kv(n)),r.gv()};var Ui;function wr(){return Ui==null&&new $8,Ui}function Y8(){}s(Y8).zv=function(n){var r,t,a,e;if(C1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var l=0;l<C1(n);){var u=O2(n,l);l=l+1|0;var v,f,_,h;if(xw(u)?h=j2(u)<128:h=!1,h?_=!0:_=u===46,_?f=!0:f=u===95,f?v=!0:v=u===45,!v){i=!1;break n}}i=!0}r=i}else r=!1;return r},s(Y8).aw=function(n){for(var r=M1(O1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.i(e)}if(t6(r).o()!==n.o()){var i="Duplicate ZIP entry";throw m1(t1(i))}for(var l=new N2(65536),u=new N2(1024),v=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.zv(h)){var d="Unsafe ZIP entry name";throw m1(t1(d))}var g=wr().xv(c),k=Wi().jv(c),p=l.yu_1;l.bv(67324752),l.av(20),l.av(0),l.av(8),l.av(0),l.av(v),l.bv(k),l.bv(g.length),l.bv(c.length),l.av(h.length),l.av(0),l.fv(h),l.ev(g),u.bv(33639248),u.av(45),u.av(20),u.av(0),u.av(8),u.av(0),u.av(v),u.bv(k),u.bv(g.length),u.bv(c.length),u.av(h.length),u.av(0),u.av(0),u.av(0),u.av(0),u.bv(0),u.bv(p),u.fv(h)}var m=l.yu_1,y=u.gv();return l.ev(y),l.bv(101010256),l.av(0),l.av(0),l.av(n.o()),l.av(n.o()),l.bv(y.length),l.bv(m),l.av(0),l.gv()};var Xi;function VB(){return Xi}function Q8(n,r,t){var a=new N2(t.length+4|0);a.fv(r),a.ev(t);var e=a.gv();n.cv(t.length),n.ev(e),n.cv(Wi().jv(e))}function Hi(){}s(Hi).bw=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===w(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var l="Failed requirement.";throw m1(t1(l))}var u=new Int8Array(w(n+1|0,r)),v=0;if(v<r)do{var f=v;v=v+1|0;var _=w(f,n+1|0)+1|0,h=w(f,n),c=w(f+1|0,n),d=a;i2(d,u,_,h,c)}while(v<r);for(var g=new N2((u.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var y=k[p];p=p+1|0,g.zu(y)}var b=new N2(13);b.cv(n),b.cv(r),b.zu(8),b.zu(3),b.zu(0),b.zu(0),b.zu(0),Q8(g,"IHDR",b.gv());for(var C=new N2(w(t.length,3)),B=0,I=t.length;B<I;){var x=t[B];B=B+1|0,C.zu(x>>>16|0),C.zu(x>>>8|0),C.zu(x)}return Q8(g,"PLTE",C.gv()),Q8(g,"IDAT",wr().yv(u)),Q8(g,"IEND",new Int8Array(0)),g.gv()};var Ki;function nC(){return Ki}var Qo;function Z8(){if(Qo)return F;Qo=!0,Zo=new $i("BORDER",0,"Border","B"),Vo=new $i("REDUCE",1,"Reduce image","R")}var Zo,Vo;function hp(){return Z8(),[i5(),Ka()]}function cp(){return Z8(),Ji==null&&(Ji=S4(hp())),Ji}var Ji;function $i(n,r,t,a){K1.call(this,n,r),this.ew_1=t,this.fw_1=a}var n_;function V8(){if(n_)return F;n_=!0,r_=new Qi("FIT",0,"Fit whole image","F"),t_=new Qi("CROP",1,"Crop to fill","C")}var r_,t_;function dp(){return V8(),[d_(),w_()]}function wp(){return V8(),Yi==null&&(Yi=S4(dp())),Yi}var Yi;function Qi(n,r,t,a){K1.call(this,n,r),this.iw_1=t,this.jw_1=a}function J4(n,r,t,a){this.kw_1=n,this.lw_1=r,this.mw_1=t,this.nw_1=a}s(J4).ow=function(){return w(this.mw_1,this.nw_1)},s(J4).pw=function(n,r){return n>=this.kw_1&&r>=this.lw_1&&n<(this.kw_1+this.mw_1|0)&&r<(this.lw_1+this.nw_1|0)},s(J4).toString=function(){return"StudRect(x="+this.kw_1+", y="+this.lw_1+", w="+this.mw_1+", h="+this.nw_1+")"},s(J4).hashCode=function(){var n=this.kw_1;return n=w(n,31)+this.lw_1|0,n=w(n,31)+this.mw_1|0,n=w(n,31)+this.nw_1|0,n},s(J4).equals=function(n){return this===n?!0:!(!(n instanceof J4)||this.kw_1!==n.kw_1||this.lw_1!==n.lw_1||this.mw_1!==n.mw_1||this.nw_1!==n.nw_1)};function a_(n,r,t,a){var e=h0(a-4|0,0);if((r+t|0)<=e)return E(r,t);var i=w(r,e)/(r+t|0)|0;return E(i,t2(e-i|0,t))}function e_(){this.qw_1=40,this.rw_1=4}var i_;function rC(){return i_}function L4(n,r,t,a,e,i,l,u){n=n===o?i5():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,l=l===o?d_():l,u=u===o?null:u,this.sw_1=n,this.tw_1=r,this.uw_1=t,this.vw_1=a,this.ww_1=e,this.xw_1=i,this.yw_1=l,this.zw_1=u}s(L4).ul=function(){return this.tw_1>0||this.uw_1>0||this.vw_1>0||this.ww_1>0},s(L4).ax=function(n,r,t,a,e){var i=a_(this,this.ww_1,this.uw_1,n),l=i.qb(),u=i.rb(),v=a_(this,this.tw_1,this.vw_1,r),f=v.qb(),_=v.rb(),h=(n-l|0)-u|0,c=(r-f|0)-_|0;if(this.yw_1.equals(w_())||t<=0||a<=0)return new J4(l,f,h,c);var d=k0(t),g=e?6:1,k=S2(d,k0(g)),p=k0(a),m=e?5:1,y=S2(p,k0(m)),b=h,C=S2(Ie(h),y),B=S2(C,k0(2)),I=H2(B,k),x=S2(k,k0(2)),q=Gn(i4(I,x));if(q>c){q=c;var A=S2(Ie(c),k),j=S2(A,k0(2)),R=H2(j,y),L=S2(y,k0(2));b=Gn(i4(R,L))}return b=q1(b,1,h),q=q1(q,1,c),new J4(l+((h-b|0)/2|0)|0,f+((c-q|0)/2|0)|0,b,q)},s(L4).bx=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.ax(n,r,t,a,e):i.ax.call(this,n,r,t,a,e)},s(L4).cx=function(n,r,t,a,e,i,l,u){return new L4(n,r,t,a,e,i,l,u)},s(L4).dx=function(n,r,t,a,e,i,l,u,v){return n=n===o?this.sw_1:n,r=r===o?this.tw_1:r,t=t===o?this.uw_1:t,a=a===o?this.vw_1:a,e=e===o?this.ww_1:e,i=i===o?this.xw_1:i,l=l===o?this.yw_1:l,u=u===o?this.zw_1:u,v===o?this.cx(n,r,t,a,e,i,l,u):v.cx.call(this,n,r,t,a,e,i,l,u)},s(L4).toString=function(){return"EdgeBuffer(mode="+this.sw_1.toString()+", top="+this.tw_1+", right="+this.uw_1+", bottom="+this.vw_1+", left="+this.ww_1+", colorId="+this.xw_1+", fit="+this.yw_1.toString()+", imageRect="+Q2(this.zw_1)+")"},s(L4).hashCode=function(){var n=this.sw_1.hashCode();return n=w(n,31)+this.tw_1|0,n=w(n,31)+this.uw_1|0,n=w(n,31)+this.vw_1|0,n=w(n,31)+this.ww_1|0,n=w(n,31)+this.xw_1|0,n=w(n,31)+this.yw_1.hashCode()|0,n=w(n,31)+(this.zw_1==null?0:this.zw_1.hashCode())|0,n},s(L4).equals=function(n){return this===n?!0:!(!(n instanceof L4)||!this.sw_1.equals(n.sw_1)||this.tw_1!==n.tw_1||this.uw_1!==n.uw_1||this.vw_1!==n.vw_1||this.ww_1!==n.ww_1||this.xw_1!==n.xw_1||!this.yw_1.equals(n.yw_1)||!u1(this.zw_1,n.zw_1))};var l_;function gr(){if(l_)return F;l_=!0,u_=new zt("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",f0([n7(),Vi(),n5(),r5()])),s_=new zt("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",f0([n5(),r5(),n7(),Vi()])),v_=new zt("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",K2(n7())),f_=new zt("ONLY_ROUND",3,"Round only","Round tiles and round plates",f0([n7(),Vi()])),o_=new zt("ONLY_SQUARE",4,"Square only","Square tiles and plates",f0([n5(),r5()]))}var u_,s_,v_,f_,o_;function gp(){return gr(),[r7(),bp(),Ep(),Bp(),Cp()]}function __(){return gr(),Zi==null&&(Zi=S4(gp())),Zi}var Zi;function zt(n,r,t,a,e){K1.call(this,n,r),this.gx_1=t,this.hx_1=a,this.ix_1=e}function n7(){return S8()}function Vi(){return jt()}function n5(){return R8()}function r5(){return St()}function kp(n,r){var t=Yn(r,w4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=cp(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.fw_1===t.n(0)){e=l;break n}}e=null}var u=e,v;if(u==null)return null;v=u;var f=v,_=k3(1,4),h=M1(O1(_,10)),c=_.v_1,d=_.w_1;if(c<=d)do{var g=c;c=c+1|0;var k=g,p=H0(t.n(k)),m;if(p==null)m=null;else{var y;0<=p&&p<=40?y=p:y=null,m=y}var b=m,C;if(b==null)return null;C=b;var B=C;h.i(B)}while(g!==d);var I=h,x=H0(t.n(5)),q;if(x==null)q=null;else{var A,j=W().zk_1;(D(j,r0)?j:o1()).r1(x)?A=x:A=null,q=A}var R=q,L;if(R==null)return null;L=R;var T=L,O=wp(),M;n:{for(var N=O.j();N.k();){var G=N.l();if(G.jw_1===t.n(6)){M=G;break n}}M=null}var U=M,z;if(U==null)return null;z=U;var X=z,K;if(t.o()===11){var Z=k3(7,10),$=M1(O1(Z,10)),Y=Z.v_1,J=Z.w_1;if(Y<=J)do{var H=Y;Y=Y+1|0;var Q=H,e1=H0(t.n(Q)),n1;if(e1==null)n1=null;else{var l1;0<=e1&&e1<=1024?l1=e1:l1=null,n1=l1}var S=n1,s1;if(S==null)return null;s1=S;var a1=s1;$.i(a1)}while(H!==J);var i1=$;if(i1.n(2)<1||i1.n(3)<1||(i1.n(0)+i1.n(2)|0)>1024||(i1.n(1)+i1.n(3)|0)>1024)return null;K=new J4(i1.n(0),i1.n(1),i1.n(2),i1.n(3))}else K=null;var _1=K;return new L4(f,I.n(0),I.n(1),I.n(2),I.n(3),T,X,_1)}function pp(n,r){for(var t=M0(),a=Yn(r,w4([43])).j();a.k();){var e=a.l(),i=Gs(e,58);if(i<1)return null;var l=v4(e,0,i);if(!n.au_1.d9(l))return null;var u=H0(Ze(e,i+1|0)),v;if(u==null)v=null;else{var f;1<=u&&u<=99?f=u:f=null,v=f}var _=v,h;if(_==null)return null;h=_;var c=h;t.r2(l,c)}return t.o()<=50?t:null}function t5(){a5=this,this.xt_1=new F4,this.yt_1=2e3,this.zt_1=X4("[A-Za-z0-9_=,;:+.\\-]*"),this.au_1=X4("[A-Za-z0-9.\\-]{1,24}"),this.bu_1=X4("[A-Za-z0-9.\\-]{1,40}"),this.cu_1=99}s(t5).jx=function(n){if(n==null||C1(n)===0)return this.xt_1;if(n.length>2e3||!this.zt_1.d9(n))return null;for(var r=this.xt_1,t=!1,a=Yn(n,w4([59])).j();a.k();){var e=a.l(),i=Ma(e,61);if(i!==1)return null;var l=Ze(e,2),u=I1(e,0),v;if(u===101){var f=r,_=kp(this,l),h;if(_==null)return null;h=_,v=f.kx(h)}else if(u===111){var c;if(l==="1")c=r.kx(o,!0);else return null;v=c}else if(u===115){var d=r,g=pp(this,l),k;if(g==null)return null;k=g,v=d.kx(o,o,k)}else if(u===112){var p;if(l==="1")p=r.kx(o,o,o,!0);else return null;v=p}else if(u===116){var m=r,y=__(),b;n:{for(var C=y.j();C.k();){var B=C.l();if(B.x1_1===l){b=B;break n}}b=null}var I=b,x;if(I==null)return null;x=I,v=m.kx(o,o,o,o,x)}else if(u===104){var q=r,A=H0(l),j;if(A==null)j=null;else{var R;1<=A&&A<=100?R=A:R=null,j=R}var L=j,T;if(L==null)return null;T=L,v=q.kx(o,o,o,o,o,T)}else if(u===99){var O=r,M=H0(l),N;if(M==null)N=null;else{var G;1<=M&&M<=100?G=M:G=null,N=G}var U=N,z;if(U==null)return null;z=U,v=O.kx(o,o,o,o,o,o,z)}else if(u===98){var X=r,K=H0(l),Z;if(K==null)Z=null;else{var $;P6().yl_1.r(K)?$=K:$=null,Z=$}var Y=Z,J;if(Y==null)return null;J=Y,v=X.kx(o,o,o,o,o,o,o,J)}else if(u===119){var H;if(l==="0")H=r.kx(o,o,o,o,o,o,o,o,!1);else return null;v=H}else if(u===109){for(var Q=Yn(l,w4([43])),e1=M1(O1(Q,10)),n1=Q.j();n1.k();){var l1=n1.l(),S=H0(l1),s1;if(S==null)s1=null;else{var a1;S===0||P6().yl_1.r(S)?a1=S:a1=null,s1=a1}var i1=s1,_1;if(i1==null)return null;_1=i1;var v1=_1;e1.i(v1)}var k1=e1;if(k1.o()>256)return null;v=r.kx(o,o,o,o,o,o,o,o,o,k1)}else if(u===102){var E1=r,f1=H0(l),g1;if(f1==null)g1=null;else{var B1;H1().jm_1.r(f1)?B1=f1:B1=null,g1=B1}var h1=g1,p1;if(h1==null)return null;p1=h1,v=E1.kx(o,o,o,o,o,o,o,o,o,o,o,p1)}else if(u===103){var j1;if(l==="0")t=!0,j1=r.kx(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;v=j1}else if(u===117){var d1=r,S1;hn().bu_1.d9(l)?S1=l:S1=null;var R1=S1,A1;if(R1==null)return null;A1=R1,v=d1.kx(o,o,o,o,o,o,o,o,o,o,A1)}else return null;r=v}return r.sl_1!=null&&!t?r.kx(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var a5;function hn(){return a5==null&&new t5,a5}function kr(n){this.lx_1=n}s(kr).ha=function(n,r){return this.lx_1(n,r)},s(kr).compare=function(n,r){return this.ha(n,r)},s(kr).h2=function(){return this.lx_1},s(kr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(kr).hashCode=function(){return P1(this.h2())};function mp(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function yp(n){return n.p1()+":"+n.q1()}function F4(n,r,t,a,e,i,l,u,v,f,_,h,c){hn(),n=n===o?new L4:n,r=r===o?!1:r,t=t===o?xa():t,a=a===o?!1:a,e=e===o?r7():e,i=i===o?0:i,l=l===o?0:l,u=u===o?null:u,v=v===o?!0:v,f=f===o?o0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,this.hl_1=n,this.il_1=r,this.jl_1=t,this.kl_1=a,this.ll_1=e,this.ml_1=i,this.nl_1=l,this.ol_1=u,this.pl_1=v,this.ql_1=f,this.rl_1=_,this.sl_1=h,this.tl_1=c}s(F4).mx=function(){var n;return this.il_1?n=!this.jl_1.m():n=!1,n},s(F4).nx=function(){return this.ml_1>0||this.nl_1>0},s(F4).ul=function(){return this.hl_1.ul()||this.mx()||this.nx()},s(F4).ox=function(){var n=V();if(this.hl_1.ul()){var r=this.hl_1.zw_1,t;r==null?t=null:t=","+r.kw_1+","+r.lw_1+","+r.mw_1+","+r.nw_1;var a=t,e=a??"";n.i("e="+this.hl_1.sw_1.fw_1+","+this.hl_1.tw_1+","+this.hl_1.uw_1+","+this.hl_1.vw_1+","+this.hl_1.ww_1+","+this.hl_1.xw_1+","+this.hl_1.yw_1.jw_1+e)}if(this.il_1&&n.i("o=1"),!this.jl_1.m()){var i=this.jl_1.w1(),l=mp,u=new kr(l),v=S0(i,u);n.i("s="+m2(v,"+",o,o,o,o,yp))}this.kl_1&&n.i("p=1"),this.ll_1.equals(r7())||n.i("t="+this.ll_1.x1_1),this.ml_1>0&&n.i("h="+this.ml_1),this.nl_1>0&&n.i("c="+this.nl_1),this.ol_1!=null&&n.i("b="+this.ol_1),this.pl_1||n.i("w=0");var f=this.ql_1,_;n:{var h;if(D(f,U1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var d=c.l();if(d!==0){_=!0;break n}}_=!1}_&&n.i("m="+m2(this.ql_1,"+")),this.rl_1!=null&&n.i("u="+this.rl_1),this.sl_1!=null&&n.i("f="+this.sl_1),this.sl_1!=null&&!this.tl_1&&n.i("g=0");var g=n.y3();return m2(g,";")},s(F4).px=function(n,r,t,a,e,i,l,u,v,f,_,h,c){return new F4(n,r,t,a,e,i,l,u,v,f,_,h,c)},s(F4).kx=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d){return n=n===o?this.hl_1:n,r=r===o?this.il_1:r,t=t===o?this.jl_1:t,a=a===o?this.kl_1:a,e=e===o?this.ll_1:e,i=i===o?this.ml_1:i,l=l===o?this.nl_1:l,u=u===o?this.ol_1:u,v=v===o?this.pl_1:v,f=f===o?this.ql_1:f,_=_===o?this.rl_1:_,h=h===o?this.sl_1:h,c=c===o?this.tl_1:c,d===o?this.px(n,r,t,a,e,i,l,u,v,f,_,h,c):d.px.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c)},s(F4).toString=function(){return"BuildExtras(edge="+this.hl_1.toString()+", setsEnabled="+this.il_1+", selection="+t1(this.jl_1)+", includeSpares="+this.kl_1+", studStyle="+this.ll_1.toString()+", sharpen="+this.ml_1+", clarity="+this.nl_1+", plateColorId="+this.ol_1+", plateShowThrough="+this.pl_1+", plateMix="+t1(this.ql_1)+", studPart="+this.rl_1+", frameColorId="+this.sl_1+", frameHanger="+this.tl_1+")"},s(F4).hashCode=function(){var n=this.hl_1.hashCode();return n=w(n,31)+b2(this.il_1)|0,n=w(n,31)+P1(this.jl_1)|0,n=w(n,31)+b2(this.kl_1)|0,n=w(n,31)+this.ll_1.hashCode()|0,n=w(n,31)+this.ml_1|0,n=w(n,31)+this.nl_1|0,n=w(n,31)+(this.ol_1==null?0:this.ol_1)|0,n=w(n,31)+b2(this.pl_1)|0,n=w(n,31)+P1(this.ql_1)|0,n=w(n,31)+(this.rl_1==null?0:a2(this.rl_1))|0,n=w(n,31)+(this.sl_1==null?0:this.sl_1)|0,n=w(n,31)+b2(this.tl_1)|0,n},s(F4).equals=function(n){return this===n?!0:!(!(n instanceof F4)||!this.hl_1.equals(n.hl_1)||this.il_1!==n.il_1||!u1(this.jl_1,n.jl_1)||this.kl_1!==n.kl_1||!this.ll_1.equals(n.ll_1)||this.ml_1!==n.ml_1||this.nl_1!==n.nl_1||this.ol_1!=n.ol_1||this.pl_1!==n.pl_1||!u1(this.ql_1,n.ql_1)||this.rl_1!=n.rl_1||this.sl_1!=n.sl_1||this.tl_1!==n.tl_1)};function h_(n,r){return((w(77,r>>16&255)+w(150,r>>8&255)|0)+w(29,r&255)|0)>>8}function Gt(n,r,t,a,e,i){var l=new Int32Array(r.length),u=i?a:t,v=i?t:a,f=i?1:t,_=0;if(_<u)do{var h=_;_=_+1|0;var c=i?w(h,t):h,d=0,g=-e|0;if(g<=e)do{var k=g;g=g+1|0,d=d+r[c+w(q1(k,0,v-1|0),f)|0]|0}while(k!==e);var p=w(2,e)+1|0,m=0;if(m<v)do{var y=m;m=m+1|0,l[c+w(y,f)|0]=(d+e|0)/p|0,d=d+(r[c+w(t2((y+e|0)+1|0,v-1|0),f)|0]-r[c+w(h0(y-e|0,0),f)|0]|0)|0}while(m<v)}while(_<u);return l}function e5(n,r,t,a,e){var i=Gt(n,r,t,a,e,!0);return i=Gt(n,i,t,a,e,!1),i=Gt(n,i,t,a,e,!0),Gt(n,i,t,a,e,!1)}function c_(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function Ha(){this.qx_1=2,this.rx_1=6,this.sx_1=64,this.tx_1=24}s(Ha).ux=function(n,r){return q1(n/h0(r,1)|0,1,24)},s(Ha).vx=function(n,r,t,a,e,i){if(n.length!==w(r,t)){var l="Failed requirement.";throw m1(t1(l))}var u=q1(a,0,100),v=q1(e,0,100);if(u===0&&v===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=h_(Wt,n[c]),f=f+1|0}var d=h,g=Math.max(r,t),k=this.ux(g,i),p=u>0?e5(this,d,r,t,k):null,m=v>0?e5(this,d,r,t,t2(w(k,4),48)):null,y=new Int32Array(n.length),b=0;if(b<t)do{var C=b;b=b+1|0;var B=0;if(B<r)n:do{var I=B;B=B+1|0;var x=w(C,r)+I|0,q=d[x],A=0;if(p!=null&&(A=A+(w(w(c_(this,q-p[x]|0,2),u),2)/100|0)|0),m!=null&&(A=A+(w(w(c_(this,q-m[x]|0,6),v),w(q,255-q|0))/3251200|0)|0),A=q1(A,-64,64),A===0){y[x]=n[x];continue n}var j=q,R=q,L=C-1|0,T=Math.max(0,L),O=t-1|0,M=C+1|0,N=Math.min(O,M);if(T<=N)do{var G=T;T=T+1|0;var U=I-1|0,z=Math.max(0,U),X=r-1|0,K=I+1|0,Z=Math.min(X,K);if(z<=Z)do{var $=z;z=z+1|0;var Y=d[w(G,r)+$|0];Y<j&&(j=Y),Y>R&&(R=Y)}while($!==Z)}while(G!==N);var J=q+A|0,H=j-24|0,Q=Math.max(0,H),e1=R+24|0,n1=Math.min(255,e1);A=q1(J,Q,n1)-q|0;var l1=n[x];y[x]=l1&-16777216|q1((l1>>16&255)+A|0,0,255)<<16|q1((l1>>8&255)+A|0,0,255)<<8|q1((l1&255)+A|0,0,255)}while(B<r)}while(b<t);return y},s(Ha).wx=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,l=Math.max(1,i),u=((r+l|0)-1|0)/l|0,v=((t+l|0)-1|0)/l|0,f=0,_=w(u,v),h=new Int32Array(_);f<_;){var c=f;h[c]=w(h_(Wt,n[w(w(c/u|0,l),r)+w(c%u|0,l)|0]),16),f=f+1|0}var d=h,g=Math.max(u,v),k=this.ux(g,a),p=Gt(this,Gt(this,d,u,v,1,!0),u,v,1,!1),m=Math.max(2,k),y=e5(this,d,u,v,m),b=new r1(0,0),C=new r1(0,0),B=0,I=d.length-1|0;if(B<=I)do{var x=B;B=B+1|0;var q=d[x]-p[x]|0,A=d[x]-y[x]|0,j=b,R=q<0?-q|0:q;b=H2(j,k0(R));var L=C,T=A<0?-A|0:A;C=H2(L,k0(T))}while(B<=I);var O=C,M=d.length,N=i4(O,k0(M));if(w3(N,new r1(16,0))<0)return 0;var G=b,U=S2(G,k0(100)),z=Gn(i4(U,C));return q1(78-(w(z,3)/2|0)|0,15,70)};var Wt;function tC(){return Wt}function i5(){return Z8(),Zo}function Ka(){return Z8(),Vo}function d_(){return V8(),r_}function w_(){return V8(),t_}function r7(){return gr(),u_}function bp(){return gr(),s_}function Ep(){return gr(),v_}function Bp(){return gr(),f_}function Cp(){return gr(),o_}function Ja(n,r,t){Ne(n,this),t0(this,Ja),this.xx_1=r,this.yx_1=t}function l5(n,r,t,a){this.zx_1=n,this.ay_1=r,this.by_1=t,this.cy_1=a}s(l5).dy=function(){return h0(this.cy_1-this.by_1|0,0)};function g_(n,r,t,a){this.ey_1=n,this.fy_1=r,this.gy_1=t,this.hy_1=a}function k_(n,r,t,a,e,i,l,u,v,f,_){this.iy_1=n,this.jy_1=r,this.ky_1=t,this.ly_1=a,this.my_1=e,this.ny_1=i,this.oy_1=l,this.py_1=u,this.qy_1=v,this.ry_1=f,this.sy_1=_}function p_(n,r,t,a,e){this.ty_1=n,this.uy_1=r,this.vy_1=t,this.wy_1=a,this.xy_1=e}function u5(n,r,t){this.el_1=n,this.fl_1=r,this.gl_1=t}function Ip(n,r,t,a,e,i){var l=i.jk_1,u=i9(v3.zy(l).az(l.ll_1));if(!e&&a>0){var v=l.hl_1.xw_1,f=u.t1(l.hl_1.xw_1),_=(f??0)-a|0;u.r2(v,_)}for(var h=u.w1(),c=V(),d=h.j();d.k();){var g=d.l(),k;if(g.q1()>0){var p=W().zk_1,m=g.p1();k=(D(p,r0)?p:o1()).r1(m)}else k=!1;k&&c.i(g)}for(var y=Ap,b=new pr(y),C=S0(c,b),B=0,I=C.o(),x=new Int32Array(I);B<I;){var q=B;x[q]=C.n(q).p1(),B=B+1|0}for(var A=x,j=0,R=C.o(),L=new Int32Array(R);j<R;){var T=j;L[T]=C.n(T).q1(),j=j+1|0}for(var O=L,M=i7.cz(r,t.mw_1,t.nw_1,A,O,i.dk_1),N=0,G=M.length,U=new Int32Array(G);N<G;){var z=N;U[z]=A[M[z]],N=N+1|0}return U}function xp(n,r,t){for(var a=R6.ez(),e=i9(t),i=r.jl_1.w1(),l=Sp,u=new mr(l),v=S0(i,u),f=V(),_=v.j();_.k();){var h=_.l(),c;n:{var d=h.p1(),g=h.q1(),k=a.iz_1.t1(d),p;if(k==null){c=null;break n}else p=k;for(var m=p,y=0,b=0;(b+3|0)<m.tz_1.length;){var C=a.fz_1.n(m.tz_1[b]),B=C.wz_1;if(B!=null){var I=new s3(B,a.gz_1.n(m.tz_1[b+1|0]).a10_1),x=w(m.tz_1[b+2|0]+(r.kl_1?m.tz_1[b+3|0]:0)|0,g),q=e.t1(I),A=q??0,j=Math.min(x,A);if(j>0){var R=A-j|0;e.r2(I,R),y=y+j|0}}b=b+4|0}c=new g_(m.lz_1,m.mz_1,g,y)}var L=c;L==null||f.i(L)}return f}function pr(n){this.e10_1=n}s(pr).ha=function(n,r){return this.e10_1(n,r)},s(pr).compare=function(n,r){return this.ha(n,r)},s(pr).h2=function(){return this.e10_1},s(pr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(pr).hashCode=function(){return P1(this.h2())};function N3(n){this.f10_1=n}s(N3).ha=function(n,r){return this.f10_1(n,r)},s(N3).compare=function(n,r){return this.ha(n,r)},s(N3).h2=function(){return this.f10_1},s(N3).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(N3).hashCode=function(){return P1(this.h2())};function mr(n){this.g10_1=n}s(mr).ha=function(n,r){return this.g10_1(n,r)},s(mr).compare=function(n,r){return this.ha(n,r)},s(mr).h2=function(){return this.g10_1},s(mr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(mr).hashCode=function(){return P1(this.h2())};function s5(n){var r=n*1e3;return A0(r)/1e3}function Ap(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function m_(n,r,t,a){for(var e=n.ll_1.ix_1.j();e.k();){var i=e.l(),l=new s3(i,a),u=r.t1(l),v;if(u==null){var f=t.fp(i,a);r.r2(l,f),v=f}else v=u;var _=v;if(_>0){var h=_-1|0;return r.r2(l,h),i}}return Y2(n.ll_1.ix_1)}function qp(n,r){var t=r.cy_1,a=n.cy_1;return b0(t,a)}function Pp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.zx_1.y1_1,l=t.zx_1.y1_1;e=b0(i,l)}return e}}function Mp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.ay_1.eh_1,l=t.ay_1.eh_1;e=b0(i,l)}return e}}function jp(n){return n.jj_1}function Sp(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function O4(){this.ji_1=11}s(O4).h10=function(n){return n.xj_1.equals(R2())?i5():n.jk_1.hl_1.sw_1},s(O4).sq=function(n){return n.jk_1.mx()?n.im(o,o,o,L3(),n.yj_1.equals(Ga())?jn():n.yj_1):n},s(O4).i10=function(n,r,t,a,e){var i=v3.zy(n),l=i.j10(n.ll_1),u=n.hl_1.ul()?n.hl_1.bx(r,t,a,e):new J4(0,0,r,t),v=n.hl_1.ul()&&n.hl_1.sw_1.equals(Ka()),f=v?0:w(r,t)-u.ow()|0,_;if(f>0){var h=i.az(n.ll_1).t1(n.hl_1.xw_1);_=h??0}else _=0;var c=_,d=u.ow()+f|0;return new p_(d<=l&&f<=c,d,l,f,c)},s(O4).k10=function(n,r,t,a,e){var i=r>=t,l=i?t/r:r/t,u=v3.zy(n).j10(n.ll_1),v=n.hl_1.ul()&&n.hl_1.sw_1.equals(Ka()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=q1(A0(_*l),16,1024),c=i?E(_,h):E(h,_),d=c.qb(),g=c.rb();if(!v&&w(d,g)>u)continue n;if(this.i10(n,d,g,a,e).ty_1)return E(d,g)}while(16<=f);return null},s(O4).l10=function(n,r,t,a,e){var i=this.i10(n,r,t,a,e);if(i.ty_1)return null;var l;if(i.wy_1>i.xy_1){var u=W().zk_1.t1(n.hl_1.xw_1),v=u==null?null:u.fh_1,f=v??"that color";l="The border needs "+i.wy_1+" "+f+" pieces, but your sets have "+i.xy_1+"."}else l=""+r+" x "+t+" needs "+i.uy_1+" pieces, but your sets have "+i.vy_1+" usable 1x1 pieces.";return l},s(O4).m10=function(n){return n.mx()?v3.zy(n).az(n.ll_1):null},s(O4).oq=function(n,r){var t=this.sq(r),a=q1(t.uj_1,16,1024),e=q1(t.vj_1,16,1024),i=t.jk_1,l=t.xj_1.equals(R2());if(i.mx()){var u=this.l10(i,a,e,n.ln_1,n.mn_1);if(u!=null){var v=E4.k10(i,a,e,n.ln_1,n.mn_1),f=v==null?null:v.zb_1;throw new Ja(u,f,v==null?null:v.ac_1)}}var _=i.hl_1.ul()?i.hl_1.ax(a,e,n.ln_1,n.mn_1,l):new J4(0,0,a,e),h=new Int32Array(w(n.ln_1,n.mn_1));if(n.on(h,0,n.ln_1,0,0,n.ln_1,n.mn_1),i.nx()){var c=Wt,d=h,g=_.mw_1,k=_.nw_1,p=Math.max(g,k);h=c.vx(d,n.ln_1,n.mn_1,i.ml_1,i.nl_1,p)}for(var m=this.n10(h,n.ln_1,n.mn_1,_.mw_1,_.nw_1,t,l),y=i.hl_1.ul()&&this.h10(t).equals(Ka()),b=y?11:i.hl_1.xw_1,C=i.mx()?Ip(this,m,_,w(a,e)-_.ow()|0,y,t):Vn.rq(i7.o10(m,_.mw_1,_.nw_1,Vn.qq(t),t.ek_1,t.dk_1),_.mw_1,_.nw_1,t),B=0,I=w(a,e),x=new Int32Array(I);B<I;)x[B]=b,B=B+1|0;var q=x,A=0,j=_.nw_1;if(A<j)do{var R=A;A=A+1|0;var L=w(_.lw_1+R|0,a)+_.kw_1|0,T=w(R,_.mw_1),O=w(R+1|0,_.mw_1),M=C;i2(M,q,L,T,O)}while(A<j);var N=i.hl_1.ul()?i.kx(i.hl_1.dx(o,o,o,o,o,o,o,_)):i;return Vn.pq(q,t.im(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,N))},s(O4).n10=function(n,r,t,a,e,i,l){var u=l?a*5/(e*6):a/e,v=r/t,f,_,h,c;v>u?(_=t,f=q1(A0(t*u),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=q1(A0(r/u),1,t),h=0,c=(t-_|0)/2|0);var d=s5(i.gk_1)*255,g=s5(i.hk_1),k=s5(i.ik_1),p=new Int32Array(w(w(a,e),3)),m=0;if(m<e)do{var y=m;m=m+1|0;var b=q1(w(y,_)/e|0,0,_-1|0),C=b+1|0,B=w(y+1|0,_)/e|0,I=Math.max(C,B),x=t2(I,_),q=0;if(q<a)do{var A=q;q=q+1|0;for(var j=q1(w(A,f)/a|0,0,f-1|0),R=j+1|0,L=w(A+1|0,f)/a|0,T=Math.max(R,L),O=t2(T,f),M=new r1(0,0),N=new r1(0,0),G=new r1(0,0),U=0,z=(x-b|0)/6|0,X=Math.max(1,z),K=(O-j|0)/6|0,Z=Math.max(1,K),$=b;$<x;){for(var Y=j;Y<O;){var J=n[(w(c+$|0,r)+h|0)+Y|0],H=M,Q=J>>16&255;M=H2(H,k0(Q));var e1=N,n1=J>>8&255;N=H2(e1,k0(n1));var l1=G,S=J&255;G=H2(l1,k0(S)),U=U+1|0,Y=Y+Z|0}$=$+X|0}var s1=(q4(M)/U-128)*g+128+d,a1=(q4(N)/U-128)*g+128+d,i1=(q4(G)/U-128)*g+128+d,_1=.299*s1+.587*a1+.114*i1;s1=_1+(s1-_1)*k,a1=_1+(a1-_1)*k,i1=_1+(i1-_1)*k;var v1=w(w(y,a)+A|0,3);p[v1]=q1(A0(s1),0,255),p[v1+1|0]=q1(A0(a1),0,255),p[v1+2|0]=q1(A0(i1),0,255)}while(q<a)}while(m<e);return p},s(O4).cn=function(n,r,t,a,e){var i=a.jk_1,l=i.hl_1.ul()&&this.h10(a).equals(Ka());if(!l&&!i.mx()&&e==null)return null;var u=i.hl_1.zw_1,v=u??(i.hl_1.ul()?i.hl_1.bx(r,t,r,t):new J4(0,0,r,t)),f;if(l||e!=null){for(var _=0,h=w(r,t),c=z6(h);_<h;){var d=_,g;l&&!v.pw(d%r|0,d/r|0)?g=!0:g=(e==null?null:e[d])===!0,c[d]=g,_=_+1|0}f=c}else f=null;var k=f;if(!i.mx())return new u5(k,null,null);var p=v3.zy(i),m=w(r,t),y=Array(m),b=X0(),C=0,B=n.length-1|0;if(C<=B)do{var I=C;C=C+1|0;var x;(k==null?null:k[I])!==!0?x=!v.pw(I%r|0,I/r|0):x=!1,x&&(y[I]=m_(i,b,p,n[I]))}while(C<=B);var q=0,A=(t+15|0)/16|0;if(q<A)do{var j=q;q=q+1|0;var R=0,L=(r+15|0)/16|0;if(R<L)do{var T=R;R=R+1|0;var O=w(j,16),M=w(j,16)+16|0,N=Math.min(t,M);if(O<N)do{var G=O;O=O+1|0;var U=w(T,16),z=w(T,16)+16|0,X=Math.min(r,z);if(U<X)do{var K=U;U=U+1|0;var Z=w(G,r)+K|0,$;(k==null?null:k[Z])!==!0?$=y[Z]==null:$=!1,$&&(y[Z]=m_(i,b,p,n[Z]))}while(U<X)}while(O<N)}while(R<L)}while(q<A);return new u5(k,y,p)},s(O4).dl=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.cn(n,r,t,a,e):i.cn.call(this,n,r,t,a,e)},s(O4).en=function(n,r,t){for(var a=n.ll_1,e=h0(O1(t,10),16),i=en(e),l=t.j();l.k();){var u=l.l(),v=E(new s3(u.pg_1,u.qg_1.eh_1),u.rg_1);i.r2(v.zb_1,v.ac_1)}for(var f=i,_=r.dp_1.u1(),h=V(),c=_.j();c.k();){var d=c.l();a.ix_1.r(d.p10_1)&&h.i(d)}for(var g=h,k=f.u1(),p=V(),m=k.j();m.k();){var y=m.l();a.ix_1.r(y.p10_1)&&p.i(y)}for(var b=Qr(U2(g,p)),C=V(),B=b.j();B.k();){var I=B.l(),x=W().zk_1.t1(I.q10_1),q;if(x==null)q=null;else{var A=r.fp(I.p10_1,I.q10_1),j=f.t1(I);q=new l5(I.p10_1,x,A,j??0)}var R=q;R==null||C.i(R)}for(var L=C,T=qp,O=new N3(T),M=Pp(O),N=new N3(M),G=Mp(N),U=new N3(G),z=S0(L,U),X=0,K=t.j();K.k();){var Z=K.l(),$=X;X=$+h0(Z.rg_1-Z.bh_1|0,0)|0}for(var Y=X,J=V(),H=z.j();H.k();){var Q=H.l();Q.cy_1>0&&J.i(Q)}for(var e1=M1(O1(J,10)),n1=J.j();n1.k();){var l1=n1.l(),S=l1.zx_1;e1.i(S)}for(var s1=Qr(e1),a1=V(),i1=z.j();i1.k();){var _1=i1.l();_1.zx_1.equals(jt())&&a1.i(_1)}for(var v1=0,k1=a1.j();k1.k();){var E1=k1.l(),f1=v1,g1=r.ep_1.t1(E1.ay_1.eh_1),B1=g1??0;v1=f1+q1(E1.cy_1-(E1.by_1-B1|0)|0,0,B1)|0}var h1=v1,p1=V();s1.o()>1&&p1.i("This build mixes "+m2(s1,", ",o,o,o,o,jp)+". Their shapes and shine differ, so choose a single stud style for a more even look."),h1>0&&p1.i(""+h1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.kl_1&&p1.i("Spare parts are included. Sets ship only a few of each, and not every set has them."),Y>0&&p1.i(""+Y+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var j1=p1.y3(),d1=0,S1=z.j();S1.k();){var R1=S1.l(),A1=d1;d1=A1+R1.cy_1|0}for(var y1=d1,w1=0,c1=z.j();c1.k();){var L1=c1.l(),Z1=w1;w1=Z1+L1.by_1|0}for(var i0=w1,a0=0,n0=z.j();n0.k();){var V1=n0.l(),c0=a0;a0=c0+V1.dy()|0}for(var F1=a0,e0=0,W1=t.j();W1.k();){var J1=W1.l(),l0=e0;e0=l0+J1.wg_1}for(var u0=e0,s0=0,p0=t.j();p0.k();){var q0=p0.l(),v0=s0;s0=v0+q0.xg_1}for(var z0=s0,y0=0,w0=t.j();w0.k();){var d0=w0.l(),B0=y0;y0=B0+d0.ug_1*d0.bh_1}var C0=y0;return new k_(z,y1,i0,F1,u0,z0,C0,s1,h1,xp(this,n,f),j1)},s(O4).ki=function(n){if(n.xi_1==null)return n;for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,l;if(i<=0)l=null;else{var u=e.ug_1*i,v=e.vg_1*i;l=e.mu(o,o,i,o,o,o,o,u,v,o,o,o,0)}var f=l;f==null||t.i(f)}var _=t;return n.wu(o,o,o,o,o,o,o,o,o,_)};var E4;function aC(){return E4}function Rp(n,r,t,a,e,i,l,u,v,f,_){var h=_.length,c=new Int32Array(w(h,a)),d=0,g=e.length-1|0;if(d<=g)do{var k=d;d=d+1|0;var p=w(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(d<=g);var m=0;if(m<h)do{var y=m;m=m+1|0;var b=1;if(b<a)do{var C=b;b=b+1|0;var B=w(y,a)+C|0;c[B]=c[B]+c[(w(y,a)+C|0)-1|0]|0}while(b<a)}while(m<h);for(var I=0,x=new Int32Array(h);I<h;){var q=I,A=l[q]/25|0;x[q]=Math.max(2,A),I=I+1|0}for(var j=x,R=0,L=r.length,T=new Int32Array(L);R<L;){var O=R;T[O]=w(r[O],16),R=R+1|0}for(var M=T,N=l.slice(),G=new Int32Array(h),U=new Int32Array(e.length),z=0,X=Array(h);z<h;){var K=z;X[K]=xn(W().zk_1,_[K]),z=z+1|0}var Z=X,$=0;if($<a)do{var Y=$;$=$+1|0;var J=0;if(J<t)do{var H=J;J=J+1|0;var Q=w(Y,t)+H|0,e1=q1((M[w(Q,3)]+8|0)>>4,0,255),n1=q1((M[w(Q,3)+1|0]+8|0)>>4,0,255),l1=q1((M[w(Q,3)+2|0]+8|0)>>4,0,255),S=R3(e1,n1,l1),s1=S[0]*32,a1=A0(s1),i1=S[1]*32,_1=A0(i1),v1=S[2]*32,k1=A0(v1),E1=-1,f1=2147483647,g1=-1,B1=2147483647,h1=0;if(h1<h)n:do{var p1=h1;if(h1=h1+1|0,N[p1]<=0)continue n;var j1=a1-u[p1]|0,d1=_1-v[p1]|0,S1=k1-f[p1]|0,R1=((w(j1,j1)+w(d1,d1)|0)+w(S1,S1)|0)+i[p1]|0;R1<B1&&(B1=R1,g1=p1),G[p1]<(c[w(p1,a)+Y|0]+j[p1]|0)&&R1<f1&&(f1=R1,E1=p1)}while(h1<h);var A1=E1>=0?E1:g1;U[Q]=A1,N[A1]=N[A1]-1|0,G[A1]=G[A1]+1|0;var y1=w(w(e1-Z[A1].oh_1|0,16),58)/100|0,w1=w(w(n1-Z[A1].ph_1|0,16),58)/100|0,c1=w(w(l1-Z[A1].qh_1|0,16),58)/100|0;a7(t,a,M,y1,w1,c1,H+1|0,Y,7),a7(t,a,M,y1,w1,c1,H-1|0,Y+1|0,3),a7(t,a,M,y1,w1,c1,H,Y+1|0,5),a7(t,a,M,y1,w1,c1,H+1|0,Y+1|0,1)}while(J<t)}while($<a);return U}function E6(n,r,t,a,e,i,l,u){var v=n[l]-r[u]|0,f=t[l]-a[u]|0,_=e[l]-i[u]|0;return(w(v,v)+w(f,f)|0)+w(_,_)|0}function Tp(n){return function(r){return n[r]}}function Lp(n){return n}function t7(n,r,t,a,e,i,l,u,v){if(!(0<=l&&l<n)||!(0<=u&&u<r))return F;var f=w(w(u,n)+l|0,3);t[f]=q1(t[f]+(w(a,v)/16|0)|0,0,4080),t[f+1|0]=q1(t[f+1|0]+(w(e,v)/16|0)|0,0,4080),t[f+2|0]=q1(t[f+2|0]+(w(i,v)/16|0)|0,0,4080)}function a7(n,r,t,a,e,i,l,u,v){if(!(0<=l&&l<n)||!(0<=u&&u<r))return F;var f=w(w(u,n)+l|0,3);t[f]=q1(t[f]+(w(a,v)/16|0)|0,0,4080),t[f+1|0]=q1(t[f+1|0]+(w(e,v)/16|0)|0,0,4080),t[f+2|0]=q1(t[f+2|0]+(w(i,v)/16|0)|0,0,4080)}function e7(){this.bz_1=32}s(e7).cz=function(n,r,t,a,e,i){var l=w(r,t),u=a.length;if(!(u>0&&Lh(e)>=l)){var v="Not enough pieces";throw m1(t1(v))}var f=new Int32Array(u),_=new Int32Array(u),h=new Int32Array(u),c=0;if(c<u)do{var d=c;c=c+1|0;var g=xn(W().zk_1,a[d]),k=R3(g.oh_1,g.ph_1,g.qh_1),p=k[0]*32;f[d]=A0(p);var m=k[1]*32;_[d]=A0(m);var y=k[2]*32;h[d]=A0(y)}while(c<u);var b=new Int32Array(l),C=new Int32Array(l),B=new Int32Array(l),I=0;if(I<l)do{var x=I;I=I+1|0;var q=R3(n[w(x,3)],n[w(x,3)+1|0],n[w(x,3)+2|0]),A=q[0]*32;b[x]=A0(A);var j=q[1]*32;C[x]=A0(j);var R=q[2]*32;B[x]=A0(R)}while(I<l);var L=new Int32Array(u),T=new Int32Array(l),O=new Int32Array(l),M=new Int32Array(u),N=0;if(N<48)do{var G=N;N=N+1|0,ed(M,0);var U=0;if(U<l)do{var z=U;U=U+1|0;var X=-1,K=2147483647,Z=2147483647,$=0;if($<u)do{var Y=$;$=$+1|0;var J=E6(b,f,C,_,B,h,z,Y)+L[Y]|0;J<K?(Z=K,K=J,X=Y):J<Z&&(Z=J)}while($<u);T[z]=X,O[z]=Z===2147483647?536870911:Z-K|0;var H=X;M[H]=M[H]+1|0}while(U<l);var Q=!1,e1=0;if(e1<u)r:do{var n1=e1;e1=e1+1|0;var l1=M[n1]-e[n1]|0;if(l1<=0)continue r;Q=!0;var S=new Int32Array(M[n1]),s1=0,a1=0;if(a1<l)do{var i1=a1;if(a1=a1+1|0,T[i1]===n1){var _1=s1;s1=_1+1|0,S[_1]=O[i1]}}while(a1<l);ld(S),L[n1]=t2((L[n1]+t2(S[l1-1|0],16777216)|0)+1|0,268435456)}while(e1<u)}while(Q&&N<48);var v1=0;if(v1<u)n:do{var k1=v1;if(v1=v1+1|0,M[k1]<=e[k1])continue n;var E1=A4(0,l),f1=V(),g1=E1.v_1,B1=E1.w_1;if(g1<=B1)do{var h1=g1;g1=g1+1|0,T[h1]===k1&&f1.i(h1)}while(h1!==B1);var p1=f1,j1=Tp(O),d1=S0(p1,Aa([j1,Lp])),S1=d1.j();r:for(;S1.k();){var R1=S1.l();if(M[k1]<=e[k1])break r;var A1=-1,y1=2147483647,w1=0;if(w1<u)do{var c1=w1;if(w1=w1+1|0,c1!==k1&&M[c1]<e[c1]){var L1=E6(b,f,C,_,B,h,R1,c1);L1<y1&&(y1=L1,A1=c1)}}while(w1<u);T[R1]=A1,M[k1]=M[k1]-1|0;var Z1=A1;M[Z1]=M[Z1]+1|0}}while(v1<u);if(i)return Rp(this,n,r,t,T,L,e,f,_,h,a);var i0=0;if(i0<2)do{var a0=i0;i0=i0+1|0;var n0=0;if(n0<l)do{var V1=n0;n0=n0+1|0;var c0=E6(b,f,C,_,B,h,V1,T[V1]),F1=T[V1],e0=c0,W1=0;if(W1<u)do{var J1=W1;if(W1=W1+1|0,M[J1]<e[J1]){var l0=E6(b,f,C,_,B,h,V1,J1);l0<e0&&(e0=l0,F1=J1)}}while(W1<u);if(F1!==T[V1]){var u0=T[V1];M[u0]=M[u0]-1|0;var s0=F1;M[s0]=M[s0]+1|0,T[V1]=F1}}while(n0<l)}while(i0<2);var p0=49734321,q0=w(l,6),v0=0;if(v0<q0)do{var z0=v0;v0=v0+1|0,p0=w(p0,1103515245)+12345|0;var y0=((p0>>>8|0)&1048575)%l|0;p0=w(p0,1103515245)+12345|0;var w0=((p0>>>8|0)&1048575)%l|0,d0=T[y0],B0=T[w0];d0!==B0&&(E6(b,f,C,_,B,h,y0,B0)+E6(b,f,C,_,B,h,w0,d0)|0)<(E6(b,f,C,_,B,h,y0,d0)+E6(b,f,C,_,B,h,w0,B0)|0)&&(T[y0]=B0,T[w0]=d0)}while(v0<q0);return T},s(e7).o10=function(n,r,t,a,e,i){for(var l=a.o(),u=new Int32Array(l),v=new Int32Array(l),f=new Int32Array(l),_=0,h=new Float64Array(l);_<l;){var c=_,d;if(!e.equals(U8()))d=0;else{var g;switch(a.n(c).hh_1.y1_1){case 0:g=0;break;case 1:g=4.8;break;case 2:g=14.5;break;default:yn();break}d=g}h[c]=d,_=_+1|0}var k=h,p=0;if(p<l)do{var m=p;p=p+1|0;var y=R3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),b=y[0]*32;u[m]=A0(b);var C=y[1]*32;v[m]=A0(C);var B=y[2]*32;f[m]=A0(B)}while(p<l);for(var I=0,x=n.length,q=new Int32Array(x);I<x;){var A=I;q[A]=w(n[A],16),I=I+1|0}var j=q,R=new Int32Array(w(r,t)),L=0;if(L<t)do{var T=L;L=L+1|0;var O=0;if(O<r)n:do{var M=O;O=O+1|0;var N=w(T,r)+M|0,G=q1((j[w(N,3)]+8|0)>>4,0,255),U=q1((j[w(N,3)+1|0]+8|0)>>4,0,255),z=q1((j[w(N,3)+2|0]+8|0)>>4,0,255),X=R3(G,U,z),K=X[0]*32,Z=A0(K),$=X[1]*32,Y=A0($),J=X[2]*32,H=A0(J),Q=0,e1=17976931348623157e292,n1=0;if(n1<l)do{var l1=n1;n1=n1+1|0;var S=Z-u[l1]|0,s1=Y-v[l1]|0,a1=H-f[l1]|0,i1=(w(S,S)+w(s1,s1)|0)+w(a1,a1)|0,_1=Math.sqrt(i1)/32+k[l1];_1<e1&&(e1=_1,Q=l1)}while(n1<l);if(R[N]=a.n(Q).eh_1,!i)continue n;var v1=w(w(G-a.n(Q).oh_1|0,16),58)/100|0,k1=w(w(U-a.n(Q).ph_1|0,16),58)/100|0,E1=w(w(z-a.n(Q).qh_1|0,16),58)/100|0;t7(r,t,j,v1,k1,E1,M+1|0,T,7),t7(r,t,j,v1,k1,E1,M-1|0,T+1|0,3),t7(r,t,j,v1,k1,E1,M,T+1|0,5),t7(r,t,j,v1,k1,E1,M+1|0,T+1|0,1)}while(O<r)}while(L<t);return R};var i7;function eC(){return i7}function v5(){}s(v5).r10=function(){return m2(f0([`0 FILE 3811.dat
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
`]),"")};var f5;function iC(){return f5}function l7(n,r,t,a,e,i,l,u){u=u===o?0:u,this.s10_1=n,this.t10_1=r,this.u10_1=t,this.v10_1=a,this.w10_1=e,this.x10_1=i,this.y10_1=l,this.z10_1=u}function y_(n,r,t){this.a11_1=n,this.b11_1=r,this.c11_1=t}function b_(n,r){this.d11_1=n,this.e11_1=r}function E_(n,r,t,a,e,i){this.f11_1=n,this.g11_1=r,this.h11_1=t,this.i11_1=a,this.j11_1=e,this.k11_1=i}function o5(n){var r=n.l11_1,t=ma;return Ae("files",1,t,Hp(),null),r.q1()}function _5(n,r){var t=n.m11_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var l;n:{var u=o5(s2()),v=r.toLowerCase();if(!u.r1(v)){l=null;break n}var f=new yr,_=new B6,h=new yr,c=new B6,d=new yr,g=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=s2(),p=r.toLowerCase();B_(k,p,g,16,f,_,h,c,d,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),y=f.a4(),b=0;b<y.length;){var C=0;if(C<3)do{var B=C;C=C+1|0,y[b+B|0]<m[B]&&(m[B]=y[b+B|0]),y[b+B|0]>m[B+3|0]&&(m[B+3|0]=y[b+B|0])}while(C<3);b=b+3|0}l=new E_(y,_.a4(),h.a4(),c.a4(),d.a4(),m)}var I=l;t.r2(a,I),i=I}else i=e;return i}function B_(n,r,t,a,e,i,l,u,v,f){var _=o5(n).t1(r),h;if(_==null)return F;h=_;var c=h;if(f>12)return F;var d=c.j();n:for(;d.k();){var g=d.l(),k=Yn(g,w4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var y=p;m[y]=dt(k.n(2+y|0)),p=p+1|0}var b=m,C=new Float64Array(12);C[0]=$a(t,b[0],b[1],b[2]),C[1]=Ya(t,b[0],b[1],b[2]),C[2]=Qa(t,b[0],b[1],b[2]);var B=0;if(B<3)do{var I=B;B=B+1|0;var x=0;if(x<3)do{var q=x;x=x+1|0,C[(3+w(I,3)|0)+q|0]=t[3+w(I,3)|0]*b[3+q|0]+t[(3+w(I,3)|0)+1|0]*b[6+q|0]+t[(3+w(I,3)|0)+2|0]*b[9+q|0]}while(x<3)}while(B<3);B_(n,m2(k.o1(14,k.o())," "),C,c5(a,k.n(1)),e,i,l,u,v,f+1|0);break;case"2":if(k.o()<8)continue n;for(var A=0,j=new Float64Array(6);A<6;){var R=A;j[R]=dt(k.n(2+R|0)),A=A+1|0}var L=j;l.x11($a(t,L[0],L[1],L[2])),l.x11(Ya(t,L[0],L[1],L[2])),l.x11(Qa(t,L[0],L[1],L[2])),l.x11($a(t,L[3],L[4],L[5])),l.x11(Ya(t,L[3],L[4],L[5])),l.x11(Qa(t,L[3],L[4],L[5])),u.y11(c5(a,k.n(1)));break;case"3":case"4":var T=k.n(0)==="3"?3:4;if(k.o()<(2+w(T,3)|0))continue n;for(var O=0,M=w(T,3),N=new Float64Array(M);O<M;){var G=O;N[G]=dt(k.n(2+G|0)),O=O+1|0}var U=N,z=c5(a,k.n(1)),X=0,K=T-2|0;if(X<K)do{var Z=X;X=X+1|0;for(var $=new Int32Array([0,Z+1|0,Z+2|0]),Y=0,J=$.length;Y<J;){var H=$[Y];Y=Y+1|0,e.x11($a(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0])),e.x11(Ya(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0])),e.x11(Qa(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0]))}}while(X<K);var Q=0,e1=T-2|0;if(Q<e1)do{var n1=Q;Q=Q+1|0,i.y11(z)}while(Q<e1);break;case"5":if(k.o()<14)continue n;for(var l1=0,S=new Float64Array(12);l1<12;){var s1=l1;S[s1]=dt(k.n(2+s1|0)),l1=l1+1|0}var a1=S,i1=0;if(i1<4)do{var _1=i1;i1=i1+1|0,v.x11($a(t,a1[w(_1,3)],a1[w(_1,3)+1|0],a1[w(_1,3)+2|0])),v.x11(Ya(t,a1[w(_1,3)],a1[w(_1,3)+1|0],a1[w(_1,3)+2|0])),v.x11(Qa(t,a1[w(_1,3)],a1[w(_1,3)+1|0],a1[w(_1,3)+2|0]))}while(i1<4);break}}}function Fp(n,r,t){return Op(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function Op(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((w(t,3)+255|0)/4|0)<<16|((w(a,3)+255|0)/4|0)<<8|((w(e,3)+255|0)/4|0)}function Dp(n,r,t,a,e,i,l){var u=r[1]-r[0],v=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],d=v*c-f*h,g=f*_-u*c,k=u*h-v*_,p=d*d+g*g+k*k,m=Math.sqrt(p);if(m===0)return 6;d=d/m,g=g/m,k=k/m;var y=-.48*e+.36*i,b=-.8*l,C=(-.48*i-.36*e)*l,B=d*y+g*b+k*C;B<0&&(B=-B);var I=N1(B*8+.5);return I>8?8:I}function Np(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,l=(r>>8&255)*e,u=(r&255)*e;return a&&(i=i*.42+255*.58,l=l*.42+255*.58,u=u*.42+255*.58),h5(n,i)<<16|h5(n,l)<<8|h5(n,u)}function h5(n,r){var t=N1(r+.5);return t<0?0:t>255?255:t}function zp(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function Gp(n,r,t,a,e,i,l,u,v,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return F;var c=r[0],d=r[1],g=r[2],k=Math.min(c,d,g),p=N1(k),m=r[0],y=r[1],b=r[2],C=Math.max(m,y,b),B=N1(C)+1|0,I=t[0],x=t[1],q=t[2],A=Math.min(I,x,q),j=N1(A),R=t[0],L=t[1],T=t[2],O=Math.max(R,L,T),M=N1(O)+1|0;p<0&&(p=0),j<0&&(j=0),B>(e-1|0)&&(B=e-1|0),M>(i-1|0)&&(M=i-1|0);var N=j,G=M;if(N<=G)do{var U=N;N=N+1|0;var z=U+.5,X=p,K=B;if(X<=K)n:do{var Z=X;X=X+1|0;var $=Z+.5,Y=(r[2]-r[1])*(z-t[1])-(t[2]-t[1])*($-r[1]),J=(r[0]-r[2])*(z-t[2])-(t[0]-t[2])*($-r[2]),H=(r[1]-r[0])*(z-t[0])-(t[1]-t[0])*($-r[0]);if(h<0&&(Y=-Y,J=-J,H=-H),Y<0||J<0||H<0)continue n;var Q=Y+J+H;if(Q===0)continue n;var e1=(Y*a[0]+J*a[1]+H*a[2])/Q,n1=w(U,e)+Z|0;e1<l[n1]&&(l[n1]=e1,u[n1]=f,v[n1]=_)}while(Z!==K)}while(U!==G)}function C_(n,r,t,a,e,i,l,u,v,f,_,h){var c=e-r,d=Math.abs(c),g=i-t,k=Math.abs(g),p=Math.max(d,k),m=N1(p*2)+1|0,y=0;if(y<=m)n:do{var b=y;y=y+1|0;var C=b/m,B=N1(r+(e-r)*C),I=N1(t+(i-t)*C);if(B<0||I<0||B>=u||I>=v)continue n;var x=a+(l-a)*C,q=w(I,u)+B|0;x<=f[q]+1.5&&(_[q]=h)}while(b!==m)}function Wp(n,r,t,a){var e=X0(),i=new B6,l=new Int8Array(r.length),u=0,v=r.length-1|0;if(u<=v)do{var f=u;u=u+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.w11_1>=256)_=Up(n,_,i),h=U0(e.t1(_));else{h=i.w11_1;var c=_,d=h;e.r2(c,d),i.y11(_)}l[f]=l4(h)}while(u<=v);return new ie(t,a,i.a4(),l)}function Up(n,r,t){var a=t.n(0),e=2147483647,i=0,l=t.w11_1;if(i<l)do{var u=i;i=i+1|0;var v=t.n(u),f=(v>>16&255)-(r>>16&255)|0,_=(v>>8&255)-(r>>8&255)|0,h=(v&255)-(r&255)|0,c=(w(f,f)+w(_,_)|0)+w(h,h)|0;c<e&&(e=c,a=v)}while(i<l);return a}function yr(){this.t11_1=new Float64Array(256),this.u11_1=0}s(yr).x11=function(n){this.u11_1===this.t11_1.length&&(this.t11_1=Ql(this.t11_1,w(this.u11_1,2)));var r=this.t11_1,t=this.u11_1;this.u11_1=t+1|0,r[t]=n},s(yr).a4=function(){return Ql(this.t11_1,this.u11_1)};function B6(){this.v11_1=new Int32Array(64),this.w11_1=0}s(B6).y11=function(n){this.w11_1===this.v11_1.length&&(this.v11_1=ca(this.v11_1,w(this.w11_1,2)));var r=this.v11_1,t=this.w11_1;this.w11_1=t+1|0,r[t]=n},s(B6).n=function(n){return this.v11_1[n]},s(B6).a4=function(){return ca(this.v11_1,this.w11_1)};function Xp(){for(var n=X0(),r="",t=V(),a=Yn(f5.r10(),w4([10])).j();a.k();){var e=a.l();if(Kn(e,"0 FILE ")){var i=r;if(C1(i)>0){var l=r,u=t;n.r2(l,u)}var v=Ze(e,7);r=t1(o4(E2(v)?v:o1())),t=V()}else b8(e)||t.i(e)}var f=r;if(C1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function Hp(){return _a(function(n){return o5(n)},1,0,0)}function $a(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function Ya(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function Qa(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function c5(n,r){var t=H0(r),a=t??16;return a===16?n:a}function z3(n,r,t,a,e){return a*n+e*r*t}function G3(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function C6(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function I_(n,r,t,a,e,i,l,u,v,f){var _=z3(e,i,l,u,f),h=G3(i,l,e,u,v,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function x_(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function Kp(n,r,t,a,e,i,l){return function(u,v,f){return I_(n,r,t,a,e,i,l,u,v,f),F}}function Jp(n,r,t,a,e,i,l,u){return function(v,f,_){return I_(r,t,a,e,i,l,u,n.u10_1+n.x10_1[0]*v+n.x10_1[1]*f+n.x10_1[2]*_,n.v10_1+n.x10_1[3]*v+n.x10_1[4]*f+n.x10_1[5]*_,n.w10_1+n.x10_1[6]*v+n.x10_1[7]*f+n.x10_1[8]*_),F}}function Ut(){d5=this;var n=this;n.l11_1=Ue(Xp),this.m11_1=X0(),this.n11_1=.8,this.o11_1=.6,this.p11_1=.8,this.q11_1=.6,this.r11_1=16777215,this.s11_1=14722342}s(Ut).z11=function(n,r,t,a,e,i){var l=a?-1:1,u=.8,v=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)x_(e,Kp(f,_,h,c,u,l,v));else{var d=n.j();n:for(;d.k();){var g=d.l(),k=_5(this,g.s10_1),p;if(k==null)continue n;p=k;var m=p;x_(m.k11_1,Jp(g,f,_,h,c,u,l,v))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var y=12,b=r-y*2,C=_._v-f._v,B=b/Math.max(C,1),I=t-y*2,x=c._v-h._v,q=I/Math.max(x,1),A=Math.min(B,q),j=(r-(_._v-f._v)*A)/2-f._v*A,R=(t-(c._v-h._v)*A)/2-h._v*A,L=w(r,t),T=0,O=new Float64Array(L);T<L;)O[T]=17976931348623157e292,T=T+1|0;for(var M=O,N=0,G=new Int32Array(L);N<L;)G[N]=16777215,N=N+1|0;for(var U=G,z=0,X=new Int32Array(L);z<L;)X[z]=-1,z=z+1|0;for(var K=X,Z=new Float64Array(3),$=new Float64Array(3),Y=new Float64Array(3),J=new Float64Array(3),H=new Float64Array(3),Q=new Float64Array(3),e1=V(),n1=0,l1=n.j();l1.k();){var S=l1.l(),s1=n1;n1=s1+1|0;var a1=R0(s1);n:{var i1=_5(s2(),S.s10_1),_1;if(i1==null)break n;_1=i1;for(var v1=_1,k1=S.y10_1===0||S.y10_1===2,E1=v1.f11_1,f1=0,g1=0;f1<E1.length;){var B1=0;if(B1<3)do{var h1=B1;B1=B1+1|0;var p1=E1[f1+w(h1,3)|0],j1=E1[(f1+w(h1,3)|0)+1|0],d1=E1[(f1+w(h1,3)|0)+2|0];J[h1]=S.u10_1+S.x10_1[0]*p1+S.x10_1[1]*j1+S.x10_1[2]*d1,H[h1]=S.v10_1+S.x10_1[3]*p1+S.x10_1[4]*j1+S.x10_1[5]*d1,Q[h1]=S.w10_1+S.x10_1[6]*p1+S.x10_1[7]*j1+S.x10_1[8]*d1,Z[h1]=z3(u,l,v,J[h1],Q[h1])*A+j,$[h1]=G3(l,v,u,J[h1],H[h1],Q[h1])*A+R,Y[h1]=C6(v,l,u,J[h1],H[h1],Q[h1])}while(B1<3);var S1=v1.g11_1[g1],R1=Fp(s2(),S1,S.t10_1),A1=Dp(s2(),J,H,Q,u,v,l);Gp(s2(),Z,$,Y,r,t,M,U,K,Np(s2(),R1,A1,k1),a1),f1=f1+9|0,g1=g1+1|0}var y1=zp(s2(),S.t10_1,k1),w1=v1.h11_1;for(f1=0;f1<w1.length;){s2();var c1=w1[f1],L1=w1[f1+1|0],Z1=w1[f1+2|0],i0=S.u10_1+S.x10_1[0]*c1+S.x10_1[1]*L1+S.x10_1[2]*Z1,a0=S.v10_1+S.x10_1[3]*c1+S.x10_1[4]*L1+S.x10_1[5]*Z1,n0=S.w10_1+S.x10_1[6]*c1+S.x10_1[7]*L1+S.x10_1[8]*Z1,V1=z3(u,l,v,i0,n0)*A+j,c0=G3(l,v,u,i0,a0,n0)*A+R,F1=C6(v,l,u,i0,a0,n0),e0=new u2(V1,c0,F1),W1=e0.qb(),J1=e0.rb(),l0=e0.tf();s2();var u0=w1[f1+3|0],s0=w1[f1+4|0],p0=w1[f1+5|0],q0=S.u10_1+S.x10_1[0]*u0+S.x10_1[1]*s0+S.x10_1[2]*p0,v0=S.v10_1+S.x10_1[3]*u0+S.x10_1[4]*s0+S.x10_1[5]*p0,z0=S.w10_1+S.x10_1[6]*u0+S.x10_1[7]*s0+S.x10_1[8]*p0,y0=z3(u,l,v,q0,z0)*A+j,w0=G3(l,v,u,q0,v0,z0)*A+R,d0=C6(v,l,u,q0,v0,z0),B0=new u2(y0,w0,d0),C0=B0.qb(),r2=B0.rb(),x2=B0.tf();C_(s2(),W1,J1,l0,C0,r2,x2,r,t,M,U,y1),f1=f1+6|0}var _0=v1.j11_1;for(f1=0;f1<_0.length;){s2();var P0=_0[f1],G0=_0[f1+1|0],Q0=_0[f1+2|0],K0=S.u10_1+S.x10_1[0]*P0+S.x10_1[1]*G0+S.x10_1[2]*Q0,Z0=S.v10_1+S.x10_1[3]*P0+S.x10_1[4]*G0+S.x10_1[5]*Q0,L0=S.w10_1+S.x10_1[6]*P0+S.x10_1[7]*G0+S.x10_1[8]*Q0,v2=z3(u,l,v,K0,L0)*A+j,A2=G3(l,v,u,K0,Z0,L0)*A+R,r4=C6(v,l,u,K0,Z0,L0),F0=new u2(v2,A2,r4);s2();var f2=_0[f1+3|0],o2=_0[f1+4|0],q2=_0[f1+5|0],J0=S.u10_1+S.x10_1[0]*f2+S.x10_1[1]*o2+S.x10_1[2]*q2,z2=S.v10_1+S.x10_1[3]*f2+S.x10_1[4]*o2+S.x10_1[5]*q2,G2=S.w10_1+S.x10_1[6]*f2+S.x10_1[7]*o2+S.x10_1[8]*q2,P2=z3(u,l,v,J0,G2)*A+j,_2=G3(l,v,u,J0,z2,G2)*A+R,M2=C6(v,l,u,J0,z2,G2),h2=new u2(P2,_2,M2);s2();var t4=_0[f1+6|0],p2=_0[f1+7|0],$2=_0[f1+8|0],$0=S.u10_1+S.x10_1[0]*t4+S.x10_1[1]*p2+S.x10_1[2]*$2,W2=S.v10_1+S.x10_1[3]*t4+S.x10_1[4]*p2+S.x10_1[5]*$2,L2=S.w10_1+S.x10_1[6]*t4+S.x10_1[7]*p2+S.x10_1[8]*$2,Q4=z3(u,l,v,$0,L2)*A+j,dn=G3(l,v,u,$0,W2,L2)*A+R,wn=C6(v,l,u,$0,W2,L2),Z4=new u2(Q4,dn,wn);s2();var z4=_0[f1+9|0],I4=_0[f1+10|0],d4=_0[f1+11|0],G4=S.u10_1+S.x10_1[0]*z4+S.x10_1[1]*I4+S.x10_1[2]*d4,F2=S.v10_1+S.x10_1[3]*z4+S.x10_1[4]*I4+S.x10_1[5]*d4,x4=S.w10_1+S.x10_1[6]*z4+S.x10_1[7]*I4+S.x10_1[8]*d4,Ur=z3(u,l,v,G4,x4)*A+j,ra=G3(l,v,u,G4,F2,x4)*A+R,Xr=C6(v,l,u,G4,F2,x4),L6=new u2(Ur,ra,Xr),V3=(h2.qf_1-F0.qf_1)*(Z4.rf_1-F0.rf_1)-(h2.rf_1-F0.rf_1)*(Z4.qf_1-F0.qf_1),Hr=(h2.qf_1-F0.qf_1)*(L6.rf_1-F0.rf_1)-(h2.rf_1-F0.rf_1)*(L6.qf_1-F0.qf_1);V3*Hr>0&&C_(s2(),F0.qf_1,F0.rf_1,F0.sf_1,h2.qf_1,h2.rf_1,h2.sf_1,r,t,M,U,y1),f1=f1+12|0}if(i&&S.y10_1===1&&S.z10_1>0){var _3=v1.k11_1,Tn=(_3[0]+_3[3])/2,n6=_3[1],Ln=(_3[2]+_3[5])/2;s2();var gn=S.u10_1+S.x10_1[0]*Tn+S.x10_1[1]*n6+S.x10_1[2]*Ln,Fn=S.v10_1+S.x10_1[3]*Tn+S.x10_1[4]*n6+S.x10_1[5]*Ln,h3=S.w10_1+S.x10_1[6]*Tn+S.x10_1[7]*n6+S.x10_1[8]*Ln,ta=z3(u,l,v,gn,h3)*A+j,pe=G3(l,v,u,gn,Fn,h3)*A+R,aa=C6(v,l,u,gn,Fn,h3),Kr=new u2(ta,pe,aa),r6=Kr.qb(),Jr=Kr.rb();r6>6&&Jr>6&&r6<(r-6|0)&&Jr<(t-6|0)&&e1.i(new y_(r6/r,Jr/t,S.z10_1))}}}var me=z6(L),F6=0;if(F6<t)do{var ea=F6;F6=F6+1|0;var ia=0;if(ia<r)n:do{var y7=ia;ia=ia+1|0;var $r=w(ea,r)+y7|0,Yr=K[$r];if(Yr<0||n.n(Yr).y10_1!==1)continue n;var la=!1;(y7===0||K[$r-1|0]!==Yr||y7===(r-1|0)||K[$r+1|0]!==Yr||ea===0||K[$r-r|0]!==Yr||ea===(t-1|0)||K[$r+r|0]!==Yr)&&(la=!0),la&&(me[$r]=!0)}while(ia<r)}while(F6<t);var ua=0;if(ua<L)do{var On=ua;if(ua=ua+1|0,me[On]){U[On]=14722342;var Ah=On%r|0;(Ah+1|0)<r&&K[On+1|0]!==K[On]&&(U[On+1|0]=14722342),(On+r|0)<L&&K[On+r|0]!==K[On]&&(U[On+r|0]=14722342)}}while(ua<L);return new b_(Wp(this,U,r,t),e1)},s(Ut).a12=function(n,r,t,a,e,i,l){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,l===o?this.z11(n,r,t,a,e,i):l.z11.call(this,n,r,t,a,e,i)},s(Ut).b12=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=_5(this,a.s10_1),i;if(e==null)continue n;i=e;var l=i,u=0;if(u<8)do{var v=u;u=u+1|0;var f=(v&1)===0?l.k11_1[0]:l.k11_1[3],_=(v&2)===0?l.k11_1[1]:l.k11_1[4],h=(v&4)===0?l.k11_1[2]:l.k11_1[5],c=a.u10_1+a.x10_1[0]*f+a.x10_1[1]*_+a.x10_1[2]*h,d=a.v10_1+a.x10_1[3]*f+a.x10_1[4]*_+a.x10_1[5]*h,g=a.w10_1+a.x10_1[6]*f+a.x10_1[7]*_+a.x10_1[8]*h;c<r[0]&&(r[0]=c),d<r[1]&&(r[1]=d),g<r[2]&&(r[2]=g),c>r[3]&&(r[3]=c),d>r[4]&&(r[4]=d),g>r[5]&&(r[5]=g)}while(u<8)}return r},s(Ut).c12=function(n,r,t){for(var a=this.b12(n),e=t?-1:1,i=.8,l=.6,u=a[0],v=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var d=_[h];h=h+1|0;for(var g=new Float64Array([a[2],a[5]]),k=0,p=g.length;k<p;){var m=g[k];k=k+1|0;var y=-(-d*l+m*e*i)*.6;y>f&&(f=y,u=d,v=m)}}var b=r*20,C=u===a[0]?a[0]:a[3]-b,B=v===a[2]?a[2]:a[5]-b;return new Float64Array([C,a[1],B,C+b,a[4],B+b])};var d5;function s2(){return d5==null&&new Ut,d5}function u7(){w5=this;var n=this;n.d12_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.e12_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.f12_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.g12_1=[this.d12_1,this.e12_1,e,i]}s(u7).h12=function(n,r,t,a,e,i){var l=W().zk_1.t1(n.to_1),u;l==null?u=null:u=l.oh_1<<16|l.ph_1<<8|l.qh_1;var v=u,f=v??1780276,_=Q1.n12(n.so_1);if(n.ap_1>=0)return new l7(_,f,w((w(2,n.uo_1)+1|0)-r|0,10),n.yo_1,w(t-(w(2,n.vo_1)+1|0)|0,10),this.g12_1[n.ap_1],a,e);var h=i?0:w(t-(w(2,n.vo_1)+n.xo_1|0)|0,10);return new l7(_,f,w((w(2,n.uo_1)+n.wo_1|0)-r|0,10),n.yo_1,h,n.cp_1?this.f12_1:n.bp_1||n.xo_1>n.wo_1?this.e12_1:this.d12_1,a,e)},s(u7).o12=function(n,r,t,a){var e=n.length>4?n[4]:86,i=W().zk_1.t1(e),l;i==null?l=null:l=i.oh_1<<16|i.ph_1<<8|i.qh_1;var u=l,v=u??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var d=n[0];d<(n[0]+n[2]|0);)h.i(new l7(_,v,w(w(2,d+(f/2|0)|0)-r|0,10),8,w(t-w(2,c+(f/2|0)|0)|0,10),this.d12_1,a)),d=d+f|0;c=c+f|0}return h};var w5;function W3(){return w5==null&&new u7,w5}function j0(n,r){var t=A0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+vn(i.toString(),2,48)}function Za(n,r,t){n.q12_1.s6(g5(n,r,16)).t6(32).s6(g5(n,r,8)).t6(32).s6(g5(n,r,0)).t6(32).s6(t).t6(10)}function g5(n,r,t){return j0(n,(r>>t&255)/255)}function s7(n,r,t,a,e,i,l){n.q12_1.s6(j0(n,r)).t6(32).s6(j0(n,t)).t6(32).s6(j0(n,a)).t6(32).s6(j0(n,e)).t6(32).s6(j0(n,i)).t6(32).s6(j0(n,l)).s6(" c ")}function cn(n){this.p12_1=n,this.q12_1=_6(16384),this.r12_1=V()}s(cn).s12=function(n,r,t,a,e){var i=this.r12_1,l;n:{for(var u=0,v=i.j();v.k();){var f=v.l();if(f===n){l=u;break n}u=u+1|0}l=-1}var _=l;_<0&&(this.r12_1.i(n),_=this.r12_1.o()-1|0),this.t12("P"+(_+1|0),r,t,a,e)},s(cn).u12=function(n,r,t,a,e){Za(this,e,"rg"),this.q12_1.s6(j0(this,n)).t6(32).s6(j0(this,this.p12_1-r-a)).t6(32).s6(j0(this,t)).t6(32).s6(j0(this,a)).s6(` re f
`)},s(cn).v12=function(n,r,t,a,e,i){Za(this,e,"RG"),this.q12_1.s6(j0(this,i)).s6(" w ").s6(j0(this,n)).t6(32).s6(j0(this,this.p12_1-r-a)).t6(32).s6(j0(this,t)).t6(32).s6(j0(this,a)).s6(` re S
`)},s(cn).w12=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.v12(n,r,t,a,e,i),u=F):u=l.v12.call(this,n,r,t,a,e,i),u},s(cn).x12=function(n,r,t,a,e,i){Za(this,e,"RG"),this.q12_1.s6(j0(this,i)).s6(" w ").s6(j0(this,n)).t6(32).s6(j0(this,this.p12_1-r)).s6(" m ").s6(j0(this,t)).t6(32).s6(j0(this,this.p12_1-a)).s6(` l S
`)},s(cn).y12=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.x12(n,r,t,a,e,i),u=F):u=l.x12.call(this,n,r,t,a,e,i),u},s(cn).z12=function(n,r,t,a){var e=t*.5523,i=this.p12_1-r;Za(this,a,"rg"),this.q12_1.s6(j0(this,n+t)).t6(32).s6(j0(this,i)).s6(" m "),s7(this,n+t,i+e,n+e,i+t,n,i+t),s7(this,n-e,i+t,n-t,i+e,n-t,i),s7(this,n-t,i-e,n-e,i-t,n,i-t),s7(this,n+e,i-t,n+t,i-e,n+t,i),this.q12_1.s6(`h f
`)},s(cn).a13=function(n,r,t,a,e,i,l,u){var v=t;if(u>0&&Xt().c13(v,a,i)>u){n:for(;;){var f,_=v;if(C1(_)>0?f=Xt().c13(v+"...",a,i)>u:f=!1,!f)break n;v=_c(v,1)}var h=v;v=t1(Jg(E2(h)?h:o1()))+"..."}var c=l?n-Xt().c13(v,a,i)/2:n;Za(this,e,"rg"),this.q12_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(j0(this,a)).s6(" Tf ").s6(j0(this,c)).t6(32).s6(j0(this,this.p12_1-r)).s6(" Td <").s6(Xt().d13(v)).s6(`> Tj ET
`)},s(cn).e13=function(n,r,t,a,e,i,l,u,v){e=e===o?1119e3:e,i=i===o?!1:i,l=l===o?!1:l,u=u===o?0:u;var f;return v===o?(this.a13(n,r,t,a,e,i,l,u),f=F):f=v.a13.call(this,n,r,t,a,e,i,l,u),f},s(cn).t12=function(n,r,t,a,e){this.q12_1.s6("q ").s6(j0(this,a)).s6(" 0 0 ").s6(j0(this,e)).t6(32).s6(j0(this,r)).t6(32).s6(j0(this,this.p12_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function v7(){k5=this;var n=this;n.b13_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}s(v7).c13=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var l=I1(n,e);e=e+1|0;var u=a,v=this.b13_1,f=j2(l)-32|0,_;0<=f&&f<=(v.length-1|0)?_=v[f]:_=600,a=u+_|0}return a/1e3*r*(t?1.07:1)},s(v7).d13=function(n){for(var r=w(n.length,2),t=_6(r),a=0,e=n.length;a<e;){var i=I1(n,a);a=a+1|0;var l,u,v=j2(i);if(32<=v&&v<=126)u=!0;else{var f=j2(i);u=160<=f?f<=255:!1}u?l=j2(i):i===8211?l=150:i===8212?l=151:i===8226?l=149:l=63;var _=l;t.s6(vn(Y6(_,16),2,48))}return t.toString()};var k5;function Xt(){return k5==null&&new v7,k5}function br(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function p5(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function Va(n,r){var t=A0(r*100);return"$"+(t/100|0)+"."+vn((t%100|0).toString(),2,48)}function f7(n){this.f13_1=n,this.g13_1=V()}s(f7).h13=function(){var n=new cn(792);return this.g13_1.i(n),n};function $p(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function Ht(){this.i13_1=X0()}s(Ht).j13=function(n,r){var t=this.i13_1,a=E(n,r),e=t.t1(a),i;if(e==null){var l=new x0(n,r,0,0,n.mj_1,n.nj_1,0,0),u=s2().a12(K2(W3().h12(l,n.mj_1,n.nj_1,3,0,!1)),180,130).d11_1;t.r2(a,u),i=u}else i=e;return i};function A_(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return o0();var e=a,i=Nn(A4(0,t),e),l=V(),u=i.v_1,v=i.w_1,f=i.x_1;if(f>0&&u<=v||f<0&&v<=u)do{var _=u;u=u+f|0;var h=_,c=Nn(A4(0,r),e),d=M1(O1(c,10)),g=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&g<=k||p<0&&k<=g)do{var m=g;g=g+p|0;var y=m,b=new Int32Array([y,h,e,e,86]);d.i(b)}while(m!==k);var C=d;H4(l,C)}while(_!==v);return l}function m5(n,r,t,a,e,i){i=i===o?7.5:i,r.z12(t,a,i+1.2,16777215),r.z12(t,a,i,1976635),r.e13(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function q_(n,r,t,a,e,i,l,u,v,f,_,h,c,d){_=_===o?null:_,c=c===o?!1:c,d=d===o?new Ht:d;for(var g=V(),k=t.j();k.k();){var p=k.l();p.zo_1===a&&g.i(p)}for(var m=g,y=M1(O1(m,10)),b=m.j();b.k();){var C=b.l(),B=C.yo_1;y.i(B)}var I=t6(y),x=a===4?O6(I):Xh(I),q;if(e)q=K2(m);else{for(var A=M1(O1(x,10)),j=x.j();j.k();){for(var R=j.l(),L=V(),T=m.j();T.k();){var O=T.l();O.yo_1===R&&L.i(O)}A.i(L)}q=A}for(var M=q,N=V(),G=t.j();G.k();){var U=G.l();U.zo_1<a&&N.i(U)}var z=x7(N),X=_??0,K;if(c){var Z;n:{var $;if(D(t,U1)?$=t.m():$=!1,$){Z=!1;break n}for(var Y=t.j();Y.k();){var J=Y.l();if(J.zo_1===1&&J.yo_1===0){Z=!0;break n}}Z=!1}K=Z}else K=!1;var H=K,Q=u.m()&&H?A_(n,i,l):u,e1;if(H&&a===1&&_!=null?e1=!Q.m():e1=!1,e1){var n1=r.h13();n1.e13(40,52,"Step "+X+": Lay the baseplates on the back ring",17,o,!0,o,532),n1.e13(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var l1=M1(O1(z,10)),S=z.j();S.k();){var s1=S.l(),a1=W3().h12(s1,i,l,0,0,!1);l1.i(a1)}for(var i1=l1,_1=V(),v1=Q.j();v1.k();){var k1=v1.l(),E1=W3().o12(k1,i,l,1);H4(_1,E1)}for(var f1=U2(i1,_1),g1=M0(),B1=Q.j();B1.k();){var h1=B1.l(),p1=h1[2]===48?"48 x 48 baseplate":h1[2]===32?"32 x 32 baseplate":"16 x 16 plate",j1=g1.t1(p1),d1=(j1??0)+1|0;g1.r2(p1,d1)}var S1=g1.w1();n1.e13(40,96,m2(S1,"   ",o,o,o,o,im),11,o,!0),P_(n,n1,f1,112,!1,null),n1.e13(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),X=X+1|0}for(var R1=0,A1=M.j();A1.k();){var y1=A1.l(),w1=R1;R1=w1+1|0;var c1=R0(w1),L1=r.h13(),Z1=v;if(_!=null&&(Z1=Ve(v,"Step "+_,"Step "+X)),M.o()>1){var i0=Z1;Z1=i0+(a===2?" (course "+(c1+1|0)+" of "+M.o()+")":a===3?"":" (part "+(c1+1|0)+" of "+M.o()+")")}L1.e13(40,52,Z1,17,o,!0,o,532);var a0=f;M.o()>1&&c1>0&&a===2&&(a0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),L1.e13(40,70,a0,9.5,4937059,o,o,532);var n0=y5($4,y1);if(e){var V1=14*((n0.o()+1|0)/2|0)+40,c0=S_($4,L1,t,y1,z,i,l,u,40,96,532,696-V1-60,h),F1=c0+24;L1.e13(40,F1,"Parts for this step",10.5,o,!0),F1=F1+16;for(var e0=0,W1=n0.j();W1.k();){var J1=W1.l(),l0=e0;e0=l0+1|0;var u0=R0(l0),s0=40+(u0%2|0)*(532/2),p0=F1+w(u0/2|0,14),q0=h.t1(E(J1.k13_1,J1.l13_1.eh_1));L1.e13(s0,p0,""+(q0??0),9.5,o,!0),L1.u12(s0+20,p0-9,15,11,br($4,J1.l13_1)),L1.w12(s0+20,p0-9,15,11,13751771),L1.e13(s0+40,p0,"x"+J1.m13_1+"  "+J1.k13_1.jj_1+" "+J1.k13_1.kj_1+", "+w2().rr(J1.l13_1),8.5,o,o,o,532/2-46)}L1.e13(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059)}else{var v0=6,z0=532/v0,y0=((n0.o()+v0|0)-1|0)/v0|0,w0=84,d0=y0*70+8;L1.u12(40,w0,532,d0,15987958);for(var B0=0,C0=n0.j();C0.k();){var r2=C0.l(),x2=B0;B0=x2+1|0;var _0=R0(x2),P0=40+(_0%v0|0)*z0,G0=w0+6+(_0/v0|0)*70;L1.s12(d.j13(r2.k13_1,r2.l13_1.eh_1),P0+(z0-66)/2,G0,66,48);var Q0=$4,K0=P0+12,Z0=G0+9,L0=h.t1(E(r2.k13_1,r2.l13_1.eh_1));m5(Q0,L1,K0,Z0,L0??0),L1.e13(P0+z0/2,G0+62,""+r2.m13_1+"x",11,o,!0,!0)}var v2;if(a===4)v2=!0;else{var A2;!c&&a<=1?A2=!u.m():A2=!1,v2=A2}var r4=v2,F0=H?a>=1:!0,f2;if(F0){for(var o2=V(),q2=Q.j();q2.k();){var J0=q2.l(),z2=W3().o12(J0,i,l,2);H4(o2,z2)}f2=o2}else f2=o0();for(var G2=f2,P2=M1(O1(z,10)),_2=z.j();_2.k();){var M2=_2.l(),h2=W3().h12(M2,i,l,0,0,!1);P2.i(h2)}for(var t4=U2(G2,P2),p2=M1(O1(y1,10)),$2=y1.j();$2.k();){var $0=$2.l(),W2=W3(),L2=h.t1(E($0.so_1,$0.to_1)),Q4=W2.h12($0,i,l,1,L2??0,!1);p2.i(Q4)}for(var dn=U2(t4,p2),wn=$4,Z4=w0+d0+10,z4=M1(O1(y1,10)),I4=y1.j();I4.k();){var d4=I4.l(),G4=W3().h12(d4,i,l,1,0,!1);z4.i(G4)}P_(wn,L1,dn,Z4,r4,z4),L1.e13(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059)}H4(z,y1),X=X+1|0}return X}function P_(n,r,t,a,e,i){var l=736-a,u=l*.52,v=l-u-8,f=532,_=s2().a12(t,N1(f*2.4),N1(u*2.4),e);r.s12(_.d11_1,40,a,f,u);var h;if(i==null)h=null;else{var c=s2().b12(i),d;c[3]-c[0]<=400&&c[5]-c[2]<=400?d=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):d=null,h=d}var g=h,k=g??s2().c12(t,8,e),p=a+u+8,m=s2().z11(t,N1(f*2),N1(v*2),e,k,!0);r.w12(40,p,f,v,13751771),r.s12(m.d11_1,40,p,f,v);for(var y=m.e11_1.j();y.k();){var b=y.l();m5(n,r,40+b.a11_1*f,p+b.b11_1*v,b.c11_1,6.5)}}function M_(n,r,t){this.k13_1=n,this.l13_1=r,this.m13_1=t}function y5(n,r){for(var t=M0(),a=r.j();a.k();){var e=a.l(),i=E(e.so_1,e.to_1),l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}for(var v=t.w1(),f=M1(O1(v,10)),_=v.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=W().zk_1.t1(c.ac_1),k=new M_(c.zb_1,g??W().al_1,d);f.i(k)}var p=lm,m=new Er(p);return S0(f,m)}function j_(n,r){for(var t=y5(n,r),a=M1(O1(t,10)),e=0,i=t.j();i.k();){var l=i.l(),u=e;e=u+1|0;var v=R0(u),f=E(E(l.k13_1,l.l13_1.eh_1),v+1|0);a.i(f)}return xs(a)}function Yp(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function S_(n,r,t,a,e,i,l,u,v,f,_,h,c){for(var d=0,g=0,k=i-1|0,p=l-1|0,m=t.j();m.k();)for(var y=m.l(),b=H1().n13(y).j();b.k();){var C=b.l(),B=C.qb(),I=C.rb(),x=d;d=Math.min(x,B);var q=g;g=Math.min(q,I);var A=k;k=Math.max(A,B);var j=p;p=Math.max(j,I)}var R=(k-d|0)+1|0,L=(p-g|0)+1|0,T=_/R,O=h/L,M=Math.min(T,O),N=v+(_-M*R)/2-d*M,G=f-g*M;r.u12(N,G,i*M,l*M,15987958);for(var U=u.j();U.k();){var z=U.l();r.v12(N+z[0]*M,G+z[1]*M,z[2]*M,z[3]*M,10265519,.6)}r.v12(N,G,i*M,l*M,4937059,.6);var X=e.j();n:for(;X.k();){var K=X.l(),Z=W().zk_1.t1(K.to_1),$;if(Z==null)continue n;$=Z;for(var Y=$,J=H1().n13(K).j();J.k();){var H=J.l(),Q=H.qb(),e1=H.rb();r.u12(N+Q*M,G+e1*M,M+.2,M+.2,Yp(n,Y))}}var n1=M*.75,l1=Math.min(10,n1),S=a.j();n:for(;S.k();){var s1=S.l(),a1=W().zk_1.t1(s1.to_1),i1;if(a1==null)continue n;i1=a1;for(var _1=i1,v1=H1().n13(s1),k1=v1.j();k1.k();){var E1=k1.l(),f1=E1.qb(),g1=E1.rb();r.u12(N+f1*M,G+g1*M,M+.2,M+.2,br(n,_1))}if(s1.ap_1<0){if(r.v12(N+s1.uo_1*M,G+s1.vo_1*M,s1.wo_1*M,s1.xo_1*M,1119e3,.8),l1>=3){var B1=N+(s1.uo_1+s1.wo_1/2)*M,h1=G+(s1.vo_1+s1.xo_1/2)*M+l1*.36,p1=c.t1(E(s1.so_1,s1.to_1));r.e13(B1,h1,""+(p1??0),l1,p5(n,_1),!0,!0)}}else{for(var j1=v1.j();j1.k();){var d1=j1.l(),S1=d1.qb(),R1=d1.rb();r.v12(N+S1*M,G+R1*M,M,M,1119e3,.8)}if(l1>=3){var A1=N+(s1.uo_1+.5)*M,y1=G+(s1.vo_1+.5)*M+l1*.36,w1=c.t1(E(s1.so_1,s1.to_1));r.e13(A1,y1,""+(w1??0),l1,p5(n,_1),!0,!0)}}}return G+(p+1|0)*M}function Qp(n,r,t){for(var a=0,e=r.g13_1.j();e.k();){var i=e.l(),l=a;a=l+1|0;var u=R0(l);u>0&&(i.y12(40,758,572,758,13751771),i.e13(40,770,t,8,4937059,o,o,360),i.e13(512,770,"Page "+(u+1|0)+" of "+r.g13_1.o(),8,4937059))}}function Zp(n,r,t,a){r.u12(0,0,612,96,1976635),r.e13(40,46,t,24,16777215,!0,o,532),r.e13(40,72,"Building instructions",12,13358561);var e=Vp(n,a),i=532,l=470,u=l*e,v=Math.min(i,u),f=v/e,_=(612-v)/2;r.t12("Im1",_,120,v,f),r.w12(_,120,v,f,13751771);for(var h=120+f+34,c=um,d=f0([E("Size",""+a.mi_1+" x "+a.ni_1+" studs ("+c(a.mi_1)+" x "+c(a.ni_1)+" cm)"),E("Pieces",""+a.vi_1.rk_1),E("Lots",""+a.vi_1.sk_1),E("Style",a.li_1.xj_1.zr_1),E("Backing",a.li_1.yj_1.wn_1),E("Estimated cost",Va(n,a.vi_1.kk_1)+" Pick a Brick, "+Va(n,a.vi_1.lk_1)+" BrickLink")]),g=0,k=d.j();k.k();){var p=k.l(),m=g;g=m+1|0;var y=R0(m),b=p.qb(),C=p.rb(),B=h+w(y,17);r.e13(40,B,b,10,4937059),r.e13(132,B,C,10,o,!0,o,440)}r.e13(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function Vp(n,r){var t=C5.o13(r);return t.zb_1/t.ac_1}function nm(n,r,t){for(var a=sm,e=vm,i=S0(t.ui_1,Aa([a,e,fm(t)])),l=36,u=0,v=_l(i,l).j();v.k();){var f=v.l(),_=u;u=_+1|0;var h=R0(_),c=r.h13();c.e13(40,52,h===0?"Parts list":"Parts list (continued)",18,o,!0),c.e13(40,70,""+t.vi_1.rk_1+" pieces in "+t.vi_1.sk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var d=new Float64Array([40,70,102,144,302,440,472,506]),g=f0(["","No.","Qty","Part","Color","BL","LD","Est."]),k=92,p=0,m=g.j();m.k();){var y=m.l(),b=p;p=b+1|0;var C=R0(b);c.e13(d[C],k,y,8.5,4937059,!0)}c.y12(40,k+5,572,k+5,13751771),k=k+19;for(var B=f.j();B.k();){var I=B.l();c.u12(40,k-10,18,13,br($4,I.qg_1)),c.w12(40,k-10,18,13,13751771),c.e13(d[1],k,I.pg_1.rj_1?"-":I.yg_1.toString(),9,o,!0),c.e13(d[2],k,"x"+I.rg_1,9),c.e13(d[3],k,g0().ip(I.pg_1,t.li_1)+" "+g0().hp(I.pg_1,t.li_1),9,o,o,o,152),c.e13(d[4],k,w2().rr(I.qg_1),9,o,o,o,132),c.e13(d[5],k,I.qg_1.eh_1.toString(),9),c.e13(d[6],k,w2().p13(I.qg_1.eh_1).toString(),9),c.e13(d[7],k,Va($4,I.wg_1),9),k=k+17.5}}}function R_(n,r,t,a,e,i,l){this.q13_1=n,this.r13_1=r,this.s13_1=t,this.t13_1=a,this.u13_1=e,this.v13_1=i,this.w13_1=l}function rm(n,r){for(var t=V(),a={_v:V()},e=r.ti_1.j();e.k();){var i=e.l(),l;a._v.m()?l=!1:l=Y2(a._v).yp_1!==i.yp_1||i.zp_1,l&&b5(a,t),a._v.i(i),i.zp_1&&b5(a,t)}return b5(a,t),t}function tm(n,r,t){r.e13(40,52,"Section map",18,o,!0),r.e13(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.mi_1,l=e/t.ni_1,u=Math.min(i,l),v=(612-u*t.mi_1)/2,f=92,_=om,h=0,c=t.ni_1;if(h<c)do{var d=h;h=h+1|0;for(var g=0;g<t.mi_1;){var k=t.oi_1[w(d,t.mi_1)+g|0],p=t.yi_1,m=(p==null?null:p[w(d,t.mi_1)+g|0])===!0,y=1;n:for(;;){var b;if((g+y|0)<t.mi_1&&t.oi_1[(w(d,t.mi_1)+g|0)+y|0]===k){var C=t.yi_1;b=(C==null?null:C[(w(d,t.mi_1)+g|0)+y|0])===!0===m}else b=!1;if(!b)break n;y=y+1|0}if(!m){var B=W().zk_1.t1(k);B==null||r.u12(v+g*u,f+d*u,y*u+.2,u+.2,_(B))}g=g+y|0}}while(h<c);var I=(t.mi_1+15|0)/16|0,x=(t.ni_1+15|0)/16|0,q=0;if(q<x)do{var A=q;q=q+1|0;var j=0;if(j<I)do{var R=j;j=j+1|0;var L=w(R,16),T=w(A,16),O=t.mi_1-L|0,M=Math.min(16,O),N=t.ni_1-T|0,G=Math.min(16,N);r.v12(v+L*u,f+T*u,M*u,G*u,1119e3,1.2);var U=Math.min(M,G)*u*.34,z=Math.min(22,U),X=v+(L+M/2)*u,K=f+(T+G/2)*u;r.z12(X,K,z*.9,16777215),r.e13(X,K+z*.36,X2(wl(65,A))+(R+1|0),z,o,!0,!0)}while(j<I)}while(q<x)}function am(n,r,t,a){r.e13(40,52,a.q13_1,17,o,!0,o,532),r.e13(40,70,a.r13_1,9.5,4937059,o,o,532);var e=92,i=e/t.mi_1,l=64/t.ni_1,u=Math.min(i,l),v=572-t.mi_1*u;r.u12(v,84,t.mi_1*u,t.ni_1*u,15067115),r.u12(v+a.t13_1*u,84+a.u13_1*u,a.v13_1*u,a.w13_1*u,14034984),r.w12(v,84,t.mi_1*u,t.ni_1*u,4937059),r.e13(40,96,"Columns "+(a.t13_1+1|0)+"-"+(a.t13_1+a.v13_1|0)+", rows "+(a.u13_1+1|0)+"-"+(a.u13_1+a.w13_1|0),9.5,o,!0);for(var f=160,_=a.s13_1,h=V(),c=_.j();c.k();){var d=c.l(),g=d.cq_1;H4(h,g)}for(var k=M0(),p=h.j();p.k();){var m=p.l(),y=E(m.pg_1,m.qg_1.eh_1),b=k.t1(y),C;if(b==null){var B=V();k.r2(y,B),C=B}else C=b;var I=C;I.i(m)}var x=k.o(),q=14*((x+1|0)/2|0)+30,A=Math.min(350,q),j=792-f-A-62,R=512/a.v13_1,L=j/a.w13_1,T=Math.min(R,L),O=(612-T*a.v13_1)/2+8,M=f,N;if(Y2(a.s13_1).zp_1)N=o0();else{for(var G=a.s13_1,U=V(),z=G.j();z.k();){var X=z.l(),K=X.aq_1;H4(U,K)}N=U}var Z=N;if(Y2(a.s13_1).zp_1){r.u12(O,M,a.v13_1*T,a.w13_1*T,2830394);for(var $=t.qi_1.j();$.k();){var Y=$.l();r.v12(O+Y.ho_1*T,M+Y.io_1*T,Y.jo_1*T,Y.ko_1*T,16777215,1.2)}for(var J=t.ri_1.j();J.k();){var H=J.l(),Q=O+H.eu_1*T,e1=M+H.fu_1*T,n1=T*.32,l1=Math.max(2.5,n1);r.z12(Q,e1,l1,16765952)}}else r.u12(O,M,a.v13_1*T,a.w13_1*T,15987958);var S=N6(T*.46,4,12),s1=Z.j();n:for(;s1.k();){var a1=s1.l(),i1=O+(a1.ho_1-a.t13_1|0)*T,_1=M+(a1.io_1-a.u13_1|0)*T,v1=a1.jo_1*T,k1=a1.ko_1*T;if(g0().x13(a1.fo_1,t.li_1)){var E1=i1+v1/2,f1=_1+k1/2,g1=Math.min(v1,k1);r.z12(E1,f1,g1*.47,br(n,a1.go_1))}else r.u12(i1+.4,_1+.4,v1-.8,k1-.8,br(n,a1.go_1));var B1=t.wi_1.t1(a1.go_1.eh_1),h1;if(B1==null)continue n;h1=B1;var p1=h1,j1=0,d1=a1.ko_1;if(j1<d1)do{var S1=j1;j1=j1+1|0;var R1=0,A1=a1.jo_1;if(R1<A1)do{var y1=R1;R1=R1+1|0,r.e13(i1+(y1+.5)*T,_1+(S1+.5)*T+S*.36,p1.toString(),S,p5(n,a1.go_1),!0,!0)}while(R1<A1)}while(j1<d1)}var w1=0,c1=a.v13_1;if(w1<=c1)do{var L1=w1;w1=w1+1|0,r.x12(O+L1*T,M,O+L1*T,M+a.w13_1*T,((a.t13_1+L1|0)%4|0)===0?4937059:13751771,((a.t13_1+L1|0)%4|0)===0?.7:.25)}while(L1!==c1);var Z1=0,i0=a.w13_1;if(Z1<=i0)do{var a0=Z1;Z1=Z1+1|0,r.x12(O,M+a0*T,O+a.v13_1*T,M+a0*T,((a.u13_1+a0|0)%4|0)===0?4937059:13751771,((a.u13_1+a0|0)%4|0)===0?.7:.25)}while(a0!==i0);var n0=T*.6,V1=Math.min(7.5,n0),c0=T<11?4:1,F1=0,e0=a.v13_1;if(F1<e0)do{var W1=F1;F1=F1+1|0,(W1===0||(((a.t13_1+W1|0)+1|0)%c0|0)===0)&&r.e13(O+(W1+.5)*T,M-4,""+((a.t13_1+W1|0)+1|0),V1,4937059,o,!0)}while(F1<e0);var J1=0,l0=a.w13_1;if(J1<l0)do{var u0=J1;J1=J1+1|0,(u0===0||(((a.u13_1+u0|0)+1|0)%c0|0)===0)&&r.e13(O-4-Xt().c13(""+((a.u13_1+u0|0)+1|0),V1,!1),M+(u0+.5)*T+V1*.36,""+((a.u13_1+u0|0)+1|0),V1,4937059)}while(J1<l0);var s0=M+a.w13_1*T+24;r.e13(40,s0,"Parts for this section",10.5,o,!0),s0=s0+16;for(var p0=a.s13_1,q0=V(),v0=p0.j();v0.k();){var z0=v0.l(),y0=z0.cq_1;H4(q0,y0)}for(var w0=M0(),d0=q0.j();d0.k();){var B0=d0.l(),C0=E(B0.pg_1,B0.qg_1.eh_1),r2=w0.t1(C0),x2;if(r2==null){var _0=V();w0.r2(C0,_0),x2=_0}else x2=r2;var P0=x2;P0.i(B0)}for(var G0=w0.v1(),Q0=M1(O1(G0,10)),K0=G0.j();K0.k();){for(var Z0=K0.l(),L0=Y2(Z0),v2=0,A2=Z0.j();A2.k();){var r4=A2.l(),F0=v2;v2=F0+r4.rg_1|0}var f2=v2,o2=E(L0,f2);Q0.i(o2)}for(var q2=_m,J0=new Br(q2),z2=S0(Q0,J0),G2=w(h0(N1((746-s0)/14),1),2),P2=0,_2=kn(z2,G2).j();_2.k();){var M2=_2.l(),h2=P2;P2=h2+1|0;var t4=R0(h2),p2=M2.qb(),$2=M2.rb(),$0=40+(t4%2|0)*(532/2),W2=s0+w(t4/2|0,14);r.u12($0,W2-9,15,11,br($4,p2.qg_1)),r.w12($0,W2-9,15,11,13751771);var L2=p2.pg_1.rj_1?"":"#"+p2.yg_1+" ";r.e13($0+20,W2,L2+" x"+$2+"  "+g0().ms(p2.pg_1,t.li_1)+", "+w2().rr(p2.qg_1)+" (BL "+p2.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}z2.o()>G2&&r.e13(40,750,"+"+(z2.o()-G2|0)+" more lots: see the parts list.",8,4937059)}function T_(n,r,t,a){var e=new N2(262144),i=V();e.fv(`%PDF-1.4
`);var l=37,u=j2(l);e.zu(u);for(var v=new Int32Array([226,227,207,211]),f=0,_=v.length;f<_;){var h=v[f];f=f+1|0,e.zu(h)}var c=10,d=j2(c);e.zu(d);var g=7,k=Bs(t),p=m2(k," ",o,o,o,o,hm(g));U3(i,e,cm(e)),U3(i,e,dm(e,t,p)),U3(i,e,wm(e)),U3(i,e,gm(e)),U3(i,e,km(a,e)),U3(i,e,pm(e,r));for(var m=V(),y=t.j();y.k();)for(var b=y.l(),C=b.r12_1.j();C.k();){var B=C.l(),I;n:{var x;if(D(m,U1)?x=m.m():x=!1,x){I=!0;break n}for(var q=m.j();q.k();){var A=q.l();if(A===B){I=!1;break n}}I=!0}I&&m.i(B)}for(var j=g+w(t.o(),2)|0,R=0,L=t.j();L.k();){var T=L.l(),O=R;R=O+1|0;for(var M=R0(O),N=(g+w(M,2)|0)+1|0,G=T.r12_1,U=M1(O1(G,10)),z=0,X=G.j();X.k();){var K=X.l(),Z=z;z=Z+1|0;var $=R0(Z)+1|0,Y;n:{for(var J=0,H=m.j();H.k();){var Q=H.l();if(Q===K){Y=J;break n}J=J+1|0}Y=-1}var e1=" /P"+$+" "+(j+Y|0)+" 0 R";U.i(e1)}var n1=m2(U,"");U3(i,e,mm(e,N,n1)),U3(i,e,ym(T,e))}for(var l1=m.j();l1.k();){var S=l1.l();U3(i,e,bm(S,e))}var s1=e.yu_1;e.fv(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var a1=i.j();a1.k();){var i1=a1.l();e.fv(vn(i1.toString(),10,48)+` 00000 n 
`)}return e.fv(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+s1+`
%%EOF
`),e.gv()}function Er(n){this.y13_1=n}s(Er).ha=function(n,r){return this.y13_1(n,r)},s(Er).compare=function(n,r){return this.ha(n,r)},s(Er).h2=function(){return this.y13_1},s(Er).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Er).hashCode=function(){return P1(this.h2())};function Br(n){this.z13_1=n}s(Br).ha=function(n,r){return this.z13_1(n,r)},s(Br).compare=function(n,r){return this.ha(n,r)},s(Br).h2=function(){return this.z13_1},s(Br).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Br).hashCode=function(){return P1(this.h2())};function em(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function im(n){return""+n.q1()+" x "+n.p1()}function lm(n,r){var t=n.k13_1.y1_1,a=r.k13_1.y1_1;return b0(t,a)}function um(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function sm(n){return n.pg_1.rj_1}function vm(n){return n.yg_1}function fm(n){return function(r){return g0().ip(r.pg_1,n.li_1)}}function b5(n,r){if(n._v.m())return F;var t=Y2(n._v).eq_1,a=Y2(n._v).vp_1,e=C7(n._v).vp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,l=i+": "+Y2(n._v).yp_1,u=Y2(n._v).xp_1,v;n._v.o()===1?v=u:v=null;var f=v;r.i(new R_(l,f??"Place one color group at a time, in the order listed.",n._v,t.nu_1,t.ou_1,t.pu_1,t.qu_1)),n._v=V()}function om(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function _m(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return b0(t,a)}function U3(n,r,t){n.i(r.yu_1),r.fv(""+n.o()+` 0 obj
`),t(),r.fv(`
endobj
`)}function E5(n,r,t){var a=wr().yv(t);n.fv("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.ev(a),n.fv(`
endstream`)}function hm(n){return function(r){return""+(n+w(r,2)|0)+" 0 R"}}function cm(n){return function(){return n.fv("<< /Type /Catalog /Pages 2 0 R >>"),F}}function dm(n,r,t){return function(){return n.fv("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),F}}function wm(n){return function(){return n.fv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),F}}function gm(n){return function(){return n.fv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),F}}function km(n,r){return function(){for(var t=w(n.c14_1.length,6),a=_6(t),e=n.c14_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(vn(Y6(u&16777215,16),6,48))}var v=a.toString();return E5(r,"/Type /XObject /Subtype /Image /Width "+n.a14_1+" /Height "+n.b14_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.c14_1.length-1|0)+" <"+v+">]",n.d14_1),F}}function pm(n,r){return function(){for(var t=r,a=M1(C1(t)),e=0;e<C1(t);){var i=O2(t,e);e=e+1|0;var l=j2(i),u=vn(Y6(l,16),4,48);a.i(u)}return n.fv("<< /Title <FEFF"+m2(a,"")+"> /Creator <"+Xt().d13("StudCraft")+"> >>"),F}}function mm(n,r,t){return function(){return n.fv("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),F}}function ym(n,r){return function(){return E5(r,"",gt(n.q12_1.toString())),F}}function bm(n,r){return function(){for(var t=w(n.c14_1.length,6),a=_6(t),e=n.c14_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(vn(Y6(u&16777215,16),6,48))}var v=a.toString();return E5(r,"/Type /XObject /Subtype /Image /Width "+n.a14_1+" /Height "+n.b14_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.c14_1.length-1|0)+" <"+v+">]",n.d14_1),F}}function Cr(){this.e14_1=612,this.f14_1=792,this.g14_1=40,this.h14_1=4937059,this.i14_1=13751771,this.j14_1=1976635}s(Cr).k14=function(n,r){var t=i3.l14(n),a=new f7(t);Zp(this,a.h13(),t,r),nm(this,a,r),tm(this,a.h13(),r);for(var e=r.cj_1,i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=u.zo_1;i.i(v)}for(var f=O6(t6(i)),_=0,h=new Ht,c=r.li_1.xj_1.equals(R2()),d=rm(this,r).j();d.k();){var g=d.l(),k,p=I7(g.s13_1);if((p==null?null:p.yp_1)==="Frame"?k=_<f.o():k=!1,k){var m=f.n(_);_=_+1|0,q_(this,a,r.cj_1,m,c,r.mi_1,r.ni_1,this.m14(r),g.q13_1,Y2(g.s13_1).xp_1,o,j_(this,r.cj_1),r.li_1.yj_1.zn()!=null,h)}else am(this,a.h13(),r,g)}for(var y=0,b=a.g13_1.j();b.k();){var C=b.l(),B=y;y=B+1|0;var I=R0(B);I>0&&(C.y12(40,758,572,758,13751771),C.e13(40,770,t,8,4937059,o,o,360),C.e13(512,770,"Page "+(I+1|0)+" of "+a.g13_1.o(),8,4937059))}return T_(this,t,a.g13_1,k2().x14(r,1200))},s(Cr).y14=function(n,r,t,a,e,i,l,u){var v=i3.l14(n),f=new f7(v),_=y5(this,r),h=j_(this,r),c=f.h13();c.u12(0,0,612,96,1976635),c.e13(40,46,v,24,16777215,!0,o,532),c.e13(40,72,"Frame building instructions",12,13358561);var d=new Ht,g;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.zo_1!==4&&k.i(m)}g=S_(this,c,r,k,o0(),t,a,l,40,120,532,430,h)}else{for(var y=l.m()&&i?A_(this,t,a):l,b=V(),C=y.j();C.k();){var B=C.l(),I=W3().o12(B,t,a,3);H4(b,I)}for(var x=b,q=V(),A=r.j();A.k();){var j=A.l();j.zo_1!==4&&q.i(j)}for(var R=M1(O1(q,10)),L=q.j();L.k();){var T=L.l(),O=W3().h12(T,t,a,3,0,!1);R.i(O)}var M=U2(x,R);c.s12(s2().a12(M,N1(532*2.4),N1(430*2.4)).d11_1,40,120,532,430),g=550}for(var N=g,G=0,U=_.j();U.k();){var z=U.l();G=G+z.m13_1*W().bo(z.k13_1,z.l13_1)}for(var X=0,K=_.j();K.k();){var Z=K.l();X=X+Z.m13_1*W().co(Z.k13_1,Z.l13_1)}for(var $=em,Y=U2(U2(f0([E("Goes around",""+t+" x "+a+" studs ("+$(t)+" x "+$(a)+" cm)"),E("Parts",""+r.o()+" in "+_.o()+" lots")]),u),K2(E("Estimated cost",Va(this,G)+" Pick a Brick, "+Va(this,X)+" BrickLink"))),J=0,H=Y.j();H.k();){var Q=H.l(),e1=J;J=e1+1|0;var n1=R0(e1),l1=Q.qb(),S=Q.rb(),s1=N+34+w(n1,17);c.e13(40,s1,l1,10,4937059),c.e13(132,s1,S,10,o,!0,o,440)}c.e13(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var a1=f.h13();a1.e13(40,52,"Parts list",18,o,!0),a1.e13(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var i1=96,_1=_.j();_1.k();){var v1=_1.l();if(e){var k1=a1,E1=i1,f1=h.t1(E(v1.k13_1,v1.l13_1.eh_1));k1.e13(40,E1,""+(f1??0),11,o,!0),a1.u12(64,i1-10,18,13,br(this,v1.l13_1)),a1.w12(64,i1-10,18,13,13751771)}else{var g1=a1,B1=48,h1=i1-4,p1=h.t1(E(v1.k13_1,v1.l13_1.eh_1));m5(this,g1,B1,h1,p1??0),a1.s12(d.j13(v1.k13_1,v1.l13_1.eh_1),60,i1-16,30,22)}a1.e13(94,i1,"x"+v1.m13_1,10,o,!0),a1.e13(126,i1,v1.k13_1.jj_1+" "+v1.k13_1.kj_1,10,o,o,o,220),a1.e13(356,i1,w2().rr(v1.l13_1)+" (BL "+v1.l13_1.eh_1+")",10,o,o,o,190),i1=i1+25,i1>732&&(a1=f.h13(),a1.e13(40,52,"Parts list (continued)",18,o,!0),i1=84)}for(var j1=1,d1=M1(O1(r,10)),S1=r.j();S1.k();){var R1=S1.l(),A1=R1.zo_1;d1.i(A1)}for(var y1=O6(t6(d1)).j();y1.k();){var w1=y1.l(),c1=H1().up(w1,e,i),L1=c1.qb(),Z1=c1.rb();j1=q_(this,f,r,w1,e,t,a,l,"Step "+j1+": "+Ve(L1,"Frame \xB7 ",""),$p(this,w1,Z1,l.m()&&!i),j1,h,i,d)}Qp(this,f,v);var i0=new Int32Array([16777215]),a0=new Int8Array([0]);return T_(this,v,f.g13_1,new ie(1,1,i0,a0))},s(Cr).z14=function(n,r,t,a,e,i,l,u,v){return e=e===o?!1:e,i=i===o?!1:i,l=l===o?o0():l,u=u===o?o0():u,v===o?this.y14(n,r,t,a,e,i,l,u):v.y14.call(this,n,r,t,a,e,i,l,u)},s(Cr).m14=function(n){for(var r=n.qi_1,t=M1(O1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.ho_1,e.io_1,e.jo_1,e.ko_1,e.go_1.eh_1]);t.i(i)}return t},s(Cr).a15=function(n,r){for(var t=r.cj_1,a=M1(O1(t,10)),e=t.j();e.k();){var i=e.l(),l=i.to_1;a.i(l)}for(var u=t6(a),v=V(),f=u.j();f.k();){var _=f.l(),h=W().zk_1.t1(_),c;h==null?c=null:c=w2().rr(h);var d=c;d==null||v.i(d)}var g=O6(v);return this.y14(n+" frame",r.cj_1,r.mi_1,r.ni_1,r.li_1.xj_1.equals(R2()),r.li_1.yj_1.zn()!=null,this.m14(r),f0([E("Backing",r.li_1.yj_1.wn_1),E("Color",m2(g,", "))]))};var $4;function lC(){return $4}function B5(){}s(B5).o13=function(n){var r=k2().x14(n,240);return E(r.a14_1,r.b14_1)};var C5;function uC(){return C5}function ne(){I5=this,this.ar_1=Ia([E(5,"Red"),E(3,"Yellow"),E(7,"Blue"),E(6,"Green"),E(4,"Orange"),E(36,"Bright Green"),E(77,"Pearl Dark Gray"),E(236,"Neon Yellow"),E(241,"Medium Tan")]),this.br_1=Ia([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,353),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,330),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,87),E(65,82),E(49,503),E(10,8),E(9,7),E(236,368),E(158,326),E(67,80),E(167,402),E(241,371)])}s(ne).rr=function(n){var r=this.ar_1.t1(n.eh_1),t;if(r==null){var a;if(W().pt(n.eh_1))a=null;else{var e=_4().b15(n.eh_1);a=e==null?null:e.j15_1}t=a}else t=r;var i=t;return i??n.fh_1},s(ne).p13=function(n){var r=this.br_1.t1(n),t;if(r==null){var a=_4().b15(n),e;if(a==null)e=null;else{var i=a.e15_1;e=i??a.c15_1}t=e}else t=r;var l=t,u;if(l==null){var v="No LDraw color for BrickLink "+n;throw N0(t1(v))}else u=l;return u},s(ne).cr=function(n){var r=_4().b15(n);return r==null?null:r.c15_1};var I5;function w2(){return I5==null&&new ne,I5}function re(){}s(re).k15=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var l=W().rt(r),u=ka(),v=l.j();v.k();){var f=v.l(),_=f.eh_1;u.i(_)}i=u}e=i}for(var h=e,c=t1(o4(E2(n)?n:o1())).toLowerCase(),d=W4(c,40),g=a??W().wk_1,k=V(),p=g.j();p.k();){var m=p.l(),y;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var b,C,B,I,x;if(C1(d)===0)x=!0;else{var q=m.fh_1.toLowerCase();x=O0(q,d)}if(x)I=!0;else{var A=w2().rr(m).toLowerCase();I=O0(A,d)}I?B=!0:B=m.eh_1.toString()===d,B?C=!0:C="bl"+d=="bl"+m.eh_1,C?b=!0:b=w2().p13(m.eh_1).toString()===d,y=b}else y=!1;y&&k.i(m)}return k},s(re).l15=function(n,r,t,a,e){var i;if(e==null)i=null;else{var l;e.m()?l=null:l=e,i=l}var u=i,v;if(u==null){var f;a==null?f=null:f=W().rt(a);var _=f,h=_??o0(),c;h.m()?c=W().wk_1:c=h,v=c}else v=u;var d=v,g=R3(q1(n,0,255),q1(r,0,255),q1(t,0,255)),k;n:{var p=d.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var y=m,b=W().sn(g[0],g[1],g[2],y);do{var C=p.l(),B=W().sn(g[0],g[1],g[2],C);g4(b,B)>0&&(m=C,b=B)}while(p.k());k=m}var I=k;return I??W().al_1},s(re).m15=function(n){var r=t1(o4(E2(n)?n:o1())),t=K9(r,"#"),a;n:{for(var e=0;e<C1(t);){var i=O2(t,e);if(e=e+1|0,!$n("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var l;switch(t.length){case 3:for(var u=0,v=0;v<C1(t);){var f=O2(t,v);v=v+1|0;var _=u,h=Lg(f,16);u=_<<8|w(h,17)}l=u;break;case 6:l=Je(t,16);break;default:l=null;break}return l};var te;function sC(){return te}var L_;function Kt(){if(L_)return F;L_=!0,F_=new ae("NONE",0,"Off",!1,!1),O_=new ae("HORIZONTAL",1,"Left-right",!0,!1),D_=new ae("VERTICAL",2,"Top-bottom",!1,!0),N_=new ae("BOTH",3,"Both",!0,!0)}var F_,O_,D_,N_;function Em(){return Kt(),[z_(),Cm(),Im(),xm()]}function Bm(){return Kt(),x5==null&&(x5=S4(Em())),x5}var x5;function ae(n,r,t,a,e){K1.call(this,n,r),this.p15_1=t,this.q15_1=a,this.r15_1=e}function I6(n){n.c16_1.z3();var r=0,t=n.y15_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.w15_1;if((e==null?null:e[a])!==!0){var i=n.c16_1,l=n.y15_1[a],u=n.c16_1.t1(n.y15_1[a]),v=(u??0)+1|0;i.r2(l,v)}}while(r<=t)}function o7(n,r){var t=W().zk_1;if(!(D(t,r0)?t:o1()).r1(r)){var a="Not a catalog color";throw m1(t1(a))}return F}function Ir(n,r,t,a){var e;if(n.y15_1[r]===t)e=!0;else{var i=n.w15_1;e=(i==null?null:i[r])===!0}if(e)return F;var l;if(n.v15_1!=null){var u=n.c16_1.t1(t),v=u??0,f=n.v15_1.t1(t);l=v>=(f??0)}else l=!1;if(l)return n.d16_1=n.d16_1+1|0,F;if(!(D(a,r0)?a:o1()).r1(r)){var _=n.y15_1[r];a.r2(r,_)}var h=n.c16_1,c=n.y15_1[r],d=n.c16_1.t1(n.y15_1[r]),g=(d??1)-1|0;h.r2(c,g);var k=n.c16_1,p=n.c16_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.y15_1[r]=t}function xr(n,r){for(var t=M1(w(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),l=e.q1();n.y15_1[i]!==l&&(t.i(i),t.i(l),t.i(n.y15_1[i]))}return t.m()?!1:(n.z15_1.gb(va(t)),n.z15_1.cb_1>n.u15_1&&n.z15_1.hb(),n.a16_1.z3(),!0)}function _7(n,r,t,a){var e=V();return e.i(E(r,t)),a.q15_1&&e.i(E((n.s15_1-1|0)-r|0,t)),a.r15_1&&e.i(E(r,(n.t15_1-1|0)-t|0)),a.q15_1&&a.r15_1&&e.i(E((n.s15_1-1|0)-r|0,(n.t15_1-1|0)-t|0)),e.y3()}function h7(n,r,t,a,e,i,l){if(n.y15_1[l]===t&&!n.e16(l)&&(Ir(n,l,r,a),n.y15_1[l]===r)){var u=i._v;i._v=u+1|0,e[u]=l}}function g2(n,r,t,a,e,i,l){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,l=l===o?null:l,this.s15_1=n,this.t15_1=r,this.u15_1=e,this.v15_1=i,this.w15_1=l;var u=this;u.x15_1=t.slice();var v=this;v.y15_1=a.slice(),this.z15_1=I9(),this.a16_1=I9(),this.b16_1=null,this.c16_1=X0(),this.d16_1=0;var f,_,h,c=this.s15_1;if(1<=c&&c<=256){var d=this.t15_1;h=1<=d?d<=256:!1}else h=!1;if(h?_=t.length===w(this.s15_1,this.t15_1):_=!1,_?f=a.length===t.length:f=!1,!f){var g="Invalid grid";throw m1(t1(g))}var k,p;n:{for(var m=0,y=t.length;m<y;){var b=t[m];m=m+1|0;var C=W().zk_1;if(!(D(C,r0)?C:o1()).r1(b)){p=!1;break n}}p=!0}if(p){var B;n:{for(var I=0,x=a.length;I<x;){var q=a[I];I=I+1|0;var A=W().zk_1;if(!(D(A,r0)?A:o1()).r1(q)){B=!1;break n}}B=!0}k=B}else k=!1;if(!k){var j="Unknown color";throw m1(t1(j))}if(!(this.w15_1==null||this.w15_1.length===t.length)){var R="Invalid mask";throw m1(t1(R))}I6(this)}s(g2).e16=function(n){var r=this.w15_1;return(r==null?null:r[n])===!0},s(g2).f16=function(n){var r=this.v15_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.c16_1.t1(n);t=e-(i??0)|0}return t},s(g2).g16=function(){var n=this.v15_1,r;if(n==null)r=null;else{for(var t=M0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},s(g2).h16=function(){return this.y15_1.slice()},s(g2).i16=function(){return!this.z15_1.m()},s(g2).j16=function(){return!this.a16_1.m()},s(g2).k16=function(){return!ud(this.y15_1,this.x15_1)},s(g2).l16=function(){var n=Mh(this.y15_1),r;n:{var t;if(D(n,U1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var l=e;e=e+1|0;var u=l;this.y15_1[u]!==this.x15_1[u]&&(a=a+1|0,nn(a))}while(l!==i);r=a}return r},s(g2).m16=function(){this.b16_1==null&&(this.b16_1=M0())},s(g2).n16=function(){var n=this.b16_1,r;if(n==null)return!1;r=n;var t=r;return this.b16_1=null,xr(this,t)},s(g2).o16=function(n,r,t,a,e){t==null||o7(this,t);var i=q1(a,1,16),l=(-(i-1|0)|0)/2|0;this.d16_1=0;var u;n:{var v=this.b16_1;if(v!=null){for(var f=_7(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),d=l,g=l+i|0;if(d<g)do{var k=d;d=d+1|0;var p=l,m=l+i|0;if(p<m)r:do{var y=p;p=p+1|0;var b=h+y|0,C=c+k|0;if(!(0<=b&&b<this.s15_1)||!(0<=C&&C<this.t15_1))continue r;var B=w(C,this.s15_1)+b|0;Ir(this,B,t??this.x15_1[B],v)}while(p<m)}while(d<g)}u=!0;break n}for(var I=M0(),x=_7(this,n,r,e).j();x.k();){var q=x.l(),A=q.qb(),j=q.rb(),R=l,L=l+i|0;if(R<L)do{var T=R;R=R+1|0;var O=l,M=l+i|0;if(O<M)r:do{var N=O;O=O+1|0;var G=A+N|0,U=j+T|0;if(!(0<=G&&G<this.s15_1)||!(0<=U&&U<this.t15_1))continue r;var z=w(U,this.s15_1)+G|0;Ir(this,z,t??this.x15_1[z],I)}while(O<M)}while(R<L)}u=xr(this,I)}return u},s(g2).p16=function(n,r,t,a,e,i,l){var u=n,v=r,f=Vu(t-n|0),_=-Vu(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,d=f+_|0,g=!1;n:for(;;){if(g=this.o16(u,v,e,i,l)||g,u===t&&v===a)break n;var k=w(2,d);k>=_&&(d=d+_|0,u=u+h|0),k<=f&&(d=d+f|0,v=v+c|0)}return g},s(g2).q16=function(n,r,t,a){if(o7(this,t),!(0<=n&&n<this.s15_1)||!(0<=r&&r<this.t15_1))return!1;var e;n:{this.d16_1=0;var i=M0(),l=_7(this,n,r,a).j();r:for(;l.k();){var u=l.l(),v=u.qb(),f=u.rb(),_=w(f,this.s15_1)+v|0,h=this.y15_1[_];if(h===t)continue r;var c=new Int32Array(this.y15_1.length),d=0,g={_v:0};if(this.e16(_)||(Ir(this,_,t,i),this.y15_1[_]!==t))continue r;var k=g._v;for(g._v=k+1|0,c[k]=_;d<g._v;){var p=d;d=p+1|0;var m=c[p],y=m%this.s15_1|0;y>0&&h7(this,t,h,i,c,g,m-1|0),(y+1|0)<this.s15_1&&h7(this,t,h,i,c,g,m+1|0),m>=this.s15_1&&h7(this,t,h,i,c,g,m-this.s15_1|0),(m+this.s15_1|0)<this.y15_1.length&&h7(this,t,h,i,c,g,m+this.s15_1|0)}}if(this.d16_1>0){for(var b=i.w1().j();b.k();){var C=b.l(),B=C.p1(),I=C.q1();this.y15_1[B]=I}I6(this),e=!1;break n}var x=this.b16_1;if(x!=null){for(var q=i.w1().j();q.k();){var A=q.l(),j=A.p1(),R=A.q1();(D(x,r0)?x:o1()).r1(j)||x.r2(j,R)}e=!0;break n}e=xr(this,i)}return e},s(g2).r16=function(n,r){if(o7(this,r),n===r)return!1;var t;n:{this.d16_1=0;var a=M0(),e=0,i=this.y15_1.length-1|0;if(e<=i)do{var l=e;e=e+1|0,this.y15_1[l]===n&&Ir(this,l,r,a)}while(e<=i);if(this.d16_1>0){for(var u=a.w1().j();u.k();){var v=u.l(),f=v.p1(),_=v.q1();this.y15_1[f]=_}I6(this),t=!1;break n}var h=this.b16_1;if(h!=null){for(var c=a.w1().j();c.k();){var d=c.l(),g=d.p1(),k=d.q1();(D(h,r0)?h:o1()).r1(g)||h.r2(g,k)}t=!0;break n}t=xr(this,a)}return t},s(g2).s16=function(n,r,t,a,e,i){e==null||o7(this,e);var l=Math.min(n,t),u=q1(l,0,this.s15_1-1|0),v=Math.max(n,t),f=q1(v,0,this.s15_1-1|0),_=Math.min(r,a),h=q1(_,0,this.t15_1-1|0),c=Math.max(r,a),d=q1(c,0,this.t15_1-1|0),g;n:{this.d16_1=0;var k=M0(),p=h;if(p<=d)do{var m=p;p=p+1|0;var y=u;if(y<=f)do{var b=y;y=y+1|0;for(var C=_7(this,b,m,i).j();C.k();){var B=C.l(),I=B.qb(),x=B.rb(),q=w(x,this.s15_1)+I|0;Ir(this,q,e??this.x15_1[q],k)}}while(b!==f)}while(m!==d);if(this.d16_1>0){for(var A=k.w1().j();A.k();){var j=A.l(),R=j.p1(),L=j.q1();this.y15_1[R]=L}I6(this),g=!1;break n}var T=this.b16_1;if(T!=null){for(var O=k.w1().j();O.k();){var M=O.l(),N=M.p1(),G=M.q1();(D(T,r0)?T:o1()).r1(N)||T.r2(N,G)}g=!0;break n}g=xr(this,k)}return g},s(g2).t16=function(n){var r;if(n.length===this.y15_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var l=W().zk_1;if(!(D(l,r0)?l:o1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var u="Invalid grid";throw m1(t1(u))}this.n16();var v;n:{this.d16_1=0;var f=M0(),_=0,h=this.y15_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,Ir(this,c,n[c],f)}while(_<=h);if(this.d16_1>0){for(var d=f.w1().j();d.k();){var g=d.l(),k=g.p1(),p=g.q1();this.y15_1[k]=p}I6(this),v=!1;break n}var m=this.b16_1;if(m!=null){for(var y=f.w1().j();y.k();){var b=y.l(),C=b.p1(),B=b.q1();(D(m,r0)?m:o1()).r1(C)||m.r2(C,B)}v=!0;break n}v=xr(this,f)}return v},s(g2).u16=function(){this.n16();var n=this.z15_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.y15_1[t[a]]=t[a+1|0],a=a+3|0;return I6(this),this.a16_1.gb(t),!0},s(g2).v16=function(){this.n16();var n=this.a16_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.y15_1[t[a]]=t[a+2|0],a=a+3|0;return I6(this),this.z15_1.gb(t),!0},s(g2).w16=function(){this.n16();var n=M0(),r=0,t=this.y15_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.y15_1[a]!==this.x15_1[a]){var e=this.y15_1[a];n.r2(a,e),this.y15_1[a]=this.x15_1[a]}}while(r<=t);return I6(this),xr(this,n)};function Ar(n,r,t){if(this.x16_1=n,this.y16_1=r,this.z16_1=t,!(this.x16_1>0&&this.y16_1>0&&this.z16_1.length===w(this.x16_1,this.y16_1))){var a="Invalid image";throw m1(t1(a))}}function c7(n,r){return N1(N6(n,0,100)/100*r)}function qr(){}s(qr).a17=function(n){var r=new Int32Array(n.z16_1.length),t=0,a=n.y16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.x16_1;if(i<l)do{var u=i;i=i+1|0,r[w(u,n.y16_1)+((n.y16_1-1|0)-e|0)|0]=n.z16_1[w(e,n.x16_1)+u|0]}while(i<l)}while(t<a);return new Ar(n.y16_1,n.x16_1,r)},s(qr).b17=function(n){var r=new Int32Array(n.z16_1.length),t=0,a=n.y16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.x16_1;if(i<l)do{var u=i;i=i+1|0,r[w((n.x16_1-1|0)-u|0,n.y16_1)+e|0]=n.z16_1[w(e,n.x16_1)+u|0]}while(i<l)}while(t<a);return new Ar(n.y16_1,n.x16_1,r)},s(qr).c17=function(n){var r=new Int32Array(n.z16_1.length),t=0,a=n.y16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.x16_1;if(i<l)do{var u=i;i=i+1|0,r[w(e,n.x16_1)+((n.x16_1-1|0)-u|0)|0]=n.z16_1[w(e,n.x16_1)+u|0]}while(i<l)}while(t<a);return new Ar(n.x16_1,n.y16_1,r)},s(qr).d17=function(n){var r=new Int32Array(n.z16_1.length),t=0,a=n.y16_1;if(t<a)do{var e=t;t=t+1|0;var i=n.z16_1,l=w((n.y16_1-1|0)-e|0,n.x16_1),u=w(e,n.x16_1),v=w(e+1|0,n.x16_1),f=i;i2(f,r,l,u,v)}while(t<a);return new Ar(n.x16_1,n.y16_1,r)},s(qr).e17=function(n,r,t,a,e){var i=t2(c7(r,n.x16_1),n.x16_1-1|0),l=t2(c7(t,n.y16_1),n.y16_1-1|0),u=h0((n.x16_1-i|0)-c7(a,n.x16_1)|0,1),v=h0((n.y16_1-l|0)-c7(e,n.y16_1)|0,1),f=new Int32Array(w(u,v)),_=0;if(_<v)do{var h=_;_=_+1|0;var c=n.z16_1,d=w(h,u),g=w(l+h|0,n.x16_1)+i|0,k=(w(l+h|0,n.x16_1)+i|0)+u|0,p=c;i2(p,f,d,g,k)}while(_<v);return new Ar(u,v,f)};var Pr;function vC(){return Pr}function z_(){return Kt(),F_}function Cm(){return Kt(),O_}function Im(){return Kt(),D_}function xm(){return Kt(),N_}function x0(n,r,t,a,e,i,l,u,v,f,_){v=v===o?-1:v,f=f===o?!1:f,_=_===o?!1:_,this.so_1=n,this.to_1=r,this.uo_1=t,this.vo_1=a,this.wo_1=e,this.xo_1=i,this.yo_1=l,this.zo_1=u,this.ap_1=v,this.bp_1=f,this.cp_1=_}s(x0).toString=function(){return"FramePiece(part="+this.so_1.toString()+", colorId="+this.to_1+", x="+this.uo_1+", y="+this.vo_1+", w="+this.wo_1+", h="+this.xo_1+", top="+this.yo_1+", step="+this.zo_1+", corner="+this.ap_1+", turn="+this.bp_1+", stand="+this.cp_1+")"},s(x0).hashCode=function(){var n=this.so_1.hashCode();return n=w(n,31)+this.to_1|0,n=w(n,31)+this.uo_1|0,n=w(n,31)+this.vo_1|0,n=w(n,31)+this.wo_1|0,n=w(n,31)+this.xo_1|0,n=w(n,31)+this.yo_1|0,n=w(n,31)+this.zo_1|0,n=w(n,31)+this.ap_1|0,n=w(n,31)+b2(this.bp_1)|0,n=w(n,31)+b2(this.cp_1)|0,n},s(x0).equals=function(n){return this===n?!0:!(!(n instanceof x0)||!this.so_1.equals(n.so_1)||this.to_1!==n.to_1||this.uo_1!==n.uo_1||this.vo_1!==n.vo_1||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1||this.yo_1!==n.yo_1||this.zo_1!==n.zo_1||this.ap_1!==n.ap_1||this.bp_1!==n.bp_1||this.cp_1!==n.cp_1)};function G_(n,r){for(var t=0,a=0,e=n.f17_1.j();e.k();){var i=e.l();if(i.zo_1!==4)for(var l=H1().n13(i).j();l.k();){var u=l.l(),v=t,f=r(u);t=Math.min(v,f);var _=a,h=r(u);a=Math.max(_,h)}}return(a-t|0)+1|0}function Am(n){return n.zb_1}function qm(n){return n.ac_1}function Rn(n,r,t,a,e,i,l,u,v,f,_,h){h=h===o?!1:h;for(var c=t,d=n.j17(e,u,h).j();d.k();){var g=d.l(),k=g.qb(),p=g.rb();r.i(l?new x0(p,v,c,a,k,i,f,_):new x0(p,v,a,c,i,k,f,_)),c=c+k|0}}function W_(n,r,t,a,e,i,l){l=l===o?!1:l;for(var u=f0([E(-1,-1),E(t-2|0,-1),E(-1,a-2|0),E(t-2|0,a-2|0)]).j();u.k();){var v=u.l(),f=v.qb(),_=v.rb();r.i(new x0(io(),e,f,_,3,3,i,0))}if(l)return x6(n,r,2,-1,t-4|0,!0,e,i,0),x6(n,r,2,a-1|0,t-4|0,!0,e,i,0),x6(n,r,2,-1,a-4|0,!1,e,i,0),x6(n,r,2,t-1|0,a-4|0,!1,e,i,0),F;Rn(n,r,2,-1,t-4|0,2,!0,n.sm_1,e,i,0),Rn(n,r,2,a-1|0,t-4|0,2,!0,n.sm_1,e,i,0),Rn(n,r,2,-1,a-4|0,2,!1,n.sm_1,e,i,0),Rn(n,r,2,t-1|0,a-4|0,2,!1,n.sm_1,e,i,0)}function U_(n,r,t,a,e,i){for(var l=n.k17(e,i),u=(l-8|0)/24|0,v=e+l|0,f=i+10|0,_=v+10|0,h=(_-f|0)===40?Bo():Co(),c=n.l17(t).j();c.k();){var d=c.l();r.i(new x0(qi(),11,d-4|0,-1,8,2,e,4));var g=0;if(g<u)do{var k=g;g=g+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.i(new x0(Pi(),11,d-4|0,m,8,1,(e+8|0)+w(24,k)|0,4))}while(p<=0)}while(g<u);r.i(new x0(W8(),11,d-4|0,-1,8,1,v,4)),r.i(new x0(W8(),11,d-4|0,0,8,1,v,4)),r.i(new x0(b6(),11,d-1|0,-1,2,2,_,4,o,!0));for(var y=new Int32Array([-2,-1,1,2]),b=0,C=y.length;b<C;){var B=y[b];b=b+1|0,r.i(new x0(Si(),11,(d+B|0)-1|0,0,2,1,_,4,o,!0))}r.i(new x0(Eo(),11,d-3|0,1,6,3,v+20|0,4));for(var I=new Int32Array([-3,3]),x=0,q=I.length;x<q;){var A=I[x];x=x+1|0,r.i(new x0(h,11,(d+A|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.i(new x0(b6(),11,(d+A|0)-1|0,-2,2,2,f,4,o,!0)),r.i(new x0(Si(),11,(d+A|0)-1|0,-1,2,1,_,4,o,!0))}}for(var j=new Int32Array([2,t-4|0]),R=0,L=j.length;R<L;){var T=j[R];R=R+1|0,r.i(new x0(G8(),11,T,a-1|0,2,2,e,4));var O=0;if(O<=u)do{var M=O;O=O+1|0,r.i(new x0(bo(),11,T,a-1|0,2,2,(e+8|0)+w(24,M)|0,4))}while(M!==u)}}function X_(n,r,t,a,e){_g(r,Sm(e));for(var i={_v:1},l=n.l17(t).j(),u=0;l.k();){var v=u;u=u+1|0;var f=l.l(),_=n.m17((f-4|0)-i._v|0,n.tm_1);A5(r,a,i,e,v===0?Kh(_):_),A5(r,a,i,e,K2(E(8,W8())))}A5(r,a,i,e,n.m17((t-1|0)-i._v|0,n.tm_1))}function x6(n,r,t,a,e,i,l,u,v){for(var f=t,_=n.n17(e,n.um_1),h=(_??o0()).j();h.k();){var c=h.l(),d=c.qb(),g=c.rb();r.i(i?new x0(g,l,f,a,d,2,u,v):new x0(g,l,a,f,2,d,u,v)),f=f+d|0}}function Pm(n,r,t,a,e,i){var l=V(),u=Math.max(r,4),v=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,A6(H1(),l,0,0,u-1|0,v-1|0,a,8-w(24,h+1|0)|0,2,z8(),H1().tm_1,(h%2|0)===0)}while(_<f);return i&&A6(H1(),l,0,0,u-1|0,v-1|0,a,(8-w(24,f)|0)-8|0,3,za(),H1().xm_1),l.y3()}function Jt(n,r,t){this.o17_1=n,this.p17_1=r,this.q17_1=t}s(Jt).toString=function(){return"KitLine(part="+this.o17_1.toString()+", colorId="+this.p17_1+", quantity="+this.q17_1+")"},s(Jt).hashCode=function(){var n=this.o17_1.hashCode();return n=w(n,31)+this.p17_1|0,n=w(n,31)+this.q17_1|0,n},s(Jt).equals=function(n){return this===n?!0:!(!(n instanceof Jt)||!this.o17_1.equals(n.o17_1)||this.p17_1!==n.p17_1||this.q17_1!==n.q17_1)};function e3(n,r,t,a){this.f17_1=n,this.g17_1=r,this.h17_1=t,this.i17_1=a}s(e3).r17=function(){return this.f17_1.o()},s(e3).s17=function(){return G_(this,Am)},s(e3).t17=function(){return G_(this,qm)},s(e3).u17=function(){for(var n=0,r=this.g17_1.j();r.k();){var t=r.l(),a=n,e=W().zk_1.t1(t.p17_1),i;e==null?i=null:i=W().bo(t.o17_1,e);var l=i;n=a+t.q17_1*(l??t.o17_1.sj_1)}return n},s(e3).v17=function(){for(var n=0,r=this.g17_1.j();r.k();){var t=r.l(),a=n,e=W().zk_1.t1(t.p17_1),i;e==null?i=null:i=W().co(t.o17_1,e);var l=i;n=a+t.q17_1*(l??t.o17_1.tj_1)}return n},s(e3).w17=function(){return this.x17(Dt())},s(e3).x17=function(n){var r=C2();r.s6(`<INVENTORY>
`);for(var t=this.g17_1.j();t.k();){var a=t.l();r.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+a.o17_1.jj_1+`</ITEMID>
    <COLOR>`+a.p17_1+`</COLOR>
`),r.s6("    <MINQTY>"+a.q17_1+`</MINQTY>
    <CONDITION>`+n.wh_1+`</CONDITION>
  </ITEM>
`)}return r.s6(`</INVENTORY>
`),r.toString()},s(e3).y17=function(n,r,t){var a=C2(),e=I7(this.g17_1),i=e==null?null:e.p17_1,l;if(i==null)l=null;else{var u=W().zk_1.t1(i);l=u==null?null:u.fh_1}var v=l,f=v??"Color "+i;a.s6("Frame "+this.h17_1+" x "+this.i17_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.g17_1.j();h.k();){var c=h.l(),d=_;_=d+1|0;var g=R0(d)+1|0,k=W().zk_1.t1(c.p17_1),p=k==null?null:k.fh_1;a.s6(""+g+". "+c.q17_1+" x "+c.o17_1.kj_1+" ("+c.o17_1.jj_1+"), "+(p??f)+`
`)}return a.toString()};function A6(n,r,t,a,e,i,l,u,v,f,_,h){h=h===o?!1:h,r.i(new x0(f,l,t,a,2,2,u,v,1)),r.i(new x0(f,l,e,a,2,2,u,v,2)),r.i(new x0(f,l,e,i,2,2,u,v,3)),r.i(new x0(f,l,t,i,2,2,u,v,0)),Rn(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,l,u,v,h),Rn(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,l,u,v,h),Rn(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,l,u,v,h),Rn(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,l,u,v,h)}function Mm(n,r,t,a){var e=V();Rn(H1(),e,-1,t,r+2|0,1,!0,H1().tm_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var l=i;i=i+-1|0;for(var u=new Int32Array([-1,r]),v=0,f=u.length;v<f;){var _=u[v];v=v+1|0,e.i(new x0(Mi(),a,_,l,1,1,w(-((t-1|0)-l|0)|0,24),2))}}while(0<=i);return Rn(H1(),e,-1,-1,r+2|0,1,!0,H1().tm_1,a,w(-t|0,24),2),Rn(H1(),e,-1,-1,r+2|0,1,!0,H1().xm_1,a,w(-t|0,24)-8|0,3),e.y3()}function jm(n,r,t){switch(r){case 0:return t?E("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):E("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return E("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?E("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):E("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return E("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function Sm(n){return function(r){return r.zo_1===2&&r.yo_1===n&&r.vo_1===-1&&r.xo_1===1&&r.ap_1<0}}function A5(n,r,t,a,e){for(var i=e.j();i.k();){var l=i.l(),u=l.qb(),v=l.rb();n.i(new x0(v,r,t._v,-1,u,1,a,2)),t._v=t._v+u|0}}function ee(n){this.z17_1=n}s(ee).p2=function(){return this.z17_1.j()},s(ee).nq=function(n){return E(n.so_1,n.to_1)},s(ee).q2=function(n){return this.nq(n)};function Rm(n){return n.o17_1.y1_1}function Tm(n){return n.p17_1}function T2(){q5=this,this.jm_1=f0([11,1,86,85,88,2,69,5,7]),this.km_1=0,this.lm_1=1,this.mm_1=2,this.nm_1=3,this.om_1="1 0 0 0 1 0 0 0 1",this.pm_1="0 0 1 0 1 0 -1 0 0",this.qm_1="0 1 0 0 0 1 1 0 0";var n=this;n.rm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.sm_1=f0([E(16,to()),E(12,ao()),E(8,qi()),E(6,N8()),E(4,eo())]),this.tm_1=f0([E(8,Pi()),E(6,lo()),E(4,uo()),E(2,so()),E(1,Mi())]),this.um_1=U2(this.sm_1,f0([E(3,co()),E(2,G8())])),this.vm_1=f0([E(8,wo()),E(6,go()),E(4,ko()),E(2,po()),E(1,mo())]),this.wm_1=11,this.xm_1=f0([E(8,vo()),E(6,fo()),E(4,oo()),E(2,_o()),E(1,ho())]),this.ym_1=32,this.zm_1=4,this.an_1=12}s(T2).a18=function(n){return n.xj_1.equals(R2())||!n.yj_1.equals(Ga())},s(T2).b18=function(n,r,t){if(n.xj_1.equals(R2()))return E(r,t);var a=n.yj_1.zn(),e=a??16;return E(w(((r+e|0)-1|0)/e|0,e),w(((t+e|0)-1|0)/e|0,e))},s(T2).j17=function(n,r,t){if(n<=0)return o0();var a=C7(r);if(t&&n>=3)return U2(U2(K2(a),this.m17(n-2|0,r)),K2(a));for(var e=V(),i=n,l=r.j();l.k();)for(var u=l.l();i>=u.zb_1;)e.i(u),i=i-u.zb_1|0;return e},s(T2).m17=function(n,r,t,a){return t=t===o?!1:t,a===o?this.j17(n,r,t):a.j17.call(this,n,r,t)},s(T2).dn=function(n,r,t){var a=n.jk_1.sl_1,e;if(a==null)return o0();e=a;var i=e;if(!this.a18(n))return o0();var l=this.b18(n,r,t),u=l.qb(),v=l.rb();return n.xj_1.equals(R2())?Mm(this,r,t,i):n.yj_1.zn()!=null?this.d18(u,v,i,1,!0,n.jk_1.tl_1):n.yj_1.equals(a3())?this.c18(u,v,i,40,2,n.jk_1.tl_1):this.c18(u,v,i,16,1,n.jk_1.tl_1)},s(T2).bn=function(n,r,t){if(n.jk_1.sl_1==null||n.xj_1.equals(R2())||n.yj_1.zn()==null)return null;for(var a=this.b18(n,r,t),e=a.qb(),i=a.rb(),l=0,u=w(r,t),v=z6(u);l<u;){var f=l,_=f%r|0,h=f/r|0;v[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),l=l+1|0}return v},s(T2).k17=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},s(T2).l17=function(n){if(n<32)return K2(n/2|0);var r=w((n/4|0)/16|0,16)+6|0;return f0([r,n-r|0])},s(T2).n17=function(n,r){if(n===0)return o0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.n17(n-a.zb_1|0,r);if(e!=null)return U2(K2(a),e)}}return null},s(T2).d18=function(n,r,t,a,e,i){var l=V();W_(H1(),l,n,r,t,16,!0),A6(H1(),l,-1,-1,n,r,t,8,1,yo(),H1().vm_1);for(var u=f0([E(-1,-1),E(n-1|0,-1),E(-1,r-1|0),E(n-1|0,r-1|0)]).j();u.k();){var v=u.l(),f=v.qb(),_=v.rb();l.i(new x0(G8(),t,f,_,2,2,0,1))}x6(H1(),l,1,-1,n-2|0,!0,t,0,1),x6(H1(),l,1,r-1|0,n-2|0,!0,t,0,1),x6(H1(),l,1,-1,r-2|0,!1,t,0,1),x6(H1(),l,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var d=h;h=h+1|0,A6(H1(),l,-1,-1,n,r,t,w(-24,d+1|0),2,z8(),H1().tm_1,(d%2|0)===0)}while(h<c);if(e){var g=H1(),k=Math.max(a,1);A6(g,l,-1,-1,n,r,t,w(-24,k)-8|0,3,za(),H1().xm_1)}return A6(H1(),l,0,0,n-1|0,r-1|0,t,-8,3,za(),H1().xm_1),i&&(X_(H1(),l,n,t,-24),U_(H1(),l,n,r,24,-24)),l.y3()},s(T2).c18=function(n,r,t,a,e,i){var l=V();W_(H1(),l,n,r,t,a);var u=Nn(A4(16,n),16),v=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;v=v+_|0;var c=Nn(A4(0,r),16),d=c.v_1,g=c.w_1,k=c.x_1;if(k>0&&d<=g||k<0&&g<=d)do{var p=d;d=d+k|0;for(var m=new Int32Array([3,11]),y=0,b=m.length;y<b;){var C=m[y];y=y+1|0,l.i(new x0(N8(),t,h-3|0,p+C|0,6,2,a,1))}}while(p!==g)}while(h!==f);var B=Nn(A4(16,r),16),I=B.v_1,x=B.w_1,q=B.x_1;if(q>0&&I<=x||q<0&&x<=I)do{var A=I;I=I+q|0;var j=Nn(A4(0,n),16),R=j.v_1,L=j.w_1,T=j.x_1;if(T>0&&R<=L||T<0&&L<=R)do{var O=R;R=R+T|0;for(var M=new Int32Array([3,11]),N=0,G=M.length;N<G;){var U=M[N];N=N+1|0,l.i(new x0(N8(),t,O+U|0,A-3|0,2,6,a,1))}}while(O!==L)}while(A!==x);var z=0;if(z<e)do{var X=z;z=z+1|0,A6(H1(),l,-1,-1,n,r,t,a-w(24,X+1|0)|0,2,z8(),H1().tm_1,(X%2|0)===0)}while(z<e);return A6(H1(),l,-1,-1,n,r,t,(a-w(24,e)|0)-8|0,3,za(),H1().xm_1),i&&(X_(H1(),l,n,t,a-24|0),U_(H1(),l,n,r,a+8|0,a-24|0)),l.y3()},s(T2).e18=function(n,r,t,a,e,i){if(i){var l=Math.max(n,12),u=Math.max(r,12),v=Math.max(a,1);return this.d18(l,u,t,v,e,!0)}return Pm(this,n,r,t,a,e)},s(T2).f18=function(n,r,t,a,e,i){for(var l=this.e18(n,r,t,a,e,i),u=new ee(l),v=Pe(u),f=M1(v.o()),_=v.w1().j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=new Jt(c.zb_1,c.ac_1,d);f.i(g)}var k=f,p=Rm,m=S0(k,Aa([p,Tm])),y=i?12:4,b=Math.max(n,y),C=Math.max(r,y);return new e3(l,m,b,C)},s(T2).g18=function(n,r){var t=w2().p13(r.to_1),a=Q1.n12(r.so_1),e=n.li_1.xj_1.equals(R2());if(r.ap_1>=0){var i=w((w(2,r.uo_1)+1|0)-n.mi_1|0,10),l=w(n.ni_1-(w(2,r.vo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.yo_1+" "+l+" "+this.rm_1[r.ap_1]+" "+a}var u=w((w(2,r.uo_1)+r.wo_1|0)-n.mi_1|0,10),v=e?0:w(n.ni_1-(w(2,r.vo_1)+r.xo_1|0)|0,10);return"1 "+t+" "+u+" "+r.yo_1+" "+v+" "+(r.cp_1?"0 1 0 0 0 1 1 0 0":r.bp_1||r.xo_1>r.wo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},s(T2).n13=function(n){if(n.ap_1<0){var r=A4(n.vo_1,n.vo_1+n.xo_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var l=i,u=A4(n.uo_1,n.uo_1+n.wo_1|0),v=M1(O1(u,10)),f=u.v_1,_=u.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,d=E(c,l);v.i(d)}while(h!==_);var g=v;H4(t,g)}while(i!==e);return t}var k;switch(n.ap_1){case 1:k=E(1,1);break;case 2:k=E(-1,1);break;case 3:k=E(-1,-1);break;default:k=E(1,-1);break}var p=k.qb(),m=k.rb();return f0([E(n.uo_1,n.vo_1),E(n.uo_1+p|0,n.vo_1),E(n.uo_1,n.vo_1+m|0)])},s(T2).h18=function(n){var r;if(n.li_1.xj_1.equals(R2())){for(var t=n.cj_1,a=V(),e=t.j();e.k();){var i=e.l();i.zo_1!==3&&a.i(i)}r=a}else{for(var l=n.cj_1,u=V(),v=l.j();v.k();){var f=v.l();f.zo_1===3&&u.i(f)}r=u}return r},s(T2).i18=function(n){for(var r=new Int32Array(4),t=this.h18(n).j();t.k();)for(var a=t.l(),e=this.n13(a).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),v=r[0],f=-l|0;r[0]=Math.max(v,f);var _=r[1],h=-u|0;r[1]=Math.max(_,h);var c=r[2],d=(l+1|0)-n.mi_1|0;r[2]=Math.max(c,d);var g=r[3],k=(u+1|0)-n.ni_1|0;r[3]=Math.max(g,k)}return r},s(T2).up=function(n,r,t){if(t&&!r)switch(n){case 0:return E("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return E("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return E("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?E("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):jm(this,n,r)};var q5;function H1(){return q5==null&&new T2,q5}function ie(n,r,t,a){this.a14_1=n,this.b14_1=r,this.c14_1=t,this.d14_1=a}function Lm(n,r){var t,a=r.oi_1,e;n:{for(var i=0,l=a.length;i<l;){var u=a[i];if(i=i+1|0,k2().v14_1.r(u)){e=!0;break n}}e=!1}return e?t=n.u14_1:t=n.s14_1,t}function H_(n,r){for(var t=s6(),a=r.oi_1,e=0,i=a.length;e<i;){var l=a[e];e=e+1|0,t.i(l)}for(var u=r.pi_1.j();u.k();){var v=u.l(),f=v.go_1.eh_1;t.i(f)}var _=r.zi_1;if(_!=null){t.i(_);for(var h=r.qi_1.j();h.k();){var c=h.l(),d=c.go_1.eh_1;t.i(d)}}for(var g=r.cj_1.j();g.k();){var k=g.l(),p=k.to_1;t.i(p)}for(var m=V(),y=t.j();y.k();){var b=y.l(),C,B=k2().t14_1;(D(B,r0)?B:o1()).r1(b)?C=!1:C=W().zk_1.t1(b)!=null,C&&m.i(b)}var I=m;if(I.m())return E(Lm(n,r),n.t14_1);for(var x=(256-n.u14_1.length|0)/3|0,q=n.u14_1.length,A=I.o(),j=Math.min(x,A),R=ca(n.u14_1,q+w(j,3)|0),L=i9(n.t14_1),T=0,O=kn(I,x).j();O.k();){var M=O.l(),N=T;T=N+1|0;var G=R0(N),U=xn(W().zk_1,M),z=k2().u14_1.length+w(G,3)|0;R[z]=X3(k2(),U,1),R[z+1|0]=X3(k2(),U,.72),R[z+2|0]=X3(k2(),U,1.16),L.r2(M,z)}for(var X=L.u1(),K=V(),Z=X.j();Z.k();){var $=Z.l(),Y=W().zk_1.t1($);Y==null||K.i(Y)}for(var J=K,H=Jh(I,x).j();H.k();){var Q=H.l(),e1=xn(W().zk_1,Q),n1;n:{var l1=J.j();if(!l1.k()){n1=null;break n}var S=l1.l();if(!l1.k()){n1=S;break n}var s1=S,a1=W().tn(e1,s1);do{var i1=l1.l(),_1=W().tn(e1,i1);g4(a1,_1)>0&&(S=i1,a1=_1)}while(l1.k());n1=S}var v1=n1;if(v1!=null){var k1=xn(L,v1.eh_1);L.r2(Q,k1)}}return E(R,L)}function X3(n,r,t){return P5(t,r.oh_1)<<16|P5(t,r.ph_1)<<8|P5(t,r.qh_1)}function Mr(n,r){this.j18_1=n,this.k18_1=r,this.l18_1=new Int8Array(w(this.j18_1,this.k18_1))}s(Mr).m18=function(n){return Y7(this.l18_1,l4(n))},s(Mr).n18=function(n,r,t,a,e){var i=Math.max(0,n),l=this.j18_1,u=n+t|0,v=Math.min(l,u),f=Math.max(0,r),_=this.k18_1,h=r+a|0,c=Math.min(_,h);if(i>=v)return F;var d=f;if(d<c)do{var g=d;d=d+1|0,Y7(this.l18_1,l4(e),w(g,this.j18_1)+i|0,w(g,this.j18_1)+v|0)}while(d<c)},s(Mr).z12=function(n,r,t,a){var e=N1(r-t),i=Math.max(0,e),l=this.k18_1-1|0,u=N1(r+t)+1|0,v=Math.min(l,u),f=i;if(f<=v)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var d=Math.sqrt(c),g=n-d-.5,k=Math.ceil(g),p=N1(k),m=Math.max(0,p),y=this.j18_1-1|0,b=n+d-.5,C=Math.floor(b),B=N1(C),I=Math.min(y,B);m<=I&&Y7(this.l18_1,l4(a),w(_,this.j18_1)+m|0,(w(_,this.j18_1)+I|0)+1|0)}while(_!==v)},s(Mr).o18=function(n,r,t,a,e){for(var i=n.toString(),l=w(w(i.length,4),a)-a|0,u=r-(l/2|0)|0,v=t-(w(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=I1(i,f);f=f+1|0;var c=k2().w14_1[a6(h,48)],d=0;if(d<5)do{var g=d;d=d+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,I1(c,w(g,3)+p|0)===49&&this.n18(u+w(p,a)|0,v+w(g,a)|0,a,a,e)}while(k<3)}while(d<5);u=u+w(4,a)|0}};function K_(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function jr(n){this.p18_1=n}s(jr).ha=function(n,r){return this.p18_1(n,r)},s(jr).compare=function(n,r){return this.ha(n,r)},s(jr).h2=function(){return this.p18_1},s(jr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(jr).hashCode=function(){return P1(this.h2())};function P5(n,r){return q1(N1(r*n),0,255)}function Fm(n,r){var t=n.q1(),a=r.q1();return b0(t,a)}function Sr(){M5=this,this.n14_1=0,this.o14_1=1,this.p14_1=2,this.q14_1=3,this.r14_1=4;var n=this,r=new Int32Array(4+w(W().wk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=W().wk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=R0(i);r[4+w(l,3)|0]=X3(k2(),e,1),r[(4+w(l,3)|0)+1|0]=X3(k2(),e,.72),r[(4+w(l,3)|0)+2|0]=X3(k2(),e,1.16)}n.s14_1=r;for(var u=this,v=Hh(U2(W().wk_1,W().xk_1)),f=h0(O1(v,10),16),_=en(f),h=v.j();h.k();){var c=h.l(),d=c.qb(),g=c.rb(),k=E(g.eh_1,4+w(d,3)|0);_.r2(k.zb_1,k.ac_1)}u.t14_1=_;for(var p=this,m=ca(this.s14_1,4+w(W().wk_1.o()+W().xk_1.o()|0,3)|0),y=0,b=W().xk_1.j();b.k();){var C=b.l(),B=y;y=B+1|0;var I=R0(B),x=4+w(W().wk_1.o()+I|0,3)|0;m[x]=X3(k2(),C,1),m[x+1|0]=X3(k2(),C,.72),m[x+2|0]=X3(k2(),C,1.16)}p.u14_1=m;for(var q=this,A=W().xk_1,j=ka(),R=A.j();R.k();){var L=R.l(),T=L.eh_1;j.i(T)}q.v14_1=j;var O=this;O.w14_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}s(Sr).x14=function(n,r){var t=n.li_1.xj_1.equals(R2()),a=H1().i18(n),e=(n.mi_1+a[0]|0)+a[2]|0,i=(n.ni_1+a[1]|0)+a[3]|0,l=r/e|0,u=(w(r,5)/6|0)/i|0,v=Math.min(l,u),f;if(t)f=v;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,d=Math.max(3,c),g=t?w(d,6)/5|0:d,k=d/2|0,p=Math.max(4,k),m=new Mr(w(e,d)+w(p,2)|0,w(i,g)+w(p,2)|0),y=p+w(a[0],d)|0,b=p+w(a[1],g)|0;m.m18(0);var C=d/24|0,B=Math.max(1,C),I=H_(this,n),x=I.qb(),q=I.rb(),A=n.zi_1,j;A==null?j=null:j=q.t1(A);var R=j;if(R!=null){for(var L=n.qi_1.j();L.k();){var T=L.l(),O=y+w(T.ho_1,d)|0,M=b+w(T.io_1,g)|0,N=w(T.jo_1,d),G=w(T.ko_1,g),U=q.t1(T.go_1.eh_1);m.n18(O,M,N,G,U??R)}var z=n.yi_1;if(z!=null&&!t){var X=0,K=z.length-1|0;if(X<=K)do{var Z=X;if(X=X+1|0,z[Z]){var $=Z%n.mi_1|0,Y=Z/n.mi_1|0,J=n.qi_1,H;n:{for(var Q=J.j();Q.k();){var e1=Q.l();if($>=e1.ho_1&&$<(e1.ho_1+e1.jo_1|0)&&Y>=e1.io_1&&Y<(e1.io_1+e1.ko_1|0)){H=e1;break n}}H=null}var n1=H,l1=y+($+.5)*d,S=b+(Y+.5)*g,s1=d*.3,a1;n1==null?a1=null:a1=q.t1(n1.go_1.eh_1);var i1=a1;m.z12(l1,S,s1,(i1??R)+2|0)}}while(X<=K)}}var _1=H1().h18(n).j();n:for(;_1.k();){var v1=_1.l(),k1=q.t1(v1.to_1),E1;if(k1==null)continue n;E1=k1;for(var f1=E1,g1=H1().n13(v1).j();g1.k();){var B1=g1.l(),h1=B1.qb(),p1=B1.rb();m.n18(y+w(h1,d)|0,b+w(p1,g)|0,d,g,f1)}v1.ap_1<0&&(m.n18(y+w(v1.uo_1,d)|0,b+w(v1.vo_1,g)|0,w(v1.wo_1,d),B,f1+1|0),m.n18(y+w(v1.uo_1,d)|0,b+w(v1.vo_1,g)|0,B,w(v1.xo_1,g),f1+1|0))}var j1=n.pi_1.j();n:for(;j1.k();){var d1=j1.l(),S1=q.t1(d1.go_1.eh_1),R1;if(S1==null)continue n;R1=S1;var A1=R1,y1=y+w(d1.ho_1,d)|0,w1=b+w(d1.io_1,g)|0,c1=w(d1.jo_1,d),L1=w(d1.ko_1,g);if(g0().x13(d1.fo_1,n.li_1)){var Z1=y1+c1/2,i0=w1+L1/2,a0=Math.min(c1,L1)/2-B;m.z12(Z1,i0,a0,A1+1|0);var n0=d/14|0,V1=Math.max(1,n0);m.z12(Z1,i0,a0-V1,A1),g0().q18(d1.fo_1,n.li_1)&&m.z12(Z1,i0,a0*.58,A1+2|0)}else{m.n18(y1+B|0,w1+B|0,c1-w(B,2)|0,L1-w(B,2)|0,A1+1|0);var c0=d/14|0,F1=Math.max(1,c0);if(m.n18((y1+B|0)+F1|0,(w1+B|0)+F1|0,c1-w(B+F1|0,2)|0,L1-w(B+F1|0,2)|0,A1),g0().q18(d1.fo_1,n.li_1)&&!t){var e0=0,W1=d1.ko_1;if(e0<W1)do{var J1=e0;e0=e0+1|0;var l0=0,u0=d1.jo_1;if(l0<u0)do{var s0=l0;l0=l0+1|0,m.z12(y1+(s0+.5)*d,w1+(J1+.5)*g,d*.3,A1+2|0)}while(l0<u0)}while(e0<W1)}}}return new ie(m.j18_1,m.k18_1,x,m.l18_1)},s(Sr).r18=function(n,r,t){return r=r===o?2880:r,t===o?this.x14(n,r):t.x14.call(this,n,r)},s(Sr).s18=function(n,r){var t=n.mi_1,a=n.ni_1,e=Math.max(t,a)+3|0,i=r/e|0,l=8192/e|0,u=Math.max(3,l),v=Math.min(14,u),f=q1(i,v,40),_=f>=10,h=_?4:16,c=f/10|0,d=Math.max(1,c),g=f+(f/2|0)|0,k=w(n.mi_1,f)/w(f,4)|0,p=Math.max(1,k),m=((n.wi_1.o()+p|0)-1|0)/p|0,y=w(m,f+6|0)+f|0,b=H_(this,n),C=b.qb(),B=b.rb(),I=new Mr((g+w(n.mi_1,f)|0)+f|0,(g+w(n.ni_1,f)|0)+y|0);I.m18(1);var x=0,q=n.ni_1;if(x<q)do{var A=x;x=x+1|0;var j=0,R=n.mi_1;if(j<R)n:do{var L=j;j=j+1|0;var T=n.yi_1;if((T==null?null:T[w(A,n.mi_1)+L|0])===!0)continue n;var O=n.oi_1[w(A,n.mi_1)+L|0],M=W().zk_1.t1(O),N;if(M==null)continue n;N=M;var G=N,U=g+w(L,f)|0,z=g+w(A,f)|0;if(I.n18(U,z,f,f,xn(B,O)),_){var X=n.wi_1.t1(O);I.o18(X??0,U+(f/2|0)|0,z+(f/2|0)|0,d,K_(this,G))}}while(j<R)}while(x<q);var K=0,Z=n.mi_1;if(K<=Z)do{var $=K;K=K+1|0,I.n18((g+w($,f)|0)-(($%16|0)===0?1:0)|0,g,($%16|0)===0?3:1,w(n.ni_1,f),($%16|0)===0?2:3)}while($!==Z);var Y=0,J=n.ni_1;if(Y<=J)do{var H=Y;Y=Y+1|0,I.n18(g,(g+w(H,f)|0)-((H%16|0)===0?1:0)|0,w(n.mi_1,f),(H%16|0)===0?3:1,(H%16|0)===0?2:3)}while(H!==J);var Q=0,e1=n.mi_1;if(Q<e1)do{var n1=Q;Q=Q+1|0,(n1===0||((n1+1|0)%h|0)===0)&&I.o18(n1+1|0,(g+w(n1,f)|0)+(f/2|0)|0,g/2|0,d,2)}while(Q<e1);var l1=0,S=n.ni_1;if(l1<S)do{var s1=l1;l1=l1+1|0,(s1===0||((s1+1|0)%h|0)===0)&&I.o18(s1+1|0,g/2|0,(g+w(s1,f)|0)+(f/2|0)|0,d,2)}while(l1<S);for(var a1=(g+w(n.ni_1,f)|0)+(f/2|0)|0,i1=n.wi_1.w1(),_1=Fm,v1=new jr(_1),k1=0,E1=S0(i1,v1).j();E1.k();){var f1=E1.l(),g1=k1;k1=g1+1|0;var B1=R0(g1);n:{var h1=f1.p1(),p1=f1.q1(),j1=W().zk_1.t1(h1),d1;if(j1==null)break n;d1=j1;var S1=d1,R1=g+w(w(B1%p|0,f),4)|0,A1=a1+w(B1/p|0,f+6|0)|0;I.n18(R1,A1,w(f,2),f,xn(B,h1)),I.o18(p1,R1+f|0,A1+(f/2|0)|0,d,K_(k2(),S1))}}return new ie(I.j18_1,I.k18_1,C,I.l18_1)},s(Sr).t18=function(n,r,t){return r=r===o?2880:r,t===o?this.s18(n,r):t.s18.call(this,n,r)},s(Sr).u18=function(n){return Ki.bw(n.a14_1,n.b14_1,n.c14_1,n.d14_1)};var M5;function k2(){return M5==null&&new Sr,M5}function j5(n,r,t,a){this.v18_1=n,this.w18_1=r,this.x18_1=t,this.y18_1=a;var e,i,l=this.w18_1;if(1<=l&&l<=256){var u=this.x18_1;i=1<=u?u<=256:!1}else i=!1;if(i?e=this.y18_1.length===w(this.w18_1,this.x18_1):e=!1,!e){var v="Invalid design";throw m1(t1(v))}}function $t(n){Ku(n,this),t0(this,$t)}function Rr(n){for(;n.a19_1<n.z18_1.length&&Ke(I1(n.z18_1,n.a19_1));)n.a19_1=n.a19_1+1|0}function S5(n,r,t){if(!Hw(n.z18_1,r,n.a19_1))throw N0("Check failed.");return n.a19_1=n.a19_1+r.length|0,t}function Om(n){for(var r=n.a19_1;n.a19_1<n.z18_1.length&&(es(I1(n.z18_1,n.a19_1))||$n("+-.eE",I1(n.z18_1,n.a19_1)));)n.a19_1=n.a19_1+1|0;return dt(v4(n.z18_1,r,n.a19_1))}function J_(n){n.a19_1=n.a19_1+1|0;for(var r=C2();;){var t=n.a19_1;n.a19_1=t+1|0;var a=I1(n.z18_1,t);if(a===34)return r.toString();if(a===92){var e=n.a19_1;n.a19_1=e+1|0;var i=I1(n.z18_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(H7(Je(v4(n.z18_1,n.a19_1,n.a19_1+4|0),16))),n.a19_1=n.a19_1+4|0):r.t6(i)}else r.t6(a)}}function Dm(n){if(n.b19_1=n.b19_1+1|0,!(n.b19_1<20))throw N0("Check failed.");n.a19_1=n.a19_1+1|0;var r=V();if(Rr(n),I1(n.z18_1,n.a19_1)===93)return n.a19_1=n.a19_1+1|0,n.b19_1=n.b19_1-1|0,r;n:for(;;){r.i(n.c19()),Rr(n);var t=n.a19_1;n.a19_1=t+1|0;var a=I1(n.z18_1,t);if(a===44)continue n;if(a===93)return n.b19_1=n.b19_1-1|0,r;throw N0(t1("array"))}}function Nm(n){if(n.b19_1=n.b19_1+1|0,!(n.b19_1<20))throw N0("Check failed.");n.a19_1=n.a19_1+1|0;var r=M0();if(Rr(n),I1(n.z18_1,n.a19_1)===125)return n.a19_1=n.a19_1+1|0,n.b19_1=n.b19_1-1|0,r;n:for(;;){if(Rr(n),I1(n.z18_1,n.a19_1)!==34)throw N0("Check failed.");var t=J_(n);Rr(n);var a=n.a19_1;if(n.a19_1=a+1|0,I1(n.z18_1,a)!==58)throw N0("Check failed.");var e=n.c19();r.r2(t,e),Rr(n);var i=n.a19_1;n.a19_1=i+1|0;var l=I1(n.z18_1,i);if(l===44)continue n;if(l===125)return n.b19_1=n.b19_1-1|0,r;throw N0(t1("object"))}}function $_(n,r){return m2(r,"; ",o,o,o,o,Um)}function R5(n,r,t){var a=X4("[\\u0000-\\u001F]+").h9(r," "),e=t1(o4(E2(a)?a:o1()));return W4(e,t)}function zm(n,r,t){var a=W().zk_1.t1(r),e;if(a==null)return A7(t);e=a;var i=e,l;n:{var u=t.j();if(!u.k()){l=null;break n}var v=u.l();if(!u.k()){l=v;break n}var f=v,_=W().zk_1.t1(f),h;_==null?h=null:h=W().sn(_.rh_1,_.sh_1,_.th_1,i);var c=h,d=c??34028235e31;do{var g=u.l(),k=W().zk_1.t1(g),p;k==null?p=null:p=W().sn(k.rh_1,k.sh_1,k.th_1,i);var m=p,y=m??34028235e31;g4(d,y)>0&&(v=g,d=y)}while(u.k());l=v}var b=l;return b??A7(t)}function T5(n,r){for(var t=new J2('"'),a=0,e=r.length;a<e;){var i=I1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):y2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function Y_(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),l=i.p1(),u=i.q1(),v=l!=null&&typeof l=="string"?l:null,f=v==null?null:hc(v),_,h=f;if((h==null?null:new a4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var d;if(u!=null&&typeof u=="string"){var g=te.m15(u),k;g==null?k=null:k=Gm(D4(),g,t);var p=k,m;if(p==null){var y;r:{for(var b=t.j();b.k();){var C=b.l(),B,I=t1(o4(E2(u)?u:o1()));if(Ba(C.fh_1,I,!0))B=!0;else{var x=w2().rr(C),q=t1(o4(E2(u)?u:o1()));B=Ba(x,q,!0)}if(B){y=C;break r}}y=null}m=y}else m=p;d=m}else if(u!=null&&typeof u=="number"){var A;r:{for(var j=t.j();j.k();){var R=j.l();if(R.eh_1===N1(u)){A=R;break r}}A=null}d=A}else d=null;var L=d,T;if(L==null)continue n;T=L;var O=T,M=new a4(c),N=O.eh_1;a.r2(M,N)}}function Gm(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,l;n:{for(var u=t.j();u.k();){var v=u.l();if(v.oh_1===a&&v.ph_1===e&&v.qh_1===i){l=v;break n}}l=null}var f=l;if(f!=null)return f;var _=R3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var d=c.l();if(!c.k()){h=d;break n}var g=d,k=W().sn(_[0],_[1],_[2],g);do{var p=c.l(),m=W().sn(_[0],_[1],_[2],p);g4(k,m)>0&&(d=p,k=m)}while(c.k());h=d}var y=h;return y??W().al_1}function Wm(n,r,t,a,e,i){for(var l=t2(r.o(),512),u=kn(r,l),v=M1(O1(u,10)),f=u.j();f.k();){var _=f.l(),h=_.length;v.i(h)}var c=new ue(v),d=Pe(c).w1(),g;n:{var k=d.j();if(!k.k()){g=null;break n}var p=k.l();if(!k.k()){g=p;break n}var m=p.q1();do{var y=k.l(),b=y.q1();g4(m,b)<0&&(p=y,m=b)}while(k.k());g=p}for(var C=g,B=q1(U0(C).p1(),1,512),I=X0(),x=kn(r,l).j();x.k();)for(var q=x.l(),A=0;A<C1(q);){var j=O2(q,A);A=A+1|0;var R=e.t1(new a4(j));if(R!=null){var L=I.t1(R),T=(L??0)+1|0;I.r2(R,T)}}var O=I.w1(),M;n:{var N=O.j();if(!N.k()){M=null;break n}var G=N.l();if(!N.k()){M=G;break n}var U=G.q1();do{var z=N.l(),X=z.q1();g4(U,X)<0&&(G=z,U=X)}while(N.k());M=G}for(var K=M,Z=K==null?null:K.p1(),$=Z??$h(e.v1()),Y=$??Y2(i).eh_1,J=0,H=w(t,a),Q=new Int32Array(H);J<H;){var e1=J,n1=e1%t|0,l1=e1/t|0,S=r.n(t2(w(l1,l)/a|0,l-1|0)),s1=w(n1,B)/t|0,a1;if(s1<S.length){var i1=e.t1(new a4(I1(S,s1)));a1=i1??Y}else a1=Y;Q[e1]=a1,J=J+1|0}return Q}function L5(n,r){this.z18_1=n,this.a19_1=r,this.b19_1=0}s(L5).c19=function(){if(Rr(this),this.a19_1>=this.z18_1.length)throw N0(t1("end"));var n=I1(this.z18_1,this.a19_1);return n===123?Nm(this):n===91?Dm(this):n===34?J_(this):n===116?S5(this,"true",!0):n===102?S5(this,"false",!1):n===110?S5(this,"null",null):Om(this)};function Tr(n){this.d19_1=n}s(Tr).ha=function(n,r){return this.d19_1(n,r)},s(Tr).compare=function(n,r){return this.ha(n,r)},s(Tr).h2=function(){return this.d19_1},s(Tr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Tr).hashCode=function(){return P1(this.h2())};function Um(n){return D4().j19(n)+" "+w2().rr(n)}function le(n){this.k19_1=n}s(le).p2=function(){return this.k19_1.j()},s(le).nq=function(n){return n},s(le).q2=function(n){return this.nq(n)};function Xm(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function ue(n){this.l19_1=n}s(ue).p2=function(){return this.l19_1.j()},s(ue).nq=function(n){return n},s(ue).q2=function(n){return this.nq(n)};function H3(){F5=this,this.e19_1=400,this.f19_1=300,this.g19_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.h19_1=126,this.i19_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}s(H3).m19=function(n){for(var r=g0().in(g0().hn(n),n),t=g0().gn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.i(i)}var l;if(a.m()){var u=g0().kn(n);l=u??g0().gn(n)}else l=a;for(var v=l,f=V(),_=v.j();_.k();){var h=_.l();n.ak_1.r(h.eh_1)||f.i(h)}var c;return f.m()?c=v:c=f,c},s(H3).j19=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+vn(Y6(r,16),6,48).toUpperCase()},s(H3).n19=function(n,r,t,a){return"Design: "+R5(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+$_(this,a)+"."},s(H3).o19=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+R5(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+$_(this,e)+".")},s(H3).p19=function(n,r,t,a){if(a.length!==w(r,t)){var e="Invalid grid";throw m1(t1(e))}for(var i=il(a),l=new le(i),u=Pe(l).w1(),v=Xm,f=new Tr(v),_=S0(u,f),h=M1(O1(_,10)),c=_.j();c.k();){var d=c.l(),g=d.p1();h.i(g)}for(var k=h,p=X0(),m=0,y=k.j();y.k();){var b=y.l(),C=m;m=C+1|0;var B=R0(C),I=new a4(B<89?I1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",B):xn(p,zm(D4(),b,p.u1())).a1_1);p.r2(b,I)}var x=C2();x.s6('{"name":').s6(T5(this,W4(n,60))).s6(',"palette":{');for(var q=p.w1(),A=V(),j=q.j();j.k();){var R=j.l(),L=p.w1(),T;n:{for(var O=L.j();O.k();){var M=O.l();if(M.q1().equals(R.q1())){T=M;break n}}throw B2("Collection contains no element matching the predicate.")}T.p1()===R.p1()&&A.i(R)}for(var N=0,G=A.j();G.k();){var U=G.l(),z=N;N=z+1|0;var X=R0(z),K=U.p1(),Z=U.q1().a1_1;X>0&&x.t6(44);var $=W().zk_1.t1(K),Y=$??W().al_1;x.s6(T5(D4(),X2(Z))).t6(58).s6(T5(D4(),D4().j19(Y)))}x.s6('},"rows":[');var J=0;if(J<t)do{var H=J;J=J+1|0,H>0&&x.t6(44),x.t6(34);var Q=0;if(Q<r)do{var e1=Q;Q=Q+1|0,x.t6(xn(p,a[w(H,r)+e1|0]).a1_1)}while(Q<r);x.t6(34)}while(J<t);return x.s6("]}").toString()},s(H3).q19=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var l="Invalid size";throw m1(t1(l))}if(!(e==null||e.length===w(r,t))){var u="Invalid grid";throw m1(t1(u))}var v;a.m()?v=W().wk_1:v=a;var f=v,_=this.r19(n),h;if(_==null)throw new $t("The AI didn't return a design. Try again or reword it.");h=_;var c=h,d=M0(),g;i==null?g=null:g=this.r19(i);var k=g,p=k==null?null:k.t1("palette"),m=p!=null&&D(p,r0)?p:null;m==null||Y_(D4(),m,f,d);var y=c.t1("palette"),b=y!=null&&D(y,r0)?y:null;b==null||Y_(D4(),b,f,d);var C=c.t1("name"),B=C!=null&&typeof C=="string"?C:null,I;B==null?I=null:I=R5(D4(),B,60);var x=I,q=x??"",A=c.t1("rows"),j=A!=null&&D(A,Y0)?A:null,R;if(j==null)R=null;else{for(var L=V(),T=j.j();T.k();){var O=T.l(),M=O!=null&&typeof O=="string"?O:null;M==null||L.i(M)}R=L}var N=R,G;if(N==null)G=null;else{for(var U=V(),z=N.j();z.k();){var X=z.l();C1(X)>0&&U.i(X)}G=U}var K=G,Z=c.t1("patches"),$=Z!=null&&D(Z,Y0)?Z:null;if(!(K==null||K.m())){if(d.m())throw new $t("The AI's design had no colors.");return new j5(q,r,t,Wm(this,K,r,t,d,f))}if(e!=null&&$!=null){var Y=e.slice(),J=0,H=kn($,400).j();n:for(;H.k();){var Q=H.l(),e1=Q!=null&&D(Q,r0)?Q:null,n1;if(e1==null)continue n;n1=e1;var l1=n1,S=(D(l1,r0)?l1:o1()).t1("x"),s1=S!=null&&typeof S=="number"?S:null,a1=s1==null?null:N1(s1),i1;if(a1==null)continue n;i1=a1;var _1=i1,v1=(D(l1,r0)?l1:o1()).t1("y"),k1=v1!=null&&typeof v1=="number"?v1:null,E1=k1==null?null:N1(k1),f1;if(E1==null)continue n;f1=E1;var g1=f1,B1=(D(l1,r0)?l1:o1()).t1("rows"),h1=B1!=null&&D(B1,Y0)?B1:null,p1;if(h1==null)p1=null;else{for(var j1=V(),d1=h1.j();d1.k();){var S1=d1.l(),R1=S1!=null&&typeof S1=="string"?S1:null;R1==null||j1.i(R1)}p1=j1}var A1=p1,y1;if(A1==null)continue n;y1=A1;for(var w1=y1,c1=0,L1=kn(w1,t).j();L1.k();){var Z1=L1.l(),i0=c1;c1=i0+1|0;var a0=R0(i0);r:{var n0=g1+a0|0;if(!(0<=n0&&n0<t))break r;for(var V1=0,c0=W4(Z1,r),F1=0;F1<C1(c0);){var e0=O2(c0,F1);F1=F1+1|0;var W1=V1;V1=W1+1|0;var J1=_1+W1|0,l0=d.t1(new a4(e0));0<=J1&&J1<r&&e0!==126&&l0!=null&&(Y[w(n0,r)+J1|0]=l0,J=J+1|0)}}}}if(J===0)throw new $t("The AI didn't change anything. Try describing the change differently.");return new j5(q,r,t,Y)}throw new $t("The AI's answer had no rows to build.")},s(H3).r19=function(n){if(n.length>6e5)return null;var r=Ma(n,123);if(r<0)return null;var t;try{var a=new L5(n,r).c19(),e=a!=null&&D(a,r0)?a:null;t=e}catch(v){var i;if(v instanceof Error){var l=v;i=nv(l)}else throw v;t=i}var u=t;return Qs(u)?null:u};var F5;function D4(){return F5==null&&new H3,F5}function Yt(n,r,t){this.s19_1=n,this.t19_1=r,this.u19_1=t}s(Yt).toString=function(){return"Grid(cols="+this.s19_1+", rows="+this.t19_1+", side="+this.u19_1+")"},s(Yt).hashCode=function(){var n=this.s19_1;return n=w(n,31)+this.t19_1|0,n=w(n,31)+this.u19_1|0,n},s(Yt).equals=function(n){return this===n?!0:!(!(n instanceof Yt)||this.s19_1!==n.s19_1||this.t19_1!==n.t19_1||this.u19_1!==n.u19_1)};function se(n,r,t,a,e,i){a=a===o?o0():a,e=e===o?1:e,i=i===o?16:i,this.bm_1=n,this.cm_1=r,this.dm_1=t,this.em_1=a,this.fm_1=e,this.gm_1=i}s(se).lq=function(n,r){var t=c2(this.em_1,w(r,this.fm_1)+n|0);return t??this.bm_1},s(se).hm=function(n,r){return this.lq((n%r|0)/this.gm_1|0,(n/r|0)/this.gm_1|0)};function q6(n){this.v19_1=n}s(q6).ha=function(n,r){return this.v19_1(n,r)},s(q6).compare=function(n,r){return this.ha(n,r)},s(q6).h2=function(){return this.v19_1},s(q6).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(q6).hashCode=function(){return P1(this.h2())};function ve(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[w(e,n)+a|0])!==!0:i=!1,i}function Hm(n,r){var t=n.q1(),a=r.q1();return b0(t,a)}function Km(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=b0(i,l)}return e}}function Lr(){O5=this,this.vl_1=f0([11,1,86,85,2,69,6,36,7,5,3,88]),this.wl_1=f0([11,86,1,6,7,2]),this.xl_1=f0([86,1,2,3,5,6,7,9,36]),this.yl_1=t6(U2(U2(this.vl_1,this.wl_1),this.xl_1)),this.zl_1=256}s(Lr).w19=function(n){return n.equals(jn())||n.zn()!=null},s(Lr).x19=function(n){switch(n.y1_1){case 0:return this.vl_1;case 2:return this.wl_1;case 4:return this.xl_1;default:return o0()}},s(Lr).y19=function(n,r,t){if(!this.w19(n))return null;var a=n.zn(),e=a??16,i=((r+e|0)-1|0)/e|0,l=Math.max(1,i),u=((t+e|0)-1|0)/e|0,v=Math.max(1,u);return new Yt(l,v,e)},s(Lr).am=function(n,r,t,a,e,i){if(!this.w19(e))return null;var l=this.x19(e),u=a.jk_1.ol_1,v;if(u==null)v=null;else{var f;l.r(u)?f=u:f=null,v=f}var _=v,h=_??this.z19(n,r,t,l,i),c=U0(this.y19(e,r,t)),d=a.jk_1.ql_1,g=w(c.s19_1,c.t19_1),k=M1(g),p=0;if(p<g)do{var m=p;p=p+1|0;var y=d.o()===g&&l.r(d.n(m))?d.n(m):h;k.i(y)}while(p<g);var b=k,C=new se(h,null,0,b,c.s19_1,c.u19_1);if(!a.jk_1.pl_1)return C;for(var B={_v:0},I=0,x=n.length,q=z6(x);I<x;){var A=I,j;(i==null?null:i[A])!==!0?j=n[A]===C.hm(A,r):j=!1;var R=j;R&&(B._v=B._v+1|0),q[A]=R,I=I+1|0}var L=q;return new se(h,B._v>0?L:null,B._v,b,c.s19_1,c.u19_1)},s(Lr).z19=function(n,r,t,a,e){if(a.m())return W().al_1.eh_1;var i=X0(),l=0,u=0;if(u<t)do{var v=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!ve(r,t,e,_,v))continue n;var h=!ve(r,t,e,_-1|0,v)||!ve(r,t,e,_+1|0,v)||!ve(r,t,e,_,v-1|0)||!ve(r,t,e,_,v+1|0);if(!h)continue n;l=l+1|0;var c=n[w(v,r)+_|0],d=i.t1(c),g=(d??0)+1|0;i.r2(c,g)}while(f<r)}while(u<t);if(l===0)return Y2(a);var k=i.w1(),p=Hm,m=new q6(p),y=Km(m),b=new q6(y),C=U0(Yh(k,b)).p1();if(a.r(C))return C;var B;n:{var I=a.j();if(!I.k()){B=null;break n}var x=I.l();if(!I.k()){B=x;break n}var q=x,A=i.t1(q),j=A??0;do{var R=I.l(),L=i.t1(R),T=L??0;g4(j,T)<0&&(x=R,j=T)}while(I.k());B=x}var O=U0(B),M=i.t1(O);if(w(M??0,4)>=l)return O;var N=W().zk_1.t1(C),G;if(N==null)return Y2(a);G=N;var U=G,z;n:{var X=a.j();if(!X.k()){z=null;break n}var K=X.l();if(!X.k()){z=K;break n}var Z=K,$=W().zk_1.t1(Z),Y;$==null?Y=null:Y=W().tn(U,$);var J=Y,H=J??34028235e31;do{var Q=X.l(),e1=W().zk_1.t1(Q),n1;e1==null?n1=null:n1=W().tn(U,e1);var l1=n1,S=l1??34028235e31;g4(H,S)>0&&(K=Q,H=S)}while(X.k());z=K}return U0(z)};var O5;function P6(){return O5==null&&new Lr,O5}var Q_;function M6(){if(Q_)return F;Q_=!0,Z_=new Fr("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),V_=new Fr("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),nh=new Fr("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),rh=new Fr("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),th=new Fr("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),ah=new Fr("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var Z_,V_,nh,rh,th,ah;function Jm(){return M6(),[Qm(),Zm(),uh(),Vm(),ny(),ry()]}function $m(){return M6(),D5==null&&(D5=S4(Jm())),D5}var D5;function Fr(n,r,t,a,e,i){K1.call(this,n,r),this.c1a_1=t,this.d1a_1=a,this.e1a_1=e,this.f1a_1=i}function Or(){}s(Or).g1a=function(n,r){for(var t=C2(),a=0,e=n.length;a<e;){var i=I1(n,a);a=a+1|0;var l=j2(i),u=l<32||(127<=l?l<=159:!1)||l===8232||l===8233||(8234<=l?l<=8238:!1)||(8294<=l?l<=8297:!1)||l===65279||Fg(i);t.t6(u?32:i)}var v=t.toString(),f=t1(o4(E2(v)?v:o1())),_=X4("\\s+").h9(f," "),h=W4(_,60),c=t1(o4(E2(h)?h:o1())),d;return C1(c)===0?d=r:d=c,d},s(Or).l14=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.g1a(n,r):t.g1a.call(this,n,r)},s(Or).h1a=function(n){var r=this.l14(n).toLowerCase(),t=X4("[^a-z0-9]+").h9(r,"_"),a=J9(W4(J9(t,w4([95])),32),w4([95])),e;return C1(a)===0?e="studcraft_mosaic":e=a,e},s(Or).i1a=function(n,r,t){return this.h1a(n)+"_"+r.mi_1+"x"+r.ni_1+"_"+t.d1a_1+"."+t.e1a_1},s(Or).j1a=function(n){for(var r=this.l14(n),t=M1(C1(r)),a=0;a<C1(r);){var e=O2(r,a);a=a+1|0;var i,l=j2(e);32<=l&&l<=126?i=e:i=63;var u=new a4(i);t.i(u)}return"StudCraft mosaic: "+m2(t,"")};var i3;function fC(){return i3}function eh(n,r){return r.li_1.xj_1.equals(R2())}function d7(n,r,t){return w(t-r.mi_1|0,10)}function w7(n,r,t){return w(r.ni_1-t|0,10)}function D0(n,r,t){r.s6(t).s6(`\r
`)}function fe(n,r,t,a){D0(n,r,"0 FILE "+t),D0(n,r,"0 "+i3.j1a(a)),D0(n,r,"0 Name: "+t),D0(n,r,"0 Author: StudCraft")}function ih(n,r,t){for(var a=t.qi_1.j();a.k();){var e=a.l();D0(Q1,r,Q1.k1a(t,e))}for(var i=t.ri_1.j();i.k();){var l=i.l();D0(Q1,r,Q1.l1a(t,l))}}function Dr(n){this.m1a_1=n}s(Dr).ha=function(n,r){return this.m1a_1(n,r)},s(Dr).compare=function(n,r){return this.ha(n,r)},s(Dr).h2=function(){return this.m1a_1},s(Dr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Dr).hashCode=function(){return P1(this.h2())};function lh(n){var r=w(N1(n)/16|0,16);return r+q1(N1(n-r+.5),3,13)|0}function Ym(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function l3(){this.i12_1="1 0 0 0 1 0 0 0 1",this.j12_1="0 0 1 0 1 0 -1 0 0",this.k12_1=8,this.l12_1=26,this.m12_1=24}s(l3).n12=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.jj_1+".dat"}},s(l3).n1a=function(n,r){var t=w2().p13(r.go_1.eh_1),a=d7(this,n,w(2,r.ho_1)+r.jo_1|0),e=g0().o1a(r.fo_1,n.li_1);if(eh(this,n))return"1 "+t+" "+a+" "+w(-((n.ni_1-1|0)-r.io_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=w7(this,n,w(2,r.io_1)+r.ko_1|0),l=r.ko_1>r.jo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+l+" "+e},s(l3).k1a=function(n,r){var t;switch(r.fo_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=d7(this,n,w(2,r.ho_1+t|0)),e=w7(this,n,w(2,r.io_1+t|0));return"1 "+w2().p13(r.go_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.n12(r.fo_1)},s(l3).l1a=function(n,r){var t=w2().p13(11),a;return r.gu_1?a="1 "+t+" "+d7(this,n,w(2,lh(r.eu_1)))+" 26 "+w7(this,n,w(2,N1(r.fu_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+d7(this,n,w(2,N1(r.eu_1)))+" 26 "+w7(this,n,w(2,lh(r.fu_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},s(l3).p1a=function(n,r,t){var a=C2();fe(Q1,a,t,n),r.qi_1.m()||(ih(Q1,a,r),D0(Q1,a,"0 STEP"));var e;if(eh(Q1,r)){for(var i=r.cj_1,l=V(),u=i.j();u.k();){var v=u.l();v.zo_1===0&&l.i(v)}e=l}else e=o0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();D0(Q1,a,H1().g18(r,h))}D0(Q1,a,"0 STEP")}var c=Eu(r.pi_1.o()),d=r.ti_1.j();n:for(;d.k();){var g=d.l();if(g.zp_1)continue n;for(var k=g.aq_1,p=V(),m=k.j();m.k();){var y=m.l();y.lo_1>=1&&c.i(y.eo_1)&&p.i(y)}var b=p;if(b.m())continue n;for(var C=b.j();C.k();){var B=C.l();D0(Q1,a,Q1.n1a(r,B))}D0(Q1,a,"0 STEP")}for(var I=r.pi_1,x=V(),q=I.j();q.k();){var A=q.l();c.i(A.eo_1)&&x.i(A)}var j=x;if(!j.m()){for(var R=j.j();R.k();){var L=R.l();D0(Q1,a,Q1.n1a(r,L))}D0(Q1,a,"0 STEP")}for(var T=Qh(r.cj_1,t6(f)),O=M0(),M=T.j();M.k();){var N=M.l(),G=N.zo_1,U=O.t1(G),z;if(U==null){var X=V();O.r2(G,X),z=X}else z=U;var K=z;K.i(N)}for(var Z=O.w1(),$=Ym,Y=new Dr($),J=S0(Z,Y).j();J.k();){for(var H=J.l().q1(),Q=H.j();Q.k();){var e1=Q.l();D0(Q1,a,H1().g18(r,e1))}D0(Q1,a,"0 STEP")}return D0(Q1,a,"0 NOFILE"),a.toString()},s(l3).q1a=function(n,r,t,a){return t=t===o?i3.h1a(n)+".ldr":t,a===o?this.p1a(n,r,t):a.p1a.call(this,n,r,t)},s(l3).r1a=function(n,r){var t=C2(),a=i3.h1a(n)+".mpd";fe(Q1,t,a,n),r.qi_1.m()||(D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),D0(Q1,t,"0 STEP")),D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),D0(Q1,t,"0 STEP"),r.cj_1.m()||(D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),D0(Q1,t,"0 STEP")),D0(Q1,t,"0 NOFILE"),r.qi_1.m()||(fe(Q1,t,"backing_frame.ldr",n+" backing"),ih(Q1,t,r),D0(Q1,t,"0 NOFILE")),fe(Q1,t,"mosaic_surface.ldr",n+" surface");for(var e=r.pi_1.j();e.k();){var i=e.l();D0(Q1,t,Q1.n1a(r,i))}if(D0(Q1,t,"0 NOFILE"),!r.cj_1.m()){fe(Q1,t,"mosaic_frame.ldr",n+" frame");for(var l=r.cj_1.j();l.k();){var u=l.l();D0(Q1,t,H1().g18(r,u))}D0(Q1,t,"0 NOFILE")}return t.toString()},s(l3).s1a=function(n){return((n.pi_1.o()+n.qi_1.o()|0)+n.ri_1.o()|0)+n.cj_1.o()|0};var Q1;function oC(){return Q1}function N5(){}s(N5).k14=function(n,r){var t=new Int8Array([-17,-69,-65]),a=gt(Q1.p1a(n,r,i3.h1a(n)+".io")),e=Hl([t,a]),i='{"version":"2.26.10_1","total_parts":'+Q1.s1a(r)+',"parts_db_version":200}';return Xi.aw(f0([E("model.ldr",e),E("thumbnail.png",k2().u18(k2().x14(r,512))),E("errorPartList.err",gt("[]")),E(".info",gt(i))]))};var z5;function _C(){return z5}function g7(){}s(g7).i1a=function(n,r,t){return i3.i1a(n,r,t)},s(g7).t1a=function(n,r,t){var a;switch(t.y1_1){case 0:a=k2().u18(k2().r18(r));break;case 1:a=k2().u18(k2().t18(r));break;case 2:a=$4.k14(n,r);break;case 3:a=z5.k14(n,r);break;case 4:a=gt(Q1.q1a(n,r));break;case 5:a=gt(Q1.r1a(n,r));break;default:yn();break}return a};var oe;function hC(){return oe}function Qm(){return M6(),Z_}function Zm(){return M6(),V_}function uh(){return M6(),nh}function Vm(){return M6(),rh}function ny(){return M6(),th}function ry(){return M6(),ah}function _e(n,r,t,a,e,i,l,u){this.c15_1=n,this.d15_1=r,this.e15_1=t,this.f15_1=a,this.g15_1=e,this.h15_1=i,this.i15_1=l,this.j15_1=u}function sh(){G5=this,this.u1a_1=X4("pr\\d|pat\\d")}var G5;function vh(){return G5==null&&new sh,G5}function he(n,r,t,a,e,i){vh(),this.v1a_1=n,this.w1a_1=r,this.x1a_1=t,this.y1a_1=a,this.z1a_1=e,this.a1b_1=i}s(he).b1b=function(){return vh().u1a_1.e9(this.v1a_1)||O0(this.y1a_1," Print",!0)||O0(this.y1a_1,"Pattern",!0)},s(he).c1b=function(){return B4().k1b(this.y1a_1)};function Qt(n,r){var t=B9(B9(B9(r,9,32),10,32),13,32),a=t1(o4(E2(t)?t:o1()));return W4(a,200)}function ty(n,r){var t=Y6(r&16777215,16).toUpperCase();return vn(t,6,48)}function W5(){U5=this,this.l1b_1="StudCraft Rebrickable catalog 1",this.m1b_1=2e4,this.n1b_1=2e3,this.o1b_1=X4("[A-Za-z0-9.\\-]{1,40}")}s(W5).p1b=function(n){var r;if(n==null||C1(n)===0?r=!0:r=!Kn(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",l=lc($9(n),1).j();n:for(;l.k();){var u=l.l();if(C1(u)===0)continue n;var v=Yn(u,w4([9]));switch(v.n(0)){case"S":if(v.o()!==3)return null;e=v.n(1),i=v.n(2);break;case"C":if(v.o()!==9||t.o()>=2e3)return null;var f=H0(v.n(1)),_;if(f==null)return null;_=f;var h=_,c=H0(v.n(2)),d;if(c==null)d=null;else{var g;1<=c&&c<=99999?g=c:g=null,d=g}var k=d,p;if(k==null)return null;p=k;var m=p,y,b=v.n(3);if(C1(b)===0)y=null;else{var C=H0(v.n(3)),B;if(C==null)return null;B=C,y=B}var I=y,x=v.n(4),q;x.length===6?q=x:q=null;var A=q,j=A==null?null:p8(A,16),R;if(j==null)return null;R=j;var L=R,T=v.n(5)==="1",O=H0(v.n(6)),M;if(O==null)return null;M=O;var N=new _e(h,m,I,L,T,M,v.n(7),v.n(8));t.i(N);break;case"P":if(v.o()!==7||a.o()>=2e4||!this.o1b_1.d9(v.n(1))||!this.o1b_1.d9(v.n(2))||!this.o1b_1.d9(v.n(3)))return null;var G,U=v.n(6);if(C1(U)===0)G=new Int32Array(0);else{for(var z=Yn(v.n(6),w4([44])),X=M1(O1(z,10)),K=z.j();K.k();){var Z=K.l(),$=H0(Z),Y;if($==null)return null;Y=$;var J=Y;X.i(J)}G=va(X)}var H=G,Q=new he(v.n(1),v.n(2),v.n(3),v.n(5),v.n(4),H);a.i(Q);break;default:return null}}return a.m()?null:new j6(t,a,e,i)};var U5;function K3(){return U5==null&&new W5,U5}function ay(n){return n.b1b()}function ey(n){return-n.a1b_1.length|0}function iy(n){return n.y1a_1}function ly(n){return n.v1a_1}function uy(n){return function(){for(var r=n.r1b_1,t=V(),a=r.j();a.k();){var e=a.l();e.c1b()&&t.i(e)}var i=t,l=ay,u=ey,v=iy;return S0(i,Aa([l,u,v,ly]))}}function sy(){return _a(function(n){return n.y1b()},1,0,1)}function j6(n,r,t,a){K3(),this.q1b_1=n,this.r1b_1=r,this.s1b_1=t,this.t1b_1=a;for(var e=this,i=this.r1b_1,l=h0(O1(i,10),16),u=en(l),v=i.j();v.k();){var f=v.l(),_=f.v1a_1;u.r2(_,f)}e.u1b_1=u;for(var h=this,c=X0(),d=this.r1b_1.j();d.k();){var g=d.l(),k=g.w1a_1;if(!(D(c,r0)?c:o1()).r1(k)){var p=g.w1a_1;c.r2(p,g)}}h.v1b_1=c;for(var m=this,y=this.q1b_1,b=h0(O1(y,10),16),C=en(b),B=y.j();B.k();){var I=B.l(),x=I.d15_1;C.r2(x,I)}m.w1b_1=C;var q=this;q.x1b_1=Ue(uy(this))}s(j6).z1b=function(n){var r=this.u1b_1.t1(n);return r??this.v1b_1.t1(n)},s(j6).b15=function(n){return this.w1b_1.t1(n)},s(j6).y1b=function(){var n=this.x1b_1,r=ma;return Ae("studChoices",1,r,sy(),null),n.q1()},s(j6).a1c=function(){var n=this.r1b_1,r;n:{var t;if(D(n,U1)?t=n.m():t=!1,t){r=0;break n}for(var a=0,e=n.j();e.k();){var i=e.l();i.c1b()&&(a=a+1|0,nn(a))}r=a}return""+r+" 1x1 elements, "+this.q1b_1.o()+" colors, from "+this.s1b_1+" ("+this.t1b_1+")"},s(j6).ox=function(){var n=C2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6(Qt(K3(),this.s1b_1)).t6(9).s6(Qt(K3(),this.t1b_1)).t6(10);for(var r=this.q1b_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.c15_1).t6(9).q8(t.d15_1).t6(9),e=t.e15_1;a.r6(e??"").t6(9).s6(ty(K3(),t.f15_1)).t6(9).q8(t.g15_1?1:0).t6(9).q8(t.h15_1).t6(9).s6(Qt(K3(),t.i15_1)).t6(9).s6(Qt(K3(),t.j15_1)).t6(10)}for(var i=this.r1b_1.j();i.k();){var l=i.l();n.s6("P	").s6(l.v1a_1).t6(9).s6(l.w1a_1).t6(9).s6(l.x1a_1).t6(9).s6(Qt(K3(),l.z1a_1)).t6(9).s6(Qt(K3(),l.y1a_1)).t6(9).s6(ll(l.a1b_1,",")).t6(10)}return n.toString()};function fh(n,r){var t=H9(H9(r,47),92).toLowerCase();return Ws(t,".gz")}function vy(n,r){var t=t1(o4(E2(r)?r:o1())),a=Ws(K9(t,"["),"]"),e=I7(zg(a,['", "','","'])),i=e??"",l=t1(o4(E2(i)?i:o1())),u=J9(l,w4([34]));return W4(u,80)}function oh(n,r,t,a){this.b1c_1=n,this.c1c_1=r,this.d1c_1=t,this.e1c_1=a}function _h(n,r){this.f1c_1=n,this.g1c_1=r}function X5(){H5=this,this.d1b_1=T9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.e1b_1=X4("[A-Za-z0-9.\\-]{1,40}"),this.f1b_1=X4("(\\d+) x (\\d+)"),this.g1b_1=f0(["Duplo","Sticker","Non-LEGO"]),this.h1b_1=T9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.i1b_1=Ia([E("6141","4073"),E("3070b","3070")]),this.j1b_1=Ia([E("98138","Tile Round 1 x 1"),E("6141","Plate Round 1 x 1"),E("3024","Plate 1 x 1"),E("3070b","Tile 1 x 1 with Groove"),E("3023","Plate 1 x 2"),E("3022","Plate 2 x 2"),E("3710","Plate 1 x 4"),E("3020","Plate 2 x 4"),E("3005","Brick 1 x 1"),E("3004","Brick 1 x 2"),E("3622","Brick 1 x 3"),E("3010","Brick 1 x 4")])}s(X5).k1b=function(n){var r=this.f1b_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var H5;function B4(){return H5==null&&new X5,H5}function Nr(n){this.h1c_1=n}s(Nr).ha=function(n,r){return this.h1c_1(n,r)},s(Nr).compare=function(n,r){return this.ha(n,r)},s(Nr).h2=function(){return this.h1c_1},s(Nr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Nr).hashCode=function(){return P1(this.h2())};function I2(n,r){return n.n1(r)}function Zt(n,r){for(;n.k();){var t=n.l();b8(t)||r(k7.i1c(t))}}function fy(n,r,t){return function(a){var e=c2(a,n),i;e==null?i=null:i=t1(o4(E2(e)?e:o1()));var l=i,u=l??"",v=c2(a,r),f;v==null?f=null:f=t1(o4(E2(v)?v:o1()));var _=f,h=_==null?null:H0(_),c;if(h==null)return F;c=h;var d=c,g;if(B4().e1b_1.d9(u)){var k=t.s1c_1,p=k.t1(u),m;if(p==null){var y=ka();k.r2(u,y),m=y}else m=p;m.i(d),g=F}return F}}function oy(n,r,t,a,e,i){return function(l){var u=c2(l,n),v=u==null?null:H0(u),f;if(v==null)return F;f=v;var _=f,h=c2(l,r),c;h==null?c=null:c=t1(o4(E2(h)?h:o1()));var d=c,g;if(d==null)g=null;else{var k;d.length===6?k=d:k=null,g=k}var p=g,m=p==null?null:p8(p,16),y;if(m==null)return F;y=m;var b=y,C=t.j1c_1,B=c2(l,a),I=(B==null?null:Ba(B,"true",!0))===!0,x=c2(l,e),q=x==null?null:H0(x),A=q??0,j=c2(l,i),R=j??"",L=new oh(b,I,A,W4(R,80));return C.r2(_,L),F}}function _y(n,r,t,a,e,i){return function(l){var u;if(n>=0&&!Ba(c2(l,n),"true",!0))return F;var v=c2(l,r),f=v==null?null:H0(v),_;if(f==null)return F;_=f;var h=_,c=c2(l,t),d=c==null?null:H0(c),g;if(d==null)return F;g=d;var k=g,p=c2(l,a),m;if(p==="BL"){var y,b=e.k1c_1;if(!(D(b,r0)?b:o1()).r1(h)){e.k1c_1.r2(h,k);var C=e.l1c_1,B=B4(),I=c2(l,i),x=I??"",q=vy(B,x);C.r2(h,q),y=F}m=y}else if(p==="LD"){var A,j=e.m1c_1;(D(j,r0)?j:o1()).r1(h)||(e.m1c_1.r2(h,k),A=F),m=A}return F}}function hy(n,r,t,a){return function(e){var i=c2(e,n),l=i??"",u=c2(e,r),v=u??"",f;if(B4().e1b_1.d9(l)&&(B4().k1b(v)||B4().h1b_1.r(l))){var _=t.n1c_1,h=new _h(W4(v,160),"");_.r2(l,h);var c=c2(e,a);c==null||t.o1c_1.r2(l,c),f=F}return F}}function cy(n,r,t){return function(a){var e=n.p1c_1,i=c2(a,r),l=i??"",u=c2(a,t),v=u??"";return e.r2(l,v),F}}function dy(n,r,t,a,e){return function(i){var l;if(n>=0&&!Ba(c2(i,n),"true",!0))return F;var u=c2(i,r),v=u??"",f=c2(i,t),_=f??"",h;if(!B4().e1b_1.d9(_))return F;var c=c2(i,a),d;if(c==="BL"){var g,k=e.q1c_1;(D(k,r0)?k:o1()).r1(v)||(e.q1c_1.r2(v,_),g=F),d=g}else if(c==="LD"){var p,m=e.r1c_1;(D(m,r0)?m:o1()).r1(v)||(e.r1c_1.r2(v,_),p=F),d=p}return F}}function wy(n,r){var t=n.c15_1,a=r.c15_1;return b0(t,a)}function zr(){B4(),this.j1c_1=X0(),this.k1c_1=X0(),this.l1c_1=X0(),this.m1c_1=X0(),this.n1c_1=X0(),this.o1c_1=X0(),this.p1c_1=X0(),this.q1c_1=X0(),this.r1c_1=X0(),this.s1c_1=X0(),this.t1c_1=s6()}s(zr).u1c=function(n){return B4().d1b_1.r(fh(B4(),n))},s(zr).v1c=function(n,r){var t=fh(B4(),n),a=$9(r).j();if(!a.k())return!1;var e=k7.i1c(K9(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=I2(e,"part_num"),l=I2(e,"color_id");if(i<0||l<0)return!1;Zt(a,fy(i,l,this));break;case"colors.csv":var u=I2(e,"id"),v=I2(e,"name"),f=I2(e,"rgb"),_=I2(e,"is_trans"),h=I2(e,"y2");if(u<0||v<0||f<0)return!1;Zt(a,oy(u,f,this,_,h,v));break;case"color_mappings.csv":var c=I2(e,"id"),d=I2(e,"ext_system"),g=I2(e,"ext_id"),k=I2(e,"ext_descr"),p=I2(e,"is_export_id");if(c<0||d<0||g<0)return!1;Zt(a,_y(p,c,g,d,this,k));break;case"parts.csv":var m=I2(e,"part_num"),y=I2(e,"name"),b=I2(e,"part_cat_id");if(m<0||y<0)return!1;Zt(a,hy(m,y,this,b));break;case"part_categories.csv":var C=I2(e,"id"),B=I2(e,"name");if(C<0||B<0)return!1;Zt(a,cy(this,C,B));break;case"part_mappings.csv":var I=I2(e,"part_num"),x=I2(e,"ext_system"),q=I2(e,"ext_id"),A=I2(e,"is_export_id");if(I<0||x<0||q<0)return!1;Zt(a,dy(A,I,q,x,this));break;default:return!1}return this.t1c_1.i(t),!0},s(zr).w1c=function(n,r){if(this.s1c_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw m1(t1(t))}for(var a=M0(),e=_4().x1c().j();e.k();){var i=e.l(),l=i.c15_1;a.r2(l,i)}var u=this.k1c_1.w1().j();n:for(;u.k();){var v=u.l(),f=v.p1(),_=v.q1(),h=this.j1c_1.t1(f),c=a.t1(f),d=h==null?null:h.b1c_1,g;d==null?g=c==null?null:c.f15_1:g=d;var k=g,p;if(k==null)continue n;p=k;var m=p,y=this.m1c_1.t1(f),b;y==null?b=c==null?null:c.e15_1:b=y;var C=b,B=h==null?null:h.c1c_1,I;B==null?I=c==null?null:c.g15_1:I=B;var x=I,q=x??!1,A=h==null?null:h.d1c_1,j;A==null?j=c==null?null:c.h15_1:j=A;var R=j,L=R??0,T=h==null?null:h.e1c_1,O;T==null?O=c==null?null:c.i15_1:O=T;var M=O,N=M??"Color "+f,G=this.l1c_1.t1(f),U;if(G==null)U=null;else{var z;C1(G)>0?z=G:z=null,U=z}var X=U,K;X==null?K=c==null?null:c.j15_1:K=X;var Z=K,$;Z==null?$=h==null?null:h.e1c_1:$=Z;var Y=$,J=new _e(f,_,C,m,q,L,N,Y??"");a.r2(f,J)}var H=this.j1c_1.w1().j();n:for(;H.k();){var Q=H.l(),e1=Q.p1(),n1=Q.q1(),l1=a.t1(e1),S;if(l1==null)continue n;S=l1;var s1=S,a1=this.m1c_1.t1(e1),i1=new _e(e1,s1.d15_1,a1??s1.e15_1,n1.b1c_1,n1.c1c_1,n1.d1c_1,n1.e1c_1,s1.j15_1);a.r2(e1,i1)}for(var _1=M0(),v1=a.v1().j();v1.k();){var k1=v1.l(),E1;if(k1.c15_1>=0&&k1.d15_1>0){var f1=k1.d15_1;E1=!(D(_1,r0)?_1:o1()).r1(f1)}else E1=!1;if(E1){var g1=k1.d15_1;_1.r2(g1,k1)}}for(var B1=_1.v1(),h1=h0(O1(B1,10),16),p1=en(h1),j1=B1.j();j1.k();){var d1=j1.l(),S1=E(d1.c15_1,d1.d15_1);p1.r2(S1.zb_1,S1.ac_1)}var R1=p1,A1=this.n1c_1.m()?Dn(B4().h1b_1):Dn(this.n1c_1.u1()),y1=V(),w1=O6(A1).j();n:for(;w1.k();){var c1=w1.l(),L1=this.n1c_1.t1(c1),Z1=this.p1c_1,i0=this.o1c_1.t1(c1),a0=(D(Z1,r0)?Z1:o1()).t1(i0),n0=a0??"",V1=B4().g1b_1,c0;r:{var F1;if(D(V1,U1)?F1=V1.m():F1=!1,F1){c0=!1;break r}for(var e0=V1.j();e0.k();){var W1=e0.l();if(O0(n0,W1,!0)){c0=!0;break r}}c0=!1}if(c0)continue n;var J1=this.s1c_1.t1(c1),l0;if(J1==null)l0=null;else{for(var u0=V(),s0=J1.j();s0.k();){var p0=s0.l(),q0=R1.t1(p0);q0==null||u0.i(q0)}l0=u0}var v0=l0,z0=v0==null?null:Qr(v0),y0=z0==null?null:O6(z0),w0=y0==null?null:va(y0),d0;if(w0==null)continue n;d0=w0;var B0=d0;if(B0.length===0)continue n;var C0=L1==null?null:L1.f1c_1,r2=C0??B4().j1b_1.t1(c1),x2=r2??"Rebrickable part "+c1,_0=this.q1c_1.t1(c1),P0=_0??B4().i1b_1.t1(c1),G0=P0??c1,Q0=this.r1c_1.t1(c1),K0=new he(c1,G0,Q0??c1,x2,n0,B0);if(y1.i(K0),y1.o()>=2e4)break n}if(y1.m()){var Z0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw m1(t1(Z0))}var L0=_1.v1(),v2=wy,A2=new Nr(v2),r4=S0(L0,A2);return new j6(r4,y1,W4(H9(n,47),120),r)};function K5(){}s(K5).i1c=function(n){if(!$n(n,34))return Yn(n,w4([44]));for(var r=V(),t=C2(),a=!1,e=0;e<n.length;){var i=I1(n,e);if(a&&i===34&&(e+1|0)<n.length&&I1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var l=t.toString();r.i(l),t.r8()}else t.t6(i);e=e+1|0}var u=t.toString();return r.i(u),r};var k7;function cC(){return k7}function J3(n,r,t,a){this.kr_1=n,this.lr_1=r,this.mr_1=t,this.nr_1=a}s(J3).y1c=function(){return O0(this.nr_1,"Round",!0)},s(J3).z1c=function(){return!Kn(this.nr_1,"Tile",!0)&&!O0(this.nr_1,"Tile ",!0)},s(J3).toString=function(){return"StudPart(rb="+this.kr_1+", bl="+this.lr_1+", ld="+this.mr_1+", name="+this.nr_1+")"},s(J3).hashCode=function(){var n=a2(this.kr_1);return n=w(n,31)+a2(this.lr_1)|0,n=w(n,31)+a2(this.mr_1)|0,n=w(n,31)+a2(this.nr_1)|0,n},s(J3).equals=function(n){return this===n?!0:!(!(n instanceof J3)||this.kr_1!==n.kr_1||this.lr_1!==n.lr_1||this.mr_1!==n.mr_1||this.nr_1!==n.nr_1)};function hh(n){var r=n.hr_1,t=ma;return Ae("bundledByBl",1,t,yy(),null),r.q1()}function gy(){var n=$9(`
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
`);return uc(sc(n,ky))}function ky(n){var r=Yn(n,w4([124]));if(r.o()!==8)return null;var t=H0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=H0(r.n(1)),l;if(i==null)return null;l=i;var u=l;if(e<0||u<=0)return null;var v=H0(r.n(2)),f=Je(r.n(3),16),_=r.n(4)==="1",h=H0(r.n(5)),c=h??0,d=r.n(6),g=r.n(7),k;C1(g)===0?k=r.n(6):k=g;var p=k;return new _e(e,u,v,f,_,c,d,p)}function py(){return _a(function(n){return n.x1c()},1,0,2)}function my(){for(var n=_4().x1c(),r=h0(O1(n,10),16),t=en(r),a=n.j();a.k();){var e=a.l(),i=e.d15_1;t.r2(i,e)}return t}function yy(){return _a(function(n){return hh(n)},1,0,3)}function $3(){J5=this,this.fr_1=null;var n=this;n.gr_1=Ue(gy);var r=this;r.hr_1=Ue(my)}s($3).x1c=function(){var n=this.gr_1,r=ma;return Ae("bundledColors",1,r,py(),null),n.q1()},s($3).a1d=function(n){this.fr_1=n,W().ot()},s($3).b15=function(n){var r=this.fr_1,t=r==null?null:r.b15(n);return t??hh(this).t1(n)},s($3).b1d=function(){var n=this.fr_1,r;if(n==null)return this.x1c();r=n;for(var t=r,a=t.q1b_1,e=ka(),i=a.j();i.k();){var l=i.l(),u=l.d15_1;e.i(u)}for(var v=e,f=this.x1c(),_=V(),h=f.j();h.k();){var c=h.l();v.r(c.d15_1)||_.i(c)}return U2(t.q1b_1,_)},s($3).nt=function(n){for(var r=this.b1d(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.d15_1)||t.i(e)}for(var i=M1(O1(t,10)),l=t.j();l.k();){var u=l.l(),v=u.h15_1>=2025,f=new x1(u.d15_1,u.i15_1,jc(new r1(-16777216,0),k0(u.f15_1)),v?T0():n2(),v?1.8:4,!1,!1,!1,!1,!1);i.i(f)}return i},s($3).ir=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return Kn(n.x1_1,"FRAME_")?n.jj_1:null}},s($3).qt=function(n){var r=this.fr_1,t;if(r==null)return null;t=r;var a=t,e=this.ir(n),i;if(e==null)return null;i=e;var l=i,u=a.z1b(l),v=u==null?null:u.a1b_1;return v==null?null:ul(v)};var J5;function _4(){return J5==null&&new $3,J5}function by(n){return n.hh_1.y1_1}function Ey(n){return n.fh_1}function N4(){$5=this,this.fn_1=T9([L3(),Ri()])}s(N4).jr=function(n){var r=n.jk_1.rl_1,t;if(r==null)return null;t=r;var a=t;if(!this.fn_1.r(n.xj_1))return null;var e=_4().fr_1,i=e==null?null:e.z1b(a);return i!=null?new J3(i.v1a_1,i.w1a_1,i.x1a_1,i.y1a_1):new J3(a,a,a,"Rebrickable part "+a)},s(N4).hn=function(n){return this.jr(n)!=null?y4():n.xj_1.cs_1},s(N4).in=function(n,r){var t;if(n.equals(y4())){var a=this.jr(r),e;if(a==null)e=null;else{var i=_4().fr_1,l=i==null?null:i.z1b(a.kr_1),u=l==null?null:l.a1b_1;e=u==null?null:ul(u)}t=e}else t=_4().qt(n);return t},s(N4).do=function(n,r,t){var a;if(n.equals(y4())){var e=this.in(n,t),i=e==null?null:e.r(r);a=i??!0}else a=W().jn(n,r);return a},s(N4).kn=function(n){var r=this.in(this.hn(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var l=i.l(),u=W().zk_1.t1(l);u==null||e.i(u)}var v=e,f=by;return S0(v,Aa([f,Ey]))},s(N4).gn=function(n){if(n.zj_1.equals(ro())){var r=this.kn(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??W().rt(Mt())}return W().rt(n.zj_1)},s(N4).ip=function(n,r){var t;if(n.equals(y4())){var a=this.jr(r),e=a==null?null:a.lr_1;t=e??"3024"}else t=n.jj_1;return t},s(N4).o1a=function(n,r){var t;if(n.equals(y4())){var a=this.jr(r),e=a==null?null:a.mr_1;t=(e??"3024")+".dat"}else t=Q1.n12(n);return t},s(N4).hp=function(n,r){var t;if(n.equals(y4())){var a=this.jr(r),e=a==null?null:a.nr_1;t=e??n.kj_1}else t=n.kj_1;return t},s(N4).ms=function(n,r){var t;if(n.equals(y4())){var a=this.jr(r),e=a==null?null:a.nr_1,i=e==null?null:W4(e,28);t=i??n.lj_1}else t=n.lj_1;return t},s(N4).x13=function(n,r){var t;if(n.equals(y4())){var a=this.jr(r);t=(a==null?null:a.y1c())===!0}else t=n.qj_1;return t},s(N4).q18=function(n,r){var t;if(n.equals(y4())){var a=this.jr(r);t=(a==null?null:a.z1c())!==!1}else t=n.pj_1;return t};var $5;function g0(){return $5==null&&new N4,$5}function S6(n){for(;n.d1d_1<n.c1d_1.length&&y2(I1(n.c1d_1,n.d1d_1),32)<=0;)n.d1d_1=n.d1d_1+1|0}function Y5(n){S6(n);var r=I1(n.c1d_1,n.d1d_1),t;return r===123?t=By(n):r===91?t=Cy(n):r===34?t=ch(n):r===116?(n.d1d_1=n.d1d_1+4|0,t=!0):r===102?(n.d1d_1=n.d1d_1+5|0,t=!1):r===110?(n.d1d_1=n.d1d_1+4|0,t=null):t=Iy(n),t}function By(n){var r=M0();if(n.d1d_1=n.d1d_1+1|0,S6(n),I1(n.c1d_1,n.d1d_1)===125)return n.d1d_1=n.d1d_1+1|0,r;for(;;){S6(n);var t=ch(n);S6(n);var a=n.d1d_1;if(n.d1d_1=a+1|0,I1(n.c1d_1,a)!==58){var e="Bad object";throw m1(t1(e))}var i=Y5(n);r.r2(t,i),S6(n);var l=n.d1d_1;n.d1d_1=l+1|0;var u=I1(n.c1d_1,l);if(u!==44){if(u===125)return r;var v="Bad object";throw N0(t1(v))}}}function Cy(n){var r=V();if(n.d1d_1=n.d1d_1+1|0,S6(n),I1(n.c1d_1,n.d1d_1)===93)return n.d1d_1=n.d1d_1+1|0,r;for(;;){r.i(Y5(n)),S6(n);var t=n.d1d_1;n.d1d_1=t+1|0;var a=I1(n.c1d_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw N0(t1(e))}}}function ch(n){var r=n.d1d_1;if(n.d1d_1=r+1|0,I1(n.c1d_1,r)!==34){var t="Bad string";throw m1(t1(t))}for(var a=C2();;){var e=n.d1d_1;n.d1d_1=e+1|0;var i=I1(n.c1d_1,e);if(i===34)return a.toString();if(i===92){var l=n.d1d_1;n.d1d_1=l+1|0;var u=I1(n.c1d_1,l);u===110?a.t6(10):u===116?a.t6(9):u===114?a.t6(13):u===98?a.t6(8):u===102?a.t6(12):u===117?(a.t6(H7(Je(v4(n.c1d_1,n.d1d_1,n.d1d_1+4|0),16))),n.d1d_1=n.d1d_1+4|0):a.t6(u)}else a.t6(i)}}function Iy(n){for(var r=n.d1d_1;n.d1d_1<n.c1d_1.length&&(es(I1(n.c1d_1,n.d1d_1))||$n("+-.eE",I1(n.c1d_1,n.d1d_1)));)n.d1d_1=n.d1d_1+1|0;return dt(v4(n.c1d_1,r,n.d1d_1))}function Q5(n){this.c1d_1=n,this.d1d_1=0}s(Q5).e1d=function(){var n=Y5(this);if(S6(this),this.d1d_1!==this.c1d_1.length){var r="Trailing data";throw m1(t1(r))}return n};function dh(n,r,t,a,e){this.uz_1=n,this.vz_1=r,this.wz_1=t,this.xz_1=a,this.yz_1=e}function wh(n,r,t,a,e){this.zz_1=n,this.a10_1=r,this.b10_1=t,this.c10_1=a,this.d10_1=e}function gh(n,r,t,a,e,i,l,u,v,f){this.kz_1=n,this.lz_1=r,this.mz_1=t,this.nz_1=a,this.oz_1=e,this.pz_1=i,this.qz_1=l,this.rz_1=u,this.sz_1=v,this.tz_1=f}function u3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:o1()}function Vt(n,r){var t=n.t1(r);return N1(t!=null&&typeof t=="number"?t:o1())}function Z5(){}s(Z5).f1d=function(n){for(var r=new Q5(n).e1d(),t=r!=null&&D(r,r0)?r:o1(),a=t.t1("parts"),e=a!=null&&D(a,Y0)?a:o1(),i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=u3(u,"id"),f=u3(u,"name"),_=Jk(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(u1(d.x1_1,u.t1("studcraft"))){h=d;break n}}h=null}var g=new dh(v,f,h,u3(u,"role"),u3(u,"bl"));i.i(g)}for(var k=i,p=t.t1("colors"),m=p!=null&&D(p,Y0)?p:o1(),y=M1(O1(m,10)),b=m.j();b.k();){var C=b.l(),B=new wh(Vt(C,"rb"),Vt(C,"bl"),Vt(C,"ld"),u3(C,"name"),u1(C.t1("finish"),"special"));y.i(B)}for(var I=y,x=t.t1("sets"),q=x!=null&&D(x,Y0)?x:o1(),A=M1(O1(q,10)),j=q.j();j.k();){for(var R=j.l(),L=R.t1("counts"),T=L!=null&&D(L,r0)?L:o1(),O=u3(R,"num"),M=u3(R,"number"),N=u3(R,"name"),G=Vt(R,"year"),U=u3(R,"theme"),z=Vt(R,"pieces"),X=u3(R,"category"),K=u1(R.t1("lowYield"),!0),Z=Vt(T,"surface1x1"),$=R.t1("inv"),Y=$!=null&&D($,Y0)?$:o1(),J=0,H=Y.o(),Q=new Int32Array(H);J<H;){var e1=J;Q[e1]=N1(Y.n(e1)),J=J+1|0}var n1=new gh(O,M,N,G,U,z,X,K,Z,Q);A.i(n1)}var l1=A;return new kh(k,I,l1)};var V5;function dC(){return V5}function kh(n,r,t){this.fz_1=n,this.gz_1=r,this.hz_1=t;for(var a=this,e=this.hz_1,i=h0(O1(e,10),16),l=en(i),u=e.j();u.k();){var v=u.l(),f=v.kz_1;l.r2(f,v)}a.iz_1=l;for(var _=this,h=this.hz_1,c=M1(O1(h,10)),d=h.j();d.k();){var g=d.l(),k=g.qz_1;c.i(k)}_.jz_1=Qr(c)}function ce(){this.dz_1=null}s(ce).g1d=function(){return this.dz_1},s(ce).h1d=function(n){var r=this.dz_1,t;if(r==null){var a=V5.f1d(n);R6.dz_1=a,t=a}else t=r;return t},s(ce).ez=function(){var n=this.dz_1,r;n:if(n==null){var t="Set data is not loaded";throw N0(t1(t))}else{r=n;break n}return r};var R6;function wC(){return R6}function s3(n,r){this.p10_1=n,this.q10_1=r}s(s3).toString=function(){return"PoolKey(part="+this.p10_1.toString()+", colorId="+this.q10_1+")"},s(s3).hashCode=function(){var n=this.p10_1.hashCode();return n=w(n,31)+this.q10_1|0,n},s(s3).equals=function(n){return this===n?!0:!(!(n instanceof s3)||!this.p10_1.equals(n.p10_1)||this.q10_1!==n.q10_1)};function Gr(n){this.i1d_1=n}s(Gr).ha=function(n,r){return this.i1d_1(n,r)},s(Gr).compare=function(n,r){return this.ha(n,r)},s(Gr).h2=function(){return this.i1d_1},s(Gr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Gr).hashCode=function(){return P1(this.h2())};function xy(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function Ay(n){return n.p1()+":"+n.q1()}function p7(){this.yy_1=null}s(p7).j1d=function(n,r,t){var a=X0(),e=X0(),i=r.w1().j();n:for(;i.k();){var l=i.l(),u=l.p1(),v=l.q1(),f=n.iz_1.t1(u),_;if(f==null)continue n;_=f;for(var h=_,c=h.tz_1,d=0;(d+3|0)<c.length;){var g=n.fz_1.n(c[d]),k=n.gz_1.n(c[d+1|0]).a10_1,p=w(c[d+2|0]+(t?c[d+3|0]:0)|0,v),m=g.wz_1;if(m!=null&&p>0){var y=new s3(m,k),b=a.t1(y),C=(b??0)+p|0;if(a.r2(y,C),g.uz_1==="85861"){var B=e.t1(k),I=(B??0)+p|0;e.r2(k,I)}}d=d+4|0}}return new de(a,e)},s(p7).zy=function(n){var r=n.jl_1.w1(),t=xy,a=new Gr(t),e=S0(r,a),i=m2(e,o,o,o,o,o,Ay)+"|"+n.kl_1,l=this.yy_1;if(l!=null){if(l.zb_1===i)return l.ac_1}var u=this.j1d(R6.ez(),n.jl_1,n.kl_1);return v3.yy_1=E(i,u),u};var v3;function gC(){return v3}function de(n,r){this.dp_1=n,this.ep_1=r}s(de).fp=function(n,r){var t=this.dp_1.t1(new s3(n,r));return t??0},s(de).az=function(n){for(var r=X0(),t=this.dp_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.ix_1.r(e.p10_1)){var l=e.q10_1,u=r.t1(e.q10_1),v=(u??0)+i|0;r.r2(l,v)}}return r},s(de).j10=function(n){for(var r=0,t=this.dp_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),l=a.q1();r=e+(n.ix_1.r(i.p10_1)?l:0)|0}return r};function ph(n,r){this.k1d_1=n,this.l1d_1=r}function qy(n,r){var t=n.n1d_1;if(t!=null){if(t.zb_1===r)return t.ac_1}for(var a=r.hz_1,e=V(),i=a.j();i.k();){var l=i.l();l.rz_1||e.i(l)}for(var u=M1(O1(e,10)),v=e.j();v.k();){var f=v.l(),_=E(f,v3.j1d(r,uu(E(f.kz_1,1)),!1).az(r7()));u.i(_)}var h=u;return n.n1d_1=E(r,h),h}function T6(n){this.o1d_1=n}s(T6).ha=function(n,r){return this.o1d_1(n,r)},s(T6).compare=function(n,r){return this.ha(n,r)},s(T6).h2=function(){return this.o1d_1},s(T6).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(T6).hashCode=function(){return P1(this.h2())};function Py(n,r){var t=n.l1d_1,a=r.l1d_1;return b0(t,a)}function My(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=w(r.k1d_1.pz_1,r.l1d_1),l=w(t.k1d_1.pz_1,t.l1d_1);e=b0(i,l)}return e}}function na(){this.m1d_1=11,this.n1d_1=null}s(na).p1d=function(n){for(var r=X0(),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0;var i=r.t1(e),l=(i??0)+1|0;r.r2(e,l)}return r},s(na).q1d=function(n,r,t){if(r==null||n.m())return o0();for(var a=V(),e=qy(this,r).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),v=1,f=!0,_=n.w1().j();n:for(;_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=u.t1(c),k=g??0;if(k<=0){f=!1;break n}var p=v,m=((d+k|0)-1|0)/k|0;if(v=Math.max(p,m),v>11){f=!1;break n}}f&&a.i(new ph(l,v))}var y=Py,b=new T6(y),C=My(b),B=new T6(C);return kn(S0(a,B),t)},s(na).r1d=function(n,r,t,a){return r=r===o?R6.g1d():r,t=t===o?3:t,a===o?this.q1d(n,r,t):a.q1d.call(this,n,r,t)},s(na).s1d=function(n){return(n.l1d_1>1?""+n.l1d_1+" of ":"")+(n.k1d_1.lz_1+" "+n.k1d_1.mz_1)};var we;function kC(){return we}var mh;function jy(){if(mh)return F;mh=!0,yh=new Y3("US",0,"en-us","United States (en-us)"),Sy=new Y3("UK",1,"en-gb","United Kingdom (en-gb)"),Ry=new Y3("DE",2,"de-de","Germany (de-de)"),Ty=new Y3("FR",3,"fr-fr","France (fr-fr)"),Ly=new Y3("DK",4,"da-dk","Denmark (da-dk)"),Fy=new Y3("CA",5,"en-ca","Canada (en-ca)"),Oy=new Y3("AU",6,"en-au","Australia (en-au)"),Dy=new Y3("JP",7,"ja-jp","Japan (ja-jp)")}var yh,Sy,Ry,Ty,Ly,Fy,Oy,Dy;function Y3(n,r,t,a){K1.call(this,n,r),this.di_1=t,this.ei_1=a}function Ny(){return jy(),yh}function zy(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function m7(n,r,t){this.ln_1=n,this.mn_1=r,this.nn_1=t}s(m7).on=function(n,r,t,a,e,i,l){var u=0;if(u<l)do{var v=u;u=u+1|0;var f=w(e+v|0,this.ln_1)+a|0,_=this.nn_1,h=r+w(v,t)|0,c=f+i|0,d=_;i2(d,n,h,f,c)}while(u<l)};function ge(){}s(ge).pn=function(n){return n>>16&255},s(ge).qn=function(n){return n>>8&255},s(ge).rn=function(n){return n&255};var ke;function pC(){return ke}function f3(n){if(H6(n)||eu(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=Bw(t*100),i=i4(e,k0(100)).toString(),l=Fl(e,k0(100));a=i+"."+vn(l.toString(),2,48)}else{var u=t.toString(),v=us(Gg(u,46)),f=Wg(Ug(u,46,""),3,48),_=S2(v,k0(100)),h=H2(_,us(v4(f,0,2))),c=y2(I1(f,2),53)>=0?1:0,d=H2(h,k0(c)),g=i4(d,k0(100)).toString(),k=Fl(d,k0(100));a=g+"."+vn(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function Q3(n,r,t,a,e,i,l,u,v,f,_,h,c){c=c===o?"":c,this.t1d_1=n,this.u1d_1=r,this.v1d_1=t,this.w1d_1=a,this.x1d_1=e,this.y1d_1=i,this.z1d_1=l,this.a1e_1=u,this.b1e_1=v,this.c1e_1=f,this.d1e_1=_,this.e1e_1=h,this.f1e_1=c}s(Q3).g1e=function(){var n=q1(this.t1d_1,16,1024),r=q1(this.u1d_1,16,1024),t=Oa(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.v1d_1){a=i;break n}}throw B2("Collection contains no element matching the predicate.")}var l=a,u=Yf(),v;n:{for(var f=u.j();f.k();){var _=f.l();if(_.x1_1===this.w1d_1){v=_;break n}}throw B2("Collection contains no element matching the predicate.")}var h=v,c=_r(),d;n:{for(var g=c.j();g.k();){var k=g.l();if(k.x1_1===this.x1d_1){d=k;break n}}throw B2("Collection contains no element matching the predicate.")}var p=d,m=bi(),y;n:{for(var b=m.j();b.k();){var C=b.l();if(C.x1_1===this.y1d_1){y=C;break n}}throw B2("Collection contains no element matching the predicate.")}var B=y,I=N6(this.z1d_1,0,32),x=this.a1e_1,q=this.b1e_1,A=N6(this.c1e_1,-.35,.35),j=N6(this.d1e_1,.7,1.5),R=N6(this.e1e_1,.5,1.6),L=hn().jx(this.f1e_1),T=L??hn().xt_1;return new R4(n,r,o,l,h,p,o,o,I,x,B,q,A,j,R,T)};function bh(n,r){for(var t=U2(r.qi_1,r.pi_1),a=V(),e=t.j();e.k();){var i=e.l(),l=f0([i.eo_1,i.ho_1,i.io_1,i.jo_1,i.ko_1,i.go_1.eh_1,i.lo_1,g0().x13(i.fo_1,r.li_1)?1:0,g0().q18(i.fo_1,r.li_1)?1:0]);H4(a,l)}return a}function Z3(n){var r=n.h1e_1,t;n:if(r==null){var a="No mosaic yet";throw N0(t1(a))}else{t=r;break n}return t}function Eh(n,r){var t=$m(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw B2("Collection contains no element matching the predicate.")}return a}function h4(n){var r=n.k1e_1,t;n:if(r==null){var a="No edit session";throw N0(t1(a))}else{t=r;break n}return t}function nl(n,r){var t=Bm(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var l=a;return l??z_()}function Bh(n,r){var t;return r>=0?t=r:t=null,t}function rl(n,r){var t=D4(),a=_r(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===r){e=l;break n}}e=null}var u=e;return t.m19(new R4(o,o,o,o,o,u??Mt()))}function Wr(n){this.l1e_1=n}s(Wr).ha=function(n,r){return this.l1e_1(n,r)},s(Wr).compare=function(n,r){return this.ha(n,r)},s(Wr).h2=function(){return this.l1e_1},s(Wr).equals=function(n){var r;if(n!=null&&D(n,z1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Wr).hashCode=function(){return P1(this.h2())};function Gy(n){return function(r){var t=n.message;r.o1e("shortage",t??"Your sets don't have enough pieces.");var a=n.xx_1;r.p1e("fitW",a??0);var e=n.yx_1;return r.p1e("fitH",e??0),F}}function Wy(n){return function(r){return r.p1e("width",n.mi_1),r.p1e("height",n.ni_1),r.q1e("pieces",bh(b1(),n)),F}}function Uy(n){return function(r){var t=n.message;return r.o1e("shortage",t??""),F}}function Xy(n,r){return n.r1e(Hy(r)),F}function Hy(n){return function(r){return r.o1e("name",n),F}}function Ky(n,r){return n.r1e(Jy(r)),F}function Jy(n){return function(r){return r.o1e("num",n.kz_1),r.o1e("number",n.lz_1),r.o1e("name",n.mz_1),r.p1e("year",n.nz_1),r.o1e("category",n.qz_1),r.p1e("pieces",n.pz_1),r.p1e("studs",n.sz_1),r.s1e("lowYield",n.rz_1),F}}function $y(n,r){return n.r1e(Yy(r)),F}function Yy(n){return function(r){return r.o1e("id",n.x1_1),r.o1e("title",n.gx_1),r.o1e("detail",n.hx_1),F}}function Qy(n){return function(r){r.t1e("categories",n.jz_1,Xy),r.t1e("sets",n.hz_1,Ky);var t=__();return r.t1e("styles",t,$y),F}}function Zy(n){n.p1e("capacity",0),n.p1e("total",0),n.s1e("fits",!1),n.p1e("fitW",0),n.p1e("fitH",0);var r=o0();return n.t1e("colors",r,Vy),F}function Vy(n,r){return F}function nb(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function rb(n,r){return n.r1e(tb(r)),F}function tb(n){return function(r){return r.p1e("id",n.p1()),r.p1e("qty",n.q1()),F}}function ab(n,r,t,a,e,i,l,u,v){return function(f){f.p1e("capacity",n.vy_1),f.p1e("needed",n.uy_1),f.s1e("fits",n.ty_1);var _=r,h=_==null?null:_.zb_1;f.p1e("fitW",h??0);var c=r,d=c==null?null:c.ac_1;f.p1e("fitH",d??0),f.p1e("total",Zh(t.dp_1.v1()));var g=E4.l10(a,e,i,l,u);return g==null||f.o1e("message",g),f.t1e("colors",v,rb),F}}function eb(n){return function(r){return r.s1e("ok",!0),r.o1e("text",n.ox()),r.o1e("summary",n.a1c()),F}}function ib(n){return function(r){r.s1e("ok",!1);var t=n.message;return r.o1e("error",t??"That file has no Rebrickable elements."),F}}function lb(n,r){return n.r1e(ub(r)),F}function ub(n){return function(r){return r.o1e("rb",n.v1a_1),r.o1e("bl",n.w1a_1),r.o1e("name",n.y1a_1),r.p1e("colors",n.a1b_1.length),F}}function sb(n){return function(r){return r.t1e("items",n,lb),F}}function vb(n){for(var r=W().zk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();W().pt(e.eh_1)||t.i(e)}var i=t;return n.t1e("items",i,fb),F}function fb(n,r){return n.r1e(ob(r)),F}function ob(n){return function(r){return r.p1e("id",n.eh_1),r.o1e("name",n.fh_1),r.o1e("blName",w2().rr(n)),r.p1e("ldraw",w2().p13(n.eh_1)),r.p1e("r",n.oh_1),r.p1e("g",n.ph_1),r.p1e("b",n.qh_1),r.o1e("tier",n.hh_1.x1_1),F}}function _b(n){return function(r){return r.o1e("name",n.v18_1),r.q1e("cells",il(n.y18_1)),F}}function hb(n){return function(r){var t=n.message;return r.o1e("error",t??"The answer could not be read."),F}}function cb(n,r){return function(t){t.p1e("qty",n.q17_1),t.o1e("part",n.o17_1.jj_1),t.o1e("name",n.o17_1.kj_1);var a;if(n.p17_1===r)a="";else{var e=W().zk_1.t1(n.p17_1),i=e==null?null:e.fh_1;a=i??""}return t.o1e("color",a),F}}function db(n){return function(r,t){return r.r1e(cb(t,n)),F}}function wb(n,r,t,a,e){return function(i){return i.p1e("width",n.h17_1),i.p1e("height",n.i17_1),i.p1e("parts",n.r17()),i.p1e("outsideWidth",n.s17()),i.p1e("outsideHeight",n.t17()),i.u1e("pab",n.u17()),i.u1e("bricklink",n.v17()),i.o1e("xml",n.w17()),i.o1e("xmlUSED",n.x17(Ko())),i.o1e("xmlMIXED",n.x17(Jo())),i.o1e("text",n.y17(r,t,a)),i.t1e("lines",n.g17_1,db(e)),F}}function gb(n){var r=W().wk_1;n.t1e("colors",r,kb);var t=W().xk_1;n.t1e("setColors",t,mb);var a=Oa();n.t1e("styles",a,bb),n.q1e("frameColors",H1().jm_1);var e=Yk().ht_1;n.t1e("backings",e,Bb);var i=_r();n.t1e("palettes",i,Ib);var l=bi();n.t1e("rarities",l,Ab);var u=Ao().st_1;n.t1e("sizes",u,Pb);var v=fi();n.t1e("csvFormats",v,jb);var f=ni();return n.t1e("marketplaces",f,Rb),F}function kb(n,r){return n.r1e(pb(r)),F}function pb(n){return function(r){return r.p1e("id",n.eh_1),r.o1e("name",n.fh_1),r.o1e("blName",w2().rr(n)),r.p1e("ldraw",w2().p13(n.eh_1)),r.p1e("r",n.oh_1),r.p1e("g",n.ph_1),r.p1e("b",n.qh_1),r.o1e("tier",n.hh_1.x1_1),F}}function mb(n,r){return n.r1e(yb(r)),F}function yb(n){return function(r){return r.p1e("id",n.eh_1),r.o1e("name",n.fh_1),r.o1e("blName",w2().rr(n)),r.p1e("ldraw",w2().p13(n.eh_1)),r.p1e("r",n.oh_1),r.p1e("g",n.ph_1),r.p1e("b",n.qh_1),r.o1e("tier",n.hh_1.x1_1),F}}function bb(n,r){return n.r1e(Eb(r)),F}function Eb(n){return function(r){return r.o1e("id",n.x1_1),r.o1e("title",n.zr_1),r.o1e("description",n.bs_1),F}}function Bb(n,r){return n.r1e(Cb(r)),F}function Cb(n){return function(r){r.o1e("id",n.x1_1),r.o1e("title",n.wn_1),r.o1e("description",n.yn_1),r.q1e("plateColors",P6().x19(n));var t=n.zn();return r.p1e("side",t??0),F}}function Ib(n,r){return n.r1e(xb(r)),F}function xb(n){return function(r){return r.o1e("id",n.x1_1),r.o1e("title",n.ft_1),r.o1e("description",n.gt_1),F}}function Ab(n,r){return n.r1e(qb(r)),F}function qb(n){return function(r){return r.o1e("id",n.x1_1),r.o1e("title",n.kt_1),r.o1e("description",n.mt_1),F}}function Pb(n,r){return n.r1e(Mb(r)),F}function Mb(n){return function(r){return r.o1e("label",n.tt_1),r.p1e("w",n.ut_1),r.p1e("h",n.vt_1),r.o1e("tag",n.wt_1),F}}function jb(n,r){return n.r1e(Sb(r)),F}function Sb(n){return function(r){return r.o1e("id",n.x1_1),r.o1e("title",n.vq_1),r.o1e("description",n.wq_1),F}}function Rb(n,r){return n.r1e(Tb(r)),F}function Tb(n){return function(r){return r.o1e("id",n.x1_1),r.o1e("title",n.wf_1),r.o1e("badge",n.xf_1),r.o1e("howTo",n.ag_1),F}}function Lb(n,r){return n.r1e(Fb(r)),F}function Fb(n){return function(r){return r.o1e("text",n),F}}function Ob(n,r){return n.r1e(Db(r)),F}function Db(n){return function(r){return r.o1e("number",n.ey_1),r.o1e("name",n.fy_1),r.p1e("qty",n.gy_1),r.p1e("used",n.hy_1),F}}function Nb(n,r){return n.r1e(zb(r)),F}function zb(n){return function(r){return r.o1e("part",n.zx_1.jj_1),r.o1e("partName",n.zx_1.lj_1),r.p1e("colorId",n.ay_1.eh_1),r.o1e("colorName",n.ay_1.fh_1),r.p1e("available",n.by_1),r.p1e("used",n.cy_1),F}}function Gb(n){return function(r){return r.p1e("used",n.jy_1),r.p1e("available",n.ky_1),r.p1e("left",n.ky_1-n.jy_1|0),r.p1e("shortage",n.ly_1),r.u1e("additionalPab",n.my_1),r.u1e("additionalBl",n.ny_1),r.u1e("ownedValue",n.oy_1),r.t1e("notes",n.sy_1,Lb),r.t1e("sets",n.ry_1,Ob),r.t1e("lines",n.iy_1,Nb),F}}function Wb(n,r){return n.r1e(Ub(r)),F}function Ub(n){return function(r){return r.u1e("x",n.eu_1),r.u1e("y",n.fu_1),F}}function Xb(n,r){return function(t){t.o1e("part",g0().ip(n.pg_1,r.li_1)),t.o1e("partName",g0().hp(n.pg_1,r.li_1)),t.p1e("colorId",n.qg_1.eh_1),t.o1e("colorName",n.qg_1.fh_1),t.p1e("qty",n.rg_1),t.o1e("rarity",n.sg_1.vr_1),t.s1e("legal",n.tg_1),t.s1e("structural",n.pg_1.rj_1),t.u1e("pabUnit",n.ug_1),t.u1e("blUnit",n.vg_1),t.u1e("pabTotal",n.wg_1),t.u1e("blTotal",n.xg_1),t.p1e("code",n.yg_1),t.p1e("owned",n.bh_1);var a=n.zg_1;return a==null||t.o1e("alt",a.fh_1),F}}function Hb(n){return function(r,t){return r.r1e(Xb(t,n)),F}}function Kb(n){return function(r){var t=n.vi_1;return r.u1e("pab",t.kk_1),r.u1e("bl",t.lk_1),r.u1e("surface",t.mk_1),r.u1e("backing",t.nk_1),r.u1e("rare",t.ok_1),r.u1e("multiSave",t.pk_1),r.u1e("perStud",t.qk_1),r.p1e("pieces",t.rk_1),r.p1e("lots",t.sk_1),r.p1e("common",t.tk_1),r.p1e("uncommon",t.uk_1),r.p1e("rarePct",t.vk_1),F}}function Jb(n,r){return n.r1e($b(r)),F}function $b(n){return function(r){return r.o1e("severity",n.kp_1.x1_1),r.o1e("category",n.lp_1.ku_1),r.o1e("title",n.mp_1),r.o1e("detail",n.np_1),F}}function Yb(n){return function(r){var t=n.si_1;return r.s1e("legal",t.ds_1),r.p1e("score",t.es_1),r.t1e("checks",t.fs_1,Jb),F}}function Qb(n,r){return function(t){return t.o1e("part",g0().ms(n.pg_1,r.li_1)),t.p1e("colorId",n.qg_1.eh_1),t.o1e("colorName",n.qg_1.fh_1),t.p1e("qty",n.rg_1),t.p1e("code",n.yg_1),F}}function Zb(n){return function(r,t){return r.r1e(Qb(t,n)),F}}function Vb(n,r){return function(t){t.p1e("n",n.vp_1),t.o1e("title",n.wp_1),t.o1e("subtitle",n.xp_1),t.o1e("tag",n.yp_1),t.s1e("structural",n.zp_1);for(var a=n.aq_1,e=M1(O1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.eo_1;e.i(u)}return t.q1e("ids",e),t.p1e("pinCount",n.bq_1.o()),t.q1e("focus",f0([n.eq_1.nu_1,n.eq_1.ou_1,n.eq_1.pu_1,n.eq_1.qu_1])),t.t1e("parts",n.cq_1,Zb(r)),F}}function nE(n){return function(r,t){return r.r1e(Vb(t,n)),F}}function rE(n,r){return n.r1e(tE(r)),F}function tE(n){return function(r){return r.o1e("id",n.bg_1.x1_1),r.o1e("title",n.bg_1.wf_1),r.o1e("badge",n.bg_1.xf_1),r.u1e("total",n.cg_1),r.u1e("save",n.fg_1),r.o1e("url",n.gg_1),F}}function aE(n,r){return n.r1e(eE(r)),F}function eE(n){return function(r){return r.o1e("title",n.jg_1),r.o1e("detail",n.kg_1),r.u1e("save",n.lg_1),F}}function iE(n,r){return n.r1e(lE(r)),F}function lE(n){return function(r){return r.o1e("num",n.k1d_1.kz_1),r.p1e("copies",n.l1d_1),r.o1e("label",we.s1d(n)),F}}function uE(n,r,t){return function(a){a.p1e("width",n.mi_1),a.p1e("height",n.ni_1);var e=n.oi_1,i=X6(e);a.q1e("grid",i),a.q1e("pieces",bh(b1(),n));var l;(n.li_1.jk_1.ul()||n.li_1.jk_1.rl_1!=null||n.li_1.jk_1.sl_1!=null)&&(a.o1e("extras",n.li_1.jk_1.ox()),l=F);var u=H1().h18(n),v;if(!u.m()){for(var f=V(),_=u.j();_.k();){var h=_.l(),c=f0([h.uo_1,h.vo_1,h.wo_1,h.xo_1,h.to_1,h.ap_1]);H4(f,c)}a.q1e("frame",f);var d=H1().i18(n),g=X6(d);a.q1e("frameMargins",g),a.p1e("frameParts",n.cj_1.o()),v=F}var k=n.zi_1;k==null||(a.p1e("plateColor",k),a.p1e("plateSaved",n.bj_1)),a.q1e("plateChoices",P6().x19(n.li_1.yj_1));var p=n.xi_1;p==null||(a.v1e("setReport"),a.r1e(Gb(p))),a.t1e("pins",n.ri_1,Wb),a.t1e("bom",n.ui_1,Hb(n)),a.v1e("pricing"),a.r1e(Kb(n)),a.v1e("validation"),a.r1e(Yb(n)),a.t1e("steps",n.ti_1,nE(n)),a.t1e("quotes",r,rE),a.t1e("suggestions",t,aE);var m=n.li_1.jk_1.il_1?o0():we.r1d(we.p1d(n.oi_1));return a.t1e("setIdeas",m,iE),F}}function c4(n){return Aw(dd(n),16)}function Ch(n){return""+n.eo_1+","+n.fo_1.x1_1+","+n.go_1.eh_1+","+n.ho_1+","+n.io_1+","+n.jo_1+","+n.ko_1+","+n.lo_1+","+n.mo_1+","+n.no_1+","+n.oo_1.x1_1+","+n.po_1+","+c4(n.qo_1)+","+c4(n.ro_1)}function Ih(n){var r=c4(n.ug_1),t=c4(n.vg_1),a=c4(n.wg_1),e=c4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+c4(n.ah_1)}function C4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?L3():e,i=i===o?a3():i,new Q3(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function Y4(n,r,t,a,e,i,l,u,v,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?L3():t,a=a===o?a3():a,e=e===o?Mt():e,i=i===o?U8():i,l=l===o?8:l,u=u===o?!0:u,v=v===o?!0:v,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new Q3(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,l,u,v,f,_,h)}function T1(){tl=this,this.h1e_1=null,this.i1e_1="FRAME_PDF",this.j1e_1=new R4,this.k1e_1=null}s(T1).w1e=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===w(r,t))){var e="Invalid image buffer";throw m1(t1(e))}var i=Vn.oq(new m7(r,t,n),a.g1e());return b1().h1e_1=i,i},s(T1).x1e=function(n,r,t,a){var e;try{e=this.y1e(this.w1e(n,r,t,a))}catch(v){var i;if(v instanceof Ja){var l=v,u=n4;i=u.z1e(Gy(l))}else throw v;e=i}return e},s(T1).a1f=function(n,r,t,a){var e;try{var i=Vn.oq(new m7(r,t,n),a.g1e()),l=n4;e=l.z1e(Wy(i))}catch(_){var u;if(_ instanceof Ja){var v=_,f=n4;u=f.z1e(Uy(v))}else throw _;e=u}return e},s(T1).b1f=function(n){R6.h1d(n)},s(T1).c1f=function(){var n=R6.ez(),r=n4;return r.z1e(Qy(n))},s(T1).d1f=function(n,r,t,a,e){var i=hn().jx(n),l=i??hn().xt_1;if(l.jl_1.m()){var u=n4;return u.z1e(Zy)}var v=v3.zy(l),f=E4.i10(l,r,t,a,e),_=E4.k10(l,r,t,a,e),h=v.az(l.ll_1).w1(),c=nb,d=new Wr(c),g=S0(h,d),k=n4;return k.z1e(ab(f,_,v,l,r,t,a,e,g))},s(T1).e1f=function(n){return hn().jx(n)!=null},s(T1).f1f=function(n,r,t,a){return Wt.wx(n,r,t,a)},s(T1).g1f=function(n,r){var t=r.g1e(),a;if(n.length===w(t.uj_1,t.vj_1)){var e;n:{for(var i=0,l=n.length;i<l;){var u=n[i];i=i+1|0;var v=W().zk_1;if(!(D(v,r0)?v:o1()).r1(u)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw m1(t1(f))}var _=Vn.pq(n,t);return b1().h1e_1=_,_},s(T1).h1f=function(n,r){return n==="FRAME_PDF"?$4.a15(i3.l14(r),Z3(this)):oe.t1a(r,Z3(this),Eh(this,n))},s(T1).i1f=function(n,r){return n==="FRAME_PDF"?Ve(oe.i1a(r,Z3(this),uh()),"_instructions.pdf","_frame_instructions.pdf"):oe.i1a(r,Z3(this),Eh(this,n))},s(T1).j1f=function(n,r,t,a,e,i){var l=H1().f18(n,r,t,a,e,i),u=W().zk_1.t1(t),v=u==null?null:u.fh_1,f=v??"Color "+t,_=f0([E("Color",f),E("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),E("Shows inside",""+(l.h17_1-2|0)+" x "+(l.i17_1-2|0)+" studs")]);return $4.z14("Frame "+l.h17_1+" x "+l.i17_1,l.f17_1,l.h17_1,l.i17_1,o,i,o,_)},s(T1).k1f=function(n,r,t){var a=te,e=_r(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===r){i=u;break n}}i=null}var v=i,f=Xk(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var d=a.k15(n,v,_,g0().kn(this.j1e_1)),g=M1(O1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.eh_1;g.i(m)}return va(g)},s(T1).l1f=function(n,r){var t=te,a=n>>16&255,e=n>>8&255,i=n&255,l=_r(),u;n:{for(var v=l.j();v.k();){var f=v.l();if(f.x1_1===r){u=f;break n}}u=null}return t.l15(a,e,i,u,g0().kn(this.j1e_1)).eh_1},s(T1).m1f=function(n,r,t){var a=this,e=Oa(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}i=null}var v=i,f=v??L3(),_=_r(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var g=h,k=g??Mt(),p=hn().jx(t);a.j1e_1=new R4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??hn().xt_1)},s(T1).n1f=function(){var n=g0().kn(this.j1e_1),r=n==null?null:n.o();return r??-1},s(T1).o1f=function(n){return new zr().u1c(n)},s(T1).p1f=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw m1(t1(i))}var l=new zr,u=0,v=n.length-1|0;if(u<=v)do{var f=u;u=u+1|0,l.v1c(n[f],r[f])}while(u<=v);var _=l.w1c(t,a),h=n4;e=h.z1e(eb(_))}catch(k){var c;if(k instanceof v6){var d=k,g=n4;c=g.z1e(ib(d))}else throw k;e=c}return e},s(T1).q1f=function(n){var r=_4(),t;C1(n)===0?t=null:t=K3().p1b(n),r.a1d(t);var a=_4().fr_1,e=a==null?null:a.a1c();return e??""},s(T1).r1f=function(n,r){var t=_4().fr_1,a;if(t==null)return"[]";a=t;for(var e=a,i=t1(o4(E2(n)?n:o1())).toLowerCase(),l=e.y1b(),u=V(),v=l.j();v.k();){var f=v.l(),_;if(r||!f.b1b()){var h,c,d;if(C1(i)===0)d=!0;else{var g=f.y1a_1.toLowerCase();d=O0(g,i)}if(d)c=!0;else{var k=f.v1a_1.toLowerCase();c=Kn(k,i)}c?h=!0:h=f.w1a_1.toLowerCase()===i,_=h}else _=!1;_&&u.i(f)}var p=kn(u,300),m=n4;return m.z1e(sb(p))},s(T1).s1f=function(n){var r=_4().fr_1,t=r==null?null:r.z1b(n),a;t==null?a=null:a=t.y1a_1+" ("+t.w1a_1+")";var e=a;return e??""},s(T1).t1f=function(){var n=n4;return n.z1e(vb)},s(T1).u1f=function(n,r,t,a){this.k1e_1=new g2(n,r,t,a)},s(T1).v1f=function(n,r,t,a,e,i){var l=hn().jx(e),u=l??hn().xt_1,v=Oa(),f;n:{for(var _=v.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,d=new R4(n,r,o,c??L3(),o,o,o,o,o,o,o,o,o,o,o,u),g=E4.dl(a,n,r,E4.sq(d)),k=g==null?null:g.el_1;this.k1e_1=new g2(n,r,t,a,o,E4.m10(u),k)},s(T1).w1f=function(n){var r=h4(this).f16(n);return r??-1},s(T1).x1f=function(){var n=h4(this).g16(),r=n==null?null:O6(n),t=r==null?null:va(r);return t??new Int32Array(0)},s(T1).y1f=function(){return h4(this).d16_1},s(T1).z1f=function(){for(var n=h4(this),r=0,t=w(n.s15_1,n.t15_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.e16(e)?1:0,r=r+1|0}return a},s(T1).a1g=function(){return h4(this).m16()},s(T1).b1g=function(){return h4(this).n16()},s(T1).c1g=function(n,r,t,a,e,i,l){return h4(this).p16(n,r,t,a,Bh(this,e),i,nl(this,l))},s(T1).d1g=function(n,r,t,a){return h4(this).q16(n,r,t,nl(this,a))},s(T1).e1g=function(n,r){return h4(this).r16(n,r)},s(T1).f1g=function(n,r,t,a,e,i){return h4(this).s16(n,r,t,a,Bh(this,e),nl(this,i))},s(T1).g1g=function(n){return h4(this).t16(n)},s(T1).h1g=function(){return h4(this).u16()},s(T1).i1g=function(n,r,t,a){return D4().n19(n,r,t,rl(this,a))},s(T1).j1g=function(n,r,t,a,e){return D4().o19(n,r,t,a,rl(this,e))},s(T1).k1g=function(n,r,t,a){return D4().p19(n,r,t,a)},s(T1).l1g=function(n,r,t,a,e,i){var l;try{var u=D4(),v=rl(this,a),f;e.length!==0?f=e:f=null;var _=f,h;C1(i)===0?h=null:h=i;var c=h,d=u.q19(n,r,t,v,_,c),g=n4;l=g.z1e(_b(d))}catch(y){var k;if(y instanceof Hn){var p=y,m=n4;k=m.z1e(hb(p))}else throw y;l=k}return l},s(T1).m1g=function(){return h4(this).v16()},s(T1).n1g=function(){return h4(this).w16()},s(T1).o1g=function(){return h4(this).h16()},s(T1).p1g=function(){var n=h4(this);return new Int32Array([n.i16()?1:0,n.j16()?1:0,n.k16()?1:0,n.l16()])},s(T1).q1g=function(n,r,t,a,e,i,l,u){var v=new Ar(r,t,n),f;switch(a){case"rotateLeft":f=Pr.b17(v);break;case"rotateRight":f=Pr.a17(v);break;case"flipH":f=Pr.c17(v);break;case"flipV":f=Pr.d17(v);break;case"crop":f=Pr.e17(v,e,i,l,u);break;default:var _="Unknown tweak";throw N0(t1(_))}var h=f,c=new Int32Array([h.x16_1,h.y16_1]),d=h.z16_1;return Hl([c,d])},s(T1).r1g=function(n,r){var t=M3(),a=Z3(this),e=fi(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw B2("Collection contains no element matching the predicate.")}var v=i,f=Uo(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.dj(a,v,o,d??Dt())},s(T1).s1g=function(n){var r=M3(),t=Z3(this),a=fi(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw B2("Collection contains no element matching the predicate.")}return r.or(t,e)},s(T1).t1g=function(n,r){var t=At,a=Z3(this),e=ni(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw B2("Collection contains no element matching the predicate.")}var v=i,f=Uo(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.ej(a,v,o,d??Dt())},s(T1).u1g=function(n){var r=At,t=Z3(this),a=ni(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw B2("Collection contains no element matching the predicate.")}return r.fj(t,e)},s(T1).v1g=function(){return M3().wr(Z3(this))},s(T1).w1g=function(n,r,t,a,e,i){var l=H1().f18(n,r,t,a,e,i),u=n4;return u.z1e(wb(l,a,e,i,t))},s(T1).x1g=function(){var n=n4;return n.z1e(gb)},s(T1).y1e=function(n){var r=At.hi(n,Ny()),t=At.gj(n),a=n4;return a.z1e(uE(n,r,t))},s(T1).y1g=function(n){var r=C2(),t=r.s6("grid "),a=ll(n.oi_1,",");t.s6(a).t6(10);for(var e=n.qi_1.j();e.k();){var i=e.l(),l=r.s6("B "),u=Ch(i);l.s6(u).t6(10)}for(var v=n.pi_1.j();v.k();){var f=v.l(),_=r.s6("P "),h=Ch(f);_.s6(h).t6(10)}for(var c=n.ri_1.j();c.k();){var d=c.l();r.s6("T "+c4(d.eu_1)+","+c4(d.fu_1)+","+d.gu_1+`
`)}for(var g=n.ui_1.j();g.k();){var k=g.l(),p=r.s6("L "),m=Ih(k);p.s6(m).t6(10)}var y=n.vi_1,b="price "+c4(y.kk_1)+","+c4(y.lk_1)+","+c4(y.mk_1)+","+c4(y.nk_1)+","+c4(y.ok_1)+","+c4(y.pk_1)+","+c4(y.qk_1)+","+y.rk_1+","+y.sk_1+","+y.tk_1+","+y.uk_1+","+y.vk_1;r.s6(b).t6(10);var C=n.si_1,B="valid "+C.ds_1+","+C.es_1+","+C.gs_1+","+C.hs_1+","+C.is_1+","+C.js_1+","+C.ks_1+","+C.ls_1;r.s6(B).t6(10);for(var I=C.fs_1.j();I.k();){var x=I.l(),q="C "+x.jp_1+"|"+x.kp_1.toString()+"|"+x.mp_1+"|"+x.np_1+"|"+x.op_1+"|"+x.pp_1+"|"+x.qp_1+"|"+x.sp_1;r.s6(q).t6(10)}for(var A=n.ti_1.j();A.k();){for(var j=A.l(),R=j.aq_1,L=M1(O1(R,10)),T=R.j();T.k();){var O=T.l(),M=O.eo_1;L.i(M)}var N="S "+j.vp_1+"|"+j.wp_1+"|"+j.xp_1+"|"+j.yp_1+"|"+j.zp_1+"|"+t1(L)+"|"+j.bq_1.o()+"|"+j.dq_1.o()+"|"+j.eq_1.toString();r.s6(N).t6(10);for(var G=j.cq_1.j();G.k();){var U=G.l(),z=r.s6("SP "),X=Ih(U);z.s6(X).t6(10)}}for(var K=n.wi_1.w1().j();K.k();){var Z=K.l(),$=Z.p1(),Y=Z.q1(),J="N "+$+"="+Y;r.s6(J).t6(10)}var H=n.yi_1,Q;if(H==null)Q=null;else{for(var e1=0,n1=0,l1=H.length;n1<l1;){var S=H[n1];n1=n1+1|0,S&&(e1=e1+1|0)}Q=e1}var s1="PL "+n.zi_1+" "+n.bj_1+" "+Q;return r.s6(s1).t6(10),r.toString()},s(T1).z1g=function(){return f0([E("sharpen",C4("h=60")),E("clarity",C4("c=50")),E("both",C4("h=100;c=100",o,o,!1)),E("border",C4("e=B,2,3,4,1,11,F")),E("reduce-crop",C4("e=R,3,3,3,3,1,C")),E("reduce-multi",C4("e=R,1,2,3,4,1,F",o,o,o,cr())),E("sets",C4("o=1;s=31203-1:1")),E("sets-nodither",C4("o=1;s=40179-1:2",32,32,!1)),E("sets-border",C4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),E("plate-match",C4("",o,o,o,o,jn())),E("plate-manual",C4("b=85",o,o,o,o,jn())),E("plate-off",C4("w=0",o,o,o,o,jn())),E("plate-reduce-multi",C4("e=R,2,2,2,2,1,F;b=86",o,o,o,cr(),jn())),E("plate-sets",C4("o=1;s=31203-1:1",o,o,o,o,jn())),E("baseplate-match",C4("",o,o,o,o,Ti()))])},s(T1).a1h=function(){var n=V();n.i(E("default",Y4()));for(var r=Oa().j();r.k();)for(var t=r.l(),a=Yf().j();a.k();){var e=a.l();n.i(E("style-"+t.x1_1+"-"+e.x1_1,Y4(48,32,t,e)))}for(var i=_r().j();i.k();){var l=i.l();n.i(E("palette-"+l.x1_1,Y4(o,o,o,o,l,X8())))}for(var u=bi().j();u.k();){var v=u.l();n.i(E("rarity-"+v.x1_1,Y4(o,o,o,o,j8(),v)))}n.i(E("no-dither",Y4(o,o,o,o,o,o,o,!1)));var f=cr(),_=j8(),h=X8();n.i(E("not-legal",Y4(o,o,f,o,_,h,o,o,!1)));var c=R2(),d=j8(),g=X8();return n.i(E("wall-not-legal",Y4(o,o,c,o,d,g,o,o,!1))),n.i(E("tol0",Y4(o,o,o,o,o,o,0))),n.i(E("tol20",Y4(o,o,o,o,o,o,20))),n.i(E("tone",Y4(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.i(E("small",Y4(16,16))),n.i(E("portrait",Y4(32,48))),n.i(E("max",Y4(96,96,cr()))),n.y3()};var tl;function b1(){return tl==null&&new T1,tl}function sE(n){n.n1e_1||n.m1e_1.t6(44),n.n1e_1=!1}function xh(n,r){n.m1e_1.t6(34);for(var t=0,a=r.length;t<a;){var e=I1(r,t);if(t=t+1|0,e===34)n.m1e_1.s6('\\"');else if(e===92)n.m1e_1.s6("\\\\");else{var i,l;if(j2(e)<32?l=!0:l=e===8232,l?i=!0:i=e===8233,i){var u=n.m1e_1.s6("\\u"),v=j2(e);u.s6(vn(Y6(v,16),4,48))}else n.m1e_1.t6(e)}}n.m1e_1.t6(34)}function al(){}s(al).z1e=function(n){var r=C2();return new o3(r).r1e(n),r.toString()};var n4;function mC(){return n4}function o3(n){this.m1e_1=n,this.n1e_1=!0}s(o3).v1e=function(n){sE(this),xh(this,n),this.m1e_1.t6(58),this.n1e_1=!0},s(o3).o1e=function(n,r){this.v1e(n),xh(this,r),this.n1e_1=!1},s(o3).p1e=function(n,r){this.v1e(n),this.m1e_1.q8(r),this.n1e_1=!1},s(o3).u1e=function(n,r){this.v1e(n),this.m1e_1.s6(wd(r)?r.toString():"0"),this.n1e_1=!1},s(o3).s1e=function(n,r){this.v1e(n),this.m1e_1.p8(r),this.n1e_1=!1},s(o3).q1e=function(n,r){this.v1e(n),this.m1e_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,R0(i)>0&&this.m1e_1.t6(44),this.m1e_1.q8(e)}this.m1e_1.t6(93),this.n1e_1=!1},s(o3).r1e=function(n){this.m1e_1.t6(123),this.n1e_1=!0,n(this),this.m1e_1.t6(125),this.n1e_1=!1},s(o3).t1e=function(n,r,t){this.v1e(n),this.m1e_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),l=a;a=l+1|0,R0(l)>0&&this.m1e_1.t6(44),this.n1e_1=!0,t(this,i)}this.m1e_1.t6(93),this.n1e_1=!1};function vE(){return b1().x1g()}function fE(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g){return b1().y1e(b1().w1e(n,r,t,new Q3(a,e,i,l,u,v,f,_,h,c,d,g)))}function oE(n,r,t,a,e,i,l,u,v,f,_,h,c){return b1().y1e(b1().g1f(n,new Q3(r,t,a,e,i,l,u,v,f,_,h,c)))}function _E(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){return b1().x1e(n,r,t,new Q3(a,e,i,l,u,v,f,_,h,c,d,g,k))}function hE(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){return b1().a1f(n,r,t,new Q3(a,e,i,l,u,v,f,_,h,c,d,g,k))}function cE(n,r,t,a,e,i,l,u,v,f,_,h,c,d){return b1().y1e(b1().g1f(n,new Q3(r,t,a,e,i,l,u,v,f,_,h,c,d)))}function dE(n){return b1().b1f(n)}function wE(){return b1().c1f()}function gE(n,r,t,a,e){return b1().d1f(n,r,t,a,e)}function kE(n){return b1().e1f(n)}function pE(n,r,t,a){return b1().f1f(n,r,t,a)}function mE(n,r,t,a,e,i){return b1().v1f(n,r,t,a,e,i)}function yE(n){return b1().w1f(n)}function bE(){return b1().x1f()}function EE(){return b1().y1f()}function BE(){return b1().z1f()}function CE(n,r){return b1().h1f(n,r)}function IE(n,r){return b1().i1f(n,r)}function xE(n,r,t){return b1().k1f(n,r,t)}function AE(n,r){return b1().l1f(n,r)}function qE(n,r,t){return b1().m1f(n,r,t)}function PE(){return b1().n1f()}function ME(n){return b1().o1f(n)}function jE(n,r,t,a){return b1().p1f(n,r,t,a)}function SE(n){return b1().q1f(n)}function RE(n,r){return b1().r1f(n,r)}function TE(n){return b1().s1f(n)}function LE(){return b1().t1f()}function FE(n,r,t,a){return b1().u1f(n,r,t,a)}function OE(){return b1().a1g()}function DE(){return b1().b1g()}function NE(n,r,t,a,e,i,l){return b1().c1g(n,r,t,a,e,i,l)}function zE(n,r,t,a){return b1().d1g(n,r,t,a)}function GE(n,r){return b1().e1g(n,r)}function WE(n,r,t,a,e,i){return b1().f1g(n,r,t,a,e,i)}function UE(){return b1().h1g()}function XE(){return b1().m1g()}function HE(n){return b1().g1g(n)}function KE(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function JE(n,r,t,a){return b1().i1g(n,r,t,a)}function $E(n,r,t,a,e){return b1().j1g(n,r,t,a,e)}function YE(n,r,t,a){return b1().k1g(n,r,t,a)}function QE(n,r,t,a,e,i){return b1().l1g(n,r,t,a,e,i)}function ZE(n){var r=n3().ts(n);return r??""}function VE(n,r){var t=n3().us(n,r),a=t==null?null:Gn(t);return a??-1}function nB(){return b1().n1g()}function rB(){return b1().o1g()}function tB(){return b1().p1g()}function aB(n,r,t,a,e,i,l,u){return b1().q1g(n,r,t,a,e,i,l,u)}function eB(n,r){return b1().r1g(n,r)}function iB(n){return b1().s1g(n)}function lB(n,r){return b1().t1g(n,r)}function uB(n,r,t,a,e,i){return b1().j1f(n,r,t,a,e,i)}function sB(n,r,t,a,e,i){return b1().w1g(n,r,t,a,e,i)}function vB(n){return b1().u1g(n)}function fB(){return b1().v1g()}function oB(n,r,t){for(var a=b1().a1h(),e=M1(O1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.qb(),v=l.rb(),f=u+`
`+b1().y1g(b1().w1e(n,r,t,v));e.i(f)}return e6(e)}function _B(n,r,t,a){b1().b1f(a);for(var e=b1().z1g(),i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=u.qb(),f=u.rb(),_=v+`
`+b1().y1g(b1().w1e(n,r,t,f));i.i(_)}return e6(i)}function hB(n){return Wk().ct(n)}function cB(n,r){var t=n3().qs(sl(n),r);return e6(t)}function dB(n){var r=n3().rs(sl(n));return e6(r)}function wB(n,r){return n3().ss(n,r)}function gB(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function kB(n){return zy(n)}function pB(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}s(V0).x4=qh,S7=new kl,F=new n9,Se=null,lt=new Ru,h9=new ut,I0=new B3,ys=new ms,bt=new a8,Et=new i8,D9=new c8,N9=new d8,z9=new Ts,Pa=new X9,Js=new Ks,Ra=new Ys,Vs=new Zs,At=new A3,Vn=new qt,Xi=new Y8,Ki=new Hi,i_=new e_,Wt=new Ha,E4=new O4,i7=new e7,f5=new v5,$4=new Cr,C5=new B5,te=new re,Pr=new qr,i3=new Or,Q1=new l3,z5=new N5,oe=new g7,k7=new K5,V5=new Z5,R6=new ce,v3=new p7,we=new na,ke=new ge,n4=new al;export{pE as autoSharpen,wB as canTryNextModel,vE as catalogJson,fE as convertMosaic,_E as convertMosaicExtras,pB as defaultModel,JE as designDescribeAsk,YE as designEncode,QE as designParse,$E as designRefineAsk,KE as designSystem,gB as drawingInstructions,HE as editApply,OE as editBegin,DE as editEnd,zE as editFill,tB as editFlags,rB as editGrid,bE as editLimited,NE as editLine,BE as editLockedMask,FE as editOpen,mE as editOpenExtras,WE as editRect,XE as editRedo,EE as editRefused,yE as editRemaining,GE as editReplace,nB as editRevert,UE as editUndo,lB as exportCart,vB as exportCartName,eB as exportCsv,iB as exportCsvName,CE as exportProBytes,IE as exportProName,fB as exportSummary,LE as extraColorsJson,kE as extrasValid,sB as frameKitJson,uB as frameKitPdf,VE as geminiRetryWait,ZE as geminiThinking,kB as imagePrompt,hB as isImageRequest,dE as loadSets,AE as nearestColor,dB as orderImageModels,cB as orderTextModels,_B as parityExtrasRun,oB as parityRun,PE as partColorCount,gE as poolJson,hE as previewMosaicExtras,jE as rebrickableImport,SE as rebrickableInstall,ME as rebrickableWants,oE as rebuildMosaic,cE as rebuildMosaicExtras,xE as searchColors,wE as setListJson,qE as setPartContext,RE as studChoicesJson,TE as studPartName,aB as tweakImage};
