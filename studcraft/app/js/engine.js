typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),u=arguments[2],l=u===void 0?t:u>>0,v=l<0?Math.max(t+l,0):Math.min(l,t);i<v;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var d=Math.imul,d7=ArrayBuffer.isView,Q5=Math.clz32;D2(w7,"CharSequence"),D2(ia,"Comparable"),P(g7,"Number"),D2(E3,"Sequence"),P(y7,o,o,o,[E3]),P(B7),e2(fu),P(a4,"Char",o,o,[ia]),D2(W1,"Collection"),D2(kn,"Set",o,o,[W1]),D2($0,"List",o,o,[W1]),D2(_3,"Entry"),D2(r0,"Map"),D2(pn,"MutableIterable"),e2(ou),P($1,"Enum",o,o,[ia]),e2(_u),P(r1,"Long",o,g7,[ia]),D2(Y1,"FunctionAdapter"),D1(Ju,"Digit"),D1(Yu,"Letter"),D2(K1,"Comparator"),D1(X7,"Unit"),P(f4,"AbstractCollection",o,o,[W1]),P(rn,"AbstractMutableCollection",o,f4,[pn,W1]),P(H6,"IteratorImpl"),P(rl,"ListIteratorImpl",o,H6),P(k4,"AbstractMutableList",o,rn,[$0,pn,W1]),D2(Un,"RandomAccess"),P(i6,"SubList",o,k4,[Un]),P(P4,"AbstractMap",o,o,[r0]),P(u6,"AbstractMutableMap",o,P4,[r0]),P(bn,"AbstractMutableSet",o,rn,[pn,kn,W1]),e2(il),P(u2,"ArrayList",V,k4,[$0,pn,W1,Un]),P(l4,"HashMap",Y0,u6,[r0]),P(g3,"HashMapKeys",o,bn,[pn,kn,W1]),P(tn,"HashMapValues",o,rn,[pn,W1]),P(an,"HashMapEntrySetBase",o,bn,[pn,kn,W1]),P(V7,"HashMapEntrySet",o,an),P(ha),P(k3,"HashMapKeysDefault",o,bn),P(ca),P(p3,"HashMapValuesDefault",o,rn),P(Wn,"HashSet",da,bn,[pn,kn,W1]),e2(Cl),P(yn,"Itr"),P(t9,"KeysItr",o,yn),P(a9,"ValuesItr",o,yn),P(wa,"EntriesItr",o,yn),P(K6,"EntryRef",o,o,[_3]);function hh(n){var r;n:{var t;if(N(n,W1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,u;if(i!=null&&N(i,_3)?u=this.v6(i):u=!1,!u){r=!1;break n}}r=!0}return r}D2(Al,"InternalMap"),P(V0,"InternalHashMap",n9,o,[Al]),P(l6,"LinkedHashMap",M0,l4,[r0]),D1(xl,"EmptyHolder"),P(En,"LinkedHashSet",s6,Wn,[pn,kn,W1]),D2(Bt,"Continuation"),P(je,"InterceptedCoroutine",o,o,[Bt]),P(b3,"CoroutineImpl",o,je,[Bt]),D1(ut,"CompletedContinuation",o,o,[Bt]),P(l9,o,o,b3),P(Kn,"Exception",Tl,Error),P(s4,"RuntimeException",jl,Kn),P(lt,"UnsupportedOperationException",Hn,s4),P(v6,"IllegalArgumentException",Pl,s4),P(st,"NoSuchElementException",Z2,s4),P(vt,"IndexOutOfBoundsException",Fl,s4),P(X6,"IllegalStateException",Ol,s4),P(ft,"ConcurrentModificationException",s9,s4),P(ot,"ArithmeticException",zl,s4),P(_t,"NumberFormatException",Gl,v6),P(ht,"Error",Ul,Error),P(Te,"NoWhenBranchMatchedException",f9,s4),P(Le,"NullPointerException",o9,s4),P(Fe,"ClassCastException",_9,s4),P(o6,"KClassImpl"),P(De,"PrimitiveKClassImpl",o,o6),D1(Kl,"NothingKClassImpl",o,o6),D2(ga,"KProperty1"),P(ka,"CharacterCodingException",Jl,Kn),P(J2,"StringBuilder",I2,o,[w7]),e2(We),P(un,"Regex"),P(w9,"RegexOption",o,$1),P($6,"MatchGroup"),D2(K9,"MatchNamedGroupCollection",o,o,[W1]),P(dt,o,o,f4,[K9]),P(p4,"AbstractList",o,f4,[$0]),P(He,o,o,p4),P(Y6),P(Q6,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(Z6,"AbstractIterator"),P(gt,"SubList",o,p4,[Un]),P(kt,"IteratorImpl"),P(vs,"ListIteratorImpl",o,kt),e2(y3),P($e),P(Ye),e2(_s),P(V6,"AbstractSet",o,f4,[kn]),P(pt,o,o,V6),P(mt,o,o,f4),e2(Qe),e2(ds),P(d2,"ArrayDeque",p9,k4),D1(Ve,"EmptyIterator"),D1(m4,"EmptyList",o,o,[$0,Un]),P(g6,"IndexedValue"),P(I9,"IndexingIterable"),P(n8,"IndexingIterator"),D2(ks,"MapWithDefault",o,o,[r0]),D1(M4,"EmptyMap",o,o,[r0]),P(r8,"IntIterator"),P(t8,"SequenceScope",o,o,o,[1]),P(B3,"SequenceBuilderIterator",B3,t8,[Bt],[1]),P(a8),P(e8,"TransformingSequence",o,o,[E3]),P(i8),P(u8,"FilteringSequence",o,o,[E3]),D2(A9,"DropTakeSequence",o,o,[E3]),P(l8),P(Et,"DropSequence",o,o,[E3,A9]),D1(sn,"EmptySet",o,o,[kn]),P(M9,o,o,Z6),P(j4,"RingBuffer",o,p4,[Un]),Sc(nr,b3,o,[1]),D1(s8,"ReverseOrderComparator",o,o,[K1]),D1(v8,"NaturalOrderComparator",o,o,[K1]),P(rr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(As,"Key");function VE(n){}D2(hg,"ContinuationInterceptor"),D1(Ca,"EmptyCoroutineContext"),P(f8,"CoroutineSingletons",o,$1),P(k6,"EnumEntriesList",o,p4,[$0,Un]),e2(Ms),P(Jn,"IntProgression"),P(X4,"IntRange",o,Jn),P(o8,"IntProgressionIterator",o,r8),e2(O9),D1(Ds,"State"),P(g8,"LinesIterator"),P(k8),P(p8,"DelimitedRangesSequence",o,o,[E3]),P(H9,o,o,o,[E3]),P(Pa,"UnsafeLazyImpl"),D1(Gs,"UNINITIALIZED_VALUE"),e2(Us),P(I3,"Failure"),P(m8,"NotImplementedError",m8,ht),P(p6,"Pair"),P(l2,"Triple"),P(It,"BrickMarketplace",o,$1),P(Zn,"MarketplaceQuote"),P(er,"CostSuggestionActionType",o,$1),P(xn,"CostSavingSuggestion"),P(ir,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(C3,"MarketplaceCartBuilder"),P(ur,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(lr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(m6,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(A3,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(sr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(ja),D1(xt,"MosaicConverterEngine"),P(y8,"MarketplaceCsvFormat",o,$1),D1(qn,"MosaicExporter"),P(P3,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(M3,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(vr,"GeminiModelFailover",o,o,o,[2]),D1(li,"ImageRequestParser"),P(B8,"AvailabilityTier",o,$1),P(A1,"BrickColor"),P(r3,"PalettePreset",o,$1),P(U1,"BrickPartType",o,$1),P(La,"BuildStyle",o,$1),e2(zf),P(or,"BackingSystem",o,$1),P(I8,"RarityPreference",o,$1),D1(fn,"BrickCatalog"),e2(po),P(V2,"SizePreset"),P(R4,"MosaicConfig",R4),P(S4,"PlacedPiece"),P(jn,"TechnicPinConnection"),P(N8,"ValidationSeverity",o,$1),P(hr,"ValidationCategory",o,$1),P(y4,"ValidationIssue"),P(Tt,"ValidationReport"),P(on,"PartBomLine"),P(T3,"StepFocusRegion"),P(Lt,"PlacedBefore",o,V6),P(_n,"BuildStep"),P(Ft,"PricingSummary"),P(L3,"MosaicResult"),P(N2,"ByteSink",N2),D1(za,"Checksums"),P(Ot,"Bits"),D1(G8,"Deflate"),D1(W8,"ZipArchive"),D1(Oi,"PngEncoder"),P(zi,"EdgeMode",o,$1),P(Wi,"ImageFit",o,$1),P(J4,"StudRect"),e2(Wo),P(T4,"EdgeBuffer",T4),P(Dt,"SetStudStyle",o,$1),e2(Ji),P(wr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(L4,"BuildExtras",L4),D1(Ga,"ImageSharpen"),P(Ua,"SetShortageException",o,Kn),P(Vi,"SetPoolLine"),P(t_,"SetContribution"),P(a_,"SetBuildReport"),P(e_,"SetFit"),P(n5,"StudPlan"),P(gr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(O3,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(kr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(F4,"ExtrasEngine"),D1(Y8,"ConstrainedSolver"),D1(t5,"FramePartShapes"),P(Z8,"Part3D"),P(u_,"Label"),P(l_,"Picture"),P(s_,"Mesh"),P(pr,"DoubleList",pr),P(B6,"IntList",B6),D1(Gt,"FrameRender3D"),D1(V8,"FrameScene"),P(cn,"PdfPageWriter"),D1(r7,"PdfFont"),P(t7,"PageBuilder"),P(Ut,"PartPictures",Ut),P(w_,"FrameLine"),P(p_,"StepGroup"),P(br,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(yr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(Er,"InstructionPdf"),D1(g5,"MosaicRasterSize"),D1(Ya,"BrickColorIds"),D1(Qa,"BrickColorQuery"),P(Va,"MirrorMode",o,$1),P(g2,"MosaicEditSession"),P(Cr,"PixelImage"),D1(Ar,"ImageTweaks"),P(A0,"FramePiece"),P(Kt,"KitLine"),P(W3,"Kit"),P(ne),D1(T2,"MosaicFrame"),P(re,"IndexedImage"),P(qr,"Painter"),P(Pr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(Mr,"MosaicRaster"),P(I5,"PixelDesign"),P(Xt,"PixelDesignException",o,X6),P(q5,"MiniJson"),P(Rr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(te),P(ae),D1(H3,"PixelDesignAi"),P(Jt,"Grid"),P(ee,"Resolved"),P(q6,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(Sr,"PlateBacking"),P(Tr,"ProExportKind",o,$1),D1(Lr,"ExportText"),P(Fr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(i3,"LDrawModel"),D1(R5,"StudioPackage"),D1(v7,"ProExports"),P(se,"RbColor"),e2(X_),P(ve,"RbPart"),e2(L5),P(j6,"RebrickableCatalog"),P(Y_,"ColorRow"),P(Q_,"PartRow"),e2(O5),P(Or,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),P(Dr,"RebrickableImporter",Dr),D1(N5,"Csv"),P(X3,"StudPart"),D1(J3,"Rebrickable"),D1(D4,"StudParts"),P(U5,"MiniJson"),P(nh,"SetPartInfo"),P(rh,"SetColorInfo"),P(th,"MosaicSetInfo"),e2(H5),P(ah,"SetCatalog"),D1(o7,"SetLibrary"),P(l3,"PoolKey"),P(zr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),e2(_7),P(fe,"PiecePool"),P(Y3,"PickABrickRegion",o,$1),P(h7,"Bitmap"),D1(oe,"Color"),P(Q3,"WebConfig"),P(Gr,"sam$kotlin_Comparator$0",o,o,[K1,Y1]),D1(T1,"WebBridge"),e2(Y5),P(v3,"Json");function w7(){}function ia(){}function g7(){}function ch(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,u=n.length-1|0;if(i<=u)do{var l=i;if(i=i+1|0,l1(r,n[l]))return l}while(i<=u)}return-1}function de(n){return n.length-1|0}function dh(n){return new X4(0,wh(n))}function wh(n){return n.length-1|0}function gh(n,r,t,a,e,i,u){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,u=u===o?null:u,kh(n,I2(),r,t,a,e,i,u).toString()}function kh(n,r,t,a,e,i,u,l){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,u=u===o?"...":u,l=l===o?null:l,r.e(a);var v=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,v=v+1|0,v>1&&r.e(t),i<0||v<=i)Rs(r,h,l);else break n}return i>=0&&v>i&&r.e(u),r.e(e),r}function ph(n){return new X4(0,yh(n))}function mh(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function Z5(n){switch(n.length){case 0:return d0();case 1:return X2(n[0]);default:return Eh(n)}}function V5(n,r,t,a,e,i,u){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,u=u===o?null:u,Bh(n,I2(),r,t,a,e,i,u).toString()}function nu(n){switch(n.length){case 0:return An();case 1:return _a(n[0]);default:return Ih(n,e9(n.length))}}function ru(n){var r;switch(n.length){case 0:r=d0();break;case 1:r=X2(n[0]);break;default:var t=n.slice();r=W6(t);break}return r}function bh(n){switch(n.length){case 0:return An();case 1:return _a(n[0]);default:return tu(n,e9(n.length))}}function yh(n){return n.length-1|0}function Eh(n){for(var r=S1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function Bh(n,r,t,a,e,i,u,l){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,u=u===o?"...":u,l=l===o?null:l,r.e(a);var v=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,v=v+1|0,v>1&&r.e(t),i<0||v<=i)l!=null?r.e(l(h)):r.e(h.toString());else break n}return i>=0&&v>i&&r.e(u),r.e(e),r}function Ih(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function tu(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.i(e)}return r}function Ch(n,r){return Ah(n,r)>=0}function au(n){var r;switch(n.length){case 0:throw B2("Array is empty.");case 1:r=n[0];break;default:throw m1("Array has more than one element.")}return r}function Ah(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function eu(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function m2(n,r,t,a,e,i,u){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,u=u===o?null:u,xh(n,I2(),r,t,a,e,i,u).toString()}function xh(n,r,t,a,e,i,u,l){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,u=u===o?"...":u,l=l===o?null:l,r.e(a);var v=0,f=n.j();n:for(;f.k();){var _=f.l();if(v=v+1|0,v>1&&r.e(t),i<0||v<=i)Rs(r,_,l);else break n}return i>=0&&v>i&&r.e(u),r.e(e),r}function Y2(n){if(n.m())throw B2("List is empty.");return n.n(0)}function t6(n){if(N(n,W1)){var r;switch(n.o()){case 0:r=An();break;case 1:var t;N(n,$0)?t=n.n(0):t=n.j().l(),r=_a(t);break;default:r=we(n,e9(n.o()));break}return r}return ag(we(n,s6()))}function On(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}if(r===0)return d0();if(N(n,W1)){if(r>=n.o())return Dn(n);if(r===1)return X2(b7(n))}var a=0,e=S1(r),i=n.j();n:for(;i.k();){var u=i.l();if(e.i(u),a=a+1|0,a===r)break n}return E9(e)}function F0(n,r){if(N(n,W1)){if(n.o()<=1)return Dn(n);var t=e6(n),a=tt(t)?t:o1();return Kc(a,r),W6(a)}var e=ge(n);return td(e,r),e}function iu(n,r){return Fh(n,r,r,!0)}function Yr(n){return Dn(Oh(n))}function U2(n,r){if(N(r,W1)){var t=S1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=Ce(n);return H4(a,r),a}}function k7(n){if(n.m())throw B2("List is empty.");return n.n(w6(n))}function p7(n){return n.m()?null:n.n(0)}function uu(n){return new y7(n)}function L6(n){if(N(n,W1)){if(n.o()<=1)return Dn(n);var r=e6(n),t=tt(r)?r:o1();return Xc(t),W6(t)}var a=ge(n);return ad(a),a}function qh(n){return F0(n,fg())}function m7(n){return Ce(n)}function ua(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function Ph(n){return new I9(Gh(n))}function Mh(n){var r;if(N(n,W1)?r=n.o()<=1:r=!1,r)return Dn(n);var t=ge(n);return Jc(t),t}function jh(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}if(r===0)return Dn(n);var a;if(N(n,W1)){var e=n.o()-r|0;if(e<=0)return d0();if(e===1)return X2(Dh(n));if(a=S1(e),N(n,$0)){if(N(n,Un)){var i=r,u=n.o();if(i<u)do{var l=i;i=i+1|0,a.i(n.n(l))}while(i<u)}else for(var v=n.q(r);v.k();){var f=v.l();a.i(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.i(c):_=_+1|0}return E9(a)}function b7(n){if(N(n,$0))return Y2(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");return r.l()}function Rh(n){if(N(n,$0))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function c2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Sh(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function Th(n,r){var t=ng(r);if(t.m())return Dn(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.i(i)}return a}function Dn(n){if(N(n,W1)){var r;switch(n.o()){case 0:r=d0();break;case 1:var t;N(n,$0)?t=n.n(0):t=n.j().l(),r=X2(t);break;default:r=m7(n);break}return r}return E9(ge(n))}function Lh(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function we(n,r){for(var t=n.j();t.k();){var a=t.l();r.i(a)}return r}function ge(n){return N(n,W1)?m7(n):we(n,V())}function Fh(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,ig(r,t);var e;if(N(n,Un)?e=N(n,$0):e=!1,e){var i=n.o(),u=(i/t|0)+((i%t|0)===0?0:1)|0,l=S1(u),v=0;n:for(;0<=v&&v<i;){var f=t2(r,i-v|0);if(f<r&&!a)break n;var _=S1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var w=n.n(c+v|0);_.i(w)}while(h<f);l.i(_),v=v+t|0}return l}for(var g=V(),k=ug(n.j(),r,t,a,!1);k.k();){var p=k.l();g.i(p)}return g}function Oh(n){var r;return N(n,W1)?r=Fd(n):r=we(n,s6()),r}function Dh(n){if(N(n,$0))return k7(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function Nh(n){if(N(n,$0))return zh(n);var r=n.j();if(!r.k())throw B2("Collection is empty.");var t=r.l();if(r.k())throw m1("Collection has more than one element.");return t}function zh(n){var r;switch(n.o()){case 0:throw B2("List is empty.");case 1:r=n.n(0);break;default:throw m1("List has more than one element.")}return r}function y7(n){this.s_1=n}s(y7).j=function(){return this.s_1.j()};function Gh(n){return function(){return n.j()}}function x4(n,r){return r<=-2147483648?js().t_1:w3(n,r-1|0)}function E7(n,r){return Aa.u(n,r,-1)}function t2(n,r){return n>r?r:n}function _0(n,r){return n<r?r:n}function F6(n,r){return n<r?r:n}function O6(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function q1(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function Qr(n,r,t){if(r>t)throw m1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function Nn(n,r){return mg(r>0,r),Aa.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function lu(n,r){return new e8(n,r)}function Wh(n,r){return new u8(n,!0,r)}function Uh(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw m1(t1(t))}var a;return r===0?a=n:N(n,A9)?a=n.y(r):a=new Et(n,r),a}function Hh(n){var r=n.j();if(!r.k())return d0();var t=r.l();if(!r.k())return X2(t);var a=V();for(a.i(t);r.k();)a.i(r.l());return a}function Kh(n,r){return Xh(new e8(n,r))}function su(n){return new B7(n)}function Xh(n){var r=Jh(n,$h);return N(r,E3)?r:o1()}function Jh(n,r){return new u8(n,!1,r)}function B7(n){this.z_1=n}s(B7).j=function(){return this.z_1.j()};function $h(n){return n==null}function G4(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw m1(t1(t))}return v4(n,0,t2(r,n.length))}function Yh(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw m1(t1(t))}return G4(n,_0(n.length-r|0,0))}function Qh(n){return I1(n)===1?O2(n,0):null}function nB(n){return n}function rB(n){return n}function Zh(n){var r=n&65535;return r}function b2(n,r){return n-r|0}function Vh(n,r){return b2(n.a1_1,r instanceof a4?r.a1_1:o1())}function vu(n,r){return D7(n+r|0)}function a6(n,r){return n-r|0}function j2(n){return n}function H2(n){return String.fromCharCode(n)}function nc(n,r){return r instanceof a4?n===r.a1_1:!1}function rc(n){return n}function fu(){I7=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var I7;function tc(){return I7==null&&new fu,I7}function a4(n){tc(),this.a1_1=n}s(a4).l1=function(n){return b2(this.a1_1,n)},s(a4).d=function(n){return Vh(this,n)},s(a4).toString=function(){return H2(this.a1_1)},s(a4).equals=function(n){return nc(this.a1_1,n)},s(a4).hashCode=function(){return rc(this.a1_1)};function W1(){}function kn(){}function $0(){}function _3(){}function r0(){}function pn(){}function ou(){}var C7;function tB(){return C7}function $1(n,r){this.x1_1=n,this.y1_1=r}s($1).z1=function(n){return g4(this.y1_1,n.y1_1)},s($1).d=function(n){return this.z1(n instanceof $1?n:o1())},s($1).equals=function(n){return this===n},s($1).hashCode=function(){return Ec(this)},s($1).toString=function(){return this.x1_1};function Q2(n){var r=n==null?null:t1(n);return r??"null"}function _u(){A7=this,this.a2_1=new r1(0,-2147483648),this.b2_1=new r1(-1,2147483647),this.c2_1=8,this.d2_1=64}var A7;function ac(){return A7==null&&new _u,A7}function r1(n,r){ac(),g7.call(this),this.e2_1=n,this.f2_1=r}s(r1).g2=function(n){return c3(this,n)},s(r1).d=function(n){return this.g2(n instanceof r1?n:o1())},s(r1).toString=function(){return pe(this,10)},s(r1).equals=function(n){var r;return n instanceof r1?r=W4(this,n):r=!1,r},s(r1).hashCode=function(){return fc(this)},s(r1).valueOf=function(){return q4(this)};function ec(n){var r;return n<0?r=-n:r=n,r}function Y1(){}function D6(n){var r="BooleanArray",t=ic(Array(n),!1);return t.$type$=r,t}function ic(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function w4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function x7(){return N6(),hu}var hu;function q7(){return N6(),cu}var cu,uc;function la(){return N6(),du}var du;function P7(){return N6(),wu}var wu;function gu(){return N6(),ku}var ku;function lc(n){return N6(),q7()[0]=n,new r1(la()[P7()],la()[gu()])}function W0(n){return N6(),(n|0)===n?N1(n):(q7()[0]=n,d(la()[gu()],31)+la()[P7()]|0)}var pu;function N6(){pu||(pu=!0,hu=new ArrayBuffer(8),cu=new Float64Array(x7()),uc=new Float32Array(x7()),du=new Int32Array(x7()),q7()[0]=-1,wu=la()[0]!==0?1:0,ku=1-P7()|0)}function h3(){return m0(),mu}var mu;function ke(){return m0(),bu}var bu;function yu(){return m0(),Eu}var Eu;function sc(){return m0(),Bu}var Bu;function zn(){return m0(),Iu}var Iu;function Cu(){return m0(),Au}var Au,vc;function c3(n,r){if(m0(),W4(n,r))return 0;var t=V4(n),a=V4(r);return t&&!a?-1:!t&&a?1:V4(z6(n,r))?-1:1}function Gn(n){return m0(),n.e2_1}function q4(n){return m0(),n.f2_1*4294967296+oc(n)}function pe(n,r){if(m0(),G6(n))return"0";if(V4(n))if(W4(n,zn())){var t=k0(r),a=i4(n,t),e=Gn(z6(R2(a,t),n)),i=pe(a,r);return i+e.toString(r)}else return"-"+pe(e4(n),r);for(var u=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,l=Zr(Math.pow(r,u)),v=n,f="";;){var _=i4(v,l),h=Gn(z6(v,R2(_,l))),c=h.toString(r);if(v=_,G6(v))return c+f;for(;c.length<u;)c="0"+c;f=c+f}}function W4(n,r){return m0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function fc(n){return m0(),n.e2_1^n.f2_1}function k0(n){return m0(),new r1(n,n<0?-1:0)}function V4(n){return m0(),n.f2_1<0}function z6(n,r){return m0(),K2(n,e4(r))}function oc(n){return m0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function G6(n){return m0(),n.f2_1===0&&n.e2_1===0}function R2(n,r){if(m0(),G6(n))return h3();if(G6(r))return h3();if(W4(n,zn()))return xu(r)?zn():h3();if(W4(r,zn()))return xu(n)?zn():h3();if(V4(n)){var t;return V4(r)?t=R2(e4(n),e4(r)):t=e4(R2(e4(n),r)),t}else if(V4(r))return e4(R2(n,e4(r)));if(qu(n,Cu())&&qu(r,Cu()))return Zr(q4(n)*q4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,u=n.e2_1&65535,l=r.f2_1>>>16|0,v=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,w=0,g=0;return g=g+d(u,_)|0,w=w+(g>>>16|0)|0,g=g&65535,w=w+d(i,_)|0,c=c+(w>>>16|0)|0,w=w&65535,w=w+d(u,f)|0,c=c+(w>>>16|0)|0,w=w&65535,c=c+d(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+d(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+d(u,v)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((d(a,_)+d(e,f)|0)+d(i,v)|0)+d(u,l)|0)|0,h=h&65535,new r1(w<<16|g,h<<16|c)}function e4(n){return m0(),K2(_c(n),new r1(1,0))}function Zr(n){if(m0(),U6(n))return h3();if(n<=-9223372036854776e3)return zn();if(n+1>=9223372036854776e3)return sc();if(n<0)return e4(Zr(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new r1(t,a)}function K2(n,r){m0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,u=r.f2_1>>>16|0,l=r.f2_1&65535,v=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,w=0;return w=w+(i+f|0)|0,c=c+(w>>>16|0)|0,w=w&65535,c=c+(e+v|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+l|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+u|0)|0,_=_&65535,new r1(c<<16|w,_<<16|h)}function xu(n){return m0(),(n.e2_1&1)===1}function qu(n,r){return m0(),c3(n,r)<0}function _c(n){return m0(),new r1(~n.e2_1,~n.f2_1)}function i4(n,r){if(m0(),G6(r))throw Ll("division by zero");if(G6(n))return h3();if(W4(n,zn())){if(W4(r,ke())||W4(r,yu()))return zn();if(W4(r,zn()))return ke();var t=M7(n,1),a=hc(i4(t,r),1);if(W4(a,h3()))return V4(r)?ke():yu();var e=z6(n,R2(r,a));return K2(a,i4(e,r))}else if(W4(r,zn()))return h3();if(V4(n)){var i;return V4(r)?i=i4(e4(n),e4(r)):i=e4(i4(e4(n),r)),i}else if(V4(r))return e4(i4(n,e4(r)));for(var u=h3(),l=n;dc(l,r);){for(var v=q4(l)/q4(r),f=Math.max(1,Math.floor(v)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=Zr(f),w=R2(c,r);V4(w)||cc(w,l);)f=f-h,c=Zr(f),w=R2(c,r);G6(c)&&(c=ke()),u=K2(u,c),l=z6(l,w)}return u}function M7(n,r){m0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new r1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function hc(n,r){m0();var t=r&63;return t===0?n:t<32?new r1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new r1(0,n.e2_1<<(t-32|0))}function cc(n,r){return m0(),c3(n,r)>0}function dc(n,r){return m0(),c3(n,r)>=0}function Pu(n,r){return m0(),z6(n,R2(i4(n,r),r))}function j7(n,r){return m0(),new r1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function wc(n,r){return m0(),new r1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function me(n){m0();var r;return n instanceof r1?r=n:r=Zr(n),r}function gc(n){return m0(),rt(n)&&n.$type$==="LongArray"}function kc(n){return m0(),n!=null?gc(n):!1}var Mu;function m0(){if(!Mu){Mu=!0,mu=k0(0),bu=k0(1),Eu=k0(-1),Bu=new r1(-1,2147483647),Iu=new r1(0,-2147483648),Au=k0(16777216);var n=Array;vc=new De(n,"LongArray",kc)}}function O2(n,r){var t;return R7(n)?t=C1(n,r):t=n.b(r),t}function R7(n){return typeof n=="string"}function C1(n,r){return n.charCodeAt(r)}function I1(n){var r;return R7(n)?r=n.length:r=n.a(),r}function d3(n,r,t){var a;return R7(n)?a=v4(n,r,t):a=n.c(r,t),a}function pc(n){return gh(n,", ","[","]",o,o,bc)}function ju(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!Gu(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var u=e;if(e=e+1|0,!l1(t[u],a[u]))return!1}while(e<i);return!0}function mc(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=d(t,31)+R1(r[i])|0}while(a<e);return t}function bc(n){return t1(n)}function g4(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=Ru(n,r):r instanceof r1?a=Ru(n,q4(r)):a=Su(n,r),t=a;break;case"string":case"boolean":case"bigint":t=Su(n,r);break;default:t=yc(n,r);break}return t}function Ru(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function Su(n,r){return n<r?-1:n>r?1:0}function yc(n,r){return n.d(r)}function Ec(n){return S7(n)}function J1(n){return n=n===o?null:n,Object.create(n)}function aB(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function S7(n){if(!("kotlinHashCodeValue$"in n)){var r=Tu(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function Tu(){return Math.random()*4294967296|0}function t1(n){var r;return n==null?r="null":Gu(n)?r="[...]":typeof n.toString!="function"?r=Bc(n):r=n.toString(),r}function Bc(n){return Object.prototype.toString.call(n)}function l1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(N7(n)&&N7(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!rt(n.$bound)||!rt(r.$bound))return!1;var i=n.$bound,u=r.$bound;return ju(i,u)}return n===r}function R1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():S7(n);break;case"function":t=N7(n)?Ic(n):S7(n);break;case"number":t=W0(n);break;case"boolean":t=y2(n);break;case"string":t=a2(String(n));break;case"bigint":t=Cc(n);break;case"symbol":t=Ac(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function Ic(n){var r=n.$flags;r=d(31,r)+R1(n.$id)|0;var t=d(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&rt(e)){var i=e;r=d(31,r)+mc(i)|0}return r}function y2(n){return n?1231:1237}function a2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var u=n.charCodeAt(i);r=d(r,31)+u|0}while(i!==e);return r}function Cc(n){var r=BigInt(32),t=BigInt(4294967295),a=ec(n),e=0,i;n<0?i=-1:i=1;var u=i;n:for(;;){if(a==0)break n;var l=a&t,v=Number(l);e=d(31,e)+v|0,a=a>>r}return d(e,u)}function Ac(n){var r=xc(n)?qc():Pc(),t=r.get(n);if(t!==o)return t;var a=Tu();return r.set(n,a),a}function xc(n){return Symbol.keyFor(n)!=o}function qc(){return T7===o&&(T7=new Map),T7}function Pc(){return L7===o&&(L7=new WeakMap),L7}var T7,L7;function eB(n){var r="Should be lowered";throw N0(t1(r))}function iB(n){var r="Should be lowered";throw N0(t1(r))}function t0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function s(n){return n.prototype}function Mc(n,r){var t;if(Lu(n)){var a;if(Lu(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function Lu(n){return n===o}function be(n,r,t){F7(n,"message",Mc(r,t)),F7(n,"cause",t),F7(n,"name",Object.getPrototypeOf(n).constructor.name)}function F7(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function mn(){throw f9()}function jc(){throw o9()}function o1(){throw _9()}function U0(n){var r;return n==null?jc():r=n,r}function uB(){return Ou()}function Fu(n,r,t,a,e,i){var u=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:u,defaultConstructor:t}}function P(n,r,t,a,e,i,u,l){var v="class";O7(v,n,r,t,a,e,i,u,l)}function O7(n,r,t,a,e,i,u,l,v){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=Fu(n,t,a,l,v,u);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var w=i[h];h=h+1|0,Object.assign(_,w.prototype),_[w.Symbol]=!0}n==="interface"&&(r.Symbol=Ou())}function Ou(){return"#__interface_"+Rc()}function Rc(){return sa===o&&(sa=0),sa=sa+1|0,sa}var sa;function D1(n,r,t,a,e,i,u,l){var v="object";O7(v,n,r,t,a,e,i,u,l)}function D2(n,r,t,a,e,i,u,l){var v="interface";O7(v,n,r,t,a,e,i,u,l)}function Sc(n,r,t,a){P(n,"Lambda",o,r,t,a,o,o)}function lB(n,r,t,a){P(n,"Coroutine",o,r,t,a,o,o)}function sB(n,r,t,a){P(n,"FunctionReference",o,r,t,a,o,o)}function e2(n,r,t,a){D1(n,"Companion",o,r,t,a,o,o)}function Du(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var u=n[0],l=new u.constructor(r);u.$type$!=null&&(l.$type$=u.$type$),r=0;var v=0,f=n.length-1|0;if(v<=f)do{var _=v;v=v+1|0;var h=n[_],c=0,w=h.length-1|0;if(c<=w)do{var g=c;c=c+1|0;var k=r;r=k+1|0,l[k]=h[g]}while(g!==w)}while(_!==f);return l}function u4(n){return n<<24>>24}function N1(n){var r;return n instanceof r1?r=Gn(n):r=Tc(n),r}function Tc(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function Lc(n){return n<<16>>16}function D7(n){var r=N1(n),t=Lc(r);return Zh(t)}function w3(n,r){return new X4(n,r)}function Fc(){return nt(),Nu}var Nu;function Vr(){return nt(),Fu("class",o,o,o,o,o)}function ye(n,r,t,a,e,i){return nt(),a.get=a,a.set=e,a.callableName=n,Oc(a,Dc(r,e),t)}function Oc(n,r,t){nt(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function Dc(n,r){return nt(),Fc()[n][r==null?0:1]}function va(n,r,t,a,e,i){return nt(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var zu;function nt(){if(!zu){zu=!0;var n=[Vr(),Vr()],r=[Vr(),Vr()];Nu=[n,r,[Vr(),Vr()]]}}function Gu(n){return rt(n)||d7(n)}function rt(n){return Array.isArray(n)}function N7(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function N(n,r){return n[r.Symbol]===!0}function tt(n){var r;return rt(n)?r=!n.$type$:r=!1,r}function Nc(n){var r;return typeof n=="number"?r=!0:r=n instanceof r1,r}function fa(n){var r=typeof n;return r==="string"||r==="boolean"||Nc(n)||N(n,ia)}function E2(n){return typeof n=="string"||N(n,w7)}function vB(){return zc(),o}var o,Wu;function zc(){Wu||(Wu=!0,o=void 0)}function Gc(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,I0.j2(t,a,n.length),n.fill(r,t,a)}function oa(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=h9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function z7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}return sw(n,r,null)}function Wc(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function G7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=h9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Uc(n){var r=void 0;n.sort(r)}function Uu(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw m1(t1(t))}var a=n.length,e;if(r<16||a<16)e=h9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Hc(n,r){return ju(n,r)}function W7(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,I0.j2(t,a,n.length),n.fill(r,t,a)}function W6(n){return new u2(n)}function Kc(n,r){n.length>1&&ll(n,r)}function Xc(n){n.length>1&&fd(n)}function at(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,I0.j2(t,a,n.length),n.fill(r,t,a)}function U7(n,r,t){for(var a=new Int32Array(t),e=0,i=0,u=0,l=0,v=n.length;l<v;){var f=C1(n,l);l=l+1|0;var _=r[j2(f)];if(i=i|(_&31)<<u,_<32){var h=e;e=h+1|0,a[h]=i,i=0,u=0}else u=u+5|0}return a}function Jc(n){var r=(n.o()/2|0)-1|0;if(r<0)return O;var t=w6(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function Hu(n){return Ku(n)>=0}function Ku(n){var r=j2(n),t=Xu($u().l2_1,r),a=r-$u().l2_1[t]|0;return a<10?a:-1}function Xu(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function Ju(){H7=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var H7;function $u(){return H7==null&&new Ju,H7}function $c(n){return Yc(n)!==0}function Yc(n){var r=j2(n),t=Xu(Ee().m2_1,r),a=Ee().m2_1[t],e=(a+Ee().n2_1[t]|0)-1|0,i=Ee().o2_1[t];if(r>e)return 0;var u=i&3;if(u===0){var l=2,v=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,v=v+(i>>l&127)|0,v>r)return 3;if(l=l+7|0,v=v+(i>>l&127)|0,v>r)return 0;l=l+7|0}while(f<=1);return 3}if(i<=7)return u;var h=r-a|0,c=i<=31?h%2|0:h;return i>>d(2,c)&3}function Yu(){K7=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=I1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=C1(n,e);r[j2(i)]=e}while(t<=a);var u="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",l=U7(u,r,222),v=new Int32Array(l.length),f=0,_=l.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?v[h]=l[h]:v[h]=v[h-1|0]+l[h]|0}while(f<=_);this.m2_1=v;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=U7(c,r,222);var w="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=U7(w,r,222)}var K7;function Ee(){return K7==null&&new Yu,K7}function Qc(n){var r=j2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function K1(){}function Be(n){for(var r=M0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),u=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,u)}return r}function U6(n){return n!==n}function Zc(n){var r;return n===0?r=0:r=1<<(31-Q5(n)|0),r}function Qu(n){return n===1/0||n===-1/0}function Vc(n){return lc(n)}function nd(n){return!Qu(n)&&!U6(n)}function X7(){}s(X7).toString=function(){return"kotlin.Unit"};var O;function fB(){return O}function e6(n){var r;return n.toArray!==void 0?r=n.toArray():r=Vu(n),r}function R0(n){return n<0&&Gw(),n}function i2(n,r,t,a,e){I0.j2(a,e,n.length);var i=e-a|0;if(I0.j2(t,t+i|0,r.length),d7(r)&&d7(n)){var u=n.subarray(a,e);r.set(u,t)}else if(n!==r||t<=a){var l=0;if(l<i)do{var v=l;l=l+1|0,r[t+v|0]=n[a+v|0]}while(l<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function Zu(n,r){return r}function Vu(n){return Ww(n)}function rd(n,r){return Array(r)}function X2(n){var r=[n];return new u2(r)}function nn(n){return n<0&&Uw(),n}function _a(n){return eg([n])}function oB(n){return n}function td(n,r){nl(n,r)}function ad(n){nl(n,Cs())}function ed(n){return Yw([n])}function nl(n,r){if(n.o()<=1)return O;var t=e6(n);ll(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function rn(){f4.call(this)}s(rn).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.i(a)&&(r=!0)}return r},s(rn).toJSON=function(){return this.toArray()},s(rn).s2=function(){};function H6(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}s(H6).k=function(){return this.t2_1<this.v2_1.o()},s(H6).l=function(){if(!this.k())throw Z2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},s(H6).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw N0(t1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function rl(n,r){this.c3_1=n,H6.call(this,n),I0.d3(r,this.c3_1.o()),this.t2_1=r}function i6(n,r,t){k4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,I0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}s(i6).i3=function(n,r){I0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},s(i6).n=function(n){return I0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},s(i6).y2=function(n){I0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},s(i6).k2=function(n,r){return I0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},s(i6).o=function(){return this.h3_1},s(i6).s2=function(){return this.f3_1.s2()};function k4(){rn.call(this),this.x2_1=0}s(k4).i=function(n){return this.s2(),this.i3(this.o(),n),!0},s(k4).j=function(){return new H6(this)},s(k4).r=function(n){return this.n1(n)>=0},s(k4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(l1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},s(k4).q=function(n){return new rl(this,n)},s(k4).o1=function(n,r){return new i6(this,n,r)},s(k4).equals=function(n){return n===this?!0:n!=null&&N(n,$0)?I0.k3(this,n):!1},s(k4).hashCode=function(){return I0.l3(this)};function u6(){P4.call(this),this.o3_1=null,this.p3_1=null}s(u6).q3=function(){return new k3(this)},s(u6).r3=function(){return new p3(this)},s(u6).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},s(u6).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},s(u6).s2=function(){};function bn(){rn.call(this)}s(bn).equals=function(n){return n===this?!0:n!=null&&N(n,kn)?bt.v3(this,n):!1},s(bn).hashCode=function(){return bt.w3(this)};function tl(n){if(!(n>=0)){var r="capacity must be non-negative.";throw m1(t1(r))}return Array(n)}function Ie(n,r,t){n.fill(null,r,t)}function al(n,r){return z7(n,r)}function el(n,r){n[r]=null}function il(){J7=this;var n=this,r=S1(0);r.h_1=!0,n.x3_1=r}var J7;function ul(){return J7==null&&new il,J7}function id(n){var r=[];return u2.call(n,r),n}function V(){return id(J1(s(u2)))}function ud(n,r){var t=[];if(u2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw m1(t1(a))}return r}function S1(n){return ud(n,J1(s(u2)))}function ld(n,r){var t=e6(n);return u2.call(r,t),r}function Ce(n){return ld(n,J1(s(u2)))}function sd(n,r){var t=n.o();return n.g_1.length=n.o()+r|0,t}function $7(n,r){return I0.j3(r,n.o()),r}function vd(n,r){return I0.d3(r,n.o()),r}function u2(n){ul(),k4.call(this),this.g_1=n,this.h_1=!1}s(u2).y3=function(){return this.s2(),this.h_1=!0,this.o()>0?this:ul().x3_1},s(u2).o=function(){return this.g_1.length},s(u2).n=function(n){return this.g_1[$7(this,n)]},s(u2).k2=function(n,r){this.s2(),$7(this,n);var t=this.g_1[n];return this.g_1[n]=r,t},s(u2).i=function(n){return this.s2(),this.g_1.push(n),this.x2_1=this.x2_1+1|0,!0},s(u2).i3=function(n,r){this.s2(),this.g_1.splice(vd(this,n),0,r),this.x2_1=this.x2_1+1|0},s(u2).p=function(n){if(this.s2(),n.m())return!1;for(var r=sd(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var u=R0(i);this.g_1[r+u|0]=e}return this.x2_1=this.x2_1+1|0,!0},s(u2).y2=function(n){this.s2(),$7(this,n),this.x2_1=this.x2_1+1|0;var r;return n===w6(this)?r=this.g_1.pop():r=this.g_1.splice(n,1)[0],r},s(u2).z3=function(){this.s2();var n=this;n.g_1=[],this.x2_1=this.x2_1+1|0},s(u2).n1=function(n){return ch(this.g_1,n)},s(u2).toString=function(){return pc(this.g_1)},s(u2).a4=function(){return[].slice.call(this.g_1)},s(u2).toArray=function(){return this.a4()},s(u2).s2=function(){if(this.h_1)throw Hn()};var Ae;function ll(n,r){if(sl()){var t=od(r);n.sort(t)}else vl(n,0,de(n),r)}function fd(n){if(sl()){var r=_d;n.sort(r)}else vl(n,0,de(n),Cs())}function sl(){var n=Ae;if(n!=null)return n;Ae=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=hd;r.sort(e);var i=1,u=r.length;if(i<u)do{var l=i;i=i+1|0;var v=r[l-1|0],f=r[l];if((v&3)===(f&3)&&v>=f)return!1}while(i<u);return Ae=!0,!0}function vl(n,r,t,a){var e=n.length,i=Array(e),u=Y7(n,i,r,t,a);if(u!==n){var l=r;if(l<=t)do{var v=l;l=l+1|0,n[v]=u[v]}while(v!==t)}}function Y7(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,u=Y7(n,r,t,i,e),l=Y7(n,r,i+1|0,a,e),v=u===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var w=u[f],g=l[_];e.compare(w,g)<=0?(v[c]=w,f=f+1|0):(v[c]=g,_=_+1|0)}else f<=i?(v[c]=u[f],f=f+1|0):(v[c]=l[_],_=_+1|0)}while(c!==a);return v}function od(n){return function(r,t){return n.compare(r,t)}}function _d(n,r){return g4(n,r)}function hd(n,r){return(n&3)-(r&3)|0}function Q7(n,r){return u6.call(r),l4.call(r),r.f4_1=n,r}function fl(n){return Q7(n9(),n),n}function Y0(){return fl(J1(s(l4)))}function cd(n,r,t){return Q7(ml(n,r),t),t}function ol(n,r){return cd(n,1,r),r}function dd(n){return ol(n,J1(s(l4)))}function _l(n,r){return Q7(md(n),r),r}function Z7(n){return _l(n,J1(s(l4)))}s(l4).z3=function(){this.f4_1.z3()},s(l4).r1=function(n){return this.f4_1.h4(n)},s(l4).s1=function(n){return this.f4_1.s1(n)},s(l4).q3=function(){return new g3(this.f4_1)},s(l4).r3=function(){return new tn(this.f4_1)},s(l4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new V7(this.f4_1);this.g4_1=t,r=t}else r=n;return r},s(l4).t1=function(n){return this.f4_1.t1(n)},s(l4).r2=function(n,r){return this.f4_1.r2(n,r)},s(l4).o=function(){return this.f4_1.o()},s(l4).i4=function(n){return this.f4_1.i4(n)};function l4(){this.g4_1=null}function g3(n){bn.call(this),this.j4_1=n}s(g3).o=function(){return this.j4_1.o()},s(g3).m=function(){return this.j4_1.o()===0},s(g3).r=function(n){return this.j4_1.h4(n)},s(g3).i=function(n){throw Hn()},s(g3).p=function(n){throw Hn()},s(g3).j=function(){return this.j4_1.k4()},s(g3).s2=function(){return this.j4_1.l4()};function tn(n){rn.call(this),this.m4_1=n}s(tn).o=function(){return this.m4_1.o()},s(tn).m=function(){return this.m4_1.o()===0},s(tn).n4=function(n){return this.m4_1.s1(n)},s(tn).r=function(n){return this.n4(n)},s(tn).o4=function(n){throw Hn()},s(tn).i=function(n){return this.o4(n)},s(tn).p4=function(n){throw Hn()},s(tn).p=function(n){return this.p4(n)},s(tn).j=function(){return this.m4_1.q4()},s(tn).s2=function(){return this.m4_1.l4()};function V7(n){an.call(this,n)}s(V7).j=function(){return this.s4_1.t4()};function an(n){bn.call(this),this.s4_1=n}s(an).o=function(){return this.s4_1.o()},s(an).m=function(){return this.s4_1.o()===0},s(an).u4=function(n){return this.s4_1.w4(n)},s(an).r=function(n){return n!=null&&N(n,_3)?this.u4(n!=null&&N(n,_3)?n:o1()):!1},s(an).v4=function(n){throw Hn()},s(an).i=function(n){return this.v4(n!=null&&N(n,_3)?n:o1())},s(an).p=function(n){throw Hn()},s(an).m1=function(n){return this.s4_1.x4(n)},s(an).s2=function(){return this.s4_1.l4()};function ha(n){this.y4_1=n}s(ha).k=function(){return this.y4_1.k()},s(ha).l=function(){return this.y4_1.l().p1()},s(ha).w2=function(){return this.y4_1.w2()};function k3(n){bn.call(this),this.z4_1=n}s(k3).a5=function(n){throw Re("Add is not supported on keys")},s(k3).i=function(n){return this.a5(n)},s(k3).h4=function(n){return this.z4_1.r1(n)},s(k3).r=function(n){return this.h4(n)},s(k3).j=function(){var n=this.z4_1.w1().j();return new ha(n)},s(k3).o=function(){return this.z4_1.o()},s(k3).s2=function(){return this.z4_1.s2()};function ca(n){this.b5_1=n}s(ca).k=function(){return this.b5_1.k()},s(ca).l=function(){return this.b5_1.l().q1()},s(ca).w2=function(){return this.b5_1.w2()};function p3(n){rn.call(this),this.c5_1=n}s(p3).o4=function(n){throw Re("Add is not supported on values")},s(p3).i=function(n){return this.o4(n)},s(p3).n4=function(n){return this.c5_1.s1(n)},s(p3).r=function(n){return this.n4(n)},s(p3).j=function(){var n=this.c5_1.w1().j();return new ca(n)},s(p3).o=function(){return this.c5_1.o()},s(p3).s2=function(){return this.c5_1.s2()};function xe(n,r){return bn.call(r),Wn.call(r),r.d5_1=n,r}function hl(n){return xe(n9(),n),n}function da(){return hl(J1(s(Wn)))}function wd(n,r){xe(pl(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function cl(n,r,t){return xe(ml(n,r),t),t}function gd(n,r){return cl(n,1,r),r}function dl(n){return gd(n,J1(s(Wn)))}s(Wn).i=function(n){return this.d5_1.r2(n,!0)==null},s(Wn).r=function(n){return this.d5_1.h4(n)},s(Wn).m=function(){return this.d5_1.o()===0},s(Wn).j=function(){return this.d5_1.k4()},s(Wn).o=function(){return this.d5_1.o()};function Wn(){}function wl(n,r){return Zc(d(_0(r,1),3))}function gl(n,r){return Q5(r)+1|0}function kl(n){if(n.o5_1.l5_1!==n.q5_1)throw Nl("The backing map has been modified after this entry was obtained.")}function kd(n){return qe(8,n),n}function n9(){return kd(J1(s(V0)))}function qe(n,r){return V0.call(r,tl(n),null,new Int32Array(n),new Int32Array(wl(it,n)),2,0),r}function pl(n){return qe(n,J1(s(V0)))}function pd(n,r){return qe(n.o(),r),r.i4(n),r}function md(n){return pd(n,J1(s(V0)))}function bd(n,r,t){if(qe(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw m1(t1(a))}return t}function ml(n,r){return bd(n,r,J1(s(V0)))}function et(n){return n.e5_1.length}function m3(n){return n.h5_1.length}function Pe(n){n.l5_1=n.l5_1+1|0}function bl(n,r){yd(n,r)?El(n,!0):Ed(n,n.j5_1+r|0)}function yd(n,r){var t=et(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(et(n)/4|0)}function Ed(n,r){if(r<0)throw Rl("too many elements");if(r>et(n)){var t=I0.r5(et(n),r);n.e5_1=al(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:al(e,t),n.g5_1=oa(n.g5_1,t);var i=wl(it,t);i>m3(n)&&Bl(n,i)}}function yl(n){var r=n.f5_1;if(r!=null)return r;var t=tl(et(n));return n.f5_1=t,t}function Me(n,r){return r==null?0:d(R1(r),-1640531527)>>>n.k5_1|0}function El(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}Ie(n.e5_1,a,n.j5_1),e==null||Ie(e,a,n.j5_1),n.j5_1=a}function Bl(n,r){Pe(n),n.j5_1>n.m5_1&&El(n,!1),n.h5_1=new Int32Array(r),n.k5_1=gl(it,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!Bd(n,a))throw N0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function Bd(n,r){for(var t=Me(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=m3(n)-1|0)}}function r9(n,r){for(var t=Me(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(l1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=m3(n)-1|0)}}function Id(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&l1(U0(n.f5_1)[t],r))return t}return-1}function Il(n,r){n.l4();n:for(;;)for(var t=Me(n,r),a=t2(d(n.i5_1,2),m3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=et(n)){bl(n,1);continue n}var u=n.j5_1;n.j5_1=u+1|0;var l=u;return n.e5_1[l]=r,n.g5_1[l]=t,n.h5_1[t]=l+1|0,n.m5_1=n.m5_1+1|0,Pe(n),e>n.i5_1&&(n.i5_1=e),l}if(l1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){Bl(n,d(m3(n),2));continue n}var v=t;t=v-1|0,v===0&&(t=m3(n)-1|0)}}function Cd(n,r){el(n.e5_1,r);var t=n.f5_1;t==null||el(t,r),Ad(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,Pe(n)}function Ad(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=m3(n)-1|0);var u=n.h5_1[t];if(e=e+1|0,e>n.i5_1||u===0)return n.h5_1[a]=0,O;var l=Me(n,n.e5_1[u-1|0]);((l-t|0)&(m3(n)-1|0))>=e&&(n.h5_1[a]=u,n.g5_1[u-1|0]=a,a=t,e=0)}}function xd(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function qd(n,r){var t=Il(n,r.p1()),a=yl(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return l1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function Pd(n,r){if(r.m())return!1;bl(n,r.o());for(var t=r.j(),a=!1;t.k();)qd(n,t.l())&&(a=!0);return a}function Cl(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var it;function _B(){return it}function yn(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}s(yn).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},s(yn).k=function(){return this.x5_1<this.w5_1.j5_1},s(yn).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw N0(t1(n))}this.w5_1.l4(),Cd(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},s(yn).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw s9()};function t9(n){yn.call(this,n)}s(t9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function a9(n){yn.call(this,n)}s(a9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=U0(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function wa(n){yn.call(this,n)}s(wa).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new K6(this.w5_1,this.y5_1);return this.a6(),t},s(wa).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw Z2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:R1(t),e=a??0,i=U0(this.w5_1.f5_1)[this.y5_1],u=i==null?null:R1(i),l=e^(u??0);return this.a6(),l},s(wa).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw Z2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];l1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=U0(this.w5_1.f5_1)[this.y5_1];l1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function K6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}s(K6).p1=function(){return kl(this),this.o5_1.e5_1[this.p5_1]},s(K6).q1=function(){return kl(this),U0(this.o5_1.f5_1)[this.p5_1]},s(K6).equals=function(n){var r,t;return n!=null&&N(n,_3)?t=l1(n.p1(),this.p1()):t=!1,t?r=l1(n.q1(),this.q1()):r=!1,r},s(K6).hashCode=function(){var n=this.p1(),r=n==null?null:R1(n),t=r??0,a=this.q1(),e=a==null?null:R1(a);return t^(e??0)},s(K6).toString=function(){return Q2(this.p1())+"="+Q2(this.q1())};function V0(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=gl(it,m3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}s(V0).o=function(){return this.m5_1},s(V0).u6=function(){this.l4(),this.n5_1=!0},s(V0).s1=function(n){return Id(this,n)>=0},s(V0).t1=function(n){var r=r9(this,n);return r<0?null:U0(this.f5_1)[r]},s(V0).h4=function(n){return r9(this,n)>=0},s(V0).r2=function(n,r){var t=Il(this,n),a=yl(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},s(V0).i4=function(n){this.l4(),Pd(this,n.w1())},s(V0).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);Ie(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||Ie(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,Pe(this)},s(V0).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&N(n,r0)?t=xd(this,n):t=!1,r=t}return r},s(V0).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},s(V0).toString=function(){var n=_6(2+d(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},s(V0).l4=function(){if(this.n5_1)throw Hn()},s(V0).w4=function(n){var r=r9(this,n.p1());return r<0?!1:l1(U0(this.f5_1)[r],n.q1())},s(V0).v6=function(n){return this.w4(N(n,_3)?n:o1())},s(V0).k4=function(){return new t9(this)},s(V0).q4=function(){return new a9(this)},s(V0).t4=function(){return new wa(this)};function Al(){}function Md(n){return fl(n),l6.call(n),n}function M0(){return Md(J1(s(l6)))}function jd(n,r){return ol(n,r),l6.call(r),r}function en(n){return jd(n,J1(s(l6)))}function Rd(n,r){return _l(n,r),l6.call(r),r}function Sd(n){return Rd(n,J1(s(l6)))}s(l6).s2=function(){return this.f4_1.l4()};function l6(){}function Td(n){return hl(n),En.call(n),n}function s6(){return Td(J1(s(En)))}function Ld(n,r){return wd(n,r),En.call(r),r}function Fd(n){return Ld(n,J1(s(En)))}function Od(n,r,t){return cl(n,r,t),En.call(t),t}function Dd(n,r){return Od(n,1,r),r}function e9(n){return Dd(n,J1(s(En)))}function Nd(n,r){return xe(n,r),En.call(r),r}function zd(n){return Nd(n,J1(s(En)))}function xl(){i9=this;var n=this,r=pl(0);r.u6(),n.c7_1=zd(r)}var i9;function Gd(){return i9==null&&new xl,i9}s(En).y3=function(){return this.d5_1.u6(),this.o()>0?this:Gd().c7_1},s(En).s2=function(){return this.d5_1.l4()};function En(){}function Un(){}function b3(n){je.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}s(b3).m7=function(){return U0(this.l7_1)},s(b3).n7=function(n){for(var r=this,t=Ws(n)?null:n,a=Gg(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===tr())return O;t=i,a=null}catch(c){var u=c;t=null,a=u}e.q7();var l=U0(e.f7_1);if(l instanceof b3)r=l;else{if(a!=null){var v=a,f=Ks(v);l.r7(f)}else{var _=t,h=_;l.r7(h)}return O}}},s(b3).r7=function(n){return this.n7(n)};function ut(){}s(ut).m7=function(){var n="This continuation is already complete";throw N0(t1(n))},s(ut).n7=function(n){var r="This continuation is already complete";throw N0(t1(r))},s(ut).r7=function(n){return this.n7(n)},s(ut).toString=function(){return"This continuation is already complete"};var u9;function hB(){return u9}function je(){this.p7_1=null}s(je).q7=function(){var n=this.p7_1;n!=null&&n!==this&&U0(this.m7().s7(S9)).t7(n),this.p7_1=u9};function Wd(n,r,t){return new l9(t,n,r,t)}function cB(n,r,t){throw new m8("It is intrinsic method")}function l9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,b3.call(this,N(n,Bt)?n:o1())}s(l9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function Ud(n){return Bn(n),lt.call(n),n}function Hn(){var n=Ud(J1(s(lt)));return t0(n,Hn),n}function Hd(n,r){return f6(n,r),lt.call(r),r}function Re(n){var r=Hd(n,J1(s(lt)));return t0(r,Re),r}function lt(){t0(this,lt)}function ql(n){return Bn(n),v6.call(n),n}function Pl(){var n=ql(J1(s(v6)));return t0(n,Pl),n}function Ml(n,r){return f6(n,r),v6.call(r),r}function m1(n){var r=Ml(n,J1(s(v6)));return t0(r,m1),r}function v6(){t0(this,v6)}function Bn(n){return Sl(n),s4.call(n),n}function jl(){var n=Bn(J1(s(s4)));return t0(n,jl),n}function f6(n,r){return Se(n,r),s4.call(r),r}function Rl(n){var r=f6(n,J1(s(s4)));return t0(r,Rl),r}function s4(){t0(this,s4)}function Sl(n){return be(n),Kn.call(n),n}function Tl(){var n=Sl(J1(s(Kn)));return t0(n,Tl),n}function Se(n,r){return be(r,n),Kn.call(r),r}function Ll(n){var r=Se(n,J1(s(Kn)));return t0(r,Ll),r}function Kn(){t0(this,Kn)}function Kd(n){return Bn(n),st.call(n),n}function Z2(){var n=Kd(J1(s(st)));return t0(n,Z2),n}function Xd(n,r){return f6(n,r),st.call(r),r}function B2(n){var r=Xd(n,J1(s(st)));return t0(r,B2),r}function st(){t0(this,st)}function Jd(n){return Bn(n),vt.call(n),n}function Fl(){var n=Jd(J1(s(vt)));return t0(n,Fl),n}function $d(n,r){return f6(n,r),vt.call(r),r}function In(n){var r=$d(n,J1(s(vt)));return t0(r,In),r}function vt(){t0(this,vt)}function Yd(n){return Bn(n),X6.call(n),n}function Ol(){var n=Yd(J1(s(X6)));return t0(n,Ol),n}function Dl(n,r){return f6(n,r),X6.call(r),r}function N0(n){var r=Dl(n,J1(s(X6)));return t0(r,N0),r}function X6(){t0(this,X6)}function Qd(n){return Bn(n),ft.call(n),n}function s9(){var n=Qd(J1(s(ft)));return t0(n,s9),n}function Zd(n,r){return f6(n,r),ft.call(r),r}function Nl(n){var r=Zd(n,J1(s(ft)));return t0(r,Nl),r}function ft(){t0(this,ft)}function Vd(n){return Bn(n),ot.call(n),n}function zl(){var n=Vd(J1(s(ot)));return t0(n,zl),n}function nw(n,r){return f6(n,r),ot.call(r),r}function v9(n){var r=nw(n,J1(s(ot)));return t0(r,v9),r}function ot(){t0(this,ot)}function rw(n){return ql(n),_t.call(n),n}function Gl(){var n=rw(J1(s(_t)));return t0(n,Gl),n}function tw(n,r){return Ml(n,r),_t.call(r),r}function Wl(n){var r=tw(n,J1(s(_t)));return t0(r,Wl),r}function _t(){t0(this,_t)}function aw(n){return be(n),ht.call(n),n}function Ul(){var n=aw(J1(s(ht)));return t0(n,Ul),n}function ew(n,r){return be(r,n),ht.call(r),r}function ht(){t0(this,ht)}function iw(n){return Bn(n),Te.call(n),n}function f9(){var n=iw(J1(s(Te)));return t0(n,f9),n}function Te(){t0(this,Te)}function uw(n){return Bn(n),Le.call(n),n}function o9(){var n=uw(J1(s(Le)));return t0(n,o9),n}function Le(){t0(this,Le)}function lw(n){return Bn(n),Fe.call(n),n}function _9(){var n=lw(J1(s(Fe)));return t0(n,_9),n}function Fe(){t0(this,Fe)}function h9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var u=e,l=e;e=l+1|0,i[u]=n[l]}return r}function sw(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function Oe(n){return new Pa(n)}function x0(n){var r;if(U6(n))throw m1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=N1(Math.round(n)),r}function Hl(n){return n<0?-n|0:n}function vw(n){var r;if(U6(n))throw m1("Cannot round NaN value.");return n>q4(new r1(-1,2147483647))?r=new r1(-1,2147483647):n<q4(new r1(0,-2147483648))?r=new r1(0,-2147483648):r=me(Math.round(n)),r}function De(n,r,t){o6.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}s(De).l8=function(){return this.i8_1},s(De).m8=function(){return this.j8_1};function o6(){}s(o6).equals=function(n){var r;return n instanceof Kl?r=!1:n instanceof o6?r=l1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},s(o6).hashCode=function(){var n=this.m8(),r=n==null?null:a2(n);return r??0},s(o6).toString=function(){return"class "+this.m8()};function Kl(){}function ga(){}function Xl(n){n.lastIndex=0}function fw(n){return ka.call(n,null),n}function Jl(){var n=fw(J1(s(ka)));return t0(n,Jl),n}function ka(n){Se(n,this),t0(this,ka)}function ow(n,r){return $l(r),r}function _6(n){return ow(n,J1(s(J2)))}function $l(n){return J2.call(n,""),n}function I2(){return $l(J1(s(J2)))}function J2(n){this.q6_1=n}s(J2).a=function(){return this.q6_1.length},s(J2).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(I1(r)-1|0))t=O2(r,n);else throw In("index: "+n+", length: "+this.a()+"}");return t},s(J2).c=function(n,r){return v4(this.q6_1,n,r)},s(J2).t6=function(n){return this.q6_1=this.q6_1+H2(n),this},s(J2).e=function(n){return this.q6_1=this.q6_1+Q2(n),this},s(J2).n8=function(n,r,t){return this.o8(n??"null",r,t)},s(J2).r6=function(n){return this.q6_1=this.q6_1+Q2(n),this},s(J2).p8=function(n){return this.q6_1=this.q6_1+n,this},s(J2).q8=function(n){return this.s6(n.toString())},s(J2).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},s(J2).toString=function(){return this.q6_1},s(J2).r8=function(){return this.q6_1="",this},s(J2).o8=function(n,r,t){var a=t1(n);return I0.s8(r,t,a.length),this.q6_1=this.q6_1+v4(a,r,t),this};function Ne(n){var r=H2(n).toUpperCase();return r.length>1?n:C1(r,0)}function _w(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:b2(n,128)<0?!1:Hu(n)||$c(n)}function ze(n){return Qc(n)}function Yl(n){return 48<=n&&n<=57?!0:b2(n,128)<0?!1:Hu(n)}function hw(n,r){return pe(n,pa(r))}function pa(n){if(!(2<=n&&n<=36))throw m1("radix "+n+" was not in valid range 2..36");return n}function Ql(n){var r=+n,t;return U6(r)&&!ns(n)||r===0&&w8(n)?t=null:t=r,t}function Zl(n){var r=H0(n),t;return r==null?c8(n):t=r,t}function ct(n){var r=+n;return(U6(r)&&!ns(n)||r===0&&w8(n))&&c8(n),r}function J6(n,r){return n.toString(pa(r))}function Ge(n,r){var t=h8(n,r),a;return t==null?c8(n):a=t,a}function Vl(n){var r=Bg(n),t;return r==null?c8(n):t=r,t}function ns(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function c9(n,r){var t=b2(n,48)>=0&&b2(n,57)<=0?a6(n,48):b2(n,65)>=0&&b2(n,90)<=0?a6(n,65)+10|0:b2(n,97)>=0&&b2(n,122)<=0?a6(n,97)+10|0:b2(n,128)<0?-1:b2(n,65313)>=0&&b2(n,65338)<=0?a6(n,65313)+10|0:b2(n,65345)>=0&&b2(n,65370)<=0?a6(n,65345)+10|0:Ku(n);return t>=r?-1:t}function cw(n,r,t){return un.call(t,n,_a(r)),t}function h6(n,r){return cw(n,r,J1(s(un)))}function dw(n,r){return un.call(r,n,An()),r}function U4(n){return dw(n,J1(s(un)))}function We(){d9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}s(We).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},s(We).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var d9;function Ue(){return d9==null&&new We,d9}function ww(n){return function(r){return mw(r,n)}}function un(n,r){Ue(),this.y8_1=n,this.z8_1=t6(r),this.a9_1=new RegExp(n,pw(r,"gu")),this.b9_1=null,this.c9_1=null}s(un).d9=function(n){Xl(this.a9_1);var r=this.a9_1.exec(t1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===I1(n)},s(un).e9=function(n){return Xl(this.a9_1),this.a9_1.test(t1(n))},s(un).f9=function(n,r){if(r<0||r>I1(n))throw In("Start index out of bounds: "+r+", input length: "+I1(n));return as(this.a9_1,t1(n),r,this.a9_1)},s(un).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},s(un).h9=function(n,r){if(!$n(r,92)&&!$n(r,36)){var t=t1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,ww(r))},s(un).i9=function(n,r){var t=this.g9(n);if(t==null)return t1(n);var a=0,e=I1(n),i=_6(e);do{var u=U0(t);i.n8(n,a,u.j9().n9()),i.e(r(u)),a=u.j9().o9()+1|0,t=u.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},s(un).toString=function(){return this.a9_1.toString()};var rs;function gw(){if(rs)return O;rs=!0,ts=new w9("IGNORE_CASE",0,"i"),kw=new w9("MULTILINE",1,"m")}var ts,kw;function w9(n,r,t){$1.call(this,n,r),this.r9_1=t}function $6(n){this.s9_1=n}s($6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},s($6).hashCode=function(){return a2(this.s9_1)},s($6).equals=function(n){return this===n?!0:!(!(n instanceof $6)||this.s9_1!==n.s9_1)};function pw(n,r){return m2(n,"",r,o,o,o,Bw)}function as(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=w3(e.index,n.lastIndex-1|0);return new Y6(i,e,a,r)}function mw(n,r){for(var t=0,a=I2();t<r.length;){var e=t;t=e+1|0;var i=C1(r,e);if(i===92){if(t===r.length)throw m1("The Char to be escaped is missing");var u=t;t=u+1|0,a.t6(C1(r,u))}else if(i===36){if(t===r.length)throw m1("Capturing group index is missing");if(C1(r,t)===123){t=t+1|0;var l=bw(r,t);if(t===l)throw m1("Named capturing group reference should have a non-empty name");if(l===r.length||C1(r,l)!==125)throw m1("Named capturing group reference is missing trailing '}'");var v=v4(r,t,l),f=yw(n.t9(),v),_=f==null?null:f.s9_1;a.s6(_??""),t=l+1|0}else{var h=C1(r,t);if(!(48<=h&&h<=57))throw m1("Invalid capturing group reference");var c=n.t9(),w=Ew(r,t,c.o()),g=Zl(v4(r,t,w));if(g>=c.o())throw In("Group with index "+g+" does not exist");var k=c.n(g),p=k==null?null:k.s9_1;a.s6(p??""),t=w}}else a.t6(i)}return a.toString()}function bw(n,r){var t=r;n:for(;t<n.length;){if(C1(n,t)===125)break n;t=t+1|0}return t}function yw(n,r){var t=N(n,K9)?n:null,a;if(t==null)throw Re("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function Ew(n,r,t){var a=r+1|0,e=a6(C1(n,r),48);n:for(;;){var i;if(a<n.length){var u=C1(n,a);i=48<=u?u<=57:!1}else i=!1;if(!i)break n;var l=d(e,10)+a6(C1(n,a),48)|0;if(0<=l&&l<t)e=l,a=a+1|0;else break n}return a}function Bw(n){return n.r9_1}function Iw(n){return function(r){return n.n(r)}}function Cw(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function Aw(n,r){if(r<Qn(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function dt(n,r){this.v9_1=n,this.w9_1=r,f4.call(this)}s(dt).o=function(){return this.v9_1.length},s(dt).j=function(){var n=uu(ws(this));return lu(n,Iw(this)).j()},s(dt).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new $6(r),t},s(dt).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw m1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!Cw(this.w9_1,a,n))throw m1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new $6(e!=null&&typeof e=="string"?e:o1()),i};function He(n){this.ea_1=n,p4.call(this)}s(He).o=function(){return this.ea_1.length},s(He).n=function(n){var r=this.ea_1[n];return r??""};function Y6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new dt(r,this),this.z9_1=null}s(Y6).j9=function(){return this.x9_1},s(Y6).q1=function(){var n=this.ba_1[0];return U0(n)},s(Y6).t9=function(){return this.y9_1},s(Y6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new He(this.ba_1)}return U0(this.z9_1)},s(Y6).l=function(){return as(this.ca_1,this.da_1,this.aa_1.m()?Aw(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function c6(){return gw(),ts}var xw;function v4(n,r,t){return ma(),n.substring(r,t)}function Ke(n,r){return ma(),n.substring(r)}function qw(n,r,t){if(t=t===o?!1:t,ma(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var u=0;if(u<i)do{var l=u;u=u+1|0;var v=C1(n,l),f=C1(r,l);if(v!==f&&(v=Ne(v),f=Ne(f),v!==f)){var _=v,h=H2(_).toLowerCase();v=C1(h,0);var c=f,w=H2(c).toLowerCase();if(f=C1(w,0),v!==f)return b2(v,f)}}while(u<i);return a-e|0}else return g4(n,r)}function wt(n){return ma(),Rw(n,0,n.length,!1)}function Q6(n){this.ga_1=n}s(Q6).ha=function(n,r){return this.ga_1(n,r)},s(Q6).compare=function(n,r){return this.ha(n,r)},s(Q6).h2=function(){return this.ga_1},s(Q6).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Q6).hashCode=function(){return R1(this.h2())};function Pw(n,r){return ma(),qw(n,r,!0)}var es;function ma(){if(!es){es=!0;var n=Pw;xw=new Q6(n)}}function Xe(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ue().w8(r),a?"gui":"gu"),i=Ue().x8(t);return n.replace(e,i)}function Xn(n,r,t){return t=t===o?!1:t,t?ya(n,0,r,0,r.length,t):n.startsWith(r,0)}function ba(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var u=C1(n,i),l=C1(r,i);if(!_8(u,l,t))return!1}while(a<e);return!0}function Mw(n,r,t,a){return a=a===o?!1:a,a?ya(n,t,r,0,r.length,a):n.startsWith(r,t)}function g9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ue().w8(H2(r)),a?"gui":"gu"),i=H2(t);return n.replace(e,i)}function jw(n,r,t){return t=t===o?!1:t,t?ya(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function ya(n,r,t,a,e,i){return i=i===o?!1:i,qa(n,r,t,a,e,i)}function k9(){return Je(),is}var is;function Rw(n,r,t,a){if(Je(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw m1(t1(e))}for(var i=new Int8Array(d(t-r|0,3)),u=0,l=r;l<t;){var v=l;l=v+1|0;var f=C1(n,v),_=j2(f);if(_<128){var h=u;u=h+1|0,i[h]=u4(_)}else if(_<2048){var c=u;u=c+1|0,i[c]=u4(_>>6|192);var w=u;u=w+1|0,i[w]=u4(_&63|128)}else if(_<55296||_>=57344){var g=u;u=g+1|0,i[g]=u4(_>>12|224);var k=u;u=k+1|0,i[k]=u4(_>>6&63|128);var p=u;u=p+1|0,i[p]=u4(_&63|128)}else{var m=Sw(n,_,l,t,a);if(m<=0){var b=u;u=b+1|0,i[b]=k9()[0];var y=u;u=y+1|0,i[y]=k9()[1];var I=u;u=I+1|0,i[I]=k9()[2]}else{var B=u;u=B+1|0,i[B]=u4(m>>18|240);var C=u;u=C+1|0,i[C]=u4(m>>12&63|128);var A=u;u=A+1|0,i[A]=u4(m>>6&63|128);var q=u;u=q+1|0,i[q]=u4(m&63|128),l=l+1|0}}}return i.length===u?i:G7(i,u)}function Sw(n,r,t,a,e){if(Je(),!(55296<=r&&r<=56319)||t>=a)return us(0,t,e);var i=C1(n,t),u=j2(i);return 56320<=u&&u<=57343?65536+((r&1023)<<10)|0|u&1023:us(0,t,e)}function us(n,r,t){if(Je(),t)throw new ka("Malformed sequence starting at "+(r-1|0));return-n|0}var ls;function Je(){ls||(ls=!0,is=new Int8Array([-17,-65,-67]))}function Tw(n){return function(r){return r===n?"(this Collection)":Q2(r)}}function f4(){}s(f4).r=function(n){var r;n:{var t;if(N(this,W1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(l1(e,n)){r=!0;break n}}r=!1}return r},s(f4).m1=function(n){var r;n:{var t;if(N(n,W1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},s(f4).m=function(){return this.o()===0},s(f4).toString=function(){return m2(this,", ","[","]",o,o,Tw(this))},s(f4).toArray=function(){return Vu(this)};function ss(n){return n.ia_1=3,n.ka(),n.ia_1===1}function Z6(){this.ia_1=0,this.ja_1=null}s(Z6).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=ss(this);break;default:throw m1("hasNext called when the iterator is in the FAILED state.")}return n},s(Z6).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!ss(this))throw Z2();return this.ia_1=0,this.ja_1},s(Z6).la=function(n){this.ja_1=n,this.ia_1=1},s(Z6).ma=function(){this.ia_1=2};function gt(n,r,t){p4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,I0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}s(gt).n=function(n){return I0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},s(gt).o=function(){return this.pa_1},s(gt).o1=function(n,r){return I0.j2(n,r,this.pa_1),new gt(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function kt(n){this.ra_1=n,this.qa_1=0}s(kt).k=function(){return this.qa_1<this.ra_1.o()},s(kt).l=function(){if(!this.k())throw Z2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function vs(n,r){this.ua_1=n,kt.call(this,n),I0.d3(r,this.ua_1.o()),this.qa_1=r}function y3(){this.i2_1=2147483639}s(y3).j3=function(n,r){if(n<0||n>=r)throw In("index: "+n+", size: "+r)},s(y3).d3=function(n,r){if(n<0||n>r)throw In("index: "+n+", size: "+r)},s(y3).j2=function(n,r,t){if(n<0||r>t)throw In("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw m1("fromIndex: "+n+" > toIndex: "+r)},s(y3).s8=function(n,r,t){if(n<0||r>t)throw In("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw m1("startIndex: "+n+" > endIndex: "+r)},s(y3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},s(y3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=d(31,r),i=a==null?null:R1(a);r=e+(i??0)|0}return r},s(y3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!l1(e,i))return!1}return!0};var I0;function dB(){return I0}function p4(){f4.call(this)}s(p4).j=function(){return new kt(this)},s(p4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(l1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},s(p4).q=function(n){return new vs(this,n)},s(p4).o1=function(n,r){return new gt(this,n,r)},s(p4).equals=function(n){return n===this?!0:n!=null&&N(n,$0)?I0.k3(this,n):!1},s(p4).hashCode=function(){return I0.l3(this)};function $e(n){this.va_1=n}s($e).k=function(){return this.va_1.k()},s($e).l=function(){return this.va_1.l().p1()};function Ye(n){this.wa_1=n}s(Ye).k=function(){return this.wa_1.k()},s(Ye).l=function(){return this.wa_1.l().q1()};function Lw(n,r){return fs(n,r.p1())+"="+fs(n,r.q1())}function fs(n,r){return r===n?"(this Map)":Q2(r)}function os(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(l1(i.p1(),r)){a=i;break n}}a=null}return a}function _s(){}var hs;function wB(){return hs}function pt(n){this.xa_1=n,V6.call(this)}s(pt).h4=function(n){return this.xa_1.r1(n)},s(pt).r=function(n){return this.h4(n)},s(pt).j=function(){var n=this.xa_1.w1().j();return new $e(n)},s(pt).o=function(){return this.xa_1.o()};function Fw(n){return function(r){return Lw(n,r)}}function mt(n){this.ya_1=n,f4.call(this)}s(mt).n4=function(n){return this.ya_1.s1(n)},s(mt).r=function(n){return this.n4(n)},s(mt).j=function(){var n=this.ya_1.w1().j();return new Ye(n)},s(mt).o=function(){return this.ya_1.o()};function P4(){this.s3_1=null,this.t3_1=null}s(P4).r1=function(n){return os(this,n)!=null},s(P4).s1=function(n){var r=this.w1(),t;n:{var a;if(N(r,W1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(l1(i.q1(),n)){t=!0;break n}}t=!1}return t},s(P4).u3=function(n){if(!(n!=null&&N(n,_3)))return!1;var r=n.p1(),t=n.q1(),a=(N(this,r0)?this:o1()).t1(r);if(!l1(t,a))return!1;var e;return a==null?e=!(N(this,r0)?this:o1()).r1(r):e=!1,!e},s(P4).equals=function(n){if(n===this)return!0;if(!(n!=null&&N(n,r0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(N(r,W1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},s(P4).t1=function(n){var r=os(this,n);return r==null?null:r.q1()},s(P4).hashCode=function(){return R1(this.w1())},s(P4).m=function(){return this.o()===0},s(P4).o=function(){return this.w1().o()},s(P4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new pt(this)}return U0(this.s3_1)},s(P4).toString=function(){var n=this.w1();return m2(n,", ","{","}",o,o,Fw(this))},s(P4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new mt(this)}return U0(this.t3_1)};function Qe(){}s(Qe).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:R1(a);r=e+(i??0)|0}return r},s(Qe).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var bt;function gB(){return bt}function V6(){f4.call(this)}s(V6).equals=function(n){return n===this?!0:n!=null&&N(n,kn)?bt.v3(this,n):!1},s(V6).hashCode=function(){return bt.w3(this)};function Ow(n){return k4.call(n),d2.call(n),n.bb_1=y9().db_1,n}function p9(){return Ow(J1(s(d2)))}function Ze(n,r){if(r<0)throw N0("Deque is too big.");if(r<=n.bb_1.length)return O;if(n.bb_1===y9().db_1){var t=n,a=_0(r,10);return t.bb_1=Array(a),O}var e=I0.r5(n.bb_1.length,r);Dw(n,e)}function Dw(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;i2(a,t,0,e,i);var u=n.bb_1,l=n.bb_1.length-n.ab_1|0,v=n.ab_1;i2(u,t,l,0,v),n.ab_1=0,n.bb_1=t}function ln(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function cs(n,r){return r===de(n.bb_1)?0:r+1|0}function m9(n,r){return r===0?de(n.bb_1):r-1|0}function Nw(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var u=e;if(e=e+1|0,!a.k())break n;n.bb_1[u]=a.l()}while(e<i);var l=0,v=n.ab_1;if(l<v)n:do{var f=l;if(l=l+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(l<v);n.cb_1=n.cb_1+t.o()|0}function zw(n,r,t){r<t?at(n.bb_1,null,r,t):(at(n.bb_1,null,r,n.bb_1.length),at(n.bb_1,null,0,t))}function d6(n){n.x2_1=n.x2_1+1|0}function ds(){b9=this;var n=this;n.db_1=[],this.eb_1=10}var b9;function y9(){return b9==null&&new ds,b9}s(d2).o=function(){return this.cb_1},s(d2).m=function(){return this.cb_1===0},s(d2).fb=function(n){d6(this),Ze(this,this.cb_1+1|0),this.ab_1=m9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},s(d2).gb=function(n){d6(this),Ze(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[ln(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},s(d2).hb=function(){if(this.m())throw B2("ArrayDeque is empty.");d6(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=cs(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},s(d2).ib=function(){if(this.m())throw B2("ArrayDeque is empty.");d6(this);var n=w6(this),r=ln(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},s(d2).jb=function(){return this.m()?null:this.ib()},s(d2).i=function(n){return this.gb(n),!0},s(d2).i3=function(n,r){if(I0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),O;if(n===0)return this.fb(r),O;d6(this),Ze(this,this.cb_1+1|0);var t=ln(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=m9(this,t),e=m9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,u=this.bb_1,l=this.ab_1,v=this.ab_1+1|0,f=a+1|0;i2(i,u,l,v,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,w=this.ab_1,g=this.bb_1.length;i2(_,h,c,w,g),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;i2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var b=this.cb_1,y=ln(this,this.ab_1+b|0);if(t<y){var I=this.bb_1,B=this.bb_1,C=t+1|0;i2(I,B,C,t,y)}else{var A=this.bb_1,q=this.bb_1;i2(A,q,1,0,y),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var x=this.bb_1,j=this.bb_1,S=t+1|0,L=this.bb_1.length-1|0;i2(x,j,S,t,L)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},s(d2).p=function(n){if(n.m())return!1;d6(this),Ze(this,this.cb_1+n.o()|0);var r=this.cb_1,t=ln(this,this.ab_1+r|0);return Nw(this,t,n),!0},s(d2).n=function(n){I0.j3(n,this.cb_1);var r=ln(this,this.ab_1+n|0);return this.bb_1[r]},s(d2).k2=function(n,r){I0.j3(n,this.cb_1);var t=ln(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},s(d2).r=function(n){return this.n1(n)!==-1},s(d2).n1=function(n){var r=this.cb_1,t=ln(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,l1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var u=this.ab_1,l=this.bb_1.length;if(u<l)do{var v=u;if(u=u+1|0,l1(n,this.bb_1[v]))return v-this.ab_1|0}while(u<l);var f=0;if(f<t)do{var _=f;if(f=f+1|0,l1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},s(d2).y2=function(n){if(I0.j3(n,this.cb_1),n===w6(this))return this.ib();if(n===0)return this.hb();d6(this);var r=ln(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,u=this.ab_1;i2(a,e,i,u,r)}else{var l=this.bb_1,v=this.bb_1;i2(l,v,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,w=this.bb_1.length-1|0;i2(f,_,h,c,w)}this.bb_1[this.ab_1]=null,this.ab_1=cs(this,this.ab_1)}else{var g=w6(this),k=ln(this,this.ab_1+g|0);if(r<=k){var p=this.bb_1,m=this.bb_1,b=r+1|0,y=k+1|0;i2(p,m,r,b,y)}else{var I=this.bb_1,B=this.bb_1,C=r+1|0,A=this.bb_1.length;i2(I,B,r,C,A),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var q=this.bb_1,x=this.bb_1,j=k+1|0;i2(q,x,0,1,j)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},s(d2).z3=function(){if(!this.m()){d6(this);var n=this.cb_1,r=ln(this,this.ab_1+n|0);zw(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},s(d2).kb=function(n){var r=n.length>=this.cb_1?n:rd(n,this.cb_1),t=tt(r)?r:o1(),a=this.cb_1,e=ln(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,u=this.ab_1;i2(i,t,0,u,e)}else if(!this.m()){var l=this.bb_1,v=this.ab_1,f=this.bb_1.length;i2(l,t,0,v,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;i2(_,t,h,0,e)}var c=Zu(this.cb_1,t);return tt(c)?c:o1()},s(d2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},s(d2).toArray=function(){return this.a4()};function d2(){y9(),this.ab_1=0,this.cb_1=0}function w6(n){return n.o()-1|0}function Gw(){throw v9("Index overflow has happened.")}function Ww(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function f0(n){return n.length>0?W6(n):d0()}function d0(){return gs()}function ws(n){return w3(0,n.o()-1|0)}function Ve(){}s(Ve).k=function(){return!1},s(Ve).l=function(){throw Z2()};var yt;function kB(){return yt}function E9(n){switch(n.o()){case 0:return d0();case 1:return X2(n.n(0));default:return n}}function m4(){B9=this,this.lb_1=new r1(-1478467534,-1720727600)}s(m4).equals=function(n){var r;return n!=null&&N(n,$0)?r=n.m():r=!1,r},s(m4).hashCode=function(){return 1},s(m4).toString=function(){return"[]"},s(m4).o=function(){return 0},s(m4).m=function(){return!0},s(m4).mb=function(n){return!1},s(m4).r=function(n){return!1;var r},s(m4).n=function(n){throw In("Empty list doesn't contain element at index "+n+".")},s(m4).nb=function(n){return-1},s(m4).n1=function(n){return-1;var r},s(m4).j=function(){return yt},s(m4).q=function(n){if(n!==0)throw In("Index: "+n);return yt},s(m4).o1=function(n,r){if(n===0&&r===0)return this;throw In("fromIndex: "+n+", toIndex: "+r)};var B9;function gs(){return B9==null&&new m4,B9}function Uw(){throw v9("Count overflow has happened.")}function g6(n,r){this.ob_1=n,this.pb_1=r}s(g6).qb=function(){return this.ob_1},s(g6).rb=function(){return this.pb_1},s(g6).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+Q2(this.pb_1)+")"},s(g6).hashCode=function(){var n=this.ob_1;return n=d(n,31)+(this.pb_1==null?0:R1(this.pb_1))|0,n},s(g6).equals=function(n){return this===n?!0:!(!(n instanceof g6)||this.ob_1!==n.ob_1||!l1(this.pb_1,n.pb_1))};function O1(n,r){var t;return N(n,W1)?t=n.o():t=r,t}function I9(n){this.sb_1=n}s(I9).j=function(){return new n8(this.sb_1())};function n8(n){this.tb_1=n,this.ub_1=0}s(n8).k=function(){return this.tb_1.k()},s(n8).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new g6(R0(n),this.tb_1.l())};function Hw(n,r){if(N(n,ks))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw B2("Key "+Q2(r)+" is missing in the map.");t=a;break n}return t}function ks(){}function ps(n){if(N(n,W1)){var r;switch(n.o()){case 0:r=Ba();break;case 1:var t;N(n,$0)?t=n.n(0):t=n.j().l(),r=ed(t);break;default:r=bs(n,en(n.o()));break}return r}return Kw(bs(n,M0()))}function Ea(n){return n.length>0?Xw(n,en(n.length)):Ba()}function ms(n,r){var t=Sd(n);return t.i4(r),t}function Cn(n,r){return Hw(n,r)}function Ba(){var n=Jw();return N(n,r0)?n:o1()}function bs(n,r){return $w(r,n),r}function Kw(n){var r;switch(n.o()){case 0:r=Ba();break;case 1:r=n;break;default:r=n;break}return r}function Xw(n,r){return ys(r,n),r}function M4(){C9=this,this.wb_1=new r1(-888910638,1920087921)}s(M4).equals=function(n){var r;return n!=null&&N(n,r0)?r=n.m():r=!1,r},s(M4).hashCode=function(){return 0},s(M4).toString=function(){return"{}"},s(M4).o=function(){return 0},s(M4).m=function(){return!0},s(M4).xb=function(n){return!1},s(M4).r1=function(n){return this.xb(n)},s(M4).yb=function(n){return null},s(M4).t1=function(n){return this.yb(n)},s(M4).w1=function(){return P9()},s(M4).u1=function(){return P9()},s(M4).v1=function(){return gs()};var C9;function Jw(){return C9==null&&new M4,C9}function $w(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function ys(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),u=e.rb();n.r2(i,u)}}function Yw(n){var r=dd(n.length);return ys(r,n),r}function Qw(n,r){return Zw(n,r,!0)}function Zw(n,r,t){if(!N(n,Un))return Vw(N(n,pn)?n:o1(),r,t);var a=0,e=0,i=w6(n);if(e<=i)n:do{var u=e;e=e+1|0;var l=n.n(u);if(r(l)===t)continue n;a!==u&&n.k2(a,l),a=a+1|0}while(u!==i);if(a<n.o()){var v=w6(n),f=a;if(f<=v)do{var _=v;v=v+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function Vw(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function H4(n,r){if(N(r,W1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.i(e)&&(t=!0)}return t}function ng(n){var r;return N(n,W1)?r=n:r=Dn(n),r}function r8(){}s(r8).l=function(){return this.bc()};function E3(){}function t8(){}function rg(n){var r=new B3;return r.gc_1=Wd(n,r,r),r}function tg(n){if(n.k())return n.l();throw Z2()}function Es(n){switch(n.dc_1){case 4:return Z2();case 5:return N0("Iterator has failed.");default:return N0("Unexpected state of the iterator: "+n.dc_1)}}function B3(){t8.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}s(B3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(U0(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw Es(this)}this.dc_1=5;var n=U0(this.gc_1);this.gc_1=null;var r=O;n.r7(r)}},s(B3).l=function(){switch(this.dc_1){case 0:case 1:return tg(this);case 2:return this.dc_1=1,U0(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw Es(this)}},s(B3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,tr()},s(B3).hc=function(n){Wg(n),this.dc_1=4},s(B3).r7=function(n){return this.hc(n)},s(B3).m7=function(){return cg()};function a8(n){this.jc_1=n,this.ic_1=n.kc_1.j()}s(a8).l=function(){return this.jc_1.lc_1(this.ic_1.l())},s(a8).k=function(){return this.ic_1.k()};function e8(n,r){this.kc_1=n,this.lc_1=r}s(e8).j=function(){return new a8(this)};function Bs(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,O}n.nc_1=0}function i8(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}s(i8).l=function(){if(this.nc_1===-1&&Bs(this),this.nc_1===0)throw Z2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},s(i8).k=function(){return this.nc_1===-1&&Bs(this),this.nc_1===1};function u8(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}s(u8).j=function(){return new i8(this)};function A9(){}function Is(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function l8(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}s(l8).l=function(){return Is(this),this.tc_1.l()},s(l8).k=function(){return Is(this),this.tc_1.k()};function Et(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw m1(t1(t))}}s(Et).y=function(n){var r=this.wc_1+n|0;return r<0?new Et(this,n):new Et(this.vc_1,r)},s(Et).j=function(){return new l8(this)};function An(){return P9()}function x9(n){return bh(n)}function sn(){q9=this,this.xc_1=new r1(1993859828,793161749)}s(sn).equals=function(n){var r;return n!=null&&N(n,kn)?r=n.m():r=!1,r},s(sn).hashCode=function(){return 0},s(sn).toString=function(){return"[]"},s(sn).o=function(){return 0},s(sn).m=function(){return!0},s(sn).mb=function(n){return!1},s(sn).r=function(n){return!1;var r},s(sn).yc=function(n){return n.m()},s(sn).m1=function(n){return this.yc(n)},s(sn).j=function(){return yt};var q9;function P9(){return q9==null&&new sn,q9}function ag(n){switch(n.o()){case 0:return An();case 1:return _a(n.j().l());default:return n}}function eg(n){return tu(n,dl(n.length))}function ig(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw m1(t1(t))}}function ug(n,r,t,a,e){return n.k()?rg(vg(r,t,n,e,a,null)):yt}function lg(n,r){var t=Array(n);return j4.call(r,t,0),r}function sg(n){return lg(n,J1(s(j4)))}function M9(n){this.dd_1=n,Z6.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}s(M9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function j4(n,r){if(p4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw m1(t1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw m1(t1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}s(j4).o=function(){return this.hd_1},s(j4).n=function(n){I0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},s(j4).id=function(){return this.hd_1===this.fd_1},s(j4).j=function(){return new M9(this)},s(j4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=z7(n,t)}else r=tt(n)?n:o1();for(var a=r,e=this.hd_1,i=0,u=this.gd_1;i<e&&u<this.fd_1;)a[i]=this.ed_1[u],i=i+1|0,u=u+1|0;for(u=0;i<e;)a[i]=this.ed_1[u],i=i+1|0,u=u+1|0;var l=Zu(e,a);return tt(l)?l:o1()},s(j4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},s(j4).toArray=function(){return this.a4()},s(j4).jd=function(n){var r=t2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=z7(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new j4(i,this.hd_1)},s(j4).kd=function(n){if(this.id())throw N0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},s(j4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw m1(t1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw m1(t1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(at(this.ed_1,null,a,this.fd_1),at(this.ed_1,null,0,e)):at(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function nr(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,b3.call(this,i)}s(nr).he=function(n,r){var t=this.ie(n,r);return t.i7_1=O,t.j7_1=null,t.o7()},s(nr).f8=function(n,r){return this.he(n instanceof t8?n:o1(),r)},s(nr).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=t2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=S1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=sg(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:Ce(this.fe_1),this),n===tr())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:Ce(this.fe_1),this),n===tr())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===tr())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.i(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===tr())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=S1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===tr())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return O;case 21:throw this.j7_1}}catch(l){var u=l;if(this.h7_1===21)throw u;this.g7_1=this.h7_1,this.j7_1=u}while(!0)},s(nr).ie=function(n,r){var t=new nr(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function vg(n,r,t,a,e,i){var u=new nr(n,r,t,a,e,i);return va(function(l,v){return u.he(l,v)},1)}function Ia(n){if(!(n.length>0)){var r="Failed requirement.";throw m1(t1(r))}var t=_g(n);return new rr(t)}function C0(n,r){return n==null?r==null?0:-1:r==null?1:g4(n!=null&&fa(n)?n:o1(),r)}function fg(){var n=j9;return N(n,K1)?n:o1()}function og(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var u=i(n),l=i(r),v=C0(u,l);if(v!==0)return v}return 0}function s8(){}s(s8).je=function(n,r){return g4(r,n)},s(s8).compare=function(n,r){var t=n!=null&&fa(n)?n:o1();return this.je(t,r!=null&&fa(r)?r:o1())};var j9;function pB(){return j9}function v8(){}s(v8).je=function(n,r){return g4(n,r)},s(v8).compare=function(n,r){var t=n!=null&&fa(n)?n:o1();return this.je(t,r!=null&&fa(r)?r:o1())};var R9;function mB(){return R9}function Cs(){var n=R9;return N(n,K1)?n:o1()}function rr(n){this.ke_1=n}s(rr).ha=function(n,r){return this.ke_1(n,r)},s(rr).compare=function(n,r){return this.ha(n,r)},s(rr).h2=function(){return this.ke_1},s(rr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(rr).hashCode=function(){return R1(this.h2())};function _g(n){return function(r,t){return og(r,t,n)}}function Bt(){}function As(){}var S9;function bB(){return S9}function hg(){}function Ca(){T9=this,this.le_1=new r1(0,0)}s(Ca).s7=function(n){return null},s(Ca).hashCode=function(){return 0},s(Ca).toString=function(){return"EmptyCoroutineContext"};var T9;function cg(){return T9==null&&new Ca,T9}function tr(){return kg()}var xs;function dg(){if(xs)return O;xs=!0,qs=new f8("COROUTINE_SUSPENDED",0),wg=new f8("UNDECIDED",1),gg=new f8("RESUMED",2)}var qs,wg,gg;function f8(n,r){$1.call(this,n,r)}function kg(){return dg(),qs}function k6(n){p4.call(this),this.me_1=n}s(k6).o=function(){return this.me_1.length},s(k6).n=function(n){return I0.j3(n,this.me_1.length),this.me_1[n]},s(k6).ne=function(n){if(n===null)return!1;var r=eu(this.me_1,n.y1_1);return r===n},s(k6).r=function(n){return n instanceof $1?this.ne(n instanceof $1?n:o1()):!1},s(k6).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=eu(this.me_1,r);return t===n?r:-1},s(k6).n1=function(n){return n instanceof $1?this.oe(n instanceof $1?n:o1()):-1};function K4(n){return new k6(n)}function pg(n,r,t){var a;if(t>0)a=n>=r?r:r-Ps(r,n,t)|0;else if(t<0)a=n<=r?r:r+Ps(n,r,-t|0)|0;else throw m1("Step is zero.");return a}function Ps(n,r,t){return L9(L9(n,t)-L9(r,t)|0,t)}function L9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function Ms(){F9=this,this.t_1=new X4(1,0)}var F9;function js(){return F9==null&&new Ms,F9}function X4(n,r){js(),Jn.call(this,n,r,1)}s(X4).n9=function(){return this.v_1},s(X4).o9=function(){return this.w_1},s(X4).m=function(){return this.v_1>this.w_1},s(X4).equals=function(n){var r;return n instanceof X4?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},s(X4).hashCode=function(){return this.m()?-1:d(31,this.v_1)+this.w_1|0},s(X4).toString=function(){return""+this.v_1+".."+this.w_1};function o8(n,r,t){r8.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}s(o8).k=function(){return this.re_1},s(o8).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw Z2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function O9(){}s(O9).u=function(n,r,t){return new Jn(n,r,t)};var Aa;function yB(){return Aa}function Jn(n,r,t){if(t===0)throw m1("Step must be non-zero.");if(t===-2147483648)throw m1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=pg(n,r,t),this.x_1=t}s(Jn).j=function(){return new o8(this.v_1,this.w_1,this.x_1)},s(Jn).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},s(Jn).equals=function(n){var r;return n instanceof Jn?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},s(Jn).hashCode=function(){return this.m()?-1:d(31,d(31,this.v_1)+this.w_1|0)+this.x_1|0},s(Jn).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function mg(n,r){if(!n)throw m1("Step must be positive, was: "+t1(r)+".")}function Rs(n,r,t){t!=null?n.e(t(r)):r==null||E2(r)?n.e(r):r instanceof a4?n.t6(r.a1_1):n.e(t1(r))}function bg(n,r){var t=Eg(n,r),a;if(t==null)throw m1("Char "+H2(n)+" is not a digit in the given radix="+r);return a=t,a}function yg(n){return 55296<=n?n<=57343:!1}function _8(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=Ne(n),e=Ne(r),i;if(a===e)i=!0;else{var u=H2(a).toLowerCase(),l=C1(u,0),v=H2(e).toLowerCase();i=l===C1(v,0)}return i}function Eg(n,r){pa(r);var t=c9(n,r),a;return t>=0?a=t:a=null,a}function H0(n){return h8(n,10)}function h8(n,r){pa(r);var t=n.length;if(t===0)return null;var a,e,i,u=C1(n,0);if(b2(u,48)<0){if(t===1)return null;if(a=1,u===45)e=!0,i=-2147483648;else if(u===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var l=-59652323,v=l,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=c9(C1(n,h),r);if(c<0)return null;if(f<v)if(v===l){if(v=i/r|0,f<v)return null}else return null;if(f=d(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function c8(n){throw Wl("Invalid number format: '"+n+"'")}function Bg(n){return Ig(n,10)}function Ig(n,r){pa(r);var t=n.length;if(t===0)return null;var a,e,i,u=C1(n,0);if(b2(u,48)<0){if(t===1)return null;if(a=1,u===45)e=!0,i=new r1(0,-2147483648);else if(u===43)e=!1,i=new r1(1,-2147483648);else return null}else a=0,e=!1,i=new r1(1,-2147483648);var l=new r1(1,-2147483648),v=i4(l,k0(36)),f=v,_=new r1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var w=c9(C1(n,c),r);if(w<0)return null;if(c3(_,f)<0)if(W4(f,v)){var g=i;if(f=i4(g,k0(r)),c3(_,f)<0)return null}else return null;var k=_;_=R2(k,k0(r));var p=_,m=i,b=K2(m,k0(w));if(c3(p,b)<0)return null;var y=_;_=z6(y,k0(w))}while(h<t);return e?_:e4(_)}function $n(n,r,t){return t=t===o?!1:t,xa(n,r,o,t)>=0}function O0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=d8(n,r,o,t)>=0:a=W9(n,r,0,I1(n),t)>=0,a}function Yn(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return Ls(n,H2(r[0]),t,a);for(var e=su(Pg(n,r,o,t,a)),i=S1(O1(e,10)),u=e.j();u.k();){var l=u.l(),v=Fs(n,l);i.i(v)}return i}function xa(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var u=w4([r]);e=Os(n,u,t,a)}else{var l=H2(r);e=n.indexOf(l,t)}return e}function Ss(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var u=w4([r]);e=Mg(n,u,t,a)}else{var l=H2(r);e=n.lastIndexOf(l,t)}return e}function vn(n,r,t){return t=t===o?32:t,t1(jg(E2(n)?n:o1(),r,t))}function D9(n,r){return Sg(n,r)?Ke(n,I1(r)):n}function N9(n,r){var t=E2(n)?n:o1(),a=0,e=I1(t)-1|0,i=!1;n:for(;a<=e;){var u=i?e:a,l=O2(t,u),v=Ch(r,l);if(!i)v?a=a+1|0:i=!0;else if(v)e=e-1|0;else break n}var f=d3(t,a,e+1|0);return t1(f)}function z9(n){return new H9(n)}function G9(n,r,t){t=t===o?n:t;var a=Ss(n,r);return a===-1?t:v4(n,a+1|0,n.length)}function Ts(n,r){return Tg(n,r)?v4(n,0,n.length-I1(r)|0):n}function Cg(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(I1(e)>0)return Ls(n,e,t,a)}for(var i=su(Lg(n,r,o,t,a)),u=S1(O1(i,10)),l=i.j();l.k();){var v=l.l(),f=Fs(n,v);u.i(f)}return u}function Ag(n,r,t){t=t===o?n:t;var a=xa(n,r);return a===-1?t:v4(n,0,a)}function xg(n,r,t){return t=t===o?32:t,t1(Fg(E2(n)?n:o1(),r,t))}function qg(n,r,t){t=t===o?n:t;var a=xa(n,r);return a===-1?t:v4(n,a+1|0,n.length)}function d8(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=W9(n,r,t,I1(n),a):e=n.indexOf(r,t),e}function W9(n,r,t,a,e,i){i=i===o?!1:i;var u=i?E7(t2(t,Qn(n)),_0(a,0)):w3(_0(t,0),t2(a,I1(n))),l;if(typeof n=="string"?l=typeof r=="string":l=!1,l){var v=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;if(v=v+_|0,ya(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=u.v_1,w=u.w_1,g=u.x_1;if(g>0&&c<=w||g<0&&w<=c)do{var k=c;if(c=c+g|0,qa(r,0,n,k,I1(r),e))return k}while(k!==w)}return-1}function o4(n){var r=0,t=I1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=O2(n,e),u=ze(i);if(!a)u?r=r+1|0:a=!0;else if(u)t=t-1|0;else break n}return d3(n,r,t+1|0)}function Ls(n,r,t,a){U9(a);var e=0,i=d8(n,r,e,t);if(i===-1||a===1)return X2(t1(n));var u=a>0,l=S1(u?t2(a,10):10);n:do{var v=e,f=i,_=t1(d3(n,v,f));if(l.i(_),e=i+r.length|0,u&&l.o()===(a-1|0))break n;i=d8(n,r,e,t)}while(i!==-1);var h=e,c=I1(n),w=t1(d3(n,h,c));return l.i(w),l}function Pg(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,U9(e),new p8(n,t,e,Ng(r,a))}function Fs(n,r){return t1(d3(n,r.n9(),r.o9()+1|0))}function Os(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=au(r),u=H2(i);return n.indexOf(u,t)}var l=_0(t,0),v=Qn(n);if(l<=v)do{var f=l;l=l+1|0;var _=O2(n,f),h;n:{for(var c=0,w=r.length;c<w;){var g=r[c];if(c=c+1|0,_8(g,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==v);return-1}function Qn(n){return I1(n)-1|0}function Mg(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=au(r),u=H2(i);return n.lastIndexOf(u,t)}var l=t2(t,Qn(n));if(0<=l)do{var v=l;l=l+-1|0;var f=O2(n,v),_;n:{for(var h=0,c=r.length;h<c;){var w=r[h];if(h=h+1|0,_8(w,f,a)){_=!0;break n}}_=!1}if(_)return v}while(0<=l);return-1}function w8(n){var r;n:{for(var t=0;t<I1(n);){var a=O2(n,t);if(t=t+1|0,!ze(a)){r=!1;break n}}r=!0}return r}function jg(n,r,t){if(t=t===o?32:t,r<0)throw m1("Desired length "+r+" is less than zero.");if(r<=I1(n))return d3(n,0,I1(n));var a=_6(r),e=1,i=r-I1(n)|0;if(e<=i)do{var u=e;e=e+1|0,a.t6(t)}while(u!==i);return a.e(n),a}function Rg(n){var r;n:{var t=I1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=O2(n,a);if(!ze(e)){r=d3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function Sg(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?Xn(n,r):qa(n,0,r,0,I1(r),t)}function Ds(){this.te_1=0,this.ue_1=1,this.ve_1=2}var Ns;function EB(){return Ns}function g8(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}s(g8).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=I1(this.we_1),t=this.ye_1,a=I1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=O2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<I1(this.we_1)&&O2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},s(g8).l=function(){if(!this.k())throw Z2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return t1(d3(t,r,n))};function Tg(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?jw(n,r):qa(n,I1(n)-I1(r)|0,r,0,I1(r),t)}function Lg(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,U9(e);var i=W6(r);return new p8(n,t,e,zg(i,a))}function Fg(n,r,t){if(t=t===o?32:t,r<0)throw m1("Desired length "+r+" is less than zero.");if(r<=I1(n))return d3(n,0,I1(n));var a=_6(r);a.e(n);var e=1,i=r-I1(n)|0;if(e<=i)do{var u=e;e=e+1|0,a.t6(t)}while(u!==i);return a}function qa(n,r,t,a,e,i){if(a<0||r<0||r>(I1(n)-e|0)||a>(I1(t)-e|0))return!1;var u=0;if(u<e)do{var l=u;if(u=u+1|0,!_8(O2(n,r+l|0),O2(t,a+l|0),i))return!1}while(u<e);return!0}function U9(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw m1(t1(r))}return O}function zs(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>I1(n.gf_1.hf_1),r)n.ef_1=w3(n.cf_1,Qn(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=w3(n.cf_1,Qn(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=x4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function k8(n){this.gf_1=n,this.bf_1=-1,this.cf_1=q1(n.if_1,0,I1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}s(k8).l=function(){if(this.bf_1===-1&&zs(this),this.bf_1===0)throw Z2();var n=this.ef_1,r=n instanceof X4?n:o1();return this.ef_1=null,this.bf_1=-1,r},s(k8).k=function(){return this.bf_1===-1&&zs(this),this.bf_1===1};function p8(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}s(p8).j=function(){return new k8(this)};function Og(n,r,t,a,e){if(!a&&r.o()===1){var i=Nh(r),u=e?Dg(n,i,t):d8(n,i,t);return u<0?null:E(u,i)}var l=e?E7(t2(t,Qn(n)),0):w3(_0(t,0),I1(n));if(typeof n=="string"){var v=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;v=v+_|0;var c;n:{for(var w=r.j();w.k();){var g=w.l();if(ya(g,0,n,h,g.length,a)){c=g;break n}}c=null}var k=c;if(k!=null)return E(h,k)}while(h!==f)}else{var p=l.v_1,m=l.w_1,b=l.x_1;if(b>0&&p<=m||b<0&&m<=p)do{var y=p;p=p+b|0;var I;n:{for(var B=r.j();B.k();){var C=B.l();if(qa(C,0,n,y,C.length,a)){I=C;break n}}I=null}var A=I;if(A!=null)return E(y,A)}while(y!==m)}return null}function Dg(n,r,t,a){t=t===o?Qn(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=W9(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function H9(n){this.lf_1=n}s(H9).j=function(){return new g8(this.lf_1)};function Ng(n,r){return function(t,a){var e=Os(t,n,a,r);return e<0?null:E(e,1)}}function zg(n,r){return function(t,a){var e=Og(t,n,a,r,!1),i;return e==null?i=null:i=E(e.zb_1,e.ac_1.length),i}}function K9(){}function Pa(n){this.mf_1=n,this.nf_1=Ma}s(Pa).q1=function(){return this.nf_1===Ma&&(this.nf_1=U0(this.mf_1)(),this.mf_1=null),this.nf_1},s(Pa).of=function(){return this.nf_1!==Ma},s(Pa).toString=function(){return this.of()?Q2(this.q1()):"Lazy value not initialized yet."};function Gs(){}var Ma;function BB(){return Ma}function IB(n){return n}function CB(n){return n}function Ws(n){var r=n;return r instanceof I3}function Gg(n){var r;return n instanceof I3?r=n.pf_1:r=null,r}function Us(){}var Hs;function AB(){return Hs}function I3(n){this.pf_1=n}s(I3).equals=function(n){var r;return n instanceof I3?r=l1(this.pf_1,n.pf_1):r=!1,r},s(I3).hashCode=function(){return R1(this.pf_1)},s(I3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function Wg(n){var r=n;if(r instanceof I3)throw n.pf_1}function Ks(n){return new I3(n)}function m8(n){n=n===o?"An operation is not implemented.":n,ew(n,this),t0(this,m8)}function p6(n,r){this.zb_1=n,this.ac_1=r}s(p6).toString=function(){return"("+Q2(this.zb_1)+", "+Q2(this.ac_1)+")"},s(p6).qb=function(){return this.zb_1},s(p6).rb=function(){return this.ac_1},s(p6).hashCode=function(){var n=this.zb_1==null?0:R1(this.zb_1);return n=d(n,31)+(this.ac_1==null?0:R1(this.ac_1))|0,n},s(p6).equals=function(n){return this===n?!0:!(!(n instanceof p6)||!l1(this.zb_1,n.zb_1)||!l1(this.ac_1,n.ac_1))};function E(n,r){return new p6(n,r)}function l2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}s(l2).toString=function(){return"("+Q2(this.qf_1)+", "+Q2(this.rf_1)+", "+Q2(this.sf_1)+")"},s(l2).qb=function(){return this.qf_1},s(l2).rb=function(){return this.rf_1},s(l2).tf=function(){return this.sf_1},s(l2).hashCode=function(){var n=this.qf_1==null?0:R1(this.qf_1);return n=d(n,31)+(this.rf_1==null?0:R1(this.rf_1))|0,n=d(n,31)+(this.sf_1==null?0:R1(this.sf_1))|0,n},s(l2).equals=function(n){return this===n?!0:!(!(n instanceof l2)||!l1(this.qf_1,n.qf_1)||!l1(this.rf_1,n.rf_1)||!l1(this.sf_1,n.sf_1))};function xB(n){return n}function qB(n){return n}var Xs;function ar(){if(Xs)return O;Xs=!0,Js=new It("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),$s=new It("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),Ys=new It("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),Qs=new It("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),Zs=new It("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var Js,$s,Ys,Qs,Zs;function Ug(){return ar(),[$9(),Y9(),Q9(),Z9(),V9()]}function X9(){return ar(),J9==null&&(J9=K4(Ug())),J9}var J9;function It(n,r,t,a,e,i,u){$1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=u}function Zn(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}s(Zn).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},s(Zn).hashCode=function(){var n=this.bg_1.hashCode();return n=d(n,31)+W0(this.cg_1)|0,n=d(n,31)+this.dg_1|0,n=d(n,31)+this.eg_1|0,n=d(n,31)+W0(this.fg_1)|0,n=d(n,31)+a2(this.gg_1)|0,n},s(Zn).equals=function(n){return this===n?!0:!(!(n instanceof Zn)||!this.bg_1.equals(n.bg_1)||!l1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!l1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var Vs;function Ct(){if(Vs)return O;Vs=!0,nv=new er("SWAP_RARE_COLORS",0),rv=new er("SWITCH_MULTI_PLATE",1),tv=new er("COMMON_RARITY_ONLY",2),av=new er("USE_BASEPLATES",3),ev=new er("CONSOLIDATE_LOTS",4),iv=new er("STEP_DOWN_SIZE",5)}var nv,rv,tv,av,ev,iv;function er(n,r){$1.call(this,n,r)}function xn(n,r,t,a,e,i,u,l){u=u===o?null:u,l=l===o?null:l,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=u,this.og_1=l}s(xn).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},s(xn).hashCode=function(){var n=a2(this.hg_1);return n=d(n,31)+this.ig_1.hashCode()|0,n=d(n,31)+a2(this.jg_1)|0,n=d(n,31)+a2(this.kg_1)|0,n=d(n,31)+W0(this.lg_1)|0,n=d(n,31)+a2(this.mg_1)|0,n=d(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=d(n,31)+(this.og_1==null?0:this.og_1)|0,n},s(xn).equals=function(n){return this===n?!0:!(!(n instanceof xn)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!l1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function Hg(n,r,t){var a=I2(),e="<INVENTORY>";a.s6(e).t6(10);for(var i=r.j();i.k();){var u=i.l(),l="  <ITEM>";a.s6(l).t6(10);var v="    <ITEMTYPE>P</ITEMTYPE>";a.s6(v).t6(10);var f="    <ITEMID>"+q3().dh(u.pg_1,t)+"</ITEMID>";a.s6(f).t6(10);var _="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";a.s6(_).t6(10);var h="    <MINQTY>"+u.rg_1+"</MINQTY>";a.s6(h).t6(10);var c="    <CONDITION>N</CONDITION>";a.s6(c).t6(10);var w="  </ITEM>";a.s6(w).t6(10)}var g="</INVENTORY>";return a.s6(g).t6(10),a.toString()}function Kg(n,r,t){var a=I2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var u=i.l(),l=q3().dh(u.pg_1,t)+","+u.qg_1.eh_1+","+u.rg_1;a.s6(l).t6(10)}return a.toString()}function ir(n){this.uh_1=n}s(ir).ha=function(n,r){return this.uh_1(n,r)},s(ir).compare=function(n,r){return this.ha(n,r)},s(ir).h2=function(){return this.uh_1},s(ir).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(ir).hashCode=function(){return R1(this.h2())};function Xg(n,r){var t=r.lg_1,a=n.lg_1;return C0(t,a)}function C3(){}s(C3).vh=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.yh_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:mn();break}return t},s(C3).ai=function(n,r,t){for(var a=q3().bi(n,t),e=0,i=a.j();i.k();){var u=i.l(),l=e;e=l+u.rg_1|0}for(var v=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),w=_;_=w+c.wg_1}for(var g=_,k=0,p=a.j();p.k();){var m=p.l(),b=k;k=b+m.xg_1}var y=k,I=y*1.04,B=Math.min(g,y)*.97,C=g*.48;return f0([new Zn($9(),g,f,v,0,this.vh($9(),r)),new Zn(Y9(),y,f,v,F6(g-y,0),this.vh(Y9(),r)),new Zn(Q9(),I,f,v,F6(g-I,0),this.vh(Q9(),r)),new Zn(Z9(),B,f,v,F6(g-B,0),this.vh(Z9(),r)),new Zn(V9(),C,f,v,F6(g-C,0),this.vh(V9(),r))])},s(C3).ci=function(n,r,t,a){return t=t===o?An():t,a===o?this.ai(n,r,t):a.ai.call(this,n,r,t)},s(C3).di=function(n,r,t){var a=E4.fi(n),e=q3().bi(a,t),i;switch(r.y1_1){case 1:case 2:i=Hg(this,e,a.gi_1);break;case 0:i=q3().yi(a,wv(),t);break;case 3:i=q3().yi(a,dv(),t);break;case 4:i=Kg(this,e,a.gi_1);break;default:mn();break}return i},s(C3).zi=function(n,r,t,a){return t=t===o?An():t,a===o?this.di(n,r,t):a.di.call(this,n,r,t)},s(C3).aj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.hi_1+"x"+n.ii_1+"_"+t+"_cart."+r.yf_1},s(C3).bj=function(n){if(n.si_1!=null)return d0();for(var r=V(),t=n.gi_1,a=n.qi_1,e=0,i=n.pi_1.j();i.k();){var u=i.l(),l=e;e=l+u.ah_1}var v=e,f=n.pi_1,_;n:{var h;if(N(f,W1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,w=f.j();w.k();){var g=w.l();!g.pg_1.mj_1&&(g.sg_1.equals(n2())||!g.tg_1)&&(c=c+1|0,nn(c))}_=c}var k=_;if(k>0&&v>.25&&r.i(new xn("swap_rare",Jg(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",v,"Auto-Swap Rare")),!t.sj_1.equals(S2())&&t.tj_1.equals(a3())){var p=n.hi_1/16,m=Math.ceil(p),b=N1(m),y=n.ii_1/16,I=Math.ceil(y),B=N1(I),C=d(b,B)*j8().nj_1+n.mi_1.o()*y6().nj_1,A=n.hi_1/32,q=Math.ceil(A),x=N1(q),j=n.ii_1/32,S=Math.ceil(j),L=N1(S),T=d(x,L)*R8().nj_1,F=C-T;F>1.5&&r.i(new xn("use_baseplates",Qg(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+d(x,L)+" thin 3811 baseplate(s) instead of "+d(b,B)+" Technic frames + pins \u2014 ideal if framing behind glass.",F,"Use Baseplates"))}if(t.sj_1.equals(S3())||t.sj_1.equals(Ai())){var M=a.hk_1*.22;M>1.5&&r.i(new xn("multi_plate",$g(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",M,"Use Multi-Plate"))}if(!t.zj_1.equals(qi())&&(a.pk_1+a.qk_1|0)>=12){var D=F6(a.jk_1+a.hk_1*.08,1);r.i(new xn("common_only",Yg(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",D,"Common Only"))}var G=n.pi_1,U;n:{var z;if(N(G,W1)?z=G.m():z=!1,z){U=0;break n}for(var H=0,X=G.j();X.k();){var Z=X.l();!Z.pg_1.mj_1&&Z.rg_1<=8&&(H=H+1|0,nn(H))}U=H}var $=U;if(t.xj_1<14&&$>=4){var Y=O6($*.75,2.5,14);r.i(new xn("consolidate_lots",Zg(),"Merge "+$+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",Y,"Consolidate Lots"))}var J=n.hi_1>=80&&n.ii_1>=80?E(64,64):n.hi_1>=64&&n.ii_1>=64?E(48,48):n.hi_1>=48&&n.ii_1>=48?E(32,32):n.hi_1>=32&&n.ii_1>=32?E(24,24):null;if(J!=null){var K=J.qb(),Q=J.rb(),e1=d(K,Q)/d(n.hi_1,n.ii_1),n1=a.fk_1*(1-e1);n1>5&&r.i(new xn("step_down",Vg(),"Resize Grid from "+n.hi_1+"\xD7"+n.ii_1+" to "+K+"\xD7"+Q,"Cuts total stud count by "+N1((1-e1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+K+"\xD7"+Q,K,Q))}var u1=Xg,R=new ir(u1);return F0(r,R)};var At;function PB(){return At}function $9(){return ar(),Js}function Y9(){return ar(),$s}function Q9(){return ar(),Ys}function Z9(){return ar(),Qs}function V9(){return ar(),Zs}function Jg(){return Ct(),nv}function $g(){return Ct(),rv}function Yg(){return Ct(),tv}function Qg(){return Ct(),av}function Zg(){return Ct(),ev}function Vg(){return Ct(),iv}function nk(n,r,t){var a=q1(t.pj_1,16,1024),e=q1(t.qj_1,16,1024),i=d(a,e),u;if(r.length===i)u=r.slice();else{for(var l=0,v=new Int32Array(i);l<i;){var f=l,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=Y2(W().rk_1).eh_1,v[f]=_,l=l+1|0}u=v}var h=u,c;t.sj_1.equals(S2())?c=Da():c=t.tj_1;var w=c,g;if(t.ek_1.pl()){var k=E4.yk(h,a,e,t);g=k==null?null:k.zk_1}else g=null;var p=g,m=P6().vl(h,a,e,t,w,p);if(m!=null&&p!=null){var b=0,y=h.length-1|0;if(b<=y)do{var I=b;b=b+1|0,p[I]&&(h[I]=m.cm(I,a))}while(b<=y)}var B=H1().wm(t.dm(o,o,o,o,w),a,e),C;if(B==null)C=m==null?null:m.xl_1;else if((m==null?null:m.xl_1)==null)C=B;else{for(var A=0,q=B.length,x=D6(q);A<q;){var j=A;x[j]=B[j]||m.xl_1[j],A=A+1|0}C=x}var S=C,L;t.ek_1.pl()||S!=null?L=E4.xm(h,a,e,t,S):L=null;var T=L,F=H1().ym(t.dm(o,o,o,o,w),a,e),M=M0(),D=0,G=h.length-1|0;if(D<=G)n:do{var U=D;D=D+1|0;var z=T==null?null:T.zk_1;if((z==null?null:z[U])===!0)continue n;var H=h[U],X=M.t1(H),Z=(X??0)+1|0;M.r2(H,Z)}while(D<=G);for(var $=M.w1(),Y=vk,J=new ur(Y),K=F0($,J),Q=S1(O1(K,10)),e1=0,n1=K.j();n1.k();){var u1=n1.l(),R=e1;e1=R+1|0;var s1=R0(R),a1=E(u1.p1(),s1+1|0);Q.i(a1)}var i1=ps(Q),_1=ek(n,a,e,w,fk(m)),v1=_1.qb(),k1=_1.rb(),E1=ik(n,h,a,e,t,v1.o()+1|0,T),f1=uk(n,E1,v1,k1,a,e,i1,t,T==null?null:T.bl_1,F),g1=f1.qb(),B1=f1.rb(),h1=lk(n,a,e,E1,v1,k1,g1,w,t,T),p1=sk(n,a,e,E1,v1,k1,i1,t,F),P1=t.dm(a,e,o,o,w),d1=T==null?null:T.bl_1,M1;d1==null?M1=null:M1=E4.zm(t.ek_1,d1,g1);var j1=M1,x1=T==null?null:T.zk_1,b1=m==null?null:m.wl_1,w1=m==null?null:m.xl_1,c1=m==null?null:m.yl_1;return new L3(P1,a,e,h,E1,v1,k1,h1,p1,g1,B1,i1,j1,x1,b1,w1,c1??0,F)}function uv(n,r){for(var t=g0().bn(r),a=V(),e=t.j();e.k();){var i=e.l();r.vj_1.r(i.eh_1)||a.i(i)}var u=a;if(r.zj_1.equals(qi())){for(var l=u,v=V(),f=l.j();f.k();){var _=f.l();_.hh_1.equals(y0())&&v.i(_)}u=v}var h=g0().cn(r),c=g0().dn(h,r);if(c!=null){for(var w=u,g=V(),k=w.j();k.k();){var p=k.l();c.r(p.eh_1)&&g.i(p)}if(u=g,u.o()<2){for(var m=g0().fn(r),b=m??d0(),y=V(),I=b.j();I.k();){var B=I.l();r.vj_1.r(B.eh_1)||y.i(B)}u=y}if(!u.m())return u}else if(r.ak_1){for(var C=u,A=V(),q=C.j();q.k();){var x=q.l();W().en(h,x.eh_1)&&A.i(x)}var j=A;j.o()>=2&&(u=j)}return u.o()>=2?u:f0([W().rk_1.n(0),W().rk_1.n(1)])}function rk(n,r,t,a,e){var i=r.gn_1,u=r.hn_1,l;e.sj_1.equals(S2())?l=t*5/(a*6):l=t/a;var v=l,f=i/u,_,h,c,w;if(f>v){h=u;var g=u*v,k=x0(g);_=q1(k,1,i),c=(i-_|0)/2|0,w=0}else{_=i;var p=i/v,m=x0(p);h=q1(m,1,u),c=0,w=(u-h|0)/2|0}var b=new Int32Array(d(_,h));r.jn(b,0,_,c,w,_,h);var y=new Float32Array(d(d(t,a),3)),I=_/t,B=h/a,C=e.bk_1*255,A=e.ck_1,q=e.dk_1,x=0;if(x<a)do{var j=x;x=x+1|0;var S=q1(N1(j*B),0,h-1|0),L=S+1|0,T=N1((j+1|0)*B),F=Math.max(L,T),M=t2(F,h),D=0;if(D<t)do{var G=D;D=D+1|0;for(var U=q1(N1(G*I),0,_-1|0),z=U+1|0,H=N1((G+1|0)*I),X=Math.max(z,H),Z=t2(X,_),$=new r1(0,0),Y=new r1(0,0),J=new r1(0,0),K=0,Q=(M-S|0)/6|0,e1=Math.max(1,Q),n1=(Z-U|0)/6|0,u1=Math.max(1,n1),R=S;R<M;){for(var s1=d(R,_),a1=U;a1<Z;){var i1=b[s1+a1|0],_1=$,v1=_e.kn(i1);$=K2(_1,k0(v1));var k1=Y,E1=_e.ln(i1);Y=K2(k1,k0(E1));var f1=J,g1=_e.mn(i1);J=K2(f1,k0(g1)),K=K+1|0,a1=a1+u1|0}R=R+e1|0}var B1=q4($),h1=K,p1=B1/Math.max(1,h1),P1=q4(Y),d1=K,M1=P1/Math.max(1,d1),j1=q4(J),x1=K,b1=j1/Math.max(1,x1);p1=(p1-128)*A+128+C,M1=(M1-128)*A+128+C,b1=(b1-128)*A+128+C;var w1=.299*p1+.587*M1+.114*b1;p1=Qr(w1+(p1-w1)*q,0,255),M1=Qr(w1+(M1-w1)*q,0,255),b1=Qr(w1+(b1-w1)*q,0,255);var c1=d(d(j,t)+G|0,3);y[c1]=p1,y[c1+1|0]=M1,y[c1+2|0]=b1}while(D<t)}while(x<a);return y}function tk(n,r,t,a,e,i){var u=r.slice(),l=new Int32Array(d(t,a)),v=i.yj_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var w=d(_,t)+c|0,g=d(w,3),k=u[g],p=x0(k),m=q1(p,0,255),b=u[g+1|0],y=x0(b),I=q1(y,0,255),B=u[g+2|0],C=x0(B),A=q1(C,0,255),q=j3(m,I,A),x=ak(n,q[0],q[1],q[2],e,i.zj_1);if(l[w]=x.eh_1,v>0){var j=(m-x.oh_1|0)*v,S=(I-x.ph_1|0)*v,L=(A-x.qh_1|0)*v;b8(t,a,u,j,S,L,c+1|0,_,7/16),b8(t,a,u,j,S,L,c-1|0,_+1|0,3/16),b8(t,a,u,j,S,L,c,_+1|0,5/16),b8(t,a,u,j,S,L,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return l}function ak(n,r,t,a,e,i){for(var u=e.n(0),l=34028235e31,v=e.j();v.k();){var f=v.l(),_=W().nn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:mn();break}h=c;break;case 2:h=0;break;default:mn();break}var w=h,g=_+w;g<l&&(l=g,u=f)}return u}function lv(n,r,t,a,e,i){var u=r.slice();if(!i.m()){var l=0,v=u.length-1|0;if(l<=v)do{var f=l;l=l+1|0;var _=i.t1(u[f]);_==null||(u[f]=_)}while(l<=v)}if(e<=1.5)return u;for(var h=M0(),c=0,w=u.length;c<w;){var g=u[c];c=c+1|0;var k=h.t1(g),p=(k??0)+1|0;h.r2(g,p)}for(var m=h.w1(),b=ok,y=new lr(b),I=F0(m,y),B=S1(O1(I,10)),C=I.j();C.k();){var A=C.l(),q=A.p1();B.i(q)}var x=B,j=V(),S=M0(),L=x.j();n:for(;L.k();){var T=L.l(),F=W().uk_1.t1(T),M;if(F==null)continue n;M=F;var D=M,G;r:{for(var U=j.j();U.k();){var z=U.l();if(W().on(D,z)<=e){G=z;break r}}G=null}var H=G;if(H!=null){var X=H.eh_1;S.r2(T,X)}else j.i(D),S.r2(T,T)}var Z=0,$=u.length-1|0;if(Z<=$)do{var Y=Z;Z=Z+1|0;var J=S.t1(u[Y]);J==null||(u[Y]=J)}while(Z<=$);return u}function ek(n,r,t,a,e){var i;e===o?i=_k:i=e,e=i;var u=V(),l=V(),v=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=_0(N1(_),1),c=t/16,w=Math.ceil(c),g=_0(N1(w),1),k=W().vk_1,p=j8(),m=0;if(m<g)do{var b=m;m=m+1|0;var y=0;if(y<h)do{var I=y;y=y+1|0;var B=d(I,16),C=d(b,16),A=r-B|0,q=Math.min(16,A),x=t-C|0,j=Math.min(16,x),S=v;v=S+1|0,u.i(new S4(S,p,k,B,C,q,j,0,I,b,y0(),!0,p.nj_1,p.oj_1))}while(y<h)}while(m<g);var L=0;if(L<g)do{var T=L;L=L+1|0;var F=0;if(F<h)do{var M=F;if(F=F+1|0,(M+1|0)<h){var D=(M+1|0)*16,G=d(T,16),U=t-G|0,z=Math.min(16,U);if(z>=6){var H=z*.25,X=Math.min(4,H);l.i(new jn(D,G+X,!1));var Z=z*.75,$=Math.min(12,Z);l.i(new jn(D,G+$,!1))}else l.i(new jn(D,G+z*.5,!1))}if((T+1|0)<g){var Y=(T+1|0)*16,J=d(M,16),K=r-J|0,Q=Math.min(16,K);if(Q>=6){var e1=Q*.25,n1=Math.min(4,e1);l.i(new jn(J+n1,Y,!0));var u1=Q*.75,R=Math.min(12,u1);l.i(new jn(J+R,Y,!0))}else l.i(new jn(J+Q*.5,Y,!0))}}while(F<h)}while(L<g);break;case 0:var s1=r/16,a1=Math.ceil(s1),i1=_0(N1(a1),1),_1=t/16,v1=Math.ceil(_1),k1=_0(N1(v1),1),E1=bi(),f1=0;if(f1<k1)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<i1)do{var h1=B1;B1=B1+1|0;var p1=d(h1,16),P1=d(g1,16),d1=v;v=d1+1|0;var M1=e(h1,g1),j1=r-p1|0,x1=Math.min(16,j1),b1=t-P1|0,w1=Math.min(16,b1);u.i(new S4(d1,E1,M1,p1,P1,x1,w1,0,h1,g1,y0(),!0,E1.nj_1,E1.oj_1))}while(B1<i1)}while(f1<k1);break;case 2:case 4:var c1=U0(a.un()),L1=r/c1,Z1=Math.ceil(L1),i0=_0(N1(Z1),1),a0=t/c1,n0=Math.ceil(a0),V1=_0(N1(n0),1),h0=c1===32?R8():Ii(),F1=0;if(F1<V1)do{var e0=F1;F1=F1+1|0;var G1=0;if(G1<i0)do{var X1=G1;G1=G1+1|0;var u0=d(X1,c1),l0=d(e0,c1),s0=v;v=s0+1|0;var p0=e(X1,e0),q0=r-u0|0,v0=Math.min(c1,q0),z0=t-l0|0,b0=Math.min(c1,z0);u.i(new S4(s0,h0,p0,u0,l0,v0,b0,0,X1,e0,y0(),!0,h0.nj_1,h0.oj_1))}while(G1<i0)}while(F1<V1);break;case 3:break;default:mn();break}return E(u,l)}function ik(n,r,t,a,e,i,u){u=u===o?null:u;var l={_v:i},v=V(),f=u==null?null:u.zk_1,_=u==null?null:u.al_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var w=0;if(w<t)n:do{var g=w;w=w+1|0;var k=d(c,t)+g|0,p=_[k],m;if(p==null)continue n;m=p;var b=m,y=W().uk_1.t1(r[k]),I=y??W().vk_1,B=l._v;l._v=B+1|0,v.i(new S4(B,b,I,g,c,1,1,1,g/16|0,c/16|0,W().vn(b,I),W().en(b,I.eh_1),W().wn(b,I),W().xn(b,I)))}while(w<t)}while(h<a);return v}switch(e.sj_1.y1_1){case 0:case 1:var C=g0().cn(e),A=C.equals(b4()),q=0;if(q<a)do{var x=q;q=q+1|0;var j=0;if(j<t)n:do{var S=j;if(j=j+1|0,(f==null?null:f[d(x,t)+S|0])===!0)continue n;var L=r[d(x,t)+S|0],T=W().uk_1.t1(L),F=T??W().vk_1,M=g0().yn(C,F.eh_1,e),D;!M&&!A&&e.ak_1&&W().en(Mt(),F.eh_1)?D=Mt():D=C;var G=D,U=g0().yn(G,F.eh_1,e),z=l._v;l._v=z+1|0,v.i(new S4(z,G,F,S,x,1,1,1,S/16|0,x/16|0,W().vn(G,F),U,W().wn(G,F),W().xn(G,F)))}while(j<t)}while(q<a);break;case 2:var H=f==null?null:Wc(f),X=H??D6(d(t,a)),Z=e.ak_1&&e.tj_1.equals(a3()),$=e.tj_1.un();if($!=null){var Y=Nn(x4($,t),$),J=Y.v_1,K=Y.w_1,Q=Y.x_1;if(Q>0&&J<=K||Q<0&&K<=J)do{var e1=J;J=J+Q|0;var n1=0;if(n1<a)do{var u1=n1;n1=n1+1|0,vv(t,X,r,e,v,l,e1-1|0,u1,2,1)}while(n1<a)}while(e1!==K);var R=Nn(x4($,a),$),s1=R.v_1,a1=R.w_1,i1=R.x_1;if(i1>0&&s1<=a1||i1<0&&a1<=s1)do{var _1=s1;s1=s1+i1|0;var v1=0;if(v1<t)do{var k1=v1;v1=v1+1|0,vv(t,X,r,e,v,l,k1,_1-1|0,1,2)}while(v1<t)}while(_1!==a1)}var E1=f0([new l2(R3(),4,2),new l2(R3(),2,4),new l2(q8(),4,1),new l2(q8(),1,4),new l2(pi(),2,2),new l2(t3(),2,1),new l2(t3(),1,2),new l2(jt(),1,1)]),f1=0;if(f1<a)do{var g1=f1;f1=f1+1|0;var B1=0;if(B1<t)n:do{var h1=B1;if(B1=B1+1|0,X[d(g1,t)+h1|0])continue n;var p1=r[d(g1,t)+h1|0],P1=W().uk_1.t1(p1),d1=P1??W().vk_1,M1=!1,j1=E1.j();r:for(;j1.k();){var x1=j1.l(),b1=x1.qb(),w1=x1.rb(),c1=x1.tf();if((h1+w1|0)>t||(g1+c1|0)>a)continue r;if(Z){var L1=h1/16|0,Z1=((h1+w1|0)-1|0)/16|0,i0=g1/16|0,a0=((g1+c1|0)-1|0)/16|0;if(L1!==Z1||i0!==a0)continue r}if(d(w1,c1)>1&&e.ak_1&&!W().en(b1,d1.eh_1))continue r;var n0=!0,V1=0;if(V1<c1)t:do{var h0=V1;V1=V1+1|0;var F1=0;if(F1<w1)do{var e0=F1;F1=F1+1|0;var G1=d(g1+h0|0,t)+(h1+e0|0)|0;if(X[G1]||r[G1]!==p1){n0=!1;break t}}while(F1<w1)}while(V1<c1);if(n0){var X1=0;if(X1<c1)do{var u0=X1;X1=X1+1|0;var l0=0;if(l0<w1)do{var s0=l0;l0=l0+1|0,X[d(g1+u0|0,t)+(h1+s0|0)|0]=!0}while(l0<w1)}while(X1<c1);var p0=W().en(b1,d1.eh_1),q0=l._v;l._v=q0+1|0,v.i(new S4(q0,b1,d1,h1,g1,w1,c1,1,h1/16|0,g1/16|0,W().vn(b1,d1),p0,W().wn(b1,d1),W().xn(b1,d1))),M1=!0;break r}}if(!M1){X[d(g1,t)+h1|0]=!0;var v0=jt(),z0=l._v;l._v=z0+1|0,v.i(new S4(z0,v0,d1,h1,g1,1,1,1,h1/16|0,g1/16|0,W().vn(v0,d1),W().en(v0,d1.eh_1),W().wn(v0,d1),W().xn(v0,d1)))}}while(B1<t)}while(f1<a);break;case 3:var b0=An(),w0=a-1|0;if(0<=w0)do{var c0=w0;w0=w0+-1|0;for(var E0=s6(),B0=0;B0<t;){for(var r2=r[d(c0,t)+B0|0],A2=W().uk_1.t1(r2),o0=A2??W().vk_1,P0=1;P0<4&&(B0+P0|0)<t&&r[(d(c0,t)+B0|0)+P0|0]===r2;)P0=P0+1|0;var G0=E7(P0,1),Q0=V(),K0=G0.v_1,Z0=G0.w_1,T0=G0.x_1;if(T0>0&&K0<=Z0||T0<0&&Z0<=K0)do{var v2=K0;K0=K0+T0|0;var x2=v2,r4=sv(Vn,x2);(x2===1||!e.ak_1||W().en(r4,o0.eh_1))&&Q0.i(v2)}while(v2!==Z0);var L0=Q0,f2;if(e.ak_1&&c0<(a-1|0)){var o2;n:{for(var q2=L0.j();q2.k();){var X0=q2.l(),z2=B0+X0|0;if(z2===t||!b0.r(z2)){o2=X0;break n}}o2=null}var G2=o2;f2=G2??Y2(L0)}else f2=Y2(L0);var P2=f2,_2=sv(n,P2),M2=l._v;l._v=M2+1|0,v.i(new S4(M2,_2,o0,B0,c0,P2,1,1,B0/16|0,c0/16|0,W().vn(_2,o0),W().en(_2,o0.eh_1),W().wn(_2,o0),W().xn(_2,o0))),B0=B0+P2|0,B0<t&&E0.i(B0)}b0=E0}while(0<=w0);break;default:mn();break}return v}function sv(n,r){switch(r){case 4:return M8();case 3:return Rt();case 2:return mi();default:return P8()}}function uk(n,r,t,a,e,i,u,l,v,f){v=v===o?null:v,f=f===o?d0():f;for(var _=M0(),h=r.j();h.k();){var c=h.l(),w=E(c.ao_1,c.bo_1),g=_.t1(w),k=(g??0)+1|0;_.r2(w,k)}for(var p=t.j();p.k();){var m=p.l(),b=E(m.ao_1,m.bo_1),y=_.t1(b),I=(y??0)+1|0;_.r2(b,I)}if(!a.m()){var B=E(y6(),W().vk_1),C=_.t1(B),A=(C??0)+a.o()|0;_.r2(B,A)}for(var q=f.j();q.k();){var x=q.l(),j=W().uk_1.t1(x.oo_1),S=E(x.no_1,j??W().vk_1),L=_.t1(S),T=(L??0)+1|0;_.r2(S,T)}for(var F=_.w1(),M=S1(O1(F,10)),D=F.j();D.k();){var G=D.l(),U=G.p1(),z=G.q1(),H=U.qb(),X=U.rb(),Z=W().wn(H,X),$=W().xn(H,X),Y=W().vn(H,X),J=g0().yn(H,X.eh_1,l),K;if(v==null)K=null;else{var Q=v.ap(H,X.eh_1);K=Math.min(z,Q)}var e1=K,n1=e1??0,u1;v==null&&!H.mj_1&&!H.equals(b4())&&(!Y.equals(y0())||!J)?u1=W().bp(X,H):u1=null;var R=u1,s1;R==null?s1=null:s1=W().wn(H,R);var a1=s1,i1=a1??Z,_1=(Z-i1)*z,v1=Math.max(0,_1),k1=Z*(z-n1|0),E1=$*(z-n1|0),f1;if(H.mj_1)f1=0;else{var g1=u.t1(X.eh_1);f1=g1??0}var B1=new on(H,X,z,Y,J,Z,$,k1,E1,f1,R,v1,n1);M.i(B1)}for(var h1=M,p1=hk,P1=new m6(p1),d1=ck(P1),M1=new m6(d1),j1=F0(h1,M1),x1=V(),b1=j1.j();b1.k();){var w1=b1.l();w1.pg_1.mj_1||x1.i(w1)}for(var c1=0,L1=x1.j();L1.k();){var Z1=L1.l(),i0=c1;c1=i0+Z1.wg_1}for(var a0=c1,n0=V(),V1=j1.j();V1.k();){var h0=V1.l();h0.pg_1.mj_1&&n0.i(h0)}for(var F1=0,e0=n0.j();e0.k();){var G1=e0.l(),X1=F1;F1=X1+G1.wg_1}for(var u0=F1,l0=a0+u0,s0=0,p0=j1.j();p0.k();){var q0=p0.l(),v0=s0;s0=v0+q0.xg_1}for(var z0=s0,b0=V(),w0=j1.j();w0.k();){var c0=w0.l();!c0.pg_1.mj_1&&c0.sg_1.equals(n2())&&b0.i(c0)}for(var E0=0,B0=b0.j();B0.k();){var r2=B0.l(),A2=E0;E0=A2+r2.ah_1}var o0=E0,P0;if(l.sj_1.equals(_r())){for(var G0=0,Q0=r.j();Q0.k();){var K0=Q0.l(),Z0=G0,T0=d(K0.eo_1,K0.fo_1);G0=Z0+W().wn(jt(),K0.bo_1)*T0}var v2=G0,x2=v2-a0;P0=Math.max(0,x2)}else P0=0;var r4=P0,L0=r.o(),f2=Math.max(1,L0),o2;n:{var q2;if(N(r,W1)?q2=r.m():q2=!1,q2){o2=0;break n}for(var X0=0,z2=r.j();z2.k();){var G2=z2.l();G2.jo_1.equals(y0())&&(X0=X0+1|0,nn(X0))}o2=X0}var P2=o2,_2;n:{var M2;if(N(r,W1)?M2=r.m():M2=!1,M2){_2=0;break n}for(var h2=0,t4=r.j();t4.k();){var p2=t4.l();p2.jo_1.equals(S0())&&(h2=h2+1|0,nn(h2))}_2=h2}var $2=_2,J0;n:{var W2;if(N(r,W1)?W2=r.m():W2=!1,W2){J0=0;break n}for(var L2=0,Q4=r.j();Q4.k();){var dn=Q4.l();dn.jo_1.equals(n2())&&(L2=L2+1|0,nn(L2))}J0=L2}var wn=J0,Z4=x0(P2*100/f2),N4=x0(wn*100/f2),C4=_0((100-Z4|0)-N4|0,0),d4=d(e,i),z4=Math.max(1,d4),F2=new Ft(l0,z0,a0,u0,o0,r4,l0/z4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,j1.o(),Z4,C4,N4);return E(j1,F2)}function lk(n,r,t,a,e,i,u,l,v,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),w=_0(N1(c),1),g=t/16,k=Math.ceil(g),p=_0(N1(k),1),m=D6(d(r,t)),b=0,y=a.j();y.k();){var I=y.l(),B=0,C=I.fo_1;if(B<C)do{var A=B;B=B+1|0;var q=0,x=I.eo_1;if(q<x)do{var j=q;q=q+1|0;var S=d(I.do_1+A|0,r)+(I.co_1+j|0)|0;0<=S&&S<=(m.length-1|0)&&(m[S]&&(b=b+1|0),m[S]=!0)}while(q<x)}while(B<C)}var L=f==null?null:f.zk_1,T=ph(m),F;n:{var M;if(N(T,W1)?M=T.m():M=!1,M){F=0;break n}var D=0,G=T.v_1,U=T.w_1;if(G<=U)do{var z=G;G=G+1|0;var H=z,X;m[H]?X=!1:X=(L==null?null:L[H])!==!0,X&&(D=D+1|0,nn(D))}while(z!==U);F=D}var Z=F,$=Z===0?F3():z8(),Y=Xk(),J=Z===0?"100% Stud Foundation Verified":""+Z+" Unanchored Studs",K;switch(l.y1_1){case 1:K="All "+(L==null?d(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:K="All "+(L==null?d(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(L!=null?", and the plate itself fills every stud left off.":".");break;case 2:K="All "+(L==null?d(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:K="All "+(L==null?d(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:K="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:mn();break}_.i(new y4("foundation_check",$,Y,J,K,Z));var Q;l.equals(a3())?Q=d(w-1|0,p)+d(p-1|0,w)|0:Q=0;var e1=Q;if(l.equals(a3())){var n1;e1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+e1+" panel seams.";var u1=n1;_.i(new y4("technic_pin_check",F3(),ji(),e1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",u1,i.o()))}l.equals(Mn())&&d(w,p)>1&&_.i(new y4("plate_joint_check",F3(),ji(),""+d(w,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var R=l.un();if(R!=null){var s1=_0(((r+R|0)-1|0)/R|0,1),a1=_0(((t+R|0)-1|0)/R|0,1);if(d(s1,a1)>1){var i1=0,_1=Nn(x4(R,r),R),v1=_1.v_1,k1=_1.w_1,E1=_1.x_1;if(E1>0&&v1<=k1||E1<0&&k1<=v1)do{var f1=v1;v1=v1+E1|0;var g1;n:{var B1;if(N(a,W1)?B1=a.m():B1=!1,B1){g1=!1;break n}for(var h1=a.j();h1.k();){var p1=h1.l();if(p1.co_1<f1&&(p1.co_1+p1.eo_1|0)>f1){g1=!0;break n}}g1=!1}g1&&(i1=i1+1|0)}while(f1!==k1);var P1=Nn(x4(R,t),R),d1=P1.v_1,M1=P1.w_1,j1=P1.x_1;if(j1>0&&d1<=M1||j1<0&&M1<=d1)do{var x1=d1;d1=d1+j1|0;var b1;n:{var w1;if(N(a,W1)?w1=a.m():w1=!1,w1){b1=!1;break n}for(var c1=a.j();c1.k();){var L1=c1.l();if(L1.do_1<x1&&(L1.do_1+L1.fo_1|0)>x1){b1=!0;break n}}b1=!1}b1&&(i1=i1+1|0)}while(x1!==M1);var Z1=(s1-1|0)+(a1-1|0)|0,i0;n:{var a0;if(N(a,W1)?a0=a.m():a0=!1,a0){i0=0;break n}for(var n0=0,V1=a.j();V1.k();){var h0=V1.l();((h0.co_1/R|0)!==(((h0.co_1+h0.eo_1|0)-1|0)/R|0)||(h0.do_1/R|0)!==(((h0.do_1+h0.fo_1|0)-1|0)/R|0))&&(n0=n0+1|0,nn(n0))}i0=n0}var F1=i0,e0=R===32?"3811":"4186";_.i(new y4("baseplate_joint_check",i1===Z1?F3():Na(),ji(),i1===Z1?""+d(s1,a1)+" Baseplates Joined on Top":""+(Z1-i1|0)+" of "+Z1+" Baseplate Seams Not Joined",e0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(i1===Z1?""+F1+" pieces on top sit across the seams and hold them.":(F1>0?"Only "+F1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),Z1-i1|0))}}var G1=0;if(v.sj_1.equals(S2())){for(var X1=0,u0=Array(t);X1<t;)u0[X1]=s6(),X1=X1+1|0;for(var l0=u0,s0=a.j();s0.k();){var p0=s0.l(),q0=p0.co_1+p0.eo_1|0;q0<r&&l0[p0.do_1].i(q0)}var v0=1;if(v0<r)do{var z0=v0;v0=v0+1|0;var b0=0,w0=0,c0=0;if(c0<t)do{var E0=c0;c0=c0+1|0,l0[E0].r(z0)?(b0=b0+1|0,b0>w0&&(w0=b0)):b0=0}while(c0<t);w0>=4&&(G1=G1+1|0)}while(v0<r);var B0=G1===0?F3():Na(),r2=jo(),A2=G1===0?"Running-Bond Interlock Verified":""+G1+" Vertical Shear Seams",o0;G1===0?o0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":o0=""+G1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.i(new y4("seam_stagger_check",B0,r2,A2,o0,G1,G1>0&&!v.ak_1,"Enforce Seam Stagger"))}else if(v.sj_1.equals(_r())&&l.equals(a3())){var P0;n:{var G0;if(N(a,W1)?G0=a.m():G0=!1,G0){P0=0;break n}for(var Q0=0,K0=a.j();K0.k();){var Z0=K0.l();((Z0.co_1/16|0)!==(((Z0.co_1+Z0.eo_1|0)-1|0)/16|0)||(Z0.do_1/16|0)!==(((Z0.do_1+Z0.fo_1|0)-1|0)/16|0))&&(Q0=Q0+1|0,nn(Q0))}P0=Q0}var T0=P0;G1=T0;var v2=T0===0?F3():Na(),x2=jo(),r4=T0===0?"Modular Panel Seams Respected":""+T0+" Plates Cross Frame Seams",L0;T0===0?L0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":L0=""+T0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.i(new y4("module_seam_check",v2,x2,r4,L0,T0,T0>0,"Split at Frame Seams"))}_.i(new y4("collision_check",b===0?F3():z8(),Jk(),b===0?"Zero Collisions & Legal Stud Pitch":""+b+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",b));for(var f2=V(),o2=a.j();o2.k();){var q2=o2.l();q2.ko_1||f2.i(q2)}var X0=f2,z2=X0.m()?F3():z8(),G2=$k(),P2;X0.m()?P2="100% Real Official Mold \xD7 Color Combos":P2=""+X0.o()+" Unproduced Mold \xD7 Color Parts";var _2=P2,M2;if(X0.m())M2="Every placed element ID & color combination exists in official production records.";else{var h2=g0().cn(v);M2="Some selected colors were never produced in "+g0().cp(h2,v)+". Auto-fix substitutes legal production molds or colors."}var t4=M2,p2=X0.o(),$2=!X0.m();_.i(new y4("color_mold_legality",z2,G2,_2,t4,p2,$2,"Fix Illegal Parts"));var J0;if((f==null?null:f.bl_1)!=null)J0=d0();else{for(var W2=V(),L2=u.j();L2.k();){var Q4=L2.l();!Q4.pg_1.mj_1&&Q4.sg_1.equals(n2())&&W2.i(Q4)}J0=W2}for(var dn=J0,wn=0,Z4=dn.j();Z4.k();){var N4=Z4.l(),C4=wn;wn=C4+N4.rg_1|0}var d4=wn;if(dn.m())_.i(new y4("rarity_ok",F3(),Ro(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var z4=On(dn,3).j();z4.k();){var F2=z4.l(),A4=F2.zg_1,Wr="rare_"+F2.qg_1.eh_1,Zt=Na(),Ur=Ro(),S6=F2.qg_1.fh_1+" ("+F2.rg_1+"\xD7 "+g0().dp(F2.pg_1,v)+") is Rare/Retired",V3;A4!=null?V3="Est. $"+s3(F2.wg_1)+" ("+s3(F2.ug_1)+"/ea). Swap to Common "+A4.fh_1+" to save ~$"+s3(F2.ah_1)+".":V3="High secondary-market scarcity increases build cost.";var Hr=V3,f3=A4!=null,Sn;A4==null?Sn=null:Sn="Swap \u2192 "+A4.fh_1;var n6=Sn;_.i(new y4(Wr,Zt,Ur,S6,Hr,F2.rg_1,f3,n6,F2.qg_1.eh_1,A4==null?null:A4.eh_1,F2.ah_1))}var Tn;n:{var gn;if(N(_,W1)?gn=_.m():gn=!1,gn){Tn=0;break n}for(var Ln=0,o3=_.j();o3.k();){var Vt=o3.l();Vt.fp_1.equals(z8())&&(Ln=Ln+1|0,nn(Ln))}Tn=Ln}var he=Tn,na;n:{var Kr;if(N(_,W1)?Kr=_.m():Kr=!1,Kr){na=0;break n}for(var r6=0,Xr=_.j();Xr.k();){var ce=Xr.l();ce.fp_1.equals(Na())&&(r6=r6+1|0,nn(r6))}na=r6}var T6=na,ra=q1((100-d(he,25)|0)-d(T6,8)|0,20,100);return new Tt(he===0&&G1===0,ra,_,d4,X0.o(),G1,i.o(),w,p)}function sk(n,r,t,a,e,i,u,l,v){v=v===o?d0():v;var f=V(),_=1,h=Y0();if(!e.m()){var c=ni(n,e,i,u),w=_;_=w+1|0;var g;i.m()?g="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":g="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.i(new _n(w,"Assemble Structural Backing",g,"Foundation",!0,e,i,c,An(),new T3(0,0,r,t))),ri(h,e)}if(l.sj_1.equals(S2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,b=Math.max(0,m),y=V(),I=a.j();I.k();){var B=I.l(),C=B.do_1;b<=C&&C<=p&&y.i(B)}var A=y;if(!A.m()){var q=t-p|0,x=t-b|0,j=_;_=j+1|0,f.i(new _n(j,"Brick Courses "+q+"\u2013"+x,"Press firmly to interlock running-bond seams across row "+q+" to "+x,"Rows "+q+"\u2013"+x,!1,A,d0(),ni(n,A,d0(),u),ti(h),new T3(0,b,r,(p-b|0)+1|0))),ri(h,A)}p=b-1|0}else{for(var S=r/16,L=Math.ceil(S),T=_0(N1(L),1),F=t/16,M=Math.ceil(F),D=_0(N1(M),1),G=M0(),U=a.j();U.k();){var z=U.l(),H=E(z.io_1,z.ho_1),X=G.t1(H),Z;if(X==null){var $=V();G.r2(H,$),Z=$}else Z=X;var Y=Z;Y.i(z)}var J=G,K=0;if(K<D)do{var Q=K;K=K+1|0;var e1=H2(vu(65,Q)),n1=0;if(n1<T)n:do{var u1=n1;n1=n1+1|0;var R="Panel "+e1+(u1+1|0),s1=d(u1,16),a1=d(Q,16),i1=r-s1|0,_1=Math.min(16,i1),v1=t-a1|0,k1=Math.min(16,v1),E1=J.t1(E(Q,u1)),f1=E1??d0();if(f1.m())continue n;for(var g1=M0(),B1=f1.j();B1.k();){var h1=B1.l(),p1=h1.bo_1.eh_1,P1=g1.t1(p1),d1;if(P1==null){var M1=V();g1.r2(p1,M1),d1=M1}else d1=P1;var j1=d1;j1.i(h1)}for(var x1=g1.w1(),b1=dk(u),w1=new A3(b1),c1=F0(x1,w1),L1=c1.o()>8?3:2,Z1=iu(c1,L1),i0=0,a0=Z1.j();a0.k();){var n0=a0.l(),V1=i0;i0=V1+1|0;for(var h0=R0(V1),F1=V(),e0=n0.j();e0.k();){var G1=e0.l(),X1=G1.q1();H4(F1,X1)}for(var u0=F1,l0=V(),s0=n0.j();s0.k();){var p0=s0.l(),q0=W().uk_1.t1(p0.p1()),v0=q0==null?null:q0.fh_1;v0==null||l0.i(v0)}var z0=m2(l0," + "),b0=_;_=b0+1|0,f.i(new _n(b0,R+" \xB7 Pass "+(h0+1|0)+"/"+Z1.o(),"Place "+u0.o()+" elements: "+z0,R,!1,u0,d0(),ni(Vn,u0,d0(),u),ti(h),new T3(s1,a1,_1,k1))),ri(h,u0)}}while(n1<T)}while(K<D)}for(var w0=l.sj_1.equals(S2()),c0=M0(),E0=v.j();E0.k();){var B0=E0.l(),r2=B0.uo_1,A2=c0.t1(r2),o0;if(A2==null){var P0=V();c0.r2(r2,P0),o0=P0}else o0=A2;var G0=o0;G0.i(B0)}for(var Q0=c0.w1(),K0=wk,Z0=new A3(K0),T0=F0(Q0,Z0),v2=S1(O1(T0,10)),x2=T0.j();x2.k();){for(var r4=x2.l(),L0=r4.p1(),f2=r4.q1(),o2=H1().pp(L0,w0,l.tj_1.un()!=null),q2=o2.qb(),X0=o2.rb(),z2=new ja(f2),G2=Be(z2),P2=G2.w1(),_2=S1(O1(P2,10)),M2=P2.j();M2.k();){var h2=M2.l(),t4=h2.p1(),p2=h2.q1(),$2=t4.qb(),J0=t4.rb(),W2=W().wn($2,J0),L2=W().xn($2,J0),Q4=new on($2,J0,p2,W().vn($2,J0),W().en($2,J0.eh_1),W2,L2,W2*p2,L2*p2,0);_2.i(Q4)}var dn=gk,wn=new A3(dn),Z4=F0(_2,wn),N4=E(L0,kk(q2,X0,f2,Z4,r,t,h));v2.i(N4)}for(var C4=v2,d4=S1(f.o()+C4.o()|0),z4=V(),F2=C4.j();F2.k();){var A4=F2.l();w0&&A4.zb_1===0&&z4.i(A4)}for(var Wr=z4.j();Wr.k();){var Zt=Wr.l();d4.i(Zt.ac_1(0))}d4.p(f);for(var Ur=V(),S6=C4.j();S6.k();){var V3=S6.l();w0&&V3.zb_1===0||Ur.i(V3)}for(var Hr=Ur.j();Hr.k();){var f3=Hr.l();d4.i(f3.ac_1(0))}for(var Sn=S1(O1(d4,10)),n6=0,Tn=d4.j();Tn.k();){var gn=Tn.l(),Ln=n6;n6=Ln+1|0;var o3=R0(Ln),Vt=gn.qp_1===(o3+1|0)?gn:gn.aq(o3+1|0);Sn.i(Vt)}return Sn}function ni(n,r,t,a){for(var e=M0(),i=r.j();i.k();){var u=i.l(),l=E(u.ao_1,u.bo_1),v=e.t1(l),f=(v??0)+1|0;e.r2(l,f)}if(!t.m()){var _=E(y6(),W().vk_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var w=e.w1(),g=S1(O1(w,10)),k=w.j();k.k();){var p=k.l(),m=p.p1(),b=p.q1(),y=m.qb(),I=m.rb(),B=W().wn(y,I),C=W().xn(y,I),A=W().vn(y,I),q=W().en(y,I.eh_1),x=B*b,j=C*b,S;if(y.mj_1)S=0;else{var L=a.t1(I.eh_1);S=L??0}var T=new on(y,I,b,A,q,B,C,x,j,S);g.i(T)}var F=pk,M=new sr(F);return F0(g,M)}function ur(n){this.bq_1=n}s(ur).ha=function(n,r){return this.bq_1(n,r)},s(ur).compare=function(n,r){return this.ha(n,r)},s(ur).h2=function(){return this.bq_1},s(ur).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(ur).hashCode=function(){return R1(this.h2())};function lr(n){this.cq_1=n}s(lr).ha=function(n,r){return this.cq_1(n,r)},s(lr).compare=function(n,r){return this.ha(n,r)},s(lr).h2=function(){return this.cq_1},s(lr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(lr).hashCode=function(){return R1(this.h2())};function m6(n){this.dq_1=n}s(m6).ha=function(n,r){return this.dq_1(n,r)},s(m6).compare=function(n,r){return this.ha(n,r)},s(m6).h2=function(){return this.dq_1},s(m6).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(m6).hashCode=function(){return R1(this.h2())};function A3(n){this.eq_1=n}s(A3).ha=function(n,r){return this.eq_1(n,r)},s(A3).compare=function(n,r){return this.ha(n,r)},s(A3).h2=function(){return this.eq_1},s(A3).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(A3).hashCode=function(){return R1(this.h2())};function sr(n){this.fq_1=n}s(sr).ha=function(n,r){return this.fq_1(n,r)},s(sr).compare=function(n,r){return this.ha(n,r)},s(sr).h2=function(){return this.fq_1},s(sr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(sr).hashCode=function(){return R1(this.h2())};function vk(n,r){var t=r.q1(),a=n.q1();return C0(t,a)}function fk(n){return function(r,t){var a=n,e;a==null?e=null:e=W().uk_1.t1(a.gq(r,t));var i=e;return i??W().vk_1}}function b8(n,r,t,a,e,i,u,l,v){if(0<=u&&u<n&&(0<=l&&l<r)){var f=d(d(l,n)+u|0,3);t[f]=Qr(t[f]+a*v,0,255),t[f+1|0]=Qr(t[f+1|0]+e*v,0,255),t[f+2|0]=Qr(t[f+2|0]+i*v,0,255)}}function ok(n,r){var t=r.q1(),a=n.q1();return C0(t,a)}function _k(n,r){return W().vk_1}function vv(n,r,t,a,e,i,u,l,v,f){var _=d(l,n)+u|0,h=d((l+f|0)-1|0,n)+((u+v|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return O;var c=W().uk_1.t1(t[_]),w=c??W().vk_1;if(a.ak_1&&!W().en(t3(),w.eh_1))return O;r[_]=!0,r[h]=!0;var g=i._v;i._v=g+1|0,e.i(new S4(g,t3(),w,u,l,v,f,1,u/16|0,l/16|0,W().vn(t3(),w),W().en(t3(),w.eh_1),W().wn(t3(),w),W().xn(t3(),w)))}function hk(n,r){var t=n.pg_1.mj_1,a=r.pg_1.mj_1;return C0(t,a)}function ck(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,u=r.wg_1;e=C0(i,u)}return e}}function ri(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.zn_1,i=n.t1(e),u;if(i==null){var l=n.o();n.r2(e,l),u=l}else u=i}return O}function ti(n){return new Lt(n,n.o())}function dk(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),u=i??99;return C0(e,u)}}function wk(n,r){var t=n.p1(),a=r.p1();return C0(t,a)}function ja(n){this.hq_1=n}s(ja).p2=function(){return this.hq_1.j()},s(ja).iq=function(n){var r=W().uk_1.t1(n.oo_1);return E(n.no_1,r??W().vk_1)},s(ja).q2=function(n){return this.iq(n)};function gk(n,r){var t=r.rg_1,a=n.rg_1;return C0(t,a)}function kk(n,r,t,a,e,i,u){return function(l){return new _n(l,n,r+" ("+t.o()+" parts)","Frame",!0,d0(),d0(),a,ti(u),new T3(0,0,e,i))}}function pk(n,r){var t=r.rg_1,a=n.rg_1;return C0(t,a)}function xt(){}s(xt).jq=function(n,r){if(r.ek_1.pl())return E4.jq(n,r);var t=q1(r.pj_1,16,1024),a=q1(r.qj_1,16,1024),e=uv(this,r),i=rk(this,n,t,a,r),u=tk(this,i,t,a,e,r),l=lv(this,u,t,a,r.xj_1,r.wj_1);return this.kq(l,r.dm(t,a))},s(xt).lq=function(n){return uv(this,n)},s(xt).mq=function(n,r,t,a){return lv(this,n,r,t,a.xj_1,a.wj_1)},s(xt).kq=function(n,r){return nk(this,n,E4.nq(r))};var Vn;function MB(){return Vn}var fv;function Ra(){if(fv)return O;fv=!0,ov=new y8("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),_v=new y8("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),hv=new y8("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var ov,_v,hv;function mk(){return Ra(),[dv(),bk(),wv()]}function ai(){return Ra(),ei==null&&(ei=K4(mk())),ei}var ei;function y8(n,r,t,a,e,i){$1.call(this,n,r),this.qq_1=t,this.rq_1=a,this.sq_1=e,this.tq_1=i}function cv(n,r,t){return g0().cp(r,t.gi_1)}function x3(n,r){var t;return $n(r,44)||$n(r,34)||$n(r,10)||$n(r,13)?t='"'+Xe(r,'"','""')+'"':t=r,t}function qn(){ii=this,this.ch_1=Ea([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,1050),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,326),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,1103),E(65,82),E(49,503),E(10,8),E(9,7),E(236,1062),E(158,158),E(67,80),E(167,1136),E(241,1089)])}s(qn).uq=function(n){var r=this.ch_1.t1(n),t=r??w2().xq(n);return t??n},s(qn).dh=function(n,r){return n.equals(b4())?g0().dp(n,r):this.yq(n)},s(qn).zq=function(n,r){var t;if(n.equals(b4())){var a=g0().er(r),e=a==null?null:a.fr_1;t=e??"3024"}else{var i=_4().dr(n);t=i??n.ej_1}return t},s(qn).yq=function(n){return n.equals(x8())?"3070":n.ej_1},s(qn).jr=function(n,r){return"studcraft_"+n.hi_1+"x"+n.ii_1+"_"+r.sq_1+".csv"},s(qn).bi=function(n,r){if(r.m())return n.pi_1;for(var t=n.pi_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.kr())||a.i(i)}return a},s(qn).yi=function(n,r,t){var a=this.bi(n,t),e=I2();switch(r.y1_1){case 0:var i="Part,Color,Quantity,Is Spare";e.s6(i).t6(10);for(var u=a.j();u.k();){var l=u.l(),v=this.uq(l.qg_1.eh_1),f=m2(f0([x3(this,this.zq(l.pg_1,n.gi_1)),v.toString(),l.rg_1.toString(),"False"]),",");e.s6(f).t6(10)}break;case 1:var _="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";e.s6(_).t6(10);for(var h=a.j();h.k();){var c=h.l(),w=m2(f0(["P",x3(this,this.dh(c.pg_1,n.gi_1)),x3(this,cv(this,c.pg_1,n)),c.qg_1.eh_1.toString(),x3(this,w2().lr(c.qg_1)),c.rg_1.toString(),"New",x3(this,c.sg_1.pr_1),s3(c.vg_1),s3(c.xg_1)]),",");e.s6(w).t6(10)}break;case 2:var g="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";e.s6(g).t6(10);for(var k=a.j();k.k();){var p=k.l(),m=m2(f0([x3(this,this.dh(p.pg_1,n.gi_1)),x3(this,cv(this,p.pg_1,n)),p.qg_1.eh_1.toString(),x3(this,p.qg_1.fh_1),p.rg_1.toString(),x3(this,p.sg_1.or_1),s3(p.ug_1),s3(p.wg_1)]),",");e.s6(m).t6(10)}break;default:mn();break}return e.toString()},s(qn).qr=function(n,r,t,a){return t=t===o?An():t,a===o?this.yi(n,r,t):a.yi.call(this,n,r,t)},s(qn).rr=function(n){var r=I2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.hi_1+" x "+n.ii_1+" studs";r.s6(a).t6(10);var e="Style: "+n.gi_1.sj_1.ur_1;r.s6(e).t6(10);var i="Backing: "+n.gi_1.tj_1.rn_1;r.s6(i).t6(10);var u="Engineering Legality: "+(n.ni_1.yr_1?"100% LEGAL":"Needs Review")+" ("+n.ni_1.zr_1+"/100)";r.s6(u).t6(10);var l="Total Pieces: "+n.qi_1.mk_1+" ("+n.qi_1.nk_1+" unique lots)";r.s6(l).t6(10);var v="Estimated Cost (Pick a Brick New): $"+s3(n.qi_1.fk_1);r.s6(v).t6(10);var f="Estimated Cost (BrickLink Market): $"+s3(n.qi_1.gk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.pi_1.j();h.k();){var c=h.l(),w="- "+this.dh(c.pg_1,n.gi_1)+" ("+g0().hs(c.pg_1,n.gi_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+s3(c.wg_1)+" ["+c.sg_1.pr_1+"]";r.s6(w).t6(10)}return r.toString()};var ii;function q3(){return ii==null&&new qn,ii}function dv(){return Ra(),ov}function bk(){return Ra(),_v}function wv(){return Ra(),hv}function E8(n,r){var t=U4("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:Ql(a);return e??0}function P3(n){this.is_1=n}s(P3).ha=function(n,r){return this.is_1(n,r)},s(P3).compare=function(n,r){return this.ha(n,r)},s(P3).h2=function(){return this.is_1},s(P3).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(P3).hashCode=function(){return R1(this.h2())};function M3(n){this.js_1=n}s(M3).ha=function(n,r){return this.js_1(n,r)},s(M3).compare=function(n,r){return this.ha(n,r)},s(M3).h2=function(){return this.js_1},s(M3).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(M3).hashCode=function(){return R1(this.h2())};function yk(n,r){var t=O0(n,"flash")&&!O0(n,"lite")?0:O0(n,"flash")?1:2,a=O0(r,"flash")&&!O0(r,"lite")?0:O0(r,"flash")?1:2;return C0(t,a)}function Ek(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=O0(r,"preview")||O0(r,"exp")?1:0,u=O0(t,"preview")||O0(t,"exp")?1:0;e=C0(i,u)}return e}}function Bk(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=E8(n3(),t),u=E8(n3(),r);e=C0(i,u)}return e}}function Ik(n,r){var t=O0(n,"preview")?1:0,a=O0(r,"preview")?1:0;return C0(t,a)}function Ck(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=E8(n3(),t),u=E8(n3(),r);e=C0(i,u)}return e}}function Ak(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=O0(r,"flash")?0:1,u=O0(t,"flash")?0:1;e=C0(i,u)}return e}}function vr(){ui=this,this.ks_1=f0(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}s(vr).ls=function(n,r){for(var t=Yr(n),a=V(),e=t.j();e.k();){var i=e.l(),u;if(i!==r&&Xn(i,"gemini")){var l=n3().ks_1,v;n:{var f;if(N(l,W1)?f=l.m():f=!1,f){v=!0;break n}for(var _=l.j();_.k();){var h=_.l();if(O0(i,h)){v=!1;break n}}v=!0}u=v}else u=!1;u&&a.i(i)}for(var c=V(),w=a.j();w.k();){var g=w.l();(O0(g,"flash")||O0(g,"pro"))&&c.i(g)}var k=c,p=yk,m=new P3(p),b=Ek(m),y=new P3(b),I=Bk(y),B=new P3(I),C=F0(k,B);return On(U2(X2(r),C),4)},s(vr).ms=function(n){for(var r=Yr(n),t=V(),a=r.j();a.k();){var e=a.l();Xn(e,"gemini")&&O0(e,"image")&&t.i(e)}var i=t,u=Ik,l=new M3(u),v=Ck(l),f=new M3(v),_=Ak(f),h=new M3(_);return On(F0(i,h),3)},s(vr).ns=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!O0(a,"api key");break;default:t=!1;break}return t},s(vr).os=function(n){var r=U4("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=Zl(a.fa().n(1)),i=H0(a.fa().n(2)),u=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&u===5&&O0(n,"flash")?'{"thinkingBudget":0}':e===2&&u===5?'{"thinkingBudget":128}':null},s(vr).ps=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&h6("per[ _-]?day|free_tier|limit: 0",c6()).e9(r))return null;var t=U4('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:Ql(e),u=me((i??(n===429?10:4))*1e3),l=K2(u,k0(500)),v;return c3(l,new r1(4e4,0))<=0?v=l:v=null,v};var ui;function n3(){return ui==null&&new vr,ui}function li(){si=this,this.qs_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.rs_1=h6("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",c6()),this.ss_1=h6("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",c6()),this.ts_1=h6("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",c6()),this.us_1=h6("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",c6()),this.vs_1=h6("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",c6()),this.ws_1=h6("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",c6())}s(li).xs=function(n){var r=t1(o4(E2(n)?n:o1()));if(I1(r)===0)return!1;var t=Xn(r,"can you",!0)||Xn(r,"could you",!0);if(!t&&this.rs_1.e9(r))return!1;var a=h6("^(can|could) you\\s+",c6()).h9(r,""),e=this.us_1.g9(a),i=e==null?null:e.fa(),u=i==null?null:i.n(1);return this.ss_1.e9(a)||u!=null&&!this.vs_1.e9(u)||this.ts_1.e9(a)||this.ws_1.e9(a)};var si;function xk(){return si==null&&new li,si}var gv;function Sa(){if(gv)return O;gv=!0,kv=new B8("COMMON",0,"Common \xB7 Pick a Brick","Common"),pv=new B8("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),mv=new B8("RARE_RETIRED",2,"Rare / Retired","Rare")}var kv,pv,mv;function qk(){return Sa(),[y0(),S0(),n2()]}function Pk(){return Sa(),vi==null&&(vi=K4(qk())),vi}var vi;function B8(n,r,t,a){$1.call(this,n,r),this.or_1=t,this.pr_1=a}function A1(n,r,t,a,e,i,u,l,v,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=u,this.lh_1=l,this.mh_1=v,this.nh_1=f,this.oh_1=Gn(j7(M7(this.gh_1,16),new r1(255,0))),this.ph_1=Gn(j7(M7(this.gh_1,8),new r1(255,0))),this.qh_1=Gn(j7(this.gh_1,new r1(255,0)));var _=j3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}s(A1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},s(A1).hashCode=function(){var n=this.eh_1;return n=d(n,31)+a2(this.fh_1)|0,n=d(n,31)+this.gh_1.hashCode()|0,n=d(n,31)+this.hh_1.hashCode()|0,n=d(n,31)+W0(this.ih_1)|0,n=d(n,31)+y2(this.jh_1)|0,n=d(n,31)+y2(this.kh_1)|0,n=d(n,31)+y2(this.lh_1)|0,n=d(n,31)+y2(this.mh_1)|0,n=d(n,31)+y2(this.nh_1)|0,n},s(A1).equals=function(n){return this===n?!0:!(!(n instanceof A1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!W4(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!l1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var bv;function Pn(){if(bv)return O;bv=!0,yv=new r3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),Ev=new r3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),Bv=new r3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),Iv=new r3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),Cv=new r3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),Av=new r3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),xv=new r3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),qv=new r3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),Pv=new r3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var yv,Ev,Bv,Iv,Cv,Av,xv,qv,Pv;function Mk(){return Pn(),[Pt(),Ok(),Dk(),C8(),Nk(),zk(),Gk(),Wk(),Xf()]}function fr(){return Pn(),fi==null&&(fi=K4(Mk())),fi}var fi;function r3(n,r,t,a){$1.call(this,n,r),this.at_1=t,this.bt_1=a}var Mv;function z1(){if(Mv)return O;Mv=!0,jv=new U1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),Rv=new U1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),Sv=new U1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),Tv=new U1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),Lv=new U1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),Fv=new U1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),Ov=new U1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),Dv=new U1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),Nv=new U1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),zv=new U1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),Gv=new U1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),Wv=new U1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),Uv=new U1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),Hv=new U1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),Kv=new U1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),Xv=new U1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),Jv=new U1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),$v=new U1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),Yv=new U1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),Qv=new U1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),Zv=new U1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),Vv=new U1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),nf=new U1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),rf=new U1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),tf=new U1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),af=new U1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),ef=new U1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),uf=new U1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),lf=new U1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),sf=new U1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),vf=new U1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),ff=new U1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),of=new U1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),_f=new U1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),hf=new U1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),cf=new U1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),df=new U1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),wf=new U1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),gf=new U1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),kf=new U1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),pf=new U1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),mf=new U1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),bf=new U1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),yf=new U1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),Ef=new U1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),Bf=new U1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),If=new U1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),Cf=new U1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),Af=new U1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),xf=new U1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),qf=new U1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var jv,Rv,Sv,Tv,Lv,Fv,Ov,Dv,Nv,zv,Gv,Wv,Uv,Hv,Kv,Xv,Jv,$v,Yv,Qv,Zv,Vv,nf,rf,tf,af,ef,uf,lf,sf,vf,ff,of,_f,hf,cf,df,wf,gf,kf,pf,mf,bf,yf,Ef,Bf,If,Cf,Af,xf,qf;function jk(){return z1(),[A8(),Mt(),jt(),x8(),t3(),pi(),q8(),R3(),P8(),mi(),Rt(),M8(),bi(),j8(),R8(),y6(),Jf(),$f(),yi(),S8(),Yf(),Qf(),Ei(),Zf(),Vf(),no(),Bi(),T8(),ro(),to(),ao(),eo(),io(),Oa(),b4(),Ii(),uo(),L8(),lo(),so(),vo(),fo(),oo(),_o(),ho(),Uk(),F8(),Ci(),co(),wo(),go()]}function Rk(){return z1(),oi==null&&(oi=K4(jk())),oi}var oi;function U1(n,r,t,a,e,i,u,l,v,f,_,h,c){$1.call(this,n,r),this.ej_1=t,this.fj_1=a,this.gj_1=e,this.hj_1=i,this.ij_1=u,this.jj_1=l,this.kj_1=v,this.lj_1=f,this.mj_1=_,this.nj_1=h,this.oj_1=c}var Pf;function qt(){if(Pf)return O;Pf=!0,Mf=new La("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",A8()),jf=new La("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",Mt()),Rf=new La("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",jt()),Sf=new La("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",P8())}var Mf,jf,Rf,Sf;function Sk(){return qt(),[S3(),Ai(),_r(),S2()]}function Ta(){return qt(),_i==null&&(_i=K4(Sk())),_i}var _i;function La(n,r,t,a,e,i){$1.call(this,n,r),this.ur_1=t,this.vr_1=a,this.wr_1=e,this.xr_1=i}var Tf;function b6(){if(Tf)return O;Tf=!0,Lf=new or("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),Ff=new or("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),Of=new or("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),Df=new or("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),Nf=new or("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),hi==null&&new zf}var Lf,Ff,Of,Df,Nf;function zf(){hi=this,this.ct_1=f0([Mn(),a3(),xi(),ko(),Da()])}var hi;function Tk(){return b6(),hi}function Lk(){return b6(),[Mn(),a3(),xi(),Da(),ko()]}function Gf(){return b6(),ci==null&&(ci=K4(Lk())),ci}var ci;function or(n,r,t,a,e){$1.call(this,n,r),this.rn_1=t,this.sn_1=a,this.tn_1=e}s(or).un=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var Wf;function Fa(){if(Wf)return O;Wf=!0,Uf=new I8("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),Hf=new I8("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),Kf=new I8("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var Uf,Hf,Kf;function Fk(){return Fa(),[qi(),O8(),D8()]}function di(){return Fa(),wi==null&&(wi=K4(Fk())),wi}var wi;function I8(n,r,t,a,e){$1.call(this,n,r),this.ft_1=t,this.gt_1=a,this.ht_1=e}function fn(){gi=this,this.rk_1=f0([new A1(1,"White",new r1(-723724,0),y0(),1,!0,!0,!0,!0,!0),new A1(11,"Black",new r1(-14996940,0),y0(),1,!0,!0,!0,!0,!0),new A1(86,"Light Bluish Gray",new r1(-6249047,0),y0(),1,!0,!0,!0,!1,!1),new A1(85,"Dark Bluish Gray",new r1(-9671064,0),y0(),1.05,!0,!0,!0,!1,!1),new A1(5,"Bright Red",new r1(-3597815,0),y0(),1,!0,!0,!1,!1,!0),new A1(3,"Bright Yellow",new r1(-864969,0),y0(),1,!0,!0,!1,!1,!0),new A1(7,"Bright Blue",new r1(-16755265,0),y0(),1,!0,!0,!1,!1,!0),new A1(6,"Bright Green",new r1(-14452671,0),y0(),1.05,!0,!0,!1,!0,!1),new A1(4,"Bright Orange",new r1(-95720,0),y0(),1.1,!0,!1,!1,!1,!0),new A1(2,"Tan",new r1(-1782370,0),y0(),1.05,!0,!1,!1,!0,!1),new A1(88,"Reddish Brown",new r1(-10999278,0),y0(),1.05,!0,!1,!1,!0,!1),new A1(34,"Lime",new r1(-4462325,0),y0(),1.1,!0,!1,!1,!0,!0),new A1(156,"Medium Azure",new r1(-13193537,0),y0(),1.15,!0,!1,!1,!1,!0),new A1(63,"Dark Blue",new r1(-16108445,0),y0(),1.15,!0,!1,!1,!1,!0),new A1(59,"Dark Red",new r1(-9302513,0),y0(),1.15,!0,!1,!1,!0,!1),new A1(69,"Dark Tan",new r1(-6976909,0),y0(),1.15,!0,!1,!1,!0,!1),new A1(80,"Dark Green",new r1(-15186382,0),y0(),1.15,!0,!1,!1,!0,!1),new A1(110,"Bright Light Orange",new r1(-476355,0),y0(),1.15,!0,!1,!1,!0,!0),new A1(150,"Medium Nougat",new r1(-3379158,0),y0(),1.15,!0,!1,!1,!0,!1),new A1(120,"Dark Brown",new r1(-13295360,0),y0(),1.15,!0,!1,!1,!0,!1),new A1(42,"Medium Blue",new r1(-10841125,0),y0(),1.15,!0,!1,!1,!1,!0),new A1(71,"Magenta",new r1(-7194248,0),y0(),1.2,!0,!1,!1,!1,!0),new A1(104,"Bright Pink",new r1(-1790520,0),y0(),1.2,!0,!1,!1,!1,!0),new A1(89,"Dark Purple",new r1(-12634479,0),y0(),1.2,!0,!1,!1,!1,!0),new A1(39,"Dark Turquoise",new r1(-16740453,0),S0(),1.75,!0,!1,!1,!0,!0),new A1(220,"Coral",new r1(-38513,0),S0(),1.8,!0,!1,!1,!0,!0),new A1(153,"Dark Azure",new r1(-16282679,0),S0(),1.6,!0,!1,!1,!1,!0),new A1(105,"Bright Light Blue",new r1(-6306839,0),S0(),1.65,!0,!1,!1,!1,!0),new A1(103,"Bright Light Yellow",new r1(-4038,0),S0(),1.65,!0,!1,!1,!1,!0),new A1(48,"Sand Green",new r1(-6243156,0),S0(),1.85,!0,!1,!1,!0,!1),new A1(55,"Sand Blue",new r1(-10455903,0),S0(),1.85,!0,!1,!1,!0,!1),new A1(155,"Olive Green",new r1(-6579622,0),S0(),1.8,!0,!1,!1,!0,!1),new A1(154,"Lavender",new r1(-1976851,0),S0(),1.75,!0,!1,!1,!1,!0),new A1(157,"Medium Lavender",new r1(-5474118,0),S0(),1.75,!0,!1,!1,!1,!0),new A1(152,"Light Aqua",new r1(-5389376,0),S0(),1.8,!0,!1,!1,!0,!1),new A1(28,"Nougat",new r1(-3108504,0),S0(),1.85,!0,!1,!1,!0,!1),new A1(90,"Light Nougat",new r1(-600141,0),S0(),1.9,!0,!1,!1,!0,!1),new A1(36,"Bright Yellowish Green",new r1(-11821238,0),S0(),1.6,!0,!1,!1,!0,!1),new A1(115,"Pearl Gold",new r1(-5603538,0),S0(),1.95,!0,!1,!1,!0,!1),new A1(95,"Flat Silver",new r1(-7764088,0),S0(),1.7,!1,!1,!0,!1,!1),new A1(68,"Dark Orange",new r1(-5679872,0),S0(),1.75,!0,!1,!1,!0,!1),new A1(47,"Dark Pink",new r1(-3641184,0),S0(),1.75,!0,!1,!1,!1,!0),new A1(54,"Sand Purple",new r1(-8102268,0),n2(),9.5,!1,!1,!1,!1,!1),new A1(72,"Maersk Blue",new r1(-13266237,0),n2(),11.2,!1,!1,!1,!1,!1),new A1(25,"Salmon",new r1(-888738,0),n2(),8.4,!1,!1,!1,!1,!1),new A1(73,"Medium Violet",new r1(-7106076,0),n2(),7.8,!1,!1,!1,!1,!1),new A1(21,"Chrome Gold",new r1(-4479683,0),n2(),16.5,!1,!1,!1,!1,!1),new A1(99,"Very Light Bluish Gray",new r1(-1645600,0),n2(),6.2,!1,!1,!0,!1,!1)]),this.sk_1=f0([new A1(77,"Pearl Titanium",new r1(-12698567,0),S0(),1.8,!1,!1,!1,!1,!1),new A1(65,"Metallic Gold",new r1(-2380748,0),S0(),1.8,!1,!1,!1,!1,!1),new A1(49,"Very Light Gray",new r1(-1645606,0),n2(),4,!1,!1,!1,!1,!1),new A1(10,"Dark Gray",new r1(-9605540,0),n2(),3,!1,!1,!1,!1,!1),new A1(9,"Light Gray",new r1(-6577763,0),n2(),3,!1,!1,!1,!1,!1),new A1(236,"Vibrant Yellow",new r1(-1320960,0),S0(),1.8,!1,!1,!1,!1,!1),new A1(158,"Yellowish Green",new r1(-2101595,0),S0(),1.7,!1,!1,!1,!1,!1),new A1(67,"Metallic Silver",new r1(-5920332,0),S0(),1.8,!1,!1,!1,!1,!1),new A1(167,"Reddish Orange",new r1(-3519477,0),S0(),1.8,!1,!1,!1,!1,!1),new A1(241,"Warm Tan",new r1(-3366029,0),S0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=U2(this.rk_1,this.sk_1),t=_0(O1(r,10),16),a=en(t),e=r.j();e.k();){var i=e.l(),u=i.eh_1;a.r2(u,i)}n.tk_1=a;for(var l=this,v=_4().it(this.tk_1.u1()),f=_0(O1(v,10),16),_=en(f),h=v.j();h.k();){var c=h.l(),w=c.eh_1;_.r2(w,c)}l.uk_1=ms(this.tk_1,_),this.vk_1=Cn(this.uk_1,11),this.wk_1=Cn(this.uk_1,85);for(var g=this,k=s6(),p=f0([54,72,25,73,21,99]),m=p.j();m.k();){var b=m.l();k.i(E(A8(),b)),k.i(E(R3(),b)),k.i(E(q8(),b)),k.i(E(Rt(),b)),k.i(E(M8(),b))}k.i(E(x8(),21)),k.i(E(t3(),21)),k.i(E(pi(),21)),k.i(E(P8(),21)),k.i(E(mi(),21)),k.i(E(R3(),220)),k.i(E(Rt(),220)),k.i(E(R3(),154)),k.i(E(Rt(),154)),k.i(E(R3(),152)),k.i(E(R3(),95)),k.i(E(M8(),95)),k.i(E(Rt(),115)),k.i(E(R3(),90)),g.xk_1=k.y3()}s(fn).jt=function(){for(var n=this,r=_4().it(this.tk_1.u1()),t=_0(O1(r,10),16),a=en(t),e=r.j();e.k();){var i=e.l(),u=i.eh_1;a.r2(u,i)}n.uk_1=ms(this.tk_1,a)},s(fn).kt=function(n){var r=this.tk_1;return(N(r,r0)?r:o1()).r1(n)},s(fn).en=function(n,r){if(n.equals(j8())||n.equals(y6()))return r===11;if(n.equals(R8()))return P6().rl_1.r(r);if(n.equals(Ii()))return P6().sl_1.r(r);if(n.equals(bi()))return P6().ql_1.r(r);if(n.equals(b4()))return!0;var t=_4().lt(n);return t!=null?t.r(r):!this.xk_1.r(E(n,r))},s(fn).mt=function(n){var r;switch(n.y1_1){case 0:for(var t=this.rk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(n2())||a.i(i)}r=a;break;case 1:for(var u=this.rk_1,l=V(),v=u.j();v.k();){var f=v.l();f.jh_1&&l.i(f)}r=l;break;case 2:for(var _=this.rk_1,h=V(),c=_.j();c.k();){var w=c.l();w.hh_1.equals(y0())&&h.i(w)}r=h;break;case 3:r=this.rk_1;break;case 4:for(var g=this.rk_1,k=V(),p=g.j();p.k();){var m=p.l();m.kh_1&&k.i(m)}r=k;break;case 5:for(var b=this.rk_1,y=V(),I=b.j();I.k();){var B=I.l();B.lh_1&&!B.hh_1.equals(n2())&&y.i(B)}r=y;break;case 6:for(var C=this.rk_1,A=V(),q=C.j();q.k();){var x=q.l();x.mh_1&&A.i(x)}r=A;break;case 7:for(var j=this.rk_1,S=V(),L=j.j();L.k();){var T=L.l();T.nh_1&&S.i(T)}r=S;break;case 8:for(var F=this.rk_1,M=V(),D=F.j();D.k();){var G=D.l();G.hh_1.equals(n2())||M.i(G)}r=M;break;default:mn();break}return r},s(fn).vn=function(n,r){return n.mj_1?y0():!this.en(n,r.eh_1)||r.hh_1.equals(n2())||r.hh_1.equals(S0())&&d(n.hj_1,n.ij_1)>=4?n2():r.hh_1},s(fn).wn=function(n,r){if(n.mj_1)return n.nj_1;var t=r.hh_1.equals(n2())&&d(n.hj_1,n.ij_1)>=2?1.35:1;return F6(n.nj_1*r.ih_1*t,.04)},s(fn).xn=function(n,r){if(n.mj_1)return n.oj_1;var t=r.hh_1.equals(n2())&&d(n.hj_1,n.ij_1)>=2?1.45:1;return F6(n.oj_1*r.ih_1*t,.02)},s(fn).bp=function(n,r){for(var t=this.rk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(y0())&&W().en(r,i.eh_1)&&a.i(i)}var u=a,l;n:{var v=u.j();if(!v.k()){l=null;break n}var f=v.l();if(!v.k()){l=f;break n}var _=f,h=W().on(n,_);do{var c=v.l(),w=W().on(n,c);g4(h,w)>0&&(f=c,h=w)}while(v.k());l=f}var g=l;return g??this.vk_1},s(fn).on=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},s(fn).nn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,u=t-a.th_1,l=e*e+i*i+u*u;return Math.sqrt(l)};var gi;function W(){return gi==null&&new fn,gi}function j3(n,r,t){var a=n/255,e=r/255,i=t/255,u;if(a>.04045){var l=(a+.055)/1.055;u=Math.pow(l,2.4)}else u=a/12.92;a=u;var v;if(e>.04045){var f=(e+.055)/1.055;v=Math.pow(f,2.4)}else v=e/12.92;e=v;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,w=(a*.2126729+e*.7151522+i*.072175)/1,g=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=ki(c),p=ki(w),m=ki(g),b=116*p-16,y=500*(k-p),I=200*(p-m);return new Float32Array([b,y,I])}function ki(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function y0(){return Sa(),kv}function S0(){return Sa(),pv}function n2(){return Sa(),mv}function Pt(){return Pn(),yv}function Ok(){return Pn(),Ev}function Dk(){return Pn(),Bv}function C8(){return Pn(),Iv}function Nk(){return Pn(),Cv}function zk(){return Pn(),Av}function Gk(){return Pn(),xv}function Wk(){return Pn(),qv}function Xf(){return Pn(),Pv}function A8(){return z1(),jv}function Mt(){return z1(),Rv}function jt(){return z1(),Sv}function x8(){return z1(),Tv}function t3(){return z1(),Lv}function pi(){return z1(),Fv}function q8(){return z1(),Ov}function R3(){return z1(),Dv}function P8(){return z1(),Nv}function mi(){return z1(),zv}function Rt(){return z1(),Gv}function M8(){return z1(),Wv}function bi(){return z1(),Uv}function j8(){return z1(),Hv}function R8(){return z1(),Kv}function y6(){return z1(),Xv}function Jf(){return z1(),Jv}function $f(){return z1(),$v}function yi(){return z1(),Yv}function S8(){return z1(),Qv}function Yf(){return z1(),Zv}function Qf(){return z1(),Vv}function Ei(){return z1(),nf}function Zf(){return z1(),rf}function Vf(){return z1(),tf}function no(){return z1(),af}function Bi(){return z1(),ef}function T8(){return z1(),uf}function ro(){return z1(),lf}function to(){return z1(),sf}function ao(){return z1(),vf}function eo(){return z1(),ff}function io(){return z1(),of}function Oa(){return z1(),_f}function b4(){return z1(),hf}function Ii(){return z1(),cf}function uo(){return z1(),df}function L8(){return z1(),wf}function lo(){return z1(),gf}function so(){return z1(),kf}function vo(){return z1(),pf}function fo(){return z1(),mf}function oo(){return z1(),bf}function _o(){return z1(),yf}function ho(){return z1(),Ef}function Uk(){return z1(),Bf}function F8(){return z1(),If}function Ci(){return z1(),Cf}function co(){return z1(),Af}function wo(){return z1(),xf}function go(){return z1(),qf}function S3(){return qt(),Mf}function Ai(){return qt(),jf}function _r(){return qt(),Rf}function S2(){return qt(),Sf}function Mn(){return b6(),Lf}function a3(){return b6(),Ff}function xi(){return b6(),Of}function Da(){return b6(),Df}function ko(){return b6(),Nf}function qi(){return Fa(),Uf}function O8(){return Fa(),Hf}function D8(){return Fa(),Kf}function po(){Pi=this,this.nt_1=f0([new V2("16\xD716",16,16,"Mini"),new V2("24\xD724",24,24,"Compact"),new V2("32\xD732",32,32,"Standard"),new V2("48\xD748",48,48,"Art Wall"),new V2("32\xD748",32,48,"Portrait"),new V2("48\xD732",48,32,"Wide"),new V2("64\xD764",64,64,"Gallery"),new V2("96\xD796",96,96,"Grand"),new V2("128\xD7128",128,128,"Huge"),new V2("256\xD7256",256,256,"Wall"),new V2("512\xD7512",512,512,"Giant"),new V2("1024\xD71024",1024,1024,"Max")])}var Pi;function mo(){return Pi==null&&new po,Pi}function V2(n,r,t,a){mo(),this.ot_1=n,this.pt_1=r,this.qt_1=t,this.rt_1=a}s(V2).toString=function(){return"SizePreset(label="+this.ot_1+", widthStuds="+this.pt_1+", heightStuds="+this.qt_1+", tag="+this.rt_1+")"},s(V2).hashCode=function(){var n=a2(this.ot_1);return n=d(n,31)+this.pt_1|0,n=d(n,31)+this.qt_1|0,n=d(n,31)+a2(this.rt_1)|0,n},s(V2).equals=function(n){return this===n?!0:!(!(n instanceof V2)||this.ot_1!==n.ot_1||this.pt_1!==n.pt_1||this.qt_1!==n.qt_1||this.rt_1!==n.rt_1)};function R4(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?S3():a,e=e===o?Mn():e,i=i===o?Pt():i,u=u===o?An():u,l=l===o?Ba():l,v=v===o?8:v,f=f===o?!0:f,_=_===o?O8():_,h=h===o?!0:h,c=c===o?0:c,w=w===o?1.08:w,g=g===o?1.12:g,k=k===o?hn().st_1:k,this.pj_1=n,this.qj_1=r,this.rj_1=t,this.sj_1=a,this.tj_1=e,this.uj_1=i,this.vj_1=u,this.wj_1=l,this.xj_1=v,this.yj_1=f,this.zj_1=_,this.ak_1=h,this.bk_1=c,this.ck_1=w,this.dk_1=g,this.ek_1=k}s(R4).yt=function(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k){return new R4(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k)},s(R4).dm=function(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k,p){return n=n===o?this.pj_1:n,r=r===o?this.qj_1:r,t=t===o?this.rj_1:t,a=a===o?this.sj_1:a,e=e===o?this.tj_1:e,i=i===o?this.uj_1:i,u=u===o?this.vj_1:u,l=l===o?this.wj_1:l,v=v===o?this.xj_1:v,f=f===o?this.yj_1:f,_=_===o?this.zj_1:_,h=h===o?this.ak_1:h,c=c===o?this.bk_1:c,w=w===o?this.ck_1:w,g=g===o?this.dk_1:g,k=k===o?this.ek_1:k,p===o?this.yt(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k):p.yt.call(this,n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k)},s(R4).toString=function(){return"MosaicConfig(widthStuds="+this.pj_1+", heightStuds="+this.qj_1+", lockAspectRatio="+this.rj_1+", buildStyle="+this.sj_1.toString()+", backingSystem="+this.tj_1.toString()+", palettePreset="+this.uj_1.toString()+", disabledColorIds="+t1(this.vj_1)+", forcedColorSwaps="+t1(this.wj_1)+", colorTolerance="+this.xj_1+", ditheringEnabled="+this.yj_1+", rarityPreference="+this.zj_1.toString()+", enforceLegalConnections="+this.ak_1+", brightness="+this.bk_1+", contrast="+this.ck_1+", saturation="+this.dk_1+", extras="+this.ek_1.toString()+")"},s(R4).hashCode=function(){var n=this.pj_1;return n=d(n,31)+this.qj_1|0,n=d(n,31)+y2(this.rj_1)|0,n=d(n,31)+this.sj_1.hashCode()|0,n=d(n,31)+this.tj_1.hashCode()|0,n=d(n,31)+this.uj_1.hashCode()|0,n=d(n,31)+R1(this.vj_1)|0,n=d(n,31)+R1(this.wj_1)|0,n=d(n,31)+W0(this.xj_1)|0,n=d(n,31)+y2(this.yj_1)|0,n=d(n,31)+this.zj_1.hashCode()|0,n=d(n,31)+y2(this.ak_1)|0,n=d(n,31)+W0(this.bk_1)|0,n=d(n,31)+W0(this.ck_1)|0,n=d(n,31)+W0(this.dk_1)|0,n=d(n,31)+this.ek_1.hashCode()|0,n},s(R4).equals=function(n){return this===n?!0:!(!(n instanceof R4)||this.pj_1!==n.pj_1||this.qj_1!==n.qj_1||this.rj_1!==n.rj_1||!this.sj_1.equals(n.sj_1)||!this.tj_1.equals(n.tj_1)||!this.uj_1.equals(n.uj_1)||!l1(this.vj_1,n.vj_1)||!l1(this.wj_1,n.wj_1)||!l1(this.xj_1,n.xj_1)||this.yj_1!==n.yj_1||!this.zj_1.equals(n.zj_1)||this.ak_1!==n.ak_1||!l1(this.bk_1,n.bk_1)||!l1(this.ck_1,n.ck_1)||!l1(this.dk_1,n.dk_1)||!this.ek_1.equals(n.ek_1))};function S4(n,r,t,a,e,i,u,l,v,f,_,h,c,w){this.zn_1=n,this.ao_1=r,this.bo_1=t,this.co_1=a,this.do_1=e,this.eo_1=i,this.fo_1=u,this.go_1=l,this.ho_1=v,this.io_1=f,this.jo_1=_,this.ko_1=h,this.lo_1=c,this.mo_1=w}s(S4).toString=function(){return"PlacedPiece(id="+this.zn_1+", part="+this.ao_1.toString()+", color="+this.bo_1.toString()+", x="+this.co_1+", y="+this.do_1+", width="+this.eo_1+", height="+this.fo_1+", layer="+this.go_1+", moduleCol="+this.ho_1+", moduleRow="+this.io_1+", rarityTier="+this.jo_1.toString()+", isColorLegal="+this.ko_1+", pabUnitPrice="+this.lo_1+", blUnitPrice="+this.mo_1+")"},s(S4).hashCode=function(){var n=this.zn_1;return n=d(n,31)+this.ao_1.hashCode()|0,n=d(n,31)+this.bo_1.hashCode()|0,n=d(n,31)+this.co_1|0,n=d(n,31)+this.do_1|0,n=d(n,31)+this.eo_1|0,n=d(n,31)+this.fo_1|0,n=d(n,31)+this.go_1|0,n=d(n,31)+this.ho_1|0,n=d(n,31)+this.io_1|0,n=d(n,31)+this.jo_1.hashCode()|0,n=d(n,31)+y2(this.ko_1)|0,n=d(n,31)+W0(this.lo_1)|0,n=d(n,31)+W0(this.mo_1)|0,n},s(S4).equals=function(n){return this===n?!0:!(!(n instanceof S4)||this.zn_1!==n.zn_1||!this.ao_1.equals(n.ao_1)||!this.bo_1.equals(n.bo_1)||this.co_1!==n.co_1||this.do_1!==n.do_1||this.eo_1!==n.eo_1||this.fo_1!==n.fo_1||this.go_1!==n.go_1||this.ho_1!==n.ho_1||this.io_1!==n.io_1||!this.jo_1.equals(n.jo_1)||this.ko_1!==n.ko_1||!l1(this.lo_1,n.lo_1)||!l1(this.mo_1,n.mo_1))};function jn(n,r,t,a){a=a===o?y6():a,this.zt_1=n,this.au_1=r,this.bu_1=t,this.cu_1=a}s(jn).toString=function(){return"TechnicPinConnection(xStud="+this.zt_1+", yStud="+this.au_1+", isHorizontalSeam="+this.bu_1+", part="+this.cu_1.toString()+")"},s(jn).hashCode=function(){var n=W0(this.zt_1);return n=d(n,31)+W0(this.au_1)|0,n=d(n,31)+y2(this.bu_1)|0,n=d(n,31)+this.cu_1.hashCode()|0,n},s(jn).equals=function(n){return this===n?!0:!(!(n instanceof jn)||!l1(this.zt_1,n.zt_1)||!l1(this.au_1,n.au_1)||this.bu_1!==n.bu_1||!this.cu_1.equals(n.cu_1))};var bo;function Mi(){if(bo)return O;bo=!0,yo=new N8("PASS",0),Eo=new N8("WARNING",1),Bo=new N8("ERROR",2)}var yo,Eo,Bo;function N8(n,r){$1.call(this,n,r)}var Io;function St(){if(Io)return O;Io=!0,Co=new hr("FOUNDATION",0,"Foundation & Support"),Ao=new hr("TECHNIC_JOINTS",1,"Technic Pin Joints"),xo=new hr("SEAM_STAGGER",2,"Seam Interlocking"),qo=new hr("COLLISION_TOLERANCE",3,"Geometry & Stress"),Po=new hr("COLOR_LEGALITY",4,"Official Mold & Color"),Mo=new hr("RARITY_COST",5,"Rarity & Cost Impact")}var Co,Ao,xo,qo,Po,Mo;function hr(n,r,t){$1.call(this,n,r),this.fu_1=t}function y4(n,r,t,a,e,i,u,l,v,f,_){i=i===o?0:i,u=u===o?!1:u,l=l===o?null:l,v=v===o?null:v,f=f===o?null:f,_=_===o?0:_,this.ep_1=n,this.fp_1=r,this.gp_1=t,this.hp_1=a,this.ip_1=e,this.jp_1=i,this.kp_1=u,this.lp_1=l,this.mp_1=v,this.np_1=f,this.op_1=_}s(y4).toString=function(){return"ValidationIssue(id="+this.ep_1+", severity="+this.fp_1.toString()+", category="+this.gp_1.toString()+", title="+this.hp_1+", detail="+this.ip_1+", affectedCount="+this.jp_1+", canAutoFix="+this.kp_1+", suggestedFixLabel="+this.lp_1+", sourceColorId="+this.mp_1+", suggestedColorId="+this.np_1+", estimatedSavingsUsd="+this.op_1+")"},s(y4).hashCode=function(){var n=a2(this.ep_1);return n=d(n,31)+this.fp_1.hashCode()|0,n=d(n,31)+this.gp_1.hashCode()|0,n=d(n,31)+a2(this.hp_1)|0,n=d(n,31)+a2(this.ip_1)|0,n=d(n,31)+this.jp_1|0,n=d(n,31)+y2(this.kp_1)|0,n=d(n,31)+(this.lp_1==null?0:a2(this.lp_1))|0,n=d(n,31)+(this.mp_1==null?0:this.mp_1)|0,n=d(n,31)+(this.np_1==null?0:this.np_1)|0,n=d(n,31)+W0(this.op_1)|0,n},s(y4).equals=function(n){return this===n?!0:!(!(n instanceof y4)||this.ep_1!==n.ep_1||!this.fp_1.equals(n.fp_1)||!this.gp_1.equals(n.gp_1)||this.hp_1!==n.hp_1||this.ip_1!==n.ip_1||this.jp_1!==n.jp_1||this.kp_1!==n.kp_1||this.lp_1!=n.lp_1||this.mp_1!=n.mp_1||this.np_1!=n.np_1||!l1(this.op_1,n.op_1))};function Tt(n,r,t,a,e,i,u,l,v){this.yr_1=n,this.zr_1=r,this.as_1=t,this.bs_1=a,this.cs_1=e,this.ds_1=i,this.es_1=u,this.fs_1=l,this.gs_1=v}s(Tt).toString=function(){return"ValidationReport(isFullyLegal="+this.yr_1+", scorePercent="+this.zr_1+", checks="+t1(this.as_1)+", rarePieceCount="+this.bs_1+", illegalPieceCount="+this.cs_1+", weakSeamCount="+this.ds_1+", technicPinCount="+this.es_1+", moduleCols="+this.fs_1+", moduleRows="+this.gs_1+")"},s(Tt).hashCode=function(){var n=y2(this.yr_1);return n=d(n,31)+this.zr_1|0,n=d(n,31)+R1(this.as_1)|0,n=d(n,31)+this.bs_1|0,n=d(n,31)+this.cs_1|0,n=d(n,31)+this.ds_1|0,n=d(n,31)+this.es_1|0,n=d(n,31)+this.fs_1|0,n=d(n,31)+this.gs_1|0,n},s(Tt).equals=function(n){return this===n?!0:!(!(n instanceof Tt)||this.yr_1!==n.yr_1||this.zr_1!==n.zr_1||!l1(this.as_1,n.as_1)||this.bs_1!==n.bs_1||this.cs_1!==n.cs_1||this.ds_1!==n.ds_1||this.es_1!==n.es_1||this.fs_1!==n.fs_1||this.gs_1!==n.gs_1)};function on(n,r,t,a,e,i,u,l,v,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=u,this.wg_1=l,this.xg_1=v,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}s(on).kr=function(){return this.pg_1.ej_1+"_"+this.qg_1.eh_1},s(on).gu=function(n,r,t,a,e,i,u,l,v,f,_,h,c){return new on(n,r,t,a,e,i,u,l,v,f,_,h,c)},s(on).hu=function(n,r,t,a,e,i,u,l,v,f,_,h,c,w){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,u=u===o?this.vg_1:u,l=l===o?this.wg_1:l,v=v===o?this.xg_1:v,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,w===o?this.gu(n,r,t,a,e,i,u,l,v,f,_,h,c):w.gu.call(this,n,r,t,a,e,i,u,l,v,f,_,h,c)},s(on).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+Q2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},s(on).hashCode=function(){var n=this.pg_1.hashCode();return n=d(n,31)+this.qg_1.hashCode()|0,n=d(n,31)+this.rg_1|0,n=d(n,31)+this.sg_1.hashCode()|0,n=d(n,31)+y2(this.tg_1)|0,n=d(n,31)+W0(this.ug_1)|0,n=d(n,31)+W0(this.vg_1)|0,n=d(n,31)+W0(this.wg_1)|0,n=d(n,31)+W0(this.xg_1)|0,n=d(n,31)+this.yg_1|0,n=d(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=d(n,31)+W0(this.ah_1)|0,n=d(n,31)+this.bh_1|0,n},s(on).equals=function(n){return this===n?!0:!(!(n instanceof on)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!l1(this.ug_1,n.ug_1)||!l1(this.vg_1,n.vg_1)||!l1(this.wg_1,n.wg_1)||!l1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!l1(this.zg_1,n.zg_1)||!l1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function T3(n,r,t,a){this.iu_1=n,this.ju_1=r,this.ku_1=t,this.lu_1=a}s(T3).toString=function(){return"StepFocusRegion(startX="+this.iu_1+", startY="+this.ju_1+", width="+this.ku_1+", height="+this.lu_1+")"},s(T3).hashCode=function(){var n=this.iu_1;return n=d(n,31)+this.ju_1|0,n=d(n,31)+this.ku_1|0,n=d(n,31)+this.lu_1|0,n},s(T3).equals=function(n){return this===n?!0:!(!(n instanceof T3)||this.iu_1!==n.iu_1||this.ju_1!==n.ju_1||this.ku_1!==n.ku_1||this.lu_1!==n.lu_1)};function Hk(n){return function(r){return r.q1()<n.nu_1}}function Kk(n){return n.p1()}function Lt(n,r){V6.call(this),this.mu_1=n,this.nu_1=r}s(Lt).o=function(){return this.nu_1},s(Lt).ou=function(n){var r=this.mu_1.t1(n);return(r??2147483647)<this.nu_1},s(Lt).r=function(n){return n!=null&&typeof n=="number"?this.ou(n!=null&&typeof n=="number"?n:o1()):!1},s(Lt).j=function(){var n=uu(this.mu_1.w1()),r=Wh(n,Hk(this));return lu(r,Kk).j()};function _n(n,r,t,a,e,i,u,l,v,f){this.qp_1=n,this.rp_1=r,this.sp_1=t,this.tp_1=a,this.up_1=e,this.vp_1=i,this.wp_1=u,this.xp_1=l,this.yp_1=v,this.zp_1=f}s(_n).pu=function(n,r,t,a,e,i,u,l,v,f){return new _n(n,r,t,a,e,i,u,l,v,f)},s(_n).aq=function(n,r,t,a,e,i,u,l,v,f,_){return n=n===o?this.qp_1:n,r=r===o?this.rp_1:r,t=t===o?this.sp_1:t,a=a===o?this.tp_1:a,e=e===o?this.up_1:e,i=i===o?this.vp_1:i,u=u===o?this.wp_1:u,l=l===o?this.xp_1:l,v=v===o?this.yp_1:v,f=f===o?this.zp_1:f,_===o?this.pu(n,r,t,a,e,i,u,l,v,f):_.pu.call(this,n,r,t,a,e,i,u,l,v,f)},s(_n).toString=function(){return"BuildStep(stepNumber="+this.qp_1+", title="+this.rp_1+", subtitle="+this.sp_1+", panelTag="+this.tp_1+", isStructuralStep="+this.up_1+", newPieces="+t1(this.vp_1)+", newPins="+t1(this.wp_1)+", stepParts="+t1(this.xp_1)+", previousPieceIds="+t1(this.yp_1)+", focusRegion="+this.zp_1.toString()+")"},s(_n).hashCode=function(){var n=this.qp_1;return n=d(n,31)+a2(this.rp_1)|0,n=d(n,31)+a2(this.sp_1)|0,n=d(n,31)+a2(this.tp_1)|0,n=d(n,31)+y2(this.up_1)|0,n=d(n,31)+R1(this.vp_1)|0,n=d(n,31)+R1(this.wp_1)|0,n=d(n,31)+R1(this.xp_1)|0,n=d(n,31)+R1(this.yp_1)|0,n=d(n,31)+this.zp_1.hashCode()|0,n},s(_n).equals=function(n){return this===n?!0:!(!(n instanceof _n)||this.qp_1!==n.qp_1||this.rp_1!==n.rp_1||this.sp_1!==n.sp_1||this.tp_1!==n.tp_1||this.up_1!==n.up_1||!l1(this.vp_1,n.vp_1)||!l1(this.wp_1,n.wp_1)||!l1(this.xp_1,n.xp_1)||!l1(this.yp_1,n.yp_1)||!this.zp_1.equals(n.zp_1))};function Ft(n,r,t,a,e,i,u,l,v,f,_,h){this.fk_1=n,this.gk_1=r,this.hk_1=t,this.ik_1=a,this.jk_1=e,this.kk_1=i,this.lk_1=u,this.mk_1=l,this.nk_1=v,this.ok_1=f,this.pk_1=_,this.qk_1=h}s(Ft).toString=function(){return"PricingSummary(pabTotalUsd="+this.fk_1+", blTotalUsd="+this.gk_1+", surfaceElementsPabUsd="+this.hk_1+", structuralBackingPabUsd="+this.ik_1+", rarePremiumPabUsd="+this.jk_1+", multiPlateSavingsUsd="+this.kk_1+", costPerStudPabUsd="+this.lk_1+", totalPieces="+this.mk_1+", uniqueLots="+this.nk_1+", commonPercent="+this.ok_1+", uncommonPercent="+this.pk_1+", rarePercent="+this.qk_1+")"},s(Ft).hashCode=function(){var n=W0(this.fk_1);return n=d(n,31)+W0(this.gk_1)|0,n=d(n,31)+W0(this.hk_1)|0,n=d(n,31)+W0(this.ik_1)|0,n=d(n,31)+W0(this.jk_1)|0,n=d(n,31)+W0(this.kk_1)|0,n=d(n,31)+W0(this.lk_1)|0,n=d(n,31)+this.mk_1|0,n=d(n,31)+this.nk_1|0,n=d(n,31)+this.ok_1|0,n=d(n,31)+this.pk_1|0,n=d(n,31)+this.qk_1|0,n},s(Ft).equals=function(n){return this===n?!0:!(!(n instanceof Ft)||!l1(this.fk_1,n.fk_1)||!l1(this.gk_1,n.gk_1)||!l1(this.hk_1,n.hk_1)||!l1(this.ik_1,n.ik_1)||!l1(this.jk_1,n.jk_1)||!l1(this.kk_1,n.kk_1)||!l1(this.lk_1,n.lk_1)||this.mk_1!==n.mk_1||this.nk_1!==n.nk_1||this.ok_1!==n.ok_1||this.pk_1!==n.pk_1||this.qk_1!==n.qk_1)};function L3(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k,p,m){c=c===o?null:c,w=w===o?null:w,g=g===o?null:g,k=k===o?null:k,p=p===o?0:p,m=m===o?d0():m,this.gi_1=n,this.hi_1=r,this.ii_1=t,this.ji_1=a,this.ki_1=e,this.li_1=i,this.mi_1=u,this.ni_1=l,this.oi_1=v,this.pi_1=f,this.qi_1=_,this.ri_1=h,this.si_1=c,this.ti_1=w,this.ui_1=g,this.vi_1=k,this.wi_1=p,this.xi_1=m}s(L3).qu=function(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k,p,m){return new L3(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k,p,m)},s(L3).ru=function(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k,p,m,b){return n=n===o?this.gi_1:n,r=r===o?this.hi_1:r,t=t===o?this.ii_1:t,a=a===o?this.ji_1:a,e=e===o?this.ki_1:e,i=i===o?this.li_1:i,u=u===o?this.mi_1:u,l=l===o?this.ni_1:l,v=v===o?this.oi_1:v,f=f===o?this.pi_1:f,_=_===o?this.qi_1:_,h=h===o?this.ri_1:h,c=c===o?this.si_1:c,w=w===o?this.ti_1:w,g=g===o?this.ui_1:g,k=k===o?this.vi_1:k,p=p===o?this.wi_1:p,m=m===o?this.xi_1:m,b===o?this.qu(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k,p,m):b.qu.call(this,n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k,p,m)},s(L3).toString=function(){return"MosaicResult(config="+this.gi_1.toString()+", widthStuds="+this.hi_1+", heightStuds="+this.ii_1+", studColorIds="+t1(this.ji_1)+", pieces="+t1(this.ki_1)+", backingPieces="+t1(this.li_1)+", technicPins="+t1(this.mi_1)+", validationReport="+this.ni_1.toString()+", buildSteps="+t1(this.oi_1)+", bomLines="+t1(this.pi_1)+", pricing="+this.qi_1.toString()+", colorNumberMap="+t1(this.ri_1)+", setReport="+Q2(this.si_1)+", emptyStuds="+t1(this.ti_1)+", plateColorId="+this.ui_1+", plateStuds="+t1(this.vi_1)+", plateSkipped="+this.wi_1+", framePieces="+t1(this.xi_1)+")"},s(L3).hashCode=function(){var n=this.gi_1.hashCode();return n=d(n,31)+this.hi_1|0,n=d(n,31)+this.ii_1|0,n=d(n,31)+R1(this.ji_1)|0,n=d(n,31)+R1(this.ki_1)|0,n=d(n,31)+R1(this.li_1)|0,n=d(n,31)+R1(this.mi_1)|0,n=d(n,31)+this.ni_1.hashCode()|0,n=d(n,31)+R1(this.oi_1)|0,n=d(n,31)+R1(this.pi_1)|0,n=d(n,31)+this.qi_1.hashCode()|0,n=d(n,31)+R1(this.ri_1)|0,n=d(n,31)+(this.si_1==null?0:R1(this.si_1))|0,n=d(n,31)+(this.ti_1==null?0:R1(this.ti_1))|0,n=d(n,31)+(this.ui_1==null?0:this.ui_1)|0,n=d(n,31)+(this.vi_1==null?0:R1(this.vi_1))|0,n=d(n,31)+this.wi_1|0,n=d(n,31)+R1(this.xi_1)|0,n},s(L3).equals=function(n){return this===n?!0:!(!(n instanceof L3)||!this.gi_1.equals(n.gi_1)||this.hi_1!==n.hi_1||this.ii_1!==n.ii_1||!l1(this.ji_1,n.ji_1)||!l1(this.ki_1,n.ki_1)||!l1(this.li_1,n.li_1)||!l1(this.mi_1,n.mi_1)||!this.ni_1.equals(n.ni_1)||!l1(this.oi_1,n.oi_1)||!l1(this.pi_1,n.pi_1)||!this.qi_1.equals(n.qi_1)||!l1(this.ri_1,n.ri_1)||!l1(this.si_1,n.si_1)||!l1(this.ti_1,n.ti_1)||this.ui_1!=n.ui_1||!l1(this.vi_1,n.vi_1)||this.wi_1!==n.wi_1||!l1(this.xi_1,n.xi_1))};function F3(){return Mi(),yo}function Na(){return Mi(),Eo}function z8(){return Mi(),Bo}function Xk(){return St(),Co}function ji(){return St(),Ao}function jo(){return St(),xo}function Jk(){return St(),qo}function $k(){return St(),Po}function Ro(){return St(),Mo}function Ri(n,r){if((n.tu_1+r|0)<=n.su_1.length)return O;for(var t=d(n.su_1.length,2);t<(n.tu_1+r|0);)t=d(t,2);n.su_1=G7(n.su_1,t)}function N2(n){n=n===o?4096:n,this.su_1=new Int8Array(_0(n,16)),this.tu_1=0}s(N2).uu=function(n){Ri(this,1);var r=this.su_1,t=this.tu_1;this.tu_1=t+1|0,r[t]=u4(n)},s(N2).vu=function(n){this.uu(n),this.uu(n>>>8|0)},s(N2).wu=function(n){this.vu(n),this.vu(n>>>16|0)},s(N2).xu=function(n){this.uu(n>>>24|0),this.uu(n>>>16|0),this.uu(n>>>8|0),this.uu(n)},s(N2).yu=function(n,r,t){Ri(this,t-r|0);var a=this.su_1,e=this.tu_1,i=n;i2(i,a,e,r,t),this.tu_1=this.tu_1+(t-r|0)|0},s(N2).zu=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.yu(n,r,t),e=O):e=a.yu.call(this,n,r,t),e},s(N2).av=function(n){Ri(this,n.length);for(var r=0,t=n.length;r<t;){var a=C1(n,r);r=r+1|0;var e=this.su_1,i=this.tu_1;this.tu_1=i+1|0;var u=j2(a);e[i]=u4(u)}},s(N2).bv=function(){return G7(this.su_1,this.tu_1)};function za(){Si=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var u=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.cv_1=t}s(za).dv=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.cv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},s(za).ev=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.dv(n,r,t):a.dv.call(this,n,r,t)},s(za).fv=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,u=Math.min(e,i);a<u;){var l=r,v=a;a=v+1|0,r=l+(n[v]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var Si;function Ti(){return Si==null&&new za,Si}function Ot(n){this.gv_1=n,this.hv_1=0,this.iv_1=0}s(Ot).jv=function(n,r){for(this.hv_1=this.hv_1|n<<this.iv_1,this.iv_1=this.iv_1+r|0;this.iv_1>=8;)this.gv_1.uu(this.hv_1),this.hv_1=this.hv_1>>>8|0,this.iv_1=this.iv_1-8|0},s(Ot).kv=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.jv(t,r)},s(Ot).lv=function(n){var r;return n<144?(this.kv(48+n|0,8),r=O):n<256?(this.kv((400+n|0)-144|0,9),r=O):n<280?(this.kv(n-256|0,7),r=O):(this.kv((192+n|0)-280|0,8),r=O),r},s(Ot).mv=function(){this.iv_1>0&&(this.gv_1.uu(this.hv_1),this.hv_1=0,this.iv_1=0)};function Yk(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.pv_1[e]<=r?t=e:a=e-1|0}return t}function So(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function To(n,r,t,a){if((a+2|0)>=n.length)return O;var e=So(n,a);r[a&32767]=t[e],t[e]=a}function G8(){Li=this;var n=this;n.nv_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.ov_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.pv_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.qv_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),u=cr().nv_1.length-1|0;if(0<=u)do{var l=u;u=u+-1|0;var v;if(l===28)v=258;else{var f=(cr().nv_1[l]+(1<<cr().ov_1[l])|0)-1|0;v=Math.min(258,f)}var _=v,h=cr().nv_1[l];if(h<=_)do{var c=h;h=h+1|0,i[c]=l}while(c!==_)}while(0<=u);i[258]=28,e.rv_1=i}s(G8).sv=function(n){var r=new N2((n.length/3|0)+64|0),t=new Ot(r);t.jv(1,1),t.jv(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,u=new Int32Array(32768),l=0;l<n.length;){var v=0,f=0;if((l+2|0)<n.length){var _=i[So(n,l)],h=24,c=n.length-l|0,w=Math.min(258,c);n:for(;;){var g;if(_>=0&&(l-_|0)<=32768){var k=h;h=k-1|0,g=k>0}else g=!1;if(!g)break n;if(v===0||n[_+v|0]===n[l+v|0]){for(var p=0;p<w&&n[_+p|0]===n[l+p|0];)p=p+1|0;if(p>v&&(v=p,f=l-_|0,p===w))break n}var m=u[_&32767];if(m>=_)break n;_=m}}if(v>=3){var b=this.rv_1[v];t.lv(257+b|0),this.ov_1[b]>0&&t.jv(v-this.nv_1[b]|0,this.ov_1[b]);var y=Yk(this,f);t.kv(y,5),this.qv_1[y]>0&&t.jv(f-this.pv_1[y]|0,this.qv_1[y]);for(var I=v>64?8:1,B=0;B<v;)To(n,u,i,l+B|0),B=B+I|0;l=l+v|0}else t.lv(n[l]&255),To(n,u,i,l),l=l+1|0}return t.lv(256),t.mv(),r.bv()},s(G8).tv=function(n){var r=new N2((n.length/3|0)+64|0);return r.uu(120),r.uu(1),r.zu(this.sv(n)),r.xu(Ti().fv(n)),r.bv()};var Li;function cr(){return Li==null&&new G8,Li}function W8(){}s(W8).uv=function(n){var r,t,a,e;if(I1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var u=0;u<I1(n);){var l=O2(n,u);u=u+1|0;var v,f,_,h;if(_w(l)?h=j2(l)<128:h=!1,h?_=!0:_=l===46,_?f=!0:f=l===95,f?v=!0:v=l===45,!v){i=!1;break n}}i=!0}r=i}else r=!1;return r},s(W8).vv=function(n){for(var r=S1(O1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.i(e)}if(t6(r).o()!==n.o()){var i="Duplicate ZIP entry";throw m1(t1(i))}for(var u=new N2(65536),l=new N2(1024),v=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.uv(h)){var w="Unsafe ZIP entry name";throw m1(t1(w))}var g=cr().sv(c),k=Ti().ev(c),p=u.tu_1;u.wu(67324752),u.vu(20),u.vu(0),u.vu(8),u.vu(0),u.vu(v),u.wu(k),u.wu(g.length),u.wu(c.length),u.vu(h.length),u.vu(0),u.av(h),u.zu(g),l.wu(33639248),l.vu(45),l.vu(20),l.vu(0),l.vu(8),l.vu(0),l.vu(v),l.wu(k),l.wu(g.length),l.wu(c.length),l.vu(h.length),l.vu(0),l.vu(0),l.vu(0),l.vu(0),l.wu(0),l.wu(p),l.av(h)}var m=u.tu_1,b=l.bv();return u.zu(b),u.wu(101010256),u.vu(0),u.vu(0),u.vu(n.o()),u.vu(n.o()),u.wu(b.length),u.wu(m),u.vu(0),u.bv()};var Fi;function jB(){return Fi}function U8(n,r,t){var a=new N2(t.length+4|0);a.av(r),a.zu(t);var e=a.bv();n.xu(t.length),n.zu(e),n.xu(Ti().ev(e))}function Oi(){}s(Oi).wv=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===d(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var u="Failed requirement.";throw m1(t1(u))}var l=new Int8Array(d(n+1|0,r)),v=0;if(v<r)do{var f=v;v=v+1|0;var _=d(f,n+1|0)+1|0,h=d(f,n),c=d(f+1|0,n),w=a;i2(w,l,_,h,c)}while(v<r);for(var g=new N2((l.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var b=k[p];p=p+1|0,g.uu(b)}var y=new N2(13);y.xu(n),y.xu(r),y.uu(8),y.uu(3),y.uu(0),y.uu(0),y.uu(0),U8(g,"IHDR",y.bv());for(var I=new N2(d(t.length,3)),B=0,C=t.length;B<C;){var A=t[B];B=B+1|0,I.uu(A>>>16|0),I.uu(A>>>8|0),I.uu(A)}return U8(g,"PLTE",I.bv()),U8(g,"IDAT",cr().tv(l)),U8(g,"IEND",new Int8Array(0)),g.bv()};var Di;function RB(){return Di}var Lo;function H8(){if(Lo)return O;Lo=!0,Fo=new zi("BORDER",0,"Border","B"),Oo=new zi("REDUCE",1,"Reduce image","R")}var Fo,Oo;function Qk(){return H8(),[Qi(),Wa()]}function Zk(){return H8(),Ni==null&&(Ni=K4(Qk())),Ni}var Ni;function zi(n,r,t,a){$1.call(this,n,r),this.zv_1=t,this.aw_1=a}var Do;function K8(){if(Do)return O;Do=!0,No=new Wi("FIT",0,"Fit whole image","F"),zo=new Wi("CROP",1,"Crop to fill","C")}var No,zo;function Vk(){return K8(),[n_(),r_()]}function np(){return K8(),Gi==null&&(Gi=K4(Vk())),Gi}var Gi;function Wi(n,r,t,a){$1.call(this,n,r),this.dw_1=t,this.ew_1=a}function J4(n,r,t,a){this.fw_1=n,this.gw_1=r,this.hw_1=t,this.iw_1=a}s(J4).jw=function(){return d(this.hw_1,this.iw_1)},s(J4).kw=function(n,r){return n>=this.fw_1&&r>=this.gw_1&&n<(this.fw_1+this.hw_1|0)&&r<(this.gw_1+this.iw_1|0)},s(J4).toString=function(){return"StudRect(x="+this.fw_1+", y="+this.gw_1+", w="+this.hw_1+", h="+this.iw_1+")"},s(J4).hashCode=function(){var n=this.fw_1;return n=d(n,31)+this.gw_1|0,n=d(n,31)+this.hw_1|0,n=d(n,31)+this.iw_1|0,n},s(J4).equals=function(n){return this===n?!0:!(!(n instanceof J4)||this.fw_1!==n.fw_1||this.gw_1!==n.gw_1||this.hw_1!==n.hw_1||this.iw_1!==n.iw_1)};function Go(n,r,t,a){var e=_0(a-4|0,0);if((r+t|0)<=e)return E(r,t);var i=d(r,e)/(r+t|0)|0;return E(i,t2(e-i|0,t))}function Wo(){this.lw_1=40,this.mw_1=4}var Uo;function SB(){return Uo}function T4(n,r,t,a,e,i,u,l){n=n===o?Qi():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,u=u===o?n_():u,l=l===o?null:l,this.nw_1=n,this.ow_1=r,this.pw_1=t,this.qw_1=a,this.rw_1=e,this.sw_1=i,this.tw_1=u,this.uw_1=l}s(T4).pl=function(){return this.ow_1>0||this.pw_1>0||this.qw_1>0||this.rw_1>0},s(T4).vw=function(n,r,t,a,e){var i=Go(this,this.rw_1,this.pw_1,n),u=i.qb(),l=i.rb(),v=Go(this,this.ow_1,this.qw_1,r),f=v.qb(),_=v.rb(),h=(n-u|0)-l|0,c=(r-f|0)-_|0;if(this.tw_1.equals(r_())||t<=0||a<=0)return new J4(u,f,h,c);var w=k0(t),g=e?6:1,k=R2(w,k0(g)),p=k0(a),m=e?5:1,b=R2(p,k0(m)),y=h,I=R2(me(h),b),B=R2(I,k0(2)),C=K2(B,k),A=R2(k,k0(2)),q=Gn(i4(C,A));if(q>c){q=c;var x=R2(me(c),k),j=R2(x,k0(2)),S=K2(j,b),L=R2(b,k0(2));y=Gn(i4(S,L))}return y=q1(y,1,h),q=q1(q,1,c),new J4(u+((h-y|0)/2|0)|0,f+((c-q|0)/2|0)|0,y,q)},s(T4).ww=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.vw(n,r,t,a,e):i.vw.call(this,n,r,t,a,e)},s(T4).xw=function(n,r,t,a,e,i,u,l){return new T4(n,r,t,a,e,i,u,l)},s(T4).yw=function(n,r,t,a,e,i,u,l,v){return n=n===o?this.nw_1:n,r=r===o?this.ow_1:r,t=t===o?this.pw_1:t,a=a===o?this.qw_1:a,e=e===o?this.rw_1:e,i=i===o?this.sw_1:i,u=u===o?this.tw_1:u,l=l===o?this.uw_1:l,v===o?this.xw(n,r,t,a,e,i,u,l):v.xw.call(this,n,r,t,a,e,i,u,l)},s(T4).toString=function(){return"EdgeBuffer(mode="+this.nw_1.toString()+", top="+this.ow_1+", right="+this.pw_1+", bottom="+this.qw_1+", left="+this.rw_1+", colorId="+this.sw_1+", fit="+this.tw_1.toString()+", imageRect="+Q2(this.uw_1)+")"},s(T4).hashCode=function(){var n=this.nw_1.hashCode();return n=d(n,31)+this.ow_1|0,n=d(n,31)+this.pw_1|0,n=d(n,31)+this.qw_1|0,n=d(n,31)+this.rw_1|0,n=d(n,31)+this.sw_1|0,n=d(n,31)+this.tw_1.hashCode()|0,n=d(n,31)+(this.uw_1==null?0:this.uw_1.hashCode())|0,n},s(T4).equals=function(n){return this===n?!0:!(!(n instanceof T4)||!this.nw_1.equals(n.nw_1)||this.ow_1!==n.ow_1||this.pw_1!==n.pw_1||this.qw_1!==n.qw_1||this.rw_1!==n.rw_1||this.sw_1!==n.sw_1||!this.tw_1.equals(n.tw_1)||!l1(this.uw_1,n.uw_1))};var Ho;function dr(){if(Ho)return O;Ho=!0,Ko=new Dt("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",f0([X8(),Hi(),Ki(),Xi()])),Xo=new Dt("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",f0([Ki(),Xi(),X8(),Hi()])),Jo=new Dt("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",X2(X8())),$o=new Dt("ONLY_ROUND",3,"Round only","Round tiles and round plates",f0([X8(),Hi()])),Yo=new Dt("ONLY_SQUARE",4,"Square only","Square tiles and plates",f0([Ki(),Xi()]))}var Ko,Xo,Jo,$o,Yo;function rp(){return dr(),[Zi(),up(),lp(),sp(),vp()]}function Qo(){return dr(),Ui==null&&(Ui=K4(rp())),Ui}var Ui;function Dt(n,r,t,a,e){$1.call(this,n,r),this.bx_1=t,this.cx_1=a,this.dx_1=e}function X8(){return A8()}function Hi(){return Mt()}function Ki(){return x8()}function Xi(){return jt()}function tp(n,r){var t=Yn(r,w4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=Zk(),e;n:{for(var i=a.j();i.k();){var u=i.l();if(u.aw_1===t.n(0)){e=u;break n}}e=null}var l=e,v;if(l==null)return null;v=l;var f=v,_=w3(1,4),h=S1(O1(_,10)),c=_.v_1,w=_.w_1;if(c<=w)do{var g=c;c=c+1|0;var k=g,p=H0(t.n(k)),m;if(p==null)m=null;else{var b;0<=p&&p<=40?b=p:b=null,m=b}var y=m,I;if(y==null)return null;I=y;var B=I;h.i(B)}while(g!==w);var C=h,A=H0(t.n(5)),q;if(A==null)q=null;else{var x,j=W().uk_1;(N(j,r0)?j:o1()).r1(A)?x=A:x=null,q=x}var S=q,L;if(S==null)return null;L=S;var T=L,F=np(),M;n:{for(var D=F.j();D.k();){var G=D.l();if(G.ew_1===t.n(6)){M=G;break n}}M=null}var U=M,z;if(U==null)return null;z=U;var H=z,X;if(t.o()===11){var Z=w3(7,10),$=S1(O1(Z,10)),Y=Z.v_1,J=Z.w_1;if(Y<=J)do{var K=Y;Y=Y+1|0;var Q=K,e1=H0(t.n(Q)),n1;if(e1==null)n1=null;else{var u1;0<=e1&&e1<=1024?u1=e1:u1=null,n1=u1}var R=n1,s1;if(R==null)return null;s1=R;var a1=s1;$.i(a1)}while(K!==J);var i1=$;if(i1.n(2)<1||i1.n(3)<1||(i1.n(0)+i1.n(2)|0)>1024||(i1.n(1)+i1.n(3)|0)>1024)return null;X=new J4(i1.n(0),i1.n(1),i1.n(2),i1.n(3))}else X=null;var _1=X;return new T4(f,C.n(0),C.n(1),C.n(2),C.n(3),T,H,_1)}function ap(n,r){for(var t=M0(),a=Yn(r,w4([43])).j();a.k();){var e=a.l(),i=Ss(e,58);if(i<1)return null;var u=v4(e,0,i);if(!n.vt_1.d9(u))return null;var l=H0(Ke(e,i+1|0)),v;if(l==null)v=null;else{var f;1<=l&&l<=99?f=l:f=null,v=f}var _=v,h;if(_==null)return null;h=_;var c=h;t.r2(u,c)}return t.o()<=50?t:null}function Ji(){$i=this,this.st_1=new L4,this.tt_1=2e3,this.ut_1=U4("[A-Za-z0-9_=,;:+.\\-]*"),this.vt_1=U4("[A-Za-z0-9.\\-]{1,24}"),this.wt_1=U4("[A-Za-z0-9.\\-]{1,40}"),this.xt_1=99}s(Ji).ex=function(n){if(n==null||I1(n)===0)return this.st_1;if(n.length>2e3||!this.ut_1.d9(n))return null;for(var r=this.st_1,t=!1,a=Yn(n,w4([59])).j();a.k();){var e=a.l(),i=xa(e,61);if(i!==1)return null;var u=Ke(e,2),l=C1(e,0),v;if(l===101){var f=r,_=tp(this,u),h;if(_==null)return null;h=_,v=f.fx(h)}else if(l===111){var c;if(u==="1")c=r.fx(o,!0);else return null;v=c}else if(l===115){var w=r,g=ap(this,u),k;if(g==null)return null;k=g,v=w.fx(o,o,k)}else if(l===112){var p;if(u==="1")p=r.fx(o,o,o,!0);else return null;v=p}else if(l===116){var m=r,b=Qo(),y;n:{for(var I=b.j();I.k();){var B=I.l();if(B.x1_1===u){y=B;break n}}y=null}var C=y,A;if(C==null)return null;A=C,v=m.fx(o,o,o,o,A)}else if(l===104){var q=r,x=H0(u),j;if(x==null)j=null;else{var S;1<=x&&x<=100?S=x:S=null,j=S}var L=j,T;if(L==null)return null;T=L,v=q.fx(o,o,o,o,o,T)}else if(l===99){var F=r,M=H0(u),D;if(M==null)D=null;else{var G;1<=M&&M<=100?G=M:G=null,D=G}var U=D,z;if(U==null)return null;z=U,v=F.fx(o,o,o,o,o,o,z)}else if(l===98){var H=r,X=H0(u),Z;if(X==null)Z=null;else{var $;P6().tl_1.r(X)?$=X:$=null,Z=$}var Y=Z,J;if(Y==null)return null;J=Y,v=H.fx(o,o,o,o,o,o,o,J)}else if(l===119){var K;if(u==="0")K=r.fx(o,o,o,o,o,o,o,o,!1);else return null;v=K}else if(l===109){for(var Q=Yn(u,w4([43])),e1=S1(O1(Q,10)),n1=Q.j();n1.k();){var u1=n1.l(),R=H0(u1),s1;if(R==null)s1=null;else{var a1;R===0||P6().tl_1.r(R)?a1=R:a1=null,s1=a1}var i1=s1,_1;if(i1==null)return null;_1=i1;var v1=_1;e1.i(v1)}var k1=e1;if(k1.o()>256)return null;v=r.fx(o,o,o,o,o,o,o,o,o,k1)}else if(l===102){var E1=r,f1=H0(u),g1;if(f1==null)g1=null;else{var B1;H1().em_1.r(f1)?B1=f1:B1=null,g1=B1}var h1=g1,p1;if(h1==null)return null;p1=h1,v=E1.fx(o,o,o,o,o,o,o,o,o,o,o,p1)}else if(l===103){var P1;if(u==="0")t=!0,P1=r.fx(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;v=P1}else if(l===117){var d1=r,M1;hn().wt_1.d9(u)?M1=u:M1=null;var j1=M1,x1;if(j1==null)return null;x1=j1,v=d1.fx(o,o,o,o,o,o,o,o,o,o,x1)}else return null;r=v}return r.nl_1!=null&&!t?r.fx(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var $i;function hn(){return $i==null&&new Ji,$i}function wr(n){this.gx_1=n}s(wr).ha=function(n,r){return this.gx_1(n,r)},s(wr).compare=function(n,r){return this.ha(n,r)},s(wr).h2=function(){return this.gx_1},s(wr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(wr).hashCode=function(){return R1(this.h2())};function ep(n,r){var t=n.p1(),a=r.p1();return C0(t,a)}function ip(n){return n.p1()+":"+n.q1()}function L4(n,r,t,a,e,i,u,l,v,f,_,h,c){hn(),n=n===o?new T4:n,r=r===o?!1:r,t=t===o?Ba():t,a=a===o?!1:a,e=e===o?Zi():e,i=i===o?0:i,u=u===o?0:u,l=l===o?null:l,v=v===o?!0:v,f=f===o?d0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,this.cl_1=n,this.dl_1=r,this.el_1=t,this.fl_1=a,this.gl_1=e,this.hl_1=i,this.il_1=u,this.jl_1=l,this.kl_1=v,this.ll_1=f,this.ml_1=_,this.nl_1=h,this.ol_1=c}s(L4).hx=function(){var n;return this.dl_1?n=!this.el_1.m():n=!1,n},s(L4).ix=function(){return this.hl_1>0||this.il_1>0},s(L4).pl=function(){return this.cl_1.pl()||this.hx()||this.ix()},s(L4).jx=function(){var n=V();if(this.cl_1.pl()){var r=this.cl_1.uw_1,t;r==null?t=null:t=","+r.fw_1+","+r.gw_1+","+r.hw_1+","+r.iw_1;var a=t,e=a??"";n.i("e="+this.cl_1.nw_1.aw_1+","+this.cl_1.ow_1+","+this.cl_1.pw_1+","+this.cl_1.qw_1+","+this.cl_1.rw_1+","+this.cl_1.sw_1+","+this.cl_1.tw_1.ew_1+e)}if(this.dl_1&&n.i("o=1"),!this.el_1.m()){var i=this.el_1.w1(),u=ep,l=new wr(u),v=F0(i,l);n.i("s="+m2(v,"+",o,o,o,o,ip))}this.fl_1&&n.i("p=1"),this.gl_1.equals(Zi())||n.i("t="+this.gl_1.x1_1),this.hl_1>0&&n.i("h="+this.hl_1),this.il_1>0&&n.i("c="+this.il_1),this.jl_1!=null&&n.i("b="+this.jl_1),this.kl_1||n.i("w=0");var f=this.ll_1,_;n:{var h;if(N(f,W1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var w=c.l();if(w!==0){_=!0;break n}}_=!1}_&&n.i("m="+m2(this.ll_1,"+")),this.ml_1!=null&&n.i("u="+this.ml_1),this.nl_1!=null&&n.i("f="+this.nl_1),this.nl_1!=null&&!this.ol_1&&n.i("g=0");var g=n.y3();return m2(g,";")},s(L4).kx=function(n,r,t,a,e,i,u,l,v,f,_,h,c){return new L4(n,r,t,a,e,i,u,l,v,f,_,h,c)},s(L4).fx=function(n,r,t,a,e,i,u,l,v,f,_,h,c,w){return n=n===o?this.cl_1:n,r=r===o?this.dl_1:r,t=t===o?this.el_1:t,a=a===o?this.fl_1:a,e=e===o?this.gl_1:e,i=i===o?this.hl_1:i,u=u===o?this.il_1:u,l=l===o?this.jl_1:l,v=v===o?this.kl_1:v,f=f===o?this.ll_1:f,_=_===o?this.ml_1:_,h=h===o?this.nl_1:h,c=c===o?this.ol_1:c,w===o?this.kx(n,r,t,a,e,i,u,l,v,f,_,h,c):w.kx.call(this,n,r,t,a,e,i,u,l,v,f,_,h,c)},s(L4).toString=function(){return"BuildExtras(edge="+this.cl_1.toString()+", setsEnabled="+this.dl_1+", selection="+t1(this.el_1)+", includeSpares="+this.fl_1+", studStyle="+this.gl_1.toString()+", sharpen="+this.hl_1+", clarity="+this.il_1+", plateColorId="+this.jl_1+", plateShowThrough="+this.kl_1+", plateMix="+t1(this.ll_1)+", studPart="+this.ml_1+", frameColorId="+this.nl_1+", frameHanger="+this.ol_1+")"},s(L4).hashCode=function(){var n=this.cl_1.hashCode();return n=d(n,31)+y2(this.dl_1)|0,n=d(n,31)+R1(this.el_1)|0,n=d(n,31)+y2(this.fl_1)|0,n=d(n,31)+this.gl_1.hashCode()|0,n=d(n,31)+this.hl_1|0,n=d(n,31)+this.il_1|0,n=d(n,31)+(this.jl_1==null?0:this.jl_1)|0,n=d(n,31)+y2(this.kl_1)|0,n=d(n,31)+R1(this.ll_1)|0,n=d(n,31)+(this.ml_1==null?0:a2(this.ml_1))|0,n=d(n,31)+(this.nl_1==null?0:this.nl_1)|0,n=d(n,31)+y2(this.ol_1)|0,n},s(L4).equals=function(n){return this===n?!0:!(!(n instanceof L4)||!this.cl_1.equals(n.cl_1)||this.dl_1!==n.dl_1||!l1(this.el_1,n.el_1)||this.fl_1!==n.fl_1||!this.gl_1.equals(n.gl_1)||this.hl_1!==n.hl_1||this.il_1!==n.il_1||this.jl_1!=n.jl_1||this.kl_1!==n.kl_1||!l1(this.ll_1,n.ll_1)||this.ml_1!=n.ml_1||this.nl_1!=n.nl_1||this.ol_1!==n.ol_1)};function Zo(n,r){return((d(77,r>>16&255)+d(150,r>>8&255)|0)+d(29,r&255)|0)>>8}function Nt(n,r,t,a,e,i){var u=new Int32Array(r.length),l=i?a:t,v=i?t:a,f=i?1:t,_=0;if(_<l)do{var h=_;_=_+1|0;var c=i?d(h,t):h,w=0,g=-e|0;if(g<=e)do{var k=g;g=g+1|0,w=w+r[c+d(q1(k,0,v-1|0),f)|0]|0}while(k!==e);var p=d(2,e)+1|0,m=0;if(m<v)do{var b=m;m=m+1|0,u[c+d(b,f)|0]=(w+e|0)/p|0,w=w+(r[c+d(t2((b+e|0)+1|0,v-1|0),f)|0]-r[c+d(_0(b-e|0,0),f)|0]|0)|0}while(m<v)}while(_<l);return u}function Yi(n,r,t,a,e){var i=Nt(n,r,t,a,e,!0);return i=Nt(n,i,t,a,e,!1),i=Nt(n,i,t,a,e,!0),Nt(n,i,t,a,e,!1)}function Vo(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function Ga(){this.lx_1=2,this.mx_1=6,this.nx_1=64,this.ox_1=24}s(Ga).px=function(n,r){return q1(n/_0(r,1)|0,1,24)},s(Ga).qx=function(n,r,t,a,e,i){if(n.length!==d(r,t)){var u="Failed requirement.";throw m1(t1(u))}var l=q1(a,0,100),v=q1(e,0,100);if(l===0&&v===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=Zo(zt,n[c]),f=f+1|0}var w=h,g=Math.max(r,t),k=this.px(g,i),p=l>0?Yi(this,w,r,t,k):null,m=v>0?Yi(this,w,r,t,t2(d(k,4),48)):null,b=new Int32Array(n.length),y=0;if(y<t)do{var I=y;y=y+1|0;var B=0;if(B<r)n:do{var C=B;B=B+1|0;var A=d(I,r)+C|0,q=w[A],x=0;if(p!=null&&(x=x+(d(d(Vo(this,q-p[A]|0,2),l),2)/100|0)|0),m!=null&&(x=x+(d(d(Vo(this,q-m[A]|0,6),v),d(q,255-q|0))/3251200|0)|0),x=q1(x,-64,64),x===0){b[A]=n[A];continue n}var j=q,S=q,L=I-1|0,T=Math.max(0,L),F=t-1|0,M=I+1|0,D=Math.min(F,M);if(T<=D)do{var G=T;T=T+1|0;var U=C-1|0,z=Math.max(0,U),H=r-1|0,X=C+1|0,Z=Math.min(H,X);if(z<=Z)do{var $=z;z=z+1|0;var Y=w[d(G,r)+$|0];Y<j&&(j=Y),Y>S&&(S=Y)}while($!==Z)}while(G!==D);var J=q+x|0,K=j-24|0,Q=Math.max(0,K),e1=S+24|0,n1=Math.min(255,e1);x=q1(J,Q,n1)-q|0;var u1=n[A];b[A]=u1&-16777216|q1((u1>>16&255)+x|0,0,255)<<16|q1((u1>>8&255)+x|0,0,255)<<8|q1((u1&255)+x|0,0,255)}while(B<r)}while(y<t);return b},s(Ga).rx=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,u=Math.max(1,i),l=((r+u|0)-1|0)/u|0,v=((t+u|0)-1|0)/u|0,f=0,_=d(l,v),h=new Int32Array(_);f<_;){var c=f;h[c]=d(Zo(zt,n[d(d(c/l|0,u),r)+d(c%l|0,u)|0]),16),f=f+1|0}var w=h,g=Math.max(l,v),k=this.px(g,a),p=Nt(this,Nt(this,w,l,v,1,!0),l,v,1,!1),m=Math.max(2,k),b=Yi(this,w,l,v,m),y=new r1(0,0),I=new r1(0,0),B=0,C=w.length-1|0;if(B<=C)do{var A=B;B=B+1|0;var q=w[A]-p[A]|0,x=w[A]-b[A]|0,j=y,S=q<0?-q|0:q;y=K2(j,k0(S));var L=I,T=x<0?-x|0:x;I=K2(L,k0(T))}while(B<=C);var F=I,M=w.length,D=i4(F,k0(M));if(c3(D,new r1(16,0))<0)return 0;var G=y,U=R2(G,k0(100)),z=Gn(i4(U,I));return q1(78-(d(z,3)/2|0)|0,15,70)};var zt;function TB(){return zt}function Qi(){return H8(),Fo}function Wa(){return H8(),Oo}function n_(){return K8(),No}function r_(){return K8(),zo}function Zi(){return dr(),Ko}function up(){return dr(),Xo}function lp(){return dr(),Jo}function sp(){return dr(),$o}function vp(){return dr(),Yo}function Ua(n,r,t){Se(n,this),t0(this,Ua),this.sx_1=r,this.tx_1=t}function Vi(n,r,t,a){this.ux_1=n,this.vx_1=r,this.wx_1=t,this.xx_1=a}s(Vi).yx=function(){return _0(this.xx_1-this.wx_1|0,0)};function t_(n,r,t,a){this.zx_1=n,this.ay_1=r,this.by_1=t,this.cy_1=a}function a_(n,r,t,a,e,i,u,l,v,f,_){this.dy_1=n,this.ey_1=r,this.fy_1=t,this.gy_1=a,this.hy_1=e,this.iy_1=i,this.jy_1=u,this.ky_1=l,this.ly_1=v,this.my_1=f,this.ny_1=_}function e_(n,r,t,a,e){this.oy_1=n,this.py_1=r,this.qy_1=t,this.ry_1=a,this.sy_1=e}function n5(n,r,t){this.zk_1=n,this.al_1=r,this.bl_1=t}function fp(n,r,t,a,e,i){var u=i.ek_1,l=Z7($3.uy(u).vy(u.gl_1));if(!e&&a>0){var v=u.cl_1.sw_1,f=l.t1(u.cl_1.sw_1),_=(f??0)-a|0;l.r2(v,_)}for(var h=l.w1(),c=V(),w=h.j();w.k();){var g=w.l(),k;if(g.q1()>0){var p=W().uk_1,m=g.p1();k=(N(p,r0)?p:o1()).r1(m)}else k=!1;k&&c.i(g)}for(var b=_p,y=new gr(b),I=F0(c,y),B=0,C=I.o(),A=new Int32Array(C);B<C;){var q=B;A[q]=I.n(q).p1(),B=B+1|0}for(var x=A,j=0,S=I.o(),L=new Int32Array(S);j<S;){var T=j;L[T]=I.n(T).q1(),j=j+1|0}for(var F=L,M=Q8.xy(r,t.hw_1,t.iw_1,x,F,i.yj_1),D=0,G=M.length,U=new Int32Array(G);D<G;){var z=D;U[z]=x[M[z]],D=D+1|0}return U}function op(n,r,t){for(var a=Nr.zy(),e=Z7(t),i=r.el_1.w1(),u=gp,l=new kr(u),v=F0(i,l),f=V(),_=v.j();_.k();){var h=_.l(),c;n:{var w=h.p1(),g=h.q1(),k=a.dz_1.t1(w),p;if(k==null){c=null;break n}else p=k;for(var m=p,b=0,y=0;(y+3|0)<m.oz_1.length;){var I=a.az_1.n(m.oz_1[y]),B=I.rz_1;if(B!=null){var C=new l3(B,a.bz_1.n(m.oz_1[y+1|0]).vz_1),A=d(m.oz_1[y+2|0]+(r.fl_1?m.oz_1[y+3|0]:0)|0,g),q=e.t1(C),x=q??0,j=Math.min(A,x);if(j>0){var S=x-j|0;e.r2(C,S),b=b+j|0}}y=y+4|0}c=new t_(m.gz_1,m.hz_1,g,b)}var L=c;L==null||f.i(L)}return f}function gr(n){this.zz_1=n}s(gr).ha=function(n,r){return this.zz_1(n,r)},s(gr).compare=function(n,r){return this.ha(n,r)},s(gr).h2=function(){return this.zz_1},s(gr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(gr).hashCode=function(){return R1(this.h2())};function O3(n){this.a10_1=n}s(O3).ha=function(n,r){return this.a10_1(n,r)},s(O3).compare=function(n,r){return this.ha(n,r)},s(O3).h2=function(){return this.a10_1},s(O3).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(O3).hashCode=function(){return R1(this.h2())};function kr(n){this.b10_1=n}s(kr).ha=function(n,r){return this.b10_1(n,r)},s(kr).compare=function(n,r){return this.ha(n,r)},s(kr).h2=function(){return this.b10_1},s(kr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(kr).hashCode=function(){return R1(this.h2())};function r5(n){var r=n*1e3;return x0(r)/1e3}function _p(n,r){var t=n.p1(),a=r.p1();return C0(t,a)}function i_(n,r,t,a){for(var e=n.gl_1.dx_1.j();e.k();){var i=e.l(),u=new l3(i,a),l=r.t1(u),v;if(l==null){var f=t.ap(i,a);r.r2(u,f),v=f}else v=l;var _=v;if(_>0){var h=_-1|0;return r.r2(u,h),i}}return Y2(n.gl_1.dx_1)}function hp(n,r){var t=r.xx_1,a=n.xx_1;return C0(t,a)}function cp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.ux_1.y1_1,u=t.ux_1.y1_1;e=C0(i,u)}return e}}function dp(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.vx_1.eh_1,u=t.vx_1.eh_1;e=C0(i,u)}return e}}function wp(n){return n.ej_1}function gp(n,r){var t=n.p1(),a=r.p1();return C0(t,a)}function F4(){this.ei_1=11}s(F4).c10=function(n){return n.sj_1.equals(S2())?Qi():n.ek_1.cl_1.nw_1},s(F4).nq=function(n){return n.ek_1.hx()?n.dm(o,o,o,S3(),n.tj_1.equals(Da())?Mn():n.tj_1):n},s(F4).d10=function(n,r,t,a,e){var i=$3.uy(n),u=i.e10(n.gl_1),l=n.cl_1.pl()?n.cl_1.ww(r,t,a,e):new J4(0,0,r,t),v=n.cl_1.pl()&&n.cl_1.nw_1.equals(Wa()),f=v?0:d(r,t)-l.jw()|0,_;if(f>0){var h=i.vy(n.gl_1).t1(n.cl_1.sw_1);_=h??0}else _=0;var c=_,w=l.jw()+f|0;return new e_(w<=u&&f<=c,w,u,f,c)},s(F4).f10=function(n,r,t,a,e){var i=r>=t,u=i?t/r:r/t,l=$3.uy(n).e10(n.gl_1),v=n.cl_1.pl()&&n.cl_1.nw_1.equals(Wa()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=q1(x0(_*u),16,1024),c=i?E(_,h):E(h,_),w=c.qb(),g=c.rb();if(!v&&d(w,g)>l)continue n;if(this.d10(n,w,g,a,e).oy_1)return E(w,g)}while(16<=f);return null},s(F4).g10=function(n,r,t,a,e){var i=this.d10(n,r,t,a,e);if(i.oy_1)return null;var u;if(i.ry_1>i.sy_1){var l=W().uk_1.t1(n.cl_1.sw_1),v=l==null?null:l.fh_1,f=v??"that color";u="The border needs "+i.ry_1+" "+f+" pieces, but your sets have "+i.sy_1+"."}else u=""+r+" x "+t+" needs "+i.py_1+" pieces, but your sets have "+i.qy_1+" usable 1x1 pieces.";return u},s(F4).h10=function(n){return n.hx()?$3.uy(n).vy(n.gl_1):null},s(F4).jq=function(n,r){var t=this.nq(r),a=q1(t.pj_1,16,1024),e=q1(t.qj_1,16,1024),i=t.ek_1,u=t.sj_1.equals(S2());if(i.hx()){var l=this.g10(i,a,e,n.gn_1,n.hn_1);if(l!=null){var v=E4.f10(i,a,e,n.gn_1,n.hn_1),f=v==null?null:v.zb_1;throw new Ua(l,f,v==null?null:v.ac_1)}}var _=i.cl_1.pl()?i.cl_1.vw(a,e,n.gn_1,n.hn_1,u):new J4(0,0,a,e),h=new Int32Array(d(n.gn_1,n.hn_1));if(n.jn(h,0,n.gn_1,0,0,n.gn_1,n.hn_1),i.ix()){var c=zt,w=h,g=_.hw_1,k=_.iw_1,p=Math.max(g,k);h=c.qx(w,n.gn_1,n.hn_1,i.hl_1,i.il_1,p)}for(var m=this.i10(h,n.gn_1,n.hn_1,_.hw_1,_.iw_1,t,u),b=i.cl_1.pl()&&this.c10(t).equals(Wa()),y=b?11:i.cl_1.sw_1,I=i.hx()?fp(this,m,_,d(a,e)-_.jw()|0,b,t):Vn.mq(Q8.j10(m,_.hw_1,_.iw_1,Vn.lq(t),t.zj_1,t.yj_1),_.hw_1,_.iw_1,t),B=0,C=d(a,e),A=new Int32Array(C);B<C;)A[B]=y,B=B+1|0;var q=A,x=0,j=_.iw_1;if(x<j)do{var S=x;x=x+1|0;var L=d(_.gw_1+S|0,a)+_.fw_1|0,T=d(S,_.hw_1),F=d(S+1|0,_.hw_1),M=I;i2(M,q,L,T,F)}while(x<j);var D=i.cl_1.pl()?i.fx(i.cl_1.yw(o,o,o,o,o,o,o,_)):i;return Vn.kq(q,t.dm(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,D))},s(F4).i10=function(n,r,t,a,e,i,u){var l=u?a*5/(e*6):a/e,v=r/t,f,_,h,c;v>l?(_=t,f=q1(x0(t*l),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=q1(x0(r/l),1,t),h=0,c=(t-_|0)/2|0);var w=r5(i.bk_1)*255,g=r5(i.ck_1),k=r5(i.dk_1),p=new Int32Array(d(d(a,e),3)),m=0;if(m<e)do{var b=m;m=m+1|0;var y=q1(d(b,_)/e|0,0,_-1|0),I=y+1|0,B=d(b+1|0,_)/e|0,C=Math.max(I,B),A=t2(C,_),q=0;if(q<a)do{var x=q;q=q+1|0;for(var j=q1(d(x,f)/a|0,0,f-1|0),S=j+1|0,L=d(x+1|0,f)/a|0,T=Math.max(S,L),F=t2(T,f),M=new r1(0,0),D=new r1(0,0),G=new r1(0,0),U=0,z=(A-y|0)/6|0,H=Math.max(1,z),X=(F-j|0)/6|0,Z=Math.max(1,X),$=y;$<A;){for(var Y=j;Y<F;){var J=n[(d(c+$|0,r)+h|0)+Y|0],K=M,Q=J>>16&255;M=K2(K,k0(Q));var e1=D,n1=J>>8&255;D=K2(e1,k0(n1));var u1=G,R=J&255;G=K2(u1,k0(R)),U=U+1|0,Y=Y+Z|0}$=$+H|0}var s1=(q4(M)/U-128)*g+128+w,a1=(q4(D)/U-128)*g+128+w,i1=(q4(G)/U-128)*g+128+w,_1=.299*s1+.587*a1+.114*i1;s1=_1+(s1-_1)*k,a1=_1+(a1-_1)*k,i1=_1+(i1-_1)*k;var v1=d(d(b,a)+x|0,3);p[v1]=q1(x0(s1),0,255),p[v1+1|0]=q1(x0(a1),0,255),p[v1+2|0]=q1(x0(i1),0,255)}while(q<a)}while(m<e);return p},s(F4).xm=function(n,r,t,a,e){var i=a.ek_1,u=i.cl_1.pl()&&this.c10(a).equals(Wa());if(!u&&!i.hx()&&e==null)return null;var l=i.cl_1.uw_1,v=l??(i.cl_1.pl()?i.cl_1.ww(r,t,r,t):new J4(0,0,r,t)),f;if(u||e!=null){for(var _=0,h=d(r,t),c=D6(h);_<h;){var w=_,g;u&&!v.kw(w%r|0,w/r|0)?g=!0:g=(e==null?null:e[w])===!0,c[w]=g,_=_+1|0}f=c}else f=null;var k=f;if(!i.hx())return new n5(k,null,null);var p=$3.uy(i),m=d(r,t),b=Array(m),y=Y0(),I=0,B=n.length-1|0;if(I<=B)do{var C=I;I=I+1|0;var A;(k==null?null:k[C])!==!0?A=!v.kw(C%r|0,C/r|0):A=!1,A&&(b[C]=i_(i,y,p,n[C]))}while(I<=B);var q=0,x=(t+15|0)/16|0;if(q<x)do{var j=q;q=q+1|0;var S=0,L=(r+15|0)/16|0;if(S<L)do{var T=S;S=S+1|0;var F=d(j,16),M=d(j,16)+16|0,D=Math.min(t,M);if(F<D)do{var G=F;F=F+1|0;var U=d(T,16),z=d(T,16)+16|0,H=Math.min(r,z);if(U<H)do{var X=U;U=U+1|0;var Z=d(G,r)+X|0,$;(k==null?null:k[Z])!==!0?$=b[Z]==null:$=!1,$&&(b[Z]=i_(i,y,p,n[Z]))}while(U<H)}while(F<D)}while(S<L)}while(q<x);return new n5(k,b,p)},s(F4).yk=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.xm(n,r,t,a,e):i.xm.call(this,n,r,t,a,e)},s(F4).zm=function(n,r,t){for(var a=n.gl_1,e=_0(O1(t,10),16),i=en(e),u=t.j();u.k();){var l=u.l(),v=E(new l3(l.pg_1,l.qg_1.eh_1),l.rg_1);i.r2(v.zb_1,v.ac_1)}for(var f=i,_=r.yo_1.u1(),h=V(),c=_.j();c.k();){var w=c.l();a.dx_1.r(w.k10_1)&&h.i(w)}for(var g=h,k=f.u1(),p=V(),m=k.j();m.k();){var b=m.l();a.dx_1.r(b.k10_1)&&p.i(b)}for(var y=Yr(U2(g,p)),I=V(),B=y.j();B.k();){var C=B.l(),A=W().uk_1.t1(C.l10_1),q;if(A==null)q=null;else{var x=r.ap(C.k10_1,C.l10_1),j=f.t1(C);q=new Vi(C.k10_1,A,x,j??0)}var S=q;S==null||I.i(S)}for(var L=I,T=hp,F=new O3(T),M=cp(F),D=new O3(M),G=dp(D),U=new O3(G),z=F0(L,U),H=0,X=t.j();X.k();){var Z=X.l(),$=H;H=$+_0(Z.rg_1-Z.bh_1|0,0)|0}for(var Y=H,J=V(),K=z.j();K.k();){var Q=K.l();Q.xx_1>0&&J.i(Q)}for(var e1=S1(O1(J,10)),n1=J.j();n1.k();){var u1=n1.l(),R=u1.ux_1;e1.i(R)}for(var s1=Yr(e1),a1=V(),i1=z.j();i1.k();){var _1=i1.l();_1.ux_1.equals(Mt())&&a1.i(_1)}for(var v1=0,k1=a1.j();k1.k();){var E1=k1.l(),f1=v1,g1=r.zo_1.t1(E1.vx_1.eh_1),B1=g1??0;v1=f1+q1(E1.xx_1-(E1.wx_1-B1|0)|0,0,B1)|0}var h1=v1,p1=V();s1.o()>1&&p1.i("This build mixes "+m2(s1,", ",o,o,o,o,wp)+". Their shapes and shine differ, so choose a single stud style for a more even look."),h1>0&&p1.i(""+h1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.fl_1&&p1.i("Spare parts are included. Sets ship only a few of each, and not every set has them."),Y>0&&p1.i(""+Y+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var P1=p1.y3(),d1=0,M1=z.j();M1.k();){var j1=M1.l(),x1=d1;d1=x1+j1.xx_1|0}for(var b1=d1,w1=0,c1=z.j();c1.k();){var L1=c1.l(),Z1=w1;w1=Z1+L1.wx_1|0}for(var i0=w1,a0=0,n0=z.j();n0.k();){var V1=n0.l(),h0=a0;a0=h0+V1.yx()|0}for(var F1=a0,e0=0,G1=t.j();G1.k();){var X1=G1.l(),u0=e0;e0=u0+X1.wg_1}for(var l0=e0,s0=0,p0=t.j();p0.k();){var q0=p0.l(),v0=s0;s0=v0+q0.xg_1}for(var z0=s0,b0=0,w0=t.j();w0.k();){var c0=w0.l(),E0=b0;b0=E0+c0.ug_1*c0.bh_1}var B0=b0;return new a_(z,b1,i0,F1,l0,z0,B0,s1,h1,op(this,n,f),P1)},s(F4).fi=function(n){if(n.si_1==null)return n;for(var r=n.pi_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,u;if(i<=0)u=null;else{var l=e.ug_1*i,v=e.vg_1*i;u=e.hu(o,o,i,o,o,o,o,l,v,o,o,o,0)}var f=u;f==null||t.i(f)}var _=t;return n.ru(o,o,o,o,o,o,o,o,o,_)};var E4;function LB(){return E4}function kp(n,r,t,a,e,i,u,l,v,f,_){var h=_.length,c=new Int32Array(d(h,a)),w=0,g=e.length-1|0;if(w<=g)do{var k=w;w=w+1|0;var p=d(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(w<=g);var m=0;if(m<h)do{var b=m;m=m+1|0;var y=1;if(y<a)do{var I=y;y=y+1|0;var B=d(b,a)+I|0;c[B]=c[B]+c[(d(b,a)+I|0)-1|0]|0}while(y<a)}while(m<h);for(var C=0,A=new Int32Array(h);C<h;){var q=C,x=u[q]/25|0;A[q]=Math.max(2,x),C=C+1|0}for(var j=A,S=0,L=r.length,T=new Int32Array(L);S<L;){var F=S;T[F]=d(r[F],16),S=S+1|0}for(var M=T,D=u.slice(),G=new Int32Array(h),U=new Int32Array(e.length),z=0,H=Array(h);z<h;){var X=z;H[X]=Cn(W().uk_1,_[X]),z=z+1|0}var Z=H,$=0;if($<a)do{var Y=$;$=$+1|0;var J=0;if(J<t)do{var K=J;J=J+1|0;var Q=d(Y,t)+K|0,e1=q1((M[d(Q,3)]+8|0)>>4,0,255),n1=q1((M[d(Q,3)+1|0]+8|0)>>4,0,255),u1=q1((M[d(Q,3)+2|0]+8|0)>>4,0,255),R=j3(e1,n1,u1),s1=R[0]*32,a1=x0(s1),i1=R[1]*32,_1=x0(i1),v1=R[2]*32,k1=x0(v1),E1=-1,f1=2147483647,g1=-1,B1=2147483647,h1=0;if(h1<h)n:do{var p1=h1;if(h1=h1+1|0,D[p1]<=0)continue n;var P1=a1-l[p1]|0,d1=_1-v[p1]|0,M1=k1-f[p1]|0,j1=((d(P1,P1)+d(d1,d1)|0)+d(M1,M1)|0)+i[p1]|0;j1<B1&&(B1=j1,g1=p1),G[p1]<(c[d(p1,a)+Y|0]+j[p1]|0)&&j1<f1&&(f1=j1,E1=p1)}while(h1<h);var x1=E1>=0?E1:g1;U[Q]=x1,D[x1]=D[x1]-1|0,G[x1]=G[x1]+1|0;var b1=d(d(e1-Z[x1].oh_1|0,16),58)/100|0,w1=d(d(n1-Z[x1].ph_1|0,16),58)/100|0,c1=d(d(u1-Z[x1].qh_1|0,16),58)/100|0;$8(t,a,M,b1,w1,c1,K+1|0,Y,7),$8(t,a,M,b1,w1,c1,K-1|0,Y+1|0,3),$8(t,a,M,b1,w1,c1,K,Y+1|0,5),$8(t,a,M,b1,w1,c1,K+1|0,Y+1|0,1)}while(J<t)}while($<a);return U}function E6(n,r,t,a,e,i,u,l){var v=n[u]-r[l]|0,f=t[u]-a[l]|0,_=e[u]-i[l]|0;return(d(v,v)+d(f,f)|0)+d(_,_)|0}function pp(n){return function(r){return n[r]}}function mp(n){return n}function J8(n,r,t,a,e,i,u,l,v){if(!(0<=u&&u<n)||!(0<=l&&l<r))return O;var f=d(d(l,n)+u|0,3);t[f]=q1(t[f]+(d(a,v)/16|0)|0,0,4080),t[f+1|0]=q1(t[f+1|0]+(d(e,v)/16|0)|0,0,4080),t[f+2|0]=q1(t[f+2|0]+(d(i,v)/16|0)|0,0,4080)}function $8(n,r,t,a,e,i,u,l,v){if(!(0<=u&&u<n)||!(0<=l&&l<r))return O;var f=d(d(l,n)+u|0,3);t[f]=q1(t[f]+(d(a,v)/16|0)|0,0,4080),t[f+1|0]=q1(t[f+1|0]+(d(e,v)/16|0)|0,0,4080),t[f+2|0]=q1(t[f+2|0]+(d(i,v)/16|0)|0,0,4080)}function Y8(){this.wy_1=32}s(Y8).xy=function(n,r,t,a,e,i){var u=d(r,t),l=a.length;if(!(l>0&&mh(e)>=u)){var v="Not enough pieces";throw m1(t1(v))}var f=new Int32Array(l),_=new Int32Array(l),h=new Int32Array(l),c=0;if(c<l)do{var w=c;c=c+1|0;var g=Cn(W().uk_1,a[w]),k=j3(g.oh_1,g.ph_1,g.qh_1),p=k[0]*32;f[w]=x0(p);var m=k[1]*32;_[w]=x0(m);var b=k[2]*32;h[w]=x0(b)}while(c<l);var y=new Int32Array(u),I=new Int32Array(u),B=new Int32Array(u),C=0;if(C<u)do{var A=C;C=C+1|0;var q=j3(n[d(A,3)],n[d(A,3)+1|0],n[d(A,3)+2|0]),x=q[0]*32;y[A]=x0(x);var j=q[1]*32;I[A]=x0(j);var S=q[2]*32;B[A]=x0(S)}while(C<u);var L=new Int32Array(l),T=new Int32Array(u),F=new Int32Array(u),M=new Int32Array(l),D=0;if(D<48)do{var G=D;D=D+1|0,Gc(M,0);var U=0;if(U<u)do{var z=U;U=U+1|0;var H=-1,X=2147483647,Z=2147483647,$=0;if($<l)do{var Y=$;$=$+1|0;var J=E6(y,f,I,_,B,h,z,Y)+L[Y]|0;J<X?(Z=X,X=J,H=Y):J<Z&&(Z=J)}while($<l);T[z]=H,F[z]=Z===2147483647?536870911:Z-X|0;var K=H;M[K]=M[K]+1|0}while(U<u);var Q=!1,e1=0;if(e1<l)r:do{var n1=e1;e1=e1+1|0;var u1=M[n1]-e[n1]|0;if(u1<=0)continue r;Q=!0;var R=new Int32Array(M[n1]),s1=0,a1=0;if(a1<u)do{var i1=a1;if(a1=a1+1|0,T[i1]===n1){var _1=s1;s1=_1+1|0,R[_1]=F[i1]}}while(a1<u);Uc(R),L[n1]=t2((L[n1]+t2(R[u1-1|0],16777216)|0)+1|0,268435456)}while(e1<l)}while(Q&&D<48);var v1=0;if(v1<l)n:do{var k1=v1;if(v1=v1+1|0,M[k1]<=e[k1])continue n;var E1=x4(0,u),f1=V(),g1=E1.v_1,B1=E1.w_1;if(g1<=B1)do{var h1=g1;g1=g1+1|0,T[h1]===k1&&f1.i(h1)}while(h1!==B1);var p1=f1,P1=pp(F),d1=F0(p1,Ia([P1,mp])),M1=d1.j();r:for(;M1.k();){var j1=M1.l();if(M[k1]<=e[k1])break r;var x1=-1,b1=2147483647,w1=0;if(w1<l)do{var c1=w1;if(w1=w1+1|0,c1!==k1&&M[c1]<e[c1]){var L1=E6(y,f,I,_,B,h,j1,c1);L1<b1&&(b1=L1,x1=c1)}}while(w1<l);T[j1]=x1,M[k1]=M[k1]-1|0;var Z1=x1;M[Z1]=M[Z1]+1|0}}while(v1<l);if(i)return kp(this,n,r,t,T,L,e,f,_,h,a);var i0=0;if(i0<2)do{var a0=i0;i0=i0+1|0;var n0=0;if(n0<u)do{var V1=n0;n0=n0+1|0;var h0=E6(y,f,I,_,B,h,V1,T[V1]),F1=T[V1],e0=h0,G1=0;if(G1<l)do{var X1=G1;if(G1=G1+1|0,M[X1]<e[X1]){var u0=E6(y,f,I,_,B,h,V1,X1);u0<e0&&(e0=u0,F1=X1)}}while(G1<l);if(F1!==T[V1]){var l0=T[V1];M[l0]=M[l0]-1|0;var s0=F1;M[s0]=M[s0]+1|0,T[V1]=F1}}while(n0<u)}while(i0<2);var p0=49734321,q0=d(u,6),v0=0;if(v0<q0)do{var z0=v0;v0=v0+1|0,p0=d(p0,1103515245)+12345|0;var b0=((p0>>>8|0)&1048575)%u|0;p0=d(p0,1103515245)+12345|0;var w0=((p0>>>8|0)&1048575)%u|0,c0=T[b0],E0=T[w0];c0!==E0&&(E6(y,f,I,_,B,h,b0,E0)+E6(y,f,I,_,B,h,w0,c0)|0)<(E6(y,f,I,_,B,h,b0,c0)+E6(y,f,I,_,B,h,w0,E0)|0)&&(T[b0]=E0,T[w0]=c0)}while(v0<q0);return T},s(Y8).j10=function(n,r,t,a,e,i){for(var u=a.o(),l=new Int32Array(u),v=new Int32Array(u),f=new Int32Array(u),_=0,h=new Float64Array(u);_<u;){var c=_,w;if(!e.equals(O8()))w=0;else{var g;switch(a.n(c).hh_1.y1_1){case 0:g=0;break;case 1:g=4.8;break;case 2:g=14.5;break;default:mn();break}w=g}h[c]=w,_=_+1|0}var k=h,p=0;if(p<u)do{var m=p;p=p+1|0;var b=j3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),y=b[0]*32;l[m]=x0(y);var I=b[1]*32;v[m]=x0(I);var B=b[2]*32;f[m]=x0(B)}while(p<u);for(var C=0,A=n.length,q=new Int32Array(A);C<A;){var x=C;q[x]=d(n[x],16),C=C+1|0}var j=q,S=new Int32Array(d(r,t)),L=0;if(L<t)do{var T=L;L=L+1|0;var F=0;if(F<r)n:do{var M=F;F=F+1|0;var D=d(T,r)+M|0,G=q1((j[d(D,3)]+8|0)>>4,0,255),U=q1((j[d(D,3)+1|0]+8|0)>>4,0,255),z=q1((j[d(D,3)+2|0]+8|0)>>4,0,255),H=j3(G,U,z),X=H[0]*32,Z=x0(X),$=H[1]*32,Y=x0($),J=H[2]*32,K=x0(J),Q=0,e1=17976931348623157e292,n1=0;if(n1<u)do{var u1=n1;n1=n1+1|0;var R=Z-l[u1]|0,s1=Y-v[u1]|0,a1=K-f[u1]|0,i1=(d(R,R)+d(s1,s1)|0)+d(a1,a1)|0,_1=Math.sqrt(i1)/32+k[u1];_1<e1&&(e1=_1,Q=u1)}while(n1<u);if(S[D]=a.n(Q).eh_1,!i)continue n;var v1=d(d(G-a.n(Q).oh_1|0,16),58)/100|0,k1=d(d(U-a.n(Q).ph_1|0,16),58)/100|0,E1=d(d(z-a.n(Q).qh_1|0,16),58)/100|0;J8(r,t,j,v1,k1,E1,M+1|0,T,7),J8(r,t,j,v1,k1,E1,M-1|0,T+1|0,3),J8(r,t,j,v1,k1,E1,M,T+1|0,5),J8(r,t,j,v1,k1,E1,M+1|0,T+1|0,1)}while(F<r)}while(L<t);return S};var Q8;function FB(){return Q8}function t5(){}s(t5).m10=function(){return m2(f0([`0 FILE 3811.dat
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
`]),"")};var a5;function OB(){return a5}function Z8(n,r,t,a,e,i,u,l){l=l===o?0:l,this.n10_1=n,this.o10_1=r,this.p10_1=t,this.q10_1=a,this.r10_1=e,this.s10_1=i,this.t10_1=u,this.u10_1=l}function u_(n,r,t){this.v10_1=n,this.w10_1=r,this.x10_1=t}function l_(n,r){this.y10_1=n,this.z10_1=r}function s_(n,r,t,a,e,i){this.a11_1=n,this.b11_1=r,this.c11_1=t,this.d11_1=a,this.e11_1=e,this.f11_1=i}function e5(n){var r=n.g11_1,t=ga;return ye("files",1,t,Pp(),null),r.q1()}function i5(n,r){var t=n.h11_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var u;n:{var l=e5(s2()),v=r.toLowerCase();if(!l.r1(v)){u=null;break n}var f=new pr,_=new B6,h=new pr,c=new B6,w=new pr,g=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=s2(),p=r.toLowerCase();v_(k,p,g,16,f,_,h,c,w,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),b=f.a4(),y=0;y<b.length;){var I=0;if(I<3)do{var B=I;I=I+1|0,b[y+B|0]<m[B]&&(m[B]=b[y+B|0]),b[y+B|0]>m[B+3|0]&&(m[B+3|0]=b[y+B|0])}while(I<3);y=y+3|0}u=new s_(b,_.a4(),h.a4(),c.a4(),w.a4(),m)}var C=u;t.r2(a,C),i=C}else i=e;return i}function v_(n,r,t,a,e,i,u,l,v,f){var _=e5(n).t1(r),h;if(_==null)return O;h=_;var c=h;if(f>12)return O;var w=c.j();n:for(;w.k();){var g=w.l(),k=Yn(g,w4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var b=p;m[b]=ct(k.n(2+b|0)),p=p+1|0}var y=m,I=new Float64Array(12);I[0]=Ha(t,y[0],y[1],y[2]),I[1]=Ka(t,y[0],y[1],y[2]),I[2]=Xa(t,y[0],y[1],y[2]);var B=0;if(B<3)do{var C=B;B=B+1|0;var A=0;if(A<3)do{var q=A;A=A+1|0,I[(3+d(C,3)|0)+q|0]=t[3+d(C,3)|0]*y[3+q|0]+t[(3+d(C,3)|0)+1|0]*y[6+q|0]+t[(3+d(C,3)|0)+2|0]*y[9+q|0]}while(A<3)}while(B<3);v_(n,m2(k.o1(14,k.o())," "),I,l5(a,k.n(1)),e,i,u,l,v,f+1|0);break;case"2":if(k.o()<8)continue n;for(var x=0,j=new Float64Array(6);x<6;){var S=x;j[S]=ct(k.n(2+S|0)),x=x+1|0}var L=j;u.s11(Ha(t,L[0],L[1],L[2])),u.s11(Ka(t,L[0],L[1],L[2])),u.s11(Xa(t,L[0],L[1],L[2])),u.s11(Ha(t,L[3],L[4],L[5])),u.s11(Ka(t,L[3],L[4],L[5])),u.s11(Xa(t,L[3],L[4],L[5])),l.t11(l5(a,k.n(1)));break;case"3":case"4":var T=k.n(0)==="3"?3:4;if(k.o()<(2+d(T,3)|0))continue n;for(var F=0,M=d(T,3),D=new Float64Array(M);F<M;){var G=F;D[G]=ct(k.n(2+G|0)),F=F+1|0}var U=D,z=l5(a,k.n(1)),H=0,X=T-2|0;if(H<X)do{var Z=H;H=H+1|0;for(var $=new Int32Array([0,Z+1|0,Z+2|0]),Y=0,J=$.length;Y<J;){var K=$[Y];Y=Y+1|0,e.s11(Ha(t,U[d(K,3)],U[d(K,3)+1|0],U[d(K,3)+2|0])),e.s11(Ka(t,U[d(K,3)],U[d(K,3)+1|0],U[d(K,3)+2|0])),e.s11(Xa(t,U[d(K,3)],U[d(K,3)+1|0],U[d(K,3)+2|0]))}}while(H<X);var Q=0,e1=T-2|0;if(Q<e1)do{var n1=Q;Q=Q+1|0,i.t11(z)}while(Q<e1);break;case"5":if(k.o()<14)continue n;for(var u1=0,R=new Float64Array(12);u1<12;){var s1=u1;R[s1]=ct(k.n(2+s1|0)),u1=u1+1|0}var a1=R,i1=0;if(i1<4)do{var _1=i1;i1=i1+1|0,v.s11(Ha(t,a1[d(_1,3)],a1[d(_1,3)+1|0],a1[d(_1,3)+2|0])),v.s11(Ka(t,a1[d(_1,3)],a1[d(_1,3)+1|0],a1[d(_1,3)+2|0])),v.s11(Xa(t,a1[d(_1,3)],a1[d(_1,3)+1|0],a1[d(_1,3)+2|0]))}while(i1<4);break}}}function bp(n,r,t){return yp(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function yp(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((d(t,3)+255|0)/4|0)<<16|((d(a,3)+255|0)/4|0)<<8|((d(e,3)+255|0)/4|0)}function Ep(n,r,t,a,e,i,u){var l=r[1]-r[0],v=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],w=v*c-f*h,g=f*_-l*c,k=l*h-v*_,p=w*w+g*g+k*k,m=Math.sqrt(p);if(m===0)return 6;w=w/m,g=g/m,k=k/m;var b=-.48*e+.36*i,y=-.8*u,I=(-.48*i-.36*e)*u,B=w*b+g*y+k*I;B<0&&(B=-B);var C=N1(B*8+.5);return C>8?8:C}function Bp(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,u=(r>>8&255)*e,l=(r&255)*e;return a&&(i=i*.42+255*.58,u=u*.42+255*.58,l=l*.42+255*.58),u5(n,i)<<16|u5(n,u)<<8|u5(n,l)}function u5(n,r){var t=N1(r+.5);return t<0?0:t>255?255:t}function Ip(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function Cp(n,r,t,a,e,i,u,l,v,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return O;var c=r[0],w=r[1],g=r[2],k=Math.min(c,w,g),p=N1(k),m=r[0],b=r[1],y=r[2],I=Math.max(m,b,y),B=N1(I)+1|0,C=t[0],A=t[1],q=t[2],x=Math.min(C,A,q),j=N1(x),S=t[0],L=t[1],T=t[2],F=Math.max(S,L,T),M=N1(F)+1|0;p<0&&(p=0),j<0&&(j=0),B>(e-1|0)&&(B=e-1|0),M>(i-1|0)&&(M=i-1|0);var D=j,G=M;if(D<=G)do{var U=D;D=D+1|0;var z=U+.5,H=p,X=B;if(H<=X)n:do{var Z=H;H=H+1|0;var $=Z+.5,Y=(r[2]-r[1])*(z-t[1])-(t[2]-t[1])*($-r[1]),J=(r[0]-r[2])*(z-t[2])-(t[0]-t[2])*($-r[2]),K=(r[1]-r[0])*(z-t[0])-(t[1]-t[0])*($-r[0]);if(h<0&&(Y=-Y,J=-J,K=-K),Y<0||J<0||K<0)continue n;var Q=Y+J+K;if(Q===0)continue n;var e1=(Y*a[0]+J*a[1]+K*a[2])/Q,n1=d(U,e)+Z|0;e1<u[n1]&&(u[n1]=e1,l[n1]=f,v[n1]=_)}while(Z!==X)}while(U!==G)}function f_(n,r,t,a,e,i,u,l,v,f,_,h){var c=e-r,w=Math.abs(c),g=i-t,k=Math.abs(g),p=Math.max(w,k),m=N1(p*2)+1|0,b=0;if(b<=m)n:do{var y=b;b=b+1|0;var I=y/m,B=N1(r+(e-r)*I),C=N1(t+(i-t)*I);if(B<0||C<0||B>=l||C>=v)continue n;var A=a+(u-a)*I,q=d(C,l)+B|0;A<=f[q]+1.5&&(_[q]=h)}while(y!==m)}function Ap(n,r,t,a){var e=Y0(),i=new B6,u=new Int8Array(r.length),l=0,v=r.length-1|0;if(l<=v)do{var f=l;l=l+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.r11_1>=256)_=xp(n,_,i),h=U0(e.t1(_));else{h=i.r11_1;var c=_,w=h;e.r2(c,w),i.t11(_)}u[f]=u4(h)}while(l<=v);return new re(t,a,i.a4(),u)}function xp(n,r,t){var a=t.n(0),e=2147483647,i=0,u=t.r11_1;if(i<u)do{var l=i;i=i+1|0;var v=t.n(l),f=(v>>16&255)-(r>>16&255)|0,_=(v>>8&255)-(r>>8&255)|0,h=(v&255)-(r&255)|0,c=(d(f,f)+d(_,_)|0)+d(h,h)|0;c<e&&(e=c,a=v)}while(i<u);return a}function pr(){this.o11_1=new Float64Array(256),this.p11_1=0}s(pr).s11=function(n){this.p11_1===this.o11_1.length&&(this.o11_1=Uu(this.o11_1,d(this.p11_1,2)));var r=this.o11_1,t=this.p11_1;this.p11_1=t+1|0,r[t]=n},s(pr).a4=function(){return Uu(this.o11_1,this.p11_1)};function B6(){this.q11_1=new Int32Array(64),this.r11_1=0}s(B6).t11=function(n){this.r11_1===this.q11_1.length&&(this.q11_1=oa(this.q11_1,d(this.r11_1,2)));var r=this.q11_1,t=this.r11_1;this.r11_1=t+1|0,r[t]=n},s(B6).n=function(n){return this.q11_1[n]},s(B6).a4=function(){return oa(this.q11_1,this.r11_1)};function qp(){for(var n=Y0(),r="",t=V(),a=Yn(a5.m10(),w4([10])).j();a.k();){var e=a.l();if(Xn(e,"0 FILE ")){var i=r;if(I1(i)>0){var u=r,l=t;n.r2(u,l)}var v=Ke(e,7);r=t1(o4(E2(v)?v:o1())),t=V()}else w8(e)||t.i(e)}var f=r;if(I1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function Pp(){return va(function(n){return e5(n)},1,0,0)}function Ha(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function Ka(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function Xa(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function l5(n,r){var t=H0(r),a=t??16;return a===16?n:a}function D3(n,r,t,a,e){return a*n+e*r*t}function N3(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function I6(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function o_(n,r,t,a,e,i,u,l,v,f){var _=D3(e,i,u,l,f),h=N3(i,u,e,l,v,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function __(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function Mp(n,r,t,a,e,i,u){return function(l,v,f){return o_(n,r,t,a,e,i,u,l,v,f),O}}function jp(n,r,t,a,e,i,u,l){return function(v,f,_){return o_(r,t,a,e,i,u,l,n.p10_1+n.s10_1[0]*v+n.s10_1[1]*f+n.s10_1[2]*_,n.q10_1+n.s10_1[3]*v+n.s10_1[4]*f+n.s10_1[5]*_,n.r10_1+n.s10_1[6]*v+n.s10_1[7]*f+n.s10_1[8]*_),O}}function Gt(){s5=this;var n=this;n.g11_1=Oe(qp),this.h11_1=Y0(),this.i11_1=.8,this.j11_1=.6,this.k11_1=.8,this.l11_1=.6,this.m11_1=16777215,this.n11_1=14722342}s(Gt).u11=function(n,r,t,a,e,i){var u=a?-1:1,l=.8,v=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)__(e,Mp(f,_,h,c,l,u,v));else{var w=n.j();n:for(;w.k();){var g=w.l(),k=i5(this,g.n10_1),p;if(k==null)continue n;p=k;var m=p;__(m.f11_1,jp(g,f,_,h,c,l,u,v))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var b=12,y=r-b*2,I=_._v-f._v,B=y/Math.max(I,1),C=t-b*2,A=c._v-h._v,q=C/Math.max(A,1),x=Math.min(B,q),j=(r-(_._v-f._v)*x)/2-f._v*x,S=(t-(c._v-h._v)*x)/2-h._v*x,L=d(r,t),T=0,F=new Float64Array(L);T<L;)F[T]=17976931348623157e292,T=T+1|0;for(var M=F,D=0,G=new Int32Array(L);D<L;)G[D]=16777215,D=D+1|0;for(var U=G,z=0,H=new Int32Array(L);z<L;)H[z]=-1,z=z+1|0;for(var X=H,Z=new Float64Array(3),$=new Float64Array(3),Y=new Float64Array(3),J=new Float64Array(3),K=new Float64Array(3),Q=new Float64Array(3),e1=V(),n1=0,u1=n.j();u1.k();){var R=u1.l(),s1=n1;n1=s1+1|0;var a1=R0(s1);n:{var i1=i5(s2(),R.n10_1),_1;if(i1==null)break n;_1=i1;for(var v1=_1,k1=R.t10_1===0||R.t10_1===2,E1=v1.a11_1,f1=0,g1=0;f1<E1.length;){var B1=0;if(B1<3)do{var h1=B1;B1=B1+1|0;var p1=E1[f1+d(h1,3)|0],P1=E1[(f1+d(h1,3)|0)+1|0],d1=E1[(f1+d(h1,3)|0)+2|0];J[h1]=R.p10_1+R.s10_1[0]*p1+R.s10_1[1]*P1+R.s10_1[2]*d1,K[h1]=R.q10_1+R.s10_1[3]*p1+R.s10_1[4]*P1+R.s10_1[5]*d1,Q[h1]=R.r10_1+R.s10_1[6]*p1+R.s10_1[7]*P1+R.s10_1[8]*d1,Z[h1]=D3(l,u,v,J[h1],Q[h1])*x+j,$[h1]=N3(u,v,l,J[h1],K[h1],Q[h1])*x+S,Y[h1]=I6(v,u,l,J[h1],K[h1],Q[h1])}while(B1<3);var M1=v1.b11_1[g1],j1=bp(s2(),M1,R.o10_1),x1=Ep(s2(),J,K,Q,l,v,u);Cp(s2(),Z,$,Y,r,t,M,U,X,Bp(s2(),j1,x1,k1),a1),f1=f1+9|0,g1=g1+1|0}var b1=Ip(s2(),R.o10_1,k1),w1=v1.c11_1;for(f1=0;f1<w1.length;){s2();var c1=w1[f1],L1=w1[f1+1|0],Z1=w1[f1+2|0],i0=R.p10_1+R.s10_1[0]*c1+R.s10_1[1]*L1+R.s10_1[2]*Z1,a0=R.q10_1+R.s10_1[3]*c1+R.s10_1[4]*L1+R.s10_1[5]*Z1,n0=R.r10_1+R.s10_1[6]*c1+R.s10_1[7]*L1+R.s10_1[8]*Z1,V1=D3(l,u,v,i0,n0)*x+j,h0=N3(u,v,l,i0,a0,n0)*x+S,F1=I6(v,u,l,i0,a0,n0),e0=new l2(V1,h0,F1),G1=e0.qb(),X1=e0.rb(),u0=e0.tf();s2();var l0=w1[f1+3|0],s0=w1[f1+4|0],p0=w1[f1+5|0],q0=R.p10_1+R.s10_1[0]*l0+R.s10_1[1]*s0+R.s10_1[2]*p0,v0=R.q10_1+R.s10_1[3]*l0+R.s10_1[4]*s0+R.s10_1[5]*p0,z0=R.r10_1+R.s10_1[6]*l0+R.s10_1[7]*s0+R.s10_1[8]*p0,b0=D3(l,u,v,q0,z0)*x+j,w0=N3(u,v,l,q0,v0,z0)*x+S,c0=I6(v,u,l,q0,v0,z0),E0=new l2(b0,w0,c0),B0=E0.qb(),r2=E0.rb(),A2=E0.tf();f_(s2(),G1,X1,u0,B0,r2,A2,r,t,M,U,b1),f1=f1+6|0}var o0=v1.e11_1;for(f1=0;f1<o0.length;){s2();var P0=o0[f1],G0=o0[f1+1|0],Q0=o0[f1+2|0],K0=R.p10_1+R.s10_1[0]*P0+R.s10_1[1]*G0+R.s10_1[2]*Q0,Z0=R.q10_1+R.s10_1[3]*P0+R.s10_1[4]*G0+R.s10_1[5]*Q0,T0=R.r10_1+R.s10_1[6]*P0+R.s10_1[7]*G0+R.s10_1[8]*Q0,v2=D3(l,u,v,K0,T0)*x+j,x2=N3(u,v,l,K0,Z0,T0)*x+S,r4=I6(v,u,l,K0,Z0,T0),L0=new l2(v2,x2,r4);s2();var f2=o0[f1+3|0],o2=o0[f1+4|0],q2=o0[f1+5|0],X0=R.p10_1+R.s10_1[0]*f2+R.s10_1[1]*o2+R.s10_1[2]*q2,z2=R.q10_1+R.s10_1[3]*f2+R.s10_1[4]*o2+R.s10_1[5]*q2,G2=R.r10_1+R.s10_1[6]*f2+R.s10_1[7]*o2+R.s10_1[8]*q2,P2=D3(l,u,v,X0,G2)*x+j,_2=N3(u,v,l,X0,z2,G2)*x+S,M2=I6(v,u,l,X0,z2,G2),h2=new l2(P2,_2,M2);s2();var t4=o0[f1+6|0],p2=o0[f1+7|0],$2=o0[f1+8|0],J0=R.p10_1+R.s10_1[0]*t4+R.s10_1[1]*p2+R.s10_1[2]*$2,W2=R.q10_1+R.s10_1[3]*t4+R.s10_1[4]*p2+R.s10_1[5]*$2,L2=R.r10_1+R.s10_1[6]*t4+R.s10_1[7]*p2+R.s10_1[8]*$2,Q4=D3(l,u,v,J0,L2)*x+j,dn=N3(u,v,l,J0,W2,L2)*x+S,wn=I6(v,u,l,J0,W2,L2),Z4=new l2(Q4,dn,wn);s2();var N4=o0[f1+9|0],C4=o0[f1+10|0],d4=o0[f1+11|0],z4=R.p10_1+R.s10_1[0]*N4+R.s10_1[1]*C4+R.s10_1[2]*d4,F2=R.q10_1+R.s10_1[3]*N4+R.s10_1[4]*C4+R.s10_1[5]*d4,A4=R.r10_1+R.s10_1[6]*N4+R.s10_1[7]*C4+R.s10_1[8]*d4,Wr=D3(l,u,v,z4,A4)*x+j,Zt=N3(u,v,l,z4,F2,A4)*x+S,Ur=I6(v,u,l,z4,F2,A4),S6=new l2(Wr,Zt,Ur),V3=(h2.qf_1-L0.qf_1)*(Z4.rf_1-L0.rf_1)-(h2.rf_1-L0.rf_1)*(Z4.qf_1-L0.qf_1),Hr=(h2.qf_1-L0.qf_1)*(S6.rf_1-L0.rf_1)-(h2.rf_1-L0.rf_1)*(S6.qf_1-L0.qf_1);V3*Hr>0&&f_(s2(),L0.qf_1,L0.rf_1,L0.sf_1,h2.qf_1,h2.rf_1,h2.sf_1,r,t,M,U,b1),f1=f1+12|0}if(i&&R.t10_1===1&&R.u10_1>0){var f3=v1.f11_1,Sn=(f3[0]+f3[3])/2,n6=f3[1],Tn=(f3[2]+f3[5])/2;s2();var gn=R.p10_1+R.s10_1[0]*Sn+R.s10_1[1]*n6+R.s10_1[2]*Tn,Ln=R.q10_1+R.s10_1[3]*Sn+R.s10_1[4]*n6+R.s10_1[5]*Tn,o3=R.r10_1+R.s10_1[6]*Sn+R.s10_1[7]*n6+R.s10_1[8]*Tn,Vt=D3(l,u,v,gn,o3)*x+j,he=N3(u,v,l,gn,Ln,o3)*x+S,na=I6(v,u,l,gn,Ln,o3),Kr=new l2(Vt,he,na),r6=Kr.qb(),Xr=Kr.rb();r6>6&&Xr>6&&r6<(r-6|0)&&Xr<(t-6|0)&&e1.i(new u_(r6/r,Xr/t,R.u10_1))}}}var ce=D6(L),T6=0;if(T6<t)do{var ra=T6;T6=T6+1|0;var ta=0;if(ta<r)n:do{var c7=ta;ta=ta+1|0;var Jr=d(ra,r)+c7|0,$r=X[Jr];if($r<0||n.n($r).t10_1!==1)continue n;var aa=!1;(c7===0||X[Jr-1|0]!==$r||c7===(r-1|0)||X[Jr+1|0]!==$r||ra===0||X[Jr-r|0]!==$r||ra===(t-1|0)||X[Jr+r|0]!==$r)&&(aa=!0),aa&&(ce[Jr]=!0)}while(ta<r)}while(T6<t);var ea=0;if(ea<L)do{var Fn=ea;if(ea=ea+1|0,ce[Fn]){U[Fn]=14722342;var _h=Fn%r|0;(_h+1|0)<r&&X[Fn+1|0]!==X[Fn]&&(U[Fn+1|0]=14722342),(Fn+r|0)<L&&X[Fn+r|0]!==X[Fn]&&(U[Fn+r|0]=14722342)}}while(ea<L);return new l_(Ap(this,U,r,t),e1)},s(Gt).v11=function(n,r,t,a,e,i,u){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,u===o?this.u11(n,r,t,a,e,i):u.u11.call(this,n,r,t,a,e,i)},s(Gt).w11=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=i5(this,a.n10_1),i;if(e==null)continue n;i=e;var u=i,l=0;if(l<8)do{var v=l;l=l+1|0;var f=(v&1)===0?u.f11_1[0]:u.f11_1[3],_=(v&2)===0?u.f11_1[1]:u.f11_1[4],h=(v&4)===0?u.f11_1[2]:u.f11_1[5],c=a.p10_1+a.s10_1[0]*f+a.s10_1[1]*_+a.s10_1[2]*h,w=a.q10_1+a.s10_1[3]*f+a.s10_1[4]*_+a.s10_1[5]*h,g=a.r10_1+a.s10_1[6]*f+a.s10_1[7]*_+a.s10_1[8]*h;c<r[0]&&(r[0]=c),w<r[1]&&(r[1]=w),g<r[2]&&(r[2]=g),c>r[3]&&(r[3]=c),w>r[4]&&(r[4]=w),g>r[5]&&(r[5]=g)}while(l<8)}return r},s(Gt).x11=function(n,r,t){for(var a=this.w11(n),e=t?-1:1,i=.8,u=.6,l=a[0],v=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var w=_[h];h=h+1|0;for(var g=new Float64Array([a[2],a[5]]),k=0,p=g.length;k<p;){var m=g[k];k=k+1|0;var b=-(-w*u+m*e*i)*.6;b>f&&(f=b,l=w,v=m)}}var y=r*20,I=l===a[0]?a[0]:a[3]-y,B=v===a[2]?a[2]:a[5]-y;return new Float64Array([I,a[1],B,I+y,a[4],B+y])};var s5;function s2(){return s5==null&&new Gt,s5}function V8(){v5=this;var n=this;n.y11_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.z11_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.a12_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.b12_1=[this.y11_1,this.z11_1,e,i]}s(V8).c12=function(n,r,t,a,e,i){var u=W().uk_1.t1(n.oo_1),l;u==null?l=null:l=u.oh_1<<16|u.ph_1<<8|u.qh_1;var v=l,f=v??1780276,_=Q1.i12(n.no_1);if(n.vo_1>=0)return new Z8(_,f,d((d(2,n.po_1)+1|0)-r|0,10),n.to_1,d(t-(d(2,n.qo_1)+1|0)|0,10),this.b12_1[n.vo_1],a,e);var h=i?0:d(t-(d(2,n.qo_1)+n.so_1|0)|0,10);return new Z8(_,f,d((d(2,n.po_1)+n.ro_1|0)-r|0,10),n.to_1,h,n.xo_1?this.a12_1:n.wo_1||n.so_1>n.ro_1?this.z11_1:this.y11_1,a,e)},s(V8).j12=function(n,r,t,a){var e=n.length>4?n[4]:86,i=W().uk_1.t1(e),u;i==null?u=null:u=i.oh_1<<16|i.ph_1<<8|i.qh_1;var l=u,v=l??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var w=n[0];w<(n[0]+n[2]|0);)h.i(new Z8(_,v,d(d(2,w+(f/2|0)|0)-r|0,10),8,d(t-d(2,c+(f/2|0)|0)|0,10),this.y11_1,a)),w=w+f|0;c=c+f|0}return h};var v5;function z3(){return v5==null&&new V8,v5}function j0(n,r){var t=x0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+vn(i.toString(),2,48)}function Ja(n,r,t){n.l12_1.s6(f5(n,r,16)).t6(32).s6(f5(n,r,8)).t6(32).s6(f5(n,r,0)).t6(32).s6(t).t6(10)}function f5(n,r,t){return j0(n,(r>>t&255)/255)}function n7(n,r,t,a,e,i,u){n.l12_1.s6(j0(n,r)).t6(32).s6(j0(n,t)).t6(32).s6(j0(n,a)).t6(32).s6(j0(n,e)).t6(32).s6(j0(n,i)).t6(32).s6(j0(n,u)).s6(" c ")}function cn(n){this.k12_1=n,this.l12_1=_6(16384),this.m12_1=V()}s(cn).n12=function(n,r,t,a,e){var i=this.m12_1,u;n:{for(var l=0,v=i.j();v.k();){var f=v.l();if(f===n){u=l;break n}l=l+1|0}u=-1}var _=u;_<0&&(this.m12_1.i(n),_=this.m12_1.o()-1|0),this.o12("P"+(_+1|0),r,t,a,e)},s(cn).p12=function(n,r,t,a,e){Ja(this,e,"rg"),this.l12_1.s6(j0(this,n)).t6(32).s6(j0(this,this.k12_1-r-a)).t6(32).s6(j0(this,t)).t6(32).s6(j0(this,a)).s6(` re f
`)},s(cn).q12=function(n,r,t,a,e,i){Ja(this,e,"RG"),this.l12_1.s6(j0(this,i)).s6(" w ").s6(j0(this,n)).t6(32).s6(j0(this,this.k12_1-r-a)).t6(32).s6(j0(this,t)).t6(32).s6(j0(this,a)).s6(` re S
`)},s(cn).r12=function(n,r,t,a,e,i,u){i=i===o?.5:i;var l;return u===o?(this.q12(n,r,t,a,e,i),l=O):l=u.q12.call(this,n,r,t,a,e,i),l},s(cn).s12=function(n,r,t,a,e,i){Ja(this,e,"RG"),this.l12_1.s6(j0(this,i)).s6(" w ").s6(j0(this,n)).t6(32).s6(j0(this,this.k12_1-r)).s6(" m ").s6(j0(this,t)).t6(32).s6(j0(this,this.k12_1-a)).s6(` l S
`)},s(cn).t12=function(n,r,t,a,e,i,u){i=i===o?.5:i;var l;return u===o?(this.s12(n,r,t,a,e,i),l=O):l=u.s12.call(this,n,r,t,a,e,i),l},s(cn).u12=function(n,r,t,a){var e=t*.5523,i=this.k12_1-r;Ja(this,a,"rg"),this.l12_1.s6(j0(this,n+t)).t6(32).s6(j0(this,i)).s6(" m "),n7(this,n+t,i+e,n+e,i+t,n,i+t),n7(this,n-e,i+t,n-t,i+e,n-t,i),n7(this,n-t,i-e,n-e,i-t,n,i-t),n7(this,n+e,i-t,n+t,i-e,n+t,i),this.l12_1.s6(`h f
`)},s(cn).v12=function(n,r,t,a,e,i,u,l){var v=t;if(l>0&&Wt().x12(v,a,i)>l){n:for(;;){var f,_=v;if(I1(_)>0?f=Wt().x12(v+"...",a,i)>l:f=!1,!f)break n;v=Yh(v,1)}var h=v;v=t1(Rg(E2(h)?h:o1()))+"..."}var c=u?n-Wt().x12(v,a,i)/2:n;Ja(this,e,"rg"),this.l12_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(j0(this,a)).s6(" Tf ").s6(j0(this,c)).t6(32).s6(j0(this,this.k12_1-r)).s6(" Td <").s6(Wt().y12(v)).s6(`> Tj ET
`)},s(cn).z12=function(n,r,t,a,e,i,u,l,v){e=e===o?1119e3:e,i=i===o?!1:i,u=u===o?!1:u,l=l===o?0:l;var f;return v===o?(this.v12(n,r,t,a,e,i,u,l),f=O):f=v.v12.call(this,n,r,t,a,e,i,u,l),f},s(cn).o12=function(n,r,t,a,e){this.l12_1.s6("q ").s6(j0(this,a)).s6(" 0 0 ").s6(j0(this,e)).t6(32).s6(j0(this,r)).t6(32).s6(j0(this,this.k12_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function r7(){o5=this;var n=this;n.w12_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}s(r7).x12=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var u=C1(n,e);e=e+1|0;var l=a,v=this.w12_1,f=j2(u)-32|0,_;0<=f&&f<=(v.length-1|0)?_=v[f]:_=600,a=l+_|0}return a/1e3*r*(t?1.07:1)},s(r7).y12=function(n){for(var r=d(n.length,2),t=_6(r),a=0,e=n.length;a<e;){var i=C1(n,a);a=a+1|0;var u,l,v=j2(i);if(32<=v&&v<=126)l=!0;else{var f=j2(i);l=160<=f?f<=255:!1}l?u=j2(i):i===8211?u=150:i===8212?u=151:i===8226?u=149:u=63;var _=u;t.s6(vn(J6(_,16),2,48))}return t.toString()};var o5;function Wt(){return o5==null&&new r7,o5}function mr(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function _5(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function $a(n,r){var t=x0(r*100);return"$"+(t/100|0)+"."+vn((t%100|0).toString(),2,48)}function t7(n){this.a13_1=n,this.b13_1=V()}s(t7).c13=function(){var n=new cn(792);return this.b13_1.i(n),n};function Rp(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function Ut(){this.d13_1=Y0()}s(Ut).e13=function(n,r){var t=this.d13_1,a=E(n,r),e=t.t1(a),i;if(e==null){var u=new A0(n,r,0,0,n.hj_1,n.ij_1,0,0),l=s2().v11(X2(z3().c12(u,n.hj_1,n.ij_1,3,0,!1)),180,130).y10_1;t.r2(a,l),i=l}else i=e;return i};function h_(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return d0();var e=a,i=Nn(x4(0,t),e),u=V(),l=i.v_1,v=i.w_1,f=i.x_1;if(f>0&&l<=v||f<0&&v<=l)do{var _=l;l=l+f|0;var h=_,c=Nn(x4(0,r),e),w=S1(O1(c,10)),g=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&g<=k||p<0&&k<=g)do{var m=g;g=g+p|0;var b=m,y=new Int32Array([b,h,e,e,86]);w.i(y)}while(m!==k);var I=w;H4(u,I)}while(_!==v);return u}function h5(n,r,t,a,e,i){i=i===o?7.5:i,r.u12(t,a,i+1.2,16777215),r.u12(t,a,i,1976635),r.z12(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function c_(n,r,t,a,e,i,u,l,v,f,_,h,c,w){_=_===o?null:_,c=c===o?!1:c,w=w===o?new Ut:w;for(var g=V(),k=t.j();k.k();){var p=k.l();p.uo_1===a&&g.i(p)}for(var m=g,b=S1(O1(m,10)),y=m.j();y.k();){var I=y.l(),B=I.to_1;b.i(B)}var C=t6(b),A=a===4?L6(C):qh(C),q;if(e)q=X2(m);else{for(var x=S1(O1(A,10)),j=A.j();j.k();){for(var S=j.l(),L=V(),T=m.j();T.k();){var F=T.l();F.to_1===S&&L.i(F)}x.i(L)}q=x}for(var M=q,D=V(),G=t.j();G.k();){var U=G.l();U.uo_1<a&&D.i(U)}var z=m7(D),H=_??0,X;if(c){var Z;n:{var $;if(N(t,W1)?$=t.m():$=!1,$){Z=!1;break n}for(var Y=t.j();Y.k();){var J=Y.l();if(J.uo_1===1&&J.to_1===0){Z=!0;break n}}Z=!1}X=Z}else X=!1;var K=X,Q=l.m()&&K?h_(n,i,u):l,e1;if(K&&a===1&&_!=null?e1=!Q.m():e1=!1,e1){var n1=r.c13();n1.z12(40,52,"Step "+H+": Lay the baseplates on the back ring",17,o,!0,o,532),n1.z12(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var u1=S1(O1(z,10)),R=z.j();R.k();){var s1=R.l(),a1=z3().c12(s1,i,u,0,0,!1);u1.i(a1)}for(var i1=u1,_1=V(),v1=Q.j();v1.k();){var k1=v1.l(),E1=z3().j12(k1,i,u,1);H4(_1,E1)}for(var f1=U2(i1,_1),g1=M0(),B1=Q.j();B1.k();){var h1=B1.l(),p1=h1[2]===48?"48 x 48 baseplate":h1[2]===32?"32 x 32 baseplate":"16 x 16 plate",P1=g1.t1(p1),d1=(P1??0)+1|0;g1.r2(p1,d1)}var M1=g1.w1();n1.z12(40,96,m2(M1,"   ",o,o,o,o,Wp),11,o,!0),d_(n,n1,f1,112,!1,null),n1.z12(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),H=H+1|0}for(var j1=0,x1=M.j();x1.k();){var b1=x1.l(),w1=j1;j1=w1+1|0;var c1=R0(w1),L1=r.c13(),Z1=v;if(_!=null&&(Z1=Xe(v,"Step "+_,"Step "+H)),M.o()>1){var i0=Z1;Z1=i0+(a===2?" (course "+(c1+1|0)+" of "+M.o()+")":a===3?"":" (part "+(c1+1|0)+" of "+M.o()+")")}L1.z12(40,52,Z1,17,o,!0,o,532);var a0=f;M.o()>1&&c1>0&&a===2&&(a0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),L1.z12(40,70,a0,9.5,4937059,o,o,532);var n0=c5($4,b1);if(e){var V1=14*((n0.o()+1|0)/2|0)+40,h0=k_($4,L1,t,b1,z,i,u,l,40,96,532,696-V1-60,h),F1=h0+24;L1.z12(40,F1,"Parts for this step",10.5,o,!0),F1=F1+16;for(var e0=0,G1=n0.j();G1.k();){var X1=G1.l(),u0=e0;e0=u0+1|0;var l0=R0(u0),s0=40+(l0%2|0)*(532/2),p0=F1+d(l0/2|0,14),q0=h.t1(E(X1.f13_1,X1.g13_1.eh_1));L1.z12(s0,p0,""+(q0??0),9.5,o,!0),L1.p12(s0+20,p0-9,15,11,mr($4,X1.g13_1)),L1.r12(s0+20,p0-9,15,11,13751771),L1.z12(s0+40,p0,"x"+X1.h13_1+"  "+X1.f13_1.ej_1+" "+X1.f13_1.fj_1+", "+w2().lr(X1.g13_1),8.5,o,o,o,532/2-46)}L1.z12(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059)}else{var v0=6,z0=532/v0,b0=((n0.o()+v0|0)-1|0)/v0|0,w0=84,c0=b0*70+8;L1.p12(40,w0,532,c0,15987958);for(var E0=0,B0=n0.j();B0.k();){var r2=B0.l(),A2=E0;E0=A2+1|0;var o0=R0(A2),P0=40+(o0%v0|0)*z0,G0=w0+6+(o0/v0|0)*70;L1.n12(w.e13(r2.f13_1,r2.g13_1.eh_1),P0+(z0-66)/2,G0,66,48);var Q0=$4,K0=P0+12,Z0=G0+9,T0=h.t1(E(r2.f13_1,r2.g13_1.eh_1));h5(Q0,L1,K0,Z0,T0??0),L1.z12(P0+z0/2,G0+62,""+r2.h13_1+"x",11,o,!0,!0)}var v2;if(a===4)v2=!0;else{var x2;!c&&a<=1?x2=!l.m():x2=!1,v2=x2}var r4=v2,L0=K?a>=1:!0,f2;if(L0){for(var o2=V(),q2=Q.j();q2.k();){var X0=q2.l(),z2=z3().j12(X0,i,u,2);H4(o2,z2)}f2=o2}else f2=d0();for(var G2=f2,P2=S1(O1(z,10)),_2=z.j();_2.k();){var M2=_2.l(),h2=z3().c12(M2,i,u,0,0,!1);P2.i(h2)}for(var t4=U2(G2,P2),p2=S1(O1(b1,10)),$2=b1.j();$2.k();){var J0=$2.l(),W2=z3(),L2=h.t1(E(J0.no_1,J0.oo_1)),Q4=W2.c12(J0,i,u,1,L2??0,!1);p2.i(Q4)}for(var dn=U2(t4,p2),wn=$4,Z4=w0+c0+10,N4=S1(O1(b1,10)),C4=b1.j();C4.k();){var d4=C4.l(),z4=z3().c12(d4,i,u,1,0,!1);N4.i(z4)}d_(wn,L1,dn,Z4,r4,N4),L1.z12(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059)}H4(z,b1),H=H+1|0}return H}function d_(n,r,t,a,e,i){var u=736-a,l=u*.52,v=u-l-8,f=532,_=s2().v11(t,N1(f*2.4),N1(l*2.4),e);r.n12(_.y10_1,40,a,f,l);var h;if(i==null)h=null;else{var c=s2().w11(i),w;c[3]-c[0]<=400&&c[5]-c[2]<=400?w=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):w=null,h=w}var g=h,k=g??s2().x11(t,8,e),p=a+l+8,m=s2().u11(t,N1(f*2),N1(v*2),e,k,!0);r.r12(40,p,f,v,13751771),r.n12(m.y10_1,40,p,f,v);for(var b=m.z10_1.j();b.k();){var y=b.l();h5(n,r,40+y.v10_1*f,p+y.w10_1*v,y.x10_1,6.5)}}function w_(n,r,t){this.f13_1=n,this.g13_1=r,this.h13_1=t}function c5(n,r){for(var t=M0(),a=r.j();a.k();){var e=a.l(),i=E(e.no_1,e.oo_1),u=t.t1(i),l=(u??0)+1|0;t.r2(i,l)}for(var v=t.w1(),f=S1(O1(v,10)),_=v.j();_.k();){var h=_.l(),c=h.p1(),w=h.q1(),g=W().uk_1.t1(c.ac_1),k=new w_(c.zb_1,g??W().vk_1,w);f.i(k)}var p=Up,m=new br(p);return F0(f,m)}function g_(n,r){for(var t=c5(n,r),a=S1(O1(t,10)),e=0,i=t.j();i.k();){var u=i.l(),l=e;e=l+1|0;var v=R0(l),f=E(E(u.f13_1,u.g13_1.eh_1),v+1|0);a.i(f)}return ps(a)}function Sp(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function k_(n,r,t,a,e,i,u,l,v,f,_,h,c){for(var w=0,g=0,k=i-1|0,p=u-1|0,m=t.j();m.k();)for(var b=m.l(),y=H1().i13(b).j();y.k();){var I=y.l(),B=I.qb(),C=I.rb(),A=w;w=Math.min(A,B);var q=g;g=Math.min(q,C);var x=k;k=Math.max(x,B);var j=p;p=Math.max(j,C)}var S=(k-w|0)+1|0,L=(p-g|0)+1|0,T=_/S,F=h/L,M=Math.min(T,F),D=v+(_-M*S)/2-w*M,G=f-g*M;r.p12(D,G,i*M,u*M,15987958);for(var U=l.j();U.k();){var z=U.l();r.q12(D+z[0]*M,G+z[1]*M,z[2]*M,z[3]*M,10265519,.6)}r.q12(D,G,i*M,u*M,4937059,.6);var H=e.j();n:for(;H.k();){var X=H.l(),Z=W().uk_1.t1(X.oo_1),$;if(Z==null)continue n;$=Z;for(var Y=$,J=H1().i13(X).j();J.k();){var K=J.l(),Q=K.qb(),e1=K.rb();r.p12(D+Q*M,G+e1*M,M+.2,M+.2,Sp(n,Y))}}var n1=M*.75,u1=Math.min(10,n1),R=a.j();n:for(;R.k();){var s1=R.l(),a1=W().uk_1.t1(s1.oo_1),i1;if(a1==null)continue n;i1=a1;for(var _1=i1,v1=H1().i13(s1),k1=v1.j();k1.k();){var E1=k1.l(),f1=E1.qb(),g1=E1.rb();r.p12(D+f1*M,G+g1*M,M+.2,M+.2,mr(n,_1))}if(s1.vo_1<0){if(r.q12(D+s1.po_1*M,G+s1.qo_1*M,s1.ro_1*M,s1.so_1*M,1119e3,.8),u1>=3){var B1=D+(s1.po_1+s1.ro_1/2)*M,h1=G+(s1.qo_1+s1.so_1/2)*M+u1*.36,p1=c.t1(E(s1.no_1,s1.oo_1));r.z12(B1,h1,""+(p1??0),u1,_5(n,_1),!0,!0)}}else{for(var P1=v1.j();P1.k();){var d1=P1.l(),M1=d1.qb(),j1=d1.rb();r.q12(D+M1*M,G+j1*M,M,M,1119e3,.8)}if(u1>=3){var x1=D+(s1.po_1+.5)*M,b1=G+(s1.qo_1+.5)*M+u1*.36,w1=c.t1(E(s1.no_1,s1.oo_1));r.z12(x1,b1,""+(w1??0),u1,_5(n,_1),!0,!0)}}}return G+(p+1|0)*M}function Tp(n,r,t){for(var a=0,e=r.b13_1.j();e.k();){var i=e.l(),u=a;a=u+1|0;var l=R0(u);l>0&&(i.t12(40,758,572,758,13751771),i.z12(40,770,t,8,4937059,o,o,360),i.z12(512,770,"Page "+(l+1|0)+" of "+r.b13_1.o(),8,4937059))}}function Lp(n,r,t,a){r.p12(0,0,612,96,1976635),r.z12(40,46,t,24,16777215,!0,o,532),r.z12(40,72,"Building instructions",12,13358561);var e=Fp(n,a),i=532,u=470,l=u*e,v=Math.min(i,l),f=v/e,_=(612-v)/2;r.o12("Im1",_,120,v,f),r.r12(_,120,v,f,13751771);for(var h=120+f+34,c=Hp,w=f0([E("Size",""+a.hi_1+" x "+a.ii_1+" studs ("+c(a.hi_1)+" x "+c(a.ii_1)+" cm)"),E("Pieces",""+a.qi_1.mk_1),E("Lots",""+a.qi_1.nk_1),E("Style",a.gi_1.sj_1.ur_1),E("Backing",a.gi_1.tj_1.rn_1),E("Estimated cost",$a(n,a.qi_1.fk_1)+" Pick a Brick, "+$a(n,a.qi_1.gk_1)+" BrickLink")]),g=0,k=w.j();k.k();){var p=k.l(),m=g;g=m+1|0;var b=R0(m),y=p.qb(),I=p.rb(),B=h+d(b,17);r.z12(40,B,y,10,4937059),r.z12(132,B,I,10,o,!0,o,440)}r.z12(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function Fp(n,r){var t=k5.j13(r);return t.zb_1/t.ac_1}function Op(n,r,t){for(var a=Kp,e=Xp,i=F0(t.pi_1,Ia([a,e,Jp(t)])),u=36,l=0,v=iu(i,u).j();v.k();){var f=v.l(),_=l;l=_+1|0;var h=R0(_),c=r.c13();c.z12(40,52,h===0?"Parts list":"Parts list (continued)",18,o,!0),c.z12(40,70,""+t.qi_1.mk_1+" pieces in "+t.qi_1.nk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var w=new Float64Array([40,70,102,144,302,440,472,506]),g=f0(["","No.","Qty","Part","Color","BL","LD","Est."]),k=92,p=0,m=g.j();m.k();){var b=m.l(),y=p;p=y+1|0;var I=R0(y);c.z12(w[I],k,b,8.5,4937059,!0)}c.t12(40,k+5,572,k+5,13751771),k=k+19;for(var B=f.j();B.k();){var C=B.l();c.p12(40,k-10,18,13,mr($4,C.qg_1)),c.r12(40,k-10,18,13,13751771),c.z12(w[1],k,C.pg_1.mj_1?"-":C.yg_1.toString(),9,o,!0),c.z12(w[2],k,"x"+C.rg_1,9),c.z12(w[3],k,g0().dp(C.pg_1,t.gi_1)+" "+g0().cp(C.pg_1,t.gi_1),9,o,o,o,152),c.z12(w[4],k,w2().lr(C.qg_1),9,o,o,o,132),c.z12(w[5],k,C.qg_1.eh_1.toString(),9),c.z12(w[6],k,w2().k13(C.qg_1.eh_1).toString(),9),c.z12(w[7],k,$a($4,C.wg_1),9),k=k+17.5}}}function p_(n,r,t,a,e,i,u){this.l13_1=n,this.m13_1=r,this.n13_1=t,this.o13_1=a,this.p13_1=e,this.q13_1=i,this.r13_1=u}function Dp(n,r){for(var t=V(),a={_v:V()},e=r.oi_1.j();e.k();){var i=e.l(),u;a._v.m()?u=!1:u=Y2(a._v).tp_1!==i.tp_1||i.up_1,u&&d5(a,t),a._v.i(i),i.up_1&&d5(a,t)}return d5(a,t),t}function Np(n,r,t){r.z12(40,52,"Section map",18,o,!0),r.z12(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.hi_1,u=e/t.ii_1,l=Math.min(i,u),v=(612-l*t.hi_1)/2,f=92,_=$p,h=0,c=t.ii_1;if(h<c)do{var w=h;h=h+1|0;for(var g=0;g<t.hi_1;){var k=t.ji_1[d(w,t.hi_1)+g|0],p=t.ti_1,m=(p==null?null:p[d(w,t.hi_1)+g|0])===!0,b=1;n:for(;;){var y;if((g+b|0)<t.hi_1&&t.ji_1[(d(w,t.hi_1)+g|0)+b|0]===k){var I=t.ti_1;y=(I==null?null:I[(d(w,t.hi_1)+g|0)+b|0])===!0===m}else y=!1;if(!y)break n;b=b+1|0}if(!m){var B=W().uk_1.t1(k);B==null||r.p12(v+g*l,f+w*l,b*l+.2,l+.2,_(B))}g=g+b|0}}while(h<c);var C=(t.hi_1+15|0)/16|0,A=(t.ii_1+15|0)/16|0,q=0;if(q<A)do{var x=q;q=q+1|0;var j=0;if(j<C)do{var S=j;j=j+1|0;var L=d(S,16),T=d(x,16),F=t.hi_1-L|0,M=Math.min(16,F),D=t.ii_1-T|0,G=Math.min(16,D);r.q12(v+L*l,f+T*l,M*l,G*l,1119e3,1.2);var U=Math.min(M,G)*l*.34,z=Math.min(22,U),H=v+(L+M/2)*l,X=f+(T+G/2)*l;r.u12(H,X,z*.9,16777215),r.z12(H,X+z*.36,H2(vu(65,x))+(S+1|0),z,o,!0,!0)}while(j<C)}while(q<A)}function zp(n,r,t,a){r.z12(40,52,a.l13_1,17,o,!0,o,532),r.z12(40,70,a.m13_1,9.5,4937059,o,o,532);var e=92,i=e/t.hi_1,u=64/t.ii_1,l=Math.min(i,u),v=572-t.hi_1*l;r.p12(v,84,t.hi_1*l,t.ii_1*l,15067115),r.p12(v+a.o13_1*l,84+a.p13_1*l,a.q13_1*l,a.r13_1*l,14034984),r.r12(v,84,t.hi_1*l,t.ii_1*l,4937059),r.z12(40,96,"Columns "+(a.o13_1+1|0)+"-"+(a.o13_1+a.q13_1|0)+", rows "+(a.p13_1+1|0)+"-"+(a.p13_1+a.r13_1|0),9.5,o,!0);for(var f=160,_=a.n13_1,h=V(),c=_.j();c.k();){var w=c.l(),g=w.xp_1;H4(h,g)}for(var k=M0(),p=h.j();p.k();){var m=p.l(),b=E(m.pg_1,m.qg_1.eh_1),y=k.t1(b),I;if(y==null){var B=V();k.r2(b,B),I=B}else I=y;var C=I;C.i(m)}var A=k.o(),q=14*((A+1|0)/2|0)+30,x=Math.min(350,q),j=792-f-x-62,S=512/a.q13_1,L=j/a.r13_1,T=Math.min(S,L),F=(612-T*a.q13_1)/2+8,M=f,D;if(Y2(a.n13_1).up_1)D=d0();else{for(var G=a.n13_1,U=V(),z=G.j();z.k();){var H=z.l(),X=H.vp_1;H4(U,X)}D=U}var Z=D;if(Y2(a.n13_1).up_1){r.p12(F,M,a.q13_1*T,a.r13_1*T,2830394);for(var $=t.li_1.j();$.k();){var Y=$.l();r.q12(F+Y.co_1*T,M+Y.do_1*T,Y.eo_1*T,Y.fo_1*T,16777215,1.2)}for(var J=t.mi_1.j();J.k();){var K=J.l(),Q=F+K.zt_1*T,e1=M+K.au_1*T,n1=T*.32,u1=Math.max(2.5,n1);r.u12(Q,e1,u1,16765952)}}else r.p12(F,M,a.q13_1*T,a.r13_1*T,15987958);var R=O6(T*.46,4,12),s1=Z.j();n:for(;s1.k();){var a1=s1.l(),i1=F+(a1.co_1-a.o13_1|0)*T,_1=M+(a1.do_1-a.p13_1|0)*T,v1=a1.eo_1*T,k1=a1.fo_1*T;if(g0().s13(a1.ao_1,t.gi_1)){var E1=i1+v1/2,f1=_1+k1/2,g1=Math.min(v1,k1);r.u12(E1,f1,g1*.47,mr(n,a1.bo_1))}else r.p12(i1+.4,_1+.4,v1-.8,k1-.8,mr(n,a1.bo_1));var B1=t.ri_1.t1(a1.bo_1.eh_1),h1;if(B1==null)continue n;h1=B1;var p1=h1,P1=0,d1=a1.fo_1;if(P1<d1)do{var M1=P1;P1=P1+1|0;var j1=0,x1=a1.eo_1;if(j1<x1)do{var b1=j1;j1=j1+1|0,r.z12(i1+(b1+.5)*T,_1+(M1+.5)*T+R*.36,p1.toString(),R,_5(n,a1.bo_1),!0,!0)}while(j1<x1)}while(P1<d1)}var w1=0,c1=a.q13_1;if(w1<=c1)do{var L1=w1;w1=w1+1|0,r.s12(F+L1*T,M,F+L1*T,M+a.r13_1*T,((a.o13_1+L1|0)%4|0)===0?4937059:13751771,((a.o13_1+L1|0)%4|0)===0?.7:.25)}while(L1!==c1);var Z1=0,i0=a.r13_1;if(Z1<=i0)do{var a0=Z1;Z1=Z1+1|0,r.s12(F,M+a0*T,F+a.q13_1*T,M+a0*T,((a.p13_1+a0|0)%4|0)===0?4937059:13751771,((a.p13_1+a0|0)%4|0)===0?.7:.25)}while(a0!==i0);var n0=T*.6,V1=Math.min(7.5,n0),h0=T<11?4:1,F1=0,e0=a.q13_1;if(F1<e0)do{var G1=F1;F1=F1+1|0,(G1===0||(((a.o13_1+G1|0)+1|0)%h0|0)===0)&&r.z12(F+(G1+.5)*T,M-4,""+((a.o13_1+G1|0)+1|0),V1,4937059,o,!0)}while(F1<e0);var X1=0,u0=a.r13_1;if(X1<u0)do{var l0=X1;X1=X1+1|0,(l0===0||(((a.p13_1+l0|0)+1|0)%h0|0)===0)&&r.z12(F-4-Wt().x12(""+((a.p13_1+l0|0)+1|0),V1,!1),M+(l0+.5)*T+V1*.36,""+((a.p13_1+l0|0)+1|0),V1,4937059)}while(X1<u0);var s0=M+a.r13_1*T+24;r.z12(40,s0,"Parts for this section",10.5,o,!0),s0=s0+16;for(var p0=a.n13_1,q0=V(),v0=p0.j();v0.k();){var z0=v0.l(),b0=z0.xp_1;H4(q0,b0)}for(var w0=M0(),c0=q0.j();c0.k();){var E0=c0.l(),B0=E(E0.pg_1,E0.qg_1.eh_1),r2=w0.t1(B0),A2;if(r2==null){var o0=V();w0.r2(B0,o0),A2=o0}else A2=r2;var P0=A2;P0.i(E0)}for(var G0=w0.v1(),Q0=S1(O1(G0,10)),K0=G0.j();K0.k();){for(var Z0=K0.l(),T0=Y2(Z0),v2=0,x2=Z0.j();x2.k();){var r4=x2.l(),L0=v2;v2=L0+r4.rg_1|0}var f2=v2,o2=E(T0,f2);Q0.i(o2)}for(var q2=Yp,X0=new yr(q2),z2=F0(Q0,X0),G2=d(_0(N1((746-s0)/14),1),2),P2=0,_2=On(z2,G2).j();_2.k();){var M2=_2.l(),h2=P2;P2=h2+1|0;var t4=R0(h2),p2=M2.qb(),$2=M2.rb(),J0=40+(t4%2|0)*(532/2),W2=s0+d(t4/2|0,14);r.p12(J0,W2-9,15,11,mr($4,p2.qg_1)),r.r12(J0,W2-9,15,11,13751771);var L2=p2.pg_1.mj_1?"":"#"+p2.yg_1+" ";r.z12(J0+20,W2,L2+" x"+$2+"  "+g0().hs(p2.pg_1,t.gi_1)+", "+w2().lr(p2.qg_1)+" (BL "+p2.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}z2.o()>G2&&r.z12(40,750,"+"+(z2.o()-G2|0)+" more lots: see the parts list.",8,4937059)}function m_(n,r,t,a){var e=new N2(262144),i=V();e.av(`%PDF-1.4
`);var u=37,l=j2(u);e.uu(l);for(var v=new Int32Array([226,227,207,211]),f=0,_=v.length;f<_;){var h=v[f];f=f+1|0,e.uu(h)}var c=10,w=j2(c);e.uu(w);var g=7,k=ws(t),p=m2(k," ",o,o,o,o,Qp(g));G3(i,e,Zp(e)),G3(i,e,Vp(e,t,p)),G3(i,e,nm(e)),G3(i,e,rm(e)),G3(i,e,tm(a,e)),G3(i,e,am(e,r));for(var m=V(),b=t.j();b.k();)for(var y=b.l(),I=y.m12_1.j();I.k();){var B=I.l(),C;n:{var A;if(N(m,W1)?A=m.m():A=!1,A){C=!0;break n}for(var q=m.j();q.k();){var x=q.l();if(x===B){C=!1;break n}}C=!0}C&&m.i(B)}for(var j=g+d(t.o(),2)|0,S=0,L=t.j();L.k();){var T=L.l(),F=S;S=F+1|0;for(var M=R0(F),D=(g+d(M,2)|0)+1|0,G=T.m12_1,U=S1(O1(G,10)),z=0,H=G.j();H.k();){var X=H.l(),Z=z;z=Z+1|0;var $=R0(Z)+1|0,Y;n:{for(var J=0,K=m.j();K.k();){var Q=K.l();if(Q===X){Y=J;break n}J=J+1|0}Y=-1}var e1=" /P"+$+" "+(j+Y|0)+" 0 R";U.i(e1)}var n1=m2(U,"");G3(i,e,em(e,D,n1)),G3(i,e,im(T,e))}for(var u1=m.j();u1.k();){var R=u1.l();G3(i,e,um(R,e))}var s1=e.tu_1;e.av(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var a1=i.j();a1.k();){var i1=a1.l();e.av(vn(i1.toString(),10,48)+` 00000 n 
`)}return e.av(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+s1+`
%%EOF
`),e.bv()}function br(n){this.t13_1=n}s(br).ha=function(n,r){return this.t13_1(n,r)},s(br).compare=function(n,r){return this.ha(n,r)},s(br).h2=function(){return this.t13_1},s(br).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(br).hashCode=function(){return R1(this.h2())};function yr(n){this.u13_1=n}s(yr).ha=function(n,r){return this.u13_1(n,r)},s(yr).compare=function(n,r){return this.ha(n,r)},s(yr).h2=function(){return this.u13_1},s(yr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(yr).hashCode=function(){return R1(this.h2())};function Gp(n){return""+(d(n,8)/10|0)+"."+(d(n,8)%10|0)}function Wp(n){return""+n.q1()+" x "+n.p1()}function Up(n,r){var t=n.f13_1.y1_1,a=r.f13_1.y1_1;return C0(t,a)}function Hp(n){return""+(d(n,8)/10|0)+"."+(d(n,8)%10|0)}function Kp(n){return n.pg_1.mj_1}function Xp(n){return n.yg_1}function Jp(n){return function(r){return g0().dp(r.pg_1,n.gi_1)}}function d5(n,r){if(n._v.m())return O;var t=Y2(n._v).zp_1,a=Y2(n._v).qp_1,e=k7(n._v).qp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,u=i+": "+Y2(n._v).tp_1,l=Y2(n._v).sp_1,v;n._v.o()===1?v=l:v=null;var f=v;r.i(new p_(u,f??"Place one color group at a time, in the order listed.",n._v,t.iu_1,t.ju_1,t.ku_1,t.lu_1)),n._v=V()}function $p(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function Yp(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return C0(t,a)}function G3(n,r,t){n.i(r.tu_1),r.av(""+n.o()+` 0 obj
`),t(),r.av(`
endobj
`)}function w5(n,r,t){var a=cr().tv(t);n.av("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.zu(a),n.av(`
endstream`)}function Qp(n){return function(r){return""+(n+d(r,2)|0)+" 0 R"}}function Zp(n){return function(){return n.av("<< /Type /Catalog /Pages 2 0 R >>"),O}}function Vp(n,r,t){return function(){return n.av("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),O}}function nm(n){return function(){return n.av("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),O}}function rm(n){return function(){return n.av("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),O}}function tm(n,r){return function(){for(var t=d(n.x13_1.length,6),a=_6(t),e=n.x13_1,i=0,u=e.length;i<u;){var l=e[i];i=i+1|0,a.s6(vn(J6(l&16777215,16),6,48))}var v=a.toString();return w5(r,"/Type /XObject /Subtype /Image /Width "+n.v13_1+" /Height "+n.w13_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.x13_1.length-1|0)+" <"+v+">]",n.y13_1),O}}function am(n,r){return function(){for(var t=r,a=S1(I1(t)),e=0;e<I1(t);){var i=O2(t,e);e=e+1|0;var u=j2(i),l=vn(J6(u,16),4,48);a.i(l)}return n.av("<< /Title <FEFF"+m2(a,"")+"> /Creator <"+Wt().y12("StudCraft")+"> >>"),O}}function em(n,r,t){return function(){return n.av("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),O}}function im(n,r){return function(){return w5(r,"",wt(n.l12_1.toString())),O}}function um(n,r){return function(){for(var t=d(n.x13_1.length,6),a=_6(t),e=n.x13_1,i=0,u=e.length;i<u;){var l=e[i];i=i+1|0,a.s6(vn(J6(l&16777215,16),6,48))}var v=a.toString();return w5(r,"/Type /XObject /Subtype /Image /Width "+n.v13_1+" /Height "+n.w13_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.x13_1.length-1|0)+" <"+v+">]",n.y13_1),O}}function Er(){this.z13_1=612,this.a14_1=792,this.b14_1=40,this.c14_1=4937059,this.d14_1=13751771,this.e14_1=1976635}s(Er).f14=function(n,r){var t=e3.g14(n),a=new t7(t);Lp(this,a.c13(),t,r),Op(this,a,r),Np(this,a.c13(),r);for(var e=r.xi_1,i=S1(O1(e,10)),u=e.j();u.k();){var l=u.l(),v=l.uo_1;i.i(v)}for(var f=L6(t6(i)),_=0,h=new Ut,c=r.gi_1.sj_1.equals(S2()),w=Dp(this,r).j();w.k();){var g=w.l(),k,p=p7(g.n13_1);if((p==null?null:p.tp_1)==="Frame"?k=_<f.o():k=!1,k){var m=f.n(_);_=_+1|0,c_(this,a,r.xi_1,m,c,r.hi_1,r.ii_1,this.h14(r),g.l13_1,Y2(g.n13_1).sp_1,o,g_(this,r.xi_1),r.gi_1.tj_1.un()!=null,h)}else zp(this,a.c13(),r,g)}for(var b=0,y=a.b13_1.j();y.k();){var I=y.l(),B=b;b=B+1|0;var C=R0(B);C>0&&(I.t12(40,758,572,758,13751771),I.z12(40,770,t,8,4937059,o,o,360),I.z12(512,770,"Page "+(C+1|0)+" of "+a.b13_1.o(),8,4937059))}return m_(this,t,a.b13_1,k2().s14(r,1200))},s(Er).t14=function(n,r,t,a,e,i,u,l){var v=e3.g14(n),f=new t7(v),_=c5(this,r),h=g_(this,r),c=f.c13();c.p12(0,0,612,96,1976635),c.z12(40,46,v,24,16777215,!0,o,532),c.z12(40,72,"Frame building instructions",12,13358561);var w=new Ut,g;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.uo_1!==4&&k.i(m)}g=k_(this,c,r,k,d0(),t,a,u,40,120,532,430,h)}else{for(var b=u.m()&&i?h_(this,t,a):u,y=V(),I=b.j();I.k();){var B=I.l(),C=z3().j12(B,t,a,3);H4(y,C)}for(var A=y,q=V(),x=r.j();x.k();){var j=x.l();j.uo_1!==4&&q.i(j)}for(var S=S1(O1(q,10)),L=q.j();L.k();){var T=L.l(),F=z3().c12(T,t,a,3,0,!1);S.i(F)}var M=U2(A,S);c.n12(s2().v11(M,N1(532*2.4),N1(430*2.4)).y10_1,40,120,532,430),g=550}for(var D=g,G=0,U=_.j();U.k();){var z=U.l();G=G+z.h13_1*W().wn(z.f13_1,z.g13_1)}for(var H=0,X=_.j();X.k();){var Z=X.l();H=H+Z.h13_1*W().xn(Z.f13_1,Z.g13_1)}for(var $=Gp,Y=U2(U2(f0([E("Goes around",""+t+" x "+a+" studs ("+$(t)+" x "+$(a)+" cm)"),E("Parts",""+r.o()+" in "+_.o()+" lots")]),l),X2(E("Estimated cost",$a(this,G)+" Pick a Brick, "+$a(this,H)+" BrickLink"))),J=0,K=Y.j();K.k();){var Q=K.l(),e1=J;J=e1+1|0;var n1=R0(e1),u1=Q.qb(),R=Q.rb(),s1=D+34+d(n1,17);c.z12(40,s1,u1,10,4937059),c.z12(132,s1,R,10,o,!0,o,440)}c.z12(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var a1=f.c13();a1.z12(40,52,"Parts list",18,o,!0),a1.z12(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var i1=96,_1=_.j();_1.k();){var v1=_1.l();if(e){var k1=a1,E1=i1,f1=h.t1(E(v1.f13_1,v1.g13_1.eh_1));k1.z12(40,E1,""+(f1??0),11,o,!0),a1.p12(64,i1-10,18,13,mr(this,v1.g13_1)),a1.r12(64,i1-10,18,13,13751771)}else{var g1=a1,B1=48,h1=i1-4,p1=h.t1(E(v1.f13_1,v1.g13_1.eh_1));h5(this,g1,B1,h1,p1??0),a1.n12(w.e13(v1.f13_1,v1.g13_1.eh_1),60,i1-16,30,22)}a1.z12(94,i1,"x"+v1.h13_1,10,o,!0),a1.z12(126,i1,v1.f13_1.ej_1+" "+v1.f13_1.fj_1,10,o,o,o,220),a1.z12(356,i1,w2().lr(v1.g13_1)+" (BL "+v1.g13_1.eh_1+")",10,o,o,o,190),i1=i1+25,i1>732&&(a1=f.c13(),a1.z12(40,52,"Parts list (continued)",18,o,!0),i1=84)}for(var P1=1,d1=S1(O1(r,10)),M1=r.j();M1.k();){var j1=M1.l(),x1=j1.uo_1;d1.i(x1)}for(var b1=L6(t6(d1)).j();b1.k();){var w1=b1.l(),c1=H1().pp(w1,e,i),L1=c1.qb(),Z1=c1.rb();P1=c_(this,f,r,w1,e,t,a,u,"Step "+P1+": "+Xe(L1,"Frame \xB7 ",""),Rp(this,w1,Z1,u.m()&&!i),P1,h,i,w)}Tp(this,f,v);var i0=new Int32Array([16777215]),a0=new Int8Array([0]);return m_(this,v,f.b13_1,new re(1,1,i0,a0))},s(Er).u14=function(n,r,t,a,e,i,u,l,v){return e=e===o?!1:e,i=i===o?!1:i,u=u===o?d0():u,l=l===o?d0():l,v===o?this.t14(n,r,t,a,e,i,u,l):v.t14.call(this,n,r,t,a,e,i,u,l)},s(Er).h14=function(n){for(var r=n.li_1,t=S1(O1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.co_1,e.do_1,e.eo_1,e.fo_1,e.bo_1.eh_1]);t.i(i)}return t},s(Er).v14=function(n,r){for(var t=r.xi_1,a=S1(O1(t,10)),e=t.j();e.k();){var i=e.l(),u=i.oo_1;a.i(u)}for(var l=t6(a),v=V(),f=l.j();f.k();){var _=f.l(),h=W().uk_1.t1(_),c;h==null?c=null:c=w2().lr(h);var w=c;w==null||v.i(w)}var g=L6(v);return this.t14(n+" frame",r.xi_1,r.hi_1,r.ii_1,r.gi_1.sj_1.equals(S2()),r.gi_1.tj_1.un()!=null,this.h14(r),f0([E("Backing",r.gi_1.tj_1.rn_1),E("Color",m2(g,", "))]))};var $4;function DB(){return $4}function g5(){}s(g5).j13=function(n){var r=k2().s14(n,240);return E(r.v13_1,r.w13_1)};var k5;function NB(){return k5}function Ya(){p5=this,this.vq_1=Ea([E(5,"Red"),E(3,"Yellow"),E(7,"Blue"),E(6,"Green"),E(4,"Orange"),E(36,"Bright Green"),E(77,"Pearl Dark Gray"),E(236,"Neon Yellow"),E(241,"Medium Tan")]),this.wq_1=Ea([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,353),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,330),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,87),E(65,82),E(49,503),E(10,8),E(9,7),E(236,368),E(158,326),E(67,80),E(167,402),E(241,371)])}s(Ya).lr=function(n){var r=this.vq_1.t1(n.eh_1),t;if(r==null){var a;if(W().kt(n.eh_1))a=null;else{var e=_4().w14(n.eh_1);a=e==null?null:e.e15_1}t=a}else t=r;var i=t;return i??n.fh_1},s(Ya).k13=function(n){var r=this.wq_1.t1(n),t;if(r==null){var a=_4().w14(n),e;if(a==null)e=null;else{var i=a.z14_1;e=i??a.x14_1}t=e}else t=r;var u=t,l;if(u==null){var v="No LDraw color for BrickLink "+n;throw N0(t1(v))}else l=u;return l},s(Ya).xq=function(n){var r=_4().w14(n);return r==null?null:r.x14_1};var p5;function w2(){return p5==null&&new Ya,p5}function Qa(){}s(Qa).f15=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var u=W().mt(r),l=da(),v=u.j();v.k();){var f=v.l(),_=f.eh_1;l.i(_)}i=l}e=i}for(var h=e,c=t1(o4(E2(n)?n:o1())).toLowerCase(),w=G4(c,40),g=a??W().rk_1,k=V(),p=g.j();p.k();){var m=p.l(),b;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var y,I,B,C,A;if(I1(w)===0)A=!0;else{var q=m.fh_1.toLowerCase();A=O0(q,w)}if(A)C=!0;else{var x=w2().lr(m).toLowerCase();C=O0(x,w)}C?B=!0:B=m.eh_1.toString()===w,B?I=!0:I="bl"+w=="bl"+m.eh_1,I?y=!0:y=w2().k13(m.eh_1).toString()===w,b=y}else b=!1;b&&k.i(m)}return k},s(Qa).g15=function(n,r,t,a,e){var i;if(e==null)i=null;else{var u;e.m()?u=null:u=e,i=u}var l=i,v;if(l==null){var f;a==null?f=null:f=W().mt(a);var _=f,h=_??d0(),c;h.m()?c=W().rk_1:c=h,v=c}else v=l;var w=v,g=j3(q1(n,0,255),q1(r,0,255),q1(t,0,255)),k;n:{var p=w.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var b=m,y=W().nn(g[0],g[1],g[2],b);do{var I=p.l(),B=W().nn(g[0],g[1],g[2],I);g4(y,B)>0&&(m=I,y=B)}while(p.k());k=m}var C=k;return C??W().vk_1},s(Qa).h15=function(n){var r=t1(o4(E2(n)?n:o1())),t=D9(r,"#"),a;n:{for(var e=0;e<I1(t);){var i=O2(t,e);if(e=e+1|0,!$n("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var u;switch(t.length){case 3:for(var l=0,v=0;v<I1(t);){var f=O2(t,v);v=v+1|0;var _=l,h=bg(f,16);l=_<<8|d(h,17)}u=l;break;case 6:u=Ge(t,16);break;default:u=null;break}return u};var Za;function zB(){return Za}var b_;function Ht(){if(b_)return O;b_=!0,y_=new Va("NONE",0,"Off",!1,!1),E_=new Va("HORIZONTAL",1,"Left-right",!0,!1),B_=new Va("VERTICAL",2,"Top-bottom",!1,!0),I_=new Va("BOTH",3,"Both",!0,!0)}var y_,E_,B_,I_;function lm(){return Ht(),[C_(),vm(),fm(),om()]}function sm(){return Ht(),m5==null&&(m5=K4(lm())),m5}var m5;function Va(n,r,t,a,e){$1.call(this,n,r),this.k15_1=t,this.l15_1=a,this.m15_1=e}function C6(n){n.x15_1.z3();var r=0,t=n.t15_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.r15_1;if((e==null?null:e[a])!==!0){var i=n.x15_1,u=n.t15_1[a],l=n.x15_1.t1(n.t15_1[a]),v=(l??0)+1|0;i.r2(u,v)}}while(r<=t)}function a7(n,r){var t=W().uk_1;if(!(N(t,r0)?t:o1()).r1(r)){var a="Not a catalog color";throw m1(t1(a))}return O}function Br(n,r,t,a){var e;if(n.t15_1[r]===t)e=!0;else{var i=n.r15_1;e=(i==null?null:i[r])===!0}if(e)return O;var u;if(n.q15_1!=null){var l=n.x15_1.t1(t),v=l??0,f=n.q15_1.t1(t);u=v>=(f??0)}else u=!1;if(u)return n.y15_1=n.y15_1+1|0,O;if(!(N(a,r0)?a:o1()).r1(r)){var _=n.t15_1[r];a.r2(r,_)}var h=n.x15_1,c=n.t15_1[r],w=n.x15_1.t1(n.t15_1[r]),g=(w??1)-1|0;h.r2(c,g);var k=n.x15_1,p=n.x15_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.t15_1[r]=t}function Ir(n,r){for(var t=S1(d(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),u=e.q1();n.t15_1[i]!==u&&(t.i(i),t.i(u),t.i(n.t15_1[i]))}return t.m()?!1:(n.u15_1.gb(ua(t)),n.u15_1.cb_1>n.p15_1&&n.u15_1.hb(),n.v15_1.z3(),!0)}function e7(n,r,t,a){var e=V();return e.i(E(r,t)),a.l15_1&&e.i(E((n.n15_1-1|0)-r|0,t)),a.m15_1&&e.i(E(r,(n.o15_1-1|0)-t|0)),a.l15_1&&a.m15_1&&e.i(E((n.n15_1-1|0)-r|0,(n.o15_1-1|0)-t|0)),e.y3()}function i7(n,r,t,a,e,i,u){if(n.t15_1[u]===t&&!n.z15(u)&&(Br(n,u,r,a),n.t15_1[u]===r)){var l=i._v;i._v=l+1|0,e[l]=u}}function g2(n,r,t,a,e,i,u){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,u=u===o?null:u,this.n15_1=n,this.o15_1=r,this.p15_1=e,this.q15_1=i,this.r15_1=u;var l=this;l.s15_1=t.slice();var v=this;v.t15_1=a.slice(),this.u15_1=p9(),this.v15_1=p9(),this.w15_1=null,this.x15_1=Y0(),this.y15_1=0;var f,_,h,c=this.n15_1;if(1<=c&&c<=256){var w=this.o15_1;h=1<=w?w<=256:!1}else h=!1;if(h?_=t.length===d(this.n15_1,this.o15_1):_=!1,_?f=a.length===t.length:f=!1,!f){var g="Invalid grid";throw m1(t1(g))}var k,p;n:{for(var m=0,b=t.length;m<b;){var y=t[m];m=m+1|0;var I=W().uk_1;if(!(N(I,r0)?I:o1()).r1(y)){p=!1;break n}}p=!0}if(p){var B;n:{for(var C=0,A=a.length;C<A;){var q=a[C];C=C+1|0;var x=W().uk_1;if(!(N(x,r0)?x:o1()).r1(q)){B=!1;break n}}B=!0}k=B}else k=!1;if(!k){var j="Unknown color";throw m1(t1(j))}if(!(this.r15_1==null||this.r15_1.length===t.length)){var S="Invalid mask";throw m1(t1(S))}C6(this)}s(g2).z15=function(n){var r=this.r15_1;return(r==null?null:r[n])===!0},s(g2).a16=function(n){var r=this.q15_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.x15_1.t1(n);t=e-(i??0)|0}return t},s(g2).b16=function(){var n=this.q15_1,r;if(n==null)r=null;else{for(var t=M0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},s(g2).c16=function(){return this.t15_1.slice()},s(g2).d16=function(){return!this.u15_1.m()},s(g2).e16=function(){return!this.v15_1.m()},s(g2).f16=function(){return!Hc(this.t15_1,this.s15_1)},s(g2).g16=function(){var n=dh(this.t15_1),r;n:{var t;if(N(n,W1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var u=e;e=e+1|0;var l=u;this.t15_1[l]!==this.s15_1[l]&&(a=a+1|0,nn(a))}while(u!==i);r=a}return r},s(g2).h16=function(){this.w15_1==null&&(this.w15_1=M0())},s(g2).i16=function(){var n=this.w15_1,r;if(n==null)return!1;r=n;var t=r;return this.w15_1=null,Ir(this,t)},s(g2).j16=function(n,r,t,a,e){t==null||a7(this,t);var i=q1(a,1,16),u=(-(i-1|0)|0)/2|0;this.y15_1=0;var l;n:{var v=this.w15_1;if(v!=null){for(var f=e7(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),w=u,g=u+i|0;if(w<g)do{var k=w;w=w+1|0;var p=u,m=u+i|0;if(p<m)r:do{var b=p;p=p+1|0;var y=h+b|0,I=c+k|0;if(!(0<=y&&y<this.n15_1)||!(0<=I&&I<this.o15_1))continue r;var B=d(I,this.n15_1)+y|0;Br(this,B,t??this.s15_1[B],v)}while(p<m)}while(w<g)}l=!0;break n}for(var C=M0(),A=e7(this,n,r,e).j();A.k();){var q=A.l(),x=q.qb(),j=q.rb(),S=u,L=u+i|0;if(S<L)do{var T=S;S=S+1|0;var F=u,M=u+i|0;if(F<M)r:do{var D=F;F=F+1|0;var G=x+D|0,U=j+T|0;if(!(0<=G&&G<this.n15_1)||!(0<=U&&U<this.o15_1))continue r;var z=d(U,this.n15_1)+G|0;Br(this,z,t??this.s15_1[z],C)}while(F<M)}while(S<L)}l=Ir(this,C)}return l},s(g2).k16=function(n,r,t,a,e,i,u){var l=n,v=r,f=Hl(t-n|0),_=-Hl(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,w=f+_|0,g=!1;n:for(;;){if(g=this.j16(l,v,e,i,u)||g,l===t&&v===a)break n;var k=d(2,w);k>=_&&(w=w+_|0,l=l+h|0),k<=f&&(w=w+f|0,v=v+c|0)}return g},s(g2).l16=function(n,r,t,a){if(a7(this,t),!(0<=n&&n<this.n15_1)||!(0<=r&&r<this.o15_1))return!1;var e;n:{this.y15_1=0;var i=M0(),u=e7(this,n,r,a).j();r:for(;u.k();){var l=u.l(),v=l.qb(),f=l.rb(),_=d(f,this.n15_1)+v|0,h=this.t15_1[_];if(h===t)continue r;var c=new Int32Array(this.t15_1.length),w=0,g={_v:0};if(this.z15(_)||(Br(this,_,t,i),this.t15_1[_]!==t))continue r;var k=g._v;for(g._v=k+1|0,c[k]=_;w<g._v;){var p=w;w=p+1|0;var m=c[p],b=m%this.n15_1|0;b>0&&i7(this,t,h,i,c,g,m-1|0),(b+1|0)<this.n15_1&&i7(this,t,h,i,c,g,m+1|0),m>=this.n15_1&&i7(this,t,h,i,c,g,m-this.n15_1|0),(m+this.n15_1|0)<this.t15_1.length&&i7(this,t,h,i,c,g,m+this.n15_1|0)}}if(this.y15_1>0){for(var y=i.w1().j();y.k();){var I=y.l(),B=I.p1(),C=I.q1();this.t15_1[B]=C}C6(this),e=!1;break n}var A=this.w15_1;if(A!=null){for(var q=i.w1().j();q.k();){var x=q.l(),j=x.p1(),S=x.q1();(N(A,r0)?A:o1()).r1(j)||A.r2(j,S)}e=!0;break n}e=Ir(this,i)}return e},s(g2).m16=function(n,r){if(a7(this,r),n===r)return!1;var t;n:{this.y15_1=0;var a=M0(),e=0,i=this.t15_1.length-1|0;if(e<=i)do{var u=e;e=e+1|0,this.t15_1[u]===n&&Br(this,u,r,a)}while(e<=i);if(this.y15_1>0){for(var l=a.w1().j();l.k();){var v=l.l(),f=v.p1(),_=v.q1();this.t15_1[f]=_}C6(this),t=!1;break n}var h=this.w15_1;if(h!=null){for(var c=a.w1().j();c.k();){var w=c.l(),g=w.p1(),k=w.q1();(N(h,r0)?h:o1()).r1(g)||h.r2(g,k)}t=!0;break n}t=Ir(this,a)}return t},s(g2).n16=function(n,r,t,a,e,i){e==null||a7(this,e);var u=Math.min(n,t),l=q1(u,0,this.n15_1-1|0),v=Math.max(n,t),f=q1(v,0,this.n15_1-1|0),_=Math.min(r,a),h=q1(_,0,this.o15_1-1|0),c=Math.max(r,a),w=q1(c,0,this.o15_1-1|0),g;n:{this.y15_1=0;var k=M0(),p=h;if(p<=w)do{var m=p;p=p+1|0;var b=l;if(b<=f)do{var y=b;b=b+1|0;for(var I=e7(this,y,m,i).j();I.k();){var B=I.l(),C=B.qb(),A=B.rb(),q=d(A,this.n15_1)+C|0;Br(this,q,e??this.s15_1[q],k)}}while(y!==f)}while(m!==w);if(this.y15_1>0){for(var x=k.w1().j();x.k();){var j=x.l(),S=j.p1(),L=j.q1();this.t15_1[S]=L}C6(this),g=!1;break n}var T=this.w15_1;if(T!=null){for(var F=k.w1().j();F.k();){var M=F.l(),D=M.p1(),G=M.q1();(N(T,r0)?T:o1()).r1(D)||T.r2(D,G)}g=!0;break n}g=Ir(this,k)}return g},s(g2).o16=function(n){var r;if(n.length===this.t15_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var u=W().uk_1;if(!(N(u,r0)?u:o1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var l="Invalid grid";throw m1(t1(l))}this.i16();var v;n:{this.y15_1=0;var f=M0(),_=0,h=this.t15_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,Br(this,c,n[c],f)}while(_<=h);if(this.y15_1>0){for(var w=f.w1().j();w.k();){var g=w.l(),k=g.p1(),p=g.q1();this.t15_1[k]=p}C6(this),v=!1;break n}var m=this.w15_1;if(m!=null){for(var b=f.w1().j();b.k();){var y=b.l(),I=y.p1(),B=y.q1();(N(m,r0)?m:o1()).r1(I)||m.r2(I,B)}v=!0;break n}v=Ir(this,f)}return v},s(g2).p16=function(){this.i16();var n=this.u15_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.t15_1[t[a]]=t[a+1|0],a=a+3|0;return C6(this),this.v15_1.gb(t),!0},s(g2).q16=function(){this.i16();var n=this.v15_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.t15_1[t[a]]=t[a+2|0],a=a+3|0;return C6(this),this.u15_1.gb(t),!0},s(g2).r16=function(){this.i16();var n=M0(),r=0,t=this.t15_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.t15_1[a]!==this.s15_1[a]){var e=this.t15_1[a];n.r2(a,e),this.t15_1[a]=this.s15_1[a]}}while(r<=t);return C6(this),Ir(this,n)};function Cr(n,r,t){if(this.s16_1=n,this.t16_1=r,this.u16_1=t,!(this.s16_1>0&&this.t16_1>0&&this.u16_1.length===d(this.s16_1,this.t16_1))){var a="Invalid image";throw m1(t1(a))}}function u7(n,r){return N1(O6(n,0,100)/100*r)}function Ar(){}s(Ar).v16=function(n){var r=new Int32Array(n.u16_1.length),t=0,a=n.t16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,u=n.s16_1;if(i<u)do{var l=i;i=i+1|0,r[d(l,n.t16_1)+((n.t16_1-1|0)-e|0)|0]=n.u16_1[d(e,n.s16_1)+l|0]}while(i<u)}while(t<a);return new Cr(n.t16_1,n.s16_1,r)},s(Ar).w16=function(n){var r=new Int32Array(n.u16_1.length),t=0,a=n.t16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,u=n.s16_1;if(i<u)do{var l=i;i=i+1|0,r[d((n.s16_1-1|0)-l|0,n.t16_1)+e|0]=n.u16_1[d(e,n.s16_1)+l|0]}while(i<u)}while(t<a);return new Cr(n.t16_1,n.s16_1,r)},s(Ar).x16=function(n){var r=new Int32Array(n.u16_1.length),t=0,a=n.t16_1;if(t<a)do{var e=t;t=t+1|0;var i=0,u=n.s16_1;if(i<u)do{var l=i;i=i+1|0,r[d(e,n.s16_1)+((n.s16_1-1|0)-l|0)|0]=n.u16_1[d(e,n.s16_1)+l|0]}while(i<u)}while(t<a);return new Cr(n.s16_1,n.t16_1,r)},s(Ar).y16=function(n){var r=new Int32Array(n.u16_1.length),t=0,a=n.t16_1;if(t<a)do{var e=t;t=t+1|0;var i=n.u16_1,u=d((n.t16_1-1|0)-e|0,n.s16_1),l=d(e,n.s16_1),v=d(e+1|0,n.s16_1),f=i;i2(f,r,u,l,v)}while(t<a);return new Cr(n.s16_1,n.t16_1,r)},s(Ar).z16=function(n,r,t,a,e){var i=t2(u7(r,n.s16_1),n.s16_1-1|0),u=t2(u7(t,n.t16_1),n.t16_1-1|0),l=_0((n.s16_1-i|0)-u7(a,n.s16_1)|0,1),v=_0((n.t16_1-u|0)-u7(e,n.t16_1)|0,1),f=new Int32Array(d(l,v)),_=0;if(_<v)do{var h=_;_=_+1|0;var c=n.u16_1,w=d(h,l),g=d(u+h|0,n.s16_1)+i|0,k=(d(u+h|0,n.s16_1)+i|0)+l|0,p=c;i2(p,f,w,g,k)}while(_<v);return new Cr(l,v,f)};var xr;function GB(){return xr}function C_(){return Ht(),y_}function vm(){return Ht(),E_}function fm(){return Ht(),B_}function om(){return Ht(),I_}function A0(n,r,t,a,e,i,u,l,v,f,_){v=v===o?-1:v,f=f===o?!1:f,_=_===o?!1:_,this.no_1=n,this.oo_1=r,this.po_1=t,this.qo_1=a,this.ro_1=e,this.so_1=i,this.to_1=u,this.uo_1=l,this.vo_1=v,this.wo_1=f,this.xo_1=_}s(A0).toString=function(){return"FramePiece(part="+this.no_1.toString()+", colorId="+this.oo_1+", x="+this.po_1+", y="+this.qo_1+", w="+this.ro_1+", h="+this.so_1+", top="+this.to_1+", step="+this.uo_1+", corner="+this.vo_1+", turn="+this.wo_1+", stand="+this.xo_1+")"},s(A0).hashCode=function(){var n=this.no_1.hashCode();return n=d(n,31)+this.oo_1|0,n=d(n,31)+this.po_1|0,n=d(n,31)+this.qo_1|0,n=d(n,31)+this.ro_1|0,n=d(n,31)+this.so_1|0,n=d(n,31)+this.to_1|0,n=d(n,31)+this.uo_1|0,n=d(n,31)+this.vo_1|0,n=d(n,31)+y2(this.wo_1)|0,n=d(n,31)+y2(this.xo_1)|0,n},s(A0).equals=function(n){return this===n?!0:!(!(n instanceof A0)||!this.no_1.equals(n.no_1)||this.oo_1!==n.oo_1||this.po_1!==n.po_1||this.qo_1!==n.qo_1||this.ro_1!==n.ro_1||this.so_1!==n.so_1||this.to_1!==n.to_1||this.uo_1!==n.uo_1||this.vo_1!==n.vo_1||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1)};function A_(n,r){for(var t=0,a=0,e=n.a17_1.j();e.k();){var i=e.l();if(i.uo_1!==4)for(var u=H1().i13(i).j();u.k();){var l=u.l(),v=t,f=r(l);t=Math.min(v,f);var _=a,h=r(l);a=Math.max(_,h)}}return(a-t|0)+1|0}function _m(n){return n.zb_1}function hm(n){return n.ac_1}function Rn(n,r,t,a,e,i,u,l,v,f,_,h){h=h===o?!1:h;for(var c=t,w=n.e17(e,l,h).j();w.k();){var g=w.l(),k=g.qb(),p=g.rb();r.i(u?new A0(p,v,c,a,k,i,f,_):new A0(p,v,a,c,i,k,f,_)),c=c+k|0}}function x_(n,r,t,a,e,i,u){u=u===o?!1:u;for(var l=f0([E(-1,-1),E(t-2|0,-1),E(-1,a-2|0),E(t-2|0,a-2|0)]).j();l.k();){var v=l.l(),f=v.qb(),_=v.rb();r.i(new A0(Qf(),e,f,_,3,3,i,0))}if(u)return A6(n,r,2,-1,t-4|0,!0,e,i,0),A6(n,r,2,a-1|0,t-4|0,!0,e,i,0),A6(n,r,2,-1,a-4|0,!1,e,i,0),A6(n,r,2,t-1|0,a-4|0,!1,e,i,0),O;Rn(n,r,2,-1,t-4|0,2,!0,n.nm_1,e,i,0),Rn(n,r,2,a-1|0,t-4|0,2,!0,n.nm_1,e,i,0),Rn(n,r,2,-1,a-4|0,2,!1,n.nm_1,e,i,0),Rn(n,r,2,t-1|0,a-4|0,2,!1,n.nm_1,e,i,0)}function q_(n,r,t,a,e,i){for(var u=n.f17(e,i),l=(u-8|0)/24|0,v=e+u|0,f=i+10|0,_=v+10|0,h=(_-f|0)===40?wo():go(),c=n.g17(t).j();c.k();){var w=c.l();r.i(new A0(yi(),11,w-4|0,-1,8,2,e,4));var g=0;if(g<l)do{var k=g;g=g+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.i(new A0(Ei(),11,w-4|0,m,8,1,(e+8|0)+d(24,k)|0,4))}while(p<=0)}while(g<l);r.i(new A0(F8(),11,w-4|0,-1,8,1,v,4)),r.i(new A0(F8(),11,w-4|0,0,8,1,v,4)),r.i(new A0(y6(),11,w-1|0,-1,2,2,_,4,o,!0));for(var b=new Int32Array([-2,-1,1,2]),y=0,I=b.length;y<I;){var B=b[y];y=y+1|0,r.i(new A0(Ci(),11,(w+B|0)-1|0,0,2,1,_,4,o,!0))}r.i(new A0(co(),11,w-3|0,1,6,3,v+20|0,4));for(var C=new Int32Array([-3,3]),A=0,q=C.length;A<q;){var x=C[A];A=A+1|0,r.i(new A0(h,11,(w+x|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.i(new A0(y6(),11,(w+x|0)-1|0,-2,2,2,f,4,o,!0)),r.i(new A0(Ci(),11,(w+x|0)-1|0,-1,2,1,_,4,o,!0))}}for(var j=new Int32Array([2,t-4|0]),S=0,L=j.length;S<L;){var T=j[S];S=S+1|0,r.i(new A0(L8(),11,T,a-1|0,2,2,e,4));var F=0;if(F<=l)do{var M=F;F=F+1|0,r.i(new A0(ho(),11,T,a-1|0,2,2,(e+8|0)+d(24,M)|0,4))}while(M!==l)}}function P_(n,r,t,a,e){Qw(r,gm(e));for(var i={_v:1},u=n.g17(t).j(),l=0;u.k();){var v=l;l=l+1|0;var f=u.l(),_=n.h17((f-4|0)-i._v|0,n.om_1);b5(r,a,i,e,v===0?Mh(_):_),b5(r,a,i,e,X2(E(8,F8())))}b5(r,a,i,e,n.h17((t-1|0)-i._v|0,n.om_1))}function A6(n,r,t,a,e,i,u,l,v){for(var f=t,_=n.i17(e,n.pm_1),h=(_??d0()).j();h.k();){var c=h.l(),w=c.qb(),g=c.rb();r.i(i?new A0(g,u,f,a,w,2,l,v):new A0(g,u,a,f,2,w,l,v)),f=f+w|0}}function cm(n,r,t,a,e,i){var u=V(),l=Math.max(r,4),v=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,x6(H1(),u,0,0,l-1|0,v-1|0,a,8-d(24,h+1|0)|0,2,T8(),H1().om_1,(h%2|0)===0)}while(_<f);return i&&x6(H1(),u,0,0,l-1|0,v-1|0,a,(8-d(24,f)|0)-8|0,3,Oa(),H1().sm_1),u.y3()}function Kt(n,r,t){this.j17_1=n,this.k17_1=r,this.l17_1=t}s(Kt).toString=function(){return"KitLine(part="+this.j17_1.toString()+", colorId="+this.k17_1+", quantity="+this.l17_1+")"},s(Kt).hashCode=function(){var n=this.j17_1.hashCode();return n=d(n,31)+this.k17_1|0,n=d(n,31)+this.l17_1|0,n},s(Kt).equals=function(n){return this===n?!0:!(!(n instanceof Kt)||!this.j17_1.equals(n.j17_1)||this.k17_1!==n.k17_1||this.l17_1!==n.l17_1)};function W3(n,r,t,a){this.a17_1=n,this.b17_1=r,this.c17_1=t,this.d17_1=a}s(W3).m17=function(){return this.a17_1.o()},s(W3).n17=function(){return A_(this,_m)},s(W3).o17=function(){return A_(this,hm)},s(W3).p17=function(){for(var n=0,r=this.b17_1.j();r.k();){var t=r.l(),a=n,e=W().uk_1.t1(t.k17_1),i;e==null?i=null:i=W().wn(t.j17_1,e);var u=i;n=a+t.l17_1*(u??t.j17_1.nj_1)}return n},s(W3).q17=function(){for(var n=0,r=this.b17_1.j();r.k();){var t=r.l(),a=n,e=W().uk_1.t1(t.k17_1),i;e==null?i=null:i=W().xn(t.j17_1,e);var u=i;n=a+t.l17_1*(u??t.j17_1.oj_1)}return n},s(W3).r17=function(){var n=I2();n.s6(`<INVENTORY>
`);for(var r=this.b17_1.j();r.k();){var t=r.l();n.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+t.j17_1.ej_1+`</ITEMID>
    <COLOR>`+t.k17_1+`</COLOR>
`),n.s6("    <MINQTY>"+t.l17_1+`</MINQTY>
    <CONDITION>N</CONDITION>
  </ITEM>
`)}return n.s6(`</INVENTORY>
`),n.toString()},s(W3).s17=function(n,r,t){var a=I2(),e=p7(this.b17_1),i=e==null?null:e.k17_1,u;if(i==null)u=null;else{var l=W().uk_1.t1(i);u=l==null?null:l.fh_1}var v=u,f=v??"Color "+i;a.s6("Frame "+this.c17_1+" x "+this.d17_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.b17_1.j();h.k();){var c=h.l(),w=_;_=w+1|0;var g=R0(w)+1|0,k=W().uk_1.t1(c.k17_1),p=k==null?null:k.fh_1;a.s6(""+g+". "+c.l17_1+" x "+c.j17_1.fj_1+" ("+c.j17_1.ej_1+"), "+(p??f)+`
`)}return a.toString()};function x6(n,r,t,a,e,i,u,l,v,f,_,h){h=h===o?!1:h,r.i(new A0(f,u,t,a,2,2,l,v,1)),r.i(new A0(f,u,e,a,2,2,l,v,2)),r.i(new A0(f,u,e,i,2,2,l,v,3)),r.i(new A0(f,u,t,i,2,2,l,v,0)),Rn(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,u,l,v,h),Rn(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,u,l,v,h),Rn(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,u,l,v,h),Rn(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,u,l,v,h)}function dm(n,r,t,a){var e=V();Rn(H1(),e,-1,t,r+2|0,1,!0,H1().om_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var u=i;i=i+-1|0;for(var l=new Int32Array([-1,r]),v=0,f=l.length;v<f;){var _=l[v];v=v+1|0,e.i(new A0(Bi(),a,_,u,1,1,d(-((t-1|0)-u|0)|0,24),2))}}while(0<=i);return Rn(H1(),e,-1,-1,r+2|0,1,!0,H1().om_1,a,d(-t|0,24),2),Rn(H1(),e,-1,-1,r+2|0,1,!0,H1().sm_1,a,d(-t|0,24)-8|0,3),e.y3()}function wm(n,r,t){switch(r){case 0:return t?E("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):E("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return E("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?E("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):E("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return E("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function gm(n){return function(r){return r.uo_1===2&&r.to_1===n&&r.qo_1===-1&&r.so_1===1&&r.vo_1<0}}function b5(n,r,t,a,e){for(var i=e.j();i.k();){var u=i.l(),l=u.qb(),v=u.rb();n.i(new A0(v,r,t._v,-1,l,1,a,2)),t._v=t._v+l|0}}function ne(n){this.t17_1=n}s(ne).p2=function(){return this.t17_1.j()},s(ne).iq=function(n){return E(n.no_1,n.oo_1)},s(ne).q2=function(n){return this.iq(n)};function km(n){return n.j17_1.y1_1}function pm(n){return n.k17_1}function T2(){y5=this,this.em_1=f0([11,1,86,85,88,2,69,5,7]),this.fm_1=0,this.gm_1=1,this.hm_1=2,this.im_1=3,this.jm_1="1 0 0 0 1 0 0 0 1",this.km_1="0 0 1 0 1 0 -1 0 0",this.lm_1="0 1 0 0 0 1 1 0 0";var n=this;n.mm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.nm_1=f0([E(16,Jf()),E(12,$f()),E(8,yi()),E(6,S8()),E(4,Yf())]),this.om_1=f0([E(8,Ei()),E(6,Zf()),E(4,Vf()),E(2,no()),E(1,Bi())]),this.pm_1=U2(this.nm_1,f0([E(3,uo()),E(2,L8())])),this.qm_1=f0([E(8,lo()),E(6,so()),E(4,vo()),E(2,fo()),E(1,oo())]),this.rm_1=11,this.sm_1=f0([E(8,ro()),E(6,to()),E(4,ao()),E(2,eo()),E(1,io())]),this.tm_1=32,this.um_1=4,this.vm_1=12}s(T2).u17=function(n){return n.sj_1.equals(S2())||!n.tj_1.equals(Da())},s(T2).v17=function(n,r,t){if(n.sj_1.equals(S2()))return E(r,t);var a=n.tj_1.un(),e=a??16;return E(d(((r+e|0)-1|0)/e|0,e),d(((t+e|0)-1|0)/e|0,e))},s(T2).e17=function(n,r,t){if(n<=0)return d0();var a=k7(r);if(t&&n>=3)return U2(U2(X2(a),this.h17(n-2|0,r)),X2(a));for(var e=V(),i=n,u=r.j();u.k();)for(var l=u.l();i>=l.zb_1;)e.i(l),i=i-l.zb_1|0;return e},s(T2).h17=function(n,r,t,a){return t=t===o?!1:t,a===o?this.e17(n,r,t):a.e17.call(this,n,r,t)},s(T2).ym=function(n,r,t){var a=n.ek_1.nl_1,e;if(a==null)return d0();e=a;var i=e;if(!this.u17(n))return d0();var u=this.v17(n,r,t),l=u.qb(),v=u.rb();return n.sj_1.equals(S2())?dm(this,r,t,i):n.tj_1.un()!=null?this.x17(l,v,i,1,!0,n.ek_1.ol_1):n.tj_1.equals(a3())?this.w17(l,v,i,40,2,n.ek_1.ol_1):this.w17(l,v,i,16,1,n.ek_1.ol_1)},s(T2).wm=function(n,r,t){if(n.ek_1.nl_1==null||n.sj_1.equals(S2())||n.tj_1.un()==null)return null;for(var a=this.v17(n,r,t),e=a.qb(),i=a.rb(),u=0,l=d(r,t),v=D6(l);u<l;){var f=u,_=f%r|0,h=f/r|0;v[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),u=u+1|0}return v},s(T2).f17=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},s(T2).g17=function(n){if(n<32)return X2(n/2|0);var r=d((n/4|0)/16|0,16)+6|0;return f0([r,n-r|0])},s(T2).i17=function(n,r){if(n===0)return d0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.i17(n-a.zb_1|0,r);if(e!=null)return U2(X2(a),e)}}return null},s(T2).x17=function(n,r,t,a,e,i){var u=V();x_(H1(),u,n,r,t,16,!0),x6(H1(),u,-1,-1,n,r,t,8,1,_o(),H1().qm_1);for(var l=f0([E(-1,-1),E(n-1|0,-1),E(-1,r-1|0),E(n-1|0,r-1|0)]).j();l.k();){var v=l.l(),f=v.qb(),_=v.rb();u.i(new A0(L8(),t,f,_,2,2,0,1))}A6(H1(),u,1,-1,n-2|0,!0,t,0,1),A6(H1(),u,1,r-1|0,n-2|0,!0,t,0,1),A6(H1(),u,1,-1,r-2|0,!1,t,0,1),A6(H1(),u,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var w=h;h=h+1|0,x6(H1(),u,-1,-1,n,r,t,d(-24,w+1|0),2,T8(),H1().om_1,(w%2|0)===0)}while(h<c);if(e){var g=H1(),k=Math.max(a,1);x6(g,u,-1,-1,n,r,t,d(-24,k)-8|0,3,Oa(),H1().sm_1)}return x6(H1(),u,0,0,n-1|0,r-1|0,t,-8,3,Oa(),H1().sm_1),i&&(P_(H1(),u,n,t,-24),q_(H1(),u,n,r,24,-24)),u.y3()},s(T2).w17=function(n,r,t,a,e,i){var u=V();x_(H1(),u,n,r,t,a);var l=Nn(x4(16,n),16),v=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&v<=f||_<0&&f<=v)do{var h=v;v=v+_|0;var c=Nn(x4(0,r),16),w=c.v_1,g=c.w_1,k=c.x_1;if(k>0&&w<=g||k<0&&g<=w)do{var p=w;w=w+k|0;for(var m=new Int32Array([3,11]),b=0,y=m.length;b<y;){var I=m[b];b=b+1|0,u.i(new A0(S8(),t,h-3|0,p+I|0,6,2,a,1))}}while(p!==g)}while(h!==f);var B=Nn(x4(16,r),16),C=B.v_1,A=B.w_1,q=B.x_1;if(q>0&&C<=A||q<0&&A<=C)do{var x=C;C=C+q|0;var j=Nn(x4(0,n),16),S=j.v_1,L=j.w_1,T=j.x_1;if(T>0&&S<=L||T<0&&L<=S)do{var F=S;S=S+T|0;for(var M=new Int32Array([3,11]),D=0,G=M.length;D<G;){var U=M[D];D=D+1|0,u.i(new A0(S8(),t,F+U|0,x-3|0,2,6,a,1))}}while(F!==L)}while(x!==A);var z=0;if(z<e)do{var H=z;z=z+1|0,x6(H1(),u,-1,-1,n,r,t,a-d(24,H+1|0)|0,2,T8(),H1().om_1,(H%2|0)===0)}while(z<e);return x6(H1(),u,-1,-1,n,r,t,(a-d(24,e)|0)-8|0,3,Oa(),H1().sm_1),i&&(P_(H1(),u,n,t,a-24|0),q_(H1(),u,n,r,a+8|0,a-24|0)),u.y3()},s(T2).y17=function(n,r,t,a,e,i){if(i){var u=Math.max(n,12),l=Math.max(r,12),v=Math.max(a,1);return this.x17(u,l,t,v,e,!0)}return cm(this,n,r,t,a,e)},s(T2).z17=function(n,r,t,a,e,i){for(var u=this.y17(n,r,t,a,e,i),l=new ne(u),v=Be(l),f=S1(v.o()),_=v.w1().j();_.k();){var h=_.l(),c=h.p1(),w=h.q1(),g=new Kt(c.zb_1,c.ac_1,w);f.i(g)}var k=f,p=km,m=F0(k,Ia([p,pm])),b=i?12:4,y=Math.max(n,b),I=Math.max(r,b);return new W3(u,m,y,I)},s(T2).a18=function(n,r){var t=w2().k13(r.oo_1),a=Q1.i12(r.no_1),e=n.gi_1.sj_1.equals(S2());if(r.vo_1>=0){var i=d((d(2,r.po_1)+1|0)-n.hi_1|0,10),u=d(n.ii_1-(d(2,r.qo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.to_1+" "+u+" "+this.mm_1[r.vo_1]+" "+a}var l=d((d(2,r.po_1)+r.ro_1|0)-n.hi_1|0,10),v=e?0:d(n.ii_1-(d(2,r.qo_1)+r.so_1|0)|0,10);return"1 "+t+" "+l+" "+r.to_1+" "+v+" "+(r.xo_1?"0 1 0 0 0 1 1 0 0":r.wo_1||r.so_1>r.ro_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},s(T2).i13=function(n){if(n.vo_1<0){var r=x4(n.qo_1,n.qo_1+n.so_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var u=i,l=x4(n.po_1,n.po_1+n.ro_1|0),v=S1(O1(l,10)),f=l.v_1,_=l.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,w=E(c,u);v.i(w)}while(h!==_);var g=v;H4(t,g)}while(i!==e);return t}var k;switch(n.vo_1){case 1:k=E(1,1);break;case 2:k=E(-1,1);break;case 3:k=E(-1,-1);break;default:k=E(1,-1);break}var p=k.qb(),m=k.rb();return f0([E(n.po_1,n.qo_1),E(n.po_1+p|0,n.qo_1),E(n.po_1,n.qo_1+m|0)])},s(T2).b18=function(n){var r;if(n.gi_1.sj_1.equals(S2())){for(var t=n.xi_1,a=V(),e=t.j();e.k();){var i=e.l();i.uo_1!==3&&a.i(i)}r=a}else{for(var u=n.xi_1,l=V(),v=u.j();v.k();){var f=v.l();f.uo_1===3&&l.i(f)}r=l}return r},s(T2).c18=function(n){for(var r=new Int32Array(4),t=this.b18(n).j();t.k();)for(var a=t.l(),e=this.i13(a).j();e.k();){var i=e.l(),u=i.qb(),l=i.rb(),v=r[0],f=-u|0;r[0]=Math.max(v,f);var _=r[1],h=-l|0;r[1]=Math.max(_,h);var c=r[2],w=(u+1|0)-n.hi_1|0;r[2]=Math.max(c,w);var g=r[3],k=(l+1|0)-n.ii_1|0;r[3]=Math.max(g,k)}return r},s(T2).pp=function(n,r,t){if(t&&!r)switch(n){case 0:return E("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return E("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return E("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?E("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):wm(this,n,r)};var y5;function H1(){return y5==null&&new T2,y5}function re(n,r,t,a){this.v13_1=n,this.w13_1=r,this.x13_1=t,this.y13_1=a}function mm(n,r){var t,a=r.ji_1,e;n:{for(var i=0,u=a.length;i<u;){var l=a[i];if(i=i+1|0,k2().q14_1.r(l)){e=!0;break n}}e=!1}return e?t=n.p14_1:t=n.n14_1,t}function M_(n,r){for(var t=s6(),a=r.ji_1,e=0,i=a.length;e<i;){var u=a[e];e=e+1|0,t.i(u)}for(var l=r.ki_1.j();l.k();){var v=l.l(),f=v.bo_1.eh_1;t.i(f)}var _=r.ui_1;if(_!=null){t.i(_);for(var h=r.li_1.j();h.k();){var c=h.l(),w=c.bo_1.eh_1;t.i(w)}}for(var g=r.xi_1.j();g.k();){var k=g.l(),p=k.oo_1;t.i(p)}for(var m=V(),b=t.j();b.k();){var y=b.l(),I,B=k2().o14_1;(N(B,r0)?B:o1()).r1(y)?I=!1:I=W().uk_1.t1(y)!=null,I&&m.i(y)}var C=m;if(C.m())return E(mm(n,r),n.o14_1);for(var A=(256-n.p14_1.length|0)/3|0,q=n.p14_1.length,x=C.o(),j=Math.min(A,x),S=oa(n.p14_1,q+d(j,3)|0),L=Z7(n.o14_1),T=0,F=On(C,A).j();F.k();){var M=F.l(),D=T;T=D+1|0;var G=R0(D),U=Cn(W().uk_1,M),z=k2().p14_1.length+d(G,3)|0;S[z]=U3(k2(),U,1),S[z+1|0]=U3(k2(),U,.72),S[z+2|0]=U3(k2(),U,1.16),L.r2(M,z)}for(var H=L.u1(),X=V(),Z=H.j();Z.k();){var $=Z.l(),Y=W().uk_1.t1($);Y==null||X.i(Y)}for(var J=X,K=jh(C,A).j();K.k();){var Q=K.l(),e1=Cn(W().uk_1,Q),n1;n:{var u1=J.j();if(!u1.k()){n1=null;break n}var R=u1.l();if(!u1.k()){n1=R;break n}var s1=R,a1=W().on(e1,s1);do{var i1=u1.l(),_1=W().on(e1,i1);g4(a1,_1)>0&&(R=i1,a1=_1)}while(u1.k());n1=R}var v1=n1;if(v1!=null){var k1=Cn(L,v1.eh_1);L.r2(Q,k1)}}return E(S,L)}function U3(n,r,t){return E5(t,r.oh_1)<<16|E5(t,r.ph_1)<<8|E5(t,r.qh_1)}function qr(n,r){this.d18_1=n,this.e18_1=r,this.f18_1=new Int8Array(d(this.d18_1,this.e18_1))}s(qr).g18=function(n){return W7(this.f18_1,u4(n))},s(qr).h18=function(n,r,t,a,e){var i=Math.max(0,n),u=this.d18_1,l=n+t|0,v=Math.min(u,l),f=Math.max(0,r),_=this.e18_1,h=r+a|0,c=Math.min(_,h);if(i>=v)return O;var w=f;if(w<c)do{var g=w;w=w+1|0,W7(this.f18_1,u4(e),d(g,this.d18_1)+i|0,d(g,this.d18_1)+v|0)}while(w<c)},s(qr).u12=function(n,r,t,a){var e=N1(r-t),i=Math.max(0,e),u=this.e18_1-1|0,l=N1(r+t)+1|0,v=Math.min(u,l),f=i;if(f<=v)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var w=Math.sqrt(c),g=n-w-.5,k=Math.ceil(g),p=N1(k),m=Math.max(0,p),b=this.d18_1-1|0,y=n+w-.5,I=Math.floor(y),B=N1(I),C=Math.min(b,B);m<=C&&W7(this.f18_1,u4(a),d(_,this.d18_1)+m|0,(d(_,this.d18_1)+C|0)+1|0)}while(_!==v)},s(qr).i18=function(n,r,t,a,e){for(var i=n.toString(),u=d(d(i.length,4),a)-a|0,l=r-(u/2|0)|0,v=t-(d(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=C1(i,f);f=f+1|0;var c=k2().r14_1[a6(h,48)],w=0;if(w<5)do{var g=w;w=w+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,C1(c,d(g,3)+p|0)===49&&this.h18(l+d(p,a)|0,v+d(g,a)|0,a,a,e)}while(k<3)}while(w<5);l=l+d(4,a)|0}};function j_(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function Pr(n){this.j18_1=n}s(Pr).ha=function(n,r){return this.j18_1(n,r)},s(Pr).compare=function(n,r){return this.ha(n,r)},s(Pr).h2=function(){return this.j18_1},s(Pr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Pr).hashCode=function(){return R1(this.h2())};function E5(n,r){return q1(N1(r*n),0,255)}function bm(n,r){var t=n.q1(),a=r.q1();return C0(t,a)}function Mr(){B5=this,this.i14_1=0,this.j14_1=1,this.k14_1=2,this.l14_1=3,this.m14_1=4;var n=this,r=new Int32Array(4+d(W().rk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=W().rk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var u=R0(i);r[4+d(u,3)|0]=U3(k2(),e,1),r[(4+d(u,3)|0)+1|0]=U3(k2(),e,.72),r[(4+d(u,3)|0)+2|0]=U3(k2(),e,1.16)}n.n14_1=r;for(var l=this,v=Ph(U2(W().rk_1,W().sk_1)),f=_0(O1(v,10),16),_=en(f),h=v.j();h.k();){var c=h.l(),w=c.qb(),g=c.rb(),k=E(g.eh_1,4+d(w,3)|0);_.r2(k.zb_1,k.ac_1)}l.o14_1=_;for(var p=this,m=oa(this.n14_1,4+d(W().rk_1.o()+W().sk_1.o()|0,3)|0),b=0,y=W().sk_1.j();y.k();){var I=y.l(),B=b;b=B+1|0;var C=R0(B),A=4+d(W().rk_1.o()+C|0,3)|0;m[A]=U3(k2(),I,1),m[A+1|0]=U3(k2(),I,.72),m[A+2|0]=U3(k2(),I,1.16)}p.p14_1=m;for(var q=this,x=W().sk_1,j=da(),S=x.j();S.k();){var L=S.l(),T=L.eh_1;j.i(T)}q.q14_1=j;var F=this;F.r14_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}s(Mr).s14=function(n,r){var t=n.gi_1.sj_1.equals(S2()),a=H1().c18(n),e=(n.hi_1+a[0]|0)+a[2]|0,i=(n.ii_1+a[1]|0)+a[3]|0,u=r/e|0,l=(d(r,5)/6|0)/i|0,v=Math.min(u,l),f;if(t)f=v;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,w=Math.max(3,c),g=t?d(w,6)/5|0:w,k=w/2|0,p=Math.max(4,k),m=new qr(d(e,w)+d(p,2)|0,d(i,g)+d(p,2)|0),b=p+d(a[0],w)|0,y=p+d(a[1],g)|0;m.g18(0);var I=w/24|0,B=Math.max(1,I),C=M_(this,n),A=C.qb(),q=C.rb(),x=n.ui_1,j;x==null?j=null:j=q.t1(x);var S=j;if(S!=null){for(var L=n.li_1.j();L.k();){var T=L.l(),F=b+d(T.co_1,w)|0,M=y+d(T.do_1,g)|0,D=d(T.eo_1,w),G=d(T.fo_1,g),U=q.t1(T.bo_1.eh_1);m.h18(F,M,D,G,U??S)}var z=n.ti_1;if(z!=null&&!t){var H=0,X=z.length-1|0;if(H<=X)do{var Z=H;if(H=H+1|0,z[Z]){var $=Z%n.hi_1|0,Y=Z/n.hi_1|0,J=n.li_1,K;n:{for(var Q=J.j();Q.k();){var e1=Q.l();if($>=e1.co_1&&$<(e1.co_1+e1.eo_1|0)&&Y>=e1.do_1&&Y<(e1.do_1+e1.fo_1|0)){K=e1;break n}}K=null}var n1=K,u1=b+($+.5)*w,R=y+(Y+.5)*g,s1=w*.3,a1;n1==null?a1=null:a1=q.t1(n1.bo_1.eh_1);var i1=a1;m.u12(u1,R,s1,(i1??S)+2|0)}}while(H<=X)}}var _1=H1().b18(n).j();n:for(;_1.k();){var v1=_1.l(),k1=q.t1(v1.oo_1),E1;if(k1==null)continue n;E1=k1;for(var f1=E1,g1=H1().i13(v1).j();g1.k();){var B1=g1.l(),h1=B1.qb(),p1=B1.rb();m.h18(b+d(h1,w)|0,y+d(p1,g)|0,w,g,f1)}v1.vo_1<0&&(m.h18(b+d(v1.po_1,w)|0,y+d(v1.qo_1,g)|0,d(v1.ro_1,w),B,f1+1|0),m.h18(b+d(v1.po_1,w)|0,y+d(v1.qo_1,g)|0,B,d(v1.so_1,g),f1+1|0))}var P1=n.ki_1.j();n:for(;P1.k();){var d1=P1.l(),M1=q.t1(d1.bo_1.eh_1),j1;if(M1==null)continue n;j1=M1;var x1=j1,b1=b+d(d1.co_1,w)|0,w1=y+d(d1.do_1,g)|0,c1=d(d1.eo_1,w),L1=d(d1.fo_1,g);if(g0().s13(d1.ao_1,n.gi_1)){var Z1=b1+c1/2,i0=w1+L1/2,a0=Math.min(c1,L1)/2-B;m.u12(Z1,i0,a0,x1+1|0);var n0=w/14|0,V1=Math.max(1,n0);m.u12(Z1,i0,a0-V1,x1),g0().k18(d1.ao_1,n.gi_1)&&m.u12(Z1,i0,a0*.58,x1+2|0)}else{m.h18(b1+B|0,w1+B|0,c1-d(B,2)|0,L1-d(B,2)|0,x1+1|0);var h0=w/14|0,F1=Math.max(1,h0);if(m.h18((b1+B|0)+F1|0,(w1+B|0)+F1|0,c1-d(B+F1|0,2)|0,L1-d(B+F1|0,2)|0,x1),g0().k18(d1.ao_1,n.gi_1)&&!t){var e0=0,G1=d1.fo_1;if(e0<G1)do{var X1=e0;e0=e0+1|0;var u0=0,l0=d1.eo_1;if(u0<l0)do{var s0=u0;u0=u0+1|0,m.u12(b1+(s0+.5)*w,w1+(X1+.5)*g,w*.3,x1+2|0)}while(u0<l0)}while(e0<G1)}}}return new re(m.d18_1,m.e18_1,A,m.f18_1)},s(Mr).l18=function(n,r,t){return r=r===o?2880:r,t===o?this.s14(n,r):t.s14.call(this,n,r)},s(Mr).m18=function(n,r){var t=n.hi_1,a=n.ii_1,e=Math.max(t,a)+3|0,i=r/e|0,u=8192/e|0,l=Math.max(3,u),v=Math.min(14,l),f=q1(i,v,40),_=f>=10,h=_?4:16,c=f/10|0,w=Math.max(1,c),g=f+(f/2|0)|0,k=d(n.hi_1,f)/d(f,4)|0,p=Math.max(1,k),m=((n.ri_1.o()+p|0)-1|0)/p|0,b=d(m,f+6|0)+f|0,y=M_(this,n),I=y.qb(),B=y.rb(),C=new qr((g+d(n.hi_1,f)|0)+f|0,(g+d(n.ii_1,f)|0)+b|0);C.g18(1);var A=0,q=n.ii_1;if(A<q)do{var x=A;A=A+1|0;var j=0,S=n.hi_1;if(j<S)n:do{var L=j;j=j+1|0;var T=n.ti_1;if((T==null?null:T[d(x,n.hi_1)+L|0])===!0)continue n;var F=n.ji_1[d(x,n.hi_1)+L|0],M=W().uk_1.t1(F),D;if(M==null)continue n;D=M;var G=D,U=g+d(L,f)|0,z=g+d(x,f)|0;if(C.h18(U,z,f,f,Cn(B,F)),_){var H=n.ri_1.t1(F);C.i18(H??0,U+(f/2|0)|0,z+(f/2|0)|0,w,j_(this,G))}}while(j<S)}while(A<q);var X=0,Z=n.hi_1;if(X<=Z)do{var $=X;X=X+1|0,C.h18((g+d($,f)|0)-(($%16|0)===0?1:0)|0,g,($%16|0)===0?3:1,d(n.ii_1,f),($%16|0)===0?2:3)}while($!==Z);var Y=0,J=n.ii_1;if(Y<=J)do{var K=Y;Y=Y+1|0,C.h18(g,(g+d(K,f)|0)-((K%16|0)===0?1:0)|0,d(n.hi_1,f),(K%16|0)===0?3:1,(K%16|0)===0?2:3)}while(K!==J);var Q=0,e1=n.hi_1;if(Q<e1)do{var n1=Q;Q=Q+1|0,(n1===0||((n1+1|0)%h|0)===0)&&C.i18(n1+1|0,(g+d(n1,f)|0)+(f/2|0)|0,g/2|0,w,2)}while(Q<e1);var u1=0,R=n.ii_1;if(u1<R)do{var s1=u1;u1=u1+1|0,(s1===0||((s1+1|0)%h|0)===0)&&C.i18(s1+1|0,g/2|0,(g+d(s1,f)|0)+(f/2|0)|0,w,2)}while(u1<R);for(var a1=(g+d(n.ii_1,f)|0)+(f/2|0)|0,i1=n.ri_1.w1(),_1=bm,v1=new Pr(_1),k1=0,E1=F0(i1,v1).j();E1.k();){var f1=E1.l(),g1=k1;k1=g1+1|0;var B1=R0(g1);n:{var h1=f1.p1(),p1=f1.q1(),P1=W().uk_1.t1(h1),d1;if(P1==null)break n;d1=P1;var M1=d1,j1=g+d(d(B1%p|0,f),4)|0,x1=a1+d(B1/p|0,f+6|0)|0;C.h18(j1,x1,d(f,2),f,Cn(B,h1)),C.i18(p1,j1+f|0,x1+(f/2|0)|0,w,j_(k2(),M1))}}return new re(C.d18_1,C.e18_1,I,C.f18_1)},s(Mr).n18=function(n,r,t){return r=r===o?2880:r,t===o?this.m18(n,r):t.m18.call(this,n,r)},s(Mr).o18=function(n){return Di.wv(n.v13_1,n.w13_1,n.x13_1,n.y13_1)};var B5;function k2(){return B5==null&&new Mr,B5}function I5(n,r,t,a){this.p18_1=n,this.q18_1=r,this.r18_1=t,this.s18_1=a;var e,i,u=this.q18_1;if(1<=u&&u<=256){var l=this.r18_1;i=1<=l?l<=256:!1}else i=!1;if(i?e=this.s18_1.length===d(this.q18_1,this.r18_1):e=!1,!e){var v="Invalid design";throw m1(t1(v))}}function Xt(n){Dl(n,this),t0(this,Xt)}function jr(n){for(;n.u18_1<n.t18_1.length&&ze(C1(n.t18_1,n.u18_1));)n.u18_1=n.u18_1+1|0}function C5(n,r,t){if(!Mw(n.t18_1,r,n.u18_1))throw N0("Check failed.");return n.u18_1=n.u18_1+r.length|0,t}function ym(n){for(var r=n.u18_1;n.u18_1<n.t18_1.length&&(Yl(C1(n.t18_1,n.u18_1))||$n("+-.eE",C1(n.t18_1,n.u18_1)));)n.u18_1=n.u18_1+1|0;return ct(v4(n.t18_1,r,n.u18_1))}function R_(n){n.u18_1=n.u18_1+1|0;for(var r=I2();;){var t=n.u18_1;n.u18_1=t+1|0;var a=C1(n.t18_1,t);if(a===34)return r.toString();if(a===92){var e=n.u18_1;n.u18_1=e+1|0;var i=C1(n.t18_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(D7(Ge(v4(n.t18_1,n.u18_1,n.u18_1+4|0),16))),n.u18_1=n.u18_1+4|0):r.t6(i)}else r.t6(a)}}function Em(n){if(n.v18_1=n.v18_1+1|0,!(n.v18_1<20))throw N0("Check failed.");n.u18_1=n.u18_1+1|0;var r=V();if(jr(n),C1(n.t18_1,n.u18_1)===93)return n.u18_1=n.u18_1+1|0,n.v18_1=n.v18_1-1|0,r;n:for(;;){r.i(n.w18()),jr(n);var t=n.u18_1;n.u18_1=t+1|0;var a=C1(n.t18_1,t);if(a===44)continue n;if(a===93)return n.v18_1=n.v18_1-1|0,r;throw N0(t1("array"))}}function Bm(n){if(n.v18_1=n.v18_1+1|0,!(n.v18_1<20))throw N0("Check failed.");n.u18_1=n.u18_1+1|0;var r=M0();if(jr(n),C1(n.t18_1,n.u18_1)===125)return n.u18_1=n.u18_1+1|0,n.v18_1=n.v18_1-1|0,r;n:for(;;){if(jr(n),C1(n.t18_1,n.u18_1)!==34)throw N0("Check failed.");var t=R_(n);jr(n);var a=n.u18_1;if(n.u18_1=a+1|0,C1(n.t18_1,a)!==58)throw N0("Check failed.");var e=n.w18();r.r2(t,e),jr(n);var i=n.u18_1;n.u18_1=i+1|0;var u=C1(n.t18_1,i);if(u===44)continue n;if(u===125)return n.v18_1=n.v18_1-1|0,r;throw N0(t1("object"))}}function S_(n,r){return m2(r,"; ",o,o,o,o,xm)}function A5(n,r,t){var a=U4("[\\u0000-\\u001F]+").h9(r," "),e=t1(o4(E2(a)?a:o1()));return G4(e,t)}function Im(n,r,t){var a=W().uk_1.t1(r),e;if(a==null)return b7(t);e=a;var i=e,u;n:{var l=t.j();if(!l.k()){u=null;break n}var v=l.l();if(!l.k()){u=v;break n}var f=v,_=W().uk_1.t1(f),h;_==null?h=null:h=W().nn(_.rh_1,_.sh_1,_.th_1,i);var c=h,w=c??34028235e31;do{var g=l.l(),k=W().uk_1.t1(g),p;k==null?p=null:p=W().nn(k.rh_1,k.sh_1,k.th_1,i);var m=p,b=m??34028235e31;g4(w,b)>0&&(v=g,w=b)}while(l.k());u=v}var y=u;return y??b7(t)}function x5(n,r){for(var t=new J2('"'),a=0,e=r.length;a<e;){var i=C1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):b2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function T_(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),u=i.p1(),l=i.q1(),v=u!=null&&typeof u=="string"?u:null,f=v==null?null:Qh(v),_,h=f;if((h==null?null:new a4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var w;if(l!=null&&typeof l=="string"){var g=Za.h15(l),k;g==null?k=null:k=Cm(O4(),g,t);var p=k,m;if(p==null){var b;r:{for(var y=t.j();y.k();){var I=y.l(),B,C=t1(o4(E2(l)?l:o1()));if(ba(I.fh_1,C,!0))B=!0;else{var A=w2().lr(I),q=t1(o4(E2(l)?l:o1()));B=ba(A,q,!0)}if(B){b=I;break r}}b=null}m=b}else m=p;w=m}else if(l!=null&&typeof l=="number"){var x;r:{for(var j=t.j();j.k();){var S=j.l();if(S.eh_1===N1(l)){x=S;break r}}x=null}w=x}else w=null;var L=w,T;if(L==null)continue n;T=L;var F=T,M=new a4(c),D=F.eh_1;a.r2(M,D)}}function Cm(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,u;n:{for(var l=t.j();l.k();){var v=l.l();if(v.oh_1===a&&v.ph_1===e&&v.qh_1===i){u=v;break n}}u=null}var f=u;if(f!=null)return f;var _=j3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var w=c.l();if(!c.k()){h=w;break n}var g=w,k=W().nn(_[0],_[1],_[2],g);do{var p=c.l(),m=W().nn(_[0],_[1],_[2],p);g4(k,m)>0&&(w=p,k=m)}while(c.k());h=w}var b=h;return b??W().vk_1}function Am(n,r,t,a,e,i){for(var u=t2(r.o(),512),l=On(r,u),v=S1(O1(l,10)),f=l.j();f.k();){var _=f.l(),h=_.length;v.i(h)}var c=new ae(v),w=Be(c).w1(),g;n:{var k=w.j();if(!k.k()){g=null;break n}var p=k.l();if(!k.k()){g=p;break n}var m=p.q1();do{var b=k.l(),y=b.q1();g4(m,y)<0&&(p=b,m=y)}while(k.k());g=p}for(var I=g,B=q1(U0(I).p1(),1,512),C=Y0(),A=On(r,u).j();A.k();)for(var q=A.l(),x=0;x<I1(q);){var j=O2(q,x);x=x+1|0;var S=e.t1(new a4(j));if(S!=null){var L=C.t1(S),T=(L??0)+1|0;C.r2(S,T)}}var F=C.w1(),M;n:{var D=F.j();if(!D.k()){M=null;break n}var G=D.l();if(!D.k()){M=G;break n}var U=G.q1();do{var z=D.l(),H=z.q1();g4(U,H)<0&&(G=z,U=H)}while(D.k());M=G}for(var X=M,Z=X==null?null:X.p1(),$=Z??Rh(e.v1()),Y=$??Y2(i).eh_1,J=0,K=d(t,a),Q=new Int32Array(K);J<K;){var e1=J,n1=e1%t|0,u1=e1/t|0,R=r.n(t2(d(u1,u)/a|0,u-1|0)),s1=d(n1,B)/t|0,a1;if(s1<R.length){var i1=e.t1(new a4(C1(R,s1)));a1=i1??Y}else a1=Y;Q[e1]=a1,J=J+1|0}return Q}function q5(n,r){this.t18_1=n,this.u18_1=r,this.v18_1=0}s(q5).w18=function(){if(jr(this),this.u18_1>=this.t18_1.length)throw N0(t1("end"));var n=C1(this.t18_1,this.u18_1);return n===123?Bm(this):n===91?Em(this):n===34?R_(this):n===116?C5(this,"true",!0):n===102?C5(this,"false",!1):n===110?C5(this,"null",null):ym(this)};function Rr(n){this.x18_1=n}s(Rr).ha=function(n,r){return this.x18_1(n,r)},s(Rr).compare=function(n,r){return this.ha(n,r)},s(Rr).h2=function(){return this.x18_1},s(Rr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Rr).hashCode=function(){return R1(this.h2())};function xm(n){return O4().d19(n)+" "+w2().lr(n)}function te(n){this.e19_1=n}s(te).p2=function(){return this.e19_1.j()},s(te).iq=function(n){return n},s(te).q2=function(n){return this.iq(n)};function qm(n,r){var t=r.q1(),a=n.q1();return C0(t,a)}function ae(n){this.f19_1=n}s(ae).p2=function(){return this.f19_1.j()},s(ae).iq=function(n){return n},s(ae).q2=function(n){return this.iq(n)};function H3(){P5=this,this.y18_1=400,this.z18_1=300,this.a19_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.b19_1=126,this.c19_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}s(H3).g19=function(n){for(var r=g0().dn(g0().cn(n),n),t=g0().bn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.i(i)}var u;if(a.m()){var l=g0().fn(n);u=l??g0().bn(n)}else u=a;for(var v=u,f=V(),_=v.j();_.k();){var h=_.l();n.vj_1.r(h.eh_1)||f.i(h)}var c;return f.m()?c=v:c=f,c},s(H3).d19=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+vn(J6(r,16),6,48).toUpperCase()},s(H3).h19=function(n,r,t,a){return"Design: "+A5(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+S_(this,a)+"."},s(H3).i19=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+A5(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+S_(this,e)+".")},s(H3).j19=function(n,r,t,a){if(a.length!==d(r,t)){var e="Invalid grid";throw m1(t1(e))}for(var i=Z5(a),u=new te(i),l=Be(u).w1(),v=qm,f=new Rr(v),_=F0(l,f),h=S1(O1(_,10)),c=_.j();c.k();){var w=c.l(),g=w.p1();h.i(g)}for(var k=h,p=Y0(),m=0,b=k.j();b.k();){var y=b.l(),I=m;m=I+1|0;var B=R0(I),C=new a4(B<89?C1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",B):Cn(p,Im(O4(),y,p.u1())).a1_1);p.r2(y,C)}var A=I2();A.s6('{"name":').s6(x5(this,G4(n,60))).s6(',"palette":{');for(var q=p.w1(),x=V(),j=q.j();j.k();){var S=j.l(),L=p.w1(),T;n:{for(var F=L.j();F.k();){var M=F.l();if(M.q1().equals(S.q1())){T=M;break n}}throw B2("Collection contains no element matching the predicate.")}T.p1()===S.p1()&&x.i(S)}for(var D=0,G=x.j();G.k();){var U=G.l(),z=D;D=z+1|0;var H=R0(z),X=U.p1(),Z=U.q1().a1_1;H>0&&A.t6(44);var $=W().uk_1.t1(X),Y=$??W().vk_1;A.s6(x5(O4(),H2(Z))).t6(58).s6(x5(O4(),O4().d19(Y)))}A.s6('},"rows":[');var J=0;if(J<t)do{var K=J;J=J+1|0,K>0&&A.t6(44),A.t6(34);var Q=0;if(Q<r)do{var e1=Q;Q=Q+1|0,A.t6(Cn(p,a[d(K,r)+e1|0]).a1_1)}while(Q<r);A.t6(34)}while(J<t);return A.s6("]}").toString()},s(H3).k19=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var u="Invalid size";throw m1(t1(u))}if(!(e==null||e.length===d(r,t))){var l="Invalid grid";throw m1(t1(l))}var v;a.m()?v=W().rk_1:v=a;var f=v,_=this.l19(n),h;if(_==null)throw new Xt("The AI didn't return a design. Try again or reword it.");h=_;var c=h,w=M0(),g;i==null?g=null:g=this.l19(i);var k=g,p=k==null?null:k.t1("palette"),m=p!=null&&N(p,r0)?p:null;m==null||T_(O4(),m,f,w);var b=c.t1("palette"),y=b!=null&&N(b,r0)?b:null;y==null||T_(O4(),y,f,w);var I=c.t1("name"),B=I!=null&&typeof I=="string"?I:null,C;B==null?C=null:C=A5(O4(),B,60);var A=C,q=A??"",x=c.t1("rows"),j=x!=null&&N(x,$0)?x:null,S;if(j==null)S=null;else{for(var L=V(),T=j.j();T.k();){var F=T.l(),M=F!=null&&typeof F=="string"?F:null;M==null||L.i(M)}S=L}var D=S,G;if(D==null)G=null;else{for(var U=V(),z=D.j();z.k();){var H=z.l();I1(H)>0&&U.i(H)}G=U}var X=G,Z=c.t1("patches"),$=Z!=null&&N(Z,$0)?Z:null;if(!(X==null||X.m())){if(w.m())throw new Xt("The AI's design had no colors.");return new I5(q,r,t,Am(this,X,r,t,w,f))}if(e!=null&&$!=null){var Y=e.slice(),J=0,K=On($,400).j();n:for(;K.k();){var Q=K.l(),e1=Q!=null&&N(Q,r0)?Q:null,n1;if(e1==null)continue n;n1=e1;var u1=n1,R=(N(u1,r0)?u1:o1()).t1("x"),s1=R!=null&&typeof R=="number"?R:null,a1=s1==null?null:N1(s1),i1;if(a1==null)continue n;i1=a1;var _1=i1,v1=(N(u1,r0)?u1:o1()).t1("y"),k1=v1!=null&&typeof v1=="number"?v1:null,E1=k1==null?null:N1(k1),f1;if(E1==null)continue n;f1=E1;var g1=f1,B1=(N(u1,r0)?u1:o1()).t1("rows"),h1=B1!=null&&N(B1,$0)?B1:null,p1;if(h1==null)p1=null;else{for(var P1=V(),d1=h1.j();d1.k();){var M1=d1.l(),j1=M1!=null&&typeof M1=="string"?M1:null;j1==null||P1.i(j1)}p1=P1}var x1=p1,b1;if(x1==null)continue n;b1=x1;for(var w1=b1,c1=0,L1=On(w1,t).j();L1.k();){var Z1=L1.l(),i0=c1;c1=i0+1|0;var a0=R0(i0);r:{var n0=g1+a0|0;if(!(0<=n0&&n0<t))break r;for(var V1=0,h0=G4(Z1,r),F1=0;F1<I1(h0);){var e0=O2(h0,F1);F1=F1+1|0;var G1=V1;V1=G1+1|0;var X1=_1+G1|0,u0=w.t1(new a4(e0));0<=X1&&X1<r&&e0!==126&&u0!=null&&(Y[d(n0,r)+X1|0]=u0,J=J+1|0)}}}}if(J===0)throw new Xt("The AI didn't change anything. Try describing the change differently.");return new I5(q,r,t,Y)}throw new Xt("The AI's answer had no rows to build.")},s(H3).l19=function(n){if(n.length>6e5)return null;var r=xa(n,123);if(r<0)return null;var t;try{var a=new q5(n,r).w18(),e=a!=null&&N(a,r0)?a:null;t=e}catch(v){var i;if(v instanceof Error){var u=v;i=Ks(u)}else throw v;t=i}var l=t;return Ws(l)?null:l};var P5;function O4(){return P5==null&&new H3,P5}function Jt(n,r,t){this.m19_1=n,this.n19_1=r,this.o19_1=t}s(Jt).toString=function(){return"Grid(cols="+this.m19_1+", rows="+this.n19_1+", side="+this.o19_1+")"},s(Jt).hashCode=function(){var n=this.m19_1;return n=d(n,31)+this.n19_1|0,n=d(n,31)+this.o19_1|0,n},s(Jt).equals=function(n){return this===n?!0:!(!(n instanceof Jt)||this.m19_1!==n.m19_1||this.n19_1!==n.n19_1||this.o19_1!==n.o19_1)};function ee(n,r,t,a,e,i){a=a===o?d0():a,e=e===o?1:e,i=i===o?16:i,this.wl_1=n,this.xl_1=r,this.yl_1=t,this.zl_1=a,this.am_1=e,this.bm_1=i}s(ee).gq=function(n,r){var t=c2(this.zl_1,d(r,this.am_1)+n|0);return t??this.wl_1},s(ee).cm=function(n,r){return this.gq((n%r|0)/this.bm_1|0,(n/r|0)/this.bm_1|0)};function q6(n){this.p19_1=n}s(q6).ha=function(n,r){return this.p19_1(n,r)},s(q6).compare=function(n,r){return this.ha(n,r)},s(q6).h2=function(){return this.p19_1},s(q6).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(q6).hashCode=function(){return R1(this.h2())};function ie(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[d(e,n)+a|0])!==!0:i=!1,i}function Pm(n,r){var t=n.q1(),a=r.q1();return C0(t,a)}function Mm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,u=-t.p1()|0;e=C0(i,u)}return e}}function Sr(){M5=this,this.ql_1=f0([11,1,86,85,2,69,6,36,7,5,3,88]),this.rl_1=f0([11,86,1,6,7,2]),this.sl_1=f0([86,1,2,3,5,6,7,9,36]),this.tl_1=t6(U2(U2(this.ql_1,this.rl_1),this.sl_1)),this.ul_1=256}s(Sr).q19=function(n){return n.equals(Mn())||n.un()!=null},s(Sr).r19=function(n){switch(n.y1_1){case 0:return this.ql_1;case 2:return this.rl_1;case 4:return this.sl_1;default:return d0()}},s(Sr).s19=function(n,r,t){if(!this.q19(n))return null;var a=n.un(),e=a??16,i=((r+e|0)-1|0)/e|0,u=Math.max(1,i),l=((t+e|0)-1|0)/e|0,v=Math.max(1,l);return new Jt(u,v,e)},s(Sr).vl=function(n,r,t,a,e,i){if(!this.q19(e))return null;var u=this.r19(e),l=a.ek_1.jl_1,v;if(l==null)v=null;else{var f;u.r(l)?f=l:f=null,v=f}var _=v,h=_??this.t19(n,r,t,u,i),c=U0(this.s19(e,r,t)),w=a.ek_1.ll_1,g=d(c.m19_1,c.n19_1),k=S1(g),p=0;if(p<g)do{var m=p;p=p+1|0;var b=w.o()===g&&u.r(w.n(m))?w.n(m):h;k.i(b)}while(p<g);var y=k,I=new ee(h,null,0,y,c.m19_1,c.o19_1);if(!a.ek_1.kl_1)return I;for(var B={_v:0},C=0,A=n.length,q=D6(A);C<A;){var x=C,j;(i==null?null:i[x])!==!0?j=n[x]===I.cm(x,r):j=!1;var S=j;S&&(B._v=B._v+1|0),q[x]=S,C=C+1|0}var L=q;return new ee(h,B._v>0?L:null,B._v,y,c.m19_1,c.o19_1)},s(Sr).t19=function(n,r,t,a,e){if(a.m())return W().vk_1.eh_1;var i=Y0(),u=0,l=0;if(l<t)do{var v=l;l=l+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!ie(r,t,e,_,v))continue n;var h=!ie(r,t,e,_-1|0,v)||!ie(r,t,e,_+1|0,v)||!ie(r,t,e,_,v-1|0)||!ie(r,t,e,_,v+1|0);if(!h)continue n;u=u+1|0;var c=n[d(v,r)+_|0],w=i.t1(c),g=(w??0)+1|0;i.r2(c,g)}while(f<r)}while(l<t);if(u===0)return Y2(a);var k=i.w1(),p=Pm,m=new q6(p),b=Mm(m),y=new q6(b),I=U0(Sh(k,y)).p1();if(a.r(I))return I;var B;n:{var C=a.j();if(!C.k()){B=null;break n}var A=C.l();if(!C.k()){B=A;break n}var q=A,x=i.t1(q),j=x??0;do{var S=C.l(),L=i.t1(S),T=L??0;g4(j,T)<0&&(A=S,j=T)}while(C.k());B=A}var F=U0(B),M=i.t1(F);if(d(M??0,4)>=u)return F;var D=W().uk_1.t1(I),G;if(D==null)return Y2(a);G=D;var U=G,z;n:{var H=a.j();if(!H.k()){z=null;break n}var X=H.l();if(!H.k()){z=X;break n}var Z=X,$=W().uk_1.t1(Z),Y;$==null?Y=null:Y=W().on(U,$);var J=Y,K=J??34028235e31;do{var Q=H.l(),e1=W().uk_1.t1(Q),n1;e1==null?n1=null:n1=W().on(U,e1);var u1=n1,R=u1??34028235e31;g4(K,R)>0&&(X=Q,K=R)}while(H.k());z=X}return U0(z)};var M5;function P6(){return M5==null&&new Sr,M5}var L_;function M6(){if(L_)return O;L_=!0,F_=new Tr("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),O_=new Tr("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),D_=new Tr("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),N_=new Tr("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),z_=new Tr("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),G_=new Tr("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var F_,O_,D_,N_,z_,G_;function jm(){return M6(),[Tm(),Lm(),K_(),Fm(),Om(),Dm()]}function Rm(){return M6(),j5==null&&(j5=K4(jm())),j5}var j5;function Tr(n,r,t,a,e,i){$1.call(this,n,r),this.w19_1=t,this.x19_1=a,this.y19_1=e,this.z19_1=i}function Lr(){}s(Lr).a1a=function(n,r){for(var t=I2(),a=0,e=n.length;a<e;){var i=C1(n,a);a=a+1|0;var u=j2(i),l=u<32||(127<=u?u<=159:!1)||u===8232||u===8233||(8234<=u?u<=8238:!1)||(8294<=u?u<=8297:!1)||u===65279||yg(i);t.t6(l?32:i)}var v=t.toString(),f=t1(o4(E2(v)?v:o1())),_=U4("\\s+").h9(f," "),h=G4(_,60),c=t1(o4(E2(h)?h:o1())),w;return I1(c)===0?w=r:w=c,w},s(Lr).g14=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.a1a(n,r):t.a1a.call(this,n,r)},s(Lr).b1a=function(n){var r=this.g14(n).toLowerCase(),t=U4("[^a-z0-9]+").h9(r,"_"),a=N9(G4(N9(t,w4([95])),32),w4([95])),e;return I1(a)===0?e="studcraft_mosaic":e=a,e},s(Lr).c1a=function(n,r,t){return this.b1a(n)+"_"+r.hi_1+"x"+r.ii_1+"_"+t.x19_1+"."+t.y19_1},s(Lr).d1a=function(n){for(var r=this.g14(n),t=S1(I1(r)),a=0;a<I1(r);){var e=O2(r,a);a=a+1|0;var i,u=j2(e);32<=u&&u<=126?i=e:i=63;var l=new a4(i);t.i(l)}return"StudCraft mosaic: "+m2(t,"")};var e3;function WB(){return e3}function W_(n,r){return r.gi_1.sj_1.equals(S2())}function l7(n,r,t){return d(t-r.hi_1|0,10)}function s7(n,r,t){return d(r.ii_1-t|0,10)}function D0(n,r,t){r.s6(t).s6(`\r
`)}function ue(n,r,t,a){D0(n,r,"0 FILE "+t),D0(n,r,"0 "+e3.d1a(a)),D0(n,r,"0 Name: "+t),D0(n,r,"0 Author: StudCraft")}function U_(n,r,t){for(var a=t.li_1.j();a.k();){var e=a.l();D0(Q1,r,Q1.e1a(t,e))}for(var i=t.mi_1.j();i.k();){var u=i.l();D0(Q1,r,Q1.f1a(t,u))}}function Fr(n){this.g1a_1=n}s(Fr).ha=function(n,r){return this.g1a_1(n,r)},s(Fr).compare=function(n,r){return this.ha(n,r)},s(Fr).h2=function(){return this.g1a_1},s(Fr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Fr).hashCode=function(){return R1(this.h2())};function H_(n){var r=d(N1(n)/16|0,16);return r+q1(N1(n-r+.5),3,13)|0}function Sm(n,r){var t=n.p1(),a=r.p1();return C0(t,a)}function i3(){this.d12_1="1 0 0 0 1 0 0 0 1",this.e12_1="0 0 1 0 1 0 -1 0 0",this.f12_1=8,this.g12_1=26,this.h12_1=24}s(i3).i12=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.ej_1+".dat"}},s(i3).h1a=function(n,r){var t=w2().k13(r.bo_1.eh_1),a=l7(this,n,d(2,r.co_1)+r.eo_1|0),e=g0().i1a(r.ao_1,n.gi_1);if(W_(this,n))return"1 "+t+" "+a+" "+d(-((n.ii_1-1|0)-r.do_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=s7(this,n,d(2,r.do_1)+r.fo_1|0),u=r.fo_1>r.eo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+u+" "+e},s(i3).e1a=function(n,r){var t;switch(r.ao_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=l7(this,n,d(2,r.co_1+t|0)),e=s7(this,n,d(2,r.do_1+t|0));return"1 "+w2().k13(r.bo_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.i12(r.ao_1)},s(i3).f1a=function(n,r){var t=w2().k13(11),a;return r.bu_1?a="1 "+t+" "+l7(this,n,d(2,H_(r.zt_1)))+" 26 "+s7(this,n,d(2,N1(r.au_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+l7(this,n,d(2,N1(r.zt_1)))+" 26 "+s7(this,n,d(2,H_(r.au_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},s(i3).j1a=function(n,r,t){var a=I2();ue(Q1,a,t,n),r.li_1.m()||(U_(Q1,a,r),D0(Q1,a,"0 STEP"));var e;if(W_(Q1,r)){for(var i=r.xi_1,u=V(),l=i.j();l.k();){var v=l.l();v.uo_1===0&&u.i(v)}e=u}else e=d0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();D0(Q1,a,H1().a18(r,h))}D0(Q1,a,"0 STEP")}var c=dl(r.ki_1.o()),w=r.oi_1.j();n:for(;w.k();){var g=w.l();if(g.up_1)continue n;for(var k=g.vp_1,p=V(),m=k.j();m.k();){var b=m.l();b.go_1>=1&&c.i(b.zn_1)&&p.i(b)}var y=p;if(y.m())continue n;for(var I=y.j();I.k();){var B=I.l();D0(Q1,a,Q1.h1a(r,B))}D0(Q1,a,"0 STEP")}for(var C=r.ki_1,A=V(),q=C.j();q.k();){var x=q.l();c.i(x.zn_1)&&A.i(x)}var j=A;if(!j.m()){for(var S=j.j();S.k();){var L=S.l();D0(Q1,a,Q1.h1a(r,L))}D0(Q1,a,"0 STEP")}for(var T=Th(r.xi_1,t6(f)),F=M0(),M=T.j();M.k();){var D=M.l(),G=D.uo_1,U=F.t1(G),z;if(U==null){var H=V();F.r2(G,H),z=H}else z=U;var X=z;X.i(D)}for(var Z=F.w1(),$=Sm,Y=new Fr($),J=F0(Z,Y).j();J.k();){for(var K=J.l().q1(),Q=K.j();Q.k();){var e1=Q.l();D0(Q1,a,H1().a18(r,e1))}D0(Q1,a,"0 STEP")}return D0(Q1,a,"0 NOFILE"),a.toString()},s(i3).k1a=function(n,r,t,a){return t=t===o?e3.b1a(n)+".ldr":t,a===o?this.j1a(n,r,t):a.j1a.call(this,n,r,t)},s(i3).l1a=function(n,r){var t=I2(),a=e3.b1a(n)+".mpd";ue(Q1,t,a,n),r.li_1.m()||(D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),D0(Q1,t,"0 STEP")),D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),D0(Q1,t,"0 STEP"),r.xi_1.m()||(D0(Q1,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),D0(Q1,t,"0 STEP")),D0(Q1,t,"0 NOFILE"),r.li_1.m()||(ue(Q1,t,"backing_frame.ldr",n+" backing"),U_(Q1,t,r),D0(Q1,t,"0 NOFILE")),ue(Q1,t,"mosaic_surface.ldr",n+" surface");for(var e=r.ki_1.j();e.k();){var i=e.l();D0(Q1,t,Q1.h1a(r,i))}if(D0(Q1,t,"0 NOFILE"),!r.xi_1.m()){ue(Q1,t,"mosaic_frame.ldr",n+" frame");for(var u=r.xi_1.j();u.k();){var l=u.l();D0(Q1,t,H1().a18(r,l))}D0(Q1,t,"0 NOFILE")}return t.toString()},s(i3).m1a=function(n){return((n.ki_1.o()+n.li_1.o()|0)+n.mi_1.o()|0)+n.xi_1.o()|0};var Q1;function UB(){return Q1}function R5(){}s(R5).f14=function(n,r){var t=new Int8Array([-17,-69,-65]),a=wt(Q1.j1a(n,r,e3.b1a(n)+".io")),e=Du([t,a]),i='{"version":"2.26.10_1","total_parts":'+Q1.m1a(r)+',"parts_db_version":200}';return Fi.vv(f0([E("model.ldr",e),E("thumbnail.png",k2().o18(k2().s14(r,512))),E("errorPartList.err",wt("[]")),E(".info",wt(i))]))};var S5;function HB(){return S5}function v7(){}s(v7).c1a=function(n,r,t){return e3.c1a(n,r,t)},s(v7).n1a=function(n,r,t){var a;switch(t.y1_1){case 0:a=k2().o18(k2().l18(r));break;case 1:a=k2().o18(k2().n18(r));break;case 2:a=$4.f14(n,r);break;case 3:a=S5.f14(n,r);break;case 4:a=wt(Q1.k1a(n,r));break;case 5:a=wt(Q1.l1a(n,r));break;default:mn();break}return a};var le;function KB(){return le}function Tm(){return M6(),F_}function Lm(){return M6(),O_}function K_(){return M6(),D_}function Fm(){return M6(),N_}function Om(){return M6(),z_}function Dm(){return M6(),G_}function se(n,r,t,a,e,i,u,l){this.x14_1=n,this.y14_1=r,this.z14_1=t,this.a15_1=a,this.b15_1=e,this.c15_1=i,this.d15_1=u,this.e15_1=l}function X_(){T5=this,this.o1a_1=U4("pr\\d|pat\\d")}var T5;function J_(){return T5==null&&new X_,T5}function ve(n,r,t,a,e,i){J_(),this.p1a_1=n,this.q1a_1=r,this.r1a_1=t,this.s1a_1=a,this.t1a_1=e,this.u1a_1=i}s(ve).v1a=function(){return J_().o1a_1.e9(this.p1a_1)||O0(this.s1a_1," Print",!0)||O0(this.s1a_1,"Pattern",!0)},s(ve).w1a=function(){return B4().e1b(this.s1a_1)};function $t(n,r){var t=g9(g9(g9(r,9,32),10,32),13,32),a=t1(o4(E2(t)?t:o1()));return G4(a,200)}function Nm(n,r){var t=J6(r&16777215,16).toUpperCase();return vn(t,6,48)}function L5(){F5=this,this.f1b_1="StudCraft Rebrickable catalog 1",this.g1b_1=2e4,this.h1b_1=2e3,this.i1b_1=U4("[A-Za-z0-9.\\-]{1,40}")}s(L5).j1b=function(n){var r;if(n==null||I1(n)===0?r=!0:r=!Xn(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",u=Uh(z9(n),1).j();n:for(;u.k();){var l=u.l();if(I1(l)===0)continue n;var v=Yn(l,w4([9]));switch(v.n(0)){case"S":if(v.o()!==3)return null;e=v.n(1),i=v.n(2);break;case"C":if(v.o()!==9||t.o()>=2e3)return null;var f=H0(v.n(1)),_;if(f==null)return null;_=f;var h=_,c=H0(v.n(2)),w;if(c==null)w=null;else{var g;1<=c&&c<=99999?g=c:g=null,w=g}var k=w,p;if(k==null)return null;p=k;var m=p,b,y=v.n(3);if(I1(y)===0)b=null;else{var I=H0(v.n(3)),B;if(I==null)return null;B=I,b=B}var C=b,A=v.n(4),q;A.length===6?q=A:q=null;var x=q,j=x==null?null:h8(x,16),S;if(j==null)return null;S=j;var L=S,T=v.n(5)==="1",F=H0(v.n(6)),M;if(F==null)return null;M=F;var D=new se(h,m,C,L,T,M,v.n(7),v.n(8));t.i(D);break;case"P":if(v.o()!==7||a.o()>=2e4||!this.i1b_1.d9(v.n(1))||!this.i1b_1.d9(v.n(2))||!this.i1b_1.d9(v.n(3)))return null;var G,U=v.n(6);if(I1(U)===0)G=new Int32Array(0);else{for(var z=Yn(v.n(6),w4([44])),H=S1(O1(z,10)),X=z.j();X.k();){var Z=X.l(),$=H0(Z),Y;if($==null)return null;Y=$;var J=Y;H.i(J)}G=ua(H)}var K=G,Q=new ve(v.n(1),v.n(2),v.n(3),v.n(5),v.n(4),K);a.i(Q);break;default:return null}}return a.m()?null:new j6(t,a,e,i)};var F5;function K3(){return F5==null&&new L5,F5}function zm(n){return n.v1a()}function Gm(n){return-n.u1a_1.length|0}function Wm(n){return n.s1a_1}function Um(n){return n.p1a_1}function Hm(n){return function(){for(var r=n.l1b_1,t=V(),a=r.j();a.k();){var e=a.l();e.w1a()&&t.i(e)}var i=t,u=zm,l=Gm,v=Wm;return F0(i,Ia([u,l,v,Um]))}}function Km(){return va(function(n){return n.s1b()},1,0,1)}function j6(n,r,t,a){K3(),this.k1b_1=n,this.l1b_1=r,this.m1b_1=t,this.n1b_1=a;for(var e=this,i=this.l1b_1,u=_0(O1(i,10),16),l=en(u),v=i.j();v.k();){var f=v.l(),_=f.p1a_1;l.r2(_,f)}e.o1b_1=l;for(var h=this,c=Y0(),w=this.l1b_1.j();w.k();){var g=w.l(),k=g.q1a_1;if(!(N(c,r0)?c:o1()).r1(k)){var p=g.q1a_1;c.r2(p,g)}}h.p1b_1=c;for(var m=this,b=this.k1b_1,y=_0(O1(b,10),16),I=en(y),B=b.j();B.k();){var C=B.l(),A=C.y14_1;I.r2(A,C)}m.q1b_1=I;var q=this;q.r1b_1=Oe(Hm(this))}s(j6).t1b=function(n){var r=this.o1b_1.t1(n);return r??this.p1b_1.t1(n)},s(j6).w14=function(n){return this.q1b_1.t1(n)},s(j6).s1b=function(){var n=this.r1b_1,r=ga;return ye("studChoices",1,r,Km(),null),n.q1()},s(j6).u1b=function(){var n=this.l1b_1,r;n:{var t;if(N(n,W1)?t=n.m():t=!1,t){r=0;break n}for(var a=0,e=n.j();e.k();){var i=e.l();i.w1a()&&(a=a+1|0,nn(a))}r=a}return""+r+" 1x1 elements, "+this.k1b_1.o()+" colors, from "+this.m1b_1+" ("+this.n1b_1+")"},s(j6).jx=function(){var n=I2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6($t(K3(),this.m1b_1)).t6(9).s6($t(K3(),this.n1b_1)).t6(10);for(var r=this.k1b_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.x14_1).t6(9).q8(t.y14_1).t6(9),e=t.z14_1;a.r6(e??"").t6(9).s6(Nm(K3(),t.a15_1)).t6(9).q8(t.b15_1?1:0).t6(9).q8(t.c15_1).t6(9).s6($t(K3(),t.d15_1)).t6(9).s6($t(K3(),t.e15_1)).t6(10)}for(var i=this.l1b_1.j();i.k();){var u=i.l();n.s6("P	").s6(u.p1a_1).t6(9).s6(u.q1a_1).t6(9).s6(u.r1a_1).t6(9).s6($t(K3(),u.t1a_1)).t6(9).s6($t(K3(),u.s1a_1)).t6(9).s6(V5(u.u1a_1,",")).t6(10)}return n.toString()};function $_(n,r){var t=G9(G9(r,47),92).toLowerCase();return Ts(t,".gz")}function Xm(n,r){var t=t1(o4(E2(r)?r:o1())),a=Ts(D9(t,"["),"]"),e=p7(Cg(a,['", "','","'])),i=e??"",u=t1(o4(E2(i)?i:o1())),l=N9(u,w4([34]));return G4(l,80)}function Y_(n,r,t,a){this.v1b_1=n,this.w1b_1=r,this.x1b_1=t,this.y1b_1=a}function Q_(n,r){this.z1b_1=n,this.a1c_1=r}function O5(){D5=this,this.x1a_1=x9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.y1a_1=U4("[A-Za-z0-9.\\-]{1,40}"),this.z1a_1=U4("(\\d+) x (\\d+)"),this.a1b_1=f0(["Duplo","Sticker","Non-LEGO"]),this.b1b_1=x9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.c1b_1=Ea([E("6141","4073"),E("3070b","3070")]),this.d1b_1=Ea([E("98138","Tile Round 1 x 1"),E("6141","Plate Round 1 x 1"),E("3024","Plate 1 x 1"),E("3070b","Tile 1 x 1 with Groove"),E("3023","Plate 1 x 2"),E("3022","Plate 2 x 2"),E("3710","Plate 1 x 4"),E("3020","Plate 2 x 4"),E("3005","Brick 1 x 1"),E("3004","Brick 1 x 2"),E("3622","Brick 1 x 3"),E("3010","Brick 1 x 4")])}s(O5).e1b=function(n){var r=this.z1a_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var D5;function B4(){return D5==null&&new O5,D5}function Or(n){this.b1c_1=n}s(Or).ha=function(n,r){return this.b1c_1(n,r)},s(Or).compare=function(n,r){return this.ha(n,r)},s(Or).h2=function(){return this.b1c_1},s(Or).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Or).hashCode=function(){return R1(this.h2())};function C2(n,r){return n.n1(r)}function Yt(n,r){for(;n.k();){var t=n.l();w8(t)||r(f7.c1c(t))}}function Jm(n,r,t){return function(a){var e=c2(a,n),i;e==null?i=null:i=t1(o4(E2(e)?e:o1()));var u=i,l=u??"",v=c2(a,r),f;v==null?f=null:f=t1(o4(E2(v)?v:o1()));var _=f,h=_==null?null:H0(_),c;if(h==null)return O;c=h;var w=c,g;if(B4().y1a_1.d9(l)){var k=t.m1c_1,p=k.t1(l),m;if(p==null){var b=da();k.r2(l,b),m=b}else m=p;m.i(w),g=O}return O}}function $m(n,r,t,a,e,i){return function(u){var l=c2(u,n),v=l==null?null:H0(l),f;if(v==null)return O;f=v;var _=f,h=c2(u,r),c;h==null?c=null:c=t1(o4(E2(h)?h:o1()));var w=c,g;if(w==null)g=null;else{var k;w.length===6?k=w:k=null,g=k}var p=g,m=p==null?null:h8(p,16),b;if(m==null)return O;b=m;var y=b,I=t.d1c_1,B=c2(u,a),C=(B==null?null:ba(B,"true",!0))===!0,A=c2(u,e),q=A==null?null:H0(A),x=q??0,j=c2(u,i),S=j??"",L=new Y_(y,C,x,G4(S,80));return I.r2(_,L),O}}function Ym(n,r,t,a,e,i){return function(u){var l;if(n>=0&&!ba(c2(u,n),"true",!0))return O;var v=c2(u,r),f=v==null?null:H0(v),_;if(f==null)return O;_=f;var h=_,c=c2(u,t),w=c==null?null:H0(c),g;if(w==null)return O;g=w;var k=g,p=c2(u,a),m;if(p==="BL"){var b,y=e.e1c_1;if(!(N(y,r0)?y:o1()).r1(h)){e.e1c_1.r2(h,k);var I=e.f1c_1,B=B4(),C=c2(u,i),A=C??"",q=Xm(B,A);I.r2(h,q),b=O}m=b}else if(p==="LD"){var x,j=e.g1c_1;(N(j,r0)?j:o1()).r1(h)||(e.g1c_1.r2(h,k),x=O),m=x}return O}}function Qm(n,r,t,a){return function(e){var i=c2(e,n),u=i??"",l=c2(e,r),v=l??"",f;if(B4().y1a_1.d9(u)&&(B4().e1b(v)||B4().b1b_1.r(u))){var _=t.h1c_1,h=new Q_(G4(v,160),"");_.r2(u,h);var c=c2(e,a);c==null||t.i1c_1.r2(u,c),f=O}return O}}function Zm(n,r,t){return function(a){var e=n.j1c_1,i=c2(a,r),u=i??"",l=c2(a,t),v=l??"";return e.r2(u,v),O}}function Vm(n,r,t,a,e){return function(i){var u;if(n>=0&&!ba(c2(i,n),"true",!0))return O;var l=c2(i,r),v=l??"",f=c2(i,t),_=f??"",h;if(!B4().y1a_1.d9(_))return O;var c=c2(i,a),w;if(c==="BL"){var g,k=e.k1c_1;(N(k,r0)?k:o1()).r1(v)||(e.k1c_1.r2(v,_),g=O),w=g}else if(c==="LD"){var p,m=e.l1c_1;(N(m,r0)?m:o1()).r1(v)||(e.l1c_1.r2(v,_),p=O),w=p}return O}}function nb(n,r){var t=n.x14_1,a=r.x14_1;return C0(t,a)}function Dr(){B4(),this.d1c_1=Y0(),this.e1c_1=Y0(),this.f1c_1=Y0(),this.g1c_1=Y0(),this.h1c_1=Y0(),this.i1c_1=Y0(),this.j1c_1=Y0(),this.k1c_1=Y0(),this.l1c_1=Y0(),this.m1c_1=Y0(),this.n1c_1=s6()}s(Dr).o1c=function(n){return B4().x1a_1.r($_(B4(),n))},s(Dr).p1c=function(n,r){var t=$_(B4(),n),a=z9(r).j();if(!a.k())return!1;var e=f7.c1c(D9(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=C2(e,"part_num"),u=C2(e,"color_id");if(i<0||u<0)return!1;Yt(a,Jm(i,u,this));break;case"colors.csv":var l=C2(e,"id"),v=C2(e,"name"),f=C2(e,"rgb"),_=C2(e,"is_trans"),h=C2(e,"y2");if(l<0||v<0||f<0)return!1;Yt(a,$m(l,f,this,_,h,v));break;case"color_mappings.csv":var c=C2(e,"id"),w=C2(e,"ext_system"),g=C2(e,"ext_id"),k=C2(e,"ext_descr"),p=C2(e,"is_export_id");if(c<0||w<0||g<0)return!1;Yt(a,Ym(p,c,g,w,this,k));break;case"parts.csv":var m=C2(e,"part_num"),b=C2(e,"name"),y=C2(e,"part_cat_id");if(m<0||b<0)return!1;Yt(a,Qm(m,b,this,y));break;case"part_categories.csv":var I=C2(e,"id"),B=C2(e,"name");if(I<0||B<0)return!1;Yt(a,Zm(this,I,B));break;case"part_mappings.csv":var C=C2(e,"part_num"),A=C2(e,"ext_system"),q=C2(e,"ext_id"),x=C2(e,"is_export_id");if(C<0||A<0||q<0)return!1;Yt(a,Vm(x,C,q,A,this));break;default:return!1}return this.n1c_1.i(t),!0},s(Dr).q1c=function(n,r){if(this.m1c_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw m1(t1(t))}for(var a=M0(),e=_4().r1c().j();e.k();){var i=e.l(),u=i.x14_1;a.r2(u,i)}var l=this.e1c_1.w1().j();n:for(;l.k();){var v=l.l(),f=v.p1(),_=v.q1(),h=this.d1c_1.t1(f),c=a.t1(f),w=h==null?null:h.v1b_1,g;w==null?g=c==null?null:c.a15_1:g=w;var k=g,p;if(k==null)continue n;p=k;var m=p,b=this.g1c_1.t1(f),y;b==null?y=c==null?null:c.z14_1:y=b;var I=y,B=h==null?null:h.w1b_1,C;B==null?C=c==null?null:c.b15_1:C=B;var A=C,q=A??!1,x=h==null?null:h.x1b_1,j;x==null?j=c==null?null:c.c15_1:j=x;var S=j,L=S??0,T=h==null?null:h.y1b_1,F;T==null?F=c==null?null:c.d15_1:F=T;var M=F,D=M??"Color "+f,G=this.f1c_1.t1(f),U;if(G==null)U=null;else{var z;I1(G)>0?z=G:z=null,U=z}var H=U,X;H==null?X=c==null?null:c.e15_1:X=H;var Z=X,$;Z==null?$=h==null?null:h.y1b_1:$=Z;var Y=$,J=new se(f,_,I,m,q,L,D,Y??"");a.r2(f,J)}var K=this.d1c_1.w1().j();n:for(;K.k();){var Q=K.l(),e1=Q.p1(),n1=Q.q1(),u1=a.t1(e1),R;if(u1==null)continue n;R=u1;var s1=R,a1=this.g1c_1.t1(e1),i1=new se(e1,s1.y14_1,a1??s1.z14_1,n1.v1b_1,n1.w1b_1,n1.x1b_1,n1.y1b_1,s1.e15_1);a.r2(e1,i1)}for(var _1=M0(),v1=a.v1().j();v1.k();){var k1=v1.l(),E1;if(k1.x14_1>=0&&k1.y14_1>0){var f1=k1.y14_1;E1=!(N(_1,r0)?_1:o1()).r1(f1)}else E1=!1;if(E1){var g1=k1.y14_1;_1.r2(g1,k1)}}for(var B1=_1.v1(),h1=_0(O1(B1,10),16),p1=en(h1),P1=B1.j();P1.k();){var d1=P1.l(),M1=E(d1.x14_1,d1.y14_1);p1.r2(M1.zb_1,M1.ac_1)}var j1=p1,x1=this.h1c_1.m()?Dn(B4().b1b_1):Dn(this.h1c_1.u1()),b1=V(),w1=L6(x1).j();n:for(;w1.k();){var c1=w1.l(),L1=this.h1c_1.t1(c1),Z1=this.j1c_1,i0=this.i1c_1.t1(c1),a0=(N(Z1,r0)?Z1:o1()).t1(i0),n0=a0??"",V1=B4().a1b_1,h0;r:{var F1;if(N(V1,W1)?F1=V1.m():F1=!1,F1){h0=!1;break r}for(var e0=V1.j();e0.k();){var G1=e0.l();if(O0(n0,G1,!0)){h0=!0;break r}}h0=!1}if(h0)continue n;var X1=this.m1c_1.t1(c1),u0;if(X1==null)u0=null;else{for(var l0=V(),s0=X1.j();s0.k();){var p0=s0.l(),q0=j1.t1(p0);q0==null||l0.i(q0)}u0=l0}var v0=u0,z0=v0==null?null:Yr(v0),b0=z0==null?null:L6(z0),w0=b0==null?null:ua(b0),c0;if(w0==null)continue n;c0=w0;var E0=c0;if(E0.length===0)continue n;var B0=L1==null?null:L1.z1b_1,r2=B0??B4().d1b_1.t1(c1),A2=r2??"Rebrickable part "+c1,o0=this.k1c_1.t1(c1),P0=o0??B4().c1b_1.t1(c1),G0=P0??c1,Q0=this.l1c_1.t1(c1),K0=new ve(c1,G0,Q0??c1,A2,n0,E0);if(b1.i(K0),b1.o()>=2e4)break n}if(b1.m()){var Z0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw m1(t1(Z0))}var T0=_1.v1(),v2=nb,x2=new Or(v2),r4=F0(T0,x2);return new j6(r4,b1,G4(G9(n,47),120),r)};function N5(){}s(N5).c1c=function(n){if(!$n(n,34))return Yn(n,w4([44]));for(var r=V(),t=I2(),a=!1,e=0;e<n.length;){var i=C1(n,e);if(a&&i===34&&(e+1|0)<n.length&&C1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var u=t.toString();r.i(u),t.r8()}else t.t6(i);e=e+1|0}var l=t.toString();return r.i(l),r};var f7;function XB(){return f7}function X3(n,r,t,a){this.fr_1=n,this.gr_1=r,this.hr_1=t,this.ir_1=a}s(X3).s1c=function(){return O0(this.ir_1,"Round",!0)},s(X3).t1c=function(){return!Xn(this.ir_1,"Tile",!0)&&!O0(this.ir_1,"Tile ",!0)},s(X3).toString=function(){return"StudPart(rb="+this.fr_1+", bl="+this.gr_1+", ld="+this.hr_1+", name="+this.ir_1+")"},s(X3).hashCode=function(){var n=a2(this.fr_1);return n=d(n,31)+a2(this.gr_1)|0,n=d(n,31)+a2(this.hr_1)|0,n=d(n,31)+a2(this.ir_1)|0,n},s(X3).equals=function(n){return this===n?!0:!(!(n instanceof X3)||this.fr_1!==n.fr_1||this.gr_1!==n.gr_1||this.hr_1!==n.hr_1||this.ir_1!==n.ir_1)};function Z_(n){var r=n.cr_1,t=ga;return ye("bundledByBl",1,t,ib(),null),r.q1()}function rb(){var n=z9(`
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
`);return Hh(Kh(n,tb))}function tb(n){var r=Yn(n,w4([124]));if(r.o()!==8)return null;var t=H0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=H0(r.n(1)),u;if(i==null)return null;u=i;var l=u;if(e<0||l<=0)return null;var v=H0(r.n(2)),f=Ge(r.n(3),16),_=r.n(4)==="1",h=H0(r.n(5)),c=h??0,w=r.n(6),g=r.n(7),k;I1(g)===0?k=r.n(6):k=g;var p=k;return new se(e,l,v,f,_,c,w,p)}function ab(){return va(function(n){return n.r1c()},1,0,2)}function eb(){for(var n=_4().r1c(),r=_0(O1(n,10),16),t=en(r),a=n.j();a.k();){var e=a.l(),i=e.y14_1;t.r2(i,e)}return t}function ib(){return va(function(n){return Z_(n)},1,0,3)}function J3(){z5=this,this.ar_1=null;var n=this;n.br_1=Oe(rb);var r=this;r.cr_1=Oe(eb)}s(J3).r1c=function(){var n=this.br_1,r=ga;return ye("bundledColors",1,r,ab(),null),n.q1()},s(J3).u1c=function(n){this.ar_1=n,W().jt()},s(J3).w14=function(n){var r=this.ar_1,t=r==null?null:r.w14(n);return t??Z_(this).t1(n)},s(J3).v1c=function(){var n=this.ar_1,r;if(n==null)return this.r1c();r=n;for(var t=r,a=t.k1b_1,e=da(),i=a.j();i.k();){var u=i.l(),l=u.y14_1;e.i(l)}for(var v=e,f=this.r1c(),_=V(),h=f.j();h.k();){var c=h.l();v.r(c.y14_1)||_.i(c)}return U2(t.k1b_1,_)},s(J3).it=function(n){for(var r=this.v1c(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.y14_1)||t.i(e)}for(var i=S1(O1(t,10)),u=t.j();u.k();){var l=u.l(),v=l.c15_1>=2025,f=new A1(l.y14_1,l.d15_1,wc(new r1(-16777216,0),k0(l.a15_1)),v?S0():n2(),v?1.8:4,!1,!1,!1,!1,!1);i.i(f)}return i},s(J3).dr=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return Xn(n.x1_1,"FRAME_")?n.ej_1:null}},s(J3).lt=function(n){var r=this.ar_1,t;if(r==null)return null;t=r;var a=t,e=this.dr(n),i;if(e==null)return null;i=e;var u=i,l=a.t1b(u),v=l==null?null:l.u1a_1;return v==null?null:nu(v)};var z5;function _4(){return z5==null&&new J3,z5}function ub(n){return n.hh_1.y1_1}function lb(n){return n.fh_1}function D4(){G5=this,this.an_1=x9([S3(),Ai()])}s(D4).er=function(n){var r=n.ek_1.ml_1,t;if(r==null)return null;t=r;var a=t;if(!this.an_1.r(n.sj_1))return null;var e=_4().ar_1,i=e==null?null:e.t1b(a);return i!=null?new X3(i.p1a_1,i.q1a_1,i.r1a_1,i.s1a_1):new X3(a,a,a,"Rebrickable part "+a)},s(D4).cn=function(n){return this.er(n)!=null?b4():n.sj_1.xr_1},s(D4).dn=function(n,r){var t;if(n.equals(b4())){var a=this.er(r),e;if(a==null)e=null;else{var i=_4().ar_1,u=i==null?null:i.t1b(a.fr_1),l=u==null?null:u.u1a_1;e=l==null?null:nu(l)}t=e}else t=_4().lt(n);return t},s(D4).yn=function(n,r,t){var a;if(n.equals(b4())){var e=this.dn(n,t),i=e==null?null:e.r(r);a=i??!0}else a=W().en(n,r);return a},s(D4).fn=function(n){var r=this.dn(this.cn(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var u=i.l(),l=W().uk_1.t1(u);l==null||e.i(l)}var v=e,f=ub;return F0(v,Ia([f,lb]))},s(D4).bn=function(n){if(n.uj_1.equals(Xf())){var r=this.fn(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??W().mt(Pt())}return W().mt(n.uj_1)},s(D4).dp=function(n,r){var t;if(n.equals(b4())){var a=this.er(r),e=a==null?null:a.gr_1;t=e??"3024"}else t=n.ej_1;return t},s(D4).i1a=function(n,r){var t;if(n.equals(b4())){var a=this.er(r),e=a==null?null:a.hr_1;t=(e??"3024")+".dat"}else t=Q1.i12(n);return t},s(D4).cp=function(n,r){var t;if(n.equals(b4())){var a=this.er(r),e=a==null?null:a.ir_1;t=e??n.fj_1}else t=n.fj_1;return t},s(D4).hs=function(n,r){var t;if(n.equals(b4())){var a=this.er(r),e=a==null?null:a.ir_1,i=e==null?null:G4(e,28);t=i??n.gj_1}else t=n.gj_1;return t},s(D4).s13=function(n,r){var t;if(n.equals(b4())){var a=this.er(r);t=(a==null?null:a.s1c())===!0}else t=n.lj_1;return t},s(D4).k18=function(n,r){var t;if(n.equals(b4())){var a=this.er(r);t=(a==null?null:a.t1c())!==!1}else t=n.kj_1;return t};var G5;function g0(){return G5==null&&new D4,G5}function R6(n){for(;n.x1c_1<n.w1c_1.length&&b2(C1(n.w1c_1,n.x1c_1),32)<=0;)n.x1c_1=n.x1c_1+1|0}function W5(n){R6(n);var r=C1(n.w1c_1,n.x1c_1),t;return r===123?t=sb(n):r===91?t=vb(n):r===34?t=V_(n):r===116?(n.x1c_1=n.x1c_1+4|0,t=!0):r===102?(n.x1c_1=n.x1c_1+5|0,t=!1):r===110?(n.x1c_1=n.x1c_1+4|0,t=null):t=fb(n),t}function sb(n){var r=M0();if(n.x1c_1=n.x1c_1+1|0,R6(n),C1(n.w1c_1,n.x1c_1)===125)return n.x1c_1=n.x1c_1+1|0,r;for(;;){R6(n);var t=V_(n);R6(n);var a=n.x1c_1;if(n.x1c_1=a+1|0,C1(n.w1c_1,a)!==58){var e="Bad object";throw m1(t1(e))}var i=W5(n);r.r2(t,i),R6(n);var u=n.x1c_1;n.x1c_1=u+1|0;var l=C1(n.w1c_1,u);if(l!==44){if(l===125)return r;var v="Bad object";throw N0(t1(v))}}}function vb(n){var r=V();if(n.x1c_1=n.x1c_1+1|0,R6(n),C1(n.w1c_1,n.x1c_1)===93)return n.x1c_1=n.x1c_1+1|0,r;for(;;){r.i(W5(n)),R6(n);var t=n.x1c_1;n.x1c_1=t+1|0;var a=C1(n.w1c_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw N0(t1(e))}}}function V_(n){var r=n.x1c_1;if(n.x1c_1=r+1|0,C1(n.w1c_1,r)!==34){var t="Bad string";throw m1(t1(t))}for(var a=I2();;){var e=n.x1c_1;n.x1c_1=e+1|0;var i=C1(n.w1c_1,e);if(i===34)return a.toString();if(i===92){var u=n.x1c_1;n.x1c_1=u+1|0;var l=C1(n.w1c_1,u);l===110?a.t6(10):l===116?a.t6(9):l===114?a.t6(13):l===98?a.t6(8):l===102?a.t6(12):l===117?(a.t6(D7(Ge(v4(n.w1c_1,n.x1c_1,n.x1c_1+4|0),16))),n.x1c_1=n.x1c_1+4|0):a.t6(l)}else a.t6(i)}}function fb(n){for(var r=n.x1c_1;n.x1c_1<n.w1c_1.length&&(Yl(C1(n.w1c_1,n.x1c_1))||$n("+-.eE",C1(n.w1c_1,n.x1c_1)));)n.x1c_1=n.x1c_1+1|0;return ct(v4(n.w1c_1,r,n.x1c_1))}function U5(n){this.w1c_1=n,this.x1c_1=0}s(U5).y1c=function(){var n=W5(this);if(R6(this),this.x1c_1!==this.w1c_1.length){var r="Trailing data";throw m1(t1(r))}return n};function nh(n,r,t,a,e){this.pz_1=n,this.qz_1=r,this.rz_1=t,this.sz_1=a,this.tz_1=e}function rh(n,r,t,a,e){this.uz_1=n,this.vz_1=r,this.wz_1=t,this.xz_1=a,this.yz_1=e}function th(n,r,t,a,e,i,u,l,v,f){this.fz_1=n,this.gz_1=r,this.hz_1=t,this.iz_1=a,this.jz_1=e,this.kz_1=i,this.lz_1=u,this.mz_1=l,this.nz_1=v,this.oz_1=f}function u3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:o1()}function Qt(n,r){var t=n.t1(r);return N1(t!=null&&typeof t=="number"?t:o1())}function H5(){}s(H5).z1c=function(n){for(var r=new U5(n).y1c(),t=r!=null&&N(r,r0)?r:o1(),a=t.t1("parts"),e=a!=null&&N(a,$0)?a:o1(),i=S1(O1(e,10)),u=e.j();u.k();){var l=u.l(),v=u3(l,"id"),f=u3(l,"name"),_=Rk(),h;n:{for(var c=_.j();c.k();){var w=c.l();if(l1(w.x1_1,l.t1("studcraft"))){h=w;break n}}h=null}var g=new nh(v,f,h,u3(l,"role"),u3(l,"bl"));i.i(g)}for(var k=i,p=t.t1("colors"),m=p!=null&&N(p,$0)?p:o1(),b=S1(O1(m,10)),y=m.j();y.k();){var I=y.l(),B=new rh(Qt(I,"rb"),Qt(I,"bl"),Qt(I,"ld"),u3(I,"name"),l1(I.t1("finish"),"special"));b.i(B)}for(var C=b,A=t.t1("sets"),q=A!=null&&N(A,$0)?A:o1(),x=S1(O1(q,10)),j=q.j();j.k();){for(var S=j.l(),L=S.t1("counts"),T=L!=null&&N(L,r0)?L:o1(),F=u3(S,"num"),M=u3(S,"number"),D=u3(S,"name"),G=Qt(S,"year"),U=u3(S,"theme"),z=Qt(S,"pieces"),H=u3(S,"category"),X=l1(S.t1("lowYield"),!0),Z=Qt(T,"surface1x1"),$=S.t1("inv"),Y=$!=null&&N($,$0)?$:o1(),J=0,K=Y.o(),Q=new Int32Array(K);J<K;){var e1=J;Q[e1]=N1(Y.n(e1)),J=J+1|0}var n1=new th(F,M,D,G,U,z,H,X,Z,Q);x.i(n1)}var u1=x;return new ah(k,C,u1)};var K5;function JB(){return K5}function ah(n,r,t){this.az_1=n,this.bz_1=r,this.cz_1=t;for(var a=this,e=this.cz_1,i=_0(O1(e,10),16),u=en(i),l=e.j();l.k();){var v=l.l(),f=v.fz_1;u.r2(f,v)}a.dz_1=u;for(var _=this,h=this.cz_1,c=S1(O1(h,10)),w=h.j();w.k();){var g=w.l(),k=g.lz_1;c.i(k)}_.ez_1=Yr(c)}function o7(){this.yy_1=null}s(o7).a1d=function(n){var r=this.yy_1,t;if(r==null){var a=K5.z1c(n);Nr.yy_1=a,t=a}else t=r;return t},s(o7).zy=function(){var n=this.yy_1,r;n:if(n==null){var t="Set data is not loaded";throw N0(t1(t))}else{r=n;break n}return r};var Nr;function $B(){return Nr}function l3(n,r){this.k10_1=n,this.l10_1=r}s(l3).toString=function(){return"PoolKey(part="+this.k10_1.toString()+", colorId="+this.l10_1+")"},s(l3).hashCode=function(){var n=this.k10_1.hashCode();return n=d(n,31)+this.l10_1|0,n},s(l3).equals=function(n){return this===n?!0:!(!(n instanceof l3)||!this.k10_1.equals(n.k10_1)||this.l10_1!==n.l10_1)};function zr(n){this.b1d_1=n}s(zr).ha=function(n,r){return this.b1d_1(n,r)},s(zr).compare=function(n,r){return this.ha(n,r)},s(zr).h2=function(){return this.b1d_1},s(zr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(zr).hashCode=function(){return R1(this.h2())};function ob(n,r){var t=n.p1(),a=r.p1();return C0(t,a)}function _b(n){return n.p1()+":"+n.q1()}function _7(){this.ty_1=null}s(_7).c1d=function(n,r,t){var a=Y0(),e=Y0(),i=r.w1().j();n:for(;i.k();){var u=i.l(),l=u.p1(),v=u.q1(),f=n.dz_1.t1(l),_;if(f==null)continue n;_=f;for(var h=_,c=h.oz_1,w=0;(w+3|0)<c.length;){var g=n.az_1.n(c[w]),k=n.bz_1.n(c[w+1|0]).vz_1,p=d(c[w+2|0]+(t?c[w+3|0]:0)|0,v),m=g.rz_1;if(m!=null&&p>0){var b=new l3(m,k),y=a.t1(b),I=(y??0)+p|0;if(a.r2(b,I),g.pz_1==="85861"){var B=e.t1(k),C=(B??0)+p|0;e.r2(k,C)}}w=w+4|0}}return new fe(a,e)},s(_7).uy=function(n){var r=n.el_1.w1(),t=ob,a=new zr(t),e=F0(r,a),i=m2(e,o,o,o,o,o,_b)+"|"+n.fl_1,u=this.ty_1;if(u!=null){if(u.zb_1===i)return u.ac_1}var l=this.c1d(Nr.zy(),n.el_1,n.fl_1);return $3.ty_1=E(i,l),l};var $3;function YB(){return $3}function fe(n,r){this.yo_1=n,this.zo_1=r}s(fe).ap=function(n,r){var t=this.yo_1.t1(new l3(n,r));return t??0},s(fe).vy=function(n){for(var r=Y0(),t=this.yo_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.dx_1.r(e.k10_1)){var u=e.l10_1,l=r.t1(e.l10_1),v=(l??0)+i|0;r.r2(u,v)}}return r},s(fe).e10=function(n){for(var r=0,t=this.yo_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),u=a.q1();r=e+(n.dx_1.r(i.k10_1)?u:0)|0}return r};var eh;function hb(){if(eh)return O;eh=!0,ih=new Y3("US",0,"en-us","United States (en-us)"),cb=new Y3("UK",1,"en-gb","United Kingdom (en-gb)"),db=new Y3("DE",2,"de-de","Germany (de-de)"),wb=new Y3("FR",3,"fr-fr","France (fr-fr)"),gb=new Y3("DK",4,"da-dk","Denmark (da-dk)"),kb=new Y3("CA",5,"en-ca","Canada (en-ca)"),pb=new Y3("AU",6,"en-au","Australia (en-au)"),mb=new Y3("JP",7,"ja-jp","Japan (ja-jp)")}var ih,cb,db,wb,gb,kb,pb,mb;function Y3(n,r,t,a){$1.call(this,n,r),this.yh_1=t,this.zh_1=a}function bb(){return hb(),ih}function yb(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function h7(n,r,t){this.gn_1=n,this.hn_1=r,this.in_1=t}s(h7).jn=function(n,r,t,a,e,i,u){var l=0;if(l<u)do{var v=l;l=l+1|0;var f=d(e+v|0,this.gn_1)+a|0,_=this.in_1,h=r+d(v,t)|0,c=f+i|0,w=_;i2(w,n,h,f,c)}while(l<u)};function oe(){}s(oe).kn=function(n){return n>>16&255},s(oe).ln=function(n){return n>>8&255},s(oe).mn=function(n){return n&255};var _e;function QB(){return _e}function s3(n){if(U6(n)||Qu(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=vw(t*100),i=i4(e,k0(100)).toString(),u=Pu(e,k0(100));a=i+"."+vn(u.toString(),2,48)}else{var l=t.toString(),v=Vl(Ag(l,46)),f=xg(qg(l,46,""),3,48),_=R2(v,k0(100)),h=K2(_,Vl(v4(f,0,2))),c=b2(C1(f,2),53)>=0?1:0,w=K2(h,k0(c)),g=i4(w,k0(100)).toString(),k=Pu(w,k0(100));a=g+"."+vn(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function Q3(n,r,t,a,e,i,u,l,v,f,_,h,c){c=c===o?"":c,this.d1d_1=n,this.e1d_1=r,this.f1d_1=t,this.g1d_1=a,this.h1d_1=e,this.i1d_1=i,this.j1d_1=u,this.k1d_1=l,this.l1d_1=v,this.m1d_1=f,this.n1d_1=_,this.o1d_1=h,this.p1d_1=c}s(Q3).q1d=function(){var n=q1(this.d1d_1,16,1024),r=q1(this.e1d_1,16,1024),t=Ta(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.f1d_1){a=i;break n}}throw B2("Collection contains no element matching the predicate.")}var u=a,l=Gf(),v;n:{for(var f=l.j();f.k();){var _=f.l();if(_.x1_1===this.g1d_1){v=_;break n}}throw B2("Collection contains no element matching the predicate.")}var h=v,c=fr(),w;n:{for(var g=c.j();g.k();){var k=g.l();if(k.x1_1===this.h1d_1){w=k;break n}}throw B2("Collection contains no element matching the predicate.")}var p=w,m=di(),b;n:{for(var y=m.j();y.k();){var I=y.l();if(I.x1_1===this.i1d_1){b=I;break n}}throw B2("Collection contains no element matching the predicate.")}var B=b,C=O6(this.j1d_1,0,32),A=this.k1d_1,q=this.l1d_1,x=O6(this.m1d_1,-.35,.35),j=O6(this.n1d_1,.7,1.5),S=O6(this.o1d_1,.5,1.6),L=hn().ex(this.p1d_1),T=L??hn().st_1;return new R4(n,r,o,u,h,p,o,o,C,A,B,q,x,j,S,T)};function uh(n,r){for(var t=U2(r.li_1,r.ki_1),a=V(),e=t.j();e.k();){var i=e.l(),u=f0([i.zn_1,i.co_1,i.do_1,i.eo_1,i.fo_1,i.bo_1.eh_1,i.go_1,g0().s13(i.ao_1,r.gi_1)?1:0,g0().k18(i.ao_1,r.gi_1)?1:0]);H4(a,u)}return a}function Z3(n){var r=n.r1d_1,t;n:if(r==null){var a="No mosaic yet";throw N0(t1(a))}else{t=r;break n}return t}function lh(n,r){var t=Rm(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw B2("Collection contains no element matching the predicate.")}return a}function h4(n){var r=n.u1d_1,t;n:if(r==null){var a="No edit session";throw N0(t1(a))}else{t=r;break n}return t}function X5(n,r){var t=sm(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var u=a;return u??C_()}function sh(n,r){var t;return r>=0?t=r:t=null,t}function J5(n,r){var t=O4(),a=fr(),e;n:{for(var i=a.j();i.k();){var u=i.l();if(u.x1_1===r){e=u;break n}}e=null}var l=e;return t.g19(new R4(o,o,o,o,o,l??Pt()))}function Gr(n){this.v1d_1=n}s(Gr).ha=function(n,r){return this.v1d_1(n,r)},s(Gr).compare=function(n,r){return this.ha(n,r)},s(Gr).h2=function(){return this.v1d_1},s(Gr).equals=function(n){var r;if(n!=null&&N(n,K1)){var t;n!=null&&N(n,Y1)?t=l1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},s(Gr).hashCode=function(){return R1(this.h2())};function Eb(n){return function(r){var t=n.message;r.y1d("shortage",t??"Your sets don't have enough pieces.");var a=n.sx_1;r.z1d("fitW",a??0);var e=n.tx_1;return r.z1d("fitH",e??0),O}}function Bb(n){return function(r){return r.z1d("width",n.hi_1),r.z1d("height",n.ii_1),r.a1e("pieces",uh(y1(),n)),O}}function Ib(n){return function(r){var t=n.message;return r.y1d("shortage",t??""),O}}function Cb(n,r){return n.b1e(Ab(r)),O}function Ab(n){return function(r){return r.y1d("name",n),O}}function xb(n,r){return n.b1e(qb(r)),O}function qb(n){return function(r){return r.y1d("num",n.fz_1),r.y1d("number",n.gz_1),r.y1d("name",n.hz_1),r.z1d("year",n.iz_1),r.y1d("category",n.lz_1),r.z1d("pieces",n.kz_1),r.z1d("studs",n.nz_1),r.c1e("lowYield",n.mz_1),O}}function Pb(n,r){return n.b1e(Mb(r)),O}function Mb(n){return function(r){return r.y1d("id",n.x1_1),r.y1d("title",n.bx_1),r.y1d("detail",n.cx_1),O}}function jb(n){return function(r){r.d1e("categories",n.ez_1,Cb),r.d1e("sets",n.cz_1,xb);var t=Qo();return r.d1e("styles",t,Pb),O}}function Rb(n){n.z1d("capacity",0),n.z1d("total",0),n.c1e("fits",!1),n.z1d("fitW",0),n.z1d("fitH",0);var r=d0();return n.d1e("colors",r,Sb),O}function Sb(n,r){return O}function Tb(n,r){var t=r.q1(),a=n.q1();return C0(t,a)}function Lb(n,r){return n.b1e(Fb(r)),O}function Fb(n){return function(r){return r.z1d("id",n.p1()),r.z1d("qty",n.q1()),O}}function Ob(n,r,t,a,e,i,u,l,v){return function(f){f.z1d("capacity",n.qy_1),f.z1d("needed",n.py_1),f.c1e("fits",n.oy_1);var _=r,h=_==null?null:_.zb_1;f.z1d("fitW",h??0);var c=r,w=c==null?null:c.ac_1;f.z1d("fitH",w??0),f.z1d("total",Lh(t.yo_1.v1()));var g=E4.g10(a,e,i,u,l);return g==null||f.y1d("message",g),f.d1e("colors",v,Lb),O}}function Db(n){return function(r){return r.c1e("ok",!0),r.y1d("text",n.jx()),r.y1d("summary",n.u1b()),O}}function Nb(n){return function(r){r.c1e("ok",!1);var t=n.message;return r.y1d("error",t??"That file has no Rebrickable elements."),O}}function zb(n,r){return n.b1e(Gb(r)),O}function Gb(n){return function(r){return r.y1d("rb",n.p1a_1),r.y1d("bl",n.q1a_1),r.y1d("name",n.s1a_1),r.z1d("colors",n.u1a_1.length),O}}function Wb(n){return function(r){return r.d1e("items",n,zb),O}}function Ub(n){for(var r=W().uk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();W().kt(e.eh_1)||t.i(e)}var i=t;return n.d1e("items",i,Hb),O}function Hb(n,r){return n.b1e(Kb(r)),O}function Kb(n){return function(r){return r.z1d("id",n.eh_1),r.y1d("name",n.fh_1),r.y1d("blName",w2().lr(n)),r.z1d("ldraw",w2().k13(n.eh_1)),r.z1d("r",n.oh_1),r.z1d("g",n.ph_1),r.z1d("b",n.qh_1),r.y1d("tier",n.hh_1.x1_1),O}}function Xb(n){return function(r){return r.y1d("name",n.p18_1),r.a1e("cells",Z5(n.s18_1)),O}}function Jb(n){return function(r){var t=n.message;return r.y1d("error",t??"The answer could not be read."),O}}function $b(n,r){return function(t){t.z1d("qty",n.l17_1),t.y1d("part",n.j17_1.ej_1),t.y1d("name",n.j17_1.fj_1);var a;if(n.k17_1===r)a="";else{var e=W().uk_1.t1(n.k17_1),i=e==null?null:e.fh_1;a=i??""}return t.y1d("color",a),O}}function Yb(n){return function(r,t){return r.b1e($b(t,n)),O}}function Qb(n,r,t,a,e){return function(i){return i.z1d("width",n.c17_1),i.z1d("height",n.d17_1),i.z1d("parts",n.m17()),i.z1d("outsideWidth",n.n17()),i.z1d("outsideHeight",n.o17()),i.e1e("pab",n.p17()),i.e1e("bricklink",n.q17()),i.y1d("xml",n.r17()),i.y1d("text",n.s17(r,t,a)),i.d1e("lines",n.b17_1,Yb(e)),O}}function Zb(n){var r=W().rk_1;n.d1e("colors",r,Vb);var t=W().sk_1;n.d1e("setColors",t,ry);var a=Ta();n.d1e("styles",a,ay),n.a1e("frameColors",H1().em_1);var e=Tk().ct_1;n.d1e("backings",e,iy);var i=fr();n.d1e("palettes",i,ly);var u=di();n.d1e("rarities",u,vy);var l=mo().nt_1;n.d1e("sizes",l,oy);var v=ai();n.d1e("csvFormats",v,hy);var f=X9();return n.d1e("marketplaces",f,dy),O}function Vb(n,r){return n.b1e(ny(r)),O}function ny(n){return function(r){return r.z1d("id",n.eh_1),r.y1d("name",n.fh_1),r.y1d("blName",w2().lr(n)),r.z1d("ldraw",w2().k13(n.eh_1)),r.z1d("r",n.oh_1),r.z1d("g",n.ph_1),r.z1d("b",n.qh_1),r.y1d("tier",n.hh_1.x1_1),O}}function ry(n,r){return n.b1e(ty(r)),O}function ty(n){return function(r){return r.z1d("id",n.eh_1),r.y1d("name",n.fh_1),r.y1d("blName",w2().lr(n)),r.z1d("ldraw",w2().k13(n.eh_1)),r.z1d("r",n.oh_1),r.z1d("g",n.ph_1),r.z1d("b",n.qh_1),r.y1d("tier",n.hh_1.x1_1),O}}function ay(n,r){return n.b1e(ey(r)),O}function ey(n){return function(r){return r.y1d("id",n.x1_1),r.y1d("title",n.ur_1),r.y1d("description",n.wr_1),O}}function iy(n,r){return n.b1e(uy(r)),O}function uy(n){return function(r){r.y1d("id",n.x1_1),r.y1d("title",n.rn_1),r.y1d("description",n.tn_1),r.a1e("plateColors",P6().r19(n));var t=n.un();return r.z1d("side",t??0),O}}function ly(n,r){return n.b1e(sy(r)),O}function sy(n){return function(r){return r.y1d("id",n.x1_1),r.y1d("title",n.at_1),r.y1d("description",n.bt_1),O}}function vy(n,r){return n.b1e(fy(r)),O}function fy(n){return function(r){return r.y1d("id",n.x1_1),r.y1d("title",n.ft_1),r.y1d("description",n.ht_1),O}}function oy(n,r){return n.b1e(_y(r)),O}function _y(n){return function(r){return r.y1d("label",n.ot_1),r.z1d("w",n.pt_1),r.z1d("h",n.qt_1),r.y1d("tag",n.rt_1),O}}function hy(n,r){return n.b1e(cy(r)),O}function cy(n){return function(r){return r.y1d("id",n.x1_1),r.y1d("title",n.qq_1),r.y1d("description",n.rq_1),O}}function dy(n,r){return n.b1e(wy(r)),O}function wy(n){return function(r){return r.y1d("id",n.x1_1),r.y1d("title",n.wf_1),r.y1d("badge",n.xf_1),r.y1d("howTo",n.ag_1),O}}function gy(n,r){return n.b1e(ky(r)),O}function ky(n){return function(r){return r.y1d("text",n),O}}function py(n,r){return n.b1e(my(r)),O}function my(n){return function(r){return r.y1d("number",n.zx_1),r.y1d("name",n.ay_1),r.z1d("qty",n.by_1),r.z1d("used",n.cy_1),O}}function by(n,r){return n.b1e(yy(r)),O}function yy(n){return function(r){return r.y1d("part",n.ux_1.ej_1),r.y1d("partName",n.ux_1.gj_1),r.z1d("colorId",n.vx_1.eh_1),r.y1d("colorName",n.vx_1.fh_1),r.z1d("available",n.wx_1),r.z1d("used",n.xx_1),O}}function Ey(n){return function(r){return r.z1d("used",n.ey_1),r.z1d("available",n.fy_1),r.z1d("left",n.fy_1-n.ey_1|0),r.z1d("shortage",n.gy_1),r.e1e("additionalPab",n.hy_1),r.e1e("additionalBl",n.iy_1),r.e1e("ownedValue",n.jy_1),r.d1e("notes",n.ny_1,gy),r.d1e("sets",n.my_1,py),r.d1e("lines",n.dy_1,by),O}}function By(n,r){return n.b1e(Iy(r)),O}function Iy(n){return function(r){return r.e1e("x",n.zt_1),r.e1e("y",n.au_1),O}}function Cy(n,r){return function(t){t.y1d("part",g0().dp(n.pg_1,r.gi_1)),t.y1d("partName",g0().cp(n.pg_1,r.gi_1)),t.z1d("colorId",n.qg_1.eh_1),t.y1d("colorName",n.qg_1.fh_1),t.z1d("qty",n.rg_1),t.y1d("rarity",n.sg_1.pr_1),t.c1e("legal",n.tg_1),t.c1e("structural",n.pg_1.mj_1),t.e1e("pabUnit",n.ug_1),t.e1e("blUnit",n.vg_1),t.e1e("pabTotal",n.wg_1),t.e1e("blTotal",n.xg_1),t.z1d("code",n.yg_1),t.z1d("owned",n.bh_1);var a=n.zg_1;return a==null||t.y1d("alt",a.fh_1),O}}function Ay(n){return function(r,t){return r.b1e(Cy(t,n)),O}}function xy(n){return function(r){var t=n.qi_1;return r.e1e("pab",t.fk_1),r.e1e("bl",t.gk_1),r.e1e("surface",t.hk_1),r.e1e("backing",t.ik_1),r.e1e("rare",t.jk_1),r.e1e("multiSave",t.kk_1),r.e1e("perStud",t.lk_1),r.z1d("pieces",t.mk_1),r.z1d("lots",t.nk_1),r.z1d("common",t.ok_1),r.z1d("uncommon",t.pk_1),r.z1d("rarePct",t.qk_1),O}}function qy(n,r){return n.b1e(Py(r)),O}function Py(n){return function(r){return r.y1d("severity",n.fp_1.x1_1),r.y1d("category",n.gp_1.fu_1),r.y1d("title",n.hp_1),r.y1d("detail",n.ip_1),O}}function My(n){return function(r){var t=n.ni_1;return r.c1e("legal",t.yr_1),r.z1d("score",t.zr_1),r.d1e("checks",t.as_1,qy),O}}function jy(n,r){return function(t){return t.y1d("part",g0().hs(n.pg_1,r.gi_1)),t.z1d("colorId",n.qg_1.eh_1),t.y1d("colorName",n.qg_1.fh_1),t.z1d("qty",n.rg_1),t.z1d("code",n.yg_1),O}}function Ry(n){return function(r,t){return r.b1e(jy(t,n)),O}}function Sy(n,r){return function(t){t.z1d("n",n.qp_1),t.y1d("title",n.rp_1),t.y1d("subtitle",n.sp_1),t.y1d("tag",n.tp_1),t.c1e("structural",n.up_1);for(var a=n.vp_1,e=S1(O1(a,10)),i=a.j();i.k();){var u=i.l(),l=u.zn_1;e.i(l)}return t.a1e("ids",e),t.z1d("pinCount",n.wp_1.o()),t.a1e("focus",f0([n.zp_1.iu_1,n.zp_1.ju_1,n.zp_1.ku_1,n.zp_1.lu_1])),t.d1e("parts",n.xp_1,Ry(r)),O}}function Ty(n){return function(r,t){return r.b1e(Sy(t,n)),O}}function Ly(n,r){return n.b1e(Fy(r)),O}function Fy(n){return function(r){return r.y1d("id",n.bg_1.x1_1),r.y1d("title",n.bg_1.wf_1),r.y1d("badge",n.bg_1.xf_1),r.e1e("total",n.cg_1),r.e1e("save",n.fg_1),r.y1d("url",n.gg_1),O}}function Oy(n,r){return n.b1e(Dy(r)),O}function Dy(n){return function(r){return r.y1d("title",n.jg_1),r.y1d("detail",n.kg_1),r.e1e("save",n.lg_1),O}}function Ny(n,r,t){return function(a){a.z1d("width",n.hi_1),a.z1d("height",n.ii_1);var e=n.ji_1,i=W6(e);a.a1e("grid",i),a.a1e("pieces",uh(y1(),n));var u;(n.gi_1.ek_1.pl()||n.gi_1.ek_1.ml_1!=null||n.gi_1.ek_1.nl_1!=null)&&(a.y1d("extras",n.gi_1.ek_1.jx()),u=O);var l=H1().b18(n),v;if(!l.m()){for(var f=V(),_=l.j();_.k();){var h=_.l(),c=f0([h.po_1,h.qo_1,h.ro_1,h.so_1,h.oo_1,h.vo_1]);H4(f,c)}a.a1e("frame",f);var w=H1().c18(n),g=W6(w);a.a1e("frameMargins",g),a.z1d("frameParts",n.xi_1.o()),v=O}var k=n.ui_1;k==null||(a.z1d("plateColor",k),a.z1d("plateSaved",n.wi_1)),a.a1e("plateChoices",P6().r19(n.gi_1.tj_1));var p=n.si_1;return p==null||(a.f1e("setReport"),a.b1e(Ey(p))),a.d1e("pins",n.mi_1,By),a.d1e("bom",n.pi_1,Ay(n)),a.f1e("pricing"),a.b1e(xy(n)),a.f1e("validation"),a.b1e(My(n)),a.d1e("steps",n.oi_1,Ty(n)),a.d1e("quotes",r,Ly),a.d1e("suggestions",t,Oy),O}}function c4(n){return hw(Vc(n),16)}function vh(n){return""+n.zn_1+","+n.ao_1.x1_1+","+n.bo_1.eh_1+","+n.co_1+","+n.do_1+","+n.eo_1+","+n.fo_1+","+n.go_1+","+n.ho_1+","+n.io_1+","+n.jo_1.x1_1+","+n.ko_1+","+c4(n.lo_1)+","+c4(n.mo_1)}function fh(n){var r=c4(n.ug_1),t=c4(n.vg_1),a=c4(n.wg_1),e=c4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+c4(n.ah_1)}function I4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?S3():e,i=i===o?a3():i,new Q3(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function Y4(n,r,t,a,e,i,u,l,v,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?S3():t,a=a===o?a3():a,e=e===o?Pt():e,i=i===o?O8():i,u=u===o?8:u,l=l===o?!0:l,v=v===o?!0:v,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new Q3(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,u,l,v,f,_,h)}function T1(){$5=this,this.r1d_1=null,this.s1d_1="FRAME_PDF",this.t1d_1=new R4,this.u1d_1=null}s(T1).g1e=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===d(r,t))){var e="Invalid image buffer";throw m1(t1(e))}var i=Vn.jq(new h7(r,t,n),a.q1d());return y1().r1d_1=i,i},s(T1).h1e=function(n,r,t,a){var e;try{e=this.i1e(this.g1e(n,r,t,a))}catch(v){var i;if(v instanceof Ua){var u=v,l=n4;i=l.j1e(Eb(u))}else throw v;e=i}return e},s(T1).k1e=function(n,r,t,a){var e;try{var i=Vn.jq(new h7(r,t,n),a.q1d()),u=n4;e=u.j1e(Bb(i))}catch(_){var l;if(_ instanceof Ua){var v=_,f=n4;l=f.j1e(Ib(v))}else throw _;e=l}return e},s(T1).l1e=function(n){Nr.a1d(n)},s(T1).m1e=function(){var n=Nr.zy(),r=n4;return r.j1e(jb(n))},s(T1).n1e=function(n,r,t,a,e){var i=hn().ex(n),u=i??hn().st_1;if(u.el_1.m()){var l=n4;return l.j1e(Rb)}var v=$3.uy(u),f=E4.d10(u,r,t,a,e),_=E4.f10(u,r,t,a,e),h=v.vy(u.gl_1).w1(),c=Tb,w=new Gr(c),g=F0(h,w),k=n4;return k.j1e(Ob(f,_,v,u,r,t,a,e,g))},s(T1).o1e=function(n){return hn().ex(n)!=null},s(T1).p1e=function(n,r,t,a){return zt.rx(n,r,t,a)},s(T1).q1e=function(n,r){var t=r.q1d(),a;if(n.length===d(t.pj_1,t.qj_1)){var e;n:{for(var i=0,u=n.length;i<u;){var l=n[i];i=i+1|0;var v=W().uk_1;if(!(N(v,r0)?v:o1()).r1(l)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw m1(t1(f))}var _=Vn.kq(n,t);return y1().r1d_1=_,_},s(T1).r1e=function(n,r){return n==="FRAME_PDF"?$4.v14(e3.g14(r),Z3(this)):le.n1a(r,Z3(this),lh(this,n))},s(T1).s1e=function(n,r){return n==="FRAME_PDF"?Xe(le.c1a(r,Z3(this),K_()),"_instructions.pdf","_frame_instructions.pdf"):le.c1a(r,Z3(this),lh(this,n))},s(T1).t1e=function(n,r,t,a,e,i){var u=H1().z17(n,r,t,a,e,i),l=W().uk_1.t1(t),v=l==null?null:l.fh_1,f=v??"Color "+t,_=f0([E("Color",f),E("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),E("Shows inside",""+(u.c17_1-2|0)+" x "+(u.d17_1-2|0)+" studs")]);return $4.u14("Frame "+u.c17_1+" x "+u.d17_1,u.a17_1,u.c17_1,u.d17_1,o,i,o,_)},s(T1).u1e=function(n,r,t){var a=Za,e=fr(),i;n:{for(var u=e.j();u.k();){var l=u.l();if(l.x1_1===r){i=l;break n}}i=null}var v=i,f=Pk(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var w=a.f15(n,v,_,g0().fn(this.t1d_1)),g=S1(O1(w,10)),k=w.j();k.k();){var p=k.l(),m=p.eh_1;g.i(m)}return ua(g)},s(T1).v1e=function(n,r){var t=Za,a=n>>16&255,e=n>>8&255,i=n&255,u=fr(),l;n:{for(var v=u.j();v.k();){var f=v.l();if(f.x1_1===r){l=f;break n}}l=null}return t.g15(a,e,i,l,g0().fn(this.t1d_1)).eh_1},s(T1).w1e=function(n,r,t){var a=this,e=Ta(),i;n:{for(var u=e.j();u.k();){var l=u.l();if(l.x1_1===n){i=l;break n}}i=null}var v=i,f=v??S3(),_=fr(),h;n:{for(var c=_.j();c.k();){var w=c.l();if(w.x1_1===r){h=w;break n}}h=null}var g=h,k=g??Pt(),p=hn().ex(t);a.t1d_1=new R4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??hn().st_1)},s(T1).x1e=function(){var n=g0().fn(this.t1d_1),r=n==null?null:n.o();return r??-1},s(T1).y1e=function(n){return new Dr().o1c(n)},s(T1).z1e=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw m1(t1(i))}var u=new Dr,l=0,v=n.length-1|0;if(l<=v)do{var f=l;l=l+1|0,u.p1c(n[f],r[f])}while(l<=v);var _=u.q1c(t,a),h=n4;e=h.j1e(Db(_))}catch(k){var c;if(k instanceof v6){var w=k,g=n4;c=g.j1e(Nb(w))}else throw k;e=c}return e},s(T1).a1f=function(n){var r=_4(),t;I1(n)===0?t=null:t=K3().j1b(n),r.u1c(t);var a=_4().ar_1,e=a==null?null:a.u1b();return e??""},s(T1).b1f=function(n,r){var t=_4().ar_1,a;if(t==null)return"[]";a=t;for(var e=a,i=t1(o4(E2(n)?n:o1())).toLowerCase(),u=e.s1b(),l=V(),v=u.j();v.k();){var f=v.l(),_;if(r||!f.v1a()){var h,c,w;if(I1(i)===0)w=!0;else{var g=f.s1a_1.toLowerCase();w=O0(g,i)}if(w)c=!0;else{var k=f.p1a_1.toLowerCase();c=Xn(k,i)}c?h=!0:h=f.q1a_1.toLowerCase()===i,_=h}else _=!1;_&&l.i(f)}var p=On(l,300),m=n4;return m.j1e(Wb(p))},s(T1).c1f=function(n){var r=_4().ar_1,t=r==null?null:r.t1b(n),a;t==null?a=null:a=t.s1a_1+" ("+t.q1a_1+")";var e=a;return e??""},s(T1).d1f=function(){var n=n4;return n.j1e(Ub)},s(T1).e1f=function(n,r,t,a){this.u1d_1=new g2(n,r,t,a)},s(T1).f1f=function(n,r,t,a,e,i){var u=hn().ex(e),l=u??hn().st_1,v=Ta(),f;n:{for(var _=v.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,w=new R4(n,r,o,c??S3(),o,o,o,o,o,o,o,o,o,o,o,l),g=E4.yk(a,n,r,E4.nq(w)),k=g==null?null:g.zk_1;this.u1d_1=new g2(n,r,t,a,o,E4.h10(l),k)},s(T1).g1f=function(n){var r=h4(this).a16(n);return r??-1},s(T1).h1f=function(){var n=h4(this).b16(),r=n==null?null:L6(n),t=r==null?null:ua(r);return t??new Int32Array(0)},s(T1).i1f=function(){return h4(this).y15_1},s(T1).j1f=function(){for(var n=h4(this),r=0,t=d(n.n15_1,n.o15_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.z15(e)?1:0,r=r+1|0}return a},s(T1).k1f=function(){return h4(this).h16()},s(T1).l1f=function(){return h4(this).i16()},s(T1).m1f=function(n,r,t,a,e,i,u){return h4(this).k16(n,r,t,a,sh(this,e),i,X5(this,u))},s(T1).n1f=function(n,r,t,a){return h4(this).l16(n,r,t,X5(this,a))},s(T1).o1f=function(n,r){return h4(this).m16(n,r)},s(T1).p1f=function(n,r,t,a,e,i){return h4(this).n16(n,r,t,a,sh(this,e),X5(this,i))},s(T1).q1f=function(n){return h4(this).o16(n)},s(T1).r1f=function(){return h4(this).p16()},s(T1).s1f=function(n,r,t,a){return O4().h19(n,r,t,J5(this,a))},s(T1).t1f=function(n,r,t,a,e){return O4().i19(n,r,t,a,J5(this,e))},s(T1).u1f=function(n,r,t,a){return O4().j19(n,r,t,a)},s(T1).v1f=function(n,r,t,a,e,i){var u;try{var l=O4(),v=J5(this,a),f;e.length!==0?f=e:f=null;var _=f,h;I1(i)===0?h=null:h=i;var c=h,w=l.k19(n,r,t,v,_,c),g=n4;u=g.j1e(Xb(w))}catch(b){var k;if(b instanceof Kn){var p=b,m=n4;k=m.j1e(Jb(p))}else throw b;u=k}return u},s(T1).w1f=function(){return h4(this).q16()},s(T1).x1f=function(){return h4(this).r16()},s(T1).y1f=function(){return h4(this).c16()},s(T1).z1f=function(){var n=h4(this);return new Int32Array([n.d16()?1:0,n.e16()?1:0,n.f16()?1:0,n.g16()])},s(T1).a1g=function(n,r,t,a,e,i,u,l){var v=new Cr(r,t,n),f;switch(a){case"rotateLeft":f=xr.w16(v);break;case"rotateRight":f=xr.v16(v);break;case"flipH":f=xr.x16(v);break;case"flipV":f=xr.y16(v);break;case"crop":f=xr.z16(v,e,i,u,l);break;default:var _="Unknown tweak";throw N0(t1(_))}var h=f,c=new Int32Array([h.s16_1,h.t16_1]),w=h.u16_1;return Du([c,w])},s(T1).b1g=function(n){var r=q3(),t=Z3(this),a=ai(),e;n:{for(var i=a.j();i.k();){var u=i.l();if(u.x1_1===n){e=u;break n}}throw B2("Collection contains no element matching the predicate.")}return r.qr(t,e)},s(T1).c1g=function(n){var r=q3(),t=Z3(this),a=ai(),e;n:{for(var i=a.j();i.k();){var u=i.l();if(u.x1_1===n){e=u;break n}}throw B2("Collection contains no element matching the predicate.")}return r.jr(t,e)},s(T1).d1g=function(n){var r=At,t=Z3(this),a=X9(),e;n:{for(var i=a.j();i.k();){var u=i.l();if(u.x1_1===n){e=u;break n}}throw B2("Collection contains no element matching the predicate.")}return r.zi(t,e)},s(T1).e1g=function(n){var r=At,t=Z3(this),a=X9(),e;n:{for(var i=a.j();i.k();){var u=i.l();if(u.x1_1===n){e=u;break n}}throw B2("Collection contains no element matching the predicate.")}return r.aj(t,e)},s(T1).f1g=function(){return q3().rr(Z3(this))},s(T1).g1g=function(n,r,t,a,e,i){var u=H1().z17(n,r,t,a,e,i),l=n4;return l.j1e(Qb(u,a,e,i,t))},s(T1).h1g=function(){var n=n4;return n.j1e(Zb)},s(T1).i1e=function(n){var r=At.ci(n,bb()),t=At.bj(n),a=n4;return a.j1e(Ny(n,r,t))},s(T1).i1g=function(n){var r=I2(),t=r.s6("grid "),a=V5(n.ji_1,",");t.s6(a).t6(10);for(var e=n.li_1.j();e.k();){var i=e.l(),u=r.s6("B "),l=vh(i);u.s6(l).t6(10)}for(var v=n.ki_1.j();v.k();){var f=v.l(),_=r.s6("P "),h=vh(f);_.s6(h).t6(10)}for(var c=n.mi_1.j();c.k();){var w=c.l();r.s6("T "+c4(w.zt_1)+","+c4(w.au_1)+","+w.bu_1+`
`)}for(var g=n.pi_1.j();g.k();){var k=g.l(),p=r.s6("L "),m=fh(k);p.s6(m).t6(10)}var b=n.qi_1,y="price "+c4(b.fk_1)+","+c4(b.gk_1)+","+c4(b.hk_1)+","+c4(b.ik_1)+","+c4(b.jk_1)+","+c4(b.kk_1)+","+c4(b.lk_1)+","+b.mk_1+","+b.nk_1+","+b.ok_1+","+b.pk_1+","+b.qk_1;r.s6(y).t6(10);var I=n.ni_1,B="valid "+I.yr_1+","+I.zr_1+","+I.bs_1+","+I.cs_1+","+I.ds_1+","+I.es_1+","+I.fs_1+","+I.gs_1;r.s6(B).t6(10);for(var C=I.as_1.j();C.k();){var A=C.l(),q="C "+A.ep_1+"|"+A.fp_1.toString()+"|"+A.hp_1+"|"+A.ip_1+"|"+A.jp_1+"|"+A.kp_1+"|"+A.lp_1+"|"+A.np_1;r.s6(q).t6(10)}for(var x=n.oi_1.j();x.k();){for(var j=x.l(),S=j.vp_1,L=S1(O1(S,10)),T=S.j();T.k();){var F=T.l(),M=F.zn_1;L.i(M)}var D="S "+j.qp_1+"|"+j.rp_1+"|"+j.sp_1+"|"+j.tp_1+"|"+j.up_1+"|"+t1(L)+"|"+j.wp_1.o()+"|"+j.yp_1.o()+"|"+j.zp_1.toString();r.s6(D).t6(10);for(var G=j.xp_1.j();G.k();){var U=G.l(),z=r.s6("SP "),H=fh(U);z.s6(H).t6(10)}}for(var X=n.ri_1.w1().j();X.k();){var Z=X.l(),$=Z.p1(),Y=Z.q1(),J="N "+$+"="+Y;r.s6(J).t6(10)}var K=n.ti_1,Q;if(K==null)Q=null;else{for(var e1=0,n1=0,u1=K.length;n1<u1;){var R=K[n1];n1=n1+1|0,R&&(e1=e1+1|0)}Q=e1}var s1="PL "+n.ui_1+" "+n.wi_1+" "+Q;return r.s6(s1).t6(10),r.toString()},s(T1).j1g=function(){return f0([E("sharpen",I4("h=60")),E("clarity",I4("c=50")),E("both",I4("h=100;c=100",o,o,!1)),E("border",I4("e=B,2,3,4,1,11,F")),E("reduce-crop",I4("e=R,3,3,3,3,1,C")),E("reduce-multi",I4("e=R,1,2,3,4,1,F",o,o,o,_r())),E("sets",I4("o=1;s=31203-1:1")),E("sets-nodither",I4("o=1;s=40179-1:2",32,32,!1)),E("sets-border",I4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),E("plate-match",I4("",o,o,o,o,Mn())),E("plate-manual",I4("b=85",o,o,o,o,Mn())),E("plate-off",I4("w=0",o,o,o,o,Mn())),E("plate-reduce-multi",I4("e=R,2,2,2,2,1,F;b=86",o,o,o,_r(),Mn())),E("plate-sets",I4("o=1;s=31203-1:1",o,o,o,o,Mn())),E("baseplate-match",I4("",o,o,o,o,xi()))])},s(T1).k1g=function(){var n=V();n.i(E("default",Y4()));for(var r=Ta().j();r.k();)for(var t=r.l(),a=Gf().j();a.k();){var e=a.l();n.i(E("style-"+t.x1_1+"-"+e.x1_1,Y4(48,32,t,e)))}for(var i=fr().j();i.k();){var u=i.l();n.i(E("palette-"+u.x1_1,Y4(o,o,o,o,u,D8())))}for(var l=di().j();l.k();){var v=l.l();n.i(E("rarity-"+v.x1_1,Y4(o,o,o,o,C8(),v)))}n.i(E("no-dither",Y4(o,o,o,o,o,o,o,!1)));var f=_r(),_=C8(),h=D8();n.i(E("not-legal",Y4(o,o,f,o,_,h,o,o,!1)));var c=S2(),w=C8(),g=D8();return n.i(E("wall-not-legal",Y4(o,o,c,o,w,g,o,o,!1))),n.i(E("tol0",Y4(o,o,o,o,o,o,0))),n.i(E("tol20",Y4(o,o,o,o,o,o,20))),n.i(E("tone",Y4(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.i(E("small",Y4(16,16))),n.i(E("portrait",Y4(32,48))),n.i(E("max",Y4(96,96,_r()))),n.y3()};var $5;function y1(){return $5==null&&new T1,$5}function zy(n){n.x1d_1||n.w1d_1.t6(44),n.x1d_1=!1}function oh(n,r){n.w1d_1.t6(34);for(var t=0,a=r.length;t<a;){var e=C1(r,t);if(t=t+1|0,e===34)n.w1d_1.s6('\\"');else if(e===92)n.w1d_1.s6("\\\\");else{var i,u;if(j2(e)<32?u=!0:u=e===8232,u?i=!0:i=e===8233,i){var l=n.w1d_1.s6("\\u"),v=j2(e);l.s6(vn(J6(v,16),4,48))}else n.w1d_1.t6(e)}}n.w1d_1.t6(34)}function Y5(){}s(Y5).j1e=function(n){var r=I2();return new v3(r).b1e(n),r.toString()};var n4;function ZB(){return n4}function v3(n){this.w1d_1=n,this.x1d_1=!0}s(v3).f1e=function(n){zy(this),oh(this,n),this.w1d_1.t6(58),this.x1d_1=!0},s(v3).y1d=function(n,r){this.f1e(n),oh(this,r),this.x1d_1=!1},s(v3).z1d=function(n,r){this.f1e(n),this.w1d_1.q8(r),this.x1d_1=!1},s(v3).e1e=function(n,r){this.f1e(n),this.w1d_1.s6(nd(r)?r.toString():"0"),this.x1d_1=!1},s(v3).c1e=function(n,r){this.f1e(n),this.w1d_1.p8(r),this.x1d_1=!1},s(v3).a1e=function(n,r){this.f1e(n),this.w1d_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,R0(i)>0&&this.w1d_1.t6(44),this.w1d_1.q8(e)}this.w1d_1.t6(93),this.x1d_1=!1},s(v3).b1e=function(n){this.w1d_1.t6(123),this.x1d_1=!0,n(this),this.w1d_1.t6(125),this.x1d_1=!1},s(v3).d1e=function(n,r,t){this.f1e(n),this.w1d_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),u=a;a=u+1|0,R0(u)>0&&this.w1d_1.t6(44),this.x1d_1=!0,t(this,i)}this.w1d_1.t6(93),this.x1d_1=!1};function Gy(){return y1().h1g()}function Wy(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g){return y1().i1e(y1().g1e(n,r,t,new Q3(a,e,i,u,l,v,f,_,h,c,w,g)))}function Uy(n,r,t,a,e,i,u,l,v,f,_,h,c){return y1().i1e(y1().q1e(n,new Q3(r,t,a,e,i,u,l,v,f,_,h,c)))}function Hy(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k){return y1().h1e(n,r,t,new Q3(a,e,i,u,l,v,f,_,h,c,w,g,k))}function Ky(n,r,t,a,e,i,u,l,v,f,_,h,c,w,g,k){return y1().k1e(n,r,t,new Q3(a,e,i,u,l,v,f,_,h,c,w,g,k))}function Xy(n,r,t,a,e,i,u,l,v,f,_,h,c,w){return y1().i1e(y1().q1e(n,new Q3(r,t,a,e,i,u,l,v,f,_,h,c,w)))}function Jy(n){return y1().l1e(n)}function $y(){return y1().m1e()}function Yy(n,r,t,a,e){return y1().n1e(n,r,t,a,e)}function Qy(n){return y1().o1e(n)}function Zy(n,r,t,a){return y1().p1e(n,r,t,a)}function Vy(n,r,t,a,e,i){return y1().f1f(n,r,t,a,e,i)}function nE(n){return y1().g1f(n)}function rE(){return y1().h1f()}function tE(){return y1().i1f()}function aE(){return y1().j1f()}function eE(n,r){return y1().r1e(n,r)}function iE(n,r){return y1().s1e(n,r)}function uE(n,r,t){return y1().u1e(n,r,t)}function lE(n,r){return y1().v1e(n,r)}function sE(n,r,t){return y1().w1e(n,r,t)}function vE(){return y1().x1e()}function fE(n){return y1().y1e(n)}function oE(n,r,t,a){return y1().z1e(n,r,t,a)}function _E(n){return y1().a1f(n)}function hE(n,r){return y1().b1f(n,r)}function cE(n){return y1().c1f(n)}function dE(){return y1().d1f()}function wE(n,r,t,a){return y1().e1f(n,r,t,a)}function gE(){return y1().k1f()}function kE(){return y1().l1f()}function pE(n,r,t,a,e,i,u){return y1().m1f(n,r,t,a,e,i,u)}function mE(n,r,t,a){return y1().n1f(n,r,t,a)}function bE(n,r){return y1().o1f(n,r)}function yE(n,r,t,a,e,i){return y1().p1f(n,r,t,a,e,i)}function EE(){return y1().r1f()}function BE(){return y1().w1f()}function IE(n){return y1().q1f(n)}function CE(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function AE(n,r,t,a){return y1().s1f(n,r,t,a)}function xE(n,r,t,a,e){return y1().t1f(n,r,t,a,e)}function qE(n,r,t,a){return y1().u1f(n,r,t,a)}function PE(n,r,t,a,e,i){return y1().v1f(n,r,t,a,e,i)}function ME(n){var r=n3().os(n);return r??""}function jE(n,r){var t=n3().ps(n,r),a=t==null?null:Gn(t);return a??-1}function RE(){return y1().x1f()}function SE(){return y1().y1f()}function TE(){return y1().z1f()}function LE(n,r,t,a,e,i,u,l){return y1().a1g(n,r,t,a,e,i,u,l)}function FE(n){return y1().b1g(n)}function OE(n){return y1().c1g(n)}function DE(n){return y1().d1g(n)}function NE(n,r,t,a,e,i){return y1().t1e(n,r,t,a,e,i)}function zE(n,r,t,a,e,i){return y1().g1g(n,r,t,a,e,i)}function GE(n){return y1().e1g(n)}function WE(){return y1().f1g()}function UE(n,r,t){for(var a=y1().k1g(),e=S1(O1(a,10)),i=a.j();i.k();){var u=i.l(),l=u.qb(),v=u.rb(),f=l+`
`+y1().i1g(y1().g1e(n,r,t,v));e.i(f)}return e6(e)}function HE(n,r,t,a){y1().l1e(a);for(var e=y1().j1g(),i=S1(O1(e,10)),u=e.j();u.k();){var l=u.l(),v=l.qb(),f=l.rb(),_=v+`
`+y1().i1g(y1().g1e(n,r,t,f));i.i(_)}return e6(i)}function KE(n){return xk().xs(n)}function XE(n,r){var t=n3().ls(ru(n),r);return e6(t)}function JE(n){var r=n3().ms(ru(n));return e6(r)}function $E(n,r){return n3().ns(n,r)}function YE(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function QE(n){return yb(n)}function ZE(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}s(V0).x4=hh,C7=new ou,O=new X7,Ae=null,it=new Cl,u9=new ut,I0=new y3,hs=new _s,bt=new Qe,yt=new Ve,j9=new s8,R9=new v8,S9=new As,Aa=new O9,Ns=new Ds,Ma=new Gs,Hs=new Us,At=new C3,Vn=new xt,Fi=new W8,Di=new Oi,Uo=new Wo,zt=new Ga,E4=new F4,Q8=new Y8,a5=new t5,$4=new Er,k5=new g5,Za=new Qa,xr=new Ar,e3=new Lr,Q1=new i3,S5=new R5,le=new v7,f7=new N5,K5=new H5,Nr=new o7,$3=new _7,_e=new oe,n4=new Y5;export{Zy as autoSharpen,$E as canTryNextModel,Gy as catalogJson,Wy as convertMosaic,Hy as convertMosaicExtras,ZE as defaultModel,AE as designDescribeAsk,qE as designEncode,PE as designParse,xE as designRefineAsk,CE as designSystem,YE as drawingInstructions,IE as editApply,gE as editBegin,kE as editEnd,mE as editFill,TE as editFlags,SE as editGrid,rE as editLimited,pE as editLine,aE as editLockedMask,wE as editOpen,Vy as editOpenExtras,yE as editRect,BE as editRedo,tE as editRefused,nE as editRemaining,bE as editReplace,RE as editRevert,EE as editUndo,DE as exportCart,GE as exportCartName,FE as exportCsv,OE as exportCsvName,eE as exportProBytes,iE as exportProName,WE as exportSummary,dE as extraColorsJson,Qy as extrasValid,zE as frameKitJson,NE as frameKitPdf,jE as geminiRetryWait,ME as geminiThinking,QE as imagePrompt,KE as isImageRequest,Jy as loadSets,lE as nearestColor,JE as orderImageModels,XE as orderTextModels,HE as parityExtrasRun,UE as parityRun,vE as partColorCount,Yy as poolJson,Ky as previewMosaicExtras,oE as rebrickableImport,_E as rebrickableInstall,fE as rebrickableWants,Uy as rebuildMosaic,Xy as rebuildMosaicExtras,uE as searchColors,$y as setListJson,sE as setPartContext,hE as studChoicesJson,cE as studPartName,LE as tweakImage};
