typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),l=arguments[2],u=l===void 0?t:l>>0,s=u<0?Math.max(t+u,0):Math.min(u,t);i<s;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof Math.hypot>"u"&&(Math.hypot=function(){for(var n=0,r=arguments.length,t=0;t<r;t++){if(arguments[t]===1/0||arguments[t]===-1/0)return 1/0;n+=arguments[t]*arguments[t]}return Math.sqrt(n)}),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var g=Math.imul,di=ArrayBuffer.isView,wu=Math.clz32,a8=Math.hypot;X2(wi,"CharSequence"),X2(Ta,"Comparable"),S(gi,"Number"),X2(G3,"Sequence"),S(yi,o,o,o,[G3]),S(Bi),s2(Au),S(_4,"Char",o,o,[Ta]),X2(R1,"Collection"),X2(Sn,"Set",o,o,[R1]),X2(l2,"List",o,o,[R1]),X2(M3,"Entry"),X2(o0,"Map"),X2(Rn,"MutableIterable"),s2(Mu),S(U1,"Enum",o,o,[Ta]),s2(Pu),S(e1,"Long",o,gi,[Ta]),X2(D1,"FunctionAdapter"),W1(cs,"Digit"),W1(ws,"Letter"),X2(A1,"Comparator"),W1(Xi,"Unit"),S(m4,"AbstractCollection",o,o,[R1]),S(gn,"AbstractMutableCollection",o,m4,[R1,Rn]),S(d6,"IteratorImpl"),S(ys,"ListIteratorImpl",o,d6),S(x4,"AbstractMutableList",o,gn,[l2,R1,Rn]),X2(l3,"RandomAccess"),S(Cr,"SubList",o,x4,[l3]),S(W4,"AbstractMap",o,o,[o0]),S(Ir,"AbstractMutableMap",o,W4,[o0]),S(Ln,"AbstractMutableSet",o,gn,[R1,Rn,Sn]),s2(Is),S(h2,"ArrayList",V,x4,[l2,R1,Rn,l3]),S(g4,"HashMap",j0,Ir,[o0]),S(L3,"HashMapKeys",o,Ln,[R1,Rn,Sn]),S(kn,"HashMapValues",o,gn,[R1,Rn]),S(pn,"HashMapEntrySetBase",o,Ln,[R1,Rn,Sn]),S(Zi,"HashMapEntrySet",o,pn),S(Ha),S(F3,"HashMapKeysDefault",o,Ln),S(Ka),S(O3,"HashMapValuesDefault",o,gn),S(i3,"HashSet",qr,Ln,[R1,Rn,Sn]),s2(Ks),S(Fn,"Itr"),S(n9,"KeysItr",o,Fn),S(r9,"ValuesItr",o,Fn),S(Ja,"EntriesItr",o,Fn),S(w6,"EntryRef",o,o,[M3]);function od(n){var r;n:{var t;if(N(n,R1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,l;if(i!=null&&N(i,M3)?l=this.v6(i):l=!1,!l){r=!1;break n}}r=!0}return r}X2(Js,"InternalMap"),S(c2,"InternalHashMap",Qi,o,[Js]),S(xr,"LinkedHashMap",x0,g4,[o0]),W1(Ys,"EmptyHolder"),S(On,"LinkedHashSet",Ar,i3,[R1,Rn,Sn]),X2(Zt,"Continuation"),S(m8,"InterceptedCoroutine",o,o,[Zt]),S(D3,"CoroutineImpl",o,m8,[Zt]),W1(St,"CompletedContinuation",o,o,[Zt]),S(i9,o,o,D3),S(s3,"Exception",av,Error),S(k4,"RuntimeException",nv,s3),S(Rt,"UnsupportedOperationException",u3,k4),S(Mr,"IllegalArgumentException",Qs,k4),S(Tt,"NoSuchElementException",e2,k4),S(Lt,"IndexOutOfBoundsException",iv,k4),S(g6,"IllegalStateException",lv,k4),S(Ft,"ConcurrentModificationException",l9,k4),S(Ot,"ArithmeticException",vv,k4),S(Nt,"NumberFormatException",fv,Mr),S(Dt,"Error",_v,Error),S(y8,"NoWhenBranchMatchedException",s9,k4),S(E8,"NullPointerException",v9,k4),S(B8,"ClassCastException",f9,k4),S(Sr,"KClassImpl"),S(I8,"PrimitiveKClassImpl",o,Sr),W1(cv,"NothingKClassImpl",o,Sr),X2(Ya,"KProperty1"),S(Za,"CharacterCodingException",wv,s3),S(r4,"StringBuilder",L2,o,[wi]),s2(M8),S(bn,"Regex"),S(c9,"RegexOption",o,U1),S(p6,"MatchGroup"),X2(U9,"MatchNamedGroupCollection",o,o,[R1]),S(Gt,o,o,m4,[U9]),S(A4,"AbstractList",o,m4,[l2]),S(S8,o,o,A4),S(m6),S(b6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(y6,"AbstractIterator"),S(Ut,"SubList",o,A4,[l3]),S(Xt,"IteratorImpl"),S(Mv,"ListIteratorImpl",o,Xt),s2(z3),S(L8),S(F8),s2(Rv),S(E6,"AbstractSet",o,m4,[Sn]),S($t,o,o,E6),S(Ht,o,o,m4),s2(O8),s2(Fv),S(A2,"ArrayDeque",g9,x4),W1(D8,"EmptyIterator"),W1(M4,"EmptyList",o,o,[l2,l3]),S(Nr,"IndexedValue"),S(y9,"IndexingIterable"),S(z8,"IndexingIterator"),X2(Nv,"MapWithDefault",o,o,[o0]),W1(U4,"EmptyMap",o,o,[o0]),S(G8,"IntIterator"),S(W8,"SequenceScope",o,o,o,[1]),S(W3,"SequenceBuilderIterator",W3,W8,[Zt],[1]),S(U8),S(X8,"TransformingSequence",o,o,[G3]),S($8),S(H8,"FilteringSequence",o,o,[G3]),X2(B9,"DropTakeSequence",o,o,[G3]),S(K8),S(Yt,"DropSequence",o,o,[G3,B9]),W1(yn,"EmptySet",o,o,[Sn]),S(x9,o,o,y6),S(X4,"RingBuffer",o,A4,[l3]),Sw(B6,D3,o,[1]),W1(J8,"ReverseOrderComparator",o,o,[A1]),W1(Y8,"NaturalOrderComparator",o,o,[A1]),S(C6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(Kv,"Key");function iI(n){}X2(_p,"ContinuationInterceptor"),W1(ie,"EmptyCoroutineContext"),S(Z8,"CoroutineSingletons",o,U1),S(Dr,"EnumEntriesList",o,A4,[l2,l3]),s2(Qv),S(f3,"IntProgression"),S(un,"IntRange",o,f3),S(Q8,"IntProgressionIterator",o,G8),s2(L9),W1(uf,"State"),S(e7,"LinesIterator"),S(i7),S(l7,"DelimitedRangesSequence",o,o,[G3]),S(W9,o,o,o,[G3]),S(ve,"UnsafeLazyImpl"),W1(ff,"UNINITIALIZED_VALUE"),s2(_f),S(U3,"Failure"),S(u7,"NotImplementedError",u7,Dt),S(zr,"Pair"),S(y2,"Triple"),S(Qt,"BrickMarketplace",o,U1),S(h3,"MarketplaceQuote"),S(x6,"CostSuggestionActionType",o,U1),S(Un,"CostSavingSuggestion"),S(A6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(X3,"MarketplaceCartBuilder"),S(M6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(P6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(Gr,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S($3,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(S6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(oe),W1(ra,"MosaicConverterEngine"),S(v7,"MarketplaceCsvFormat",o,U1),W1(Xn,"MosaicExporter"),S(J3,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(Y3,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(R6,"GeminiModelFailover",o,o,o,[2]),W1(i5,"ImageRequestParser"),S(o7,"AvailabilityTier",o,U1),S(T1,"BrickColor"),S(w3,"PalettePreset",o,U1),S(Y1,"BrickPartType",o,U1),S(de,"BuildStyle",o,U1),s2(f_),S(L6,"BackingSystem",o,U1),S(_7,"RarityPreference",o,U1),W1(Bn,"BrickCatalog"),s2(M_),S(i4,"SizePreset"),S($4,"MosaicConfig",$4),S(H4,"PlacedPiece"),S(Kn,"TechnicPinConnection"),S(q7,"ValidationSeverity",o,U1),S(D6,"ValidationCategory",o,U1),S(S4,"ValidationIssue"),S(ua,"ValidationReport"),S(In,"PartBomLine"),S(rr,"StepFocusRegion"),S(sa,"PlacedBefore",o,E6),S(qn,"BuildStep"),S(va,"PricingSummary"),S(tr,"MosaicResult"),S(x7,"PartCondition",o,U1),S(V_,"Used"),S(nh,"Pair"),S(z6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(M7,"AlikeColors"),S(H2,"ByteSink",H2),W1(Ee,"Checksums"),S(oa,"Bits"),W1(P7,"Deflate"),W1(S7,"ZipArchive"),W1(G5,"PngEncoder"),S(X5,"EdgeMode",o,U1),S(H5,"ImageFit",o,U1),S(vn,"StudRect"),s2(oh),S(K4,"EdgeBuffer",K4),S(_a,"SetStudStyle",o,U1),s2(Q5),S(U6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(J4,"BuildExtras",J4),W1(Be,"ImageSharpen"),S(k3,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(Ur,"sam$kotlin_Comparator$0",o,o,[A1,D1]),s2(p3),S(wa,"BuildLevel",o,U1),s2(sl),S(Ie,"BuilderNoteChoice",o,U1),S(ol,"Swap"),S(_l,"SwapRow"),S(hl,"KeepRow"),S(D7,"Sizes"),S(qe,"Family"),S(ga,"Option"),S(G7,"Item"),S(ka,"Ground"),S(Dh,"FNode"),S(U7,"WallNode"),S(H6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(K6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(Xr,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(Ae),W1(J6,"BuilderNotes"),S(Me,"SetShortageException",o,s3),S(gl,"SetPoolLine"),S(Jh,"SetContribution"),S(Yh,"SetBuildReport"),S(Zh,"SetFit"),S(kl,"StudPlan"),S(Y6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(ir,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(Z6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(Y4,"ExtrasEngine"),W1(Y7,"ConstrainedSolver"),W1(ml,"FramePartShapes"),S(Q7,"Part3D"),S(Vh,"Label"),S(nc,"Picture"),S(rc,"Mesh"),S(Q6,"DoubleList",Q6),S(Hr,"IntList",Hr),W1(ma,"FrameRender3D"),W1(V7,"FrameScene"),S(Mn,"PdfPageWriter"),W1(ri,"PdfFont"),S(ti,"PageBuilder"),S(ba,"PartPictures",ba),S(sc,"FrameLine"),S(hc,"StepGroup"),S(V6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(nt,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(rt,"InstructionPdf"),W1(Ll,"MosaicRasterSize"),W1(Oe,"BrickColorIds"),W1(Ne,"BrickColorQuery"),S(ze,"MirrorMode",o,U1),S(M2,"MosaicEditSession"),S(et,"PixelImage"),W1(it,"ImageTweaks"),S(O0,"FramePiece"),S(Ea,"KitLine"),S(m3,"Kit"),S(Ge),W1(B2,"MosaicFrame"),S(We,"IndexedImage"),S(ut,"Painter"),S(st,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(vt,"MosaicRaster"),S(Ul,"PixelDesign"),S(Ba,"PixelDesignException",o,g6),S(Kl,"MiniJson"),S(ot,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(Ue),S(Xe),W1(or,"PixelDesignAi"),S(Ca,"Grid"),S($e,"Resolved"),S(n6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(_t,"PlateBacking"),S(ht,"ProExportKind",o,U1),W1(ct,"ExportText"),S(dt,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(j3,"LDrawModel"),W1(Ql,"StudioPackage"),W1(fi,"ProExports"),S(Ye,"RbColor"),s2(Uc),S(Ze,"RbPart"),s2(ru),S(hr,"RebrickableCatalog"),S(Hc,"ColorRow"),S(Kc,"PartRow"),s2(au),S(wt,"sam$kotlin_Comparator$0",o,o,[A1,D1]),S(gt,"RebrickableImporter",gt),W1(iu,"Csv"),S(cr,"StudPart"),W1(E3,"Rebrickable"),W1(Q4,"StudParts"),S(vu,"MiniJson"),S(Zc,"SetPartInfo"),S(Qc,"SetColorInfo"),S(Vc,"MosaicSetInfo"),s2(fu),S(nd,"SetCatalog"),W1(Qe,"SetLibrary"),S(C3,"PoolKey"),S(kt,"sam$kotlin_Comparator$0",o,o,[A1,D1]),s2(_i),S(Ve,"PiecePool"),S(rd,"SetSuggestion"),S(e6,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(Aa,"SetSuggester"),S(dr,"PickABrickRegion",o,U1),S(hi,"Bitmap"),W1(r8,"Color"),S(wr,"WebConfig"),S(pt,"sam$kotlin_Comparator$0",o,o,[A1,D1]),W1(O1,"WebBridge"),s2(du),S(x3,"Json");function wi(){}function Ta(){}function gi(){}function _d(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,l=n.length-1|0;if(i<=l)do{var u=i;if(i=i+1|0,s1(r,n[u]))return u}while(i<=l)}return-1}function e8(n){return n.length-1|0}function hd(n){return new un(0,cd(n))}function cd(n){return n.length-1|0}function dd(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,wd(n,L2(),r,t,a,e,i,l).toString()}function wd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)nf(r,h,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function gd(n){return new un(0,md(n))}function ki(n){return bd(n,V())}function kd(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function gu(n){switch(n.length){case 0:return h0();case 1:return n4(n[0]);default:return jd(n)}}function ku(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,yd(n,L2(),r,t,a,e,i,l).toString()}function pu(n){switch(n.length){case 0:return zn();case 1:return $a(n[0]);default:return Ed(n,t9(n.length))}}function mu(n){var r;switch(n.length){case 0:r=h0();break;case 1:r=n4(n[0]);break;default:var t=n.slice();r=h6(t);break}return r}function pd(n){switch(n.length){case 0:return zn();case 1:return $a(n[0]);default:return bu(n,t9(n.length))}}function md(n){return n.length-1|0}function bd(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,e!=null&&r.f(e)}return r}function jd(n){for(var r=j1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function yd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)u!=null?r.e(u(h)):r.e(h.toString());else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function Ed(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function bu(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function Bd(n,r){return Cd(n,r)>=0}function ju(n){var r;switch(n.length){case 0:throw v2("Array is empty.");case 1:r=n[0];break;default:throw E1("Array has more than one element.")}return r}function Cd(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function yu(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function r2(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Id(n,L2(),r,t,a,e,i,l).toString()}function Id(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=n.j();n:for(;f.k();){var _=f.l();if(s=s+1|0,s>1&&r.e(t),i<0||s<=i)nf(r,_,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function J2(n){if(n.m())throw v2("List is empty.");return n.n(0)}function n3(n){if(N(n,R1)){var r;switch(n.o()){case 0:r=zn();break;case 1:var t;N(n,l2)?t=n.n(0):t=n.j().l(),r=$a(t);break;default:r=i8(n,t9(n.o()));break}return r}return tp(i8(n,Ar()))}function nn(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw E1(u1(t))}if(r===0)return h0();if(N(n,R1)){if(r>=n.o())return t3(n);if(r===1)return n4(ji(n))}var a=0,e=j1(r),i=n.j();n:for(;i.k();){var l=i.l();if(e.f(l),a=a+1|0,a===r)break n}return b9(e)}function E0(n,r){if(N(n,R1)){if(n.o()<=1)return t3(n);var t=Br(n),a=xt(t)?t:d1();return Xw(a,r),h6(a)}var e=l8(n);return ms(e,r),e}function Eu(n,r){return Ld(n,r,r,!0)}function u6(n){return t3(Fd(n))}function Y2(n,r){if(N(r,R1)){var t=j1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=c8(n);return ln(a,r),a}}function pi(n){if(n.m())throw v2("List is empty.");return n.n(Or(n))}function La(n){return n.m()?null:n.n(0)}function Bu(n){return new yi(n)}function r3(n){if(N(n,R1)){if(n.o()<=1)return t3(n);var r=Br(n),t=xt(r)?r:d1();return $w(t),h6(t)}var a=l8(n);return rg(a),a}function qd(n,r){var t=n.j();if(!t.k())throw e2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function xd(n,r){var t=n.j();if(!t.k())throw e2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)>0&&(a=e)}return a}function mi(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function Cu(n){var r;if(N(n,R1)?r=n.o()<=1:r=!1,r)return t3(n);var t=l8(n);return Hw(t),t}function Ad(n){return new y9(zd(n))}function Md(n){return E0(n,vp())}function bi(n){return c8(n)}function Fa(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function Pd(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw E1(u1(t))}if(r===0)return t3(n);var a;if(N(n,R1)){var e=n.o()-r|0;if(e<=0)return h0();if(e===1)return n4(Od(n));if(a=j1(e),N(n,l2)){if(N(n,l3)){var i=r,l=n.o();if(i<l)do{var u=i;i=i+1|0,a.f(n.n(u))}while(i<l)}else for(var s=n.q(r);s.k();){var f=s.l();a.f(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.f(c):_=_+1|0}return b9(a)}function ji(n){if(N(n,l2))return J2(n);var r=n.j();if(!r.k())throw v2("Collection is empty.");return r.l()}function Sd(n){if(N(n,l2))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function q2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Rd(n,r){var t=Vk(r);if(t.m())return t3(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.f(i)}return a}function t3(n){if(N(n,R1)){var r;switch(n.o()){case 0:r=h0();break;case 1:var t;N(n,l2)?t=n.n(0):t=n.j().l(),r=n4(t);break;default:r=bi(n);break}return r}return b9(l8(n))}function Td(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function i8(n,r){for(var t=n.j();t.k();){var a=t.l();r.f(a)}return r}function l8(n){return N(n,R1)?bi(n):i8(n,V())}function Ld(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,ep(r,t);var e;if(N(n,l3)?e=N(n,l2):e=!1,e){var i=n.o(),l=(i/t|0)+((i%t|0)===0?0:1)|0,u=j1(l),s=0;n:for(;0<=s&&s<i;){var f=m2(r,i-s|0);if(f<r&&!a)break n;var _=j1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var d=n.n(c+s|0);_.f(d)}while(h<f);u.f(_),s=s+t|0}return u}for(var w=V(),k=ip(n.j(),r,t,a,!1);k.k();){var p=k.l();w.f(p)}return w}function Fd(n){var r;return N(n,R1)?r=Rg(n):r=i8(n,Ar()),r}function Od(n){if(N(n,l2))return pi(n);var r=n.j();if(!r.k())throw v2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function Nd(n){if(N(n,l2))return Dd(n);var r=n.j();if(!r.k())throw v2("Collection is empty.");var t=r.l();if(r.k())throw E1("Collection has more than one element.");return t}function Dd(n){var r;switch(n.o()){case 0:throw v2("List is empty.");case 1:r=n.n(0);break;default:throw E1("List has more than one element.")}return r}function yi(n){this.s_1=n}v(yi).j=function(){return this.s_1.j()};function zd(n){return function(){return n.j()}}function z4(n,r){return r<=-2147483648?Vv().t_1:T3(n,r-1|0)}function Ei(n,r){return le.u(n,r,-1)}function m2(n,r){return n>r?r:n}function m0(n,r){return n<r?r:n}function s6(n,r){return n<r?r:n}function v6(n,r,t){if(r>t)throw E1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function F1(n,r,t){if(r>t)throw E1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function yt(n,r,t){if(r>t)throw E1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function a3(n,r){return pp(r>0,r),le.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function Iu(n,r){return new X8(n,r)}function Gd(n,r){return new H8(n,!0,r)}function Wd(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw E1(u1(t))}var a;return r===0?a=n:N(n,B9)?a=n.y(r):a=new Yt(n,r),a}function Ud(n){var r=n.j();if(!r.k())return h0();var t=r.l();if(!r.k())return n4(t);var a=V();for(a.f(t);r.k();)a.f(r.l());return a}function Xd(n,r){return $d(new X8(n,r))}function qu(n){return new Bi(n)}function $d(n){var r=Hd(n,Kd);return N(r,G3)?r:d1()}function Hd(n,r){return new H8(n,!1,r)}function Bi(n){this.z_1=n}v(Bi).j=function(){return this.z_1.j()};function Kd(n){return n==null}function rn(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw E1(u1(t))}return p4(n,0,m2(r,n.length))}function Jd(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw E1(u1(t))}return rn(n,m0(n.length-r|0,0))}function Yd(n){return B1(n)===1?U2(n,0):null}function lI(n){return n}function uI(n){return n}function Zd(n){var r=n&65535;return r}function R2(n,r){return n-r|0}function Qd(n,r){return R2(n.a1_1,r instanceof _4?r.a1_1:d1())}function xu(n,r){return Fi(n+r|0)}function yr(n,r){return n-r|0}function D2(n){return n}function Z2(n){return String.fromCharCode(n)}function Vd(n,r){return r instanceof _4?n===r.a1_1:!1}function nw(n){return n}function Au(){Ci=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var Ci;function rw(){return Ci==null&&new Au,Ci}function _4(n){rw(),this.a1_1=n}v(_4).l1=function(n){return R2(this.a1_1,n)},v(_4).d=function(n){return Qd(this,n)},v(_4).toString=function(){return Z2(this.a1_1)},v(_4).equals=function(n){return Vd(this.a1_1,n)},v(_4).hashCode=function(){return nw(this.a1_1)};function R1(){}function Sn(){}function l2(){}function M3(){}function o0(){}function Rn(){}function Mu(){}var Oa;function sI(){return Oa}function U1(n,r){this.x1_1=n,this.y1_1=r}v(U1).z1=function(n){return u2(this.y1_1,n.y1_1)},v(U1).d=function(n){return this.z1(n instanceof U1?n:d1())},v(U1).equals=function(n){return this===n},v(U1).hashCode=function(){return jw(this)},v(U1).toString=function(){return this.x1_1};function Q2(n){var r=n==null?null:u1(n);return r??"null"}function Pu(){Ii=this,this.a2_1=new e1(0,-2147483648),this.b2_1=new e1(-1,2147483647),this.c2_1=8,this.d2_1=64}var Ii;function tw(){return Ii==null&&new Pu,Ii}function e1(n,r){tw(),gi.call(this),this.e2_1=n,this.f2_1=r}v(e1).g2=function(n){return S3(this,n)},v(e1).d=function(n){return this.g2(n instanceof e1?n:d1())},v(e1).toString=function(){return s8(this,10)},v(e1).equals=function(n){var r;return n instanceof e1?r=an(this,n):r=!1,r},v(e1).hashCode=function(){return vw(this)},v(e1).valueOf=function(){return G4(this)};function aw(n){var r;return n<0?r=-n:r=n,r}function D1(){}function Er(n){var r="BooleanArray",t=ew(Array(n),!1);return t.$type$=r,t}function ew(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function h4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function qi(){return f6(),Su}var Su;function xi(){return f6(),Ru}var Ru,iw;function Na(){return f6(),Tu}var Tu;function Ai(){return f6(),Lu}var Lu;function Fu(){return f6(),Ou}var Ou;function lw(n){return f6(),xi()[0]=n,new e1(Na()[Ai()],Na()[Fu()])}function t2(n){return f6(),(n|0)===n?X1(n):(xi()[0]=n,g(Na()[Fu()],31)+Na()[Ai()]|0)}var Nu;function f6(){Nu||(Nu=!0,Su=new ArrayBuffer(8),Ru=new Float64Array(qi()),iw=new Float32Array(qi()),Tu=new Int32Array(qi()),xi()[0]=-1,Lu=Na()[0]!==0?1:0,Ou=1-Ai()|0)}function P3(){return q0(),Du}var Du;function u8(){return q0(),zu}var zu;function Gu(){return q0(),Wu}var Wu;function uw(){return q0(),Uu}var Uu;function e3(){return q0(),Xu}var Xu;function $u(){return q0(),Hu}var Hu,sw;function S3(n,r){if(q0(),an(n,r))return 0;var t=wn(n),a=wn(r);return t&&!a?-1:!t&&a?1:wn(o6(n,r))?-1:1}function tn(n){return q0(),n.e2_1}function G4(n){return q0(),n.f2_1*4294967296+fw(n)}function s8(n,r){if(q0(),_6(n))return"0";if(wn(n))if(an(n,e3())){var t=C0(r),a=d4(n,t),e=tn(o6(z2(a,t),n)),i=s8(a,r);return i+e.toString(r)}else return"-"+s8(c4(n),r);for(var l=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,u=Et(Math.pow(r,l)),s=n,f="";;){var _=d4(s,u),h=tn(o6(s,z2(_,u))),c=h.toString(r);if(s=_,_6(s))return c+f;for(;c.length<l;)c="0"+c;f=c+f}}function an(n,r){return q0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function vw(n){return q0(),n.e2_1^n.f2_1}function C0(n){return q0(),new e1(n,n<0?-1:0)}function wn(n){return q0(),n.f2_1<0}function o6(n,r){return q0(),V2(n,c4(r))}function fw(n){return q0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function _6(n){return q0(),n.f2_1===0&&n.e2_1===0}function z2(n,r){if(q0(),_6(n))return P3();if(_6(r))return P3();if(an(n,e3()))return Ku(r)?e3():P3();if(an(r,e3()))return Ku(n)?e3():P3();if(wn(n)){var t;return wn(r)?t=z2(c4(n),c4(r)):t=c4(z2(c4(n),r)),t}else if(wn(r))return c4(z2(n,c4(r)));if(Ju(n,$u())&&Ju(r,$u()))return Et(G4(n)*G4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,l=n.e2_1&65535,u=r.f2_1>>>16|0,s=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,d=0,w=0;return w=w+g(l,_)|0,d=d+(w>>>16|0)|0,w=w&65535,d=d+g(i,_)|0,c=c+(d>>>16|0)|0,d=d&65535,d=d+g(l,f)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+g(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+g(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+g(l,s)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((g(a,_)+g(e,f)|0)+g(i,s)|0)+g(l,u)|0)|0,h=h&65535,new e1(d<<16|w,h<<16|c)}function c4(n){return q0(),V2(ow(n),new e1(1,0))}function Et(n){if(q0(),c6(n))return P3();if(n<=-9223372036854776e3)return e3();if(n+1>=9223372036854776e3)return uw();if(n<0)return c4(Et(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new e1(t,a)}function V2(n,r){q0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,l=r.f2_1>>>16|0,u=r.f2_1&65535,s=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,d=0;return d=d+(i+f|0)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+(e+s|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+u|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+l|0)|0,_=_&65535,new e1(c<<16|d,_<<16|h)}function Ku(n){return q0(),(n.e2_1&1)===1}function Ju(n,r){return q0(),S3(n,r)<0}function ow(n){return q0(),new e1(~n.e2_1,~n.f2_1)}function d4(n,r){if(q0(),_6(r))throw ev("division by zero");if(_6(n))return P3();if(an(n,e3())){if(an(r,u8())||an(r,Gu()))return e3();if(an(r,e3()))return u8();var t=Da(n,1),a=_w(d4(t,r),1);if(an(a,P3()))return wn(r)?u8():Gu();var e=o6(n,z2(r,a));return V2(a,d4(e,r))}else if(an(r,e3()))return P3();if(wn(n)){var i;return wn(r)?i=d4(c4(n),c4(r)):i=c4(d4(c4(n),r)),i}else if(wn(r))return c4(d4(n,c4(r)));for(var l=P3(),u=n;cw(u,r);){for(var s=G4(u)/G4(r),f=Math.max(1,Math.floor(s)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=Et(f),d=z2(c,r);wn(d)||hw(d,u);)f=f-h,c=Et(f),d=z2(c,r);_6(c)&&(c=u8()),l=V2(l,c),u=o6(u,d)}return l}function Da(n,r){q0();var t=r&63;return t===0?n:t<32?new e1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new e1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function _w(n,r){q0();var t=r&63;return t===0?n:t<32?new e1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new e1(0,n.e2_1<<(t-32|0))}function hw(n,r){return q0(),S3(n,r)>0}function cw(n,r){return q0(),S3(n,r)>=0}function Yu(n,r){return q0(),o6(n,z2(d4(n,r),r))}function Bt(n,r){return q0(),new e1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function dw(n,r){return q0(),new e1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function v8(n){q0();var r;return n instanceof e1?r=n:r=Et(n),r}function ww(n){return q0(),qt(n)&&n.$type$==="LongArray"}function gw(n){return q0(),n!=null?ww(n):!1}var Zu;function q0(){if(!Zu){Zu=!0,Du=C0(0),zu=C0(1),Wu=C0(-1),Uu=new e1(-1,2147483647),Xu=new e1(0,-2147483648),Hu=C0(16777216);var n=Array;sw=new I8(n,"LongArray",gw)}}function U2(n,r){var t;return Mi(n)?t=x1(n,r):t=n.b(r),t}function Mi(n){return typeof n=="string"}function x1(n,r){return n.charCodeAt(r)}function B1(n){var r;return Mi(n)?r=n.length:r=n.a(),r}function R3(n,r,t){var a;return Mi(n)?a=p4(n,r,t):a=n.c(r,t),a}function kw(n){return dd(n,", ","[","]",o,o,mw)}function Qu(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!ss(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var l=e;if(e=e+1|0,!s1(t[l],a[l]))return!1}while(e<i);return!0}function pw(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=g(t,31)+I1(r[i])|0}while(a<e);return t}function mw(n){return u1(n)}function u2(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=Vu(n,r):r instanceof e1?a=Vu(n,G4(r)):a=ns(n,r),t=a;break;case"string":case"boolean":case"bigint":t=ns(n,r);break;default:t=bw(n,r);break}return t}function Vu(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function ns(n,r){return n<r?-1:n>r?1:0}function bw(n,r){return n.d(r)}function jw(n){return Pi(n)}function n0(n){return n=n===o?null:n,Object.create(n)}function vI(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function Pi(n){if(!("kotlinHashCodeValue$"in n)){var r=rs(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function rs(){return Math.random()*4294967296|0}function u1(n){var r;return n==null?r="null":ss(n)?r="[...]":typeof n.toString!="function"?r=yw(n):r=n.toString(),r}function yw(n){return Object.prototype.toString.call(n)}function s1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(Oi(n)&&Oi(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!qt(n.$bound)||!qt(r.$bound))return!1;var i=n.$bound,l=r.$bound;return Qu(i,l)}return n===r}function I1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():Pi(n);break;case"function":t=Oi(n)?Ew(n):Pi(n);break;case"number":t=t2(n);break;case"boolean":t=x2(n);break;case"string":t=b2(String(n));break;case"bigint":t=Bw(n);break;case"symbol":t=Cw(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function Ew(n){var r=n.$flags;r=g(31,r)+I1(n.$id)|0;var t=g(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&qt(e)){var i=e;r=g(31,r)+pw(i)|0}return r}function x2(n){return n?1231:1237}function b2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var l=n.charCodeAt(i);r=g(r,31)+l|0}while(i!==e);return r}function Bw(n){var r=BigInt(32),t=BigInt(4294967295),a=aw(n),e=0,i;n<0?i=-1:i=1;var l=i;n:for(;;){if(a==0)break n;var u=a&t,s=Number(u);e=g(31,e)+s|0,a=a>>r}return g(e,l)}function Cw(n){var r=Iw(n)?qw():xw(),t=r.get(n);if(t!==o)return t;var a=rs();return r.set(n,a),a}function Iw(n){return Symbol.keyFor(n)!=o}function qw(){return Si===o&&(Si=new Map),Si}function xw(){return Ri===o&&(Ri=new WeakMap),Ri}var Si,Ri;function fI(n){var r="Should be lowered";throw Q0(u1(r))}function oI(n){var r="Should be lowered";throw Q0(u1(r))}function _0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function v(n){return n.prototype}function Aw(n,r){var t;if(ts(n)){var a;if(ts(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function ts(n){return n===o}function f8(n,r,t){Ti(n,"message",Aw(r,t)),Ti(n,"cause",t),Ti(n,"name",Object.getPrototypeOf(n).constructor.name)}function Ti(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function Tn(){throw s9()}function Mw(){throw v9()}function d1(){throw f9()}function a2(n){var r;return n==null?Mw():r=n,r}function _I(){return es()}function as(n,r,t,a,e,i){var l=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:l,defaultConstructor:t}}function S(n,r,t,a,e,i,l,u){var s="class";Li(s,n,r,t,a,e,i,l,u)}function Li(n,r,t,a,e,i,l,u,s){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=as(n,t,a,u,s,l);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var d=i[h];h=h+1|0,Object.assign(_,d.prototype),_[d.Symbol]=!0}n==="interface"&&(r.Symbol=es())}function es(){return"#__interface_"+Pw()}function Pw(){return za===o&&(za=0),za=za+1|0,za}var za;function W1(n,r,t,a,e,i,l,u){var s="object";Li(s,n,r,t,a,e,i,l,u)}function X2(n,r,t,a,e,i,l,u){var s="interface";Li(s,n,r,t,a,e,i,l,u)}function Sw(n,r,t,a){S(n,"Lambda",o,r,t,a,o,o)}function hI(n,r,t,a){S(n,"Coroutine",o,r,t,a,o,o)}function cI(n,r,t,a){S(n,"FunctionReference",o,r,t,a,o,o)}function s2(n,r,t,a){W1(n,"Companion",o,r,t,a,o,o)}function is(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var l=n[0],u=new l.constructor(r);l.$type$!=null&&(u.$type$=l.$type$),r=0;var s=0,f=n.length-1|0;if(s<=f)do{var _=s;s=s+1|0;var h=n[_],c=0,d=h.length-1|0;if(c<=d)do{var w=c;c=c+1|0;var k=r;r=k+1|0,u[k]=h[w]}while(w!==d)}while(_!==f);return u}function w4(n){return n<<24>>24}function X1(n){var r;return n instanceof e1?r=tn(n):r=Rw(n),r}function Rw(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function Tw(n){return n<<16>>16}function Fi(n){var r=X1(n),t=Tw(r);return Zd(t)}function T3(n,r){return new un(n,r)}function Lw(){return It(),ls}var ls;function Ct(){return It(),as("class",o,o,o,o,o)}function o8(n,r,t,a,e,i){return It(),a.get=a,a.set=e,a.callableName=n,Fw(a,Ow(r,e),t)}function Fw(n,r,t){It(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function Ow(n,r){return It(),Lw()[n][r==null?0:1]}function Ga(n,r,t,a,e,i){return It(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var us;function It(){if(!us){us=!0;var n=[Ct(),Ct()],r=[Ct(),Ct()];ls=[n,r,[Ct(),Ct()]]}}function ss(n){return qt(n)||di(n)}function qt(n){return Array.isArray(n)}function Oi(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function N(n,r){return n[r.Symbol]===!0}function xt(n){var r;return qt(n)?r=!n.$type$:r=!1,r}function Nw(n){var r;return typeof n=="number"?r=!0:r=n instanceof e1,r}function Wa(n){var r=typeof n;return r==="string"||r==="boolean"||Nw(n)||N(n,Ta)}function T2(n){return typeof n=="string"||N(n,wi)}function dI(){return Dw(),o}var o,vs;function Dw(){vs||(vs=!0,o=void 0)}function zw(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function Ua(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}var a=n.length,e;if(r<16||a<16)e=o9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Ni(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}return ik(n,r,null)}function Gw(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function Di(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}var a=n.length,e;if(r<16||a<16)e=o9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Ww(n){var r=void 0;n.sort(r)}function fs(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw E1(u1(t))}var a=n.length,e;if(r<16||a<16)e=o9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Uw(n,r){return Qu(n,r)}function zi(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function h6(n){return new h2(n)}function Xw(n,r){n.length>1&&xs(n,r)}function $w(n){n.length>1&&ug(n)}function At(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function Gi(n,r,t){for(var a=new Int32Array(t),e=0,i=0,l=0,u=0,s=n.length;u<s;){var f=x1(n,u);u=u+1|0;var _=r[D2(f)];if(i=i|(_&31)<<l,_<32){var h=e;e=h+1|0,a[h]=i,i=0,l=0}else l=l+5|0}return a}function Hw(n){var r=(n.o()/2|0)-1|0;if(r<0)return U;var t=Or(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function os(n){return _s(n)>=0}function _s(n){var r=D2(n),t=hs(ds().l2_1,r),a=r-ds().l2_1[t]|0;return a<10?a:-1}function hs(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function cs(){Wi=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var Wi;function ds(){return Wi==null&&new cs,Wi}function Kw(n){return Jw(n)!==0}function Jw(n){var r=D2(n),t=hs(_8().m2_1,r),a=_8().m2_1[t],e=(a+_8().n2_1[t]|0)-1|0,i=_8().o2_1[t];if(r>e)return 0;var l=i&3;if(l===0){var u=2,s=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,s=s+(i>>u&127)|0,s>r)return 3;if(u=u+7|0,s=s+(i>>u&127)|0,s>r)return 0;u=u+7|0}while(f<=1);return 3}if(i<=7)return l;var h=r-a|0,c=i<=31?h%2|0:h;return i>>g(2,c)&3}function ws(){Ui=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=B1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=x1(n,e);r[D2(i)]=e}while(t<=a);var l="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",u=Gi(l,r,222),s=new Int32Array(u.length),f=0,_=u.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?s[h]=u[h]:s[h]=s[h-1|0]+u[h]|0}while(f<=_);this.m2_1=s;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=Gi(c,r,222);var d="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=Gi(d,r,222)}var Ui;function _8(){return Ui==null&&new ws,Ui}function Yw(n){var r=D2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function A1(){}function Xa(n){for(var r=x0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),l=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,l)}return r}function c6(n){return n!==n}function Zw(n){var r;return n===0?r=0:r=1<<(31-wu(n)|0),r}function gs(n){return n===1/0||n===-1/0}function Qw(n){return lw(n)}function Vw(n){return!gs(n)&&!c6(n)}function Xi(){}v(Xi).toString=function(){return"kotlin.Unit"};var U;function wI(){return U}function Br(n){var r;return n.toArray!==void 0?r=n.toArray():r=ps(n),r}function z0(n){return n<0&&Nk(),n}function j2(n,r,t,a,e){F0.j2(a,e,n.length);var i=e-a|0;if(F0.j2(t,t+i|0,r.length),di(r)&&di(n)){var l=n.subarray(a,e);r.set(l,t)}else if(n!==r||t<=a){var u=0;if(u<i)do{var s=u;u=u+1|0,r[t+s|0]=n[a+s|0]}while(u<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function ks(n,r){return r}function ps(n){return Dk(n)}function ng(n,r){return Array(r)}function n4(n){var r=[n];return new h2(r)}function ms(n,r){js(n,r)}function bs(n){return Jk([n])}function q4(n){return n<0&&Wk(),n}function $a(n){return ap([n])}function gI(n){return n}function rg(n){js(n,Hv())}function js(n,r){if(n.o()<=1)return U;var t=Br(n);xs(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function gn(){m4.call(this)}v(gn).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.f(a)&&(r=!0)}return r},v(gn).toJSON=function(){return this.toArray()},v(gn).s2=function(){};function d6(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}v(d6).k=function(){return this.t2_1<this.v2_1.o()},v(d6).l=function(){if(!this.k())throw e2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},v(d6).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw Q0(u1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function ys(n,r){this.c3_1=n,d6.call(this,n),F0.d3(r,this.c3_1.o()),this.t2_1=r}function Cr(n,r,t){x4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,F0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}v(Cr).i3=function(n,r){F0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},v(Cr).n=function(n){return F0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},v(Cr).y2=function(n){F0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},v(Cr).k2=function(n,r){return F0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},v(Cr).o=function(){return this.h3_1},v(Cr).s2=function(){return this.f3_1.s2()};function x4(){gn.call(this),this.x2_1=0}v(x4).f=function(n){return this.s2(),this.i3(this.o(),n),!0},v(x4).j=function(){return new d6(this)},v(x4).r=function(n){return this.n1(n)>=0},v(x4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(x4).q=function(n){return new ys(this,n)},v(x4).o1=function(n,r){return new Cr(this,n,r)},v(x4).equals=function(n){return n===this?!0:n!=null&&N(n,l2)?F0.k3(this,n):!1},v(x4).hashCode=function(){return F0.l3(this)};function Ir(){W4.call(this),this.o3_1=null,this.p3_1=null}v(Ir).q3=function(){return new F3(this)},v(Ir).r3=function(){return new O3(this)},v(Ir).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},v(Ir).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},v(Ir).s2=function(){};function Ln(){gn.call(this)}v(Ln).equals=function(n){return n===this?!0:n!=null&&N(n,Sn)?Kt.v3(this,n):!1},v(Ln).hashCode=function(){return Kt.w3(this)};function Es(n){if(!(n>=0)){var r="capacity must be non-negative.";throw E1(u1(r))}return Array(n)}function h8(n,r,t){n.fill(null,r,t)}function Bs(n,r){return Ni(n,r)}function Cs(n,r){n[r]=null}function Is(){$i=this;var n=this,r=j1(0);r.i_1=!0,n.x3_1=r}var $i;function qs(){return $i==null&&new Is,$i}function tg(n){var r=[];return h2.call(n,r),n}function V(){return tg(n0(v(h2)))}function ag(n,r){var t=[];if(h2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw E1(u1(a))}return r}function j1(n){return ag(n,n0(v(h2)))}function eg(n,r){var t=Br(n);return h2.call(r,t),r}function c8(n){return eg(n,n0(v(h2)))}function ig(n,r){var t=n.o();return n.h_1.length=n.o()+r|0,t}function Hi(n,r){return F0.j3(r,n.o()),r}function lg(n,r){return F0.d3(r,n.o()),r}function h2(n){qs(),x4.call(this),this.h_1=n,this.i_1=!1}v(h2).y3=function(){return this.s2(),this.i_1=!0,this.o()>0?this:qs().x3_1},v(h2).o=function(){return this.h_1.length},v(h2).n=function(n){return this.h_1[Hi(this,n)]},v(h2).k2=function(n,r){this.s2(),Hi(this,n);var t=this.h_1[n];return this.h_1[n]=r,t},v(h2).f=function(n){return this.s2(),this.h_1.push(n),this.x2_1=this.x2_1+1|0,!0},v(h2).i3=function(n,r){this.s2(),this.h_1.splice(lg(this,n),0,r),this.x2_1=this.x2_1+1|0},v(h2).p=function(n){if(this.s2(),n.m())return!1;for(var r=ig(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=z0(i);this.h_1[r+l|0]=e}return this.x2_1=this.x2_1+1|0,!0},v(h2).y2=function(n){this.s2(),Hi(this,n),this.x2_1=this.x2_1+1|0;var r;return n===Or(this)?r=this.h_1.pop():r=this.h_1.splice(n,1)[0],r},v(h2).z3=function(){this.s2();var n=this;n.h_1=[],this.x2_1=this.x2_1+1|0},v(h2).n1=function(n){return _d(this.h_1,n)},v(h2).toString=function(){return kw(this.h_1)},v(h2).a4=function(){return[].slice.call(this.h_1)},v(h2).toArray=function(){return this.a4()},v(h2).s2=function(){if(this.i_1)throw u3()};var d8;function xs(n,r){if(As()){var t=sg(r);n.sort(t)}else Ms(n,0,e8(n),r)}function ug(n){if(As()){var r=vg;n.sort(r)}else Ms(n,0,e8(n),Hv())}function As(){var n=d8;if(n!=null)return n;d8=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=fg;r.sort(e);var i=1,l=r.length;if(i<l)do{var u=i;i=i+1|0;var s=r[u-1|0],f=r[u];if((s&3)===(f&3)&&s>=f)return!1}while(i<l);return d8=!0,!0}function Ms(n,r,t,a){var e=n.length,i=Array(e),l=Ki(n,i,r,t,a);if(l!==n){var u=r;if(u<=t)do{var s=u;u=u+1|0,n[s]=l[s]}while(s!==t)}}function Ki(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,l=Ki(n,r,t,i,e),u=Ki(n,r,i+1|0,a,e),s=l===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var d=l[f],w=u[_];e.compare(d,w)<=0?(s[c]=d,f=f+1|0):(s[c]=w,_=_+1|0)}else f<=i?(s[c]=l[f],f=f+1|0):(s[c]=u[_],_=_+1|0)}while(c!==a);return s}function sg(n){return function(r,t){return n.compare(r,t)}}function vg(n,r){return u2(n,r)}function fg(n,r){return(n&3)-(r&3)|0}function Ji(n,r){return Ir.call(r),g4.call(r),r.f4_1=n,r}function Ps(n){return Ji(Qi(),n),n}function j0(){return Ps(n0(v(g4)))}function og(n,r,t){return Ji(Gs(n,r),t),t}function Ss(n,r){return og(n,1,r),r}function _g(n){return Ss(n,n0(v(g4)))}function Rs(n,r){return Ji(gg(n),r),r}function Yi(n){return Rs(n,n0(v(g4)))}v(g4).z3=function(){this.f4_1.z3()},v(g4).r1=function(n){return this.f4_1.h4(n)},v(g4).s1=function(n){return this.f4_1.s1(n)},v(g4).q3=function(){return new L3(this.f4_1)},v(g4).r3=function(){return new kn(this.f4_1)},v(g4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new Zi(this.f4_1);this.g4_1=t,r=t}else r=n;return r},v(g4).t1=function(n){return this.f4_1.t1(n)},v(g4).r2=function(n,r){return this.f4_1.r2(n,r)},v(g4).o=function(){return this.f4_1.o()},v(g4).i4=function(n){return this.f4_1.i4(n)};function g4(){this.g4_1=null}function L3(n){Ln.call(this),this.j4_1=n}v(L3).o=function(){return this.j4_1.o()},v(L3).m=function(){return this.j4_1.o()===0},v(L3).r=function(n){return this.j4_1.h4(n)},v(L3).f=function(n){throw u3()},v(L3).p=function(n){throw u3()},v(L3).j=function(){return this.j4_1.k4()},v(L3).s2=function(){return this.j4_1.l4()};function kn(n){gn.call(this),this.m4_1=n}v(kn).o=function(){return this.m4_1.o()},v(kn).m=function(){return this.m4_1.o()===0},v(kn).n4=function(n){return this.m4_1.s1(n)},v(kn).r=function(n){return this.n4(n)},v(kn).o4=function(n){throw u3()},v(kn).f=function(n){return this.o4(n)},v(kn).p4=function(n){throw u3()},v(kn).p=function(n){return this.p4(n)},v(kn).j=function(){return this.m4_1.q4()},v(kn).s2=function(){return this.m4_1.l4()};function Zi(n){pn.call(this,n)}v(Zi).j=function(){return this.s4_1.t4()};function pn(n){Ln.call(this),this.s4_1=n}v(pn).o=function(){return this.s4_1.o()},v(pn).m=function(){return this.s4_1.o()===0},v(pn).u4=function(n){return this.s4_1.w4(n)},v(pn).r=function(n){return n!=null&&N(n,M3)?this.u4(n!=null&&N(n,M3)?n:d1()):!1},v(pn).v4=function(n){throw u3()},v(pn).f=function(n){return this.v4(n!=null&&N(n,M3)?n:d1())},v(pn).p=function(n){throw u3()},v(pn).m1=function(n){return this.s4_1.x4(n)},v(pn).s2=function(){return this.s4_1.l4()};function Ha(n){this.y4_1=n}v(Ha).k=function(){return this.y4_1.k()},v(Ha).l=function(){return this.y4_1.l().p1()},v(Ha).w2=function(){return this.y4_1.w2()};function F3(n){Ln.call(this),this.z4_1=n}v(F3).a5=function(n){throw b8("Add is not supported on keys")},v(F3).f=function(n){return this.a5(n)},v(F3).h4=function(n){return this.z4_1.r1(n)},v(F3).r=function(n){return this.h4(n)},v(F3).j=function(){var n=this.z4_1.w1().j();return new Ha(n)},v(F3).o=function(){return this.z4_1.o()},v(F3).s2=function(){return this.z4_1.s2()};function Ka(n){this.b5_1=n}v(Ka).k=function(){return this.b5_1.k()},v(Ka).l=function(){return this.b5_1.l().q1()},v(Ka).w2=function(){return this.b5_1.w2()};function O3(n){gn.call(this),this.c5_1=n}v(O3).o4=function(n){throw b8("Add is not supported on values")},v(O3).f=function(n){return this.o4(n)},v(O3).n4=function(n){return this.c5_1.s1(n)},v(O3).r=function(n){return this.n4(n)},v(O3).j=function(){var n=this.c5_1.w1().j();return new Ka(n)},v(O3).o=function(){return this.c5_1.o()},v(O3).s2=function(){return this.c5_1.s2()};function w8(n,r){return Ln.call(r),i3.call(r),r.d5_1=n,r}function Ts(n){return w8(Qi(),n),n}function qr(){return Ts(n0(v(i3)))}function hg(n,r){w8(zs(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function Ls(n,r,t){return w8(Gs(n,r),t),t}function cg(n,r){return Ls(n,1,r),r}function Fs(n){return cg(n,n0(v(i3)))}v(i3).f=function(n){return this.d5_1.r2(n,!0)==null},v(i3).r=function(n){return this.d5_1.h4(n)},v(i3).m=function(){return this.d5_1.o()===0},v(i3).j=function(){return this.d5_1.k4()},v(i3).o=function(){return this.d5_1.o()};function i3(){}function Os(n,r){return Zw(g(m0(r,1),3))}function Ns(n,r){return wu(r)+1|0}function Ds(n){if(n.o5_1.l5_1!==n.q5_1)throw sv("The backing map has been modified after this entry was obtained.")}function dg(n){return g8(8,n),n}function Qi(){return dg(n0(v(c2)))}function g8(n,r){return c2.call(r,Es(n),null,new Int32Array(n),new Int32Array(Os(Pt,n)),2,0),r}function zs(n){return g8(n,n0(v(c2)))}function wg(n,r){return g8(n.o(),r),r.i4(n),r}function gg(n){return wg(n,n0(v(c2)))}function kg(n,r,t){if(g8(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw E1(u1(a))}return t}function Gs(n,r){return kg(n,r,n0(v(c2)))}function Mt(n){return n.e5_1.length}function N3(n){return n.h5_1.length}function k8(n){n.l5_1=n.l5_1+1|0}function Ws(n,r){pg(n,r)?Xs(n,!0):mg(n,n.j5_1+r|0)}function pg(n,r){var t=Mt(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(Mt(n)/4|0)}function mg(n,r){if(r<0)throw rv("too many elements");if(r>Mt(n)){var t=F0.r5(Mt(n),r);n.e5_1=Bs(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:Bs(e,t),n.g5_1=Ua(n.g5_1,t);var i=Os(Pt,t);i>N3(n)&&$s(n,i)}}function Us(n){var r=n.f5_1;if(r!=null)return r;var t=Es(Mt(n));return n.f5_1=t,t}function p8(n,r){return r==null?0:g(I1(r),-1640531527)>>>n.k5_1|0}function Xs(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}h8(n.e5_1,a,n.j5_1),e==null||h8(e,a,n.j5_1),n.j5_1=a}function $s(n,r){k8(n),n.j5_1>n.m5_1&&Xs(n,!1),n.h5_1=new Int32Array(r),n.k5_1=Ns(Pt,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!bg(n,a))throw Q0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function bg(n,r){for(var t=p8(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function Vi(n,r){for(var t=p8(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(s1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function jg(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&s1(a2(n.f5_1)[t],r))return t}return-1}function Hs(n,r){n.l4();n:for(;;)for(var t=p8(n,r),a=m2(g(n.i5_1,2),N3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=Mt(n)){Ws(n,1);continue n}var l=n.j5_1;n.j5_1=l+1|0;var u=l;return n.e5_1[u]=r,n.g5_1[u]=t,n.h5_1[t]=u+1|0,n.m5_1=n.m5_1+1|0,k8(n),e>n.i5_1&&(n.i5_1=e),u}if(s1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){$s(n,g(N3(n),2));continue n}var s=t;t=s-1|0,s===0&&(t=N3(n)-1|0)}}function yg(n,r){Cs(n.e5_1,r);var t=n.f5_1;t==null||Cs(t,r),Eg(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,k8(n)}function Eg(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0);var l=n.h5_1[t];if(e=e+1|0,e>n.i5_1||l===0)return n.h5_1[a]=0,U;var u=p8(n,n.e5_1[l-1|0]);((u-t|0)&(N3(n)-1|0))>=e&&(n.h5_1[a]=l,n.g5_1[l-1|0]=a,a=t,e=0)}}function Bg(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function Cg(n,r){var t=Hs(n,r.p1()),a=Us(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return s1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function Ig(n,r){if(r.m())return!1;Ws(n,r.o());for(var t=r.j(),a=!1;t.k();)Cg(n,t.l())&&(a=!0);return a}function Ks(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var Pt;function kI(){return Pt}function Fn(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}v(Fn).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},v(Fn).k=function(){return this.x5_1<this.w5_1.j5_1},v(Fn).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw Q0(u1(n))}this.w5_1.l4(),yg(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},v(Fn).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw l9()};function n9(n){Fn.call(this,n)}v(n9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function r9(n){Fn.call(this,n)}v(r9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=a2(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function Ja(n){Fn.call(this,n)}v(Ja).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new w6(this.w5_1,this.y5_1);return this.a6(),t},v(Ja).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:I1(t),e=a??0,i=a2(this.w5_1.f5_1)[this.y5_1],l=i==null?null:I1(i),u=e^(l??0);return this.a6(),u},v(Ja).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw e2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];s1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=a2(this.w5_1.f5_1)[this.y5_1];s1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function w6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}v(w6).p1=function(){return Ds(this),this.o5_1.e5_1[this.p5_1]},v(w6).q1=function(){return Ds(this),a2(this.o5_1.f5_1)[this.p5_1]},v(w6).equals=function(n){var r,t;return n!=null&&N(n,M3)?t=s1(n.p1(),this.p1()):t=!1,t?r=s1(n.q1(),this.q1()):r=!1,r},v(w6).hashCode=function(){var n=this.p1(),r=n==null?null:I1(n),t=r??0,a=this.q1(),e=a==null?null:I1(a);return t^(e??0)},v(w6).toString=function(){return Q2(this.p1())+"="+Q2(this.q1())};function c2(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=Ns(Pt,N3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}v(c2).o=function(){return this.m5_1},v(c2).u6=function(){this.l4(),this.n5_1=!0},v(c2).s1=function(n){return jg(this,n)>=0},v(c2).t1=function(n){var r=Vi(this,n);return r<0?null:a2(this.f5_1)[r]},v(c2).h4=function(n){return Vi(this,n)>=0},v(c2).r2=function(n,r){var t=Hs(this,n),a=Us(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},v(c2).i4=function(n){this.l4(),Ig(this,n.w1())},v(c2).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);h8(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||h8(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,k8(this)},v(c2).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&N(n,o0)?t=Bg(this,n):t=!1,r=t}return r},v(c2).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},v(c2).toString=function(){var n=Rr(2+g(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},v(c2).l4=function(){if(this.n5_1)throw u3()},v(c2).w4=function(n){var r=Vi(this,n.p1());return r<0?!1:s1(a2(this.f5_1)[r],n.q1())},v(c2).v6=function(n){return this.w4(N(n,M3)?n:d1())},v(c2).k4=function(){return new n9(this)},v(c2).q4=function(){return new r9(this)},v(c2).t4=function(){return new Ja(this)};function Js(){}function qg(n){return Ps(n),xr.call(n),n}function x0(){return qg(n0(v(xr)))}function xg(n,r){return Ss(n,r),xr.call(r),r}function mn(n){return xg(n,n0(v(xr)))}function Ag(n,r){return Rs(n,r),xr.call(r),r}function Mg(n){return Ag(n,n0(v(xr)))}v(xr).s2=function(){return this.f4_1.l4()};function xr(){}function Pg(n){return Ts(n),On.call(n),n}function Ar(){return Pg(n0(v(On)))}function Sg(n,r){return hg(n,r),On.call(r),r}function Rg(n){return Sg(n,n0(v(On)))}function Tg(n,r,t){return Ls(n,r,t),On.call(t),t}function Lg(n,r){return Tg(n,1,r),r}function t9(n){return Lg(n,n0(v(On)))}function Fg(n,r){return w8(n,r),On.call(r),r}function Og(n){return Fg(n,n0(v(On)))}function Ys(){a9=this;var n=this,r=zs(0);r.u6(),n.c7_1=Og(r)}var a9;function Ng(){return a9==null&&new Ys,a9}v(On).y3=function(){return this.d5_1.u6(),this.o()>0?this:Ng().c7_1},v(On).s2=function(){return this.d5_1.l4()};function On(){}function l3(){}function D3(n){m8.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}v(D3).m7=function(){return a2(this.l7_1)},v(D3).n7=function(n){for(var r=this,t=of(n)?null:n,a=zp(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===I6())return U;t=i,a=null}catch(c){var l=c;t=null,a=l}e.q7();var u=a2(e.f7_1);if(u instanceof D3)r=u;else{if(a!=null){var s=a,f=cf(s);u.r7(f)}else{var _=t,h=_;u.r7(h)}return U}}},v(D3).r7=function(n){return this.n7(n)};function St(){}v(St).m7=function(){var n="This continuation is already complete";throw Q0(u1(n))},v(St).n7=function(n){var r="This continuation is already complete";throw Q0(u1(r))},v(St).r7=function(n){return this.n7(n)},v(St).toString=function(){return"This continuation is already complete"};var e9;function pI(){return e9}function m8(){this.p7_1=null}v(m8).q7=function(){var n=this.p7_1;n!=null&&n!==this&&a2(this.m7().s7(P9)).t7(n),this.p7_1=e9};function Dg(n,r,t){return new i9(t,n,r,t)}function mI(n,r,t){throw new u7("It is intrinsic method")}function i9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,D3.call(this,N(n,Zt)?n:d1())}v(i9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function zg(n){return Nn(n),Rt.call(n),n}function u3(){var n=zg(n0(v(Rt)));return _0(n,u3),n}function Gg(n,r){return Pr(n,r),Rt.call(r),r}function b8(n){var r=Gg(n,n0(v(Rt)));return _0(r,b8),r}function Rt(){_0(this,Rt)}function Zs(n){return Nn(n),Mr.call(n),n}function Qs(){var n=Zs(n0(v(Mr)));return _0(n,Qs),n}function Vs(n,r){return Pr(n,r),Mr.call(r),r}function E1(n){var r=Vs(n,n0(v(Mr)));return _0(r,E1),r}function Mr(){_0(this,Mr)}function Nn(n){return tv(n),k4.call(n),n}function nv(){var n=Nn(n0(v(k4)));return _0(n,nv),n}function Pr(n,r){return j8(n,r),k4.call(r),r}function rv(n){var r=Pr(n,n0(v(k4)));return _0(r,rv),r}function k4(){_0(this,k4)}function tv(n){return f8(n),s3.call(n),n}function av(){var n=tv(n0(v(s3)));return _0(n,av),n}function j8(n,r){return f8(r,n),s3.call(r),r}function ev(n){var r=j8(n,n0(v(s3)));return _0(r,ev),r}function s3(){_0(this,s3)}function Wg(n){return Nn(n),Tt.call(n),n}function e2(){var n=Wg(n0(v(Tt)));return _0(n,e2),n}function Ug(n,r){return Pr(n,r),Tt.call(r),r}function v2(n){var r=Ug(n,n0(v(Tt)));return _0(r,v2),r}function Tt(){_0(this,Tt)}function Xg(n){return Nn(n),Lt.call(n),n}function iv(){var n=Xg(n0(v(Lt)));return _0(n,iv),n}function $g(n,r){return Pr(n,r),Lt.call(r),r}function Dn(n){var r=$g(n,n0(v(Lt)));return _0(r,Dn),r}function Lt(){_0(this,Lt)}function Hg(n){return Nn(n),g6.call(n),n}function lv(){var n=Hg(n0(v(g6)));return _0(n,lv),n}function uv(n,r){return Pr(n,r),g6.call(r),r}function Q0(n){var r=uv(n,n0(v(g6)));return _0(r,Q0),r}function g6(){_0(this,g6)}function Kg(n){return Nn(n),Ft.call(n),n}function l9(){var n=Kg(n0(v(Ft)));return _0(n,l9),n}function Jg(n,r){return Pr(n,r),Ft.call(r),r}function sv(n){var r=Jg(n,n0(v(Ft)));return _0(r,sv),r}function Ft(){_0(this,Ft)}function Yg(n){return Nn(n),Ot.call(n),n}function vv(){var n=Yg(n0(v(Ot)));return _0(n,vv),n}function Zg(n,r){return Pr(n,r),Ot.call(r),r}function u9(n){var r=Zg(n,n0(v(Ot)));return _0(r,u9),r}function Ot(){_0(this,Ot)}function Qg(n){return Zs(n),Nt.call(n),n}function fv(){var n=Qg(n0(v(Nt)));return _0(n,fv),n}function Vg(n,r){return Vs(n,r),Nt.call(r),r}function ov(n){var r=Vg(n,n0(v(Nt)));return _0(r,ov),r}function Nt(){_0(this,Nt)}function nk(n){return f8(n),Dt.call(n),n}function _v(){var n=nk(n0(v(Dt)));return _0(n,_v),n}function rk(n,r){return f8(r,n),Dt.call(r),r}function Dt(){_0(this,Dt)}function tk(n){return Nn(n),y8.call(n),n}function s9(){var n=tk(n0(v(y8)));return _0(n,s9),n}function y8(){_0(this,y8)}function ak(n){return Nn(n),E8.call(n),n}function v9(){var n=ak(n0(v(E8)));return _0(n,v9),n}function E8(){_0(this,E8)}function ek(n){return Nn(n),B8.call(n),n}function f9(){var n=ek(n0(v(B8)));return _0(n,f9),n}function B8(){_0(this,B8)}function o9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var l=e,u=e;e=u+1|0,i[l]=n[u]}return r}function ik(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function C8(n){return new ve(n)}function L0(n){var r;if(c6(n))throw E1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=X1(Math.round(n)),r}function hv(n){return n<0?-n|0:n}function lk(n){var r;if(c6(n))throw E1("Cannot round NaN value.");return n>G4(new e1(-1,2147483647))?r=new e1(-1,2147483647):n<G4(new e1(0,-2147483648))?r=new e1(0,-2147483648):r=v8(Math.round(n)),r}function I8(n,r,t){Sr.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}v(I8).l8=function(){return this.i8_1},v(I8).m8=function(){return this.j8_1};function Sr(){}v(Sr).equals=function(n){var r;return n instanceof cv?r=!1:n instanceof Sr?r=s1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},v(Sr).hashCode=function(){var n=this.m8(),r=n==null?null:b2(n);return r??0},v(Sr).toString=function(){return"class "+this.m8()};function cv(){}function Ya(){}function dv(n){n.lastIndex=0}function uk(n){return Za.call(n,null),n}function wv(){var n=uk(n0(v(Za)));return _0(n,wv),n}function Za(n){j8(n,this),_0(this,Za)}function sk(n,r){return gv(r),r}function Rr(n){return sk(n,n0(v(r4)))}function gv(n){return r4.call(n,""),n}function L2(){return gv(n0(v(r4)))}function r4(n){this.q6_1=n}v(r4).a=function(){return this.q6_1.length},v(r4).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(B1(r)-1|0))t=U2(r,n);else throw Dn("index: "+n+", length: "+this.a()+"}");return t},v(r4).c=function(n,r){return p4(this.q6_1,n,r)},v(r4).t6=function(n){return this.q6_1=this.q6_1+Z2(n),this},v(r4).e=function(n){return this.q6_1=this.q6_1+Q2(n),this},v(r4).n8=function(n,r,t){return this.o8(n??"null",r,t)},v(r4).r6=function(n){return this.q6_1=this.q6_1+Q2(n),this},v(r4).p8=function(n){return this.q6_1=this.q6_1+n,this},v(r4).q8=function(n){return this.s6(n.toString())},v(r4).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},v(r4).toString=function(){return this.q6_1},v(r4).r8=function(){return this.q6_1="",this},v(r4).o8=function(n,r,t){var a=u1(n);return F0.s8(r,t,a.length),this.q6_1=this.q6_1+p4(a,r,t),this};function q8(n){var r=Z2(n).toUpperCase();return r.length>1?n:x1(r,0)}function vk(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:R2(n,128)<0?!1:os(n)||Kw(n)}function x8(n){return Yw(n)}function kv(n){return 48<=n&&n<=57?!0:R2(n,128)<0?!1:os(n)}function fk(n,r){return s8(n,Qa(r))}function Qa(n){if(!(2<=n&&n<=36))throw E1("radix "+n+" was not in valid range 2..36");return n}function pv(n){var r=+n,t;return c6(r)&&!jv(n)||r===0&&a7(n)?t=null:t=r,t}function mv(n){var r=V0(n),t;return r==null?r7(n):t=r,t}function zt(n){var r=+n;return(c6(r)&&!jv(n)||r===0&&a7(n))&&r7(n),r}function k6(n,r){return n.toString(Qa(r))}function A8(n,r){var t=n7(n,r),a;return t==null?r7(n):a=t,a}function bv(n){var r=yp(n),t;return r==null?r7(n):t=r,t}function jv(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function _9(n,r){var t=R2(n,48)>=0&&R2(n,57)<=0?yr(n,48):R2(n,65)>=0&&R2(n,90)<=0?yr(n,65)+10|0:R2(n,97)>=0&&R2(n,122)<=0?yr(n,97)+10|0:R2(n,128)<0?-1:R2(n,65313)>=0&&R2(n,65338)<=0?yr(n,65313)+10|0:R2(n,65345)>=0&&R2(n,65370)<=0?yr(n,65345)+10|0:_s(n);return t>=r?-1:t}function ok(n,r,t){return bn.call(t,n,$a(r)),t}function Tr(n,r){return ok(n,r,n0(v(bn)))}function _k(n,r){return bn.call(r,n,zn()),r}function en(n){return _k(n,n0(v(bn)))}function M8(){h9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}v(M8).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},v(M8).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var h9;function P8(){return h9==null&&new M8,h9}function hk(n){return function(r){return gk(r,n)}}function bn(n,r){P8(),this.y8_1=n,this.z8_1=n3(r),this.a9_1=new RegExp(n,wk(r,"gu")),this.b9_1=null,this.c9_1=null}v(bn).d9=function(n){dv(this.a9_1);var r=this.a9_1.exec(u1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===B1(n)},v(bn).e9=function(n){return dv(this.a9_1),this.a9_1.test(u1(n))},v(bn).f9=function(n,r){if(r<0||r>B1(n))throw Dn("Start index out of bounds: "+r+", input length: "+B1(n));return Bv(this.a9_1,u1(n),r,this.a9_1)},v(bn).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},v(bn).h9=function(n,r){if(!o3(r,92)&&!o3(r,36)){var t=u1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,hk(r))},v(bn).i9=function(n,r){var t=this.g9(n);if(t==null)return u1(n);var a=0,e=B1(n),i=Rr(e);do{var l=a2(t);i.n8(n,a,l.j9().n9()),i.e(r(l)),a=l.j9().o9()+1|0,t=l.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},v(bn).toString=function(){return this.a9_1.toString()};var yv;function ck(){if(yv)return U;yv=!0,Ev=new c9("IGNORE_CASE",0,"i"),dk=new c9("MULTILINE",1,"m")}var Ev,dk;function c9(n,r,t){U1.call(this,n,r),this.r9_1=t}function p6(n){this.s9_1=n}v(p6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},v(p6).hashCode=function(){return b2(this.s9_1)},v(p6).equals=function(n){return this===n?!0:!(!(n instanceof p6)||this.s9_1!==n.s9_1)};function wk(n,r){return r2(n,"",r,o,o,o,bk)}function Bv(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=T3(e.index,n.lastIndex-1|0);return new m6(i,e,a,r)}function gk(n,r){for(var t=0,a=L2();t<r.length;){var e=t;t=e+1|0;var i=x1(r,e);if(i===92){if(t===r.length)throw E1("The Char to be escaped is missing");var l=t;t=l+1|0,a.t6(x1(r,l))}else if(i===36){if(t===r.length)throw E1("Capturing group index is missing");if(x1(r,t)===123){t=t+1|0;var u=kk(r,t);if(t===u)throw E1("Named capturing group reference should have a non-empty name");if(u===r.length||x1(r,u)!==125)throw E1("Named capturing group reference is missing trailing '}'");var s=p4(r,t,u),f=pk(n.t9(),s),_=f==null?null:f.s9_1;a.s6(_??""),t=u+1|0}else{var h=x1(r,t);if(!(48<=h&&h<=57))throw E1("Invalid capturing group reference");var c=n.t9(),d=mk(r,t,c.o()),w=mv(p4(r,t,d));if(w>=c.o())throw Dn("Group with index "+w+" does not exist");var k=c.n(w),p=k==null?null:k.s9_1;a.s6(p??""),t=d}}else a.t6(i)}return a.toString()}function kk(n,r){var t=r;n:for(;t<n.length;){if(x1(n,t)===125)break n;t=t+1|0}return t}function pk(n,r){var t=N(n,U9)?n:null,a;if(t==null)throw b8("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function mk(n,r,t){var a=r+1|0,e=yr(x1(n,r),48);n:for(;;){var i;if(a<n.length){var l=x1(n,a);i=48<=l?l<=57:!1}else i=!1;if(!i)break n;var u=g(e,10)+yr(x1(n,a),48)|0;if(0<=u&&u<t)e=u,a=a+1|0;else break n}return a}function bk(n){return n.r9_1}function jk(n){return function(r){return n.n(r)}}function yk(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function Ek(n,r){if(r<_3(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function Gt(n,r){this.v9_1=n,this.w9_1=r,m4.call(this)}v(Gt).o=function(){return this.v9_1.length},v(Gt).j=function(){var n=Bu(te(this));return Iu(n,jk(this)).j()},v(Gt).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new p6(r),t},v(Gt).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw E1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!yk(this.w9_1,a,n))throw E1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new p6(e!=null&&typeof e=="string"?e:d1()),i};function S8(n){this.ea_1=n,A4.call(this)}v(S8).o=function(){return this.ea_1.length},v(S8).n=function(n){var r=this.ea_1[n];return r??""};function m6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new Gt(r,this),this.z9_1=null}v(m6).j9=function(){return this.x9_1},v(m6).q1=function(){var n=this.ba_1[0];return a2(n)},v(m6).t9=function(){return this.y9_1},v(m6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new S8(this.ba_1)}return a2(this.z9_1)},v(m6).l=function(){return Bv(this.ca_1,this.da_1,this.aa_1.m()?Ek(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function Lr(){return ck(),Ev}var Bk;function p4(n,r,t){return Va(),n.substring(r,t)}function R8(n,r){return Va(),n.substring(r)}function Ck(n,r,t){if(t=t===o?!1:t,Va(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var l=0;if(l<i)do{var u=l;l=l+1|0;var s=x1(n,u),f=x1(r,u);if(s!==f&&(s=q8(s),f=q8(f),s!==f)){var _=s,h=Z2(_).toLowerCase();s=x1(h,0);var c=f,d=Z2(c).toLowerCase();if(f=x1(d,0),s!==f)return R2(s,f)}}while(l<i);return a-e|0}else return u2(n,r)}function Wt(n){return Va(),Ak(n,0,n.length,!1)}function b6(n){this.ga_1=n}v(b6).ha=function(n,r){return this.ga_1(n,r)},v(b6).compare=function(n,r){return this.ha(n,r)},v(b6).h2=function(){return this.ga_1},v(b6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(b6).hashCode=function(){return I1(this.h2())};function Ik(n,r){return Va(),Ck(n,r,!0)}var Cv;function Va(){if(!Cv){Cv=!0;var n=Ik;Bk=new b6(n)}}function j6(n,r,t,a){a=a===o?!1:a;var e=new RegExp(P8().w8(r),a?"gui":"gu"),i=P8().x8(t);return n.replace(e,i)}function v3(n,r,t){return t=t===o?!1:t,t?re(n,0,r,0,r.length,t):n.startsWith(r,0)}function ne(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var l=x1(n,i),u=x1(r,i);if(!V8(l,u,t))return!1}while(a<e);return!0}function qk(n,r,t,a){return a=a===o?!1:a,a?re(n,t,r,0,r.length,a):n.startsWith(r,t)}function d9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(P8().w8(Z2(r)),a?"gui":"gu"),i=Z2(t);return n.replace(e,i)}function xk(n,r,t){return t=t===o?!1:t,t?re(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function re(n,r,t,a,e,i){return i=i===o?!1:i,se(n,r,t,a,e,i)}function w9(){return T8(),Iv}var Iv;function Ak(n,r,t,a){if(T8(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw E1(u1(e))}for(var i=new Int8Array(g(t-r|0,3)),l=0,u=r;u<t;){var s=u;u=s+1|0;var f=x1(n,s),_=D2(f);if(_<128){var h=l;l=h+1|0,i[h]=w4(_)}else if(_<2048){var c=l;l=c+1|0,i[c]=w4(_>>6|192);var d=l;l=d+1|0,i[d]=w4(_&63|128)}else if(_<55296||_>=57344){var w=l;l=w+1|0,i[w]=w4(_>>12|224);var k=l;l=k+1|0,i[k]=w4(_>>6&63|128);var p=l;l=p+1|0,i[p]=w4(_&63|128)}else{var m=Mk(n,_,u,t,a);if(m<=0){var b=l;l=b+1|0,i[b]=w9()[0];var j=l;l=j+1|0,i[j]=w9()[1];var B=l;l=B+1|0,i[B]=w9()[2]}else{var y=l;l=y+1|0,i[y]=w4(m>>18|240);var C=l;l=C+1|0,i[C]=w4(m>>12&63|128);var I=l;l=I+1|0,i[I]=w4(m>>6&63|128);var q=l;l=q+1|0,i[q]=w4(m&63|128),u=u+1|0}}}return i.length===l?i:Di(i,l)}function Mk(n,r,t,a,e){if(T8(),!(55296<=r&&r<=56319)||t>=a)return qv(0,t,e);var i=x1(n,t),l=D2(i);return 56320<=l&&l<=57343?65536+((r&1023)<<10)|0|l&1023:qv(0,t,e)}function qv(n,r,t){if(T8(),t)throw new Za("Malformed sequence starting at "+(r-1|0));return-n|0}var xv;function T8(){xv||(xv=!0,Iv=new Int8Array([-17,-65,-67]))}function Pk(n){return function(r){return r===n?"(this Collection)":Q2(r)}}function m4(){}v(m4).r=function(n){var r;n:{var t;if(N(this,R1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=!0;break n}}r=!1}return r},v(m4).m1=function(n){var r;n:{var t;if(N(n,R1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},v(m4).m=function(){return this.o()===0},v(m4).toString=function(){return r2(this,", ","[","]",o,o,Pk(this))},v(m4).toArray=function(){return ps(this)};function Av(n){return n.ia_1=3,n.ka(),n.ia_1===1}function y6(){this.ia_1=0,this.ja_1=null}v(y6).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=Av(this);break;default:throw E1("hasNext called when the iterator is in the FAILED state.")}return n},v(y6).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!Av(this))throw e2();return this.ia_1=0,this.ja_1},v(y6).la=function(n){this.ja_1=n,this.ia_1=1},v(y6).ma=function(){this.ia_1=2};function Ut(n,r,t){A4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,F0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}v(Ut).n=function(n){return F0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},v(Ut).o=function(){return this.pa_1},v(Ut).o1=function(n,r){return F0.j2(n,r,this.pa_1),new Ut(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function Xt(n){this.ra_1=n,this.qa_1=0}v(Xt).k=function(){return this.qa_1<this.ra_1.o()},v(Xt).l=function(){if(!this.k())throw e2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function Mv(n,r){this.ua_1=n,Xt.call(this,n),F0.d3(r,this.ua_1.o()),this.qa_1=r}function z3(){this.i2_1=2147483639}v(z3).j3=function(n,r){if(n<0||n>=r)throw Dn("index: "+n+", size: "+r)},v(z3).d3=function(n,r){if(n<0||n>r)throw Dn("index: "+n+", size: "+r)},v(z3).j2=function(n,r,t){if(n<0||r>t)throw Dn("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw E1("fromIndex: "+n+" > toIndex: "+r)},v(z3).s8=function(n,r,t){if(n<0||r>t)throw Dn("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw E1("startIndex: "+n+" > endIndex: "+r)},v(z3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},v(z3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=g(31,r),i=a==null?null:I1(a);r=e+(i??0)|0}return r},v(z3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!s1(e,i))return!1}return!0};var F0;function bI(){return F0}function A4(){m4.call(this)}v(A4).j=function(){return new Xt(this)},v(A4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(A4).q=function(n){return new Mv(this,n)},v(A4).o1=function(n,r){return new Ut(this,n,r)},v(A4).equals=function(n){return n===this?!0:n!=null&&N(n,l2)?F0.k3(this,n):!1},v(A4).hashCode=function(){return F0.l3(this)};function L8(n){this.va_1=n}v(L8).k=function(){return this.va_1.k()},v(L8).l=function(){return this.va_1.l().p1()};function F8(n){this.wa_1=n}v(F8).k=function(){return this.wa_1.k()},v(F8).l=function(){return this.wa_1.l().q1()};function Sk(n,r){return Pv(n,r.p1())+"="+Pv(n,r.q1())}function Pv(n,r){return r===n?"(this Map)":Q2(r)}function Sv(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(s1(i.p1(),r)){a=i;break n}}a=null}return a}function Rv(){}var Tv;function jI(){return Tv}function $t(n){this.xa_1=n,E6.call(this)}v($t).h4=function(n){return this.xa_1.r1(n)},v($t).r=function(n){return this.h4(n)},v($t).j=function(){var n=this.xa_1.w1().j();return new L8(n)},v($t).o=function(){return this.xa_1.o()};function Rk(n){return function(r){return Sk(n,r)}}function Ht(n){this.ya_1=n,m4.call(this)}v(Ht).n4=function(n){return this.ya_1.s1(n)},v(Ht).r=function(n){return this.n4(n)},v(Ht).j=function(){var n=this.ya_1.w1().j();return new F8(n)},v(Ht).o=function(){return this.ya_1.o()};function W4(){this.s3_1=null,this.t3_1=null}v(W4).r1=function(n){return Sv(this,n)!=null},v(W4).s1=function(n){var r=this.w1(),t;n:{var a;if(N(r,R1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(s1(i.q1(),n)){t=!0;break n}}t=!1}return t},v(W4).u3=function(n){if(!(n!=null&&N(n,M3)))return!1;var r=n.p1(),t=n.q1(),a=(N(this,o0)?this:d1()).t1(r);if(!s1(t,a))return!1;var e;return a==null?e=!(N(this,o0)?this:d1()).r1(r):e=!1,!e},v(W4).equals=function(n){if(n===this)return!0;if(!(n!=null&&N(n,o0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(N(r,R1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},v(W4).t1=function(n){var r=Sv(this,n);return r==null?null:r.q1()},v(W4).hashCode=function(){return I1(this.w1())},v(W4).m=function(){return this.o()===0},v(W4).o=function(){return this.w1().o()},v(W4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new $t(this)}return a2(this.s3_1)},v(W4).toString=function(){var n=this.w1();return r2(n,", ","{","}",o,o,Rk(this))},v(W4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new Ht(this)}return a2(this.t3_1)};function O8(){}v(O8).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:I1(a);r=e+(i??0)|0}return r},v(O8).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var Kt;function yI(){return Kt}function E6(){m4.call(this)}v(E6).equals=function(n){return n===this?!0:n!=null&&N(n,Sn)?Kt.v3(this,n):!1},v(E6).hashCode=function(){return Kt.w3(this)};function Tk(n){return x4.call(n),A2.call(n),n.bb_1=m9().db_1,n}function g9(){return Tk(n0(v(A2)))}function N8(n,r){if(r<0)throw Q0("Deque is too big.");if(r<=n.bb_1.length)return U;if(n.bb_1===m9().db_1){var t=n,a=m0(r,10);return t.bb_1=Array(a),U}var e=F0.r5(n.bb_1.length,r);Lk(n,e)}function Lk(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;j2(a,t,0,e,i);var l=n.bb_1,u=n.bb_1.length-n.ab_1|0,s=n.ab_1;j2(l,t,u,0,s),n.ab_1=0,n.bb_1=t}function jn(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function Lv(n,r){return r===e8(n.bb_1)?0:r+1|0}function k9(n,r){return r===0?e8(n.bb_1):r-1|0}function Fk(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var l=e;if(e=e+1|0,!a.k())break n;n.bb_1[l]=a.l()}while(e<i);var u=0,s=n.ab_1;if(u<s)n:do{var f=u;if(u=u+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(u<s);n.cb_1=n.cb_1+t.o()|0}function Ok(n,r,t){r<t?At(n.bb_1,null,r,t):(At(n.bb_1,null,r,n.bb_1.length),At(n.bb_1,null,0,t))}function Fr(n){n.x2_1=n.x2_1+1|0}function Fv(){p9=this;var n=this;n.db_1=[],this.eb_1=10}var p9;function m9(){return p9==null&&new Fv,p9}v(A2).o=function(){return this.cb_1},v(A2).m=function(){return this.cb_1===0},v(A2).fb=function(n){Fr(this),N8(this,this.cb_1+1|0),this.ab_1=k9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},v(A2).gb=function(n){Fr(this),N8(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[jn(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},v(A2).hb=function(){if(this.m())throw v2("ArrayDeque is empty.");Fr(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=Lv(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},v(A2).ib=function(){if(this.m())throw v2("ArrayDeque is empty.");Fr(this);var n=Or(this),r=jn(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},v(A2).jb=function(){return this.m()?null:this.ib()},v(A2).f=function(n){return this.gb(n),!0},v(A2).i3=function(n,r){if(F0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),U;if(n===0)return this.fb(r),U;Fr(this),N8(this,this.cb_1+1|0);var t=jn(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=k9(this,t),e=k9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,l=this.bb_1,u=this.ab_1,s=this.ab_1+1|0,f=a+1|0;j2(i,l,u,s,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,d=this.ab_1,w=this.bb_1.length;j2(_,h,c,d,w),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;j2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var b=this.cb_1,j=jn(this,this.ab_1+b|0);if(t<j){var B=this.bb_1,y=this.bb_1,C=t+1|0;j2(B,y,C,t,j)}else{var I=this.bb_1,q=this.bb_1;j2(I,q,1,0,j),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var x=this.bb_1,A=this.bb_1,M=t+1|0,P=this.bb_1.length-1|0;j2(x,A,M,t,P)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},v(A2).p=function(n){if(n.m())return!1;Fr(this),N8(this,this.cb_1+n.o()|0);var r=this.cb_1,t=jn(this,this.ab_1+r|0);return Fk(this,t,n),!0},v(A2).n=function(n){F0.j3(n,this.cb_1);var r=jn(this,this.ab_1+n|0);return this.bb_1[r]},v(A2).k2=function(n,r){F0.j3(n,this.cb_1);var t=jn(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},v(A2).r=function(n){return this.n1(n)!==-1},v(A2).n1=function(n){var r=this.cb_1,t=jn(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,s1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var l=this.ab_1,u=this.bb_1.length;if(l<u)do{var s=l;if(l=l+1|0,s1(n,this.bb_1[s]))return s-this.ab_1|0}while(l<u);var f=0;if(f<t)do{var _=f;if(f=f+1|0,s1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},v(A2).y2=function(n){if(F0.j3(n,this.cb_1),n===Or(this))return this.ib();if(n===0)return this.hb();Fr(this);var r=jn(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,l=this.ab_1;j2(a,e,i,l,r)}else{var u=this.bb_1,s=this.bb_1;j2(u,s,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,d=this.bb_1.length-1|0;j2(f,_,h,c,d)}this.bb_1[this.ab_1]=null,this.ab_1=Lv(this,this.ab_1)}else{var w=Or(this),k=jn(this,this.ab_1+w|0);if(r<=k){var p=this.bb_1,m=this.bb_1,b=r+1|0,j=k+1|0;j2(p,m,r,b,j)}else{var B=this.bb_1,y=this.bb_1,C=r+1|0,I=this.bb_1.length;j2(B,y,r,C,I),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var q=this.bb_1,x=this.bb_1,A=k+1|0;j2(q,x,0,1,A)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},v(A2).z3=function(){if(!this.m()){Fr(this);var n=this.cb_1,r=jn(this,this.ab_1+n|0);Ok(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},v(A2).kb=function(n){var r=n.length>=this.cb_1?n:ng(n,this.cb_1),t=xt(r)?r:d1(),a=this.cb_1,e=jn(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,l=this.ab_1;j2(i,t,0,l,e)}else if(!this.m()){var u=this.bb_1,s=this.ab_1,f=this.bb_1.length;j2(u,t,0,s,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;j2(_,t,h,0,e)}var c=ks(this.cb_1,t);return xt(c)?c:d1()},v(A2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},v(A2).toArray=function(){return this.a4()};function A2(){m9(),this.ab_1=0,this.cb_1=0}function Or(n){return n.o()-1|0}function Nk(){throw u9("Index overflow has happened.")}function Dk(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function $1(n){return n.length>0?h6(n):h0()}function h0(){return Ov()}function te(n){return T3(0,n.o()-1|0)}function zk(n){var r;return n.length===0?r=V():r=new h2(n),r}function Gk(n){return ki(n)}function D8(){}v(D8).k=function(){return!1},v(D8).l=function(){throw e2()};var Jt;function EI(){return Jt}function b9(n){switch(n.o()){case 0:return h0();case 1:return n4(n.n(0));default:return n}}function M4(){j9=this,this.lb_1=new e1(-1478467534,-1720727600)}v(M4).equals=function(n){var r;return n!=null&&N(n,l2)?r=n.m():r=!1,r},v(M4).hashCode=function(){return 1},v(M4).toString=function(){return"[]"},v(M4).o=function(){return 0},v(M4).m=function(){return!0},v(M4).mb=function(n){return!1},v(M4).r=function(n){return!1;var r},v(M4).n=function(n){throw Dn("Empty list doesn't contain element at index "+n+".")},v(M4).nb=function(n){return-1},v(M4).n1=function(n){return-1;var r},v(M4).j=function(){return Jt},v(M4).q=function(n){if(n!==0)throw Dn("Index: "+n);return Jt},v(M4).o1=function(n,r){if(n===0&&r===0)return this;throw Dn("fromIndex: "+n+", toIndex: "+r)};var j9;function Ov(){return j9==null&&new M4,j9}function Wk(){throw u9("Count overflow has happened.")}function Nr(n,r){this.ob_1=n,this.pb_1=r}v(Nr).qb=function(){return this.ob_1},v(Nr).rb=function(){return this.pb_1},v(Nr).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+Q2(this.pb_1)+")"},v(Nr).hashCode=function(){var n=this.ob_1;return n=g(n,31)+(this.pb_1==null?0:I1(this.pb_1))|0,n},v(Nr).equals=function(n){return this===n?!0:!(!(n instanceof Nr)||this.ob_1!==n.ob_1||!s1(this.pb_1,n.pb_1))};function M1(n,r){var t;return N(n,R1)?t=n.o():t=r,t}function y9(n){this.sb_1=n}v(y9).j=function(){return new z8(this.sb_1())};function z8(n){this.tb_1=n,this.ub_1=0}v(z8).k=function(){return this.tb_1.k()},v(z8).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new Nr(z0(n),this.tb_1.l())};function Uk(n,r){if(N(n,Nv))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw v2("Key "+Q2(r)+" is missing in the map.");t=a;break n}return t}function Nv(){}function Dv(n){if(N(n,R1)){var r;switch(n.o()){case 0:r=ee();break;case 1:var t;N(n,l2)?t=n.n(0):t=n.j().l(),r=bs(t);break;default:r=Gv(n,mn(n.o()));break}return r}return Xk(Gv(n,x0()))}function ae(n){return n.length>0?$k(n,mn(n.length)):ee()}function zv(n,r){var t=Mg(n);return t.i4(r),t}function $2(n,r){return Uk(n,r)}function ee(){var n=Hk();return N(n,o0)?n:d1()}function Gv(n,r){return Kk(r,n),r}function Xk(n){var r;switch(n.o()){case 0:r=ee();break;case 1:r=n;break;default:r=n;break}return r}function $k(n,r){return Wv(r,n),r}function U4(){E9=this,this.wb_1=new e1(-888910638,1920087921)}v(U4).equals=function(n){var r;return n!=null&&N(n,o0)?r=n.m():r=!1,r},v(U4).hashCode=function(){return 0},v(U4).toString=function(){return"{}"},v(U4).o=function(){return 0},v(U4).m=function(){return!0},v(U4).xb=function(n){return!1},v(U4).r1=function(n){return this.xb(n)},v(U4).yb=function(n){return null},v(U4).t1=function(n){return this.yb(n)},v(U4).w1=function(){return q9()},v(U4).u1=function(){return q9()},v(U4).v1=function(){return Ov()};var E9;function Hk(){return E9==null&&new U4,E9}function Kk(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function Wv(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),l=e.rb();n.r2(i,l)}}function Jk(n){var r=_g(n.length);return Wv(r,n),r}function Yk(n,r){return Zk(n,r,!0)}function Zk(n,r,t){if(!N(n,l3))return Qk(N(n,Rn)?n:d1(),r,t);var a=0,e=0,i=Or(n);if(e<=i)n:do{var l=e;e=e+1|0;var u=n.n(l);if(r(u)===t)continue n;a!==l&&n.k2(a,u),a=a+1|0}while(l!==i);if(a<n.o()){var s=Or(n),f=a;if(f<=s)do{var _=s;s=s+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function Qk(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function ln(n,r){if(N(r,R1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.f(e)&&(t=!0)}return t}function Vk(n){var r;return N(n,R1)?r=n:r=t3(n),r}function G8(){}v(G8).l=function(){return this.bc()};function G3(){}function W8(){}function np(n){var r=new W3;return r.gc_1=Dg(n,r,r),r}function rp(n){if(n.k())return n.l();throw e2()}function Uv(n){switch(n.dc_1){case 4:return e2();case 5:return Q0("Iterator has failed.");default:return Q0("Unexpected state of the iterator: "+n.dc_1)}}function W3(){W8.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}v(W3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(a2(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw Uv(this)}this.dc_1=5;var n=a2(this.gc_1);this.gc_1=null;var r=U;n.r7(r)}},v(W3).l=function(){switch(this.dc_1){case 0:case 1:return rp(this);case 2:return this.dc_1=1,a2(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw Uv(this)}},v(W3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,I6()},v(W3).hc=function(n){Gp(n),this.dc_1=4},v(W3).r7=function(n){return this.hc(n)},v(W3).m7=function(){return hp()};function U8(n){this.jc_1=n,this.ic_1=n.kc_1.j()}v(U8).l=function(){return this.jc_1.lc_1(this.ic_1.l())},v(U8).k=function(){return this.ic_1.k()};function X8(n,r){this.kc_1=n,this.lc_1=r}v(X8).j=function(){return new U8(this)};function Xv(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,U}n.nc_1=0}function $8(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}v($8).l=function(){if(this.nc_1===-1&&Xv(this),this.nc_1===0)throw e2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},v($8).k=function(){return this.nc_1===-1&&Xv(this),this.nc_1===1};function H8(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}v(H8).j=function(){return new $8(this)};function B9(){}function $v(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function K8(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}v(K8).l=function(){return $v(this),this.tc_1.l()},v(K8).k=function(){return $v(this),this.tc_1.k()};function Yt(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw E1(u1(t))}}v(Yt).y=function(n){var r=this.wc_1+n|0;return r<0?new Yt(this,n):new Yt(this.vc_1,r)},v(Yt).j=function(){return new K8(this)};function zn(){return q9()}function C9(n){return pd(n)}function yn(){I9=this,this.xc_1=new e1(1993859828,793161749)}v(yn).equals=function(n){var r;return n!=null&&N(n,Sn)?r=n.m():r=!1,r},v(yn).hashCode=function(){return 0},v(yn).toString=function(){return"[]"},v(yn).o=function(){return 0},v(yn).m=function(){return!0},v(yn).mb=function(n){return!1},v(yn).r=function(n){return!1;var r},v(yn).yc=function(n){return n.m()},v(yn).m1=function(n){return this.yc(n)},v(yn).j=function(){return Jt};var I9;function q9(){return I9==null&&new yn,I9}function tp(n){switch(n.o()){case 0:return zn();case 1:return $a(n.j().l());default:return n}}function ap(n){return bu(n,Fs(n.length))}function ep(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw E1(u1(t))}}function ip(n,r,t,a,e){return n.k()?np(sp(r,t,n,e,a,null)):Jt}function lp(n,r){var t=Array(n);return X4.call(r,t,0),r}function up(n){return lp(n,n0(v(X4)))}function x9(n){this.dd_1=n,y6.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}v(x9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function X4(n,r){if(A4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw E1(u1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw E1(u1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}v(X4).o=function(){return this.hd_1},v(X4).n=function(n){F0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},v(X4).id=function(){return this.hd_1===this.fd_1},v(X4).j=function(){return new x9(this)},v(X4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=Ni(n,t)}else r=xt(n)?n:d1();for(var a=r,e=this.hd_1,i=0,l=this.gd_1;i<e&&l<this.fd_1;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;for(l=0;i<e;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;var u=ks(e,a);return xt(u)?u:d1()},v(X4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},v(X4).toArray=function(){return this.a4()},v(X4).jd=function(n){var r=m2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=Ni(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new X4(i,this.hd_1)},v(X4).kd=function(n){if(this.id())throw Q0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},v(X4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw E1(u1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw E1(u1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(At(this.ed_1,null,a,this.fd_1),At(this.ed_1,null,0,e)):At(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function B6(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,D3.call(this,i)}v(B6).he=function(n,r){var t=this.ie(n,r);return t.i7_1=U,t.j7_1=null,t.o7()},v(B6).f8=function(n,r){return this.he(n instanceof W8?n:d1(),r)},v(B6).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=m2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=j1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=up(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:c8(this.fe_1),this),n===I6())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:c8(this.fe_1),this),n===I6())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===I6())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.f(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===I6())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=j1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===I6())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return U;case 21:throw this.j7_1}}catch(u){var l=u;if(this.h7_1===21)throw l;this.g7_1=this.h7_1,this.j7_1=l}while(!0)},v(B6).ie=function(n,r){var t=new B6(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function sp(n,r,t,a,e,i){var l=new B6(n,r,t,a,e,i);return Ga(function(u,s){return l.he(u,s)},1)}function Gn(n){if(!(n.length>0)){var r="Failed requirement.";throw E1(u1(r))}var t=op(n);return new C6(t)}function i0(n,r){return n==null?r==null?0:-1:r==null?1:u2(n!=null&&Wa(n)?n:d1(),r)}function vp(){var n=A9;return N(n,A1)?n:d1()}function fp(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var l=i(n),u=i(r),s=i0(l,u);if(s!==0)return s}return 0}function J8(){}v(J8).je=function(n,r){return u2(r,n)},v(J8).compare=function(n,r){var t=n!=null&&Wa(n)?n:d1();return this.je(t,r!=null&&Wa(r)?r:d1())};var A9;function BI(){return A9}function Y8(){}v(Y8).je=function(n,r){return u2(n,r)},v(Y8).compare=function(n,r){var t=n!=null&&Wa(n)?n:d1();return this.je(t,r!=null&&Wa(r)?r:d1())};var M9;function CI(){return M9}function Hv(){var n=M9;return N(n,A1)?n:d1()}function C6(n){this.ke_1=n}v(C6).ha=function(n,r){return this.ke_1(n,r)},v(C6).compare=function(n,r){return this.ha(n,r)},v(C6).h2=function(){return this.ke_1},v(C6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(C6).hashCode=function(){return I1(this.h2())};function op(n){return function(r,t){return fp(r,t,n)}}function Zt(){}function Kv(){}var P9;function II(){return P9}function _p(){}function ie(){S9=this,this.le_1=new e1(0,0)}v(ie).s7=function(n){return null},v(ie).hashCode=function(){return 0},v(ie).toString=function(){return"EmptyCoroutineContext"};var S9;function hp(){return S9==null&&new ie,S9}function I6(){return gp()}var Jv;function cp(){if(Jv)return U;Jv=!0,Yv=new Z8("COROUTINE_SUSPENDED",0),dp=new Z8("UNDECIDED",1),wp=new Z8("RESUMED",2)}var Yv,dp,wp;function Z8(n,r){U1.call(this,n,r)}function gp(){return cp(),Yv}function Dr(n){A4.call(this),this.me_1=n}v(Dr).o=function(){return this.me_1.length},v(Dr).n=function(n){return F0.j3(n,this.me_1.length),this.me_1[n]},v(Dr).ne=function(n){if(n===null)return!1;var r=yu(this.me_1,n.y1_1);return r===n},v(Dr).r=function(n){return n instanceof U1?this.ne(n instanceof U1?n:d1()):!1},v(Dr).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=yu(this.me_1,r);return t===n?r:-1},v(Dr).n1=function(n){return n instanceof U1?this.oe(n instanceof U1?n:d1()):-1};function b4(n){return new Dr(n)}function kp(n,r,t){var a;if(t>0)a=n>=r?r:r-Zv(r,n,t)|0;else if(t<0)a=n<=r?r:r+Zv(n,r,-t|0)|0;else throw E1("Step is zero.");return a}function Zv(n,r,t){return R9(R9(n,t)-R9(r,t)|0,t)}function R9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function Qv(){T9=this,this.t_1=new un(1,0)}var T9;function Vv(){return T9==null&&new Qv,T9}function un(n,r){Vv(),f3.call(this,n,r,1)}v(un).n9=function(){return this.v_1},v(un).o9=function(){return this.w_1},v(un).m=function(){return this.v_1>this.w_1},v(un).equals=function(n){var r;return n instanceof un?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},v(un).hashCode=function(){return this.m()?-1:g(31,this.v_1)+this.w_1|0},v(un).toString=function(){return""+this.v_1+".."+this.w_1};function Q8(n,r,t){G8.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}v(Q8).k=function(){return this.re_1},v(Q8).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw e2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function L9(){}v(L9).u=function(n,r,t){return new f3(n,r,t)};var le;function qI(){return le}function f3(n,r,t){if(t===0)throw E1("Step must be non-zero.");if(t===-2147483648)throw E1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=kp(n,r,t),this.x_1=t}v(f3).j=function(){return new Q8(this.v_1,this.w_1,this.x_1)},v(f3).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},v(f3).equals=function(n){var r;return n instanceof f3?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},v(f3).hashCode=function(){return this.m()?-1:g(31,g(31,this.v_1)+this.w_1|0)+this.x_1|0},v(f3).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function pp(n,r){if(!n)throw E1("Step must be positive, was: "+u1(r)+".")}function nf(n,r,t){t!=null?n.e(t(r)):r==null||T2(r)?n.e(r):r instanceof _4?n.t6(r.a1_1):n.e(u1(r))}function mp(n,r){var t=jp(n,r),a;if(t==null)throw E1("Char "+Z2(n)+" is not a digit in the given radix="+r);return a=t,a}function bp(n){return 55296<=n?n<=57343:!1}function V8(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=q8(n),e=q8(r),i;if(a===e)i=!0;else{var l=Z2(a).toLowerCase(),u=x1(l,0),s=Z2(e).toLowerCase();i=u===x1(s,0)}return i}function jp(n,r){Qa(r);var t=_9(n,r),a;return t>=0?a=t:a=null,a}function V0(n){return n7(n,10)}function n7(n,r){Qa(r);var t=n.length;if(t===0)return null;var a,e,i,l=x1(n,0);if(R2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=-2147483648;else if(l===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var u=-59652323,s=u,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=_9(x1(n,h),r);if(c<0)return null;if(f<s)if(s===u){if(s=i/r|0,f<s)return null}else return null;if(f=g(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function r7(n){throw ov("Invalid number format: '"+n+"'")}function yp(n){return Ep(n,10)}function Ep(n,r){Qa(r);var t=n.length;if(t===0)return null;var a,e,i,l=x1(n,0);if(R2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=new e1(0,-2147483648);else if(l===43)e=!1,i=new e1(1,-2147483648);else return null}else a=0,e=!1,i=new e1(1,-2147483648);var u=new e1(1,-2147483648),s=d4(u,C0(36)),f=s,_=new e1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var d=_9(x1(n,c),r);if(d<0)return null;if(S3(_,f)<0)if(an(f,s)){var w=i;if(f=d4(w,C0(r)),S3(_,f)<0)return null}else return null;var k=_;_=z2(k,C0(r));var p=_,m=i,b=V2(m,C0(d));if(S3(p,b)<0)return null;var j=_;_=o6(j,C0(d))}while(h<t);return e?_:c4(_)}function o3(n,r,t){return t=t===o?!1:t,ue(n,r,o,t)>=0}function K0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=t7(n,r,o,t)>=0:a=z9(n,r,0,B1(n),t)>=0,a}function Wn(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return af(n,Z2(r[0]),t,a);for(var e=qu(xp(n,r,o,t,a)),i=j1(M1(e,10)),l=e.j();l.k();){var u=l.l(),s=ef(n,u);i.f(s)}return i}function ue(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=h4([r]);e=lf(n,l,t,a)}else{var u=Z2(r);e=n.indexOf(u,t)}return e}function rf(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=h4([r]);e=Ap(n,l,t,a)}else{var u=Z2(r);e=n.lastIndexOf(u,t)}return e}function F9(n,r,t){t=t===o?n:t;var a=rf(n,r);return a===-1?t:p4(n,a+1|0,n.length)}function En(n,r,t){return t=t===o?32:t,u1(Mp(T2(n)?n:d1(),r,t))}function O9(n,r){return Sp(n,r)?R8(n,B1(r)):n}function N9(n,r){var t=T2(n)?n:d1(),a=0,e=B1(t)-1|0,i=!1;n:for(;a<=e;){var l=i?e:a,u=U2(t,l),s=Bd(r,u);if(!i)s?a=a+1|0:i=!0;else if(s)e=e-1|0;else break n}var f=R3(t,a,e+1|0);return u1(f)}function D9(n){return new W9(n)}function tf(n,r){return Rp(n,r)?p4(n,0,n.length-B1(r)|0):n}function Bp(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(B1(e)>0)return af(n,e,t,a)}for(var i=qu(Tp(n,r,o,t,a)),l=j1(M1(i,10)),u=i.j();u.k();){var s=u.l(),f=ef(n,s);l.f(f)}return l}function Cp(n,r,t){t=t===o?n:t;var a=ue(n,r);return a===-1?t:p4(n,0,a)}function Ip(n,r,t){return t=t===o?32:t,u1(Lp(T2(n)?n:d1(),r,t))}function qp(n,r,t){t=t===o?n:t;var a=ue(n,r);return a===-1?t:p4(n,a+1|0,n.length)}function t7(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=z9(n,r,t,B1(n),a):e=n.indexOf(r,t),e}function z9(n,r,t,a,e,i){i=i===o?!1:i;var l=i?Ei(m2(t,_3(n)),m0(a,0)):T3(m0(t,0),m2(a,B1(n))),u;if(typeof n=="string"?u=typeof r=="string":u=!1,u){var s=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;if(s=s+_|0,re(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=l.v_1,d=l.w_1,w=l.x_1;if(w>0&&c<=d||w<0&&d<=c)do{var k=c;if(c=c+w|0,se(r,0,n,k,B1(r),e))return k}while(k!==d)}return-1}function j4(n){var r=0,t=B1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=U2(n,e),l=x8(i);if(!a)l?r=r+1|0:a=!0;else if(l)t=t-1|0;else break n}return R3(n,r,t+1|0)}function af(n,r,t,a){G9(a);var e=0,i=t7(n,r,e,t);if(i===-1||a===1)return n4(u1(n));var l=a>0,u=j1(l?m2(a,10):10);n:do{var s=e,f=i,_=u1(R3(n,s,f));if(u.f(_),e=i+r.length|0,l&&u.o()===(a-1|0))break n;i=t7(n,r,e,t)}while(i!==-1);var h=e,c=B1(n),d=u1(R3(n,h,c));return u.f(d),u}function xp(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,G9(e),new l7(n,t,e,Np(r,a))}function ef(n,r){return u1(R3(n,r.n9(),r.o9()+1|0))}function lf(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=ju(r),l=Z2(i);return n.indexOf(l,t)}var u=m0(t,0),s=_3(n);if(u<=s)do{var f=u;u=u+1|0;var _=U2(n,f),h;n:{for(var c=0,d=r.length;c<d;){var w=r[c];if(c=c+1|0,V8(w,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==s);return-1}function _3(n){return B1(n)-1|0}function Ap(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=ju(r),l=Z2(i);return n.lastIndexOf(l,t)}var u=m2(t,_3(n));if(0<=u)do{var s=u;u=u+-1|0;var f=U2(n,s),_;n:{for(var h=0,c=r.length;h<c;){var d=r[h];if(h=h+1|0,V8(d,f,a)){_=!0;break n}}_=!1}if(_)return s}while(0<=u);return-1}function a7(n){var r;n:{for(var t=0;t<B1(n);){var a=U2(n,t);if(t=t+1|0,!x8(a)){r=!1;break n}}r=!0}return r}function Mp(n,r,t){if(t=t===o?32:t,r<0)throw E1("Desired length "+r+" is less than zero.");if(r<=B1(n))return R3(n,0,B1(n));var a=Rr(r),e=1,i=r-B1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a.e(n),a}function Pp(n){var r;n:{var t=B1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=U2(n,a);if(!x8(e)){r=R3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function Sp(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?v3(n,r):se(n,0,r,0,B1(r),t)}function uf(){this.te_1=0,this.ue_1=1,this.ve_1=2}var sf;function xI(){return sf}function e7(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}v(e7).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=B1(this.we_1),t=this.ye_1,a=B1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=U2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<B1(this.we_1)&&U2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},v(e7).l=function(){if(!this.k())throw e2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return u1(R3(t,r,n))};function Rp(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?xk(n,r):se(n,B1(n)-B1(r)|0,r,0,B1(r),t)}function Tp(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,G9(e);var i=h6(r);return new l7(n,t,e,Dp(i,a))}function Lp(n,r,t){if(t=t===o?32:t,r<0)throw E1("Desired length "+r+" is less than zero.");if(r<=B1(n))return R3(n,0,B1(n));var a=Rr(r);a.e(n);var e=1,i=r-B1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a}function se(n,r,t,a,e,i){if(a<0||r<0||r>(B1(n)-e|0)||a>(B1(t)-e|0))return!1;var l=0;if(l<e)do{var u=l;if(l=l+1|0,!V8(U2(n,r+u|0),U2(t,a+u|0),i))return!1}while(l<e);return!0}function G9(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw E1(u1(r))}return U}function vf(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>B1(n.gf_1.hf_1),r)n.ef_1=T3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=T3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=z4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function i7(n){this.gf_1=n,this.bf_1=-1,this.cf_1=F1(n.if_1,0,B1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}v(i7).l=function(){if(this.bf_1===-1&&vf(this),this.bf_1===0)throw e2();var n=this.ef_1,r=n instanceof un?n:d1();return this.ef_1=null,this.bf_1=-1,r},v(i7).k=function(){return this.bf_1===-1&&vf(this),this.bf_1===1};function l7(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}v(l7).j=function(){return new i7(this)};function Fp(n,r,t,a,e){if(!a&&r.o()===1){var i=Nd(r),l=e?Op(n,i,t):t7(n,i,t);return l<0?null:E(l,i)}var u=e?Ei(m2(t,_3(n)),0):T3(m0(t,0),B1(n));if(typeof n=="string"){var s=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;s=s+_|0;var c;n:{for(var d=r.j();d.k();){var w=d.l();if(re(w,0,n,h,w.length,a)){c=w;break n}}c=null}var k=c;if(k!=null)return E(h,k)}while(h!==f)}else{var p=u.v_1,m=u.w_1,b=u.x_1;if(b>0&&p<=m||b<0&&m<=p)do{var j=p;p=p+b|0;var B;n:{for(var y=r.j();y.k();){var C=y.l();if(se(C,0,n,j,C.length,a)){B=C;break n}}B=null}var I=B;if(I!=null)return E(j,I)}while(j!==m)}return null}function Op(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=z9(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function W9(n){this.lf_1=n}v(W9).j=function(){return new e7(this.lf_1)};function Np(n,r){return function(t,a){var e=lf(t,n,a,r);return e<0?null:E(e,1)}}function Dp(n,r){return function(t,a){var e=Fp(t,n,a,r,!1),i;return e==null?i=null:i=E(e.zb_1,e.ac_1.length),i}}function U9(){}function ve(n){this.mf_1=n,this.nf_1=fe}v(ve).q1=function(){return this.nf_1===fe&&(this.nf_1=a2(this.mf_1)(),this.mf_1=null),this.nf_1},v(ve).of=function(){return this.nf_1!==fe},v(ve).toString=function(){return this.of()?Q2(this.q1()):"Lazy value not initialized yet."};function ff(){}var fe;function AI(){return fe}function MI(n){return n}function PI(n){return n}function of(n){var r=n;return r instanceof U3}function zp(n){var r;return n instanceof U3?r=n.pf_1:r=null,r}function _f(){}var hf;function SI(){return hf}function U3(n){this.pf_1=n}v(U3).equals=function(n){var r;return n instanceof U3?r=s1(this.pf_1,n.pf_1):r=!1,r},v(U3).hashCode=function(){return I1(this.pf_1)},v(U3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function Gp(n){var r=n;if(r instanceof U3)throw n.pf_1}function cf(n){return new U3(n)}function u7(n){n=n===o?"An operation is not implemented.":n,rk(n,this),_0(this,u7)}function zr(n,r){this.zb_1=n,this.ac_1=r}v(zr).toString=function(){return"("+Q2(this.zb_1)+", "+Q2(this.ac_1)+")"},v(zr).qb=function(){return this.zb_1},v(zr).rb=function(){return this.ac_1},v(zr).hashCode=function(){var n=this.zb_1==null?0:I1(this.zb_1);return n=g(n,31)+(this.ac_1==null?0:I1(this.ac_1))|0,n},v(zr).equals=function(n){return this===n?!0:!(!(n instanceof zr)||!s1(this.zb_1,n.zb_1)||!s1(this.ac_1,n.ac_1))};function E(n,r){return new zr(n,r)}function y2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}v(y2).toString=function(){return"("+Q2(this.qf_1)+", "+Q2(this.rf_1)+", "+Q2(this.sf_1)+")"},v(y2).qb=function(){return this.qf_1},v(y2).rb=function(){return this.rf_1},v(y2).tf=function(){return this.sf_1},v(y2).hashCode=function(){var n=this.qf_1==null?0:I1(this.qf_1);return n=g(n,31)+(this.rf_1==null?0:I1(this.rf_1))|0,n=g(n,31)+(this.sf_1==null?0:I1(this.sf_1))|0,n},v(y2).equals=function(n){return this===n?!0:!(!(n instanceof y2)||!s1(this.qf_1,n.qf_1)||!s1(this.rf_1,n.rf_1)||!s1(this.sf_1,n.sf_1))};function RI(n){return n}function TI(n){return n}var df;function q6(){if(df)return U;df=!0,wf=new Qt("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),gf=new Qt("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),kf=new Qt("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),pf=new Qt("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),mf=new Qt("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var wf,gf,kf,pf,mf;function Wp(){return q6(),[H9(),K9(),J9(),Y9(),Z9()]}function X9(){return q6(),$9==null&&($9=b4(Wp())),$9}var $9;function Qt(n,r,t,a,e,i,l){U1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=l}function h3(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}v(h3).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},v(h3).hashCode=function(){var n=this.bg_1.hashCode();return n=g(n,31)+t2(this.cg_1)|0,n=g(n,31)+this.dg_1|0,n=g(n,31)+this.eg_1|0,n=g(n,31)+t2(this.fg_1)|0,n=g(n,31)+b2(this.gg_1)|0,n},v(h3).equals=function(n){return this===n?!0:!(!(n instanceof h3)||!this.bg_1.equals(n.bg_1)||!s1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!s1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var bf;function Vt(){if(bf)return U;bf=!0,jf=new x6("SWAP_RARE_COLORS",0),yf=new x6("SWITCH_MULTI_PLATE",1),Ef=new x6("COMMON_RARITY_ONLY",2),Bf=new x6("USE_BASEPLATES",3),Cf=new x6("CONSOLIDATE_LOTS",4),If=new x6("STEP_DOWN_SIZE",5)}var jf,yf,Ef,Bf,Cf,If;function x6(n,r){U1.call(this,n,r)}function Un(n,r,t,a,e,i,l,u){l=l===o?null:l,u=u===o?null:u,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=l,this.og_1=u}v(Un).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},v(Un).hashCode=function(){var n=b2(this.hg_1);return n=g(n,31)+this.ig_1.hashCode()|0,n=g(n,31)+b2(this.jg_1)|0,n=g(n,31)+b2(this.kg_1)|0,n=g(n,31)+t2(this.lg_1)|0,n=g(n,31)+b2(this.mg_1)|0,n=g(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=g(n,31)+(this.og_1==null?0:this.og_1)|0,n},v(Un).equals=function(n){return this===n?!0:!(!(n instanceof Un)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!s1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function Up(n,r,t,a){var e=L2(),i="<INVENTORY>";e.s6(i).t6(10);for(var l=r.j();l.k();){var u=l.l(),s="  <ITEM>";e.s6(s).t6(10);var f="    <ITEMTYPE>P</ITEMTYPE>";e.s6(f).t6(10);var _="    <ITEMID>"+K3().dh(u.pg_1,t)+"</ITEMID>";e.s6(_).t6(10);var h="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";e.s6(h).t6(10);var c="    <MINQTY>"+u.rg_1+"</MINQTY>";e.s6(c).t6(10);var d="    <CONDITION>"+a.wh_1+"</CONDITION>";e.s6(d).t6(10);var w="  </ITEM>";e.s6(w).t6(10)}var k="</INVENTORY>";return e.s6(k).t6(10),e.toString()}function Xp(n,r,t){var a=L2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var l=i.l(),u=K3().dh(l.pg_1,t)+","+l.qg_1.eh_1+","+l.rg_1;a.s6(u).t6(10)}return a.toString()}function A6(n){this.zh_1=n}v(A6).ha=function(n,r){return this.zh_1(n,r)},v(A6).compare=function(n,r){return this.ha(n,r)},v(A6).h2=function(){return this.zh_1},v(A6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(A6).hashCode=function(){return I1(this.h2())};function $p(n,r){var t=r.lg_1,a=n.lg_1;return i0(t,a)}function X3(){}v(X3).ai=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.di_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:Tn();break}return t},v(X3).fi=function(n,r,t){for(var a=K3().gi(n,t),e=0,i=a.j();i.k();){var l=i.l(),u=e;e=u+l.rg_1|0}for(var s=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),d=_;_=d+c.wg_1}for(var w=_,k=0,p=a.j();p.k();){var m=p.l(),b=k;k=b+m.xg_1}var j=k,B=j*1.04,y=Math.min(w,j)*.97,C=w*.48;return $1([new h3(H9(),w,f,s,0,this.ai(H9(),r)),new h3(K9(),j,f,s,s6(w-j,0),this.ai(K9(),r)),new h3(J9(),B,f,s,s6(w-B,0),this.ai(J9(),r)),new h3(Y9(),y,f,s,s6(w-y,0),this.ai(Y9(),r)),new h3(Z9(),C,f,s,s6(w-C,0),this.ai(Z9(),r))])},v(X3).hi=function(n,r,t,a){return t=t===o?zn():t,a===o?this.fi(n,r,t):a.fi.call(this,n,r,t)},v(X3).ii=function(n,r,t,a){var e=R4.ki(n),i=K3().gi(e,t),l;switch(r.y1_1){case 1:case 2:l=Up(this,i,e.li_1,a);break;case 0:l=K3().dj(e,Of(),t);break;case 3:l=K3().dj(e,Ff(),t);break;case 4:l=Xp(this,i,e.li_1);break;default:Tn();break}return l},v(X3).ej=function(n,r,t,a,e){return t=t===o?zn():t,a=a===o?fa():a,e===o?this.ii(n,r,t,a):e.ii.call(this,n,r,t,a)},v(X3).fj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+t+"_cart."+r.yf_1},v(X3).gj=function(n){if(n.xi_1!=null)return h0();for(var r=V(),t=n.li_1,a=n.vi_1,e=0,i=n.ui_1.j();i.k();){var l=i.l(),u=e;e=u+l.ah_1}var s=e,f=n.ui_1,_;n:{var h;if(N(f,R1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,d=f.j();d.k();){var w=d.l();!w.pg_1.rj_1&&(w.sg_1.equals(d2())||!w.tg_1)&&(c=c+1|0,q4(c))}_=c}var k=_;if(k>0&&s>.25&&r.f(new Un("swap_rare",Hp(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",s,"Auto-Swap Rare")),!t.xj_1.equals(E2())&&t.yj_1.equals(sn())){var p=n.mi_1/16,m=Math.ceil(p),b=X1(m),j=n.ni_1/16,B=Math.ceil(j),y=X1(B),C=g(b,y)*g7().sj_1+n.ri_1.o()*V3().sj_1,I=n.mi_1/32,q=Math.ceil(I),x=X1(q),A=n.ni_1/32,M=Math.ceil(A),P=X1(M),L=g(x,P)*k7().sj_1,O=C-L;O>1.5&&r.f(new Un("use_baseplates",Yp(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+g(x,P)+" thin 3811 baseplate(s) instead of "+g(b,y)+" Technic frames + pins \u2014 ideal if framing behind glass.",O,"Use Baseplates"))}if(t.xj_1.equals(nr())||t.xj_1.equals(x5())){var R=a.mk_1*.22;R>1.5&&r.f(new Un("multi_plate",Kp(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",R,"Use Multi-Plate"))}if(!t.ek_1.equals(M5())&&(a.uk_1+a.vk_1|0)>=12){var F=s6(a.ok_1+a.mk_1*.08,1);r.f(new Un("common_only",Jp(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",F,"Common Only"))}var D=n.ui_1,G;n:{var z;if(N(D,R1)?z=D.m():z=!1,z){G=0;break n}for(var $=0,X=D.j();X.k();){var W=X.l();!W.pg_1.rj_1&&W.rg_1<=8&&($=$+1|0,q4($))}G=$}var K=G;if(t.ck_1<14&&K>=4){var H=v6(K*.75,2.5,14);r.f(new Un("consolidate_lots",Zp(),"Merge "+K+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",H,"Consolidate Lots"))}var Q=n.mi_1>=80&&n.ni_1>=80?E(64,64):n.mi_1>=64&&n.ni_1>=64?E(48,48):n.mi_1>=48&&n.ni_1>=48?E(32,32):n.mi_1>=32&&n.ni_1>=32?E(24,24):null;if(Q!=null){var J=Q.qb(),Z=Q.rb(),r1=g(J,Z)/g(n.mi_1,n.ni_1),n1=a.kk_1*(1-r1);n1>5&&r.f(new Un("step_down",Qp(),"Resize Grid from "+n.mi_1+"\xD7"+n.ni_1+" to "+J+"\xD7"+Z,"Cuts total stud count by "+X1((1-r1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+J+"\xD7"+Z,J,Z))}var t1=$p,T=new A6(t1);return E0(r,T)};var na;function LI(){return na}function H9(){return q6(),wf}function K9(){return q6(),gf}function J9(){return q6(),kf}function Y9(){return q6(),pf}function Z9(){return q6(),mf}function Hp(){return Vt(),jf}function Kp(){return Vt(),yf}function Jp(){return Vt(),Ef}function Yp(){return Vt(),Bf}function Zp(){return Vt(),Cf}function Qp(){return Vt(),If}function Vp(n,r,t){var a=F1(t.uj_1,16,1024),e=F1(t.vj_1,16,1024),i=g(a,e),l;if(r.length===i)l=r.slice();else{for(var u=0,s=new Int32Array(i);u<i;){var f=u,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=J2(Y().wk_1).eh_1,s[f]=_,u=u+1|0}l=s}var h=l,c;t.xj_1.equals(E2())?c=be():c=t.yj_1;var d=c,w;if(t.jk_1.wl()){var k=R4.dl(h,a,e,t);w=k==null?null:k.el_1}else w=null;var p=w,m=_r().cm(h,a,e,t,d,p);if(m!=null&&p!=null){var b=0,j=h.length-1|0;if(b<=j)do{var B=b;b=b+1|0,p[B]&&(h[B]=m.jm(B,a))}while(b<=j)}var y=P1().en(t.km(o,o,o,o,d),a,e),C;if(y==null)C=m==null?null:m.em_1;else if((m==null?null:m.em_1)==null)C=y;else{for(var I=0,q=y.length,x=Er(q);I<q;){var A=I;x[A]=y[A]||m.em_1[A],I=I+1|0}C=x}var M=C,P;t.jk_1.wl()||M!=null?P=R4.fn(h,a,e,t,M):P=null;var L=P,O=P1().gn(t.km(o,o,o,o,d),a,e),R=x0(),F=0,D=h.length-1|0;if(F<=D)n:do{var G=F;F=F+1|0;var z=L==null?null:L.el_1;if((z==null?null:z[G])===!0)continue n;var $=h[G],X=R.t1($),W=(X??0)+1|0;R.r2($,W)}while(F<=D);for(var K=R.w1(),H=sm,Q=new M6(H),J=E0(K,Q),Z=j1(M1(J,10)),r1=0,n1=J.j();n1.k();){var t1=n1.l(),T=r1;r1=T+1|0;var a1=z0(T),i1=E(t1.p1(),a1+1|0);Z.f(i1)}var l1=Dv(Z),h1=am(n,a,e,d,vm(m)),v1=h1.qb(),p1=h1.rb(),b1=em(n,h,a,e,t,v1.o()+1|0,L),_1=im(n,b1,v1,p1,a,e,l1,t,L==null?null:L.gl_1,O),m1=_1.qb(),f1=_1.rb(),o1=lm(n,a,e,b1,v1,p1,m1,d,t,L),c1=um(n,a,e,b1,v1,p1,l1,t,O),G1=t.km(a,e,o,o,d),w1=L==null?null:L.gl_1,L1;w1==null?L1=null:L1=R4.hn(t.jk_1,w1,m1);var N1=L1,q1=L==null?null:L.el_1,C1=m==null?null:m.dm_1,k1=m==null?null:m.em_1,g1=m==null?null:m.fm_1;return new tr(G1,a,e,h,b1,v1,p1,o1,c1,m1,f1,l1,N1,q1,C1,k1,g1??0,O)}function qf(n,r){for(var t=y0().jn(r),a=V(),e=t.j();e.k();){var i=e.l();r.ak_1.r(i.eh_1)||a.f(i)}var l=a;if(r.ek_1.equals(M5())){for(var u=l,s=V(),f=u.j();f.k();){var _=f.l();_.hh_1.equals(M0())&&s.f(_)}l=s}var h=y0().kn(r),c=y0().ln(h,r);if(c!=null){for(var d=l,w=V(),k=d.j();k.k();){var p=k.l();c.r(p.eh_1)&&w.f(p)}if(l=w,l.o()<2){for(var m=y0().nn(r),b=m??h0(),j=V(),B=b.j();B.k();){var y=B.l();r.ak_1.r(y.eh_1)||j.f(y)}l=j}if(!l.m())return l}else if(r.fk_1){for(var C=l,I=V(),q=C.j();q.k();){var x=q.l();Y().mn(h,x.eh_1)&&I.f(x)}var A=I;A.o()>=2&&(l=A)}return l.o()>=2?l:$1([Y().wk_1.n(0),Y().wk_1.n(1)])}function nm(n,r,t,a,e){var i=r.on_1,l=r.pn_1,u;e.xj_1.equals(E2())?u=t*5/(a*6):u=t/a;var s=u,f=i/l,_,h,c,d;if(f>s){h=l;var w=l*s,k=L0(w);_=F1(k,1,i),c=(i-_|0)/2|0,d=0}else{_=i;var p=i/s,m=L0(p);h=F1(m,1,l),c=0,d=(l-h|0)/2|0}var b=new Int32Array(g(_,h));r.rn(b,0,_,c,d,_,h);var j=new Float32Array(g(g(t,a),3)),B=_/t,y=h/a,C=e.gk_1*255,I=e.hk_1,q=e.ik_1,x=0;if(x<a)do{var A=x;x=x+1|0;var M=F1(X1(A*y),0,h-1|0),P=M+1|0,L=X1((A+1|0)*y),O=Math.max(P,L),R=m2(O,h),F=0;if(F<t)do{var D=F;F=F+1|0;for(var G=F1(X1(D*B),0,_-1|0),z=G+1|0,$=X1((D+1|0)*B),X=Math.max(z,$),W=m2(X,_),K=new e1(0,0),H=new e1(0,0),Q=new e1(0,0),J=0,Z=(R-M|0)/6|0,r1=Math.max(1,Z),n1=(W-G|0)/6|0,t1=Math.max(1,n1),T=M;T<R;){for(var a1=g(T,_),i1=G;i1<W;){var l1=b[a1+i1|0],h1=K,v1=t8.sn(l1);K=V2(h1,C0(v1));var p1=H,b1=t8.tn(l1);H=V2(p1,C0(b1));var _1=Q,m1=t8.un(l1);Q=V2(_1,C0(m1)),J=J+1|0,i1=i1+t1|0}T=T+r1|0}var f1=G4(K),o1=J,c1=f1/Math.max(1,o1),G1=G4(H),w1=J,L1=G1/Math.max(1,w1),N1=G4(Q),q1=J,C1=N1/Math.max(1,q1);c1=(c1-128)*I+128+C,L1=(L1-128)*I+128+C,C1=(C1-128)*I+128+C;var k1=.299*c1+.587*L1+.114*C1;c1=yt(k1+(c1-k1)*q,0,255),L1=yt(k1+(L1-k1)*q,0,255),C1=yt(k1+(C1-k1)*q,0,255);var g1=g(g(A,t)+D|0,3);j[g1]=c1,j[g1+1|0]=L1,j[g1+2|0]=C1}while(F<t)}while(x<a);return j}function rm(n,r,t,a,e,i){var l=r.slice(),u=new Int32Array(g(t,a)),s=i.dk_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var d=g(_,t)+c|0,w=g(d,3),k=l[w],p=L0(k),m=F1(p,0,255),b=l[w+1|0],j=L0(b),B=F1(j,0,255),y=l[w+2|0],C=L0(y),I=F1(C,0,255),q=Z3(m,B,I),x=tm(n,q[0],q[1],q[2],e,i.ek_1);if(u[d]=x.eh_1,s>0){var A=(m-x.oh_1|0)*s,M=(B-x.ph_1|0)*s,P=(I-x.qh_1|0)*s;s7(t,a,l,A,M,P,c+1|0,_,7/16),s7(t,a,l,A,M,P,c-1|0,_+1|0,3/16),s7(t,a,l,A,M,P,c,_+1|0,5/16),s7(t,a,l,A,M,P,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return u}function tm(n,r,t,a,e,i){for(var l=e.n(0),u=34028235e31,s=e.j();s.k();){var f=s.l(),_=Y().vn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:Tn();break}h=c;break;case 2:h=0;break;default:Tn();break}var d=h,w=_+d;w<u&&(u=w,l=f)}return l}function xf(n,r,t,a,e,i){var l=r.slice();if(!i.m()){var u=0,s=l.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=i.t1(l[f]);_==null||(l[f]=_)}while(u<=s)}if(e<=1.5)return l;for(var h=x0(),c=0,d=l.length;c<d;){var w=l[c];c=c+1|0;var k=h.t1(w),p=(k??0)+1|0;h.r2(w,p)}for(var m=h.w1(),b=fm,j=new P6(b),B=E0(m,j),y=j1(M1(B,10)),C=B.j();C.k();){var I=C.l(),q=I.p1();y.f(q)}var x=y,A=V(),M=x0(),P=x.j();n:for(;P.k();){var L=P.l(),O=Y().zk_1.t1(L),R;if(O==null)continue n;R=O;var F=R,D;r:{for(var G=A.j();G.k();){var z=G.l();if(Y().wn(F,z)<=e){D=z;break r}}D=null}var $=D;if($!=null){var X=$.eh_1;M.r2(L,X)}else A.f(F),M.r2(L,L)}var W=0,K=l.length-1|0;if(W<=K)do{var H=W;W=W+1|0;var Q=M.t1(l[H]);Q==null||(l[H]=Q)}while(W<=K);return l}function am(n,r,t,a,e){var i;e===o?i=om:i=e,e=i;var l=V(),u=V(),s=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=m0(X1(_),1),c=t/16,d=Math.ceil(c),w=m0(X1(d),1),k=Y().al_1,p=g7(),m=0;if(m<w)do{var b=m;m=m+1|0;var j=0;if(j<h)do{var B=j;j=j+1|0;var y=g(B,16),C=g(b,16),I=r-y|0,q=Math.min(16,I),x=t-C|0,A=Math.min(16,x),M=s;s=M+1|0,l.f(new H4(M,p,k,y,C,q,A,0,B,b,M0(),!0,p.sj_1,p.tj_1))}while(j<h)}while(m<w);var P=0;if(P<w)do{var L=P;P=P+1|0;var O=0;if(O<h)do{var R=O;if(O=O+1|0,(R+1|0)<h){var F=(R+1|0)*16,D=g(L,16),G=t-D|0,z=Math.min(16,G);if(z>=6){var $=z*.25,X=Math.min(4,$);u.f(new Kn(F,D+X,!1));var W=z*.75,K=Math.min(12,W);u.f(new Kn(F,D+K,!1))}else u.f(new Kn(F,D+z*.5,!1))}if((L+1|0)<w){var H=(L+1|0)*16,Q=g(R,16),J=r-Q|0,Z=Math.min(16,J);if(Z>=6){var r1=Z*.25,n1=Math.min(4,r1);u.f(new Kn(Q+n1,H,!0));var t1=Z*.75,T=Math.min(12,t1);u.f(new Kn(Q+T,H,!0))}else u.f(new Kn(Q+Z*.5,H,!0))}}while(O<h)}while(P<w);break;case 0:var a1=r/16,i1=Math.ceil(a1),l1=m0(X1(i1),1),h1=t/16,v1=Math.ceil(h1),p1=m0(X1(v1),1),b1=g5(),_1=0;if(_1<p1)do{var m1=_1;_1=_1+1|0;var f1=0;if(f1<l1)do{var o1=f1;f1=f1+1|0;var c1=g(o1,16),G1=g(m1,16),w1=s;s=w1+1|0;var L1=e(o1,m1),N1=r-c1|0,q1=Math.min(16,N1),C1=t-G1|0,k1=Math.min(16,C1);l.f(new H4(w1,b1,L1,c1,G1,q1,k1,0,o1,m1,M0(),!0,b1.sj_1,b1.tj_1))}while(f1<l1)}while(_1<p1);break;case 2:case 4:var g1=a2(a.co()),Z1=r/g1,S1=Math.ceil(Z1),z1=m0(X1(S1),1),s0=t/g1,r0=Math.ceil(s0),K1=m0(X1(r0),1),l0=g1===32?k7():B5(),J1=0;if(J1<K1)do{var a0=J1;J1=J1+1|0;var Q1=0;if(Q1<z1)do{var e0=Q1;Q1=Q1+1|0;var V1=g(e0,g1),w0=g(a0,g1),c0=s;s=c0+1|0;var g0=e(e0,a0),B0=r-V1|0,u0=Math.min(g1,B0),S0=t-w0|0,k0=Math.min(g1,S0);l.f(new H4(c0,l0,g0,V1,w0,u0,k0,0,e0,a0,M0(),!0,l0.sj_1,l0.tj_1))}while(Q1<z1)}while(J1<K1);break;case 3:break;default:Tn();break}return E(l,u)}function em(n,r,t,a,e,i,l){l=l===o?null:l;var u={_v:i},s=V(),f=l==null?null:l.el_1,_=l==null?null:l.fl_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var d=0;if(d<t)n:do{var w=d;d=d+1|0;var k=g(c,t)+w|0,p=_[k],m;if(p==null)continue n;m=p;var b=m,j=Y().zk_1.t1(r[k]),B=j??Y().al_1,y=u._v;u._v=y+1|0,s.f(new H4(y,b,B,w,c,1,1,1,w/16|0,c/16|0,Y().do(b,B),Y().mn(b,B.eh_1),Y().eo(b,B),Y().fo(b,B)))}while(d<t)}while(h<a);return s}switch(e.xj_1.y1_1){case 0:case 1:var C=y0().kn(e),I=C.equals(P4()),q=0;if(q<a)do{var x=q;q=q+1|0;var A=0;if(A<t)n:do{var M=A;if(A=A+1|0,(f==null?null:f[g(x,t)+M|0])===!0)continue n;var P=r[g(x,t)+M|0],L=Y().zk_1.t1(P),O=L??Y().al_1,R=y0().go(C,O.eh_1,e),F;!R&&!I&&e.fk_1&&Y().mn(ea(),O.eh_1)?F=ea():F=C;var D=F,G=y0().go(D,O.eh_1,e),z=u._v;u._v=z+1|0,s.f(new H4(z,D,O,M,x,1,1,1,M/16|0,x/16|0,Y().do(D,O),G,Y().eo(D,O),Y().fo(D,O)))}while(A<t)}while(q<a);break;case 2:var $=f==null?null:Gw(f),X=$??Er(g(t,a)),W=e.fk_1&&e.yj_1.equals(sn()),K=e.yj_1.co();if(K!=null){var H=a3(z4(K,t),K),Q=H.v_1,J=H.w_1,Z=H.x_1;if(Z>0&&Q<=J||Z<0&&J<=Q)do{var r1=Q;Q=Q+Z|0;var n1=0;if(n1<a)do{var t1=n1;n1=n1+1|0,Mf(t,X,r,e,s,u,r1-1|0,t1,2,1)}while(n1<a)}while(r1!==J);var T=a3(z4(K,a),K),a1=T.v_1,i1=T.w_1,l1=T.x_1;if(l1>0&&a1<=i1||l1<0&&i1<=a1)do{var h1=a1;a1=a1+l1|0;var v1=0;if(v1<t)do{var p1=v1;v1=v1+1|0,Mf(t,X,r,e,s,u,p1,h1-1|0,1,2)}while(v1<t)}while(h1!==i1)}var b1=$1([new y2(g3(),4,2),new y2(g3(),2,4),new y2(ge(),4,1),new y2(ge(),1,4),new y2(d7(),2,2),new y2(Hn(),2,1),new y2(Hn(),1,2),new y2(F6(),1,1)]),_1=0;if(_1<a)do{var m1=_1;_1=_1+1|0;var f1=0;if(f1<t)n:do{var o1=f1;if(f1=f1+1|0,X[g(m1,t)+o1|0])continue n;var c1=r[g(m1,t)+o1|0],G1=Y().zk_1.t1(c1),w1=G1??Y().al_1,L1=!1,N1=b1.j();r:for(;N1.k();){var q1=N1.l(),C1=q1.qb(),k1=q1.rb(),g1=q1.tf();if((o1+k1|0)>t||(m1+g1|0)>a)continue r;if(W){var Z1=o1/16|0,S1=((o1+k1|0)-1|0)/16|0,z1=m1/16|0,s0=((m1+g1|0)-1|0)/16|0;if(Z1!==S1||z1!==s0)continue r}if(g(k1,g1)>1&&e.fk_1&&!Y().mn(C1,w1.eh_1))continue r;var r0=!0,K1=0;if(K1<g1)t:do{var l0=K1;K1=K1+1|0;var J1=0;if(J1<k1)do{var a0=J1;J1=J1+1|0;var Q1=g(m1+l0|0,t)+(o1+a0|0)|0;if(X[Q1]||r[Q1]!==c1){r0=!1;break t}}while(J1<k1)}while(K1<g1);if(r0){var e0=0;if(e0<g1)do{var V1=e0;e0=e0+1|0;var w0=0;if(w0<k1)do{var c0=w0;w0=w0+1|0,X[g(m1+V1|0,t)+(o1+c0|0)|0]=!0}while(w0<k1)}while(e0<g1);var g0=Y().mn(C1,w1.eh_1),B0=u._v;u._v=B0+1|0,s.f(new H4(B0,C1,w1,o1,m1,k1,g1,1,o1/16|0,m1/16|0,Y().do(C1,w1),g0,Y().eo(C1,w1),Y().fo(C1,w1))),L1=!0;break r}}if(!L1){X[g(m1,t)+o1|0]=!0;var u0=F6(),S0=u._v;u._v=S0+1|0,s.f(new H4(S0,u0,w1,o1,m1,1,1,1,o1/16|0,m1/16|0,Y().do(u0,w1),Y().mn(u0,w1.eh_1),Y().eo(u0,w1),Y().fo(u0,w1)))}}while(f1<t)}while(_1<a);break;case 3:var k0=zn(),v0=a-1|0;if(0<=v0)do{var f0=v0;v0=v0+-1|0;for(var b0=Ar(),p0=0;p0<t;){for(var g2=r[g(f0,t)+p0|0],Z0=Y().zk_1.t1(g2),d0=Z0??Y().al_1,R0=1;R0<4&&(p0+R0|0)<t&&r[(g(f0,t)+p0|0)+R0|0]===g2;)R0=R0+1|0;var A0=Ei(R0,1),G0=V(),U0=A0.v_1,N0=A0.w_1,P0=A0.x_1;if(P0>0&&U0<=N0||P0<0&&N0<=U0)do{var C2=U0;U0=U0+P0|0;var I2=C2,S2=Af(c3,I2);(I2===1||!e.fk_1||Y().mn(S2,d0.eh_1))&&G0.f(C2)}while(C2!==N0);var I0=G0,n2;if(e.fk_1&&f0<(a-1|0)){var D0;n:{for(var f2=I0.j();f2.k();){var T0=f2.l(),k2=p0+T0|0;if(k2===t||!k0.r(k2)){D0=T0;break n}}D0=null}var O2=D0;n2=O2??J2(I0)}else n2=J2(I0);var i2=n2,$0=Af(n,i2),p2=u._v;u._v=p2+1|0,s.f(new H4(p2,$0,d0,p0,f0,i2,1,1,p0/16|0,f0/16|0,Y().do($0,d0),Y().mn($0,d0.eh_1),Y().eo($0,d0),Y().fo($0,d0))),p0=p0+i2|0,p0<t&&b0.f(p0)}k0=b0}while(0<=v0);break;default:Tn();break}return s}function Af(n,r){switch(r){case 4:return pe();case 3:return O6();case 2:return w7();default:return ke()}}function im(n,r,t,a,e,i,l,u,s,f){s=s===o?null:s,f=f===o?h0():f;for(var _=x0(),h=r.j();h.k();){var c=h.l(),d=E(c.io_1,c.jo_1),w=_.t1(d),k=(w??0)+1|0;_.r2(d,k)}for(var p=t.j();p.k();){var m=p.l(),b=E(m.io_1,m.jo_1),j=_.t1(b),B=(j??0)+1|0;_.r2(b,B)}if(!a.m()){var y=E(V3(),Y().al_1),C=_.t1(y),I=(C??0)+a.o()|0;_.r2(y,I)}for(var q=f.j();q.k();){var x=q.l(),A=Y().zk_1.t1(x.wo_1),M=E(x.vo_1,A??Y().al_1),P=_.t1(M),L=(P??0)+1|0;_.r2(M,L)}for(var O=_.w1(),R=j1(M1(O,10)),F=O.j();F.k();){var D=F.l(),G=D.p1(),z=D.q1(),$=G.qb(),X=G.rb(),W=Y().eo($,X),K=Y().fo($,X),H=Y().do($,X),Q=y0().go($,X.eh_1,u),J;if(s==null)J=null;else{var Z=s.ip($,X.eh_1);J=Math.min(z,Z)}var r1=J,n1=r1??0,t1;s==null&&!$.rj_1&&!$.equals(P4())&&(!H.equals(M0())||!Q)?t1=Y().jp(X,$):t1=null;var T=t1,a1;T==null?a1=null:a1=Y().eo($,T);var i1=a1,l1=i1??W,h1=(W-l1)*z,v1=Math.max(0,h1),p1=W*(z-n1|0),b1=K*(z-n1|0),_1;if($.rj_1)_1=0;else{var m1=l.t1(X.eh_1);_1=m1??0}var f1=new In($,X,z,H,Q,W,K,p1,b1,_1,T,v1,n1);R.f(f1)}for(var o1=R,c1=_m,G1=new Gr(c1),w1=hm(G1),L1=new Gr(w1),N1=E0(o1,L1),q1=V(),C1=N1.j();C1.k();){var k1=C1.l();k1.pg_1.rj_1||q1.f(k1)}for(var g1=0,Z1=q1.j();Z1.k();){var S1=Z1.l(),z1=g1;g1=z1+S1.wg_1}for(var s0=g1,r0=V(),K1=N1.j();K1.k();){var l0=K1.l();l0.pg_1.rj_1&&r0.f(l0)}for(var J1=0,a0=r0.j();a0.k();){var Q1=a0.l(),e0=J1;J1=e0+Q1.wg_1}for(var V1=J1,w0=s0+V1,c0=0,g0=N1.j();g0.k();){var B0=g0.l(),u0=c0;c0=u0+B0.xg_1}for(var S0=c0,k0=V(),v0=N1.j();v0.k();){var f0=v0.l();!f0.pg_1.rj_1&&f0.sg_1.equals(d2())&&k0.f(f0)}for(var b0=0,p0=k0.j();p0.k();){var g2=p0.l(),Z0=b0;b0=Z0+g2.ah_1}var d0=b0,R0;if(u.xj_1.equals(N6())){for(var A0=0,G0=r.j();G0.k();){var U0=G0.l(),N0=A0,P0=g(U0.mo_1,U0.no_1);A0=N0+Y().eo(F6(),U0.jo_1)*P0}var C2=A0,I2=C2-s0;R0=Math.max(0,I2)}else R0=0;var S2=R0,I0=r.o(),n2=Math.max(1,I0),D0;n:{var f2;if(N(r,R1)?f2=r.m():f2=!1,f2){D0=0;break n}for(var T0=0,k2=r.j();k2.k();){var O2=k2.l();O2.ro_1.equals(M0())&&(T0=T0+1|0,q4(T0))}D0=T0}var i2=D0,$0;n:{var p2;if(N(r,R1)?p2=r.m():p2=!1,p2){$0=0;break n}for(var H0=0,s4=r.j();s4.k();){var B4=s4.l();B4.ro_1.equals(X0())&&(H0=H0+1|0,q4(H0))}$0=H0}var a4=$0,o2;n:{var G2;if(N(r,R1)?G2=r.m():G2=!1,G2){o2=0;break n}for(var N2=0,v4=r.j();v4.k();){var F4=v4.l();F4.ro_1.equals(d2())&&(N2=N2+1|0,q4(N2))}o2=N2}var C4=o2,I4=L0(i2*100/n2),O4=L0(C4*100/n2),e4=m0((100-I4|0)-O4|0,0),W2=g(e,i),f4=Math.max(1,W2),_2=new va(w0,S0,s0,V1,d0,S2,w0/f4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,N1.o(),I4,e4,O4);return E(N1,_2)}function lm(n,r,t,a,e,i,l,u,s,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),d=m0(X1(c),1),w=t/16,k=Math.ceil(w),p=m0(X1(k),1),m=Er(g(r,t)),b=0,j=a.j();j.k();){var B=j.l(),y=0,C=B.no_1;if(y<C)do{var I=y;y=y+1|0;var q=0,x=B.mo_1;if(q<x)do{var A=q;q=q+1|0;var M=g(B.lo_1+I|0,r)+(B.ko_1+A|0)|0;0<=M&&M<=(m.length-1|0)&&(m[M]&&(b=b+1|0),m[M]=!0)}while(q<x)}while(y<C)}var P=f==null?null:f.el_1,L=gd(m),O;n:{var R;if(N(L,R1)?R=L.m():R=!1,R){O=0;break n}var F=0,D=L.v_1,G=L.w_1;if(D<=G)do{var z=D;D=D+1|0;var $=z,X;m[$]?X=!1:X=(P==null?null:P[$])!==!0,X&&(F=F+1|0,q4(F))}while(z!==G);O=F}var W=O,K=W===0?ar():A7(),H=$m(),Q=W===0?"100% Stud Foundation Verified":""+W+" Unanchored Studs",J;switch(u.y1_1){case 1:J="All "+(P==null?g(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:J="All "+(P==null?g(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(P!=null?", and the plate itself fills every stud left off.":".");break;case 2:J="All "+(P==null?g(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:J="All "+(P==null?g(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:J="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:Tn();break}_.f(new S4("foundation_check",K,H,Q,J,W));var Z;u.equals(sn())?Z=g(d-1|0,p)+g(p-1|0,d)|0:Z=0;var r1=Z;if(u.equals(sn())){var n1;r1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+r1+" panel seams.";var t1=n1;_.f(new S4("technic_pin_check",ar(),T5(),r1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",t1,i.o()))}u.equals(Cn())&&g(d,p)>1&&_.f(new S4("plate_joint_check",ar(),T5(),""+g(d,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var T=u.co();if(T!=null){var a1=m0(((r+T|0)-1|0)/T|0,1),i1=m0(((t+T|0)-1|0)/T|0,1);if(g(a1,i1)>1){var l1=0,h1=a3(z4(T,r),T),v1=h1.v_1,p1=h1.w_1,b1=h1.x_1;if(b1>0&&v1<=p1||b1<0&&p1<=v1)do{var _1=v1;v1=v1+b1|0;var m1;n:{var f1;if(N(a,R1)?f1=a.m():f1=!1,f1){m1=!1;break n}for(var o1=a.j();o1.k();){var c1=o1.l();if(c1.ko_1<_1&&(c1.ko_1+c1.mo_1|0)>_1){m1=!0;break n}}m1=!1}m1&&(l1=l1+1|0)}while(_1!==p1);var G1=a3(z4(T,t),T),w1=G1.v_1,L1=G1.w_1,N1=G1.x_1;if(N1>0&&w1<=L1||N1<0&&L1<=w1)do{var q1=w1;w1=w1+N1|0;var C1;n:{var k1;if(N(a,R1)?k1=a.m():k1=!1,k1){C1=!1;break n}for(var g1=a.j();g1.k();){var Z1=g1.l();if(Z1.lo_1<q1&&(Z1.lo_1+Z1.no_1|0)>q1){C1=!0;break n}}C1=!1}C1&&(l1=l1+1|0)}while(q1!==L1);var S1=(a1-1|0)+(i1-1|0)|0,z1;n:{var s0;if(N(a,R1)?s0=a.m():s0=!1,s0){z1=0;break n}for(var r0=0,K1=a.j();K1.k();){var l0=K1.l();((l0.ko_1/T|0)!==(((l0.ko_1+l0.mo_1|0)-1|0)/T|0)||(l0.lo_1/T|0)!==(((l0.lo_1+l0.no_1|0)-1|0)/T|0))&&(r0=r0+1|0,q4(r0))}z1=r0}var J1=z1,a0=T===32?"3811":"4186";_.f(new S4("baseplate_joint_check",l1===S1?ar():ye(),T5(),l1===S1?""+g(a1,i1)+" Baseplates Joined on Top":""+(S1-l1|0)+" of "+S1+" Baseplate Seams Not Joined",a0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(l1===S1?""+J1+" pieces on top sit across the seams and hold them.":(J1>0?"Only "+J1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),S1-l1|0))}}var Q1=0;if(s.xj_1.equals(E2())){for(var e0=0,V1=Array(t);e0<t;)V1[e0]=Ar(),e0=e0+1|0;for(var w0=V1,c0=a.j();c0.k();){var g0=c0.l(),B0=g0.ko_1+g0.mo_1|0;B0<r&&w0[g0.lo_1].f(B0)}var u0=1;if(u0<r)do{var S0=u0;u0=u0+1|0;var k0=0,v0=0,f0=0;if(f0<t)do{var b0=f0;f0=f0+1|0,w0[b0].r(S0)?(k0=k0+1|0,k0>v0&&(v0=k0)):k0=0}while(f0<t);v0>=4&&(Q1=Q1+1|0)}while(u0<r);var p0=Q1===0?ar():ye(),g2=J_(),Z0=Q1===0?"Running-Bond Interlock Verified":""+Q1+" Vertical Shear Seams",d0;Q1===0?d0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":d0=""+Q1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.f(new S4("seam_stagger_check",p0,g2,Z0,d0,Q1,Q1>0&&!s.fk_1,"Enforce Seam Stagger"))}else if(s.xj_1.equals(N6())&&u.equals(sn())){var R0;n:{var A0;if(N(a,R1)?A0=a.m():A0=!1,A0){R0=0;break n}for(var G0=0,U0=a.j();U0.k();){var N0=U0.l();((N0.ko_1/16|0)!==(((N0.ko_1+N0.mo_1|0)-1|0)/16|0)||(N0.lo_1/16|0)!==(((N0.lo_1+N0.no_1|0)-1|0)/16|0))&&(G0=G0+1|0,q4(G0))}R0=G0}var P0=R0;Q1=P0;var C2=P0===0?ar():ye(),I2=J_(),S2=P0===0?"Modular Panel Seams Respected":""+P0+" Plates Cross Frame Seams",I0;P0===0?I0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":I0=""+P0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.f(new S4("module_seam_check",C2,I2,S2,I0,P0,P0>0,"Split at Frame Seams"))}_.f(new S4("collision_check",b===0?ar():A7(),Hm(),b===0?"Zero Collisions & Legal Stud Pitch":""+b+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",b));for(var n2=V(),D0=a.j();D0.k();){var f2=D0.l();f2.so_1||n2.f(f2)}var T0=n2,k2=T0.m()?ar():A7(),O2=Km(),i2;T0.m()?i2="100% Real Official Mold \xD7 Color Combos":i2=""+T0.o()+" Unproduced Mold \xD7 Color Parts";var $0=i2,p2;if(T0.m())p2="Every placed element ID & color combination exists in official production records.";else{var H0=y0().kn(s);p2="Some selected colors were never produced in "+y0().kp(H0,s)+". Auto-fix substitutes legal production molds or colors."}var s4=p2,B4=T0.o(),a4=!T0.m();_.f(new S4("color_mold_legality",k2,O2,$0,s4,B4,a4,"Fix Illegal Parts"));var o2;if((f==null?null:f.gl_1)!=null)o2=h0();else{for(var G2=V(),N2=l.j();N2.k();){var v4=N2.l();!v4.pg_1.rj_1&&v4.sg_1.equals(d2())&&G2.f(v4)}o2=G2}for(var F4=o2,C4=0,I4=F4.j();I4.k();){var O4=I4.l(),e4=C4;C4=e4+O4.rg_1|0}var W2=C4;if(F4.m())_.f(new S4("rarity_ok",ar(),Y_(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var f4=nn(F4,3).j();f4.k();){var _2=f4.l(),o4=_2.zg_1,Yn="rare_"+_2.qg_1.eh_1,kr=ye(),pr=Y_(),A3=_2.qg_1.fh_1+" ("+_2.rg_1+"\xD7 "+y0().lp(_2.pg_1,s)+") is Rare/Retired",Zn;o4!=null?Zn="Est. $"+q3(_2.wg_1)+" ("+q3(_2.ug_1)+"/ea). Swap to Common "+o4.fh_1+" to save ~$"+q3(_2.ah_1)+".":Zn="High secondary-market scarcity increases build cost.";var mr=Zn,Pn=o4!=null,on;o4==null?on=null:on="Swap \u2192 "+o4.fh_1;var _n=on;_.f(new S4(Yn,kr,pr,A3,mr,_2.rg_1,Pn,_n,_2.qg_1.eh_1,o4==null?null:o4.eh_1,_2.ah_1))}var N4;n:{var D4;if(N(_,R1)?D4=_.m():D4=!1,D4){N4=0;break n}for(var V4=0,hn=_.j();hn.k();){var br=hn.l();br.np_1.equals(A7())&&(V4=V4+1|0,q4(V4))}N4=V4}var i6=N4,cn;n:{var jr;if(N(_,R1)?jr=_.m():jr=!1,jr){cn=0;break n}for(var dn=0,Qn=_.j();Qn.k();){var mt=Qn.l();mt.np_1.equals(ye())&&(dn=dn+1|0,q4(dn))}cn=dn}var l6=cn,Ma=F1((100-g(i6,25)|0)-g(l6,8)|0,20,100);return new ua(i6===0&&Q1===0,Ma,_,W2,T0.o(),Q1,i.o(),d,p)}function um(n,r,t,a,e,i,l,u,s){s=s===o?h0():s;var f=V(),_=1,h=j0();if(!e.m()){var c=Q9(n,e,i,l),d=_;_=d+1|0;var w;i.m()?w="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":w="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.f(new qn(d,"Assemble Structural Backing",w,"Foundation",!0,e,i,c,zn(),new rr(0,0,r,t))),V9(h,e)}if(u.xj_1.equals(E2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,b=Math.max(0,m),j=V(),B=a.j();B.k();){var y=B.l(),C=y.lo_1;b<=C&&C<=p&&j.f(y)}var I=j;if(!I.m()){var q=t-p|0,x=t-b|0,A=_;_=A+1|0,f.f(new qn(A,"Brick Courses "+q+"\u2013"+x,"Press firmly to interlock running-bond seams across row "+q+" to "+x,"Rows "+q+"\u2013"+x,!1,I,h0(),Q9(n,I,h0(),l),n5(h),new rr(0,b,r,(p-b|0)+1|0))),V9(h,I)}p=b-1|0}else{for(var M=r/16,P=Math.ceil(M),L=m0(X1(P),1),O=t/16,R=Math.ceil(O),F=m0(X1(R),1),D=x0(),G=a.j();G.k();){var z=G.l(),$=E(z.qo_1,z.po_1),X=D.t1($),W;if(X==null){var K=V();D.r2($,K),W=K}else W=X;var H=W;H.f(z)}var Q=D,J=0;if(J<F)do{var Z=J;J=J+1|0;var r1=Z2(xu(65,Z)),n1=0;if(n1<L)n:do{var t1=n1;n1=n1+1|0;var T="Panel "+r1+(t1+1|0),a1=g(t1,16),i1=g(Z,16),l1=r-a1|0,h1=Math.min(16,l1),v1=t-i1|0,p1=Math.min(16,v1),b1=Q.t1(E(Z,t1)),_1=b1??h0();if(_1.m())continue n;for(var m1=x0(),f1=_1.j();f1.k();){var o1=f1.l(),c1=o1.jo_1.eh_1,G1=m1.t1(c1),w1;if(G1==null){var L1=V();m1.r2(c1,L1),w1=L1}else w1=G1;var N1=w1;N1.f(o1)}for(var q1=m1.w1(),C1=cm(l),k1=new $3(C1),g1=E0(q1,k1),Z1=g1.o()>8?3:2,S1=Eu(g1,Z1),z1=0,s0=S1.j();s0.k();){var r0=s0.l(),K1=z1;z1=K1+1|0;for(var l0=z0(K1),J1=V(),a0=r0.j();a0.k();){var Q1=a0.l(),e0=Q1.q1();ln(J1,e0)}for(var V1=J1,w0=V(),c0=r0.j();c0.k();){var g0=c0.l(),B0=Y().zk_1.t1(g0.p1()),u0=B0==null?null:B0.fh_1;u0==null||w0.f(u0)}var S0=r2(w0," + "),k0=_;_=k0+1|0,f.f(new qn(k0,T+" \xB7 Pass "+(l0+1|0)+"/"+S1.o(),"Place "+V1.o()+" elements: "+S0,T,!1,V1,h0(),Q9(c3,V1,h0(),l),n5(h),new rr(a1,i1,h1,p1))),V9(h,V1)}}while(n1<L)}while(J<F)}for(var v0=u.xj_1.equals(E2()),f0=x0(),b0=s.j();b0.k();){var p0=b0.l(),g2=p0.cp_1,Z0=f0.t1(g2),d0;if(Z0==null){var R0=V();f0.r2(g2,R0),d0=R0}else d0=Z0;var A0=d0;A0.f(p0)}for(var G0=f0.w1(),U0=dm,N0=new $3(U0),P0=E0(G0,N0),C2=j1(M1(P0,10)),I2=P0.j();I2.k();){for(var S2=I2.l(),I0=S2.p1(),n2=S2.q1(),D0=P1().yp(I0,v0,u.yj_1.co()!=null,!P1().xp(s)),f2=D0.qb(),T0=D0.rb(),k2=new oe(n2),O2=Xa(k2),i2=O2.w1(),$0=j1(M1(i2,10)),p2=i2.j();p2.k();){var H0=p2.l(),s4=H0.p1(),B4=H0.q1(),a4=s4.qb(),o2=s4.rb(),G2=Y().eo(a4,o2),N2=Y().fo(a4,o2),v4=new In(a4,o2,B4,Y().do(a4,o2),Y().mn(a4,o2.eh_1),G2,N2,G2*B4,N2*B4,0);$0.f(v4)}var F4=wm,C4=new $3(F4),I4=E0($0,C4),O4=E(I0,gm(f2,T0,n2,I4,r,t,h));C2.f(O4)}for(var e4=C2,W2=j1(f.o()+e4.o()|0),f4=V(),_2=e4.j();_2.k();){var o4=_2.l();v0&&o4.zb_1===0&&f4.f(o4)}for(var Yn=f4.j();Yn.k();){var kr=Yn.l();W2.f(kr.ac_1(0))}W2.p(f);for(var pr=V(),A3=e4.j();A3.k();){var Zn=A3.l();v0&&Zn.zb_1===0||pr.f(Zn)}for(var mr=pr.j();mr.k();){var Pn=mr.l();W2.f(Pn.ac_1(0))}for(var on=j1(M1(W2,10)),_n=0,N4=W2.j();N4.k();){var D4=N4.l(),V4=_n;_n=V4+1|0;var hn=z0(V4),br=D4.zp_1===(hn+1|0)?D4:D4.jq(hn+1|0);on.f(br)}return on}function Q9(n,r,t,a){for(var e=x0(),i=r.j();i.k();){var l=i.l(),u=E(l.io_1,l.jo_1),s=e.t1(u),f=(s??0)+1|0;e.r2(u,f)}if(!t.m()){var _=E(V3(),Y().al_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var d=e.w1(),w=j1(M1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.p1(),b=p.q1(),j=m.qb(),B=m.rb(),y=Y().eo(j,B),C=Y().fo(j,B),I=Y().do(j,B),q=Y().mn(j,B.eh_1),x=y*b,A=C*b,M;if(j.rj_1)M=0;else{var P=a.t1(B.eh_1);M=P??0}var L=new In(j,B,b,I,q,y,C,x,A,M);w.f(L)}var O=km,R=new S6(O);return E0(w,R)}function M6(n){this.kq_1=n}v(M6).ha=function(n,r){return this.kq_1(n,r)},v(M6).compare=function(n,r){return this.ha(n,r)},v(M6).h2=function(){return this.kq_1},v(M6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(M6).hashCode=function(){return I1(this.h2())};function P6(n){this.lq_1=n}v(P6).ha=function(n,r){return this.lq_1(n,r)},v(P6).compare=function(n,r){return this.ha(n,r)},v(P6).h2=function(){return this.lq_1},v(P6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(P6).hashCode=function(){return I1(this.h2())};function Gr(n){this.mq_1=n}v(Gr).ha=function(n,r){return this.mq_1(n,r)},v(Gr).compare=function(n,r){return this.ha(n,r)},v(Gr).h2=function(){return this.mq_1},v(Gr).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Gr).hashCode=function(){return I1(this.h2())};function $3(n){this.nq_1=n}v($3).ha=function(n,r){return this.nq_1(n,r)},v($3).compare=function(n,r){return this.ha(n,r)},v($3).h2=function(){return this.nq_1},v($3).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v($3).hashCode=function(){return I1(this.h2())};function S6(n){this.oq_1=n}v(S6).ha=function(n,r){return this.oq_1(n,r)},v(S6).compare=function(n,r){return this.ha(n,r)},v(S6).h2=function(){return this.oq_1},v(S6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(S6).hashCode=function(){return I1(this.h2())};function sm(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function vm(n){return function(r,t){var a=n,e;a==null?e=null:e=Y().zk_1.t1(a.pq(r,t));var i=e;return i??Y().al_1}}function s7(n,r,t,a,e,i,l,u,s){if(0<=l&&l<n&&(0<=u&&u<r)){var f=g(g(u,n)+l|0,3);t[f]=yt(t[f]+a*s,0,255),t[f+1|0]=yt(t[f+1|0]+e*s,0,255),t[f+2|0]=yt(t[f+2|0]+i*s,0,255)}}function fm(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function om(n,r){return Y().al_1}function Mf(n,r,t,a,e,i,l,u,s,f){var _=g(u,n)+l|0,h=g((u+f|0)-1|0,n)+((l+s|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return U;var c=Y().zk_1.t1(t[_]),d=c??Y().al_1;if(a.fk_1&&!Y().mn(Hn(),d.eh_1))return U;r[_]=!0,r[h]=!0;var w=i._v;i._v=w+1|0,e.f(new H4(w,Hn(),d,l,u,s,f,1,l/16|0,u/16|0,Y().do(Hn(),d),Y().mn(Hn(),d.eh_1),Y().eo(Hn(),d),Y().fo(Hn(),d)))}function _m(n,r){var t=n.pg_1.rj_1,a=r.pg_1.rj_1;return i0(t,a)}function hm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,l=r.wg_1;e=i0(i,l)}return e}}function V9(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.ho_1,i=n.t1(e),l;if(i==null){var u=n.o();n.r2(e,u),l=u}else l=i}return U}function n5(n){return new sa(n,n.o())}function cm(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),l=i??99;return i0(e,l)}}function dm(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function oe(n){this.qq_1=n}v(oe).p2=function(){return this.qq_1.j()},v(oe).rq=function(n){var r=Y().zk_1.t1(n.wo_1);return E(n.vo_1,r??Y().al_1)},v(oe).q2=function(n){return this.rq(n)};function wm(n,r){var t=r.rg_1,a=n.rg_1;return i0(t,a)}function gm(n,r,t,a,e,i,l){return function(u){return new qn(u,n,r+" ("+t.o()+" parts)","Frame",!0,h0(),h0(),a,n5(l),new rr(0,0,e,i))}}function km(n,r){var t=r.rg_1,a=n.rg_1;return i0(t,a)}function ra(){}v(ra).sq=function(n,r){if(r.jk_1.wl())return R4.sq(n,r);var t=F1(r.uj_1,16,1024),a=F1(r.vj_1,16,1024),e=qf(this,r),i=nm(this,n,t,a,r),l=rm(this,i,t,a,e,r),u=xf(this,l,t,a,r.ck_1,r.bk_1);return this.uq(l4.tq(u,t,a,r.jk_1.vl_1),r.km(t,a))},v(ra).vq=function(n){return qf(this,n)},v(ra).wq=function(n,r,t,a){return xf(this,n,r,t,a.ck_1,a.bk_1)},v(ra).uq=function(n,r){return Vp(this,n,R4.xq(r))};var c3;function FI(){return c3}var Pf;function _e(){if(Pf)return U;Pf=!0,Sf=new v7("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),Rf=new v7("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),Tf=new v7("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var Sf,Rf,Tf;function pm(){return _e(),[Ff(),mm(),Of()]}function r5(){return _e(),t5==null&&(t5=b4(pm())),t5}var t5;function v7(n,r,t,a,e,i){U1.call(this,n,r),this.ar_1=t,this.br_1=a,this.cr_1=e,this.dr_1=i}function Lf(n,r,t){return y0().kp(r,t.li_1)}function H3(n,r){var t;return o3(r,44)||o3(r,34)||o3(r,10)||o3(r,13)?t='"'+j6(r,'"','""')+'"':t=r,t}function Xn(){a5=this,this.ch_1=ae([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,1050),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,326),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,1103),E(65,82),E(49,503),E(10,8),E(9,7),E(236,1062),E(158,158),E(67,80),E(167,1136),E(241,1089)])}v(Xn).er=function(n){var r=this.ch_1.t1(n),t=r??J0().hr(n);return t??n},v(Xn).dh=function(n,r){return n.equals(P4())?y0().lp(n,r):this.ir(n)},v(Xn).jr=function(n,r){var t;if(n.equals(P4())){var a=y0().pr(r),e=a==null?null:a.qr_1;t=e??"3024"}else{var i=K2().or(n);t=i??n.jj_1}return t},v(Xn).ir=function(n){return n.equals(Q3())?"3070":n.jj_1},v(Xn).ur=function(n,r){return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+r.cr_1+".csv"},v(Xn).gi=function(n,r){if(r.m())return n.ui_1;for(var t=n.ui_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.vr())||a.f(i)}return a},v(Xn).wr=function(n,r,t,a){var e=this.gi(n,t),i=L2();switch(r.y1_1){case 0:var l="Part,Color,Quantity,Is Spare";i.s6(l).t6(10);for(var u=e.j();u.k();){var s=u.l(),f=this.er(s.qg_1.eh_1),_=r2($1([H3(this,this.jr(s.pg_1,n.li_1)),f.toString(),s.rg_1.toString(),"False"]),",");i.s6(_).t6(10)}break;case 1:var h="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";i.s6(h).t6(10);for(var c=e.j();c.k();){var d=c.l(),w=r2($1(["P",H3(this,this.dh(d.pg_1,n.li_1)),H3(this,Lf(this,d.pg_1,n)),d.qg_1.eh_1.toString(),H3(this,J0().xr(d.qg_1)),d.rg_1.toString(),a.yh_1,H3(this,d.sg_1.bs_1),q3(d.vg_1),q3(d.xg_1)]),",");i.s6(w).t6(10)}break;case 2:var k="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";i.s6(k).t6(10);for(var p=e.j();p.k();){var m=p.l(),b=r2($1([H3(this,this.dh(m.pg_1,n.li_1)),H3(this,Lf(this,m.pg_1,n)),m.qg_1.eh_1.toString(),H3(this,m.qg_1.fh_1),m.rg_1.toString(),H3(this,m.sg_1.as_1),q3(m.ug_1),q3(m.wg_1)]),",");i.s6(b).t6(10)}break;default:Tn();break}return i.toString()},v(Xn).dj=function(n,r,t,a,e){return t=t===o?zn():t,a=a===o?fa():a,e===o?this.wr(n,r,t,a):e.wr.call(this,n,r,t,a)},v(Xn).cs=function(n){var r=L2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.mi_1+" x "+n.ni_1+" studs";r.s6(a).t6(10);var e="Style: "+n.li_1.xj_1.fs_1;r.s6(e).t6(10);var i="Backing: "+n.li_1.yj_1.zn_1;r.s6(i).t6(10);var l="Engineering Legality: "+(n.si_1.js_1?"100% LEGAL":"Needs Review")+" ("+n.si_1.ks_1+"/100)";r.s6(l).t6(10);var u="Total Pieces: "+n.vi_1.rk_1+" ("+n.vi_1.sk_1+" unique lots)";r.s6(u).t6(10);var s="Estimated Cost (Pick a Brick New): $"+q3(n.vi_1.kk_1);r.s6(s).t6(10);var f="Estimated Cost (BrickLink Market): $"+q3(n.vi_1.lk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.ui_1.j();h.k();){var c=h.l(),d="- "+this.dh(c.pg_1,n.li_1)+" ("+y0().ss(c.pg_1,n.li_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+q3(c.wg_1)+" ["+c.sg_1.bs_1+"]";r.s6(d).t6(10)}return r.toString()};var a5;function K3(){return a5==null&&new Xn,a5}function Ff(){return _e(),Sf}function mm(){return _e(),Rf}function Of(){return _e(),Tf}function f7(n,r){var t=en("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:pv(a);return e??0}function J3(n){this.ts_1=n}v(J3).ha=function(n,r){return this.ts_1(n,r)},v(J3).compare=function(n,r){return this.ha(n,r)},v(J3).h2=function(){return this.ts_1},v(J3).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(J3).hashCode=function(){return I1(this.h2())};function Y3(n){this.us_1=n}v(Y3).ha=function(n,r){return this.us_1(n,r)},v(Y3).compare=function(n,r){return this.ha(n,r)},v(Y3).h2=function(){return this.us_1},v(Y3).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Y3).hashCode=function(){return I1(this.h2())};function bm(n,r){var t=K0(n,"flash")&&!K0(n,"lite")?0:K0(n,"flash")?1:2,a=K0(r,"flash")&&!K0(r,"lite")?0:K0(r,"flash")?1:2;return i0(t,a)}function jm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=K0(r,"preview")||K0(r,"exp")?1:0,l=K0(t,"preview")||K0(t,"exp")?1:0;e=i0(i,l)}return e}}function ym(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=f7(d3(),t),l=f7(d3(),r);e=i0(i,l)}return e}}function Em(n,r){var t=K0(n,"preview")?1:0,a=K0(r,"preview")?1:0;return i0(t,a)}function Bm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=f7(d3(),t),l=f7(d3(),r);e=i0(i,l)}return e}}function Cm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=K0(r,"flash")?0:1,l=K0(t,"flash")?0:1;e=i0(i,l)}return e}}function R6(){e5=this,this.vs_1=$1(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}v(R6).ws=function(n,r){for(var t=u6(n),a=V(),e=t.j();e.k();){var i=e.l(),l;if(i!==r&&v3(i,"gemini")){var u=d3().vs_1,s;n:{var f;if(N(u,R1)?f=u.m():f=!1,f){s=!0;break n}for(var _=u.j();_.k();){var h=_.l();if(K0(i,h)){s=!1;break n}}s=!0}l=s}else l=!1;l&&a.f(i)}for(var c=V(),d=a.j();d.k();){var w=d.l();(K0(w,"flash")||K0(w,"pro"))&&c.f(w)}var k=c,p=bm,m=new J3(p),b=jm(m),j=new J3(b),B=ym(j),y=new J3(B),C=E0(k,y);return nn(Y2(n4(r),C),4)},v(R6).xs=function(n){for(var r=u6(n),t=V(),a=r.j();a.k();){var e=a.l();v3(e,"gemini")&&K0(e,"image")&&t.f(e)}var i=t,l=Em,u=new Y3(l),s=Bm(u),f=new Y3(s),_=Cm(f),h=new Y3(_);return nn(E0(i,h),3)},v(R6).ys=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!K0(a,"api key");break;default:t=!1;break}return t},v(R6).zs=function(n){var r=en("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=mv(a.fa().n(1)),i=V0(a.fa().n(2)),l=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&l===5&&K0(n,"flash")?'{"thinkingBudget":0}':e===2&&l===5?'{"thinkingBudget":128}':null},v(R6).at=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&Tr("per[ _-]?day|free_tier|limit: 0",Lr()).e9(r))return null;var t=en('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:pv(e),l=v8((i??(n===429?10:4))*1e3),u=V2(l,C0(500)),s;return S3(u,new e1(4e4,0))<=0?s=u:s=null,s};var e5;function d3(){return e5==null&&new R6,e5}function i5(){l5=this,this.bt_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.ct_1=Tr("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",Lr()),this.dt_1=Tr("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",Lr()),this.et_1=Tr("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",Lr()),this.ft_1=Tr("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",Lr()),this.gt_1=Tr("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",Lr()),this.ht_1=Tr("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",Lr())}v(i5).it=function(n){var r=u1(j4(T2(n)?n:d1()));if(B1(r)===0)return!1;var t=v3(r,"can you",!0)||v3(r,"could you",!0);if(!t&&this.ct_1.e9(r))return!1;var a=Tr("^(can|could) you\\s+",Lr()).h9(r,""),e=this.ft_1.g9(a),i=e==null?null:e.fa(),l=i==null?null:i.n(1);return this.dt_1.e9(a)||l!=null&&!this.gt_1.e9(l)||this.et_1.e9(a)||this.ht_1.e9(a)};var l5;function Im(){return l5==null&&new i5,l5}var Nf;function he(){if(Nf)return U;Nf=!0,Df=new o7("COMMON",0,"Common \xB7 Pick a Brick","Common"),zf=new o7("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),Gf=new o7("RARE_RETIRED",2,"Rare / Retired","Rare")}var Df,zf,Gf;function qm(){return he(),[M0(),X0(),d2()]}function xm(){return he(),u5==null&&(u5=b4(qm())),u5}var u5;function o7(n,r,t,a){U1.call(this,n,r),this.as_1=t,this.bs_1=a}function T1(n,r,t,a,e,i,l,u,s,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=l,this.lh_1=u,this.mh_1=s,this.nh_1=f,this.oh_1=tn(Bt(Da(this.gh_1,16),new e1(255,0))),this.ph_1=tn(Bt(Da(this.gh_1,8),new e1(255,0))),this.qh_1=tn(Bt(this.gh_1,new e1(255,0)));var _=Z3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}v(T1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},v(T1).hashCode=function(){var n=this.eh_1;return n=g(n,31)+b2(this.fh_1)|0,n=g(n,31)+this.gh_1.hashCode()|0,n=g(n,31)+this.hh_1.hashCode()|0,n=g(n,31)+t2(this.ih_1)|0,n=g(n,31)+x2(this.jh_1)|0,n=g(n,31)+x2(this.kh_1)|0,n=g(n,31)+x2(this.lh_1)|0,n=g(n,31)+x2(this.mh_1)|0,n=g(n,31)+x2(this.nh_1)|0,n},v(T1).equals=function(n){return this===n?!0:!(!(n instanceof T1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!an(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!s1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var Wf;function $n(){if(Wf)return U;Wf=!0,Uf=new w3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),Xf=new w3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),$f=new w3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),Hf=new w3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),Kf=new w3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),Jf=new w3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),Yf=new w3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),Zf=new w3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),Qf=new w3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var Uf,Xf,$f,Hf,Kf,Jf,Yf,Zf,Qf;function Am(){return $n(),[aa(),Lm(),Fm(),h7(),Om(),Nm(),Dm(),zm(),w_()]}function T6(){return $n(),s5==null&&(s5=b4(Am())),s5}var s5;function w3(n,r,t,a){U1.call(this,n,r),this.lt_1=t,this.mt_1=a}var Vf;function H1(){if(Vf)return U;Vf=!0,no=new Y1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),ro=new Y1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),to=new Y1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),ao=new Y1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),eo=new Y1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),io=new Y1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),lo=new Y1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),uo=new Y1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),so=new Y1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),vo=new Y1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),fo=new Y1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),oo=new Y1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),_o=new Y1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),ho=new Y1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),co=new Y1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),wo=new Y1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),go=new Y1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),ko=new Y1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),po=new Y1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),mo=new Y1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),bo=new Y1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),jo=new Y1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),yo=new Y1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),Eo=new Y1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),Bo=new Y1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),Co=new Y1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),Io=new Y1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),qo=new Y1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),xo=new Y1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),Ao=new Y1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),Mo=new Y1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),Po=new Y1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),So=new Y1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),Ro=new Y1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),To=new Y1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),Lo=new Y1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),Fo=new Y1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),Oo=new Y1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),No=new Y1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),Do=new Y1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),zo=new Y1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),Go=new Y1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),Wo=new Y1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),Uo=new Y1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),Xo=new Y1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),$o=new Y1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),Ho=new Y1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),Ko=new Y1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),Jo=new Y1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),Yo=new Y1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),Zo=new Y1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var no,ro,to,ao,eo,io,lo,uo,so,vo,fo,oo,_o,ho,co,wo,go,ko,po,mo,bo,jo,yo,Eo,Bo,Co,Io,qo,xo,Ao,Mo,Po,So,Ro,To,Lo,Fo,Oo,No,Do,zo,Go,Wo,Uo,Xo,$o,Ho,Ko,Jo,Yo,Zo;function Mm(){return H1(),[c7(),ea(),F6(),Q3(),Hn(),d7(),ge(),g3(),ke(),w7(),O6(),pe(),g5(),g7(),k7(),V3(),k5(),p5(),p7(),me(),g_(),k_(),m7(),m5(),p_(),m_(),b5(),b7(),j5(),y5(),E5(),j7(),b_(),ia(),P4(),B5(),C5(),y7(),I5(),q5(),j_(),y_(),E_(),B_(),C_(),Gm(),E7(),B7(),I_(),q_(),x_()]}function Qo(){return H1(),v5==null&&(v5=b4(Mm())),v5}var v5;function Y1(n,r,t,a,e,i,l,u,s,f,_,h,c){U1.call(this,n,r),this.jj_1=t,this.kj_1=a,this.lj_1=e,this.mj_1=i,this.nj_1=l,this.oj_1=u,this.pj_1=s,this.qj_1=f,this.rj_1=_,this.sj_1=h,this.tj_1=c}var Vo;function ta(){if(Vo)return U;Vo=!0,n_=new de("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",c7()),r_=new de("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",ea()),t_=new de("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",F6()),a_=new de("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",ke())}var n_,r_,t_,a_;function Pm(){return ta(),[nr(),x5(),N6(),E2()]}function ce(){return ta(),f5==null&&(f5=b4(Pm())),f5}var f5;function de(n,r,t,a,e,i){U1.call(this,n,r),this.fs_1=t,this.gs_1=a,this.hs_1=e,this.is_1=i}var e_;function Wr(){if(e_)return U;e_=!0,i_=new L6("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),l_=new L6("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),u_=new L6("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),s_=new L6("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),v_=new L6("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),o5==null&&new f_}var i_,l_,u_,s_,v_;function f_(){o5=this,this.nt_1=$1([Cn(),sn(),A5(),A_(),be()])}var o5;function Sm(){return Wr(),o5}function Rm(){return Wr(),[Cn(),sn(),A5(),be(),A_()]}function o_(){return Wr(),_5==null&&(_5=b4(Rm())),_5}var _5;function L6(n,r,t,a,e){U1.call(this,n,r),this.zn_1=t,this.ao_1=a,this.bo_1=e}v(L6).co=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var __;function we(){if(__)return U;__=!0,h_=new _7("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),c_=new _7("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),d_=new _7("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var h_,c_,d_;function Tm(){return we(),[M5(),C7(),I7()]}function h5(){return we(),c5==null&&(c5=b4(Tm())),c5}var c5;function _7(n,r,t,a,e){U1.call(this,n,r),this.qt_1=t,this.rt_1=a,this.st_1=e}function Bn(){d5=this,this.wk_1=$1([new T1(1,"White",new e1(-723724,0),M0(),1,!0,!0,!0,!0,!0),new T1(11,"Black",new e1(-14996940,0),M0(),1,!0,!0,!0,!0,!0),new T1(86,"Light Bluish Gray",new e1(-6249047,0),M0(),1,!0,!0,!0,!1,!1),new T1(85,"Dark Bluish Gray",new e1(-9671064,0),M0(),1.05,!0,!0,!0,!1,!1),new T1(5,"Bright Red",new e1(-3597815,0),M0(),1,!0,!0,!1,!1,!0),new T1(3,"Bright Yellow",new e1(-864969,0),M0(),1,!0,!0,!1,!1,!0),new T1(7,"Bright Blue",new e1(-16755265,0),M0(),1,!0,!0,!1,!1,!0),new T1(6,"Bright Green",new e1(-14452671,0),M0(),1.05,!0,!0,!1,!0,!1),new T1(4,"Bright Orange",new e1(-95720,0),M0(),1.1,!0,!1,!1,!1,!0),new T1(2,"Tan",new e1(-1782370,0),M0(),1.05,!0,!1,!1,!0,!1),new T1(88,"Reddish Brown",new e1(-10999278,0),M0(),1.05,!0,!1,!1,!0,!1),new T1(34,"Lime",new e1(-4462325,0),M0(),1.1,!0,!1,!1,!0,!0),new T1(156,"Medium Azure",new e1(-13193537,0),M0(),1.15,!0,!1,!1,!1,!0),new T1(63,"Dark Blue",new e1(-16108445,0),M0(),1.15,!0,!1,!1,!1,!0),new T1(59,"Dark Red",new e1(-9302513,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(69,"Dark Tan",new e1(-6976909,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(80,"Dark Green",new e1(-15186382,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(110,"Bright Light Orange",new e1(-476355,0),M0(),1.15,!0,!1,!1,!0,!0),new T1(150,"Medium Nougat",new e1(-3379158,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(120,"Dark Brown",new e1(-13295360,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(42,"Medium Blue",new e1(-10841125,0),M0(),1.15,!0,!1,!1,!1,!0),new T1(71,"Magenta",new e1(-7194248,0),M0(),1.2,!0,!1,!1,!1,!0),new T1(104,"Bright Pink",new e1(-1790520,0),M0(),1.2,!0,!1,!1,!1,!0),new T1(89,"Dark Purple",new e1(-12634479,0),M0(),1.2,!0,!1,!1,!1,!0),new T1(39,"Dark Turquoise",new e1(-16740453,0),X0(),1.75,!0,!1,!1,!0,!0),new T1(220,"Coral",new e1(-38513,0),X0(),1.8,!0,!1,!1,!0,!0),new T1(153,"Dark Azure",new e1(-16282679,0),X0(),1.6,!0,!1,!1,!1,!0),new T1(105,"Bright Light Blue",new e1(-6306839,0),X0(),1.65,!0,!1,!1,!1,!0),new T1(103,"Bright Light Yellow",new e1(-4038,0),X0(),1.65,!0,!1,!1,!1,!0),new T1(48,"Sand Green",new e1(-6243156,0),X0(),1.85,!0,!1,!1,!0,!1),new T1(55,"Sand Blue",new e1(-10455903,0),X0(),1.85,!0,!1,!1,!0,!1),new T1(155,"Olive Green",new e1(-6579622,0),X0(),1.8,!0,!1,!1,!0,!1),new T1(154,"Lavender",new e1(-1976851,0),X0(),1.75,!0,!1,!1,!1,!0),new T1(157,"Medium Lavender",new e1(-5474118,0),X0(),1.75,!0,!1,!1,!1,!0),new T1(152,"Light Aqua",new e1(-5389376,0),X0(),1.8,!0,!1,!1,!0,!1),new T1(28,"Nougat",new e1(-3108504,0),X0(),1.85,!0,!1,!1,!0,!1),new T1(90,"Light Nougat",new e1(-600141,0),X0(),1.9,!0,!1,!1,!0,!1),new T1(36,"Bright Yellowish Green",new e1(-11821238,0),X0(),1.6,!0,!1,!1,!0,!1),new T1(115,"Pearl Gold",new e1(-5603538,0),X0(),1.95,!0,!1,!1,!0,!1),new T1(95,"Flat Silver",new e1(-7764088,0),X0(),1.7,!1,!1,!0,!1,!1),new T1(68,"Dark Orange",new e1(-5679872,0),X0(),1.75,!0,!1,!1,!0,!1),new T1(47,"Dark Pink",new e1(-3641184,0),X0(),1.75,!0,!1,!1,!1,!0),new T1(54,"Sand Purple",new e1(-8102268,0),d2(),9.5,!1,!1,!1,!1,!1),new T1(72,"Maersk Blue",new e1(-13266237,0),d2(),11.2,!1,!1,!1,!1,!1),new T1(25,"Salmon",new e1(-888738,0),d2(),8.4,!1,!1,!1,!1,!1),new T1(73,"Medium Violet",new e1(-7106076,0),d2(),7.8,!1,!1,!1,!1,!1),new T1(21,"Chrome Gold",new e1(-4479683,0),d2(),16.5,!1,!1,!1,!1,!1),new T1(99,"Very Light Bluish Gray",new e1(-1645600,0),d2(),6.2,!1,!1,!0,!1,!1)]),this.xk_1=$1([new T1(77,"Pearl Titanium",new e1(-12698567,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(65,"Metallic Gold",new e1(-2380748,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(49,"Very Light Gray",new e1(-1645606,0),d2(),4,!1,!1,!1,!1,!1),new T1(10,"Dark Gray",new e1(-9605540,0),d2(),3,!1,!1,!1,!1,!1),new T1(9,"Light Gray",new e1(-6577763,0),d2(),3,!1,!1,!1,!1,!1),new T1(236,"Vibrant Yellow",new e1(-1320960,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(158,"Yellowish Green",new e1(-2101595,0),X0(),1.7,!1,!1,!1,!1,!1),new T1(67,"Metallic Silver",new e1(-5920332,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(167,"Reddish Orange",new e1(-3519477,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(241,"Warm Tan",new e1(-3366029,0),X0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=Y2(this.wk_1,this.xk_1),t=m0(M1(r,10),16),a=mn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.yk_1=a;for(var u=this,s=K2().tt(this.yk_1.u1()),f=m0(M1(s,10),16),_=mn(f),h=s.j();h.k();){var c=h.l(),d=c.eh_1;_.r2(d,c)}u.zk_1=zv(this.yk_1,_),this.al_1=$2(this.zk_1,11),this.bl_1=$2(this.zk_1,85);for(var w=this,k=Ar(),p=$1([54,72,25,73,21,99]),m=p.j();m.k();){var b=m.l();k.f(E(c7(),b)),k.f(E(g3(),b)),k.f(E(ge(),b)),k.f(E(O6(),b)),k.f(E(pe(),b))}k.f(E(Q3(),21)),k.f(E(Hn(),21)),k.f(E(d7(),21)),k.f(E(ke(),21)),k.f(E(w7(),21)),k.f(E(g3(),220)),k.f(E(O6(),220)),k.f(E(g3(),154)),k.f(E(O6(),154)),k.f(E(g3(),152)),k.f(E(g3(),95)),k.f(E(pe(),95)),k.f(E(O6(),115)),k.f(E(g3(),90)),w.cl_1=k.y3()}v(Bn).ut=function(){for(var n=this,r=K2().tt(this.yk_1.u1()),t=m0(M1(r,10),16),a=mn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.zk_1=zv(this.yk_1,a)},v(Bn).vt=function(n){var r=this.yk_1;return(N(r,o0)?r:d1()).r1(n)},v(Bn).mn=function(n,r){if(n.equals(g7())||n.equals(V3()))return r===11;if(n.equals(k7()))return _r().yl_1.r(r);if(n.equals(B5()))return _r().zl_1.r(r);if(n.equals(g5()))return _r().xl_1.r(r);if(n.equals(P4()))return!0;var t=K2().wt(n);return t!=null?t.r(r):!this.cl_1.r(E(n,r))},v(Bn).xt=function(n){var r;switch(n.y1_1){case 0:for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(d2())||a.f(i)}r=a;break;case 1:for(var l=this.wk_1,u=V(),s=l.j();s.k();){var f=s.l();f.jh_1&&u.f(f)}r=u;break;case 2:for(var _=this.wk_1,h=V(),c=_.j();c.k();){var d=c.l();d.hh_1.equals(M0())&&h.f(d)}r=h;break;case 3:r=this.wk_1;break;case 4:for(var w=this.wk_1,k=V(),p=w.j();p.k();){var m=p.l();m.kh_1&&k.f(m)}r=k;break;case 5:for(var b=this.wk_1,j=V(),B=b.j();B.k();){var y=B.l();y.lh_1&&!y.hh_1.equals(d2())&&j.f(y)}r=j;break;case 6:for(var C=this.wk_1,I=V(),q=C.j();q.k();){var x=q.l();x.mh_1&&I.f(x)}r=I;break;case 7:for(var A=this.wk_1,M=V(),P=A.j();P.k();){var L=P.l();L.nh_1&&M.f(L)}r=M;break;case 8:for(var O=this.wk_1,R=V(),F=O.j();F.k();){var D=F.l();D.hh_1.equals(d2())||R.f(D)}r=R;break;default:Tn();break}return r},v(Bn).do=function(n,r){return n.rj_1?M0():!this.mn(n,r.eh_1)||r.hh_1.equals(d2())||r.hh_1.equals(X0())&&g(n.mj_1,n.nj_1)>=4?d2():r.hh_1},v(Bn).eo=function(n,r){if(n.rj_1)return n.sj_1;var t=r.hh_1.equals(d2())&&g(n.mj_1,n.nj_1)>=2?1.35:1;return s6(n.sj_1*r.ih_1*t,.04)},v(Bn).fo=function(n,r){if(n.rj_1)return n.tj_1;var t=r.hh_1.equals(d2())&&g(n.mj_1,n.nj_1)>=2?1.45:1;return s6(n.tj_1*r.ih_1*t,.02)},v(Bn).jp=function(n,r){for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(M0())&&Y().mn(r,i.eh_1)&&a.f(i)}var l=a,u;n:{var s=l.j();if(!s.k()){u=null;break n}var f=s.l();if(!s.k()){u=f;break n}var _=f,h=Y().wn(n,_);do{var c=s.l(),d=Y().wn(n,c);u2(h,d)>0&&(f=c,h=d)}while(s.k());u=f}var w=u;return w??this.al_1},v(Bn).wn=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},v(Bn).vn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,l=t-a.th_1,u=e*e+i*i+l*l;return Math.sqrt(u)};var d5;function Y(){return d5==null&&new Bn,d5}function Z3(n,r,t){var a=n/255,e=r/255,i=t/255,l;if(a>.04045){var u=(a+.055)/1.055;l=Math.pow(u,2.4)}else l=a/12.92;a=l;var s;if(e>.04045){var f=(e+.055)/1.055;s=Math.pow(f,2.4)}else s=e/12.92;e=s;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,d=(a*.2126729+e*.7151522+i*.072175)/1,w=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=w5(c),p=w5(d),m=w5(w),b=116*p-16,j=500*(k-p),B=200*(p-m);return new Float32Array([b,j,B])}function w5(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function M0(){return he(),Df}function X0(){return he(),zf}function d2(){return he(),Gf}function aa(){return $n(),Uf}function Lm(){return $n(),Xf}function Fm(){return $n(),$f}function h7(){return $n(),Hf}function Om(){return $n(),Kf}function Nm(){return $n(),Jf}function Dm(){return $n(),Yf}function zm(){return $n(),Zf}function w_(){return $n(),Qf}function c7(){return H1(),no}function ea(){return H1(),ro}function F6(){return H1(),to}function Q3(){return H1(),ao}function Hn(){return H1(),eo}function d7(){return H1(),io}function ge(){return H1(),lo}function g3(){return H1(),uo}function ke(){return H1(),so}function w7(){return H1(),vo}function O6(){return H1(),fo}function pe(){return H1(),oo}function g5(){return H1(),_o}function g7(){return H1(),ho}function k7(){return H1(),co}function V3(){return H1(),wo}function k5(){return H1(),go}function p5(){return H1(),ko}function p7(){return H1(),po}function me(){return H1(),mo}function g_(){return H1(),bo}function k_(){return H1(),jo}function m7(){return H1(),yo}function m5(){return H1(),Eo}function p_(){return H1(),Bo}function m_(){return H1(),Co}function b5(){return H1(),Io}function b7(){return H1(),qo}function j5(){return H1(),xo}function y5(){return H1(),Ao}function E5(){return H1(),Mo}function j7(){return H1(),Po}function b_(){return H1(),So}function ia(){return H1(),Ro}function P4(){return H1(),To}function B5(){return H1(),Lo}function C5(){return H1(),Fo}function y7(){return H1(),Oo}function I5(){return H1(),No}function q5(){return H1(),Do}function j_(){return H1(),zo}function y_(){return H1(),Go}function E_(){return H1(),Wo}function B_(){return H1(),Uo}function C_(){return H1(),Xo}function Gm(){return H1(),$o}function E7(){return H1(),Ho}function B7(){return H1(),Ko}function I_(){return H1(),Jo}function q_(){return H1(),Yo}function x_(){return H1(),Zo}function nr(){return ta(),n_}function x5(){return ta(),r_}function N6(){return ta(),t_}function E2(){return ta(),a_}function Cn(){return Wr(),i_}function sn(){return Wr(),l_}function A5(){return Wr(),u_}function be(){return Wr(),s_}function A_(){return Wr(),v_}function M5(){return we(),h_}function C7(){return we(),c_}function I7(){return we(),d_}function M_(){P5=this,this.yt_1=$1([new i4("16\xD716",16,16,"Mini"),new i4("24\xD724",24,24,"Compact"),new i4("32\xD732",32,32,"Standard"),new i4("48\xD748",48,48,"Art Wall"),new i4("32\xD748",32,48,"Portrait"),new i4("48\xD732",48,32,"Wide"),new i4("64\xD764",64,64,"Gallery"),new i4("96\xD796",96,96,"Grand"),new i4("128\xD7128",128,128,"Huge"),new i4("256\xD7256",256,256,"Wall"),new i4("512\xD7512",512,512,"Giant"),new i4("1024\xD71024",1024,1024,"Max")])}var P5;function P_(){return P5==null&&new M_,P5}function i4(n,r,t,a){P_(),this.zt_1=n,this.au_1=r,this.bu_1=t,this.cu_1=a}v(i4).toString=function(){return"SizePreset(label="+this.zt_1+", widthStuds="+this.au_1+", heightStuds="+this.bu_1+", tag="+this.cu_1+")"},v(i4).hashCode=function(){var n=b2(this.zt_1);return n=g(n,31)+this.au_1|0,n=g(n,31)+this.bu_1|0,n=g(n,31)+b2(this.cu_1)|0,n},v(i4).equals=function(n){return this===n?!0:!(!(n instanceof i4)||this.zt_1!==n.zt_1||this.au_1!==n.au_1||this.bu_1!==n.bu_1||this.cu_1!==n.cu_1)};function $4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?nr():a,e=e===o?Cn():e,i=i===o?aa():i,l=l===o?zn():l,u=u===o?ee():u,s=s===o?8:s,f=f===o?!0:f,_=_===o?C7():_,h=h===o?!0:h,c=c===o?0:c,d=d===o?1.08:d,w=w===o?1.12:w,k=k===o?xn().du_1:k,this.uj_1=n,this.vj_1=r,this.wj_1=t,this.xj_1=a,this.yj_1=e,this.zj_1=i,this.ak_1=l,this.bk_1=u,this.ck_1=s,this.dk_1=f,this.ek_1=_,this.fk_1=h,this.gk_1=c,this.hk_1=d,this.ik_1=w,this.jk_1=k}v($4).ju=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return new $4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k)},v($4).km=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p){return n=n===o?this.uj_1:n,r=r===o?this.vj_1:r,t=t===o?this.wj_1:t,a=a===o?this.xj_1:a,e=e===o?this.yj_1:e,i=i===o?this.zj_1:i,l=l===o?this.ak_1:l,u=u===o?this.bk_1:u,s=s===o?this.ck_1:s,f=f===o?this.dk_1:f,_=_===o?this.ek_1:_,h=h===o?this.fk_1:h,c=c===o?this.gk_1:c,d=d===o?this.hk_1:d,w=w===o?this.ik_1:w,k=k===o?this.jk_1:k,p===o?this.ju(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k):p.ju.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k)},v($4).toString=function(){return"MosaicConfig(widthStuds="+this.uj_1+", heightStuds="+this.vj_1+", lockAspectRatio="+this.wj_1+", buildStyle="+this.xj_1.toString()+", backingSystem="+this.yj_1.toString()+", palettePreset="+this.zj_1.toString()+", disabledColorIds="+u1(this.ak_1)+", forcedColorSwaps="+u1(this.bk_1)+", colorTolerance="+this.ck_1+", ditheringEnabled="+this.dk_1+", rarityPreference="+this.ek_1.toString()+", enforceLegalConnections="+this.fk_1+", brightness="+this.gk_1+", contrast="+this.hk_1+", saturation="+this.ik_1+", extras="+this.jk_1.toString()+")"},v($4).hashCode=function(){var n=this.uj_1;return n=g(n,31)+this.vj_1|0,n=g(n,31)+x2(this.wj_1)|0,n=g(n,31)+this.xj_1.hashCode()|0,n=g(n,31)+this.yj_1.hashCode()|0,n=g(n,31)+this.zj_1.hashCode()|0,n=g(n,31)+I1(this.ak_1)|0,n=g(n,31)+I1(this.bk_1)|0,n=g(n,31)+t2(this.ck_1)|0,n=g(n,31)+x2(this.dk_1)|0,n=g(n,31)+this.ek_1.hashCode()|0,n=g(n,31)+x2(this.fk_1)|0,n=g(n,31)+t2(this.gk_1)|0,n=g(n,31)+t2(this.hk_1)|0,n=g(n,31)+t2(this.ik_1)|0,n=g(n,31)+this.jk_1.hashCode()|0,n},v($4).equals=function(n){return this===n?!0:!(!(n instanceof $4)||this.uj_1!==n.uj_1||this.vj_1!==n.vj_1||this.wj_1!==n.wj_1||!this.xj_1.equals(n.xj_1)||!this.yj_1.equals(n.yj_1)||!this.zj_1.equals(n.zj_1)||!s1(this.ak_1,n.ak_1)||!s1(this.bk_1,n.bk_1)||!s1(this.ck_1,n.ck_1)||this.dk_1!==n.dk_1||!this.ek_1.equals(n.ek_1)||this.fk_1!==n.fk_1||!s1(this.gk_1,n.gk_1)||!s1(this.hk_1,n.hk_1)||!s1(this.ik_1,n.ik_1)||!this.jk_1.equals(n.jk_1))};function H4(n,r,t,a,e,i,l,u,s,f,_,h,c,d){this.ho_1=n,this.io_1=r,this.jo_1=t,this.ko_1=a,this.lo_1=e,this.mo_1=i,this.no_1=l,this.oo_1=u,this.po_1=s,this.qo_1=f,this.ro_1=_,this.so_1=h,this.to_1=c,this.uo_1=d}v(H4).toString=function(){return"PlacedPiece(id="+this.ho_1+", part="+this.io_1.toString()+", color="+this.jo_1.toString()+", x="+this.ko_1+", y="+this.lo_1+", width="+this.mo_1+", height="+this.no_1+", layer="+this.oo_1+", moduleCol="+this.po_1+", moduleRow="+this.qo_1+", rarityTier="+this.ro_1.toString()+", isColorLegal="+this.so_1+", pabUnitPrice="+this.to_1+", blUnitPrice="+this.uo_1+")"},v(H4).hashCode=function(){var n=this.ho_1;return n=g(n,31)+this.io_1.hashCode()|0,n=g(n,31)+this.jo_1.hashCode()|0,n=g(n,31)+this.ko_1|0,n=g(n,31)+this.lo_1|0,n=g(n,31)+this.mo_1|0,n=g(n,31)+this.no_1|0,n=g(n,31)+this.oo_1|0,n=g(n,31)+this.po_1|0,n=g(n,31)+this.qo_1|0,n=g(n,31)+this.ro_1.hashCode()|0,n=g(n,31)+x2(this.so_1)|0,n=g(n,31)+t2(this.to_1)|0,n=g(n,31)+t2(this.uo_1)|0,n},v(H4).equals=function(n){return this===n?!0:!(!(n instanceof H4)||this.ho_1!==n.ho_1||!this.io_1.equals(n.io_1)||!this.jo_1.equals(n.jo_1)||this.ko_1!==n.ko_1||this.lo_1!==n.lo_1||this.mo_1!==n.mo_1||this.no_1!==n.no_1||this.oo_1!==n.oo_1||this.po_1!==n.po_1||this.qo_1!==n.qo_1||!this.ro_1.equals(n.ro_1)||this.so_1!==n.so_1||!s1(this.to_1,n.to_1)||!s1(this.uo_1,n.uo_1))};function Kn(n,r,t,a){a=a===o?V3():a,this.ku_1=n,this.lu_1=r,this.mu_1=t,this.nu_1=a}v(Kn).toString=function(){return"TechnicPinConnection(xStud="+this.ku_1+", yStud="+this.lu_1+", isHorizontalSeam="+this.mu_1+", part="+this.nu_1.toString()+")"},v(Kn).hashCode=function(){var n=t2(this.ku_1);return n=g(n,31)+t2(this.lu_1)|0,n=g(n,31)+x2(this.mu_1)|0,n=g(n,31)+this.nu_1.hashCode()|0,n},v(Kn).equals=function(n){return this===n?!0:!(!(n instanceof Kn)||!s1(this.ku_1,n.ku_1)||!s1(this.lu_1,n.lu_1)||this.mu_1!==n.mu_1||!this.nu_1.equals(n.nu_1))};var S_;function S5(){if(S_)return U;S_=!0,R_=new q7("PASS",0),T_=new q7("WARNING",1),L_=new q7("ERROR",2)}var R_,T_,L_;function q7(n,r){U1.call(this,n,r)}var F_;function la(){if(F_)return U;F_=!0,O_=new D6("FOUNDATION",0,"Foundation & Support"),N_=new D6("TECHNIC_JOINTS",1,"Technic Pin Joints"),D_=new D6("SEAM_STAGGER",2,"Seam Interlocking"),z_=new D6("COLLISION_TOLERANCE",3,"Geometry & Stress"),G_=new D6("COLOR_LEGALITY",4,"Official Mold & Color"),W_=new D6("RARITY_COST",5,"Rarity & Cost Impact")}var O_,N_,D_,z_,G_,W_;function D6(n,r,t){U1.call(this,n,r),this.qu_1=t}function S4(n,r,t,a,e,i,l,u,s,f,_){i=i===o?0:i,l=l===o?!1:l,u=u===o?null:u,s=s===o?null:s,f=f===o?null:f,_=_===o?0:_,this.mp_1=n,this.np_1=r,this.op_1=t,this.pp_1=a,this.qp_1=e,this.rp_1=i,this.sp_1=l,this.tp_1=u,this.up_1=s,this.vp_1=f,this.wp_1=_}v(S4).toString=function(){return"ValidationIssue(id="+this.mp_1+", severity="+this.np_1.toString()+", category="+this.op_1.toString()+", title="+this.pp_1+", detail="+this.qp_1+", affectedCount="+this.rp_1+", canAutoFix="+this.sp_1+", suggestedFixLabel="+this.tp_1+", sourceColorId="+this.up_1+", suggestedColorId="+this.vp_1+", estimatedSavingsUsd="+this.wp_1+")"},v(S4).hashCode=function(){var n=b2(this.mp_1);return n=g(n,31)+this.np_1.hashCode()|0,n=g(n,31)+this.op_1.hashCode()|0,n=g(n,31)+b2(this.pp_1)|0,n=g(n,31)+b2(this.qp_1)|0,n=g(n,31)+this.rp_1|0,n=g(n,31)+x2(this.sp_1)|0,n=g(n,31)+(this.tp_1==null?0:b2(this.tp_1))|0,n=g(n,31)+(this.up_1==null?0:this.up_1)|0,n=g(n,31)+(this.vp_1==null?0:this.vp_1)|0,n=g(n,31)+t2(this.wp_1)|0,n},v(S4).equals=function(n){return this===n?!0:!(!(n instanceof S4)||this.mp_1!==n.mp_1||!this.np_1.equals(n.np_1)||!this.op_1.equals(n.op_1)||this.pp_1!==n.pp_1||this.qp_1!==n.qp_1||this.rp_1!==n.rp_1||this.sp_1!==n.sp_1||this.tp_1!=n.tp_1||this.up_1!=n.up_1||this.vp_1!=n.vp_1||!s1(this.wp_1,n.wp_1))};function ua(n,r,t,a,e,i,l,u,s){this.js_1=n,this.ks_1=r,this.ls_1=t,this.ms_1=a,this.ns_1=e,this.os_1=i,this.ps_1=l,this.qs_1=u,this.rs_1=s}v(ua).toString=function(){return"ValidationReport(isFullyLegal="+this.js_1+", scorePercent="+this.ks_1+", checks="+u1(this.ls_1)+", rarePieceCount="+this.ms_1+", illegalPieceCount="+this.ns_1+", weakSeamCount="+this.os_1+", technicPinCount="+this.ps_1+", moduleCols="+this.qs_1+", moduleRows="+this.rs_1+")"},v(ua).hashCode=function(){var n=x2(this.js_1);return n=g(n,31)+this.ks_1|0,n=g(n,31)+I1(this.ls_1)|0,n=g(n,31)+this.ms_1|0,n=g(n,31)+this.ns_1|0,n=g(n,31)+this.os_1|0,n=g(n,31)+this.ps_1|0,n=g(n,31)+this.qs_1|0,n=g(n,31)+this.rs_1|0,n},v(ua).equals=function(n){return this===n?!0:!(!(n instanceof ua)||this.js_1!==n.js_1||this.ks_1!==n.ks_1||!s1(this.ls_1,n.ls_1)||this.ms_1!==n.ms_1||this.ns_1!==n.ns_1||this.os_1!==n.os_1||this.ps_1!==n.ps_1||this.qs_1!==n.qs_1||this.rs_1!==n.rs_1)};function In(n,r,t,a,e,i,l,u,s,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=l,this.wg_1=u,this.xg_1=s,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}v(In).vr=function(){return this.pg_1.jj_1+"_"+this.qg_1.eh_1},v(In).ru=function(n,r,t,a,e,i,l,u,s,f,_,h,c){return new In(n,r,t,a,e,i,l,u,s,f,_,h,c)},v(In).su=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,l=l===o?this.vg_1:l,u=u===o?this.wg_1:u,s=s===o?this.xg_1:s,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,d===o?this.ru(n,r,t,a,e,i,l,u,s,f,_,h,c):d.ru.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c)},v(In).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+Q2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},v(In).hashCode=function(){var n=this.pg_1.hashCode();return n=g(n,31)+this.qg_1.hashCode()|0,n=g(n,31)+this.rg_1|0,n=g(n,31)+this.sg_1.hashCode()|0,n=g(n,31)+x2(this.tg_1)|0,n=g(n,31)+t2(this.ug_1)|0,n=g(n,31)+t2(this.vg_1)|0,n=g(n,31)+t2(this.wg_1)|0,n=g(n,31)+t2(this.xg_1)|0,n=g(n,31)+this.yg_1|0,n=g(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=g(n,31)+t2(this.ah_1)|0,n=g(n,31)+this.bh_1|0,n},v(In).equals=function(n){return this===n?!0:!(!(n instanceof In)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!s1(this.ug_1,n.ug_1)||!s1(this.vg_1,n.vg_1)||!s1(this.wg_1,n.wg_1)||!s1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!s1(this.zg_1,n.zg_1)||!s1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function rr(n,r,t,a){this.tu_1=n,this.uu_1=r,this.vu_1=t,this.wu_1=a}v(rr).toString=function(){return"StepFocusRegion(startX="+this.tu_1+", startY="+this.uu_1+", width="+this.vu_1+", height="+this.wu_1+")"},v(rr).hashCode=function(){var n=this.tu_1;return n=g(n,31)+this.uu_1|0,n=g(n,31)+this.vu_1|0,n=g(n,31)+this.wu_1|0,n},v(rr).equals=function(n){return this===n?!0:!(!(n instanceof rr)||this.tu_1!==n.tu_1||this.uu_1!==n.uu_1||this.vu_1!==n.vu_1||this.wu_1!==n.wu_1)};function Wm(n){return function(r){return r.q1()<n.yu_1}}function Um(n){return n.p1()}function sa(n,r){E6.call(this),this.xu_1=n,this.yu_1=r}v(sa).o=function(){return this.yu_1},v(sa).zu=function(n){var r=this.xu_1.t1(n);return(r??2147483647)<this.yu_1},v(sa).r=function(n){return n!=null&&typeof n=="number"?this.zu(n!=null&&typeof n=="number"?n:d1()):!1},v(sa).j=function(){var n=Bu(this.xu_1.w1()),r=Gd(n,Wm(this));return Iu(r,Um).j()};function qn(n,r,t,a,e,i,l,u,s,f){this.zp_1=n,this.aq_1=r,this.bq_1=t,this.cq_1=a,this.dq_1=e,this.eq_1=i,this.fq_1=l,this.gq_1=u,this.hq_1=s,this.iq_1=f}v(qn).av=function(n,r,t,a,e,i,l,u,s,f){return new qn(n,r,t,a,e,i,l,u,s,f)},v(qn).jq=function(n,r,t,a,e,i,l,u,s,f,_){return n=n===o?this.zp_1:n,r=r===o?this.aq_1:r,t=t===o?this.bq_1:t,a=a===o?this.cq_1:a,e=e===o?this.dq_1:e,i=i===o?this.eq_1:i,l=l===o?this.fq_1:l,u=u===o?this.gq_1:u,s=s===o?this.hq_1:s,f=f===o?this.iq_1:f,_===o?this.av(n,r,t,a,e,i,l,u,s,f):_.av.call(this,n,r,t,a,e,i,l,u,s,f)},v(qn).toString=function(){return"BuildStep(stepNumber="+this.zp_1+", title="+this.aq_1+", subtitle="+this.bq_1+", panelTag="+this.cq_1+", isStructuralStep="+this.dq_1+", newPieces="+u1(this.eq_1)+", newPins="+u1(this.fq_1)+", stepParts="+u1(this.gq_1)+", previousPieceIds="+u1(this.hq_1)+", focusRegion="+this.iq_1.toString()+")"},v(qn).hashCode=function(){var n=this.zp_1;return n=g(n,31)+b2(this.aq_1)|0,n=g(n,31)+b2(this.bq_1)|0,n=g(n,31)+b2(this.cq_1)|0,n=g(n,31)+x2(this.dq_1)|0,n=g(n,31)+I1(this.eq_1)|0,n=g(n,31)+I1(this.fq_1)|0,n=g(n,31)+I1(this.gq_1)|0,n=g(n,31)+I1(this.hq_1)|0,n=g(n,31)+this.iq_1.hashCode()|0,n},v(qn).equals=function(n){return this===n?!0:!(!(n instanceof qn)||this.zp_1!==n.zp_1||this.aq_1!==n.aq_1||this.bq_1!==n.bq_1||this.cq_1!==n.cq_1||this.dq_1!==n.dq_1||!s1(this.eq_1,n.eq_1)||!s1(this.fq_1,n.fq_1)||!s1(this.gq_1,n.gq_1)||!s1(this.hq_1,n.hq_1)||!this.iq_1.equals(n.iq_1))};function va(n,r,t,a,e,i,l,u,s,f,_,h){this.kk_1=n,this.lk_1=r,this.mk_1=t,this.nk_1=a,this.ok_1=e,this.pk_1=i,this.qk_1=l,this.rk_1=u,this.sk_1=s,this.tk_1=f,this.uk_1=_,this.vk_1=h}v(va).toString=function(){return"PricingSummary(pabTotalUsd="+this.kk_1+", blTotalUsd="+this.lk_1+", surfaceElementsPabUsd="+this.mk_1+", structuralBackingPabUsd="+this.nk_1+", rarePremiumPabUsd="+this.ok_1+", multiPlateSavingsUsd="+this.pk_1+", costPerStudPabUsd="+this.qk_1+", totalPieces="+this.rk_1+", uniqueLots="+this.sk_1+", commonPercent="+this.tk_1+", uncommonPercent="+this.uk_1+", rarePercent="+this.vk_1+")"},v(va).hashCode=function(){var n=t2(this.kk_1);return n=g(n,31)+t2(this.lk_1)|0,n=g(n,31)+t2(this.mk_1)|0,n=g(n,31)+t2(this.nk_1)|0,n=g(n,31)+t2(this.ok_1)|0,n=g(n,31)+t2(this.pk_1)|0,n=g(n,31)+t2(this.qk_1)|0,n=g(n,31)+this.rk_1|0,n=g(n,31)+this.sk_1|0,n=g(n,31)+this.tk_1|0,n=g(n,31)+this.uk_1|0,n=g(n,31)+this.vk_1|0,n},v(va).equals=function(n){return this===n?!0:!(!(n instanceof va)||!s1(this.kk_1,n.kk_1)||!s1(this.lk_1,n.lk_1)||!s1(this.mk_1,n.mk_1)||!s1(this.nk_1,n.nk_1)||!s1(this.ok_1,n.ok_1)||!s1(this.pk_1,n.pk_1)||!s1(this.qk_1,n.qk_1)||this.rk_1!==n.rk_1||this.sk_1!==n.sk_1||this.tk_1!==n.tk_1||this.uk_1!==n.uk_1||this.vk_1!==n.vk_1)};function tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m){c=c===o?null:c,d=d===o?null:d,w=w===o?null:w,k=k===o?null:k,p=p===o?0:p,m=m===o?h0():m,this.li_1=n,this.mi_1=r,this.ni_1=t,this.oi_1=a,this.pi_1=e,this.qi_1=i,this.ri_1=l,this.si_1=u,this.ti_1=s,this.ui_1=f,this.vi_1=_,this.wi_1=h,this.xi_1=c,this.yi_1=d,this.zi_1=w,this.aj_1=k,this.bj_1=p,this.cj_1=m}v(tr).bv=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m){return new tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m)},v(tr).cv=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m,b){return n=n===o?this.li_1:n,r=r===o?this.mi_1:r,t=t===o?this.ni_1:t,a=a===o?this.oi_1:a,e=e===o?this.pi_1:e,i=i===o?this.qi_1:i,l=l===o?this.ri_1:l,u=u===o?this.si_1:u,s=s===o?this.ti_1:s,f=f===o?this.ui_1:f,_=_===o?this.vi_1:_,h=h===o?this.wi_1:h,c=c===o?this.xi_1:c,d=d===o?this.yi_1:d,w=w===o?this.zi_1:w,k=k===o?this.aj_1:k,p=p===o?this.bj_1:p,m=m===o?this.cj_1:m,b===o?this.bv(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m):b.bv.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m)},v(tr).toString=function(){return"MosaicResult(config="+this.li_1.toString()+", widthStuds="+this.mi_1+", heightStuds="+this.ni_1+", studColorIds="+u1(this.oi_1)+", pieces="+u1(this.pi_1)+", backingPieces="+u1(this.qi_1)+", technicPins="+u1(this.ri_1)+", validationReport="+this.si_1.toString()+", buildSteps="+u1(this.ti_1)+", bomLines="+u1(this.ui_1)+", pricing="+this.vi_1.toString()+", colorNumberMap="+u1(this.wi_1)+", setReport="+Q2(this.xi_1)+", emptyStuds="+u1(this.yi_1)+", plateColorId="+this.zi_1+", plateStuds="+u1(this.aj_1)+", plateSkipped="+this.bj_1+", framePieces="+u1(this.cj_1)+")"},v(tr).hashCode=function(){var n=this.li_1.hashCode();return n=g(n,31)+this.mi_1|0,n=g(n,31)+this.ni_1|0,n=g(n,31)+I1(this.oi_1)|0,n=g(n,31)+I1(this.pi_1)|0,n=g(n,31)+I1(this.qi_1)|0,n=g(n,31)+I1(this.ri_1)|0,n=g(n,31)+this.si_1.hashCode()|0,n=g(n,31)+I1(this.ti_1)|0,n=g(n,31)+I1(this.ui_1)|0,n=g(n,31)+this.vi_1.hashCode()|0,n=g(n,31)+I1(this.wi_1)|0,n=g(n,31)+(this.xi_1==null?0:I1(this.xi_1))|0,n=g(n,31)+(this.yi_1==null?0:I1(this.yi_1))|0,n=g(n,31)+(this.zi_1==null?0:this.zi_1)|0,n=g(n,31)+(this.aj_1==null?0:I1(this.aj_1))|0,n=g(n,31)+this.bj_1|0,n=g(n,31)+I1(this.cj_1)|0,n},v(tr).equals=function(n){return this===n?!0:!(!(n instanceof tr)||!this.li_1.equals(n.li_1)||this.mi_1!==n.mi_1||this.ni_1!==n.ni_1||!s1(this.oi_1,n.oi_1)||!s1(this.pi_1,n.pi_1)||!s1(this.qi_1,n.qi_1)||!s1(this.ri_1,n.ri_1)||!this.si_1.equals(n.si_1)||!s1(this.ti_1,n.ti_1)||!s1(this.ui_1,n.ui_1)||!this.vi_1.equals(n.vi_1)||!s1(this.wi_1,n.wi_1)||!s1(this.xi_1,n.xi_1)||!s1(this.yi_1,n.yi_1)||this.zi_1!=n.zi_1||!s1(this.aj_1,n.aj_1)||this.bj_1!==n.bj_1||!s1(this.cj_1,n.cj_1))};var U_;function je(){if(U_)return U;U_=!0,X_=new x7("NEW",0,"N","New","New"),$_=new x7("USED",1,"U","Used","Used"),H_=new x7("MIXED",2,"X","Mixed (new or used)","Any")}var X_,$_,H_;function Xm(){return je(),[fa(),Z_(),Q_()]}function K_(){return je(),R5==null&&(R5=b4(Xm())),R5}var R5;function x7(n,r,t,a,e){U1.call(this,n,r),this.wh_1=t,this.xh_1=a,this.yh_1=e}function ar(){return S5(),R_}function ye(){return S5(),T_}function A7(){return S5(),L_}function $m(){return la(),O_}function T5(){return la(),N_}function J_(){return la(),D_}function Hm(){return la(),z_}function Km(){return la(),G_}function Y_(){return la(),W_}function fa(){return je(),X_}function Z_(){return je(),$_}function Q_(){return je(),H_}function V_(n,r,t){this.dv_1=n,this.ev_1=r,this.fv_1=t}function nh(n,r,t,a){this.gv_1=n,this.hv_1=r,this.iv_1=t,this.jv_1=a}function Jm(n,r,t){var a=t.dv_1.rh_1-r.dv_1.rh_1;if(Math.abs(a)>=4)return""+(a>0?t.ev_1:r.ev_1)+" is lighter.";var e=t.dv_1.sh_1-r.dv_1.sh_1,i=t.dv_1.th_1-r.dv_1.th_1,l,u=Math.abs(e);return u>=Math.abs(i)?l=""+(e>0?t.ev_1:r.ev_1)+" is redder.":l=""+(i>0?t.ev_1:r.ev_1)+" is yellower.",l}function z6(n){this.kv_1=n}v(z6).ha=function(n,r){return this.kv_1(n,r)},v(z6).compare=function(n,r){return this.ha(n,r)},v(z6).h2=function(){return this.kv_1},v(z6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(z6).hashCode=function(){return I1(this.h2())};function Ym(n,r){var t=n.ev_1,a=r.ev_1;return i0(t,a)}function Zm(n){return n.iv_1}function Qm(n){return n.gv_1.ev_1}function Vm(n){return n.hv_1.ev_1}function rh(n,r,t){var a=Math.atan2(t,r)/n;return a<0?a+360:a}function M7(){this.lv_1=130}v(M7).mv=function(n){for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l();e.pg_1.rj_1||t.f(e)}for(var i=x0(),l=t.j();l.k();){var u=l.l(),s=u.qg_1.eh_1,f=i.t1(s),_;if(f==null){var h=V();i.r2(s,h),_=h}else _=f;var c=_;c.f(u)}for(var d=i.v1(),w=j1(M1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.n(0).qg_1,b=p.j();if(!b.k())throw e2();for(var j=b.l().yg_1;b.k();){var B=b.l().yg_1;u2(j,B)>0&&(j=B)}for(var y=j,C=0,I=p.j();I.k();){var q=I.l(),x=C;C=x+q.rg_1|0}var A=C,M=new V_(m,y,A);w.f(M)}var P=Ym,L=new z6(P),O=E0(w,L),R=V(),F=0,D=O.o()-1|0;if(F<=D)do{var G=F;F=F+1|0;var z=G+1|0,$=O.o();if(z<$)do{var X=z;z=z+1|0;var W=this.nv(O.n(G).dv_1,O.n(X).dv_1);W<=130&&R.f(new nh(O.n(G),O.n(X),W,Jm(this,O.n(G),O.n(X))))}while(z<$)}while(F<=D);var K=Zm,H=Qm;return E0(R,Gn([K,H,Vm]))},v(M7).nv=function(n,r){var t=.017453292519943295,a=n.rh_1,e=n.th_1,i=r.rh_1,l=r.th_1,u=n.sh_1,s=a8(u,e),f=r.sh_1,_=(s+a8(f,l))/2,h=Math.pow(_,7),c=h/(Math.pow(_,7)+6103515625),d=1+.5*(1-Math.sqrt(c)),w=n.sh_1*d,k=r.sh_1*d,p=a8(w,e),m=a8(k,l),b=rh(t,w,e),j=rh(t,k,l),B=j-b;B>180?B=B-360:B<-180&&(B=B+360);var y=(b+j)/2,C=b-j;Math.abs(C)>180&&(y=y+(y<180?180:-180));var I=(a+i)/2,q=(p+m)/2,x=(y-30)*t,A=1-.17*Math.cos(x),M=2*y*t,P=A+.24*Math.cos(M),L=(3*y+6)*t,O=P+.32*Math.cos(L),R=(4*y-63)*t,F=O-.2*Math.cos(R),D=(I-50)*(I-50),G=i-a,z=.015*D,$=20+D,X=G/(1+z/Math.sqrt($)),W=(m-p)/(1+.045*q),K=p*m,H=2*Math.sqrt(K),Q=B/2*t,J=H*Math.sin(Q)/(1+.015*q*F),Z=(y-275)/25,r1=-2,n1=Math.pow(q,7),t1=n1/(Math.pow(q,7)+6103515625),T=r1*Math.sqrt(t1),a1=-(Z*Z),i1=60*Math.exp(a1)*t,l1=T*Math.sin(i1),h1=X*X+W*W+J*J+l1*W*J,v1=Math.sqrt(h1)*10+.5,p1=Math.floor(v1);return X1(p1)};var L5;function OI(){return L5}function F5(n,r){if((n.pv_1+r|0)<=n.ov_1.length)return U;for(var t=g(n.ov_1.length,2);t<(n.pv_1+r|0);)t=g(t,2);n.ov_1=Di(n.ov_1,t)}function H2(n){n=n===o?4096:n,this.ov_1=new Int8Array(m0(n,16)),this.pv_1=0}v(H2).qv=function(n){F5(this,1);var r=this.ov_1,t=this.pv_1;this.pv_1=t+1|0,r[t]=w4(n)},v(H2).rv=function(n){this.qv(n),this.qv(n>>>8|0)},v(H2).sv=function(n){this.rv(n),this.rv(n>>>16|0)},v(H2).tv=function(n){this.qv(n>>>24|0),this.qv(n>>>16|0),this.qv(n>>>8|0),this.qv(n)},v(H2).uv=function(n,r,t){F5(this,t-r|0);var a=this.ov_1,e=this.pv_1,i=n;j2(i,a,e,r,t),this.pv_1=this.pv_1+(t-r|0)|0},v(H2).vv=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.uv(n,r,t),e=U):e=a.uv.call(this,n,r,t),e},v(H2).wv=function(n){F5(this,n.length);for(var r=0,t=n.length;r<t;){var a=x1(n,r);r=r+1|0;var e=this.ov_1,i=this.pv_1;this.pv_1=i+1|0;var l=D2(a);e[i]=w4(l)}},v(H2).xv=function(){return Di(this.ov_1,this.pv_1)};function Ee(){O5=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var l=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.yv_1=t}v(Ee).zv=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.yv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},v(Ee).aw=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.zv(n,r,t):a.zv.call(this,n,r,t)},v(Ee).bw=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,l=Math.min(e,i);a<l;){var u=r,s=a;a=s+1|0,r=u+(n[s]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var O5;function N5(){return O5==null&&new Ee,O5}function oa(n){this.cw_1=n,this.dw_1=0,this.ew_1=0}v(oa).fw=function(n,r){for(this.dw_1=this.dw_1|n<<this.ew_1,this.ew_1=this.ew_1+r|0;this.ew_1>=8;)this.cw_1.qv(this.dw_1),this.dw_1=this.dw_1>>>8|0,this.ew_1=this.ew_1-8|0},v(oa).gw=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.fw(t,r)},v(oa).hw=function(n){var r;return n<144?(this.gw(48+n|0,8),r=U):n<256?(this.gw((400+n|0)-144|0,9),r=U):n<280?(this.gw(n-256|0,7),r=U):(this.gw((192+n|0)-280|0,8),r=U),r},v(oa).iw=function(){this.ew_1>0&&(this.cw_1.qv(this.dw_1),this.dw_1=0,this.ew_1=0)};function nb(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.lw_1[e]<=r?t=e:a=e-1|0}return t}function th(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function ah(n,r,t,a){if((a+2|0)>=n.length)return U;var e=th(n,a);r[a&32767]=t[e],t[e]=a}function P7(){D5=this;var n=this;n.jw_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.kw_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.lw_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.mw_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),l=G6().jw_1.length-1|0;if(0<=l)do{var u=l;l=l+-1|0;var s;if(u===28)s=258;else{var f=(G6().jw_1[u]+(1<<G6().kw_1[u])|0)-1|0;s=Math.min(258,f)}var _=s,h=G6().jw_1[u];if(h<=_)do{var c=h;h=h+1|0,i[c]=u}while(c!==_)}while(0<=l);i[258]=28,e.nw_1=i}v(P7).ow=function(n){var r=new H2((n.length/3|0)+64|0),t=new oa(r);t.fw(1,1),t.fw(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,l=new Int32Array(32768),u=0;u<n.length;){var s=0,f=0;if((u+2|0)<n.length){var _=i[th(n,u)],h=24,c=n.length-u|0,d=Math.min(258,c);n:for(;;){var w;if(_>=0&&(u-_|0)<=32768){var k=h;h=k-1|0,w=k>0}else w=!1;if(!w)break n;if(s===0||n[_+s|0]===n[u+s|0]){for(var p=0;p<d&&n[_+p|0]===n[u+p|0];)p=p+1|0;if(p>s&&(s=p,f=u-_|0,p===d))break n}var m=l[_&32767];if(m>=_)break n;_=m}}if(s>=3){var b=this.nw_1[s];t.hw(257+b|0),this.kw_1[b]>0&&t.fw(s-this.jw_1[b]|0,this.kw_1[b]);var j=nb(this,f);t.gw(j,5),this.mw_1[j]>0&&t.fw(f-this.lw_1[j]|0,this.mw_1[j]);for(var B=s>64?8:1,y=0;y<s;)ah(n,l,i,u+y|0),y=y+B|0;u=u+s|0}else t.hw(n[u]&255),ah(n,l,i,u),u=u+1|0}return t.hw(256),t.iw(),r.xv()},v(P7).pw=function(n){var r=new H2((n.length/3|0)+64|0);return r.qv(120),r.qv(1),r.vv(this.ow(n)),r.tv(N5().bw(n)),r.xv()};var D5;function G6(){return D5==null&&new P7,D5}function S7(){}v(S7).qw=function(n){var r,t,a,e;if(B1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var l=0;l<B1(n);){var u=U2(n,l);l=l+1|0;var s,f,_,h;if(vk(u)?h=D2(u)<128:h=!1,h?_=!0:_=u===46,_?f=!0:f=u===95,f?s=!0:s=u===45,!s){i=!1;break n}}i=!0}r=i}else r=!1;return r},v(S7).rw=function(n){for(var r=j1(M1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.f(e)}if(n3(r).o()!==n.o()){var i="Duplicate ZIP entry";throw E1(u1(i))}for(var l=new H2(65536),u=new H2(1024),s=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.qw(h)){var d="Unsafe ZIP entry name";throw E1(u1(d))}var w=G6().ow(c),k=N5().aw(c),p=l.pv_1;l.sv(67324752),l.rv(20),l.rv(0),l.rv(8),l.rv(0),l.rv(s),l.sv(k),l.sv(w.length),l.sv(c.length),l.rv(h.length),l.rv(0),l.wv(h),l.vv(w),u.sv(33639248),u.rv(45),u.rv(20),u.rv(0),u.rv(8),u.rv(0),u.rv(s),u.sv(k),u.sv(w.length),u.sv(c.length),u.rv(h.length),u.rv(0),u.rv(0),u.rv(0),u.rv(0),u.sv(0),u.sv(p),u.wv(h)}var m=l.pv_1,b=u.xv();return l.vv(b),l.sv(101010256),l.rv(0),l.rv(0),l.rv(n.o()),l.rv(n.o()),l.sv(b.length),l.sv(m),l.rv(0),l.xv()};var z5;function NI(){return z5}function R7(n,r,t){var a=new H2(t.length+4|0);a.wv(r),a.vv(t);var e=a.xv();n.tv(t.length),n.vv(e),n.tv(N5().aw(e))}function G5(){}v(G5).sw=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===g(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var l="Failed requirement.";throw E1(u1(l))}var u=new Int8Array(g(n+1|0,r)),s=0;if(s<r)do{var f=s;s=s+1|0;var _=g(f,n+1|0)+1|0,h=g(f,n),c=g(f+1|0,n),d=a;j2(d,u,_,h,c)}while(s<r);for(var w=new H2((u.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var b=k[p];p=p+1|0,w.qv(b)}var j=new H2(13);j.tv(n),j.tv(r),j.qv(8),j.qv(3),j.qv(0),j.qv(0),j.qv(0),R7(w,"IHDR",j.xv());for(var B=new H2(g(t.length,3)),y=0,C=t.length;y<C;){var I=t[y];y=y+1|0,B.qv(I>>>16|0),B.qv(I>>>8|0),B.qv(I)}return R7(w,"PLTE",B.xv()),R7(w,"IDAT",G6().pw(u)),R7(w,"IEND",new Int8Array(0)),w.xv()};var W5;function DI(){return W5}var eh;function T7(){if(eh)return U;eh=!0,ih=new X5("BORDER",0,"Border","B"),lh=new X5("REDUCE",1,"Reduce image","R")}var ih,lh;function rb(){return T7(),[rl(),Ce()]}function tb(){return T7(),U5==null&&(U5=b4(rb())),U5}var U5;function X5(n,r,t,a){U1.call(this,n,r),this.vw_1=t,this.ww_1=a}var uh;function L7(){if(uh)return U;uh=!0,sh=new H5("FIT",0,"Fit whole image","F"),vh=new H5("CROP",1,"Crop to fill","C")}var sh,vh;function ab(){return L7(),[jh(),yh()]}function eb(){return L7(),$5==null&&($5=b4(ab())),$5}var $5;function H5(n,r,t,a){U1.call(this,n,r),this.zw_1=t,this.ax_1=a}function vn(n,r,t,a){this.bx_1=n,this.cx_1=r,this.dx_1=t,this.ex_1=a}v(vn).fx=function(){return g(this.dx_1,this.ex_1)},v(vn).gx=function(n,r){return n>=this.bx_1&&r>=this.cx_1&&n<(this.bx_1+this.dx_1|0)&&r<(this.cx_1+this.ex_1|0)},v(vn).toString=function(){return"StudRect(x="+this.bx_1+", y="+this.cx_1+", w="+this.dx_1+", h="+this.ex_1+")"},v(vn).hashCode=function(){var n=this.bx_1;return n=g(n,31)+this.cx_1|0,n=g(n,31)+this.dx_1|0,n=g(n,31)+this.ex_1|0,n},v(vn).equals=function(n){return this===n?!0:!(!(n instanceof vn)||this.bx_1!==n.bx_1||this.cx_1!==n.cx_1||this.dx_1!==n.dx_1||this.ex_1!==n.ex_1)};function fh(n,r,t,a){var e=m0(a-4|0,0);if((r+t|0)<=e)return E(r,t);var i=g(r,e)/(r+t|0)|0;return E(i,m2(e-i|0,t))}function oh(){this.hx_1=40,this.ix_1=4}var _h;function zI(){return _h}function K4(n,r,t,a,e,i,l,u){n=n===o?rl():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,l=l===o?jh():l,u=u===o?null:u,this.jx_1=n,this.kx_1=r,this.lx_1=t,this.mx_1=a,this.nx_1=e,this.ox_1=i,this.px_1=l,this.qx_1=u}v(K4).wl=function(){return this.kx_1>0||this.lx_1>0||this.mx_1>0||this.nx_1>0},v(K4).rx=function(n,r,t,a,e){var i=fh(this,this.nx_1,this.lx_1,n),l=i.qb(),u=i.rb(),s=fh(this,this.kx_1,this.mx_1,r),f=s.qb(),_=s.rb(),h=(n-l|0)-u|0,c=(r-f|0)-_|0;if(this.px_1.equals(yh())||t<=0||a<=0)return new vn(l,f,h,c);var d=C0(t),w=e?6:1,k=z2(d,C0(w)),p=C0(a),m=e?5:1,b=z2(p,C0(m)),j=h,B=z2(v8(h),b),y=z2(B,C0(2)),C=V2(y,k),I=z2(k,C0(2)),q=tn(d4(C,I));if(q>c){q=c;var x=z2(v8(c),k),A=z2(x,C0(2)),M=V2(A,b),P=z2(b,C0(2));j=tn(d4(M,P))}return j=F1(j,1,h),q=F1(q,1,c),new vn(l+((h-j|0)/2|0)|0,f+((c-q|0)/2|0)|0,j,q)},v(K4).sx=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.rx(n,r,t,a,e):i.rx.call(this,n,r,t,a,e)},v(K4).tx=function(n,r,t,a,e,i,l,u){return new K4(n,r,t,a,e,i,l,u)},v(K4).ux=function(n,r,t,a,e,i,l,u,s){return n=n===o?this.jx_1:n,r=r===o?this.kx_1:r,t=t===o?this.lx_1:t,a=a===o?this.mx_1:a,e=e===o?this.nx_1:e,i=i===o?this.ox_1:i,l=l===o?this.px_1:l,u=u===o?this.qx_1:u,s===o?this.tx(n,r,t,a,e,i,l,u):s.tx.call(this,n,r,t,a,e,i,l,u)},v(K4).toString=function(){return"EdgeBuffer(mode="+this.jx_1.toString()+", top="+this.kx_1+", right="+this.lx_1+", bottom="+this.mx_1+", left="+this.nx_1+", colorId="+this.ox_1+", fit="+this.px_1.toString()+", imageRect="+Q2(this.qx_1)+")"},v(K4).hashCode=function(){var n=this.jx_1.hashCode();return n=g(n,31)+this.kx_1|0,n=g(n,31)+this.lx_1|0,n=g(n,31)+this.mx_1|0,n=g(n,31)+this.nx_1|0,n=g(n,31)+this.ox_1|0,n=g(n,31)+this.px_1.hashCode()|0,n=g(n,31)+(this.qx_1==null?0:this.qx_1.hashCode())|0,n},v(K4).equals=function(n){return this===n?!0:!(!(n instanceof K4)||!this.jx_1.equals(n.jx_1)||this.kx_1!==n.kx_1||this.lx_1!==n.lx_1||this.mx_1!==n.mx_1||this.nx_1!==n.nx_1||this.ox_1!==n.ox_1||!this.px_1.equals(n.px_1)||!s1(this.qx_1,n.qx_1))};var hh;function W6(){if(hh)return U;hh=!0,ch=new _a("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",$1([F7(),J5(),Y5(),Z5()])),dh=new _a("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",$1([Y5(),Z5(),F7(),J5()])),wh=new _a("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",n4(F7())),gh=new _a("ONLY_ROUND",3,"Round only","Round tiles and round plates",$1([F7(),J5()])),kh=new _a("ONLY_SQUARE",4,"Square only","Square tiles and plates",$1([Y5(),Z5()]))}var ch,dh,wh,gh,kh;function ib(){return W6(),[O7(),fb(),ob(),_b(),hb()]}function ph(){return W6(),K5==null&&(K5=b4(ib())),K5}var K5;function _a(n,r,t,a,e){U1.call(this,n,r),this.xx_1=t,this.yx_1=a,this.zx_1=e}function F7(){return c7()}function J5(){return ea()}function Y5(){return Q3()}function Z5(){return F6()}function lb(n,r){var t=Wn(r,h4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=tb(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.ww_1===t.n(0)){e=l;break n}}e=null}var u=e,s;if(u==null)return null;s=u;var f=s,_=T3(1,4),h=j1(M1(_,10)),c=_.v_1,d=_.w_1;if(c<=d)do{var w=c;c=c+1|0;var k=w,p=V0(t.n(k)),m;if(p==null)m=null;else{var b;0<=p&&p<=40?b=p:b=null,m=b}var j=m,B;if(j==null)return null;B=j;var y=B;h.f(y)}while(w!==d);var C=h,I=V0(t.n(5)),q;if(I==null)q=null;else{var x,A=Y().zk_1;(N(A,o0)?A:d1()).r1(I)?x=I:x=null,q=x}var M=q,P;if(M==null)return null;P=M;var L=P,O=eb(),R;n:{for(var F=O.j();F.k();){var D=F.l();if(D.ax_1===t.n(6)){R=D;break n}}R=null}var G=R,z;if(G==null)return null;z=G;var $=z,X;if(t.o()===11){var W=T3(7,10),K=j1(M1(W,10)),H=W.v_1,Q=W.w_1;if(H<=Q)do{var J=H;H=H+1|0;var Z=J,r1=V0(t.n(Z)),n1;if(r1==null)n1=null;else{var t1;0<=r1&&r1<=1024?t1=r1:t1=null,n1=t1}var T=n1,a1;if(T==null)return null;a1=T;var i1=a1;K.f(i1)}while(J!==Q);var l1=K;if(l1.n(2)<1||l1.n(3)<1||(l1.n(0)+l1.n(2)|0)>1024||(l1.n(1)+l1.n(3)|0)>1024)return null;X=new vn(l1.n(0),l1.n(1),l1.n(2),l1.n(3))}else X=null;var h1=X;return new K4(f,C.n(0),C.n(1),C.n(2),C.n(3),L,$,h1)}function ub(n,r){for(var t=x0(),a=Wn(r,h4([43])).j();a.k();){var e=a.l(),i=rf(e,58);if(i<1)return null;var l=p4(e,0,i);if(!n.gu_1.d9(l))return null;var u=V0(R8(e,i+1|0)),s;if(u==null)s=null;else{var f;1<=u&&u<=99?f=u:f=null,s=f}var _=s,h;if(_==null)return null;h=_;var c=h;t.r2(l,c)}return t.o()<=50?t:null}function Q5(){V5=this,this.du_1=new J4,this.eu_1=2e3,this.fu_1=en("[A-Za-z0-9_=,;:+.\\-]*"),this.gu_1=en("[A-Za-z0-9.\\-]{1,24}"),this.hu_1=en("[A-Za-z0-9.\\-]{1,40}"),this.iu_1=99}v(Q5).ay=function(n){if(n==null||B1(n)===0)return this.du_1;if(n.length>2e3||!this.fu_1.d9(n))return null;for(var r=this.du_1,t=!1,a=Wn(n,h4([59])).j();a.k();){var e=a.l(),i=ue(e,61);if(i!==1)return null;var l=R8(e,2),u=x1(e,0),s;if(u===101){var f=r,_=lb(this,l),h;if(_==null)return null;h=_,s=f.by(h)}else if(u===111){var c;if(l==="1")c=r.by(o,!0);else return null;s=c}else if(u===115){var d=r,w=ub(this,l),k;if(w==null)return null;k=w,s=d.by(o,o,k)}else if(u===112){var p;if(l==="1")p=r.by(o,o,o,!0);else return null;s=p}else if(u===116){var m=r,b=ph(),j;n:{for(var B=b.j();B.k();){var y=B.l();if(y.x1_1===l){j=y;break n}}j=null}var C=j,I;if(C==null)return null;I=C,s=m.by(o,o,o,o,I)}else if(u===104){var q=r,x=V0(l),A;if(x==null)A=null;else{var M;1<=x&&x<=100?M=x:M=null,A=M}var P=A,L;if(P==null)return null;L=P,s=q.by(o,o,o,o,o,L)}else if(u===99){var O=r,R=V0(l),F;if(R==null)F=null;else{var D;1<=R&&R<=100?D=R:D=null,F=D}var G=F,z;if(G==null)return null;z=G,s=O.by(o,o,o,o,o,o,z)}else if(u===98){var $=r,X=V0(l),W;if(X==null)W=null;else{var K;_r().am_1.r(X)?K=X:K=null,W=K}var H=W,Q;if(H==null)return null;Q=H,s=$.by(o,o,o,o,o,o,o,Q)}else if(u===119){var J;if(l==="0")J=r.by(o,o,o,o,o,o,o,o,!1);else return null;s=J}else if(u===109){for(var Z=Wn(l,h4([43])),r1=j1(M1(Z,10)),n1=Z.j();n1.k();){var t1=n1.l(),T=V0(t1),a1;if(T==null)a1=null;else{var i1;T===0||_r().am_1.r(T)?i1=T:i1=null,a1=i1}var l1=a1,h1;if(l1==null)return null;h1=l1;var v1=h1;r1.f(v1)}var p1=r1;if(p1.o()>256)return null;s=r.by(o,o,o,o,o,o,o,o,o,p1)}else if(u===102){var b1=r,_1=V0(l),m1;if(_1==null)m1=null;else{var f1;P1().lm_1.r(_1)?f1=_1:f1=null,m1=f1}var o1=m1,c1;if(o1==null)return null;c1=o1,s=b1.by(o,o,o,o,o,o,o,o,o,o,o,c1)}else if(u===103){var G1;if(l==="0")t=!0,G1=r.by(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=G1}else if(u===106){var w1;if(l==="0")w1=r.by(o,o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=w1}else if(u===108){var L1=r,N1=V0(l),q1;N1==null?q1=null:q1=l4.cy(N1);var C1=q1,k1;if(C1==null)return null;k1=C1,s=L1.by(o,o,o,o,o,o,o,o,o,o,o,o,o,o,k1)}else if(u===117){var g1=r,Z1;xn().hu_1.d9(l)?Z1=l:Z1=null;var S1=Z1,z1;if(S1==null)return null;z1=S1,s=g1.by(o,o,o,o,o,o,o,o,o,o,z1)}else return null;r=s}return r.sl_1!=null&&!t?r.by(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var V5;function xn(){return V5==null&&new Q5,V5}function U6(n){this.dy_1=n}v(U6).ha=function(n,r){return this.dy_1(n,r)},v(U6).compare=function(n,r){return this.ha(n,r)},v(U6).h2=function(){return this.dy_1},v(U6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(U6).hashCode=function(){return I1(this.h2())};function sb(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function vb(n){return n.p1()+":"+n.q1()}function J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){xn(),n=n===o?new K4:n,r=r===o?!1:r,t=t===o?ee():t,a=a===o?!1:a,e=e===o?O7():e,i=i===o?0:i,l=l===o?0:l,u=u===o?null:u,s=s===o?!0:s,f=f===o?h0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,d=d===o?!0:d,w=w===o?null:w,this.hl_1=n,this.il_1=r,this.jl_1=t,this.kl_1=a,this.ll_1=e,this.ml_1=i,this.nl_1=l,this.ol_1=u,this.pl_1=s,this.ql_1=f,this.rl_1=_,this.sl_1=h,this.tl_1=c,this.ul_1=d,this.vl_1=w}v(J4).ey=function(){var n;return this.il_1?n=!this.jl_1.m():n=!1,n},v(J4).fy=function(){return this.ml_1>0||this.nl_1>0},v(J4).wl=function(){return this.hl_1.wl()||this.ey()||this.fy()},v(J4).gy=function(){var n=V();if(this.hl_1.wl()){var r=this.hl_1.qx_1,t;r==null?t=null:t=","+r.bx_1+","+r.cx_1+","+r.dx_1+","+r.ex_1;var a=t,e=a??"";n.f("e="+this.hl_1.jx_1.ww_1+","+this.hl_1.kx_1+","+this.hl_1.lx_1+","+this.hl_1.mx_1+","+this.hl_1.nx_1+","+this.hl_1.ox_1+","+this.hl_1.px_1.ax_1+e)}if(this.il_1&&n.f("o=1"),!this.jl_1.m()){var i=this.jl_1.w1(),l=sb,u=new U6(l),s=E0(i,u);n.f("s="+r2(s,"+",o,o,o,o,vb))}this.kl_1&&n.f("p=1"),this.ll_1.equals(O7())||n.f("t="+this.ll_1.x1_1),this.ml_1>0&&n.f("h="+this.ml_1),this.nl_1>0&&n.f("c="+this.nl_1),this.ol_1!=null&&n.f("b="+this.ol_1),this.pl_1||n.f("w=0");var f=this.ql_1,_;n:{var h;if(N(f,R1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var d=c.l();if(d!==0){_=!0;break n}}_=!1}_&&n.f("m="+r2(this.ql_1,"+")),this.rl_1!=null&&n.f("u="+this.rl_1),this.sl_1!=null&&n.f("f="+this.sl_1),this.sl_1!=null&&!this.tl_1&&n.f("g=0"),this.ul_1||n.f("j=0"),this.vl_1!=null&&n.f("l="+this.vl_1.jy_1);var w=n.y3();return r2(w,";")},v(J4).sy=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){return new J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w)},v(J4).by=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return n=n===o?this.hl_1:n,r=r===o?this.il_1:r,t=t===o?this.jl_1:t,a=a===o?this.kl_1:a,e=e===o?this.ll_1:e,i=i===o?this.ml_1:i,l=l===o?this.nl_1:l,u=u===o?this.ol_1:u,s=s===o?this.pl_1:s,f=f===o?this.ql_1:f,_=_===o?this.rl_1:_,h=h===o?this.sl_1:h,c=c===o?this.tl_1:c,d=d===o?this.ul_1:d,w=w===o?this.vl_1:w,k===o?this.sy(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w):k.sy.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,w)},v(J4).toString=function(){return"BuildExtras(edge="+this.hl_1.toString()+", setsEnabled="+this.il_1+", selection="+u1(this.jl_1)+", includeSpares="+this.kl_1+", studStyle="+this.ll_1.toString()+", sharpen="+this.ml_1+", clarity="+this.nl_1+", plateColorId="+this.ol_1+", plateShowThrough="+this.pl_1+", plateMix="+u1(this.ql_1)+", studPart="+this.rl_1+", frameColorId="+this.sl_1+", frameHanger="+this.tl_1+", joinPlates="+this.ul_1+", level="+Q2(this.vl_1)+")"},v(J4).hashCode=function(){var n=this.hl_1.hashCode();return n=g(n,31)+x2(this.il_1)|0,n=g(n,31)+I1(this.jl_1)|0,n=g(n,31)+x2(this.kl_1)|0,n=g(n,31)+this.ll_1.hashCode()|0,n=g(n,31)+this.ml_1|0,n=g(n,31)+this.nl_1|0,n=g(n,31)+(this.ol_1==null?0:this.ol_1)|0,n=g(n,31)+x2(this.pl_1)|0,n=g(n,31)+I1(this.ql_1)|0,n=g(n,31)+(this.rl_1==null?0:b2(this.rl_1))|0,n=g(n,31)+(this.sl_1==null?0:this.sl_1)|0,n=g(n,31)+x2(this.tl_1)|0,n=g(n,31)+x2(this.ul_1)|0,n=g(n,31)+(this.vl_1==null?0:this.vl_1.hashCode())|0,n},v(J4).equals=function(n){return this===n?!0:!(!(n instanceof J4)||!this.hl_1.equals(n.hl_1)||this.il_1!==n.il_1||!s1(this.jl_1,n.jl_1)||this.kl_1!==n.kl_1||!this.ll_1.equals(n.ll_1)||this.ml_1!==n.ml_1||this.nl_1!==n.nl_1||this.ol_1!=n.ol_1||this.pl_1!==n.pl_1||!s1(this.ql_1,n.ql_1)||this.rl_1!=n.rl_1||this.sl_1!=n.sl_1||this.tl_1!==n.tl_1||this.ul_1!==n.ul_1||!s1(this.vl_1,n.vl_1))};function mh(n,r){return((g(77,r>>16&255)+g(150,r>>8&255)|0)+g(29,r&255)|0)>>8}function ha(n,r,t,a,e,i){var l=new Int32Array(r.length),u=i?a:t,s=i?t:a,f=i?1:t,_=0;if(_<u)do{var h=_;_=_+1|0;var c=i?g(h,t):h,d=0,w=-e|0;if(w<=e)do{var k=w;w=w+1|0,d=d+r[c+g(F1(k,0,s-1|0),f)|0]|0}while(k!==e);var p=g(2,e)+1|0,m=0;if(m<s)do{var b=m;m=m+1|0,l[c+g(b,f)|0]=(d+e|0)/p|0,d=d+(r[c+g(m2((b+e|0)+1|0,s-1|0),f)|0]-r[c+g(m0(b-e|0,0),f)|0]|0)|0}while(m<s)}while(_<u);return l}function nl(n,r,t,a,e){var i=ha(n,r,t,a,e,!0);return i=ha(n,i,t,a,e,!1),i=ha(n,i,t,a,e,!0),ha(n,i,t,a,e,!1)}function bh(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function Be(){this.ty_1=2,this.uy_1=6,this.vy_1=64,this.wy_1=24}v(Be).xy=function(n,r){return F1(n/m0(r,1)|0,1,24)},v(Be).yy=function(n,r,t,a,e,i){if(n.length!==g(r,t)){var l="Failed requirement.";throw E1(u1(l))}var u=F1(a,0,100),s=F1(e,0,100);if(u===0&&s===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=mh(ca,n[c]),f=f+1|0}var d=h,w=Math.max(r,t),k=this.xy(w,i),p=u>0?nl(this,d,r,t,k):null,m=s>0?nl(this,d,r,t,m2(g(k,4),48)):null,b=new Int32Array(n.length),j=0;if(j<t)do{var B=j;j=j+1|0;var y=0;if(y<r)n:do{var C=y;y=y+1|0;var I=g(B,r)+C|0,q=d[I],x=0;if(p!=null&&(x=x+(g(g(bh(this,q-p[I]|0,2),u),2)/100|0)|0),m!=null&&(x=x+(g(g(bh(this,q-m[I]|0,6),s),g(q,255-q|0))/3251200|0)|0),x=F1(x,-64,64),x===0){b[I]=n[I];continue n}var A=q,M=q,P=B-1|0,L=Math.max(0,P),O=t-1|0,R=B+1|0,F=Math.min(O,R);if(L<=F)do{var D=L;L=L+1|0;var G=C-1|0,z=Math.max(0,G),$=r-1|0,X=C+1|0,W=Math.min($,X);if(z<=W)do{var K=z;z=z+1|0;var H=d[g(D,r)+K|0];H<A&&(A=H),H>M&&(M=H)}while(K!==W)}while(D!==F);var Q=q+x|0,J=A-24|0,Z=Math.max(0,J),r1=M+24|0,n1=Math.min(255,r1);x=F1(Q,Z,n1)-q|0;var t1=n[I];b[I]=t1&-16777216|F1((t1>>16&255)+x|0,0,255)<<16|F1((t1>>8&255)+x|0,0,255)<<8|F1((t1&255)+x|0,0,255)}while(y<r)}while(j<t);return b},v(Be).zy=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,l=Math.max(1,i),u=((r+l|0)-1|0)/l|0,s=((t+l|0)-1|0)/l|0,f=0,_=g(u,s),h=new Int32Array(_);f<_;){var c=f;h[c]=g(mh(ca,n[g(g(c/u|0,l),r)+g(c%u|0,l)|0]),16),f=f+1|0}var d=h,w=Math.max(u,s),k=this.xy(w,a),p=ha(this,ha(this,d,u,s,1,!0),u,s,1,!1),m=Math.max(2,k),b=nl(this,d,u,s,m),j=new e1(0,0),B=new e1(0,0),y=0,C=d.length-1|0;if(y<=C)do{var I=y;y=y+1|0;var q=d[I]-p[I]|0,x=d[I]-b[I]|0,A=j,M=q<0?-q|0:q;j=V2(A,C0(M));var P=B,L=x<0?-x|0:x;B=V2(P,C0(L))}while(y<=C);var O=B,R=d.length,F=d4(O,C0(R));if(S3(F,new e1(16,0))<0)return 0;var D=j,G=z2(D,C0(100)),z=tn(d4(G,B));return F1(78-(g(z,3)/2|0)|0,15,70)};var ca;function GI(){return ca}function rl(){return T7(),ih}function Ce(){return T7(),lh}function jh(){return L7(),sh}function yh(){return L7(),vh}function O7(){return W6(),ch}function fb(){return W6(),dh}function ob(){return W6(),wh}function _b(){return W6(),gh}function hb(){return W6(),kh}function da(n,r,t){var a=r[0]-t[0],e=r[1]-t[1],i=r[2]-t[2];return a*a+e*e+i*i}function cb(n,r,t,a){var e=tl(r),i=tl(t),l=tl(a),u=(e*.4124+i*.3576+l*.1805)/.95047,s=e*.2126+i*.7152+l*.0722,f=(e*.0193+i*.1192+l*.9505)/1.08883,_=al(u),h=al(s),c=al(f);return new Float64Array([116*h-16,500*(_-h),200*(h-c)])}function k3(n){this.az_1=n}v(k3).ha=function(n,r){return this.az_1(n,r)},v(k3).compare=function(n,r){return this.ha(n,r)},v(k3).h2=function(){return this.az_1},v(k3).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(k3).hashCode=function(){return I1(this.h2())};function Ur(n){this.bz_1=n}v(Ur).ha=function(n,r){return this.bz_1(n,r)},v(Ur).compare=function(n,r){return this.ha(n,r)},v(Ur).h2=function(){return this.bz_1},v(Ur).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Ur).hashCode=function(){return I1(this.h2())};function Eh(n,r){return F1(g(L0(r/2),2),16,n)}function An(n,r){var t=n.t1(r),a;if(t==null){var e=Y().zk_1.t1(r),i;e==null?i=null:i=cb(l4,tn(Bt(Da(e.gh_1,16),new e1(255,0))),tn(Bt(Da(e.gh_1,8),new e1(255,0))),tn(Bt(e.gh_1,new e1(255,0))));var l=i,u;l==null?u=new Float64Array([50,0,0]):u=l;var s=u;n.r2(r,s),a=s}else a=t;return a}function db(n){return function(r,t){var a=$2(n,r),e=$2(n,t);return i0(a,e)}}function wb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r|0,l=-t|0;e=i0(i,l)}return e}}function gb(n,r,t,a){return function(e,i){for(var l=0,u=n.j();u.k();){var s=u.l(),f=l,_=$2(r,s),h=$2(t,s),c=da(l4,An(a,s),An(a,e));l=f+_*Math.min(h,c)}for(var d=l,w=0,k=n.j();k.k();){var p=k.l(),m=w,b=$2(r,p),j=$2(t,p),B=da(l4,An(a,p),An(a,i));w=m+b*Math.min(j,B)}var y=w;return i0(d,y)}}function kb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r;e=i0(i,t)}return e}}function pb(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function mb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=i0(i,l)}return e}}function tl(n){var r=n/255,t;if(r<=.04045)t=r/12.92;else{var a=(r+.055)/1.055;t=Math.pow(a,2.4)}return t}function al(n){var r;return n>216/24389?r=Math.cbrt(n):r=(24389/27*n+16)/116,r}var Bh;function X6(){if(Bh)return U;Bh=!0,Ch=new wa("BEGINNER",0,1,"Beginner","Super simple: one 16 \xD7 16 plate, 3 colors in big patches, no frame",16,3,!1,!0,!1,!1),Ih=new wa("MID",1,2,"Mid","Easy: up to 32 \xD7 32, 5 colors in clear patches, no frame",32,5,!1,!0,!1,!1),qh=new wa("ADVANCED",2,3,"Advanced","Up to 64 \xD7 64 and 11 colors, a frame if you like",64,11,!1,!1,!0,!1),xh=new wa("EXPERT",3,4,"Expert","Up to 128 \xD7 128 and 23 colors, blended shading, frame and wall hanger",128,23,!0,!1,!0,!0),Ah=new wa("MASTER",4,5,"Master","No limits: any size, every color, all the extras",null,null,!0,!1,!0,!0),l4==null&&new p3}var Ch,Ih,qh,xh,Ah;function p3(){}v(p3).cy=function(n){var r=N7(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.jy_1===n){t=e;break n}}t=null}return t},v(p3).cz=function(n){for(var r=n.mi_1,t=n.ni_1,a=n.oi_1,e=V(),i=0,l=a.length;i<l;){var u=a[i];i=i+1|0,u>=0&&e.f(u)}var s=u6(e).o(),f=n.li_1.jk_1,_=N7(),h;n:{for(var c=_.j();c.k();){var d=c.l(),w;if(d.my_1==null?w=!0:w=Math.max(r,t)<=d.my_1,w){h=d;break n}}throw v2("Collection contains no element matching the predicate.")}var k=h,p=N7(),m;n:{for(var b=p.j();b.k();){var j=b.l();if(j.ny_1==null||s<=j.ny_1){m=j;break n}}throw v2("Collection contains no element matching the predicate.")}var B=m,y=this.dz(a,r,t),C=y<=.01?il():y<=.03?Mh():y<=.08?ll():y<=.18?ul():Ph(),I=f.sl_1==null?il():f.tl_1?ul():ll(),q=$1([k,B,C,I]),x;n:{var A=q.j();if(!A.k())throw e2();var M=A.l();if(!A.k()){x=M;break n}var P=M.jy_1;do{var L=A.l(),O=L.jy_1;u2(P,O)<0&&(M=L,P=O)}while(A.k());x=M}return x},v(p3).dz=function(n,r,t){if(r<=0||t<=0||n.length<g(r,t))return 0;var a=0,e=0,i=0;if(i<t)do{var l=i;i=i+1|0;var u=0;if(u<r)n:do{var s=u;u=u+1|0;var f=n[g(l,r)+s|0];if(f<0)continue n;e=e+1|0;var _=s>0&&n[(g(l,r)+s|0)-1|0]===f||s<(r-1|0)&&n[(g(l,r)+s|0)+1|0]===f||l>0&&n[g(l-1|0,r)+s|0]===f||l<(t-1|0)&&n[g(l+1|0,r)+s|0]===f;_||(a=a+1|0)}while(u<r)}while(i<t);return e===0?0:a/e},v(p3).ez=function(n,r,t){var a=n.my_1,e;if(a==null)return E(r,t);e=a;var i=e,l=Math.max(r,t);return l<=i?E(r,t):r>=t?E(i,Eh(i,t*i/r)):E(Eh(i,r*i/t),i)},v(p3).tq=function(n,r,t,a){if(a==null)return n;var e=a.ny_1,i;e==null?i=null:i=l4.fz(n,e);var l=i,u=l??n;return a.py_1&&(u=this.gz(u,r,t)),u},v(p3).fz=function(n,r){for(var t=j0(),a=0,e=n.length;a<e;){var i=n[a];if(a=a+1|0,i>=0){var l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}}if(t.o()<=r)return n;for(var s=j0(),f=r3(t.u1()),_=db(t),h=new k3(_),c=wb(h),d=new k3(c),w=zk([qd(f,d)]),k=j0(),p=f.j();p.k();){var m=p.l();k.r2(m,da(l4,An(s,m),An(s,w.n(0))))}for(var b=k;w.o()<r;){for(var j=V(),B=f.j();B.k();){var y=B.l();w.r(y)||j.f(y)}var C=j,I=gb(f,t,b,s),q=new k3(I),x=kb(q),A=new k3(x),M=xd(C,A);w.f(M);for(var P=f.j();P.k();){var L=P.l(),O=$2(b,L),R=da(this,An(s,L),An(s,M)),F=Math.min(O,R);b.r2(L,F)}}for(var D=j0(),G=t.u1().j();G.k();){var z=G.l(),$;if(w.r(z))$=z;else{var X;n:{var W=w.j();if(!W.k())throw e2();var K=W.l();if(!W.k()){X=K;break n}var H=K,Q=da(l4,An(s,z),An(s,H));do{var J=W.l(),Z=da(l4,An(s,z),An(s,J));u2(Q,Z)>0&&(K=J,Q=Z)}while(W.k());X=K}$=X}var r1=$;D.r2(z,r1)}for(var n1=0,t1=n.length,T=new Int32Array(t1);n1<t1;){var a1=n1,i1=n[a1];T[a1]=i1<0?i1:$2(D,i1),n1=n1+1|0}return T},v(p3).gz=function(n,r,t){var a=n,e=0;if(e<2)do{var i=e;e=e+1|0;var l=a.slice(),u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;f=f+1|0;var h=a[g(s,r)+_|0];if(h<0)continue n;var c=j0(),d=!1,w=-1;if(w<=1)do{var k=w;w=w+1|0;var p=-1;if(p<=1)r:do{var m=p;if(p=p+1|0,m===0&&k===0)continue r;var b=_+m|0,j=s+k|0;if(!(0<=b&&b<r)||!(0<=j&&j<t))continue r;var B=a[g(j,r)+b|0];if(B<0)continue r;B===h&&(m===0||k===0)&&(d=!0);var y=c.t1(B),C=(y??0)+1|0;c.r2(B,C)}while(p<=1)}while(w<=1);if(!d){var I=c.w1(),q=pb,x=new Ur(q),A=mb(x),M=new Ur(A),P=mi(I,M);P==null||(l[g(s,r)+_|0]=P.p1())}}while(f<r)}while(u<t);a=l}while(e<2);return a};var l4;function WI(){return l4}function bb(){return X6(),[il(),Mh(),ll(),ul(),Ph()]}function N7(){return X6(),el==null&&(el=b4(bb())),el}var el;function wa(n,r,t,a,e,i,l,u,s,f,_){U1.call(this,n,r),this.jy_1=t,this.ky_1=a,this.ly_1=e,this.my_1=i,this.ny_1=l,this.oy_1=u,this.py_1=s,this.qy_1=f,this.ry_1=_}function il(){return X6(),Ch}function Mh(){return X6(),Ih}function ll(){return X6(),qh}function ul(){return X6(),xh}function Ph(){return X6(),Ah}var Sh;function $6(){if(Sh)return U;Sh=!0,Rh=new Ie("NONE",0,"none",!1,!1),Th=new Ie("SIZE",1,"size",!0,!1),Lh=new Ie("COLOR",2,"color",!1,!0),Fh=new Ie("BOTH",3,"both",!0,!0),vl==null&&new sl}var Rh,Th,Lh,Fh;function sl(){vl=this,this.hz_1=Kh()}v(sl).iz=function(n){var r=Eb(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.lz_1===n){t=e;break n}}t=null}return t};var vl;function jb(){return $6(),vl}function yb(){return $6(),[wl(),Jb(),Yb(),Kh()]}function Eb(){return $6(),fl==null&&(fl=b4(yb())),fl}var fl;function Ie(n,r,t,a,e){U1.call(this,n,r),this.lz_1=t,this.mz_1=a,this.nz_1=e}function Bb(n){return n.kj_1}function ol(n){this.oz_1=n}v(ol).pz=function(){var n,r=this.oz_1,t;n:{var a;if(N(r,R1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!i.equals(this.oz_1.n(0))){t=!1;break n}}t=!0}return t?n=""+this.oz_1.o()+" x "+this.oz_1.n(0).kj_1:n=r2(this.oz_1," + ",o,o,o,o,Bb),n};function _l(n,r,t,a){this.qz_1=n,this.rz_1=r,this.sz_1=t,this.tz_1=a}v(_l).pz=function(){return this.qz_1.jj_1+" "+this.qz_1.kj_1+(this.rz_1?" (frame)":"")};function hl(n,r,t,a){this.uz_1=n,this.vz_1=r,this.wz_1=t,this.xz_1=a}function D7(n,r,t,a,e,i,l){this.yz_1=n,this.zz_1=r,this.a10_1=t,this.b10_1=a,this.c10_1=e,this.d10_1=i,this.e10_1=l}v(D7).f10=function(){for(var n=0,r=this.yz_1.j();r.k();){var t=r.l(),a=n;n=a+t.sz_1|0}return n},v(D7).g10=function(){for(var n=0,r=this.zz_1.j();r.k();){var t=r.l(),a=n;n=a+t.vz_1|0}return n};function qe(n,r){this.h10_1=n,this.i10_1=r}function ga(n,r,t){this.j10_1=n,this.k10_1=r,this.l10_1=t}function Cb(n,r){for(var t=n.v10_1.j();t.k();)for(var a=t.l(),e=a.i10_1.j();e.k();){var i=e.l();if(i.ac_1.jj_1===r.jj_1)return E(a,i.zb_1)}return null}function z7(n,r){if(r.equals(ia()))return n.w10_1;var t=Cb(n,r),a;if(t==null)return h0();a=t;var e=a,i=e.qb(),l=e.rb(),u=V(),s=Cu(i.i10_1).j();n:for(;s.k();){var f=s.l(),_=f.qb(),h=f.rb(),c=l-_|0;if(_>=l||c>_)continue n;var d=i.i10_1,w;r:{for(var k=d.j();k.k();){var p=k.l();if(p.zb_1===c){w=p;break r}}w=null}var m=w,b=m==null?null:m.ac_1,j;if(b==null)continue n;j=b;var B=j,y=$1([h,B]),C;_===c?C=new Int32Array([_]):C=new Int32Array([_,c]),u.f(new ga(y,C,!1))}if(i===n.s10_1){var I=n.r10_1.i10_1,q;n:{for(var x=I.j();x.k();){var A=x.l();if(A.zb_1===l){q=A;break n}}q=null}var M=q;M==null||u.f(new ga($1([M.ac_1,M.ac_1]),new Int32Array(0),!0))}var P=3;if(P<=l)n:do{var L=P;if(P=P+1|0,(l%L|0)!==0)continue n;var O=i.i10_1,R;r:{for(var F=O.j();F.k();){var D=F.l();if(D.zb_1===(l/L|0)){R=D;break r}}R=null}var G=R,z=G==null?null:G.ac_1,$;if(z==null)continue n;$=z;var X=$,W=L,K=j1(W),H=0;if(H<W)do{var Q=H;H=H+1|0,K.f(X)}while(H<W);for(var J=K,Z=0,r1=L-1|0,n1=new Int32Array(r1);Z<r1;){var t1=Z;n1[t1]=g(t1+1|0,l/L|0),Z=Z+1|0}u.f(new ga(J,n1,!1));break n}while(L!==l);return u.o()>3?u.o1(0,3):u}function G7(n,r,t,a){this.a11_1=n,this.b11_1=r,this.c11_1=t,this.d11_1=a,this.e11_1=0,this.f11_1=0,this.g11_1=-1}function xe(n,r,t,a,e){for(var i=0,l=a.j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_;if((e&1<<s)!==0){var h=f.j10_1,c;n:{var d;if(N(h,R1)?d=h.m():d=!1,d){c=!0;break n}for(var w=h.j();w.k();){var k=w.l();if(!Y().mn(k,t)){c=!1;break n}}c=!0}_=c}else _=!1;_&&(i=i|1<<s)}return i}function ka(n,r,t,a){this.h11_1=r,this.i11_1=t;var e=this;e.j11_1=!n.m();var i=this,l;if(a==null){var u;n:{var s=n.j();if(!s.k()){u=null;break n}for(var f=s.l(),_=f[2],h=f[3],c=Math.max(_,h);s.k();){var d=s.l(),w=d[2],k=d[3],p=Math.max(w,k);u2(c,p)<0&&(c=p)}u=c}var m=u;l=m??1}else l=a;i.k11_1=l;var b=this,j;n:{var B;if(N(n,R1)?B=n.m():B=!1,B){j=!0;break n}for(var y=n.j();y.k();){var C=y.l();if(!((C[0]%this.k11_1|0)===0&&(C[1]%this.k11_1|0)===0)){j=!1;break n}}j=!0}if(b.l11_1=j,this.m11_1=j0(),this.n11_1=n,this.l11_1)for(var I=0,q=n.j();q.k();){var x=q.l(),A=I;I=A+1|0;var M=z0(A),P=this.m11_1,L=g(x[1]/this.k11_1|0,4096)+(x[0]/this.k11_1|0)|0;P.r2(L,M)}}v(ka).o11=function(n,r){if(n<0||r<0)return-1;if(!this.j11_1)return n<this.h11_1&&r<this.i11_1?g(r,this.h11_1)+n|0:-1;if(this.l11_1){var t=this.m11_1.t1(g(r/this.k11_1|0,4096)+(n/this.k11_1|0)|0);return t??-1}for(var a=this.n11_1.j(),e=0;a.k();){var i=e;e=e+1|0;var l=a.l();if(n>=l[0]&&r>=l[1]&&n<(l[0]+l[2]|0)&&r<(l[1]+l[3]|0))return i}return-1};function pa(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<0)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Oh(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<536870912||i>=1073741824)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Nh(n,r,t){var a;n:{for(var e=0,i=t.length;e<i;){var l=t[e];if(e=e+1|0,l<0){a=!0;break n}}a=!1}if(a)return 0;for(var u=0,s=r.j(),f=0;s.k();){var _=f;f=f+1|0;var h=s.l(),c=h.k10_1,d;n:{for(var w=0,k=c.length;w<k;){var p=c[w];if(w=w+1|0,t[p-1|0]!==t[p]){d=!1;break n}}d=!0}d&&(u=u|1<<_)}return u}function W7(n,r){return g(r.oj_1,8)}function Dh(n,r){this.p11_1=n,this.q11_1=r,this.r11_1=!1}function zh(n,r,t,a){if(r.m())return h0();for(var e=j0(),i=j1(M1(r,10)),l=r.j();l.k();){var u=l.l(),s=new Dh(u,P1().s11(u));i.f(s)}for(var f=i,_=j0(),h=j0(),c=f.j(),d=0;c.k();){var w=d;d=d+1|0;for(var k=c.l(),p=k.q11_1.j();p.k();){var m=p.l(),b=m.qb(),j=m.rb(),B=cl(e,b,j,k.p11_1.bp_1);_.r2(B,w);var y=cl(e,b,j,k.p11_1.bp_1+W7(n,k.p11_1.vo_1)|0);h.r2(y,w)}}var C={_v:1073741824},I=f.o(),q=Array(I),x=te(f),A=Sb(f),M=Rb(f),P=E0(x,Gn([A,M,Tb])),L=P.j();n:for(;L.k();){var O=L.l(),R=f.n(O),F=R.p11_1;if(F.vo_1.equals(V3())||F.vo_1.equals(B7())||R.q11_1.o()<2)continue n;var D=new G7(F.vo_1,F.wo_1,F.cp_1,-1);q[O]=D;var G=z7(n,F.vo_1);if(F.cp_1===4){D.g11_1=3;continue n}var z;if(F.dp_1>=0)z=R.q11_1;else if(F.zo_1>=F.ap_1){var $=Lb;z=E0(R.q11_1,Gn([$,Fb]))}else{var X=Ob;z=E0(R.q11_1,Gn([X,Nb]))}var W=z,K=Xh(_,h,f,C,a,t,e,R,W,!0),H;if(F.vo_1.pj_1?H=!1:H=!G.m(),H){var Q=D,J;if(F.dp_1>=0){var Z,r1;if(pa(n,K)===1){var n1;r:{for(var t1=0,T=K.length;t1<T;){var a1=K[t1];if(t1=t1+1|0,!(a1>=0&&a1<1073741824)){n1=!1;break r}}n1=!0}r1=n1}else r1=!1;r1?Z=(1<<G.o())-1|0:Z=0,J=Z}else J=Nh(n,G,K);Q.e11_1=J,D.f11_1=xe(n,F.vo_1,F.wo_1,G,D.e11_1),D.e11_1===0?D.g11_1=2:R.r11_1=!0;continue n}var i1=Xh(_,h,f,C,a,t,e,R,W,!1),l1=pa(n,i1),h1=pa(n,K);if(l1<=1&&h1<=1&&(l1+h1|0)>=1){if(G.m()){q[O]=null;continue n}D.e11_1=(1<<G.o())-1|0,D.f11_1=xe(n,F.vo_1,F.wo_1,G,D.e11_1),R.r11_1=!0}else D.g11_1=Oh(n,i1)===2||Oh(n,K)===2?t.j11_1?0:1:2}return ki(q)}function U7(n,r,t,a,e,i,l){this.t11_1=n,this.u11_1=r,this.v11_1=t,this.w11_1=a,this.x11_1=e,this.y11_1=i,this.z11_1=l,this.a12_1=!1}function Ib(n,r){for(var t=r.ni_1,a=j1(r.pi_1.o()+r.cj_1.o()|0),e=r.pi_1.j();e.k();){var i=e.l();a.f(new U7(i.io_1,i.jo_1.eh_1,i.ko_1,i.mo_1,g(-((t-1|0)-i.lo_1|0)|0,24),-1,i.ho_1))}for(var l=r.cj_1.j();l.k();){var u=l.l();a.f(new U7(u.vo_1,u.wo_1,u.xo_1,u.zo_1,u.bp_1,u.cp_1,-1))}return Gh(n,a)}function Gh(n,r){if(r.m())return h0();var t=r.j();if(!t.k())throw e2();for(var a=t.l().v11_1;t.k();){var e=t.l().v11_1;u2(a,e)>0&&(a=e)}var i=a,l=r.j();if(!l.k())throw e2();for(var u=l.l(),s=u.v11_1+u.w11_1|0;l.k();){var f=l.l(),_=f.v11_1+f.w11_1|0;u2(s,_)<0&&(s=_)}for(var h=s-i|0,c=j0(),d=j0(),w=r.j(),k=0;w.k();){var p=k;k=k+1|0;var m=w.l(),b=m.x11_1,j=c.t1(b),B;if(j==null){for(var y=0,C=new Int32Array(h);y<h;)C[y]=-1,y=y+1|0;var I=m.x11_1+W7(er(),m.t11_1)|0;d.r2(I,C);var q=C;c.r2(b,q),B=q}else B=j;var x=B,A=0,M=m.w11_1;if(A<M)do{var P=A;A=A+1|0,x[(m.v11_1-i|0)+P|0]=p}while(A<M)}var L={_v:1073741824},O=r.o(),R=Array(O),F=te(r),D=Db(r),G=zb(r),z=E0(F,Gn([D,G,Gb])),$=z.j();n:for(;$.k();){var X=$.l(),W=r.n(X),K=z7(n,W.t11_1);if(W.w11_1<2||K.m())continue n;var H=new G7(W.t11_1,W.u11_1,W.y11_1,W.z11_1);R[X]=H;var Q=$h(c,d,i,r,L,W,!0);if(!W.t11_1.pj_1){H.e11_1=Nh(n,K,Q),H.f11_1=xe(n,W.t11_1,W.u11_1,K,H.e11_1),H.e11_1===0?H.g11_1=2:W.a12_1=!0;continue n}var J=pa(n,$h(c,d,i,r,L,W,!1)),Z=pa(n,Q);J<=1&&Z<=1&&(J+Z|0)>=1?(H.e11_1=(1<<K.o())-1|0,H.f11_1=xe(n,W.t11_1,W.u11_1,K,H.e11_1),W.a12_1=!0):H.g11_1=W.y11_1<0?4:2}return ki(R)}function qb(n,r,t){var a;switch(r){case 0:var e;s1(t,sn())?e="sits across two 16x16 frames and helps hold them together":(t==null?null:t.co())!=null?e="sits across two baseplates and joins them":e="sits across two 16x16 plates and holds them together",a=e;break;case 1:a="sits on your own base and may reach across its seams";break;case 4:a="reaches across a joint in the row below or above, which locks the wall";break;default:a="reaches across a joint between the parts it presses onto";break}return a}function xb(n,r){switch(r){case 3:return"carries the picture's weight on the wall";case 0:return"reaches across the backing's seams and holds it together";case 1:return"stands on your own plates and may reach across their seams";default:return"reaches across joints in the layer next to it, which locks the frame"}}function X7(n,r,t,a,e){for(var i=x0(),l=r.j();l.k();){var u=l.l();if(u.e11_1!==0){var s=""+(u.c11_1>=0?1:0)+":"+u.a11_1.jj_1,f=i.t1(s),_;if(f==null){var h=V();i.r2(s,h),_=h}else _=f;_.f(u)}}for(var c=V(),d=0,w=i.v1().j();w.k();){var k=w.l(),p=z7(n,k.n(0).a11_1),m=0,b=-1,j=0,B=p.o()-1|0;if(j<=B)do{var y=j;j=j+1|0;var C;n:{var I;if(N(k,R1)?I=k.m():I=!1,I){C=0;break n}for(var q=0,x=k.j();x.k();){var A=x.l();(A.e11_1&1<<y)!==0&&(q=q+1|0,q4(q))}C=q}var M=C;M>b&&(b=M,m=y)}while(j<=B);var P=1<<m,L=0,O=0,R=p.o()-1|0;if(O<=R)do{var F=O;O=O+1|0;var D;if(F===m)D=!0;else{var G;n:{var z;if(N(k,R1)?z=k.m():z=!1,z){G=!0;break n}for(var $=k.j();$.k();){var X=$.l();if(!((X.e11_1&P)===0||(X.e11_1&1<<F)!==0)){G=!1;break n}}G=!0}D=G}D&&(L=L|1<<F)}while(O<=R);for(var W=0,K=k.j();K.k();){var H=K.l();(H.e11_1&P)===0?(H.f11_1=0,H.e11_1=0,H.g11_1=t&&H.c11_1<0?4:2):(H.f11_1&L)!==L?H.f11_1=0:W=W+1|0}if(W>0){var Q=$7(n,k.n(0).a11_1),J=k.n(0).c11_1>=0,Z=W,r1=te(p),n1=V(),t1=r1.v_1,T=r1.w_1;if(t1<=T)do{var a1=t1;t1=t1+1|0,(L&1<<a1)!==0&&n1.f(a1)}while(a1!==T);for(var i1=j1(M1(n1,10)),l1=n1.j();l1.k();){var h1=l1.l(),v1=new ol(p.n(h1).j10_1);i1.f(v1)}c.f(new _l(Q,J,Z,i1))}}for(var p1=r.j();p1.k();){var b1=p1.l();b1.f11_1===0&&b1.e11_1!==0&&b1.g11_1<0&&(d=d+1|0)}var _1=Wb;ms(c,Gn([_1,Ub]));for(var m1=V(),f1=x0(),o1=r.j();o1.k();){var c1=o1.l();if(c1.c11_1<0&&c1.g11_1>=0){var G1=c1.a11_1.jj_1+":"+c1.g11_1,w1=f1.t1(G1),L1;if(w1==null){var N1=V();f1.r2(G1,N1),L1=N1}else L1=w1;L1.f(c1)}}for(var q1=f1.v1(),C1=Xb,k1=new H6(C1),g1=E0(q1,k1).j();g1.k();){var Z1=g1.l(),S1=$7(n,Z1.n(0).a11_1);m1.f(new hl(S1.jj_1+" "+S1.kj_1,Z1.o(),qb(n,Z1.n(0).g11_1,e),Z1.n(0).g11_1))}for(var z1=x0(),s0=V(),r0=r.j();r0.k();){var K1=r0.l();K1.c11_1>=0&&s0.f(K1)}for(var l0=j1(M1(s0,10)),J1=s0.j();J1.k();){var a0=J1.l(),Q1=a0.c11_1;l0.f(Q1)}var e0=r3(n3(l0)).j();n:for(;e0.k();){for(var V1=e0.l(),w0=V(),c0=r.j();c0.k();){var g0=c0.l();g0.c11_1===V1&&w0.f(g0)}for(var B0=w0,u0=V(),S0=B0.j();S0.k();){var k0=S0.l();k0.g11_1>=0&&u0.f(k0)}var v0=u0,f0;r:{var b0;if(N(B0,R1)?b0=B0.m():b0=!1,b0){f0=0;break r}for(var p0=0,g2=B0.j();g2.k();){var Z0=g2.l();Z0.f11_1!==0&&(p0=p0+1|0,q4(p0))}f0=p0}var d0=E(f0,v0.o());if(z1.r2(V1,d0),v0.m())continue n;var R0=$1([3,0,1,2]),A0;r:{for(var G0=R0.j();G0.k();){var U0=G0.l(),N0;t:{var P0;if(N(v0,R1)?P0=v0.m():P0=!1,P0){N0=!1;break t}for(var C2=v0.j();C2.k();){var I2=C2.l();if(I2.g11_1===U0){N0=!0;break t}}N0=!1}if(N0){A0=U0;break r}}throw v2("Collection contains no element matching the predicate.")}var S2=A0,I0;if(!t&&!a){var n2;r:{var D0;if(N(r,R1)?D0=r.m():D0=!1,D0){n2=!0;break r}for(var f2=r.j();f2.k();){var T0=f2.l();if(T0.c11_1>=0&&T0.c11_1!==1){n2=!1;break r}}n2=!0}I0=n2}else I0=!1;var k2=I0,O2=j6(P1().yp(V1,t,a,k2).zb_1,"Frame \xB7 ","");m1.f(new hl(k2?O2:"Frame: "+O2,v0.o(),xb(n,S2),S2))}for(var i2=qr(),$0=qr(),p2=r.j();p2.k();){var H0=p2.l();H0.c11_1<0&&(H0.g11_1>=0?i2.f(H0.d11_1):H0.f11_1!==0&&$0.f(H0.d11_1))}return new D7(c,m1,d,i2,$0,z1,t)}function $7(n,r){var t=Qo(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.jj_1===r.jj_1){a=i;break n}}throw v2("Collection contains no element matching the predicate.")}return a}function Wh(n,r){if(!P1().xp(r))return null;for(var t=V(),a=r.j();a.k();){var e=a.l();e.cp_1!==4&&t.f(e)}var i=new Ae(t),l=Xa(i),u=l.w1(),s=Hb,f=new Xr(s),_=Kb(f),h=new Xr(_),c=mi(u,h),d=c==null?null:c.p1(),w;if(d==null)return null;w=d;var k=w,p=Y().zk_1.t1(k),m;p==null?m=null:m=J0().xr(p);var b=m,j;if(b==null)return null;j=b;for(var B=j,y=P1().lm_1,C=V(),I=y.j();I.k();){var q=I.l(),x=Y().zk_1.t1(q),A;x==null?A=null:A=J0().xr(x);var M=A;M==null||C.f(M)}var P=C;return"The frame is "+B+" here. Any one color works for it. Every frame part is made in: "+r2(P,", ")+"."}function Ab(n,r,t,a){for(var e=j0(),i=0,l=0,u=t.h11_1-1|0,s=t.i11_1-1|0,f=j1(M1(r,10)),_=r.j();_.k();){var h=_.l(),c=P1().s11(h);f.f(c)}for(var d=f,w=r.j(),k=0;w.k();){var p=k;k=k+1|0;for(var m=w.l(),b=d.n(p).j();b.k();){var j=b.l(),B=j.qb(),y=j.rb(),C=Hh(B,y),I=e.t1(C);if(I==null||m.bp_1<I){var q=m.bp_1;e.r2(C,q)}if(m.cp_1!==4){var x=i;i=Math.min(x,B);var A=l;l=Math.min(A,y);var M=u;u=Math.max(M,B);var P=s;s=Math.max(P,y)}}}for(var L=x0(),O=j1(M1(r,10)),R=r.j();R.k();){var F=R.l(),D=F.cp_1;O.f(D)}for(var G=r3(n3(O)).j();G.k();){var z=G.l(),$=0,X=0,W=r.j(),K=0;n:for(;W.k();){var H=K;K=K+1|0;var Q=W.l();if(Q.cp_1!==z)continue n;X=X+1|0;var J=d.n(H),Z;r:{var r1;if(N(J,R1)?r1=J.m():r1=!1,r1){Z=!0;break r}for(var n1=J.j();n1.k();){var t1=n1.l(),T=t1.qb(),a1=t1.rb(),i1=T>i&&T<u&&a1>l&&a1<s,l1,h1=e.t1(Hh(T,a1));(h1??Q.bp_1)<Q.bp_1?l1=!0:l1=Q.bp_1>=a&&T>=0&&a1>=0&&T<t.h11_1&&a1<t.i11_1;var v1=l1;if(!(i1&&v1)){Z=!1;break r}}Z=!0}var p1=Z;p1&&($=$+1|0)}var b1=E($,X);L.r2(z,b1)}return L}function Uh(n,r,t,a,e){for(var i=Ab(n,r,t,a).w1(),l=V(),u=i.j();u.k();){var s=u.l();s.q1().zb_1>0&&l.f(s)}for(var f=j1(M1(l,10)),_=l.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=j6(P1().b12(c,!1,e).zb_1,"Frame \xB7 ",""),k=d.zb_1===d.ac_1?w+" (all "+d.ac_1+" parts)":w+" ("+d.zb_1+" of "+d.ac_1+" parts)";f.f(k)}var p=f;return p.m()?null:P1().xp(r)?"These frame parts end up behind the picture, where nobody sees them once it hangs, so any color you have works: "+r2(p,", ")+".":"The 2x6 plates on the back end up behind the picture, where nobody sees them once it hangs, so any color you have works."}function Mb(n,r){if(r.qi_1.m()||_r().c12(r.li_1.yj_1).o()<2)return null;var t=n.d12(r),a=t.qb(),e=t.rb(),i=r.li_1.yj_1.co()!=null?"baseplate":"backing plate",l=e===1?"The "+i+" is":"The "+e+" "+i+"s are",u,s;return a===e?s=!r.cj_1.m():s=!1,s?u=l+" covered completely, front and sides, so "+(e===1?"it":"they")+" can be any color the plate comes in.":a===e?u=l+" covered from the front and only the thin edge shows, so pick any color you like at the edge.":a>0?u=""+a+" of the "+e+" "+i+"s are covered completely and can be any color. The others show, so their color is part of the picture.":u=(e===1?"The "+i+" shows":"The "+i+"s show")+" between or around the studs, so "+(e===1?"its":"their")+" color is part of the picture.",u}function H6(n){this.e12_1=n}v(H6).ha=function(n,r){return this.e12_1(n,r)},v(H6).compare=function(n,r){return this.ha(n,r)},v(H6).h2=function(){return this.e12_1},v(H6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(H6).hashCode=function(){return I1(this.h2())};function K6(n){this.f12_1=n}v(K6).ha=function(n,r){return this.f12_1(n,r)},v(K6).compare=function(n,r){return this.ha(n,r)},v(K6).h2=function(){return this.f12_1},v(K6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(K6).hashCode=function(){return I1(this.h2())};function Xr(n){this.g12_1=n}v(Xr).ha=function(n,r){return this.g12_1(n,r)},v(Xr).compare=function(n,r){return this.ha(n,r)},v(Xr).h2=function(){return this.g12_1},v(Xr).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Xr).hashCode=function(){return I1(this.h2())};function Pb(n,r){var t=n.t1(r),a;if(t==null){var e=n.o();n.r2(r,e),a=e}else a=t;return a}function cl(n,r,t,a){return(r+16|0)<<21|(t+16|0)<<10|Pb(n,a)}function Xh(n,r,t,a,e,i,l,u,s,f){for(var _=0,h=s.o(),c=new Int32Array(h);_<h;){var d=_,w=s.n(d),k=w.qb(),p=w.rb(),m=f?u.p11_1.bp_1+W7(er(),u.p11_1.vo_1)|0:u.p11_1.bp_1,b=(f?n:r).t1(cl(l,k,p,m)),j;if(b!=null){var B;if(t.n(b).r11_1){var y=a._v;a._v=y+1|0,B=y}else B=b;j=B}else if(m===(f?8:e)){var C=i.o11(k,p);j=C<0?-1:536870912+C|0}else j=-1;c[d]=j,_=_+1|0}return c}function Sb(n){return function(r){return n.n(r).p11_1.vo_1.pj_1?1:0}}function Rb(n){return function(r){return-n.n(r).p11_1.cp_1|0}}function Tb(n){return n}function Lb(n){return n.ac_1}function Fb(n){return n.zb_1}function Ob(n){return n.zb_1}function Nb(n){return n.ac_1}function $h(n,r,t,a,e,i,l){var u=l?n.t1(i.x11_1+W7(er(),i.t11_1)|0):r.t1(i.x11_1),s;if(u==null){for(var f=0,_=i.w11_1,h=new Int32Array(_);f<_;)h[f]=-1,f=f+1|0;return h}else s=u;for(var c=s,d=0,w=i.w11_1,k=new Int32Array(w);d<w;){var p=d,m=c[(i.v11_1-t|0)+p|0],b;if(m<0)b=-1;else if(a.n(m).a12_1){var j=e._v;e._v=j+1|0,b=j}else b=m;k[p]=b,d=d+1|0}return k}function Db(n){return function(r){return n.n(r).t11_1.pj_1?1:0}}function zb(n){return function(r){return-n.n(r).x11_1|0}}function Gb(n){return n}function Wb(n){return n.rz_1?1:0}function Ub(n){return n.qz_1.y1_1}function Xb(n,r){var t=$7(er(),n.n(0).a11_1).y1_1,a=$7(er(),r.n(0).a11_1).y1_1;return i0(t,a)}function $b(n,r){var t=n.ac_1,a=r.ac_1;return i0(t,a)}function H7(n){return(g(n.oh_1,299)+g(n.ph_1,587)|0)+g(n.qh_1,114)|0}function Ae(n){this.h12_1=n}v(Ae).p2=function(){return this.h12_1.j()},v(Ae).rq=function(n){return n.wo_1},v(Ae).q2=function(n){return this.rq(n)};function Hb(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function Kb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=i0(i,l)}return e}}function Hh(n,r){return(n+16|0)<<12|(r+16|0)}function J6(){dl=this,this.m10_1=0,this.n10_1=1,this.o10_1=2,this.p10_1=3,this.q10_1=4,this.r10_1=new qe(1,$1([E(1,F6()),E(2,Hn()),E(4,ge()),E(6,q5()),E(8,I5())])),this.s10_1=new qe(2,$1([E(2,d7()),E(3,C5()),E(4,g3()),E(6,me()),E(8,p7()),E(12,p5()),E(16,k5())])),this.t10_1=new qe(1,$1([E(1,Q3()),E(2,j7()),E(4,E5()),E(6,y5()),E(8,j5())])),this.u10_1=new qe(1,$1([E(1,ke()),E(2,w7()),E(3,O6()),E(4,pe()),E(6,m5()),E(8,m7())])),this.v10_1=$1([this.r10_1,this.s10_1,this.t10_1,this.u10_1]),this.w10_1=$1([new ga($1([j7(),Q3()]),new Int32Array(0),!1),new ga($1([Q3(),Q3(),Q3()]),new Int32Array(0),!1)]),this.x10_1=536870912,this.y10_1=1073741824,this.z10_1=8}v(J6).i12=function(n){var r=n.li_1.xj_1.equals(E2());if(r)return X7(this,Ib(this,n),!0,!1,n.li_1.yj_1);for(var t=La(n.qi_1),a=t==null?null:t.io_1,e=a==null?null:a.mj_1,i=n.qi_1,l=j1(M1(i,10)),u=i.j();u.k();){var s=u.l(),f=new Int32Array([s.ko_1,s.lo_1,s.mo_1,s.no_1]);l.f(f)}var _=new ka(l,n.mi_1,n.ni_1,e),h=V(),c=7,d=n.pi_1.j();n:for(;d.k();){var w=d.l(),k=z7(this,w.io_1);if(k.m())continue n;for(var p=0,m=g(w.mo_1,w.no_1),b=new Int32Array(m);p<m;){var j=p,B=_.o11(w.ko_1+(j%w.mo_1|0)|0,w.lo_1+(j/w.mo_1|0)|0);b[j]=B<0?-1:536870912+B|0,p=p+1|0}var y=b,C=new G7(w.io_1,w.jo_1.eh_1,-1,w.ho_1);pa(this,y)===1?(C.e11_1=c,C.f11_1=xe(this,w.io_1,w.jo_1.eh_1,k,c)):C.g11_1=_.j11_1?0:1,h.f(C)}var I=n.li_1.yj_1.equals(sn())?40:16;return h.p(zh(this,n.cj_1,_,I)),X7(this,h,!1,n.li_1.yj_1.co()!=null,n.li_1.yj_1)},v(J6).j12=function(n,r,t,a,e,i){if(a){for(var l=j1(M1(n,10)),u=n.j();u.k();){var s=u.l(),f=new U7(s.vo_1,s.wo_1,s.xo_1,s.zo_1,s.bp_1,s.cp_1,-1);l.f(f)}return X7(this,Gh(this,l),!0,!1,null)}return X7(this,zh(this,n,new ka(i,r,t,null),16),!1,e,null)},v(J6).k12=function(n){var r=V();r.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),r.f("To change a color, change it everywhere: every part with that color number, on every page. Then the picture stays in one piece.");for(var t=n.wi_1.w1(),a=V(),e=t.j();e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=Y().zk_1.t1(l),f;s==null?f=null:f=E(s,u);var _=f;_==null||a.f(_)}var h=$b,c=new K6(h),d=E0(a,c);if(d.o()>=2){var w;n:{var k=d.j();if(!k.k())throw e2();var p=k.l();if(!k.k()){w=p;break n}var m=p,b=H7(m.zb_1);do{var j=k.l(),B=H7(j.zb_1);u2(b,B)<0&&(p=j,b=B)}while(k.k());w=p}var y=w,C;n:{var I=d.j();if(!I.k())throw e2();var q=I.l();if(!I.k()){C=q;break n}var x=q,A=H7(x.zb_1);do{var M=I.l(),P=H7(M.zb_1);u2(A,P)>0&&(q=M,A=P)}while(I.k());C=q}var L=C;y.ac_1!==L.ac_1&&r.f("This picture runs from "+J0().xr(y.zb_1)+" (No. "+y.ac_1+"), its lightest color, to "+(J0().xr(L.zb_1)+" (No. "+L.ac_1+"), its darkest. When you swap, put a light color where a ")+"light one was and a dark one where a dark one was: light next to dark is what keeps the picture clear.")}var O=n.li_1.xj_1.equals(E2()),R=Wh(this,n.cj_1);if(R==null||r.f(R),O)return r;for(var F=La(n.qi_1),D=F==null?null:F.io_1,G=D==null?null:D.mj_1,z=n.qi_1,$=j1(M1(z,10)),X=z.j();X.k();){var W=X.l(),K=new Int32Array([W.ko_1,W.lo_1,W.mo_1,W.no_1]);$.f(K)}var H=new ka($,n.mi_1,n.ni_1,G),Q=n.li_1.yj_1.equals(sn())?40:16,J=Uh(this,n.cj_1,H,Q,n.li_1.yj_1.co()!=null);J==null||r.f(J);var Z=Mb(this,n);return Z==null||r.f(Z),r},v(J6).l12=function(n,r,t,a,e,i){var l=V(),u=Wh(this,n);if(u==null||l.f(u),!a){var s=Uh(this,n,new ka(i,r,t,null),16,e);s==null||l.f(s)}return l.m()&&l.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),l},v(J6).d12=function(n){for(var r=n.mi_1,t=n.ni_1,a=Er(g(r,t)),e=n.pi_1.j();e.k();){var i=e.l();if(!y0().m12(i.io_1,n.li_1)){var l=0,u=i.no_1;if(l<u)do{var s=l;l=l+1|0;var f=0,_=i.mo_1;if(f<_)do{var h=f;f=f+1|0,a[(g(i.lo_1+s|0,r)+i.ko_1|0)+h|0]=!0}while(f<_)}while(l<u)}}for(var c=qr(),d=n.cj_1.j();d.k();){var w=d.l();if(w.bp_1<=0)for(var k=P1().s11(w).j();k.k();){var p=k.l(),m=p.qb(),b=p.rb();c.f((m+16|0)<<12|(b+16|0))}}for(var j=0,B=n.qi_1.j();B.k();){var y=B.l(),C=!0,I=y.lo_1,q=y.lo_1+y.io_1.nj_1|0;if(I<q)n:do{var x=I;I=I+1|0;var A=y.ko_1,M=y.ko_1+y.io_1.mj_1|0;if(A<M)do{var P=A;A=A+1|0;var L=P<r&&x<t&&a[g(x,r)+P|0]||c.r((P+16|0)<<12|(x+16|0));if(!L){C=!1;break n}}while(A<M)}while(I<q);C&&(j=j+1|0)}return E(j,n.qi_1.o())};var dl;function er(){return dl==null&&new J6,dl}function wl(){return $6(),Rh}function Jb(){return $6(),Th}function Yb(){return $6(),Lh}function Kh(){return $6(),Fh}function Me(n,r,t){j8(n,this),_0(this,Me),this.n12_1=r,this.o12_1=t}function gl(n,r,t,a){this.p12_1=n,this.q12_1=r,this.r12_1=t,this.s12_1=a}v(gl).t12=function(){return m0(this.s12_1-this.r12_1|0,0)};function Jh(n,r,t,a){this.u12_1=n,this.v12_1=r,this.w12_1=t,this.x12_1=a}function Yh(n,r,t,a,e,i,l,u,s,f,_){this.y12_1=n,this.z12_1=r,this.a13_1=t,this.b13_1=a,this.c13_1=e,this.d13_1=i,this.e13_1=l,this.f13_1=u,this.g13_1=s,this.h13_1=f,this.i13_1=_}function Zh(n,r,t,a,e){this.j13_1=n,this.k13_1=r,this.l13_1=t,this.m13_1=a,this.n13_1=e}function kl(n,r,t){this.el_1=n,this.fl_1=r,this.gl_1=t}function Zb(n,r,t,a,e,i){var l=i.jk_1,u=Yi(I3.p13(l).q13(l.ll_1));if(!e&&a>0){var s=l.hl_1.ox_1,f=u.t1(l.hl_1.ox_1),_=(f??0)-a|0;u.r2(s,_)}for(var h=u.w1(),c=V(),d=h.j();d.k();){var w=d.l(),k;if(w.q1()>0){var p=Y().zk_1,m=w.p1();k=(N(p,o0)?p:d1()).r1(m)}else k=!1;k&&c.f(w)}for(var b=Vb,j=new Y6(b),B=E0(c,j),y=0,C=B.o(),I=new Int32Array(C);y<C;){var q=y;I[q]=B.n(q).p1(),y=y+1|0}for(var x=I,A=0,M=B.o(),P=new Int32Array(M);A<M;){var L=A;P[L]=B.n(L).q1(),A=A+1|0}for(var O=P,R=Z7.s13(r,t.dx_1,t.ex_1,x,O,i.dk_1),F=0,D=R.length,G=new Int32Array(D);F<D;){var z=F;G[z]=x[R[z]],F=F+1|0}return G}function Qb(n,r,t){for(var a=a6.u13(),e=Yi(t),i=r.jl_1.w1(),l=ej,u=new Z6(l),s=E0(i,u),f=V(),_=s.j();_.k();){var h=_.l(),c;n:{var d=h.p1(),w=h.q1(),k=a.y13_1.t1(d),p;if(k==null){c=null;break n}else p=k;for(var m=p,b=0,j=0;(j+3|0)<m.j14_1.length;){var B=a.v13_1.n(m.j14_1[j]),y=B.m14_1;if(y!=null){var C=new C3(y,a.w13_1.n(m.j14_1[j+1|0]).q14_1),I=g(m.j14_1[j+2|0]+(r.kl_1?m.j14_1[j+3|0]:0)|0,w),q=e.t1(C),x=q??0,A=Math.min(I,x);if(A>0){var M=x-A|0;e.r2(C,M),b=b+A|0}}j=j+4|0}c=new Jh(m.b14_1,m.c14_1,w,b)}var P=c;P==null||f.f(P)}return f}function Y6(n){this.u14_1=n}v(Y6).ha=function(n,r){return this.u14_1(n,r)},v(Y6).compare=function(n,r){return this.ha(n,r)},v(Y6).h2=function(){return this.u14_1},v(Y6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Y6).hashCode=function(){return I1(this.h2())};function ir(n){this.v14_1=n}v(ir).ha=function(n,r){return this.v14_1(n,r)},v(ir).compare=function(n,r){return this.ha(n,r)},v(ir).h2=function(){return this.v14_1},v(ir).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ir).hashCode=function(){return I1(this.h2())};function Z6(n){this.w14_1=n}v(Z6).ha=function(n,r){return this.w14_1(n,r)},v(Z6).compare=function(n,r){return this.ha(n,r)},v(Z6).h2=function(){return this.w14_1},v(Z6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Z6).hashCode=function(){return I1(this.h2())};function pl(n){var r=n*1e3;return L0(r)/1e3}function Vb(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function Qh(n,r,t,a){for(var e=n.ll_1.zx_1.j();e.k();){var i=e.l(),l=new C3(i,a),u=r.t1(l),s;if(u==null){var f=t.ip(i,a);r.r2(l,f),s=f}else s=u;var _=s;if(_>0){var h=_-1|0;return r.r2(l,h),i}}return J2(n.ll_1.zx_1)}function nj(n,r){var t=r.s12_1,a=n.s12_1;return i0(t,a)}function rj(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.p12_1.y1_1,l=t.p12_1.y1_1;e=i0(i,l)}return e}}function tj(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.q12_1.eh_1,l=t.q12_1.eh_1;e=i0(i,l)}return e}}function aj(n){return n.jj_1}function ej(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function Y4(){this.ji_1=11}v(Y4).x14=function(n){return n.xj_1.equals(E2())?rl():n.jk_1.hl_1.jx_1},v(Y4).xq=function(n){return n.jk_1.ey()?n.km(o,o,o,nr(),n.yj_1.equals(be())?Cn():n.yj_1):n},v(Y4).y14=function(n,r,t,a,e){var i=I3.p13(n),l=i.z14(n.ll_1),u=n.hl_1.wl()?n.hl_1.sx(r,t,a,e):new vn(0,0,r,t),s=n.hl_1.wl()&&n.hl_1.jx_1.equals(Ce()),f=s?0:g(r,t)-u.fx()|0,_;if(f>0){var h=i.q13(n.ll_1).t1(n.hl_1.ox_1);_=h??0}else _=0;var c=_,d=u.fx()+f|0;return new Zh(d<=l&&f<=c,d,l,f,c)},v(Y4).a15=function(n,r,t,a,e){var i=r>=t,l=i?t/r:r/t,u=I3.p13(n).z14(n.ll_1),s=n.hl_1.wl()&&n.hl_1.jx_1.equals(Ce()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=F1(L0(_*l),16,1024),c=i?E(_,h):E(h,_),d=c.qb(),w=c.rb();if(!s&&g(d,w)>u)continue n;if(this.y14(n,d,w,a,e).j13_1)return E(d,w)}while(16<=f);return null},v(Y4).b15=function(n,r,t,a,e){var i=this.y14(n,r,t,a,e);if(i.j13_1)return null;var l;if(i.m13_1>i.n13_1){var u=Y().zk_1.t1(n.hl_1.ox_1),s=u==null?null:u.fh_1,f=s??"that color";l="The border needs "+i.m13_1+" "+f+" pieces, but your sets have "+i.n13_1+"."}else l=""+r+" x "+t+" needs "+i.k13_1+" pieces, but your sets have "+i.l13_1+" usable 1x1 pieces.";return l},v(Y4).c15=function(n){return n.ey()?I3.p13(n).q13(n.ll_1):null},v(Y4).sq=function(n,r){var t=this.xq(r),a=F1(t.uj_1,16,1024),e=F1(t.vj_1,16,1024),i=t.jk_1,l=t.xj_1.equals(E2());if(i.ey()){var u=this.b15(i,a,e,n.on_1,n.pn_1);if(u!=null){var s=R4.a15(i,a,e,n.on_1,n.pn_1),f=s==null?null:s.zb_1;throw new Me(u,f,s==null?null:s.ac_1)}}var _=i.hl_1.wl()?i.hl_1.rx(a,e,n.on_1,n.pn_1,l):new vn(0,0,a,e),h=new Int32Array(g(n.on_1,n.pn_1));if(n.rn(h,0,n.on_1,0,0,n.on_1,n.pn_1),i.fy()){var c=ca,d=h,w=_.dx_1,k=_.ex_1,p=Math.max(w,k);h=c.yy(d,n.on_1,n.pn_1,i.ml_1,i.nl_1,p)}for(var m=this.d15(h,n.on_1,n.pn_1,_.dx_1,_.ex_1,t,l),b=i.hl_1.wl()&&this.x14(t).equals(Ce()),j=b?11:i.hl_1.ox_1,B=i.ey()?Zb(this,m,_,g(a,e)-_.fx()|0,b,t):l4.tq(c3.wq(Z7.e15(m,_.dx_1,_.ex_1,c3.vq(t),t.ek_1,t.dk_1),_.dx_1,_.ex_1,t),_.dx_1,_.ex_1,i.vl_1),y=0,C=g(a,e),I=new Int32Array(C);y<C;)I[y]=j,y=y+1|0;var q=I,x=0,A=_.ex_1;if(x<A)do{var M=x;x=x+1|0;var P=g(_.cx_1+M|0,a)+_.bx_1|0,L=g(M,_.dx_1),O=g(M+1|0,_.dx_1),R=B;j2(R,q,P,L,O)}while(x<A);var F=i.hl_1.wl()?i.by(i.hl_1.ux(o,o,o,o,o,o,o,_)):i;return c3.uq(q,t.km(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,F))},v(Y4).d15=function(n,r,t,a,e,i,l){var u=l?a*5/(e*6):a/e,s=r/t,f,_,h,c;s>u?(_=t,f=F1(L0(t*u),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=F1(L0(r/u),1,t),h=0,c=(t-_|0)/2|0);var d=pl(i.gk_1)*255,w=pl(i.hk_1),k=pl(i.ik_1),p=new Int32Array(g(g(a,e),3)),m=0;if(m<e)do{var b=m;m=m+1|0;var j=F1(g(b,_)/e|0,0,_-1|0),B=j+1|0,y=g(b+1|0,_)/e|0,C=Math.max(B,y),I=m2(C,_),q=0;if(q<a)do{var x=q;q=q+1|0;for(var A=F1(g(x,f)/a|0,0,f-1|0),M=A+1|0,P=g(x+1|0,f)/a|0,L=Math.max(M,P),O=m2(L,f),R=new e1(0,0),F=new e1(0,0),D=new e1(0,0),G=0,z=(I-j|0)/6|0,$=Math.max(1,z),X=(O-A|0)/6|0,W=Math.max(1,X),K=j;K<I;){for(var H=A;H<O;){var Q=n[(g(c+K|0,r)+h|0)+H|0],J=R,Z=Q>>16&255;R=V2(J,C0(Z));var r1=F,n1=Q>>8&255;F=V2(r1,C0(n1));var t1=D,T=Q&255;D=V2(t1,C0(T)),G=G+1|0,H=H+W|0}K=K+$|0}var a1=(G4(R)/G-128)*w+128+d,i1=(G4(F)/G-128)*w+128+d,l1=(G4(D)/G-128)*w+128+d,h1=.299*a1+.587*i1+.114*l1;a1=h1+(a1-h1)*k,i1=h1+(i1-h1)*k,l1=h1+(l1-h1)*k;var v1=g(g(b,a)+x|0,3);p[v1]=F1(L0(a1),0,255),p[v1+1|0]=F1(L0(i1),0,255),p[v1+2|0]=F1(L0(l1),0,255)}while(q<a)}while(m<e);return p},v(Y4).fn=function(n,r,t,a,e){var i=a.jk_1,l=i.hl_1.wl()&&this.x14(a).equals(Ce());if(!l&&!i.ey()&&e==null)return null;var u=i.hl_1.qx_1,s=u??(i.hl_1.wl()?i.hl_1.sx(r,t,r,t):new vn(0,0,r,t)),f;if(l||e!=null){for(var _=0,h=g(r,t),c=Er(h);_<h;){var d=_,w;l&&!s.gx(d%r|0,d/r|0)?w=!0:w=(e==null?null:e[d])===!0,c[d]=w,_=_+1|0}f=c}else f=null;var k=f;if(!i.ey())return new kl(k,null,null);var p=I3.p13(i),m=g(r,t),b=Array(m),j=j0(),B=0,y=n.length-1|0;if(B<=y)do{var C=B;B=B+1|0;var I;(k==null?null:k[C])!==!0?I=!s.gx(C%r|0,C/r|0):I=!1,I&&(b[C]=Qh(i,j,p,n[C]))}while(B<=y);var q=0,x=(t+15|0)/16|0;if(q<x)do{var A=q;q=q+1|0;var M=0,P=(r+15|0)/16|0;if(M<P)do{var L=M;M=M+1|0;var O=g(A,16),R=g(A,16)+16|0,F=Math.min(t,R);if(O<F)do{var D=O;O=O+1|0;var G=g(L,16),z=g(L,16)+16|0,$=Math.min(r,z);if(G<$)do{var X=G;G=G+1|0;var W=g(D,r)+X|0,K;(k==null?null:k[W])!==!0?K=b[W]==null:K=!1,K&&(b[W]=Qh(i,j,p,n[W]))}while(G<$)}while(O<F)}while(M<P)}while(q<x);return new kl(k,b,p)},v(Y4).dl=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.fn(n,r,t,a,e):i.fn.call(this,n,r,t,a,e)},v(Y4).hn=function(n,r,t){for(var a=n.ll_1,e=m0(M1(t,10),16),i=mn(e),l=t.j();l.k();){var u=l.l(),s=E(new C3(u.pg_1,u.qg_1.eh_1),u.rg_1);i.r2(s.zb_1,s.ac_1)}for(var f=i,_=r.gp_1.u1(),h=V(),c=_.j();c.k();){var d=c.l();a.zx_1.r(d.f15_1)&&h.f(d)}for(var w=h,k=f.u1(),p=V(),m=k.j();m.k();){var b=m.l();a.zx_1.r(b.f15_1)&&p.f(b)}for(var j=u6(Y2(w,p)),B=V(),y=j.j();y.k();){var C=y.l(),I=Y().zk_1.t1(C.g15_1),q;if(I==null)q=null;else{var x=r.ip(C.f15_1,C.g15_1),A=f.t1(C);q=new gl(C.f15_1,I,x,A??0)}var M=q;M==null||B.f(M)}for(var P=B,L=nj,O=new ir(L),R=rj(O),F=new ir(R),D=tj(F),G=new ir(D),z=E0(P,G),$=0,X=t.j();X.k();){var W=X.l(),K=$;$=K+m0(W.rg_1-W.bh_1|0,0)|0}for(var H=$,Q=V(),J=z.j();J.k();){var Z=J.l();Z.s12_1>0&&Q.f(Z)}for(var r1=j1(M1(Q,10)),n1=Q.j();n1.k();){var t1=n1.l(),T=t1.p12_1;r1.f(T)}for(var a1=u6(r1),i1=V(),l1=z.j();l1.k();){var h1=l1.l();h1.p12_1.equals(ea())&&i1.f(h1)}for(var v1=0,p1=i1.j();p1.k();){var b1=p1.l(),_1=v1,m1=r.hp_1.t1(b1.q12_1.eh_1),f1=m1??0;v1=_1+F1(b1.s12_1-(b1.r12_1-f1|0)|0,0,f1)|0}var o1=v1,c1=V();a1.o()>1&&c1.f("This build mixes "+r2(a1,", ",o,o,o,o,aj)+". Their shapes and shine differ, so choose a single stud style for a more even look."),o1>0&&c1.f(""+o1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.kl_1&&c1.f("Spare parts are included. Sets ship only a few of each, and not every set has them."),H>0&&c1.f(""+H+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var G1=c1.y3(),w1=0,L1=z.j();L1.k();){var N1=L1.l(),q1=w1;w1=q1+N1.s12_1|0}for(var C1=w1,k1=0,g1=z.j();g1.k();){var Z1=g1.l(),S1=k1;k1=S1+Z1.r12_1|0}for(var z1=k1,s0=0,r0=z.j();r0.k();){var K1=r0.l(),l0=s0;s0=l0+K1.t12()|0}for(var J1=s0,a0=0,Q1=t.j();Q1.k();){var e0=Q1.l(),V1=a0;a0=V1+e0.wg_1}for(var w0=a0,c0=0,g0=t.j();g0.k();){var B0=g0.l(),u0=c0;c0=u0+B0.xg_1}for(var S0=c0,k0=0,v0=t.j();v0.k();){var f0=v0.l(),b0=k0;k0=b0+f0.ug_1*f0.bh_1}var p0=k0;return new Yh(z,C1,z1,J1,w0,S0,p0,a1,o1,Qb(this,n,f),G1)},v(Y4).ki=function(n){if(n.xi_1==null)return n;for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,l;if(i<=0)l=null;else{var u=e.ug_1*i,s=e.vg_1*i;l=e.su(o,o,i,o,o,o,o,u,s,o,o,o,0)}var f=l;f==null||t.f(f)}var _=t;return n.cv(o,o,o,o,o,o,o,o,o,_)};var R4;function UI(){return R4}function ij(n,r,t,a,e,i,l,u,s,f,_){var h=_.length,c=new Int32Array(g(h,a)),d=0,w=e.length-1|0;if(d<=w)do{var k=d;d=d+1|0;var p=g(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(d<=w);var m=0;if(m<h)do{var b=m;m=m+1|0;var j=1;if(j<a)do{var B=j;j=j+1|0;var y=g(b,a)+B|0;c[y]=c[y]+c[(g(b,a)+B|0)-1|0]|0}while(j<a)}while(m<h);for(var C=0,I=new Int32Array(h);C<h;){var q=C,x=l[q]/25|0;I[q]=Math.max(2,x),C=C+1|0}for(var A=I,M=0,P=r.length,L=new Int32Array(P);M<P;){var O=M;L[O]=g(r[O],16),M=M+1|0}for(var R=L,F=l.slice(),D=new Int32Array(h),G=new Int32Array(e.length),z=0,$=Array(h);z<h;){var X=z;$[X]=$2(Y().zk_1,_[X]),z=z+1|0}var W=$,K=0;if(K<a)do{var H=K;K=K+1|0;var Q=0;if(Q<t)do{var J=Q;Q=Q+1|0;var Z=g(H,t)+J|0,r1=F1((R[g(Z,3)]+8|0)>>4,0,255),n1=F1((R[g(Z,3)+1|0]+8|0)>>4,0,255),t1=F1((R[g(Z,3)+2|0]+8|0)>>4,0,255),T=Z3(r1,n1,t1),a1=T[0]*32,i1=L0(a1),l1=T[1]*32,h1=L0(l1),v1=T[2]*32,p1=L0(v1),b1=-1,_1=2147483647,m1=-1,f1=2147483647,o1=0;if(o1<h)n:do{var c1=o1;if(o1=o1+1|0,F[c1]<=0)continue n;var G1=i1-u[c1]|0,w1=h1-s[c1]|0,L1=p1-f[c1]|0,N1=((g(G1,G1)+g(w1,w1)|0)+g(L1,L1)|0)+i[c1]|0;N1<f1&&(f1=N1,m1=c1),D[c1]<(c[g(c1,a)+H|0]+A[c1]|0)&&N1<_1&&(_1=N1,b1=c1)}while(o1<h);var q1=b1>=0?b1:m1;G[Z]=q1,F[q1]=F[q1]-1|0,D[q1]=D[q1]+1|0;var C1=g(g(r1-W[q1].oh_1|0,16),58)/100|0,k1=g(g(n1-W[q1].ph_1|0,16),58)/100|0,g1=g(g(t1-W[q1].qh_1|0,16),58)/100|0;J7(t,a,R,C1,k1,g1,J+1|0,H,7),J7(t,a,R,C1,k1,g1,J-1|0,H+1|0,3),J7(t,a,R,C1,k1,g1,J,H+1|0,5),J7(t,a,R,C1,k1,g1,J+1|0,H+1|0,1)}while(Q<t)}while(K<a);return G}function $r(n,r,t,a,e,i,l,u){var s=n[l]-r[u]|0,f=t[l]-a[u]|0,_=e[l]-i[u]|0;return(g(s,s)+g(f,f)|0)+g(_,_)|0}function lj(n){return function(r){return n[r]}}function uj(n){return n}function K7(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return U;var f=g(g(u,n)+l|0,3);t[f]=F1(t[f]+(g(a,s)/16|0)|0,0,4080),t[f+1|0]=F1(t[f+1|0]+(g(e,s)/16|0)|0,0,4080),t[f+2|0]=F1(t[f+2|0]+(g(i,s)/16|0)|0,0,4080)}function J7(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return U;var f=g(g(u,n)+l|0,3);t[f]=F1(t[f]+(g(a,s)/16|0)|0,0,4080),t[f+1|0]=F1(t[f+1|0]+(g(e,s)/16|0)|0,0,4080),t[f+2|0]=F1(t[f+2|0]+(g(i,s)/16|0)|0,0,4080)}function Y7(){this.r13_1=32}v(Y7).s13=function(n,r,t,a,e,i){var l=g(r,t),u=a.length;if(!(u>0&&kd(e)>=l)){var s="Not enough pieces";throw E1(u1(s))}var f=new Int32Array(u),_=new Int32Array(u),h=new Int32Array(u),c=0;if(c<u)do{var d=c;c=c+1|0;var w=$2(Y().zk_1,a[d]),k=Z3(w.oh_1,w.ph_1,w.qh_1),p=k[0]*32;f[d]=L0(p);var m=k[1]*32;_[d]=L0(m);var b=k[2]*32;h[d]=L0(b)}while(c<u);var j=new Int32Array(l),B=new Int32Array(l),y=new Int32Array(l),C=0;if(C<l)do{var I=C;C=C+1|0;var q=Z3(n[g(I,3)],n[g(I,3)+1|0],n[g(I,3)+2|0]),x=q[0]*32;j[I]=L0(x);var A=q[1]*32;B[I]=L0(A);var M=q[2]*32;y[I]=L0(M)}while(C<l);var P=new Int32Array(u),L=new Int32Array(l),O=new Int32Array(l),R=new Int32Array(u),F=0;if(F<48)do{var D=F;F=F+1|0,zw(R,0);var G=0;if(G<l)do{var z=G;G=G+1|0;var $=-1,X=2147483647,W=2147483647,K=0;if(K<u)do{var H=K;K=K+1|0;var Q=$r(j,f,B,_,y,h,z,H)+P[H]|0;Q<X?(W=X,X=Q,$=H):Q<W&&(W=Q)}while(K<u);L[z]=$,O[z]=W===2147483647?536870911:W-X|0;var J=$;R[J]=R[J]+1|0}while(G<l);var Z=!1,r1=0;if(r1<u)r:do{var n1=r1;r1=r1+1|0;var t1=R[n1]-e[n1]|0;if(t1<=0)continue r;Z=!0;var T=new Int32Array(R[n1]),a1=0,i1=0;if(i1<l)do{var l1=i1;if(i1=i1+1|0,L[l1]===n1){var h1=a1;a1=h1+1|0,T[h1]=O[l1]}}while(i1<l);Ww(T),P[n1]=m2((P[n1]+m2(T[t1-1|0],16777216)|0)+1|0,268435456)}while(r1<u)}while(Z&&F<48);var v1=0;if(v1<u)n:do{var p1=v1;if(v1=v1+1|0,R[p1]<=e[p1])continue n;var b1=z4(0,l),_1=V(),m1=b1.v_1,f1=b1.w_1;if(m1<=f1)do{var o1=m1;m1=m1+1|0,L[o1]===p1&&_1.f(o1)}while(o1!==f1);var c1=_1,G1=lj(O),w1=E0(c1,Gn([G1,uj])),L1=w1.j();r:for(;L1.k();){var N1=L1.l();if(R[p1]<=e[p1])break r;var q1=-1,C1=2147483647,k1=0;if(k1<u)do{var g1=k1;if(k1=k1+1|0,g1!==p1&&R[g1]<e[g1]){var Z1=$r(j,f,B,_,y,h,N1,g1);Z1<C1&&(C1=Z1,q1=g1)}}while(k1<u);L[N1]=q1,R[p1]=R[p1]-1|0;var S1=q1;R[S1]=R[S1]+1|0}}while(v1<u);if(i)return ij(this,n,r,t,L,P,e,f,_,h,a);var z1=0;if(z1<2)do{var s0=z1;z1=z1+1|0;var r0=0;if(r0<l)do{var K1=r0;r0=r0+1|0;var l0=$r(j,f,B,_,y,h,K1,L[K1]),J1=L[K1],a0=l0,Q1=0;if(Q1<u)do{var e0=Q1;if(Q1=Q1+1|0,R[e0]<e[e0]){var V1=$r(j,f,B,_,y,h,K1,e0);V1<a0&&(a0=V1,J1=e0)}}while(Q1<u);if(J1!==L[K1]){var w0=L[K1];R[w0]=R[w0]-1|0;var c0=J1;R[c0]=R[c0]+1|0,L[K1]=J1}}while(r0<l)}while(z1<2);var g0=49734321,B0=g(l,6),u0=0;if(u0<B0)do{var S0=u0;u0=u0+1|0,g0=g(g0,1103515245)+12345|0;var k0=((g0>>>8|0)&1048575)%l|0;g0=g(g0,1103515245)+12345|0;var v0=((g0>>>8|0)&1048575)%l|0,f0=L[k0],b0=L[v0];f0!==b0&&($r(j,f,B,_,y,h,k0,b0)+$r(j,f,B,_,y,h,v0,f0)|0)<($r(j,f,B,_,y,h,k0,f0)+$r(j,f,B,_,y,h,v0,b0)|0)&&(L[k0]=b0,L[v0]=f0)}while(u0<B0);return L},v(Y7).e15=function(n,r,t,a,e,i){for(var l=a.o(),u=new Int32Array(l),s=new Int32Array(l),f=new Int32Array(l),_=0,h=new Float64Array(l);_<l;){var c=_,d;if(!e.equals(C7()))d=0;else{var w;switch(a.n(c).hh_1.y1_1){case 0:w=0;break;case 1:w=4.8;break;case 2:w=14.5;break;default:Tn();break}d=w}h[c]=d,_=_+1|0}var k=h,p=0;if(p<l)do{var m=p;p=p+1|0;var b=Z3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),j=b[0]*32;u[m]=L0(j);var B=b[1]*32;s[m]=L0(B);var y=b[2]*32;f[m]=L0(y)}while(p<l);for(var C=0,I=n.length,q=new Int32Array(I);C<I;){var x=C;q[x]=g(n[x],16),C=C+1|0}var A=q,M=new Int32Array(g(r,t)),P=0;if(P<t)do{var L=P;P=P+1|0;var O=0;if(O<r)n:do{var R=O;O=O+1|0;var F=g(L,r)+R|0,D=F1((A[g(F,3)]+8|0)>>4,0,255),G=F1((A[g(F,3)+1|0]+8|0)>>4,0,255),z=F1((A[g(F,3)+2|0]+8|0)>>4,0,255),$=Z3(D,G,z),X=$[0]*32,W=L0(X),K=$[1]*32,H=L0(K),Q=$[2]*32,J=L0(Q),Z=0,r1=17976931348623157e292,n1=0;if(n1<l)do{var t1=n1;n1=n1+1|0;var T=W-u[t1]|0,a1=H-s[t1]|0,i1=J-f[t1]|0,l1=(g(T,T)+g(a1,a1)|0)+g(i1,i1)|0,h1=Math.sqrt(l1)/32+k[t1];h1<r1&&(r1=h1,Z=t1)}while(n1<l);if(M[F]=a.n(Z).eh_1,!i)continue n;var v1=g(g(D-a.n(Z).oh_1|0,16),58)/100|0,p1=g(g(G-a.n(Z).ph_1|0,16),58)/100|0,b1=g(g(z-a.n(Z).qh_1|0,16),58)/100|0;K7(r,t,A,v1,p1,b1,R+1|0,L,7),K7(r,t,A,v1,p1,b1,R-1|0,L+1|0,3),K7(r,t,A,v1,p1,b1,R,L+1|0,5),K7(r,t,A,v1,p1,b1,R+1|0,L+1|0,1)}while(O<r)}while(P<t);return M};var Z7;function XI(){return Z7}function ml(){}v(ml).h15=function(){return r2($1([`0 FILE 3811.dat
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
`]),"")};var bl;function $I(){return bl}function Q7(n,r,t,a,e,i,l,u){u=u===o?0:u,this.i15_1=n,this.j15_1=r,this.k15_1=t,this.l15_1=a,this.m15_1=e,this.n15_1=i,this.o15_1=l,this.p15_1=u}function Vh(n,r,t){this.q15_1=n,this.r15_1=r,this.s15_1=t}function nc(n,r){this.t15_1=n,this.u15_1=r}function rc(n,r,t,a,e,i){this.v15_1=n,this.w15_1=r,this.x15_1=t,this.y15_1=a,this.z15_1=e,this.a16_1=i}function jl(n){var r=n.b16_1,t=Ya;return o8("files",1,t,gj(),null),r.q1()}function yl(n,r){var t=n.c16_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var l;n:{var u=jl(w2()),s=r.toLowerCase();if(!u.r1(s)){l=null;break n}var f=new Q6,_=new Hr,h=new Q6,c=new Hr,d=new Q6,w=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=w2(),p=r.toLowerCase();tc(k,p,w,16,f,_,h,c,d,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),b=f.a4(),j=0;j<b.length;){var B=0;if(B<3)do{var y=B;B=B+1|0,b[j+y|0]<m[y]&&(m[y]=b[j+y|0]),b[j+y|0]>m[y+3|0]&&(m[y+3|0]=b[j+y|0])}while(B<3);j=j+3|0}l=new rc(b,_.a4(),h.a4(),c.a4(),d.a4(),m)}var C=l;t.r2(a,C),i=C}else i=e;return i}function tc(n,r,t,a,e,i,l,u,s,f){var _=jl(n).t1(r),h;if(_==null)return U;h=_;var c=h;if(f>12)return U;var d=c.j();n:for(;d.k();){var w=d.l(),k=Wn(w,h4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var b=p;m[b]=zt(k.n(2+b|0)),p=p+1|0}var j=m,B=new Float64Array(12);B[0]=Pe(t,j[0],j[1],j[2]),B[1]=Se(t,j[0],j[1],j[2]),B[2]=Re(t,j[0],j[1],j[2]);var y=0;if(y<3)do{var C=y;y=y+1|0;var I=0;if(I<3)do{var q=I;I=I+1|0,B[(3+g(C,3)|0)+q|0]=t[3+g(C,3)|0]*j[3+q|0]+t[(3+g(C,3)|0)+1|0]*j[6+q|0]+t[(3+g(C,3)|0)+2|0]*j[9+q|0]}while(I<3)}while(y<3);tc(n,r2(k.o1(14,k.o())," "),B,Bl(a,k.n(1)),e,i,l,u,s,f+1|0);break;case"2":if(k.o()<8)continue n;for(var x=0,A=new Float64Array(6);x<6;){var M=x;A[M]=zt(k.n(2+M|0)),x=x+1|0}var P=A;l.n16(Pe(t,P[0],P[1],P[2])),l.n16(Se(t,P[0],P[1],P[2])),l.n16(Re(t,P[0],P[1],P[2])),l.n16(Pe(t,P[3],P[4],P[5])),l.n16(Se(t,P[3],P[4],P[5])),l.n16(Re(t,P[3],P[4],P[5])),u.o16(Bl(a,k.n(1)));break;case"3":case"4":var L=k.n(0)==="3"?3:4;if(k.o()<(2+g(L,3)|0))continue n;for(var O=0,R=g(L,3),F=new Float64Array(R);O<R;){var D=O;F[D]=zt(k.n(2+D|0)),O=O+1|0}var G=F,z=Bl(a,k.n(1)),$=0,X=L-2|0;if($<X)do{var W=$;$=$+1|0;for(var K=new Int32Array([0,W+1|0,W+2|0]),H=0,Q=K.length;H<Q;){var J=K[H];H=H+1|0,e.n16(Pe(t,G[g(J,3)],G[g(J,3)+1|0],G[g(J,3)+2|0])),e.n16(Se(t,G[g(J,3)],G[g(J,3)+1|0],G[g(J,3)+2|0])),e.n16(Re(t,G[g(J,3)],G[g(J,3)+1|0],G[g(J,3)+2|0]))}}while($<X);var Z=0,r1=L-2|0;if(Z<r1)do{var n1=Z;Z=Z+1|0,i.o16(z)}while(Z<r1);break;case"5":if(k.o()<14)continue n;for(var t1=0,T=new Float64Array(12);t1<12;){var a1=t1;T[a1]=zt(k.n(2+a1|0)),t1=t1+1|0}var i1=T,l1=0;if(l1<4)do{var h1=l1;l1=l1+1|0,s.n16(Pe(t,i1[g(h1,3)],i1[g(h1,3)+1|0],i1[g(h1,3)+2|0])),s.n16(Se(t,i1[g(h1,3)],i1[g(h1,3)+1|0],i1[g(h1,3)+2|0])),s.n16(Re(t,i1[g(h1,3)],i1[g(h1,3)+1|0],i1[g(h1,3)+2|0]))}while(l1<4);break}}}function sj(n,r,t){return vj(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function vj(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((g(t,3)+255|0)/4|0)<<16|((g(a,3)+255|0)/4|0)<<8|((g(e,3)+255|0)/4|0)}function fj(n,r,t,a,e,i,l){var u=r[1]-r[0],s=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],d=s*c-f*h,w=f*_-u*c,k=u*h-s*_,p=d*d+w*w+k*k,m=Math.sqrt(p);if(m===0)return 6;d=d/m,w=w/m,k=k/m;var b=-.48*e+.36*i,j=-.8*l,B=(-.48*i-.36*e)*l,y=d*b+w*j+k*B;y<0&&(y=-y);var C=X1(y*8+.5);return C>8?8:C}function oj(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,l=(r>>8&255)*e,u=(r&255)*e;return a&&(i=i*.42+255*.58,l=l*.42+255*.58,u=u*.42+255*.58),El(n,i)<<16|El(n,l)<<8|El(n,u)}function El(n,r){var t=X1(r+.5);return t<0?0:t>255?255:t}function _j(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function hj(n,r,t,a,e,i,l,u,s,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return U;var c=r[0],d=r[1],w=r[2],k=Math.min(c,d,w),p=X1(k),m=r[0],b=r[1],j=r[2],B=Math.max(m,b,j),y=X1(B)+1|0,C=t[0],I=t[1],q=t[2],x=Math.min(C,I,q),A=X1(x),M=t[0],P=t[1],L=t[2],O=Math.max(M,P,L),R=X1(O)+1|0;p<0&&(p=0),A<0&&(A=0),y>(e-1|0)&&(y=e-1|0),R>(i-1|0)&&(R=i-1|0);var F=A,D=R;if(F<=D)do{var G=F;F=F+1|0;var z=G+.5,$=p,X=y;if($<=X)n:do{var W=$;$=$+1|0;var K=W+.5,H=(r[2]-r[1])*(z-t[1])-(t[2]-t[1])*(K-r[1]),Q=(r[0]-r[2])*(z-t[2])-(t[0]-t[2])*(K-r[2]),J=(r[1]-r[0])*(z-t[0])-(t[1]-t[0])*(K-r[0]);if(h<0&&(H=-H,Q=-Q,J=-J),H<0||Q<0||J<0)continue n;var Z=H+Q+J;if(Z===0)continue n;var r1=(H*a[0]+Q*a[1]+J*a[2])/Z,n1=g(G,e)+W|0;r1<l[n1]&&(l[n1]=r1,u[n1]=f,s[n1]=_)}while(W!==X)}while(G!==D)}function ac(n,r,t,a,e,i,l,u,s,f,_,h){var c=e-r,d=Math.abs(c),w=i-t,k=Math.abs(w),p=Math.max(d,k),m=X1(p*2)+1|0,b=0;if(b<=m)n:do{var j=b;b=b+1|0;var B=j/m,y=X1(r+(e-r)*B),C=X1(t+(i-t)*B);if(y<0||C<0||y>=u||C>=s)continue n;var I=a+(l-a)*B,q=g(C,u)+y|0;I<=f[q]+1.5&&(_[q]=h)}while(j!==m)}function cj(n,r,t,a){var e=j0(),i=new Hr,l=new Int8Array(r.length),u=0,s=r.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.m16_1>=256)_=dj(n,_,i),h=a2(e.t1(_));else{h=i.m16_1;var c=_,d=h;e.r2(c,d),i.o16(_)}l[f]=w4(h)}while(u<=s);return new We(t,a,i.a4(),l)}function dj(n,r,t){var a=t.n(0),e=2147483647,i=0,l=t.m16_1;if(i<l)do{var u=i;i=i+1|0;var s=t.n(u),f=(s>>16&255)-(r>>16&255)|0,_=(s>>8&255)-(r>>8&255)|0,h=(s&255)-(r&255)|0,c=(g(f,f)+g(_,_)|0)+g(h,h)|0;c<e&&(e=c,a=s)}while(i<l);return a}function Q6(){this.j16_1=new Float64Array(256),this.k16_1=0}v(Q6).n16=function(n){this.k16_1===this.j16_1.length&&(this.j16_1=fs(this.j16_1,g(this.k16_1,2)));var r=this.j16_1,t=this.k16_1;this.k16_1=t+1|0,r[t]=n},v(Q6).a4=function(){return fs(this.j16_1,this.k16_1)};function Hr(){this.l16_1=new Int32Array(64),this.m16_1=0}v(Hr).o16=function(n){this.m16_1===this.l16_1.length&&(this.l16_1=Ua(this.l16_1,g(this.m16_1,2)));var r=this.l16_1,t=this.m16_1;this.m16_1=t+1|0,r[t]=n},v(Hr).n=function(n){return this.l16_1[n]},v(Hr).a4=function(){return Ua(this.l16_1,this.m16_1)};function wj(){for(var n=j0(),r="",t=V(),a=Wn(bl.h15(),h4([10])).j();a.k();){var e=a.l();if(v3(e,"0 FILE ")){var i=r;if(B1(i)>0){var l=r,u=t;n.r2(l,u)}var s=R8(e,7);r=u1(j4(T2(s)?s:d1())),t=V()}else a7(e)||t.f(e)}var f=r;if(B1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function gj(){return Ga(function(n){return jl(n)},1,0,0)}function Pe(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function Se(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function Re(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function Bl(n,r){var t=V0(r),a=t??16;return a===16?n:a}function lr(n,r,t,a,e){return a*n+e*r*t}function ur(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function Kr(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function ec(n,r,t,a,e,i,l,u,s,f){var _=lr(e,i,l,u,f),h=ur(i,l,e,u,s,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function ic(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function kj(n,r,t,a,e,i,l){return function(u,s,f){return ec(n,r,t,a,e,i,l,u,s,f),U}}function pj(n,r,t,a,e,i,l,u){return function(s,f,_){return ec(r,t,a,e,i,l,u,n.k15_1+n.n15_1[0]*s+n.n15_1[1]*f+n.n15_1[2]*_,n.l15_1+n.n15_1[3]*s+n.n15_1[4]*f+n.n15_1[5]*_,n.m15_1+n.n15_1[6]*s+n.n15_1[7]*f+n.n15_1[8]*_),U}}function ma(){Cl=this;var n=this;n.b16_1=C8(wj),this.c16_1=j0(),this.d16_1=.8,this.e16_1=.6,this.f16_1=.8,this.g16_1=.6,this.h16_1=16777215,this.i16_1=14722342}v(ma).p16=function(n,r,t,a,e,i){var l=a?-1:1,u=.8,s=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)ic(e,kj(f,_,h,c,u,l,s));else{var d=n.j();n:for(;d.k();){var w=d.l(),k=yl(this,w.i15_1),p;if(k==null)continue n;p=k;var m=p;ic(m.a16_1,pj(w,f,_,h,c,u,l,s))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var b=12,j=r-b*2,B=_._v-f._v,y=j/Math.max(B,1),C=t-b*2,I=c._v-h._v,q=C/Math.max(I,1),x=Math.min(y,q),A=(r-(_._v-f._v)*x)/2-f._v*x,M=(t-(c._v-h._v)*x)/2-h._v*x,P=g(r,t),L=0,O=new Float64Array(P);L<P;)O[L]=17976931348623157e292,L=L+1|0;for(var R=O,F=0,D=new Int32Array(P);F<P;)D[F]=16777215,F=F+1|0;for(var G=D,z=0,$=new Int32Array(P);z<P;)$[z]=-1,z=z+1|0;for(var X=$,W=new Float64Array(3),K=new Float64Array(3),H=new Float64Array(3),Q=new Float64Array(3),J=new Float64Array(3),Z=new Float64Array(3),r1=V(),n1=0,t1=n.j();t1.k();){var T=t1.l(),a1=n1;n1=a1+1|0;var i1=z0(a1);n:{var l1=yl(w2(),T.i15_1),h1;if(l1==null)break n;h1=l1;for(var v1=h1,p1=T.o15_1===0||T.o15_1===2,b1=v1.v15_1,_1=0,m1=0;_1<b1.length;){var f1=0;if(f1<3)do{var o1=f1;f1=f1+1|0;var c1=b1[_1+g(o1,3)|0],G1=b1[(_1+g(o1,3)|0)+1|0],w1=b1[(_1+g(o1,3)|0)+2|0];Q[o1]=T.k15_1+T.n15_1[0]*c1+T.n15_1[1]*G1+T.n15_1[2]*w1,J[o1]=T.l15_1+T.n15_1[3]*c1+T.n15_1[4]*G1+T.n15_1[5]*w1,Z[o1]=T.m15_1+T.n15_1[6]*c1+T.n15_1[7]*G1+T.n15_1[8]*w1,W[o1]=lr(u,l,s,Q[o1],Z[o1])*x+A,K[o1]=ur(l,s,u,Q[o1],J[o1],Z[o1])*x+M,H[o1]=Kr(s,l,u,Q[o1],J[o1],Z[o1])}while(f1<3);var L1=v1.w15_1[m1],N1=sj(w2(),L1,T.j15_1),q1=fj(w2(),Q,J,Z,u,s,l);hj(w2(),W,K,H,r,t,R,G,X,oj(w2(),N1,q1,p1),i1),_1=_1+9|0,m1=m1+1|0}var C1=_j(w2(),T.j15_1,p1),k1=v1.x15_1;for(_1=0;_1<k1.length;){w2();var g1=k1[_1],Z1=k1[_1+1|0],S1=k1[_1+2|0],z1=T.k15_1+T.n15_1[0]*g1+T.n15_1[1]*Z1+T.n15_1[2]*S1,s0=T.l15_1+T.n15_1[3]*g1+T.n15_1[4]*Z1+T.n15_1[5]*S1,r0=T.m15_1+T.n15_1[6]*g1+T.n15_1[7]*Z1+T.n15_1[8]*S1,K1=lr(u,l,s,z1,r0)*x+A,l0=ur(l,s,u,z1,s0,r0)*x+M,J1=Kr(s,l,u,z1,s0,r0),a0=new y2(K1,l0,J1),Q1=a0.qb(),e0=a0.rb(),V1=a0.tf();w2();var w0=k1[_1+3|0],c0=k1[_1+4|0],g0=k1[_1+5|0],B0=T.k15_1+T.n15_1[0]*w0+T.n15_1[1]*c0+T.n15_1[2]*g0,u0=T.l15_1+T.n15_1[3]*w0+T.n15_1[4]*c0+T.n15_1[5]*g0,S0=T.m15_1+T.n15_1[6]*w0+T.n15_1[7]*c0+T.n15_1[8]*g0,k0=lr(u,l,s,B0,S0)*x+A,v0=ur(l,s,u,B0,u0,S0)*x+M,f0=Kr(s,l,u,B0,u0,S0),b0=new y2(k0,v0,f0),p0=b0.qb(),g2=b0.rb(),Z0=b0.tf();ac(w2(),Q1,e0,V1,p0,g2,Z0,r,t,R,G,C1),_1=_1+6|0}var d0=v1.z15_1;for(_1=0;_1<d0.length;){w2();var R0=d0[_1],A0=d0[_1+1|0],G0=d0[_1+2|0],U0=T.k15_1+T.n15_1[0]*R0+T.n15_1[1]*A0+T.n15_1[2]*G0,N0=T.l15_1+T.n15_1[3]*R0+T.n15_1[4]*A0+T.n15_1[5]*G0,P0=T.m15_1+T.n15_1[6]*R0+T.n15_1[7]*A0+T.n15_1[8]*G0,C2=lr(u,l,s,U0,P0)*x+A,I2=ur(l,s,u,U0,N0,P0)*x+M,S2=Kr(s,l,u,U0,N0,P0),I0=new y2(C2,I2,S2);w2();var n2=d0[_1+3|0],D0=d0[_1+4|0],f2=d0[_1+5|0],T0=T.k15_1+T.n15_1[0]*n2+T.n15_1[1]*D0+T.n15_1[2]*f2,k2=T.l15_1+T.n15_1[3]*n2+T.n15_1[4]*D0+T.n15_1[5]*f2,O2=T.m15_1+T.n15_1[6]*n2+T.n15_1[7]*D0+T.n15_1[8]*f2,i2=lr(u,l,s,T0,O2)*x+A,$0=ur(l,s,u,T0,k2,O2)*x+M,p2=Kr(s,l,u,T0,k2,O2),H0=new y2(i2,$0,p2);w2();var s4=d0[_1+6|0],B4=d0[_1+7|0],a4=d0[_1+8|0],o2=T.k15_1+T.n15_1[0]*s4+T.n15_1[1]*B4+T.n15_1[2]*a4,G2=T.l15_1+T.n15_1[3]*s4+T.n15_1[4]*B4+T.n15_1[5]*a4,N2=T.m15_1+T.n15_1[6]*s4+T.n15_1[7]*B4+T.n15_1[8]*a4,v4=lr(u,l,s,o2,N2)*x+A,F4=ur(l,s,u,o2,G2,N2)*x+M,C4=Kr(s,l,u,o2,G2,N2),I4=new y2(v4,F4,C4);w2();var O4=d0[_1+9|0],e4=d0[_1+10|0],W2=d0[_1+11|0],f4=T.k15_1+T.n15_1[0]*O4+T.n15_1[1]*e4+T.n15_1[2]*W2,_2=T.l15_1+T.n15_1[3]*O4+T.n15_1[4]*e4+T.n15_1[5]*W2,o4=T.m15_1+T.n15_1[6]*O4+T.n15_1[7]*e4+T.n15_1[8]*W2,Yn=lr(u,l,s,f4,o4)*x+A,kr=ur(l,s,u,f4,_2,o4)*x+M,pr=Kr(s,l,u,f4,_2,o4),A3=new y2(Yn,kr,pr),Zn=(H0.qf_1-I0.qf_1)*(I4.rf_1-I0.rf_1)-(H0.rf_1-I0.rf_1)*(I4.qf_1-I0.qf_1),mr=(H0.qf_1-I0.qf_1)*(A3.rf_1-I0.rf_1)-(H0.rf_1-I0.rf_1)*(A3.qf_1-I0.qf_1);Zn*mr>0&&ac(w2(),I0.qf_1,I0.rf_1,I0.sf_1,H0.qf_1,H0.rf_1,H0.sf_1,r,t,R,G,C1),_1=_1+12|0}if(i&&T.o15_1===1&&T.p15_1>0){var Pn=v1.a16_1,on=(Pn[0]+Pn[3])/2,_n=Pn[1],N4=(Pn[2]+Pn[5])/2;w2();var D4=T.k15_1+T.n15_1[0]*on+T.n15_1[1]*_n+T.n15_1[2]*N4,V4=T.l15_1+T.n15_1[3]*on+T.n15_1[4]*_n+T.n15_1[5]*N4,hn=T.m15_1+T.n15_1[6]*on+T.n15_1[7]*_n+T.n15_1[8]*N4,br=lr(u,l,s,D4,hn)*x+A,i6=ur(l,s,u,D4,V4,hn)*x+M,cn=Kr(s,l,u,D4,V4,hn),jr=new y2(br,i6,cn),dn=jr.qb(),Qn=jr.rb();dn>6&&Qn>6&&dn<(r-6|0)&&Qn<(t-6|0)&&r1.f(new Vh(dn/r,Qn/t,T.p15_1))}}}var mt=Er(P),l6=0;if(l6<t)do{var Ma=l6;l6=l6+1|0;var Pa=0;if(Pa<r)n:do{var ci=Pa;Pa=Pa+1|0;var bt=g(Ma,r)+ci|0,jt=X[bt];if(jt<0||n.n(jt).o15_1!==1)continue n;var Sa=!1;(ci===0||X[bt-1|0]!==jt||ci===(r-1|0)||X[bt+1|0]!==jt||Ma===0||X[bt-r|0]!==jt||Ma===(t-1|0)||X[bt+r|0]!==jt)&&(Sa=!0),Sa&&(mt[bt]=!0)}while(Pa<r)}while(l6<t);var Ra=0;if(Ra<P)do{var Vn=Ra;if(Ra=Ra+1|0,mt[Vn]){G[Vn]=14722342;var fd=Vn%r|0;(fd+1|0)<r&&X[Vn+1|0]!==X[Vn]&&(G[Vn+1|0]=14722342),(Vn+r|0)<P&&X[Vn+r|0]!==X[Vn]&&(G[Vn+r|0]=14722342)}}while(Ra<P);return new nc(cj(this,G,r,t),r1)},v(ma).q16=function(n,r,t,a,e,i,l){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,l===o?this.p16(n,r,t,a,e,i):l.p16.call(this,n,r,t,a,e,i)},v(ma).r16=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=yl(this,a.i15_1),i;if(e==null)continue n;i=e;var l=i,u=0;if(u<8)do{var s=u;u=u+1|0;var f=(s&1)===0?l.a16_1[0]:l.a16_1[3],_=(s&2)===0?l.a16_1[1]:l.a16_1[4],h=(s&4)===0?l.a16_1[2]:l.a16_1[5],c=a.k15_1+a.n15_1[0]*f+a.n15_1[1]*_+a.n15_1[2]*h,d=a.l15_1+a.n15_1[3]*f+a.n15_1[4]*_+a.n15_1[5]*h,w=a.m15_1+a.n15_1[6]*f+a.n15_1[7]*_+a.n15_1[8]*h;c<r[0]&&(r[0]=c),d<r[1]&&(r[1]=d),w<r[2]&&(r[2]=w),c>r[3]&&(r[3]=c),d>r[4]&&(r[4]=d),w>r[5]&&(r[5]=w)}while(u<8)}return r},v(ma).s16=function(n,r,t){for(var a=this.r16(n),e=t?-1:1,i=.8,l=.6,u=a[0],s=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var d=_[h];h=h+1|0;for(var w=new Float64Array([a[2],a[5]]),k=0,p=w.length;k<p;){var m=w[k];k=k+1|0;var b=-(-d*l+m*e*i)*.6;b>f&&(f=b,u=d,s=m)}}var j=r*20,B=u===a[0]?a[0]:a[3]-j,y=s===a[2]?a[2]:a[5]-j;return new Float64Array([B,a[1],y,B+j,a[4],y+j])};var Cl;function w2(){return Cl==null&&new ma,Cl}function V7(){Il=this;var n=this;n.t16_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.u16_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.v16_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.w16_1=[this.t16_1,this.u16_1,e,i]}v(V7).x16=function(n,r,t,a,e,i){var l=Y().zk_1.t1(n.wo_1),u;l==null?u=null:u=l.oh_1<<16|l.ph_1<<8|l.qh_1;var s=u,f=s??1780276,_=t0.d17(n.vo_1);if(n.dp_1>=0)return new Q7(_,f,g((g(2,n.xo_1)+1|0)-r|0,10),n.bp_1,g(t-(g(2,n.yo_1)+1|0)|0,10),this.w16_1[n.dp_1],a,e);var h=i?0:g(t-(g(2,n.yo_1)+n.ap_1|0)|0,10);return new Q7(_,f,g((g(2,n.xo_1)+n.zo_1|0)-r|0,10),n.bp_1,h,n.fp_1?this.v16_1:n.ep_1||n.ap_1>n.zo_1?this.u16_1:this.t16_1,a,e)},v(V7).e17=function(n,r,t,a){var e=n.length>4?n[4]:86,i=Y().zk_1.t1(e),l;i==null?l=null:l=i.oh_1<<16|i.ph_1<<8|i.qh_1;var u=l,s=u??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var d=n[0];d<(n[0]+n[2]|0);)h.f(new Q7(_,s,g(g(2,d+(f/2|0)|0)-r|0,10),8,g(t-g(2,c+(f/2|0)|0)|0,10),this.t16_1,a)),d=d+f|0;c=c+f|0}return h};var Il;function sr(){return Il==null&&new V7,Il}function W0(n,r){var t=L0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+En(i.toString(),2,48)}function Te(n,r,t){n.g17_1.s6(ql(n,r,16)).t6(32).s6(ql(n,r,8)).t6(32).s6(ql(n,r,0)).t6(32).s6(t).t6(10)}function ql(n,r,t){return W0(n,(r>>t&255)/255)}function ni(n,r,t,a,e,i,l){n.g17_1.s6(W0(n,r)).t6(32).s6(W0(n,t)).t6(32).s6(W0(n,a)).t6(32).s6(W0(n,e)).t6(32).s6(W0(n,i)).t6(32).s6(W0(n,l)).s6(" c ")}function Mn(n){this.f17_1=n,this.g17_1=Rr(16384),this.h17_1=V()}v(Mn).i17=function(n,r,t,a,e){var i=this.h17_1,l;n:{for(var u=0,s=i.j();s.k();){var f=s.l();if(f===n){l=u;break n}u=u+1|0}l=-1}var _=l;_<0&&(this.h17_1.f(n),_=this.h17_1.o()-1|0),this.j17("P"+(_+1|0),r,t,a,e)},v(Mn).k17=function(n,r,t,a,e){Te(this,e,"rg"),this.g17_1.s6(W0(this,n)).t6(32).s6(W0(this,this.f17_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re f
`)},v(Mn).l17=function(n,r,t,a,e,i){Te(this,e,"RG"),this.g17_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.f17_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re S
`)},v(Mn).m17=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.l17(n,r,t,a,e,i),u=U):u=l.l17.call(this,n,r,t,a,e,i),u},v(Mn).n17=function(n,r,t,a,e,i){Te(this,e,"RG"),this.g17_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.f17_1-r)).s6(" m ").s6(W0(this,t)).t6(32).s6(W0(this,this.f17_1-a)).s6(` l S
`)},v(Mn).o17=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.n17(n,r,t,a,e,i),u=U):u=l.n17.call(this,n,r,t,a,e,i),u},v(Mn).p17=function(n,r,t,a){var e=t*.5523,i=this.f17_1-r;Te(this,a,"rg"),this.g17_1.s6(W0(this,n+t)).t6(32).s6(W0(this,i)).s6(" m "),ni(this,n+t,i+e,n+e,i+t,n,i+t),ni(this,n-e,i+t,n-t,i+e,n-t,i),ni(this,n-t,i-e,n-e,i-t,n,i-t),ni(this,n+e,i-t,n+t,i-e,n+t,i),this.g17_1.s6(`h f
`)},v(Mn).q17=function(n,r,t,a,e,i,l,u){var s=t;if(u>0&&Jr().s17(s,a,i)>u){n:for(;;){var f,_=s;if(B1(_)>0?f=Jr().s17(s+"...",a,i)>u:f=!1,!f)break n;s=Jd(s,1)}var h=s;s=u1(Pp(T2(h)?h:d1()))+"..."}var c=l?n-Jr().s17(s,a,i)/2:n;Te(this,e,"rg"),this.g17_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(W0(this,a)).s6(" Tf ").s6(W0(this,c)).t6(32).s6(W0(this,this.f17_1-r)).s6(" Td <").s6(Jr().t17(s)).s6(`> Tj ET
`)},v(Mn).u17=function(n,r,t,a,e,i,l,u,s){e=e===o?1119e3:e,i=i===o?!1:i,l=l===o?!1:l,u=u===o?0:u;var f;return s===o?(this.q17(n,r,t,a,e,i,l,u),f=U):f=s.q17.call(this,n,r,t,a,e,i,l,u),f},v(Mn).j17=function(n,r,t,a,e){this.g17_1.s6("q ").s6(W0(this,a)).s6(" 0 0 ").s6(W0(this,e)).t6(32).s6(W0(this,r)).t6(32).s6(W0(this,this.f17_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function ri(){xl=this;var n=this;n.r17_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}v(ri).s17=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var l=x1(n,e);e=e+1|0;var u=a,s=this.r17_1,f=D2(l)-32|0,_;0<=f&&f<=(s.length-1|0)?_=s[f]:_=600,a=u+_|0}return a/1e3*r*(t?1.07:1)},v(ri).t17=function(n){for(var r=g(n.length,2),t=Rr(r),a=0,e=n.length;a<e;){var i=x1(n,a);a=a+1|0;var l,u,s=D2(i);if(32<=s&&s<=126)u=!0;else{var f=D2(i);u=160<=f?f<=255:!1}u?l=D2(i):i===8211?l=150:i===8212?l=151:i===8226?l=149:l=63;var _=l;t.s6(En(k6(_,16),2,48))}return t.toString()};var xl;function Jr(){return xl==null&&new ri,xl}function Yr(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function Le(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function Fe(n,r){var t=L0(r*100);return"$"+(t/100|0)+"."+En((t%100|0).toString(),2,48)}function ti(n){this.v17_1=n,this.w17_1=V()}v(ti).x17=function(){var n=new Mn(792);return this.w17_1.f(n),n};function mj(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function ba(){this.y17_1=j0()}v(ba).z17=function(n,r){var t=this.y17_1,a=E(n,r),e=t.t1(a),i;if(e==null){var l=new O0(n,r,0,0,n.mj_1,n.nj_1,0,0),u=w2().q16(n4(sr().x16(l,n.mj_1,n.nj_1,3,0,!1)),180,130).t15_1;t.r2(a,u),i=u}else i=e;return i};function Al(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return h0();var e=a,i=a3(z4(0,t),e),l=V(),u=i.v_1,s=i.w_1,f=i.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=_,c=a3(z4(0,r),e),d=j1(M1(c,10)),w=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&w<=k||p<0&&k<=w)do{var m=w;w=w+p|0;var b=m,j=new Int32Array([b,h,e,e,86]);d.f(j)}while(m!==k);var B=d;ln(l,B)}while(_!==s);return l}function Ml(n,r,t,a,e,i){i=i===o?7.5:i,r.p17(t,a,i+1.2,16777215),r.p17(t,a,i,1976635),r.u17(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function lc(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){_=_===o?null:_,c=c===o?!1:c,d=d===o?new ba:d,w=w===o?null:w;for(var k=V(),p=t.j();p.k();){var m=p.l();m.cp_1===a&&k.f(m)}for(var b=k,j=j1(M1(b,10)),B=b.j();B.k();){var y=B.l(),C=y.bp_1;j.f(C)}var I=n3(j),q=a===4?r3(I):Md(I),x;if(e)x=n4(b);else{for(var A=j1(M1(q,10)),M=q.j();M.k();){for(var P=M.l(),L=V(),O=b.j();O.k();){var R=O.l();R.bp_1===P&&L.f(R)}A.f(L)}x=A}for(var F=x,D=V(),G=t.j();G.k();){var z=G.l();z.cp_1<a&&D.f(z)}var $=bi(D),X=_??0,W;if(c){var K;n:{var H;if(N(t,R1)?H=t.m():H=!1,H){K=!1;break n}for(var Q=t.j();Q.k();){var J=Q.l();if(J.cp_1===1&&J.bp_1===0){K=!0;break n}}K=!1}W=K}else W=!1;var Z=W,r1=u.m()&&Z?Al(n,i,l):u,n1;if(Z&&a===1&&_!=null?n1=!r1.m():n1=!1,n1){var t1=r.x17();t1.u17(40,52,"Step "+X+": Lay the baseplates on the back ring",17,o,!0,o,532),t1.u17(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var T=j1(M1($,10)),a1=$.j();a1.k();){var i1=a1.l(),l1=sr().x16(i1,i,l,0,0,!1);T.f(l1)}for(var h1=T,v1=V(),p1=r1.j();p1.k();){var b1=p1.l(),_1=sr().e17(b1,i,l,1);ln(v1,_1)}for(var m1=Y2(h1,v1),f1=x0(),o1=r1.j();o1.k();){var c1=o1.l(),G1=c1[2]===48?"48 x 48 baseplate":c1[2]===32?"32 x 32 baseplate":"16 x 16 plate",w1=f1.t1(G1),L1=(w1??0)+1|0;f1.r2(G1,L1)}var N1=f1.w1();t1.u17(40,96,r2(N1,"   ",o,o,o,o,Pj),11,o,!0),uc(n,t1,m1,112,!1,null),t1.u17(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),X=X+1|0}for(var q1=0,C1=F.j();C1.k();){var k1=C1.l(),g1=q1;q1=g1+1|0;var Z1=z0(g1),S1=r.x17(),z1=s;if(_!=null&&(z1=j6(s,"Step "+_,"Step "+X)),F.o()>1){var s0=z1;z1=s0+(a===2?" (course "+(Z1+1|0)+" of "+F.o()+")":a===3?"":" (part "+(Z1+1|0)+" of "+F.o()+")")}S1.u17(40,52,z1,17,o,!0,o,532);var r0=f;F.o()>1&&Z1>0&&a===2&&(r0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),S1.u17(40,70,r0,9.5,4937059,o,o,532);var K1=Pl(t4(),k1);if(e){var l0=14*((K1.o()+1|0)/2|0)+40,J1=fc(t4(),S1,t,k1,$,i,l,u,40,96,532,696-l0-60,h),a0=J1+24;S1.u17(40,a0,"Parts for this step",10.5,o,!0),a0=a0+16;for(var Q1=0,e0=K1.j();e0.k();){var V1=e0.l(),w0=Q1;Q1=w0+1|0;var c0=z0(w0),g0=40+(c0%2|0)*(532/2),B0=a0+g(c0/2|0,14),u0=h.t1(E(V1.a18_1,V1.b18_1.eh_1));S1.u17(g0,B0,""+(u0??0),9.5,o,!0),S1.k17(g0+20,B0-9,15,11,Yr(t4(),V1.b18_1)),S1.m17(g0+20,B0-9,15,11,13751771),S1.u17(g0+40,B0,"x"+V1.c18_1+"  "+V1.a18_1.jj_1+" "+V1.a18_1.kj_1+", "+J0().xr(V1.b18_1),8.5,o,o,o,532/2-46)}S1.u17(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059),_c(t4(),S1,w,a)}else{var S0=6,k0=532/S0,v0=((K1.o()+S0|0)-1|0)/S0|0,f0=84,b0=v0*70+8;S1.k17(40,f0,532,b0,15987958);for(var p0=0,g2=K1.j();g2.k();){var Z0=g2.l(),d0=p0;p0=d0+1|0;var R0=z0(d0),A0=40+(R0%S0|0)*k0,G0=f0+6+(R0/S0|0)*70;S1.i17(d.z17(Z0.a18_1,Z0.b18_1.eh_1),A0+(k0-66)/2,G0,66,48);var U0=t4(),N0=A0+12,P0=G0+9,C2=h.t1(E(Z0.a18_1,Z0.b18_1.eh_1));Ml(U0,S1,N0,P0,C2??0),S1.u17(A0+k0/2,G0+62,""+Z0.c18_1+"x",11,o,!0,!0)}var I2;if(a===4)I2=!0;else{var S2;!c&&a<=1?S2=!u.m():S2=!1,I2=S2}var I0=I2,n2=Z?a>=1:!0,D0;if(n2){for(var f2=V(),T0=r1.j();T0.k();){var k2=T0.l(),O2=sr().e17(k2,i,l,2);ln(f2,O2)}D0=f2}else D0=h0();for(var i2=D0,$0=j1(M1($,10)),p2=$.j();p2.k();){var H0=p2.l(),s4=sr().x16(H0,i,l,0,0,!1);$0.f(s4)}for(var B4=Y2(i2,$0),a4=j1(M1(k1,10)),o2=k1.j();o2.k();){var G2=o2.l(),N2=sr(),v4=h.t1(E(G2.vo_1,G2.wo_1)),F4=N2.x16(G2,i,l,1,v4??0,!1);a4.f(F4)}for(var C4=Y2(B4,a4),I4=t4(),O4=f0+b0+10,e4=j1(M1(k1,10)),W2=k1.j();W2.k();){var f4=W2.l(),_2=sr().x16(f4,i,l,1,0,!1);e4.f(_2)}uc(I4,S1,C4,O4,I0,e4),S1.u17(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059),_c(t4(),S1,w,a)}ln($,k1),X=X+1|0}return X}function uc(n,r,t,a,e,i){var l=736-a,u=l*.52,s=l-u-8,f=532,_=w2().q16(t,X1(f*2.4),X1(u*2.4),e);r.i17(_.t15_1,40,a,f,u);var h;if(i==null)h=null;else{var c=w2().r16(i),d;c[3]-c[0]<=400&&c[5]-c[2]<=400?d=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):d=null,h=d}var w=h,k;if(w==null){var p=w2().s16(t,8,e),m,b;if(i==null||i.m())b=!0;else{var j;n:{var B;if(N(i,R1)?B=i.m():B=!1,B){j=!1;break n}for(var y=i.j();y.k();){var C=y.l();if(C.k15_1>=p[0]&&C.k15_1<=p[3]&&C.m15_1>=p[2]&&C.m15_1<=p[5]){j=!0;break n}}j=!1}b=j}if(b)m=p;else{var I=w2().r16(nn(i,1));m=new Float64Array([I[0]-60,I[1],I[2]-60,I[3]+60,I[4],I[5]+60])}k=m}else k=w;var q=k,x=a+u+8,A=w2().p16(t,X1(f*2),X1(s*2),e,q,!0);r.m17(40,x,f,s,13751771),r.i17(A.t15_1,40,x,f,s);for(var M=A.u15_1.j();M.k();){var P=M.l();Ml(n,r,40+P.q15_1*f,x+P.r15_1*s,P.s15_1,6.5)}}function sc(n,r,t){this.a18_1=n,this.b18_1=r,this.c18_1=t}function Pl(n,r){for(var t=x0(),a=r.j();a.k();){var e=a.l(),i=E(e.vo_1,e.wo_1),l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}for(var s=t.w1(),f=j1(M1(s,10)),_=s.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=Y().zk_1.t1(c.ac_1),k=new sc(c.zb_1,w??Y().al_1,d);f.f(k)}var p=Sj,m=new V6(p);return E0(f,m)}function vc(n,r){for(var t=Pl(n,r),a=j1(M1(t,10)),e=0,i=t.j();i.k();){var l=i.l(),u=e;e=u+1|0;var s=z0(u),f=E(E(l.a18_1,l.b18_1.eh_1),s+1|0);a.f(f)}return Dv(a)}function bj(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function fc(n,r,t,a,e,i,l,u,s,f,_,h,c){for(var d=0,w=0,k=i-1|0,p=l-1|0,m=t.j();m.k();)for(var b=m.l(),j=P1().s11(b).j();j.k();){var B=j.l(),y=B.qb(),C=B.rb(),I=d;d=Math.min(I,y);var q=w;w=Math.min(q,C);var x=k;k=Math.max(x,y);var A=p;p=Math.max(A,C)}var M=(k-d|0)+1|0,P=(p-w|0)+1|0,L=_/M,O=h/P,R=Math.min(L,O),F=s+(_-R*M)/2-d*R,D=f-w*R;r.k17(F,D,i*R,l*R,15987958);for(var G=u.j();G.k();){var z=G.l();r.l17(F+z[0]*R,D+z[1]*R,z[2]*R,z[3]*R,10265519,.6)}r.l17(F,D,i*R,l*R,4937059,.6);var $=e.j();n:for(;$.k();){var X=$.l(),W=Y().zk_1.t1(X.wo_1),K;if(W==null)continue n;K=W;for(var H=K,Q=P1().s11(X).j();Q.k();){var J=Q.l(),Z=J.qb(),r1=J.rb();r.k17(F+Z*R,D+r1*R,R+.2,R+.2,bj(n,H))}}var n1=R*.75,t1=Math.min(10,n1),T=a.j();n:for(;T.k();){var a1=T.l(),i1=Y().zk_1.t1(a1.wo_1),l1;if(i1==null)continue n;l1=i1;for(var h1=l1,v1=P1().s11(a1),p1=v1.j();p1.k();){var b1=p1.l(),_1=b1.qb(),m1=b1.rb();r.k17(F+_1*R,D+m1*R,R+.2,R+.2,Yr(n,h1))}if(a1.dp_1<0){if(r.l17(F+a1.xo_1*R,D+a1.yo_1*R,a1.zo_1*R,a1.ap_1*R,1119e3,.8),t1>=3){var f1=F+(a1.xo_1+a1.zo_1/2)*R,o1=D+(a1.yo_1+a1.ap_1/2)*R+t1*.36,c1=c.t1(E(a1.vo_1,a1.wo_1));r.u17(f1,o1,""+(c1??0),t1,Le(n,h1),!0,!0)}}else{for(var G1=v1.j();G1.k();){var w1=G1.l(),L1=w1.qb(),N1=w1.rb();r.l17(F+L1*R,D+N1*R,R,R,1119e3,.8)}if(t1>=3){var q1=F+(a1.xo_1+.5)*R,C1=D+(a1.yo_1+.5)*R+t1*.36,k1=c.t1(E(a1.vo_1,a1.wo_1));r.u17(q1,C1,""+(k1??0),t1,Le(n,h1),!0,!0)}}}return D+(p+1|0)*R}function jj(n,r,t){for(var a=0,e=r.w17_1.j();e.k();){var i=e.l(),l=a;a=l+1|0;var u=z0(l);u>0&&(i.o17(40,758,572,758,13751771),i.u17(40,770,t,8,4937059,o,o,360),i.u17(512,770,"Page "+(u+1|0)+" of "+r.w17_1.o(),8,4937059))}}function yj(n,r,t,a,e){for(var i=V(),l="",u=Wn(r,h4([32])).j();u.k();){var s=u.l(),f,_=l;B1(_)===0?f=s:f=l+" "+s;var h=f,c,d=l;B1(d)>0?c=Jr().s17(h,t,a)>e:c=!1,c?(i.f(l),l=s):l=h}var w=l;return B1(w)>0&&i.f(l),i}function oc(n,r,t,a){if(t==null&&a==null)return U;var e={_v:r.x17()};e._v.u17(40,52,"Make it yours",18,o,!0),e._v.u17(40,70,"Short of a part, or fond of other colors? Here is what you can change, and what to keep as it is.",9,4937059);var i={_v:104};if(t!=null){if(dc(e,i,r,"Part sizes"),t.yz_1.m()&&t.zz_1.m())ai(e,i,r,"Every part in this build is a single stud or a special part, so there is nothing to swap for size.");else{if(ai(e,i,r,(t.yz_1.m()?"":"A part under Can swap may be replaced by smaller parts that cover the same studs, in the same color. ")+"A part under Keep whole reaches across a joint and ties two parts together, so use the exact size."),!t.yz_1.m()){wc(i,e,r,"Can swap");for(var l=t.yz_1.j();l.k();){var u=l.l();ja(i,e,r,14),e._v.u17(40,i._v,"x"+u.sz_1,9.5,o,!0),e._v.u17(84,i._v,u.pz(),9.5,o,o,o,150);var s=e._v,f=240,_=i._v;s.u17(f,_,r2(u.tz_1,", or ",o,o,o,o,Tj),9.5,o,o,o,332),i._v=i._v+14}}if(!t.zz_1.m()){wc(i,e,r,"Keep whole");for(var h=t.zz_1.j();h.k();){var c=h.l();ja(i,e,r,14),e._v.u17(40,i._v,"x"+c.vz_1,9.5,o,!0),e._v.u17(84,i._v,c.uz_1,9.5,o,o,o,150),e._v.u17(240,i._v,c.wz_1,9.5,4937059,o,o,332),i._v=i._v+14}}i._v=i._v+6;var d=Lj,w=d(t.f10())+" can be swapped, "+d(t.g10())+" must stay whole.";t.a10_1>0&&(w=w+(" "+d(t.a10_1)+" more could be split, but no smaller part is made in that color."));var k=w,p,m;if(t.e10_1?m=!t.c10_1.m():m=!1,m)p=" In the steps, a bar under a brick marks one you can swap.";else{var b;t.e10_1?b=!1:b=!t.b10_1.m(),b?p=" In the steps, a bold outline marks a part to keep whole.":p=""}w=k+p,ai(e,i,r,w,4937059)}i._v=i._v+14}if(a!=null){dc(e,i,r,"Colors");for(var j=a.j();j.k();){var B=j.l();ja(i,e,r,13),e._v.u17(40,i._v,"\u2022",9.5),ai(e,i,r,B,o,11),i._v=i._v+5}}}function _c(n,r,t,a){var e=t==null?null:t.d10_1,i=e==null?null:e.t1(a),l;if(i==null)return U;l=i;var u=l,s=u.qb(),f=u.rb(),_;if(s>0&&f>0)_="Some lengths matter: see Make it yours.";else if(s>0)_="No long tile? Shorter ones work here.";else if(f>0)_="Use the full length here.";else return U;var h=_;r.u17(572-Jr().s17(h,8,!0),748,h,8,4937059,!0)}function Ej(n,r,t,a){r.k17(0,0,612,96,1976635),r.u17(40,46,t,24,16777215,!0,o,532),r.u17(40,72,"Building instructions",12,13358561);var e=Bj(n,a),i=532,l=470,u=l*e,s=Math.min(i,u),f=s/e,_=(612-s)/2;r.j17("Im1",_,120,s,f),r.m17(_,120,s,f,13751771);for(var h=120+f+34,c=Oj,d=Gk([E("Size",""+a.mi_1+" x "+a.ni_1+" studs ("+c(a.mi_1)+" x "+c(a.ni_1)+" cm)"),n.k18_1()?E("Build level",l4.cz(a).ky_1):null,E("Pieces",""+a.vi_1.rk_1),E("Lots",""+a.vi_1.sk_1),E("Style",a.li_1.xj_1.fs_1),E("Backing",a.li_1.yj_1.zn_1),E("Estimated cost",Fe(n,a.vi_1.kk_1)+" Pick a Brick, "+Fe(n,a.vi_1.lk_1)+" BrickLink")]),w=0,k=d.j();k.k();){var p=k.l(),m=w;w=m+1|0;var b=z0(m),j=p.qb(),B=p.rb(),y=h+g(b,17);r.u17(40,y,j,10,4937059),r.u17(132,y,B,10,o,!0,o,440)}r.u17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function Bj(n,r){var t=Fl.mv(r);return t.zb_1/t.ac_1}function Cj(n,r,t){for(var a=Nj,e=Dj,i=E0(t.ui_1,Gn([a,e,zj(t)])),l=36,u=null,s=0,f=0,_=Eu(i,l).j();_.k();){var h=_.l(),c=f;f=c+1|0;var d=z0(c),w=r.x17();w.u17(40,52,d===0?"Parts list":"Parts list (continued)",18,o,!0),w.u17(40,70,""+t.vi_1.rk_1+" pieces in "+t.vi_1.sk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var k=new Float64Array([40,70,102,144,302,440,472,506]),p=$1(["","No.","Qty","Part","Color","BL","LD","Est."]),m=92,b=0,j=p.j();j.k();){var B=j.l(),y=b;b=y+1|0;var C=z0(y);w.u17(k[C],m,B,8.5,4937059,!0)}w.o17(40,m+5,572,m+5,13751771),m=m+19;for(var I=h.j();I.k();){var q=I.l();w.k17(40,m-10,18,13,Yr(t4(),q.qg_1)),w.m17(40,m-10,18,13,13751771),w.u17(k[1],m,q.pg_1.rj_1?"-":q.yg_1.toString(),9,o,!0),w.u17(k[2],m,"x"+q.rg_1,9),w.u17(k[3],m,y0().lp(q.pg_1,t.li_1)+" "+y0().kp(q.pg_1,t.li_1),9,o,o,o,152),w.u17(k[4],m,J0().xr(q.qg_1),9,o,o,o,132),w.u17(k[5],m,q.qg_1.eh_1.toString(),9),w.u17(k[6],m,J0().l18(q.qg_1.eh_1).toString(),9),w.u17(k[7],m,Fe(t4(),q.wg_1),9),m=m+17.5}u=w,s=m}Ij(n,r,t,u,s)}function Ij(n,r,t,a,e){var i=L5.mv(t);if(i.m())return U;var l=nn(i,11),u=e+22,s;if(a!=null&&u+44+l.o()*30<=748)s=a;else{var f=r.x17();u=52,s=f}var _=s;_.u17(40,u,"Colors that are easy to mix up",14,o,!0),u=u+16,_.u17(40,u,i.o()>l.o()?"Sort these apart in good light before you start. These are the closest "+l.o()+" of "+i.o()+" pairs.":"Sort these apart in good light before you start.",9,4937059),u=u+12;for(var h=l.j();h.k();){for(var c=h.l(),d=0,w=$1([c.gv_1,c.hv_1]).j();w.k();){var k=w.l(),p=d;d=p+1|0;var m=z0(p);_.k17(40+g(m,42),u,42,22,Yr(t4(),k.dv_1)),_.u17(40+g(m,42)+21,u+14.5,k.ev_1.toString(),10,Le(t4(),k.dv_1),!0,!0)}_.m17(40,u,84,22,13751771),_.u17(136,u+14.5,""+c.gv_1.ev_1+" "+J0().xr(c.gv_1.dv_1)+" (x"+c.gv_1.fv_1+") and "+c.hv_1.ev_1+" "+J0().xr(c.hv_1.dv_1)+" (x"+c.hv_1.fv_1+")",9.5,o,o,o,330),_.u17(476,u+14.5,c.jv_1,9.5,o,!0),u=u+30}}function hc(n,r,t,a,e,i,l){this.m18_1=n,this.n18_1=r,this.o18_1=t,this.p18_1=a,this.q18_1=e,this.r18_1=i,this.s18_1=l}function qj(n,r){for(var t=V(),a={_v:V()},e=r.ti_1.j();e.k();){var i=e.l(),l;a._v.m()?l=!1:l=J2(a._v).cq_1!==i.cq_1||i.dq_1,l&&Sl(a,t),a._v.f(i),i.dq_1&&Sl(a,t)}return Sl(a,t),t}function xj(n,r,t){r.u17(40,52,"Section map",18,o,!0),r.u17(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.mi_1,l=e/t.ni_1,u=Math.min(i,l),s=(612-u*t.mi_1)/2,f=92,_=Gj,h=0,c=t.ni_1;if(h<c)do{var d=h;h=h+1|0;for(var w=0;w<t.mi_1;){var k=t.oi_1[g(d,t.mi_1)+w|0],p=t.yi_1,m=(p==null?null:p[g(d,t.mi_1)+w|0])===!0,b=1;n:for(;;){var j;if((w+b|0)<t.mi_1&&t.oi_1[(g(d,t.mi_1)+w|0)+b|0]===k){var B=t.yi_1;j=(B==null?null:B[(g(d,t.mi_1)+w|0)+b|0])===!0===m}else j=!1;if(!j)break n;b=b+1|0}if(!m){var y=Y().zk_1.t1(k);y==null||r.k17(s+w*u,f+d*u,b*u+.2,u+.2,_(y))}w=w+b|0}}while(h<c);var C=(t.mi_1+15|0)/16|0,I=(t.ni_1+15|0)/16|0,q=0;if(q<I)do{var x=q;q=q+1|0;var A=0;if(A<C)do{var M=A;A=A+1|0;var P=g(M,16),L=g(x,16),O=t.mi_1-P|0,R=Math.min(16,O),F=t.ni_1-L|0,D=Math.min(16,F);r.l17(s+P*u,f+L*u,R*u,D*u,1119e3,1.2);var G=Math.min(R,D)*u*.34,z=Math.min(22,G),$=s+(P+R/2)*u,X=f+(L+D/2)*u;r.p17($,X,z*.9,16777215),r.u17($,X+z*.36,Z2(xu(65,x))+(M+1|0),z,o,!0,!0)}while(A<C)}while(q<I)}function Aj(n,r,t,a,e){e=e===o?null:e,r.u17(40,52,a.m18_1,17,o,!0,o,532),r.u17(40,70,a.n18_1,9.5,4937059,o,o,532);var i=92,l=i/t.mi_1,u=64/t.ni_1,s=Math.min(l,u),f=572-t.mi_1*s;r.k17(f,84,t.mi_1*s,t.ni_1*s,15067115),r.k17(f+a.p18_1*s,84+a.q18_1*s,a.r18_1*s,a.s18_1*s,14034984),r.m17(f,84,t.mi_1*s,t.ni_1*s,4937059),r.u17(40,96,"Columns "+(a.p18_1+1|0)+"-"+(a.p18_1+a.r18_1|0)+", rows "+(a.q18_1+1|0)+"-"+(a.q18_1+a.s18_1|0),9.5,o,!0);for(var _=160,h=a.o18_1,c=V(),d=h.j();d.k();){var w=d.l(),k=w.gq_1;ln(c,k)}for(var p=x0(),m=c.j();m.k();){var b=m.l(),j=E(b.pg_1,b.qg_1.eh_1),B=p.t1(j),y;if(B==null){var C=V();p.r2(j,C),y=C}else y=B;var I=y;I.f(b)}var q=p.o(),x=14*((q+1|0)/2|0)+30,A=Math.min(350,x),M=792-_-A-62,P;if(J2(a.o18_1).dq_1)P=h0();else{for(var L=a.o18_1,O=V(),R=L.j();R.k();){var F=R.l(),D=F.eq_1;ln(O,D)}P=O}var G=P,z=a.r18_1,$;n:{var X=G.j();if(!X.k()){$=null;break n}for(var W=X.l(),K=(W.ko_1+W.mo_1|0)-a.p18_1|0;X.k();){var H=X.l(),Q=(H.ko_1+H.mo_1|0)-a.p18_1|0;u2(K,Q)<0&&(K=Q)}$=K}var J=$,Z=J??0,r1=Math.max(z,Z),n1=a.s18_1,t1;n:{var T=G.j();if(!T.k()){t1=null;break n}for(var a1=T.l(),i1=(a1.lo_1+a1.no_1|0)-a.q18_1|0;T.k();){var l1=T.l(),h1=(l1.lo_1+l1.no_1|0)-a.q18_1|0;u2(i1,h1)<0&&(i1=h1)}t1=i1}var v1=t1,p1=v1??0,b1=Math.max(n1,p1),_1=512/r1,m1=M/b1,f1=Math.min(_1,m1),o1=(612-f1*r1)/2+8,c1=_;if(J2(a.o18_1).dq_1){r.k17(o1,c1,a.r18_1*f1,a.s18_1*f1,2830394);for(var G1=t.qi_1.j();G1.k();){var w1=G1.l();r.l17(o1+w1.ko_1*f1,c1+w1.lo_1*f1,w1.mo_1*f1,w1.no_1*f1,16777215,1.2)}for(var L1=t.ri_1.j();L1.k();){var N1=L1.l(),q1=o1+N1.ku_1*f1,C1=c1+N1.lu_1*f1,k1=f1*.32,g1=Math.max(2.5,k1);r.p17(q1,C1,g1,16765952)}}else r.k17(o1,c1,a.r18_1*f1,a.s18_1*f1,15987958);var Z1=v6(f1*.46,4,12),S1=G.j();n:for(;S1.k();){var z1=S1.l(),s0=o1+(z1.ko_1-a.p18_1|0)*f1,r0=c1+(z1.lo_1-a.q18_1|0)*f1,K1=z1.mo_1*f1,l0=z1.no_1*f1;if(y0().m12(z1.io_1,t.li_1)){var J1=s0+K1/2,a0=r0+l0/2,Q1=Math.min(K1,l0);r.p17(J1,a0,Q1*.47,Yr(n,z1.jo_1))}else r.k17(s0+.4,r0+.4,K1-.8,l0-.8,Yr(n,z1.jo_1));var e0=t.wi_1.t1(z1.jo_1.eh_1),V1;if(e0==null)continue n;V1=e0;var w0=V1,c0=0,g0=z1.no_1;if(c0<g0)do{var B0=c0;c0=c0+1|0;var u0=0,S0=z1.mo_1;if(u0<S0)do{var k0=u0;u0=u0+1|0,r.u17(s0+(k0+.5)*f1,r0+(B0+.5)*f1+Z1*.36,w0.toString(),Z1,Le(n,z1.jo_1),!0,!0)}while(u0<S0)}while(c0<g0)}var v0=0,f0=a.r18_1;if(v0<=f0)do{var b0=v0;v0=v0+1|0,r.n17(o1+b0*f1,c1,o1+b0*f1,c1+a.s18_1*f1,((a.p18_1+b0|0)%4|0)===0?4937059:13751771,((a.p18_1+b0|0)%4|0)===0?.7:.25)}while(b0!==f0);var p0=0,g2=a.s18_1;if(p0<=g2)do{var Z0=p0;p0=p0+1|0,r.n17(o1,c1+Z0*f1,o1+a.r18_1*f1,c1+Z0*f1,((a.q18_1+Z0|0)%4|0)===0?4937059:13751771,((a.q18_1+Z0|0)%4|0)===0?.7:.25)}while(Z0!==g2);if(e!=null){var d0=!1,R0=G.j();n:for(;R0.k();){var A0=R0.l(),G0=o1+(A0.ko_1-a.p18_1|0)*f1,U0=c1+(A0.lo_1-a.q18_1|0)*f1,N0=A0.mo_1*f1,P0=A0.no_1*f1;if(e.e10_1){if(!e.c10_1.r(A0.ho_1))continue n;var C2=f1*.12,I2=Math.max(1.2,C2);r.k17(G0+N0*.15,U0+P0-I2-.8,N0*.7,I2,Le(n,A0.jo_1))}else{if(!e.b10_1.r(A0.ho_1))continue n;r.l17(G0+1.2,U0+1.2,N0-2.4,P0-2.4,1119e3,2.2),r.l17(G0+1.2,U0+1.2,N0-2.4,P0-2.4,16777215,.6)}d0=!0}d0&&r.u17(40,112,e.e10_1?"A bar under a brick: you may swap it for shorter bricks. Keep every other brick whole.":"A bold outline: keep this part whole. See Make it yours.",8.5,4937059)}var S2=f1*.6,I0=Math.min(7.5,S2),n2=f1<11?4:1,D0=0,f2=a.r18_1;if(D0<f2)do{var T0=D0;D0=D0+1|0,(T0===0||(((a.p18_1+T0|0)+1|0)%n2|0)===0)&&r.u17(o1+(T0+.5)*f1,c1-4,""+((a.p18_1+T0|0)+1|0),I0,4937059,o,!0)}while(D0<f2);var k2=0,O2=a.s18_1;if(k2<O2)do{var i2=k2;k2=k2+1|0,(i2===0||(((a.q18_1+i2|0)+1|0)%n2|0)===0)&&r.u17(o1-4-Jr().s17(""+((a.q18_1+i2|0)+1|0),I0,!1),c1+(i2+.5)*f1+I0*.36,""+((a.q18_1+i2|0)+1|0),I0,4937059)}while(k2<O2);var $0=c1+b1*f1+24;r.u17(40,$0,"Parts for this section",10.5,o,!0),$0=$0+16;for(var p2=a.o18_1,H0=V(),s4=p2.j();s4.k();){var B4=s4.l(),a4=B4.gq_1;ln(H0,a4)}for(var o2=x0(),G2=H0.j();G2.k();){var N2=G2.l(),v4=E(N2.pg_1,N2.qg_1.eh_1),F4=o2.t1(v4),C4;if(F4==null){var I4=V();o2.r2(v4,I4),C4=I4}else C4=F4;var O4=C4;O4.f(N2)}for(var e4=o2.v1(),W2=j1(M1(e4,10)),f4=e4.j();f4.k();){for(var _2=f4.l(),o4=J2(_2),Yn=0,kr=_2.j();kr.k();){var pr=kr.l(),A3=Yn;Yn=A3+pr.rg_1|0}var Zn=Yn,mr=E(o4,Zn);W2.f(mr)}for(var Pn=Wj,on=new nt(Pn),_n=E0(W2,on),N4=g(m0(X1((746-$0)/14),1),2),D4=0,V4=nn(_n,N4).j();V4.k();){var hn=V4.l(),br=D4;D4=br+1|0;var i6=z0(br),cn=hn.qb(),jr=hn.rb(),dn=40+(i6%2|0)*(532/2),Qn=$0+g(i6/2|0,14);r.k17(dn,Qn-9,15,11,Yr(t4(),cn.qg_1)),r.m17(dn,Qn-9,15,11,13751771);var mt=cn.pg_1.rj_1?"":"#"+cn.yg_1+" ";r.u17(dn+20,Qn,mt+" x"+jr+"  "+y0().ss(cn.pg_1,t.li_1)+", "+J0().xr(cn.qg_1)+" (BL "+cn.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}_n.o()>N4&&r.u17(40,750,"+"+(_n.o()-N4|0)+" more lots: see the parts list.",8,4937059)}function cc(n,r,t,a){var e=new H2(262144),i=V();e.wv(`%PDF-1.4
`);var l=37,u=D2(l);e.qv(u);for(var s=new Int32Array([226,227,207,211]),f=0,_=s.length;f<_;){var h=s[f];f=f+1|0,e.qv(h)}var c=10,d=D2(c);e.qv(d);var w=7,k=te(t),p=r2(k," ",o,o,o,o,Uj(w));vr(i,e,Xj(e)),vr(i,e,$j(e,t,p)),vr(i,e,Hj(e)),vr(i,e,Kj(e)),vr(i,e,Jj(a,e)),vr(i,e,Yj(e,r));for(var m=V(),b=t.j();b.k();)for(var j=b.l(),B=j.h17_1.j();B.k();){var y=B.l(),C;n:{var I;if(N(m,R1)?I=m.m():I=!1,I){C=!0;break n}for(var q=m.j();q.k();){var x=q.l();if(x===y){C=!1;break n}}C=!0}C&&m.f(y)}for(var A=w+g(t.o(),2)|0,M=0,P=t.j();P.k();){var L=P.l(),O=M;M=O+1|0;for(var R=z0(O),F=(w+g(R,2)|0)+1|0,D=L.h17_1,G=j1(M1(D,10)),z=0,$=D.j();$.k();){var X=$.l(),W=z;z=W+1|0;var K=z0(W)+1|0,H;n:{for(var Q=0,J=m.j();J.k();){var Z=J.l();if(Z===X){H=Q;break n}Q=Q+1|0}H=-1}var r1=" /P"+K+" "+(A+H|0)+" 0 R";G.f(r1)}var n1=r2(G,"");vr(i,e,Zj(e,F,n1)),vr(i,e,Qj(L,e))}for(var t1=m.j();t1.k();){var T=t1.l();vr(i,e,Vj(T,e))}var a1=e.pv_1;e.wv(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var i1=i.j();i1.k();){var l1=i1.l();e.wv(En(l1.toString(),10,48)+` 00000 n 
`)}return e.wv(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+a1+`
%%EOF
`),e.xv()}function V6(n){this.t18_1=n}v(V6).ha=function(n,r){return this.t18_1(n,r)},v(V6).compare=function(n,r){return this.ha(n,r)},v(V6).h2=function(){return this.t18_1},v(V6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(V6).hashCode=function(){return I1(this.h2())};function nt(n){this.u18_1=n}v(nt).ha=function(n,r){return this.u18_1(n,r)},v(nt).compare=function(n,r){return this.ha(n,r)},v(nt).h2=function(){return this.u18_1},v(nt).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(nt).hashCode=function(){return I1(this.h2())};function Mj(n){return""+(g(n,8)/10|0)+"."+(g(n,8)%10|0)}function Pj(n){return""+n.q1()+" x "+n.p1()}function Sj(n,r){var t=n.a18_1.y1_1,a=r.a18_1.y1_1;return i0(t,a)}function Rj(){return wl()}function ja(n,r,t,a){if(n._v+a<=742)return U;r._v=t.x17(),r._v.u17(40,52,"Make it yours (continued)",18,o,!0),n._v=84}function ai(n,r,t,a,e,i){e=e===o?1119e3:e,i=i===o?0:i;for(var l=yj(t4(),a,9.5,!1,532-i).j();l.k();){var u=l.l();ja(r,n,t,13),n._v.u17(40+i,r._v,u,9.5,e),r._v=r._v+13}}function dc(n,r,t,a){ja(r,n,t,60),n._v.u17(40,r._v,a,13,o,!0),r._v=r._v+18}function wc(n,r,t,a){n._v=n._v+8,ja(n,r,t,44),r._v.u17(40,n._v,a,10.5,o,!0),r._v.o17(40,n._v+5,572,n._v+5,13751771),n._v=n._v+19}function Tj(n){return n.pz()}function Lj(n){return n===1?"1 part":""+n+" parts"}function Fj(){return!0}function Oj(n){return""+(g(n,8)/10|0)+"."+(g(n,8)%10|0)}function Nj(n){return n.pg_1.rj_1}function Dj(n){return n.yg_1}function zj(n){return function(r){return y0().lp(r.pg_1,n.li_1)}}function Sl(n,r){if(n._v.m())return U;var t=J2(n._v).iq_1,a=J2(n._v).zp_1,e=pi(n._v).zp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,l=i+": "+J2(n._v).cq_1,u=J2(n._v).bq_1,s;n._v.o()===1?s=u:s=null;var f=s;r.f(new hc(l,f??"Place one color group at a time, in the order listed.",n._v,t.tu_1,t.uu_1,t.vu_1,t.wu_1)),n._v=V()}function Gj(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function Wj(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return i0(t,a)}function vr(n,r,t){n.f(r.pv_1),r.wv(""+n.o()+` 0 obj
`),t(),r.wv(`
endobj
`)}function Rl(n,r,t){var a=G6().pw(t);n.wv("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.vv(a),n.wv(`
endstream`)}function Uj(n){return function(r){return""+(n+g(r,2)|0)+" 0 R"}}function Xj(n){return function(){return n.wv("<< /Type /Catalog /Pages 2 0 R >>"),U}}function $j(n,r,t){return function(){return n.wv("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),U}}function Hj(n){return function(){return n.wv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),U}}function Kj(n){return function(){return n.wv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),U}}function Jj(n,r){return function(){for(var t=g(n.x18_1.length,6),a=Rr(t),e=n.x18_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(En(k6(u&16777215,16),6,48))}var s=a.toString();return Rl(r,"/Type /XObject /Subtype /Image /Width "+n.v18_1+" /Height "+n.w18_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.x18_1.length-1|0)+" <"+s+">]",n.y18_1),U}}function Yj(n,r){return function(){for(var t=r,a=j1(B1(t)),e=0;e<B1(t);){var i=U2(t,e);e=e+1|0;var l=D2(i),u=En(k6(l,16),4,48);a.f(u)}return n.wv("<< /Title <FEFF"+r2(a,"")+"> /Creator <"+Jr().t17("StudCraft")+"> >>"),U}}function Zj(n,r,t){return function(){return n.wv("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),U}}function Qj(n,r){return function(){return Rl(r,"",Wt(n.g17_1.toString())),U}}function Vj(n,r){return function(){for(var t=g(n.x18_1.length,6),a=Rr(t),e=n.x18_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(En(k6(u&16777215,16),6,48))}var s=a.toString();return Rl(r,"/Type /XObject /Subtype /Image /Width "+n.v18_1+" /Height "+n.w18_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.x18_1.length-1|0)+" <"+s+">]",n.y18_1),U}}function rt(){Tl=this,this.d18_1=612,this.e18_1=792,this.f18_1=40,this.g18_1=4937059,this.h18_1=13751771,this.i18_1=1976635;var n=this;n.j18_1=Rj;var r=this;r.k18_1=Fj}v(rt).z18=function(n,r){var t=b3.a19(n),a=new ti(t);Ej(this,a.x17(),t,r),Cj(this,a,r);var e=this.j18_1(),i=e.mz_1?er().i12(r):null;oc(this,a,i,e.nz_1?er().k12(r):null),xj(this,a.x17(),r);for(var l=r.cj_1,u=j1(M1(l,10)),s=l.j();s.k();){var f=s.l(),_=f.cp_1;u.f(_)}for(var h=r3(n3(u)),c=0,d=new ba,w=r.li_1.xj_1.equals(E2()),k=qj(this,r).j();k.k();){var p=k.l(),m,b=La(p.o18_1);if((b==null?null:b.cq_1)==="Frame"?m=c<h.o():m=!1,m){var j=h.n(c);c=c+1|0,lc(this,a,r.cj_1,j,w,r.mi_1,r.ni_1,this.b19(r),P1().xp(r.cj_1)?p.m18_1:j6(p.m18_1,"Frame",J2(p.o18_1).aq_1),J2(p.o18_1).bq_1,o,vc(this,r.cj_1),r.li_1.yj_1.co()!=null,d,i)}else Aj(this,a.x17(),r,p,i)}for(var B=0,y=a.w17_1.j();y.k();){var C=y.l(),I=B;B=I+1|0;var q=z0(I);q>0&&(C.o17(40,758,572,758,13751771),C.u17(40,770,t,8,4937059,o,o,360),C.u17(512,770,"Page "+(q+1|0)+" of "+a.w17_1.o(),8,4937059))}return cc(this,t,a.w17_1,P2().m19(r,1200))},v(rt).n19=function(n,r,t,a,e,i,l,u){var s=b3.a19(n),f=new ti(s),_=Pl(this,r),h=vc(this,r),c=f.x17();c.k17(0,0,612,96,1976635),c.u17(40,46,s,24,16777215,!0,o,532),c.u17(40,72,"Frame building instructions",12,13358561);var d=new ba,w;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.cp_1!==4&&k.f(m)}w=fc(this,c,r,k,h0(),t,a,l,40,120,532,430,h)}else{for(var b=l.m()&&i?Al(this,t,a):l,j=V(),B=b.j();B.k();){var y=B.l(),C=sr().e17(y,t,a,3);ln(j,C)}for(var I=j,q=V(),x=r.j();x.k();){var A=x.l();A.cp_1!==4&&q.f(A)}for(var M=j1(M1(q,10)),P=q.j();P.k();){var L=P.l(),O=sr().x16(L,t,a,3,0,!1);M.f(O)}var R=Y2(I,M);c.i17(w2().q16(R,X1(532*2.4),X1(430*2.4)).t15_1,40,120,532,430),w=550}for(var F=w,D=0,G=_.j();G.k();){var z=G.l();D=D+z.c18_1*Y().eo(z.a18_1,z.b18_1)}for(var $=0,X=_.j();X.k();){var W=X.l();$=$+W.c18_1*Y().fo(W.a18_1,W.b18_1)}for(var K=Mj,H=Y2(Y2($1([E("Goes around",""+t+" x "+a+" studs ("+K(t)+" x "+K(a)+" cm)"),E("Parts",""+r.o()+" in "+_.o()+" lots")]),u),n4(E("Estimated cost",Fe(this,D)+" Pick a Brick, "+Fe(this,$)+" BrickLink"))),Q=0,J=H.j();J.k();){var Z=J.l(),r1=Q;Q=r1+1|0;var n1=z0(r1),t1=Z.qb(),T=Z.rb(),a1=F+34+g(n1,17);c.u17(40,a1,t1,10,4937059),c.u17(132,a1,T,10,o,!0,o,440)}c.u17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var i1=f.x17();i1.u17(40,52,"Parts list",18,o,!0),i1.u17(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var l1=96,h1=_.j();h1.k();){var v1=h1.l();if(e){var p1=i1,b1=l1,_1=h.t1(E(v1.a18_1,v1.b18_1.eh_1));p1.u17(40,b1,""+(_1??0),11,o,!0),i1.k17(64,l1-10,18,13,Yr(this,v1.b18_1)),i1.m17(64,l1-10,18,13,13751771)}else{var m1=i1,f1=48,o1=l1-4,c1=h.t1(E(v1.a18_1,v1.b18_1.eh_1));Ml(this,m1,f1,o1,c1??0),i1.i17(d.z17(v1.a18_1,v1.b18_1.eh_1),60,l1-16,30,22)}i1.u17(94,l1,"x"+v1.c18_1,10,o,!0),i1.u17(126,l1,v1.a18_1.jj_1+" "+v1.a18_1.kj_1,10,o,o,o,220),i1.u17(356,l1,J0().xr(v1.b18_1)+" (BL "+v1.b18_1.eh_1+")",10,o,o,o,190),l1=l1+25,l1>732&&(i1=f.x17(),i1.u17(40,52,"Parts list (continued)",18,o,!0),l1=84)}var G1=this.j18_1(),w1=l.m()&&i?Al(this,t,a):l,L1=G1.mz_1?er().j12(r,t,a,e,i,w1):null;oc(this,f,L1,G1.nz_1?er().l12(r,t,a,e,i,w1):null);for(var N1=1,q1=j1(M1(r,10)),C1=r.j();C1.k();){var k1=C1.l(),g1=k1.cp_1;q1.f(g1)}for(var Z1=r3(n3(q1)).j();Z1.k();){var S1=Z1.l(),z1=P1().b12(S1,e,i),s0=z1.qb(),r0=z1.rb();N1=lc(this,f,r,S1,e,t,a,l,"Step "+N1+": "+j6(s0,"Frame \xB7 ",""),mj(this,S1,r0,l.m()&&!i),N1,h,i,d,L1)}jj(this,f,s);var K1=new Int32Array([16777215]),l0=new Int8Array([0]);return cc(this,s,f.w17_1,new We(1,1,K1,l0))},v(rt).o19=function(n,r,t,a,e,i,l,u,s){return e=e===o?!1:e,i=i===o?!1:i,l=l===o?h0():l,u=u===o?h0():u,s===o?this.n19(n,r,t,a,e,i,l,u):s.n19.call(this,n,r,t,a,e,i,l,u)},v(rt).b19=function(n){for(var r=n.qi_1,t=j1(M1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.ko_1,e.lo_1,e.mo_1,e.no_1,e.jo_1.eh_1]);t.f(i)}return t},v(rt).p19=function(n,r){for(var t=r.cj_1,a=j1(M1(t,10)),e=t.j();e.k();){var i=e.l(),l=i.wo_1;a.f(l)}for(var u=n3(a),s=V(),f=u.j();f.k();){var _=f.l(),h=Y().zk_1.t1(_),c;h==null?c=null:c=J0().xr(h);var d=c;d==null||s.f(d)}var w=r3(s);return this.n19(n+" frame",r.cj_1,r.mi_1,r.ni_1,r.li_1.xj_1.equals(E2()),r.li_1.yj_1.co()!=null,this.b19(r),$1([E("Backing",r.li_1.yj_1.zn_1),E("Color",r2(w,", "))]))};var Tl;function t4(){return Tl==null&&new rt,Tl}function Ll(){}v(Ll).mv=function(n){var r=P2().m19(n,240);return E(r.v18_1,r.w18_1)};var Fl;function HI(){return Fl}function Oe(){Ol=this,this.fr_1=ae([E(5,"Red"),E(3,"Yellow"),E(7,"Blue"),E(6,"Green"),E(4,"Orange"),E(36,"Bright Green"),E(77,"Pearl Dark Gray"),E(236,"Neon Yellow"),E(241,"Medium Tan")]),this.gr_1=ae([E(1,15),E(11,0),E(86,71),E(85,72),E(5,4),E(3,14),E(7,1),E(6,2),E(4,25),E(2,19),E(88,70),E(34,27),E(156,322),E(63,272),E(59,320),E(69,28),E(80,288),E(110,191),E(150,84),E(120,308),E(42,73),E(71,26),E(104,29),E(89,85),E(39,3),E(220,353),E(153,321),E(105,212),E(103,226),E(48,378),E(55,379),E(155,330),E(154,31),E(157,30),E(152,323),E(28,92),E(90,78),E(36,10),E(115,297),E(95,179),E(68,484),E(47,5),E(54,373),E(72,313),E(25,12),E(73,112),E(21,334),E(99,151),E(77,87),E(65,82),E(49,503),E(10,8),E(9,7),E(236,368),E(158,326),E(67,80),E(167,402),E(241,371)])}v(Oe).xr=function(n){var r=this.fr_1.t1(n.eh_1),t;if(r==null){var a;if(Y().vt(n.eh_1))a=null;else{var e=K2().q19(n.eh_1);a=e==null?null:e.y19_1}t=a}else t=r;var i=t;return i??n.fh_1},v(Oe).l18=function(n){var r=this.gr_1.t1(n),t;if(r==null){var a=K2().q19(n),e;if(a==null)e=null;else{var i=a.t19_1;e=i??a.r19_1}t=e}else t=r;var l=t,u;if(l==null){var s="No LDraw color for BrickLink "+n;throw Q0(u1(s))}else u=l;return u},v(Oe).hr=function(n){var r=K2().q19(n);return r==null?null:r.r19_1};var Ol;function J0(){return Ol==null&&new Oe,Ol}function Ne(){}v(Ne).z19=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var l=Y().xt(r),u=qr(),s=l.j();s.k();){var f=s.l(),_=f.eh_1;u.f(_)}i=u}e=i}for(var h=e,c=u1(j4(T2(n)?n:d1())).toLowerCase(),d=rn(c,40),w=a??Y().wk_1,k=V(),p=w.j();p.k();){var m=p.l(),b;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var j,B,y,C,I;if(B1(d)===0)I=!0;else{var q=m.fh_1.toLowerCase();I=K0(q,d)}if(I)C=!0;else{var x=J0().xr(m).toLowerCase();C=K0(x,d)}C?y=!0:y=m.eh_1.toString()===d,y?B=!0:B="bl"+d=="bl"+m.eh_1,B?j=!0:j=J0().l18(m.eh_1).toString()===d,b=j}else b=!1;b&&k.f(m)}return k},v(Ne).a1a=function(n,r,t,a,e){var i;if(e==null)i=null;else{var l;e.m()?l=null:l=e,i=l}var u=i,s;if(u==null){var f;a==null?f=null:f=Y().xt(a);var _=f,h=_??h0(),c;h.m()?c=Y().wk_1:c=h,s=c}else s=u;var d=s,w=Z3(F1(n,0,255),F1(r,0,255),F1(t,0,255)),k;n:{var p=d.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var b=m,j=Y().vn(w[0],w[1],w[2],b);do{var B=p.l(),y=Y().vn(w[0],w[1],w[2],B);u2(j,y)>0&&(m=B,j=y)}while(p.k());k=m}var C=k;return C??Y().al_1},v(Ne).b1a=function(n){var r=u1(j4(T2(n)?n:d1())),t=O9(r,"#"),a;n:{for(var e=0;e<B1(t);){var i=U2(t,e);if(e=e+1|0,!o3("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var l;switch(t.length){case 3:for(var u=0,s=0;s<B1(t);){var f=U2(t,s);s=s+1|0;var _=u,h=mp(f,16);u=_<<8|g(h,17)}l=u;break;case 6:l=A8(t,16);break;default:l=null;break}return l};var De;function KI(){return De}var gc;function ya(){if(gc)return U;gc=!0,kc=new ze("NONE",0,"Off",!1,!1),pc=new ze("HORIZONTAL",1,"Left-right",!0,!1),mc=new ze("VERTICAL",2,"Top-bottom",!1,!0),bc=new ze("BOTH",3,"Both",!0,!0)}var kc,pc,mc,bc;function ny(){return ya(),[jc(),ty(),ay(),ey()]}function ry(){return ya(),Nl==null&&(Nl=b4(ny())),Nl}var Nl;function ze(n,r,t,a,e){U1.call(this,n,r),this.e1a_1=t,this.f1a_1=a,this.g1a_1=e}function Zr(n){n.r1a_1.z3();var r=0,t=n.n1a_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.l1a_1;if((e==null?null:e[a])!==!0){var i=n.r1a_1,l=n.n1a_1[a],u=n.r1a_1.t1(n.n1a_1[a]),s=(u??0)+1|0;i.r2(l,s)}}while(r<=t)}function ei(n,r){var t=Y().zk_1;if(!(N(t,o0)?t:d1()).r1(r)){var a="Not a catalog color";throw E1(u1(a))}return U}function tt(n,r,t,a){var e;if(n.n1a_1[r]===t)e=!0;else{var i=n.l1a_1;e=(i==null?null:i[r])===!0}if(e)return U;var l;if(n.k1a_1!=null){var u=n.r1a_1.t1(t),s=u??0,f=n.k1a_1.t1(t);l=s>=(f??0)}else l=!1;if(l)return n.s1a_1=n.s1a_1+1|0,U;if(!(N(a,o0)?a:d1()).r1(r)){var _=n.n1a_1[r];a.r2(r,_)}var h=n.r1a_1,c=n.n1a_1[r],d=n.r1a_1.t1(n.n1a_1[r]),w=(d??1)-1|0;h.r2(c,w);var k=n.r1a_1,p=n.r1a_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.n1a_1[r]=t}function at(n,r){for(var t=j1(g(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),l=e.q1();n.n1a_1[i]!==l&&(t.f(i),t.f(l),t.f(n.n1a_1[i]))}return t.m()?!1:(n.o1a_1.gb(Fa(t)),n.o1a_1.cb_1>n.j1a_1&&n.o1a_1.hb(),n.p1a_1.z3(),!0)}function ii(n,r,t,a){var e=V();return e.f(E(r,t)),a.f1a_1&&e.f(E((n.h1a_1-1|0)-r|0,t)),a.g1a_1&&e.f(E(r,(n.i1a_1-1|0)-t|0)),a.f1a_1&&a.g1a_1&&e.f(E((n.h1a_1-1|0)-r|0,(n.i1a_1-1|0)-t|0)),e.y3()}function li(n,r,t,a,e,i,l){if(n.n1a_1[l]===t&&!n.t1a(l)&&(tt(n,l,r,a),n.n1a_1[l]===r)){var u=i._v;i._v=u+1|0,e[u]=l}}function M2(n,r,t,a,e,i,l){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,l=l===o?null:l,this.h1a_1=n,this.i1a_1=r,this.j1a_1=e,this.k1a_1=i,this.l1a_1=l;var u=this;u.m1a_1=t.slice();var s=this;s.n1a_1=a.slice(),this.o1a_1=g9(),this.p1a_1=g9(),this.q1a_1=null,this.r1a_1=j0(),this.s1a_1=0;var f,_,h,c=this.h1a_1;if(1<=c&&c<=256){var d=this.i1a_1;h=1<=d?d<=256:!1}else h=!1;if(h?_=t.length===g(this.h1a_1,this.i1a_1):_=!1,_?f=a.length===t.length:f=!1,!f){var w="Invalid grid";throw E1(u1(w))}var k,p;n:{for(var m=0,b=t.length;m<b;){var j=t[m];m=m+1|0;var B=Y().zk_1;if(!(N(B,o0)?B:d1()).r1(j)){p=!1;break n}}p=!0}if(p){var y;n:{for(var C=0,I=a.length;C<I;){var q=a[C];C=C+1|0;var x=Y().zk_1;if(!(N(x,o0)?x:d1()).r1(q)){y=!1;break n}}y=!0}k=y}else k=!1;if(!k){var A="Unknown color";throw E1(u1(A))}if(!(this.l1a_1==null||this.l1a_1.length===t.length)){var M="Invalid mask";throw E1(u1(M))}Zr(this)}v(M2).t1a=function(n){var r=this.l1a_1;return(r==null?null:r[n])===!0},v(M2).u1a=function(n){var r=this.k1a_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.r1a_1.t1(n);t=e-(i??0)|0}return t},v(M2).v1a=function(){var n=this.k1a_1,r;if(n==null)r=null;else{for(var t=x0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},v(M2).w1a=function(){return this.n1a_1.slice()},v(M2).x1a=function(){return!this.o1a_1.m()},v(M2).y1a=function(){return!this.p1a_1.m()},v(M2).z1a=function(){return!Uw(this.n1a_1,this.m1a_1)},v(M2).a1b=function(){var n=hd(this.n1a_1),r;n:{var t;if(N(n,R1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var l=e;e=e+1|0;var u=l;this.n1a_1[u]!==this.m1a_1[u]&&(a=a+1|0,q4(a))}while(l!==i);r=a}return r},v(M2).b1b=function(){this.q1a_1==null&&(this.q1a_1=x0())},v(M2).c1b=function(){var n=this.q1a_1,r;if(n==null)return!1;r=n;var t=r;return this.q1a_1=null,at(this,t)},v(M2).d1b=function(n,r,t,a,e){t==null||ei(this,t);var i=F1(a,1,16),l=(-(i-1|0)|0)/2|0;this.s1a_1=0;var u;n:{var s=this.q1a_1;if(s!=null){for(var f=ii(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),d=l,w=l+i|0;if(d<w)do{var k=d;d=d+1|0;var p=l,m=l+i|0;if(p<m)r:do{var b=p;p=p+1|0;var j=h+b|0,B=c+k|0;if(!(0<=j&&j<this.h1a_1)||!(0<=B&&B<this.i1a_1))continue r;var y=g(B,this.h1a_1)+j|0;tt(this,y,t??this.m1a_1[y],s)}while(p<m)}while(d<w)}u=!0;break n}for(var C=x0(),I=ii(this,n,r,e).j();I.k();){var q=I.l(),x=q.qb(),A=q.rb(),M=l,P=l+i|0;if(M<P)do{var L=M;M=M+1|0;var O=l,R=l+i|0;if(O<R)r:do{var F=O;O=O+1|0;var D=x+F|0,G=A+L|0;if(!(0<=D&&D<this.h1a_1)||!(0<=G&&G<this.i1a_1))continue r;var z=g(G,this.h1a_1)+D|0;tt(this,z,t??this.m1a_1[z],C)}while(O<R)}while(M<P)}u=at(this,C)}return u},v(M2).e1b=function(n,r,t,a,e,i,l){var u=n,s=r,f=hv(t-n|0),_=-hv(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,d=f+_|0,w=!1;n:for(;;){if(w=this.d1b(u,s,e,i,l)||w,u===t&&s===a)break n;var k=g(2,d);k>=_&&(d=d+_|0,u=u+h|0),k<=f&&(d=d+f|0,s=s+c|0)}return w},v(M2).f1b=function(n,r,t,a){if(ei(this,t),!(0<=n&&n<this.h1a_1)||!(0<=r&&r<this.i1a_1))return!1;var e;n:{this.s1a_1=0;var i=x0(),l=ii(this,n,r,a).j();r:for(;l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=g(f,this.h1a_1)+s|0,h=this.n1a_1[_];if(h===t)continue r;var c=new Int32Array(this.n1a_1.length),d=0,w={_v:0};if(this.t1a(_)||(tt(this,_,t,i),this.n1a_1[_]!==t))continue r;var k=w._v;for(w._v=k+1|0,c[k]=_;d<w._v;){var p=d;d=p+1|0;var m=c[p],b=m%this.h1a_1|0;b>0&&li(this,t,h,i,c,w,m-1|0),(b+1|0)<this.h1a_1&&li(this,t,h,i,c,w,m+1|0),m>=this.h1a_1&&li(this,t,h,i,c,w,m-this.h1a_1|0),(m+this.h1a_1|0)<this.n1a_1.length&&li(this,t,h,i,c,w,m+this.h1a_1|0)}}if(this.s1a_1>0){for(var j=i.w1().j();j.k();){var B=j.l(),y=B.p1(),C=B.q1();this.n1a_1[y]=C}Zr(this),e=!1;break n}var I=this.q1a_1;if(I!=null){for(var q=i.w1().j();q.k();){var x=q.l(),A=x.p1(),M=x.q1();(N(I,o0)?I:d1()).r1(A)||I.r2(A,M)}e=!0;break n}e=at(this,i)}return e},v(M2).g1b=function(n,r){if(ei(this,r),n===r)return!1;var t;n:{this.s1a_1=0;var a=x0(),e=0,i=this.n1a_1.length-1|0;if(e<=i)do{var l=e;e=e+1|0,this.n1a_1[l]===n&&tt(this,l,r,a)}while(e<=i);if(this.s1a_1>0){for(var u=a.w1().j();u.k();){var s=u.l(),f=s.p1(),_=s.q1();this.n1a_1[f]=_}Zr(this),t=!1;break n}var h=this.q1a_1;if(h!=null){for(var c=a.w1().j();c.k();){var d=c.l(),w=d.p1(),k=d.q1();(N(h,o0)?h:d1()).r1(w)||h.r2(w,k)}t=!0;break n}t=at(this,a)}return t},v(M2).h1b=function(n,r,t,a,e,i){e==null||ei(this,e);var l=Math.min(n,t),u=F1(l,0,this.h1a_1-1|0),s=Math.max(n,t),f=F1(s,0,this.h1a_1-1|0),_=Math.min(r,a),h=F1(_,0,this.i1a_1-1|0),c=Math.max(r,a),d=F1(c,0,this.i1a_1-1|0),w;n:{this.s1a_1=0;var k=x0(),p=h;if(p<=d)do{var m=p;p=p+1|0;var b=u;if(b<=f)do{var j=b;b=b+1|0;for(var B=ii(this,j,m,i).j();B.k();){var y=B.l(),C=y.qb(),I=y.rb(),q=g(I,this.h1a_1)+C|0;tt(this,q,e??this.m1a_1[q],k)}}while(j!==f)}while(m!==d);if(this.s1a_1>0){for(var x=k.w1().j();x.k();){var A=x.l(),M=A.p1(),P=A.q1();this.n1a_1[M]=P}Zr(this),w=!1;break n}var L=this.q1a_1;if(L!=null){for(var O=k.w1().j();O.k();){var R=O.l(),F=R.p1(),D=R.q1();(N(L,o0)?L:d1()).r1(F)||L.r2(F,D)}w=!0;break n}w=at(this,k)}return w},v(M2).i1b=function(n){var r;if(n.length===this.n1a_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var l=Y().zk_1;if(!(N(l,o0)?l:d1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var u="Invalid grid";throw E1(u1(u))}this.c1b();var s;n:{this.s1a_1=0;var f=x0(),_=0,h=this.n1a_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,tt(this,c,n[c],f)}while(_<=h);if(this.s1a_1>0){for(var d=f.w1().j();d.k();){var w=d.l(),k=w.p1(),p=w.q1();this.n1a_1[k]=p}Zr(this),s=!1;break n}var m=this.q1a_1;if(m!=null){for(var b=f.w1().j();b.k();){var j=b.l(),B=j.p1(),y=j.q1();(N(m,o0)?m:d1()).r1(B)||m.r2(B,y)}s=!0;break n}s=at(this,f)}return s},v(M2).j1b=function(){this.c1b();var n=this.o1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.n1a_1[t[a]]=t[a+1|0],a=a+3|0;return Zr(this),this.p1a_1.gb(t),!0},v(M2).k1b=function(){this.c1b();var n=this.p1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.n1a_1[t[a]]=t[a+2|0],a=a+3|0;return Zr(this),this.o1a_1.gb(t),!0},v(M2).l1b=function(){this.c1b();var n=x0(),r=0,t=this.n1a_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.n1a_1[a]!==this.m1a_1[a]){var e=this.n1a_1[a];n.r2(a,e),this.n1a_1[a]=this.m1a_1[a]}}while(r<=t);return Zr(this),at(this,n)};function et(n,r,t){if(this.m1b_1=n,this.n1b_1=r,this.o1b_1=t,!(this.m1b_1>0&&this.n1b_1>0&&this.o1b_1.length===g(this.m1b_1,this.n1b_1))){var a="Invalid image";throw E1(u1(a))}}function ui(n,r){return X1(v6(n,0,100)/100*r)}function it(){}v(it).p1b=function(n){var r=new Int32Array(n.o1b_1.length),t=0,a=n.n1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.m1b_1;if(i<l)do{var u=i;i=i+1|0,r[g(u,n.n1b_1)+((n.n1b_1-1|0)-e|0)|0]=n.o1b_1[g(e,n.m1b_1)+u|0]}while(i<l)}while(t<a);return new et(n.n1b_1,n.m1b_1,r)},v(it).q1b=function(n){var r=new Int32Array(n.o1b_1.length),t=0,a=n.n1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.m1b_1;if(i<l)do{var u=i;i=i+1|0,r[g((n.m1b_1-1|0)-u|0,n.n1b_1)+e|0]=n.o1b_1[g(e,n.m1b_1)+u|0]}while(i<l)}while(t<a);return new et(n.n1b_1,n.m1b_1,r)},v(it).r1b=function(n){var r=new Int32Array(n.o1b_1.length),t=0,a=n.n1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.m1b_1;if(i<l)do{var u=i;i=i+1|0,r[g(e,n.m1b_1)+((n.m1b_1-1|0)-u|0)|0]=n.o1b_1[g(e,n.m1b_1)+u|0]}while(i<l)}while(t<a);return new et(n.m1b_1,n.n1b_1,r)},v(it).s1b=function(n){var r=new Int32Array(n.o1b_1.length),t=0,a=n.n1b_1;if(t<a)do{var e=t;t=t+1|0;var i=n.o1b_1,l=g((n.n1b_1-1|0)-e|0,n.m1b_1),u=g(e,n.m1b_1),s=g(e+1|0,n.m1b_1),f=i;j2(f,r,l,u,s)}while(t<a);return new et(n.m1b_1,n.n1b_1,r)},v(it).t1b=function(n,r,t,a,e){var i=m2(ui(r,n.m1b_1),n.m1b_1-1|0),l=m2(ui(t,n.n1b_1),n.n1b_1-1|0),u=m0((n.m1b_1-i|0)-ui(a,n.m1b_1)|0,1),s=m0((n.n1b_1-l|0)-ui(e,n.n1b_1)|0,1),f=new Int32Array(g(u,s)),_=0;if(_<s)do{var h=_;_=_+1|0;var c=n.o1b_1,d=g(h,u),w=g(l+h|0,n.m1b_1)+i|0,k=(g(l+h|0,n.m1b_1)+i|0)+u|0,p=c;j2(p,f,d,w,k)}while(_<s);return new et(u,s,f)};var lt;function JI(){return lt}function jc(){return ya(),kc}function ty(){return ya(),pc}function ay(){return ya(),mc}function ey(){return ya(),bc}function O0(n,r,t,a,e,i,l,u,s,f,_){s=s===o?-1:s,f=f===o?!1:f,_=_===o?!1:_,this.vo_1=n,this.wo_1=r,this.xo_1=t,this.yo_1=a,this.zo_1=e,this.ap_1=i,this.bp_1=l,this.cp_1=u,this.dp_1=s,this.ep_1=f,this.fp_1=_}v(O0).toString=function(){return"FramePiece(part="+this.vo_1.toString()+", colorId="+this.wo_1+", x="+this.xo_1+", y="+this.yo_1+", w="+this.zo_1+", h="+this.ap_1+", top="+this.bp_1+", step="+this.cp_1+", corner="+this.dp_1+", turn="+this.ep_1+", stand="+this.fp_1+")"},v(O0).hashCode=function(){var n=this.vo_1.hashCode();return n=g(n,31)+this.wo_1|0,n=g(n,31)+this.xo_1|0,n=g(n,31)+this.yo_1|0,n=g(n,31)+this.zo_1|0,n=g(n,31)+this.ap_1|0,n=g(n,31)+this.bp_1|0,n=g(n,31)+this.cp_1|0,n=g(n,31)+this.dp_1|0,n=g(n,31)+x2(this.ep_1)|0,n=g(n,31)+x2(this.fp_1)|0,n},v(O0).equals=function(n){return this===n?!0:!(!(n instanceof O0)||!this.vo_1.equals(n.vo_1)||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1||this.yo_1!==n.yo_1||this.zo_1!==n.zo_1||this.ap_1!==n.ap_1||this.bp_1!==n.bp_1||this.cp_1!==n.cp_1||this.dp_1!==n.dp_1||this.ep_1!==n.ep_1||this.fp_1!==n.fp_1)};function yc(n,r){for(var t=0,a=0,e=n.u1b_1.j();e.k();){var i=e.l();if(i.cp_1!==4)for(var l=P1().s11(i).j();l.k();){var u=l.l(),s=t,f=r(u);t=Math.min(s,f);var _=a,h=r(u);a=Math.max(_,h)}}return(a-t|0)+1|0}function iy(n){return n.zb_1}function ly(n){return n.ac_1}function Jn(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h;for(var c=t,d=n.y1b(e,u,h).j();d.k();){var w=d.l(),k=w.qb(),p=w.rb();r.f(l?new O0(p,s,c,a,k,i,f,_):new O0(p,s,a,c,i,k,f,_)),c=c+k|0}}function Ec(n,r,t,a,e,i,l){l=l===o?!1:l;for(var u=$1([E(-1,-1),E(t-2|0,-1),E(-1,a-2|0),E(t-2|0,a-2|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();r.f(new O0(k_(),e,f,_,3,3,i,0))}if(l)return Qr(n,r,2,-1,t-4|0,!0,e,i,0),Qr(n,r,2,a-1|0,t-4|0,!0,e,i,0),Qr(n,r,2,-1,a-4|0,!1,e,i,0),Qr(n,r,2,t-1|0,a-4|0,!1,e,i,0),U;Jn(n,r,2,-1,t-4|0,2,!0,n.um_1,e,i,0),Jn(n,r,2,a-1|0,t-4|0,2,!0,n.um_1,e,i,0),Jn(n,r,2,-1,a-4|0,2,!1,n.um_1,e,i,0),Jn(n,r,2,t-1|0,a-4|0,2,!1,n.um_1,e,i,0)}function Bc(n,r,t,a,e,i){for(var l=n.z1b(e,i),u=(l-8|0)/24|0,s=e+l|0,f=i+10|0,_=s+10|0,h=(_-f|0)===40?q_():x_(),c=n.a1c(t).j();c.k();){var d=c.l();r.f(new O0(p7(),11,d-4|0,-1,8,2,e,4));var w=0;if(w<u)do{var k=w;w=w+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.f(new O0(m7(),11,d-4|0,m,8,1,(e+8|0)+g(24,k)|0,4))}while(p<=0)}while(w<u);r.f(new O0(E7(),11,d-4|0,-1,8,1,s,4)),r.f(new O0(E7(),11,d-4|0,0,8,1,s,4)),r.f(new O0(V3(),11,d-1|0,-1,2,2,_,4,o,!0));for(var b=new Int32Array([-2,-1,1,2]),j=0,B=b.length;j<B;){var y=b[j];j=j+1|0,r.f(new O0(B7(),11,(d+y|0)-1|0,0,2,1,_,4,o,!0))}r.f(new O0(I_(),11,d-3|0,1,6,3,s+20|0,4));for(var C=new Int32Array([-3,3]),I=0,q=C.length;I<q;){var x=C[I];I=I+1|0,r.f(new O0(h,11,(d+x|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.f(new O0(V3(),11,(d+x|0)-1|0,-2,2,2,f,4,o,!0)),r.f(new O0(B7(),11,(d+x|0)-1|0,-1,2,1,_,4,o,!0))}}for(var A=new Int32Array([2,t-4|0]),M=0,P=A.length;M<P;){var L=A[M];M=M+1|0,r.f(new O0(y7(),11,L,a-1|0,2,2,e,4));var O=0;if(O<=u)do{var R=O;O=O+1|0,r.f(new O0(C_(),11,L,a-1|0,2,2,(e+8|0)+g(24,R)|0,4))}while(R!==u)}}function Cc(n,r,t,a,e){Yk(r,fy(e));for(var i={_v:1},l=n.a1c(t).j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_=n.b1c((f-4|0)-i._v|0,n.vm_1);Dl(r,a,i,e,s===0?Cu(_):_),Dl(r,a,i,e,n4(E(8,E7())))}Dl(r,a,i,e,n.b1c((t-1|0)-i._v|0,n.vm_1))}function Qr(n,r,t,a,e,i,l,u,s){for(var f=t,_=n.c1c(e,n.wm_1),h=(_??h0()).j();h.k();){var c=h.l(),d=c.qb(),w=c.rb();r.f(i?new O0(w,l,f,a,d,2,u,s):new O0(w,l,a,f,2,d,u,s)),f=f+d|0}}function Ic(n,r,t,a,e,i){var l=a3(z4(16,t),16),u=l.v_1,s=l.w_1,f=l.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=a3(z4(0,a),16),c=h.v_1,d=h.w_1,w=h.x_1;if(w>0&&c<=d||w<0&&d<=c)do{var k=c;c=c+w|0;for(var p=new Int32Array([3,11]),m=0,b=p.length;m<b;){var j=p[m];m=m+1|0,r.f(new O0(me(),e,_-3|0,k+j|0,6,2,i,1))}}while(k!==d)}while(_!==s);var B=a3(z4(16,a),16),y=B.v_1,C=B.w_1,I=B.x_1;if(I>0&&y<=C||I<0&&C<=y)do{var q=y;y=y+I|0;var x=a3(z4(0,t),16),A=x.v_1,M=x.w_1,P=x.x_1;if(P>0&&A<=M||P<0&&M<=A)do{var L=A;A=A+P|0;for(var O=new Int32Array([3,11]),R=0,F=O.length;R<F;){var D=O[R];R=R+1|0,r.f(new O0(me(),e,L+D|0,q-3|0,2,6,i,1))}}while(L!==M)}while(q!==C)}function uy(n,r,t,a,e,i){var l=V(),u=Math.max(r,4),s=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,Vr(P1(),l,0,0,u-1|0,s-1|0,a,8-g(24,h+1|0)|0,2,b7(),P1().vm_1,(h%2|0)===0)}while(_<f);return i&&Vr(P1(),l,0,0,u-1|0,s-1|0,a,(8-g(24,f)|0)-8|0,3,ia(),P1().zm_1),l.y3()}function Ea(n,r,t){this.d1c_1=n,this.e1c_1=r,this.f1c_1=t}v(Ea).toString=function(){return"KitLine(part="+this.d1c_1.toString()+", colorId="+this.e1c_1+", quantity="+this.f1c_1+")"},v(Ea).hashCode=function(){var n=this.d1c_1.hashCode();return n=g(n,31)+this.e1c_1|0,n=g(n,31)+this.f1c_1|0,n},v(Ea).equals=function(n){return this===n?!0:!(!(n instanceof Ea)||!this.d1c_1.equals(n.d1c_1)||this.e1c_1!==n.e1c_1||this.f1c_1!==n.f1c_1)};function m3(n,r,t,a){this.u1b_1=n,this.v1b_1=r,this.w1b_1=t,this.x1b_1=a}v(m3).g1c=function(){return this.u1b_1.o()},v(m3).h1c=function(){return yc(this,iy)},v(m3).i1c=function(){return yc(this,ly)},v(m3).j1c=function(){for(var n=0,r=this.v1b_1.j();r.k();){var t=r.l(),a=n,e=Y().zk_1.t1(t.e1c_1),i;e==null?i=null:i=Y().eo(t.d1c_1,e);var l=i;n=a+t.f1c_1*(l??t.d1c_1.sj_1)}return n},v(m3).k1c=function(){for(var n=0,r=this.v1b_1.j();r.k();){var t=r.l(),a=n,e=Y().zk_1.t1(t.e1c_1),i;e==null?i=null:i=Y().fo(t.d1c_1,e);var l=i;n=a+t.f1c_1*(l??t.d1c_1.tj_1)}return n},v(m3).l1c=function(){return this.m1c(fa())},v(m3).m1c=function(n){var r=L2();r.s6(`<INVENTORY>
`);for(var t=this.v1b_1.j();t.k();){var a=t.l();r.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+a.d1c_1.jj_1+`</ITEMID>
    <COLOR>`+a.e1c_1+`</COLOR>
`),r.s6("    <MINQTY>"+a.f1c_1+`</MINQTY>
    <CONDITION>`+n.wh_1+`</CONDITION>
  </ITEM>
`)}return r.s6(`</INVENTORY>
`),r.toString()},v(m3).n1c=function(n,r,t){var a=L2(),e=La(this.v1b_1),i=e==null?null:e.e1c_1,l;if(i==null)l=null;else{var u=Y().zk_1.t1(i);l=u==null?null:u.fh_1}var s=l,f=s??"Color "+i;a.s6("Frame "+this.w1b_1+" x "+this.x1b_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.v1b_1.j();h.k();){var c=h.l(),d=_;_=d+1|0;var w=z0(d)+1|0,k=Y().zk_1.t1(c.e1c_1),p=k==null?null:k.fh_1;a.s6(""+w+". "+c.f1c_1+" x "+c.d1c_1.kj_1+" ("+c.d1c_1.jj_1+"), "+(p??f)+`
`)}return a.toString()};function Vr(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h,r.f(new O0(f,l,t,a,2,2,u,s,1)),r.f(new O0(f,l,e,a,2,2,u,s,2)),r.f(new O0(f,l,e,i,2,2,u,s,3)),r.f(new O0(f,l,t,i,2,2,u,s,0)),Jn(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,l,u,s,h),Jn(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,l,u,s,h),Jn(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,l,u,s,h),Jn(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,l,u,s,h)}function sy(n,r,t,a){var e=V();Jn(P1(),e,-1,t,r+2|0,1,!0,P1().vm_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var l=i;i=i+-1|0;for(var u=new Int32Array([-1,r]),s=0,f=u.length;s<f;){var _=u[s];s=s+1|0,e.f(new O0(b5(),a,_,l,1,1,g(-((t-1|0)-l|0)|0,24),2))}}while(0<=i);return Jn(P1(),e,-1,-1,r+2|0,1,!0,P1().vm_1,a,g(-t|0,24),2),Jn(P1(),e,-1,-1,r+2|0,1,!0,P1().zm_1,a,g(-t|0,24)-8|0,3),e.y3()}function vy(n,r,t){switch(r){case 0:return t?E("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):E("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return E("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?E("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):E("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return E("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function fy(n){return function(r){return r.cp_1===2&&r.bp_1===n&&r.yo_1===-1&&r.ap_1===1&&r.dp_1<0}}function Dl(n,r,t,a,e){for(var i=e.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb();n.f(new O0(s,r,t._v,-1,u,1,a,2)),t._v=t._v+u|0}}function Ge(n){this.o1c_1=n}v(Ge).p2=function(){return this.o1c_1.j()},v(Ge).rq=function(n){return E(n.vo_1,n.wo_1)},v(Ge).q2=function(n){return this.rq(n)};function oy(n){return n.d1c_1.y1_1}function _y(n){return n.e1c_1}function B2(){zl=this,this.lm_1=$1([11,1,86,85,88,2,69,5,7]),this.mm_1=0,this.nm_1=1,this.om_1=2,this.pm_1=3,this.qm_1="1 0 0 0 1 0 0 0 1",this.rm_1="0 0 1 0 1 0 -1 0 0",this.sm_1="0 1 0 0 0 1 1 0 0";var n=this;n.tm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.um_1=$1([E(16,k5()),E(12,p5()),E(8,p7()),E(6,me()),E(4,g_())]),this.vm_1=$1([E(8,m7()),E(6,m5()),E(4,p_()),E(2,m_()),E(1,b5())]),this.wm_1=Y2(this.um_1,$1([E(3,C5()),E(2,y7())])),this.xm_1=$1([E(8,I5()),E(6,q5()),E(4,j_()),E(2,y_()),E(1,E_())]),this.ym_1=11,this.zm_1=$1([E(8,j5()),E(6,y5()),E(4,E5()),E(2,j7()),E(1,b_())]),this.an_1=11,this.bn_1=32,this.cn_1=4,this.dn_1=12}v(B2).p1c=function(n){return n.xj_1.equals(E2())||!n.yj_1.equals(be())},v(B2).q1c=function(n,r,t){if(n.xj_1.equals(E2()))return E(r,t);var a=n.yj_1.co(),e=a??16;return E(g(((r+e|0)-1|0)/e|0,e),g(((t+e|0)-1|0)/e|0,e))},v(B2).y1b=function(n,r,t){if(n<=0)return h0();var a=pi(r);if(t&&n>=3)return Y2(Y2(n4(a),this.b1c(n-2|0,r)),n4(a));for(var e=V(),i=n,l=r.j();l.k();)for(var u=l.l();i>=u.zb_1;)e.f(u),i=i-u.zb_1|0;return e},v(B2).b1c=function(n,r,t,a){return t=t===o?!1:t,a===o?this.y1b(n,r,t):a.y1b.call(this,n,r,t)},v(B2).gn=function(n,r,t){var a=this.q1c(n,r,t),e=a.qb(),i=a.rb(),l=n.jk_1.sl_1,u;if(l==null){var s;if(n.jk_1.ul_1&&this.r1c(n,r,t)){var f=V();Ic(P1(),f,e,i,11,16),s=f.y3()}else s=h0();return s}else u=l;var _=u;return this.p1c(n)?n.xj_1.equals(E2())?sy(this,r,t,_):n.yj_1.co()!=null?this.t1c(e,i,_,1,!0,n.jk_1.tl_1):n.yj_1.equals(sn())?this.s1c(e,i,_,40,2,n.jk_1.tl_1):this.s1c(e,i,_,16,1,n.jk_1.tl_1):h0()},v(B2).r1c=function(n,r,t){return n.jk_1.sl_1==null&&!n.xj_1.equals(E2())&&n.yj_1.equals(Cn())&&(r>16||t>16)},v(B2).xp=function(n){var r;n:{var t;if(N(n,R1)?t=n.m():t=!1,t){r=!1;break n}for(var a=n.j();a.k();){var e=a.l();if(e.cp_1!==1){r=!0;break n}}r=!1}return r},v(B2).en=function(n,r,t){if(n.jk_1.sl_1==null||n.xj_1.equals(E2())||n.yj_1.co()==null)return null;for(var a=this.q1c(n,r,t),e=a.qb(),i=a.rb(),l=0,u=g(r,t),s=Er(u);l<u;){var f=l,_=f%r|0,h=f/r|0;s[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),l=l+1|0}return s},v(B2).z1b=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},v(B2).a1c=function(n){if(n<32)return n4(n/2|0);var r=g((n/4|0)/16|0,16)+6|0;return $1([r,n-r|0])},v(B2).c1c=function(n,r){if(n===0)return h0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.c1c(n-a.zb_1|0,r);if(e!=null)return Y2(n4(a),e)}}return null},v(B2).t1c=function(n,r,t,a,e,i){var l=V();Ec(P1(),l,n,r,t,16,!0),Vr(P1(),l,-1,-1,n,r,t,8,1,B_(),P1().xm_1);for(var u=$1([E(-1,-1),E(n-1|0,-1),E(-1,r-1|0),E(n-1|0,r-1|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();l.f(new O0(y7(),t,f,_,2,2,0,1))}Qr(P1(),l,1,-1,n-2|0,!0,t,0,1),Qr(P1(),l,1,r-1|0,n-2|0,!0,t,0,1),Qr(P1(),l,1,-1,r-2|0,!1,t,0,1),Qr(P1(),l,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var d=h;h=h+1|0,Vr(P1(),l,-1,-1,n,r,t,g(-24,d+1|0),2,b7(),P1().vm_1,(d%2|0)===0)}while(h<c);if(e){var w=P1(),k=Math.max(a,1);Vr(w,l,-1,-1,n,r,t,g(-24,k)-8|0,3,ia(),P1().zm_1)}return Vr(P1(),l,0,0,n-1|0,r-1|0,t,-8,3,ia(),P1().zm_1),i&&(Cc(P1(),l,n,t,-24),Bc(P1(),l,n,r,24,-24)),l.y3()},v(B2).s1c=function(n,r,t,a,e,i){var l=V();Ec(P1(),l,n,r,t,a),Ic(P1(),l,n,r,t,a);var u=0;if(u<e)do{var s=u;u=u+1|0,Vr(P1(),l,-1,-1,n,r,t,a-g(24,s+1|0)|0,2,b7(),P1().vm_1,(s%2|0)===0)}while(u<e);return Vr(P1(),l,-1,-1,n,r,t,(a-g(24,e)|0)-8|0,3,ia(),P1().zm_1),i&&(Cc(P1(),l,n,t,a-24|0),Bc(P1(),l,n,r,a+8|0,a-24|0)),l.y3()},v(B2).u1c=function(n,r,t,a,e,i){if(i){var l=Math.max(n,12),u=Math.max(r,12),s=Math.max(a,1);return this.t1c(l,u,t,s,e,!0)}return uy(this,n,r,t,a,e)},v(B2).v1c=function(n,r,t,a,e,i){for(var l=this.u1c(n,r,t,a,e,i),u=new Ge(l),s=Xa(u),f=j1(s.o()),_=s.w1().j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=new Ea(c.zb_1,c.ac_1,d);f.f(w)}var k=f,p=oy,m=E0(k,Gn([p,_y])),b=i?12:4,j=Math.max(n,b),B=Math.max(r,b);return new m3(l,m,j,B)},v(B2).w1c=function(n,r){var t=J0().l18(r.wo_1),a=t0.d17(r.vo_1),e=n.li_1.xj_1.equals(E2());if(r.dp_1>=0){var i=g((g(2,r.xo_1)+1|0)-n.mi_1|0,10),l=g(n.ni_1-(g(2,r.yo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.bp_1+" "+l+" "+this.tm_1[r.dp_1]+" "+a}var u=g((g(2,r.xo_1)+r.zo_1|0)-n.mi_1|0,10),s=e?0:g(n.ni_1-(g(2,r.yo_1)+r.ap_1|0)|0,10);return"1 "+t+" "+u+" "+r.bp_1+" "+s+" "+(r.fp_1?"0 1 0 0 0 1 1 0 0":r.ep_1||r.ap_1>r.zo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},v(B2).s11=function(n){if(n.dp_1<0){var r=z4(n.yo_1,n.yo_1+n.ap_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var l=i,u=z4(n.xo_1,n.xo_1+n.zo_1|0),s=j1(M1(u,10)),f=u.v_1,_=u.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,d=E(c,l);s.f(d)}while(h!==_);var w=s;ln(t,w)}while(i!==e);return t}var k;switch(n.dp_1){case 1:k=E(1,1);break;case 2:k=E(-1,1);break;case 3:k=E(-1,-1);break;default:k=E(1,-1);break}var p=k.qb(),m=k.rb();return $1([E(n.xo_1,n.yo_1),E(n.xo_1+p|0,n.yo_1),E(n.xo_1,n.yo_1+m|0)])},v(B2).x1c=function(n){var r;if(n.li_1.xj_1.equals(E2())){for(var t=n.cj_1,a=V(),e=t.j();e.k();){var i=e.l();i.cp_1!==3&&a.f(i)}r=a}else{for(var l=n.cj_1,u=V(),s=l.j();s.k();){var f=s.l();f.cp_1===3&&u.f(f)}r=u}return r},v(B2).y1c=function(n){for(var r=new Int32Array(4),t=this.x1c(n).j();t.k();)for(var a=t.l(),e=this.s11(a).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=r[0],f=-l|0;r[0]=Math.max(s,f);var _=r[1],h=-u|0;r[1]=Math.max(_,h);var c=r[2],d=(l+1|0)-n.mi_1|0;r[2]=Math.max(c,d);var w=r[3],k=(u+1|0)-n.ni_1|0;r[3]=Math.max(w,k)}return r},v(B2).yp=function(n,r,t,a){if(a)return E("Join the Plates","Turn the mosaic over and press two 2x6 plates across each 16-stud seam segment");if(t&&!r)switch(n){case 0:return E("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return E("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return E("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?E("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):vy(this,n,r)},v(B2).b12=function(n,r,t,a,e){return t=t===o?!1:t,a=a===o?!1:a,e===o?this.yp(n,r,t,a):e.yp.call(this,n,r,t,a)};var zl;function P1(){return zl==null&&new B2,zl}function We(n,r,t,a){this.v18_1=n,this.w18_1=r,this.x18_1=t,this.y18_1=a}function hy(n,r){var t,a=r.oi_1,e;n:{for(var i=0,l=a.length;i<l;){var u=a[i];if(i=i+1|0,P2().k19_1.r(u)){e=!0;break n}}e=!1}return e?t=n.j19_1:t=n.h19_1,t}function qc(n,r){for(var t=Ar(),a=r.oi_1,e=0,i=a.length;e<i;){var l=a[e];e=e+1|0,t.f(l)}for(var u=r.pi_1.j();u.k();){var s=u.l(),f=s.jo_1.eh_1;t.f(f)}var _=r.zi_1;if(_!=null){t.f(_);for(var h=r.qi_1.j();h.k();){var c=h.l(),d=c.jo_1.eh_1;t.f(d)}}for(var w=r.cj_1.j();w.k();){var k=w.l(),p=k.wo_1;t.f(p)}for(var m=V(),b=t.j();b.k();){var j=b.l(),B,y=P2().i19_1;(N(y,o0)?y:d1()).r1(j)?B=!1:B=Y().zk_1.t1(j)!=null,B&&m.f(j)}var C=m;if(C.m())return E(hy(n,r),n.i19_1);for(var I=(256-n.j19_1.length|0)/3|0,q=n.j19_1.length,x=C.o(),A=Math.min(I,x),M=Ua(n.j19_1,q+g(A,3)|0),P=Yi(n.i19_1),L=0,O=nn(C,I).j();O.k();){var R=O.l(),F=L;L=F+1|0;var D=z0(F),G=$2(Y().zk_1,R),z=P2().j19_1.length+g(D,3)|0;M[z]=fr(P2(),G,1),M[z+1|0]=fr(P2(),G,.72),M[z+2|0]=fr(P2(),G,1.16),P.r2(R,z)}for(var $=P.u1(),X=V(),W=$.j();W.k();){var K=W.l(),H=Y().zk_1.t1(K);H==null||X.f(H)}for(var Q=X,J=Pd(C,I).j();J.k();){var Z=J.l(),r1=$2(Y().zk_1,Z),n1;n:{var t1=Q.j();if(!t1.k()){n1=null;break n}var T=t1.l();if(!t1.k()){n1=T;break n}var a1=T,i1=Y().wn(r1,a1);do{var l1=t1.l(),h1=Y().wn(r1,l1);u2(i1,h1)>0&&(T=l1,i1=h1)}while(t1.k());n1=T}var v1=n1;if(v1!=null){var p1=$2(P,v1.eh_1);P.r2(Z,p1)}}return E(M,P)}function fr(n,r,t){return Gl(t,r.oh_1)<<16|Gl(t,r.ph_1)<<8|Gl(t,r.qh_1)}function ut(n,r){this.z1c_1=n,this.a1d_1=r,this.b1d_1=new Int8Array(g(this.z1c_1,this.a1d_1))}v(ut).c1d=function(n){return zi(this.b1d_1,w4(n))},v(ut).d1d=function(n,r,t,a,e){var i=Math.max(0,n),l=this.z1c_1,u=n+t|0,s=Math.min(l,u),f=Math.max(0,r),_=this.a1d_1,h=r+a|0,c=Math.min(_,h);if(i>=s)return U;var d=f;if(d<c)do{var w=d;d=d+1|0,zi(this.b1d_1,w4(e),g(w,this.z1c_1)+i|0,g(w,this.z1c_1)+s|0)}while(d<c)},v(ut).p17=function(n,r,t,a){var e=X1(r-t),i=Math.max(0,e),l=this.a1d_1-1|0,u=X1(r+t)+1|0,s=Math.min(l,u),f=i;if(f<=s)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var d=Math.sqrt(c),w=n-d-.5,k=Math.ceil(w),p=X1(k),m=Math.max(0,p),b=this.z1c_1-1|0,j=n+d-.5,B=Math.floor(j),y=X1(B),C=Math.min(b,y);m<=C&&zi(this.b1d_1,w4(a),g(_,this.z1c_1)+m|0,(g(_,this.z1c_1)+C|0)+1|0)}while(_!==s)},v(ut).e1d=function(n,r,t,a,e){for(var i=n.toString(),l=g(g(i.length,4),a)-a|0,u=r-(l/2|0)|0,s=t-(g(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=x1(i,f);f=f+1|0;var c=P2().l19_1[yr(h,48)],d=0;if(d<5)do{var w=d;d=d+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,x1(c,g(w,3)+p|0)===49&&this.d1d(u+g(p,a)|0,s+g(w,a)|0,a,a,e)}while(k<3)}while(d<5);u=u+g(4,a)|0}};function xc(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function st(n){this.f1d_1=n}v(st).ha=function(n,r){return this.f1d_1(n,r)},v(st).compare=function(n,r){return this.ha(n,r)},v(st).h2=function(){return this.f1d_1},v(st).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(st).hashCode=function(){return I1(this.h2())};function Gl(n,r){return F1(X1(r*n),0,255)}function cy(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function vt(){Wl=this,this.c19_1=0,this.d19_1=1,this.e19_1=2,this.f19_1=3,this.g19_1=4;var n=this,r=new Int32Array(4+g(Y().wk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=Y().wk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=z0(i);r[4+g(l,3)|0]=fr(P2(),e,1),r[(4+g(l,3)|0)+1|0]=fr(P2(),e,.72),r[(4+g(l,3)|0)+2|0]=fr(P2(),e,1.16)}n.h19_1=r;for(var u=this,s=Ad(Y2(Y().wk_1,Y().xk_1)),f=m0(M1(s,10),16),_=mn(f),h=s.j();h.k();){var c=h.l(),d=c.qb(),w=c.rb(),k=E(w.eh_1,4+g(d,3)|0);_.r2(k.zb_1,k.ac_1)}u.i19_1=_;for(var p=this,m=Ua(this.h19_1,4+g(Y().wk_1.o()+Y().xk_1.o()|0,3)|0),b=0,j=Y().xk_1.j();j.k();){var B=j.l(),y=b;b=y+1|0;var C=z0(y),I=4+g(Y().wk_1.o()+C|0,3)|0;m[I]=fr(P2(),B,1),m[I+1|0]=fr(P2(),B,.72),m[I+2|0]=fr(P2(),B,1.16)}p.j19_1=m;for(var q=this,x=Y().xk_1,A=qr(),M=x.j();M.k();){var P=M.l(),L=P.eh_1;A.f(L)}q.k19_1=A;var O=this;O.l19_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}v(vt).m19=function(n,r){var t=n.li_1.xj_1.equals(E2()),a=P1().y1c(n),e=(n.mi_1+a[0]|0)+a[2]|0,i=(n.ni_1+a[1]|0)+a[3]|0,l=r/e|0,u=(g(r,5)/6|0)/i|0,s=Math.min(l,u),f;if(t)f=s;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,d=Math.max(3,c),w=t?g(d,6)/5|0:d,k=d/2|0,p=Math.max(4,k),m=new ut(g(e,d)+g(p,2)|0,g(i,w)+g(p,2)|0),b=p+g(a[0],d)|0,j=p+g(a[1],w)|0;m.c1d(0);var B=d/24|0,y=Math.max(1,B),C=qc(this,n),I=C.qb(),q=C.rb(),x=n.zi_1,A;x==null?A=null:A=q.t1(x);var M=A;if(M!=null){for(var P=n.qi_1.j();P.k();){var L=P.l(),O=b+g(L.ko_1,d)|0,R=j+g(L.lo_1,w)|0,F=g(L.mo_1,d),D=g(L.no_1,w),G=q.t1(L.jo_1.eh_1);m.d1d(O,R,F,D,G??M)}var z=n.yi_1;if(z!=null&&!t){var $=0,X=z.length-1|0;if($<=X)do{var W=$;if($=$+1|0,z[W]){var K=W%n.mi_1|0,H=W/n.mi_1|0,Q=n.qi_1,J;n:{for(var Z=Q.j();Z.k();){var r1=Z.l();if(K>=r1.ko_1&&K<(r1.ko_1+r1.mo_1|0)&&H>=r1.lo_1&&H<(r1.lo_1+r1.no_1|0)){J=r1;break n}}J=null}var n1=J,t1=b+(K+.5)*d,T=j+(H+.5)*w,a1=d*.3,i1;n1==null?i1=null:i1=q.t1(n1.jo_1.eh_1);var l1=i1;m.p17(t1,T,a1,(l1??M)+2|0)}}while($<=X)}}var h1=P1().x1c(n).j();n:for(;h1.k();){var v1=h1.l(),p1=q.t1(v1.wo_1),b1;if(p1==null)continue n;b1=p1;for(var _1=b1,m1=P1().s11(v1).j();m1.k();){var f1=m1.l(),o1=f1.qb(),c1=f1.rb();m.d1d(b+g(o1,d)|0,j+g(c1,w)|0,d,w,_1)}v1.dp_1<0&&(m.d1d(b+g(v1.xo_1,d)|0,j+g(v1.yo_1,w)|0,g(v1.zo_1,d),y,_1+1|0),m.d1d(b+g(v1.xo_1,d)|0,j+g(v1.yo_1,w)|0,y,g(v1.ap_1,w),_1+1|0))}var G1=n.pi_1.j();n:for(;G1.k();){var w1=G1.l(),L1=q.t1(w1.jo_1.eh_1),N1;if(L1==null)continue n;N1=L1;var q1=N1,C1=b+g(w1.ko_1,d)|0,k1=j+g(w1.lo_1,w)|0,g1=g(w1.mo_1,d),Z1=g(w1.no_1,w);if(y0().m12(w1.io_1,n.li_1)){var S1=C1+g1/2,z1=k1+Z1/2,s0=Math.min(g1,Z1)/2-y;m.p17(S1,z1,s0,q1+1|0);var r0=d/14|0,K1=Math.max(1,r0);m.p17(S1,z1,s0-K1,q1),y0().g1d(w1.io_1,n.li_1)&&m.p17(S1,z1,s0*.58,q1+2|0)}else{m.d1d(C1+y|0,k1+y|0,g1-g(y,2)|0,Z1-g(y,2)|0,q1+1|0);var l0=d/14|0,J1=Math.max(1,l0);if(m.d1d((C1+y|0)+J1|0,(k1+y|0)+J1|0,g1-g(y+J1|0,2)|0,Z1-g(y+J1|0,2)|0,q1),y0().g1d(w1.io_1,n.li_1)&&!t){var a0=0,Q1=w1.no_1;if(a0<Q1)do{var e0=a0;a0=a0+1|0;var V1=0,w0=w1.mo_1;if(V1<w0)do{var c0=V1;V1=V1+1|0,m.p17(C1+(c0+.5)*d,k1+(e0+.5)*w,d*.3,q1+2|0)}while(V1<w0)}while(a0<Q1)}}}return new We(m.z1c_1,m.a1d_1,I,m.b1d_1)},v(vt).h1d=function(n,r,t){return r=r===o?2880:r,t===o?this.m19(n,r):t.m19.call(this,n,r)},v(vt).i1d=function(n,r){var t=n.mi_1,a=n.ni_1,e=Math.max(t,a)+3|0,i=r/e|0,l=8192/e|0,u=Math.max(3,l),s=Math.min(14,u),f=F1(i,s,40),_=f>=10,h=_?4:16,c=f/10|0,d=Math.max(1,c),w=f+(f/2|0)|0,k=g(n.mi_1,f)/g(f,4)|0,p=Math.max(1,k),m=((n.wi_1.o()+p|0)-1|0)/p|0,b=g(m,f+6|0)+f|0,j=qc(this,n),B=j.qb(),y=j.rb(),C=new ut((w+g(n.mi_1,f)|0)+f|0,(w+g(n.ni_1,f)|0)+b|0);C.c1d(1);var I=0,q=n.ni_1;if(I<q)do{var x=I;I=I+1|0;var A=0,M=n.mi_1;if(A<M)n:do{var P=A;A=A+1|0;var L=n.yi_1;if((L==null?null:L[g(x,n.mi_1)+P|0])===!0)continue n;var O=n.oi_1[g(x,n.mi_1)+P|0],R=Y().zk_1.t1(O),F;if(R==null)continue n;F=R;var D=F,G=w+g(P,f)|0,z=w+g(x,f)|0;if(C.d1d(G,z,f,f,$2(y,O)),_){var $=n.wi_1.t1(O);C.e1d($??0,G+(f/2|0)|0,z+(f/2|0)|0,d,xc(this,D))}}while(A<M)}while(I<q);var X=0,W=n.mi_1;if(X<=W)do{var K=X;X=X+1|0,C.d1d((w+g(K,f)|0)-((K%16|0)===0?1:0)|0,w,(K%16|0)===0?3:1,g(n.ni_1,f),(K%16|0)===0?2:3)}while(K!==W);var H=0,Q=n.ni_1;if(H<=Q)do{var J=H;H=H+1|0,C.d1d(w,(w+g(J,f)|0)-((J%16|0)===0?1:0)|0,g(n.mi_1,f),(J%16|0)===0?3:1,(J%16|0)===0?2:3)}while(J!==Q);var Z=0,r1=n.mi_1;if(Z<r1)do{var n1=Z;Z=Z+1|0,(n1===0||((n1+1|0)%h|0)===0)&&C.e1d(n1+1|0,(w+g(n1,f)|0)+(f/2|0)|0,w/2|0,d,2)}while(Z<r1);var t1=0,T=n.ni_1;if(t1<T)do{var a1=t1;t1=t1+1|0,(a1===0||((a1+1|0)%h|0)===0)&&C.e1d(a1+1|0,w/2|0,(w+g(a1,f)|0)+(f/2|0)|0,d,2)}while(t1<T);for(var i1=(w+g(n.ni_1,f)|0)+(f/2|0)|0,l1=n.wi_1.w1(),h1=cy,v1=new st(h1),p1=0,b1=E0(l1,v1).j();b1.k();){var _1=b1.l(),m1=p1;p1=m1+1|0;var f1=z0(m1);n:{var o1=_1.p1(),c1=_1.q1(),G1=Y().zk_1.t1(o1),w1;if(G1==null)break n;w1=G1;var L1=w1,N1=w+g(g(f1%p|0,f),4)|0,q1=i1+g(f1/p|0,f+6|0)|0;C.d1d(N1,q1,g(f,2),f,$2(y,o1)),C.e1d(c1,N1+f|0,q1+(f/2|0)|0,d,xc(P2(),L1))}}return new We(C.z1c_1,C.a1d_1,B,C.b1d_1)},v(vt).j1d=function(n,r,t){return r=r===o?2880:r,t===o?this.i1d(n,r):t.i1d.call(this,n,r)},v(vt).k1d=function(n){return W5.sw(n.v18_1,n.w18_1,n.x18_1,n.y18_1)};var Wl;function P2(){return Wl==null&&new vt,Wl}function Ul(n,r,t,a){this.l1d_1=n,this.m1d_1=r,this.n1d_1=t,this.o1d_1=a;var e,i,l=this.m1d_1;if(1<=l&&l<=256){var u=this.n1d_1;i=1<=u?u<=256:!1}else i=!1;if(i?e=this.o1d_1.length===g(this.m1d_1,this.n1d_1):e=!1,!e){var s="Invalid design";throw E1(u1(s))}}function Ba(n){uv(n,this),_0(this,Ba)}function ft(n){for(;n.q1d_1<n.p1d_1.length&&x8(x1(n.p1d_1,n.q1d_1));)n.q1d_1=n.q1d_1+1|0}function Xl(n,r,t){if(!qk(n.p1d_1,r,n.q1d_1))throw Q0("Check failed.");return n.q1d_1=n.q1d_1+r.length|0,t}function dy(n){for(var r=n.q1d_1;n.q1d_1<n.p1d_1.length&&(kv(x1(n.p1d_1,n.q1d_1))||o3("+-.eE",x1(n.p1d_1,n.q1d_1)));)n.q1d_1=n.q1d_1+1|0;return zt(p4(n.p1d_1,r,n.q1d_1))}function Ac(n){n.q1d_1=n.q1d_1+1|0;for(var r=L2();;){var t=n.q1d_1;n.q1d_1=t+1|0;var a=x1(n.p1d_1,t);if(a===34)return r.toString();if(a===92){var e=n.q1d_1;n.q1d_1=e+1|0;var i=x1(n.p1d_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(Fi(A8(p4(n.p1d_1,n.q1d_1,n.q1d_1+4|0),16))),n.q1d_1=n.q1d_1+4|0):r.t6(i)}else r.t6(a)}}function wy(n){if(n.r1d_1=n.r1d_1+1|0,!(n.r1d_1<20))throw Q0("Check failed.");n.q1d_1=n.q1d_1+1|0;var r=V();if(ft(n),x1(n.p1d_1,n.q1d_1)===93)return n.q1d_1=n.q1d_1+1|0,n.r1d_1=n.r1d_1-1|0,r;n:for(;;){r.f(n.s1d()),ft(n);var t=n.q1d_1;n.q1d_1=t+1|0;var a=x1(n.p1d_1,t);if(a===44)continue n;if(a===93)return n.r1d_1=n.r1d_1-1|0,r;throw Q0(u1("array"))}}function gy(n){if(n.r1d_1=n.r1d_1+1|0,!(n.r1d_1<20))throw Q0("Check failed.");n.q1d_1=n.q1d_1+1|0;var r=x0();if(ft(n),x1(n.p1d_1,n.q1d_1)===125)return n.q1d_1=n.q1d_1+1|0,n.r1d_1=n.r1d_1-1|0,r;n:for(;;){if(ft(n),x1(n.p1d_1,n.q1d_1)!==34)throw Q0("Check failed.");var t=Ac(n);ft(n);var a=n.q1d_1;if(n.q1d_1=a+1|0,x1(n.p1d_1,a)!==58)throw Q0("Check failed.");var e=n.s1d();r.r2(t,e),ft(n);var i=n.q1d_1;n.q1d_1=i+1|0;var l=x1(n.p1d_1,i);if(l===44)continue n;if(l===125)return n.r1d_1=n.r1d_1-1|0,r;throw Q0(u1("object"))}}function Mc(n,r){return r2(r,"; ",o,o,o,o,by)}function $l(n,r,t){var a=en("[\\u0000-\\u001F]+").h9(r," "),e=u1(j4(T2(a)?a:d1()));return rn(e,t)}function ky(n,r,t){var a=Y().zk_1.t1(r),e;if(a==null)return ji(t);e=a;var i=e,l;n:{var u=t.j();if(!u.k()){l=null;break n}var s=u.l();if(!u.k()){l=s;break n}var f=s,_=Y().zk_1.t1(f),h;_==null?h=null:h=Y().vn(_.rh_1,_.sh_1,_.th_1,i);var c=h,d=c??34028235e31;do{var w=u.l(),k=Y().zk_1.t1(w),p;k==null?p=null:p=Y().vn(k.rh_1,k.sh_1,k.th_1,i);var m=p,b=m??34028235e31;u2(d,b)>0&&(s=w,d=b)}while(u.k());l=s}var j=l;return j??ji(t)}function Hl(n,r){for(var t=new r4('"'),a=0,e=r.length;a<e;){var i=x1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):R2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function Pc(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=l!=null&&typeof l=="string"?l:null,f=s==null?null:Yd(s),_,h=f;if((h==null?null:new _4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var d;if(u!=null&&typeof u=="string"){var w=De.b1a(u),k;w==null?k=null:k=py(Z4(),w,t);var p=k,m;if(p==null){var b;r:{for(var j=t.j();j.k();){var B=j.l(),y,C=u1(j4(T2(u)?u:d1()));if(ne(B.fh_1,C,!0))y=!0;else{var I=J0().xr(B),q=u1(j4(T2(u)?u:d1()));y=ne(I,q,!0)}if(y){b=B;break r}}b=null}m=b}else m=p;d=m}else if(u!=null&&typeof u=="number"){var x;r:{for(var A=t.j();A.k();){var M=A.l();if(M.eh_1===X1(u)){x=M;break r}}x=null}d=x}else d=null;var P=d,L;if(P==null)continue n;L=P;var O=L,R=new _4(c),F=O.eh_1;a.r2(R,F)}}function py(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,l;n:{for(var u=t.j();u.k();){var s=u.l();if(s.oh_1===a&&s.ph_1===e&&s.qh_1===i){l=s;break n}}l=null}var f=l;if(f!=null)return f;var _=Z3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var d=c.l();if(!c.k()){h=d;break n}var w=d,k=Y().vn(_[0],_[1],_[2],w);do{var p=c.l(),m=Y().vn(_[0],_[1],_[2],p);u2(k,m)>0&&(d=p,k=m)}while(c.k());h=d}var b=h;return b??Y().al_1}function my(n,r,t,a,e,i){for(var l=m2(r.o(),512),u=nn(r,l),s=j1(M1(u,10)),f=u.j();f.k();){var _=f.l(),h=_.length;s.f(h)}var c=new Xe(s),d=Xa(c).w1(),w;n:{var k=d.j();if(!k.k()){w=null;break n}var p=k.l();if(!k.k()){w=p;break n}var m=p.q1();do{var b=k.l(),j=b.q1();u2(m,j)<0&&(p=b,m=j)}while(k.k());w=p}for(var B=w,y=F1(a2(B).p1(),1,512),C=j0(),I=nn(r,l).j();I.k();)for(var q=I.l(),x=0;x<B1(q);){var A=U2(q,x);x=x+1|0;var M=e.t1(new _4(A));if(M!=null){var P=C.t1(M),L=(P??0)+1|0;C.r2(M,L)}}var O=C.w1(),R;n:{var F=O.j();if(!F.k()){R=null;break n}var D=F.l();if(!F.k()){R=D;break n}var G=D.q1();do{var z=F.l(),$=z.q1();u2(G,$)<0&&(D=z,G=$)}while(F.k());R=D}for(var X=R,W=X==null?null:X.p1(),K=W??Sd(e.v1()),H=K??J2(i).eh_1,Q=0,J=g(t,a),Z=new Int32Array(J);Q<J;){var r1=Q,n1=r1%t|0,t1=r1/t|0,T=r.n(m2(g(t1,l)/a|0,l-1|0)),a1=g(n1,y)/t|0,i1;if(a1<T.length){var l1=e.t1(new _4(x1(T,a1)));i1=l1??H}else i1=H;Z[r1]=i1,Q=Q+1|0}return Z}function Kl(n,r){this.p1d_1=n,this.q1d_1=r,this.r1d_1=0}v(Kl).s1d=function(){if(ft(this),this.q1d_1>=this.p1d_1.length)throw Q0(u1("end"));var n=x1(this.p1d_1,this.q1d_1);return n===123?gy(this):n===91?wy(this):n===34?Ac(this):n===116?Xl(this,"true",!0):n===102?Xl(this,"false",!1):n===110?Xl(this,"null",null):dy(this)};function ot(n){this.t1d_1=n}v(ot).ha=function(n,r){return this.t1d_1(n,r)},v(ot).compare=function(n,r){return this.ha(n,r)},v(ot).h2=function(){return this.t1d_1},v(ot).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ot).hashCode=function(){return I1(this.h2())};function by(n){return Z4().z1d(n)+" "+J0().xr(n)}function Ue(n){this.a1e_1=n}v(Ue).p2=function(){return this.a1e_1.j()},v(Ue).rq=function(n){return n},v(Ue).q2=function(n){return this.rq(n)};function jy(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function Xe(n){this.b1e_1=n}v(Xe).p2=function(){return this.b1e_1.j()},v(Xe).rq=function(n){return n},v(Xe).q2=function(n){return this.rq(n)};function or(){Jl=this,this.u1d_1=400,this.v1d_1=300,this.w1d_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.x1d_1=126,this.y1d_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}v(or).c1e=function(n){for(var r=y0().ln(y0().kn(n),n),t=y0().jn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.f(i)}var l;if(a.m()){var u=y0().nn(n);l=u??y0().jn(n)}else l=a;for(var s=l,f=V(),_=s.j();_.k();){var h=_.l();n.ak_1.r(h.eh_1)||f.f(h)}var c;return f.m()?c=s:c=f,c},v(or).z1d=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+En(k6(r,16),6,48).toUpperCase()},v(or).d1e=function(n,r,t,a){return"Design: "+$l(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+Mc(this,a)+"."},v(or).e1e=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+$l(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+Mc(this,e)+".")},v(or).f1e=function(n,r,t,a){if(a.length!==g(r,t)){var e="Invalid grid";throw E1(u1(e))}for(var i=gu(a),l=new Ue(i),u=Xa(l).w1(),s=jy,f=new ot(s),_=E0(u,f),h=j1(M1(_,10)),c=_.j();c.k();){var d=c.l(),w=d.p1();h.f(w)}for(var k=h,p=j0(),m=0,b=k.j();b.k();){var j=b.l(),B=m;m=B+1|0;var y=z0(B),C=new _4(y<89?x1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",y):$2(p,ky(Z4(),j,p.u1())).a1_1);p.r2(j,C)}var I=L2();I.s6('{"name":').s6(Hl(this,rn(n,60))).s6(',"palette":{');for(var q=p.w1(),x=V(),A=q.j();A.k();){var M=A.l(),P=p.w1(),L;n:{for(var O=P.j();O.k();){var R=O.l();if(R.q1().equals(M.q1())){L=R;break n}}throw v2("Collection contains no element matching the predicate.")}L.p1()===M.p1()&&x.f(M)}for(var F=0,D=x.j();D.k();){var G=D.l(),z=F;F=z+1|0;var $=z0(z),X=G.p1(),W=G.q1().a1_1;$>0&&I.t6(44);var K=Y().zk_1.t1(X),H=K??Y().al_1;I.s6(Hl(Z4(),Z2(W))).t6(58).s6(Hl(Z4(),Z4().z1d(H)))}I.s6('},"rows":[');var Q=0;if(Q<t)do{var J=Q;Q=Q+1|0,J>0&&I.t6(44),I.t6(34);var Z=0;if(Z<r)do{var r1=Z;Z=Z+1|0,I.t6($2(p,a[g(J,r)+r1|0]).a1_1)}while(Z<r);I.t6(34)}while(Q<t);return I.s6("]}").toString()},v(or).g1e=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var l="Invalid size";throw E1(u1(l))}if(!(e==null||e.length===g(r,t))){var u="Invalid grid";throw E1(u1(u))}var s;a.m()?s=Y().wk_1:s=a;var f=s,_=this.h1e(n),h;if(_==null)throw new Ba("The AI didn't return a design. Try again or reword it.");h=_;var c=h,d=x0(),w;i==null?w=null:w=this.h1e(i);var k=w,p=k==null?null:k.t1("palette"),m=p!=null&&N(p,o0)?p:null;m==null||Pc(Z4(),m,f,d);var b=c.t1("palette"),j=b!=null&&N(b,o0)?b:null;j==null||Pc(Z4(),j,f,d);var B=c.t1("name"),y=B!=null&&typeof B=="string"?B:null,C;y==null?C=null:C=$l(Z4(),y,60);var I=C,q=I??"",x=c.t1("rows"),A=x!=null&&N(x,l2)?x:null,M;if(A==null)M=null;else{for(var P=V(),L=A.j();L.k();){var O=L.l(),R=O!=null&&typeof O=="string"?O:null;R==null||P.f(R)}M=P}var F=M,D;if(F==null)D=null;else{for(var G=V(),z=F.j();z.k();){var $=z.l();B1($)>0&&G.f($)}D=G}var X=D,W=c.t1("patches"),K=W!=null&&N(W,l2)?W:null;if(!(X==null||X.m())){if(d.m())throw new Ba("The AI's design had no colors.");return new Ul(q,r,t,my(this,X,r,t,d,f))}if(e!=null&&K!=null){var H=e.slice(),Q=0,J=nn(K,400).j();n:for(;J.k();){var Z=J.l(),r1=Z!=null&&N(Z,o0)?Z:null,n1;if(r1==null)continue n;n1=r1;var t1=n1,T=(N(t1,o0)?t1:d1()).t1("x"),a1=T!=null&&typeof T=="number"?T:null,i1=a1==null?null:X1(a1),l1;if(i1==null)continue n;l1=i1;var h1=l1,v1=(N(t1,o0)?t1:d1()).t1("y"),p1=v1!=null&&typeof v1=="number"?v1:null,b1=p1==null?null:X1(p1),_1;if(b1==null)continue n;_1=b1;var m1=_1,f1=(N(t1,o0)?t1:d1()).t1("rows"),o1=f1!=null&&N(f1,l2)?f1:null,c1;if(o1==null)c1=null;else{for(var G1=V(),w1=o1.j();w1.k();){var L1=w1.l(),N1=L1!=null&&typeof L1=="string"?L1:null;N1==null||G1.f(N1)}c1=G1}var q1=c1,C1;if(q1==null)continue n;C1=q1;for(var k1=C1,g1=0,Z1=nn(k1,t).j();Z1.k();){var S1=Z1.l(),z1=g1;g1=z1+1|0;var s0=z0(z1);r:{var r0=m1+s0|0;if(!(0<=r0&&r0<t))break r;for(var K1=0,l0=rn(S1,r),J1=0;J1<B1(l0);){var a0=U2(l0,J1);J1=J1+1|0;var Q1=K1;K1=Q1+1|0;var e0=h1+Q1|0,V1=d.t1(new _4(a0));0<=e0&&e0<r&&a0!==126&&V1!=null&&(H[g(r0,r)+e0|0]=V1,Q=Q+1|0)}}}}if(Q===0)throw new Ba("The AI didn't change anything. Try describing the change differently.");return new Ul(q,r,t,H)}throw new Ba("The AI's answer had no rows to build.")},v(or).h1e=function(n){if(n.length>6e5)return null;var r=ue(n,123);if(r<0)return null;var t;try{var a=new Kl(n,r).s1d(),e=a!=null&&N(a,o0)?a:null;t=e}catch(s){var i;if(s instanceof Error){var l=s;i=cf(l)}else throw s;t=i}var u=t;return of(u)?null:u};var Jl;function Z4(){return Jl==null&&new or,Jl}function Ca(n,r,t){this.i1e_1=n,this.j1e_1=r,this.k1e_1=t}v(Ca).toString=function(){return"Grid(cols="+this.i1e_1+", rows="+this.j1e_1+", side="+this.k1e_1+")"},v(Ca).hashCode=function(){var n=this.i1e_1;return n=g(n,31)+this.j1e_1|0,n=g(n,31)+this.k1e_1|0,n},v(Ca).equals=function(n){return this===n?!0:!(!(n instanceof Ca)||this.i1e_1!==n.i1e_1||this.j1e_1!==n.j1e_1||this.k1e_1!==n.k1e_1)};function $e(n,r,t,a,e,i){a=a===o?h0():a,e=e===o?1:e,i=i===o?16:i,this.dm_1=n,this.em_1=r,this.fm_1=t,this.gm_1=a,this.hm_1=e,this.im_1=i}v($e).pq=function(n,r){var t=q2(this.gm_1,g(r,this.hm_1)+n|0);return t??this.dm_1},v($e).jm=function(n,r){return this.pq((n%r|0)/this.im_1|0,(n/r|0)/this.im_1|0)};function n6(n){this.l1e_1=n}v(n6).ha=function(n,r){return this.l1e_1(n,r)},v(n6).compare=function(n,r){return this.ha(n,r)},v(n6).h2=function(){return this.l1e_1},v(n6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(n6).hashCode=function(){return I1(this.h2())};function He(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[g(e,n)+a|0])!==!0:i=!1,i}function yy(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function Ey(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=i0(i,l)}return e}}function _t(){Yl=this,this.xl_1=$1([11,1,86,85,2,69,6,36,7,5,3,88]),this.yl_1=$1([11,86,1,6,7,2]),this.zl_1=$1([86,1,2,3,5,6,7,9,36]),this.am_1=n3(Y2(Y2(this.xl_1,this.yl_1),this.zl_1)),this.bm_1=256}v(_t).m1e=function(n){return n.equals(Cn())||n.co()!=null},v(_t).c12=function(n){switch(n.y1_1){case 0:return this.xl_1;case 2:return this.yl_1;case 4:return this.zl_1;default:return h0()}},v(_t).n1e=function(n,r,t){if(!this.m1e(n))return null;var a=n.co(),e=a??16,i=((r+e|0)-1|0)/e|0,l=Math.max(1,i),u=((t+e|0)-1|0)/e|0,s=Math.max(1,u);return new Ca(l,s,e)},v(_t).cm=function(n,r,t,a,e,i){if(!this.m1e(e))return null;var l=this.c12(e),u=a.jk_1.ol_1,s;if(u==null)s=null;else{var f;l.r(u)?f=u:f=null,s=f}var _=s,h=_??this.o1e(n,r,t,l,i),c=a2(this.n1e(e,r,t)),d=a.jk_1.ql_1,w=g(c.i1e_1,c.j1e_1),k=j1(w),p=0;if(p<w)do{var m=p;p=p+1|0;var b=d.o()===w&&l.r(d.n(m))?d.n(m):h;k.f(b)}while(p<w);var j=k,B=new $e(h,null,0,j,c.i1e_1,c.k1e_1);if(!a.jk_1.pl_1)return B;for(var y={_v:0},C=0,I=n.length,q=Er(I);C<I;){var x=C,A;(i==null?null:i[x])!==!0?A=n[x]===B.jm(x,r):A=!1;var M=A;M&&(y._v=y._v+1|0),q[x]=M,C=C+1|0}var P=q;return new $e(h,y._v>0?P:null,y._v,j,c.i1e_1,c.k1e_1)},v(_t).o1e=function(n,r,t,a,e){if(a.m())return Y().al_1.eh_1;var i=j0(),l=0,u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!He(r,t,e,_,s))continue n;var h=!He(r,t,e,_-1|0,s)||!He(r,t,e,_+1|0,s)||!He(r,t,e,_,s-1|0)||!He(r,t,e,_,s+1|0);if(!h)continue n;l=l+1|0;var c=n[g(s,r)+_|0],d=i.t1(c),w=(d??0)+1|0;i.r2(c,w)}while(f<r)}while(u<t);if(l===0)return J2(a);var k=i.w1(),p=yy,m=new n6(p),b=Ey(m),j=new n6(b),B=a2(mi(k,j)).p1();if(a.r(B))return B;var y;n:{var C=a.j();if(!C.k()){y=null;break n}var I=C.l();if(!C.k()){y=I;break n}var q=I,x=i.t1(q),A=x??0;do{var M=C.l(),P=i.t1(M),L=P??0;u2(A,L)<0&&(I=M,A=L)}while(C.k());y=I}var O=a2(y),R=i.t1(O);if(g(R??0,4)>=l)return O;var F=Y().zk_1.t1(B),D;if(F==null)return J2(a);D=F;var G=D,z;n:{var $=a.j();if(!$.k()){z=null;break n}var X=$.l();if(!$.k()){z=X;break n}var W=X,K=Y().zk_1.t1(W),H;K==null?H=null:H=Y().wn(G,K);var Q=H,J=Q??34028235e31;do{var Z=$.l(),r1=Y().zk_1.t1(Z),n1;r1==null?n1=null:n1=Y().wn(G,r1);var t1=n1,T=t1??34028235e31;u2(J,T)>0&&(X=Z,J=T)}while($.k());z=X}return a2(z)};var Yl;function _r(){return Yl==null&&new _t,Yl}var Sc;function r6(){if(Sc)return U;Sc=!0,Rc=new ht("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),Tc=new ht("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),Lc=new ht("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),Fc=new ht("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),Oc=new ht("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),Nc=new ht("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var Rc,Tc,Lc,Fc,Oc,Nc;function By(){return r6(),[qy(),xy(),Wc(),Ay(),My(),Py()]}function Cy(){return r6(),Zl==null&&(Zl=b4(By())),Zl}var Zl;function ht(n,r,t,a,e,i){U1.call(this,n,r),this.r1e_1=t,this.s1e_1=a,this.t1e_1=e,this.u1e_1=i}function ct(){}v(ct).v1e=function(n,r){for(var t=L2(),a=0,e=n.length;a<e;){var i=x1(n,a);a=a+1|0;var l=D2(i),u=l<32||(127<=l?l<=159:!1)||l===8232||l===8233||(8234<=l?l<=8238:!1)||(8294<=l?l<=8297:!1)||l===65279||bp(i);t.t6(u?32:i)}var s=t.toString(),f=u1(j4(T2(s)?s:d1())),_=en("\\s+").h9(f," "),h=rn(_,60),c=u1(j4(T2(h)?h:d1())),d;return B1(c)===0?d=r:d=c,d},v(ct).a19=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.v1e(n,r):t.v1e.call(this,n,r)},v(ct).w1e=function(n){var r=this.a19(n).toLowerCase(),t=en("[^a-z0-9]+").h9(r,"_"),a=N9(rn(N9(t,h4([95])),32),h4([95])),e;return B1(a)===0?e="studcraft_mosaic":e=a,e},v(ct).x1e=function(n,r,t){return this.w1e(n)+"_"+r.mi_1+"x"+r.ni_1+"_"+t.s1e_1+"."+t.t1e_1},v(ct).y1e=function(n){for(var r=this.a19(n),t=j1(B1(r)),a=0;a<B1(r);){var e=U2(r,a);a=a+1|0;var i,l=D2(e);32<=l&&l<=126?i=e:i=63;var u=new _4(i);t.f(u)}return"StudCraft mosaic: "+r2(t,"")};var b3;function YI(){return b3}function Dc(n,r){return r.li_1.xj_1.equals(E2())}function si(n,r,t){return g(t-r.mi_1|0,10)}function vi(n,r,t){return g(r.ni_1-t|0,10)}function Y0(n,r,t){r.s6(t).s6(`\r
`)}function Ke(n,r,t,a){Y0(n,r,"0 FILE "+t),Y0(n,r,"0 "+b3.y1e(a)),Y0(n,r,"0 Name: "+t),Y0(n,r,"0 Author: StudCraft")}function zc(n,r,t){for(var a=t.qi_1.j();a.k();){var e=a.l();Y0(t0,r,t0.z1e(t,e))}for(var i=t.ri_1.j();i.k();){var l=i.l();Y0(t0,r,t0.a1f(t,l))}}function dt(n){this.b1f_1=n}v(dt).ha=function(n,r){return this.b1f_1(n,r)},v(dt).compare=function(n,r){return this.ha(n,r)},v(dt).h2=function(){return this.b1f_1},v(dt).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(dt).hashCode=function(){return I1(this.h2())};function Gc(n){var r=g(X1(n)/16|0,16);return r+F1(X1(n-r+.5),3,13)|0}function Iy(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function j3(){this.y16_1="1 0 0 0 1 0 0 0 1",this.z16_1="0 0 1 0 1 0 -1 0 0",this.a17_1=8,this.b17_1=26,this.c17_1=24}v(j3).d17=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.jj_1+".dat"}},v(j3).c1f=function(n,r){var t=J0().l18(r.jo_1.eh_1),a=si(this,n,g(2,r.ko_1)+r.mo_1|0),e=y0().d1f(r.io_1,n.li_1);if(Dc(this,n))return"1 "+t+" "+a+" "+g(-((n.ni_1-1|0)-r.lo_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=vi(this,n,g(2,r.lo_1)+r.no_1|0),l=r.no_1>r.mo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+l+" "+e},v(j3).z1e=function(n,r){var t;switch(r.io_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=si(this,n,g(2,r.ko_1+t|0)),e=vi(this,n,g(2,r.lo_1+t|0));return"1 "+J0().l18(r.jo_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.d17(r.io_1)},v(j3).a1f=function(n,r){var t=J0().l18(11),a;return r.mu_1?a="1 "+t+" "+si(this,n,g(2,Gc(r.ku_1)))+" 26 "+vi(this,n,g(2,X1(r.lu_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+si(this,n,g(2,X1(r.ku_1)))+" 26 "+vi(this,n,g(2,Gc(r.lu_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},v(j3).e1f=function(n,r,t){var a=L2();Ke(t0,a,t,n),r.qi_1.m()||(zc(t0,a,r),Y0(t0,a,"0 STEP"));var e;if(Dc(t0,r)){for(var i=r.cj_1,l=V(),u=i.j();u.k();){var s=u.l();s.cp_1===0&&l.f(s)}e=l}else e=h0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();Y0(t0,a,P1().w1c(r,h))}Y0(t0,a,"0 STEP")}var c=Fs(r.pi_1.o()),d=r.ti_1.j();n:for(;d.k();){var w=d.l();if(w.dq_1)continue n;for(var k=w.eq_1,p=V(),m=k.j();m.k();){var b=m.l();b.oo_1>=1&&c.f(b.ho_1)&&p.f(b)}var j=p;if(j.m())continue n;for(var B=j.j();B.k();){var y=B.l();Y0(t0,a,t0.c1f(r,y))}Y0(t0,a,"0 STEP")}for(var C=r.pi_1,I=V(),q=C.j();q.k();){var x=q.l();c.f(x.ho_1)&&I.f(x)}var A=I;if(!A.m()){for(var M=A.j();M.k();){var P=M.l();Y0(t0,a,t0.c1f(r,P))}Y0(t0,a,"0 STEP")}for(var L=Rd(r.cj_1,n3(f)),O=x0(),R=L.j();R.k();){var F=R.l(),D=F.cp_1,G=O.t1(D),z;if(G==null){var $=V();O.r2(D,$),z=$}else z=G;var X=z;X.f(F)}for(var W=O.w1(),K=Iy,H=new dt(K),Q=E0(W,H).j();Q.k();){for(var J=Q.l().q1(),Z=J.j();Z.k();){var r1=Z.l();Y0(t0,a,P1().w1c(r,r1))}Y0(t0,a,"0 STEP")}return Y0(t0,a,"0 NOFILE"),a.toString()},v(j3).f1f=function(n,r,t,a){return t=t===o?b3.w1e(n)+".ldr":t,a===o?this.e1f(n,r,t):a.e1f.call(this,n,r,t)},v(j3).g1f=function(n,r){var t=L2(),a=b3.w1e(n)+".mpd";Ke(t0,t,a,n),r.qi_1.m()||(Y0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),Y0(t0,t,"0 STEP")),Y0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),Y0(t0,t,"0 STEP"),r.cj_1.m()||(Y0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),Y0(t0,t,"0 STEP")),Y0(t0,t,"0 NOFILE"),r.qi_1.m()||(Ke(t0,t,"backing_frame.ldr",n+" backing"),zc(t0,t,r),Y0(t0,t,"0 NOFILE")),Ke(t0,t,"mosaic_surface.ldr",n+" surface");for(var e=r.pi_1.j();e.k();){var i=e.l();Y0(t0,t,t0.c1f(r,i))}if(Y0(t0,t,"0 NOFILE"),!r.cj_1.m()){Ke(t0,t,"mosaic_frame.ldr",n+" frame");for(var l=r.cj_1.j();l.k();){var u=l.l();Y0(t0,t,P1().w1c(r,u))}Y0(t0,t,"0 NOFILE")}return t.toString()},v(j3).h1f=function(n){return((n.pi_1.o()+n.qi_1.o()|0)+n.ri_1.o()|0)+n.cj_1.o()|0};var t0;function ZI(){return t0}function Ql(){}v(Ql).z18=function(n,r){var t=new Int8Array([-17,-69,-65]),a=Wt(t0.e1f(n,r,b3.w1e(n)+".io")),e=is([t,a]),i='{"version":"2.26.10_1","total_parts":'+t0.h1f(r)+',"parts_db_version":200}';return z5.rw($1([E("model.ldr",e),E("thumbnail.png",P2().k1d(P2().m19(r,512))),E("errorPartList.err",Wt("[]")),E(".info",Wt(i))]))};var Vl;function QI(){return Vl}function fi(){}v(fi).x1e=function(n,r,t){return b3.x1e(n,r,t)},v(fi).i1f=function(n,r,t){var a;switch(t.y1_1){case 0:a=P2().k1d(P2().h1d(r));break;case 1:a=P2().k1d(P2().j1d(r));break;case 2:a=t4().z18(n,r);break;case 3:a=Vl.z18(n,r);break;case 4:a=Wt(t0.f1f(n,r));break;case 5:a=Wt(t0.g1f(n,r));break;default:Tn();break}return a};var Je;function VI(){return Je}function qy(){return r6(),Rc}function xy(){return r6(),Tc}function Wc(){return r6(),Lc}function Ay(){return r6(),Fc}function My(){return r6(),Oc}function Py(){return r6(),Nc}function Ye(n,r,t,a,e,i,l,u){this.r19_1=n,this.s19_1=r,this.t19_1=t,this.u19_1=a,this.v19_1=e,this.w19_1=i,this.x19_1=l,this.y19_1=u}function Uc(){nu=this,this.j1f_1=en("pr\\d|pat\\d")}var nu;function Xc(){return nu==null&&new Uc,nu}function Ze(n,r,t,a,e,i){Xc(),this.k1f_1=n,this.l1f_1=r,this.m1f_1=t,this.n1f_1=a,this.o1f_1=e,this.p1f_1=i}v(Ze).q1f=function(){return Xc().j1f_1.e9(this.k1f_1)||K0(this.n1f_1," Print",!0)||K0(this.n1f_1,"Pattern",!0)},v(Ze).r1f=function(){return T4().z1f(this.n1f_1)};function Ia(n,r){var t=d9(d9(d9(r,9,32),10,32),13,32),a=u1(j4(T2(t)?t:d1()));return rn(a,200)}function Sy(n,r){var t=k6(r&16777215,16).toUpperCase();return En(t,6,48)}function ru(){tu=this,this.a1g_1="StudCraft Rebrickable catalog 1",this.b1g_1=2e4,this.c1g_1=2e3,this.d1g_1=en("[A-Za-z0-9.\\-]{1,40}")}v(ru).e1g=function(n){var r;if(n==null||B1(n)===0?r=!0:r=!v3(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",l=Wd(D9(n),1).j();n:for(;l.k();){var u=l.l();if(B1(u)===0)continue n;var s=Wn(u,h4([9]));switch(s.n(0)){case"S":if(s.o()!==3)return null;e=s.n(1),i=s.n(2);break;case"C":if(s.o()!==9||t.o()>=2e3)return null;var f=V0(s.n(1)),_;if(f==null)return null;_=f;var h=_,c=V0(s.n(2)),d;if(c==null)d=null;else{var w;1<=c&&c<=99999?w=c:w=null,d=w}var k=d,p;if(k==null)return null;p=k;var m=p,b,j=s.n(3);if(B1(j)===0)b=null;else{var B=V0(s.n(3)),y;if(B==null)return null;y=B,b=y}var C=b,I=s.n(4),q;I.length===6?q=I:q=null;var x=q,A=x==null?null:n7(x,16),M;if(A==null)return null;M=A;var P=M,L=s.n(5)==="1",O=V0(s.n(6)),R;if(O==null)return null;R=O;var F=new Ye(h,m,C,P,L,R,s.n(7),s.n(8));t.f(F);break;case"P":if(s.o()!==7||a.o()>=2e4||!this.d1g_1.d9(s.n(1))||!this.d1g_1.d9(s.n(2))||!this.d1g_1.d9(s.n(3)))return null;var D,G=s.n(6);if(B1(G)===0)D=new Int32Array(0);else{for(var z=Wn(s.n(6),h4([44])),$=j1(M1(z,10)),X=z.j();X.k();){var W=X.l(),K=V0(W),H;if(K==null)return null;H=K;var Q=H;$.f(Q)}D=Fa($)}var J=D,Z=new Ze(s.n(1),s.n(2),s.n(3),s.n(5),s.n(4),J);a.f(Z);break;default:return null}}return a.m()?null:new hr(t,a,e,i)};var tu;function y3(){return tu==null&&new ru,tu}function Ry(n){return n.q1f()}function Ty(n){return-n.p1f_1.length|0}function Ly(n){return n.n1f_1}function Fy(n){return n.k1f_1}function Oy(n){return function(){for(var r=n.g1g_1,t=V(),a=r.j();a.k();){var e=a.l();e.r1f()&&t.f(e)}var i=t,l=Ry,u=Ty,s=Ly;return E0(i,Gn([l,u,s,Fy]))}}function Ny(){return Ga(function(n){return n.n1g()},1,0,1)}function hr(n,r,t,a){y3(),this.f1g_1=n,this.g1g_1=r,this.h1g_1=t,this.i1g_1=a;for(var e=this,i=this.g1g_1,l=m0(M1(i,10),16),u=mn(l),s=i.j();s.k();){var f=s.l(),_=f.k1f_1;u.r2(_,f)}e.j1g_1=u;for(var h=this,c=j0(),d=this.g1g_1.j();d.k();){var w=d.l(),k=w.l1f_1;if(!(N(c,o0)?c:d1()).r1(k)){var p=w.l1f_1;c.r2(p,w)}}h.k1g_1=c;for(var m=this,b=this.f1g_1,j=m0(M1(b,10),16),B=mn(j),y=b.j();y.k();){var C=y.l(),I=C.s19_1;B.r2(I,C)}m.l1g_1=B;var q=this;q.m1g_1=C8(Oy(this))}v(hr).o1g=function(n){var r=this.j1g_1.t1(n);return r??this.k1g_1.t1(n)},v(hr).q19=function(n){return this.l1g_1.t1(n)},v(hr).n1g=function(){var n=this.m1g_1,r=Ya;return o8("studChoices",1,r,Ny(),null),n.q1()},v(hr).p1g=function(){return this.f1g_1.m()&&this.h1g_1==="BrickCraft"},v(hr).q1g=function(){var n;if(this.p1g()){var r=this.g1g_1,t;n:{var a;if(N(r,R1)?a=r.m():a=!1,a){t=0;break n}for(var e=0,i=r.j();i.k();){var l=i.l();l.r1f()&&(e=e+1|0,q4(e))}t=e}n=""+t+" 1x1 elements built in, with the colors each is made in (Rebrickable data, "+this.i1g_1+")"}else{var u=this.g1g_1,s;n:{var f;if(N(u,R1)?f=u.m():f=!1,f){s=0;break n}for(var _=0,h=u.j();h.k();){var c=h.l();c.r1f()&&(_=_+1|0,q4(_))}s=_}n=""+s+" 1x1 elements, "+this.f1g_1.o()+" colors, from "+this.h1g_1+" ("+this.i1g_1+")"}return n},v(hr).gy=function(){var n=L2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6(Ia(y3(),this.h1g_1)).t6(9).s6(Ia(y3(),this.i1g_1)).t6(10);for(var r=this.f1g_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.r19_1).t6(9).q8(t.s19_1).t6(9),e=t.t19_1;a.r6(e??"").t6(9).s6(Sy(y3(),t.u19_1)).t6(9).q8(t.v19_1?1:0).t6(9).q8(t.w19_1).t6(9).s6(Ia(y3(),t.x19_1)).t6(9).s6(Ia(y3(),t.y19_1)).t6(10)}for(var i=this.g1g_1.j();i.k();){var l=i.l();n.s6("P	").s6(l.k1f_1).t6(9).s6(l.l1f_1).t6(9).s6(l.m1f_1).t6(9).s6(Ia(y3(),l.o1f_1)).t6(9).s6(Ia(y3(),l.n1f_1)).t6(9).s6(ku(l.p1f_1,",")).t6(10)}return n.toString()};function $c(n,r){var t=F9(F9(r,47),92).toLowerCase();return tf(t,".gz")}function Dy(n,r){var t=u1(j4(T2(r)?r:d1())),a=tf(O9(t,"["),"]"),e=La(Bp(a,['", "','","'])),i=e??"",l=u1(j4(T2(i)?i:d1())),u=N9(l,h4([34]));return rn(u,80)}function Hc(n,r,t,a){this.r1g_1=n,this.s1g_1=r,this.t1g_1=t,this.u1g_1=a}function Kc(n,r){this.v1g_1=n,this.w1g_1=r}function au(){eu=this,this.s1f_1=C9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.t1f_1=en("[A-Za-z0-9.\\-]{1,40}"),this.u1f_1=en("(\\d+) x (\\d+)"),this.v1f_1=$1(["Duplo","Sticker","Non-LEGO"]),this.w1f_1=C9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.x1f_1=ae([E("6141","4073"),E("3070b","3070")]),this.y1f_1=ae([E("98138","Tile Round 1 x 1"),E("6141","Plate Round 1 x 1"),E("3024","Plate 1 x 1"),E("3070b","Tile 1 x 1 with Groove"),E("3023","Plate 1 x 2"),E("3022","Plate 2 x 2"),E("3710","Plate 1 x 4"),E("3020","Plate 2 x 4"),E("3005","Brick 1 x 1"),E("3004","Brick 1 x 2"),E("3622","Brick 1 x 3"),E("3010","Brick 1 x 4")])}v(au).z1f=function(n){var r=this.u1f_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var eu;function T4(){return eu==null&&new au,eu}function wt(n){this.x1g_1=n}v(wt).ha=function(n,r){return this.x1g_1(n,r)},v(wt).compare=function(n,r){return this.ha(n,r)},v(wt).h2=function(){return this.x1g_1},v(wt).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(wt).hashCode=function(){return I1(this.h2())};function F2(n,r){return n.n1(r)}function qa(n,r){for(;n.k();){var t=n.l();a7(t)||r(oi.y1g(t))}}function zy(n,r,t){return function(a){var e=q2(a,n),i;e==null?i=null:i=u1(j4(T2(e)?e:d1()));var l=i,u=l??"",s=q2(a,r),f;s==null?f=null:f=u1(j4(T2(s)?s:d1()));var _=f,h=_==null?null:V0(_),c;if(h==null)return U;c=h;var d=c,w;if(T4().t1f_1.d9(u)){var k=t.i1h_1,p=k.t1(u),m;if(p==null){var b=qr();k.r2(u,b),m=b}else m=p;m.f(d),w=U}return U}}function Gy(n,r,t,a,e,i){return function(l){var u=q2(l,n),s=u==null?null:V0(u),f;if(s==null)return U;f=s;var _=f,h=q2(l,r),c;h==null?c=null:c=u1(j4(T2(h)?h:d1()));var d=c,w;if(d==null)w=null;else{var k;d.length===6?k=d:k=null,w=k}var p=w,m=p==null?null:n7(p,16),b;if(m==null)return U;b=m;var j=b,B=t.z1g_1,y=q2(l,a),C=(y==null?null:ne(y,"true",!0))===!0,I=q2(l,e),q=I==null?null:V0(I),x=q??0,A=q2(l,i),M=A??"",P=new Hc(j,C,x,rn(M,80));return B.r2(_,P),U}}function Wy(n,r,t,a,e,i){return function(l){var u;if(n>=0&&!ne(q2(l,n),"true",!0))return U;var s=q2(l,r),f=s==null?null:V0(s),_;if(f==null)return U;_=f;var h=_,c=q2(l,t),d=c==null?null:V0(c),w;if(d==null)return U;w=d;var k=w,p=q2(l,a),m;if(p==="BL"){var b,j=e.a1h_1;if(!(N(j,o0)?j:d1()).r1(h)){e.a1h_1.r2(h,k);var B=e.b1h_1,y=T4(),C=q2(l,i),I=C??"",q=Dy(y,I);B.r2(h,q),b=U}m=b}else if(p==="LD"){var x,A=e.c1h_1;(N(A,o0)?A:d1()).r1(h)||(e.c1h_1.r2(h,k),x=U),m=x}return U}}function Uy(n,r,t,a){return function(e){var i=q2(e,n),l=i??"",u=q2(e,r),s=u??"",f;if(T4().t1f_1.d9(l)&&(T4().z1f(s)||T4().w1f_1.r(l))){var _=t.d1h_1,h=new Kc(rn(s,160),"");_.r2(l,h);var c=q2(e,a);c==null||t.e1h_1.r2(l,c),f=U}return U}}function Xy(n,r,t){return function(a){var e=n.f1h_1,i=q2(a,r),l=i??"",u=q2(a,t),s=u??"";return e.r2(l,s),U}}function $y(n,r,t,a,e){return function(i){var l;if(n>=0&&!ne(q2(i,n),"true",!0))return U;var u=q2(i,r),s=u??"",f=q2(i,t),_=f??"",h;if(!T4().t1f_1.d9(_))return U;var c=q2(i,a),d;if(c==="BL"){var w,k=e.g1h_1;(N(k,o0)?k:d1()).r1(s)||(e.g1h_1.r2(s,_),w=U),d=w}else if(c==="LD"){var p,m=e.h1h_1;(N(m,o0)?m:d1()).r1(s)||(e.h1h_1.r2(s,_),p=U),d=p}return U}}function Hy(n,r){var t=n.r19_1,a=r.r19_1;return i0(t,a)}function gt(){T4(),this.z1g_1=j0(),this.a1h_1=j0(),this.b1h_1=j0(),this.c1h_1=j0(),this.d1h_1=j0(),this.e1h_1=j0(),this.f1h_1=j0(),this.g1h_1=j0(),this.h1h_1=j0(),this.i1h_1=j0(),this.j1h_1=Ar()}v(gt).k1h=function(n){return T4().s1f_1.r($c(T4(),n))},v(gt).l1h=function(n,r){var t=$c(T4(),n),a=D9(r).j();if(!a.k())return!1;var e=oi.y1g(O9(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=F2(e,"part_num"),l=F2(e,"color_id");if(i<0||l<0)return!1;qa(a,zy(i,l,this));break;case"colors.csv":var u=F2(e,"id"),s=F2(e,"name"),f=F2(e,"rgb"),_=F2(e,"is_trans"),h=F2(e,"y2");if(u<0||s<0||f<0)return!1;qa(a,Gy(u,f,this,_,h,s));break;case"color_mappings.csv":var c=F2(e,"id"),d=F2(e,"ext_system"),w=F2(e,"ext_id"),k=F2(e,"ext_descr"),p=F2(e,"is_export_id");if(c<0||d<0||w<0)return!1;qa(a,Wy(p,c,w,d,this,k));break;case"parts.csv":var m=F2(e,"part_num"),b=F2(e,"name"),j=F2(e,"part_cat_id");if(m<0||b<0)return!1;qa(a,Uy(m,b,this,j));break;case"part_categories.csv":var B=F2(e,"id"),y=F2(e,"name");if(B<0||y<0)return!1;qa(a,Xy(this,B,y));break;case"part_mappings.csv":var C=F2(e,"part_num"),I=F2(e,"ext_system"),q=F2(e,"ext_id"),x=F2(e,"is_export_id");if(C<0||I<0||q<0)return!1;qa(a,$y(x,C,q,I,this));break;default:return!1}return this.j1h_1.f(t),!0},v(gt).m1h=function(n,r){if(this.i1h_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw E1(u1(t))}for(var a=x0(),e=K2().n1h().j();e.k();){var i=e.l(),l=i.r19_1;a.r2(l,i)}var u=this.a1h_1.w1().j();n:for(;u.k();){var s=u.l(),f=s.p1(),_=s.q1(),h=this.z1g_1.t1(f),c=a.t1(f),d=h==null?null:h.r1g_1,w;d==null?w=c==null?null:c.u19_1:w=d;var k=w,p;if(k==null)continue n;p=k;var m=p,b=this.c1h_1.t1(f),j;b==null?j=c==null?null:c.t19_1:j=b;var B=j,y=h==null?null:h.s1g_1,C;y==null?C=c==null?null:c.v19_1:C=y;var I=C,q=I??!1,x=h==null?null:h.t1g_1,A;x==null?A=c==null?null:c.w19_1:A=x;var M=A,P=M??0,L=h==null?null:h.u1g_1,O;L==null?O=c==null?null:c.x19_1:O=L;var R=O,F=R??"Color "+f,D=this.b1h_1.t1(f),G;if(D==null)G=null;else{var z;B1(D)>0?z=D:z=null,G=z}var $=G,X;$==null?X=c==null?null:c.y19_1:X=$;var W=X,K;W==null?K=h==null?null:h.u1g_1:K=W;var H=K,Q=new Ye(f,_,B,m,q,P,F,H??"");a.r2(f,Q)}var J=this.z1g_1.w1().j();n:for(;J.k();){var Z=J.l(),r1=Z.p1(),n1=Z.q1(),t1=a.t1(r1),T;if(t1==null)continue n;T=t1;var a1=T,i1=this.c1h_1.t1(r1),l1=new Ye(r1,a1.s19_1,i1??a1.t19_1,n1.r1g_1,n1.s1g_1,n1.t1g_1,n1.u1g_1,a1.y19_1);a.r2(r1,l1)}for(var h1=x0(),v1=a.v1().j();v1.k();){var p1=v1.l(),b1;if(p1.r19_1>=0&&p1.s19_1>0){var _1=p1.s19_1;b1=!(N(h1,o0)?h1:d1()).r1(_1)}else b1=!1;if(b1){var m1=p1.s19_1;h1.r2(m1,p1)}}for(var f1=h1.v1(),o1=m0(M1(f1,10),16),c1=mn(o1),G1=f1.j();G1.k();){var w1=G1.l(),L1=E(w1.r19_1,w1.s19_1);c1.r2(L1.zb_1,L1.ac_1)}var N1=c1,q1=this.d1h_1.m()?t3(T4().w1f_1):t3(this.d1h_1.u1()),C1=V(),k1=r3(q1).j();n:for(;k1.k();){var g1=k1.l(),Z1=this.d1h_1.t1(g1),S1=this.f1h_1,z1=this.e1h_1.t1(g1),s0=(N(S1,o0)?S1:d1()).t1(z1),r0=s0??"",K1=T4().v1f_1,l0;r:{var J1;if(N(K1,R1)?J1=K1.m():J1=!1,J1){l0=!1;break r}for(var a0=K1.j();a0.k();){var Q1=a0.l();if(K0(r0,Q1,!0)){l0=!0;break r}}l0=!1}if(l0)continue n;var e0=this.i1h_1.t1(g1),V1;if(e0==null)V1=null;else{for(var w0=V(),c0=e0.j();c0.k();){var g0=c0.l(),B0=N1.t1(g0);B0==null||w0.f(B0)}V1=w0}var u0=V1,S0=u0==null?null:u6(u0),k0=S0==null?null:r3(S0),v0=k0==null?null:Fa(k0),f0;if(v0==null)continue n;f0=v0;var b0=f0;if(b0.length===0)continue n;var p0=Z1==null?null:Z1.v1g_1,g2=p0??T4().y1f_1.t1(g1),Z0=g2??"Rebrickable part "+g1,d0=this.g1h_1.t1(g1),R0=d0??T4().x1f_1.t1(g1),A0=R0??g1,G0=this.h1h_1.t1(g1),U0=new Ze(g1,A0,G0??g1,Z0,r0,b0);if(C1.f(U0),C1.o()>=2e4)break n}if(C1.m()){var N0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw E1(u1(N0))}var P0=h1.v1(),C2=Hy,I2=new wt(C2),S2=E0(P0,I2);return new hr(S2,C1,rn(F9(n,47),120),r)};function iu(){}v(iu).y1g=function(n){if(!o3(n,34))return Wn(n,h4([44]));for(var r=V(),t=L2(),a=!1,e=0;e<n.length;){var i=x1(n,e);if(a&&i===34&&(e+1|0)<n.length&&x1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var l=t.toString();r.f(l),t.r8()}else t.t6(i);e=e+1|0}var u=t.toString();return r.f(u),r};var oi;function nq(){return oi}function cr(n,r,t,a){this.qr_1=n,this.rr_1=r,this.sr_1=t,this.tr_1=a}v(cr).o1h=function(){return K0(this.tr_1,"Round",!0)},v(cr).p1h=function(){return!v3(this.tr_1,"Tile",!0)&&!K0(this.tr_1,"Tile ",!0)},v(cr).toString=function(){return"StudPart(rb="+this.qr_1+", bl="+this.rr_1+", ld="+this.sr_1+", name="+this.tr_1+")"},v(cr).hashCode=function(){var n=b2(this.qr_1);return n=g(n,31)+b2(this.rr_1)|0,n=g(n,31)+b2(this.sr_1)|0,n=g(n,31)+b2(this.tr_1)|0,n},v(cr).equals=function(n){return this===n?!0:!(!(n instanceof cr)||this.qr_1!==n.qr_1||this.rr_1!==n.rr_1||this.sr_1!==n.sr_1||this.tr_1!==n.tr_1)};function Jc(n){var r=n.nr_1,t=Ya;return o8("bundledByBl",1,t,Qy(),null),r.q1()}function Ky(){var n=D9(`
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
`);return Ud(Xd(n,Jy))}function Jy(n){var r=Wn(n,h4([124]));if(r.o()!==8)return null;var t=V0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=V0(r.n(1)),l;if(i==null)return null;l=i;var u=l;if(e<0||u<=0)return null;var s=V0(r.n(2)),f=A8(r.n(3),16),_=r.n(4)==="1",h=V0(r.n(5)),c=h??0,d=r.n(6),w=r.n(7),k;B1(w)===0?k=r.n(6):k=w;var p=k;return new Ye(e,u,s,f,_,c,d,p)}function Yy(){return Ga(function(n){return n.n1h()},1,0,2)}function Zy(){for(var n=K2().n1h(),r=m0(M1(n,10),16),t=mn(r),a=n.j();a.k();){var e=a.l(),i=e.s19_1;t.r2(i,e)}return t}function Qy(){return Ga(function(n){return Jc(n)},1,0,3)}function E3(){lu=this,this.kr_1=null,this.lr_1=null;var n=this;n.mr_1=C8(Ky);var r=this;r.nr_1=C8(Zy)}v(E3).q1h=function(n){var r=this.kr_1,t;if(r==null)t=null;else{var a;r!==K2().lr_1?a=r:a=null,t=a}var e=t;this.lr_1=y3().e1g(n),this.r1h(e)},v(E3).n1h=function(){var n=this.mr_1,r=Ya;return o8("bundledColors",1,r,Yy(),null),n.q1()},v(E3).r1h=function(n){var r=this;r.kr_1=n??this.lr_1,Y().ut()},v(E3).q19=function(n){var r=this.kr_1,t=r==null?null:r.q19(n);return t??Jc(this).t1(n)},v(E3).s1h=function(){var n=this.kr_1,r;if(n==null)return this.n1h();r=n;for(var t=r,a=t.f1g_1,e=qr(),i=a.j();i.k();){var l=i.l(),u=l.s19_1;e.f(u)}for(var s=e,f=this.n1h(),_=V(),h=f.j();h.k();){var c=h.l();s.r(c.s19_1)||_.f(c)}return Y2(t.f1g_1,_)},v(E3).tt=function(n){for(var r=this.s1h(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.s19_1)||t.f(e)}for(var i=j1(M1(t,10)),l=t.j();l.k();){var u=l.l(),s=u.w19_1>=2025,f=new T1(u.s19_1,u.x19_1,dw(new e1(-16777216,0),C0(u.u19_1)),s?X0():d2(),s?1.8:4,!1,!1,!1,!1,!1);i.f(f)}return i},v(E3).or=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return v3(n.x1_1,"FRAME_")?n.jj_1:null}},v(E3).wt=function(n){var r=this.kr_1,t;if(r==null)return null;t=r;var a=t,e=this.or(n),i;if(e==null)return null;i=e;var l=i,u=a.o1g(l),s=u==null?null:u.p1f_1;return s==null?null:pu(s)};var lu;function K2(){return lu==null&&new E3,lu}function Vy(n){return n.hh_1.y1_1}function nE(n){return n.fh_1}function Q4(){uu=this,this.in_1=C9([nr(),x5()])}v(Q4).pr=function(n){var r=n.jk_1.rl_1,t;if(r==null)return null;t=r;var a=t;if(!this.in_1.r(n.xj_1))return null;var e=K2().kr_1,i=e==null?null:e.o1g(a);return i!=null?new cr(i.k1f_1,i.l1f_1,i.m1f_1,i.n1f_1):new cr(a,a,a,"Rebrickable part "+a)},v(Q4).kn=function(n){return this.pr(n)!=null?P4():n.xj_1.is_1},v(Q4).ln=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e;if(a==null)e=null;else{var i=K2().kr_1,l=i==null?null:i.o1g(a.qr_1),u=l==null?null:l.p1f_1;e=u==null?null:pu(u)}t=e}else t=K2().wt(n);return t},v(Q4).go=function(n,r,t){var a;if(n.equals(P4())){var e=this.ln(n,t),i=e==null?null:e.r(r);a=i??!0}else a=Y().mn(n,r);return a},v(Q4).nn=function(n){var r=this.ln(this.kn(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var l=i.l(),u=Y().zk_1.t1(l);u==null||e.f(u)}var s=e,f=Vy;return E0(s,Gn([f,nE]))},v(Q4).jn=function(n){if(n.zj_1.equals(w_())){var r=this.nn(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??Y().xt(aa())}return Y().xt(n.zj_1)},v(Q4).lp=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.rr_1;t=e??"3024"}else t=n.jj_1;return t},v(Q4).d1f=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.sr_1;t=(e??"3024")+".dat"}else t=t0.d17(n);return t},v(Q4).kp=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.tr_1;t=e??n.kj_1}else t=n.kj_1;return t},v(Q4).ss=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r),e=a==null?null:a.tr_1,i=e==null?null:rn(e,28);t=i??n.lj_1}else t=n.lj_1;return t},v(Q4).m12=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r);t=(a==null?null:a.o1h())===!0}else t=n.qj_1;return t},v(Q4).g1d=function(n,r){var t;if(n.equals(P4())){var a=this.pr(r);t=(a==null?null:a.p1h())!==!1}else t=n.pj_1;return t};var uu;function y0(){return uu==null&&new Q4,uu}function t6(n){for(;n.u1h_1<n.t1h_1.length&&R2(x1(n.t1h_1,n.u1h_1),32)<=0;)n.u1h_1=n.u1h_1+1|0}function su(n){t6(n);var r=x1(n.t1h_1,n.u1h_1),t;return r===123?t=rE(n):r===91?t=tE(n):r===34?t=Yc(n):r===116?(n.u1h_1=n.u1h_1+4|0,t=!0):r===102?(n.u1h_1=n.u1h_1+5|0,t=!1):r===110?(n.u1h_1=n.u1h_1+4|0,t=null):t=aE(n),t}function rE(n){var r=x0();if(n.u1h_1=n.u1h_1+1|0,t6(n),x1(n.t1h_1,n.u1h_1)===125)return n.u1h_1=n.u1h_1+1|0,r;for(;;){t6(n);var t=Yc(n);t6(n);var a=n.u1h_1;if(n.u1h_1=a+1|0,x1(n.t1h_1,a)!==58){var e="Bad object";throw E1(u1(e))}var i=su(n);r.r2(t,i),t6(n);var l=n.u1h_1;n.u1h_1=l+1|0;var u=x1(n.t1h_1,l);if(u!==44){if(u===125)return r;var s="Bad object";throw Q0(u1(s))}}}function tE(n){var r=V();if(n.u1h_1=n.u1h_1+1|0,t6(n),x1(n.t1h_1,n.u1h_1)===93)return n.u1h_1=n.u1h_1+1|0,r;for(;;){r.f(su(n)),t6(n);var t=n.u1h_1;n.u1h_1=t+1|0;var a=x1(n.t1h_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw Q0(u1(e))}}}function Yc(n){var r=n.u1h_1;if(n.u1h_1=r+1|0,x1(n.t1h_1,r)!==34){var t="Bad string";throw E1(u1(t))}for(var a=L2();;){var e=n.u1h_1;n.u1h_1=e+1|0;var i=x1(n.t1h_1,e);if(i===34)return a.toString();if(i===92){var l=n.u1h_1;n.u1h_1=l+1|0;var u=x1(n.t1h_1,l);u===110?a.t6(10):u===116?a.t6(9):u===114?a.t6(13):u===98?a.t6(8):u===102?a.t6(12):u===117?(a.t6(Fi(A8(p4(n.t1h_1,n.u1h_1,n.u1h_1+4|0),16))),n.u1h_1=n.u1h_1+4|0):a.t6(u)}else a.t6(i)}}function aE(n){for(var r=n.u1h_1;n.u1h_1<n.t1h_1.length&&(kv(x1(n.t1h_1,n.u1h_1))||o3("+-.eE",x1(n.t1h_1,n.u1h_1)));)n.u1h_1=n.u1h_1+1|0;return zt(p4(n.t1h_1,r,n.u1h_1))}function vu(n){this.t1h_1=n,this.u1h_1=0}v(vu).v1h=function(){var n=su(this);if(t6(this),this.u1h_1!==this.t1h_1.length){var r="Trailing data";throw E1(u1(r))}return n};function Zc(n,r,t,a,e){this.k14_1=n,this.l14_1=r,this.m14_1=t,this.n14_1=a,this.o14_1=e}function Qc(n,r,t,a,e){this.p14_1=n,this.q14_1=r,this.r14_1=t,this.s14_1=a,this.t14_1=e}function Vc(n,r,t,a,e,i,l,u,s,f){this.a14_1=n,this.b14_1=r,this.c14_1=t,this.d14_1=a,this.e14_1=e,this.f14_1=i,this.g14_1=l,this.h14_1=u,this.i14_1=s,this.j14_1=f}function B3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:d1()}function xa(n,r){var t=n.t1(r);return X1(t!=null&&typeof t=="number"?t:d1())}function fu(){}v(fu).w1h=function(n){for(var r=new vu(n).v1h(),t=r!=null&&N(r,o0)?r:d1(),a=t.t1("parts"),e=a!=null&&N(a,l2)?a:d1(),i=j1(M1(e,10)),l=e.j();l.k();){var u=l.l(),s=B3(u,"id"),f=B3(u,"name"),_=Qo(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(s1(d.x1_1,u.t1("studcraft"))){h=d;break n}}h=null}var w=new Zc(s,f,h,B3(u,"role"),B3(u,"bl"));i.f(w)}for(var k=i,p=t.t1("colors"),m=p!=null&&N(p,l2)?p:d1(),b=j1(M1(m,10)),j=m.j();j.k();){var B=j.l(),y=new Qc(xa(B,"rb"),xa(B,"bl"),xa(B,"ld"),B3(B,"name"),s1(B.t1("finish"),"special"));b.f(y)}for(var C=b,I=t.t1("sets"),q=I!=null&&N(I,l2)?I:d1(),x=j1(M1(q,10)),A=q.j();A.k();){for(var M=A.l(),P=M.t1("counts"),L=P!=null&&N(P,o0)?P:d1(),O=B3(M,"num"),R=B3(M,"number"),F=B3(M,"name"),D=xa(M,"year"),G=B3(M,"theme"),z=xa(M,"pieces"),$=B3(M,"category"),X=s1(M.t1("lowYield"),!0),W=xa(L,"surface1x1"),K=M.t1("inv"),H=K!=null&&N(K,l2)?K:d1(),Q=0,J=H.o(),Z=new Int32Array(J);Q<J;){var r1=Q;Z[r1]=X1(H.n(r1)),Q=Q+1|0}var n1=new Vc(O,R,F,D,G,z,$,X,W,Z);x.f(n1)}var t1=x;return new nd(k,C,t1)};var ou;function rq(){return ou}function nd(n,r,t){this.v13_1=n,this.w13_1=r,this.x13_1=t;for(var a=this,e=this.x13_1,i=m0(M1(e,10),16),l=mn(i),u=e.j();u.k();){var s=u.l(),f=s.a14_1;l.r2(f,s)}a.y13_1=l;for(var _=this,h=this.x13_1,c=j1(M1(h,10)),d=h.j();d.k();){var w=d.l(),k=w.g14_1;c.f(k)}_.z13_1=u6(c)}function Qe(){this.t13_1=null}v(Qe).x1h=function(){return this.t13_1},v(Qe).y1h=function(n){var r=this.t13_1,t;if(r==null){var a=ou.w1h(n);a6.t13_1=a,t=a}else t=r;return t},v(Qe).u13=function(){var n=this.t13_1,r;n:if(n==null){var t="Set data is not loaded";throw Q0(u1(t))}else{r=n;break n}return r};var a6;function tq(){return a6}function C3(n,r){this.f15_1=n,this.g15_1=r}v(C3).toString=function(){return"PoolKey(part="+this.f15_1.toString()+", colorId="+this.g15_1+")"},v(C3).hashCode=function(){var n=this.f15_1.hashCode();return n=g(n,31)+this.g15_1|0,n},v(C3).equals=function(n){return this===n?!0:!(!(n instanceof C3)||!this.f15_1.equals(n.f15_1)||this.g15_1!==n.g15_1)};function kt(n){this.z1h_1=n}v(kt).ha=function(n,r){return this.z1h_1(n,r)},v(kt).compare=function(n,r){return this.ha(n,r)},v(kt).h2=function(){return this.z1h_1},v(kt).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(kt).hashCode=function(){return I1(this.h2())};function eE(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function iE(n){return n.p1()+":"+n.q1()}function _i(){this.o13_1=null}v(_i).a1i=function(n,r,t){var a=j0(),e=j0(),i=r.w1().j();n:for(;i.k();){var l=i.l(),u=l.p1(),s=l.q1(),f=n.y13_1.t1(u),_;if(f==null)continue n;_=f;for(var h=_,c=h.j14_1,d=0;(d+3|0)<c.length;){var w=n.v13_1.n(c[d]),k=n.w13_1.n(c[d+1|0]).q14_1,p=g(c[d+2|0]+(t?c[d+3|0]:0)|0,s),m=w.m14_1;if(m!=null&&p>0){var b=new C3(m,k),j=a.t1(b),B=(j??0)+p|0;if(a.r2(b,B),w.k14_1==="85861"){var y=e.t1(k),C=(y??0)+p|0;e.r2(k,C)}}d=d+4|0}}return new Ve(a,e)},v(_i).p13=function(n){var r=n.jl_1.w1(),t=eE,a=new kt(t),e=E0(r,a),i=r2(e,o,o,o,o,o,iE)+"|"+n.kl_1,l=this.o13_1;if(l!=null){if(l.zb_1===i)return l.ac_1}var u=this.a1i(a6.u13(),n.jl_1,n.kl_1);return I3.o13_1=E(i,u),u};var I3;function aq(){return I3}function Ve(n,r){this.gp_1=n,this.hp_1=r}v(Ve).ip=function(n,r){var t=this.gp_1.t1(new C3(n,r));return t??0},v(Ve).q13=function(n){for(var r=j0(),t=this.gp_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.zx_1.r(e.f15_1)){var l=e.g15_1,u=r.t1(e.g15_1),s=(u??0)+i|0;r.r2(l,s)}}return r},v(Ve).z14=function(n){for(var r=0,t=this.gp_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),l=a.q1();r=e+(n.zx_1.r(i.f15_1)?l:0)|0}return r};function rd(n,r){this.b1i_1=n,this.c1i_1=r}function lE(n,r){var t=n.e1i_1;if(t!=null){if(t.zb_1===r)return t.ac_1}for(var a=r.x13_1,e=V(),i=a.j();i.k();){var l=i.l();l.h14_1||e.f(l)}for(var u=j1(M1(e,10)),s=e.j();s.k();){var f=s.l(),_=E(f,I3.a1i(r,bs(E(f.a14_1,1)),!1).q13(O7()));u.f(_)}var h=u;return n.e1i_1=E(r,h),h}function e6(n){this.f1i_1=n}v(e6).ha=function(n,r){return this.f1i_1(n,r)},v(e6).compare=function(n,r){return this.ha(n,r)},v(e6).h2=function(){return this.f1i_1},v(e6).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(e6).hashCode=function(){return I1(this.h2())};function uE(n,r){var t=n.c1i_1,a=r.c1i_1;return i0(t,a)}function sE(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=g(r.b1i_1.f14_1,r.c1i_1),l=g(t.b1i_1.f14_1,t.c1i_1);e=i0(i,l)}return e}}function Aa(){this.d1i_1=11,this.e1i_1=null}v(Aa).g1i=function(n){for(var r=j0(),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0;var i=r.t1(e),l=(i??0)+1|0;r.r2(e,l)}return r},v(Aa).h1i=function(n,r,t){if(r==null||n.m())return h0();for(var a=V(),e=lE(this,r).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=1,f=!0,_=n.w1().j();n:for(;_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=u.t1(c),k=w??0;if(k<=0){f=!1;break n}var p=s,m=((d+k|0)-1|0)/k|0;if(s=Math.max(p,m),s>11){f=!1;break n}}f&&a.f(new rd(l,s))}var b=uE,j=new e6(b),B=sE(j),y=new e6(B);return nn(E0(a,y),t)},v(Aa).i1i=function(n,r,t,a){return r=r===o?a6.x1h():r,t=t===o?3:t,a===o?this.h1i(n,r,t):a.h1i.call(this,n,r,t)},v(Aa).j1i=function(n){return(n.c1i_1>1?""+n.c1i_1+" of ":"")+(n.b1i_1.b14_1+" "+n.b1i_1.c14_1)};var n8;function eq(){return n8}var td;function vE(){if(td)return U;td=!0,ad=new dr("US",0,"en-us","United States (en-us)"),fE=new dr("UK",1,"en-gb","United Kingdom (en-gb)"),oE=new dr("DE",2,"de-de","Germany (de-de)"),_E=new dr("FR",3,"fr-fr","France (fr-fr)"),hE=new dr("DK",4,"da-dk","Denmark (da-dk)"),cE=new dr("CA",5,"en-ca","Canada (en-ca)"),dE=new dr("AU",6,"en-au","Australia (en-au)"),wE=new dr("JP",7,"ja-jp","Japan (ja-jp)")}var ad,fE,oE,_E,hE,cE,dE,wE;function dr(n,r,t,a){U1.call(this,n,r),this.di_1=t,this.ei_1=a}function gE(){return vE(),ad}function kE(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function hi(n,r,t){this.on_1=n,this.pn_1=r,this.qn_1=t}v(hi).rn=function(n,r,t,a,e,i,l){var u=0;if(u<l)do{var s=u;u=u+1|0;var f=g(e+s|0,this.on_1)+a|0,_=this.qn_1,h=r+g(s,t)|0,c=f+i|0,d=_;j2(d,n,h,f,c)}while(u<l)};function r8(){}v(r8).sn=function(n){return n>>16&255},v(r8).tn=function(n){return n>>8&255},v(r8).un=function(n){return n&255};var t8;function iq(){return t8}function q3(n){if(c6(n)||gs(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=lk(t*100),i=d4(e,C0(100)).toString(),l=Yu(e,C0(100));a=i+"."+En(l.toString(),2,48)}else{var u=t.toString(),s=bv(Cp(u,46)),f=Ip(qp(u,46,""),3,48),_=z2(s,C0(100)),h=V2(_,bv(p4(f,0,2))),c=R2(x1(f,2),53)>=0?1:0,d=V2(h,C0(c)),w=d4(d,C0(100)).toString(),k=Yu(d,C0(100));a=w+"."+En(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function wr(n,r,t,a,e,i,l,u,s,f,_,h,c){c=c===o?"":c,this.k1i_1=n,this.l1i_1=r,this.m1i_1=t,this.n1i_1=a,this.o1i_1=e,this.p1i_1=i,this.q1i_1=l,this.r1i_1=u,this.s1i_1=s,this.t1i_1=f,this.u1i_1=_,this.v1i_1=h,this.w1i_1=c}v(wr).x1i=function(){var n=F1(this.k1i_1,16,1024),r=F1(this.l1i_1,16,1024),t=ce(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.m1i_1){a=i;break n}}throw v2("Collection contains no element matching the predicate.")}var l=a,u=o_(),s;n:{for(var f=u.j();f.k();){var _=f.l();if(_.x1_1===this.n1i_1){s=_;break n}}throw v2("Collection contains no element matching the predicate.")}var h=s,c=T6(),d;n:{for(var w=c.j();w.k();){var k=w.l();if(k.x1_1===this.o1i_1){d=k;break n}}throw v2("Collection contains no element matching the predicate.")}var p=d,m=h5(),b;n:{for(var j=m.j();j.k();){var B=j.l();if(B.x1_1===this.p1i_1){b=B;break n}}throw v2("Collection contains no element matching the predicate.")}var y=b,C=v6(this.q1i_1,0,32),I=this.r1i_1,q=this.s1i_1,x=v6(this.t1i_1,-.35,.35),A=v6(this.u1i_1,.7,1.5),M=v6(this.v1i_1,.5,1.6),P=xn().ay(this.w1i_1),L=P??xn().du_1;return new $4(n,r,o,l,h,p,o,o,C,I,y,q,x,A,M,L)};function ed(n,r){for(var t=Y2(r.qi_1,r.pi_1),a=V(),e=t.j();e.k();){var i=e.l(),l=$1([i.ho_1,i.ko_1,i.lo_1,i.mo_1,i.no_1,i.jo_1.eh_1,i.oo_1,y0().m12(i.io_1,r.li_1)?1:0,y0().g1d(i.io_1,r.li_1)?1:0]);ln(a,l)}return a}function gr(n){var r=n.y1i_1,t;n:if(r==null){var a="No mosaic yet";throw Q0(u1(a))}else{t=r;break n}return t}function id(n,r){var t=Cy(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw v2("Collection contains no element matching the predicate.")}return a}function y4(n){var r=n.b1j_1,t;n:if(r==null){var a="No edit session";throw Q0(u1(a))}else{t=r;break n}return t}function _u(n,r){var t=ry(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var l=a;return l??jc()}function ld(n,r){var t;return r>=0?t=r:t=null,t}function hu(n,r){var t=Z4(),a=T6(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===r){e=l;break n}}e=null}var u=e;return t.c1e(new $4(o,o,o,o,o,u??aa()))}function pt(n){this.c1j_1=n}v(pt).ha=function(n,r){return this.c1j_1(n,r)},v(pt).compare=function(n,r){return this.ha(n,r)},v(pt).h2=function(){return this.c1j_1},v(pt).equals=function(n){var r;if(n!=null&&N(n,A1)){var t;n!=null&&N(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(pt).hashCode=function(){return I1(this.h2())};function pE(n){return function(r){var t=n.message;r.f1j("shortage",t??"Your sets don't have enough pieces.");var a=n.n12_1;r.g1j("fitW",a??0);var e=n.o12_1;return r.g1j("fitH",e??0),U}}function mE(n){return function(r){return r.g1j("width",n.mi_1),r.g1j("height",n.ni_1),r.h1j("pieces",ed(y1(),n)),U}}function bE(n){return function(r){var t=n.message;return r.f1j("shortage",t??""),U}}function jE(n){return'{"code":'+n.jy_1+',"title":"'+n.ky_1+'","detail":"'+n.ly_1+'","blending":'+n.oy_1+',"frame":'+n.qy_1+',"hanger":'+n.ry_1+"}"}function yE(n){return function(){return n}}function EE(n){return function(){return n}}function BE(n,r){return n.i1j(CE(r)),U}function CE(n){return function(r){return r.f1j("name",n),U}}function IE(n,r){return n.i1j(qE(r)),U}function qE(n){return function(r){return r.f1j("num",n.a14_1),r.f1j("number",n.b14_1),r.f1j("name",n.c14_1),r.g1j("year",n.d14_1),r.f1j("category",n.g14_1),r.g1j("pieces",n.f14_1),r.g1j("studs",n.i14_1),r.j1j("lowYield",n.h14_1),U}}function xE(n,r){return n.i1j(AE(r)),U}function AE(n){return function(r){return r.f1j("id",n.x1_1),r.f1j("title",n.xx_1),r.f1j("detail",n.yx_1),U}}function ME(n){return function(r){r.k1j("categories",n.z13_1,BE),r.k1j("sets",n.x13_1,IE);var t=ph();return r.k1j("styles",t,xE),U}}function PE(n){n.g1j("capacity",0),n.g1j("total",0),n.j1j("fits",!1),n.g1j("fitW",0),n.g1j("fitH",0);var r=h0();return n.k1j("colors",r,SE),U}function SE(n,r){return U}function RE(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function TE(n,r){return n.i1j(LE(r)),U}function LE(n){return function(r){return r.g1j("id",n.p1()),r.g1j("qty",n.q1()),U}}function FE(n,r,t,a,e,i,l,u,s){return function(f){f.g1j("capacity",n.l13_1),f.g1j("needed",n.k13_1),f.j1j("fits",n.j13_1);var _=r,h=_==null?null:_.zb_1;f.g1j("fitW",h??0);var c=r,d=c==null?null:c.ac_1;f.g1j("fitH",d??0),f.g1j("total",Td(t.gp_1.v1()));var w=R4.b15(a,e,i,l,u);return w==null||f.f1j("message",w),f.k1j("colors",s,TE),U}}function OE(n){return function(r){return r.j1j("ok",!0),r.f1j("text",n.gy()),r.f1j("summary",n.q1g()),U}}function NE(n){return function(r){r.j1j("ok",!1);var t=n.message;return r.f1j("error",t??"That file has no Rebrickable elements."),U}}function DE(n,r){return n.i1j(zE(r)),U}function zE(n){return function(r){return r.f1j("rb",n.k1f_1),r.f1j("bl",n.l1f_1),r.f1j("name",n.n1f_1),r.g1j("colors",n.p1f_1.length),U}}function GE(n){return function(r){return r.k1j("items",n,DE),U}}function WE(n){for(var r=Y().zk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();Y().vt(e.eh_1)||t.f(e)}var i=t;return n.k1j("items",i,UE),U}function UE(n,r){return n.i1j(XE(r)),U}function XE(n){return function(r){return r.g1j("id",n.eh_1),r.f1j("name",n.fh_1),r.f1j("blName",J0().xr(n)),r.g1j("ldraw",J0().l18(n.eh_1)),r.g1j("r",n.oh_1),r.g1j("g",n.ph_1),r.g1j("b",n.qh_1),r.f1j("tier",n.hh_1.x1_1),U}}function $E(n){return function(r){return r.f1j("name",n.l1d_1),r.h1j("cells",gu(n.o1d_1)),U}}function HE(n){return function(r){var t=n.message;return r.f1j("error",t??"The answer could not be read."),U}}function KE(n,r){return function(t){t.g1j("qty",n.f1c_1),t.f1j("part",n.d1c_1.jj_1),t.f1j("name",n.d1c_1.kj_1);var a;if(n.e1c_1===r)a="";else{var e=Y().zk_1.t1(n.e1c_1),i=e==null?null:e.fh_1;a=i??""}return t.f1j("color",a),U}}function JE(n){return function(r,t){return r.i1j(KE(t,n)),U}}function YE(n,r,t,a,e){return function(i){return i.g1j("width",n.w1b_1),i.g1j("height",n.x1b_1),i.g1j("parts",n.g1c()),i.g1j("outsideWidth",n.h1c()),i.g1j("outsideHeight",n.i1c()),i.l1j("pab",n.j1c()),i.l1j("bricklink",n.k1c()),i.f1j("xml",n.l1c()),i.f1j("xmlUSED",n.m1c(Z_())),i.f1j("xmlMIXED",n.m1c(Q_())),i.f1j("text",n.n1c(r,t,a)),i.k1j("lines",n.v1b_1,JE(e)),U}}function ZE(n){var r=Y().wk_1;n.k1j("colors",r,QE);var t=Y().xk_1;n.k1j("setColors",t,nB);var a=ce();n.k1j("styles",a,tB),n.h1j("frameColors",P1().lm_1);var e=Sm().nt_1;n.k1j("backings",e,eB);var i=T6();n.k1j("palettes",i,lB);var l=h5();n.k1j("rarities",l,sB);var u=P_().yt_1;n.k1j("sizes",u,fB);var s=r5();n.k1j("csvFormats",s,_B);var f=X9();return n.k1j("marketplaces",f,cB),U}function QE(n,r){return n.i1j(VE(r)),U}function VE(n){return function(r){return r.g1j("id",n.eh_1),r.f1j("name",n.fh_1),r.f1j("blName",J0().xr(n)),r.g1j("ldraw",J0().l18(n.eh_1)),r.g1j("r",n.oh_1),r.g1j("g",n.ph_1),r.g1j("b",n.qh_1),r.f1j("tier",n.hh_1.x1_1),U}}function nB(n,r){return n.i1j(rB(r)),U}function rB(n){return function(r){return r.g1j("id",n.eh_1),r.f1j("name",n.fh_1),r.f1j("blName",J0().xr(n)),r.g1j("ldraw",J0().l18(n.eh_1)),r.g1j("r",n.oh_1),r.g1j("g",n.ph_1),r.g1j("b",n.qh_1),r.f1j("tier",n.hh_1.x1_1),U}}function tB(n,r){return n.i1j(aB(r)),U}function aB(n){return function(r){return r.f1j("id",n.x1_1),r.f1j("title",n.fs_1),r.f1j("description",n.hs_1),U}}function eB(n,r){return n.i1j(iB(r)),U}function iB(n){return function(r){r.f1j("id",n.x1_1),r.f1j("title",n.zn_1),r.f1j("description",n.bo_1),r.h1j("plateColors",_r().c12(n));var t=n.co();return r.g1j("side",t??0),U}}function lB(n,r){return n.i1j(uB(r)),U}function uB(n){return function(r){return r.f1j("id",n.x1_1),r.f1j("title",n.lt_1),r.f1j("description",n.mt_1),U}}function sB(n,r){return n.i1j(vB(r)),U}function vB(n){return function(r){return r.f1j("id",n.x1_1),r.f1j("title",n.qt_1),r.f1j("description",n.st_1),U}}function fB(n,r){return n.i1j(oB(r)),U}function oB(n){return function(r){return r.f1j("label",n.zt_1),r.g1j("w",n.au_1),r.g1j("h",n.bu_1),r.f1j("tag",n.cu_1),U}}function _B(n,r){return n.i1j(hB(r)),U}function hB(n){return function(r){return r.f1j("id",n.x1_1),r.f1j("title",n.ar_1),r.f1j("description",n.br_1),U}}function cB(n,r){return n.i1j(dB(r)),U}function dB(n){return function(r){return r.f1j("id",n.x1_1),r.f1j("title",n.wf_1),r.f1j("badge",n.xf_1),r.f1j("howTo",n.ag_1),U}}function wB(n,r){return n.i1j(gB(r)),U}function gB(n){return function(r){return r.f1j("text",n),U}}function kB(n,r){return n.i1j(pB(r)),U}function pB(n){return function(r){return r.f1j("number",n.u12_1),r.f1j("name",n.v12_1),r.g1j("qty",n.w12_1),r.g1j("used",n.x12_1),U}}function mB(n,r){return n.i1j(bB(r)),U}function bB(n){return function(r){return r.f1j("part",n.p12_1.jj_1),r.f1j("partName",n.p12_1.lj_1),r.g1j("colorId",n.q12_1.eh_1),r.f1j("colorName",n.q12_1.fh_1),r.g1j("available",n.r12_1),r.g1j("used",n.s12_1),U}}function jB(n){return function(r){return r.g1j("used",n.z12_1),r.g1j("available",n.a13_1),r.g1j("left",n.a13_1-n.z12_1|0),r.g1j("shortage",n.b13_1),r.l1j("additionalPab",n.c13_1),r.l1j("additionalBl",n.d13_1),r.l1j("ownedValue",n.e13_1),r.k1j("notes",n.i13_1,wB),r.k1j("sets",n.h13_1,kB),r.k1j("lines",n.y12_1,mB),U}}function yB(n,r){return n.i1j(EB(r)),U}function EB(n){return function(r){return r.l1j("x",n.ku_1),r.l1j("y",n.lu_1),U}}function BB(n,r){return function(t){t.f1j("part",y0().lp(n.pg_1,r.li_1)),t.f1j("partName",y0().kp(n.pg_1,r.li_1)),t.g1j("colorId",n.qg_1.eh_1),t.f1j("colorName",n.qg_1.fh_1),t.g1j("qty",n.rg_1),t.f1j("rarity",n.sg_1.bs_1),t.j1j("legal",n.tg_1),t.j1j("structural",n.pg_1.rj_1),t.l1j("pabUnit",n.ug_1),t.l1j("blUnit",n.vg_1),t.l1j("pabTotal",n.wg_1),t.l1j("blTotal",n.xg_1),t.g1j("code",n.yg_1),t.g1j("owned",n.bh_1);var a=n.zg_1;return a==null||t.f1j("alt",a.fh_1),U}}function CB(n){return function(r,t){return r.i1j(BB(t,n)),U}}function IB(n){return function(r){var t=n.vi_1;return r.l1j("pab",t.kk_1),r.l1j("bl",t.lk_1),r.l1j("surface",t.mk_1),r.l1j("backing",t.nk_1),r.l1j("rare",t.ok_1),r.l1j("multiSave",t.pk_1),r.l1j("perStud",t.qk_1),r.g1j("pieces",t.rk_1),r.g1j("lots",t.sk_1),r.g1j("common",t.tk_1),r.g1j("uncommon",t.uk_1),r.g1j("rarePct",t.vk_1),U}}function qB(n,r){return n.i1j(xB(r)),U}function xB(n){return function(r){return r.f1j("severity",n.np_1.x1_1),r.f1j("category",n.op_1.qu_1),r.f1j("title",n.pp_1),r.f1j("detail",n.qp_1),U}}function AB(n){return function(r){var t=n.si_1;return r.j1j("legal",t.js_1),r.g1j("score",t.ks_1),r.k1j("checks",t.ls_1,qB),U}}function MB(n,r){return function(t){return t.f1j("part",y0().ss(n.pg_1,r.li_1)),t.g1j("colorId",n.qg_1.eh_1),t.f1j("colorName",n.qg_1.fh_1),t.g1j("qty",n.rg_1),t.g1j("code",n.yg_1),U}}function PB(n){return function(r,t){return r.i1j(MB(t,n)),U}}function SB(n,r){return function(t){t.g1j("n",n.zp_1),t.f1j("title",n.aq_1),t.f1j("subtitle",n.bq_1),t.f1j("tag",n.cq_1),t.j1j("structural",n.dq_1);for(var a=n.eq_1,e=j1(M1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.ho_1;e.f(u)}return t.h1j("ids",e),t.g1j("pinCount",n.fq_1.o()),t.h1j("focus",$1([n.iq_1.tu_1,n.iq_1.uu_1,n.iq_1.vu_1,n.iq_1.wu_1])),t.k1j("parts",n.gq_1,PB(r)),U}}function RB(n){return function(r,t){return r.i1j(SB(t,n)),U}}function TB(n,r){return n.i1j(LB(r)),U}function LB(n){return function(r){return r.f1j("id",n.bg_1.x1_1),r.f1j("title",n.bg_1.wf_1),r.f1j("badge",n.bg_1.xf_1),r.l1j("total",n.cg_1),r.l1j("save",n.fg_1),r.f1j("url",n.gg_1),U}}function FB(n,r){return n.i1j(OB(r)),U}function OB(n){return function(r){return r.f1j("title",n.jg_1),r.f1j("detail",n.kg_1),r.l1j("save",n.lg_1),U}}function NB(n,r){return n.i1j(DB(r)),U}function DB(n){return function(r){return r.f1j("num",n.b1i_1.a14_1),r.g1j("copies",n.c1i_1),r.f1j("label",n8.j1i(n)),U}}function zB(n,r,t){return function(a){a.g1j("width",n.mi_1),a.g1j("height",n.ni_1);var e=n.oi_1,i=h6(e);a.h1j("grid",i),a.h1j("pieces",ed(y1(),n));var l;(n.li_1.jk_1.wl()||n.li_1.jk_1.rl_1!=null||n.li_1.jk_1.sl_1!=null)&&(a.f1j("extras",n.li_1.jk_1.gy()),l=U);var u=P1().x1c(n),s;if(!u.m()){for(var f=V(),_=u.j();_.k();){var h=_.l(),c=$1([h.xo_1,h.yo_1,h.zo_1,h.ap_1,h.wo_1,h.dp_1]);ln(f,c)}a.h1j("frame",f);var d=P1().y1c(n),w=h6(d);a.h1j("frameMargins",w),a.g1j("frameParts",P1().xp(n.cj_1)?n.cj_1.o():0),s=U}var k=n.zi_1;k==null||(a.g1j("plateColor",k),a.g1j("plateSaved",n.bj_1)),a.h1j("plateChoices",_r().c12(n.li_1.yj_1));var p=n.xi_1;p==null||(a.m1j("setReport"),a.i1j(jB(p))),a.k1j("pins",n.ri_1,yB),a.k1j("bom",n.ui_1,CB(n)),a.m1j("pricing"),a.i1j(IB(n)),a.g1j("level",l4.cz(n).jy_1),a.m1j("validation"),a.i1j(AB(n)),a.k1j("steps",n.ti_1,RB(n)),a.k1j("quotes",r,TB),a.k1j("suggestions",t,FB);var m=n.li_1.jk_1.il_1?h0():n8.i1i(n8.g1i(n.oi_1));return a.k1j("setIdeas",m,NB),U}}function E4(n){return fk(Qw(n),16)}function ud(n){return""+n.ho_1+","+n.io_1.x1_1+","+n.jo_1.eh_1+","+n.ko_1+","+n.lo_1+","+n.mo_1+","+n.no_1+","+n.oo_1+","+n.po_1+","+n.qo_1+","+n.ro_1.x1_1+","+n.so_1+","+E4(n.to_1)+","+E4(n.uo_1)}function sd(n){var r=E4(n.ug_1),t=E4(n.vg_1),a=E4(n.wg_1),e=E4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+E4(n.ah_1)}function L4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?nr():e,i=i===o?sn():i,new wr(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function fn(n,r,t,a,e,i,l,u,s,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?nr():t,a=a===o?sn():a,e=e===o?aa():e,i=i===o?C7():i,l=l===o?8:l,u=u===o?!0:u,s=s===o?!0:s,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new wr(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,l,u,s,f,_,h)}function O1(){cu=this,this.y1i_1=null,this.z1i_1="FRAME_PDF",this.a1j_1=new $4,this.b1j_1=null}v(O1).n1j=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===g(r,t))){var e="Invalid image buffer";throw E1(u1(e))}var i=c3.sq(new hi(r,t,n),a.x1i());return y1().y1i_1=i,i},v(O1).o1j=function(n,r,t,a){var e;try{e=this.p1j(this.n1j(n,r,t,a))}catch(s){var i;if(s instanceof Me){var l=s,u=u4;i=u.q1j(pE(l))}else throw s;e=i}return e},v(O1).r1j=function(n,r,t,a){var e;try{var i=c3.sq(new hi(r,t,n),a.x1i()),l=u4;e=l.q1j(mE(i))}catch(_){var u;if(_ instanceof Me){var s=_,f=u4;u=f.q1j(bE(s))}else throw _;e=u}return e},v(O1).s1j=function(n){a6.y1h(n)},v(O1).t1j=function(){var n=N7();return"["+r2(n,",",o,o,o,o,jE)+"]"},v(O1).u1j=function(n){var r=t4();r.k18_1=yE(n)},v(O1).v1j=function(n){var r=jb().iz(n),t=r??wl(),a=t4();a.j18_1=EE(t)},v(O1).w1j=function(n,r,t){var a=l4.cy(n),e;if(a==null)return new Int32Array([r,t]);e=a;var i=e,l=l4.ez(i,r,t),u=l.qb(),s=l.rb();return new Int32Array([u,s])},v(O1).x1j=function(){var n=a6.u13(),r=u4;return r.q1j(ME(n))},v(O1).y1j=function(n,r,t,a,e){var i=xn().ay(n),l=i??xn().du_1;if(l.jl_1.m()){var u=u4;return u.q1j(PE)}var s=I3.p13(l),f=R4.y14(l,r,t,a,e),_=R4.a15(l,r,t,a,e),h=s.q13(l.ll_1).w1(),c=RE,d=new pt(c),w=E0(h,d),k=u4;return k.q1j(FE(f,_,s,l,r,t,a,e,w))},v(O1).z1j=function(n){return xn().ay(n)!=null},v(O1).a1k=function(n,r,t,a){return ca.zy(n,r,t,a)},v(O1).b1k=function(n,r){var t=r.x1i(),a;if(n.length===g(t.uj_1,t.vj_1)){var e;n:{for(var i=0,l=n.length;i<l;){var u=n[i];i=i+1|0;var s=Y().zk_1;if(!(N(s,o0)?s:d1()).r1(u)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw E1(u1(f))}var _=c3.uq(n,t);return y1().y1i_1=_,_},v(O1).c1k=function(n,r){return n==="FRAME_PDF"?t4().p19(b3.a19(r),gr(this)):Je.i1f(r,gr(this),id(this,n))},v(O1).d1k=function(n,r){return n==="FRAME_PDF"?j6(Je.x1e(r,gr(this),Wc()),"_instructions.pdf","_frame_instructions.pdf"):Je.x1e(r,gr(this),id(this,n))},v(O1).e1k=function(n,r,t,a,e,i){var l=P1().v1c(n,r,t,a,e,i),u=Y().zk_1.t1(t),s=u==null?null:u.fh_1,f=s??"Color "+t,_=$1([E("Color",f),E("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),E("Shows inside",""+(l.w1b_1-2|0)+" x "+(l.x1b_1-2|0)+" studs")]);return t4().o19("Frame "+l.w1b_1+" x "+l.x1b_1,l.u1b_1,l.w1b_1,l.x1b_1,o,i,o,_)},v(O1).f1k=function(n,r,t){var a=De,e=T6(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===r){i=u;break n}}i=null}var s=i,f=xm(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var d=a.z19(n,s,_,y0().nn(this.a1j_1)),w=j1(M1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.eh_1;w.f(m)}return Fa(w)},v(O1).g1k=function(n,r){var t=De,a=n>>16&255,e=n>>8&255,i=n&255,l=T6(),u;n:{for(var s=l.j();s.k();){var f=s.l();if(f.x1_1===r){u=f;break n}}u=null}return t.a1a(a,e,i,u,y0().nn(this.a1j_1)).eh_1},v(O1).h1k=function(n,r,t){var a=this,e=ce(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}i=null}var s=i,f=s??nr(),_=T6(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var w=h,k=w??aa(),p=xn().ay(t);a.a1j_1=new $4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??xn().du_1)},v(O1).i1k=function(){var n=y0().nn(this.a1j_1),r=n==null?null:n.o();return r??-1},v(O1).j1k=function(n){return new gt().k1h(n)},v(O1).k1k=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw E1(u1(i))}var l=new gt,u=0,s=n.length-1|0;if(u<=s)do{var f=u;u=u+1|0,l.l1h(n[f],r[f])}while(u<=s);var _=l.m1h(t,a),h=u4;e=h.q1j(OE(_))}catch(k){var c;if(k instanceof Mr){var d=k,w=u4;c=w.q1j(NE(d))}else throw k;e=c}return e},v(O1).l1k=function(n){K2().q1h(n);var r=K2().kr_1,t=r==null?null:r.q1g();return t??""},v(O1).m1k=function(n){var r=K2(),t;B1(n)===0?t=null:t=y3().e1g(n),r.r1h(t);var a=K2().kr_1,e=a==null?null:a.q1g();return e??""},v(O1).n1k=function(n,r){var t=K2().kr_1,a;if(t==null)return"[]";a=t;for(var e=a,i=u1(j4(T2(n)?n:d1())).toLowerCase(),l=e.n1g(),u=V(),s=l.j();s.k();){var f=s.l(),_;if(r||!f.q1f()){var h,c,d;if(B1(i)===0)d=!0;else{var w=f.n1f_1.toLowerCase();d=K0(w,i)}if(d)c=!0;else{var k=f.k1f_1.toLowerCase();c=v3(k,i)}c?h=!0:h=f.l1f_1.toLowerCase()===i,_=h}else _=!1;_&&u.f(f)}var p=nn(u,300),m=u4;return m.q1j(GE(p))},v(O1).o1k=function(n){var r=K2().kr_1,t=r==null?null:r.o1g(n),a;t==null?a=null:a=t.n1f_1+" ("+t.l1f_1+")";var e=a;return e??""},v(O1).p1k=function(){var n=u4;return n.q1j(WE)},v(O1).q1k=function(n,r,t,a){this.b1j_1=new M2(n,r,t,a)},v(O1).r1k=function(n,r,t,a,e,i){var l=xn().ay(e),u=l??xn().du_1,s=ce(),f;n:{for(var _=s.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,d=new $4(n,r,o,c??nr(),o,o,o,o,o,o,o,o,o,o,o,u),w=R4.dl(a,n,r,R4.xq(d)),k=w==null?null:w.el_1;this.b1j_1=new M2(n,r,t,a,o,R4.c15(u),k)},v(O1).s1k=function(n){var r=y4(this).u1a(n);return r??-1},v(O1).t1k=function(){var n=y4(this).v1a(),r=n==null?null:r3(n),t=r==null?null:Fa(r);return t??new Int32Array(0)},v(O1).u1k=function(){return y4(this).s1a_1},v(O1).v1k=function(){for(var n=y4(this),r=0,t=g(n.h1a_1,n.i1a_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.t1a(e)?1:0,r=r+1|0}return a},v(O1).w1k=function(){return y4(this).b1b()},v(O1).x1k=function(){return y4(this).c1b()},v(O1).y1k=function(n,r,t,a,e,i,l){return y4(this).e1b(n,r,t,a,ld(this,e),i,_u(this,l))},v(O1).z1k=function(n,r,t,a){return y4(this).f1b(n,r,t,_u(this,a))},v(O1).a1l=function(n,r){return y4(this).g1b(n,r)},v(O1).b1l=function(n,r,t,a,e,i){return y4(this).h1b(n,r,t,a,ld(this,e),_u(this,i))},v(O1).c1l=function(n){return y4(this).i1b(n)},v(O1).d1l=function(){return y4(this).j1b()},v(O1).e1l=function(n,r,t,a){return Z4().d1e(n,r,t,hu(this,a))},v(O1).f1l=function(n,r,t,a,e){return Z4().e1e(n,r,t,a,hu(this,e))},v(O1).g1l=function(n,r,t,a){return Z4().f1e(n,r,t,a)},v(O1).h1l=function(n,r,t,a,e,i){var l;try{var u=Z4(),s=hu(this,a),f;e.length!==0?f=e:f=null;var _=f,h;B1(i)===0?h=null:h=i;var c=h,d=u.g1e(n,r,t,s,_,c),w=u4;l=w.q1j($E(d))}catch(b){var k;if(b instanceof s3){var p=b,m=u4;k=m.q1j(HE(p))}else throw b;l=k}return l},v(O1).i1l=function(){return y4(this).k1b()},v(O1).j1l=function(){return y4(this).l1b()},v(O1).k1l=function(){return y4(this).w1a()},v(O1).l1l=function(){var n=y4(this);return new Int32Array([n.x1a()?1:0,n.y1a()?1:0,n.z1a()?1:0,n.a1b()])},v(O1).m1l=function(n,r,t,a,e,i,l,u){var s=new et(r,t,n),f;switch(a){case"rotateLeft":f=lt.q1b(s);break;case"rotateRight":f=lt.p1b(s);break;case"flipH":f=lt.r1b(s);break;case"flipV":f=lt.s1b(s);break;case"crop":f=lt.t1b(s,e,i,l,u);break;default:var _="Unknown tweak";throw Q0(u1(_))}var h=f,c=new Int32Array([h.m1b_1,h.n1b_1]),d=h.o1b_1;return is([c,d])},v(O1).n1l=function(n,r){var t=K3(),a=gr(this),e=r5(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw v2("Collection contains no element matching the predicate.")}var s=i,f=K_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.dj(a,s,o,d??fa())},v(O1).o1l=function(n){var r=K3(),t=gr(this),a=r5(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw v2("Collection contains no element matching the predicate.")}return r.ur(t,e)},v(O1).p1l=function(n,r){var t=na,a=gr(this),e=X9(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}throw v2("Collection contains no element matching the predicate.")}var s=i,f=K_(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===r){_=c;break n}}_=null}var d=_;return t.ej(a,s,o,d??fa())},v(O1).q1l=function(n){var r=na,t=gr(this),a=X9(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw v2("Collection contains no element matching the predicate.")}return r.fj(t,e)},v(O1).r1l=function(){return K3().cs(gr(this))},v(O1).s1l=function(n,r,t,a,e,i){var l=P1().v1c(n,r,t,a,e,i),u=u4;return u.q1j(YE(l,a,e,i,t))},v(O1).t1l=function(){var n=u4;return n.q1j(ZE)},v(O1).p1j=function(n){var r=na.hi(n,gE()),t=na.gj(n),a=u4;return a.q1j(zB(n,r,t))},v(O1).u1l=function(n){var r=L2(),t=r.s6("grid "),a=ku(n.oi_1,",");t.s6(a).t6(10);for(var e=n.qi_1.j();e.k();){var i=e.l(),l=r.s6("B "),u=ud(i);l.s6(u).t6(10)}for(var s=n.pi_1.j();s.k();){var f=s.l(),_=r.s6("P "),h=ud(f);_.s6(h).t6(10)}for(var c=n.ri_1.j();c.k();){var d=c.l();r.s6("T "+E4(d.ku_1)+","+E4(d.lu_1)+","+d.mu_1+`
`)}for(var w=n.ui_1.j();w.k();){var k=w.l(),p=r.s6("L "),m=sd(k);p.s6(m).t6(10)}var b=n.vi_1,j="price "+E4(b.kk_1)+","+E4(b.lk_1)+","+E4(b.mk_1)+","+E4(b.nk_1)+","+E4(b.ok_1)+","+E4(b.pk_1)+","+E4(b.qk_1)+","+b.rk_1+","+b.sk_1+","+b.tk_1+","+b.uk_1+","+b.vk_1;r.s6(j).t6(10);var B=n.si_1,y="valid "+B.js_1+","+B.ks_1+","+B.ms_1+","+B.ns_1+","+B.os_1+","+B.ps_1+","+B.qs_1+","+B.rs_1;r.s6(y).t6(10);for(var C=B.ls_1.j();C.k();){var I=C.l(),q="C "+I.mp_1+"|"+I.np_1.toString()+"|"+I.pp_1+"|"+I.qp_1+"|"+I.rp_1+"|"+I.sp_1+"|"+I.tp_1+"|"+I.vp_1;r.s6(q).t6(10)}for(var x=n.ti_1.j();x.k();){for(var A=x.l(),M=A.eq_1,P=j1(M1(M,10)),L=M.j();L.k();){var O=L.l(),R=O.ho_1;P.f(R)}var F="S "+A.zp_1+"|"+A.aq_1+"|"+A.bq_1+"|"+A.cq_1+"|"+A.dq_1+"|"+u1(P)+"|"+A.fq_1.o()+"|"+A.hq_1.o()+"|"+A.iq_1.toString();r.s6(F).t6(10);for(var D=A.gq_1.j();D.k();){var G=D.l(),z=r.s6("SP "),$=sd(G);z.s6($).t6(10)}}for(var X=n.wi_1.w1().j();X.k();){var W=X.l(),K=W.p1(),H=W.q1(),Q="N "+K+"="+H;r.s6(Q).t6(10)}var J=n.yi_1,Z;if(J==null)Z=null;else{for(var r1=0,n1=0,t1=J.length;n1<t1;){var T=J[n1];n1=n1+1|0,T&&(r1=r1+1|0)}Z=r1}var a1="PL "+n.zi_1+" "+n.bj_1+" "+Z;return r.s6(a1).t6(10),r.toString()},v(O1).v1l=function(){return $1([E("sharpen",L4("h=60")),E("clarity",L4("c=50")),E("both",L4("h=100;c=100",o,o,!1)),E("border",L4("e=B,2,3,4,1,11,F")),E("reduce-crop",L4("e=R,3,3,3,3,1,C")),E("reduce-multi",L4("e=R,1,2,3,4,1,F",o,o,o,N6())),E("sets",L4("o=1;s=31203-1:1")),E("sets-nodither",L4("o=1;s=40179-1:2",32,32,!1)),E("sets-border",L4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),E("plate-match",L4("",o,o,o,o,Cn())),E("plate-manual",L4("b=85",o,o,o,o,Cn())),E("plate-off",L4("w=0",o,o,o,o,Cn())),E("plate-reduce-multi",L4("e=R,2,2,2,2,1,F;b=86",o,o,o,N6(),Cn())),E("plate-sets",L4("o=1;s=31203-1:1",o,o,o,o,Cn())),E("baseplate-match",L4("",o,o,o,o,A5()))])},v(O1).w1l=function(){var n=V();n.f(E("default",fn()));for(var r=ce().j();r.k();)for(var t=r.l(),a=o_().j();a.k();){var e=a.l();n.f(E("style-"+t.x1_1+"-"+e.x1_1,fn(48,32,t,e)))}for(var i=T6().j();i.k();){var l=i.l();n.f(E("palette-"+l.x1_1,fn(o,o,o,o,l,I7())))}for(var u=h5().j();u.k();){var s=u.l();n.f(E("rarity-"+s.x1_1,fn(o,o,o,o,h7(),s)))}n.f(E("no-dither",fn(o,o,o,o,o,o,o,!1)));var f=N6(),_=h7(),h=I7();n.f(E("not-legal",fn(o,o,f,o,_,h,o,o,!1)));var c=E2(),d=h7(),w=I7();return n.f(E("wall-not-legal",fn(o,o,c,o,d,w,o,o,!1))),n.f(E("tol0",fn(o,o,o,o,o,o,0))),n.f(E("tol20",fn(o,o,o,o,o,o,20))),n.f(E("tone",fn(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.f(E("small",fn(16,16))),n.f(E("portrait",fn(32,48))),n.f(E("max",fn(96,96,N6()))),n.y3()};var cu;function y1(){return cu==null&&new O1,cu}function GB(n){n.e1j_1||n.d1j_1.t6(44),n.e1j_1=!1}function vd(n,r){n.d1j_1.t6(34);for(var t=0,a=r.length;t<a;){var e=x1(r,t);if(t=t+1|0,e===34)n.d1j_1.s6('\\"');else if(e===92)n.d1j_1.s6("\\\\");else{var i,l;if(D2(e)<32?l=!0:l=e===8232,l?i=!0:i=e===8233,i){var u=n.d1j_1.s6("\\u"),s=D2(e);u.s6(En(k6(s,16),4,48))}else n.d1j_1.t6(e)}}n.d1j_1.t6(34)}function du(){}v(du).q1j=function(n){var r=L2();return new x3(r).i1j(n),r.toString()};var u4;function lq(){return u4}function x3(n){this.d1j_1=n,this.e1j_1=!0}v(x3).m1j=function(n){GB(this),vd(this,n),this.d1j_1.t6(58),this.e1j_1=!0},v(x3).f1j=function(n,r){this.m1j(n),vd(this,r),this.e1j_1=!1},v(x3).g1j=function(n,r){this.m1j(n),this.d1j_1.q8(r),this.e1j_1=!1},v(x3).l1j=function(n,r){this.m1j(n),this.d1j_1.s6(Vw(r)?r.toString():"0"),this.e1j_1=!1},v(x3).j1j=function(n,r){this.m1j(n),this.d1j_1.p8(r),this.e1j_1=!1},v(x3).h1j=function(n,r){this.m1j(n),this.d1j_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,z0(i)>0&&this.d1j_1.t6(44),this.d1j_1.q8(e)}this.d1j_1.t6(93),this.e1j_1=!1},v(x3).i1j=function(n){this.d1j_1.t6(123),this.e1j_1=!0,n(this),this.d1j_1.t6(125),this.e1j_1=!1},v(x3).k1j=function(n,r,t){this.m1j(n),this.d1j_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),l=a;a=l+1|0,z0(l)>0&&this.d1j_1.t6(44),this.e1j_1=!0,t(this,i)}this.d1j_1.t6(93),this.e1j_1=!1};function WB(){return y1().t1l()}function UB(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){return y1().p1j(y1().n1j(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,w)))}function XB(n,r,t,a,e,i,l,u,s,f,_,h,c){return y1().p1j(y1().b1k(n,new wr(r,t,a,e,i,l,u,s,f,_,h,c)))}function $B(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return y1().o1j(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,w,k))}function HB(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return y1().r1j(n,r,t,new wr(a,e,i,l,u,s,f,_,h,c,d,w,k))}function KB(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return y1().p1j(y1().b1k(n,new wr(r,t,a,e,i,l,u,s,f,_,h,c,d)))}function JB(n){return y1().s1j(n)}function YB(){return y1().x1j()}function ZB(n){return y1().u1j(n)}function QB(n){return y1().v1j(n)}function VB(){return y1().t1j()}function nC(n,r,t){return y1().w1j(n,r,t)}function rC(n,r,t,a,e){return y1().y1j(n,r,t,a,e)}function tC(n){return y1().z1j(n)}function aC(n,r,t,a){return y1().a1k(n,r,t,a)}function eC(n,r,t,a,e,i){return y1().r1k(n,r,t,a,e,i)}function iC(n){return y1().s1k(n)}function lC(){return y1().t1k()}function uC(){return y1().u1k()}function sC(){return y1().v1k()}function vC(n,r){return y1().c1k(n,r)}function fC(n,r){return y1().d1k(n,r)}function oC(n,r,t){return y1().f1k(n,r,t)}function _C(n,r){return y1().g1k(n,r)}function hC(n,r,t){return y1().h1k(n,r,t)}function cC(){return y1().i1k()}function dC(n){return y1().j1k(n)}function wC(n,r,t,a){return y1().k1k(n,r,t,a)}function gC(n){return y1().l1k(n)}function kC(n){return y1().m1k(n)}function pC(n,r){return y1().n1k(n,r)}function mC(n){return y1().o1k(n)}function bC(){return y1().p1k()}function jC(n,r,t,a){return y1().q1k(n,r,t,a)}function yC(){return y1().w1k()}function EC(){return y1().x1k()}function BC(n,r,t,a,e,i,l){return y1().y1k(n,r,t,a,e,i,l)}function CC(n,r,t,a){return y1().z1k(n,r,t,a)}function IC(n,r){return y1().a1l(n,r)}function qC(n,r,t,a,e,i){return y1().b1l(n,r,t,a,e,i)}function xC(){return y1().d1l()}function AC(){return y1().i1l()}function MC(n){return y1().c1l(n)}function PC(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function SC(n,r,t,a){return y1().e1l(n,r,t,a)}function RC(n,r,t,a,e){return y1().f1l(n,r,t,a,e)}function TC(n,r,t,a){return y1().g1l(n,r,t,a)}function LC(n,r,t,a,e,i){return y1().h1l(n,r,t,a,e,i)}function FC(n){var r=d3().zs(n);return r??""}function OC(n,r){var t=d3().at(n,r),a=t==null?null:tn(t);return a??-1}function NC(){return y1().j1l()}function DC(){return y1().k1l()}function zC(){return y1().l1l()}function GC(n,r,t,a,e,i,l,u){return y1().m1l(n,r,t,a,e,i,l,u)}function WC(n,r){return y1().n1l(n,r)}function UC(n){return y1().o1l(n)}function XC(n,r){return y1().p1l(n,r)}function $C(n,r,t,a,e,i){return y1().e1k(n,r,t,a,e,i)}function HC(n,r,t,a,e,i){return y1().s1l(n,r,t,a,e,i)}function KC(n){return y1().q1l(n)}function JC(){return y1().r1l()}function YC(n,r,t){for(var a=y1().w1l(),e=j1(M1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb(),f=u+`
`+y1().u1l(y1().n1j(n,r,t,s));e.f(f)}return Br(e)}function ZC(n,r,t,a){y1().s1j(a);for(var e=y1().v1l(),i=j1(M1(e,10)),l=e.j();l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=s+`
`+y1().u1l(y1().n1j(n,r,t,f));i.f(_)}return Br(i)}function QC(n){return Im().it(n)}function VC(n,r){var t=d3().ws(mu(n),r);return Br(t)}function nI(n){var r=d3().xs(mu(n));return Br(r)}function rI(n,r){return d3().ys(n,r)}function tI(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function aI(n){return kE(n)}function eI(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}v(c2).x4=od,Oa=new Mu,U=new Xi,d8=null,Pt=new Ks,e9=new St,F0=new z3,Tv=new Rv,Kt=new O8,Jt=new D8,A9=new J8,M9=new Y8,P9=new Kv,le=new L9,sf=new uf,fe=new ff,hf=new _f,na=new X3,c3=new ra,L5=new M7,z5=new S7,W5=new G5,_h=new oh,ca=new Be,l4=new p3,R4=new Y4,Z7=new Y7,bl=new ml,Fl=new Ll,De=new Ne,lt=new it,b3=new ct,t0=new j3,Vl=new Ql,Je=new fi,oi=new iu,ou=new fu,a6=new Qe,I3=new _i,n8=new Aa,t8=new r8,u4=new du;export{aC as autoSharpen,nC as buildLevelSize,VB as buildLevelsJson,QB as builderNotes,rI as canTryNextModel,WB as catalogJson,UB as convertMosaic,$B as convertMosaicExtras,eI as defaultModel,SC as designDescribeAsk,TC as designEncode,LC as designParse,RC as designRefineAsk,PC as designSystem,tI as drawingInstructions,MC as editApply,yC as editBegin,EC as editEnd,CC as editFill,zC as editFlags,DC as editGrid,lC as editLimited,BC as editLine,sC as editLockedMask,jC as editOpen,eC as editOpenExtras,qC as editRect,AC as editRedo,uC as editRefused,iC as editRemaining,IC as editReplace,NC as editRevert,xC as editUndo,XC as exportCart,KC as exportCartName,WC as exportCsv,UC as exportCsvName,vC as exportProBytes,fC as exportProName,JC as exportSummary,bC as extraColorsJson,tC as extrasValid,HC as frameKitJson,$C as frameKitPdf,OC as geminiRetryWait,FC as geminiThinking,aI as imagePrompt,QC as isImageRequest,JB as loadSets,_C as nearestColor,nI as orderImageModels,VC as orderTextModels,ZC as parityExtrasRun,YC as parityRun,cC as partColorCount,rC as poolJson,HB as previewMosaicExtras,gC as rebrickableBuiltIn,wC as rebrickableImport,kC as rebrickableInstall,dC as rebrickableWants,XB as rebuildMosaic,KB as rebuildMosaicExtras,oC as searchColors,YB as setListJson,hC as setPartContext,ZB as showBuildLevel,pC as studChoicesJson,mC as studPartName,GC as tweakImage};
