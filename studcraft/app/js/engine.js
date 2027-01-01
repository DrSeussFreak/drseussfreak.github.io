typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),l=arguments[2],u=l===void 0?t:l>>0,s=u<0?Math.max(t+u,0):Math.min(u,t);i<s;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var w=Math.imul,_7=ArrayBuffer.isView,_u=Math.clz32;X2(h7,"CharSequence"),X2(Ra,"Comparable"),S(c7,"Number"),X2(G3,"Sequence"),S(m7,o,o,o,[G3]),S(y7),l2(Cu),S(o4,"Char",o,o,[Ra]),X2(P1,"Collection"),X2(Sn,"Set",o,o,[P1]),X2(i2,"List",o,o,[P1]),X2(M3,"Entry"),X2(o0,"Map"),X2(Rn,"MutableIterable"),l2(Iu),S(W1,"Enum",o,o,[Ra]),l2(qu),S(e1,"Long",o,c7,[Ra]),X2(G1,"FunctionAdapter"),U1(fs,"Digit"),U1(_s,"Letter"),X2(F1,"Comparator"),U1(G7,"Unit"),S(p4,"AbstractCollection",o,o,[P1]),S(gn,"AbstractMutableCollection",o,p4,[P1,Rn]),S(c6,"IteratorImpl"),S(ps,"ListIteratorImpl",o,c6),S(A4,"AbstractMutableList",o,gn,[Rn,i2,P1]),X2(i3,"RandomAccess"),S(Cr,"SubList",o,A4,[i3]),S(W4,"AbstractMap",o,o,[o0]),S(Ir,"AbstractMutableMap",o,W4,[o0]),S(Ln,"AbstractMutableSet",o,gn,[Sn,Rn,P1]),l2(js),S(h2,"ArrayList",V,A4,[Rn,i2,P1,i3]),S(w4,"HashMap",y0,Ir,[o0]),S(L3,"HashMapKeys",o,Ln,[Sn,Rn,P1]),S(kn,"HashMapValues",o,gn,[P1,Rn]),S(pn,"HashMapEntrySetBase",o,Ln,[Sn,Rn,P1]),S($7,"HashMapEntrySet",o,pn),S(Ha),S(F3,"HashMapKeysDefault",o,Ln),S(Ka),S(O3,"HashMapValuesDefault",o,gn),S(e3,"HashSet",qr,Ln,[Sn,Rn,P1]),l2(Us),S(Fn,"Itr"),S(Z7,"KeysItr",o,Fn),S(Q7,"ValuesItr",o,Fn),S($a,"EntriesItr",o,Fn),S(d6,"EntryRef",o,o,[M3]);function ed(n){var r;n:{var t;if(O(n,P1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,l;if(i!=null&&O(i,M3)?l=this.v6(i):l=!1,!l){r=!1;break n}}r=!0}return r}X2(Xs,"InternalMap"),S(c2,"InternalHashMap",J7,o,[Xs]),S(Ar,"LinkedHashMap",x0,w4,[o0]),U1(Hs,"EmptyHolder"),S(On,"LinkedHashSet",xr,e3,[Sn,Rn,P1]),X2(Yt,"Continuation"),S(gi,"InterceptedCoroutine",o,o,[Yt]),S(D3,"CoroutineImpl",o,gi,[Yt]),U1(Pt,"CompletedContinuation",o,o,[Yt]),S(t9,o,o,D3),S(u3,"Exception",Vs,Error),S(g4,"RuntimeException",Ys,u3),S(St,"UnsupportedOperationException",l3,g4),S(Mr,"IllegalArgumentException",$s,g4),S(Rt,"NoSuchElementException",u2,g4),S(Tt,"IndexOutOfBoundsException",rv,g4),S(w6,"IllegalStateException",tv,g4),S(Lt,"ConcurrentModificationException",a9,g4),S(Ft,"ArithmeticException",iv,g4),S(Ot,"NumberFormatException",lv,Mr),S(Nt,"Error",sv,Error),S(mi,"NoWhenBranchMatchedException",i9,g4),S(bi,"NullPointerException",l9,g4),S(yi,"ClassCastException",u9,g4),S(Sr,"KClassImpl"),S(Ei,"PrimitiveKClassImpl",o,Sr),U1(fv,"NothingKClassImpl",o,Sr),X2(Ja,"KProperty1"),S(Ya,"CharacterCodingException",_v,u3),S(r4,"StringBuilder",L2,o,[h7]),l2(qi),S(bn,"Regex"),S(o9,"RegexOption",o,W1),S(k6,"MatchGroup"),X2(z9,"MatchNamedGroupCollection",o,o,[P1]),S(zt,o,o,p4,[z9]),S(x4,"AbstractList",o,p4,[i2]),S(xi,o,o,x4),S(p6),S(m6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(y6,"AbstractIterator"),S(Wt,"SubList",o,x4,[i3]),S(Ut,"IteratorImpl"),S(Iv,"ListIteratorImpl",o,Ut),l2(z3),S(Si),S(Ri),l2(xv),S(j6,"AbstractSet",o,p4,[Sn]),S(Xt,o,o,j6),S(Ht,o,o,p4),l2(Ti),l2(Sv),S(x2,"ArrayDeque",c9,A4),U1(Fi,"EmptyIterator"),U1(M4,"EmptyList",o,o,[i2,i3]),S(Nr,"IndexedValue"),S(m9,"IndexingIterable"),S(Oi,"IndexingIterator"),X2(Tv,"MapWithDefault",o,o,[o0]),U1(U4,"EmptyMap",o,o,[o0]),S(Ni,"IntIterator"),S(Di,"SequenceScope",o,o,o,[1]),S(W3,"SequenceBuilderIterator",W3,Di,[Yt],[1]),S(zi),S(Gi,"TransformingSequence",o,o,[G3]),S(Wi),S(Ui,"FilteringSequence",o,o,[G3]),X2(y9,"DropTakeSequence",o,o,[G3]),S(Xi),S(Jt,"DropSequence",o,o,[G3,y9]),U1(jn,"EmptySet",o,o,[Sn]),S(C9,o,o,y6),S(X4,"RingBuffer",o,x4,[i3]),Cw(E6,D3,o,[1]),U1(Hi,"ReverseOrderComparator",o,o,[F1]),U1(Ki,"NaturalOrderComparator",o,o,[F1]),S(B6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(Uv,"Key");function HC(n){}X2(ip,"ContinuationInterceptor"),U1(ee,"EmptyCoroutineContext"),S($i,"CoroutineSingletons",o,W1),S(Dr,"EnumEntriesList",o,x4,[i2,i3]),l2($v),S(f3,"IntProgression"),S(ln,"IntRange",o,f3),S(Ji,"IntProgressionIterator",o,Ni),l2(S9),U1(tf,"State"),S(r8,"LinesIterator"),S(t8),S(a8,"DelimitedRangesSequence",o,o,[G3]),S(D9,o,o,o,[G3]),S(se,"UnsafeLazyImpl"),U1(lf,"UNINITIALIZED_VALUE"),l2(sf),S(U3,"Failure"),S(e8,"NotImplementedError",e8,Nt),S(zr,"Pair"),S(j2,"Triple"),S(Zt,"BrickMarketplace",o,W1),S(h3,"MarketplaceQuote"),S(q6,"CostSuggestionActionType",o,W1),S(Wn,"CostSavingSuggestion"),S(A6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(X3,"MarketplaceCartBuilder"),S(x6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(M6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(Gr,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(H3,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(P6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(fe),U1(na,"MosaicConverterEngine"),S(l8,"MarketplaceCsvFormat",o,W1),U1(Un,"MosaicExporter"),S(J3,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(Y3,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(S6,"GeminiModelFailover",o,o,o,[2]),U1(t5,"ImageRequestParser"),S(s8,"AvailabilityTier",o,W1),S(R1,"BrickColor"),S(w3,"PalettePreset",o,W1),S(Y1,"BrickPartType",o,W1),S(ce,"BuildStyle",o,W1),l2(l_),S(T6,"BackingSystem",o,W1),S(v8,"RarityPreference",o,W1),U1(Bn,"BrickCatalog"),l2(I_),S(e4,"SizePreset"),S(H4,"MosaicConfig",H4),S(K4,"PlacedPiece"),S(Kn,"TechnicPinConnection"),S(B8,"ValidationSeverity",o,W1),S(N6,"ValidationCategory",o,W1),S(S4,"ValidationIssue"),S(la,"ValidationReport"),S(In,"PartBomLine"),S(rr,"StepFocusRegion"),S(ua,"PlacedBefore",o,j6),S(qn,"BuildStep"),S(sa,"PricingSummary"),S(tr,"MosaicResult"),S(C8,"PartCondition",o,W1),S(K2,"ByteSink",K2),U1(je,"Checksums"),S(fa,"Bits"),U1(q8,"Deflate"),U1(A8,"ZipArchive"),U1(O5,"PngEncoder"),S(z5,"EdgeMode",o,W1),S(W5,"ImageFit",o,W1),S(sn,"StudRect"),l2(eh),S($4,"EdgeBuffer",$4),S(oa,"SetStudStyle",o,W1),l2($5),S(G6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(J4,"BuildExtras",J4),U1(Ee,"ImageSharpen"),S(k3,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(Ur,"sam$kotlin_Comparator$0",o,o,[F1,G1]),l2(p3),S(da,"BuildLevel",o,W1),l2(el),S(Ce,"BuilderNoteChoice",o,W1),S(ul,"Swap"),S(sl,"SwapRow"),S(vl,"KeepRow"),S(L8,"Sizes"),S(Ie,"Family"),S(wa,"Option"),S(O8,"Item"),S(ga,"Ground"),S(Sh,"FNode"),S(D8,"WallNode"),S(X6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(H6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(Xr,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(Ae),U1(K6,"BuilderNotes"),S(xe,"SetShortageException",o,u3),S(hl,"SetPoolLine"),S(Gh,"SetContribution"),S(Wh,"SetBuildReport"),S(Uh,"SetFit"),S(cl,"StudPlan"),S($6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(ir,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(J6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(Y4,"ExtrasEngine"),U1(H8,"ConstrainedSolver"),U1(wl,"FramePartShapes"),S($8,"Part3D"),S(Hh,"Label"),S(Kh,"Picture"),S($h,"Mesh"),S(Y6,"DoubleList",Y6),S(Kr,"IntList",Kr),U1(pa,"FrameRender3D"),U1(J8,"FrameScene"),S(Mn,"PdfPageWriter"),U1(Z8,"PdfFont"),S(V8,"PageBuilder"),S(ma,"PartPictures",ma),S(rc,"FrameLine"),S(lc,"StepGroup"),S(Q6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(V6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(nt,"InstructionPdf"),U1(Pl,"MosaicRasterSize"),U1(Le,"BrickColorIds"),U1(Fe,"BrickColorQuery"),S(Ne,"MirrorMode",o,W1),S(M2,"MosaicEditSession"),S(at,"PixelImage"),U1(et,"ImageTweaks"),S(O0,"FramePiece"),S(ja,"KitLine"),S(m3,"Kit"),S(De),U1(B2,"MosaicFrame"),S(ze,"IndexedImage"),S(lt,"Painter"),S(ut,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(st,"MosaicRaster"),S(Dl,"PixelDesign"),S(Ea,"PixelDesignException",o,w6),S(Ul,"MiniJson"),S(ft,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(Ge),S(We),U1(or,"PixelDesignAi"),S(Ba,"Grid"),S(Ue,"Resolved"),S(Vr,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(ot,"PlateBacking"),S(_t,"ProExportKind",o,W1),U1(ht,"ExportText"),S(ct,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(y3,"LDrawModel"),U1($l,"StudioPackage"),U1(u7,"ProExports"),S($e,"RbColor"),l2(Fc),S(Je,"RbPart"),l2(Zl),S(hr,"RebrickableCatalog"),S(Dc,"ColorRow"),S(zc,"PartRow"),l2(Vl),S(dt,"sam$kotlin_Comparator$0",o,o,[F1,G1]),S(wt,"RebrickableImporter",wt),U1(ru,"Csv"),S(cr,"StudPart"),U1(E3,"Rebrickable"),U1(Q4,"StudParts"),S(iu,"MiniJson"),S(Uc,"SetPartInfo"),S(Xc,"SetColorInfo"),S(Hc,"MosaicSetInfo"),l2(lu),S(Kc,"SetCatalog"),U1(Ye,"SetLibrary"),S(C3,"PoolKey"),S(gt,"sam$kotlin_Comparator$0",o,o,[F1,G1]),l2(v7),S(Ze,"PiecePool"),S($c,"SetSuggestion"),S(a6,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(Aa,"SetSuggester"),S(dr,"PickABrickRegion",o,W1),S(f7,"Bitmap"),U1(Ve,"Color"),S(wr,"WebConfig"),S(kt,"sam$kotlin_Comparator$0",o,o,[F1,G1]),U1(O1,"WebBridge"),l2(ou),S(A3,"Json");function h7(){}function Ra(){}function c7(){}function id(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,l=n.length-1|0;if(i<=l)do{var u=i;if(i=i+1|0,s1(r,n[u]))return u}while(i<=l)}return-1}function ri(n){return n.length-1|0}function ld(n){return new ln(0,ud(n))}function ud(n){return n.length-1|0}function sd(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,vd(n,L2(),r,t,a,e,i,l).toString()}function vd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)Yv(r,h,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function fd(n){return new ln(0,hd(n))}function d7(n){return cd(n,V())}function od(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function hu(n){switch(n.length){case 0:return h0();case 1:return n4(n[0]);default:return dd(n)}}function cu(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,wd(n,L2(),r,t,a,e,i,l).toString()}function du(n){switch(n.length){case 0:return zn();case 1:return Xa(n[0]);default:return gd(n,V7(n.length))}}function wu(n){var r;switch(n.length){case 0:r=h0();break;case 1:r=n4(n[0]);break;default:var t=n.slice();r=_6(t);break}return r}function _d(n){switch(n.length){case 0:return zn();case 1:return Xa(n[0]);default:return gu(n,V7(n.length))}}function hd(n){return n.length-1|0}function cd(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,e!=null&&r.f(e)}return r}function dd(n){for(var r=y1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function wd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)u!=null?r.e(u(h)):r.e(h.toString());else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function gd(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function gu(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function kd(n,r){return pd(n,r)>=0}function ku(n){var r;switch(n.length){case 0:throw s2("Array is empty.");case 1:r=n[0];break;default:throw E1("Array has more than one element.")}return r}function pd(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function pu(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function n2(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,md(n,L2(),r,t,a,e,i,l).toString()}function md(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=n.j();n:for(;f.k();){var _=f.l();if(s=s+1|0,s>1&&r.e(t),i<0||s<=i)Yv(r,_,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function J2(n){if(n.m())throw s2("List is empty.");return n.n(0)}function Vn(n){if(O(n,P1)){var r;switch(n.o()){case 0:r=zn();break;case 1:var t;O(n,i2)?t=n.n(0):t=n.j().l(),r=Xa(t);break;default:r=ti(n,V7(n.o()));break}return r}return Jk(ti(n,xr()))}function dn(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw E1(u1(t))}if(r===0)return h0();if(O(n,P1)){if(r>=n.o())return r3(n);if(r===1)return n4(p7(n))}var a=0,e=y1(r),i=n.j();n:for(;i.k();){var l=i.l();if(e.f(l),a=a+1|0,a===r)break n}return k9(e)}function I0(n,r){if(O(n,P1)){if(n.o()<=1)return r3(n);var t=Br(n),a=qt(t)?t:d1();return Ow(a,r),_6(a)}var e=ai(n);return ws(e,r),e}function mu(n,r){return Ad(n,r,r,!0)}function l6(n){return r3(xd(n))}function Y2(n,r){if(O(r,P1)){var t=y1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=oi(n);return en(a,r),a}}function w7(n){if(n.m())throw s2("List is empty.");return n.n(Or(n))}function Ta(n){return n.m()?null:n.n(0)}function bu(n){return new m7(n)}function n3(n){if(O(n,P1)){if(n.o()<=1)return r3(n);var r=Br(n),t=qt(r)?r:d1();return Nw(t),_6(t)}var a=ai(n);return $w(a),a}function bd(n,r){var t=n.j();if(!t.k())throw u2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function yd(n,r){var t=n.j();if(!t.k())throw u2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)>0&&(a=e)}return a}function g7(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function yu(n){var r;if(O(n,P1)?r=n.o()<=1:r=!1,r)return r3(n);var t=ai(n);return Dw(t),t}function jd(n){return new m9(Rd(n))}function Ed(n){return I0(n,tp())}function k7(n){return oi(n)}function La(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function Bd(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw E1(u1(t))}if(r===0)return r3(n);var a;if(O(n,P1)){var e=n.o()-r|0;if(e<=0)return h0();if(e===1)return n4(Md(n));if(a=y1(e),O(n,i2)){if(O(n,i3)){var i=r,l=n.o();if(i<l)do{var u=i;i=i+1|0,a.f(n.n(u))}while(i<l)}else for(var s=n.q(r);s.k();){var f=s.l();a.f(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.f(c):_=_+1|0}return k9(a)}function p7(n){if(O(n,i2))return J2(n);var r=n.j();if(!r.k())throw s2("Collection is empty.");return r.l()}function Cd(n){if(O(n,i2))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function q2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Id(n,r){var t=Hk(r);if(t.m())return r3(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.f(i)}return a}function r3(n){if(O(n,P1)){var r;switch(n.o()){case 0:r=h0();break;case 1:var t;O(n,i2)?t=n.n(0):t=n.j().l(),r=n4(t);break;default:r=k7(n);break}return r}return k9(ai(n))}function qd(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function ti(n,r){for(var t=n.j();t.k();){var a=t.l();r.f(a)}return r}function ai(n){return O(n,P1)?k7(n):ti(n,V())}function Ad(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,Zk(r,t);var e;if(O(n,i3)?e=O(n,i2):e=!1,e){var i=n.o(),l=(i/t|0)+((i%t|0)===0?0:1)|0,u=y1(l),s=0;n:for(;0<=s&&s<i;){var f=m2(r,i-s|0);if(f<r&&!a)break n;var _=y1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var d=n.n(c+s|0);_.f(d)}while(h<f);u.f(_),s=s+t|0}return u}for(var g=V(),k=Qk(n.j(),r,t,a,!1);k.k();){var p=k.l();g.f(p)}return g}function xd(n){var r;return O(n,P1)?r=Ig(n):r=ti(n,xr()),r}function Md(n){if(O(n,i2))return w7(n);var r=n.j();if(!r.k())throw s2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function Pd(n){if(O(n,i2))return Sd(n);var r=n.j();if(!r.k())throw s2("Collection is empty.");var t=r.l();if(r.k())throw E1("Collection has more than one element.");return t}function Sd(n){var r;switch(n.o()){case 0:throw s2("List is empty.");case 1:r=n.n(0);break;default:throw E1("List has more than one element.")}return r}function m7(n){this.s_1=n}v(m7).j=function(){return this.s_1.j()};function Rd(n){return function(){return n.j()}}function z4(n,r){return r<=-2147483648?Jv().t_1:T3(n,r-1|0)}function b7(n,r){return ie.u(n,r,-1)}function m2(n,r){return n>r?r:n}function m0(n,r){return n<r?r:n}function u6(n,r){return n<r?r:n}function s6(n,r,t){if(r>t)throw E1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function L1(n,r,t){if(r>t)throw E1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function yt(n,r,t){if(r>t)throw E1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function t3(n,r){return _p(r>0,r),ie.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function ju(n,r){return new Gi(n,r)}function Td(n,r){return new Ui(n,!0,r)}function Ld(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw E1(u1(t))}var a;return r===0?a=n:O(n,y9)?a=n.y(r):a=new Jt(n,r),a}function Fd(n){var r=n.j();if(!r.k())return h0();var t=r.l();if(!r.k())return n4(t);var a=V();for(a.f(t);r.k();)a.f(r.l());return a}function Od(n,r){return Nd(new Gi(n,r))}function Eu(n){return new y7(n)}function Nd(n){var r=Dd(n,zd);return O(r,G3)?r:d1()}function Dd(n,r){return new Ui(n,!1,r)}function y7(n){this.z_1=n}v(y7).j=function(){return this.z_1.j()};function zd(n){return n==null}function nn(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw E1(u1(t))}return k4(n,0,m2(r,n.length))}function Gd(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw E1(u1(t))}return nn(n,m0(n.length-r|0,0))}function Wd(n){return B1(n)===1?U2(n,0):null}function KC(n){return n}function $C(n){return n}function Ud(n){var r=n&65535;return r}function R2(n,r){return n-r|0}function Xd(n,r){return R2(n.a1_1,r instanceof o4?r.a1_1:d1())}function Bu(n,r){return R7(n+r|0)}function jr(n,r){return n-r|0}function D2(n){return n}function Z2(n){return String.fromCharCode(n)}function Hd(n,r){return r instanceof o4?n===r.a1_1:!1}function Kd(n){return n}function Cu(){j7=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var j7;function $d(){return j7==null&&new Cu,j7}function o4(n){$d(),this.a1_1=n}v(o4).l1=function(n){return R2(this.a1_1,n)},v(o4).d=function(n){return Xd(this,n)},v(o4).toString=function(){return Z2(this.a1_1)},v(o4).equals=function(n){return Hd(this.a1_1,n)},v(o4).hashCode=function(){return Kd(this.a1_1)};function P1(){}function Sn(){}function i2(){}function M3(){}function o0(){}function Rn(){}function Iu(){}var Fa;function JC(){return Fa}function W1(n,r){this.x1_1=n,this.y1_1=r}v(W1).z1=function(n){return _2(this.y1_1,n.y1_1)},v(W1).d=function(n){return this.z1(n instanceof W1?n:d1())},v(W1).equals=function(n){return this===n},v(W1).hashCode=function(){return dw(this)},v(W1).toString=function(){return this.x1_1};function Q2(n){var r=n==null?null:u1(n);return r??"null"}function qu(){E7=this,this.a2_1=new e1(0,-2147483648),this.b2_1=new e1(-1,2147483647),this.c2_1=8,this.d2_1=64}var E7;function Jd(){return E7==null&&new qu,E7}function e1(n,r){Jd(),c7.call(this),this.e2_1=n,this.f2_1=r}v(e1).g2=function(n){return S3(this,n)},v(e1).d=function(n){return this.g2(n instanceof e1?n:d1())},v(e1).toString=function(){return ii(this,10)},v(e1).equals=function(n){var r;return n instanceof e1?r=tn(this,n):r=!1,r},v(e1).hashCode=function(){return tw(this)},v(e1).valueOf=function(){return G4(this)};function Yd(n){var r;return n<0?r=-n:r=n,r}function G1(){}function Er(n){var r="BooleanArray",t=Zd(Array(n),!1);return t.$type$=r,t}function Zd(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function _4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function B7(){return v6(),Au}var Au;function C7(){return v6(),xu}var xu,Qd;function Oa(){return v6(),Mu}var Mu;function I7(){return v6(),Pu}var Pu;function Su(){return v6(),Ru}var Ru;function Vd(n){return v6(),C7()[0]=n,new e1(Oa()[I7()],Oa()[Su()])}function r2(n){return v6(),(n|0)===n?X1(n):(C7()[0]=n,w(Oa()[Su()],31)+Oa()[I7()]|0)}var Tu;function v6(){Tu||(Tu=!0,Au=new ArrayBuffer(8),xu=new Float64Array(B7()),Qd=new Float32Array(B7()),Mu=new Int32Array(B7()),C7()[0]=-1,Pu=Oa()[0]!==0?1:0,Ru=1-I7()|0)}function P3(){return q0(),Lu}var Lu;function ei(){return q0(),Fu}var Fu;function Ou(){return q0(),Nu}var Nu;function nw(){return q0(),Du}var Du;function a3(){return q0(),zu}var zu;function Gu(){return q0(),Wu}var Wu,rw;function S3(n,r){if(q0(),tn(n,r))return 0;var t=wn(n),a=wn(r);return t&&!a?-1:!t&&a?1:wn(f6(n,r))?-1:1}function rn(n){return q0(),n.e2_1}function G4(n){return q0(),n.f2_1*4294967296+aw(n)}function ii(n,r){if(q0(),o6(n))return"0";if(wn(n))if(tn(n,a3())){var t=B0(r),a=c4(n,t),e=rn(f6(z2(a,t),n)),i=ii(a,r);return i+e.toString(r)}else return"-"+ii(h4(n),r);for(var l=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,u=jt(Math.pow(r,l)),s=n,f="";;){var _=c4(s,u),h=rn(f6(s,z2(_,u))),c=h.toString(r);if(s=_,o6(s))return c+f;for(;c.length<l;)c="0"+c;f=c+f}}function tn(n,r){return q0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function tw(n){return q0(),n.e2_1^n.f2_1}function B0(n){return q0(),new e1(n,n<0?-1:0)}function wn(n){return q0(),n.f2_1<0}function f6(n,r){return q0(),V2(n,h4(r))}function aw(n){return q0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function o6(n){return q0(),n.f2_1===0&&n.e2_1===0}function z2(n,r){if(q0(),o6(n))return P3();if(o6(r))return P3();if(tn(n,a3()))return Uu(r)?a3():P3();if(tn(r,a3()))return Uu(n)?a3():P3();if(wn(n)){var t;return wn(r)?t=z2(h4(n),h4(r)):t=h4(z2(h4(n),r)),t}else if(wn(r))return h4(z2(n,h4(r)));if(Xu(n,Gu())&&Xu(r,Gu()))return jt(G4(n)*G4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,l=n.e2_1&65535,u=r.f2_1>>>16|0,s=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,d=0,g=0;return g=g+w(l,_)|0,d=d+(g>>>16|0)|0,g=g&65535,d=d+w(i,_)|0,c=c+(d>>>16|0)|0,d=d&65535,d=d+w(l,f)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+w(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+w(l,s)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((w(a,_)+w(e,f)|0)+w(i,s)|0)+w(l,u)|0)|0,h=h&65535,new e1(d<<16|g,h<<16|c)}function h4(n){return q0(),V2(ew(n),new e1(1,0))}function jt(n){if(q0(),h6(n))return P3();if(n<=-9223372036854776e3)return a3();if(n+1>=9223372036854776e3)return nw();if(n<0)return h4(jt(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new e1(t,a)}function V2(n,r){q0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,l=r.f2_1>>>16|0,u=r.f2_1&65535,s=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,d=0;return d=d+(i+f|0)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+(e+s|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+u|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+l|0)|0,_=_&65535,new e1(c<<16|d,_<<16|h)}function Uu(n){return q0(),(n.e2_1&1)===1}function Xu(n,r){return q0(),S3(n,r)<0}function ew(n){return q0(),new e1(~n.e2_1,~n.f2_1)}function c4(n,r){if(q0(),o6(r))throw nv("division by zero");if(o6(n))return P3();if(tn(n,a3())){if(tn(r,ei())||tn(r,Ou()))return a3();if(tn(r,a3()))return ei();var t=Na(n,1),a=iw(c4(t,r),1);if(tn(a,P3()))return wn(r)?ei():Ou();var e=f6(n,z2(r,a));return V2(a,c4(e,r))}else if(tn(r,a3()))return P3();if(wn(n)){var i;return wn(r)?i=c4(h4(n),h4(r)):i=h4(c4(h4(n),r)),i}else if(wn(r))return h4(c4(n,h4(r)));for(var l=P3(),u=n;uw(u,r);){for(var s=G4(u)/G4(r),f=Math.max(1,Math.floor(s)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=jt(f),d=z2(c,r);wn(d)||lw(d,u);)f=f-h,c=jt(f),d=z2(c,r);o6(c)&&(c=ei()),l=V2(l,c),u=f6(u,d)}return l}function Na(n,r){q0();var t=r&63;return t===0?n:t<32?new e1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new e1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function iw(n,r){q0();var t=r&63;return t===0?n:t<32?new e1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new e1(0,n.e2_1<<(t-32|0))}function lw(n,r){return q0(),S3(n,r)>0}function uw(n,r){return q0(),S3(n,r)>=0}function Hu(n,r){return q0(),f6(n,z2(c4(n,r),r))}function Et(n,r){return q0(),new e1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function sw(n,r){return q0(),new e1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function li(n){q0();var r;return n instanceof e1?r=n:r=jt(n),r}function vw(n){return q0(),It(n)&&n.$type$==="LongArray"}function fw(n){return q0(),n!=null?vw(n):!1}var Ku;function q0(){if(!Ku){Ku=!0,Lu=B0(0),Fu=B0(1),Nu=B0(-1),Du=new e1(-1,2147483647),zu=new e1(0,-2147483648),Wu=B0(16777216);var n=Array;rw=new Ei(n,"LongArray",fw)}}function U2(n,r){var t;return q7(n)?t=A1(n,r):t=n.b(r),t}function q7(n){return typeof n=="string"}function A1(n,r){return n.charCodeAt(r)}function B1(n){var r;return q7(n)?r=n.length:r=n.a(),r}function R3(n,r,t){var a;return q7(n)?a=k4(n,r,t):a=n.c(r,t),a}function ow(n){return sd(n,", ","[","]",o,o,hw)}function $u(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!es(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var l=e;if(e=e+1|0,!s1(t[l],a[l]))return!1}while(e<i);return!0}function _w(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=w(t,31)+q1(r[i])|0}while(a<e);return t}function hw(n){return u1(n)}function _2(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=Ju(n,r):r instanceof e1?a=Ju(n,G4(r)):a=Yu(n,r),t=a;break;case"string":case"boolean":case"bigint":t=Yu(n,r);break;default:t=cw(n,r);break}return t}function Ju(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function Yu(n,r){return n<r?-1:n>r?1:0}function cw(n,r){return n.d(r)}function dw(n){return A7(n)}function n0(n){return n=n===o?null:n,Object.create(n)}function YC(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function A7(n){if(!("kotlinHashCodeValue$"in n)){var r=Zu(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function Zu(){return Math.random()*4294967296|0}function u1(n){var r;return n==null?r="null":es(n)?r="[...]":typeof n.toString!="function"?r=ww(n):r=n.toString(),r}function ww(n){return Object.prototype.toString.call(n)}function s1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(T7(n)&&T7(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!It(n.$bound)||!It(r.$bound))return!1;var i=n.$bound,l=r.$bound;return $u(i,l)}return n===r}function q1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():A7(n);break;case"function":t=T7(n)?gw(n):A7(n);break;case"number":t=r2(n);break;case"boolean":t=A2(n);break;case"string":t=b2(String(n));break;case"bigint":t=kw(n);break;case"symbol":t=pw(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function gw(n){var r=n.$flags;r=w(31,r)+q1(n.$id)|0;var t=w(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&It(e)){var i=e;r=w(31,r)+_w(i)|0}return r}function A2(n){return n?1231:1237}function b2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var l=n.charCodeAt(i);r=w(r,31)+l|0}while(i!==e);return r}function kw(n){var r=BigInt(32),t=BigInt(4294967295),a=Yd(n),e=0,i;n<0?i=-1:i=1;var l=i;n:for(;;){if(a==0)break n;var u=a&t,s=Number(u);e=w(31,e)+s|0,a=a>>r}return w(e,l)}function pw(n){var r=mw(n)?bw():yw(),t=r.get(n);if(t!==o)return t;var a=Zu();return r.set(n,a),a}function mw(n){return Symbol.keyFor(n)!=o}function bw(){return x7===o&&(x7=new Map),x7}function yw(){return M7===o&&(M7=new WeakMap),M7}var x7,M7;function ZC(n){var r="Should be lowered";throw Z0(u1(r))}function QC(n){var r="Should be lowered";throw Z0(u1(r))}function _0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function v(n){return n.prototype}function jw(n,r){var t;if(Qu(n)){var a;if(Qu(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function Qu(n){return n===o}function ui(n,r,t){P7(n,"message",jw(r,t)),P7(n,"cause",t),P7(n,"name",Object.getPrototypeOf(n).constructor.name)}function P7(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function Tn(){throw i9()}function Ew(){throw l9()}function d1(){throw u9()}function t2(n){var r;return n==null?Ew():r=n,r}function VC(){return ns()}function Vu(n,r,t,a,e,i){var l=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:l,defaultConstructor:t}}function S(n,r,t,a,e,i,l,u){var s="class";S7(s,n,r,t,a,e,i,l,u)}function S7(n,r,t,a,e,i,l,u,s){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=Vu(n,t,a,u,s,l);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var d=i[h];h=h+1|0,Object.assign(_,d.prototype),_[d.Symbol]=!0}n==="interface"&&(r.Symbol=ns())}function ns(){return"#__interface_"+Bw()}function Bw(){return Da===o&&(Da=0),Da=Da+1|0,Da}var Da;function U1(n,r,t,a,e,i,l,u){var s="object";S7(s,n,r,t,a,e,i,l,u)}function X2(n,r,t,a,e,i,l,u){var s="interface";S7(s,n,r,t,a,e,i,l,u)}function Cw(n,r,t,a){S(n,"Lambda",o,r,t,a,o,o)}function nI(n,r,t,a){S(n,"Coroutine",o,r,t,a,o,o)}function rI(n,r,t,a){S(n,"FunctionReference",o,r,t,a,o,o)}function l2(n,r,t,a){U1(n,"Companion",o,r,t,a,o,o)}function rs(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var l=n[0],u=new l.constructor(r);l.$type$!=null&&(u.$type$=l.$type$),r=0;var s=0,f=n.length-1|0;if(s<=f)do{var _=s;s=s+1|0;var h=n[_],c=0,d=h.length-1|0;if(c<=d)do{var g=c;c=c+1|0;var k=r;r=k+1|0,u[k]=h[g]}while(g!==d)}while(_!==f);return u}function d4(n){return n<<24>>24}function X1(n){var r;return n instanceof e1?r=rn(n):r=Iw(n),r}function Iw(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function qw(n){return n<<16>>16}function R7(n){var r=X1(n),t=qw(r);return Ud(t)}function T3(n,r){return new ln(n,r)}function Aw(){return Ct(),ts}var ts;function Bt(){return Ct(),Vu("class",o,o,o,o,o)}function si(n,r,t,a,e,i){return Ct(),a.get=a,a.set=e,a.callableName=n,xw(a,Mw(r,e),t)}function xw(n,r,t){Ct(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function Mw(n,r){return Ct(),Aw()[n][r==null?0:1]}function za(n,r,t,a,e,i){return Ct(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var as;function Ct(){if(!as){as=!0;var n=[Bt(),Bt()],r=[Bt(),Bt()];ts=[n,r,[Bt(),Bt()]]}}function es(n){return It(n)||_7(n)}function It(n){return Array.isArray(n)}function T7(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function O(n,r){return n[r.Symbol]===!0}function qt(n){var r;return It(n)?r=!n.$type$:r=!1,r}function Pw(n){var r;return typeof n=="number"?r=!0:r=n instanceof e1,r}function Ga(n){var r=typeof n;return r==="string"||r==="boolean"||Pw(n)||O(n,Ra)}function T2(n){return typeof n=="string"||O(n,h7)}function tI(){return Sw(),o}var o,is;function Sw(){is||(is=!0,o=void 0)}function Rw(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function Wa(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}var a=n.length,e;if(r<16||a<16)e=s9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function L7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}return Qg(n,r,null)}function Tw(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function F7(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}var a=n.length,e;if(r<16||a<16)e=s9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Lw(n){var r=void 0;n.sort(r)}function ls(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}var a=n.length,e;if(r<16||a<16)e=s9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Fw(n,r){return $u(n,r)}function O7(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function _6(n){return new h2(n)}function Ow(n,r){n.length>1&&Bs(n,r)}function Nw(n){n.length>1&&ng(n)}function At(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function N7(n,r,t){for(var a=new Int32Array(t),e=0,i=0,l=0,u=0,s=n.length;u<s;){var f=A1(n,u);u=u+1|0;var _=r[D2(f)];if(i=i|(_&31)<<l,_<32){var h=e;e=h+1|0,a[h]=i,i=0,l=0}else l=l+5|0}return a}function Dw(n){var r=(n.o()/2|0)-1|0;if(r<0)return G;var t=Or(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function us(n){return ss(n)>=0}function ss(n){var r=D2(n),t=vs(os().l2_1,r),a=r-os().l2_1[t]|0;return a<10?a:-1}function vs(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function fs(){D7=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var D7;function os(){return D7==null&&new fs,D7}function zw(n){return Gw(n)!==0}function Gw(n){var r=D2(n),t=vs(vi().m2_1,r),a=vi().m2_1[t],e=(a+vi().n2_1[t]|0)-1|0,i=vi().o2_1[t];if(r>e)return 0;var l=i&3;if(l===0){var u=2,s=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,s=s+(i>>u&127)|0,s>r)return 3;if(u=u+7|0,s=s+(i>>u&127)|0,s>r)return 0;u=u+7|0}while(f<=1);return 3}if(i<=7)return l;var h=r-a|0,c=i<=31?h%2|0:h;return i>>w(2,c)&3}function _s(){z7=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=B1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=A1(n,e);r[D2(i)]=e}while(t<=a);var l="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",u=N7(l,r,222),s=new Int32Array(u.length),f=0,_=u.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?s[h]=u[h]:s[h]=s[h-1|0]+u[h]|0}while(f<=_);this.m2_1=s;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=N7(c,r,222);var d="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=N7(d,r,222)}var z7;function vi(){return z7==null&&new _s,z7}function Ww(n){var r=D2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function F1(){}function Ua(n){for(var r=x0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),l=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,l)}return r}function h6(n){return n!==n}function Uw(n){var r;return n===0?r=0:r=1<<(31-_u(n)|0),r}function hs(n){return n===1/0||n===-1/0}function Xw(n){return Vd(n)}function Hw(n){return!hs(n)&&!h6(n)}function G7(){}v(G7).toString=function(){return"kotlin.Unit"};var G;function aI(){return G}function Br(n){var r;return n.toArray!==void 0?r=n.toArray():r=ds(n),r}function G0(n){return n<0&&Pk(),n}function y2(n,r,t,a,e){F0.j2(a,e,n.length);var i=e-a|0;if(F0.j2(t,t+i|0,r.length),_7(r)&&_7(n)){var l=n.subarray(a,e);r.set(l,t)}else if(n!==r||t<=a){var u=0;if(u<i)do{var s=u;u=u+1|0,r[t+s|0]=n[a+s|0]}while(u<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function cs(n,r){return r}function ds(n){return Sk(n)}function Kw(n,r){return Array(r)}function n4(n){var r=[n];return new h2(r)}function ws(n,r){ks(n,r)}function gs(n){return Gk([n])}function q4(n){return n<0&&Lk(),n}function Xa(n){return Yk([n])}function eI(n){return n}function $w(n){ks(n,Wv())}function ks(n,r){if(n.o()<=1)return G;var t=Br(n);Bs(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function gn(){p4.call(this)}v(gn).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.f(a)&&(r=!0)}return r},v(gn).toJSON=function(){return this.toArray()},v(gn).s2=function(){};function c6(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}v(c6).k=function(){return this.t2_1<this.v2_1.o()},v(c6).l=function(){if(!this.k())throw u2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},v(c6).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw Z0(u1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function ps(n,r){this.c3_1=n,c6.call(this,n),F0.d3(r,this.c3_1.o()),this.t2_1=r}function Cr(n,r,t){A4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,F0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}v(Cr).i3=function(n,r){F0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},v(Cr).n=function(n){return F0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},v(Cr).y2=function(n){F0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},v(Cr).k2=function(n,r){return F0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},v(Cr).o=function(){return this.h3_1},v(Cr).s2=function(){return this.f3_1.s2()};function A4(){gn.call(this),this.x2_1=0}v(A4).f=function(n){return this.s2(),this.i3(this.o(),n),!0},v(A4).j=function(){return new c6(this)},v(A4).r=function(n){return this.n1(n)>=0},v(A4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(A4).q=function(n){return new ps(this,n)},v(A4).o1=function(n,r){return new Cr(this,n,r)},v(A4).equals=function(n){return n===this?!0:n!=null&&O(n,i2)?F0.k3(this,n):!1},v(A4).hashCode=function(){return F0.l3(this)};function Ir(){W4.call(this),this.o3_1=null,this.p3_1=null}v(Ir).q3=function(){return new F3(this)},v(Ir).r3=function(){return new O3(this)},v(Ir).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},v(Ir).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},v(Ir).s2=function(){};function Ln(){gn.call(this)}v(Ln).equals=function(n){return n===this?!0:n!=null&&O(n,Sn)?Kt.v3(this,n):!1},v(Ln).hashCode=function(){return Kt.w3(this)};function ms(n){if(!(n>=0)){var r="capacity must be non-negative.";throw E1(u1(r))}return Array(n)}function fi(n,r,t){n.fill(null,r,t)}function bs(n,r){return L7(n,r)}function ys(n,r){n[r]=null}function js(){W7=this;var n=this,r=y1(0);r.i_1=!0,n.x3_1=r}var W7;function Es(){return W7==null&&new js,W7}function Jw(n){var r=[];return h2.call(n,r),n}function V(){return Jw(n0(v(h2)))}function Yw(n,r){var t=[];if(h2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw E1(u1(a))}return r}function y1(n){return Yw(n,n0(v(h2)))}function Zw(n,r){var t=Br(n);return h2.call(r,t),r}function oi(n){return Zw(n,n0(v(h2)))}function Qw(n,r){var t=n.o();return n.h_1.length=n.o()+r|0,t}function U7(n,r){return F0.j3(r,n.o()),r}function Vw(n,r){return F0.d3(r,n.o()),r}function h2(n){Es(),A4.call(this),this.h_1=n,this.i_1=!1}v(h2).y3=function(){return this.s2(),this.i_1=!0,this.o()>0?this:Es().x3_1},v(h2).o=function(){return this.h_1.length},v(h2).n=function(n){return this.h_1[U7(this,n)]},v(h2).k2=function(n,r){this.s2(),U7(this,n);var t=this.h_1[n];return this.h_1[n]=r,t},v(h2).f=function(n){return this.s2(),this.h_1.push(n),this.x2_1=this.x2_1+1|0,!0},v(h2).i3=function(n,r){this.s2(),this.h_1.splice(Vw(this,n),0,r),this.x2_1=this.x2_1+1|0},v(h2).p=function(n){if(this.s2(),n.m())return!1;for(var r=Qw(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=G0(i);this.h_1[r+l|0]=e}return this.x2_1=this.x2_1+1|0,!0},v(h2).y2=function(n){this.s2(),U7(this,n),this.x2_1=this.x2_1+1|0;var r;return n===Or(this)?r=this.h_1.pop():r=this.h_1.splice(n,1)[0],r},v(h2).z3=function(){this.s2();var n=this;n.h_1=[],this.x2_1=this.x2_1+1|0},v(h2).n1=function(n){return id(this.h_1,n)},v(h2).toString=function(){return ow(this.h_1)},v(h2).a4=function(){return[].slice.call(this.h_1)},v(h2).toArray=function(){return this.a4()},v(h2).s2=function(){if(this.i_1)throw l3()};var _i;function Bs(n,r){if(Cs()){var t=rg(r);n.sort(t)}else Is(n,0,ri(n),r)}function ng(n){if(Cs()){var r=tg;n.sort(r)}else Is(n,0,ri(n),Wv())}function Cs(){var n=_i;if(n!=null)return n;_i=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=ag;r.sort(e);var i=1,l=r.length;if(i<l)do{var u=i;i=i+1|0;var s=r[u-1|0],f=r[u];if((s&3)===(f&3)&&s>=f)return!1}while(i<l);return _i=!0,!0}function Is(n,r,t,a){var e=n.length,i=Array(e),l=X7(n,i,r,t,a);if(l!==n){var u=r;if(u<=t)do{var s=u;u=u+1|0,n[s]=l[s]}while(s!==t)}}function X7(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,l=X7(n,r,t,i,e),u=X7(n,r,i+1|0,a,e),s=l===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var d=l[f],g=u[_];e.compare(d,g)<=0?(s[c]=d,f=f+1|0):(s[c]=g,_=_+1|0)}else f<=i?(s[c]=l[f],f=f+1|0):(s[c]=u[_],_=_+1|0)}while(c!==a);return s}function rg(n){return function(r,t){return n.compare(r,t)}}function tg(n,r){return _2(n,r)}function ag(n,r){return(n&3)-(r&3)|0}function H7(n,r){return Ir.call(r),w4.call(r),r.f4_1=n,r}function qs(n){return H7(J7(),n),n}function y0(){return qs(n0(v(w4)))}function eg(n,r,t){return H7(Os(n,r),t),t}function As(n,r){return eg(n,1,r),r}function ig(n){return As(n,n0(v(w4)))}function xs(n,r){return H7(fg(n),r),r}function K7(n){return xs(n,n0(v(w4)))}v(w4).z3=function(){this.f4_1.z3()},v(w4).r1=function(n){return this.f4_1.h4(n)},v(w4).s1=function(n){return this.f4_1.s1(n)},v(w4).q3=function(){return new L3(this.f4_1)},v(w4).r3=function(){return new kn(this.f4_1)},v(w4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new $7(this.f4_1);this.g4_1=t,r=t}else r=n;return r},v(w4).t1=function(n){return this.f4_1.t1(n)},v(w4).r2=function(n,r){return this.f4_1.r2(n,r)},v(w4).o=function(){return this.f4_1.o()},v(w4).i4=function(n){return this.f4_1.i4(n)};function w4(){this.g4_1=null}function L3(n){Ln.call(this),this.j4_1=n}v(L3).o=function(){return this.j4_1.o()},v(L3).m=function(){return this.j4_1.o()===0},v(L3).r=function(n){return this.j4_1.h4(n)},v(L3).f=function(n){throw l3()},v(L3).p=function(n){throw l3()},v(L3).j=function(){return this.j4_1.k4()},v(L3).s2=function(){return this.j4_1.l4()};function kn(n){gn.call(this),this.m4_1=n}v(kn).o=function(){return this.m4_1.o()},v(kn).m=function(){return this.m4_1.o()===0},v(kn).n4=function(n){return this.m4_1.s1(n)},v(kn).r=function(n){return this.n4(n)},v(kn).o4=function(n){throw l3()},v(kn).f=function(n){return this.o4(n)},v(kn).p4=function(n){throw l3()},v(kn).p=function(n){return this.p4(n)},v(kn).j=function(){return this.m4_1.q4()},v(kn).s2=function(){return this.m4_1.l4()};function $7(n){pn.call(this,n)}v($7).j=function(){return this.s4_1.t4()};function pn(n){Ln.call(this),this.s4_1=n}v(pn).o=function(){return this.s4_1.o()},v(pn).m=function(){return this.s4_1.o()===0},v(pn).u4=function(n){return this.s4_1.w4(n)},v(pn).r=function(n){return n!=null&&O(n,M3)?this.u4(n!=null&&O(n,M3)?n:d1()):!1},v(pn).v4=function(n){throw l3()},v(pn).f=function(n){return this.v4(n!=null&&O(n,M3)?n:d1())},v(pn).p=function(n){throw l3()},v(pn).m1=function(n){return this.s4_1.x4(n)},v(pn).s2=function(){return this.s4_1.l4()};function Ha(n){this.y4_1=n}v(Ha).k=function(){return this.y4_1.k()},v(Ha).l=function(){return this.y4_1.l().p1()},v(Ha).w2=function(){return this.y4_1.w2()};function F3(n){Ln.call(this),this.z4_1=n}v(F3).a5=function(n){throw ki("Add is not supported on keys")},v(F3).f=function(n){return this.a5(n)},v(F3).h4=function(n){return this.z4_1.r1(n)},v(F3).r=function(n){return this.h4(n)},v(F3).j=function(){var n=this.z4_1.w1().j();return new Ha(n)},v(F3).o=function(){return this.z4_1.o()},v(F3).s2=function(){return this.z4_1.s2()};function Ka(n){this.b5_1=n}v(Ka).k=function(){return this.b5_1.k()},v(Ka).l=function(){return this.b5_1.l().q1()},v(Ka).w2=function(){return this.b5_1.w2()};function O3(n){gn.call(this),this.c5_1=n}v(O3).o4=function(n){throw ki("Add is not supported on values")},v(O3).f=function(n){return this.o4(n)},v(O3).n4=function(n){return this.c5_1.s1(n)},v(O3).r=function(n){return this.n4(n)},v(O3).j=function(){var n=this.c5_1.w1().j();return new Ka(n)},v(O3).o=function(){return this.c5_1.o()},v(O3).s2=function(){return this.c5_1.s2()};function hi(n,r){return Ln.call(r),e3.call(r),r.d5_1=n,r}function Ms(n){return hi(J7(),n),n}function qr(){return Ms(n0(v(e3)))}function lg(n,r){hi(Fs(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function Ps(n,r,t){return hi(Os(n,r),t),t}function ug(n,r){return Ps(n,1,r),r}function Ss(n){return ug(n,n0(v(e3)))}v(e3).f=function(n){return this.d5_1.r2(n,!0)==null},v(e3).r=function(n){return this.d5_1.h4(n)},v(e3).m=function(){return this.d5_1.o()===0},v(e3).j=function(){return this.d5_1.k4()},v(e3).o=function(){return this.d5_1.o()};function e3(){}function Rs(n,r){return Uw(w(m0(r,1),3))}function Ts(n,r){return _u(r)+1|0}function Ls(n){if(n.o5_1.l5_1!==n.q5_1)throw ev("The backing map has been modified after this entry was obtained.")}function sg(n){return ci(8,n),n}function J7(){return sg(n0(v(c2)))}function ci(n,r){return c2.call(r,ms(n),null,new Int32Array(n),new Int32Array(Rs(Mt,n)),2,0),r}function Fs(n){return ci(n,n0(v(c2)))}function vg(n,r){return ci(n.o(),r),r.i4(n),r}function fg(n){return vg(n,n0(v(c2)))}function og(n,r,t){if(ci(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw E1(u1(a))}return t}function Os(n,r){return og(n,r,n0(v(c2)))}function xt(n){return n.e5_1.length}function N3(n){return n.h5_1.length}function di(n){n.l5_1=n.l5_1+1|0}function Ns(n,r){_g(n,r)?zs(n,!0):hg(n,n.j5_1+r|0)}function _g(n,r){var t=xt(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(xt(n)/4|0)}function hg(n,r){if(r<0)throw Zs("too many elements");if(r>xt(n)){var t=F0.r5(xt(n),r);n.e5_1=bs(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:bs(e,t),n.g5_1=Wa(n.g5_1,t);var i=Rs(Mt,t);i>N3(n)&&Gs(n,i)}}function Ds(n){var r=n.f5_1;if(r!=null)return r;var t=ms(xt(n));return n.f5_1=t,t}function wi(n,r){return r==null?0:w(q1(r),-1640531527)>>>n.k5_1|0}function zs(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}fi(n.e5_1,a,n.j5_1),e==null||fi(e,a,n.j5_1),n.j5_1=a}function Gs(n,r){di(n),n.j5_1>n.m5_1&&zs(n,!1),n.h5_1=new Int32Array(r),n.k5_1=Ts(Mt,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!cg(n,a))throw Z0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function cg(n,r){for(var t=wi(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function Y7(n,r){for(var t=wi(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(s1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function dg(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&s1(t2(n.f5_1)[t],r))return t}return-1}function Ws(n,r){n.l4();n:for(;;)for(var t=wi(n,r),a=m2(w(n.i5_1,2),N3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=xt(n)){Ns(n,1);continue n}var l=n.j5_1;n.j5_1=l+1|0;var u=l;return n.e5_1[u]=r,n.g5_1[u]=t,n.h5_1[t]=u+1|0,n.m5_1=n.m5_1+1|0,di(n),e>n.i5_1&&(n.i5_1=e),u}if(s1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){Gs(n,w(N3(n),2));continue n}var s=t;t=s-1|0,s===0&&(t=N3(n)-1|0)}}function wg(n,r){ys(n.e5_1,r);var t=n.f5_1;t==null||ys(t,r),gg(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,di(n)}function gg(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0);var l=n.h5_1[t];if(e=e+1|0,e>n.i5_1||l===0)return n.h5_1[a]=0,G;var u=wi(n,n.e5_1[l-1|0]);((u-t|0)&(N3(n)-1|0))>=e&&(n.h5_1[a]=l,n.g5_1[l-1|0]=a,a=t,e=0)}}function kg(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function pg(n,r){var t=Ws(n,r.p1()),a=Ds(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return s1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function mg(n,r){if(r.m())return!1;Ns(n,r.o());for(var t=r.j(),a=!1;t.k();)pg(n,t.l())&&(a=!0);return a}function Us(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var Mt;function iI(){return Mt}function Fn(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}v(Fn).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},v(Fn).k=function(){return this.x5_1<this.w5_1.j5_1},v(Fn).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw Z0(u1(n))}this.w5_1.l4(),wg(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},v(Fn).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw a9()};function Z7(n){Fn.call(this,n)}v(Z7).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw u2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function Q7(n){Fn.call(this,n)}v(Q7).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw u2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=t2(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function $a(n){Fn.call(this,n)}v($a).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw u2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new d6(this.w5_1,this.y5_1);return this.a6(),t},v($a).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw u2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:q1(t),e=a??0,i=t2(this.w5_1.f5_1)[this.y5_1],l=i==null?null:q1(i),u=e^(l??0);return this.a6(),u},v($a).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw u2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];s1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=t2(this.w5_1.f5_1)[this.y5_1];s1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function d6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}v(d6).p1=function(){return Ls(this),this.o5_1.e5_1[this.p5_1]},v(d6).q1=function(){return Ls(this),t2(this.o5_1.f5_1)[this.p5_1]},v(d6).equals=function(n){var r,t;return n!=null&&O(n,M3)?t=s1(n.p1(),this.p1()):t=!1,t?r=s1(n.q1(),this.q1()):r=!1,r},v(d6).hashCode=function(){var n=this.p1(),r=n==null?null:q1(n),t=r??0,a=this.q1(),e=a==null?null:q1(a);return t^(e??0)},v(d6).toString=function(){return Q2(this.p1())+"="+Q2(this.q1())};function c2(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=Ts(Mt,N3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}v(c2).o=function(){return this.m5_1},v(c2).u6=function(){this.l4(),this.n5_1=!0},v(c2).s1=function(n){return dg(this,n)>=0},v(c2).t1=function(n){var r=Y7(this,n);return r<0?null:t2(this.f5_1)[r]},v(c2).h4=function(n){return Y7(this,n)>=0},v(c2).r2=function(n,r){var t=Ws(this,n),a=Ds(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},v(c2).i4=function(n){this.l4(),mg(this,n.w1())},v(c2).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);fi(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||fi(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,di(this)},v(c2).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&O(n,o0)?t=kg(this,n):t=!1,r=t}return r},v(c2).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},v(c2).toString=function(){var n=Rr(2+w(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},v(c2).l4=function(){if(this.n5_1)throw l3()},v(c2).w4=function(n){var r=Y7(this,n.p1());return r<0?!1:s1(t2(this.f5_1)[r],n.q1())},v(c2).v6=function(n){return this.w4(O(n,M3)?n:d1())},v(c2).k4=function(){return new Z7(this)},v(c2).q4=function(){return new Q7(this)},v(c2).t4=function(){return new $a(this)};function Xs(){}function bg(n){return qs(n),Ar.call(n),n}function x0(){return bg(n0(v(Ar)))}function yg(n,r){return As(n,r),Ar.call(r),r}function mn(n){return yg(n,n0(v(Ar)))}function jg(n,r){return xs(n,r),Ar.call(r),r}function Eg(n){return jg(n,n0(v(Ar)))}v(Ar).s2=function(){return this.f4_1.l4()};function Ar(){}function Bg(n){return Ms(n),On.call(n),n}function xr(){return Bg(n0(v(On)))}function Cg(n,r){return lg(n,r),On.call(r),r}function Ig(n){return Cg(n,n0(v(On)))}function qg(n,r,t){return Ps(n,r,t),On.call(t),t}function Ag(n,r){return qg(n,1,r),r}function V7(n){return Ag(n,n0(v(On)))}function xg(n,r){return hi(n,r),On.call(r),r}function Mg(n){return xg(n,n0(v(On)))}function Hs(){n9=this;var n=this,r=Fs(0);r.u6(),n.c7_1=Mg(r)}var n9;function Pg(){return n9==null&&new Hs,n9}v(On).y3=function(){return this.d5_1.u6(),this.o()>0?this:Pg().c7_1},v(On).s2=function(){return this.d5_1.l4()};function On(){}function i3(){}function D3(n){gi.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}v(D3).m7=function(){return t2(this.l7_1)},v(D3).n7=function(n){for(var r=this,t=uf(n)?null:n,a=Rp(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===C6())return G;t=i,a=null}catch(c){var l=c;t=null,a=l}e.q7();var u=t2(e.f7_1);if(u instanceof D3)r=u;else{if(a!=null){var s=a,f=ff(s);u.r7(f)}else{var _=t,h=_;u.r7(h)}return G}}},v(D3).r7=function(n){return this.n7(n)};function Pt(){}v(Pt).m7=function(){var n="This continuation is already complete";throw Z0(u1(n))},v(Pt).n7=function(n){var r="This continuation is already complete";throw Z0(u1(r))},v(Pt).r7=function(n){return this.n7(n)},v(Pt).toString=function(){return"This continuation is already complete"};var r9;function lI(){return r9}function gi(){this.p7_1=null}v(gi).q7=function(){var n=this.p7_1;n!=null&&n!==this&&t2(this.m7().s7(A9)).t7(n),this.p7_1=r9};function Sg(n,r,t){return new t9(t,n,r,t)}function uI(n,r,t){throw new e8("It is intrinsic method")}function t9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,D3.call(this,O(n,Yt)?n:d1())}v(t9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function Rg(n){return Nn(n),St.call(n),n}function l3(){var n=Rg(n0(v(St)));return _0(n,l3),n}function Tg(n,r){return Pr(n,r),St.call(r),r}function ki(n){var r=Tg(n,n0(v(St)));return _0(r,ki),r}function St(){_0(this,St)}function Ks(n){return Nn(n),Mr.call(n),n}function $s(){var n=Ks(n0(v(Mr)));return _0(n,$s),n}function Js(n,r){return Pr(n,r),Mr.call(r),r}function E1(n){var r=Js(n,n0(v(Mr)));return _0(r,E1),r}function Mr(){_0(this,Mr)}function Nn(n){return Qs(n),g4.call(n),n}function Ys(){var n=Nn(n0(v(g4)));return _0(n,Ys),n}function Pr(n,r){return pi(n,r),g4.call(r),r}function Zs(n){var r=Pr(n,n0(v(g4)));return _0(r,Zs),r}function g4(){_0(this,g4)}function Qs(n){return ui(n),u3.call(n),n}function Vs(){var n=Qs(n0(v(u3)));return _0(n,Vs),n}function pi(n,r){return ui(r,n),u3.call(r),r}function nv(n){var r=pi(n,n0(v(u3)));return _0(r,nv),r}function u3(){_0(this,u3)}function Lg(n){return Nn(n),Rt.call(n),n}function u2(){var n=Lg(n0(v(Rt)));return _0(n,u2),n}function Fg(n,r){return Pr(n,r),Rt.call(r),r}function s2(n){var r=Fg(n,n0(v(Rt)));return _0(r,s2),r}function Rt(){_0(this,Rt)}function Og(n){return Nn(n),Tt.call(n),n}function rv(){var n=Og(n0(v(Tt)));return _0(n,rv),n}function Ng(n,r){return Pr(n,r),Tt.call(r),r}function Dn(n){var r=Ng(n,n0(v(Tt)));return _0(r,Dn),r}function Tt(){_0(this,Tt)}function Dg(n){return Nn(n),w6.call(n),n}function tv(){var n=Dg(n0(v(w6)));return _0(n,tv),n}function av(n,r){return Pr(n,r),w6.call(r),r}function Z0(n){var r=av(n,n0(v(w6)));return _0(r,Z0),r}function w6(){_0(this,w6)}function zg(n){return Nn(n),Lt.call(n),n}function a9(){var n=zg(n0(v(Lt)));return _0(n,a9),n}function Gg(n,r){return Pr(n,r),Lt.call(r),r}function ev(n){var r=Gg(n,n0(v(Lt)));return _0(r,ev),r}function Lt(){_0(this,Lt)}function Wg(n){return Nn(n),Ft.call(n),n}function iv(){var n=Wg(n0(v(Ft)));return _0(n,iv),n}function Ug(n,r){return Pr(n,r),Ft.call(r),r}function e9(n){var r=Ug(n,n0(v(Ft)));return _0(r,e9),r}function Ft(){_0(this,Ft)}function Xg(n){return Ks(n),Ot.call(n),n}function lv(){var n=Xg(n0(v(Ot)));return _0(n,lv),n}function Hg(n,r){return Js(n,r),Ot.call(r),r}function uv(n){var r=Hg(n,n0(v(Ot)));return _0(r,uv),r}function Ot(){_0(this,Ot)}function Kg(n){return ui(n),Nt.call(n),n}function sv(){var n=Kg(n0(v(Nt)));return _0(n,sv),n}function $g(n,r){return ui(r,n),Nt.call(r),r}function Nt(){_0(this,Nt)}function Jg(n){return Nn(n),mi.call(n),n}function i9(){var n=Jg(n0(v(mi)));return _0(n,i9),n}function mi(){_0(this,mi)}function Yg(n){return Nn(n),bi.call(n),n}function l9(){var n=Yg(n0(v(bi)));return _0(n,l9),n}function bi(){_0(this,bi)}function Zg(n){return Nn(n),yi.call(n),n}function u9(){var n=Zg(n0(v(yi)));return _0(n,u9),n}function yi(){_0(this,yi)}function s9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var l=e,u=e;e=u+1|0,i[l]=n[u]}return r}function Qg(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function ji(n){return new se(n)}function L0(n){var r;if(h6(n))throw E1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=X1(Math.round(n)),r}function vv(n){return n<0?-n|0:n}function Vg(n){var r;if(h6(n))throw E1("Cannot round NaN value.");return n>G4(new e1(-1,2147483647))?r=new e1(-1,2147483647):n<G4(new e1(0,-2147483648))?r=new e1(0,-2147483648):r=li(Math.round(n)),r}function Ei(n,r,t){Sr.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}v(Ei).l8=function(){return this.i8_1},v(Ei).m8=function(){return this.j8_1};function Sr(){}v(Sr).equals=function(n){var r;return n instanceof fv?r=!1:n instanceof Sr?r=s1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},v(Sr).hashCode=function(){var n=this.m8(),r=n==null?null:b2(n);return r??0},v(Sr).toString=function(){return"class "+this.m8()};function fv(){}function Ja(){}function ov(n){n.lastIndex=0}function nk(n){return Ya.call(n,null),n}function _v(){var n=nk(n0(v(Ya)));return _0(n,_v),n}function Ya(n){pi(n,this),_0(this,Ya)}function rk(n,r){return hv(r),r}function Rr(n){return rk(n,n0(v(r4)))}function hv(n){return r4.call(n,""),n}function L2(){return hv(n0(v(r4)))}function r4(n){this.q6_1=n}v(r4).a=function(){return this.q6_1.length},v(r4).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(B1(r)-1|0))t=U2(r,n);else throw Dn("index: "+n+", length: "+this.a()+"}");return t},v(r4).c=function(n,r){return k4(this.q6_1,n,r)},v(r4).t6=function(n){return this.q6_1=this.q6_1+Z2(n),this},v(r4).e=function(n){return this.q6_1=this.q6_1+Q2(n),this},v(r4).n8=function(n,r,t){return this.o8(n??"null",r,t)},v(r4).r6=function(n){return this.q6_1=this.q6_1+Q2(n),this},v(r4).p8=function(n){return this.q6_1=this.q6_1+n,this},v(r4).q8=function(n){return this.s6(n.toString())},v(r4).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},v(r4).toString=function(){return this.q6_1},v(r4).r8=function(){return this.q6_1="",this},v(r4).o8=function(n,r,t){var a=u1(n);return F0.s8(r,t,a.length),this.q6_1=this.q6_1+k4(a,r,t),this};function Bi(n){var r=Z2(n).toUpperCase();return r.length>1?n:A1(r,0)}function tk(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:R2(n,128)<0?!1:us(n)||zw(n)}function Ci(n){return Ww(n)}function cv(n){return 48<=n&&n<=57?!0:R2(n,128)<0?!1:us(n)}function ak(n,r){return ii(n,Za(r))}function Za(n){if(!(2<=n&&n<=36))throw E1("radix "+n+" was not in valid range 2..36");return n}function dv(n){var r=+n,t;return h6(r)&&!kv(n)||r===0&&n8(n)?t=null:t=r,t}function wv(n){var r=Q0(n),t;return r==null?Qi(n):t=r,t}function Dt(n){var r=+n;return(h6(r)&&!kv(n)||r===0&&n8(n))&&Qi(n),r}function g6(n,r){return n.toString(Za(r))}function Ii(n,r){var t=Zi(n,r),a;return t==null?Qi(n):a=t,a}function gv(n){var r=wp(n),t;return r==null?Qi(n):t=r,t}function kv(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function v9(n,r){var t=R2(n,48)>=0&&R2(n,57)<=0?jr(n,48):R2(n,65)>=0&&R2(n,90)<=0?jr(n,65)+10|0:R2(n,97)>=0&&R2(n,122)<=0?jr(n,97)+10|0:R2(n,128)<0?-1:R2(n,65313)>=0&&R2(n,65338)<=0?jr(n,65313)+10|0:R2(n,65345)>=0&&R2(n,65370)<=0?jr(n,65345)+10|0:ss(n);return t>=r?-1:t}function ek(n,r,t){return bn.call(t,n,Xa(r)),t}function Tr(n,r){return ek(n,r,n0(v(bn)))}function ik(n,r){return bn.call(r,n,zn()),r}function an(n){return ik(n,n0(v(bn)))}function qi(){f9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}v(qi).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},v(qi).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var f9;function Ai(){return f9==null&&new qi,f9}function lk(n){return function(r){return fk(r,n)}}function bn(n,r){Ai(),this.y8_1=n,this.z8_1=Vn(r),this.a9_1=new RegExp(n,vk(r,"gu")),this.b9_1=null,this.c9_1=null}v(bn).d9=function(n){ov(this.a9_1);var r=this.a9_1.exec(u1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===B1(n)},v(bn).e9=function(n){return ov(this.a9_1),this.a9_1.test(u1(n))},v(bn).f9=function(n,r){if(r<0||r>B1(n))throw Dn("Start index out of bounds: "+r+", input length: "+B1(n));return bv(this.a9_1,u1(n),r,this.a9_1)},v(bn).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},v(bn).h9=function(n,r){if(!o3(r,92)&&!o3(r,36)){var t=u1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,lk(r))},v(bn).i9=function(n,r){var t=this.g9(n);if(t==null)return u1(n);var a=0,e=B1(n),i=Rr(e);do{var l=t2(t);i.n8(n,a,l.j9().n9()),i.e(r(l)),a=l.j9().o9()+1|0,t=l.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},v(bn).toString=function(){return this.a9_1.toString()};var pv;function uk(){if(pv)return G;pv=!0,mv=new o9("IGNORE_CASE",0,"i"),sk=new o9("MULTILINE",1,"m")}var mv,sk;function o9(n,r,t){W1.call(this,n,r),this.r9_1=t}function k6(n){this.s9_1=n}v(k6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},v(k6).hashCode=function(){return b2(this.s9_1)},v(k6).equals=function(n){return this===n?!0:!(!(n instanceof k6)||this.s9_1!==n.s9_1)};function vk(n,r){return n2(n,"",r,o,o,o,ck)}function bv(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=T3(e.index,n.lastIndex-1|0);return new p6(i,e,a,r)}function fk(n,r){for(var t=0,a=L2();t<r.length;){var e=t;t=e+1|0;var i=A1(r,e);if(i===92){if(t===r.length)throw E1("The Char to be escaped is missing");var l=t;t=l+1|0,a.t6(A1(r,l))}else if(i===36){if(t===r.length)throw E1("Capturing group index is missing");if(A1(r,t)===123){t=t+1|0;var u=ok(r,t);if(t===u)throw E1("Named capturing group reference should have a non-empty name");if(u===r.length||A1(r,u)!==125)throw E1("Named capturing group reference is missing trailing '}'");var s=k4(r,t,u),f=_k(n.t9(),s),_=f==null?null:f.s9_1;a.s6(_??""),t=u+1|0}else{var h=A1(r,t);if(!(48<=h&&h<=57))throw E1("Invalid capturing group reference");var c=n.t9(),d=hk(r,t,c.o()),g=wv(k4(r,t,d));if(g>=c.o())throw Dn("Group with index "+g+" does not exist");var k=c.n(g),p=k==null?null:k.s9_1;a.s6(p??""),t=d}}else a.t6(i)}return a.toString()}function ok(n,r){var t=r;n:for(;t<n.length;){if(A1(n,t)===125)break n;t=t+1|0}return t}function _k(n,r){var t=O(n,z9)?n:null,a;if(t==null)throw ki("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function hk(n,r,t){var a=r+1|0,e=jr(A1(n,r),48);n:for(;;){var i;if(a<n.length){var l=A1(n,a);i=48<=l?l<=57:!1}else i=!1;if(!i)break n;var u=w(e,10)+jr(A1(n,a),48)|0;if(0<=u&&u<t)e=u,a=a+1|0;else break n}return a}function ck(n){return n.r9_1}function dk(n){return function(r){return n.n(r)}}function wk(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function gk(n,r){if(r<_3(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function zt(n,r){this.v9_1=n,this.w9_1=r,p4.call(this)}v(zt).o=function(){return this.v9_1.length},v(zt).j=function(){var n=bu(re(this));return ju(n,dk(this)).j()},v(zt).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new k6(r),t},v(zt).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw E1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!wk(this.w9_1,a,n))throw E1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new k6(e!=null&&typeof e=="string"?e:d1()),i};function xi(n){this.ea_1=n,x4.call(this)}v(xi).o=function(){return this.ea_1.length},v(xi).n=function(n){var r=this.ea_1[n];return r??""};function p6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new zt(r,this),this.z9_1=null}v(p6).j9=function(){return this.x9_1},v(p6).q1=function(){var n=this.ba_1[0];return t2(n)},v(p6).t9=function(){return this.y9_1},v(p6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new xi(this.ba_1)}return t2(this.z9_1)},v(p6).l=function(){return bv(this.ca_1,this.da_1,this.aa_1.m()?gk(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function Lr(){return uk(),mv}var kk;function k4(n,r,t){return Qa(),n.substring(r,t)}function Mi(n,r){return Qa(),n.substring(r)}function pk(n,r,t){if(t=t===o?!1:t,Qa(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var l=0;if(l<i)do{var u=l;l=l+1|0;var s=A1(n,u),f=A1(r,u);if(s!==f&&(s=Bi(s),f=Bi(f),s!==f)){var _=s,h=Z2(_).toLowerCase();s=A1(h,0);var c=f,d=Z2(c).toLowerCase();if(f=A1(d,0),s!==f)return R2(s,f)}}while(l<i);return a-e|0}else return _2(n,r)}function Gt(n){return Qa(),jk(n,0,n.length,!1)}function m6(n){this.ga_1=n}v(m6).ha=function(n,r){return this.ga_1(n,r)},v(m6).compare=function(n,r){return this.ha(n,r)},v(m6).h2=function(){return this.ga_1},v(m6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(m6).hashCode=function(){return q1(this.h2())};function mk(n,r){return Qa(),pk(n,r,!0)}var yv;function Qa(){if(!yv){yv=!0;var n=mk;kk=new m6(n)}}function b6(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ai().w8(r),a?"gui":"gu"),i=Ai().x8(t);return n.replace(e,i)}function s3(n,r,t){return t=t===o?!1:t,t?ne(n,0,r,0,r.length,t):n.startsWith(r,0)}function Va(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var l=A1(n,i),u=A1(r,i);if(!Yi(l,u,t))return!1}while(a<e);return!0}function bk(n,r,t,a){return a=a===o?!1:a,a?ne(n,t,r,0,r.length,a):n.startsWith(r,t)}function _9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(Ai().w8(Z2(r)),a?"gui":"gu"),i=Z2(t);return n.replace(e,i)}function yk(n,r,t){return t=t===o?!1:t,t?ne(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function ne(n,r,t,a,e,i){return i=i===o?!1:i,ue(n,r,t,a,e,i)}function h9(){return Pi(),jv}var jv;function jk(n,r,t,a){if(Pi(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw E1(u1(e))}for(var i=new Int8Array(w(t-r|0,3)),l=0,u=r;u<t;){var s=u;u=s+1|0;var f=A1(n,s),_=D2(f);if(_<128){var h=l;l=h+1|0,i[h]=d4(_)}else if(_<2048){var c=l;l=c+1|0,i[c]=d4(_>>6|192);var d=l;l=d+1|0,i[d]=d4(_&63|128)}else if(_<55296||_>=57344){var g=l;l=g+1|0,i[g]=d4(_>>12|224);var k=l;l=k+1|0,i[k]=d4(_>>6&63|128);var p=l;l=p+1|0,i[p]=d4(_&63|128)}else{var m=Ek(n,_,u,t,a);if(m<=0){var b=l;l=b+1|0,i[b]=h9()[0];var y=l;l=y+1|0,i[y]=h9()[1];var B=l;l=B+1|0,i[B]=h9()[2]}else{var E=l;l=E+1|0,i[E]=d4(m>>18|240);var C=l;l=C+1|0,i[C]=d4(m>>12&63|128);var I=l;l=I+1|0,i[I]=d4(m>>6&63|128);var A=l;l=A+1|0,i[A]=d4(m&63|128),u=u+1|0}}}return i.length===l?i:F7(i,l)}function Ek(n,r,t,a,e){if(Pi(),!(55296<=r&&r<=56319)||t>=a)return Ev(0,t,e);var i=A1(n,t),l=D2(i);return 56320<=l&&l<=57343?65536+((r&1023)<<10)|0|l&1023:Ev(0,t,e)}function Ev(n,r,t){if(Pi(),t)throw new Ya("Malformed sequence starting at "+(r-1|0));return-n|0}var Bv;function Pi(){Bv||(Bv=!0,jv=new Int8Array([-17,-65,-67]))}function Bk(n){return function(r){return r===n?"(this Collection)":Q2(r)}}function p4(){}v(p4).r=function(n){var r;n:{var t;if(O(this,P1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=!0;break n}}r=!1}return r},v(p4).m1=function(n){var r;n:{var t;if(O(n,P1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},v(p4).m=function(){return this.o()===0},v(p4).toString=function(){return n2(this,", ","[","]",o,o,Bk(this))},v(p4).toArray=function(){return ds(this)};function Cv(n){return n.ia_1=3,n.ka(),n.ia_1===1}function y6(){this.ia_1=0,this.ja_1=null}v(y6).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=Cv(this);break;default:throw E1("hasNext called when the iterator is in the FAILED state.")}return n},v(y6).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!Cv(this))throw u2();return this.ia_1=0,this.ja_1},v(y6).la=function(n){this.ja_1=n,this.ia_1=1},v(y6).ma=function(){this.ia_1=2};function Wt(n,r,t){x4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,F0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}v(Wt).n=function(n){return F0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},v(Wt).o=function(){return this.pa_1},v(Wt).o1=function(n,r){return F0.j2(n,r,this.pa_1),new Wt(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function Ut(n){this.ra_1=n,this.qa_1=0}v(Ut).k=function(){return this.qa_1<this.ra_1.o()},v(Ut).l=function(){if(!this.k())throw u2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function Iv(n,r){this.ua_1=n,Ut.call(this,n),F0.d3(r,this.ua_1.o()),this.qa_1=r}function z3(){this.i2_1=2147483639}v(z3).j3=function(n,r){if(n<0||n>=r)throw Dn("index: "+n+", size: "+r)},v(z3).d3=function(n,r){if(n<0||n>r)throw Dn("index: "+n+", size: "+r)},v(z3).j2=function(n,r,t){if(n<0||r>t)throw Dn("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw E1("fromIndex: "+n+" > toIndex: "+r)},v(z3).s8=function(n,r,t){if(n<0||r>t)throw Dn("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw E1("startIndex: "+n+" > endIndex: "+r)},v(z3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},v(z3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=w(31,r),i=a==null?null:q1(a);r=e+(i??0)|0}return r},v(z3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!s1(e,i))return!1}return!0};var F0;function sI(){return F0}function x4(){p4.call(this)}v(x4).j=function(){return new Ut(this)},v(x4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(x4).q=function(n){return new Iv(this,n)},v(x4).o1=function(n,r){return new Wt(this,n,r)},v(x4).equals=function(n){return n===this?!0:n!=null&&O(n,i2)?F0.k3(this,n):!1},v(x4).hashCode=function(){return F0.l3(this)};function Si(n){this.va_1=n}v(Si).k=function(){return this.va_1.k()},v(Si).l=function(){return this.va_1.l().p1()};function Ri(n){this.wa_1=n}v(Ri).k=function(){return this.wa_1.k()},v(Ri).l=function(){return this.wa_1.l().q1()};function Ck(n,r){return qv(n,r.p1())+"="+qv(n,r.q1())}function qv(n,r){return r===n?"(this Map)":Q2(r)}function Av(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(s1(i.p1(),r)){a=i;break n}}a=null}return a}function xv(){}var Mv;function vI(){return Mv}function Xt(n){this.xa_1=n,j6.call(this)}v(Xt).h4=function(n){return this.xa_1.r1(n)},v(Xt).r=function(n){return this.h4(n)},v(Xt).j=function(){var n=this.xa_1.w1().j();return new Si(n)},v(Xt).o=function(){return this.xa_1.o()};function Ik(n){return function(r){return Ck(n,r)}}function Ht(n){this.ya_1=n,p4.call(this)}v(Ht).n4=function(n){return this.ya_1.s1(n)},v(Ht).r=function(n){return this.n4(n)},v(Ht).j=function(){var n=this.ya_1.w1().j();return new Ri(n)},v(Ht).o=function(){return this.ya_1.o()};function W4(){this.s3_1=null,this.t3_1=null}v(W4).r1=function(n){return Av(this,n)!=null},v(W4).s1=function(n){var r=this.w1(),t;n:{var a;if(O(r,P1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(s1(i.q1(),n)){t=!0;break n}}t=!1}return t},v(W4).u3=function(n){if(!(n!=null&&O(n,M3)))return!1;var r=n.p1(),t=n.q1(),a=(O(this,o0)?this:d1()).t1(r);if(!s1(t,a))return!1;var e;return a==null?e=!(O(this,o0)?this:d1()).r1(r):e=!1,!e},v(W4).equals=function(n){if(n===this)return!0;if(!(n!=null&&O(n,o0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(O(r,P1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},v(W4).t1=function(n){var r=Av(this,n);return r==null?null:r.q1()},v(W4).hashCode=function(){return q1(this.w1())},v(W4).m=function(){return this.o()===0},v(W4).o=function(){return this.w1().o()},v(W4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new Xt(this)}return t2(this.s3_1)},v(W4).toString=function(){var n=this.w1();return n2(n,", ","{","}",o,o,Ik(this))},v(W4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new Ht(this)}return t2(this.t3_1)};function Ti(){}v(Ti).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:q1(a);r=e+(i??0)|0}return r},v(Ti).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var Kt;function fI(){return Kt}function j6(){p4.call(this)}v(j6).equals=function(n){return n===this?!0:n!=null&&O(n,Sn)?Kt.v3(this,n):!1},v(j6).hashCode=function(){return Kt.w3(this)};function qk(n){return A4.call(n),x2.call(n),n.bb_1=g9().db_1,n}function c9(){return qk(n0(v(x2)))}function Li(n,r){if(r<0)throw Z0("Deque is too big.");if(r<=n.bb_1.length)return G;if(n.bb_1===g9().db_1){var t=n,a=m0(r,10);return t.bb_1=Array(a),G}var e=F0.r5(n.bb_1.length,r);Ak(n,e)}function Ak(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;y2(a,t,0,e,i);var l=n.bb_1,u=n.bb_1.length-n.ab_1|0,s=n.ab_1;y2(l,t,u,0,s),n.ab_1=0,n.bb_1=t}function yn(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function Pv(n,r){return r===ri(n.bb_1)?0:r+1|0}function d9(n,r){return r===0?ri(n.bb_1):r-1|0}function xk(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var l=e;if(e=e+1|0,!a.k())break n;n.bb_1[l]=a.l()}while(e<i);var u=0,s=n.ab_1;if(u<s)n:do{var f=u;if(u=u+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(u<s);n.cb_1=n.cb_1+t.o()|0}function Mk(n,r,t){r<t?At(n.bb_1,null,r,t):(At(n.bb_1,null,r,n.bb_1.length),At(n.bb_1,null,0,t))}function Fr(n){n.x2_1=n.x2_1+1|0}function Sv(){w9=this;var n=this;n.db_1=[],this.eb_1=10}var w9;function g9(){return w9==null&&new Sv,w9}v(x2).o=function(){return this.cb_1},v(x2).m=function(){return this.cb_1===0},v(x2).fb=function(n){Fr(this),Li(this,this.cb_1+1|0),this.ab_1=d9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},v(x2).gb=function(n){Fr(this),Li(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[yn(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},v(x2).hb=function(){if(this.m())throw s2("ArrayDeque is empty.");Fr(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=Pv(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},v(x2).ib=function(){if(this.m())throw s2("ArrayDeque is empty.");Fr(this);var n=Or(this),r=yn(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},v(x2).jb=function(){return this.m()?null:this.ib()},v(x2).f=function(n){return this.gb(n),!0},v(x2).i3=function(n,r){if(F0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),G;if(n===0)return this.fb(r),G;Fr(this),Li(this,this.cb_1+1|0);var t=yn(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=d9(this,t),e=d9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,l=this.bb_1,u=this.ab_1,s=this.ab_1+1|0,f=a+1|0;y2(i,l,u,s,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,d=this.ab_1,g=this.bb_1.length;y2(_,h,c,d,g),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;y2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var b=this.cb_1,y=yn(this,this.ab_1+b|0);if(t<y){var B=this.bb_1,E=this.bb_1,C=t+1|0;y2(B,E,C,t,y)}else{var I=this.bb_1,A=this.bb_1;y2(I,A,1,0,y),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var q=this.bb_1,x=this.bb_1,M=t+1|0,P=this.bb_1.length-1|0;y2(q,x,M,t,P)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},v(x2).p=function(n){if(n.m())return!1;Fr(this),Li(this,this.cb_1+n.o()|0);var r=this.cb_1,t=yn(this,this.ab_1+r|0);return xk(this,t,n),!0},v(x2).n=function(n){F0.j3(n,this.cb_1);var r=yn(this,this.ab_1+n|0);return this.bb_1[r]},v(x2).k2=function(n,r){F0.j3(n,this.cb_1);var t=yn(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},v(x2).r=function(n){return this.n1(n)!==-1},v(x2).n1=function(n){var r=this.cb_1,t=yn(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,s1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var l=this.ab_1,u=this.bb_1.length;if(l<u)do{var s=l;if(l=l+1|0,s1(n,this.bb_1[s]))return s-this.ab_1|0}while(l<u);var f=0;if(f<t)do{var _=f;if(f=f+1|0,s1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},v(x2).y2=function(n){if(F0.j3(n,this.cb_1),n===Or(this))return this.ib();if(n===0)return this.hb();Fr(this);var r=yn(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,l=this.ab_1;y2(a,e,i,l,r)}else{var u=this.bb_1,s=this.bb_1;y2(u,s,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,d=this.bb_1.length-1|0;y2(f,_,h,c,d)}this.bb_1[this.ab_1]=null,this.ab_1=Pv(this,this.ab_1)}else{var g=Or(this),k=yn(this,this.ab_1+g|0);if(r<=k){var p=this.bb_1,m=this.bb_1,b=r+1|0,y=k+1|0;y2(p,m,r,b,y)}else{var B=this.bb_1,E=this.bb_1,C=r+1|0,I=this.bb_1.length;y2(B,E,r,C,I),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var A=this.bb_1,q=this.bb_1,x=k+1|0;y2(A,q,0,1,x)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},v(x2).z3=function(){if(!this.m()){Fr(this);var n=this.cb_1,r=yn(this,this.ab_1+n|0);Mk(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},v(x2).kb=function(n){var r=n.length>=this.cb_1?n:Kw(n,this.cb_1),t=qt(r)?r:d1(),a=this.cb_1,e=yn(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,l=this.ab_1;y2(i,t,0,l,e)}else if(!this.m()){var u=this.bb_1,s=this.ab_1,f=this.bb_1.length;y2(u,t,0,s,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;y2(_,t,h,0,e)}var c=cs(this.cb_1,t);return qt(c)?c:d1()},v(x2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},v(x2).toArray=function(){return this.a4()};function x2(){g9(),this.ab_1=0,this.cb_1=0}function Or(n){return n.o()-1|0}function Pk(){throw e9("Index overflow has happened.")}function Sk(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function J1(n){return n.length>0?_6(n):h0()}function h0(){return Rv()}function Rk(n){var r;return n.length===0?r=V():r=new h2(n),r}function re(n){return T3(0,n.o()-1|0)}function Tk(n){return d7(n)}function Fi(){}v(Fi).k=function(){return!1},v(Fi).l=function(){throw u2()};var $t;function oI(){return $t}function k9(n){switch(n.o()){case 0:return h0();case 1:return n4(n.n(0));default:return n}}function M4(){p9=this,this.lb_1=new e1(-1478467534,-1720727600)}v(M4).equals=function(n){var r;return n!=null&&O(n,i2)?r=n.m():r=!1,r},v(M4).hashCode=function(){return 1},v(M4).toString=function(){return"[]"},v(M4).o=function(){return 0},v(M4).m=function(){return!0},v(M4).mb=function(n){return!1},v(M4).r=function(n){return!1;var r},v(M4).n=function(n){throw Dn("Empty list doesn't contain element at index "+n+".")},v(M4).nb=function(n){return-1},v(M4).n1=function(n){return-1;var r},v(M4).j=function(){return $t},v(M4).q=function(n){if(n!==0)throw Dn("Index: "+n);return $t},v(M4).o1=function(n,r){if(n===0&&r===0)return this;throw Dn("fromIndex: "+n+", toIndex: "+r)};var p9;function Rv(){return p9==null&&new M4,p9}function Lk(){throw e9("Count overflow has happened.")}function Nr(n,r){this.ob_1=n,this.pb_1=r}v(Nr).qb=function(){return this.ob_1},v(Nr).rb=function(){return this.pb_1},v(Nr).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+Q2(this.pb_1)+")"},v(Nr).hashCode=function(){var n=this.ob_1;return n=w(n,31)+(this.pb_1==null?0:q1(this.pb_1))|0,n},v(Nr).equals=function(n){return this===n?!0:!(!(n instanceof Nr)||this.ob_1!==n.ob_1||!s1(this.pb_1,n.pb_1))};function S1(n,r){var t;return O(n,P1)?t=n.o():t=r,t}function m9(n){this.sb_1=n}v(m9).j=function(){return new Oi(this.sb_1())};function Oi(n){this.tb_1=n,this.ub_1=0}v(Oi).k=function(){return this.tb_1.k()},v(Oi).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new Nr(G0(n),this.tb_1.l())};function Fk(n,r){if(O(n,Tv))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw s2("Key "+Q2(r)+" is missing in the map.");t=a;break n}return t}function Tv(){}function Lv(n){if(O(n,P1)){var r;switch(n.o()){case 0:r=ae();break;case 1:var t;O(n,i2)?t=n.n(0):t=n.j().l(),r=gs(t);break;default:r=Ov(n,mn(n.o()));break}return r}return Ok(Ov(n,x0()))}function te(n){return n.length>0?Nk(n,mn(n.length)):ae()}function Fv(n,r){var t=Eg(n);return t.i4(r),t}function H2(n,r){return Fk(n,r)}function ae(){var n=Dk();return O(n,o0)?n:d1()}function Ov(n,r){return zk(r,n),r}function Ok(n){var r;switch(n.o()){case 0:r=ae();break;case 1:r=n;break;default:r=n;break}return r}function Nk(n,r){return Nv(r,n),r}function U4(){b9=this,this.wb_1=new e1(-888910638,1920087921)}v(U4).equals=function(n){var r;return n!=null&&O(n,o0)?r=n.m():r=!1,r},v(U4).hashCode=function(){return 0},v(U4).toString=function(){return"{}"},v(U4).o=function(){return 0},v(U4).m=function(){return!0},v(U4).xb=function(n){return!1},v(U4).r1=function(n){return this.xb(n)},v(U4).yb=function(n){return null},v(U4).t1=function(n){return this.yb(n)},v(U4).w1=function(){return B9()},v(U4).u1=function(){return B9()},v(U4).v1=function(){return Rv()};var b9;function Dk(){return b9==null&&new U4,b9}function zk(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function Nv(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),l=e.rb();n.r2(i,l)}}function Gk(n){var r=ig(n.length);return Nv(r,n),r}function Wk(n,r){return Uk(n,r,!0)}function Uk(n,r,t){if(!O(n,i3))return Xk(O(n,Rn)?n:d1(),r,t);var a=0,e=0,i=Or(n);if(e<=i)n:do{var l=e;e=e+1|0;var u=n.n(l);if(r(u)===t)continue n;a!==l&&n.k2(a,u),a=a+1|0}while(l!==i);if(a<n.o()){var s=Or(n),f=a;if(f<=s)do{var _=s;s=s+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function Xk(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function en(n,r){if(O(r,P1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.f(e)&&(t=!0)}return t}function Hk(n){var r;return O(n,P1)?r=n:r=r3(n),r}function Ni(){}v(Ni).l=function(){return this.bc()};function G3(){}function Di(){}function Kk(n){var r=new W3;return r.gc_1=Sg(n,r,r),r}function $k(n){if(n.k())return n.l();throw u2()}function Dv(n){switch(n.dc_1){case 4:return u2();case 5:return Z0("Iterator has failed.");default:return Z0("Unexpected state of the iterator: "+n.dc_1)}}function W3(){Di.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}v(W3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(t2(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw Dv(this)}this.dc_1=5;var n=t2(this.gc_1);this.gc_1=null;var r=G;n.r7(r)}},v(W3).l=function(){switch(this.dc_1){case 0:case 1:return $k(this);case 2:return this.dc_1=1,t2(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw Dv(this)}},v(W3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,C6()},v(W3).hc=function(n){Tp(n),this.dc_1=4},v(W3).r7=function(n){return this.hc(n)},v(W3).m7=function(){return lp()};function zi(n){this.jc_1=n,this.ic_1=n.kc_1.j()}v(zi).l=function(){return this.jc_1.lc_1(this.ic_1.l())},v(zi).k=function(){return this.ic_1.k()};function Gi(n,r){this.kc_1=n,this.lc_1=r}v(Gi).j=function(){return new zi(this)};function zv(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,G}n.nc_1=0}function Wi(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}v(Wi).l=function(){if(this.nc_1===-1&&zv(this),this.nc_1===0)throw u2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},v(Wi).k=function(){return this.nc_1===-1&&zv(this),this.nc_1===1};function Ui(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}v(Ui).j=function(){return new Wi(this)};function y9(){}function Gv(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function Xi(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}v(Xi).l=function(){return Gv(this),this.tc_1.l()},v(Xi).k=function(){return Gv(this),this.tc_1.k()};function Jt(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw E1(u1(t))}}v(Jt).y=function(n){var r=this.wc_1+n|0;return r<0?new Jt(this,n):new Jt(this.vc_1,r)},v(Jt).j=function(){return new Xi(this)};function zn(){return B9()}function j9(n){return _d(n)}function jn(){E9=this,this.xc_1=new e1(1993859828,793161749)}v(jn).equals=function(n){var r;return n!=null&&O(n,Sn)?r=n.m():r=!1,r},v(jn).hashCode=function(){return 0},v(jn).toString=function(){return"[]"},v(jn).o=function(){return 0},v(jn).m=function(){return!0},v(jn).mb=function(n){return!1},v(jn).r=function(n){return!1;var r},v(jn).yc=function(n){return n.m()},v(jn).m1=function(n){return this.yc(n)},v(jn).j=function(){return $t};var E9;function B9(){return E9==null&&new jn,E9}function Jk(n){switch(n.o()){case 0:return zn();case 1:return Xa(n.j().l());default:return n}}function Yk(n){return gu(n,Ss(n.length))}function Zk(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw E1(u1(t))}}function Qk(n,r,t,a,e){return n.k()?Kk(rp(r,t,n,e,a,null)):$t}function Vk(n,r){var t=Array(n);return X4.call(r,t,0),r}function np(n){return Vk(n,n0(v(X4)))}function C9(n){this.dd_1=n,y6.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}v(C9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function X4(n,r){if(x4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw E1(u1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw E1(u1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}v(X4).o=function(){return this.hd_1},v(X4).n=function(n){F0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},v(X4).id=function(){return this.hd_1===this.fd_1},v(X4).j=function(){return new C9(this)},v(X4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=L7(n,t)}else r=qt(n)?n:d1();for(var a=r,e=this.hd_1,i=0,l=this.gd_1;i<e&&l<this.fd_1;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;for(l=0;i<e;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;var u=cs(e,a);return qt(u)?u:d1()},v(X4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},v(X4).toArray=function(){return this.a4()},v(X4).jd=function(n){var r=m2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=L7(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new X4(i,this.hd_1)},v(X4).kd=function(n){if(this.id())throw Z0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},v(X4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw E1(u1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw E1(u1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(At(this.ed_1,null,a,this.fd_1),At(this.ed_1,null,0,e)):At(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function E6(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,D3.call(this,i)}v(E6).he=function(n,r){var t=this.ie(n,r);return t.i7_1=G,t.j7_1=null,t.o7()},v(E6).f8=function(n,r){return this.he(n instanceof Di?n:d1(),r)},v(E6).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=m2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=y1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=np(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:oi(this.fe_1),this),n===C6())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:oi(this.fe_1),this),n===C6())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===C6())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.f(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===C6())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=y1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===C6())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return G;case 21:throw this.j7_1}}catch(u){var l=u;if(this.h7_1===21)throw l;this.g7_1=this.h7_1,this.j7_1=l}while(!0)},v(E6).ie=function(n,r){var t=new E6(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function rp(n,r,t,a,e,i){var l=new E6(n,r,t,a,e,i);return za(function(u,s){return l.he(u,s)},1)}function v3(n){if(!(n.length>0)){var r="Failed requirement.";throw E1(u1(r))}var t=ep(n);return new B6(t)}function u0(n,r){return n==null?r==null?0:-1:r==null?1:_2(n!=null&&Ga(n)?n:d1(),r)}function tp(){var n=I9;return O(n,F1)?n:d1()}function ap(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var l=i(n),u=i(r),s=u0(l,u);if(s!==0)return s}return 0}function Hi(){}v(Hi).je=function(n,r){return _2(r,n)},v(Hi).compare=function(n,r){var t=n!=null&&Ga(n)?n:d1();return this.je(t,r!=null&&Ga(r)?r:d1())};var I9;function _I(){return I9}function Ki(){}v(Ki).je=function(n,r){return _2(n,r)},v(Ki).compare=function(n,r){var t=n!=null&&Ga(n)?n:d1();return this.je(t,r!=null&&Ga(r)?r:d1())};var q9;function hI(){return q9}function Wv(){var n=q9;return O(n,F1)?n:d1()}function B6(n){this.ke_1=n}v(B6).ha=function(n,r){return this.ke_1(n,r)},v(B6).compare=function(n,r){return this.ha(n,r)},v(B6).h2=function(){return this.ke_1},v(B6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(B6).hashCode=function(){return q1(this.h2())};function ep(n){return function(r,t){return ap(r,t,n)}}function Yt(){}function Uv(){}var A9;function cI(){return A9}function ip(){}function ee(){x9=this,this.le_1=new e1(0,0)}v(ee).s7=function(n){return null},v(ee).hashCode=function(){return 0},v(ee).toString=function(){return"EmptyCoroutineContext"};var x9;function lp(){return x9==null&&new ee,x9}function C6(){return fp()}var Xv;function up(){if(Xv)return G;Xv=!0,Hv=new $i("COROUTINE_SUSPENDED",0),sp=new $i("UNDECIDED",1),vp=new $i("RESUMED",2)}var Hv,sp,vp;function $i(n,r){W1.call(this,n,r)}function fp(){return up(),Hv}function Dr(n){x4.call(this),this.me_1=n}v(Dr).o=function(){return this.me_1.length},v(Dr).n=function(n){return F0.j3(n,this.me_1.length),this.me_1[n]},v(Dr).ne=function(n){if(n===null)return!1;var r=pu(this.me_1,n.y1_1);return r===n},v(Dr).r=function(n){return n instanceof W1?this.ne(n instanceof W1?n:d1()):!1},v(Dr).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=pu(this.me_1,r);return t===n?r:-1},v(Dr).n1=function(n){return n instanceof W1?this.oe(n instanceof W1?n:d1()):-1};function m4(n){return new Dr(n)}function op(n,r,t){var a;if(t>0)a=n>=r?r:r-Kv(r,n,t)|0;else if(t<0)a=n<=r?r:r+Kv(n,r,-t|0)|0;else throw E1("Step is zero.");return a}function Kv(n,r,t){return M9(M9(n,t)-M9(r,t)|0,t)}function M9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function $v(){P9=this,this.t_1=new ln(1,0)}var P9;function Jv(){return P9==null&&new $v,P9}function ln(n,r){Jv(),f3.call(this,n,r,1)}v(ln).n9=function(){return this.v_1},v(ln).o9=function(){return this.w_1},v(ln).m=function(){return this.v_1>this.w_1},v(ln).equals=function(n){var r;return n instanceof ln?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},v(ln).hashCode=function(){return this.m()?-1:w(31,this.v_1)+this.w_1|0},v(ln).toString=function(){return""+this.v_1+".."+this.w_1};function Ji(n,r,t){Ni.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}v(Ji).k=function(){return this.re_1},v(Ji).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw u2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function S9(){}v(S9).u=function(n,r,t){return new f3(n,r,t)};var ie;function dI(){return ie}function f3(n,r,t){if(t===0)throw E1("Step must be non-zero.");if(t===-2147483648)throw E1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=op(n,r,t),this.x_1=t}v(f3).j=function(){return new Ji(this.v_1,this.w_1,this.x_1)},v(f3).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},v(f3).equals=function(n){var r;return n instanceof f3?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},v(f3).hashCode=function(){return this.m()?-1:w(31,w(31,this.v_1)+this.w_1|0)+this.x_1|0},v(f3).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function _p(n,r){if(!n)throw E1("Step must be positive, was: "+u1(r)+".")}function Yv(n,r,t){t!=null?n.e(t(r)):r==null||T2(r)?n.e(r):r instanceof o4?n.t6(r.a1_1):n.e(u1(r))}function hp(n,r){var t=dp(n,r),a;if(t==null)throw E1("Char "+Z2(n)+" is not a digit in the given radix="+r);return a=t,a}function cp(n){return 55296<=n?n<=57343:!1}function Yi(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=Bi(n),e=Bi(r),i;if(a===e)i=!0;else{var l=Z2(a).toLowerCase(),u=A1(l,0),s=Z2(e).toLowerCase();i=u===A1(s,0)}return i}function dp(n,r){Za(r);var t=v9(n,r),a;return t>=0?a=t:a=null,a}function Q0(n){return Zi(n,10)}function Zi(n,r){Za(r);var t=n.length;if(t===0)return null;var a,e,i,l=A1(n,0);if(R2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=-2147483648;else if(l===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var u=-59652323,s=u,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=v9(A1(n,h),r);if(c<0)return null;if(f<s)if(s===u){if(s=i/r|0,f<s)return null}else return null;if(f=w(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function Qi(n){throw uv("Invalid number format: '"+n+"'")}function wp(n){return gp(n,10)}function gp(n,r){Za(r);var t=n.length;if(t===0)return null;var a,e,i,l=A1(n,0);if(R2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=new e1(0,-2147483648);else if(l===43)e=!1,i=new e1(1,-2147483648);else return null}else a=0,e=!1,i=new e1(1,-2147483648);var u=new e1(1,-2147483648),s=c4(u,B0(36)),f=s,_=new e1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var d=v9(A1(n,c),r);if(d<0)return null;if(S3(_,f)<0)if(tn(f,s)){var g=i;if(f=c4(g,B0(r)),S3(_,f)<0)return null}else return null;var k=_;_=z2(k,B0(r));var p=_,m=i,b=V2(m,B0(d));if(S3(p,b)<0)return null;var y=_;_=f6(y,B0(d))}while(h<t);return e?_:h4(_)}function o3(n,r,t){return t=t===o?!1:t,le(n,r,o,t)>=0}function $0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=Vi(n,r,o,t)>=0:a=O9(n,r,0,B1(n),t)>=0,a}function Gn(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return Vv(n,Z2(r[0]),t,a);for(var e=Eu(yp(n,r,o,t,a)),i=y1(S1(e,10)),l=e.j();l.k();){var u=l.l(),s=nf(n,u);i.f(s)}return i}function le(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=_4([r]);e=rf(n,l,t,a)}else{var u=Z2(r);e=n.indexOf(u,t)}return e}function Zv(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=_4([r]);e=jp(n,l,t,a)}else{var u=Z2(r);e=n.lastIndexOf(u,t)}return e}function R9(n,r,t){t=t===o?n:t;var a=Zv(n,r);return a===-1?t:k4(n,a+1|0,n.length)}function En(n,r,t){return t=t===o?32:t,u1(Ep(T2(n)?n:d1(),r,t))}function T9(n,r){return Cp(n,r)?Mi(n,B1(r)):n}function L9(n,r){var t=T2(n)?n:d1(),a=0,e=B1(t)-1|0,i=!1;n:for(;a<=e;){var l=i?e:a,u=U2(t,l),s=kd(r,u);if(!i)s?a=a+1|0:i=!0;else if(s)e=e-1|0;else break n}var f=R3(t,a,e+1|0);return u1(f)}function F9(n){return new D9(n)}function Qv(n,r){return Ip(n,r)?k4(n,0,n.length-B1(r)|0):n}function kp(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(B1(e)>0)return Vv(n,e,t,a)}for(var i=Eu(qp(n,r,o,t,a)),l=y1(S1(i,10)),u=i.j();u.k();){var s=u.l(),f=nf(n,s);l.f(f)}return l}function pp(n,r,t){t=t===o?n:t;var a=le(n,r);return a===-1?t:k4(n,0,a)}function mp(n,r,t){return t=t===o?32:t,u1(Ap(T2(n)?n:d1(),r,t))}function bp(n,r,t){t=t===o?n:t;var a=le(n,r);return a===-1?t:k4(n,a+1|0,n.length)}function Vi(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=O9(n,r,t,B1(n),a):e=n.indexOf(r,t),e}function O9(n,r,t,a,e,i){i=i===o?!1:i;var l=i?b7(m2(t,_3(n)),m0(a,0)):T3(m0(t,0),m2(a,B1(n))),u;if(typeof n=="string"?u=typeof r=="string":u=!1,u){var s=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;if(s=s+_|0,ne(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=l.v_1,d=l.w_1,g=l.x_1;if(g>0&&c<=d||g<0&&d<=c)do{var k=c;if(c=c+g|0,ue(r,0,n,k,B1(r),e))return k}while(k!==d)}return-1}function b4(n){var r=0,t=B1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=U2(n,e),l=Ci(i);if(!a)l?r=r+1|0:a=!0;else if(l)t=t-1|0;else break n}return R3(n,r,t+1|0)}function Vv(n,r,t,a){N9(a);var e=0,i=Vi(n,r,e,t);if(i===-1||a===1)return n4(u1(n));var l=a>0,u=y1(l?m2(a,10):10);n:do{var s=e,f=i,_=u1(R3(n,s,f));if(u.f(_),e=i+r.length|0,l&&u.o()===(a-1|0))break n;i=Vi(n,r,e,t)}while(i!==-1);var h=e,c=B1(n),d=u1(R3(n,h,c));return u.f(d),u}function yp(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,N9(e),new a8(n,t,e,Pp(r,a))}function nf(n,r){return u1(R3(n,r.n9(),r.o9()+1|0))}function rf(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=ku(r),l=Z2(i);return n.indexOf(l,t)}var u=m0(t,0),s=_3(n);if(u<=s)do{var f=u;u=u+1|0;var _=U2(n,f),h;n:{for(var c=0,d=r.length;c<d;){var g=r[c];if(c=c+1|0,Yi(g,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==s);return-1}function _3(n){return B1(n)-1|0}function jp(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=ku(r),l=Z2(i);return n.lastIndexOf(l,t)}var u=m2(t,_3(n));if(0<=u)do{var s=u;u=u+-1|0;var f=U2(n,s),_;n:{for(var h=0,c=r.length;h<c;){var d=r[h];if(h=h+1|0,Yi(d,f,a)){_=!0;break n}}_=!1}if(_)return s}while(0<=u);return-1}function n8(n){var r;n:{for(var t=0;t<B1(n);){var a=U2(n,t);if(t=t+1|0,!Ci(a)){r=!1;break n}}r=!0}return r}function Ep(n,r,t){if(t=t===o?32:t,r<0)throw E1("Desired length "+r+" is less than zero.");if(r<=B1(n))return R3(n,0,B1(n));var a=Rr(r),e=1,i=r-B1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a.e(n),a}function Bp(n){var r;n:{var t=B1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=U2(n,a);if(!Ci(e)){r=R3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function Cp(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?s3(n,r):ue(n,0,r,0,B1(r),t)}function tf(){this.te_1=0,this.ue_1=1,this.ve_1=2}var af;function wI(){return af}function r8(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}v(r8).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=B1(this.we_1),t=this.ye_1,a=B1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=U2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<B1(this.we_1)&&U2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},v(r8).l=function(){if(!this.k())throw u2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return u1(R3(t,r,n))};function Ip(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?yk(n,r):ue(n,B1(n)-B1(r)|0,r,0,B1(r),t)}function qp(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,N9(e);var i=_6(r);return new a8(n,t,e,Sp(i,a))}function Ap(n,r,t){if(t=t===o?32:t,r<0)throw E1("Desired length "+r+" is less than zero.");if(r<=B1(n))return R3(n,0,B1(n));var a=Rr(r);a.e(n);var e=1,i=r-B1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a}function ue(n,r,t,a,e,i){if(a<0||r<0||r>(B1(n)-e|0)||a>(B1(t)-e|0))return!1;var l=0;if(l<e)do{var u=l;if(l=l+1|0,!Yi(U2(n,r+u|0),U2(t,a+u|0),i))return!1}while(l<e);return!0}function N9(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw E1(u1(r))}return G}function ef(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>B1(n.gf_1.hf_1),r)n.ef_1=T3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=T3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=z4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function t8(n){this.gf_1=n,this.bf_1=-1,this.cf_1=L1(n.if_1,0,B1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}v(t8).l=function(){if(this.bf_1===-1&&ef(this),this.bf_1===0)throw u2();var n=this.ef_1,r=n instanceof ln?n:d1();return this.ef_1=null,this.bf_1=-1,r},v(t8).k=function(){return this.bf_1===-1&&ef(this),this.bf_1===1};function a8(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}v(a8).j=function(){return new t8(this)};function xp(n,r,t,a,e){if(!a&&r.o()===1){var i=Pd(r),l=e?Mp(n,i,t):Vi(n,i,t);return l<0?null:j(l,i)}var u=e?b7(m2(t,_3(n)),0):T3(m0(t,0),B1(n));if(typeof n=="string"){var s=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;s=s+_|0;var c;n:{for(var d=r.j();d.k();){var g=d.l();if(ne(g,0,n,h,g.length,a)){c=g;break n}}c=null}var k=c;if(k!=null)return j(h,k)}while(h!==f)}else{var p=u.v_1,m=u.w_1,b=u.x_1;if(b>0&&p<=m||b<0&&m<=p)do{var y=p;p=p+b|0;var B;n:{for(var E=r.j();E.k();){var C=E.l();if(ue(C,0,n,y,C.length,a)){B=C;break n}}B=null}var I=B;if(I!=null)return j(y,I)}while(y!==m)}return null}function Mp(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=O9(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function D9(n){this.lf_1=n}v(D9).j=function(){return new r8(this.lf_1)};function Pp(n,r){return function(t,a){var e=rf(t,n,a,r);return e<0?null:j(e,1)}}function Sp(n,r){return function(t,a){var e=xp(t,n,a,r,!1),i;return e==null?i=null:i=j(e.zb_1,e.ac_1.length),i}}function z9(){}function se(n){this.mf_1=n,this.nf_1=ve}v(se).q1=function(){return this.nf_1===ve&&(this.nf_1=t2(this.mf_1)(),this.mf_1=null),this.nf_1},v(se).of=function(){return this.nf_1!==ve},v(se).toString=function(){return this.of()?Q2(this.q1()):"Lazy value not initialized yet."};function lf(){}var ve;function gI(){return ve}function kI(n){return n}function pI(n){return n}function uf(n){var r=n;return r instanceof U3}function Rp(n){var r;return n instanceof U3?r=n.pf_1:r=null,r}function sf(){}var vf;function mI(){return vf}function U3(n){this.pf_1=n}v(U3).equals=function(n){var r;return n instanceof U3?r=s1(this.pf_1,n.pf_1):r=!1,r},v(U3).hashCode=function(){return q1(this.pf_1)},v(U3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function Tp(n){var r=n;if(r instanceof U3)throw n.pf_1}function ff(n){return new U3(n)}function e8(n){n=n===o?"An operation is not implemented.":n,$g(n,this),_0(this,e8)}function zr(n,r){this.zb_1=n,this.ac_1=r}v(zr).toString=function(){return"("+Q2(this.zb_1)+", "+Q2(this.ac_1)+")"},v(zr).qb=function(){return this.zb_1},v(zr).rb=function(){return this.ac_1},v(zr).hashCode=function(){var n=this.zb_1==null?0:q1(this.zb_1);return n=w(n,31)+(this.ac_1==null?0:q1(this.ac_1))|0,n},v(zr).equals=function(n){return this===n?!0:!(!(n instanceof zr)||!s1(this.zb_1,n.zb_1)||!s1(this.ac_1,n.ac_1))};function j(n,r){return new zr(n,r)}function j2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}v(j2).toString=function(){return"("+Q2(this.qf_1)+", "+Q2(this.rf_1)+", "+Q2(this.sf_1)+")"},v(j2).qb=function(){return this.qf_1},v(j2).rb=function(){return this.rf_1},v(j2).tf=function(){return this.sf_1},v(j2).hashCode=function(){var n=this.qf_1==null?0:q1(this.qf_1);return n=w(n,31)+(this.rf_1==null?0:q1(this.rf_1))|0,n=w(n,31)+(this.sf_1==null?0:q1(this.sf_1))|0,n},v(j2).equals=function(n){return this===n?!0:!(!(n instanceof j2)||!s1(this.qf_1,n.qf_1)||!s1(this.rf_1,n.rf_1)||!s1(this.sf_1,n.sf_1))};function bI(n){return n}function yI(n){return n}var of;function I6(){if(of)return G;of=!0,_f=new Zt("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),hf=new Zt("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),cf=new Zt("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),df=new Zt("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),wf=new Zt("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var _f,hf,cf,df,wf;function Lp(){return I6(),[U9(),X9(),H9(),K9(),$9()]}function G9(){return I6(),W9==null&&(W9=m4(Lp())),W9}var W9;function Zt(n,r,t,a,e,i,l){W1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=l}function h3(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}v(h3).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},v(h3).hashCode=function(){var n=this.bg_1.hashCode();return n=w(n,31)+r2(this.cg_1)|0,n=w(n,31)+this.dg_1|0,n=w(n,31)+this.eg_1|0,n=w(n,31)+r2(this.fg_1)|0,n=w(n,31)+b2(this.gg_1)|0,n},v(h3).equals=function(n){return this===n?!0:!(!(n instanceof h3)||!this.bg_1.equals(n.bg_1)||!s1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!s1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var gf;function Qt(){if(gf)return G;gf=!0,kf=new q6("SWAP_RARE_COLORS",0),pf=new q6("SWITCH_MULTI_PLATE",1),mf=new q6("COMMON_RARITY_ONLY",2),bf=new q6("USE_BASEPLATES",3),yf=new q6("CONSOLIDATE_LOTS",4),jf=new q6("STEP_DOWN_SIZE",5)}var kf,pf,mf,bf,yf,jf;function q6(n,r){W1.call(this,n,r)}function Wn(n,r,t,a,e,i,l,u){l=l===o?null:l,u=u===o?null:u,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=l,this.og_1=u}v(Wn).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},v(Wn).hashCode=function(){var n=b2(this.hg_1);return n=w(n,31)+this.ig_1.hashCode()|0,n=w(n,31)+b2(this.jg_1)|0,n=w(n,31)+b2(this.kg_1)|0,n=w(n,31)+r2(this.lg_1)|0,n=w(n,31)+b2(this.mg_1)|0,n=w(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=w(n,31)+(this.og_1==null?0:this.og_1)|0,n},v(Wn).equals=function(n){return this===n?!0:!(!(n instanceof Wn)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!s1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function Fp(n,r,t,a){var e=L2(),i="<INVENTORY>";e.s6(i).t6(10);for(var l=r.j();l.k();){var u=l.l(),s="  <ITEM>";e.s6(s).t6(10);var f="    <ITEMTYPE>P</ITEMTYPE>";e.s6(f).t6(10);var _="    <ITEMID>"+$3().dh(u.pg_1,t)+"</ITEMID>";e.s6(_).t6(10);var h="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";e.s6(h).t6(10);var c="    <MINQTY>"+u.rg_1+"</MINQTY>";e.s6(c).t6(10);var d="    <CONDITION>"+a.wh_1+"</CONDITION>";e.s6(d).t6(10);var g="  </ITEM>";e.s6(g).t6(10)}var k="</INVENTORY>";return e.s6(k).t6(10),e.toString()}function Op(n,r,t){var a=L2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var l=i.l(),u=$3().dh(l.pg_1,t)+","+l.qg_1.eh_1+","+l.rg_1;a.s6(u).t6(10)}return a.toString()}function A6(n){this.zh_1=n}v(A6).ha=function(n,r){return this.zh_1(n,r)},v(A6).compare=function(n,r){return this.ha(n,r)},v(A6).h2=function(){return this.zh_1},v(A6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(A6).hashCode=function(){return q1(this.h2())};function Np(n,r){var t=r.lg_1,a=n.lg_1;return u0(t,a)}function X3(){}v(X3).ai=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.di_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:Tn();break}return t},v(X3).fi=function(n,r,t){for(var a=$3().gi(n,t),e=0,i=a.j();i.k();){var l=i.l(),u=e;e=u+l.rg_1|0}for(var s=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),d=_;_=d+c.wg_1}for(var g=_,k=0,p=a.j();p.k();){var m=p.l(),b=k;k=b+m.xg_1}var y=k,B=y*1.04,E=Math.min(g,y)*.97,C=g*.48;return J1([new h3(U9(),g,f,s,0,this.ai(U9(),r)),new h3(X9(),y,f,s,u6(g-y,0),this.ai(X9(),r)),new h3(H9(),B,f,s,u6(g-B,0),this.ai(H9(),r)),new h3(K9(),E,f,s,u6(g-E,0),this.ai(K9(),r)),new h3($9(),C,f,s,u6(g-C,0),this.ai($9(),r))])},v(X3).hi=function(n,r,t,a){return t=t===o?zn():t,a===o?this.fi(n,r,t):a.fi.call(this,n,r,t)},v(X3).ii=function(n,r,t,a){var e=R4.ki(n),i=$3().gi(e,t),l;switch(r.y1_1){case 1:case 2:l=Fp(this,i,e.li_1,a);break;case 0:l=$3().dj(e,Rf(),t);break;case 3:l=$3().dj(e,Sf(),t);break;case 4:l=Op(this,i,e.li_1);break;default:Tn();break}return l},v(X3).ej=function(n,r,t,a,e){return t=t===o?zn():t,a=a===o?va():a,e===o?this.ii(n,r,t,a):e.ii.call(this,n,r,t,a)},v(X3).fj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+t+"_cart."+r.yf_1},v(X3).gj=function(n){if(n.xi_1!=null)return h0();for(var r=V(),t=n.li_1,a=n.vi_1,e=0,i=n.ui_1.j();i.k();){var l=i.l(),u=e;e=u+l.ah_1}var s=e,f=n.ui_1,_;n:{var h;if(O(f,P1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,d=f.j();d.k();){var g=d.l();!g.pg_1.rj_1&&(g.sg_1.equals(d2())||!g.tg_1)&&(c=c+1|0,q4(c))}_=c}var k=_;if(k>0&&s>.25&&r.f(new Wn("swap_rare",Dp(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",s,"Auto-Swap Rare")),!t.xj_1.equals(E2())&&t.yj_1.equals(un())){var p=n.mi_1/16,m=Math.ceil(p),b=X1(m),y=n.ni_1/16,B=Math.ceil(y),E=X1(B),C=w(b,E)*c8().sj_1+n.ri_1.o()*V3().sj_1,I=n.mi_1/32,A=Math.ceil(I),q=X1(A),x=n.ni_1/32,M=Math.ceil(x),P=X1(M),L=w(q,P)*d8().sj_1,D=C-L;D>1.5&&r.f(new Wn("use_baseplates",Wp(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+w(q,P)+" thin 3811 baseplate(s) instead of "+w(b,E)+" Technic frames + pins \u2014 ideal if framing behind glass.",D,"Use Baseplates"))}if(t.xj_1.equals(nr())||t.xj_1.equals(C5())){var R=a.mk_1*.22;R>1.5&&r.f(new Wn("multi_plate",zp(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",R,"Use Multi-Plate"))}if(!t.ek_1.equals(q5())&&(a.uk_1+a.vk_1|0)>=12){var F=u6(a.ok_1+a.mk_1*.08,1);r.f(new Wn("common_only",Gp(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",F,"Common Only"))}var N=n.ui_1,W;n:{var z;if(O(N,P1)?z=N.m():z=!1,z){W=0;break n}for(var K=0,X=N.j();X.k();){var U=X.l();!U.pg_1.rj_1&&U.rg_1<=8&&(K=K+1|0,q4(K))}W=K}var $=W;if(t.ck_1<14&&$>=4){var H=s6($*.75,2.5,14);r.f(new Wn("consolidate_lots",Up(),"Merge "+$+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",H,"Consolidate Lots"))}var Q=n.mi_1>=80&&n.ni_1>=80?j(64,64):n.mi_1>=64&&n.ni_1>=64?j(48,48):n.mi_1>=48&&n.ni_1>=48?j(32,32):n.mi_1>=32&&n.ni_1>=32?j(24,24):null;if(Q!=null){var Y=Q.qb(),Z=Q.rb(),r1=w(Y,Z)/w(n.mi_1,n.ni_1),n1=a.kk_1*(1-r1);n1>5&&r.f(new Wn("step_down",Xp(),"Resize Grid from "+n.mi_1+"\xD7"+n.ni_1+" to "+Y+"\xD7"+Z,"Cuts total stud count by "+X1((1-r1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+Y+"\xD7"+Z,Y,Z))}var t1=Np,T=new A6(t1);return I0(r,T)};var Vt;function jI(){return Vt}function U9(){return I6(),_f}function X9(){return I6(),hf}function H9(){return I6(),cf}function K9(){return I6(),df}function $9(){return I6(),wf}function Dp(){return Qt(),kf}function zp(){return Qt(),pf}function Gp(){return Qt(),mf}function Wp(){return Qt(),bf}function Up(){return Qt(),yf}function Xp(){return Qt(),jf}function Hp(n,r,t){var a=L1(t.uj_1,16,1024),e=L1(t.vj_1,16,1024),i=w(a,e),l;if(r.length===i)l=r.slice();else{for(var u=0,s=new Int32Array(i);u<i;){var f=u,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=J2(J().wk_1).eh_1,s[f]=_,u=u+1|0}l=s}var h=l,c;t.xj_1.equals(E2())?c=me():c=t.yj_1;var d=c,g;if(t.jk_1.wl()){var k=R4.dl(h,a,e,t);g=k==null?null:k.el_1}else g=null;var p=g,m=_r().cm(h,a,e,t,d,p);if(m!=null&&p!=null){var b=0,y=h.length-1|0;if(b<=y)do{var B=b;b=b+1|0,p[B]&&(h[B]=m.jm(B,a))}while(b<=y)}var E=x1().en(t.km(o,o,o,o,d),a,e),C;if(E==null)C=m==null?null:m.em_1;else if((m==null?null:m.em_1)==null)C=E;else{for(var I=0,A=E.length,q=Er(A);I<A;){var x=I;q[x]=E[x]||m.em_1[x],I=I+1|0}C=q}var M=C,P;t.jk_1.wl()||M!=null?P=R4.fn(h,a,e,t,M):P=null;var L=P,D=x1().gn(t.km(o,o,o,o,d),a,e),R=x0(),F=0,N=h.length-1|0;if(F<=N)n:do{var W=F;F=F+1|0;var z=L==null?null:L.el_1;if((z==null?null:z[W])===!0)continue n;var K=h[W],X=R.t1(K),U=(X??0)+1|0;R.r2(K,U)}while(F<=N);for(var $=R.w1(),H=rm,Q=new x6(H),Y=I0($,Q),Z=y1(S1(Y,10)),r1=0,n1=Y.j();n1.k();){var t1=n1.l(),T=r1;r1=T+1|0;var a1=G0(T),i1=j(t1.p1(),a1+1|0);Z.f(i1)}var l1=Lv(Z),h1=Yp(n,a,e,d,tm(m)),f1=h1.qb(),p1=h1.rb(),b1=Zp(n,h,a,e,t,f1.o()+1|0,L),_1=Qp(n,b1,f1,p1,a,e,l1,t,L==null?null:L.gl_1,D),m1=_1.qb(),v1=_1.rb(),o1=Vp(n,a,e,b1,f1,p1,m1,d,t,L),c1=nm(n,a,e,b1,f1,p1,l1,t,D),z1=t.km(a,e,o,o,d),w1=L==null?null:L.gl_1,T1;w1==null?T1=null:T1=R4.hn(t.jk_1,w1,m1);var N1=T1,I1=L==null?null:L.el_1,C1=m==null?null:m.dm_1,k1=m==null?null:m.em_1,g1=m==null?null:m.fm_1;return new tr(z1,a,e,h,b1,f1,p1,o1,c1,m1,v1,l1,N1,I1,C1,k1,g1??0,D)}function Ef(n,r){for(var t=j0().jn(r),a=V(),e=t.j();e.k();){var i=e.l();r.ak_1.r(i.eh_1)||a.f(i)}var l=a;if(r.ek_1.equals(q5())){for(var u=l,s=V(),f=u.j();f.k();){var _=f.l();_.hh_1.equals(M0())&&s.f(_)}l=s}var h=j0().kn(r),c=j0().ln(h,r);if(c!=null){for(var d=l,g=V(),k=d.j();k.k();){var p=k.l();c.r(p.eh_1)&&g.f(p)}if(l=g,l.o()<2){for(var m=j0().nn(r),b=m??h0(),y=V(),B=b.j();B.k();){var E=B.l();r.ak_1.r(E.eh_1)||y.f(E)}l=y}if(!l.m())return l}else if(r.fk_1){for(var C=l,I=V(),A=C.j();A.k();){var q=A.l();J().mn(h,q.eh_1)&&I.f(q)}var x=I;x.o()>=2&&(l=x)}return l.o()>=2?l:J1([J().wk_1.n(0),J().wk_1.n(1)])}function Kp(n,r,t,a,e){var i=r.on_1,l=r.pn_1,u;e.xj_1.equals(E2())?u=t*5/(a*6):u=t/a;var s=u,f=i/l,_,h,c,d;if(f>s){h=l;var g=l*s,k=L0(g);_=L1(k,1,i),c=(i-_|0)/2|0,d=0}else{_=i;var p=i/s,m=L0(p);h=L1(m,1,l),c=0,d=(l-h|0)/2|0}var b=new Int32Array(w(_,h));r.rn(b,0,_,c,d,_,h);var y=new Float32Array(w(w(t,a),3)),B=_/t,E=h/a,C=e.gk_1*255,I=e.hk_1,A=e.ik_1,q=0;if(q<a)do{var x=q;q=q+1|0;var M=L1(X1(x*E),0,h-1|0),P=M+1|0,L=X1((x+1|0)*E),D=Math.max(P,L),R=m2(D,h),F=0;if(F<t)do{var N=F;F=F+1|0;for(var W=L1(X1(N*B),0,_-1|0),z=W+1|0,K=X1((N+1|0)*B),X=Math.max(z,K),U=m2(X,_),$=new e1(0,0),H=new e1(0,0),Q=new e1(0,0),Y=0,Z=(R-M|0)/6|0,r1=Math.max(1,Z),n1=(U-W|0)/6|0,t1=Math.max(1,n1),T=M;T<R;){for(var a1=w(T,_),i1=W;i1<U;){var l1=b[a1+i1|0],h1=$,f1=ni.sn(l1);$=V2(h1,B0(f1));var p1=H,b1=ni.tn(l1);H=V2(p1,B0(b1));var _1=Q,m1=ni.un(l1);Q=V2(_1,B0(m1)),Y=Y+1|0,i1=i1+t1|0}T=T+r1|0}var v1=G4($),o1=Y,c1=v1/Math.max(1,o1),z1=G4(H),w1=Y,T1=z1/Math.max(1,w1),N1=G4(Q),I1=Y,C1=N1/Math.max(1,I1);c1=(c1-128)*I+128+C,T1=(T1-128)*I+128+C,C1=(C1-128)*I+128+C;var k1=.299*c1+.587*T1+.114*C1;c1=yt(k1+(c1-k1)*A,0,255),T1=yt(k1+(T1-k1)*A,0,255),C1=yt(k1+(C1-k1)*A,0,255);var g1=w(w(x,t)+N|0,3);y[g1]=c1,y[g1+1|0]=T1,y[g1+2|0]=C1}while(F<t)}while(q<a);return y}function $p(n,r,t,a,e,i){var l=r.slice(),u=new Int32Array(w(t,a)),s=i.dk_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var d=w(_,t)+c|0,g=w(d,3),k=l[g],p=L0(k),m=L1(p,0,255),b=l[g+1|0],y=L0(b),B=L1(y,0,255),E=l[g+2|0],C=L0(E),I=L1(C,0,255),A=Z3(m,B,I),q=Jp(n,A[0],A[1],A[2],e,i.ek_1);if(u[d]=q.eh_1,s>0){var x=(m-q.oh_1|0)*s,M=(B-q.ph_1|0)*s,P=(I-q.qh_1|0)*s;i8(t,a,l,x,M,P,c+1|0,_,7/16),i8(t,a,l,x,M,P,c-1|0,_+1|0,3/16),i8(t,a,l,x,M,P,c,_+1|0,5/16),i8(t,a,l,x,M,P,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return u}function Jp(n,r,t,a,e,i){for(var l=e.n(0),u=34028235e31,s=e.j();s.k();){var f=s.l(),_=J().vn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:Tn();break}h=c;break;case 2:h=0;break;default:Tn();break}var d=h,g=_+d;g<u&&(u=g,l=f)}return l}function Bf(n,r,t,a,e,i){var l=r.slice();if(!i.m()){var u=0,s=l.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=i.t1(l[f]);_==null||(l[f]=_)}while(u<=s)}if(e<=1.5)return l;for(var h=x0(),c=0,d=l.length;c<d;){var g=l[c];c=c+1|0;var k=h.t1(g),p=(k??0)+1|0;h.r2(g,p)}for(var m=h.w1(),b=am,y=new M6(b),B=I0(m,y),E=y1(S1(B,10)),C=B.j();C.k();){var I=C.l(),A=I.p1();E.f(A)}var q=E,x=V(),M=x0(),P=q.j();n:for(;P.k();){var L=P.l(),D=J().zk_1.t1(L),R;if(D==null)continue n;R=D;var F=R,N;r:{for(var W=x.j();W.k();){var z=W.l();if(J().wn(F,z)<=e){N=z;break r}}N=null}var K=N;if(K!=null){var X=K.eh_1;M.r2(L,X)}else x.f(F),M.r2(L,L)}var U=0,$=l.length-1|0;if(U<=$)do{var H=U;U=U+1|0;var Q=M.t1(l[H]);Q==null||(l[H]=Q)}while(U<=$);return l}function Yp(n,r,t,a,e){var i;e===o?i=em:i=e,e=i;var l=V(),u=V(),s=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=m0(X1(_),1),c=t/16,d=Math.ceil(c),g=m0(X1(d),1),k=J().al_1,p=c8(),m=0;if(m<g)do{var b=m;m=m+1|0;var y=0;if(y<h)do{var B=y;y=y+1|0;var E=w(B,16),C=w(b,16),I=r-E|0,A=Math.min(16,I),q=t-C|0,x=Math.min(16,q),M=s;s=M+1|0,l.f(new K4(M,p,k,E,C,A,x,0,B,b,M0(),!0,p.sj_1,p.tj_1))}while(y<h)}while(m<g);var P=0;if(P<g)do{var L=P;P=P+1|0;var D=0;if(D<h)do{var R=D;if(D=D+1|0,(R+1|0)<h){var F=(R+1|0)*16,N=w(L,16),W=t-N|0,z=Math.min(16,W);if(z>=6){var K=z*.25,X=Math.min(4,K);u.f(new Kn(F,N+X,!1));var U=z*.75,$=Math.min(12,U);u.f(new Kn(F,N+$,!1))}else u.f(new Kn(F,N+z*.5,!1))}if((L+1|0)<g){var H=(L+1|0)*16,Q=w(R,16),Y=r-Q|0,Z=Math.min(16,Y);if(Z>=6){var r1=Z*.25,n1=Math.min(4,r1);u.f(new Kn(Q+n1,H,!0));var t1=Z*.75,T=Math.min(12,t1);u.f(new Kn(Q+T,H,!0))}else u.f(new Kn(Q+Z*.5,H,!0))}}while(D<h)}while(P<g);break;case 0:var a1=r/16,i1=Math.ceil(a1),l1=m0(X1(i1),1),h1=t/16,f1=Math.ceil(h1),p1=m0(X1(f1),1),b1=c5(),_1=0;if(_1<p1)do{var m1=_1;_1=_1+1|0;var v1=0;if(v1<l1)do{var o1=v1;v1=v1+1|0;var c1=w(o1,16),z1=w(m1,16),w1=s;s=w1+1|0;var T1=e(o1,m1),N1=r-c1|0,I1=Math.min(16,N1),C1=t-z1|0,k1=Math.min(16,C1);l.f(new K4(w1,b1,T1,c1,z1,I1,k1,0,o1,m1,M0(),!0,b1.sj_1,b1.tj_1))}while(v1<l1)}while(_1<p1);break;case 2:case 4:var g1=t2(a.co()),Z1=r/g1,M1=Math.ceil(Z1),D1=m0(X1(M1),1),s0=t/g1,r0=Math.ceil(s0),K1=m0(X1(r0),1),i0=g1===32?d8():y5(),$1=0;if($1<K1)do{var a0=$1;$1=$1+1|0;var Q1=0;if(Q1<D1)do{var e0=Q1;Q1=Q1+1|0;var V1=w(e0,g1),w0=w(a0,g1),c0=s;s=c0+1|0;var g0=e(e0,a0),E0=r-V1|0,l0=Math.min(g1,E0),S0=t-w0|0,k0=Math.min(g1,S0);l.f(new K4(c0,i0,g0,V1,w0,l0,k0,0,e0,a0,M0(),!0,i0.sj_1,i0.tj_1))}while(Q1<D1)}while($1<K1);break;case 3:break;default:Tn();break}return j(l,u)}function Zp(n,r,t,a,e,i,l){l=l===o?null:l;var u={_v:i},s=V(),f=l==null?null:l.el_1,_=l==null?null:l.fl_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var d=0;if(d<t)n:do{var g=d;d=d+1|0;var k=w(c,t)+g|0,p=_[k],m;if(p==null)continue n;m=p;var b=m,y=J().zk_1.t1(r[k]),B=y??J().al_1,E=u._v;u._v=E+1|0,s.f(new K4(E,b,B,g,c,1,1,1,g/16|0,c/16|0,J().do(b,B),J().mn(b,B.eh_1),J().eo(b,B),J().fo(b,B)))}while(d<t)}while(h<a);return s}switch(e.xj_1.y1_1){case 0:case 1:var C=j0().kn(e),I=C.equals(P4()),A=0;if(A<a)do{var q=A;A=A+1|0;var x=0;if(x<t)n:do{var M=x;if(x=x+1|0,(f==null?null:f[w(q,t)+M|0])===!0)continue n;var P=r[w(q,t)+M|0],L=J().zk_1.t1(P),D=L??J().al_1,R=j0().go(C,D.eh_1,e),F;!R&&!I&&e.fk_1&&J().mn(aa(),D.eh_1)?F=aa():F=C;var N=F,W=j0().go(N,D.eh_1,e),z=u._v;u._v=z+1|0,s.f(new K4(z,N,D,M,q,1,1,1,M/16|0,q/16|0,J().do(N,D),W,J().eo(N,D),J().fo(N,D)))}while(x<t)}while(A<a);break;case 2:var K=f==null?null:Tw(f),X=K??Er(w(t,a)),U=e.fk_1&&e.yj_1.equals(un()),$=e.yj_1.co();if($!=null){var H=t3(z4($,t),$),Q=H.v_1,Y=H.w_1,Z=H.x_1;if(Z>0&&Q<=Y||Z<0&&Y<=Q)do{var r1=Q;Q=Q+Z|0;var n1=0;if(n1<a)do{var t1=n1;n1=n1+1|0,If(t,X,r,e,s,u,r1-1|0,t1,2,1)}while(n1<a)}while(r1!==Y);var T=t3(z4($,a),$),a1=T.v_1,i1=T.w_1,l1=T.x_1;if(l1>0&&a1<=i1||l1<0&&i1<=a1)do{var h1=a1;a1=a1+l1|0;var f1=0;if(f1<t)do{var p1=f1;f1=f1+1|0,If(t,X,r,e,s,u,p1,h1-1|0,1,2)}while(f1<t)}while(h1!==i1)}var b1=J1([new j2(g3(),4,2),new j2(g3(),2,4),new j2(we(),4,1),new j2(we(),1,4),new j2(_8(),2,2),new j2(Hn(),2,1),new j2(Hn(),1,2),new j2(L6(),1,1)]),_1=0;if(_1<a)do{var m1=_1;_1=_1+1|0;var v1=0;if(v1<t)n:do{var o1=v1;if(v1=v1+1|0,X[w(m1,t)+o1|0])continue n;var c1=r[w(m1,t)+o1|0],z1=J().zk_1.t1(c1),w1=z1??J().al_1,T1=!1,N1=b1.j();r:for(;N1.k();){var I1=N1.l(),C1=I1.qb(),k1=I1.rb(),g1=I1.tf();if((o1+k1|0)>t||(m1+g1|0)>a)continue r;if(U){var Z1=o1/16|0,M1=((o1+k1|0)-1|0)/16|0,D1=m1/16|0,s0=((m1+g1|0)-1|0)/16|0;if(Z1!==M1||D1!==s0)continue r}if(w(k1,g1)>1&&e.fk_1&&!J().mn(C1,w1.eh_1))continue r;var r0=!0,K1=0;if(K1<g1)t:do{var i0=K1;K1=K1+1|0;var $1=0;if($1<k1)do{var a0=$1;$1=$1+1|0;var Q1=w(m1+i0|0,t)+(o1+a0|0)|0;if(X[Q1]||r[Q1]!==c1){r0=!1;break t}}while($1<k1)}while(K1<g1);if(r0){var e0=0;if(e0<g1)do{var V1=e0;e0=e0+1|0;var w0=0;if(w0<k1)do{var c0=w0;w0=w0+1|0,X[w(m1+V1|0,t)+(o1+c0|0)|0]=!0}while(w0<k1)}while(e0<g1);var g0=J().mn(C1,w1.eh_1),E0=u._v;u._v=E0+1|0,s.f(new K4(E0,C1,w1,o1,m1,k1,g1,1,o1/16|0,m1/16|0,J().do(C1,w1),g0,J().eo(C1,w1),J().fo(C1,w1))),T1=!0;break r}}if(!T1){X[w(m1,t)+o1|0]=!0;var l0=L6(),S0=u._v;u._v=S0+1|0,s.f(new K4(S0,l0,w1,o1,m1,1,1,1,o1/16|0,m1/16|0,J().do(l0,w1),J().mn(l0,w1.eh_1),J().eo(l0,w1),J().fo(l0,w1)))}}while(v1<t)}while(_1<a);break;case 3:var k0=zn(),v0=a-1|0;if(0<=v0)do{var f0=v0;v0=v0+-1|0;for(var b0=xr(),p0=0;p0<t;){for(var g2=r[w(f0,t)+p0|0],Y0=J().zk_1.t1(g2),d0=Y0??J().al_1,R0=1;R0<4&&(p0+R0|0)<t&&r[(w(f0,t)+p0|0)+R0|0]===g2;)R0=R0+1|0;var A0=b7(R0,1),z0=V(),U0=A0.v_1,N0=A0.w_1,P0=A0.x_1;if(P0>0&&U0<=N0||P0<0&&N0<=U0)do{var C2=U0;U0=U0+P0|0;var I2=C2,S2=Cf(c3,I2);(I2===1||!e.fk_1||J().mn(S2,d0.eh_1))&&z0.f(C2)}while(C2!==N0);var C0=z0,V0;if(e.fk_1&&f0<(a-1|0)){var D0;n:{for(var v2=C0.j();v2.k();){var T0=v2.l(),k2=p0+T0|0;if(k2===t||!k0.r(k2)){D0=T0;break n}}D0=null}var O2=D0;V0=O2??J2(C0)}else V0=J2(C0);var e2=V0,H0=Cf(n,e2),p2=u._v;u._v=p2+1|0,s.f(new K4(p2,H0,d0,p0,f0,e2,1,1,p0/16|0,f0/16|0,J().do(H0,d0),J().mn(H0,d0.eh_1),J().eo(H0,d0),J().fo(H0,d0))),p0=p0+e2|0,p0<t&&b0.f(p0)}k0=b0}while(0<=v0);break;default:Tn();break}return s}function Cf(n,r){switch(r){case 4:return ke();case 3:return F6();case 2:return h8();default:return ge()}}function Qp(n,r,t,a,e,i,l,u,s,f){s=s===o?null:s,f=f===o?h0():f;for(var _=x0(),h=r.j();h.k();){var c=h.l(),d=j(c.io_1,c.jo_1),g=_.t1(d),k=(g??0)+1|0;_.r2(d,k)}for(var p=t.j();p.k();){var m=p.l(),b=j(m.io_1,m.jo_1),y=_.t1(b),B=(y??0)+1|0;_.r2(b,B)}if(!a.m()){var E=j(V3(),J().al_1),C=_.t1(E),I=(C??0)+a.o()|0;_.r2(E,I)}for(var A=f.j();A.k();){var q=A.l(),x=J().zk_1.t1(q.wo_1),M=j(q.vo_1,x??J().al_1),P=_.t1(M),L=(P??0)+1|0;_.r2(M,L)}for(var D=_.w1(),R=y1(S1(D,10)),F=D.j();F.k();){var N=F.l(),W=N.p1(),z=N.q1(),K=W.qb(),X=W.rb(),U=J().eo(K,X),$=J().fo(K,X),H=J().do(K,X),Q=j0().go(K,X.eh_1,u),Y;if(s==null)Y=null;else{var Z=s.ip(K,X.eh_1);Y=Math.min(z,Z)}var r1=Y,n1=r1??0,t1;s==null&&!K.rj_1&&!K.equals(P4())&&(!H.equals(M0())||!Q)?t1=J().jp(X,K):t1=null;var T=t1,a1;T==null?a1=null:a1=J().eo(K,T);var i1=a1,l1=i1??U,h1=(U-l1)*z,f1=Math.max(0,h1),p1=U*(z-n1|0),b1=$*(z-n1|0),_1;if(K.rj_1)_1=0;else{var m1=l.t1(X.eh_1);_1=m1??0}var v1=new In(K,X,z,H,Q,U,$,p1,b1,_1,T,f1,n1);R.f(v1)}for(var o1=R,c1=im,z1=new Gr(c1),w1=lm(z1),T1=new Gr(w1),N1=I0(o1,T1),I1=V(),C1=N1.j();C1.k();){var k1=C1.l();k1.pg_1.rj_1||I1.f(k1)}for(var g1=0,Z1=I1.j();Z1.k();){var M1=Z1.l(),D1=g1;g1=D1+M1.wg_1}for(var s0=g1,r0=V(),K1=N1.j();K1.k();){var i0=K1.l();i0.pg_1.rj_1&&r0.f(i0)}for(var $1=0,a0=r0.j();a0.k();){var Q1=a0.l(),e0=$1;$1=e0+Q1.wg_1}for(var V1=$1,w0=s0+V1,c0=0,g0=N1.j();g0.k();){var E0=g0.l(),l0=c0;c0=l0+E0.xg_1}for(var S0=c0,k0=V(),v0=N1.j();v0.k();){var f0=v0.l();!f0.pg_1.rj_1&&f0.sg_1.equals(d2())&&k0.f(f0)}for(var b0=0,p0=k0.j();p0.k();){var g2=p0.l(),Y0=b0;b0=Y0+g2.ah_1}var d0=b0,R0;if(u.xj_1.equals(O6())){for(var A0=0,z0=r.j();z0.k();){var U0=z0.l(),N0=A0,P0=w(U0.mo_1,U0.no_1);A0=N0+J().eo(L6(),U0.jo_1)*P0}var C2=A0,I2=C2-s0;R0=Math.max(0,I2)}else R0=0;var S2=R0,C0=r.o(),V0=Math.max(1,C0),D0;n:{var v2;if(O(r,P1)?v2=r.m():v2=!1,v2){D0=0;break n}for(var T0=0,k2=r.j();k2.k();){var O2=k2.l();O2.ro_1.equals(M0())&&(T0=T0+1|0,q4(T0))}D0=T0}var e2=D0,H0;n:{var p2;if(O(r,P1)?p2=r.m():p2=!1,p2){H0=0;break n}for(var K0=0,u4=r.j();u4.k();){var B4=u4.l();B4.ro_1.equals(X0())&&(K0=K0+1|0,q4(K0))}H0=K0}var t4=H0,f2;n:{var G2;if(O(r,P1)?G2=r.m():G2=!1,G2){f2=0;break n}for(var N2=0,s4=r.j();s4.k();){var F4=s4.l();F4.ro_1.equals(d2())&&(N2=N2+1|0,q4(N2))}f2=N2}var C4=f2,I4=L0(e2*100/V0),O4=L0(C4*100/V0),a4=m0((100-I4|0)-O4|0,0),W2=w(e,i),v4=Math.max(1,W2),o2=new sa(w0,S0,s0,V1,d0,S2,w0/v4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,N1.o(),I4,a4,O4);return j(N1,o2)}function Vp(n,r,t,a,e,i,l,u,s,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),d=m0(X1(c),1),g=t/16,k=Math.ceil(g),p=m0(X1(k),1),m=Er(w(r,t)),b=0,y=a.j();y.k();){var B=y.l(),E=0,C=B.no_1;if(E<C)do{var I=E;E=E+1|0;var A=0,q=B.mo_1;if(A<q)do{var x=A;A=A+1|0;var M=w(B.lo_1+I|0,r)+(B.ko_1+x|0)|0;0<=M&&M<=(m.length-1|0)&&(m[M]&&(b=b+1|0),m[M]=!0)}while(A<q)}while(E<C)}var P=f==null?null:f.el_1,L=fd(m),D;n:{var R;if(O(L,P1)?R=L.m():R=!1,R){D=0;break n}var F=0,N=L.v_1,W=L.w_1;if(N<=W)do{var z=N;N=N+1|0;var K=z,X;m[K]?X=!1:X=(P==null?null:P[K])!==!0,X&&(F=F+1|0,q4(F))}while(z!==W);D=F}var U=D,$=U===0?ar():I8(),H=Nm(),Q=U===0?"100% Stud Foundation Verified":""+U+" Unanchored Studs",Y;switch(u.y1_1){case 1:Y="All "+(P==null?w(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:Y="All "+(P==null?w(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(P!=null?", and the plate itself fills every stud left off.":".");break;case 2:Y="All "+(P==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:Y="All "+(P==null?w(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:Y="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:Tn();break}_.f(new S4("foundation_check",$,H,Q,Y,U));var Z;u.equals(un())?Z=w(d-1|0,p)+w(p-1|0,d)|0:Z=0;var r1=Z;if(u.equals(un())){var n1;r1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+r1+" panel seams.";var t1=n1;_.f(new S4("technic_pin_check",ar(),P5(),r1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",t1,i.o()))}u.equals(Cn())&&w(d,p)>1&&_.f(new S4("plate_joint_check",ar(),P5(),""+w(d,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var T=u.co();if(T!=null){var a1=m0(((r+T|0)-1|0)/T|0,1),i1=m0(((t+T|0)-1|0)/T|0,1);if(w(a1,i1)>1){var l1=0,h1=t3(z4(T,r),T),f1=h1.v_1,p1=h1.w_1,b1=h1.x_1;if(b1>0&&f1<=p1||b1<0&&p1<=f1)do{var _1=f1;f1=f1+b1|0;var m1;n:{var v1;if(O(a,P1)?v1=a.m():v1=!1,v1){m1=!1;break n}for(var o1=a.j();o1.k();){var c1=o1.l();if(c1.ko_1<_1&&(c1.ko_1+c1.mo_1|0)>_1){m1=!0;break n}}m1=!1}m1&&(l1=l1+1|0)}while(_1!==p1);var z1=t3(z4(T,t),T),w1=z1.v_1,T1=z1.w_1,N1=z1.x_1;if(N1>0&&w1<=T1||N1<0&&T1<=w1)do{var I1=w1;w1=w1+N1|0;var C1;n:{var k1;if(O(a,P1)?k1=a.m():k1=!1,k1){C1=!1;break n}for(var g1=a.j();g1.k();){var Z1=g1.l();if(Z1.lo_1<I1&&(Z1.lo_1+Z1.no_1|0)>I1){C1=!0;break n}}C1=!1}C1&&(l1=l1+1|0)}while(I1!==T1);var M1=(a1-1|0)+(i1-1|0)|0,D1;n:{var s0;if(O(a,P1)?s0=a.m():s0=!1,s0){D1=0;break n}for(var r0=0,K1=a.j();K1.k();){var i0=K1.l();((i0.ko_1/T|0)!==(((i0.ko_1+i0.mo_1|0)-1|0)/T|0)||(i0.lo_1/T|0)!==(((i0.lo_1+i0.no_1|0)-1|0)/T|0))&&(r0=r0+1|0,q4(r0))}D1=r0}var $1=D1,a0=T===32?"3811":"4186";_.f(new S4("baseplate_joint_check",l1===M1?ar():ye(),P5(),l1===M1?""+w(a1,i1)+" Baseplates Joined on Top":""+(M1-l1|0)+" of "+M1+" Baseplate Seams Not Joined",a0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(l1===M1?""+$1+" pieces on top sit across the seams and hold them.":($1>0?"Only "+$1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),M1-l1|0))}}var Q1=0;if(s.xj_1.equals(E2())){for(var e0=0,V1=Array(t);e0<t;)V1[e0]=xr(),e0=e0+1|0;for(var w0=V1,c0=a.j();c0.k();){var g0=c0.l(),E0=g0.ko_1+g0.mo_1|0;E0<r&&w0[g0.lo_1].f(E0)}var l0=1;if(l0<r)do{var S0=l0;l0=l0+1|0;var k0=0,v0=0,f0=0;if(f0<t)do{var b0=f0;f0=f0+1|0,w0[b0].r(S0)?(k0=k0+1|0,k0>v0&&(v0=k0)):k0=0}while(f0<t);v0>=4&&(Q1=Q1+1|0)}while(l0<r);var p0=Q1===0?ar():ye(),g2=X_(),Y0=Q1===0?"Running-Bond Interlock Verified":""+Q1+" Vertical Shear Seams",d0;Q1===0?d0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":d0=""+Q1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.f(new S4("seam_stagger_check",p0,g2,Y0,d0,Q1,Q1>0&&!s.fk_1,"Enforce Seam Stagger"))}else if(s.xj_1.equals(O6())&&u.equals(un())){var R0;n:{var A0;if(O(a,P1)?A0=a.m():A0=!1,A0){R0=0;break n}for(var z0=0,U0=a.j();U0.k();){var N0=U0.l();((N0.ko_1/16|0)!==(((N0.ko_1+N0.mo_1|0)-1|0)/16|0)||(N0.lo_1/16|0)!==(((N0.lo_1+N0.no_1|0)-1|0)/16|0))&&(z0=z0+1|0,q4(z0))}R0=z0}var P0=R0;Q1=P0;var C2=P0===0?ar():ye(),I2=X_(),S2=P0===0?"Modular Panel Seams Respected":""+P0+" Plates Cross Frame Seams",C0;P0===0?C0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":C0=""+P0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.f(new S4("module_seam_check",C2,I2,S2,C0,P0,P0>0,"Split at Frame Seams"))}_.f(new S4("collision_check",b===0?ar():I8(),Dm(),b===0?"Zero Collisions & Legal Stud Pitch":""+b+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",b));for(var V0=V(),D0=a.j();D0.k();){var v2=D0.l();v2.so_1||V0.f(v2)}var T0=V0,k2=T0.m()?ar():I8(),O2=zm(),e2;T0.m()?e2="100% Real Official Mold \xD7 Color Combos":e2=""+T0.o()+" Unproduced Mold \xD7 Color Parts";var H0=e2,p2;if(T0.m())p2="Every placed element ID & color combination exists in official production records.";else{var K0=j0().kn(s);p2="Some selected colors were never produced in "+j0().kp(K0,s)+". Auto-fix substitutes legal production molds or colors."}var u4=p2,B4=T0.o(),t4=!T0.m();_.f(new S4("color_mold_legality",k2,O2,H0,u4,B4,t4,"Fix Illegal Parts"));var f2;if((f==null?null:f.gl_1)!=null)f2=h0();else{for(var G2=V(),N2=l.j();N2.k();){var s4=N2.l();!s4.pg_1.rj_1&&s4.sg_1.equals(d2())&&G2.f(s4)}f2=G2}for(var F4=f2,C4=0,I4=F4.j();I4.k();){var O4=I4.l(),a4=C4;C4=a4+O4.rg_1|0}var W2=C4;if(F4.m())_.f(new S4("rarity_ok",ar(),H_(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var v4=dn(F4,3).j();v4.k();){var o2=v4.l(),f4=o2.zg_1,Jn="rare_"+o2.qg_1.eh_1,kr=ye(),pr=H_(),x3=o2.qg_1.fh_1+" ("+o2.rg_1+"\xD7 "+j0().lp(o2.pg_1,s)+") is Rare/Retired",Yn;f4!=null?Yn="Est. $"+q3(o2.wg_1)+" ("+q3(o2.ug_1)+"/ea). Swap to Common "+f4.fh_1+" to save ~$"+q3(o2.ah_1)+".":Yn="High secondary-market scarcity increases build cost.";var mr=Yn,Pn=f4!=null,fn;f4==null?fn=null:fn="Swap \u2192 "+f4.fh_1;var on=fn;_.f(new S4(Jn,kr,pr,x3,mr,o2.rg_1,Pn,on,o2.qg_1.eh_1,f4==null?null:f4.eh_1,o2.ah_1))}var N4;n:{var D4;if(O(_,P1)?D4=_.m():D4=!1,D4){N4=0;break n}for(var V4=0,_n=_.j();_n.k();){var br=_n.l();br.np_1.equals(I8())&&(V4=V4+1|0,q4(V4))}N4=V4}var e6=N4,hn;n:{var yr;if(O(_,P1)?yr=_.m():yr=!1,yr){hn=0;break n}for(var cn=0,Zn=_.j();Zn.k();){var pt=Zn.l();pt.np_1.equals(ye())&&(cn=cn+1|0,q4(cn))}hn=cn}var i6=hn,xa=L1((100-w(e6,25)|0)-w(i6,8)|0,20,100);return new la(e6===0&&Q1===0,xa,_,W2,T0.o(),Q1,i.o(),d,p)}function nm(n,r,t,a,e,i,l,u,s){s=s===o?h0():s;var f=V(),_=1,h=y0();if(!e.m()){var c=J9(n,e,i,l),d=_;_=d+1|0;var g;i.m()?g="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":g="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.f(new qn(d,"Assemble Structural Backing",g,"Foundation",!0,e,i,c,zn(),new rr(0,0,r,t))),Y9(h,e)}if(u.xj_1.equals(E2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,b=Math.max(0,m),y=V(),B=a.j();B.k();){var E=B.l(),C=E.lo_1;b<=C&&C<=p&&y.f(E)}var I=y;if(!I.m()){var A=t-p|0,q=t-b|0,x=_;_=x+1|0,f.f(new qn(x,"Brick Courses "+A+"\u2013"+q,"Press firmly to interlock running-bond seams across row "+A+" to "+q,"Rows "+A+"\u2013"+q,!1,I,h0(),J9(n,I,h0(),l),Z9(h),new rr(0,b,r,(p-b|0)+1|0))),Y9(h,I)}p=b-1|0}else{for(var M=r/16,P=Math.ceil(M),L=m0(X1(P),1),D=t/16,R=Math.ceil(D),F=m0(X1(R),1),N=x0(),W=a.j();W.k();){var z=W.l(),K=j(z.qo_1,z.po_1),X=N.t1(K),U;if(X==null){var $=V();N.r2(K,$),U=$}else U=X;var H=U;H.f(z)}var Q=N,Y=0;if(Y<F)do{var Z=Y;Y=Y+1|0;var r1=Z2(Bu(65,Z)),n1=0;if(n1<L)n:do{var t1=n1;n1=n1+1|0;var T="Panel "+r1+(t1+1|0),a1=w(t1,16),i1=w(Z,16),l1=r-a1|0,h1=Math.min(16,l1),f1=t-i1|0,p1=Math.min(16,f1),b1=Q.t1(j(Z,t1)),_1=b1??h0();if(_1.m())continue n;for(var m1=x0(),v1=_1.j();v1.k();){var o1=v1.l(),c1=o1.jo_1.eh_1,z1=m1.t1(c1),w1;if(z1==null){var T1=V();m1.r2(c1,T1),w1=T1}else w1=z1;var N1=w1;N1.f(o1)}for(var I1=m1.w1(),C1=um(l),k1=new H3(C1),g1=I0(I1,k1),Z1=g1.o()>8?3:2,M1=mu(g1,Z1),D1=0,s0=M1.j();s0.k();){var r0=s0.l(),K1=D1;D1=K1+1|0;for(var i0=G0(K1),$1=V(),a0=r0.j();a0.k();){var Q1=a0.l(),e0=Q1.q1();en($1,e0)}for(var V1=$1,w0=V(),c0=r0.j();c0.k();){var g0=c0.l(),E0=J().zk_1.t1(g0.p1()),l0=E0==null?null:E0.fh_1;l0==null||w0.f(l0)}var S0=n2(w0," + "),k0=_;_=k0+1|0,f.f(new qn(k0,T+" \xB7 Pass "+(i0+1|0)+"/"+M1.o(),"Place "+V1.o()+" elements: "+S0,T,!1,V1,h0(),J9(c3,V1,h0(),l),Z9(h),new rr(a1,i1,h1,p1))),Y9(h,V1)}}while(n1<L)}while(Y<F)}for(var v0=u.xj_1.equals(E2()),f0=x0(),b0=s.j();b0.k();){var p0=b0.l(),g2=p0.cp_1,Y0=f0.t1(g2),d0;if(Y0==null){var R0=V();f0.r2(g2,R0),d0=R0}else d0=Y0;var A0=d0;A0.f(p0)}for(var z0=f0.w1(),U0=sm,N0=new H3(U0),P0=I0(z0,N0),C2=y1(S1(P0,10)),I2=P0.j();I2.k();){for(var S2=I2.l(),C0=S2.p1(),V0=S2.q1(),D0=x1().yp(C0,v0,u.yj_1.co()!=null,!x1().xp(s)),v2=D0.qb(),T0=D0.rb(),k2=new fe(V0),O2=Ua(k2),e2=O2.w1(),H0=y1(S1(e2,10)),p2=e2.j();p2.k();){var K0=p2.l(),u4=K0.p1(),B4=K0.q1(),t4=u4.qb(),f2=u4.rb(),G2=J().eo(t4,f2),N2=J().fo(t4,f2),s4=new In(t4,f2,B4,J().do(t4,f2),J().mn(t4,f2.eh_1),G2,N2,G2*B4,N2*B4,0);H0.f(s4)}var F4=vm,C4=new H3(F4),I4=I0(H0,C4),O4=j(C0,fm(v2,T0,V0,I4,r,t,h));C2.f(O4)}for(var a4=C2,W2=y1(f.o()+a4.o()|0),v4=V(),o2=a4.j();o2.k();){var f4=o2.l();v0&&f4.zb_1===0&&v4.f(f4)}for(var Jn=v4.j();Jn.k();){var kr=Jn.l();W2.f(kr.ac_1(0))}W2.p(f);for(var pr=V(),x3=a4.j();x3.k();){var Yn=x3.l();v0&&Yn.zb_1===0||pr.f(Yn)}for(var mr=pr.j();mr.k();){var Pn=mr.l();W2.f(Pn.ac_1(0))}for(var fn=y1(S1(W2,10)),on=0,N4=W2.j();N4.k();){var D4=N4.l(),V4=on;on=V4+1|0;var _n=G0(V4),br=D4.zp_1===(_n+1|0)?D4:D4.jq(_n+1|0);fn.f(br)}return fn}function J9(n,r,t,a){for(var e=x0(),i=r.j();i.k();){var l=i.l(),u=j(l.io_1,l.jo_1),s=e.t1(u),f=(s??0)+1|0;e.r2(u,f)}if(!t.m()){var _=j(V3(),J().al_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var d=e.w1(),g=y1(S1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.p1(),b=p.q1(),y=m.qb(),B=m.rb(),E=J().eo(y,B),C=J().fo(y,B),I=J().do(y,B),A=J().mn(y,B.eh_1),q=E*b,x=C*b,M;if(y.rj_1)M=0;else{var P=a.t1(B.eh_1);M=P??0}var L=new In(y,B,b,I,A,E,C,q,x,M);g.f(L)}var D=om,R=new P6(D);return I0(g,R)}function x6(n){this.kq_1=n}v(x6).ha=function(n,r){return this.kq_1(n,r)},v(x6).compare=function(n,r){return this.ha(n,r)},v(x6).h2=function(){return this.kq_1},v(x6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(x6).hashCode=function(){return q1(this.h2())};function M6(n){this.lq_1=n}v(M6).ha=function(n,r){return this.lq_1(n,r)},v(M6).compare=function(n,r){return this.ha(n,r)},v(M6).h2=function(){return this.lq_1},v(M6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(M6).hashCode=function(){return q1(this.h2())};function Gr(n){this.mq_1=n}v(Gr).ha=function(n,r){return this.mq_1(n,r)},v(Gr).compare=function(n,r){return this.ha(n,r)},v(Gr).h2=function(){return this.mq_1},v(Gr).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Gr).hashCode=function(){return q1(this.h2())};function H3(n){this.nq_1=n}v(H3).ha=function(n,r){return this.nq_1(n,r)},v(H3).compare=function(n,r){return this.ha(n,r)},v(H3).h2=function(){return this.nq_1},v(H3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(H3).hashCode=function(){return q1(this.h2())};function P6(n){this.oq_1=n}v(P6).ha=function(n,r){return this.oq_1(n,r)},v(P6).compare=function(n,r){return this.ha(n,r)},v(P6).h2=function(){return this.oq_1},v(P6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(P6).hashCode=function(){return q1(this.h2())};function rm(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function tm(n){return function(r,t){var a=n,e;a==null?e=null:e=J().zk_1.t1(a.pq(r,t));var i=e;return i??J().al_1}}function i8(n,r,t,a,e,i,l,u,s){if(0<=l&&l<n&&(0<=u&&u<r)){var f=w(w(u,n)+l|0,3);t[f]=yt(t[f]+a*s,0,255),t[f+1|0]=yt(t[f+1|0]+e*s,0,255),t[f+2|0]=yt(t[f+2|0]+i*s,0,255)}}function am(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function em(n,r){return J().al_1}function If(n,r,t,a,e,i,l,u,s,f){var _=w(u,n)+l|0,h=w((u+f|0)-1|0,n)+((l+s|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return G;var c=J().zk_1.t1(t[_]),d=c??J().al_1;if(a.fk_1&&!J().mn(Hn(),d.eh_1))return G;r[_]=!0,r[h]=!0;var g=i._v;i._v=g+1|0,e.f(new K4(g,Hn(),d,l,u,s,f,1,l/16|0,u/16|0,J().do(Hn(),d),J().mn(Hn(),d.eh_1),J().eo(Hn(),d),J().fo(Hn(),d)))}function im(n,r){var t=n.pg_1.rj_1,a=r.pg_1.rj_1;return u0(t,a)}function lm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,l=r.wg_1;e=u0(i,l)}return e}}function Y9(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.ho_1,i=n.t1(e),l;if(i==null){var u=n.o();n.r2(e,u),l=u}else l=i}return G}function Z9(n){return new ua(n,n.o())}function um(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),l=i??99;return u0(e,l)}}function sm(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function fe(n){this.qq_1=n}v(fe).p2=function(){return this.qq_1.j()},v(fe).rq=function(n){var r=J().zk_1.t1(n.wo_1);return j(n.vo_1,r??J().al_1)},v(fe).q2=function(n){return this.rq(n)};function vm(n,r){var t=r.rg_1,a=n.rg_1;return u0(t,a)}function fm(n,r,t,a,e,i,l){return function(u){return new qn(u,n,r+" ("+t.o()+" parts)","Frame",!0,h0(),h0(),a,Z9(l),new rr(0,0,e,i))}}function om(n,r){var t=r.rg_1,a=n.rg_1;return u0(t,a)}function na(){}v(na).sq=function(n,r){if(r.jk_1.wl())return R4.sq(n,r);var t=L1(r.uj_1,16,1024),a=L1(r.vj_1,16,1024),e=Ef(this,r),i=Kp(this,n,t,a,r),l=$p(this,i,t,a,e,r),u=Bf(this,l,t,a,r.ck_1,r.bk_1);return this.uq(i4.tq(u,t,a,r.jk_1.vl_1),r.km(t,a))},v(na).vq=function(n){return Ef(this,n)},v(na).wq=function(n,r,t,a){return Bf(this,n,r,t,a.ck_1,a.bk_1)},v(na).uq=function(n,r){return Hp(this,n,R4.xq(r))};var c3;function EI(){return c3}var qf;function oe(){if(qf)return G;qf=!0,Af=new l8("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),xf=new l8("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),Mf=new l8("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var Af,xf,Mf;function _m(){return oe(),[Sf(),hm(),Rf()]}function Q9(){return oe(),V9==null&&(V9=m4(_m())),V9}var V9;function l8(n,r,t,a,e,i){W1.call(this,n,r),this.ar_1=t,this.br_1=a,this.cr_1=e,this.dr_1=i}function Pf(n,r,t){return j0().kp(r,t.li_1)}function K3(n,r){var t;return o3(r,44)||o3(r,34)||o3(r,10)||o3(r,13)?t='"'+b6(r,'"','""')+'"':t=r,t}function Un(){n5=this,this.ch_1=te([j(1,15),j(11,0),j(86,71),j(85,72),j(5,4),j(3,14),j(7,1),j(6,2),j(4,25),j(2,19),j(88,70),j(34,27),j(156,322),j(63,272),j(59,320),j(69,28),j(80,288),j(110,191),j(150,84),j(120,308),j(42,73),j(71,26),j(104,29),j(89,85),j(39,3),j(220,1050),j(153,321),j(105,212),j(103,226),j(48,378),j(55,379),j(155,326),j(154,31),j(157,30),j(152,323),j(28,92),j(90,78),j(36,10),j(115,297),j(95,179),j(68,484),j(47,5),j(54,373),j(72,313),j(25,12),j(73,112),j(21,334),j(99,151),j(77,1103),j(65,82),j(49,503),j(10,8),j(9,7),j(236,1062),j(158,158),j(67,80),j(167,1136),j(241,1089)])}v(Un).er=function(n){var r=this.ch_1.t1(n),t=r??a2().hr(n);return t??n},v(Un).dh=function(n,r){return n.equals(P4())?j0().lp(n,r):this.ir(n)},v(Un).jr=function(n,r){var t;if(n.equals(P4())){var a=j0().pr(r),e=a==null?null:a.qr_1;t=e??"3024"}else{var i=$2().or(n);t=i??n.jj_1}return t},v(Un).ir=function(n){return n.equals(Q3())?"3070":n.jj_1},v(Un).ur=function(n,r){return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+r.cr_1+".csv"},v(Un).gi=function(n,r){if(r.m())return n.ui_1;for(var t=n.ui_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.vr())||a.f(i)}return a},v(Un).wr=function(n,r,t,a){var e=this.gi(n,t),i=L2();switch(r.y1_1){case 0:var l="Part,Color,Quantity,Is Spare";i.s6(l).t6(10);for(var u=e.j();u.k();){var s=u.l(),f=this.er(s.qg_1.eh_1),_=n2(J1([K3(this,this.jr(s.pg_1,n.li_1)),f.toString(),s.rg_1.toString(),"False"]),",");i.s6(_).t6(10)}break;case 1:var h="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";i.s6(h).t6(10);for(var c=e.j();c.k();){var d=c.l(),g=n2(J1(["P",K3(this,this.dh(d.pg_1,n.li_1)),K3(this,Pf(this,d.pg_1,n)),d.qg_1.eh_1.toString(),K3(this,a2().xr(d.qg_1)),d.rg_1.toString(),a.yh_1,K3(this,d.sg_1.bs_1),q3(d.vg_1),q3(d.xg_1)]),",");i.s6(g).t6(10)}break;case 2:var k="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";i.s6(k).t6(10);for(var p=e.j();p.k();){var m=p.l(),b=n2(J1([K3(this,this.dh(m.pg_1,n.li_1)),K3(this,Pf(this,m.pg_1,n)),m.qg_1.eh_1.toString(),K3(this,m.qg_1.fh_1),m.rg_1.toString(),K3(this,m.sg_1.as_1),q3(m.ug_1),q3(m.wg_1)]),",");i.s6(b).t6(10)}break;default:Tn();break}return i.toString()},v(Un).dj=function(n,r,t,a,e){return t=t===o?zn():t,a=a===o?va():a,e===o?this.wr(n,r,t,a):e.wr.call(this,n,r,t,a)},v(Un).cs=function(n){var r=L2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.mi_1+" x "+n.ni_1+" studs";r.s6(a).t6(10);var e="Style: "+n.li_1.xj_1.fs_1;r.s6(e).t6(10);var i="Backing: "+n.li_1.yj_1.zn_1;r.s6(i).t6(10);var l="Engineering Legality: "+(n.si_1.js_1?"100% LEGAL":"Needs Review")+" ("+n.si_1.ks_1+"/100)";r.s6(l).t6(10);var u="Total Pieces: "+n.vi_1.rk_1+" ("+n.vi_1.sk_1+" unique lots)";r.s6(u).t6(10);var s="Estimated Cost (Pick a Brick New): $"+q3(n.vi_1.kk_1);r.s6(s).t6(10);var f="Estimated Cost (BrickLink Market): $"+q3(n.vi_1.lk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.ui_1.j();h.k();){var c=h.l(),d="- "+this.dh(c.pg_1,n.li_1)+" ("+j0().ss(c.pg_1,n.li_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+q3(c.wg_1)+" ["+c.sg_1.bs_1+"]";r.s6(d).t6(10)}return r.toString()};var n5;function $3(){return n5==null&&new Un,n5}function Sf(){return oe(),Af}function hm(){return oe(),xf}function Rf(){return oe(),Mf}function u8(n,r){var t=an("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:dv(a);return e??0}function J3(n){this.ts_1=n}v(J3).ha=function(n,r){return this.ts_1(n,r)},v(J3).compare=function(n,r){return this.ha(n,r)},v(J3).h2=function(){return this.ts_1},v(J3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(J3).hashCode=function(){return q1(this.h2())};function Y3(n){this.us_1=n}v(Y3).ha=function(n,r){return this.us_1(n,r)},v(Y3).compare=function(n,r){return this.ha(n,r)},v(Y3).h2=function(){return this.us_1},v(Y3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Y3).hashCode=function(){return q1(this.h2())};function cm(n,r){var t=$0(n,"flash")&&!$0(n,"lite")?0:$0(n,"flash")?1:2,a=$0(r,"flash")&&!$0(r,"lite")?0:$0(r,"flash")?1:2;return u0(t,a)}function dm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=$0(r,"preview")||$0(r,"exp")?1:0,l=$0(t,"preview")||$0(t,"exp")?1:0;e=u0(i,l)}return e}}function wm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=u8(d3(),t),l=u8(d3(),r);e=u0(i,l)}return e}}function gm(n,r){var t=$0(n,"preview")?1:0,a=$0(r,"preview")?1:0;return u0(t,a)}function km(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=u8(d3(),t),l=u8(d3(),r);e=u0(i,l)}return e}}function pm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=$0(r,"flash")?0:1,l=$0(t,"flash")?0:1;e=u0(i,l)}return e}}function S6(){r5=this,this.vs_1=J1(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}v(S6).ws=function(n,r){for(var t=l6(n),a=V(),e=t.j();e.k();){var i=e.l(),l;if(i!==r&&s3(i,"gemini")){var u=d3().vs_1,s;n:{var f;if(O(u,P1)?f=u.m():f=!1,f){s=!0;break n}for(var _=u.j();_.k();){var h=_.l();if($0(i,h)){s=!1;break n}}s=!0}l=s}else l=!1;l&&a.f(i)}for(var c=V(),d=a.j();d.k();){var g=d.l();($0(g,"flash")||$0(g,"pro"))&&c.f(g)}var k=c,p=cm,m=new J3(p),b=dm(m),y=new J3(b),B=wm(y),E=new J3(B),C=I0(k,E);return dn(Y2(n4(r),C),4)},v(S6).xs=function(n){for(var r=l6(n),t=V(),a=r.j();a.k();){var e=a.l();s3(e,"gemini")&&$0(e,"image")&&t.f(e)}var i=t,l=gm,u=new Y3(l),s=km(u),f=new Y3(s),_=pm(f),h=new Y3(_);return dn(I0(i,h),3)},v(S6).ys=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!$0(a,"api key");break;default:t=!1;break}return t},v(S6).zs=function(n){var r=an("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=wv(a.fa().n(1)),i=Q0(a.fa().n(2)),l=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&l===5&&$0(n,"flash")?'{"thinkingBudget":0}':e===2&&l===5?'{"thinkingBudget":128}':null},v(S6).at=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&Tr("per[ _-]?day|free_tier|limit: 0",Lr()).e9(r))return null;var t=an('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:dv(e),l=li((i??(n===429?10:4))*1e3),u=V2(l,B0(500)),s;return S3(u,new e1(4e4,0))<=0?s=u:s=null,s};var r5;function d3(){return r5==null&&new S6,r5}function t5(){a5=this,this.bt_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.ct_1=Tr("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",Lr()),this.dt_1=Tr("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",Lr()),this.et_1=Tr("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",Lr()),this.ft_1=Tr("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",Lr()),this.gt_1=Tr("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",Lr()),this.ht_1=Tr("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",Lr())}v(t5).it=function(n){var r=u1(b4(T2(n)?n:d1()));if(B1(r)===0)return!1;var t=s3(r,"can you",!0)||s3(r,"could you",!0);if(!t&&this.ct_1.e9(r))return!1;var a=Tr("^(can|could) you\\s+",Lr()).h9(r,""),e=this.ft_1.g9(a),i=e==null?null:e.fa(),l=i==null?null:i.n(1);return this.dt_1.e9(a)||l!=null&&!this.gt_1.e9(l)||this.et_1.e9(a)||this.ht_1.e9(a)};var a5;function mm(){return a5==null&&new t5,a5}var Tf;function _e(){if(Tf)return G;Tf=!0,Lf=new s8("COMMON",0,"Common \xB7 Pick a Brick","Common"),Ff=new s8("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),Of=new s8("RARE_RETIRED",2,"Rare / Retired","Rare")}var Lf,Ff,Of;function bm(){return _e(),[M0(),X0(),d2()]}function ym(){return _e(),e5==null&&(e5=m4(bm())),e5}var e5;function s8(n,r,t,a){W1.call(this,n,r),this.as_1=t,this.bs_1=a}function R1(n,r,t,a,e,i,l,u,s,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=l,this.lh_1=u,this.mh_1=s,this.nh_1=f,this.oh_1=rn(Et(Na(this.gh_1,16),new e1(255,0))),this.ph_1=rn(Et(Na(this.gh_1,8),new e1(255,0))),this.qh_1=rn(Et(this.gh_1,new e1(255,0)));var _=Z3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}v(R1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},v(R1).hashCode=function(){var n=this.eh_1;return n=w(n,31)+b2(this.fh_1)|0,n=w(n,31)+this.gh_1.hashCode()|0,n=w(n,31)+this.hh_1.hashCode()|0,n=w(n,31)+r2(this.ih_1)|0,n=w(n,31)+A2(this.jh_1)|0,n=w(n,31)+A2(this.kh_1)|0,n=w(n,31)+A2(this.lh_1)|0,n=w(n,31)+A2(this.mh_1)|0,n=w(n,31)+A2(this.nh_1)|0,n},v(R1).equals=function(n){return this===n?!0:!(!(n instanceof R1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!tn(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!s1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var Nf;function Xn(){if(Nf)return G;Nf=!0,Df=new w3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),zf=new w3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),Gf=new w3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),Wf=new w3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),Uf=new w3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),Xf=new w3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),Hf=new w3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),Kf=new w3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),$f=new w3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var Df,zf,Gf,Wf,Uf,Xf,Hf,Kf,$f;function jm(){return Xn(),[ta(),Am(),xm(),f8(),Mm(),Pm(),Sm(),Rm(),__()]}function R6(){return Xn(),i5==null&&(i5=m4(jm())),i5}var i5;function w3(n,r,t,a){W1.call(this,n,r),this.lt_1=t,this.mt_1=a}var Jf;function H1(){if(Jf)return G;Jf=!0,Yf=new Y1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),Zf=new Y1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),Qf=new Y1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),Vf=new Y1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),no=new Y1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),ro=new Y1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),to=new Y1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),ao=new Y1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),eo=new Y1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),io=new Y1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),lo=new Y1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),uo=new Y1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),so=new Y1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),vo=new Y1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),fo=new Y1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),oo=new Y1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),_o=new Y1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),ho=new Y1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),co=new Y1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),wo=new Y1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),go=new Y1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),ko=new Y1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),po=new Y1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),mo=new Y1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),bo=new Y1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),yo=new Y1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),jo=new Y1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),Eo=new Y1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),Bo=new Y1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),Co=new Y1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),Io=new Y1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),qo=new Y1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),Ao=new Y1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),xo=new Y1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),Mo=new Y1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),Po=new Y1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),So=new Y1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),Ro=new Y1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),To=new Y1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),Lo=new Y1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),Fo=new Y1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),Oo=new Y1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),No=new Y1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),Do=new Y1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),zo=new Y1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),Go=new Y1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),Wo=new Y1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),Uo=new Y1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),Xo=new Y1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),Ho=new Y1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),Ko=new Y1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var Yf,Zf,Qf,Vf,no,ro,to,ao,eo,io,lo,uo,so,vo,fo,oo,_o,ho,co,wo,go,ko,po,mo,bo,yo,jo,Eo,Bo,Co,Io,qo,Ao,xo,Mo,Po,So,Ro,To,Lo,Fo,Oo,No,Do,zo,Go,Wo,Uo,Xo,Ho,Ko;function Em(){return H1(),[o8(),aa(),L6(),Q3(),Hn(),_8(),we(),g3(),ge(),h8(),F6(),ke(),c5(),c8(),d8(),V3(),d5(),w5(),w8(),pe(),h_(),c_(),g8(),g5(),d_(),w_(),k5(),k8(),p5(),m5(),b5(),p8(),g_(),ea(),P4(),y5(),j5(),m8(),E5(),B5(),k_(),p_(),m_(),b_(),y_(),Tm(),b8(),y8(),j_(),E_(),B_()]}function $o(){return H1(),l5==null&&(l5=m4(Em())),l5}var l5;function Y1(n,r,t,a,e,i,l,u,s,f,_,h,c){W1.call(this,n,r),this.jj_1=t,this.kj_1=a,this.lj_1=e,this.mj_1=i,this.nj_1=l,this.oj_1=u,this.pj_1=s,this.qj_1=f,this.rj_1=_,this.sj_1=h,this.tj_1=c}var Jo;function ra(){if(Jo)return G;Jo=!0,Yo=new ce("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",o8()),Zo=new ce("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",aa()),Qo=new ce("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",L6()),Vo=new ce("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",ge())}var Yo,Zo,Qo,Vo;function Bm(){return ra(),[nr(),C5(),O6(),E2()]}function he(){return ra(),u5==null&&(u5=m4(Bm())),u5}var u5;function ce(n,r,t,a,e,i){W1.call(this,n,r),this.fs_1=t,this.gs_1=a,this.hs_1=e,this.is_1=i}var n_;function Wr(){if(n_)return G;n_=!0,r_=new T6("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),t_=new T6("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),a_=new T6("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),e_=new T6("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),i_=new T6("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),s5==null&&new l_}var r_,t_,a_,e_,i_;function l_(){s5=this,this.nt_1=J1([Cn(),un(),I5(),C_(),me()])}var s5;function Cm(){return Wr(),s5}function Im(){return Wr(),[Cn(),un(),I5(),me(),C_()]}function u_(){return Wr(),v5==null&&(v5=m4(Im())),v5}var v5;function T6(n,r,t,a,e){W1.call(this,n,r),this.zn_1=t,this.ao_1=a,this.bo_1=e}v(T6).co=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var s_;function de(){if(s_)return G;s_=!0,v_=new v8("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),f_=new v8("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),o_=new v8("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var v_,f_,o_;function qm(){return de(),[q5(),j8(),E8()]}function f5(){return de(),o5==null&&(o5=m4(qm())),o5}var o5;function v8(n,r,t,a,e){W1.call(this,n,r),this.qt_1=t,this.rt_1=a,this.st_1=e}function Bn(){_5=this,this.wk_1=J1([new R1(1,"White",new e1(-723724,0),M0(),1,!0,!0,!0,!0,!0),new R1(11,"Black",new e1(-14996940,0),M0(),1,!0,!0,!0,!0,!0),new R1(86,"Light Bluish Gray",new e1(-6249047,0),M0(),1,!0,!0,!0,!1,!1),new R1(85,"Dark Bluish Gray",new e1(-9671064,0),M0(),1.05,!0,!0,!0,!1,!1),new R1(5,"Bright Red",new e1(-3597815,0),M0(),1,!0,!0,!1,!1,!0),new R1(3,"Bright Yellow",new e1(-864969,0),M0(),1,!0,!0,!1,!1,!0),new R1(7,"Bright Blue",new e1(-16755265,0),M0(),1,!0,!0,!1,!1,!0),new R1(6,"Bright Green",new e1(-14452671,0),M0(),1.05,!0,!0,!1,!0,!1),new R1(4,"Bright Orange",new e1(-95720,0),M0(),1.1,!0,!1,!1,!1,!0),new R1(2,"Tan",new e1(-1782370,0),M0(),1.05,!0,!1,!1,!0,!1),new R1(88,"Reddish Brown",new e1(-10999278,0),M0(),1.05,!0,!1,!1,!0,!1),new R1(34,"Lime",new e1(-4462325,0),M0(),1.1,!0,!1,!1,!0,!0),new R1(156,"Medium Azure",new e1(-13193537,0),M0(),1.15,!0,!1,!1,!1,!0),new R1(63,"Dark Blue",new e1(-16108445,0),M0(),1.15,!0,!1,!1,!1,!0),new R1(59,"Dark Red",new e1(-9302513,0),M0(),1.15,!0,!1,!1,!0,!1),new R1(69,"Dark Tan",new e1(-6976909,0),M0(),1.15,!0,!1,!1,!0,!1),new R1(80,"Dark Green",new e1(-15186382,0),M0(),1.15,!0,!1,!1,!0,!1),new R1(110,"Bright Light Orange",new e1(-476355,0),M0(),1.15,!0,!1,!1,!0,!0),new R1(150,"Medium Nougat",new e1(-3379158,0),M0(),1.15,!0,!1,!1,!0,!1),new R1(120,"Dark Brown",new e1(-13295360,0),M0(),1.15,!0,!1,!1,!0,!1),new R1(42,"Medium Blue",new e1(-10841125,0),M0(),1.15,!0,!1,!1,!1,!0),new R1(71,"Magenta",new e1(-7194248,0),M0(),1.2,!0,!1,!1,!1,!0),new R1(104,"Bright Pink",new e1(-1790520,0),M0(),1.2,!0,!1,!1,!1,!0),new R1(89,"Dark Purple",new e1(-12634479,0),M0(),1.2,!0,!1,!1,!1,!0),new R1(39,"Dark Turquoise",new e1(-16740453,0),X0(),1.75,!0,!1,!1,!0,!0),new R1(220,"Coral",new e1(-38513,0),X0(),1.8,!0,!1,!1,!0,!0),new R1(153,"Dark Azure",new e1(-16282679,0),X0(),1.6,!0,!1,!1,!1,!0),new R1(105,"Bright Light Blue",new e1(-6306839,0),X0(),1.65,!0,!1,!1,!1,!0),new R1(103,"Bright Light Yellow",new e1(-4038,0),X0(),1.65,!0,!1,!1,!1,!0),new R1(48,"Sand Green",new e1(-6243156,0),X0(),1.85,!0,!1,!1,!0,!1),new R1(55,"Sand Blue",new e1(-10455903,0),X0(),1.85,!0,!1,!1,!0,!1),new R1(155,"Olive Green",new e1(-6579622,0),X0(),1.8,!0,!1,!1,!0,!1),new R1(154,"Lavender",new e1(-1976851,0),X0(),1.75,!0,!1,!1,!1,!0),new R1(157,"Medium Lavender",new e1(-5474118,0),X0(),1.75,!0,!1,!1,!1,!0),new R1(152,"Light Aqua",new e1(-5389376,0),X0(),1.8,!0,!1,!1,!0,!1),new R1(28,"Nougat",new e1(-3108504,0),X0(),1.85,!0,!1,!1,!0,!1),new R1(90,"Light Nougat",new e1(-600141,0),X0(),1.9,!0,!1,!1,!0,!1),new R1(36,"Bright Yellowish Green",new e1(-11821238,0),X0(),1.6,!0,!1,!1,!0,!1),new R1(115,"Pearl Gold",new e1(-5603538,0),X0(),1.95,!0,!1,!1,!0,!1),new R1(95,"Flat Silver",new e1(-7764088,0),X0(),1.7,!1,!1,!0,!1,!1),new R1(68,"Dark Orange",new e1(-5679872,0),X0(),1.75,!0,!1,!1,!0,!1),new R1(47,"Dark Pink",new e1(-3641184,0),X0(),1.75,!0,!1,!1,!1,!0),new R1(54,"Sand Purple",new e1(-8102268,0),d2(),9.5,!1,!1,!1,!1,!1),new R1(72,"Maersk Blue",new e1(-13266237,0),d2(),11.2,!1,!1,!1,!1,!1),new R1(25,"Salmon",new e1(-888738,0),d2(),8.4,!1,!1,!1,!1,!1),new R1(73,"Medium Violet",new e1(-7106076,0),d2(),7.8,!1,!1,!1,!1,!1),new R1(21,"Chrome Gold",new e1(-4479683,0),d2(),16.5,!1,!1,!1,!1,!1),new R1(99,"Very Light Bluish Gray",new e1(-1645600,0),d2(),6.2,!1,!1,!0,!1,!1)]),this.xk_1=J1([new R1(77,"Pearl Titanium",new e1(-12698567,0),X0(),1.8,!1,!1,!1,!1,!1),new R1(65,"Metallic Gold",new e1(-2380748,0),X0(),1.8,!1,!1,!1,!1,!1),new R1(49,"Very Light Gray",new e1(-1645606,0),d2(),4,!1,!1,!1,!1,!1),new R1(10,"Dark Gray",new e1(-9605540,0),d2(),3,!1,!1,!1,!1,!1),new R1(9,"Light Gray",new e1(-6577763,0),d2(),3,!1,!1,!1,!1,!1),new R1(236,"Vibrant Yellow",new e1(-1320960,0),X0(),1.8,!1,!1,!1,!1,!1),new R1(158,"Yellowish Green",new e1(-2101595,0),X0(),1.7,!1,!1,!1,!1,!1),new R1(67,"Metallic Silver",new e1(-5920332,0),X0(),1.8,!1,!1,!1,!1,!1),new R1(167,"Reddish Orange",new e1(-3519477,0),X0(),1.8,!1,!1,!1,!1,!1),new R1(241,"Warm Tan",new e1(-3366029,0),X0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=Y2(this.wk_1,this.xk_1),t=m0(S1(r,10),16),a=mn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.yk_1=a;for(var u=this,s=$2().tt(this.yk_1.u1()),f=m0(S1(s,10),16),_=mn(f),h=s.j();h.k();){var c=h.l(),d=c.eh_1;_.r2(d,c)}u.zk_1=Fv(this.yk_1,_),this.al_1=H2(this.zk_1,11),this.bl_1=H2(this.zk_1,85);for(var g=this,k=xr(),p=J1([54,72,25,73,21,99]),m=p.j();m.k();){var b=m.l();k.f(j(o8(),b)),k.f(j(g3(),b)),k.f(j(we(),b)),k.f(j(F6(),b)),k.f(j(ke(),b))}k.f(j(Q3(),21)),k.f(j(Hn(),21)),k.f(j(_8(),21)),k.f(j(ge(),21)),k.f(j(h8(),21)),k.f(j(g3(),220)),k.f(j(F6(),220)),k.f(j(g3(),154)),k.f(j(F6(),154)),k.f(j(g3(),152)),k.f(j(g3(),95)),k.f(j(ke(),95)),k.f(j(F6(),115)),k.f(j(g3(),90)),g.cl_1=k.y3()}v(Bn).ut=function(){for(var n=this,r=$2().tt(this.yk_1.u1()),t=m0(S1(r,10),16),a=mn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.zk_1=Fv(this.yk_1,a)},v(Bn).vt=function(n){var r=this.yk_1;return(O(r,o0)?r:d1()).r1(n)},v(Bn).mn=function(n,r){if(n.equals(c8())||n.equals(V3()))return r===11;if(n.equals(d8()))return _r().yl_1.r(r);if(n.equals(y5()))return _r().zl_1.r(r);if(n.equals(c5()))return _r().xl_1.r(r);if(n.equals(P4()))return!0;var t=$2().wt(n);return t!=null?t.r(r):!this.cl_1.r(j(n,r))},v(Bn).xt=function(n){var r;switch(n.y1_1){case 0:for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(d2())||a.f(i)}r=a;break;case 1:for(var l=this.wk_1,u=V(),s=l.j();s.k();){var f=s.l();f.jh_1&&u.f(f)}r=u;break;case 2:for(var _=this.wk_1,h=V(),c=_.j();c.k();){var d=c.l();d.hh_1.equals(M0())&&h.f(d)}r=h;break;case 3:r=this.wk_1;break;case 4:for(var g=this.wk_1,k=V(),p=g.j();p.k();){var m=p.l();m.kh_1&&k.f(m)}r=k;break;case 5:for(var b=this.wk_1,y=V(),B=b.j();B.k();){var E=B.l();E.lh_1&&!E.hh_1.equals(d2())&&y.f(E)}r=y;break;case 6:for(var C=this.wk_1,I=V(),A=C.j();A.k();){var q=A.l();q.mh_1&&I.f(q)}r=I;break;case 7:for(var x=this.wk_1,M=V(),P=x.j();P.k();){var L=P.l();L.nh_1&&M.f(L)}r=M;break;case 8:for(var D=this.wk_1,R=V(),F=D.j();F.k();){var N=F.l();N.hh_1.equals(d2())||R.f(N)}r=R;break;default:Tn();break}return r},v(Bn).do=function(n,r){return n.rj_1?M0():!this.mn(n,r.eh_1)||r.hh_1.equals(d2())||r.hh_1.equals(X0())&&w(n.mj_1,n.nj_1)>=4?d2():r.hh_1},v(Bn).eo=function(n,r){if(n.rj_1)return n.sj_1;var t=r.hh_1.equals(d2())&&w(n.mj_1,n.nj_1)>=2?1.35:1;return u6(n.sj_1*r.ih_1*t,.04)},v(Bn).fo=function(n,r){if(n.rj_1)return n.tj_1;var t=r.hh_1.equals(d2())&&w(n.mj_1,n.nj_1)>=2?1.45:1;return u6(n.tj_1*r.ih_1*t,.02)},v(Bn).jp=function(n,r){for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(M0())&&J().mn(r,i.eh_1)&&a.f(i)}var l=a,u;n:{var s=l.j();if(!s.k()){u=null;break n}var f=s.l();if(!s.k()){u=f;break n}var _=f,h=J().wn(n,_);do{var c=s.l(),d=J().wn(n,c);_2(h,d)>0&&(f=c,h=d)}while(s.k());u=f}var g=u;return g??this.al_1},v(Bn).wn=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},v(Bn).vn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,l=t-a.th_1,u=e*e+i*i+l*l;return Math.sqrt(u)};var _5;function J(){return _5==null&&new Bn,_5}function Z3(n,r,t){var a=n/255,e=r/255,i=t/255,l;if(a>.04045){var u=(a+.055)/1.055;l=Math.pow(u,2.4)}else l=a/12.92;a=l;var s;if(e>.04045){var f=(e+.055)/1.055;s=Math.pow(f,2.4)}else s=e/12.92;e=s;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,d=(a*.2126729+e*.7151522+i*.072175)/1,g=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=h5(c),p=h5(d),m=h5(g),b=116*p-16,y=500*(k-p),B=200*(p-m);return new Float32Array([b,y,B])}function h5(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function M0(){return _e(),Lf}function X0(){return _e(),Ff}function d2(){return _e(),Of}function ta(){return Xn(),Df}function Am(){return Xn(),zf}function xm(){return Xn(),Gf}function f8(){return Xn(),Wf}function Mm(){return Xn(),Uf}function Pm(){return Xn(),Xf}function Sm(){return Xn(),Hf}function Rm(){return Xn(),Kf}function __(){return Xn(),$f}function o8(){return H1(),Yf}function aa(){return H1(),Zf}function L6(){return H1(),Qf}function Q3(){return H1(),Vf}function Hn(){return H1(),no}function _8(){return H1(),ro}function we(){return H1(),to}function g3(){return H1(),ao}function ge(){return H1(),eo}function h8(){return H1(),io}function F6(){return H1(),lo}function ke(){return H1(),uo}function c5(){return H1(),so}function c8(){return H1(),vo}function d8(){return H1(),fo}function V3(){return H1(),oo}function d5(){return H1(),_o}function w5(){return H1(),ho}function w8(){return H1(),co}function pe(){return H1(),wo}function h_(){return H1(),go}function c_(){return H1(),ko}function g8(){return H1(),po}function g5(){return H1(),mo}function d_(){return H1(),bo}function w_(){return H1(),yo}function k5(){return H1(),jo}function k8(){return H1(),Eo}function p5(){return H1(),Bo}function m5(){return H1(),Co}function b5(){return H1(),Io}function p8(){return H1(),qo}function g_(){return H1(),Ao}function ea(){return H1(),xo}function P4(){return H1(),Mo}function y5(){return H1(),Po}function j5(){return H1(),So}function m8(){return H1(),Ro}function E5(){return H1(),To}function B5(){return H1(),Lo}function k_(){return H1(),Fo}function p_(){return H1(),Oo}function m_(){return H1(),No}function b_(){return H1(),Do}function y_(){return H1(),zo}function Tm(){return H1(),Go}function b8(){return H1(),Wo}function y8(){return H1(),Uo}function j_(){return H1(),Xo}function E_(){return H1(),Ho}function B_(){return H1(),Ko}function nr(){return ra(),Yo}function C5(){return ra(),Zo}function O6(){return ra(),Qo}function E2(){return ra(),Vo}function Cn(){return Wr(),r_}function un(){return Wr(),t_}function I5(){return Wr(),a_}function me(){return Wr(),e_}function C_(){return Wr(),i_}function q5(){return de(),v_}function j8(){return de(),f_}function E8(){return de(),o_}function I_(){A5=this,this.yt_1=J1([new e4("16\xD716",16,16,"Mini"),new e4("24\xD724",24,24,"Compact"),new e4("32\xD732",32,32,"Standard"),new e4("48\xD748",48,48,"Art Wall"),new e4("32\xD748",32,48,"Portrait"),new e4("48\xD732",48,32,"Wide"),new e4("64\xD764",64,64,"Gallery"),new e4("96\xD796",96,96,"Grand"),new e4("128\xD7128",128,128,"Huge"),new e4("256\xD7256",256,256,"Wall"),new e4("512\xD7512",512,512,"Giant"),new e4("1024\xD71024",1024,1024,"Max")])}var A5;function q_(){return A5==null&&new I_,A5}function e4(n,r,t,a){q_(),this.zt_1=n,this.au_1=r,this.bu_1=t,this.cu_1=a}v(e4).toString=function(){return"SizePreset(label="+this.zt_1+", widthStuds="+this.au_1+", heightStuds="+this.bu_1+", tag="+this.cu_1+")"},v(e4).hashCode=function(){var n=b2(this.zt_1);return n=w(n,31)+this.au_1|0,n=w(n,31)+this.bu_1|0,n=w(n,31)+b2(this.cu_1)|0,n},v(e4).equals=function(n){return this===n?!0:!(!(n instanceof e4)||this.zt_1!==n.zt_1||this.au_1!==n.au_1||this.bu_1!==n.bu_1||this.cu_1!==n.cu_1)};function H4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?nr():a,e=e===o?Cn():e,i=i===o?ta():i,l=l===o?zn():l,u=u===o?ae():u,s=s===o?8:s,f=f===o?!0:f,_=_===o?j8():_,h=h===o?!0:h,c=c===o?0:c,d=d===o?1.08:d,g=g===o?1.12:g,k=k===o?An().du_1:k,this.uj_1=n,this.vj_1=r,this.wj_1=t,this.xj_1=a,this.yj_1=e,this.zj_1=i,this.ak_1=l,this.bk_1=u,this.ck_1=s,this.dk_1=f,this.ek_1=_,this.fk_1=h,this.gk_1=c,this.hk_1=d,this.ik_1=g,this.jk_1=k}v(H4).ju=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return new H4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k)},v(H4).km=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p){return n=n===o?this.uj_1:n,r=r===o?this.vj_1:r,t=t===o?this.wj_1:t,a=a===o?this.xj_1:a,e=e===o?this.yj_1:e,i=i===o?this.zj_1:i,l=l===o?this.ak_1:l,u=u===o?this.bk_1:u,s=s===o?this.ck_1:s,f=f===o?this.dk_1:f,_=_===o?this.ek_1:_,h=h===o?this.fk_1:h,c=c===o?this.gk_1:c,d=d===o?this.hk_1:d,g=g===o?this.ik_1:g,k=k===o?this.jk_1:k,p===o?this.ju(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k):p.ju.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k)},v(H4).toString=function(){return"MosaicConfig(widthStuds="+this.uj_1+", heightStuds="+this.vj_1+", lockAspectRatio="+this.wj_1+", buildStyle="+this.xj_1.toString()+", backingSystem="+this.yj_1.toString()+", palettePreset="+this.zj_1.toString()+", disabledColorIds="+u1(this.ak_1)+", forcedColorSwaps="+u1(this.bk_1)+", colorTolerance="+this.ck_1+", ditheringEnabled="+this.dk_1+", rarityPreference="+this.ek_1.toString()+", enforceLegalConnections="+this.fk_1+", brightness="+this.gk_1+", contrast="+this.hk_1+", saturation="+this.ik_1+", extras="+this.jk_1.toString()+")"},v(H4).hashCode=function(){var n=this.uj_1;return n=w(n,31)+this.vj_1|0,n=w(n,31)+A2(this.wj_1)|0,n=w(n,31)+this.xj_1.hashCode()|0,n=w(n,31)+this.yj_1.hashCode()|0,n=w(n,31)+this.zj_1.hashCode()|0,n=w(n,31)+q1(this.ak_1)|0,n=w(n,31)+q1(this.bk_1)|0,n=w(n,31)+r2(this.ck_1)|0,n=w(n,31)+A2(this.dk_1)|0,n=w(n,31)+this.ek_1.hashCode()|0,n=w(n,31)+A2(this.fk_1)|0,n=w(n,31)+r2(this.gk_1)|0,n=w(n,31)+r2(this.hk_1)|0,n=w(n,31)+r2(this.ik_1)|0,n=w(n,31)+this.jk_1.hashCode()|0,n},v(H4).equals=function(n){return this===n?!0:!(!(n instanceof H4)||this.uj_1!==n.uj_1||this.vj_1!==n.vj_1||this.wj_1!==n.wj_1||!this.xj_1.equals(n.xj_1)||!this.yj_1.equals(n.yj_1)||!this.zj_1.equals(n.zj_1)||!s1(this.ak_1,n.ak_1)||!s1(this.bk_1,n.bk_1)||!s1(this.ck_1,n.ck_1)||this.dk_1!==n.dk_1||!this.ek_1.equals(n.ek_1)||this.fk_1!==n.fk_1||!s1(this.gk_1,n.gk_1)||!s1(this.hk_1,n.hk_1)||!s1(this.ik_1,n.ik_1)||!this.jk_1.equals(n.jk_1))};function K4(n,r,t,a,e,i,l,u,s,f,_,h,c,d){this.ho_1=n,this.io_1=r,this.jo_1=t,this.ko_1=a,this.lo_1=e,this.mo_1=i,this.no_1=l,this.oo_1=u,this.po_1=s,this.qo_1=f,this.ro_1=_,this.so_1=h,this.to_1=c,this.uo_1=d}v(K4).toString=function(){return"PlacedPiece(id="+this.ho_1+", part="+this.io_1.toString()+", color="+this.jo_1.toString()+", x="+this.ko_1+", y="+this.lo_1+", width="+this.mo_1+", height="+this.no_1+", layer="+this.oo_1+", moduleCol="+this.po_1+", moduleRow="+this.qo_1+", rarityTier="+this.ro_1.toString()+", isColorLegal="+this.so_1+", pabUnitPrice="+this.to_1+", blUnitPrice="+this.uo_1+")"},v(K4).hashCode=function(){var n=this.ho_1;return n=w(n,31)+this.io_1.hashCode()|0,n=w(n,31)+this.jo_1.hashCode()|0,n=w(n,31)+this.ko_1|0,n=w(n,31)+this.lo_1|0,n=w(n,31)+this.mo_1|0,n=w(n,31)+this.no_1|0,n=w(n,31)+this.oo_1|0,n=w(n,31)+this.po_1|0,n=w(n,31)+this.qo_1|0,n=w(n,31)+this.ro_1.hashCode()|0,n=w(n,31)+A2(this.so_1)|0,n=w(n,31)+r2(this.to_1)|0,n=w(n,31)+r2(this.uo_1)|0,n},v(K4).equals=function(n){return this===n?!0:!(!(n instanceof K4)||this.ho_1!==n.ho_1||!this.io_1.equals(n.io_1)||!this.jo_1.equals(n.jo_1)||this.ko_1!==n.ko_1||this.lo_1!==n.lo_1||this.mo_1!==n.mo_1||this.no_1!==n.no_1||this.oo_1!==n.oo_1||this.po_1!==n.po_1||this.qo_1!==n.qo_1||!this.ro_1.equals(n.ro_1)||this.so_1!==n.so_1||!s1(this.to_1,n.to_1)||!s1(this.uo_1,n.uo_1))};function Kn(n,r,t,a){a=a===o?V3():a,this.ku_1=n,this.lu_1=r,this.mu_1=t,this.nu_1=a}v(Kn).toString=function(){return"TechnicPinConnection(xStud="+this.ku_1+", yStud="+this.lu_1+", isHorizontalSeam="+this.mu_1+", part="+this.nu_1.toString()+")"},v(Kn).hashCode=function(){var n=r2(this.ku_1);return n=w(n,31)+r2(this.lu_1)|0,n=w(n,31)+A2(this.mu_1)|0,n=w(n,31)+this.nu_1.hashCode()|0,n},v(Kn).equals=function(n){return this===n?!0:!(!(n instanceof Kn)||!s1(this.ku_1,n.ku_1)||!s1(this.lu_1,n.lu_1)||this.mu_1!==n.mu_1||!this.nu_1.equals(n.nu_1))};var A_;function x5(){if(A_)return G;A_=!0,x_=new B8("PASS",0),M_=new B8("WARNING",1),P_=new B8("ERROR",2)}var x_,M_,P_;function B8(n,r){W1.call(this,n,r)}var S_;function ia(){if(S_)return G;S_=!0,R_=new N6("FOUNDATION",0,"Foundation & Support"),T_=new N6("TECHNIC_JOINTS",1,"Technic Pin Joints"),L_=new N6("SEAM_STAGGER",2,"Seam Interlocking"),F_=new N6("COLLISION_TOLERANCE",3,"Geometry & Stress"),O_=new N6("COLOR_LEGALITY",4,"Official Mold & Color"),N_=new N6("RARITY_COST",5,"Rarity & Cost Impact")}var R_,T_,L_,F_,O_,N_;function N6(n,r,t){W1.call(this,n,r),this.qu_1=t}function S4(n,r,t,a,e,i,l,u,s,f,_){i=i===o?0:i,l=l===o?!1:l,u=u===o?null:u,s=s===o?null:s,f=f===o?null:f,_=_===o?0:_,this.mp_1=n,this.np_1=r,this.op_1=t,this.pp_1=a,this.qp_1=e,this.rp_1=i,this.sp_1=l,this.tp_1=u,this.up_1=s,this.vp_1=f,this.wp_1=_}v(S4).toString=function(){return"ValidationIssue(id="+this.mp_1+", severity="+this.np_1.toString()+", category="+this.op_1.toString()+", title="+this.pp_1+", detail="+this.qp_1+", affectedCount="+this.rp_1+", canAutoFix="+this.sp_1+", suggestedFixLabel="+this.tp_1+", sourceColorId="+this.up_1+", suggestedColorId="+this.vp_1+", estimatedSavingsUsd="+this.wp_1+")"},v(S4).hashCode=function(){var n=b2(this.mp_1);return n=w(n,31)+this.np_1.hashCode()|0,n=w(n,31)+this.op_1.hashCode()|0,n=w(n,31)+b2(this.pp_1)|0,n=w(n,31)+b2(this.qp_1)|0,n=w(n,31)+this.rp_1|0,n=w(n,31)+A2(this.sp_1)|0,n=w(n,31)+(this.tp_1==null?0:b2(this.tp_1))|0,n=w(n,31)+(this.up_1==null?0:this.up_1)|0,n=w(n,31)+(this.vp_1==null?0:this.vp_1)|0,n=w(n,31)+r2(this.wp_1)|0,n},v(S4).equals=function(n){return this===n?!0:!(!(n instanceof S4)||this.mp_1!==n.mp_1||!this.np_1.equals(n.np_1)||!this.op_1.equals(n.op_1)||this.pp_1!==n.pp_1||this.qp_1!==n.qp_1||this.rp_1!==n.rp_1||this.sp_1!==n.sp_1||this.tp_1!=n.tp_1||this.up_1!=n.up_1||this.vp_1!=n.vp_1||!s1(this.wp_1,n.wp_1))};function la(n,r,t,a,e,i,l,u,s){this.js_1=n,this.ks_1=r,this.ls_1=t,this.ms_1=a,this.ns_1=e,this.os_1=i,this.ps_1=l,this.qs_1=u,this.rs_1=s}v(la).toString=function(){return"ValidationReport(isFullyLegal="+this.js_1+", scorePercent="+this.ks_1+", checks="+u1(this.ls_1)+", rarePieceCount="+this.ms_1+", illegalPieceCount="+this.ns_1+", weakSeamCount="+this.os_1+", technicPinCount="+this.ps_1+", moduleCols="+this.qs_1+", moduleRows="+this.rs_1+")"},v(la).hashCode=function(){var n=A2(this.js_1);return n=w(n,31)+this.ks_1|0,n=w(n,31)+q1(this.ls_1)|0,n=w(n,31)+this.ms_1|0,n=w(n,31)+this.ns_1|0,n=w(n,31)+this.os_1|0,n=w(n,31)+this.ps_1|0,n=w(n,31)+this.qs_1|0,n=w(n,31)+this.rs_1|0,n},v(la).equals=function(n){return this===n?!0:!(!(n instanceof la)||this.js_1!==n.js_1||this.ks_1!==n.ks_1||!s1(this.ls_1,n.ls_1)||this.ms_1!==n.ms_1||this.ns_1!==n.ns_1||this.os_1!==n.os_1||this.ps_1!==n.ps_1||this.qs_1!==n.qs_1||this.rs_1!==n.rs_1)};function In(n,r,t,a,e,i,l,u,s,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=l,this.wg_1=u,this.xg_1=s,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}v(In).vr=function(){return this.pg_1.jj_1+"_"+this.qg_1.eh_1},v(In).ru=function(n,r,t,a,e,i,l,u,s,f,_,h,c){return new In(n,r,t,a,e,i,l,u,s,f,_,h,c)},v(In).su=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,l=l===o?this.vg_1:l,u=u===o?this.wg_1:u,s=s===o?this.xg_1:s,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,d===o?this.ru(n,r,t,a,e,i,l,u,s,f,_,h,c):d.ru.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c)},v(In).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+Q2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},v(In).hashCode=function(){var n=this.pg_1.hashCode();return n=w(n,31)+this.qg_1.hashCode()|0,n=w(n,31)+this.rg_1|0,n=w(n,31)+this.sg_1.hashCode()|0,n=w(n,31)+A2(this.tg_1)|0,n=w(n,31)+r2(this.ug_1)|0,n=w(n,31)+r2(this.vg_1)|0,n=w(n,31)+r2(this.wg_1)|0,n=w(n,31)+r2(this.xg_1)|0,n=w(n,31)+this.yg_1|0,n=w(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=w(n,31)+r2(this.ah_1)|0,n=w(n,31)+this.bh_1|0,n},v(In).equals=function(n){return this===n?!0:!(!(n instanceof In)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!s1(this.ug_1,n.ug_1)||!s1(this.vg_1,n.vg_1)||!s1(this.wg_1,n.wg_1)||!s1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!s1(this.zg_1,n.zg_1)||!s1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function rr(n,r,t,a){this.tu_1=n,this.uu_1=r,this.vu_1=t,this.wu_1=a}v(rr).toString=function(){return"StepFocusRegion(startX="+this.tu_1+", startY="+this.uu_1+", width="+this.vu_1+", height="+this.wu_1+")"},v(rr).hashCode=function(){var n=this.tu_1;return n=w(n,31)+this.uu_1|0,n=w(n,31)+this.vu_1|0,n=w(n,31)+this.wu_1|0,n},v(rr).equals=function(n){return this===n?!0:!(!(n instanceof rr)||this.tu_1!==n.tu_1||this.uu_1!==n.uu_1||this.vu_1!==n.vu_1||this.wu_1!==n.wu_1)};function Lm(n){return function(r){return r.q1()<n.yu_1}}function Fm(n){return n.p1()}function ua(n,r){j6.call(this),this.xu_1=n,this.yu_1=r}v(ua).o=function(){return this.yu_1},v(ua).zu=function(n){var r=this.xu_1.t1(n);return(r??2147483647)<this.yu_1},v(ua).r=function(n){return n!=null&&typeof n=="number"?this.zu(n!=null&&typeof n=="number"?n:d1()):!1},v(ua).j=function(){var n=bu(this.xu_1.w1()),r=Td(n,Lm(this));return ju(r,Fm).j()};function qn(n,r,t,a,e,i,l,u,s,f){this.zp_1=n,this.aq_1=r,this.bq_1=t,this.cq_1=a,this.dq_1=e,this.eq_1=i,this.fq_1=l,this.gq_1=u,this.hq_1=s,this.iq_1=f}v(qn).av=function(n,r,t,a,e,i,l,u,s,f){return new qn(n,r,t,a,e,i,l,u,s,f)},v(qn).jq=function(n,r,t,a,e,i,l,u,s,f,_){return n=n===o?this.zp_1:n,r=r===o?this.aq_1:r,t=t===o?this.bq_1:t,a=a===o?this.cq_1:a,e=e===o?this.dq_1:e,i=i===o?this.eq_1:i,l=l===o?this.fq_1:l,u=u===o?this.gq_1:u,s=s===o?this.hq_1:s,f=f===o?this.iq_1:f,_===o?this.av(n,r,t,a,e,i,l,u,s,f):_.av.call(this,n,r,t,a,e,i,l,u,s,f)},v(qn).toString=function(){return"BuildStep(stepNumber="+this.zp_1+", title="+this.aq_1+", subtitle="+this.bq_1+", panelTag="+this.cq_1+", isStructuralStep="+this.dq_1+", newPieces="+u1(this.eq_1)+", newPins="+u1(this.fq_1)+", stepParts="+u1(this.gq_1)+", previousPieceIds="+u1(this.hq_1)+", focusRegion="+this.iq_1.toString()+")"},v(qn).hashCode=function(){var n=this.zp_1;return n=w(n,31)+b2(this.aq_1)|0,n=w(n,31)+b2(this.bq_1)|0,n=w(n,31)+b2(this.cq_1)|0,n=w(n,31)+A2(this.dq_1)|0,n=w(n,31)+q1(this.eq_1)|0,n=w(n,31)+q1(this.fq_1)|0,n=w(n,31)+q1(this.gq_1)|0,n=w(n,31)+q1(this.hq_1)|0,n=w(n,31)+this.iq_1.hashCode()|0,n},v(qn).equals=function(n){return this===n?!0:!(!(n instanceof qn)||this.zp_1!==n.zp_1||this.aq_1!==n.aq_1||this.bq_1!==n.bq_1||this.cq_1!==n.cq_1||this.dq_1!==n.dq_1||!s1(this.eq_1,n.eq_1)||!s1(this.fq_1,n.fq_1)||!s1(this.gq_1,n.gq_1)||!s1(this.hq_1,n.hq_1)||!this.iq_1.equals(n.iq_1))};function sa(n,r,t,a,e,i,l,u,s,f,_,h){this.kk_1=n,this.lk_1=r,this.mk_1=t,this.nk_1=a,this.ok_1=e,this.pk_1=i,this.qk_1=l,this.rk_1=u,this.sk_1=s,this.tk_1=f,this.uk_1=_,this.vk_1=h}v(sa).toString=function(){return"PricingSummary(pabTotalUsd="+this.kk_1+", blTotalUsd="+this.lk_1+", surfaceElementsPabUsd="+this.mk_1+", structuralBackingPabUsd="+this.nk_1+", rarePremiumPabUsd="+this.ok_1+", multiPlateSavingsUsd="+this.pk_1+", costPerStudPabUsd="+this.qk_1+", totalPieces="+this.rk_1+", uniqueLots="+this.sk_1+", commonPercent="+this.tk_1+", uncommonPercent="+this.uk_1+", rarePercent="+this.vk_1+")"},v(sa).hashCode=function(){var n=r2(this.kk_1);return n=w(n,31)+r2(this.lk_1)|0,n=w(n,31)+r2(this.mk_1)|0,n=w(n,31)+r2(this.nk_1)|0,n=w(n,31)+r2(this.ok_1)|0,n=w(n,31)+r2(this.pk_1)|0,n=w(n,31)+r2(this.qk_1)|0,n=w(n,31)+this.rk_1|0,n=w(n,31)+this.sk_1|0,n=w(n,31)+this.tk_1|0,n=w(n,31)+this.uk_1|0,n=w(n,31)+this.vk_1|0,n},v(sa).equals=function(n){return this===n?!0:!(!(n instanceof sa)||!s1(this.kk_1,n.kk_1)||!s1(this.lk_1,n.lk_1)||!s1(this.mk_1,n.mk_1)||!s1(this.nk_1,n.nk_1)||!s1(this.ok_1,n.ok_1)||!s1(this.pk_1,n.pk_1)||!s1(this.qk_1,n.qk_1)||this.rk_1!==n.rk_1||this.sk_1!==n.sk_1||this.tk_1!==n.tk_1||this.uk_1!==n.uk_1||this.vk_1!==n.vk_1)};function tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m){c=c===o?null:c,d=d===o?null:d,g=g===o?null:g,k=k===o?null:k,p=p===o?0:p,m=m===o?h0():m,this.li_1=n,this.mi_1=r,this.ni_1=t,this.oi_1=a,this.pi_1=e,this.qi_1=i,this.ri_1=l,this.si_1=u,this.ti_1=s,this.ui_1=f,this.vi_1=_,this.wi_1=h,this.xi_1=c,this.yi_1=d,this.zi_1=g,this.aj_1=k,this.bj_1=p,this.cj_1=m}v(tr).bv=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m){return new tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m)},v(tr).cv=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m,b){return n=n===o?this.li_1:n,r=r===o?this.mi_1:r,t=t===o?this.ni_1:t,a=a===o?this.oi_1:a,e=e===o?this.pi_1:e,i=i===o?this.qi_1:i,l=l===o?this.ri_1:l,u=u===o?this.si_1:u,s=s===o?this.ti_1:s,f=f===o?this.ui_1:f,_=_===o?this.vi_1:_,h=h===o?this.wi_1:h,c=c===o?this.xi_1:c,d=d===o?this.yi_1:d,g=g===o?this.zi_1:g,k=k===o?this.aj_1:k,p=p===o?this.bj_1:p,m=m===o?this.cj_1:m,b===o?this.bv(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m):b.bv.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k,p,m)},v(tr).toString=function(){return"MosaicResult(config="+this.li_1.toString()+", widthStuds="+this.mi_1+", heightStuds="+this.ni_1+", studColorIds="+u1(this.oi_1)+", pieces="+u1(this.pi_1)+", backingPieces="+u1(this.qi_1)+", technicPins="+u1(this.ri_1)+", validationReport="+this.si_1.toString()+", buildSteps="+u1(this.ti_1)+", bomLines="+u1(this.ui_1)+", pricing="+this.vi_1.toString()+", colorNumberMap="+u1(this.wi_1)+", setReport="+Q2(this.xi_1)+", emptyStuds="+u1(this.yi_1)+", plateColorId="+this.zi_1+", plateStuds="+u1(this.aj_1)+", plateSkipped="+this.bj_1+", framePieces="+u1(this.cj_1)+")"},v(tr).hashCode=function(){var n=this.li_1.hashCode();return n=w(n,31)+this.mi_1|0,n=w(n,31)+this.ni_1|0,n=w(n,31)+q1(this.oi_1)|0,n=w(n,31)+q1(this.pi_1)|0,n=w(n,31)+q1(this.qi_1)|0,n=w(n,31)+q1(this.ri_1)|0,n=w(n,31)+this.si_1.hashCode()|0,n=w(n,31)+q1(this.ti_1)|0,n=w(n,31)+q1(this.ui_1)|0,n=w(n,31)+this.vi_1.hashCode()|0,n=w(n,31)+q1(this.wi_1)|0,n=w(n,31)+(this.xi_1==null?0:q1(this.xi_1))|0,n=w(n,31)+(this.yi_1==null?0:q1(this.yi_1))|0,n=w(n,31)+(this.zi_1==null?0:this.zi_1)|0,n=w(n,31)+(this.aj_1==null?0:q1(this.aj_1))|0,n=w(n,31)+this.bj_1|0,n=w(n,31)+q1(this.cj_1)|0,n},v(tr).equals=function(n){return this===n?!0:!(!(n instanceof tr)||!this.li_1.equals(n.li_1)||this.mi_1!==n.mi_1||this.ni_1!==n.ni_1||!s1(this.oi_1,n.oi_1)||!s1(this.pi_1,n.pi_1)||!s1(this.qi_1,n.qi_1)||!s1(this.ri_1,n.ri_1)||!this.si_1.equals(n.si_1)||!s1(this.ti_1,n.ti_1)||!s1(this.ui_1,n.ui_1)||!this.vi_1.equals(n.vi_1)||!s1(this.wi_1,n.wi_1)||!s1(this.xi_1,n.xi_1)||!s1(this.yi_1,n.yi_1)||this.zi_1!=n.zi_1||!s1(this.aj_1,n.aj_1)||this.bj_1!==n.bj_1||!s1(this.cj_1,n.cj_1))};var D_;function be(){if(D_)return G;D_=!0,z_=new C8("NEW",0,"N","New","New"),G_=new C8("USED",1,"U","Used","Used"),W_=new C8("MIXED",2,"X","Mixed (new or used)","Any")}var z_,G_,W_;function Om(){return be(),[va(),K_(),$_()]}function U_(){return be(),M5==null&&(M5=m4(Om())),M5}var M5;function C8(n,r,t,a,e){W1.call(this,n,r),this.wh_1=t,this.xh_1=a,this.yh_1=e}function ar(){return x5(),x_}function ye(){return x5(),M_}function I8(){return x5(),P_}function Nm(){return ia(),R_}function P5(){return ia(),T_}function X_(){return ia(),L_}function Dm(){return ia(),F_}function zm(){return ia(),O_}function H_(){return ia(),N_}function va(){return be(),z_}function K_(){return be(),G_}function $_(){return be(),W_}function S5(n,r){if((n.ev_1+r|0)<=n.dv_1.length)return G;for(var t=w(n.dv_1.length,2);t<(n.ev_1+r|0);)t=w(t,2);n.dv_1=F7(n.dv_1,t)}function K2(n){n=n===o?4096:n,this.dv_1=new Int8Array(m0(n,16)),this.ev_1=0}v(K2).fv=function(n){S5(this,1);var r=this.dv_1,t=this.ev_1;this.ev_1=t+1|0,r[t]=d4(n)},v(K2).gv=function(n){this.fv(n),this.fv(n>>>8|0)},v(K2).hv=function(n){this.gv(n),this.gv(n>>>16|0)},v(K2).iv=function(n){this.fv(n>>>24|0),this.fv(n>>>16|0),this.fv(n>>>8|0),this.fv(n)},v(K2).jv=function(n,r,t){S5(this,t-r|0);var a=this.dv_1,e=this.ev_1,i=n;y2(i,a,e,r,t),this.ev_1=this.ev_1+(t-r|0)|0},v(K2).kv=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.jv(n,r,t),e=G):e=a.jv.call(this,n,r,t),e},v(K2).lv=function(n){S5(this,n.length);for(var r=0,t=n.length;r<t;){var a=A1(n,r);r=r+1|0;var e=this.dv_1,i=this.ev_1;this.ev_1=i+1|0;var l=D2(a);e[i]=d4(l)}},v(K2).mv=function(){return F7(this.dv_1,this.ev_1)};function je(){R5=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var l=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.nv_1=t}v(je).ov=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.nv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},v(je).pv=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.ov(n,r,t):a.ov.call(this,n,r,t)},v(je).qv=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,l=Math.min(e,i);a<l;){var u=r,s=a;a=s+1|0,r=u+(n[s]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var R5;function T5(){return R5==null&&new je,R5}function fa(n){this.rv_1=n,this.sv_1=0,this.tv_1=0}v(fa).uv=function(n,r){for(this.sv_1=this.sv_1|n<<this.tv_1,this.tv_1=this.tv_1+r|0;this.tv_1>=8;)this.rv_1.fv(this.sv_1),this.sv_1=this.sv_1>>>8|0,this.tv_1=this.tv_1-8|0},v(fa).vv=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.uv(t,r)},v(fa).wv=function(n){var r;return n<144?(this.vv(48+n|0,8),r=G):n<256?(this.vv((400+n|0)-144|0,9),r=G):n<280?(this.vv(n-256|0,7),r=G):(this.vv((192+n|0)-280|0,8),r=G),r},v(fa).xv=function(){this.tv_1>0&&(this.rv_1.fv(this.sv_1),this.sv_1=0,this.tv_1=0)};function Gm(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.aw_1[e]<=r?t=e:a=e-1|0}return t}function J_(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function Y_(n,r,t,a){if((a+2|0)>=n.length)return G;var e=J_(n,a);r[a&32767]=t[e],t[e]=a}function q8(){L5=this;var n=this;n.yv_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.zv_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.aw_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.bw_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),l=D6().yv_1.length-1|0;if(0<=l)do{var u=l;l=l+-1|0;var s;if(u===28)s=258;else{var f=(D6().yv_1[u]+(1<<D6().zv_1[u])|0)-1|0;s=Math.min(258,f)}var _=s,h=D6().yv_1[u];if(h<=_)do{var c=h;h=h+1|0,i[c]=u}while(c!==_)}while(0<=l);i[258]=28,e.cw_1=i}v(q8).dw=function(n){var r=new K2((n.length/3|0)+64|0),t=new fa(r);t.uv(1,1),t.uv(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,l=new Int32Array(32768),u=0;u<n.length;){var s=0,f=0;if((u+2|0)<n.length){var _=i[J_(n,u)],h=24,c=n.length-u|0,d=Math.min(258,c);n:for(;;){var g;if(_>=0&&(u-_|0)<=32768){var k=h;h=k-1|0,g=k>0}else g=!1;if(!g)break n;if(s===0||n[_+s|0]===n[u+s|0]){for(var p=0;p<d&&n[_+p|0]===n[u+p|0];)p=p+1|0;if(p>s&&(s=p,f=u-_|0,p===d))break n}var m=l[_&32767];if(m>=_)break n;_=m}}if(s>=3){var b=this.cw_1[s];t.wv(257+b|0),this.zv_1[b]>0&&t.uv(s-this.yv_1[b]|0,this.zv_1[b]);var y=Gm(this,f);t.vv(y,5),this.bw_1[y]>0&&t.uv(f-this.aw_1[y]|0,this.bw_1[y]);for(var B=s>64?8:1,E=0;E<s;)Y_(n,l,i,u+E|0),E=E+B|0;u=u+s|0}else t.wv(n[u]&255),Y_(n,l,i,u),u=u+1|0}return t.wv(256),t.xv(),r.mv()},v(q8).ew=function(n){var r=new K2((n.length/3|0)+64|0);return r.fv(120),r.fv(1),r.kv(this.dw(n)),r.iv(T5().qv(n)),r.mv()};var L5;function D6(){return L5==null&&new q8,L5}function A8(){}v(A8).fw=function(n){var r,t,a,e;if(B1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var l=0;l<B1(n);){var u=U2(n,l);l=l+1|0;var s,f,_,h;if(tk(u)?h=D2(u)<128:h=!1,h?_=!0:_=u===46,_?f=!0:f=u===95,f?s=!0:s=u===45,!s){i=!1;break n}}i=!0}r=i}else r=!1;return r},v(A8).gw=function(n){for(var r=y1(S1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.f(e)}if(Vn(r).o()!==n.o()){var i="Duplicate ZIP entry";throw E1(u1(i))}for(var l=new K2(65536),u=new K2(1024),s=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.fw(h)){var d="Unsafe ZIP entry name";throw E1(u1(d))}var g=D6().dw(c),k=T5().pv(c),p=l.ev_1;l.hv(67324752),l.gv(20),l.gv(0),l.gv(8),l.gv(0),l.gv(s),l.hv(k),l.hv(g.length),l.hv(c.length),l.gv(h.length),l.gv(0),l.lv(h),l.kv(g),u.hv(33639248),u.gv(45),u.gv(20),u.gv(0),u.gv(8),u.gv(0),u.gv(s),u.hv(k),u.hv(g.length),u.hv(c.length),u.gv(h.length),u.gv(0),u.gv(0),u.gv(0),u.gv(0),u.hv(0),u.hv(p),u.lv(h)}var m=l.ev_1,b=u.mv();return l.kv(b),l.hv(101010256),l.gv(0),l.gv(0),l.gv(n.o()),l.gv(n.o()),l.hv(b.length),l.hv(m),l.gv(0),l.mv()};var F5;function BI(){return F5}function x8(n,r,t){var a=new K2(t.length+4|0);a.lv(r),a.kv(t);var e=a.mv();n.iv(t.length),n.kv(e),n.iv(T5().pv(e))}function O5(){}v(O5).hw=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===w(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var l="Failed requirement.";throw E1(u1(l))}var u=new Int8Array(w(n+1|0,r)),s=0;if(s<r)do{var f=s;s=s+1|0;var _=w(f,n+1|0)+1|0,h=w(f,n),c=w(f+1|0,n),d=a;y2(d,u,_,h,c)}while(s<r);for(var g=new K2((u.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var b=k[p];p=p+1|0,g.fv(b)}var y=new K2(13);y.iv(n),y.iv(r),y.fv(8),y.fv(3),y.fv(0),y.fv(0),y.fv(0),x8(g,"IHDR",y.mv());for(var B=new K2(w(t.length,3)),E=0,C=t.length;E<C;){var I=t[E];E=E+1|0,B.fv(I>>>16|0),B.fv(I>>>8|0),B.fv(I)}return x8(g,"PLTE",B.mv()),x8(g,"IDAT",D6().ew(u)),x8(g,"IEND",new Int8Array(0)),g.mv()};var N5;function CI(){return N5}var Z_;function M8(){if(Z_)return G;Z_=!0,Q_=new z5("BORDER",0,"Border","B"),V_=new z5("REDUCE",1,"Reduce image","R")}var Q_,V_;function Wm(){return M8(),[Z5(),Be()]}function Um(){return M8(),D5==null&&(D5=m4(Wm())),D5}var D5;function z5(n,r,t,a){W1.call(this,n,r),this.kw_1=t,this.lw_1=a}var nh;function P8(){if(nh)return G;nh=!0,rh=new W5("FIT",0,"Fit whole image","F"),th=new W5("CROP",1,"Crop to fill","C")}var rh,th;function Xm(){return P8(),[dh(),wh()]}function Hm(){return P8(),G5==null&&(G5=m4(Xm())),G5}var G5;function W5(n,r,t,a){W1.call(this,n,r),this.ow_1=t,this.pw_1=a}function sn(n,r,t,a){this.qw_1=n,this.rw_1=r,this.sw_1=t,this.tw_1=a}v(sn).uw=function(){return w(this.sw_1,this.tw_1)},v(sn).vw=function(n,r){return n>=this.qw_1&&r>=this.rw_1&&n<(this.qw_1+this.sw_1|0)&&r<(this.rw_1+this.tw_1|0)},v(sn).toString=function(){return"StudRect(x="+this.qw_1+", y="+this.rw_1+", w="+this.sw_1+", h="+this.tw_1+")"},v(sn).hashCode=function(){var n=this.qw_1;return n=w(n,31)+this.rw_1|0,n=w(n,31)+this.sw_1|0,n=w(n,31)+this.tw_1|0,n},v(sn).equals=function(n){return this===n?!0:!(!(n instanceof sn)||this.qw_1!==n.qw_1||this.rw_1!==n.rw_1||this.sw_1!==n.sw_1||this.tw_1!==n.tw_1)};function ah(n,r,t,a){var e=m0(a-4|0,0);if((r+t|0)<=e)return j(r,t);var i=w(r,e)/(r+t|0)|0;return j(i,m2(e-i|0,t))}function eh(){this.ww_1=40,this.xw_1=4}var ih;function II(){return ih}function $4(n,r,t,a,e,i,l,u){n=n===o?Z5():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,l=l===o?dh():l,u=u===o?null:u,this.yw_1=n,this.zw_1=r,this.ax_1=t,this.bx_1=a,this.cx_1=e,this.dx_1=i,this.ex_1=l,this.fx_1=u}v($4).wl=function(){return this.zw_1>0||this.ax_1>0||this.bx_1>0||this.cx_1>0},v($4).gx=function(n,r,t,a,e){var i=ah(this,this.cx_1,this.ax_1,n),l=i.qb(),u=i.rb(),s=ah(this,this.zw_1,this.bx_1,r),f=s.qb(),_=s.rb(),h=(n-l|0)-u|0,c=(r-f|0)-_|0;if(this.ex_1.equals(wh())||t<=0||a<=0)return new sn(l,f,h,c);var d=B0(t),g=e?6:1,k=z2(d,B0(g)),p=B0(a),m=e?5:1,b=z2(p,B0(m)),y=h,B=z2(li(h),b),E=z2(B,B0(2)),C=V2(E,k),I=z2(k,B0(2)),A=rn(c4(C,I));if(A>c){A=c;var q=z2(li(c),k),x=z2(q,B0(2)),M=V2(x,b),P=z2(b,B0(2));y=rn(c4(M,P))}return y=L1(y,1,h),A=L1(A,1,c),new sn(l+((h-y|0)/2|0)|0,f+((c-A|0)/2|0)|0,y,A)},v($4).hx=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.gx(n,r,t,a,e):i.gx.call(this,n,r,t,a,e)},v($4).ix=function(n,r,t,a,e,i,l,u){return new $4(n,r,t,a,e,i,l,u)},v($4).jx=function(n,r,t,a,e,i,l,u,s){return n=n===o?this.yw_1:n,r=r===o?this.zw_1:r,t=t===o?this.ax_1:t,a=a===o?this.bx_1:a,e=e===o?this.cx_1:e,i=i===o?this.dx_1:i,l=l===o?this.ex_1:l,u=u===o?this.fx_1:u,s===o?this.ix(n,r,t,a,e,i,l,u):s.ix.call(this,n,r,t,a,e,i,l,u)},v($4).toString=function(){return"EdgeBuffer(mode="+this.yw_1.toString()+", top="+this.zw_1+", right="+this.ax_1+", bottom="+this.bx_1+", left="+this.cx_1+", colorId="+this.dx_1+", fit="+this.ex_1.toString()+", imageRect="+Q2(this.fx_1)+")"},v($4).hashCode=function(){var n=this.yw_1.hashCode();return n=w(n,31)+this.zw_1|0,n=w(n,31)+this.ax_1|0,n=w(n,31)+this.bx_1|0,n=w(n,31)+this.cx_1|0,n=w(n,31)+this.dx_1|0,n=w(n,31)+this.ex_1.hashCode()|0,n=w(n,31)+(this.fx_1==null?0:this.fx_1.hashCode())|0,n},v($4).equals=function(n){return this===n?!0:!(!(n instanceof $4)||!this.yw_1.equals(n.yw_1)||this.zw_1!==n.zw_1||this.ax_1!==n.ax_1||this.bx_1!==n.bx_1||this.cx_1!==n.cx_1||this.dx_1!==n.dx_1||!this.ex_1.equals(n.ex_1)||!s1(this.fx_1,n.fx_1))};var lh;function z6(){if(lh)return G;lh=!0,uh=new oa("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",J1([S8(),X5(),H5(),K5()])),sh=new oa("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",J1([H5(),K5(),S8(),X5()])),vh=new oa("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",n4(S8())),fh=new oa("ONLY_ROUND",3,"Round only","Round tiles and round plates",J1([S8(),X5()])),oh=new oa("ONLY_SQUARE",4,"Square only","Square tiles and plates",J1([H5(),K5()]))}var uh,sh,vh,fh,oh;function Km(){return z6(),[R8(),Qm(),Vm(),nb(),rb()]}function _h(){return z6(),U5==null&&(U5=m4(Km())),U5}var U5;function oa(n,r,t,a,e){W1.call(this,n,r),this.mx_1=t,this.nx_1=a,this.ox_1=e}function S8(){return o8()}function X5(){return aa()}function H5(){return Q3()}function K5(){return L6()}function $m(n,r){var t=Gn(r,_4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=Um(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.lw_1===t.n(0)){e=l;break n}}e=null}var u=e,s;if(u==null)return null;s=u;var f=s,_=T3(1,4),h=y1(S1(_,10)),c=_.v_1,d=_.w_1;if(c<=d)do{var g=c;c=c+1|0;var k=g,p=Q0(t.n(k)),m;if(p==null)m=null;else{var b;0<=p&&p<=40?b=p:b=null,m=b}var y=m,B;if(y==null)return null;B=y;var E=B;h.f(E)}while(g!==d);var C=h,I=Q0(t.n(5)),A;if(I==null)A=null;else{var q,x=J().zk_1;(O(x,o0)?x:d1()).r1(I)?q=I:q=null,A=q}var M=A,P;if(M==null)return null;P=M;var L=P,D=Hm(),R;n:{for(var F=D.j();F.k();){var N=F.l();if(N.pw_1===t.n(6)){R=N;break n}}R=null}var W=R,z;if(W==null)return null;z=W;var K=z,X;if(t.o()===11){var U=T3(7,10),$=y1(S1(U,10)),H=U.v_1,Q=U.w_1;if(H<=Q)do{var Y=H;H=H+1|0;var Z=Y,r1=Q0(t.n(Z)),n1;if(r1==null)n1=null;else{var t1;0<=r1&&r1<=1024?t1=r1:t1=null,n1=t1}var T=n1,a1;if(T==null)return null;a1=T;var i1=a1;$.f(i1)}while(Y!==Q);var l1=$;if(l1.n(2)<1||l1.n(3)<1||(l1.n(0)+l1.n(2)|0)>1024||(l1.n(1)+l1.n(3)|0)>1024)return null;X=new sn(l1.n(0),l1.n(1),l1.n(2),l1.n(3))}else X=null;var h1=X;return new $4(f,C.n(0),C.n(1),C.n(2),C.n(3),L,K,h1)}function Jm(n,r){for(var t=x0(),a=Gn(r,_4([43])).j();a.k();){var e=a.l(),i=Zv(e,58);if(i<1)return null;var l=k4(e,0,i);if(!n.gu_1.d9(l))return null;var u=Q0(Mi(e,i+1|0)),s;if(u==null)s=null;else{var f;1<=u&&u<=99?f=u:f=null,s=f}var _=s,h;if(_==null)return null;h=_;var c=h;t.r2(l,c)}return t.o()<=50?t:null}function $5(){J5=this,this.du_1=new J4,this.eu_1=2e3,this.fu_1=an("[A-Za-z0-9_=,;:+.\\-]*"),this.gu_1=an("[A-Za-z0-9.\\-]{1,24}"),this.hu_1=an("[A-Za-z0-9.\\-]{1,40}"),this.iu_1=99}v($5).px=function(n){if(n==null||B1(n)===0)return this.du_1;if(n.length>2e3||!this.fu_1.d9(n))return null;for(var r=this.du_1,t=!1,a=Gn(n,_4([59])).j();a.k();){var e=a.l(),i=le(e,61);if(i!==1)return null;var l=Mi(e,2),u=A1(e,0),s;if(u===101){var f=r,_=$m(this,l),h;if(_==null)return null;h=_,s=f.qx(h)}else if(u===111){var c;if(l==="1")c=r.qx(o,!0);else return null;s=c}else if(u===115){var d=r,g=Jm(this,l),k;if(g==null)return null;k=g,s=d.qx(o,o,k)}else if(u===112){var p;if(l==="1")p=r.qx(o,o,o,!0);else return null;s=p}else if(u===116){var m=r,b=_h(),y;n:{for(var B=b.j();B.k();){var E=B.l();if(E.x1_1===l){y=E;break n}}y=null}var C=y,I;if(C==null)return null;I=C,s=m.qx(o,o,o,o,I)}else if(u===104){var A=r,q=Q0(l),x;if(q==null)x=null;else{var M;1<=q&&q<=100?M=q:M=null,x=M}var P=x,L;if(P==null)return null;L=P,s=A.qx(o,o,o,o,o,L)}else if(u===99){var D=r,R=Q0(l),F;if(R==null)F=null;else{var N;1<=R&&R<=100?N=R:N=null,F=N}var W=F,z;if(W==null)return null;z=W,s=D.qx(o,o,o,o,o,o,z)}else if(u===98){var K=r,X=Q0(l),U;if(X==null)U=null;else{var $;_r().am_1.r(X)?$=X:$=null,U=$}var H=U,Q;if(H==null)return null;Q=H,s=K.qx(o,o,o,o,o,o,o,Q)}else if(u===119){var Y;if(l==="0")Y=r.qx(o,o,o,o,o,o,o,o,!1);else return null;s=Y}else if(u===109){for(var Z=Gn(l,_4([43])),r1=y1(S1(Z,10)),n1=Z.j();n1.k();){var t1=n1.l(),T=Q0(t1),a1;if(T==null)a1=null;else{var i1;T===0||_r().am_1.r(T)?i1=T:i1=null,a1=i1}var l1=a1,h1;if(l1==null)return null;h1=l1;var f1=h1;r1.f(f1)}var p1=r1;if(p1.o()>256)return null;s=r.qx(o,o,o,o,o,o,o,o,o,p1)}else if(u===102){var b1=r,_1=Q0(l),m1;if(_1==null)m1=null;else{var v1;x1().lm_1.r(_1)?v1=_1:v1=null,m1=v1}var o1=m1,c1;if(o1==null)return null;c1=o1,s=b1.qx(o,o,o,o,o,o,o,o,o,o,o,c1)}else if(u===103){var z1;if(l==="0")t=!0,z1=r.qx(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=z1}else if(u===106){var w1;if(l==="0")w1=r.qx(o,o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=w1}else if(u===108){var T1=r,N1=Q0(l),I1;N1==null?I1=null:I1=i4.rx(N1);var C1=I1,k1;if(C1==null)return null;k1=C1,s=T1.qx(o,o,o,o,o,o,o,o,o,o,o,o,o,o,k1)}else if(u===117){var g1=r,Z1;An().hu_1.d9(l)?Z1=l:Z1=null;var M1=Z1,D1;if(M1==null)return null;D1=M1,s=g1.qx(o,o,o,o,o,o,o,o,o,o,D1)}else return null;r=s}return r.sl_1!=null&&!t?r.qx(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var J5;function An(){return J5==null&&new $5,J5}function G6(n){this.sx_1=n}v(G6).ha=function(n,r){return this.sx_1(n,r)},v(G6).compare=function(n,r){return this.ha(n,r)},v(G6).h2=function(){return this.sx_1},v(G6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(G6).hashCode=function(){return q1(this.h2())};function Ym(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function Zm(n){return n.p1()+":"+n.q1()}function J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){An(),n=n===o?new $4:n,r=r===o?!1:r,t=t===o?ae():t,a=a===o?!1:a,e=e===o?R8():e,i=i===o?0:i,l=l===o?0:l,u=u===o?null:u,s=s===o?!0:s,f=f===o?h0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,d=d===o?!0:d,g=g===o?null:g,this.hl_1=n,this.il_1=r,this.jl_1=t,this.kl_1=a,this.ll_1=e,this.ml_1=i,this.nl_1=l,this.ol_1=u,this.pl_1=s,this.ql_1=f,this.rl_1=_,this.sl_1=h,this.tl_1=c,this.ul_1=d,this.vl_1=g}v(J4).tx=function(){var n;return this.il_1?n=!this.jl_1.m():n=!1,n},v(J4).ux=function(){return this.ml_1>0||this.nl_1>0},v(J4).wl=function(){return this.hl_1.wl()||this.tx()||this.ux()},v(J4).vx=function(){var n=V();if(this.hl_1.wl()){var r=this.hl_1.fx_1,t;r==null?t=null:t=","+r.qw_1+","+r.rw_1+","+r.sw_1+","+r.tw_1;var a=t,e=a??"";n.f("e="+this.hl_1.yw_1.lw_1+","+this.hl_1.zw_1+","+this.hl_1.ax_1+","+this.hl_1.bx_1+","+this.hl_1.cx_1+","+this.hl_1.dx_1+","+this.hl_1.ex_1.pw_1+e)}if(this.il_1&&n.f("o=1"),!this.jl_1.m()){var i=this.jl_1.w1(),l=Ym,u=new G6(l),s=I0(i,u);n.f("s="+n2(s,"+",o,o,o,o,Zm))}this.kl_1&&n.f("p=1"),this.ll_1.equals(R8())||n.f("t="+this.ll_1.x1_1),this.ml_1>0&&n.f("h="+this.ml_1),this.nl_1>0&&n.f("c="+this.nl_1),this.ol_1!=null&&n.f("b="+this.ol_1),this.pl_1||n.f("w=0");var f=this.ql_1,_;n:{var h;if(O(f,P1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var d=c.l();if(d!==0){_=!0;break n}}_=!1}_&&n.f("m="+n2(this.ql_1,"+")),this.rl_1!=null&&n.f("u="+this.rl_1),this.sl_1!=null&&n.f("f="+this.sl_1),this.sl_1!=null&&!this.tl_1&&n.f("g=0"),this.ul_1||n.f("j=0"),this.vl_1!=null&&n.f("l="+this.vl_1.yx_1);var g=n.y3();return n2(g,";")},v(J4).hy=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){return new J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g)},v(J4).qx=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return n=n===o?this.hl_1:n,r=r===o?this.il_1:r,t=t===o?this.jl_1:t,a=a===o?this.kl_1:a,e=e===o?this.ll_1:e,i=i===o?this.ml_1:i,l=l===o?this.nl_1:l,u=u===o?this.ol_1:u,s=s===o?this.pl_1:s,f=f===o?this.ql_1:f,_=_===o?this.rl_1:_,h=h===o?this.sl_1:h,c=c===o?this.tl_1:c,d=d===o?this.ul_1:d,g=g===o?this.vl_1:g,k===o?this.hy(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g):k.hy.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,g)},v(J4).toString=function(){return"BuildExtras(edge="+this.hl_1.toString()+", setsEnabled="+this.il_1+", selection="+u1(this.jl_1)+", includeSpares="+this.kl_1+", studStyle="+this.ll_1.toString()+", sharpen="+this.ml_1+", clarity="+this.nl_1+", plateColorId="+this.ol_1+", plateShowThrough="+this.pl_1+", plateMix="+u1(this.ql_1)+", studPart="+this.rl_1+", frameColorId="+this.sl_1+", frameHanger="+this.tl_1+", joinPlates="+this.ul_1+", level="+Q2(this.vl_1)+")"},v(J4).hashCode=function(){var n=this.hl_1.hashCode();return n=w(n,31)+A2(this.il_1)|0,n=w(n,31)+q1(this.jl_1)|0,n=w(n,31)+A2(this.kl_1)|0,n=w(n,31)+this.ll_1.hashCode()|0,n=w(n,31)+this.ml_1|0,n=w(n,31)+this.nl_1|0,n=w(n,31)+(this.ol_1==null?0:this.ol_1)|0,n=w(n,31)+A2(this.pl_1)|0,n=w(n,31)+q1(this.ql_1)|0,n=w(n,31)+(this.rl_1==null?0:b2(this.rl_1))|0,n=w(n,31)+(this.sl_1==null?0:this.sl_1)|0,n=w(n,31)+A2(this.tl_1)|0,n=w(n,31)+A2(this.ul_1)|0,n=w(n,31)+(this.vl_1==null?0:this.vl_1.hashCode())|0,n},v(J4).equals=function(n){return this===n?!0:!(!(n instanceof J4)||!this.hl_1.equals(n.hl_1)||this.il_1!==n.il_1||!s1(this.jl_1,n.jl_1)||this.kl_1!==n.kl_1||!this.ll_1.equals(n.ll_1)||this.ml_1!==n.ml_1||this.nl_1!==n.nl_1||this.ol_1!=n.ol_1||this.pl_1!==n.pl_1||!s1(this.ql_1,n.ql_1)||this.rl_1!=n.rl_1||this.sl_1!=n.sl_1||this.tl_1!==n.tl_1||this.ul_1!==n.ul_1||!s1(this.vl_1,n.vl_1))};function hh(n,r){return((w(77,r>>16&255)+w(150,r>>8&255)|0)+w(29,r&255)|0)>>8}function _a(n,r,t,a,e,i){var l=new Int32Array(r.length),u=i?a:t,s=i?t:a,f=i?1:t,_=0;if(_<u)do{var h=_;_=_+1|0;var c=i?w(h,t):h,d=0,g=-e|0;if(g<=e)do{var k=g;g=g+1|0,d=d+r[c+w(L1(k,0,s-1|0),f)|0]|0}while(k!==e);var p=w(2,e)+1|0,m=0;if(m<s)do{var b=m;m=m+1|0,l[c+w(b,f)|0]=(d+e|0)/p|0,d=d+(r[c+w(m2((b+e|0)+1|0,s-1|0),f)|0]-r[c+w(m0(b-e|0,0),f)|0]|0)|0}while(m<s)}while(_<u);return l}function Y5(n,r,t,a,e){var i=_a(n,r,t,a,e,!0);return i=_a(n,i,t,a,e,!1),i=_a(n,i,t,a,e,!0),_a(n,i,t,a,e,!1)}function ch(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function Ee(){this.iy_1=2,this.jy_1=6,this.ky_1=64,this.ly_1=24}v(Ee).my=function(n,r){return L1(n/m0(r,1)|0,1,24)},v(Ee).ny=function(n,r,t,a,e,i){if(n.length!==w(r,t)){var l="Failed requirement.";throw E1(u1(l))}var u=L1(a,0,100),s=L1(e,0,100);if(u===0&&s===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=hh(ha,n[c]),f=f+1|0}var d=h,g=Math.max(r,t),k=this.my(g,i),p=u>0?Y5(this,d,r,t,k):null,m=s>0?Y5(this,d,r,t,m2(w(k,4),48)):null,b=new Int32Array(n.length),y=0;if(y<t)do{var B=y;y=y+1|0;var E=0;if(E<r)n:do{var C=E;E=E+1|0;var I=w(B,r)+C|0,A=d[I],q=0;if(p!=null&&(q=q+(w(w(ch(this,A-p[I]|0,2),u),2)/100|0)|0),m!=null&&(q=q+(w(w(ch(this,A-m[I]|0,6),s),w(A,255-A|0))/3251200|0)|0),q=L1(q,-64,64),q===0){b[I]=n[I];continue n}var x=A,M=A,P=B-1|0,L=Math.max(0,P),D=t-1|0,R=B+1|0,F=Math.min(D,R);if(L<=F)do{var N=L;L=L+1|0;var W=C-1|0,z=Math.max(0,W),K=r-1|0,X=C+1|0,U=Math.min(K,X);if(z<=U)do{var $=z;z=z+1|0;var H=d[w(N,r)+$|0];H<x&&(x=H),H>M&&(M=H)}while($!==U)}while(N!==F);var Q=A+q|0,Y=x-24|0,Z=Math.max(0,Y),r1=M+24|0,n1=Math.min(255,r1);q=L1(Q,Z,n1)-A|0;var t1=n[I];b[I]=t1&-16777216|L1((t1>>16&255)+q|0,0,255)<<16|L1((t1>>8&255)+q|0,0,255)<<8|L1((t1&255)+q|0,0,255)}while(E<r)}while(y<t);return b},v(Ee).oy=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,l=Math.max(1,i),u=((r+l|0)-1|0)/l|0,s=((t+l|0)-1|0)/l|0,f=0,_=w(u,s),h=new Int32Array(_);f<_;){var c=f;h[c]=w(hh(ha,n[w(w(c/u|0,l),r)+w(c%u|0,l)|0]),16),f=f+1|0}var d=h,g=Math.max(u,s),k=this.my(g,a),p=_a(this,_a(this,d,u,s,1,!0),u,s,1,!1),m=Math.max(2,k),b=Y5(this,d,u,s,m),y=new e1(0,0),B=new e1(0,0),E=0,C=d.length-1|0;if(E<=C)do{var I=E;E=E+1|0;var A=d[I]-p[I]|0,q=d[I]-b[I]|0,x=y,M=A<0?-A|0:A;y=V2(x,B0(M));var P=B,L=q<0?-q|0:q;B=V2(P,B0(L))}while(E<=C);var D=B,R=d.length,F=c4(D,B0(R));if(S3(F,new e1(16,0))<0)return 0;var N=y,W=z2(N,B0(100)),z=rn(c4(W,B));return L1(78-(w(z,3)/2|0)|0,15,70)};var ha;function qI(){return ha}function Z5(){return M8(),Q_}function Be(){return M8(),V_}function dh(){return P8(),rh}function wh(){return P8(),th}function R8(){return z6(),uh}function Qm(){return z6(),sh}function Vm(){return z6(),vh}function nb(){return z6(),fh}function rb(){return z6(),oh}function ca(n,r,t){var a=r[0]-t[0],e=r[1]-t[1],i=r[2]-t[2];return a*a+e*e+i*i}function tb(n,r,t,a){var e=Q5(r),i=Q5(t),l=Q5(a),u=(e*.4124+i*.3576+l*.1805)/.95047,s=e*.2126+i*.7152+l*.0722,f=(e*.0193+i*.1192+l*.9505)/1.08883,_=V5(u),h=V5(s),c=V5(f);return new Float64Array([116*h-16,500*(_-h),200*(h-c)])}function k3(n){this.py_1=n}v(k3).ha=function(n,r){return this.py_1(n,r)},v(k3).compare=function(n,r){return this.ha(n,r)},v(k3).h2=function(){return this.py_1},v(k3).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(k3).hashCode=function(){return q1(this.h2())};function Ur(n){this.qy_1=n}v(Ur).ha=function(n,r){return this.qy_1(n,r)},v(Ur).compare=function(n,r){return this.ha(n,r)},v(Ur).h2=function(){return this.qy_1},v(Ur).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Ur).hashCode=function(){return q1(this.h2())};function gh(n,r){return L1(w(L0(r/2),2),16,n)}function xn(n,r){var t=n.t1(r),a;if(t==null){var e=J().zk_1.t1(r),i;e==null?i=null:i=tb(i4,rn(Et(Na(e.gh_1,16),new e1(255,0))),rn(Et(Na(e.gh_1,8),new e1(255,0))),rn(Et(e.gh_1,new e1(255,0))));var l=i,u;l==null?u=new Float64Array([50,0,0]):u=l;var s=u;n.r2(r,s),a=s}else a=t;return a}function ab(n){return function(r,t){var a=H2(n,r),e=H2(n,t);return u0(a,e)}}function eb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r|0,l=-t|0;e=u0(i,l)}return e}}function ib(n,r,t,a){return function(e,i){for(var l=0,u=n.j();u.k();){var s=u.l(),f=l,_=H2(r,s),h=H2(t,s),c=ca(i4,xn(a,s),xn(a,e));l=f+_*Math.min(h,c)}for(var d=l,g=0,k=n.j();k.k();){var p=k.l(),m=g,b=H2(r,p),y=H2(t,p),B=ca(i4,xn(a,p),xn(a,i));g=m+b*Math.min(y,B)}var E=g;return u0(d,E)}}function lb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r;e=u0(i,t)}return e}}function ub(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function sb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=u0(i,l)}return e}}function Q5(n){var r=n/255,t;if(r<=.04045)t=r/12.92;else{var a=(r+.055)/1.055;t=Math.pow(a,2.4)}return t}function V5(n){var r;return n>216/24389?r=Math.cbrt(n):r=(24389/27*n+16)/116,r}var kh;function W6(){if(kh)return G;kh=!0,ph=new da("BEGINNER",0,1,"Beginner","Super simple: one 16 \xD7 16 plate, 3 colors in big patches, no frame",16,3,!1,!0,!1,!1),mh=new da("MID",1,2,"Mid","Easy: up to 32 \xD7 32, 5 colors in clear patches, no frame",32,5,!1,!0,!1,!1),bh=new da("ADVANCED",2,3,"Advanced","Up to 64 \xD7 64 and 11 colors, a frame if you like",64,11,!1,!1,!0,!1),yh=new da("EXPERT",3,4,"Expert","Up to 128 \xD7 128 and 23 colors, blended shading, frame and wall hanger",128,23,!0,!1,!0,!0),jh=new da("MASTER",4,5,"Master","No limits: any size, every color, all the extras",null,null,!0,!1,!0,!0),i4==null&&new p3}var ph,mh,bh,yh,jh;function p3(){}v(p3).rx=function(n){var r=T8(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.yx_1===n){t=e;break n}}t=null}return t},v(p3).ry=function(n){for(var r=n.mi_1,t=n.ni_1,a=n.oi_1,e=V(),i=0,l=a.length;i<l;){var u=a[i];i=i+1|0,u>=0&&e.f(u)}var s=l6(e).o(),f=n.li_1.jk_1,_=T8(),h;n:{for(var c=_.j();c.k();){var d=c.l(),g;if(d.by_1==null?g=!0:g=Math.max(r,t)<=d.by_1,g){h=d;break n}}throw s2("Collection contains no element matching the predicate.")}var k=h,p=T8(),m;n:{for(var b=p.j();b.k();){var y=b.l();if(y.cy_1==null||s<=y.cy_1){m=y;break n}}throw s2("Collection contains no element matching the predicate.")}var B=m,E=this.sy(a,r,t),C=E<=.01?rl():E<=.03?Eh():E<=.08?tl():E<=.18?al():Bh(),I=f.sl_1==null?rl():f.tl_1?al():tl(),A=J1([k,B,C,I]),q;n:{var x=A.j();if(!x.k())throw u2();var M=x.l();if(!x.k()){q=M;break n}var P=M.yx_1;do{var L=x.l(),D=L.yx_1;_2(P,D)<0&&(M=L,P=D)}while(x.k());q=M}return q},v(p3).sy=function(n,r,t){if(r<=0||t<=0||n.length<w(r,t))return 0;var a=0,e=0,i=0;if(i<t)do{var l=i;i=i+1|0;var u=0;if(u<r)n:do{var s=u;u=u+1|0;var f=n[w(l,r)+s|0];if(f<0)continue n;e=e+1|0;var _=s>0&&n[(w(l,r)+s|0)-1|0]===f||s<(r-1|0)&&n[(w(l,r)+s|0)+1|0]===f||l>0&&n[w(l-1|0,r)+s|0]===f||l<(t-1|0)&&n[w(l+1|0,r)+s|0]===f;_||(a=a+1|0)}while(u<r)}while(i<t);return e===0?0:a/e},v(p3).ty=function(n,r,t){var a=n.by_1,e;if(a==null)return j(r,t);e=a;var i=e,l=Math.max(r,t);return l<=i?j(r,t):r>=t?j(i,gh(i,t*i/r)):j(gh(i,r*i/t),i)},v(p3).tq=function(n,r,t,a){if(a==null)return n;var e=a.cy_1,i;e==null?i=null:i=i4.uy(n,e);var l=i,u=l??n;return a.ey_1&&(u=this.vy(u,r,t)),u},v(p3).uy=function(n,r){for(var t=y0(),a=0,e=n.length;a<e;){var i=n[a];if(a=a+1|0,i>=0){var l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}}if(t.o()<=r)return n;for(var s=y0(),f=n3(t.u1()),_=ab(t),h=new k3(_),c=eb(h),d=new k3(c),g=Rk([bd(f,d)]),k=y0(),p=f.j();p.k();){var m=p.l();k.r2(m,ca(i4,xn(s,m),xn(s,g.n(0))))}for(var b=k;g.o()<r;){for(var y=V(),B=f.j();B.k();){var E=B.l();g.r(E)||y.f(E)}var C=y,I=ib(f,t,b,s),A=new k3(I),q=lb(A),x=new k3(q),M=yd(C,x);g.f(M);for(var P=f.j();P.k();){var L=P.l(),D=H2(b,L),R=ca(this,xn(s,L),xn(s,M)),F=Math.min(D,R);b.r2(L,F)}}for(var N=y0(),W=t.u1().j();W.k();){var z=W.l(),K;if(g.r(z))K=z;else{var X;n:{var U=g.j();if(!U.k())throw u2();var $=U.l();if(!U.k()){X=$;break n}var H=$,Q=ca(i4,xn(s,z),xn(s,H));do{var Y=U.l(),Z=ca(i4,xn(s,z),xn(s,Y));_2(Q,Z)>0&&($=Y,Q=Z)}while(U.k());X=$}K=X}var r1=K;N.r2(z,r1)}for(var n1=0,t1=n.length,T=new Int32Array(t1);n1<t1;){var a1=n1,i1=n[a1];T[a1]=i1<0?i1:H2(N,i1),n1=n1+1|0}return T},v(p3).vy=function(n,r,t){var a=n,e=0;if(e<2)do{var i=e;e=e+1|0;var l=a.slice(),u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;f=f+1|0;var h=a[w(s,r)+_|0];if(h<0)continue n;var c=y0(),d=!1,g=-1;if(g<=1)do{var k=g;g=g+1|0;var p=-1;if(p<=1)r:do{var m=p;if(p=p+1|0,m===0&&k===0)continue r;var b=_+m|0,y=s+k|0;if(!(0<=b&&b<r)||!(0<=y&&y<t))continue r;var B=a[w(y,r)+b|0];if(B<0)continue r;B===h&&(m===0||k===0)&&(d=!0);var E=c.t1(B),C=(E??0)+1|0;c.r2(B,C)}while(p<=1)}while(g<=1);if(!d){var I=c.w1(),A=ub,q=new Ur(A),x=sb(q),M=new Ur(x),P=g7(I,M);P==null||(l[w(s,r)+_|0]=P.p1())}}while(f<r)}while(u<t);a=l}while(e<2);return a};var i4;function AI(){return i4}function vb(){return W6(),[rl(),Eh(),tl(),al(),Bh()]}function T8(){return W6(),nl==null&&(nl=m4(vb())),nl}var nl;function da(n,r,t,a,e,i,l,u,s,f,_){W1.call(this,n,r),this.yx_1=t,this.zx_1=a,this.ay_1=e,this.by_1=i,this.cy_1=l,this.dy_1=u,this.ey_1=s,this.fy_1=f,this.gy_1=_}function rl(){return W6(),ph}function Eh(){return W6(),mh}function tl(){return W6(),bh}function al(){return W6(),yh}function Bh(){return W6(),jh}var Ch;function U6(){if(Ch)return G;Ch=!0,Ih=new Ce("NONE",0,"none",!1,!1),qh=new Ce("SIZE",1,"size",!0,!1),Ah=new Ce("COLOR",2,"color",!1,!0),xh=new Ce("BOTH",3,"both",!0,!0),il==null&&new el}var Ih,qh,Ah,xh;function el(){il=this,this.wy_1=zh()}v(el).xy=function(n){var r=_b(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.az_1===n){t=e;break n}}t=null}return t};var il;function fb(){return U6(),il}function ob(){return U6(),[_l(),Fb(),Ob(),zh()]}function _b(){return U6(),ll==null&&(ll=m4(ob())),ll}var ll;function Ce(n,r,t,a,e){W1.call(this,n,r),this.az_1=t,this.bz_1=a,this.cz_1=e}function hb(n){return n.kj_1}function ul(n){this.dz_1=n}v(ul).ez=function(){var n,r=this.dz_1,t;n:{var a;if(O(r,P1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!i.equals(this.dz_1.n(0))){t=!1;break n}}t=!0}return t?n=""+this.dz_1.o()+" x "+this.dz_1.n(0).kj_1:n=n2(this.dz_1," + ",o,o,o,o,hb),n};function sl(n,r,t,a){this.fz_1=n,this.gz_1=r,this.hz_1=t,this.iz_1=a}v(sl).ez=function(){return this.fz_1.jj_1+" "+this.fz_1.kj_1+(this.gz_1?" (frame)":"")};function vl(n,r,t,a){this.jz_1=n,this.kz_1=r,this.lz_1=t,this.mz_1=a}function L8(n,r,t,a,e,i,l){this.nz_1=n,this.oz_1=r,this.pz_1=t,this.qz_1=a,this.rz_1=e,this.sz_1=i,this.tz_1=l}v(L8).uz=function(){for(var n=0,r=this.nz_1.j();r.k();){var t=r.l(),a=n;n=a+t.hz_1|0}return n},v(L8).vz=function(){for(var n=0,r=this.oz_1.j();r.k();){var t=r.l(),a=n;n=a+t.kz_1|0}return n};function Ie(n,r){this.wz_1=n,this.xz_1=r}function wa(n,r,t){this.yz_1=n,this.zz_1=r,this.a10_1=t}function cb(n,r){for(var t=n.k10_1.j();t.k();)for(var a=t.l(),e=a.xz_1.j();e.k();){var i=e.l();if(i.ac_1.jj_1===r.jj_1)return j(a,i.zb_1)}return null}function F8(n,r){if(r.equals(ea()))return n.l10_1;var t=cb(n,r),a;if(t==null)return h0();a=t;var e=a,i=e.qb(),l=e.rb(),u=V(),s=yu(i.xz_1).j();n:for(;s.k();){var f=s.l(),_=f.qb(),h=f.rb(),c=l-_|0;if(_>=l||c>_)continue n;var d=i.xz_1,g;r:{for(var k=d.j();k.k();){var p=k.l();if(p.zb_1===c){g=p;break r}}g=null}var m=g,b=m==null?null:m.ac_1,y;if(b==null)continue n;y=b;var B=y,E=J1([h,B]),C;_===c?C=new Int32Array([_]):C=new Int32Array([_,c]),u.f(new wa(E,C,!1))}if(i===n.h10_1){var I=n.g10_1.xz_1,A;n:{for(var q=I.j();q.k();){var x=q.l();if(x.zb_1===l){A=x;break n}}A=null}var M=A;M==null||u.f(new wa(J1([M.ac_1,M.ac_1]),new Int32Array(0),!0))}var P=3;if(P<=l)n:do{var L=P;if(P=P+1|0,(l%L|0)!==0)continue n;var D=i.xz_1,R;r:{for(var F=D.j();F.k();){var N=F.l();if(N.zb_1===(l/L|0)){R=N;break r}}R=null}var W=R,z=W==null?null:W.ac_1,K;if(z==null)continue n;K=z;var X=K,U=L,$=y1(U),H=0;if(H<U)do{var Q=H;H=H+1|0,$.f(X)}while(H<U);for(var Y=$,Z=0,r1=L-1|0,n1=new Int32Array(r1);Z<r1;){var t1=Z;n1[t1]=w(t1+1|0,l/L|0),Z=Z+1|0}u.f(new wa(Y,n1,!1));break n}while(L!==l);return u.o()>3?u.o1(0,3):u}function O8(n,r,t,a){this.p10_1=n,this.q10_1=r,this.r10_1=t,this.s10_1=a,this.t10_1=0,this.u10_1=0,this.v10_1=-1}function qe(n,r,t,a,e){for(var i=0,l=a.j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_;if((e&1<<s)!==0){var h=f.yz_1,c;n:{var d;if(O(h,P1)?d=h.m():d=!1,d){c=!0;break n}for(var g=h.j();g.k();){var k=g.l();if(!J().mn(k,t)){c=!1;break n}}c=!0}_=c}else _=!1;_&&(i=i|1<<s)}return i}function ga(n,r,t,a){this.w10_1=r,this.x10_1=t;var e=this;e.y10_1=!n.m();var i=this,l;if(a==null){var u;n:{var s=n.j();if(!s.k()){u=null;break n}for(var f=s.l(),_=f[2],h=f[3],c=Math.max(_,h);s.k();){var d=s.l(),g=d[2],k=d[3],p=Math.max(g,k);_2(c,p)<0&&(c=p)}u=c}var m=u;l=m??1}else l=a;i.z10_1=l;var b=this,y;n:{var B;if(O(n,P1)?B=n.m():B=!1,B){y=!0;break n}for(var E=n.j();E.k();){var C=E.l();if(!((C[0]%this.z10_1|0)===0&&(C[1]%this.z10_1|0)===0)){y=!1;break n}}y=!0}if(b.a11_1=y,this.b11_1=y0(),this.c11_1=n,this.a11_1)for(var I=0,A=n.j();A.k();){var q=A.l(),x=I;I=x+1|0;var M=G0(x),P=this.b11_1,L=w(q[1]/this.z10_1|0,4096)+(q[0]/this.z10_1|0)|0;P.r2(L,M)}}v(ga).d11=function(n,r){if(n<0||r<0)return-1;if(!this.y10_1)return n<this.w10_1&&r<this.x10_1?w(r,this.w10_1)+n|0:-1;if(this.a11_1){var t=this.b11_1.t1(w(r/this.z10_1|0,4096)+(n/this.z10_1|0)|0);return t??-1}for(var a=this.c11_1.j(),e=0;a.k();){var i=e;e=e+1|0;var l=a.l();if(n>=l[0]&&r>=l[1]&&n<(l[0]+l[2]|0)&&r<(l[1]+l[3]|0))return i}return-1};function ka(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<0)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Mh(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<536870912||i>=1073741824)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Ph(n,r,t){var a;n:{for(var e=0,i=t.length;e<i;){var l=t[e];if(e=e+1|0,l<0){a=!0;break n}}a=!1}if(a)return 0;for(var u=0,s=r.j(),f=0;s.k();){var _=f;f=f+1|0;var h=s.l(),c=h.zz_1,d;n:{for(var g=0,k=c.length;g<k;){var p=c[g];if(g=g+1|0,t[p-1|0]!==t[p]){d=!1;break n}}d=!0}d&&(u=u|1<<_)}return u}function N8(n,r){return w(r.oj_1,8)}function Sh(n,r){this.e11_1=n,this.f11_1=r,this.g11_1=!1}function Rh(n,r,t,a){if(r.m())return h0();for(var e=y0(),i=y1(S1(r,10)),l=r.j();l.k();){var u=l.l(),s=new Sh(u,x1().h11(u));i.f(s)}for(var f=i,_=y0(),h=y0(),c=f.j(),d=0;c.k();){var g=d;d=d+1|0;for(var k=c.l(),p=k.f11_1.j();p.k();){var m=p.l(),b=m.qb(),y=m.rb(),B=fl(e,b,y,k.e11_1.bp_1);_.r2(B,g);var E=fl(e,b,y,k.e11_1.bp_1+N8(n,k.e11_1.vo_1)|0);h.r2(E,g)}}var C={_v:1073741824},I=f.o(),A=Array(I),q=re(f),x=bb(f),M=yb(f),P=I0(q,v3([x,M,jb])),L=P.j();n:for(;L.k();){var D=L.l(),R=f.n(D),F=R.e11_1;if(F.vo_1.equals(V3())||F.vo_1.equals(y8())||R.f11_1.o()<2)continue n;var N=new O8(F.vo_1,F.wo_1,F.cp_1,-1);A[D]=N;var W=F8(n,F.vo_1);if(F.cp_1===4){N.v10_1=3;continue n}var z;if(F.dp_1>=0)z=R.f11_1;else if(F.zo_1>=F.ap_1){var K=Eb;z=I0(R.f11_1,v3([K,Bb]))}else{var X=Cb;z=I0(R.f11_1,v3([X,Ib]))}var U=z,$=Oh(_,h,f,C,a,t,e,R,U,!0),H;if(F.vo_1.pj_1?H=!1:H=!W.m(),H){var Q=N,Y;if(F.dp_1>=0){var Z,r1;if(ka(n,$)===1){var n1;r:{for(var t1=0,T=$.length;t1<T;){var a1=$[t1];if(t1=t1+1|0,!(a1>=0&&a1<1073741824)){n1=!1;break r}}n1=!0}r1=n1}else r1=!1;r1?Z=(1<<W.o())-1|0:Z=0,Y=Z}else Y=Ph(n,W,$);Q.t10_1=Y,N.u10_1=qe(n,F.vo_1,F.wo_1,W,N.t10_1),N.t10_1===0?N.v10_1=2:R.g11_1=!0;continue n}var i1=Oh(_,h,f,C,a,t,e,R,U,!1),l1=ka(n,i1),h1=ka(n,$);if(l1<=1&&h1<=1&&(l1+h1|0)>=1){if(W.m()){A[D]=null;continue n}N.t10_1=(1<<W.o())-1|0,N.u10_1=qe(n,F.vo_1,F.wo_1,W,N.t10_1),R.g11_1=!0}else N.v10_1=Mh(n,i1)===2||Mh(n,$)===2?t.y10_1?0:1:2}return d7(A)}function D8(n,r,t,a,e,i,l){this.i11_1=n,this.j11_1=r,this.k11_1=t,this.l11_1=a,this.m11_1=e,this.n11_1=i,this.o11_1=l,this.p11_1=!1}function db(n,r){for(var t=r.ni_1,a=y1(r.pi_1.o()+r.cj_1.o()|0),e=r.pi_1.j();e.k();){var i=e.l();a.f(new D8(i.io_1,i.jo_1.eh_1,i.ko_1,i.mo_1,w(-((t-1|0)-i.lo_1|0)|0,24),-1,i.ho_1))}for(var l=r.cj_1.j();l.k();){var u=l.l();a.f(new D8(u.vo_1,u.wo_1,u.xo_1,u.zo_1,u.bp_1,u.cp_1,-1))}return Th(n,a)}function Th(n,r){if(r.m())return h0();var t=r.j();if(!t.k())throw u2();for(var a=t.l().k11_1;t.k();){var e=t.l().k11_1;_2(a,e)>0&&(a=e)}var i=a,l=r.j();if(!l.k())throw u2();for(var u=l.l(),s=u.k11_1+u.l11_1|0;l.k();){var f=l.l(),_=f.k11_1+f.l11_1|0;_2(s,_)<0&&(s=_)}for(var h=s-i|0,c=y0(),d=y0(),g=r.j(),k=0;g.k();){var p=k;k=k+1|0;var m=g.l(),b=m.m11_1,y=c.t1(b),B;if(y==null){for(var E=0,C=new Int32Array(h);E<h;)C[E]=-1,E=E+1|0;var I=m.m11_1+N8(er(),m.i11_1)|0;d.r2(I,C);var A=C;c.r2(b,A),B=A}else B=y;var q=B,x=0,M=m.l11_1;if(x<M)do{var P=x;x=x+1|0,q[(m.k11_1-i|0)+P|0]=p}while(x<M)}var L={_v:1073741824},D=r.o(),R=Array(D),F=re(r),N=qb(r),W=Ab(r),z=I0(F,v3([N,W,xb])),K=z.j();n:for(;K.k();){var X=K.l(),U=r.n(X),$=F8(n,U.i11_1);if(U.l11_1<2||$.m())continue n;var H=new O8(U.i11_1,U.j11_1,U.n11_1,U.o11_1);R[X]=H;var Q=Nh(c,d,i,r,L,U,!0);if(!U.i11_1.pj_1){H.t10_1=Ph(n,$,Q),H.u10_1=qe(n,U.i11_1,U.j11_1,$,H.t10_1),H.t10_1===0?H.v10_1=2:U.p11_1=!0;continue n}var Y=ka(n,Nh(c,d,i,r,L,U,!1)),Z=ka(n,Q);Y<=1&&Z<=1&&(Y+Z|0)>=1?(H.t10_1=(1<<$.o())-1|0,H.u10_1=qe(n,U.i11_1,U.j11_1,$,H.t10_1),U.p11_1=!0):H.v10_1=U.n11_1<0?4:2}return d7(R)}function wb(n,r,t){var a;switch(r){case 0:var e;s1(t,un())?e="sits across two 16x16 frames and helps hold them together":(t==null?null:t.co())!=null?e="sits across two baseplates and joins them":e="sits across two 16x16 plates and holds them together",a=e;break;case 1:a="sits on your own base and may reach across its seams";break;case 4:a="reaches across a joint in the row below or above, which locks the wall";break;default:a="reaches across a joint between the parts it presses onto";break}return a}function gb(n,r){switch(r){case 3:return"carries the picture's weight on the wall";case 0:return"reaches across the backing's seams and holds it together";case 1:return"stands on your own plates and may reach across their seams";default:return"reaches across joints in the layer next to it, which locks the frame"}}function z8(n,r,t,a,e){for(var i=x0(),l=r.j();l.k();){var u=l.l();if(u.t10_1!==0){var s=""+(u.r10_1>=0?1:0)+":"+u.p10_1.jj_1,f=i.t1(s),_;if(f==null){var h=V();i.r2(s,h),_=h}else _=f;_.f(u)}}for(var c=V(),d=0,g=i.v1().j();g.k();){var k=g.l(),p=F8(n,k.n(0).p10_1),m=0,b=-1,y=0,B=p.o()-1|0;if(y<=B)do{var E=y;y=y+1|0;var C;n:{var I;if(O(k,P1)?I=k.m():I=!1,I){C=0;break n}for(var A=0,q=k.j();q.k();){var x=q.l();(x.t10_1&1<<E)!==0&&(A=A+1|0,q4(A))}C=A}var M=C;M>b&&(b=M,m=E)}while(y<=B);var P=1<<m,L=0,D=0,R=p.o()-1|0;if(D<=R)do{var F=D;D=D+1|0;var N;if(F===m)N=!0;else{var W;n:{var z;if(O(k,P1)?z=k.m():z=!1,z){W=!0;break n}for(var K=k.j();K.k();){var X=K.l();if(!((X.t10_1&P)===0||(X.t10_1&1<<F)!==0)){W=!1;break n}}W=!0}N=W}N&&(L=L|1<<F)}while(D<=R);for(var U=0,$=k.j();$.k();){var H=$.l();(H.t10_1&P)===0?(H.u10_1=0,H.t10_1=0,H.v10_1=t&&H.r10_1<0?4:2):(H.u10_1&L)!==L?H.u10_1=0:U=U+1|0}if(U>0){var Q=G8(n,k.n(0).p10_1),Y=k.n(0).r10_1>=0,Z=U,r1=re(p),n1=V(),t1=r1.v_1,T=r1.w_1;if(t1<=T)do{var a1=t1;t1=t1+1|0,(L&1<<a1)!==0&&n1.f(a1)}while(a1!==T);for(var i1=y1(S1(n1,10)),l1=n1.j();l1.k();){var h1=l1.l(),f1=new ul(p.n(h1).yz_1);i1.f(f1)}c.f(new sl(Q,Y,Z,i1))}}for(var p1=r.j();p1.k();){var b1=p1.l();b1.u10_1===0&&b1.t10_1!==0&&b1.v10_1<0&&(d=d+1|0)}var _1=Mb;ws(c,v3([_1,Pb]));for(var m1=V(),v1=x0(),o1=r.j();o1.k();){var c1=o1.l();if(c1.r10_1<0&&c1.v10_1>=0){var z1=c1.p10_1.jj_1+":"+c1.v10_1,w1=v1.t1(z1),T1;if(w1==null){var N1=V();v1.r2(z1,N1),T1=N1}else T1=w1;T1.f(c1)}}for(var I1=v1.v1(),C1=Sb,k1=new X6(C1),g1=I0(I1,k1).j();g1.k();){var Z1=g1.l(),M1=G8(n,Z1.n(0).p10_1);m1.f(new vl(M1.jj_1+" "+M1.kj_1,Z1.o(),wb(n,Z1.n(0).v10_1,e),Z1.n(0).v10_1))}for(var D1=x0(),s0=V(),r0=r.j();r0.k();){var K1=r0.l();K1.r10_1>=0&&s0.f(K1)}for(var i0=y1(S1(s0,10)),$1=s0.j();$1.k();){var a0=$1.l(),Q1=a0.r10_1;i0.f(Q1)}var e0=n3(Vn(i0)).j();n:for(;e0.k();){for(var V1=e0.l(),w0=V(),c0=r.j();c0.k();){var g0=c0.l();g0.r10_1===V1&&w0.f(g0)}for(var E0=w0,l0=V(),S0=E0.j();S0.k();){var k0=S0.l();k0.v10_1>=0&&l0.f(k0)}var v0=l0,f0;r:{var b0;if(O(E0,P1)?b0=E0.m():b0=!1,b0){f0=0;break r}for(var p0=0,g2=E0.j();g2.k();){var Y0=g2.l();Y0.u10_1!==0&&(p0=p0+1|0,q4(p0))}f0=p0}var d0=j(f0,v0.o());if(D1.r2(V1,d0),v0.m())continue n;var R0=J1([3,0,1,2]),A0;r:{for(var z0=R0.j();z0.k();){var U0=z0.l(),N0;t:{var P0;if(O(v0,P1)?P0=v0.m():P0=!1,P0){N0=!1;break t}for(var C2=v0.j();C2.k();){var I2=C2.l();if(I2.v10_1===U0){N0=!0;break t}}N0=!1}if(N0){A0=U0;break r}}throw s2("Collection contains no element matching the predicate.")}var S2=A0,C0;if(!t&&!a){var V0;r:{var D0;if(O(r,P1)?D0=r.m():D0=!1,D0){V0=!0;break r}for(var v2=r.j();v2.k();){var T0=v2.l();if(T0.r10_1>=0&&T0.r10_1!==1){V0=!1;break r}}V0=!0}C0=V0}else C0=!1;var k2=C0,O2=b6(x1().yp(V1,t,a,k2).zb_1,"Frame \xB7 ","");m1.f(new vl(k2?O2:"Frame: "+O2,v0.o(),gb(n,S2),S2))}for(var e2=qr(),H0=qr(),p2=r.j();p2.k();){var K0=p2.l();K0.r10_1<0&&(K0.v10_1>=0?e2.f(K0.s10_1):K0.u10_1!==0&&H0.f(K0.s10_1))}return new L8(c,m1,d,e2,H0,D1,t)}function G8(n,r){var t=$o(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.jj_1===r.jj_1){a=i;break n}}throw s2("Collection contains no element matching the predicate.")}return a}function Lh(n,r){if(!x1().xp(r))return null;for(var t=V(),a=r.j();a.k();){var e=a.l();e.cp_1!==4&&t.f(e)}var i=new Ae(t),l=Ua(i),u=l.w1(),s=Tb,f=new Xr(s),_=Lb(f),h=new Xr(_),c=g7(u,h),d=c==null?null:c.p1(),g;if(d==null)return null;g=d;var k=g,p=J().zk_1.t1(k),m;p==null?m=null:m=a2().xr(p);var b=m,y;if(b==null)return null;y=b;for(var B=y,E=x1().lm_1,C=V(),I=E.j();I.k();){var A=I.l(),q=J().zk_1.t1(A),x;q==null?x=null:x=a2().xr(q);var M=x;M==null||C.f(M)}var P=C;return"The frame is "+B+" here. Any one color works for it. Every frame part is made in: "+n2(P,", ")+"."}function kb(n,r,t,a){for(var e=y0(),i=0,l=0,u=t.w10_1-1|0,s=t.x10_1-1|0,f=y1(S1(r,10)),_=r.j();_.k();){var h=_.l(),c=x1().h11(h);f.f(c)}for(var d=f,g=r.j(),k=0;g.k();){var p=k;k=k+1|0;for(var m=g.l(),b=d.n(p).j();b.k();){var y=b.l(),B=y.qb(),E=y.rb(),C=Dh(B,E),I=e.t1(C);if(I==null||m.bp_1<I){var A=m.bp_1;e.r2(C,A)}if(m.cp_1!==4){var q=i;i=Math.min(q,B);var x=l;l=Math.min(x,E);var M=u;u=Math.max(M,B);var P=s;s=Math.max(P,E)}}}for(var L=x0(),D=y1(S1(r,10)),R=r.j();R.k();){var F=R.l(),N=F.cp_1;D.f(N)}for(var W=n3(Vn(D)).j();W.k();){var z=W.l(),K=0,X=0,U=r.j(),$=0;n:for(;U.k();){var H=$;$=$+1|0;var Q=U.l();if(Q.cp_1!==z)continue n;X=X+1|0;var Y=d.n(H),Z;r:{var r1;if(O(Y,P1)?r1=Y.m():r1=!1,r1){Z=!0;break r}for(var n1=Y.j();n1.k();){var t1=n1.l(),T=t1.qb(),a1=t1.rb(),i1=T>i&&T<u&&a1>l&&a1<s,l1,h1=e.t1(Dh(T,a1));(h1??Q.bp_1)<Q.bp_1?l1=!0:l1=Q.bp_1>=a&&T>=0&&a1>=0&&T<t.w10_1&&a1<t.x10_1;var f1=l1;if(!(i1&&f1)){Z=!1;break r}}Z=!0}var p1=Z;p1&&(K=K+1|0)}var b1=j(K,X);L.r2(z,b1)}return L}function Fh(n,r,t,a,e){for(var i=kb(n,r,t,a).w1(),l=V(),u=i.j();u.k();){var s=u.l();s.q1().zb_1>0&&l.f(s)}for(var f=y1(S1(l,10)),_=l.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=b6(x1().q11(c,!1,e).zb_1,"Frame \xB7 ",""),k=d.zb_1===d.ac_1?g+" (all "+d.ac_1+" parts)":g+" ("+d.zb_1+" of "+d.ac_1+" parts)";f.f(k)}var p=f;return p.m()?null:x1().xp(r)?"These frame parts end up behind the picture, where nobody sees them once it hangs, so any color you have works: "+n2(p,", ")+".":"The 2x6 plates on the back end up behind the picture, where nobody sees them once it hangs, so any color you have works."}function pb(n,r){if(r.qi_1.m()||_r().r11(r.li_1.yj_1).o()<2)return null;var t=n.s11(r),a=t.qb(),e=t.rb(),i=r.li_1.yj_1.co()!=null?"baseplate":"backing plate",l=e===1?"The "+i+" is":"The "+e+" "+i+"s are",u,s;return a===e?s=!r.cj_1.m():s=!1,s?u=l+" covered completely, front and sides, so "+(e===1?"it":"they")+" can be any color the plate comes in.":a===e?u=l+" covered from the front and only the thin edge shows, so pick any color you like at the edge.":a>0?u=""+a+" of the "+e+" "+i+"s are covered completely and can be any color. The others show, so their color is part of the picture.":u=(e===1?"The "+i+" shows":"The "+i+"s show")+" between or around the studs, so "+(e===1?"its":"their")+" color is part of the picture.",u}function X6(n){this.t11_1=n}v(X6).ha=function(n,r){return this.t11_1(n,r)},v(X6).compare=function(n,r){return this.ha(n,r)},v(X6).h2=function(){return this.t11_1},v(X6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(X6).hashCode=function(){return q1(this.h2())};function H6(n){this.u11_1=n}v(H6).ha=function(n,r){return this.u11_1(n,r)},v(H6).compare=function(n,r){return this.ha(n,r)},v(H6).h2=function(){return this.u11_1},v(H6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(H6).hashCode=function(){return q1(this.h2())};function Xr(n){this.v11_1=n}v(Xr).ha=function(n,r){return this.v11_1(n,r)},v(Xr).compare=function(n,r){return this.ha(n,r)},v(Xr).h2=function(){return this.v11_1},v(Xr).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Xr).hashCode=function(){return q1(this.h2())};function mb(n,r){var t=n.t1(r),a;if(t==null){var e=n.o();n.r2(r,e),a=e}else a=t;return a}function fl(n,r,t,a){return(r+16|0)<<21|(t+16|0)<<10|mb(n,a)}function Oh(n,r,t,a,e,i,l,u,s,f){for(var _=0,h=s.o(),c=new Int32Array(h);_<h;){var d=_,g=s.n(d),k=g.qb(),p=g.rb(),m=f?u.e11_1.bp_1+N8(er(),u.e11_1.vo_1)|0:u.e11_1.bp_1,b=(f?n:r).t1(fl(l,k,p,m)),y;if(b!=null){var B;if(t.n(b).g11_1){var E=a._v;a._v=E+1|0,B=E}else B=b;y=B}else if(m===(f?8:e)){var C=i.d11(k,p);y=C<0?-1:536870912+C|0}else y=-1;c[d]=y,_=_+1|0}return c}function bb(n){return function(r){return n.n(r).e11_1.vo_1.pj_1?1:0}}function yb(n){return function(r){return-n.n(r).e11_1.cp_1|0}}function jb(n){return n}function Eb(n){return n.ac_1}function Bb(n){return n.zb_1}function Cb(n){return n.zb_1}function Ib(n){return n.ac_1}function Nh(n,r,t,a,e,i,l){var u=l?n.t1(i.m11_1+N8(er(),i.i11_1)|0):r.t1(i.m11_1),s;if(u==null){for(var f=0,_=i.l11_1,h=new Int32Array(_);f<_;)h[f]=-1,f=f+1|0;return h}else s=u;for(var c=s,d=0,g=i.l11_1,k=new Int32Array(g);d<g;){var p=d,m=c[(i.k11_1-t|0)+p|0],b;if(m<0)b=-1;else if(a.n(m).p11_1){var y=e._v;e._v=y+1|0,b=y}else b=m;k[p]=b,d=d+1|0}return k}function qb(n){return function(r){return n.n(r).i11_1.pj_1?1:0}}function Ab(n){return function(r){return-n.n(r).m11_1|0}}function xb(n){return n}function Mb(n){return n.gz_1?1:0}function Pb(n){return n.fz_1.y1_1}function Sb(n,r){var t=G8(er(),n.n(0).p10_1).y1_1,a=G8(er(),r.n(0).p10_1).y1_1;return u0(t,a)}function Rb(n,r){var t=n.ac_1,a=r.ac_1;return u0(t,a)}function W8(n){return(w(n.oh_1,299)+w(n.ph_1,587)|0)+w(n.qh_1,114)|0}function Ae(n){this.w11_1=n}v(Ae).p2=function(){return this.w11_1.j()},v(Ae).rq=function(n){return n.wo_1},v(Ae).q2=function(n){return this.rq(n)};function Tb(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function Lb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=u0(i,l)}return e}}function Dh(n,r){return(n+16|0)<<12|(r+16|0)}function K6(){ol=this,this.b10_1=0,this.c10_1=1,this.d10_1=2,this.e10_1=3,this.f10_1=4,this.g10_1=new Ie(1,J1([j(1,L6()),j(2,Hn()),j(4,we()),j(6,B5()),j(8,E5())])),this.h10_1=new Ie(2,J1([j(2,_8()),j(3,j5()),j(4,g3()),j(6,pe()),j(8,w8()),j(12,w5()),j(16,d5())])),this.i10_1=new Ie(1,J1([j(1,Q3()),j(2,p8()),j(4,b5()),j(6,m5()),j(8,p5())])),this.j10_1=new Ie(1,J1([j(1,ge()),j(2,h8()),j(3,F6()),j(4,ke()),j(6,g5()),j(8,g8())])),this.k10_1=J1([this.g10_1,this.h10_1,this.i10_1,this.j10_1]),this.l10_1=J1([new wa(J1([p8(),Q3()]),new Int32Array(0),!1),new wa(J1([Q3(),Q3(),Q3()]),new Int32Array(0),!1)]),this.m10_1=536870912,this.n10_1=1073741824,this.o10_1=8}v(K6).x11=function(n){var r=n.li_1.xj_1.equals(E2());if(r)return z8(this,db(this,n),!0,!1,n.li_1.yj_1);for(var t=Ta(n.qi_1),a=t==null?null:t.io_1,e=a==null?null:a.mj_1,i=n.qi_1,l=y1(S1(i,10)),u=i.j();u.k();){var s=u.l(),f=new Int32Array([s.ko_1,s.lo_1,s.mo_1,s.no_1]);l.f(f)}var _=new ga(l,n.mi_1,n.ni_1,e),h=V(),c=7,d=n.pi_1.j();n:for(;d.k();){var g=d.l(),k=F8(this,g.io_1);if(k.m())continue n;for(var p=0,m=w(g.mo_1,g.no_1),b=new Int32Array(m);p<m;){var y=p,B=_.d11(g.ko_1+(y%g.mo_1|0)|0,g.lo_1+(y/g.mo_1|0)|0);b[y]=B<0?-1:536870912+B|0,p=p+1|0}var E=b,C=new O8(g.io_1,g.jo_1.eh_1,-1,g.ho_1);ka(this,E)===1?(C.t10_1=c,C.u10_1=qe(this,g.io_1,g.jo_1.eh_1,k,c)):C.v10_1=_.y10_1?0:1,h.f(C)}var I=n.li_1.yj_1.equals(un())?40:16;return h.p(Rh(this,n.cj_1,_,I)),z8(this,h,!1,n.li_1.yj_1.co()!=null,n.li_1.yj_1)},v(K6).y11=function(n,r,t,a,e,i){if(a){for(var l=y1(S1(n,10)),u=n.j();u.k();){var s=u.l(),f=new D8(s.vo_1,s.wo_1,s.xo_1,s.zo_1,s.bp_1,s.cp_1,-1);l.f(f)}return z8(this,Th(this,l),!0,!1,null)}return z8(this,Rh(this,n,new ga(i,r,t,null),16),!1,e,null)},v(K6).z11=function(n){var r=V();r.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),r.f("To change a color, change it everywhere: every part with that color number, on every page. Then the picture stays in one piece.");for(var t=n.wi_1.w1(),a=V(),e=t.j();e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=J().zk_1.t1(l),f;s==null?f=null:f=j(s,u);var _=f;_==null||a.f(_)}var h=Rb,c=new H6(h),d=I0(a,c);if(d.o()>=2){var g;n:{var k=d.j();if(!k.k())throw u2();var p=k.l();if(!k.k()){g=p;break n}var m=p,b=W8(m.zb_1);do{var y=k.l(),B=W8(y.zb_1);_2(b,B)<0&&(p=y,b=B)}while(k.k());g=p}var E=g,C;n:{var I=d.j();if(!I.k())throw u2();var A=I.l();if(!I.k()){C=A;break n}var q=A,x=W8(q.zb_1);do{var M=I.l(),P=W8(M.zb_1);_2(x,P)>0&&(A=M,x=P)}while(I.k());C=A}var L=C;E.ac_1!==L.ac_1&&r.f("This picture runs from "+a2().xr(E.zb_1)+" (No. "+E.ac_1+"), its lightest color, to "+(a2().xr(L.zb_1)+" (No. "+L.ac_1+"), its darkest. When you swap, put a light color where a ")+"light one was and a dark one where a dark one was: light next to dark is what keeps the picture clear.")}var D=n.li_1.xj_1.equals(E2()),R=Lh(this,n.cj_1);if(R==null||r.f(R),D)return r;for(var F=Ta(n.qi_1),N=F==null?null:F.io_1,W=N==null?null:N.mj_1,z=n.qi_1,K=y1(S1(z,10)),X=z.j();X.k();){var U=X.l(),$=new Int32Array([U.ko_1,U.lo_1,U.mo_1,U.no_1]);K.f($)}var H=new ga(K,n.mi_1,n.ni_1,W),Q=n.li_1.yj_1.equals(un())?40:16,Y=Fh(this,n.cj_1,H,Q,n.li_1.yj_1.co()!=null);Y==null||r.f(Y);var Z=pb(this,n);return Z==null||r.f(Z),r},v(K6).a12=function(n,r,t,a,e,i){var l=V(),u=Lh(this,n);if(u==null||l.f(u),!a){var s=Fh(this,n,new ga(i,r,t,null),16,e);s==null||l.f(s)}return l.m()&&l.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),l},v(K6).s11=function(n){for(var r=n.mi_1,t=n.ni_1,a=Er(w(r,t)),e=n.pi_1.j();e.k();){var i=e.l();if(!j0().b12(i.io_1,n.li_1)){var l=0,u=i.no_1;if(l<u)do{var s=l;l=l+1|0;var f=0,_=i.mo_1;if(f<_)do{var h=f;f=f+1|0,a[(w(i.lo_1+s|0,r)+i.ko_1|0)+h|0]=!0}while(f<_)}while(l<u)}}for(var c=qr(),d=n.cj_1.j();d.k();){var g=d.l();if(g.bp_1<=0)for(var k=x1().h11(g).j();k.k();){var p=k.l(),m=p.qb(),b=p.rb();c.f((m+16|0)<<12|(b+16|0))}}for(var y=0,B=n.qi_1.j();B.k();){var E=B.l(),C=!0,I=E.lo_1,A=E.lo_1+E.io_1.nj_1|0;if(I<A)n:do{var q=I;I=I+1|0;var x=E.ko_1,M=E.ko_1+E.io_1.mj_1|0;if(x<M)do{var P=x;x=x+1|0;var L=P<r&&q<t&&a[w(q,r)+P|0]||c.r((P+16|0)<<12|(q+16|0));if(!L){C=!1;break n}}while(x<M)}while(I<A);C&&(y=y+1|0)}return j(y,n.qi_1.o())};var ol;function er(){return ol==null&&new K6,ol}function _l(){return U6(),Ih}function Fb(){return U6(),qh}function Ob(){return U6(),Ah}function zh(){return U6(),xh}function xe(n,r,t){pi(n,this),_0(this,xe),this.c12_1=r,this.d12_1=t}function hl(n,r,t,a){this.e12_1=n,this.f12_1=r,this.g12_1=t,this.h12_1=a}v(hl).i12=function(){return m0(this.h12_1-this.g12_1|0,0)};function Gh(n,r,t,a){this.j12_1=n,this.k12_1=r,this.l12_1=t,this.m12_1=a}function Wh(n,r,t,a,e,i,l,u,s,f,_){this.n12_1=n,this.o12_1=r,this.p12_1=t,this.q12_1=a,this.r12_1=e,this.s12_1=i,this.t12_1=l,this.u12_1=u,this.v12_1=s,this.w12_1=f,this.x12_1=_}function Uh(n,r,t,a,e){this.y12_1=n,this.z12_1=r,this.a13_1=t,this.b13_1=a,this.c13_1=e}function cl(n,r,t){this.el_1=n,this.fl_1=r,this.gl_1=t}function Nb(n,r,t,a,e,i){var l=i.jk_1,u=K7(I3.e13(l).f13(l.ll_1));if(!e&&a>0){var s=l.hl_1.dx_1,f=u.t1(l.hl_1.dx_1),_=(f??0)-a|0;u.r2(s,_)}for(var h=u.w1(),c=V(),d=h.j();d.k();){var g=d.l(),k;if(g.q1()>0){var p=J().zk_1,m=g.p1();k=(O(p,o0)?p:d1()).r1(m)}else k=!1;k&&c.f(g)}for(var b=zb,y=new $6(b),B=I0(c,y),E=0,C=B.o(),I=new Int32Array(C);E<C;){var A=E;I[A]=B.n(A).p1(),E=E+1|0}for(var q=I,x=0,M=B.o(),P=new Int32Array(M);x<M;){var L=x;P[L]=B.n(L).q1(),x=x+1|0}for(var D=P,R=K8.h13(r,t.sw_1,t.tw_1,q,D,i.dk_1),F=0,N=R.length,W=new Int32Array(N);F<N;){var z=F;W[z]=q[R[z]],F=F+1|0}return W}function Db(n,r,t){for(var a=t6.j13(),e=K7(t),i=r.jl_1.w1(),l=Hb,u=new J6(l),s=I0(i,u),f=V(),_=s.j();_.k();){var h=_.l(),c;n:{var d=h.p1(),g=h.q1(),k=a.n13_1.t1(d),p;if(k==null){c=null;break n}else p=k;for(var m=p,b=0,y=0;(y+3|0)<m.y13_1.length;){var B=a.k13_1.n(m.y13_1[y]),E=B.b14_1;if(E!=null){var C=new C3(E,a.l13_1.n(m.y13_1[y+1|0]).f14_1),I=w(m.y13_1[y+2|0]+(r.kl_1?m.y13_1[y+3|0]:0)|0,g),A=e.t1(C),q=A??0,x=Math.min(I,q);if(x>0){var M=q-x|0;e.r2(C,M),b=b+x|0}}y=y+4|0}c=new Gh(m.q13_1,m.r13_1,g,b)}var P=c;P==null||f.f(P)}return f}function $6(n){this.j14_1=n}v($6).ha=function(n,r){return this.j14_1(n,r)},v($6).compare=function(n,r){return this.ha(n,r)},v($6).h2=function(){return this.j14_1},v($6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v($6).hashCode=function(){return q1(this.h2())};function ir(n){this.k14_1=n}v(ir).ha=function(n,r){return this.k14_1(n,r)},v(ir).compare=function(n,r){return this.ha(n,r)},v(ir).h2=function(){return this.k14_1},v(ir).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ir).hashCode=function(){return q1(this.h2())};function J6(n){this.l14_1=n}v(J6).ha=function(n,r){return this.l14_1(n,r)},v(J6).compare=function(n,r){return this.ha(n,r)},v(J6).h2=function(){return this.l14_1},v(J6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(J6).hashCode=function(){return q1(this.h2())};function dl(n){var r=n*1e3;return L0(r)/1e3}function zb(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function Xh(n,r,t,a){for(var e=n.ll_1.ox_1.j();e.k();){var i=e.l(),l=new C3(i,a),u=r.t1(l),s;if(u==null){var f=t.ip(i,a);r.r2(l,f),s=f}else s=u;var _=s;if(_>0){var h=_-1|0;return r.r2(l,h),i}}return J2(n.ll_1.ox_1)}function Gb(n,r){var t=r.h12_1,a=n.h12_1;return u0(t,a)}function Wb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.e12_1.y1_1,l=t.e12_1.y1_1;e=u0(i,l)}return e}}function Ub(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.f12_1.eh_1,l=t.f12_1.eh_1;e=u0(i,l)}return e}}function Xb(n){return n.jj_1}function Hb(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function Y4(){this.ji_1=11}v(Y4).m14=function(n){return n.xj_1.equals(E2())?Z5():n.jk_1.hl_1.yw_1},v(Y4).xq=function(n){return n.jk_1.tx()?n.km(o,o,o,nr(),n.yj_1.equals(me())?Cn():n.yj_1):n},v(Y4).n14=function(n,r,t,a,e){var i=I3.e13(n),l=i.o14(n.ll_1),u=n.hl_1.wl()?n.hl_1.hx(r,t,a,e):new sn(0,0,r,t),s=n.hl_1.wl()&&n.hl_1.yw_1.equals(Be()),f=s?0:w(r,t)-u.uw()|0,_;if(f>0){var h=i.f13(n.ll_1).t1(n.hl_1.dx_1);_=h??0}else _=0;var c=_,d=u.uw()+f|0;return new Uh(d<=l&&f<=c,d,l,f,c)},v(Y4).p14=function(n,r,t,a,e){var i=r>=t,l=i?t/r:r/t,u=I3.e13(n).o14(n.ll_1),s=n.hl_1.wl()&&n.hl_1.yw_1.equals(Be()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=L1(L0(_*l),16,1024),c=i?j(_,h):j(h,_),d=c.qb(),g=c.rb();if(!s&&w(d,g)>u)continue n;if(this.n14(n,d,g,a,e).y12_1)return j(d,g)}while(16<=f);return null},v(Y4).q14=function(n,r,t,a,e){var i=this.n14(n,r,t,a,e);if(i.y12_1)return null;var l;if(i.b13_1>i.c13_1){var u=J().zk_1.t1(n.hl_1.dx_1),s=u==null?null:u.fh_1,f=s??"that color";l="The border needs "+i.b13_1+" "+f+" pieces, but your sets have "+i.c13_1+"."}else l=""+r+" x "+t+" needs "+i.z12_1+" pieces, but your sets have "+i.a13_1+" usable 1x1 pieces.";return l},v(Y4).r14=function(n){return n.tx()?I3.e13(n).f13(n.ll_1):null},v(Y4).sq=function(n,r){var t=this.xq(r),a=L1(t.uj_1,16,1024),e=L1(t.vj_1,16,1024),i=t.jk_1,l=t.xj_1.equals(E2());if(i.tx()){var u=this.q14(i,a,e,n.on_1,n.pn_1);if(u!=null){var s=R4.p14(i,a,e,n.on_1,n.pn_1),f=s==null?null:s.zb_1;throw new xe(u,f,s==null?null:s.ac_1)}}var _=i.hl_1.wl()?i.hl_1.gx(a,e,n.on_1,n.pn_1,l):new sn(0,0,a,e),h=new Int32Array(w(n.on_1,n.pn_1));if(n.rn(h,0,n.on_1,0,0,n.on_1,n.pn_1),i.ux()){var c=ha,d=h,g=_.sw_1,k=_.tw_1,p=Math.max(g,k);h=c.ny(d,n.on_1,n.pn_1,i.ml_1,i.nl_1,p)}for(var m=this.s14(h,n.on_1,n.pn_1,_.sw_1,_.tw_1,t,l),b=i.hl_1.wl()&&this.m14(t).equals(Be()),y=b?11:i.hl_1.dx_1,B=i.tx()?Nb(this,m,_,w(a,e)-_.uw()|0,b,t):i4.tq(c3.wq(K8.t14(m,_.sw_1,_.tw_1,c3.vq(t),t.ek_1,t.dk_1),_.sw_1,_.tw_1,t),_.sw_1,_.tw_1,i.vl_1),E=0,C=w(a,e),I=new Int32Array(C);E<C;)I[E]=y,E=E+1|0;var A=I,q=0,x=_.tw_1;if(q<x)do{var M=q;q=q+1|0;var P=w(_.rw_1+M|0,a)+_.qw_1|0,L=w(M,_.sw_1),D=w(M+1|0,_.sw_1),R=B;y2(R,A,P,L,D)}while(q<x);var F=i.hl_1.wl()?i.qx(i.hl_1.jx(o,o,o,o,o,o,o,_)):i;return c3.uq(A,t.km(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,F))},v(Y4).s14=function(n,r,t,a,e,i,l){var u=l?a*5/(e*6):a/e,s=r/t,f,_,h,c;s>u?(_=t,f=L1(L0(t*u),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=L1(L0(r/u),1,t),h=0,c=(t-_|0)/2|0);var d=dl(i.gk_1)*255,g=dl(i.hk_1),k=dl(i.ik_1),p=new Int32Array(w(w(a,e),3)),m=0;if(m<e)do{var b=m;m=m+1|0;var y=L1(w(b,_)/e|0,0,_-1|0),B=y+1|0,E=w(b+1|0,_)/e|0,C=Math.max(B,E),I=m2(C,_),A=0;if(A<a)do{var q=A;A=A+1|0;for(var x=L1(w(q,f)/a|0,0,f-1|0),M=x+1|0,P=w(q+1|0,f)/a|0,L=Math.max(M,P),D=m2(L,f),R=new e1(0,0),F=new e1(0,0),N=new e1(0,0),W=0,z=(I-y|0)/6|0,K=Math.max(1,z),X=(D-x|0)/6|0,U=Math.max(1,X),$=y;$<I;){for(var H=x;H<D;){var Q=n[(w(c+$|0,r)+h|0)+H|0],Y=R,Z=Q>>16&255;R=V2(Y,B0(Z));var r1=F,n1=Q>>8&255;F=V2(r1,B0(n1));var t1=N,T=Q&255;N=V2(t1,B0(T)),W=W+1|0,H=H+U|0}$=$+K|0}var a1=(G4(R)/W-128)*g+128+d,i1=(G4(F)/W-128)*g+128+d,l1=(G4(N)/W-128)*g+128+d,h1=.299*a1+.587*i1+.114*l1;a1=h1+(a1-h1)*k,i1=h1+(i1-h1)*k,l1=h1+(l1-h1)*k;var f1=w(w(b,a)+q|0,3);p[f1]=L1(L0(a1),0,255),p[f1+1|0]=L1(L0(i1),0,255),p[f1+2|0]=L1(L0(l1),0,255)}while(A<a)}while(m<e);return p},v(Y4).fn=function(n,r,t,a,e){var i=a.jk_1,l=i.hl_1.wl()&&this.m14(a).equals(Be());if(!l&&!i.tx()&&e==null)return null;var u=i.hl_1.fx_1,s=u??(i.hl_1.wl()?i.hl_1.hx(r,t,r,t):new sn(0,0,r,t)),f;if(l||e!=null){for(var _=0,h=w(r,t),c=Er(h);_<h;){var d=_,g;l&&!s.vw(d%r|0,d/r|0)?g=!0:g=(e==null?null:e[d])===!0,c[d]=g,_=_+1|0}f=c}else f=null;var k=f;if(!i.tx())return new cl(k,null,null);var p=I3.e13(i),m=w(r,t),b=Array(m),y=y0(),B=0,E=n.length-1|0;if(B<=E)do{var C=B;B=B+1|0;var I;(k==null?null:k[C])!==!0?I=!s.vw(C%r|0,C/r|0):I=!1,I&&(b[C]=Xh(i,y,p,n[C]))}while(B<=E);var A=0,q=(t+15|0)/16|0;if(A<q)do{var x=A;A=A+1|0;var M=0,P=(r+15|0)/16|0;if(M<P)do{var L=M;M=M+1|0;var D=w(x,16),R=w(x,16)+16|0,F=Math.min(t,R);if(D<F)do{var N=D;D=D+1|0;var W=w(L,16),z=w(L,16)+16|0,K=Math.min(r,z);if(W<K)do{var X=W;W=W+1|0;var U=w(N,r)+X|0,$;(k==null?null:k[U])!==!0?$=b[U]==null:$=!1,$&&(b[U]=Xh(i,y,p,n[U]))}while(W<K)}while(D<F)}while(M<P)}while(A<q);return new cl(k,b,p)},v(Y4).dl=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.fn(n,r,t,a,e):i.fn.call(this,n,r,t,a,e)},v(Y4).hn=function(n,r,t){for(var a=n.ll_1,e=m0(S1(t,10),16),i=mn(e),l=t.j();l.k();){var u=l.l(),s=j(new C3(u.pg_1,u.qg_1.eh_1),u.rg_1);i.r2(s.zb_1,s.ac_1)}for(var f=i,_=r.gp_1.u1(),h=V(),c=_.j();c.k();){var d=c.l();a.ox_1.r(d.u14_1)&&h.f(d)}for(var g=h,k=f.u1(),p=V(),m=k.j();m.k();){var b=m.l();a.ox_1.r(b.u14_1)&&p.f(b)}for(var y=l6(Y2(g,p)),B=V(),E=y.j();E.k();){var C=E.l(),I=J().zk_1.t1(C.v14_1),A;if(I==null)A=null;else{var q=r.ip(C.u14_1,C.v14_1),x=f.t1(C);A=new hl(C.u14_1,I,q,x??0)}var M=A;M==null||B.f(M)}for(var P=B,L=Gb,D=new ir(L),R=Wb(D),F=new ir(R),N=Ub(F),W=new ir(N),z=I0(P,W),K=0,X=t.j();X.k();){var U=X.l(),$=K;K=$+m0(U.rg_1-U.bh_1|0,0)|0}for(var H=K,Q=V(),Y=z.j();Y.k();){var Z=Y.l();Z.h12_1>0&&Q.f(Z)}for(var r1=y1(S1(Q,10)),n1=Q.j();n1.k();){var t1=n1.l(),T=t1.e12_1;r1.f(T)}for(var a1=l6(r1),i1=V(),l1=z.j();l1.k();){var h1=l1.l();h1.e12_1.equals(aa())&&i1.f(h1)}for(var f1=0,p1=i1.j();p1.k();){var b1=p1.l(),_1=f1,m1=r.hp_1.t1(b1.f12_1.eh_1),v1=m1??0;f1=_1+L1(b1.h12_1-(b1.g12_1-v1|0)|0,0,v1)|0}var o1=f1,c1=V();a1.o()>1&&c1.f("This build mixes "+n2(a1,", ",o,o,o,o,Xb)+". Their shapes and shine differ, so choose a single stud style for a more even look."),o1>0&&c1.f(""+o1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.kl_1&&c1.f("Spare parts are included. Sets ship only a few of each, and not every set has them."),H>0&&c1.f(""+H+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var z1=c1.y3(),w1=0,T1=z.j();T1.k();){var N1=T1.l(),I1=w1;w1=I1+N1.h12_1|0}for(var C1=w1,k1=0,g1=z.j();g1.k();){var Z1=g1.l(),M1=k1;k1=M1+Z1.g12_1|0}for(var D1=k1,s0=0,r0=z.j();r0.k();){var K1=r0.l(),i0=s0;s0=i0+K1.i12()|0}for(var $1=s0,a0=0,Q1=t.j();Q1.k();){var e0=Q1.l(),V1=a0;a0=V1+e0.wg_1}for(var w0=a0,c0=0,g0=t.j();g0.k();){var E0=g0.l(),l0=c0;c0=l0+E0.xg_1}for(var S0=c0,k0=0,v0=t.j();v0.k();){var f0=v0.l(),b0=k0;k0=b0+f0.ug_1*f0.bh_1}var p0=k0;return new Wh(z,C1,D1,$1,w0,S0,p0,a1,o1,Db(this,n,f),z1)},v(Y4).ki=function(n){if(n.xi_1==null)return n;for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,l;if(i<=0)l=null;else{var u=e.ug_1*i,s=e.vg_1*i;l=e.su(o,o,i,o,o,o,o,u,s,o,o,o,0)}var f=l;f==null||t.f(f)}var _=t;return n.cv(o,o,o,o,o,o,o,o,o,_)};var R4;function xI(){return R4}function Kb(n,r,t,a,e,i,l,u,s,f,_){var h=_.length,c=new Int32Array(w(h,a)),d=0,g=e.length-1|0;if(d<=g)do{var k=d;d=d+1|0;var p=w(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(d<=g);var m=0;if(m<h)do{var b=m;m=m+1|0;var y=1;if(y<a)do{var B=y;y=y+1|0;var E=w(b,a)+B|0;c[E]=c[E]+c[(w(b,a)+B|0)-1|0]|0}while(y<a)}while(m<h);for(var C=0,I=new Int32Array(h);C<h;){var A=C,q=l[A]/25|0;I[A]=Math.max(2,q),C=C+1|0}for(var x=I,M=0,P=r.length,L=new Int32Array(P);M<P;){var D=M;L[D]=w(r[D],16),M=M+1|0}for(var R=L,F=l.slice(),N=new Int32Array(h),W=new Int32Array(e.length),z=0,K=Array(h);z<h;){var X=z;K[X]=H2(J().zk_1,_[X]),z=z+1|0}var U=K,$=0;if($<a)do{var H=$;$=$+1|0;var Q=0;if(Q<t)do{var Y=Q;Q=Q+1|0;var Z=w(H,t)+Y|0,r1=L1((R[w(Z,3)]+8|0)>>4,0,255),n1=L1((R[w(Z,3)+1|0]+8|0)>>4,0,255),t1=L1((R[w(Z,3)+2|0]+8|0)>>4,0,255),T=Z3(r1,n1,t1),a1=T[0]*32,i1=L0(a1),l1=T[1]*32,h1=L0(l1),f1=T[2]*32,p1=L0(f1),b1=-1,_1=2147483647,m1=-1,v1=2147483647,o1=0;if(o1<h)n:do{var c1=o1;if(o1=o1+1|0,F[c1]<=0)continue n;var z1=i1-u[c1]|0,w1=h1-s[c1]|0,T1=p1-f[c1]|0,N1=((w(z1,z1)+w(w1,w1)|0)+w(T1,T1)|0)+i[c1]|0;N1<v1&&(v1=N1,m1=c1),N[c1]<(c[w(c1,a)+H|0]+x[c1]|0)&&N1<_1&&(_1=N1,b1=c1)}while(o1<h);var I1=b1>=0?b1:m1;W[Z]=I1,F[I1]=F[I1]-1|0,N[I1]=N[I1]+1|0;var C1=w(w(r1-U[I1].oh_1|0,16),58)/100|0,k1=w(w(n1-U[I1].ph_1|0,16),58)/100|0,g1=w(w(t1-U[I1].qh_1|0,16),58)/100|0;X8(t,a,R,C1,k1,g1,Y+1|0,H,7),X8(t,a,R,C1,k1,g1,Y-1|0,H+1|0,3),X8(t,a,R,C1,k1,g1,Y,H+1|0,5),X8(t,a,R,C1,k1,g1,Y+1|0,H+1|0,1)}while(Q<t)}while($<a);return W}function Hr(n,r,t,a,e,i,l,u){var s=n[l]-r[u]|0,f=t[l]-a[u]|0,_=e[l]-i[u]|0;return(w(s,s)+w(f,f)|0)+w(_,_)|0}function $b(n){return function(r){return n[r]}}function Jb(n){return n}function U8(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return G;var f=w(w(u,n)+l|0,3);t[f]=L1(t[f]+(w(a,s)/16|0)|0,0,4080),t[f+1|0]=L1(t[f+1|0]+(w(e,s)/16|0)|0,0,4080),t[f+2|0]=L1(t[f+2|0]+(w(i,s)/16|0)|0,0,4080)}function X8(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return G;var f=w(w(u,n)+l|0,3);t[f]=L1(t[f]+(w(a,s)/16|0)|0,0,4080),t[f+1|0]=L1(t[f+1|0]+(w(e,s)/16|0)|0,0,4080),t[f+2|0]=L1(t[f+2|0]+(w(i,s)/16|0)|0,0,4080)}function H8(){this.g13_1=32}v(H8).h13=function(n,r,t,a,e,i){var l=w(r,t),u=a.length;if(!(u>0&&od(e)>=l)){var s="Not enough pieces";throw E1(u1(s))}var f=new Int32Array(u),_=new Int32Array(u),h=new Int32Array(u),c=0;if(c<u)do{var d=c;c=c+1|0;var g=H2(J().zk_1,a[d]),k=Z3(g.oh_1,g.ph_1,g.qh_1),p=k[0]*32;f[d]=L0(p);var m=k[1]*32;_[d]=L0(m);var b=k[2]*32;h[d]=L0(b)}while(c<u);var y=new Int32Array(l),B=new Int32Array(l),E=new Int32Array(l),C=0;if(C<l)do{var I=C;C=C+1|0;var A=Z3(n[w(I,3)],n[w(I,3)+1|0],n[w(I,3)+2|0]),q=A[0]*32;y[I]=L0(q);var x=A[1]*32;B[I]=L0(x);var M=A[2]*32;E[I]=L0(M)}while(C<l);var P=new Int32Array(u),L=new Int32Array(l),D=new Int32Array(l),R=new Int32Array(u),F=0;if(F<48)do{var N=F;F=F+1|0,Rw(R,0);var W=0;if(W<l)do{var z=W;W=W+1|0;var K=-1,X=2147483647,U=2147483647,$=0;if($<u)do{var H=$;$=$+1|0;var Q=Hr(y,f,B,_,E,h,z,H)+P[H]|0;Q<X?(U=X,X=Q,K=H):Q<U&&(U=Q)}while($<u);L[z]=K,D[z]=U===2147483647?536870911:U-X|0;var Y=K;R[Y]=R[Y]+1|0}while(W<l);var Z=!1,r1=0;if(r1<u)r:do{var n1=r1;r1=r1+1|0;var t1=R[n1]-e[n1]|0;if(t1<=0)continue r;Z=!0;var T=new Int32Array(R[n1]),a1=0,i1=0;if(i1<l)do{var l1=i1;if(i1=i1+1|0,L[l1]===n1){var h1=a1;a1=h1+1|0,T[h1]=D[l1]}}while(i1<l);Lw(T),P[n1]=m2((P[n1]+m2(T[t1-1|0],16777216)|0)+1|0,268435456)}while(r1<u)}while(Z&&F<48);var f1=0;if(f1<u)n:do{var p1=f1;if(f1=f1+1|0,R[p1]<=e[p1])continue n;var b1=z4(0,l),_1=V(),m1=b1.v_1,v1=b1.w_1;if(m1<=v1)do{var o1=m1;m1=m1+1|0,L[o1]===p1&&_1.f(o1)}while(o1!==v1);var c1=_1,z1=$b(D),w1=I0(c1,v3([z1,Jb])),T1=w1.j();r:for(;T1.k();){var N1=T1.l();if(R[p1]<=e[p1])break r;var I1=-1,C1=2147483647,k1=0;if(k1<u)do{var g1=k1;if(k1=k1+1|0,g1!==p1&&R[g1]<e[g1]){var Z1=Hr(y,f,B,_,E,h,N1,g1);Z1<C1&&(C1=Z1,I1=g1)}}while(k1<u);L[N1]=I1,R[p1]=R[p1]-1|0;var M1=I1;R[M1]=R[M1]+1|0}}while(f1<u);if(i)return Kb(this,n,r,t,L,P,e,f,_,h,a);var D1=0;if(D1<2)do{var s0=D1;D1=D1+1|0;var r0=0;if(r0<l)do{var K1=r0;r0=r0+1|0;var i0=Hr(y,f,B,_,E,h,K1,L[K1]),$1=L[K1],a0=i0,Q1=0;if(Q1<u)do{var e0=Q1;if(Q1=Q1+1|0,R[e0]<e[e0]){var V1=Hr(y,f,B,_,E,h,K1,e0);V1<a0&&(a0=V1,$1=e0)}}while(Q1<u);if($1!==L[K1]){var w0=L[K1];R[w0]=R[w0]-1|0;var c0=$1;R[c0]=R[c0]+1|0,L[K1]=$1}}while(r0<l)}while(D1<2);var g0=49734321,E0=w(l,6),l0=0;if(l0<E0)do{var S0=l0;l0=l0+1|0,g0=w(g0,1103515245)+12345|0;var k0=((g0>>>8|0)&1048575)%l|0;g0=w(g0,1103515245)+12345|0;var v0=((g0>>>8|0)&1048575)%l|0,f0=L[k0],b0=L[v0];f0!==b0&&(Hr(y,f,B,_,E,h,k0,b0)+Hr(y,f,B,_,E,h,v0,f0)|0)<(Hr(y,f,B,_,E,h,k0,f0)+Hr(y,f,B,_,E,h,v0,b0)|0)&&(L[k0]=b0,L[v0]=f0)}while(l0<E0);return L},v(H8).t14=function(n,r,t,a,e,i){for(var l=a.o(),u=new Int32Array(l),s=new Int32Array(l),f=new Int32Array(l),_=0,h=new Float64Array(l);_<l;){var c=_,d;if(!e.equals(j8()))d=0;else{var g;switch(a.n(c).hh_1.y1_1){case 0:g=0;break;case 1:g=4.8;break;case 2:g=14.5;break;default:Tn();break}d=g}h[c]=d,_=_+1|0}var k=h,p=0;if(p<l)do{var m=p;p=p+1|0;var b=Z3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),y=b[0]*32;u[m]=L0(y);var B=b[1]*32;s[m]=L0(B);var E=b[2]*32;f[m]=L0(E)}while(p<l);for(var C=0,I=n.length,A=new Int32Array(I);C<I;){var q=C;A[q]=w(n[q],16),C=C+1|0}var x=A,M=new Int32Array(w(r,t)),P=0;if(P<t)do{var L=P;P=P+1|0;var D=0;if(D<r)n:do{var R=D;D=D+1|0;var F=w(L,r)+R|0,N=L1((x[w(F,3)]+8|0)>>4,0,255),W=L1((x[w(F,3)+1|0]+8|0)>>4,0,255),z=L1((x[w(F,3)+2|0]+8|0)>>4,0,255),K=Z3(N,W,z),X=K[0]*32,U=L0(X),$=K[1]*32,H=L0($),Q=K[2]*32,Y=L0(Q),Z=0,r1=17976931348623157e292,n1=0;if(n1<l)do{var t1=n1;n1=n1+1|0;var T=U-u[t1]|0,a1=H-s[t1]|0,i1=Y-f[t1]|0,l1=(w(T,T)+w(a1,a1)|0)+w(i1,i1)|0,h1=Math.sqrt(l1)/32+k[t1];h1<r1&&(r1=h1,Z=t1)}while(n1<l);if(M[F]=a.n(Z).eh_1,!i)continue n;var f1=w(w(N-a.n(Z).oh_1|0,16),58)/100|0,p1=w(w(W-a.n(Z).ph_1|0,16),58)/100|0,b1=w(w(z-a.n(Z).qh_1|0,16),58)/100|0;U8(r,t,x,f1,p1,b1,R+1|0,L,7),U8(r,t,x,f1,p1,b1,R-1|0,L+1|0,3),U8(r,t,x,f1,p1,b1,R,L+1|0,5),U8(r,t,x,f1,p1,b1,R+1|0,L+1|0,1)}while(D<r)}while(P<t);return M};var K8;function MI(){return K8}function wl(){}v(wl).w14=function(){return n2(J1([`0 FILE 3811.dat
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
`]),"")};var gl;function PI(){return gl}function $8(n,r,t,a,e,i,l,u){u=u===o?0:u,this.x14_1=n,this.y14_1=r,this.z14_1=t,this.a15_1=a,this.b15_1=e,this.c15_1=i,this.d15_1=l,this.e15_1=u}function Hh(n,r,t){this.f15_1=n,this.g15_1=r,this.h15_1=t}function Kh(n,r){this.i15_1=n,this.j15_1=r}function $h(n,r,t,a,e,i){this.k15_1=n,this.l15_1=r,this.m15_1=t,this.n15_1=a,this.o15_1=e,this.p15_1=i}function kl(n){var r=n.q15_1,t=Ja;return si("files",1,t,iy(),null),r.q1()}function pl(n,r){var t=n.r15_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var l;n:{var u=kl(w2()),s=r.toLowerCase();if(!u.r1(s)){l=null;break n}var f=new Y6,_=new Kr,h=new Y6,c=new Kr,d=new Y6,g=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=w2(),p=r.toLowerCase();Jh(k,p,g,16,f,_,h,c,d,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),b=f.a4(),y=0;y<b.length;){var B=0;if(B<3)do{var E=B;B=B+1|0,b[y+E|0]<m[E]&&(m[E]=b[y+E|0]),b[y+E|0]>m[E+3|0]&&(m[E+3|0]=b[y+E|0])}while(B<3);y=y+3|0}l=new $h(b,_.a4(),h.a4(),c.a4(),d.a4(),m)}var C=l;t.r2(a,C),i=C}else i=e;return i}function Jh(n,r,t,a,e,i,l,u,s,f){var _=kl(n).t1(r),h;if(_==null)return G;h=_;var c=h;if(f>12)return G;var d=c.j();n:for(;d.k();){var g=d.l(),k=Gn(g,_4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var b=p;m[b]=Dt(k.n(2+b|0)),p=p+1|0}var y=m,B=new Float64Array(12);B[0]=Me(t,y[0],y[1],y[2]),B[1]=Pe(t,y[0],y[1],y[2]),B[2]=Se(t,y[0],y[1],y[2]);var E=0;if(E<3)do{var C=E;E=E+1|0;var I=0;if(I<3)do{var A=I;I=I+1|0,B[(3+w(C,3)|0)+A|0]=t[3+w(C,3)|0]*y[3+A|0]+t[(3+w(C,3)|0)+1|0]*y[6+A|0]+t[(3+w(C,3)|0)+2|0]*y[9+A|0]}while(I<3)}while(E<3);Jh(n,n2(k.o1(14,k.o())," "),B,bl(a,k.n(1)),e,i,l,u,s,f+1|0);break;case"2":if(k.o()<8)continue n;for(var q=0,x=new Float64Array(6);q<6;){var M=q;x[M]=Dt(k.n(2+M|0)),q=q+1|0}var P=x;l.c16(Me(t,P[0],P[1],P[2])),l.c16(Pe(t,P[0],P[1],P[2])),l.c16(Se(t,P[0],P[1],P[2])),l.c16(Me(t,P[3],P[4],P[5])),l.c16(Pe(t,P[3],P[4],P[5])),l.c16(Se(t,P[3],P[4],P[5])),u.d16(bl(a,k.n(1)));break;case"3":case"4":var L=k.n(0)==="3"?3:4;if(k.o()<(2+w(L,3)|0))continue n;for(var D=0,R=w(L,3),F=new Float64Array(R);D<R;){var N=D;F[N]=Dt(k.n(2+N|0)),D=D+1|0}var W=F,z=bl(a,k.n(1)),K=0,X=L-2|0;if(K<X)do{var U=K;K=K+1|0;for(var $=new Int32Array([0,U+1|0,U+2|0]),H=0,Q=$.length;H<Q;){var Y=$[H];H=H+1|0,e.c16(Me(t,W[w(Y,3)],W[w(Y,3)+1|0],W[w(Y,3)+2|0])),e.c16(Pe(t,W[w(Y,3)],W[w(Y,3)+1|0],W[w(Y,3)+2|0])),e.c16(Se(t,W[w(Y,3)],W[w(Y,3)+1|0],W[w(Y,3)+2|0]))}}while(K<X);var Z=0,r1=L-2|0;if(Z<r1)do{var n1=Z;Z=Z+1|0,i.d16(z)}while(Z<r1);break;case"5":if(k.o()<14)continue n;for(var t1=0,T=new Float64Array(12);t1<12;){var a1=t1;T[a1]=Dt(k.n(2+a1|0)),t1=t1+1|0}var i1=T,l1=0;if(l1<4)do{var h1=l1;l1=l1+1|0,s.c16(Me(t,i1[w(h1,3)],i1[w(h1,3)+1|0],i1[w(h1,3)+2|0])),s.c16(Pe(t,i1[w(h1,3)],i1[w(h1,3)+1|0],i1[w(h1,3)+2|0])),s.c16(Se(t,i1[w(h1,3)],i1[w(h1,3)+1|0],i1[w(h1,3)+2|0]))}while(l1<4);break}}}function Yb(n,r,t){return Zb(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function Zb(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((w(t,3)+255|0)/4|0)<<16|((w(a,3)+255|0)/4|0)<<8|((w(e,3)+255|0)/4|0)}function Qb(n,r,t,a,e,i,l){var u=r[1]-r[0],s=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],d=s*c-f*h,g=f*_-u*c,k=u*h-s*_,p=d*d+g*g+k*k,m=Math.sqrt(p);if(m===0)return 6;d=d/m,g=g/m,k=k/m;var b=-.48*e+.36*i,y=-.8*l,B=(-.48*i-.36*e)*l,E=d*b+g*y+k*B;E<0&&(E=-E);var C=X1(E*8+.5);return C>8?8:C}function Vb(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,l=(r>>8&255)*e,u=(r&255)*e;return a&&(i=i*.42+255*.58,l=l*.42+255*.58,u=u*.42+255*.58),ml(n,i)<<16|ml(n,l)<<8|ml(n,u)}function ml(n,r){var t=X1(r+.5);return t<0?0:t>255?255:t}function ny(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function ry(n,r,t,a,e,i,l,u,s,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return G;var c=r[0],d=r[1],g=r[2],k=Math.min(c,d,g),p=X1(k),m=r[0],b=r[1],y=r[2],B=Math.max(m,b,y),E=X1(B)+1|0,C=t[0],I=t[1],A=t[2],q=Math.min(C,I,A),x=X1(q),M=t[0],P=t[1],L=t[2],D=Math.max(M,P,L),R=X1(D)+1|0;p<0&&(p=0),x<0&&(x=0),E>(e-1|0)&&(E=e-1|0),R>(i-1|0)&&(R=i-1|0);var F=x,N=R;if(F<=N)do{var W=F;F=F+1|0;var z=W+.5,K=p,X=E;if(K<=X)n:do{var U=K;K=K+1|0;var $=U+.5,H=(r[2]-r[1])*(z-t[1])-(t[2]-t[1])*($-r[1]),Q=(r[0]-r[2])*(z-t[2])-(t[0]-t[2])*($-r[2]),Y=(r[1]-r[0])*(z-t[0])-(t[1]-t[0])*($-r[0]);if(h<0&&(H=-H,Q=-Q,Y=-Y),H<0||Q<0||Y<0)continue n;var Z=H+Q+Y;if(Z===0)continue n;var r1=(H*a[0]+Q*a[1]+Y*a[2])/Z,n1=w(W,e)+U|0;r1<l[n1]&&(l[n1]=r1,u[n1]=f,s[n1]=_)}while(U!==X)}while(W!==N)}function Yh(n,r,t,a,e,i,l,u,s,f,_,h){var c=e-r,d=Math.abs(c),g=i-t,k=Math.abs(g),p=Math.max(d,k),m=X1(p*2)+1|0,b=0;if(b<=m)n:do{var y=b;b=b+1|0;var B=y/m,E=X1(r+(e-r)*B),C=X1(t+(i-t)*B);if(E<0||C<0||E>=u||C>=s)continue n;var I=a+(l-a)*B,A=w(C,u)+E|0;I<=f[A]+1.5&&(_[A]=h)}while(y!==m)}function ty(n,r,t,a){var e=y0(),i=new Kr,l=new Int8Array(r.length),u=0,s=r.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.b16_1>=256)_=ay(n,_,i),h=t2(e.t1(_));else{h=i.b16_1;var c=_,d=h;e.r2(c,d),i.d16(_)}l[f]=d4(h)}while(u<=s);return new ze(t,a,i.a4(),l)}function ay(n,r,t){var a=t.n(0),e=2147483647,i=0,l=t.b16_1;if(i<l)do{var u=i;i=i+1|0;var s=t.n(u),f=(s>>16&255)-(r>>16&255)|0,_=(s>>8&255)-(r>>8&255)|0,h=(s&255)-(r&255)|0,c=(w(f,f)+w(_,_)|0)+w(h,h)|0;c<e&&(e=c,a=s)}while(i<l);return a}function Y6(){this.y15_1=new Float64Array(256),this.z15_1=0}v(Y6).c16=function(n){this.z15_1===this.y15_1.length&&(this.y15_1=ls(this.y15_1,w(this.z15_1,2)));var r=this.y15_1,t=this.z15_1;this.z15_1=t+1|0,r[t]=n},v(Y6).a4=function(){return ls(this.y15_1,this.z15_1)};function Kr(){this.a16_1=new Int32Array(64),this.b16_1=0}v(Kr).d16=function(n){this.b16_1===this.a16_1.length&&(this.a16_1=Wa(this.a16_1,w(this.b16_1,2)));var r=this.a16_1,t=this.b16_1;this.b16_1=t+1|0,r[t]=n},v(Kr).n=function(n){return this.a16_1[n]},v(Kr).a4=function(){return Wa(this.a16_1,this.b16_1)};function ey(){for(var n=y0(),r="",t=V(),a=Gn(gl.w14(),_4([10])).j();a.k();){var e=a.l();if(s3(e,"0 FILE ")){var i=r;if(B1(i)>0){var l=r,u=t;n.r2(l,u)}var s=Mi(e,7);r=u1(b4(T2(s)?s:d1())),t=V()}else n8(e)||t.f(e)}var f=r;if(B1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function iy(){return za(function(n){return kl(n)},1,0,0)}function Me(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function Pe(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function Se(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function bl(n,r){var t=Q0(r),a=t??16;return a===16?n:a}function lr(n,r,t,a,e){return a*n+e*r*t}function ur(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function $r(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function Zh(n,r,t,a,e,i,l,u,s,f){var _=lr(e,i,l,u,f),h=ur(i,l,e,u,s,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function Qh(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function ly(n,r,t,a,e,i,l){return function(u,s,f){return Zh(n,r,t,a,e,i,l,u,s,f),G}}function uy(n,r,t,a,e,i,l,u){return function(s,f,_){return Zh(r,t,a,e,i,l,u,n.z14_1+n.c15_1[0]*s+n.c15_1[1]*f+n.c15_1[2]*_,n.a15_1+n.c15_1[3]*s+n.c15_1[4]*f+n.c15_1[5]*_,n.b15_1+n.c15_1[6]*s+n.c15_1[7]*f+n.c15_1[8]*_),G}}function pa(){yl=this;var n=this;n.q15_1=ji(ey),this.r15_1=y0(),this.s15_1=.8,this.t15_1=.6,this.u15_1=.8,this.v15_1=.6,this.w15_1=16777215,this.x15_1=14722342}v(pa).e16=function(n,r,t,a,e,i){var l=a?-1:1,u=.8,s=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)Qh(e,ly(f,_,h,c,u,l,s));else{var d=n.j();n:for(;d.k();){var g=d.l(),k=pl(this,g.x14_1),p;if(k==null)continue n;p=k;var m=p;Qh(m.p15_1,uy(g,f,_,h,c,u,l,s))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var b=12,y=r-b*2,B=_._v-f._v,E=y/Math.max(B,1),C=t-b*2,I=c._v-h._v,A=C/Math.max(I,1),q=Math.min(E,A),x=(r-(_._v-f._v)*q)/2-f._v*q,M=(t-(c._v-h._v)*q)/2-h._v*q,P=w(r,t),L=0,D=new Float64Array(P);L<P;)D[L]=17976931348623157e292,L=L+1|0;for(var R=D,F=0,N=new Int32Array(P);F<P;)N[F]=16777215,F=F+1|0;for(var W=N,z=0,K=new Int32Array(P);z<P;)K[z]=-1,z=z+1|0;for(var X=K,U=new Float64Array(3),$=new Float64Array(3),H=new Float64Array(3),Q=new Float64Array(3),Y=new Float64Array(3),Z=new Float64Array(3),r1=V(),n1=0,t1=n.j();t1.k();){var T=t1.l(),a1=n1;n1=a1+1|0;var i1=G0(a1);n:{var l1=pl(w2(),T.x14_1),h1;if(l1==null)break n;h1=l1;for(var f1=h1,p1=T.d15_1===0||T.d15_1===2,b1=f1.k15_1,_1=0,m1=0;_1<b1.length;){var v1=0;if(v1<3)do{var o1=v1;v1=v1+1|0;var c1=b1[_1+w(o1,3)|0],z1=b1[(_1+w(o1,3)|0)+1|0],w1=b1[(_1+w(o1,3)|0)+2|0];Q[o1]=T.z14_1+T.c15_1[0]*c1+T.c15_1[1]*z1+T.c15_1[2]*w1,Y[o1]=T.a15_1+T.c15_1[3]*c1+T.c15_1[4]*z1+T.c15_1[5]*w1,Z[o1]=T.b15_1+T.c15_1[6]*c1+T.c15_1[7]*z1+T.c15_1[8]*w1,U[o1]=lr(u,l,s,Q[o1],Z[o1])*q+x,$[o1]=ur(l,s,u,Q[o1],Y[o1],Z[o1])*q+M,H[o1]=$r(s,l,u,Q[o1],Y[o1],Z[o1])}while(v1<3);var T1=f1.l15_1[m1],N1=Yb(w2(),T1,T.y14_1),I1=Qb(w2(),Q,Y,Z,u,s,l);ry(w2(),U,$,H,r,t,R,W,X,Vb(w2(),N1,I1,p1),i1),_1=_1+9|0,m1=m1+1|0}var C1=ny(w2(),T.y14_1,p1),k1=f1.m15_1;for(_1=0;_1<k1.length;){w2();var g1=k1[_1],Z1=k1[_1+1|0],M1=k1[_1+2|0],D1=T.z14_1+T.c15_1[0]*g1+T.c15_1[1]*Z1+T.c15_1[2]*M1,s0=T.a15_1+T.c15_1[3]*g1+T.c15_1[4]*Z1+T.c15_1[5]*M1,r0=T.b15_1+T.c15_1[6]*g1+T.c15_1[7]*Z1+T.c15_1[8]*M1,K1=lr(u,l,s,D1,r0)*q+x,i0=ur(l,s,u,D1,s0,r0)*q+M,$1=$r(s,l,u,D1,s0,r0),a0=new j2(K1,i0,$1),Q1=a0.qb(),e0=a0.rb(),V1=a0.tf();w2();var w0=k1[_1+3|0],c0=k1[_1+4|0],g0=k1[_1+5|0],E0=T.z14_1+T.c15_1[0]*w0+T.c15_1[1]*c0+T.c15_1[2]*g0,l0=T.a15_1+T.c15_1[3]*w0+T.c15_1[4]*c0+T.c15_1[5]*g0,S0=T.b15_1+T.c15_1[6]*w0+T.c15_1[7]*c0+T.c15_1[8]*g0,k0=lr(u,l,s,E0,S0)*q+x,v0=ur(l,s,u,E0,l0,S0)*q+M,f0=$r(s,l,u,E0,l0,S0),b0=new j2(k0,v0,f0),p0=b0.qb(),g2=b0.rb(),Y0=b0.tf();Yh(w2(),Q1,e0,V1,p0,g2,Y0,r,t,R,W,C1),_1=_1+6|0}var d0=f1.o15_1;for(_1=0;_1<d0.length;){w2();var R0=d0[_1],A0=d0[_1+1|0],z0=d0[_1+2|0],U0=T.z14_1+T.c15_1[0]*R0+T.c15_1[1]*A0+T.c15_1[2]*z0,N0=T.a15_1+T.c15_1[3]*R0+T.c15_1[4]*A0+T.c15_1[5]*z0,P0=T.b15_1+T.c15_1[6]*R0+T.c15_1[7]*A0+T.c15_1[8]*z0,C2=lr(u,l,s,U0,P0)*q+x,I2=ur(l,s,u,U0,N0,P0)*q+M,S2=$r(s,l,u,U0,N0,P0),C0=new j2(C2,I2,S2);w2();var V0=d0[_1+3|0],D0=d0[_1+4|0],v2=d0[_1+5|0],T0=T.z14_1+T.c15_1[0]*V0+T.c15_1[1]*D0+T.c15_1[2]*v2,k2=T.a15_1+T.c15_1[3]*V0+T.c15_1[4]*D0+T.c15_1[5]*v2,O2=T.b15_1+T.c15_1[6]*V0+T.c15_1[7]*D0+T.c15_1[8]*v2,e2=lr(u,l,s,T0,O2)*q+x,H0=ur(l,s,u,T0,k2,O2)*q+M,p2=$r(s,l,u,T0,k2,O2),K0=new j2(e2,H0,p2);w2();var u4=d0[_1+6|0],B4=d0[_1+7|0],t4=d0[_1+8|0],f2=T.z14_1+T.c15_1[0]*u4+T.c15_1[1]*B4+T.c15_1[2]*t4,G2=T.a15_1+T.c15_1[3]*u4+T.c15_1[4]*B4+T.c15_1[5]*t4,N2=T.b15_1+T.c15_1[6]*u4+T.c15_1[7]*B4+T.c15_1[8]*t4,s4=lr(u,l,s,f2,N2)*q+x,F4=ur(l,s,u,f2,G2,N2)*q+M,C4=$r(s,l,u,f2,G2,N2),I4=new j2(s4,F4,C4);w2();var O4=d0[_1+9|0],a4=d0[_1+10|0],W2=d0[_1+11|0],v4=T.z14_1+T.c15_1[0]*O4+T.c15_1[1]*a4+T.c15_1[2]*W2,o2=T.a15_1+T.c15_1[3]*O4+T.c15_1[4]*a4+T.c15_1[5]*W2,f4=T.b15_1+T.c15_1[6]*O4+T.c15_1[7]*a4+T.c15_1[8]*W2,Jn=lr(u,l,s,v4,f4)*q+x,kr=ur(l,s,u,v4,o2,f4)*q+M,pr=$r(s,l,u,v4,o2,f4),x3=new j2(Jn,kr,pr),Yn=(K0.qf_1-C0.qf_1)*(I4.rf_1-C0.rf_1)-(K0.rf_1-C0.rf_1)*(I4.qf_1-C0.qf_1),mr=(K0.qf_1-C0.qf_1)*(x3.rf_1-C0.rf_1)-(K0.rf_1-C0.rf_1)*(x3.qf_1-C0.qf_1);Yn*mr>0&&Yh(w2(),C0.qf_1,C0.rf_1,C0.sf_1,K0.qf_1,K0.rf_1,K0.sf_1,r,t,R,W,C1),_1=_1+12|0}if(i&&T.d15_1===1&&T.e15_1>0){var Pn=f1.p15_1,fn=(Pn[0]+Pn[3])/2,on=Pn[1],N4=(Pn[2]+Pn[5])/2;w2();var D4=T.z14_1+T.c15_1[0]*fn+T.c15_1[1]*on+T.c15_1[2]*N4,V4=T.a15_1+T.c15_1[3]*fn+T.c15_1[4]*on+T.c15_1[5]*N4,_n=T.b15_1+T.c15_1[6]*fn+T.c15_1[7]*on+T.c15_1[8]*N4,br=lr(u,l,s,D4,_n)*q+x,e6=ur(l,s,u,D4,V4,_n)*q+M,hn=$r(s,l,u,D4,V4,_n),yr=new j2(br,e6,hn),cn=yr.qb(),Zn=yr.rb();cn>6&&Zn>6&&cn<(r-6|0)&&Zn<(t-6|0)&&r1.f(new Hh(cn/r,Zn/t,T.e15_1))}}}var pt=Er(P),i6=0;if(i6<t)do{var xa=i6;i6=i6+1|0;var Ma=0;if(Ma<r)n:do{var o7=Ma;Ma=Ma+1|0;var mt=w(xa,r)+o7|0,bt=X[mt];if(bt<0||n.n(bt).d15_1!==1)continue n;var Pa=!1;(o7===0||X[mt-1|0]!==bt||o7===(r-1|0)||X[mt+1|0]!==bt||xa===0||X[mt-r|0]!==bt||xa===(t-1|0)||X[mt+r|0]!==bt)&&(Pa=!0),Pa&&(pt[mt]=!0)}while(Ma<r)}while(i6<t);var Sa=0;if(Sa<P)do{var Qn=Sa;if(Sa=Sa+1|0,pt[Qn]){W[Qn]=14722342;var ad=Qn%r|0;(ad+1|0)<r&&X[Qn+1|0]!==X[Qn]&&(W[Qn+1|0]=14722342),(Qn+r|0)<P&&X[Qn+r|0]!==X[Qn]&&(W[Qn+r|0]=14722342)}}while(Sa<P);return new Kh(ty(this,W,r,t),r1)},v(pa).f16=function(n,r,t,a,e,i,l){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,l===o?this.e16(n,r,t,a,e,i):l.e16.call(this,n,r,t,a,e,i)},v(pa).g16=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=pl(this,a.x14_1),i;if(e==null)continue n;i=e;var l=i,u=0;if(u<8)do{var s=u;u=u+1|0;var f=(s&1)===0?l.p15_1[0]:l.p15_1[3],_=(s&2)===0?l.p15_1[1]:l.p15_1[4],h=(s&4)===0?l.p15_1[2]:l.p15_1[5],c=a.z14_1+a.c15_1[0]*f+a.c15_1[1]*_+a.c15_1[2]*h,d=a.a15_1+a.c15_1[3]*f+a.c15_1[4]*_+a.c15_1[5]*h,g=a.b15_1+a.c15_1[6]*f+a.c15_1[7]*_+a.c15_1[8]*h;c<r[0]&&(r[0]=c),d<r[1]&&(r[1]=d),g<r[2]&&(r[2]=g),c>r[3]&&(r[3]=c),d>r[4]&&(r[4]=d),g>r[5]&&(r[5]=g)}while(u<8)}return r},v(pa).h16=function(n,r,t){for(var a=this.g16(n),e=t?-1:1,i=.8,l=.6,u=a[0],s=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var d=_[h];h=h+1|0;for(var g=new Float64Array([a[2],a[5]]),k=0,p=g.length;k<p;){var m=g[k];k=k+1|0;var b=-(-d*l+m*e*i)*.6;b>f&&(f=b,u=d,s=m)}}var y=r*20,B=u===a[0]?a[0]:a[3]-y,E=s===a[2]?a[2]:a[5]-y;return new Float64Array([B,a[1],E,B+y,a[4],E+y])};var yl;function w2(){return yl==null&&new pa,yl}function J8(){jl=this;var n=this;n.i16_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.j16_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.k16_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.l16_1=[this.i16_1,this.j16_1,e,i]}v(J8).m16=function(n,r,t,a,e,i){var l=J().zk_1.t1(n.wo_1),u;l==null?u=null:u=l.oh_1<<16|l.ph_1<<8|l.qh_1;var s=u,f=s??1780276,_=t0.s16(n.vo_1);if(n.dp_1>=0)return new $8(_,f,w((w(2,n.xo_1)+1|0)-r|0,10),n.bp_1,w(t-(w(2,n.yo_1)+1|0)|0,10),this.l16_1[n.dp_1],a,e);var h=i?0:w(t-(w(2,n.yo_1)+n.ap_1|0)|0,10);return new $8(_,f,w((w(2,n.xo_1)+n.zo_1|0)-r|0,10),n.bp_1,h,n.fp_1?this.k16_1:n.ep_1||n.ap_1>n.zo_1?this.j16_1:this.i16_1,a,e)},v(J8).t16=function(n,r,t,a){var e=n.length>4?n[4]:86,i=J().zk_1.t1(e),l;i==null?l=null:l=i.oh_1<<16|i.ph_1<<8|i.qh_1;var u=l,s=u??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var d=n[0];d<(n[0]+n[2]|0);)h.f(new $8(_,s,w(w(2,d+(f/2|0)|0)-r|0,10),8,w(t-w(2,c+(f/2|0)|0)|0,10),this.i16_1,a)),d=d+f|0;c=c+f|0}return h};var jl;function sr(){return jl==null&&new J8,jl}function W0(n,r){var t=L0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+En(i.toString(),2,48)}function Re(n,r,t){n.v16_1.s6(El(n,r,16)).t6(32).s6(El(n,r,8)).t6(32).s6(El(n,r,0)).t6(32).s6(t).t6(10)}function El(n,r,t){return W0(n,(r>>t&255)/255)}function Y8(n,r,t,a,e,i,l){n.v16_1.s6(W0(n,r)).t6(32).s6(W0(n,t)).t6(32).s6(W0(n,a)).t6(32).s6(W0(n,e)).t6(32).s6(W0(n,i)).t6(32).s6(W0(n,l)).s6(" c ")}function Mn(n){this.u16_1=n,this.v16_1=Rr(16384),this.w16_1=V()}v(Mn).x16=function(n,r,t,a,e){var i=this.w16_1,l;n:{for(var u=0,s=i.j();s.k();){var f=s.l();if(f===n){l=u;break n}u=u+1|0}l=-1}var _=l;_<0&&(this.w16_1.f(n),_=this.w16_1.o()-1|0),this.y16("P"+(_+1|0),r,t,a,e)},v(Mn).z16=function(n,r,t,a,e){Re(this,e,"rg"),this.v16_1.s6(W0(this,n)).t6(32).s6(W0(this,this.u16_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re f
`)},v(Mn).a17=function(n,r,t,a,e,i){Re(this,e,"RG"),this.v16_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.u16_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re S
`)},v(Mn).b17=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.a17(n,r,t,a,e,i),u=G):u=l.a17.call(this,n,r,t,a,e,i),u},v(Mn).c17=function(n,r,t,a,e,i){Re(this,e,"RG"),this.v16_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.u16_1-r)).s6(" m ").s6(W0(this,t)).t6(32).s6(W0(this,this.u16_1-a)).s6(` l S
`)},v(Mn).d17=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.c17(n,r,t,a,e,i),u=G):u=l.c17.call(this,n,r,t,a,e,i),u},v(Mn).e17=function(n,r,t,a){var e=t*.5523,i=this.u16_1-r;Re(this,a,"rg"),this.v16_1.s6(W0(this,n+t)).t6(32).s6(W0(this,i)).s6(" m "),Y8(this,n+t,i+e,n+e,i+t,n,i+t),Y8(this,n-e,i+t,n-t,i+e,n-t,i),Y8(this,n-t,i-e,n-e,i-t,n,i-t),Y8(this,n+e,i-t,n+t,i-e,n+t,i),this.v16_1.s6(`h f
`)},v(Mn).f17=function(n,r,t,a,e,i,l,u){var s=t;if(u>0&&Jr().h17(s,a,i)>u){n:for(;;){var f,_=s;if(B1(_)>0?f=Jr().h17(s+"...",a,i)>u:f=!1,!f)break n;s=Gd(s,1)}var h=s;s=u1(Bp(T2(h)?h:d1()))+"..."}var c=l?n-Jr().h17(s,a,i)/2:n;Re(this,e,"rg"),this.v16_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(W0(this,a)).s6(" Tf ").s6(W0(this,c)).t6(32).s6(W0(this,this.u16_1-r)).s6(" Td <").s6(Jr().i17(s)).s6(`> Tj ET
`)},v(Mn).j17=function(n,r,t,a,e,i,l,u,s){e=e===o?1119e3:e,i=i===o?!1:i,l=l===o?!1:l,u=u===o?0:u;var f;return s===o?(this.f17(n,r,t,a,e,i,l,u),f=G):f=s.f17.call(this,n,r,t,a,e,i,l,u),f},v(Mn).y16=function(n,r,t,a,e){this.v16_1.s6("q ").s6(W0(this,a)).s6(" 0 0 ").s6(W0(this,e)).t6(32).s6(W0(this,r)).t6(32).s6(W0(this,this.u16_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function Z8(){Bl=this;var n=this;n.g17_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}v(Z8).h17=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var l=A1(n,e);e=e+1|0;var u=a,s=this.g17_1,f=D2(l)-32|0,_;0<=f&&f<=(s.length-1|0)?_=s[f]:_=600,a=u+_|0}return a/1e3*r*(t?1.07:1)},v(Z8).i17=function(n){for(var r=w(n.length,2),t=Rr(r),a=0,e=n.length;a<e;){var i=A1(n,a);a=a+1|0;var l,u,s=D2(i);if(32<=s&&s<=126)u=!0;else{var f=D2(i);u=160<=f?f<=255:!1}u?l=D2(i):i===8211?l=150:i===8212?l=151:i===8226?l=149:l=63;var _=l;t.s6(En(g6(_,16),2,48))}return t.toString()};var Bl;function Jr(){return Bl==null&&new Z8,Bl}function Z6(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function Q8(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function Te(n,r){var t=L0(r*100);return"$"+(t/100|0)+"."+En((t%100|0).toString(),2,48)}function V8(n){this.k17_1=n,this.l17_1=V()}v(V8).m17=function(){var n=new Mn(792);return this.l17_1.f(n),n};function sy(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function ma(){this.n17_1=y0()}v(ma).o17=function(n,r){var t=this.n17_1,a=j(n,r),e=t.t1(a),i;if(e==null){var l=new O0(n,r,0,0,n.mj_1,n.nj_1,0,0),u=w2().f16(n4(sr().m16(l,n.mj_1,n.nj_1,3,0,!1)),180,130).i15_1;t.r2(a,u),i=u}else i=e;return i};function Cl(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return h0();var e=a,i=t3(z4(0,t),e),l=V(),u=i.v_1,s=i.w_1,f=i.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=_,c=t3(z4(0,r),e),d=y1(S1(c,10)),g=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&g<=k||p<0&&k<=g)do{var m=g;g=g+p|0;var b=m,y=new Int32Array([b,h,e,e,86]);d.f(y)}while(m!==k);var B=d;en(l,B)}while(_!==s);return l}function Il(n,r,t,a,e,i){i=i===o?7.5:i,r.e17(t,a,i+1.2,16777215),r.e17(t,a,i,1976635),r.j17(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function Vh(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){_=_===o?null:_,c=c===o?!1:c,d=d===o?new ma:d,g=g===o?null:g;for(var k=V(),p=t.j();p.k();){var m=p.l();m.cp_1===a&&k.f(m)}for(var b=k,y=y1(S1(b,10)),B=b.j();B.k();){var E=B.l(),C=E.bp_1;y.f(C)}var I=Vn(y),A=a===4?n3(I):Ed(I),q;if(e)q=n4(b);else{for(var x=y1(S1(A,10)),M=A.j();M.k();){for(var P=M.l(),L=V(),D=b.j();D.k();){var R=D.l();R.bp_1===P&&L.f(R)}x.f(L)}q=x}for(var F=q,N=V(),W=t.j();W.k();){var z=W.l();z.cp_1<a&&N.f(z)}var K=k7(N),X=_??0,U;if(c){var $;n:{var H;if(O(t,P1)?H=t.m():H=!1,H){$=!1;break n}for(var Q=t.j();Q.k();){var Y=Q.l();if(Y.cp_1===1&&Y.bp_1===0){$=!0;break n}}$=!1}U=$}else U=!1;var Z=U,r1=u.m()&&Z?Cl(n,i,l):u,n1;if(Z&&a===1&&_!=null?n1=!r1.m():n1=!1,n1){var t1=r.m17();t1.j17(40,52,"Step "+X+": Lay the baseplates on the back ring",17,o,!0,o,532),t1.j17(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var T=y1(S1(K,10)),a1=K.j();a1.k();){var i1=a1.l(),l1=sr().m16(i1,i,l,0,0,!1);T.f(l1)}for(var h1=T,f1=V(),p1=r1.j();p1.k();){var b1=p1.l(),_1=sr().t16(b1,i,l,1);en(f1,_1)}for(var m1=Y2(h1,f1),v1=x0(),o1=r1.j();o1.k();){var c1=o1.l(),z1=c1[2]===48?"48 x 48 baseplate":c1[2]===32?"32 x 32 baseplate":"16 x 16 plate",w1=v1.t1(z1),T1=(w1??0)+1|0;v1.r2(z1,T1)}var N1=v1.w1();t1.j17(40,96,n2(N1,"   ",o,o,o,o,py),11,o,!0),nc(n,t1,m1,112,!1,null),t1.j17(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),X=X+1|0}for(var I1=0,C1=F.j();C1.k();){var k1=C1.l(),g1=I1;I1=g1+1|0;var Z1=G0(g1),M1=r.m17(),D1=s;if(_!=null&&(D1=b6(s,"Step "+_,"Step "+X)),F.o()>1){var s0=D1;D1=s0+(a===2?" (course "+(Z1+1|0)+" of "+F.o()+")":a===3?"":" (part "+(Z1+1|0)+" of "+F.o()+")")}M1.j17(40,52,D1,17,o,!0,o,532);var r0=f;F.o()>1&&Z1>0&&a===2&&(r0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),M1.j17(40,70,r0,9.5,4937059,o,o,532);var K1=ql(y4(),k1);if(e){var i0=14*((K1.o()+1|0)/2|0)+40,$1=ac(y4(),M1,t,k1,K,i,l,u,40,96,532,696-i0-60,h),a0=$1+24;M1.j17(40,a0,"Parts for this step",10.5,o,!0),a0=a0+16;for(var Q1=0,e0=K1.j();e0.k();){var V1=e0.l(),w0=Q1;Q1=w0+1|0;var c0=G0(w0),g0=40+(c0%2|0)*(532/2),E0=a0+w(c0/2|0,14),l0=h.t1(j(V1.p17_1,V1.q17_1.eh_1));M1.j17(g0,E0,""+(l0??0),9.5,o,!0),M1.z16(g0+20,E0-9,15,11,Z6(y4(),V1.q17_1)),M1.b17(g0+20,E0-9,15,11,13751771),M1.j17(g0+40,E0,"x"+V1.r17_1+"  "+V1.p17_1.jj_1+" "+V1.p17_1.kj_1+", "+a2().xr(V1.q17_1),8.5,o,o,o,532/2-46)}M1.j17(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059),ic(y4(),M1,g,a)}else{var S0=6,k0=532/S0,v0=((K1.o()+S0|0)-1|0)/S0|0,f0=84,b0=v0*70+8;M1.z16(40,f0,532,b0,15987958);for(var p0=0,g2=K1.j();g2.k();){var Y0=g2.l(),d0=p0;p0=d0+1|0;var R0=G0(d0),A0=40+(R0%S0|0)*k0,z0=f0+6+(R0/S0|0)*70;M1.x16(d.o17(Y0.p17_1,Y0.q17_1.eh_1),A0+(k0-66)/2,z0,66,48);var U0=y4(),N0=A0+12,P0=z0+9,C2=h.t1(j(Y0.p17_1,Y0.q17_1.eh_1));Il(U0,M1,N0,P0,C2??0),M1.j17(A0+k0/2,z0+62,""+Y0.r17_1+"x",11,o,!0,!0)}var I2;if(a===4)I2=!0;else{var S2;!c&&a<=1?S2=!u.m():S2=!1,I2=S2}var C0=I2,V0=Z?a>=1:!0,D0;if(V0){for(var v2=V(),T0=r1.j();T0.k();){var k2=T0.l(),O2=sr().t16(k2,i,l,2);en(v2,O2)}D0=v2}else D0=h0();for(var e2=D0,H0=y1(S1(K,10)),p2=K.j();p2.k();){var K0=p2.l(),u4=sr().m16(K0,i,l,0,0,!1);H0.f(u4)}for(var B4=Y2(e2,H0),t4=y1(S1(k1,10)),f2=k1.j();f2.k();){var G2=f2.l(),N2=sr(),s4=h.t1(j(G2.vo_1,G2.wo_1)),F4=N2.m16(G2,i,l,1,s4??0,!1);t4.f(F4)}for(var C4=Y2(B4,t4),I4=y4(),O4=f0+b0+10,a4=y1(S1(k1,10)),W2=k1.j();W2.k();){var v4=W2.l(),o2=sr().m16(v4,i,l,1,0,!1);a4.f(o2)}nc(I4,M1,C4,O4,C0,a4),M1.j17(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059),ic(y4(),M1,g,a)}en(K,k1),X=X+1|0}return X}function nc(n,r,t,a,e,i){var l=736-a,u=l*.52,s=l-u-8,f=532,_=w2().f16(t,X1(f*2.4),X1(u*2.4),e);r.x16(_.i15_1,40,a,f,u);var h;if(i==null)h=null;else{var c=w2().g16(i),d;c[3]-c[0]<=400&&c[5]-c[2]<=400?d=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):d=null,h=d}var g=h,k;if(g==null){var p=w2().h16(t,8,e),m,b;if(i==null||i.m())b=!0;else{var y;n:{var B;if(O(i,P1)?B=i.m():B=!1,B){y=!1;break n}for(var E=i.j();E.k();){var C=E.l();if(C.z14_1>=p[0]&&C.z14_1<=p[3]&&C.b15_1>=p[2]&&C.b15_1<=p[5]){y=!0;break n}}y=!1}b=y}if(b)m=p;else{var I=w2().g16(dn(i,1));m=new Float64Array([I[0]-60,I[1],I[2]-60,I[3]+60,I[4],I[5]+60])}k=m}else k=g;var A=k,q=a+u+8,x=w2().e16(t,X1(f*2),X1(s*2),e,A,!0);r.b17(40,q,f,s,13751771),r.x16(x.i15_1,40,q,f,s);for(var M=x.j15_1.j();M.k();){var P=M.l();Il(n,r,40+P.f15_1*f,q+P.g15_1*s,P.h15_1,6.5)}}function rc(n,r,t){this.p17_1=n,this.q17_1=r,this.r17_1=t}function ql(n,r){for(var t=x0(),a=r.j();a.k();){var e=a.l(),i=j(e.vo_1,e.wo_1),l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}for(var s=t.w1(),f=y1(S1(s,10)),_=s.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=J().zk_1.t1(c.ac_1),k=new rc(c.zb_1,g??J().al_1,d);f.f(k)}var p=my,m=new Q6(p);return I0(f,m)}function tc(n,r){for(var t=ql(n,r),a=y1(S1(t,10)),e=0,i=t.j();i.k();){var l=i.l(),u=e;e=u+1|0;var s=G0(u),f=j(j(l.p17_1,l.q17_1.eh_1),s+1|0);a.f(f)}return Lv(a)}function vy(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function ac(n,r,t,a,e,i,l,u,s,f,_,h,c){for(var d=0,g=0,k=i-1|0,p=l-1|0,m=t.j();m.k();)for(var b=m.l(),y=x1().h11(b).j();y.k();){var B=y.l(),E=B.qb(),C=B.rb(),I=d;d=Math.min(I,E);var A=g;g=Math.min(A,C);var q=k;k=Math.max(q,E);var x=p;p=Math.max(x,C)}var M=(k-d|0)+1|0,P=(p-g|0)+1|0,L=_/M,D=h/P,R=Math.min(L,D),F=s+(_-R*M)/2-d*R,N=f-g*R;r.z16(F,N,i*R,l*R,15987958);for(var W=u.j();W.k();){var z=W.l();r.a17(F+z[0]*R,N+z[1]*R,z[2]*R,z[3]*R,10265519,.6)}r.a17(F,N,i*R,l*R,4937059,.6);var K=e.j();n:for(;K.k();){var X=K.l(),U=J().zk_1.t1(X.wo_1),$;if(U==null)continue n;$=U;for(var H=$,Q=x1().h11(X).j();Q.k();){var Y=Q.l(),Z=Y.qb(),r1=Y.rb();r.z16(F+Z*R,N+r1*R,R+.2,R+.2,vy(n,H))}}var n1=R*.75,t1=Math.min(10,n1),T=a.j();n:for(;T.k();){var a1=T.l(),i1=J().zk_1.t1(a1.wo_1),l1;if(i1==null)continue n;l1=i1;for(var h1=l1,f1=x1().h11(a1),p1=f1.j();p1.k();){var b1=p1.l(),_1=b1.qb(),m1=b1.rb();r.z16(F+_1*R,N+m1*R,R+.2,R+.2,Z6(n,h1))}if(a1.dp_1<0){if(r.a17(F+a1.xo_1*R,N+a1.yo_1*R,a1.zo_1*R,a1.ap_1*R,1119e3,.8),t1>=3){var v1=F+(a1.xo_1+a1.zo_1/2)*R,o1=N+(a1.yo_1+a1.ap_1/2)*R+t1*.36,c1=c.t1(j(a1.vo_1,a1.wo_1));r.j17(v1,o1,""+(c1??0),t1,Q8(n,h1),!0,!0)}}else{for(var z1=f1.j();z1.k();){var w1=z1.l(),T1=w1.qb(),N1=w1.rb();r.a17(F+T1*R,N+N1*R,R,R,1119e3,.8)}if(t1>=3){var I1=F+(a1.xo_1+.5)*R,C1=N+(a1.yo_1+.5)*R+t1*.36,k1=c.t1(j(a1.vo_1,a1.wo_1));r.j17(I1,C1,""+(k1??0),t1,Q8(n,h1),!0,!0)}}}return N+(p+1|0)*R}function fy(n,r,t){for(var a=0,e=r.l17_1.j();e.k();){var i=e.l(),l=a;a=l+1|0;var u=G0(l);u>0&&(i.d17(40,758,572,758,13751771),i.j17(40,770,t,8,4937059,o,o,360),i.j17(512,770,"Page "+(u+1|0)+" of "+r.l17_1.o(),8,4937059))}}function oy(n,r,t,a,e){for(var i=V(),l="",u=Gn(r,_4([32])).j();u.k();){var s=u.l(),f,_=l;B1(_)===0?f=s:f=l+" "+s;var h=f,c,d=l;B1(d)>0?c=Jr().h17(h,t,a)>e:c=!1,c?(i.f(l),l=s):l=h}var g=l;return B1(g)>0&&i.f(l),i}function ec(n,r,t,a){if(t==null&&a==null)return G;var e={_v:r.m17()};e._v.j17(40,52,"Make it yours",18,o,!0),e._v.j17(40,70,"Short of a part, or fond of other colors? Here is what you can change, and what to keep as it is.",9,4937059);var i={_v:104};if(t!=null){if(sc(e,i,r,"Part sizes"),t.nz_1.m()&&t.oz_1.m())n7(e,i,r,"Every part in this build is a single stud or a special part, so there is nothing to swap for size.");else{if(n7(e,i,r,(t.nz_1.m()?"":"A part under Can swap may be replaced by smaller parts that cover the same studs, in the same color. ")+"A part under Keep whole reaches across a joint and ties two parts together, so use the exact size."),!t.nz_1.m()){vc(i,e,r,"Can swap");for(var l=t.nz_1.j();l.k();){var u=l.l();ba(i,e,r,14),e._v.j17(40,i._v,"x"+u.hz_1,9.5,o,!0),e._v.j17(84,i._v,u.ez(),9.5,o,o,o,150);var s=e._v,f=240,_=i._v;s.j17(f,_,n2(u.iz_1,", or ",o,o,o,o,yy),9.5,o,o,o,332),i._v=i._v+14}}if(!t.oz_1.m()){vc(i,e,r,"Keep whole");for(var h=t.oz_1.j();h.k();){var c=h.l();ba(i,e,r,14),e._v.j17(40,i._v,"x"+c.kz_1,9.5,o,!0),e._v.j17(84,i._v,c.jz_1,9.5,o,o,o,150),e._v.j17(240,i._v,c.lz_1,9.5,4937059,o,o,332),i._v=i._v+14}}i._v=i._v+6;var d=jy,g=d(t.uz())+" can be swapped, "+d(t.vz())+" must stay whole.";t.pz_1>0&&(g=g+(" "+d(t.pz_1)+" more could be split, but no smaller part is made in that color."));var k=g,p,m;if(t.tz_1?m=!t.rz_1.m():m=!1,m)p=" In the steps, a bar under a brick marks one you can swap.";else{var b;t.tz_1?b=!1:b=!t.qz_1.m(),b?p=" In the steps, a bold outline marks a part to keep whole.":p=""}g=k+p,n7(e,i,r,g,4937059)}i._v=i._v+14}if(a!=null){sc(e,i,r,"Colors");for(var y=a.j();y.k();){var B=y.l();ba(i,e,r,13),e._v.j17(40,i._v,"\u2022",9.5),n7(e,i,r,B,o,11),i._v=i._v+5}}}function ic(n,r,t,a){var e=t==null?null:t.sz_1,i=e==null?null:e.t1(a),l;if(i==null)return G;l=i;var u=l,s=u.qb(),f=u.rb(),_;if(s>0&&f>0)_="Some lengths matter: see Make it yours.";else if(s>0)_="No long tile? Shorter ones work here.";else if(f>0)_="Use the full length here.";else return G;var h=_;r.j17(572-Jr().h17(h,8,!0),748,h,8,4937059,!0)}function _y(n,r,t,a){r.z16(0,0,612,96,1976635),r.j17(40,46,t,24,16777215,!0,o,532),r.j17(40,72,"Building instructions",12,13358561);var e=hy(n,a),i=532,l=470,u=l*e,s=Math.min(i,u),f=s/e,_=(612-s)/2;r.y16("Im1",_,120,s,f),r.b17(_,120,s,f,13751771);for(var h=120+f+34,c=By,d=Tk([j("Size",""+a.mi_1+" x "+a.ni_1+" studs ("+c(a.mi_1)+" x "+c(a.ni_1)+" cm)"),n.z17_1()?j("Build level",i4.ry(a).zx_1):null,j("Pieces",""+a.vi_1.rk_1),j("Lots",""+a.vi_1.sk_1),j("Style",a.li_1.xj_1.fs_1),j("Backing",a.li_1.yj_1.zn_1),j("Estimated cost",Te(n,a.vi_1.kk_1)+" Pick a Brick, "+Te(n,a.vi_1.lk_1)+" BrickLink")]),g=0,k=d.j();k.k();){var p=k.l(),m=g;g=m+1|0;var b=G0(m),y=p.qb(),B=p.rb(),E=h+w(b,17);r.j17(40,E,y,10,4937059),r.j17(132,E,B,10,o,!0,o,440)}r.j17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function hy(n,r){var t=Sl.a18(r);return t.zb_1/t.ac_1}function cy(n,r,t){for(var a=Cy,e=Iy,i=I0(t.ui_1,v3([a,e,qy(t)])),l=36,u=0,s=mu(i,l).j();s.k();){var f=s.l(),_=u;u=_+1|0;var h=G0(_),c=r.m17();c.j17(40,52,h===0?"Parts list":"Parts list (continued)",18,o,!0),c.j17(40,70,""+t.vi_1.rk_1+" pieces in "+t.vi_1.sk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var d=new Float64Array([40,70,102,144,302,440,472,506]),g=J1(["","No.","Qty","Part","Color","BL","LD","Est."]),k=92,p=0,m=g.j();m.k();){var b=m.l(),y=p;p=y+1|0;var B=G0(y);c.j17(d[B],k,b,8.5,4937059,!0)}c.d17(40,k+5,572,k+5,13751771),k=k+19;for(var E=f.j();E.k();){var C=E.l();c.z16(40,k-10,18,13,Z6(y4(),C.qg_1)),c.b17(40,k-10,18,13,13751771),c.j17(d[1],k,C.pg_1.rj_1?"-":C.yg_1.toString(),9,o,!0),c.j17(d[2],k,"x"+C.rg_1,9),c.j17(d[3],k,j0().lp(C.pg_1,t.li_1)+" "+j0().kp(C.pg_1,t.li_1),9,o,o,o,152),c.j17(d[4],k,a2().xr(C.qg_1),9,o,o,o,132),c.j17(d[5],k,C.qg_1.eh_1.toString(),9),c.j17(d[6],k,a2().b18(C.qg_1.eh_1).toString(),9),c.j17(d[7],k,Te(y4(),C.wg_1),9),k=k+17.5}}}function lc(n,r,t,a,e,i,l){this.c18_1=n,this.d18_1=r,this.e18_1=t,this.f18_1=a,this.g18_1=e,this.h18_1=i,this.i18_1=l}function dy(n,r){for(var t=V(),a={_v:V()},e=r.ti_1.j();e.k();){var i=e.l(),l;a._v.m()?l=!1:l=J2(a._v).cq_1!==i.cq_1||i.dq_1,l&&Al(a,t),a._v.f(i),i.dq_1&&Al(a,t)}return Al(a,t),t}function wy(n,r,t){r.j17(40,52,"Section map",18,o,!0),r.j17(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.mi_1,l=e/t.ni_1,u=Math.min(i,l),s=(612-u*t.mi_1)/2,f=92,_=Ay,h=0,c=t.ni_1;if(h<c)do{var d=h;h=h+1|0;for(var g=0;g<t.mi_1;){var k=t.oi_1[w(d,t.mi_1)+g|0],p=t.yi_1,m=(p==null?null:p[w(d,t.mi_1)+g|0])===!0,b=1;n:for(;;){var y;if((g+b|0)<t.mi_1&&t.oi_1[(w(d,t.mi_1)+g|0)+b|0]===k){var B=t.yi_1;y=(B==null?null:B[(w(d,t.mi_1)+g|0)+b|0])===!0===m}else y=!1;if(!y)break n;b=b+1|0}if(!m){var E=J().zk_1.t1(k);E==null||r.z16(s+g*u,f+d*u,b*u+.2,u+.2,_(E))}g=g+b|0}}while(h<c);var C=(t.mi_1+15|0)/16|0,I=(t.ni_1+15|0)/16|0,A=0;if(A<I)do{var q=A;A=A+1|0;var x=0;if(x<C)do{var M=x;x=x+1|0;var P=w(M,16),L=w(q,16),D=t.mi_1-P|0,R=Math.min(16,D),F=t.ni_1-L|0,N=Math.min(16,F);r.a17(s+P*u,f+L*u,R*u,N*u,1119e3,1.2);var W=Math.min(R,N)*u*.34,z=Math.min(22,W),K=s+(P+R/2)*u,X=f+(L+N/2)*u;r.e17(K,X,z*.9,16777215),r.j17(K,X+z*.36,Z2(Bu(65,q))+(M+1|0),z,o,!0,!0)}while(x<C)}while(A<I)}function gy(n,r,t,a,e){e=e===o?null:e,r.j17(40,52,a.c18_1,17,o,!0,o,532),r.j17(40,70,a.d18_1,9.5,4937059,o,o,532);var i=92,l=i/t.mi_1,u=64/t.ni_1,s=Math.min(l,u),f=572-t.mi_1*s;r.z16(f,84,t.mi_1*s,t.ni_1*s,15067115),r.z16(f+a.f18_1*s,84+a.g18_1*s,a.h18_1*s,a.i18_1*s,14034984),r.b17(f,84,t.mi_1*s,t.ni_1*s,4937059),r.j17(40,96,"Columns "+(a.f18_1+1|0)+"-"+(a.f18_1+a.h18_1|0)+", rows "+(a.g18_1+1|0)+"-"+(a.g18_1+a.i18_1|0),9.5,o,!0);for(var _=160,h=a.e18_1,c=V(),d=h.j();d.k();){var g=d.l(),k=g.gq_1;en(c,k)}for(var p=x0(),m=c.j();m.k();){var b=m.l(),y=j(b.pg_1,b.qg_1.eh_1),B=p.t1(y),E;if(B==null){var C=V();p.r2(y,C),E=C}else E=B;var I=E;I.f(b)}var A=p.o(),q=14*((A+1|0)/2|0)+30,x=Math.min(350,q),M=792-_-x-62,P;if(J2(a.e18_1).dq_1)P=h0();else{for(var L=a.e18_1,D=V(),R=L.j();R.k();){var F=R.l(),N=F.eq_1;en(D,N)}P=D}var W=P,z=a.h18_1,K;n:{var X=W.j();if(!X.k()){K=null;break n}for(var U=X.l(),$=(U.ko_1+U.mo_1|0)-a.f18_1|0;X.k();){var H=X.l(),Q=(H.ko_1+H.mo_1|0)-a.f18_1|0;_2($,Q)<0&&($=Q)}K=$}var Y=K,Z=Y??0,r1=Math.max(z,Z),n1=a.i18_1,t1;n:{var T=W.j();if(!T.k()){t1=null;break n}for(var a1=T.l(),i1=(a1.lo_1+a1.no_1|0)-a.g18_1|0;T.k();){var l1=T.l(),h1=(l1.lo_1+l1.no_1|0)-a.g18_1|0;_2(i1,h1)<0&&(i1=h1)}t1=i1}var f1=t1,p1=f1??0,b1=Math.max(n1,p1),_1=512/r1,m1=M/b1,v1=Math.min(_1,m1),o1=(612-v1*r1)/2+8,c1=_;if(J2(a.e18_1).dq_1){r.z16(o1,c1,a.h18_1*v1,a.i18_1*v1,2830394);for(var z1=t.qi_1.j();z1.k();){var w1=z1.l();r.a17(o1+w1.ko_1*v1,c1+w1.lo_1*v1,w1.mo_1*v1,w1.no_1*v1,16777215,1.2)}for(var T1=t.ri_1.j();T1.k();){var N1=T1.l(),I1=o1+N1.ku_1*v1,C1=c1+N1.lu_1*v1,k1=v1*.32,g1=Math.max(2.5,k1);r.e17(I1,C1,g1,16765952)}}else r.z16(o1,c1,a.h18_1*v1,a.i18_1*v1,15987958);var Z1=s6(v1*.46,4,12),M1=W.j();n:for(;M1.k();){var D1=M1.l(),s0=o1+(D1.ko_1-a.f18_1|0)*v1,r0=c1+(D1.lo_1-a.g18_1|0)*v1,K1=D1.mo_1*v1,i0=D1.no_1*v1;if(j0().b12(D1.io_1,t.li_1)){var $1=s0+K1/2,a0=r0+i0/2,Q1=Math.min(K1,i0);r.e17($1,a0,Q1*.47,Z6(n,D1.jo_1))}else r.z16(s0+.4,r0+.4,K1-.8,i0-.8,Z6(n,D1.jo_1));var e0=t.wi_1.t1(D1.jo_1.eh_1),V1;if(e0==null)continue n;V1=e0;var w0=V1,c0=0,g0=D1.no_1;if(c0<g0)do{var E0=c0;c0=c0+1|0;var l0=0,S0=D1.mo_1;if(l0<S0)do{var k0=l0;l0=l0+1|0,r.j17(s0+(k0+.5)*v1,r0+(E0+.5)*v1+Z1*.36,w0.toString(),Z1,Q8(n,D1.jo_1),!0,!0)}while(l0<S0)}while(c0<g0)}var v0=0,f0=a.h18_1;if(v0<=f0)do{var b0=v0;v0=v0+1|0,r.c17(o1+b0*v1,c1,o1+b0*v1,c1+a.i18_1*v1,((a.f18_1+b0|0)%4|0)===0?4937059:13751771,((a.f18_1+b0|0)%4|0)===0?.7:.25)}while(b0!==f0);var p0=0,g2=a.i18_1;if(p0<=g2)do{var Y0=p0;p0=p0+1|0,r.c17(o1,c1+Y0*v1,o1+a.h18_1*v1,c1+Y0*v1,((a.g18_1+Y0|0)%4|0)===0?4937059:13751771,((a.g18_1+Y0|0)%4|0)===0?.7:.25)}while(Y0!==g2);if(e!=null){var d0=!1,R0=W.j();n:for(;R0.k();){var A0=R0.l(),z0=o1+(A0.ko_1-a.f18_1|0)*v1,U0=c1+(A0.lo_1-a.g18_1|0)*v1,N0=A0.mo_1*v1,P0=A0.no_1*v1;if(e.tz_1){if(!e.rz_1.r(A0.ho_1))continue n;var C2=v1*.12,I2=Math.max(1.2,C2);r.z16(z0+N0*.15,U0+P0-I2-.8,N0*.7,I2,Q8(n,A0.jo_1))}else{if(!e.qz_1.r(A0.ho_1))continue n;r.a17(z0+1.2,U0+1.2,N0-2.4,P0-2.4,1119e3,2.2),r.a17(z0+1.2,U0+1.2,N0-2.4,P0-2.4,16777215,.6)}d0=!0}d0&&r.j17(40,112,e.tz_1?"A bar under a brick: you may swap it for shorter bricks. Keep every other brick whole.":"A bold outline: keep this part whole. See Make it yours.",8.5,4937059)}var S2=v1*.6,C0=Math.min(7.5,S2),V0=v1<11?4:1,D0=0,v2=a.h18_1;if(D0<v2)do{var T0=D0;D0=D0+1|0,(T0===0||(((a.f18_1+T0|0)+1|0)%V0|0)===0)&&r.j17(o1+(T0+.5)*v1,c1-4,""+((a.f18_1+T0|0)+1|0),C0,4937059,o,!0)}while(D0<v2);var k2=0,O2=a.i18_1;if(k2<O2)do{var e2=k2;k2=k2+1|0,(e2===0||(((a.g18_1+e2|0)+1|0)%V0|0)===0)&&r.j17(o1-4-Jr().h17(""+((a.g18_1+e2|0)+1|0),C0,!1),c1+(e2+.5)*v1+C0*.36,""+((a.g18_1+e2|0)+1|0),C0,4937059)}while(k2<O2);var H0=c1+b1*v1+24;r.j17(40,H0,"Parts for this section",10.5,o,!0),H0=H0+16;for(var p2=a.e18_1,K0=V(),u4=p2.j();u4.k();){var B4=u4.l(),t4=B4.gq_1;en(K0,t4)}for(var f2=x0(),G2=K0.j();G2.k();){var N2=G2.l(),s4=j(N2.pg_1,N2.qg_1.eh_1),F4=f2.t1(s4),C4;if(F4==null){var I4=V();f2.r2(s4,I4),C4=I4}else C4=F4;var O4=C4;O4.f(N2)}for(var a4=f2.v1(),W2=y1(S1(a4,10)),v4=a4.j();v4.k();){for(var o2=v4.l(),f4=J2(o2),Jn=0,kr=o2.j();kr.k();){var pr=kr.l(),x3=Jn;Jn=x3+pr.rg_1|0}var Yn=Jn,mr=j(f4,Yn);W2.f(mr)}for(var Pn=xy,fn=new V6(Pn),on=I0(W2,fn),N4=w(m0(X1((746-H0)/14),1),2),D4=0,V4=dn(on,N4).j();V4.k();){var _n=V4.l(),br=D4;D4=br+1|0;var e6=G0(br),hn=_n.qb(),yr=_n.rb(),cn=40+(e6%2|0)*(532/2),Zn=H0+w(e6/2|0,14);r.z16(cn,Zn-9,15,11,Z6(y4(),hn.qg_1)),r.b17(cn,Zn-9,15,11,13751771);var pt=hn.pg_1.rj_1?"":"#"+hn.yg_1+" ";r.j17(cn+20,Zn,pt+" x"+yr+"  "+j0().ss(hn.pg_1,t.li_1)+", "+a2().xr(hn.qg_1)+" (BL "+hn.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}on.o()>N4&&r.j17(40,750,"+"+(on.o()-N4|0)+" more lots: see the parts list.",8,4937059)}function uc(n,r,t,a){var e=new K2(262144),i=V();e.lv(`%PDF-1.4
`);var l=37,u=D2(l);e.fv(u);for(var s=new Int32Array([226,227,207,211]),f=0,_=s.length;f<_;){var h=s[f];f=f+1|0,e.fv(h)}var c=10,d=D2(c);e.fv(d);var g=7,k=re(t),p=n2(k," ",o,o,o,o,My(g));vr(i,e,Py(e)),vr(i,e,Sy(e,t,p)),vr(i,e,Ry(e)),vr(i,e,Ty(e)),vr(i,e,Ly(a,e)),vr(i,e,Fy(e,r));for(var m=V(),b=t.j();b.k();)for(var y=b.l(),B=y.w16_1.j();B.k();){var E=B.l(),C;n:{var I;if(O(m,P1)?I=m.m():I=!1,I){C=!0;break n}for(var A=m.j();A.k();){var q=A.l();if(q===E){C=!1;break n}}C=!0}C&&m.f(E)}for(var x=g+w(t.o(),2)|0,M=0,P=t.j();P.k();){var L=P.l(),D=M;M=D+1|0;for(var R=G0(D),F=(g+w(R,2)|0)+1|0,N=L.w16_1,W=y1(S1(N,10)),z=0,K=N.j();K.k();){var X=K.l(),U=z;z=U+1|0;var $=G0(U)+1|0,H;n:{for(var Q=0,Y=m.j();Y.k();){var Z=Y.l();if(Z===X){H=Q;break n}Q=Q+1|0}H=-1}var r1=" /P"+$+" "+(x+H|0)+" 0 R";W.f(r1)}var n1=n2(W,"");vr(i,e,Oy(e,F,n1)),vr(i,e,Ny(L,e))}for(var t1=m.j();t1.k();){var T=t1.l();vr(i,e,Dy(T,e))}var a1=e.ev_1;e.lv(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var i1=i.j();i1.k();){var l1=i1.l();e.lv(En(l1.toString(),10,48)+` 00000 n 
`)}return e.lv(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+a1+`
%%EOF
`),e.mv()}function Q6(n){this.j18_1=n}v(Q6).ha=function(n,r){return this.j18_1(n,r)},v(Q6).compare=function(n,r){return this.ha(n,r)},v(Q6).h2=function(){return this.j18_1},v(Q6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Q6).hashCode=function(){return q1(this.h2())};function V6(n){this.k18_1=n}v(V6).ha=function(n,r){return this.k18_1(n,r)},v(V6).compare=function(n,r){return this.ha(n,r)},v(V6).h2=function(){return this.k18_1},v(V6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(V6).hashCode=function(){return q1(this.h2())};function ky(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function py(n){return""+n.q1()+" x "+n.p1()}function my(n,r){var t=n.p17_1.y1_1,a=r.p17_1.y1_1;return u0(t,a)}function by(){return _l()}function ba(n,r,t,a){if(n._v+a<=742)return G;r._v=t.m17(),r._v.j17(40,52,"Make it yours (continued)",18,o,!0),n._v=84}function n7(n,r,t,a,e,i){e=e===o?1119e3:e,i=i===o?0:i;for(var l=oy(y4(),a,9.5,!1,532-i).j();l.k();){var u=l.l();ba(r,n,t,13),n._v.j17(40+i,r._v,u,9.5,e),r._v=r._v+13}}function sc(n,r,t,a){ba(r,n,t,60),n._v.j17(40,r._v,a,13,o,!0),r._v=r._v+18}function vc(n,r,t,a){n._v=n._v+8,ba(n,r,t,44),r._v.j17(40,n._v,a,10.5,o,!0),r._v.d17(40,n._v+5,572,n._v+5,13751771),n._v=n._v+19}function yy(n){return n.ez()}function jy(n){return n===1?"1 part":""+n+" parts"}function Ey(){return!0}function By(n){return""+(w(n,8)/10|0)+"."+(w(n,8)%10|0)}function Cy(n){return n.pg_1.rj_1}function Iy(n){return n.yg_1}function qy(n){return function(r){return j0().lp(r.pg_1,n.li_1)}}function Al(n,r){if(n._v.m())return G;var t=J2(n._v).iq_1,a=J2(n._v).zp_1,e=w7(n._v).zp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,l=i+": "+J2(n._v).cq_1,u=J2(n._v).bq_1,s;n._v.o()===1?s=u:s=null;var f=s;r.f(new lc(l,f??"Place one color group at a time, in the order listed.",n._v,t.tu_1,t.uu_1,t.vu_1,t.wu_1)),n._v=V()}function Ay(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function xy(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return u0(t,a)}function vr(n,r,t){n.f(r.ev_1),r.lv(""+n.o()+` 0 obj
`),t(),r.lv(`
endobj
`)}function xl(n,r,t){var a=D6().ew(t);n.lv("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.kv(a),n.lv(`
endstream`)}function My(n){return function(r){return""+(n+w(r,2)|0)+" 0 R"}}function Py(n){return function(){return n.lv("<< /Type /Catalog /Pages 2 0 R >>"),G}}function Sy(n,r,t){return function(){return n.lv("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),G}}function Ry(n){return function(){return n.lv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),G}}function Ty(n){return function(){return n.lv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),G}}function Ly(n,r){return function(){for(var t=w(n.n18_1.length,6),a=Rr(t),e=n.n18_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(En(g6(u&16777215,16),6,48))}var s=a.toString();return xl(r,"/Type /XObject /Subtype /Image /Width "+n.l18_1+" /Height "+n.m18_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.n18_1.length-1|0)+" <"+s+">]",n.o18_1),G}}function Fy(n,r){return function(){for(var t=r,a=y1(B1(t)),e=0;e<B1(t);){var i=U2(t,e);e=e+1|0;var l=D2(i),u=En(g6(l,16),4,48);a.f(u)}return n.lv("<< /Title <FEFF"+n2(a,"")+"> /Creator <"+Jr().i17("StudCraft")+"> >>"),G}}function Oy(n,r,t){return function(){return n.lv("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),G}}function Ny(n,r){return function(){return xl(r,"",Gt(n.v16_1.toString())),G}}function Dy(n,r){return function(){for(var t=w(n.n18_1.length,6),a=Rr(t),e=n.n18_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(En(g6(u&16777215,16),6,48))}var s=a.toString();return xl(r,"/Type /XObject /Subtype /Image /Width "+n.l18_1+" /Height "+n.m18_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.n18_1.length-1|0)+" <"+s+">]",n.o18_1),G}}function nt(){Ml=this,this.s17_1=612,this.t17_1=792,this.u17_1=40,this.v17_1=4937059,this.w17_1=13751771,this.x17_1=1976635;var n=this;n.y17_1=by;var r=this;r.z17_1=Ey}v(nt).p18=function(n,r){var t=b3.q18(n),a=new V8(t);_y(this,a.m17(),t,r),cy(this,a,r);var e=this.y17_1(),i=e.bz_1?er().x11(r):null;ec(this,a,i,e.cz_1?er().z11(r):null),wy(this,a.m17(),r);for(var l=r.cj_1,u=y1(S1(l,10)),s=l.j();s.k();){var f=s.l(),_=f.cp_1;u.f(_)}for(var h=n3(Vn(u)),c=0,d=new ma,g=r.li_1.xj_1.equals(E2()),k=dy(this,r).j();k.k();){var p=k.l(),m,b=Ta(p.e18_1);if((b==null?null:b.cq_1)==="Frame"?m=c<h.o():m=!1,m){var y=h.n(c);c=c+1|0,Vh(this,a,r.cj_1,y,g,r.mi_1,r.ni_1,this.r18(r),x1().xp(r.cj_1)?p.c18_1:b6(p.c18_1,"Frame",J2(p.e18_1).aq_1),J2(p.e18_1).bq_1,o,tc(this,r.cj_1),r.li_1.yj_1.co()!=null,d,i)}else gy(this,a.m17(),r,p,i)}for(var B=0,E=a.l17_1.j();E.k();){var C=E.l(),I=B;B=I+1|0;var A=G0(I);A>0&&(C.d17(40,758,572,758,13751771),C.j17(40,770,t,8,4937059,o,o,360),C.j17(512,770,"Page "+(A+1|0)+" of "+a.l17_1.o(),8,4937059))}return uc(this,t,a.l17_1,P2().c19(r,1200))},v(nt).d19=function(n,r,t,a,e,i,l,u){var s=b3.q18(n),f=new V8(s),_=ql(this,r),h=tc(this,r),c=f.m17();c.z16(0,0,612,96,1976635),c.j17(40,46,s,24,16777215,!0,o,532),c.j17(40,72,"Frame building instructions",12,13358561);var d=new ma,g;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.cp_1!==4&&k.f(m)}g=ac(this,c,r,k,h0(),t,a,l,40,120,532,430,h)}else{for(var b=l.m()&&i?Cl(this,t,a):l,y=V(),B=b.j();B.k();){var E=B.l(),C=sr().t16(E,t,a,3);en(y,C)}for(var I=y,A=V(),q=r.j();q.k();){var x=q.l();x.cp_1!==4&&A.f(x)}for(var M=y1(S1(A,10)),P=A.j();P.k();){var L=P.l(),D=sr().m16(L,t,a,3,0,!1);M.f(D)}var R=Y2(I,M);c.x16(w2().f16(R,X1(532*2.4),X1(430*2.4)).i15_1,40,120,532,430),g=550}for(var F=g,N=0,W=_.j();W.k();){var z=W.l();N=N+z.r17_1*J().eo(z.p17_1,z.q17_1)}for(var K=0,X=_.j();X.k();){var U=X.l();K=K+U.r17_1*J().fo(U.p17_1,U.q17_1)}for(var $=ky,H=Y2(Y2(J1([j("Goes around",""+t+" x "+a+" studs ("+$(t)+" x "+$(a)+" cm)"),j("Parts",""+r.o()+" in "+_.o()+" lots")]),u),n4(j("Estimated cost",Te(this,N)+" Pick a Brick, "+Te(this,K)+" BrickLink"))),Q=0,Y=H.j();Y.k();){var Z=Y.l(),r1=Q;Q=r1+1|0;var n1=G0(r1),t1=Z.qb(),T=Z.rb(),a1=F+34+w(n1,17);c.j17(40,a1,t1,10,4937059),c.j17(132,a1,T,10,o,!0,o,440)}c.j17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var i1=f.m17();i1.j17(40,52,"Parts list",18,o,!0),i1.j17(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var l1=96,h1=_.j();h1.k();){var f1=h1.l();if(e){var p1=i1,b1=l1,_1=h.t1(j(f1.p17_1,f1.q17_1.eh_1));p1.j17(40,b1,""+(_1??0),11,o,!0),i1.z16(64,l1-10,18,13,Z6(this,f1.q17_1)),i1.b17(64,l1-10,18,13,13751771)}else{var m1=i1,v1=48,o1=l1-4,c1=h.t1(j(f1.p17_1,f1.q17_1.eh_1));Il(this,m1,v1,o1,c1??0),i1.x16(d.o17(f1.p17_1,f1.q17_1.eh_1),60,l1-16,30,22)}i1.j17(94,l1,"x"+f1.r17_1,10,o,!0),i1.j17(126,l1,f1.p17_1.jj_1+" "+f1.p17_1.kj_1,10,o,o,o,220),i1.j17(356,l1,a2().xr(f1.q17_1)+" (BL "+f1.q17_1.eh_1+")",10,o,o,o,190),l1=l1+25,l1>732&&(i1=f.m17(),i1.j17(40,52,"Parts list (continued)",18,o,!0),l1=84)}var z1=this.y17_1(),w1=l.m()&&i?Cl(this,t,a):l,T1=z1.bz_1?er().y11(r,t,a,e,i,w1):null;ec(this,f,T1,z1.cz_1?er().a12(r,t,a,e,i,w1):null);for(var N1=1,I1=y1(S1(r,10)),C1=r.j();C1.k();){var k1=C1.l(),g1=k1.cp_1;I1.f(g1)}for(var Z1=n3(Vn(I1)).j();Z1.k();){var M1=Z1.l(),D1=x1().q11(M1,e,i),s0=D1.qb(),r0=D1.rb();N1=Vh(this,f,r,M1,e,t,a,l,"Step "+N1+": "+b6(s0,"Frame \xB7 ",""),sy(this,M1,r0,l.m()&&!i),N1,h,i,d,T1)}fy(this,f,s);var K1=new Int32Array([16777215]),i0=new Int8Array([0]);return uc(this,s,f.l17_1,new ze(1,1,K1,i0))},v(nt).e19=function(n,r,t,a,e,i,l,u,s){return e=e===o?!1:e,i=i===o?!1:i,l=l===o?h0():l,u=u===o?h0():u,s===o?this.d19(n,r,t,a,e,i,l,u):s.d19.call(this,n,r,t,a,e,i,l,u)},v(nt).r18=function(n){for(var r=n.qi_1,t=y1(S1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.ko_1,e.lo_1,e.mo_1,e.no_1,e.jo_1.eh_1]);t.f(i)}return t},v(nt).f19=function(n,r){for(var t=r.cj_1,a=y1(S1(t,10)),e=t.j();e.k();){var i=e.l(),l=i.wo_1;a.f(l)}for(var u=Vn(a),s=V(),f=u.j();f.k();){var _=f.l(),h=J().zk_1.t1(_),c;h==null?c=null:c=a2().xr(h);var d=c;d==null||s.f(d)}var g=n3(s);return this.d19(n+" frame",r.cj_1,r.mi_1,r.ni_1,r.li_1.xj_1.equals(E2()),r.li_1.yj_1.co()!=null,this.r18(r),J1([j("Backing",r.li_1.yj_1.zn_1),j("Color",n2(g,", "))]))};var Ml;function y4(){return Ml==null&&new nt,Ml}function Pl(){}v(Pl).a18=function(n){var r=P2().c19(n,240);return j(r.l18_1,r.m18_1)};var Sl;function SI(){return Sl}function Le(){Rl=this,this.fr_1=te([j(5,"Red"),j(3,"Yellow"),j(7,"Blue"),j(6,"Green"),j(4,"Orange"),j(36,"Bright Green"),j(77,"Pearl Dark Gray"),j(236,"Neon Yellow"),j(241,"Medium Tan")]),this.gr_1=te([j(1,15),j(11,0),j(86,71),j(85,72),j(5,4),j(3,14),j(7,1),j(6,2),j(4,25),j(2,19),j(88,70),j(34,27),j(156,322),j(63,272),j(59,320),j(69,28),j(80,288),j(110,191),j(150,84),j(120,308),j(42,73),j(71,26),j(104,29),j(89,85),j(39,3),j(220,353),j(153,321),j(105,212),j(103,226),j(48,378),j(55,379),j(155,330),j(154,31),j(157,30),j(152,323),j(28,92),j(90,78),j(36,10),j(115,297),j(95,179),j(68,484),j(47,5),j(54,373),j(72,313),j(25,12),j(73,112),j(21,334),j(99,151),j(77,87),j(65,82),j(49,503),j(10,8),j(9,7),j(236,368),j(158,326),j(67,80),j(167,402),j(241,371)])}v(Le).xr=function(n){var r=this.fr_1.t1(n.eh_1),t;if(r==null){var a;if(J().vt(n.eh_1))a=null;else{var e=$2().g19(n.eh_1);a=e==null?null:e.o19_1}t=a}else t=r;var i=t;return i??n.fh_1},v(Le).b18=function(n){var r=this.gr_1.t1(n),t;if(r==null){var a=$2().g19(n),e;if(a==null)e=null;else{var i=a.j19_1;e=i??a.h19_1}t=e}else t=r;var l=t,u;if(l==null){var s="No LDraw color for BrickLink "+n;throw Z0(u1(s))}else u=l;return u},v(Le).hr=function(n){var r=$2().g19(n);return r==null?null:r.h19_1};var Rl;function a2(){return Rl==null&&new Le,Rl}function Fe(){}v(Fe).p19=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var l=J().xt(r),u=qr(),s=l.j();s.k();){var f=s.l(),_=f.eh_1;u.f(_)}i=u}e=i}for(var h=e,c=u1(b4(T2(n)?n:d1())).toLowerCase(),d=nn(c,40),g=a??J().wk_1,k=V(),p=g.j();p.k();){var m=p.l(),b;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var y,B,E,C,I;if(B1(d)===0)I=!0;else{var A=m.fh_1.toLowerCase();I=$0(A,d)}if(I)C=!0;else{var q=a2().xr(m).toLowerCase();C=$0(q,d)}C?E=!0:E=m.eh_1.toString()===d,E?B=!0:B="bl"+d=="bl"+m.eh_1,B?y=!0:y=a2().b18(m.eh_1).toString()===d,b=y}else b=!1;b&&k.f(m)}return k},v(Fe).q19=function(n,r,t,a,e){var i;if(e==null)i=null;else{var l;e.m()?l=null:l=e,i=l}var u=i,s;if(u==null){var f;a==null?f=null:f=J().xt(a);var _=f,h=_??h0(),c;h.m()?c=J().wk_1:c=h,s=c}else s=u;var d=s,g=Z3(L1(n,0,255),L1(r,0,255),L1(t,0,255)),k;n:{var p=d.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var b=m,y=J().vn(g[0],g[1],g[2],b);do{var B=p.l(),E=J().vn(g[0],g[1],g[2],B);_2(y,E)>0&&(m=B,y=E)}while(p.k());k=m}var C=k;return C??J().al_1},v(Fe).r19=function(n){var r=u1(b4(T2(n)?n:d1())),t=T9(r,"#"),a;n:{for(var e=0;e<B1(t);){var i=U2(t,e);if(e=e+1|0,!o3("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var l;switch(t.length){case 3:for(var u=0,s=0;s<B1(t);){var f=U2(t,s);s=s+1|0;var _=u,h=hp(f,16);u=_<<8|w(h,17)}l=u;break;case 6:l=Ii(t,16);break;default:l=null;break}return l};var Oe;function RI(){return Oe}var fc;function ya(){if(fc)return G;fc=!0,oc=new Ne("NONE",0,"Off",!1,!1),_c=new Ne("HORIZONTAL",1,"Left-right",!0,!1),hc=new Ne("VERTICAL",2,"Top-bottom",!1,!0),cc=new Ne("BOTH",3,"Both",!0,!0)}var oc,_c,hc,cc;function zy(){return ya(),[dc(),Wy(),Uy(),Xy()]}function Gy(){return ya(),Tl==null&&(Tl=m4(zy())),Tl}var Tl;function Ne(n,r,t,a,e){W1.call(this,n,r),this.u19_1=t,this.v19_1=a,this.w19_1=e}function Yr(n){n.h1a_1.z3();var r=0,t=n.d1a_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.b1a_1;if((e==null?null:e[a])!==!0){var i=n.h1a_1,l=n.d1a_1[a],u=n.h1a_1.t1(n.d1a_1[a]),s=(u??0)+1|0;i.r2(l,s)}}while(r<=t)}function r7(n,r){var t=J().zk_1;if(!(O(t,o0)?t:d1()).r1(r)){var a="Not a catalog color";throw E1(u1(a))}return G}function rt(n,r,t,a){var e;if(n.d1a_1[r]===t)e=!0;else{var i=n.b1a_1;e=(i==null?null:i[r])===!0}if(e)return G;var l;if(n.a1a_1!=null){var u=n.h1a_1.t1(t),s=u??0,f=n.a1a_1.t1(t);l=s>=(f??0)}else l=!1;if(l)return n.i1a_1=n.i1a_1+1|0,G;if(!(O(a,o0)?a:d1()).r1(r)){var _=n.d1a_1[r];a.r2(r,_)}var h=n.h1a_1,c=n.d1a_1[r],d=n.h1a_1.t1(n.d1a_1[r]),g=(d??1)-1|0;h.r2(c,g);var k=n.h1a_1,p=n.h1a_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.d1a_1[r]=t}function tt(n,r){for(var t=y1(w(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),l=e.q1();n.d1a_1[i]!==l&&(t.f(i),t.f(l),t.f(n.d1a_1[i]))}return t.m()?!1:(n.e1a_1.gb(La(t)),n.e1a_1.cb_1>n.z19_1&&n.e1a_1.hb(),n.f1a_1.z3(),!0)}function t7(n,r,t,a){var e=V();return e.f(j(r,t)),a.v19_1&&e.f(j((n.x19_1-1|0)-r|0,t)),a.w19_1&&e.f(j(r,(n.y19_1-1|0)-t|0)),a.v19_1&&a.w19_1&&e.f(j((n.x19_1-1|0)-r|0,(n.y19_1-1|0)-t|0)),e.y3()}function a7(n,r,t,a,e,i,l){if(n.d1a_1[l]===t&&!n.j1a(l)&&(rt(n,l,r,a),n.d1a_1[l]===r)){var u=i._v;i._v=u+1|0,e[u]=l}}function M2(n,r,t,a,e,i,l){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,l=l===o?null:l,this.x19_1=n,this.y19_1=r,this.z19_1=e,this.a1a_1=i,this.b1a_1=l;var u=this;u.c1a_1=t.slice();var s=this;s.d1a_1=a.slice(),this.e1a_1=c9(),this.f1a_1=c9(),this.g1a_1=null,this.h1a_1=y0(),this.i1a_1=0;var f,_,h,c=this.x19_1;if(1<=c&&c<=256){var d=this.y19_1;h=1<=d?d<=256:!1}else h=!1;if(h?_=t.length===w(this.x19_1,this.y19_1):_=!1,_?f=a.length===t.length:f=!1,!f){var g="Invalid grid";throw E1(u1(g))}var k,p;n:{for(var m=0,b=t.length;m<b;){var y=t[m];m=m+1|0;var B=J().zk_1;if(!(O(B,o0)?B:d1()).r1(y)){p=!1;break n}}p=!0}if(p){var E;n:{for(var C=0,I=a.length;C<I;){var A=a[C];C=C+1|0;var q=J().zk_1;if(!(O(q,o0)?q:d1()).r1(A)){E=!1;break n}}E=!0}k=E}else k=!1;if(!k){var x="Unknown color";throw E1(u1(x))}if(!(this.b1a_1==null||this.b1a_1.length===t.length)){var M="Invalid mask";throw E1(u1(M))}Yr(this)}v(M2).j1a=function(n){var r=this.b1a_1;return(r==null?null:r[n])===!0},v(M2).k1a=function(n){var r=this.a1a_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.h1a_1.t1(n);t=e-(i??0)|0}return t},v(M2).l1a=function(){var n=this.a1a_1,r;if(n==null)r=null;else{for(var t=x0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},v(M2).m1a=function(){return this.d1a_1.slice()},v(M2).n1a=function(){return!this.e1a_1.m()},v(M2).o1a=function(){return!this.f1a_1.m()},v(M2).p1a=function(){return!Fw(this.d1a_1,this.c1a_1)},v(M2).q1a=function(){var n=ld(this.d1a_1),r;n:{var t;if(O(n,P1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var l=e;e=e+1|0;var u=l;this.d1a_1[u]!==this.c1a_1[u]&&(a=a+1|0,q4(a))}while(l!==i);r=a}return r},v(M2).r1a=function(){this.g1a_1==null&&(this.g1a_1=x0())},v(M2).s1a=function(){var n=this.g1a_1,r;if(n==null)return!1;r=n;var t=r;return this.g1a_1=null,tt(this,t)},v(M2).t1a=function(n,r,t,a,e){t==null||r7(this,t);var i=L1(a,1,16),l=(-(i-1|0)|0)/2|0;this.i1a_1=0;var u;n:{var s=this.g1a_1;if(s!=null){for(var f=t7(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),d=l,g=l+i|0;if(d<g)do{var k=d;d=d+1|0;var p=l,m=l+i|0;if(p<m)r:do{var b=p;p=p+1|0;var y=h+b|0,B=c+k|0;if(!(0<=y&&y<this.x19_1)||!(0<=B&&B<this.y19_1))continue r;var E=w(B,this.x19_1)+y|0;rt(this,E,t??this.c1a_1[E],s)}while(p<m)}while(d<g)}u=!0;break n}for(var C=x0(),I=t7(this,n,r,e).j();I.k();){var A=I.l(),q=A.qb(),x=A.rb(),M=l,P=l+i|0;if(M<P)do{var L=M;M=M+1|0;var D=l,R=l+i|0;if(D<R)r:do{var F=D;D=D+1|0;var N=q+F|0,W=x+L|0;if(!(0<=N&&N<this.x19_1)||!(0<=W&&W<this.y19_1))continue r;var z=w(W,this.x19_1)+N|0;rt(this,z,t??this.c1a_1[z],C)}while(D<R)}while(M<P)}u=tt(this,C)}return u},v(M2).u1a=function(n,r,t,a,e,i,l){var u=n,s=r,f=vv(t-n|0),_=-vv(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,d=f+_|0,g=!1;n:for(;;){if(g=this.t1a(u,s,e,i,l)||g,u===t&&s===a)break n;var k=w(2,d);k>=_&&(d=d+_|0,u=u+h|0),k<=f&&(d=d+f|0,s=s+c|0)}return g},v(M2).v1a=function(n,r,t,a){if(r7(this,t),!(0<=n&&n<this.x19_1)||!(0<=r&&r<this.y19_1))return!1;var e;n:{this.i1a_1=0;var i=x0(),l=t7(this,n,r,a).j();r:for(;l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=w(f,this.x19_1)+s|0,h=this.d1a_1[_];if(h===t)continue r;var c=new Int32Array(this.d1a_1.length),d=0,g={_v:0};if(this.j1a(_)||(rt(this,_,t,i),this.d1a_1[_]!==t))continue r;var k=g._v;for(g._v=k+1|0,c[k]=_;d<g._v;){var p=d;d=p+1|0;var m=c[p],b=m%this.x19_1|0;b>0&&a7(this,t,h,i,c,g,m-1|0),(b+1|0)<this.x19_1&&a7(this,t,h,i,c,g,m+1|0),m>=this.x19_1&&a7(this,t,h,i,c,g,m-this.x19_1|0),(m+this.x19_1|0)<this.d1a_1.length&&a7(this,t,h,i,c,g,m+this.x19_1|0)}}if(this.i1a_1>0){for(var y=i.w1().j();y.k();){var B=y.l(),E=B.p1(),C=B.q1();this.d1a_1[E]=C}Yr(this),e=!1;break n}var I=this.g1a_1;if(I!=null){for(var A=i.w1().j();A.k();){var q=A.l(),x=q.p1(),M=q.q1();(O(I,o0)?I:d1()).r1(x)||I.r2(x,M)}e=!0;break n}e=tt(this,i)}return e},v(M2).w1a=function(n,r){if(r7(this,r),n===r)return!1;var t;n:{this.i1a_1=0;var a=x0(),e=0,i=this.d1a_1.length-1|0;if(e<=i)do{var l=e;e=e+1|0,this.d1a_1[l]===n&&rt(this,l,r,a)}while(e<=i);if(this.i1a_1>0){for(var u=a.w1().j();u.k();){var s=u.l(),f=s.p1(),_=s.q1();this.d1a_1[f]=_}Yr(this),t=!1;break n}var h=this.g1a_1;if(h!=null){for(var c=a.w1().j();c.k();){var d=c.l(),g=d.p1(),k=d.q1();(O(h,o0)?h:d1()).r1(g)||h.r2(g,k)}t=!0;break n}t=tt(this,a)}return t},v(M2).x1a=function(n,r,t,a,e,i){e==null||r7(this,e);var l=Math.min(n,t),u=L1(l,0,this.x19_1-1|0),s=Math.max(n,t),f=L1(s,0,this.x19_1-1|0),_=Math.min(r,a),h=L1(_,0,this.y19_1-1|0),c=Math.max(r,a),d=L1(c,0,this.y19_1-1|0),g;n:{this.i1a_1=0;var k=x0(),p=h;if(p<=d)do{var m=p;p=p+1|0;var b=u;if(b<=f)do{var y=b;b=b+1|0;for(var B=t7(this,y,m,i).j();B.k();){var E=B.l(),C=E.qb(),I=E.rb(),A=w(I,this.x19_1)+C|0;rt(this,A,e??this.c1a_1[A],k)}}while(y!==f)}while(m!==d);if(this.i1a_1>0){for(var q=k.w1().j();q.k();){var x=q.l(),M=x.p1(),P=x.q1();this.d1a_1[M]=P}Yr(this),g=!1;break n}var L=this.g1a_1;if(L!=null){for(var D=k.w1().j();D.k();){var R=D.l(),F=R.p1(),N=R.q1();(O(L,o0)?L:d1()).r1(F)||L.r2(F,N)}g=!0;break n}g=tt(this,k)}return g},v(M2).y1a=function(n){var r;if(n.length===this.d1a_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var l=J().zk_1;if(!(O(l,o0)?l:d1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var u="Invalid grid";throw E1(u1(u))}this.s1a();var s;n:{this.i1a_1=0;var f=x0(),_=0,h=this.d1a_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,rt(this,c,n[c],f)}while(_<=h);if(this.i1a_1>0){for(var d=f.w1().j();d.k();){var g=d.l(),k=g.p1(),p=g.q1();this.d1a_1[k]=p}Yr(this),s=!1;break n}var m=this.g1a_1;if(m!=null){for(var b=f.w1().j();b.k();){var y=b.l(),B=y.p1(),E=y.q1();(O(m,o0)?m:d1()).r1(B)||m.r2(B,E)}s=!0;break n}s=tt(this,f)}return s},v(M2).z1a=function(){this.s1a();var n=this.e1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.d1a_1[t[a]]=t[a+1|0],a=a+3|0;return Yr(this),this.f1a_1.gb(t),!0},v(M2).a1b=function(){this.s1a();var n=this.f1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.d1a_1[t[a]]=t[a+2|0],a=a+3|0;return Yr(this),this.e1a_1.gb(t),!0},v(M2).b1b=function(){this.s1a();var n=x0(),r=0,t=this.d1a_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.d1a_1[a]!==this.c1a_1[a]){var e=this.d1a_1[a];n.r2(a,e),this.d1a_1[a]=this.c1a_1[a]}}while(r<=t);return Yr(this),tt(this,n)};function at(n,r,t){if(this.c1b_1=n,this.d1b_1=r,this.e1b_1=t,!(this.c1b_1>0&&this.d1b_1>0&&this.e1b_1.length===w(this.c1b_1,this.d1b_1))){var a="Invalid image";throw E1(u1(a))}}function e7(n,r){return X1(s6(n,0,100)/100*r)}function et(){}v(et).f1b=function(n){var r=new Int32Array(n.e1b_1.length),t=0,a=n.d1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.c1b_1;if(i<l)do{var u=i;i=i+1|0,r[w(u,n.d1b_1)+((n.d1b_1-1|0)-e|0)|0]=n.e1b_1[w(e,n.c1b_1)+u|0]}while(i<l)}while(t<a);return new at(n.d1b_1,n.c1b_1,r)},v(et).g1b=function(n){var r=new Int32Array(n.e1b_1.length),t=0,a=n.d1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.c1b_1;if(i<l)do{var u=i;i=i+1|0,r[w((n.c1b_1-1|0)-u|0,n.d1b_1)+e|0]=n.e1b_1[w(e,n.c1b_1)+u|0]}while(i<l)}while(t<a);return new at(n.d1b_1,n.c1b_1,r)},v(et).h1b=function(n){var r=new Int32Array(n.e1b_1.length),t=0,a=n.d1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.c1b_1;if(i<l)do{var u=i;i=i+1|0,r[w(e,n.c1b_1)+((n.c1b_1-1|0)-u|0)|0]=n.e1b_1[w(e,n.c1b_1)+u|0]}while(i<l)}while(t<a);return new at(n.c1b_1,n.d1b_1,r)},v(et).i1b=function(n){var r=new Int32Array(n.e1b_1.length),t=0,a=n.d1b_1;if(t<a)do{var e=t;t=t+1|0;var i=n.e1b_1,l=w((n.d1b_1-1|0)-e|0,n.c1b_1),u=w(e,n.c1b_1),s=w(e+1|0,n.c1b_1),f=i;y2(f,r,l,u,s)}while(t<a);return new at(n.c1b_1,n.d1b_1,r)},v(et).j1b=function(n,r,t,a,e){var i=m2(e7(r,n.c1b_1),n.c1b_1-1|0),l=m2(e7(t,n.d1b_1),n.d1b_1-1|0),u=m0((n.c1b_1-i|0)-e7(a,n.c1b_1)|0,1),s=m0((n.d1b_1-l|0)-e7(e,n.d1b_1)|0,1),f=new Int32Array(w(u,s)),_=0;if(_<s)do{var h=_;_=_+1|0;var c=n.e1b_1,d=w(h,u),g=w(l+h|0,n.c1b_1)+i|0,k=(w(l+h|0,n.c1b_1)+i|0)+u|0,p=c;y2(p,f,d,g,k)}while(_<s);return new at(u,s,f)};var it;function TI(){return it}function dc(){return ya(),oc}function Wy(){return ya(),_c}function Uy(){return ya(),hc}function Xy(){return ya(),cc}function O0(n,r,t,a,e,i,l,u,s,f,_){s=s===o?-1:s,f=f===o?!1:f,_=_===o?!1:_,this.vo_1=n,this.wo_1=r,this.xo_1=t,this.yo_1=a,this.zo_1=e,this.ap_1=i,this.bp_1=l,this.cp_1=u,this.dp_1=s,this.ep_1=f,this.fp_1=_}v(O0).toString=function(){return"FramePiece(part="+this.vo_1.toString()+", colorId="+this.wo_1+", x="+this.xo_1+", y="+this.yo_1+", w="+this.zo_1+", h="+this.ap_1+", top="+this.bp_1+", step="+this.cp_1+", corner="+this.dp_1+", turn="+this.ep_1+", stand="+this.fp_1+")"},v(O0).hashCode=function(){var n=this.vo_1.hashCode();return n=w(n,31)+this.wo_1|0,n=w(n,31)+this.xo_1|0,n=w(n,31)+this.yo_1|0,n=w(n,31)+this.zo_1|0,n=w(n,31)+this.ap_1|0,n=w(n,31)+this.bp_1|0,n=w(n,31)+this.cp_1|0,n=w(n,31)+this.dp_1|0,n=w(n,31)+A2(this.ep_1)|0,n=w(n,31)+A2(this.fp_1)|0,n},v(O0).equals=function(n){return this===n?!0:!(!(n instanceof O0)||!this.vo_1.equals(n.vo_1)||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1||this.yo_1!==n.yo_1||this.zo_1!==n.zo_1||this.ap_1!==n.ap_1||this.bp_1!==n.bp_1||this.cp_1!==n.cp_1||this.dp_1!==n.dp_1||this.ep_1!==n.ep_1||this.fp_1!==n.fp_1)};function wc(n,r){for(var t=0,a=0,e=n.k1b_1.j();e.k();){var i=e.l();if(i.cp_1!==4)for(var l=x1().h11(i).j();l.k();){var u=l.l(),s=t,f=r(u);t=Math.min(s,f);var _=a,h=r(u);a=Math.max(_,h)}}return(a-t|0)+1|0}function Hy(n){return n.zb_1}function Ky(n){return n.ac_1}function $n(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h;for(var c=t,d=n.o1b(e,u,h).j();d.k();){var g=d.l(),k=g.qb(),p=g.rb();r.f(l?new O0(p,s,c,a,k,i,f,_):new O0(p,s,a,c,i,k,f,_)),c=c+k|0}}function gc(n,r,t,a,e,i,l){l=l===o?!1:l;for(var u=J1([j(-1,-1),j(t-2|0,-1),j(-1,a-2|0),j(t-2|0,a-2|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();r.f(new O0(c_(),e,f,_,3,3,i,0))}if(l)return Zr(n,r,2,-1,t-4|0,!0,e,i,0),Zr(n,r,2,a-1|0,t-4|0,!0,e,i,0),Zr(n,r,2,-1,a-4|0,!1,e,i,0),Zr(n,r,2,t-1|0,a-4|0,!1,e,i,0),G;$n(n,r,2,-1,t-4|0,2,!0,n.um_1,e,i,0),$n(n,r,2,a-1|0,t-4|0,2,!0,n.um_1,e,i,0),$n(n,r,2,-1,a-4|0,2,!1,n.um_1,e,i,0),$n(n,r,2,t-1|0,a-4|0,2,!1,n.um_1,e,i,0)}function kc(n,r,t,a,e,i){for(var l=n.p1b(e,i),u=(l-8|0)/24|0,s=e+l|0,f=i+10|0,_=s+10|0,h=(_-f|0)===40?E_():B_(),c=n.q1b(t).j();c.k();){var d=c.l();r.f(new O0(w8(),11,d-4|0,-1,8,2,e,4));var g=0;if(g<u)do{var k=g;g=g+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.f(new O0(g8(),11,d-4|0,m,8,1,(e+8|0)+w(24,k)|0,4))}while(p<=0)}while(g<u);r.f(new O0(b8(),11,d-4|0,-1,8,1,s,4)),r.f(new O0(b8(),11,d-4|0,0,8,1,s,4)),r.f(new O0(V3(),11,d-1|0,-1,2,2,_,4,o,!0));for(var b=new Int32Array([-2,-1,1,2]),y=0,B=b.length;y<B;){var E=b[y];y=y+1|0,r.f(new O0(y8(),11,(d+E|0)-1|0,0,2,1,_,4,o,!0))}r.f(new O0(j_(),11,d-3|0,1,6,3,s+20|0,4));for(var C=new Int32Array([-3,3]),I=0,A=C.length;I<A;){var q=C[I];I=I+1|0,r.f(new O0(h,11,(d+q|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.f(new O0(V3(),11,(d+q|0)-1|0,-2,2,2,f,4,o,!0)),r.f(new O0(y8(),11,(d+q|0)-1|0,-1,2,1,_,4,o,!0))}}for(var x=new Int32Array([2,t-4|0]),M=0,P=x.length;M<P;){var L=x[M];M=M+1|0,r.f(new O0(m8(),11,L,a-1|0,2,2,e,4));var D=0;if(D<=u)do{var R=D;D=D+1|0,r.f(new O0(y_(),11,L,a-1|0,2,2,(e+8|0)+w(24,R)|0,4))}while(R!==u)}}function pc(n,r,t,a,e){Wk(r,Zy(e));for(var i={_v:1},l=n.q1b(t).j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_=n.r1b((f-4|0)-i._v|0,n.vm_1);Ll(r,a,i,e,s===0?yu(_):_),Ll(r,a,i,e,n4(j(8,b8())))}Ll(r,a,i,e,n.r1b((t-1|0)-i._v|0,n.vm_1))}function Zr(n,r,t,a,e,i,l,u,s){for(var f=t,_=n.s1b(e,n.wm_1),h=(_??h0()).j();h.k();){var c=h.l(),d=c.qb(),g=c.rb();r.f(i?new O0(g,l,f,a,d,2,u,s):new O0(g,l,a,f,2,d,u,s)),f=f+d|0}}function mc(n,r,t,a,e,i){var l=t3(z4(16,t),16),u=l.v_1,s=l.w_1,f=l.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=t3(z4(0,a),16),c=h.v_1,d=h.w_1,g=h.x_1;if(g>0&&c<=d||g<0&&d<=c)do{var k=c;c=c+g|0;for(var p=new Int32Array([3,11]),m=0,b=p.length;m<b;){var y=p[m];m=m+1|0,r.f(new O0(pe(),e,_-3|0,k+y|0,6,2,i,1))}}while(k!==d)}while(_!==s);var B=t3(z4(16,a),16),E=B.v_1,C=B.w_1,I=B.x_1;if(I>0&&E<=C||I<0&&C<=E)do{var A=E;E=E+I|0;var q=t3(z4(0,t),16),x=q.v_1,M=q.w_1,P=q.x_1;if(P>0&&x<=M||P<0&&M<=x)do{var L=x;x=x+P|0;for(var D=new Int32Array([3,11]),R=0,F=D.length;R<F;){var N=D[R];R=R+1|0,r.f(new O0(pe(),e,L+N|0,A-3|0,2,6,i,1))}}while(L!==M)}while(A!==C)}function $y(n,r,t,a,e,i){var l=V(),u=Math.max(r,4),s=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,Qr(x1(),l,0,0,u-1|0,s-1|0,a,8-w(24,h+1|0)|0,2,k8(),x1().vm_1,(h%2|0)===0)}while(_<f);return i&&Qr(x1(),l,0,0,u-1|0,s-1|0,a,(8-w(24,f)|0)-8|0,3,ea(),x1().zm_1),l.y3()}function ja(n,r,t){this.t1b_1=n,this.u1b_1=r,this.v1b_1=t}v(ja).toString=function(){return"KitLine(part="+this.t1b_1.toString()+", colorId="+this.u1b_1+", quantity="+this.v1b_1+")"},v(ja).hashCode=function(){var n=this.t1b_1.hashCode();return n=w(n,31)+this.u1b_1|0,n=w(n,31)+this.v1b_1|0,n},v(ja).equals=function(n){return this===n?!0:!(!(n instanceof ja)||!this.t1b_1.equals(n.t1b_1)||this.u1b_1!==n.u1b_1||this.v1b_1!==n.v1b_1)};function m3(n,r,t,a){this.k1b_1=n,this.l1b_1=r,this.m1b_1=t,this.n1b_1=a}v(m3).w1b=function(){return this.k1b_1.o()},v(m3).x1b=function(){return wc(this,Hy)},v(m3).y1b=function(){return wc(this,Ky)},v(m3).z1b=function(){for(var n=0,r=this.l1b_1.j();r.k();){var t=r.l(),a=n,e=J().zk_1.t1(t.u1b_1),i;e==null?i=null:i=J().eo(t.t1b_1,e);var l=i;n=a+t.v1b_1*(l??t.t1b_1.sj_1)}return n},v(m3).a1c=function(){for(var n=0,r=this.l1b_1.j();r.k();){var t=r.l(),a=n,e=J().zk_1.t1(t.u1b_1),i;e==null?i=null:i=J().fo(t.t1b_1,e);var l=i;n=a+t.v1b_1*(l??t.t1b_1.tj_1)}return n},v(m3).b1c=function(){return this.c1c(va())},v(m3).c1c=function(n){var r=L2();r.s6(`<INVENTORY>
`);for(var t=this.l1b_1.j();t.k();){var a=t.l();r.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+a.t1b_1.jj_1+`</ITEMID>
    <COLOR>`+a.u1b_1+`</COLOR>
`),r.s6("    <MINQTY>"+a.v1b_1+`</MINQTY>
    <CONDITION>`+n.wh_1+`</CONDITION>
  </ITEM>
`)}return r.s6(`</INVENTORY>
`),r.toString()},v(m3).d1c=function(n,r,t){var a=L2(),e=Ta(this.l1b_1),i=e==null?null:e.u1b_1,l;if(i==null)l=null;else{var u=J().zk_1.t1(i);l=u==null?null:u.fh_1}var s=l,f=s??"Color "+i;a.s6("Frame "+this.m1b_1+" x "+this.n1b_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.l1b_1.j();h.k();){var c=h.l(),d=_;_=d+1|0;var g=G0(d)+1|0,k=J().zk_1.t1(c.u1b_1),p=k==null?null:k.fh_1;a.s6(""+g+". "+c.v1b_1+" x "+c.t1b_1.kj_1+" ("+c.t1b_1.jj_1+"), "+(p??f)+`
`)}return a.toString()};function Qr(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h,r.f(new O0(f,l,t,a,2,2,u,s,1)),r.f(new O0(f,l,e,a,2,2,u,s,2)),r.f(new O0(f,l,e,i,2,2,u,s,3)),r.f(new O0(f,l,t,i,2,2,u,s,0)),$n(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,l,u,s,h),$n(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,l,u,s,h),$n(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,l,u,s,h),$n(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,l,u,s,h)}function Jy(n,r,t,a){var e=V();$n(x1(),e,-1,t,r+2|0,1,!0,x1().vm_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var l=i;i=i+-1|0;for(var u=new Int32Array([-1,r]),s=0,f=u.length;s<f;){var _=u[s];s=s+1|0,e.f(new O0(k5(),a,_,l,1,1,w(-((t-1|0)-l|0)|0,24),2))}}while(0<=i);return $n(x1(),e,-1,-1,r+2|0,1,!0,x1().vm_1,a,w(-t|0,24),2),$n(x1(),e,-1,-1,r+2|0,1,!0,x1().zm_1,a,w(-t|0,24)-8|0,3),e.y3()}function Yy(n,r,t){switch(r){case 0:return t?j("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):j("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return j("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?j("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):j("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return j("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function Zy(n){return function(r){return r.cp_1===2&&r.bp_1===n&&r.yo_1===-1&&r.ap_1===1&&r.dp_1<0}}function Ll(n,r,t,a,e){for(var i=e.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb();n.f(new O0(s,r,t._v,-1,u,1,a,2)),t._v=t._v+u|0}}function De(n){this.e1c_1=n}v(De).p2=function(){return this.e1c_1.j()},v(De).rq=function(n){return j(n.vo_1,n.wo_1)},v(De).q2=function(n){return this.rq(n)};function Qy(n){return n.t1b_1.y1_1}function Vy(n){return n.u1b_1}function B2(){Fl=this,this.lm_1=J1([11,1,86,85,88,2,69,5,7]),this.mm_1=0,this.nm_1=1,this.om_1=2,this.pm_1=3,this.qm_1="1 0 0 0 1 0 0 0 1",this.rm_1="0 0 1 0 1 0 -1 0 0",this.sm_1="0 1 0 0 0 1 1 0 0";var n=this;n.tm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.um_1=J1([j(16,d5()),j(12,w5()),j(8,w8()),j(6,pe()),j(4,h_())]),this.vm_1=J1([j(8,g8()),j(6,g5()),j(4,d_()),j(2,w_()),j(1,k5())]),this.wm_1=Y2(this.um_1,J1([j(3,j5()),j(2,m8())])),this.xm_1=J1([j(8,E5()),j(6,B5()),j(4,k_()),j(2,p_()),j(1,m_())]),this.ym_1=11,this.zm_1=J1([j(8,p5()),j(6,m5()),j(4,b5()),j(2,p8()),j(1,g_())]),this.an_1=11,this.bn_1=32,this.cn_1=4,this.dn_1=12}v(B2).f1c=function(n){return n.xj_1.equals(E2())||!n.yj_1.equals(me())},v(B2).g1c=function(n,r,t){if(n.xj_1.equals(E2()))return j(r,t);var a=n.yj_1.co(),e=a??16;return j(w(((r+e|0)-1|0)/e|0,e),w(((t+e|0)-1|0)/e|0,e))},v(B2).o1b=function(n,r,t){if(n<=0)return h0();var a=w7(r);if(t&&n>=3)return Y2(Y2(n4(a),this.r1b(n-2|0,r)),n4(a));for(var e=V(),i=n,l=r.j();l.k();)for(var u=l.l();i>=u.zb_1;)e.f(u),i=i-u.zb_1|0;return e},v(B2).r1b=function(n,r,t,a){return t=t===o?!1:t,a===o?this.o1b(n,r,t):a.o1b.call(this,n,r,t)},v(B2).gn=function(n,r,t){var a=this.g1c(n,r,t),e=a.qb(),i=a.rb(),l=n.jk_1.sl_1,u;if(l==null){var s;if(n.jk_1.ul_1&&this.h1c(n,r,t)){var f=V();mc(x1(),f,e,i,11,16),s=f.y3()}else s=h0();return s}else u=l;var _=u;return this.f1c(n)?n.xj_1.equals(E2())?Jy(this,r,t,_):n.yj_1.co()!=null?this.j1c(e,i,_,1,!0,n.jk_1.tl_1):n.yj_1.equals(un())?this.i1c(e,i,_,40,2,n.jk_1.tl_1):this.i1c(e,i,_,16,1,n.jk_1.tl_1):h0()},v(B2).h1c=function(n,r,t){return n.jk_1.sl_1==null&&!n.xj_1.equals(E2())&&n.yj_1.equals(Cn())&&(r>16||t>16)},v(B2).xp=function(n){var r;n:{var t;if(O(n,P1)?t=n.m():t=!1,t){r=!1;break n}for(var a=n.j();a.k();){var e=a.l();if(e.cp_1!==1){r=!0;break n}}r=!1}return r},v(B2).en=function(n,r,t){if(n.jk_1.sl_1==null||n.xj_1.equals(E2())||n.yj_1.co()==null)return null;for(var a=this.g1c(n,r,t),e=a.qb(),i=a.rb(),l=0,u=w(r,t),s=Er(u);l<u;){var f=l,_=f%r|0,h=f/r|0;s[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),l=l+1|0}return s},v(B2).p1b=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},v(B2).q1b=function(n){if(n<32)return n4(n/2|0);var r=w((n/4|0)/16|0,16)+6|0;return J1([r,n-r|0])},v(B2).s1b=function(n,r){if(n===0)return h0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.s1b(n-a.zb_1|0,r);if(e!=null)return Y2(n4(a),e)}}return null},v(B2).j1c=function(n,r,t,a,e,i){var l=V();gc(x1(),l,n,r,t,16,!0),Qr(x1(),l,-1,-1,n,r,t,8,1,b_(),x1().xm_1);for(var u=J1([j(-1,-1),j(n-1|0,-1),j(-1,r-1|0),j(n-1|0,r-1|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();l.f(new O0(m8(),t,f,_,2,2,0,1))}Zr(x1(),l,1,-1,n-2|0,!0,t,0,1),Zr(x1(),l,1,r-1|0,n-2|0,!0,t,0,1),Zr(x1(),l,1,-1,r-2|0,!1,t,0,1),Zr(x1(),l,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var d=h;h=h+1|0,Qr(x1(),l,-1,-1,n,r,t,w(-24,d+1|0),2,k8(),x1().vm_1,(d%2|0)===0)}while(h<c);if(e){var g=x1(),k=Math.max(a,1);Qr(g,l,-1,-1,n,r,t,w(-24,k)-8|0,3,ea(),x1().zm_1)}return Qr(x1(),l,0,0,n-1|0,r-1|0,t,-8,3,ea(),x1().zm_1),i&&(pc(x1(),l,n,t,-24),kc(x1(),l,n,r,24,-24)),l.y3()},v(B2).i1c=function(n,r,t,a,e,i){var l=V();gc(x1(),l,n,r,t,a),mc(x1(),l,n,r,t,a);var u=0;if(u<e)do{var s=u;u=u+1|0,Qr(x1(),l,-1,-1,n,r,t,a-w(24,s+1|0)|0,2,k8(),x1().vm_1,(s%2|0)===0)}while(u<e);return Qr(x1(),l,-1,-1,n,r,t,(a-w(24,e)|0)-8|0,3,ea(),x1().zm_1),i&&(pc(x1(),l,n,t,a-24|0),kc(x1(),l,n,r,a+8|0,a-24|0)),l.y3()},v(B2).k1c=function(n,r,t,a,e,i){if(i){var l=Math.max(n,12),u=Math.max(r,12),s=Math.max(a,1);return this.j1c(l,u,t,s,e,!0)}return $y(this,n,r,t,a,e)},v(B2).l1c=function(n,r,t,a,e,i){for(var l=this.k1c(n,r,t,a,e,i),u=new De(l),s=Ua(u),f=y1(s.o()),_=s.w1().j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=new ja(c.zb_1,c.ac_1,d);f.f(g)}var k=f,p=Qy,m=I0(k,v3([p,Vy])),b=i?12:4,y=Math.max(n,b),B=Math.max(r,b);return new m3(l,m,y,B)},v(B2).m1c=function(n,r){var t=a2().b18(r.wo_1),a=t0.s16(r.vo_1),e=n.li_1.xj_1.equals(E2());if(r.dp_1>=0){var i=w((w(2,r.xo_1)+1|0)-n.mi_1|0,10),l=w(n.ni_1-(w(2,r.yo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.bp_1+" "+l+" "+this.tm_1[r.dp_1]+" "+a}var u=w((w(2,r.xo_1)+r.zo_1|0)-n.mi_1|0,10),s=e?0:w(n.ni_1-(w(2,r.yo_1)+r.ap_1|0)|0,10);return"1 "+t+" "+u+" "+r.bp_1+" "+s+" "+(r.fp_1?"0 1 0 0 0 1 1 0 0":r.ep_1||r.ap_1>r.zo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},v(B2).h11=function(n){if(n.dp_1<0){var r=z4(n.yo_1,n.yo_1+n.ap_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var l=i,u=z4(n.xo_1,n.xo_1+n.zo_1|0),s=y1(S1(u,10)),f=u.v_1,_=u.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,d=j(c,l);s.f(d)}while(h!==_);var g=s;en(t,g)}while(i!==e);return t}var k;switch(n.dp_1){case 1:k=j(1,1);break;case 2:k=j(-1,1);break;case 3:k=j(-1,-1);break;default:k=j(1,-1);break}var p=k.qb(),m=k.rb();return J1([j(n.xo_1,n.yo_1),j(n.xo_1+p|0,n.yo_1),j(n.xo_1,n.yo_1+m|0)])},v(B2).n1c=function(n){var r;if(n.li_1.xj_1.equals(E2())){for(var t=n.cj_1,a=V(),e=t.j();e.k();){var i=e.l();i.cp_1!==3&&a.f(i)}r=a}else{for(var l=n.cj_1,u=V(),s=l.j();s.k();){var f=s.l();f.cp_1===3&&u.f(f)}r=u}return r},v(B2).o1c=function(n){for(var r=new Int32Array(4),t=this.n1c(n).j();t.k();)for(var a=t.l(),e=this.h11(a).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=r[0],f=-l|0;r[0]=Math.max(s,f);var _=r[1],h=-u|0;r[1]=Math.max(_,h);var c=r[2],d=(l+1|0)-n.mi_1|0;r[2]=Math.max(c,d);var g=r[3],k=(u+1|0)-n.ni_1|0;r[3]=Math.max(g,k)}return r},v(B2).yp=function(n,r,t,a){if(a)return j("Join the Plates","Turn the mosaic over and press two 2x6 plates across each 16-stud seam segment");if(t&&!r)switch(n){case 0:return j("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return j("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return j("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?j("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):Yy(this,n,r)},v(B2).q11=function(n,r,t,a,e){return t=t===o?!1:t,a=a===o?!1:a,e===o?this.yp(n,r,t,a):e.yp.call(this,n,r,t,a)};var Fl;function x1(){return Fl==null&&new B2,Fl}function ze(n,r,t,a){this.l18_1=n,this.m18_1=r,this.n18_1=t,this.o18_1=a}function nj(n,r){var t,a=r.oi_1,e;n:{for(var i=0,l=a.length;i<l;){var u=a[i];if(i=i+1|0,P2().a19_1.r(u)){e=!0;break n}}e=!1}return e?t=n.z18_1:t=n.x18_1,t}function bc(n,r){for(var t=xr(),a=r.oi_1,e=0,i=a.length;e<i;){var l=a[e];e=e+1|0,t.f(l)}for(var u=r.pi_1.j();u.k();){var s=u.l(),f=s.jo_1.eh_1;t.f(f)}var _=r.zi_1;if(_!=null){t.f(_);for(var h=r.qi_1.j();h.k();){var c=h.l(),d=c.jo_1.eh_1;t.f(d)}}for(var g=r.cj_1.j();g.k();){var k=g.l(),p=k.wo_1;t.f(p)}for(var m=V(),b=t.j();b.k();){var y=b.l(),B,E=P2().y18_1;(O(E,o0)?E:d1()).r1(y)?B=!1:B=J().zk_1.t1(y)!=null,B&&m.f(y)}var C=m;if(C.m())return j(nj(n,r),n.y18_1);for(var I=(256-n.z18_1.length|0)/3|0,A=n.z18_1.length,q=C.o(),x=Math.min(I,q),M=Wa(n.z18_1,A+w(x,3)|0),P=K7(n.y18_1),L=0,D=dn(C,I).j();D.k();){var R=D.l(),F=L;L=F+1|0;var N=G0(F),W=H2(J().zk_1,R),z=P2().z18_1.length+w(N,3)|0;M[z]=fr(P2(),W,1),M[z+1|0]=fr(P2(),W,.72),M[z+2|0]=fr(P2(),W,1.16),P.r2(R,z)}for(var K=P.u1(),X=V(),U=K.j();U.k();){var $=U.l(),H=J().zk_1.t1($);H==null||X.f(H)}for(var Q=X,Y=Bd(C,I).j();Y.k();){var Z=Y.l(),r1=H2(J().zk_1,Z),n1;n:{var t1=Q.j();if(!t1.k()){n1=null;break n}var T=t1.l();if(!t1.k()){n1=T;break n}var a1=T,i1=J().wn(r1,a1);do{var l1=t1.l(),h1=J().wn(r1,l1);_2(i1,h1)>0&&(T=l1,i1=h1)}while(t1.k());n1=T}var f1=n1;if(f1!=null){var p1=H2(P,f1.eh_1);P.r2(Z,p1)}}return j(M,P)}function fr(n,r,t){return Ol(t,r.oh_1)<<16|Ol(t,r.ph_1)<<8|Ol(t,r.qh_1)}function lt(n,r){this.p1c_1=n,this.q1c_1=r,this.r1c_1=new Int8Array(w(this.p1c_1,this.q1c_1))}v(lt).s1c=function(n){return O7(this.r1c_1,d4(n))},v(lt).t1c=function(n,r,t,a,e){var i=Math.max(0,n),l=this.p1c_1,u=n+t|0,s=Math.min(l,u),f=Math.max(0,r),_=this.q1c_1,h=r+a|0,c=Math.min(_,h);if(i>=s)return G;var d=f;if(d<c)do{var g=d;d=d+1|0,O7(this.r1c_1,d4(e),w(g,this.p1c_1)+i|0,w(g,this.p1c_1)+s|0)}while(d<c)},v(lt).e17=function(n,r,t,a){var e=X1(r-t),i=Math.max(0,e),l=this.q1c_1-1|0,u=X1(r+t)+1|0,s=Math.min(l,u),f=i;if(f<=s)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var d=Math.sqrt(c),g=n-d-.5,k=Math.ceil(g),p=X1(k),m=Math.max(0,p),b=this.p1c_1-1|0,y=n+d-.5,B=Math.floor(y),E=X1(B),C=Math.min(b,E);m<=C&&O7(this.r1c_1,d4(a),w(_,this.p1c_1)+m|0,(w(_,this.p1c_1)+C|0)+1|0)}while(_!==s)},v(lt).u1c=function(n,r,t,a,e){for(var i=n.toString(),l=w(w(i.length,4),a)-a|0,u=r-(l/2|0)|0,s=t-(w(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=A1(i,f);f=f+1|0;var c=P2().b19_1[jr(h,48)],d=0;if(d<5)do{var g=d;d=d+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,A1(c,w(g,3)+p|0)===49&&this.t1c(u+w(p,a)|0,s+w(g,a)|0,a,a,e)}while(k<3)}while(d<5);u=u+w(4,a)|0}};function yc(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function ut(n){this.v1c_1=n}v(ut).ha=function(n,r){return this.v1c_1(n,r)},v(ut).compare=function(n,r){return this.ha(n,r)},v(ut).h2=function(){return this.v1c_1},v(ut).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ut).hashCode=function(){return q1(this.h2())};function Ol(n,r){return L1(X1(r*n),0,255)}function rj(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function st(){Nl=this,this.s18_1=0,this.t18_1=1,this.u18_1=2,this.v18_1=3,this.w18_1=4;var n=this,r=new Int32Array(4+w(J().wk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=J().wk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=G0(i);r[4+w(l,3)|0]=fr(P2(),e,1),r[(4+w(l,3)|0)+1|0]=fr(P2(),e,.72),r[(4+w(l,3)|0)+2|0]=fr(P2(),e,1.16)}n.x18_1=r;for(var u=this,s=jd(Y2(J().wk_1,J().xk_1)),f=m0(S1(s,10),16),_=mn(f),h=s.j();h.k();){var c=h.l(),d=c.qb(),g=c.rb(),k=j(g.eh_1,4+w(d,3)|0);_.r2(k.zb_1,k.ac_1)}u.y18_1=_;for(var p=this,m=Wa(this.x18_1,4+w(J().wk_1.o()+J().xk_1.o()|0,3)|0),b=0,y=J().xk_1.j();y.k();){var B=y.l(),E=b;b=E+1|0;var C=G0(E),I=4+w(J().wk_1.o()+C|0,3)|0;m[I]=fr(P2(),B,1),m[I+1|0]=fr(P2(),B,.72),m[I+2|0]=fr(P2(),B,1.16)}p.z18_1=m;for(var A=this,q=J().xk_1,x=qr(),M=q.j();M.k();){var P=M.l(),L=P.eh_1;x.f(L)}A.a19_1=x;var D=this;D.b19_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}v(st).c19=function(n,r){var t=n.li_1.xj_1.equals(E2()),a=x1().o1c(n),e=(n.mi_1+a[0]|0)+a[2]|0,i=(n.ni_1+a[1]|0)+a[3]|0,l=r/e|0,u=(w(r,5)/6|0)/i|0,s=Math.min(l,u),f;if(t)f=s;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,d=Math.max(3,c),g=t?w(d,6)/5|0:d,k=d/2|0,p=Math.max(4,k),m=new lt(w(e,d)+w(p,2)|0,w(i,g)+w(p,2)|0),b=p+w(a[0],d)|0,y=p+w(a[1],g)|0;m.s1c(0);var B=d/24|0,E=Math.max(1,B),C=bc(this,n),I=C.qb(),A=C.rb(),q=n.zi_1,x;q==null?x=null:x=A.t1(q);var M=x;if(M!=null){for(var P=n.qi_1.j();P.k();){var L=P.l(),D=b+w(L.ko_1,d)|0,R=y+w(L.lo_1,g)|0,F=w(L.mo_1,d),N=w(L.no_1,g),W=A.t1(L.jo_1.eh_1);m.t1c(D,R,F,N,W??M)}var z=n.yi_1;if(z!=null&&!t){var K=0,X=z.length-1|0;if(K<=X)do{var U=K;if(K=K+1|0,z[U]){var $=U%n.mi_1|0,H=U/n.mi_1|0,Q=n.qi_1,Y;n:{for(var Z=Q.j();Z.k();){var r1=Z.l();if($>=r1.ko_1&&$<(r1.ko_1+r1.mo_1|0)&&H>=r1.lo_1&&H<(r1.lo_1+r1.no_1|0)){Y=r1;break n}}Y=null}var n1=Y,t1=b+($+.5)*d,T=y+(H+.5)*g,a1=d*.3,i1;n1==null?i1=null:i1=A.t1(n1.jo_1.eh_1);var l1=i1;m.e17(t1,T,a1,(l1??M)+2|0)}}while(K<=X)}}var h1=x1().n1c(n).j();n:for(;h1.k();){var f1=h1.l(),p1=A.t1(f1.wo_1),b1;if(p1==null)continue n;b1=p1;for(var _1=b1,m1=x1().h11(f1).j();m1.k();){var v1=m1.l(),o1=v1.qb(),c1=v1.rb();m.t1c(b+w(o1,d)|0,y+w(c1,g)|0,d,g,_1)}f1.dp_1<0&&(m.t1c(b+w(f1.xo_1,d)|0,y+w(f1.yo_1,g)|0,w(f1.zo_1,d),E,_1+1|0),m.t1c(b+w(f1.xo_1,d)|0,y+w(f1.yo_1,g)|0,E,w(f1.ap_1,g),_1+1|0))}var z1=n.pi_1.j();n:for(;z1.k();){var w1=z1.l(),T1=A.t1(w1.jo_1.eh_1),N1;if(T1==null)continue n;N1=T1;var I1=N1,C1=b+w(w1.ko_1,d)|0,k1=y+w(w1.lo_1,g)|0,g1=w(w1.mo_1,d),Z1=w(w1.no_1,g);if(j0().b12(w1.io_1,n.li_1)){var M1=C1+g1/2,D1=k1+Z1/2,s0=Math.min(g1,Z1)/2-E;m.e17(M1,D1,s0,I1+1|0);var r0=d/14|0,K1=Math.max(1,r0);m.e17(M1,D1,s0-K1,I1),j0().w1c(w1.io_1,n.li_1)&&m.e17(M1,D1,s0*.58,I1+2|0)}else{m.t1c(C1+E|0,k1+E|0,g1-w(E,2)|0,Z1-w(E,2)|0,I1+1|0);var i0=d/14|0,$1=Math.max(1,i0);if(m.t1c((C1+E|0)+$1|0,(k1+E|0)+$1|0,g1-w(E+$1|0,2)|0,Z1-w(E+$1|0,2)|0,I1),j0().w1c(w1.io_1,n.li_1)&&!t){var a0=0,Q1=w1.no_1;if(a0<Q1)do{var e0=a0;a0=a0+1|0;var V1=0,w0=w1.mo_1;if(V1<w0)do{var c0=V1;V1=V1+1|0,m.e17(C1+(c0+.5)*d,k1+(e0+.5)*g,d*.3,I1+2|0)}while(V1<w0)}while(a0<Q1)}}}return new ze(m.p1c_1,m.q1c_1,I,m.r1c_1)},v(st).x1c=function(n,r,t){return r=r===o?2880:r,t===o?this.c19(n,r):t.c19.call(this,n,r)},v(st).y1c=function(n,r){var t=n.mi_1,a=n.ni_1,e=Math.max(t,a)+3|0,i=r/e|0,l=8192/e|0,u=Math.max(3,l),s=Math.min(14,u),f=L1(i,s,40),_=f>=10,h=_?4:16,c=f/10|0,d=Math.max(1,c),g=f+(f/2|0)|0,k=w(n.mi_1,f)/w(f,4)|0,p=Math.max(1,k),m=((n.wi_1.o()+p|0)-1|0)/p|0,b=w(m,f+6|0)+f|0,y=bc(this,n),B=y.qb(),E=y.rb(),C=new lt((g+w(n.mi_1,f)|0)+f|0,(g+w(n.ni_1,f)|0)+b|0);C.s1c(1);var I=0,A=n.ni_1;if(I<A)do{var q=I;I=I+1|0;var x=0,M=n.mi_1;if(x<M)n:do{var P=x;x=x+1|0;var L=n.yi_1;if((L==null?null:L[w(q,n.mi_1)+P|0])===!0)continue n;var D=n.oi_1[w(q,n.mi_1)+P|0],R=J().zk_1.t1(D),F;if(R==null)continue n;F=R;var N=F,W=g+w(P,f)|0,z=g+w(q,f)|0;if(C.t1c(W,z,f,f,H2(E,D)),_){var K=n.wi_1.t1(D);C.u1c(K??0,W+(f/2|0)|0,z+(f/2|0)|0,d,yc(this,N))}}while(x<M)}while(I<A);var X=0,U=n.mi_1;if(X<=U)do{var $=X;X=X+1|0,C.t1c((g+w($,f)|0)-(($%16|0)===0?1:0)|0,g,($%16|0)===0?3:1,w(n.ni_1,f),($%16|0)===0?2:3)}while($!==U);var H=0,Q=n.ni_1;if(H<=Q)do{var Y=H;H=H+1|0,C.t1c(g,(g+w(Y,f)|0)-((Y%16|0)===0?1:0)|0,w(n.mi_1,f),(Y%16|0)===0?3:1,(Y%16|0)===0?2:3)}while(Y!==Q);var Z=0,r1=n.mi_1;if(Z<r1)do{var n1=Z;Z=Z+1|0,(n1===0||((n1+1|0)%h|0)===0)&&C.u1c(n1+1|0,(g+w(n1,f)|0)+(f/2|0)|0,g/2|0,d,2)}while(Z<r1);var t1=0,T=n.ni_1;if(t1<T)do{var a1=t1;t1=t1+1|0,(a1===0||((a1+1|0)%h|0)===0)&&C.u1c(a1+1|0,g/2|0,(g+w(a1,f)|0)+(f/2|0)|0,d,2)}while(t1<T);for(var i1=(g+w(n.ni_1,f)|0)+(f/2|0)|0,l1=n.wi_1.w1(),h1=rj,f1=new ut(h1),p1=0,b1=I0(l1,f1).j();b1.k();){var _1=b1.l(),m1=p1;p1=m1+1|0;var v1=G0(m1);n:{var o1=_1.p1(),c1=_1.q1(),z1=J().zk_1.t1(o1),w1;if(z1==null)break n;w1=z1;var T1=w1,N1=g+w(w(v1%p|0,f),4)|0,I1=i1+w(v1/p|0,f+6|0)|0;C.t1c(N1,I1,w(f,2),f,H2(E,o1)),C.u1c(c1,N1+f|0,I1+(f/2|0)|0,d,yc(P2(),T1))}}return new ze(C.p1c_1,C.q1c_1,B,C.r1c_1)},v(st).z1c=function(n,r,t){return r=r===o?2880:r,t===o?this.y1c(n,r):t.y1c.call(this,n,r)},v(st).a1d=function(n){return N5.hw(n.l18_1,n.m18_1,n.n18_1,n.o18_1)};var Nl;function P2(){return Nl==null&&new st,Nl}function Dl(n,r,t,a){this.b1d_1=n,this.c1d_1=r,this.d1d_1=t,this.e1d_1=a;var e,i,l=this.c1d_1;if(1<=l&&l<=256){var u=this.d1d_1;i=1<=u?u<=256:!1}else i=!1;if(i?e=this.e1d_1.length===w(this.c1d_1,this.d1d_1):e=!1,!e){var s="Invalid design";throw E1(u1(s))}}function Ea(n){av(n,this),_0(this,Ea)}function vt(n){for(;n.g1d_1<n.f1d_1.length&&Ci(A1(n.f1d_1,n.g1d_1));)n.g1d_1=n.g1d_1+1|0}function zl(n,r,t){if(!bk(n.f1d_1,r,n.g1d_1))throw Z0("Check failed.");return n.g1d_1=n.g1d_1+r.length|0,t}function tj(n){for(var r=n.g1d_1;n.g1d_1<n.f1d_1.length&&(cv(A1(n.f1d_1,n.g1d_1))||o3("+-.eE",A1(n.f1d_1,n.g1d_1)));)n.g1d_1=n.g1d_1+1|0;return Dt(k4(n.f1d_1,r,n.g1d_1))}function jc(n){n.g1d_1=n.g1d_1+1|0;for(var r=L2();;){var t=n.g1d_1;n.g1d_1=t+1|0;var a=A1(n.f1d_1,t);if(a===34)return r.toString();if(a===92){var e=n.g1d_1;n.g1d_1=e+1|0;var i=A1(n.f1d_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(R7(Ii(k4(n.f1d_1,n.g1d_1,n.g1d_1+4|0),16))),n.g1d_1=n.g1d_1+4|0):r.t6(i)}else r.t6(a)}}function aj(n){if(n.h1d_1=n.h1d_1+1|0,!(n.h1d_1<20))throw Z0("Check failed.");n.g1d_1=n.g1d_1+1|0;var r=V();if(vt(n),A1(n.f1d_1,n.g1d_1)===93)return n.g1d_1=n.g1d_1+1|0,n.h1d_1=n.h1d_1-1|0,r;n:for(;;){r.f(n.i1d()),vt(n);var t=n.g1d_1;n.g1d_1=t+1|0;var a=A1(n.f1d_1,t);if(a===44)continue n;if(a===93)return n.h1d_1=n.h1d_1-1|0,r;throw Z0(u1("array"))}}function ej(n){if(n.h1d_1=n.h1d_1+1|0,!(n.h1d_1<20))throw Z0("Check failed.");n.g1d_1=n.g1d_1+1|0;var r=x0();if(vt(n),A1(n.f1d_1,n.g1d_1)===125)return n.g1d_1=n.g1d_1+1|0,n.h1d_1=n.h1d_1-1|0,r;n:for(;;){if(vt(n),A1(n.f1d_1,n.g1d_1)!==34)throw Z0("Check failed.");var t=jc(n);vt(n);var a=n.g1d_1;if(n.g1d_1=a+1|0,A1(n.f1d_1,a)!==58)throw Z0("Check failed.");var e=n.i1d();r.r2(t,e),vt(n);var i=n.g1d_1;n.g1d_1=i+1|0;var l=A1(n.f1d_1,i);if(l===44)continue n;if(l===125)return n.h1d_1=n.h1d_1-1|0,r;throw Z0(u1("object"))}}function Ec(n,r){return n2(r,"; ",o,o,o,o,sj)}function Gl(n,r,t){var a=an("[\\u0000-\\u001F]+").h9(r," "),e=u1(b4(T2(a)?a:d1()));return nn(e,t)}function ij(n,r,t){var a=J().zk_1.t1(r),e;if(a==null)return p7(t);e=a;var i=e,l;n:{var u=t.j();if(!u.k()){l=null;break n}var s=u.l();if(!u.k()){l=s;break n}var f=s,_=J().zk_1.t1(f),h;_==null?h=null:h=J().vn(_.rh_1,_.sh_1,_.th_1,i);var c=h,d=c??34028235e31;do{var g=u.l(),k=J().zk_1.t1(g),p;k==null?p=null:p=J().vn(k.rh_1,k.sh_1,k.th_1,i);var m=p,b=m??34028235e31;_2(d,b)>0&&(s=g,d=b)}while(u.k());l=s}var y=l;return y??p7(t)}function Wl(n,r){for(var t=new r4('"'),a=0,e=r.length;a<e;){var i=A1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):R2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function Bc(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=l!=null&&typeof l=="string"?l:null,f=s==null?null:Wd(s),_,h=f;if((h==null?null:new o4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var d;if(u!=null&&typeof u=="string"){var g=Oe.r19(u),k;g==null?k=null:k=lj(Z4(),g,t);var p=k,m;if(p==null){var b;r:{for(var y=t.j();y.k();){var B=y.l(),E,C=u1(b4(T2(u)?u:d1()));if(Va(B.fh_1,C,!0))E=!0;else{var I=a2().xr(B),A=u1(b4(T2(u)?u:d1()));E=Va(I,A,!0)}if(E){b=B;break r}}b=null}m=b}else m=p;d=m}else if(u!=null&&typeof u=="number"){var q;r:{for(var x=t.j();x.k();){var M=x.l();if(M.eh_1===X1(u)){q=M;break r}}q=null}d=q}else d=null;var P=d,L;if(P==null)continue n;L=P;var D=L,R=new o4(c),F=D.eh_1;a.r2(R,F)}}function lj(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,l;n:{for(var u=t.j();u.k();){var s=u.l();if(s.oh_1===a&&s.ph_1===e&&s.qh_1===i){l=s;break n}}l=null}var f=l;if(f!=null)return f;var _=Z3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var d=c.l();if(!c.k()){h=d;break n}var g=d,k=J().vn(_[0],_[1],_[2],g);do{var p=c.l(),m=J().vn(_[0],_[1],_[2],p);_2(k,m)>0&&(d=p,k=m)}while(c.k());h=d}var b=h;return b??J().al_1}function uj(n,r,t,a,e,i){for(var l=m2(r.o(),512),u=dn(r,l),s=y1(S1(u,10)),f=u.j();f.k();){var _=f.l(),h=_.length;s.f(h)}var c=new We(s),d=Ua(c).w1(),g;n:{var k=d.j();if(!k.k()){g=null;break n}var p=k.l();if(!k.k()){g=p;break n}var m=p.q1();do{var b=k.l(),y=b.q1();_2(m,y)<0&&(p=b,m=y)}while(k.k());g=p}for(var B=g,E=L1(t2(B).p1(),1,512),C=y0(),I=dn(r,l).j();I.k();)for(var A=I.l(),q=0;q<B1(A);){var x=U2(A,q);q=q+1|0;var M=e.t1(new o4(x));if(M!=null){var P=C.t1(M),L=(P??0)+1|0;C.r2(M,L)}}var D=C.w1(),R;n:{var F=D.j();if(!F.k()){R=null;break n}var N=F.l();if(!F.k()){R=N;break n}var W=N.q1();do{var z=F.l(),K=z.q1();_2(W,K)<0&&(N=z,W=K)}while(F.k());R=N}for(var X=R,U=X==null?null:X.p1(),$=U??Cd(e.v1()),H=$??J2(i).eh_1,Q=0,Y=w(t,a),Z=new Int32Array(Y);Q<Y;){var r1=Q,n1=r1%t|0,t1=r1/t|0,T=r.n(m2(w(t1,l)/a|0,l-1|0)),a1=w(n1,E)/t|0,i1;if(a1<T.length){var l1=e.t1(new o4(A1(T,a1)));i1=l1??H}else i1=H;Z[r1]=i1,Q=Q+1|0}return Z}function Ul(n,r){this.f1d_1=n,this.g1d_1=r,this.h1d_1=0}v(Ul).i1d=function(){if(vt(this),this.g1d_1>=this.f1d_1.length)throw Z0(u1("end"));var n=A1(this.f1d_1,this.g1d_1);return n===123?ej(this):n===91?aj(this):n===34?jc(this):n===116?zl(this,"true",!0):n===102?zl(this,"false",!1):n===110?zl(this,"null",null):tj(this)};function ft(n){this.j1d_1=n}v(ft).ha=function(n,r){return this.j1d_1(n,r)},v(ft).compare=function(n,r){return this.ha(n,r)},v(ft).h2=function(){return this.j1d_1},v(ft).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ft).hashCode=function(){return q1(this.h2())};function sj(n){return Z4().p1d(n)+" "+a2().xr(n)}function Ge(n){this.q1d_1=n}v(Ge).p2=function(){return this.q1d_1.j()},v(Ge).rq=function(n){return n},v(Ge).q2=function(n){return this.rq(n)};function vj(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function We(n){this.r1d_1=n}v(We).p2=function(){return this.r1d_1.j()},v(We).rq=function(n){return n},v(We).q2=function(n){return this.rq(n)};function or(){Xl=this,this.k1d_1=400,this.l1d_1=300,this.m1d_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.n1d_1=126,this.o1d_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}v(or).s1d=function(n){for(var r=j0().ln(j0().kn(n),n),t=j0().jn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.f(i)}var l;if(a.m()){var u=j0().nn(n);l=u??j0().jn(n)}else l=a;for(var s=l,f=V(),_=s.j();_.k();){var h=_.l();n.ak_1.r(h.eh_1)||f.f(h)}var c;return f.m()?c=s:c=f,c},v(or).p1d=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+En(g6(r,16),6,48).toUpperCase()},v(or).t1d=function(n,r,t,a){return"Design: "+Gl(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+Ec(this,a)+"."},v(or).u1d=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+Gl(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+Ec(this,e)+".")},v(or).v1d=function(n,r,t,a){if(a.length!==w(r,t)){var e="Invalid grid";throw E1(u1(e))}for(var i=hu(a),l=new Ge(i),u=Ua(l).w1(),s=vj,f=new ft(s),_=I0(u,f),h=y1(S1(_,10)),c=_.j();c.k();){var d=c.l(),g=d.p1();h.f(g)}for(var k=h,p=y0(),m=0,b=k.j();b.k();){var y=b.l(),B=m;m=B+1|0;var E=G0(B),C=new o4(E<89?A1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",E):H2(p,ij(Z4(),y,p.u1())).a1_1);p.r2(y,C)}var I=L2();I.s6('{"name":').s6(Wl(this,nn(n,60))).s6(',"palette":{');for(var A=p.w1(),q=V(),x=A.j();x.k();){var M=x.l(),P=p.w1(),L;n:{for(var D=P.j();D.k();){var R=D.l();if(R.q1().equals(M.q1())){L=R;break n}}throw s2("Collection contains no element matching the predicate.")}L.p1()===M.p1()&&q.f(M)}for(var F=0,N=q.j();N.k();){var W=N.l(),z=F;F=z+1|0;var K=G0(z),X=W.p1(),U=W.q1().a1_1;K>0&&I.t6(44);var $=J().zk_1.t1(X),H=$??J().al_1;I.s6(Wl(Z4(),Z2(U))).t6(58).s6(Wl(Z4(),Z4().p1d(H)))}I.s6('},"rows":[');var Q=0;if(Q<t)do{var Y=Q;Q=Q+1|0,Y>0&&I.t6(44),I.t6(34);var Z=0;if(Z<r)do{var r1=Z;Z=Z+1|0,I.t6(H2(p,a[w(Y,r)+r1|0]).a1_1)}while(Z<r);I.t6(34)}while(Q<t);return I.s6("]}").toString()},v(or).w1d=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var l="Invalid size";throw E1(u1(l))}if(!(e==null||e.length===w(r,t))){var u="Invalid grid";throw E1(u1(u))}var s;a.m()?s=J().wk_1:s=a;var f=s,_=this.x1d(n),h;if(_==null)throw new Ea("The AI didn't return a design. Try again or reword it.");h=_;var c=h,d=x0(),g;i==null?g=null:g=this.x1d(i);var k=g,p=k==null?null:k.t1("palette"),m=p!=null&&O(p,o0)?p:null;m==null||Bc(Z4(),m,f,d);var b=c.t1("palette"),y=b!=null&&O(b,o0)?b:null;y==null||Bc(Z4(),y,f,d);var B=c.t1("name"),E=B!=null&&typeof B=="string"?B:null,C;E==null?C=null:C=Gl(Z4(),E,60);var I=C,A=I??"",q=c.t1("rows"),x=q!=null&&O(q,i2)?q:null,M;if(x==null)M=null;else{for(var P=V(),L=x.j();L.k();){var D=L.l(),R=D!=null&&typeof D=="string"?D:null;R==null||P.f(R)}M=P}var F=M,N;if(F==null)N=null;else{for(var W=V(),z=F.j();z.k();){var K=z.l();B1(K)>0&&W.f(K)}N=W}var X=N,U=c.t1("patches"),$=U!=null&&O(U,i2)?U:null;if(!(X==null||X.m())){if(d.m())throw new Ea("The AI's design had no colors.");return new Dl(A,r,t,uj(this,X,r,t,d,f))}if(e!=null&&$!=null){var H=e.slice(),Q=0,Y=dn($,400).j();n:for(;Y.k();){var Z=Y.l(),r1=Z!=null&&O(Z,o0)?Z:null,n1;if(r1==null)continue n;n1=r1;var t1=n1,T=(O(t1,o0)?t1:d1()).t1("x"),a1=T!=null&&typeof T=="number"?T:null,i1=a1==null?null:X1(a1),l1;if(i1==null)continue n;l1=i1;var h1=l1,f1=(O(t1,o0)?t1:d1()).t1("y"),p1=f1!=null&&typeof f1=="number"?f1:null,b1=p1==null?null:X1(p1),_1;if(b1==null)continue n;_1=b1;var m1=_1,v1=(O(t1,o0)?t1:d1()).t1("rows"),o1=v1!=null&&O(v1,i2)?v1:null,c1;if(o1==null)c1=null;else{for(var z1=V(),w1=o1.j();w1.k();){var T1=w1.l(),N1=T1!=null&&typeof T1=="string"?T1:null;N1==null||z1.f(N1)}c1=z1}var I1=c1,C1;if(I1==null)continue n;C1=I1;for(var k1=C1,g1=0,Z1=dn(k1,t).j();Z1.k();){var M1=Z1.l(),D1=g1;g1=D1+1|0;var s0=G0(D1);r:{var r0=m1+s0|0;if(!(0<=r0&&r0<t))break r;for(var K1=0,i0=nn(M1,r),$1=0;$1<B1(i0);){var a0=U2(i0,$1);$1=$1+1|0;var Q1=K1;K1=Q1+1|0;var e0=h1+Q1|0,V1=d.t1(new o4(a0));0<=e0&&e0<r&&a0!==126&&V1!=null&&(H[w(r0,r)+e0|0]=V1,Q=Q+1|0)}}}}if(Q===0)throw new Ea("The AI didn't change anything. Try describing the change differently.");return new Dl(A,r,t,H)}throw new Ea("The AI's answer had no rows to build.")},v(or).x1d=function(n){if(n.length>6e5)return null;var r=le(n,123);if(r<0)return null;var t;try{var a=new Ul(n,r).i1d(),e=a!=null&&O(a,o0)?a:null;t=e}catch(s){var i;if(s instanceof Error){var l=s;i=ff(l)}else throw s;t=i}var u=t;return uf(u)?null:u};var Xl;function Z4(){return Xl==null&&new or,Xl}function Ba(n,r,t){this.y1d_1=n,this.z1d_1=r,this.a1e_1=t}v(Ba).toString=function(){return"Grid(cols="+this.y1d_1+", rows="+this.z1d_1+", side="+this.a1e_1+")"},v(Ba).hashCode=function(){var n=this.y1d_1;return n=w(n,31)+this.z1d_1|0,n=w(n,31)+this.a1e_1|0,n},v(Ba).equals=function(n){return this===n?!0:!(!(n instanceof Ba)||this.y1d_1!==n.y1d_1||this.z1d_1!==n.z1d_1||this.a1e_1!==n.a1e_1)};function Ue(n,r,t,a,e,i){a=a===o?h0():a,e=e===o?1:e,i=i===o?16:i,this.dm_1=n,this.em_1=r,this.fm_1=t,this.gm_1=a,this.hm_1=e,this.im_1=i}v(Ue).pq=function(n,r){var t=q2(this.gm_1,w(r,this.hm_1)+n|0);return t??this.dm_1},v(Ue).jm=function(n,r){return this.pq((n%r|0)/this.im_1|0,(n/r|0)/this.im_1|0)};function Vr(n){this.b1e_1=n}v(Vr).ha=function(n,r){return this.b1e_1(n,r)},v(Vr).compare=function(n,r){return this.ha(n,r)},v(Vr).h2=function(){return this.b1e_1},v(Vr).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Vr).hashCode=function(){return q1(this.h2())};function Xe(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[w(e,n)+a|0])!==!0:i=!1,i}function fj(n,r){var t=n.q1(),a=r.q1();return u0(t,a)}function oj(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=u0(i,l)}return e}}function ot(){Hl=this,this.xl_1=J1([11,1,86,85,2,69,6,36,7,5,3,88]),this.yl_1=J1([11,86,1,6,7,2]),this.zl_1=J1([86,1,2,3,5,6,7,9,36]),this.am_1=Vn(Y2(Y2(this.xl_1,this.yl_1),this.zl_1)),this.bm_1=256}v(ot).c1e=function(n){return n.equals(Cn())||n.co()!=null},v(ot).r11=function(n){switch(n.y1_1){case 0:return this.xl_1;case 2:return this.yl_1;case 4:return this.zl_1;default:return h0()}},v(ot).d1e=function(n,r,t){if(!this.c1e(n))return null;var a=n.co(),e=a??16,i=((r+e|0)-1|0)/e|0,l=Math.max(1,i),u=((t+e|0)-1|0)/e|0,s=Math.max(1,u);return new Ba(l,s,e)},v(ot).cm=function(n,r,t,a,e,i){if(!this.c1e(e))return null;var l=this.r11(e),u=a.jk_1.ol_1,s;if(u==null)s=null;else{var f;l.r(u)?f=u:f=null,s=f}var _=s,h=_??this.e1e(n,r,t,l,i),c=t2(this.d1e(e,r,t)),d=a.jk_1.ql_1,g=w(c.y1d_1,c.z1d_1),k=y1(g),p=0;if(p<g)do{var m=p;p=p+1|0;var b=d.o()===g&&l.r(d.n(m))?d.n(m):h;k.f(b)}while(p<g);var y=k,B=new Ue(h,null,0,y,c.y1d_1,c.a1e_1);if(!a.jk_1.pl_1)return B;for(var E={_v:0},C=0,I=n.length,A=Er(I);C<I;){var q=C,x;(i==null?null:i[q])!==!0?x=n[q]===B.jm(q,r):x=!1;var M=x;M&&(E._v=E._v+1|0),A[q]=M,C=C+1|0}var P=A;return new Ue(h,E._v>0?P:null,E._v,y,c.y1d_1,c.a1e_1)},v(ot).e1e=function(n,r,t,a,e){if(a.m())return J().al_1.eh_1;var i=y0(),l=0,u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!Xe(r,t,e,_,s))continue n;var h=!Xe(r,t,e,_-1|0,s)||!Xe(r,t,e,_+1|0,s)||!Xe(r,t,e,_,s-1|0)||!Xe(r,t,e,_,s+1|0);if(!h)continue n;l=l+1|0;var c=n[w(s,r)+_|0],d=i.t1(c),g=(d??0)+1|0;i.r2(c,g)}while(f<r)}while(u<t);if(l===0)return J2(a);var k=i.w1(),p=fj,m=new Vr(p),b=oj(m),y=new Vr(b),B=t2(g7(k,y)).p1();if(a.r(B))return B;var E;n:{var C=a.j();if(!C.k()){E=null;break n}var I=C.l();if(!C.k()){E=I;break n}var A=I,q=i.t1(A),x=q??0;do{var M=C.l(),P=i.t1(M),L=P??0;_2(x,L)<0&&(I=M,x=L)}while(C.k());E=I}var D=t2(E),R=i.t1(D);if(w(R??0,4)>=l)return D;var F=J().zk_1.t1(B),N;if(F==null)return J2(a);N=F;var W=N,z;n:{var K=a.j();if(!K.k()){z=null;break n}var X=K.l();if(!K.k()){z=X;break n}var U=X,$=J().zk_1.t1(U),H;$==null?H=null:H=J().wn(W,$);var Q=H,Y=Q??34028235e31;do{var Z=K.l(),r1=J().zk_1.t1(Z),n1;r1==null?n1=null:n1=J().wn(W,r1);var t1=n1,T=t1??34028235e31;_2(Y,T)>0&&(X=Z,Y=T)}while(K.k());z=X}return t2(z)};var Hl;function _r(){return Hl==null&&new ot,Hl}var Cc;function n6(){if(Cc)return G;Cc=!0,Ic=new _t("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),qc=new _t("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),Ac=new _t("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),xc=new _t("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),Mc=new _t("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),Pc=new _t("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var Ic,qc,Ac,xc,Mc,Pc;function _j(){return n6(),[dj(),wj(),Lc(),gj(),kj(),pj()]}function hj(){return n6(),Kl==null&&(Kl=m4(_j())),Kl}var Kl;function _t(n,r,t,a,e,i){W1.call(this,n,r),this.h1e_1=t,this.i1e_1=a,this.j1e_1=e,this.k1e_1=i}function ht(){}v(ht).l1e=function(n,r){for(var t=L2(),a=0,e=n.length;a<e;){var i=A1(n,a);a=a+1|0;var l=D2(i),u=l<32||(127<=l?l<=159:!1)||l===8232||l===8233||(8234<=l?l<=8238:!1)||(8294<=l?l<=8297:!1)||l===65279||cp(i);t.t6(u?32:i)}var s=t.toString(),f=u1(b4(T2(s)?s:d1())),_=an("\\s+").h9(f," "),h=nn(_,60),c=u1(b4(T2(h)?h:d1())),d;return B1(c)===0?d=r:d=c,d},v(ht).q18=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.l1e(n,r):t.l1e.call(this,n,r)},v(ht).m1e=function(n){var r=this.q18(n).toLowerCase(),t=an("[^a-z0-9]+").h9(r,"_"),a=L9(nn(L9(t,_4([95])),32),_4([95])),e;return B1(a)===0?e="studcraft_mosaic":e=a,e},v(ht).n1e=function(n,r,t){return this.m1e(n)+"_"+r.mi_1+"x"+r.ni_1+"_"+t.i1e_1+"."+t.j1e_1},v(ht).o1e=function(n){for(var r=this.q18(n),t=y1(B1(r)),a=0;a<B1(r);){var e=U2(r,a);a=a+1|0;var i,l=D2(e);32<=l&&l<=126?i=e:i=63;var u=new o4(i);t.f(u)}return"StudCraft mosaic: "+n2(t,"")};var b3;function LI(){return b3}function Sc(n,r){return r.li_1.xj_1.equals(E2())}function i7(n,r,t){return w(t-r.mi_1|0,10)}function l7(n,r,t){return w(r.ni_1-t|0,10)}function J0(n,r,t){r.s6(t).s6(`\r
`)}function He(n,r,t,a){J0(n,r,"0 FILE "+t),J0(n,r,"0 "+b3.o1e(a)),J0(n,r,"0 Name: "+t),J0(n,r,"0 Author: StudCraft")}function Rc(n,r,t){for(var a=t.qi_1.j();a.k();){var e=a.l();J0(t0,r,t0.p1e(t,e))}for(var i=t.ri_1.j();i.k();){var l=i.l();J0(t0,r,t0.q1e(t,l))}}function ct(n){this.r1e_1=n}v(ct).ha=function(n,r){return this.r1e_1(n,r)},v(ct).compare=function(n,r){return this.ha(n,r)},v(ct).h2=function(){return this.r1e_1},v(ct).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ct).hashCode=function(){return q1(this.h2())};function Tc(n){var r=w(X1(n)/16|0,16);return r+L1(X1(n-r+.5),3,13)|0}function cj(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function y3(){this.n16_1="1 0 0 0 1 0 0 0 1",this.o16_1="0 0 1 0 1 0 -1 0 0",this.p16_1=8,this.q16_1=26,this.r16_1=24}v(y3).s16=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.jj_1+".dat"}},v(y3).s1e=function(n,r){var t=a2().b18(r.jo_1.eh_1),a=i7(this,n,w(2,r.ko_1)+r.mo_1|0),e=j0().t1e(r.io_1,n.li_1);if(Sc(this,n))return"1 "+t+" "+a+" "+w(-((n.ni_1-1|0)-r.lo_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=l7(this,n,w(2,r.lo_1)+r.no_1|0),l=r.no_1>r.mo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+l+" "+e},v(y3).p1e=function(n,r){var t;switch(r.io_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=i7(this,n,w(2,r.ko_1+t|0)),e=l7(this,n,w(2,r.lo_1+t|0));return"1 "+a2().b18(r.jo_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.s16(r.io_1)},v(y3).q1e=function(n,r){var t=a2().b18(11),a;return r.mu_1?a="1 "+t+" "+i7(this,n,w(2,Tc(r.ku_1)))+" 26 "+l7(this,n,w(2,X1(r.lu_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+i7(this,n,w(2,X1(r.ku_1)))+" 26 "+l7(this,n,w(2,Tc(r.lu_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},v(y3).u1e=function(n,r,t){var a=L2();He(t0,a,t,n),r.qi_1.m()||(Rc(t0,a,r),J0(t0,a,"0 STEP"));var e;if(Sc(t0,r)){for(var i=r.cj_1,l=V(),u=i.j();u.k();){var s=u.l();s.cp_1===0&&l.f(s)}e=l}else e=h0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();J0(t0,a,x1().m1c(r,h))}J0(t0,a,"0 STEP")}var c=Ss(r.pi_1.o()),d=r.ti_1.j();n:for(;d.k();){var g=d.l();if(g.dq_1)continue n;for(var k=g.eq_1,p=V(),m=k.j();m.k();){var b=m.l();b.oo_1>=1&&c.f(b.ho_1)&&p.f(b)}var y=p;if(y.m())continue n;for(var B=y.j();B.k();){var E=B.l();J0(t0,a,t0.s1e(r,E))}J0(t0,a,"0 STEP")}for(var C=r.pi_1,I=V(),A=C.j();A.k();){var q=A.l();c.f(q.ho_1)&&I.f(q)}var x=I;if(!x.m()){for(var M=x.j();M.k();){var P=M.l();J0(t0,a,t0.s1e(r,P))}J0(t0,a,"0 STEP")}for(var L=Id(r.cj_1,Vn(f)),D=x0(),R=L.j();R.k();){var F=R.l(),N=F.cp_1,W=D.t1(N),z;if(W==null){var K=V();D.r2(N,K),z=K}else z=W;var X=z;X.f(F)}for(var U=D.w1(),$=cj,H=new ct($),Q=I0(U,H).j();Q.k();){for(var Y=Q.l().q1(),Z=Y.j();Z.k();){var r1=Z.l();J0(t0,a,x1().m1c(r,r1))}J0(t0,a,"0 STEP")}return J0(t0,a,"0 NOFILE"),a.toString()},v(y3).v1e=function(n,r,t,a){return t=t===o?b3.m1e(n)+".ldr":t,a===o?this.u1e(n,r,t):a.u1e.call(this,n,r,t)},v(y3).w1e=function(n,r){var t=L2(),a=b3.m1e(n)+".mpd";He(t0,t,a,n),r.qi_1.m()||(J0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),J0(t0,t,"0 STEP")),J0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),J0(t0,t,"0 STEP"),r.cj_1.m()||(J0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),J0(t0,t,"0 STEP")),J0(t0,t,"0 NOFILE"),r.qi_1.m()||(He(t0,t,"backing_frame.ldr",n+" backing"),Rc(t0,t,r),J0(t0,t,"0 NOFILE")),He(t0,t,"mosaic_surface.ldr",n+" surface");for(var e=r.pi_1.j();e.k();){var i=e.l();J0(t0,t,t0.s1e(r,i))}if(J0(t0,t,"0 NOFILE"),!r.cj_1.m()){He(t0,t,"mosaic_frame.ldr",n+" frame");for(var l=r.cj_1.j();l.k();){var u=l.l();J0(t0,t,x1().m1c(r,u))}J0(t0,t,"0 NOFILE")}return t.toString()},v(y3).x1e=function(n){return((n.pi_1.o()+n.qi_1.o()|0)+n.ri_1.o()|0)+n.cj_1.o()|0};var t0;function FI(){return t0}function $l(){}v($l).p18=function(n,r){var t=new Int8Array([-17,-69,-65]),a=Gt(t0.u1e(n,r,b3.m1e(n)+".io")),e=rs([t,a]),i='{"version":"2.26.10_1","total_parts":'+t0.x1e(r)+',"parts_db_version":200}';return F5.gw(J1([j("model.ldr",e),j("thumbnail.png",P2().a1d(P2().c19(r,512))),j("errorPartList.err",Gt("[]")),j(".info",Gt(i))]))};var Jl;function OI(){return Jl}function u7(){}v(u7).n1e=function(n,r,t){return b3.n1e(n,r,t)},v(u7).y1e=function(n,r,t){var a;switch(t.y1_1){case 0:a=P2().a1d(P2().x1c(r));break;case 1:a=P2().a1d(P2().z1c(r));break;case 2:a=y4().p18(n,r);break;case 3:a=Jl.p18(n,r);break;case 4:a=Gt(t0.v1e(n,r));break;case 5:a=Gt(t0.w1e(n,r));break;default:Tn();break}return a};var Ke;function NI(){return Ke}function dj(){return n6(),Ic}function wj(){return n6(),qc}function Lc(){return n6(),Ac}function gj(){return n6(),xc}function kj(){return n6(),Mc}function pj(){return n6(),Pc}function $e(n,r,t,a,e,i,l,u){this.h19_1=n,this.i19_1=r,this.j19_1=t,this.k19_1=a,this.l19_1=e,this.m19_1=i,this.n19_1=l,this.o19_1=u}function Fc(){Yl=this,this.z1e_1=an("pr\\d|pat\\d")}var Yl;function Oc(){return Yl==null&&new Fc,Yl}function Je(n,r,t,a,e,i){Oc(),this.a1f_1=n,this.b1f_1=r,this.c1f_1=t,this.d1f_1=a,this.e1f_1=e,this.f1f_1=i}v(Je).g1f=function(){return Oc().z1e_1.e9(this.a1f_1)||$0(this.d1f_1," Print",!0)||$0(this.d1f_1,"Pattern",!0)},v(Je).h1f=function(){return T4().p1f(this.d1f_1)};function Ca(n,r){var t=_9(_9(_9(r,9,32),10,32),13,32),a=u1(b4(T2(t)?t:d1()));return nn(a,200)}function mj(n,r){var t=g6(r&16777215,16).toUpperCase();return En(t,6,48)}function Zl(){Ql=this,this.q1f_1="StudCraft Rebrickable catalog 1",this.r1f_1=2e4,this.s1f_1=2e3,this.t1f_1=an("[A-Za-z0-9.\\-]{1,40}")}v(Zl).u1f=function(n){var r;if(n==null||B1(n)===0?r=!0:r=!s3(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",l=Ld(F9(n),1).j();n:for(;l.k();){var u=l.l();if(B1(u)===0)continue n;var s=Gn(u,_4([9]));switch(s.n(0)){case"S":if(s.o()!==3)return null;e=s.n(1),i=s.n(2);break;case"C":if(s.o()!==9||t.o()>=2e3)return null;var f=Q0(s.n(1)),_;if(f==null)return null;_=f;var h=_,c=Q0(s.n(2)),d;if(c==null)d=null;else{var g;1<=c&&c<=99999?g=c:g=null,d=g}var k=d,p;if(k==null)return null;p=k;var m=p,b,y=s.n(3);if(B1(y)===0)b=null;else{var B=Q0(s.n(3)),E;if(B==null)return null;E=B,b=E}var C=b,I=s.n(4),A;I.length===6?A=I:A=null;var q=A,x=q==null?null:Zi(q,16),M;if(x==null)return null;M=x;var P=M,L=s.n(5)==="1",D=Q0(s.n(6)),R;if(D==null)return null;R=D;var F=new $e(h,m,C,P,L,R,s.n(7),s.n(8));t.f(F);break;case"P":if(s.o()!==7||a.o()>=2e4||!this.t1f_1.d9(s.n(1))||!this.t1f_1.d9(s.n(2))||!this.t1f_1.d9(s.n(3)))return null;var N,W=s.n(6);if(B1(W)===0)N=new Int32Array(0);else{for(var z=Gn(s.n(6),_4([44])),K=y1(S1(z,10)),X=z.j();X.k();){var U=X.l(),$=Q0(U),H;if($==null)return null;H=$;var Q=H;K.f(Q)}N=La(K)}var Y=N,Z=new Je(s.n(1),s.n(2),s.n(3),s.n(5),s.n(4),Y);a.f(Z);break;default:return null}}return a.m()?null:new hr(t,a,e,i)};var Ql;function j3(){return Ql==null&&new Zl,Ql}function bj(n){return n.g1f()}function yj(n){return-n.f1f_1.length|0}function jj(n){return n.d1f_1}function Ej(n){return n.a1f_1}function Bj(n){return function(){for(var r=n.w1f_1,t=V(),a=r.j();a.k();){var e=a.l();e.h1f()&&t.f(e)}var i=t,l=bj,u=yj,s=jj;return I0(i,v3([l,u,s,Ej]))}}function Cj(){return za(function(n){return n.d1g()},1,0,1)}function hr(n,r,t,a){j3(),this.v1f_1=n,this.w1f_1=r,this.x1f_1=t,this.y1f_1=a;for(var e=this,i=this.w1f_1,l=m0(S1(i,10),16),u=mn(l),s=i.j();s.k();){var f=s.l(),_=f.a1f_1;u.r2(_,f)}e.z1f_1=u;for(var h=this,c=y0(),d=this.w1f_1.j();d.k();){var g=d.l(),k=g.b1f_1;if(!(O(c,o0)?c:d1()).r1(k)){var p=g.b1f_1;c.r2(p,g)}}h.a1g_1=c;for(var m=this,b=this.v1f_1,y=m0(S1(b,10),16),B=mn(y),E=b.j();E.k();){var C=E.l(),I=C.i19_1;B.r2(I,C)}m.b1g_1=B;var A=this;A.c1g_1=ji(Bj(this))}v(hr).e1g=function(n){var r=this.z1f_1.t1(n);return r??this.a1g_1.t1(n)},v(hr).g19=function(n){return this.b1g_1.t1(n)},v(hr).d1g=function(){var n=this.c1g_1,r=Ja;return si("studChoices",1,r,Cj(),null),n.q1()},v(hr).f1g=function(){return this.v1f_1.m()&&this.x1f_1==="BrickCraft"},v(hr).g1g=function(){var n;if(this.f1g()){var r=this.w1f_1,t;n:{var a;if(O(r,P1)?a=r.m():a=!1,a){t=0;break n}for(var e=0,i=r.j();i.k();){var l=i.l();l.h1f()&&(e=e+1|0,q4(e))}t=e}n=""+t+" 1x1 elements built in, with the colors each is made in (Rebrickable data, "+this.y1f_1+")"}else{var u=this.w1f_1,s;n:{var f;if(O(u,P1)?f=u.m():f=!1,f){s=0;break n}for(var _=0,h=u.j();h.k();){var c=h.l();c.h1f()&&(_=_+1|0,q4(_))}s=_}n=""+s+" 1x1 elements, "+this.v1f_1.o()+" colors, from "+this.x1f_1+" ("+this.y1f_1+")"}return n},v(hr).vx=function(){var n=L2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6(Ca(j3(),this.x1f_1)).t6(9).s6(Ca(j3(),this.y1f_1)).t6(10);for(var r=this.v1f_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.h19_1).t6(9).q8(t.i19_1).t6(9),e=t.j19_1;a.r6(e??"").t6(9).s6(mj(j3(),t.k19_1)).t6(9).q8(t.l19_1?1:0).t6(9).q8(t.m19_1).t6(9).s6(Ca(j3(),t.n19_1)).t6(9).s6(Ca(j3(),t.o19_1)).t6(10)}for(var i=this.w1f_1.j();i.k();){var l=i.l();n.s6("P	").s6(l.a1f_1).t6(9).s6(l.b1f_1).t6(9).s6(l.c1f_1).t6(9).s6(Ca(j3(),l.e1f_1)).t6(9).s6(Ca(j3(),l.d1f_1)).t6(9).s6(cu(l.f1f_1,",")).t6(10)}return n.toString()};function Nc(n,r){var t=R9(R9(r,47),92).toLowerCase();return Qv(t,".gz")}function Ij(n,r){var t=u1(b4(T2(r)?r:d1())),a=Qv(T9(t,"["),"]"),e=Ta(kp(a,['", "','","'])),i=e??"",l=u1(b4(T2(i)?i:d1())),u=L9(l,_4([34]));return nn(u,80)}function Dc(n,r,t,a){this.h1g_1=n,this.i1g_1=r,this.j1g_1=t,this.k1g_1=a}function zc(n,r){this.l1g_1=n,this.m1g_1=r}function Vl(){nu=this,this.i1f_1=j9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.j1f_1=an("[A-Za-z0-9.\\-]{1,40}"),this.k1f_1=an("(\\d+) x (\\d+)"),this.l1f_1=J1(["Duplo","Sticker","Non-LEGO"]),this.m1f_1=j9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.n1f_1=te([j("6141","4073"),j("3070b","3070")]),this.o1f_1=te([j("98138","Tile Round 1 x 1"),j("6141","Plate Round 1 x 1"),j("3024","Plate 1 x 1"),j("3070b","Tile 1 x 1 with Groove"),j("3023","Plate 1 x 2"),j("3022","Plate 2 x 2"),j("3710","Plate 1 x 4"),j("3020","Plate 2 x 4"),j("3005","Brick 1 x 1"),j("3004","Brick 1 x 2"),j("3622","Brick 1 x 3"),j("3010","Brick 1 x 4")])}v(Vl).p1f=function(n){var r=this.k1f_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var nu;function T4(){return nu==null&&new Vl,nu}function dt(n){this.n1g_1=n}v(dt).ha=function(n,r){return this.n1g_1(n,r)},v(dt).compare=function(n,r){return this.ha(n,r)},v(dt).h2=function(){return this.n1g_1},v(dt).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(dt).hashCode=function(){return q1(this.h2())};function F2(n,r){return n.n1(r)}function Ia(n,r){for(;n.k();){var t=n.l();n8(t)||r(s7.o1g(t))}}function qj(n,r,t){return function(a){var e=q2(a,n),i;e==null?i=null:i=u1(b4(T2(e)?e:d1()));var l=i,u=l??"",s=q2(a,r),f;s==null?f=null:f=u1(b4(T2(s)?s:d1()));var _=f,h=_==null?null:Q0(_),c;if(h==null)return G;c=h;var d=c,g;if(T4().j1f_1.d9(u)){var k=t.y1g_1,p=k.t1(u),m;if(p==null){var b=qr();k.r2(u,b),m=b}else m=p;m.f(d),g=G}return G}}function Aj(n,r,t,a,e,i){return function(l){var u=q2(l,n),s=u==null?null:Q0(u),f;if(s==null)return G;f=s;var _=f,h=q2(l,r),c;h==null?c=null:c=u1(b4(T2(h)?h:d1()));var d=c,g;if(d==null)g=null;else{var k;d.length===6?k=d:k=null,g=k}var p=g,m=p==null?null:Zi(p,16),b;if(m==null)return G;b=m;var y=b,B=t.p1g_1,E=q2(l,a),C=(E==null?null:Va(E,"true",!0))===!0,I=q2(l,e),A=I==null?null:Q0(I),q=A??0,x=q2(l,i),M=x??"",P=new Dc(y,C,q,nn(M,80));return B.r2(_,P),G}}function xj(n,r,t,a,e,i){return function(l){var u;if(n>=0&&!Va(q2(l,n),"true",!0))return G;var s=q2(l,r),f=s==null?null:Q0(s),_;if(f==null)return G;_=f;var h=_,c=q2(l,t),d=c==null?null:Q0(c),g;if(d==null)return G;g=d;var k=g,p=q2(l,a),m;if(p==="BL"){var b,y=e.q1g_1;if(!(O(y,o0)?y:d1()).r1(h)){e.q1g_1.r2(h,k);var B=e.r1g_1,E=T4(),C=q2(l,i),I=C??"",A=Ij(E,I);B.r2(h,A),b=G}m=b}else if(p==="LD"){var q,x=e.s1g_1;(O(x,o0)?x:d1()).r1(h)||(e.s1g_1.r2(h,k),q=G),m=q}return G}}function Mj(n,r,t,a){return function(e){var i=q2(e,n),l=i??"",u=q2(e,r),s=u??"",f;if(T4().j1f_1.d9(l)&&(T4().p1f(s)||T4().m1f_1.r(l))){var _=t.t1g_1,h=new zc(nn(s,160),"");_.r2(l,h);var c=q2(e,a);c==null||t.u1g_1.r2(l,c),f=G}return G}}function Pj(n,r,t){return function(a){var e=n.v1g_1,i=q2(a,r),l=i??"",u=q2(a,t),s=u??"";return e.r2(l,s),G}}function Sj(n,r,t,a,e){return function(i){var l;if(n>=0&&!Va(q2(i,n),"true",!0))return G;var u=q2(i,r),s=u??"",f=q2(i,t),_=f??"",h;if(!T4().j1f_1.d9(_))return G;var c=q2(i,a),d;if(c==="BL"){var g,k=e.w1g_1;(O(k,o0)?k:d1()).r1(s)||(e.w1g_1.r2(s,_),g=G),d=g}else if(c==="LD"){var p,m=e.x1g_1;(O(m,o0)?m:d1()).r1(s)||(e.x1g_1.r2(s,_),p=G),d=p}return G}}function Rj(n,r){var t=n.h19_1,a=r.h19_1;return u0(t,a)}function wt(){T4(),this.p1g_1=y0(),this.q1g_1=y0(),this.r1g_1=y0(),this.s1g_1=y0(),this.t1g_1=y0(),this.u1g_1=y0(),this.v1g_1=y0(),this.w1g_1=y0(),this.x1g_1=y0(),this.y1g_1=y0(),this.z1g_1=xr()}v(wt).a1h=function(n){return T4().i1f_1.r(Nc(T4(),n))},v(wt).b1h=function(n,r){var t=Nc(T4(),n),a=F9(r).j();if(!a.k())return!1;var e=s7.o1g(T9(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=F2(e,"part_num"),l=F2(e,"color_id");if(i<0||l<0)return!1;Ia(a,qj(i,l,this));break;case"colors.csv":var u=F2(e,"id"),s=F2(e,"name"),f=F2(e,"rgb"),_=F2(e,"is_trans"),h=F2(e,"y2");if(u<0||s<0||f<0)return!1;Ia(a,Aj(u,f,this,_,h,s));break;case"color_mappings.csv":var c=F2(e,"id"),d=F2(e,"ext_system"),g=F2(e,"ext_id"),k=F2(e,"ext_descr"),p=F2(e,"is_export_id");if(c<0||d<0||g<0)return!1;Ia(a,xj(p,c,g,d,this,k));break;case"parts.csv":var m=F2(e,"part_num"),b=F2(e,"name"),y=F2(e,"part_cat_id");if(m<0||b<0)return!1;Ia(a,Mj(m,b,this,y));break;case"part_categories.csv":var B=F2(e,"id"),E=F2(e,"name");if(B<0||E<0)return!1;Ia(a,Pj(this,B,E));break;case"part_mappings.csv":var C=F2(e,"part_num"),I=F2(e,"ext_system"),A=F2(e,"ext_id"),q=F2(e,"is_export_id");if(C<0||I<0||A<0)return!1;Ia(a,Sj(q,C,A,I,this));break;default:return!1}return this.z1g_1.f(t),!0},v(wt).c1h=function(n,r){if(this.y1g_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw E1(u1(t))}for(var a=x0(),e=$2().d1h().j();e.k();){var i=e.l(),l=i.h19_1;a.r2(l,i)}var u=this.q1g_1.w1().j();n:for(;u.k();){var s=u.l(),f=s.p1(),_=s.q1(),h=this.p1g_1.t1(f),c=a.t1(f),d=h==null?null:h.h1g_1,g;d==null?g=c==null?null:c.k19_1:g=d;var k=g,p;if(k==null)continue n;p=k;var m=p,b=this.s1g_1.t1(f),y;b==null?y=c==null?null:c.j19_1:y=b;var B=y,E=h==null?null:h.i1g_1,C;E==null?C=c==null?null:c.l19_1:C=E;var I=C,A=I??!1,q=h==null?null:h.j1g_1,x;q==null?x=c==null?null:c.m19_1:x=q;var M=x,P=M??0,L=h==null?null:h.k1g_1,D;L==null?D=c==null?null:c.n19_1:D=L;var R=D,F=R??"Color "+f,N=this.r1g_1.t1(f),W;if(N==null)W=null;else{var z;B1(N)>0?z=N:z=null,W=z}var K=W,X;K==null?X=c==null?null:c.o19_1:X=K;var U=X,$;U==null?$=h==null?null:h.k1g_1:$=U;var H=$,Q=new $e(f,_,B,m,A,P,F,H??"");a.r2(f,Q)}var Y=this.p1g_1.w1().j();n:for(;Y.k();){var Z=Y.l(),r1=Z.p1(),n1=Z.q1(),t1=a.t1(r1),T;if(t1==null)continue n;T=t1;var a1=T,i1=this.s1g_1.t1(r1),l1=new $e(r1,a1.i19_1,i1??a1.j19_1,n1.h1g_1,n1.i1g_1,n1.j1g_1,n1.k1g_1,a1.o19_1);a.r2(r1,l1)}for(var h1=x0(),f1=a.v1().j();f1.k();){var p1=f1.l(),b1;if(p1.h19_1>=0&&p1.i19_1>0){var _1=p1.i19_1;b1=!(O(h1,o0)?h1:d1()).r1(_1)}else b1=!1;if(b1){var m1=p1.i19_1;h1.r2(m1,p1)}}for(var v1=h1.v1(),o1=m0(S1(v1,10),16),c1=mn(o1),z1=v1.j();z1.k();){var w1=z1.l(),T1=j(w1.h19_1,w1.i19_1);c1.r2(T1.zb_1,T1.ac_1)}var N1=c1,I1=this.t1g_1.m()?r3(T4().m1f_1):r3(this.t1g_1.u1()),C1=V(),k1=n3(I1).j();n:for(;k1.k();){var g1=k1.l(),Z1=this.t1g_1.t1(g1),M1=this.v1g_1,D1=this.u1g_1.t1(g1),s0=(O(M1,o0)?M1:d1()).t1(D1),r0=s0??"",K1=T4().l1f_1,i0;r:{var $1;if(O(K1,P1)?$1=K1.m():$1=!1,$1){i0=!1;break r}for(var a0=K1.j();a0.k();){var Q1=a0.l();if($0(r0,Q1,!0)){i0=!0;break r}}i0=!1}if(i0)continue n;var e0=this.y1g_1.t1(g1),V1;if(e0==null)V1=null;else{for(var w0=V(),c0=e0.j();c0.k();){var g0=c0.l(),E0=N1.t1(g0);E0==null||w0.f(E0)}V1=w0}var l0=V1,S0=l0==null?null:l6(l0),k0=S0==null?null:n3(S0),v0=k0==null?null:La(k0),f0;if(v0==null)continue n;f0=v0;var b0=f0;if(b0.length===0)continue n;var p0=Z1==null?null:Z1.l1g_1,g2=p0??T4().o1f_1.t1(g1),Y0=g2??"Rebrickable part "+g1,d0=this.w1g_1.t1(g1),R0=d0??T4().n1f_1.t1(g1),A0=R0??g1,z0=this.x1g_1.t1(g1),U0=new Je(g1,A0,z0??g1,Y0,r0,b0);if(C1.f(U0),C1.o()>=2e4)break n}if(C1.m()){var N0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw E1(u1(N0))}var P0=h1.v1(),C2=Rj,I2=new dt(C2),S2=I0(P0,I2);return new hr(S2,C1,nn(R9(n,47),120),r)};function ru(){}v(ru).o1g=function(n){if(!o3(n,34))return Gn(n,_4([44]));for(var r=V(),t=L2(),a=!1,e=0;e<n.length;){var i=A1(n,e);if(a&&i===34&&(e+1|0)<n.length&&A1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var l=t.toString();r.f(l),t.r8()}else t.t6(i);e=e+1|0}var u=t.toString();return r.f(u),r};var s7;function DI(){return s7}function cr(n,r,t,a){this.qr_1=n,this.rr_1=r,this.sr_1=t,this.tr_1=a}v(cr).e1h=function(){return $0(this.tr_1,"Round",!0)},v(cr).f1h=function(){return!s3(this.tr_1,"Tile",!0)&&!$0(this.tr_1,"Tile ",!0)},v(cr).toString=function(){return"StudPart(rb="+this.qr_1+", bl="+this.rr_1+", ld="+this.sr_1+", name="+this.tr_1+")"},v(cr).hashCode=function(){var n=b2(this.qr_1);return n=w(n,31)+b2(this.rr_1)|0,n=w(n,31)+b2(this.sr_1)|0,n=w(n,31)+b2(this.tr_1)|0,n},v(cr).equals=function(n){return this===n?!0:!(!(n instanceof cr)||this.qr_1!==n.qr_1||this.rr_1!==n.rr_1||this.sr_1!==n.sr_1||this.tr_1!==n.tr_1)};function Gc(n){var r=n.nr_1,t=Ja;return si("bundledByBl",1,t,Nj(),null),r.q1()}function Tj(){var n=F9(`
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
`);return Fd(Od(n,Lj))}function Lj(n){var r=Gn(n,_4([124]));if(r.o()!==8)return null;var t=Q0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=Q0(r.n(1)),l;if(i==null)return null;l=i;var u=l;if(e<0||u<=0)return null;var s=Q0(r.n(2)),f=Ii(r.n(3),16),_=r.n(4)==="1",h=Q0(r.n(5)),c=h??0,d=r.n(6),g=r.n(7),k;B1(g)===0?k=r.n(6):k=g;var p=k;return new $e(e,u,s,f,_,c,d,p)}function Fj(){return za(function(n){return n.d1h()},1,0,2)}function Oj(){for(var n=$2().d1h(),r=m0(S1(n,10),16),t=mn(r),a=n.j();a.k();){var e=a.l(),i=e.i19_1;t.r2(i,e)}return t}function Nj(){return za(function(n){return Gc(n)},1,0,3)}function E3(){tu=this,this.kr_1=null,this.lr_1=null;var n=this;n.mr_1=ji(Tj);var r=this;r.nr_1=ji(Oj)}v(E3).g1h=function(n){var r=this.kr_1,t;if(r==null)t=null;else{var a;r!==$2().lr_1?a=r:a=null,t=a}var e=t;this.lr_1=j3().u1f(n),this.h1h(e)},v(E3).d1h=function(){var n=this.mr_1,r=Ja;return si("bundledColors",1,r,Fj(),null),n.q1()},v(E3).h1h=function(n){var r=this;r.kr_1=n??this.lr_1,J().ut()},v(E3).g19=function(n){var r=this.kr_1,t=r==null?null:r.g19(n);return t??Gc(this).t1(n)},v(E3).i1h=function(){var n=this.kr_1,r;if(n==null)return this.d1h();r=n;for(var t=r,a=t.v1f_1,e=qr(),i=a.j();i.k();){var l=i.l(),u=l.i19_1;e.f(u)}for(var s=e,f=this.d1h(),_=V(),h=f.j();h.k();){var c=h.l();s.r(c.i19_1)||_.f(c)}return Y2(t.v1f_1,_)},v(E3).tt=function(n){for(var r=this.i1h(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.i19_1)||t.f(e)}for(var i=y1(S1(t,10)),l=t.j();l.k();){var u=l.l(),s=u.m19_1>=2025,f=new R1(u.i19_1,u.n19_1,sw(new e1(-16777216,0),B0(u.k19_1)),s?X0():d2(),s?1.8:4,!1,!1,!1,!1,!1);i.f(f)}return i},v(E3).or=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return s3(n.x1_1,"FRAME_")?n.jj_1:null}},v(E3).wt=function(n){var r=this.kr_1,t;if(r==null)return null;t=r;var a=t,e=this.or(n),i;if(e==null)return null;i=e;var l=i,u=a.e1g(l),s=u==null?null:u.f1f_1;return s==null?null:du(s)};var tu;function $2(){return tu==null&&new E3,tu}function Dj(n){return n.hh_1.y1_1}function zj(n){return n.fh_1}function Q4(){au=this,this.in_1=j9([nr(),C5()])}v(Q4).pr=function(n){var r=n.jk_1.rl_1,t;if(r==null)return null;t=r;var a=t;if(!this.in_1.r(n.xj_1))return null;var e=$2().kr_1,i=e==null?null:e.e1g(a);return i!=null?new cr(i.a1f_1,i.b1f_1,i.c1f_1,i.d1f_1):new cr(a,a,a,"Rebrickable part "+a)},v(Q4).kn=function(n){return this.pr(n)!=null?P4():n.xj_1.is_1},v(Q4).ln=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e;if(a==null)e=null;else{var i=$2().kr_1,l=i==null?null:i.e1g(a.qr_1),u=l==null?null:l.f1f_1;e=u==null?null:du(u)}t=e}else t=$2().wt(n);return t},v(Q4).go=function(n,r,t){var a;if(n.equals(P4())){var e=this.ln(n,t),i=e==null?null:e.r(r);a=i??!0}else a=J().mn(n,r);return a},v(Q4).nn=function(n){var r=this.ln(this.kn(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var l=i.l(),u=J().zk_1.t1(l);u==null||e.f(u)}var s=e,f=Dj;return I0(s,v3([f,zj]))},v(Q4).jn=function(n){if(n.zj_1.equals(__())){var r=this.nn(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??J().xt(ta())}return J().xt(n.zj_1)},v(Q4).lp=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.rr_1;t=e??"3024"}else t=n.jj_1;return t},v(Q4).t1e=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.sr_1;t=(e??"3024")+".dat"}else t=t0.s16(n);return t},v(Q4).kp=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.tr_1;t=e??n.kj_1}else t=n.kj_1;return t},v(Q4).ss=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.tr_1,i=e==null?null:nn(e,28);t=i??n.lj_1}else t=n.lj_1;return t},v(Q4).b12=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r);t=(a==null?null:a.e1h())===!0}else t=n.qj_1;return t},v(Q4).w1c=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r);t=(a==null?null:a.f1h())!==!1}else t=n.pj_1;return t};var au;function j0(){return au==null&&new Q4,au}function r6(n){for(;n.k1h_1<n.j1h_1.length&&R2(A1(n.j1h_1,n.k1h_1),32)<=0;)n.k1h_1=n.k1h_1+1|0}function eu(n){r6(n);var r=A1(n.j1h_1,n.k1h_1),t;return r===123?t=Gj(n):r===91?t=Wj(n):r===34?t=Wc(n):r===116?(n.k1h_1=n.k1h_1+4|0,t=!0):r===102?(n.k1h_1=n.k1h_1+5|0,t=!1):r===110?(n.k1h_1=n.k1h_1+4|0,t=null):t=Uj(n),t}function Gj(n){var r=x0();if(n.k1h_1=n.k1h_1+1|0,r6(n),A1(n.j1h_1,n.k1h_1)===125)return n.k1h_1=n.k1h_1+1|0,r;for(;;){r6(n);var t=Wc(n);r6(n);var a=n.k1h_1;if(n.k1h_1=a+1|0,A1(n.j1h_1,a)!==58){var e="Bad object";throw E1(u1(e))}var i=eu(n);r.r2(t,i),r6(n);var l=n.k1h_1;n.k1h_1=l+1|0;var u=A1(n.j1h_1,l);if(u!==44){if(u===125)return r;var s="Bad object";throw Z0(u1(s))}}}function Wj(n){var r=V();if(n.k1h_1=n.k1h_1+1|0,r6(n),A1(n.j1h_1,n.k1h_1)===93)return n.k1h_1=n.k1h_1+1|0,r;for(;;){r.f(eu(n)),r6(n);var t=n.k1h_1;n.k1h_1=t+1|0;var a=A1(n.j1h_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw Z0(u1(e))}}}function Wc(n){var r=n.k1h_1;if(n.k1h_1=r+1|0,A1(n.j1h_1,r)!==34){var t="Bad string";throw E1(u1(t))}for(var a=L2();;){var e=n.k1h_1;n.k1h_1=e+1|0;var i=A1(n.j1h_1,e);if(i===34)return a.toString();if(i===92){var l=n.k1h_1;n.k1h_1=l+1|0;var u=A1(n.j1h_1,l);u===110?a.t6(10):u===116?a.t6(9):u===114?a.t6(13):u===98?a.t6(8):u===102?a.t6(12):u===117?(a.t6(R7(Ii(k4(n.j1h_1,n.k1h_1,n.k1h_1+4|0),16))),n.k1h_1=n.k1h_1+4|0):a.t6(u)}else a.t6(i)}}function Uj(n){for(var r=n.k1h_1;n.k1h_1<n.j1h_1.length&&(cv(A1(n.j1h_1,n.k1h_1))||o3("+-.eE",A1(n.j1h_1,n.k1h_1)));)n.k1h_1=n.k1h_1+1|0;return Dt(k4(n.j1h_1,r,n.k1h_1))}function iu(n){this.j1h_1=n,this.k1h_1=0}v(iu).l1h=function(){var n=eu(this);if(r6(this),this.k1h_1!==this.j1h_1.length){var r="Trailing data";throw E1(u1(r))}return n};function Uc(n,r,t,a,e){this.z13_1=n,this.a14_1=r,this.b14_1=t,this.c14_1=a,this.d14_1=e}function Xc(n,r,t,a,e){this.e14_1=n,this.f14_1=r,this.g14_1=t,this.h14_1=a,this.i14_1=e}function Hc(n,r,t,a,e,i,l,u,s,f){this.p13_1=n,this.q13_1=r,this.r13_1=t,this.s13_1=a,this.t13_1=e,this.u13_1=i,this.v13_1=l,this.w13_1=u,this.x13_1=s,this.y13_1=f}function B3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:d1()}function qa(n,r){var t=n.t1(r);return X1(t!=null&&typeof t=="number"?t:d1())}function lu(){}v(lu).m1h=function(n){for(var r=new iu(n).l1h(),t=r!=null&&O(r,o0)?r:d1(),a=t.t1("parts"),e=a!=null&&O(a,i2)?a:d1(),i=y1(S1(e,10)),l=e.j();l.k();){var u=l.l(),s=B3(u,"id"),f=B3(u,"name"),_=$o(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(s1(d.x1_1,u.t1("studcraft"))){h=d;break n}}h=null}var g=new Uc(s,f,h,B3(u,"role"),B3(u,"bl"));i.f(g)}for(var k=i,p=t.t1("colors"),m=p!=null&&O(p,i2)?p:d1(),b=y1(S1(m,10)),y=m.j();y.k();){var B=y.l(),E=new Xc(qa(B,"rb"),qa(B,"bl"),qa(B,"ld"),B3(B,"name"),s1(B.t1("finish"),"special"));b.f(E)}for(var C=b,I=t.t1("sets"),A=I!=null&&O(I,i2)?I:d1(),q=y1(S1(A,10)),x=A.j();x.k();){for(var M=x.l(),P=M.t1("counts"),L=P!=null&&O(P,o0)?P:d1(),D=B3(M,"num"),R=B3(M,"number"),F=B3(M,"name"),N=qa(M,"year"),W=B3(M,"theme"),z=qa(M,"pieces"),K=B3(M,"category"),X=s1(M.t1("lowYield"),!0),U=qa(L,"surface1x1"),$=M.t1("inv"),H=$!=null&&O($,i2)?$:d1(),Q=0,Y=H.o(),Z=new Int32Array(Y);Q<Y;){var r1=Q;Z[r1]=X1(H.n(r1)),Q=Q+1|0}var n1=new Hc(D,R,F,N,W,z,K,X,U,Z);q.f(n1)}var t1=q;return new Kc(k,C,t1)};var uu;function zI(){return uu}function Kc(n,r,t){this.k13_1=n,this.l13_1=r,this.m13_1=t;for(var a=this,e=this.m13_1,i=m0(S1(e,10),16),l=mn(i),u=e.j();u.k();){var s=u.l(),f=s.p13_1;l.r2(f,s)}a.n13_1=l;for(var _=this,h=this.m13_1,c=y1(S1(h,10)),d=h.j();d.k();){var g=d.l(),k=g.v13_1;c.f(k)}_.o13_1=l6(c)}function Ye(){this.i13_1=null}v(Ye).n1h=function(){return this.i13_1},v(Ye).o1h=function(n){var r=this.i13_1,t;if(r==null){var a=uu.m1h(n);t6.i13_1=a,t=a}else t=r;return t},v(Ye).j13=function(){var n=this.i13_1,r;n:if(n==null){var t="Set data is not loaded";throw Z0(u1(t))}else{r=n;break n}return r};var t6;function GI(){return t6}function C3(n,r){this.u14_1=n,this.v14_1=r}v(C3).toString=function(){return"PoolKey(part="+this.u14_1.toString()+", colorId="+this.v14_1+")"},v(C3).hashCode=function(){var n=this.u14_1.hashCode();return n=w(n,31)+this.v14_1|0,n},v(C3).equals=function(n){return this===n?!0:!(!(n instanceof C3)||!this.u14_1.equals(n.u14_1)||this.v14_1!==n.v14_1)};function gt(n){this.p1h_1=n}v(gt).ha=function(n,r){return this.p1h_1(n,r)},v(gt).compare=function(n,r){return this.ha(n,r)},v(gt).h2=function(){return this.p1h_1},v(gt).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(gt).hashCode=function(){return q1(this.h2())};function Xj(n,r){var t=n.p1(),a=r.p1();return u0(t,a)}function Hj(n){return n.p1()+":"+n.q1()}function v7(){this.d13_1=null}v(v7).q1h=function(n,r,t){var a=y0(),e=y0(),i=r.w1().j();n:for(;i.k();){var l=i.l(),u=l.p1(),s=l.q1(),f=n.n13_1.t1(u),_;if(f==null)continue n;_=f;for(var h=_,c=h.y13_1,d=0;(d+3|0)<c.length;){var g=n.k13_1.n(c[d]),k=n.l13_1.n(c[d+1|0]).f14_1,p=w(c[d+2|0]+(t?c[d+3|0]:0)|0,s),m=g.b14_1;if(m!=null&&p>0){var b=new C3(m,k),y=a.t1(b),B=(y??0)+p|0;if(a.r2(b,B),g.z13_1==="85861"){var E=e.t1(k),C=(E??0)+p|0;e.r2(k,C)}}d=d+4|0}}return new Ze(a,e)},v(v7).e13=function(n){var r=n.jl_1.w1(),t=Xj,a=new gt(t),e=I0(r,a),i=n2(e,o,o,o,o,o,Hj)+"|"+n.kl_1,l=this.d13_1;if(l!=null){if(l.zb_1===i)return l.ac_1}var u=this.q1h(t6.j13(),n.jl_1,n.kl_1);return I3.d13_1=j(i,u),u};var I3;function WI(){return I3}function Ze(n,r){this.gp_1=n,this.hp_1=r}v(Ze).ip=function(n,r){var t=this.gp_1.t1(new C3(n,r));return t??0},v(Ze).f13=function(n){for(var r=y0(),t=this.gp_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.ox_1.r(e.u14_1)){var l=e.v14_1,u=r.t1(e.v14_1),s=(u??0)+i|0;r.r2(l,s)}}return r},v(Ze).o14=function(n){for(var r=0,t=this.gp_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),l=a.q1();r=e+(n.ox_1.r(i.u14_1)?l:0)|0}return r};function $c(n,r){this.r1h_1=n,this.s1h_1=r}function Kj(n,r){var t=n.u1h_1;if(t!=null){if(t.zb_1===r)return t.ac_1}for(var a=r.m13_1,e=V(),i=a.j();i.k();){var l=i.l();l.w13_1||e.f(l)}for(var u=y1(S1(e,10)),s=e.j();s.k();){var f=s.l(),_=j(f,I3.q1h(r,gs(j(f.p13_1,1)),!1).f13(R8()));u.f(_)}var h=u;return n.u1h_1=j(r,h),h}function a6(n){this.v1h_1=n}v(a6).ha=function(n,r){return this.v1h_1(n,r)},v(a6).compare=function(n,r){return this.ha(n,r)},v(a6).h2=function(){return this.v1h_1},v(a6).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(a6).hashCode=function(){return q1(this.h2())};function $j(n,r){var t=n.s1h_1,a=r.s1h_1;return u0(t,a)}function Jj(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=w(r.r1h_1.u13_1,r.s1h_1),l=w(t.r1h_1.u13_1,t.s1h_1);e=u0(i,l)}return e}}function Aa(){this.t1h_1=11,this.u1h_1=null}v(Aa).w1h=function(n){for(var r=y0(),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0;var i=r.t1(e),l=(i??0)+1|0;r.r2(e,l)}return r},v(Aa).x1h=function(n,r,t){if(r==null||n.m())return h0();for(var a=V(),e=Kj(this,r).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=1,f=!0,_=n.w1().j();n:for(;_.k();){var h=_.l(),c=h.p1(),d=h.q1(),g=u.t1(c),k=g??0;if(k<=0){f=!1;break n}var p=s,m=((d+k|0)-1|0)/k|0;if(s=Math.max(p,m),s>11){f=!1;break n}}f&&a.f(new $c(l,s))}var b=$j,y=new a6(b),B=Jj(y),E=new a6(B);return dn(I0(a,E),t)},v(Aa).y1h=function(n,r,t,a){return r=r===o?t6.n1h():r,t=t===o?3:t,a===o?this.x1h(n,r,t):a.x1h.call(this,n,r,t)},v(Aa).z1h=function(n){return(n.s1h_1>1?""+n.s1h_1+" of ":"")+(n.r1h_1.q13_1+" "+n.r1h_1.r13_1)};var Qe;function UI(){return Qe}var Jc;function Yj(){if(Jc)return G;Jc=!0,Yc=new dr("US",0,"en-us","United States (en-us)"),Zj=new dr("UK",1,"en-gb","United Kingdom (en-gb)"),Qj=new dr("DE",2,"de-de","Germany (de-de)"),Vj=new dr("FR",3,"fr-fr","France (fr-fr)"),nE=new dr("DK",4,"da-dk","Denmark (da-dk)"),rE=new dr("CA",5,"en-ca","Canada (en-ca)"),tE=new dr("AU",6,"en-au","Australia (en-au)"),aE=new dr("JP",7,"ja-jp","Japan (ja-jp)")}var Yc,Zj,Qj,Vj,nE,rE,tE,aE;function dr(n,r,t,a){W1.call(this,n,r),this.di_1=t,this.ei_1=a}function eE(){return Yj(),Yc}function iE(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function f7(n,r,t){this.on_1=n,this.pn_1=r,this.qn_1=t}v(f7).rn=function(n,r,t,a,e,i,l){var u=0;if(u<l)do{var s=u;u=u+1|0;var f=w(e+s|0,this.on_1)+a|0,_=this.qn_1,h=r+w(s,t)|0,c=f+i|0,d=_;y2(d,n,h,f,c)}while(u<l)};function Ve(){}v(Ve).sn=function(n){return n>>16&255},v(Ve).tn=function(n){return n>>8&255},v(Ve).un=function(n){return n&255};var ni;function XI(){return ni}function q3(n){if(h6(n)||hs(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=Vg(t*100),i=c4(e,B0(100)).toString(),l=Hu(e,B0(100));a=i+"."+En(l.toString(),2,48)}else{var u=t.toString(),s=gv(pp(u,46)),f=mp(bp(u,46,""),3,48),_=z2(s,B0(100)),h=V2(_,gv(k4(f,0,2))),c=R2(A1(f,2),53)>=0?1:0,d=V2(h,B0(c)),g=c4(d,B0(100)).toString(),k=Hu(d,B0(100));a=g+"."+En(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function wr(n,r,t,a,e,i,l,u,s,f,_,h,c){c=c===o?"":c,this.a1i_1=n,this.b1i_1=r,this.c1i_1=t,this.d1i_1=a,this.e1i_1=e,this.f1i_1=i,this.g1i_1=l,this.h1i_1=u,this.i1i_1=s,this.j1i_1=f,this.k1i_1=_,this.l1i_1=h,this.m1i_1=c}v(wr).n1i=function(){var n=L1(this.a1i_1,16,1024),r=L1(this.b1i_1,16,1024),t=he(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.c1i_1){a=i;break n}}throw s2("Collection contains no element matching the predicate.")}var l=a,u=u_(),s;n:{for(var f=u.j();f.k();){var _=f.l();if(_.x1_1===this.d1i_1){s=_;break n}}throw s2("Collection contains no element matching the predicate.")}var h=s,c=R6(),d;n:{for(var g=c.j();g.k();){var k=g.l();if(k.x1_1===this.e1i_1){d=k;break n}}throw s2("Collection contains no element matching the predicate.")}var p=d,m=f5(),b;n:{for(var y=m.j();y.k();){var B=y.l();if(B.x1_1===this.f1i_1){b=B;break n}}throw s2("Collection contains no element matching the predicate.")}var E=b,C=s6(this.g1i_1,0,32),I=this.h1i_1,A=this.i1i_1,q=s6(this.j1i_1,-.35,.35),x=s6(this.k1i_1,.7,1.5),M=s6(this.l1i_1,.5,1.6),P=An().px(this.m1i_1),L=P??An().du_1;return new H4(n,r,o,l,h,p,o,o,C,I,E,A,q,x,M,L)};function Zc(n,r){for(var t=Y2(r.qi_1,r.pi_1),a=V(),e=t.j();e.k();){var i=e.l(),l=J1([i.ho_1,i.ko_1,i.lo_1,i.mo_1,i.no_1,i.jo_1.eh_1,i.oo_1,j0().b12(i.io_1,r.li_1)?1:0,j0().w1c(i.io_1,r.li_1)?1:0]);en(a,l)}return a}function gr(n){var r=n.o1i_1,t;n:if(r==null){var a="No mosaic yet";throw Z0(u1(a))}else{t=r;break n}return t}function Qc(n,r){var t=hj(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw s2("Collection contains no element matching the predicate.")}return a}function j4(n){var r=n.r1i_1,t;n:if(r==null){var a="No edit session";throw Z0(u1(a))}else{t=r;break n}return t}function su(n,r){var t=Gy(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var l=a;return l??dc()}function Vc(n,r){var t;return r>=0?t=r:t=null,t}function vu(n,r){var t=Z4(),a=R6(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===r){e=l;break n}}e=null}var u=e;return t.s1d(new H4(o,o,o,o,o,u??ta()))}function kt(n){this.s1i_1=n}v(kt).ha=function(n,r){return this.s1i_1(n,r)},v(kt).compare=function(n,r){return this.ha(n,r)},v(kt).h2=function(){return this.s1i_1},v(kt).equals=function(n){var r;if(n!=null&&O(n,F1)){var t;n!=null&&O(n,G1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(kt).hashCode=function(){return q1(this.h2())};function lE(n){return function(r){var t=n.message;r.v1i("shortage",t??"Your sets don't have enough pieces.");var a=n.c12_1;r.w1i("fitW",a??0);var e=n.d12_1;return r.w1i("fitH",e??0),G}}function uE(n){return function(r){return r.w1i("width",n.mi_1),r.w1i("height",n.ni_1),r.x1i("pieces",Zc(j1(),n)),G}}function sE(n){return function(r){var t=n.message;return r.v1i("shortage",t??""),G}}function vE(n){return'{"code":'+n.yx_1+',"title":"'+n.zx_1+'","detail":"'+n.ay_1+'","blending":'+n.dy_1+',"frame":'+n.fy_1+',"hanger":'+n.gy_1+"}"}function fE(n){return function(){return n}}function oE(n){return function(){return n}}function _E(n,r){return n.y1i(hE(r)),G}function hE(n){return function(r){return r.v1i("name",n),G}}function cE(n,r){return n.y1i(dE(r)),G}function dE(n){return function(r){return r.v1i("num",n.p13_1),r.v1i("number",n.q13_1),r.v1i("name",n.r13_1),r.w1i("year",n.s13_1),r.v1i("category",n.v13_1),r.w1i("pieces",n.u13_1),r.w1i("studs",n.x13_1),r.z1i("lowYield",n.w13_1),G}}function wE(n,r){return n.y1i(gE(r)),G}function gE(n){return function(r){return r.v1i("id",n.x1_1),r.v1i("title",n.mx_1),r.v1i("detail",n.nx_1),G}}function kE(n){return function(r){r.a1j("categories",n.o13_1,_E),r.a1j("sets",n.m13_1,cE);var t=_h();return r.a1j("styles",t,wE),G}}function pE(n){n.w1i("capacity",0),n.w1i("total",0),n.z1i("fits",!1),n.w1i("fitW",0),n.w1i("fitH",0);var r=h0();return n.a1j("colors",r,mE),G}function mE(n,r){return G}function bE(n,r){var t=r.q1(),a=n.q1();return u0(t,a)}function yE(n,r){return n.y1i(jE(r)),G}function jE(n){return function(r){return r.w1i("id",n.p1()),r.w1i("qty",n.q1()),G}}function EE(n,r,t,a,e,i,l,u,s){return function(f){f.w1i("capacity",n.a13_1),f.w1i("needed",n.z12_1),f.z1i("fits",n.y12_1);var _=r,h=_==null?null:_.zb_1;f.w1i("fitW",h??0);var c=r,d=c==null?null:c.ac_1;f.w1i("fitH",d??0),f.w1i("total",qd(t.gp_1.v1()));var g=R4.q14(a,e,i,l,u);return g==null||f.v1i("message",g),f.a1j("colors",s,yE),G}}function BE(n){return function(r){return r.z1i("ok",!0),r.v1i("text",n.vx()),r.v1i("summary",n.g1g()),G}}function CE(n){return function(r){r.z1i("ok",!1);var t=n.message;return r.v1i("error",t??"That file has no Rebrickable elements."),G}}function IE(n,r){return n.y1i(qE(r)),G}function qE(n){return function(r){return r.v1i("rb",n.a1f_1),r.v1i("bl",n.b1f_1),r.v1i("name",n.d1f_1),r.w1i("colors",n.f1f_1.length),G}}function AE(n){return function(r){return r.a1j("items",n,IE),G}}function xE(n){for(var r=J().zk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();J().vt(e.eh_1)||t.f(e)}var i=t;return n.a1j("items",i,ME),G}function ME(n,r){return n.y1i(PE(r)),G}function PE(n){return function(r){return r.w1i("id",n.eh_1),r.v1i("name",n.fh_1),r.v1i("blName",a2().xr(n)),r.w1i("ldraw",a2().b18(n.eh_1)),r.w1i("r",n.oh_1),r.w1i("g",n.ph_1),r.w1i("b",n.qh_1),r.v1i("tier",n.hh_1.x1_1),G}}function SE(n){return function(r){return r.v1i("name",n.b1d_1),r.x1i("cells",hu(n.e1d_1)),G}}function RE(n){return function(r){var t=n.message;return r.v1i("error",t??"The answer could not be read."),G}}function TE(n,r){return function(t){t.w1i("qty",n.v1b_1),t.v1i("part",n.t1b_1.jj_1),t.v1i("name",n.t1b_1.kj_1);var a;if(n.u1b_1===r)a="";else{var e=J().zk_1.t1(n.u1b_1),i=e==null?null:e.fh_1;a=i??""}return t.v1i("color",a),G}}function LE(n){return function(r,t){return r.y1i(TE(t,n)),G}}function FE(n,r,t,a,e){return function(i){return i.w1i("width",n.m1b_1),i.w1i("height",n.n1b_1),i.w1i("parts",n.w1b()),i.w1i("outsideWidth",n.x1b()),i.w1i("outsideHeight",n.y1b()),i.b1j("pab",n.z1b()),i.b1j("bricklink",n.a1c()),i.v1i("xml",n.b1c()),i.v1i("xmlUSED",n.c1c(K_())),i.v1i("xmlMIXED",n.c1c($_())),i.v1i("text",n.d1c(r,t,a)),i.a1j("lines",n.l1b_1,LE(e)),G}}function OE(n){var r=J().wk_1;n.a1j("colors",r,NE);var t=J().xk_1;n.a1j("setColors",t,zE);var a=he();n.a1j("styles",a,WE),n.x1i("frameColors",x1().lm_1);var e=Cm().nt_1;n.a1j("backings",e,XE);var i=R6();n.a1j("palettes",i,KE);var l=f5();n.a1j("rarities",l,JE);var u=q_().yt_1;n.a1j("sizes",u,ZE);var s=Q9();n.a1j("csvFormats",s,VE);var f=G9();return n.a1j("marketplaces",f,rB),G}function NE(n,r){return n.y1i(DE(r)),G}function DE(n){return function(r){return r.w1i("id",n.eh_1),r.v1i("name",n.fh_1),r.v1i("blName",a2().xr(n)),r.w1i("ldraw",a2().b18(n.eh_1)),r.w1i("r",n.oh_1),r.w1i("g",n.ph_1),r.w1i("b",n.qh_1),r.v1i("tier",n.hh_1.x1_1),G}}function zE(n,r){return n.y1i(GE(r)),G}function GE(n){return function(r){return r.w1i("id",n.eh_1),r.v1i("name",n.fh_1),r.v1i("blName",a2().xr(n)),r.w1i("ldraw",a2().b18(n.eh_1)),r.w1i("r",n.oh_1),r.w1i("g",n.ph_1),r.w1i("b",n.qh_1),r.v1i("tier",n.hh_1.x1_1),G}}function WE(n,r){return n.y1i(UE(r)),G}function UE(n){return function(r){return r.v1i("id",n.x1_1),r.v1i("title",n.fs_1),r.v1i("description",n.hs_1),G}}function XE(n,r){return n.y1i(HE(r)),G}function HE(n){return function(r){r.v1i("id",n.x1_1),r.v1i("title",n.zn_1),r.v1i("description",n.bo_1),r.x1i("plateColors",_r().r11(n));var t=n.co();return r.w1i("side",t??0),G}}function KE(n,r){return n.y1i($E(r)),G}function $E(n){return function(r){return r.v1i("id",n.x1_1),r.v1i("title",n.lt_1),r.v1i("description",n.mt_1),G}}function JE(n,r){return n.y1i(YE(r)),G}function YE(n){return function(r){return r.v1i("id",n.x1_1),r.v1i("title",n.qt_1),r.v1i("description",n.st_1),G}}function ZE(n,r){return n.y1i(QE(r)),G}function QE(n){return function(r){return r.v1i("label",n.zt_1),r.w1i("w",n.au_1),r.w1i("h",n.bu_1),r.v1i("tag",n.cu_1),G}}function VE(n,r){return n.y1i(nB(r)),G}function nB(n){return function(r){return r.v1i("id",n.x1_1),r.v1i("title",n.ar_1),r.v1i("description",n.br_1),G}}function rB(n,r){return n.y1i(tB(r)),G}function tB(n){return function(r){return r.v1i("id",n.x1_1),r.v1i("title",n.wf_1),r.v1i("badge",n.xf_1),r.v1i("howTo",n.ag_1),G}}function aB(n,r){return n.y1i(eB(r)),G}function eB(n){return function(r){return r.v1i("text",n),G}}function iB(n,r){return n.y1i(lB(r)),G}function lB(n){return function(r){return r.v1i("number",n.j12_1),r.v1i("name",n.k12_1),r.w1i("qty",n.l12_1),r.w1i("used",n.m12_1),G}}function uB(n,r){return n.y1i(sB(r)),G}function sB(n){return function(r){return r.v1i("part",n.e12_1.jj_1),r.v1i("partName",n.e12_1.lj_1),r.w1i("colorId",n.f12_1.eh_1),r.v1i("colorName",n.f12_1.fh_1),r.w1i("available",n.g12_1),r.w1i("used",n.h12_1),G}}function vB(n){return function(r){return r.w1i("used",n.o12_1),r.w1i("available",n.p12_1),r.w1i("left",n.p12_1-n.o12_1|0),r.w1i("shortage",n.q12_1),r.b1j("additionalPab",n.r12_1),r.b1j("additionalBl",n.s12_1),r.b1j("ownedValue",n.t12_1),r.a1j("notes",n.x12_1,aB),r.a1j("sets",n.w12_1,iB),r.a1j("lines",n.n12_1,uB),G}}function fB(n,r){return n.y1i(oB(r)),G}function oB(n){return function(r){return r.b1j("x",n.ku_1),r.b1j("y",n.lu_1),G}}function _B(n,r){return function(t){t.v1i("part",j0().lp(n.pg_1,r.li_1)),t.v1i("partName",j0().kp(n.pg_1,r.li_1)),t.w1i("colorId",n.qg_1.eh_1),t.v1i("colorName",n.qg_1.fh_1),t.w1i("qty",n.rg_1),t.v1i("rarity",n.sg_1.bs_1),t.z1i("legal",n.tg_1),t.z1i("structural",n.pg_1.rj_1),t.b1j("pabUnit",n.ug_1),t.b1j("blUnit",n.vg_1),t.b1j("pabTotal",n.wg_1),t.b1j("blTotal",n.xg_1),t.w1i("code",n.yg_1),t.w1i("owned",n.bh_1);var a=n.zg_1;return a==null||t.v1i("alt",a.fh_1),G}}function hB(n){return function(r,t){return r.y1i(_B(t,n)),G}}function cB(n){return function(r){var t=n.vi_1;return r.b1j("pab",t.kk_1),r.b1j("bl",t.lk_1),r.b1j("surface",t.mk_1),r.b1j("backing",t.nk_1),r.b1j("rare",t.ok_1),r.b1j("multiSave",t.pk_1),r.b1j("perStud",t.qk_1),r.w1i("pieces",t.rk_1),r.w1i("lots",t.sk_1),r.w1i("common",t.tk_1),r.w1i("uncommon",t.uk_1),r.w1i("rarePct",t.vk_1),G}}function dB(n,r){return n.y1i(wB(r)),G}function wB(n){return function(r){return r.v1i("severity",n.np_1.x1_1),r.v1i("category",n.op_1.qu_1),r.v1i("title",n.pp_1),r.v1i("detail",n.qp_1),G}}function gB(n){return function(r){var t=n.si_1;return r.z1i("legal",t.js_1),r.w1i("score",t.ks_1),r.a1j("checks",t.ls_1,dB),G}}function kB(n,r){return function(t){return t.v1i("part",j0().ss(n.pg_1,r.li_1)),t.w1i("colorId",n.qg_1.eh_1),t.v1i("colorName",n.qg_1.fh_1),t.w1i("qty",n.rg_1),t.w1i("code",n.yg_1),G}}function pB(n){return function(r,t){return r.y1i(kB(t,n)),G}}function mB(n,r){return function(t){t.w1i("n",n.zp_1),t.v1i("title",n.aq_1),t.v1i("subtitle",n.bq_1),t.v1i("tag",n.cq_1),t.z1i("structural",n.dq_1);for(var a=n.eq_1,e=y1(S1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.ho_1;e.f(u)}return t.x1i("ids",e),t.w1i("pinCount",n.fq_1.o()),t.x1i("focus",J1([n.iq_1.tu_1,n.iq_1.uu_1,n.iq_1.vu_1,n.iq_1.wu_1])),t.a1j("parts",n.gq_1,pB(r)),G}}function bB(n){return function(r,t){return r.y1i(mB(t,n)),G}}function yB(n,r){return n.y1i(jB(r)),G}function jB(n){return function(r){return r.v1i("id",n.bg_1.x1_1),r.v1i("title",n.bg_1.wf_1),r.v1i("badge",n.bg_1.xf_1),r.b1j("total",n.cg_1),r.b1j("save",n.fg_1),r.v1i("url",n.gg_1),G}}function EB(n,r){return n.y1i(BB(r)),G}function BB(n){return function(r){return r.v1i("title",n.jg_1),r.v1i("detail",n.kg_1),r.b1j("save",n.lg_1),G}}function CB(n,r){return n.y1i(IB(r)),G}function IB(n){return function(r){return r.v1i("num",n.r1h_1.p13_1),r.w1i("copies",n.s1h_1),r.v1i("label",Qe.z1h(n)),G}}function qB(n,r,t){return function(a){a.w1i("width",n.mi_1),a.w1i("height",n.ni_1);var e=n.oi_1,i=_6(e);a.x1i("grid",i),a.x1i("pieces",Zc(j1(),n));var l;(n.li_1.jk_1.wl()||n.li_1.jk_1.rl_1!=null||n.li_1.jk_1.sl_1!=null)&&(a.v1i("extras",n.li_1.jk_1.vx()),l=G);var u=x1().n1c(n),s;if(!u.m()){for(var f=V(),_=u.j();_.k();){var h=_.l(),c=J1([h.xo_1,h.yo_1,h.zo_1,h.ap_1,h.wo_1,h.dp_1]);en(f,c)}a.x1i("frame",f);var d=x1().o1c(n),g=_6(d);a.x1i("frameMargins",g),a.w1i("frameParts",x1().xp(n.cj_1)?n.cj_1.o():0),s=G}var k=n.zi_1;k==null||(a.w1i("plateColor",k),a.w1i("plateSaved",n.bj_1)),a.x1i("plateChoices",_r().r11(n.li_1.yj_1));var p=n.xi_1;p==null||(a.c1j("setReport"),a.y1i(vB(p))),a.a1j("pins",n.ri_1,fB),a.a1j("bom",n.ui_1,hB(n)),a.c1j("pricing"),a.y1i(cB(n)),a.w1i("level",i4.ry(n).yx_1),a.c1j("validation"),a.y1i(gB(n)),a.a1j("steps",n.ti_1,bB(n)),a.a1j("quotes",r,yB),a.a1j("suggestions",t,EB);var m=n.li_1.jk_1.il_1?h0():Qe.y1h(Qe.w1h(n.oi_1));return a.a1j("setIdeas",m,CB),G}}function E4(n){return ak(Xw(n),16)}function nd(n){return""+n.ho_1+","+n.io_1.x1_1+","+n.jo_1.eh_1+","+n.ko_1+","+n.lo_1+","+n.mo_1+","+n.no_1+","+n.oo_1+","+n.po_1+","+n.qo_1+","+n.ro_1.x1_1+","+n.so_1+","+E4(n.to_1)+","+E4(n.uo_1)}function rd(n){var r=E4(n.ug_1),t=E4(n.vg_1),a=E4(n.wg_1),e=E4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+E4(n.ah_1)}function L4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?nr():e,i=i===o?un():i,new wr(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function vn(n,r,t,a,e,i,l,u,s,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?nr():t,a=a===o?un():a,e=e===o?ta():e,i=i===o?j8():i,l=l===o?8:l,u=u===o?!0:u,s=s===o?!0:s,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new wr(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,l,u,s,f,_,h)}function O1(){fu=this,this.o1i_1=null,this.p1i_1="FRAME_PDF",this.q1i_1=new H4,this.r1i_1=null}v(O1).d1j=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===w(r,t))){var e="Invalid image buffer";throw E1(u1(e))}var i=c3.sq(new f7(r,t,n),a.n1i());return j1().o1i_1=i,i},v(O1).e1j=function(n,r,t,a){var e;try{e=this.f1j(this.d1j(n,r,t,a))}catch(s){var i;if(s instanceof xe){var l=s,u=l4;i=u.g1j(lE(l))}else throw s;e=i}return e},v(O1).h1j=function(n,r,t,a){var e;try{var i=c3.sq(new f7(r,t,n),a.n1i()),l=l4;e=l.g1j(uE(i))}catch(_){var u;if(_ instanceof xe){var s=_,f=l4;u=f.g1j(sE(s))}else throw _;e=u}return e},v(O1).i1j=function(n){t6.o1h(n)},v(O1).j1j=function(){var n=T8();return"["+n2(n,",",o,o,o,o,vE)+"]"},v(O1).k1j=function(n){var r=y4();r.z17_1=fE(n)},v(O1).l1j=function(n){var r=fb().xy(n),t=r??_l(),a=y4();a.y17_1=oE(t)},v(O1).m1j=function(n,r,t){var a=i4.rx(n),e;if(a==null)return new Int32Array([r,t]);e=a;var i=e,l=i4.ty(i,r,t),u=l.qb(),s=l.rb();return new Int32Array([u,s])},v(O1).n1j=function(){var n=t6.j13(),r=l4;return r.g1j(kE(n))},v(O1).o1j=function(n,r,t,a,e){var i=An().px(n),l=i??An().du_1;if(l.jl_1.m()){var u=l4;return u.g1j(pE)}var s=I3.e13(l),f=R4.n14(l,r,t,a,e),_=R4.p14(l,r,t,a,e),h=s.f13(l.ll_1).w1(),c=bE,d=new kt(c),g=I0(h,d),k=l4;return k.g1j(EE(f,_,s,l,r,t,a,e,g))},v(O1).p1j=function(n){return An().px(n)!=null},v(O1).q1j=function(n,r,t,a){return ha.oy(n,r,t,a)},v(O1).r1j=function(n,r){var t=r.n1i(),a;if(n.length===w(t.uj_1,t.vj_1)){var e;n:{for(var i=0,l=n.length;i<l;){var u=n[i];i=i+1|0;var s=J().zk_1;if(!(O(s,o0)?s:d1()).r1(u)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw E1(u1(f))}var _=c3.uq(n,t);return j1().o1i_1=_,_},v(O1).s1j=function(n,r){return n==="FRAME_PDF"?y4().f19(b3.q18(r),gr(this)):Ke.y1e(r,gr(this),Qc(this,n))},v(O1).t1j=function(n,r){return n==="FRAME_PDF"?b6(Ke.n1e(r,gr(this),Lc()),"_instructions.pdf","_frame_instructions.pdf"):Ke.n1e(r,gr(this),Qc(this,n))},v(O1).u1j=function(n,r,t,a,e,i){var l=x1().l1c(n,r,t,a,e,i),u=J().zk_1.t1(t),s=u==null?null:u.fh_1,f=s??"Color "+t,_=J1([j("Color",f),j("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),j("Shows inside",""+(l.m1b_1-2|0)+" x "+(l.n1b_1-2|0)+" studs")]);return y4().e19("Frame "+l.m1b_1+" x "+l.n1b_1,l.k1b_1,l.m1b_1,l.n1b_1,o,i,o,_)},v(O1).v1j=function(n,r,t){var a=Oe,e=R6(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===r){i=u;break n}}i=null}var s=i,f=ym(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var d=a.p19(n,s,_,j0().nn(this.q1i_1)),g=y1(S1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.eh_1;g.f(m)}return La(g)},v(O1).w1j=function(n,r){var t=Oe,a=n>>16&255,e=n>>8&255,i=n&255,l=R6(),u;n:{for(var s=l.j();s.k();){var f=s.l();if(f.x1_1===r){u=f;break n}}u=null}return t.q19(a,e,i,u,j0().nn(this.q1i_1)).eh_1},v(O1).x1j=function(n,r,t){var a=this,e=he(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}i=null}var s=i,f=s??nr(),_=R6(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var g=h,k=g??ta(),p=An().px(t);a.q1i_1=new H4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??An().du_1)},v(O1).y1j=function(){var n=j0().nn(this.q1i_1),r=n==null?null:n.o();return r??-1},v(O1).z1j=function(n){return new wt().a1h(n)},v(O1).a1k=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw E1(u1(i))}var l=new wt,u=0,s=n.length-1|0;if(u<=s)do{var f=u;u=u+1|0,l.b1h(n[f],r[f])}while(u<=s);var _=l.c1h(t,a),h=l4;e=h.g1j(BE(_))}catch(k){var c;if(k instanceof Mr){var d=k,g=l4;c=g.g1j(CE(d))}else throw k;e=c}return e},v(O1).b1k=function(n){$2().g1h(n);var r=$2().kr_1,t=r==null?null:r.g1g();return t??""},v(O1).c1k=function(n){var r=$2(),t;B1(n)===0?t=null:t=j3().u1f(n),r.h1h(t);var a=$2().kr_1,e=a==null?null:a.g1g();return e??""},v(O1).d1k=function(n,r){var t=$2().kr_1,a;if(t==null)return"[]";a=t;for(var e=a,i=u1(b4(T2(n)?n:d1())).toLowerCase(),l=e.d1g(),u=V(),s=l.j();s.k();){var f=s.l(),_;if(r||!f.g1f()){var h,c,d;if(B1(i)===0)d=!0;else{var g=f.d1f_1.toLowerCase();d=$0(g,i)}if(d)c=!0;else{var k=f.a1f_1.toLowerCase();c=s3(k,i)}c?h=!0:h=f.b1f_1.toLowerCase()===i,_=h}else _=!1;_&&u.f(f)}var p=dn(u,300),m=l4;return m.g1j(AE(p))},v(O1).e1k=function(n){var r=$2().kr_1,t=r==null?null:r.e1g(n),a;t==null?a=null:a=t.d1f_1+" ("+t.b1f_1+")";var e=a;return e??""},v(O1).f1k=function(){var n=l4;return n.g1j(xE)},v(O1).g1k=function(n,r,t,a){this.r1i_1=new M2(n,r,t,a)},v(O1).h1k=function(n,r,t,a,e,i){var l=An().px(e),u=l??An().du_1,s=he(),f;n:{for(var _=s.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,d=new H4(n,r,o,c??nr(),o,o,o,o,o,o,o,o,o,o,o,u),g=R4.dl(a,n,r,R4.xq(d)),k=g==null?null:g.el_1;this.r1i_1=new M2(n,r,t,a,o,R4.r14(u),k)},v(O1).i1k=function(n){var r=j4(this).k1a(n);return r??-1},v(O1).j1k=function(){var n=j4(this).l1a(),r=n==null?null:n3(n),t=r==null?null:La(r);return t??new Int32Array(0)},v(O1).k1k=function(){return j4(this).i1a_1},v(O1).l1k=function(){for(var n=j4(this),r=0,t=w(n.x19_1,n.y19_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.j1a(e)?1:0,r=r+1|0}return a},v(O1).m1k=function(){return j4(this).r1a()},v(O1).n1k=function(){return j4(this).s1a()},v(O1).o1k=function(n,r,t,a,e,i,l){return j4(this).u1a(n,r,t,a,Vc(this,e),i,su(this,l))},v(O1).p1k=function(n,r,t,a){return j4(this).v1a(n,r,t,su(this,a))},v(O1).q1k=function(n,r){return j4(this).w1a(n,r)},v(O1).r1k=function(n,r,t,a,e,i){return j4(this).x1a(n,r,t,a,Vc(this,e),su(this,i))},v(O1).s1k=function(n){return j4(this).y1a(n)},v(O1).t1k=function(){return j4(this).z1a()},v(O1).u1k=function(n,r,t,a){return Z4().t1d(n,r,t,vu(this,a))},v(O1).v1k=function(n,r,t,a,e){return Z4().u1d(n,r,t,a,vu(this,e))},v(O1).w1k=function(n,r,t,a){return Z4().v1d(n,r,t,a)},v(O1).x1k=function(n,r,t,a,e,i){var l;try{var u=Z4(),s=vu(this,a),f;e.length!==0?f=e:f=null;var _=f,h;B1(i)===0?h=null:h=i;var c=h,d=u.w1d(n,r,t,s,_,c),g=l4;l=g.g1j(SE(d))}catch(b){var k;if(b instanceof u3){var p=b,m=l4;k=m.g1j(RE(p))}else throw b;l=k}return l},v(O1).y1k=function(){return j4(this).a1b()},v(O1).z1k=function(){return j4(this).b1b()},v(O1).a1l=function(){return j4(this).m1a()},v(O1).b1l=function(){var n=j4(this);return new Int32Array([n.n1a()?1:0,n.o1a()?1:0,n.p1a()?1:0,n.q1a()])},v(O1).c1l=function(n,r,t,a,e,i,l,u){var s=new at(r,t,n),f;switch(a){case"rotateLeft":f=it.g1b(s);break;case"rotateRight":f=it.f1b(s);break;case"flipH":f=it.h1b(s);break;case"flipV":f=it.i1b(s);break;case"crop":f=it.j1b(s,e,i,l,u);break;default:var _="Unknown tweak";throw Z0(u1(_))}var h=f,c=new Int32Array([h.c1b_1,h.d1b_1]),d=h.e1b_1;return rs([c,d])},v(O1).d1l=function(n,r){var t=$3(),a=gr(this),e=Q9(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw s2("Collection contains no element matching the predicate.")}var s=i,f=U_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.dj(a,s,o,d??va())},v(O1).e1l=function(n){var r=$3(),t=gr(this),a=Q9(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw s2("Collection contains no element matching the predicate.")}return r.ur(t,e)},v(O1).f1l=function(n,r){var t=Vt,a=gr(this),e=G9(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw s2("Collection contains no element matching the predicate.")}var s=i,f=U_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.ej(a,s,o,d??va())},v(O1).g1l=function(n){var r=Vt,t=gr(this),a=G9(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw s2("Collection contains no element matching the predicate.")}return r.fj(t,e)},v(O1).h1l=function(){return $3().cs(gr(this))},v(O1).i1l=function(n,r,t,a,e,i){var l=x1().l1c(n,r,t,a,e,i),u=l4;return u.g1j(FE(l,a,e,i,t))},v(O1).j1l=function(){var n=l4;return n.g1j(OE)},v(O1).f1j=function(n){var r=Vt.hi(n,eE()),t=Vt.gj(n),a=l4;return a.g1j(qB(n,r,t))},v(O1).k1l=function(n){var r=L2(),t=r.s6("grid "),a=cu(n.oi_1,",");t.s6(a).t6(10);for(var e=n.qi_1.j();e.k();){var i=e.l(),l=r.s6("B "),u=nd(i);l.s6(u).t6(10)}for(var s=n.pi_1.j();s.k();){var f=s.l(),_=r.s6("P "),h=nd(f);_.s6(h).t6(10)}for(var c=n.ri_1.j();c.k();){var d=c.l();r.s6("T "+E4(d.ku_1)+","+E4(d.lu_1)+","+d.mu_1+`
`)}for(var g=n.ui_1.j();g.k();){var k=g.l(),p=r.s6("L "),m=rd(k);p.s6(m).t6(10)}var b=n.vi_1,y="price "+E4(b.kk_1)+","+E4(b.lk_1)+","+E4(b.mk_1)+","+E4(b.nk_1)+","+E4(b.ok_1)+","+E4(b.pk_1)+","+E4(b.qk_1)+","+b.rk_1+","+b.sk_1+","+b.tk_1+","+b.uk_1+","+b.vk_1;r.s6(y).t6(10);var B=n.si_1,E="valid "+B.js_1+","+B.ks_1+","+B.ms_1+","+B.ns_1+","+B.os_1+","+B.ps_1+","+B.qs_1+","+B.rs_1;r.s6(E).t6(10);for(var C=B.ls_1.j();C.k();){var I=C.l(),A="C "+I.mp_1+"|"+I.np_1.toString()+"|"+I.pp_1+"|"+I.qp_1+"|"+I.rp_1+"|"+I.sp_1+"|"+I.tp_1+"|"+I.vp_1;r.s6(A).t6(10)}for(var q=n.ti_1.j();q.k();){for(var x=q.l(),M=x.eq_1,P=y1(S1(M,10)),L=M.j();L.k();){var D=L.l(),R=D.ho_1;P.f(R)}var F="S "+x.zp_1+"|"+x.aq_1+"|"+x.bq_1+"|"+x.cq_1+"|"+x.dq_1+"|"+u1(P)+"|"+x.fq_1.o()+"|"+x.hq_1.o()+"|"+x.iq_1.toString();r.s6(F).t6(10);for(var N=x.gq_1.j();N.k();){var W=N.l(),z=r.s6("SP "),K=rd(W);z.s6(K).t6(10)}}for(var X=n.wi_1.w1().j();X.k();){var U=X.l(),$=U.p1(),H=U.q1(),Q="N "+$+"="+H;r.s6(Q).t6(10)}var Y=n.yi_1,Z;if(Y==null)Z=null;else{for(var r1=0,n1=0,t1=Y.length;n1<t1;){var T=Y[n1];n1=n1+1|0,T&&(r1=r1+1|0)}Z=r1}var a1="PL "+n.zi_1+" "+n.bj_1+" "+Z;return r.s6(a1).t6(10),r.toString()},v(O1).l1l=function(){return J1([j("sharpen",L4("h=60")),j("clarity",L4("c=50")),j("both",L4("h=100;c=100",o,o,!1)),j("border",L4("e=B,2,3,4,1,11,F")),j("reduce-crop",L4("e=R,3,3,3,3,1,C")),j("reduce-multi",L4("e=R,1,2,3,4,1,F",o,o,o,O6())),j("sets",L4("o=1;s=31203-1:1")),j("sets-nodither",L4("o=1;s=40179-1:2",32,32,!1)),j("sets-border",L4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),j("plate-match",L4("",o,o,o,o,Cn())),j("plate-manual",L4("b=85",o,o,o,o,Cn())),j("plate-off",L4("w=0",o,o,o,o,Cn())),j("plate-reduce-multi",L4("e=R,2,2,2,2,1,F;b=86",o,o,o,O6(),Cn())),j("plate-sets",L4("o=1;s=31203-1:1",o,o,o,o,Cn())),j("baseplate-match",L4("",o,o,o,o,I5()))])},v(O1).m1l=function(){var n=V();n.f(j("default",vn()));for(var r=he().j();r.k();)for(var t=r.l(),a=u_().j();a.k();){var e=a.l();n.f(j("style-"+t.x1_1+"-"+e.x1_1,vn(48,32,t,e)))}for(var i=R6().j();i.k();){var l=i.l();n.f(j("palette-"+l.x1_1,vn(o,o,o,o,l,E8())))}for(var u=f5().j();u.k();){var s=u.l();n.f(j("rarity-"+s.x1_1,vn(o,o,o,o,f8(),s)))}n.f(j("no-dither",vn(o,o,o,o,o,o,o,!1)));var f=O6(),_=f8(),h=E8();n.f(j("not-legal",vn(o,o,f,o,_,h,o,o,!1)));var c=E2(),d=f8(),g=E8();return n.f(j("wall-not-legal",vn(o,o,c,o,d,g,o,o,!1))),n.f(j("tol0",vn(o,o,o,o,o,o,0))),n.f(j("tol20",vn(o,o,o,o,o,o,20))),n.f(j("tone",vn(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.f(j("small",vn(16,16))),n.f(j("portrait",vn(32,48))),n.f(j("max",vn(96,96,O6()))),n.y3()};var fu;function j1(){return fu==null&&new O1,fu}function AB(n){n.u1i_1||n.t1i_1.t6(44),n.u1i_1=!1}function td(n,r){n.t1i_1.t6(34);for(var t=0,a=r.length;t<a;){var e=A1(r,t);if(t=t+1|0,e===34)n.t1i_1.s6('\\"');else if(e===92)n.t1i_1.s6("\\\\");else{var i,l;if(D2(e)<32?l=!0:l=e===8232,l?i=!0:i=e===8233,i){var u=n.t1i_1.s6("\\u"),s=D2(e);u.s6(En(g6(s,16),4,48))}else n.t1i_1.t6(e)}}n.t1i_1.t6(34)}function ou(){}v(ou).g1j=function(n){var r=L2();return new A3(r).y1i(n),r.toString()};var l4;function HI(){return l4}function A3(n){this.t1i_1=n,this.u1i_1=!0}v(A3).c1j=function(n){AB(this),td(this,n),this.t1i_1.t6(58),this.u1i_1=!0},v(A3).v1i=function(n,r){this.c1j(n),td(this,r),this.u1i_1=!1},v(A3).w1i=function(n,r){this.c1j(n),this.t1i_1.q8(r),this.u1i_1=!1},v(A3).b1j=function(n,r){this.c1j(n),this.t1i_1.s6(Hw(r)?r.toString():"0"),this.u1i_1=!1},v(A3).z1i=function(n,r){this.c1j(n),this.t1i_1.p8(r),this.u1i_1=!1},v(A3).x1i=function(n,r){this.c1j(n),this.t1i_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,G0(i)>0&&this.t1i_1.t6(44),this.t1i_1.q8(e)}this.t1i_1.t6(93),this.u1i_1=!1},v(A3).y1i=function(n){this.t1i_1.t6(123),this.u1i_1=!0,n(this),this.t1i_1.t6(125),this.u1i_1=!1},v(A3).a1j=function(n,r,t){this.c1j(n),this.t1i_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),l=a;a=l+1|0,G0(l)>0&&this.t1i_1.t6(44),this.u1i_1=!0,t(this,i)}this.t1i_1.t6(93),this.u1i_1=!1};function xB(){return j1().j1l()}function MB(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g){return j1().f1j(j1().d1j(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,g)))}function PB(n,r,t,a,e,i,l,u,s,f,_,h,c){return j1().f1j(j1().r1j(n,new wr(r,t,a,e,i,l,u,s,f,_,h,c)))}function SB(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return j1().e1j(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,g,k))}function RB(n,r,t,a,e,i,l,u,s,f,_,h,c,d,g,k){return j1().h1j(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,g,k))}function TB(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return j1().f1j(j1().r1j(n,new wr(r,t,a,e,i,l,u,s,f,_,h,c,d)))}function LB(n){return j1().i1j(n)}function FB(){return j1().n1j()}function OB(n){return j1().k1j(n)}function NB(n){return j1().l1j(n)}function DB(){return j1().j1j()}function zB(n,r,t){return j1().m1j(n,r,t)}function GB(n,r,t,a,e){return j1().o1j(n,r,t,a,e)}function WB(n){return j1().p1j(n)}function UB(n,r,t,a){return j1().q1j(n,r,t,a)}function XB(n,r,t,a,e,i){return j1().h1k(n,r,t,a,e,i)}function HB(n){return j1().i1k(n)}function KB(){return j1().j1k()}function $B(){return j1().k1k()}function JB(){return j1().l1k()}function YB(n,r){return j1().s1j(n,r)}function ZB(n,r){return j1().t1j(n,r)}function QB(n,r,t){return j1().v1j(n,r,t)}function VB(n,r){return j1().w1j(n,r)}function nC(n,r,t){return j1().x1j(n,r,t)}function rC(){return j1().y1j()}function tC(n){return j1().z1j(n)}function aC(n,r,t,a){return j1().a1k(n,r,t,a)}function eC(n){return j1().b1k(n)}function iC(n){return j1().c1k(n)}function lC(n,r){return j1().d1k(n,r)}function uC(n){return j1().e1k(n)}function sC(){return j1().f1k()}function vC(n,r,t,a){return j1().g1k(n,r,t,a)}function fC(){return j1().m1k()}function oC(){return j1().n1k()}function _C(n,r,t,a,e,i,l){return j1().o1k(n,r,t,a,e,i,l)}function hC(n,r,t,a){return j1().p1k(n,r,t,a)}function cC(n,r){return j1().q1k(n,r)}function dC(n,r,t,a,e,i){return j1().r1k(n,r,t,a,e,i)}function wC(){return j1().t1k()}function gC(){return j1().y1k()}function kC(n){return j1().s1k(n)}function pC(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function mC(n,r,t,a){return j1().u1k(n,r,t,a)}function bC(n,r,t,a,e){return j1().v1k(n,r,t,a,e)}function yC(n,r,t,a){return j1().w1k(n,r,t,a)}function jC(n,r,t,a,e,i){return j1().x1k(n,r,t,a,e,i)}function EC(n){var r=d3().zs(n);return r??""}function BC(n,r){var t=d3().at(n,r),a=t==null?null:rn(t);return a??-1}function CC(){return j1().z1k()}function IC(){return j1().a1l()}function qC(){return j1().b1l()}function AC(n,r,t,a,e,i,l,u){return j1().c1l(n,r,t,a,e,i,l,u)}function xC(n,r){return j1().d1l(n,r)}function MC(n){return j1().e1l(n)}function PC(n,r){return j1().f1l(n,r)}function SC(n,r,t,a,e,i){return j1().u1j(n,r,t,a,e,i)}function RC(n,r,t,a,e,i){return j1().i1l(n,r,t,a,e,i)}function TC(n){return j1().g1l(n)}function LC(){return j1().h1l()}function FC(n,r,t){for(var a=j1().m1l(),e=y1(S1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb(),f=u+`
`+j1().k1l(j1().d1j(n,r,t,s));e.f(f)}return Br(e)}function OC(n,r,t,a){j1().i1j(a);for(var e=j1().l1l(),i=y1(S1(e,10)),l=e.j();l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=s+`
`+j1().k1l(j1().d1j(n,r,t,f));i.f(_)}return Br(i)}function NC(n){return mm().it(n)}function DC(n,r){var t=d3().ws(wu(n),r);return Br(t)}function zC(n){var r=d3().xs(wu(n));return Br(r)}function GC(n,r){return d3().ys(n,r)}function WC(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function UC(n){return iE(n)}function XC(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}v(c2).x4=ed,Fa=new Iu,G=new G7,_i=null,Mt=new Us,r9=new Pt,F0=new z3,Mv=new xv,Kt=new Ti,$t=new Fi,I9=new Hi,q9=new Ki,A9=new Uv,ie=new S9,af=new tf,ve=new lf,vf=new sf,Vt=new X3,c3=new na,F5=new A8,N5=new O5,ih=new eh,ha=new Ee,i4=new p3,R4=new Y4,K8=new H8,gl=new wl,Sl=new Pl,Oe=new Fe,it=new et,b3=new ht,t0=new y3,Jl=new $l,Ke=new u7,s7=new ru,uu=new lu,t6=new Ye,I3=new v7,Qe=new Aa,ni=new Ve,l4=new ou;export{UB as autoSharpen,zB as buildLevelSize,DB as buildLevelsJson,NB as builderNotes,GC as canTryNextModel,xB as catalogJson,MB as convertMosaic,SB as convertMosaicExtras,XC as defaultModel,mC as designDescribeAsk,yC as designEncode,jC as designParse,bC as designRefineAsk,pC as designSystem,WC as drawingInstructions,kC as editApply,fC as editBegin,oC as editEnd,hC as editFill,qC as editFlags,IC as editGrid,KB as editLimited,_C as editLine,JB as editLockedMask,vC as editOpen,XB as editOpenExtras,dC as editRect,gC as editRedo,$B as editRefused,HB as editRemaining,cC as editReplace,CC as editRevert,wC as editUndo,PC as exportCart,TC as exportCartName,xC as exportCsv,MC as exportCsvName,YB as exportProBytes,ZB as exportProName,LC as exportSummary,sC as extraColorsJson,WB as extrasValid,RC as frameKitJson,SC as frameKitPdf,BC as geminiRetryWait,EC as geminiThinking,UC as imagePrompt,NC as isImageRequest,LB as loadSets,VB as nearestColor,zC as orderImageModels,DC as orderTextModels,OC as parityExtrasRun,FC as parityRun,rC as partColorCount,GB as poolJson,RB as previewMosaicExtras,eC as rebrickableBuiltIn,aC as rebrickableImport,iC as rebrickableInstall,tC as rebrickableWants,PB as rebuildMosaic,TB as rebuildMosaicExtras,QB as searchColors,FB as setListJson,nC as setPartContext,OB as showBuildLevel,lC as studChoicesJson,uC as studPartName,AC as tweakImage};
