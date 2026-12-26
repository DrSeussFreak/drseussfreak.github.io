typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),l=arguments[2],u=l===void 0?t:l>>0,v=u<0?Math.max(t+u,0):Math.min(u,t);i<v;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var w=Math.imul,b7=ArrayBuffer.isView,el=Math.clz32;D2(E7,"CharSequence"),D2(sa,"Comparable"),P(B7,"Number"),D2(A3,"Sequence"),P(q7,o,o,o,[A3]),P(M7),e2(gl),P(e4,"Char",o,o,[sa]),D2(N1,"Collection"),D2(pn,"Set",o,o,[N1]),D2(Y0,"List",o,o,[N1]),D2(w3,"Entry"),D2(r0,"Map"),D2(mn,"MutableIterable"),e2(kl),P(K1,"Enum",o,o,[sa]),e2(pl),P(r1,"Long",o,B7,[sa]),D2(Y1,"FunctionAdapter"),D1(ru,"Digit"),D1(au,"Letter"),D2(G1,"Comparator"),D1(n9,"Unit"),P(o4,"AbstractCollection",o,o,[N1]),P(rn,"AbstractMutableCollection",o,o4,[N1,mn]),P(K6,"IteratorImpl"),P(vu,"ListIteratorImpl",o,K6),P(k4,"AbstractMutableList",o,rn,[Y0,N1,mn]),D2(Un,"RandomAccess"),P(l6,"SubList",o,k4,[Un]),P(P4,"AbstractMap",o,o,[r0]),P(u6,"AbstractMutableMap",o,P4,[r0]),P(bn,"AbstractMutableSet",o,rn,[N1,pn,mn]),e2(hu),P(l2,"ArrayList",V,k4,[Y0,N1,mn,Un]),P(s4,"HashMap",X0,u6,[r0]),P(y3,"HashMapKeys",o,bn,[N1,pn,mn]),P(tn,"HashMapValues",o,rn,[N1,mn]),P(an,"HashMapEntrySetBase",o,bn,[N1,pn,mn]),P(l9,"HashMapEntrySet",o,an),P(wa),P(b3,"HashMapKeysDefault",o,bn),P(ga),P(E3,"HashMapValuesDefault",o,rn),P(Wn,"HashSet",ka,bn,[N1,pn,mn]),e2(Ru),P(En,"Itr"),P(v9,"KeysItr",o,En),P(f9,"ValuesItr",o,En),P(pa,"EntriesItr",o,En),P(J6,"EntryRef",o,o,[w3]);function qh(n){var r;n:{var t;if(D(n,N1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,l;if(i!=null&&D(i,w3)?l=this.v6(i):l=!1,!l){r=!1;break n}}r=!0}return r}D2(Tu,"InternalMap"),P(V0,"InternalHashMap",u9,o,[Tu]),P(s6,"LinkedHashMap",M0,s4,[r0]),D1(Lu,"EmptyHolder"),P(Bn,"LinkedHashSet",v6,Wn,[N1,pn,mn]),D2(It,"Continuation"),P(Oe,"InterceptedCoroutine",o,o,[It]),P(I3,"CoroutineImpl",o,Oe,[It]),D1(ut,"CompletedContinuation",o,o,[It]),P(c9,o,o,I3),P(Hn,"Exception",Wu,Error),P(v4,"RuntimeException",Nu,Hn),P(st,"UnsupportedOperationException",Xn,v4),P(f6,"IllegalArgumentException",Ou,v4),P(vt,"NoSuchElementException",V2,v4),P(ft,"IndexOutOfBoundsException",Xu,v4),P($6,"IllegalStateException",Hu,v4),P(ot,"ConcurrentModificationException",d9,v4),P(_t,"ArithmeticException",$u,v4),P(ht,"NumberFormatException",Yu,f6),P(ct,"Error",Zu,Error),P(ze,"NoWhenBranchMatchedException",g9,v4),P(Ge,"NullPointerException",k9,v4),P(We,"ClassCastException",p9,v4),P(_6,"KClassImpl"),P(Xe,"PrimitiveKClassImpl",o,_6),D1(ns,"NothingKClassImpl",o,_6),D2(ma,"KProperty1"),P(ya,"CharacterCodingException",ts,Hn),P($2,"StringBuilder",I2,o,[E7]),e2($e),P(ln,"Regex"),P(E9,"RegexOption",o,K1),P(Q6,"MatchGroup"),D2(V9,"MatchNamedGroupCollection",o,o,[N1]),P(wt,o,o,o4,[V9]),P(p4,"AbstractList",o,o4,[Y0]),P(Qe,o,o,p4),P(Z6),P(V6,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(nr,"AbstractIterator"),P(kt,"SubList",o,p4,[Un]),P(pt,"IteratorImpl"),P(gs,"ListIteratorImpl",o,pt),e2(C3),P(r8),P(t8),e2(ms),P(rr,"AbstractSet",o,o4,[pn]),P(mt,o,o,rr),P(yt,o,o,o4),e2(a8),e2(Es),P(d2,"ArrayDeque",C9,k4),D1(i8,"EmptyIterator"),D1(m4,"EmptyList",o,o,[Y0,Un]),P(k6,"IndexedValue"),P(j9,"IndexingIterable"),P(l8,"IndexingIterator"),D2(Cs,"MapWithDefault",o,o,[r0]),D1(M4,"EmptyMap",o,o,[r0]),P(u8,"IntIterator"),P(s8,"SequenceScope",o,o,o,[1]),P(x3,"SequenceBuilderIterator",x3,s8,[It],[1]),P(v8),P(f8,"TransformingSequence",o,o,[A3]),P(o8),P(_8,"FilteringSequence",o,o,[A3]),D2(R9,"DropTakeSequence",o,o,[A3]),P(h8),P(Bt,"DropSequence",o,o,[A3,R9]),D1(sn,"EmptySet",o,o,[pn]),P(O9,o,o,nr),P(j4,"RingBuffer",o,p4,[Un]),Yc(tr,I3,o,[1]),D1(c8,"ReverseOrderComparator",o,o,[G1]),D1(d8,"NaturalOrderComparator",o,o,[G1]),P(ar,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(Ts,"Key");function yB(n){}D2(xg,"ContinuationInterceptor"),D1(qa,"EmptyCoroutineContext"),P(w8,"CoroutineSingletons",o,K1),P(p6,"EnumEntriesList",o,p4,[Y0,Un]),e2(Ds),P(Jn,"IntProgression"),P(J4,"IntRange",o,Jn),P(g8,"IntProgressionIterator",o,u8),e2(X9),D1(Ks,"State"),P(E8,"LinesIterator"),P(B8),P(I8,"DelimitedRangesSequence",o,o,[A3]),P(Z9,o,o,o,[A3]),P(Sa,"UnsafeLazyImpl"),D1(Ys,"UNINITIALIZED_VALUE"),e2(Zs),P(q3,"Failure"),P(C8,"NotImplementedError",C8,ct),P(m6,"Pair"),P(u2,"Triple"),P(Ct,"BrickMarketplace",o,K1),P(Zn,"MarketplaceQuote"),P(lr,"CostSuggestionActionType",o,K1),P(qn,"CostSavingSuggestion"),P(ur,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(P3,"MarketplaceCartBuilder"),P(sr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(vr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(y6,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(M3,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(fr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(Ta),D1(qt,"MosaicConverterEngine"),P(x8,"MarketplaceCsvFormat",o,K1),D1(Pn,"MosaicExporter"),P(R3,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(T3,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(or,"GeminiModelFailover",o,o,o,[2]),D1(ci,"ImageRequestParser"),P(P8,"AvailabilityTier",o,K1),P(A1,"BrickColor"),P(r3,"PalettePreset",o,K1),P(X1,"BrickPartType",o,K1),P(Da,"BuildStyle",o,K1),e2($f),P(hr,"BackingSystem",o,K1),P(M8,"RarityPreference",o,K1),D1(fn,"BrickCatalog"),e2(Ao),P(n4,"SizePreset"),P(R4,"MosaicConfig",R4),P(T4,"PlacedPiece"),P(Sn,"TechnicPinConnection"),P(H8,"ValidationSeverity",o,K1),P(dr,"ValidationCategory",o,K1),P(b4,"ValidationIssue"),P(Lt,"ValidationReport"),P(on,"PartBomLine"),P(D3,"StepFocusRegion"),P(Ft,"PlacedBefore",o,rr),P(_n,"BuildStep"),P(Ot,"PricingSummary"),P(N3,"MosaicResult"),P(K8,"PartCondition",o,K1),P(N2,"ByteSink",N2),D1(Xa,"Checksums"),P(Nt,"Bits"),D1($8,"Deflate"),D1(Y8,"ZipArchive"),D1(Hi,"PngEncoder"),P($i,"EdgeMode",o,K1),P(Qi,"ImageFit",o,K1),P($4,"StudRect"),e2(e_),P(L4,"EdgeBuffer",L4),P(zt,"SetStudStyle",o,K1),e2(t5),P(kr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(F4,"BuildExtras",F4),D1(Ha,"ImageSharpen"),P(Ja,"SetShortageException",o,Hn),P(l5,"SetPoolLine"),P(g_,"SetContribution"),P(k_,"SetBuildReport"),P(p_,"SetFit"),P(u5,"StudPlan"),P(pr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(G3,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(mr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(O4,"ExtrasEngine"),D1(e7,"ConstrainedSolver"),D1(v5,"FramePartShapes"),P(l7,"Part3D"),P(y_,"Label"),P(b_,"Picture"),P(E_,"Mesh"),P(yr,"DoubleList",yr),P(I6,"IntList",I6),D1(Ut,"FrameRender3D"),D1(u7,"FrameScene"),P(cn,"PdfPageWriter"),D1(v7,"PdfFont"),P(f7,"PageBuilder"),P(Ht,"PartPictures",Ht),P(M_,"FrameLine"),P(R_,"StepGroup"),P(Er,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(Br,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(Ir,"InstructionPdf"),D1(B5,"MosaicRasterSize"),D1(ne,"BrickColorIds"),D1(re,"BrickColorQuery"),P(ae,"MirrorMode",o,K1),P(g2,"MosaicEditSession"),P(xr,"PixelImage"),D1(qr,"ImageTweaks"),P(A0,"FramePiece"),P(Jt,"KitLine"),P(e3,"Kit"),P(ee),D1(T2,"MosaicFrame"),P(ie,"IndexedImage"),P(Mr,"Painter"),P(jr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(Sr,"MosaicRaster"),P(j5,"PixelDesign"),P($t,"PixelDesignException",o,$6),P(L5,"MiniJson"),P(Tr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(le),P(ue),D1(J3,"PixelDesignAi"),P(Yt,"Grid"),P(se,"Resolved"),P(P6,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(Lr,"PlateBacking"),P(Fr,"ProExportKind",o,K1),D1(Or,"ExportText"),P(Dr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(l3,"LDrawModel"),D1(N5,"StudioPackage"),D1(g7,"ProExports"),P(_e,"RbColor"),e2(sh),P(he,"RbPart"),e2(W5),P($3,"RebrickableCatalog"),P(oh,"ColorRow"),P(_h,"PartRow"),e2(X5),P(Nr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),P(zr,"RebrickableImporter",zr),D1(K5,"Csv"),P(Y3,"StudPart"),D1(s3,"Rebrickable"),D1(N4,"StudParts"),P(Q5,"MiniJson"),P(dh,"SetPartInfo"),P(wh,"SetColorInfo"),P(gh,"MosaicSetInfo"),e2(Z5),P(kh,"SetCatalog"),D1(ce,"SetLibrary"),P(f3,"PoolKey"),P(Gr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),e2(p7),P(de,"PiecePool"),P(ph,"SetSuggestion"),P(T6,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(na,"SetSuggester"),P(Q3,"PickABrickRegion",o,K1),P(m7,"Bitmap"),D1(ge,"Color"),P(Z3,"WebConfig"),P(Wr,"sam$kotlin_Comparator$0",o,o,[G1,Y1]),D1(T1,"WebBridge"),e2(al),P(h3,"Json");function E7(){}function sa(){}function B7(){}function Ph(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,l=n.length-1|0;if(i<=l)do{var u=i;if(i=i+1|0,u1(r,n[u]))return u}while(i<=l)}return-1}function ye(n){return n.length-1|0}function Mh(n){return new J4(0,jh(n))}function jh(n){return n.length-1|0}function Sh(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Rh(n,I2(),r,t,a,e,i,l).toString()}function Rh(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var v=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,v=v+1|0,v>1&&r.e(t),i<0||v<=i)zs(r,h,u);else break n}return i>=0&&v>i&&r.e(l),r.e(e),r}function Th(n){return new J4(0,Oh(n))}function Lh(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function il(n){switch(n.length){case 0:return o0();case 1:return J2(n[0]);default:return Dh(n)}}function ll(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Nh(n,I2(),r,t,a,e,i,l).toString()}function ul(n){switch(n.length){case 0:return xn();case 1:return da(n[0]);default:return zh(n,o9(n.length))}}function sl(n){var r;switch(n.length){case 0:r=o0();break;case 1:r=J2(n[0]);break;default:var t=n.slice();r=X6(t);break}return r}function Fh(n){switch(n.length){case 0:return xn();case 1:return da(n[0]);default:return vl(n,o9(n.length))}}function Oh(n){return n.length-1|0}function Dh(n){for(var r=M1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function Nh(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var v=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,v=v+1|0,v>1&&r.e(t),i<0||v<=i)u!=null?r.e(u(h)):r.e(h.toString());else break n}return i>=0&&v>i&&r.e(l),r.e(e),r}function zh(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function vl(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function Gh(n,r){return Wh(n,r)>=0}function fl(n){var r;switch(n.length){case 0:throw B2("Array is empty.");case 1:r=n[0];break;default:throw m1("Array has more than one element.")}return r}function Wh(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function ol(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function m2(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Uh(n,I2(),r,t,a,e,i,l).toString()}function Uh(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var v=0,f=n.j();n:for(;f.k();){var _=f.l();if(v=v+1|0,v>1&&r.e(t),i<0||v<=i)zs(r,_,u);else break n}return i>=0&&v>i&&r.e(l),r.e(e),r}function Q2(n){if(n.m())throw B2("List is empty.");return n.n(0)}function a6(n){if(D(n,N1)){var r;switch(n.o()){case 0:r=xn();break;case 1:var t;D(n,Y0)?t=n.n(0):t=n.j().l(),r=da(t);break;default:r=be(n,o9(n.o()));break}return r}return kg(be(n,v6()))}function kn(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}if(r===0)return o0();if(D(n,N1)){if(r>=n.o())return Dn(n);if(r===1)return J2(x7(n))}var a=0,e=M1(r),i=n.j();n:for(;i.k();){var l=i.l();if(e.i(l),a=a+1|0,a===r)break n}return P9(e)}function S0(n,r){if(D(n,N1)){if(n.o()<=1)return Dn(n);var t=i6(n),a=at(t)?t:o1();return sd(a,r),X6(a)}var e=Ee(n);return kd(e,r),e}function _l(n,r){return Vh(n,r,r,!0)}function Qr(n){return Dn(nc(n))}function X2(n,r){if(D(r,N1)){var t=M1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=je(n);return K4(a,r),a}}function I7(n){if(n.m())throw B2("List is empty.");return n.n(g6(n))}function C7(n){return n.m()?null:n.n(0)}function hl(n){return new q7(n)}function O6(n){if(D(n,N1)){if(n.o()<=1)return Dn(n);var r=i6(n),t=at(r)?r:o1();return vd(t),X6(t)}var a=Ee(n);return pd(a),a}function Xh(n){return S0(n,Ig())}function A7(n){return je(n)}function va(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function Hh(n){return new j9(ec(n))}function Kh(n){var r;if(D(n,N1)?r=n.o()<=1:r=!1,r)return Dn(n);var t=Ee(n);return fd(t),t}function Jh(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}if(r===0)return Dn(n);var a;if(D(n,N1)){var e=n.o()-r|0;if(e<=0)return o0();if(e===1)return J2(rc(n));if(a=M1(e),D(n,Y0)){if(D(n,Un)){var i=r,l=n.o();if(i<l)do{var u=i;i=i+1|0,a.i(n.n(u))}while(i<l)}else for(var v=n.q(r);v.k();){var f=v.l();a.i(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.i(c):_=_+1|0}return P9(a)}function x7(n){if(D(n,Y0))return Q2(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");return r.l()}function $h(n){if(D(n,Y0))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function c2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Yh(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function Qh(n,r){var t=dg(r);if(t.m())return Dn(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.i(i)}return a}function Dn(n){if(D(n,N1)){var r;switch(n.o()){case 0:r=o0();break;case 1:var t;D(n,Y0)?t=n.n(0):t=n.j().l(),r=J2(t);break;default:r=A7(n);break}return r}return P9(Ee(n))}function Zh(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function be(n,r){for(var t=n.j();t.k();){var a=t.l();r.i(a)}return r}function Ee(n){return D(n,N1)?A7(n):be(n,V())}function Vh(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,mg(r,t);var e;if(D(n,Un)?e=D(n,Y0):e=!1,e){var i=n.o(),l=(i/t|0)+((i%t|0)===0?0:1)|0,u=M1(l),v=0;n:for(;0<=v&&v<i;){var f=t2(r,i-v|0);if(f<r&&!a)break n;var _=M1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var d=n.n(c+v|0);_.i(d)}while(h<f);u.i(_),v=v+t|0}return u}for(var g=V(),k=yg(n.j(),r,t,a,!1);k.k();){var p=k.l();g.i(p)}return g}function nc(n){var r;return D(n,N1)?r=Zd(n):r=be(n,v6()),r}function rc(n){if(D(n,Y0))return I7(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function tc(n){if(D(n,Y0))return ac(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");var t=r.l();if(r.k())throw m1("Collection has more than one element.");return t}function ac(n){var r;switch(n.o()){case 0:throw B2("List is empty.");case 1:r=n.n(0);break;default:throw m1("List has more than one element.")}return r}function q7(n){this.s_1=n}s(q7).j=function(){return this.s_1.j()};function ec(n){return function(){return n.j()}}function x4(n,r){return r<=-2147483648?Ns().t_1:m3(n,r-1|0)}function P7(n,r){return Pa.u(n,r,-1)}function t2(n,r){return n>r?r:n}function h0(n,r){return n<r?r:n}function D6(n,r){return n<r?r:n}function N6(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function q1(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function Zr(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function Nn(n,r){return Tg(r>0,r),Pa.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function cl(n,r){return new f8(n,r)}function ic(n,r){return new _8(n,!0,r)}function lc(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}var a;return r===0?a=n:D(n,R9)?a=n.y(r):a=new Bt(n,r),a}function uc(n){var r=n.j();if(!r.k())return o0();var t=r.l();if(!r.k())return J2(t);var a=V();for(a.i(t);r.k();)a.i(r.l());return a}function sc(n,r){return vc(new f8(n,r))}function dl(n){return new M7(n)}function vc(n){var r=fc(n,oc);return D(r,A3)?r:o1()}function fc(n,r){return new _8(n,!1,r)}function M7(n){this.z_1=n}s(M7).j=function(){return this.z_1.j()};function oc(n){return n==null}function W4(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw m1(t1(t))}return f4(n,0,t2(r,n.length))}function _c(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw m1(t1(t))}return W4(n,h0(n.length-r|0,0))}function hc(n){return I1(n)===1?O2(n,0):null}function bB(n){return n}function EB(n){return n}function cc(n){var r=n&65535;return r}function y2(n,r){return n-r|0}function dc(n,r){return y2(n.a1_1,r instanceof e4?r.a1_1:o1())}function wl(n,r){return H7(n+r|0)}function e6(n,r){return n-r|0}function j2(n){return n}function H2(n){return String.fromCharCode(n)}function wc(n,r){return r instanceof e4?n===r.a1_1:!1}function gc(n){return n}function gl(){j7=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var j7;function kc(){return j7==null&&new gl,j7}function e4(n){kc(),this.a1_1=n}s(e4).l1=function(n){return y2(this.a1_1,n)},s(e4).d=function(n){return dc(this,n)},s(e4).toString=function(){return H2(this.a1_1)},s(e4).equals=function(n){return wc(this.a1_1,n)},s(e4).hashCode=function(){return gc(this.a1_1)};function N1(){}function pn(){}function Y0(){}function w3(){}function r0(){}function mn(){}function kl(){}var S7;function BB(){return S7}function K1(n,r){this.x1_1=n,this.y1_1=r}s(K1).z1=function(n){return g4(this.y1_1,n.y1_1)},s(K1).d=function(n){return this.z1(n instanceof K1?n:o1())},s(K1).equals=function(n){return this===n},s(K1).hashCode=function(){return Dc(this)},s(K1).toString=function(){return this.x1_1};function Z2(n){var r=n==null?null:t1(n);return r??"null"}function pl(){R7=this,this.a2_1=new r1(0,-2147483648),this.b2_1=new r1(-1,2147483647),this.c2_1=8,this.d2_1=64}var R7;function pc(){return R7==null&&new pl,R7}function r1(n,r){pc(),B7.call(this),this.e2_1=n,this.f2_1=r}s(r1).g2=function(n){return k3(this,n)},s(r1).d=function(n){return this.g2(n instanceof r1?n:o1())},s(r1).toString=function(){return Ie(this,10)},s(r1).equals=function(n){var r;return n instanceof r1?r=U4(this,n):r=!1,r},s(r1).hashCode=function(){return Cc(this)},s(r1).valueOf=function(){return q4(this)};function mc(n){var r;return n<0?r=-n:r=n,r}function Y1(){}function z6(n){var r="BooleanArray",t=yc(Array(n),!1);return t.$type$=r,t}function yc(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function w4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function T7(){return G6(),ml}var ml;function L7(){return G6(),yl}var yl,bc;function fa(){return G6(),bl}var bl;function F7(){return G6(),El}var El;function Bl(){return G6(),Il}var Il;function Ec(n){return G6(),L7()[0]=n,new r1(fa()[F7()],fa()[Bl()])}function W0(n){return G6(),(n|0)===n?z1(n):(L7()[0]=n,w(fa()[Bl()],31)+fa()[F7()]|0)}var Cl;function G6(){Cl||(Cl=!0,ml=new ArrayBuffer(8),yl=new Float64Array(T7()),bc=new Float32Array(T7()),bl=new Int32Array(T7()),L7()[0]=-1,El=fa()[0]!==0?1:0,Il=1-F7()|0)}function g3(){return m0(),Al}var Al;function Be(){return m0(),xl}var xl;function ql(){return m0(),Pl}var Pl;function Bc(){return m0(),Ml}var Ml;function zn(){return m0(),jl}var jl;function Sl(){return m0(),Rl}var Rl,Ic;function k3(n,r){if(m0(),U4(n,r))return 0;var t=nn(n),a=nn(r);return t&&!a?-1:!t&&a?1:nn(W6(n,r))?-1:1}function Gn(n){return m0(),n.e2_1}function q4(n){return m0(),n.f2_1*4294967296+Ac(n)}function Ie(n,r){if(m0(),U6(n))return"0";if(nn(n))if(U4(n,zn())){var t=k0(r),a=l4(n,t),e=Gn(W6(S2(a,t),n)),i=Ie(a,r);return i+e.toString(r)}else return"-"+Ie(i4(n),r);for(var l=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,u=Vr(Math.pow(r,l)),v=n,f="";;){var _=l4(v,u),h=Gn(W6(v,S2(_,u))),c=h.toString(r);if(v=_,U6(v))return c+f;for(;c.length<l;)c="0"+c;f=c+f}}function U4(n,r){return m0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function Cc(n){return m0(),n.e2_1^n.f2_1}function k0(n){return m0(),new r1(n,n<0?-1:0)}function nn(n){return m0(),n.f2_1<0}function W6(n,r){return m0(),K2(n,i4(r))}function Ac(n){return m0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function U6(n){return m0(),n.f2_1===0&&n.e2_1===0}function S2(n,r){if(m0(),U6(n))return g3();if(U6(r))return g3();if(U4(n,zn()))return Tl(r)?zn():g3();if(U4(r,zn()))return Tl(n)?zn():g3();if(nn(n)){var t;return nn(r)?t=S2(i4(n),i4(r)):t=i4(S2(i4(n),r)),t}else if(nn(r))return i4(S2(n,i4(r)));if(Ll(n,Sl())&&Ll(r,Sl()))return Vr(q4(n)*q4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,l=n.e2_1&65535,u=r.f2_1>>>16|0,v=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,d=0,g=0;return g=g+w(l,_)|0,d=d+(g>>>16|0)|0,g=g&65535,d=d+w(i,_)|0,c=c+(d>>>16|0)|0,d=d&65535,d=d+w(l,f)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+w(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(l,v)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((w(a,_)+w(e,f)|0)+w(i,v)|0)+w(l,u)|0)|0,h=h&65535,new r1(d<<16|g,h<<16|c)}function i4(n){return m0(),K2(xc(n),new r1(1,0))}function Vr(n){if(m0(),H6(n))return g3();if(n<=-9223372036854776e3)return zn();if(n+1>=9223372036854776e3)return Bc();if(n<0)return i4(Vr(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new r1(t,a)}function K2(n,r){m0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,l=r.f2_1>>>16|0,u=r.f2_1&65535,v=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,d=0;return d=d+(i+f|0)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+(e+v|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+u|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+l|0)|0,_=_&65535,new r1(c<<16|d,_<<16|h)}function Tl(n){return m0(),(n.e2_1&1)===1}function Ll(n,r){return m0(),k3(n,r)<0}function xc(n){return m0(),new r1(~n.e2_1,~n.f2_1)}function l4(n,r){if(m0(),U6(r))throw Uu("division by zero");if(U6(n))return g3();if(U4(n,zn())){if(U4(r,Be())||U4(r,ql()))return zn();if(U4(r,zn()))return Be();var t=O7(n,1),a=qc(l4(t,r),1);if(U4(a,g3()))return nn(r)?Be():ql();var e=W6(n,S2(r,a));return K2(a,l4(e,r))}else if(U4(r,zn()))return g3();if(nn(n)){var i;return nn(r)?i=l4(i4(n),i4(r)):i=i4(l4(i4(n),r)),i}else if(nn(r))return i4(l4(n,i4(r)));for(var l=g3(),u=n;Mc(u,r);){for(var v=q4(u)/q4(r),f=Math.max(1,Math.floor(v)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=Vr(f),d=S2(c,r);nn(d)||Pc(d,u);)f=f-h,c=Vr(f),d=S2(c,r);U6(c)&&(c=Be()),l=K2(l,c),u=W6(u,d)}return l}function O7(n,r){m0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new r1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function qc(n,r){m0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new r1(0,n.e2_1<<(t-32|0))}function Pc(n,r){return m0(),k3(n,r)>0}function Mc(n,r){return m0(),k3(n,r)>=0}function Fl(n,r){return m0(),W6(n,S2(l4(n,r),r))}function D7(n,r){return m0(),new r1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function jc(n,r){return m0(),new r1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function Ce(n){m0();var r;return n instanceof r1?r=n:r=Vr(n),r}function Sc(n){return m0(),tt(n)&&n.$type$==="LongArray"}function Rc(n){return m0(),n!=null?Sc(n):!1}var Ol;function m0(){if(!Ol){Ol=!0,Al=k0(0),xl=k0(1),Pl=k0(-1),Ml=new r1(-1,2147483647),jl=new r1(0,-2147483648),Rl=k0(16777216);var n=Array;Ic=new Xe(n,"LongArray",Rc)}}function O2(n,r){var t;return N7(n)?t=C1(n,r):t=n.b(r),t}function N7(n){return typeof n=="string"}function C1(n,r){return n.charCodeAt(r)}function I1(n){var r;return N7(n)?r=n.length:r=n.a(),r}function p3(n,r,t){var a;return N7(n)?a=f4(n,r,t):a=n.c(r,t),a}function Tc(n){return Sh(n,", ","[","]",o,o,Fc)}function Dl(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!$l(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var l=e;if(e=e+1|0,!u1(t[l],a[l]))return!1}while(e<i);return!0}function Lc(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=w(t,31)+P1(r[i])|0}while(a<e);return t}function Fc(n){return t1(n)}function g4(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=Nl(n,r):r instanceof r1?a=Nl(n,q4(r)):a=zl(n,r),t=a;break;case"string":case"boolean":case"bigint":t=zl(n,r);break;default:t=Oc(n,r);break}return t}function Nl(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function zl(n,r){return n<r?-1:n>r?1:0}function Oc(n,r){return n.d(r)}function Dc(n){return z7(n)}function $1(n){return n=n===o?null:n,Object.create(n)}function IB(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function z7(n){if(!("kotlinHashCodeValue$"in n)){var r=Gl(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function Gl(){return Math.random()*4294967296|0}function t1(n){var r;return n==null?r="null":$l(n)?r="[...]":typeof n.toString!="function"?r=Nc(n):r=n.toString(),r}function Nc(n){return Object.prototype.toString.call(n)}function u1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(K7(n)&&K7(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!tt(n.$bound)||!tt(r.$bound))return!1;var i=n.$bound,l=r.$bound;return Dl(i,l)}return n===r}function P1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():z7(n);break;case"function":t=K7(n)?zc(n):z7(n);break;case"number":t=W0(n);break;case"boolean":t=b2(n);break;case"string":t=a2(String(n));break;case"bigint":t=Gc(n);break;case"symbol":t=Wc(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function zc(n){var r=n.$flags;r=w(31,r)+P1(n.$id)|0;var t=w(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&tt(e)){var i=e;r=w(31,r)+Lc(i)|0}return r}function b2(n){return n?1231:1237}function a2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var l=n.charCodeAt(i);r=w(r,31)+l|0}while(i!==e);return r}function Gc(n){var r=BigInt(32),t=BigInt(4294967295),a=mc(n),e=0,i;n<0?i=-1:i=1;var l=i;n:for(;;){if(a==0)break n;var u=a&t,v=Number(u);e=w(31,e)+v|0,a=a>>r}return w(e,l)}function Wc(n){var r=Uc(n)?Xc():Hc(),t=r.get(n);if(t!==o)return t;var a=Gl();return r.set(n,a),a}function Uc(n){return Symbol.keyFor(n)!=o}function Xc(){return G7===o&&(G7=new Map),G7}function Hc(){return W7===o&&(W7=new WeakMap),W7}var G7,W7;function CB(n){var r="Should be lowered";throw N0(t1(r))}function AB(n){var r="Should be lowered";throw N0(t1(r))}function t0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function s(n){return n.prototype}function Kc(n,r){var t;if(Wl(n)){var a;if(Wl(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function Wl(n){return n===o}function Ae(n,r,t){U7(n,"message",Kc(r,t)),U7(n,"cause",t),U7(n,"name",Object.getPrototypeOf(n).constructor.name)}function U7(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function yn(){throw g9()}function Jc(){throw k9()}function o1(){throw p9()}function U0(n){var r;return n==null?Jc():r=n,r}function xB(){return Xl()}function Ul(n,r,t,a,e,i){var l=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:l,defaultConstructor:t}}function P(n,r,t,a,e,i,l,u){var v="class";X7(v,n,r,t,a,e,i,l,u)}function X7(n,r,t,a,e,i,l,u,v){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=Ul(n,t,a,u,v,l);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var d=i[h];h=h+1|0,Object.assign(_,d.prototype),_[d.Symbol]=!0}n==="interface"&&(r.Symbol=Xl())}function Xl(){return"#__interface_"+$c()}function $c(){return oa===o&&(oa=0),oa=oa+1|0,oa}var oa;function D1(n,r,t,a,e,i,l,u){var v="object";X7(v,n,r,t,a,e,i,l,u)}function D2(n,r,t,a,e,i,l,u){var v="interface";X7(v,n,r,t,a,e,i,l,u)}function Yc(n,r,t,a){P(n,"Lambda",o,r,t,a,o,o)}function qB(n,r,t,a){P(n,"Coroutine",o,r,t,a,o,o)}function PB(n,r,t,a){P(n,"FunctionReference",o,r,t,a,o,o)}function e2(n,r,t,a){D1(n,"Companion",o,r,t,a,o,o)}function Hl(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var l=n[0],u=new l.constructor(r);l.$type$!=null&&(u.$type$=l.$type$),r=0;var v=0,f=n.length-1|0;if(v<=f)do{var _=v;v=v+1|0;var h=n[_],c=0,d=h.length-1|0;if(c<=d)do{var g=c;c=c+1|0;var k=r;r=k+1|0,u[k]=h[g]}while(g!==d)}while(_!==f);return u}function u4(n){return n<<24>>24}function z1(n){var r;return n instanceof r1?r=Gn(n):r=Qc(n),r}function Qc(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function Zc(n){return n<<16>>16}function H7(n){var r=z1(n),t=Zc(r);return cc(t)}function m3(n,r){return new J4(n,r)}function Vc(){return rt(),Kl}var Kl;function nt(){return rt(),Ul("class",o,o,o,o,o)}function xe(n,r,t,a,e,i){return rt(),a.get=a,a.set=e,a.callableName=n,nd(a,rd(r,e),t)}function nd(n,r,t){rt(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function rd(n,r){return rt(),Vc()[n][r==null?0:1]}function _a(n,r,t,a,e,i){return rt(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var Jl;function rt(){if(!Jl){Jl=!0;var n=[nt(),nt()],r=[nt(),nt()];Kl=[n,r,[nt(),nt()]]}}function $l(n){return tt(n)||b7(n)}function tt(n){return Array.isArray(n)}function K7(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function D(n,r){return n[r.Symbol]===!0}function at(n){var r;return tt(n)?r=!n.$type$:r=!1,r}function td(n){var r;return typeof n=="number"?r=!0:r=n instanceof r1,r}function ha(n){var r=typeof n;return r==="string"||r==="boolean"||td(n)||D(n,sa)}function E2(n){return typeof n=="string"||D(n,E7)}function MB(){return ad(),o}var o,Yl;function ad(){Yl||(Yl=!0,o=void 0)}function ed(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,C0.j2(t,a,n.length),n.fill(r,t,a)}function ca(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=m9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function J7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}return Ew(n,r,null)}function id(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function $7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=m9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function ld(n){var r=void 0;n.sort(r)}function Ql(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=m9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function ud(n,r){return Dl(n,r)}function Y7(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,C0.j2(t,a,n.length),n.fill(r,t,a)}function X6(n){return new l2(n)}function sd(n,r){n.length>1&&du(n,r)}function vd(n){n.length>1&&Id(n)}function et(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,C0.j2(t,a,n.length),n.fill(r,t,a)}function Q7(n,r,t){for(var a=new Int32Array(t),e=0,i=0,l=0,u=0,v=n.length;u<v;){var f=C1(n,u);u=u+1|0;var _=r[j2(f)];if(i=i|(_&31)<<l,_<32){var h=e;e=h+1|0,a[h]=i,i=0,l=0}else l=l+5|0}return a}function fd(n){var r=(n.o()/2|0)-1|0;if(r<0)return F;var t=g6(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function Zl(n){return Vl(n)>=0}function Vl(n){var r=j2(n),t=nu(tu().l2_1,r),a=r-tu().l2_1[t]|0;return a<10?a:-1}function nu(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function ru(){Z7=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var Z7;function tu(){return Z7==null&&new ru,Z7}function od(n){return _d(n)!==0}function _d(n){var r=j2(n),t=nu(qe().m2_1,r),a=qe().m2_1[t],e=(a+qe().n2_1[t]|0)-1|0,i=qe().o2_1[t];if(r>e)return 0;var l=i&3;if(l===0){var u=2,v=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,v=v+(i>>u&127)|0,v>r)return 3;if(u=u+7|0,v=v+(i>>u&127)|0,v>r)return 0;u=u+7|0}while(f<=1);return 3}if(i<=7)return l;var h=r-a|0,c=i<=31?h%2|0:h;return i>>w(2,c)&3}function au(){V7=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=I1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=C1(n,e);r[j2(i)]=e}while(t<=a);var l="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",u=Q7(l,r,222),v=new Int32Array(u.length),f=0,_=u.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?v[h]=u[h]:v[h]=v[h-1|0]+u[h]|0}while(f<=_);this.m2_1=v;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=Q7(c,r,222);var d="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=Q7(d,r,222)}var V7;function qe(){return V7==null&&new au,V7}function hd(n){var r=j2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function G1(){}function Pe(n){for(var r=M0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),l=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,l)}return r}function H6(n){return n!==n}function cd(n){var r;return n===0?r=0:r=1<<(31-el(n)|0),r}function eu(n){return n===1/0||n===-1/0}function dd(n){return Ec(n)}function wd(n){return!eu(n)&&!H6(n)}function n9(){}s(n9).toString=function(){return"kotlin.Unit"};var F;function jB(){return F}function i6(n){var r;return n.toArray!==void 0?r=n.toArray():r=lu(n),r}function R0(n){return n<0&&ag(),n}function i2(n,r,t,a,e){C0.j2(a,e,n.length);var i=e-a|0;if(C0.j2(t,t+i|0,r.length),b7(r)&&b7(n)){var l=n.subarray(a,e);r.set(l,t)}else if(n!==r||t<=a){var u=0;if(u<i)do{var v=u;u=u+1|0,r[t+v|0]=n[a+v|0]}while(u<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function iu(n,r){return r}function lu(n){return eg(n)}function gd(n,r){return Array(r)}function J2(n){var r=[n];return new l2(r)}function uu(n){return og([n])}function X4(n){return n<0&&ig(),n}function da(n){return pg([n])}function SB(n){return n}function kd(n,r){su(n,r)}function pd(n){su(n,Rs())}function su(n,r){if(n.o()<=1)return F;var t=i6(n);du(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function rn(){o4.call(this)}s(rn).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.i(a)&&(r=!0)}return r},s(rn).toJSON=function(){return this.toArray()},s(rn).s2=function(){};function K6(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}s(K6).k=function(){return this.t2_1<this.v2_1.o()},s(K6).l=function(){if(!this.k())throw V2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},s(K6).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw N0(t1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function vu(n,r){this.c3_1=n,K6.call(this,n),C0.d3(r,this.c3_1.o()),this.t2_1=r}function l6(n,r,t){k4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,C0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}s(l6).i3=function(n,r){C0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},s(l6).n=function(n){return C0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},s(l6).y2=function(n){C0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},s(l6).k2=function(n,r){return C0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},s(l6).o=function(){return this.h3_1},s(l6).s2=function(){return this.f3_1.s2()};function k4(){rn.call(this),this.x2_1=0}s(k4).i=function(n){return this.s2(),this.i3(this.o(),n),!0},s(k4).j=function(){return new K6(this)},s(k4).r=function(n){return this.n1(n)>=0},s(k4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},s(k4).q=function(n){return new vu(this,n)},s(k4).o1=function(n,r){return new l6(this,n,r)},s(k4).equals=function(n){return n===this?!0:n!=null&&D(n,Y0)?C0.k3(this,n):!1},s(k4).hashCode=function(){return C0.l3(this)};function u6(){P4.call(this),this.o3_1=null,this.p3_1=null}s(u6).q3=function(){return new b3(this)},s(u6).r3=function(){return new E3(this)},s(u6).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},s(u6).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},s(u6).s2=function(){};function bn(){rn.call(this)}s(bn).equals=function(n){return n===this?!0:n!=null&&D(n,pn)?bt.v3(this,n):!1},s(bn).hashCode=function(){return bt.w3(this)};function fu(n){if(!(n>=0)){var r="capacity must be non-negative.";throw m1(t1(r))}return Array(n)}function Me(n,r,t){n.fill(null,r,t)}function ou(n,r){return J7(n,r)}function _u(n,r){n[r]=null}function hu(){r9=this;var n=this,r=M1(0);r.h_1=!0,n.x3_1=r}var r9;function cu(){return r9==null&&new hu,r9}function md(n){var r=[];return l2.call(n,r),n}function V(){return md($1(s(l2)))}function yd(n,r){var t=[];if(l2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw m1(t1(a))}return r}function M1(n){return yd(n,$1(s(l2)))}function bd(n,r){var t=i6(n);return l2.call(r,t),r}function je(n){return bd(n,$1(s(l2)))}function Ed(n,r){var t=n.o();return n.g_1.length=n.o()+r|0,t}function t9(n,r){return C0.j3(r,n.o()),r}function Bd(n,r){return C0.d3(r,n.o()),r}function l2(n){cu(),k4.call(this),this.g_1=n,this.h_1=!1}s(l2).y3=function(){return this.s2(),this.h_1=!0,this.o()>0?this:cu().x3_1},s(l2).o=function(){return this.g_1.length},s(l2).n=function(n){return this.g_1[t9(this,n)]},s(l2).k2=function(n,r){this.s2(),t9(this,n);var t=this.g_1[n];return this.g_1[n]=r,t},s(l2).i=function(n){return this.s2(),this.g_1.push(n),this.x2_1=this.x2_1+1|0,!0},s(l2).i3=function(n,r){this.s2(),this.g_1.splice(Bd(this,n),0,r),this.x2_1=this.x2_1+1|0},s(l2).p=function(n){if(this.s2(),n.m())return!1;for(var r=Ed(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=R0(i);this.g_1[r+l|0]=e}return this.x2_1=this.x2_1+1|0,!0},s(l2).y2=function(n){this.s2(),t9(this,n),this.x2_1=this.x2_1+1|0;var r;return n===g6(this)?r=this.g_1.pop():r=this.g_1.splice(n,1)[0],r},s(l2).z3=function(){this.s2();var n=this;n.g_1=[],this.x2_1=this.x2_1+1|0},s(l2).n1=function(n){return Ph(this.g_1,n)},s(l2).toString=function(){return Tc(this.g_1)},s(l2).a4=function(){return[].slice.call(this.g_1)},s(l2).toArray=function(){return this.a4()},s(l2).s2=function(){if(this.h_1)throw Xn()};var Se;function du(n,r){if(wu()){var t=Cd(r);n.sort(t)}else gu(n,0,ye(n),r)}function Id(n){if(wu()){var r=Ad;n.sort(r)}else gu(n,0,ye(n),Rs())}function wu(){var n=Se;if(n!=null)return n;Se=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=xd;r.sort(e);var i=1,l=r.length;if(i<l)do{var u=i;i=i+1|0;var v=r[u-1|0],f=r[u];if((v&3)===(f&3)&&v>=f)return!1}while(i<l);return Se=!0,!0}function gu(n,r,t,a){var e=n.length,i=Array(e),l=a9(n,i,r,t,a);if(l!==n){var u=r;if(u<=t)do{var v=u;u=u+1|0,n[v]=l[v]}while(v!==t)}}function a9(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,l=a9(n,r,t,i,e),u=a9(n,r,i+1|0,a,e),v=l===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var d=l[f],g=u[_];e.compare(d,g)<=0?(v[c]=d,f=f+1|0):(v[c]=g,_=_+1|0)}else f<=i?(v[c]=l[f],f=f+1|0):(v[c]=u[_],_=_+1|0)}while(c!==a);return v}function Cd(n){return function(r,t){return n.compare(r,t)}}function Ad(n,r){return g4(n,r)}function xd(n,r){return(n&3)-(r&3)|0}function e9(n,r){return u6.call(r),s4.call(r),r.f4_1=n,r}function ku(n){return e9(u9(),n),n}function X0(){return ku($1(s(s4)))}function qd(n,r,t){return e9(xu(n,r),t),t}function pu(n,r){return qd(n,1,r),r}function Pd(n){return pu(n,$1(s(s4)))}function mu(n,r){return e9(Td(n),r),r}function i9(n){return mu(n,$1(s(s4)))}s(s4).z3=function(){this.f4_1.z3()},s(s4).r1=function(n){return this.f4_1.h4(n)},s(s4).s1=function(n){return this.f4_1.s1(n)},s(s4).q3=function(){return new y3(this.f4_1)},s(s4).r3=function(){return new tn(this.f4_1)},s(s4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new l9(this.f4_1);this.g4_1=t,r=t}else r=n;return r},s(s4).t1=function(n){return this.f4_1.t1(n)},s(s4).r2=function(n,r){return this.f4_1.r2(n,r)},s(s4).o=function(){return this.f4_1.o()},s(s4).i4=function(n){return this.f4_1.i4(n)};function s4(){this.g4_1=null}function y3(n){bn.call(this),this.j4_1=n}s(y3).o=function(){return this.j4_1.o()},s(y3).m=function(){return this.j4_1.o()===0},s(y3).r=function(n){return this.j4_1.h4(n)},s(y3).i=function(n){throw Xn()},s(y3).p=function(n){throw Xn()},s(y3).j=function(){return this.j4_1.k4()},s(y3).s2=function(){return this.j4_1.l4()};function tn(n){rn.call(this),this.m4_1=n}s(tn).o=function(){return this.m4_1.o()},s(tn).m=function(){return this.m4_1.o()===0},s(tn).n4=function(n){return this.m4_1.s1(n)},s(tn).r=function(n){return this.n4(n)},s(tn).o4=function(n){throw Xn()},s(tn).i=function(n){return this.o4(n)},s(tn).p4=function(n){throw Xn()},s(tn).p=function(n){return this.p4(n)},s(tn).j=function(){return this.m4_1.q4()},s(tn).s2=function(){return this.m4_1.l4()};function l9(n){an.call(this,n)}s(l9).j=function(){return this.s4_1.t4()};function an(n){bn.call(this),this.s4_1=n}s(an).o=function(){return this.s4_1.o()},s(an).m=function(){return this.s4_1.o()===0},s(an).u4=function(n){return this.s4_1.w4(n)},s(an).r=function(n){return n!=null&&D(n,w3)?this.u4(n!=null&&D(n,w3)?n:o1()):!1},s(an).v4=function(n){throw Xn()},s(an).i=function(n){return this.v4(n!=null&&D(n,w3)?n:o1())},s(an).p=function(n){throw Xn()},s(an).m1=function(n){return this.s4_1.x4(n)},s(an).s2=function(){return this.s4_1.l4()};function wa(n){this.y4_1=n}s(wa).k=function(){return this.y4_1.k()},s(wa).l=function(){return this.y4_1.l().p1()},s(wa).w2=function(){return this.y4_1.w2()};function b3(n){bn.call(this),this.z4_1=n}s(b3).a5=function(n){throw De("Add is not supported on keys")},s(b3).i=function(n){return this.a5(n)},s(b3).h4=function(n){return this.z4_1.r1(n)},s(b3).r=function(n){return this.h4(n)},s(b3).j=function(){var n=this.z4_1.w1().j();return new wa(n)},s(b3).o=function(){return this.z4_1.o()},s(b3).s2=function(){return this.z4_1.s2()};function ga(n){this.b5_1=n}s(ga).k=function(){return this.b5_1.k()},s(ga).l=function(){return this.b5_1.l().q1()},s(ga).w2=function(){return this.b5_1.w2()};function E3(n){rn.call(this),this.c5_1=n}s(E3).o4=function(n){throw De("Add is not supported on values")},s(E3).i=function(n){return this.o4(n)},s(E3).n4=function(n){return this.c5_1.s1(n)},s(E3).r=function(n){return this.n4(n)},s(E3).j=function(){var n=this.c5_1.w1().j();return new ga(n)},s(E3).o=function(){return this.c5_1.o()},s(E3).s2=function(){return this.c5_1.s2()};function Re(n,r){return bn.call(r),Wn.call(r),r.d5_1=n,r}function yu(n){return Re(u9(),n),n}function ka(){return yu($1(s(Wn)))}function Md(n,r){Re(Au(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function bu(n,r,t){return Re(xu(n,r),t),t}function jd(n,r){return bu(n,1,r),r}function Eu(n){return jd(n,$1(s(Wn)))}s(Wn).i=function(n){return this.d5_1.r2(n,!0)==null},s(Wn).r=function(n){return this.d5_1.h4(n)},s(Wn).m=function(){return this.d5_1.o()===0},s(Wn).j=function(){return this.d5_1.k4()},s(Wn).o=function(){return this.d5_1.o()};function Wn(){}function Bu(n,r){return cd(w(h0(r,1),3))}function Iu(n,r){return el(r)+1|0}function Cu(n){if(n.o5_1.l5_1!==n.q5_1)throw Ju("The backing map has been modified after this entry was obtained.")}function Sd(n){return Te(8,n),n}function u9(){return Sd($1(s(V0)))}function Te(n,r){return V0.call(r,fu(n),null,new Int32Array(n),new Int32Array(Bu(lt,n)),2,0),r}function Au(n){return Te(n,$1(s(V0)))}function Rd(n,r){return Te(n.o(),r),r.i4(n),r}function Td(n){return Rd(n,$1(s(V0)))}function Ld(n,r,t){if(Te(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw m1(t1(a))}return t}function xu(n,r){return Ld(n,r,$1(s(V0)))}function it(n){return n.e5_1.length}function B3(n){return n.h5_1.length}function Le(n){n.l5_1=n.l5_1+1|0}function qu(n,r){Fd(n,r)?Mu(n,!0):Od(n,n.j5_1+r|0)}function Fd(n,r){var t=it(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(it(n)/4|0)}function Od(n,r){if(r<0)throw zu("too many elements");if(r>it(n)){var t=C0.r5(it(n),r);n.e5_1=ou(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:ou(e,t),n.g5_1=ca(n.g5_1,t);var i=Bu(lt,t);i>B3(n)&&ju(n,i)}}function Pu(n){var r=n.f5_1;if(r!=null)return r;var t=fu(it(n));return n.f5_1=t,t}function Fe(n,r){return r==null?0:w(P1(r),-1640531527)>>>n.k5_1|0}function Mu(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}Me(n.e5_1,a,n.j5_1),e==null||Me(e,a,n.j5_1),n.j5_1=a}function ju(n,r){Le(n),n.j5_1>n.m5_1&&Mu(n,!1),n.h5_1=new Int32Array(r),n.k5_1=Iu(lt,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!Dd(n,a))throw N0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function Dd(n,r){for(var t=Fe(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=B3(n)-1|0)}}function s9(n,r){for(var t=Fe(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(u1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=B3(n)-1|0)}}function Nd(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&u1(U0(n.f5_1)[t],r))return t}return-1}function Su(n,r){n.l4();n:for(;;)for(var t=Fe(n,r),a=t2(w(n.i5_1,2),B3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=it(n)){qu(n,1);continue n}var l=n.j5_1;n.j5_1=l+1|0;var u=l;return n.e5_1[u]=r,n.g5_1[u]=t,n.h5_1[t]=u+1|0,n.m5_1=n.m5_1+1|0,Le(n),e>n.i5_1&&(n.i5_1=e),u}if(u1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){ju(n,w(B3(n),2));continue n}var v=t;t=v-1|0,v===0&&(t=B3(n)-1|0)}}function zd(n,r){_u(n.e5_1,r);var t=n.f5_1;t==null||_u(t,r),Gd(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,Le(n)}function Gd(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=B3(n)-1|0);var l=n.h5_1[t];if(e=e+1|0,e>n.i5_1||l===0)return n.h5_1[a]=0,F;var u=Fe(n,n.e5_1[l-1|0]);((u-t|0)&(B3(n)-1|0))>=e&&(n.h5_1[a]=l,n.g5_1[l-1|0]=a,a=t,e=0)}}function Wd(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function Ud(n,r){var t=Su(n,r.p1()),a=Pu(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return u1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function Xd(n,r){if(r.m())return!1;qu(n,r.o());for(var t=r.j(),a=!1;t.k();)Ud(n,t.l())&&(a=!0);return a}function Ru(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var lt;function RB(){return lt}function En(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}s(En).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},s(En).k=function(){return this.x5_1<this.w5_1.j5_1},s(En).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw N0(t1(n))}this.w5_1.l4(),zd(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},s(En).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw d9()};function v9(n){En.call(this,n)}s(v9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw V2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function f9(n){En.call(this,n)}s(f9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw V2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=U0(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function pa(n){En.call(this,n)}s(pa).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw V2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new J6(this.w5_1,this.y5_1);return this.a6(),t},s(pa).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw V2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:P1(t),e=a??0,i=U0(this.w5_1.f5_1)[this.y5_1],l=i==null?null:P1(i),u=e^(l??0);return this.a6(),u},s(pa).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw V2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];u1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=U0(this.w5_1.f5_1)[this.y5_1];u1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function J6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}s(J6).p1=function(){return Cu(this),this.o5_1.e5_1[this.p5_1]},s(J6).q1=function(){return Cu(this),U0(this.o5_1.f5_1)[this.p5_1]},s(J6).equals=function(n){var r,t;return n!=null&&D(n,w3)?t=u1(n.p1(),this.p1()):t=!1,t?r=u1(n.q1(),this.q1()):r=!1,r},s(J6).hashCode=function(){var n=this.p1(),r=n==null?null:P1(n),t=r??0,a=this.q1(),e=a==null?null:P1(a);return t^(e??0)},s(J6).toString=function(){return Z2(this.p1())+"="+Z2(this.q1())};function V0(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=Iu(lt,B3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}s(V0).o=function(){return this.m5_1},s(V0).u6=function(){this.l4(),this.n5_1=!0},s(V0).s1=function(n){return Nd(this,n)>=0},s(V0).t1=function(n){var r=s9(this,n);return r<0?null:U0(this.f5_1)[r]},s(V0).h4=function(n){return s9(this,n)>=0},s(V0).r2=function(n,r){var t=Su(this,n),a=Pu(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},s(V0).i4=function(n){this.l4(),Xd(this,n.w1())},s(V0).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);Me(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||Me(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,Le(this)},s(V0).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&D(n,r0)?t=Wd(this,n):t=!1,r=t}return r},s(V0).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},s(V0).toString=function(){var n=h6(2+w(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},s(V0).l4=function(){if(this.n5_1)throw Xn()},s(V0).w4=function(n){var r=s9(this,n.p1());return r<0?!1:u1(U0(this.f5_1)[r],n.q1())},s(V0).v6=function(n){return this.w4(D(n,w3)?n:o1())},s(V0).k4=function(){return new v9(this)},s(V0).q4=function(){return new f9(this)},s(V0).t4=function(){return new pa(this)};function Tu(){}function Hd(n){return ku(n),s6.call(n),n}function M0(){return Hd($1(s(s6)))}function Kd(n,r){return pu(n,r),s6.call(r),r}function en(n){return Kd(n,$1(s(s6)))}function Jd(n,r){return mu(n,r),s6.call(r),r}function $d(n){return Jd(n,$1(s(s6)))}s(s6).s2=function(){return this.f4_1.l4()};function s6(){}function Yd(n){return yu(n),Bn.call(n),n}function v6(){return Yd($1(s(Bn)))}function Qd(n,r){return Md(n,r),Bn.call(r),r}function Zd(n){return Qd(n,$1(s(Bn)))}function Vd(n,r,t){return bu(n,r,t),Bn.call(t),t}function nw(n,r){return Vd(n,1,r),r}function o9(n){return nw(n,$1(s(Bn)))}function rw(n,r){return Re(n,r),Bn.call(r),r}function tw(n){return rw(n,$1(s(Bn)))}function Lu(){_9=this;var n=this,r=Au(0);r.u6(),n.c7_1=tw(r)}var _9;function aw(){return _9==null&&new Lu,_9}s(Bn).y3=function(){return this.d5_1.u6(),this.o()>0?this:aw().c7_1},s(Bn).s2=function(){return this.d5_1.l4()};function Bn(){}function Un(){}function I3(n){Oe.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}s(I3).m7=function(){return U0(this.l7_1)},s(I3).n7=function(n){for(var r=this,t=Qs(n)?null:n,a=ak(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===er())return F;t=i,a=null}catch(c){var l=c;t=null,a=l}e.q7();var u=U0(e.f7_1);if(u instanceof I3)r=u;else{if(a!=null){var v=a,f=nv(v);u.r7(f)}else{var _=t,h=_;u.r7(h)}return F}}},s(I3).r7=function(n){return this.n7(n)};function ut(){}s(ut).m7=function(){var n="This continuation is already complete";throw N0(t1(n))},s(ut).n7=function(n){var r="This continuation is already complete";throw N0(t1(r))},s(ut).r7=function(n){return this.n7(n)},s(ut).toString=function(){return"This continuation is already complete"};var h9;function TB(){return h9}function Oe(){this.p7_1=null}s(Oe).q7=function(){var n=this.p7_1;n!=null&&n!==this&&U0(this.m7().s7(z9)).t7(n),this.p7_1=h9};function ew(n,r,t){return new c9(t,n,r,t)}function LB(n,r,t){throw new C8("It is intrinsic method")}function c9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,I3.call(this,D(n,It)?n:o1())}s(c9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function iw(n){return In(n),st.call(n),n}function Xn(){var n=iw($1(s(st)));return t0(n,Xn),n}function lw(n,r){return o6(n,r),st.call(r),r}function De(n){var r=lw(n,$1(s(st)));return t0(r,De),r}function st(){t0(this,st)}function Fu(n){return In(n),f6.call(n),n}function Ou(){var n=Fu($1(s(f6)));return t0(n,Ou),n}function Du(n,r){return o6(n,r),f6.call(r),r}function m1(n){var r=Du(n,$1(s(f6)));return t0(r,m1),r}function f6(){t0(this,f6)}function In(n){return Gu(n),v4.call(n),n}function Nu(){var n=In($1(s(v4)));return t0(n,Nu),n}function o6(n,r){return Ne(n,r),v4.call(r),r}function zu(n){var r=o6(n,$1(s(v4)));return t0(r,zu),r}function v4(){t0(this,v4)}function Gu(n){return Ae(n),Hn.call(n),n}function Wu(){var n=Gu($1(s(Hn)));return t0(n,Wu),n}function Ne(n,r){return Ae(r,n),Hn.call(r),r}function Uu(n){var r=Ne(n,$1(s(Hn)));return t0(r,Uu),r}function Hn(){t0(this,Hn)}function uw(n){return In(n),vt.call(n),n}function V2(){var n=uw($1(s(vt)));return t0(n,V2),n}function sw(n,r){return o6(n,r),vt.call(r),r}function B2(n){var r=sw(n,$1(s(vt)));return t0(r,B2),r}function vt(){t0(this,vt)}function vw(n){return In(n),ft.call(n),n}function Xu(){var n=vw($1(s(ft)));return t0(n,Xu),n}function fw(n,r){return o6(n,r),ft.call(r),r}function Cn(n){var r=fw(n,$1(s(ft)));return t0(r,Cn),r}function ft(){t0(this,ft)}function ow(n){return In(n),$6.call(n),n}function Hu(){var n=ow($1(s($6)));return t0(n,Hu),n}function Ku(n,r){return o6(n,r),$6.call(r),r}function N0(n){var r=Ku(n,$1(s($6)));return t0(r,N0),r}function $6(){t0(this,$6)}function _w(n){return In(n),ot.call(n),n}function d9(){var n=_w($1(s(ot)));return t0(n,d9),n}function hw(n,r){return o6(n,r),ot.call(r),r}function Ju(n){var r=hw(n,$1(s(ot)));return t0(r,Ju),r}function ot(){t0(this,ot)}function cw(n){return In(n),_t.call(n),n}function $u(){var n=cw($1(s(_t)));return t0(n,$u),n}function dw(n,r){return o6(n,r),_t.call(r),r}function w9(n){var r=dw(n,$1(s(_t)));return t0(r,w9),r}function _t(){t0(this,_t)}function ww(n){return Fu(n),ht.call(n),n}function Yu(){var n=ww($1(s(ht)));return t0(n,Yu),n}function gw(n,r){return Du(n,r),ht.call(r),r}function Qu(n){var r=gw(n,$1(s(ht)));return t0(r,Qu),r}function ht(){t0(this,ht)}function kw(n){return Ae(n),ct.call(n),n}function Zu(){var n=kw($1(s(ct)));return t0(n,Zu),n}function pw(n,r){return Ae(r,n),ct.call(r),r}function ct(){t0(this,ct)}function mw(n){return In(n),ze.call(n),n}function g9(){var n=mw($1(s(ze)));return t0(n,g9),n}function ze(){t0(this,ze)}function yw(n){return In(n),Ge.call(n),n}function k9(){var n=yw($1(s(Ge)));return t0(n,k9),n}function Ge(){t0(this,Ge)}function bw(n){return In(n),We.call(n),n}function p9(){var n=bw($1(s(We)));return t0(n,p9),n}function We(){t0(this,We)}function m9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var l=e,u=e;e=u+1|0,i[l]=n[u]}return r}function Ew(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function Ue(n){return new Sa(n)}function x0(n){var r;if(H6(n))throw m1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=z1(Math.round(n)),r}function Vu(n){return n<0?-n|0:n}function Bw(n){var r;if(H6(n))throw m1("Cannot round NaN value.");return n>q4(new r1(-1,2147483647))?r=new r1(-1,2147483647):n<q4(new r1(0,-2147483648))?r=new r1(0,-2147483648):r=Ce(Math.round(n)),r}function Xe(n,r,t){_6.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}s(Xe).l8=function(){return this.i8_1},s(Xe).m8=function(){return this.j8_1};function _6(){}s(_6).equals=function(n){var r;return n instanceof ns?r=!1:n instanceof _6?r=u1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},s(_6).hashCode=function(){var n=this.m8(),r=n==null?null:a2(n);return r??0},s(_6).toString=function(){return"class "+this.m8()};function ns(){}function ma(){}function rs(n){n.lastIndex=0}function Iw(n){return ya.call(n,null),n}function ts(){var n=Iw($1(s(ya)));return t0(n,ts),n}function ya(n){Ne(n,this),t0(this,ya)}function Cw(n,r){return as(r),r}function h6(n){return Cw(n,$1(s($2)))}function as(n){return $2.call(n,""),n}function I2(){return as($1(s($2)))}function $2(n){this.q6_1=n}s($2).a=function(){return this.q6_1.length},s($2).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(I1(r)-1|0))t=O2(r,n);else throw Cn("index: "+n+", length: "+this.a()+"}");return t},s($2).c=function(n,r){return f4(this.q6_1,n,r)},s($2).t6=function(n){return this.q6_1=this.q6_1+H2(n),this},s($2).e=function(n){return this.q6_1=this.q6_1+Z2(n),this},s($2).n8=function(n,r,t){return this.o8(n??"null",r,t)},s($2).r6=function(n){return this.q6_1=this.q6_1+Z2(n),this},s($2).p8=function(n){return this.q6_1=this.q6_1+n,this},s($2).q8=function(n){return this.s6(n.toString())},s($2).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},s($2).toString=function(){return this.q6_1},s($2).r8=function(){return this.q6_1="",this},s($2).o8=function(n,r,t){var a=t1(n);return C0.s8(r,t,a.length),this.q6_1=this.q6_1+f4(a,r,t),this};function He(n){var r=H2(n).toUpperCase();return r.length>1?n:C1(r,0)}function Aw(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:y2(n,128)<0?!1:Zl(n)||od(n)}function Ke(n){return hd(n)}function es(n){return 48<=n&&n<=57?!0:y2(n,128)<0?!1:Zl(n)}function xw(n,r){return Ie(n,ba(r))}function ba(n){if(!(2<=n&&n<=36))throw m1("radix "+n+" was not in valid range 2..36");return n}function is(n){var r=+n,t;return H6(r)&&!ss(n)||r===0&&b8(n)?t=null:t=r,t}function ls(n){var r=H0(n),t;return r==null?m8(n):t=r,t}function dt(n){var r=+n;return(H6(r)&&!ss(n)||r===0&&b8(n))&&m8(n),r}function Y6(n,r){return n.toString(ba(r))}function Je(n,r){var t=p8(n,r),a;return t==null?m8(n):a=t,a}function us(n){var r=Dg(n),t;return r==null?m8(n):t=r,t}function ss(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function y9(n,r){var t=y2(n,48)>=0&&y2(n,57)<=0?e6(n,48):y2(n,65)>=0&&y2(n,90)<=0?e6(n,65)+10|0:y2(n,97)>=0&&y2(n,122)<=0?e6(n,97)+10|0:y2(n,128)<0?-1:y2(n,65313)>=0&&y2(n,65338)<=0?e6(n,65313)+10|0:y2(n,65345)>=0&&y2(n,65370)<=0?e6(n,65345)+10|0:Vl(n);return t>=r?-1:t}function qw(n,r,t){return ln.call(t,n,da(r)),t}function c6(n,r){return qw(n,r,$1(s(ln)))}function Pw(n,r){return ln.call(r,n,xn()),r}function H4(n){return Pw(n,$1(s(ln)))}function $e(){b9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}s($e).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},s($e).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var b9;function Ye(){return b9==null&&new $e,b9}function Mw(n){return function(r){return Tw(r,n)}}function ln(n,r){Ye(),this.y8_1=n,this.z8_1=a6(r),this.a9_1=new RegExp(n,Rw(r,"gu")),this.b9_1=null,this.c9_1=null}s(ln).d9=function(n){rs(this.a9_1);var r=this.a9_1.exec(t1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===I1(n)},s(ln).e9=function(n){return rs(this.a9_1),this.a9_1.test(t1(n))},s(ln).f9=function(n,r){if(r<0||r>I1(n))throw Cn("Start index out of bounds: "+r+", input length: "+I1(n));return os(this.a9_1,t1(n),r,this.a9_1)},s(ln).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},s(ln).h9=function(n,r){if(!$n(r,92)&&!$n(r,36)){var t=t1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,Mw(r))},s(ln).i9=function(n,r){var t=this.g9(n);if(t==null)return t1(n);var a=0,e=I1(n),i=h6(e);do{var l=U0(t);i.n8(n,a,l.j9().n9()),i.e(r(l)),a=l.j9().o9()+1|0,t=l.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},s(ln).toString=function(){return this.a9_1.toString()};var vs;function jw(){if(vs)return F;vs=!0,fs=new E9("IGNORE_CASE",0,"i"),Sw=new E9("MULTILINE",1,"m")}var fs,Sw;function E9(n,r,t){K1.call(this,n,r),this.r9_1=t}function Q6(n){this.s9_1=n}s(Q6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},s(Q6).hashCode=function(){return a2(this.s9_1)},s(Q6).equals=function(n){return this===n?!0:!(!(n instanceof Q6)||this.s9_1!==n.s9_1)};function Rw(n,r){return m2(n,"",r,o,o,o,Dw)}function os(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=m3(e.index,n.lastIndex-1|0);return new Z6(i,e,a,r)}function Tw(n,r){for(var t=0,a=I2();t<r.length;){var e=t;t=e+1|0;var i=C1(r,e);if(i===92){if(t===r.length)throw m1("The Char to be escaped is missing");var l=t;t=l+1|0,a.t6(C1(r,l))}else if(i===36){if(t===r.length)throw m1("Capturing group index is missing");if(C1(r,t)===123){t=t+1|0;var u=Lw(r,t);if(t===u)throw m1("Named capturing group reference should have a non-empty name");if(u===r.length||C1(r,u)!==125)throw m1("Named capturing group reference is missing trailing '}'");var v=f4(r,t,u),f=Fw(n.t9(),v),_=f==null?null:f.s9_1;a.s6(_??""),t=u+1|0}else{var h=C1(r,t);if(!(48<=h&&h<=57))throw m1("Invalid capturing group reference");var c=n.t9(),d=Ow(r,t,c.o()),g=ls(f4(r,t,d));if(g>=c.o())throw Cn("Group with index "+g+" does not exist");var k=c.n(g),p=k==null?null:k.s9_1;a.s6(p??""),t=d}}else a.t6(i)}return a.toString()}function Lw(n,r){var t=r;n:for(;t<n.length;){if(C1(n,t)===125)break n;t=t+1|0}return t}function Fw(n,r){var t=D(n,V9)?n:null,a;if(t==null)throw De("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function Ow(n,r,t){var a=r+1|0,e=e6(C1(n,r),48);n:for(;;){var i;if(a<n.length){var l=C1(n,a);i=48<=l?l<=57:!1}else i=!1;if(!i)break n;var u=w(e,10)+e6(C1(n,a),48)|0;if(0<=u&&u<t)e=u,a=a+1|0;else break n}return a}function Dw(n){return n.r9_1}function Nw(n){return function(r){return n.n(r)}}function zw(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function Gw(n,r){if(r<Qn(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function wt(n,r){this.v9_1=n,this.w9_1=r,o4.call(this)}s(wt).o=function(){return this.v9_1.length},s(wt).j=function(){var n=hl(Bs(this));return cl(n,Nw(this)).j()},s(wt).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new Q6(r),t},s(wt).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw m1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!zw(this.w9_1,a,n))throw m1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new Q6(e!=null&&typeof e=="string"?e:o1()),i};function Qe(n){this.ea_1=n,p4.call(this)}s(Qe).o=function(){return this.ea_1.length},s(Qe).n=function(n){var r=this.ea_1[n];return r??""};function Z6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new wt(r,this),this.z9_1=null}s(Z6).j9=function(){return this.x9_1},s(Z6).q1=function(){var n=this.ba_1[0];return U0(n)},s(Z6).t9=function(){return this.y9_1},s(Z6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new Qe(this.ba_1)}return U0(this.z9_1)},s(Z6).l=function(){return os(this.ca_1,this.da_1,this.aa_1.m()?Gw(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function d6(){return jw(),fs}var Ww;function f4(n,r,t){return Ea(),n.substring(r,t)}function Ze(n,r){return Ea(),n.substring(r)}function Uw(n,r,t){if(t=t===o?!1:t,Ea(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var l=0;if(l<i)do{var u=l;l=l+1|0;var v=C1(n,u),f=C1(r,u);if(v!==f&&(v=He(v),f=He(f),v!==f)){var _=v,h=H2(_).toLowerCase();v=C1(h,0);var c=f,d=H2(c).toLowerCase();if(f=C1(d,0),v!==f)return y2(v,f)}}while(l<i);return a-e|0}else return g4(n,r)}function gt(n){return Ea(),Jw(n,0,n.length,!1)}function V6(n){this.ga_1=n}s(V6).ha=function(n,r){return this.ga_1(n,r)},s(V6).compare=function(n,r){return this.ha(n,r)},s(V6).h2=function(){return this.ga_1},s(V6).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(V6).hashCode=function(){return P1(this.h2())};function Xw(n,r){return Ea(),Uw(n,r,!0)}var _s;function Ea(){if(!_s){_s=!0;var n=Xw;Ww=new V6(n)}}function Ve(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ye().w8(r),a?"gui":"gu"),i=Ye().x8(t);return n.replace(e,i)}function Kn(n,r,t){return t=t===o?!1:t,t?Ia(n,0,r,0,r.length,t):n.startsWith(r,0)}function Ba(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var l=C1(n,i),u=C1(r,i);if(!k8(l,u,t))return!1}while(a<e);return!0}function Hw(n,r,t,a){return a=a===o?!1:a,a?Ia(n,t,r,0,r.length,a):n.startsWith(r,t)}function B9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ye().w8(H2(r)),a?"gui":"gu"),i=H2(t);return n.replace(e,i)}function Kw(n,r,t){return t=t===o?!1:t,t?Ia(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function Ia(n,r,t,a,e,i){return i=i===o?!1:i,ja(n,r,t,a,e,i)}function I9(){return n8(),hs}var hs;function Jw(n,r,t,a){if(n8(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw m1(t1(e))}for(var i=new Int8Array(w(t-r|0,3)),l=0,u=r;u<t;){var v=u;u=v+1|0;var f=C1(n,v),_=j2(f);if(_<128){var h=l;l=h+1|0,i[h]=u4(_)}else if(_<2048){var c=l;l=c+1|0,i[c]=u4(_>>6|192);var d=l;l=d+1|0,i[d]=u4(_&63|128)}else if(_<55296||_>=57344){var g=l;l=g+1|0,i[g]=u4(_>>12|224);var k=l;l=k+1|0,i[k]=u4(_>>6&63|128);var p=l;l=p+1|0,i[p]=u4(_&63|128)}else{var m=$w(n,_,u,t,a);if(m<=0){var y=l;l=y+1|0,i[y]=I9()[0];var b=l;l=b+1|0,i[b]=I9()[1];var I=l;l=I+1|0,i[I]=I9()[2]}else{var B=l;l=B+1|0,i[B]=u4(m>>18|240);var C=l;l=C+1|0,i[C]=u4(m>>12&63|128);var A=l;l=A+1|0,i[A]=u4(m>>6&63|128);var q=l;l=q+1|0,i[q]=u4(m&63|128),u=u+1|0}}}return i.length===l?i:$7(i,l)}function $w(n,r,t,a,e){if(n8(),!(55296<=r&&r<=56319)||t>=a)return cs(0,t,e);var i=C1(n,t),l=j2(i);return 56320<=l&&l<=57343?65536+((r&1023)<<10)|0|l&1023:cs(0,t,e)}function cs(n,r,t){if(n8(),t)throw new ya("Malformed sequence starting at "+(r-1|0));return-n|0}var ds;function n8(){ds||(ds=!0,hs=new Int8Array([-17,-65,-67]))}function Yw(n){return function(r){return r===n?"(this Collection)":Z2(r)}}function o4(){}s(o4).r=function(n){var r;n:{var t;if(D(this,N1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=!0;break n}}r=!1}return r},s(o4).m1=function(n){var r;n:{var t;if(D(n,N1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},s(o4).m=function(){return this.o()===0},s(o4).toString=function(){return m2(this,", ","[","]",o,o,Yw(this))},s(o4).toArray=function(){return lu(this)};function ws(n){return n.ia_1=3,n.ka(),n.ia_1===1}function nr(){this.ia_1=0,this.ja_1=null}s(nr).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=ws(this);break;default:throw m1("hasNext called when the iterator is in the FAILED state.")}return n},s(nr).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!ws(this))throw V2();return this.ia_1=0,this.ja_1},s(nr).la=function(n){this.ja_1=n,this.ia_1=1},s(nr).ma=function(){this.ia_1=2};function kt(n,r,t){p4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,C0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}s(kt).n=function(n){return C0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},s(kt).o=function(){return this.pa_1},s(kt).o1=function(n,r){return C0.j2(n,r,this.pa_1),new kt(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function pt(n){this.ra_1=n,this.qa_1=0}s(pt).k=function(){return this.qa_1<this.ra_1.o()},s(pt).l=function(){if(!this.k())throw V2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function gs(n,r){this.ua_1=n,pt.call(this,n),C0.d3(r,this.ua_1.o()),this.qa_1=r}function C3(){this.i2_1=2147483639}s(C3).j3=function(n,r){if(n<0||n>=r)throw Cn("index: "+n+", size: "+r)},s(C3).d3=function(n,r){if(n<0||n>r)throw Cn("index: "+n+", size: "+r)},s(C3).j2=function(n,r,t){if(n<0||r>t)throw Cn("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw m1("fromIndex: "+n+" > toIndex: "+r)},s(C3).s8=function(n,r,t){if(n<0||r>t)throw Cn("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw m1("startIndex: "+n+" > endIndex: "+r)},s(C3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},s(C3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=w(31,r),i=a==null?null:P1(a);r=e+(i??0)|0}return r},s(C3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!u1(e,i))return!1}return!0};var C0;function FB(){return C0}function p4(){o4.call(this)}s(p4).j=function(){return new pt(this)},s(p4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(u1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},s(p4).q=function(n){return new gs(this,n)},s(p4).o1=function(n,r){return new kt(this,n,r)},s(p4).equals=function(n){return n===this?!0:n!=null&&D(n,Y0)?C0.k3(this,n):!1},s(p4).hashCode=function(){return C0.l3(this)};function r8(n){this.va_1=n}s(r8).k=function(){return this.va_1.k()},s(r8).l=function(){return this.va_1.l().p1()};function t8(n){this.wa_1=n}s(t8).k=function(){return this.wa_1.k()},s(t8).l=function(){return this.wa_1.l().q1()};function Qw(n,r){return ks(n,r.p1())+"="+ks(n,r.q1())}function ks(n,r){return r===n?"(this Map)":Z2(r)}function ps(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(u1(i.p1(),r)){a=i;break n}}a=null}return a}function ms(){}var ys;function OB(){return ys}function mt(n){this.xa_1=n,rr.call(this)}s(mt).h4=function(n){return this.xa_1.r1(n)},s(mt).r=function(n){return this.h4(n)},s(mt).j=function(){var n=this.xa_1.w1().j();return new r8(n)},s(mt).o=function(){return this.xa_1.o()};function Zw(n){return function(r){return Qw(n,r)}}function yt(n){this.ya_1=n,o4.call(this)}s(yt).n4=function(n){return this.ya_1.s1(n)},s(yt).r=function(n){return this.n4(n)},s(yt).j=function(){var n=this.ya_1.w1().j();return new t8(n)},s(yt).o=function(){return this.ya_1.o()};function P4(){this.s3_1=null,this.t3_1=null}s(P4).r1=function(n){return ps(this,n)!=null},s(P4).s1=function(n){var r=this.w1(),t;n:{var a;if(D(r,N1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(u1(i.q1(),n)){t=!0;break n}}t=!1}return t},s(P4).u3=function(n){if(!(n!=null&&D(n,w3)))return!1;var r=n.p1(),t=n.q1(),a=(D(this,r0)?this:o1()).t1(r);if(!u1(t,a))return!1;var e;return a==null?e=!(D(this,r0)?this:o1()).r1(r):e=!1,!e},s(P4).equals=function(n){if(n===this)return!0;if(!(n!=null&&D(n,r0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(D(r,N1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},s(P4).t1=function(n){var r=ps(this,n);return r==null?null:r.q1()},s(P4).hashCode=function(){return P1(this.w1())},s(P4).m=function(){return this.o()===0},s(P4).o=function(){return this.w1().o()},s(P4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new mt(this)}return U0(this.s3_1)},s(P4).toString=function(){var n=this.w1();return m2(n,", ","{","}",o,o,Zw(this))},s(P4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new yt(this)}return U0(this.t3_1)};function a8(){}s(a8).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:P1(a);r=e+(i??0)|0}return r},s(a8).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var bt;function DB(){return bt}function rr(){o4.call(this)}s(rr).equals=function(n){return n===this?!0:n!=null&&D(n,pn)?bt.v3(this,n):!1},s(rr).hashCode=function(){return bt.w3(this)};function Vw(n){return k4.call(n),d2.call(n),n.bb_1=q9().db_1,n}function C9(){return Vw($1(s(d2)))}function e8(n,r){if(r<0)throw N0("Deque is too big.");if(r<=n.bb_1.length)return F;if(n.bb_1===q9().db_1){var t=n,a=h0(r,10);return t.bb_1=Array(a),F}var e=C0.r5(n.bb_1.length,r);ng(n,e)}function ng(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;i2(a,t,0,e,i);var l=n.bb_1,u=n.bb_1.length-n.ab_1|0,v=n.ab_1;i2(l,t,u,0,v),n.ab_1=0,n.bb_1=t}function un(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function bs(n,r){return r===ye(n.bb_1)?0:r+1|0}function A9(n,r){return r===0?ye(n.bb_1):r-1|0}function rg(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var l=e;if(e=e+1|0,!a.k())break n;n.bb_1[l]=a.l()}while(e<i);var u=0,v=n.ab_1;if(u<v)n:do{var f=u;if(u=u+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(u<v);n.cb_1=n.cb_1+t.o()|0}function tg(n,r,t){r<t?et(n.bb_1,null,r,t):(et(n.bb_1,null,r,n.bb_1.length),et(n.bb_1,null,0,t))}function w6(n){n.x2_1=n.x2_1+1|0}function Es(){x9=this;var n=this;n.db_1=[],this.eb_1=10}var x9;function q9(){return x9==null&&new Es,x9}s(d2).o=function(){return this.cb_1},s(d2).m=function(){return this.cb_1===0},s(d2).fb=function(n){w6(this),e8(this,this.cb_1+1|0),this.ab_1=A9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},s(d2).gb=function(n){w6(this),e8(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[un(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},s(d2).hb=function(){if(this.m())throw B2("ArrayDeque is empty.");w6(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=bs(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},s(d2).ib=function(){if(this.m())throw B2("ArrayDeque is empty.");w6(this);var n=g6(this),r=un(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},s(d2).jb=function(){return this.m()?null:this.ib()},s(d2).i=function(n){return this.gb(n),!0},s(d2).i3=function(n,r){if(C0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),F;if(n===0)return this.fb(r),F;w6(this),e8(this,this.cb_1+1|0);var t=un(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=A9(this,t),e=A9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,l=this.bb_1,u=this.ab_1,v=this.ab_1+1|0,f=a+1|0;i2(i,l,u,v,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,d=this.ab_1,g=this.bb_1.length;i2(_,h,c,d,g),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;i2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var y=this.cb_1,b=un(this,this.ab_1+y|0);if(t<b){var I=this.bb_1,B=this.bb_1,C=t+1|0;i2(I,B,C,t,b)}else{var A=this.bb_1,q=this.bb_1;i2(A,q,1,0,b),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var x=this.bb_1,j=this.bb_1,R=t+1|0,L=this.bb_1.length-1|0;i2(x,j,R,t,L)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},s(d2).p=function(n){if(n.m())return!1;w6(this),e8(this,this.cb_1+n.o()|0);var r=this.cb_1,t=un(this,this.ab_1+r|0);return rg(this,t,n),!0},s(d2).n=function(n){C0.j3(n,this.cb_1);var r=un(this,this.ab_1+n|0);return this.bb_1[r]},s(d2).k2=function(n,r){C0.j3(n,this.cb_1);var t=un(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},s(d2).r=function(n){return this.n1(n)!==-1},s(d2).n1=function(n){var r=this.cb_1,t=un(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,u1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var l=this.ab_1,u=this.bb_1.length;if(l<u)do{var v=l;if(l=l+1|0,u1(n,this.bb_1[v]))return v-this.ab_1|0}while(l<u);var f=0;if(f<t)do{var _=f;if(f=f+1|0,u1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},s(d2).y2=function(n){if(C0.j3(n,this.cb_1),n===g6(this))return this.ib();if(n===0)return this.hb();w6(this);var r=un(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,l=this.ab_1;i2(a,e,i,l,r)}else{var u=this.bb_1,v=this.bb_1;i2(u,v,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,d=this.bb_1.length-1|0;i2(f,_,h,c,d)}this.bb_1[this.ab_1]=null,this.ab_1=bs(this,this.ab_1)}else{var g=g6(this),k=un(this,this.ab_1+g|0);if(r<=k){var p=this.bb_1,m=this.bb_1,y=r+1|0,b=k+1|0;i2(p,m,r,y,b)}else{var I=this.bb_1,B=this.bb_1,C=r+1|0,A=this.bb_1.length;i2(I,B,r,C,A),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var q=this.bb_1,x=this.bb_1,j=k+1|0;i2(q,x,0,1,j)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},s(d2).z3=function(){if(!this.m()){w6(this);var n=this.cb_1,r=un(this,this.ab_1+n|0);tg(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},s(d2).kb=function(n){var r=n.length>=this.cb_1?n:gd(n,this.cb_1),t=at(r)?r:o1(),a=this.cb_1,e=un(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,l=this.ab_1;i2(i,t,0,l,e)}else if(!this.m()){var u=this.bb_1,v=this.ab_1,f=this.bb_1.length;i2(u,t,0,v,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;i2(_,t,h,0,e)}var c=iu(this.cb_1,t);return at(c)?c:o1()},s(d2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},s(d2).toArray=function(){return this.a4()};function d2(){q9(),this.ab_1=0,this.cb_1=0}function g6(n){return n.o()-1|0}function ag(){throw w9("Index overflow has happened.")}function eg(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function f0(n){return n.length>0?X6(n):o0()}function o0(){return Is()}function Bs(n){return m3(0,n.o()-1|0)}function i8(){}s(i8).k=function(){return!1},s(i8).l=function(){throw V2()};var Et;function NB(){return Et}function P9(n){switch(n.o()){case 0:return o0();case 1:return J2(n.n(0));default:return n}}function m4(){M9=this,this.lb_1=new r1(-1478467534,-1720727600)}s(m4).equals=function(n){var r;return n!=null&&D(n,Y0)?r=n.m():r=!1,r},s(m4).hashCode=function(){return 1},s(m4).toString=function(){return"[]"},s(m4).o=function(){return 0},s(m4).m=function(){return!0},s(m4).mb=function(n){return!1},s(m4).r=function(n){return!1;var r},s(m4).n=function(n){throw Cn("Empty list doesn't contain element at index "+n+".")},s(m4).nb=function(n){return-1},s(m4).n1=function(n){return-1;var r},s(m4).j=function(){return Et},s(m4).q=function(n){if(n!==0)throw Cn("Index: "+n);return Et},s(m4).o1=function(n,r){if(n===0&&r===0)return this;throw Cn("fromIndex: "+n+", toIndex: "+r)};var M9;function Is(){return M9==null&&new m4,M9}function ig(){throw w9("Count overflow has happened.")}function k6(n,r){this.ob_1=n,this.pb_1=r}s(k6).qb=function(){return this.ob_1},s(k6).rb=function(){return this.pb_1},s(k6).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+Z2(this.pb_1)+")"},s(k6).hashCode=function(){var n=this.ob_1;return n=w(n,31)+(this.pb_1==null?0:P1(this.pb_1))|0,n},s(k6).equals=function(n){return this===n?!0:!(!(n instanceof k6)||this.ob_1!==n.ob_1||!u1(this.pb_1,n.pb_1))};function O1(n,r){var t;return D(n,N1)?t=n.o():t=r,t}function j9(n){this.sb_1=n}s(j9).j=function(){return new l8(this.sb_1())};function l8(n){this.tb_1=n,this.ub_1=0}s(l8).k=function(){return this.tb_1.k()},s(l8).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new k6(R0(n),this.tb_1.l())};function lg(n,r){if(D(n,Cs))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw B2("Key "+Z2(r)+" is missing in the map.");t=a;break n}return t}function Cs(){}function As(n){if(D(n,N1)){var r;switch(n.o()){case 0:r=Aa();break;case 1:var t;D(n,Y0)?t=n.n(0):t=n.j().l(),r=uu(t);break;default:r=qs(n,en(n.o()));break}return r}return ug(qs(n,M0()))}function Ca(n){return n.length>0?sg(n,en(n.length)):Aa()}function xs(n,r){var t=$d(n);return t.i4(r),t}function An(n,r){return lg(n,r)}function Aa(){var n=vg();return D(n,r0)?n:o1()}function qs(n,r){return fg(r,n),r}function ug(n){var r;switch(n.o()){case 0:r=Aa();break;case 1:r=n;break;default:r=n;break}return r}function sg(n,r){return Ps(r,n),r}function M4(){S9=this,this.wb_1=new r1(-888910638,1920087921)}s(M4).equals=function(n){var r;return n!=null&&D(n,r0)?r=n.m():r=!1,r},s(M4).hashCode=function(){return 0},s(M4).toString=function(){return"{}"},s(M4).o=function(){return 0},s(M4).m=function(){return!0},s(M4).xb=function(n){return!1},s(M4).r1=function(n){return this.xb(n)},s(M4).yb=function(n){return null},s(M4).t1=function(n){return this.yb(n)},s(M4).w1=function(){return F9()},s(M4).u1=function(){return F9()},s(M4).v1=function(){return Is()};var S9;function vg(){return S9==null&&new M4,S9}function fg(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function Ps(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),l=e.rb();n.r2(i,l)}}function og(n){var r=Pd(n.length);return Ps(r,n),r}function _g(n,r){return hg(n,r,!0)}function hg(n,r,t){if(!D(n,Un))return cg(D(n,mn)?n:o1(),r,t);var a=0,e=0,i=g6(n);if(e<=i)n:do{var l=e;e=e+1|0;var u=n.n(l);if(r(u)===t)continue n;a!==l&&n.k2(a,u),a=a+1|0}while(l!==i);if(a<n.o()){var v=g6(n),f=a;if(f<=v)do{var _=v;v=v+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function cg(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function K4(n,r){if(D(r,N1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.i(e)&&(t=!0)}return t}function dg(n){var r;return D(n,N1)?r=n:r=Dn(n),r}function u8(){}s(u8).l=function(){return this.bc()};function A3(){}function s8(){}function wg(n){var r=new x3;return r.gc_1=ew(n,r,r),r}function gg(n){if(n.k())return n.l();throw V2()}function Ms(n){switch(n.dc_1){case 4:return V2();case 5:return N0("Iterator has failed.");default:return N0("Unexpected state of the iterator: "+n.dc_1)}}function x3(){s8.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}s(x3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(U0(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw Ms(this)}this.dc_1=5;var n=U0(this.gc_1);this.gc_1=null;var r=F;n.r7(r)}},s(x3).l=function(){switch(this.dc_1){case 0:case 1:return gg(this);case 2:return this.dc_1=1,U0(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw Ms(this)}},s(x3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,er()},s(x3).hc=function(n){ek(n),this.dc_1=4},s(x3).r7=function(n){return this.hc(n)},s(x3).m7=function(){return qg()};function v8(n){this.jc_1=n,this.ic_1=n.kc_1.j()}s(v8).l=function(){return this.jc_1.lc_1(this.ic_1.l())},s(v8).k=function(){return this.ic_1.k()};function f8(n,r){this.kc_1=n,this.lc_1=r}s(f8).j=function(){return new v8(this)};function js(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,F}n.nc_1=0}function o8(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}s(o8).l=function(){if(this.nc_1===-1&&js(this),this.nc_1===0)throw V2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},s(o8).k=function(){return this.nc_1===-1&&js(this),this.nc_1===1};function _8(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}s(_8).j=function(){return new o8(this)};function R9(){}function Ss(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function h8(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}s(h8).l=function(){return Ss(this),this.tc_1.l()},s(h8).k=function(){return Ss(this),this.tc_1.k()};function Bt(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw m1(t1(t))}}s(Bt).y=function(n){var r=this.wc_1+n|0;return r<0?new Bt(this,n):new Bt(this.vc_1,r)},s(Bt).j=function(){return new h8(this)};function xn(){return F9()}function T9(n){return Fh(n)}function sn(){L9=this,this.xc_1=new r1(1993859828,793161749)}s(sn).equals=function(n){var r;return n!=null&&D(n,pn)?r=n.m():r=!1,r},s(sn).hashCode=function(){return 0},s(sn).toString=function(){return"[]"},s(sn).o=function(){return 0},s(sn).m=function(){return!0},s(sn).mb=function(n){return!1},s(sn).r=function(n){return!1;var r},s(sn).yc=function(n){return n.m()},s(sn).m1=function(n){return this.yc(n)},s(sn).j=function(){return Et};var L9;function F9(){return L9==null&&new sn,L9}function kg(n){switch(n.o()){case 0:return xn();case 1:return da(n.j().l());default:return n}}function pg(n){return vl(n,Eu(n.length))}function mg(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw m1(t1(t))}}function yg(n,r,t,a,e){return n.k()?wg(Bg(r,t,n,e,a,null)):Et}function bg(n,r){var t=Array(n);return j4.call(r,t,0),r}function Eg(n){return bg(n,$1(s(j4)))}function O9(n){this.dd_1=n,nr.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}s(O9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function j4(n,r){if(p4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw m1(t1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw m1(t1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}s(j4).o=function(){return this.hd_1},s(j4).n=function(n){C0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},s(j4).id=function(){return this.hd_1===this.fd_1},s(j4).j=function(){return new O9(this)},s(j4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=J7(n,t)}else r=at(n)?n:o1();for(var a=r,e=this.hd_1,i=0,l=this.gd_1;i<e&&l<this.fd_1;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;for(l=0;i<e;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;var u=iu(e,a);return at(u)?u:o1()},s(j4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},s(j4).toArray=function(){return this.a4()},s(j4).jd=function(n){var r=t2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=J7(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new j4(i,this.hd_1)},s(j4).kd=function(n){if(this.id())throw N0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},s(j4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw m1(t1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw m1(t1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(et(this.ed_1,null,a,this.fd_1),et(this.ed_1,null,0,e)):et(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function tr(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,I3.call(this,i)}s(tr).he=function(n,r){var t=this.ie(n,r);return t.i7_1=F,t.j7_1=null,t.o7()},s(tr).f8=function(n,r){return this.he(n instanceof s8?n:o1(),r)},s(tr).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=t2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=M1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=Eg(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:je(this.fe_1),this),n===er())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:je(this.fe_1),this),n===er())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===er())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.i(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===er())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=M1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===er())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return F;case 21:throw this.j7_1}}catch(u){var l=u;if(this.h7_1===21)throw l;this.g7_1=this.h7_1,this.j7_1=l}while(!0)},s(tr).ie=function(n,r){var t=new tr(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function Bg(n,r,t,a,e,i){var l=new tr(n,r,t,a,e,i);return _a(function(u,v){return l.he(u,v)},1)}function xa(n){if(!(n.length>0)){var r="Failed requirement.";throw m1(t1(r))}var t=Ag(n);return new ar(t)}function b0(n,r){return n==null?r==null?0:-1:r==null?1:g4(n!=null&&ha(n)?n:o1(),r)}function Ig(){var n=D9;return D(n,G1)?n:o1()}function Cg(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var l=i(n),u=i(r),v=b0(l,u);if(v!==0)return v}return 0}function c8(){}s(c8).je=function(n,r){return g4(r,n)},s(c8).compare=function(n,r){var t=n!=null&&ha(n)?n:o1();return this.je(t,r!=null&&ha(r)?r:o1())};var D9;function zB(){return D9}function d8(){}s(d8).je=function(n,r){return g4(n,r)},s(d8).compare=function(n,r){var t=n!=null&&ha(n)?n:o1();return this.je(t,r!=null&&ha(r)?r:o1())};var N9;function GB(){return N9}function Rs(){var n=N9;return D(n,G1)?n:o1()}function ar(n){this.ke_1=n}s(ar).ha=function(n,r){return this.ke_1(n,r)},s(ar).compare=function(n,r){return this.ha(n,r)},s(ar).h2=function(){return this.ke_1},s(ar).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(ar).hashCode=function(){return P1(this.h2())};function Ag(n){return function(r,t){return Cg(r,t,n)}}function It(){}function Ts(){}var z9;function WB(){return z9}function xg(){}function qa(){G9=this,this.le_1=new r1(0,0)}s(qa).s7=function(n){return null},s(qa).hashCode=function(){return 0},s(qa).toString=function(){return"EmptyCoroutineContext"};var G9;function qg(){return G9==null&&new qa,G9}function er(){return Sg()}var Ls;function Pg(){if(Ls)return F;Ls=!0,Fs=new w8("COROUTINE_SUSPENDED",0),Mg=new w8("UNDECIDED",1),jg=new w8("RESUMED",2)}var Fs,Mg,jg;function w8(n,r){K1.call(this,n,r)}function Sg(){return Pg(),Fs}function p6(n){p4.call(this),this.me_1=n}s(p6).o=function(){return this.me_1.length},s(p6).n=function(n){return C0.j3(n,this.me_1.length),this.me_1[n]},s(p6).ne=function(n){if(n===null)return!1;var r=ol(this.me_1,n.y1_1);return r===n},s(p6).r=function(n){return n instanceof K1?this.ne(n instanceof K1?n:o1()):!1},s(p6).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=ol(this.me_1,r);return t===n?r:-1},s(p6).n1=function(n){return n instanceof K1?this.oe(n instanceof K1?n:o1()):-1};function S4(n){return new p6(n)}function Rg(n,r,t){var a;if(t>0)a=n>=r?r:r-Os(r,n,t)|0;else if(t<0)a=n<=r?r:r+Os(n,r,-t|0)|0;else throw m1("Step is zero.");return a}function Os(n,r,t){return W9(W9(n,t)-W9(r,t)|0,t)}function W9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function Ds(){U9=this,this.t_1=new J4(1,0)}var U9;function Ns(){return U9==null&&new Ds,U9}function J4(n,r){Ns(),Jn.call(this,n,r,1)}s(J4).n9=function(){return this.v_1},s(J4).o9=function(){return this.w_1},s(J4).m=function(){return this.v_1>this.w_1},s(J4).equals=function(n){var r;return n instanceof J4?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},s(J4).hashCode=function(){return this.m()?-1:w(31,this.v_1)+this.w_1|0},s(J4).toString=function(){return""+this.v_1+".."+this.w_1};function g8(n,r,t){u8.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}s(g8).k=function(){return this.re_1},s(g8).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw V2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function X9(){}s(X9).u=function(n,r,t){return new Jn(n,r,t)};var Pa;function UB(){return Pa}function Jn(n,r,t){if(t===0)throw m1("Step must be non-zero.");if(t===-2147483648)throw m1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=Rg(n,r,t),this.x_1=t}s(Jn).j=function(){return new g8(this.v_1,this.w_1,this.x_1)},s(Jn).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},s(Jn).equals=function(n){var r;return n instanceof Jn?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},s(Jn).hashCode=function(){return this.m()?-1:w(31,w(31,this.v_1)+this.w_1|0)+this.x_1|0},s(Jn).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function Tg(n,r){if(!n)throw m1("Step must be positive, was: "+t1(r)+".")}function zs(n,r,t){t!=null?n.e(t(r)):r==null||E2(r)?n.e(r):r instanceof e4?n.t6(r.a1_1):n.e(t1(r))}function Lg(n,r){var t=Og(n,r),a;if(t==null)throw m1("Char "+H2(n)+" is not a digit in the given radix="+r);return a=t,a}function Fg(n){return 55296<=n?n<=57343:!1}function k8(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=He(n),e=He(r),i;if(a===e)i=!0;else{var l=H2(a).toLowerCase(),u=C1(l,0),v=H2(e).toLowerCase();i=u===C1(v,0)}return i}function Og(n,r){ba(r);var t=y9(n,r),a;return t>=0?a=t:a=null,a}function H0(n){return p8(n,10)}function p8(n,r){ba(r);var t=n.length;if(t===0)return null;var a,e,i,l=C1(n,0);if(y2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=-2147483648;else if(l===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var u=-59652323,v=u,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=y9(C1(n,h),r);if(c<0)return null;if(f<v)if(v===u){if(v=i/r|0,f<v)return null}else return null;if(f=w(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function m8(n){throw Qu("Invalid number format: '"+n+"'")}function Dg(n){return Ng(n,10)}function Ng(n,r){ba(r);var t=n.length;if(t===0)return null;var a,e,i,l=C1(n,0);if(y2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=new r1(0,-2147483648);else if(l===43)e=!1,i=new r1(1,-2147483648);else return null}else a=0,e=!1,i=new r1(1,-2147483648);var u=new r1(1,-2147483648),v=l4(u,k0(36)),f=v,_=new r1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var d=y9(C1(n,c),r);if(d<0)return null;if(k3(_,f)<0)if(U4(f,v)){var g=i;if(f=l4(g,k0(r)),k3(_,f)<0)return null}else return null;var k=_;_=S2(k,k0(r));var p=_,m=i,y=K2(m,k0(d));if(k3(p,y)<0)return null;var b=_;_=W6(b,k0(d))}while(h<t);return e?_:i4(_)}function $n(n,r,t){return t=t===o?!1:t,Ma(n,r,o,t)>=0}function O0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=y8(n,r,o,t)>=0:a=Y9(n,r,0,I1(n),t)>=0,a}function Yn(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return Us(n,H2(r[0]),t,a);for(var e=dl(Xg(n,r,o,t,a)),i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=Xs(n,u);i.i(v)}return i}function Ma(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=w4([r]);e=Hs(n,l,t,a)}else{var u=H2(r);e=n.indexOf(u,t)}return e}function Gs(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=w4([r]);e=Hg(n,l,t,a)}else{var u=H2(r);e=n.lastIndexOf(u,t)}return e}function H9(n,r,t){t=t===o?n:t;var a=Gs(n,r);return a===-1?t:f4(n,a+1|0,n.length)}function vn(n,r,t){return t=t===o?32:t,t1(Kg(E2(n)?n:o1(),r,t))}function K9(n,r){return $g(n,r)?Ze(n,I1(r)):n}function J9(n,r){var t=E2(n)?n:o1(),a=0,e=I1(t)-1|0,i=!1;n:for(;a<=e;){var l=i?e:a,u=O2(t,l),v=Gh(r,u);if(!i)v?a=a+1|0:i=!0;else if(v)e=e-1|0;else break n}var f=p3(t,a,e+1|0);return t1(f)}function $9(n){return new Z9(n)}function Ws(n,r){return Yg(n,r)?f4(n,0,n.length-I1(r)|0):n}function zg(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(I1(e)>0)return Us(n,e,t,a)}for(var i=dl(Qg(n,r,o,t,a)),l=M1(O1(i,10)),u=i.j();u.k();){var v=u.l(),f=Xs(n,v);l.i(f)}return l}function Gg(n,r,t){t=t===o?n:t;var a=Ma(n,r);return a===-1?t:f4(n,0,a)}function Wg(n,r,t){return t=t===o?32:t,t1(Zg(E2(n)?n:o1(),r,t))}function Ug(n,r,t){t=t===o?n:t;var a=Ma(n,r);return a===-1?t:f4(n,a+1|0,n.length)}function y8(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=Y9(n,r,t,I1(n),a):e=n.indexOf(r,t),e}function Y9(n,r,t,a,e,i){i=i===o?!1:i;var l=i?P7(t2(t,Qn(n)),h0(a,0)):m3(h0(t,0),t2(a,I1(n))),u;if(typeof n=="string"?u=typeof r=="string":u=!1,u){var v=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;if(v=v+_|0,Ia(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=l.v_1,d=l.w_1,g=l.x_1;if(g>0&&c<=d||g<0&&d<=c)do{var k=c;if(c=c+g|0,ja(r,0,n,k,I1(r),e))return k}while(k!==d)}return-1}function _4(n){var r=0,t=I1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=O2(n,e),l=Ke(i);if(!a)l?r=r+1|0:a=!0;else if(l)t=t-1|0;else break n}return p3(n,r,t+1|0)}function Us(n,r,t,a){Q9(a);var e=0,i=y8(n,r,e,t);if(i===-1||a===1)return J2(t1(n));var l=a>0,u=M1(l?t2(a,10):10);n:do{var v=e,f=i,_=t1(p3(n,v,f));if(u.i(_),e=i+r.length|0,l&&u.o()===(a-1|0))break n;i=y8(n,r,e,t)}while(i!==-1);var h=e,c=I1(n),d=t1(p3(n,h,c));return u.i(d),u}function Xg(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,Q9(e),new I8(n,t,e,rk(r,a))}function Xs(n,r){return t1(p3(n,r.n9(),r.o9()+1|0))}function Hs(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=fl(r),l=H2(i);return n.indexOf(l,t)}var u=h0(t,0),v=Qn(n);if(u<=v)do{var f=u;u=u+1|0;var _=O2(n,f),h;n:{for(var c=0,d=r.length;c<d;){var g=r[c];if(c=c+1|0,k8(g,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==v);return-1}function Qn(n){return I1(n)-1|0}function Hg(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=fl(r),l=H2(i);return n.lastIndexOf(l,t)}var u=t2(t,Qn(n));if(0<=u)do{var v=u;u=u+-1|0;var f=O2(n,v),_;n:{for(var h=0,c=r.length;h<c;){var d=r[h];if(h=h+1|0,k8(d,f,a)){_=!0;break n}}_=!1}if(_)return v}while(0<=u);return-1}function b8(n){var r;n:{for(var t=0;t<I1(n);){var a=O2(n,t);if(t=t+1|0,!Ke(a)){r=!1;break n}}r=!0}return r}function Kg(n,r,t){if(t=t===o?32:t,r<0)throw m1("Desired length "+r+" is less than zero.");if(r<=I1(n))return p3(n,0,I1(n));var a=h6(r),e=1,i=r-I1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a.e(n),a}function Jg(n){var r;n:{var t=I1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=O2(n,a);if(!Ke(e)){r=p3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function $g(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?Kn(n,r):ja(n,0,r,0,I1(r),t)}function Ks(){this.te_1=0,this.ue_1=1,this.ve_1=2}var Js;function XB(){return Js}function E8(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}s(E8).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=I1(this.we_1),t=this.ye_1,a=I1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=O2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<I1(this.we_1)&&O2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},s(E8).l=function(){if(!this.k())throw V2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return t1(p3(t,r,n))};function Yg(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?Kw(n,r):ja(n,I1(n)-I1(r)|0,r,0,I1(r),t)}function Qg(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,Q9(e);var i=X6(r);return new I8(n,t,e,tk(i,a))}function Zg(n,r,t){if(t=t===o?32:t,r<0)throw m1("Desired length "+r+" is less than zero.");if(r<=I1(n))return p3(n,0,I1(n));var a=h6(r);a.e(n);var e=1,i=r-I1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a}function ja(n,r,t,a,e,i){if(a<0||r<0||r>(I1(n)-e|0)||a>(I1(t)-e|0))return!1;var l=0;if(l<e)do{var u=l;if(l=l+1|0,!k8(O2(n,r+u|0),O2(t,a+u|0),i))return!1}while(l<e);return!0}function Q9(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw m1(t1(r))}return F}function $s(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>I1(n.gf_1.hf_1),r)n.ef_1=m3(n.cf_1,Qn(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=m3(n.cf_1,Qn(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=x4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function B8(n){this.gf_1=n,this.bf_1=-1,this.cf_1=q1(n.if_1,0,I1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}s(B8).l=function(){if(this.bf_1===-1&&$s(this),this.bf_1===0)throw V2();var n=this.ef_1,r=n instanceof J4?n:o1();return this.ef_1=null,this.bf_1=-1,r},s(B8).k=function(){return this.bf_1===-1&&$s(this),this.bf_1===1};function I8(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}s(I8).j=function(){return new B8(this)};function Vg(n,r,t,a,e){if(!a&&r.o()===1){var i=tc(r),l=e?nk(n,i,t):y8(n,i,t);return l<0?null:E(l,i)}var u=e?P7(t2(t,Qn(n)),0):m3(h0(t,0),I1(n));if(typeof n=="string"){var v=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;v=v+_|0;var c;n:{for(var d=r.j();d.k();){var g=d.l();if(Ia(g,0,n,h,g.length,a)){c=g;break n}}c=null}var k=c;if(k!=null)return E(h,k)}while(h!==f)}else{var p=u.v_1,m=u.w_1,y=u.x_1;if(y>0&&p<=m||y<0&&m<=p)do{var b=p;p=p+y|0;var I;n:{for(var B=r.j();B.k();){var C=B.l();if(ja(C,0,n,b,C.length,a)){I=C;break n}}I=null}var A=I;if(A!=null)return E(b,A)}while(b!==m)}return null}function nk(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=Y9(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function Z9(n){this.lf_1=n}s(Z9).j=function(){return new E8(this.lf_1)};function rk(n,r){return function(t,a){var e=Hs(t,n,a,r);return e<0?null:E(e,1)}}function tk(n,r){return function(t,a){var e=Vg(t,n,a,r,!1),i;return e==null?i=null:i=E(e.zb_1,e.ac_1.length),i}}function V9(){}function Sa(n){this.mf_1=n,this.nf_1=Ra}s(Sa).q1=function(){return this.nf_1===Ra&&(this.nf_1=U0(this.mf_1)(),this.mf_1=null),this.nf_1},s(Sa).of=function(){return this.nf_1!==Ra},s(Sa).toString=function(){return this.of()?Z2(this.q1()):"Lazy value not initialized yet."};function Ys(){}var Ra;function HB(){return Ra}function KB(n){return n}function JB(n){return n}function Qs(n){var r=n;return r instanceof q3}function ak(n){var r;return n instanceof q3?r=n.pf_1:r=null,r}function Zs(){}var Vs;function $B(){return Vs}function q3(n){this.pf_1=n}s(q3).equals=function(n){var r;return n instanceof q3?r=u1(this.pf_1,n.pf_1):r=!1,r},s(q3).hashCode=function(){return P1(this.pf_1)},s(q3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function ek(n){var r=n;if(r instanceof q3)throw n.pf_1}function nv(n){return new q3(n)}function C8(n){n=n===o?"An operation is not implemented.":n,pw(n,this),t0(this,C8)}function m6(n,r){this.zb_1=n,this.ac_1=r}s(m6).toString=function(){return"("+Z2(this.zb_1)+", "+Z2(this.ac_1)+")"},s(m6).qb=function(){return this.zb_1},s(m6).rb=function(){return this.ac_1},s(m6).hashCode=function(){var n=this.zb_1==null?0:P1(this.zb_1);return n=w(n,31)+(this.ac_1==null?0:P1(this.ac_1))|0,n},s(m6).equals=function(n){return this===n?!0:!(!(n instanceof m6)||!u1(this.zb_1,n.zb_1)||!u1(this.ac_1,n.ac_1))};function E(n,r){return new m6(n,r)}function u2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}s(u2).toString=function(){return"("+Z2(this.qf_1)+", "+Z2(this.rf_1)+", "+Z2(this.sf_1)+")"},s(u2).qb=function(){return this.qf_1},s(u2).rb=function(){return this.rf_1},s(u2).tf=function(){return this.sf_1},s(u2).hashCode=function(){var n=this.qf_1==null?0:P1(this.qf_1);return n=w(n,31)+(this.rf_1==null?0:P1(this.rf_1))|0,n=w(n,31)+(this.sf_1==null?0:P1(this.sf_1))|0,n},s(u2).equals=function(n){return this===n?!0:!(!(n instanceof u2)||!u1(this.qf_1,n.qf_1)||!u1(this.rf_1,n.rf_1)||!u1(this.sf_1,n.sf_1))};function YB(n){return n}function QB(n){return n}var rv;function ir(){if(rv)return F;rv=!0,tv=new Ct("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),av=new Ct("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),ev=new Ct("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),iv=new Ct("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),lv=new Ct("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var tv,av,ev,iv,lv;function ik(){return ir(),[ti(),ai(),ei(),ii(),li()]}function ni(){return ir(),ri==null&&(ri=S4(ik())),ri}var ri;function Ct(n,r,t,a,e,i,l){K1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=l}function Zn(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}s(Zn).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},s(Zn).hashCode=function(){var n=this.bg_1.hashCode();return n=w(n,31)+W0(this.cg_1)|0,n=w(n,31)+this.dg_1|0,n=w(n,31)+this.eg_1|0,n=w(n,31)+W0(this.fg_1)|0,n=w(n,31)+a2(this.gg_1)|0,n},s(Zn).equals=function(n){return this===n?!0:!(!(n instanceof Zn)||!this.bg_1.equals(n.bg_1)||!u1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!u1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var uv;function At(){if(uv)return F;uv=!0,sv=new lr("SWAP_RARE_COLORS",0),vv=new lr("SWITCH_MULTI_PLATE",1),fv=new lr("COMMON_RARITY_ONLY",2),ov=new lr("USE_BASEPLATES",3),_v=new lr("CONSOLIDATE_LOTS",4),hv=new lr("STEP_DOWN_SIZE",5)}var sv,vv,fv,ov,_v,hv;function lr(n,r){K1.call(this,n,r)}function qn(n,r,t,a,e,i,l,u){l=l===o?null:l,u=u===o?null:u,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=l,this.og_1=u}s(qn).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},s(qn).hashCode=function(){var n=a2(this.hg_1);return n=w(n,31)+this.ig_1.hashCode()|0,n=w(n,31)+a2(this.jg_1)|0,n=w(n,31)+a2(this.kg_1)|0,n=w(n,31)+W0(this.lg_1)|0,n=w(n,31)+a2(this.mg_1)|0,n=w(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=w(n,31)+(this.og_1==null?0:this.og_1)|0,n},s(qn).equals=function(n){return this===n?!0:!(!(n instanceof qn)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!u1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function lk(n,r,t,a){var e=I2(),i="<INVENTORY>";e.s6(i).t6(10);for(var l=r.j();l.k();){var u=l.l(),v="  <ITEM>";e.s6(v).t6(10);var f="    <ITEMTYPE>P</ITEMTYPE>";e.s6(f).t6(10);var _="    <ITEMID>"+S3().dh(u.pg_1,t)+"</ITEMID>";e.s6(_).t6(10);var h="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";e.s6(h).t6(10);var c="    <MINQTY>"+u.rg_1+"</MINQTY>";e.s6(c).t6(10);var d="    <CONDITION>"+a.wh_1+"</CONDITION>";e.s6(d).t6(10);var g="  </ITEM>";e.s6(g).t6(10)}var k="</INVENTORY>";return e.s6(k).t6(10),e.toString()}function uk(n,r,t){var a=I2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var l=i.l(),u=S3().dh(l.pg_1,t)+","+l.qg_1.eh_1+","+l.rg_1;a.s6(u).t6(10)}return a.toString()}function ur(n){this.zh_1=n}s(ur).ha=function(n,r){return this.zh_1(n,r)},s(ur).compare=function(n,r){return this.ha(n,r)},s(ur).h2=function(){return this.zh_1},s(ur).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(ur).hashCode=function(){return P1(this.h2())};function sk(n,r){var t=r.lg_1,a=n.lg_1;return b0(t,a)}function P3(){}s(P3).ai=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.di_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:yn();break}return t},s(P3).fi=function(n,r,t){for(var a=S3().gi(n,t),e=0,i=a.j();i.k();){var l=i.l(),u=e;e=u+l.rg_1|0}for(var v=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),d=_;_=d+c.wg_1}for(var g=_,k=0,p=a.j();p.k();){var m=p.l(),y=k;k=y+m.xg_1}var b=k,I=b*1.04,B=Math.min(g,b)*.97,C=g*.48;return f0([new Zn(ti(),g,f,v,0,this.ai(ti(),r)),new Zn(ai(),b,f,v,D6(g-b,0),this.ai(ai(),r)),new Zn(ei(),I,f,v,D6(g-I,0),this.ai(ei(),r)),new Zn(ii(),B,f,v,D6(g-B,0),this.ai(ii(),r)),new Zn(li(),C,f,v,D6(g-C,0),this.ai(li(),r))])},s(P3).hi=function(n,r,t,a){return t=t===o?xn():t,a===o?this.fi(n,r,t):a.fi.call(this,n,r,t)},s(P3).ii=function(n,r,t,a){var e=E4.ki(n),i=S3().gi(e,t),l;switch(r.y1_1){case 1:case 2:l=lk(this,i,e.li_1,a);break;case 0:l=S3().dj(e,Bv(),t);break;case 3:l=S3().dj(e,Ev(),t);break;case 4:l=uk(this,i,e.li_1);break;default:yn();break}return l},s(P3).ej=function(n,r,t,a,e){return t=t===o?xn():t,a=a===o?Dt():a,e===o?this.ii(n,r,t,a):e.ii.call(this,n,r,t,a)},s(P3).fj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+t+"_cart."+r.yf_1},s(P3).gj=function(n){if(n.xi_1!=null)return o0();for(var r=V(),t=n.li_1,a=n.vi_1,e=0,i=n.ui_1.j();i.k();){var l=i.l(),u=e;e=u+l.ah_1}var v=e,f=n.ui_1,_;n:{var h;if(D(f,N1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,d=f.j();d.k();){var g=d.l();!g.pg_1.rj_1&&(g.sg_1.equals(n2())||!g.tg_1)&&(c=c+1|0,X4(c))}_=c}var k=_;if(k>0&&v>.25&&r.i(new qn("swap_rare",vk(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",v,"Auto-Swap Rare")),!t.xj_1.equals(R2())&&t.yj_1.equals(a3())){var p=n.mi_1/16,m=Math.ceil(p),y=z1(m),b=n.ni_1/16,I=Math.ceil(b),B=z1(I),C=w(y,B)*O8().sj_1+n.ri_1.o()*E6().sj_1,A=n.mi_1/32,q=Math.ceil(A),x=z1(q),j=n.ni_1/32,R=Math.ceil(j),L=z1(R),T=w(x,L)*D8().sj_1,O=C-T;O>1.5&&r.i(new qn("use_baseplates",_k(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+w(x,L)+" thin 3811 baseplate(s) instead of "+w(y,B)+" Technic frames + pins \u2014 ideal if framing behind glass.",O,"Use Baseplates"))}if(t.xj_1.equals(O3())||t.xj_1.equals(Ri())){var M=a.mk_1*.22;M>1.5&&r.i(new qn("multi_plate",fk(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",M,"Use Multi-Plate"))}if(!t.ek_1.equals(Li())&&(a.uk_1+a.vk_1|0)>=12){var N=D6(a.ok_1+a.mk_1*.08,1);r.i(new qn("common_only",ok(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",N,"Common Only"))}var G=n.ui_1,U;n:{var z;if(D(G,N1)?z=G.m():z=!1,z){U=0;break n}for(var X=0,K=G.j();K.k();){var Z=K.l();!Z.pg_1.rj_1&&Z.rg_1<=8&&(X=X+1|0,X4(X))}U=X}var $=U;if(t.ck_1<14&&$>=4){var Y=N6($*.75,2.5,14);r.i(new qn("consolidate_lots",hk(),"Merge "+$+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",Y,"Consolidate Lots"))}var J=n.mi_1>=80&&n.ni_1>=80?E(64,64):n.mi_1>=64&&n.ni_1>=64?E(48,48):n.mi_1>=48&&n.ni_1>=48?E(32,32):n.mi_1>=32&&n.ni_1>=32?E(24,24):null;if(J!=null){var H=J.qb(),Q=J.rb(),e1=w(H,Q)/w(n.mi_1,n.ni_1),n1=a.kk_1*(1-e1);n1>5&&r.i(new qn("step_down",ck(),"Resize Grid from "+n.mi_1+"\xD7"+n.ni_1+" to "+H+"\xD7"+Q,"Cuts total stud count by "+z1((1-e1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+H+"\xD7"+Q,H,Q))}var l1=sk,S=new ur(l1);return S0(r,S)};var xt;function ZB(){return xt}function ti(){return ir(),tv}function ai(){return ir(),av}function ei(){return ir(),ev}function ii(){return ir(),iv}function li(){return ir(),lv}function vk(){return At(),sv}function fk(){return At(),vv}function ok(){return At(),fv}function _k(){return At(),ov}function hk(){return At(),_v}function ck(){return At(),hv}function dk(n,r,t){var a=q1(t.uj_1,16,1024),e=q1(t.vj_1,16,1024),i=w(a,e),l;if(r.length===i)l=r.slice();else{for(var u=0,v=new Int32Array(i);u<i;){var f=u,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=Q2(W().wk_1).eh_1,v[f]=_,u=u+1|0}l=v}var h=l,c;t.xj_1.equals(R2())?c=Ga():c=t.yj_1;var d=c,g;if(t.jk_1.ul()){var k=E4.dl(h,a,e,t);g=k==null?null:k.el_1}else g=null;var p=g,m=M6().am(h,a,e,t,d,p);if(m!=null&&p!=null){var y=0,b=h.length-1|0;if(y<=b)do{var I=y;y=y+1|0,p[I]&&(h[I]=m.hm(I,a))}while(y<=b)}var B=H1().bn(t.im(o,o,o,o,d),a,e),C;if(B==null)C=m==null?null:m.cm_1;else if((m==null?null:m.cm_1)==null)C=B;else{for(var A=0,q=B.length,x=z6(q);A<q;){var j=A;x[j]=B[j]||m.cm_1[j],A=A+1|0}C=x}var R=C,L;t.jk_1.ul()||R!=null?L=E4.cn(h,a,e,t,R):L=null;var T=L,O=H1().dn(t.im(o,o,o,o,d),a,e),M=M0(),N=0,G=h.length-1|0;if(N<=G)n:do{var U=N;N=N+1|0;var z=T==null?null:T.el_1;if((z==null?null:z[U])===!0)continue n;var X=h[U],K=M.t1(X),Z=(K??0)+1|0;M.r2(X,Z)}while(N<=G);for(var $=M.w1(),Y=Bk,J=new sr(Y),H=S0($,J),Q=M1(O1(H,10)),e1=0,n1=H.j();n1.k();){var l1=n1.l(),S=e1;e1=S+1|0;var s1=R0(S),a1=E(l1.p1(),s1+1|0);Q.i(a1)}var i1=As(Q),_1=pk(n,a,e,d,Ik(m)),v1=_1.qb(),k1=_1.rb(),E1=mk(n,h,a,e,t,v1.o()+1|0,T),f1=yk(n,E1,v1,k1,a,e,i1,t,T==null?null:T.gl_1,O),g1=f1.qb(),B1=f1.rb(),h1=bk(n,a,e,E1,v1,k1,g1,d,t,T),p1=Ek(n,a,e,E1,v1,k1,i1,t,O),j1=t.im(a,e,o,o,d),d1=T==null?null:T.gl_1,S1;d1==null?S1=null:S1=E4.en(t.jk_1,d1,g1);var R1=S1,x1=T==null?null:T.el_1,y1=m==null?null:m.bm_1,w1=m==null?null:m.cm_1,c1=m==null?null:m.dm_1;return new N3(j1,a,e,h,E1,v1,k1,h1,p1,g1,B1,i1,R1,x1,y1,w1,c1??0,O)}function cv(n,r){for(var t=g0().gn(r),a=V(),e=t.j();e.k();){var i=e.l();r.ak_1.r(i.eh_1)||a.i(i)}var l=a;if(r.ek_1.equals(Li())){for(var u=l,v=V(),f=u.j();f.k();){var _=f.l();_.hh_1.equals(E0())&&v.i(_)}l=v}var h=g0().hn(r),c=g0().in(h,r);if(c!=null){for(var d=l,g=V(),k=d.j();k.k();){var p=k.l();c.r(p.eh_1)&&g.i(p)}if(l=g,l.o()<2){for(var m=g0().kn(r),y=m??o0(),b=V(),I=y.j();I.k();){var B=I.l();r.ak_1.r(B.eh_1)||b.i(B)}l=b}if(!l.m())return l}else if(r.fk_1){for(var C=l,A=V(),q=C.j();q.k();){var x=q.l();W().jn(h,x.eh_1)&&A.i(x)}var j=A;j.o()>=2&&(l=j)}return l.o()>=2?l:f0([W().wk_1.n(0),W().wk_1.n(1)])}function wk(n,r,t,a,e){var i=r.ln_1,l=r.mn_1,u;e.xj_1.equals(R2())?u=t*5/(a*6):u=t/a;var v=u,f=i/l,_,h,c,d;if(f>v){h=l;var g=l*v,k=x0(g);_=q1(k,1,i),c=(i-_|0)/2|0,d=0}else{_=i;var p=i/v,m=x0(p);h=q1(m,1,l),c=0,d=(l-h|0)/2|0}var y=new Int32Array(w(_,h));r.on(y,0,_,c,d,_,h);var b=new Float32Array(w(w(t,a),3)),I=_/t,B=h/a,C=e.gk_1*255,A=e.hk_1,q=e.ik_1,x=0;if(x<a)do{var j=x;x=x+1|0;var R=q1(z1(j*B),0,h-1|0),L=R+1|0,T=z1((j+1|0)*B),O=Math.max(L,T),M=t2(O,h),N=0;if(N<t)do{var G=N;N=N+1|0;for(var U=q1(z1(G*I),0,_-1|0),z=U+1|0,X=z1((G+1|0)*I),K=Math.max(z,X),Z=t2(K,_),$=new r1(0,0),Y=new r1(0,0),J=new r1(0,0),H=0,Q=(M-R|0)/6|0,e1=Math.max(1,Q),n1=(Z-U|0)/6|0,l1=Math.max(1,n1),S=R;S<M;){for(var s1=w(S,_),a1=U;a1<Z;){var i1=y[s1+a1|0],_1=$,v1=ke.pn(i1);$=K2(_1,k0(v1));var k1=Y,E1=ke.qn(i1);Y=K2(k1,k0(E1));var f1=J,g1=ke.rn(i1);J=K2(f1,k0(g1)),H=H+1|0,a1=a1+l1|0}S=S+e1|0}var B1=q4($),h1=H,p1=B1/Math.max(1,h1),j1=q4(Y),d1=H,S1=j1/Math.max(1,d1),R1=q4(J),x1=H,y1=R1/Math.max(1,x1);p1=(p1-128)*A+128+C,S1=(S1-128)*A+128+C,y1=(y1-128)*A+128+C;var w1=.299*p1+.587*S1+.114*y1;p1=Zr(w1+(p1-w1)*q,0,255),S1=Zr(w1+(S1-w1)*q,0,255),y1=Zr(w1+(y1-w1)*q,0,255);var c1=w(w(j,t)+G|0,3);b[c1]=p1,b[c1+1|0]=S1,b[c1+2|0]=y1}while(N<t)}while(x<a);return b}function gk(n,r,t,a,e,i){var l=r.slice(),u=new Int32Array(w(t,a)),v=i.dk_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var d=w(_,t)+c|0,g=w(d,3),k=l[g],p=x0(k),m=q1(p,0,255),y=l[g+1|0],b=x0(y),I=q1(b,0,255),B=l[g+2|0],C=x0(B),A=q1(C,0,255),q=L3(m,I,A),x=kk(n,q[0],q[1],q[2],e,i.ek_1);if(u[d]=x.eh_1,v>0){var j=(m-x.oh_1|0)*v,R=(I-x.ph_1|0)*v,L=(A-x.qh_1|0)*v;A8(t,a,l,j,R,L,c+1|0,_,7/16),A8(t,a,l,j,R,L,c-1|0,_+1|0,3/16),A8(t,a,l,j,R,L,c,_+1|0,5/16),A8(t,a,l,j,R,L,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return u}function kk(n,r,t,a,e,i){for(var l=e.n(0),u=34028235e31,v=e.j();v.k();){var f=v.l(),_=W().sn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:yn();break}h=c;break;case 2:h=0;break;default:yn();break}var d=h,g=_+d;g<u&&(u=g,l=f)}return l}function dv(n,r,t,a,e,i){var l=r.slice();if(!i.m()){var u=0,v=l.length-1|0;if(u<=v)do{var f=u;u=u+1|0;var _=i.t1(l[f]);_==null||(l[f]=_)}while(u<=v)}if(e<=1.5)return l;for(var h=M0(),c=0,d=l.length;c<d;){var g=l[c];c=c+1|0;var k=h.t1(g),p=(k??0)+1|0;h.r2(g,p)}for(var m=h.w1(),y=Ck,b=new vr(y),I=S0(m,b),B=M1(O1(I,10)),C=I.j();C.k();){var A=C.l(),q=A.p1();B.i(q)}var x=B,j=V(),R=M0(),L=x.j();n:for(;L.k();){var T=L.l(),O=W().zk_1.t1(T),M;if(O==null)continue n;M=O;var N=M,G;r:{for(var U=j.j();U.k();){var z=U.l();if(W().tn(N,z)<=e){G=z;break r}}G=null}var X=G;if(X!=null){var K=X.eh_1;R.r2(T,K)}else j.i(N),R.r2(T,T)}var Z=0,$=l.length-1|0;if(Z<=$)do{var Y=Z;Z=Z+1|0;var J=R.t1(l[Y]);J==null||(l[Y]=J)}while(Z<=$);return l}function pk(n,r,t,a,e){var i;e===o?i=Ak:i=e,e=i;var l=V(),u=V(),v=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=h0(z1(_),1),c=t/16,d=Math.ceil(c),g=h0(z1(d),1),k=W().al_1,p=O8(),m=0;if(m<g)do{var y=m;m=m+1|0;var b=0;if(b<h)do{var I=b;b=b+1|0;var B=w(I,16),C=w(y,16),A=r-B|0,q=Math.min(16,A),x=t-C|0,j=Math.min(16,x),R=v;v=R+1|0,l.i(new T4(R,p,k,B,C,q,j,0,I,y,E0(),!0,p.sj_1,p.tj_1))}while(b<h)}while(m<g);var L=0;if(L<g)do{var T=L;L=L+1|0;var O=0;if(O<h)do{var M=O;if(O=O+1|0,(M+1|0)<h){var N=(M+1|0)*16,G=w(T,16),U=t-G|0,z=Math.min(16,U);if(z>=6){var X=z*.25,K=Math.min(4,X);u.i(new Sn(N,G+K,!1));var Z=z*.75,$=Math.min(12,Z);u.i(new Sn(N,G+$,!1))}else u.i(new Sn(N,G+z*.5,!1))}if((T+1|0)<g){var Y=(T+1|0)*16,J=w(M,16),H=r-J|0,Q=Math.min(16,H);if(Q>=6){var e1=Q*.25,n1=Math.min(4,e1);u.i(new Sn(J+n1,Y,!0));var l1=Q*.75,S=Math.min(12,l1);u.i(new Sn(J+S,Y,!0))}else u.i(new Sn(J+Q*.5,Y,!0))}}while(O<h)}while(L<g);break;case 0:var s1=r/16,a1=Math.ceil(s1),i1=h0(z1(a1),1),_1=t/16,v1=Math.ceil(_1),k1=h0(z1(v1),1),E1=xi(),f1=0;if(f1<k1)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<i1)do{var h1=B1;B1=B1+1|0;var p1=w(h1,16),j1=w(g1,16),d1=v;v=d1+1|0;var S1=e(h1,g1),R1=r-p1|0,x1=Math.min(16,R1),y1=t-j1|0,w1=Math.min(16,y1);l.i(new T4(d1,E1,S1,p1,j1,x1,w1,0,h1,g1,E0(),!0,E1.sj_1,E1.tj_1))}while(B1<i1)}while(f1<k1);break;case 2:case 4:var c1=U0(a.zn()),L1=r/c1,Z1=Math.ceil(L1),i0=h0(z1(Z1),1),a0=t/c1,n0=Math.ceil(a0),V1=h0(z1(n0),1),c0=c1===32?D8():ji(),F1=0;if(F1<V1)do{var e0=F1;F1=F1+1|0;var U1=0;if(U1<i0)do{var J1=U1;U1=U1+1|0;var l0=w(J1,c1),u0=w(e0,c1),s0=v;v=s0+1|0;var p0=e(J1,e0),q0=r-l0|0,v0=Math.min(c1,q0),z0=t-u0|0,y0=Math.min(c1,z0);l.i(new T4(s0,c0,p0,l0,u0,v0,y0,0,J1,e0,E0(),!0,c0.sj_1,c0.tj_1))}while(U1<i0)}while(F1<V1);break;case 3:break;default:yn();break}return E(l,u)}function mk(n,r,t,a,e,i,l){l=l===o?null:l;var u={_v:i},v=V(),f=l==null?null:l.el_1,_=l==null?null:l.fl_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var d=0;if(d<t)n:do{var g=d;d=d+1|0;var k=w(c,t)+g|0,p=_[k],m;if(p==null)continue n;m=p;var y=m,b=W().zk_1.t1(r[k]),I=b??W().al_1,B=u._v;u._v=B+1|0,v.i(new T4(B,y,I,g,c,1,1,1,g/16|0,c/16|0,W().ao(y,I),W().jn(y,I.eh_1),W().bo(y,I),W().co(y,I)))}while(d<t)}while(h<a);return v}switch(e.xj_1.y1_1){case 0:case 1:var C=g0().hn(e),A=C.equals(y4()),q=0;if(q<a)do{var x=q;q=q+1|0;var j=0;if(j<t)n:do{var R=j;if(j=j+1|0,(f==null?null:f[w(x,t)+R|0])===!0)continue n;var L=r[w(x,t)+R|0],T=W().zk_1.t1(L),O=T??W().al_1,M=g0().do(C,O.eh_1,e),N;!M&&!A&&e.fk_1&&W().jn(jt(),O.eh_1)?N=jt():N=C;var G=N,U=g0().do(G,O.eh_1,e),z=u._v;u._v=z+1|0,v.i(new T4(z,G,O,R,x,1,1,1,R/16|0,x/16|0,W().ao(G,O),U,W().bo(G,O),W().co(G,O)))}while(j<t)}while(q<a);break;case 2:var X=f==null?null:id(f),K=X??z6(w(t,a)),Z=e.fk_1&&e.yj_1.equals(a3()),$=e.yj_1.zn();if($!=null){var Y=Nn(x4($,t),$),J=Y.v_1,H=Y.w_1,Q=Y.x_1;if(Q>0&&J<=H||Q<0&&H<=J)do{var e1=J;J=J+Q|0;var n1=0;if(n1<a)do{var l1=n1;n1=n1+1|0,gv(t,K,r,e,v,u,e1-1|0,l1,2,1)}while(n1<a)}while(e1!==H);var S=Nn(x4($,a),$),s1=S.v_1,a1=S.w_1,i1=S.x_1;if(i1>0&&s1<=a1||i1<0&&a1<=s1)do{var _1=s1;s1=s1+i1|0;var v1=0;if(v1<t)do{var k1=v1;v1=v1+1|0,gv(t,K,r,e,v,u,k1,_1-1|0,1,2)}while(v1<t)}while(_1!==a1)}var E1=f0([new u2(F3(),4,2),new u2(F3(),2,4),new u2(T8(),4,1),new u2(T8(),1,4),new u2(Ci(),2,2),new u2(t3(),2,1),new u2(t3(),1,2),new u2(St(),1,1)]),f1=0;if(f1<a)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<t)n:do{var h1=B1;if(B1=B1+1|0,K[w(g1,t)+h1|0])continue n;var p1=r[w(g1,t)+h1|0],j1=W().zk_1.t1(p1),d1=j1??W().al_1,S1=!1,R1=E1.j();r:for(;R1.k();){var x1=R1.l(),y1=x1.qb(),w1=x1.rb(),c1=x1.tf();if((h1+w1|0)>t||(g1+c1|0)>a)continue r;if(Z){var L1=h1/16|0,Z1=((h1+w1|0)-1|0)/16|0,i0=g1/16|0,a0=((g1+c1|0)-1|0)/16|0;if(L1!==Z1||i0!==a0)continue r}if(w(w1,c1)>1&&e.fk_1&&!W().jn(y1,d1.eh_1))continue r;var n0=!0,V1=0;if(V1<c1)t:do{var c0=V1;V1=V1+1|0;var F1=0;if(F1<w1)do{var e0=F1;F1=F1+1|0;var U1=w(g1+c0|0,t)+(h1+e0|0)|0;if(K[U1]||r[U1]!==p1){n0=!1;break t}}while(F1<w1)}while(V1<c1);if(n0){var J1=0;if(J1<c1)do{var l0=J1;J1=J1+1|0;var u0=0;if(u0<w1)do{var s0=u0;u0=u0+1|0,K[w(g1+l0|0,t)+(h1+s0|0)|0]=!0}while(u0<w1)}while(J1<c1);var p0=W().jn(y1,d1.eh_1),q0=u._v;u._v=q0+1|0,v.i(new T4(q0,y1,d1,h1,g1,w1,c1,1,h1/16|0,g1/16|0,W().ao(y1,d1),p0,W().bo(y1,d1),W().co(y1,d1))),S1=!0;break r}}if(!S1){K[w(g1,t)+h1|0]=!0;var v0=St(),z0=u._v;u._v=z0+1|0,v.i(new T4(z0,v0,d1,h1,g1,1,1,1,h1/16|0,g1/16|0,W().ao(v0,d1),W().jn(v0,d1.eh_1),W().bo(v0,d1),W().co(v0,d1)))}}while(B1<t)}while(f1<a);break;case 3:var y0=xn(),w0=a-1|0;if(0<=w0)do{var d0=w0;w0=w0+-1|0;for(var B0=v6(),I0=0;I0<t;){for(var r2=r[w(d0,t)+I0|0],A2=W().zk_1.t1(r2),_0=A2??W().al_1,P0=1;P0<4&&(I0+P0|0)<t&&r[(w(d0,t)+I0|0)+P0|0]===r2;)P0=P0+1|0;var G0=P7(P0,1),Q0=V(),K0=G0.v_1,Z0=G0.w_1,L0=G0.x_1;if(L0>0&&K0<=Z0||L0<0&&Z0<=K0)do{var v2=K0;K0=K0+L0|0;var x2=v2,t4=wv(Vn,x2);(x2===1||!e.fk_1||W().jn(t4,_0.eh_1))&&Q0.i(v2)}while(v2!==Z0);var F0=Q0,f2;if(e.fk_1&&d0<(a-1|0)){var o2;n:{for(var q2=F0.j();q2.k();){var J0=q2.l(),G2=I0+J0|0;if(G2===t||!y0.r(G2)){o2=J0;break n}}o2=null}var W2=o2;f2=W2??Q2(F0)}else f2=Q2(F0);var P2=f2,_2=wv(n,P2),M2=u._v;u._v=M2+1|0,v.i(new T4(M2,_2,_0,I0,d0,P2,1,1,I0/16|0,d0/16|0,W().ao(_2,_0),W().jn(_2,_0.eh_1),W().bo(_2,_0),W().co(_2,_0))),I0=I0+P2|0,I0<t&&B0.i(I0)}y0=B0}while(0<=w0);break;default:yn();break}return v}function wv(n,r){switch(r){case 4:return F8();case 3:return Rt();case 2:return Ai();default:return L8()}}function yk(n,r,t,a,e,i,l,u,v,f){v=v===o?null:v,f=f===o?o0():f;for(var _=M0(),h=r.j();h.k();){var c=h.l(),d=E(c.fo_1,c.go_1),g=_.t1(d),k=(g??0)+1|0;_.r2(d,k)}for(var p=t.j();p.k();){var m=p.l(),y=E(m.fo_1,m.go_1),b=_.t1(y),I=(b??0)+1|0;_.r2(y,I)}if(!a.m()){var B=E(E6(),W().al_1),C=_.t1(B),A=(C??0)+a.o()|0;_.r2(B,A)}for(var q=f.j();q.k();){var x=q.l(),j=W().zk_1.t1(x.to_1),R=E(x.so_1,j??W().al_1),L=_.t1(R),T=(L??0)+1|0;_.r2(R,T)}for(var O=_.w1(),M=M1(O1(O,10)),N=O.j();N.k();){var G=N.l(),U=G.p1(),z=G.q1(),X=U.qb(),K=U.rb(),Z=W().bo(X,K),$=W().co(X,K),Y=W().ao(X,K),J=g0().do(X,K.eh_1,u),H;if(v==null)H=null;else{var Q=v.fp(X,K.eh_1);H=Math.min(z,Q)}var e1=H,n1=e1??0,l1;v==null&&!X.rj_1&&!X.equals(y4())&&(!Y.equals(E0())||!J)?l1=W().gp(K,X):l1=null;var S=l1,s1;S==null?s1=null:s1=W().bo(X,S);var a1=s1,i1=a1??Z,_1=(Z-i1)*z,v1=Math.max(0,_1),k1=Z*(z-n1|0),E1=$*(z-n1|0),f1;if(X.rj_1)f1=0;else{var g1=l.t1(K.eh_1);f1=g1??0}var B1=new on(X,K,z,Y,J,Z,$,k1,E1,f1,S,v1,n1);M.i(B1)}for(var h1=M,p1=xk,j1=new y6(p1),d1=qk(j1),S1=new y6(d1),R1=S0(h1,S1),x1=V(),y1=R1.j();y1.k();){var w1=y1.l();w1.pg_1.rj_1||x1.i(w1)}for(var c1=0,L1=x1.j();L1.k();){var Z1=L1.l(),i0=c1;c1=i0+Z1.wg_1}for(var a0=c1,n0=V(),V1=R1.j();V1.k();){var c0=V1.l();c0.pg_1.rj_1&&n0.i(c0)}for(var F1=0,e0=n0.j();e0.k();){var U1=e0.l(),J1=F1;F1=J1+U1.wg_1}for(var l0=F1,u0=a0+l0,s0=0,p0=R1.j();p0.k();){var q0=p0.l(),v0=s0;s0=v0+q0.xg_1}for(var z0=s0,y0=V(),w0=R1.j();w0.k();){var d0=w0.l();!d0.pg_1.rj_1&&d0.sg_1.equals(n2())&&y0.i(d0)}for(var B0=0,I0=y0.j();I0.k();){var r2=I0.l(),A2=B0;B0=A2+r2.ah_1}var _0=B0,P0;if(u.xj_1.equals(cr())){for(var G0=0,Q0=r.j();Q0.k();){var K0=Q0.l(),Z0=G0,L0=w(K0.jo_1,K0.ko_1);G0=Z0+W().bo(St(),K0.go_1)*L0}var v2=G0,x2=v2-a0;P0=Math.max(0,x2)}else P0=0;var t4=P0,F0=r.o(),f2=Math.max(1,F0),o2;n:{var q2;if(D(r,N1)?q2=r.m():q2=!1,q2){o2=0;break n}for(var J0=0,G2=r.j();G2.k();){var W2=G2.l();W2.oo_1.equals(E0())&&(J0=J0+1|0,X4(J0))}o2=J0}var P2=o2,_2;n:{var M2;if(D(r,N1)?M2=r.m():M2=!1,M2){_2=0;break n}for(var h2=0,a4=r.j();a4.k();){var p2=a4.l();p2.oo_1.equals(T0())&&(h2=h2+1|0,X4(h2))}_2=h2}var Y2=_2,$0;n:{var U2;if(D(r,N1)?U2=r.m():U2=!1,U2){$0=0;break n}for(var L2=0,Z4=r.j();Z4.k();){var dn=Z4.l();dn.oo_1.equals(n2())&&(L2=L2+1|0,X4(L2))}$0=L2}var wn=$0,V4=x0(P2*100/f2),z4=x0(wn*100/f2),C4=h0((100-V4|0)-z4|0,0),d4=w(e,i),G4=Math.max(1,d4),F2=new Ot(u0,z0,a0,l0,_0,t4,u0/G4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,R1.o(),V4,C4,z4);return E(R1,F2)}function bk(n,r,t,a,e,i,l,u,v,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),d=h0(z1(c),1),g=t/16,k=Math.ceil(g),p=h0(z1(k),1),m=z6(w(r,t)),y=0,b=a.j();b.k();){var I=b.l(),B=0,C=I.ko_1;if(B<C)do{var A=B;B=B+1|0;var q=0,x=I.jo_1;if(q<x)do{var j=q;q=q+1|0;var R=w(I.io_1+A|0,r)+(I.ho_1+j|0)|0;0<=R&&R<=(m.length-1|0)&&(m[R]&&(y=y+1|0),m[R]=!0)}while(q<x)}while(B<C)}var L=f==null?null:f.el_1,T=Th(m),O;n:{var M;if(D(T,N1)?M=T.m():M=!1,M){O=0;break n}var N=0,G=T.v_1,U=T.w_1;if(G<=U)do{var z=G;G=G+1|0;var X=z,K;m[X]?K=!1:K=(L==null?null:L[X])!==!0,K&&(N=N+1|0,X4(N))}while(z!==U);O=N}var Z=O,$=Z===0?z3():J8(),Y=vp(),J=Z===0?"100% Stud Foundation Verified":""+Z+" Unanchored Studs",H;switch(u.y1_1){case 1:H="All "+(L==null?w(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:H="All "+(L==null?w(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(L!=null?", and the plate itself fills every stud left off.":".");break;case 2:H="All "+(L==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:H="All "+(L==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:H="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:yn();break}_.i(new b4("foundation_check",$,Y,J,H,Z));var Q;u.equals(a3())?Q=w(d-1|0,p)+w(p-1|0,d)|0:Q=0;var e1=Q;if(u.equals(a3())){var n1;e1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+e1+" panel seams.";var l1=n1;_.i(new b4("technic_pin_check",z3(),Ni(),e1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",l1,i.o()))}u.equals(jn())&&w(d,p)>1&&_.i(new b4("plate_joint_check",z3(),Ni(),""+w(d,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var S=u.zn();if(S!=null){var s1=h0(((r+S|0)-1|0)/S|0,1),a1=h0(((t+S|0)-1|0)/S|0,1);if(w(s1,a1)>1){var i1=0,_1=Nn(x4(S,r),S),v1=_1.v_1,k1=_1.w_1,E1=_1.x_1;if(E1>0&&v1<=k1||E1<0&&k1<=v1)do{var f1=v1;v1=v1+E1|0;var g1;n:{var B1;if(D(a,N1)?B1=a.m():B1=!1,B1){g1=!1;break n}for(var h1=a.j();h1.k();){var p1=h1.l();if(p1.ho_1<f1&&(p1.ho_1+p1.jo_1|0)>f1){g1=!0;break n}}g1=!1}g1&&(i1=i1+1|0)}while(f1!==k1);var j1=Nn(x4(S,t),S),d1=j1.v_1,S1=j1.w_1,R1=j1.x_1;if(R1>0&&d1<=S1||R1<0&&S1<=d1)do{var x1=d1;d1=d1+R1|0;var y1;n:{var w1;if(D(a,N1)?w1=a.m():w1=!1,w1){y1=!1;break n}for(var c1=a.j();c1.k();){var L1=c1.l();if(L1.io_1<x1&&(L1.io_1+L1.ko_1|0)>x1){y1=!0;break n}}y1=!1}y1&&(i1=i1+1|0)}while(x1!==S1);var Z1=(s1-1|0)+(a1-1|0)|0,i0;n:{var a0;if(D(a,N1)?a0=a.m():a0=!1,a0){i0=0;break n}for(var n0=0,V1=a.j();V1.k();){var c0=V1.l();((c0.ho_1/S|0)!==(((c0.ho_1+c0.jo_1|0)-1|0)/S|0)||(c0.io_1/S|0)!==(((c0.io_1+c0.ko_1|0)-1|0)/S|0))&&(n0=n0+1|0,X4(n0))}i0=n0}var F1=i0,e0=S===32?"3811":"4186";_.i(new b4("baseplate_joint_check",i1===Z1?z3():Ua(),Ni(),i1===Z1?""+w(s1,a1)+" Baseplates Joined on Top":""+(Z1-i1|0)+" of "+Z1+" Baseplate Seams Not Joined",e0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(i1===Z1?""+F1+" pieces on top sit across the seams and hold them.":(F1>0?"Only "+F1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),Z1-i1|0))}}var U1=0;if(v.xj_1.equals(R2())){for(var J1=0,l0=Array(t);J1<t;)l0[J1]=v6(),J1=J1+1|0;for(var u0=l0,s0=a.j();s0.k();){var p0=s0.l(),q0=p0.ho_1+p0.jo_1|0;q0<r&&u0[p0.io_1].i(q0)}var v0=1;if(v0<r)do{var z0=v0;v0=v0+1|0;var y0=0,w0=0,d0=0;if(d0<t)do{var B0=d0;d0=d0+1|0,u0[B0].r(z0)?(y0=y0+1|0,y0>w0&&(w0=y0)):y0=0}while(d0<t);w0>=4&&(U1=U1+1|0)}while(v0<r);var I0=U1===0?z3():Ua(),r2=Xo(),A2=U1===0?"Running-Bond Interlock Verified":""+U1+" Vertical Shear Seams",_0;U1===0?_0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":_0=""+U1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.i(new b4("seam_stagger_check",I0,r2,A2,_0,U1,U1>0&&!v.fk_1,"Enforce Seam Stagger"))}else if(v.xj_1.equals(cr())&&u.equals(a3())){var P0;n:{var G0;if(D(a,N1)?G0=a.m():G0=!1,G0){P0=0;break n}for(var Q0=0,K0=a.j();K0.k();){var Z0=K0.l();((Z0.ho_1/16|0)!==(((Z0.ho_1+Z0.jo_1|0)-1|0)/16|0)||(Z0.io_1/16|0)!==(((Z0.io_1+Z0.ko_1|0)-1|0)/16|0))&&(Q0=Q0+1|0,X4(Q0))}P0=Q0}var L0=P0;U1=L0;var v2=L0===0?z3():Ua(),x2=Xo(),t4=L0===0?"Modular Panel Seams Respected":""+L0+" Plates Cross Frame Seams",F0;L0===0?F0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":F0=""+L0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.i(new b4("module_seam_check",v2,x2,t4,F0,L0,L0>0,"Split at Frame Seams"))}_.i(new b4("collision_check",y===0?z3():J8(),fp(),y===0?"Zero Collisions & Legal Stud Pitch":""+y+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",y));for(var f2=V(),o2=a.j();o2.k();){var q2=o2.l();q2.po_1||f2.i(q2)}var J0=f2,G2=J0.m()?z3():J8(),W2=op(),P2;J0.m()?P2="100% Real Official Mold \xD7 Color Combos":P2=""+J0.o()+" Unproduced Mold \xD7 Color Parts";var _2=P2,M2;if(J0.m())M2="Every placed element ID & color combination exists in official production records.";else{var h2=g0().hn(v);M2="Some selected colors were never produced in "+g0().hp(h2,v)+". Auto-fix substitutes legal production molds or colors."}var a4=M2,p2=J0.o(),Y2=!J0.m();_.i(new b4("color_mold_legality",G2,W2,_2,a4,p2,Y2,"Fix Illegal Parts"));var $0;if((f==null?null:f.gl_1)!=null)$0=o0();else{for(var U2=V(),L2=l.j();L2.k();){var Z4=L2.l();!Z4.pg_1.rj_1&&Z4.sg_1.equals(n2())&&U2.i(Z4)}$0=U2}for(var dn=$0,wn=0,V4=dn.j();V4.k();){var z4=V4.l(),C4=wn;wn=C4+z4.rg_1|0}var d4=wn;if(dn.m())_.i(new b4("rarity_ok",z3(),Ho(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var G4=kn(dn,3).j();G4.k();){var F2=G4.l(),A4=F2.zg_1,Ur="rare_"+F2.qg_1.eh_1,ra=Ua(),Xr=Ho(),L6=F2.qg_1.fh_1+" ("+F2.rg_1+"\xD7 "+g0().ip(F2.pg_1,v)+") is Rare/Retired",n6;A4!=null?n6="Est. $"+_3(F2.wg_1)+" ("+_3(F2.ug_1)+"/ea). Swap to Common "+A4.fh_1+" to save ~$"+_3(F2.ah_1)+".":n6="High secondary-market scarcity increases build cost.";var Hr=n6,c3=A4!=null,Tn;A4==null?Tn=null:Tn="Swap \u2192 "+A4.fh_1;var r6=Tn;_.i(new b4(Ur,ra,Xr,L6,Hr,F2.rg_1,c3,r6,F2.qg_1.eh_1,A4==null?null:A4.eh_1,F2.ah_1))}var Ln;n:{var gn;if(D(_,N1)?gn=_.m():gn=!1,gn){Ln=0;break n}for(var Fn=0,d3=_.j();d3.k();){var ta=d3.l();ta.kp_1.equals(J8())&&(Fn=Fn+1|0,X4(Fn))}Ln=Fn}var pe=Ln,aa;n:{var Kr;if(D(_,N1)?Kr=_.m():Kr=!1,Kr){aa=0;break n}for(var t6=0,Jr=_.j();Jr.k();){var me=Jr.l();me.kp_1.equals(Ua())&&(t6=t6+1|0,X4(t6))}aa=t6}var F6=aa,ea=q1((100-w(pe,25)|0)-w(F6,8)|0,20,100);return new Lt(pe===0&&U1===0,ea,_,d4,J0.o(),U1,i.o(),d,p)}function Ek(n,r,t,a,e,i,l,u,v){v=v===o?o0():v;var f=V(),_=1,h=X0();if(!e.m()){var c=ui(n,e,i,l),d=_;_=d+1|0;var g;i.m()?g="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":g="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.i(new _n(d,"Assemble Structural Backing",g,"Foundation",!0,e,i,c,xn(),new D3(0,0,r,t))),si(h,e)}if(u.xj_1.equals(R2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,y=Math.max(0,m),b=V(),I=a.j();I.k();){var B=I.l(),C=B.io_1;y<=C&&C<=p&&b.i(B)}var A=b;if(!A.m()){var q=t-p|0,x=t-y|0,j=_;_=j+1|0,f.i(new _n(j,"Brick Courses "+q+"\u2013"+x,"Press firmly to interlock running-bond seams across row "+q+" to "+x,"Rows "+q+"\u2013"+x,!1,A,o0(),ui(n,A,o0(),l),vi(h),new D3(0,y,r,(p-y|0)+1|0))),si(h,A)}p=y-1|0}else{for(var R=r/16,L=Math.ceil(R),T=h0(z1(L),1),O=t/16,M=Math.ceil(O),N=h0(z1(M),1),G=M0(),U=a.j();U.k();){var z=U.l(),X=E(z.no_1,z.mo_1),K=G.t1(X),Z;if(K==null){var $=V();G.r2(X,$),Z=$}else Z=K;var Y=Z;Y.i(z)}var J=G,H=0;if(H<N)do{var Q=H;H=H+1|0;var e1=H2(wl(65,Q)),n1=0;if(n1<T)n:do{var l1=n1;n1=n1+1|0;var S="Panel "+e1+(l1+1|0),s1=w(l1,16),a1=w(Q,16),i1=r-s1|0,_1=Math.min(16,i1),v1=t-a1|0,k1=Math.min(16,v1),E1=J.t1(E(Q,l1)),f1=E1??o0();if(f1.m())continue n;for(var g1=M0(),B1=f1.j();B1.k();){var h1=B1.l(),p1=h1.go_1.eh_1,j1=g1.t1(p1),d1;if(j1==null){var S1=V();g1.r2(p1,S1),d1=S1}else d1=j1;var R1=d1;R1.i(h1)}for(var x1=g1.w1(),y1=Pk(l),w1=new M3(y1),c1=S0(x1,w1),L1=c1.o()>8?3:2,Z1=_l(c1,L1),i0=0,a0=Z1.j();a0.k();){var n0=a0.l(),V1=i0;i0=V1+1|0;for(var c0=R0(V1),F1=V(),e0=n0.j();e0.k();){var U1=e0.l(),J1=U1.q1();K4(F1,J1)}for(var l0=F1,u0=V(),s0=n0.j();s0.k();){var p0=s0.l(),q0=W().zk_1.t1(p0.p1()),v0=q0==null?null:q0.fh_1;v0==null||u0.i(v0)}var z0=m2(u0," + "),y0=_;_=y0+1|0,f.i(new _n(y0,S+" \xB7 Pass "+(c0+1|0)+"/"+Z1.o(),"Place "+l0.o()+" elements: "+z0,S,!1,l0,o0(),ui(Vn,l0,o0(),l),vi(h),new D3(s1,a1,_1,k1))),si(h,l0)}}while(n1<T)}while(H<N)}for(var w0=u.xj_1.equals(R2()),d0=M0(),B0=v.j();B0.k();){var I0=B0.l(),r2=I0.zo_1,A2=d0.t1(r2),_0;if(A2==null){var P0=V();d0.r2(r2,P0),_0=P0}else _0=A2;var G0=_0;G0.i(I0)}for(var Q0=d0.w1(),K0=Mk,Z0=new M3(K0),L0=S0(Q0,Z0),v2=M1(O1(L0,10)),x2=L0.j();x2.k();){for(var t4=x2.l(),F0=t4.p1(),f2=t4.q1(),o2=H1().up(F0,w0,u.yj_1.zn()!=null),q2=o2.qb(),J0=o2.rb(),G2=new Ta(f2),W2=Pe(G2),P2=W2.w1(),_2=M1(O1(P2,10)),M2=P2.j();M2.k();){var h2=M2.l(),a4=h2.p1(),p2=h2.q1(),Y2=a4.qb(),$0=a4.rb(),U2=W().bo(Y2,$0),L2=W().co(Y2,$0),Z4=new on(Y2,$0,p2,W().ao(Y2,$0),W().jn(Y2,$0.eh_1),U2,L2,U2*p2,L2*p2,0);_2.i(Z4)}var dn=jk,wn=new M3(dn),V4=S0(_2,wn),z4=E(F0,Sk(q2,J0,f2,V4,r,t,h));v2.i(z4)}for(var C4=v2,d4=M1(f.o()+C4.o()|0),G4=V(),F2=C4.j();F2.k();){var A4=F2.l();w0&&A4.zb_1===0&&G4.i(A4)}for(var Ur=G4.j();Ur.k();){var ra=Ur.l();d4.i(ra.ac_1(0))}d4.p(f);for(var Xr=V(),L6=C4.j();L6.k();){var n6=L6.l();w0&&n6.zb_1===0||Xr.i(n6)}for(var Hr=Xr.j();Hr.k();){var c3=Hr.l();d4.i(c3.ac_1(0))}for(var Tn=M1(O1(d4,10)),r6=0,Ln=d4.j();Ln.k();){var gn=Ln.l(),Fn=r6;r6=Fn+1|0;var d3=R0(Fn),ta=gn.vp_1===(d3+1|0)?gn:gn.fq(d3+1|0);Tn.i(ta)}return Tn}function ui(n,r,t,a){for(var e=M0(),i=r.j();i.k();){var l=i.l(),u=E(l.fo_1,l.go_1),v=e.t1(u),f=(v??0)+1|0;e.r2(u,f)}if(!t.m()){var _=E(E6(),W().al_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var d=e.w1(),g=M1(O1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.p1(),y=p.q1(),b=m.qb(),I=m.rb(),B=W().bo(b,I),C=W().co(b,I),A=W().ao(b,I),q=W().jn(b,I.eh_1),x=B*y,j=C*y,R;if(b.rj_1)R=0;else{var L=a.t1(I.eh_1);R=L??0}var T=new on(b,I,y,A,q,B,C,x,j,R);g.i(T)}var O=Rk,M=new fr(O);return S0(g,M)}function sr(n){this.gq_1=n}s(sr).ha=function(n,r){return this.gq_1(n,r)},s(sr).compare=function(n,r){return this.ha(n,r)},s(sr).h2=function(){return this.gq_1},s(sr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(sr).hashCode=function(){return P1(this.h2())};function vr(n){this.hq_1=n}s(vr).ha=function(n,r){return this.hq_1(n,r)},s(vr).compare=function(n,r){return this.ha(n,r)},s(vr).h2=function(){return this.hq_1},s(vr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(vr).hashCode=function(){return P1(this.h2())};function y6(n){this.iq_1=n}s(y6).ha=function(n,r){return this.iq_1(n,r)},s(y6).compare=function(n,r){return this.ha(n,r)},s(y6).h2=function(){return this.iq_1},s(y6).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(y6).hashCode=function(){return P1(this.h2())};function M3(n){this.jq_1=n}s(M3).ha=function(n,r){return this.jq_1(n,r)},s(M3).compare=function(n,r){return this.ha(n,r)},s(M3).h2=function(){return this.jq_1},s(M3).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(M3).hashCode=function(){return P1(this.h2())};function fr(n){this.kq_1=n}s(fr).ha=function(n,r){return this.kq_1(n,r)},s(fr).compare=function(n,r){return this.ha(n,r)},s(fr).h2=function(){return this.kq_1},s(fr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(fr).hashCode=function(){return P1(this.h2())};function Bk(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function Ik(n){return function(r,t){var a=n,e;a==null?e=null:e=W().zk_1.t1(a.lq(r,t));var i=e;return i??W().al_1}}function A8(n,r,t,a,e,i,l,u,v){if(0<=l&&l<n&&(0<=u&&u<r)){var f=w(w(u,n)+l|0,3);t[f]=Zr(t[f]+a*v,0,255),t[f+1|0]=Zr(t[f+1|0]+e*v,0,255),t[f+2|0]=Zr(t[f+2|0]+i*v,0,255)}}function Ck(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function Ak(n,r){return W().al_1}function gv(n,r,t,a,e,i,l,u,v,f){var _=w(u,n)+l|0,h=w((u+f|0)-1|0,n)+((l+v|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return F;var c=W().zk_1.t1(t[_]),d=c??W().al_1;if(a.fk_1&&!W().jn(t3(),d.eh_1))return F;r[_]=!0,r[h]=!0;var g=i._v;i._v=g+1|0,e.i(new T4(g,t3(),d,l,u,v,f,1,l/16|0,u/16|0,W().ao(t3(),d),W().jn(t3(),d.eh_1),W().bo(t3(),d),W().co(t3(),d)))}function xk(n,r){var t=n.pg_1.rj_1,a=r.pg_1.rj_1;return b0(t,a)}function qk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,l=r.wg_1;e=b0(i,l)}return e}}function si(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.eo_1,i=n.t1(e),l;if(i==null){var u=n.o();n.r2(e,u),l=u}else l=i}return F}function vi(n){return new Ft(n,n.o())}function Pk(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),l=i??99;return b0(e,l)}}function Mk(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function Ta(n){this.mq_1=n}s(Ta).p2=function(){return this.mq_1.j()},s(Ta).nq=function(n){var r=W().zk_1.t1(n.to_1);return E(n.so_1,r??W().al_1)},s(Ta).q2=function(n){return this.nq(n)};function jk(n,r){var t=r.rg_1,a=n.rg_1;return b0(t,a)}function Sk(n,r,t,a,e,i,l){return function(u){return new _n(u,n,r+" ("+t.o()+" parts)","Frame",!0,o0(),o0(),a,vi(l),new D3(0,0,e,i))}}function Rk(n,r){var t=r.rg_1,a=n.rg_1;return b0(t,a)}function qt(){}s(qt).oq=function(n,r){if(r.jk_1.ul())return E4.oq(n,r);var t=q1(r.uj_1,16,1024),a=q1(r.vj_1,16,1024),e=cv(this,r),i=wk(this,n,t,a,r),l=gk(this,i,t,a,e,r),u=dv(this,l,t,a,r.ck_1,r.bk_1);return this.pq(u,r.im(t,a))},s(qt).qq=function(n){return cv(this,n)},s(qt).rq=function(n,r,t,a){return dv(this,n,r,t,a.ck_1,a.bk_1)},s(qt).pq=function(n,r){return dk(this,n,E4.sq(r))};var Vn;function VB(){return Vn}var kv;function La(){if(kv)return F;kv=!0,pv=new x8("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),mv=new x8("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),yv=new x8("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var pv,mv,yv;function Tk(){return La(),[Ev(),Lk(),Bv()]}function fi(){return La(),oi==null&&(oi=S4(Tk())),oi}var oi;function x8(n,r,t,a,e,i){K1.call(this,n,r),this.vq_1=t,this.wq_1=a,this.xq_1=e,this.yq_1=i}function bv(n,r,t){return g0().hp(r,t.li_1)}function j3(n,r){var t;return $n(r,44)||$n(r,34)||$n(r,10)||$n(r,13)?t='"'+Ve(r,'"','""')+'"':t=r,t}function Pn(){_i=this,this.ch_1=Ca([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,1050),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,326),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,1103),E(65,82),E(49,503),E(10,8),E(9,7),E(236,1062),E(158,158),E(67,80),E(167,1136),E(241,1089)])}s(Pn).zq=function(n){var r=this.ch_1.t1(n),t=r??w2().cr(n);return t??n},s(Pn).dh=function(n,r){return n.equals(y4())?g0().ip(n,r):this.dr(n)},s(Pn).er=function(n,r){var t;if(n.equals(y4())){var a=g0().kr(r),e=a==null?null:a.lr_1;t=e??"3024"}else{var i=z2().jr(n);t=i??n.jj_1}return t},s(Pn).dr=function(n){return n.equals(R8())?"3070":n.jj_1},s(Pn).pr=function(n,r){return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+r.xq_1+".csv"},s(Pn).gi=function(n,r){if(r.m())return n.ui_1;for(var t=n.ui_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.qr())||a.i(i)}return a},s(Pn).rr=function(n,r,t,a){var e=this.gi(n,t),i=I2();switch(r.y1_1){case 0:var l="Part,Color,Quantity,Is Spare";i.s6(l).t6(10);for(var u=e.j();u.k();){var v=u.l(),f=this.zq(v.qg_1.eh_1),_=m2(f0([j3(this,this.er(v.pg_1,n.li_1)),f.toString(),v.rg_1.toString(),"False"]),",");i.s6(_).t6(10)}break;case 1:var h="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";i.s6(h).t6(10);for(var c=e.j();c.k();){var d=c.l(),g=m2(f0(["P",j3(this,this.dh(d.pg_1,n.li_1)),j3(this,bv(this,d.pg_1,n)),d.qg_1.eh_1.toString(),j3(this,w2().sr(d.qg_1)),d.rg_1.toString(),a.yh_1,j3(this,d.sg_1.wr_1),_3(d.vg_1),_3(d.xg_1)]),",");i.s6(g).t6(10)}break;case 2:var k="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";i.s6(k).t6(10);for(var p=e.j();p.k();){var m=p.l(),y=m2(f0([j3(this,this.dh(m.pg_1,n.li_1)),j3(this,bv(this,m.pg_1,n)),m.qg_1.eh_1.toString(),j3(this,m.qg_1.fh_1),m.rg_1.toString(),j3(this,m.sg_1.vr_1),_3(m.ug_1),_3(m.wg_1)]),",");i.s6(y).t6(10)}break;default:yn();break}return i.toString()},s(Pn).dj=function(n,r,t,a,e){return t=t===o?xn():t,a=a===o?Dt():a,e===o?this.rr(n,r,t,a):e.rr.call(this,n,r,t,a)},s(Pn).xr=function(n){var r=I2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.mi_1+" x "+n.ni_1+" studs";r.s6(a).t6(10);var e="Style: "+n.li_1.xj_1.as_1;r.s6(e).t6(10);var i="Backing: "+n.li_1.yj_1.wn_1;r.s6(i).t6(10);var l="Engineering Legality: "+(n.si_1.es_1?"100% LEGAL":"Needs Review")+" ("+n.si_1.fs_1+"/100)";r.s6(l).t6(10);var u="Total Pieces: "+n.vi_1.rk_1+" ("+n.vi_1.sk_1+" unique lots)";r.s6(u).t6(10);var v="Estimated Cost (Pick a Brick New): $"+_3(n.vi_1.kk_1);r.s6(v).t6(10);var f="Estimated Cost (BrickLink Market): $"+_3(n.vi_1.lk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.ui_1.j();h.k();){var c=h.l(),d="- "+this.dh(c.pg_1,n.li_1)+" ("+g0().ns(c.pg_1,n.li_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+_3(c.wg_1)+" ["+c.sg_1.wr_1+"]";r.s6(d).t6(10)}return r.toString()};var _i;function S3(){return _i==null&&new Pn,_i}function Ev(){return La(),pv}function Lk(){return La(),mv}function Bv(){return La(),yv}function q8(n,r){var t=H4("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:is(a);return e??0}function R3(n){this.os_1=n}s(R3).ha=function(n,r){return this.os_1(n,r)},s(R3).compare=function(n,r){return this.ha(n,r)},s(R3).h2=function(){return this.os_1},s(R3).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(R3).hashCode=function(){return P1(this.h2())};function T3(n){this.ps_1=n}s(T3).ha=function(n,r){return this.ps_1(n,r)},s(T3).compare=function(n,r){return this.ha(n,r)},s(T3).h2=function(){return this.ps_1},s(T3).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(T3).hashCode=function(){return P1(this.h2())};function Fk(n,r){var t=O0(n,"flash")&&!O0(n,"lite")?0:O0(n,"flash")?1:2,a=O0(r,"flash")&&!O0(r,"lite")?0:O0(r,"flash")?1:2;return b0(t,a)}function Ok(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=O0(r,"preview")||O0(r,"exp")?1:0,l=O0(t,"preview")||O0(t,"exp")?1:0;e=b0(i,l)}return e}}function Dk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=q8(n3(),t),l=q8(n3(),r);e=b0(i,l)}return e}}function Nk(n,r){var t=O0(n,"preview")?1:0,a=O0(r,"preview")?1:0;return b0(t,a)}function zk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=q8(n3(),t),l=q8(n3(),r);e=b0(i,l)}return e}}function Gk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=O0(r,"flash")?0:1,l=O0(t,"flash")?0:1;e=b0(i,l)}return e}}function or(){hi=this,this.qs_1=f0(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}s(or).rs=function(n,r){for(var t=Qr(n),a=V(),e=t.j();e.k();){var i=e.l(),l;if(i!==r&&Kn(i,"gemini")){var u=n3().qs_1,v;n:{var f;if(D(u,N1)?f=u.m():f=!1,f){v=!0;break n}for(var _=u.j();_.k();){var h=_.l();if(O0(i,h)){v=!1;break n}}v=!0}l=v}else l=!1;l&&a.i(i)}for(var c=V(),d=a.j();d.k();){var g=d.l();(O0(g,"flash")||O0(g,"pro"))&&c.i(g)}var k=c,p=Fk,m=new R3(p),y=Ok(m),b=new R3(y),I=Dk(b),B=new R3(I),C=S0(k,B);return kn(X2(J2(r),C),4)},s(or).ss=function(n){for(var r=Qr(n),t=V(),a=r.j();a.k();){var e=a.l();Kn(e,"gemini")&&O0(e,"image")&&t.i(e)}var i=t,l=Nk,u=new T3(l),v=zk(u),f=new T3(v),_=Gk(f),h=new T3(_);return kn(S0(i,h),3)},s(or).ts=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!O0(a,"api key");break;default:t=!1;break}return t},s(or).us=function(n){var r=H4("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=ls(a.fa().n(1)),i=H0(a.fa().n(2)),l=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&l===5&&O0(n,"flash")?'{"thinkingBudget":0}':e===2&&l===5?'{"thinkingBudget":128}':null},s(or).vs=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&c6("per[ _-]?day|free_tier|limit: 0",d6()).e9(r))return null;var t=H4('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:is(e),l=Ce((i??(n===429?10:4))*1e3),u=K2(l,k0(500)),v;return k3(u,new r1(4e4,0))<=0?v=u:v=null,v};var hi;function n3(){return hi==null&&new or,hi}function ci(){di=this,this.ws_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.xs_1=c6("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",d6()),this.ys_1=c6("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",d6()),this.zs_1=c6("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",d6()),this.at_1=c6("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",d6()),this.bt_1=c6("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",d6()),this.ct_1=c6("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",d6())}s(ci).dt=function(n){var r=t1(_4(E2(n)?n:o1()));if(I1(r)===0)return!1;var t=Kn(r,"can you",!0)||Kn(r,"could you",!0);if(!t&&this.xs_1.e9(r))return!1;var a=c6("^(can|could) you\\s+",d6()).h9(r,""),e=this.at_1.g9(a),i=e==null?null:e.fa(),l=i==null?null:i.n(1);return this.ys_1.e9(a)||l!=null&&!this.bt_1.e9(l)||this.zs_1.e9(a)||this.ct_1.e9(a)};var di;function Wk(){return di==null&&new ci,di}var Iv;function Fa(){if(Iv)return F;Iv=!0,Cv=new P8("COMMON",0,"Common \xB7 Pick a Brick","Common"),Av=new P8("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),xv=new P8("RARE_RETIRED",2,"Rare / Retired","Rare")}var Cv,Av,xv;function Uk(){return Fa(),[E0(),T0(),n2()]}function Xk(){return Fa(),wi==null&&(wi=S4(Uk())),wi}var wi;function P8(n,r,t,a){K1.call(this,n,r),this.vr_1=t,this.wr_1=a}function A1(n,r,t,a,e,i,l,u,v,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=l,this.lh_1=u,this.mh_1=v,this.nh_1=f,this.oh_1=Gn(D7(O7(this.gh_1,16),new r1(255,0))),this.ph_1=Gn(D7(O7(this.gh_1,8),new r1(255,0))),this.qh_1=Gn(D7(this.gh_1,new r1(255,0)));var _=L3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}s(A1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},s(A1).hashCode=function(){var n=this.eh_1;return n=w(n,31)+a2(this.fh_1)|0,n=w(n,31)+this.gh_1.hashCode()|0,n=w(n,31)+this.hh_1.hashCode()|0,n=w(n,31)+W0(this.ih_1)|0,n=w(n,31)+b2(this.jh_1)|0,n=w(n,31)+b2(this.kh_1)|0,n=w(n,31)+b2(this.lh_1)|0,n=w(n,31)+b2(this.mh_1)|0,n=w(n,31)+b2(this.nh_1)|0,n},s(A1).equals=function(n){return this===n?!0:!(!(n instanceof A1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!U4(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!u1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var qv;function Mn(){if(qv)return F;qv=!0,Pv=new r3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),Mv=new r3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),jv=new r3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),Sv=new r3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),Rv=new r3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),Tv=new r3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),Lv=new r3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),Fv=new r3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),Ov=new r3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var Pv,Mv,jv,Sv,Rv,Tv,Lv,Fv,Ov;function Hk(){return Mn(),[Mt(),Vk(),np(),j8(),rp(),tp(),ap(),ep(),ro()]}function _r(){return Mn(),gi==null&&(gi=S4(Hk())),gi}var gi;function r3(n,r,t,a){K1.call(this,n,r),this.gt_1=t,this.ht_1=a}var Dv;function W1(){if(Dv)return F;Dv=!0,Nv=new X1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),zv=new X1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),Gv=new X1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),Wv=new X1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),Uv=new X1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),Xv=new X1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),Hv=new X1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),Kv=new X1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),Jv=new X1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),$v=new X1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),Yv=new X1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),Qv=new X1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),Zv=new X1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),Vv=new X1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),nf=new X1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),rf=new X1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),tf=new X1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),af=new X1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),ef=new X1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),lf=new X1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),uf=new X1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),sf=new X1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),vf=new X1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),ff=new X1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),of=new X1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),_f=new X1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),hf=new X1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),cf=new X1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),df=new X1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),wf=new X1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),gf=new X1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),kf=new X1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),pf=new X1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),mf=new X1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),yf=new X1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),bf=new X1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),Ef=new X1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),Bf=new X1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),If=new X1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),Cf=new X1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),Af=new X1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),xf=new X1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),qf=new X1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),Pf=new X1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),Mf=new X1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),jf=new X1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),Sf=new X1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),Rf=new X1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),Tf=new X1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),Lf=new X1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),Ff=new X1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var Nv,zv,Gv,Wv,Uv,Xv,Hv,Kv,Jv,$v,Yv,Qv,Zv,Vv,nf,rf,tf,af,ef,lf,uf,sf,vf,ff,of,_f,hf,cf,df,wf,gf,kf,pf,mf,yf,bf,Ef,Bf,If,Cf,Af,xf,qf,Pf,Mf,jf,Sf,Rf,Tf,Lf,Ff;function Kk(){return W1(),[S8(),jt(),St(),R8(),t3(),Ci(),T8(),F3(),L8(),Ai(),Rt(),F8(),xi(),O8(),D8(),E6(),to(),ao(),qi(),N8(),eo(),io(),Pi(),lo(),uo(),so(),Mi(),z8(),vo(),fo(),oo(),_o(),ho(),za(),y4(),ji(),co(),G8(),wo(),go(),ko(),po(),mo(),yo(),bo(),ip(),W8(),Si(),Eo(),Bo(),Io()]}function Jk(){return W1(),ki==null&&(ki=S4(Kk())),ki}var ki;function X1(n,r,t,a,e,i,l,u,v,f,_,h,c){K1.call(this,n,r),this.jj_1=t,this.kj_1=a,this.lj_1=e,this.mj_1=i,this.nj_1=l,this.oj_1=u,this.pj_1=v,this.qj_1=f,this.rj_1=_,this.sj_1=h,this.tj_1=c}var Of;function Pt(){if(Of)return F;Of=!0,Df=new Da("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",S8()),Nf=new Da("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",jt()),zf=new Da("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",St()),Gf=new Da("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",L8())}var Df,Nf,zf,Gf;function $k(){return Pt(),[O3(),Ri(),cr(),R2()]}function Oa(){return Pt(),pi==null&&(pi=S4($k())),pi}var pi;function Da(n,r,t,a,e,i){K1.call(this,n,r),this.as_1=t,this.bs_1=a,this.cs_1=e,this.ds_1=i}var Wf;function b6(){if(Wf)return F;Wf=!0,Uf=new hr("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),Xf=new hr("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),Hf=new hr("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),Kf=new hr("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),Jf=new hr("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),mi==null&&new $f}var Uf,Xf,Hf,Kf,Jf;function $f(){mi=this,this.it_1=f0([jn(),a3(),Ti(),Co(),Ga()])}var mi;function Yk(){return b6(),mi}function Qk(){return b6(),[jn(),a3(),Ti(),Ga(),Co()]}function Yf(){return b6(),yi==null&&(yi=S4(Qk())),yi}var yi;function hr(n,r,t,a,e){K1.call(this,n,r),this.wn_1=t,this.xn_1=a,this.yn_1=e}s(hr).zn=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var Qf;function Na(){if(Qf)return F;Qf=!0,Zf=new M8("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),Vf=new M8("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),no=new M8("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var Zf,Vf,no;function Zk(){return Na(),[Li(),U8(),X8()]}function bi(){return Na(),Ei==null&&(Ei=S4(Zk())),Ei}var Ei;function M8(n,r,t,a,e){K1.call(this,n,r),this.lt_1=t,this.mt_1=a,this.nt_1=e}function fn(){Bi=this,this.wk_1=f0([new A1(1,"White",new r1(-723724,0),E0(),1,!0,!0,!0,!0,!0),new A1(11,"Black",new r1(-14996940,0),E0(),1,!0,!0,!0,!0,!0),new A1(86,"Light Bluish Gray",new r1(-6249047,0),E0(),1,!0,!0,!0,!1,!1),new A1(85,"Dark Bluish Gray",new r1(-9671064,0),E0(),1.05,!0,!0,!0,!1,!1),new A1(5,"Bright Red",new r1(-3597815,0),E0(),1,!0,!0,!1,!1,!0),new A1(3,"Bright Yellow",new r1(-864969,0),E0(),1,!0,!0,!1,!1,!0),new A1(7,"Bright Blue",new r1(-16755265,0),E0(),1,!0,!0,!1,!1,!0),new A1(6,"Bright Green",new r1(-14452671,0),E0(),1.05,!0,!0,!1,!0,!1),new A1(4,"Bright Orange",new r1(-95720,0),E0(),1.1,!0,!1,!1,!1,!0),new A1(2,"Tan",new r1(-1782370,0),E0(),1.05,!0,!1,!1,!0,!1),new A1(88,"Reddish Brown",new r1(-10999278,0),E0(),1.05,!0,!1,!1,!0,!1),new A1(34,"Lime",new r1(-4462325,0),E0(),1.1,!0,!1,!1,!0,!0),new A1(156,"Medium Azure",new r1(-13193537,0),E0(),1.15,!0,!1,!1,!1,!0),new A1(63,"Dark Blue",new r1(-16108445,0),E0(),1.15,!0,!1,!1,!1,!0),new A1(59,"Dark Red",new r1(-9302513,0),E0(),1.15,!0,!1,!1,!0,!1),new A1(69,"Dark Tan",new r1(-6976909,0),E0(),1.15,!0,!1,!1,!0,!1),new A1(80,"Dark Green",new r1(-15186382,0),E0(),1.15,!0,!1,!1,!0,!1),new A1(110,"Bright Light Orange",new r1(-476355,0),E0(),1.15,!0,!1,!1,!0,!0),new A1(150,"Medium Nougat",new r1(-3379158,0),E0(),1.15,!0,!1,!1,!0,!1),new A1(120,"Dark Brown",new r1(-13295360,0),E0(),1.15,!0,!1,!1,!0,!1),new A1(42,"Medium Blue",new r1(-10841125,0),E0(),1.15,!0,!1,!1,!1,!0),new A1(71,"Magenta",new r1(-7194248,0),E0(),1.2,!0,!1,!1,!1,!0),new A1(104,"Bright Pink",new r1(-1790520,0),E0(),1.2,!0,!1,!1,!1,!0),new A1(89,"Dark Purple",new r1(-12634479,0),E0(),1.2,!0,!1,!1,!1,!0),new A1(39,"Dark Turquoise",new r1(-16740453,0),T0(),1.75,!0,!1,!1,!0,!0),new A1(220,"Coral",new r1(-38513,0),T0(),1.8,!0,!1,!1,!0,!0),new A1(153,"Dark Azure",new r1(-16282679,0),T0(),1.6,!0,!1,!1,!1,!0),new A1(105,"Bright Light Blue",new r1(-6306839,0),T0(),1.65,!0,!1,!1,!1,!0),new A1(103,"Bright Light Yellow",new r1(-4038,0),T0(),1.65,!0,!1,!1,!1,!0),new A1(48,"Sand Green",new r1(-6243156,0),T0(),1.85,!0,!1,!1,!0,!1),new A1(55,"Sand Blue",new r1(-10455903,0),T0(),1.85,!0,!1,!1,!0,!1),new A1(155,"Olive Green",new r1(-6579622,0),T0(),1.8,!0,!1,!1,!0,!1),new A1(154,"Lavender",new r1(-1976851,0),T0(),1.75,!0,!1,!1,!1,!0),new A1(157,"Medium Lavender",new r1(-5474118,0),T0(),1.75,!0,!1,!1,!1,!0),new A1(152,"Light Aqua",new r1(-5389376,0),T0(),1.8,!0,!1,!1,!0,!1),new A1(28,"Nougat",new r1(-3108504,0),T0(),1.85,!0,!1,!1,!0,!1),new A1(90,"Light Nougat",new r1(-600141,0),T0(),1.9,!0,!1,!1,!0,!1),new A1(36,"Bright Yellowish Green",new r1(-11821238,0),T0(),1.6,!0,!1,!1,!0,!1),new A1(115,"Pearl Gold",new r1(-5603538,0),T0(),1.95,!0,!1,!1,!0,!1),new A1(95,"Flat Silver",new r1(-7764088,0),T0(),1.7,!1,!1,!0,!1,!1),new A1(68,"Dark Orange",new r1(-5679872,0),T0(),1.75,!0,!1,!1,!0,!1),new A1(47,"Dark Pink",new r1(-3641184,0),T0(),1.75,!0,!1,!1,!1,!0),new A1(54,"Sand Purple",new r1(-8102268,0),n2(),9.5,!1,!1,!1,!1,!1),new A1(72,"Maersk Blue",new r1(-13266237,0),n2(),11.2,!1,!1,!1,!1,!1),new A1(25,"Salmon",new r1(-888738,0),n2(),8.4,!1,!1,!1,!1,!1),new A1(73,"Medium Violet",new r1(-7106076,0),n2(),7.8,!1,!1,!1,!1,!1),new A1(21,"Chrome Gold",new r1(-4479683,0),n2(),16.5,!1,!1,!1,!1,!1),new A1(99,"Very Light Bluish Gray",new r1(-1645600,0),n2(),6.2,!1,!1,!0,!1,!1)]),this.xk_1=f0([new A1(77,"Pearl Titanium",new r1(-12698567,0),T0(),1.8,!1,!1,!1,!1,!1),new A1(65,"Metallic Gold",new r1(-2380748,0),T0(),1.8,!1,!1,!1,!1,!1),new A1(49,"Very Light Gray",new r1(-1645606,0),n2(),4,!1,!1,!1,!1,!1),new A1(10,"Dark Gray",new r1(-9605540,0),n2(),3,!1,!1,!1,!1,!1),new A1(9,"Light Gray",new r1(-6577763,0),n2(),3,!1,!1,!1,!1,!1),new A1(236,"Vibrant Yellow",new r1(-1320960,0),T0(),1.8,!1,!1,!1,!1,!1),new A1(158,"Yellowish Green",new r1(-2101595,0),T0(),1.7,!1,!1,!1,!1,!1),new A1(67,"Metallic Silver",new r1(-5920332,0),T0(),1.8,!1,!1,!1,!1,!1),new A1(167,"Reddish Orange",new r1(-3519477,0),T0(),1.8,!1,!1,!1,!1,!1),new A1(241,"Warm Tan",new r1(-3366029,0),T0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=X2(this.wk_1,this.xk_1),t=h0(O1(r,10),16),a=en(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.yk_1=a;for(var u=this,v=z2().ot(this.yk_1.u1()),f=h0(O1(v,10),16),_=en(f),h=v.j();h.k();){var c=h.l(),d=c.eh_1;_.r2(d,c)}u.zk_1=xs(this.yk_1,_),this.al_1=An(this.zk_1,11),this.bl_1=An(this.zk_1,85);for(var g=this,k=v6(),p=f0([54,72,25,73,21,99]),m=p.j();m.k();){var y=m.l();k.i(E(S8(),y)),k.i(E(F3(),y)),k.i(E(T8(),y)),k.i(E(Rt(),y)),k.i(E(F8(),y))}k.i(E(R8(),21)),k.i(E(t3(),21)),k.i(E(Ci(),21)),k.i(E(L8(),21)),k.i(E(Ai(),21)),k.i(E(F3(),220)),k.i(E(Rt(),220)),k.i(E(F3(),154)),k.i(E(Rt(),154)),k.i(E(F3(),152)),k.i(E(F3(),95)),k.i(E(F8(),95)),k.i(E(Rt(),115)),k.i(E(F3(),90)),g.cl_1=k.y3()}s(fn).pt=function(){for(var n=this,r=z2().ot(this.yk_1.u1()),t=h0(O1(r,10),16),a=en(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.zk_1=xs(this.yk_1,a)},s(fn).qt=function(n){var r=this.yk_1;return(D(r,r0)?r:o1()).r1(n)},s(fn).jn=function(n,r){if(n.equals(O8())||n.equals(E6()))return r===11;if(n.equals(D8()))return M6().wl_1.r(r);if(n.equals(ji()))return M6().xl_1.r(r);if(n.equals(xi()))return M6().vl_1.r(r);if(n.equals(y4()))return!0;var t=z2().rt(n);return t!=null?t.r(r):!this.cl_1.r(E(n,r))},s(fn).st=function(n){var r;switch(n.y1_1){case 0:for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(n2())||a.i(i)}r=a;break;case 1:for(var l=this.wk_1,u=V(),v=l.j();v.k();){var f=v.l();f.jh_1&&u.i(f)}r=u;break;case 2:for(var _=this.wk_1,h=V(),c=_.j();c.k();){var d=c.l();d.hh_1.equals(E0())&&h.i(d)}r=h;break;case 3:r=this.wk_1;break;case 4:for(var g=this.wk_1,k=V(),p=g.j();p.k();){var m=p.l();m.kh_1&&k.i(m)}r=k;break;case 5:for(var y=this.wk_1,b=V(),I=y.j();I.k();){var B=I.l();B.lh_1&&!B.hh_1.equals(n2())&&b.i(B)}r=b;break;case 6:for(var C=this.wk_1,A=V(),q=C.j();q.k();){var x=q.l();x.mh_1&&A.i(x)}r=A;break;case 7:for(var j=this.wk_1,R=V(),L=j.j();L.k();){var T=L.l();T.nh_1&&R.i(T)}r=R;break;case 8:for(var O=this.wk_1,M=V(),N=O.j();N.k();){var G=N.l();G.hh_1.equals(n2())||M.i(G)}r=M;break;default:yn();break}return r},s(fn).ao=function(n,r){return n.rj_1?E0():!this.jn(n,r.eh_1)||r.hh_1.equals(n2())||r.hh_1.equals(T0())&&w(n.mj_1,n.nj_1)>=4?n2():r.hh_1},s(fn).bo=function(n,r){if(n.rj_1)return n.sj_1;var t=r.hh_1.equals(n2())&&w(n.mj_1,n.nj_1)>=2?1.35:1;return D6(n.sj_1*r.ih_1*t,.04)},s(fn).co=function(n,r){if(n.rj_1)return n.tj_1;var t=r.hh_1.equals(n2())&&w(n.mj_1,n.nj_1)>=2?1.45:1;return D6(n.tj_1*r.ih_1*t,.02)},s(fn).gp=function(n,r){for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(E0())&&W().jn(r,i.eh_1)&&a.i(i)}var l=a,u;n:{var v=l.j();if(!v.k()){u=null;break n}var f=v.l();if(!v.k()){u=f;break n}var _=f,h=W().tn(n,_);do{var c=v.l(),d=W().tn(n,c);g4(h,d)>0&&(f=c,h=d)}while(v.k());u=f}var g=u;return g??this.al_1},s(fn).tn=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},s(fn).sn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,l=t-a.th_1,u=e*e+i*i+l*l;return Math.sqrt(u)};var Bi;function W(){return Bi==null&&new fn,Bi}function L3(n,r,t){var a=n/255,e=r/255,i=t/255,l;if(a>.04045){var u=(a+.055)/1.055;l=Math.pow(u,2.4)}else l=a/12.92;a=l;var v;if(e>.04045){var f=(e+.055)/1.055;v=Math.pow(f,2.4)}else v=e/12.92;e=v;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,d=(a*.2126729+e*.7151522+i*.072175)/1,g=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=Ii(c),p=Ii(d),m=Ii(g),y=116*p-16,b=500*(k-p),I=200*(p-m);return new Float32Array([y,b,I])}function Ii(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function E0(){return Fa(),Cv}function T0(){return Fa(),Av}function n2(){return Fa(),xv}function Mt(){return Mn(),Pv}function Vk(){return Mn(),Mv}function np(){return Mn(),jv}function j8(){return Mn(),Sv}function rp(){return Mn(),Rv}function tp(){return Mn(),Tv}function ap(){return Mn(),Lv}function ep(){return Mn(),Fv}function ro(){return Mn(),Ov}function S8(){return W1(),Nv}function jt(){return W1(),zv}function St(){return W1(),Gv}function R8(){return W1(),Wv}function t3(){return W1(),Uv}function Ci(){return W1(),Xv}function T8(){return W1(),Hv}function F3(){return W1(),Kv}function L8(){return W1(),Jv}function Ai(){return W1(),$v}function Rt(){return W1(),Yv}function F8(){return W1(),Qv}function xi(){return W1(),Zv}function O8(){return W1(),Vv}function D8(){return W1(),nf}function E6(){return W1(),rf}function to(){return W1(),tf}function ao(){return W1(),af}function qi(){return W1(),ef}function N8(){return W1(),lf}function eo(){return W1(),uf}function io(){return W1(),sf}function Pi(){return W1(),vf}function lo(){return W1(),ff}function uo(){return W1(),of}function so(){return W1(),_f}function Mi(){return W1(),hf}function z8(){return W1(),cf}function vo(){return W1(),df}function fo(){return W1(),wf}function oo(){return W1(),gf}function _o(){return W1(),kf}function ho(){return W1(),pf}function za(){return W1(),mf}function y4(){return W1(),yf}function ji(){return W1(),bf}function co(){return W1(),Ef}function G8(){return W1(),Bf}function wo(){return W1(),If}function go(){return W1(),Cf}function ko(){return W1(),Af}function po(){return W1(),xf}function mo(){return W1(),qf}function yo(){return W1(),Pf}function bo(){return W1(),Mf}function ip(){return W1(),jf}function W8(){return W1(),Sf}function Si(){return W1(),Rf}function Eo(){return W1(),Tf}function Bo(){return W1(),Lf}function Io(){return W1(),Ff}function O3(){return Pt(),Df}function Ri(){return Pt(),Nf}function cr(){return Pt(),zf}function R2(){return Pt(),Gf}function jn(){return b6(),Uf}function a3(){return b6(),Xf}function Ti(){return b6(),Hf}function Ga(){return b6(),Kf}function Co(){return b6(),Jf}function Li(){return Na(),Zf}function U8(){return Na(),Vf}function X8(){return Na(),no}function Ao(){Fi=this,this.tt_1=f0([new n4("16\xD716",16,16,"Mini"),new n4("24\xD724",24,24,"Compact"),new n4("32\xD732",32,32,"Standard"),new n4("48\xD748",48,48,"Art Wall"),new n4("32\xD748",32,48,"Portrait"),new n4("48\xD732",48,32,"Wide"),new n4("64\xD764",64,64,"Gallery"),new n4("96\xD796",96,96,"Grand"),new n4("128\xD7128",128,128,"Huge"),new n4("256\xD7256",256,256,"Wall"),new n4("512\xD7512",512,512,"Giant"),new n4("1024\xD71024",1024,1024,"Max")])}var Fi;function xo(){return Fi==null&&new Ao,Fi}function n4(n,r,t,a){xo(),this.ut_1=n,this.vt_1=r,this.wt_1=t,this.xt_1=a}s(n4).toString=function(){return"SizePreset(label="+this.ut_1+", widthStuds="+this.vt_1+", heightStuds="+this.wt_1+", tag="+this.xt_1+")"},s(n4).hashCode=function(){var n=a2(this.ut_1);return n=w(n,31)+this.vt_1|0,n=w(n,31)+this.wt_1|0,n=w(n,31)+a2(this.xt_1)|0,n},s(n4).equals=function(n){return this===n?!0:!(!(n instanceof n4)||this.ut_1!==n.ut_1||this.vt_1!==n.vt_1||this.wt_1!==n.wt_1||this.xt_1!==n.xt_1)};function R4(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?O3():a,e=e===o?jn():e,i=i===o?Mt():i,l=l===o?xn():l,u=u===o?Aa():u,v=v===o?8:v,f=f===o?!0:f,_=_===o?U8():_,h=h===o?!0:h,c=c===o?0:c,d=d===o?1.08:d,g=g===o?1.12:g,k=k===o?hn().yt_1:k,this.uj_1=n,this.vj_1=r,this.wj_1=t,this.xj_1=a,this.yj_1=e,this.zj_1=i,this.ak_1=l,this.bk_1=u,this.ck_1=v,this.dk_1=f,this.ek_1=_,this.fk_1=h,this.gk_1=c,this.hk_1=d,this.ik_1=g,this.jk_1=k}s(R4).eu=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){return new R4(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k)},s(R4).im=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p){return n=n===o?this.uj_1:n,r=r===o?this.vj_1:r,t=t===o?this.wj_1:t,a=a===o?this.xj_1:a,e=e===o?this.yj_1:e,i=i===o?this.zj_1:i,l=l===o?this.ak_1:l,u=u===o?this.bk_1:u,v=v===o?this.ck_1:v,f=f===o?this.dk_1:f,_=_===o?this.ek_1:_,h=h===o?this.fk_1:h,c=c===o?this.gk_1:c,d=d===o?this.hk_1:d,g=g===o?this.ik_1:g,k=k===o?this.jk_1:k,p===o?this.eu(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k):p.eu.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k)},s(R4).toString=function(){return"MosaicConfig(widthStuds="+this.uj_1+", heightStuds="+this.vj_1+", lockAspectRatio="+this.wj_1+", buildStyle="+this.xj_1.toString()+", backingSystem="+this.yj_1.toString()+", palettePreset="+this.zj_1.toString()+", disabledColorIds="+t1(this.ak_1)+", forcedColorSwaps="+t1(this.bk_1)+", colorTolerance="+this.ck_1+", ditheringEnabled="+this.dk_1+", rarityPreference="+this.ek_1.toString()+", enforceLegalConnections="+this.fk_1+", brightness="+this.gk_1+", contrast="+this.hk_1+", saturation="+this.ik_1+", extras="+this.jk_1.toString()+")"},s(R4).hashCode=function(){var n=this.uj_1;return n=w(n,31)+this.vj_1|0,n=w(n,31)+b2(this.wj_1)|0,n=w(n,31)+this.xj_1.hashCode()|0,n=w(n,31)+this.yj_1.hashCode()|0,n=w(n,31)+this.zj_1.hashCode()|0,n=w(n,31)+P1(this.ak_1)|0,n=w(n,31)+P1(this.bk_1)|0,n=w(n,31)+W0(this.ck_1)|0,n=w(n,31)+b2(this.dk_1)|0,n=w(n,31)+this.ek_1.hashCode()|0,n=w(n,31)+b2(this.fk_1)|0,n=w(n,31)+W0(this.gk_1)|0,n=w(n,31)+W0(this.hk_1)|0,n=w(n,31)+W0(this.ik_1)|0,n=w(n,31)+this.jk_1.hashCode()|0,n},s(R4).equals=function(n){return this===n?!0:!(!(n instanceof R4)||this.uj_1!==n.uj_1||this.vj_1!==n.vj_1||this.wj_1!==n.wj_1||!this.xj_1.equals(n.xj_1)||!this.yj_1.equals(n.yj_1)||!this.zj_1.equals(n.zj_1)||!u1(this.ak_1,n.ak_1)||!u1(this.bk_1,n.bk_1)||!u1(this.ck_1,n.ck_1)||this.dk_1!==n.dk_1||!this.ek_1.equals(n.ek_1)||this.fk_1!==n.fk_1||!u1(this.gk_1,n.gk_1)||!u1(this.hk_1,n.hk_1)||!u1(this.ik_1,n.ik_1)||!this.jk_1.equals(n.jk_1))};function T4(n,r,t,a,e,i,l,u,v,f,_,h,c,d){this.eo_1=n,this.fo_1=r,this.go_1=t,this.ho_1=a,this.io_1=e,this.jo_1=i,this.ko_1=l,this.lo_1=u,this.mo_1=v,this.no_1=f,this.oo_1=_,this.po_1=h,this.qo_1=c,this.ro_1=d}s(T4).toString=function(){return"PlacedPiece(id="+this.eo_1+", part="+this.fo_1.toString()+", color="+this.go_1.toString()+", x="+this.ho_1+", y="+this.io_1+", width="+this.jo_1+", height="+this.ko_1+", layer="+this.lo_1+", moduleCol="+this.mo_1+", moduleRow="+this.no_1+", rarityTier="+this.oo_1.toString()+", isColorLegal="+this.po_1+", pabUnitPrice="+this.qo_1+", blUnitPrice="+this.ro_1+")"},s(T4).hashCode=function(){var n=this.eo_1;return n=w(n,31)+this.fo_1.hashCode()|0,n=w(n,31)+this.go_1.hashCode()|0,n=w(n,31)+this.ho_1|0,n=w(n,31)+this.io_1|0,n=w(n,31)+this.jo_1|0,n=w(n,31)+this.ko_1|0,n=w(n,31)+this.lo_1|0,n=w(n,31)+this.mo_1|0,n=w(n,31)+this.no_1|0,n=w(n,31)+this.oo_1.hashCode()|0,n=w(n,31)+b2(this.po_1)|0,n=w(n,31)+W0(this.qo_1)|0,n=w(n,31)+W0(this.ro_1)|0,n},s(T4).equals=function(n){return this===n?!0:!(!(n instanceof T4)||this.eo_1!==n.eo_1||!this.fo_1.equals(n.fo_1)||!this.go_1.equals(n.go_1)||this.ho_1!==n.ho_1||this.io_1!==n.io_1||this.jo_1!==n.jo_1||this.ko_1!==n.ko_1||this.lo_1!==n.lo_1||this.mo_1!==n.mo_1||this.no_1!==n.no_1||!this.oo_1.equals(n.oo_1)||this.po_1!==n.po_1||!u1(this.qo_1,n.qo_1)||!u1(this.ro_1,n.ro_1))};function Sn(n,r,t,a){a=a===o?E6():a,this.fu_1=n,this.gu_1=r,this.hu_1=t,this.iu_1=a}s(Sn).toString=function(){return"TechnicPinConnection(xStud="+this.fu_1+", yStud="+this.gu_1+", isHorizontalSeam="+this.hu_1+", part="+this.iu_1.toString()+")"},s(Sn).hashCode=function(){var n=W0(this.fu_1);return n=w(n,31)+W0(this.gu_1)|0,n=w(n,31)+b2(this.hu_1)|0,n=w(n,31)+this.iu_1.hashCode()|0,n},s(Sn).equals=function(n){return this===n?!0:!(!(n instanceof Sn)||!u1(this.fu_1,n.fu_1)||!u1(this.gu_1,n.gu_1)||this.hu_1!==n.hu_1||!this.iu_1.equals(n.iu_1))};var qo;function Oi(){if(qo)return F;qo=!0,Po=new H8("PASS",0),Mo=new H8("WARNING",1),jo=new H8("ERROR",2)}var Po,Mo,jo;function H8(n,r){K1.call(this,n,r)}var So;function Tt(){if(So)return F;So=!0,Ro=new dr("FOUNDATION",0,"Foundation & Support"),To=new dr("TECHNIC_JOINTS",1,"Technic Pin Joints"),Lo=new dr("SEAM_STAGGER",2,"Seam Interlocking"),Fo=new dr("COLLISION_TOLERANCE",3,"Geometry & Stress"),Oo=new dr("COLOR_LEGALITY",4,"Official Mold & Color"),Do=new dr("RARITY_COST",5,"Rarity & Cost Impact")}var Ro,To,Lo,Fo,Oo,Do;function dr(n,r,t){K1.call(this,n,r),this.lu_1=t}function b4(n,r,t,a,e,i,l,u,v,f,_){i=i===o?0:i,l=l===o?!1:l,u=u===o?null:u,v=v===o?null:v,f=f===o?null:f,_=_===o?0:_,this.jp_1=n,this.kp_1=r,this.lp_1=t,this.mp_1=a,this.np_1=e,this.op_1=i,this.pp_1=l,this.qp_1=u,this.rp_1=v,this.sp_1=f,this.tp_1=_}s(b4).toString=function(){return"ValidationIssue(id="+this.jp_1+", severity="+this.kp_1.toString()+", category="+this.lp_1.toString()+", title="+this.mp_1+", detail="+this.np_1+", affectedCount="+this.op_1+", canAutoFix="+this.pp_1+", suggestedFixLabel="+this.qp_1+", sourceColorId="+this.rp_1+", suggestedColorId="+this.sp_1+", estimatedSavingsUsd="+this.tp_1+")"},s(b4).hashCode=function(){var n=a2(this.jp_1);return n=w(n,31)+this.kp_1.hashCode()|0,n=w(n,31)+this.lp_1.hashCode()|0,n=w(n,31)+a2(this.mp_1)|0,n=w(n,31)+a2(this.np_1)|0,n=w(n,31)+this.op_1|0,n=w(n,31)+b2(this.pp_1)|0,n=w(n,31)+(this.qp_1==null?0:a2(this.qp_1))|0,n=w(n,31)+(this.rp_1==null?0:this.rp_1)|0,n=w(n,31)+(this.sp_1==null?0:this.sp_1)|0,n=w(n,31)+W0(this.tp_1)|0,n},s(b4).equals=function(n){return this===n?!0:!(!(n instanceof b4)||this.jp_1!==n.jp_1||!this.kp_1.equals(n.kp_1)||!this.lp_1.equals(n.lp_1)||this.mp_1!==n.mp_1||this.np_1!==n.np_1||this.op_1!==n.op_1||this.pp_1!==n.pp_1||this.qp_1!=n.qp_1||this.rp_1!=n.rp_1||this.sp_1!=n.sp_1||!u1(this.tp_1,n.tp_1))};function Lt(n,r,t,a,e,i,l,u,v){this.es_1=n,this.fs_1=r,this.gs_1=t,this.hs_1=a,this.is_1=e,this.js_1=i,this.ks_1=l,this.ls_1=u,this.ms_1=v}s(Lt).toString=function(){return"ValidationReport(isFullyLegal="+this.es_1+", scorePercent="+this.fs_1+", checks="+t1(this.gs_1)+", rarePieceCount="+this.hs_1+", illegalPieceCount="+this.is_1+", weakSeamCount="+this.js_1+", technicPinCount="+this.ks_1+", moduleCols="+this.ls_1+", moduleRows="+this.ms_1+")"},s(Lt).hashCode=function(){var n=b2(this.es_1);return n=w(n,31)+this.fs_1|0,n=w(n,31)+P1(this.gs_1)|0,n=w(n,31)+this.hs_1|0,n=w(n,31)+this.is_1|0,n=w(n,31)+this.js_1|0,n=w(n,31)+this.ks_1|0,n=w(n,31)+this.ls_1|0,n=w(n,31)+this.ms_1|0,n},s(Lt).equals=function(n){return this===n?!0:!(!(n instanceof Lt)||this.es_1!==n.es_1||this.fs_1!==n.fs_1||!u1(this.gs_1,n.gs_1)||this.hs_1!==n.hs_1||this.is_1!==n.is_1||this.js_1!==n.js_1||this.ks_1!==n.ks_1||this.ls_1!==n.ls_1||this.ms_1!==n.ms_1)};function on(n,r,t,a,e,i,l,u,v,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=l,this.wg_1=u,this.xg_1=v,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}s(on).qr=function(){return this.pg_1.jj_1+"_"+this.qg_1.eh_1},s(on).mu=function(n,r,t,a,e,i,l,u,v,f,_,h,c){return new on(n,r,t,a,e,i,l,u,v,f,_,h,c)},s(on).nu=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,l=l===o?this.vg_1:l,u=u===o?this.wg_1:u,v=v===o?this.xg_1:v,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,d===o?this.mu(n,r,t,a,e,i,l,u,v,f,_,h,c):d.mu.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c)},s(on).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+Z2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},s(on).hashCode=function(){var n=this.pg_1.hashCode();return n=w(n,31)+this.qg_1.hashCode()|0,n=w(n,31)+this.rg_1|0,n=w(n,31)+this.sg_1.hashCode()|0,n=w(n,31)+b2(this.tg_1)|0,n=w(n,31)+W0(this.ug_1)|0,n=w(n,31)+W0(this.vg_1)|0,n=w(n,31)+W0(this.wg_1)|0,n=w(n,31)+W0(this.xg_1)|0,n=w(n,31)+this.yg_1|0,n=w(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=w(n,31)+W0(this.ah_1)|0,n=w(n,31)+this.bh_1|0,n},s(on).equals=function(n){return this===n?!0:!(!(n instanceof on)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!u1(this.ug_1,n.ug_1)||!u1(this.vg_1,n.vg_1)||!u1(this.wg_1,n.wg_1)||!u1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!u1(this.zg_1,n.zg_1)||!u1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function D3(n,r,t,a){this.ou_1=n,this.pu_1=r,this.qu_1=t,this.ru_1=a}s(D3).toString=function(){return"StepFocusRegion(startX="+this.ou_1+", startY="+this.pu_1+", width="+this.qu_1+", height="+this.ru_1+")"},s(D3).hashCode=function(){var n=this.ou_1;return n=w(n,31)+this.pu_1|0,n=w(n,31)+this.qu_1|0,n=w(n,31)+this.ru_1|0,n},s(D3).equals=function(n){return this===n?!0:!(!(n instanceof D3)||this.ou_1!==n.ou_1||this.pu_1!==n.pu_1||this.qu_1!==n.qu_1||this.ru_1!==n.ru_1)};function lp(n){return function(r){return r.q1()<n.tu_1}}function up(n){return n.p1()}function Ft(n,r){rr.call(this),this.su_1=n,this.tu_1=r}s(Ft).o=function(){return this.tu_1},s(Ft).uu=function(n){var r=this.su_1.t1(n);return(r??2147483647)<this.tu_1},s(Ft).r=function(n){return n!=null&&typeof n=="number"?this.uu(n!=null&&typeof n=="number"?n:o1()):!1},s(Ft).j=function(){var n=hl(this.su_1.w1()),r=ic(n,lp(this));return cl(r,up).j()};function _n(n,r,t,a,e,i,l,u,v,f){this.vp_1=n,this.wp_1=r,this.xp_1=t,this.yp_1=a,this.zp_1=e,this.aq_1=i,this.bq_1=l,this.cq_1=u,this.dq_1=v,this.eq_1=f}s(_n).vu=function(n,r,t,a,e,i,l,u,v,f){return new _n(n,r,t,a,e,i,l,u,v,f)},s(_n).fq=function(n,r,t,a,e,i,l,u,v,f,_){return n=n===o?this.vp_1:n,r=r===o?this.wp_1:r,t=t===o?this.xp_1:t,a=a===o?this.yp_1:a,e=e===o?this.zp_1:e,i=i===o?this.aq_1:i,l=l===o?this.bq_1:l,u=u===o?this.cq_1:u,v=v===o?this.dq_1:v,f=f===o?this.eq_1:f,_===o?this.vu(n,r,t,a,e,i,l,u,v,f):_.vu.call(this,n,r,t,a,e,i,l,u,v,f)},s(_n).toString=function(){return"BuildStep(stepNumber="+this.vp_1+", title="+this.wp_1+", subtitle="+this.xp_1+", panelTag="+this.yp_1+", isStructuralStep="+this.zp_1+", newPieces="+t1(this.aq_1)+", newPins="+t1(this.bq_1)+", stepParts="+t1(this.cq_1)+", previousPieceIds="+t1(this.dq_1)+", focusRegion="+this.eq_1.toString()+")"},s(_n).hashCode=function(){var n=this.vp_1;return n=w(n,31)+a2(this.wp_1)|0,n=w(n,31)+a2(this.xp_1)|0,n=w(n,31)+a2(this.yp_1)|0,n=w(n,31)+b2(this.zp_1)|0,n=w(n,31)+P1(this.aq_1)|0,n=w(n,31)+P1(this.bq_1)|0,n=w(n,31)+P1(this.cq_1)|0,n=w(n,31)+P1(this.dq_1)|0,n=w(n,31)+this.eq_1.hashCode()|0,n},s(_n).equals=function(n){return this===n?!0:!(!(n instanceof _n)||this.vp_1!==n.vp_1||this.wp_1!==n.wp_1||this.xp_1!==n.xp_1||this.yp_1!==n.yp_1||this.zp_1!==n.zp_1||!u1(this.aq_1,n.aq_1)||!u1(this.bq_1,n.bq_1)||!u1(this.cq_1,n.cq_1)||!u1(this.dq_1,n.dq_1)||!this.eq_1.equals(n.eq_1))};function Ot(n,r,t,a,e,i,l,u,v,f,_,h){this.kk_1=n,this.lk_1=r,this.mk_1=t,this.nk_1=a,this.ok_1=e,this.pk_1=i,this.qk_1=l,this.rk_1=u,this.sk_1=v,this.tk_1=f,this.uk_1=_,this.vk_1=h}s(Ot).toString=function(){return"PricingSummary(pabTotalUsd="+this.kk_1+", blTotalUsd="+this.lk_1+", surfaceElementsPabUsd="+this.mk_1+", structuralBackingPabUsd="+this.nk_1+", rarePremiumPabUsd="+this.ok_1+", multiPlateSavingsUsd="+this.pk_1+", costPerStudPabUsd="+this.qk_1+", totalPieces="+this.rk_1+", uniqueLots="+this.sk_1+", commonPercent="+this.tk_1+", uncommonPercent="+this.uk_1+", rarePercent="+this.vk_1+")"},s(Ot).hashCode=function(){var n=W0(this.kk_1);return n=w(n,31)+W0(this.lk_1)|0,n=w(n,31)+W0(this.mk_1)|0,n=w(n,31)+W0(this.nk_1)|0,n=w(n,31)+W0(this.ok_1)|0,n=w(n,31)+W0(this.pk_1)|0,n=w(n,31)+W0(this.qk_1)|0,n=w(n,31)+this.rk_1|0,n=w(n,31)+this.sk_1|0,n=w(n,31)+this.tk_1|0,n=w(n,31)+this.uk_1|0,n=w(n,31)+this.vk_1|0,n},s(Ot).equals=function(n){return this===n?!0:!(!(n instanceof Ot)||!u1(this.kk_1,n.kk_1)||!u1(this.lk_1,n.lk_1)||!u1(this.mk_1,n.mk_1)||!u1(this.nk_1,n.nk_1)||!u1(this.ok_1,n.ok_1)||!u1(this.pk_1,n.pk_1)||!u1(this.qk_1,n.qk_1)||this.rk_1!==n.rk_1||this.sk_1!==n.sk_1||this.tk_1!==n.tk_1||this.uk_1!==n.uk_1||this.vk_1!==n.vk_1)};function N3(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m){c=c===o?null:c,d=d===o?null:d,g=g===o?null:g,k=k===o?null:k,p=p===o?0:p,m=m===o?o0():m,this.li_1=n,this.mi_1=r,this.ni_1=t,this.oi_1=a,this.pi_1=e,this.qi_1=i,this.ri_1=l,this.si_1=u,this.ti_1=v,this.ui_1=f,this.vi_1=_,this.wi_1=h,this.xi_1=c,this.yi_1=d,this.zi_1=g,this.aj_1=k,this.bj_1=p,this.cj_1=m}s(N3).wu=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m){return new N3(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m)},s(N3).xu=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m,y){return n=n===o?this.li_1:n,r=r===o?this.mi_1:r,t=t===o?this.ni_1:t,a=a===o?this.oi_1:a,e=e===o?this.pi_1:e,i=i===o?this.qi_1:i,l=l===o?this.ri_1:l,u=u===o?this.si_1:u,v=v===o?this.ti_1:v,f=f===o?this.ui_1:f,_=_===o?this.vi_1:_,h=h===o?this.wi_1:h,c=c===o?this.xi_1:c,d=d===o?this.yi_1:d,g=g===o?this.zi_1:g,k=k===o?this.aj_1:k,p=p===o?this.bj_1:p,m=m===o?this.cj_1:m,y===o?this.wu(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m):y.wu.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k,p,m)},s(N3).toString=function(){return"MosaicResult(config="+this.li_1.toString()+", widthStuds="+this.mi_1+", heightStuds="+this.ni_1+", studColorIds="+t1(this.oi_1)+", pieces="+t1(this.pi_1)+", backingPieces="+t1(this.qi_1)+", technicPins="+t1(this.ri_1)+", validationReport="+this.si_1.toString()+", buildSteps="+t1(this.ti_1)+", bomLines="+t1(this.ui_1)+", pricing="+this.vi_1.toString()+", colorNumberMap="+t1(this.wi_1)+", setReport="+Z2(this.xi_1)+", emptyStuds="+t1(this.yi_1)+", plateColorId="+this.zi_1+", plateStuds="+t1(this.aj_1)+", plateSkipped="+this.bj_1+", framePieces="+t1(this.cj_1)+")"},s(N3).hashCode=function(){var n=this.li_1.hashCode();return n=w(n,31)+this.mi_1|0,n=w(n,31)+this.ni_1|0,n=w(n,31)+P1(this.oi_1)|0,n=w(n,31)+P1(this.pi_1)|0,n=w(n,31)+P1(this.qi_1)|0,n=w(n,31)+P1(this.ri_1)|0,n=w(n,31)+this.si_1.hashCode()|0,n=w(n,31)+P1(this.ti_1)|0,n=w(n,31)+P1(this.ui_1)|0,n=w(n,31)+this.vi_1.hashCode()|0,n=w(n,31)+P1(this.wi_1)|0,n=w(n,31)+(this.xi_1==null?0:P1(this.xi_1))|0,n=w(n,31)+(this.yi_1==null?0:P1(this.yi_1))|0,n=w(n,31)+(this.zi_1==null?0:this.zi_1)|0,n=w(n,31)+(this.aj_1==null?0:P1(this.aj_1))|0,n=w(n,31)+this.bj_1|0,n=w(n,31)+P1(this.cj_1)|0,n},s(N3).equals=function(n){return this===n?!0:!(!(n instanceof N3)||!this.li_1.equals(n.li_1)||this.mi_1!==n.mi_1||this.ni_1!==n.ni_1||!u1(this.oi_1,n.oi_1)||!u1(this.pi_1,n.pi_1)||!u1(this.qi_1,n.qi_1)||!u1(this.ri_1,n.ri_1)||!this.si_1.equals(n.si_1)||!u1(this.ti_1,n.ti_1)||!u1(this.ui_1,n.ui_1)||!this.vi_1.equals(n.vi_1)||!u1(this.wi_1,n.wi_1)||!u1(this.xi_1,n.xi_1)||!u1(this.yi_1,n.yi_1)||this.zi_1!=n.zi_1||!u1(this.aj_1,n.aj_1)||this.bj_1!==n.bj_1||!u1(this.cj_1,n.cj_1))};var No;function Wa(){if(No)return F;No=!0,zo=new K8("NEW",0,"N","New","New"),Go=new K8("USED",1,"U","Used","Used"),Wo=new K8("MIXED",2,"X","Mixed (new or used)","Any")}var zo,Go,Wo;function sp(){return Wa(),[Dt(),Ko(),Jo()]}function Uo(){return Wa(),Di==null&&(Di=S4(sp())),Di}var Di;function K8(n,r,t,a,e){K1.call(this,n,r),this.wh_1=t,this.xh_1=a,this.yh_1=e}function z3(){return Oi(),Po}function Ua(){return Oi(),Mo}function J8(){return Oi(),jo}function vp(){return Tt(),Ro}function Ni(){return Tt(),To}function Xo(){return Tt(),Lo}function fp(){return Tt(),Fo}function op(){return Tt(),Oo}function Ho(){return Tt(),Do}function Dt(){return Wa(),zo}function Ko(){return Wa(),Go}function Jo(){return Wa(),Wo}function zi(n,r){if((n.zu_1+r|0)<=n.yu_1.length)return F;for(var t=w(n.yu_1.length,2);t<(n.zu_1+r|0);)t=w(t,2);n.yu_1=$7(n.yu_1,t)}function N2(n){n=n===o?4096:n,this.yu_1=new Int8Array(h0(n,16)),this.zu_1=0}s(N2).av=function(n){zi(this,1);var r=this.yu_1,t=this.zu_1;this.zu_1=t+1|0,r[t]=u4(n)},s(N2).bv=function(n){this.av(n),this.av(n>>>8|0)},s(N2).cv=function(n){this.bv(n),this.bv(n>>>16|0)},s(N2).dv=function(n){this.av(n>>>24|0),this.av(n>>>16|0),this.av(n>>>8|0),this.av(n)},s(N2).ev=function(n,r,t){zi(this,t-r|0);var a=this.yu_1,e=this.zu_1,i=n;i2(i,a,e,r,t),this.zu_1=this.zu_1+(t-r|0)|0},s(N2).fv=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.ev(n,r,t),e=F):e=a.ev.call(this,n,r,t),e},s(N2).gv=function(n){zi(this,n.length);for(var r=0,t=n.length;r<t;){var a=C1(n,r);r=r+1|0;var e=this.yu_1,i=this.zu_1;this.zu_1=i+1|0;var l=j2(a);e[i]=u4(l)}},s(N2).hv=function(){return $7(this.yu_1,this.zu_1)};function Xa(){Gi=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var l=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.iv_1=t}s(Xa).jv=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.iv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},s(Xa).kv=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.jv(n,r,t):a.jv.call(this,n,r,t)},s(Xa).lv=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,l=Math.min(e,i);a<l;){var u=r,v=a;a=v+1|0,r=u+(n[v]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var Gi;function Wi(){return Gi==null&&new Xa,Gi}function Nt(n){this.mv_1=n,this.nv_1=0,this.ov_1=0}s(Nt).pv=function(n,r){for(this.nv_1=this.nv_1|n<<this.ov_1,this.ov_1=this.ov_1+r|0;this.ov_1>=8;)this.mv_1.av(this.nv_1),this.nv_1=this.nv_1>>>8|0,this.ov_1=this.ov_1-8|0},s(Nt).qv=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.pv(t,r)},s(Nt).rv=function(n){var r;return n<144?(this.qv(48+n|0,8),r=F):n<256?(this.qv((400+n|0)-144|0,9),r=F):n<280?(this.qv(n-256|0,7),r=F):(this.qv((192+n|0)-280|0,8),r=F),r},s(Nt).sv=function(){this.ov_1>0&&(this.mv_1.av(this.nv_1),this.nv_1=0,this.ov_1=0)};function _p(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.vv_1[e]<=r?t=e:a=e-1|0}return t}function $o(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function Yo(n,r,t,a){if((a+2|0)>=n.length)return F;var e=$o(n,a);r[a&32767]=t[e],t[e]=a}function $8(){Ui=this;var n=this;n.tv_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.uv_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.vv_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.wv_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),l=wr().tv_1.length-1|0;if(0<=l)do{var u=l;l=l+-1|0;var v;if(u===28)v=258;else{var f=(wr().tv_1[u]+(1<<wr().uv_1[u])|0)-1|0;v=Math.min(258,f)}var _=v,h=wr().tv_1[u];if(h<=_)do{var c=h;h=h+1|0,i[c]=u}while(c!==_)}while(0<=l);i[258]=28,e.xv_1=i}s($8).yv=function(n){var r=new N2((n.length/3|0)+64|0),t=new Nt(r);t.pv(1,1),t.pv(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,l=new Int32Array(32768),u=0;u<n.length;){var v=0,f=0;if((u+2|0)<n.length){var _=i[$o(n,u)],h=24,c=n.length-u|0,d=Math.min(258,c);n:for(;;){var g;if(_>=0&&(u-_|0)<=32768){var k=h;h=k-1|0,g=k>0}else g=!1;if(!g)break n;if(v===0||n[_+v|0]===n[u+v|0]){for(var p=0;p<d&&n[_+p|0]===n[u+p|0];)p=p+1|0;if(p>v&&(v=p,f=u-_|0,p===d))break n}var m=l[_&32767];if(m>=_)break n;_=m}}if(v>=3){var y=this.xv_1[v];t.rv(257+y|0),this.uv_1[y]>0&&t.pv(v-this.tv_1[y]|0,this.uv_1[y]);var b=_p(this,f);t.qv(b,5),this.wv_1[b]>0&&t.pv(f-this.vv_1[b]|0,this.wv_1[b]);for(var I=v>64?8:1,B=0;B<v;)Yo(n,l,i,u+B|0),B=B+I|0;u=u+v|0}else t.rv(n[u]&255),Yo(n,l,i,u),u=u+1|0}return t.rv(256),t.sv(),r.hv()},s($8).zv=function(n){var r=new N2((n.length/3|0)+64|0);return r.av(120),r.av(1),r.fv(this.yv(n)),r.dv(Wi().lv(n)),r.hv()};var Ui;function wr(){return Ui==null&&new $8,Ui}function Y8(){}s(Y8).aw=function(n){var r,t,a,e;if(I1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var l=0;l<I1(n);){var u=O2(n,l);l=l+1|0;var v,f,_,h;if(Aw(u)?h=j2(u)<128:h=!1,h?_=!0:_=u===46,_?f=!0:f=u===95,f?v=!0:v=u===45,!v){i=!1;break n}}i=!0}r=i}else r=!1;return r},s(Y8).bw=function(n){for(var r=M1(O1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.i(e)}if(a6(r).o()!==n.o()){var i="Duplicate ZIP entry";throw m1(t1(i))}for(var l=new N2(65536),u=new N2(1024),v=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.aw(h)){var d="Unsafe ZIP entry name";throw m1(t1(d))}var g=wr().yv(c),k=Wi().kv(c),p=l.zu_1;l.cv(67324752),l.bv(20),l.bv(0),l.bv(8),l.bv(0),l.bv(v),l.cv(k),l.cv(g.length),l.cv(c.length),l.bv(h.length),l.bv(0),l.gv(h),l.fv(g),u.cv(33639248),u.bv(45),u.bv(20),u.bv(0),u.bv(8),u.bv(0),u.bv(v),u.cv(k),u.cv(g.length),u.cv(c.length),u.bv(h.length),u.bv(0),u.bv(0),u.bv(0),u.bv(0),u.cv(0),u.cv(p),u.gv(h)}var m=l.zu_1,y=u.hv();return l.fv(y),l.cv(101010256),l.bv(0),l.bv(0),l.bv(n.o()),l.bv(n.o()),l.cv(y.length),l.cv(m),l.bv(0),l.hv()};var Xi;function nI(){return Xi}function Q8(n,r,t){var a=new N2(t.length+4|0);a.gv(r),a.fv(t);var e=a.hv();n.dv(t.length),n.fv(e),n.dv(Wi().kv(e))}function Hi(){}s(Hi).cw=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===w(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var l="Failed requirement.";throw m1(t1(l))}var u=new Int8Array(w(n+1|0,r)),v=0;if(v<r)do{var f=v;v=v+1|0;var _=w(f,n+1|0)+1|0,h=w(f,n),c=w(f+1|0,n),d=a;i2(d,u,_,h,c)}while(v<r);for(var g=new N2((u.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var y=k[p];p=p+1|0,g.av(y)}var b=new N2(13);b.dv(n),b.dv(r),b.av(8),b.av(3),b.av(0),b.av(0),b.av(0),Q8(g,"IHDR",b.hv());for(var I=new N2(w(t.length,3)),B=0,C=t.length;B<C;){var A=t[B];B=B+1|0,I.av(A>>>16|0),I.av(A>>>8|0),I.av(A)}return Q8(g,"PLTE",I.hv()),Q8(g,"IDAT",wr().zv(u)),Q8(g,"IEND",new Int8Array(0)),g.hv()};var Ki;function rI(){return Ki}var Qo;function Z8(){if(Qo)return F;Qo=!0,Zo=new $i("BORDER",0,"Border","B"),Vo=new $i("REDUCE",1,"Reduce image","R")}var Zo,Vo;function hp(){return Z8(),[i5(),Ka()]}function cp(){return Z8(),Ji==null&&(Ji=S4(hp())),Ji}var Ji;function $i(n,r,t,a){K1.call(this,n,r),this.fw_1=t,this.gw_1=a}var n_;function V8(){if(n_)return F;n_=!0,r_=new Qi("FIT",0,"Fit whole image","F"),t_=new Qi("CROP",1,"Crop to fill","C")}var r_,t_;function dp(){return V8(),[d_(),w_()]}function wp(){return V8(),Yi==null&&(Yi=S4(dp())),Yi}var Yi;function Qi(n,r,t,a){K1.call(this,n,r),this.jw_1=t,this.kw_1=a}function $4(n,r,t,a){this.lw_1=n,this.mw_1=r,this.nw_1=t,this.ow_1=a}s($4).pw=function(){return w(this.nw_1,this.ow_1)},s($4).qw=function(n,r){return n>=this.lw_1&&r>=this.mw_1&&n<(this.lw_1+this.nw_1|0)&&r<(this.mw_1+this.ow_1|0)},s($4).toString=function(){return"StudRect(x="+this.lw_1+", y="+this.mw_1+", w="+this.nw_1+", h="+this.ow_1+")"},s($4).hashCode=function(){var n=this.lw_1;return n=w(n,31)+this.mw_1|0,n=w(n,31)+this.nw_1|0,n=w(n,31)+this.ow_1|0,n},s($4).equals=function(n){return this===n?!0:!(!(n instanceof $4)||this.lw_1!==n.lw_1||this.mw_1!==n.mw_1||this.nw_1!==n.nw_1||this.ow_1!==n.ow_1)};function a_(n,r,t,a){var e=h0(a-4|0,0);if((r+t|0)<=e)return E(r,t);var i=w(r,e)/(r+t|0)|0;return E(i,t2(e-i|0,t))}function e_(){this.rw_1=40,this.sw_1=4}var i_;function tI(){return i_}function L4(n,r,t,a,e,i,l,u){n=n===o?i5():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,l=l===o?d_():l,u=u===o?null:u,this.tw_1=n,this.uw_1=r,this.vw_1=t,this.ww_1=a,this.xw_1=e,this.yw_1=i,this.zw_1=l,this.ax_1=u}s(L4).ul=function(){return this.uw_1>0||this.vw_1>0||this.ww_1>0||this.xw_1>0},s(L4).bx=function(n,r,t,a,e){var i=a_(this,this.xw_1,this.vw_1,n),l=i.qb(),u=i.rb(),v=a_(this,this.uw_1,this.ww_1,r),f=v.qb(),_=v.rb(),h=(n-l|0)-u|0,c=(r-f|0)-_|0;if(this.zw_1.equals(w_())||t<=0||a<=0)return new $4(l,f,h,c);var d=k0(t),g=e?6:1,k=S2(d,k0(g)),p=k0(a),m=e?5:1,y=S2(p,k0(m)),b=h,I=S2(Ce(h),y),B=S2(I,k0(2)),C=K2(B,k),A=S2(k,k0(2)),q=Gn(l4(C,A));if(q>c){q=c;var x=S2(Ce(c),k),j=S2(x,k0(2)),R=K2(j,y),L=S2(y,k0(2));b=Gn(l4(R,L))}return b=q1(b,1,h),q=q1(q,1,c),new $4(l+((h-b|0)/2|0)|0,f+((c-q|0)/2|0)|0,b,q)},s(L4).cx=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.bx(n,r,t,a,e):i.bx.call(this,n,r,t,a,e)},s(L4).dx=function(n,r,t,a,e,i,l,u){return new L4(n,r,t,a,e,i,l,u)},s(L4).ex=function(n,r,t,a,e,i,l,u,v){return n=n===o?this.tw_1:n,r=r===o?this.uw_1:r,t=t===o?this.vw_1:t,a=a===o?this.ww_1:a,e=e===o?this.xw_1:e,i=i===o?this.yw_1:i,l=l===o?this.zw_1:l,u=u===o?this.ax_1:u,v===o?this.dx(n,r,t,a,e,i,l,u):v.dx.call(this,n,r,t,a,e,i,l,u)},s(L4).toString=function(){return"EdgeBuffer(mode="+this.tw_1.toString()+", top="+this.uw_1+", right="+this.vw_1+", bottom="+this.ww_1+", left="+this.xw_1+", colorId="+this.yw_1+", fit="+this.zw_1.toString()+", imageRect="+Z2(this.ax_1)+")"},s(L4).hashCode=function(){var n=this.tw_1.hashCode();return n=w(n,31)+this.uw_1|0,n=w(n,31)+this.vw_1|0,n=w(n,31)+this.ww_1|0,n=w(n,31)+this.xw_1|0,n=w(n,31)+this.yw_1|0,n=w(n,31)+this.zw_1.hashCode()|0,n=w(n,31)+(this.ax_1==null?0:this.ax_1.hashCode())|0,n},s(L4).equals=function(n){return this===n?!0:!(!(n instanceof L4)||!this.tw_1.equals(n.tw_1)||this.uw_1!==n.uw_1||this.vw_1!==n.vw_1||this.ww_1!==n.ww_1||this.xw_1!==n.xw_1||this.yw_1!==n.yw_1||!this.zw_1.equals(n.zw_1)||!u1(this.ax_1,n.ax_1))};var l_;function gr(){if(l_)return F;l_=!0,u_=new zt("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",f0([n7(),Vi(),n5(),r5()])),s_=new zt("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",f0([n5(),r5(),n7(),Vi()])),v_=new zt("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",J2(n7())),f_=new zt("ONLY_ROUND",3,"Round only","Round tiles and round plates",f0([n7(),Vi()])),o_=new zt("ONLY_SQUARE",4,"Square only","Square tiles and plates",f0([n5(),r5()]))}var u_,s_,v_,f_,o_;function gp(){return gr(),[r7(),bp(),Ep(),Bp(),Ip()]}function __(){return gr(),Zi==null&&(Zi=S4(gp())),Zi}var Zi;function zt(n,r,t,a,e){K1.call(this,n,r),this.hx_1=t,this.ix_1=a,this.jx_1=e}function n7(){return S8()}function Vi(){return jt()}function n5(){return R8()}function r5(){return St()}function kp(n,r){var t=Yn(r,w4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=cp(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.gw_1===t.n(0)){e=l;break n}}e=null}var u=e,v;if(u==null)return null;v=u;var f=v,_=m3(1,4),h=M1(O1(_,10)),c=_.v_1,d=_.w_1;if(c<=d)do{var g=c;c=c+1|0;var k=g,p=H0(t.n(k)),m;if(p==null)m=null;else{var y;0<=p&&p<=40?y=p:y=null,m=y}var b=m,I;if(b==null)return null;I=b;var B=I;h.i(B)}while(g!==d);var C=h,A=H0(t.n(5)),q;if(A==null)q=null;else{var x,j=W().zk_1;(D(j,r0)?j:o1()).r1(A)?x=A:x=null,q=x}var R=q,L;if(R==null)return null;L=R;var T=L,O=wp(),M;n:{for(var N=O.j();N.k();){var G=N.l();if(G.kw_1===t.n(6)){M=G;break n}}M=null}var U=M,z;if(U==null)return null;z=U;var X=z,K;if(t.o()===11){var Z=m3(7,10),$=M1(O1(Z,10)),Y=Z.v_1,J=Z.w_1;if(Y<=J)do{var H=Y;Y=Y+1|0;var Q=H,e1=H0(t.n(Q)),n1;if(e1==null)n1=null;else{var l1;0<=e1&&e1<=1024?l1=e1:l1=null,n1=l1}var S=n1,s1;if(S==null)return null;s1=S;var a1=s1;$.i(a1)}while(H!==J);var i1=$;if(i1.n(2)<1||i1.n(3)<1||(i1.n(0)+i1.n(2)|0)>1024||(i1.n(1)+i1.n(3)|0)>1024)return null;K=new $4(i1.n(0),i1.n(1),i1.n(2),i1.n(3))}else K=null;var _1=K;return new L4(f,C.n(0),C.n(1),C.n(2),C.n(3),T,X,_1)}function pp(n,r){for(var t=M0(),a=Yn(r,w4([43])).j();a.k();){var e=a.l(),i=Gs(e,58);if(i<1)return null;var l=f4(e,0,i);if(!n.bu_1.d9(l))return null;var u=H0(Ze(e,i+1|0)),v;if(u==null)v=null;else{var f;1<=u&&u<=99?f=u:f=null,v=f}var _=v,h;if(_==null)return null;h=_;var c=h;t.r2(l,c)}return t.o()<=50?t:null}function t5(){a5=this,this.yt_1=new F4,this.zt_1=2e3,this.au_1=H4("[A-Za-z0-9_=,;:+.\\-]*"),this.bu_1=H4("[A-Za-z0-9.\\-]{1,24}"),this.cu_1=H4("[A-Za-z0-9.\\-]{1,40}"),this.du_1=99}s(t5).kx=function(n){if(n==null||I1(n)===0)return this.yt_1;if(n.length>2e3||!this.au_1.d9(n))return null;for(var r=this.yt_1,t=!1,a=Yn(n,w4([59])).j();a.k();){var e=a.l(),i=Ma(e,61);if(i!==1)return null;var l=Ze(e,2),u=C1(e,0),v;if(u===101){var f=r,_=kp(this,l),h;if(_==null)return null;h=_,v=f.lx(h)}else if(u===111){var c;if(l==="1")c=r.lx(o,!0);else return null;v=c}else if(u===115){var d=r,g=pp(this,l),k;if(g==null)return null;k=g,v=d.lx(o,o,k)}else if(u===112){var p;if(l==="1")p=r.lx(o,o,o,!0);else return null;v=p}else if(u===116){var m=r,y=__(),b;n:{for(var I=y.j();I.k();){var B=I.l();if(B.x1_1===l){b=B;break n}}b=null}var C=b,A;if(C==null)return null;A=C,v=m.lx(o,o,o,o,A)}else if(u===104){var q=r,x=H0(l),j;if(x==null)j=null;else{var R;1<=x&&x<=100?R=x:R=null,j=R}var L=j,T;if(L==null)return null;T=L,v=q.lx(o,o,o,o,o,T)}else if(u===99){var O=r,M=H0(l),N;if(M==null)N=null;else{var G;1<=M&&M<=100?G=M:G=null,N=G}var U=N,z;if(U==null)return null;z=U,v=O.lx(o,o,o,o,o,o,z)}else if(u===98){var X=r,K=H0(l),Z;if(K==null)Z=null;else{var $;M6().yl_1.r(K)?$=K:$=null,Z=$}var Y=Z,J;if(Y==null)return null;J=Y,v=X.lx(o,o,o,o,o,o,o,J)}else if(u===119){var H;if(l==="0")H=r.lx(o,o,o,o,o,o,o,o,!1);else return null;v=H}else if(u===109){for(var Q=Yn(l,w4([43])),e1=M1(O1(Q,10)),n1=Q.j();n1.k();){var l1=n1.l(),S=H0(l1),s1;if(S==null)s1=null;else{var a1;S===0||M6().yl_1.r(S)?a1=S:a1=null,s1=a1}var i1=s1,_1;if(i1==null)return null;_1=i1;var v1=_1;e1.i(v1)}var k1=e1;if(k1.o()>256)return null;v=r.lx(o,o,o,o,o,o,o,o,o,k1)}else if(u===102){var E1=r,f1=H0(l),g1;if(f1==null)g1=null;else{var B1;H1().jm_1.r(f1)?B1=f1:B1=null,g1=B1}var h1=g1,p1;if(h1==null)return null;p1=h1,v=E1.lx(o,o,o,o,o,o,o,o,o,o,o,p1)}else if(u===103){var j1;if(l==="0")t=!0,j1=r.lx(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;v=j1}else if(u===117){var d1=r,S1;hn().cu_1.d9(l)?S1=l:S1=null;var R1=S1,x1;if(R1==null)return null;x1=R1,v=d1.lx(o,o,o,o,o,o,o,o,o,o,x1)}else return null;r=v}return r.sl_1!=null&&!t?r.lx(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var a5;function hn(){return a5==null&&new t5,a5}function kr(n){this.mx_1=n}s(kr).ha=function(n,r){return this.mx_1(n,r)},s(kr).compare=function(n,r){return this.ha(n,r)},s(kr).h2=function(){return this.mx_1},s(kr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(kr).hashCode=function(){return P1(this.h2())};function mp(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function yp(n){return n.p1()+":"+n.q1()}function F4(n,r,t,a,e,i,l,u,v,f,_,h,c){hn(),n=n===o?new L4:n,r=r===o?!1:r,t=t===o?Aa():t,a=a===o?!1:a,e=e===o?r7():e,i=i===o?0:i,l=l===o?0:l,u=u===o?null:u,v=v===o?!0:v,f=f===o?o0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,this.hl_1=n,this.il_1=r,this.jl_1=t,this.kl_1=a,this.ll_1=e,this.ml_1=i,this.nl_1=l,this.ol_1=u,this.pl_1=v,this.ql_1=f,this.rl_1=_,this.sl_1=h,this.tl_1=c}s(F4).nx=function(){var n;return this.il_1?n=!this.jl_1.m():n=!1,n},s(F4).ox=function(){return this.ml_1>0||this.nl_1>0},s(F4).ul=function(){return this.hl_1.ul()||this.nx()||this.ox()},s(F4).px=function(){var n=V();if(this.hl_1.ul()){var r=this.hl_1.ax_1,t;r==null?t=null:t=","+r.lw_1+","+r.mw_1+","+r.nw_1+","+r.ow_1;var a=t,e=a??"";n.i("e="+this.hl_1.tw_1.gw_1+","+this.hl_1.uw_1+","+this.hl_1.vw_1+","+this.hl_1.ww_1+","+this.hl_1.xw_1+","+this.hl_1.yw_1+","+this.hl_1.zw_1.kw_1+e)}if(this.il_1&&n.i("o=1"),!this.jl_1.m()){var i=this.jl_1.w1(),l=mp,u=new kr(l),v=S0(i,u);n.i("s="+m2(v,"+",o,o,o,o,yp))}this.kl_1&&n.i("p=1"),this.ll_1.equals(r7())||n.i("t="+this.ll_1.x1_1),this.ml_1>0&&n.i("h="+this.ml_1),this.nl_1>0&&n.i("c="+this.nl_1),this.ol_1!=null&&n.i("b="+this.ol_1),this.pl_1||n.i("w=0");var f=this.ql_1,_;n:{var h;if(D(f,N1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var d=c.l();if(d!==0){_=!0;break n}}_=!1}_&&n.i("m="+m2(this.ql_1,"+")),this.rl_1!=null&&n.i("u="+this.rl_1),this.sl_1!=null&&n.i("f="+this.sl_1),this.sl_1!=null&&!this.tl_1&&n.i("g=0");var g=n.y3();return m2(g,";")},s(F4).qx=function(n,r,t,a,e,i,l,u,v,f,_,h,c){return new F4(n,r,t,a,e,i,l,u,v,f,_,h,c)},s(F4).lx=function(n,r,t,a,e,i,l,u,v,f,_,h,c,d){return n=n===o?this.hl_1:n,r=r===o?this.il_1:r,t=t===o?this.jl_1:t,a=a===o?this.kl_1:a,e=e===o?this.ll_1:e,i=i===o?this.ml_1:i,l=l===o?this.nl_1:l,u=u===o?this.ol_1:u,v=v===o?this.pl_1:v,f=f===o?this.ql_1:f,_=_===o?this.rl_1:_,h=h===o?this.sl_1:h,c=c===o?this.tl_1:c,d===o?this.qx(n,r,t,a,e,i,l,u,v,f,_,h,c):d.qx.call(this,n,r,t,a,e,i,l,u,v,f,_,h,c)},s(F4).toString=function(){return"BuildExtras(edge="+this.hl_1.toString()+", setsEnabled="+this.il_1+", selection="+t1(this.jl_1)+", includeSpares="+this.kl_1+", studStyle="+this.ll_1.toString()+", sharpen="+this.ml_1+", clarity="+this.nl_1+", plateColorId="+this.ol_1+", plateShowThrough="+this.pl_1+", plateMix="+t1(this.ql_1)+", studPart="+this.rl_1+", frameColorId="+this.sl_1+", frameHanger="+this.tl_1+")"},s(F4).hashCode=function(){var n=this.hl_1.hashCode();return n=w(n,31)+b2(this.il_1)|0,n=w(n,31)+P1(this.jl_1)|0,n=w(n,31)+b2(this.kl_1)|0,n=w(n,31)+this.ll_1.hashCode()|0,n=w(n,31)+this.ml_1|0,n=w(n,31)+this.nl_1|0,n=w(n,31)+(this.ol_1==null?0:this.ol_1)|0,n=w(n,31)+b2(this.pl_1)|0,n=w(n,31)+P1(this.ql_1)|0,n=w(n,31)+(this.rl_1==null?0:a2(this.rl_1))|0,n=w(n,31)+(this.sl_1==null?0:this.sl_1)|0,n=w(n,31)+b2(this.tl_1)|0,n},s(F4).equals=function(n){return this===n?!0:!(!(n instanceof F4)||!this.hl_1.equals(n.hl_1)||this.il_1!==n.il_1||!u1(this.jl_1,n.jl_1)||this.kl_1!==n.kl_1||!this.ll_1.equals(n.ll_1)||this.ml_1!==n.ml_1||this.nl_1!==n.nl_1||this.ol_1!=n.ol_1||this.pl_1!==n.pl_1||!u1(this.ql_1,n.ql_1)||this.rl_1!=n.rl_1||this.sl_1!=n.sl_1||this.tl_1!==n.tl_1)};function h_(n,r){return((w(77,r>>16&255)+w(150,r>>8&255)|0)+w(29,r&255)|0)>>8}function Gt(n,r,t,a,e,i){var l=new Int32Array(r.length),u=i?a:t,v=i?t:a,f=i?1:t,_=0;if(_<u)do{var h=_;_=_+1|0;var c=i?w(h,t):h,d=0,g=-e|0;if(g<=e)do{var k=g;g=g+1|0,d=d+r[c+w(q1(k,0,v-1|0),f)|0]|0}while(k!==e);var p=w(2,e)+1|0,m=0;if(m<v)do{var y=m;m=m+1|0,l[c+w(y,f)|0]=(d+e|0)/p|0,d=d+(r[c+w(t2((y+e|0)+1|0,v-1|0),f)|0]-r[c+w(h0(y-e|0,0),f)|0]|0)|0}while(m<v)}while(_<u);return l}function e5(n,r,t,a,e){var i=Gt(n,r,t,a,e,!0);return i=Gt(n,i,t,a,e,!1),i=Gt(n,i,t,a,e,!0),Gt(n,i,t,a,e,!1)}function c_(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function Ha(){this.rx_1=2,this.sx_1=6,this.tx_1=64,this.ux_1=24}s(Ha).vx=function(n,r){return q1(n/h0(r,1)|0,1,24)},s(Ha).wx=function(n,r,t,a,e,i){if(n.length!==w(r,t)){var l="Failed requirement.";throw m1(t1(l))}var u=q1(a,0,100),v=q1(e,0,100);if(u===0&&v===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=h_(Wt,n[c]),f=f+1|0}var d=h,g=Math.max(r,t),k=this.vx(g,i),p=u>0?e5(this,d,r,t,k):null,m=v>0?e5(this,d,r,t,t2(w(k,4),48)):null,y=new Int32Array(n.length),b=0;if(b<t)do{var I=b;b=b+1|0;var B=0;if(B<r)n:do{var C=B;B=B+1|0;var A=w(I,r)+C|0,q=d[A],x=0;if(p!=null&&(x=x+(w(w(c_(this,q-p[A]|0,2),u),2)/100|0)|0),m!=null&&(x=x+(w(w(c_(this,q-m[A]|0,6),v),w(q,255-q|0))/3251200|0)|0),x=q1(x,-64,64),x===0){y[A]=n[A];continue n}var j=q,R=q,L=I-1|0,T=Math.max(0,L),O=t-1|0,M=I+1|0,N=Math.min(O,M);if(T<=N)do{var G=T;T=T+1|0;var U=C-1|0,z=Math.max(0,U),X=r-1|0,K=C+1|0,Z=Math.min(X,K);if(z<=Z)do{var $=z;z=z+1|0;var Y=d[w(G,r)+$|0];Y<j&&(j=Y),Y>R&&(R=Y)}while($!==Z)}while(G!==N);var J=q+x|0,H=j-24|0,Q=Math.max(0,H),e1=R+24|0,n1=Math.min(255,e1);x=q1(J,Q,n1)-q|0;var l1=n[A];y[A]=l1&-16777216|q1((l1>>16&255)+x|0,0,255)<<16|q1((l1>>8&255)+x|0,0,255)<<8|q1((l1&255)+x|0,0,255)}while(B<r)}while(b<t);return y},s(Ha).xx=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,l=Math.max(1,i),u=((r+l|0)-1|0)/l|0,v=((t+l|0)-1|0)/l|0,f=0,_=w(u,v),h=new Int32Array(_);f<_;){var c=f;h[c]=w(h_(Wt,n[w(w(c/u|0,l),r)+w(c%u|0,l)|0]),16),f=f+1|0}var d=h,g=Math.max(u,v),k=this.vx(g,a),p=Gt(this,Gt(this,d,u,v,1,!0),u,v,1,!1),m=Math.max(2,k),y=e5(this,d,u,v,m),b=new r1(0,0),I=new r1(0,0),B=0,C=d.length-1|0;if(B<=C)do{var A=B;B=B+1|0;var q=d[A]-p[A]|0,x=d[A]-y[A]|0,j=b,R=q<0?-q|0:q;b=K2(j,k0(R));var L=I,T=x<0?-x|0:x;I=K2(L,k0(T))}while(B<=C);var O=I,M=d.length,N=l4(O,k0(M));if(k3(N,new r1(16,0))<0)return 0;var G=b,U=S2(G,k0(100)),z=Gn(l4(U,I));return q1(78-(w(z,3)/2|0)|0,15,70)};var Wt;function aI(){return Wt}function i5(){return Z8(),Zo}function Ka(){return Z8(),Vo}function d_(){return V8(),r_}function w_(){return V8(),t_}function r7(){return gr(),u_}function bp(){return gr(),s_}function Ep(){return gr(),v_}function Bp(){return gr(),f_}function Ip(){return gr(),o_}function Ja(n,r,t){Ne(n,this),t0(this,Ja),this.yx_1=r,this.zx_1=t}function l5(n,r,t,a){this.ay_1=n,this.by_1=r,this.cy_1=t,this.dy_1=a}s(l5).ey=function(){return h0(this.dy_1-this.cy_1|0,0)};function g_(n,r,t,a){this.fy_1=n,this.gy_1=r,this.hy_1=t,this.iy_1=a}function k_(n,r,t,a,e,i,l,u,v,f,_){this.jy_1=n,this.ky_1=r,this.ly_1=t,this.my_1=a,this.ny_1=e,this.oy_1=i,this.py_1=l,this.qy_1=u,this.ry_1=v,this.sy_1=f,this.ty_1=_}function p_(n,r,t,a,e){this.uy_1=n,this.vy_1=r,this.wy_1=t,this.xy_1=a,this.yy_1=e}function u5(n,r,t){this.el_1=n,this.fl_1=r,this.gl_1=t}function Cp(n,r,t,a,e,i){var l=i.jk_1,u=i9(o3.az(l).bz(l.ll_1));if(!e&&a>0){var v=l.hl_1.yw_1,f=u.t1(l.hl_1.yw_1),_=(f??0)-a|0;u.r2(v,_)}for(var h=u.w1(),c=V(),d=h.j();d.k();){var g=d.l(),k;if(g.q1()>0){var p=W().zk_1,m=g.p1();k=(D(p,r0)?p:o1()).r1(m)}else k=!1;k&&c.i(g)}for(var y=xp,b=new pr(y),I=S0(c,b),B=0,C=I.o(),A=new Int32Array(C);B<C;){var q=B;A[q]=I.n(q).p1(),B=B+1|0}for(var x=A,j=0,R=I.o(),L=new Int32Array(R);j<R;){var T=j;L[T]=I.n(T).q1(),j=j+1|0}for(var O=L,M=i7.dz(r,t.nw_1,t.ow_1,x,O,i.dk_1),N=0,G=M.length,U=new Int32Array(G);N<G;){var z=N;U[z]=x[M[z]],N=N+1|0}return U}function Ap(n,r,t){for(var a=R6.fz(),e=i9(t),i=r.jl_1.w1(),l=Sp,u=new mr(l),v=S0(i,u),f=V(),_=v.j();_.k();){var h=_.l(),c;n:{var d=h.p1(),g=h.q1(),k=a.jz_1.t1(d),p;if(k==null){c=null;break n}else p=k;for(var m=p,y=0,b=0;(b+3|0)<m.uz_1.length;){var I=a.gz_1.n(m.uz_1[b]),B=I.xz_1;if(B!=null){var C=new f3(B,a.hz_1.n(m.uz_1[b+1|0]).b10_1),A=w(m.uz_1[b+2|0]+(r.kl_1?m.uz_1[b+3|0]:0)|0,g),q=e.t1(C),x=q??0,j=Math.min(A,x);if(j>0){var R=x-j|0;e.r2(C,R),y=y+j|0}}b=b+4|0}c=new g_(m.mz_1,m.nz_1,g,y)}var L=c;L==null||f.i(L)}return f}function pr(n){this.f10_1=n}s(pr).ha=function(n,r){return this.f10_1(n,r)},s(pr).compare=function(n,r){return this.ha(n,r)},s(pr).h2=function(){return this.f10_1},s(pr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(pr).hashCode=function(){return P1(this.h2())};function G3(n){this.g10_1=n}s(G3).ha=function(n,r){return this.g10_1(n,r)},s(G3).compare=function(n,r){return this.ha(n,r)},s(G3).h2=function(){return this.g10_1},s(G3).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(G3).hashCode=function(){return P1(this.h2())};function mr(n){this.h10_1=n}s(mr).ha=function(n,r){return this.h10_1(n,r)},s(mr).compare=function(n,r){return this.ha(n,r)},s(mr).h2=function(){return this.h10_1},s(mr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(mr).hashCode=function(){return P1(this.h2())};function s5(n){var r=n*1e3;return x0(r)/1e3}function xp(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function m_(n,r,t,a){for(var e=n.ll_1.jx_1.j();e.k();){var i=e.l(),l=new f3(i,a),u=r.t1(l),v;if(u==null){var f=t.fp(i,a);r.r2(l,f),v=f}else v=u;var _=v;if(_>0){var h=_-1|0;return r.r2(l,h),i}}return Q2(n.ll_1.jx_1)}function qp(n,r){var t=r.dy_1,a=n.dy_1;return b0(t,a)}function Pp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.ay_1.y1_1,l=t.ay_1.y1_1;e=b0(i,l)}return e}}function Mp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.by_1.eh_1,l=t.by_1.eh_1;e=b0(i,l)}return e}}function jp(n){return n.jj_1}function Sp(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function O4(){this.ji_1=11}s(O4).i10=function(n){return n.xj_1.equals(R2())?i5():n.jk_1.hl_1.tw_1},s(O4).sq=function(n){return n.jk_1.nx()?n.im(o,o,o,O3(),n.yj_1.equals(Ga())?jn():n.yj_1):n},s(O4).j10=function(n,r,t,a,e){var i=o3.az(n),l=i.k10(n.ll_1),u=n.hl_1.ul()?n.hl_1.cx(r,t,a,e):new $4(0,0,r,t),v=n.hl_1.ul()&&n.hl_1.tw_1.equals(Ka()),f=v?0:w(r,t)-u.pw()|0,_;if(f>0){var h=i.bz(n.ll_1).t1(n.hl_1.yw_1);_=h??0}else _=0;var c=_,d=u.pw()+f|0;return new p_(d<=l&&f<=c,d,l,f,c)},s(O4).l10=function(n,r,t,a,e){var i=r>=t,l=i?t/r:r/t,u=o3.az(n).k10(n.ll_1),v=n.hl_1.ul()&&n.hl_1.tw_1.equals(Ka()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=q1(x0(_*l),16,1024),c=i?E(_,h):E(h,_),d=c.qb(),g=c.rb();if(!v&&w(d,g)>u)continue n;if(this.j10(n,d,g,a,e).uy_1)return E(d,g)}while(16<=f);return null},s(O4).m10=function(n,r,t,a,e){var i=this.j10(n,r,t,a,e);if(i.uy_1)return null;var l;if(i.xy_1>i.yy_1){var u=W().zk_1.t1(n.hl_1.yw_1),v=u==null?null:u.fh_1,f=v??"that color";l="The border needs "+i.xy_1+" "+f+" pieces, but your sets have "+i.yy_1+"."}else l=""+r+" x "+t+" needs "+i.vy_1+" pieces, but your sets have "+i.wy_1+" usable 1x1 pieces.";return l},s(O4).n10=function(n){return n.nx()?o3.az(n).bz(n.ll_1):null},s(O4).oq=function(n,r){var t=this.sq(r),a=q1(t.uj_1,16,1024),e=q1(t.vj_1,16,1024),i=t.jk_1,l=t.xj_1.equals(R2());if(i.nx()){var u=this.m10(i,a,e,n.ln_1,n.mn_1);if(u!=null){var v=E4.l10(i,a,e,n.ln_1,n.mn_1),f=v==null?null:v.zb_1;throw new Ja(u,f,v==null?null:v.ac_1)}}var _=i.hl_1.ul()?i.hl_1.bx(a,e,n.ln_1,n.mn_1,l):new $4(0,0,a,e),h=new Int32Array(w(n.ln_1,n.mn_1));if(n.on(h,0,n.ln_1,0,0,n.ln_1,n.mn_1),i.ox()){var c=Wt,d=h,g=_.nw_1,k=_.ow_1,p=Math.max(g,k);h=c.wx(d,n.ln_1,n.mn_1,i.ml_1,i.nl_1,p)}for(var m=this.o10(h,n.ln_1,n.mn_1,_.nw_1,_.ow_1,t,l),y=i.hl_1.ul()&&this.i10(t).equals(Ka()),b=y?11:i.hl_1.yw_1,I=i.nx()?Cp(this,m,_,w(a,e)-_.pw()|0,y,t):Vn.rq(i7.p10(m,_.nw_1,_.ow_1,Vn.qq(t),t.ek_1,t.dk_1),_.nw_1,_.ow_1,t),B=0,C=w(a,e),A=new Int32Array(C);B<C;)A[B]=b,B=B+1|0;var q=A,x=0,j=_.ow_1;if(x<j)do{var R=x;x=x+1|0;var L=w(_.mw_1+R|0,a)+_.lw_1|0,T=w(R,_.nw_1),O=w(R+1|0,_.nw_1),M=I;i2(M,q,L,T,O)}while(x<j);var N=i.hl_1.ul()?i.lx(i.hl_1.ex(o,o,o,o,o,o,o,_)):i;return Vn.pq(q,t.im(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,N))},s(O4).o10=function(n,r,t,a,e,i,l){var u=l?a*5/(e*6):a/e,v=r/t,f,_,h,c;v>u?(_=t,f=q1(x0(t*u),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=q1(x0(r/u),1,t),h=0,c=(t-_|0)/2|0);var d=s5(i.gk_1)*255,g=s5(i.hk_1),k=s5(i.ik_1),p=new Int32Array(w(w(a,e),3)),m=0;if(m<e)do{var y=m;m=m+1|0;var b=q1(w(y,_)/e|0,0,_-1|0),I=b+1|0,B=w(y+1|0,_)/e|0,C=Math.max(I,B),A=t2(C,_),q=0;if(q<a)do{var x=q;q=q+1|0;for(var j=q1(w(x,f)/a|0,0,f-1|0),R=j+1|0,L=w(x+1|0,f)/a|0,T=Math.max(R,L),O=t2(T,f),M=new r1(0,0),N=new r1(0,0),G=new r1(0,0),U=0,z=(A-b|0)/6|0,X=Math.max(1,z),K=(O-j|0)/6|0,Z=Math.max(1,K),$=b;$<A;){for(var Y=j;Y<O;){var J=n[(w(c+$|0,r)+h|0)+Y|0],H=M,Q=J>>16&255;M=K2(H,k0(Q));var e1=N,n1=J>>8&255;N=K2(e1,k0(n1));var l1=G,S=J&255;G=K2(l1,k0(S)),U=U+1|0,Y=Y+Z|0}$=$+X|0}var s1=(q4(M)/U-128)*g+128+d,a1=(q4(N)/U-128)*g+128+d,i1=(q4(G)/U-128)*g+128+d,_1=.299*s1+.587*a1+.114*i1;s1=_1+(s1-_1)*k,a1=_1+(a1-_1)*k,i1=_1+(i1-_1)*k;var v1=w(w(y,a)+x|0,3);p[v1]=q1(x0(s1),0,255),p[v1+1|0]=q1(x0(a1),0,255),p[v1+2|0]=q1(x0(i1),0,255)}while(q<a)}while(m<e);return p},s(O4).cn=function(n,r,t,a,e){var i=a.jk_1,l=i.hl_1.ul()&&this.i10(a).equals(Ka());if(!l&&!i.nx()&&e==null)return null;var u=i.hl_1.ax_1,v=u??(i.hl_1.ul()?i.hl_1.cx(r,t,r,t):new $4(0,0,r,t)),f;if(l||e!=null){for(var _=0,h=w(r,t),c=z6(h);_<h;){var d=_,g;l&&!v.qw(d%r|0,d/r|0)?g=!0:g=(e==null?null:e[d])===!0,c[d]=g,_=_+1|0}f=c}else f=null;var k=f;if(!i.nx())return new u5(k,null,null);var p=o3.az(i),m=w(r,t),y=Array(m),b=X0(),I=0,B=n.length-1|0;if(I<=B)do{var C=I;I=I+1|0;var A;(k==null?null:k[C])!==!0?A=!v.qw(C%r|0,C/r|0):A=!1,A&&(y[C]=m_(i,b,p,n[C]))}while(I<=B);var q=0,x=(t+15|0)/16|0;if(q<x)do{var j=q;q=q+1|0;var R=0,L=(r+15|0)/16|0;if(R<L)do{var T=R;R=R+1|0;var O=w(j,16),M=w(j,16)+16|0,N=Math.min(t,M);if(O<N)do{var G=O;O=O+1|0;var U=w(T,16),z=w(T,16)+16|0,X=Math.min(r,z);if(U<X)do{var K=U;U=U+1|0;var Z=w(G,r)+K|0,$;(k==null?null:k[Z])!==!0?$=y[Z]==null:$=!1,$&&(y[Z]=m_(i,b,p,n[Z]))}while(U<X)}while(O<N)}while(R<L)}while(q<x);return new u5(k,y,p)},s(O4).dl=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.cn(n,r,t,a,e):i.cn.call(this,n,r,t,a,e)},s(O4).en=function(n,r,t){for(var a=n.ll_1,e=h0(O1(t,10),16),i=en(e),l=t.j();l.k();){var u=l.l(),v=E(new f3(u.pg_1,u.qg_1.eh_1),u.rg_1);i.r2(v.zb_1,v.ac_1)}for(var f=i,_=r.dp_1.u1(),h=V(),c=_.j();c.k();){var d=c.l();a.jx_1.r(d.q10_1)&&h.i(d)}for(var g=h,k=f.u1(),p=V(),m=k.j();m.k();){var y=m.l();a.jx_1.r(y.q10_1)&&p.i(y)}for(var b=Qr(X2(g,p)),I=V(),B=b.j();B.k();){var C=B.l(),A=W().zk_1.t1(C.r10_1),q;if(A==null)q=null;else{var x=r.fp(C.q10_1,C.r10_1),j=f.t1(C);q=new l5(C.q10_1,A,x,j??0)}var R=q;R==null||I.i(R)}for(var L=I,T=qp,O=new G3(T),M=Pp(O),N=new G3(M),G=Mp(N),U=new G3(G),z=S0(L,U),X=0,K=t.j();K.k();){var Z=K.l(),$=X;X=$+h0(Z.rg_1-Z.bh_1|0,0)|0}for(var Y=X,J=V(),H=z.j();H.k();){var Q=H.l();Q.dy_1>0&&J.i(Q)}for(var e1=M1(O1(J,10)),n1=J.j();n1.k();){var l1=n1.l(),S=l1.ay_1;e1.i(S)}for(var s1=Qr(e1),a1=V(),i1=z.j();i1.k();){var _1=i1.l();_1.ay_1.equals(jt())&&a1.i(_1)}for(var v1=0,k1=a1.j();k1.k();){var E1=k1.l(),f1=v1,g1=r.ep_1.t1(E1.by_1.eh_1),B1=g1??0;v1=f1+q1(E1.dy_1-(E1.cy_1-B1|0)|0,0,B1)|0}var h1=v1,p1=V();s1.o()>1&&p1.i("This build mixes "+m2(s1,", ",o,o,o,o,jp)+". Their shapes and shine differ, so choose a single stud style for a more even look."),h1>0&&p1.i(""+h1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.kl_1&&p1.i("Spare parts are included. Sets ship only a few of each, and not every set has them."),Y>0&&p1.i(""+Y+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var j1=p1.y3(),d1=0,S1=z.j();S1.k();){var R1=S1.l(),x1=d1;d1=x1+R1.dy_1|0}for(var y1=d1,w1=0,c1=z.j();c1.k();){var L1=c1.l(),Z1=w1;w1=Z1+L1.cy_1|0}for(var i0=w1,a0=0,n0=z.j();n0.k();){var V1=n0.l(),c0=a0;a0=c0+V1.ey()|0}for(var F1=a0,e0=0,U1=t.j();U1.k();){var J1=U1.l(),l0=e0;e0=l0+J1.wg_1}for(var u0=e0,s0=0,p0=t.j();p0.k();){var q0=p0.l(),v0=s0;s0=v0+q0.xg_1}for(var z0=s0,y0=0,w0=t.j();w0.k();){var d0=w0.l(),B0=y0;y0=B0+d0.ug_1*d0.bh_1}var I0=y0;return new k_(z,y1,i0,F1,u0,z0,I0,s1,h1,Ap(this,n,f),j1)},s(O4).ki=function(n){if(n.xi_1==null)return n;for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,l;if(i<=0)l=null;else{var u=e.ug_1*i,v=e.vg_1*i;l=e.nu(o,o,i,o,o,o,o,u,v,o,o,o,0)}var f=l;f==null||t.i(f)}var _=t;return n.xu(o,o,o,o,o,o,o,o,o,_)};var E4;function eI(){return E4}function Rp(n,r,t,a,e,i,l,u,v,f,_){var h=_.length,c=new Int32Array(w(h,a)),d=0,g=e.length-1|0;if(d<=g)do{var k=d;d=d+1|0;var p=w(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(d<=g);var m=0;if(m<h)do{var y=m;m=m+1|0;var b=1;if(b<a)do{var I=b;b=b+1|0;var B=w(y,a)+I|0;c[B]=c[B]+c[(w(y,a)+I|0)-1|0]|0}while(b<a)}while(m<h);for(var C=0,A=new Int32Array(h);C<h;){var q=C,x=l[q]/25|0;A[q]=Math.max(2,x),C=C+1|0}for(var j=A,R=0,L=r.length,T=new Int32Array(L);R<L;){var O=R;T[O]=w(r[O],16),R=R+1|0}for(var M=T,N=l.slice(),G=new Int32Array(h),U=new Int32Array(e.length),z=0,X=Array(h);z<h;){var K=z;X[K]=An(W().zk_1,_[K]),z=z+1|0}var Z=X,$=0;if($<a)do{var Y=$;$=$+1|0;var J=0;if(J<t)do{var H=J;J=J+1|0;var Q=w(Y,t)+H|0,e1=q1((M[w(Q,3)]+8|0)>>4,0,255),n1=q1((M[w(Q,3)+1|0]+8|0)>>4,0,255),l1=q1((M[w(Q,3)+2|0]+8|0)>>4,0,255),S=L3(e1,n1,l1),s1=S[0]*32,a1=x0(s1),i1=S[1]*32,_1=x0(i1),v1=S[2]*32,k1=x0(v1),E1=-1,f1=2147483647,g1=-1,B1=2147483647,h1=0;if(h1<h)n:do{var p1=h1;if(h1=h1+1|0,N[p1]<=0)continue n;var j1=a1-u[p1]|0,d1=_1-v[p1]|0,S1=k1-f[p1]|0,R1=((w(j1,j1)+w(d1,d1)|0)+w(S1,S1)|0)+i[p1]|0;R1<B1&&(B1=R1,g1=p1),G[p1]<(c[w(p1,a)+Y|0]+j[p1]|0)&&R1<f1&&(f1=R1,E1=p1)}while(h1<h);var x1=E1>=0?E1:g1;U[Q]=x1,N[x1]=N[x1]-1|0,G[x1]=G[x1]+1|0;var y1=w(w(e1-Z[x1].oh_1|0,16),58)/100|0,w1=w(w(n1-Z[x1].ph_1|0,16),58)/100|0,c1=w(w(l1-Z[x1].qh_1|0,16),58)/100|0;a7(t,a,M,y1,w1,c1,H+1|0,Y,7),a7(t,a,M,y1,w1,c1,H-1|0,Y+1|0,3),a7(t,a,M,y1,w1,c1,H,Y+1|0,5),a7(t,a,M,y1,w1,c1,H+1|0,Y+1|0,1)}while(J<t)}while($<a);return U}function B6(n,r,t,a,e,i,l,u){var v=n[l]-r[u]|0,f=t[l]-a[u]|0,_=e[l]-i[u]|0;return(w(v,v)+w(f,f)|0)+w(_,_)|0}function Tp(n){return function(r){return n[r]}}function Lp(n){return n}function t7(n,r,t,a,e,i,l,u,v){if(!(0<=l&&l<n)||!(0<=u&&u<r))return F;var f=w(w(u,n)+l|0,3);t[f]=q1(t[f]+(w(a,v)/16|0)|0,0,4080),t[f+1|0]=q1(t[f+1|0]+(w(e,v)/16|0)|0,0,4080),t[f+2|0]=q1(t[f+2|0]+(w(i,v)/16|0)|0,0,4080)}function a7(n,r,t,a,e,i,l,u,v){if(!(0<=l&&l<n)||!(0<=u&&u<r))return F;var f=w(w(u,n)+l|0,3);t[f]=q1(t[f]+(w(a,v)/16|0)|0,0,4080),t[f+1|0]=q1(t[f+1|0]+(w(e,v)/16|0)|0,0,4080),t[f+2|0]=q1(t[f+2|0]+(w(i,v)/16|0)|0,0,4080)}function e7(){this.cz_1=32}s(e7).dz=function(n,r,t,a,e,i){var l=w(r,t),u=a.length;if(!(u>0&&Lh(e)>=l)){var v="Not enough pieces";throw m1(t1(v))}var f=new Int32Array(u),_=new Int32Array(u),h=new Int32Array(u),c=0;if(c<u)do{var d=c;c=c+1|0;var g=An(W().zk_1,a[d]),k=L3(g.oh_1,g.ph_1,g.qh_1),p=k[0]*32;f[d]=x0(p);var m=k[1]*32;_[d]=x0(m);var y=k[2]*32;h[d]=x0(y)}while(c<u);var b=new Int32Array(l),I=new Int32Array(l),B=new Int32Array(l),C=0;if(C<l)do{var A=C;C=C+1|0;var q=L3(n[w(A,3)],n[w(A,3)+1|0],n[w(A,3)+2|0]),x=q[0]*32;b[A]=x0(x);var j=q[1]*32;I[A]=x0(j);var R=q[2]*32;B[A]=x0(R)}while(C<l);var L=new Int32Array(u),T=new Int32Array(l),O=new Int32Array(l),M=new Int32Array(u),N=0;if(N<48)do{var G=N;N=N+1|0,ed(M,0);var U=0;if(U<l)do{var z=U;U=U+1|0;var X=-1,K=2147483647,Z=2147483647,$=0;if($<u)do{var Y=$;$=$+1|0;var J=B6(b,f,I,_,B,h,z,Y)+L[Y]|0;J<K?(Z=K,K=J,X=Y):J<Z&&(Z=J)}while($<u);T[z]=X,O[z]=Z===2147483647?536870911:Z-K|0;var H=X;M[H]=M[H]+1|0}while(U<l);var Q=!1,e1=0;if(e1<u)r:do{var n1=e1;e1=e1+1|0;var l1=M[n1]-e[n1]|0;if(l1<=0)continue r;Q=!0;var S=new Int32Array(M[n1]),s1=0,a1=0;if(a1<l)do{var i1=a1;if(a1=a1+1|0,T[i1]===n1){var _1=s1;s1=_1+1|0,S[_1]=O[i1]}}while(a1<l);ld(S),L[n1]=t2((L[n1]+t2(S[l1-1|0],16777216)|0)+1|0,268435456)}while(e1<u)}while(Q&&N<48);var v1=0;if(v1<u)n:do{var k1=v1;if(v1=v1+1|0,M[k1]<=e[k1])continue n;var E1=x4(0,l),f1=V(),g1=E1.v_1,B1=E1.w_1;if(g1<=B1)do{var h1=g1;g1=g1+1|0,T[h1]===k1&&f1.i(h1)}while(h1!==B1);var p1=f1,j1=Tp(O),d1=S0(p1,xa([j1,Lp])),S1=d1.j();r:for(;S1.k();){var R1=S1.l();if(M[k1]<=e[k1])break r;var x1=-1,y1=2147483647,w1=0;if(w1<u)do{var c1=w1;if(w1=w1+1|0,c1!==k1&&M[c1]<e[c1]){var L1=B6(b,f,I,_,B,h,R1,c1);L1<y1&&(y1=L1,x1=c1)}}while(w1<u);T[R1]=x1,M[k1]=M[k1]-1|0;var Z1=x1;M[Z1]=M[Z1]+1|0}}while(v1<u);if(i)return Rp(this,n,r,t,T,L,e,f,_,h,a);var i0=0;if(i0<2)do{var a0=i0;i0=i0+1|0;var n0=0;if(n0<l)do{var V1=n0;n0=n0+1|0;var c0=B6(b,f,I,_,B,h,V1,T[V1]),F1=T[V1],e0=c0,U1=0;if(U1<u)do{var J1=U1;if(U1=U1+1|0,M[J1]<e[J1]){var l0=B6(b,f,I,_,B,h,V1,J1);l0<e0&&(e0=l0,F1=J1)}}while(U1<u);if(F1!==T[V1]){var u0=T[V1];M[u0]=M[u0]-1|0;var s0=F1;M[s0]=M[s0]+1|0,T[V1]=F1}}while(n0<l)}while(i0<2);var p0=49734321,q0=w(l,6),v0=0;if(v0<q0)do{var z0=v0;v0=v0+1|0,p0=w(p0,1103515245)+12345|0;var y0=((p0>>>8|0)&1048575)%l|0;p0=w(p0,1103515245)+12345|0;var w0=((p0>>>8|0)&1048575)%l|0,d0=T[y0],B0=T[w0];d0!==B0&&(B6(b,f,I,_,B,h,y0,B0)+B6(b,f,I,_,B,h,w0,d0)|0)<(B6(b,f,I,_,B,h,y0,d0)+B6(b,f,I,_,B,h,w0,B0)|0)&&(T[y0]=B0,T[w0]=d0)}while(v0<q0);return T},s(e7).p10=function(n,r,t,a,e,i){for(var l=a.o(),u=new Int32Array(l),v=new Int32Array(l),f=new Int32Array(l),_=0,h=new Float64Array(l);_<l;){var c=_,d;if(!e.equals(U8()))d=0;else{var g;switch(a.n(c).hh_1.y1_1){case 0:g=0;break;case 1:g=4.8;break;case 2:g=14.5;break;default:yn();break}d=g}h[c]=d,_=_+1|0}var k=h,p=0;if(p<l)do{var m=p;p=p+1|0;var y=L3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),b=y[0]*32;u[m]=x0(b);var I=y[1]*32;v[m]=x0(I);var B=y[2]*32;f[m]=x0(B)}while(p<l);for(var C=0,A=n.length,q=new Int32Array(A);C<A;){var x=C;q[x]=w(n[x],16),C=C+1|0}var j=q,R=new Int32Array(w(r,t)),L=0;if(L<t)do{var T=L;L=L+1|0;var O=0;if(O<r)n:do{var M=O;O=O+1|0;var N=w(T,r)+M|0,G=q1((j[w(N,3)]+8|0)>>4,0,255),U=q1((j[w(N,3)+1|0]+8|0)>>4,0,255),z=q1((j[w(N,3)+2|0]+8|0)>>4,0,255),X=L3(G,U,z),K=X[0]*32,Z=x0(K),$=X[1]*32,Y=x0($),J=X[2]*32,H=x0(J),Q=0,e1=17976931348623157e292,n1=0;if(n1<l)do{var l1=n1;n1=n1+1|0;var S=Z-u[l1]|0,s1=Y-v[l1]|0,a1=H-f[l1]|0,i1=(w(S,S)+w(s1,s1)|0)+w(a1,a1)|0,_1=Math.sqrt(i1)/32+k[l1];_1<e1&&(e1=_1,Q=l1)}while(n1<l);if(R[N]=a.n(Q).eh_1,!i)continue n;var v1=w(w(G-a.n(Q).oh_1|0,16),58)/100|0,k1=w(w(U-a.n(Q).ph_1|0,16),58)/100|0,E1=w(w(z-a.n(Q).qh_1|0,16),58)/100|0;t7(r,t,j,v1,k1,E1,M+1|0,T,7),t7(r,t,j,v1,k1,E1,M-1|0,T+1|0,3),t7(r,t,j,v1,k1,E1,M,T+1|0,5),t7(r,t,j,v1,k1,E1,M+1|0,T+1|0,1)}while(O<r)}while(L<t);return R};var i7;function iI(){return i7}function v5(){}s(v5).s10=function(){return m2(f0([`0 FILE 3811.dat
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
`]),"")};var f5;function lI(){return f5}function l7(n,r,t,a,e,i,l,u){u=u===o?0:u,this.t10_1=n,this.u10_1=r,this.v10_1=t,this.w10_1=a,this.x10_1=e,this.y10_1=i,this.z10_1=l,this.a11_1=u}function y_(n,r,t){this.b11_1=n,this.c11_1=r,this.d11_1=t}function b_(n,r){this.e11_1=n,this.f11_1=r}function E_(n,r,t,a,e,i){this.g11_1=n,this.h11_1=r,this.i11_1=t,this.j11_1=a,this.k11_1=e,this.l11_1=i}function o5(n){var r=n.m11_1,t=ma;return xe("files",1,t,Hp(),null),r.q1()}function _5(n,r){var t=n.n11_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var l;n:{var u=o5(s2()),v=r.toLowerCase();if(!u.r1(v)){l=null;break n}var f=new yr,_=new I6,h=new yr,c=new I6,d=new yr,g=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=s2(),p=r.toLowerCase();B_(k,p,g,16,f,_,h,c,d,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),y=f.a4(),b=0;b<y.length;){var I=0;if(I<3)do{var B=I;I=I+1|0,y[b+B|0]<m[B]&&(m[B]=y[b+B|0]),y[b+B|0]>m[B+3|0]&&(m[B+3|0]=y[b+B|0])}while(I<3);b=b+3|0}l=new E_(y,_.a4(),h.a4(),c.a4(),d.a4(),m)}var C=l;t.r2(a,C),i=C}else i=e;return i}function B_(n,r,t,a,e,i,l,u,v,f){var _=o5(n).t1(r),h;if(_==null)return F;h=_;var c=h;if(f>12)return F;var d=c.j();n:for(;d.k();){var g=d.l(),k=Yn(g,w4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var y=p;m[y]=dt(k.n(2+y|0)),p=p+1|0}var b=m,I=new Float64Array(12);I[0]=$a(t,b[0],b[1],b[2]),I[1]=Ya(t,b[0],b[1],b[2]),I[2]=Qa(t,b[0],b[1],b[2]);var B=0;if(B<3)do{var C=B;B=B+1|0;var A=0;if(A<3)do{var q=A;A=A+1|0,I[(3+w(C,3)|0)+q|0]=t[3+w(C,3)|0]*b[3+q|0]+t[(3+w(C,3)|0)+1|0]*b[6+q|0]+t[(3+w(C,3)|0)+2|0]*b[9+q|0]}while(A<3)}while(B<3);B_(n,m2(k.o1(14,k.o())," "),I,c5(a,k.n(1)),e,i,l,u,v,f+1|0);break;case"2":if(k.o()<8)continue n;for(var x=0,j=new Float64Array(6);x<6;){var R=x;j[R]=dt(k.n(2+R|0)),x=x+1|0}var L=j;l.y11($a(t,L[0],L[1],L[2])),l.y11(Ya(t,L[0],L[1],L[2])),l.y11(Qa(t,L[0],L[1],L[2])),l.y11($a(t,L[3],L[4],L[5])),l.y11(Ya(t,L[3],L[4],L[5])),l.y11(Qa(t,L[3],L[4],L[5])),u.z11(c5(a,k.n(1)));break;case"3":case"4":var T=k.n(0)==="3"?3:4;if(k.o()<(2+w(T,3)|0))continue n;for(var O=0,M=w(T,3),N=new Float64Array(M);O<M;){var G=O;N[G]=dt(k.n(2+G|0)),O=O+1|0}var U=N,z=c5(a,k.n(1)),X=0,K=T-2|0;if(X<K)do{var Z=X;X=X+1|0;for(var $=new Int32Array([0,Z+1|0,Z+2|0]),Y=0,J=$.length;Y<J;){var H=$[Y];Y=Y+1|0,e.y11($a(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0])),e.y11(Ya(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0])),e.y11(Qa(t,U[w(H,3)],U[w(H,3)+1|0],U[w(H,3)+2|0]))}}while(X<K);var Q=0,e1=T-2|0;if(Q<e1)do{var n1=Q;Q=Q+1|0,i.z11(z)}while(Q<e1);break;case"5":if(k.o()<14)continue n;for(var l1=0,S=new Float64Array(12);l1<12;){var s1=l1;S[s1]=dt(k.n(2+s1|0)),l1=l1+1|0}var a1=S,i1=0;if(i1<4)do{var _1=i1;i1=i1+1|0,v.y11($a(t,a1[w(_1,3)],a1[w(_1,3)+1|0],a1[w(_1,3)+2|0])),v.y11(Ya(t,a1[w(_1,3)],a1[w(_1,3)+1|0],a1[w(_1,3)+2|0])),v.y11(Qa(t,a1[w(_1,3)],a1[w(_1,3)+1|0],a1[w(_1,3)+2|0]))}while(i1<4);break}}}function Fp(n,r,t){return Op(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function Op(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((w(t,3)+255|0)/4|0)<<16|((w(a,3)+255|0)/4|0)<<8|((w(e,3)+255|0)/4|0)}function Dp(n,r,t,a,e,i,l){var u=r[1]-r[0],v=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],d=v*c-f*h,g=f*_-u*c,k=u*h-v*_,p=d*d+g*g+k*k,m=Math.sqrt(p);if(m===0)return 6;d=d/m,g=g/m,k=k/m;var y=-.48*e+.36*i,b=-.8*l,I=(-.48*i-.36*e)*l,B=d*y+g*b+k*I;B<0&&(B=-B);var C=z1(B*8+.5);return C>8?8:C}function Np(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,l=(r>>8&255)*e,u=(r&255)*e;return a&&(i=i*.42+255*.58,l=l*.42+255*.58,u=u*.42+255*.58),h5(n,i)<<16|h5(n,l)<<8|h5(n,u)}function h5(n,r){var t=z1(r+.5);return t<0?0:t>255?255:t}function zp(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function Gp(n,r,t,a,e,i,l,u,v,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return F;var c=r[0],d=r[1],g=r[2],k=Math.min(c,d,g),p=z1(k),m=r[0],y=r[1],b=r[2],I=Math.max(m,y,b),B=z1(I)+1|0,C=t[0],A=t[1],q=t[2],x=Math.min(C,A,q),j=z1(x),R=t[0],L=t[1],T=t[2],O=Math.max(R,L,T),M=z1(O)+1|0;p<0&&(p=0),j<0&&(j=0),B>(e-1|0)&&(B=e-1|0),M>(i-1|0)&&(M=i-1|0);var N=j,G=M;if(N<=G)do{var U=N;N=N+1|0;var z=U+.5,X=p,K=B;if(X<=K)n:do{var Z=X;X=X+1|0;var $=Z+.5,Y=(r[2]-r[1])*(z-t[1])-(t[2]-t[1])*($-r[1]),J=(r[0]-r[2])*(z-t[2])-(t[0]-t[2])*($-r[2]),H=(r[1]-r[0])*(z-t[0])-(t[1]-t[0])*($-r[0]);if(h<0&&(Y=-Y,J=-J,H=-H),Y<0||J<0||H<0)continue n;var Q=Y+J+H;if(Q===0)continue n;var e1=(Y*a[0]+J*a[1]+H*a[2])/Q,n1=w(U,e)+Z|0;e1<l[n1]&&(l[n1]=e1,u[n1]=f,v[n1]=_)}while(Z!==K)}while(U!==G)}function I_(n,r,t,a,e,i,l,u,v,f,_,h){var c=e-r,d=Math.abs(c),g=i-t,k=Math.abs(g),p=Math.max(d,k),m=z1(p*2)+1|0,y=0;if(y<=m)n:do{var b=y;y=y+1|0;var I=b/m,B=z1(r+(e-r)*I),C=z1(t+(i-t)*I);if(B<0||C<0||B>=u||C>=v)continue n;var A=a+(l-a)*I,q=w(C,u)+B|0;A<=f[q]+1.5&&(_[q]=h)}while(b!==m)}function Wp(n,r,t,a){var e=X0(),i=new I6,l=new Int8Array(r.length),u=0,v=r.length-1|0;if(u<=v)do{var f=u;u=u+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.x11_1>=256)_=Up(n,_,i),h=U0(e.t1(_));else{h=i.x11_1;var c=_,d=h;e.r2(c,d),i.z11(_)}l[f]=u4(h)}while(u<=v);return new ie(t,a,i.a4(),l)}function Up(n,r,t){var a=t.n(0),e=2147483647,i=0,l=t.x11_1;if(i<l)do{var u=i;i=i+1|0;var v=t.n(u),f=(v>>16&255)-(r>>16&255)|0,_=(v>>8&255)-(r>>8&255)|0,h=(v&255)-(r&255)|0,c=(w(f,f)+w(_,_)|0)+w(h,h)|0;c<e&&(e=c,a=v)}while(i<l);return a}function yr(){this.u11_1=new Float64Array(256),this.v11_1=0}s(yr).y11=function(n){this.v11_1===this.u11_1.length&&(this.u11_1=Ql(this.u11_1,w(this.v11_1,2)));var r=this.u11_1,t=this.v11_1;this.v11_1=t+1|0,r[t]=n},s(yr).a4=function(){return Ql(this.u11_1,this.v11_1)};function I6(){this.w11_1=new Int32Array(64),this.x11_1=0}s(I6).z11=function(n){this.x11_1===this.w11_1.length&&(this.w11_1=ca(this.w11_1,w(this.x11_1,2)));var r=this.w11_1,t=this.x11_1;this.x11_1=t+1|0,r[t]=n},s(I6).n=function(n){return this.w11_1[n]},s(I6).a4=function(){return ca(this.w11_1,this.x11_1)};function Xp(){for(var n=X0(),r="",t=V(),a=Yn(f5.s10(),w4([10])).j();a.k();){var e=a.l();if(Kn(e,"0 FILE ")){var i=r;if(I1(i)>0){var l=r,u=t;n.r2(l,u)}var v=Ze(e,7);r=t1(_4(E2(v)?v:o1())),t=V()}else b8(e)||t.i(e)}var f=r;if(I1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function Hp(){return _a(function(n){return o5(n)},1,0,0)}function $a(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function Ya(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function Qa(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function c5(n,r){var t=H0(r),a=t??16;return a===16?n:a}function W3(n,r,t,a,e){return a*n+e*r*t}function U3(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function C6(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function C_(n,r,t,a,e,i,l,u,v,f){var _=W3(e,i,l,u,f),h=U3(i,l,e,u,v,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function A_(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function Kp(n,r,t,a,e,i,l){return function(u,v,f){return C_(n,r,t,a,e,i,l,u,v,f),F}}function Jp(n,r,t,a,e,i,l,u){return function(v,f,_){return C_(r,t,a,e,i,l,u,n.v10_1+n.y10_1[0]*v+n.y10_1[1]*f+n.y10_1[2]*_,n.w10_1+n.y10_1[3]*v+n.y10_1[4]*f+n.y10_1[5]*_,n.x10_1+n.y10_1[6]*v+n.y10_1[7]*f+n.y10_1[8]*_),F}}function Ut(){d5=this;var n=this;n.m11_1=Ue(Xp),this.n11_1=X0(),this.o11_1=.8,this.p11_1=.6,this.q11_1=.8,this.r11_1=.6,this.s11_1=16777215,this.t11_1=14722342}s(Ut).a12=function(n,r,t,a,e,i){var l=a?-1:1,u=.8,v=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)A_(e,Kp(f,_,h,c,u,l,v));else{var d=n.j();n:for(;d.k();){var g=d.l(),k=_5(this,g.t10_1),p;if(k==null)continue n;p=k;var m=p;A_(m.l11_1,Jp(g,f,_,h,c,u,l,v))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var y=12,b=r-y*2,I=_._v-f._v,B=b/Math.max(I,1),C=t-y*2,A=c._v-h._v,q=C/Math.max(A,1),x=Math.min(B,q),j=(r-(_._v-f._v)*x)/2-f._v*x,R=(t-(c._v-h._v)*x)/2-h._v*x,L=w(r,t),T=0,O=new Float64Array(L);T<L;)O[T]=17976931348623157e292,T=T+1|0;for(var M=O,N=0,G=new Int32Array(L);N<L;)G[N]=16777215,N=N+1|0;for(var U=G,z=0,X=new Int32Array(L);z<L;)X[z]=-1,z=z+1|0;for(var K=X,Z=new Float64Array(3),$=new Float64Array(3),Y=new Float64Array(3),J=new Float64Array(3),H=new Float64Array(3),Q=new Float64Array(3),e1=V(),n1=0,l1=n.j();l1.k();){var S=l1.l(),s1=n1;n1=s1+1|0;var a1=R0(s1);n:{var i1=_5(s2(),S.t10_1),_1;if(i1==null)break n;_1=i1;for(var v1=_1,k1=S.z10_1===0||S.z10_1===2,E1=v1.g11_1,f1=0,g1=0;f1<E1.length;){var B1=0;if(B1<3)do{var h1=B1;B1=B1+1|0;var p1=E1[f1+w(h1,3)|0],j1=E1[(f1+w(h1,3)|0)+1|0],d1=E1[(f1+w(h1,3)|0)+2|0];J[h1]=S.v10_1+S.y10_1[0]*p1+S.y10_1[1]*j1+S.y10_1[2]*d1,H[h1]=S.w10_1+S.y10_1[3]*p1+S.y10_1[4]*j1+S.y10_1[5]*d1,Q[h1]=S.x10_1+S.y10_1[6]*p1+S.y10_1[7]*j1+S.y10_1[8]*d1,Z[h1]=W3(u,l,v,J[h1],Q[h1])*x+j,$[h1]=U3(l,v,u,J[h1],H[h1],Q[h1])*x+R,Y[h1]=C6(v,l,u,J[h1],H[h1],Q[h1])}while(B1<3);var S1=v1.h11_1[g1],R1=Fp(s2(),S1,S.u10_1),x1=Dp(s2(),J,H,Q,u,v,l);Gp(s2(),Z,$,Y,r,t,M,U,K,Np(s2(),R1,x1,k1),a1),f1=f1+9|0,g1=g1+1|0}var y1=zp(s2(),S.u10_1,k1),w1=v1.i11_1;for(f1=0;f1<w1.length;){s2();var c1=w1[f1],L1=w1[f1+1|0],Z1=w1[f1+2|0],i0=S.v10_1+S.y10_1[0]*c1+S.y10_1[1]*L1+S.y10_1[2]*Z1,a0=S.w10_1+S.y10_1[3]*c1+S.y10_1[4]*L1+S.y10_1[5]*Z1,n0=S.x10_1+S.y10_1[6]*c1+S.y10_1[7]*L1+S.y10_1[8]*Z1,V1=W3(u,l,v,i0,n0)*x+j,c0=U3(l,v,u,i0,a0,n0)*x+R,F1=C6(v,l,u,i0,a0,n0),e0=new u2(V1,c0,F1),U1=e0.qb(),J1=e0.rb(),l0=e0.tf();s2();var u0=w1[f1+3|0],s0=w1[f1+4|0],p0=w1[f1+5|0],q0=S.v10_1+S.y10_1[0]*u0+S.y10_1[1]*s0+S.y10_1[2]*p0,v0=S.w10_1+S.y10_1[3]*u0+S.y10_1[4]*s0+S.y10_1[5]*p0,z0=S.x10_1+S.y10_1[6]*u0+S.y10_1[7]*s0+S.y10_1[8]*p0,y0=W3(u,l,v,q0,z0)*x+j,w0=U3(l,v,u,q0,v0,z0)*x+R,d0=C6(v,l,u,q0,v0,z0),B0=new u2(y0,w0,d0),I0=B0.qb(),r2=B0.rb(),A2=B0.tf();I_(s2(),U1,J1,l0,I0,r2,A2,r,t,M,U,y1),f1=f1+6|0}var _0=v1.k11_1;for(f1=0;f1<_0.length;){s2();var P0=_0[f1],G0=_0[f1+1|0],Q0=_0[f1+2|0],K0=S.v10_1+S.y10_1[0]*P0+S.y10_1[1]*G0+S.y10_1[2]*Q0,Z0=S.w10_1+S.y10_1[3]*P0+S.y10_1[4]*G0+S.y10_1[5]*Q0,L0=S.x10_1+S.y10_1[6]*P0+S.y10_1[7]*G0+S.y10_1[8]*Q0,v2=W3(u,l,v,K0,L0)*x+j,x2=U3(l,v,u,K0,Z0,L0)*x+R,t4=C6(v,l,u,K0,Z0,L0),F0=new u2(v2,x2,t4);s2();var f2=_0[f1+3|0],o2=_0[f1+4|0],q2=_0[f1+5|0],J0=S.v10_1+S.y10_1[0]*f2+S.y10_1[1]*o2+S.y10_1[2]*q2,G2=S.w10_1+S.y10_1[3]*f2+S.y10_1[4]*o2+S.y10_1[5]*q2,W2=S.x10_1+S.y10_1[6]*f2+S.y10_1[7]*o2+S.y10_1[8]*q2,P2=W3(u,l,v,J0,W2)*x+j,_2=U3(l,v,u,J0,G2,W2)*x+R,M2=C6(v,l,u,J0,G2,W2),h2=new u2(P2,_2,M2);s2();var a4=_0[f1+6|0],p2=_0[f1+7|0],Y2=_0[f1+8|0],$0=S.v10_1+S.y10_1[0]*a4+S.y10_1[1]*p2+S.y10_1[2]*Y2,U2=S.w10_1+S.y10_1[3]*a4+S.y10_1[4]*p2+S.y10_1[5]*Y2,L2=S.x10_1+S.y10_1[6]*a4+S.y10_1[7]*p2+S.y10_1[8]*Y2,Z4=W3(u,l,v,$0,L2)*x+j,dn=U3(l,v,u,$0,U2,L2)*x+R,wn=C6(v,l,u,$0,U2,L2),V4=new u2(Z4,dn,wn);s2();var z4=_0[f1+9|0],C4=_0[f1+10|0],d4=_0[f1+11|0],G4=S.v10_1+S.y10_1[0]*z4+S.y10_1[1]*C4+S.y10_1[2]*d4,F2=S.w10_1+S.y10_1[3]*z4+S.y10_1[4]*C4+S.y10_1[5]*d4,A4=S.x10_1+S.y10_1[6]*z4+S.y10_1[7]*C4+S.y10_1[8]*d4,Ur=W3(u,l,v,G4,A4)*x+j,ra=U3(l,v,u,G4,F2,A4)*x+R,Xr=C6(v,l,u,G4,F2,A4),L6=new u2(Ur,ra,Xr),n6=(h2.qf_1-F0.qf_1)*(V4.rf_1-F0.rf_1)-(h2.rf_1-F0.rf_1)*(V4.qf_1-F0.qf_1),Hr=(h2.qf_1-F0.qf_1)*(L6.rf_1-F0.rf_1)-(h2.rf_1-F0.rf_1)*(L6.qf_1-F0.qf_1);n6*Hr>0&&I_(s2(),F0.qf_1,F0.rf_1,F0.sf_1,h2.qf_1,h2.rf_1,h2.sf_1,r,t,M,U,y1),f1=f1+12|0}if(i&&S.z10_1===1&&S.a11_1>0){var c3=v1.l11_1,Tn=(c3[0]+c3[3])/2,r6=c3[1],Ln=(c3[2]+c3[5])/2;s2();var gn=S.v10_1+S.y10_1[0]*Tn+S.y10_1[1]*r6+S.y10_1[2]*Ln,Fn=S.w10_1+S.y10_1[3]*Tn+S.y10_1[4]*r6+S.y10_1[5]*Ln,d3=S.x10_1+S.y10_1[6]*Tn+S.y10_1[7]*r6+S.y10_1[8]*Ln,ta=W3(u,l,v,gn,d3)*x+j,pe=U3(l,v,u,gn,Fn,d3)*x+R,aa=C6(v,l,u,gn,Fn,d3),Kr=new u2(ta,pe,aa),t6=Kr.qb(),Jr=Kr.rb();t6>6&&Jr>6&&t6<(r-6|0)&&Jr<(t-6|0)&&e1.i(new y_(t6/r,Jr/t,S.a11_1))}}}var me=z6(L),F6=0;if(F6<t)do{var ea=F6;F6=F6+1|0;var ia=0;if(ia<r)n:do{var y7=ia;ia=ia+1|0;var $r=w(ea,r)+y7|0,Yr=K[$r];if(Yr<0||n.n(Yr).z10_1!==1)continue n;var la=!1;(y7===0||K[$r-1|0]!==Yr||y7===(r-1|0)||K[$r+1|0]!==Yr||ea===0||K[$r-r|0]!==Yr||ea===(t-1|0)||K[$r+r|0]!==Yr)&&(la=!0),la&&(me[$r]=!0)}while(ia<r)}while(F6<t);var ua=0;if(ua<L)do{var On=ua;if(ua=ua+1|0,me[On]){U[On]=14722342;var xh=On%r|0;(xh+1|0)<r&&K[On+1|0]!==K[On]&&(U[On+1|0]=14722342),(On+r|0)<L&&K[On+r|0]!==K[On]&&(U[On+r|0]=14722342)}}while(ua<L);return new b_(Wp(this,U,r,t),e1)},s(Ut).b12=function(n,r,t,a,e,i,l){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,l===o?this.a12(n,r,t,a,e,i):l.a12.call(this,n,r,t,a,e,i)},s(Ut).c12=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=_5(this,a.t10_1),i;if(e==null)continue n;i=e;var l=i,u=0;if(u<8)do{var v=u;u=u+1|0;var f=(v&1)===0?l.l11_1[0]:l.l11_1[3],_=(v&2)===0?l.l11_1[1]:l.l11_1[4],h=(v&4)===0?l.l11_1[2]:l.l11_1[5],c=a.v10_1+a.y10_1[0]*f+a.y10_1[1]*_+a.y10_1[2]*h,d=a.w10_1+a.y10_1[3]*f+a.y10_1[4]*_+a.y10_1[5]*h,g=a.x10_1+a.y10_1[6]*f+a.y10_1[7]*_+a.y10_1[8]*h;c<r[0]&&(r[0]=c),d<r[1]&&(r[1]=d),g<r[2]&&(r[2]=g),c>r[3]&&(r[3]=c),d>r[4]&&(r[4]=d),g>r[5]&&(r[5]=g)}while(u<8)}return r},s(Ut).d12=function(n,r,t){for(var a=this.c12(n),e=t?-1:1,i=.8,l=.6,u=a[0],v=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var d=_[h];h=h+1|0;for(var g=new Float64Array([a[2],a[5]]),k=0,p=g.length;k<p;){var m=g[k];k=k+1|0;var y=-(-d*l+m*e*i)*.6;y>f&&(f=y,u=d,v=m)}}var b=r*20,I=u===a[0]?a[0]:a[3]-b,B=v===a[2]?a[2]:a[5]-b;return new Float64Array([I,a[1],B,I+b,a[4],B+b])};var d5;function s2(){return d5==null&&new Ut,d5}function u7(){w5=this;var n=this;n.e12_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.f12_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.g12_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.h12_1=[this.e12_1,this.f12_1,e,i]}s(u7).i12=function(n,r,t,a,e,i){var l=W().zk_1.t1(n.to_1),u;l==null?u=null:u=l.oh_1<<16|l.ph_1<<8|l.qh_1;var v=u,f=v??1780276,_=Q1.o12(n.so_1);if(n.ap_1>=0)return new l7(_,f,w((w(2,n.uo_1)+1|0)-r|0,10),n.yo_1,w(t-(w(2,n.vo_1)+1|0)|0,10),this.h12_1[n.ap_1],a,e);var h=i?0:w(t-(w(2,n.vo_1)+n.xo_1|0)|0,10);return new l7(_,f,w((w(2,n.uo_1)+n.wo_1|0)-r|0,10),n.yo_1,h,n.cp_1?this.g12_1:n.bp_1||n.xo_1>n.wo_1?this.f12_1:this.e12_1,a,e)},s(u7).p12=function(n,r,t,a){var e=n.length>4?n[4]:86,i=W().zk_1.t1(e),l;i==null?l=null:l=i.oh_1<<16|i.ph_1<<8|i.qh_1;var u=l,v=u??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var d=n[0];d<(n[0]+n[2]|0);)h.i(new l7(_,v,w(w(2,d+(f/2|0)|0)-r|0,10),8,w(t-w(2,c+(f/2|0)|0)|0,10),this.e12_1,a)),d=d+f|0;c=c+f|0}return h};var w5;function X3(){return w5==null&&new u7,w5}function j0(n,r){var t=x0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+vn(i.toString(),2,48)}function Za(n,r,t){n.r12_1.s6(g5(n,r,16)).t6(32).s6(g5(n,r,8)).t6(32).s6(g5(n,r,0)).t6(32).s6(t).t6(10)}function g5(n,r,t){return j0(n,(r>>t&255)/255)}function s7(n,r,t,a,e,i,l){n.r12_1.s6(j0(n,r)).t6(32).s6(j0(n,t)).t6(32).s6(j0(n,a)).t6(32).s6(j0(n,e)).t6(32).s6(j0(n,i)).t6(32).s6(j0(n,l)).s6(" c ")}function cn(n){this.q12_1=n,this.r12_1=h6(16384),this.s12_1=V()}s(cn).t12=function(n,r,t,a,e){var i=this.s12_1,l;n:{for(var u=0,v=i.j();v.k();){var f=v.l();if(f===n){l=u;break n}u=u+1|0}l=-1}var _=l;_<0&&(this.s12_1.i(n),_=this.s12_1.o()-1|0),this.u12("P"+(_+1|0),r,t,a,e)},s(cn).v12=function(n,r,t,a,e){Za(this,e,"rg"),this.r12_1.s6(j0(this,n)).t6(32).s6(j0(this,this.q12_1-r-a)).t6(32).s6(j0(this,t)).t6(32).s6(j0(this,a)).s6(` re f
`)},s(cn).w12=function(n,r,t,a,e,i){Za(this,e,"RG"),this.r12_1.s6(j0(this,i)).s6(" w ").s6(j0(this,n)).t6(32).s6(j0(this,this.q12_1-r-a)).t6(32).s6(j0(this,t)).t6(32).s6(j0(this,a)).s6(` re S
`)},s(cn).x12=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.w12(n,r,t,a,e,i),u=F):u=l.w12.call(this,n,r,t,a,e,i),u},s(cn).y12=function(n,r,t,a,e,i){Za(this,e,"RG"),this.r12_1.s6(j0(this,i)).s6(" w ").s6(j0(this,n)).t6(32).s6(j0(this,this.q12_1-r)).s6(" m ").s6(j0(this,t)).t6(32).s6(j0(this,this.q12_1-a)).s6(` l S
`)},s(cn).z12=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.y12(n,r,t,a,e,i),u=F):u=l.y12.call(this,n,r,t,a,e,i),u},s(cn).a13=function(n,r,t,a){var e=t*.5523,i=this.q12_1-r;Za(this,a,"rg"),this.r12_1.s6(j0(this,n+t)).t6(32).s6(j0(this,i)).s6(" m "),s7(this,n+t,i+e,n+e,i+t,n,i+t),s7(this,n-e,i+t,n-t,i+e,n-t,i),s7(this,n-t,i-e,n-e,i-t,n,i-t),s7(this,n+e,i-t,n+t,i-e,n+t,i),this.r12_1.s6(`h f
`)},s(cn).b13=function(n,r,t,a,e,i,l,u){var v=t;if(u>0&&Xt().d13(v,a,i)>u){n:for(;;){var f,_=v;if(I1(_)>0?f=Xt().d13(v+"...",a,i)>u:f=!1,!f)break n;v=_c(v,1)}var h=v;v=t1(Jg(E2(h)?h:o1()))+"..."}var c=l?n-Xt().d13(v,a,i)/2:n;Za(this,e,"rg"),this.r12_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(j0(this,a)).s6(" Tf ").s6(j0(this,c)).t6(32).s6(j0(this,this.q12_1-r)).s6(" Td <").s6(Xt().e13(v)).s6(`> Tj ET
`)},s(cn).f13=function(n,r,t,a,e,i,l,u,v){e=e===o?1119e3:e,i=i===o?!1:i,l=l===o?!1:l,u=u===o?0:u;var f;return v===o?(this.b13(n,r,t,a,e,i,l,u),f=F):f=v.b13.call(this,n,r,t,a,e,i,l,u),f},s(cn).u12=function(n,r,t,a,e){this.r12_1.s6("q ").s6(j0(this,a)).s6(" 0 0 ").s6(j0(this,e)).t6(32).s6(j0(this,r)).t6(32).s6(j0(this,this.q12_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function v7(){k5=this;var n=this;n.c13_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}s(v7).d13=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var l=C1(n,e);e=e+1|0;var u=a,v=this.c13_1,f=j2(l)-32|0,_;0<=f&&f<=(v.length-1|0)?_=v[f]:_=600,a=u+_|0}return a/1e3*r*(t?1.07:1)},s(v7).e13=function(n){for(var r=w(n.length,2),t=h6(r),a=0,e=n.length;a<e;){var i=C1(n,a);a=a+1|0;var l,u,v=j2(i);if(32<=v&&v<=126)u=!0;else{var f=j2(i);u=160<=f?f<=255:!1}u?l=j2(i):i===8211?l=150:i===8212?l=151:i===8226?l=149:l=63;var _=l;t.s6(vn(Y6(_,16),2,48))}return t.toString()};var k5;function Xt(){return k5==null&&new v7,k5}function br(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function p5(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function Va(n,r){var t=x0(r*100);return"$"+(t/100|0)+"."+vn((t%100|0).toString(),2,48)}function f7(n){this.g13_1=n,this.h13_1=V()}s(f7).i13=function(){var n=new cn(792);return this.h13_1.i(n),n};function $p(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function Ht(){this.j13_1=X0()}s(Ht).k13=function(n,r){var t=this.j13_1,a=E(n,r),e=t.t1(a),i;if(e==null){var l=new A0(n,r,0,0,n.mj_1,n.nj_1,0,0),u=s2().b12(J2(X3().i12(l,n.mj_1,n.nj_1,3,0,!1)),180,130).e11_1;t.r2(a,u),i=u}else i=e;return i};function x_(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return o0();var e=a,i=Nn(x4(0,t),e),l=V(),u=i.v_1,v=i.w_1,f=i.x_1;if(f>0&&u<=v||f<0&&v<=u)do{var _=u;u=u+f|0;var h=_,c=Nn(x4(0,r),e),d=M1(O1(c,10)),g=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&g<=k||p<0&&k<=g)do{var m=g;g=g+p|0;var y=m,b=new Int32Array([y,h,e,e,86]);d.i(b)}while(m!==k);var I=d;K4(l,I)}while(_!==v);return l}function m5(n,r,t,a,e,i){i=i===o?7.5:i,r.a13(t,a,i+1.2,16777215),r.a13(t,a,i,1976635),r.f13(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function q_(n,r,t,a,e,i,l,u,v,f,_,h,c,d){_=_===o?null:_,c=c===o?!1:c,d=d===o?new Ht:d;for(var g=V(),k=t.j();k.k();){var p=k.l();p.zo_1===a&&g.i(p)}for(var m=g,y=M1(O1(m,10)),b=m.j();b.k();){var I=b.l(),B=I.yo_1;y.i(B)}var C=a6(y),A=a===4?O6(C):Xh(C),q;if(e)q=J2(m);else{for(var x=M1(O1(A,10)),j=A.j();j.k();){for(var R=j.l(),L=V(),T=m.j();T.k();){var O=T.l();O.yo_1===R&&L.i(O)}x.i(L)}q=x}for(var M=q,N=V(),G=t.j();G.k();){var U=G.l();U.zo_1<a&&N.i(U)}var z=A7(N),X=_??0,K;if(c){var Z;n:{var $;if(D(t,N1)?$=t.m():$=!1,$){Z=!1;break n}for(var Y=t.j();Y.k();){var J=Y.l();if(J.zo_1===1&&J.yo_1===0){Z=!0;break n}}Z=!1}K=Z}else K=!1;var H=K,Q=u.m()&&H?x_(n,i,l):u,e1;if(H&&a===1&&_!=null?e1=!Q.m():e1=!1,e1){var n1=r.i13();n1.f13(40,52,"Step "+X+": Lay the baseplates on the back ring",17,o,!0,o,532),n1.f13(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var l1=M1(O1(z,10)),S=z.j();S.k();){var s1=S.l(),a1=X3().i12(s1,i,l,0,0,!1);l1.i(a1)}for(var i1=l1,_1=V(),v1=Q.j();v1.k();){var k1=v1.l(),E1=X3().p12(k1,i,l,1);K4(_1,E1)}for(var f1=X2(i1,_1),g1=M0(),B1=Q.j();B1.k();){var h1=B1.l(),p1=h1[2]===48?"48 x 48 baseplate":h1[2]===32?"32 x 32 baseplate":"16 x 16 plate",j1=g1.t1(p1),d1=(j1??0)+1|0;g1.r2(p1,d1)}var S1=g1.w1();n1.f13(40,96,m2(S1,"   ",o,o,o,o,im),11,o,!0),P_(n,n1,f1,112,!1,null),n1.f13(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),X=X+1|0}for(var R1=0,x1=M.j();x1.k();){var y1=x1.l(),w1=R1;R1=w1+1|0;var c1=R0(w1),L1=r.i13(),Z1=v;if(_!=null&&(Z1=Ve(v,"Step "+_,"Step "+X)),M.o()>1){var i0=Z1;Z1=i0+(a===2?" (course "+(c1+1|0)+" of "+M.o()+")":a===3?"":" (part "+(c1+1|0)+" of "+M.o()+")")}L1.f13(40,52,Z1,17,o,!0,o,532);var a0=f;M.o()>1&&c1>0&&a===2&&(a0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),L1.f13(40,70,a0,9.5,4937059,o,o,532);var n0=y5(Y4,y1);if(e){var V1=14*((n0.o()+1|0)/2|0)+40,c0=S_(Y4,L1,t,y1,z,i,l,u,40,96,532,696-V1-60,h),F1=c0+24;L1.f13(40,F1,"Parts for this step",10.5,o,!0),F1=F1+16;for(var e0=0,U1=n0.j();U1.k();){var J1=U1.l(),l0=e0;e0=l0+1|0;var u0=R0(l0),s0=40+(u0%2|0)*(532/2),p0=F1+w(u0/2|0,14),q0=h.t1(E(J1.l13_1,J1.m13_1.eh_1));L1.f13(s0,p0,""+(q0??0),9.5,o,!0),L1.v12(s0+20,p0-9,15,11,br(Y4,J1.m13_1)),L1.x12(s0+20,p0-9,15,11,13751771),L1.f13(s0+40,p0,"x"+J1.n13_1+"  "+J1.l13_1.jj_1+" "+J1.l13_1.kj_1+", "+w2().sr(J1.m13_1),8.5,o,o,o,532/2-46)}L1.f13(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059)}else{var v0=6,z0=532/v0,y0=((n0.o()+v0|0)-1|0)/v0|0,w0=84,d0=y0*70+8;L1.v12(40,w0,532,d0,15987958);for(var B0=0,I0=n0.j();I0.k();){var r2=I0.l(),A2=B0;B0=A2+1|0;var _0=R0(A2),P0=40+(_0%v0|0)*z0,G0=w0+6+(_0/v0|0)*70;L1.t12(d.k13(r2.l13_1,r2.m13_1.eh_1),P0+(z0-66)/2,G0,66,48);var Q0=Y4,K0=P0+12,Z0=G0+9,L0=h.t1(E(r2.l13_1,r2.m13_1.eh_1));m5(Q0,L1,K0,Z0,L0??0),L1.f13(P0+z0/2,G0+62,""+r2.n13_1+"x",11,o,!0,!0)}var v2;if(a===4)v2=!0;else{var x2;!c&&a<=1?x2=!u.m():x2=!1,v2=x2}var t4=v2,F0=H?a>=1:!0,f2;if(F0){for(var o2=V(),q2=Q.j();q2.k();){var J0=q2.l(),G2=X3().p12(J0,i,l,2);K4(o2,G2)}f2=o2}else f2=o0();for(var W2=f2,P2=M1(O1(z,10)),_2=z.j();_2.k();){var M2=_2.l(),h2=X3().i12(M2,i,l,0,0,!1);P2.i(h2)}for(var a4=X2(W2,P2),p2=M1(O1(y1,10)),Y2=y1.j();Y2.k();){var $0=Y2.l(),U2=X3(),L2=h.t1(E($0.so_1,$0.to_1)),Z4=U2.i12($0,i,l,1,L2??0,!1);p2.i(Z4)}for(var dn=X2(a4,p2),wn=Y4,V4=w0+d0+10,z4=M1(O1(y1,10)),C4=y1.j();C4.k();){var d4=C4.l(),G4=X3().i12(d4,i,l,1,0,!1);z4.i(G4)}P_(wn,L1,dn,V4,t4,z4),L1.f13(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059)}K4(z,y1),X=X+1|0}return X}function P_(n,r,t,a,e,i){var l=736-a,u=l*.52,v=l-u-8,f=532,_=s2().b12(t,z1(f*2.4),z1(u*2.4),e);r.t12(_.e11_1,40,a,f,u);var h;if(i==null)h=null;else{var c=s2().c12(i),d;c[3]-c[0]<=400&&c[5]-c[2]<=400?d=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):d=null,h=d}var g=h,k=g??s2().d12(t,8,e),p=a+u+8,m=s2().a12(t,z1(f*2),z1(v*2),e,k,!0);r.x12(40,p,f,v,13751771),r.t12(m.e11_1,40,p,f,v);for(var y=m.f11_1.j();y.k();){var b=y.l();m5(n,r,40+b.b11_1*f,p+b.c11_1*v,b.d11_1,6.5)}}function M_(n,r,t){this.l13_1=n,this.m13_1=r,this.n13_1=t}function y5(n,r){for(var t=M0(),a=r.j();a.k();){var e=a.l(),i=E(e.so_1,e.to_1),l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}for(var v=t.w1(),f=M1(O1(v,10)),_=v.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=W().zk_1.t1(c.ac_1),k=new M_(c.zb_1,g??W().al_1,d);f.i(k)}var p=lm,m=new Er(p);return S0(f,m)}function j_(n,r){for(var t=y5(n,r),a=M1(O1(t,10)),e=0,i=t.j();i.k();){var l=i.l(),u=e;e=u+1|0;var v=R0(u),f=E(E(l.l13_1,l.m13_1.eh_1),v+1|0);a.i(f)}return As(a)}function Yp(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function S_(n,r,t,a,e,i,l,u,v,f,_,h,c){for(var d=0,g=0,k=i-1|0,p=l-1|0,m=t.j();m.k();)for(var y=m.l(),b=H1().o13(y).j();b.k();){var I=b.l(),B=I.qb(),C=I.rb(),A=d;d=Math.min(A,B);var q=g;g=Math.min(q,C);var x=k;k=Math.max(x,B);var j=p;p=Math.max(j,C)}var R=(k-d|0)+1|0,L=(p-g|0)+1|0,T=_/R,O=h/L,M=Math.min(T,O),N=v+(_-M*R)/2-d*M,G=f-g*M;r.v12(N,G,i*M,l*M,15987958);for(var U=u.j();U.k();){var z=U.l();r.w12(N+z[0]*M,G+z[1]*M,z[2]*M,z[3]*M,10265519,.6)}r.w12(N,G,i*M,l*M,4937059,.6);var X=e.j();n:for(;X.k();){var K=X.l(),Z=W().zk_1.t1(K.to_1),$;if(Z==null)continue n;$=Z;for(var Y=$,J=H1().o13(K).j();J.k();){var H=J.l(),Q=H.qb(),e1=H.rb();r.v12(N+Q*M,G+e1*M,M+.2,M+.2,Yp(n,Y))}}var n1=M*.75,l1=Math.min(10,n1),S=a.j();n:for(;S.k();){var s1=S.l(),a1=W().zk_1.t1(s1.to_1),i1;if(a1==null)continue n;i1=a1;for(var _1=i1,v1=H1().o13(s1),k1=v1.j();k1.k();){var E1=k1.l(),f1=E1.qb(),g1=E1.rb();r.v12(N+f1*M,G+g1*M,M+.2,M+.2,br(n,_1))}if(s1.ap_1<0){if(r.w12(N+s1.uo_1*M,G+s1.vo_1*M,s1.wo_1*M,s1.xo_1*M,1119e3,.8),l1>=3){var B1=N+(s1.uo_1+s1.wo_1/2)*M,h1=G+(s1.vo_1+s1.xo_1/2)*M+l1*.36,p1=c.t1(E(s1.so_1,s1.to_1));r.f13(B1,h1,""+(p1??0),l1,p5(n,_1),!0,!0)}}else{for(var j1=v1.j();j1.k();){var d1=j1.l(),S1=d1.qb(),R1=d1.rb();r.w12(N+S1*M,G+R1*M,M,M,1119e3,.8)}if(l1>=3){var x1=N+(s1.uo_1+.5)*M,y1=G+(s1.vo_1+.5)*M+l1*.36,w1=c.t1(E(s1.so_1,s1.to_1));r.f13(x1,y1,""+(w1??0),l1,p5(n,_1),!0,!0)}}}return G+(p+1|0)*M}function Qp(n,r,t){for(var a=0,e=r.h13_1.j();e.k();){var i=e.l(),l=a;a=l+1|0;var u=R0(l);u>0&&(i.z12(40,758,572,758,13751771),i.f13(40,770,t,8,4937059,o,o,360),i.f13(512,770,"Page "+(u+1|0)+" of "+r.h13_1.o(),8,4937059))}}function Zp(n,r,t,a){r.v12(0,0,612,96,1976635),r.f13(40,46,t,24,16777215,!0,o,532),r.f13(40,72,"Building instructions",12,13358561);var e=Vp(n,a),i=532,l=470,u=l*e,v=Math.min(i,u),f=v/e,_=(612-v)/2;r.u12("Im1",_,120,v,f),r.x12(_,120,v,f,13751771);for(var h=120+f+34,c=um,d=f0([E("Size",""+a.mi_1+" x "+a.ni_1+" studs ("+c(a.mi_1)+" x "+c(a.ni_1)+" cm)"),E("Pieces",""+a.vi_1.rk_1),E("Lots",""+a.vi_1.sk_1),E("Style",a.li_1.xj_1.as_1),E("Backing",a.li_1.yj_1.wn_1),E("Estimated cost",Va(n,a.vi_1.kk_1)+" Pick a Brick, "+Va(n,a.vi_1.lk_1)+" BrickLink")]),g=0,k=d.j();k.k();){var p=k.l(),m=g;g=m+1|0;var y=R0(m),b=p.qb(),I=p.rb(),B=h+w(y,17);r.f13(40,B,b,10,4937059),r.f13(132,B,I,10,o,!0,o,440)}r.f13(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function Vp(n,r){var t=I5.p13(r);return t.zb_1/t.ac_1}function nm(n,r,t){for(var a=sm,e=vm,i=S0(t.ui_1,xa([a,e,fm(t)])),l=36,u=0,v=_l(i,l).j();v.k();){var f=v.l(),_=u;u=_+1|0;var h=R0(_),c=r.i13();c.f13(40,52,h===0?"Parts list":"Parts list (continued)",18,o,!0),c.f13(40,70,""+t.vi_1.rk_1+" pieces in "+t.vi_1.sk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var d=new Float64Array([40,70,102,144,302,440,472,506]),g=f0(["","No.","Qty","Part","Color","BL","LD","Est."]),k=92,p=0,m=g.j();m.k();){var y=m.l(),b=p;p=b+1|0;var I=R0(b);c.f13(d[I],k,y,8.5,4937059,!0)}c.z12(40,k+5,572,k+5,13751771),k=k+19;for(var B=f.j();B.k();){var C=B.l();c.v12(40,k-10,18,13,br(Y4,C.qg_1)),c.x12(40,k-10,18,13,13751771),c.f13(d[1],k,C.pg_1.rj_1?"-":C.yg_1.toString(),9,o,!0),c.f13(d[2],k,"x"+C.rg_1,9),c.f13(d[3],k,g0().ip(C.pg_1,t.li_1)+" "+g0().hp(C.pg_1,t.li_1),9,o,o,o,152),c.f13(d[4],k,w2().sr(C.qg_1),9,o,o,o,132),c.f13(d[5],k,C.qg_1.eh_1.toString(),9),c.f13(d[6],k,w2().q13(C.qg_1.eh_1).toString(),9),c.f13(d[7],k,Va(Y4,C.wg_1),9),k=k+17.5}}}function R_(n,r,t,a,e,i,l){this.r13_1=n,this.s13_1=r,this.t13_1=t,this.u13_1=a,this.v13_1=e,this.w13_1=i,this.x13_1=l}function rm(n,r){for(var t=V(),a={_v:V()},e=r.ti_1.j();e.k();){var i=e.l(),l;a._v.m()?l=!1:l=Q2(a._v).yp_1!==i.yp_1||i.zp_1,l&&b5(a,t),a._v.i(i),i.zp_1&&b5(a,t)}return b5(a,t),t}function tm(n,r,t){r.f13(40,52,"Section map",18,o,!0),r.f13(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.mi_1,l=e/t.ni_1,u=Math.min(i,l),v=(612-u*t.mi_1)/2,f=92,_=om,h=0,c=t.ni_1;if(h<c)do{var d=h;h=h+1|0;for(var g=0;g<t.mi_1;){var k=t.oi_1[w(d,t.mi_1)+g|0],p=t.yi_1,m=(p==null?null:p[w(d,t.mi_1)+g|0])===!0,y=1;n:for(;;){var b;if((g+y|0)<t.mi_1&&t.oi_1[(w(d,t.mi_1)+g|0)+y|0]===k){var I=t.yi_1;b=(I==null?null:I[(w(d,t.mi_1)+g|0)+y|0])===!0===m}else b=!1;if(!b)break n;y=y+1|0}if(!m){var B=W().zk_1.t1(k);B==null||r.v12(v+g*u,f+d*u,y*u+.2,u+.2,_(B))}g=g+y|0}}while(h<c);var C=(t.mi_1+15|0)/16|0,A=(t.ni_1+15|0)/16|0,q=0;if(q<A)do{var x=q;q=q+1|0;var j=0;if(j<C)do{var R=j;j=j+1|0;var L=w(R,16),T=w(x,16),O=t.mi_1-L|0,M=Math.min(16,O),N=t.ni_1-T|0,G=Math.min(16,N);r.w12(v+L*u,f+T*u,M*u,G*u,1119e3,1.2);var U=Math.min(M,G)*u*.34,z=Math.min(22,U),X=v+(L+M/2)*u,K=f+(T+G/2)*u;r.a13(X,K,z*.9,16777215),r.f13(X,K+z*.36,H2(wl(65,x))+(R+1|0),z,o,!0,!0)}while(j<C)}while(q<A)}function am(n,r,t,a){r.f13(40,52,a.r13_1,17,o,!0,o,532),r.f13(40,70,a.s13_1,9.5,4937059,o,o,532);var e=92,i=e/t.mi_1,l=64/t.ni_1,u=Math.min(i,l),v=572-t.mi_1*u;r.v12(v,84,t.mi_1*u,t.ni_1*u,15067115),r.v12(v+a.u13_1*u,84+a.v13_1*u,a.w13_1*u,a.x13_1*u,14034984),r.x12(v,84,t.mi_1*u,t.ni_1*u,4937059),r.f13(40,96,"Columns "+(a.u13_1+1|0)+"-"+(a.u13_1+a.w13_1|0)+", rows "+(a.v13_1+1|0)+"-"+(a.v13_1+a.x13_1|0),9.5,o,!0);for(var f=160,_=a.t13_1,h=V(),c=_.j();c.k();){var d=c.l(),g=d.cq_1;K4(h,g)}for(var k=M0(),p=h.j();p.k();){var m=p.l(),y=E(m.pg_1,m.qg_1.eh_1),b=k.t1(y),I;if(b==null){var B=V();k.r2(y,B),I=B}else I=b;var C=I;C.i(m)}var A=k.o(),q=14*((A+1|0)/2|0)+30,x=Math.min(350,q),j=792-f-x-62,R=512/a.w13_1,L=j/a.x13_1,T=Math.min(R,L),O=(612-T*a.w13_1)/2+8,M=f,N;if(Q2(a.t13_1).zp_1)N=o0();else{for(var G=a.t13_1,U=V(),z=G.j();z.k();){var X=z.l(),K=X.aq_1;K4(U,K)}N=U}var Z=N;if(Q2(a.t13_1).zp_1){r.v12(O,M,a.w13_1*T,a.x13_1*T,2830394);for(var $=t.qi_1.j();$.k();){var Y=$.l();r.w12(O+Y.ho_1*T,M+Y.io_1*T,Y.jo_1*T,Y.ko_1*T,16777215,1.2)}for(var J=t.ri_1.j();J.k();){var H=J.l(),Q=O+H.fu_1*T,e1=M+H.gu_1*T,n1=T*.32,l1=Math.max(2.5,n1);r.a13(Q,e1,l1,16765952)}}else r.v12(O,M,a.w13_1*T,a.x13_1*T,15987958);var S=N6(T*.46,4,12),s1=Z.j();n:for(;s1.k();){var a1=s1.l(),i1=O+(a1.ho_1-a.u13_1|0)*T,_1=M+(a1.io_1-a.v13_1|0)*T,v1=a1.jo_1*T,k1=a1.ko_1*T;if(g0().y13(a1.fo_1,t.li_1)){var E1=i1+v1/2,f1=_1+k1/2,g1=Math.min(v1,k1);r.a13(E1,f1,g1*.47,br(n,a1.go_1))}else r.v12(i1+.4,_1+.4,v1-.8,k1-.8,br(n,a1.go_1));var B1=t.wi_1.t1(a1.go_1.eh_1),h1;if(B1==null)continue n;h1=B1;var p1=h1,j1=0,d1=a1.ko_1;if(j1<d1)do{var S1=j1;j1=j1+1|0;var R1=0,x1=a1.jo_1;if(R1<x1)do{var y1=R1;R1=R1+1|0,r.f13(i1+(y1+.5)*T,_1+(S1+.5)*T+S*.36,p1.toString(),S,p5(n,a1.go_1),!0,!0)}while(R1<x1)}while(j1<d1)}var w1=0,c1=a.w13_1;if(w1<=c1)do{var L1=w1;w1=w1+1|0,r.y12(O+L1*T,M,O+L1*T,M+a.x13_1*T,((a.u13_1+L1|0)%4|0)===0?4937059:13751771,((a.u13_1+L1|0)%4|0)===0?.7:.25)}while(L1!==c1);var Z1=0,i0=a.x13_1;if(Z1<=i0)do{var a0=Z1;Z1=Z1+1|0,r.y12(O,M+a0*T,O+a.w13_1*T,M+a0*T,((a.v13_1+a0|0)%4|0)===0?4937059:13751771,((a.v13_1+a0|0)%4|0)===0?.7:.25)}while(a0!==i0);var n0=T*.6,V1=Math.min(7.5,n0),c0=T<11?4:1,F1=0,e0=a.w13_1;if(F1<e0)do{var U1=F1;F1=F1+1|0,(U1===0||(((a.u13_1+U1|0)+1|0)%c0|0)===0)&&r.f13(O+(U1+.5)*T,M-4,""+((a.u13_1+U1|0)+1|0),V1,4937059,o,!0)}while(F1<e0);var J1=0,l0=a.x13_1;if(J1<l0)do{var u0=J1;J1=J1+1|0,(u0===0||(((a.v13_1+u0|0)+1|0)%c0|0)===0)&&r.f13(O-4-Xt().d13(""+((a.v13_1+u0|0)+1|0),V1,!1),M+(u0+.5)*T+V1*.36,""+((a.v13_1+u0|0)+1|0),V1,4937059)}while(J1<l0);var s0=M+a.x13_1*T+24;r.f13(40,s0,"Parts for this section",10.5,o,!0),s0=s0+16;for(var p0=a.t13_1,q0=V(),v0=p0.j();v0.k();){var z0=v0.l(),y0=z0.cq_1;K4(q0,y0)}for(var w0=M0(),d0=q0.j();d0.k();){var B0=d0.l(),I0=E(B0.pg_1,B0.qg_1.eh_1),r2=w0.t1(I0),A2;if(r2==null){var _0=V();w0.r2(I0,_0),A2=_0}else A2=r2;var P0=A2;P0.i(B0)}for(var G0=w0.v1(),Q0=M1(O1(G0,10)),K0=G0.j();K0.k();){for(var Z0=K0.l(),L0=Q2(Z0),v2=0,x2=Z0.j();x2.k();){var t4=x2.l(),F0=v2;v2=F0+t4.rg_1|0}var f2=v2,o2=E(L0,f2);Q0.i(o2)}for(var q2=_m,J0=new Br(q2),G2=S0(Q0,J0),W2=w(h0(z1((746-s0)/14),1),2),P2=0,_2=kn(G2,W2).j();_2.k();){var M2=_2.l(),h2=P2;P2=h2+1|0;var a4=R0(h2),p2=M2.qb(),Y2=M2.rb(),$0=40+(a4%2|0)*(532/2),U2=s0+w(a4/2|0,14);r.v12($0,U2-9,15,11,br(Y4,p2.qg_1)),r.x12($0,U2-9,15,11,13751771);var L2=p2.pg_1.rj_1?"":"#"+p2.yg_1+" ";r.f13($0+20,U2,L2+" x"+Y2+"  "+g0().ns(p2.pg_1,t.li_1)+", "+w2().sr(p2.qg_1)+" (BL "+p2.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}G2.o()>W2&&r.f13(40,750,"+"+(G2.o()-W2|0)+" more lots: see the parts list.",8,4937059)}function T_(n,r,t,a){var e=new N2(262144),i=V();e.gv(`%PDF-1.4
`);var l=37,u=j2(l);e.av(u);for(var v=new Int32Array([226,227,207,211]),f=0,_=v.length;f<_;){var h=v[f];f=f+1|0,e.av(h)}var c=10,d=j2(c);e.av(d);var g=7,k=Bs(t),p=m2(k," ",o,o,o,o,hm(g));H3(i,e,cm(e)),H3(i,e,dm(e,t,p)),H3(i,e,wm(e)),H3(i,e,gm(e)),H3(i,e,km(a,e)),H3(i,e,pm(e,r));for(var m=V(),y=t.j();y.k();)for(var b=y.l(),I=b.s12_1.j();I.k();){var B=I.l(),C;n:{var A;if(D(m,N1)?A=m.m():A=!1,A){C=!0;break n}for(var q=m.j();q.k();){var x=q.l();if(x===B){C=!1;break n}}C=!0}C&&m.i(B)}for(var j=g+w(t.o(),2)|0,R=0,L=t.j();L.k();){var T=L.l(),O=R;R=O+1|0;for(var M=R0(O),N=(g+w(M,2)|0)+1|0,G=T.s12_1,U=M1(O1(G,10)),z=0,X=G.j();X.k();){var K=X.l(),Z=z;z=Z+1|0;var $=R0(Z)+1|0,Y;n:{for(var J=0,H=m.j();H.k();){var Q=H.l();if(Q===K){Y=J;break n}J=J+1|0}Y=-1}var e1=" /P"+$+" "+(j+Y|0)+" 0 R";U.i(e1)}var n1=m2(U,"");H3(i,e,mm(e,N,n1)),H3(i,e,ym(T,e))}for(var l1=m.j();l1.k();){var S=l1.l();H3(i,e,bm(S,e))}var s1=e.zu_1;e.gv(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var a1=i.j();a1.k();){var i1=a1.l();e.gv(vn(i1.toString(),10,48)+` 00000 n 
`)}return e.gv(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+s1+`
%%EOF
`),e.hv()}function Er(n){this.z13_1=n}s(Er).ha=function(n,r){return this.z13_1(n,r)},s(Er).compare=function(n,r){return this.ha(n,r)},s(Er).h2=function(){return this.z13_1},s(Er).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Er).hashCode=function(){return P1(this.h2())};function Br(n){this.a14_1=n}s(Br).ha=function(n,r){return this.a14_1(n,r)},s(Br).compare=function(n,r){return this.ha(n,r)},s(Br).h2=function(){return this.a14_1},s(Br).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Br).hashCode=function(){return P1(this.h2())};function em(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function im(n){return""+n.q1()+" x "+n.p1()}function lm(n,r){var t=n.l13_1.y1_1,a=r.l13_1.y1_1;return b0(t,a)}function um(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function sm(n){return n.pg_1.rj_1}function vm(n){return n.yg_1}function fm(n){return function(r){return g0().ip(r.pg_1,n.li_1)}}function b5(n,r){if(n._v.m())return F;var t=Q2(n._v).eq_1,a=Q2(n._v).vp_1,e=I7(n._v).vp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,l=i+": "+Q2(n._v).yp_1,u=Q2(n._v).xp_1,v;n._v.o()===1?v=u:v=null;var f=v;r.i(new R_(l,f??"Place one color group at a time, in the order listed.",n._v,t.ou_1,t.pu_1,t.qu_1,t.ru_1)),n._v=V()}function om(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function _m(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return b0(t,a)}function H3(n,r,t){n.i(r.zu_1),r.gv(""+n.o()+` 0 obj
`),t(),r.gv(`
endobj
`)}function E5(n,r,t){var a=wr().zv(t);n.gv("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.fv(a),n.gv(`
endstream`)}function hm(n){return function(r){return""+(n+w(r,2)|0)+" 0 R"}}function cm(n){return function(){return n.gv("<< /Type /Catalog /Pages 2 0 R >>"),F}}function dm(n,r,t){return function(){return n.gv("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),F}}function wm(n){return function(){return n.gv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),F}}function gm(n){return function(){return n.gv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),F}}function km(n,r){return function(){for(var t=w(n.d14_1.length,6),a=h6(t),e=n.d14_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(vn(Y6(u&16777215,16),6,48))}var v=a.toString();return E5(r,"/Type /XObject /Subtype /Image /Width "+n.b14_1+" /Height "+n.c14_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.d14_1.length-1|0)+" <"+v+">]",n.e14_1),F}}function pm(n,r){return function(){for(var t=r,a=M1(I1(t)),e=0;e<I1(t);){var i=O2(t,e);e=e+1|0;var l=j2(i),u=vn(Y6(l,16),4,48);a.i(u)}return n.gv("<< /Title <FEFF"+m2(a,"")+"> /Creator <"+Xt().e13("StudCraft")+"> >>"),F}}function mm(n,r,t){return function(){return n.gv("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),F}}function ym(n,r){return function(){return E5(r,"",gt(n.r12_1.toString())),F}}function bm(n,r){return function(){for(var t=w(n.d14_1.length,6),a=h6(t),e=n.d14_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(vn(Y6(u&16777215,16),6,48))}var v=a.toString();return E5(r,"/Type /XObject /Subtype /Image /Width "+n.b14_1+" /Height "+n.c14_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.d14_1.length-1|0)+" <"+v+">]",n.e14_1),F}}function Ir(){this.f14_1=612,this.g14_1=792,this.h14_1=40,this.i14_1=4937059,this.j14_1=13751771,this.k14_1=1976635}s(Ir).l14=function(n,r){var t=i3.m14(n),a=new f7(t);Zp(this,a.i13(),t,r),nm(this,a,r),tm(this,a.i13(),r);for(var e=r.cj_1,i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=u.zo_1;i.i(v)}for(var f=O6(a6(i)),_=0,h=new Ht,c=r.li_1.xj_1.equals(R2()),d=rm(this,r).j();d.k();){var g=d.l(),k,p=C7(g.t13_1);if((p==null?null:p.yp_1)==="Frame"?k=_<f.o():k=!1,k){var m=f.n(_);_=_+1|0,q_(this,a,r.cj_1,m,c,r.mi_1,r.ni_1,this.n14(r),g.r13_1,Q2(g.t13_1).xp_1,o,j_(this,r.cj_1),r.li_1.yj_1.zn()!=null,h)}else am(this,a.i13(),r,g)}for(var y=0,b=a.h13_1.j();b.k();){var I=b.l(),B=y;y=B+1|0;var C=R0(B);C>0&&(I.z12(40,758,572,758,13751771),I.f13(40,770,t,8,4937059,o,o,360),I.f13(512,770,"Page "+(C+1|0)+" of "+a.h13_1.o(),8,4937059))}return T_(this,t,a.h13_1,k2().y14(r,1200))},s(Ir).z14=function(n,r,t,a,e,i,l,u){var v=i3.m14(n),f=new f7(v),_=y5(this,r),h=j_(this,r),c=f.i13();c.v12(0,0,612,96,1976635),c.f13(40,46,v,24,16777215,!0,o,532),c.f13(40,72,"Frame building instructions",12,13358561);var d=new Ht,g;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.zo_1!==4&&k.i(m)}g=S_(this,c,r,k,o0(),t,a,l,40,120,532,430,h)}else{for(var y=l.m()&&i?x_(this,t,a):l,b=V(),I=y.j();I.k();){var B=I.l(),C=X3().p12(B,t,a,3);K4(b,C)}for(var A=b,q=V(),x=r.j();x.k();){var j=x.l();j.zo_1!==4&&q.i(j)}for(var R=M1(O1(q,10)),L=q.j();L.k();){var T=L.l(),O=X3().i12(T,t,a,3,0,!1);R.i(O)}var M=X2(A,R);c.t12(s2().b12(M,z1(532*2.4),z1(430*2.4)).e11_1,40,120,532,430),g=550}for(var N=g,G=0,U=_.j();U.k();){var z=U.l();G=G+z.n13_1*W().bo(z.l13_1,z.m13_1)}for(var X=0,K=_.j();K.k();){var Z=K.l();X=X+Z.n13_1*W().co(Z.l13_1,Z.m13_1)}for(var $=em,Y=X2(X2(f0([E("Goes around",""+t+" x "+a+" studs ("+$(t)+" x "+$(a)+" cm)"),E("Parts",""+r.o()+" in "+_.o()+" lots")]),u),J2(E("Estimated cost",Va(this,G)+" Pick a Brick, "+Va(this,X)+" BrickLink"))),J=0,H=Y.j();H.k();){var Q=H.l(),e1=J;J=e1+1|0;var n1=R0(e1),l1=Q.qb(),S=Q.rb(),s1=N+34+w(n1,17);c.f13(40,s1,l1,10,4937059),c.f13(132,s1,S,10,o,!0,o,440)}c.f13(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var a1=f.i13();a1.f13(40,52,"Parts list",18,o,!0),a1.f13(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var i1=96,_1=_.j();_1.k();){var v1=_1.l();if(e){var k1=a1,E1=i1,f1=h.t1(E(v1.l13_1,v1.m13_1.eh_1));k1.f13(40,E1,""+(f1??0),11,o,!0),a1.v12(64,i1-10,18,13,br(this,v1.m13_1)),a1.x12(64,i1-10,18,13,13751771)}else{var g1=a1,B1=48,h1=i1-4,p1=h.t1(E(v1.l13_1,v1.m13_1.eh_1));m5(this,g1,B1,h1,p1??0),a1.t12(d.k13(v1.l13_1,v1.m13_1.eh_1),60,i1-16,30,22)}a1.f13(94,i1,"x"+v1.n13_1,10,o,!0),a1.f13(126,i1,v1.l13_1.jj_1+" "+v1.l13_1.kj_1,10,o,o,o,220),a1.f13(356,i1,w2().sr(v1.m13_1)+" (BL "+v1.m13_1.eh_1+")",10,o,o,o,190),i1=i1+25,i1>732&&(a1=f.i13(),a1.f13(40,52,"Parts list (continued)",18,o,!0),i1=84)}for(var j1=1,d1=M1(O1(r,10)),S1=r.j();S1.k();){var R1=S1.l(),x1=R1.zo_1;d1.i(x1)}for(var y1=O6(a6(d1)).j();y1.k();){var w1=y1.l(),c1=H1().up(w1,e,i),L1=c1.qb(),Z1=c1.rb();j1=q_(this,f,r,w1,e,t,a,l,"Step "+j1+": "+Ve(L1,"Frame \xB7 ",""),$p(this,w1,Z1,l.m()&&!i),j1,h,i,d)}Qp(this,f,v);var i0=new Int32Array([16777215]),a0=new Int8Array([0]);return T_(this,v,f.h13_1,new ie(1,1,i0,a0))},s(Ir).a15=function(n,r,t,a,e,i,l,u,v){return e=e===o?!1:e,i=i===o?!1:i,l=l===o?o0():l,u=u===o?o0():u,v===o?this.z14(n,r,t,a,e,i,l,u):v.z14.call(this,n,r,t,a,e,i,l,u)},s(Ir).n14=function(n){for(var r=n.qi_1,t=M1(O1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.ho_1,e.io_1,e.jo_1,e.ko_1,e.go_1.eh_1]);t.i(i)}return t},s(Ir).b15=function(n,r){for(var t=r.cj_1,a=M1(O1(t,10)),e=t.j();e.k();){var i=e.l(),l=i.to_1;a.i(l)}for(var u=a6(a),v=V(),f=u.j();f.k();){var _=f.l(),h=W().zk_1.t1(_),c;h==null?c=null:c=w2().sr(h);var d=c;d==null||v.i(d)}var g=O6(v);return this.z14(n+" frame",r.cj_1,r.mi_1,r.ni_1,r.li_1.xj_1.equals(R2()),r.li_1.yj_1.zn()!=null,this.n14(r),f0([E("Backing",r.li_1.yj_1.wn_1),E("Color",m2(g,", "))]))};var Y4;function uI(){return Y4}function B5(){}s(B5).p13=function(n){var r=k2().y14(n,240);return E(r.b14_1,r.c14_1)};var I5;function sI(){return I5}function ne(){C5=this,this.ar_1=Ca([E(5,"Red"),E(3,"Yellow"),E(7,"Blue"),E(6,"Green"),E(4,"Orange"),E(36,"Bright Green"),E(77,"Pearl Dark Gray"),E(236,"Neon Yellow"),E(241,"Medium Tan")]),this.br_1=Ca([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,353),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,330),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,87),E(65,82),E(49,503),E(10,8),E(9,7),E(236,368),E(158,326),E(67,80),E(167,402),E(241,371)])}s(ne).sr=function(n){var r=this.ar_1.t1(n.eh_1),t;if(r==null){var a;if(W().qt(n.eh_1))a=null;else{var e=z2().c15(n.eh_1);a=e==null?null:e.k15_1}t=a}else t=r;var i=t;return i??n.fh_1},s(ne).q13=function(n){var r=this.br_1.t1(n),t;if(r==null){var a=z2().c15(n),e;if(a==null)e=null;else{var i=a.f15_1;e=i??a.d15_1}t=e}else t=r;var l=t,u;if(l==null){var v="No LDraw color for BrickLink "+n;throw N0(t1(v))}else u=l;return u},s(ne).cr=function(n){var r=z2().c15(n);return r==null?null:r.d15_1};var C5;function w2(){return C5==null&&new ne,C5}function re(){}s(re).l15=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var l=W().st(r),u=ka(),v=l.j();v.k();){var f=v.l(),_=f.eh_1;u.i(_)}i=u}e=i}for(var h=e,c=t1(_4(E2(n)?n:o1())).toLowerCase(),d=W4(c,40),g=a??W().wk_1,k=V(),p=g.j();p.k();){var m=p.l(),y;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var b,I,B,C,A;if(I1(d)===0)A=!0;else{var q=m.fh_1.toLowerCase();A=O0(q,d)}if(A)C=!0;else{var x=w2().sr(m).toLowerCase();C=O0(x,d)}C?B=!0:B=m.eh_1.toString()===d,B?I=!0:I="bl"+d=="bl"+m.eh_1,I?b=!0:b=w2().q13(m.eh_1).toString()===d,y=b}else y=!1;y&&k.i(m)}return k},s(re).m15=function(n,r,t,a,e){var i;if(e==null)i=null;else{var l;e.m()?l=null:l=e,i=l}var u=i,v;if(u==null){var f;a==null?f=null:f=W().st(a);var _=f,h=_??o0(),c;h.m()?c=W().wk_1:c=h,v=c}else v=u;var d=v,g=L3(q1(n,0,255),q1(r,0,255),q1(t,0,255)),k;n:{var p=d.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var y=m,b=W().sn(g[0],g[1],g[2],y);do{var I=p.l(),B=W().sn(g[0],g[1],g[2],I);g4(b,B)>0&&(m=I,b=B)}while(p.k());k=m}var C=k;return C??W().al_1},s(re).n15=function(n){var r=t1(_4(E2(n)?n:o1())),t=K9(r,"#"),a;n:{for(var e=0;e<I1(t);){var i=O2(t,e);if(e=e+1|0,!$n("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var l;switch(t.length){case 3:for(var u=0,v=0;v<I1(t);){var f=O2(t,v);v=v+1|0;var _=u,h=Lg(f,16);u=_<<8|w(h,17)}l=u;break;case 6:l=Je(t,16);break;default:l=null;break}return l};var te;function vI(){return te}var L_;function Kt(){if(L_)return F;L_=!0,F_=new ae("NONE",0,"Off",!1,!1),O_=new ae("HORIZONTAL",1,"Left-right",!0,!1),D_=new ae("VERTICAL",2,"Top-bottom",!1,!0),N_=new ae("BOTH",3,"Both",!0,!0)}var F_,O_,D_,N_;function Em(){return Kt(),[z_(),Im(),Cm(),Am()]}function Bm(){return Kt(),A5==null&&(A5=S4(Em())),A5}var A5;function ae(n,r,t,a,e){K1.call(this,n,r),this.q15_1=t,this.r15_1=a,this.s15_1=e}function A6(n){n.d16_1.z3();var r=0,t=n.z15_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.x15_1;if((e==null?null:e[a])!==!0){var i=n.d16_1,l=n.z15_1[a],u=n.d16_1.t1(n.z15_1[a]),v=(u??0)+1|0;i.r2(l,v)}}while(r<=t)}function o7(n,r){var t=W().zk_1;if(!(D(t,r0)?t:o1()).r1(r)){var a="Not a catalog color";throw m1(t1(a))}return F}function Cr(n,r,t,a){var e;if(n.z15_1[r]===t)e=!0;else{var i=n.x15_1;e=(i==null?null:i[r])===!0}if(e)return F;var l;if(n.w15_1!=null){var u=n.d16_1.t1(t),v=u??0,f=n.w15_1.t1(t);l=v>=(f??0)}else l=!1;if(l)return n.e16_1=n.e16_1+1|0,F;if(!(D(a,r0)?a:o1()).r1(r)){var _=n.z15_1[r];a.r2(r,_)}var h=n.d16_1,c=n.z15_1[r],d=n.d16_1.t1(n.z15_1[r]),g=(d??1)-1|0;h.r2(c,g);var k=n.d16_1,p=n.d16_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.z15_1[r]=t}function Ar(n,r){for(var t=M1(w(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),l=e.q1();n.z15_1[i]!==l&&(t.i(i),t.i(l),t.i(n.z15_1[i]))}return t.m()?!1:(n.a16_1.gb(va(t)),n.a16_1.cb_1>n.v15_1&&n.a16_1.hb(),n.b16_1.z3(),!0)}function _7(n,r,t,a){var e=V();return e.i(E(r,t)),a.r15_1&&e.i(E((n.t15_1-1|0)-r|0,t)),a.s15_1&&e.i(E(r,(n.u15_1-1|0)-t|0)),a.r15_1&&a.s15_1&&e.i(E((n.t15_1-1|0)-r|0,(n.u15_1-1|0)-t|0)),e.y3()}function h7(n,r,t,a,e,i,l){if(n.z15_1[l]===t&&!n.f16(l)&&(Cr(n,l,r,a),n.z15_1[l]===r)){var u=i._v;i._v=u+1|0,e[u]=l}}function g2(n,r,t,a,e,i,l){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,l=l===o?null:l,this.t15_1=n,this.u15_1=r,this.v15_1=e,this.w15_1=i,this.x15_1=l;var u=this;u.y15_1=t.slice();var v=this;v.z15_1=a.slice(),this.a16_1=C9(),this.b16_1=C9(),this.c16_1=null,this.d16_1=X0(),this.e16_1=0;var f,_,h,c=this.t15_1;if(1<=c&&c<=256){var d=this.u15_1;h=1<=d?d<=256:!1}else h=!1;if(h?_=t.length===w(this.t15_1,this.u15_1):_=!1,_?f=a.length===t.length:f=!1,!f){var g="Invalid grid";throw m1(t1(g))}var k,p;n:{for(var m=0,y=t.length;m<y;){var b=t[m];m=m+1|0;var I=W().zk_1;if(!(D(I,r0)?I:o1()).r1(b)){p=!1;break n}}p=!0}if(p){var B;n:{for(var C=0,A=a.length;C<A;){var q=a[C];C=C+1|0;var x=W().zk_1;if(!(D(x,r0)?x:o1()).r1(q)){B=!1;break n}}B=!0}k=B}else k=!1;if(!k){var j="Unknown color";throw m1(t1(j))}if(!(this.x15_1==null||this.x15_1.length===t.length)){var R="Invalid mask";throw m1(t1(R))}A6(this)}s(g2).f16=function(n){var r=this.x15_1;return(r==null?null:r[n])===!0},s(g2).g16=function(n){var r=this.w15_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.d16_1.t1(n);t=e-(i??0)|0}return t},s(g2).h16=function(){var n=this.w15_1,r;if(n==null)r=null;else{for(var t=M0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},s(g2).i16=function(){return this.z15_1.slice()},s(g2).j16=function(){return!this.a16_1.m()},s(g2).k16=function(){return!this.b16_1.m()},s(g2).l16=function(){return!ud(this.z15_1,this.y15_1)},s(g2).m16=function(){var n=Mh(this.z15_1),r;n:{var t;if(D(n,N1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var l=e;e=e+1|0;var u=l;this.z15_1[u]!==this.y15_1[u]&&(a=a+1|0,X4(a))}while(l!==i);r=a}return r},s(g2).n16=function(){this.c16_1==null&&(this.c16_1=M0())},s(g2).o16=function(){var n=this.c16_1,r;if(n==null)return!1;r=n;var t=r;return this.c16_1=null,Ar(this,t)},s(g2).p16=function(n,r,t,a,e){t==null||o7(this,t);var i=q1(a,1,16),l=(-(i-1|0)|0)/2|0;this.e16_1=0;var u;n:{var v=this.c16_1;if(v!=null){for(var f=_7(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),d=l,g=l+i|0;if(d<g)do{var k=d;d=d+1|0;var p=l,m=l+i|0;if(p<m)r:do{var y=p;p=p+1|0;var b=h+y|0,I=c+k|0;if(!(0<=b&&b<this.t15_1)||!(0<=I&&I<this.u15_1))continue r;var B=w(I,this.t15_1)+b|0;Cr(this,B,t??this.y15_1[B],v)}while(p<m)}while(d<g)}u=!0;break n}for(var C=M0(),A=_7(this,n,r,e).j();A.k();){var q=A.l(),x=q.qb(),j=q.rb(),R=l,L=l+i|0;if(R<L)do{var T=R;R=R+1|0;var O=l,M=l+i|0;if(O<M)r:do{var N=O;O=O+1|0;var G=x+N|0,U=j+T|0;if(!(0<=G&&G<this.t15_1)||!(0<=U&&U<this.u15_1))continue r;var z=w(U,this.t15_1)+G|0;Cr(this,z,t??this.y15_1[z],C)}while(O<M)}while(R<L)}u=Ar(this,C)}return u},s(g2).q16=function(n,r,t,a,e,i,l){var u=n,v=r,f=Vu(t-n|0),_=-Vu(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,d=f+_|0,g=!1;n:for(;;){if(g=this.p16(u,v,e,i,l)||g,u===t&&v===a)break n;var k=w(2,d);k>=_&&(d=d+_|0,u=u+h|0),k<=f&&(d=d+f|0,v=v+c|0)}return g},s(g2).r16=function(n,r,t,a){if(o7(this,t),!(0<=n&&n<this.t15_1)||!(0<=r&&r<this.u15_1))return!1;var e;n:{this.e16_1=0;var i=M0(),l=_7(this,n,r,a).j();r:for(;l.k();){var u=l.l(),v=u.qb(),f=u.rb(),_=w(f,this.t15_1)+v|0,h=this.z15_1[_];if(h===t)continue r;var c=new Int32Array(this.z15_1.length),d=0,g={_v:0};if(this.f16(_)||(Cr(this,_,t,i),this.z15_1[_]!==t))continue r;var k=g._v;for(g._v=k+1|0,c[k]=_;d<g._v;){var p=d;d=p+1|0;var m=c[p],y=m%this.t15_1|0;y>0&&h7(this,t,h,i,c,g,m-1|0),(y+1|0)<this.t15_1&&h7(this,t,h,i,c,g,m+1|0),m>=this.t15_1&&h7(this,t,h,i,c,g,m-this.t15_1|0),(m+this.t15_1|0)<this.z15_1.length&&h7(this,t,h,i,c,g,m+this.t15_1|0)}}if(this.e16_1>0){for(var b=i.w1().j();b.k();){var I=b.l(),B=I.p1(),C=I.q1();this.z15_1[B]=C}A6(this),e=!1;break n}var A=this.c16_1;if(A!=null){for(var q=i.w1().j();q.k();){var x=q.l(),j=x.p1(),R=x.q1();(D(A,r0)?A:o1()).r1(j)||A.r2(j,R)}e=!0;break n}e=Ar(this,i)}return e},s(g2).s16=function(n,r){if(o7(this,r),n===r)return!1;var t;n:{this.e16_1=0;var a=M0(),e=0,i=this.z15_1.length-1|0;if(e<=i)do{var l=e;e=e+1|0,this.z15_1[l]===n&&Cr(this,l,r,a)}while(e<=i);if(this.e16_1>0){for(var u=a.w1().j();u.k();){var v=u.l(),f=v.p1(),_=v.q1();this.z15_1[f]=_}A6(this),t=!1;break n}var h=this.c16_1;if(h!=null){for(var c=a.w1().j();c.k();){var d=c.l(),g=d.p1(),k=d.q1();(D(h,r0)?h:o1()).r1(g)||h.r2(g,k)}t=!0;break n}t=Ar(this,a)}return t},s(g2).t16=function(n,r,t,a,e,i){e==null||o7(this,e);var l=Math.min(n,t),u=q1(l,0,this.t15_1-1|0),v=Math.max(n,t),f=q1(v,0,this.t15_1-1|0),_=Math.min(r,a),h=q1(_,0,this.u15_1-1|0),c=Math.max(r,a),d=q1(c,0,this.u15_1-1|0),g;n:{this.e16_1=0;var k=M0(),p=h;if(p<=d)do{var m=p;p=p+1|0;var y=u;if(y<=f)do{var b=y;y=y+1|0;for(var I=_7(this,b,m,i).j();I.k();){var B=I.l(),C=B.qb(),A=B.rb(),q=w(A,this.t15_1)+C|0;Cr(this,q,e??this.y15_1[q],k)}}while(b!==f)}while(m!==d);if(this.e16_1>0){for(var x=k.w1().j();x.k();){var j=x.l(),R=j.p1(),L=j.q1();this.z15_1[R]=L}A6(this),g=!1;break n}var T=this.c16_1;if(T!=null){for(var O=k.w1().j();O.k();){var M=O.l(),N=M.p1(),G=M.q1();(D(T,r0)?T:o1()).r1(N)||T.r2(N,G)}g=!0;break n}g=Ar(this,k)}return g},s(g2).u16=function(n){var r;if(n.length===this.z15_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var l=W().zk_1;if(!(D(l,r0)?l:o1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var u="Invalid grid";throw m1(t1(u))}this.o16();var v;n:{this.e16_1=0;var f=M0(),_=0,h=this.z15_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,Cr(this,c,n[c],f)}while(_<=h);if(this.e16_1>0){for(var d=f.w1().j();d.k();){var g=d.l(),k=g.p1(),p=g.q1();this.z15_1[k]=p}A6(this),v=!1;break n}var m=this.c16_1;if(m!=null){for(var y=f.w1().j();y.k();){var b=y.l(),I=b.p1(),B=b.q1();(D(m,r0)?m:o1()).r1(I)||m.r2(I,B)}v=!0;break n}v=Ar(this,f)}return v},s(g2).v16=function(){this.o16();var n=this.a16_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.z15_1[t[a]]=t[a+1|0],a=a+3|0;return A6(this),this.b16_1.gb(t),!0},s(g2).w16=function(){this.o16();var n=this.b16_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.z15_1[t[a]]=t[a+2|0],a=a+3|0;return A6(this),this.a16_1.gb(t),!0},s(g2).x16=function(){this.o16();var n=M0(),r=0,t=this.z15_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.z15_1[a]!==this.y15_1[a]){var e=this.z15_1[a];n.r2(a,e),this.z15_1[a]=this.y15_1[a]}}while(r<=t);return A6(this),Ar(this,n)};function xr(n,r,t){if(this.y16_1=n,this.z16_1=r,this.a17_1=t,!(this.y16_1>0&&this.z16_1>0&&this.a17_1.length===w(this.y16_1,this.z16_1))){var a="Invalid image";throw m1(t1(a))}}function c7(n,r){return z1(N6(n,0,100)/100*r)}function qr(){}s(qr).b17=function(n){var r=new Int32Array(n.a17_1.length),t=0,a=n.z16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.y16_1;if(i<l)do{var u=i;i=i+1|0,r[w(u,n.z16_1)+((n.z16_1-1|0)-e|0)|0]=n.a17_1[w(e,n.y16_1)+u|0]}while(i<l)}while(t<a);return new xr(n.z16_1,n.y16_1,r)},s(qr).c17=function(n){var r=new Int32Array(n.a17_1.length),t=0,a=n.z16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.y16_1;if(i<l)do{var u=i;i=i+1|0,r[w((n.y16_1-1|0)-u|0,n.z16_1)+e|0]=n.a17_1[w(e,n.y16_1)+u|0]}while(i<l)}while(t<a);return new xr(n.z16_1,n.y16_1,r)},s(qr).d17=function(n){var r=new Int32Array(n.a17_1.length),t=0,a=n.z16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.y16_1;if(i<l)do{var u=i;i=i+1|0,r[w(e,n.y16_1)+((n.y16_1-1|0)-u|0)|0]=n.a17_1[w(e,n.y16_1)+u|0]}while(i<l)}while(t<a);return new xr(n.y16_1,n.z16_1,r)},s(qr).e17=function(n){var r=new Int32Array(n.a17_1.length),t=0,a=n.z16_1;if(t<a)do{var e=t;t=t+1|0;var i=n.a17_1,l=w((n.z16_1-1|0)-e|0,n.y16_1),u=w(e,n.y16_1),v=w(e+1|0,n.y16_1),f=i;i2(f,r,l,u,v)}while(t<a);return new xr(n.y16_1,n.z16_1,r)},s(qr).f17=function(n,r,t,a,e){var i=t2(c7(r,n.y16_1),n.y16_1-1|0),l=t2(c7(t,n.z16_1),n.z16_1-1|0),u=h0((n.y16_1-i|0)-c7(a,n.y16_1)|0,1),v=h0((n.z16_1-l|0)-c7(e,n.z16_1)|0,1),f=new Int32Array(w(u,v)),_=0;if(_<v)do{var h=_;_=_+1|0;var c=n.a17_1,d=w(h,u),g=w(l+h|0,n.y16_1)+i|0,k=(w(l+h|0,n.y16_1)+i|0)+u|0,p=c;i2(p,f,d,g,k)}while(_<v);return new xr(u,v,f)};var Pr;function fI(){return Pr}function z_(){return Kt(),F_}function Im(){return Kt(),O_}function Cm(){return Kt(),D_}function Am(){return Kt(),N_}function A0(n,r,t,a,e,i,l,u,v,f,_){v=v===o?-1:v,f=f===o?!1:f,_=_===o?!1:_,this.so_1=n,this.to_1=r,this.uo_1=t,this.vo_1=a,this.wo_1=e,this.xo_1=i,this.yo_1=l,this.zo_1=u,this.ap_1=v,this.bp_1=f,this.cp_1=_}s(A0).toString=function(){return"FramePiece(part="+this.so_1.toString()+", colorId="+this.to_1+", x="+this.uo_1+", y="+this.vo_1+", w="+this.wo_1+", h="+this.xo_1+", top="+this.yo_1+", step="+this.zo_1+", corner="+this.ap_1+", turn="+this.bp_1+", stand="+this.cp_1+")"},s(A0).hashCode=function(){var n=this.so_1.hashCode();return n=w(n,31)+this.to_1|0,n=w(n,31)+this.uo_1|0,n=w(n,31)+this.vo_1|0,n=w(n,31)+this.wo_1|0,n=w(n,31)+this.xo_1|0,n=w(n,31)+this.yo_1|0,n=w(n,31)+this.zo_1|0,n=w(n,31)+this.ap_1|0,n=w(n,31)+b2(this.bp_1)|0,n=w(n,31)+b2(this.cp_1)|0,n},s(A0).equals=function(n){return this===n?!0:!(!(n instanceof A0)||!this.so_1.equals(n.so_1)||this.to_1!==n.to_1||this.uo_1!==n.uo_1||this.vo_1!==n.vo_1||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1||this.yo_1!==n.yo_1||this.zo_1!==n.zo_1||this.ap_1!==n.ap_1||this.bp_1!==n.bp_1||this.cp_1!==n.cp_1)};function G_(n,r){for(var t=0,a=0,e=n.g17_1.j();e.k();){var i=e.l();if(i.zo_1!==4)for(var l=H1().o13(i).j();l.k();){var u=l.l(),v=t,f=r(u);t=Math.min(v,f);var _=a,h=r(u);a=Math.max(_,h)}}return(a-t|0)+1|0}function xm(n){return n.zb_1}function qm(n){return n.ac_1}function Rn(n,r,t,a,e,i,l,u,v,f,_,h){h=h===o?!1:h;for(var c=t,d=n.k17(e,u,h).j();d.k();){var g=d.l(),k=g.qb(),p=g.rb();r.i(l?new A0(p,v,c,a,k,i,f,_):new A0(p,v,a,c,i,k,f,_)),c=c+k|0}}function W_(n,r,t,a,e,i,l){l=l===o?!1:l;for(var u=f0([E(-1,-1),E(t-2|0,-1),E(-1,a-2|0),E(t-2|0,a-2|0)]).j();u.k();){var v=u.l(),f=v.qb(),_=v.rb();r.i(new A0(io(),e,f,_,3,3,i,0))}if(l)return x6(n,r,2,-1,t-4|0,!0,e,i,0),x6(n,r,2,a-1|0,t-4|0,!0,e,i,0),x6(n,r,2,-1,a-4|0,!1,e,i,0),x6(n,r,2,t-1|0,a-4|0,!1,e,i,0),F;Rn(n,r,2,-1,t-4|0,2,!0,n.sm_1,e,i,0),Rn(n,r,2,a-1|0,t-4|0,2,!0,n.sm_1,e,i,0),Rn(n,r,2,-1,a-4|0,2,!1,n.sm_1,e,i,0),Rn(n,r,2,t-1|0,a-4|0,2,!1,n.sm_1,e,i,0)}function U_(n,r,t,a,e,i){for(var l=n.l17(e,i),u=(l-8|0)/24|0,v=e+l|0,f=i+10|0,_=v+10|0,h=(_-f|0)===40?Bo():Io(),c=n.m17(t).j();c.k();){var d=c.l();r.i(new A0(qi(),11,d-4|0,-1,8,2,e,4));var g=0;if(g<u)do{var k=g;g=g+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.i(new A0(Pi(),11,d-4|0,m,8,1,(e+8|0)+w(24,k)|0,4))}while(p<=0)}while(g<u);r.i(new A0(W8(),11,d-4|0,-1,8,1,v,4)),r.i(new A0(W8(),11,d-4|0,0,8,1,v,4)),r.i(new A0(E6(),11,d-1|0,-1,2,2,_,4,o,!0));for(var y=new Int32Array([-2,-1,1,2]),b=0,I=y.length;b<I;){var B=y[b];b=b+1|0,r.i(new A0(Si(),11,(d+B|0)-1|0,0,2,1,_,4,o,!0))}r.i(new A0(Eo(),11,d-3|0,1,6,3,v+20|0,4));for(var C=new Int32Array([-3,3]),A=0,q=C.length;A<q;){var x=C[A];A=A+1|0,r.i(new A0(h,11,(d+x|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.i(new A0(E6(),11,(d+x|0)-1|0,-2,2,2,f,4,o,!0)),r.i(new A0(Si(),11,(d+x|0)-1|0,-1,2,1,_,4,o,!0))}}for(var j=new Int32Array([2,t-4|0]),R=0,L=j.length;R<L;){var T=j[R];R=R+1|0,r.i(new A0(G8(),11,T,a-1|0,2,2,e,4));var O=0;if(O<=u)do{var M=O;O=O+1|0,r.i(new A0(bo(),11,T,a-1|0,2,2,(e+8|0)+w(24,M)|0,4))}while(M!==u)}}function X_(n,r,t,a,e){_g(r,Sm(e));for(var i={_v:1},l=n.m17(t).j(),u=0;l.k();){var v=u;u=u+1|0;var f=l.l(),_=n.n17((f-4|0)-i._v|0,n.tm_1);x5(r,a,i,e,v===0?Kh(_):_),x5(r,a,i,e,J2(E(8,W8())))}x5(r,a,i,e,n.n17((t-1|0)-i._v|0,n.tm_1))}function x6(n,r,t,a,e,i,l,u,v){for(var f=t,_=n.o17(e,n.um_1),h=(_??o0()).j();h.k();){var c=h.l(),d=c.qb(),g=c.rb();r.i(i?new A0(g,l,f,a,d,2,u,v):new A0(g,l,a,f,2,d,u,v)),f=f+d|0}}function Pm(n,r,t,a,e,i){var l=V(),u=Math.max(r,4),v=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,q6(H1(),l,0,0,u-1|0,v-1|0,a,8-w(24,h+1|0)|0,2,z8(),H1().tm_1,(h%2|0)===0)}while(_<f);return i&&q6(H1(),l,0,0,u-1|0,v-1|0,a,(8-w(24,f)|0)-8|0,3,za(),H1().xm_1),l.y3()}function Jt(n,r,t){this.p17_1=n,this.q17_1=r,this.r17_1=t}s(Jt).toString=function(){return"KitLine(part="+this.p17_1.toString()+", colorId="+this.q17_1+", quantity="+this.r17_1+")"},s(Jt).hashCode=function(){var n=this.p17_1.hashCode();return n=w(n,31)+this.q17_1|0,n=w(n,31)+this.r17_1|0,n},s(Jt).equals=function(n){return this===n?!0:!(!(n instanceof Jt)||!this.p17_1.equals(n.p17_1)||this.q17_1!==n.q17_1||this.r17_1!==n.r17_1)};function e3(n,r,t,a){this.g17_1=n,this.h17_1=r,this.i17_1=t,this.j17_1=a}s(e3).s17=function(){return this.g17_1.o()},s(e3).t17=function(){return G_(this,xm)},s(e3).u17=function(){return G_(this,qm)},s(e3).v17=function(){for(var n=0,r=this.h17_1.j();r.k();){var t=r.l(),a=n,e=W().zk_1.t1(t.q17_1),i;e==null?i=null:i=W().bo(t.p17_1,e);var l=i;n=a+t.r17_1*(l??t.p17_1.sj_1)}return n},s(e3).w17=function(){for(var n=0,r=this.h17_1.j();r.k();){var t=r.l(),a=n,e=W().zk_1.t1(t.q17_1),i;e==null?i=null:i=W().co(t.p17_1,e);var l=i;n=a+t.r17_1*(l??t.p17_1.tj_1)}return n},s(e3).x17=function(){return this.y17(Dt())},s(e3).y17=function(n){var r=I2();r.s6(`<INVENTORY>
`);for(var t=this.h17_1.j();t.k();){var a=t.l();r.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+a.p17_1.jj_1+`</ITEMID>
    <COLOR>`+a.q17_1+`</COLOR>
`),r.s6("    <MINQTY>"+a.r17_1+`</MINQTY>
    <CONDITION>`+n.wh_1+`</CONDITION>
  </ITEM>
`)}return r.s6(`</INVENTORY>
`),r.toString()},s(e3).z17=function(n,r,t){var a=I2(),e=C7(this.h17_1),i=e==null?null:e.q17_1,l;if(i==null)l=null;else{var u=W().zk_1.t1(i);l=u==null?null:u.fh_1}var v=l,f=v??"Color "+i;a.s6("Frame "+this.i17_1+" x "+this.j17_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.h17_1.j();h.k();){var c=h.l(),d=_;_=d+1|0;var g=R0(d)+1|0,k=W().zk_1.t1(c.q17_1),p=k==null?null:k.fh_1;a.s6(""+g+". "+c.r17_1+" x "+c.p17_1.kj_1+" ("+c.p17_1.jj_1+"), "+(p??f)+`
`)}return a.toString()};function q6(n,r,t,a,e,i,l,u,v,f,_,h){h=h===o?!1:h,r.i(new A0(f,l,t,a,2,2,u,v,1)),r.i(new A0(f,l,e,a,2,2,u,v,2)),r.i(new A0(f,l,e,i,2,2,u,v,3)),r.i(new A0(f,l,t,i,2,2,u,v,0)),Rn(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,l,u,v,h),Rn(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,l,u,v,h),Rn(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,l,u,v,h),Rn(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,l,u,v,h)}function Mm(n,r,t,a){var e=V();Rn(H1(),e,-1,t,r+2|0,1,!0,H1().tm_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var l=i;i=i+-1|0;for(var u=new Int32Array([-1,r]),v=0,f=u.length;v<f;){var _=u[v];v=v+1|0,e.i(new A0(Mi(),a,_,l,1,1,w(-((t-1|0)-l|0)|0,24),2))}}while(0<=i);return Rn(H1(),e,-1,-1,r+2|0,1,!0,H1().tm_1,a,w(-t|0,24),2),Rn(H1(),e,-1,-1,r+2|0,1,!0,H1().xm_1,a,w(-t|0,24)-8|0,3),e.y3()}function jm(n,r,t){switch(r){case 0:return t?E("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):E("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return E("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?E("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):E("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return E("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function Sm(n){return function(r){return r.zo_1===2&&r.yo_1===n&&r.vo_1===-1&&r.xo_1===1&&r.ap_1<0}}function x5(n,r,t,a,e){for(var i=e.j();i.k();){var l=i.l(),u=l.qb(),v=l.rb();n.i(new A0(v,r,t._v,-1,u,1,a,2)),t._v=t._v+u|0}}function ee(n){this.a18_1=n}s(ee).p2=function(){return this.a18_1.j()},s(ee).nq=function(n){return E(n.so_1,n.to_1)},s(ee).q2=function(n){return this.nq(n)};function Rm(n){return n.p17_1.y1_1}function Tm(n){return n.q17_1}function T2(){q5=this,this.jm_1=f0([11,1,86,85,88,2,69,5,7]),this.km_1=0,this.lm_1=1,this.mm_1=2,this.nm_1=3,this.om_1="1 0 0 0 1 0 0 0 1",this.pm_1="0 0 1 0 1 0 -1 0 0",this.qm_1="0 1 0 0 0 1 1 0 0";var n=this;n.rm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.sm_1=f0([E(16,to()),E(12,ao()),E(8,qi()),E(6,N8()),E(4,eo())]),this.tm_1=f0([E(8,Pi()),E(6,lo()),E(4,uo()),E(2,so()),E(1,Mi())]),this.um_1=X2(this.sm_1,f0([E(3,co()),E(2,G8())])),this.vm_1=f0([E(8,wo()),E(6,go()),E(4,ko()),E(2,po()),E(1,mo())]),this.wm_1=11,this.xm_1=f0([E(8,vo()),E(6,fo()),E(4,oo()),E(2,_o()),E(1,ho())]),this.ym_1=32,this.zm_1=4,this.an_1=12}s(T2).b18=function(n){return n.xj_1.equals(R2())||!n.yj_1.equals(Ga())},s(T2).c18=function(n,r,t){if(n.xj_1.equals(R2()))return E(r,t);var a=n.yj_1.zn(),e=a??16;return E(w(((r+e|0)-1|0)/e|0,e),w(((t+e|0)-1|0)/e|0,e))},s(T2).k17=function(n,r,t){if(n<=0)return o0();var a=I7(r);if(t&&n>=3)return X2(X2(J2(a),this.n17(n-2|0,r)),J2(a));for(var e=V(),i=n,l=r.j();l.k();)for(var u=l.l();i>=u.zb_1;)e.i(u),i=i-u.zb_1|0;return e},s(T2).n17=function(n,r,t,a){return t=t===o?!1:t,a===o?this.k17(n,r,t):a.k17.call(this,n,r,t)},s(T2).dn=function(n,r,t){var a=n.jk_1.sl_1,e;if(a==null)return o0();e=a;var i=e;if(!this.b18(n))return o0();var l=this.c18(n,r,t),u=l.qb(),v=l.rb();return n.xj_1.equals(R2())?Mm(this,r,t,i):n.yj_1.zn()!=null?this.e18(u,v,i,1,!0,n.jk_1.tl_1):n.yj_1.equals(a3())?this.d18(u,v,i,40,2,n.jk_1.tl_1):this.d18(u,v,i,16,1,n.jk_1.tl_1)},s(T2).bn=function(n,r,t){if(n.jk_1.sl_1==null||n.xj_1.equals(R2())||n.yj_1.zn()==null)return null;for(var a=this.c18(n,r,t),e=a.qb(),i=a.rb(),l=0,u=w(r,t),v=z6(u);l<u;){var f=l,_=f%r|0,h=f/r|0;v[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),l=l+1|0}return v},s(T2).l17=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},s(T2).m17=function(n){if(n<32)return J2(n/2|0);var r=w((n/4|0)/16|0,16)+6|0;return f0([r,n-r|0])},s(T2).o17=function(n,r){if(n===0)return o0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.o17(n-a.zb_1|0,r);if(e!=null)return X2(J2(a),e)}}return null},s(T2).e18=function(n,r,t,a,e,i){var l=V();W_(H1(),l,n,r,t,16,!0),q6(H1(),l,-1,-1,n,r,t,8,1,yo(),H1().vm_1);for(var u=f0([E(-1,-1),E(n-1|0,-1),E(-1,r-1|0),E(n-1|0,r-1|0)]).j();u.k();){var v=u.l(),f=v.qb(),_=v.rb();l.i(new A0(G8(),t,f,_,2,2,0,1))}x6(H1(),l,1,-1,n-2|0,!0,t,0,1),x6(H1(),l,1,r-1|0,n-2|0,!0,t,0,1),x6(H1(),l,1,-1,r-2|0,!1,t,0,1),x6(H1(),l,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var d=h;h=h+1|0,q6(H1(),l,-1,-1,n,r,t,w(-24,d+1|0),2,z8(),H1().tm_1,(d%2|0)===0)}while(h<c);if(e){var g=H1(),k=Math.max(a,1);q6(g,l,-1,-1,n,r,t,w(-24,k)-8|0,3,za(),H1().xm_1)}return q6(H1(),l,0,0,n-1|0,r-1|0,t,-8,3,za(),H1().xm_1),i&&(X_(H1(),l,n,t,-24),U_(H1(),l,n,r,24,-24)),l.y3()},s(T2).d18=function(n,r,t,a,e,i){var l=V();W_(H1(),l,n,r,t,a);var u=Nn(x4(16,n),16),v=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;v=v+_|0;var c=Nn(x4(0,r),16),d=c.v_1,g=c.w_1,k=c.x_1;if(k>0&&d<=g||k<0&&g<=d)do{var p=d;d=d+k|0;for(var m=new Int32Array([3,11]),y=0,b=m.length;y<b;){var I=m[y];y=y+1|0,l.i(new A0(N8(),t,h-3|0,p+I|0,6,2,a,1))}}while(p!==g)}while(h!==f);var B=Nn(x4(16,r),16),C=B.v_1,A=B.w_1,q=B.x_1;if(q>0&&C<=A||q<0&&A<=C)do{var x=C;C=C+q|0;var j=Nn(x4(0,n),16),R=j.v_1,L=j.w_1,T=j.x_1;if(T>0&&R<=L||T<0&&L<=R)do{var O=R;R=R+T|0;for(var M=new Int32Array([3,11]),N=0,G=M.length;N<G;){var U=M[N];N=N+1|0,l.i(new A0(N8(),t,O+U|0,x-3|0,2,6,a,1))}}while(O!==L)}while(x!==A);var z=0;if(z<e)do{var X=z;z=z+1|0,q6(H1(),l,-1,-1,n,r,t,a-w(24,X+1|0)|0,2,z8(),H1().tm_1,(X%2|0)===0)}while(z<e);return q6(H1(),l,-1,-1,n,r,t,(a-w(24,e)|0)-8|0,3,za(),H1().xm_1),i&&(X_(H1(),l,n,t,a-24|0),U_(H1(),l,n,r,a+8|0,a-24|0)),l.y3()},s(T2).f18=function(n,r,t,a,e,i){if(i){var l=Math.max(n,12),u=Math.max(r,12),v=Math.max(a,1);return this.e18(l,u,t,v,e,!0)}return Pm(this,n,r,t,a,e)},s(T2).g18=function(n,r,t,a,e,i){for(var l=this.f18(n,r,t,a,e,i),u=new ee(l),v=Pe(u),f=M1(v.o()),_=v.w1().j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=new Jt(c.zb_1,c.ac_1,d);f.i(g)}var k=f,p=Rm,m=S0(k,xa([p,Tm])),y=i?12:4,b=Math.max(n,y),I=Math.max(r,y);return new e3(l,m,b,I)},s(T2).h18=function(n,r){var t=w2().q13(r.to_1),a=Q1.o12(r.so_1),e=n.li_1.xj_1.equals(R2());if(r.ap_1>=0){var i=w((w(2,r.uo_1)+1|0)-n.mi_1|0,10),l=w(n.ni_1-(w(2,r.vo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.yo_1+" "+l+" "+this.rm_1[r.ap_1]+" "+a}var u=w((w(2,r.uo_1)+r.wo_1|0)-n.mi_1|0,10),v=e?0:w(n.ni_1-(w(2,r.vo_1)+r.xo_1|0)|0,10);return"1 "+t+" "+u+" "+r.yo_1+" "+v+" "+(r.cp_1?"0 1 0 0 0 1 1 0 0":r.bp_1||r.xo_1>r.wo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},s(T2).o13=function(n){if(n.ap_1<0){var r=x4(n.vo_1,n.vo_1+n.xo_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var l=i,u=x4(n.uo_1,n.uo_1+n.wo_1|0),v=M1(O1(u,10)),f=u.v_1,_=u.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,d=E(c,l);v.i(d)}while(h!==_);var g=v;K4(t,g)}while(i!==e);return t}var k;switch(n.ap_1){case 1:k=E(1,1);break;case 2:k=E(-1,1);break;case 3:k=E(-1,-1);break;default:k=E(1,-1);break}var p=k.qb(),m=k.rb();return f0([E(n.uo_1,n.vo_1),E(n.uo_1+p|0,n.vo_1),E(n.uo_1,n.vo_1+m|0)])},s(T2).i18=function(n){var r;if(n.li_1.xj_1.equals(R2())){for(var t=n.cj_1,a=V(),e=t.j();e.k();){var i=e.l();i.zo_1!==3&&a.i(i)}r=a}else{for(var l=n.cj_1,u=V(),v=l.j();v.k();){var f=v.l();f.zo_1===3&&u.i(f)}r=u}return r},s(T2).j18=function(n){for(var r=new Int32Array(4),t=this.i18(n).j();t.k();)for(var a=t.l(),e=this.o13(a).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),v=r[0],f=-l|0;r[0]=Math.max(v,f);var _=r[1],h=-u|0;r[1]=Math.max(_,h);var c=r[2],d=(l+1|0)-n.mi_1|0;r[2]=Math.max(c,d);var g=r[3],k=(u+1|0)-n.ni_1|0;r[3]=Math.max(g,k)}return r},s(T2).up=function(n,r,t){if(t&&!r)switch(n){case 0:return E("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return E("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return E("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?E("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):jm(this,n,r)};var q5;function H1(){return q5==null&&new T2,q5}function ie(n,r,t,a){this.b14_1=n,this.c14_1=r,this.d14_1=t,this.e14_1=a}function Lm(n,r){var t,a=r.oi_1,e;n:{for(var i=0,l=a.length;i<l;){var u=a[i];if(i=i+1|0,k2().w14_1.r(u)){e=!0;break n}}e=!1}return e?t=n.v14_1:t=n.t14_1,t}function H_(n,r){for(var t=v6(),a=r.oi_1,e=0,i=a.length;e<i;){var l=a[e];e=e+1|0,t.i(l)}for(var u=r.pi_1.j();u.k();){var v=u.l(),f=v.go_1.eh_1;t.i(f)}var _=r.zi_1;if(_!=null){t.i(_);for(var h=r.qi_1.j();h.k();){var c=h.l(),d=c.go_1.eh_1;t.i(d)}}for(var g=r.cj_1.j();g.k();){var k=g.l(),p=k.to_1;t.i(p)}for(var m=V(),y=t.j();y.k();){var b=y.l(),I,B=k2().u14_1;(D(B,r0)?B:o1()).r1(b)?I=!1:I=W().zk_1.t1(b)!=null,I&&m.i(b)}var C=m;if(C.m())return E(Lm(n,r),n.u14_1);for(var A=(256-n.v14_1.length|0)/3|0,q=n.v14_1.length,x=C.o(),j=Math.min(A,x),R=ca(n.v14_1,q+w(j,3)|0),L=i9(n.u14_1),T=0,O=kn(C,A).j();O.k();){var M=O.l(),N=T;T=N+1|0;var G=R0(N),U=An(W().zk_1,M),z=k2().v14_1.length+w(G,3)|0;R[z]=K3(k2(),U,1),R[z+1|0]=K3(k2(),U,.72),R[z+2|0]=K3(k2(),U,1.16),L.r2(M,z)}for(var X=L.u1(),K=V(),Z=X.j();Z.k();){var $=Z.l(),Y=W().zk_1.t1($);Y==null||K.i(Y)}for(var J=K,H=Jh(C,A).j();H.k();){var Q=H.l(),e1=An(W().zk_1,Q),n1;n:{var l1=J.j();if(!l1.k()){n1=null;break n}var S=l1.l();if(!l1.k()){n1=S;break n}var s1=S,a1=W().tn(e1,s1);do{var i1=l1.l(),_1=W().tn(e1,i1);g4(a1,_1)>0&&(S=i1,a1=_1)}while(l1.k());n1=S}var v1=n1;if(v1!=null){var k1=An(L,v1.eh_1);L.r2(Q,k1)}}return E(R,L)}function K3(n,r,t){return P5(t,r.oh_1)<<16|P5(t,r.ph_1)<<8|P5(t,r.qh_1)}function Mr(n,r){this.k18_1=n,this.l18_1=r,this.m18_1=new Int8Array(w(this.k18_1,this.l18_1))}s(Mr).n18=function(n){return Y7(this.m18_1,u4(n))},s(Mr).o18=function(n,r,t,a,e){var i=Math.max(0,n),l=this.k18_1,u=n+t|0,v=Math.min(l,u),f=Math.max(0,r),_=this.l18_1,h=r+a|0,c=Math.min(_,h);if(i>=v)return F;var d=f;if(d<c)do{var g=d;d=d+1|0,Y7(this.m18_1,u4(e),w(g,this.k18_1)+i|0,w(g,this.k18_1)+v|0)}while(d<c)},s(Mr).a13=function(n,r,t,a){var e=z1(r-t),i=Math.max(0,e),l=this.l18_1-1|0,u=z1(r+t)+1|0,v=Math.min(l,u),f=i;if(f<=v)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var d=Math.sqrt(c),g=n-d-.5,k=Math.ceil(g),p=z1(k),m=Math.max(0,p),y=this.k18_1-1|0,b=n+d-.5,I=Math.floor(b),B=z1(I),C=Math.min(y,B);m<=C&&Y7(this.m18_1,u4(a),w(_,this.k18_1)+m|0,(w(_,this.k18_1)+C|0)+1|0)}while(_!==v)},s(Mr).p18=function(n,r,t,a,e){for(var i=n.toString(),l=w(w(i.length,4),a)-a|0,u=r-(l/2|0)|0,v=t-(w(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=C1(i,f);f=f+1|0;var c=k2().x14_1[e6(h,48)],d=0;if(d<5)do{var g=d;d=d+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,C1(c,w(g,3)+p|0)===49&&this.o18(u+w(p,a)|0,v+w(g,a)|0,a,a,e)}while(k<3)}while(d<5);u=u+w(4,a)|0}};function K_(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function jr(n){this.q18_1=n}s(jr).ha=function(n,r){return this.q18_1(n,r)},s(jr).compare=function(n,r){return this.ha(n,r)},s(jr).h2=function(){return this.q18_1},s(jr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(jr).hashCode=function(){return P1(this.h2())};function P5(n,r){return q1(z1(r*n),0,255)}function Fm(n,r){var t=n.q1(),a=r.q1();return b0(t,a)}function Sr(){M5=this,this.o14_1=0,this.p14_1=1,this.q14_1=2,this.r14_1=3,this.s14_1=4;var n=this,r=new Int32Array(4+w(W().wk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=W().wk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=R0(i);r[4+w(l,3)|0]=K3(k2(),e,1),r[(4+w(l,3)|0)+1|0]=K3(k2(),e,.72),r[(4+w(l,3)|0)+2|0]=K3(k2(),e,1.16)}n.t14_1=r;for(var u=this,v=Hh(X2(W().wk_1,W().xk_1)),f=h0(O1(v,10),16),_=en(f),h=v.j();h.k();){var c=h.l(),d=c.qb(),g=c.rb(),k=E(g.eh_1,4+w(d,3)|0);_.r2(k.zb_1,k.ac_1)}u.u14_1=_;for(var p=this,m=ca(this.t14_1,4+w(W().wk_1.o()+W().xk_1.o()|0,3)|0),y=0,b=W().xk_1.j();b.k();){var I=b.l(),B=y;y=B+1|0;var C=R0(B),A=4+w(W().wk_1.o()+C|0,3)|0;m[A]=K3(k2(),I,1),m[A+1|0]=K3(k2(),I,.72),m[A+2|0]=K3(k2(),I,1.16)}p.v14_1=m;for(var q=this,x=W().xk_1,j=ka(),R=x.j();R.k();){var L=R.l(),T=L.eh_1;j.i(T)}q.w14_1=j;var O=this;O.x14_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}s(Sr).y14=function(n,r){var t=n.li_1.xj_1.equals(R2()),a=H1().j18(n),e=(n.mi_1+a[0]|0)+a[2]|0,i=(n.ni_1+a[1]|0)+a[3]|0,l=r/e|0,u=(w(r,5)/6|0)/i|0,v=Math.min(l,u),f;if(t)f=v;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,d=Math.max(3,c),g=t?w(d,6)/5|0:d,k=d/2|0,p=Math.max(4,k),m=new Mr(w(e,d)+w(p,2)|0,w(i,g)+w(p,2)|0),y=p+w(a[0],d)|0,b=p+w(a[1],g)|0;m.n18(0);var I=d/24|0,B=Math.max(1,I),C=H_(this,n),A=C.qb(),q=C.rb(),x=n.zi_1,j;x==null?j=null:j=q.t1(x);var R=j;if(R!=null){for(var L=n.qi_1.j();L.k();){var T=L.l(),O=y+w(T.ho_1,d)|0,M=b+w(T.io_1,g)|0,N=w(T.jo_1,d),G=w(T.ko_1,g),U=q.t1(T.go_1.eh_1);m.o18(O,M,N,G,U??R)}var z=n.yi_1;if(z!=null&&!t){var X=0,K=z.length-1|0;if(X<=K)do{var Z=X;if(X=X+1|0,z[Z]){var $=Z%n.mi_1|0,Y=Z/n.mi_1|0,J=n.qi_1,H;n:{for(var Q=J.j();Q.k();){var e1=Q.l();if($>=e1.ho_1&&$<(e1.ho_1+e1.jo_1|0)&&Y>=e1.io_1&&Y<(e1.io_1+e1.ko_1|0)){H=e1;break n}}H=null}var n1=H,l1=y+($+.5)*d,S=b+(Y+.5)*g,s1=d*.3,a1;n1==null?a1=null:a1=q.t1(n1.go_1.eh_1);var i1=a1;m.a13(l1,S,s1,(i1??R)+2|0)}}while(X<=K)}}var _1=H1().i18(n).j();n:for(;_1.k();){var v1=_1.l(),k1=q.t1(v1.to_1),E1;if(k1==null)continue n;E1=k1;for(var f1=E1,g1=H1().o13(v1).j();g1.k();){var B1=g1.l(),h1=B1.qb(),p1=B1.rb();m.o18(y+w(h1,d)|0,b+w(p1,g)|0,d,g,f1)}v1.ap_1<0&&(m.o18(y+w(v1.uo_1,d)|0,b+w(v1.vo_1,g)|0,w(v1.wo_1,d),B,f1+1|0),m.o18(y+w(v1.uo_1,d)|0,b+w(v1.vo_1,g)|0,B,w(v1.xo_1,g),f1+1|0))}var j1=n.pi_1.j();n:for(;j1.k();){var d1=j1.l(),S1=q.t1(d1.go_1.eh_1),R1;if(S1==null)continue n;R1=S1;var x1=R1,y1=y+w(d1.ho_1,d)|0,w1=b+w(d1.io_1,g)|0,c1=w(d1.jo_1,d),L1=w(d1.ko_1,g);if(g0().y13(d1.fo_1,n.li_1)){var Z1=y1+c1/2,i0=w1+L1/2,a0=Math.min(c1,L1)/2-B;m.a13(Z1,i0,a0,x1+1|0);var n0=d/14|0,V1=Math.max(1,n0);m.a13(Z1,i0,a0-V1,x1),g0().r18(d1.fo_1,n.li_1)&&m.a13(Z1,i0,a0*.58,x1+2|0)}else{m.o18(y1+B|0,w1+B|0,c1-w(B,2)|0,L1-w(B,2)|0,x1+1|0);var c0=d/14|0,F1=Math.max(1,c0);if(m.o18((y1+B|0)+F1|0,(w1+B|0)+F1|0,c1-w(B+F1|0,2)|0,L1-w(B+F1|0,2)|0,x1),g0().r18(d1.fo_1,n.li_1)&&!t){var e0=0,U1=d1.ko_1;if(e0<U1)do{var J1=e0;e0=e0+1|0;var l0=0,u0=d1.jo_1;if(l0<u0)do{var s0=l0;l0=l0+1|0,m.a13(y1+(s0+.5)*d,w1+(J1+.5)*g,d*.3,x1+2|0)}while(l0<u0)}while(e0<U1)}}}return new ie(m.k18_1,m.l18_1,A,m.m18_1)},s(Sr).s18=function(n,r,t){return r=r===o?2880:r,t===o?this.y14(n,r):t.y14.call(this,n,r)},s(Sr).t18=function(n,r){var t=n.mi_1,a=n.ni_1,e=Math.max(t,a)+3|0,i=r/e|0,l=8192/e|0,u=Math.max(3,l),v=Math.min(14,u),f=q1(i,v,40),_=f>=10,h=_?4:16,c=f/10|0,d=Math.max(1,c),g=f+(f/2|0)|0,k=w(n.mi_1,f)/w(f,4)|0,p=Math.max(1,k),m=((n.wi_1.o()+p|0)-1|0)/p|0,y=w(m,f+6|0)+f|0,b=H_(this,n),I=b.qb(),B=b.rb(),C=new Mr((g+w(n.mi_1,f)|0)+f|0,(g+w(n.ni_1,f)|0)+y|0);C.n18(1);var A=0,q=n.ni_1;if(A<q)do{var x=A;A=A+1|0;var j=0,R=n.mi_1;if(j<R)n:do{var L=j;j=j+1|0;var T=n.yi_1;if((T==null?null:T[w(x,n.mi_1)+L|0])===!0)continue n;var O=n.oi_1[w(x,n.mi_1)+L|0],M=W().zk_1.t1(O),N;if(M==null)continue n;N=M;var G=N,U=g+w(L,f)|0,z=g+w(x,f)|0;if(C.o18(U,z,f,f,An(B,O)),_){var X=n.wi_1.t1(O);C.p18(X??0,U+(f/2|0)|0,z+(f/2|0)|0,d,K_(this,G))}}while(j<R)}while(A<q);var K=0,Z=n.mi_1;if(K<=Z)do{var $=K;K=K+1|0,C.o18((g+w($,f)|0)-(($%16|0)===0?1:0)|0,g,($%16|0)===0?3:1,w(n.ni_1,f),($%16|0)===0?2:3)}while($!==Z);var Y=0,J=n.ni_1;if(Y<=J)do{var H=Y;Y=Y+1|0,C.o18(g,(g+w(H,f)|0)-((H%16|0)===0?1:0)|0,w(n.mi_1,f),(H%16|0)===0?3:1,(H%16|0)===0?2:3)}while(H!==J);var Q=0,e1=n.mi_1;if(Q<e1)do{var n1=Q;Q=Q+1|0,(n1===0||((n1+1|0)%h|0)===0)&&C.p18(n1+1|0,(g+w(n1,f)|0)+(f/2|0)|0,g/2|0,d,2)}while(Q<e1);var l1=0,S=n.ni_1;if(l1<S)do{var s1=l1;l1=l1+1|0,(s1===0||((s1+1|0)%h|0)===0)&&C.p18(s1+1|0,g/2|0,(g+w(s1,f)|0)+(f/2|0)|0,d,2)}while(l1<S);for(var a1=(g+w(n.ni_1,f)|0)+(f/2|0)|0,i1=n.wi_1.w1(),_1=Fm,v1=new jr(_1),k1=0,E1=S0(i1,v1).j();E1.k();){var f1=E1.l(),g1=k1;k1=g1+1|0;var B1=R0(g1);n:{var h1=f1.p1(),p1=f1.q1(),j1=W().zk_1.t1(h1),d1;if(j1==null)break n;d1=j1;var S1=d1,R1=g+w(w(B1%p|0,f),4)|0,x1=a1+w(B1/p|0,f+6|0)|0;C.o18(R1,x1,w(f,2),f,An(B,h1)),C.p18(p1,R1+f|0,x1+(f/2|0)|0,d,K_(k2(),S1))}}return new ie(C.k18_1,C.l18_1,I,C.m18_1)},s(Sr).u18=function(n,r,t){return r=r===o?2880:r,t===o?this.t18(n,r):t.t18.call(this,n,r)},s(Sr).v18=function(n){return Ki.cw(n.b14_1,n.c14_1,n.d14_1,n.e14_1)};var M5;function k2(){return M5==null&&new Sr,M5}function j5(n,r,t,a){this.w18_1=n,this.x18_1=r,this.y18_1=t,this.z18_1=a;var e,i,l=this.x18_1;if(1<=l&&l<=256){var u=this.y18_1;i=1<=u?u<=256:!1}else i=!1;if(i?e=this.z18_1.length===w(this.x18_1,this.y18_1):e=!1,!e){var v="Invalid design";throw m1(t1(v))}}function $t(n){Ku(n,this),t0(this,$t)}function Rr(n){for(;n.b19_1<n.a19_1.length&&Ke(C1(n.a19_1,n.b19_1));)n.b19_1=n.b19_1+1|0}function S5(n,r,t){if(!Hw(n.a19_1,r,n.b19_1))throw N0("Check failed.");return n.b19_1=n.b19_1+r.length|0,t}function Om(n){for(var r=n.b19_1;n.b19_1<n.a19_1.length&&(es(C1(n.a19_1,n.b19_1))||$n("+-.eE",C1(n.a19_1,n.b19_1)));)n.b19_1=n.b19_1+1|0;return dt(f4(n.a19_1,r,n.b19_1))}function J_(n){n.b19_1=n.b19_1+1|0;for(var r=I2();;){var t=n.b19_1;n.b19_1=t+1|0;var a=C1(n.a19_1,t);if(a===34)return r.toString();if(a===92){var e=n.b19_1;n.b19_1=e+1|0;var i=C1(n.a19_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(H7(Je(f4(n.a19_1,n.b19_1,n.b19_1+4|0),16))),n.b19_1=n.b19_1+4|0):r.t6(i)}else r.t6(a)}}function Dm(n){if(n.c19_1=n.c19_1+1|0,!(n.c19_1<20))throw N0("Check failed.");n.b19_1=n.b19_1+1|0;var r=V();if(Rr(n),C1(n.a19_1,n.b19_1)===93)return n.b19_1=n.b19_1+1|0,n.c19_1=n.c19_1-1|0,r;n:for(;;){r.i(n.d19()),Rr(n);var t=n.b19_1;n.b19_1=t+1|0;var a=C1(n.a19_1,t);if(a===44)continue n;if(a===93)return n.c19_1=n.c19_1-1|0,r;throw N0(t1("array"))}}function Nm(n){if(n.c19_1=n.c19_1+1|0,!(n.c19_1<20))throw N0("Check failed.");n.b19_1=n.b19_1+1|0;var r=M0();if(Rr(n),C1(n.a19_1,n.b19_1)===125)return n.b19_1=n.b19_1+1|0,n.c19_1=n.c19_1-1|0,r;n:for(;;){if(Rr(n),C1(n.a19_1,n.b19_1)!==34)throw N0("Check failed.");var t=J_(n);Rr(n);var a=n.b19_1;if(n.b19_1=a+1|0,C1(n.a19_1,a)!==58)throw N0("Check failed.");var e=n.d19();r.r2(t,e),Rr(n);var i=n.b19_1;n.b19_1=i+1|0;var l=C1(n.a19_1,i);if(l===44)continue n;if(l===125)return n.c19_1=n.c19_1-1|0,r;throw N0(t1("object"))}}function $_(n,r){return m2(r,"; ",o,o,o,o,Um)}function R5(n,r,t){var a=H4("[\\u0000-\\u001F]+").h9(r," "),e=t1(_4(E2(a)?a:o1()));return W4(e,t)}function zm(n,r,t){var a=W().zk_1.t1(r),e;if(a==null)return x7(t);e=a;var i=e,l;n:{var u=t.j();if(!u.k()){l=null;break n}var v=u.l();if(!u.k()){l=v;break n}var f=v,_=W().zk_1.t1(f),h;_==null?h=null:h=W().sn(_.rh_1,_.sh_1,_.th_1,i);var c=h,d=c??34028235e31;do{var g=u.l(),k=W().zk_1.t1(g),p;k==null?p=null:p=W().sn(k.rh_1,k.sh_1,k.th_1,i);var m=p,y=m??34028235e31;g4(d,y)>0&&(v=g,d=y)}while(u.k());l=v}var b=l;return b??x7(t)}function T5(n,r){for(var t=new $2('"'),a=0,e=r.length;a<e;){var i=C1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):y2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function Y_(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),l=i.p1(),u=i.q1(),v=l!=null&&typeof l=="string"?l:null,f=v==null?null:hc(v),_,h=f;if((h==null?null:new e4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var d;if(u!=null&&typeof u=="string"){var g=te.n15(u),k;g==null?k=null:k=Gm(D4(),g,t);var p=k,m;if(p==null){var y;r:{for(var b=t.j();b.k();){var I=b.l(),B,C=t1(_4(E2(u)?u:o1()));if(Ba(I.fh_1,C,!0))B=!0;else{var A=w2().sr(I),q=t1(_4(E2(u)?u:o1()));B=Ba(A,q,!0)}if(B){y=I;break r}}y=null}m=y}else m=p;d=m}else if(u!=null&&typeof u=="number"){var x;r:{for(var j=t.j();j.k();){var R=j.l();if(R.eh_1===z1(u)){x=R;break r}}x=null}d=x}else d=null;var L=d,T;if(L==null)continue n;T=L;var O=T,M=new e4(c),N=O.eh_1;a.r2(M,N)}}function Gm(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,l;n:{for(var u=t.j();u.k();){var v=u.l();if(v.oh_1===a&&v.ph_1===e&&v.qh_1===i){l=v;break n}}l=null}var f=l;if(f!=null)return f;var _=L3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var d=c.l();if(!c.k()){h=d;break n}var g=d,k=W().sn(_[0],_[1],_[2],g);do{var p=c.l(),m=W().sn(_[0],_[1],_[2],p);g4(k,m)>0&&(d=p,k=m)}while(c.k());h=d}var y=h;return y??W().al_1}function Wm(n,r,t,a,e,i){for(var l=t2(r.o(),512),u=kn(r,l),v=M1(O1(u,10)),f=u.j();f.k();){var _=f.l(),h=_.length;v.i(h)}var c=new ue(v),d=Pe(c).w1(),g;n:{var k=d.j();if(!k.k()){g=null;break n}var p=k.l();if(!k.k()){g=p;break n}var m=p.q1();do{var y=k.l(),b=y.q1();g4(m,b)<0&&(p=y,m=b)}while(k.k());g=p}for(var I=g,B=q1(U0(I).p1(),1,512),C=X0(),A=kn(r,l).j();A.k();)for(var q=A.l(),x=0;x<I1(q);){var j=O2(q,x);x=x+1|0;var R=e.t1(new e4(j));if(R!=null){var L=C.t1(R),T=(L??0)+1|0;C.r2(R,T)}}var O=C.w1(),M;n:{var N=O.j();if(!N.k()){M=null;break n}var G=N.l();if(!N.k()){M=G;break n}var U=G.q1();do{var z=N.l(),X=z.q1();g4(U,X)<0&&(G=z,U=X)}while(N.k());M=G}for(var K=M,Z=K==null?null:K.p1(),$=Z??$h(e.v1()),Y=$??Q2(i).eh_1,J=0,H=w(t,a),Q=new Int32Array(H);J<H;){var e1=J,n1=e1%t|0,l1=e1/t|0,S=r.n(t2(w(l1,l)/a|0,l-1|0)),s1=w(n1,B)/t|0,a1;if(s1<S.length){var i1=e.t1(new e4(C1(S,s1)));a1=i1??Y}else a1=Y;Q[e1]=a1,J=J+1|0}return Q}function L5(n,r){this.a19_1=n,this.b19_1=r,this.c19_1=0}s(L5).d19=function(){if(Rr(this),this.b19_1>=this.a19_1.length)throw N0(t1("end"));var n=C1(this.a19_1,this.b19_1);return n===123?Nm(this):n===91?Dm(this):n===34?J_(this):n===116?S5(this,"true",!0):n===102?S5(this,"false",!1):n===110?S5(this,"null",null):Om(this)};function Tr(n){this.e19_1=n}s(Tr).ha=function(n,r){return this.e19_1(n,r)},s(Tr).compare=function(n,r){return this.ha(n,r)},s(Tr).h2=function(){return this.e19_1},s(Tr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Tr).hashCode=function(){return P1(this.h2())};function Um(n){return D4().k19(n)+" "+w2().sr(n)}function le(n){this.l19_1=n}s(le).p2=function(){return this.l19_1.j()},s(le).nq=function(n){return n},s(le).q2=function(n){return this.nq(n)};function Xm(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function ue(n){this.m19_1=n}s(ue).p2=function(){return this.m19_1.j()},s(ue).nq=function(n){return n},s(ue).q2=function(n){return this.nq(n)};function J3(){F5=this,this.f19_1=400,this.g19_1=300,this.h19_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.i19_1=126,this.j19_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}s(J3).n19=function(n){for(var r=g0().in(g0().hn(n),n),t=g0().gn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.i(i)}var l;if(a.m()){var u=g0().kn(n);l=u??g0().gn(n)}else l=a;for(var v=l,f=V(),_=v.j();_.k();){var h=_.l();n.ak_1.r(h.eh_1)||f.i(h)}var c;return f.m()?c=v:c=f,c},s(J3).k19=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+vn(Y6(r,16),6,48).toUpperCase()},s(J3).o19=function(n,r,t,a){return"Design: "+R5(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+$_(this,a)+"."},s(J3).p19=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+R5(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+$_(this,e)+".")},s(J3).q19=function(n,r,t,a){if(a.length!==w(r,t)){var e="Invalid grid";throw m1(t1(e))}for(var i=il(a),l=new le(i),u=Pe(l).w1(),v=Xm,f=new Tr(v),_=S0(u,f),h=M1(O1(_,10)),c=_.j();c.k();){var d=c.l(),g=d.p1();h.i(g)}for(var k=h,p=X0(),m=0,y=k.j();y.k();){var b=y.l(),I=m;m=I+1|0;var B=R0(I),C=new e4(B<89?C1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",B):An(p,zm(D4(),b,p.u1())).a1_1);p.r2(b,C)}var A=I2();A.s6('{"name":').s6(T5(this,W4(n,60))).s6(',"palette":{');for(var q=p.w1(),x=V(),j=q.j();j.k();){var R=j.l(),L=p.w1(),T;n:{for(var O=L.j();O.k();){var M=O.l();if(M.q1().equals(R.q1())){T=M;break n}}throw B2("Collection contains no element matching the predicate.")}T.p1()===R.p1()&&x.i(R)}for(var N=0,G=x.j();G.k();){var U=G.l(),z=N;N=z+1|0;var X=R0(z),K=U.p1(),Z=U.q1().a1_1;X>0&&A.t6(44);var $=W().zk_1.t1(K),Y=$??W().al_1;A.s6(T5(D4(),H2(Z))).t6(58).s6(T5(D4(),D4().k19(Y)))}A.s6('},"rows":[');var J=0;if(J<t)do{var H=J;J=J+1|0,H>0&&A.t6(44),A.t6(34);var Q=0;if(Q<r)do{var e1=Q;Q=Q+1|0,A.t6(An(p,a[w(H,r)+e1|0]).a1_1)}while(Q<r);A.t6(34)}while(J<t);return A.s6("]}").toString()},s(J3).r19=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var l="Invalid size";throw m1(t1(l))}if(!(e==null||e.length===w(r,t))){var u="Invalid grid";throw m1(t1(u))}var v;a.m()?v=W().wk_1:v=a;var f=v,_=this.s19(n),h;if(_==null)throw new $t("The AI didn't return a design. Try again or reword it.");h=_;var c=h,d=M0(),g;i==null?g=null:g=this.s19(i);var k=g,p=k==null?null:k.t1("palette"),m=p!=null&&D(p,r0)?p:null;m==null||Y_(D4(),m,f,d);var y=c.t1("palette"),b=y!=null&&D(y,r0)?y:null;b==null||Y_(D4(),b,f,d);var I=c.t1("name"),B=I!=null&&typeof I=="string"?I:null,C;B==null?C=null:C=R5(D4(),B,60);var A=C,q=A??"",x=c.t1("rows"),j=x!=null&&D(x,Y0)?x:null,R;if(j==null)R=null;else{for(var L=V(),T=j.j();T.k();){var O=T.l(),M=O!=null&&typeof O=="string"?O:null;M==null||L.i(M)}R=L}var N=R,G;if(N==null)G=null;else{for(var U=V(),z=N.j();z.k();){var X=z.l();I1(X)>0&&U.i(X)}G=U}var K=G,Z=c.t1("patches"),$=Z!=null&&D(Z,Y0)?Z:null;if(!(K==null||K.m())){if(d.m())throw new $t("The AI's design had no colors.");return new j5(q,r,t,Wm(this,K,r,t,d,f))}if(e!=null&&$!=null){var Y=e.slice(),J=0,H=kn($,400).j();n:for(;H.k();){var Q=H.l(),e1=Q!=null&&D(Q,r0)?Q:null,n1;if(e1==null)continue n;n1=e1;var l1=n1,S=(D(l1,r0)?l1:o1()).t1("x"),s1=S!=null&&typeof S=="number"?S:null,a1=s1==null?null:z1(s1),i1;if(a1==null)continue n;i1=a1;var _1=i1,v1=(D(l1,r0)?l1:o1()).t1("y"),k1=v1!=null&&typeof v1=="number"?v1:null,E1=k1==null?null:z1(k1),f1;if(E1==null)continue n;f1=E1;var g1=f1,B1=(D(l1,r0)?l1:o1()).t1("rows"),h1=B1!=null&&D(B1,Y0)?B1:null,p1;if(h1==null)p1=null;else{for(var j1=V(),d1=h1.j();d1.k();){var S1=d1.l(),R1=S1!=null&&typeof S1=="string"?S1:null;R1==null||j1.i(R1)}p1=j1}var x1=p1,y1;if(x1==null)continue n;y1=x1;for(var w1=y1,c1=0,L1=kn(w1,t).j();L1.k();){var Z1=L1.l(),i0=c1;c1=i0+1|0;var a0=R0(i0);r:{var n0=g1+a0|0;if(!(0<=n0&&n0<t))break r;for(var V1=0,c0=W4(Z1,r),F1=0;F1<I1(c0);){var e0=O2(c0,F1);F1=F1+1|0;var U1=V1;V1=U1+1|0;var J1=_1+U1|0,l0=d.t1(new e4(e0));0<=J1&&J1<r&&e0!==126&&l0!=null&&(Y[w(n0,r)+J1|0]=l0,J=J+1|0)}}}}if(J===0)throw new $t("The AI didn't change anything. Try describing the change differently.");return new j5(q,r,t,Y)}throw new $t("The AI's answer had no rows to build.")},s(J3).s19=function(n){if(n.length>6e5)return null;var r=Ma(n,123);if(r<0)return null;var t;try{var a=new L5(n,r).d19(),e=a!=null&&D(a,r0)?a:null;t=e}catch(v){var i;if(v instanceof Error){var l=v;i=nv(l)}else throw v;t=i}var u=t;return Qs(u)?null:u};var F5;function D4(){return F5==null&&new J3,F5}function Yt(n,r,t){this.t19_1=n,this.u19_1=r,this.v19_1=t}s(Yt).toString=function(){return"Grid(cols="+this.t19_1+", rows="+this.u19_1+", side="+this.v19_1+")"},s(Yt).hashCode=function(){var n=this.t19_1;return n=w(n,31)+this.u19_1|0,n=w(n,31)+this.v19_1|0,n},s(Yt).equals=function(n){return this===n?!0:!(!(n instanceof Yt)||this.t19_1!==n.t19_1||this.u19_1!==n.u19_1||this.v19_1!==n.v19_1)};function se(n,r,t,a,e,i){a=a===o?o0():a,e=e===o?1:e,i=i===o?16:i,this.bm_1=n,this.cm_1=r,this.dm_1=t,this.em_1=a,this.fm_1=e,this.gm_1=i}s(se).lq=function(n,r){var t=c2(this.em_1,w(r,this.fm_1)+n|0);return t??this.bm_1},s(se).hm=function(n,r){return this.lq((n%r|0)/this.gm_1|0,(n/r|0)/this.gm_1|0)};function P6(n){this.w19_1=n}s(P6).ha=function(n,r){return this.w19_1(n,r)},s(P6).compare=function(n,r){return this.ha(n,r)},s(P6).h2=function(){return this.w19_1},s(P6).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(P6).hashCode=function(){return P1(this.h2())};function ve(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[w(e,n)+a|0])!==!0:i=!1,i}function Hm(n,r){var t=n.q1(),a=r.q1();return b0(t,a)}function Km(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=b0(i,l)}return e}}function Lr(){O5=this,this.vl_1=f0([11,1,86,85,2,69,6,36,7,5,3,88]),this.wl_1=f0([11,86,1,6,7,2]),this.xl_1=f0([86,1,2,3,5,6,7,9,36]),this.yl_1=a6(X2(X2(this.vl_1,this.wl_1),this.xl_1)),this.zl_1=256}s(Lr).x19=function(n){return n.equals(jn())||n.zn()!=null},s(Lr).y19=function(n){switch(n.y1_1){case 0:return this.vl_1;case 2:return this.wl_1;case 4:return this.xl_1;default:return o0()}},s(Lr).z19=function(n,r,t){if(!this.x19(n))return null;var a=n.zn(),e=a??16,i=((r+e|0)-1|0)/e|0,l=Math.max(1,i),u=((t+e|0)-1|0)/e|0,v=Math.max(1,u);return new Yt(l,v,e)},s(Lr).am=function(n,r,t,a,e,i){if(!this.x19(e))return null;var l=this.y19(e),u=a.jk_1.ol_1,v;if(u==null)v=null;else{var f;l.r(u)?f=u:f=null,v=f}var _=v,h=_??this.a1a(n,r,t,l,i),c=U0(this.z19(e,r,t)),d=a.jk_1.ql_1,g=w(c.t19_1,c.u19_1),k=M1(g),p=0;if(p<g)do{var m=p;p=p+1|0;var y=d.o()===g&&l.r(d.n(m))?d.n(m):h;k.i(y)}while(p<g);var b=k,I=new se(h,null,0,b,c.t19_1,c.v19_1);if(!a.jk_1.pl_1)return I;for(var B={_v:0},C=0,A=n.length,q=z6(A);C<A;){var x=C,j;(i==null?null:i[x])!==!0?j=n[x]===I.hm(x,r):j=!1;var R=j;R&&(B._v=B._v+1|0),q[x]=R,C=C+1|0}var L=q;return new se(h,B._v>0?L:null,B._v,b,c.t19_1,c.v19_1)},s(Lr).a1a=function(n,r,t,a,e){if(a.m())return W().al_1.eh_1;var i=X0(),l=0,u=0;if(u<t)do{var v=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!ve(r,t,e,_,v))continue n;var h=!ve(r,t,e,_-1|0,v)||!ve(r,t,e,_+1|0,v)||!ve(r,t,e,_,v-1|0)||!ve(r,t,e,_,v+1|0);if(!h)continue n;l=l+1|0;var c=n[w(v,r)+_|0],d=i.t1(c),g=(d??0)+1|0;i.r2(c,g)}while(f<r)}while(u<t);if(l===0)return Q2(a);var k=i.w1(),p=Hm,m=new P6(p),y=Km(m),b=new P6(y),I=U0(Yh(k,b)).p1();if(a.r(I))return I;var B;n:{var C=a.j();if(!C.k()){B=null;break n}var A=C.l();if(!C.k()){B=A;break n}var q=A,x=i.t1(q),j=x??0;do{var R=C.l(),L=i.t1(R),T=L??0;g4(j,T)<0&&(A=R,j=T)}while(C.k());B=A}var O=U0(B),M=i.t1(O);if(w(M??0,4)>=l)return O;var N=W().zk_1.t1(I),G;if(N==null)return Q2(a);G=N;var U=G,z;n:{var X=a.j();if(!X.k()){z=null;break n}var K=X.l();if(!X.k()){z=K;break n}var Z=K,$=W().zk_1.t1(Z),Y;$==null?Y=null:Y=W().tn(U,$);var J=Y,H=J??34028235e31;do{var Q=X.l(),e1=W().zk_1.t1(Q),n1;e1==null?n1=null:n1=W().tn(U,e1);var l1=n1,S=l1??34028235e31;g4(H,S)>0&&(K=Q,H=S)}while(X.k());z=K}return U0(z)};var O5;function M6(){return O5==null&&new Lr,O5}var Q_;function j6(){if(Q_)return F;Q_=!0,Z_=new Fr("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),V_=new Fr("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),nh=new Fr("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),rh=new Fr("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),th=new Fr("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),ah=new Fr("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var Z_,V_,nh,rh,th,ah;function Jm(){return j6(),[Qm(),Zm(),uh(),Vm(),ny(),ry()]}function $m(){return j6(),D5==null&&(D5=S4(Jm())),D5}var D5;function Fr(n,r,t,a,e,i){K1.call(this,n,r),this.d1a_1=t,this.e1a_1=a,this.f1a_1=e,this.g1a_1=i}function Or(){}s(Or).h1a=function(n,r){for(var t=I2(),a=0,e=n.length;a<e;){var i=C1(n,a);a=a+1|0;var l=j2(i),u=l<32||(127<=l?l<=159:!1)||l===8232||l===8233||(8234<=l?l<=8238:!1)||(8294<=l?l<=8297:!1)||l===65279||Fg(i);t.t6(u?32:i)}var v=t.toString(),f=t1(_4(E2(v)?v:o1())),_=H4("\\s+").h9(f," "),h=W4(_,60),c=t1(_4(E2(h)?h:o1())),d;return I1(c)===0?d=r:d=c,d},s(Or).m14=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.h1a(n,r):t.h1a.call(this,n,r)},s(Or).i1a=function(n){var r=this.m14(n).toLowerCase(),t=H4("[^a-z0-9]+").h9(r,"_"),a=J9(W4(J9(t,w4([95])),32),w4([95])),e;return I1(a)===0?e="studcraft_mosaic":e=a,e},s(Or).j1a=function(n,r,t){return this.i1a(n)+"_"+r.mi_1+"x"+r.ni_1+"_"+t.e1a_1+"."+t.f1a_1},s(Or).k1a=function(n){for(var r=this.m14(n),t=M1(I1(r)),a=0;a<I1(r);){var e=O2(r,a);a=a+1|0;var i,l=j2(e);32<=l&&l<=126?i=e:i=63;var u=new e4(i);t.i(u)}return"StudCraft mosaic: "+m2(t,"")};var i3;function oI(){return i3}function eh(n,r){return r.li_1.xj_1.equals(R2())}function d7(n,r,t){return w(t-r.mi_1|0,10)}function w7(n,r,t){return w(r.ni_1-t|0,10)}function D0(n,r,t){r.s6(t).s6(`\r
`)}function fe(n,r,t,a){D0(n,r,"0 FILE "+t),D0(n,r,"0 "+i3.k1a(a)),D0(n,r,"0 Name: "+t),D0(n,r,"0 Author: StudCraft")}function ih(n,r,t){for(var a=t.qi_1.j();a.k();){var e=a.l();D0(Q1,r,Q1.l1a(t,e))}for(var i=t.ri_1.j();i.k();){var l=i.l();D0(Q1,r,Q1.m1a(t,l))}}function Dr(n){this.n1a_1=n}s(Dr).ha=function(n,r){return this.n1a_1(n,r)},s(Dr).compare=function(n,r){return this.ha(n,r)},s(Dr).h2=function(){return this.n1a_1},s(Dr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Dr).hashCode=function(){return P1(this.h2())};function lh(n){var r=w(z1(n)/16|0,16);return r+q1(z1(n-r+.5),3,13)|0}function Ym(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function l3(){this.j12_1="1 0 0 0 1 0 0 0 1",this.k12_1="0 0 1 0 1 0 -1 0 0",this.l12_1=8,this.m12_1=26,this.n12_1=24}s(l3).o12=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.jj_1+".dat"}},s(l3).o1a=function(n,r){var t=w2().q13(r.go_1.eh_1),a=d7(this,n,w(2,r.ho_1)+r.jo_1|0),e=g0().p1a(r.fo_1,n.li_1);if(eh(this,n))return"1 "+t+" "+a+" "+w(-((n.ni_1-1|0)-r.io_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=w7(this,n,w(2,r.io_1)+r.ko_1|0),l=r.ko_1>r.jo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+l+" "+e},s(l3).l1a=function(n,r){var t;switch(r.fo_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=d7(this,n,w(2,r.ho_1+t|0)),e=w7(this,n,w(2,r.io_1+t|0));return"1 "+w2().q13(r.go_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.o12(r.fo_1)},s(l3).m1a=function(n,r){var t=w2().q13(11),a;return r.hu_1?a="1 "+t+" "+d7(this,n,w(2,lh(r.fu_1)))+" 26 "+w7(this,n,w(2,z1(r.gu_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+d7(this,n,w(2,z1(r.fu_1)))+" 26 "+w7(this,n,w(2,lh(r.gu_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},s(l3).q1a=function(n,r,t){var a=I2();fe(Q1,a,t,n),r.qi_1.m()||(ih(Q1,a,r),D0(Q1,a,"0 STEP"));var e;if(eh(Q1,r)){for(var i=r.cj_1,l=V(),u=i.j();u.k();){var v=u.l();v.zo_1===0&&l.i(v)}e=l}else e=o0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();D0(Q1,a,H1().h18(r,h))}D0(Q1,a,"0 STEP")}var c=Eu(r.pi_1.o()),d=r.ti_1.j();n:for(;d.k();){var g=d.l();if(g.zp_1)continue n;for(var k=g.aq_1,p=V(),m=k.j();m.k();){var y=m.l();y.lo_1>=1&&c.i(y.eo_1)&&p.i(y)}var b=p;if(b.m())continue n;for(var I=b.j();I.k();){var B=I.l();D0(Q1,a,Q1.o1a(r,B))}D0(Q1,a,"0 STEP")}for(var C=r.pi_1,A=V(),q=C.j();q.k();){var x=q.l();c.i(x.eo_1)&&A.i(x)}var j=A;if(!j.m()){for(var R=j.j();R.k();){var L=R.l();D0(Q1,a,Q1.o1a(r,L))}D0(Q1,a,"0 STEP")}for(var T=Qh(r.cj_1,a6(f)),O=M0(),M=T.j();M.k();){var N=M.l(),G=N.zo_1,U=O.t1(G),z;if(U==null){var X=V();O.r2(G,X),z=X}else z=U;var K=z;K.i(N)}for(var Z=O.w1(),$=Ym,Y=new Dr($),J=S0(Z,Y).j();J.k();){for(var H=J.l().q1(),Q=H.j();Q.k();){var e1=Q.l();D0(Q1,a,H1().h18(r,e1))}D0(Q1,a,"0 STEP")}return D0(Q1,a,"0 NOFILE"),a.toString()},s(l3).r1a=function(n,r,t,a){return t=t===o?i3.i1a(n)+".ldr":t,a===o?this.q1a(n,r,t):a.q1a.call(this,n,r,t)},s(l3).s1a=function(n,r){var t=I2(),a=i3.i1a(n)+".mpd";fe(Q1,t,a,n),r.qi_1.m()||(D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),D0(Q1,t,"0 STEP")),D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),D0(Q1,t,"0 STEP"),r.cj_1.m()||(D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),D0(Q1,t,"0 STEP")),D0(Q1,t,"0 NOFILE"),r.qi_1.m()||(fe(Q1,t,"backing_frame.ldr",n+" backing"),ih(Q1,t,r),D0(Q1,t,"0 NOFILE")),fe(Q1,t,"mosaic_surface.ldr",n+" surface");for(var e=r.pi_1.j();e.k();){var i=e.l();D0(Q1,t,Q1.o1a(r,i))}if(D0(Q1,t,"0 NOFILE"),!r.cj_1.m()){fe(Q1,t,"mosaic_frame.ldr",n+" frame");for(var l=r.cj_1.j();l.k();){var u=l.l();D0(Q1,t,H1().h18(r,u))}D0(Q1,t,"0 NOFILE")}return t.toString()},s(l3).t1a=function(n){return((n.pi_1.o()+n.qi_1.o()|0)+n.ri_1.o()|0)+n.cj_1.o()|0};var Q1;function _I(){return Q1}function N5(){}s(N5).l14=function(n,r){var t=new Int8Array([-17,-69,-65]),a=gt(Q1.q1a(n,r,i3.i1a(n)+".io")),e=Hl([t,a]),i='{"version":"2.26.10_1","total_parts":'+Q1.t1a(r)+',"parts_db_version":200}';return Xi.bw(f0([E("model.ldr",e),E("thumbnail.png",k2().v18(k2().y14(r,512))),E("errorPartList.err",gt("[]")),E(".info",gt(i))]))};var z5;function hI(){return z5}function g7(){}s(g7).j1a=function(n,r,t){return i3.j1a(n,r,t)},s(g7).u1a=function(n,r,t){var a;switch(t.y1_1){case 0:a=k2().v18(k2().s18(r));break;case 1:a=k2().v18(k2().u18(r));break;case 2:a=Y4.l14(n,r);break;case 3:a=z5.l14(n,r);break;case 4:a=gt(Q1.r1a(n,r));break;case 5:a=gt(Q1.s1a(n,r));break;default:yn();break}return a};var oe;function cI(){return oe}function Qm(){return j6(),Z_}function Zm(){return j6(),V_}function uh(){return j6(),nh}function Vm(){return j6(),rh}function ny(){return j6(),th}function ry(){return j6(),ah}function _e(n,r,t,a,e,i,l,u){this.d15_1=n,this.e15_1=r,this.f15_1=t,this.g15_1=a,this.h15_1=e,this.i15_1=i,this.j15_1=l,this.k15_1=u}function sh(){G5=this,this.v1a_1=H4("pr\\d|pat\\d")}var G5;function vh(){return G5==null&&new sh,G5}function he(n,r,t,a,e,i){vh(),this.w1a_1=n,this.x1a_1=r,this.y1a_1=t,this.z1a_1=a,this.a1b_1=e,this.b1b_1=i}s(he).c1b=function(){return vh().v1a_1.e9(this.w1a_1)||O0(this.z1a_1," Print",!0)||O0(this.z1a_1,"Pattern",!0)},s(he).d1b=function(){return B4().l1b(this.z1a_1)};function Qt(n,r){var t=B9(B9(B9(r,9,32),10,32),13,32),a=t1(_4(E2(t)?t:o1()));return W4(a,200)}function ty(n,r){var t=Y6(r&16777215,16).toUpperCase();return vn(t,6,48)}function W5(){U5=this,this.m1b_1="StudCraft Rebrickable catalog 1",this.n1b_1=2e4,this.o1b_1=2e3,this.p1b_1=H4("[A-Za-z0-9.\\-]{1,40}")}s(W5).q1b=function(n){var r;if(n==null||I1(n)===0?r=!0:r=!Kn(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",l=lc($9(n),1).j();n:for(;l.k();){var u=l.l();if(I1(u)===0)continue n;var v=Yn(u,w4([9]));switch(v.n(0)){case"S":if(v.o()!==3)return null;e=v.n(1),i=v.n(2);break;case"C":if(v.o()!==9||t.o()>=2e3)return null;var f=H0(v.n(1)),_;if(f==null)return null;_=f;var h=_,c=H0(v.n(2)),d;if(c==null)d=null;else{var g;1<=c&&c<=99999?g=c:g=null,d=g}var k=d,p;if(k==null)return null;p=k;var m=p,y,b=v.n(3);if(I1(b)===0)y=null;else{var I=H0(v.n(3)),B;if(I==null)return null;B=I,y=B}var C=y,A=v.n(4),q;A.length===6?q=A:q=null;var x=q,j=x==null?null:p8(x,16),R;if(j==null)return null;R=j;var L=R,T=v.n(5)==="1",O=H0(v.n(6)),M;if(O==null)return null;M=O;var N=new _e(h,m,C,L,T,M,v.n(7),v.n(8));t.i(N);break;case"P":if(v.o()!==7||a.o()>=2e4||!this.p1b_1.d9(v.n(1))||!this.p1b_1.d9(v.n(2))||!this.p1b_1.d9(v.n(3)))return null;var G,U=v.n(6);if(I1(U)===0)G=new Int32Array(0);else{for(var z=Yn(v.n(6),w4([44])),X=M1(O1(z,10)),K=z.j();K.k();){var Z=K.l(),$=H0(Z),Y;if($==null)return null;Y=$;var J=Y;X.i(J)}G=va(X)}var H=G,Q=new he(v.n(1),v.n(2),v.n(3),v.n(5),v.n(4),H);a.i(Q);break;default:return null}}return a.m()?null:new $3(t,a,e,i)};var U5;function u3(){return U5==null&&new W5,U5}function ay(n){return n.c1b()}function ey(n){return-n.b1b_1.length|0}function iy(n){return n.z1a_1}function ly(n){return n.w1a_1}function uy(n){return function(){for(var r=n.s1b_1,t=V(),a=r.j();a.k();){var e=a.l();e.d1b()&&t.i(e)}var i=t,l=ay,u=ey,v=iy;return S0(i,xa([l,u,v,ly]))}}function sy(){return _a(function(n){return n.z1b()},1,0,1)}function $3(n,r,t,a){u3(),this.r1b_1=n,this.s1b_1=r,this.t1b_1=t,this.u1b_1=a;for(var e=this,i=this.s1b_1,l=h0(O1(i,10),16),u=en(l),v=i.j();v.k();){var f=v.l(),_=f.w1a_1;u.r2(_,f)}e.v1b_1=u;for(var h=this,c=X0(),d=this.s1b_1.j();d.k();){var g=d.l(),k=g.x1a_1;if(!(D(c,r0)?c:o1()).r1(k)){var p=g.x1a_1;c.r2(p,g)}}h.w1b_1=c;for(var m=this,y=this.r1b_1,b=h0(O1(y,10),16),I=en(b),B=y.j();B.k();){var C=B.l(),A=C.e15_1;I.r2(A,C)}m.x1b_1=I;var q=this;q.y1b_1=Ue(uy(this))}s($3).a1c=function(n){var r=this.v1b_1.t1(n);return r??this.w1b_1.t1(n)},s($3).c15=function(n){return this.x1b_1.t1(n)},s($3).z1b=function(){var n=this.y1b_1,r=ma;return xe("studChoices",1,r,sy(),null),n.q1()},s($3).b1c=function(){return this.r1b_1.m()&&this.t1b_1==="BrickCraft"},s($3).c1c=function(){var n;if(this.b1c()){var r=this.s1b_1,t;n:{var a;if(D(r,N1)?a=r.m():a=!1,a){t=0;break n}for(var e=0,i=r.j();i.k();){var l=i.l();l.d1b()&&(e=e+1|0,X4(e))}t=e}n=""+t+" 1x1 elements built in, with the colors each is made in (Rebrickable data, "+this.u1b_1+")"}else{var u=this.s1b_1,v;n:{var f;if(D(u,N1)?f=u.m():f=!1,f){v=0;break n}for(var _=0,h=u.j();h.k();){var c=h.l();c.d1b()&&(_=_+1|0,X4(_))}v=_}n=""+v+" 1x1 elements, "+this.r1b_1.o()+" colors, from "+this.t1b_1+" ("+this.u1b_1+")"}return n},s($3).px=function(){var n=I2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6(Qt(u3(),this.t1b_1)).t6(9).s6(Qt(u3(),this.u1b_1)).t6(10);for(var r=this.r1b_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.d15_1).t6(9).q8(t.e15_1).t6(9),e=t.f15_1;a.r6(e??"").t6(9).s6(ty(u3(),t.g15_1)).t6(9).q8(t.h15_1?1:0).t6(9).q8(t.i15_1).t6(9).s6(Qt(u3(),t.j15_1)).t6(9).s6(Qt(u3(),t.k15_1)).t6(10)}for(var i=this.s1b_1.j();i.k();){var l=i.l();n.s6("P	").s6(l.w1a_1).t6(9).s6(l.x1a_1).t6(9).s6(l.y1a_1).t6(9).s6(Qt(u3(),l.a1b_1)).t6(9).s6(Qt(u3(),l.z1a_1)).t6(9).s6(ll(l.b1b_1,",")).t6(10)}return n.toString()};function fh(n,r){var t=H9(H9(r,47),92).toLowerCase();return Ws(t,".gz")}function vy(n,r){var t=t1(_4(E2(r)?r:o1())),a=Ws(K9(t,"["),"]"),e=C7(zg(a,['", "','","'])),i=e??"",l=t1(_4(E2(i)?i:o1())),u=J9(l,w4([34]));return W4(u,80)}function oh(n,r,t,a){this.d1c_1=n,this.e1c_1=r,this.f1c_1=t,this.g1c_1=a}function _h(n,r){this.h1c_1=n,this.i1c_1=r}function X5(){H5=this,this.e1b_1=T9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.f1b_1=H4("[A-Za-z0-9.\\-]{1,40}"),this.g1b_1=H4("(\\d+) x (\\d+)"),this.h1b_1=f0(["Duplo","Sticker","Non-LEGO"]),this.i1b_1=T9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.j1b_1=Ca([E("6141","4073"),E("3070b","3070")]),this.k1b_1=Ca([E("98138","Tile Round 1 x 1"),E("6141","Plate Round 1 x 1"),E("3024","Plate 1 x 1"),E("3070b","Tile 1 x 1 with Groove"),E("3023","Plate 1 x 2"),E("3022","Plate 2 x 2"),E("3710","Plate 1 x 4"),E("3020","Plate 2 x 4"),E("3005","Brick 1 x 1"),E("3004","Brick 1 x 2"),E("3622","Brick 1 x 3"),E("3010","Brick 1 x 4")])}s(X5).l1b=function(n){var r=this.g1b_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var H5;function B4(){return H5==null&&new X5,H5}function Nr(n){this.j1c_1=n}s(Nr).ha=function(n,r){return this.j1c_1(n,r)},s(Nr).compare=function(n,r){return this.ha(n,r)},s(Nr).h2=function(){return this.j1c_1},s(Nr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Nr).hashCode=function(){return P1(this.h2())};function C2(n,r){return n.n1(r)}function Zt(n,r){for(;n.k();){var t=n.l();b8(t)||r(k7.k1c(t))}}function fy(n,r,t){return function(a){var e=c2(a,n),i;e==null?i=null:i=t1(_4(E2(e)?e:o1()));var l=i,u=l??"",v=c2(a,r),f;v==null?f=null:f=t1(_4(E2(v)?v:o1()));var _=f,h=_==null?null:H0(_),c;if(h==null)return F;c=h;var d=c,g;if(B4().f1b_1.d9(u)){var k=t.u1c_1,p=k.t1(u),m;if(p==null){var y=ka();k.r2(u,y),m=y}else m=p;m.i(d),g=F}return F}}function oy(n,r,t,a,e,i){return function(l){var u=c2(l,n),v=u==null?null:H0(u),f;if(v==null)return F;f=v;var _=f,h=c2(l,r),c;h==null?c=null:c=t1(_4(E2(h)?h:o1()));var d=c,g;if(d==null)g=null;else{var k;d.length===6?k=d:k=null,g=k}var p=g,m=p==null?null:p8(p,16),y;if(m==null)return F;y=m;var b=y,I=t.l1c_1,B=c2(l,a),C=(B==null?null:Ba(B,"true",!0))===!0,A=c2(l,e),q=A==null?null:H0(A),x=q??0,j=c2(l,i),R=j??"",L=new oh(b,C,x,W4(R,80));return I.r2(_,L),F}}function _y(n,r,t,a,e,i){return function(l){var u;if(n>=0&&!Ba(c2(l,n),"true",!0))return F;var v=c2(l,r),f=v==null?null:H0(v),_;if(f==null)return F;_=f;var h=_,c=c2(l,t),d=c==null?null:H0(c),g;if(d==null)return F;g=d;var k=g,p=c2(l,a),m;if(p==="BL"){var y,b=e.m1c_1;if(!(D(b,r0)?b:o1()).r1(h)){e.m1c_1.r2(h,k);var I=e.n1c_1,B=B4(),C=c2(l,i),A=C??"",q=vy(B,A);I.r2(h,q),y=F}m=y}else if(p==="LD"){var x,j=e.o1c_1;(D(j,r0)?j:o1()).r1(h)||(e.o1c_1.r2(h,k),x=F),m=x}return F}}function hy(n,r,t,a){return function(e){var i=c2(e,n),l=i??"",u=c2(e,r),v=u??"",f;if(B4().f1b_1.d9(l)&&(B4().l1b(v)||B4().i1b_1.r(l))){var _=t.p1c_1,h=new _h(W4(v,160),"");_.r2(l,h);var c=c2(e,a);c==null||t.q1c_1.r2(l,c),f=F}return F}}function cy(n,r,t){return function(a){var e=n.r1c_1,i=c2(a,r),l=i??"",u=c2(a,t),v=u??"";return e.r2(l,v),F}}function dy(n,r,t,a,e){return function(i){var l;if(n>=0&&!Ba(c2(i,n),"true",!0))return F;var u=c2(i,r),v=u??"",f=c2(i,t),_=f??"",h;if(!B4().f1b_1.d9(_))return F;var c=c2(i,a),d;if(c==="BL"){var g,k=e.s1c_1;(D(k,r0)?k:o1()).r1(v)||(e.s1c_1.r2(v,_),g=F),d=g}else if(c==="LD"){var p,m=e.t1c_1;(D(m,r0)?m:o1()).r1(v)||(e.t1c_1.r2(v,_),p=F),d=p}return F}}function wy(n,r){var t=n.d15_1,a=r.d15_1;return b0(t,a)}function zr(){B4(),this.l1c_1=X0(),this.m1c_1=X0(),this.n1c_1=X0(),this.o1c_1=X0(),this.p1c_1=X0(),this.q1c_1=X0(),this.r1c_1=X0(),this.s1c_1=X0(),this.t1c_1=X0(),this.u1c_1=X0(),this.v1c_1=v6()}s(zr).w1c=function(n){return B4().e1b_1.r(fh(B4(),n))},s(zr).x1c=function(n,r){var t=fh(B4(),n),a=$9(r).j();if(!a.k())return!1;var e=k7.k1c(K9(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=C2(e,"part_num"),l=C2(e,"color_id");if(i<0||l<0)return!1;Zt(a,fy(i,l,this));break;case"colors.csv":var u=C2(e,"id"),v=C2(e,"name"),f=C2(e,"rgb"),_=C2(e,"is_trans"),h=C2(e,"y2");if(u<0||v<0||f<0)return!1;Zt(a,oy(u,f,this,_,h,v));break;case"color_mappings.csv":var c=C2(e,"id"),d=C2(e,"ext_system"),g=C2(e,"ext_id"),k=C2(e,"ext_descr"),p=C2(e,"is_export_id");if(c<0||d<0||g<0)return!1;Zt(a,_y(p,c,g,d,this,k));break;case"parts.csv":var m=C2(e,"part_num"),y=C2(e,"name"),b=C2(e,"part_cat_id");if(m<0||y<0)return!1;Zt(a,hy(m,y,this,b));break;case"part_categories.csv":var I=C2(e,"id"),B=C2(e,"name");if(I<0||B<0)return!1;Zt(a,cy(this,I,B));break;case"part_mappings.csv":var C=C2(e,"part_num"),A=C2(e,"ext_system"),q=C2(e,"ext_id"),x=C2(e,"is_export_id");if(C<0||A<0||q<0)return!1;Zt(a,dy(x,C,q,A,this));break;default:return!1}return this.v1c_1.i(t),!0},s(zr).y1c=function(n,r){if(this.u1c_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw m1(t1(t))}for(var a=M0(),e=z2().z1c().j();e.k();){var i=e.l(),l=i.d15_1;a.r2(l,i)}var u=this.m1c_1.w1().j();n:for(;u.k();){var v=u.l(),f=v.p1(),_=v.q1(),h=this.l1c_1.t1(f),c=a.t1(f),d=h==null?null:h.d1c_1,g;d==null?g=c==null?null:c.g15_1:g=d;var k=g,p;if(k==null)continue n;p=k;var m=p,y=this.o1c_1.t1(f),b;y==null?b=c==null?null:c.f15_1:b=y;var I=b,B=h==null?null:h.e1c_1,C;B==null?C=c==null?null:c.h15_1:C=B;var A=C,q=A??!1,x=h==null?null:h.f1c_1,j;x==null?j=c==null?null:c.i15_1:j=x;var R=j,L=R??0,T=h==null?null:h.g1c_1,O;T==null?O=c==null?null:c.j15_1:O=T;var M=O,N=M??"Color "+f,G=this.n1c_1.t1(f),U;if(G==null)U=null;else{var z;I1(G)>0?z=G:z=null,U=z}var X=U,K;X==null?K=c==null?null:c.k15_1:K=X;var Z=K,$;Z==null?$=h==null?null:h.g1c_1:$=Z;var Y=$,J=new _e(f,_,I,m,q,L,N,Y??"");a.r2(f,J)}var H=this.l1c_1.w1().j();n:for(;H.k();){var Q=H.l(),e1=Q.p1(),n1=Q.q1(),l1=a.t1(e1),S;if(l1==null)continue n;S=l1;var s1=S,a1=this.o1c_1.t1(e1),i1=new _e(e1,s1.e15_1,a1??s1.f15_1,n1.d1c_1,n1.e1c_1,n1.f1c_1,n1.g1c_1,s1.k15_1);a.r2(e1,i1)}for(var _1=M0(),v1=a.v1().j();v1.k();){var k1=v1.l(),E1;if(k1.d15_1>=0&&k1.e15_1>0){var f1=k1.e15_1;E1=!(D(_1,r0)?_1:o1()).r1(f1)}else E1=!1;if(E1){var g1=k1.e15_1;_1.r2(g1,k1)}}for(var B1=_1.v1(),h1=h0(O1(B1,10),16),p1=en(h1),j1=B1.j();j1.k();){var d1=j1.l(),S1=E(d1.d15_1,d1.e15_1);p1.r2(S1.zb_1,S1.ac_1)}var R1=p1,x1=this.p1c_1.m()?Dn(B4().i1b_1):Dn(this.p1c_1.u1()),y1=V(),w1=O6(x1).j();n:for(;w1.k();){var c1=w1.l(),L1=this.p1c_1.t1(c1),Z1=this.r1c_1,i0=this.q1c_1.t1(c1),a0=(D(Z1,r0)?Z1:o1()).t1(i0),n0=a0??"",V1=B4().h1b_1,c0;r:{var F1;if(D(V1,N1)?F1=V1.m():F1=!1,F1){c0=!1;break r}for(var e0=V1.j();e0.k();){var U1=e0.l();if(O0(n0,U1,!0)){c0=!0;break r}}c0=!1}if(c0)continue n;var J1=this.u1c_1.t1(c1),l0;if(J1==null)l0=null;else{for(var u0=V(),s0=J1.j();s0.k();){var p0=s0.l(),q0=R1.t1(p0);q0==null||u0.i(q0)}l0=u0}var v0=l0,z0=v0==null?null:Qr(v0),y0=z0==null?null:O6(z0),w0=y0==null?null:va(y0),d0;if(w0==null)continue n;d0=w0;var B0=d0;if(B0.length===0)continue n;var I0=L1==null?null:L1.h1c_1,r2=I0??B4().k1b_1.t1(c1),A2=r2??"Rebrickable part "+c1,_0=this.s1c_1.t1(c1),P0=_0??B4().j1b_1.t1(c1),G0=P0??c1,Q0=this.t1c_1.t1(c1),K0=new he(c1,G0,Q0??c1,A2,n0,B0);if(y1.i(K0),y1.o()>=2e4)break n}if(y1.m()){var Z0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw m1(t1(Z0))}var L0=_1.v1(),v2=wy,x2=new Nr(v2),t4=S0(L0,x2);return new $3(t4,y1,W4(H9(n,47),120),r)};function K5(){}s(K5).k1c=function(n){if(!$n(n,34))return Yn(n,w4([44]));for(var r=V(),t=I2(),a=!1,e=0;e<n.length;){var i=C1(n,e);if(a&&i===34&&(e+1|0)<n.length&&C1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var l=t.toString();r.i(l),t.r8()}else t.t6(i);e=e+1|0}var u=t.toString();return r.i(u),r};var k7;function dI(){return k7}function Y3(n,r,t,a){this.lr_1=n,this.mr_1=r,this.nr_1=t,this.or_1=a}s(Y3).a1d=function(){return O0(this.or_1,"Round",!0)},s(Y3).b1d=function(){return!Kn(this.or_1,"Tile",!0)&&!O0(this.or_1,"Tile ",!0)},s(Y3).toString=function(){return"StudPart(rb="+this.lr_1+", bl="+this.mr_1+", ld="+this.nr_1+", name="+this.or_1+")"},s(Y3).hashCode=function(){var n=a2(this.lr_1);return n=w(n,31)+a2(this.mr_1)|0,n=w(n,31)+a2(this.nr_1)|0,n=w(n,31)+a2(this.or_1)|0,n},s(Y3).equals=function(n){return this===n?!0:!(!(n instanceof Y3)||this.lr_1!==n.lr_1||this.mr_1!==n.mr_1||this.nr_1!==n.nr_1||this.or_1!==n.or_1)};function hh(n){var r=n.ir_1,t=ma;return xe("bundledByBl",1,t,yy(),null),r.q1()}function gy(){var n=$9(`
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
`);return uc(sc(n,ky))}function ky(n){var r=Yn(n,w4([124]));if(r.o()!==8)return null;var t=H0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=H0(r.n(1)),l;if(i==null)return null;l=i;var u=l;if(e<0||u<=0)return null;var v=H0(r.n(2)),f=Je(r.n(3),16),_=r.n(4)==="1",h=H0(r.n(5)),c=h??0,d=r.n(6),g=r.n(7),k;I1(g)===0?k=r.n(6):k=g;var p=k;return new _e(e,u,v,f,_,c,d,p)}function py(){return _a(function(n){return n.z1c()},1,0,2)}function my(){for(var n=z2().z1c(),r=h0(O1(n,10),16),t=en(r),a=n.j();a.k();){var e=a.l(),i=e.e15_1;t.r2(i,e)}return t}function yy(){return _a(function(n){return hh(n)},1,0,3)}function s3(){J5=this,this.fr_1=null,this.gr_1=null;var n=this;n.hr_1=Ue(gy);var r=this;r.ir_1=Ue(my)}s(s3).c1d=function(n){var r=this.fr_1,t;if(r==null)t=null;else{var a;r!==z2().gr_1?a=r:a=null,t=a}var e=t;this.gr_1=u3().q1b(n),this.d1d(e)},s(s3).z1c=function(){var n=this.hr_1,r=ma;return xe("bundledColors",1,r,py(),null),n.q1()},s(s3).d1d=function(n){var r=this;r.fr_1=n??this.gr_1,W().pt()},s(s3).c15=function(n){var r=this.fr_1,t=r==null?null:r.c15(n);return t??hh(this).t1(n)},s(s3).e1d=function(){var n=this.fr_1,r;if(n==null)return this.z1c();r=n;for(var t=r,a=t.r1b_1,e=ka(),i=a.j();i.k();){var l=i.l(),u=l.e15_1;e.i(u)}for(var v=e,f=this.z1c(),_=V(),h=f.j();h.k();){var c=h.l();v.r(c.e15_1)||_.i(c)}return X2(t.r1b_1,_)},s(s3).ot=function(n){for(var r=this.e1d(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.e15_1)||t.i(e)}for(var i=M1(O1(t,10)),l=t.j();l.k();){var u=l.l(),v=u.i15_1>=2025,f=new A1(u.e15_1,u.j15_1,jc(new r1(-16777216,0),k0(u.g15_1)),v?T0():n2(),v?1.8:4,!1,!1,!1,!1,!1);i.i(f)}return i},s(s3).jr=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return Kn(n.x1_1,"FRAME_")?n.jj_1:null}},s(s3).rt=function(n){var r=this.fr_1,t;if(r==null)return null;t=r;var a=t,e=this.jr(n),i;if(e==null)return null;i=e;var l=i,u=a.a1c(l),v=u==null?null:u.b1b_1;return v==null?null:ul(v)};var J5;function z2(){return J5==null&&new s3,J5}function by(n){return n.hh_1.y1_1}function Ey(n){return n.fh_1}function N4(){$5=this,this.fn_1=T9([O3(),Ri()])}s(N4).kr=function(n){var r=n.jk_1.rl_1,t;if(r==null)return null;t=r;var a=t;if(!this.fn_1.r(n.xj_1))return null;var e=z2().fr_1,i=e==null?null:e.a1c(a);return i!=null?new Y3(i.w1a_1,i.x1a_1,i.y1a_1,i.z1a_1):new Y3(a,a,a,"Rebrickable part "+a)},s(N4).hn=function(n){return this.kr(n)!=null?y4():n.xj_1.ds_1},s(N4).in=function(n,r){var t;if(n.equals(y4())){var a=this.kr(r),e;if(a==null)e=null;else{var i=z2().fr_1,l=i==null?null:i.a1c(a.lr_1),u=l==null?null:l.b1b_1;e=u==null?null:ul(u)}t=e}else t=z2().rt(n);return t},s(N4).do=function(n,r,t){var a;if(n.equals(y4())){var e=this.in(n,t),i=e==null?null:e.r(r);a=i??!0}else a=W().jn(n,r);return a},s(N4).kn=function(n){var r=this.in(this.hn(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var l=i.l(),u=W().zk_1.t1(l);u==null||e.i(u)}var v=e,f=by;return S0(v,xa([f,Ey]))},s(N4).gn=function(n){if(n.zj_1.equals(ro())){var r=this.kn(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??W().st(Mt())}return W().st(n.zj_1)},s(N4).ip=function(n,r){var t;if(n.equals(y4())){var a=this.kr(r),e=a==null?null:a.mr_1;t=e??"3024"}else t=n.jj_1;return t},s(N4).p1a=function(n,r){var t;if(n.equals(y4())){var a=this.kr(r),e=a==null?null:a.nr_1;t=(e??"3024")+".dat"}else t=Q1.o12(n);return t},s(N4).hp=function(n,r){var t;if(n.equals(y4())){var a=this.kr(r),e=a==null?null:a.or_1;t=e??n.kj_1}else t=n.kj_1;return t},s(N4).ns=function(n,r){var t;if(n.equals(y4())){var a=this.kr(r),e=a==null?null:a.or_1,i=e==null?null:W4(e,28);t=i??n.lj_1}else t=n.lj_1;return t},s(N4).y13=function(n,r){var t;if(n.equals(y4())){var a=this.kr(r);t=(a==null?null:a.a1d())===!0}else t=n.qj_1;return t},s(N4).r18=function(n,r){var t;if(n.equals(y4())){var a=this.kr(r);t=(a==null?null:a.b1d())!==!1}else t=n.pj_1;return t};var $5;function g0(){return $5==null&&new N4,$5}function S6(n){for(;n.g1d_1<n.f1d_1.length&&y2(C1(n.f1d_1,n.g1d_1),32)<=0;)n.g1d_1=n.g1d_1+1|0}function Y5(n){S6(n);var r=C1(n.f1d_1,n.g1d_1),t;return r===123?t=By(n):r===91?t=Iy(n):r===34?t=ch(n):r===116?(n.g1d_1=n.g1d_1+4|0,t=!0):r===102?(n.g1d_1=n.g1d_1+5|0,t=!1):r===110?(n.g1d_1=n.g1d_1+4|0,t=null):t=Cy(n),t}function By(n){var r=M0();if(n.g1d_1=n.g1d_1+1|0,S6(n),C1(n.f1d_1,n.g1d_1)===125)return n.g1d_1=n.g1d_1+1|0,r;for(;;){S6(n);var t=ch(n);S6(n);var a=n.g1d_1;if(n.g1d_1=a+1|0,C1(n.f1d_1,a)!==58){var e="Bad object";throw m1(t1(e))}var i=Y5(n);r.r2(t,i),S6(n);var l=n.g1d_1;n.g1d_1=l+1|0;var u=C1(n.f1d_1,l);if(u!==44){if(u===125)return r;var v="Bad object";throw N0(t1(v))}}}function Iy(n){var r=V();if(n.g1d_1=n.g1d_1+1|0,S6(n),C1(n.f1d_1,n.g1d_1)===93)return n.g1d_1=n.g1d_1+1|0,r;for(;;){r.i(Y5(n)),S6(n);var t=n.g1d_1;n.g1d_1=t+1|0;var a=C1(n.f1d_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw N0(t1(e))}}}function ch(n){var r=n.g1d_1;if(n.g1d_1=r+1|0,C1(n.f1d_1,r)!==34){var t="Bad string";throw m1(t1(t))}for(var a=I2();;){var e=n.g1d_1;n.g1d_1=e+1|0;var i=C1(n.f1d_1,e);if(i===34)return a.toString();if(i===92){var l=n.g1d_1;n.g1d_1=l+1|0;var u=C1(n.f1d_1,l);u===110?a.t6(10):u===116?a.t6(9):u===114?a.t6(13):u===98?a.t6(8):u===102?a.t6(12):u===117?(a.t6(H7(Je(f4(n.f1d_1,n.g1d_1,n.g1d_1+4|0),16))),n.g1d_1=n.g1d_1+4|0):a.t6(u)}else a.t6(i)}}function Cy(n){for(var r=n.g1d_1;n.g1d_1<n.f1d_1.length&&(es(C1(n.f1d_1,n.g1d_1))||$n("+-.eE",C1(n.f1d_1,n.g1d_1)));)n.g1d_1=n.g1d_1+1|0;return dt(f4(n.f1d_1,r,n.g1d_1))}function Q5(n){this.f1d_1=n,this.g1d_1=0}s(Q5).h1d=function(){var n=Y5(this);if(S6(this),this.g1d_1!==this.f1d_1.length){var r="Trailing data";throw m1(t1(r))}return n};function dh(n,r,t,a,e){this.vz_1=n,this.wz_1=r,this.xz_1=t,this.yz_1=a,this.zz_1=e}function wh(n,r,t,a,e){this.a10_1=n,this.b10_1=r,this.c10_1=t,this.d10_1=a,this.e10_1=e}function gh(n,r,t,a,e,i,l,u,v,f){this.lz_1=n,this.mz_1=r,this.nz_1=t,this.oz_1=a,this.pz_1=e,this.qz_1=i,this.rz_1=l,this.sz_1=u,this.tz_1=v,this.uz_1=f}function v3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:o1()}function Vt(n,r){var t=n.t1(r);return z1(t!=null&&typeof t=="number"?t:o1())}function Z5(){}s(Z5).i1d=function(n){for(var r=new Q5(n).h1d(),t=r!=null&&D(r,r0)?r:o1(),a=t.t1("parts"),e=a!=null&&D(a,Y0)?a:o1(),i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=v3(u,"id"),f=v3(u,"name"),_=Jk(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(u1(d.x1_1,u.t1("studcraft"))){h=d;break n}}h=null}var g=new dh(v,f,h,v3(u,"role"),v3(u,"bl"));i.i(g)}for(var k=i,p=t.t1("colors"),m=p!=null&&D(p,Y0)?p:o1(),y=M1(O1(m,10)),b=m.j();b.k();){var I=b.l(),B=new wh(Vt(I,"rb"),Vt(I,"bl"),Vt(I,"ld"),v3(I,"name"),u1(I.t1("finish"),"special"));y.i(B)}for(var C=y,A=t.t1("sets"),q=A!=null&&D(A,Y0)?A:o1(),x=M1(O1(q,10)),j=q.j();j.k();){for(var R=j.l(),L=R.t1("counts"),T=L!=null&&D(L,r0)?L:o1(),O=v3(R,"num"),M=v3(R,"number"),N=v3(R,"name"),G=Vt(R,"year"),U=v3(R,"theme"),z=Vt(R,"pieces"),X=v3(R,"category"),K=u1(R.t1("lowYield"),!0),Z=Vt(T,"surface1x1"),$=R.t1("inv"),Y=$!=null&&D($,Y0)?$:o1(),J=0,H=Y.o(),Q=new Int32Array(H);J<H;){var e1=J;Q[e1]=z1(Y.n(e1)),J=J+1|0}var n1=new gh(O,M,N,G,U,z,X,K,Z,Q);x.i(n1)}var l1=x;return new kh(k,C,l1)};var V5;function wI(){return V5}function kh(n,r,t){this.gz_1=n,this.hz_1=r,this.iz_1=t;for(var a=this,e=this.iz_1,i=h0(O1(e,10),16),l=en(i),u=e.j();u.k();){var v=u.l(),f=v.lz_1;l.r2(f,v)}a.jz_1=l;for(var _=this,h=this.iz_1,c=M1(O1(h,10)),d=h.j();d.k();){var g=d.l(),k=g.rz_1;c.i(k)}_.kz_1=Qr(c)}function ce(){this.ez_1=null}s(ce).j1d=function(){return this.ez_1},s(ce).k1d=function(n){var r=this.ez_1,t;if(r==null){var a=V5.i1d(n);R6.ez_1=a,t=a}else t=r;return t},s(ce).fz=function(){var n=this.ez_1,r;n:if(n==null){var t="Set data is not loaded";throw N0(t1(t))}else{r=n;break n}return r};var R6;function gI(){return R6}function f3(n,r){this.q10_1=n,this.r10_1=r}s(f3).toString=function(){return"PoolKey(part="+this.q10_1.toString()+", colorId="+this.r10_1+")"},s(f3).hashCode=function(){var n=this.q10_1.hashCode();return n=w(n,31)+this.r10_1|0,n},s(f3).equals=function(n){return this===n?!0:!(!(n instanceof f3)||!this.q10_1.equals(n.q10_1)||this.r10_1!==n.r10_1)};function Gr(n){this.l1d_1=n}s(Gr).ha=function(n,r){return this.l1d_1(n,r)},s(Gr).compare=function(n,r){return this.ha(n,r)},s(Gr).h2=function(){return this.l1d_1},s(Gr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Gr).hashCode=function(){return P1(this.h2())};function Ay(n,r){var t=n.p1(),a=r.p1();return b0(t,a)}function xy(n){return n.p1()+":"+n.q1()}function p7(){this.zy_1=null}s(p7).m1d=function(n,r,t){var a=X0(),e=X0(),i=r.w1().j();n:for(;i.k();){var l=i.l(),u=l.p1(),v=l.q1(),f=n.jz_1.t1(u),_;if(f==null)continue n;_=f;for(var h=_,c=h.uz_1,d=0;(d+3|0)<c.length;){var g=n.gz_1.n(c[d]),k=n.hz_1.n(c[d+1|0]).b10_1,p=w(c[d+2|0]+(t?c[d+3|0]:0)|0,v),m=g.xz_1;if(m!=null&&p>0){var y=new f3(m,k),b=a.t1(y),I=(b??0)+p|0;if(a.r2(y,I),g.vz_1==="85861"){var B=e.t1(k),C=(B??0)+p|0;e.r2(k,C)}}d=d+4|0}}return new de(a,e)},s(p7).az=function(n){var r=n.jl_1.w1(),t=Ay,a=new Gr(t),e=S0(r,a),i=m2(e,o,o,o,o,o,xy)+"|"+n.kl_1,l=this.zy_1;if(l!=null){if(l.zb_1===i)return l.ac_1}var u=this.m1d(R6.fz(),n.jl_1,n.kl_1);return o3.zy_1=E(i,u),u};var o3;function kI(){return o3}function de(n,r){this.dp_1=n,this.ep_1=r}s(de).fp=function(n,r){var t=this.dp_1.t1(new f3(n,r));return t??0},s(de).bz=function(n){for(var r=X0(),t=this.dp_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.jx_1.r(e.q10_1)){var l=e.r10_1,u=r.t1(e.r10_1),v=(u??0)+i|0;r.r2(l,v)}}return r},s(de).k10=function(n){for(var r=0,t=this.dp_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),l=a.q1();r=e+(n.jx_1.r(i.q10_1)?l:0)|0}return r};function ph(n,r){this.n1d_1=n,this.o1d_1=r}function qy(n,r){var t=n.q1d_1;if(t!=null){if(t.zb_1===r)return t.ac_1}for(var a=r.iz_1,e=V(),i=a.j();i.k();){var l=i.l();l.sz_1||e.i(l)}for(var u=M1(O1(e,10)),v=e.j();v.k();){var f=v.l(),_=E(f,o3.m1d(r,uu(E(f.lz_1,1)),!1).bz(r7()));u.i(_)}var h=u;return n.q1d_1=E(r,h),h}function T6(n){this.r1d_1=n}s(T6).ha=function(n,r){return this.r1d_1(n,r)},s(T6).compare=function(n,r){return this.ha(n,r)},s(T6).h2=function(){return this.r1d_1},s(T6).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(T6).hashCode=function(){return P1(this.h2())};function Py(n,r){var t=n.o1d_1,a=r.o1d_1;return b0(t,a)}function My(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=w(r.n1d_1.qz_1,r.o1d_1),l=w(t.n1d_1.qz_1,t.o1d_1);e=b0(i,l)}return e}}function na(){this.p1d_1=11,this.q1d_1=null}s(na).s1d=function(n){for(var r=X0(),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0;var i=r.t1(e),l=(i??0)+1|0;r.r2(e,l)}return r},s(na).t1d=function(n,r,t){if(r==null||n.m())return o0();for(var a=V(),e=qy(this,r).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),v=1,f=!0,_=n.w1().j();n:for(;_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=u.t1(c),k=g??0;if(k<=0){f=!1;break n}var p=v,m=((d+k|0)-1|0)/k|0;if(v=Math.max(p,m),v>11){f=!1;break n}}f&&a.i(new ph(l,v))}var y=Py,b=new T6(y),I=My(b),B=new T6(I);return kn(S0(a,B),t)},s(na).u1d=function(n,r,t,a){return r=r===o?R6.j1d():r,t=t===o?3:t,a===o?this.t1d(n,r,t):a.t1d.call(this,n,r,t)},s(na).v1d=function(n){return(n.o1d_1>1?""+n.o1d_1+" of ":"")+(n.n1d_1.mz_1+" "+n.n1d_1.nz_1)};var we;function pI(){return we}var mh;function jy(){if(mh)return F;mh=!0,yh=new Q3("US",0,"en-us","United States (en-us)"),Sy=new Q3("UK",1,"en-gb","United Kingdom (en-gb)"),Ry=new Q3("DE",2,"de-de","Germany (de-de)"),Ty=new Q3("FR",3,"fr-fr","France (fr-fr)"),Ly=new Q3("DK",4,"da-dk","Denmark (da-dk)"),Fy=new Q3("CA",5,"en-ca","Canada (en-ca)"),Oy=new Q3("AU",6,"en-au","Australia (en-au)"),Dy=new Q3("JP",7,"ja-jp","Japan (ja-jp)")}var yh,Sy,Ry,Ty,Ly,Fy,Oy,Dy;function Q3(n,r,t,a){K1.call(this,n,r),this.di_1=t,this.ei_1=a}function Ny(){return jy(),yh}function zy(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function m7(n,r,t){this.ln_1=n,this.mn_1=r,this.nn_1=t}s(m7).on=function(n,r,t,a,e,i,l){var u=0;if(u<l)do{var v=u;u=u+1|0;var f=w(e+v|0,this.ln_1)+a|0,_=this.nn_1,h=r+w(v,t)|0,c=f+i|0,d=_;i2(d,n,h,f,c)}while(u<l)};function ge(){}s(ge).pn=function(n){return n>>16&255},s(ge).qn=function(n){return n>>8&255},s(ge).rn=function(n){return n&255};var ke;function mI(){return ke}function _3(n){if(H6(n)||eu(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=Bw(t*100),i=l4(e,k0(100)).toString(),l=Fl(e,k0(100));a=i+"."+vn(l.toString(),2,48)}else{var u=t.toString(),v=us(Gg(u,46)),f=Wg(Ug(u,46,""),3,48),_=S2(v,k0(100)),h=K2(_,us(f4(f,0,2))),c=y2(C1(f,2),53)>=0?1:0,d=K2(h,k0(c)),g=l4(d,k0(100)).toString(),k=Fl(d,k0(100));a=g+"."+vn(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function Z3(n,r,t,a,e,i,l,u,v,f,_,h,c){c=c===o?"":c,this.w1d_1=n,this.x1d_1=r,this.y1d_1=t,this.z1d_1=a,this.a1e_1=e,this.b1e_1=i,this.c1e_1=l,this.d1e_1=u,this.e1e_1=v,this.f1e_1=f,this.g1e_1=_,this.h1e_1=h,this.i1e_1=c}s(Z3).j1e=function(){var n=q1(this.w1d_1,16,1024),r=q1(this.x1d_1,16,1024),t=Oa(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.y1d_1){a=i;break n}}throw B2("Collection contains no element matching the predicate.")}var l=a,u=Yf(),v;n:{for(var f=u.j();f.k();){var _=f.l();if(_.x1_1===this.z1d_1){v=_;break n}}throw B2("Collection contains no element matching the predicate.")}var h=v,c=_r(),d;n:{for(var g=c.j();g.k();){var k=g.l();if(k.x1_1===this.a1e_1){d=k;break n}}throw B2("Collection contains no element matching the predicate.")}var p=d,m=bi(),y;n:{for(var b=m.j();b.k();){var I=b.l();if(I.x1_1===this.b1e_1){y=I;break n}}throw B2("Collection contains no element matching the predicate.")}var B=y,C=N6(this.c1e_1,0,32),A=this.d1e_1,q=this.e1e_1,x=N6(this.f1e_1,-.35,.35),j=N6(this.g1e_1,.7,1.5),R=N6(this.h1e_1,.5,1.6),L=hn().kx(this.i1e_1),T=L??hn().yt_1;return new R4(n,r,o,l,h,p,o,o,C,A,B,q,x,j,R,T)};function bh(n,r){for(var t=X2(r.qi_1,r.pi_1),a=V(),e=t.j();e.k();){var i=e.l(),l=f0([i.eo_1,i.ho_1,i.io_1,i.jo_1,i.ko_1,i.go_1.eh_1,i.lo_1,g0().y13(i.fo_1,r.li_1)?1:0,g0().r18(i.fo_1,r.li_1)?1:0]);K4(a,l)}return a}function V3(n){var r=n.k1e_1,t;n:if(r==null){var a="No mosaic yet";throw N0(t1(a))}else{t=r;break n}return t}function Eh(n,r){var t=$m(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw B2("Collection contains no element matching the predicate.")}return a}function h4(n){var r=n.n1e_1,t;n:if(r==null){var a="No edit session";throw N0(t1(a))}else{t=r;break n}return t}function nl(n,r){var t=Bm(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var l=a;return l??z_()}function Bh(n,r){var t;return r>=0?t=r:t=null,t}function rl(n,r){var t=D4(),a=_r(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===r){e=l;break n}}e=null}var u=e;return t.n19(new R4(o,o,o,o,o,u??Mt()))}function Wr(n){this.o1e_1=n}s(Wr).ha=function(n,r){return this.o1e_1(n,r)},s(Wr).compare=function(n,r){return this.ha(n,r)},s(Wr).h2=function(){return this.o1e_1},s(Wr).equals=function(n){var r;if(n!=null&&D(n,G1)){var t;n!=null&&D(n,Y1)?t=u1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Wr).hashCode=function(){return P1(this.h2())};function Gy(n){return function(r){var t=n.message;r.r1e("shortage",t??"Your sets don't have enough pieces.");var a=n.yx_1;r.s1e("fitW",a??0);var e=n.zx_1;return r.s1e("fitH",e??0),F}}function Wy(n){return function(r){return r.s1e("width",n.mi_1),r.s1e("height",n.ni_1),r.t1e("pieces",bh(b1(),n)),F}}function Uy(n){return function(r){var t=n.message;return r.r1e("shortage",t??""),F}}function Xy(n,r){return n.u1e(Hy(r)),F}function Hy(n){return function(r){return r.r1e("name",n),F}}function Ky(n,r){return n.u1e(Jy(r)),F}function Jy(n){return function(r){return r.r1e("num",n.lz_1),r.r1e("number",n.mz_1),r.r1e("name",n.nz_1),r.s1e("year",n.oz_1),r.r1e("category",n.rz_1),r.s1e("pieces",n.qz_1),r.s1e("studs",n.tz_1),r.v1e("lowYield",n.sz_1),F}}function $y(n,r){return n.u1e(Yy(r)),F}function Yy(n){return function(r){return r.r1e("id",n.x1_1),r.r1e("title",n.hx_1),r.r1e("detail",n.ix_1),F}}function Qy(n){return function(r){r.w1e("categories",n.kz_1,Xy),r.w1e("sets",n.iz_1,Ky);var t=__();return r.w1e("styles",t,$y),F}}function Zy(n){n.s1e("capacity",0),n.s1e("total",0),n.v1e("fits",!1),n.s1e("fitW",0),n.s1e("fitH",0);var r=o0();return n.w1e("colors",r,Vy),F}function Vy(n,r){return F}function nb(n,r){var t=r.q1(),a=n.q1();return b0(t,a)}function rb(n,r){return n.u1e(tb(r)),F}function tb(n){return function(r){return r.s1e("id",n.p1()),r.s1e("qty",n.q1()),F}}function ab(n,r,t,a,e,i,l,u,v){return function(f){f.s1e("capacity",n.wy_1),f.s1e("needed",n.vy_1),f.v1e("fits",n.uy_1);var _=r,h=_==null?null:_.zb_1;f.s1e("fitW",h??0);var c=r,d=c==null?null:c.ac_1;f.s1e("fitH",d??0),f.s1e("total",Zh(t.dp_1.v1()));var g=E4.m10(a,e,i,l,u);return g==null||f.r1e("message",g),f.w1e("colors",v,rb),F}}function eb(n){return function(r){return r.v1e("ok",!0),r.r1e("text",n.px()),r.r1e("summary",n.c1c()),F}}function ib(n){return function(r){r.v1e("ok",!1);var t=n.message;return r.r1e("error",t??"That file has no Rebrickable elements."),F}}function lb(n,r){return n.u1e(ub(r)),F}function ub(n){return function(r){return r.r1e("rb",n.w1a_1),r.r1e("bl",n.x1a_1),r.r1e("name",n.z1a_1),r.s1e("colors",n.b1b_1.length),F}}function sb(n){return function(r){return r.w1e("items",n,lb),F}}function vb(n){for(var r=W().zk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();W().qt(e.eh_1)||t.i(e)}var i=t;return n.w1e("items",i,fb),F}function fb(n,r){return n.u1e(ob(r)),F}function ob(n){return function(r){return r.s1e("id",n.eh_1),r.r1e("name",n.fh_1),r.r1e("blName",w2().sr(n)),r.s1e("ldraw",w2().q13(n.eh_1)),r.s1e("r",n.oh_1),r.s1e("g",n.ph_1),r.s1e("b",n.qh_1),r.r1e("tier",n.hh_1.x1_1),F}}function _b(n){return function(r){return r.r1e("name",n.w18_1),r.t1e("cells",il(n.z18_1)),F}}function hb(n){return function(r){var t=n.message;return r.r1e("error",t??"The answer could not be read."),F}}function cb(n,r){return function(t){t.s1e("qty",n.r17_1),t.r1e("part",n.p17_1.jj_1),t.r1e("name",n.p17_1.kj_1);var a;if(n.q17_1===r)a="";else{var e=W().zk_1.t1(n.q17_1),i=e==null?null:e.fh_1;a=i??""}return t.r1e("color",a),F}}function db(n){return function(r,t){return r.u1e(cb(t,n)),F}}function wb(n,r,t,a,e){return function(i){return i.s1e("width",n.i17_1),i.s1e("height",n.j17_1),i.s1e("parts",n.s17()),i.s1e("outsideWidth",n.t17()),i.s1e("outsideHeight",n.u17()),i.x1e("pab",n.v17()),i.x1e("bricklink",n.w17()),i.r1e("xml",n.x17()),i.r1e("xmlUSED",n.y17(Ko())),i.r1e("xmlMIXED",n.y17(Jo())),i.r1e("text",n.z17(r,t,a)),i.w1e("lines",n.h17_1,db(e)),F}}function gb(n){var r=W().wk_1;n.w1e("colors",r,kb);var t=W().xk_1;n.w1e("setColors",t,mb);var a=Oa();n.w1e("styles",a,bb),n.t1e("frameColors",H1().jm_1);var e=Yk().it_1;n.w1e("backings",e,Bb);var i=_r();n.w1e("palettes",i,Cb);var l=bi();n.w1e("rarities",l,xb);var u=xo().tt_1;n.w1e("sizes",u,Pb);var v=fi();n.w1e("csvFormats",v,jb);var f=ni();return n.w1e("marketplaces",f,Rb),F}function kb(n,r){return n.u1e(pb(r)),F}function pb(n){return function(r){return r.s1e("id",n.eh_1),r.r1e("name",n.fh_1),r.r1e("blName",w2().sr(n)),r.s1e("ldraw",w2().q13(n.eh_1)),r.s1e("r",n.oh_1),r.s1e("g",n.ph_1),r.s1e("b",n.qh_1),r.r1e("tier",n.hh_1.x1_1),F}}function mb(n,r){return n.u1e(yb(r)),F}function yb(n){return function(r){return r.s1e("id",n.eh_1),r.r1e("name",n.fh_1),r.r1e("blName",w2().sr(n)),r.s1e("ldraw",w2().q13(n.eh_1)),r.s1e("r",n.oh_1),r.s1e("g",n.ph_1),r.s1e("b",n.qh_1),r.r1e("tier",n.hh_1.x1_1),F}}function bb(n,r){return n.u1e(Eb(r)),F}function Eb(n){return function(r){return r.r1e("id",n.x1_1),r.r1e("title",n.as_1),r.r1e("description",n.cs_1),F}}function Bb(n,r){return n.u1e(Ib(r)),F}function Ib(n){return function(r){r.r1e("id",n.x1_1),r.r1e("title",n.wn_1),r.r1e("description",n.yn_1),r.t1e("plateColors",M6().y19(n));var t=n.zn();return r.s1e("side",t??0),F}}function Cb(n,r){return n.u1e(Ab(r)),F}function Ab(n){return function(r){return r.r1e("id",n.x1_1),r.r1e("title",n.gt_1),r.r1e("description",n.ht_1),F}}function xb(n,r){return n.u1e(qb(r)),F}function qb(n){return function(r){return r.r1e("id",n.x1_1),r.r1e("title",n.lt_1),r.r1e("description",n.nt_1),F}}function Pb(n,r){return n.u1e(Mb(r)),F}function Mb(n){return function(r){return r.r1e("label",n.ut_1),r.s1e("w",n.vt_1),r.s1e("h",n.wt_1),r.r1e("tag",n.xt_1),F}}function jb(n,r){return n.u1e(Sb(r)),F}function Sb(n){return function(r){return r.r1e("id",n.x1_1),r.r1e("title",n.vq_1),r.r1e("description",n.wq_1),F}}function Rb(n,r){return n.u1e(Tb(r)),F}function Tb(n){return function(r){return r.r1e("id",n.x1_1),r.r1e("title",n.wf_1),r.r1e("badge",n.xf_1),r.r1e("howTo",n.ag_1),F}}function Lb(n,r){return n.u1e(Fb(r)),F}function Fb(n){return function(r){return r.r1e("text",n),F}}function Ob(n,r){return n.u1e(Db(r)),F}function Db(n){return function(r){return r.r1e("number",n.fy_1),r.r1e("name",n.gy_1),r.s1e("qty",n.hy_1),r.s1e("used",n.iy_1),F}}function Nb(n,r){return n.u1e(zb(r)),F}function zb(n){return function(r){return r.r1e("part",n.ay_1.jj_1),r.r1e("partName",n.ay_1.lj_1),r.s1e("colorId",n.by_1.eh_1),r.r1e("colorName",n.by_1.fh_1),r.s1e("available",n.cy_1),r.s1e("used",n.dy_1),F}}function Gb(n){return function(r){return r.s1e("used",n.ky_1),r.s1e("available",n.ly_1),r.s1e("left",n.ly_1-n.ky_1|0),r.s1e("shortage",n.my_1),r.x1e("additionalPab",n.ny_1),r.x1e("additionalBl",n.oy_1),r.x1e("ownedValue",n.py_1),r.w1e("notes",n.ty_1,Lb),r.w1e("sets",n.sy_1,Ob),r.w1e("lines",n.jy_1,Nb),F}}function Wb(n,r){return n.u1e(Ub(r)),F}function Ub(n){return function(r){return r.x1e("x",n.fu_1),r.x1e("y",n.gu_1),F}}function Xb(n,r){return function(t){t.r1e("part",g0().ip(n.pg_1,r.li_1)),t.r1e("partName",g0().hp(n.pg_1,r.li_1)),t.s1e("colorId",n.qg_1.eh_1),t.r1e("colorName",n.qg_1.fh_1),t.s1e("qty",n.rg_1),t.r1e("rarity",n.sg_1.wr_1),t.v1e("legal",n.tg_1),t.v1e("structural",n.pg_1.rj_1),t.x1e("pabUnit",n.ug_1),t.x1e("blUnit",n.vg_1),t.x1e("pabTotal",n.wg_1),t.x1e("blTotal",n.xg_1),t.s1e("code",n.yg_1),t.s1e("owned",n.bh_1);var a=n.zg_1;return a==null||t.r1e("alt",a.fh_1),F}}function Hb(n){return function(r,t){return r.u1e(Xb(t,n)),F}}function Kb(n){return function(r){var t=n.vi_1;return r.x1e("pab",t.kk_1),r.x1e("bl",t.lk_1),r.x1e("surface",t.mk_1),r.x1e("backing",t.nk_1),r.x1e("rare",t.ok_1),r.x1e("multiSave",t.pk_1),r.x1e("perStud",t.qk_1),r.s1e("pieces",t.rk_1),r.s1e("lots",t.sk_1),r.s1e("common",t.tk_1),r.s1e("uncommon",t.uk_1),r.s1e("rarePct",t.vk_1),F}}function Jb(n,r){return n.u1e($b(r)),F}function $b(n){return function(r){return r.r1e("severity",n.kp_1.x1_1),r.r1e("category",n.lp_1.lu_1),r.r1e("title",n.mp_1),r.r1e("detail",n.np_1),F}}function Yb(n){return function(r){var t=n.si_1;return r.v1e("legal",t.es_1),r.s1e("score",t.fs_1),r.w1e("checks",t.gs_1,Jb),F}}function Qb(n,r){return function(t){return t.r1e("part",g0().ns(n.pg_1,r.li_1)),t.s1e("colorId",n.qg_1.eh_1),t.r1e("colorName",n.qg_1.fh_1),t.s1e("qty",n.rg_1),t.s1e("code",n.yg_1),F}}function Zb(n){return function(r,t){return r.u1e(Qb(t,n)),F}}function Vb(n,r){return function(t){t.s1e("n",n.vp_1),t.r1e("title",n.wp_1),t.r1e("subtitle",n.xp_1),t.r1e("tag",n.yp_1),t.v1e("structural",n.zp_1);for(var a=n.aq_1,e=M1(O1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.eo_1;e.i(u)}return t.t1e("ids",e),t.s1e("pinCount",n.bq_1.o()),t.t1e("focus",f0([n.eq_1.ou_1,n.eq_1.pu_1,n.eq_1.qu_1,n.eq_1.ru_1])),t.w1e("parts",n.cq_1,Zb(r)),F}}function nE(n){return function(r,t){return r.u1e(Vb(t,n)),F}}function rE(n,r){return n.u1e(tE(r)),F}function tE(n){return function(r){return r.r1e("id",n.bg_1.x1_1),r.r1e("title",n.bg_1.wf_1),r.r1e("badge",n.bg_1.xf_1),r.x1e("total",n.cg_1),r.x1e("save",n.fg_1),r.r1e("url",n.gg_1),F}}function aE(n,r){return n.u1e(eE(r)),F}function eE(n){return function(r){return r.r1e("title",n.jg_1),r.r1e("detail",n.kg_1),r.x1e("save",n.lg_1),F}}function iE(n,r){return n.u1e(lE(r)),F}function lE(n){return function(r){return r.r1e("num",n.n1d_1.lz_1),r.s1e("copies",n.o1d_1),r.r1e("label",we.v1d(n)),F}}function uE(n,r,t){return function(a){a.s1e("width",n.mi_1),a.s1e("height",n.ni_1);var e=n.oi_1,i=X6(e);a.t1e("grid",i),a.t1e("pieces",bh(b1(),n));var l;(n.li_1.jk_1.ul()||n.li_1.jk_1.rl_1!=null||n.li_1.jk_1.sl_1!=null)&&(a.r1e("extras",n.li_1.jk_1.px()),l=F);var u=H1().i18(n),v;if(!u.m()){for(var f=V(),_=u.j();_.k();){var h=_.l(),c=f0([h.uo_1,h.vo_1,h.wo_1,h.xo_1,h.to_1,h.ap_1]);K4(f,c)}a.t1e("frame",f);var d=H1().j18(n),g=X6(d);a.t1e("frameMargins",g),a.s1e("frameParts",n.cj_1.o()),v=F}var k=n.zi_1;k==null||(a.s1e("plateColor",k),a.s1e("plateSaved",n.bj_1)),a.t1e("plateChoices",M6().y19(n.li_1.yj_1));var p=n.xi_1;p==null||(a.y1e("setReport"),a.u1e(Gb(p))),a.w1e("pins",n.ri_1,Wb),a.w1e("bom",n.ui_1,Hb(n)),a.y1e("pricing"),a.u1e(Kb(n)),a.y1e("validation"),a.u1e(Yb(n)),a.w1e("steps",n.ti_1,nE(n)),a.w1e("quotes",r,rE),a.w1e("suggestions",t,aE);var m=n.li_1.jk_1.il_1?o0():we.u1d(we.s1d(n.oi_1));return a.w1e("setIdeas",m,iE),F}}function c4(n){return xw(dd(n),16)}function Ih(n){return""+n.eo_1+","+n.fo_1.x1_1+","+n.go_1.eh_1+","+n.ho_1+","+n.io_1+","+n.jo_1+","+n.ko_1+","+n.lo_1+","+n.mo_1+","+n.no_1+","+n.oo_1.x1_1+","+n.po_1+","+c4(n.qo_1)+","+c4(n.ro_1)}function Ch(n){var r=c4(n.ug_1),t=c4(n.vg_1),a=c4(n.wg_1),e=c4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+c4(n.ah_1)}function I4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?O3():e,i=i===o?a3():i,new Z3(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function Q4(n,r,t,a,e,i,l,u,v,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?O3():t,a=a===o?a3():a,e=e===o?Mt():e,i=i===o?U8():i,l=l===o?8:l,u=u===o?!0:u,v=v===o?!0:v,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new Z3(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,l,u,v,f,_,h)}function T1(){tl=this,this.k1e_1=null,this.l1e_1="FRAME_PDF",this.m1e_1=new R4,this.n1e_1=null}s(T1).z1e=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===w(r,t))){var e="Invalid image buffer";throw m1(t1(e))}var i=Vn.oq(new m7(r,t,n),a.j1e());return b1().k1e_1=i,i},s(T1).a1f=function(n,r,t,a){var e;try{e=this.b1f(this.z1e(n,r,t,a))}catch(v){var i;if(v instanceof Ja){var l=v,u=r4;i=u.c1f(Gy(l))}else throw v;e=i}return e},s(T1).d1f=function(n,r,t,a){var e;try{var i=Vn.oq(new m7(r,t,n),a.j1e()),l=r4;e=l.c1f(Wy(i))}catch(_){var u;if(_ instanceof Ja){var v=_,f=r4;u=f.c1f(Uy(v))}else throw _;e=u}return e},s(T1).e1f=function(n){R6.k1d(n)},s(T1).f1f=function(){var n=R6.fz(),r=r4;return r.c1f(Qy(n))},s(T1).g1f=function(n,r,t,a,e){var i=hn().kx(n),l=i??hn().yt_1;if(l.jl_1.m()){var u=r4;return u.c1f(Zy)}var v=o3.az(l),f=E4.j10(l,r,t,a,e),_=E4.l10(l,r,t,a,e),h=v.bz(l.ll_1).w1(),c=nb,d=new Wr(c),g=S0(h,d),k=r4;return k.c1f(ab(f,_,v,l,r,t,a,e,g))},s(T1).h1f=function(n){return hn().kx(n)!=null},s(T1).i1f=function(n,r,t,a){return Wt.xx(n,r,t,a)},s(T1).j1f=function(n,r){var t=r.j1e(),a;if(n.length===w(t.uj_1,t.vj_1)){var e;n:{for(var i=0,l=n.length;i<l;){var u=n[i];i=i+1|0;var v=W().zk_1;if(!(D(v,r0)?v:o1()).r1(u)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw m1(t1(f))}var _=Vn.pq(n,t);return b1().k1e_1=_,_},s(T1).k1f=function(n,r){return n==="FRAME_PDF"?Y4.b15(i3.m14(r),V3(this)):oe.u1a(r,V3(this),Eh(this,n))},s(T1).l1f=function(n,r){return n==="FRAME_PDF"?Ve(oe.j1a(r,V3(this),uh()),"_instructions.pdf","_frame_instructions.pdf"):oe.j1a(r,V3(this),Eh(this,n))},s(T1).m1f=function(n,r,t,a,e,i){var l=H1().g18(n,r,t,a,e,i),u=W().zk_1.t1(t),v=u==null?null:u.fh_1,f=v??"Color "+t,_=f0([E("Color",f),E("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),E("Shows inside",""+(l.i17_1-2|0)+" x "+(l.j17_1-2|0)+" studs")]);return Y4.a15("Frame "+l.i17_1+" x "+l.j17_1,l.g17_1,l.i17_1,l.j17_1,o,i,o,_)},s(T1).n1f=function(n,r,t){var a=te,e=_r(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===r){i=u;break n}}i=null}var v=i,f=Xk(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var d=a.l15(n,v,_,g0().kn(this.m1e_1)),g=M1(O1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.eh_1;g.i(m)}return va(g)},s(T1).o1f=function(n,r){var t=te,a=n>>16&255,e=n>>8&255,i=n&255,l=_r(),u;n:{for(var v=l.j();v.k();){var f=v.l();if(f.x1_1===r){u=f;break n}}u=null}return t.m15(a,e,i,u,g0().kn(this.m1e_1)).eh_1},s(T1).p1f=function(n,r,t){var a=this,e=Oa(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}i=null}var v=i,f=v??O3(),_=_r(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var g=h,k=g??Mt(),p=hn().kx(t);a.m1e_1=new R4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??hn().yt_1)},s(T1).q1f=function(){var n=g0().kn(this.m1e_1),r=n==null?null:n.o();return r??-1},s(T1).r1f=function(n){return new zr().w1c(n)},s(T1).s1f=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw m1(t1(i))}var l=new zr,u=0,v=n.length-1|0;if(u<=v)do{var f=u;u=u+1|0,l.x1c(n[f],r[f])}while(u<=v);var _=l.y1c(t,a),h=r4;e=h.c1f(eb(_))}catch(k){var c;if(k instanceof f6){var d=k,g=r4;c=g.c1f(ib(d))}else throw k;e=c}return e},s(T1).t1f=function(n){z2().c1d(n);var r=z2().fr_1,t=r==null?null:r.c1c();return t??""},s(T1).u1f=function(n){var r=z2(),t;I1(n)===0?t=null:t=u3().q1b(n),r.d1d(t);var a=z2().fr_1,e=a==null?null:a.c1c();return e??""},s(T1).v1f=function(n,r){var t=z2().fr_1,a;if(t==null)return"[]";a=t;for(var e=a,i=t1(_4(E2(n)?n:o1())).toLowerCase(),l=e.z1b(),u=V(),v=l.j();v.k();){var f=v.l(),_;if(r||!f.c1b()){var h,c,d;if(I1(i)===0)d=!0;else{var g=f.z1a_1.toLowerCase();d=O0(g,i)}if(d)c=!0;else{var k=f.w1a_1.toLowerCase();c=Kn(k,i)}c?h=!0:h=f.x1a_1.toLowerCase()===i,_=h}else _=!1;_&&u.i(f)}var p=kn(u,300),m=r4;return m.c1f(sb(p))},s(T1).w1f=function(n){var r=z2().fr_1,t=r==null?null:r.a1c(n),a;t==null?a=null:a=t.z1a_1+" ("+t.x1a_1+")";var e=a;return e??""},s(T1).x1f=function(){var n=r4;return n.c1f(vb)},s(T1).y1f=function(n,r,t,a){this.n1e_1=new g2(n,r,t,a)},s(T1).z1f=function(n,r,t,a,e,i){var l=hn().kx(e),u=l??hn().yt_1,v=Oa(),f;n:{for(var _=v.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,d=new R4(n,r,o,c??O3(),o,o,o,o,o,o,o,o,o,o,o,u),g=E4.dl(a,n,r,E4.sq(d)),k=g==null?null:g.el_1;this.n1e_1=new g2(n,r,t,a,o,E4.n10(u),k)},s(T1).a1g=function(n){var r=h4(this).g16(n);return r??-1},s(T1).b1g=function(){var n=h4(this).h16(),r=n==null?null:O6(n),t=r==null?null:va(r);return t??new Int32Array(0)},s(T1).c1g=function(){return h4(this).e16_1},s(T1).d1g=function(){for(var n=h4(this),r=0,t=w(n.t15_1,n.u15_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.f16(e)?1:0,r=r+1|0}return a},s(T1).e1g=function(){return h4(this).n16()},s(T1).f1g=function(){return h4(this).o16()},s(T1).g1g=function(n,r,t,a,e,i,l){return h4(this).q16(n,r,t,a,Bh(this,e),i,nl(this,l))},s(T1).h1g=function(n,r,t,a){return h4(this).r16(n,r,t,nl(this,a))},s(T1).i1g=function(n,r){return h4(this).s16(n,r)},s(T1).j1g=function(n,r,t,a,e,i){return h4(this).t16(n,r,t,a,Bh(this,e),nl(this,i))},s(T1).k1g=function(n){return h4(this).u16(n)},s(T1).l1g=function(){return h4(this).v16()},s(T1).m1g=function(n,r,t,a){return D4().o19(n,r,t,rl(this,a))},s(T1).n1g=function(n,r,t,a,e){return D4().p19(n,r,t,a,rl(this,e))},s(T1).o1g=function(n,r,t,a){return D4().q19(n,r,t,a)},s(T1).p1g=function(n,r,t,a,e,i){var l;try{var u=D4(),v=rl(this,a),f;e.length!==0?f=e:f=null;var _=f,h;I1(i)===0?h=null:h=i;var c=h,d=u.r19(n,r,t,v,_,c),g=r4;l=g.c1f(_b(d))}catch(y){var k;if(y instanceof Hn){var p=y,m=r4;k=m.c1f(hb(p))}else throw y;l=k}return l},s(T1).q1g=function(){return h4(this).w16()},s(T1).r1g=function(){return h4(this).x16()},s(T1).s1g=function(){return h4(this).i16()},s(T1).t1g=function(){var n=h4(this);return new Int32Array([n.j16()?1:0,n.k16()?1:0,n.l16()?1:0,n.m16()])},s(T1).u1g=function(n,r,t,a,e,i,l,u){var v=new xr(r,t,n),f;switch(a){case"rotateLeft":f=Pr.c17(v);break;case"rotateRight":f=Pr.b17(v);break;case"flipH":f=Pr.d17(v);break;case"flipV":f=Pr.e17(v);break;case"crop":f=Pr.f17(v,e,i,l,u);break;default:var _="Unknown tweak";throw N0(t1(_))}var h=f,c=new Int32Array([h.y16_1,h.z16_1]),d=h.a17_1;return Hl([c,d])},s(T1).v1g=function(n,r){var t=S3(),a=V3(this),e=fi(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw B2("Collection contains no element matching the predicate.")}var v=i,f=Uo(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.dj(a,v,o,d??Dt())},s(T1).w1g=function(n){var r=S3(),t=V3(this),a=fi(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw B2("Collection contains no element matching the predicate.")}return r.pr(t,e)},s(T1).x1g=function(n,r){var t=xt,a=V3(this),e=ni(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw B2("Collection contains no element matching the predicate.")}var v=i,f=Uo(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.ej(a,v,o,d??Dt())},s(T1).y1g=function(n){var r=xt,t=V3(this),a=ni(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw B2("Collection contains no element matching the predicate.")}return r.fj(t,e)},s(T1).z1g=function(){return S3().xr(V3(this))},s(T1).a1h=function(n,r,t,a,e,i){var l=H1().g18(n,r,t,a,e,i),u=r4;return u.c1f(wb(l,a,e,i,t))},s(T1).b1h=function(){var n=r4;return n.c1f(gb)},s(T1).b1f=function(n){var r=xt.hi(n,Ny()),t=xt.gj(n),a=r4;return a.c1f(uE(n,r,t))},s(T1).c1h=function(n){var r=I2(),t=r.s6("grid "),a=ll(n.oi_1,",");t.s6(a).t6(10);for(var e=n.qi_1.j();e.k();){var i=e.l(),l=r.s6("B "),u=Ih(i);l.s6(u).t6(10)}for(var v=n.pi_1.j();v.k();){var f=v.l(),_=r.s6("P "),h=Ih(f);_.s6(h).t6(10)}for(var c=n.ri_1.j();c.k();){var d=c.l();r.s6("T "+c4(d.fu_1)+","+c4(d.gu_1)+","+d.hu_1+`
`)}for(var g=n.ui_1.j();g.k();){var k=g.l(),p=r.s6("L "),m=Ch(k);p.s6(m).t6(10)}var y=n.vi_1,b="price "+c4(y.kk_1)+","+c4(y.lk_1)+","+c4(y.mk_1)+","+c4(y.nk_1)+","+c4(y.ok_1)+","+c4(y.pk_1)+","+c4(y.qk_1)+","+y.rk_1+","+y.sk_1+","+y.tk_1+","+y.uk_1+","+y.vk_1;r.s6(b).t6(10);var I=n.si_1,B="valid "+I.es_1+","+I.fs_1+","+I.hs_1+","+I.is_1+","+I.js_1+","+I.ks_1+","+I.ls_1+","+I.ms_1;r.s6(B).t6(10);for(var C=I.gs_1.j();C.k();){var A=C.l(),q="C "+A.jp_1+"|"+A.kp_1.toString()+"|"+A.mp_1+"|"+A.np_1+"|"+A.op_1+"|"+A.pp_1+"|"+A.qp_1+"|"+A.sp_1;r.s6(q).t6(10)}for(var x=n.ti_1.j();x.k();){for(var j=x.l(),R=j.aq_1,L=M1(O1(R,10)),T=R.j();T.k();){var O=T.l(),M=O.eo_1;L.i(M)}var N="S "+j.vp_1+"|"+j.wp_1+"|"+j.xp_1+"|"+j.yp_1+"|"+j.zp_1+"|"+t1(L)+"|"+j.bq_1.o()+"|"+j.dq_1.o()+"|"+j.eq_1.toString();r.s6(N).t6(10);for(var G=j.cq_1.j();G.k();){var U=G.l(),z=r.s6("SP "),X=Ch(U);z.s6(X).t6(10)}}for(var K=n.wi_1.w1().j();K.k();){var Z=K.l(),$=Z.p1(),Y=Z.q1(),J="N "+$+"="+Y;r.s6(J).t6(10)}var H=n.yi_1,Q;if(H==null)Q=null;else{for(var e1=0,n1=0,l1=H.length;n1<l1;){var S=H[n1];n1=n1+1|0,S&&(e1=e1+1|0)}Q=e1}var s1="PL "+n.zi_1+" "+n.bj_1+" "+Q;return r.s6(s1).t6(10),r.toString()},s(T1).d1h=function(){return f0([E("sharpen",I4("h=60")),E("clarity",I4("c=50")),E("both",I4("h=100;c=100",o,o,!1)),E("border",I4("e=B,2,3,4,1,11,F")),E("reduce-crop",I4("e=R,3,3,3,3,1,C")),E("reduce-multi",I4("e=R,1,2,3,4,1,F",o,o,o,cr())),E("sets",I4("o=1;s=31203-1:1")),E("sets-nodither",I4("o=1;s=40179-1:2",32,32,!1)),E("sets-border",I4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),E("plate-match",I4("",o,o,o,o,jn())),E("plate-manual",I4("b=85",o,o,o,o,jn())),E("plate-off",I4("w=0",o,o,o,o,jn())),E("plate-reduce-multi",I4("e=R,2,2,2,2,1,F;b=86",o,o,o,cr(),jn())),E("plate-sets",I4("o=1;s=31203-1:1",o,o,o,o,jn())),E("baseplate-match",I4("",o,o,o,o,Ti()))])},s(T1).e1h=function(){var n=V();n.i(E("default",Q4()));for(var r=Oa().j();r.k();)for(var t=r.l(),a=Yf().j();a.k();){var e=a.l();n.i(E("style-"+t.x1_1+"-"+e.x1_1,Q4(48,32,t,e)))}for(var i=_r().j();i.k();){var l=i.l();n.i(E("palette-"+l.x1_1,Q4(o,o,o,o,l,X8())))}for(var u=bi().j();u.k();){var v=u.l();n.i(E("rarity-"+v.x1_1,Q4(o,o,o,o,j8(),v)))}n.i(E("no-dither",Q4(o,o,o,o,o,o,o,!1)));var f=cr(),_=j8(),h=X8();n.i(E("not-legal",Q4(o,o,f,o,_,h,o,o,!1)));var c=R2(),d=j8(),g=X8();return n.i(E("wall-not-legal",Q4(o,o,c,o,d,g,o,o,!1))),n.i(E("tol0",Q4(o,o,o,o,o,o,0))),n.i(E("tol20",Q4(o,o,o,o,o,o,20))),n.i(E("tone",Q4(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.i(E("small",Q4(16,16))),n.i(E("portrait",Q4(32,48))),n.i(E("max",Q4(96,96,cr()))),n.y3()};var tl;function b1(){return tl==null&&new T1,tl}function sE(n){n.q1e_1||n.p1e_1.t6(44),n.q1e_1=!1}function Ah(n,r){n.p1e_1.t6(34);for(var t=0,a=r.length;t<a;){var e=C1(r,t);if(t=t+1|0,e===34)n.p1e_1.s6('\\"');else if(e===92)n.p1e_1.s6("\\\\");else{var i,l;if(j2(e)<32?l=!0:l=e===8232,l?i=!0:i=e===8233,i){var u=n.p1e_1.s6("\\u"),v=j2(e);u.s6(vn(Y6(v,16),4,48))}else n.p1e_1.t6(e)}}n.p1e_1.t6(34)}function al(){}s(al).c1f=function(n){var r=I2();return new h3(r).u1e(n),r.toString()};var r4;function yI(){return r4}function h3(n){this.p1e_1=n,this.q1e_1=!0}s(h3).y1e=function(n){sE(this),Ah(this,n),this.p1e_1.t6(58),this.q1e_1=!0},s(h3).r1e=function(n,r){this.y1e(n),Ah(this,r),this.q1e_1=!1},s(h3).s1e=function(n,r){this.y1e(n),this.p1e_1.q8(r),this.q1e_1=!1},s(h3).x1e=function(n,r){this.y1e(n),this.p1e_1.s6(wd(r)?r.toString():"0"),this.q1e_1=!1},s(h3).v1e=function(n,r){this.y1e(n),this.p1e_1.p8(r),this.q1e_1=!1},s(h3).t1e=function(n,r){this.y1e(n),this.p1e_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,R0(i)>0&&this.p1e_1.t6(44),this.p1e_1.q8(e)}this.p1e_1.t6(93),this.q1e_1=!1},s(h3).u1e=function(n){this.p1e_1.t6(123),this.q1e_1=!0,n(this),this.p1e_1.t6(125),this.q1e_1=!1},s(h3).w1e=function(n,r,t){this.y1e(n),this.p1e_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),l=a;a=l+1|0,R0(l)>0&&this.p1e_1.t6(44),this.q1e_1=!0,t(this,i)}this.p1e_1.t6(93),this.q1e_1=!1};function vE(){return b1().b1h()}function fE(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g){return b1().b1f(b1().z1e(n,r,t,new Z3(a,e,i,l,u,v,f,_,h,c,d,g)))}function oE(n,r,t,a,e,i,l,u,v,f,_,h,c){return b1().b1f(b1().j1f(n,new Z3(r,t,a,e,i,l,u,v,f,_,h,c)))}function _E(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){return b1().a1f(n,r,t,new Z3(a,e,i,l,u,v,f,_,h,c,d,g,k))}function hE(n,r,t,a,e,i,l,u,v,f,_,h,c,d,g,k){return b1().d1f(n,r,t,new Z3(a,e,i,l,u,v,f,_,h,c,d,g,k))}function cE(n,r,t,a,e,i,l,u,v,f,_,h,c,d){return b1().b1f(b1().j1f(n,new Z3(r,t,a,e,i,l,u,v,f,_,h,c,d)))}function dE(n){return b1().e1f(n)}function wE(){return b1().f1f()}function gE(n,r,t,a,e){return b1().g1f(n,r,t,a,e)}function kE(n){return b1().h1f(n)}function pE(n,r,t,a){return b1().i1f(n,r,t,a)}function mE(n,r,t,a,e,i){return b1().z1f(n,r,t,a,e,i)}function yE(n){return b1().a1g(n)}function bE(){return b1().b1g()}function EE(){return b1().c1g()}function BE(){return b1().d1g()}function IE(n,r){return b1().k1f(n,r)}function CE(n,r){return b1().l1f(n,r)}function AE(n,r,t){return b1().n1f(n,r,t)}function xE(n,r){return b1().o1f(n,r)}function qE(n,r,t){return b1().p1f(n,r,t)}function PE(){return b1().q1f()}function ME(n){return b1().r1f(n)}function jE(n,r,t,a){return b1().s1f(n,r,t,a)}function SE(n){return b1().t1f(n)}function RE(n){return b1().u1f(n)}function TE(n,r){return b1().v1f(n,r)}function LE(n){return b1().w1f(n)}function FE(){return b1().x1f()}function OE(n,r,t,a){return b1().y1f(n,r,t,a)}function DE(){return b1().e1g()}function NE(){return b1().f1g()}function zE(n,r,t,a,e,i,l){return b1().g1g(n,r,t,a,e,i,l)}function GE(n,r,t,a){return b1().h1g(n,r,t,a)}function WE(n,r){return b1().i1g(n,r)}function UE(n,r,t,a,e,i){return b1().j1g(n,r,t,a,e,i)}function XE(){return b1().l1g()}function HE(){return b1().q1g()}function KE(n){return b1().k1g(n)}function JE(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function $E(n,r,t,a){return b1().m1g(n,r,t,a)}function YE(n,r,t,a,e){return b1().n1g(n,r,t,a,e)}function QE(n,r,t,a){return b1().o1g(n,r,t,a)}function ZE(n,r,t,a,e,i){return b1().p1g(n,r,t,a,e,i)}function VE(n){var r=n3().us(n);return r??""}function nB(n,r){var t=n3().vs(n,r),a=t==null?null:Gn(t);return a??-1}function rB(){return b1().r1g()}function tB(){return b1().s1g()}function aB(){return b1().t1g()}function eB(n,r,t,a,e,i,l,u){return b1().u1g(n,r,t,a,e,i,l,u)}function iB(n,r){return b1().v1g(n,r)}function lB(n){return b1().w1g(n)}function uB(n,r){return b1().x1g(n,r)}function sB(n,r,t,a,e,i){return b1().m1f(n,r,t,a,e,i)}function vB(n,r,t,a,e,i){return b1().a1h(n,r,t,a,e,i)}function fB(n){return b1().y1g(n)}function oB(){return b1().z1g()}function _B(n,r,t){for(var a=b1().e1h(),e=M1(O1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.qb(),v=l.rb(),f=u+`
`+b1().c1h(b1().z1e(n,r,t,v));e.i(f)}return i6(e)}function hB(n,r,t,a){b1().e1f(a);for(var e=b1().d1h(),i=M1(O1(e,10)),l=e.j();l.k();){var u=l.l(),v=u.qb(),f=u.rb(),_=v+`
`+b1().c1h(b1().z1e(n,r,t,f));i.i(_)}return i6(i)}function cB(n){return Wk().dt(n)}function dB(n,r){var t=n3().rs(sl(n),r);return i6(t)}function wB(n){var r=n3().ss(sl(n));return i6(r)}function gB(n,r){return n3().ts(n,r)}function kB(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function pB(n){return zy(n)}function mB(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}s(V0).x4=qh,S7=new kl,F=new n9,Se=null,lt=new Ru,h9=new ut,C0=new C3,ys=new ms,bt=new a8,Et=new i8,D9=new c8,N9=new d8,z9=new Ts,Pa=new X9,Js=new Ks,Ra=new Ys,Vs=new Zs,xt=new P3,Vn=new qt,Xi=new Y8,Ki=new Hi,i_=new e_,Wt=new Ha,E4=new O4,i7=new e7,f5=new v5,Y4=new Ir,I5=new B5,te=new re,Pr=new qr,i3=new Or,Q1=new l3,z5=new N5,oe=new g7,k7=new K5,V5=new Z5,R6=new ce,o3=new p7,we=new na,ke=new ge,r4=new al;export{pE as autoSharpen,gB as canTryNextModel,vE as catalogJson,fE as convertMosaic,_E as convertMosaicExtras,mB as defaultModel,$E as designDescribeAsk,QE as designEncode,ZE as designParse,YE as designRefineAsk,JE as designSystem,kB as drawingInstructions,KE as editApply,DE as editBegin,NE as editEnd,GE as editFill,aB as editFlags,tB as editGrid,bE as editLimited,zE as editLine,BE as editLockedMask,OE as editOpen,mE as editOpenExtras,UE as editRect,HE as editRedo,EE as editRefused,yE as editRemaining,WE as editReplace,rB as editRevert,XE as editUndo,uB as exportCart,fB as exportCartName,iB as exportCsv,lB as exportCsvName,IE as exportProBytes,CE as exportProName,oB as exportSummary,FE as extraColorsJson,kE as extrasValid,vB as frameKitJson,sB as frameKitPdf,nB as geminiRetryWait,VE as geminiThinking,pB as imagePrompt,cB as isImageRequest,dE as loadSets,xE as nearestColor,wB as orderImageModels,dB as orderTextModels,hB as parityExtrasRun,_B as parityRun,PE as partColorCount,gE as poolJson,hE as previewMosaicExtras,SE as rebrickableBuiltIn,jE as rebrickableImport,RE as rebrickableInstall,ME as rebrickableWants,oE as rebuildMosaic,cE as rebuildMosaicExtras,AE as searchColors,wE as setListJson,qE as setPartContext,TE as studChoicesJson,LE as studPartName,eB as tweakImage};
