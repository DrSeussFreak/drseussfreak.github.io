typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),l=arguments[2],u=l===void 0?t:l>>0,s=u<0?Math.max(t+u,0):Math.min(u,t);i<s;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var w=Math.imul,_7=ArrayBuffer.isView,_u=Math.clz32;U2(h7,"CharSequence"),U2(Ra,"Comparable"),P(c7,"Number"),U2(G3,"Sequence"),P(m7,o,o,o,[G3]),P(y7),a2(Iu),P(o4,"Char",o,o,[Ra]),U2(O1,"Collection"),U2(Pn,"Set",o,o,[O1]),U2(t2,"List",o,o,[O1]),U2(M3,"Entry"),U2(o0,"Map"),U2(Sn,"MutableIterable"),a2(qu),P(W1,"Enum",o,o,[Ra]),a2(ju),P(e1,"Long",o,c7,[Ra]),U2(D1,"FunctionAdapter"),U1(fs,"Digit"),U1(_s,"Letter"),U2(L1,"Comparator"),U1(G7,"Unit"),P(p4,"AbstractCollection",o,o,[O1]),P(wn,"AbstractMutableCollection",o,p4,[O1,Sn]),P(c6,"IteratorImpl"),P(ps,"ListIteratorImpl",o,c6),P(A4,"AbstractMutableList",o,wn,[O1,Sn,t2]),U2(i3,"RandomAccess"),P(Ir,"SubList",o,A4,[i3]),P(W4,"AbstractMap",o,o,[o0]),P(qr,"AbstractMutableMap",o,W4,[o0]),P(Ln,"AbstractMutableSet",o,wn,[O1,Sn,Pn]),a2(Es),P(o2,"ArrayList",V,A4,[O1,Sn,t2,i3]),P(w4,"HashMap",y0,qr,[o0]),P(T3,"HashMapKeys",o,Ln,[O1,Sn,Pn]),P(gn,"HashMapValues",o,wn,[O1,Sn]),P(kn,"HashMapEntrySetBase",o,Ln,[O1,Sn,Pn]),P($7,"HashMapEntrySet",o,kn),P(Ha),P(F3,"HashMapKeysDefault",o,Ln),P(Ka),P(O3,"HashMapValuesDefault",o,wn),P(e3,"HashSet",jr,Ln,[O1,Sn,Pn]),a2(Us),P(Tn,"Itr"),P(Z7,"KeysItr",o,Tn),P(Q7,"ValuesItr",o,Tn),P($a,"EntriesItr",o,Tn),P(d6,"EntryRef",o,o,[M3]);function ad(n){var r;n:{var t;if(O(n,O1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,l;if(i!=null&&O(i,M3)?l=this.v6(i):l=!1,!l){r=!1;break n}}r=!0}return r}U2(Xs,"InternalMap"),P(_2,"InternalHashMap",J7,o,[Xs]),P(Ar,"LinkedHashMap",x0,w4,[o0]),U1(Hs,"EmptyHolder"),P(Fn,"LinkedHashSet",xr,e3,[O1,Sn,Pn]),U2(Yt,"Continuation"),P(gi,"InterceptedCoroutine",o,o,[Yt]),P(D3,"CoroutineImpl",o,gi,[Yt]),U1(Mt,"CompletedContinuation",o,o,[Yt]),P(t9,o,o,D3),P(u3,"Exception",Vs,Error),P(g4,"RuntimeException",Ys,u3),P(Pt,"UnsupportedOperationException",l3,g4),P(Mr,"IllegalArgumentException",$s,g4),P(St,"NoSuchElementException",e2,g4),P(Rt,"IndexOutOfBoundsException",rv,g4),P(w6,"IllegalStateException",tv,g4),P(Lt,"ConcurrentModificationException",a9,g4),P(Tt,"ArithmeticException",iv,g4),P(Ft,"NumberFormatException",lv,Mr),P(Ot,"Error",sv,Error),P(mi,"NoWhenBranchMatchedException",i9,g4),P(bi,"NullPointerException",l9,g4),P(yi,"ClassCastException",u9,g4),P(Sr,"KClassImpl"),P(Bi,"PrimitiveKClassImpl",o,Sr),U1(fv,"NothingKClassImpl",o,Sr),U2(Ja,"KProperty1"),P(Ya,"CharacterCodingException",_v,u3),P(V2,"StringBuilder",S2,o,[h7]),a2(ji),P(mn,"Regex"),P(o9,"RegexOption",o,W1),P(k6,"MatchGroup"),U2(z9,"MatchNamedGroupCollection",o,o,[O1]),P(Dt,o,o,p4,[z9]),P(x4,"AbstractList",o,p4,[t2]),P(xi,o,o,x4),P(p6),P(m6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(b6,"AbstractIterator"),P(Wt,"SubList",o,x4,[i3]),P(Ut,"IteratorImpl"),P(qv,"ListIteratorImpl",o,Ut),a2(z3),P(Si),P(Ri),a2(xv),P(y6,"AbstractSet",o,p4,[Pn]),P(Xt,o,o,y6),P(Ht,o,o,p4),a2(Li),a2(Sv),P(C2,"ArrayDeque",c9,A4),U1(Fi,"EmptyIterator"),U1(M4,"EmptyList",o,o,[t2,i3]),P(Nr,"IndexedValue"),P(m9,"IndexingIterable"),P(Oi,"IndexingIterator"),U2(Lv,"MapWithDefault",o,o,[o0]),U1(U4,"EmptyMap",o,o,[o0]),P(Ni,"IntIterator"),P(Di,"SequenceScope",o,o,o,[1]),P(W3,"SequenceBuilderIterator",W3,Di,[Yt],[1]),P(zi),P(Gi,"TransformingSequence",o,o,[G3]),P(Wi),P(Ui,"FilteringSequence",o,o,[G3]),U2(y9,"DropTakeSequence",o,o,[G3]),P(Xi),P(Jt,"DropSequence",o,o,[G3,y9]),U1(yn,"EmptySet",o,o,[Pn]),P(I9,o,o,b6),P(X4,"RingBuffer",o,x4,[i3]),Cw(E6,D3,o,[1]),U1(Hi,"ReverseOrderComparator",o,o,[L1]),U1(Ki,"NaturalOrderComparator",o,o,[L1]),P(B6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(Uv,"Key");function XI(n){}U2(ep,"ContinuationInterceptor"),U1(ee,"EmptyCoroutineContext"),P($i,"CoroutineSingletons",o,W1),P(Dr,"EnumEntriesList",o,x4,[t2,i3]),a2($v),P(f3,"IntProgression"),P(ln,"IntRange",o,f3),P(Ji,"IntProgressionIterator",o,Ni),a2(S9),U1(tf,"State"),P(r8,"LinesIterator"),P(t8),P(a8,"DelimitedRangesSequence",o,o,[G3]),P(D9,o,o,o,[G3]),P(se,"UnsafeLazyImpl"),U1(lf,"UNINITIALIZED_VALUE"),a2(sf),P(U3,"Failure"),P(e8,"NotImplementedError",e8,Ot),P(zr,"Pair"),P(k2,"Triple"),P(Zt,"BrickMarketplace",o,W1),P(h3,"MarketplaceQuote"),P(q6,"CostSuggestionActionType",o,W1),P(Gn,"CostSavingSuggestion"),P(j6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(X3,"MarketplaceCartBuilder"),P(A6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(x6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(Gr,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(H3,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(M6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(fe),U1(na,"MosaicConverterEngine"),P(l8,"MarketplaceCsvFormat",o,W1),U1(Wn,"MosaicExporter"),P(J3,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(Y3,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(P6,"GeminiModelFailover",o,o,o,[2]),U1(t5,"ImageRequestParser"),P(s8,"AvailabilityTier",o,W1),P(S1,"BrickColor"),P(w3,"PalettePreset",o,W1),P(Y1,"BrickPartType",o,W1),P(ce,"BuildStyle",o,W1),a2(l_),P(R6,"BackingSystem",o,W1),P(v8,"RarityPreference",o,W1),U1(Bn,"BrickCatalog"),a2(q_),P(e4,"SizePreset"),P(H4,"MosaicConfig",H4),P(K4,"PlacedPiece"),P(Kn,"TechnicPinConnection"),P(C8,"ValidationSeverity",o,W1),P(O6,"ValidationCategory",o,W1),P(S4,"ValidationIssue"),P(la,"ValidationReport"),P(Cn,"PartBomLine"),P(rr,"StepFocusRegion"),P(ua,"PlacedBefore",o,y6),P(In,"BuildStep"),P(sa,"PricingSummary"),P(tr,"MosaicResult"),P(I8,"PartCondition",o,W1),P(H2,"ByteSink",H2),U1(Ee,"Checksums"),P(fa,"Bits"),U1(j8,"Deflate"),U1(A8,"ZipArchive"),U1(O5,"PngEncoder"),P(z5,"EdgeMode",o,W1),P(W5,"ImageFit",o,W1),P(sn,"StudRect"),a2(eh),P($4,"EdgeBuffer",$4),P(oa,"SetStudStyle",o,W1),a2($5),P(z6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(J4,"BuildExtras",J4),U1(Be,"ImageSharpen"),P(k3,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(Ur,"sam$kotlin_Comparator$0",o,o,[L1,D1]),a2(p3),P(da,"BuildLevel",o,W1),a2(el),P(Ie,"BuilderNoteChoice",o,W1),P(ul,"Swap"),P(sl,"SwapRow"),P(vl,"KeepRow"),P(T8,"Sizes"),P(qe,"Family"),P(wa,"Option"),P(O8,"Item"),P(ga,"Ground"),P(Sh,"FNode"),P(D8,"WallNode"),P(U6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(X6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(Xr,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(Ae),U1(H6,"BuilderNotes"),P(xe,"SetShortageException",o,u3),P(hl,"SetPoolLine"),P(Gh,"SetContribution"),P(Wh,"SetBuildReport"),P(Uh,"SetFit"),P(cl,"StudPlan"),P(K6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(ir,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P($6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(Y4,"ExtrasEngine"),U1(H8,"ConstrainedSolver"),U1(wl,"FramePartShapes"),P($8,"Part3D"),P(Hh,"Label"),P(Kh,"Picture"),P($h,"Mesh"),P(J6,"DoubleList",J6),P(Kr,"IntList",Kr),U1(pa,"FrameRender3D"),U1(J8,"FrameScene"),P(An,"PdfPageWriter"),U1(Z8,"PdfFont"),P(V8,"PageBuilder"),P(ma,"PartPictures",ma),P(rc,"FrameLine"),P(lc,"StepGroup"),P(Z6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(Q6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(V6,"InstructionPdf"),U1(Pl,"MosaicRasterSize"),U1(Te,"BrickColorIds"),U1(Fe,"BrickColorQuery"),P(Ne,"MirrorMode",o,W1),P(q2,"MosaicEditSession"),P(tt,"PixelImage"),U1(at,"ImageTweaks"),P(O0,"FramePiece"),P(Ea,"KitLine"),P(m3,"Kit"),P(De),U1(D2,"MosaicFrame"),P(ze,"IndexedImage"),P(it,"Painter"),P(lt,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(ut,"MosaicRaster"),P(Dl,"PixelDesign"),P(Ba,"PixelDesignException",o,w6),P(Ul,"MiniJson"),P(vt,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(Ge),P(We),U1(or,"PixelDesignAi"),P(Ca,"Grid"),P(Ue,"Resolved"),P(Vr,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(ft,"PlateBacking"),P(ot,"ProExportKind",o,W1),U1(_t,"ExportText"),P(ht,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(y3,"LDrawModel"),U1($l,"StudioPackage"),U1(u7,"ProExports"),P($e,"RbColor"),a2(Tc),P(Je,"RbPart"),a2(Zl),P(hr,"RebrickableCatalog"),P(Nc,"ColorRow"),P(Dc,"PartRow"),a2(Vl),P(ct,"sam$kotlin_Comparator$0",o,o,[L1,D1]),P(dt,"RebrickableImporter",dt),U1(ru,"Csv"),P(cr,"StudPart"),U1(B3,"Rebrickable"),U1(Q4,"StudParts"),P(iu,"MiniJson"),P(Wc,"SetPartInfo"),P(Uc,"SetColorInfo"),P(Xc,"MosaicSetInfo"),a2(lu),P(Hc,"SetCatalog"),U1(Ye,"SetLibrary"),P(I3,"PoolKey"),P(wt,"sam$kotlin_Comparator$0",o,o,[L1,D1]),a2(v7),P(Ze,"PiecePool"),P(Kc,"SetSuggestion"),P(a6,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(Aa,"SetSuggester"),P(dr,"PickABrickRegion",o,W1),P(f7,"Bitmap"),U1(Ve,"Color"),P(wr,"WebConfig"),P(gt,"sam$kotlin_Comparator$0",o,o,[L1,D1]),U1(T1,"WebBridge"),a2(ou),P(A3,"Json");function h7(){}function Ra(){}function c7(){}function ed(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,l=n.length-1|0;if(i<=l)do{var u=i;if(i=i+1|0,s1(r,n[u]))return u}while(i<=l)}return-1}function ri(n){return n.length-1|0}function id(n){return new ln(0,ld(n))}function ld(n){return n.length-1|0}function ud(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,sd(n,S2(),r,t,a,e,i,l).toString()}function sd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)Yv(r,h,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function vd(n){return new ln(0,_d(n))}function d7(n){return hd(n,V())}function fd(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function hu(n){switch(n.length){case 0:return h0();case 1:return Q2(n[0]);default:return cd(n)}}function cu(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,dd(n,S2(),r,t,a,e,i,l).toString()}function du(n){switch(n.length){case 0:return Dn();case 1:return Xa(n[0]);default:return wd(n,V7(n.length))}}function wu(n){var r;switch(n.length){case 0:r=h0();break;case 1:r=Q2(n[0]);break;default:var t=n.slice();r=_6(t);break}return r}function od(n){switch(n.length){case 0:return Dn();case 1:return Xa(n[0]);default:return gu(n,V7(n.length))}}function _d(n){return n.length-1|0}function hd(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,e!=null&&r.f(e)}return r}function cd(n){for(var r=y1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function dd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)u!=null?r.e(u(h)):r.e(h.toString());else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function wd(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function gu(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function gd(n,r){return kd(n,r)>=0}function ku(n){var r;switch(n.length){case 0:throw i2("Array is empty.");case 1:r=n[0];break;default:throw B1("Array has more than one element.")}return r}function kd(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function pu(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function Z0(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,pd(n,S2(),r,t,a,e,i,l).toString()}function pd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=n.j();n:for(;f.k();){var _=f.l();if(s=s+1|0,s>1&&r.e(t),i<0||s<=i)Yv(r,_,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function a4(n){if(n.m())throw i2("List is empty.");return n.n(0)}function Vn(n){if(O(n,O1)){var r;switch(n.o()){case 0:r=Dn();break;case 1:var t;O(n,t2)?t=n.n(0):t=n.j().l(),r=Xa(t);break;default:r=ti(n,V7(n.o()));break}return r}return $k(ti(n,xr()))}function Mn(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw B1(u1(t))}if(r===0)return h0();if(O(n,O1)){if(r>=n.o())return r3(n);if(r===1)return Q2(p7(n))}var a=0,e=y1(r),i=n.j();n:for(;i.k();){var l=i.l();if(e.f(l),a=a+1|0,a===r)break n}return k9(e)}function q0(n,r){if(O(n,O1)){if(n.o()<=1)return r3(n);var t=Cr(n),a=qt(t)?t:d1();return Fw(a,r),_6(a)}var e=ai(n);return ws(e,r),e}function mu(n,r){return jd(n,r,r,!0)}function l6(n){return r3(Ad(n))}function $2(n,r){if(O(r,O1)){var t=y1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=oi(n);return en(a,r),a}}function w7(n){if(n.m())throw i2("List is empty.");return n.n(Or(n))}function La(n){return n.m()?null:n.n(0)}function bu(n){return new m7(n)}function n3(n){if(O(n,O1)){if(n.o()<=1)return r3(n);var r=Cr(n),t=qt(r)?r:d1();return Ow(t),_6(t)}var a=ai(n);return Kw(a),a}function md(n,r){var t=n.j();if(!t.k())throw e2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function bd(n,r){var t=n.j();if(!t.k())throw e2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)>0&&(a=e)}return a}function g7(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function yu(n){var r;if(O(n,O1)?r=n.o()<=1:r=!1,r)return r3(n);var t=ai(n);return Nw(t),t}function yd(n){return new m9(Sd(n))}function Ed(n){return q0(n,rp())}function k7(n){return oi(n)}function Ta(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function Bd(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw B1(u1(t))}if(r===0)return r3(n);var a;if(O(n,O1)){var e=n.o()-r|0;if(e<=0)return h0();if(e===1)return Q2(xd(n));if(a=y1(e),O(n,t2)){if(O(n,i3)){var i=r,l=n.o();if(i<l)do{var u=i;i=i+1|0,a.f(n.n(u))}while(i<l)}else for(var s=n.q(r);s.k();){var f=s.l();a.f(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.f(c):_=_+1|0}return k9(a)}function p7(n){if(O(n,t2))return a4(n);var r=n.j();if(!r.k())throw i2("Collection is empty.");return r.l()}function Cd(n){if(O(n,t2))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function B2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Id(n,r){var t=Xk(r);if(t.m())return r3(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.f(i)}return a}function r3(n){if(O(n,O1)){var r;switch(n.o()){case 0:r=h0();break;case 1:var t;O(n,t2)?t=n.n(0):t=n.j().l(),r=Q2(t);break;default:r=k7(n);break}return r}return k9(ai(n))}function qd(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function ti(n,r){for(var t=n.j();t.k();){var a=t.l();r.f(a)}return r}function ai(n){return O(n,O1)?k7(n):ti(n,V())}function jd(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,Yk(r,t);var e;if(O(n,i3)?e=O(n,t2):e=!1,e){var i=n.o(),l=(i/t|0)+((i%t|0)===0?0:1)|0,u=y1(l),s=0;n:for(;0<=s&&s<i;){var f=d2(r,i-s|0);if(f<r&&!a)break n;var _=y1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var d=n.n(c+s|0);_.f(d)}while(h<f);u.f(_),s=s+t|0}return u}for(var g=V(),k=Zk(n.j(),r,t,a,!1);k.k();){var p=k.l();g.f(p)}return g}function Ad(n){var r;return O(n,O1)?r=Ig(n):r=ti(n,xr()),r}function xd(n){if(O(n,t2))return w7(n);var r=n.j();if(!r.k())throw i2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function Md(n){if(O(n,t2))return Pd(n);var r=n.j();if(!r.k())throw i2("Collection is empty.");var t=r.l();if(r.k())throw B1("Collection has more than one element.");return t}function Pd(n){var r;switch(n.o()){case 0:throw i2("List is empty.");case 1:r=n.n(0);break;default:throw B1("List has more than one element.")}return r}function m7(n){this.s_1=n}v(m7).j=function(){return this.s_1.j()};function Sd(n){return function(){return n.j()}}function z4(n,r){return r<=-2147483648?Jv().t_1:L3(n,r-1|0)}function b7(n,r){return ie.u(n,r,-1)}function d2(n,r){return n>r?r:n}function m0(n,r){return n<r?r:n}function u6(n,r){return n<r?r:n}function s6(n,r,t){if(r>t)throw B1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function R1(n,r,t){if(r>t)throw B1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function bt(n,r,t){if(r>t)throw B1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function t3(n,r){return op(r>0,r),ie.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function Eu(n,r){return new Gi(n,r)}function Rd(n,r){return new Ui(n,!0,r)}function Ld(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw B1(u1(t))}var a;return r===0?a=n:O(n,y9)?a=n.y(r):a=new Jt(n,r),a}function Td(n){var r=n.j();if(!r.k())return h0();var t=r.l();if(!r.k())return Q2(t);var a=V();for(a.f(t);r.k();)a.f(r.l());return a}function Fd(n,r){return Od(new Gi(n,r))}function Bu(n){return new y7(n)}function Od(n){var r=Nd(n,Dd);return O(r,G3)?r:d1()}function Nd(n,r){return new Ui(n,!1,r)}function y7(n){this.z_1=n}v(y7).j=function(){return this.z_1.j()};function Dd(n){return n==null}function nn(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw B1(u1(t))}return k4(n,0,d2(r,n.length))}function zd(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw B1(u1(t))}return nn(n,m0(n.length-r|0,0))}function Gd(n){return C1(n)===1?W2(n,0):null}function HI(n){return n}function KI(n){return n}function Wd(n){var r=n&65535;return r}function x2(n,r){return n-r|0}function Ud(n,r){return x2(n.a1_1,r instanceof o4?r.a1_1:d1())}function Cu(n,r){return R7(n+r|0)}function Er(n,r){return n-r|0}function O2(n){return n}function J2(n){return String.fromCharCode(n)}function Xd(n,r){return r instanceof o4?n===r.a1_1:!1}function Hd(n){return n}function Iu(){E7=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var E7;function Kd(){return E7==null&&new Iu,E7}function o4(n){Kd(),this.a1_1=n}v(o4).l1=function(n){return x2(this.a1_1,n)},v(o4).d=function(n){return Ud(this,n)},v(o4).toString=function(){return J2(this.a1_1)},v(o4).equals=function(n){return Xd(this.a1_1,n)},v(o4).hashCode=function(){return Hd(this.a1_1)};function O1(){}function Pn(){}function t2(){}function M3(){}function o0(){}function Sn(){}function qu(){}var Fa;function $I(){return Fa}function W1(n,r){this.x1_1=n,this.y1_1=r}v(W1).z1=function(n){return f2(this.y1_1,n.y1_1)},v(W1).d=function(n){return this.z1(n instanceof W1?n:d1())},v(W1).equals=function(n){return this===n},v(W1).hashCode=function(){return cw(this)},v(W1).toString=function(){return this.x1_1};function Y2(n){var r=n==null?null:u1(n);return r??"null"}function ju(){B7=this,this.a2_1=new e1(0,-2147483648),this.b2_1=new e1(-1,2147483647),this.c2_1=8,this.d2_1=64}var B7;function $d(){return B7==null&&new ju,B7}function e1(n,r){$d(),c7.call(this),this.e2_1=n,this.f2_1=r}v(e1).g2=function(n){return S3(this,n)},v(e1).d=function(n){return this.g2(n instanceof e1?n:d1())},v(e1).toString=function(){return ii(this,10)},v(e1).equals=function(n){var r;return n instanceof e1?r=tn(this,n):r=!1,r},v(e1).hashCode=function(){return rw(this)},v(e1).valueOf=function(){return G4(this)};function Jd(n){var r;return n<0?r=-n:r=n,r}function D1(){}function Br(n){var r="BooleanArray",t=Yd(Array(n),!1);return t.$type$=r,t}function Yd(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function _4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function C7(){return v6(),Au}var Au;function I7(){return v6(),xu}var xu,Zd;function Oa(){return v6(),Mu}var Mu;function q7(){return v6(),Pu}var Pu;function Su(){return v6(),Ru}var Ru;function Qd(n){return v6(),I7()[0]=n,new e1(Oa()[q7()],Oa()[Su()])}function Q0(n){return v6(),(n|0)===n?X1(n):(I7()[0]=n,w(Oa()[Su()],31)+Oa()[q7()]|0)}var Lu;function v6(){Lu||(Lu=!0,Au=new ArrayBuffer(8),xu=new Float64Array(C7()),Zd=new Float32Array(C7()),Mu=new Int32Array(C7()),I7()[0]=-1,Pu=Oa()[0]!==0?1:0,Ru=1-q7()|0)}function P3(){return j0(),Tu}var Tu;function ei(){return j0(),Fu}var Fu;function Ou(){return j0(),Nu}var Nu;function Vd(){return j0(),Du}var Du;function a3(){return j0(),zu}var zu;function Gu(){return j0(),Wu}var Wu,nw;function S3(n,r){if(j0(),tn(n,r))return 0;var t=dn(n),a=dn(r);return t&&!a?-1:!t&&a?1:dn(f6(n,r))?-1:1}function rn(n){return j0(),n.e2_1}function G4(n){return j0(),n.f2_1*4294967296+tw(n)}function ii(n,r){if(j0(),o6(n))return"0";if(dn(n))if(tn(n,a3())){var t=C0(r),a=c4(n,t),e=rn(f6(N2(a,t),n)),i=ii(a,r);return i+e.toString(r)}else return"-"+ii(h4(n),r);for(var l=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,u=yt(Math.pow(r,l)),s=n,f="";;){var _=c4(s,u),h=rn(f6(s,N2(_,u))),c=h.toString(r);if(s=_,o6(s))return c+f;for(;c.length<l;)c="0"+c;f=c+f}}function tn(n,r){return j0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function rw(n){return j0(),n.e2_1^n.f2_1}function C0(n){return j0(),new e1(n,n<0?-1:0)}function dn(n){return j0(),n.f2_1<0}function f6(n,r){return j0(),Z2(n,h4(r))}function tw(n){return j0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function o6(n){return j0(),n.f2_1===0&&n.e2_1===0}function N2(n,r){if(j0(),o6(n))return P3();if(o6(r))return P3();if(tn(n,a3()))return Uu(r)?a3():P3();if(tn(r,a3()))return Uu(n)?a3():P3();if(dn(n)){var t;return dn(r)?t=N2(h4(n),h4(r)):t=h4(N2(h4(n),r)),t}else if(dn(r))return h4(N2(n,h4(r)));if(Xu(n,Gu())&&Xu(r,Gu()))return yt(G4(n)*G4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,l=n.e2_1&65535,u=r.f2_1>>>16|0,s=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,d=0,g=0;return g=g+w(l,_)|0,d=d+(g>>>16|0)|0,g=g&65535,d=d+w(i,_)|0,c=c+(d>>>16|0)|0,d=d&65535,d=d+w(l,f)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+w(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(l,s)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((w(a,_)+w(e,f)|0)+w(i,s)|0)+w(l,u)|0)|0,h=h&65535,new e1(d<<16|g,h<<16|c)}function h4(n){return j0(),Z2(aw(n),new e1(1,0))}function yt(n){if(j0(),h6(n))return P3();if(n<=-9223372036854776e3)return a3();if(n+1>=9223372036854776e3)return Vd();if(n<0)return h4(yt(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new e1(t,a)}function Z2(n,r){j0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,l=r.f2_1>>>16|0,u=r.f2_1&65535,s=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,d=0;return d=d+(i+f|0)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+(e+s|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+u|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+l|0)|0,_=_&65535,new e1(c<<16|d,_<<16|h)}function Uu(n){return j0(),(n.e2_1&1)===1}function Xu(n,r){return j0(),S3(n,r)<0}function aw(n){return j0(),new e1(~n.e2_1,~n.f2_1)}function c4(n,r){if(j0(),o6(r))throw nv("division by zero");if(o6(n))return P3();if(tn(n,a3())){if(tn(r,ei())||tn(r,Ou()))return a3();if(tn(r,a3()))return ei();var t=Na(n,1),a=ew(c4(t,r),1);if(tn(a,P3()))return dn(r)?ei():Ou();var e=f6(n,N2(r,a));return Z2(a,c4(e,r))}else if(tn(r,a3()))return P3();if(dn(n)){var i;return dn(r)?i=c4(h4(n),h4(r)):i=h4(c4(h4(n),r)),i}else if(dn(r))return h4(c4(n,h4(r)));for(var l=P3(),u=n;lw(u,r);){for(var s=G4(u)/G4(r),f=Math.max(1,Math.floor(s)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=yt(f),d=N2(c,r);dn(d)||iw(d,u);)f=f-h,c=yt(f),d=N2(c,r);o6(c)&&(c=ei()),l=Z2(l,c),u=f6(u,d)}return l}function Na(n,r){j0();var t=r&63;return t===0?n:t<32?new e1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new e1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function ew(n,r){j0();var t=r&63;return t===0?n:t<32?new e1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new e1(0,n.e2_1<<(t-32|0))}function iw(n,r){return j0(),S3(n,r)>0}function lw(n,r){return j0(),S3(n,r)>=0}function Hu(n,r){return j0(),f6(n,N2(c4(n,r),r))}function Et(n,r){return j0(),new e1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function uw(n,r){return j0(),new e1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function li(n){j0();var r;return n instanceof e1?r=n:r=yt(n),r}function sw(n){return j0(),It(n)&&n.$type$==="LongArray"}function vw(n){return j0(),n!=null?sw(n):!1}var Ku;function j0(){if(!Ku){Ku=!0,Tu=C0(0),Fu=C0(1),Nu=C0(-1),Du=new e1(-1,2147483647),zu=new e1(0,-2147483648),Wu=C0(16777216);var n=Array;nw=new Bi(n,"LongArray",vw)}}function W2(n,r){var t;return j7(n)?t=A1(n,r):t=n.b(r),t}function j7(n){return typeof n=="string"}function A1(n,r){return n.charCodeAt(r)}function C1(n){var r;return j7(n)?r=n.length:r=n.a(),r}function R3(n,r,t){var a;return j7(n)?a=k4(n,r,t):a=n.c(r,t),a}function fw(n){return ud(n,", ","[","]",o,o,_w)}function $u(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!es(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var l=e;if(e=e+1|0,!s1(t[l],a[l]))return!1}while(e<i);return!0}function ow(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=w(t,31)+q1(r[i])|0}while(a<e);return t}function _w(n){return u1(n)}function f2(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=Ju(n,r):r instanceof e1?a=Ju(n,G4(r)):a=Yu(n,r),t=a;break;case"string":case"boolean":case"bigint":t=Yu(n,r);break;default:t=hw(n,r);break}return t}function Ju(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function Yu(n,r){return n<r?-1:n>r?1:0}function hw(n,r){return n.d(r)}function cw(n){return A7(n)}function n0(n){return n=n===o?null:n,Object.create(n)}function JI(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function A7(n){if(!("kotlinHashCodeValue$"in n)){var r=Zu(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function Zu(){return Math.random()*4294967296|0}function u1(n){var r;return n==null?r="null":es(n)?r="[...]":typeof n.toString!="function"?r=dw(n):r=n.toString(),r}function dw(n){return Object.prototype.toString.call(n)}function s1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(L7(n)&&L7(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!It(n.$bound)||!It(r.$bound))return!1;var i=n.$bound,l=r.$bound;return $u(i,l)}return n===r}function q1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():A7(n);break;case"function":t=L7(n)?ww(n):A7(n);break;case"number":t=Q0(n);break;case"boolean":t=M2(n);break;case"string":t=w2(String(n));break;case"bigint":t=gw(n);break;case"symbol":t=kw(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function ww(n){var r=n.$flags;r=w(31,r)+q1(n.$id)|0;var t=w(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&It(e)){var i=e;r=w(31,r)+ow(i)|0}return r}function M2(n){return n?1231:1237}function w2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var l=n.charCodeAt(i);r=w(r,31)+l|0}while(i!==e);return r}function gw(n){var r=BigInt(32),t=BigInt(4294967295),a=Jd(n),e=0,i;n<0?i=-1:i=1;var l=i;n:for(;;){if(a==0)break n;var u=a&t,s=Number(u);e=w(31,e)+s|0,a=a>>r}return w(e,l)}function kw(n){var r=pw(n)?mw():bw(),t=r.get(n);if(t!==o)return t;var a=Zu();return r.set(n,a),a}function pw(n){return Symbol.keyFor(n)!=o}function mw(){return x7===o&&(x7=new Map),x7}function bw(){return M7===o&&(M7=new WeakMap),M7}var x7,M7;function YI(n){var r="Should be lowered";throw J0(u1(r))}function ZI(n){var r="Should be lowered";throw J0(u1(r))}function _0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function v(n){return n.prototype}function yw(n,r){var t;if(Qu(n)){var a;if(Qu(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function Qu(n){return n===o}function ui(n,r,t){P7(n,"message",yw(r,t)),P7(n,"cause",t),P7(n,"name",Object.getPrototypeOf(n).constructor.name)}function P7(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function Rn(){throw i9()}function Ew(){throw l9()}function d1(){throw u9()}function V0(n){var r;return n==null?Ew():r=n,r}function QI(){return ns()}function Vu(n,r,t,a,e,i){var l=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:l,defaultConstructor:t}}function P(n,r,t,a,e,i,l,u){var s="class";S7(s,n,r,t,a,e,i,l,u)}function S7(n,r,t,a,e,i,l,u,s){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=Vu(n,t,a,u,s,l);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var d=i[h];h=h+1|0,Object.assign(_,d.prototype),_[d.Symbol]=!0}n==="interface"&&(r.Symbol=ns())}function ns(){return"#__interface_"+Bw()}function Bw(){return Da===o&&(Da=0),Da=Da+1|0,Da}var Da;function U1(n,r,t,a,e,i,l,u){var s="object";S7(s,n,r,t,a,e,i,l,u)}function U2(n,r,t,a,e,i,l,u){var s="interface";S7(s,n,r,t,a,e,i,l,u)}function Cw(n,r,t,a){P(n,"Lambda",o,r,t,a,o,o)}function VI(n,r,t,a){P(n,"Coroutine",o,r,t,a,o,o)}function nq(n,r,t,a){P(n,"FunctionReference",o,r,t,a,o,o)}function a2(n,r,t,a){U1(n,"Companion",o,r,t,a,o,o)}function rs(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var l=n[0],u=new l.constructor(r);l.$type$!=null&&(u.$type$=l.$type$),r=0;var s=0,f=n.length-1|0;if(s<=f)do{var _=s;s=s+1|0;var h=n[_],c=0,d=h.length-1|0;if(c<=d)do{var g=c;c=c+1|0;var k=r;r=k+1|0,u[k]=h[g]}while(g!==d)}while(_!==f);return u}function d4(n){return n<<24>>24}function X1(n){var r;return n instanceof e1?r=rn(n):r=Iw(n),r}function Iw(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function qw(n){return n<<16>>16}function R7(n){var r=X1(n),t=qw(r);return Wd(t)}function L3(n,r){return new ln(n,r)}function jw(){return Ct(),ts}var ts;function Bt(){return Ct(),Vu("class",o,o,o,o,o)}function si(n,r,t,a,e,i){return Ct(),a.get=a,a.set=e,a.callableName=n,Aw(a,xw(r,e),t)}function Aw(n,r,t){Ct(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function xw(n,r){return Ct(),jw()[n][r==null?0:1]}function za(n,r,t,a,e,i){return Ct(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var as;function Ct(){if(!as){as=!0;var n=[Bt(),Bt()],r=[Bt(),Bt()];ts=[n,r,[Bt(),Bt()]]}}function es(n){return It(n)||_7(n)}function It(n){return Array.isArray(n)}function L7(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function O(n,r){return n[r.Symbol]===!0}function qt(n){var r;return It(n)?r=!n.$type$:r=!1,r}function Mw(n){var r;return typeof n=="number"?r=!0:r=n instanceof e1,r}function Ga(n){var r=typeof n;return r==="string"||r==="boolean"||Mw(n)||O(n,Ra)}function P2(n){return typeof n=="string"||O(n,h7)}function rq(){return Pw(),o}var o,is;function Pw(){is||(is=!0,o=void 0)}function Sw(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function Wa(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw B1(u1(t))}var a=n.length,e;if(r<16||a<16)e=s9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function T7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw B1(u1(t))}return Zg(n,r,null)}function Rw(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function F7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw B1(u1(t))}var a=n.length,e;if(r<16||a<16)e=s9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Lw(n){var r=void 0;n.sort(r)}function ls(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw B1(u1(t))}var a=n.length,e;if(r<16||a<16)e=s9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Tw(n,r){return $u(n,r)}function O7(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function _6(n){return new o2(n)}function Fw(n,r){n.length>1&&Cs(n,r)}function Ow(n){n.length>1&&Vw(n)}function jt(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function N7(n,r,t){for(var a=new Int32Array(t),e=0,i=0,l=0,u=0,s=n.length;u<s;){var f=A1(n,u);u=u+1|0;var _=r[O2(f)];if(i=i|(_&31)<<l,_<32){var h=e;e=h+1|0,a[h]=i,i=0,l=0}else l=l+5|0}return a}function Nw(n){var r=(n.o()/2|0)-1|0;if(r<0)return W;var t=Or(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function us(n){return ss(n)>=0}function ss(n){var r=O2(n),t=vs(os().l2_1,r),a=r-os().l2_1[t]|0;return a<10?a:-1}function vs(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function fs(){D7=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var D7;function os(){return D7==null&&new fs,D7}function Dw(n){return zw(n)!==0}function zw(n){var r=O2(n),t=vs(vi().m2_1,r),a=vi().m2_1[t],e=(a+vi().n2_1[t]|0)-1|0,i=vi().o2_1[t];if(r>e)return 0;var l=i&3;if(l===0){var u=2,s=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,s=s+(i>>u&127)|0,s>r)return 3;if(u=u+7|0,s=s+(i>>u&127)|0,s>r)return 0;u=u+7|0}while(f<=1);return 3}if(i<=7)return l;var h=r-a|0,c=i<=31?h%2|0:h;return i>>w(2,c)&3}function _s(){z7=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=C1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=A1(n,e);r[O2(i)]=e}while(t<=a);var l="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",u=N7(l,r,222),s=new Int32Array(u.length),f=0,_=u.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?s[h]=u[h]:s[h]=s[h-1|0]+u[h]|0}while(f<=_);this.m2_1=s;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=N7(c,r,222);var d="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=N7(d,r,222)}var z7;function vi(){return z7==null&&new _s,z7}function Gw(n){var r=O2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function L1(){}function Ua(n){for(var r=x0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),l=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,l)}return r}function h6(n){return n!==n}function Ww(n){var r;return n===0?r=0:r=1<<(31-_u(n)|0),r}function hs(n){return n===1/0||n===-1/0}function Uw(n){return Qd(n)}function Xw(n){return!hs(n)&&!h6(n)}function G7(){}v(G7).toString=function(){return"kotlin.Unit"};var W;function tq(){return W}function Cr(n){var r;return n.toArray!==void 0?r=n.toArray():r=ds(n),r}function G0(n){return n<0&&Mk(),n}function g2(n,r,t,a,e){F0.j2(a,e,n.length);var i=e-a|0;if(F0.j2(t,t+i|0,r.length),_7(r)&&_7(n)){var l=n.subarray(a,e);r.set(l,t)}else if(n!==r||t<=a){var u=0;if(u<i)do{var s=u;u=u+1|0,r[t+s|0]=n[a+s|0]}while(u<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function cs(n,r){return r}function ds(n){return Pk(n)}function Hw(n,r){return Array(r)}function Q2(n){var r=[n];return new o2(r)}function ws(n,r){ks(n,r)}function gs(n){return zk([n])}function j4(n){return n<0&&Lk(),n}function Xa(n){return Jk([n])}function aq(n){return n}function Kw(n){ks(n,Wv())}function ks(n,r){if(n.o()<=1)return W;var t=Cr(n);Cs(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function wn(){p4.call(this)}v(wn).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.f(a)&&(r=!0)}return r},v(wn).toJSON=function(){return this.toArray()},v(wn).s2=function(){};function c6(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}v(c6).k=function(){return this.t2_1<this.v2_1.o()},v(c6).l=function(){if(!this.k())throw e2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},v(c6).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw J0(u1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function ps(n,r){this.c3_1=n,c6.call(this,n),F0.d3(r,this.c3_1.o()),this.t2_1=r}function Ir(n,r,t){A4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,F0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}v(Ir).i3=function(n,r){F0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},v(Ir).n=function(n){return F0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},v(Ir).y2=function(n){F0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},v(Ir).k2=function(n,r){return F0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},v(Ir).o=function(){return this.h3_1},v(Ir).s2=function(){return this.f3_1.s2()};function A4(){wn.call(this),this.x2_1=0}v(A4).f=function(n){return this.s2(),this.i3(this.o(),n),!0},v(A4).j=function(){return new c6(this)},v(A4).r=function(n){return this.n1(n)>=0},v(A4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(A4).q=function(n){return new ps(this,n)},v(A4).o1=function(n,r){return new Ir(this,n,r)},v(A4).equals=function(n){return n===this?!0:n!=null&&O(n,t2)?F0.k3(this,n):!1},v(A4).hashCode=function(){return F0.l3(this)};function qr(){W4.call(this),this.o3_1=null,this.p3_1=null}v(qr).q3=function(){return new F3(this)},v(qr).r3=function(){return new O3(this)},v(qr).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},v(qr).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},v(qr).s2=function(){};function Ln(){wn.call(this)}v(Ln).equals=function(n){return n===this?!0:n!=null&&O(n,Pn)?Kt.v3(this,n):!1},v(Ln).hashCode=function(){return Kt.w3(this)};function ms(n){if(!(n>=0)){var r="capacity must be non-negative.";throw B1(u1(r))}return Array(n)}function fi(n,r,t){n.fill(null,r,t)}function bs(n,r){return T7(n,r)}function ys(n,r){n[r]=null}function Es(){W7=this;var n=this,r=y1(0);r.i_1=!0,n.x3_1=r}var W7;function Bs(){return W7==null&&new Es,W7}function $w(n){var r=[];return o2.call(n,r),n}function V(){return $w(n0(v(o2)))}function Jw(n,r){var t=[];if(o2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw B1(u1(a))}return r}function y1(n){return Jw(n,n0(v(o2)))}function Yw(n,r){var t=Cr(n);return o2.call(r,t),r}function oi(n){return Yw(n,n0(v(o2)))}function Zw(n,r){var t=n.o();return n.h_1.length=n.o()+r|0,t}function U7(n,r){return F0.j3(r,n.o()),r}function Qw(n,r){return F0.d3(r,n.o()),r}function o2(n){Bs(),A4.call(this),this.h_1=n,this.i_1=!1}v(o2).y3=function(){return this.s2(),this.i_1=!0,this.o()>0?this:Bs().x3_1},v(o2).o=function(){return this.h_1.length},v(o2).n=function(n){return this.h_1[U7(this,n)]},v(o2).k2=function(n,r){this.s2(),U7(this,n);var t=this.h_1[n];return this.h_1[n]=r,t},v(o2).f=function(n){return this.s2(),this.h_1.push(n),this.x2_1=this.x2_1+1|0,!0},v(o2).i3=function(n,r){this.s2(),this.h_1.splice(Qw(this,n),0,r),this.x2_1=this.x2_1+1|0},v(o2).p=function(n){if(this.s2(),n.m())return!1;for(var r=Zw(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=G0(i);this.h_1[r+l|0]=e}return this.x2_1=this.x2_1+1|0,!0},v(o2).y2=function(n){this.s2(),U7(this,n),this.x2_1=this.x2_1+1|0;var r;return n===Or(this)?r=this.h_1.pop():r=this.h_1.splice(n,1)[0],r},v(o2).z3=function(){this.s2();var n=this;n.h_1=[],this.x2_1=this.x2_1+1|0},v(o2).n1=function(n){return ed(this.h_1,n)},v(o2).toString=function(){return fw(this.h_1)},v(o2).a4=function(){return[].slice.call(this.h_1)},v(o2).toArray=function(){return this.a4()},v(o2).s2=function(){if(this.i_1)throw l3()};var _i;function Cs(n,r){if(Is()){var t=ng(r);n.sort(t)}else qs(n,0,ri(n),r)}function Vw(n){if(Is()){var r=rg;n.sort(r)}else qs(n,0,ri(n),Wv())}function Is(){var n=_i;if(n!=null)return n;_i=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=tg;r.sort(e);var i=1,l=r.length;if(i<l)do{var u=i;i=i+1|0;var s=r[u-1|0],f=r[u];if((s&3)===(f&3)&&s>=f)return!1}while(i<l);return _i=!0,!0}function qs(n,r,t,a){var e=n.length,i=Array(e),l=X7(n,i,r,t,a);if(l!==n){var u=r;if(u<=t)do{var s=u;u=u+1|0,n[s]=l[s]}while(s!==t)}}function X7(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,l=X7(n,r,t,i,e),u=X7(n,r,i+1|0,a,e),s=l===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var d=l[f],g=u[_];e.compare(d,g)<=0?(s[c]=d,f=f+1|0):(s[c]=g,_=_+1|0)}else f<=i?(s[c]=l[f],f=f+1|0):(s[c]=u[_],_=_+1|0)}while(c!==a);return s}function ng(n){return function(r,t){return n.compare(r,t)}}function rg(n,r){return f2(n,r)}function tg(n,r){return(n&3)-(r&3)|0}function H7(n,r){return qr.call(r),w4.call(r),r.f4_1=n,r}function js(n){return H7(J7(),n),n}function y0(){return js(n0(v(w4)))}function ag(n,r,t){return H7(Os(n,r),t),t}function As(n,r){return ag(n,1,r),r}function eg(n){return As(n,n0(v(w4)))}function xs(n,r){return H7(vg(n),r),r}function K7(n){return xs(n,n0(v(w4)))}v(w4).z3=function(){this.f4_1.z3()},v(w4).r1=function(n){return this.f4_1.h4(n)},v(w4).s1=function(n){return this.f4_1.s1(n)},v(w4).q3=function(){return new T3(this.f4_1)},v(w4).r3=function(){return new gn(this.f4_1)},v(w4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new $7(this.f4_1);this.g4_1=t,r=t}else r=n;return r},v(w4).t1=function(n){return this.f4_1.t1(n)},v(w4).r2=function(n,r){return this.f4_1.r2(n,r)},v(w4).o=function(){return this.f4_1.o()},v(w4).i4=function(n){return this.f4_1.i4(n)};function w4(){this.g4_1=null}function T3(n){Ln.call(this),this.j4_1=n}v(T3).o=function(){return this.j4_1.o()},v(T3).m=function(){return this.j4_1.o()===0},v(T3).r=function(n){return this.j4_1.h4(n)},v(T3).f=function(n){throw l3()},v(T3).p=function(n){throw l3()},v(T3).j=function(){return this.j4_1.k4()},v(T3).s2=function(){return this.j4_1.l4()};function gn(n){wn.call(this),this.m4_1=n}v(gn).o=function(){return this.m4_1.o()},v(gn).m=function(){return this.m4_1.o()===0},v(gn).n4=function(n){return this.m4_1.s1(n)},v(gn).r=function(n){return this.n4(n)},v(gn).o4=function(n){throw l3()},v(gn).f=function(n){return this.o4(n)},v(gn).p4=function(n){throw l3()},v(gn).p=function(n){return this.p4(n)},v(gn).j=function(){return this.m4_1.q4()},v(gn).s2=function(){return this.m4_1.l4()};function $7(n){kn.call(this,n)}v($7).j=function(){return this.s4_1.t4()};function kn(n){Ln.call(this),this.s4_1=n}v(kn).o=function(){return this.s4_1.o()},v(kn).m=function(){return this.s4_1.o()===0},v(kn).u4=function(n){return this.s4_1.w4(n)},v(kn).r=function(n){return n!=null&&O(n,M3)?this.u4(n!=null&&O(n,M3)?n:d1()):!1},v(kn).v4=function(n){throw l3()},v(kn).f=function(n){return this.v4(n!=null&&O(n,M3)?n:d1())},v(kn).p=function(n){throw l3()},v(kn).m1=function(n){return this.s4_1.x4(n)},v(kn).s2=function(){return this.s4_1.l4()};function Ha(n){this.y4_1=n}v(Ha).k=function(){return this.y4_1.k()},v(Ha).l=function(){return this.y4_1.l().p1()},v(Ha).w2=function(){return this.y4_1.w2()};function F3(n){Ln.call(this),this.z4_1=n}v(F3).a5=function(n){throw ki("Add is not supported on keys")},v(F3).f=function(n){return this.a5(n)},v(F3).h4=function(n){return this.z4_1.r1(n)},v(F3).r=function(n){return this.h4(n)},v(F3).j=function(){var n=this.z4_1.w1().j();return new Ha(n)},v(F3).o=function(){return this.z4_1.o()},v(F3).s2=function(){return this.z4_1.s2()};function Ka(n){this.b5_1=n}v(Ka).k=function(){return this.b5_1.k()},v(Ka).l=function(){return this.b5_1.l().q1()},v(Ka).w2=function(){return this.b5_1.w2()};function O3(n){wn.call(this),this.c5_1=n}v(O3).o4=function(n){throw ki("Add is not supported on values")},v(O3).f=function(n){return this.o4(n)},v(O3).n4=function(n){return this.c5_1.s1(n)},v(O3).r=function(n){return this.n4(n)},v(O3).j=function(){var n=this.c5_1.w1().j();return new Ka(n)},v(O3).o=function(){return this.c5_1.o()},v(O3).s2=function(){return this.c5_1.s2()};function hi(n,r){return Ln.call(r),e3.call(r),r.d5_1=n,r}function Ms(n){return hi(J7(),n),n}function jr(){return Ms(n0(v(e3)))}function ig(n,r){hi(Fs(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function Ps(n,r,t){return hi(Os(n,r),t),t}function lg(n,r){return Ps(n,1,r),r}function Ss(n){return lg(n,n0(v(e3)))}v(e3).f=function(n){return this.d5_1.r2(n,!0)==null},v(e3).r=function(n){return this.d5_1.h4(n)},v(e3).m=function(){return this.d5_1.o()===0},v(e3).j=function(){return this.d5_1.k4()},v(e3).o=function(){return this.d5_1.o()};function e3(){}function Rs(n,r){return Ww(w(m0(r,1),3))}function Ls(n,r){return _u(r)+1|0}function Ts(n){if(n.o5_1.l5_1!==n.q5_1)throw ev("The backing map has been modified after this entry was obtained.")}function ug(n){return ci(8,n),n}function J7(){return ug(n0(v(_2)))}function ci(n,r){return _2.call(r,ms(n),null,new Int32Array(n),new Int32Array(Rs(xt,n)),2,0),r}function Fs(n){return ci(n,n0(v(_2)))}function sg(n,r){return ci(n.o(),r),r.i4(n),r}function vg(n){return sg(n,n0(v(_2)))}function fg(n,r,t){if(ci(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw B1(u1(a))}return t}function Os(n,r){return fg(n,r,n0(v(_2)))}function At(n){return n.e5_1.length}function N3(n){return n.h5_1.length}function di(n){n.l5_1=n.l5_1+1|0}function Ns(n,r){og(n,r)?zs(n,!0):_g(n,n.j5_1+r|0)}function og(n,r){var t=At(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(At(n)/4|0)}function _g(n,r){if(r<0)throw Zs("too many elements");if(r>At(n)){var t=F0.r5(At(n),r);n.e5_1=bs(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:bs(e,t),n.g5_1=Wa(n.g5_1,t);var i=Rs(xt,t);i>N3(n)&&Gs(n,i)}}function Ds(n){var r=n.f5_1;if(r!=null)return r;var t=ms(At(n));return n.f5_1=t,t}function wi(n,r){return r==null?0:w(q1(r),-1640531527)>>>n.k5_1|0}function zs(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}fi(n.e5_1,a,n.j5_1),e==null||fi(e,a,n.j5_1),n.j5_1=a}function Gs(n,r){di(n),n.j5_1>n.m5_1&&zs(n,!1),n.h5_1=new Int32Array(r),n.k5_1=Ls(xt,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!hg(n,a))throw J0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function hg(n,r){for(var t=wi(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function Y7(n,r){for(var t=wi(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(s1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function cg(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&s1(V0(n.f5_1)[t],r))return t}return-1}function Ws(n,r){n.l4();n:for(;;)for(var t=wi(n,r),a=d2(w(n.i5_1,2),N3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=At(n)){Ns(n,1);continue n}var l=n.j5_1;n.j5_1=l+1|0;var u=l;return n.e5_1[u]=r,n.g5_1[u]=t,n.h5_1[t]=u+1|0,n.m5_1=n.m5_1+1|0,di(n),e>n.i5_1&&(n.i5_1=e),u}if(s1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){Gs(n,w(N3(n),2));continue n}var s=t;t=s-1|0,s===0&&(t=N3(n)-1|0)}}function dg(n,r){ys(n.e5_1,r);var t=n.f5_1;t==null||ys(t,r),wg(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,di(n)}function wg(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0);var l=n.h5_1[t];if(e=e+1|0,e>n.i5_1||l===0)return n.h5_1[a]=0,W;var u=wi(n,n.e5_1[l-1|0]);((u-t|0)&(N3(n)-1|0))>=e&&(n.h5_1[a]=l,n.g5_1[l-1|0]=a,a=t,e=0)}}function gg(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function kg(n,r){var t=Ws(n,r.p1()),a=Ds(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return s1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function pg(n,r){if(r.m())return!1;Ns(n,r.o());for(var t=r.j(),a=!1;t.k();)kg(n,t.l())&&(a=!0);return a}function Us(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var xt;function eq(){return xt}function Tn(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}v(Tn).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},v(Tn).k=function(){return this.x5_1<this.w5_1.j5_1},v(Tn).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw J0(u1(n))}this.w5_1.l4(),dg(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},v(Tn).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw a9()};function Z7(n){Tn.call(this,n)}v(Z7).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function Q7(n){Tn.call(this,n)}v(Q7).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=V0(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function $a(n){Tn.call(this,n)}v($a).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new d6(this.w5_1,this.y5_1);return this.a6(),t},v($a).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:q1(t),e=a??0,i=V0(this.w5_1.f5_1)[this.y5_1],l=i==null?null:q1(i),u=e^(l??0);return this.a6(),u},v($a).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw e2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];s1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=V0(this.w5_1.f5_1)[this.y5_1];s1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function d6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}v(d6).p1=function(){return Ts(this),this.o5_1.e5_1[this.p5_1]},v(d6).q1=function(){return Ts(this),V0(this.o5_1.f5_1)[this.p5_1]},v(d6).equals=function(n){var r,t;return n!=null&&O(n,M3)?t=s1(n.p1(),this.p1()):t=!1,t?r=s1(n.q1(),this.q1()):r=!1,r},v(d6).hashCode=function(){var n=this.p1(),r=n==null?null:q1(n),t=r??0,a=this.q1(),e=a==null?null:q1(a);return t^(e??0)},v(d6).toString=function(){return Y2(this.p1())+"="+Y2(this.q1())};function _2(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=Ls(xt,N3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}v(_2).o=function(){return this.m5_1},v(_2).u6=function(){this.l4(),this.n5_1=!0},v(_2).s1=function(n){return cg(this,n)>=0},v(_2).t1=function(n){var r=Y7(this,n);return r<0?null:V0(this.f5_1)[r]},v(_2).h4=function(n){return Y7(this,n)>=0},v(_2).r2=function(n,r){var t=Ws(this,n),a=Ds(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},v(_2).i4=function(n){this.l4(),pg(this,n.w1())},v(_2).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);fi(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||fi(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,di(this)},v(_2).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&O(n,o0)?t=gg(this,n):t=!1,r=t}return r},v(_2).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},v(_2).toString=function(){var n=Rr(2+w(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},v(_2).l4=function(){if(this.n5_1)throw l3()},v(_2).w4=function(n){var r=Y7(this,n.p1());return r<0?!1:s1(V0(this.f5_1)[r],n.q1())},v(_2).v6=function(n){return this.w4(O(n,M3)?n:d1())},v(_2).k4=function(){return new Z7(this)},v(_2).q4=function(){return new Q7(this)},v(_2).t4=function(){return new $a(this)};function Xs(){}function mg(n){return js(n),Ar.call(n),n}function x0(){return mg(n0(v(Ar)))}function bg(n,r){return As(n,r),Ar.call(r),r}function pn(n){return bg(n,n0(v(Ar)))}function yg(n,r){return xs(n,r),Ar.call(r),r}function Eg(n){return yg(n,n0(v(Ar)))}v(Ar).s2=function(){return this.f4_1.l4()};function Ar(){}function Bg(n){return Ms(n),Fn.call(n),n}function xr(){return Bg(n0(v(Fn)))}function Cg(n,r){return ig(n,r),Fn.call(r),r}function Ig(n){return Cg(n,n0(v(Fn)))}function qg(n,r,t){return Ps(n,r,t),Fn.call(t),t}function jg(n,r){return qg(n,1,r),r}function V7(n){return jg(n,n0(v(Fn)))}function Ag(n,r){return hi(n,r),Fn.call(r),r}function xg(n){return Ag(n,n0(v(Fn)))}function Hs(){n9=this;var n=this,r=Fs(0);r.u6(),n.c7_1=xg(r)}var n9;function Mg(){return n9==null&&new Hs,n9}v(Fn).y3=function(){return this.d5_1.u6(),this.o()>0?this:Mg().c7_1},v(Fn).s2=function(){return this.d5_1.l4()};function Fn(){}function i3(){}function D3(n){gi.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}v(D3).m7=function(){return V0(this.l7_1)},v(D3).n7=function(n){for(var r=this,t=uf(n)?null:n,a=Sp(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===C6())return W;t=i,a=null}catch(c){var l=c;t=null,a=l}e.q7();var u=V0(e.f7_1);if(u instanceof D3)r=u;else{if(a!=null){var s=a,f=ff(s);u.r7(f)}else{var _=t,h=_;u.r7(h)}return W}}},v(D3).r7=function(n){return this.n7(n)};function Mt(){}v(Mt).m7=function(){var n="This continuation is already complete";throw J0(u1(n))},v(Mt).n7=function(n){var r="This continuation is already complete";throw J0(u1(r))},v(Mt).r7=function(n){return this.n7(n)},v(Mt).toString=function(){return"This continuation is already complete"};var r9;function iq(){return r9}function gi(){this.p7_1=null}v(gi).q7=function(){var n=this.p7_1;n!=null&&n!==this&&V0(this.m7().s7(A9)).t7(n),this.p7_1=r9};function Pg(n,r,t){return new t9(t,n,r,t)}function lq(n,r,t){throw new e8("It is intrinsic method")}function t9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,D3.call(this,O(n,Yt)?n:d1())}v(t9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function Sg(n){return On(n),Pt.call(n),n}function l3(){var n=Sg(n0(v(Pt)));return _0(n,l3),n}function Rg(n,r){return Pr(n,r),Pt.call(r),r}function ki(n){var r=Rg(n,n0(v(Pt)));return _0(r,ki),r}function Pt(){_0(this,Pt)}function Ks(n){return On(n),Mr.call(n),n}function $s(){var n=Ks(n0(v(Mr)));return _0(n,$s),n}function Js(n,r){return Pr(n,r),Mr.call(r),r}function B1(n){var r=Js(n,n0(v(Mr)));return _0(r,B1),r}function Mr(){_0(this,Mr)}function On(n){return Qs(n),g4.call(n),n}function Ys(){var n=On(n0(v(g4)));return _0(n,Ys),n}function Pr(n,r){return pi(n,r),g4.call(r),r}function Zs(n){var r=Pr(n,n0(v(g4)));return _0(r,Zs),r}function g4(){_0(this,g4)}function Qs(n){return ui(n),u3.call(n),n}function Vs(){var n=Qs(n0(v(u3)));return _0(n,Vs),n}function pi(n,r){return ui(r,n),u3.call(r),r}function nv(n){var r=pi(n,n0(v(u3)));return _0(r,nv),r}function u3(){_0(this,u3)}function Lg(n){return On(n),St.call(n),n}function e2(){var n=Lg(n0(v(St)));return _0(n,e2),n}function Tg(n,r){return Pr(n,r),St.call(r),r}function i2(n){var r=Tg(n,n0(v(St)));return _0(r,i2),r}function St(){_0(this,St)}function Fg(n){return On(n),Rt.call(n),n}function rv(){var n=Fg(n0(v(Rt)));return _0(n,rv),n}function Og(n,r){return Pr(n,r),Rt.call(r),r}function Nn(n){var r=Og(n,n0(v(Rt)));return _0(r,Nn),r}function Rt(){_0(this,Rt)}function Ng(n){return On(n),w6.call(n),n}function tv(){var n=Ng(n0(v(w6)));return _0(n,tv),n}function av(n,r){return Pr(n,r),w6.call(r),r}function J0(n){var r=av(n,n0(v(w6)));return _0(r,J0),r}function w6(){_0(this,w6)}function Dg(n){return On(n),Lt.call(n),n}function a9(){var n=Dg(n0(v(Lt)));return _0(n,a9),n}function zg(n,r){return Pr(n,r),Lt.call(r),r}function ev(n){var r=zg(n,n0(v(Lt)));return _0(r,ev),r}function Lt(){_0(this,Lt)}function Gg(n){return On(n),Tt.call(n),n}function iv(){var n=Gg(n0(v(Tt)));return _0(n,iv),n}function Wg(n,r){return Pr(n,r),Tt.call(r),r}function e9(n){var r=Wg(n,n0(v(Tt)));return _0(r,e9),r}function Tt(){_0(this,Tt)}function Ug(n){return Ks(n),Ft.call(n),n}function lv(){var n=Ug(n0(v(Ft)));return _0(n,lv),n}function Xg(n,r){return Js(n,r),Ft.call(r),r}function uv(n){var r=Xg(n,n0(v(Ft)));return _0(r,uv),r}function Ft(){_0(this,Ft)}function Hg(n){return ui(n),Ot.call(n),n}function sv(){var n=Hg(n0(v(Ot)));return _0(n,sv),n}function Kg(n,r){return ui(r,n),Ot.call(r),r}function Ot(){_0(this,Ot)}function $g(n){return On(n),mi.call(n),n}function i9(){var n=$g(n0(v(mi)));return _0(n,i9),n}function mi(){_0(this,mi)}function Jg(n){return On(n),bi.call(n),n}function l9(){var n=Jg(n0(v(bi)));return _0(n,l9),n}function bi(){_0(this,bi)}function Yg(n){return On(n),yi.call(n),n}function u9(){var n=Yg(n0(v(yi)));return _0(n,u9),n}function yi(){_0(this,yi)}function s9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var l=e,u=e;e=u+1|0,i[l]=n[u]}return r}function Zg(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function Ei(n){return new se(n)}function T0(n){var r;if(h6(n))throw B1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=X1(Math.round(n)),r}function vv(n){return n<0?-n|0:n}function Qg(n){var r;if(h6(n))throw B1("Cannot round NaN value.");return n>G4(new e1(-1,2147483647))?r=new e1(-1,2147483647):n<G4(new e1(0,-2147483648))?r=new e1(0,-2147483648):r=li(Math.round(n)),r}function Bi(n,r,t){Sr.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}v(Bi).l8=function(){return this.i8_1},v(Bi).m8=function(){return this.j8_1};function Sr(){}v(Sr).equals=function(n){var r;return n instanceof fv?r=!1:n instanceof Sr?r=s1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},v(Sr).hashCode=function(){var n=this.m8(),r=n==null?null:w2(n);return r??0},v(Sr).toString=function(){return"class "+this.m8()};function fv(){}function Ja(){}function ov(n){n.lastIndex=0}function Vg(n){return Ya.call(n,null),n}function _v(){var n=Vg(n0(v(Ya)));return _0(n,_v),n}function Ya(n){pi(n,this),_0(this,Ya)}function nk(n,r){return hv(r),r}function Rr(n){return nk(n,n0(v(V2)))}function hv(n){return V2.call(n,""),n}function S2(){return hv(n0(v(V2)))}function V2(n){this.q6_1=n}v(V2).a=function(){return this.q6_1.length},v(V2).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(C1(r)-1|0))t=W2(r,n);else throw Nn("index: "+n+", length: "+this.a()+"}");return t},v(V2).c=function(n,r){return k4(this.q6_1,n,r)},v(V2).t6=function(n){return this.q6_1=this.q6_1+J2(n),this},v(V2).e=function(n){return this.q6_1=this.q6_1+Y2(n),this},v(V2).n8=function(n,r,t){return this.o8(n??"null",r,t)},v(V2).r6=function(n){return this.q6_1=this.q6_1+Y2(n),this},v(V2).p8=function(n){return this.q6_1=this.q6_1+n,this},v(V2).q8=function(n){return this.s6(n.toString())},v(V2).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},v(V2).toString=function(){return this.q6_1},v(V2).r8=function(){return this.q6_1="",this},v(V2).o8=function(n,r,t){var a=u1(n);return F0.s8(r,t,a.length),this.q6_1=this.q6_1+k4(a,r,t),this};function Ci(n){var r=J2(n).toUpperCase();return r.length>1?n:A1(r,0)}function rk(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:x2(n,128)<0?!1:us(n)||Dw(n)}function Ii(n){return Gw(n)}function cv(n){return 48<=n&&n<=57?!0:x2(n,128)<0?!1:us(n)}function tk(n,r){return ii(n,Za(r))}function Za(n){if(!(2<=n&&n<=36))throw B1("radix "+n+" was not in valid range 2..36");return n}function dv(n){var r=+n,t;return h6(r)&&!kv(n)||r===0&&n8(n)?t=null:t=r,t}function wv(n){var r=Y0(n),t;return r==null?Qi(n):t=r,t}function Nt(n){var r=+n;return(h6(r)&&!kv(n)||r===0&&n8(n))&&Qi(n),r}function g6(n,r){return n.toString(Za(r))}function qi(n,r){var t=Zi(n,r),a;return t==null?Qi(n):a=t,a}function gv(n){var r=dp(n),t;return r==null?Qi(n):t=r,t}function kv(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function v9(n,r){var t=x2(n,48)>=0&&x2(n,57)<=0?Er(n,48):x2(n,65)>=0&&x2(n,90)<=0?Er(n,65)+10|0:x2(n,97)>=0&&x2(n,122)<=0?Er(n,97)+10|0:x2(n,128)<0?-1:x2(n,65313)>=0&&x2(n,65338)<=0?Er(n,65313)+10|0:x2(n,65345)>=0&&x2(n,65370)<=0?Er(n,65345)+10|0:ss(n);return t>=r?-1:t}function ak(n,r,t){return mn.call(t,n,Xa(r)),t}function Lr(n,r){return ak(n,r,n0(v(mn)))}function ek(n,r){return mn.call(r,n,Dn()),r}function an(n){return ek(n,n0(v(mn)))}function ji(){f9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}v(ji).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},v(ji).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var f9;function Ai(){return f9==null&&new ji,f9}function ik(n){return function(r){return vk(r,n)}}function mn(n,r){Ai(),this.y8_1=n,this.z8_1=Vn(r),this.a9_1=new RegExp(n,sk(r,"gu")),this.b9_1=null,this.c9_1=null}v(mn).d9=function(n){ov(this.a9_1);var r=this.a9_1.exec(u1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===C1(n)},v(mn).e9=function(n){return ov(this.a9_1),this.a9_1.test(u1(n))},v(mn).f9=function(n,r){if(r<0||r>C1(n))throw Nn("Start index out of bounds: "+r+", input length: "+C1(n));return bv(this.a9_1,u1(n),r,this.a9_1)},v(mn).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},v(mn).h9=function(n,r){if(!o3(r,92)&&!o3(r,36)){var t=u1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,ik(r))},v(mn).i9=function(n,r){var t=this.g9(n);if(t==null)return u1(n);var a=0,e=C1(n),i=Rr(e);do{var l=V0(t);i.n8(n,a,l.j9().n9()),i.e(r(l)),a=l.j9().o9()+1|0,t=l.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},v(mn).toString=function(){return this.a9_1.toString()};var pv;function lk(){if(pv)return W;pv=!0,mv=new o9("IGNORE_CASE",0,"i"),uk=new o9("MULTILINE",1,"m")}var mv,uk;function o9(n,r,t){W1.call(this,n,r),this.r9_1=t}function k6(n){this.s9_1=n}v(k6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},v(k6).hashCode=function(){return w2(this.s9_1)},v(k6).equals=function(n){return this===n?!0:!(!(n instanceof k6)||this.s9_1!==n.s9_1)};function sk(n,r){return Z0(n,"",r,o,o,o,hk)}function bv(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=L3(e.index,n.lastIndex-1|0);return new p6(i,e,a,r)}function vk(n,r){for(var t=0,a=S2();t<r.length;){var e=t;t=e+1|0;var i=A1(r,e);if(i===92){if(t===r.length)throw B1("The Char to be escaped is missing");var l=t;t=l+1|0,a.t6(A1(r,l))}else if(i===36){if(t===r.length)throw B1("Capturing group index is missing");if(A1(r,t)===123){t=t+1|0;var u=fk(r,t);if(t===u)throw B1("Named capturing group reference should have a non-empty name");if(u===r.length||A1(r,u)!==125)throw B1("Named capturing group reference is missing trailing '}'");var s=k4(r,t,u),f=ok(n.t9(),s),_=f==null?null:f.s9_1;a.s6(_??""),t=u+1|0}else{var h=A1(r,t);if(!(48<=h&&h<=57))throw B1("Invalid capturing group reference");var c=n.t9(),d=_k(r,t,c.o()),g=wv(k4(r,t,d));if(g>=c.o())throw Nn("Group with index "+g+" does not exist");var k=c.n(g),p=k==null?null:k.s9_1;a.s6(p??""),t=d}}else a.t6(i)}return a.toString()}function fk(n,r){var t=r;n:for(;t<n.length;){if(A1(n,t)===125)break n;t=t+1|0}return t}function ok(n,r){var t=O(n,z9)?n:null,a;if(t==null)throw ki("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function _k(n,r,t){var a=r+1|0,e=Er(A1(n,r),48);n:for(;;){var i;if(a<n.length){var l=A1(n,a);i=48<=l?l<=57:!1}else i=!1;if(!i)break n;var u=w(e,10)+Er(A1(n,a),48)|0;if(0<=u&&u<t)e=u,a=a+1|0;else break n}return a}function hk(n){return n.r9_1}function ck(n){return function(r){return n.n(r)}}function dk(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function wk(n,r){if(r<_3(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function Dt(n,r){this.v9_1=n,this.w9_1=r,p4.call(this)}v(Dt).o=function(){return this.v9_1.length},v(Dt).j=function(){var n=bu(re(this));return Eu(n,ck(this)).j()},v(Dt).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new k6(r),t},v(Dt).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw B1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!dk(this.w9_1,a,n))throw B1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new k6(e!=null&&typeof e=="string"?e:d1()),i};function xi(n){this.ea_1=n,x4.call(this)}v(xi).o=function(){return this.ea_1.length},v(xi).n=function(n){var r=this.ea_1[n];return r??""};function p6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new Dt(r,this),this.z9_1=null}v(p6).j9=function(){return this.x9_1},v(p6).q1=function(){var n=this.ba_1[0];return V0(n)},v(p6).t9=function(){return this.y9_1},v(p6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new xi(this.ba_1)}return V0(this.z9_1)},v(p6).l=function(){return bv(this.ca_1,this.da_1,this.aa_1.m()?wk(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function Tr(){return lk(),mv}var gk;function k4(n,r,t){return Qa(),n.substring(r,t)}function Mi(n,r){return Qa(),n.substring(r)}function kk(n,r,t){if(t=t===o?!1:t,Qa(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var l=0;if(l<i)do{var u=l;l=l+1|0;var s=A1(n,u),f=A1(r,u);if(s!==f&&(s=Ci(s),f=Ci(f),s!==f)){var _=s,h=J2(_).toLowerCase();s=A1(h,0);var c=f,d=J2(c).toLowerCase();if(f=A1(d,0),s!==f)return x2(s,f)}}while(l<i);return a-e|0}else return f2(n,r)}function zt(n){return Qa(),yk(n,0,n.length,!1)}function m6(n){this.ga_1=n}v(m6).ha=function(n,r){return this.ga_1(n,r)},v(m6).compare=function(n,r){return this.ha(n,r)},v(m6).h2=function(){return this.ga_1},v(m6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(m6).hashCode=function(){return q1(this.h2())};function pk(n,r){return Qa(),kk(n,r,!0)}var yv;function Qa(){if(!yv){yv=!0;var n=pk;gk=new m6(n)}}function Gt(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ai().w8(r),a?"gui":"gu"),i=Ai().x8(t);return n.replace(e,i)}function s3(n,r,t){return t=t===o?!1:t,t?ne(n,0,r,0,r.length,t):n.startsWith(r,0)}function Va(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var l=A1(n,i),u=A1(r,i);if(!Yi(l,u,t))return!1}while(a<e);return!0}function mk(n,r,t,a){return a=a===o?!1:a,a?ne(n,t,r,0,r.length,a):n.startsWith(r,t)}function _9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ai().w8(J2(r)),a?"gui":"gu"),i=J2(t);return n.replace(e,i)}function bk(n,r,t){return t=t===o?!1:t,t?ne(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function ne(n,r,t,a,e,i){return i=i===o?!1:i,ue(n,r,t,a,e,i)}function h9(){return Pi(),Ev}var Ev;function yk(n,r,t,a){if(Pi(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw B1(u1(e))}for(var i=new Int8Array(w(t-r|0,3)),l=0,u=r;u<t;){var s=u;u=s+1|0;var f=A1(n,s),_=O2(f);if(_<128){var h=l;l=h+1|0,i[h]=d4(_)}else if(_<2048){var c=l;l=c+1|0,i[c]=d4(_>>6|192);var d=l;l=d+1|0,i[d]=d4(_&63|128)}else if(_<55296||_>=57344){var g=l;l=g+1|0,i[g]=d4(_>>12|224);var k=l;l=k+1|0,i[k]=d4(_>>6&63|128);var p=l;l=p+1|0,i[p]=d4(_&63|128)}else{var m=Ek(n,_,u,t,a);if(m<=0){var b=l;l=b+1|0,i[b]=h9()[0];var y=l;l=y+1|0,i[y]=h9()[1];var C=l;l=C+1|0,i[C]=h9()[2]}else{var B=l;l=B+1|0,i[B]=d4(m>>18|240);var I=l;l=I+1|0,i[I]=d4(m>>12&63|128);var q=l;l=q+1|0,i[q]=d4(m>>6&63|128);var A=l;l=A+1|0,i[A]=d4(m&63|128),u=u+1|0}}}return i.length===l?i:F7(i,l)}function Ek(n,r,t,a,e){if(Pi(),!(55296<=r&&r<=56319)||t>=a)return Bv(0,t,e);var i=A1(n,t),l=O2(i);return 56320<=l&&l<=57343?65536+((r&1023)<<10)|0|l&1023:Bv(0,t,e)}function Bv(n,r,t){if(Pi(),t)throw new Ya("Malformed sequence starting at "+(r-1|0));return-n|0}var Cv;function Pi(){Cv||(Cv=!0,Ev=new Int8Array([-17,-65,-67]))}function Bk(n){return function(r){return r===n?"(this Collection)":Y2(r)}}function p4(){}v(p4).r=function(n){var r;n:{var t;if(O(this,O1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=!0;break n}}r=!1}return r},v(p4).m1=function(n){var r;n:{var t;if(O(n,O1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},v(p4).m=function(){return this.o()===0},v(p4).toString=function(){return Z0(this,", ","[","]",o,o,Bk(this))},v(p4).toArray=function(){return ds(this)};function Iv(n){return n.ia_1=3,n.ka(),n.ia_1===1}function b6(){this.ia_1=0,this.ja_1=null}v(b6).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=Iv(this);break;default:throw B1("hasNext called when the iterator is in the FAILED state.")}return n},v(b6).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!Iv(this))throw e2();return this.ia_1=0,this.ja_1},v(b6).la=function(n){this.ja_1=n,this.ia_1=1},v(b6).ma=function(){this.ia_1=2};function Wt(n,r,t){x4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,F0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}v(Wt).n=function(n){return F0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},v(Wt).o=function(){return this.pa_1},v(Wt).o1=function(n,r){return F0.j2(n,r,this.pa_1),new Wt(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function Ut(n){this.ra_1=n,this.qa_1=0}v(Ut).k=function(){return this.qa_1<this.ra_1.o()},v(Ut).l=function(){if(!this.k())throw e2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function qv(n,r){this.ua_1=n,Ut.call(this,n),F0.d3(r,this.ua_1.o()),this.qa_1=r}function z3(){this.i2_1=2147483639}v(z3).j3=function(n,r){if(n<0||n>=r)throw Nn("index: "+n+", size: "+r)},v(z3).d3=function(n,r){if(n<0||n>r)throw Nn("index: "+n+", size: "+r)},v(z3).j2=function(n,r,t){if(n<0||r>t)throw Nn("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw B1("fromIndex: "+n+" > toIndex: "+r)},v(z3).s8=function(n,r,t){if(n<0||r>t)throw Nn("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw B1("startIndex: "+n+" > endIndex: "+r)},v(z3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},v(z3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=w(31,r),i=a==null?null:q1(a);r=e+(i??0)|0}return r},v(z3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!s1(e,i))return!1}return!0};var F0;function uq(){return F0}function x4(){p4.call(this)}v(x4).j=function(){return new Ut(this)},v(x4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(x4).q=function(n){return new qv(this,n)},v(x4).o1=function(n,r){return new Wt(this,n,r)},v(x4).equals=function(n){return n===this?!0:n!=null&&O(n,t2)?F0.k3(this,n):!1},v(x4).hashCode=function(){return F0.l3(this)};function Si(n){this.va_1=n}v(Si).k=function(){return this.va_1.k()},v(Si).l=function(){return this.va_1.l().p1()};function Ri(n){this.wa_1=n}v(Ri).k=function(){return this.wa_1.k()},v(Ri).l=function(){return this.wa_1.l().q1()};function Ck(n,r){return jv(n,r.p1())+"="+jv(n,r.q1())}function jv(n,r){return r===n?"(this Map)":Y2(r)}function Av(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(s1(i.p1(),r)){a=i;break n}}a=null}return a}function xv(){}var Mv;function sq(){return Mv}function Xt(n){this.xa_1=n,y6.call(this)}v(Xt).h4=function(n){return this.xa_1.r1(n)},v(Xt).r=function(n){return this.h4(n)},v(Xt).j=function(){var n=this.xa_1.w1().j();return new Si(n)},v(Xt).o=function(){return this.xa_1.o()};function Ik(n){return function(r){return Ck(n,r)}}function Ht(n){this.ya_1=n,p4.call(this)}v(Ht).n4=function(n){return this.ya_1.s1(n)},v(Ht).r=function(n){return this.n4(n)},v(Ht).j=function(){var n=this.ya_1.w1().j();return new Ri(n)},v(Ht).o=function(){return this.ya_1.o()};function W4(){this.s3_1=null,this.t3_1=null}v(W4).r1=function(n){return Av(this,n)!=null},v(W4).s1=function(n){var r=this.w1(),t;n:{var a;if(O(r,O1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(s1(i.q1(),n)){t=!0;break n}}t=!1}return t},v(W4).u3=function(n){if(!(n!=null&&O(n,M3)))return!1;var r=n.p1(),t=n.q1(),a=(O(this,o0)?this:d1()).t1(r);if(!s1(t,a))return!1;var e;return a==null?e=!(O(this,o0)?this:d1()).r1(r):e=!1,!e},v(W4).equals=function(n){if(n===this)return!0;if(!(n!=null&&O(n,o0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(O(r,O1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},v(W4).t1=function(n){var r=Av(this,n);return r==null?null:r.q1()},v(W4).hashCode=function(){return q1(this.w1())},v(W4).m=function(){return this.o()===0},v(W4).o=function(){return this.w1().o()},v(W4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new Xt(this)}return V0(this.s3_1)},v(W4).toString=function(){var n=this.w1();return Z0(n,", ","{","}",o,o,Ik(this))},v(W4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new Ht(this)}return V0(this.t3_1)};function Li(){}v(Li).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:q1(a);r=e+(i??0)|0}return r},v(Li).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var Kt;function vq(){return Kt}function y6(){p4.call(this)}v(y6).equals=function(n){return n===this?!0:n!=null&&O(n,Pn)?Kt.v3(this,n):!1},v(y6).hashCode=function(){return Kt.w3(this)};function qk(n){return A4.call(n),C2.call(n),n.bb_1=g9().db_1,n}function c9(){return qk(n0(v(C2)))}function Ti(n,r){if(r<0)throw J0("Deque is too big.");if(r<=n.bb_1.length)return W;if(n.bb_1===g9().db_1){var t=n,a=m0(r,10);return t.bb_1=Array(a),W}var e=F0.r5(n.bb_1.length,r);jk(n,e)}function jk(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;g2(a,t,0,e,i);var l=n.bb_1,u=n.bb_1.length-n.ab_1|0,s=n.ab_1;g2(l,t,u,0,s),n.ab_1=0,n.bb_1=t}function bn(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function Pv(n,r){return r===ri(n.bb_1)?0:r+1|0}function d9(n,r){return r===0?ri(n.bb_1):r-1|0}function Ak(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var l=e;if(e=e+1|0,!a.k())break n;n.bb_1[l]=a.l()}while(e<i);var u=0,s=n.ab_1;if(u<s)n:do{var f=u;if(u=u+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(u<s);n.cb_1=n.cb_1+t.o()|0}function xk(n,r,t){r<t?jt(n.bb_1,null,r,t):(jt(n.bb_1,null,r,n.bb_1.length),jt(n.bb_1,null,0,t))}function Fr(n){n.x2_1=n.x2_1+1|0}function Sv(){w9=this;var n=this;n.db_1=[],this.eb_1=10}var w9;function g9(){return w9==null&&new Sv,w9}v(C2).o=function(){return this.cb_1},v(C2).m=function(){return this.cb_1===0},v(C2).fb=function(n){Fr(this),Ti(this,this.cb_1+1|0),this.ab_1=d9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},v(C2).gb=function(n){Fr(this),Ti(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[bn(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},v(C2).hb=function(){if(this.m())throw i2("ArrayDeque is empty.");Fr(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=Pv(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},v(C2).ib=function(){if(this.m())throw i2("ArrayDeque is empty.");Fr(this);var n=Or(this),r=bn(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},v(C2).jb=function(){return this.m()?null:this.ib()},v(C2).f=function(n){return this.gb(n),!0},v(C2).i3=function(n,r){if(F0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),W;if(n===0)return this.fb(r),W;Fr(this),Ti(this,this.cb_1+1|0);var t=bn(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=d9(this,t),e=d9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,l=this.bb_1,u=this.ab_1,s=this.ab_1+1|0,f=a+1|0;g2(i,l,u,s,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,d=this.ab_1,g=this.bb_1.length;g2(_,h,c,d,g),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;g2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var b=this.cb_1,y=bn(this,this.ab_1+b|0);if(t<y){var C=this.bb_1,B=this.bb_1,I=t+1|0;g2(C,B,I,t,y)}else{var q=this.bb_1,A=this.bb_1;g2(q,A,1,0,y),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var j=this.bb_1,x=this.bb_1,M=t+1|0,S=this.bb_1.length-1|0;g2(j,x,M,t,S)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},v(C2).p=function(n){if(n.m())return!1;Fr(this),Ti(this,this.cb_1+n.o()|0);var r=this.cb_1,t=bn(this,this.ab_1+r|0);return Ak(this,t,n),!0},v(C2).n=function(n){F0.j3(n,this.cb_1);var r=bn(this,this.ab_1+n|0);return this.bb_1[r]},v(C2).k2=function(n,r){F0.j3(n,this.cb_1);var t=bn(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},v(C2).r=function(n){return this.n1(n)!==-1},v(C2).n1=function(n){var r=this.cb_1,t=bn(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,s1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var l=this.ab_1,u=this.bb_1.length;if(l<u)do{var s=l;if(l=l+1|0,s1(n,this.bb_1[s]))return s-this.ab_1|0}while(l<u);var f=0;if(f<t)do{var _=f;if(f=f+1|0,s1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},v(C2).y2=function(n){if(F0.j3(n,this.cb_1),n===Or(this))return this.ib();if(n===0)return this.hb();Fr(this);var r=bn(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,l=this.ab_1;g2(a,e,i,l,r)}else{var u=this.bb_1,s=this.bb_1;g2(u,s,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,d=this.bb_1.length-1|0;g2(f,_,h,c,d)}this.bb_1[this.ab_1]=null,this.ab_1=Pv(this,this.ab_1)}else{var g=Or(this),k=bn(this,this.ab_1+g|0);if(r<=k){var p=this.bb_1,m=this.bb_1,b=r+1|0,y=k+1|0;g2(p,m,r,b,y)}else{var C=this.bb_1,B=this.bb_1,I=r+1|0,q=this.bb_1.length;g2(C,B,r,I,q),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var A=this.bb_1,j=this.bb_1,x=k+1|0;g2(A,j,0,1,x)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},v(C2).z3=function(){if(!this.m()){Fr(this);var n=this.cb_1,r=bn(this,this.ab_1+n|0);xk(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},v(C2).kb=function(n){var r=n.length>=this.cb_1?n:Hw(n,this.cb_1),t=qt(r)?r:d1(),a=this.cb_1,e=bn(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,l=this.ab_1;g2(i,t,0,l,e)}else if(!this.m()){var u=this.bb_1,s=this.ab_1,f=this.bb_1.length;g2(u,t,0,s,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;g2(_,t,h,0,e)}var c=cs(this.cb_1,t);return qt(c)?c:d1()},v(C2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},v(C2).toArray=function(){return this.a4()};function C2(){g9(),this.ab_1=0,this.cb_1=0}function Or(n){return n.o()-1|0}function Mk(){throw e9("Index overflow has happened.")}function Pk(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function J1(n){return n.length>0?_6(n):h0()}function h0(){return Rv()}function Sk(n){var r;return n.length===0?r=V():r=new o2(n),r}function re(n){return L3(0,n.o()-1|0)}function Rk(n){return d7(n)}function Fi(){}v(Fi).k=function(){return!1},v(Fi).l=function(){throw e2()};var $t;function fq(){return $t}function k9(n){switch(n.o()){case 0:return h0();case 1:return Q2(n.n(0));default:return n}}function M4(){p9=this,this.lb_1=new e1(-1478467534,-1720727600)}v(M4).equals=function(n){var r;return n!=null&&O(n,t2)?r=n.m():r=!1,r},v(M4).hashCode=function(){return 1},v(M4).toString=function(){return"[]"},v(M4).o=function(){return 0},v(M4).m=function(){return!0},v(M4).mb=function(n){return!1},v(M4).r=function(n){return!1;var r},v(M4).n=function(n){throw Nn("Empty list doesn't contain element at index "+n+".")},v(M4).nb=function(n){return-1},v(M4).n1=function(n){return-1;var r},v(M4).j=function(){return $t},v(M4).q=function(n){if(n!==0)throw Nn("Index: "+n);return $t},v(M4).o1=function(n,r){if(n===0&&r===0)return this;throw Nn("fromIndex: "+n+", toIndex: "+r)};var p9;function Rv(){return p9==null&&new M4,p9}function Lk(){throw e9("Count overflow has happened.")}function Nr(n,r){this.ob_1=n,this.pb_1=r}v(Nr).qb=function(){return this.ob_1},v(Nr).rb=function(){return this.pb_1},v(Nr).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+Y2(this.pb_1)+")"},v(Nr).hashCode=function(){var n=this.ob_1;return n=w(n,31)+(this.pb_1==null?0:q1(this.pb_1))|0,n},v(Nr).equals=function(n){return this===n?!0:!(!(n instanceof Nr)||this.ob_1!==n.ob_1||!s1(this.pb_1,n.pb_1))};function P1(n,r){var t;return O(n,O1)?t=n.o():t=r,t}function m9(n){this.sb_1=n}v(m9).j=function(){return new Oi(this.sb_1())};function Oi(n){this.tb_1=n,this.ub_1=0}v(Oi).k=function(){return this.tb_1.k()},v(Oi).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new Nr(G0(n),this.tb_1.l())};function Tk(n,r){if(O(n,Lv))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw i2("Key "+Y2(r)+" is missing in the map.");t=a;break n}return t}function Lv(){}function Tv(n){if(O(n,O1)){var r;switch(n.o()){case 0:r=ae();break;case 1:var t;O(n,t2)?t=n.n(0):t=n.j().l(),r=gs(t);break;default:r=Ov(n,pn(n.o()));break}return r}return Fk(Ov(n,x0()))}function te(n){return n.length>0?Ok(n,pn(n.length)):ae()}function Fv(n,r){var t=Eg(n);return t.i4(r),t}function X2(n,r){return Tk(n,r)}function ae(){var n=Nk();return O(n,o0)?n:d1()}function Ov(n,r){return Dk(r,n),r}function Fk(n){var r;switch(n.o()){case 0:r=ae();break;case 1:r=n;break;default:r=n;break}return r}function Ok(n,r){return Nv(r,n),r}function U4(){b9=this,this.wb_1=new e1(-888910638,1920087921)}v(U4).equals=function(n){var r;return n!=null&&O(n,o0)?r=n.m():r=!1,r},v(U4).hashCode=function(){return 0},v(U4).toString=function(){return"{}"},v(U4).o=function(){return 0},v(U4).m=function(){return!0},v(U4).xb=function(n){return!1},v(U4).r1=function(n){return this.xb(n)},v(U4).yb=function(n){return null},v(U4).t1=function(n){return this.yb(n)},v(U4).w1=function(){return C9()},v(U4).u1=function(){return C9()},v(U4).v1=function(){return Rv()};var b9;function Nk(){return b9==null&&new U4,b9}function Dk(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function Nv(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),l=e.rb();n.r2(i,l)}}function zk(n){var r=eg(n.length);return Nv(r,n),r}function Gk(n,r){return Wk(n,r,!0)}function Wk(n,r,t){if(!O(n,i3))return Uk(O(n,Sn)?n:d1(),r,t);var a=0,e=0,i=Or(n);if(e<=i)n:do{var l=e;e=e+1|0;var u=n.n(l);if(r(u)===t)continue n;a!==l&&n.k2(a,u),a=a+1|0}while(l!==i);if(a<n.o()){var s=Or(n),f=a;if(f<=s)do{var _=s;s=s+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function Uk(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function en(n,r){if(O(r,O1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.f(e)&&(t=!0)}return t}function Xk(n){var r;return O(n,O1)?r=n:r=r3(n),r}function Ni(){}v(Ni).l=function(){return this.bc()};function G3(){}function Di(){}function Hk(n){var r=new W3;return r.gc_1=Pg(n,r,r),r}function Kk(n){if(n.k())return n.l();throw e2()}function Dv(n){switch(n.dc_1){case 4:return e2();case 5:return J0("Iterator has failed.");default:return J0("Unexpected state of the iterator: "+n.dc_1)}}function W3(){Di.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}v(W3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(V0(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw Dv(this)}this.dc_1=5;var n=V0(this.gc_1);this.gc_1=null;var r=W;n.r7(r)}},v(W3).l=function(){switch(this.dc_1){case 0:case 1:return Kk(this);case 2:return this.dc_1=1,V0(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw Dv(this)}},v(W3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,C6()},v(W3).hc=function(n){Rp(n),this.dc_1=4},v(W3).r7=function(n){return this.hc(n)},v(W3).m7=function(){return ip()};function zi(n){this.jc_1=n,this.ic_1=n.kc_1.j()}v(zi).l=function(){return this.jc_1.lc_1(this.ic_1.l())},v(zi).k=function(){return this.ic_1.k()};function Gi(n,r){this.kc_1=n,this.lc_1=r}v(Gi).j=function(){return new zi(this)};function zv(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,W}n.nc_1=0}function Wi(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}v(Wi).l=function(){if(this.nc_1===-1&&zv(this),this.nc_1===0)throw e2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},v(Wi).k=function(){return this.nc_1===-1&&zv(this),this.nc_1===1};function Ui(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}v(Ui).j=function(){return new Wi(this)};function y9(){}function Gv(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function Xi(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}v(Xi).l=function(){return Gv(this),this.tc_1.l()},v(Xi).k=function(){return Gv(this),this.tc_1.k()};function Jt(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw B1(u1(t))}}v(Jt).y=function(n){var r=this.wc_1+n|0;return r<0?new Jt(this,n):new Jt(this.vc_1,r)},v(Jt).j=function(){return new Xi(this)};function Dn(){return C9()}function E9(n){return od(n)}function yn(){B9=this,this.xc_1=new e1(1993859828,793161749)}v(yn).equals=function(n){var r;return n!=null&&O(n,Pn)?r=n.m():r=!1,r},v(yn).hashCode=function(){return 0},v(yn).toString=function(){return"[]"},v(yn).o=function(){return 0},v(yn).m=function(){return!0},v(yn).mb=function(n){return!1},v(yn).r=function(n){return!1;var r},v(yn).yc=function(n){return n.m()},v(yn).m1=function(n){return this.yc(n)},v(yn).j=function(){return $t};var B9;function C9(){return B9==null&&new yn,B9}function $k(n){switch(n.o()){case 0:return Dn();case 1:return Xa(n.j().l());default:return n}}function Jk(n){return gu(n,Ss(n.length))}function Yk(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw B1(u1(t))}}function Zk(n,r,t,a,e){return n.k()?Hk(np(r,t,n,e,a,null)):$t}function Qk(n,r){var t=Array(n);return X4.call(r,t,0),r}function Vk(n){return Qk(n,n0(v(X4)))}function I9(n){this.dd_1=n,b6.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}v(I9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function X4(n,r){if(x4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw B1(u1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw B1(u1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}v(X4).o=function(){return this.hd_1},v(X4).n=function(n){F0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},v(X4).id=function(){return this.hd_1===this.fd_1},v(X4).j=function(){return new I9(this)},v(X4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=T7(n,t)}else r=qt(n)?n:d1();for(var a=r,e=this.hd_1,i=0,l=this.gd_1;i<e&&l<this.fd_1;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;for(l=0;i<e;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;var u=cs(e,a);return qt(u)?u:d1()},v(X4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},v(X4).toArray=function(){return this.a4()},v(X4).jd=function(n){var r=d2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=T7(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new X4(i,this.hd_1)},v(X4).kd=function(n){if(this.id())throw J0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},v(X4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw B1(u1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw B1(u1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(jt(this.ed_1,null,a,this.fd_1),jt(this.ed_1,null,0,e)):jt(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function E6(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,D3.call(this,i)}v(E6).he=function(n,r){var t=this.ie(n,r);return t.i7_1=W,t.j7_1=null,t.o7()},v(E6).f8=function(n,r){return this.he(n instanceof Di?n:d1(),r)},v(E6).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=d2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=y1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=Vk(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:oi(this.fe_1),this),n===C6())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:oi(this.fe_1),this),n===C6())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===C6())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.f(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===C6())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=y1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===C6())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return W;case 21:throw this.j7_1}}catch(u){var l=u;if(this.h7_1===21)throw l;this.g7_1=this.h7_1,this.j7_1=l}while(!0)},v(E6).ie=function(n,r){var t=new E6(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function np(n,r,t,a,e,i){var l=new E6(n,r,t,a,e,i);return za(function(u,s){return l.he(u,s)},1)}function v3(n){if(!(n.length>0)){var r="Failed requirement.";throw B1(u1(r))}var t=ap(n);return new B6(t)}function u0(n,r){return n==null?r==null?0:-1:r==null?1:f2(n!=null&&Ga(n)?n:d1(),r)}function rp(){var n=q9;return O(n,L1)?n:d1()}function tp(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var l=i(n),u=i(r),s=u0(l,u);if(s!==0)return s}return 0}function Hi(){}v(Hi).je=function(n,r){return f2(r,n)},v(Hi).compare=function(n,r){var t=n!=null&&Ga(n)?n:d1();return this.je(t,r!=null&&Ga(r)?r:d1())};var q9;function oq(){return q9}function Ki(){}v(Ki).je=function(n,r){return f2(n,r)},v(Ki).compare=function(n,r){var t=n!=null&&Ga(n)?n:d1();return this.je(t,r!=null&&Ga(r)?r:d1())};var j9;function _q(){return j9}function Wv(){var n=j9;return O(n,L1)?n:d1()}function B6(n){this.ke_1=n}v(B6).ha=function(n,r){return this.ke_1(n,r)},v(B6).compare=function(n,r){return this.ha(n,r)},v(B6).h2=function(){return this.ke_1},v(B6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(B6).hashCode=function(){return q1(this.h2())};function ap(n){return function(r,t){return tp(r,t,n)}}function Yt(){}function Uv(){}var A9;function hq(){return A9}function ep(){}function ee(){x9=this,this.le_1=new e1(0,0)}v(ee).s7=function(n){return null},v(ee).hashCode=function(){return 0},v(ee).toString=function(){return"EmptyCoroutineContext"};var x9;function ip(){return x9==null&&new ee,x9}function C6(){return vp()}var Xv;function lp(){if(Xv)return W;Xv=!0,Hv=new $i("COROUTINE_SUSPENDED",0),up=new $i("UNDECIDED",1),sp=new $i("RESUMED",2)}var Hv,up,sp;function $i(n,r){W1.call(this,n,r)}function vp(){return lp(),Hv}function Dr(n){x4.call(this),this.me_1=n}v(Dr).o=function(){return this.me_1.length},v(Dr).n=function(n){return F0.j3(n,this.me_1.length),this.me_1[n]},v(Dr).ne=function(n){if(n===null)return!1;var r=pu(this.me_1,n.y1_1);return r===n},v(Dr).r=function(n){return n instanceof W1?this.ne(n instanceof W1?n:d1()):!1},v(Dr).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=pu(this.me_1,r);return t===n?r:-1},v(Dr).n1=function(n){return n instanceof W1?this.oe(n instanceof W1?n:d1()):-1};function m4(n){return new Dr(n)}function fp(n,r,t){var a;if(t>0)a=n>=r?r:r-Kv(r,n,t)|0;else if(t<0)a=n<=r?r:r+Kv(n,r,-t|0)|0;else throw B1("Step is zero.");return a}function Kv(n,r,t){return M9(M9(n,t)-M9(r,t)|0,t)}function M9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function $v(){P9=this,this.t_1=new ln(1,0)}var P9;function Jv(){return P9==null&&new $v,P9}function ln(n,r){Jv(),f3.call(this,n,r,1)}v(ln).n9=function(){return this.v_1},v(ln).o9=function(){return this.w_1},v(ln).m=function(){return this.v_1>this.w_1},v(ln).equals=function(n){var r;return n instanceof ln?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},v(ln).hashCode=function(){return this.m()?-1:w(31,this.v_1)+this.w_1|0},v(ln).toString=function(){return""+this.v_1+".."+this.w_1};function Ji(n,r,t){Ni.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}v(Ji).k=function(){return this.re_1},v(Ji).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw e2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function S9(){}v(S9).u=function(n,r,t){return new f3(n,r,t)};var ie;function cq(){return ie}function f3(n,r,t){if(t===0)throw B1("Step must be non-zero.");if(t===-2147483648)throw B1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=fp(n,r,t),this.x_1=t}v(f3).j=function(){return new Ji(this.v_1,this.w_1,this.x_1)},v(f3).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},v(f3).equals=function(n){var r;return n instanceof f3?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},v(f3).hashCode=function(){return this.m()?-1:w(31,w(31,this.v_1)+this.w_1|0)+this.x_1|0},v(f3).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function op(n,r){if(!n)throw B1("Step must be positive, was: "+u1(r)+".")}function Yv(n,r,t){t!=null?n.e(t(r)):r==null||P2(r)?n.e(r):r instanceof o4?n.t6(r.a1_1):n.e(u1(r))}function _p(n,r){var t=cp(n,r),a;if(t==null)throw B1("Char "+J2(n)+" is not a digit in the given radix="+r);return a=t,a}function hp(n){return 55296<=n?n<=57343:!1}function Yi(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=Ci(n),e=Ci(r),i;if(a===e)i=!0;else{var l=J2(a).toLowerCase(),u=A1(l,0),s=J2(e).toLowerCase();i=u===A1(s,0)}return i}function cp(n,r){Za(r);var t=v9(n,r),a;return t>=0?a=t:a=null,a}function Y0(n){return Zi(n,10)}function Zi(n,r){Za(r);var t=n.length;if(t===0)return null;var a,e,i,l=A1(n,0);if(x2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=-2147483648;else if(l===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var u=-59652323,s=u,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=v9(A1(n,h),r);if(c<0)return null;if(f<s)if(s===u){if(s=i/r|0,f<s)return null}else return null;if(f=w(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function Qi(n){throw uv("Invalid number format: '"+n+"'")}function dp(n){return wp(n,10)}function wp(n,r){Za(r);var t=n.length;if(t===0)return null;var a,e,i,l=A1(n,0);if(x2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=new e1(0,-2147483648);else if(l===43)e=!1,i=new e1(1,-2147483648);else return null}else a=0,e=!1,i=new e1(1,-2147483648);var u=new e1(1,-2147483648),s=c4(u,C0(36)),f=s,_=new e1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var d=v9(A1(n,c),r);if(d<0)return null;if(S3(_,f)<0)if(tn(f,s)){var g=i;if(f=c4(g,C0(r)),S3(_,f)<0)return null}else return null;var k=_;_=N2(k,C0(r));var p=_,m=i,b=Z2(m,C0(d));if(S3(p,b)<0)return null;var y=_;_=f6(y,C0(d))}while(h<t);return e?_:h4(_)}function o3(n,r,t){return t=t===o?!1:t,le(n,r,o,t)>=0}function H0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=Vi(n,r,o,t)>=0:a=O9(n,r,0,C1(n),t)>=0,a}function zn(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return Vv(n,J2(r[0]),t,a);for(var e=Bu(bp(n,r,o,t,a)),i=y1(P1(e,10)),l=e.j();l.k();){var u=l.l(),s=nf(n,u);i.f(s)}return i}function le(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=_4([r]);e=rf(n,l,t,a)}else{var u=J2(r);e=n.indexOf(u,t)}return e}function Zv(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=_4([r]);e=yp(n,l,t,a)}else{var u=J2(r);e=n.lastIndexOf(u,t)}return e}function R9(n,r,t){t=t===o?n:t;var a=Zv(n,r);return a===-1?t:k4(n,a+1|0,n.length)}function En(n,r,t){return t=t===o?32:t,u1(Ep(P2(n)?n:d1(),r,t))}function L9(n,r){return Cp(n,r)?Mi(n,C1(r)):n}function T9(n,r){var t=P2(n)?n:d1(),a=0,e=C1(t)-1|0,i=!1;n:for(;a<=e;){var l=i?e:a,u=W2(t,l),s=gd(r,u);if(!i)s?a=a+1|0:i=!0;else if(s)e=e-1|0;else break n}var f=R3(t,a,e+1|0);return u1(f)}function F9(n){return new D9(n)}function Qv(n,r){return Ip(n,r)?k4(n,0,n.length-C1(r)|0):n}function gp(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(C1(e)>0)return Vv(n,e,t,a)}for(var i=Bu(qp(n,r,o,t,a)),l=y1(P1(i,10)),u=i.j();u.k();){var s=u.l(),f=nf(n,s);l.f(f)}return l}function kp(n,r,t){t=t===o?n:t;var a=le(n,r);return a===-1?t:k4(n,0,a)}function pp(n,r,t){return t=t===o?32:t,u1(jp(P2(n)?n:d1(),r,t))}function mp(n,r,t){t=t===o?n:t;var a=le(n,r);return a===-1?t:k4(n,a+1|0,n.length)}function Vi(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=O9(n,r,t,C1(n),a):e=n.indexOf(r,t),e}function O9(n,r,t,a,e,i){i=i===o?!1:i;var l=i?b7(d2(t,_3(n)),m0(a,0)):L3(m0(t,0),d2(a,C1(n))),u;if(typeof n=="string"?u=typeof r=="string":u=!1,u){var s=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;if(s=s+_|0,ne(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=l.v_1,d=l.w_1,g=l.x_1;if(g>0&&c<=d||g<0&&d<=c)do{var k=c;if(c=c+g|0,ue(r,0,n,k,C1(r),e))return k}while(k!==d)}return-1}function b4(n){var r=0,t=C1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=W2(n,e),l=Ii(i);if(!a)l?r=r+1|0:a=!0;else if(l)t=t-1|0;else break n}return R3(n,r,t+1|0)}function Vv(n,r,t,a){N9(a);var e=0,i=Vi(n,r,e,t);if(i===-1||a===1)return Q2(u1(n));var l=a>0,u=y1(l?d2(a,10):10);n:do{var s=e,f=i,_=u1(R3(n,s,f));if(u.f(_),e=i+r.length|0,l&&u.o()===(a-1|0))break n;i=Vi(n,r,e,t)}while(i!==-1);var h=e,c=C1(n),d=u1(R3(n,h,c));return u.f(d),u}function bp(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,N9(e),new a8(n,t,e,Mp(r,a))}function nf(n,r){return u1(R3(n,r.n9(),r.o9()+1|0))}function rf(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=ku(r),l=J2(i);return n.indexOf(l,t)}var u=m0(t,0),s=_3(n);if(u<=s)do{var f=u;u=u+1|0;var _=W2(n,f),h;n:{for(var c=0,d=r.length;c<d;){var g=r[c];if(c=c+1|0,Yi(g,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==s);return-1}function _3(n){return C1(n)-1|0}function yp(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=ku(r),l=J2(i);return n.lastIndexOf(l,t)}var u=d2(t,_3(n));if(0<=u)do{var s=u;u=u+-1|0;var f=W2(n,s),_;n:{for(var h=0,c=r.length;h<c;){var d=r[h];if(h=h+1|0,Yi(d,f,a)){_=!0;break n}}_=!1}if(_)return s}while(0<=u);return-1}function n8(n){var r;n:{for(var t=0;t<C1(n);){var a=W2(n,t);if(t=t+1|0,!Ii(a)){r=!1;break n}}r=!0}return r}function Ep(n,r,t){if(t=t===o?32:t,r<0)throw B1("Desired length "+r+" is less than zero.");if(r<=C1(n))return R3(n,0,C1(n));var a=Rr(r),e=1,i=r-C1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a.e(n),a}function Bp(n){var r;n:{var t=C1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=W2(n,a);if(!Ii(e)){r=R3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function Cp(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?s3(n,r):ue(n,0,r,0,C1(r),t)}function tf(){this.te_1=0,this.ue_1=1,this.ve_1=2}var af;function dq(){return af}function r8(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}v(r8).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=C1(this.we_1),t=this.ye_1,a=C1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=W2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<C1(this.we_1)&&W2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},v(r8).l=function(){if(!this.k())throw e2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return u1(R3(t,r,n))};function Ip(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?bk(n,r):ue(n,C1(n)-C1(r)|0,r,0,C1(r),t)}function qp(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,N9(e);var i=_6(r);return new a8(n,t,e,Pp(i,a))}function jp(n,r,t){if(t=t===o?32:t,r<0)throw B1("Desired length "+r+" is less than zero.");if(r<=C1(n))return R3(n,0,C1(n));var a=Rr(r);a.e(n);var e=1,i=r-C1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a}function ue(n,r,t,a,e,i){if(a<0||r<0||r>(C1(n)-e|0)||a>(C1(t)-e|0))return!1;var l=0;if(l<e)do{var u=l;if(l=l+1|0,!Yi(W2(n,r+u|0),W2(t,a+u|0),i))return!1}while(l<e);return!0}function N9(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw B1(u1(r))}return W}function ef(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>C1(n.gf_1.hf_1),r)n.ef_1=L3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=L3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=z4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function t8(n){this.gf_1=n,this.bf_1=-1,this.cf_1=R1(n.if_1,0,C1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}v(t8).l=function(){if(this.bf_1===-1&&ef(this),this.bf_1===0)throw e2();var n=this.ef_1,r=n instanceof ln?n:d1();return this.ef_1=null,this.bf_1=-1,r},v(t8).k=function(){return this.bf_1===-1&&ef(this),this.bf_1===1};function a8(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}v(a8).j=function(){return new t8(this)};function Ap(n,r,t,a,e){if(!a&&r.o()===1){var i=Md(r),l=e?xp(n,i,t):Vi(n,i,t);return l<0?null:E(l,i)}var u=e?b7(d2(t,_3(n)),0):L3(m0(t,0),C1(n));if(typeof n=="string"){var s=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;s=s+_|0;var c;n:{for(var d=r.j();d.k();){var g=d.l();if(ne(g,0,n,h,g.length,a)){c=g;break n}}c=null}var k=c;if(k!=null)return E(h,k)}while(h!==f)}else{var p=u.v_1,m=u.w_1,b=u.x_1;if(b>0&&p<=m||b<0&&m<=p)do{var y=p;p=p+b|0;var C;n:{for(var B=r.j();B.k();){var I=B.l();if(ue(I,0,n,y,I.length,a)){C=I;break n}}C=null}var q=C;if(q!=null)return E(y,q)}while(y!==m)}return null}function xp(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=O9(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function D9(n){this.lf_1=n}v(D9).j=function(){return new r8(this.lf_1)};function Mp(n,r){return function(t,a){var e=rf(t,n,a,r);return e<0?null:E(e,1)}}function Pp(n,r){return function(t,a){var e=Ap(t,n,a,r,!1),i;return e==null?i=null:i=E(e.zb_1,e.ac_1.length),i}}function z9(){}function se(n){this.mf_1=n,this.nf_1=ve}v(se).q1=function(){return this.nf_1===ve&&(this.nf_1=V0(this.mf_1)(),this.mf_1=null),this.nf_1},v(se).of=function(){return this.nf_1!==ve},v(se).toString=function(){return this.of()?Y2(this.q1()):"Lazy value not initialized yet."};function lf(){}var ve;function wq(){return ve}function gq(n){return n}function kq(n){return n}function uf(n){var r=n;return r instanceof U3}function Sp(n){var r;return n instanceof U3?r=n.pf_1:r=null,r}function sf(){}var vf;function pq(){return vf}function U3(n){this.pf_1=n}v(U3).equals=function(n){var r;return n instanceof U3?r=s1(this.pf_1,n.pf_1):r=!1,r},v(U3).hashCode=function(){return q1(this.pf_1)},v(U3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function Rp(n){var r=n;if(r instanceof U3)throw n.pf_1}function ff(n){return new U3(n)}function e8(n){n=n===o?"An operation is not implemented.":n,Kg(n,this),_0(this,e8)}function zr(n,r){this.zb_1=n,this.ac_1=r}v(zr).toString=function(){return"("+Y2(this.zb_1)+", "+Y2(this.ac_1)+")"},v(zr).qb=function(){return this.zb_1},v(zr).rb=function(){return this.ac_1},v(zr).hashCode=function(){var n=this.zb_1==null?0:q1(this.zb_1);return n=w(n,31)+(this.ac_1==null?0:q1(this.ac_1))|0,n},v(zr).equals=function(n){return this===n?!0:!(!(n instanceof zr)||!s1(this.zb_1,n.zb_1)||!s1(this.ac_1,n.ac_1))};function E(n,r){return new zr(n,r)}function k2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}v(k2).toString=function(){return"("+Y2(this.qf_1)+", "+Y2(this.rf_1)+", "+Y2(this.sf_1)+")"},v(k2).qb=function(){return this.qf_1},v(k2).rb=function(){return this.rf_1},v(k2).tf=function(){return this.sf_1},v(k2).hashCode=function(){var n=this.qf_1==null?0:q1(this.qf_1);return n=w(n,31)+(this.rf_1==null?0:q1(this.rf_1))|0,n=w(n,31)+(this.sf_1==null?0:q1(this.sf_1))|0,n},v(k2).equals=function(n){return this===n?!0:!(!(n instanceof k2)||!s1(this.qf_1,n.qf_1)||!s1(this.rf_1,n.rf_1)||!s1(this.sf_1,n.sf_1))};function mq(n){return n}function bq(n){return n}var of;function I6(){if(of)return W;of=!0,_f=new Zt("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),hf=new Zt("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),cf=new Zt("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),df=new Zt("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),wf=new Zt("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var _f,hf,cf,df,wf;function Lp(){return I6(),[U9(),X9(),H9(),K9(),$9()]}function G9(){return I6(),W9==null&&(W9=m4(Lp())),W9}var W9;function Zt(n,r,t,a,e,i,l){W1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=l}function h3(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}v(h3).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},v(h3).hashCode=function(){var n=this.bg_1.hashCode();return n=w(n,31)+Q0(this.cg_1)|0,n=w(n,31)+this.dg_1|0,n=w(n,31)+this.eg_1|0,n=w(n,31)+Q0(this.fg_1)|0,n=w(n,31)+w2(this.gg_1)|0,n},v(h3).equals=function(n){return this===n?!0:!(!(n instanceof h3)||!this.bg_1.equals(n.bg_1)||!s1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!s1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var gf;function Qt(){if(gf)return W;gf=!0,kf=new q6("SWAP_RARE_COLORS",0),pf=new q6("SWITCH_MULTI_PLATE",1),mf=new q6("COMMON_RARITY_ONLY",2),bf=new q6("USE_BASEPLATES",3),yf=new q6("CONSOLIDATE_LOTS",4),Ef=new q6("STEP_DOWN_SIZE",5)}var kf,pf,mf,bf,yf,Ef;function q6(n,r){W1.call(this,n,r)}function Gn(n,r,t,a,e,i,l,u){l=l===o?null:l,u=u===o?null:u,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=l,this.og_1=u}v(Gn).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},v(Gn).hashCode=function(){var n=w2(this.hg_1);return n=w(n,31)+this.ig_1.hashCode()|0,n=w(n,31)+w2(this.jg_1)|0,n=w(n,31)+w2(this.kg_1)|0,n=w(n,31)+Q0(this.lg_1)|0,n=w(n,31)+w2(this.mg_1)|0,n=w(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=w(n,31)+(this.og_1==null?0:this.og_1)|0,n},v(Gn).equals=function(n){return this===n?!0:!(!(n instanceof Gn)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!s1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function Tp(n,r,t,a){var e=S2(),i="<INVENTORY>";e.s6(i).t6(10);for(var l=r.j();l.k();){var u=l.l(),s="  <ITEM>";e.s6(s).t6(10);var f="    <ITEMTYPE>P</ITEMTYPE>";e.s6(f).t6(10);var _="    <ITEMID>"+$3().dh(u.pg_1,t)+"</ITEMID>";e.s6(_).t6(10);var h="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";e.s6(h).t6(10);var c="    <MINQTY>"+u.rg_1+"</MINQTY>";e.s6(c).t6(10);var d="    <CONDITION>"+a.wh_1+"</CONDITION>";e.s6(d).t6(10);var g="  </ITEM>";e.s6(g).t6(10)}var k="</INVENTORY>";return e.s6(k).t6(10),e.toString()}function Fp(n,r,t){var a=S2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var l=i.l(),u=$3().dh(l.pg_1,t)+","+l.qg_1.eh_1+","+l.rg_1;a.s6(u).t6(10)}return a.toString()}function j6(n){this.zh_1=n}v(j6).ha=function(n,r){return this.zh_1(n,r)},v(j6).compare=function(n,r){return this.ha(n,r)},v(j6).h2=function(){return this.zh_1},v(j6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(j6).hashCode=function(){return q1(this.h2())};function Op(n,r){var t=r.lg_1,a=n.lg_1;return u0(t,a)}function X3(){}v(X3).ai=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.di_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:Rn();break}return t},v(X3).fi=function(n,r,t){for(var a=$3().gi(n,t),e=0,i=a.j();i.k();){var l=i.l(),u=e;e=u+l.rg_1|0}for(var s=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),d=_;_=d+c.wg_1}for(var g=_,k=0,p=a.j();p.k();){var m=p.l(),b=k;k=b+m.xg_1}var y=k,C=y*1.04,B=Math.min(g,y)*.97,I=g*.48;return J1([new h3(U9(),g,f,s,0,this.ai(U9(),r)),new h3(X9(),y,f,s,u6(g-y,0),this.ai(X9(),r)),new h3(H9(),C,f,s,u6(g-C,0),this.ai(H9(),r)),new h3(K9(),B,f,s,u6(g-B,0),this.ai(K9(),r)),new h3($9(),I,f,s,u6(g-I,0),this.ai($9(),r))])},v(X3).hi=function(n,r,t,a){return t=t===o?Dn():t,a===o?this.fi(n,r,t):a.fi.call(this,n,r,t)},v(X3).ii=function(n,r,t,a){var e=R4.ki(n),i=$3().gi(e,t),l;switch(r.y1_1){case 1:case 2:l=Tp(this,i,e.li_1,a);break;case 0:l=$3().dj(e,Rf(),t);break;case 3:l=$3().dj(e,Sf(),t);break;case 4:l=Fp(this,i,e.li_1);break;default:Rn();break}return l},v(X3).ej=function(n,r,t,a,e){return t=t===o?Dn():t,a=a===o?va():a,e===o?this.ii(n,r,t,a):e.ii.call(this,n,r,t,a)},v(X3).fj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+t+"_cart."+r.yf_1},v(X3).gj=function(n){if(n.xi_1!=null)return h0();for(var r=V(),t=n.li_1,a=n.vi_1,e=0,i=n.ui_1.j();i.k();){var l=i.l(),u=e;e=u+l.ah_1}var s=e,f=n.ui_1,_;n:{var h;if(O(f,O1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,d=f.j();d.k();){var g=d.l();!g.pg_1.rj_1&&(g.sg_1.equals(h2())||!g.tg_1)&&(c=c+1|0,j4(c))}_=c}var k=_;if(k>0&&s>.25&&r.f(new Gn("swap_rare",Np(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",s,"Auto-Swap Rare")),!t.xj_1.equals(I2())&&t.yj_1.equals(un())){var p=n.mi_1/16,m=Math.ceil(p),b=X1(m),y=n.ni_1/16,C=Math.ceil(y),B=X1(C),I=w(b,B)*c8().sj_1+n.ri_1.o()*V3().sj_1,q=n.mi_1/32,A=Math.ceil(q),j=X1(A),x=n.ni_1/32,M=Math.ceil(x),S=X1(M),T=w(j,S)*d8().sj_1,D=I-T;D>1.5&&r.f(new Gn("use_baseplates",Gp(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+w(j,S)+" thin 3811 baseplate(s) instead of "+w(b,B)+" Technic frames + pins \u2014 ideal if framing behind glass.",D,"Use Baseplates"))}if(t.xj_1.equals(nr())||t.xj_1.equals(I5())){var R=a.mk_1*.22;R>1.5&&r.f(new Gn("multi_plate",Dp(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",R,"Use Multi-Plate"))}if(!t.ek_1.equals(j5())&&(a.uk_1+a.vk_1|0)>=12){var F=u6(a.ok_1+a.mk_1*.08,1);r.f(new Gn("common_only",zp(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",F,"Common Only"))}var N=n.ui_1,G;n:{var z;if(O(N,O1)?z=N.m():z=!1,z){G=0;break n}for(var X=0,H=N.j();H.k();){var U=H.l();!U.pg_1.rj_1&&U.rg_1<=8&&(X=X+1|0,j4(X))}G=X}var $=G;if(t.ck_1<14&&$>=4){var K=s6($*.75,2.5,14);r.f(new Gn("consolidate_lots",Wp(),"Merge "+$+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",K,"Consolidate Lots"))}var Q=n.mi_1>=80&&n.ni_1>=80?E(64,64):n.mi_1>=64&&n.ni_1>=64?E(48,48):n.mi_1>=48&&n.ni_1>=48?E(32,32):n.mi_1>=32&&n.ni_1>=32?E(24,24):null;if(Q!=null){var Y=Q.qb(),Z=Q.rb(),r1=w(Y,Z)/w(n.mi_1,n.ni_1),n1=a.kk_1*(1-r1);n1>5&&r.f(new Gn("step_down",Up(),"Resize Grid from "+n.mi_1+"\xD7"+n.ni_1+" to "+Y+"\xD7"+Z,"Cuts total stud count by "+X1((1-r1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+Y+"\xD7"+Z,Y,Z))}var t1=Op,L=new j6(t1);return q0(r,L)};var Vt;function yq(){return Vt}function U9(){return I6(),_f}function X9(){return I6(),hf}function H9(){return I6(),cf}function K9(){return I6(),df}function $9(){return I6(),wf}function Np(){return Qt(),kf}function Dp(){return Qt(),pf}function zp(){return Qt(),mf}function Gp(){return Qt(),bf}function Wp(){return Qt(),yf}function Up(){return Qt(),Ef}function Xp(n,r,t){var a=R1(t.uj_1,16,1024),e=R1(t.vj_1,16,1024),i=w(a,e),l;if(r.length===i)l=r.slice();else{for(var u=0,s=new Int32Array(i);u<i;){var f=u,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=a4(J().wk_1).eh_1,s[f]=_,u=u+1|0}l=s}var h=l,c;t.xj_1.equals(I2())?c=me():c=t.yj_1;var d=c,g;if(t.jk_1.vl()){var k=R4.dl(h,a,e,t);g=k==null?null:k.el_1}else g=null;var p=g,m=_r().bm(h,a,e,t,d,p);if(m!=null&&p!=null){var b=0,y=h.length-1|0;if(b<=y)do{var C=b;b=b+1|0,p[C]&&(h[C]=m.im(C,a))}while(b<=y)}var B=z1().cn(t.jm(o,o,o,o,d),a,e),I;if(B==null)I=m==null?null:m.dm_1;else if((m==null?null:m.dm_1)==null)I=B;else{for(var q=0,A=B.length,j=Br(A);q<A;){var x=q;j[x]=B[x]||m.dm_1[x],q=q+1|0}I=j}var M=I,S;t.jk_1.vl()||M!=null?S=R4.dn(h,a,e,t,M):S=null;var T=S,D=z1().en(t.jm(o,o,o,o,d),a,e),R=x0(),F=0,N=h.length-1|0;if(F<=N)n:do{var G=F;F=F+1|0;var z=T==null?null:T.el_1;if((z==null?null:z[G])===!0)continue n;var X=h[G],H=R.t1(X),U=(H??0)+1|0;R.r2(X,U)}while(F<=N);for(var $=R.w1(),K=nm,Q=new A6(K),Y=q0($,Q),Z=y1(P1(Y,10)),r1=0,n1=Y.j();n1.k();){var t1=n1.l(),L=r1;r1=L+1|0;var a1=G0(L),i1=E(t1.p1(),a1+1|0);Z.f(i1)}var l1=Tv(Z),h1=Jp(n,a,e,d,rm(m)),f1=h1.qb(),p1=h1.rb(),b1=Yp(n,h,a,e,t,f1.o()+1|0,T),_1=Zp(n,b1,f1,p1,a,e,l1,t,T==null?null:T.gl_1,D),m1=_1.qb(),v1=_1.rb(),o1=Qp(n,a,e,b1,f1,p1,m1,d,t,T),c1=Vp(n,a,e,b1,f1,p1,l1,t,D),N1=t.jm(a,e,o,o,d),g1=T==null?null:T.gl_1,x1;g1==null?x1=null:x1=R4.fn(t.jk_1,g1,m1);var F1=x1,j1=T==null?null:T.el_1,I1=m==null?null:m.cm_1,k1=m==null?null:m.dm_1,w1=m==null?null:m.em_1;return new tr(N1,a,e,h,b1,f1,p1,o1,c1,m1,v1,l1,F1,j1,I1,k1,w1??0,D)}function Bf(n,r){for(var t=E0().hn(r),a=V(),e=t.j();e.k();){var i=e.l();r.ak_1.r(i.eh_1)||a.f(i)}var l=a;if(r.ek_1.equals(j5())){for(var u=l,s=V(),f=u.j();f.k();){var _=f.l();_.hh_1.equals(M0())&&s.f(_)}l=s}var h=E0().in(r),c=E0().jn(h,r);if(c!=null){for(var d=l,g=V(),k=d.j();k.k();){var p=k.l();c.r(p.eh_1)&&g.f(p)}if(l=g,l.o()<2){for(var m=E0().ln(r),b=m??h0(),y=V(),C=b.j();C.k();){var B=C.l();r.ak_1.r(B.eh_1)||y.f(B)}l=y}if(!l.m())return l}else if(r.fk_1){for(var I=l,q=V(),A=I.j();A.k();){var j=A.l();J().kn(h,j.eh_1)&&q.f(j)}var x=q;x.o()>=2&&(l=x)}return l.o()>=2?l:J1([J().wk_1.n(0),J().wk_1.n(1)])}function Hp(n,r,t,a,e){var i=r.mn_1,l=r.nn_1,u;e.xj_1.equals(I2())?u=t*5/(a*6):u=t/a;var s=u,f=i/l,_,h,c,d;if(f>s){h=l;var g=l*s,k=T0(g);_=R1(k,1,i),c=(i-_|0)/2|0,d=0}else{_=i;var p=i/s,m=T0(p);h=R1(m,1,l),c=0,d=(l-h|0)/2|0}var b=new Int32Array(w(_,h));r.pn(b,0,_,c,d,_,h);var y=new Float32Array(w(w(t,a),3)),C=_/t,B=h/a,I=e.gk_1*255,q=e.hk_1,A=e.ik_1,j=0;if(j<a)do{var x=j;j=j+1|0;var M=R1(X1(x*B),0,h-1|0),S=M+1|0,T=X1((x+1|0)*B),D=Math.max(S,T),R=d2(D,h),F=0;if(F<t)do{var N=F;F=F+1|0;for(var G=R1(X1(N*C),0,_-1|0),z=G+1|0,X=X1((N+1|0)*C),H=Math.max(z,X),U=d2(H,_),$=new e1(0,0),K=new e1(0,0),Q=new e1(0,0),Y=0,Z=(R-M|0)/6|0,r1=Math.max(1,Z),n1=(U-G|0)/6|0,t1=Math.max(1,n1),L=M;L<R;){for(var a1=w(L,_),i1=G;i1<U;){var l1=b[a1+i1|0],h1=$,f1=ni.qn(l1);$=Z2(h1,C0(f1));var p1=K,b1=ni.rn(l1);K=Z2(p1,C0(b1));var _1=Q,m1=ni.sn(l1);Q=Z2(_1,C0(m1)),Y=Y+1|0,i1=i1+t1|0}L=L+r1|0}var v1=G4($),o1=Y,c1=v1/Math.max(1,o1),N1=G4(K),g1=Y,x1=N1/Math.max(1,g1),F1=G4(Q),j1=Y,I1=F1/Math.max(1,j1);c1=(c1-128)*q+128+I,x1=(x1-128)*q+128+I,I1=(I1-128)*q+128+I;var k1=.299*c1+.587*x1+.114*I1;c1=bt(k1+(c1-k1)*A,0,255),x1=bt(k1+(x1-k1)*A,0,255),I1=bt(k1+(I1-k1)*A,0,255);var w1=w(w(x,t)+N|0,3);y[w1]=c1,y[w1+1|0]=x1,y[w1+2|0]=I1}while(F<t)}while(j<a);return y}function Kp(n,r,t,a,e,i){var l=r.slice(),u=new Int32Array(w(t,a)),s=i.dk_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var d=w(_,t)+c|0,g=w(d,3),k=l[g],p=T0(k),m=R1(p,0,255),b=l[g+1|0],y=T0(b),C=R1(y,0,255),B=l[g+2|0],I=T0(B),q=R1(I,0,255),A=Z3(m,C,q),j=$p(n,A[0],A[1],A[2],e,i.ek_1);if(u[d]=j.eh_1,s>0){var x=(m-j.oh_1|0)*s,M=(C-j.ph_1|0)*s,S=(q-j.qh_1|0)*s;i8(t,a,l,x,M,S,c+1|0,_,7/16),i8(t,a,l,x,M,S,c-1|0,_+1|0,3/16),i8(t,a,l,x,M,S,c,_+1|0,5/16),i8(t,a,l,x,M,S,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return u}function $p(n,r,t,a,e,i){for(var l=e.n(0),u=34028235e31,s=e.j();s.k();){var f=s.l(),_=J().tn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:Rn();break}h=c;break;case 2:h=0;break;default:Rn();break}var d=h,g=_+d;g<u&&(u=g,l=f)}return l}function Cf(n,r,t,a,e,i){var l=r.slice();if(!i.m()){var u=0,s=l.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=i.t1(l[f]);_==null||(l[f]=_)}while(u<=s)}if(e<=1.5)return l;for(var h=x0(),c=0,d=l.length;c<d;){var g=l[c];c=c+1|0;var k=h.t1(g),p=(k??0)+1|0;h.r2(g,p)}for(var m=h.w1(),b=tm,y=new x6(b),C=q0(m,y),B=y1(P1(C,10)),I=C.j();I.k();){var q=I.l(),A=q.p1();B.f(A)}var j=B,x=V(),M=x0(),S=j.j();n:for(;S.k();){var T=S.l(),D=J().zk_1.t1(T),R;if(D==null)continue n;R=D;var F=R,N;r:{for(var G=x.j();G.k();){var z=G.l();if(J().un(F,z)<=e){N=z;break r}}N=null}var X=N;if(X!=null){var H=X.eh_1;M.r2(T,H)}else x.f(F),M.r2(T,T)}var U=0,$=l.length-1|0;if(U<=$)do{var K=U;U=U+1|0;var Q=M.t1(l[K]);Q==null||(l[K]=Q)}while(U<=$);return l}function Jp(n,r,t,a,e){var i;e===o?i=am:i=e,e=i;var l=V(),u=V(),s=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=m0(X1(_),1),c=t/16,d=Math.ceil(c),g=m0(X1(d),1),k=J().al_1,p=c8(),m=0;if(m<g)do{var b=m;m=m+1|0;var y=0;if(y<h)do{var C=y;y=y+1|0;var B=w(C,16),I=w(b,16),q=r-B|0,A=Math.min(16,q),j=t-I|0,x=Math.min(16,j),M=s;s=M+1|0,l.f(new K4(M,p,k,B,I,A,x,0,C,b,M0(),!0,p.sj_1,p.tj_1))}while(y<h)}while(m<g);var S=0;if(S<g)do{var T=S;S=S+1|0;var D=0;if(D<h)do{var R=D;if(D=D+1|0,(R+1|0)<h){var F=(R+1|0)*16,N=w(T,16),G=t-N|0,z=Math.min(16,G);if(z>=6){var X=z*.25,H=Math.min(4,X);u.f(new Kn(F,N+H,!1));var U=z*.75,$=Math.min(12,U);u.f(new Kn(F,N+$,!1))}else u.f(new Kn(F,N+z*.5,!1))}if((T+1|0)<g){var K=(T+1|0)*16,Q=w(R,16),Y=r-Q|0,Z=Math.min(16,Y);if(Z>=6){var r1=Z*.25,n1=Math.min(4,r1);u.f(new Kn(Q+n1,K,!0));var t1=Z*.75,L=Math.min(12,t1);u.f(new Kn(Q+L,K,!0))}else u.f(new Kn(Q+Z*.5,K,!0))}}while(D<h)}while(S<g);break;case 0:var a1=r/16,i1=Math.ceil(a1),l1=m0(X1(i1),1),h1=t/16,f1=Math.ceil(h1),p1=m0(X1(f1),1),b1=c5(),_1=0;if(_1<p1)do{var m1=_1;_1=_1+1|0;var v1=0;if(v1<l1)do{var o1=v1;v1=v1+1|0;var c1=w(o1,16),N1=w(m1,16),g1=s;s=g1+1|0;var x1=e(o1,m1),F1=r-c1|0,j1=Math.min(16,F1),I1=t-N1|0,k1=Math.min(16,I1);l.f(new K4(g1,b1,x1,c1,N1,j1,k1,0,o1,m1,M0(),!0,b1.sj_1,b1.tj_1))}while(v1<l1)}while(_1<p1);break;case 2:case 4:var w1=V0(a.ao()),Q1=r/w1,M1=Math.ceil(Q1),G1=m0(X1(M1),1),s0=t/w1,r0=Math.ceil(s0),K1=m0(X1(r0),1),i0=w1===32?d8():y5(),$1=0;if($1<K1)do{var a0=$1;$1=$1+1|0;var Z1=0;if(Z1<G1)do{var e0=Z1;Z1=Z1+1|0;var V1=w(e0,w1),w0=w(a0,w1),c0=s;s=c0+1|0;var g0=e(e0,a0),B0=r-V1|0,l0=Math.min(w1,B0),R0=t-w0|0,k0=Math.min(w1,R0);l.f(new K4(c0,i0,g0,V1,w0,l0,k0,0,e0,a0,M0(),!0,i0.sj_1,i0.tj_1))}while(Z1<G1)}while($1<K1);break;case 3:break;default:Rn();break}return E(l,u)}function Yp(n,r,t,a,e,i,l){l=l===o?null:l;var u={_v:i},s=V(),f=l==null?null:l.el_1,_=l==null?null:l.fl_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var d=0;if(d<t)n:do{var g=d;d=d+1|0;var k=w(c,t)+g|0,p=_[k],m;if(p==null)continue n;m=p;var b=m,y=J().zk_1.t1(r[k]),C=y??J().al_1,B=u._v;u._v=B+1|0,s.f(new K4(B,b,C,g,c,1,1,1,g/16|0,c/16|0,J().bo(b,C),J().kn(b,C.eh_1),J().co(b,C),J().do(b,C)))}while(d<t)}while(h<a);return s}switch(e.xj_1.y1_1){case 0:case 1:var I=E0().in(e),q=I.equals(P4()),A=0;if(A<a)do{var j=A;A=A+1|0;var x=0;if(x<t)n:do{var M=x;if(x=x+1|0,(f==null?null:f[w(j,t)+M|0])===!0)continue n;var S=r[w(j,t)+M|0],T=J().zk_1.t1(S),D=T??J().al_1,R=E0().eo(I,D.eh_1,e),F;!R&&!q&&e.fk_1&&J().kn(aa(),D.eh_1)?F=aa():F=I;var N=F,G=E0().eo(N,D.eh_1,e),z=u._v;u._v=z+1|0,s.f(new K4(z,N,D,M,j,1,1,1,M/16|0,j/16|0,J().bo(N,D),G,J().co(N,D),J().do(N,D)))}while(x<t)}while(A<a);break;case 2:var X=f==null?null:Rw(f),H=X??Br(w(t,a)),U=e.fk_1&&e.yj_1.equals(un()),$=e.yj_1.ao();if($!=null){var K=t3(z4($,t),$),Q=K.v_1,Y=K.w_1,Z=K.x_1;if(Z>0&&Q<=Y||Z<0&&Y<=Q)do{var r1=Q;Q=Q+Z|0;var n1=0;if(n1<a)do{var t1=n1;n1=n1+1|0,qf(t,H,r,e,s,u,r1-1|0,t1,2,1)}while(n1<a)}while(r1!==Y);var L=t3(z4($,a),$),a1=L.v_1,i1=L.w_1,l1=L.x_1;if(l1>0&&a1<=i1||l1<0&&i1<=a1)do{var h1=a1;a1=a1+l1|0;var f1=0;if(f1<t)do{var p1=f1;f1=f1+1|0,qf(t,H,r,e,s,u,p1,h1-1|0,1,2)}while(f1<t)}while(h1!==i1)}var b1=J1([new k2(g3(),4,2),new k2(g3(),2,4),new k2(we(),4,1),new k2(we(),1,4),new k2(_8(),2,2),new k2(Xn(),2,1),new k2(Xn(),1,2),new k2(L6(),1,1)]),_1=0;if(_1<a)do{var m1=_1;_1=_1+1|0;var v1=0;if(v1<t)n:do{var o1=v1;if(v1=v1+1|0,H[w(m1,t)+o1|0])continue n;var c1=r[w(m1,t)+o1|0],N1=J().zk_1.t1(c1),g1=N1??J().al_1,x1=!1,F1=b1.j();r:for(;F1.k();){var j1=F1.l(),I1=j1.qb(),k1=j1.rb(),w1=j1.tf();if((o1+k1|0)>t||(m1+w1|0)>a)continue r;if(U){var Q1=o1/16|0,M1=((o1+k1|0)-1|0)/16|0,G1=m1/16|0,s0=((m1+w1|0)-1|0)/16|0;if(Q1!==M1||G1!==s0)continue r}if(w(k1,w1)>1&&e.fk_1&&!J().kn(I1,g1.eh_1))continue r;var r0=!0,K1=0;if(K1<w1)t:do{var i0=K1;K1=K1+1|0;var $1=0;if($1<k1)do{var a0=$1;$1=$1+1|0;var Z1=w(m1+i0|0,t)+(o1+a0|0)|0;if(H[Z1]||r[Z1]!==c1){r0=!1;break t}}while($1<k1)}while(K1<w1);if(r0){var e0=0;if(e0<w1)do{var V1=e0;e0=e0+1|0;var w0=0;if(w0<k1)do{var c0=w0;w0=w0+1|0,H[w(m1+V1|0,t)+(o1+c0|0)|0]=!0}while(w0<k1)}while(e0<w1);var g0=J().kn(I1,g1.eh_1),B0=u._v;u._v=B0+1|0,s.f(new K4(B0,I1,g1,o1,m1,k1,w1,1,o1/16|0,m1/16|0,J().bo(I1,g1),g0,J().co(I1,g1),J().do(I1,g1))),x1=!0;break r}}if(!x1){H[w(m1,t)+o1|0]=!0;var l0=L6(),R0=u._v;u._v=R0+1|0,s.f(new K4(R0,l0,g1,o1,m1,1,1,1,o1/16|0,m1/16|0,J().bo(l0,g1),J().kn(l0,g1.eh_1),J().co(l0,g1),J().do(l0,g1)))}}while(v1<t)}while(_1<a);break;case 3:var k0=Dn(),v0=a-1|0;if(0<=v0)do{var f0=v0;v0=v0+-1|0;for(var b0=xr(),p0=0;p0<t;){for(var c2=r[w(f0,t)+p0|0],$0=J().zk_1.t1(c2),d0=$0??J().al_1,L0=1;L0<4&&(p0+L0|0)<t&&r[(w(f0,t)+p0|0)+L0|0]===c2;)L0=L0+1|0;var A0=b7(L0,1),D0=V(),U0=A0.v_1,N0=A0.w_1,P0=A0.x_1;if(P0>0&&U0<=N0||P0<0&&N0<=U0)do{var m2=U0;U0=U0+P0|0;var b2=m2,A2=If(c3,b2);(b2===1||!e.fk_1||J().kn(A2,d0.eh_1))&&D0.f(m2)}while(m2!==N0);var S0=D0,l2;if(e.fk_1&&f0<(a-1|0)){var z0;n:{for(var u2=S0.j();u2.k();){var I0=u2.l(),L2=p0+I0|0;if(L2===t||!k0.r(L2)){z0=I0;break n}}z0=null}var n4=z0;l2=n4??a4(S0)}else l2=a4(S0);var y2=l2,r2=If(n,y2),T2=u._v;u._v=T2+1|0,s.f(new K4(T2,r2,d0,p0,f0,y2,1,1,p0/16|0,f0/16|0,J().bo(r2,d0),J().kn(r2,d0.eh_1),J().co(r2,d0),J().do(r2,d0))),p0=p0+y2|0,p0<t&&b0.f(p0)}k0=b0}while(0<=v0);break;default:Rn();break}return s}function If(n,r){switch(r){case 4:return ke();case 3:return T6();case 2:return h8();default:return ge()}}function Zp(n,r,t,a,e,i,l,u,s,f){s=s===o?null:s,f=f===o?h0():f;for(var _=x0(),h=r.j();h.k();){var c=h.l(),d=E(c.go_1,c.ho_1),g=_.t1(d),k=(g??0)+1|0;_.r2(d,k)}for(var p=t.j();p.k();){var m=p.l(),b=E(m.go_1,m.ho_1),y=_.t1(b),C=(y??0)+1|0;_.r2(b,C)}if(!a.m()){var B=E(V3(),J().al_1),I=_.t1(B),q=(I??0)+a.o()|0;_.r2(B,q)}for(var A=f.j();A.k();){var j=A.l(),x=J().zk_1.t1(j.uo_1),M=E(j.to_1,x??J().al_1),S=_.t1(M),T=(S??0)+1|0;_.r2(M,T)}for(var D=_.w1(),R=y1(P1(D,10)),F=D.j();F.k();){var N=F.l(),G=N.p1(),z=N.q1(),X=G.qb(),H=G.rb(),U=J().co(X,H),$=J().do(X,H),K=J().bo(X,H),Q=E0().eo(X,H.eh_1,u),Y;if(s==null)Y=null;else{var Z=s.gp(X,H.eh_1);Y=Math.min(z,Z)}var r1=Y,n1=r1??0,t1;s==null&&!X.rj_1&&!X.equals(P4())&&(!K.equals(M0())||!Q)?t1=J().hp(H,X):t1=null;var L=t1,a1;L==null?a1=null:a1=J().co(X,L);var i1=a1,l1=i1??U,h1=(U-l1)*z,f1=Math.max(0,h1),p1=U*(z-n1|0),b1=$*(z-n1|0),_1;if(X.rj_1)_1=0;else{var m1=l.t1(H.eh_1);_1=m1??0}var v1=new Cn(X,H,z,K,Q,U,$,p1,b1,_1,L,f1,n1);R.f(v1)}for(var o1=R,c1=em,N1=new Gr(c1),g1=im(N1),x1=new Gr(g1),F1=q0(o1,x1),j1=V(),I1=F1.j();I1.k();){var k1=I1.l();k1.pg_1.rj_1||j1.f(k1)}for(var w1=0,Q1=j1.j();Q1.k();){var M1=Q1.l(),G1=w1;w1=G1+M1.wg_1}for(var s0=w1,r0=V(),K1=F1.j();K1.k();){var i0=K1.l();i0.pg_1.rj_1&&r0.f(i0)}for(var $1=0,a0=r0.j();a0.k();){var Z1=a0.l(),e0=$1;$1=e0+Z1.wg_1}for(var V1=$1,w0=s0+V1,c0=0,g0=F1.j();g0.k();){var B0=g0.l(),l0=c0;c0=l0+B0.xg_1}for(var R0=c0,k0=V(),v0=F1.j();v0.k();){var f0=v0.l();!f0.pg_1.rj_1&&f0.sg_1.equals(h2())&&k0.f(f0)}for(var b0=0,p0=k0.j();p0.k();){var c2=p0.l(),$0=b0;b0=$0+c2.ah_1}var d0=b0,L0;if(u.xj_1.equals(F6())){for(var A0=0,D0=r.j();D0.k();){var U0=D0.l(),N0=A0,P0=w(U0.ko_1,U0.lo_1);A0=N0+J().co(L6(),U0.ho_1)*P0}var m2=A0,b2=m2-s0;L0=Math.max(0,b2)}else L0=0;var A2=L0,S0=r.o(),l2=Math.max(1,S0),z0;n:{var u2;if(O(r,O1)?u2=r.m():u2=!1,u2){z0=0;break n}for(var I0=0,L2=r.j();L2.k();){var n4=L2.l();n4.po_1.equals(M0())&&(I0=I0+1|0,j4(I0))}z0=I0}var y2=z0,r2;n:{var T2;if(O(r,O1)?T2=r.m():T2=!1,T2){r2=0;break n}for(var E2=0,u4=r.j();u4.k();){var C4=u4.l();C4.po_1.equals(X0())&&(E2=E2+1|0,j4(E2))}r2=E2}var r4=r2,s2;n:{var z2;if(O(r,O1)?z2=r.m():z2=!1,z2){s2=0;break n}for(var F2=0,s4=r.j();s4.k();){var F4=s4.l();F4.po_1.equals(h2())&&(F2=F2+1|0,j4(F2))}s2=F2}var I4=s2,q4=T0(y2*100/l2),O4=T0(I4*100/l2),t4=m0((100-q4|0)-O4|0,0),G2=w(e,i),v4=Math.max(1,G2),v2=new sa(w0,R0,s0,V1,d0,A2,w0/v4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,F1.o(),q4,t4,O4);return E(F1,v2)}function Qp(n,r,t,a,e,i,l,u,s,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),d=m0(X1(c),1),g=t/16,k=Math.ceil(g),p=m0(X1(k),1),m=Br(w(r,t)),b=0,y=a.j();y.k();){var C=y.l(),B=0,I=C.lo_1;if(B<I)do{var q=B;B=B+1|0;var A=0,j=C.ko_1;if(A<j)do{var x=A;A=A+1|0;var M=w(C.jo_1+q|0,r)+(C.io_1+x|0)|0;0<=M&&M<=(m.length-1|0)&&(m[M]&&(b=b+1|0),m[M]=!0)}while(A<j)}while(B<I)}var S=f==null?null:f.el_1,T=vd(m),D;n:{var R;if(O(T,O1)?R=T.m():R=!1,R){D=0;break n}var F=0,N=T.v_1,G=T.w_1;if(N<=G)do{var z=N;N=N+1|0;var X=z,H;m[X]?H=!1:H=(S==null?null:S[X])!==!0,H&&(F=F+1|0,j4(F))}while(z!==G);D=F}var U=D,$=U===0?ar():q8(),K=Om(),Q=U===0?"100% Stud Foundation Verified":""+U+" Unanchored Studs",Y;switch(u.y1_1){case 1:Y="All "+(S==null?w(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:Y="All "+(S==null?w(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(S!=null?", and the plate itself fills every stud left off.":".");break;case 2:Y="All "+(S==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:Y="All "+(S==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:Y="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:Rn();break}_.f(new S4("foundation_check",$,K,Q,Y,U));var Z;u.equals(un())?Z=w(d-1|0,p)+w(p-1|0,d)|0:Z=0;var r1=Z;if(u.equals(un())){var n1;r1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+r1+" panel seams.";var t1=n1;_.f(new S4("technic_pin_check",ar(),P5(),r1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",t1,i.o()))}u.equals(Hn())&&w(d,p)>1&&_.f(new S4("plate_joint_check",ar(),P5(),""+w(d,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var L=u.ao();if(L!=null){var a1=m0(((r+L|0)-1|0)/L|0,1),i1=m0(((t+L|0)-1|0)/L|0,1);if(w(a1,i1)>1){var l1=0,h1=t3(z4(L,r),L),f1=h1.v_1,p1=h1.w_1,b1=h1.x_1;if(b1>0&&f1<=p1||b1<0&&p1<=f1)do{var _1=f1;f1=f1+b1|0;var m1;n:{var v1;if(O(a,O1)?v1=a.m():v1=!1,v1){m1=!1;break n}for(var o1=a.j();o1.k();){var c1=o1.l();if(c1.io_1<_1&&(c1.io_1+c1.ko_1|0)>_1){m1=!0;break n}}m1=!1}m1&&(l1=l1+1|0)}while(_1!==p1);var N1=t3(z4(L,t),L),g1=N1.v_1,x1=N1.w_1,F1=N1.x_1;if(F1>0&&g1<=x1||F1<0&&x1<=g1)do{var j1=g1;g1=g1+F1|0;var I1;n:{var k1;if(O(a,O1)?k1=a.m():k1=!1,k1){I1=!1;break n}for(var w1=a.j();w1.k();){var Q1=w1.l();if(Q1.jo_1<j1&&(Q1.jo_1+Q1.lo_1|0)>j1){I1=!0;break n}}I1=!1}I1&&(l1=l1+1|0)}while(j1!==x1);var M1=(a1-1|0)+(i1-1|0)|0,G1;n:{var s0;if(O(a,O1)?s0=a.m():s0=!1,s0){G1=0;break n}for(var r0=0,K1=a.j();K1.k();){var i0=K1.l();((i0.io_1/L|0)!==(((i0.io_1+i0.ko_1|0)-1|0)/L|0)||(i0.jo_1/L|0)!==(((i0.jo_1+i0.lo_1|0)-1|0)/L|0))&&(r0=r0+1|0,j4(r0))}G1=r0}var $1=G1,a0=L===32?"3811":"4186";_.f(new S4("baseplate_joint_check",l1===M1?ar():ye(),P5(),l1===M1?""+w(a1,i1)+" Baseplates Joined on Top":""+(M1-l1|0)+" of "+M1+" Baseplate Seams Not Joined",a0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(l1===M1?""+$1+" pieces on top sit across the seams and hold them.":($1>0?"Only "+$1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),M1-l1|0))}}var Z1=0;if(s.xj_1.equals(I2())){for(var e0=0,V1=Array(t);e0<t;)V1[e0]=xr(),e0=e0+1|0;for(var w0=V1,c0=a.j();c0.k();){var g0=c0.l(),B0=g0.io_1+g0.ko_1|0;B0<r&&w0[g0.jo_1].f(B0)}var l0=1;if(l0<r)do{var R0=l0;l0=l0+1|0;var k0=0,v0=0,f0=0;if(f0<t)do{var b0=f0;f0=f0+1|0,w0[b0].r(R0)?(k0=k0+1|0,k0>v0&&(v0=k0)):k0=0}while(f0<t);v0>=4&&(Z1=Z1+1|0)}while(l0<r);var p0=Z1===0?ar():ye(),c2=X_(),$0=Z1===0?"Running-Bond Interlock Verified":""+Z1+" Vertical Shear Seams",d0;Z1===0?d0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":d0=""+Z1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.f(new S4("seam_stagger_check",p0,c2,$0,d0,Z1,Z1>0&&!s.fk_1,"Enforce Seam Stagger"))}else if(s.xj_1.equals(F6())&&u.equals(un())){var L0;n:{var A0;if(O(a,O1)?A0=a.m():A0=!1,A0){L0=0;break n}for(var D0=0,U0=a.j();U0.k();){var N0=U0.l();((N0.io_1/16|0)!==(((N0.io_1+N0.ko_1|0)-1|0)/16|0)||(N0.jo_1/16|0)!==(((N0.jo_1+N0.lo_1|0)-1|0)/16|0))&&(D0=D0+1|0,j4(D0))}L0=D0}var P0=L0;Z1=P0;var m2=P0===0?ar():ye(),b2=X_(),A2=P0===0?"Modular Panel Seams Respected":""+P0+" Plates Cross Frame Seams",S0;P0===0?S0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":S0=""+P0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.f(new S4("module_seam_check",m2,b2,A2,S0,P0,P0>0,"Split at Frame Seams"))}_.f(new S4("collision_check",b===0?ar():q8(),Nm(),b===0?"Zero Collisions & Legal Stud Pitch":""+b+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",b));for(var l2=V(),z0=a.j();z0.k();){var u2=z0.l();u2.qo_1||l2.f(u2)}var I0=l2,L2=I0.m()?ar():q8(),n4=Dm(),y2;I0.m()?y2="100% Real Official Mold \xD7 Color Combos":y2=""+I0.o()+" Unproduced Mold \xD7 Color Parts";var r2=y2,T2;if(I0.m())T2="Every placed element ID & color combination exists in official production records.";else{var E2=E0().in(s);T2="Some selected colors were never produced in "+E0().ip(E2,s)+". Auto-fix substitutes legal production molds or colors."}var u4=T2,C4=I0.o(),r4=!I0.m();_.f(new S4("color_mold_legality",L2,n4,r2,u4,C4,r4,"Fix Illegal Parts"));var s2;if((f==null?null:f.gl_1)!=null)s2=h0();else{for(var z2=V(),F2=l.j();F2.k();){var s4=F2.l();!s4.pg_1.rj_1&&s4.sg_1.equals(h2())&&z2.f(s4)}s2=z2}for(var F4=s2,I4=0,q4=F4.j();q4.k();){var O4=q4.l(),t4=I4;I4=t4+O4.rg_1|0}var G2=I4;if(F4.m())_.f(new S4("rarity_ok",ar(),H_(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var v4=Mn(F4,3).j();v4.k();){var v2=v4.l(),f4=v2.zg_1,Jn="rare_"+v2.qg_1.eh_1,kr=ye(),pr=H_(),x3=v2.qg_1.fh_1+" ("+v2.rg_1+"\xD7 "+E0().jp(v2.pg_1,s)+") is Rare/Retired",Yn;f4!=null?Yn="Est. $"+j3(v2.wg_1)+" ("+j3(v2.ug_1)+"/ea). Swap to Common "+f4.fh_1+" to save ~$"+j3(v2.ah_1)+".":Yn="High secondary-market scarcity increases build cost.";var mr=Yn,xn=f4!=null,fn;f4==null?fn=null:fn="Swap \u2192 "+f4.fh_1;var on=fn;_.f(new S4(Jn,kr,pr,x3,mr,v2.rg_1,xn,on,v2.qg_1.eh_1,f4==null?null:f4.eh_1,v2.ah_1))}var N4;n:{var D4;if(O(_,O1)?D4=_.m():D4=!1,D4){N4=0;break n}for(var V4=0,_n=_.j();_n.k();){var br=_n.l();br.lp_1.equals(q8())&&(V4=V4+1|0,j4(V4))}N4=V4}var e6=N4,hn;n:{var yr;if(O(_,O1)?yr=_.m():yr=!1,yr){hn=0;break n}for(var cn=0,Zn=_.j();Zn.k();){var kt=Zn.l();kt.lp_1.equals(ye())&&(cn=cn+1|0,j4(cn))}hn=cn}var i6=hn,xa=R1((100-w(e6,25)|0)-w(i6,8)|0,20,100);return new la(e6===0&&Z1===0,xa,_,G2,I0.o(),Z1,i.o(),d,p)}function Vp(n,r,t,a,e,i,l,u,s){s=s===o?h0():s;var f=V(),_=1,h=y0();if(!e.m()){var c=J9(n,e,i,l),d=_;_=d+1|0;var g;i.m()?g="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":g="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.f(new In(d,"Assemble Structural Backing",g,"Foundation",!0,e,i,c,Dn(),new rr(0,0,r,t))),Y9(h,e)}if(u.xj_1.equals(I2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,b=Math.max(0,m),y=V(),C=a.j();C.k();){var B=C.l(),I=B.jo_1;b<=I&&I<=p&&y.f(B)}var q=y;if(!q.m()){var A=t-p|0,j=t-b|0,x=_;_=x+1|0,f.f(new In(x,"Brick Courses "+A+"\u2013"+j,"Press firmly to interlock running-bond seams across row "+A+" to "+j,"Rows "+A+"\u2013"+j,!1,q,h0(),J9(n,q,h0(),l),Z9(h),new rr(0,b,r,(p-b|0)+1|0))),Y9(h,q)}p=b-1|0}else{for(var M=r/16,S=Math.ceil(M),T=m0(X1(S),1),D=t/16,R=Math.ceil(D),F=m0(X1(R),1),N=x0(),G=a.j();G.k();){var z=G.l(),X=E(z.oo_1,z.no_1),H=N.t1(X),U;if(H==null){var $=V();N.r2(X,$),U=$}else U=H;var K=U;K.f(z)}var Q=N,Y=0;if(Y<F)do{var Z=Y;Y=Y+1|0;var r1=J2(Cu(65,Z)),n1=0;if(n1<T)n:do{var t1=n1;n1=n1+1|0;var L="Panel "+r1+(t1+1|0),a1=w(t1,16),i1=w(Z,16),l1=r-a1|0,h1=Math.min(16,l1),f1=t-i1|0,p1=Math.min(16,f1),b1=Q.t1(E(Z,t1)),_1=b1??h0();if(_1.m())continue n;for(var m1=x0(),v1=_1.j();v1.k();){var o1=v1.l(),c1=o1.ho_1.eh_1,N1=m1.t1(c1),g1;if(N1==null){var x1=V();m1.r2(c1,x1),g1=x1}else g1=N1;var F1=g1;F1.f(o1)}for(var j1=m1.w1(),I1=lm(l),k1=new H3(I1),w1=q0(j1,k1),Q1=w1.o()>8?3:2,M1=mu(w1,Q1),G1=0,s0=M1.j();s0.k();){var r0=s0.l(),K1=G1;G1=K1+1|0;for(var i0=G0(K1),$1=V(),a0=r0.j();a0.k();){var Z1=a0.l(),e0=Z1.q1();en($1,e0)}for(var V1=$1,w0=V(),c0=r0.j();c0.k();){var g0=c0.l(),B0=J().zk_1.t1(g0.p1()),l0=B0==null?null:B0.fh_1;l0==null||w0.f(l0)}var R0=Z0(w0," + "),k0=_;_=k0+1|0,f.f(new In(k0,L+" \xB7 Pass "+(i0+1|0)+"/"+M1.o(),"Place "+V1.o()+" elements: "+R0,L,!1,V1,h0(),J9(c3,V1,h0(),l),Z9(h),new rr(a1,i1,h1,p1))),Y9(h,V1)}}while(n1<T)}while(Y<F)}for(var v0=u.xj_1.equals(I2()),f0=x0(),b0=s.j();b0.k();){var p0=b0.l(),c2=p0.ap_1,$0=f0.t1(c2),d0;if($0==null){var L0=V();f0.r2(c2,L0),d0=L0}else d0=$0;var A0=d0;A0.f(p0)}for(var D0=f0.w1(),U0=um,N0=new H3(U0),P0=q0(D0,N0),m2=y1(P1(P0,10)),b2=P0.j();b2.k();){for(var A2=b2.l(),S0=A2.p1(),l2=A2.q1(),z0=z1().vp(S0,v0,u.yj_1.ao()!=null),u2=z0.qb(),I0=z0.rb(),L2=new fe(l2),n4=Ua(L2),y2=n4.w1(),r2=y1(P1(y2,10)),T2=y2.j();T2.k();){var E2=T2.l(),u4=E2.p1(),C4=E2.q1(),r4=u4.qb(),s2=u4.rb(),z2=J().co(r4,s2),F2=J().do(r4,s2),s4=new Cn(r4,s2,C4,J().bo(r4,s2),J().kn(r4,s2.eh_1),z2,F2,z2*C4,F2*C4,0);r2.f(s4)}var F4=sm,I4=new H3(F4),q4=q0(r2,I4),O4=E(S0,vm(u2,I0,l2,q4,r,t,h));m2.f(O4)}for(var t4=m2,G2=y1(f.o()+t4.o()|0),v4=V(),v2=t4.j();v2.k();){var f4=v2.l();v0&&f4.zb_1===0&&v4.f(f4)}for(var Jn=v4.j();Jn.k();){var kr=Jn.l();G2.f(kr.ac_1(0))}G2.p(f);for(var pr=V(),x3=t4.j();x3.k();){var Yn=x3.l();v0&&Yn.zb_1===0||pr.f(Yn)}for(var mr=pr.j();mr.k();){var xn=mr.l();G2.f(xn.ac_1(0))}for(var fn=y1(P1(G2,10)),on=0,N4=G2.j();N4.k();){var D4=N4.l(),V4=on;on=V4+1|0;var _n=G0(V4),br=D4.wp_1===(_n+1|0)?D4:D4.gq(_n+1|0);fn.f(br)}return fn}function J9(n,r,t,a){for(var e=x0(),i=r.j();i.k();){var l=i.l(),u=E(l.go_1,l.ho_1),s=e.t1(u),f=(s??0)+1|0;e.r2(u,f)}if(!t.m()){var _=E(V3(),J().al_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var d=e.w1(),g=y1(P1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.p1(),b=p.q1(),y=m.qb(),C=m.rb(),B=J().co(y,C),I=J().do(y,C),q=J().bo(y,C),A=J().kn(y,C.eh_1),j=B*b,x=I*b,M;if(y.rj_1)M=0;else{var S=a.t1(C.eh_1);M=S??0}var T=new Cn(y,C,b,q,A,B,I,j,x,M);g.f(T)}var D=fm,R=new M6(D);return q0(g,R)}function A6(n){this.hq_1=n}v(A6).ha=function(n,r){return this.hq_1(n,r)},v(A6).compare=function(n,r){return this.ha(n,r)},v(A6).h2=function(){return this.hq_1},v(A6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(A6).hashCode=function(){return q1(this.h2())};function x6(n){this.iq_1=n}v(x6).ha=function(n,r){return this.iq_1(n,r)},v(x6).compare=function(n,r){return this.ha(n,r)},v(x6).h2=function(){return this.iq_1},v(x6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(x6).hashCode=function(){return q1(this.h2())};function Gr(n){this.jq_1=n}v(Gr).ha=function(n,r){return this.jq_1(n,r)},v(Gr).compare=function(n,r){return this.ha(n,r)},v(Gr).h2=function(){return this.jq_1},v(Gr).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Gr).hashCode=function(){return q1(this.h2())};function H3(n){this.kq_1=n}v(H3).ha=function(n,r){return this.kq_1(n,r)},v(H3).compare=function(n,r){return this.ha(n,r)},v(H3).h2=function(){return this.kq_1},v(H3).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(H3).hashCode=function(){return q1(this.h2())};function M6(n){this.lq_1=n}v(M6).ha=function(n,r){return this.lq_1(n,r)},v(M6).compare=function(n,r){return this.ha(n,r)},v(M6).h2=function(){return this.lq_1},v(M6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(M6).hashCode=function(){return q1(this.h2())};function nm(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function rm(n){return function(r,t){var a=n,e;a==null?e=null:e=J().zk_1.t1(a.mq(r,t));var i=e;return i??J().al_1}}function i8(n,r,t,a,e,i,l,u,s){if(0<=l&&l<n&&(0<=u&&u<r)){var f=w(w(u,n)+l|0,3);t[f]=bt(t[f]+a*s,0,255),t[f+1|0]=bt(t[f+1|0]+e*s,0,255),t[f+2|0]=bt(t[f+2|0]+i*s,0,255)}}function tm(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function am(n,r){return J().al_1}function qf(n,r,t,a,e,i,l,u,s,f){var _=w(u,n)+l|0,h=w((u+f|0)-1|0,n)+((l+s|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return W;var c=J().zk_1.t1(t[_]),d=c??J().al_1;if(a.fk_1&&!J().kn(Xn(),d.eh_1))return W;r[_]=!0,r[h]=!0;var g=i._v;i._v=g+1|0,e.f(new K4(g,Xn(),d,l,u,s,f,1,l/16|0,u/16|0,J().bo(Xn(),d),J().kn(Xn(),d.eh_1),J().co(Xn(),d),J().do(Xn(),d)))}function em(n,r){var t=n.pg_1.rj_1,a=r.pg_1.rj_1;return u0(t,a)}function im(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,l=r.wg_1;e=u0(i,l)}return e}}function Y9(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.fo_1,i=n.t1(e),l;if(i==null){var u=n.o();n.r2(e,u),l=u}else l=i}return W}function Z9(n){return new ua(n,n.o())}function lm(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),l=i??99;return u0(e,l)}}function um(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function fe(n){this.nq_1=n}v(fe).p2=function(){return this.nq_1.j()},v(fe).oq=function(n){var r=J().zk_1.t1(n.uo_1);return E(n.to_1,r??J().al_1)},v(fe).q2=function(n){return this.oq(n)};function sm(n,r){var t=r.rg_1,a=n.rg_1;return u0(t,a)}function vm(n,r,t,a,e,i,l){return function(u){return new In(u,n,r+" ("+t.o()+" parts)","Frame",!0,h0(),h0(),a,Z9(l),new rr(0,0,e,i))}}function fm(n,r){var t=r.rg_1,a=n.rg_1;return u0(t,a)}function na(){}v(na).pq=function(n,r){if(r.jk_1.vl())return R4.pq(n,r);var t=R1(r.uj_1,16,1024),a=R1(r.vj_1,16,1024),e=Bf(this,r),i=Hp(this,n,t,a,r),l=Kp(this,i,t,a,e,r),u=Cf(this,l,t,a,r.ck_1,r.bk_1);return this.rq(i4.qq(u,t,a,r.jk_1.ul_1),r.jm(t,a))},v(na).sq=function(n){return Bf(this,n)},v(na).tq=function(n,r,t,a){return Cf(this,n,r,t,a.ck_1,a.bk_1)},v(na).rq=function(n,r){return Xp(this,n,R4.uq(r))};var c3;function Eq(){return c3}var jf;function oe(){if(jf)return W;jf=!0,Af=new l8("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),xf=new l8("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),Mf=new l8("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var Af,xf,Mf;function om(){return oe(),[Sf(),_m(),Rf()]}function Q9(){return oe(),V9==null&&(V9=m4(om())),V9}var V9;function l8(n,r,t,a,e,i){W1.call(this,n,r),this.xq_1=t,this.yq_1=a,this.zq_1=e,this.ar_1=i}function Pf(n,r,t){return E0().ip(r,t.li_1)}function K3(n,r){var t;return o3(r,44)||o3(r,34)||o3(r,10)||o3(r,13)?t='"'+Gt(r,'"','""')+'"':t=r,t}function Wn(){n5=this,this.ch_1=te([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,1050),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,326),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,1103),E(65,82),E(49,503),E(10,8),E(9,7),E(236,1062),E(158,158),E(67,80),E(167,1136),E(241,1089)])}v(Wn).br=function(n){var r=this.ch_1.t1(n),t=r??n2().er(n);return t??n},v(Wn).dh=function(n,r){return n.equals(P4())?E0().jp(n,r):this.fr(n)},v(Wn).gr=function(n,r){var t;if(n.equals(P4())){var a=E0().mr(r),e=a==null?null:a.nr_1;t=e??"3024"}else{var i=K2().lr(n);t=i??n.jj_1}return t},v(Wn).fr=function(n){return n.equals(Q3())?"3070":n.jj_1},v(Wn).rr=function(n,r){return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+r.zq_1+".csv"},v(Wn).gi=function(n,r){if(r.m())return n.ui_1;for(var t=n.ui_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.sr())||a.f(i)}return a},v(Wn).tr=function(n,r,t,a){var e=this.gi(n,t),i=S2();switch(r.y1_1){case 0:var l="Part,Color,Quantity,Is Spare";i.s6(l).t6(10);for(var u=e.j();u.k();){var s=u.l(),f=this.br(s.qg_1.eh_1),_=Z0(J1([K3(this,this.gr(s.pg_1,n.li_1)),f.toString(),s.rg_1.toString(),"False"]),",");i.s6(_).t6(10)}break;case 1:var h="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";i.s6(h).t6(10);for(var c=e.j();c.k();){var d=c.l(),g=Z0(J1(["P",K3(this,this.dh(d.pg_1,n.li_1)),K3(this,Pf(this,d.pg_1,n)),d.qg_1.eh_1.toString(),K3(this,n2().ur(d.qg_1)),d.rg_1.toString(),a.yh_1,K3(this,d.sg_1.yr_1),j3(d.vg_1),j3(d.xg_1)]),",");i.s6(g).t6(10)}break;case 2:var k="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";i.s6(k).t6(10);for(var p=e.j();p.k();){var m=p.l(),b=Z0(J1([K3(this,this.dh(m.pg_1,n.li_1)),K3(this,Pf(this,m.pg_1,n)),m.qg_1.eh_1.toString(),K3(this,m.qg_1.fh_1),m.rg_1.toString(),K3(this,m.sg_1.xr_1),j3(m.ug_1),j3(m.wg_1)]),",");i.s6(b).t6(10)}break;default:Rn();break}return i.toString()},v(Wn).dj=function(n,r,t,a,e){return t=t===o?Dn():t,a=a===o?va():a,e===o?this.tr(n,r,t,a):e.tr.call(this,n,r,t,a)},v(Wn).zr=function(n){var r=S2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.mi_1+" x "+n.ni_1+" studs";r.s6(a).t6(10);var e="Style: "+n.li_1.xj_1.cs_1;r.s6(e).t6(10);var i="Backing: "+n.li_1.yj_1.xn_1;r.s6(i).t6(10);var l="Engineering Legality: "+(n.si_1.gs_1?"100% LEGAL":"Needs Review")+" ("+n.si_1.hs_1+"/100)";r.s6(l).t6(10);var u="Total Pieces: "+n.vi_1.rk_1+" ("+n.vi_1.sk_1+" unique lots)";r.s6(u).t6(10);var s="Estimated Cost (Pick a Brick New): $"+j3(n.vi_1.kk_1);r.s6(s).t6(10);var f="Estimated Cost (BrickLink Market): $"+j3(n.vi_1.lk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.ui_1.j();h.k();){var c=h.l(),d="- "+this.dh(c.pg_1,n.li_1)+" ("+E0().ps(c.pg_1,n.li_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+j3(c.wg_1)+" ["+c.sg_1.yr_1+"]";r.s6(d).t6(10)}return r.toString()};var n5;function $3(){return n5==null&&new Wn,n5}function Sf(){return oe(),Af}function _m(){return oe(),xf}function Rf(){return oe(),Mf}function u8(n,r){var t=an("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:dv(a);return e??0}function J3(n){this.qs_1=n}v(J3).ha=function(n,r){return this.qs_1(n,r)},v(J3).compare=function(n,r){return this.ha(n,r)},v(J3).h2=function(){return this.qs_1},v(J3).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(J3).hashCode=function(){return q1(this.h2())};function Y3(n){this.rs_1=n}v(Y3).ha=function(n,r){return this.rs_1(n,r)},v(Y3).compare=function(n,r){return this.ha(n,r)},v(Y3).h2=function(){return this.rs_1},v(Y3).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Y3).hashCode=function(){return q1(this.h2())};function hm(n,r){var t=H0(n,"flash")&&!H0(n,"lite")?0:H0(n,"flash")?1:2,a=H0(r,"flash")&&!H0(r,"lite")?0:H0(r,"flash")?1:2;return u0(t,a)}function cm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=H0(r,"preview")||H0(r,"exp")?1:0,l=H0(t,"preview")||H0(t,"exp")?1:0;e=u0(i,l)}return e}}function dm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=u8(d3(),t),l=u8(d3(),r);e=u0(i,l)}return e}}function wm(n,r){var t=H0(n,"preview")?1:0,a=H0(r,"preview")?1:0;return u0(t,a)}function gm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=u8(d3(),t),l=u8(d3(),r);e=u0(i,l)}return e}}function km(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=H0(r,"flash")?0:1,l=H0(t,"flash")?0:1;e=u0(i,l)}return e}}function P6(){r5=this,this.ss_1=J1(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}v(P6).ts=function(n,r){for(var t=l6(n),a=V(),e=t.j();e.k();){var i=e.l(),l;if(i!==r&&s3(i,"gemini")){var u=d3().ss_1,s;n:{var f;if(O(u,O1)?f=u.m():f=!1,f){s=!0;break n}for(var _=u.j();_.k();){var h=_.l();if(H0(i,h)){s=!1;break n}}s=!0}l=s}else l=!1;l&&a.f(i)}for(var c=V(),d=a.j();d.k();){var g=d.l();(H0(g,"flash")||H0(g,"pro"))&&c.f(g)}var k=c,p=hm,m=new J3(p),b=cm(m),y=new J3(b),C=dm(y),B=new J3(C),I=q0(k,B);return Mn($2(Q2(r),I),4)},v(P6).us=function(n){for(var r=l6(n),t=V(),a=r.j();a.k();){var e=a.l();s3(e,"gemini")&&H0(e,"image")&&t.f(e)}var i=t,l=wm,u=new Y3(l),s=gm(u),f=new Y3(s),_=km(f),h=new Y3(_);return Mn(q0(i,h),3)},v(P6).vs=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!H0(a,"api key");break;default:t=!1;break}return t},v(P6).ws=function(n){var r=an("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=wv(a.fa().n(1)),i=Y0(a.fa().n(2)),l=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&l===5&&H0(n,"flash")?'{"thinkingBudget":0}':e===2&&l===5?'{"thinkingBudget":128}':null},v(P6).xs=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&Lr("per[ _-]?day|free_tier|limit: 0",Tr()).e9(r))return null;var t=an('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:dv(e),l=li((i??(n===429?10:4))*1e3),u=Z2(l,C0(500)),s;return S3(u,new e1(4e4,0))<=0?s=u:s=null,s};var r5;function d3(){return r5==null&&new P6,r5}function t5(){a5=this,this.ys_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.zs_1=Lr("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",Tr()),this.at_1=Lr("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",Tr()),this.bt_1=Lr("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",Tr()),this.ct_1=Lr("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",Tr()),this.dt_1=Lr("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",Tr()),this.et_1=Lr("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",Tr())}v(t5).ft=function(n){var r=u1(b4(P2(n)?n:d1()));if(C1(r)===0)return!1;var t=s3(r,"can you",!0)||s3(r,"could you",!0);if(!t&&this.zs_1.e9(r))return!1;var a=Lr("^(can|could) you\\s+",Tr()).h9(r,""),e=this.ct_1.g9(a),i=e==null?null:e.fa(),l=i==null?null:i.n(1);return this.at_1.e9(a)||l!=null&&!this.dt_1.e9(l)||this.bt_1.e9(a)||this.et_1.e9(a)};var a5;function pm(){return a5==null&&new t5,a5}var Lf;function _e(){if(Lf)return W;Lf=!0,Tf=new s8("COMMON",0,"Common \xB7 Pick a Brick","Common"),Ff=new s8("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),Of=new s8("RARE_RETIRED",2,"Rare / Retired","Rare")}var Tf,Ff,Of;function mm(){return _e(),[M0(),X0(),h2()]}function bm(){return _e(),e5==null&&(e5=m4(mm())),e5}var e5;function s8(n,r,t,a){W1.call(this,n,r),this.xr_1=t,this.yr_1=a}function S1(n,r,t,a,e,i,l,u,s,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=l,this.lh_1=u,this.mh_1=s,this.nh_1=f,this.oh_1=rn(Et(Na(this.gh_1,16),new e1(255,0))),this.ph_1=rn(Et(Na(this.gh_1,8),new e1(255,0))),this.qh_1=rn(Et(this.gh_1,new e1(255,0)));var _=Z3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}v(S1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},v(S1).hashCode=function(){var n=this.eh_1;return n=w(n,31)+w2(this.fh_1)|0,n=w(n,31)+this.gh_1.hashCode()|0,n=w(n,31)+this.hh_1.hashCode()|0,n=w(n,31)+Q0(this.ih_1)|0,n=w(n,31)+M2(this.jh_1)|0,n=w(n,31)+M2(this.kh_1)|0,n=w(n,31)+M2(this.lh_1)|0,n=w(n,31)+M2(this.mh_1)|0,n=w(n,31)+M2(this.nh_1)|0,n},v(S1).equals=function(n){return this===n?!0:!(!(n instanceof S1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!tn(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!s1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var Nf;function Un(){if(Nf)return W;Nf=!0,Df=new w3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),zf=new w3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),Gf=new w3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),Wf=new w3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),Uf=new w3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),Xf=new w3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),Hf=new w3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),Kf=new w3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),$f=new w3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var Df,zf,Gf,Wf,Uf,Xf,Hf,Kf,$f;function ym(){return Un(),[ta(),jm(),Am(),f8(),xm(),Mm(),Pm(),Sm(),__()]}function S6(){return Un(),i5==null&&(i5=m4(ym())),i5}var i5;function w3(n,r,t,a){W1.call(this,n,r),this.it_1=t,this.jt_1=a}var Jf;function H1(){if(Jf)return W;Jf=!0,Yf=new Y1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),Zf=new Y1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),Qf=new Y1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),Vf=new Y1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),no=new Y1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),ro=new Y1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),to=new Y1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),ao=new Y1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),eo=new Y1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),io=new Y1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),lo=new Y1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),uo=new Y1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),so=new Y1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),vo=new Y1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),fo=new Y1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),oo=new Y1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),_o=new Y1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),ho=new Y1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),co=new Y1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),wo=new Y1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),go=new Y1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),ko=new Y1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),po=new Y1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),mo=new Y1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),bo=new Y1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),yo=new Y1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),Eo=new Y1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),Bo=new Y1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),Co=new Y1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),Io=new Y1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),qo=new Y1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),jo=new Y1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),Ao=new Y1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),xo=new Y1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),Mo=new Y1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),Po=new Y1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),So=new Y1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),Ro=new Y1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),Lo=new Y1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),To=new Y1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),Fo=new Y1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),Oo=new Y1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),No=new Y1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),Do=new Y1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),zo=new Y1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),Go=new Y1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),Wo=new Y1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),Uo=new Y1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),Xo=new Y1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),Ho=new Y1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),Ko=new Y1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var Yf,Zf,Qf,Vf,no,ro,to,ao,eo,io,lo,uo,so,vo,fo,oo,_o,ho,co,wo,go,ko,po,mo,bo,yo,Eo,Bo,Co,Io,qo,jo,Ao,xo,Mo,Po,So,Ro,Lo,To,Fo,Oo,No,Do,zo,Go,Wo,Uo,Xo,Ho,Ko;function Em(){return H1(),[o8(),aa(),L6(),Q3(),Xn(),_8(),we(),g3(),ge(),h8(),T6(),ke(),c5(),c8(),d8(),V3(),d5(),w5(),w8(),pe(),h_(),c_(),g8(),g5(),d_(),w_(),k5(),k8(),p5(),m5(),b5(),p8(),g_(),ea(),P4(),y5(),E5(),m8(),B5(),C5(),k_(),p_(),m_(),b_(),y_(),Rm(),b8(),y8(),E_(),B_(),C_()]}function $o(){return H1(),l5==null&&(l5=m4(Em())),l5}var l5;function Y1(n,r,t,a,e,i,l,u,s,f,_,h,c){W1.call(this,n,r),this.jj_1=t,this.kj_1=a,this.lj_1=e,this.mj_1=i,this.nj_1=l,this.oj_1=u,this.pj_1=s,this.qj_1=f,this.rj_1=_,this.sj_1=h,this.tj_1=c}var Jo;function ra(){if(Jo)return W;Jo=!0,Yo=new ce("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",o8()),Zo=new ce("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",aa()),Qo=new ce("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",L6()),Vo=new ce("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",ge())}var Yo,Zo,Qo,Vo;function Bm(){return ra(),[nr(),I5(),F6(),I2()]}function he(){return ra(),u5==null&&(u5=m4(Bm())),u5}var u5;function ce(n,r,t,a,e,i){W1.call(this,n,r),this.cs_1=t,this.ds_1=a,this.es_1=e,this.fs_1=i}var n_;function Wr(){if(n_)return W;n_=!0,r_=new R6("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),t_=new R6("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),a_=new R6("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),e_=new R6("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),i_=new R6("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),s5==null&&new l_}var r_,t_,a_,e_,i_;function l_(){s5=this,this.kt_1=J1([Hn(),un(),q5(),I_(),me()])}var s5;function Cm(){return Wr(),s5}function Im(){return Wr(),[Hn(),un(),q5(),me(),I_()]}function u_(){return Wr(),v5==null&&(v5=m4(Im())),v5}var v5;function R6(n,r,t,a,e){W1.call(this,n,r),this.xn_1=t,this.yn_1=a,this.zn_1=e}v(R6).ao=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var s_;function de(){if(s_)return W;s_=!0,v_=new v8("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),f_=new v8("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),o_=new v8("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var v_,f_,o_;function qm(){return de(),[j5(),E8(),B8()]}function f5(){return de(),o5==null&&(o5=m4(qm())),o5}var o5;function v8(n,r,t,a,e){W1.call(this,n,r),this.nt_1=t,this.ot_1=a,this.pt_1=e}function Bn(){_5=this,this.wk_1=J1([new S1(1,"White",new e1(-723724,0),M0(),1,!0,!0,!0,!0,!0),new S1(11,"Black",new e1(-14996940,0),M0(),1,!0,!0,!0,!0,!0),new S1(86,"Light Bluish Gray",new e1(-6249047,0),M0(),1,!0,!0,!0,!1,!1),new S1(85,"Dark Bluish Gray",new e1(-9671064,0),M0(),1.05,!0,!0,!0,!1,!1),new S1(5,"Bright Red",new e1(-3597815,0),M0(),1,!0,!0,!1,!1,!0),new S1(3,"Bright Yellow",new e1(-864969,0),M0(),1,!0,!0,!1,!1,!0),new S1(7,"Bright Blue",new e1(-16755265,0),M0(),1,!0,!0,!1,!1,!0),new S1(6,"Bright Green",new e1(-14452671,0),M0(),1.05,!0,!0,!1,!0,!1),new S1(4,"Bright Orange",new e1(-95720,0),M0(),1.1,!0,!1,!1,!1,!0),new S1(2,"Tan",new e1(-1782370,0),M0(),1.05,!0,!1,!1,!0,!1),new S1(88,"Reddish Brown",new e1(-10999278,0),M0(),1.05,!0,!1,!1,!0,!1),new S1(34,"Lime",new e1(-4462325,0),M0(),1.1,!0,!1,!1,!0,!0),new S1(156,"Medium Azure",new e1(-13193537,0),M0(),1.15,!0,!1,!1,!1,!0),new S1(63,"Dark Blue",new e1(-16108445,0),M0(),1.15,!0,!1,!1,!1,!0),new S1(59,"Dark Red",new e1(-9302513,0),M0(),1.15,!0,!1,!1,!0,!1),new S1(69,"Dark Tan",new e1(-6976909,0),M0(),1.15,!0,!1,!1,!0,!1),new S1(80,"Dark Green",new e1(-15186382,0),M0(),1.15,!0,!1,!1,!0,!1),new S1(110,"Bright Light Orange",new e1(-476355,0),M0(),1.15,!0,!1,!1,!0,!0),new S1(150,"Medium Nougat",new e1(-3379158,0),M0(),1.15,!0,!1,!1,!0,!1),new S1(120,"Dark Brown",new e1(-13295360,0),M0(),1.15,!0,!1,!1,!0,!1),new S1(42,"Medium Blue",new e1(-10841125,0),M0(),1.15,!0,!1,!1,!1,!0),new S1(71,"Magenta",new e1(-7194248,0),M0(),1.2,!0,!1,!1,!1,!0),new S1(104,"Bright Pink",new e1(-1790520,0),M0(),1.2,!0,!1,!1,!1,!0),new S1(89,"Dark Purple",new e1(-12634479,0),M0(),1.2,!0,!1,!1,!1,!0),new S1(39,"Dark Turquoise",new e1(-16740453,0),X0(),1.75,!0,!1,!1,!0,!0),new S1(220,"Coral",new e1(-38513,0),X0(),1.8,!0,!1,!1,!0,!0),new S1(153,"Dark Azure",new e1(-16282679,0),X0(),1.6,!0,!1,!1,!1,!0),new S1(105,"Bright Light Blue",new e1(-6306839,0),X0(),1.65,!0,!1,!1,!1,!0),new S1(103,"Bright Light Yellow",new e1(-4038,0),X0(),1.65,!0,!1,!1,!1,!0),new S1(48,"Sand Green",new e1(-6243156,0),X0(),1.85,!0,!1,!1,!0,!1),new S1(55,"Sand Blue",new e1(-10455903,0),X0(),1.85,!0,!1,!1,!0,!1),new S1(155,"Olive Green",new e1(-6579622,0),X0(),1.8,!0,!1,!1,!0,!1),new S1(154,"Lavender",new e1(-1976851,0),X0(),1.75,!0,!1,!1,!1,!0),new S1(157,"Medium Lavender",new e1(-5474118,0),X0(),1.75,!0,!1,!1,!1,!0),new S1(152,"Light Aqua",new e1(-5389376,0),X0(),1.8,!0,!1,!1,!0,!1),new S1(28,"Nougat",new e1(-3108504,0),X0(),1.85,!0,!1,!1,!0,!1),new S1(90,"Light Nougat",new e1(-600141,0),X0(),1.9,!0,!1,!1,!0,!1),new S1(36,"Bright Yellowish Green",new e1(-11821238,0),X0(),1.6,!0,!1,!1,!0,!1),new S1(115,"Pearl Gold",new e1(-5603538,0),X0(),1.95,!0,!1,!1,!0,!1),new S1(95,"Flat Silver",new e1(-7764088,0),X0(),1.7,!1,!1,!0,!1,!1),new S1(68,"Dark Orange",new e1(-5679872,0),X0(),1.75,!0,!1,!1,!0,!1),new S1(47,"Dark Pink",new e1(-3641184,0),X0(),1.75,!0,!1,!1,!1,!0),new S1(54,"Sand Purple",new e1(-8102268,0),h2(),9.5,!1,!1,!1,!1,!1),new S1(72,"Maersk Blue",new e1(-13266237,0),h2(),11.2,!1,!1,!1,!1,!1),new S1(25,"Salmon",new e1(-888738,0),h2(),8.4,!1,!1,!1,!1,!1),new S1(73,"Medium Violet",new e1(-7106076,0),h2(),7.8,!1,!1,!1,!1,!1),new S1(21,"Chrome Gold",new e1(-4479683,0),h2(),16.5,!1,!1,!1,!1,!1),new S1(99,"Very Light Bluish Gray",new e1(-1645600,0),h2(),6.2,!1,!1,!0,!1,!1)]),this.xk_1=J1([new S1(77,"Pearl Titanium",new e1(-12698567,0),X0(),1.8,!1,!1,!1,!1,!1),new S1(65,"Metallic Gold",new e1(-2380748,0),X0(),1.8,!1,!1,!1,!1,!1),new S1(49,"Very Light Gray",new e1(-1645606,0),h2(),4,!1,!1,!1,!1,!1),new S1(10,"Dark Gray",new e1(-9605540,0),h2(),3,!1,!1,!1,!1,!1),new S1(9,"Light Gray",new e1(-6577763,0),h2(),3,!1,!1,!1,!1,!1),new S1(236,"Vibrant Yellow",new e1(-1320960,0),X0(),1.8,!1,!1,!1,!1,!1),new S1(158,"Yellowish Green",new e1(-2101595,0),X0(),1.7,!1,!1,!1,!1,!1),new S1(67,"Metallic Silver",new e1(-5920332,0),X0(),1.8,!1,!1,!1,!1,!1),new S1(167,"Reddish Orange",new e1(-3519477,0),X0(),1.8,!1,!1,!1,!1,!1),new S1(241,"Warm Tan",new e1(-3366029,0),X0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=$2(this.wk_1,this.xk_1),t=m0(P1(r,10),16),a=pn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.yk_1=a;for(var u=this,s=K2().qt(this.yk_1.u1()),f=m0(P1(s,10),16),_=pn(f),h=s.j();h.k();){var c=h.l(),d=c.eh_1;_.r2(d,c)}u.zk_1=Fv(this.yk_1,_),this.al_1=X2(this.zk_1,11),this.bl_1=X2(this.zk_1,85);for(var g=this,k=xr(),p=J1([54,72,25,73,21,99]),m=p.j();m.k();){var b=m.l();k.f(E(o8(),b)),k.f(E(g3(),b)),k.f(E(we(),b)),k.f(E(T6(),b)),k.f(E(ke(),b))}k.f(E(Q3(),21)),k.f(E(Xn(),21)),k.f(E(_8(),21)),k.f(E(ge(),21)),k.f(E(h8(),21)),k.f(E(g3(),220)),k.f(E(T6(),220)),k.f(E(g3(),154)),k.f(E(T6(),154)),k.f(E(g3(),152)),k.f(E(g3(),95)),k.f(E(ke(),95)),k.f(E(T6(),115)),k.f(E(g3(),90)),g.cl_1=k.y3()}v(Bn).rt=function(){for(var n=this,r=K2().qt(this.yk_1.u1()),t=m0(P1(r,10),16),a=pn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.zk_1=Fv(this.yk_1,a)},v(Bn).st=function(n){var r=this.yk_1;return(O(r,o0)?r:d1()).r1(n)},v(Bn).kn=function(n,r){if(n.equals(c8())||n.equals(V3()))return r===11;if(n.equals(d8()))return _r().xl_1.r(r);if(n.equals(y5()))return _r().yl_1.r(r);if(n.equals(c5()))return _r().wl_1.r(r);if(n.equals(P4()))return!0;var t=K2().tt(n);return t!=null?t.r(r):!this.cl_1.r(E(n,r))},v(Bn).ut=function(n){var r;switch(n.y1_1){case 0:for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(h2())||a.f(i)}r=a;break;case 1:for(var l=this.wk_1,u=V(),s=l.j();s.k();){var f=s.l();f.jh_1&&u.f(f)}r=u;break;case 2:for(var _=this.wk_1,h=V(),c=_.j();c.k();){var d=c.l();d.hh_1.equals(M0())&&h.f(d)}r=h;break;case 3:r=this.wk_1;break;case 4:for(var g=this.wk_1,k=V(),p=g.j();p.k();){var m=p.l();m.kh_1&&k.f(m)}r=k;break;case 5:for(var b=this.wk_1,y=V(),C=b.j();C.k();){var B=C.l();B.lh_1&&!B.hh_1.equals(h2())&&y.f(B)}r=y;break;case 6:for(var I=this.wk_1,q=V(),A=I.j();A.k();){var j=A.l();j.mh_1&&q.f(j)}r=q;break;case 7:for(var x=this.wk_1,M=V(),S=x.j();S.k();){var T=S.l();T.nh_1&&M.f(T)}r=M;break;case 8:for(var D=this.wk_1,R=V(),F=D.j();F.k();){var N=F.l();N.hh_1.equals(h2())||R.f(N)}r=R;break;default:Rn();break}return r},v(Bn).bo=function(n,r){return n.rj_1?M0():!this.kn(n,r.eh_1)||r.hh_1.equals(h2())||r.hh_1.equals(X0())&&w(n.mj_1,n.nj_1)>=4?h2():r.hh_1},v(Bn).co=function(n,r){if(n.rj_1)return n.sj_1;var t=r.hh_1.equals(h2())&&w(n.mj_1,n.nj_1)>=2?1.35:1;return u6(n.sj_1*r.ih_1*t,.04)},v(Bn).do=function(n,r){if(n.rj_1)return n.tj_1;var t=r.hh_1.equals(h2())&&w(n.mj_1,n.nj_1)>=2?1.45:1;return u6(n.tj_1*r.ih_1*t,.02)},v(Bn).hp=function(n,r){for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(M0())&&J().kn(r,i.eh_1)&&a.f(i)}var l=a,u;n:{var s=l.j();if(!s.k()){u=null;break n}var f=s.l();if(!s.k()){u=f;break n}var _=f,h=J().un(n,_);do{var c=s.l(),d=J().un(n,c);f2(h,d)>0&&(f=c,h=d)}while(s.k());u=f}var g=u;return g??this.al_1},v(Bn).un=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},v(Bn).tn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,l=t-a.th_1,u=e*e+i*i+l*l;return Math.sqrt(u)};var _5;function J(){return _5==null&&new Bn,_5}function Z3(n,r,t){var a=n/255,e=r/255,i=t/255,l;if(a>.04045){var u=(a+.055)/1.055;l=Math.pow(u,2.4)}else l=a/12.92;a=l;var s;if(e>.04045){var f=(e+.055)/1.055;s=Math.pow(f,2.4)}else s=e/12.92;e=s;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,d=(a*.2126729+e*.7151522+i*.072175)/1,g=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=h5(c),p=h5(d),m=h5(g),b=116*p-16,y=500*(k-p),C=200*(p-m);return new Float32Array([b,y,C])}function h5(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function M0(){return _e(),Tf}function X0(){return _e(),Ff}function h2(){return _e(),Of}function ta(){return Un(),Df}function jm(){return Un(),zf}function Am(){return Un(),Gf}function f8(){return Un(),Wf}function xm(){return Un(),Uf}function Mm(){return Un(),Xf}function Pm(){return Un(),Hf}function Sm(){return Un(),Kf}function __(){return Un(),$f}function o8(){return H1(),Yf}function aa(){return H1(),Zf}function L6(){return H1(),Qf}function Q3(){return H1(),Vf}function Xn(){return H1(),no}function _8(){return H1(),ro}function we(){return H1(),to}function g3(){return H1(),ao}function ge(){return H1(),eo}function h8(){return H1(),io}function T6(){return H1(),lo}function ke(){return H1(),uo}function c5(){return H1(),so}function c8(){return H1(),vo}function d8(){return H1(),fo}function V3(){return H1(),oo}function d5(){return H1(),_o}function w5(){return H1(),ho}function w8(){return H1(),co}function pe(){return H1(),wo}function h_(){return H1(),go}function c_(){return H1(),ko}function g8(){return H1(),po}function g5(){return H1(),mo}function d_(){return H1(),bo}function w_(){return H1(),yo}function k5(){return H1(),Eo}function k8(){return H1(),Bo}function p5(){return H1(),Co}function m5(){return H1(),Io}function b5(){return H1(),qo}function p8(){return H1(),jo}function g_(){return H1(),Ao}function ea(){return H1(),xo}function P4(){return H1(),Mo}function y5(){return H1(),Po}function E5(){return H1(),So}function m8(){return H1(),Ro}function B5(){return H1(),Lo}function C5(){return H1(),To}function k_(){return H1(),Fo}function p_(){return H1(),Oo}function m_(){return H1(),No}function b_(){return H1(),Do}function y_(){return H1(),zo}function Rm(){return H1(),Go}function b8(){return H1(),Wo}function y8(){return H1(),Uo}function E_(){return H1(),Xo}function B_(){return H1(),Ho}function C_(){return H1(),Ko}function nr(){return ra(),Yo}function I5(){return ra(),Zo}function F6(){return ra(),Qo}function I2(){return ra(),Vo}function Hn(){return Wr(),r_}function un(){return Wr(),t_}function q5(){return Wr(),a_}function me(){return Wr(),e_}function I_(){return Wr(),i_}function j5(){return de(),v_}function E8(){return de(),f_}function B8(){return de(),o_}function q_(){A5=this,this.vt_1=J1([new e4("16\xD716",16,16,"Mini"),new e4("24\xD724",24,24,"Compact"),new e4("32\xD732",32,32,"Standard"),new e4("48\xD748",48,48,"Art Wall"),new e4("32\xD748",32,48,"Portrait"),new e4("48\xD732",48,32,"Wide"),new e4("64\xD764",64,64,"Gallery"),new e4("96\xD796",96,96,"Grand"),new e4("128\xD7128",128,128,"Huge"),new e4("256\xD7256",256,256,"Wall"),new e4("512\xD7512",512,512,"Giant"),new e4("1024\xD71024",1024,1024,"Max")])}var A5;function j_(){return A5==null&&new q_,A5}function e4(n,r,t,a){j_(),this.wt_1=n,this.xt_1=r,this.yt_1=t,this.zt_1=a}v(e4).toString=function(){return"SizePreset(label="+this.wt_1+", widthStuds="+this.xt_1+", heightStuds="+this.yt_1+", tag="+this.zt_1+")"},v(e4).hashCode=function(){var n=w2(this.wt_1);return n=w(n,31)+this.xt_1|0,n=w(n,31)+this.yt_1|0,n=w(n,31)+w2(this.zt_1)|0,n},v(e4).equals=function(n){return this===n?!0:!(!(n instanceof e4)||this.wt_1!==n.wt_1||this.xt_1!==n.xt_1||this.yt_1!==n.yt_1||this.zt_1!==n.zt_1)};function H4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?nr():a,e=e===o?Hn():e,i=i===o?ta():i,l=l===o?Dn():l,u=u===o?ae():u,s=s===o?8:s,f=f===o?!0:f,_=_===o?E8():_,h=h===o?!0:h,c=c===o?0:c,d=d===o?1.08:d,g=g===o?1.12:g,k=k===o?qn().au_1:k,this.uj_1=n,this.vj_1=r,this.wj_1=t,this.xj_1=a,this.yj_1=e,this.zj_1=i,this.ak_1=l,this.bk_1=u,this.ck_1=s,this.dk_1=f,this.ek_1=_,this.fk_1=h,this.gk_1=c,this.hk_1=d,this.ik_1=g,this.jk_1=k}v(H4).gu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return new H4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k)},v(H4).jm=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p){return n=n===o?this.uj_1:n,r=r===o?this.vj_1:r,t=t===o?this.wj_1:t,a=a===o?this.xj_1:a,e=e===o?this.yj_1:e,i=i===o?this.zj_1:i,l=l===o?this.ak_1:l,u=u===o?this.bk_1:u,s=s===o?this.ck_1:s,f=f===o?this.dk_1:f,_=_===o?this.ek_1:_,h=h===o?this.fk_1:h,c=c===o?this.gk_1:c,d=d===o?this.hk_1:d,g=g===o?this.ik_1:g,k=k===o?this.jk_1:k,p===o?this.gu(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k):p.gu.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k)},v(H4).toString=function(){return"MosaicConfig(widthStuds="+this.uj_1+", heightStuds="+this.vj_1+", lockAspectRatio="+this.wj_1+", buildStyle="+this.xj_1.toString()+", backingSystem="+this.yj_1.toString()+", palettePreset="+this.zj_1.toString()+", disabledColorIds="+u1(this.ak_1)+", forcedColorSwaps="+u1(this.bk_1)+", colorTolerance="+this.ck_1+", ditheringEnabled="+this.dk_1+", rarityPreference="+this.ek_1.toString()+", enforceLegalConnections="+this.fk_1+", brightness="+this.gk_1+", contrast="+this.hk_1+", saturation="+this.ik_1+", extras="+this.jk_1.toString()+")"},v(H4).hashCode=function(){var n=this.uj_1;return n=w(n,31)+this.vj_1|0,n=w(n,31)+M2(this.wj_1)|0,n=w(n,31)+this.xj_1.hashCode()|0,n=w(n,31)+this.yj_1.hashCode()|0,n=w(n,31)+this.zj_1.hashCode()|0,n=w(n,31)+q1(this.ak_1)|0,n=w(n,31)+q1(this.bk_1)|0,n=w(n,31)+Q0(this.ck_1)|0,n=w(n,31)+M2(this.dk_1)|0,n=w(n,31)+this.ek_1.hashCode()|0,n=w(n,31)+M2(this.fk_1)|0,n=w(n,31)+Q0(this.gk_1)|0,n=w(n,31)+Q0(this.hk_1)|0,n=w(n,31)+Q0(this.ik_1)|0,n=w(n,31)+this.jk_1.hashCode()|0,n},v(H4).equals=function(n){return this===n?!0:!(!(n instanceof H4)||this.uj_1!==n.uj_1||this.vj_1!==n.vj_1||this.wj_1!==n.wj_1||!this.xj_1.equals(n.xj_1)||!this.yj_1.equals(n.yj_1)||!this.zj_1.equals(n.zj_1)||!s1(this.ak_1,n.ak_1)||!s1(this.bk_1,n.bk_1)||!s1(this.ck_1,n.ck_1)||this.dk_1!==n.dk_1||!this.ek_1.equals(n.ek_1)||this.fk_1!==n.fk_1||!s1(this.gk_1,n.gk_1)||!s1(this.hk_1,n.hk_1)||!s1(this.ik_1,n.ik_1)||!this.jk_1.equals(n.jk_1))};function K4(n,r,t,a,e,i,l,u,s,f,_,h,c,d){this.fo_1=n,this.go_1=r,this.ho_1=t,this.io_1=a,this.jo_1=e,this.ko_1=i,this.lo_1=l,this.mo_1=u,this.no_1=s,this.oo_1=f,this.po_1=_,this.qo_1=h,this.ro_1=c,this.so_1=d}v(K4).toString=function(){return"PlacedPiece(id="+this.fo_1+", part="+this.go_1.toString()+", color="+this.ho_1.toString()+", x="+this.io_1+", y="+this.jo_1+", width="+this.ko_1+", height="+this.lo_1+", layer="+this.mo_1+", moduleCol="+this.no_1+", moduleRow="+this.oo_1+", rarityTier="+this.po_1.toString()+", isColorLegal="+this.qo_1+", pabUnitPrice="+this.ro_1+", blUnitPrice="+this.so_1+")"},v(K4).hashCode=function(){var n=this.fo_1;return n=w(n,31)+this.go_1.hashCode()|0,n=w(n,31)+this.ho_1.hashCode()|0,n=w(n,31)+this.io_1|0,n=w(n,31)+this.jo_1|0,n=w(n,31)+this.ko_1|0,n=w(n,31)+this.lo_1|0,n=w(n,31)+this.mo_1|0,n=w(n,31)+this.no_1|0,n=w(n,31)+this.oo_1|0,n=w(n,31)+this.po_1.hashCode()|0,n=w(n,31)+M2(this.qo_1)|0,n=w(n,31)+Q0(this.ro_1)|0,n=w(n,31)+Q0(this.so_1)|0,n},v(K4).equals=function(n){return this===n?!0:!(!(n instanceof K4)||this.fo_1!==n.fo_1||!this.go_1.equals(n.go_1)||!this.ho_1.equals(n.ho_1)||this.io_1!==n.io_1||this.jo_1!==n.jo_1||this.ko_1!==n.ko_1||this.lo_1!==n.lo_1||this.mo_1!==n.mo_1||this.no_1!==n.no_1||this.oo_1!==n.oo_1||!this.po_1.equals(n.po_1)||this.qo_1!==n.qo_1||!s1(this.ro_1,n.ro_1)||!s1(this.so_1,n.so_1))};function Kn(n,r,t,a){a=a===o?V3():a,this.hu_1=n,this.iu_1=r,this.ju_1=t,this.ku_1=a}v(Kn).toString=function(){return"TechnicPinConnection(xStud="+this.hu_1+", yStud="+this.iu_1+", isHorizontalSeam="+this.ju_1+", part="+this.ku_1.toString()+")"},v(Kn).hashCode=function(){var n=Q0(this.hu_1);return n=w(n,31)+Q0(this.iu_1)|0,n=w(n,31)+M2(this.ju_1)|0,n=w(n,31)+this.ku_1.hashCode()|0,n},v(Kn).equals=function(n){return this===n?!0:!(!(n instanceof Kn)||!s1(this.hu_1,n.hu_1)||!s1(this.iu_1,n.iu_1)||this.ju_1!==n.ju_1||!this.ku_1.equals(n.ku_1))};var A_;function x5(){if(A_)return W;A_=!0,x_=new C8("PASS",0),M_=new C8("WARNING",1),P_=new C8("ERROR",2)}var x_,M_,P_;function C8(n,r){W1.call(this,n,r)}var S_;function ia(){if(S_)return W;S_=!0,R_=new O6("FOUNDATION",0,"Foundation & Support"),L_=new O6("TECHNIC_JOINTS",1,"Technic Pin Joints"),T_=new O6("SEAM_STAGGER",2,"Seam Interlocking"),F_=new O6("COLLISION_TOLERANCE",3,"Geometry & Stress"),O_=new O6("COLOR_LEGALITY",4,"Official Mold & Color"),N_=new O6("RARITY_COST",5,"Rarity & Cost Impact")}var R_,L_,T_,F_,O_,N_;function O6(n,r,t){W1.call(this,n,r),this.nu_1=t}function S4(n,r,t,a,e,i,l,u,s,f,_){i=i===o?0:i,l=l===o?!1:l,u=u===o?null:u,s=s===o?null:s,f=f===o?null:f,_=_===o?0:_,this.kp_1=n,this.lp_1=r,this.mp_1=t,this.np_1=a,this.op_1=e,this.pp_1=i,this.qp_1=l,this.rp_1=u,this.sp_1=s,this.tp_1=f,this.up_1=_}v(S4).toString=function(){return"ValidationIssue(id="+this.kp_1+", severity="+this.lp_1.toString()+", category="+this.mp_1.toString()+", title="+this.np_1+", detail="+this.op_1+", affectedCount="+this.pp_1+", canAutoFix="+this.qp_1+", suggestedFixLabel="+this.rp_1+", sourceColorId="+this.sp_1+", suggestedColorId="+this.tp_1+", estimatedSavingsUsd="+this.up_1+")"},v(S4).hashCode=function(){var n=w2(this.kp_1);return n=w(n,31)+this.lp_1.hashCode()|0,n=w(n,31)+this.mp_1.hashCode()|0,n=w(n,31)+w2(this.np_1)|0,n=w(n,31)+w2(this.op_1)|0,n=w(n,31)+this.pp_1|0,n=w(n,31)+M2(this.qp_1)|0,n=w(n,31)+(this.rp_1==null?0:w2(this.rp_1))|0,n=w(n,31)+(this.sp_1==null?0:this.sp_1)|0,n=w(n,31)+(this.tp_1==null?0:this.tp_1)|0,n=w(n,31)+Q0(this.up_1)|0,n},v(S4).equals=function(n){return this===n?!0:!(!(n instanceof S4)||this.kp_1!==n.kp_1||!this.lp_1.equals(n.lp_1)||!this.mp_1.equals(n.mp_1)||this.np_1!==n.np_1||this.op_1!==n.op_1||this.pp_1!==n.pp_1||this.qp_1!==n.qp_1||this.rp_1!=n.rp_1||this.sp_1!=n.sp_1||this.tp_1!=n.tp_1||!s1(this.up_1,n.up_1))};function la(n,r,t,a,e,i,l,u,s){this.gs_1=n,this.hs_1=r,this.is_1=t,this.js_1=a,this.ks_1=e,this.ls_1=i,this.ms_1=l,this.ns_1=u,this.os_1=s}v(la).toString=function(){return"ValidationReport(isFullyLegal="+this.gs_1+", scorePercent="+this.hs_1+", checks="+u1(this.is_1)+", rarePieceCount="+this.js_1+", illegalPieceCount="+this.ks_1+", weakSeamCount="+this.ls_1+", technicPinCount="+this.ms_1+", moduleCols="+this.ns_1+", moduleRows="+this.os_1+")"},v(la).hashCode=function(){var n=M2(this.gs_1);return n=w(n,31)+this.hs_1|0,n=w(n,31)+q1(this.is_1)|0,n=w(n,31)+this.js_1|0,n=w(n,31)+this.ks_1|0,n=w(n,31)+this.ls_1|0,n=w(n,31)+this.ms_1|0,n=w(n,31)+this.ns_1|0,n=w(n,31)+this.os_1|0,n},v(la).equals=function(n){return this===n?!0:!(!(n instanceof la)||this.gs_1!==n.gs_1||this.hs_1!==n.hs_1||!s1(this.is_1,n.is_1)||this.js_1!==n.js_1||this.ks_1!==n.ks_1||this.ls_1!==n.ls_1||this.ms_1!==n.ms_1||this.ns_1!==n.ns_1||this.os_1!==n.os_1)};function Cn(n,r,t,a,e,i,l,u,s,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=l,this.wg_1=u,this.xg_1=s,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}v(Cn).sr=function(){return this.pg_1.jj_1+"_"+this.qg_1.eh_1},v(Cn).ou=function(n,r,t,a,e,i,l,u,s,f,_,h,c){return new Cn(n,r,t,a,e,i,l,u,s,f,_,h,c)},v(Cn).pu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,l=l===o?this.vg_1:l,u=u===o?this.wg_1:u,s=s===o?this.xg_1:s,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,d===o?this.ou(n,r,t,a,e,i,l,u,s,f,_,h,c):d.ou.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c)},v(Cn).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+Y2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},v(Cn).hashCode=function(){var n=this.pg_1.hashCode();return n=w(n,31)+this.qg_1.hashCode()|0,n=w(n,31)+this.rg_1|0,n=w(n,31)+this.sg_1.hashCode()|0,n=w(n,31)+M2(this.tg_1)|0,n=w(n,31)+Q0(this.ug_1)|0,n=w(n,31)+Q0(this.vg_1)|0,n=w(n,31)+Q0(this.wg_1)|0,n=w(n,31)+Q0(this.xg_1)|0,n=w(n,31)+this.yg_1|0,n=w(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=w(n,31)+Q0(this.ah_1)|0,n=w(n,31)+this.bh_1|0,n},v(Cn).equals=function(n){return this===n?!0:!(!(n instanceof Cn)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!s1(this.ug_1,n.ug_1)||!s1(this.vg_1,n.vg_1)||!s1(this.wg_1,n.wg_1)||!s1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!s1(this.zg_1,n.zg_1)||!s1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function rr(n,r,t,a){this.qu_1=n,this.ru_1=r,this.su_1=t,this.tu_1=a}v(rr).toString=function(){return"StepFocusRegion(startX="+this.qu_1+", startY="+this.ru_1+", width="+this.su_1+", height="+this.tu_1+")"},v(rr).hashCode=function(){var n=this.qu_1;return n=w(n,31)+this.ru_1|0,n=w(n,31)+this.su_1|0,n=w(n,31)+this.tu_1|0,n},v(rr).equals=function(n){return this===n?!0:!(!(n instanceof rr)||this.qu_1!==n.qu_1||this.ru_1!==n.ru_1||this.su_1!==n.su_1||this.tu_1!==n.tu_1)};function Lm(n){return function(r){return r.q1()<n.vu_1}}function Tm(n){return n.p1()}function ua(n,r){y6.call(this),this.uu_1=n,this.vu_1=r}v(ua).o=function(){return this.vu_1},v(ua).wu=function(n){var r=this.uu_1.t1(n);return(r??2147483647)<this.vu_1},v(ua).r=function(n){return n!=null&&typeof n=="number"?this.wu(n!=null&&typeof n=="number"?n:d1()):!1},v(ua).j=function(){var n=bu(this.uu_1.w1()),r=Rd(n,Lm(this));return Eu(r,Tm).j()};function In(n,r,t,a,e,i,l,u,s,f){this.wp_1=n,this.xp_1=r,this.yp_1=t,this.zp_1=a,this.aq_1=e,this.bq_1=i,this.cq_1=l,this.dq_1=u,this.eq_1=s,this.fq_1=f}v(In).xu=function(n,r,t,a,e,i,l,u,s,f){return new In(n,r,t,a,e,i,l,u,s,f)},v(In).gq=function(n,r,t,a,e,i,l,u,s,f,_){return n=n===o?this.wp_1:n,r=r===o?this.xp_1:r,t=t===o?this.yp_1:t,a=a===o?this.zp_1:a,e=e===o?this.aq_1:e,i=i===o?this.bq_1:i,l=l===o?this.cq_1:l,u=u===o?this.dq_1:u,s=s===o?this.eq_1:s,f=f===o?this.fq_1:f,_===o?this.xu(n,r,t,a,e,i,l,u,s,f):_.xu.call(this,n,r,t,a,e,i,l,u,s,f)},v(In).toString=function(){return"BuildStep(stepNumber="+this.wp_1+", title="+this.xp_1+", subtitle="+this.yp_1+", panelTag="+this.zp_1+", isStructuralStep="+this.aq_1+", newPieces="+u1(this.bq_1)+", newPins="+u1(this.cq_1)+", stepParts="+u1(this.dq_1)+", previousPieceIds="+u1(this.eq_1)+", focusRegion="+this.fq_1.toString()+")"},v(In).hashCode=function(){var n=this.wp_1;return n=w(n,31)+w2(this.xp_1)|0,n=w(n,31)+w2(this.yp_1)|0,n=w(n,31)+w2(this.zp_1)|0,n=w(n,31)+M2(this.aq_1)|0,n=w(n,31)+q1(this.bq_1)|0,n=w(n,31)+q1(this.cq_1)|0,n=w(n,31)+q1(this.dq_1)|0,n=w(n,31)+q1(this.eq_1)|0,n=w(n,31)+this.fq_1.hashCode()|0,n},v(In).equals=function(n){return this===n?!0:!(!(n instanceof In)||this.wp_1!==n.wp_1||this.xp_1!==n.xp_1||this.yp_1!==n.yp_1||this.zp_1!==n.zp_1||this.aq_1!==n.aq_1||!s1(this.bq_1,n.bq_1)||!s1(this.cq_1,n.cq_1)||!s1(this.dq_1,n.dq_1)||!s1(this.eq_1,n.eq_1)||!this.fq_1.equals(n.fq_1))};function sa(n,r,t,a,e,i,l,u,s,f,_,h){this.kk_1=n,this.lk_1=r,this.mk_1=t,this.nk_1=a,this.ok_1=e,this.pk_1=i,this.qk_1=l,this.rk_1=u,this.sk_1=s,this.tk_1=f,this.uk_1=_,this.vk_1=h}v(sa).toString=function(){return"PricingSummary(pabTotalUsd="+this.kk_1+", blTotalUsd="+this.lk_1+", surfaceElementsPabUsd="+this.mk_1+", structuralBackingPabUsd="+this.nk_1+", rarePremiumPabUsd="+this.ok_1+", multiPlateSavingsUsd="+this.pk_1+", costPerStudPabUsd="+this.qk_1+", totalPieces="+this.rk_1+", uniqueLots="+this.sk_1+", commonPercent="+this.tk_1+", uncommonPercent="+this.uk_1+", rarePercent="+this.vk_1+")"},v(sa).hashCode=function(){var n=Q0(this.kk_1);return n=w(n,31)+Q0(this.lk_1)|0,n=w(n,31)+Q0(this.mk_1)|0,n=w(n,31)+Q0(this.nk_1)|0,n=w(n,31)+Q0(this.ok_1)|0,n=w(n,31)+Q0(this.pk_1)|0,n=w(n,31)+Q0(this.qk_1)|0,n=w(n,31)+this.rk_1|0,n=w(n,31)+this.sk_1|0,n=w(n,31)+this.tk_1|0,n=w(n,31)+this.uk_1|0,n=w(n,31)+this.vk_1|0,n},v(sa).equals=function(n){return this===n?!0:!(!(n instanceof sa)||!s1(this.kk_1,n.kk_1)||!s1(this.lk_1,n.lk_1)||!s1(this.mk_1,n.mk_1)||!s1(this.nk_1,n.nk_1)||!s1(this.ok_1,n.ok_1)||!s1(this.pk_1,n.pk_1)||!s1(this.qk_1,n.qk_1)||this.rk_1!==n.rk_1||this.sk_1!==n.sk_1||this.tk_1!==n.tk_1||this.uk_1!==n.uk_1||this.vk_1!==n.vk_1)};function tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m){c=c===o?null:c,d=d===o?null:d,g=g===o?null:g,k=k===o?null:k,p=p===o?0:p,m=m===o?h0():m,this.li_1=n,this.mi_1=r,this.ni_1=t,this.oi_1=a,this.pi_1=e,this.qi_1=i,this.ri_1=l,this.si_1=u,this.ti_1=s,this.ui_1=f,this.vi_1=_,this.wi_1=h,this.xi_1=c,this.yi_1=d,this.zi_1=g,this.aj_1=k,this.bj_1=p,this.cj_1=m}v(tr).yu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m){return new tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m)},v(tr).zu=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m,b){return n=n===o?this.li_1:n,r=r===o?this.mi_1:r,t=t===o?this.ni_1:t,a=a===o?this.oi_1:a,e=e===o?this.pi_1:e,i=i===o?this.qi_1:i,l=l===o?this.ri_1:l,u=u===o?this.si_1:u,s=s===o?this.ti_1:s,f=f===o?this.ui_1:f,_=_===o?this.vi_1:_,h=h===o?this.wi_1:h,c=c===o?this.xi_1:c,d=d===o?this.yi_1:d,g=g===o?this.zi_1:g,k=k===o?this.aj_1:k,p=p===o?this.bj_1:p,m=m===o?this.cj_1:m,b===o?this.yu(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m):b.yu.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m)},v(tr).toString=function(){return"MosaicResult(config="+this.li_1.toString()+", widthStuds="+this.mi_1+", heightStuds="+this.ni_1+", studColorIds="+u1(this.oi_1)+", pieces="+u1(this.pi_1)+", backingPieces="+u1(this.qi_1)+", technicPins="+u1(this.ri_1)+", validationReport="+this.si_1.toString()+", buildSteps="+u1(this.ti_1)+", bomLines="+u1(this.ui_1)+", pricing="+this.vi_1.toString()+", colorNumberMap="+u1(this.wi_1)+", setReport="+Y2(this.xi_1)+", emptyStuds="+u1(this.yi_1)+", plateColorId="+this.zi_1+", plateStuds="+u1(this.aj_1)+", plateSkipped="+this.bj_1+", framePieces="+u1(this.cj_1)+")"},v(tr).hashCode=function(){var n=this.li_1.hashCode();return n=w(n,31)+this.mi_1|0,n=w(n,31)+this.ni_1|0,n=w(n,31)+q1(this.oi_1)|0,n=w(n,31)+q1(this.pi_1)|0,n=w(n,31)+q1(this.qi_1)|0,n=w(n,31)+q1(this.ri_1)|0,n=w(n,31)+this.si_1.hashCode()|0,n=w(n,31)+q1(this.ti_1)|0,n=w(n,31)+q1(this.ui_1)|0,n=w(n,31)+this.vi_1.hashCode()|0,n=w(n,31)+q1(this.wi_1)|0,n=w(n,31)+(this.xi_1==null?0:q1(this.xi_1))|0,n=w(n,31)+(this.yi_1==null?0:q1(this.yi_1))|0,n=w(n,31)+(this.zi_1==null?0:this.zi_1)|0,n=w(n,31)+(this.aj_1==null?0:q1(this.aj_1))|0,n=w(n,31)+this.bj_1|0,n=w(n,31)+q1(this.cj_1)|0,n},v(tr).equals=function(n){return this===n?!0:!(!(n instanceof tr)||!this.li_1.equals(n.li_1)||this.mi_1!==n.mi_1||this.ni_1!==n.ni_1||!s1(this.oi_1,n.oi_1)||!s1(this.pi_1,n.pi_1)||!s1(this.qi_1,n.qi_1)||!s1(this.ri_1,n.ri_1)||!this.si_1.equals(n.si_1)||!s1(this.ti_1,n.ti_1)||!s1(this.ui_1,n.ui_1)||!this.vi_1.equals(n.vi_1)||!s1(this.wi_1,n.wi_1)||!s1(this.xi_1,n.xi_1)||!s1(this.yi_1,n.yi_1)||this.zi_1!=n.zi_1||!s1(this.aj_1,n.aj_1)||this.bj_1!==n.bj_1||!s1(this.cj_1,n.cj_1))};var D_;function be(){if(D_)return W;D_=!0,z_=new I8("NEW",0,"N","New","New"),G_=new I8("USED",1,"U","Used","Used"),W_=new I8("MIXED",2,"X","Mixed (new or used)","Any")}var z_,G_,W_;function Fm(){return be(),[va(),K_(),$_()]}function U_(){return be(),M5==null&&(M5=m4(Fm())),M5}var M5;function I8(n,r,t,a,e){W1.call(this,n,r),this.wh_1=t,this.xh_1=a,this.yh_1=e}function ar(){return x5(),x_}function ye(){return x5(),M_}function q8(){return x5(),P_}function Om(){return ia(),R_}function P5(){return ia(),L_}function X_(){return ia(),T_}function Nm(){return ia(),F_}function Dm(){return ia(),O_}function H_(){return ia(),N_}function va(){return be(),z_}function K_(){return be(),G_}function $_(){return be(),W_}function S5(n,r){if((n.bv_1+r|0)<=n.av_1.length)return W;for(var t=w(n.av_1.length,2);t<(n.bv_1+r|0);)t=w(t,2);n.av_1=F7(n.av_1,t)}function H2(n){n=n===o?4096:n,this.av_1=new Int8Array(m0(n,16)),this.bv_1=0}v(H2).cv=function(n){S5(this,1);var r=this.av_1,t=this.bv_1;this.bv_1=t+1|0,r[t]=d4(n)},v(H2).dv=function(n){this.cv(n),this.cv(n>>>8|0)},v(H2).ev=function(n){this.dv(n),this.dv(n>>>16|0)},v(H2).fv=function(n){this.cv(n>>>24|0),this.cv(n>>>16|0),this.cv(n>>>8|0),this.cv(n)},v(H2).gv=function(n,r,t){S5(this,t-r|0);var a=this.av_1,e=this.bv_1,i=n;g2(i,a,e,r,t),this.bv_1=this.bv_1+(t-r|0)|0},v(H2).hv=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.gv(n,r,t),e=W):e=a.gv.call(this,n,r,t),e},v(H2).iv=function(n){S5(this,n.length);for(var r=0,t=n.length;r<t;){var a=A1(n,r);r=r+1|0;var e=this.av_1,i=this.bv_1;this.bv_1=i+1|0;var l=O2(a);e[i]=d4(l)}},v(H2).jv=function(){return F7(this.av_1,this.bv_1)};function Ee(){R5=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var l=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.kv_1=t}v(Ee).lv=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.kv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},v(Ee).mv=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.lv(n,r,t):a.lv.call(this,n,r,t)},v(Ee).nv=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,l=Math.min(e,i);a<l;){var u=r,s=a;a=s+1|0,r=u+(n[s]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var R5;function L5(){return R5==null&&new Ee,R5}function fa(n){this.ov_1=n,this.pv_1=0,this.qv_1=0}v(fa).rv=function(n,r){for(this.pv_1=this.pv_1|n<<this.qv_1,this.qv_1=this.qv_1+r|0;this.qv_1>=8;)this.ov_1.cv(this.pv_1),this.pv_1=this.pv_1>>>8|0,this.qv_1=this.qv_1-8|0},v(fa).sv=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.rv(t,r)},v(fa).tv=function(n){var r;return n<144?(this.sv(48+n|0,8),r=W):n<256?(this.sv((400+n|0)-144|0,9),r=W):n<280?(this.sv(n-256|0,7),r=W):(this.sv((192+n|0)-280|0,8),r=W),r},v(fa).uv=function(){this.qv_1>0&&(this.ov_1.cv(this.pv_1),this.pv_1=0,this.qv_1=0)};function zm(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.xv_1[e]<=r?t=e:a=e-1|0}return t}function J_(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function Y_(n,r,t,a){if((a+2|0)>=n.length)return W;var e=J_(n,a);r[a&32767]=t[e],t[e]=a}function j8(){T5=this;var n=this;n.vv_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.wv_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.xv_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.yv_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),l=N6().vv_1.length-1|0;if(0<=l)do{var u=l;l=l+-1|0;var s;if(u===28)s=258;else{var f=(N6().vv_1[u]+(1<<N6().wv_1[u])|0)-1|0;s=Math.min(258,f)}var _=s,h=N6().vv_1[u];if(h<=_)do{var c=h;h=h+1|0,i[c]=u}while(c!==_)}while(0<=l);i[258]=28,e.zv_1=i}v(j8).aw=function(n){var r=new H2((n.length/3|0)+64|0),t=new fa(r);t.rv(1,1),t.rv(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,l=new Int32Array(32768),u=0;u<n.length;){var s=0,f=0;if((u+2|0)<n.length){var _=i[J_(n,u)],h=24,c=n.length-u|0,d=Math.min(258,c);n:for(;;){var g;if(_>=0&&(u-_|0)<=32768){var k=h;h=k-1|0,g=k>0}else g=!1;if(!g)break n;if(s===0||n[_+s|0]===n[u+s|0]){for(var p=0;p<d&&n[_+p|0]===n[u+p|0];)p=p+1|0;if(p>s&&(s=p,f=u-_|0,p===d))break n}var m=l[_&32767];if(m>=_)break n;_=m}}if(s>=3){var b=this.zv_1[s];t.tv(257+b|0),this.wv_1[b]>0&&t.rv(s-this.vv_1[b]|0,this.wv_1[b]);var y=zm(this,f);t.sv(y,5),this.yv_1[y]>0&&t.rv(f-this.xv_1[y]|0,this.yv_1[y]);for(var C=s>64?8:1,B=0;B<s;)Y_(n,l,i,u+B|0),B=B+C|0;u=u+s|0}else t.tv(n[u]&255),Y_(n,l,i,u),u=u+1|0}return t.tv(256),t.uv(),r.jv()},v(j8).bw=function(n){var r=new H2((n.length/3|0)+64|0);return r.cv(120),r.cv(1),r.hv(this.aw(n)),r.fv(L5().nv(n)),r.jv()};var T5;function N6(){return T5==null&&new j8,T5}function A8(){}v(A8).cw=function(n){var r,t,a,e;if(C1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var l=0;l<C1(n);){var u=W2(n,l);l=l+1|0;var s,f,_,h;if(rk(u)?h=O2(u)<128:h=!1,h?_=!0:_=u===46,_?f=!0:f=u===95,f?s=!0:s=u===45,!s){i=!1;break n}}i=!0}r=i}else r=!1;return r},v(A8).dw=function(n){for(var r=y1(P1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.f(e)}if(Vn(r).o()!==n.o()){var i="Duplicate ZIP entry";throw B1(u1(i))}for(var l=new H2(65536),u=new H2(1024),s=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.cw(h)){var d="Unsafe ZIP entry name";throw B1(u1(d))}var g=N6().aw(c),k=L5().mv(c),p=l.bv_1;l.ev(67324752),l.dv(20),l.dv(0),l.dv(8),l.dv(0),l.dv(s),l.ev(k),l.ev(g.length),l.ev(c.length),l.dv(h.length),l.dv(0),l.iv(h),l.hv(g),u.ev(33639248),u.dv(45),u.dv(20),u.dv(0),u.dv(8),u.dv(0),u.dv(s),u.ev(k),u.ev(g.length),u.ev(c.length),u.dv(h.length),u.dv(0),u.dv(0),u.dv(0),u.dv(0),u.ev(0),u.ev(p),u.iv(h)}var m=l.bv_1,b=u.jv();return l.hv(b),l.ev(101010256),l.dv(0),l.dv(0),l.dv(n.o()),l.dv(n.o()),l.ev(b.length),l.ev(m),l.dv(0),l.jv()};var F5;function Bq(){return F5}function x8(n,r,t){var a=new H2(t.length+4|0);a.iv(r),a.hv(t);var e=a.jv();n.fv(t.length),n.hv(e),n.fv(L5().mv(e))}function O5(){}v(O5).ew=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===w(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var l="Failed requirement.";throw B1(u1(l))}var u=new Int8Array(w(n+1|0,r)),s=0;if(s<r)do{var f=s;s=s+1|0;var _=w(f,n+1|0)+1|0,h=w(f,n),c=w(f+1|0,n),d=a;g2(d,u,_,h,c)}while(s<r);for(var g=new H2((u.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var b=k[p];p=p+1|0,g.cv(b)}var y=new H2(13);y.fv(n),y.fv(r),y.cv(8),y.cv(3),y.cv(0),y.cv(0),y.cv(0),x8(g,"IHDR",y.jv());for(var C=new H2(w(t.length,3)),B=0,I=t.length;B<I;){var q=t[B];B=B+1|0,C.cv(q>>>16|0),C.cv(q>>>8|0),C.cv(q)}return x8(g,"PLTE",C.jv()),x8(g,"IDAT",N6().bw(u)),x8(g,"IEND",new Int8Array(0)),g.jv()};var N5;function Cq(){return N5}var Z_;function M8(){if(Z_)return W;Z_=!0,Q_=new z5("BORDER",0,"Border","B"),V_=new z5("REDUCE",1,"Reduce image","R")}var Q_,V_;function Gm(){return M8(),[Z5(),Ce()]}function Wm(){return M8(),D5==null&&(D5=m4(Gm())),D5}var D5;function z5(n,r,t,a){W1.call(this,n,r),this.hw_1=t,this.iw_1=a}var nh;function P8(){if(nh)return W;nh=!0,rh=new W5("FIT",0,"Fit whole image","F"),th=new W5("CROP",1,"Crop to fill","C")}var rh,th;function Um(){return P8(),[dh(),wh()]}function Xm(){return P8(),G5==null&&(G5=m4(Um())),G5}var G5;function W5(n,r,t,a){W1.call(this,n,r),this.lw_1=t,this.mw_1=a}function sn(n,r,t,a){this.nw_1=n,this.ow_1=r,this.pw_1=t,this.qw_1=a}v(sn).rw=function(){return w(this.pw_1,this.qw_1)},v(sn).sw=function(n,r){return n>=this.nw_1&&r>=this.ow_1&&n<(this.nw_1+this.pw_1|0)&&r<(this.ow_1+this.qw_1|0)},v(sn).toString=function(){return"StudRect(x="+this.nw_1+", y="+this.ow_1+", w="+this.pw_1+", h="+this.qw_1+")"},v(sn).hashCode=function(){var n=this.nw_1;return n=w(n,31)+this.ow_1|0,n=w(n,31)+this.pw_1|0,n=w(n,31)+this.qw_1|0,n},v(sn).equals=function(n){return this===n?!0:!(!(n instanceof sn)||this.nw_1!==n.nw_1||this.ow_1!==n.ow_1||this.pw_1!==n.pw_1||this.qw_1!==n.qw_1)};function ah(n,r,t,a){var e=m0(a-4|0,0);if((r+t|0)<=e)return E(r,t);var i=w(r,e)/(r+t|0)|0;return E(i,d2(e-i|0,t))}function eh(){this.tw_1=40,this.uw_1=4}var ih;function Iq(){return ih}function $4(n,r,t,a,e,i,l,u){n=n===o?Z5():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,l=l===o?dh():l,u=u===o?null:u,this.vw_1=n,this.ww_1=r,this.xw_1=t,this.yw_1=a,this.zw_1=e,this.ax_1=i,this.bx_1=l,this.cx_1=u}v($4).vl=function(){return this.ww_1>0||this.xw_1>0||this.yw_1>0||this.zw_1>0},v($4).dx=function(n,r,t,a,e){var i=ah(this,this.zw_1,this.xw_1,n),l=i.qb(),u=i.rb(),s=ah(this,this.ww_1,this.yw_1,r),f=s.qb(),_=s.rb(),h=(n-l|0)-u|0,c=(r-f|0)-_|0;if(this.bx_1.equals(wh())||t<=0||a<=0)return new sn(l,f,h,c);var d=C0(t),g=e?6:1,k=N2(d,C0(g)),p=C0(a),m=e?5:1,b=N2(p,C0(m)),y=h,C=N2(li(h),b),B=N2(C,C0(2)),I=Z2(B,k),q=N2(k,C0(2)),A=rn(c4(I,q));if(A>c){A=c;var j=N2(li(c),k),x=N2(j,C0(2)),M=Z2(x,b),S=N2(b,C0(2));y=rn(c4(M,S))}return y=R1(y,1,h),A=R1(A,1,c),new sn(l+((h-y|0)/2|0)|0,f+((c-A|0)/2|0)|0,y,A)},v($4).ex=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.dx(n,r,t,a,e):i.dx.call(this,n,r,t,a,e)},v($4).fx=function(n,r,t,a,e,i,l,u){return new $4(n,r,t,a,e,i,l,u)},v($4).gx=function(n,r,t,a,e,i,l,u,s){return n=n===o?this.vw_1:n,r=r===o?this.ww_1:r,t=t===o?this.xw_1:t,a=a===o?this.yw_1:a,e=e===o?this.zw_1:e,i=i===o?this.ax_1:i,l=l===o?this.bx_1:l,u=u===o?this.cx_1:u,s===o?this.fx(n,r,t,a,e,i,l,u):s.fx.call(this,n,r,t,a,e,i,l,u)},v($4).toString=function(){return"EdgeBuffer(mode="+this.vw_1.toString()+", top="+this.ww_1+", right="+this.xw_1+", bottom="+this.yw_1+", left="+this.zw_1+", colorId="+this.ax_1+", fit="+this.bx_1.toString()+", imageRect="+Y2(this.cx_1)+")"},v($4).hashCode=function(){var n=this.vw_1.hashCode();return n=w(n,31)+this.ww_1|0,n=w(n,31)+this.xw_1|0,n=w(n,31)+this.yw_1|0,n=w(n,31)+this.zw_1|0,n=w(n,31)+this.ax_1|0,n=w(n,31)+this.bx_1.hashCode()|0,n=w(n,31)+(this.cx_1==null?0:this.cx_1.hashCode())|0,n},v($4).equals=function(n){return this===n?!0:!(!(n instanceof $4)||!this.vw_1.equals(n.vw_1)||this.ww_1!==n.ww_1||this.xw_1!==n.xw_1||this.yw_1!==n.yw_1||this.zw_1!==n.zw_1||this.ax_1!==n.ax_1||!this.bx_1.equals(n.bx_1)||!s1(this.cx_1,n.cx_1))};var lh;function D6(){if(lh)return W;lh=!0,uh=new oa("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",J1([S8(),X5(),H5(),K5()])),sh=new oa("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",J1([H5(),K5(),S8(),X5()])),vh=new oa("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",Q2(S8())),fh=new oa("ONLY_ROUND",3,"Round only","Round tiles and round plates",J1([S8(),X5()])),oh=new oa("ONLY_SQUARE",4,"Square only","Square tiles and plates",J1([H5(),K5()]))}var uh,sh,vh,fh,oh;function Hm(){return D6(),[R8(),Zm(),Qm(),Vm(),nb()]}function _h(){return D6(),U5==null&&(U5=m4(Hm())),U5}var U5;function oa(n,r,t,a,e){W1.call(this,n,r),this.jx_1=t,this.kx_1=a,this.lx_1=e}function S8(){return o8()}function X5(){return aa()}function H5(){return Q3()}function K5(){return L6()}function Km(n,r){var t=zn(r,_4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=Wm(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.iw_1===t.n(0)){e=l;break n}}e=null}var u=e,s;if(u==null)return null;s=u;var f=s,_=L3(1,4),h=y1(P1(_,10)),c=_.v_1,d=_.w_1;if(c<=d)do{var g=c;c=c+1|0;var k=g,p=Y0(t.n(k)),m;if(p==null)m=null;else{var b;0<=p&&p<=40?b=p:b=null,m=b}var y=m,C;if(y==null)return null;C=y;var B=C;h.f(B)}while(g!==d);var I=h,q=Y0(t.n(5)),A;if(q==null)A=null;else{var j,x=J().zk_1;(O(x,o0)?x:d1()).r1(q)?j=q:j=null,A=j}var M=A,S;if(M==null)return null;S=M;var T=S,D=Xm(),R;n:{for(var F=D.j();F.k();){var N=F.l();if(N.mw_1===t.n(6)){R=N;break n}}R=null}var G=R,z;if(G==null)return null;z=G;var X=z,H;if(t.o()===11){var U=L3(7,10),$=y1(P1(U,10)),K=U.v_1,Q=U.w_1;if(K<=Q)do{var Y=K;K=K+1|0;var Z=Y,r1=Y0(t.n(Z)),n1;if(r1==null)n1=null;else{var t1;0<=r1&&r1<=1024?t1=r1:t1=null,n1=t1}var L=n1,a1;if(L==null)return null;a1=L;var i1=a1;$.f(i1)}while(Y!==Q);var l1=$;if(l1.n(2)<1||l1.n(3)<1||(l1.n(0)+l1.n(2)|0)>1024||(l1.n(1)+l1.n(3)|0)>1024)return null;H=new sn(l1.n(0),l1.n(1),l1.n(2),l1.n(3))}else H=null;var h1=H;return new $4(f,I.n(0),I.n(1),I.n(2),I.n(3),T,X,h1)}function $m(n,r){for(var t=x0(),a=zn(r,_4([43])).j();a.k();){var e=a.l(),i=Zv(e,58);if(i<1)return null;var l=k4(e,0,i);if(!n.du_1.d9(l))return null;var u=Y0(Mi(e,i+1|0)),s;if(u==null)s=null;else{var f;1<=u&&u<=99?f=u:f=null,s=f}var _=s,h;if(_==null)return null;h=_;var c=h;t.r2(l,c)}return t.o()<=50?t:null}function $5(){J5=this,this.au_1=new J4,this.bu_1=2e3,this.cu_1=an("[A-Za-z0-9_=,;:+.\\-]*"),this.du_1=an("[A-Za-z0-9.\\-]{1,24}"),this.eu_1=an("[A-Za-z0-9.\\-]{1,40}"),this.fu_1=99}v($5).mx=function(n){if(n==null||C1(n)===0)return this.au_1;if(n.length>2e3||!this.cu_1.d9(n))return null;for(var r=this.au_1,t=!1,a=zn(n,_4([59])).j();a.k();){var e=a.l(),i=le(e,61);if(i!==1)return null;var l=Mi(e,2),u=A1(e,0),s;if(u===101){var f=r,_=Km(this,l),h;if(_==null)return null;h=_,s=f.nx(h)}else if(u===111){var c;if(l==="1")c=r.nx(o,!0);else return null;s=c}else if(u===115){var d=r,g=$m(this,l),k;if(g==null)return null;k=g,s=d.nx(o,o,k)}else if(u===112){var p;if(l==="1")p=r.nx(o,o,o,!0);else return null;s=p}else if(u===116){var m=r,b=_h(),y;n:{for(var C=b.j();C.k();){var B=C.l();if(B.x1_1===l){y=B;break n}}y=null}var I=y,q;if(I==null)return null;q=I,s=m.nx(o,o,o,o,q)}else if(u===104){var A=r,j=Y0(l),x;if(j==null)x=null;else{var M;1<=j&&j<=100?M=j:M=null,x=M}var S=x,T;if(S==null)return null;T=S,s=A.nx(o,o,o,o,o,T)}else if(u===99){var D=r,R=Y0(l),F;if(R==null)F=null;else{var N;1<=R&&R<=100?N=R:N=null,F=N}var G=F,z;if(G==null)return null;z=G,s=D.nx(o,o,o,o,o,o,z)}else if(u===98){var X=r,H=Y0(l),U;if(H==null)U=null;else{var $;_r().zl_1.r(H)?$=H:$=null,U=$}var K=U,Q;if(K==null)return null;Q=K,s=X.nx(o,o,o,o,o,o,o,Q)}else if(u===119){var Y;if(l==="0")Y=r.nx(o,o,o,o,o,o,o,o,!1);else return null;s=Y}else if(u===109){for(var Z=zn(l,_4([43])),r1=y1(P1(Z,10)),n1=Z.j();n1.k();){var t1=n1.l(),L=Y0(t1),a1;if(L==null)a1=null;else{var i1;L===0||_r().zl_1.r(L)?i1=L:i1=null,a1=i1}var l1=a1,h1;if(l1==null)return null;h1=l1;var f1=h1;r1.f(f1)}var p1=r1;if(p1.o()>256)return null;s=r.nx(o,o,o,o,o,o,o,o,o,p1)}else if(u===102){var b1=r,_1=Y0(l),m1;if(_1==null)m1=null;else{var v1;z1().km_1.r(_1)?v1=_1:v1=null,m1=v1}var o1=m1,c1;if(o1==null)return null;c1=o1,s=b1.nx(o,o,o,o,o,o,o,o,o,o,o,c1)}else if(u===103){var N1;if(l==="0")t=!0,N1=r.nx(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=N1}else if(u===108){var g1=r,x1=Y0(l),F1;x1==null?F1=null:F1=i4.ox(x1);var j1=F1,I1;if(j1==null)return null;I1=j1,s=g1.nx(o,o,o,o,o,o,o,o,o,o,o,o,o,I1)}else if(u===117){var k1=r,w1;qn().eu_1.d9(l)?w1=l:w1=null;var Q1=w1,M1;if(Q1==null)return null;M1=Q1,s=k1.nx(o,o,o,o,o,o,o,o,o,o,M1)}else return null;r=s}return r.sl_1!=null&&!t?r.nx(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var J5;function qn(){return J5==null&&new $5,J5}function z6(n){this.px_1=n}v(z6).ha=function(n,r){return this.px_1(n,r)},v(z6).compare=function(n,r){return this.ha(n,r)},v(z6).h2=function(){return this.px_1},v(z6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(z6).hashCode=function(){return q1(this.h2())};function Jm(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function Ym(n){return n.p1()+":"+n.q1()}function J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d){qn(),n=n===o?new $4:n,r=r===o?!1:r,t=t===o?ae():t,a=a===o?!1:a,e=e===o?R8():e,i=i===o?0:i,l=l===o?0:l,u=u===o?null:u,s=s===o?!0:s,f=f===o?h0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,d=d===o?null:d,this.hl_1=n,this.il_1=r,this.jl_1=t,this.kl_1=a,this.ll_1=e,this.ml_1=i,this.nl_1=l,this.ol_1=u,this.pl_1=s,this.ql_1=f,this.rl_1=_,this.sl_1=h,this.tl_1=c,this.ul_1=d}v(J4).qx=function(){var n;return this.il_1?n=!this.jl_1.m():n=!1,n},v(J4).rx=function(){return this.ml_1>0||this.nl_1>0},v(J4).vl=function(){return this.hl_1.vl()||this.qx()||this.rx()},v(J4).sx=function(){var n=V();if(this.hl_1.vl()){var r=this.hl_1.cx_1,t;r==null?t=null:t=","+r.nw_1+","+r.ow_1+","+r.pw_1+","+r.qw_1;var a=t,e=a??"";n.f("e="+this.hl_1.vw_1.iw_1+","+this.hl_1.ww_1+","+this.hl_1.xw_1+","+this.hl_1.yw_1+","+this.hl_1.zw_1+","+this.hl_1.ax_1+","+this.hl_1.bx_1.mw_1+e)}if(this.il_1&&n.f("o=1"),!this.jl_1.m()){var i=this.jl_1.w1(),l=Jm,u=new z6(l),s=q0(i,u);n.f("s="+Z0(s,"+",o,o,o,o,Ym))}this.kl_1&&n.f("p=1"),this.ll_1.equals(R8())||n.f("t="+this.ll_1.x1_1),this.ml_1>0&&n.f("h="+this.ml_1),this.nl_1>0&&n.f("c="+this.nl_1),this.ol_1!=null&&n.f("b="+this.ol_1),this.pl_1||n.f("w=0");var f=this.ql_1,_;n:{var h;if(O(f,O1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var d=c.l();if(d!==0){_=!0;break n}}_=!1}_&&n.f("m="+Z0(this.ql_1,"+")),this.rl_1!=null&&n.f("u="+this.rl_1),this.sl_1!=null&&n.f("f="+this.sl_1),this.sl_1!=null&&!this.tl_1&&n.f("g=0"),this.ul_1!=null&&n.f("l="+this.ul_1.vx_1);var g=n.y3();return Z0(g,";")},v(J4).ey=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return new J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d)},v(J4).nx=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){return n=n===o?this.hl_1:n,r=r===o?this.il_1:r,t=t===o?this.jl_1:t,a=a===o?this.kl_1:a,e=e===o?this.ll_1:e,i=i===o?this.ml_1:i,l=l===o?this.nl_1:l,u=u===o?this.ol_1:u,s=s===o?this.pl_1:s,f=f===o?this.ql_1:f,_=_===o?this.rl_1:_,h=h===o?this.sl_1:h,c=c===o?this.tl_1:c,d=d===o?this.ul_1:d,g===o?this.ey(n,r,t,a,e,i,l,u,s,f,_,h,c,d):g.ey.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d)},v(J4).toString=function(){return"BuildExtras(edge="+this.hl_1.toString()+", setsEnabled="+this.il_1+", selection="+u1(this.jl_1)+", includeSpares="+this.kl_1+", studStyle="+this.ll_1.toString()+", sharpen="+this.ml_1+", clarity="+this.nl_1+", plateColorId="+this.ol_1+", plateShowThrough="+this.pl_1+", plateMix="+u1(this.ql_1)+", studPart="+this.rl_1+", frameColorId="+this.sl_1+", frameHanger="+this.tl_1+", level="+Y2(this.ul_1)+")"},v(J4).hashCode=function(){var n=this.hl_1.hashCode();return n=w(n,31)+M2(this.il_1)|0,n=w(n,31)+q1(this.jl_1)|0,n=w(n,31)+M2(this.kl_1)|0,n=w(n,31)+this.ll_1.hashCode()|0,n=w(n,31)+this.ml_1|0,n=w(n,31)+this.nl_1|0,n=w(n,31)+(this.ol_1==null?0:this.ol_1)|0,n=w(n,31)+M2(this.pl_1)|0,n=w(n,31)+q1(this.ql_1)|0,n=w(n,31)+(this.rl_1==null?0:w2(this.rl_1))|0,n=w(n,31)+(this.sl_1==null?0:this.sl_1)|0,n=w(n,31)+M2(this.tl_1)|0,n=w(n,31)+(this.ul_1==null?0:this.ul_1.hashCode())|0,n},v(J4).equals=function(n){return this===n?!0:!(!(n instanceof J4)||!this.hl_1.equals(n.hl_1)||this.il_1!==n.il_1||!s1(this.jl_1,n.jl_1)||this.kl_1!==n.kl_1||!this.ll_1.equals(n.ll_1)||this.ml_1!==n.ml_1||this.nl_1!==n.nl_1||this.ol_1!=n.ol_1||this.pl_1!==n.pl_1||!s1(this.ql_1,n.ql_1)||this.rl_1!=n.rl_1||this.sl_1!=n.sl_1||this.tl_1!==n.tl_1||!s1(this.ul_1,n.ul_1))};function hh(n,r){return((w(77,r>>16&255)+w(150,r>>8&255)|0)+w(29,r&255)|0)>>8}function _a(n,r,t,a,e,i){var l=new Int32Array(r.length),u=i?a:t,s=i?t:a,f=i?1:t,_=0;if(_<u)do{var h=_;_=_+1|0;var c=i?w(h,t):h,d=0,g=-e|0;if(g<=e)do{var k=g;g=g+1|0,d=d+r[c+w(R1(k,0,s-1|0),f)|0]|0}while(k!==e);var p=w(2,e)+1|0,m=0;if(m<s)do{var b=m;m=m+1|0,l[c+w(b,f)|0]=(d+e|0)/p|0,d=d+(r[c+w(d2((b+e|0)+1|0,s-1|0),f)|0]-r[c+w(m0(b-e|0,0),f)|0]|0)|0}while(m<s)}while(_<u);return l}function Y5(n,r,t,a,e){var i=_a(n,r,t,a,e,!0);return i=_a(n,i,t,a,e,!1),i=_a(n,i,t,a,e,!0),_a(n,i,t,a,e,!1)}function ch(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function Be(){this.fy_1=2,this.gy_1=6,this.hy_1=64,this.iy_1=24}v(Be).jy=function(n,r){return R1(n/m0(r,1)|0,1,24)},v(Be).ky=function(n,r,t,a,e,i){if(n.length!==w(r,t)){var l="Failed requirement.";throw B1(u1(l))}var u=R1(a,0,100),s=R1(e,0,100);if(u===0&&s===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=hh(ha,n[c]),f=f+1|0}var d=h,g=Math.max(r,t),k=this.jy(g,i),p=u>0?Y5(this,d,r,t,k):null,m=s>0?Y5(this,d,r,t,d2(w(k,4),48)):null,b=new Int32Array(n.length),y=0;if(y<t)do{var C=y;y=y+1|0;var B=0;if(B<r)n:do{var I=B;B=B+1|0;var q=w(C,r)+I|0,A=d[q],j=0;if(p!=null&&(j=j+(w(w(ch(this,A-p[q]|0,2),u),2)/100|0)|0),m!=null&&(j=j+(w(w(ch(this,A-m[q]|0,6),s),w(A,255-A|0))/3251200|0)|0),j=R1(j,-64,64),j===0){b[q]=n[q];continue n}var x=A,M=A,S=C-1|0,T=Math.max(0,S),D=t-1|0,R=C+1|0,F=Math.min(D,R);if(T<=F)do{var N=T;T=T+1|0;var G=I-1|0,z=Math.max(0,G),X=r-1|0,H=I+1|0,U=Math.min(X,H);if(z<=U)do{var $=z;z=z+1|0;var K=d[w(N,r)+$|0];K<x&&(x=K),K>M&&(M=K)}while($!==U)}while(N!==F);var Q=A+j|0,Y=x-24|0,Z=Math.max(0,Y),r1=M+24|0,n1=Math.min(255,r1);j=R1(Q,Z,n1)-A|0;var t1=n[q];b[q]=t1&-16777216|R1((t1>>16&255)+j|0,0,255)<<16|R1((t1>>8&255)+j|0,0,255)<<8|R1((t1&255)+j|0,0,255)}while(B<r)}while(y<t);return b},v(Be).ly=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,l=Math.max(1,i),u=((r+l|0)-1|0)/l|0,s=((t+l|0)-1|0)/l|0,f=0,_=w(u,s),h=new Int32Array(_);f<_;){var c=f;h[c]=w(hh(ha,n[w(w(c/u|0,l),r)+w(c%u|0,l)|0]),16),f=f+1|0}var d=h,g=Math.max(u,s),k=this.jy(g,a),p=_a(this,_a(this,d,u,s,1,!0),u,s,1,!1),m=Math.max(2,k),b=Y5(this,d,u,s,m),y=new e1(0,0),C=new e1(0,0),B=0,I=d.length-1|0;if(B<=I)do{var q=B;B=B+1|0;var A=d[q]-p[q]|0,j=d[q]-b[q]|0,x=y,M=A<0?-A|0:A;y=Z2(x,C0(M));var S=C,T=j<0?-j|0:j;C=Z2(S,C0(T))}while(B<=I);var D=C,R=d.length,F=c4(D,C0(R));if(S3(F,new e1(16,0))<0)return 0;var N=y,G=N2(N,C0(100)),z=rn(c4(G,C));return R1(78-(w(z,3)/2|0)|0,15,70)};var ha;function qq(){return ha}function Z5(){return M8(),Q_}function Ce(){return M8(),V_}function dh(){return P8(),rh}function wh(){return P8(),th}function R8(){return D6(),uh}function Zm(){return D6(),sh}function Qm(){return D6(),vh}function Vm(){return D6(),fh}function nb(){return D6(),oh}function ca(n,r,t){var a=r[0]-t[0],e=r[1]-t[1],i=r[2]-t[2];return a*a+e*e+i*i}function rb(n,r,t,a){var e=Q5(r),i=Q5(t),l=Q5(a),u=(e*.4124+i*.3576+l*.1805)/.95047,s=e*.2126+i*.7152+l*.0722,f=(e*.0193+i*.1192+l*.9505)/1.08883,_=V5(u),h=V5(s),c=V5(f);return new Float64Array([116*h-16,500*(_-h),200*(h-c)])}function k3(n){this.my_1=n}v(k3).ha=function(n,r){return this.my_1(n,r)},v(k3).compare=function(n,r){return this.ha(n,r)},v(k3).h2=function(){return this.my_1},v(k3).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(k3).hashCode=function(){return q1(this.h2())};function Ur(n){this.ny_1=n}v(Ur).ha=function(n,r){return this.ny_1(n,r)},v(Ur).compare=function(n,r){return this.ha(n,r)},v(Ur).h2=function(){return this.ny_1},v(Ur).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Ur).hashCode=function(){return q1(this.h2())};function gh(n,r){return R1(w(T0(r/2),2),16,n)}function jn(n,r){var t=n.t1(r),a;if(t==null){var e=J().zk_1.t1(r),i;e==null?i=null:i=rb(i4,rn(Et(Na(e.gh_1,16),new e1(255,0))),rn(Et(Na(e.gh_1,8),new e1(255,0))),rn(Et(e.gh_1,new e1(255,0))));var l=i,u;l==null?u=new Float64Array([50,0,0]):u=l;var s=u;n.r2(r,s),a=s}else a=t;return a}function tb(n){return function(r,t){var a=X2(n,r),e=X2(n,t);return u0(a,e)}}function ab(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r|0,l=-t|0;e=u0(i,l)}return e}}function eb(n,r,t,a){return function(e,i){for(var l=0,u=n.j();u.k();){var s=u.l(),f=l,_=X2(r,s),h=X2(t,s),c=ca(i4,jn(a,s),jn(a,e));l=f+_*Math.min(h,c)}for(var d=l,g=0,k=n.j();k.k();){var p=k.l(),m=g,b=X2(r,p),y=X2(t,p),C=ca(i4,jn(a,p),jn(a,i));g=m+b*Math.min(y,C)}var B=g;return u0(d,B)}}function ib(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r;e=u0(i,t)}return e}}function lb(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function ub(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=u0(i,l)}return e}}function Q5(n){var r=n/255,t;if(r<=.04045)t=r/12.92;else{var a=(r+.055)/1.055;t=Math.pow(a,2.4)}return t}function V5(n){var r;return n>216/24389?r=Math.cbrt(n):r=(24389/27*n+16)/116,r}var kh;function G6(){if(kh)return W;kh=!0,ph=new da("BEGINNER",0,1,"Beginner","Super simple: one 16 \xD7 16 plate, 3 colors in big patches, no frame",16,3,!1,!0,!1,!1),mh=new da("MID",1,2,"Mid","Easy: up to 32 \xD7 32, 5 colors in clear patches, no frame",32,5,!1,!0,!1,!1),bh=new da("ADVANCED",2,3,"Advanced","Up to 64 \xD7 64 and 11 colors, a frame if you like",64,11,!1,!1,!0,!1),yh=new da("EXPERT",3,4,"Expert","Up to 128 \xD7 128 and 23 colors, blended shading, frame and wall hanger",128,23,!0,!1,!0,!0),Eh=new da("MASTER",4,5,"Master","No limits: any size, every color, all the extras",null,null,!0,!1,!0,!0),i4==null&&new p3}var ph,mh,bh,yh,Eh;function p3(){}v(p3).ox=function(n){var r=L8(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.vx_1===n){t=e;break n}}t=null}return t},v(p3).oy=function(n){for(var r=n.mi_1,t=n.ni_1,a=n.oi_1,e=V(),i=0,l=a.length;i<l;){var u=a[i];i=i+1|0,u>=0&&e.f(u)}var s=l6(e).o(),f=n.li_1.jk_1,_=L8(),h;n:{for(var c=_.j();c.k();){var d=c.l(),g;if(d.yx_1==null?g=!0:g=Math.max(r,t)<=d.yx_1,g){h=d;break n}}throw i2("Collection contains no element matching the predicate.")}var k=h,p=L8(),m;n:{for(var b=p.j();b.k();){var y=b.l();if(y.zx_1==null||s<=y.zx_1){m=y;break n}}throw i2("Collection contains no element matching the predicate.")}var C=m,B=this.py(a,r,t),I=B<=.01?rl():B<=.03?Bh():B<=.08?tl():B<=.18?al():Ch(),q=f.sl_1==null?rl():f.tl_1?al():tl(),A=J1([k,C,I,q]),j;n:{var x=A.j();if(!x.k())throw e2();var M=x.l();if(!x.k()){j=M;break n}var S=M.vx_1;do{var T=x.l(),D=T.vx_1;f2(S,D)<0&&(M=T,S=D)}while(x.k());j=M}return j},v(p3).py=function(n,r,t){if(r<=0||t<=0||n.length<w(r,t))return 0;var a=0,e=0,i=0;if(i<t)do{var l=i;i=i+1|0;var u=0;if(u<r)n:do{var s=u;u=u+1|0;var f=n[w(l,r)+s|0];if(f<0)continue n;e=e+1|0;var _=s>0&&n[(w(l,r)+s|0)-1|0]===f||s<(r-1|0)&&n[(w(l,r)+s|0)+1|0]===f||l>0&&n[w(l-1|0,r)+s|0]===f||l<(t-1|0)&&n[w(l+1|0,r)+s|0]===f;_||(a=a+1|0)}while(u<r)}while(i<t);return e===0?0:a/e},v(p3).qy=function(n,r,t){var a=n.yx_1,e;if(a==null)return E(r,t);e=a;var i=e,l=Math.max(r,t);return l<=i?E(r,t):r>=t?E(i,gh(i,t*i/r)):E(gh(i,r*i/t),i)},v(p3).qq=function(n,r,t,a){if(a==null)return n;var e=a.zx_1,i;e==null?i=null:i=i4.ry(n,e);var l=i,u=l??n;return a.by_1&&(u=this.sy(u,r,t)),u},v(p3).ry=function(n,r){for(var t=y0(),a=0,e=n.length;a<e;){var i=n[a];if(a=a+1|0,i>=0){var l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}}if(t.o()<=r)return n;for(var s=y0(),f=n3(t.u1()),_=tb(t),h=new k3(_),c=ab(h),d=new k3(c),g=Sk([md(f,d)]),k=y0(),p=f.j();p.k();){var m=p.l();k.r2(m,ca(i4,jn(s,m),jn(s,g.n(0))))}for(var b=k;g.o()<r;){for(var y=V(),C=f.j();C.k();){var B=C.l();g.r(B)||y.f(B)}var I=y,q=eb(f,t,b,s),A=new k3(q),j=ib(A),x=new k3(j),M=bd(I,x);g.f(M);for(var S=f.j();S.k();){var T=S.l(),D=X2(b,T),R=ca(this,jn(s,T),jn(s,M)),F=Math.min(D,R);b.r2(T,F)}}for(var N=y0(),G=t.u1().j();G.k();){var z=G.l(),X;if(g.r(z))X=z;else{var H;n:{var U=g.j();if(!U.k())throw e2();var $=U.l();if(!U.k()){H=$;break n}var K=$,Q=ca(i4,jn(s,z),jn(s,K));do{var Y=U.l(),Z=ca(i4,jn(s,z),jn(s,Y));f2(Q,Z)>0&&($=Y,Q=Z)}while(U.k());H=$}X=H}var r1=X;N.r2(z,r1)}for(var n1=0,t1=n.length,L=new Int32Array(t1);n1<t1;){var a1=n1,i1=n[a1];L[a1]=i1<0?i1:X2(N,i1),n1=n1+1|0}return L},v(p3).sy=function(n,r,t){var a=n,e=0;if(e<2)do{var i=e;e=e+1|0;var l=a.slice(),u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;f=f+1|0;var h=a[w(s,r)+_|0];if(h<0)continue n;var c=y0(),d=!1,g=-1;if(g<=1)do{var k=g;g=g+1|0;var p=-1;if(p<=1)r:do{var m=p;if(p=p+1|0,m===0&&k===0)continue r;var b=_+m|0,y=s+k|0;if(!(0<=b&&b<r)||!(0<=y&&y<t))continue r;var C=a[w(y,r)+b|0];if(C<0)continue r;C===h&&(m===0||k===0)&&(d=!0);var B=c.t1(C),I=(B??0)+1|0;c.r2(C,I)}while(p<=1)}while(g<=1);if(!d){var q=c.w1(),A=lb,j=new Ur(A),x=ub(j),M=new Ur(x),S=g7(q,M);S==null||(l[w(s,r)+_|0]=S.p1())}}while(f<r)}while(u<t);a=l}while(e<2);return a};var i4;function jq(){return i4}function sb(){return G6(),[rl(),Bh(),tl(),al(),Ch()]}function L8(){return G6(),nl==null&&(nl=m4(sb())),nl}var nl;function da(n,r,t,a,e,i,l,u,s,f,_){W1.call(this,n,r),this.vx_1=t,this.wx_1=a,this.xx_1=e,this.yx_1=i,this.zx_1=l,this.ay_1=u,this.by_1=s,this.cy_1=f,this.dy_1=_}function rl(){return G6(),ph}function Bh(){return G6(),mh}function tl(){return G6(),bh}function al(){return G6(),yh}function Ch(){return G6(),Eh}var Ih;function W6(){if(Ih)return W;Ih=!0,qh=new Ie("NONE",0,"none",!1,!1),jh=new Ie("SIZE",1,"size",!0,!1),Ah=new Ie("COLOR",2,"color",!1,!0),xh=new Ie("BOTH",3,"both",!0,!0),il==null&&new el}var qh,jh,Ah,xh;function el(){il=this,this.ty_1=zh()}v(el).uy=function(n){var r=ob(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.xy_1===n){t=e;break n}}t=null}return t};var il;function vb(){return W6(),il}function fb(){return W6(),[_l(),Tb(),Fb(),zh()]}function ob(){return W6(),ll==null&&(ll=m4(fb())),ll}var ll;function Ie(n,r,t,a,e){W1.call(this,n,r),this.xy_1=t,this.yy_1=a,this.zy_1=e}function _b(n){return n.kj_1}function ul(n){this.az_1=n}v(ul).bz=function(){var n,r=this.az_1,t;n:{var a;if(O(r,O1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!i.equals(this.az_1.n(0))){t=!1;break n}}t=!0}return t?n=""+this.az_1.o()+" x "+this.az_1.n(0).kj_1:n=Z0(this.az_1," + ",o,o,o,o,_b),n};function sl(n,r,t,a){this.cz_1=n,this.dz_1=r,this.ez_1=t,this.fz_1=a}v(sl).bz=function(){return this.cz_1.jj_1+" "+this.cz_1.kj_1+(this.dz_1?" (frame)":"")};function vl(n,r,t,a){this.gz_1=n,this.hz_1=r,this.iz_1=t,this.jz_1=a}function T8(n,r,t,a,e,i,l){this.kz_1=n,this.lz_1=r,this.mz_1=t,this.nz_1=a,this.oz_1=e,this.pz_1=i,this.qz_1=l}v(T8).rz=function(){for(var n=0,r=this.kz_1.j();r.k();){var t=r.l(),a=n;n=a+t.ez_1|0}return n},v(T8).sz=function(){for(var n=0,r=this.lz_1.j();r.k();){var t=r.l(),a=n;n=a+t.hz_1|0}return n};function qe(n,r){this.tz_1=n,this.uz_1=r}function wa(n,r,t){this.vz_1=n,this.wz_1=r,this.xz_1=t}function hb(n,r){for(var t=n.h10_1.j();t.k();)for(var a=t.l(),e=a.uz_1.j();e.k();){var i=e.l();if(i.ac_1.jj_1===r.jj_1)return E(a,i.zb_1)}return null}function F8(n,r){if(r.equals(ea()))return n.i10_1;var t=hb(n,r),a;if(t==null)return h0();a=t;var e=a,i=e.qb(),l=e.rb(),u=V(),s=yu(i.uz_1).j();n:for(;s.k();){var f=s.l(),_=f.qb(),h=f.rb(),c=l-_|0;if(_>=l||c>_)continue n;var d=i.uz_1,g;r:{for(var k=d.j();k.k();){var p=k.l();if(p.zb_1===c){g=p;break r}}g=null}var m=g,b=m==null?null:m.ac_1,y;if(b==null)continue n;y=b;var C=y,B=J1([h,C]),I;_===c?I=new Int32Array([_]):I=new Int32Array([_,c]),u.f(new wa(B,I,!1))}if(i===n.e10_1){var q=n.d10_1.uz_1,A;n:{for(var j=q.j();j.k();){var x=j.l();if(x.zb_1===l){A=x;break n}}A=null}var M=A;M==null||u.f(new wa(J1([M.ac_1,M.ac_1]),new Int32Array(0),!0))}var S=3;if(S<=l)n:do{var T=S;if(S=S+1|0,(l%T|0)!==0)continue n;var D=i.uz_1,R;r:{for(var F=D.j();F.k();){var N=F.l();if(N.zb_1===(l/T|0)){R=N;break r}}R=null}var G=R,z=G==null?null:G.ac_1,X;if(z==null)continue n;X=z;var H=X,U=T,$=y1(U),K=0;if(K<U)do{var Q=K;K=K+1|0,$.f(H)}while(K<U);for(var Y=$,Z=0,r1=T-1|0,n1=new Int32Array(r1);Z<r1;){var t1=Z;n1[t1]=w(t1+1|0,l/T|0),Z=Z+1|0}u.f(new wa(Y,n1,!1));break n}while(T!==l);return u.o()>3?u.o1(0,3):u}function O8(n,r,t,a){this.m10_1=n,this.n10_1=r,this.o10_1=t,this.p10_1=a,this.q10_1=0,this.r10_1=0,this.s10_1=-1}function je(n,r,t,a,e){for(var i=0,l=a.j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_;if((e&1<<s)!==0){var h=f.vz_1,c;n:{var d;if(O(h,O1)?d=h.m():d=!1,d){c=!0;break n}for(var g=h.j();g.k();){var k=g.l();if(!J().kn(k,t)){c=!1;break n}}c=!0}_=c}else _=!1;_&&(i=i|1<<s)}return i}function ga(n,r,t,a){this.t10_1=r,this.u10_1=t;var e=this;e.v10_1=!n.m();var i=this,l;if(a==null){var u;n:{var s=n.j();if(!s.k()){u=null;break n}for(var f=s.l(),_=f[2],h=f[3],c=Math.max(_,h);s.k();){var d=s.l(),g=d[2],k=d[3],p=Math.max(g,k);f2(c,p)<0&&(c=p)}u=c}var m=u;l=m??1}else l=a;i.w10_1=l;var b=this,y;n:{var C;if(O(n,O1)?C=n.m():C=!1,C){y=!0;break n}for(var B=n.j();B.k();){var I=B.l();if(!((I[0]%this.w10_1|0)===0&&(I[1]%this.w10_1|0)===0)){y=!1;break n}}y=!0}if(b.x10_1=y,this.y10_1=y0(),this.z10_1=n,this.x10_1)for(var q=0,A=n.j();A.k();){var j=A.l(),x=q;q=x+1|0;var M=G0(x),S=this.y10_1,T=w(j[1]/this.w10_1|0,4096)+(j[0]/this.w10_1|0)|0;S.r2(T,M)}}v(ga).a11=function(n,r){if(n<0||r<0)return-1;if(!this.v10_1)return n<this.t10_1&&r<this.u10_1?w(r,this.t10_1)+n|0:-1;if(this.x10_1){var t=this.y10_1.t1(w(r/this.w10_1|0,4096)+(n/this.w10_1|0)|0);return t??-1}for(var a=this.z10_1.j(),e=0;a.k();){var i=e;e=e+1|0;var l=a.l();if(n>=l[0]&&r>=l[1]&&n<(l[0]+l[2]|0)&&r<(l[1]+l[3]|0))return i}return-1};function ka(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<0)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Mh(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<536870912||i>=1073741824)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Ph(n,r,t){var a;n:{for(var e=0,i=t.length;e<i;){var l=t[e];if(e=e+1|0,l<0){a=!0;break n}}a=!1}if(a)return 0;for(var u=0,s=r.j(),f=0;s.k();){var _=f;f=f+1|0;var h=s.l(),c=h.wz_1,d;n:{for(var g=0,k=c.length;g<k;){var p=c[g];if(g=g+1|0,t[p-1|0]!==t[p]){d=!1;break n}}d=!0}d&&(u=u|1<<_)}return u}function N8(n,r){return w(r.oj_1,8)}function Sh(n,r){this.b11_1=n,this.c11_1=r,this.d11_1=!1}function Rh(n,r,t,a){if(r.m())return h0();for(var e=y0(),i=y1(P1(r,10)),l=r.j();l.k();){var u=l.l(),s=new Sh(u,z1().e11(u));i.f(s)}for(var f=i,_=y0(),h=y0(),c=f.j(),d=0;c.k();){var g=d;d=d+1|0;for(var k=c.l(),p=k.c11_1.j();p.k();){var m=p.l(),b=m.qb(),y=m.rb(),C=fl(e,b,y,k.b11_1.zo_1);_.r2(C,g);var B=fl(e,b,y,k.b11_1.zo_1+N8(n,k.b11_1.to_1)|0);h.r2(B,g)}}var I={_v:1073741824},q=f.o(),A=Array(q),j=re(f),x=mb(f),M=bb(f),S=q0(j,v3([x,M,yb])),T=S.j();n:for(;T.k();){var D=T.l(),R=f.n(D),F=R.b11_1;if(F.to_1.equals(V3())||F.to_1.equals(y8())||R.c11_1.o()<2)continue n;var N=new O8(F.to_1,F.uo_1,F.ap_1,-1);A[D]=N;var G=F8(n,F.to_1);if(F.ap_1===4){N.s10_1=3;continue n}var z;if(F.bp_1>=0)z=R.c11_1;else if(F.xo_1>=F.yo_1){var X=Eb;z=q0(R.c11_1,v3([X,Bb]))}else{var H=Cb;z=q0(R.c11_1,v3([H,Ib]))}var U=z,$=Oh(_,h,f,I,a,t,e,R,U,!0),K;if(F.to_1.pj_1?K=!1:K=!G.m(),K){var Q=N,Y;if(F.bp_1>=0){var Z,r1;if(ka(n,$)===1){var n1;r:{for(var t1=0,L=$.length;t1<L;){var a1=$[t1];if(t1=t1+1|0,!(a1>=0&&a1<1073741824)){n1=!1;break r}}n1=!0}r1=n1}else r1=!1;r1?Z=(1<<G.o())-1|0:Z=0,Y=Z}else Y=Ph(n,G,$);Q.q10_1=Y,N.r10_1=je(n,F.to_1,F.uo_1,G,N.q10_1),N.q10_1===0?N.s10_1=2:R.d11_1=!0;continue n}var i1=Oh(_,h,f,I,a,t,e,R,U,!1),l1=ka(n,i1),h1=ka(n,$);if(l1<=1&&h1<=1&&(l1+h1|0)>=1){if(G.m()){A[D]=null;continue n}N.q10_1=(1<<G.o())-1|0,N.r10_1=je(n,F.to_1,F.uo_1,G,N.q10_1),R.d11_1=!0}else N.s10_1=Mh(n,i1)===2||Mh(n,$)===2?t.v10_1?0:1:2}return d7(A)}function D8(n,r,t,a,e,i,l){this.f11_1=n,this.g11_1=r,this.h11_1=t,this.i11_1=a,this.j11_1=e,this.k11_1=i,this.l11_1=l,this.m11_1=!1}function cb(n,r){for(var t=r.ni_1,a=y1(r.pi_1.o()+r.cj_1.o()|0),e=r.pi_1.j();e.k();){var i=e.l();a.f(new D8(i.go_1,i.ho_1.eh_1,i.io_1,i.ko_1,w(-((t-1|0)-i.jo_1|0)|0,24),-1,i.fo_1))}for(var l=r.cj_1.j();l.k();){var u=l.l();a.f(new D8(u.to_1,u.uo_1,u.vo_1,u.xo_1,u.zo_1,u.ap_1,-1))}return Lh(n,a)}function Lh(n,r){if(r.m())return h0();var t=r.j();if(!t.k())throw e2();for(var a=t.l().h11_1;t.k();){var e=t.l().h11_1;f2(a,e)>0&&(a=e)}var i=a,l=r.j();if(!l.k())throw e2();for(var u=l.l(),s=u.h11_1+u.i11_1|0;l.k();){var f=l.l(),_=f.h11_1+f.i11_1|0;f2(s,_)<0&&(s=_)}for(var h=s-i|0,c=y0(),d=y0(),g=r.j(),k=0;g.k();){var p=k;k=k+1|0;var m=g.l(),b=m.j11_1,y=c.t1(b),C;if(y==null){for(var B=0,I=new Int32Array(h);B<h;)I[B]=-1,B=B+1|0;var q=m.j11_1+N8(er(),m.f11_1)|0;d.r2(q,I);var A=I;c.r2(b,A),C=A}else C=y;var j=C,x=0,M=m.i11_1;if(x<M)do{var S=x;x=x+1|0,j[(m.h11_1-i|0)+S|0]=p}while(x<M)}var T={_v:1073741824},D=r.o(),R=Array(D),F=re(r),N=qb(r),G=jb(r),z=q0(F,v3([N,G,Ab])),X=z.j();n:for(;X.k();){var H=X.l(),U=r.n(H),$=F8(n,U.f11_1);if(U.i11_1<2||$.m())continue n;var K=new O8(U.f11_1,U.g11_1,U.k11_1,U.l11_1);R[H]=K;var Q=Nh(c,d,i,r,T,U,!0);if(!U.f11_1.pj_1){K.q10_1=Ph(n,$,Q),K.r10_1=je(n,U.f11_1,U.g11_1,$,K.q10_1),K.q10_1===0?K.s10_1=2:U.m11_1=!0;continue n}var Y=ka(n,Nh(c,d,i,r,T,U,!1)),Z=ka(n,Q);Y<=1&&Z<=1&&(Y+Z|0)>=1?(K.q10_1=(1<<$.o())-1|0,K.r10_1=je(n,U.f11_1,U.g11_1,$,K.q10_1),U.m11_1=!0):K.s10_1=U.k11_1<0?4:2}return d7(R)}function db(n,r,t){var a;switch(r){case 0:var e;s1(t,un())?e="sits across two 16x16 frames and helps hold them together":(t==null?null:t.ao())!=null?e="sits across two baseplates and joins them":e="sits across two 16x16 plates and holds them together",a=e;break;case 1:a="sits on your own base and may reach across its seams";break;case 4:a="reaches across a joint in the row below or above, which locks the wall";break;default:a="reaches across a joint between the parts it presses onto";break}return a}function wb(n,r){switch(r){case 3:return"carries the picture's weight on the wall";case 0:return"reaches across the backing's seams and holds it together";case 1:return"stands on your own plates and may reach across their seams";default:return"reaches across joints in the layer next to it, which locks the frame"}}function z8(n,r,t,a,e){for(var i=x0(),l=r.j();l.k();){var u=l.l();if(u.q10_1!==0){var s=""+(u.o10_1>=0?1:0)+":"+u.m10_1.jj_1,f=i.t1(s),_;if(f==null){var h=V();i.r2(s,h),_=h}else _=f;_.f(u)}}for(var c=V(),d=0,g=i.v1().j();g.k();){var k=g.l(),p=F8(n,k.n(0).m10_1),m=0,b=-1,y=0,C=p.o()-1|0;if(y<=C)do{var B=y;y=y+1|0;var I;n:{var q;if(O(k,O1)?q=k.m():q=!1,q){I=0;break n}for(var A=0,j=k.j();j.k();){var x=j.l();(x.q10_1&1<<B)!==0&&(A=A+1|0,j4(A))}I=A}var M=I;M>b&&(b=M,m=B)}while(y<=C);var S=1<<m,T=0,D=0,R=p.o()-1|0;if(D<=R)do{var F=D;D=D+1|0;var N;if(F===m)N=!0;else{var G;n:{var z;if(O(k,O1)?z=k.m():z=!1,z){G=!0;break n}for(var X=k.j();X.k();){var H=X.l();if(!((H.q10_1&S)===0||(H.q10_1&1<<F)!==0)){G=!1;break n}}G=!0}N=G}N&&(T=T|1<<F)}while(D<=R);for(var U=0,$=k.j();$.k();){var K=$.l();(K.q10_1&S)===0?(K.r10_1=0,K.q10_1=0,K.s10_1=t&&K.o10_1<0?4:2):(K.r10_1&T)!==T?K.r10_1=0:U=U+1|0}if(U>0){var Q=G8(n,k.n(0).m10_1),Y=k.n(0).o10_1>=0,Z=U,r1=re(p),n1=V(),t1=r1.v_1,L=r1.w_1;if(t1<=L)do{var a1=t1;t1=t1+1|0,(T&1<<a1)!==0&&n1.f(a1)}while(a1!==L);for(var i1=y1(P1(n1,10)),l1=n1.j();l1.k();){var h1=l1.l(),f1=new ul(p.n(h1).vz_1);i1.f(f1)}c.f(new sl(Q,Y,Z,i1))}}for(var p1=r.j();p1.k();){var b1=p1.l();b1.r10_1===0&&b1.q10_1!==0&&b1.s10_1<0&&(d=d+1|0)}var _1=xb;ws(c,v3([_1,Mb]));for(var m1=V(),v1=x0(),o1=r.j();o1.k();){var c1=o1.l();if(c1.o10_1<0&&c1.s10_1>=0){var N1=c1.m10_1.jj_1+":"+c1.s10_1,g1=v1.t1(N1),x1;if(g1==null){var F1=V();v1.r2(N1,F1),x1=F1}else x1=g1;x1.f(c1)}}for(var j1=v1.v1(),I1=Pb,k1=new U6(I1),w1=q0(j1,k1).j();w1.k();){var Q1=w1.l(),M1=G8(n,Q1.n(0).m10_1);m1.f(new vl(M1.jj_1+" "+M1.kj_1,Q1.o(),db(n,Q1.n(0).s10_1,e),Q1.n(0).s10_1))}for(var G1=x0(),s0=V(),r0=r.j();r0.k();){var K1=r0.l();K1.o10_1>=0&&s0.f(K1)}for(var i0=y1(P1(s0,10)),$1=s0.j();$1.k();){var a0=$1.l(),Z1=a0.o10_1;i0.f(Z1)}var e0=n3(Vn(i0)).j();n:for(;e0.k();){for(var V1=e0.l(),w0=V(),c0=r.j();c0.k();){var g0=c0.l();g0.o10_1===V1&&w0.f(g0)}for(var B0=w0,l0=V(),R0=B0.j();R0.k();){var k0=R0.l();k0.s10_1>=0&&l0.f(k0)}var v0=l0,f0;r:{var b0;if(O(B0,O1)?b0=B0.m():b0=!1,b0){f0=0;break r}for(var p0=0,c2=B0.j();c2.k();){var $0=c2.l();$0.r10_1!==0&&(p0=p0+1|0,j4(p0))}f0=p0}var d0=E(f0,v0.o());if(G1.r2(V1,d0),v0.m())continue n;var L0=J1([3,0,1,2]),A0;r:{for(var D0=L0.j();D0.k();){var U0=D0.l(),N0;t:{var P0;if(O(v0,O1)?P0=v0.m():P0=!1,P0){N0=!1;break t}for(var m2=v0.j();m2.k();){var b2=m2.l();if(b2.s10_1===U0){N0=!0;break t}}N0=!1}if(N0){A0=U0;break r}}throw i2("Collection contains no element matching the predicate.")}var A2=A0,S0=Gt(z1().vp(V1,t,a).zb_1,"Frame \xB7 ","");m1.f(new vl("Frame: "+S0,v0.o(),wb(n,A2),A2))}for(var l2=jr(),z0=jr(),u2=r.j();u2.k();){var I0=u2.l();I0.o10_1<0&&(I0.s10_1>=0?l2.f(I0.p10_1):I0.r10_1!==0&&z0.f(I0.p10_1))}return new T8(c,m1,d,l2,z0,G1,t)}function G8(n,r){var t=$o(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.jj_1===r.jj_1){a=i;break n}}throw i2("Collection contains no element matching the predicate.")}return a}function Th(n,r){for(var t=V(),a=r.j();a.k();){var e=a.l();e.ap_1!==4&&t.f(e)}var i=new Ae(t),l=Ua(i),u=l.w1(),s=Rb,f=new Xr(s),_=Lb(f),h=new Xr(_),c=g7(u,h),d=c==null?null:c.p1(),g;if(d==null)return null;g=d;var k=g,p=J().zk_1.t1(k),m;p==null?m=null:m=n2().ur(p);var b=m,y;if(b==null)return null;y=b;for(var C=y,B=z1().km_1,I=V(),q=B.j();q.k();){var A=q.l(),j=J().zk_1.t1(A),x;j==null?x=null:x=n2().ur(j);var M=x;M==null||I.f(M)}var S=I;return"The frame is "+C+" here. Any one color works for it. Every frame part is made in: "+Z0(S,", ")+"."}function gb(n,r,t,a){for(var e=y0(),i=0,l=0,u=t.t10_1-1|0,s=t.u10_1-1|0,f=y1(P1(r,10)),_=r.j();_.k();){var h=_.l(),c=z1().e11(h);f.f(c)}for(var d=f,g=r.j(),k=0;g.k();){var p=k;k=k+1|0;for(var m=g.l(),b=d.n(p).j();b.k();){var y=b.l(),C=y.qb(),B=y.rb(),I=Dh(C,B),q=e.t1(I);if(q==null||m.zo_1<q){var A=m.zo_1;e.r2(I,A)}if(m.ap_1!==4){var j=i;i=Math.min(j,C);var x=l;l=Math.min(x,B);var M=u;u=Math.max(M,C);var S=s;s=Math.max(S,B)}}}for(var T=x0(),D=y1(P1(r,10)),R=r.j();R.k();){var F=R.l(),N=F.ap_1;D.f(N)}for(var G=n3(Vn(D)).j();G.k();){var z=G.l(),X=0,H=0,U=r.j(),$=0;n:for(;U.k();){var K=$;$=$+1|0;var Q=U.l();if(Q.ap_1!==z)continue n;H=H+1|0;var Y=d.n(K),Z;r:{var r1;if(O(Y,O1)?r1=Y.m():r1=!1,r1){Z=!0;break r}for(var n1=Y.j();n1.k();){var t1=n1.l(),L=t1.qb(),a1=t1.rb(),i1=L>i&&L<u&&a1>l&&a1<s,l1,h1=e.t1(Dh(L,a1));(h1??Q.zo_1)<Q.zo_1?l1=!0:l1=Q.zo_1>=a&&L>=0&&a1>=0&&L<t.t10_1&&a1<t.u10_1;var f1=l1;if(!(i1&&f1)){Z=!1;break r}}Z=!0}var p1=Z;p1&&(X=X+1|0)}var b1=E(X,H);T.r2(z,b1)}return T}function Fh(n,r,t,a,e){for(var i=gb(n,r,t,a).w1(),l=V(),u=i.j();u.k();){var s=u.l();s.q1().zb_1>0&&l.f(s)}for(var f=y1(P1(l,10)),_=l.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=Gt(z1().vp(c,!1,e).zb_1,"Frame \xB7 ",""),k=d.zb_1===d.ac_1?g+" (all "+d.ac_1+" parts)":g+" ("+d.zb_1+" of "+d.ac_1+" parts)";f.f(k)}var p=f;return p.m()?null:"These frame parts end up behind the picture, where nobody sees them once it hangs, so any color you have works: "+Z0(p,", ")+"."}function kb(n,r){if(r.qi_1.m()||_r().n11(r.li_1.yj_1).o()<2)return null;var t=n.o11(r),a=t.qb(),e=t.rb(),i=r.li_1.yj_1.ao()!=null?"baseplate":"backing plate",l=e===1?"The "+i+" is":"The "+e+" "+i+"s are",u,s;return a===e?s=!r.cj_1.m():s=!1,s?u=l+" covered completely, front and sides, so "+(e===1?"it":"they")+" can be any color the plate comes in.":a===e?u=l+" covered from the front and only the thin edge shows, so pick any color you like at the edge.":a>0?u=""+a+" of the "+e+" "+i+"s are covered completely and can be any color. The others show, so their color is part of the picture.":u=(e===1?"The "+i+" shows":"The "+i+"s show")+" between or around the studs, so "+(e===1?"its":"their")+" color is part of the picture.",u}function U6(n){this.p11_1=n}v(U6).ha=function(n,r){return this.p11_1(n,r)},v(U6).compare=function(n,r){return this.ha(n,r)},v(U6).h2=function(){return this.p11_1},v(U6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(U6).hashCode=function(){return q1(this.h2())};function X6(n){this.q11_1=n}v(X6).ha=function(n,r){return this.q11_1(n,r)},v(X6).compare=function(n,r){return this.ha(n,r)},v(X6).h2=function(){return this.q11_1},v(X6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(X6).hashCode=function(){return q1(this.h2())};function Xr(n){this.r11_1=n}v(Xr).ha=function(n,r){return this.r11_1(n,r)},v(Xr).compare=function(n,r){return this.ha(n,r)},v(Xr).h2=function(){return this.r11_1},v(Xr).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Xr).hashCode=function(){return q1(this.h2())};function pb(n,r){var t=n.t1(r),a;if(t==null){var e=n.o();n.r2(r,e),a=e}else a=t;return a}function fl(n,r,t,a){return(r+16|0)<<21|(t+16|0)<<10|pb(n,a)}function Oh(n,r,t,a,e,i,l,u,s,f){for(var _=0,h=s.o(),c=new Int32Array(h);_<h;){var d=_,g=s.n(d),k=g.qb(),p=g.rb(),m=f?u.b11_1.zo_1+N8(er(),u.b11_1.to_1)|0:u.b11_1.zo_1,b=(f?n:r).t1(fl(l,k,p,m)),y;if(b!=null){var C;if(t.n(b).d11_1){var B=a._v;a._v=B+1|0,C=B}else C=b;y=C}else if(m===(f?8:e)){var I=i.a11(k,p);y=I<0?-1:536870912+I|0}else y=-1;c[d]=y,_=_+1|0}return c}function mb(n){return function(r){return n.n(r).b11_1.to_1.pj_1?1:0}}function bb(n){return function(r){return-n.n(r).b11_1.ap_1|0}}function yb(n){return n}function Eb(n){return n.ac_1}function Bb(n){return n.zb_1}function Cb(n){return n.zb_1}function Ib(n){return n.ac_1}function Nh(n,r,t,a,e,i,l){var u=l?n.t1(i.j11_1+N8(er(),i.f11_1)|0):r.t1(i.j11_1),s;if(u==null){for(var f=0,_=i.i11_1,h=new Int32Array(_);f<_;)h[f]=-1,f=f+1|0;return h}else s=u;for(var c=s,d=0,g=i.i11_1,k=new Int32Array(g);d<g;){var p=d,m=c[(i.h11_1-t|0)+p|0],b;if(m<0)b=-1;else if(a.n(m).m11_1){var y=e._v;e._v=y+1|0,b=y}else b=m;k[p]=b,d=d+1|0}return k}function qb(n){return function(r){return n.n(r).f11_1.pj_1?1:0}}function jb(n){return function(r){return-n.n(r).j11_1|0}}function Ab(n){return n}function xb(n){return n.dz_1?1:0}function Mb(n){return n.cz_1.y1_1}function Pb(n,r){var t=G8(er(),n.n(0).m10_1).y1_1,a=G8(er(),r.n(0).m10_1).y1_1;return u0(t,a)}function Sb(n,r){var t=n.ac_1,a=r.ac_1;return u0(t,a)}function W8(n){return(w(n.oh_1,299)+w(n.ph_1,587)|0)+w(n.qh_1,114)|0}function Ae(n){this.s11_1=n}v(Ae).p2=function(){return this.s11_1.j()},v(Ae).oq=function(n){return n.uo_1},v(Ae).q2=function(n){return this.oq(n)};function Rb(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function Lb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=u0(i,l)}return e}}function Dh(n,r){return(n+16|0)<<12|(r+16|0)}function H6(){ol=this,this.yz_1=0,this.zz_1=1,this.a10_1=2,this.b10_1=3,this.c10_1=4,this.d10_1=new qe(1,J1([E(1,L6()),E(2,Xn()),E(4,we()),E(6,C5()),E(8,B5())])),this.e10_1=new qe(2,J1([E(2,_8()),E(3,E5()),E(4,g3()),E(6,pe()),E(8,w8()),E(12,w5()),E(16,d5())])),this.f10_1=new qe(1,J1([E(1,Q3()),E(2,p8()),E(4,b5()),E(6,m5()),E(8,p5())])),this.g10_1=new qe(1,J1([E(1,ge()),E(2,h8()),E(3,T6()),E(4,ke()),E(6,g5()),E(8,g8())])),this.h10_1=J1([this.d10_1,this.e10_1,this.f10_1,this.g10_1]),this.i10_1=J1([new wa(J1([p8(),Q3()]),new Int32Array(0),!1),new wa(J1([Q3(),Q3(),Q3()]),new Int32Array(0),!1)]),this.j10_1=536870912,this.k10_1=1073741824,this.l10_1=8}v(H6).t11=function(n){var r=n.li_1.xj_1.equals(I2());if(r)return z8(this,cb(this,n),!0,!1,n.li_1.yj_1);for(var t=La(n.qi_1),a=t==null?null:t.go_1,e=a==null?null:a.mj_1,i=n.qi_1,l=y1(P1(i,10)),u=i.j();u.k();){var s=u.l(),f=new Int32Array([s.io_1,s.jo_1,s.ko_1,s.lo_1]);l.f(f)}var _=new ga(l,n.mi_1,n.ni_1,e),h=V(),c=7,d=n.pi_1.j();n:for(;d.k();){var g=d.l(),k=F8(this,g.go_1);if(k.m())continue n;for(var p=0,m=w(g.ko_1,g.lo_1),b=new Int32Array(m);p<m;){var y=p,C=_.a11(g.io_1+(y%g.ko_1|0)|0,g.jo_1+(y/g.ko_1|0)|0);b[y]=C<0?-1:536870912+C|0,p=p+1|0}var B=b,I=new O8(g.go_1,g.ho_1.eh_1,-1,g.fo_1);ka(this,B)===1?(I.q10_1=c,I.r10_1=je(this,g.go_1,g.ho_1.eh_1,k,c)):I.s10_1=_.v10_1?0:1,h.f(I)}var q=n.li_1.yj_1.equals(un())?40:16;return h.p(Rh(this,n.cj_1,_,q)),z8(this,h,!1,n.li_1.yj_1.ao()!=null,n.li_1.yj_1)},v(H6).u11=function(n,r,t,a,e,i){if(a){for(var l=y1(P1(n,10)),u=n.j();u.k();){var s=u.l(),f=new D8(s.to_1,s.uo_1,s.vo_1,s.xo_1,s.zo_1,s.ap_1,-1);l.f(f)}return z8(this,Lh(this,l),!0,!1,null)}return z8(this,Rh(this,n,new ga(i,r,t,null),16),!1,e,null)},v(H6).v11=function(n){var r=V();r.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),r.f("To change a color, change it everywhere: every part with that color number, on every page. Then the picture stays in one piece.");for(var t=n.wi_1.w1(),a=V(),e=t.j();e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=J().zk_1.t1(l),f;s==null?f=null:f=E(s,u);var _=f;_==null||a.f(_)}var h=Sb,c=new X6(h),d=q0(a,c);if(d.o()>=2){var g;n:{var k=d.j();if(!k.k())throw e2();var p=k.l();if(!k.k()){g=p;break n}var m=p,b=W8(m.zb_1);do{var y=k.l(),C=W8(y.zb_1);f2(b,C)<0&&(p=y,b=C)}while(k.k());g=p}var B=g,I;n:{var q=d.j();if(!q.k())throw e2();var A=q.l();if(!q.k()){I=A;break n}var j=A,x=W8(j.zb_1);do{var M=q.l(),S=W8(M.zb_1);f2(x,S)>0&&(A=M,x=S)}while(q.k());I=A}var T=I;B.ac_1!==T.ac_1&&r.f("This picture runs from "+n2().ur(B.zb_1)+" (No. "+B.ac_1+"), its lightest color, to "+(n2().ur(T.zb_1)+" (No. "+T.ac_1+"), its darkest. When you swap, put a light color where a ")+"light one was and a dark one where a dark one was: light next to dark is what keeps the picture clear.")}var D=n.li_1.xj_1.equals(I2()),R=Th(this,n.cj_1);if(R==null||r.f(R),D)return r;for(var F=La(n.qi_1),N=F==null?null:F.go_1,G=N==null?null:N.mj_1,z=n.qi_1,X=y1(P1(z,10)),H=z.j();H.k();){var U=H.l(),$=new Int32Array([U.io_1,U.jo_1,U.ko_1,U.lo_1]);X.f($)}var K=new ga(X,n.mi_1,n.ni_1,G),Q=n.li_1.yj_1.equals(un())?40:16,Y=Fh(this,n.cj_1,K,Q,n.li_1.yj_1.ao()!=null);Y==null||r.f(Y);var Z=kb(this,n);return Z==null||r.f(Z),r},v(H6).w11=function(n,r,t,a,e,i){var l=V(),u=Th(this,n);if(u==null||l.f(u),!a){var s=Fh(this,n,new ga(i,r,t,null),16,e);s==null||l.f(s)}return l.m()&&l.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),l},v(H6).o11=function(n){for(var r=n.mi_1,t=n.ni_1,a=Br(w(r,t)),e=n.pi_1.j();e.k();){var i=e.l();if(!E0().x11(i.go_1,n.li_1)){var l=0,u=i.lo_1;if(l<u)do{var s=l;l=l+1|0;var f=0,_=i.ko_1;if(f<_)do{var h=f;f=f+1|0,a[(w(i.jo_1+s|0,r)+i.io_1|0)+h|0]=!0}while(f<_)}while(l<u)}}for(var c=jr(),d=n.cj_1.j();d.k();){var g=d.l();if(g.zo_1<=0)for(var k=z1().e11(g).j();k.k();){var p=k.l(),m=p.qb(),b=p.rb();c.f((m+16|0)<<12|(b+16|0))}}for(var y=0,C=n.qi_1.j();C.k();){var B=C.l(),I=!0,q=B.jo_1,A=B.jo_1+B.go_1.nj_1|0;if(q<A)n:do{var j=q;q=q+1|0;var x=B.io_1,M=B.io_1+B.go_1.mj_1|0;if(x<M)do{var S=x;x=x+1|0;var T=S<r&&j<t&&a[w(j,r)+S|0]||c.r((S+16|0)<<12|(j+16|0));if(!T){I=!1;break n}}while(x<M)}while(q<A);I&&(y=y+1|0)}return E(y,n.qi_1.o())};var ol;function er(){return ol==null&&new H6,ol}function _l(){return W6(),qh}function Tb(){return W6(),jh}function Fb(){return W6(),Ah}function zh(){return W6(),xh}function xe(n,r,t){pi(n,this),_0(this,xe),this.y11_1=r,this.z11_1=t}function hl(n,r,t,a){this.a12_1=n,this.b12_1=r,this.c12_1=t,this.d12_1=a}v(hl).e12=function(){return m0(this.d12_1-this.c12_1|0,0)};function Gh(n,r,t,a){this.f12_1=n,this.g12_1=r,this.h12_1=t,this.i12_1=a}function Wh(n,r,t,a,e,i,l,u,s,f,_){this.j12_1=n,this.k12_1=r,this.l12_1=t,this.m12_1=a,this.n12_1=e,this.o12_1=i,this.p12_1=l,this.q12_1=u,this.r12_1=s,this.s12_1=f,this.t12_1=_}function Uh(n,r,t,a,e){this.u12_1=n,this.v12_1=r,this.w12_1=t,this.x12_1=a,this.y12_1=e}function cl(n,r,t){this.el_1=n,this.fl_1=r,this.gl_1=t}function Ob(n,r,t,a,e,i){var l=i.jk_1,u=K7(q3.a13(l).b13(l.ll_1));if(!e&&a>0){var s=l.hl_1.ax_1,f=u.t1(l.hl_1.ax_1),_=(f??0)-a|0;u.r2(s,_)}for(var h=u.w1(),c=V(),d=h.j();d.k();){var g=d.l(),k;if(g.q1()>0){var p=J().zk_1,m=g.p1();k=(O(p,o0)?p:d1()).r1(m)}else k=!1;k&&c.f(g)}for(var b=Db,y=new K6(b),C=q0(c,y),B=0,I=C.o(),q=new Int32Array(I);B<I;){var A=B;q[A]=C.n(A).p1(),B=B+1|0}for(var j=q,x=0,M=C.o(),S=new Int32Array(M);x<M;){var T=x;S[T]=C.n(T).q1(),x=x+1|0}for(var D=S,R=K8.d13(r,t.pw_1,t.qw_1,j,D,i.dk_1),F=0,N=R.length,G=new Int32Array(N);F<N;){var z=F;G[z]=j[R[z]],F=F+1|0}return G}function Nb(n,r,t){for(var a=t6.f13(),e=K7(t),i=r.jl_1.w1(),l=Xb,u=new $6(l),s=q0(i,u),f=V(),_=s.j();_.k();){var h=_.l(),c;n:{var d=h.p1(),g=h.q1(),k=a.j13_1.t1(d),p;if(k==null){c=null;break n}else p=k;for(var m=p,b=0,y=0;(y+3|0)<m.u13_1.length;){var C=a.g13_1.n(m.u13_1[y]),B=C.x13_1;if(B!=null){var I=new I3(B,a.h13_1.n(m.u13_1[y+1|0]).b14_1),q=w(m.u13_1[y+2|0]+(r.kl_1?m.u13_1[y+3|0]:0)|0,g),A=e.t1(I),j=A??0,x=Math.min(q,j);if(x>0){var M=j-x|0;e.r2(I,M),b=b+x|0}}y=y+4|0}c=new Gh(m.m13_1,m.n13_1,g,b)}var S=c;S==null||f.f(S)}return f}function K6(n){this.f14_1=n}v(K6).ha=function(n,r){return this.f14_1(n,r)},v(K6).compare=function(n,r){return this.ha(n,r)},v(K6).h2=function(){return this.f14_1},v(K6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(K6).hashCode=function(){return q1(this.h2())};function ir(n){this.g14_1=n}v(ir).ha=function(n,r){return this.g14_1(n,r)},v(ir).compare=function(n,r){return this.ha(n,r)},v(ir).h2=function(){return this.g14_1},v(ir).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ir).hashCode=function(){return q1(this.h2())};function $6(n){this.h14_1=n}v($6).ha=function(n,r){return this.h14_1(n,r)},v($6).compare=function(n,r){return this.ha(n,r)},v($6).h2=function(){return this.h14_1},v($6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v($6).hashCode=function(){return q1(this.h2())};function dl(n){var r=n*1e3;return T0(r)/1e3}function Db(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function Xh(n,r,t,a){for(var e=n.ll_1.lx_1.j();e.k();){var i=e.l(),l=new I3(i,a),u=r.t1(l),s;if(u==null){var f=t.gp(i,a);r.r2(l,f),s=f}else s=u;var _=s;if(_>0){var h=_-1|0;return r.r2(l,h),i}}return a4(n.ll_1.lx_1)}function zb(n,r){var t=r.d12_1,a=n.d12_1;return u0(t,a)}function Gb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.a12_1.y1_1,l=t.a12_1.y1_1;e=u0(i,l)}return e}}function Wb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.b12_1.eh_1,l=t.b12_1.eh_1;e=u0(i,l)}return e}}function Ub(n){return n.jj_1}function Xb(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function Y4(){this.ji_1=11}v(Y4).i14=function(n){return n.xj_1.equals(I2())?Z5():n.jk_1.hl_1.vw_1},v(Y4).uq=function(n){return n.jk_1.qx()?n.jm(o,o,o,nr(),n.yj_1.equals(me())?Hn():n.yj_1):n},v(Y4).j14=function(n,r,t,a,e){var i=q3.a13(n),l=i.k14(n.ll_1),u=n.hl_1.vl()?n.hl_1.ex(r,t,a,e):new sn(0,0,r,t),s=n.hl_1.vl()&&n.hl_1.vw_1.equals(Ce()),f=s?0:w(r,t)-u.rw()|0,_;if(f>0){var h=i.b13(n.ll_1).t1(n.hl_1.ax_1);_=h??0}else _=0;var c=_,d=u.rw()+f|0;return new Uh(d<=l&&f<=c,d,l,f,c)},v(Y4).l14=function(n,r,t,a,e){var i=r>=t,l=i?t/r:r/t,u=q3.a13(n).k14(n.ll_1),s=n.hl_1.vl()&&n.hl_1.vw_1.equals(Ce()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=R1(T0(_*l),16,1024),c=i?E(_,h):E(h,_),d=c.qb(),g=c.rb();if(!s&&w(d,g)>u)continue n;if(this.j14(n,d,g,a,e).u12_1)return E(d,g)}while(16<=f);return null},v(Y4).m14=function(n,r,t,a,e){var i=this.j14(n,r,t,a,e);if(i.u12_1)return null;var l;if(i.x12_1>i.y12_1){var u=J().zk_1.t1(n.hl_1.ax_1),s=u==null?null:u.fh_1,f=s??"that color";l="The border needs "+i.x12_1+" "+f+" pieces, but your sets have "+i.y12_1+"."}else l=""+r+" x "+t+" needs "+i.v12_1+" pieces, but your sets have "+i.w12_1+" usable 1x1 pieces.";return l},v(Y4).n14=function(n){return n.qx()?q3.a13(n).b13(n.ll_1):null},v(Y4).pq=function(n,r){var t=this.uq(r),a=R1(t.uj_1,16,1024),e=R1(t.vj_1,16,1024),i=t.jk_1,l=t.xj_1.equals(I2());if(i.qx()){var u=this.m14(i,a,e,n.mn_1,n.nn_1);if(u!=null){var s=R4.l14(i,a,e,n.mn_1,n.nn_1),f=s==null?null:s.zb_1;throw new xe(u,f,s==null?null:s.ac_1)}}var _=i.hl_1.vl()?i.hl_1.dx(a,e,n.mn_1,n.nn_1,l):new sn(0,0,a,e),h=new Int32Array(w(n.mn_1,n.nn_1));if(n.pn(h,0,n.mn_1,0,0,n.mn_1,n.nn_1),i.rx()){var c=ha,d=h,g=_.pw_1,k=_.qw_1,p=Math.max(g,k);h=c.ky(d,n.mn_1,n.nn_1,i.ml_1,i.nl_1,p)}for(var m=this.o14(h,n.mn_1,n.nn_1,_.pw_1,_.qw_1,t,l),b=i.hl_1.vl()&&this.i14(t).equals(Ce()),y=b?11:i.hl_1.ax_1,C=i.qx()?Ob(this,m,_,w(a,e)-_.rw()|0,b,t):i4.qq(c3.tq(K8.p14(m,_.pw_1,_.qw_1,c3.sq(t),t.ek_1,t.dk_1),_.pw_1,_.qw_1,t),_.pw_1,_.qw_1,i.ul_1),B=0,I=w(a,e),q=new Int32Array(I);B<I;)q[B]=y,B=B+1|0;var A=q,j=0,x=_.qw_1;if(j<x)do{var M=j;j=j+1|0;var S=w(_.ow_1+M|0,a)+_.nw_1|0,T=w(M,_.pw_1),D=w(M+1|0,_.pw_1),R=C;g2(R,A,S,T,D)}while(j<x);var F=i.hl_1.vl()?i.nx(i.hl_1.gx(o,o,o,o,o,o,o,_)):i;return c3.rq(A,t.jm(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,F))},v(Y4).o14=function(n,r,t,a,e,i,l){var u=l?a*5/(e*6):a/e,s=r/t,f,_,h,c;s>u?(_=t,f=R1(T0(t*u),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=R1(T0(r/u),1,t),h=0,c=(t-_|0)/2|0);var d=dl(i.gk_1)*255,g=dl(i.hk_1),k=dl(i.ik_1),p=new Int32Array(w(w(a,e),3)),m=0;if(m<e)do{var b=m;m=m+1|0;var y=R1(w(b,_)/e|0,0,_-1|0),C=y+1|0,B=w(b+1|0,_)/e|0,I=Math.max(C,B),q=d2(I,_),A=0;if(A<a)do{var j=A;A=A+1|0;for(var x=R1(w(j,f)/a|0,0,f-1|0),M=x+1|0,S=w(j+1|0,f)/a|0,T=Math.max(M,S),D=d2(T,f),R=new e1(0,0),F=new e1(0,0),N=new e1(0,0),G=0,z=(q-y|0)/6|0,X=Math.max(1,z),H=(D-x|0)/6|0,U=Math.max(1,H),$=y;$<q;){for(var K=x;K<D;){var Q=n[(w(c+$|0,r)+h|0)+K|0],Y=R,Z=Q>>16&255;R=Z2(Y,C0(Z));var r1=F,n1=Q>>8&255;F=Z2(r1,C0(n1));var t1=N,L=Q&255;N=Z2(t1,C0(L)),G=G+1|0,K=K+U|0}$=$+X|0}var a1=(G4(R)/G-128)*g+128+d,i1=(G4(F)/G-128)*g+128+d,l1=(G4(N)/G-128)*g+128+d,h1=.299*a1+.587*i1+.114*l1;a1=h1+(a1-h1)*k,i1=h1+(i1-h1)*k,l1=h1+(l1-h1)*k;var f1=w(w(b,a)+j|0,3);p[f1]=R1(T0(a1),0,255),p[f1+1|0]=R1(T0(i1),0,255),p[f1+2|0]=R1(T0(l1),0,255)}while(A<a)}while(m<e);return p},v(Y4).dn=function(n,r,t,a,e){var i=a.jk_1,l=i.hl_1.vl()&&this.i14(a).equals(Ce());if(!l&&!i.qx()&&e==null)return null;var u=i.hl_1.cx_1,s=u??(i.hl_1.vl()?i.hl_1.ex(r,t,r,t):new sn(0,0,r,t)),f;if(l||e!=null){for(var _=0,h=w(r,t),c=Br(h);_<h;){var d=_,g;l&&!s.sw(d%r|0,d/r|0)?g=!0:g=(e==null?null:e[d])===!0,c[d]=g,_=_+1|0}f=c}else f=null;var k=f;if(!i.qx())return new cl(k,null,null);var p=q3.a13(i),m=w(r,t),b=Array(m),y=y0(),C=0,B=n.length-1|0;if(C<=B)do{var I=C;C=C+1|0;var q;(k==null?null:k[I])!==!0?q=!s.sw(I%r|0,I/r|0):q=!1,q&&(b[I]=Xh(i,y,p,n[I]))}while(C<=B);var A=0,j=(t+15|0)/16|0;if(A<j)do{var x=A;A=A+1|0;var M=0,S=(r+15|0)/16|0;if(M<S)do{var T=M;M=M+1|0;var D=w(x,16),R=w(x,16)+16|0,F=Math.min(t,R);if(D<F)do{var N=D;D=D+1|0;var G=w(T,16),z=w(T,16)+16|0,X=Math.min(r,z);if(G<X)do{var H=G;G=G+1|0;var U=w(N,r)+H|0,$;(k==null?null:k[U])!==!0?$=b[U]==null:$=!1,$&&(b[U]=Xh(i,y,p,n[U]))}while(G<X)}while(D<F)}while(M<S)}while(A<j);return new cl(k,b,p)},v(Y4).dl=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.dn(n,r,t,a,e):i.dn.call(this,n,r,t,a,e)},v(Y4).fn=function(n,r,t){for(var a=n.ll_1,e=m0(P1(t,10),16),i=pn(e),l=t.j();l.k();){var u=l.l(),s=E(new I3(u.pg_1,u.qg_1.eh_1),u.rg_1);i.r2(s.zb_1,s.ac_1)}for(var f=i,_=r.ep_1.u1(),h=V(),c=_.j();c.k();){var d=c.l();a.lx_1.r(d.q14_1)&&h.f(d)}for(var g=h,k=f.u1(),p=V(),m=k.j();m.k();){var b=m.l();a.lx_1.r(b.q14_1)&&p.f(b)}for(var y=l6($2(g,p)),C=V(),B=y.j();B.k();){var I=B.l(),q=J().zk_1.t1(I.r14_1),A;if(q==null)A=null;else{var j=r.gp(I.q14_1,I.r14_1),x=f.t1(I);A=new hl(I.q14_1,q,j,x??0)}var M=A;M==null||C.f(M)}for(var S=C,T=zb,D=new ir(T),R=Gb(D),F=new ir(R),N=Wb(F),G=new ir(N),z=q0(S,G),X=0,H=t.j();H.k();){var U=H.l(),$=X;X=$+m0(U.rg_1-U.bh_1|0,0)|0}for(var K=X,Q=V(),Y=z.j();Y.k();){var Z=Y.l();Z.d12_1>0&&Q.f(Z)}for(var r1=y1(P1(Q,10)),n1=Q.j();n1.k();){var t1=n1.l(),L=t1.a12_1;r1.f(L)}for(var a1=l6(r1),i1=V(),l1=z.j();l1.k();){var h1=l1.l();h1.a12_1.equals(aa())&&i1.f(h1)}for(var f1=0,p1=i1.j();p1.k();){var b1=p1.l(),_1=f1,m1=r.fp_1.t1(b1.b12_1.eh_1),v1=m1??0;f1=_1+R1(b1.d12_1-(b1.c12_1-v1|0)|0,0,v1)|0}var o1=f1,c1=V();a1.o()>1&&c1.f("This build mixes "+Z0(a1,", ",o,o,o,o,Ub)+". Their shapes and shine differ, so choose a single stud style for a more even look."),o1>0&&c1.f(""+o1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.kl_1&&c1.f("Spare parts are included. Sets ship only a few of each, and not every set has them."),K>0&&c1.f(""+K+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var N1=c1.y3(),g1=0,x1=z.j();x1.k();){var F1=x1.l(),j1=g1;g1=j1+F1.d12_1|0}for(var I1=g1,k1=0,w1=z.j();w1.k();){var Q1=w1.l(),M1=k1;k1=M1+Q1.c12_1|0}for(var G1=k1,s0=0,r0=z.j();r0.k();){var K1=r0.l(),i0=s0;s0=i0+K1.e12()|0}for(var $1=s0,a0=0,Z1=t.j();Z1.k();){var e0=Z1.l(),V1=a0;a0=V1+e0.wg_1}for(var w0=a0,c0=0,g0=t.j();g0.k();){var B0=g0.l(),l0=c0;c0=l0+B0.xg_1}for(var R0=c0,k0=0,v0=t.j();v0.k();){var f0=v0.l(),b0=k0;k0=b0+f0.ug_1*f0.bh_1}var p0=k0;return new Wh(z,I1,G1,$1,w0,R0,p0,a1,o1,Nb(this,n,f),N1)},v(Y4).ki=function(n){if(n.xi_1==null)return n;for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,l;if(i<=0)l=null;else{var u=e.ug_1*i,s=e.vg_1*i;l=e.pu(o,o,i,o,o,o,o,u,s,o,o,o,0)}var f=l;f==null||t.f(f)}var _=t;return n.zu(o,o,o,o,o,o,o,o,o,_)};var R4;function Aq(){return R4}function Hb(n,r,t,a,e,i,l,u,s,f,_){var h=_.length,c=new Int32Array(w(h,a)),d=0,g=e.length-1|0;if(d<=g)do{var k=d;d=d+1|0;var p=w(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(d<=g);var m=0;if(m<h)do{var b=m;m=m+1|0;var y=1;if(y<a)do{var C=y;y=y+1|0;var B=w(b,a)+C|0;c[B]=c[B]+c[(w(b,a)+C|0)-1|0]|0}while(y<a)}while(m<h);for(var I=0,q=new Int32Array(h);I<h;){var A=I,j=l[A]/25|0;q[A]=Math.max(2,j),I=I+1|0}for(var x=q,M=0,S=r.length,T=new Int32Array(S);M<S;){var D=M;T[D]=w(r[D],16),M=M+1|0}for(var R=T,F=l.slice(),N=new Int32Array(h),G=new Int32Array(e.length),z=0,X=Array(h);z<h;){var H=z;X[H]=X2(J().zk_1,_[H]),z=z+1|0}var U=X,$=0;if($<a)do{var K=$;$=$+1|0;var Q=0;if(Q<t)do{var Y=Q;Q=Q+1|0;var Z=w(K,t)+Y|0,r1=R1((R[w(Z,3)]+8|0)>>4,0,255),n1=R1((R[w(Z,3)+1|0]+8|0)>>4,0,255),t1=R1((R[w(Z,3)+2|0]+8|0)>>4,0,255),L=Z3(r1,n1,t1),a1=L[0]*32,i1=T0(a1),l1=L[1]*32,h1=T0(l1),f1=L[2]*32,p1=T0(f1),b1=-1,_1=2147483647,m1=-1,v1=2147483647,o1=0;if(o1<h)n:do{var c1=o1;if(o1=o1+1|0,F[c1]<=0)continue n;var N1=i1-u[c1]|0,g1=h1-s[c1]|0,x1=p1-f[c1]|0,F1=((w(N1,N1)+w(g1,g1)|0)+w(x1,x1)|0)+i[c1]|0;F1<v1&&(v1=F1,m1=c1),N[c1]<(c[w(c1,a)+K|0]+x[c1]|0)&&F1<_1&&(_1=F1,b1=c1)}while(o1<h);var j1=b1>=0?b1:m1;G[Z]=j1,F[j1]=F[j1]-1|0,N[j1]=N[j1]+1|0;var I1=w(w(r1-U[j1].oh_1|0,16),58)/100|0,k1=w(w(n1-U[j1].ph_1|0,16),58)/100|0,w1=w(w(t1-U[j1].qh_1|0,16),58)/100|0;X8(t,a,R,I1,k1,w1,Y+1|0,K,7),X8(t,a,R,I1,k1,w1,Y-1|0,K+1|0,3),X8(t,a,R,I1,k1,w1,Y,K+1|0,5),X8(t,a,R,I1,k1,w1,Y+1|0,K+1|0,1)}while(Q<t)}while($<a);return G}function Hr(n,r,t,a,e,i,l,u){var s=n[l]-r[u]|0,f=t[l]-a[u]|0,_=e[l]-i[u]|0;return(w(s,s)+w(f,f)|0)+w(_,_)|0}function Kb(n){return function(r){return n[r]}}function $b(n){return n}function U8(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return W;var f=w(w(u,n)+l|0,3);t[f]=R1(t[f]+(w(a,s)/16|0)|0,0,4080),t[f+1|0]=R1(t[f+1|0]+(w(e,s)/16|0)|0,0,4080),t[f+2|0]=R1(t[f+2|0]+(w(i,s)/16|0)|0,0,4080)}function X8(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return W;var f=w(w(u,n)+l|0,3);t[f]=R1(t[f]+(w(a,s)/16|0)|0,0,4080),t[f+1|0]=R1(t[f+1|0]+(w(e,s)/16|0)|0,0,4080),t[f+2|0]=R1(t[f+2|0]+(w(i,s)/16|0)|0,0,4080)}function H8(){this.c13_1=32}v(H8).d13=function(n,r,t,a,e,i){var l=w(r,t),u=a.length;if(!(u>0&&fd(e)>=l)){var s="Not enough pieces";throw B1(u1(s))}var f=new Int32Array(u),_=new Int32Array(u),h=new Int32Array(u),c=0;if(c<u)do{var d=c;c=c+1|0;var g=X2(J().zk_1,a[d]),k=Z3(g.oh_1,g.ph_1,g.qh_1),p=k[0]*32;f[d]=T0(p);var m=k[1]*32;_[d]=T0(m);var b=k[2]*32;h[d]=T0(b)}while(c<u);var y=new Int32Array(l),C=new Int32Array(l),B=new Int32Array(l),I=0;if(I<l)do{var q=I;I=I+1|0;var A=Z3(n[w(q,3)],n[w(q,3)+1|0],n[w(q,3)+2|0]),j=A[0]*32;y[q]=T0(j);var x=A[1]*32;C[q]=T0(x);var M=A[2]*32;B[q]=T0(M)}while(I<l);var S=new Int32Array(u),T=new Int32Array(l),D=new Int32Array(l),R=new Int32Array(u),F=0;if(F<48)do{var N=F;F=F+1|0,Sw(R,0);var G=0;if(G<l)do{var z=G;G=G+1|0;var X=-1,H=2147483647,U=2147483647,$=0;if($<u)do{var K=$;$=$+1|0;var Q=Hr(y,f,C,_,B,h,z,K)+S[K]|0;Q<H?(U=H,H=Q,X=K):Q<U&&(U=Q)}while($<u);T[z]=X,D[z]=U===2147483647?536870911:U-H|0;var Y=X;R[Y]=R[Y]+1|0}while(G<l);var Z=!1,r1=0;if(r1<u)r:do{var n1=r1;r1=r1+1|0;var t1=R[n1]-e[n1]|0;if(t1<=0)continue r;Z=!0;var L=new Int32Array(R[n1]),a1=0,i1=0;if(i1<l)do{var l1=i1;if(i1=i1+1|0,T[l1]===n1){var h1=a1;a1=h1+1|0,L[h1]=D[l1]}}while(i1<l);Lw(L),S[n1]=d2((S[n1]+d2(L[t1-1|0],16777216)|0)+1|0,268435456)}while(r1<u)}while(Z&&F<48);var f1=0;if(f1<u)n:do{var p1=f1;if(f1=f1+1|0,R[p1]<=e[p1])continue n;var b1=z4(0,l),_1=V(),m1=b1.v_1,v1=b1.w_1;if(m1<=v1)do{var o1=m1;m1=m1+1|0,T[o1]===p1&&_1.f(o1)}while(o1!==v1);var c1=_1,N1=Kb(D),g1=q0(c1,v3([N1,$b])),x1=g1.j();r:for(;x1.k();){var F1=x1.l();if(R[p1]<=e[p1])break r;var j1=-1,I1=2147483647,k1=0;if(k1<u)do{var w1=k1;if(k1=k1+1|0,w1!==p1&&R[w1]<e[w1]){var Q1=Hr(y,f,C,_,B,h,F1,w1);Q1<I1&&(I1=Q1,j1=w1)}}while(k1<u);T[F1]=j1,R[p1]=R[p1]-1|0;var M1=j1;R[M1]=R[M1]+1|0}}while(f1<u);if(i)return Hb(this,n,r,t,T,S,e,f,_,h,a);var G1=0;if(G1<2)do{var s0=G1;G1=G1+1|0;var r0=0;if(r0<l)do{var K1=r0;r0=r0+1|0;var i0=Hr(y,f,C,_,B,h,K1,T[K1]),$1=T[K1],a0=i0,Z1=0;if(Z1<u)do{var e0=Z1;if(Z1=Z1+1|0,R[e0]<e[e0]){var V1=Hr(y,f,C,_,B,h,K1,e0);V1<a0&&(a0=V1,$1=e0)}}while(Z1<u);if($1!==T[K1]){var w0=T[K1];R[w0]=R[w0]-1|0;var c0=$1;R[c0]=R[c0]+1|0,T[K1]=$1}}while(r0<l)}while(G1<2);var g0=49734321,B0=w(l,6),l0=0;if(l0<B0)do{var R0=l0;l0=l0+1|0,g0=w(g0,1103515245)+12345|0;var k0=((g0>>>8|0)&1048575)%l|0;g0=w(g0,1103515245)+12345|0;var v0=((g0>>>8|0)&1048575)%l|0,f0=T[k0],b0=T[v0];f0!==b0&&(Hr(y,f,C,_,B,h,k0,b0)+Hr(y,f,C,_,B,h,v0,f0)|0)<(Hr(y,f,C,_,B,h,k0,f0)+Hr(y,f,C,_,B,h,v0,b0)|0)&&(T[k0]=b0,T[v0]=f0)}while(l0<B0);return T},v(H8).p14=function(n,r,t,a,e,i){for(var l=a.o(),u=new Int32Array(l),s=new Int32Array(l),f=new Int32Array(l),_=0,h=new Float64Array(l);_<l;){var c=_,d;if(!e.equals(E8()))d=0;else{var g;switch(a.n(c).hh_1.y1_1){case 0:g=0;break;case 1:g=4.8;break;case 2:g=14.5;break;default:Rn();break}d=g}h[c]=d,_=_+1|0}var k=h,p=0;if(p<l)do{var m=p;p=p+1|0;var b=Z3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),y=b[0]*32;u[m]=T0(y);var C=b[1]*32;s[m]=T0(C);var B=b[2]*32;f[m]=T0(B)}while(p<l);for(var I=0,q=n.length,A=new Int32Array(q);I<q;){var j=I;A[j]=w(n[j],16),I=I+1|0}var x=A,M=new Int32Array(w(r,t)),S=0;if(S<t)do{var T=S;S=S+1|0;var D=0;if(D<r)n:do{var R=D;D=D+1|0;var F=w(T,r)+R|0,N=R1((x[w(F,3)]+8|0)>>4,0,255),G=R1((x[w(F,3)+1|0]+8|0)>>4,0,255),z=R1((x[w(F,3)+2|0]+8|0)>>4,0,255),X=Z3(N,G,z),H=X[0]*32,U=T0(H),$=X[1]*32,K=T0($),Q=X[2]*32,Y=T0(Q),Z=0,r1=17976931348623157e292,n1=0;if(n1<l)do{var t1=n1;n1=n1+1|0;var L=U-u[t1]|0,a1=K-s[t1]|0,i1=Y-f[t1]|0,l1=(w(L,L)+w(a1,a1)|0)+w(i1,i1)|0,h1=Math.sqrt(l1)/32+k[t1];h1<r1&&(r1=h1,Z=t1)}while(n1<l);if(M[F]=a.n(Z).eh_1,!i)continue n;var f1=w(w(N-a.n(Z).oh_1|0,16),58)/100|0,p1=w(w(G-a.n(Z).ph_1|0,16),58)/100|0,b1=w(w(z-a.n(Z).qh_1|0,16),58)/100|0;U8(r,t,x,f1,p1,b1,R+1|0,T,7),U8(r,t,x,f1,p1,b1,R-1|0,T+1|0,3),U8(r,t,x,f1,p1,b1,R,T+1|0,5),U8(r,t,x,f1,p1,b1,R+1|0,T+1|0,1)}while(D<r)}while(S<t);return M};var K8;function xq(){return K8}function wl(){}v(wl).s14=function(){return Z0(J1([`0 FILE 3811.dat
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
`]),"")};var gl;function Mq(){return gl}function $8(n,r,t,a,e,i,l,u){u=u===o?0:u,this.t14_1=n,this.u14_1=r,this.v14_1=t,this.w14_1=a,this.x14_1=e,this.y14_1=i,this.z14_1=l,this.a15_1=u}function Hh(n,r,t){this.b15_1=n,this.c15_1=r,this.d15_1=t}function Kh(n,r){this.e15_1=n,this.f15_1=r}function $h(n,r,t,a,e,i){this.g15_1=n,this.h15_1=r,this.i15_1=t,this.j15_1=a,this.k15_1=e,this.l15_1=i}function kl(n){var r=n.m15_1,t=Ja;return si("files",1,t,ey(),null),r.q1()}function pl(n,r){var t=n.n15_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var l;n:{var u=kl(p2()),s=r.toLowerCase();if(!u.r1(s)){l=null;break n}var f=new J6,_=new Kr,h=new J6,c=new Kr,d=new J6,g=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=p2(),p=r.toLowerCase();Jh(k,p,g,16,f,_,h,c,d,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),b=f.a4(),y=0;y<b.length;){var C=0;if(C<3)do{var B=C;C=C+1|0,b[y+B|0]<m[B]&&(m[B]=b[y+B|0]),b[y+B|0]>m[B+3|0]&&(m[B+3|0]=b[y+B|0])}while(C<3);y=y+3|0}l=new $h(b,_.a4(),h.a4(),c.a4(),d.a4(),m)}var I=l;t.r2(a,I),i=I}else i=e;return i}function Jh(n,r,t,a,e,i,l,u,s,f){var _=kl(n).t1(r),h;if(_==null)return W;h=_;var c=h;if(f>12)return W;var d=c.j();n:for(;d.k();){var g=d.l(),k=zn(g,_4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var b=p;m[b]=Nt(k.n(2+b|0)),p=p+1|0}var y=m,C=new Float64Array(12);C[0]=Me(t,y[0],y[1],y[2]),C[1]=Pe(t,y[0],y[1],y[2]),C[2]=Se(t,y[0],y[1],y[2]);var B=0;if(B<3)do{var I=B;B=B+1|0;var q=0;if(q<3)do{var A=q;q=q+1|0,C[(3+w(I,3)|0)+A|0]=t[3+w(I,3)|0]*y[3+A|0]+t[(3+w(I,3)|0)+1|0]*y[6+A|0]+t[(3+w(I,3)|0)+2|0]*y[9+A|0]}while(q<3)}while(B<3);Jh(n,Z0(k.o1(14,k.o())," "),C,bl(a,k.n(1)),e,i,l,u,s,f+1|0);break;case"2":if(k.o()<8)continue n;for(var j=0,x=new Float64Array(6);j<6;){var M=j;x[M]=Nt(k.n(2+M|0)),j=j+1|0}var S=x;l.y15(Me(t,S[0],S[1],S[2])),l.y15(Pe(t,S[0],S[1],S[2])),l.y15(Se(t,S[0],S[1],S[2])),l.y15(Me(t,S[3],S[4],S[5])),l.y15(Pe(t,S[3],S[4],S[5])),l.y15(Se(t,S[3],S[4],S[5])),u.z15(bl(a,k.n(1)));break;case"3":case"4":var T=k.n(0)==="3"?3:4;if(k.o()<(2+w(T,3)|0))continue n;for(var D=0,R=w(T,3),F=new Float64Array(R);D<R;){var N=D;F[N]=Nt(k.n(2+N|0)),D=D+1|0}var G=F,z=bl(a,k.n(1)),X=0,H=T-2|0;if(X<H)do{var U=X;X=X+1|0;for(var $=new Int32Array([0,U+1|0,U+2|0]),K=0,Q=$.length;K<Q;){var Y=$[K];K=K+1|0,e.y15(Me(t,G[w(Y,3)],G[w(Y,3)+1|0],G[w(Y,3)+2|0])),e.y15(Pe(t,G[w(Y,3)],G[w(Y,3)+1|0],G[w(Y,3)+2|0])),e.y15(Se(t,G[w(Y,3)],G[w(Y,3)+1|0],G[w(Y,3)+2|0]))}}while(X<H);var Z=0,r1=T-2|0;if(Z<r1)do{var n1=Z;Z=Z+1|0,i.z15(z)}while(Z<r1);break;case"5":if(k.o()<14)continue n;for(var t1=0,L=new Float64Array(12);t1<12;){var a1=t1;L[a1]=Nt(k.n(2+a1|0)),t1=t1+1|0}var i1=L,l1=0;if(l1<4)do{var h1=l1;l1=l1+1|0,s.y15(Me(t,i1[w(h1,3)],i1[w(h1,3)+1|0],i1[w(h1,3)+2|0])),s.y15(Pe(t,i1[w(h1,3)],i1[w(h1,3)+1|0],i1[w(h1,3)+2|0])),s.y15(Se(t,i1[w(h1,3)],i1[w(h1,3)+1|0],i1[w(h1,3)+2|0]))}while(l1<4);break}}}function Jb(n,r,t){return Yb(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function Yb(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((w(t,3)+255|0)/4|0)<<16|((w(a,3)+255|0)/4|0)<<8|((w(e,3)+255|0)/4|0)}function Zb(n,r,t,a,e,i,l){var u=r[1]-r[0],s=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],d=s*c-f*h,g=f*_-u*c,k=u*h-s*_,p=d*d+g*g+k*k,m=Math.sqrt(p);if(m===0)return 6;d=d/m,g=g/m,k=k/m;var b=-.48*e+.36*i,y=-.8*l,C=(-.48*i-.36*e)*l,B=d*b+g*y+k*C;B<0&&(B=-B);var I=X1(B*8+.5);return I>8?8:I}function Qb(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,l=(r>>8&255)*e,u=(r&255)*e;return a&&(i=i*.42+255*.58,l=l*.42+255*.58,u=u*.42+255*.58),ml(n,i)<<16|ml(n,l)<<8|ml(n,u)}function ml(n,r){var t=X1(r+.5);return t<0?0:t>255?255:t}function Vb(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function ny(n,r,t,a,e,i,l,u,s,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return W;var c=r[0],d=r[1],g=r[2],k=Math.min(c,d,g),p=X1(k),m=r[0],b=r[1],y=r[2],C=Math.max(m,b,y),B=X1(C)+1|0,I=t[0],q=t[1],A=t[2],j=Math.min(I,q,A),x=X1(j),M=t[0],S=t[1],T=t[2],D=Math.max(M,S,T),R=X1(D)+1|0;p<0&&(p=0),x<0&&(x=0),B>(e-1|0)&&(B=e-1|0),R>(i-1|0)&&(R=i-1|0);var F=x,N=R;if(F<=N)do{var G=F;F=F+1|0;var z=G+.5,X=p,H=B;if(X<=H)n:do{var U=X;X=X+1|0;var $=U+.5,K=(r[2]-r[1])*(z-t[1])-(t[2]-t[1])*($-r[1]),Q=(r[0]-r[2])*(z-t[2])-(t[0]-t[2])*($-r[2]),Y=(r[1]-r[0])*(z-t[0])-(t[1]-t[0])*($-r[0]);if(h<0&&(K=-K,Q=-Q,Y=-Y),K<0||Q<0||Y<0)continue n;var Z=K+Q+Y;if(Z===0)continue n;var r1=(K*a[0]+Q*a[1]+Y*a[2])/Z,n1=w(G,e)+U|0;r1<l[n1]&&(l[n1]=r1,u[n1]=f,s[n1]=_)}while(U!==H)}while(G!==N)}function Yh(n,r,t,a,e,i,l,u,s,f,_,h){var c=e-r,d=Math.abs(c),g=i-t,k=Math.abs(g),p=Math.max(d,k),m=X1(p*2)+1|0,b=0;if(b<=m)n:do{var y=b;b=b+1|0;var C=y/m,B=X1(r+(e-r)*C),I=X1(t+(i-t)*C);if(B<0||I<0||B>=u||I>=s)continue n;var q=a+(l-a)*C,A=w(I,u)+B|0;q<=f[A]+1.5&&(_[A]=h)}while(y!==m)}function ry(n,r,t,a){var e=y0(),i=new Kr,l=new Int8Array(r.length),u=0,s=r.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.x15_1>=256)_=ty(n,_,i),h=V0(e.t1(_));else{h=i.x15_1;var c=_,d=h;e.r2(c,d),i.z15(_)}l[f]=d4(h)}while(u<=s);return new ze(t,a,i.a4(),l)}function ty(n,r,t){var a=t.n(0),e=2147483647,i=0,l=t.x15_1;if(i<l)do{var u=i;i=i+1|0;var s=t.n(u),f=(s>>16&255)-(r>>16&255)|0,_=(s>>8&255)-(r>>8&255)|0,h=(s&255)-(r&255)|0,c=(w(f,f)+w(_,_)|0)+w(h,h)|0;c<e&&(e=c,a=s)}while(i<l);return a}function J6(){this.u15_1=new Float64Array(256),this.v15_1=0}v(J6).y15=function(n){this.v15_1===this.u15_1.length&&(this.u15_1=ls(this.u15_1,w(this.v15_1,2)));var r=this.u15_1,t=this.v15_1;this.v15_1=t+1|0,r[t]=n},v(J6).a4=function(){return ls(this.u15_1,this.v15_1)};function Kr(){this.w15_1=new Int32Array(64),this.x15_1=0}v(Kr).z15=function(n){this.x15_1===this.w15_1.length&&(this.w15_1=Wa(this.w15_1,w(this.x15_1,2)));var r=this.w15_1,t=this.x15_1;this.x15_1=t+1|0,r[t]=n},v(Kr).n=function(n){return this.w15_1[n]},v(Kr).a4=function(){return Wa(this.w15_1,this.x15_1)};function ay(){for(var n=y0(),r="",t=V(),a=zn(gl.s14(),_4([10])).j();a.k();){var e=a.l();if(s3(e,"0 FILE ")){var i=r;if(C1(i)>0){var l=r,u=t;n.r2(l,u)}var s=Mi(e,7);r=u1(b4(P2(s)?s:d1())),t=V()}else n8(e)||t.f(e)}var f=r;if(C1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function ey(){return za(function(n){return kl(n)},1,0,0)}function Me(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function Pe(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function Se(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function bl(n,r){var t=Y0(r),a=t??16;return a===16?n:a}function lr(n,r,t,a,e){return a*n+e*r*t}function ur(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function $r(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function Zh(n,r,t,a,e,i,l,u,s,f){var _=lr(e,i,l,u,f),h=ur(i,l,e,u,s,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function Qh(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function iy(n,r,t,a,e,i,l){return function(u,s,f){return Zh(n,r,t,a,e,i,l,u,s,f),W}}function ly(n,r,t,a,e,i,l,u){return function(s,f,_){return Zh(r,t,a,e,i,l,u,n.v14_1+n.y14_1[0]*s+n.y14_1[1]*f+n.y14_1[2]*_,n.w14_1+n.y14_1[3]*s+n.y14_1[4]*f+n.y14_1[5]*_,n.x14_1+n.y14_1[6]*s+n.y14_1[7]*f+n.y14_1[8]*_),W}}function pa(){yl=this;var n=this;n.m15_1=Ei(ay),this.n15_1=y0(),this.o15_1=.8,this.p15_1=.6,this.q15_1=.8,this.r15_1=.6,this.s15_1=16777215,this.t15_1=14722342}v(pa).a16=function(n,r,t,a,e,i){var l=a?-1:1,u=.8,s=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)Qh(e,iy(f,_,h,c,u,l,s));else{var d=n.j();n:for(;d.k();){var g=d.l(),k=pl(this,g.t14_1),p;if(k==null)continue n;p=k;var m=p;Qh(m.l15_1,ly(g,f,_,h,c,u,l,s))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var b=12,y=r-b*2,C=_._v-f._v,B=y/Math.max(C,1),I=t-b*2,q=c._v-h._v,A=I/Math.max(q,1),j=Math.min(B,A),x=(r-(_._v-f._v)*j)/2-f._v*j,M=(t-(c._v-h._v)*j)/2-h._v*j,S=w(r,t),T=0,D=new Float64Array(S);T<S;)D[T]=17976931348623157e292,T=T+1|0;for(var R=D,F=0,N=new Int32Array(S);F<S;)N[F]=16777215,F=F+1|0;for(var G=N,z=0,X=new Int32Array(S);z<S;)X[z]=-1,z=z+1|0;for(var H=X,U=new Float64Array(3),$=new Float64Array(3),K=new Float64Array(3),Q=new Float64Array(3),Y=new Float64Array(3),Z=new Float64Array(3),r1=V(),n1=0,t1=n.j();t1.k();){var L=t1.l(),a1=n1;n1=a1+1|0;var i1=G0(a1);n:{var l1=pl(p2(),L.t14_1),h1;if(l1==null)break n;h1=l1;for(var f1=h1,p1=L.z14_1===0||L.z14_1===2,b1=f1.g15_1,_1=0,m1=0;_1<b1.length;){var v1=0;if(v1<3)do{var o1=v1;v1=v1+1|0;var c1=b1[_1+w(o1,3)|0],N1=b1[(_1+w(o1,3)|0)+1|0],g1=b1[(_1+w(o1,3)|0)+2|0];Q[o1]=L.v14_1+L.y14_1[0]*c1+L.y14_1[1]*N1+L.y14_1[2]*g1,Y[o1]=L.w14_1+L.y14_1[3]*c1+L.y14_1[4]*N1+L.y14_1[5]*g1,Z[o1]=L.x14_1+L.y14_1[6]*c1+L.y14_1[7]*N1+L.y14_1[8]*g1,U[o1]=lr(u,l,s,Q[o1],Z[o1])*j+x,$[o1]=ur(l,s,u,Q[o1],Y[o1],Z[o1])*j+M,K[o1]=$r(s,l,u,Q[o1],Y[o1],Z[o1])}while(v1<3);var x1=f1.h15_1[m1],F1=Jb(p2(),x1,L.u14_1),j1=Zb(p2(),Q,Y,Z,u,s,l);ny(p2(),U,$,K,r,t,R,G,H,Qb(p2(),F1,j1,p1),i1),_1=_1+9|0,m1=m1+1|0}var I1=Vb(p2(),L.u14_1,p1),k1=f1.i15_1;for(_1=0;_1<k1.length;){p2();var w1=k1[_1],Q1=k1[_1+1|0],M1=k1[_1+2|0],G1=L.v14_1+L.y14_1[0]*w1+L.y14_1[1]*Q1+L.y14_1[2]*M1,s0=L.w14_1+L.y14_1[3]*w1+L.y14_1[4]*Q1+L.y14_1[5]*M1,r0=L.x14_1+L.y14_1[6]*w1+L.y14_1[7]*Q1+L.y14_1[8]*M1,K1=lr(u,l,s,G1,r0)*j+x,i0=ur(l,s,u,G1,s0,r0)*j+M,$1=$r(s,l,u,G1,s0,r0),a0=new k2(K1,i0,$1),Z1=a0.qb(),e0=a0.rb(),V1=a0.tf();p2();var w0=k1[_1+3|0],c0=k1[_1+4|0],g0=k1[_1+5|0],B0=L.v14_1+L.y14_1[0]*w0+L.y14_1[1]*c0+L.y14_1[2]*g0,l0=L.w14_1+L.y14_1[3]*w0+L.y14_1[4]*c0+L.y14_1[5]*g0,R0=L.x14_1+L.y14_1[6]*w0+L.y14_1[7]*c0+L.y14_1[8]*g0,k0=lr(u,l,s,B0,R0)*j+x,v0=ur(l,s,u,B0,l0,R0)*j+M,f0=$r(s,l,u,B0,l0,R0),b0=new k2(k0,v0,f0),p0=b0.qb(),c2=b0.rb(),$0=b0.tf();Yh(p2(),Z1,e0,V1,p0,c2,$0,r,t,R,G,I1),_1=_1+6|0}var d0=f1.k15_1;for(_1=0;_1<d0.length;){p2();var L0=d0[_1],A0=d0[_1+1|0],D0=d0[_1+2|0],U0=L.v14_1+L.y14_1[0]*L0+L.y14_1[1]*A0+L.y14_1[2]*D0,N0=L.w14_1+L.y14_1[3]*L0+L.y14_1[4]*A0+L.y14_1[5]*D0,P0=L.x14_1+L.y14_1[6]*L0+L.y14_1[7]*A0+L.y14_1[8]*D0,m2=lr(u,l,s,U0,P0)*j+x,b2=ur(l,s,u,U0,N0,P0)*j+M,A2=$r(s,l,u,U0,N0,P0),S0=new k2(m2,b2,A2);p2();var l2=d0[_1+3|0],z0=d0[_1+4|0],u2=d0[_1+5|0],I0=L.v14_1+L.y14_1[0]*l2+L.y14_1[1]*z0+L.y14_1[2]*u2,L2=L.w14_1+L.y14_1[3]*l2+L.y14_1[4]*z0+L.y14_1[5]*u2,n4=L.x14_1+L.y14_1[6]*l2+L.y14_1[7]*z0+L.y14_1[8]*u2,y2=lr(u,l,s,I0,n4)*j+x,r2=ur(l,s,u,I0,L2,n4)*j+M,T2=$r(s,l,u,I0,L2,n4),E2=new k2(y2,r2,T2);p2();var u4=d0[_1+6|0],C4=d0[_1+7|0],r4=d0[_1+8|0],s2=L.v14_1+L.y14_1[0]*u4+L.y14_1[1]*C4+L.y14_1[2]*r4,z2=L.w14_1+L.y14_1[3]*u4+L.y14_1[4]*C4+L.y14_1[5]*r4,F2=L.x14_1+L.y14_1[6]*u4+L.y14_1[7]*C4+L.y14_1[8]*r4,s4=lr(u,l,s,s2,F2)*j+x,F4=ur(l,s,u,s2,z2,F2)*j+M,I4=$r(s,l,u,s2,z2,F2),q4=new k2(s4,F4,I4);p2();var O4=d0[_1+9|0],t4=d0[_1+10|0],G2=d0[_1+11|0],v4=L.v14_1+L.y14_1[0]*O4+L.y14_1[1]*t4+L.y14_1[2]*G2,v2=L.w14_1+L.y14_1[3]*O4+L.y14_1[4]*t4+L.y14_1[5]*G2,f4=L.x14_1+L.y14_1[6]*O4+L.y14_1[7]*t4+L.y14_1[8]*G2,Jn=lr(u,l,s,v4,f4)*j+x,kr=ur(l,s,u,v4,v2,f4)*j+M,pr=$r(s,l,u,v4,v2,f4),x3=new k2(Jn,kr,pr),Yn=(E2.qf_1-S0.qf_1)*(q4.rf_1-S0.rf_1)-(E2.rf_1-S0.rf_1)*(q4.qf_1-S0.qf_1),mr=(E2.qf_1-S0.qf_1)*(x3.rf_1-S0.rf_1)-(E2.rf_1-S0.rf_1)*(x3.qf_1-S0.qf_1);Yn*mr>0&&Yh(p2(),S0.qf_1,S0.rf_1,S0.sf_1,E2.qf_1,E2.rf_1,E2.sf_1,r,t,R,G,I1),_1=_1+12|0}if(i&&L.z14_1===1&&L.a15_1>0){var xn=f1.l15_1,fn=(xn[0]+xn[3])/2,on=xn[1],N4=(xn[2]+xn[5])/2;p2();var D4=L.v14_1+L.y14_1[0]*fn+L.y14_1[1]*on+L.y14_1[2]*N4,V4=L.w14_1+L.y14_1[3]*fn+L.y14_1[4]*on+L.y14_1[5]*N4,_n=L.x14_1+L.y14_1[6]*fn+L.y14_1[7]*on+L.y14_1[8]*N4,br=lr(u,l,s,D4,_n)*j+x,e6=ur(l,s,u,D4,V4,_n)*j+M,hn=$r(s,l,u,D4,V4,_n),yr=new k2(br,e6,hn),cn=yr.qb(),Zn=yr.rb();cn>6&&Zn>6&&cn<(r-6|0)&&Zn<(t-6|0)&&r1.f(new Hh(cn/r,Zn/t,L.a15_1))}}}var kt=Br(S),i6=0;if(i6<t)do{var xa=i6;i6=i6+1|0;var Ma=0;if(Ma<r)n:do{var o7=Ma;Ma=Ma+1|0;var pt=w(xa,r)+o7|0,mt=H[pt];if(mt<0||n.n(mt).z14_1!==1)continue n;var Pa=!1;(o7===0||H[pt-1|0]!==mt||o7===(r-1|0)||H[pt+1|0]!==mt||xa===0||H[pt-r|0]!==mt||xa===(t-1|0)||H[pt+r|0]!==mt)&&(Pa=!0),Pa&&(kt[pt]=!0)}while(Ma<r)}while(i6<t);var Sa=0;if(Sa<S)do{var Qn=Sa;if(Sa=Sa+1|0,kt[Qn]){G[Qn]=14722342;var td=Qn%r|0;(td+1|0)<r&&H[Qn+1|0]!==H[Qn]&&(G[Qn+1|0]=14722342),(Qn+r|0)<S&&H[Qn+r|0]!==H[Qn]&&(G[Qn+r|0]=14722342)}}while(Sa<S);return new Kh(ry(this,G,r,t),r1)},v(pa).b16=function(n,r,t,a,e,i,l){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,l===o?this.a16(n,r,t,a,e,i):l.a16.call(this,n,r,t,a,e,i)},v(pa).c16=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=pl(this,a.t14_1),i;if(e==null)continue n;i=e;var l=i,u=0;if(u<8)do{var s=u;u=u+1|0;var f=(s&1)===0?l.l15_1[0]:l.l15_1[3],_=(s&2)===0?l.l15_1[1]:l.l15_1[4],h=(s&4)===0?l.l15_1[2]:l.l15_1[5],c=a.v14_1+a.y14_1[0]*f+a.y14_1[1]*_+a.y14_1[2]*h,d=a.w14_1+a.y14_1[3]*f+a.y14_1[4]*_+a.y14_1[5]*h,g=a.x14_1+a.y14_1[6]*f+a.y14_1[7]*_+a.y14_1[8]*h;c<r[0]&&(r[0]=c),d<r[1]&&(r[1]=d),g<r[2]&&(r[2]=g),c>r[3]&&(r[3]=c),d>r[4]&&(r[4]=d),g>r[5]&&(r[5]=g)}while(u<8)}return r},v(pa).d16=function(n,r,t){for(var a=this.c16(n),e=t?-1:1,i=.8,l=.6,u=a[0],s=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var d=_[h];h=h+1|0;for(var g=new Float64Array([a[2],a[5]]),k=0,p=g.length;k<p;){var m=g[k];k=k+1|0;var b=-(-d*l+m*e*i)*.6;b>f&&(f=b,u=d,s=m)}}var y=r*20,C=u===a[0]?a[0]:a[3]-y,B=s===a[2]?a[2]:a[5]-y;return new Float64Array([C,a[1],B,C+y,a[4],B+y])};var yl;function p2(){return yl==null&&new pa,yl}function J8(){El=this;var n=this;n.e16_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.f16_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.g16_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.h16_1=[this.e16_1,this.f16_1,e,i]}v(J8).i16=function(n,r,t,a,e,i){var l=J().zk_1.t1(n.uo_1),u;l==null?u=null:u=l.oh_1<<16|l.ph_1<<8|l.qh_1;var s=u,f=s??1780276,_=t0.o16(n.to_1);if(n.bp_1>=0)return new $8(_,f,w((w(2,n.vo_1)+1|0)-r|0,10),n.zo_1,w(t-(w(2,n.wo_1)+1|0)|0,10),this.h16_1[n.bp_1],a,e);var h=i?0:w(t-(w(2,n.wo_1)+n.yo_1|0)|0,10);return new $8(_,f,w((w(2,n.vo_1)+n.xo_1|0)-r|0,10),n.zo_1,h,n.dp_1?this.g16_1:n.cp_1||n.yo_1>n.xo_1?this.f16_1:this.e16_1,a,e)},v(J8).p16=function(n,r,t,a){var e=n.length>4?n[4]:86,i=J().zk_1.t1(e),l;i==null?l=null:l=i.oh_1<<16|i.ph_1<<8|i.qh_1;var u=l,s=u??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var d=n[0];d<(n[0]+n[2]|0);)h.f(new $8(_,s,w(w(2,d+(f/2|0)|0)-r|0,10),8,w(t-w(2,c+(f/2|0)|0)|0,10),this.e16_1,a)),d=d+f|0;c=c+f|0}return h};var El;function sr(){return El==null&&new J8,El}function W0(n,r){var t=T0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+En(i.toString(),2,48)}function Re(n,r,t){n.r16_1.s6(Bl(n,r,16)).t6(32).s6(Bl(n,r,8)).t6(32).s6(Bl(n,r,0)).t6(32).s6(t).t6(10)}function Bl(n,r,t){return W0(n,(r>>t&255)/255)}function Y8(n,r,t,a,e,i,l){n.r16_1.s6(W0(n,r)).t6(32).s6(W0(n,t)).t6(32).s6(W0(n,a)).t6(32).s6(W0(n,e)).t6(32).s6(W0(n,i)).t6(32).s6(W0(n,l)).s6(" c ")}function An(n){this.q16_1=n,this.r16_1=Rr(16384),this.s16_1=V()}v(An).t16=function(n,r,t,a,e){var i=this.s16_1,l;n:{for(var u=0,s=i.j();s.k();){var f=s.l();if(f===n){l=u;break n}u=u+1|0}l=-1}var _=l;_<0&&(this.s16_1.f(n),_=this.s16_1.o()-1|0),this.u16("P"+(_+1|0),r,t,a,e)},v(An).v16=function(n,r,t,a,e){Re(this,e,"rg"),this.r16_1.s6(W0(this,n)).t6(32).s6(W0(this,this.q16_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re f
`)},v(An).w16=function(n,r,t,a,e,i){Re(this,e,"RG"),this.r16_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.q16_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re S
`)},v(An).x16=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.w16(n,r,t,a,e,i),u=W):u=l.w16.call(this,n,r,t,a,e,i),u},v(An).y16=function(n,r,t,a,e,i){Re(this,e,"RG"),this.r16_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.q16_1-r)).s6(" m ").s6(W0(this,t)).t6(32).s6(W0(this,this.q16_1-a)).s6(` l S
`)},v(An).z16=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.y16(n,r,t,a,e,i),u=W):u=l.y16.call(this,n,r,t,a,e,i),u},v(An).a17=function(n,r,t,a){var e=t*.5523,i=this.q16_1-r;Re(this,a,"rg"),this.r16_1.s6(W0(this,n+t)).t6(32).s6(W0(this,i)).s6(" m "),Y8(this,n+t,i+e,n+e,i+t,n,i+t),Y8(this,n-e,i+t,n-t,i+e,n-t,i),Y8(this,n-t,i-e,n-e,i-t,n,i-t),Y8(this,n+e,i-t,n+t,i-e,n+t,i),this.r16_1.s6(`h f
`)},v(An).b17=function(n,r,t,a,e,i,l,u){var s=t;if(u>0&&Jr().d17(s,a,i)>u){n:for(;;){var f,_=s;if(C1(_)>0?f=Jr().d17(s+"...",a,i)>u:f=!1,!f)break n;s=zd(s,1)}var h=s;s=u1(Bp(P2(h)?h:d1()))+"..."}var c=l?n-Jr().d17(s,a,i)/2:n;Re(this,e,"rg"),this.r16_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(W0(this,a)).s6(" Tf ").s6(W0(this,c)).t6(32).s6(W0(this,this.q16_1-r)).s6(" Td <").s6(Jr().e17(s)).s6(`> Tj ET
`)},v(An).f17=function(n,r,t,a,e,i,l,u,s){e=e===o?1119e3:e,i=i===o?!1:i,l=l===o?!1:l,u=u===o?0:u;var f;return s===o?(this.b17(n,r,t,a,e,i,l,u),f=W):f=s.b17.call(this,n,r,t,a,e,i,l,u),f},v(An).u16=function(n,r,t,a,e){this.r16_1.s6("q ").s6(W0(this,a)).s6(" 0 0 ").s6(W0(this,e)).t6(32).s6(W0(this,r)).t6(32).s6(W0(this,this.q16_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function Z8(){Cl=this;var n=this;n.c17_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}v(Z8).d17=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var l=A1(n,e);e=e+1|0;var u=a,s=this.c17_1,f=O2(l)-32|0,_;0<=f&&f<=(s.length-1|0)?_=s[f]:_=600,a=u+_|0}return a/1e3*r*(t?1.07:1)},v(Z8).e17=function(n){for(var r=w(n.length,2),t=Rr(r),a=0,e=n.length;a<e;){var i=A1(n,a);a=a+1|0;var l,u,s=O2(i);if(32<=s&&s<=126)u=!0;else{var f=O2(i);u=160<=f?f<=255:!1}u?l=O2(i):i===8211?l=150:i===8212?l=151:i===8226?l=149:l=63;var _=l;t.s6(En(g6(_,16),2,48))}return t.toString()};var Cl;function Jr(){return Cl==null&&new Z8,Cl}function Y6(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function Q8(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function Le(n,r){var t=T0(r*100);return"$"+(t/100|0)+"."+En((t%100|0).toString(),2,48)}function V8(n){this.g17_1=n,this.h17_1=V()}v(V8).i17=function(){var n=new An(792);return this.h17_1.f(n),n};function uy(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function ma(){this.j17_1=y0()}v(ma).k17=function(n,r){var t=this.j17_1,a=E(n,r),e=t.t1(a),i;if(e==null){var l=new O0(n,r,0,0,n.mj_1,n.nj_1,0,0),u=p2().b16(Q2(sr().i16(l,n.mj_1,n.nj_1,3,0,!1)),180,130).e15_1;t.r2(a,u),i=u}else i=e;return i};function Il(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return h0();var e=a,i=t3(z4(0,t),e),l=V(),u=i.v_1,s=i.w_1,f=i.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=_,c=t3(z4(0,r),e),d=y1(P1(c,10)),g=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&g<=k||p<0&&k<=g)do{var m=g;g=g+p|0;var b=m,y=new Int32Array([b,h,e,e,86]);d.f(y)}while(m!==k);var C=d;en(l,C)}while(_!==s);return l}function ql(n,r,t,a,e,i){i=i===o?7.5:i,r.a17(t,a,i+1.2,16777215),r.a17(t,a,i,1976635),r.f17(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function Vh(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){_=_===o?null:_,c=c===o?!1:c,d=d===o?new ma:d,g=g===o?null:g;for(var k=V(),p=t.j();p.k();){var m=p.l();m.ap_1===a&&k.f(m)}for(var b=k,y=y1(P1(b,10)),C=b.j();C.k();){var B=C.l(),I=B.zo_1;y.f(I)}var q=Vn(y),A=a===4?n3(q):Ed(q),j;if(e)j=Q2(b);else{for(var x=y1(P1(A,10)),M=A.j();M.k();){for(var S=M.l(),T=V(),D=b.j();D.k();){var R=D.l();R.zo_1===S&&T.f(R)}x.f(T)}j=x}for(var F=j,N=V(),G=t.j();G.k();){var z=G.l();z.ap_1<a&&N.f(z)}var X=k7(N),H=_??0,U;if(c){var $;n:{var K;if(O(t,O1)?K=t.m():K=!1,K){$=!1;break n}for(var Q=t.j();Q.k();){var Y=Q.l();if(Y.ap_1===1&&Y.zo_1===0){$=!0;break n}}$=!1}U=$}else U=!1;var Z=U,r1=u.m()&&Z?Il(n,i,l):u,n1;if(Z&&a===1&&_!=null?n1=!r1.m():n1=!1,n1){var t1=r.i17();t1.f17(40,52,"Step "+H+": Lay the baseplates on the back ring",17,o,!0,o,532),t1.f17(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var L=y1(P1(X,10)),a1=X.j();a1.k();){var i1=a1.l(),l1=sr().i16(i1,i,l,0,0,!1);L.f(l1)}for(var h1=L,f1=V(),p1=r1.j();p1.k();){var b1=p1.l(),_1=sr().p16(b1,i,l,1);en(f1,_1)}for(var m1=$2(h1,f1),v1=x0(),o1=r1.j();o1.k();){var c1=o1.l(),N1=c1[2]===48?"48 x 48 baseplate":c1[2]===32?"32 x 32 baseplate":"16 x 16 plate",g1=v1.t1(N1),x1=(g1??0)+1|0;v1.r2(N1,x1)}var F1=v1.w1();t1.f17(40,96,Z0(F1,"   ",o,o,o,o,ky),11,o,!0),nc(n,t1,m1,112,!1,null),t1.f17(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),H=H+1|0}for(var j1=0,I1=F.j();I1.k();){var k1=I1.l(),w1=j1;j1=w1+1|0;var Q1=G0(w1),M1=r.i17(),G1=s;if(_!=null&&(G1=Gt(s,"Step "+_,"Step "+H)),F.o()>1){var s0=G1;G1=s0+(a===2?" (course "+(Q1+1|0)+" of "+F.o()+")":a===3?"":" (part "+(Q1+1|0)+" of "+F.o()+")")}M1.f17(40,52,G1,17,o,!0,o,532);var r0=f;F.o()>1&&Q1>0&&a===2&&(r0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),M1.f17(40,70,r0,9.5,4937059,o,o,532);var K1=jl(y4(),k1);if(e){var i0=14*((K1.o()+1|0)/2|0)+40,$1=ac(y4(),M1,t,k1,X,i,l,u,40,96,532,696-i0-60,h),a0=$1+24;M1.f17(40,a0,"Parts for this step",10.5,o,!0),a0=a0+16;for(var Z1=0,e0=K1.j();e0.k();){var V1=e0.l(),w0=Z1;Z1=w0+1|0;var c0=G0(w0),g0=40+(c0%2|0)*(532/2),B0=a0+w(c0/2|0,14),l0=h.t1(E(V1.l17_1,V1.m17_1.eh_1));M1.f17(g0,B0,""+(l0??0),9.5,o,!0),M1.v16(g0+20,B0-9,15,11,Y6(y4(),V1.m17_1)),M1.x16(g0+20,B0-9,15,11,13751771),M1.f17(g0+40,B0,"x"+V1.n17_1+"  "+V1.l17_1.jj_1+" "+V1.l17_1.kj_1+", "+n2().ur(V1.m17_1),8.5,o,o,o,532/2-46)}M1.f17(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059),ic(y4(),M1,g,a)}else{var R0=6,k0=532/R0,v0=((K1.o()+R0|0)-1|0)/R0|0,f0=84,b0=v0*70+8;M1.v16(40,f0,532,b0,15987958);for(var p0=0,c2=K1.j();c2.k();){var $0=c2.l(),d0=p0;p0=d0+1|0;var L0=G0(d0),A0=40+(L0%R0|0)*k0,D0=f0+6+(L0/R0|0)*70;M1.t16(d.k17($0.l17_1,$0.m17_1.eh_1),A0+(k0-66)/2,D0,66,48);var U0=y4(),N0=A0+12,P0=D0+9,m2=h.t1(E($0.l17_1,$0.m17_1.eh_1));ql(U0,M1,N0,P0,m2??0),M1.f17(A0+k0/2,D0+62,""+$0.n17_1+"x",11,o,!0,!0)}var b2;if(a===4)b2=!0;else{var A2;!c&&a<=1?A2=!u.m():A2=!1,b2=A2}var S0=b2,l2=Z?a>=1:!0,z0;if(l2){for(var u2=V(),I0=r1.j();I0.k();){var L2=I0.l(),n4=sr().p16(L2,i,l,2);en(u2,n4)}z0=u2}else z0=h0();for(var y2=z0,r2=y1(P1(X,10)),T2=X.j();T2.k();){var E2=T2.l(),u4=sr().i16(E2,i,l,0,0,!1);r2.f(u4)}for(var C4=$2(y2,r2),r4=y1(P1(k1,10)),s2=k1.j();s2.k();){var z2=s2.l(),F2=sr(),s4=h.t1(E(z2.to_1,z2.uo_1)),F4=F2.i16(z2,i,l,1,s4??0,!1);r4.f(F4)}for(var I4=$2(C4,r4),q4=y4(),O4=f0+b0+10,t4=y1(P1(k1,10)),G2=k1.j();G2.k();){var v4=G2.l(),v2=sr().i16(v4,i,l,1,0,!1);t4.f(v2)}nc(q4,M1,I4,O4,S0,t4),M1.f17(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059),ic(y4(),M1,g,a)}en(X,k1),H=H+1|0}return H}function nc(n,r,t,a,e,i){var l=736-a,u=l*.52,s=l-u-8,f=532,_=p2().b16(t,X1(f*2.4),X1(u*2.4),e);r.t16(_.e15_1,40,a,f,u);var h;if(i==null)h=null;else{var c=p2().c16(i),d;c[3]-c[0]<=400&&c[5]-c[2]<=400?d=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):d=null,h=d}var g=h,k=g??p2().d16(t,8,e),p=a+u+8,m=p2().a16(t,X1(f*2),X1(s*2),e,k,!0);r.x16(40,p,f,s,13751771),r.t16(m.e15_1,40,p,f,s);for(var b=m.f15_1.j();b.k();){var y=b.l();ql(n,r,40+y.b15_1*f,p+y.c15_1*s,y.d15_1,6.5)}}function rc(n,r,t){this.l17_1=n,this.m17_1=r,this.n17_1=t}function jl(n,r){for(var t=x0(),a=r.j();a.k();){var e=a.l(),i=E(e.to_1,e.uo_1),l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}for(var s=t.w1(),f=y1(P1(s,10)),_=s.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=J().zk_1.t1(c.ac_1),k=new rc(c.zb_1,g??J().al_1,d);f.f(k)}var p=py,m=new Z6(p);return q0(f,m)}function tc(n,r){for(var t=jl(n,r),a=y1(P1(t,10)),e=0,i=t.j();i.k();){var l=i.l(),u=e;e=u+1|0;var s=G0(u),f=E(E(l.l17_1,l.m17_1.eh_1),s+1|0);a.f(f)}return Tv(a)}function sy(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function ac(n,r,t,a,e,i,l,u,s,f,_,h,c){for(var d=0,g=0,k=i-1|0,p=l-1|0,m=t.j();m.k();)for(var b=m.l(),y=z1().e11(b).j();y.k();){var C=y.l(),B=C.qb(),I=C.rb(),q=d;d=Math.min(q,B);var A=g;g=Math.min(A,I);var j=k;k=Math.max(j,B);var x=p;p=Math.max(x,I)}var M=(k-d|0)+1|0,S=(p-g|0)+1|0,T=_/M,D=h/S,R=Math.min(T,D),F=s+(_-R*M)/2-d*R,N=f-g*R;r.v16(F,N,i*R,l*R,15987958);for(var G=u.j();G.k();){var z=G.l();r.w16(F+z[0]*R,N+z[1]*R,z[2]*R,z[3]*R,10265519,.6)}r.w16(F,N,i*R,l*R,4937059,.6);var X=e.j();n:for(;X.k();){var H=X.l(),U=J().zk_1.t1(H.uo_1),$;if(U==null)continue n;$=U;for(var K=$,Q=z1().e11(H).j();Q.k();){var Y=Q.l(),Z=Y.qb(),r1=Y.rb();r.v16(F+Z*R,N+r1*R,R+.2,R+.2,sy(n,K))}}var n1=R*.75,t1=Math.min(10,n1),L=a.j();n:for(;L.k();){var a1=L.l(),i1=J().zk_1.t1(a1.uo_1),l1;if(i1==null)continue n;l1=i1;for(var h1=l1,f1=z1().e11(a1),p1=f1.j();p1.k();){var b1=p1.l(),_1=b1.qb(),m1=b1.rb();r.v16(F+_1*R,N+m1*R,R+.2,R+.2,Y6(n,h1))}if(a1.bp_1<0){if(r.w16(F+a1.vo_1*R,N+a1.wo_1*R,a1.xo_1*R,a1.yo_1*R,1119e3,.8),t1>=3){var v1=F+(a1.vo_1+a1.xo_1/2)*R,o1=N+(a1.wo_1+a1.yo_1/2)*R+t1*.36,c1=c.t1(E(a1.to_1,a1.uo_1));r.f17(v1,o1,""+(c1??0),t1,Q8(n,h1),!0,!0)}}else{for(var N1=f1.j();N1.k();){var g1=N1.l(),x1=g1.qb(),F1=g1.rb();r.w16(F+x1*R,N+F1*R,R,R,1119e3,.8)}if(t1>=3){var j1=F+(a1.vo_1+.5)*R,I1=N+(a1.wo_1+.5)*R+t1*.36,k1=c.t1(E(a1.to_1,a1.uo_1));r.f17(j1,I1,""+(k1??0),t1,Q8(n,h1),!0,!0)}}}return N+(p+1|0)*R}function vy(n,r,t){for(var a=0,e=r.h17_1.j();e.k();){var i=e.l(),l=a;a=l+1|0;var u=G0(l);u>0&&(i.z16(40,758,572,758,13751771),i.f17(40,770,t,8,4937059,o,o,360),i.f17(512,770,"Page "+(u+1|0)+" of "+r.h17_1.o(),8,4937059))}}function fy(n,r,t,a,e){for(var i=V(),l="",u=zn(r,_4([32])).j();u.k();){var s=u.l(),f,_=l;C1(_)===0?f=s:f=l+" "+s;var h=f,c,d=l;C1(d)>0?c=Jr().d17(h,t,a)>e:c=!1,c?(i.f(l),l=s):l=h}var g=l;return C1(g)>0&&i.f(l),i}function ec(n,r,t,a){if(t==null&&a==null)return W;var e={_v:r.i17()};e._v.f17(40,52,"Make it yours",18,o,!0),e._v.f17(40,70,"Short of a part, or fond of other colors? Here is what you can change, and what to keep as it is.",9,4937059);var i={_v:104};if(t!=null){if(sc(e,i,r,"Part sizes"),t.kz_1.m()&&t.lz_1.m())n7(e,i,r,"Every part in this build is a single stud or a special part, so there is nothing to swap for size.");else{if(n7(e,i,r,"A part under Can swap may be replaced by smaller parts that cover the same studs, in the same color. A part under Keep whole reaches across a joint and ties two parts together, so use the exact size."),!t.kz_1.m()){vc(i,e,r,"Can swap");for(var l=t.kz_1.j();l.k();){var u=l.l();ba(i,e,r,14),e._v.f17(40,i._v,"x"+u.ez_1,9.5,o,!0),e._v.f17(84,i._v,u.bz(),9.5,o,o,o,150);var s=e._v,f=240,_=i._v;s.f17(f,_,Z0(u.fz_1,", or ",o,o,o,o,by),9.5,o,o,o,332),i._v=i._v+14}}if(!t.lz_1.m()){vc(i,e,r,"Keep whole");for(var h=t.lz_1.j();h.k();){var c=h.l();ba(i,e,r,14),e._v.f17(40,i._v,"x"+c.hz_1,9.5,o,!0),e._v.f17(84,i._v,c.gz_1,9.5,o,o,o,150),e._v.f17(240,i._v,c.iz_1,9.5,4937059,o,o,332),i._v=i._v+14}}i._v=i._v+6;var d=yy,g=d(t.rz())+" can be swapped, "+d(t.sz())+" must stay whole.";t.mz_1>0&&(g=g+(" "+d(t.mz_1)+" more could be split, but no smaller part is made in that color."));var k=g,p,m;if(t.qz_1?m=!t.oz_1.m():m=!1,m)p=" In the steps, a bar under a brick marks one you can swap.";else{var b;t.qz_1?b=!1:b=!t.nz_1.m(),b?p=" In the steps, a bold outline marks a part to keep whole.":p=""}g=k+p,n7(e,i,r,g,4937059)}i._v=i._v+14}if(a!=null){sc(e,i,r,"Colors");for(var y=a.j();y.k();){var C=y.l();ba(i,e,r,13),e._v.f17(40,i._v,"\u2022",9.5),n7(e,i,r,C,o,11),i._v=i._v+5}}}function ic(n,r,t,a){var e=t==null?null:t.pz_1,i=e==null?null:e.t1(a),l;if(i==null)return W;l=i;var u=l,s=u.qb(),f=u.rb(),_;if(s>0&&f>0)_="Some lengths matter: see Make it yours.";else if(s>0)_="No long tile? Shorter ones work here.";else if(f>0)_="Use the full length here.";else return W;var h=_;r.f17(572-Jr().d17(h,8,!0),748,h,8,4937059,!0)}function oy(n,r,t,a){r.v16(0,0,612,96,1976635),r.f17(40,46,t,24,16777215,!0,o,532),r.f17(40,72,"Building instructions",12,13358561);var e=_y(n,a),i=532,l=470,u=l*e,s=Math.min(i,u),f=s/e,_=(612-s)/2;r.u16("Im1",_,120,s,f),r.x16(_,120,s,f,13751771);for(var h=120+f+34,c=By,d=Rk([E("Size",""+a.mi_1+" x "+a.ni_1+" studs ("+c(a.mi_1)+" x "+c(a.ni_1)+" cm)"),n.v17_1()?E("Build level",i4.oy(a).wx_1):null,E("Pieces",""+a.vi_1.rk_1),E("Lots",""+a.vi_1.sk_1),E("Style",a.li_1.xj_1.cs_1),E("Backing",a.li_1.yj_1.xn_1),E("Estimated cost",Le(n,a.vi_1.kk_1)+" Pick a Brick, "+Le(n,a.vi_1.lk_1)+" BrickLink")]),g=0,k=d.j();k.k();){var p=k.l(),m=g;g=m+1|0;var b=G0(m),y=p.qb(),C=p.rb(),B=h+w(b,17);r.f17(40,B,y,10,4937059),r.f17(132,B,C,10,o,!0,o,440)}r.f17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function _y(n,r){var t=Sl.w17(r);return t.zb_1/t.ac_1}function hy(n,r,t){for(var a=Cy,e=Iy,i=q0(t.ui_1,v3([a,e,qy(t)])),l=36,u=0,s=mu(i,l).j();s.k();){var f=s.l(),_=u;u=_+1|0;var h=G0(_),c=r.i17();c.f17(40,52,h===0?"Parts list":"Parts list (continued)",18,o,!0),c.f17(40,70,""+t.vi_1.rk_1+" pieces in "+t.vi_1.sk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var d=new Float64Array([40,70,102,144,302,440,472,506]),g=J1(["","No.","Qty","Part","Color","BL","LD","Est."]),k=92,p=0,m=g.j();m.k();){var b=m.l(),y=p;p=y+1|0;var C=G0(y);c.f17(d[C],k,b,8.5,4937059,!0)}c.z16(40,k+5,572,k+5,13751771),k=k+19;for(var B=f.j();B.k();){var I=B.l();c.v16(40,k-10,18,13,Y6(y4(),I.qg_1)),c.x16(40,k-10,18,13,13751771),c.f17(d[1],k,I.pg_1.rj_1?"-":I.yg_1.toString(),9,o,!0),c.f17(d[2],k,"x"+I.rg_1,9),c.f17(d[3],k,E0().jp(I.pg_1,t.li_1)+" "+E0().ip(I.pg_1,t.li_1),9,o,o,o,152),c.f17(d[4],k,n2().ur(I.qg_1),9,o,o,o,132),c.f17(d[5],k,I.qg_1.eh_1.toString(),9),c.f17(d[6],k,n2().x17(I.qg_1.eh_1).toString(),9),c.f17(d[7],k,Le(y4(),I.wg_1),9),k=k+17.5}}}function lc(n,r,t,a,e,i,l){this.y17_1=n,this.z17_1=r,this.a18_1=t,this.b18_1=a,this.c18_1=e,this.d18_1=i,this.e18_1=l}function cy(n,r){for(var t=V(),a={_v:V()},e=r.ti_1.j();e.k();){var i=e.l(),l;a._v.m()?l=!1:l=a4(a._v).zp_1!==i.zp_1||i.aq_1,l&&Al(a,t),a._v.f(i),i.aq_1&&Al(a,t)}return Al(a,t),t}function dy(n,r,t){r.f17(40,52,"Section map",18,o,!0),r.f17(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.mi_1,l=e/t.ni_1,u=Math.min(i,l),s=(612-u*t.mi_1)/2,f=92,_=jy,h=0,c=t.ni_1;if(h<c)do{var d=h;h=h+1|0;for(var g=0;g<t.mi_1;){var k=t.oi_1[w(d,t.mi_1)+g|0],p=t.yi_1,m=(p==null?null:p[w(d,t.mi_1)+g|0])===!0,b=1;n:for(;;){var y;if((g+b|0)<t.mi_1&&t.oi_1[(w(d,t.mi_1)+g|0)+b|0]===k){var C=t.yi_1;y=(C==null?null:C[(w(d,t.mi_1)+g|0)+b|0])===!0===m}else y=!1;if(!y)break n;b=b+1|0}if(!m){var B=J().zk_1.t1(k);B==null||r.v16(s+g*u,f+d*u,b*u+.2,u+.2,_(B))}g=g+b|0}}while(h<c);var I=(t.mi_1+15|0)/16|0,q=(t.ni_1+15|0)/16|0,A=0;if(A<q)do{var j=A;A=A+1|0;var x=0;if(x<I)do{var M=x;x=x+1|0;var S=w(M,16),T=w(j,16),D=t.mi_1-S|0,R=Math.min(16,D),F=t.ni_1-T|0,N=Math.min(16,F);r.w16(s+S*u,f+T*u,R*u,N*u,1119e3,1.2);var G=Math.min(R,N)*u*.34,z=Math.min(22,G),X=s+(S+R/2)*u,H=f+(T+N/2)*u;r.a17(X,H,z*.9,16777215),r.f17(X,H+z*.36,J2(Cu(65,j))+(M+1|0),z,o,!0,!0)}while(x<I)}while(A<q)}function wy(n,r,t,a,e){e=e===o?null:e,r.f17(40,52,a.y17_1,17,o,!0,o,532),r.f17(40,70,a.z17_1,9.5,4937059,o,o,532);var i=92,l=i/t.mi_1,u=64/t.ni_1,s=Math.min(l,u),f=572-t.mi_1*s;r.v16(f,84,t.mi_1*s,t.ni_1*s,15067115),r.v16(f+a.b18_1*s,84+a.c18_1*s,a.d18_1*s,a.e18_1*s,14034984),r.x16(f,84,t.mi_1*s,t.ni_1*s,4937059),r.f17(40,96,"Columns "+(a.b18_1+1|0)+"-"+(a.b18_1+a.d18_1|0)+", rows "+(a.c18_1+1|0)+"-"+(a.c18_1+a.e18_1|0),9.5,o,!0);for(var _=160,h=a.a18_1,c=V(),d=h.j();d.k();){var g=d.l(),k=g.dq_1;en(c,k)}for(var p=x0(),m=c.j();m.k();){var b=m.l(),y=E(b.pg_1,b.qg_1.eh_1),C=p.t1(y),B;if(C==null){var I=V();p.r2(y,I),B=I}else B=C;var q=B;q.f(b)}var A=p.o(),j=14*((A+1|0)/2|0)+30,x=Math.min(350,j),M=792-_-x-62,S;if(a4(a.a18_1).aq_1)S=h0();else{for(var T=a.a18_1,D=V(),R=T.j();R.k();){var F=R.l(),N=F.bq_1;en(D,N)}S=D}var G=S,z=a.d18_1,X;n:{var H=G.j();if(!H.k()){X=null;break n}for(var U=H.l(),$=(U.io_1+U.ko_1|0)-a.b18_1|0;H.k();){var K=H.l(),Q=(K.io_1+K.ko_1|0)-a.b18_1|0;f2($,Q)<0&&($=Q)}X=$}var Y=X,Z=Y??0,r1=Math.max(z,Z),n1=a.e18_1,t1;n:{var L=G.j();if(!L.k()){t1=null;break n}for(var a1=L.l(),i1=(a1.jo_1+a1.lo_1|0)-a.c18_1|0;L.k();){var l1=L.l(),h1=(l1.jo_1+l1.lo_1|0)-a.c18_1|0;f2(i1,h1)<0&&(i1=h1)}t1=i1}var f1=t1,p1=f1??0,b1=Math.max(n1,p1),_1=512/r1,m1=M/b1,v1=Math.min(_1,m1),o1=(612-v1*r1)/2+8,c1=_;if(a4(a.a18_1).aq_1){r.v16(o1,c1,a.d18_1*v1,a.e18_1*v1,2830394);for(var N1=t.qi_1.j();N1.k();){var g1=N1.l();r.w16(o1+g1.io_1*v1,c1+g1.jo_1*v1,g1.ko_1*v1,g1.lo_1*v1,16777215,1.2)}for(var x1=t.ri_1.j();x1.k();){var F1=x1.l(),j1=o1+F1.hu_1*v1,I1=c1+F1.iu_1*v1,k1=v1*.32,w1=Math.max(2.5,k1);r.a17(j1,I1,w1,16765952)}}else r.v16(o1,c1,a.d18_1*v1,a.e18_1*v1,15987958);var Q1=s6(v1*.46,4,12),M1=G.j();n:for(;M1.k();){var G1=M1.l(),s0=o1+(G1.io_1-a.b18_1|0)*v1,r0=c1+(G1.jo_1-a.c18_1|0)*v1,K1=G1.ko_1*v1,i0=G1.lo_1*v1;if(E0().x11(G1.go_1,t.li_1)){var $1=s0+K1/2,a0=r0+i0/2,Z1=Math.min(K1,i0);r.a17($1,a0,Z1*.47,Y6(n,G1.ho_1))}else r.v16(s0+.4,r0+.4,K1-.8,i0-.8,Y6(n,G1.ho_1));var e0=t.wi_1.t1(G1.ho_1.eh_1),V1;if(e0==null)continue n;V1=e0;var w0=V1,c0=0,g0=G1.lo_1;if(c0<g0)do{var B0=c0;c0=c0+1|0;var l0=0,R0=G1.ko_1;if(l0<R0)do{var k0=l0;l0=l0+1|0,r.f17(s0+(k0+.5)*v1,r0+(B0+.5)*v1+Q1*.36,w0.toString(),Q1,Q8(n,G1.ho_1),!0,!0)}while(l0<R0)}while(c0<g0)}var v0=0,f0=a.d18_1;if(v0<=f0)do{var b0=v0;v0=v0+1|0,r.y16(o1+b0*v1,c1,o1+b0*v1,c1+a.e18_1*v1,((a.b18_1+b0|0)%4|0)===0?4937059:13751771,((a.b18_1+b0|0)%4|0)===0?.7:.25)}while(b0!==f0);var p0=0,c2=a.e18_1;if(p0<=c2)do{var $0=p0;p0=p0+1|0,r.y16(o1,c1+$0*v1,o1+a.d18_1*v1,c1+$0*v1,((a.c18_1+$0|0)%4|0)===0?4937059:13751771,((a.c18_1+$0|0)%4|0)===0?.7:.25)}while($0!==c2);if(e!=null){var d0=!1,L0=G.j();n:for(;L0.k();){var A0=L0.l(),D0=o1+(A0.io_1-a.b18_1|0)*v1,U0=c1+(A0.jo_1-a.c18_1|0)*v1,N0=A0.ko_1*v1,P0=A0.lo_1*v1;if(e.qz_1){if(!e.oz_1.r(A0.fo_1))continue n;var m2=v1*.12,b2=Math.max(1.2,m2);r.v16(D0+N0*.15,U0+P0-b2-.8,N0*.7,b2,Q8(n,A0.ho_1))}else{if(!e.nz_1.r(A0.fo_1))continue n;r.w16(D0+1.2,U0+1.2,N0-2.4,P0-2.4,1119e3,2.2),r.w16(D0+1.2,U0+1.2,N0-2.4,P0-2.4,16777215,.6)}d0=!0}d0&&r.f17(40,112,e.qz_1?"A bar under a brick: you may swap it for shorter bricks. Keep every other brick whole.":"A bold outline: keep this part whole. See Make it yours.",8.5,4937059)}var A2=v1*.6,S0=Math.min(7.5,A2),l2=v1<11?4:1,z0=0,u2=a.d18_1;if(z0<u2)do{var I0=z0;z0=z0+1|0,(I0===0||(((a.b18_1+I0|0)+1|0)%l2|0)===0)&&r.f17(o1+(I0+.5)*v1,c1-4,""+((a.b18_1+I0|0)+1|0),S0,4937059,o,!0)}while(z0<u2);var L2=0,n4=a.e18_1;if(L2<n4)do{var y2=L2;L2=L2+1|0,(y2===0||(((a.c18_1+y2|0)+1|0)%l2|0)===0)&&r.f17(o1-4-Jr().d17(""+((a.c18_1+y2|0)+1|0),S0,!1),c1+(y2+.5)*v1+S0*.36,""+((a.c18_1+y2|0)+1|0),S0,4937059)}while(L2<n4);var r2=c1+b1*v1+24;r.f17(40,r2,"Parts for this section",10.5,o,!0),r2=r2+16;for(var T2=a.a18_1,E2=V(),u4=T2.j();u4.k();){var C4=u4.l(),r4=C4.dq_1;en(E2,r4)}for(var s2=x0(),z2=E2.j();z2.k();){var F2=z2.l(),s4=E(F2.pg_1,F2.qg_1.eh_1),F4=s2.t1(s4),I4;if(F4==null){var q4=V();s2.r2(s4,q4),I4=q4}else I4=F4;var O4=I4;O4.f(F2)}for(var t4=s2.v1(),G2=y1(P1(t4,10)),v4=t4.j();v4.k();){for(var v2=v4.l(),f4=a4(v2),Jn=0,kr=v2.j();kr.k();){var pr=kr.l(),x3=Jn;Jn=x3+pr.rg_1|0}var Yn=Jn,mr=E(f4,Yn);G2.f(mr)}for(var xn=Ay,fn=new Q6(xn),on=q0(G2,fn),N4=w(m0(X1((746-r2)/14),1),2),D4=0,V4=Mn(on,N4).j();V4.k();){var _n=V4.l(),br=D4;D4=br+1|0;var e6=G0(br),hn=_n.qb(),yr=_n.rb(),cn=40+(e6%2|0)*(532/2),Zn=r2+w(e6/2|0,14);r.v16(cn,Zn-9,15,11,Y6(y4(),hn.qg_1)),r.x16(cn,Zn-9,15,11,13751771);var kt=hn.pg_1.rj_1?"":"#"+hn.yg_1+" ";r.f17(cn+20,Zn,kt+" x"+yr+"  "+E0().ps(hn.pg_1,t.li_1)+", "+n2().ur(hn.qg_1)+" (BL "+hn.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}on.o()>N4&&r.f17(40,750,"+"+(on.o()-N4|0)+" more lots: see the parts list.",8,4937059)}function uc(n,r,t,a){var e=new H2(262144),i=V();e.iv(`%PDF-1.4
`);var l=37,u=O2(l);e.cv(u);for(var s=new Int32Array([226,227,207,211]),f=0,_=s.length;f<_;){var h=s[f];f=f+1|0,e.cv(h)}var c=10,d=O2(c);e.cv(d);var g=7,k=re(t),p=Z0(k," ",o,o,o,o,xy(g));vr(i,e,My(e)),vr(i,e,Py(e,t,p)),vr(i,e,Sy(e)),vr(i,e,Ry(e)),vr(i,e,Ly(a,e)),vr(i,e,Ty(e,r));for(var m=V(),b=t.j();b.k();)for(var y=b.l(),C=y.s16_1.j();C.k();){var B=C.l(),I;n:{var q;if(O(m,O1)?q=m.m():q=!1,q){I=!0;break n}for(var A=m.j();A.k();){var j=A.l();if(j===B){I=!1;break n}}I=!0}I&&m.f(B)}for(var x=g+w(t.o(),2)|0,M=0,S=t.j();S.k();){var T=S.l(),D=M;M=D+1|0;for(var R=G0(D),F=(g+w(R,2)|0)+1|0,N=T.s16_1,G=y1(P1(N,10)),z=0,X=N.j();X.k();){var H=X.l(),U=z;z=U+1|0;var $=G0(U)+1|0,K;n:{for(var Q=0,Y=m.j();Y.k();){var Z=Y.l();if(Z===H){K=Q;break n}Q=Q+1|0}K=-1}var r1=" /P"+$+" "+(x+K|0)+" 0 R";G.f(r1)}var n1=Z0(G,"");vr(i,e,Fy(e,F,n1)),vr(i,e,Oy(T,e))}for(var t1=m.j();t1.k();){var L=t1.l();vr(i,e,Ny(L,e))}var a1=e.bv_1;e.iv(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var i1=i.j();i1.k();){var l1=i1.l();e.iv(En(l1.toString(),10,48)+` 00000 n 
`)}return e.iv(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+a1+`
%%EOF
`),e.jv()}function Z6(n){this.f18_1=n}v(Z6).ha=function(n,r){return this.f18_1(n,r)},v(Z6).compare=function(n,r){return this.ha(n,r)},v(Z6).h2=function(){return this.f18_1},v(Z6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Z6).hashCode=function(){return q1(this.h2())};function Q6(n){this.g18_1=n}v(Q6).ha=function(n,r){return this.g18_1(n,r)},v(Q6).compare=function(n,r){return this.ha(n,r)},v(Q6).h2=function(){return this.g18_1},v(Q6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Q6).hashCode=function(){return q1(this.h2())};function gy(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function ky(n){return""+n.q1()+" x "+n.p1()}function py(n,r){var t=n.l17_1.y1_1,a=r.l17_1.y1_1;return u0(t,a)}function my(){return _l()}function ba(n,r,t,a){if(n._v+a<=742)return W;r._v=t.i17(),r._v.f17(40,52,"Make it yours (continued)",18,o,!0),n._v=84}function n7(n,r,t,a,e,i){e=e===o?1119e3:e,i=i===o?0:i;for(var l=fy(y4(),a,9.5,!1,532-i).j();l.k();){var u=l.l();ba(r,n,t,13),n._v.f17(40+i,r._v,u,9.5,e),r._v=r._v+13}}function sc(n,r,t,a){ba(r,n,t,60),n._v.f17(40,r._v,a,13,o,!0),r._v=r._v+18}function vc(n,r,t,a){n._v=n._v+8,ba(n,r,t,44),r._v.f17(40,n._v,a,10.5,o,!0),r._v.z16(40,n._v+5,572,n._v+5,13751771),n._v=n._v+19}function by(n){return n.bz()}function yy(n){return n===1?"1 part":""+n+" parts"}function Ey(){return!0}function By(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function Cy(n){return n.pg_1.rj_1}function Iy(n){return n.yg_1}function qy(n){return function(r){return E0().jp(r.pg_1,n.li_1)}}function Al(n,r){if(n._v.m())return W;var t=a4(n._v).fq_1,a=a4(n._v).wp_1,e=w7(n._v).wp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,l=i+": "+a4(n._v).zp_1,u=a4(n._v).yp_1,s;n._v.o()===1?s=u:s=null;var f=s;r.f(new lc(l,f??"Place one color group at a time, in the order listed.",n._v,t.qu_1,t.ru_1,t.su_1,t.tu_1)),n._v=V()}function jy(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function Ay(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return u0(t,a)}function vr(n,r,t){n.f(r.bv_1),r.iv(""+n.o()+` 0 obj
`),t(),r.iv(`
endobj
`)}function xl(n,r,t){var a=N6().bw(t);n.iv("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.hv(a),n.iv(`
endstream`)}function xy(n){return function(r){return""+(n+w(r,2)|0)+" 0 R"}}function My(n){return function(){return n.iv("<< /Type /Catalog /Pages 2 0 R >>"),W}}function Py(n,r,t){return function(){return n.iv("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),W}}function Sy(n){return function(){return n.iv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),W}}function Ry(n){return function(){return n.iv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),W}}function Ly(n,r){return function(){for(var t=w(n.j18_1.length,6),a=Rr(t),e=n.j18_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(En(g6(u&16777215,16),6,48))}var s=a.toString();return xl(r,"/Type /XObject /Subtype /Image /Width "+n.h18_1+" /Height "+n.i18_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.j18_1.length-1|0)+" <"+s+">]",n.k18_1),W}}function Ty(n,r){return function(){for(var t=r,a=y1(C1(t)),e=0;e<C1(t);){var i=W2(t,e);e=e+1|0;var l=O2(i),u=En(g6(l,16),4,48);a.f(u)}return n.iv("<< /Title <FEFF"+Z0(a,"")+"> /Creator <"+Jr().e17("StudCraft")+"> >>"),W}}function Fy(n,r,t){return function(){return n.iv("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),W}}function Oy(n,r){return function(){return xl(r,"",zt(n.r16_1.toString())),W}}function Ny(n,r){return function(){for(var t=w(n.j18_1.length,6),a=Rr(t),e=n.j18_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(En(g6(u&16777215,16),6,48))}var s=a.toString();return xl(r,"/Type /XObject /Subtype /Image /Width "+n.h18_1+" /Height "+n.i18_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.j18_1.length-1|0)+" <"+s+">]",n.k18_1),W}}function V6(){Ml=this,this.o17_1=612,this.p17_1=792,this.q17_1=40,this.r17_1=4937059,this.s17_1=13751771,this.t17_1=1976635;var n=this;n.u17_1=my;var r=this;r.v17_1=Ey}v(V6).l18=function(n,r){var t=b3.m18(n),a=new V8(t);oy(this,a.i17(),t,r),hy(this,a,r);var e=this.u17_1(),i=e.yy_1?er().t11(r):null;ec(this,a,i,e.zy_1?er().v11(r):null),dy(this,a.i17(),r);for(var l=r.cj_1,u=y1(P1(l,10)),s=l.j();s.k();){var f=s.l(),_=f.ap_1;u.f(_)}for(var h=n3(Vn(u)),c=0,d=new ma,g=r.li_1.xj_1.equals(I2()),k=cy(this,r).j();k.k();){var p=k.l(),m,b=La(p.a18_1);if((b==null?null:b.zp_1)==="Frame"?m=c<h.o():m=!1,m){var y=h.n(c);c=c+1|0,Vh(this,a,r.cj_1,y,g,r.mi_1,r.ni_1,this.n18(r),p.y17_1,a4(p.a18_1).yp_1,o,tc(this,r.cj_1),r.li_1.yj_1.ao()!=null,d,i)}else wy(this,a.i17(),r,p,i)}for(var C=0,B=a.h17_1.j();B.k();){var I=B.l(),q=C;C=q+1|0;var A=G0(q);A>0&&(I.z16(40,758,572,758,13751771),I.f17(40,770,t,8,4937059,o,o,360),I.f17(512,770,"Page "+(A+1|0)+" of "+a.h17_1.o(),8,4937059))}return uc(this,t,a.h17_1,j2().y18(r,1200))},v(V6).z18=function(n,r,t,a,e,i,l,u){var s=b3.m18(n),f=new V8(s),_=jl(this,r),h=tc(this,r),c=f.i17();c.v16(0,0,612,96,1976635),c.f17(40,46,s,24,16777215,!0,o,532),c.f17(40,72,"Frame building instructions",12,13358561);var d=new ma,g;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.ap_1!==4&&k.f(m)}g=ac(this,c,r,k,h0(),t,a,l,40,120,532,430,h)}else{for(var b=l.m()&&i?Il(this,t,a):l,y=V(),C=b.j();C.k();){var B=C.l(),I=sr().p16(B,t,a,3);en(y,I)}for(var q=y,A=V(),j=r.j();j.k();){var x=j.l();x.ap_1!==4&&A.f(x)}for(var M=y1(P1(A,10)),S=A.j();S.k();){var T=S.l(),D=sr().i16(T,t,a,3,0,!1);M.f(D)}var R=$2(q,M);c.t16(p2().b16(R,X1(532*2.4),X1(430*2.4)).e15_1,40,120,532,430),g=550}for(var F=g,N=0,G=_.j();G.k();){var z=G.l();N=N+z.n17_1*J().co(z.l17_1,z.m17_1)}for(var X=0,H=_.j();H.k();){var U=H.l();X=X+U.n17_1*J().do(U.l17_1,U.m17_1)}for(var $=gy,K=$2($2(J1([E("Goes around",""+t+" x "+a+" studs ("+$(t)+" x "+$(a)+" cm)"),E("Parts",""+r.o()+" in "+_.o()+" lots")]),u),Q2(E("Estimated cost",Le(this,N)+" Pick a Brick, "+Le(this,X)+" BrickLink"))),Q=0,Y=K.j();Y.k();){var Z=Y.l(),r1=Q;Q=r1+1|0;var n1=G0(r1),t1=Z.qb(),L=Z.rb(),a1=F+34+w(n1,17);c.f17(40,a1,t1,10,4937059),c.f17(132,a1,L,10,o,!0,o,440)}c.f17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var i1=f.i17();i1.f17(40,52,"Parts list",18,o,!0),i1.f17(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var l1=96,h1=_.j();h1.k();){var f1=h1.l();if(e){var p1=i1,b1=l1,_1=h.t1(E(f1.l17_1,f1.m17_1.eh_1));p1.f17(40,b1,""+(_1??0),11,o,!0),i1.v16(64,l1-10,18,13,Y6(this,f1.m17_1)),i1.x16(64,l1-10,18,13,13751771)}else{var m1=i1,v1=48,o1=l1-4,c1=h.t1(E(f1.l17_1,f1.m17_1.eh_1));ql(this,m1,v1,o1,c1??0),i1.t16(d.k17(f1.l17_1,f1.m17_1.eh_1),60,l1-16,30,22)}i1.f17(94,l1,"x"+f1.n17_1,10,o,!0),i1.f17(126,l1,f1.l17_1.jj_1+" "+f1.l17_1.kj_1,10,o,o,o,220),i1.f17(356,l1,n2().ur(f1.m17_1)+" (BL "+f1.m17_1.eh_1+")",10,o,o,o,190),l1=l1+25,l1>732&&(i1=f.i17(),i1.f17(40,52,"Parts list (continued)",18,o,!0),l1=84)}var N1=this.u17_1(),g1=l.m()&&i?Il(this,t,a):l,x1=N1.yy_1?er().u11(r,t,a,e,i,g1):null;ec(this,f,x1,N1.zy_1?er().w11(r,t,a,e,i,g1):null);for(var F1=1,j1=y1(P1(r,10)),I1=r.j();I1.k();){var k1=I1.l(),w1=k1.ap_1;j1.f(w1)}for(var Q1=n3(Vn(j1)).j();Q1.k();){var M1=Q1.l(),G1=z1().vp(M1,e,i),s0=G1.qb(),r0=G1.rb();F1=Vh(this,f,r,M1,e,t,a,l,"Step "+F1+": "+Gt(s0,"Frame \xB7 ",""),uy(this,M1,r0,l.m()&&!i),F1,h,i,d,x1)}vy(this,f,s);var K1=new Int32Array([16777215]),i0=new Int8Array([0]);return uc(this,s,f.h17_1,new ze(1,1,K1,i0))},v(V6).a19=function(n,r,t,a,e,i,l,u,s){return e=e===o?!1:e,i=i===o?!1:i,l=l===o?h0():l,u=u===o?h0():u,s===o?this.z18(n,r,t,a,e,i,l,u):s.z18.call(this,n,r,t,a,e,i,l,u)},v(V6).n18=function(n){for(var r=n.qi_1,t=y1(P1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.io_1,e.jo_1,e.ko_1,e.lo_1,e.ho_1.eh_1]);t.f(i)}return t},v(V6).b19=function(n,r){for(var t=r.cj_1,a=y1(P1(t,10)),e=t.j();e.k();){var i=e.l(),l=i.uo_1;a.f(l)}for(var u=Vn(a),s=V(),f=u.j();f.k();){var _=f.l(),h=J().zk_1.t1(_),c;h==null?c=null:c=n2().ur(h);var d=c;d==null||s.f(d)}var g=n3(s);return this.z18(n+" frame",r.cj_1,r.mi_1,r.ni_1,r.li_1.xj_1.equals(I2()),r.li_1.yj_1.ao()!=null,this.n18(r),J1([E("Backing",r.li_1.yj_1.xn_1),E("Color",Z0(g,", "))]))};var Ml;function y4(){return Ml==null&&new V6,Ml}function Pl(){}v(Pl).w17=function(n){var r=j2().y18(n,240);return E(r.h18_1,r.i18_1)};var Sl;function Pq(){return Sl}function Te(){Rl=this,this.cr_1=te([E(5,"Red"),E(3,"Yellow"),E(7,"Blue"),E(6,"Green"),E(4,"Orange"),E(36,"Bright Green"),E(77,"Pearl Dark Gray"),E(236,"Neon Yellow"),E(241,"Medium Tan")]),this.dr_1=te([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,353),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,330),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,87),E(65,82),E(49,503),E(10,8),E(9,7),E(236,368),E(158,326),E(67,80),E(167,402),E(241,371)])}v(Te).ur=function(n){var r=this.cr_1.t1(n.eh_1),t;if(r==null){var a;if(J().st(n.eh_1))a=null;else{var e=K2().c19(n.eh_1);a=e==null?null:e.k19_1}t=a}else t=r;var i=t;return i??n.fh_1},v(Te).x17=function(n){var r=this.dr_1.t1(n),t;if(r==null){var a=K2().c19(n),e;if(a==null)e=null;else{var i=a.f19_1;e=i??a.d19_1}t=e}else t=r;var l=t,u;if(l==null){var s="No LDraw color for BrickLink "+n;throw J0(u1(s))}else u=l;return u},v(Te).er=function(n){var r=K2().c19(n);return r==null?null:r.d19_1};var Rl;function n2(){return Rl==null&&new Te,Rl}function Fe(){}v(Fe).l19=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var l=J().ut(r),u=jr(),s=l.j();s.k();){var f=s.l(),_=f.eh_1;u.f(_)}i=u}e=i}for(var h=e,c=u1(b4(P2(n)?n:d1())).toLowerCase(),d=nn(c,40),g=a??J().wk_1,k=V(),p=g.j();p.k();){var m=p.l(),b;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var y,C,B,I,q;if(C1(d)===0)q=!0;else{var A=m.fh_1.toLowerCase();q=H0(A,d)}if(q)I=!0;else{var j=n2().ur(m).toLowerCase();I=H0(j,d)}I?B=!0:B=m.eh_1.toString()===d,B?C=!0:C="bl"+d=="bl"+m.eh_1,C?y=!0:y=n2().x17(m.eh_1).toString()===d,b=y}else b=!1;b&&k.f(m)}return k},v(Fe).m19=function(n,r,t,a,e){var i;if(e==null)i=null;else{var l;e.m()?l=null:l=e,i=l}var u=i,s;if(u==null){var f;a==null?f=null:f=J().ut(a);var _=f,h=_??h0(),c;h.m()?c=J().wk_1:c=h,s=c}else s=u;var d=s,g=Z3(R1(n,0,255),R1(r,0,255),R1(t,0,255)),k;n:{var p=d.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var b=m,y=J().tn(g[0],g[1],g[2],b);do{var C=p.l(),B=J().tn(g[0],g[1],g[2],C);f2(y,B)>0&&(m=C,y=B)}while(p.k());k=m}var I=k;return I??J().al_1},v(Fe).n19=function(n){var r=u1(b4(P2(n)?n:d1())),t=L9(r,"#"),a;n:{for(var e=0;e<C1(t);){var i=W2(t,e);if(e=e+1|0,!o3("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var l;switch(t.length){case 3:for(var u=0,s=0;s<C1(t);){var f=W2(t,s);s=s+1|0;var _=u,h=_p(f,16);u=_<<8|w(h,17)}l=u;break;case 6:l=qi(t,16);break;default:l=null;break}return l};var Oe;function Sq(){return Oe}var fc;function ya(){if(fc)return W;fc=!0,oc=new Ne("NONE",0,"Off",!1,!1),_c=new Ne("HORIZONTAL",1,"Left-right",!0,!1),hc=new Ne("VERTICAL",2,"Top-bottom",!1,!0),cc=new Ne("BOTH",3,"Both",!0,!0)}var oc,_c,hc,cc;function Dy(){return ya(),[dc(),Gy(),Wy(),Uy()]}function zy(){return ya(),Ll==null&&(Ll=m4(Dy())),Ll}var Ll;function Ne(n,r,t,a,e){W1.call(this,n,r),this.q19_1=t,this.r19_1=a,this.s19_1=e}function Yr(n){n.d1a_1.z3();var r=0,t=n.z19_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.x19_1;if((e==null?null:e[a])!==!0){var i=n.d1a_1,l=n.z19_1[a],u=n.d1a_1.t1(n.z19_1[a]),s=(u??0)+1|0;i.r2(l,s)}}while(r<=t)}function r7(n,r){var t=J().zk_1;if(!(O(t,o0)?t:d1()).r1(r)){var a="Not a catalog color";throw B1(u1(a))}return W}function nt(n,r,t,a){var e;if(n.z19_1[r]===t)e=!0;else{var i=n.x19_1;e=(i==null?null:i[r])===!0}if(e)return W;var l;if(n.w19_1!=null){var u=n.d1a_1.t1(t),s=u??0,f=n.w19_1.t1(t);l=s>=(f??0)}else l=!1;if(l)return n.e1a_1=n.e1a_1+1|0,W;if(!(O(a,o0)?a:d1()).r1(r)){var _=n.z19_1[r];a.r2(r,_)}var h=n.d1a_1,c=n.z19_1[r],d=n.d1a_1.t1(n.z19_1[r]),g=(d??1)-1|0;h.r2(c,g);var k=n.d1a_1,p=n.d1a_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.z19_1[r]=t}function rt(n,r){for(var t=y1(w(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),l=e.q1();n.z19_1[i]!==l&&(t.f(i),t.f(l),t.f(n.z19_1[i]))}return t.m()?!1:(n.a1a_1.gb(Ta(t)),n.a1a_1.cb_1>n.v19_1&&n.a1a_1.hb(),n.b1a_1.z3(),!0)}function t7(n,r,t,a){var e=V();return e.f(E(r,t)),a.r19_1&&e.f(E((n.t19_1-1|0)-r|0,t)),a.s19_1&&e.f(E(r,(n.u19_1-1|0)-t|0)),a.r19_1&&a.s19_1&&e.f(E((n.t19_1-1|0)-r|0,(n.u19_1-1|0)-t|0)),e.y3()}function a7(n,r,t,a,e,i,l){if(n.z19_1[l]===t&&!n.f1a(l)&&(nt(n,l,r,a),n.z19_1[l]===r)){var u=i._v;i._v=u+1|0,e[u]=l}}function q2(n,r,t,a,e,i,l){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,l=l===o?null:l,this.t19_1=n,this.u19_1=r,this.v19_1=e,this.w19_1=i,this.x19_1=l;var u=this;u.y19_1=t.slice();var s=this;s.z19_1=a.slice(),this.a1a_1=c9(),this.b1a_1=c9(),this.c1a_1=null,this.d1a_1=y0(),this.e1a_1=0;var f,_,h,c=this.t19_1;if(1<=c&&c<=256){var d=this.u19_1;h=1<=d?d<=256:!1}else h=!1;if(h?_=t.length===w(this.t19_1,this.u19_1):_=!1,_?f=a.length===t.length:f=!1,!f){var g="Invalid grid";throw B1(u1(g))}var k,p;n:{for(var m=0,b=t.length;m<b;){var y=t[m];m=m+1|0;var C=J().zk_1;if(!(O(C,o0)?C:d1()).r1(y)){p=!1;break n}}p=!0}if(p){var B;n:{for(var I=0,q=a.length;I<q;){var A=a[I];I=I+1|0;var j=J().zk_1;if(!(O(j,o0)?j:d1()).r1(A)){B=!1;break n}}B=!0}k=B}else k=!1;if(!k){var x="Unknown color";throw B1(u1(x))}if(!(this.x19_1==null||this.x19_1.length===t.length)){var M="Invalid mask";throw B1(u1(M))}Yr(this)}v(q2).f1a=function(n){var r=this.x19_1;return(r==null?null:r[n])===!0},v(q2).g1a=function(n){var r=this.w19_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.d1a_1.t1(n);t=e-(i??0)|0}return t},v(q2).h1a=function(){var n=this.w19_1,r;if(n==null)r=null;else{for(var t=x0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},v(q2).i1a=function(){return this.z19_1.slice()},v(q2).j1a=function(){return!this.a1a_1.m()},v(q2).k1a=function(){return!this.b1a_1.m()},v(q2).l1a=function(){return!Tw(this.z19_1,this.y19_1)},v(q2).m1a=function(){var n=id(this.z19_1),r;n:{var t;if(O(n,O1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var l=e;e=e+1|0;var u=l;this.z19_1[u]!==this.y19_1[u]&&(a=a+1|0,j4(a))}while(l!==i);r=a}return r},v(q2).n1a=function(){this.c1a_1==null&&(this.c1a_1=x0())},v(q2).o1a=function(){var n=this.c1a_1,r;if(n==null)return!1;r=n;var t=r;return this.c1a_1=null,rt(this,t)},v(q2).p1a=function(n,r,t,a,e){t==null||r7(this,t);var i=R1(a,1,16),l=(-(i-1|0)|0)/2|0;this.e1a_1=0;var u;n:{var s=this.c1a_1;if(s!=null){for(var f=t7(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),d=l,g=l+i|0;if(d<g)do{var k=d;d=d+1|0;var p=l,m=l+i|0;if(p<m)r:do{var b=p;p=p+1|0;var y=h+b|0,C=c+k|0;if(!(0<=y&&y<this.t19_1)||!(0<=C&&C<this.u19_1))continue r;var B=w(C,this.t19_1)+y|0;nt(this,B,t??this.y19_1[B],s)}while(p<m)}while(d<g)}u=!0;break n}for(var I=x0(),q=t7(this,n,r,e).j();q.k();){var A=q.l(),j=A.qb(),x=A.rb(),M=l,S=l+i|0;if(M<S)do{var T=M;M=M+1|0;var D=l,R=l+i|0;if(D<R)r:do{var F=D;D=D+1|0;var N=j+F|0,G=x+T|0;if(!(0<=N&&N<this.t19_1)||!(0<=G&&G<this.u19_1))continue r;var z=w(G,this.t19_1)+N|0;nt(this,z,t??this.y19_1[z],I)}while(D<R)}while(M<S)}u=rt(this,I)}return u},v(q2).q1a=function(n,r,t,a,e,i,l){var u=n,s=r,f=vv(t-n|0),_=-vv(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,d=f+_|0,g=!1;n:for(;;){if(g=this.p1a(u,s,e,i,l)||g,u===t&&s===a)break n;var k=w(2,d);k>=_&&(d=d+_|0,u=u+h|0),k<=f&&(d=d+f|0,s=s+c|0)}return g},v(q2).r1a=function(n,r,t,a){if(r7(this,t),!(0<=n&&n<this.t19_1)||!(0<=r&&r<this.u19_1))return!1;var e;n:{this.e1a_1=0;var i=x0(),l=t7(this,n,r,a).j();r:for(;l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=w(f,this.t19_1)+s|0,h=this.z19_1[_];if(h===t)continue r;var c=new Int32Array(this.z19_1.length),d=0,g={_v:0};if(this.f1a(_)||(nt(this,_,t,i),this.z19_1[_]!==t))continue r;var k=g._v;for(g._v=k+1|0,c[k]=_;d<g._v;){var p=d;d=p+1|0;var m=c[p],b=m%this.t19_1|0;b>0&&a7(this,t,h,i,c,g,m-1|0),(b+1|0)<this.t19_1&&a7(this,t,h,i,c,g,m+1|0),m>=this.t19_1&&a7(this,t,h,i,c,g,m-this.t19_1|0),(m+this.t19_1|0)<this.z19_1.length&&a7(this,t,h,i,c,g,m+this.t19_1|0)}}if(this.e1a_1>0){for(var y=i.w1().j();y.k();){var C=y.l(),B=C.p1(),I=C.q1();this.z19_1[B]=I}Yr(this),e=!1;break n}var q=this.c1a_1;if(q!=null){for(var A=i.w1().j();A.k();){var j=A.l(),x=j.p1(),M=j.q1();(O(q,o0)?q:d1()).r1(x)||q.r2(x,M)}e=!0;break n}e=rt(this,i)}return e},v(q2).s1a=function(n,r){if(r7(this,r),n===r)return!1;var t;n:{this.e1a_1=0;var a=x0(),e=0,i=this.z19_1.length-1|0;if(e<=i)do{var l=e;e=e+1|0,this.z19_1[l]===n&&nt(this,l,r,a)}while(e<=i);if(this.e1a_1>0){for(var u=a.w1().j();u.k();){var s=u.l(),f=s.p1(),_=s.q1();this.z19_1[f]=_}Yr(this),t=!1;break n}var h=this.c1a_1;if(h!=null){for(var c=a.w1().j();c.k();){var d=c.l(),g=d.p1(),k=d.q1();(O(h,o0)?h:d1()).r1(g)||h.r2(g,k)}t=!0;break n}t=rt(this,a)}return t},v(q2).t1a=function(n,r,t,a,e,i){e==null||r7(this,e);var l=Math.min(n,t),u=R1(l,0,this.t19_1-1|0),s=Math.max(n,t),f=R1(s,0,this.t19_1-1|0),_=Math.min(r,a),h=R1(_,0,this.u19_1-1|0),c=Math.max(r,a),d=R1(c,0,this.u19_1-1|0),g;n:{this.e1a_1=0;var k=x0(),p=h;if(p<=d)do{var m=p;p=p+1|0;var b=u;if(b<=f)do{var y=b;b=b+1|0;for(var C=t7(this,y,m,i).j();C.k();){var B=C.l(),I=B.qb(),q=B.rb(),A=w(q,this.t19_1)+I|0;nt(this,A,e??this.y19_1[A],k)}}while(y!==f)}while(m!==d);if(this.e1a_1>0){for(var j=k.w1().j();j.k();){var x=j.l(),M=x.p1(),S=x.q1();this.z19_1[M]=S}Yr(this),g=!1;break n}var T=this.c1a_1;if(T!=null){for(var D=k.w1().j();D.k();){var R=D.l(),F=R.p1(),N=R.q1();(O(T,o0)?T:d1()).r1(F)||T.r2(F,N)}g=!0;break n}g=rt(this,k)}return g},v(q2).u1a=function(n){var r;if(n.length===this.z19_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var l=J().zk_1;if(!(O(l,o0)?l:d1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var u="Invalid grid";throw B1(u1(u))}this.o1a();var s;n:{this.e1a_1=0;var f=x0(),_=0,h=this.z19_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,nt(this,c,n[c],f)}while(_<=h);if(this.e1a_1>0){for(var d=f.w1().j();d.k();){var g=d.l(),k=g.p1(),p=g.q1();this.z19_1[k]=p}Yr(this),s=!1;break n}var m=this.c1a_1;if(m!=null){for(var b=f.w1().j();b.k();){var y=b.l(),C=y.p1(),B=y.q1();(O(m,o0)?m:d1()).r1(C)||m.r2(C,B)}s=!0;break n}s=rt(this,f)}return s},v(q2).v1a=function(){this.o1a();var n=this.a1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.z19_1[t[a]]=t[a+1|0],a=a+3|0;return Yr(this),this.b1a_1.gb(t),!0},v(q2).w1a=function(){this.o1a();var n=this.b1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.z19_1[t[a]]=t[a+2|0],a=a+3|0;return Yr(this),this.a1a_1.gb(t),!0},v(q2).x1a=function(){this.o1a();var n=x0(),r=0,t=this.z19_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.z19_1[a]!==this.y19_1[a]){var e=this.z19_1[a];n.r2(a,e),this.z19_1[a]=this.y19_1[a]}}while(r<=t);return Yr(this),rt(this,n)};function tt(n,r,t){if(this.y1a_1=n,this.z1a_1=r,this.a1b_1=t,!(this.y1a_1>0&&this.z1a_1>0&&this.a1b_1.length===w(this.y1a_1,this.z1a_1))){var a="Invalid image";throw B1(u1(a))}}function e7(n,r){return X1(s6(n,0,100)/100*r)}function at(){}v(at).b1b=function(n){var r=new Int32Array(n.a1b_1.length),t=0,a=n.z1a_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.y1a_1;if(i<l)do{var u=i;i=i+1|0,r[w(u,n.z1a_1)+((n.z1a_1-1|0)-e|0)|0]=n.a1b_1[w(e,n.y1a_1)+u|0]}while(i<l)}while(t<a);return new tt(n.z1a_1,n.y1a_1,r)},v(at).c1b=function(n){var r=new Int32Array(n.a1b_1.length),t=0,a=n.z1a_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.y1a_1;if(i<l)do{var u=i;i=i+1|0,r[w((n.y1a_1-1|0)-u|0,n.z1a_1)+e|0]=n.a1b_1[w(e,n.y1a_1)+u|0]}while(i<l)}while(t<a);return new tt(n.z1a_1,n.y1a_1,r)},v(at).d1b=function(n){var r=new Int32Array(n.a1b_1.length),t=0,a=n.z1a_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.y1a_1;if(i<l)do{var u=i;i=i+1|0,r[w(e,n.y1a_1)+((n.y1a_1-1|0)-u|0)|0]=n.a1b_1[w(e,n.y1a_1)+u|0]}while(i<l)}while(t<a);return new tt(n.y1a_1,n.z1a_1,r)},v(at).e1b=function(n){var r=new Int32Array(n.a1b_1.length),t=0,a=n.z1a_1;if(t<a)do{var e=t;t=t+1|0;var i=n.a1b_1,l=w((n.z1a_1-1|0)-e|0,n.y1a_1),u=w(e,n.y1a_1),s=w(e+1|0,n.y1a_1),f=i;g2(f,r,l,u,s)}while(t<a);return new tt(n.y1a_1,n.z1a_1,r)},v(at).f1b=function(n,r,t,a,e){var i=d2(e7(r,n.y1a_1),n.y1a_1-1|0),l=d2(e7(t,n.z1a_1),n.z1a_1-1|0),u=m0((n.y1a_1-i|0)-e7(a,n.y1a_1)|0,1),s=m0((n.z1a_1-l|0)-e7(e,n.z1a_1)|0,1),f=new Int32Array(w(u,s)),_=0;if(_<s)do{var h=_;_=_+1|0;var c=n.a1b_1,d=w(h,u),g=w(l+h|0,n.y1a_1)+i|0,k=(w(l+h|0,n.y1a_1)+i|0)+u|0,p=c;g2(p,f,d,g,k)}while(_<s);return new tt(u,s,f)};var et;function Rq(){return et}function dc(){return ya(),oc}function Gy(){return ya(),_c}function Wy(){return ya(),hc}function Uy(){return ya(),cc}function O0(n,r,t,a,e,i,l,u,s,f,_){s=s===o?-1:s,f=f===o?!1:f,_=_===o?!1:_,this.to_1=n,this.uo_1=r,this.vo_1=t,this.wo_1=a,this.xo_1=e,this.yo_1=i,this.zo_1=l,this.ap_1=u,this.bp_1=s,this.cp_1=f,this.dp_1=_}v(O0).toString=function(){return"FramePiece(part="+this.to_1.toString()+", colorId="+this.uo_1+", x="+this.vo_1+", y="+this.wo_1+", w="+this.xo_1+", h="+this.yo_1+", top="+this.zo_1+", step="+this.ap_1+", corner="+this.bp_1+", turn="+this.cp_1+", stand="+this.dp_1+")"},v(O0).hashCode=function(){var n=this.to_1.hashCode();return n=w(n,31)+this.uo_1|0,n=w(n,31)+this.vo_1|0,n=w(n,31)+this.wo_1|0,n=w(n,31)+this.xo_1|0,n=w(n,31)+this.yo_1|0,n=w(n,31)+this.zo_1|0,n=w(n,31)+this.ap_1|0,n=w(n,31)+this.bp_1|0,n=w(n,31)+M2(this.cp_1)|0,n=w(n,31)+M2(this.dp_1)|0,n},v(O0).equals=function(n){return this===n?!0:!(!(n instanceof O0)||!this.to_1.equals(n.to_1)||this.uo_1!==n.uo_1||this.vo_1!==n.vo_1||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1||this.yo_1!==n.yo_1||this.zo_1!==n.zo_1||this.ap_1!==n.ap_1||this.bp_1!==n.bp_1||this.cp_1!==n.cp_1||this.dp_1!==n.dp_1)};function wc(n,r){for(var t=0,a=0,e=n.g1b_1.j();e.k();){var i=e.l();if(i.ap_1!==4)for(var l=z1().e11(i).j();l.k();){var u=l.l(),s=t,f=r(u);t=Math.min(s,f);var _=a,h=r(u);a=Math.max(_,h)}}return(a-t|0)+1|0}function Xy(n){return n.zb_1}function Hy(n){return n.ac_1}function $n(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h;for(var c=t,d=n.k1b(e,u,h).j();d.k();){var g=d.l(),k=g.qb(),p=g.rb();r.f(l?new O0(p,s,c,a,k,i,f,_):new O0(p,s,a,c,i,k,f,_)),c=c+k|0}}function gc(n,r,t,a,e,i,l){l=l===o?!1:l;for(var u=J1([E(-1,-1),E(t-2|0,-1),E(-1,a-2|0),E(t-2|0,a-2|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();r.f(new O0(c_(),e,f,_,3,3,i,0))}if(l)return Zr(n,r,2,-1,t-4|0,!0,e,i,0),Zr(n,r,2,a-1|0,t-4|0,!0,e,i,0),Zr(n,r,2,-1,a-4|0,!1,e,i,0),Zr(n,r,2,t-1|0,a-4|0,!1,e,i,0),W;$n(n,r,2,-1,t-4|0,2,!0,n.tm_1,e,i,0),$n(n,r,2,a-1|0,t-4|0,2,!0,n.tm_1,e,i,0),$n(n,r,2,-1,a-4|0,2,!1,n.tm_1,e,i,0),$n(n,r,2,t-1|0,a-4|0,2,!1,n.tm_1,e,i,0)}function kc(n,r,t,a,e,i){for(var l=n.l1b(e,i),u=(l-8|0)/24|0,s=e+l|0,f=i+10|0,_=s+10|0,h=(_-f|0)===40?B_():C_(),c=n.m1b(t).j();c.k();){var d=c.l();r.f(new O0(w8(),11,d-4|0,-1,8,2,e,4));var g=0;if(g<u)do{var k=g;g=g+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.f(new O0(g8(),11,d-4|0,m,8,1,(e+8|0)+w(24,k)|0,4))}while(p<=0)}while(g<u);r.f(new O0(b8(),11,d-4|0,-1,8,1,s,4)),r.f(new O0(b8(),11,d-4|0,0,8,1,s,4)),r.f(new O0(V3(),11,d-1|0,-1,2,2,_,4,o,!0));for(var b=new Int32Array([-2,-1,1,2]),y=0,C=b.length;y<C;){var B=b[y];y=y+1|0,r.f(new O0(y8(),11,(d+B|0)-1|0,0,2,1,_,4,o,!0))}r.f(new O0(E_(),11,d-3|0,1,6,3,s+20|0,4));for(var I=new Int32Array([-3,3]),q=0,A=I.length;q<A;){var j=I[q];q=q+1|0,r.f(new O0(h,11,(d+j|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.f(new O0(V3(),11,(d+j|0)-1|0,-2,2,2,f,4,o,!0)),r.f(new O0(y8(),11,(d+j|0)-1|0,-1,2,1,_,4,o,!0))}}for(var x=new Int32Array([2,t-4|0]),M=0,S=x.length;M<S;){var T=x[M];M=M+1|0,r.f(new O0(m8(),11,T,a-1|0,2,2,e,4));var D=0;if(D<=u)do{var R=D;D=D+1|0,r.f(new O0(y_(),11,T,a-1|0,2,2,(e+8|0)+w(24,R)|0,4))}while(R!==u)}}function pc(n,r,t,a,e){Gk(r,Yy(e));for(var i={_v:1},l=n.m1b(t).j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_=n.n1b((f-4|0)-i._v|0,n.um_1);Tl(r,a,i,e,s===0?yu(_):_),Tl(r,a,i,e,Q2(E(8,b8())))}Tl(r,a,i,e,n.n1b((t-1|0)-i._v|0,n.um_1))}function Zr(n,r,t,a,e,i,l,u,s){for(var f=t,_=n.o1b(e,n.vm_1),h=(_??h0()).j();h.k();){var c=h.l(),d=c.qb(),g=c.rb();r.f(i?new O0(g,l,f,a,d,2,u,s):new O0(g,l,a,f,2,d,u,s)),f=f+d|0}}function Ky(n,r,t,a,e,i){var l=V(),u=Math.max(r,4),s=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,Qr(z1(),l,0,0,u-1|0,s-1|0,a,8-w(24,h+1|0)|0,2,k8(),z1().um_1,(h%2|0)===0)}while(_<f);return i&&Qr(z1(),l,0,0,u-1|0,s-1|0,a,(8-w(24,f)|0)-8|0,3,ea(),z1().ym_1),l.y3()}function Ea(n,r,t){this.p1b_1=n,this.q1b_1=r,this.r1b_1=t}v(Ea).toString=function(){return"KitLine(part="+this.p1b_1.toString()+", colorId="+this.q1b_1+", quantity="+this.r1b_1+")"},v(Ea).hashCode=function(){var n=this.p1b_1.hashCode();return n=w(n,31)+this.q1b_1|0,n=w(n,31)+this.r1b_1|0,n},v(Ea).equals=function(n){return this===n?!0:!(!(n instanceof Ea)||!this.p1b_1.equals(n.p1b_1)||this.q1b_1!==n.q1b_1||this.r1b_1!==n.r1b_1)};function m3(n,r,t,a){this.g1b_1=n,this.h1b_1=r,this.i1b_1=t,this.j1b_1=a}v(m3).s1b=function(){return this.g1b_1.o()},v(m3).t1b=function(){return wc(this,Xy)},v(m3).u1b=function(){return wc(this,Hy)},v(m3).v1b=function(){for(var n=0,r=this.h1b_1.j();r.k();){var t=r.l(),a=n,e=J().zk_1.t1(t.q1b_1),i;e==null?i=null:i=J().co(t.p1b_1,e);var l=i;n=a+t.r1b_1*(l??t.p1b_1.sj_1)}return n},v(m3).w1b=function(){for(var n=0,r=this.h1b_1.j();r.k();){var t=r.l(),a=n,e=J().zk_1.t1(t.q1b_1),i;e==null?i=null:i=J().do(t.p1b_1,e);var l=i;n=a+t.r1b_1*(l??t.p1b_1.tj_1)}return n},v(m3).x1b=function(){return this.y1b(va())},v(m3).y1b=function(n){var r=S2();r.s6(`<INVENTORY>
`);for(var t=this.h1b_1.j();t.k();){var a=t.l();r.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+a.p1b_1.jj_1+`</ITEMID>
    <COLOR>`+a.q1b_1+`</COLOR>
`),r.s6("    <MINQTY>"+a.r1b_1+`</MINQTY>
    <CONDITION>`+n.wh_1+`</CONDITION>
  </ITEM>
`)}return r.s6(`</INVENTORY>
`),r.toString()},v(m3).z1b=function(n,r,t){var a=S2(),e=La(this.h1b_1),i=e==null?null:e.q1b_1,l;if(i==null)l=null;else{var u=J().zk_1.t1(i);l=u==null?null:u.fh_1}var s=l,f=s??"Color "+i;a.s6("Frame "+this.i1b_1+" x "+this.j1b_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.h1b_1.j();h.k();){var c=h.l(),d=_;_=d+1|0;var g=G0(d)+1|0,k=J().zk_1.t1(c.q1b_1),p=k==null?null:k.fh_1;a.s6(""+g+". "+c.r1b_1+" x "+c.p1b_1.kj_1+" ("+c.p1b_1.jj_1+"), "+(p??f)+`
`)}return a.toString()};function Qr(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h,r.f(new O0(f,l,t,a,2,2,u,s,1)),r.f(new O0(f,l,e,a,2,2,u,s,2)),r.f(new O0(f,l,e,i,2,2,u,s,3)),r.f(new O0(f,l,t,i,2,2,u,s,0)),$n(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,l,u,s,h),$n(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,l,u,s,h),$n(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,l,u,s,h),$n(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,l,u,s,h)}function $y(n,r,t,a){var e=V();$n(z1(),e,-1,t,r+2|0,1,!0,z1().um_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var l=i;i=i+-1|0;for(var u=new Int32Array([-1,r]),s=0,f=u.length;s<f;){var _=u[s];s=s+1|0,e.f(new O0(k5(),a,_,l,1,1,w(-((t-1|0)-l|0)|0,24),2))}}while(0<=i);return $n(z1(),e,-1,-1,r+2|0,1,!0,z1().um_1,a,w(-t|0,24),2),$n(z1(),e,-1,-1,r+2|0,1,!0,z1().ym_1,a,w(-t|0,24)-8|0,3),e.y3()}function Jy(n,r,t){switch(r){case 0:return t?E("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):E("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return E("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?E("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):E("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return E("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function Yy(n){return function(r){return r.ap_1===2&&r.zo_1===n&&r.wo_1===-1&&r.yo_1===1&&r.bp_1<0}}function Tl(n,r,t,a,e){for(var i=e.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb();n.f(new O0(s,r,t._v,-1,u,1,a,2)),t._v=t._v+u|0}}function De(n){this.a1c_1=n}v(De).p2=function(){return this.a1c_1.j()},v(De).oq=function(n){return E(n.to_1,n.uo_1)},v(De).q2=function(n){return this.oq(n)};function Zy(n){return n.p1b_1.y1_1}function Qy(n){return n.q1b_1}function D2(){Fl=this,this.km_1=J1([11,1,86,85,88,2,69,5,7]),this.lm_1=0,this.mm_1=1,this.nm_1=2,this.om_1=3,this.pm_1="1 0 0 0 1 0 0 0 1",this.qm_1="0 0 1 0 1 0 -1 0 0",this.rm_1="0 1 0 0 0 1 1 0 0";var n=this;n.sm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.tm_1=J1([E(16,d5()),E(12,w5()),E(8,w8()),E(6,pe()),E(4,h_())]),this.um_1=J1([E(8,g8()),E(6,g5()),E(4,d_()),E(2,w_()),E(1,k5())]),this.vm_1=$2(this.tm_1,J1([E(3,E5()),E(2,m8())])),this.wm_1=J1([E(8,B5()),E(6,C5()),E(4,k_()),E(2,p_()),E(1,m_())]),this.xm_1=11,this.ym_1=J1([E(8,p5()),E(6,m5()),E(4,b5()),E(2,p8()),E(1,g_())]),this.zm_1=32,this.an_1=4,this.bn_1=12}v(D2).b1c=function(n){return n.xj_1.equals(I2())||!n.yj_1.equals(me())},v(D2).c1c=function(n,r,t){if(n.xj_1.equals(I2()))return E(r,t);var a=n.yj_1.ao(),e=a??16;return E(w(((r+e|0)-1|0)/e|0,e),w(((t+e|0)-1|0)/e|0,e))},v(D2).k1b=function(n,r,t){if(n<=0)return h0();var a=w7(r);if(t&&n>=3)return $2($2(Q2(a),this.n1b(n-2|0,r)),Q2(a));for(var e=V(),i=n,l=r.j();l.k();)for(var u=l.l();i>=u.zb_1;)e.f(u),i=i-u.zb_1|0;return e},v(D2).n1b=function(n,r,t,a){return t=t===o?!1:t,a===o?this.k1b(n,r,t):a.k1b.call(this,n,r,t)},v(D2).en=function(n,r,t){var a=n.jk_1.sl_1,e;if(a==null)return h0();e=a;var i=e;if(!this.b1c(n))return h0();var l=this.c1c(n,r,t),u=l.qb(),s=l.rb();return n.xj_1.equals(I2())?$y(this,r,t,i):n.yj_1.ao()!=null?this.e1c(u,s,i,1,!0,n.jk_1.tl_1):n.yj_1.equals(un())?this.d1c(u,s,i,40,2,n.jk_1.tl_1):this.d1c(u,s,i,16,1,n.jk_1.tl_1)},v(D2).cn=function(n,r,t){if(n.jk_1.sl_1==null||n.xj_1.equals(I2())||n.yj_1.ao()==null)return null;for(var a=this.c1c(n,r,t),e=a.qb(),i=a.rb(),l=0,u=w(r,t),s=Br(u);l<u;){var f=l,_=f%r|0,h=f/r|0;s[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),l=l+1|0}return s},v(D2).l1b=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},v(D2).m1b=function(n){if(n<32)return Q2(n/2|0);var r=w((n/4|0)/16|0,16)+6|0;return J1([r,n-r|0])},v(D2).o1b=function(n,r){if(n===0)return h0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.o1b(n-a.zb_1|0,r);if(e!=null)return $2(Q2(a),e)}}return null},v(D2).e1c=function(n,r,t,a,e,i){var l=V();gc(z1(),l,n,r,t,16,!0),Qr(z1(),l,-1,-1,n,r,t,8,1,b_(),z1().wm_1);for(var u=J1([E(-1,-1),E(n-1|0,-1),E(-1,r-1|0),E(n-1|0,r-1|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();l.f(new O0(m8(),t,f,_,2,2,0,1))}Zr(z1(),l,1,-1,n-2|0,!0,t,0,1),Zr(z1(),l,1,r-1|0,n-2|0,!0,t,0,1),Zr(z1(),l,1,-1,r-2|0,!1,t,0,1),Zr(z1(),l,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var d=h;h=h+1|0,Qr(z1(),l,-1,-1,n,r,t,w(-24,d+1|0),2,k8(),z1().um_1,(d%2|0)===0)}while(h<c);if(e){var g=z1(),k=Math.max(a,1);Qr(g,l,-1,-1,n,r,t,w(-24,k)-8|0,3,ea(),z1().ym_1)}return Qr(z1(),l,0,0,n-1|0,r-1|0,t,-8,3,ea(),z1().ym_1),i&&(pc(z1(),l,n,t,-24),kc(z1(),l,n,r,24,-24)),l.y3()},v(D2).d1c=function(n,r,t,a,e,i){var l=V();gc(z1(),l,n,r,t,a);var u=t3(z4(16,n),16),s=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;s=s+_|0;var c=t3(z4(0,r),16),d=c.v_1,g=c.w_1,k=c.x_1;if(k>0&&d<=g||k<0&&g<=d)do{var p=d;d=d+k|0;for(var m=new Int32Array([3,11]),b=0,y=m.length;b<y;){var C=m[b];b=b+1|0,l.f(new O0(pe(),t,h-3|0,p+C|0,6,2,a,1))}}while(p!==g)}while(h!==f);var B=t3(z4(16,r),16),I=B.v_1,q=B.w_1,A=B.x_1;if(A>0&&I<=q||A<0&&q<=I)do{var j=I;I=I+A|0;var x=t3(z4(0,n),16),M=x.v_1,S=x.w_1,T=x.x_1;if(T>0&&M<=S||T<0&&S<=M)do{var D=M;M=M+T|0;for(var R=new Int32Array([3,11]),F=0,N=R.length;F<N;){var G=R[F];F=F+1|0,l.f(new O0(pe(),t,D+G|0,j-3|0,2,6,a,1))}}while(D!==S)}while(j!==q);var z=0;if(z<e)do{var X=z;z=z+1|0,Qr(z1(),l,-1,-1,n,r,t,a-w(24,X+1|0)|0,2,k8(),z1().um_1,(X%2|0)===0)}while(z<e);return Qr(z1(),l,-1,-1,n,r,t,(a-w(24,e)|0)-8|0,3,ea(),z1().ym_1),i&&(pc(z1(),l,n,t,a-24|0),kc(z1(),l,n,r,a+8|0,a-24|0)),l.y3()},v(D2).f1c=function(n,r,t,a,e,i){if(i){var l=Math.max(n,12),u=Math.max(r,12),s=Math.max(a,1);return this.e1c(l,u,t,s,e,!0)}return Ky(this,n,r,t,a,e)},v(D2).g1c=function(n,r,t,a,e,i){for(var l=this.f1c(n,r,t,a,e,i),u=new De(l),s=Ua(u),f=y1(s.o()),_=s.w1().j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=new Ea(c.zb_1,c.ac_1,d);f.f(g)}var k=f,p=Zy,m=q0(k,v3([p,Qy])),b=i?12:4,y=Math.max(n,b),C=Math.max(r,b);return new m3(l,m,y,C)},v(D2).h1c=function(n,r){var t=n2().x17(r.uo_1),a=t0.o16(r.to_1),e=n.li_1.xj_1.equals(I2());if(r.bp_1>=0){var i=w((w(2,r.vo_1)+1|0)-n.mi_1|0,10),l=w(n.ni_1-(w(2,r.wo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.zo_1+" "+l+" "+this.sm_1[r.bp_1]+" "+a}var u=w((w(2,r.vo_1)+r.xo_1|0)-n.mi_1|0,10),s=e?0:w(n.ni_1-(w(2,r.wo_1)+r.yo_1|0)|0,10);return"1 "+t+" "+u+" "+r.zo_1+" "+s+" "+(r.dp_1?"0 1 0 0 0 1 1 0 0":r.cp_1||r.yo_1>r.xo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},v(D2).e11=function(n){if(n.bp_1<0){var r=z4(n.wo_1,n.wo_1+n.yo_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var l=i,u=z4(n.vo_1,n.vo_1+n.xo_1|0),s=y1(P1(u,10)),f=u.v_1,_=u.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,d=E(c,l);s.f(d)}while(h!==_);var g=s;en(t,g)}while(i!==e);return t}var k;switch(n.bp_1){case 1:k=E(1,1);break;case 2:k=E(-1,1);break;case 3:k=E(-1,-1);break;default:k=E(1,-1);break}var p=k.qb(),m=k.rb();return J1([E(n.vo_1,n.wo_1),E(n.vo_1+p|0,n.wo_1),E(n.vo_1,n.wo_1+m|0)])},v(D2).i1c=function(n){var r;if(n.li_1.xj_1.equals(I2())){for(var t=n.cj_1,a=V(),e=t.j();e.k();){var i=e.l();i.ap_1!==3&&a.f(i)}r=a}else{for(var l=n.cj_1,u=V(),s=l.j();s.k();){var f=s.l();f.ap_1===3&&u.f(f)}r=u}return r},v(D2).j1c=function(n){for(var r=new Int32Array(4),t=this.i1c(n).j();t.k();)for(var a=t.l(),e=this.e11(a).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=r[0],f=-l|0;r[0]=Math.max(s,f);var _=r[1],h=-u|0;r[1]=Math.max(_,h);var c=r[2],d=(l+1|0)-n.mi_1|0;r[2]=Math.max(c,d);var g=r[3],k=(u+1|0)-n.ni_1|0;r[3]=Math.max(g,k)}return r},v(D2).vp=function(n,r,t){if(t&&!r)switch(n){case 0:return E("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return E("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return E("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?E("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):Jy(this,n,r)};var Fl;function z1(){return Fl==null&&new D2,Fl}function ze(n,r,t,a){this.h18_1=n,this.i18_1=r,this.j18_1=t,this.k18_1=a}function Vy(n,r){var t,a=r.oi_1,e;n:{for(var i=0,l=a.length;i<l;){var u=a[i];if(i=i+1|0,j2().w18_1.r(u)){e=!0;break n}}e=!1}return e?t=n.v18_1:t=n.t18_1,t}function mc(n,r){for(var t=xr(),a=r.oi_1,e=0,i=a.length;e<i;){var l=a[e];e=e+1|0,t.f(l)}for(var u=r.pi_1.j();u.k();){var s=u.l(),f=s.ho_1.eh_1;t.f(f)}var _=r.zi_1;if(_!=null){t.f(_);for(var h=r.qi_1.j();h.k();){var c=h.l(),d=c.ho_1.eh_1;t.f(d)}}for(var g=r.cj_1.j();g.k();){var k=g.l(),p=k.uo_1;t.f(p)}for(var m=V(),b=t.j();b.k();){var y=b.l(),C,B=j2().u18_1;(O(B,o0)?B:d1()).r1(y)?C=!1:C=J().zk_1.t1(y)!=null,C&&m.f(y)}var I=m;if(I.m())return E(Vy(n,r),n.u18_1);for(var q=(256-n.v18_1.length|0)/3|0,A=n.v18_1.length,j=I.o(),x=Math.min(q,j),M=Wa(n.v18_1,A+w(x,3)|0),S=K7(n.u18_1),T=0,D=Mn(I,q).j();D.k();){var R=D.l(),F=T;T=F+1|0;var N=G0(F),G=X2(J().zk_1,R),z=j2().v18_1.length+w(N,3)|0;M[z]=fr(j2(),G,1),M[z+1|0]=fr(j2(),G,.72),M[z+2|0]=fr(j2(),G,1.16),S.r2(R,z)}for(var X=S.u1(),H=V(),U=X.j();U.k();){var $=U.l(),K=J().zk_1.t1($);K==null||H.f(K)}for(var Q=H,Y=Bd(I,q).j();Y.k();){var Z=Y.l(),r1=X2(J().zk_1,Z),n1;n:{var t1=Q.j();if(!t1.k()){n1=null;break n}var L=t1.l();if(!t1.k()){n1=L;break n}var a1=L,i1=J().un(r1,a1);do{var l1=t1.l(),h1=J().un(r1,l1);f2(i1,h1)>0&&(L=l1,i1=h1)}while(t1.k());n1=L}var f1=n1;if(f1!=null){var p1=X2(S,f1.eh_1);S.r2(Z,p1)}}return E(M,S)}function fr(n,r,t){return Ol(t,r.oh_1)<<16|Ol(t,r.ph_1)<<8|Ol(t,r.qh_1)}function it(n,r){this.k1c_1=n,this.l1c_1=r,this.m1c_1=new Int8Array(w(this.k1c_1,this.l1c_1))}v(it).n1c=function(n){return O7(this.m1c_1,d4(n))},v(it).o1c=function(n,r,t,a,e){var i=Math.max(0,n),l=this.k1c_1,u=n+t|0,s=Math.min(l,u),f=Math.max(0,r),_=this.l1c_1,h=r+a|0,c=Math.min(_,h);if(i>=s)return W;var d=f;if(d<c)do{var g=d;d=d+1|0,O7(this.m1c_1,d4(e),w(g,this.k1c_1)+i|0,w(g,this.k1c_1)+s|0)}while(d<c)},v(it).a17=function(n,r,t,a){var e=X1(r-t),i=Math.max(0,e),l=this.l1c_1-1|0,u=X1(r+t)+1|0,s=Math.min(l,u),f=i;if(f<=s)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var d=Math.sqrt(c),g=n-d-.5,k=Math.ceil(g),p=X1(k),m=Math.max(0,p),b=this.k1c_1-1|0,y=n+d-.5,C=Math.floor(y),B=X1(C),I=Math.min(b,B);m<=I&&O7(this.m1c_1,d4(a),w(_,this.k1c_1)+m|0,(w(_,this.k1c_1)+I|0)+1|0)}while(_!==s)},v(it).p1c=function(n,r,t,a,e){for(var i=n.toString(),l=w(w(i.length,4),a)-a|0,u=r-(l/2|0)|0,s=t-(w(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=A1(i,f);f=f+1|0;var c=j2().x18_1[Er(h,48)],d=0;if(d<5)do{var g=d;d=d+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,A1(c,w(g,3)+p|0)===49&&this.o1c(u+w(p,a)|0,s+w(g,a)|0,a,a,e)}while(k<3)}while(d<5);u=u+w(4,a)|0}};function bc(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function lt(n){this.q1c_1=n}v(lt).ha=function(n,r){return this.q1c_1(n,r)},v(lt).compare=function(n,r){return this.ha(n,r)},v(lt).h2=function(){return this.q1c_1},v(lt).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(lt).hashCode=function(){return q1(this.h2())};function Ol(n,r){return R1(X1(r*n),0,255)}function nE(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function ut(){Nl=this,this.o18_1=0,this.p18_1=1,this.q18_1=2,this.r18_1=3,this.s18_1=4;var n=this,r=new Int32Array(4+w(J().wk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=J().wk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=G0(i);r[4+w(l,3)|0]=fr(j2(),e,1),r[(4+w(l,3)|0)+1|0]=fr(j2(),e,.72),r[(4+w(l,3)|0)+2|0]=fr(j2(),e,1.16)}n.t18_1=r;for(var u=this,s=yd($2(J().wk_1,J().xk_1)),f=m0(P1(s,10),16),_=pn(f),h=s.j();h.k();){var c=h.l(),d=c.qb(),g=c.rb(),k=E(g.eh_1,4+w(d,3)|0);_.r2(k.zb_1,k.ac_1)}u.u18_1=_;for(var p=this,m=Wa(this.t18_1,4+w(J().wk_1.o()+J().xk_1.o()|0,3)|0),b=0,y=J().xk_1.j();y.k();){var C=y.l(),B=b;b=B+1|0;var I=G0(B),q=4+w(J().wk_1.o()+I|0,3)|0;m[q]=fr(j2(),C,1),m[q+1|0]=fr(j2(),C,.72),m[q+2|0]=fr(j2(),C,1.16)}p.v18_1=m;for(var A=this,j=J().xk_1,x=jr(),M=j.j();M.k();){var S=M.l(),T=S.eh_1;x.f(T)}A.w18_1=x;var D=this;D.x18_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}v(ut).y18=function(n,r){var t=n.li_1.xj_1.equals(I2()),a=z1().j1c(n),e=(n.mi_1+a[0]|0)+a[2]|0,i=(n.ni_1+a[1]|0)+a[3]|0,l=r/e|0,u=(w(r,5)/6|0)/i|0,s=Math.min(l,u),f;if(t)f=s;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,d=Math.max(3,c),g=t?w(d,6)/5|0:d,k=d/2|0,p=Math.max(4,k),m=new it(w(e,d)+w(p,2)|0,w(i,g)+w(p,2)|0),b=p+w(a[0],d)|0,y=p+w(a[1],g)|0;m.n1c(0);var C=d/24|0,B=Math.max(1,C),I=mc(this,n),q=I.qb(),A=I.rb(),j=n.zi_1,x;j==null?x=null:x=A.t1(j);var M=x;if(M!=null){for(var S=n.qi_1.j();S.k();){var T=S.l(),D=b+w(T.io_1,d)|0,R=y+w(T.jo_1,g)|0,F=w(T.ko_1,d),N=w(T.lo_1,g),G=A.t1(T.ho_1.eh_1);m.o1c(D,R,F,N,G??M)}var z=n.yi_1;if(z!=null&&!t){var X=0,H=z.length-1|0;if(X<=H)do{var U=X;if(X=X+1|0,z[U]){var $=U%n.mi_1|0,K=U/n.mi_1|0,Q=n.qi_1,Y;n:{for(var Z=Q.j();Z.k();){var r1=Z.l();if($>=r1.io_1&&$<(r1.io_1+r1.ko_1|0)&&K>=r1.jo_1&&K<(r1.jo_1+r1.lo_1|0)){Y=r1;break n}}Y=null}var n1=Y,t1=b+($+.5)*d,L=y+(K+.5)*g,a1=d*.3,i1;n1==null?i1=null:i1=A.t1(n1.ho_1.eh_1);var l1=i1;m.a17(t1,L,a1,(l1??M)+2|0)}}while(X<=H)}}var h1=z1().i1c(n).j();n:for(;h1.k();){var f1=h1.l(),p1=A.t1(f1.uo_1),b1;if(p1==null)continue n;b1=p1;for(var _1=b1,m1=z1().e11(f1).j();m1.k();){var v1=m1.l(),o1=v1.qb(),c1=v1.rb();m.o1c(b+w(o1,d)|0,y+w(c1,g)|0,d,g,_1)}f1.bp_1<0&&(m.o1c(b+w(f1.vo_1,d)|0,y+w(f1.wo_1,g)|0,w(f1.xo_1,d),B,_1+1|0),m.o1c(b+w(f1.vo_1,d)|0,y+w(f1.wo_1,g)|0,B,w(f1.yo_1,g),_1+1|0))}var N1=n.pi_1.j();n:for(;N1.k();){var g1=N1.l(),x1=A.t1(g1.ho_1.eh_1),F1;if(x1==null)continue n;F1=x1;var j1=F1,I1=b+w(g1.io_1,d)|0,k1=y+w(g1.jo_1,g)|0,w1=w(g1.ko_1,d),Q1=w(g1.lo_1,g);if(E0().x11(g1.go_1,n.li_1)){var M1=I1+w1/2,G1=k1+Q1/2,s0=Math.min(w1,Q1)/2-B;m.a17(M1,G1,s0,j1+1|0);var r0=d/14|0,K1=Math.max(1,r0);m.a17(M1,G1,s0-K1,j1),E0().r1c(g1.go_1,n.li_1)&&m.a17(M1,G1,s0*.58,j1+2|0)}else{m.o1c(I1+B|0,k1+B|0,w1-w(B,2)|0,Q1-w(B,2)|0,j1+1|0);var i0=d/14|0,$1=Math.max(1,i0);if(m.o1c((I1+B|0)+$1|0,(k1+B|0)+$1|0,w1-w(B+$1|0,2)|0,Q1-w(B+$1|0,2)|0,j1),E0().r1c(g1.go_1,n.li_1)&&!t){var a0=0,Z1=g1.lo_1;if(a0<Z1)do{var e0=a0;a0=a0+1|0;var V1=0,w0=g1.ko_1;if(V1<w0)do{var c0=V1;V1=V1+1|0,m.a17(I1+(c0+.5)*d,k1+(e0+.5)*g,d*.3,j1+2|0)}while(V1<w0)}while(a0<Z1)}}}return new ze(m.k1c_1,m.l1c_1,q,m.m1c_1)},v(ut).s1c=function(n,r,t){return r=r===o?2880:r,t===o?this.y18(n,r):t.y18.call(this,n,r)},v(ut).t1c=function(n,r){var t=n.mi_1,a=n.ni_1,e=Math.max(t,a)+3|0,i=r/e|0,l=8192/e|0,u=Math.max(3,l),s=Math.min(14,u),f=R1(i,s,40),_=f>=10,h=_?4:16,c=f/10|0,d=Math.max(1,c),g=f+(f/2|0)|0,k=w(n.mi_1,f)/w(f,4)|0,p=Math.max(1,k),m=((n.wi_1.o()+p|0)-1|0)/p|0,b=w(m,f+6|0)+f|0,y=mc(this,n),C=y.qb(),B=y.rb(),I=new it((g+w(n.mi_1,f)|0)+f|0,(g+w(n.ni_1,f)|0)+b|0);I.n1c(1);var q=0,A=n.ni_1;if(q<A)do{var j=q;q=q+1|0;var x=0,M=n.mi_1;if(x<M)n:do{var S=x;x=x+1|0;var T=n.yi_1;if((T==null?null:T[w(j,n.mi_1)+S|0])===!0)continue n;var D=n.oi_1[w(j,n.mi_1)+S|0],R=J().zk_1.t1(D),F;if(R==null)continue n;F=R;var N=F,G=g+w(S,f)|0,z=g+w(j,f)|0;if(I.o1c(G,z,f,f,X2(B,D)),_){var X=n.wi_1.t1(D);I.p1c(X??0,G+(f/2|0)|0,z+(f/2|0)|0,d,bc(this,N))}}while(x<M)}while(q<A);var H=0,U=n.mi_1;if(H<=U)do{var $=H;H=H+1|0,I.o1c((g+w($,f)|0)-(($%16|0)===0?1:0)|0,g,($%16|0)===0?3:1,w(n.ni_1,f),($%16|0)===0?2:3)}while($!==U);var K=0,Q=n.ni_1;if(K<=Q)do{var Y=K;K=K+1|0,I.o1c(g,(g+w(Y,f)|0)-((Y%16|0)===0?1:0)|0,w(n.mi_1,f),(Y%16|0)===0?3:1,(Y%16|0)===0?2:3)}while(Y!==Q);var Z=0,r1=n.mi_1;if(Z<r1)do{var n1=Z;Z=Z+1|0,(n1===0||((n1+1|0)%h|0)===0)&&I.p1c(n1+1|0,(g+w(n1,f)|0)+(f/2|0)|0,g/2|0,d,2)}while(Z<r1);var t1=0,L=n.ni_1;if(t1<L)do{var a1=t1;t1=t1+1|0,(a1===0||((a1+1|0)%h|0)===0)&&I.p1c(a1+1|0,g/2|0,(g+w(a1,f)|0)+(f/2|0)|0,d,2)}while(t1<L);for(var i1=(g+w(n.ni_1,f)|0)+(f/2|0)|0,l1=n.wi_1.w1(),h1=nE,f1=new lt(h1),p1=0,b1=q0(l1,f1).j();b1.k();){var _1=b1.l(),m1=p1;p1=m1+1|0;var v1=G0(m1);n:{var o1=_1.p1(),c1=_1.q1(),N1=J().zk_1.t1(o1),g1;if(N1==null)break n;g1=N1;var x1=g1,F1=g+w(w(v1%p|0,f),4)|0,j1=i1+w(v1/p|0,f+6|0)|0;I.o1c(F1,j1,w(f,2),f,X2(B,o1)),I.p1c(c1,F1+f|0,j1+(f/2|0)|0,d,bc(j2(),x1))}}return new ze(I.k1c_1,I.l1c_1,C,I.m1c_1)},v(ut).u1c=function(n,r,t){return r=r===o?2880:r,t===o?this.t1c(n,r):t.t1c.call(this,n,r)},v(ut).v1c=function(n){return N5.ew(n.h18_1,n.i18_1,n.j18_1,n.k18_1)};var Nl;function j2(){return Nl==null&&new ut,Nl}function Dl(n,r,t,a){this.w1c_1=n,this.x1c_1=r,this.y1c_1=t,this.z1c_1=a;var e,i,l=this.x1c_1;if(1<=l&&l<=256){var u=this.y1c_1;i=1<=u?u<=256:!1}else i=!1;if(i?e=this.z1c_1.length===w(this.x1c_1,this.y1c_1):e=!1,!e){var s="Invalid design";throw B1(u1(s))}}function Ba(n){av(n,this),_0(this,Ba)}function st(n){for(;n.b1d_1<n.a1d_1.length&&Ii(A1(n.a1d_1,n.b1d_1));)n.b1d_1=n.b1d_1+1|0}function zl(n,r,t){if(!mk(n.a1d_1,r,n.b1d_1))throw J0("Check failed.");return n.b1d_1=n.b1d_1+r.length|0,t}function rE(n){for(var r=n.b1d_1;n.b1d_1<n.a1d_1.length&&(cv(A1(n.a1d_1,n.b1d_1))||o3("+-.eE",A1(n.a1d_1,n.b1d_1)));)n.b1d_1=n.b1d_1+1|0;return Nt(k4(n.a1d_1,r,n.b1d_1))}function yc(n){n.b1d_1=n.b1d_1+1|0;for(var r=S2();;){var t=n.b1d_1;n.b1d_1=t+1|0;var a=A1(n.a1d_1,t);if(a===34)return r.toString();if(a===92){var e=n.b1d_1;n.b1d_1=e+1|0;var i=A1(n.a1d_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(R7(qi(k4(n.a1d_1,n.b1d_1,n.b1d_1+4|0),16))),n.b1d_1=n.b1d_1+4|0):r.t6(i)}else r.t6(a)}}function tE(n){if(n.c1d_1=n.c1d_1+1|0,!(n.c1d_1<20))throw J0("Check failed.");n.b1d_1=n.b1d_1+1|0;var r=V();if(st(n),A1(n.a1d_1,n.b1d_1)===93)return n.b1d_1=n.b1d_1+1|0,n.c1d_1=n.c1d_1-1|0,r;n:for(;;){r.f(n.d1d()),st(n);var t=n.b1d_1;n.b1d_1=t+1|0;var a=A1(n.a1d_1,t);if(a===44)continue n;if(a===93)return n.c1d_1=n.c1d_1-1|0,r;throw J0(u1("array"))}}function aE(n){if(n.c1d_1=n.c1d_1+1|0,!(n.c1d_1<20))throw J0("Check failed.");n.b1d_1=n.b1d_1+1|0;var r=x0();if(st(n),A1(n.a1d_1,n.b1d_1)===125)return n.b1d_1=n.b1d_1+1|0,n.c1d_1=n.c1d_1-1|0,r;n:for(;;){if(st(n),A1(n.a1d_1,n.b1d_1)!==34)throw J0("Check failed.");var t=yc(n);st(n);var a=n.b1d_1;if(n.b1d_1=a+1|0,A1(n.a1d_1,a)!==58)throw J0("Check failed.");var e=n.d1d();r.r2(t,e),st(n);var i=n.b1d_1;n.b1d_1=i+1|0;var l=A1(n.a1d_1,i);if(l===44)continue n;if(l===125)return n.c1d_1=n.c1d_1-1|0,r;throw J0(u1("object"))}}function Ec(n,r){return Z0(r,"; ",o,o,o,o,uE)}function Gl(n,r,t){var a=an("[\\u0000-\\u001F]+").h9(r," "),e=u1(b4(P2(a)?a:d1()));return nn(e,t)}function eE(n,r,t){var a=J().zk_1.t1(r),e;if(a==null)return p7(t);e=a;var i=e,l;n:{var u=t.j();if(!u.k()){l=null;break n}var s=u.l();if(!u.k()){l=s;break n}var f=s,_=J().zk_1.t1(f),h;_==null?h=null:h=J().tn(_.rh_1,_.sh_1,_.th_1,i);var c=h,d=c??34028235e31;do{var g=u.l(),k=J().zk_1.t1(g),p;k==null?p=null:p=J().tn(k.rh_1,k.sh_1,k.th_1,i);var m=p,b=m??34028235e31;f2(d,b)>0&&(s=g,d=b)}while(u.k());l=s}var y=l;return y??p7(t)}function Wl(n,r){for(var t=new V2('"'),a=0,e=r.length;a<e;){var i=A1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):x2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function Bc(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=l!=null&&typeof l=="string"?l:null,f=s==null?null:Gd(s),_,h=f;if((h==null?null:new o4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var d;if(u!=null&&typeof u=="string"){var g=Oe.n19(u),k;g==null?k=null:k=iE(Z4(),g,t);var p=k,m;if(p==null){var b;r:{for(var y=t.j();y.k();){var C=y.l(),B,I=u1(b4(P2(u)?u:d1()));if(Va(C.fh_1,I,!0))B=!0;else{var q=n2().ur(C),A=u1(b4(P2(u)?u:d1()));B=Va(q,A,!0)}if(B){b=C;break r}}b=null}m=b}else m=p;d=m}else if(u!=null&&typeof u=="number"){var j;r:{for(var x=t.j();x.k();){var M=x.l();if(M.eh_1===X1(u)){j=M;break r}}j=null}d=j}else d=null;var S=d,T;if(S==null)continue n;T=S;var D=T,R=new o4(c),F=D.eh_1;a.r2(R,F)}}function iE(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,l;n:{for(var u=t.j();u.k();){var s=u.l();if(s.oh_1===a&&s.ph_1===e&&s.qh_1===i){l=s;break n}}l=null}var f=l;if(f!=null)return f;var _=Z3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var d=c.l();if(!c.k()){h=d;break n}var g=d,k=J().tn(_[0],_[1],_[2],g);do{var p=c.l(),m=J().tn(_[0],_[1],_[2],p);f2(k,m)>0&&(d=p,k=m)}while(c.k());h=d}var b=h;return b??J().al_1}function lE(n,r,t,a,e,i){for(var l=d2(r.o(),512),u=Mn(r,l),s=y1(P1(u,10)),f=u.j();f.k();){var _=f.l(),h=_.length;s.f(h)}var c=new We(s),d=Ua(c).w1(),g;n:{var k=d.j();if(!k.k()){g=null;break n}var p=k.l();if(!k.k()){g=p;break n}var m=p.q1();do{var b=k.l(),y=b.q1();f2(m,y)<0&&(p=b,m=y)}while(k.k());g=p}for(var C=g,B=R1(V0(C).p1(),1,512),I=y0(),q=Mn(r,l).j();q.k();)for(var A=q.l(),j=0;j<C1(A);){var x=W2(A,j);j=j+1|0;var M=e.t1(new o4(x));if(M!=null){var S=I.t1(M),T=(S??0)+1|0;I.r2(M,T)}}var D=I.w1(),R;n:{var F=D.j();if(!F.k()){R=null;break n}var N=F.l();if(!F.k()){R=N;break n}var G=N.q1();do{var z=F.l(),X=z.q1();f2(G,X)<0&&(N=z,G=X)}while(F.k());R=N}for(var H=R,U=H==null?null:H.p1(),$=U??Cd(e.v1()),K=$??a4(i).eh_1,Q=0,Y=w(t,a),Z=new Int32Array(Y);Q<Y;){var r1=Q,n1=r1%t|0,t1=r1/t|0,L=r.n(d2(w(t1,l)/a|0,l-1|0)),a1=w(n1,B)/t|0,i1;if(a1<L.length){var l1=e.t1(new o4(A1(L,a1)));i1=l1??K}else i1=K;Z[r1]=i1,Q=Q+1|0}return Z}function Ul(n,r){this.a1d_1=n,this.b1d_1=r,this.c1d_1=0}v(Ul).d1d=function(){if(st(this),this.b1d_1>=this.a1d_1.length)throw J0(u1("end"));var n=A1(this.a1d_1,this.b1d_1);return n===123?aE(this):n===91?tE(this):n===34?yc(this):n===116?zl(this,"true",!0):n===102?zl(this,"false",!1):n===110?zl(this,"null",null):rE(this)};function vt(n){this.e1d_1=n}v(vt).ha=function(n,r){return this.e1d_1(n,r)},v(vt).compare=function(n,r){return this.ha(n,r)},v(vt).h2=function(){return this.e1d_1},v(vt).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(vt).hashCode=function(){return q1(this.h2())};function uE(n){return Z4().k1d(n)+" "+n2().ur(n)}function Ge(n){this.l1d_1=n}v(Ge).p2=function(){return this.l1d_1.j()},v(Ge).oq=function(n){return n},v(Ge).q2=function(n){return this.oq(n)};function sE(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function We(n){this.m1d_1=n}v(We).p2=function(){return this.m1d_1.j()},v(We).oq=function(n){return n},v(We).q2=function(n){return this.oq(n)};function or(){Xl=this,this.f1d_1=400,this.g1d_1=300,this.h1d_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.i1d_1=126,this.j1d_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}v(or).n1d=function(n){for(var r=E0().jn(E0().in(n),n),t=E0().hn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.f(i)}var l;if(a.m()){var u=E0().ln(n);l=u??E0().hn(n)}else l=a;for(var s=l,f=V(),_=s.j();_.k();){var h=_.l();n.ak_1.r(h.eh_1)||f.f(h)}var c;return f.m()?c=s:c=f,c},v(or).k1d=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+En(g6(r,16),6,48).toUpperCase()},v(or).o1d=function(n,r,t,a){return"Design: "+Gl(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+Ec(this,a)+"."},v(or).p1d=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+Gl(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+Ec(this,e)+".")},v(or).q1d=function(n,r,t,a){if(a.length!==w(r,t)){var e="Invalid grid";throw B1(u1(e))}for(var i=hu(a),l=new Ge(i),u=Ua(l).w1(),s=sE,f=new vt(s),_=q0(u,f),h=y1(P1(_,10)),c=_.j();c.k();){var d=c.l(),g=d.p1();h.f(g)}for(var k=h,p=y0(),m=0,b=k.j();b.k();){var y=b.l(),C=m;m=C+1|0;var B=G0(C),I=new o4(B<89?A1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",B):X2(p,eE(Z4(),y,p.u1())).a1_1);p.r2(y,I)}var q=S2();q.s6('{"name":').s6(Wl(this,nn(n,60))).s6(',"palette":{');for(var A=p.w1(),j=V(),x=A.j();x.k();){var M=x.l(),S=p.w1(),T;n:{for(var D=S.j();D.k();){var R=D.l();if(R.q1().equals(M.q1())){T=R;break n}}throw i2("Collection contains no element matching the predicate.")}T.p1()===M.p1()&&j.f(M)}for(var F=0,N=j.j();N.k();){var G=N.l(),z=F;F=z+1|0;var X=G0(z),H=G.p1(),U=G.q1().a1_1;X>0&&q.t6(44);var $=J().zk_1.t1(H),K=$??J().al_1;q.s6(Wl(Z4(),J2(U))).t6(58).s6(Wl(Z4(),Z4().k1d(K)))}q.s6('},"rows":[');var Q=0;if(Q<t)do{var Y=Q;Q=Q+1|0,Y>0&&q.t6(44),q.t6(34);var Z=0;if(Z<r)do{var r1=Z;Z=Z+1|0,q.t6(X2(p,a[w(Y,r)+r1|0]).a1_1)}while(Z<r);q.t6(34)}while(Q<t);return q.s6("]}").toString()},v(or).r1d=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var l="Invalid size";throw B1(u1(l))}if(!(e==null||e.length===w(r,t))){var u="Invalid grid";throw B1(u1(u))}var s;a.m()?s=J().wk_1:s=a;var f=s,_=this.s1d(n),h;if(_==null)throw new Ba("The AI didn't return a design. Try again or reword it.");h=_;var c=h,d=x0(),g;i==null?g=null:g=this.s1d(i);var k=g,p=k==null?null:k.t1("palette"),m=p!=null&&O(p,o0)?p:null;m==null||Bc(Z4(),m,f,d);var b=c.t1("palette"),y=b!=null&&O(b,o0)?b:null;y==null||Bc(Z4(),y,f,d);var C=c.t1("name"),B=C!=null&&typeof C=="string"?C:null,I;B==null?I=null:I=Gl(Z4(),B,60);var q=I,A=q??"",j=c.t1("rows"),x=j!=null&&O(j,t2)?j:null,M;if(x==null)M=null;else{for(var S=V(),T=x.j();T.k();){var D=T.l(),R=D!=null&&typeof D=="string"?D:null;R==null||S.f(R)}M=S}var F=M,N;if(F==null)N=null;else{for(var G=V(),z=F.j();z.k();){var X=z.l();C1(X)>0&&G.f(X)}N=G}var H=N,U=c.t1("patches"),$=U!=null&&O(U,t2)?U:null;if(!(H==null||H.m())){if(d.m())throw new Ba("The AI's design had no colors.");return new Dl(A,r,t,lE(this,H,r,t,d,f))}if(e!=null&&$!=null){var K=e.slice(),Q=0,Y=Mn($,400).j();n:for(;Y.k();){var Z=Y.l(),r1=Z!=null&&O(Z,o0)?Z:null,n1;if(r1==null)continue n;n1=r1;var t1=n1,L=(O(t1,o0)?t1:d1()).t1("x"),a1=L!=null&&typeof L=="number"?L:null,i1=a1==null?null:X1(a1),l1;if(i1==null)continue n;l1=i1;var h1=l1,f1=(O(t1,o0)?t1:d1()).t1("y"),p1=f1!=null&&typeof f1=="number"?f1:null,b1=p1==null?null:X1(p1),_1;if(b1==null)continue n;_1=b1;var m1=_1,v1=(O(t1,o0)?t1:d1()).t1("rows"),o1=v1!=null&&O(v1,t2)?v1:null,c1;if(o1==null)c1=null;else{for(var N1=V(),g1=o1.j();g1.k();){var x1=g1.l(),F1=x1!=null&&typeof x1=="string"?x1:null;F1==null||N1.f(F1)}c1=N1}var j1=c1,I1;if(j1==null)continue n;I1=j1;for(var k1=I1,w1=0,Q1=Mn(k1,t).j();Q1.k();){var M1=Q1.l(),G1=w1;w1=G1+1|0;var s0=G0(G1);r:{var r0=m1+s0|0;if(!(0<=r0&&r0<t))break r;for(var K1=0,i0=nn(M1,r),$1=0;$1<C1(i0);){var a0=W2(i0,$1);$1=$1+1|0;var Z1=K1;K1=Z1+1|0;var e0=h1+Z1|0,V1=d.t1(new o4(a0));0<=e0&&e0<r&&a0!==126&&V1!=null&&(K[w(r0,r)+e0|0]=V1,Q=Q+1|0)}}}}if(Q===0)throw new Ba("The AI didn't change anything. Try describing the change differently.");return new Dl(A,r,t,K)}throw new Ba("The AI's answer had no rows to build.")},v(or).s1d=function(n){if(n.length>6e5)return null;var r=le(n,123);if(r<0)return null;var t;try{var a=new Ul(n,r).d1d(),e=a!=null&&O(a,o0)?a:null;t=e}catch(s){var i;if(s instanceof Error){var l=s;i=ff(l)}else throw s;t=i}var u=t;return uf(u)?null:u};var Xl;function Z4(){return Xl==null&&new or,Xl}function Ca(n,r,t){this.t1d_1=n,this.u1d_1=r,this.v1d_1=t}v(Ca).toString=function(){return"Grid(cols="+this.t1d_1+", rows="+this.u1d_1+", side="+this.v1d_1+")"},v(Ca).hashCode=function(){var n=this.t1d_1;return n=w(n,31)+this.u1d_1|0,n=w(n,31)+this.v1d_1|0,n},v(Ca).equals=function(n){return this===n?!0:!(!(n instanceof Ca)||this.t1d_1!==n.t1d_1||this.u1d_1!==n.u1d_1||this.v1d_1!==n.v1d_1)};function Ue(n,r,t,a,e,i){a=a===o?h0():a,e=e===o?1:e,i=i===o?16:i,this.cm_1=n,this.dm_1=r,this.em_1=t,this.fm_1=a,this.gm_1=e,this.hm_1=i}v(Ue).mq=function(n,r){var t=B2(this.fm_1,w(r,this.gm_1)+n|0);return t??this.cm_1},v(Ue).im=function(n,r){return this.mq((n%r|0)/this.hm_1|0,(n/r|0)/this.hm_1|0)};function Vr(n){this.w1d_1=n}v(Vr).ha=function(n,r){return this.w1d_1(n,r)},v(Vr).compare=function(n,r){return this.ha(n,r)},v(Vr).h2=function(){return this.w1d_1},v(Vr).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Vr).hashCode=function(){return q1(this.h2())};function Xe(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[w(e,n)+a|0])!==!0:i=!1,i}function vE(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function fE(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=u0(i,l)}return e}}function ft(){Hl=this,this.wl_1=J1([11,1,86,85,2,69,6,36,7,5,3,88]),this.xl_1=J1([11,86,1,6,7,2]),this.yl_1=J1([86,1,2,3,5,6,7,9,36]),this.zl_1=Vn($2($2(this.wl_1,this.xl_1),this.yl_1)),this.am_1=256}v(ft).x1d=function(n){return n.equals(Hn())||n.ao()!=null},v(ft).n11=function(n){switch(n.y1_1){case 0:return this.wl_1;case 2:return this.xl_1;case 4:return this.yl_1;default:return h0()}},v(ft).y1d=function(n,r,t){if(!this.x1d(n))return null;var a=n.ao(),e=a??16,i=((r+e|0)-1|0)/e|0,l=Math.max(1,i),u=((t+e|0)-1|0)/e|0,s=Math.max(1,u);return new Ca(l,s,e)},v(ft).bm=function(n,r,t,a,e,i){if(!this.x1d(e))return null;var l=this.n11(e),u=a.jk_1.ol_1,s;if(u==null)s=null;else{var f;l.r(u)?f=u:f=null,s=f}var _=s,h=_??this.z1d(n,r,t,l,i),c=V0(this.y1d(e,r,t)),d=a.jk_1.ql_1,g=w(c.t1d_1,c.u1d_1),k=y1(g),p=0;if(p<g)do{var m=p;p=p+1|0;var b=d.o()===g&&l.r(d.n(m))?d.n(m):h;k.f(b)}while(p<g);var y=k,C=new Ue(h,null,0,y,c.t1d_1,c.v1d_1);if(!a.jk_1.pl_1)return C;for(var B={_v:0},I=0,q=n.length,A=Br(q);I<q;){var j=I,x;(i==null?null:i[j])!==!0?x=n[j]===C.im(j,r):x=!1;var M=x;M&&(B._v=B._v+1|0),A[j]=M,I=I+1|0}var S=A;return new Ue(h,B._v>0?S:null,B._v,y,c.t1d_1,c.v1d_1)},v(ft).z1d=function(n,r,t,a,e){if(a.m())return J().al_1.eh_1;var i=y0(),l=0,u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!Xe(r,t,e,_,s))continue n;var h=!Xe(r,t,e,_-1|0,s)||!Xe(r,t,e,_+1|0,s)||!Xe(r,t,e,_,s-1|0)||!Xe(r,t,e,_,s+1|0);if(!h)continue n;l=l+1|0;var c=n[w(s,r)+_|0],d=i.t1(c),g=(d??0)+1|0;i.r2(c,g)}while(f<r)}while(u<t);if(l===0)return a4(a);var k=i.w1(),p=vE,m=new Vr(p),b=fE(m),y=new Vr(b),C=V0(g7(k,y)).p1();if(a.r(C))return C;var B;n:{var I=a.j();if(!I.k()){B=null;break n}var q=I.l();if(!I.k()){B=q;break n}var A=q,j=i.t1(A),x=j??0;do{var M=I.l(),S=i.t1(M),T=S??0;f2(x,T)<0&&(q=M,x=T)}while(I.k());B=q}var D=V0(B),R=i.t1(D);if(w(R??0,4)>=l)return D;var F=J().zk_1.t1(C),N;if(F==null)return a4(a);N=F;var G=N,z;n:{var X=a.j();if(!X.k()){z=null;break n}var H=X.l();if(!X.k()){z=H;break n}var U=H,$=J().zk_1.t1(U),K;$==null?K=null:K=J().un(G,$);var Q=K,Y=Q??34028235e31;do{var Z=X.l(),r1=J().zk_1.t1(Z),n1;r1==null?n1=null:n1=J().un(G,r1);var t1=n1,L=t1??34028235e31;f2(Y,L)>0&&(H=Z,Y=L)}while(X.k());z=H}return V0(z)};var Hl;function _r(){return Hl==null&&new ft,Hl}var Cc;function n6(){if(Cc)return W;Cc=!0,Ic=new ot("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),qc=new ot("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),jc=new ot("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),Ac=new ot("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),xc=new ot("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),Mc=new ot("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var Ic,qc,jc,Ac,xc,Mc;function oE(){return n6(),[cE(),dE(),Lc(),wE(),gE(),kE()]}function _E(){return n6(),Kl==null&&(Kl=m4(oE())),Kl}var Kl;function ot(n,r,t,a,e,i){W1.call(this,n,r),this.c1e_1=t,this.d1e_1=a,this.e1e_1=e,this.f1e_1=i}function _t(){}v(_t).g1e=function(n,r){for(var t=S2(),a=0,e=n.length;a<e;){var i=A1(n,a);a=a+1|0;var l=O2(i),u=l<32||(127<=l?l<=159:!1)||l===8232||l===8233||(8234<=l?l<=8238:!1)||(8294<=l?l<=8297:!1)||l===65279||hp(i);t.t6(u?32:i)}var s=t.toString(),f=u1(b4(P2(s)?s:d1())),_=an("\\s+").h9(f," "),h=nn(_,60),c=u1(b4(P2(h)?h:d1())),d;return C1(c)===0?d=r:d=c,d},v(_t).m18=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.g1e(n,r):t.g1e.call(this,n,r)},v(_t).h1e=function(n){var r=this.m18(n).toLowerCase(),t=an("[^a-z0-9]+").h9(r,"_"),a=T9(nn(T9(t,_4([95])),32),_4([95])),e;return C1(a)===0?e="studcraft_mosaic":e=a,e},v(_t).i1e=function(n,r,t){return this.h1e(n)+"_"+r.mi_1+"x"+r.ni_1+"_"+t.d1e_1+"."+t.e1e_1},v(_t).j1e=function(n){for(var r=this.m18(n),t=y1(C1(r)),a=0;a<C1(r);){var e=W2(r,a);a=a+1|0;var i,l=O2(e);32<=l&&l<=126?i=e:i=63;var u=new o4(i);t.f(u)}return"StudCraft mosaic: "+Z0(t,"")};var b3;function Lq(){return b3}function Pc(n,r){return r.li_1.xj_1.equals(I2())}function i7(n,r,t){return w(t-r.mi_1|0,10)}function l7(n,r,t){return w(r.ni_1-t|0,10)}function K0(n,r,t){r.s6(t).s6(`\r
`)}function He(n,r,t,a){K0(n,r,"0 FILE "+t),K0(n,r,"0 "+b3.j1e(a)),K0(n,r,"0 Name: "+t),K0(n,r,"0 Author: StudCraft")}function Sc(n,r,t){for(var a=t.qi_1.j();a.k();){var e=a.l();K0(t0,r,t0.k1e(t,e))}for(var i=t.ri_1.j();i.k();){var l=i.l();K0(t0,r,t0.l1e(t,l))}}function ht(n){this.m1e_1=n}v(ht).ha=function(n,r){return this.m1e_1(n,r)},v(ht).compare=function(n,r){return this.ha(n,r)},v(ht).h2=function(){return this.m1e_1},v(ht).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ht).hashCode=function(){return q1(this.h2())};function Rc(n){var r=w(X1(n)/16|0,16);return r+R1(X1(n-r+.5),3,13)|0}function hE(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function y3(){this.j16_1="1 0 0 0 1 0 0 0 1",this.k16_1="0 0 1 0 1 0 -1 0 0",this.l16_1=8,this.m16_1=26,this.n16_1=24}v(y3).o16=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.jj_1+".dat"}},v(y3).n1e=function(n,r){var t=n2().x17(r.ho_1.eh_1),a=i7(this,n,w(2,r.io_1)+r.ko_1|0),e=E0().o1e(r.go_1,n.li_1);if(Pc(this,n))return"1 "+t+" "+a+" "+w(-((n.ni_1-1|0)-r.jo_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=l7(this,n,w(2,r.jo_1)+r.lo_1|0),l=r.lo_1>r.ko_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+l+" "+e},v(y3).k1e=function(n,r){var t;switch(r.go_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=i7(this,n,w(2,r.io_1+t|0)),e=l7(this,n,w(2,r.jo_1+t|0));return"1 "+n2().x17(r.ho_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.o16(r.go_1)},v(y3).l1e=function(n,r){var t=n2().x17(11),a;return r.ju_1?a="1 "+t+" "+i7(this,n,w(2,Rc(r.hu_1)))+" 26 "+l7(this,n,w(2,X1(r.iu_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+i7(this,n,w(2,X1(r.hu_1)))+" 26 "+l7(this,n,w(2,Rc(r.iu_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},v(y3).p1e=function(n,r,t){var a=S2();He(t0,a,t,n),r.qi_1.m()||(Sc(t0,a,r),K0(t0,a,"0 STEP"));var e;if(Pc(t0,r)){for(var i=r.cj_1,l=V(),u=i.j();u.k();){var s=u.l();s.ap_1===0&&l.f(s)}e=l}else e=h0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();K0(t0,a,z1().h1c(r,h))}K0(t0,a,"0 STEP")}var c=Ss(r.pi_1.o()),d=r.ti_1.j();n:for(;d.k();){var g=d.l();if(g.aq_1)continue n;for(var k=g.bq_1,p=V(),m=k.j();m.k();){var b=m.l();b.mo_1>=1&&c.f(b.fo_1)&&p.f(b)}var y=p;if(y.m())continue n;for(var C=y.j();C.k();){var B=C.l();K0(t0,a,t0.n1e(r,B))}K0(t0,a,"0 STEP")}for(var I=r.pi_1,q=V(),A=I.j();A.k();){var j=A.l();c.f(j.fo_1)&&q.f(j)}var x=q;if(!x.m()){for(var M=x.j();M.k();){var S=M.l();K0(t0,a,t0.n1e(r,S))}K0(t0,a,"0 STEP")}for(var T=Id(r.cj_1,Vn(f)),D=x0(),R=T.j();R.k();){var F=R.l(),N=F.ap_1,G=D.t1(N),z;if(G==null){var X=V();D.r2(N,X),z=X}else z=G;var H=z;H.f(F)}for(var U=D.w1(),$=hE,K=new ht($),Q=q0(U,K).j();Q.k();){for(var Y=Q.l().q1(),Z=Y.j();Z.k();){var r1=Z.l();K0(t0,a,z1().h1c(r,r1))}K0(t0,a,"0 STEP")}return K0(t0,a,"0 NOFILE"),a.toString()},v(y3).q1e=function(n,r,t,a){return t=t===o?b3.h1e(n)+".ldr":t,a===o?this.p1e(n,r,t):a.p1e.call(this,n,r,t)},v(y3).r1e=function(n,r){var t=S2(),a=b3.h1e(n)+".mpd";He(t0,t,a,n),r.qi_1.m()||(K0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),K0(t0,t,"0 STEP")),K0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),K0(t0,t,"0 STEP"),r.cj_1.m()||(K0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),K0(t0,t,"0 STEP")),K0(t0,t,"0 NOFILE"),r.qi_1.m()||(He(t0,t,"backing_frame.ldr",n+" backing"),Sc(t0,t,r),K0(t0,t,"0 NOFILE")),He(t0,t,"mosaic_surface.ldr",n+" surface");for(var e=r.pi_1.j();e.k();){var i=e.l();K0(t0,t,t0.n1e(r,i))}if(K0(t0,t,"0 NOFILE"),!r.cj_1.m()){He(t0,t,"mosaic_frame.ldr",n+" frame");for(var l=r.cj_1.j();l.k();){var u=l.l();K0(t0,t,z1().h1c(r,u))}K0(t0,t,"0 NOFILE")}return t.toString()},v(y3).s1e=function(n){return((n.pi_1.o()+n.qi_1.o()|0)+n.ri_1.o()|0)+n.cj_1.o()|0};var t0;function Tq(){return t0}function $l(){}v($l).l18=function(n,r){var t=new Int8Array([-17,-69,-65]),a=zt(t0.p1e(n,r,b3.h1e(n)+".io")),e=rs([t,a]),i='{"version":"2.26.10_1","total_parts":'+t0.s1e(r)+',"parts_db_version":200}';return F5.dw(J1([E("model.ldr",e),E("thumbnail.png",j2().v1c(j2().y18(r,512))),E("errorPartList.err",zt("[]")),E(".info",zt(i))]))};var Jl;function Fq(){return Jl}function u7(){}v(u7).i1e=function(n,r,t){return b3.i1e(n,r,t)},v(u7).t1e=function(n,r,t){var a;switch(t.y1_1){case 0:a=j2().v1c(j2().s1c(r));break;case 1:a=j2().v1c(j2().u1c(r));break;case 2:a=y4().l18(n,r);break;case 3:a=Jl.l18(n,r);break;case 4:a=zt(t0.q1e(n,r));break;case 5:a=zt(t0.r1e(n,r));break;default:Rn();break}return a};var Ke;function Oq(){return Ke}function cE(){return n6(),Ic}function dE(){return n6(),qc}function Lc(){return n6(),jc}function wE(){return n6(),Ac}function gE(){return n6(),xc}function kE(){return n6(),Mc}function $e(n,r,t,a,e,i,l,u){this.d19_1=n,this.e19_1=r,this.f19_1=t,this.g19_1=a,this.h19_1=e,this.i19_1=i,this.j19_1=l,this.k19_1=u}function Tc(){Yl=this,this.u1e_1=an("pr\\d|pat\\d")}var Yl;function Fc(){return Yl==null&&new Tc,Yl}function Je(n,r,t,a,e,i){Fc(),this.v1e_1=n,this.w1e_1=r,this.x1e_1=t,this.y1e_1=a,this.z1e_1=e,this.a1f_1=i}v(Je).b1f=function(){return Fc().u1e_1.e9(this.v1e_1)||H0(this.y1e_1," Print",!0)||H0(this.y1e_1,"Pattern",!0)},v(Je).c1f=function(){return L4().k1f(this.y1e_1)};function Ia(n,r){var t=_9(_9(_9(r,9,32),10,32),13,32),a=u1(b4(P2(t)?t:d1()));return nn(a,200)}function pE(n,r){var t=g6(r&16777215,16).toUpperCase();return En(t,6,48)}function Zl(){Ql=this,this.l1f_1="StudCraft Rebrickable catalog 1",this.m1f_1=2e4,this.n1f_1=2e3,this.o1f_1=an("[A-Za-z0-9.\\-]{1,40}")}v(Zl).p1f=function(n){var r;if(n==null||C1(n)===0?r=!0:r=!s3(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",l=Ld(F9(n),1).j();n:for(;l.k();){var u=l.l();if(C1(u)===0)continue n;var s=zn(u,_4([9]));switch(s.n(0)){case"S":if(s.o()!==3)return null;e=s.n(1),i=s.n(2);break;case"C":if(s.o()!==9||t.o()>=2e3)return null;var f=Y0(s.n(1)),_;if(f==null)return null;_=f;var h=_,c=Y0(s.n(2)),d;if(c==null)d=null;else{var g;1<=c&&c<=99999?g=c:g=null,d=g}var k=d,p;if(k==null)return null;p=k;var m=p,b,y=s.n(3);if(C1(y)===0)b=null;else{var C=Y0(s.n(3)),B;if(C==null)return null;B=C,b=B}var I=b,q=s.n(4),A;q.length===6?A=q:A=null;var j=A,x=j==null?null:Zi(j,16),M;if(x==null)return null;M=x;var S=M,T=s.n(5)==="1",D=Y0(s.n(6)),R;if(D==null)return null;R=D;var F=new $e(h,m,I,S,T,R,s.n(7),s.n(8));t.f(F);break;case"P":if(s.o()!==7||a.o()>=2e4||!this.o1f_1.d9(s.n(1))||!this.o1f_1.d9(s.n(2))||!this.o1f_1.d9(s.n(3)))return null;var N,G=s.n(6);if(C1(G)===0)N=new Int32Array(0);else{for(var z=zn(s.n(6),_4([44])),X=y1(P1(z,10)),H=z.j();H.k();){var U=H.l(),$=Y0(U),K;if($==null)return null;K=$;var Q=K;X.f(Q)}N=Ta(X)}var Y=N,Z=new Je(s.n(1),s.n(2),s.n(3),s.n(5),s.n(4),Y);a.f(Z);break;default:return null}}return a.m()?null:new hr(t,a,e,i)};var Ql;function E3(){return Ql==null&&new Zl,Ql}function mE(n){return n.b1f()}function bE(n){return-n.a1f_1.length|0}function yE(n){return n.y1e_1}function EE(n){return n.v1e_1}function BE(n){return function(){for(var r=n.r1f_1,t=V(),a=r.j();a.k();){var e=a.l();e.c1f()&&t.f(e)}var i=t,l=mE,u=bE,s=yE;return q0(i,v3([l,u,s,EE]))}}function CE(){return za(function(n){return n.y1f()},1,0,1)}function hr(n,r,t,a){E3(),this.q1f_1=n,this.r1f_1=r,this.s1f_1=t,this.t1f_1=a;for(var e=this,i=this.r1f_1,l=m0(P1(i,10),16),u=pn(l),s=i.j();s.k();){var f=s.l(),_=f.v1e_1;u.r2(_,f)}e.u1f_1=u;for(var h=this,c=y0(),d=this.r1f_1.j();d.k();){var g=d.l(),k=g.w1e_1;if(!(O(c,o0)?c:d1()).r1(k)){var p=g.w1e_1;c.r2(p,g)}}h.v1f_1=c;for(var m=this,b=this.q1f_1,y=m0(P1(b,10),16),C=pn(y),B=b.j();B.k();){var I=B.l(),q=I.e19_1;C.r2(q,I)}m.w1f_1=C;var A=this;A.x1f_1=Ei(BE(this))}v(hr).z1f=function(n){var r=this.u1f_1.t1(n);return r??this.v1f_1.t1(n)},v(hr).c19=function(n){return this.w1f_1.t1(n)},v(hr).y1f=function(){var n=this.x1f_1,r=Ja;return si("studChoices",1,r,CE(),null),n.q1()},v(hr).a1g=function(){return this.q1f_1.m()&&this.s1f_1==="BrickCraft"},v(hr).b1g=function(){var n;if(this.a1g()){var r=this.r1f_1,t;n:{var a;if(O(r,O1)?a=r.m():a=!1,a){t=0;break n}for(var e=0,i=r.j();i.k();){var l=i.l();l.c1f()&&(e=e+1|0,j4(e))}t=e}n=""+t+" 1x1 elements built in, with the colors each is made in (Rebrickable data, "+this.t1f_1+")"}else{var u=this.r1f_1,s;n:{var f;if(O(u,O1)?f=u.m():f=!1,f){s=0;break n}for(var _=0,h=u.j();h.k();){var c=h.l();c.c1f()&&(_=_+1|0,j4(_))}s=_}n=""+s+" 1x1 elements, "+this.q1f_1.o()+" colors, from "+this.s1f_1+" ("+this.t1f_1+")"}return n},v(hr).sx=function(){var n=S2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6(Ia(E3(),this.s1f_1)).t6(9).s6(Ia(E3(),this.t1f_1)).t6(10);for(var r=this.q1f_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.d19_1).t6(9).q8(t.e19_1).t6(9),e=t.f19_1;a.r6(e??"").t6(9).s6(pE(E3(),t.g19_1)).t6(9).q8(t.h19_1?1:0).t6(9).q8(t.i19_1).t6(9).s6(Ia(E3(),t.j19_1)).t6(9).s6(Ia(E3(),t.k19_1)).t6(10)}for(var i=this.r1f_1.j();i.k();){var l=i.l();n.s6("P	").s6(l.v1e_1).t6(9).s6(l.w1e_1).t6(9).s6(l.x1e_1).t6(9).s6(Ia(E3(),l.z1e_1)).t6(9).s6(Ia(E3(),l.y1e_1)).t6(9).s6(cu(l.a1f_1,",")).t6(10)}return n.toString()};function Oc(n,r){var t=R9(R9(r,47),92).toLowerCase();return Qv(t,".gz")}function IE(n,r){var t=u1(b4(P2(r)?r:d1())),a=Qv(L9(t,"["),"]"),e=La(gp(a,['", "','","'])),i=e??"",l=u1(b4(P2(i)?i:d1())),u=T9(l,_4([34]));return nn(u,80)}function Nc(n,r,t,a){this.c1g_1=n,this.d1g_1=r,this.e1g_1=t,this.f1g_1=a}function Dc(n,r){this.g1g_1=n,this.h1g_1=r}function Vl(){nu=this,this.d1f_1=E9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.e1f_1=an("[A-Za-z0-9.\\-]{1,40}"),this.f1f_1=an("(\\d+) x (\\d+)"),this.g1f_1=J1(["Duplo","Sticker","Non-LEGO"]),this.h1f_1=E9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.i1f_1=te([E("6141","4073"),E("3070b","3070")]),this.j1f_1=te([E("98138","Tile Round 1 x 1"),E("6141","Plate Round 1 x 1"),E("3024","Plate 1 x 1"),E("3070b","Tile 1 x 1 with Groove"),E("3023","Plate 1 x 2"),E("3022","Plate 2 x 2"),E("3710","Plate 1 x 4"),E("3020","Plate 2 x 4"),E("3005","Brick 1 x 1"),E("3004","Brick 1 x 2"),E("3622","Brick 1 x 3"),E("3010","Brick 1 x 4")])}v(Vl).k1f=function(n){var r=this.f1f_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var nu;function L4(){return nu==null&&new Vl,nu}function ct(n){this.i1g_1=n}v(ct).ha=function(n,r){return this.i1g_1(n,r)},v(ct).compare=function(n,r){return this.ha(n,r)},v(ct).h2=function(){return this.i1g_1},v(ct).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ct).hashCode=function(){return q1(this.h2())};function R2(n,r){return n.n1(r)}function qa(n,r){for(;n.k();){var t=n.l();n8(t)||r(s7.j1g(t))}}function qE(n,r,t){return function(a){var e=B2(a,n),i;e==null?i=null:i=u1(b4(P2(e)?e:d1()));var l=i,u=l??"",s=B2(a,r),f;s==null?f=null:f=u1(b4(P2(s)?s:d1()));var _=f,h=_==null?null:Y0(_),c;if(h==null)return W;c=h;var d=c,g;if(L4().e1f_1.d9(u)){var k=t.t1g_1,p=k.t1(u),m;if(p==null){var b=jr();k.r2(u,b),m=b}else m=p;m.f(d),g=W}return W}}function jE(n,r,t,a,e,i){return function(l){var u=B2(l,n),s=u==null?null:Y0(u),f;if(s==null)return W;f=s;var _=f,h=B2(l,r),c;h==null?c=null:c=u1(b4(P2(h)?h:d1()));var d=c,g;if(d==null)g=null;else{var k;d.length===6?k=d:k=null,g=k}var p=g,m=p==null?null:Zi(p,16),b;if(m==null)return W;b=m;var y=b,C=t.k1g_1,B=B2(l,a),I=(B==null?null:Va(B,"true",!0))===!0,q=B2(l,e),A=q==null?null:Y0(q),j=A??0,x=B2(l,i),M=x??"",S=new Nc(y,I,j,nn(M,80));return C.r2(_,S),W}}function AE(n,r,t,a,e,i){return function(l){var u;if(n>=0&&!Va(B2(l,n),"true",!0))return W;var s=B2(l,r),f=s==null?null:Y0(s),_;if(f==null)return W;_=f;var h=_,c=B2(l,t),d=c==null?null:Y0(c),g;if(d==null)return W;g=d;var k=g,p=B2(l,a),m;if(p==="BL"){var b,y=e.l1g_1;if(!(O(y,o0)?y:d1()).r1(h)){e.l1g_1.r2(h,k);var C=e.m1g_1,B=L4(),I=B2(l,i),q=I??"",A=IE(B,q);C.r2(h,A),b=W}m=b}else if(p==="LD"){var j,x=e.n1g_1;(O(x,o0)?x:d1()).r1(h)||(e.n1g_1.r2(h,k),j=W),m=j}return W}}function xE(n,r,t,a){return function(e){var i=B2(e,n),l=i??"",u=B2(e,r),s=u??"",f;if(L4().e1f_1.d9(l)&&(L4().k1f(s)||L4().h1f_1.r(l))){var _=t.o1g_1,h=new Dc(nn(s,160),"");_.r2(l,h);var c=B2(e,a);c==null||t.p1g_1.r2(l,c),f=W}return W}}function ME(n,r,t){return function(a){var e=n.q1g_1,i=B2(a,r),l=i??"",u=B2(a,t),s=u??"";return e.r2(l,s),W}}function PE(n,r,t,a,e){return function(i){var l;if(n>=0&&!Va(B2(i,n),"true",!0))return W;var u=B2(i,r),s=u??"",f=B2(i,t),_=f??"",h;if(!L4().e1f_1.d9(_))return W;var c=B2(i,a),d;if(c==="BL"){var g,k=e.r1g_1;(O(k,o0)?k:d1()).r1(s)||(e.r1g_1.r2(s,_),g=W),d=g}else if(c==="LD"){var p,m=e.s1g_1;(O(m,o0)?m:d1()).r1(s)||(e.s1g_1.r2(s,_),p=W),d=p}return W}}function SE(n,r){var t=n.d19_1,a=r.d19_1;return u0(t,a)}function dt(){L4(),this.k1g_1=y0(),this.l1g_1=y0(),this.m1g_1=y0(),this.n1g_1=y0(),this.o1g_1=y0(),this.p1g_1=y0(),this.q1g_1=y0(),this.r1g_1=y0(),this.s1g_1=y0(),this.t1g_1=y0(),this.u1g_1=xr()}v(dt).v1g=function(n){return L4().d1f_1.r(Oc(L4(),n))},v(dt).w1g=function(n,r){var t=Oc(L4(),n),a=F9(r).j();if(!a.k())return!1;var e=s7.j1g(L9(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=R2(e,"part_num"),l=R2(e,"color_id");if(i<0||l<0)return!1;qa(a,qE(i,l,this));break;case"colors.csv":var u=R2(e,"id"),s=R2(e,"name"),f=R2(e,"rgb"),_=R2(e,"is_trans"),h=R2(e,"y2");if(u<0||s<0||f<0)return!1;qa(a,jE(u,f,this,_,h,s));break;case"color_mappings.csv":var c=R2(e,"id"),d=R2(e,"ext_system"),g=R2(e,"ext_id"),k=R2(e,"ext_descr"),p=R2(e,"is_export_id");if(c<0||d<0||g<0)return!1;qa(a,AE(p,c,g,d,this,k));break;case"parts.csv":var m=R2(e,"part_num"),b=R2(e,"name"),y=R2(e,"part_cat_id");if(m<0||b<0)return!1;qa(a,xE(m,b,this,y));break;case"part_categories.csv":var C=R2(e,"id"),B=R2(e,"name");if(C<0||B<0)return!1;qa(a,ME(this,C,B));break;case"part_mappings.csv":var I=R2(e,"part_num"),q=R2(e,"ext_system"),A=R2(e,"ext_id"),j=R2(e,"is_export_id");if(I<0||q<0||A<0)return!1;qa(a,PE(j,I,A,q,this));break;default:return!1}return this.u1g_1.f(t),!0},v(dt).x1g=function(n,r){if(this.t1g_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw B1(u1(t))}for(var a=x0(),e=K2().y1g().j();e.k();){var i=e.l(),l=i.d19_1;a.r2(l,i)}var u=this.l1g_1.w1().j();n:for(;u.k();){var s=u.l(),f=s.p1(),_=s.q1(),h=this.k1g_1.t1(f),c=a.t1(f),d=h==null?null:h.c1g_1,g;d==null?g=c==null?null:c.g19_1:g=d;var k=g,p;if(k==null)continue n;p=k;var m=p,b=this.n1g_1.t1(f),y;b==null?y=c==null?null:c.f19_1:y=b;var C=y,B=h==null?null:h.d1g_1,I;B==null?I=c==null?null:c.h19_1:I=B;var q=I,A=q??!1,j=h==null?null:h.e1g_1,x;j==null?x=c==null?null:c.i19_1:x=j;var M=x,S=M??0,T=h==null?null:h.f1g_1,D;T==null?D=c==null?null:c.j19_1:D=T;var R=D,F=R??"Color "+f,N=this.m1g_1.t1(f),G;if(N==null)G=null;else{var z;C1(N)>0?z=N:z=null,G=z}var X=G,H;X==null?H=c==null?null:c.k19_1:H=X;var U=H,$;U==null?$=h==null?null:h.f1g_1:$=U;var K=$,Q=new $e(f,_,C,m,A,S,F,K??"");a.r2(f,Q)}var Y=this.k1g_1.w1().j();n:for(;Y.k();){var Z=Y.l(),r1=Z.p1(),n1=Z.q1(),t1=a.t1(r1),L;if(t1==null)continue n;L=t1;var a1=L,i1=this.n1g_1.t1(r1),l1=new $e(r1,a1.e19_1,i1??a1.f19_1,n1.c1g_1,n1.d1g_1,n1.e1g_1,n1.f1g_1,a1.k19_1);a.r2(r1,l1)}for(var h1=x0(),f1=a.v1().j();f1.k();){var p1=f1.l(),b1;if(p1.d19_1>=0&&p1.e19_1>0){var _1=p1.e19_1;b1=!(O(h1,o0)?h1:d1()).r1(_1)}else b1=!1;if(b1){var m1=p1.e19_1;h1.r2(m1,p1)}}for(var v1=h1.v1(),o1=m0(P1(v1,10),16),c1=pn(o1),N1=v1.j();N1.k();){var g1=N1.l(),x1=E(g1.d19_1,g1.e19_1);c1.r2(x1.zb_1,x1.ac_1)}var F1=c1,j1=this.o1g_1.m()?r3(L4().h1f_1):r3(this.o1g_1.u1()),I1=V(),k1=n3(j1).j();n:for(;k1.k();){var w1=k1.l(),Q1=this.o1g_1.t1(w1),M1=this.q1g_1,G1=this.p1g_1.t1(w1),s0=(O(M1,o0)?M1:d1()).t1(G1),r0=s0??"",K1=L4().g1f_1,i0;r:{var $1;if(O(K1,O1)?$1=K1.m():$1=!1,$1){i0=!1;break r}for(var a0=K1.j();a0.k();){var Z1=a0.l();if(H0(r0,Z1,!0)){i0=!0;break r}}i0=!1}if(i0)continue n;var e0=this.t1g_1.t1(w1),V1;if(e0==null)V1=null;else{for(var w0=V(),c0=e0.j();c0.k();){var g0=c0.l(),B0=F1.t1(g0);B0==null||w0.f(B0)}V1=w0}var l0=V1,R0=l0==null?null:l6(l0),k0=R0==null?null:n3(R0),v0=k0==null?null:Ta(k0),f0;if(v0==null)continue n;f0=v0;var b0=f0;if(b0.length===0)continue n;var p0=Q1==null?null:Q1.g1g_1,c2=p0??L4().j1f_1.t1(w1),$0=c2??"Rebrickable part "+w1,d0=this.r1g_1.t1(w1),L0=d0??L4().i1f_1.t1(w1),A0=L0??w1,D0=this.s1g_1.t1(w1),U0=new Je(w1,A0,D0??w1,$0,r0,b0);if(I1.f(U0),I1.o()>=2e4)break n}if(I1.m()){var N0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw B1(u1(N0))}var P0=h1.v1(),m2=SE,b2=new ct(m2),A2=q0(P0,b2);return new hr(A2,I1,nn(R9(n,47),120),r)};function ru(){}v(ru).j1g=function(n){if(!o3(n,34))return zn(n,_4([44]));for(var r=V(),t=S2(),a=!1,e=0;e<n.length;){var i=A1(n,e);if(a&&i===34&&(e+1|0)<n.length&&A1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var l=t.toString();r.f(l),t.r8()}else t.t6(i);e=e+1|0}var u=t.toString();return r.f(u),r};var s7;function Nq(){return s7}function cr(n,r,t,a){this.nr_1=n,this.or_1=r,this.pr_1=t,this.qr_1=a}v(cr).z1g=function(){return H0(this.qr_1,"Round",!0)},v(cr).a1h=function(){return!s3(this.qr_1,"Tile",!0)&&!H0(this.qr_1,"Tile ",!0)},v(cr).toString=function(){return"StudPart(rb="+this.nr_1+", bl="+this.or_1+", ld="+this.pr_1+", name="+this.qr_1+")"},v(cr).hashCode=function(){var n=w2(this.nr_1);return n=w(n,31)+w2(this.or_1)|0,n=w(n,31)+w2(this.pr_1)|0,n=w(n,31)+w2(this.qr_1)|0,n},v(cr).equals=function(n){return this===n?!0:!(!(n instanceof cr)||this.nr_1!==n.nr_1||this.or_1!==n.or_1||this.pr_1!==n.pr_1||this.qr_1!==n.qr_1)};function zc(n){var r=n.kr_1,t=Ja;return si("bundledByBl",1,t,OE(),null),r.q1()}function RE(){var n=F9(`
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
`);return Td(Fd(n,LE))}function LE(n){var r=zn(n,_4([124]));if(r.o()!==8)return null;var t=Y0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=Y0(r.n(1)),l;if(i==null)return null;l=i;var u=l;if(e<0||u<=0)return null;var s=Y0(r.n(2)),f=qi(r.n(3),16),_=r.n(4)==="1",h=Y0(r.n(5)),c=h??0,d=r.n(6),g=r.n(7),k;C1(g)===0?k=r.n(6):k=g;var p=k;return new $e(e,u,s,f,_,c,d,p)}function TE(){return za(function(n){return n.y1g()},1,0,2)}function FE(){for(var n=K2().y1g(),r=m0(P1(n,10),16),t=pn(r),a=n.j();a.k();){var e=a.l(),i=e.e19_1;t.r2(i,e)}return t}function OE(){return za(function(n){return zc(n)},1,0,3)}function B3(){tu=this,this.hr_1=null,this.ir_1=null;var n=this;n.jr_1=Ei(RE);var r=this;r.kr_1=Ei(FE)}v(B3).b1h=function(n){var r=this.hr_1,t;if(r==null)t=null;else{var a;r!==K2().ir_1?a=r:a=null,t=a}var e=t;this.ir_1=E3().p1f(n),this.c1h(e)},v(B3).y1g=function(){var n=this.jr_1,r=Ja;return si("bundledColors",1,r,TE(),null),n.q1()},v(B3).c1h=function(n){var r=this;r.hr_1=n??this.ir_1,J().rt()},v(B3).c19=function(n){var r=this.hr_1,t=r==null?null:r.c19(n);return t??zc(this).t1(n)},v(B3).d1h=function(){var n=this.hr_1,r;if(n==null)return this.y1g();r=n;for(var t=r,a=t.q1f_1,e=jr(),i=a.j();i.k();){var l=i.l(),u=l.e19_1;e.f(u)}for(var s=e,f=this.y1g(),_=V(),h=f.j();h.k();){var c=h.l();s.r(c.e19_1)||_.f(c)}return $2(t.q1f_1,_)},v(B3).qt=function(n){for(var r=this.d1h(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.e19_1)||t.f(e)}for(var i=y1(P1(t,10)),l=t.j();l.k();){var u=l.l(),s=u.i19_1>=2025,f=new S1(u.e19_1,u.j19_1,uw(new e1(-16777216,0),C0(u.g19_1)),s?X0():h2(),s?1.8:4,!1,!1,!1,!1,!1);i.f(f)}return i},v(B3).lr=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return s3(n.x1_1,"FRAME_")?n.jj_1:null}},v(B3).tt=function(n){var r=this.hr_1,t;if(r==null)return null;t=r;var a=t,e=this.lr(n),i;if(e==null)return null;i=e;var l=i,u=a.z1f(l),s=u==null?null:u.a1f_1;return s==null?null:du(s)};var tu;function K2(){return tu==null&&new B3,tu}function NE(n){return n.hh_1.y1_1}function DE(n){return n.fh_1}function Q4(){au=this,this.gn_1=E9([nr(),I5()])}v(Q4).mr=function(n){var r=n.jk_1.rl_1,t;if(r==null)return null;t=r;var a=t;if(!this.gn_1.r(n.xj_1))return null;var e=K2().hr_1,i=e==null?null:e.z1f(a);return i!=null?new cr(i.v1e_1,i.w1e_1,i.x1e_1,i.y1e_1):new cr(a,a,a,"Rebrickable part "+a)},v(Q4).in=function(n){return this.mr(n)!=null?P4():n.xj_1.fs_1},v(Q4).jn=function(n,r){var t;if(n.equals(P4())){var a=this.mr(r),e;if(a==null)e=null;else{var i=K2().hr_1,l=i==null?null:i.z1f(a.nr_1),u=l==null?null:l.a1f_1;e=u==null?null:du(u)}t=e}else t=K2().tt(n);return t},v(Q4).eo=function(n,r,t){var a;if(n.equals(P4())){var e=this.jn(n,t),i=e==null?null:e.r(r);a=i??!0}else a=J().kn(n,r);return a},v(Q4).ln=function(n){var r=this.jn(this.in(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var l=i.l(),u=J().zk_1.t1(l);u==null||e.f(u)}var s=e,f=NE;return q0(s,v3([f,DE]))},v(Q4).hn=function(n){if(n.zj_1.equals(__())){var r=this.ln(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??J().ut(ta())}return J().ut(n.zj_1)},v(Q4).jp=function(n,r){var t;if(n.equals(P4())){var a=this.mr(r),e=a==null?null:a.or_1;t=e??"3024"}else t=n.jj_1;return t},v(Q4).o1e=function(n,r){var t;if(n.equals(P4())){var a=this.mr(r),e=a==null?null:a.pr_1;t=(e??"3024")+".dat"}else t=t0.o16(n);return t},v(Q4).ip=function(n,r){var t;if(n.equals(P4())){var a=this.mr(r),e=a==null?null:a.qr_1;t=e??n.kj_1}else t=n.kj_1;return t},v(Q4).ps=function(n,r){var t;if(n.equals(P4())){var a=this.mr(r),e=a==null?null:a.qr_1,i=e==null?null:nn(e,28);t=i??n.lj_1}else t=n.lj_1;return t},v(Q4).x11=function(n,r){var t;if(n.equals(P4())){var a=this.mr(r);t=(a==null?null:a.z1g())===!0}else t=n.qj_1;return t},v(Q4).r1c=function(n,r){var t;if(n.equals(P4())){var a=this.mr(r);t=(a==null?null:a.a1h())!==!1}else t=n.pj_1;return t};var au;function E0(){return au==null&&new Q4,au}function r6(n){for(;n.f1h_1<n.e1h_1.length&&x2(A1(n.e1h_1,n.f1h_1),32)<=0;)n.f1h_1=n.f1h_1+1|0}function eu(n){r6(n);var r=A1(n.e1h_1,n.f1h_1),t;return r===123?t=zE(n):r===91?t=GE(n):r===34?t=Gc(n):r===116?(n.f1h_1=n.f1h_1+4|0,t=!0):r===102?(n.f1h_1=n.f1h_1+5|0,t=!1):r===110?(n.f1h_1=n.f1h_1+4|0,t=null):t=WE(n),t}function zE(n){var r=x0();if(n.f1h_1=n.f1h_1+1|0,r6(n),A1(n.e1h_1,n.f1h_1)===125)return n.f1h_1=n.f1h_1+1|0,r;for(;;){r6(n);var t=Gc(n);r6(n);var a=n.f1h_1;if(n.f1h_1=a+1|0,A1(n.e1h_1,a)!==58){var e="Bad object";throw B1(u1(e))}var i=eu(n);r.r2(t,i),r6(n);var l=n.f1h_1;n.f1h_1=l+1|0;var u=A1(n.e1h_1,l);if(u!==44){if(u===125)return r;var s="Bad object";throw J0(u1(s))}}}function GE(n){var r=V();if(n.f1h_1=n.f1h_1+1|0,r6(n),A1(n.e1h_1,n.f1h_1)===93)return n.f1h_1=n.f1h_1+1|0,r;for(;;){r.f(eu(n)),r6(n);var t=n.f1h_1;n.f1h_1=t+1|0;var a=A1(n.e1h_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw J0(u1(e))}}}function Gc(n){var r=n.f1h_1;if(n.f1h_1=r+1|0,A1(n.e1h_1,r)!==34){var t="Bad string";throw B1(u1(t))}for(var a=S2();;){var e=n.f1h_1;n.f1h_1=e+1|0;var i=A1(n.e1h_1,e);if(i===34)return a.toString();if(i===92){var l=n.f1h_1;n.f1h_1=l+1|0;var u=A1(n.e1h_1,l);u===110?a.t6(10):u===116?a.t6(9):u===114?a.t6(13):u===98?a.t6(8):u===102?a.t6(12):u===117?(a.t6(R7(qi(k4(n.e1h_1,n.f1h_1,n.f1h_1+4|0),16))),n.f1h_1=n.f1h_1+4|0):a.t6(u)}else a.t6(i)}}function WE(n){for(var r=n.f1h_1;n.f1h_1<n.e1h_1.length&&(cv(A1(n.e1h_1,n.f1h_1))||o3("+-.eE",A1(n.e1h_1,n.f1h_1)));)n.f1h_1=n.f1h_1+1|0;return Nt(k4(n.e1h_1,r,n.f1h_1))}function iu(n){this.e1h_1=n,this.f1h_1=0}v(iu).g1h=function(){var n=eu(this);if(r6(this),this.f1h_1!==this.e1h_1.length){var r="Trailing data";throw B1(u1(r))}return n};function Wc(n,r,t,a,e){this.v13_1=n,this.w13_1=r,this.x13_1=t,this.y13_1=a,this.z13_1=e}function Uc(n,r,t,a,e){this.a14_1=n,this.b14_1=r,this.c14_1=t,this.d14_1=a,this.e14_1=e}function Xc(n,r,t,a,e,i,l,u,s,f){this.l13_1=n,this.m13_1=r,this.n13_1=t,this.o13_1=a,this.p13_1=e,this.q13_1=i,this.r13_1=l,this.s13_1=u,this.t13_1=s,this.u13_1=f}function C3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:d1()}function ja(n,r){var t=n.t1(r);return X1(t!=null&&typeof t=="number"?t:d1())}function lu(){}v(lu).h1h=function(n){for(var r=new iu(n).g1h(),t=r!=null&&O(r,o0)?r:d1(),a=t.t1("parts"),e=a!=null&&O(a,t2)?a:d1(),i=y1(P1(e,10)),l=e.j();l.k();){var u=l.l(),s=C3(u,"id"),f=C3(u,"name"),_=$o(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(s1(d.x1_1,u.t1("studcraft"))){h=d;break n}}h=null}var g=new Wc(s,f,h,C3(u,"role"),C3(u,"bl"));i.f(g)}for(var k=i,p=t.t1("colors"),m=p!=null&&O(p,t2)?p:d1(),b=y1(P1(m,10)),y=m.j();y.k();){var C=y.l(),B=new Uc(ja(C,"rb"),ja(C,"bl"),ja(C,"ld"),C3(C,"name"),s1(C.t1("finish"),"special"));b.f(B)}for(var I=b,q=t.t1("sets"),A=q!=null&&O(q,t2)?q:d1(),j=y1(P1(A,10)),x=A.j();x.k();){for(var M=x.l(),S=M.t1("counts"),T=S!=null&&O(S,o0)?S:d1(),D=C3(M,"num"),R=C3(M,"number"),F=C3(M,"name"),N=ja(M,"year"),G=C3(M,"theme"),z=ja(M,"pieces"),X=C3(M,"category"),H=s1(M.t1("lowYield"),!0),U=ja(T,"surface1x1"),$=M.t1("inv"),K=$!=null&&O($,t2)?$:d1(),Q=0,Y=K.o(),Z=new Int32Array(Y);Q<Y;){var r1=Q;Z[r1]=X1(K.n(r1)),Q=Q+1|0}var n1=new Xc(D,R,F,N,G,z,X,H,U,Z);j.f(n1)}var t1=j;return new Hc(k,I,t1)};var uu;function Dq(){return uu}function Hc(n,r,t){this.g13_1=n,this.h13_1=r,this.i13_1=t;for(var a=this,e=this.i13_1,i=m0(P1(e,10),16),l=pn(i),u=e.j();u.k();){var s=u.l(),f=s.l13_1;l.r2(f,s)}a.j13_1=l;for(var _=this,h=this.i13_1,c=y1(P1(h,10)),d=h.j();d.k();){var g=d.l(),k=g.r13_1;c.f(k)}_.k13_1=l6(c)}function Ye(){this.e13_1=null}v(Ye).i1h=function(){return this.e13_1},v(Ye).j1h=function(n){var r=this.e13_1,t;if(r==null){var a=uu.h1h(n);t6.e13_1=a,t=a}else t=r;return t},v(Ye).f13=function(){var n=this.e13_1,r;n:if(n==null){var t="Set data is not loaded";throw J0(u1(t))}else{r=n;break n}return r};var t6;function zq(){return t6}function I3(n,r){this.q14_1=n,this.r14_1=r}v(I3).toString=function(){return"PoolKey(part="+this.q14_1.toString()+", colorId="+this.r14_1+")"},v(I3).hashCode=function(){var n=this.q14_1.hashCode();return n=w(n,31)+this.r14_1|0,n},v(I3).equals=function(n){return this===n?!0:!(!(n instanceof I3)||!this.q14_1.equals(n.q14_1)||this.r14_1!==n.r14_1)};function wt(n){this.k1h_1=n}v(wt).ha=function(n,r){return this.k1h_1(n,r)},v(wt).compare=function(n,r){return this.ha(n,r)},v(wt).h2=function(){return this.k1h_1},v(wt).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(wt).hashCode=function(){return q1(this.h2())};function UE(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function XE(n){return n.p1()+":"+n.q1()}function v7(){this.z12_1=null}v(v7).l1h=function(n,r,t){var a=y0(),e=y0(),i=r.w1().j();n:for(;i.k();){var l=i.l(),u=l.p1(),s=l.q1(),f=n.j13_1.t1(u),_;if(f==null)continue n;_=f;for(var h=_,c=h.u13_1,d=0;(d+3|0)<c.length;){var g=n.g13_1.n(c[d]),k=n.h13_1.n(c[d+1|0]).b14_1,p=w(c[d+2|0]+(t?c[d+3|0]:0)|0,s),m=g.x13_1;if(m!=null&&p>0){var b=new I3(m,k),y=a.t1(b),C=(y??0)+p|0;if(a.r2(b,C),g.v13_1==="85861"){var B=e.t1(k),I=(B??0)+p|0;e.r2(k,I)}}d=d+4|0}}return new Ze(a,e)},v(v7).a13=function(n){var r=n.jl_1.w1(),t=UE,a=new wt(t),e=q0(r,a),i=Z0(e,o,o,o,o,o,XE)+"|"+n.kl_1,l=this.z12_1;if(l!=null){if(l.zb_1===i)return l.ac_1}var u=this.l1h(t6.f13(),n.jl_1,n.kl_1);return q3.z12_1=E(i,u),u};var q3;function Gq(){return q3}function Ze(n,r){this.ep_1=n,this.fp_1=r}v(Ze).gp=function(n,r){var t=this.ep_1.t1(new I3(n,r));return t??0},v(Ze).b13=function(n){for(var r=y0(),t=this.ep_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.lx_1.r(e.q14_1)){var l=e.r14_1,u=r.t1(e.r14_1),s=(u??0)+i|0;r.r2(l,s)}}return r},v(Ze).k14=function(n){for(var r=0,t=this.ep_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),l=a.q1();r=e+(n.lx_1.r(i.q14_1)?l:0)|0}return r};function Kc(n,r){this.m1h_1=n,this.n1h_1=r}function HE(n,r){var t=n.p1h_1;if(t!=null){if(t.zb_1===r)return t.ac_1}for(var a=r.i13_1,e=V(),i=a.j();i.k();){var l=i.l();l.s13_1||e.f(l)}for(var u=y1(P1(e,10)),s=e.j();s.k();){var f=s.l(),_=E(f,q3.l1h(r,gs(E(f.l13_1,1)),!1).b13(R8()));u.f(_)}var h=u;return n.p1h_1=E(r,h),h}function a6(n){this.q1h_1=n}v(a6).ha=function(n,r){return this.q1h_1(n,r)},v(a6).compare=function(n,r){return this.ha(n,r)},v(a6).h2=function(){return this.q1h_1},v(a6).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(a6).hashCode=function(){return q1(this.h2())};function KE(n,r){var t=n.n1h_1,a=r.n1h_1;return u0(t,a)}function $E(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=w(r.m1h_1.q13_1,r.n1h_1),l=w(t.m1h_1.q13_1,t.n1h_1);e=u0(i,l)}return e}}function Aa(){this.o1h_1=11,this.p1h_1=null}v(Aa).r1h=function(n){for(var r=y0(),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0;var i=r.t1(e),l=(i??0)+1|0;r.r2(e,l)}return r},v(Aa).s1h=function(n,r,t){if(r==null||n.m())return h0();for(var a=V(),e=HE(this,r).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=1,f=!0,_=n.w1().j();n:for(;_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=u.t1(c),k=g??0;if(k<=0){f=!1;break n}var p=s,m=((d+k|0)-1|0)/k|0;if(s=Math.max(p,m),s>11){f=!1;break n}}f&&a.f(new Kc(l,s))}var b=KE,y=new a6(b),C=$E(y),B=new a6(C);return Mn(q0(a,B),t)},v(Aa).t1h=function(n,r,t,a){return r=r===o?t6.i1h():r,t=t===o?3:t,a===o?this.s1h(n,r,t):a.s1h.call(this,n,r,t)},v(Aa).u1h=function(n){return(n.n1h_1>1?""+n.n1h_1+" of ":"")+(n.m1h_1.m13_1+" "+n.m1h_1.n13_1)};var Qe;function Wq(){return Qe}var $c;function JE(){if($c)return W;$c=!0,Jc=new dr("US",0,"en-us","United States (en-us)"),YE=new dr("UK",1,"en-gb","United Kingdom (en-gb)"),ZE=new dr("DE",2,"de-de","Germany (de-de)"),QE=new dr("FR",3,"fr-fr","France (fr-fr)"),VE=new dr("DK",4,"da-dk","Denmark (da-dk)"),nB=new dr("CA",5,"en-ca","Canada (en-ca)"),rB=new dr("AU",6,"en-au","Australia (en-au)"),tB=new dr("JP",7,"ja-jp","Japan (ja-jp)")}var Jc,YE,ZE,QE,VE,nB,rB,tB;function dr(n,r,t,a){W1.call(this,n,r),this.di_1=t,this.ei_1=a}function aB(){return JE(),Jc}function eB(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function f7(n,r,t){this.mn_1=n,this.nn_1=r,this.on_1=t}v(f7).pn=function(n,r,t,a,e,i,l){var u=0;if(u<l)do{var s=u;u=u+1|0;var f=w(e+s|0,this.mn_1)+a|0,_=this.on_1,h=r+w(s,t)|0,c=f+i|0,d=_;g2(d,n,h,f,c)}while(u<l)};function Ve(){}v(Ve).qn=function(n){return n>>16&255},v(Ve).rn=function(n){return n>>8&255},v(Ve).sn=function(n){return n&255};var ni;function Uq(){return ni}function j3(n){if(h6(n)||hs(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=Qg(t*100),i=c4(e,C0(100)).toString(),l=Hu(e,C0(100));a=i+"."+En(l.toString(),2,48)}else{var u=t.toString(),s=gv(kp(u,46)),f=pp(mp(u,46,""),3,48),_=N2(s,C0(100)),h=Z2(_,gv(k4(f,0,2))),c=x2(A1(f,2),53)>=0?1:0,d=Z2(h,C0(c)),g=c4(d,C0(100)).toString(),k=Hu(d,C0(100));a=g+"."+En(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function wr(n,r,t,a,e,i,l,u,s,f,_,h,c){c=c===o?"":c,this.v1h_1=n,this.w1h_1=r,this.x1h_1=t,this.y1h_1=a,this.z1h_1=e,this.a1i_1=i,this.b1i_1=l,this.c1i_1=u,this.d1i_1=s,this.e1i_1=f,this.f1i_1=_,this.g1i_1=h,this.h1i_1=c}v(wr).i1i=function(){var n=R1(this.v1h_1,16,1024),r=R1(this.w1h_1,16,1024),t=he(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.x1h_1){a=i;break n}}throw i2("Collection contains no element matching the predicate.")}var l=a,u=u_(),s;n:{for(var f=u.j();f.k();){var _=f.l();if(_.x1_1===this.y1h_1){s=_;break n}}throw i2("Collection contains no element matching the predicate.")}var h=s,c=S6(),d;n:{for(var g=c.j();g.k();){var k=g.l();if(k.x1_1===this.z1h_1){d=k;break n}}throw i2("Collection contains no element matching the predicate.")}var p=d,m=f5(),b;n:{for(var y=m.j();y.k();){var C=y.l();if(C.x1_1===this.a1i_1){b=C;break n}}throw i2("Collection contains no element matching the predicate.")}var B=b,I=s6(this.b1i_1,0,32),q=this.c1i_1,A=this.d1i_1,j=s6(this.e1i_1,-.35,.35),x=s6(this.f1i_1,.7,1.5),M=s6(this.g1i_1,.5,1.6),S=qn().mx(this.h1i_1),T=S??qn().au_1;return new H4(n,r,o,l,h,p,o,o,I,q,B,A,j,x,M,T)};function Yc(n,r){for(var t=$2(r.qi_1,r.pi_1),a=V(),e=t.j();e.k();){var i=e.l(),l=J1([i.fo_1,i.io_1,i.jo_1,i.ko_1,i.lo_1,i.ho_1.eh_1,i.mo_1,E0().x11(i.go_1,r.li_1)?1:0,E0().r1c(i.go_1,r.li_1)?1:0]);en(a,l)}return a}function gr(n){var r=n.j1i_1,t;n:if(r==null){var a="No mosaic yet";throw J0(u1(a))}else{t=r;break n}return t}function Zc(n,r){var t=_E(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw i2("Collection contains no element matching the predicate.")}return a}function E4(n){var r=n.m1i_1,t;n:if(r==null){var a="No edit session";throw J0(u1(a))}else{t=r;break n}return t}function su(n,r){var t=zy(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var l=a;return l??dc()}function Qc(n,r){var t;return r>=0?t=r:t=null,t}function vu(n,r){var t=Z4(),a=S6(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===r){e=l;break n}}e=null}var u=e;return t.n1d(new H4(o,o,o,o,o,u??ta()))}function gt(n){this.n1i_1=n}v(gt).ha=function(n,r){return this.n1i_1(n,r)},v(gt).compare=function(n,r){return this.ha(n,r)},v(gt).h2=function(){return this.n1i_1},v(gt).equals=function(n){var r;if(n!=null&&O(n,L1)){var t;n!=null&&O(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(gt).hashCode=function(){return q1(this.h2())};function iB(n){return function(r){var t=n.message;r.q1i("shortage",t??"Your sets don't have enough pieces.");var a=n.y11_1;r.r1i("fitW",a??0);var e=n.z11_1;return r.r1i("fitH",e??0),W}}function lB(n){return function(r){return r.r1i("width",n.mi_1),r.r1i("height",n.ni_1),r.s1i("pieces",Yc(E1(),n)),W}}function uB(n){return function(r){var t=n.message;return r.q1i("shortage",t??""),W}}function sB(n){return'{"code":'+n.vx_1+',"title":"'+n.wx_1+'","detail":"'+n.xx_1+'","blending":'+n.ay_1+',"frame":'+n.cy_1+',"hanger":'+n.dy_1+"}"}function vB(n){return function(){return n}}function fB(n){return function(){return n}}function oB(n,r){return n.t1i(_B(r)),W}function _B(n){return function(r){return r.q1i("name",n),W}}function hB(n,r){return n.t1i(cB(r)),W}function cB(n){return function(r){return r.q1i("num",n.l13_1),r.q1i("number",n.m13_1),r.q1i("name",n.n13_1),r.r1i("year",n.o13_1),r.q1i("category",n.r13_1),r.r1i("pieces",n.q13_1),r.r1i("studs",n.t13_1),r.u1i("lowYield",n.s13_1),W}}function dB(n,r){return n.t1i(wB(r)),W}function wB(n){return function(r){return r.q1i("id",n.x1_1),r.q1i("title",n.jx_1),r.q1i("detail",n.kx_1),W}}function gB(n){return function(r){r.v1i("categories",n.k13_1,oB),r.v1i("sets",n.i13_1,hB);var t=_h();return r.v1i("styles",t,dB),W}}function kB(n){n.r1i("capacity",0),n.r1i("total",0),n.u1i("fits",!1),n.r1i("fitW",0),n.r1i("fitH",0);var r=h0();return n.v1i("colors",r,pB),W}function pB(n,r){return W}function mB(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function bB(n,r){return n.t1i(yB(r)),W}function yB(n){return function(r){return r.r1i("id",n.p1()),r.r1i("qty",n.q1()),W}}function EB(n,r,t,a,e,i,l,u,s){return function(f){f.r1i("capacity",n.w12_1),f.r1i("needed",n.v12_1),f.u1i("fits",n.u12_1);var _=r,h=_==null?null:_.zb_1;f.r1i("fitW",h??0);var c=r,d=c==null?null:c.ac_1;f.r1i("fitH",d??0),f.r1i("total",qd(t.ep_1.v1()));var g=R4.m14(a,e,i,l,u);return g==null||f.q1i("message",g),f.v1i("colors",s,bB),W}}function BB(n){return function(r){return r.u1i("ok",!0),r.q1i("text",n.sx()),r.q1i("summary",n.b1g()),W}}function CB(n){return function(r){r.u1i("ok",!1);var t=n.message;return r.q1i("error",t??"That file has no Rebrickable elements."),W}}function IB(n,r){return n.t1i(qB(r)),W}function qB(n){return function(r){return r.q1i("rb",n.v1e_1),r.q1i("bl",n.w1e_1),r.q1i("name",n.y1e_1),r.r1i("colors",n.a1f_1.length),W}}function jB(n){return function(r){return r.v1i("items",n,IB),W}}function AB(n){for(var r=J().zk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();J().st(e.eh_1)||t.f(e)}var i=t;return n.v1i("items",i,xB),W}function xB(n,r){return n.t1i(MB(r)),W}function MB(n){return function(r){return r.r1i("id",n.eh_1),r.q1i("name",n.fh_1),r.q1i("blName",n2().ur(n)),r.r1i("ldraw",n2().x17(n.eh_1)),r.r1i("r",n.oh_1),r.r1i("g",n.ph_1),r.r1i("b",n.qh_1),r.q1i("tier",n.hh_1.x1_1),W}}function PB(n){return function(r){return r.q1i("name",n.w1c_1),r.s1i("cells",hu(n.z1c_1)),W}}function SB(n){return function(r){var t=n.message;return r.q1i("error",t??"The answer could not be read."),W}}function RB(n,r){return function(t){t.r1i("qty",n.r1b_1),t.q1i("part",n.p1b_1.jj_1),t.q1i("name",n.p1b_1.kj_1);var a;if(n.q1b_1===r)a="";else{var e=J().zk_1.t1(n.q1b_1),i=e==null?null:e.fh_1;a=i??""}return t.q1i("color",a),W}}function LB(n){return function(r,t){return r.t1i(RB(t,n)),W}}function TB(n,r,t,a,e){return function(i){return i.r1i("width",n.i1b_1),i.r1i("height",n.j1b_1),i.r1i("parts",n.s1b()),i.r1i("outsideWidth",n.t1b()),i.r1i("outsideHeight",n.u1b()),i.w1i("pab",n.v1b()),i.w1i("bricklink",n.w1b()),i.q1i("xml",n.x1b()),i.q1i("xmlUSED",n.y1b(K_())),i.q1i("xmlMIXED",n.y1b($_())),i.q1i("text",n.z1b(r,t,a)),i.v1i("lines",n.h1b_1,LB(e)),W}}function FB(n){var r=J().wk_1;n.v1i("colors",r,OB);var t=J().xk_1;n.v1i("setColors",t,DB);var a=he();n.v1i("styles",a,GB),n.s1i("frameColors",z1().km_1);var e=Cm().kt_1;n.v1i("backings",e,UB);var i=S6();n.v1i("palettes",i,HB);var l=f5();n.v1i("rarities",l,$B);var u=j_().vt_1;n.v1i("sizes",u,YB);var s=Q9();n.v1i("csvFormats",s,QB);var f=G9();return n.v1i("marketplaces",f,nC),W}function OB(n,r){return n.t1i(NB(r)),W}function NB(n){return function(r){return r.r1i("id",n.eh_1),r.q1i("name",n.fh_1),r.q1i("blName",n2().ur(n)),r.r1i("ldraw",n2().x17(n.eh_1)),r.r1i("r",n.oh_1),r.r1i("g",n.ph_1),r.r1i("b",n.qh_1),r.q1i("tier",n.hh_1.x1_1),W}}function DB(n,r){return n.t1i(zB(r)),W}function zB(n){return function(r){return r.r1i("id",n.eh_1),r.q1i("name",n.fh_1),r.q1i("blName",n2().ur(n)),r.r1i("ldraw",n2().x17(n.eh_1)),r.r1i("r",n.oh_1),r.r1i("g",n.ph_1),r.r1i("b",n.qh_1),r.q1i("tier",n.hh_1.x1_1),W}}function GB(n,r){return n.t1i(WB(r)),W}function WB(n){return function(r){return r.q1i("id",n.x1_1),r.q1i("title",n.cs_1),r.q1i("description",n.es_1),W}}function UB(n,r){return n.t1i(XB(r)),W}function XB(n){return function(r){r.q1i("id",n.x1_1),r.q1i("title",n.xn_1),r.q1i("description",n.zn_1),r.s1i("plateColors",_r().n11(n));var t=n.ao();return r.r1i("side",t??0),W}}function HB(n,r){return n.t1i(KB(r)),W}function KB(n){return function(r){return r.q1i("id",n.x1_1),r.q1i("title",n.it_1),r.q1i("description",n.jt_1),W}}function $B(n,r){return n.t1i(JB(r)),W}function JB(n){return function(r){return r.q1i("id",n.x1_1),r.q1i("title",n.nt_1),r.q1i("description",n.pt_1),W}}function YB(n,r){return n.t1i(ZB(r)),W}function ZB(n){return function(r){return r.q1i("label",n.wt_1),r.r1i("w",n.xt_1),r.r1i("h",n.yt_1),r.q1i("tag",n.zt_1),W}}function QB(n,r){return n.t1i(VB(r)),W}function VB(n){return function(r){return r.q1i("id",n.x1_1),r.q1i("title",n.xq_1),r.q1i("description",n.yq_1),W}}function nC(n,r){return n.t1i(rC(r)),W}function rC(n){return function(r){return r.q1i("id",n.x1_1),r.q1i("title",n.wf_1),r.q1i("badge",n.xf_1),r.q1i("howTo",n.ag_1),W}}function tC(n,r){return n.t1i(aC(r)),W}function aC(n){return function(r){return r.q1i("text",n),W}}function eC(n,r){return n.t1i(iC(r)),W}function iC(n){return function(r){return r.q1i("number",n.f12_1),r.q1i("name",n.g12_1),r.r1i("qty",n.h12_1),r.r1i("used",n.i12_1),W}}function lC(n,r){return n.t1i(uC(r)),W}function uC(n){return function(r){return r.q1i("part",n.a12_1.jj_1),r.q1i("partName",n.a12_1.lj_1),r.r1i("colorId",n.b12_1.eh_1),r.q1i("colorName",n.b12_1.fh_1),r.r1i("available",n.c12_1),r.r1i("used",n.d12_1),W}}function sC(n){return function(r){return r.r1i("used",n.k12_1),r.r1i("available",n.l12_1),r.r1i("left",n.l12_1-n.k12_1|0),r.r1i("shortage",n.m12_1),r.w1i("additionalPab",n.n12_1),r.w1i("additionalBl",n.o12_1),r.w1i("ownedValue",n.p12_1),r.v1i("notes",n.t12_1,tC),r.v1i("sets",n.s12_1,eC),r.v1i("lines",n.j12_1,lC),W}}function vC(n,r){return n.t1i(fC(r)),W}function fC(n){return function(r){return r.w1i("x",n.hu_1),r.w1i("y",n.iu_1),W}}function oC(n,r){return function(t){t.q1i("part",E0().jp(n.pg_1,r.li_1)),t.q1i("partName",E0().ip(n.pg_1,r.li_1)),t.r1i("colorId",n.qg_1.eh_1),t.q1i("colorName",n.qg_1.fh_1),t.r1i("qty",n.rg_1),t.q1i("rarity",n.sg_1.yr_1),t.u1i("legal",n.tg_1),t.u1i("structural",n.pg_1.rj_1),t.w1i("pabUnit",n.ug_1),t.w1i("blUnit",n.vg_1),t.w1i("pabTotal",n.wg_1),t.w1i("blTotal",n.xg_1),t.r1i("code",n.yg_1),t.r1i("owned",n.bh_1);var a=n.zg_1;return a==null||t.q1i("alt",a.fh_1),W}}function _C(n){return function(r,t){return r.t1i(oC(t,n)),W}}function hC(n){return function(r){var t=n.vi_1;return r.w1i("pab",t.kk_1),r.w1i("bl",t.lk_1),r.w1i("surface",t.mk_1),r.w1i("backing",t.nk_1),r.w1i("rare",t.ok_1),r.w1i("multiSave",t.pk_1),r.w1i("perStud",t.qk_1),r.r1i("pieces",t.rk_1),r.r1i("lots",t.sk_1),r.r1i("common",t.tk_1),r.r1i("uncommon",t.uk_1),r.r1i("rarePct",t.vk_1),W}}function cC(n,r){return n.t1i(dC(r)),W}function dC(n){return function(r){return r.q1i("severity",n.lp_1.x1_1),r.q1i("category",n.mp_1.nu_1),r.q1i("title",n.np_1),r.q1i("detail",n.op_1),W}}function wC(n){return function(r){var t=n.si_1;return r.u1i("legal",t.gs_1),r.r1i("score",t.hs_1),r.v1i("checks",t.is_1,cC),W}}function gC(n,r){return function(t){return t.q1i("part",E0().ps(n.pg_1,r.li_1)),t.r1i("colorId",n.qg_1.eh_1),t.q1i("colorName",n.qg_1.fh_1),t.r1i("qty",n.rg_1),t.r1i("code",n.yg_1),W}}function kC(n){return function(r,t){return r.t1i(gC(t,n)),W}}function pC(n,r){return function(t){t.r1i("n",n.wp_1),t.q1i("title",n.xp_1),t.q1i("subtitle",n.yp_1),t.q1i("tag",n.zp_1),t.u1i("structural",n.aq_1);for(var a=n.bq_1,e=y1(P1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.fo_1;e.f(u)}return t.s1i("ids",e),t.r1i("pinCount",n.cq_1.o()),t.s1i("focus",J1([n.fq_1.qu_1,n.fq_1.ru_1,n.fq_1.su_1,n.fq_1.tu_1])),t.v1i("parts",n.dq_1,kC(r)),W}}function mC(n){return function(r,t){return r.t1i(pC(t,n)),W}}function bC(n,r){return n.t1i(yC(r)),W}function yC(n){return function(r){return r.q1i("id",n.bg_1.x1_1),r.q1i("title",n.bg_1.wf_1),r.q1i("badge",n.bg_1.xf_1),r.w1i("total",n.cg_1),r.w1i("save",n.fg_1),r.q1i("url",n.gg_1),W}}function EC(n,r){return n.t1i(BC(r)),W}function BC(n){return function(r){return r.q1i("title",n.jg_1),r.q1i("detail",n.kg_1),r.w1i("save",n.lg_1),W}}function CC(n,r){return n.t1i(IC(r)),W}function IC(n){return function(r){return r.q1i("num",n.m1h_1.l13_1),r.r1i("copies",n.n1h_1),r.q1i("label",Qe.u1h(n)),W}}function qC(n,r,t){return function(a){a.r1i("width",n.mi_1),a.r1i("height",n.ni_1);var e=n.oi_1,i=_6(e);a.s1i("grid",i),a.s1i("pieces",Yc(E1(),n));var l;(n.li_1.jk_1.vl()||n.li_1.jk_1.rl_1!=null||n.li_1.jk_1.sl_1!=null)&&(a.q1i("extras",n.li_1.jk_1.sx()),l=W);var u=z1().i1c(n),s;if(!u.m()){for(var f=V(),_=u.j();_.k();){var h=_.l(),c=J1([h.vo_1,h.wo_1,h.xo_1,h.yo_1,h.uo_1,h.bp_1]);en(f,c)}a.s1i("frame",f);var d=z1().j1c(n),g=_6(d);a.s1i("frameMargins",g),a.r1i("frameParts",n.cj_1.o()),s=W}var k=n.zi_1;k==null||(a.r1i("plateColor",k),a.r1i("plateSaved",n.bj_1)),a.s1i("plateChoices",_r().n11(n.li_1.yj_1));var p=n.xi_1;p==null||(a.x1i("setReport"),a.t1i(sC(p))),a.v1i("pins",n.ri_1,vC),a.v1i("bom",n.ui_1,_C(n)),a.x1i("pricing"),a.t1i(hC(n)),a.r1i("level",i4.oy(n).vx_1),a.x1i("validation"),a.t1i(wC(n)),a.v1i("steps",n.ti_1,mC(n)),a.v1i("quotes",r,bC),a.v1i("suggestions",t,EC);var m=n.li_1.jk_1.il_1?h0():Qe.t1h(Qe.r1h(n.oi_1));return a.v1i("setIdeas",m,CC),W}}function B4(n){return tk(Uw(n),16)}function Vc(n){return""+n.fo_1+","+n.go_1.x1_1+","+n.ho_1.eh_1+","+n.io_1+","+n.jo_1+","+n.ko_1+","+n.lo_1+","+n.mo_1+","+n.no_1+","+n.oo_1+","+n.po_1.x1_1+","+n.qo_1+","+B4(n.ro_1)+","+B4(n.so_1)}function nd(n){var r=B4(n.ug_1),t=B4(n.vg_1),a=B4(n.wg_1),e=B4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+B4(n.ah_1)}function T4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?nr():e,i=i===o?un():i,new wr(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function vn(n,r,t,a,e,i,l,u,s,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?nr():t,a=a===o?un():a,e=e===o?ta():e,i=i===o?E8():i,l=l===o?8:l,u=u===o?!0:u,s=s===o?!0:s,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new wr(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,l,u,s,f,_,h)}function T1(){fu=this,this.j1i_1=null,this.k1i_1="FRAME_PDF",this.l1i_1=new H4,this.m1i_1=null}v(T1).y1i=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===w(r,t))){var e="Invalid image buffer";throw B1(u1(e))}var i=c3.pq(new f7(r,t,n),a.i1i());return E1().j1i_1=i,i},v(T1).z1i=function(n,r,t,a){var e;try{e=this.a1j(this.y1i(n,r,t,a))}catch(s){var i;if(s instanceof xe){var l=s,u=l4;i=u.b1j(iB(l))}else throw s;e=i}return e},v(T1).c1j=function(n,r,t,a){var e;try{var i=c3.pq(new f7(r,t,n),a.i1i()),l=l4;e=l.b1j(lB(i))}catch(_){var u;if(_ instanceof xe){var s=_,f=l4;u=f.b1j(uB(s))}else throw _;e=u}return e},v(T1).d1j=function(n){t6.j1h(n)},v(T1).e1j=function(){var n=L8();return"["+Z0(n,",",o,o,o,o,sB)+"]"},v(T1).f1j=function(n){var r=y4();r.v17_1=vB(n)},v(T1).g1j=function(n){var r=vb().uy(n),t=r??_l(),a=y4();a.u17_1=fB(t)},v(T1).h1j=function(n,r,t){var a=i4.ox(n),e;if(a==null)return new Int32Array([r,t]);e=a;var i=e,l=i4.qy(i,r,t),u=l.qb(),s=l.rb();return new Int32Array([u,s])},v(T1).i1j=function(){var n=t6.f13(),r=l4;return r.b1j(gB(n))},v(T1).j1j=function(n,r,t,a,e){var i=qn().mx(n),l=i??qn().au_1;if(l.jl_1.m()){var u=l4;return u.b1j(kB)}var s=q3.a13(l),f=R4.j14(l,r,t,a,e),_=R4.l14(l,r,t,a,e),h=s.b13(l.ll_1).w1(),c=mB,d=new gt(c),g=q0(h,d),k=l4;return k.b1j(EB(f,_,s,l,r,t,a,e,g))},v(T1).k1j=function(n){return qn().mx(n)!=null},v(T1).l1j=function(n,r,t,a){return ha.ly(n,r,t,a)},v(T1).m1j=function(n,r){var t=r.i1i(),a;if(n.length===w(t.uj_1,t.vj_1)){var e;n:{for(var i=0,l=n.length;i<l;){var u=n[i];i=i+1|0;var s=J().zk_1;if(!(O(s,o0)?s:d1()).r1(u)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw B1(u1(f))}var _=c3.rq(n,t);return E1().j1i_1=_,_},v(T1).n1j=function(n,r){return n==="FRAME_PDF"?y4().b19(b3.m18(r),gr(this)):Ke.t1e(r,gr(this),Zc(this,n))},v(T1).o1j=function(n,r){return n==="FRAME_PDF"?Gt(Ke.i1e(r,gr(this),Lc()),"_instructions.pdf","_frame_instructions.pdf"):Ke.i1e(r,gr(this),Zc(this,n))},v(T1).p1j=function(n,r,t,a,e,i){var l=z1().g1c(n,r,t,a,e,i),u=J().zk_1.t1(t),s=u==null?null:u.fh_1,f=s??"Color "+t,_=J1([E("Color",f),E("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),E("Shows inside",""+(l.i1b_1-2|0)+" x "+(l.j1b_1-2|0)+" studs")]);return y4().a19("Frame "+l.i1b_1+" x "+l.j1b_1,l.g1b_1,l.i1b_1,l.j1b_1,o,i,o,_)},v(T1).q1j=function(n,r,t){var a=Oe,e=S6(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===r){i=u;break n}}i=null}var s=i,f=bm(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var d=a.l19(n,s,_,E0().ln(this.l1i_1)),g=y1(P1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.eh_1;g.f(m)}return Ta(g)},v(T1).r1j=function(n,r){var t=Oe,a=n>>16&255,e=n>>8&255,i=n&255,l=S6(),u;n:{for(var s=l.j();s.k();){var f=s.l();if(f.x1_1===r){u=f;break n}}u=null}return t.m19(a,e,i,u,E0().ln(this.l1i_1)).eh_1},v(T1).s1j=function(n,r,t){var a=this,e=he(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}i=null}var s=i,f=s??nr(),_=S6(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var g=h,k=g??ta(),p=qn().mx(t);a.l1i_1=new H4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??qn().au_1)},v(T1).t1j=function(){var n=E0().ln(this.l1i_1),r=n==null?null:n.o();return r??-1},v(T1).u1j=function(n){return new dt().v1g(n)},v(T1).v1j=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw B1(u1(i))}var l=new dt,u=0,s=n.length-1|0;if(u<=s)do{var f=u;u=u+1|0,l.w1g(n[f],r[f])}while(u<=s);var _=l.x1g(t,a),h=l4;e=h.b1j(BB(_))}catch(k){var c;if(k instanceof Mr){var d=k,g=l4;c=g.b1j(CB(d))}else throw k;e=c}return e},v(T1).w1j=function(n){K2().b1h(n);var r=K2().hr_1,t=r==null?null:r.b1g();return t??""},v(T1).x1j=function(n){var r=K2(),t;C1(n)===0?t=null:t=E3().p1f(n),r.c1h(t);var a=K2().hr_1,e=a==null?null:a.b1g();return e??""},v(T1).y1j=function(n,r){var t=K2().hr_1,a;if(t==null)return"[]";a=t;for(var e=a,i=u1(b4(P2(n)?n:d1())).toLowerCase(),l=e.y1f(),u=V(),s=l.j();s.k();){var f=s.l(),_;if(r||!f.b1f()){var h,c,d;if(C1(i)===0)d=!0;else{var g=f.y1e_1.toLowerCase();d=H0(g,i)}if(d)c=!0;else{var k=f.v1e_1.toLowerCase();c=s3(k,i)}c?h=!0:h=f.w1e_1.toLowerCase()===i,_=h}else _=!1;_&&u.f(f)}var p=Mn(u,300),m=l4;return m.b1j(jB(p))},v(T1).z1j=function(n){var r=K2().hr_1,t=r==null?null:r.z1f(n),a;t==null?a=null:a=t.y1e_1+" ("+t.w1e_1+")";var e=a;return e??""},v(T1).a1k=function(){var n=l4;return n.b1j(AB)},v(T1).b1k=function(n,r,t,a){this.m1i_1=new q2(n,r,t,a)},v(T1).c1k=function(n,r,t,a,e,i){var l=qn().mx(e),u=l??qn().au_1,s=he(),f;n:{for(var _=s.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,d=new H4(n,r,o,c??nr(),o,o,o,o,o,o,o,o,o,o,o,u),g=R4.dl(a,n,r,R4.uq(d)),k=g==null?null:g.el_1;this.m1i_1=new q2(n,r,t,a,o,R4.n14(u),k)},v(T1).d1k=function(n){var r=E4(this).g1a(n);return r??-1},v(T1).e1k=function(){var n=E4(this).h1a(),r=n==null?null:n3(n),t=r==null?null:Ta(r);return t??new Int32Array(0)},v(T1).f1k=function(){return E4(this).e1a_1},v(T1).g1k=function(){for(var n=E4(this),r=0,t=w(n.t19_1,n.u19_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.f1a(e)?1:0,r=r+1|0}return a},v(T1).h1k=function(){return E4(this).n1a()},v(T1).i1k=function(){return E4(this).o1a()},v(T1).j1k=function(n,r,t,a,e,i,l){return E4(this).q1a(n,r,t,a,Qc(this,e),i,su(this,l))},v(T1).k1k=function(n,r,t,a){return E4(this).r1a(n,r,t,su(this,a))},v(T1).l1k=function(n,r){return E4(this).s1a(n,r)},v(T1).m1k=function(n,r,t,a,e,i){return E4(this).t1a(n,r,t,a,Qc(this,e),su(this,i))},v(T1).n1k=function(n){return E4(this).u1a(n)},v(T1).o1k=function(){return E4(this).v1a()},v(T1).p1k=function(n,r,t,a){return Z4().o1d(n,r,t,vu(this,a))},v(T1).q1k=function(n,r,t,a,e){return Z4().p1d(n,r,t,a,vu(this,e))},v(T1).r1k=function(n,r,t,a){return Z4().q1d(n,r,t,a)},v(T1).s1k=function(n,r,t,a,e,i){var l;try{var u=Z4(),s=vu(this,a),f;e.length!==0?f=e:f=null;var _=f,h;C1(i)===0?h=null:h=i;var c=h,d=u.r1d(n,r,t,s,_,c),g=l4;l=g.b1j(PB(d))}catch(b){var k;if(b instanceof u3){var p=b,m=l4;k=m.b1j(SB(p))}else throw b;l=k}return l},v(T1).t1k=function(){return E4(this).w1a()},v(T1).u1k=function(){return E4(this).x1a()},v(T1).v1k=function(){return E4(this).i1a()},v(T1).w1k=function(){var n=E4(this);return new Int32Array([n.j1a()?1:0,n.k1a()?1:0,n.l1a()?1:0,n.m1a()])},v(T1).x1k=function(n,r,t,a,e,i,l,u){var s=new tt(r,t,n),f;switch(a){case"rotateLeft":f=et.c1b(s);break;case"rotateRight":f=et.b1b(s);break;case"flipH":f=et.d1b(s);break;case"flipV":f=et.e1b(s);break;case"crop":f=et.f1b(s,e,i,l,u);break;default:var _="Unknown tweak";throw J0(u1(_))}var h=f,c=new Int32Array([h.y1a_1,h.z1a_1]),d=h.a1b_1;return rs([c,d])},v(T1).y1k=function(n,r){var t=$3(),a=gr(this),e=Q9(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw i2("Collection contains no element matching the predicate.")}var s=i,f=U_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.dj(a,s,o,d??va())},v(T1).z1k=function(n){var r=$3(),t=gr(this),a=Q9(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw i2("Collection contains no element matching the predicate.")}return r.rr(t,e)},v(T1).a1l=function(n,r){var t=Vt,a=gr(this),e=G9(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw i2("Collection contains no element matching the predicate.")}var s=i,f=U_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.ej(a,s,o,d??va())},v(T1).b1l=function(n){var r=Vt,t=gr(this),a=G9(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw i2("Collection contains no element matching the predicate.")}return r.fj(t,e)},v(T1).c1l=function(){return $3().zr(gr(this))},v(T1).d1l=function(n,r,t,a,e,i){var l=z1().g1c(n,r,t,a,e,i),u=l4;return u.b1j(TB(l,a,e,i,t))},v(T1).e1l=function(){var n=l4;return n.b1j(FB)},v(T1).a1j=function(n){var r=Vt.hi(n,aB()),t=Vt.gj(n),a=l4;return a.b1j(qC(n,r,t))},v(T1).f1l=function(n){var r=S2(),t=r.s6("grid "),a=cu(n.oi_1,",");t.s6(a).t6(10);for(var e=n.qi_1.j();e.k();){var i=e.l(),l=r.s6("B "),u=Vc(i);l.s6(u).t6(10)}for(var s=n.pi_1.j();s.k();){var f=s.l(),_=r.s6("P "),h=Vc(f);_.s6(h).t6(10)}for(var c=n.ri_1.j();c.k();){var d=c.l();r.s6("T "+B4(d.hu_1)+","+B4(d.iu_1)+","+d.ju_1+`
`)}for(var g=n.ui_1.j();g.k();){var k=g.l(),p=r.s6("L "),m=nd(k);p.s6(m).t6(10)}var b=n.vi_1,y="price "+B4(b.kk_1)+","+B4(b.lk_1)+","+B4(b.mk_1)+","+B4(b.nk_1)+","+B4(b.ok_1)+","+B4(b.pk_1)+","+B4(b.qk_1)+","+b.rk_1+","+b.sk_1+","+b.tk_1+","+b.uk_1+","+b.vk_1;r.s6(y).t6(10);var C=n.si_1,B="valid "+C.gs_1+","+C.hs_1+","+C.js_1+","+C.ks_1+","+C.ls_1+","+C.ms_1+","+C.ns_1+","+C.os_1;r.s6(B).t6(10);for(var I=C.is_1.j();I.k();){var q=I.l(),A="C "+q.kp_1+"|"+q.lp_1.toString()+"|"+q.np_1+"|"+q.op_1+"|"+q.pp_1+"|"+q.qp_1+"|"+q.rp_1+"|"+q.tp_1;r.s6(A).t6(10)}for(var j=n.ti_1.j();j.k();){for(var x=j.l(),M=x.bq_1,S=y1(P1(M,10)),T=M.j();T.k();){var D=T.l(),R=D.fo_1;S.f(R)}var F="S "+x.wp_1+"|"+x.xp_1+"|"+x.yp_1+"|"+x.zp_1+"|"+x.aq_1+"|"+u1(S)+"|"+x.cq_1.o()+"|"+x.eq_1.o()+"|"+x.fq_1.toString();r.s6(F).t6(10);for(var N=x.dq_1.j();N.k();){var G=N.l(),z=r.s6("SP "),X=nd(G);z.s6(X).t6(10)}}for(var H=n.wi_1.w1().j();H.k();){var U=H.l(),$=U.p1(),K=U.q1(),Q="N "+$+"="+K;r.s6(Q).t6(10)}var Y=n.yi_1,Z;if(Y==null)Z=null;else{for(var r1=0,n1=0,t1=Y.length;n1<t1;){var L=Y[n1];n1=n1+1|0,L&&(r1=r1+1|0)}Z=r1}var a1="PL "+n.zi_1+" "+n.bj_1+" "+Z;return r.s6(a1).t6(10),r.toString()},v(T1).g1l=function(){return J1([E("sharpen",T4("h=60")),E("clarity",T4("c=50")),E("both",T4("h=100;c=100",o,o,!1)),E("border",T4("e=B,2,3,4,1,11,F")),E("reduce-crop",T4("e=R,3,3,3,3,1,C")),E("reduce-multi",T4("e=R,1,2,3,4,1,F",o,o,o,F6())),E("sets",T4("o=1;s=31203-1:1")),E("sets-nodither",T4("o=1;s=40179-1:2",32,32,!1)),E("sets-border",T4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),E("plate-match",T4("",o,o,o,o,Hn())),E("plate-manual",T4("b=85",o,o,o,o,Hn())),E("plate-off",T4("w=0",o,o,o,o,Hn())),E("plate-reduce-multi",T4("e=R,2,2,2,2,1,F;b=86",o,o,o,F6(),Hn())),E("plate-sets",T4("o=1;s=31203-1:1",o,o,o,o,Hn())),E("baseplate-match",T4("",o,o,o,o,q5()))])},v(T1).h1l=function(){var n=V();n.f(E("default",vn()));for(var r=he().j();r.k();)for(var t=r.l(),a=u_().j();a.k();){var e=a.l();n.f(E("style-"+t.x1_1+"-"+e.x1_1,vn(48,32,t,e)))}for(var i=S6().j();i.k();){var l=i.l();n.f(E("palette-"+l.x1_1,vn(o,o,o,o,l,B8())))}for(var u=f5().j();u.k();){var s=u.l();n.f(E("rarity-"+s.x1_1,vn(o,o,o,o,f8(),s)))}n.f(E("no-dither",vn(o,o,o,o,o,o,o,!1)));var f=F6(),_=f8(),h=B8();n.f(E("not-legal",vn(o,o,f,o,_,h,o,o,!1)));var c=I2(),d=f8(),g=B8();return n.f(E("wall-not-legal",vn(o,o,c,o,d,g,o,o,!1))),n.f(E("tol0",vn(o,o,o,o,o,o,0))),n.f(E("tol20",vn(o,o,o,o,o,o,20))),n.f(E("tone",vn(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.f(E("small",vn(16,16))),n.f(E("portrait",vn(32,48))),n.f(E("max",vn(96,96,F6()))),n.y3()};var fu;function E1(){return fu==null&&new T1,fu}function jC(n){n.p1i_1||n.o1i_1.t6(44),n.p1i_1=!1}function rd(n,r){n.o1i_1.t6(34);for(var t=0,a=r.length;t<a;){var e=A1(r,t);if(t=t+1|0,e===34)n.o1i_1.s6('\\"');else if(e===92)n.o1i_1.s6("\\\\");else{var i,l;if(O2(e)<32?l=!0:l=e===8232,l?i=!0:i=e===8233,i){var u=n.o1i_1.s6("\\u"),s=O2(e);u.s6(En(g6(s,16),4,48))}else n.o1i_1.t6(e)}}n.o1i_1.t6(34)}function ou(){}v(ou).b1j=function(n){var r=S2();return new A3(r).t1i(n),r.toString()};var l4;function Xq(){return l4}function A3(n){this.o1i_1=n,this.p1i_1=!0}v(A3).x1i=function(n){jC(this),rd(this,n),this.o1i_1.t6(58),this.p1i_1=!0},v(A3).q1i=function(n,r){this.x1i(n),rd(this,r),this.p1i_1=!1},v(A3).r1i=function(n,r){this.x1i(n),this.o1i_1.q8(r),this.p1i_1=!1},v(A3).w1i=function(n,r){this.x1i(n),this.o1i_1.s6(Xw(r)?r.toString():"0"),this.p1i_1=!1},v(A3).u1i=function(n,r){this.x1i(n),this.o1i_1.p8(r),this.p1i_1=!1},v(A3).s1i=function(n,r){this.x1i(n),this.o1i_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,G0(i)>0&&this.o1i_1.t6(44),this.o1i_1.q8(e)}this.o1i_1.t6(93),this.p1i_1=!1},v(A3).t1i=function(n){this.o1i_1.t6(123),this.p1i_1=!0,n(this),this.o1i_1.t6(125),this.p1i_1=!1},v(A3).v1i=function(n,r,t){this.x1i(n),this.o1i_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),l=a;a=l+1|0,G0(l)>0&&this.o1i_1.t6(44),this.p1i_1=!0,t(this,i)}this.o1i_1.t6(93),this.p1i_1=!1};function AC(){return E1().e1l()}function xC(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){return E1().a1j(E1().y1i(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,g)))}function MC(n,r,t,a,e,i,l,u,s,f,_,h,c){return E1().a1j(E1().m1j(n,new wr(r,t,a,e,i,l,u,s,f,_,h,c)))}function PC(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return E1().z1i(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,g,k))}function SC(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return E1().c1j(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,g,k))}function RC(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return E1().a1j(E1().m1j(n,new wr(r,t,a,e,i,l,u,s,f,_,h,c,d)))}function LC(n){return E1().d1j(n)}function TC(){return E1().i1j()}function FC(n){return E1().f1j(n)}function OC(n){return E1().g1j(n)}function NC(){return E1().e1j()}function DC(n,r,t){return E1().h1j(n,r,t)}function zC(n,r,t,a,e){return E1().j1j(n,r,t,a,e)}function GC(n){return E1().k1j(n)}function WC(n,r,t,a){return E1().l1j(n,r,t,a)}function UC(n,r,t,a,e,i){return E1().c1k(n,r,t,a,e,i)}function XC(n){return E1().d1k(n)}function HC(){return E1().e1k()}function KC(){return E1().f1k()}function $C(){return E1().g1k()}function JC(n,r){return E1().n1j(n,r)}function YC(n,r){return E1().o1j(n,r)}function ZC(n,r,t){return E1().q1j(n,r,t)}function QC(n,r){return E1().r1j(n,r)}function VC(n,r,t){return E1().s1j(n,r,t)}function nI(){return E1().t1j()}function rI(n){return E1().u1j(n)}function tI(n,r,t,a){return E1().v1j(n,r,t,a)}function aI(n){return E1().w1j(n)}function eI(n){return E1().x1j(n)}function iI(n,r){return E1().y1j(n,r)}function lI(n){return E1().z1j(n)}function uI(){return E1().a1k()}function sI(n,r,t,a){return E1().b1k(n,r,t,a)}function vI(){return E1().h1k()}function fI(){return E1().i1k()}function oI(n,r,t,a,e,i,l){return E1().j1k(n,r,t,a,e,i,l)}function _I(n,r,t,a){return E1().k1k(n,r,t,a)}function hI(n,r){return E1().l1k(n,r)}function cI(n,r,t,a,e,i){return E1().m1k(n,r,t,a,e,i)}function dI(){return E1().o1k()}function wI(){return E1().t1k()}function gI(n){return E1().n1k(n)}function kI(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function pI(n,r,t,a){return E1().p1k(n,r,t,a)}function mI(n,r,t,a,e){return E1().q1k(n,r,t,a,e)}function bI(n,r,t,a){return E1().r1k(n,r,t,a)}function yI(n,r,t,a,e,i){return E1().s1k(n,r,t,a,e,i)}function EI(n){var r=d3().ws(n);return r??""}function BI(n,r){var t=d3().xs(n,r),a=t==null?null:rn(t);return a??-1}function CI(){return E1().u1k()}function II(){return E1().v1k()}function qI(){return E1().w1k()}function jI(n,r,t,a,e,i,l,u){return E1().x1k(n,r,t,a,e,i,l,u)}function AI(n,r){return E1().y1k(n,r)}function xI(n){return E1().z1k(n)}function MI(n,r){return E1().a1l(n,r)}function PI(n,r,t,a,e,i){return E1().p1j(n,r,t,a,e,i)}function SI(n,r,t,a,e,i){return E1().d1l(n,r,t,a,e,i)}function RI(n){return E1().b1l(n)}function LI(){return E1().c1l()}function TI(n,r,t){for(var a=E1().h1l(),e=y1(P1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb(),f=u+`
`+E1().f1l(E1().y1i(n,r,t,s));e.f(f)}return Cr(e)}function FI(n,r,t,a){E1().d1j(a);for(var e=E1().g1l(),i=y1(P1(e,10)),l=e.j();l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=s+`
`+E1().f1l(E1().y1i(n,r,t,f));i.f(_)}return Cr(i)}function OI(n){return pm().ft(n)}function NI(n,r){var t=d3().ts(wu(n),r);return Cr(t)}function DI(n){var r=d3().us(wu(n));return Cr(r)}function zI(n,r){return d3().vs(n,r)}function GI(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function WI(n){return eB(n)}function UI(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}v(_2).x4=ad,Fa=new qu,W=new G7,_i=null,xt=new Us,r9=new Mt,F0=new z3,Mv=new xv,Kt=new Li,$t=new Fi,q9=new Hi,j9=new Ki,A9=new Uv,ie=new S9,af=new tf,ve=new lf,vf=new sf,Vt=new X3,c3=new na,F5=new A8,N5=new O5,ih=new eh,ha=new Be,i4=new p3,R4=new Y4,K8=new H8,gl=new wl,Sl=new Pl,Oe=new Fe,et=new at,b3=new _t,t0=new y3,Jl=new $l,Ke=new u7,s7=new ru,uu=new lu,t6=new Ye,q3=new v7,Qe=new Aa,ni=new Ve,l4=new ou;export{WC as autoSharpen,DC as buildLevelSize,NC as buildLevelsJson,OC as builderNotes,zI as canTryNextModel,AC as catalogJson,xC as convertMosaic,PC as convertMosaicExtras,UI as defaultModel,pI as designDescribeAsk,bI as designEncode,yI as designParse,mI as designRefineAsk,kI as designSystem,GI as drawingInstructions,gI as editApply,vI as editBegin,fI as editEnd,_I as editFill,qI as editFlags,II as editGrid,HC as editLimited,oI as editLine,$C as editLockedMask,sI as editOpen,UC as editOpenExtras,cI as editRect,wI as editRedo,KC as editRefused,XC as editRemaining,hI as editReplace,CI as editRevert,dI as editUndo,MI as exportCart,RI as exportCartName,AI as exportCsv,xI as exportCsvName,JC as exportProBytes,YC as exportProName,LI as exportSummary,uI as extraColorsJson,GC as extrasValid,SI as frameKitJson,PI as frameKitPdf,BI as geminiRetryWait,EI as geminiThinking,WI as imagePrompt,OI as isImageRequest,LC as loadSets,QC as nearestColor,DI as orderImageModels,NI as orderTextModels,FI as parityExtrasRun,TI as parityRun,nI as partColorCount,zC as poolJson,SC as previewMosaicExtras,aI as rebrickableBuiltIn,tI as rebrickableImport,eI as rebrickableInstall,rI as rebrickableWants,MC as rebuildMosaic,RC as rebuildMosaicExtras,ZC as searchColors,TC as setListJson,VC as setPartContext,FC as showBuildLevel,iI as studChoicesJson,lI as studPartName,jI as tweakImage};
