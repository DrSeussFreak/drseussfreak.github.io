typeof Math.imul>"u"&&(Math.imul=function(r,t){return(r&4294901760)*(t&65535)+(r&65535)*(t|0)|0}),typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(n){return n!=null&&n.__proto__!=null&&n.__proto__.__proto__===Int8Array.prototype.__proto__}),typeof Array.prototype.fill>"u"&&Object.defineProperty(Array.prototype,"fill",{value:function(n){if(this==null)throw new TypeError("this is null or not defined");for(var r=Object(this),t=r.length>>>0,a=arguments[1],e=a>>0,i=e<0?Math.max(t+e,0):Math.min(e,t),l=arguments[2],u=l===void 0?t:l>>0,s=u<0?Math.max(t+u,0):Math.min(u,t);i<s;)r[i]=n,i++;return r}}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.fill>"u"&&Object.defineProperty(n.prototype,"fill",{value:Array.prototype.fill})}),[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(n){typeof n.prototype.sort>"u"&&Object.defineProperty(n.prototype,"sort",{value:function(r){return r=r||function(t,a){if(t<a)return-1;if(t>a)return 1;if(t===a){if(t!==0)return 0;var e=1/t;return e===1/a?0:e<0?-1:1}return t!==t?a!==a?0:1:-1},Array.prototype.sort.call(this,r||totalOrderComparator)}})}),typeof Math.clz32>"u"&&(Math.clz32=(function(n,r){return function(t){var a=t>>>0;return a===0?32:31-(n(a)/r|0)|0}})(Math.log,Math.LN2)),typeof Math.hypot>"u"&&(Math.hypot=function(){for(var n=0,r=arguments.length,t=0;t<r;t++){if(arguments[t]===1/0||arguments[t]===-1/0)return 1/0;n+=arguments[t]*arguments[t]}return Math.sqrt(n)}),typeof String.prototype.endsWith>"u"&&Object.defineProperty(String.prototype,"endsWith",{value:function(n,r){var t=this.toString();(r===void 0||r>t.length)&&(r=t.length),r-=n.length;var a=t.indexOf(n,r);return a!==-1&&a===r}}),typeof String.prototype.startsWith>"u"&&Object.defineProperty(String.prototype,"startsWith",{value:function(n,r){return r=r||0,this.lastIndexOf(n,r)===r}});var g=Math.imul,ki=ArrayBuffer.isView,yu=Math.clz32,a8=Math.hypot;H2(pi,"CharSequence"),H2(La,"Comparable"),R(mi,"Number"),H2(G3,"Sequence"),R(Ci,o,o,o,[G3]),R(qi),s2(Fu),R(_4,"Char",o,o,[La]),H2(A1,"Collection"),H2(Tn,"Set",o,o,[A1]),H2(l2,"List",o,o,[A1]),H2(M3,"Entry"),H2(o0,"Map"),H2(Ln,"MutableIterable"),s2(Ou),R(U1,"Enum",o,o,[La]),s2(Nu),R(l1,"Long",o,mi,[La]),H2(D1,"FunctionAdapter"),W1(bs,"Digit"),W1(Es,"Letter"),H2(P1,"Comparator"),W1(Ji,"Unit"),R(m4,"AbstractCollection",o,o,[A1]),R(gn,"AbstractMutableCollection",o,m4,[Ln,A1]),R(d6,"IteratorImpl"),R(Ms,"ListIteratorImpl",o,d6),R(A4,"AbstractMutableList",o,gn,[Ln,A1,l2]),H2(l3,"RandomAccess"),R(Ir,"SubList",o,A4,[l3]),R(W4,"AbstractMap",o,o,[o0]),R(qr,"AbstractMutableMap",o,W4,[o0]),R(On,"AbstractMutableSet",o,gn,[Ln,Tn,A1]),s2(Ts),R(h2,"ArrayList",V,A4,[Ln,A1,l2,l3]),R(g4,"HashMap",E0,qr,[o0]),R(L3,"HashMapKeys",o,On,[Ln,Tn,A1]),R(kn,"HashMapValues",o,gn,[Ln,A1]),R(pn,"HashMapEntrySetBase",o,On,[Ln,Tn,A1]),R(r9,"HashMapEntrySet",o,pn),R($a),R(F3,"HashMapKeysDefault",o,On),R(Ja),R(O3,"HashMapValuesDefault",o,gn),R(i3,"HashSet",xr,On,[Ln,Tn,A1]),s2(tv),R(Nn,"Itr"),R(e9,"KeysItr",o,Nn),R(i9,"ValuesItr",o,Nn),R(Ya,"EntriesItr",o,Nn),R(w6,"EntryRef",o,o,[M3]);function jd(n){var r;n:{var t;if(z(n,A1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l(),i=e,l;if(i!=null&&z(i,M3)?l=this.v6(i):l=!1,!l){r=!1;break n}}r=!0}return r}H2(av,"InternalMap"),R(c2,"InternalHashMap",t9,o,[av]),R(Ar,"LinkedHashMap",I0,g4,[o0]),W1(ev,"EmptyHolder"),R(Dn,"LinkedHashSet",Mr,i3,[Ln,Tn,A1]),H2(Zt,"Continuation"),R(m8,"InterceptedCoroutine",o,o,[Zt]),R(D3,"CoroutineImpl",o,m8,[Zt]),W1(St,"CompletedContinuation",o,o,[Zt]),R(v9,o,o,D3),R(s3,"Exception",ov,Error),R(k4,"RuntimeException",sv,s3),R(Rt,"UnsupportedOperationException",u3,k4),R(Pr,"IllegalArgumentException",lv,k4),R(Tt,"NoSuchElementException",e2,k4),R(Lt,"IndexOutOfBoundsException",hv,k4),R(g6,"IllegalStateException",cv,k4),R(Ft,"ConcurrentModificationException",f9,k4),R(Ot,"ArithmeticException",gv,k4),R(Nt,"NumberFormatException",kv,Pr),R(Dt,"Error",mv,Error),R(y8,"NoWhenBranchMatchedException",_9,k4),R(E8,"NullPointerException",h9,k4),R(B8,"ClassCastException",c9,k4),R(Rr,"KClassImpl"),R(I8,"PrimitiveKClassImpl",o,Rr),W1(bv,"NothingKClassImpl",o,Rr),H2(Za,"KProperty1"),R(Qa,"CharacterCodingException",Ev,s3),R(r4,"StringBuilder",L2,o,[pi]),s2(M8),R(jn,"Regex"),R(k9,"RegexOption",o,U1),R(p6,"MatchGroup"),H2(J9,"MatchNamedGroupCollection",o,o,[A1]),R(Gt,o,o,m4,[J9]),R(M4,"AbstractList",o,m4,[l2]),R(S8,o,o,M4),R(m6),R(j6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(y6,"AbstractIterator"),R(Ut,"SubList",o,M4,[l3]),R(Xt,"IteratorImpl"),R(Nv,"ListIteratorImpl",o,Xt),s2(z3),R(L8),R(F8),s2(Gv),R(E6,"AbstractSet",o,m4,[Tn]),R(Ht,o,o,E6),R(Kt,o,o,m4),s2(O8),s2(Xv),R(A2,"ArrayDeque",j9,A4),W1(D8,"EmptyIterator"),W1(P4,"EmptyList",o,o,[l2,l3]),R(Dr,"IndexedValue"),R(I9,"IndexingIterable"),R(z8,"IndexingIterator"),H2(Kv,"MapWithDefault",o,o,[o0]),W1(U4,"EmptyMap",o,o,[o0]),R(G8,"IntIterator"),R(W8,"SequenceScope",o,o,o,[1]),R(W3,"SequenceBuilderIterator",W3,W8,[Zt],[1]),R(U8),R(X8,"TransformingSequence",o,o,[G3]),R(H8),R(K8,"FilteringSequence",o,o,[G3]),H2(x9,"DropTakeSequence",o,o,[G3]),R($8),R(Yt,"DropSequence",o,o,[G3,x9]),W1(yn,"EmptySet",o,o,[Tn]),R(S9,o,o,y6),R(X4,"RingBuffer",o,M4,[l3]),Gw(B6,D3,o,[1]),W1(J8,"ReverseOrderComparator",o,o,[P1]),W1(Y8,"NaturalOrderComparator",o,o,[P1]),R(C6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(tf,"Key");function wI(n){}H2(jp,"ContinuationInterceptor"),W1(le,"EmptyCoroutineContext"),R(Z8,"CoroutineSingletons",o,U1),R(zr,"EnumEntriesList",o,M4,[l2,l3]),s2(uf),R(f3,"IntProgression"),R(un,"IntRange",o,f3),R(Q8,"IntProgressionIterator",o,G8),s2(z9),W1(df,"State"),R(e7,"LinesIterator"),R(i7),R(l7,"DelimitedRangesSequence",o,o,[G3]),R($9,o,o,o,[G3]),R(fe,"UnsafeLazyImpl"),W1(kf,"UNINITIALIZED_VALUE"),s2(mf),R(U3,"Failure"),R(u7,"NotImplementedError",u7,Dt),R(Gr,"Pair"),R(E2,"Triple"),R(Qt,"BrickMarketplace",o,U1),R(h3,"MarketplaceQuote"),R(x6,"CostSuggestionActionType",o,U1),R(Xn,"CostSavingSuggestion"),R(A6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(X3,"MarketplaceCartBuilder"),R(M6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(P6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(Wr,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(H3,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(S6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(_e),W1(ra,"MosaicConverterEngine"),R(v7,"MarketplaceCsvFormat",o,U1),W1(Hn,"MosaicExporter"),R(J3,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(Y3,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(R6,"GeminiModelFailover",o,o,o,[2]),W1(f5,"ImageRequestParser"),R(o7,"AvailabilityTier",o,U1),R(T1,"BrickColor"),R(w3,"PalettePreset",o,U1),R(Y1,"BrickPartType",o,U1),R(we,"BuildStyle",o,U1),s2(k_),R(L6,"BackingSystem",o,U1),R(_7,"RarityPreference",o,U1),W1(Cn,"BrickCatalog"),s2(N_),R(i4,"SizePreset"),R(H4,"MosaicConfig",H4),R(K4,"PlacedPiece"),R(Jn,"TechnicPinConnection"),R(q7,"ValidationSeverity",o,U1),R(D6,"ValidationCategory",o,U1),R(R4,"ValidationIssue"),R(ua,"ValidationReport"),R(qn,"PartBomLine"),R(rr,"StepFocusRegion"),R(sa,"PlacedBefore",o,E6),R(xn,"BuildStep"),R(va,"PricingSummary"),R(tr,"MosaicResult"),R(x7,"PartCondition",o,U1),R(uh,"Used"),R(sh,"Pair"),R(z6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(M7,"AlikeColors"),R($2,"ByteSink",$2),W1(Be,"Checksums"),R(oa,"Bits"),W1(P7,"Deflate"),W1(S7,"ZipArchive"),W1(K5,"PngEncoder"),R(Y5,"EdgeMode",o,U1),R(Q5,"ImageFit",o,U1),R(vn,"StudRect"),s2(ph),R($4,"EdgeBuffer",$4),R(_a,"SetStudStyle",o,U1),s2(al),R(U6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(J4,"BuildExtras",J4),W1(Ce,"ImageSharpen"),R(k3,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(Xr,"sam$kotlin_Comparator$0",o,o,[P1,D1]),s2(p3),R(wa,"BuildLevel",o,U1),s2(hl),R(qe,"BuilderNoteChoice",o,U1),R(wl,"Swap"),R(gl,"SwapRow"),R(kl,"KeepRow"),R(D7,"Sizes"),R(xe,"Family"),R(ga,"Option"),R(G7,"Item"),R(ka,"Ground"),R($h,"FNode"),R(U7,"WallNode"),R(K6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R($6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(Hr,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(Me),W1(J6,"BuilderNotes"),R(Pe,"SetShortageException",o,s3),R(bl,"SetPoolLine"),R(ac,"SetContribution"),R(ec,"SetBuildReport"),R(ic,"SetFit"),R(yl,"StudPlan"),R(Y6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(ir,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(Z6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(Y4,"ExtrasEngine"),W1(Y7,"ConstrainedSolver"),W1(Bl,"FramePartShapes"),R(Q7,"Part3D"),R(uc,"Label"),R(sc,"Picture"),R(vc,"Mesh"),R(Q6,"DoubleList",Q6),R($r,"IntList",$r),W1(ma,"FrameRender3D"),W1(V7,"FrameScene"),R(Pn,"PdfPageWriter"),W1(ri,"PdfFont"),R(ti,"PageBuilder"),R(ba,"PartPictures",ba),R(wc,"FrameLine"),R(jc,"StepGroup"),R(V6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(nt,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(rt,"InstructionPdf"),W1(zl,"MosaicRasterSize"),W1(Oe,"BrickColorIds"),W1(Ne,"BrickColorQuery"),R(ze,"MirrorMode",o,U1),R(M2,"MosaicEditSession"),R(et,"PixelImage"),W1(it,"ImageTweaks"),R(O0,"FramePiece"),R(Ba,"KitLine"),R(m3,"Kit"),R(Ge),W1(B2,"MosaicFrame"),R(We,"IndexedImage"),R(ut,"Painter"),R(st,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(vt,"MosaicRaster"),R(Jl,"PixelDesign"),R(Ca,"PixelDesignException",o,g6),R(Vl,"MiniJson"),R(ot,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(Ue),R(Xe),W1(_r,"PixelDesignAi"),R(Ia,"Grid"),R(He,"Resolved"),R(n6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(_t,"PlateBacking"),R(ht,"ProExportKind",o,U1),W1(ct,"ExportText"),R(dt,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(b3,"LDrawModel"),W1(au,"StudioPackage"),W1(fi,"ProExports"),R(Ye,"RbColor"),s2(Qc),R(Ze,"RbPart"),s2(lu),R(cr,"RebrickableCatalog"),R(rd,"ColorRow"),R(td,"PartRow"),s2(su),R(wt,"sam$kotlin_Comparator$0",o,o,[P1,D1]),R(gt,"RebrickableImporter",gt),W1(fu,"Csv"),R(dr,"StudPart"),W1(E3,"Rebrickable"),W1(Q4,"StudParts"),R(_i,"Row"),R(ed,"Table"),W1(hu,"SectionSorting"),R(wu,"MiniJson"),R(ld,"SetPartInfo"),R(ud,"SetColorInfo"),R(sd,"MosaicSetInfo"),s2(gu),R(vd,"SetCatalog"),W1(Qe,"SetLibrary"),R(C3,"PoolKey"),R(kt,"sam$kotlin_Comparator$0",o,o,[P1,D1]),s2(hi),R(Ve,"PiecePool"),R(fd,"SetSuggestion"),R(e6,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(Ma,"SetSuggester"),W1(ci,"SpareParts"),R(wr,"PickABrickRegion",o,U1),R(wi,"Bitmap"),W1(r8,"Color"),R(gr,"WebConfig"),R(pt,"sam$kotlin_Comparator$0",o,o,[P1,D1]),W1(O1,"WebBridge"),s2(bu),R(x3,"Json");function pi(){}function La(){}function mi(){}function bd(n,r){if(r==null){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,n[e]==null)return e}while(t<=a)}else{var i=0,l=n.length-1|0;if(i<=l)do{var u=i;if(i=i+1|0,s1(r,n[u]))return u}while(i<=l)}return-1}function e8(n){return n.length-1|0}function yd(n){return new un(0,Ed(n))}function Ed(n){return n.length-1|0}function Bd(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Cd(n,L2(),r,t,a,e,i,l).toString()}function Cd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)vf(r,h,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function Id(n){return new un(0,xd(n))}function ji(n){return Ad(n,V())}function Eu(n){for(var r=0,t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r=r+e|0}return r}function Bu(n){switch(n.length){case 0:return h0();case 1:return n4(n[0]);default:return Md(n)}}function Cu(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Pd(n,L2(),r,t,a,e,i,l).toString()}function Iu(n){switch(n.length){case 0:return Wn();case 1:return Ka(n[0]);default:return Sd(n,l9(n.length))}}function qu(n){var r;switch(n.length){case 0:r=h0();break;case 1:r=n4(n[0]);break;default:var t=n.slice();r=h6(t);break}return r}function qd(n){switch(n.length){case 0:return Wn();case 1:return Ka(n[0]);default:return xu(n,l9(n.length))}}function xd(n){return n.length-1|0}function Ad(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,e!=null&&r.f(e)}return r}function Md(n){for(var r=m1(n.length),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function Pd(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=0,_=n.length;n:for(;f<_;){var h=n[f];if(f=f+1|0,s=s+1|0,s>1&&r.e(t),i<0||s<=i)u!=null?r.e(u(h)):r.e(h.toString());else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function Sd(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function xu(n,r){for(var t=0,a=n.length;t<a;){var e=n[t];t=t+1|0,r.f(e)}return r}function Rd(n,r){return Td(n,r)>=0}function Au(n){var r;switch(n.length){case 0:throw v2("Array is empty.");case 1:r=n[0];break;default:throw y1("Array has more than one element.")}return r}function Td(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;if(t=t+1|0,r===n[e])return e}while(t<=a);return-1}function Mu(n,r){return 0<=r&&r<=(n.length-1|0)?n[r]:null}function r2(n,r,t,a,e,i,l){return r=r===o?", ":r,t=t===o?"":t,a=a===o?"":a,e=e===o?-1:e,i=i===o?"...":i,l=l===o?null:l,Ld(n,L2(),r,t,a,e,i,l).toString()}function Ld(n,r,t,a,e,i,l,u){t=t===o?", ":t,a=a===o?"":a,e=e===o?"":e,i=i===o?-1:i,l=l===o?"...":l,u=u===o?null:u,r.e(a);var s=0,f=n.j();n:for(;f.k();){var _=f.l();if(s=s+1|0,s>1&&r.e(t),i<0||s<=i)vf(r,_,u);else break n}return i>=0&&s>i&&r.e(l),r.e(e),r}function Y2(n){if(n.m())throw v2("List is empty.");return n.n(0)}function Rn(n){if(z(n,A1)){var r;switch(n.o()){case 0:r=Wn();break;case 1:var t;z(n,l2)?t=n.n(0):t=n.j().l(),r=Ka(t);break;default:r=i8(n,l9(n.o()));break}return r}return op(i8(n,Mr()))}function nn(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw y1(u1(t))}if(r===0)return h0();if(z(n,A1)){if(r>=n.o())return t3(n);if(r===1)return n4(Bi(n))}var a=0,e=m1(r),i=n.j();n:for(;i.k();){var l=i.l();if(e.f(l),a=a+1|0,a===r)break n}return B9(e)}function y0(n,r){if(z(n,A1)){if(n.o()<=1)return t3(n);var t=Cr(n),a=xt(t)?t:d1();return ng(a,r),h6(a)}var e=l8(n);return qs(e,r),e}function Pu(n,r){return Xd(n,r,r,!0)}function u6(n){return t3(Hd(n))}function Z2(n,r){if(z(r,A1)){var t=m1(n.o()+r.o()|0);return t.p(n),t.p(r),t}else{var a=c8(n);return ln(a,r),a}}function bi(n){if(n.m())throw v2("List is empty.");return n.n(Nr(n))}function Fa(n){return n.m()?null:n.n(0)}function Su(n){return new Ci(n)}function r3(n){if(z(n,A1)){if(n.o()<=1)return t3(n);var r=Cr(n),t=xt(r)?r:d1();return rg(t),h6(t)}var a=l8(n);return fg(a),a}function Fd(n,r){var t=n.j();if(!t.k())throw e2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function Od(n,r){var t=n.j();if(!t.k())throw e2();for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)>0&&(a=e)}return a}function yi(n,r){var t=n.j();if(!t.k())return null;for(var a=t.l();t.k();){var e=t.l();r.compare(a,e)<0&&(a=e)}return a}function Ru(n){var r;if(z(n,A1)?r=n.o()<=1:r=!1,r)return t3(n);var t=l8(n);return tg(t),t}function Nd(n){return new I9(Yd(n))}function Dd(n){return y0(n,kp())}function Ei(n){return c8(n)}function Oa(n){for(var r=new Int32Array(n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0,r[i]=e}return r}function zd(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw y1(u1(t))}if(r===0)return t3(n);var a;if(z(n,A1)){var e=n.o()-r|0;if(e<=0)return h0();if(e===1)return n4(Kd(n));if(a=m1(e),z(n,l2)){if(z(n,l3)){var i=r,l=n.o();if(i<l)do{var u=i;i=i+1|0,a.f(n.n(u))}while(i<l)}else for(var s=n.q(r);s.k();){var f=s.l();a.f(f)}return a}}else a=V();for(var _=0,h=n.j();h.k();){var c=h.l();_>=r?a.f(c):_=_+1|0}return B9(a)}function Bi(n){if(z(n,l2))return Y2(n);var r=n.j();if(!r.k())throw v2("Collection is empty.");return r.l()}function Gd(n){if(z(n,l2))return n.m()?null:n.n(0);var r=n.j();return r.k()?r.l():null}function q2(n,r){return 0<=r&&r<n.o()?n.n(r):null}function Wd(n,r){var t=sp(r);if(t.m())return t3(n);for(var a=V(),e=n.j();e.k();){var i=e.l();t.r(i)||a.f(i)}return a}function t3(n){if(z(n,A1)){var r;switch(n.o()){case 0:r=h0();break;case 1:var t;z(n,l2)?t=n.n(0):t=n.j().l(),r=n4(t);break;default:r=Ei(n);break}return r}return B9(l8(n))}function Ud(n){for(var r=0,t=n.j();t.k();){var a=t.l();r=r+a|0}return r}function i8(n,r){for(var t=n.j();t.k();){var a=t.l();r.f(a)}return r}function l8(n){return z(n,A1)?Ei(n):i8(n,V())}function Xd(n,r,t,a){t=t===o?1:t,a=a===o?!1:a,hp(r,t);var e;if(z(n,l3)?e=z(n,l2):e=!1,e){var i=n.o(),l=(i/t|0)+((i%t|0)===0?0:1)|0,u=m1(l),s=0;n:for(;0<=s&&s<i;){var f=j2(r,i-s|0);if(f<r&&!a)break n;var _=m1(f),h=0;if(h<f)do{var c=h;h=h+1|0;var d=n.n(c+s|0);_.f(d)}while(h<f);u.f(_),s=s+t|0}return u}for(var w=V(),k=cp(n.j(),r,t,a,!1);k.k();){var p=k.l();w.f(p)}return w}function Hd(n){var r;return z(n,A1)?r=Wg(n):r=i8(n,Mr()),r}function Kd(n){if(z(n,l2))return bi(n);var r=n.j();if(!r.k())throw v2("Collection is empty.");for(var t=r.l();r.k();)t=r.l();return t}function $d(n){if(z(n,l2))return Jd(n);var r=n.j();if(!r.k())throw v2("Collection is empty.");var t=r.l();if(r.k())throw y1("Collection has more than one element.");return t}function Jd(n){var r;switch(n.o()){case 0:throw v2("List is empty.");case 1:r=n.n(0);break;default:throw y1("List has more than one element.")}return r}function Ci(n){this.s_1=n}v(Ci).j=function(){return this.s_1.j()};function Yd(n){return function(){return n.j()}}function q4(n,r){return r<=-2147483648?sf().t_1:T3(n,r-1|0)}function Ii(n,r){return ue.u(n,r,-1)}function j2(n,r){return n>r?r:n}function j0(n,r){return n<r?r:n}function s6(n,r){return n<r?r:n}function v6(n,r,t){if(r>t)throw y1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function F1(n,r,t){if(r>t)throw y1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function yt(n,r,t){if(r>t)throw y1("Cannot coerce value to an empty range: maximum "+t+" is less than minimum "+r+".");return n<r?r:n>t?t:n}function a3(n,r){return Ip(r>0,r),ue.u(n.v_1,n.w_1,n.x_1>0?r:-r|0)}function Tu(n,r){return new X8(n,r)}function Zd(n,r){return new K8(n,!0,r)}function Qd(n,r){if(!(r>=0)){var t="Requested element count "+r+" is less than zero.";throw y1(u1(t))}var a;return r===0?a=n:z(n,x9)?a=n.y(r):a=new Yt(n,r),a}function Vd(n){var r=n.j();if(!r.k())return h0();var t=r.l();if(!r.k())return n4(t);var a=V();for(a.f(t);r.k();)a.f(r.l());return a}function nw(n,r){return rw(new X8(n,r))}function Lu(n){return new qi(n)}function rw(n){var r=tw(n,aw);return z(r,G3)?r:d1()}function tw(n,r){return new K8(n,!1,r)}function qi(n){this.z_1=n}v(qi).j=function(){return this.z_1.j()};function aw(n){return n==null}function rn(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw y1(u1(t))}return p4(n,0,j2(r,n.length))}function ew(n,r){if(!(r>=0)){var t="Requested character count "+r+" is less than zero.";throw y1(u1(t))}return rn(n,j0(n.length-r|0,0))}function iw(n){return B1(n)===1?X2(n,0):null}function gI(n){return n}function kI(n){return n}function lw(n){var r=n&65535;return r}function R2(n,r){return n-r|0}function uw(n,r){return R2(n.a1_1,r instanceof _4?r.a1_1:d1())}function xi(n,r){return zi(n+r|0)}function Er(n,r){return n-r|0}function D2(n){return n}function U2(n){return String.fromCharCode(n)}function sw(n,r){return r instanceof _4?n===r.a1_1:!1}function vw(n){return n}function Fu(){Ai=this,this.b1_1=0,this.c1_1=65535,this.d1_1=55296,this.e1_1=56319,this.f1_1=56320,this.g1_1=57343,this.h1_1=55296,this.i1_1=57343,this.j1_1=2,this.k1_1=16}var Ai;function fw(){return Ai==null&&new Fu,Ai}function _4(n){fw(),this.a1_1=n}v(_4).l1=function(n){return R2(this.a1_1,n)},v(_4).d=function(n){return uw(this,n)},v(_4).toString=function(){return U2(this.a1_1)},v(_4).equals=function(n){return sw(this.a1_1,n)},v(_4).hashCode=function(){return vw(this.a1_1)};function A1(){}function Tn(){}function l2(){}function M3(){}function o0(){}function Ln(){}function Ou(){}var Na;function pI(){return Na}function U1(n,r){this.x1_1=n,this.y1_1=r}v(U1).z1=function(n){return u2(this.y1_1,n.y1_1)},v(U1).d=function(n){return this.z1(n instanceof U1?n:d1())},v(U1).equals=function(n){return this===n},v(U1).hashCode=function(){return Mw(this)},v(U1).toString=function(){return this.x1_1};function Q2(n){var r=n==null?null:u1(n);return r??"null"}function Nu(){Mi=this,this.a2_1=new l1(0,-2147483648),this.b2_1=new l1(-1,2147483647),this.c2_1=8,this.d2_1=64}var Mi;function ow(){return Mi==null&&new Nu,Mi}function l1(n,r){ow(),mi.call(this),this.e2_1=n,this.f2_1=r}v(l1).g2=function(n){return S3(this,n)},v(l1).d=function(n){return this.g2(n instanceof l1?n:d1())},v(l1).toString=function(){return s8(this,10)},v(l1).equals=function(n){var r;return n instanceof l1?r=an(this,n):r=!1,r},v(l1).hashCode=function(){return kw(this)},v(l1).valueOf=function(){return G4(this)};function _w(n){var r;return n<0?r=-n:r=n,r}function D1(){}function Br(n){var r="BooleanArray",t=hw(Array(n),!1);return t.$type$=r,t}function hw(n,r){var t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0,n[e]=r}while(e!==a);return n}function h4(n){var r="CharArray",t=new Uint16Array(n);return t.$type$=r,t}function Pi(){return f6(),Du}var Du;function Si(){return f6(),zu}var zu,cw;function Da(){return f6(),Gu}var Gu;function Ri(){return f6(),Wu}var Wu;function Uu(){return f6(),Xu}var Xu;function dw(n){return f6(),Si()[0]=n,new l1(Da()[Ri()],Da()[Uu()])}function t2(n){return f6(),(n|0)===n?X1(n):(Si()[0]=n,g(Da()[Uu()],31)+Da()[Ri()]|0)}var Hu;function f6(){Hu||(Hu=!0,Du=new ArrayBuffer(8),zu=new Float64Array(Pi()),cw=new Float32Array(Pi()),Gu=new Int32Array(Pi()),Si()[0]=-1,Wu=Da()[0]!==0?1:0,Xu=1-Ri()|0)}function P3(){return x0(),Ku}var Ku;function u8(){return x0(),$u}var $u;function Ju(){return x0(),Yu}var Yu;function ww(){return x0(),Zu}var Zu;function e3(){return x0(),Qu}var Qu;function Vu(){return x0(),ns}var ns,gw;function S3(n,r){if(x0(),an(n,r))return 0;var t=wn(n),a=wn(r);return t&&!a?-1:!t&&a?1:wn(o6(n,r))?-1:1}function tn(n){return x0(),n.e2_1}function G4(n){return x0(),n.f2_1*4294967296+pw(n)}function s8(n,r){if(x0(),_6(n))return"0";if(wn(n))if(an(n,e3())){var t=C0(r),a=d4(n,t),e=tn(o6(z2(a,t),n)),i=s8(a,r);return i+e.toString(r)}else return"-"+s8(c4(n),r);for(var l=r===2?31:r<=10?9:r<=21?7:r<=35?6:5,u=Et(Math.pow(r,l)),s=n,f="";;){var _=d4(s,u),h=tn(o6(s,z2(_,u))),c=h.toString(r);if(s=_,_6(s))return c+f;for(;c.length<l;)c="0"+c;f=c+f}}function an(n,r){return x0(),n.f2_1===r.f2_1&&n.e2_1===r.e2_1}function kw(n){return x0(),n.e2_1^n.f2_1}function C0(n){return x0(),new l1(n,n<0?-1:0)}function wn(n){return x0(),n.f2_1<0}function o6(n,r){return x0(),V2(n,c4(r))}function pw(n){return x0(),n.e2_1>=0?n.e2_1:4294967296+n.e2_1}function _6(n){return x0(),n.f2_1===0&&n.e2_1===0}function z2(n,r){if(x0(),_6(n))return P3();if(_6(r))return P3();if(an(n,e3()))return rs(r)?e3():P3();if(an(r,e3()))return rs(n)?e3():P3();if(wn(n)){var t;return wn(r)?t=z2(c4(n),c4(r)):t=c4(z2(c4(n),r)),t}else if(wn(r))return c4(z2(n,c4(r)));if(ts(n,Vu())&&ts(r,Vu()))return Et(G4(n)*G4(r));var a=n.f2_1>>>16|0,e=n.f2_1&65535,i=n.e2_1>>>16|0,l=n.e2_1&65535,u=r.f2_1>>>16|0,s=r.f2_1&65535,f=r.e2_1>>>16|0,_=r.e2_1&65535,h=0,c=0,d=0,w=0;return w=w+g(l,_)|0,d=d+(w>>>16|0)|0,w=w&65535,d=d+g(i,_)|0,c=c+(d>>>16|0)|0,d=d&65535,d=d+g(l,f)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+g(e,_)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+g(i,f)|0,h=h+(c>>>16|0)|0,c=c&65535,c=c+g(l,s)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(((g(a,_)+g(e,f)|0)+g(i,s)|0)+g(l,u)|0)|0,h=h&65535,new l1(d<<16|w,h<<16|c)}function c4(n){return x0(),V2(mw(n),new l1(1,0))}function Et(n){if(x0(),c6(n))return P3();if(n<=-9223372036854776e3)return e3();if(n+1>=9223372036854776e3)return ww();if(n<0)return c4(Et(-n));var r=4294967296,t=n%r|0,a=n/r|0;return new l1(t,a)}function V2(n,r){x0();var t=n.f2_1>>>16|0,a=n.f2_1&65535,e=n.e2_1>>>16|0,i=n.e2_1&65535,l=r.f2_1>>>16|0,u=r.f2_1&65535,s=r.e2_1>>>16|0,f=r.e2_1&65535,_=0,h=0,c=0,d=0;return d=d+(i+f|0)|0,c=c+(d>>>16|0)|0,d=d&65535,c=c+(e+s|0)|0,h=h+(c>>>16|0)|0,c=c&65535,h=h+(a+u|0)|0,_=_+(h>>>16|0)|0,h=h&65535,_=_+(t+l|0)|0,_=_&65535,new l1(c<<16|d,_<<16|h)}function rs(n){return x0(),(n.e2_1&1)===1}function ts(n,r){return x0(),S3(n,r)<0}function mw(n){return x0(),new l1(~n.e2_1,~n.f2_1)}function d4(n,r){if(x0(),_6(r))throw _v("division by zero");if(_6(n))return P3();if(an(n,e3())){if(an(r,u8())||an(r,Ju()))return e3();if(an(r,e3()))return u8();var t=za(n,1),a=jw(d4(t,r),1);if(an(a,P3()))return wn(r)?u8():Ju();var e=o6(n,z2(r,a));return V2(a,d4(e,r))}else if(an(r,e3()))return P3();if(wn(n)){var i;return wn(r)?i=d4(c4(n),c4(r)):i=c4(d4(c4(n),r)),i}else if(wn(r))return c4(d4(n,c4(r)));for(var l=P3(),u=n;yw(u,r);){for(var s=G4(u)/G4(r),f=Math.max(1,Math.floor(s)),_=Math.ceil(Math.log(f)/Math.LN2),h=_<=48?1:Math.pow(2,_-48),c=Et(f),d=z2(c,r);wn(d)||bw(d,u);)f=f-h,c=Et(f),d=z2(c,r);_6(c)&&(c=u8()),l=V2(l,c),u=o6(u,d)}return l}function za(n,r){x0();var t=r&63;return t===0?n:t<32?new l1(n.e2_1>>>t|0|n.f2_1<<(32-t|0),n.f2_1>>t):new l1(n.f2_1>>(t-32|0),n.f2_1>=0?0:-1)}function jw(n,r){x0();var t=r&63;return t===0?n:t<32?new l1(n.e2_1<<t,n.f2_1<<t|(n.e2_1>>>(32-t|0)|0)):new l1(0,n.e2_1<<(t-32|0))}function bw(n,r){return x0(),S3(n,r)>0}function yw(n,r){return x0(),S3(n,r)>=0}function as(n,r){return x0(),o6(n,z2(d4(n,r),r))}function Bt(n,r){return x0(),new l1(n.e2_1&r.e2_1,n.f2_1&r.f2_1)}function Ew(n,r){return x0(),new l1(n.e2_1|r.e2_1,n.f2_1|r.f2_1)}function v8(n){x0();var r;return n instanceof l1?r=n:r=Et(n),r}function Bw(n){return x0(),qt(n)&&n.$type$==="LongArray"}function Cw(n){return x0(),n!=null?Bw(n):!1}var es;function x0(){if(!es){es=!0,Ku=C0(0),$u=C0(1),Yu=C0(-1),Zu=new l1(-1,2147483647),Qu=new l1(0,-2147483648),ns=C0(16777216);var n=Array;gw=new I8(n,"LongArray",Cw)}}function X2(n,r){var t;return Ti(n)?t=M1(n,r):t=n.b(r),t}function Ti(n){return typeof n=="string"}function M1(n,r){return n.charCodeAt(r)}function B1(n){var r;return Ti(n)?r=n.length:r=n.a(),r}function R3(n,r,t){var a;return Ti(n)?a=p4(n,r,t):a=n.c(r,t),a}function Iw(n){return Bd(n,", ","[","]",o,o,xw)}function is(n,r){var t=n,a=r;if(t===a)return!0;if(t==null||a==null||!ws(a)||t.length!=a.length)return!1;var e=0,i=t.length;if(e<i)do{var l=e;if(e=e+1|0,!s1(t[l],a[l]))return!1}while(e<i);return!0}function qw(n){var r=n;if(r==null)return 0;var t=1,a=0,e=r.length;if(a<e)do{var i=a;a=a+1|0,t=g(t,31)+q1(r[i])|0}while(a<e);return t}function xw(n){return u1(n)}function u2(n,r){var t;switch(typeof n){case"number":var a;typeof r=="number"?a=ls(n,r):r instanceof l1?a=ls(n,G4(r)):a=us(n,r),t=a;break;case"string":case"boolean":case"bigint":t=us(n,r);break;default:t=Aw(n,r);break}return t}function ls(n,r){var t;if(n<r)t=-1;else if(n>r)t=1;else if(n===r){var a;if(n!==0)a=0;else{var e=1/n,i;e===1/r?i=0:e<0?i=-1:i=1,a=i}t=a}else n!==n?t=r!==r?0:1:t=-1;return t}function us(n,r){return n<r?-1:n>r?1:0}function Aw(n,r){return n.d(r)}function Mw(n){return Li(n)}function n0(n){return n=n===o?null:n,Object.create(n)}function mI(n,r,t,a,e){return Object.defineProperty(n,r,{configurable:!0,get:t,set:a,enumerable:e})}function Li(n){if(!("kotlinHashCodeValue$"in n)){var r=ss(),t=new Object;t.value=r,t.enumerable=!1,Object.defineProperty(n,"kotlinHashCodeValue$",t)}return n.kotlinHashCodeValue$}function ss(){return Math.random()*4294967296|0}function u1(n){var r;return n==null?r="null":ws(n)?r="[...]":typeof n.toString!="function"?r=Pw(n):r=n.toString(),r}function Pw(n){return Object.prototype.toString.call(n)}function s1(n,r){if(n==null)return r==null;if(r==null)return!1;if(typeof n=="object"&&typeof n.equals=="function")return n.equals(r);if(n!==n)return r!==r;if(typeof n=="number"&&typeof r=="number"){var t;if(n===r){var a;if(n!==0)a=!0;else{var e=1/n;a=e===1/r}t=a}else t=!1;return t}if(Gi(n)&&Gi(r)){if(n===r)return!0;if(n.$id!=r.$id||n.$flags!=r.$flags||n.$arity!=r.$arity)return!1;if(n.$bound==null&&r.$bound==null||n.$bound===r.$bound)return!0;if(!qt(n.$bound)||!qt(r.$bound))return!1;var i=n.$bound,l=r.$bound;return is(i,l)}return n===r}function q1(n){if(n==null)return 0;var r=typeof n,t;switch(r){case"object":t=typeof n.hashCode=="function"?n.hashCode():Li(n);break;case"function":t=Gi(n)?Sw(n):Li(n);break;case"number":t=t2(n);break;case"boolean":t=x2(n);break;case"string":t=b2(String(n));break;case"bigint":t=Rw(n);break;case"symbol":t=Tw(n);break;default:t=(function(){throw new Error("Unexpected typeof `"+r+"`")})();break}return t}function Sw(n){var r=n.$flags;r=g(31,r)+q1(n.$id)|0;var t=g(31,r),a=n.$arity;r=t+(a??-1)|0;var e=n.$bound;if(e!=null&&qt(e)){var i=e;r=g(31,r)+qw(i)|0}return r}function x2(n){return n?1231:1237}function b2(n){var r=0,t=n.length,a=0,e=t-1|0;if(a<=e)do{var i=a;a=a+1|0;var l=n.charCodeAt(i);r=g(r,31)+l|0}while(i!==e);return r}function Rw(n){var r=BigInt(32),t=BigInt(4294967295),a=_w(n),e=0,i;n<0?i=-1:i=1;var l=i;n:for(;;){if(a==0)break n;var u=a&t,s=Number(u);e=g(31,e)+s|0,a=a>>r}return g(e,l)}function Tw(n){var r=Lw(n)?Fw():Ow(),t=r.get(n);if(t!==o)return t;var a=ss();return r.set(n,a),a}function Lw(n){return Symbol.keyFor(n)!=o}function Fw(){return Fi===o&&(Fi=new Map),Fi}function Ow(){return Oi===o&&(Oi=new WeakMap),Oi}var Fi,Oi;function jI(n){var r="Should be lowered";throw Q0(u1(r))}function bI(n){var r="Should be lowered";throw Q0(u1(r))}function _0(n,r){Error.captureStackTrace!=null?Error.captureStackTrace(n,r):n.stack=new Error().stack}function v(n){return n.prototype}function Nw(n,r){var t;if(vs(n)){var a;if(vs(r))a=n;else{var e=r==null?null:r.toString();a=e??o}t=a}else t=n??o;return t}function vs(n){return n===o}function f8(n,r,t){Ni(n,"message",Nw(r,t)),Ni(n,"cause",t),Ni(n,"name",Object.getPrototypeOf(n).constructor.name)}function Ni(n,r,t){Object.defineProperty(n,r,{configurable:!0,writable:!0,value:t})}function Fn(){throw _9()}function Dw(){throw h9()}function d1(){throw c9()}function fs(n){throw y1(n)}function a2(n){var r;return n==null?Dw():r=n,r}function yI(){return _s()}function os(n,r,t,a,e,i){var l=o;return{kind:n,simpleName:r,associatedObjectKey:a,associatedObjects:e,suspendArity:i,$kClass$:l,defaultConstructor:t}}function R(n,r,t,a,e,i,l,u){var s="class";Di(s,n,r,t,a,e,i,l,u)}function Di(n,r,t,a,e,i,l,u,s){e!=null&&(r.prototype=Object.create(e.prototype),r.prototype.constructor=r);var f=os(n,t,a,u,s,l);r.$metadata$=f;var _=r.prototype;if(i!=null)for(var h=0,c=i.length;h<c;){var d=i[h];h=h+1|0,Object.assign(_,d.prototype),_[d.Symbol]=!0}n==="interface"&&(r.Symbol=_s())}function _s(){return"#__interface_"+zw()}function zw(){return Ga===o&&(Ga=0),Ga=Ga+1|0,Ga}var Ga;function W1(n,r,t,a,e,i,l,u){var s="object";Di(s,n,r,t,a,e,i,l,u)}function H2(n,r,t,a,e,i,l,u){var s="interface";Di(s,n,r,t,a,e,i,l,u)}function Gw(n,r,t,a){R(n,"Lambda",o,r,t,a,o,o)}function EI(n,r,t,a){R(n,"Coroutine",o,r,t,a,o,o)}function BI(n,r,t,a){R(n,"FunctionReference",o,r,t,a,o,o)}function s2(n,r,t,a){W1(n,"Companion",o,r,t,a,o,o)}function hs(n){var r=0,t=0,a=n.length-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=r;r=i+n[e].length|0}while(e!==a);var l=n[0],u=new l.constructor(r);l.$type$!=null&&(u.$type$=l.$type$),r=0;var s=0,f=n.length-1|0;if(s<=f)do{var _=s;s=s+1|0;var h=n[_],c=0,d=h.length-1|0;if(c<=d)do{var w=c;c=c+1|0;var k=r;r=k+1|0,u[k]=h[w]}while(w!==d)}while(_!==f);return u}function w4(n){return n<<24>>24}function X1(n){var r;return n instanceof l1?r=tn(n):r=Ww(n),r}function Ww(n){var r;return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=n|0,r}function Uw(n){return n<<16>>16}function zi(n){var r=X1(n),t=Uw(r);return lw(t)}function T3(n,r){return new un(n,r)}function Xw(){return It(),cs}var cs;function Ct(){return It(),os("class",o,o,o,o,o)}function o8(n,r,t,a,e,i){return It(),a.get=a,a.set=e,a.callableName=n,Hw(a,Kw(r,e),t)}function Hw(n,r,t){It(),n.$metadata$=r,n.constructor=n;var a=t.Symbol;return a!=null&&(n[a]=!0),Object.assign(n,t.prototype),n}function Kw(n,r){return It(),Xw()[n][r==null?0:1]}function Wa(n,r,t,a,e,i){return It(),n.callableName=e,n.$flags=t,n.$arity=r,n.$id=a,n.$bound=i,n}var ds;function It(){if(!ds){ds=!0;var n=[Ct(),Ct()],r=[Ct(),Ct()];cs=[n,r,[Ct(),Ct()]]}}function ws(n){return qt(n)||ki(n)}function qt(n){return Array.isArray(n)}function Gi(n){return typeof n=="function"&&n.$flags!=null&&n.$arity!=null}function z(n,r){return n[r.Symbol]===!0}function xt(n){var r;return qt(n)?r=!n.$type$:r=!1,r}function $w(n){var r;return typeof n=="number"?r=!0:r=n instanceof l1,r}function Ua(n){var r=typeof n;return r==="string"||r==="boolean"||$w(n)||z(n,La)}function T2(n){return typeof n=="string"||z(n,pi)}function CI(){return Jw(),o}var o,gs;function Jw(){gs||(gs=!0,o=void 0)}function Yw(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function Xa(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw y1(u1(t))}var a=n.length,e;if(r<16||a<16)e=d9(n,new Int32Array(r));else if(r>a){var i=new Int32Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Wi(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw y1(u1(t))}return ck(n,r,null)}function Zw(n){var r="BooleanArray",t=n.slice();return t.$type$=r,t}function Ui(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw y1(u1(t))}var a=n.length,e;if(r<16||a<16)e=d9(n,new Int8Array(r));else if(r>a){var i=new Int8Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Qw(n){var r=void 0;n.sort(r)}function ks(n,r){if(!(r>=0)){var t="Invalid new array size: "+r+".";throw y1(u1(t))}var a=n.length,e;if(r<16||a<16)e=d9(n,new Float64Array(r));else if(r>a){var i=new Float64Array(r);i.set(n),e=i}else e=n.slice(0,r);return e}function Vw(n,r){return is(n,r)}function Xi(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function h6(n){return new h2(n)}function ng(n,r){n.length>1&&Fs(n,r)}function rg(n){n.length>1&&wg(n)}function At(n,r,t,a){t=t===o?0:t,a=a===o?n.length:a,F0.j2(t,a,n.length),n.fill(r,t,a)}function Hi(n,r,t){for(var a=new Int32Array(t),e=0,i=0,l=0,u=0,s=n.length;u<s;){var f=M1(n,u);u=u+1|0;var _=r[D2(f)];if(i=i|(_&31)<<l,_<32){var h=e;e=h+1|0,a[h]=i,i=0,l=0}else l=l+5|0}return a}function tg(n){var r=(n.o()/2|0)-1|0;if(r<0)return X;var t=Nr(n),a=0;if(a<=r)do{var e=a;a=a+1|0;var i=n.n(e);n.k2(e,n.n(t)),n.k2(t,i),t=t-1|0}while(e!==r)}function ps(n){return ms(n)>=0}function ms(n){var r=D2(n),t=js(ys().l2_1,r),a=r-ys().l2_1[t]|0;return a<10?a:-1}function js(n,r){for(var t=0,a=n.length-1|0,e=-1,i=0;t<=a;)if(e=(t+a|0)/2|0,i=n[e],r>i)t=e+1|0;else{if(r===i)return e;a=e-1|0}return e-(r<i?1:0)|0}function bs(){Ki=this;var n=this;n.l2_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var Ki;function ys(){return Ki==null&&new bs,Ki}function ag(n){return eg(n)!==0}function eg(n){var r=D2(n),t=js(_8().m2_1,r),a=_8().m2_1[t],e=(a+_8().n2_1[t]|0)-1|0,i=_8().o2_1[t];if(r>e)return 0;var l=i&3;if(l===0){var u=2,s=a,f=0;if(f<=1)do{var _=f;if(f=f+1|0,s=s+(i>>u&127)|0,s>r)return 3;if(u=u+7|0,s=s+(i>>u&127)|0,s>r)return 0;u=u+7|0}while(f<=1);return 3}if(i<=7)return l;var h=r-a|0,c=i<=31?h%2|0:h;return i>>g(2,c)&3}function Es(){$i=this;var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=new Int32Array(128),t=0,a=B1(n)-1|0;if(t<=a)do{var e=t;t=t+1|0;var i=M1(n,e);r[D2(i)]=e}while(t<=a);var l="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",u=Hi(l,r,222),s=new Int32Array(u.length),f=0,_=u.length-1|0;if(f<=_)do{var h=f;f=f+1|0,h===0?s[h]=u[h]:s[h]=s[h-1|0]+u[h]|0}while(f<=_);this.m2_1=s;var c="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.n2_1=Hi(c,r,222);var d="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.o2_1=Hi(d,r,222)}var $i;function _8(){return $i==null&&new Es,$i}function ig(n){var r=D2(n);return(9<=r?r<=13:!1)||(28<=r?r<=32:!1)||r===160||r>4096&&(r===5760||(8192<=r?r<=8202:!1)||r===8232||r===8233||r===8239||r===8287||r===12288)}function P1(){}function Ha(n){for(var r=I0(),t=n.p2();t.k();){var a=t.l(),e=n.q2(a),i=r.t1(e),l=(i==null&&!r.r1(e)?0:i)+1|0;r.r2(e,l)}return r}function c6(n){return n!==n}function lg(n){var r;return n===0?r=0:r=1<<(31-yu(n)|0),r}function Bs(n){return n===1/0||n===-1/0}function ug(n){return dw(n)}function sg(n){return!Bs(n)&&!c6(n)}function Ji(){}v(Ji).toString=function(){return"kotlin.Unit"};var X;function II(){return X}function Cr(n){var r;return n.toArray!==void 0?r=n.toArray():r=Is(n),r}function z0(n){return n<0&&$k(),n}function y2(n,r,t,a,e){F0.j2(a,e,n.length);var i=e-a|0;if(F0.j2(t,t+i|0,r.length),ki(r)&&ki(n)){var l=n.subarray(a,e);r.set(l,t)}else if(n!==r||t<=a){var u=0;if(u<i)do{var s=u;u=u+1|0,r[t+s|0]=n[a+s|0]}while(u<i)}else{var f=i-1|0;if(0<=f)do{var _=f;f=f+-1|0,r[t+_|0]=n[a+_|0]}while(0<=f)}}function Cs(n,r){return r}function Is(n){return Jk(n)}function vg(n,r){return Array(r)}function n4(n){var r=[n];return new h2(r)}function qs(n,r){As(n,r)}function xs(n){return ep([n])}function x4(n){return n<0&&Qk(),n}function Ka(n){return _p([n])}function qI(n){return n}function fg(n){As(n,rf())}function As(n,r){if(n.o()<=1)return X;var t=Cr(n);Fs(t,r);var a=0,e=t.length;if(a<e)do{var i=a;a=a+1|0,n.k2(i,t[i])}while(a<e)}function gn(){m4.call(this)}v(gn).p=function(n){this.s2();for(var r=!1,t=n.j();t.k();){var a=t.l();this.f(a)&&(r=!0)}return r},v(gn).toJSON=function(){return this.toArray()},v(gn).s2=function(){};function d6(n){this.v2_1=n,this.t2_1=0,this.u2_1=-1}v(d6).k=function(){return this.t2_1<this.v2_1.o()},v(d6).l=function(){if(!this.k())throw e2();var n=this,r=this.t2_1;return this.t2_1=r+1|0,n.u2_1=r,this.v2_1.n(this.u2_1)},v(d6).w2=function(){if(this.u2_1===-1){var n="Call next() or previous() before removing element from the iterator.";throw Q0(u1(n))}this.v2_1.y2(this.u2_1),this.t2_1=this.u2_1,this.u2_1=-1};function Ms(n,r){this.c3_1=n,d6.call(this,n),F0.d3(r,this.c3_1.o()),this.t2_1=r}function Ir(n,r,t){A4.call(this),this.f3_1=n,this.g3_1=r,this.h3_1=0,F0.j2(this.g3_1,t,this.f3_1.o()),this.h3_1=t-this.g3_1|0}v(Ir).i3=function(n,r){F0.d3(n,this.h3_1),this.f3_1.i3(this.g3_1+n|0,r),this.h3_1=this.h3_1+1|0},v(Ir).n=function(n){return F0.j3(n,this.h3_1),this.f3_1.n(this.g3_1+n|0)},v(Ir).y2=function(n){F0.j3(n,this.h3_1);var r=this.f3_1.y2(this.g3_1+n|0);return this.h3_1=this.h3_1-1|0,r},v(Ir).k2=function(n,r){return F0.j3(n,this.h3_1),this.f3_1.k2(this.g3_1+n|0,r)},v(Ir).o=function(){return this.h3_1},v(Ir).s2=function(){return this.f3_1.s2()};function A4(){gn.call(this),this.x2_1=0}v(A4).f=function(n){return this.s2(),this.i3(this.o(),n),!0},v(A4).j=function(){return new d6(this)},v(A4).r=function(n){return this.n1(n)>=0},v(A4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(A4).q=function(n){return new Ms(this,n)},v(A4).o1=function(n,r){return new Ir(this,n,r)},v(A4).equals=function(n){return n===this?!0:n!=null&&z(n,l2)?F0.k3(this,n):!1},v(A4).hashCode=function(){return F0.l3(this)};function qr(){W4.call(this),this.o3_1=null,this.p3_1=null}v(qr).q3=function(){return new F3(this)},v(qr).r3=function(){return new O3(this)},v(qr).u1=function(){var n=this.o3_1,r;if(n==null){var t=this.q3();this.o3_1=t,r=t}else r=n;return r},v(qr).v1=function(){var n=this.p3_1,r;if(n==null){var t=this.r3();this.p3_1=t,r=t}else r=n;return r},v(qr).s2=function(){};function On(){gn.call(this)}v(On).equals=function(n){return n===this?!0:n!=null&&z(n,Tn)?$t.v3(this,n):!1},v(On).hashCode=function(){return $t.w3(this)};function Ps(n){if(!(n>=0)){var r="capacity must be non-negative.";throw y1(u1(r))}return Array(n)}function h8(n,r,t){n.fill(null,r,t)}function Ss(n,r){return Wi(n,r)}function Rs(n,r){n[r]=null}function Ts(){Yi=this;var n=this,r=m1(0);r.i_1=!0,n.x3_1=r}var Yi;function Ls(){return Yi==null&&new Ts,Yi}function og(n){var r=[];return h2.call(n,r),n}function V(){return og(n0(v(h2)))}function _g(n,r){var t=[];if(h2.call(r,t),!(n>=0)){var a="Negative initial capacity: "+n;throw y1(u1(a))}return r}function m1(n){return _g(n,n0(v(h2)))}function hg(n,r){var t=Cr(n);return h2.call(r,t),r}function c8(n){return hg(n,n0(v(h2)))}function cg(n,r){var t=n.o();return n.h_1.length=n.o()+r|0,t}function Zi(n,r){return F0.j3(r,n.o()),r}function dg(n,r){return F0.d3(r,n.o()),r}function h2(n){Ls(),A4.call(this),this.h_1=n,this.i_1=!1}v(h2).y3=function(){return this.s2(),this.i_1=!0,this.o()>0?this:Ls().x3_1},v(h2).o=function(){return this.h_1.length},v(h2).n=function(n){return this.h_1[Zi(this,n)]},v(h2).k2=function(n,r){this.s2(),Zi(this,n);var t=this.h_1[n];return this.h_1[n]=r,t},v(h2).f=function(n){return this.s2(),this.h_1.push(n),this.x2_1=this.x2_1+1|0,!0},v(h2).i3=function(n,r){this.s2(),this.h_1.splice(dg(this,n),0,r),this.x2_1=this.x2_1+1|0},v(h2).p=function(n){if(this.s2(),n.m())return!1;for(var r=cg(this,n.o()),t=0,a=n.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=z0(i);this.h_1[r+l|0]=e}return this.x2_1=this.x2_1+1|0,!0},v(h2).y2=function(n){this.s2(),Zi(this,n),this.x2_1=this.x2_1+1|0;var r;return n===Nr(this)?r=this.h_1.pop():r=this.h_1.splice(n,1)[0],r},v(h2).z3=function(){this.s2();var n=this;n.h_1=[],this.x2_1=this.x2_1+1|0},v(h2).n1=function(n){return bd(this.h_1,n)},v(h2).toString=function(){return Iw(this.h_1)},v(h2).a4=function(){return[].slice.call(this.h_1)},v(h2).toArray=function(){return this.a4()},v(h2).s2=function(){if(this.i_1)throw u3()};var d8;function Fs(n,r){if(Os()){var t=gg(r);n.sort(t)}else Ns(n,0,e8(n),r)}function wg(n){if(Os()){var r=kg;n.sort(r)}else Ns(n,0,e8(n),rf())}function Os(){var n=d8;if(n!=null)return n;d8=!1;var r=[],t=0;if(t<600)do{var a=t;t=t+1|0,r.push(a)}while(t<600);var e=pg;r.sort(e);var i=1,l=r.length;if(i<l)do{var u=i;i=i+1|0;var s=r[u-1|0],f=r[u];if((s&3)===(f&3)&&s>=f)return!1}while(i<l);return d8=!0,!0}function Ns(n,r,t,a){var e=n.length,i=Array(e),l=Qi(n,i,r,t,a);if(l!==n){var u=r;if(u<=t)do{var s=u;u=u+1|0,n[s]=l[s]}while(s!==t)}}function Qi(n,r,t,a,e){if(t===a)return n;var i=(t+a|0)/2|0,l=Qi(n,r,t,i,e),u=Qi(n,r,i+1|0,a,e),s=l===r?n:r,f=t,_=i+1|0,h=t;if(h<=a)do{var c=h;if(h=h+1|0,f<=i&&_<=a){var d=l[f],w=u[_];e.compare(d,w)<=0?(s[c]=d,f=f+1|0):(s[c]=w,_=_+1|0)}else f<=i?(s[c]=l[f],f=f+1|0):(s[c]=u[_],_=_+1|0)}while(c!==a);return s}function gg(n){return function(r,t){return n.compare(r,t)}}function kg(n,r){return u2(n,r)}function pg(n,r){return(n&3)-(r&3)|0}function Vi(n,r){return qr.call(r),g4.call(r),r.f4_1=n,r}function Ds(n){return Vi(t9(),n),n}function E0(){return Ds(n0(v(g4)))}function mg(n,r,t){return Vi(Ys(n,r),t),t}function zs(n,r){return mg(n,1,r),r}function jg(n){return zs(n,n0(v(g4)))}function Gs(n,r){return Vi(Cg(n),r),r}function n9(n){return Gs(n,n0(v(g4)))}v(g4).z3=function(){this.f4_1.z3()},v(g4).r1=function(n){return this.f4_1.h4(n)},v(g4).s1=function(n){return this.f4_1.s1(n)},v(g4).q3=function(){return new L3(this.f4_1)},v(g4).r3=function(){return new kn(this.f4_1)},v(g4).w1=function(){var n=this.g4_1,r;if(n==null){var t=new r9(this.f4_1);this.g4_1=t,r=t}else r=n;return r},v(g4).t1=function(n){return this.f4_1.t1(n)},v(g4).r2=function(n,r){return this.f4_1.r2(n,r)},v(g4).o=function(){return this.f4_1.o()},v(g4).i4=function(n){return this.f4_1.i4(n)};function g4(){this.g4_1=null}function L3(n){On.call(this),this.j4_1=n}v(L3).o=function(){return this.j4_1.o()},v(L3).m=function(){return this.j4_1.o()===0},v(L3).r=function(n){return this.j4_1.h4(n)},v(L3).f=function(n){throw u3()},v(L3).p=function(n){throw u3()},v(L3).j=function(){return this.j4_1.k4()},v(L3).s2=function(){return this.j4_1.l4()};function kn(n){gn.call(this),this.m4_1=n}v(kn).o=function(){return this.m4_1.o()},v(kn).m=function(){return this.m4_1.o()===0},v(kn).n4=function(n){return this.m4_1.s1(n)},v(kn).r=function(n){return this.n4(n)},v(kn).o4=function(n){throw u3()},v(kn).f=function(n){return this.o4(n)},v(kn).p4=function(n){throw u3()},v(kn).p=function(n){return this.p4(n)},v(kn).j=function(){return this.m4_1.q4()},v(kn).s2=function(){return this.m4_1.l4()};function r9(n){pn.call(this,n)}v(r9).j=function(){return this.s4_1.t4()};function pn(n){On.call(this),this.s4_1=n}v(pn).o=function(){return this.s4_1.o()},v(pn).m=function(){return this.s4_1.o()===0},v(pn).u4=function(n){return this.s4_1.w4(n)},v(pn).r=function(n){return n!=null&&z(n,M3)?this.u4(n!=null&&z(n,M3)?n:d1()):!1},v(pn).v4=function(n){throw u3()},v(pn).f=function(n){return this.v4(n!=null&&z(n,M3)?n:d1())},v(pn).p=function(n){throw u3()},v(pn).m1=function(n){return this.s4_1.x4(n)},v(pn).s2=function(){return this.s4_1.l4()};function $a(n){this.y4_1=n}v($a).k=function(){return this.y4_1.k()},v($a).l=function(){return this.y4_1.l().p1()},v($a).w2=function(){return this.y4_1.w2()};function F3(n){On.call(this),this.z4_1=n}v(F3).a5=function(n){throw j8("Add is not supported on keys")},v(F3).f=function(n){return this.a5(n)},v(F3).h4=function(n){return this.z4_1.r1(n)},v(F3).r=function(n){return this.h4(n)},v(F3).j=function(){var n=this.z4_1.w1().j();return new $a(n)},v(F3).o=function(){return this.z4_1.o()},v(F3).s2=function(){return this.z4_1.s2()};function Ja(n){this.b5_1=n}v(Ja).k=function(){return this.b5_1.k()},v(Ja).l=function(){return this.b5_1.l().q1()},v(Ja).w2=function(){return this.b5_1.w2()};function O3(n){gn.call(this),this.c5_1=n}v(O3).o4=function(n){throw j8("Add is not supported on values")},v(O3).f=function(n){return this.o4(n)},v(O3).n4=function(n){return this.c5_1.s1(n)},v(O3).r=function(n){return this.n4(n)},v(O3).j=function(){var n=this.c5_1.w1().j();return new Ja(n)},v(O3).o=function(){return this.c5_1.o()},v(O3).s2=function(){return this.c5_1.s2()};function w8(n,r){return On.call(r),i3.call(r),r.d5_1=n,r}function Ws(n){return w8(t9(),n),n}function xr(){return Ws(n0(v(i3)))}function bg(n,r){w8(Js(n.o()),r);for(var t=n.j();t.k();){var a=t.l();r.d5_1.r2(a,!0)}return r}function Us(n,r,t){return w8(Ys(n,r),t),t}function yg(n,r){return Us(n,1,r),r}function Xs(n){return yg(n,n0(v(i3)))}v(i3).f=function(n){return this.d5_1.r2(n,!0)==null},v(i3).r=function(n){return this.d5_1.h4(n)},v(i3).m=function(){return this.d5_1.o()===0},v(i3).j=function(){return this.d5_1.k4()},v(i3).o=function(){return this.d5_1.o()};function i3(){}function Hs(n,r){return lg(g(j0(r,1),3))}function Ks(n,r){return yu(r)+1|0}function $s(n){if(n.o5_1.l5_1!==n.q5_1)throw wv("The backing map has been modified after this entry was obtained.")}function Eg(n){return g8(8,n),n}function t9(){return Eg(n0(v(c2)))}function g8(n,r){return c2.call(r,Ps(n),null,new Int32Array(n),new Int32Array(Hs(Pt,n)),2,0),r}function Js(n){return g8(n,n0(v(c2)))}function Bg(n,r){return g8(n.o(),r),r.i4(n),r}function Cg(n){return Bg(n,n0(v(c2)))}function Ig(n,r,t){if(g8(n,t),!(r>0)){var a="Non-positive load factor: "+r;throw y1(u1(a))}return t}function Ys(n,r){return Ig(n,r,n0(v(c2)))}function Mt(n){return n.e5_1.length}function N3(n){return n.h5_1.length}function k8(n){n.l5_1=n.l5_1+1|0}function Zs(n,r){qg(n,r)?Vs(n,!0):xg(n,n.j5_1+r|0)}function qg(n,r){var t=Mt(n)-n.j5_1|0,a=n.j5_1-n.o()|0;return t<r&&(a+t|0)>=r&&a>=(Mt(n)/4|0)}function xg(n,r){if(r<0)throw vv("too many elements");if(r>Mt(n)){var t=F0.r5(Mt(n),r);n.e5_1=Ss(n.e5_1,t);var a=n,e=n.f5_1;a.f5_1=e==null?null:Ss(e,t),n.g5_1=Xa(n.g5_1,t);var i=Hs(Pt,t);i>N3(n)&&nv(n,i)}}function Qs(n){var r=n.f5_1;if(r!=null)return r;var t=Ps(Mt(n));return n.f5_1=t,t}function p8(n,r){return r==null?0:g(q1(r),-1640531527)>>>n.k5_1|0}function Vs(n,r){for(var t=0,a=0,e=n.f5_1;t<n.j5_1;){var i=n.g5_1[t];i>=0&&(n.e5_1[a]=n.e5_1[t],e!=null&&(e[a]=e[t]),r&&(n.g5_1[a]=i,n.h5_1[i]=a+1|0),a=a+1|0),t=t+1|0}h8(n.e5_1,a,n.j5_1),e==null||h8(e,a,n.j5_1),n.j5_1=a}function nv(n,r){k8(n),n.j5_1>n.m5_1&&Vs(n,!1),n.h5_1=new Int32Array(r),n.k5_1=Ks(Pt,r);for(var t=0;t<n.j5_1;){var a=t;if(t=a+1|0,!Ag(n,a))throw Q0("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function Ag(n,r){for(var t=p8(n,n.e5_1[r]),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return n.h5_1[t]=r+1|0,n.g5_1[r]=t,!0;if(a=a-1|0,a<0)return!1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function a9(n,r){for(var t=p8(n,r),a=n.i5_1;;){var e=n.h5_1[t];if(e===0)return-1;if(s1(n.e5_1[e-1|0],r))return e-1|0;if(a=a-1|0,a<0)return-1;var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0)}}function Mg(n,r){var t=n.j5_1;n:for(;;){if(t=t-1|0,!(t>=0))break n;if(n.g5_1[t]>=0&&s1(a2(n.f5_1)[t],r))return t}return-1}function rv(n,r){n.l4();n:for(;;)for(var t=p8(n,r),a=j2(g(n.i5_1,2),N3(n)/2|0),e=0;;){var i=n.h5_1[t];if(i===0){if(n.j5_1>=Mt(n)){Zs(n,1);continue n}var l=n.j5_1;n.j5_1=l+1|0;var u=l;return n.e5_1[u]=r,n.g5_1[u]=t,n.h5_1[t]=u+1|0,n.m5_1=n.m5_1+1|0,k8(n),e>n.i5_1&&(n.i5_1=e),u}if(s1(n.e5_1[i-1|0],r))return-i|0;if(e=e+1|0,e>a){nv(n,g(N3(n),2));continue n}var s=t;t=s-1|0,s===0&&(t=N3(n)-1|0)}}function Pg(n,r){Rs(n.e5_1,r);var t=n.f5_1;t==null||Rs(t,r),Sg(n,n.g5_1[r]),n.g5_1[r]=-1,n.m5_1=n.m5_1-1|0,k8(n)}function Sg(n,r){for(var t=r,a=r,e=0;;){var i=t;t=i-1|0,i===0&&(t=N3(n)-1|0);var l=n.h5_1[t];if(e=e+1|0,e>n.i5_1||l===0)return n.h5_1[a]=0,X;var u=p8(n,n.e5_1[l-1|0]);((u-t|0)&(N3(n)-1|0))>=e&&(n.h5_1[a]=l,n.g5_1[l-1|0]=a,a=t,e=0)}}function Rg(n,r){return n.m5_1===r.o()&&n.x4(r.w1())}function Tg(n,r){var t=rv(n,r.p1()),a=Qs(n);if(t>=0)return a[t]=r.q1(),!0;var e=a[(-t|0)-1|0];return s1(r.q1(),e)?!1:(a[(-t|0)-1|0]=r.q1(),!0)}function Lg(n,r){if(r.m())return!1;Zs(n,r.o());for(var t=r.j(),a=!1;t.k();)Tg(n,t.l())&&(a=!0);return a}function tv(){this.s5_1=-1640531527,this.t5_1=8,this.u5_1=2,this.v5_1=-1}var Pt;function xI(){return Pt}function Nn(n){this.w5_1=n,this.x5_1=0,this.y5_1=-1,this.z5_1=this.w5_1.l5_1,this.a6()}v(Nn).a6=function(){for(;this.x5_1<this.w5_1.j5_1&&this.w5_1.g5_1[this.x5_1]<0;)this.x5_1=this.x5_1+1|0},v(Nn).k=function(){return this.x5_1<this.w5_1.j5_1},v(Nn).w2=function(){if(this.b6(),this.y5_1===-1){var n="Call next() before removing element from the iterator.";throw Q0(u1(n))}this.w5_1.l4(),Pg(this.w5_1,this.y5_1),this.y5_1=-1,this.z5_1=this.w5_1.l5_1},v(Nn).b6=function(){if(this.w5_1.l5_1!==this.z5_1)throw f9()};function e9(n){Nn.call(this,n)}v(e9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1];return this.a6(),t};function i9(n){Nn.call(this,n)}v(i9).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=a2(this.w5_1.f5_1)[this.y5_1];return this.a6(),t};function Ya(n){Nn.call(this,n)}v(Ya).l=function(){if(this.b6(),this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=new w6(this.w5_1,this.y5_1);return this.a6(),t},v(Ya).o6=function(){if(this.x5_1>=this.w5_1.j5_1)throw e2();var n=this,r=this.x5_1;this.x5_1=r+1|0,n.y5_1=r;var t=this.w5_1.e5_1[this.y5_1],a=t==null?null:q1(t),e=a??0,i=a2(this.w5_1.f5_1)[this.y5_1],l=i==null?null:q1(i),u=e^(l??0);return this.a6(),u},v(Ya).p6=function(n){if(this.x5_1>=this.w5_1.j5_1)throw e2();var r=this,t=this.x5_1;this.x5_1=t+1|0,r.y5_1=t;var a=this.w5_1.e5_1[this.y5_1];s1(a,this.w5_1)?n.s6("(this Map)"):n.r6(a),n.t6(61);var e=a2(this.w5_1.f5_1)[this.y5_1];s1(e,this.w5_1)?n.s6("(this Map)"):n.r6(e),this.a6()};function w6(n,r){this.o5_1=n,this.p5_1=r,this.q5_1=this.o5_1.l5_1}v(w6).p1=function(){return $s(this),this.o5_1.e5_1[this.p5_1]},v(w6).q1=function(){return $s(this),a2(this.o5_1.f5_1)[this.p5_1]},v(w6).equals=function(n){var r,t;return n!=null&&z(n,M3)?t=s1(n.p1(),this.p1()):t=!1,t?r=s1(n.q1(),this.q1()):r=!1,r},v(w6).hashCode=function(){var n=this.p1(),r=n==null?null:q1(n),t=r??0,a=this.q1(),e=a==null?null:q1(a);return t^(e??0)},v(w6).toString=function(){return Q2(this.p1())+"="+Q2(this.q1())};function c2(n,r,t,a,e,i){this.e5_1=n,this.f5_1=r,this.g5_1=t,this.h5_1=a,this.i5_1=e,this.j5_1=i,this.k5_1=Ks(Pt,N3(this)),this.l5_1=0,this.m5_1=0,this.n5_1=!1}v(c2).o=function(){return this.m5_1},v(c2).u6=function(){this.l4(),this.n5_1=!0},v(c2).s1=function(n){return Mg(this,n)>=0},v(c2).t1=function(n){var r=a9(this,n);return r<0?null:a2(this.f5_1)[r]},v(c2).h4=function(n){return a9(this,n)>=0},v(c2).r2=function(n,r){var t=rv(this,n),a=Qs(this);if(t<0){var e=a[(-t|0)-1|0];return a[(-t|0)-1|0]=r,e}else return a[t]=r,null},v(c2).i4=function(n){this.l4(),Lg(this,n.w1())},v(c2).z3=function(){this.l4();var n=0,r=this.j5_1-1|0;if(n<=r)do{var t=n;n=n+1|0;var a=this.g5_1[t];a>=0&&(this.h5_1[a]=0,this.g5_1[t]=-1)}while(t!==r);h8(this.e5_1,0,this.j5_1);var e=this.f5_1;e==null||h8(e,0,this.j5_1),this.m5_1=0,this.j5_1=0,k8(this)},v(c2).equals=function(n){var r;if(n===this)r=!0;else{var t;n!=null&&z(n,o0)?t=Rg(this,n):t=!1,r=t}return r},v(c2).hashCode=function(){for(var n=0,r=this.t4();r.k();)n=n+r.o6()|0;return n},v(c2).toString=function(){var n=Tr(2+g(this.m5_1,3)|0);n.s6("{");for(var r=0,t=this.t4();t.k();)r>0&&n.s6(", "),t.p6(n),r=r+1|0;return n.s6("}"),n.toString()},v(c2).l4=function(){if(this.n5_1)throw u3()},v(c2).w4=function(n){var r=a9(this,n.p1());return r<0?!1:s1(a2(this.f5_1)[r],n.q1())},v(c2).v6=function(n){return this.w4(z(n,M3)?n:d1())},v(c2).k4=function(){return new e9(this)},v(c2).q4=function(){return new i9(this)},v(c2).t4=function(){return new Ya(this)};function av(){}function Fg(n){return Ds(n),Ar.call(n),n}function I0(){return Fg(n0(v(Ar)))}function Og(n,r){return zs(n,r),Ar.call(r),r}function mn(n){return Og(n,n0(v(Ar)))}function Ng(n,r){return Gs(n,r),Ar.call(r),r}function Dg(n){return Ng(n,n0(v(Ar)))}v(Ar).s2=function(){return this.f4_1.l4()};function Ar(){}function zg(n){return Ws(n),Dn.call(n),n}function Mr(){return zg(n0(v(Dn)))}function Gg(n,r){return bg(n,r),Dn.call(r),r}function Wg(n){return Gg(n,n0(v(Dn)))}function Ug(n,r,t){return Us(n,r,t),Dn.call(t),t}function Xg(n,r){return Ug(n,1,r),r}function l9(n){return Xg(n,n0(v(Dn)))}function Hg(n,r){return w8(n,r),Dn.call(r),r}function Kg(n){return Hg(n,n0(v(Dn)))}function ev(){u9=this;var n=this,r=Js(0);r.u6(),n.c7_1=Kg(r)}var u9;function $g(){return u9==null&&new ev,u9}v(Dn).y3=function(){return this.d5_1.u6(),this.o()>0?this:$g().c7_1},v(Dn).s2=function(){return this.d5_1.l4()};function Dn(){}function l3(){}function D3(n){m8.call(this),this.f7_1=n,this.g7_1=0,this.h7_1=0,this.i7_1=null,this.j7_1=null,this.k7_1=null;var r=this,t=this.f7_1;r.l7_1=t==null?null:t.m7()}v(D3).m7=function(){return a2(this.l7_1)},v(D3).n7=function(n){for(var r=this,t=pf(n)?null:n,a=Jp(n);;){var e=r;a==null?e.i7_1=t:(e.g7_1=e.h7_1,e.j7_1=a);try{var i=e.o7();if(i===I6())return X;t=i,a=null}catch(c){var l=c;t=null,a=l}e.q7();var u=a2(e.f7_1);if(u instanceof D3)r=u;else{if(a!=null){var s=a,f=bf(s);u.r7(f)}else{var _=t,h=_;u.r7(h)}return X}}},v(D3).r7=function(n){return this.n7(n)};function St(){}v(St).m7=function(){var n="This continuation is already complete";throw Q0(u1(n))},v(St).n7=function(n){var r="This continuation is already complete";throw Q0(u1(r))},v(St).r7=function(n){return this.n7(n)},v(St).toString=function(){return"This continuation is already complete"};var s9;function AI(){return s9}function m8(){this.p7_1=null}v(m8).q7=function(){var n=this.p7_1;n!=null&&n!==this&&a2(this.m7().s7(L9)).t7(n),this.p7_1=s9};function Jg(n,r,t){return new v9(t,n,r,t)}function MI(n,r,t){throw new u7("It is intrinsic method")}function v9(n,r,t,a){this.c8_1=r,this.d8_1=t,this.e8_1=a,D3.call(this,z(n,Zt)?n:d1())}v(v9).o7=function(){if(this.j7_1!=null)throw this.j7_1;var n=this.c8_1;return typeof n=="function"?n(this.d8_1,this.e8_1):this.c8_1.f8(this.d8_1,this.e8_1)};function Yg(n){return zn(n),Rt.call(n),n}function u3(){var n=Yg(n0(v(Rt)));return _0(n,u3),n}function Zg(n,r){return Sr(n,r),Rt.call(r),r}function j8(n){var r=Zg(n,n0(v(Rt)));return _0(r,j8),r}function Rt(){_0(this,Rt)}function iv(n){return zn(n),Pr.call(n),n}function lv(){var n=iv(n0(v(Pr)));return _0(n,lv),n}function uv(n,r){return Sr(n,r),Pr.call(r),r}function y1(n){var r=uv(n,n0(v(Pr)));return _0(r,y1),r}function Pr(){_0(this,Pr)}function zn(n){return fv(n),k4.call(n),n}function sv(){var n=zn(n0(v(k4)));return _0(n,sv),n}function Sr(n,r){return b8(n,r),k4.call(r),r}function vv(n){var r=Sr(n,n0(v(k4)));return _0(r,vv),r}function k4(){_0(this,k4)}function fv(n){return f8(n),s3.call(n),n}function ov(){var n=fv(n0(v(s3)));return _0(n,ov),n}function b8(n,r){return f8(r,n),s3.call(r),r}function _v(n){var r=b8(n,n0(v(s3)));return _0(r,_v),r}function s3(){_0(this,s3)}function Qg(n){return zn(n),Tt.call(n),n}function e2(){var n=Qg(n0(v(Tt)));return _0(n,e2),n}function Vg(n,r){return Sr(n,r),Tt.call(r),r}function v2(n){var r=Vg(n,n0(v(Tt)));return _0(r,v2),r}function Tt(){_0(this,Tt)}function nk(n){return zn(n),Lt.call(n),n}function hv(){var n=nk(n0(v(Lt)));return _0(n,hv),n}function rk(n,r){return Sr(n,r),Lt.call(r),r}function Gn(n){var r=rk(n,n0(v(Lt)));return _0(r,Gn),r}function Lt(){_0(this,Lt)}function tk(n){return zn(n),g6.call(n),n}function cv(){var n=tk(n0(v(g6)));return _0(n,cv),n}function dv(n,r){return Sr(n,r),g6.call(r),r}function Q0(n){var r=dv(n,n0(v(g6)));return _0(r,Q0),r}function g6(){_0(this,g6)}function ak(n){return zn(n),Ft.call(n),n}function f9(){var n=ak(n0(v(Ft)));return _0(n,f9),n}function ek(n,r){return Sr(n,r),Ft.call(r),r}function wv(n){var r=ek(n,n0(v(Ft)));return _0(r,wv),r}function Ft(){_0(this,Ft)}function ik(n){return zn(n),Ot.call(n),n}function gv(){var n=ik(n0(v(Ot)));return _0(n,gv),n}function lk(n,r){return Sr(n,r),Ot.call(r),r}function o9(n){var r=lk(n,n0(v(Ot)));return _0(r,o9),r}function Ot(){_0(this,Ot)}function uk(n){return iv(n),Nt.call(n),n}function kv(){var n=uk(n0(v(Nt)));return _0(n,kv),n}function sk(n,r){return uv(n,r),Nt.call(r),r}function pv(n){var r=sk(n,n0(v(Nt)));return _0(r,pv),r}function Nt(){_0(this,Nt)}function vk(n){return f8(n),Dt.call(n),n}function mv(){var n=vk(n0(v(Dt)));return _0(n,mv),n}function fk(n,r){return f8(r,n),Dt.call(r),r}function Dt(){_0(this,Dt)}function ok(n){return zn(n),y8.call(n),n}function _9(){var n=ok(n0(v(y8)));return _0(n,_9),n}function y8(){_0(this,y8)}function _k(n){return zn(n),E8.call(n),n}function h9(){var n=_k(n0(v(E8)));return _0(n,h9),n}function E8(){_0(this,E8)}function hk(n){return zn(n),B8.call(n),n}function c9(){var n=hk(n0(v(B8)));return _0(n,c9),n}function B8(){_0(this,B8)}function d9(n,r){for(var t=n.length,a=r.length,e=0,i=r;e<t&&e<a;){var l=e,u=e;e=u+1|0,i[l]=n[u]}return r}function ck(n,r,t){var a=n.slice(0,r);n.$type$!==void 0&&(a.$type$=n.$type$);var e=n.length;if(r>e)for(a.length=r;e<r;){var i=e;e=i+1|0,a[i]=t}return a}function C8(n){return new fe(n)}function L0(n){var r;if(c6(n))throw y1("Cannot round NaN value.");return n>2147483647?r=2147483647:n<-2147483648?r=-2147483648:r=X1(Math.round(n)),r}function jv(n){return n<0?-n|0:n}function dk(n){var r;if(c6(n))throw y1("Cannot round NaN value.");return n>G4(new l1(-1,2147483647))?r=new l1(-1,2147483647):n<G4(new l1(0,-2147483648))?r=new l1(0,-2147483648):r=v8(Math.round(n)),r}function I8(n,r,t){Rr.call(this),this.i8_1=n,this.j8_1=r,this.k8_1=t}v(I8).l8=function(){return this.i8_1},v(I8).m8=function(){return this.j8_1};function Rr(){}v(Rr).equals=function(n){var r;return n instanceof bv?r=!1:n instanceof Rr?r=s1(this.l8(),n.l8())&&this.m8()==n.m8():r=!1,r},v(Rr).hashCode=function(){var n=this.m8(),r=n==null?null:b2(n);return r??0},v(Rr).toString=function(){return"class "+this.m8()};function bv(){}function Za(){}function yv(n){n.lastIndex=0}function wk(n){return Qa.call(n,null),n}function Ev(){var n=wk(n0(v(Qa)));return _0(n,Ev),n}function Qa(n){b8(n,this),_0(this,Qa)}function gk(n,r){return Bv(r),r}function Tr(n){return gk(n,n0(v(r4)))}function Bv(n){return r4.call(n,""),n}function L2(){return Bv(n0(v(r4)))}function r4(n){this.q6_1=n}v(r4).a=function(){return this.q6_1.length},v(r4).b=function(n){var r=this.q6_1,t;if(0<=n&&n<=(B1(r)-1|0))t=X2(r,n);else throw Gn("index: "+n+", length: "+this.a()+"}");return t},v(r4).c=function(n,r){return p4(this.q6_1,n,r)},v(r4).t6=function(n){return this.q6_1=this.q6_1+U2(n),this},v(r4).e=function(n){return this.q6_1=this.q6_1+Q2(n),this},v(r4).n8=function(n,r,t){return this.o8(n??"null",r,t)},v(r4).r6=function(n){return this.q6_1=this.q6_1+Q2(n),this},v(r4).p8=function(n){return this.q6_1=this.q6_1+n,this},v(r4).q8=function(n){return this.s6(n.toString())},v(r4).s6=function(n){var r=this,t=this.q6_1;return r.q6_1=t+(n??"null"),this},v(r4).toString=function(){return this.q6_1},v(r4).r8=function(){return this.q6_1="",this},v(r4).o8=function(n,r,t){var a=u1(n);return F0.s8(r,t,a.length),this.q6_1=this.q6_1+p4(a,r,t),this};function q8(n){var r=U2(n).toUpperCase();return r.length>1?n:M1(r,0)}function kk(n){return 97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57?!0:R2(n,128)<0?!1:ps(n)||ag(n)}function x8(n){return ig(n)}function Cv(n){return 48<=n&&n<=57?!0:R2(n,128)<0?!1:ps(n)}function pk(n,r){return s8(n,Va(r))}function Va(n){if(!(2<=n&&n<=36))throw y1("radix "+n+" was not in valid range 2..36");return n}function Iv(n){var r=+n,t;return c6(r)&&!Av(n)||r===0&&a7(n)?t=null:t=r,t}function qv(n){var r=V0(n),t;return r==null?r7(n):t=r,t}function zt(n){var r=+n;return(c6(r)&&!Av(n)||r===0&&a7(n))&&r7(n),r}function k6(n,r){return n.toString(Va(r))}function A8(n,r){var t=n7(n,r),a;return t==null?r7(n):a=t,a}function xv(n){var r=Mp(n),t;return r==null?r7(n):t=r,t}function Av(n){switch(n.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function w9(n,r){var t=R2(n,48)>=0&&R2(n,57)<=0?Er(n,48):R2(n,65)>=0&&R2(n,90)<=0?Er(n,65)+10|0:R2(n,97)>=0&&R2(n,122)<=0?Er(n,97)+10|0:R2(n,128)<0?-1:R2(n,65313)>=0&&R2(n,65338)<=0?Er(n,65313)+10|0:R2(n,65345)>=0&&R2(n,65370)<=0?Er(n,65345)+10|0:ms(n);return t>=r?-1:t}function mk(n,r,t){return jn.call(t,n,Ka(r)),t}function Lr(n,r){return mk(n,r,n0(v(jn)))}function jk(n,r){return jn.call(r,n,Wn()),r}function en(n){return jk(n,n0(v(jn)))}function M8(){g9=this,this.t8_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.u8_1=new RegExp("[\\\\$]","g"),this.v8_1=new RegExp("\\$","g")}v(M8).w8=function(n){var r=this.t8_1;return n.replace(r,"\\$&")},v(M8).x8=function(n){var r=this.v8_1;return n.replace(r,"$$$$")};var g9;function P8(){return g9==null&&new M8,g9}function bk(n){return function(r){return Ck(r,n)}}function jn(n,r){P8(),this.y8_1=n,this.z8_1=Rn(r),this.a9_1=new RegExp(n,Bk(r,"gu")),this.b9_1=null,this.c9_1=null}v(jn).d9=function(n){yv(this.a9_1);var r=this.a9_1.exec(u1(n));return r!=null&&r.index===0&&this.a9_1.lastIndex===B1(n)},v(jn).e9=function(n){return yv(this.a9_1),this.a9_1.test(u1(n))},v(jn).f9=function(n,r){if(r<0||r>B1(n))throw Gn("Start index out of bounds: "+r+", input length: "+B1(n));return Sv(this.a9_1,u1(n),r,this.a9_1)},v(jn).g9=function(n,r,t){return r=r===o?0:r,t===o?this.f9(n,r):t.f9.call(this,n,r)},v(jn).h9=function(n,r){if(!o3(r,92)&&!o3(r,36)){var t=u1(n),a=this.a9_1;return t.replace(a,r)}return this.i9(n,bk(r))},v(jn).i9=function(n,r){var t=this.g9(n);if(t==null)return u1(n);var a=0,e=B1(n),i=Tr(e);do{var l=a2(t);i.n8(n,a,l.j9().n9()),i.e(r(l)),a=l.j9().o9()+1|0,t=l.l()}while(a<e&&t!=null);return a<e&&i.n8(n,a,e),i.toString()},v(jn).toString=function(){return this.a9_1.toString()};var Mv;function yk(){if(Mv)return X;Mv=!0,Pv=new k9("IGNORE_CASE",0,"i"),Ek=new k9("MULTILINE",1,"m")}var Pv,Ek;function k9(n,r,t){U1.call(this,n,r),this.r9_1=t}function p6(n){this.s9_1=n}v(p6).toString=function(){return"MatchGroup(value="+this.s9_1+")"},v(p6).hashCode=function(){return b2(this.s9_1)},v(p6).equals=function(n){return this===n?!0:!(!(n instanceof p6)||this.s9_1!==n.s9_1)};function Bk(n,r){return r2(n,"",r,o,o,o,Ak)}function Sv(n,r,t,a){n.lastIndex=t;var e=n.exec(r);if(e==null)return null;var i=T3(e.index,n.lastIndex-1|0);return new m6(i,e,a,r)}function Ck(n,r){for(var t=0,a=L2();t<r.length;){var e=t;t=e+1|0;var i=M1(r,e);if(i===92){if(t===r.length)throw y1("The Char to be escaped is missing");var l=t;t=l+1|0,a.t6(M1(r,l))}else if(i===36){if(t===r.length)throw y1("Capturing group index is missing");if(M1(r,t)===123){t=t+1|0;var u=Ik(r,t);if(t===u)throw y1("Named capturing group reference should have a non-empty name");if(u===r.length||M1(r,u)!==125)throw y1("Named capturing group reference is missing trailing '}'");var s=p4(r,t,u),f=qk(n.t9(),s),_=f==null?null:f.s9_1;a.s6(_??""),t=u+1|0}else{var h=M1(r,t);if(!(48<=h&&h<=57))throw y1("Invalid capturing group reference");var c=n.t9(),d=xk(r,t,c.o()),w=qv(p4(r,t,d));if(w>=c.o())throw Gn("Group with index "+w+" does not exist");var k=c.n(w),p=k==null?null:k.s9_1;a.s6(p??""),t=d}}else a.t6(i)}return a.toString()}function Ik(n,r){var t=r;n:for(;t<n.length;){if(M1(n,t)===125)break n;t=t+1|0}return t}function qk(n,r){var t=z(n,J9)?n:null,a;if(t==null)throw j8("Retrieving groups by name is not supported on this platform.");a=t;var e=a;return e.u9(r)}function xk(n,r,t){var a=r+1|0,e=Er(M1(n,r),48);n:for(;;){var i;if(a<n.length){var l=M1(n,a);i=48<=l?l<=57:!1}else i=!1;if(!i)break n;var u=g(e,10)+Er(M1(n,a),48)|0;if(0<=u&&u<t)e=u,a=a+1|0;else break n}return a}function Ak(n){return n.r9_1}function Mk(n){return function(r){return n.n(r)}}function Pk(n,r,t){return Object.prototype.hasOwnProperty.call(r,t)}function Sk(n,r){if(r<_3(n.da_1)){var t=n.da_1.charCodeAt(r);if(55296<=t&&t<=56319){var a=n.da_1.charCodeAt(r+1|0);if(56320<=a&&a<=57343)return r+2|0}}return r+1|0}function Gt(n,r){this.v9_1=n,this.w9_1=r,m4.call(this)}v(Gt).o=function(){return this.v9_1.length},v(Gt).j=function(){var n=Su(ae(this));return Tu(n,Mk(this)).j()},v(Gt).n=function(n){var r=this.v9_1[n],t;return r==null?t=null:t=new p6(r),t},v(Gt).u9=function(n){var r=this.v9_1.groups,t;if(r==null)throw y1("Capturing group with name {"+n+"} does not exist. No named capturing group was defined in Regex");t=r;var a=t;if(!Pk(this.w9_1,a,n))throw y1("Capturing group with name {"+n+"} does not exist");var e=a[n],i;return e==null?i=null:i=new p6(e!=null&&typeof e=="string"?e:d1()),i};function S8(n){this.ea_1=n,M4.call(this)}v(S8).o=function(){return this.ea_1.length},v(S8).n=function(n){var r=this.ea_1[n];return r??""};function m6(n,r,t,a){this.aa_1=n,this.ba_1=r,this.ca_1=t,this.da_1=a,this.x9_1=n;var e=this;e.y9_1=new Gt(r,this),this.z9_1=null}v(m6).j9=function(){return this.x9_1},v(m6).q1=function(){var n=this.ba_1[0];return a2(n)},v(m6).t9=function(){return this.y9_1},v(m6).fa=function(){if(this.z9_1==null){var n=this;n.z9_1=new S8(this.ba_1)}return a2(this.z9_1)},v(m6).l=function(){return Sv(this.ca_1,this.da_1,this.aa_1.m()?Sk(this,this.aa_1.n9()):this.aa_1.o9()+1|0,this.ca_1)};function Fr(){return yk(),Pv}var Rk;function p4(n,r,t){return ne(),n.substring(r,t)}function R8(n,r){return ne(),n.substring(r)}function Tk(n,r,t){if(t=t===o?!1:t,ne(),t){var a=n.length,e=r.length,i=Math.min(a,e);if(i===0)return a-e|0;var l=0;if(l<i)do{var u=l;l=l+1|0;var s=M1(n,u),f=M1(r,u);if(s!==f&&(s=q8(s),f=q8(f),s!==f)){var _=s,h=U2(_).toLowerCase();s=M1(h,0);var c=f,d=U2(c).toLowerCase();if(f=M1(d,0),s!==f)return R2(s,f)}}while(l<i);return a-e|0}else return u2(n,r)}function Wt(n){return ne(),Nk(n,0,n.length,!1)}function j6(n){this.ga_1=n}v(j6).ha=function(n,r){return this.ga_1(n,r)},v(j6).compare=function(n,r){return this.ha(n,r)},v(j6).h2=function(){return this.ga_1},v(j6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(j6).hashCode=function(){return q1(this.h2())};function Lk(n,r){return ne(),Tk(n,r,!0)}var Rv;function ne(){if(!Rv){Rv=!0;var n=Lk;Rk=new j6(n)}}function b6(n,r,t,a){a=a===o?!1:a;var e=new RegExp(P8().w8(r),a?"gui":"gu"),i=P8().x8(t);return n.replace(e,i)}function v3(n,r,t){return t=t===o?!1:t,t?te(n,0,r,0,r.length,t):n.startsWith(r,0)}function re(n,r,t){if(t=t===o?!1:t,n==null)return r==null;if(r==null)return!1;if(!t)return n==r;if(n.length!==r.length)return!1;var a=0,e=n.length;if(a<e)do{var i=a;a=a+1|0;var l=M1(n,i),u=M1(r,i);if(!V8(l,u,t))return!1}while(a<e);return!0}function Fk(n,r,t,a){return a=a===o?!1:a,a?te(n,t,r,0,r.length,a):n.startsWith(r,t)}function p9(n,r,t,a){a=a===o?!1:a;var e=new RegExp(P8().w8(U2(r)),a?"gui":"gu"),i=U2(t);return n.replace(e,i)}function Ok(n,r,t){return t=t===o?!1:t,t?te(n,n.length-r.length|0,r,0,r.length,t):n.endsWith(r)}function te(n,r,t,a,e,i){return i=i===o?!1:i,ve(n,r,t,a,e,i)}function m9(){return T8(),Tv}var Tv;function Nk(n,r,t,a){if(T8(),!(r>=0&&t<=n.length&&r<=t)){var e="Failed requirement.";throw y1(u1(e))}for(var i=new Int8Array(g(t-r|0,3)),l=0,u=r;u<t;){var s=u;u=s+1|0;var f=M1(n,s),_=D2(f);if(_<128){var h=l;l=h+1|0,i[h]=w4(_)}else if(_<2048){var c=l;l=c+1|0,i[c]=w4(_>>6|192);var d=l;l=d+1|0,i[d]=w4(_&63|128)}else if(_<55296||_>=57344){var w=l;l=w+1|0,i[w]=w4(_>>12|224);var k=l;l=k+1|0,i[k]=w4(_>>6&63|128);var p=l;l=p+1|0,i[p]=w4(_&63|128)}else{var m=Dk(n,_,u,t,a);if(m<=0){var j=l;l=j+1|0,i[j]=m9()[0];var b=l;l=b+1|0,i[b]=m9()[1];var y=l;l=y+1|0,i[y]=m9()[2]}else{var E=l;l=E+1|0,i[E]=w4(m>>18|240);var C=l;l=C+1|0,i[C]=w4(m>>12&63|128);var I=l;l=I+1|0,i[I]=w4(m>>6&63|128);var q=l;l=q+1|0,i[q]=w4(m&63|128),u=u+1|0}}}return i.length===l?i:Ui(i,l)}function Dk(n,r,t,a,e){if(T8(),!(55296<=r&&r<=56319)||t>=a)return Lv(0,t,e);var i=M1(n,t),l=D2(i);return 56320<=l&&l<=57343?65536+((r&1023)<<10)|0|l&1023:Lv(0,t,e)}function Lv(n,r,t){if(T8(),t)throw new Qa("Malformed sequence starting at "+(r-1|0));return-n|0}var Fv;function T8(){Fv||(Fv=!0,Tv=new Int8Array([-17,-65,-67]))}function zk(n){return function(r){return r===n?"(this Collection)":Q2(r)}}function m4(){}v(m4).r=function(n){var r;n:{var t;if(z(this,A1)?t=this.m():t=!1,t){r=!1;break n}for(var a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=!0;break n}}r=!1}return r},v(m4).m1=function(n){var r;n:{var t;if(z(n,A1)?t=n.m():t=!1,t){r=!0;break n}for(var a=n.j();a.k();){var e=a.l();if(!this.r(e)){r=!1;break n}}r=!0}return r},v(m4).m=function(){return this.o()===0},v(m4).toString=function(){return r2(this,", ","[","]",o,o,zk(this))},v(m4).toArray=function(){return Is(this)};function Ov(n){return n.ia_1=3,n.ka(),n.ia_1===1}function y6(){this.ia_1=0,this.ja_1=null}v(y6).k=function(){var n;switch(this.ia_1){case 2:n=!1;break;case 1:n=!0;break;case 0:n=Ov(this);break;default:throw y1("hasNext called when the iterator is in the FAILED state.")}return n},v(y6).l=function(){if(this.ia_1===1)return this.ia_1=0,this.ja_1;if(this.ia_1===2||!Ov(this))throw e2();return this.ia_1=0,this.ja_1},v(y6).la=function(n){this.ja_1=n,this.ia_1=1},v(y6).ma=function(){this.ia_1=2};function Ut(n,r,t){M4.call(this),this.na_1=n,this.oa_1=r,this.pa_1=0,F0.j2(this.oa_1,t,this.na_1.o()),this.pa_1=t-this.oa_1|0}v(Ut).n=function(n){return F0.j3(n,this.pa_1),this.na_1.n(this.oa_1+n|0)},v(Ut).o=function(){return this.pa_1},v(Ut).o1=function(n,r){return F0.j2(n,r,this.pa_1),new Ut(this.na_1,this.oa_1+n|0,this.oa_1+r|0)};function Xt(n){this.ra_1=n,this.qa_1=0}v(Xt).k=function(){return this.qa_1<this.ra_1.o()},v(Xt).l=function(){if(!this.k())throw e2();var n=this.qa_1;return this.qa_1=n+1|0,this.ra_1.n(n)};function Nv(n,r){this.ua_1=n,Xt.call(this,n),F0.d3(r,this.ua_1.o()),this.qa_1=r}function z3(){this.i2_1=2147483639}v(z3).j3=function(n,r){if(n<0||n>=r)throw Gn("index: "+n+", size: "+r)},v(z3).d3=function(n,r){if(n<0||n>r)throw Gn("index: "+n+", size: "+r)},v(z3).j2=function(n,r,t){if(n<0||r>t)throw Gn("fromIndex: "+n+", toIndex: "+r+", size: "+t);if(n>r)throw y1("fromIndex: "+n+" > toIndex: "+r)},v(z3).s8=function(n,r,t){if(n<0||r>t)throw Gn("startIndex: "+n+", endIndex: "+r+", size: "+t);if(n>r)throw y1("startIndex: "+n+" > endIndex: "+r)},v(z3).r5=function(n,r){var t=n+(n>>1)|0;return(t-r|0)<0&&(t=r),(t-2147483639|0)>0&&(t=r>2147483639?2147483647:2147483639),t},v(z3).l3=function(n){for(var r=1,t=n.j();t.k();){var a=t.l(),e=g(31,r),i=a==null?null:q1(a);r=e+(i??0)|0}return r},v(z3).k3=function(n,r){if(n.o()!==r.o())return!1;for(var t=r.j(),a=n.j();a.k();){var e=a.l(),i=t.l();if(!s1(e,i))return!1}return!0};var F0;function PI(){return F0}function M4(){m4.call(this)}v(M4).j=function(){return new Xt(this)},v(M4).n1=function(n){var r;n:{for(var t=0,a=this.j();a.k();){var e=a.l();if(s1(e,n)){r=t;break n}t=t+1|0}r=-1}return r},v(M4).q=function(n){return new Nv(this,n)},v(M4).o1=function(n,r){return new Ut(this,n,r)},v(M4).equals=function(n){return n===this?!0:n!=null&&z(n,l2)?F0.k3(this,n):!1},v(M4).hashCode=function(){return F0.l3(this)};function L8(n){this.va_1=n}v(L8).k=function(){return this.va_1.k()},v(L8).l=function(){return this.va_1.l().p1()};function F8(n){this.wa_1=n}v(F8).k=function(){return this.wa_1.k()},v(F8).l=function(){return this.wa_1.l().q1()};function Gk(n,r){return Dv(n,r.p1())+"="+Dv(n,r.q1())}function Dv(n,r){return r===n?"(this Map)":Q2(r)}function zv(n,r){var t=n.w1(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(s1(i.p1(),r)){a=i;break n}}a=null}return a}function Gv(){}var Wv;function SI(){return Wv}function Ht(n){this.xa_1=n,E6.call(this)}v(Ht).h4=function(n){return this.xa_1.r1(n)},v(Ht).r=function(n){return this.h4(n)},v(Ht).j=function(){var n=this.xa_1.w1().j();return new L8(n)},v(Ht).o=function(){return this.xa_1.o()};function Wk(n){return function(r){return Gk(n,r)}}function Kt(n){this.ya_1=n,m4.call(this)}v(Kt).n4=function(n){return this.ya_1.s1(n)},v(Kt).r=function(n){return this.n4(n)},v(Kt).j=function(){var n=this.ya_1.w1().j();return new F8(n)},v(Kt).o=function(){return this.ya_1.o()};function W4(){this.s3_1=null,this.t3_1=null}v(W4).r1=function(n){return zv(this,n)!=null},v(W4).s1=function(n){var r=this.w1(),t;n:{var a;if(z(r,A1)?a=r.m():a=!1,a){t=!1;break n}for(var e=r.j();e.k();){var i=e.l();if(s1(i.q1(),n)){t=!0;break n}}t=!1}return t},v(W4).u3=function(n){if(!(n!=null&&z(n,M3)))return!1;var r=n.p1(),t=n.q1(),a=(z(this,o0)?this:d1()).t1(r);if(!s1(t,a))return!1;var e;return a==null?e=!(z(this,o0)?this:d1()).r1(r):e=!1,!e},v(W4).equals=function(n){if(n===this)return!0;if(!(n!=null&&z(n,o0))||this.o()!==n.o())return!1;var r=n.w1(),t;n:{var a;if(z(r,A1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!this.u3(i)){t=!1;break n}}t=!0}return t},v(W4).t1=function(n){var r=zv(this,n);return r==null?null:r.q1()},v(W4).hashCode=function(){return q1(this.w1())},v(W4).m=function(){return this.o()===0},v(W4).o=function(){return this.w1().o()},v(W4).u1=function(){if(this.s3_1==null){var n=this;n.s3_1=new Ht(this)}return a2(this.s3_1)},v(W4).toString=function(){var n=this.w1();return r2(n,", ","{","}",o,o,Wk(this))},v(W4).v1=function(){if(this.t3_1==null){var n=this;n.t3_1=new Kt(this)}return a2(this.t3_1)};function O8(){}v(O8).w3=function(n){for(var r=0,t=n.j();t.k();){var a=t.l(),e=r,i=a==null?null:q1(a);r=e+(i??0)|0}return r},v(O8).v3=function(n,r){return n.o()!==r.o()?!1:n.m1(r)};var $t;function RI(){return $t}function E6(){m4.call(this)}v(E6).equals=function(n){return n===this?!0:n!=null&&z(n,Tn)?$t.v3(this,n):!1},v(E6).hashCode=function(){return $t.w3(this)};function Uk(n){return A4.call(n),A2.call(n),n.bb_1=E9().db_1,n}function j9(){return Uk(n0(v(A2)))}function N8(n,r){if(r<0)throw Q0("Deque is too big.");if(r<=n.bb_1.length)return X;if(n.bb_1===E9().db_1){var t=n,a=j0(r,10);return t.bb_1=Array(a),X}var e=F0.r5(n.bb_1.length,r);Xk(n,e)}function Xk(n,r){var t=Array(r),a=n.bb_1,e=n.ab_1,i=n.bb_1.length;y2(a,t,0,e,i);var l=n.bb_1,u=n.bb_1.length-n.ab_1|0,s=n.ab_1;y2(l,t,u,0,s),n.ab_1=0,n.bb_1=t}function bn(n,r){return r>=n.bb_1.length?r-n.bb_1.length|0:r}function Uv(n,r){return r===e8(n.bb_1)?0:r+1|0}function b9(n,r){return r===0?e8(n.bb_1):r-1|0}function Hk(n,r,t){var a=t.j(),e=r,i=n.bb_1.length;if(e<i)n:do{var l=e;if(e=e+1|0,!a.k())break n;n.bb_1[l]=a.l()}while(e<i);var u=0,s=n.ab_1;if(u<s)n:do{var f=u;if(u=u+1|0,!a.k())break n;n.bb_1[f]=a.l()}while(u<s);n.cb_1=n.cb_1+t.o()|0}function Kk(n,r,t){r<t?At(n.bb_1,null,r,t):(At(n.bb_1,null,r,n.bb_1.length),At(n.bb_1,null,0,t))}function Or(n){n.x2_1=n.x2_1+1|0}function Xv(){y9=this;var n=this;n.db_1=[],this.eb_1=10}var y9;function E9(){return y9==null&&new Xv,y9}v(A2).o=function(){return this.cb_1},v(A2).m=function(){return this.cb_1===0},v(A2).fb=function(n){Or(this),N8(this,this.cb_1+1|0),this.ab_1=b9(this,this.ab_1),this.bb_1[this.ab_1]=n,this.cb_1=this.cb_1+1|0},v(A2).gb=function(n){Or(this),N8(this,this.cb_1+1|0);var r=this.bb_1,t=this.cb_1;r[bn(this,this.ab_1+t|0)]=n,this.cb_1=this.cb_1+1|0},v(A2).hb=function(){if(this.m())throw v2("ArrayDeque is empty.");Or(this);var n=this.ab_1,r=this.bb_1[n];return this.bb_1[this.ab_1]=null,this.ab_1=Uv(this,this.ab_1),this.cb_1=this.cb_1-1|0,r},v(A2).ib=function(){if(this.m())throw v2("ArrayDeque is empty.");Or(this);var n=Nr(this),r=bn(this,this.ab_1+n|0),t=this.bb_1[r];return this.bb_1[r]=null,this.cb_1=this.cb_1-1|0,t},v(A2).jb=function(){return this.m()?null:this.ib()},v(A2).f=function(n){return this.gb(n),!0},v(A2).i3=function(n,r){if(F0.d3(n,this.cb_1),n===this.cb_1)return this.gb(r),X;if(n===0)return this.fb(r),X;Or(this),N8(this,this.cb_1+1|0);var t=bn(this,this.ab_1+n|0);if(n<(this.cb_1+1|0)>>1){var a=b9(this,t),e=b9(this,this.ab_1);if(a>=this.ab_1){this.bb_1[e]=this.bb_1[this.ab_1];var i=this.bb_1,l=this.bb_1,u=this.ab_1,s=this.ab_1+1|0,f=a+1|0;y2(i,l,u,s,f)}else{var _=this.bb_1,h=this.bb_1,c=this.ab_1-1|0,d=this.ab_1,w=this.bb_1.length;y2(_,h,c,d,w),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var k=this.bb_1,p=this.bb_1,m=a+1|0;y2(k,p,0,1,m)}this.bb_1[a]=r,this.ab_1=e}else{var j=this.cb_1,b=bn(this,this.ab_1+j|0);if(t<b){var y=this.bb_1,E=this.bb_1,C=t+1|0;y2(y,E,C,t,b)}else{var I=this.bb_1,q=this.bb_1;y2(I,q,1,0,b),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var x=this.bb_1,A=this.bb_1,M=t+1|0,P=this.bb_1.length-1|0;y2(x,A,M,t,P)}this.bb_1[t]=r}this.cb_1=this.cb_1+1|0},v(A2).p=function(n){if(n.m())return!1;Or(this),N8(this,this.cb_1+n.o()|0);var r=this.cb_1,t=bn(this,this.ab_1+r|0);return Hk(this,t,n),!0},v(A2).n=function(n){F0.j3(n,this.cb_1);var r=bn(this,this.ab_1+n|0);return this.bb_1[r]},v(A2).k2=function(n,r){F0.j3(n,this.cb_1);var t=bn(this,this.ab_1+n|0),a=this.bb_1[t];return this.bb_1[t]=r,a},v(A2).r=function(n){return this.n1(n)!==-1},v(A2).n1=function(n){var r=this.cb_1,t=bn(this,this.ab_1+r|0);if(this.ab_1<t){var a=this.ab_1;if(a<t)do{var e=a;if(a=a+1|0,s1(n,this.bb_1[e]))return e-this.ab_1|0}while(a<t)}else{var i;if(this.m()?i=!1:i=this.ab_1>=t,i){var l=this.ab_1,u=this.bb_1.length;if(l<u)do{var s=l;if(l=l+1|0,s1(n,this.bb_1[s]))return s-this.ab_1|0}while(l<u);var f=0;if(f<t)do{var _=f;if(f=f+1|0,s1(n,this.bb_1[_]))return(_+this.bb_1.length|0)-this.ab_1|0}while(f<t)}}return-1},v(A2).y2=function(n){if(F0.j3(n,this.cb_1),n===Nr(this))return this.ib();if(n===0)return this.hb();Or(this);var r=bn(this,this.ab_1+n|0),t=this.bb_1[r];if(n<this.cb_1>>1){if(r>=this.ab_1){var a=this.bb_1,e=this.bb_1,i=this.ab_1+1|0,l=this.ab_1;y2(a,e,i,l,r)}else{var u=this.bb_1,s=this.bb_1;y2(u,s,1,0,r),this.bb_1[0]=this.bb_1[this.bb_1.length-1|0];var f=this.bb_1,_=this.bb_1,h=this.ab_1+1|0,c=this.ab_1,d=this.bb_1.length-1|0;y2(f,_,h,c,d)}this.bb_1[this.ab_1]=null,this.ab_1=Uv(this,this.ab_1)}else{var w=Nr(this),k=bn(this,this.ab_1+w|0);if(r<=k){var p=this.bb_1,m=this.bb_1,j=r+1|0,b=k+1|0;y2(p,m,r,j,b)}else{var y=this.bb_1,E=this.bb_1,C=r+1|0,I=this.bb_1.length;y2(y,E,r,C,I),this.bb_1[this.bb_1.length-1|0]=this.bb_1[0];var q=this.bb_1,x=this.bb_1,A=k+1|0;y2(q,x,0,1,A)}this.bb_1[k]=null}return this.cb_1=this.cb_1-1|0,t},v(A2).z3=function(){if(!this.m()){Or(this);var n=this.cb_1,r=bn(this,this.ab_1+n|0);Kk(this,this.ab_1,r)}this.ab_1=0,this.cb_1=0},v(A2).kb=function(n){var r=n.length>=this.cb_1?n:vg(n,this.cb_1),t=xt(r)?r:d1(),a=this.cb_1,e=bn(this,this.ab_1+a|0);if(this.ab_1<e){var i=this.bb_1,l=this.ab_1;y2(i,t,0,l,e)}else if(!this.m()){var u=this.bb_1,s=this.ab_1,f=this.bb_1.length;y2(u,t,0,s,f);var _=this.bb_1,h=this.bb_1.length-this.ab_1|0;y2(_,t,h,0,e)}var c=Cs(this.cb_1,t);return xt(c)?c:d1()},v(A2).a4=function(){var n=this.cb_1,r=Array(n);return this.kb(r)},v(A2).toArray=function(){return this.a4()};function A2(){E9(),this.ab_1=0,this.cb_1=0}function Nr(n){return n.o()-1|0}function $k(){throw o9("Index overflow has happened.")}function Jk(n){if(n.m())return[];for(var r=n.o(),t=Array(r),a=n.j(),e=0;a.k();){var i=e;e=i+1|0,t[i]=a.l()}return t}function H1(n){return n.length>0?h6(n):h0()}function h0(){return Hv()}function ae(n){return T3(0,n.o()-1|0)}function Yk(n){var r;return n.length===0?r=V():r=new h2(n),r}function Zk(n){return ji(n)}function D8(){}v(D8).k=function(){return!1},v(D8).l=function(){throw e2()};var Jt;function TI(){return Jt}function B9(n){switch(n.o()){case 0:return h0();case 1:return n4(n.n(0));default:return n}}function P4(){C9=this,this.lb_1=new l1(-1478467534,-1720727600)}v(P4).equals=function(n){var r;return n!=null&&z(n,l2)?r=n.m():r=!1,r},v(P4).hashCode=function(){return 1},v(P4).toString=function(){return"[]"},v(P4).o=function(){return 0},v(P4).m=function(){return!0},v(P4).mb=function(n){return!1},v(P4).r=function(n){return!1;var r},v(P4).n=function(n){throw Gn("Empty list doesn't contain element at index "+n+".")},v(P4).nb=function(n){return-1},v(P4).n1=function(n){return-1;var r},v(P4).j=function(){return Jt},v(P4).q=function(n){if(n!==0)throw Gn("Index: "+n);return Jt},v(P4).o1=function(n,r){if(n===0&&r===0)return this;throw Gn("fromIndex: "+n+", toIndex: "+r)};var C9;function Hv(){return C9==null&&new P4,C9}function Qk(){throw o9("Count overflow has happened.")}function Dr(n,r){this.ob_1=n,this.pb_1=r}v(Dr).qb=function(){return this.ob_1},v(Dr).rb=function(){return this.pb_1},v(Dr).toString=function(){return"IndexedValue(index="+this.ob_1+", value="+Q2(this.pb_1)+")"},v(Dr).hashCode=function(){var n=this.ob_1;return n=g(n,31)+(this.pb_1==null?0:q1(this.pb_1))|0,n},v(Dr).equals=function(n){return this===n?!0:!(!(n instanceof Dr)||this.ob_1!==n.ob_1||!s1(this.pb_1,n.pb_1))};function C1(n,r){var t;return z(n,A1)?t=n.o():t=r,t}function I9(n){this.sb_1=n}v(I9).j=function(){return new z8(this.sb_1())};function z8(n){this.tb_1=n,this.ub_1=0}v(z8).k=function(){return this.tb_1.k()},v(z8).l=function(){var n=this.ub_1;return this.ub_1=n+1|0,new Dr(z0(n),this.tb_1.l())};function Vk(n,r){if(z(n,Kv))return n.vb(r);var t;n:{var a=n.t1(r);if(a==null&&!n.r1(r))throw v2("Key "+Q2(r)+" is missing in the map.");t=a;break n}return t}function Kv(){}function $v(n){if(z(n,A1)){var r;switch(n.o()){case 0:r=ie();break;case 1:var t;z(n,l2)?t=n.n(0):t=n.j().l(),r=xs(t);break;default:r=Yv(n,mn(n.o()));break}return r}return np(Yv(n,I0()))}function ee(n){return n.length>0?rp(n,mn(n.length)):ie()}function Jv(n,r){var t=Dg(n);return t.i4(r),t}function K2(n,r){return Vk(n,r)}function ie(){var n=tp();return z(n,o0)?n:d1()}function Yv(n,r){return ap(r,n),r}function np(n){var r;switch(n.o()){case 0:r=ie();break;case 1:r=n;break;default:r=n;break}return r}function rp(n,r){return Zv(r,n),r}function U4(){q9=this,this.wb_1=new l1(-888910638,1920087921)}v(U4).equals=function(n){var r;return n!=null&&z(n,o0)?r=n.m():r=!1,r},v(U4).hashCode=function(){return 0},v(U4).toString=function(){return"{}"},v(U4).o=function(){return 0},v(U4).m=function(){return!0},v(U4).xb=function(n){return!1},v(U4).r1=function(n){return this.xb(n)},v(U4).yb=function(n){return null},v(U4).t1=function(n){return this.yb(n)},v(U4).w1=function(){return P9()},v(U4).u1=function(){return P9()},v(U4).v1=function(){return Hv()};var q9;function tp(){return q9==null&&new U4,q9}function ap(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.qb(),i=a.rb();n.r2(e,i)}}function Zv(n,r){for(var t=0,a=r.length;t<a;){var e=r[t];t=t+1|0;var i=e.qb(),l=e.rb();n.r2(i,l)}}function ep(n){var r=jg(n.length);return Zv(r,n),r}function ip(n,r){return lp(n,r,!0)}function lp(n,r,t){if(!z(n,l3))return up(z(n,Ln)?n:d1(),r,t);var a=0,e=0,i=Nr(n);if(e<=i)n:do{var l=e;e=e+1|0;var u=n.n(l);if(r(u)===t)continue n;a!==l&&n.k2(a,u),a=a+1|0}while(l!==i);if(a<n.o()){var s=Nr(n),f=a;if(f<=s)do{var _=s;s=s+-1|0,n.y2(_)}while(_!==f);return!0}else return!1}function up(n,r,t){for(var a=!1,e=n.j();e.k();)r(e.l())===t&&(e.w2(),a=!0);return a}function ln(n,r){if(z(r,A1))return n.p(r);for(var t=!1,a=r.j();a.k();){var e=a.l();n.f(e)&&(t=!0)}return t}function sp(n){var r;return z(n,A1)?r=n:r=t3(n),r}function G8(){}v(G8).l=function(){return this.bc()};function G3(){}function W8(){}function vp(n){var r=new W3;return r.gc_1=Jg(n,r,r),r}function fp(n){if(n.k())return n.l();throw e2()}function Qv(n){switch(n.dc_1){case 4:return e2();case 5:return Q0("Iterator has failed.");default:return Q0("Unexpected state of the iterator: "+n.dc_1)}}function W3(){W8.call(this),this.dc_1=0,this.ec_1=null,this.fc_1=null,this.gc_1=null}v(W3).k=function(){for(;;){switch(this.dc_1){case 0:break;case 1:if(a2(this.fc_1).k())return this.dc_1=2,!0;this.fc_1=null;break;case 4:return!1;case 3:case 2:return!0;default:throw Qv(this)}this.dc_1=5;var n=a2(this.gc_1);this.gc_1=null;var r=X;n.r7(r)}},v(W3).l=function(){switch(this.dc_1){case 0:case 1:return fp(this);case 2:return this.dc_1=1,a2(this.fc_1).l();case 3:this.dc_1=0;var n=this.ec_1;return this.ec_1=null,n;default:throw Qv(this)}},v(W3).cc=function(n,r){return this.ec_1=n,this.dc_1=3,this.gc_1=r,I6()},v(W3).hc=function(n){Yp(n),this.dc_1=4},v(W3).r7=function(n){return this.hc(n)},v(W3).m7=function(){return bp()};function U8(n){this.jc_1=n,this.ic_1=n.kc_1.j()}v(U8).l=function(){return this.jc_1.lc_1(this.ic_1.l())},v(U8).k=function(){return this.ic_1.k()};function X8(n,r){this.kc_1=n,this.lc_1=r}v(X8).j=function(){return new U8(this)};function Vv(n){for(;n.mc_1.k();){var r=n.mc_1.l();if(n.pc_1.sc_1(r)===n.pc_1.rc_1)return n.oc_1=r,n.nc_1=1,X}n.nc_1=0}function H8(n){this.pc_1=n,this.mc_1=n.qc_1.j(),this.nc_1=-1,this.oc_1=null}v(H8).l=function(){if(this.nc_1===-1&&Vv(this),this.nc_1===0)throw e2();var n=this.oc_1;return this.oc_1=null,this.nc_1=-1,n},v(H8).k=function(){return this.nc_1===-1&&Vv(this),this.nc_1===1};function K8(n,r,t){r=r===o?!0:r,this.qc_1=n,this.rc_1=r,this.sc_1=t}v(K8).j=function(){return new H8(this)};function x9(){}function nf(n){for(;n.uc_1>0&&n.tc_1.k();)n.tc_1.l(),n.uc_1=n.uc_1-1|0}function $8(n){this.tc_1=n.vc_1.j(),this.uc_1=n.wc_1}v($8).l=function(){return nf(this),this.tc_1.l()},v($8).k=function(){return nf(this),this.tc_1.k()};function Yt(n,r){if(this.vc_1=n,this.wc_1=r,!(this.wc_1>=0)){var t="count must be non-negative, but was "+this.wc_1+".";throw y1(u1(t))}}v(Yt).y=function(n){var r=this.wc_1+n|0;return r<0?new Yt(this,n):new Yt(this.vc_1,r)},v(Yt).j=function(){return new $8(this)};function Wn(){return P9()}function A9(n){return qd(n)}function yn(){M9=this,this.xc_1=new l1(1993859828,793161749)}v(yn).equals=function(n){var r;return n!=null&&z(n,Tn)?r=n.m():r=!1,r},v(yn).hashCode=function(){return 0},v(yn).toString=function(){return"[]"},v(yn).o=function(){return 0},v(yn).m=function(){return!0},v(yn).mb=function(n){return!1},v(yn).r=function(n){return!1;var r},v(yn).yc=function(n){return n.m()},v(yn).m1=function(n){return this.yc(n)},v(yn).j=function(){return Jt};var M9;function P9(){return M9==null&&new yn,M9}function op(n){switch(n.o()){case 0:return Wn();case 1:return Ka(n.j().l());default:return n}}function _p(n){return xu(n,Xs(n.length))}function hp(n,r){if(!(n>0&&r>0)){var t=n!==r?"Both size "+n+" and step "+r+" must be greater than zero.":"size "+n+" must be greater than zero.";throw y1(u1(t))}}function cp(n,r,t,a,e){return n.k()?vp(gp(r,t,n,e,a,null)):Jt}function dp(n,r){var t=Array(n);return X4.call(r,t,0),r}function wp(n){return dp(n,n0(v(X4)))}function S9(n){this.dd_1=n,y6.call(this),this.bd_1=n.hd_1,this.cd_1=n.gd_1}v(S9).ka=function(){if(this.bd_1===0)this.ma();else{this.la(this.dd_1.ed_1[this.cd_1]);var n=this,r=this.dd_1;n.cd_1=(this.cd_1+1|0)%r.fd_1|0,this.bd_1=this.bd_1-1|0}};function X4(n,r){if(M4.call(this),this.ed_1=n,!(r>=0)){var t="ring buffer filled size should not be negative but it is "+r;throw y1(u1(t))}if(!(r<=this.ed_1.length)){var a="ring buffer filled size: "+r+" cannot be larger than the buffer size: "+this.ed_1.length;throw y1(u1(a))}this.fd_1=this.ed_1.length,this.gd_1=0,this.hd_1=r}v(X4).o=function(){return this.hd_1},v(X4).n=function(n){F0.j3(n,this.hd_1);var r=(this.gd_1+n|0)%this.fd_1|0;return this.ed_1[r]},v(X4).id=function(){return this.hd_1===this.fd_1},v(X4).j=function(){return new S9(this)},v(X4).kb=function(n){var r;if(n.length<this.hd_1){var t=this.hd_1;r=Wi(n,t)}else r=xt(n)?n:d1();for(var a=r,e=this.hd_1,i=0,l=this.gd_1;i<e&&l<this.fd_1;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;for(l=0;i<e;)a[i]=this.ed_1[l],i=i+1|0,l=l+1|0;var u=Cs(e,a);return xt(u)?u:d1()},v(X4).a4=function(){var n=this.hd_1,r=Array(n);return this.kb(r)},v(X4).toArray=function(){return this.a4()},v(X4).jd=function(n){var r=j2((this.fd_1+(this.fd_1>>1)|0)+1|0,n),t;if(this.gd_1===0){var a=this.ed_1;t=Wi(a,r)}else{var e=Array(r);t=this.kb(e)}var i=t;return new X4(i,this.hd_1)},v(X4).kd=function(n){if(this.id())throw Q0("ring buffer is full");var r=(this.gd_1+this.hd_1|0)%this.fd_1|0;this.ed_1[r]=n,this.hd_1=this.hd_1+1|0},v(X4).ld=function(n){if(!(n>=0)){var r="n shouldn't be negative but it is "+n;throw y1(u1(r))}if(!(n<=this.hd_1)){var t="n shouldn't be greater than the buffer size: n = "+n+", size = "+this.hd_1;throw y1(u1(t))}if(n>0){var a=this.gd_1,e=(a+n|0)%this.fd_1|0;a>e?(At(this.ed_1,null,a,this.fd_1),At(this.ed_1,null,0,e)):At(this.ed_1,null,a,e),this.gd_1=e,this.hd_1=this.hd_1-n|0}};function B6(n,r,t,a,e,i){this.ud_1=n,this.vd_1=r,this.wd_1=t,this.xd_1=a,this.yd_1=e,D3.call(this,i)}v(B6).he=function(n,r){var t=this.ie(n,r);return t.i7_1=X,t.j7_1=null,t.o7()},v(B6).f8=function(n,r){return this.he(n instanceof W8?n:d1(),r)},v(B6).o7=function(){var n=this.i7_1;n:do try{var r=this.g7_1;switch(r){case 0:this.h7_1=21;var t=j2(this.ud_1,1024);if(this.ce_1=this.vd_1-this.ud_1|0,this.ce_1>=0){this.ae_1=m1(t),this.be_1=0;var a=this;a.ee_1=this.wd_1,this.g7_1=12;continue n}else{this.fe_1=wp(t);var e=this;e.ge_1=this.wd_1,this.g7_1=1;continue n}case 1:if(!this.ge_1.k()){this.g7_1=5;continue n}var i=this.ge_1.l();if(this.fe_1.kd(i),this.fe_1.id())if(this.fe_1.hd_1<this.ud_1){this.fe_1=this.fe_1.jd(this.ud_1),this.g7_1=1;continue n}else{this.g7_1=2;continue n}else{this.g7_1=4;continue n}case 2:if(this.g7_1=3,n=this.zd_1.cc(this.xd_1?this.fe_1:c8(this.fe_1),this),n===I6())return n;continue n;case 3:this.fe_1.ld(this.vd_1),this.g7_1=4;continue n;case 4:this.g7_1=1;continue n;case 5:if(this.yd_1){this.g7_1=6;continue n}else{this.g7_1=11;continue n}case 6:if(!(this.fe_1.hd_1>this.vd_1)){this.g7_1=8;continue n}if(this.g7_1=7,n=this.zd_1.cc(this.xd_1?this.fe_1:c8(this.fe_1),this),n===I6())return n;continue n;case 7:this.fe_1.ld(this.vd_1),this.g7_1=6;continue n;case 8:if(this.fe_1.m()){this.g7_1=10;continue n}else{if(this.g7_1=9,n=this.zd_1.cc(this.fe_1,this),n===I6())return n;continue n}case 9:this.g7_1=10;continue n;case 10:this.g7_1=11;continue n;case 11:this.g7_1=20;continue n;case 12:if(!this.ee_1.k()){this.g7_1=16;continue n}if(this.de_1=this.ee_1.l(),this.be_1>0){this.be_1=this.be_1-1|0,this.g7_1=12;continue n}else{this.g7_1=13;continue n}case 13:if(this.ae_1.f(this.de_1),this.ae_1.o()===this.ud_1){if(this.g7_1=14,n=this.zd_1.cc(this.ae_1,this),n===I6())return n;continue n}else{this.g7_1=15;continue n}case 14:this.xd_1?this.ae_1.z3():this.ae_1=m1(this.ud_1),this.be_1=this.ce_1,this.g7_1=15;continue n;case 15:this.g7_1=12;continue n;case 16:if(this.ae_1.m()){this.g7_1=19;continue n}else if(this.yd_1||this.ae_1.o()===this.ud_1){if(this.g7_1=17,n=this.zd_1.cc(this.ae_1,this),n===I6())return n;continue n}else{this.g7_1=18;continue n}case 17:this.g7_1=18;continue n;case 18:this.g7_1=19;continue n;case 19:this.g7_1=20;continue n;case 20:return X;case 21:throw this.j7_1}}catch(u){var l=u;if(this.h7_1===21)throw l;this.g7_1=this.h7_1,this.j7_1=l}while(!0)},v(B6).ie=function(n,r){var t=new B6(this.ud_1,this.vd_1,this.wd_1,this.xd_1,this.yd_1,r);return t.zd_1=n,t};function gp(n,r,t,a,e,i){var l=new B6(n,r,t,a,e,i);return Wa(function(u,s){return l.he(u,s)},1)}function En(n){if(!(n.length>0)){var r="Failed requirement.";throw y1(u1(r))}var t=mp(n);return new C6(t)}function i0(n,r){return n==null?r==null?0:-1:r==null?1:u2(n!=null&&Ua(n)?n:d1(),r)}function kp(){var n=R9;return z(n,P1)?n:d1()}function pp(n,r,t){for(var a=0,e=t.length;a<e;){var i=t[a];a=a+1|0;var l=i(n),u=i(r),s=i0(l,u);if(s!==0)return s}return 0}function J8(){}v(J8).je=function(n,r){return u2(r,n)},v(J8).compare=function(n,r){var t=n!=null&&Ua(n)?n:d1();return this.je(t,r!=null&&Ua(r)?r:d1())};var R9;function LI(){return R9}function Y8(){}v(Y8).je=function(n,r){return u2(n,r)},v(Y8).compare=function(n,r){var t=n!=null&&Ua(n)?n:d1();return this.je(t,r!=null&&Ua(r)?r:d1())};var T9;function FI(){return T9}function rf(){var n=T9;return z(n,P1)?n:d1()}function C6(n){this.ke_1=n}v(C6).ha=function(n,r){return this.ke_1(n,r)},v(C6).compare=function(n,r){return this.ha(n,r)},v(C6).h2=function(){return this.ke_1},v(C6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(C6).hashCode=function(){return q1(this.h2())};function mp(n){return function(r,t){return pp(r,t,n)}}function Zt(){}function tf(){}var L9;function OI(){return L9}function jp(){}function le(){F9=this,this.le_1=new l1(0,0)}v(le).s7=function(n){return null},v(le).hashCode=function(){return 0},v(le).toString=function(){return"EmptyCoroutineContext"};var F9;function bp(){return F9==null&&new le,F9}function I6(){return Cp()}var af;function yp(){if(af)return X;af=!0,ef=new Z8("COROUTINE_SUSPENDED",0),Ep=new Z8("UNDECIDED",1),Bp=new Z8("RESUMED",2)}var ef,Ep,Bp;function Z8(n,r){U1.call(this,n,r)}function Cp(){return yp(),ef}function zr(n){M4.call(this),this.me_1=n}v(zr).o=function(){return this.me_1.length},v(zr).n=function(n){return F0.j3(n,this.me_1.length),this.me_1[n]},v(zr).ne=function(n){if(n===null)return!1;var r=Mu(this.me_1,n.y1_1);return r===n},v(zr).r=function(n){return n instanceof U1?this.ne(n instanceof U1?n:d1()):!1},v(zr).oe=function(n){if(n===null)return-1;var r=n.y1_1,t=Mu(this.me_1,r);return t===n?r:-1},v(zr).n1=function(n){return n instanceof U1?this.oe(n instanceof U1?n:d1()):-1};function j4(n){return new zr(n)}function O9(n,r,t){var a;if(t>0)a=n>=r?r:r-lf(r,n,t)|0;else if(t<0)a=n<=r?r:r+lf(n,r,-t|0)|0;else throw y1("Step is zero.");return a}function lf(n,r,t){return N9(N9(n,t)-N9(r,t)|0,t)}function N9(n,r){var t=n%r|0;return t>=0?t:t+r|0}function uf(){D9=this,this.t_1=new un(1,0)}var D9;function sf(){return D9==null&&new uf,D9}function un(n,r){sf(),f3.call(this,n,r,1)}v(un).n9=function(){return this.v_1},v(un).o9=function(){return this.w_1},v(un).m=function(){return this.v_1>this.w_1},v(un).equals=function(n){var r;return n instanceof un?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1:r=!1,r},v(un).hashCode=function(){return this.m()?-1:g(31,this.v_1)+this.w_1|0},v(un).toString=function(){return""+this.v_1+".."+this.w_1};function Q8(n,r,t){G8.call(this),this.pe_1=t,this.qe_1=r,this.re_1=this.pe_1>0?n<=r:n>=r,this.se_1=this.re_1?n:this.qe_1}v(Q8).k=function(){return this.re_1},v(Q8).bc=function(){var n=this.se_1;if(n===this.qe_1){if(!this.re_1)throw e2();this.re_1=!1}else this.se_1=this.se_1+this.pe_1|0;return n};function z9(){}v(z9).u=function(n,r,t){return new f3(n,r,t)};var ue;function NI(){return ue}function f3(n,r,t){if(t===0)throw y1("Step must be non-zero.");if(t===-2147483648)throw y1("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.v_1=n,this.w_1=O9(n,r,t),this.x_1=t}v(f3).j=function(){return new Q8(this.v_1,this.w_1,this.x_1)},v(f3).m=function(){return this.x_1>0?this.v_1>this.w_1:this.v_1<this.w_1},v(f3).equals=function(n){var r;return n instanceof f3?r=this.m()&&n.m()||this.v_1===n.v_1&&this.w_1===n.w_1&&this.x_1===n.x_1:r=!1,r},v(f3).hashCode=function(){return this.m()?-1:g(31,g(31,this.v_1)+this.w_1|0)+this.x_1|0},v(f3).toString=function(){return this.x_1>0?""+this.v_1+".."+this.w_1+" step "+this.x_1:""+this.v_1+" downTo "+this.w_1+" step "+(-this.x_1|0)};function Ip(n,r){if(!n)throw y1("Step must be positive, was: "+u1(r)+".")}function vf(n,r,t){t!=null?n.e(t(r)):r==null||T2(r)?n.e(r):r instanceof _4?n.t6(r.a1_1):n.e(u1(r))}function qp(n,r){var t=Ap(n,r),a;if(t==null)throw y1("Char "+U2(n)+" is not a digit in the given radix="+r);return a=t,a}function xp(n){return 55296<=n?n<=57343:!1}function V8(n,r,t){if(t=t===o?!1:t,n===r)return!0;if(!t)return!1;var a=q8(n),e=q8(r),i;if(a===e)i=!0;else{var l=U2(a).toLowerCase(),u=M1(l,0),s=U2(e).toLowerCase();i=u===M1(s,0)}return i}function Ap(n,r){Va(r);var t=w9(n,r),a;return t>=0?a=t:a=null,a}function V0(n){return n7(n,10)}function n7(n,r){Va(r);var t=n.length;if(t===0)return null;var a,e,i,l=M1(n,0);if(R2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=-2147483648;else if(l===43)e=!1,i=-2147483647;else return null}else a=0,e=!1,i=-2147483647;var u=-59652323,s=u,f=0,_=a;if(_<t)do{var h=_;_=_+1|0;var c=w9(M1(n,h),r);if(c<0)return null;if(f<s)if(s===u){if(s=i/r|0,f<s)return null}else return null;if(f=g(f,r),f<(i+c|0))return null;f=f-c|0}while(_<t);return e?f:-f|0}function r7(n){throw pv("Invalid number format: '"+n+"'")}function Mp(n){return Pp(n,10)}function Pp(n,r){Va(r);var t=n.length;if(t===0)return null;var a,e,i,l=M1(n,0);if(R2(l,48)<0){if(t===1)return null;if(a=1,l===45)e=!0,i=new l1(0,-2147483648);else if(l===43)e=!1,i=new l1(1,-2147483648);else return null}else a=0,e=!1,i=new l1(1,-2147483648);var u=new l1(1,-2147483648),s=d4(u,C0(36)),f=s,_=new l1(0,0),h=a;if(h<t)do{var c=h;h=h+1|0;var d=w9(M1(n,c),r);if(d<0)return null;if(S3(_,f)<0)if(an(f,s)){var w=i;if(f=d4(w,C0(r)),S3(_,f)<0)return null}else return null;var k=_;_=z2(k,C0(r));var p=_,m=i,j=V2(m,C0(d));if(S3(p,j)<0)return null;var b=_;_=o6(b,C0(d))}while(h<t);return e?_:c4(_)}function o3(n,r,t){return t=t===o?!1:t,se(n,r,o,t)>=0}function J0(n,r,t){t=t===o?!1:t;var a;return typeof r=="string"?a=t7(n,r,o,t)>=0:a=H9(n,r,0,B1(n),t)>=0,a}function Un(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1)return _f(n,U2(r[0]),t,a);for(var e=Lu(Fp(n,r,o,t,a)),i=m1(C1(e,10)),l=e.j();l.k();){var u=l.l(),s=hf(n,u);i.f(s)}return i}function se(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=h4([r]);e=cf(n,l,t,a)}else{var u=U2(r);e=n.indexOf(u,t)}return e}function ff(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;if(a?i=!0:i=typeof n!="string",i){var l=h4([r]);e=Op(n,l,t,a)}else{var u=U2(r);e=n.lastIndexOf(u,t)}return e}function G9(n,r,t){t=t===o?n:t;var a=ff(n,r);return a===-1?t:p4(n,a+1|0,n.length)}function Bn(n,r,t){return t=t===o?32:t,u1(Np(T2(n)?n:d1(),r,t))}function W9(n,r){return zp(n,r)?R8(n,B1(r)):n}function U9(n,r){var t=T2(n)?n:d1(),a=0,e=B1(t)-1|0,i=!1;n:for(;a<=e;){var l=i?e:a,u=X2(t,l),s=Rd(r,u);if(!i)s?a=a+1|0:i=!0;else if(s)e=e-1|0;else break n}var f=R3(t,a,e+1|0);return u1(f)}function X9(n){return new $9(n)}function of(n,r){return Gp(n,r)?p4(n,0,n.length-B1(r)|0):n}function Sp(n,r,t,a){if(t=t===o?!1:t,a=a===o?0:a,r.length===1){var e=r[0];if(B1(e)>0)return _f(n,e,t,a)}for(var i=Lu(Wp(n,r,o,t,a)),l=m1(C1(i,10)),u=i.j();u.k();){var s=u.l(),f=hf(n,s);l.f(f)}return l}function Rp(n,r,t){t=t===o?n:t;var a=se(n,r);return a===-1?t:p4(n,0,a)}function Tp(n,r,t){return t=t===o?32:t,u1(Up(T2(n)?n:d1(),r,t))}function Lp(n,r,t){t=t===o?n:t;var a=se(n,r);return a===-1?t:p4(n,a+1|0,n.length)}function t7(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=H9(n,r,t,B1(n),a):e=n.indexOf(r,t),e}function H9(n,r,t,a,e,i){i=i===o?!1:i;var l=i?Ii(j2(t,_3(n)),j0(a,0)):T3(j0(t,0),j2(a,B1(n))),u;if(typeof n=="string"?u=typeof r=="string":u=!1,u){var s=l.v_1,f=l.w_1,_=l.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;if(s=s+_|0,te(r,0,n,h,r.length,e))return h}while(h!==f)}else{var c=l.v_1,d=l.w_1,w=l.x_1;if(w>0&&c<=d||w<0&&d<=c)do{var k=c;if(c=c+w|0,ve(r,0,n,k,B1(r),e))return k}while(k!==d)}return-1}function b4(n){var r=0,t=B1(n)-1|0,a=!1;n:for(;r<=t;){var e=a?t:r,i=X2(n,e),l=x8(i);if(!a)l?r=r+1|0:a=!0;else if(l)t=t-1|0;else break n}return R3(n,r,t+1|0)}function _f(n,r,t,a){K9(a);var e=0,i=t7(n,r,e,t);if(i===-1||a===1)return n4(u1(n));var l=a>0,u=m1(l?j2(a,10):10);n:do{var s=e,f=i,_=u1(R3(n,s,f));if(u.f(_),e=i+r.length|0,l&&u.o()===(a-1|0))break n;i=t7(n,r,e,t)}while(i!==-1);var h=e,c=B1(n),d=u1(R3(n,h,c));return u.f(d),u}function Fp(n,r,t,a,e){return t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,K9(e),new l7(n,t,e,Kp(r,a))}function hf(n,r){return u1(R3(n,r.n9(),r.o9()+1|0))}function cf(n,r,t,a){t=t===o?0:t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=Au(r),l=U2(i);return n.indexOf(l,t)}var u=j0(t,0),s=_3(n);if(u<=s)do{var f=u;u=u+1|0;var _=X2(n,f),h;n:{for(var c=0,d=r.length;c<d;){var w=r[c];if(c=c+1|0,V8(w,_,a)){h=!0;break n}}h=!1}if(h)return f}while(f!==s);return-1}function _3(n){return B1(n)-1|0}function Op(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e;if(!a&&r.length===1?e=typeof n=="string":e=!1,e){var i=Au(r),l=U2(i);return n.lastIndexOf(l,t)}var u=j2(t,_3(n));if(0<=u)do{var s=u;u=u+-1|0;var f=X2(n,s),_;n:{for(var h=0,c=r.length;h<c;){var d=r[h];if(h=h+1|0,V8(d,f,a)){_=!0;break n}}_=!1}if(_)return s}while(0<=u);return-1}function a7(n){var r;n:{for(var t=0;t<B1(n);){var a=X2(n,t);if(t=t+1|0,!x8(a)){r=!1;break n}}r=!0}return r}function Np(n,r,t){if(t=t===o?32:t,r<0)throw y1("Desired length "+r+" is less than zero.");if(r<=B1(n))return R3(n,0,B1(n));var a=Tr(r),e=1,i=r-B1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a.e(n),a}function Dp(n){var r;n:{var t=B1(n)-1|0;if(0<=t)do{var a=t;t=t+-1|0;var e=X2(n,a);if(!x8(e)){r=R3(n,0,a+1|0);break n}}while(0<=t);r=""}return r}function zp(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?v3(n,r):ve(n,0,r,0,B1(r),t)}function df(){this.te_1=0,this.ue_1=1,this.ve_1=2}var wf;function DI(){return wf}function e7(n){this.we_1=n,this.xe_1=0,this.ye_1=0,this.ze_1=0,this.af_1=0}v(e7).k=function(){if(this.xe_1!==0)return this.xe_1===1;if(this.af_1<0)return this.xe_1=2,!1;var n=-1,r=B1(this.we_1),t=this.ye_1,a=B1(this.we_1);if(t<a)n:do{var e=t;t=t+1|0;var i=X2(this.we_1,e);if(i===10||i===13){n=i===13&&(e+1|0)<B1(this.we_1)&&X2(this.we_1,e+1|0)===10?2:1,r=e;break n}}while(t<a);return this.xe_1=1,this.af_1=n,this.ze_1=r,!0},v(e7).l=function(){if(!this.k())throw e2();this.xe_1=0;var n=this.ze_1,r=this.ye_1;this.ye_1=this.ze_1+this.af_1|0;var t=this.we_1;return u1(R3(t,r,n))};function Gp(n,r,t){t=t===o?!1:t;var a,e;return t?e=!1:e=typeof n=="string",e?a=typeof r=="string":a=!1,a?Ok(n,r):ve(n,B1(n)-B1(r)|0,r,0,B1(r),t)}function Wp(n,r,t,a,e){t=t===o?0:t,a=a===o?!1:a,e=e===o?0:e,K9(e);var i=h6(r);return new l7(n,t,e,$p(i,a))}function Up(n,r,t){if(t=t===o?32:t,r<0)throw y1("Desired length "+r+" is less than zero.");if(r<=B1(n))return R3(n,0,B1(n));var a=Tr(r);a.e(n);var e=1,i=r-B1(n)|0;if(e<=i)do{var l=e;e=e+1|0,a.t6(t)}while(l!==i);return a}function ve(n,r,t,a,e,i){if(a<0||r<0||r>(B1(n)-e|0)||a>(B1(t)-e|0))return!1;var l=0;if(l<e)do{var u=l;if(l=l+1|0,!V8(X2(n,r+u|0),X2(t,a+u|0),i))return!1}while(l<e);return!0}function K9(n){if(!(n>=0)){var r="Limit must be non-negative, but was "+n;throw y1(u1(r))}return X}function gf(n){if(n.df_1<0)n.bf_1=0,n.ef_1=null;else{var r,t;if(n.gf_1.jf_1>0?(n.ff_1=n.ff_1+1|0,t=n.ff_1>=n.gf_1.jf_1):t=!1,t?r=!0:r=n.df_1>B1(n.gf_1.hf_1),r)n.ef_1=T3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var a=n.gf_1.kf_1(n.gf_1.hf_1,n.df_1);if(a==null)n.ef_1=T3(n.cf_1,_3(n.gf_1.hf_1)),n.df_1=-1;else{var e=a.qb(),i=a.rb();n.ef_1=q4(n.cf_1,e),n.cf_1=e+i|0,n.df_1=n.cf_1+(i===0?1:0)|0}}n.bf_1=1}}function i7(n){this.gf_1=n,this.bf_1=-1,this.cf_1=F1(n.if_1,0,B1(n.hf_1)),this.df_1=this.cf_1,this.ef_1=null,this.ff_1=0}v(i7).l=function(){if(this.bf_1===-1&&gf(this),this.bf_1===0)throw e2();var n=this.ef_1,r=n instanceof un?n:d1();return this.ef_1=null,this.bf_1=-1,r},v(i7).k=function(){return this.bf_1===-1&&gf(this),this.bf_1===1};function l7(n,r,t,a){this.hf_1=n,this.if_1=r,this.jf_1=t,this.kf_1=a}v(l7).j=function(){return new i7(this)};function Xp(n,r,t,a,e){if(!a&&r.o()===1){var i=$d(r),l=e?Hp(n,i,t):t7(n,i,t);return l<0?null:B(l,i)}var u=e?Ii(j2(t,_3(n)),0):T3(j0(t,0),B1(n));if(typeof n=="string"){var s=u.v_1,f=u.w_1,_=u.x_1;if(_>0&&s<=f||_<0&&f<=s)do{var h=s;s=s+_|0;var c;n:{for(var d=r.j();d.k();){var w=d.l();if(te(w,0,n,h,w.length,a)){c=w;break n}}c=null}var k=c;if(k!=null)return B(h,k)}while(h!==f)}else{var p=u.v_1,m=u.w_1,j=u.x_1;if(j>0&&p<=m||j<0&&m<=p)do{var b=p;p=p+j|0;var y;n:{for(var E=r.j();E.k();){var C=E.l();if(ve(C,0,n,b,C.length,a)){y=C;break n}}y=null}var I=y;if(I!=null)return B(b,I)}while(b!==m)}return null}function Hp(n,r,t,a){t=t===o?_3(n):t,a=a===o?!1:a;var e,i;return a?i=!0:i=typeof n!="string",i?e=H9(n,r,t,0,a,!0):e=n.lastIndexOf(r,t),e}function $9(n){this.lf_1=n}v($9).j=function(){return new e7(this.lf_1)};function Kp(n,r){return function(t,a){var e=cf(t,n,a,r);return e<0?null:B(e,1)}}function $p(n,r){return function(t,a){var e=Xp(t,n,a,r,!1),i;return e==null?i=null:i=B(e.zb_1,e.ac_1.length),i}}function J9(){}function fe(n){this.mf_1=n,this.nf_1=oe}v(fe).q1=function(){return this.nf_1===oe&&(this.nf_1=a2(this.mf_1)(),this.mf_1=null),this.nf_1},v(fe).of=function(){return this.nf_1!==oe},v(fe).toString=function(){return this.of()?Q2(this.q1()):"Lazy value not initialized yet."};function kf(){}var oe;function zI(){return oe}function GI(n){return n}function WI(n){return n}function pf(n){var r=n;return r instanceof U3}function Jp(n){var r;return n instanceof U3?r=n.pf_1:r=null,r}function mf(){}var jf;function UI(){return jf}function U3(n){this.pf_1=n}v(U3).equals=function(n){var r;return n instanceof U3?r=s1(this.pf_1,n.pf_1):r=!1,r},v(U3).hashCode=function(){return q1(this.pf_1)},v(U3).toString=function(){return"Failure("+this.pf_1.toString()+")"};function Yp(n){var r=n;if(r instanceof U3)throw n.pf_1}function bf(n){return new U3(n)}function u7(n){n=n===o?"An operation is not implemented.":n,fk(n,this),_0(this,u7)}function Gr(n,r){this.zb_1=n,this.ac_1=r}v(Gr).toString=function(){return"("+Q2(this.zb_1)+", "+Q2(this.ac_1)+")"},v(Gr).qb=function(){return this.zb_1},v(Gr).rb=function(){return this.ac_1},v(Gr).hashCode=function(){var n=this.zb_1==null?0:q1(this.zb_1);return n=g(n,31)+(this.ac_1==null?0:q1(this.ac_1))|0,n},v(Gr).equals=function(n){return this===n?!0:!(!(n instanceof Gr)||!s1(this.zb_1,n.zb_1)||!s1(this.ac_1,n.ac_1))};function B(n,r){return new Gr(n,r)}function E2(n,r,t){this.qf_1=n,this.rf_1=r,this.sf_1=t}v(E2).toString=function(){return"("+Q2(this.qf_1)+", "+Q2(this.rf_1)+", "+Q2(this.sf_1)+")"},v(E2).qb=function(){return this.qf_1},v(E2).rb=function(){return this.rf_1},v(E2).tf=function(){return this.sf_1},v(E2).hashCode=function(){var n=this.qf_1==null?0:q1(this.qf_1);return n=g(n,31)+(this.rf_1==null?0:q1(this.rf_1))|0,n=g(n,31)+(this.sf_1==null?0:q1(this.sf_1))|0,n},v(E2).equals=function(n){return this===n?!0:!(!(n instanceof E2)||!s1(this.qf_1,n.qf_1)||!s1(this.rf_1,n.rf_1)||!s1(this.sf_1,n.sf_1))};function XI(n){return n}function HI(n){return n}var yf;function q6(){if(yf)return X;yf=!0,Ef=new Qt("LEGO_PICK_A_BRICK",0,"LEGO Pick a Brick","Official New","csv","text/csv","Copies Pick a Brick CSV & opens LEGO Pick a Brick. Use 'Upload List' or match Design IDs to add all parts to your LEGO bag."),Bf=new Qt("BRICKLINK",1,"BrickLink Easy Buy","Best Official Price","xml","application/xml","Copies BrickLink XML to clipboard & opens Upload Wanted List. Paste XML \u2192 Proceed \u2192 click 'Buy All' to auto-create store carts."),Cf=new Qt("BRICKOWL",2,"BrickOwl Wishlist","Fast Multi-Store","xml","application/xml","Copies BrickLink/BrickOwl XML & opens BrickOwl Import (or creates a live Wishlist directly when your BrickOwl API key is set)."),If=new Qt("REBRICKABLE",3,"Rebrickable Multi-Buy","Price Optimizer","csv","text/csv","Copies Rebrickable CSV & opens Custom Part Lists. Import the list and click 'Buy Parts' to compare all marketplaces at once."),qf=new Qt("WEBRICK",4,"Webrick Bulk Cart","Lowest Budget","csv","text/csv","Copies Webrick CSV & opens Webrick Upload Tool. Upload or paste your list to fill a single compatible-brick cart automatically.")}var Ef,Bf,Cf,If,qf;function Zp(){return q6(),[Q9(),V9(),n5(),r5(),t5()]}function Y9(){return q6(),Z9==null&&(Z9=j4(Zp())),Z9}var Z9;function Qt(n,r,t,a,e,i,l){U1.call(this,n,r),this.wf_1=t,this.xf_1=a,this.yf_1=e,this.zf_1=i,this.ag_1=l}function h3(n,r,t,a,e,i){this.bg_1=n,this.cg_1=r,this.dg_1=t,this.eg_1=a,this.fg_1=e,this.gg_1=i}v(h3).toString=function(){return"MarketplaceQuote(marketplace="+this.bg_1.toString()+", estimatedTotalUsd="+this.cg_1+", lotCount="+this.dg_1+", pieceCount="+this.eg_1+", savingsVsPabUsd="+this.fg_1+", uploadUrl="+this.gg_1+")"},v(h3).hashCode=function(){var n=this.bg_1.hashCode();return n=g(n,31)+t2(this.cg_1)|0,n=g(n,31)+this.dg_1|0,n=g(n,31)+this.eg_1|0,n=g(n,31)+t2(this.fg_1)|0,n=g(n,31)+b2(this.gg_1)|0,n},v(h3).equals=function(n){return this===n?!0:!(!(n instanceof h3)||!this.bg_1.equals(n.bg_1)||!s1(this.cg_1,n.cg_1)||this.dg_1!==n.dg_1||this.eg_1!==n.eg_1||!s1(this.fg_1,n.fg_1)||this.gg_1!==n.gg_1)};var xf;function Vt(){if(xf)return X;xf=!0,Af=new x6("SWAP_RARE_COLORS",0),Mf=new x6("SWITCH_MULTI_PLATE",1),Pf=new x6("COMMON_RARITY_ONLY",2),Sf=new x6("USE_BASEPLATES",3),Rf=new x6("CONSOLIDATE_LOTS",4),Tf=new x6("STEP_DOWN_SIZE",5)}var Af,Mf,Pf,Sf,Rf,Tf;function x6(n,r){U1.call(this,n,r)}function Xn(n,r,t,a,e,i,l,u){l=l===o?null:l,u=u===o?null:u,this.hg_1=n,this.ig_1=r,this.jg_1=t,this.kg_1=a,this.lg_1=e,this.mg_1=i,this.ng_1=l,this.og_1=u}v(Xn).toString=function(){return"CostSavingSuggestion(id="+this.hg_1+", actionType="+this.ig_1.toString()+", title="+this.jg_1+", explanation="+this.kg_1+", estimatedSavingsUsd="+this.lg_1+", actionLabel="+this.mg_1+", targetWidth="+this.ng_1+", targetHeight="+this.og_1+")"},v(Xn).hashCode=function(){var n=b2(this.hg_1);return n=g(n,31)+this.ig_1.hashCode()|0,n=g(n,31)+b2(this.jg_1)|0,n=g(n,31)+b2(this.kg_1)|0,n=g(n,31)+t2(this.lg_1)|0,n=g(n,31)+b2(this.mg_1)|0,n=g(n,31)+(this.ng_1==null?0:this.ng_1)|0,n=g(n,31)+(this.og_1==null?0:this.og_1)|0,n},v(Xn).equals=function(n){return this===n?!0:!(!(n instanceof Xn)||this.hg_1!==n.hg_1||!this.ig_1.equals(n.ig_1)||this.jg_1!==n.jg_1||this.kg_1!==n.kg_1||!s1(this.lg_1,n.lg_1)||this.mg_1!==n.mg_1||this.ng_1!=n.ng_1||this.og_1!=n.og_1)};function Qp(n,r,t,a){var e=L2(),i="<INVENTORY>";e.s6(i).t6(10);for(var l=r.j();l.k();){var u=l.l(),s="  <ITEM>";e.s6(s).t6(10);var f="    <ITEMTYPE>P</ITEMTYPE>";e.s6(f).t6(10);var _="    <ITEMID>"+$3().dh(u.pg_1,t)+"</ITEMID>";e.s6(_).t6(10);var h="    <COLOR>"+u.qg_1.eh_1+"</COLOR>";e.s6(h).t6(10);var c="    <MINQTY>"+u.rg_1+"</MINQTY>";e.s6(c).t6(10);var d="    <CONDITION>"+a.wh_1+"</CONDITION>";e.s6(d).t6(10);var w="  </ITEM>";e.s6(w).t6(10)}var k="</INVENTORY>";return e.s6(k).t6(10),e.toString()}function Vp(n,r,t){var a=L2(),e="Part,Color,Quantity";a.s6(e).t6(10);for(var i=r.j();i.k();){var l=i.l(),u=$3().dh(l.pg_1,t)+","+l.qg_1.eh_1+","+l.rg_1;a.s6(u).t6(10)}return a.toString()}function A6(n){this.zh_1=n}v(A6).ha=function(n,r){return this.zh_1(n,r)},v(A6).compare=function(n,r){return this.ha(n,r)},v(A6).h2=function(){return this.zh_1},v(A6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(A6).hashCode=function(){return q1(this.h2())};function nm(n,r){var t=r.lg_1,a=n.lg_1;return i0(t,a)}function X3(){}v(X3).ai=function(n,r){var t;switch(n.y1_1){case 0:t="https://www.lego.com/"+r.di_1+"/pick-and-build/pick-a-brick";break;case 1:t="https://www.bricklink.com/v2/wanted/upload.page";break;case 2:t="https://www.brickowl.com/wishlist/import";break;case 3:t="https://rebrickable.com/users/partlists/";break;case 4:t="https://www.webrick.com/toolkit";break;default:Fn();break}return t},v(X3).fi=function(n,r,t){for(var a=$3().gi(n,t),e=0,i=a.j();i.k();){var l=i.l(),u=e;e=u+l.rg_1|0}for(var s=e,f=a.o(),_=0,h=a.j();h.k();){var c=h.l(),d=_;_=d+c.wg_1}for(var w=_,k=0,p=a.j();p.k();){var m=p.l(),j=k;k=j+m.xg_1}var b=k,y=b*1.04,E=Math.min(w,b)*.97,C=w*.48;return H1([new h3(Q9(),w,f,s,0,this.ai(Q9(),r)),new h3(V9(),b,f,s,s6(w-b,0),this.ai(V9(),r)),new h3(n5(),y,f,s,s6(w-y,0),this.ai(n5(),r)),new h3(r5(),E,f,s,s6(w-E,0),this.ai(r5(),r)),new h3(t5(),C,f,s,s6(w-C,0),this.ai(t5(),r))])},v(X3).hi=function(n,r,t,a){return t=t===o?Wn():t,a===o?this.fi(n,r,t):a.fi.call(this,n,r,t)},v(X3).ii=function(n,r,t,a){var e=T4.ki(n),i=$3().gi(e,t),l;switch(r.y1_1){case 1:case 2:l=Qp(this,i,e.li_1,a);break;case 0:l=$3().dj(e,Hf(),t);break;case 3:l=$3().dj(e,Xf(),t);break;case 4:l=Vp(this,i,e.li_1);break;default:Fn();break}return l},v(X3).ej=function(n,r,t,a,e){return t=t===o?Wn():t,a=a===o?fa():a,e===o?this.ii(n,r,t,a):e.ii.call(this,n,r,t,a)},v(X3).fj=function(n,r){var t=r.x1_1.toLowerCase();return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+t+"_cart."+r.yf_1},v(X3).gj=function(n){if(n.xi_1!=null)return h0();for(var r=V(),t=n.li_1,a=n.vi_1,e=0,i=n.ui_1.j();i.k();){var l=i.l(),u=e;e=u+l.ah_1}var s=e,f=n.ui_1,_;n:{var h;if(z(f,A1)?h=f.m():h=!1,h){_=0;break n}for(var c=0,d=f.j();d.k();){var w=d.l();!w.pg_1.rj_1&&(w.sg_1.equals(d2())||!w.tg_1)&&(c=c+1|0,x4(c))}_=c}var k=_;if(k>0&&s>.25&&r.f(new Xn("swap_rare",rm(),"Replace "+k+" Rare / Retired Color Lot"+(k>1?"s":""),"Swaps collector/discontinued colors for the closest active Pick a Brick shades to avoid secondary-market spikes.",s,"Auto-Swap Rare")),!t.xj_1.equals(w2())&&t.yj_1.equals(sn())){var p=n.mi_1/16,m=Math.ceil(p),j=X1(m),b=n.ni_1/16,y=Math.ceil(b),E=X1(y),C=g(j,E)*g7().sj_1+n.ri_1.o()*V3().sj_1,I=n.mi_1/32,q=Math.ceil(I),x=X1(q),A=n.ni_1/32,M=Math.ceil(A),P=X1(M),T=g(x,P)*k7().sj_1,O=C-T;O>1.5&&r.f(new Xn("use_baseplates",em(),"Use 32\xD732 Baseplates Instead of 16\xD716 Frames","Uses "+g(x,P)+" thin 3811 baseplate(s) instead of "+g(j,E)+" Technic frames + pins \u2014 ideal if framing behind glass.",O,"Use Baseplates"))}if(t.xj_1.equals(nr())||t.xj_1.equals(R5())){var S=a.mk_1*.22;S>1.5&&r.f(new Xn("multi_plate",tm(),"Merge Studs with Smart Multi-Plate Mode","Combines solid color regions into 1\xD72, 2\xD72, 1\xD74, and 2\xD74 plates to cut total piece count and lower Pick a Brick & BrickLink lot costs.",S,"Use Multi-Plate"))}if(!t.ek_1.equals(L5())&&(a.uk_1+a.vk_1|0)>=12){var F=s6(a.ok_1+a.mk_1*.08,1);r.f(new Xn("common_only",am(),"Restrict Palette to Common Stocked Colors","Eliminates uncommon/rare color price multipliers and makes it easy to order every brick from 1\u20132 stores.",F,"Common Only"))}var N=n.ui_1,G;n:{var D;if(z(N,A1)?D=N.m():D=!1,D){G=0;break n}for(var K=0,U=N.j();U.k();){var W=U.l();!W.pg_1.rj_1&&W.rg_1<=8&&(K=K+1|0,x4(K))}G=K}var $=G;if(t.ck_1<14&&$>=4){var H=v6($*.75,2.5,14);r.f(new Xn("consolidate_lots",im(),"Merge "+$+" Tiny Color Lots (Save Shipping)","Raises \u0394E tolerance to 14 to fold rare 1\u20138 piece accent dots into neighboring colors, reducing BrickLink store splits and Pick a Brick service fees.",H,"Consolidate Lots"))}var Q=n.mi_1>=80&&n.ni_1>=80?B(64,64):n.mi_1>=64&&n.ni_1>=64?B(48,48):n.mi_1>=48&&n.ni_1>=48?B(32,32):n.mi_1>=32&&n.ni_1>=32?B(24,24):null;if(Q!=null){var J=Q.qb(),Y=Q.rb(),r1=g(J,Y)/g(n.mi_1,n.ni_1),n1=a.kk_1*(1-r1);n1>5&&r.f(new Xn("step_down",lm(),"Resize Grid from "+n.mi_1+"\xD7"+n.ni_1+" to "+J+"\xD7"+Y,"Cuts total stud count by "+X1((1-r1)*100)+"% while keeping your artwork crisp and readable.",n1,"Resize "+J+"\xD7"+Y,J,Y))}var t1=nm,L=new A6(t1);return y0(r,L)};var na;function KI(){return na}function Q9(){return q6(),Ef}function V9(){return q6(),Bf}function n5(){return q6(),Cf}function r5(){return q6(),If}function t5(){return q6(),qf}function rm(){return Vt(),Af}function tm(){return Vt(),Mf}function am(){return Vt(),Pf}function em(){return Vt(),Sf}function im(){return Vt(),Rf}function lm(){return Vt(),Tf}function um(n,r,t){var a=F1(t.uj_1,16,1024),e=F1(t.vj_1,16,1024),i=g(a,e),l;if(r.length===i)l=r.slice();else{for(var u=0,s=new Int32Array(i);u<i;){var f=u,_;0<=f&&f<=(r.length-1|0)?_=r[f]:_=Y2(Z().wk_1).eh_1,s[f]=_,u=u+1|0}l=s}var h=l,c;t.xj_1.equals(w2())?c=be():c=t.yj_1;var d=c,w;if(t.jk_1.wl()){var k=T4.dl(h,a,e,t);w=k==null?null:k.el_1}else w=null;var p=w,m=hr().cm(h,a,e,t,d,p);if(m!=null&&p!=null){var j=0,b=h.length-1|0;if(j<=b)do{var y=j;j=j+1|0,p[y]&&(h[y]=m.jm(y,a))}while(j<=b)}var E=S1().en(t.km(o,o,o,o,d),a,e),C;if(E==null)C=m==null?null:m.em_1;else if((m==null?null:m.em_1)==null)C=E;else{for(var I=0,q=E.length,x=Br(q);I<q;){var A=I;x[A]=E[A]||m.em_1[A],I=I+1|0}C=x}var M=C,P;t.jk_1.wl()||M!=null?P=T4.fn(h,a,e,t,M):P=null;var T=P,O=S1().gn(t.km(o,o,o,o,d),a,e),S=I0(),F=0,N=h.length-1|0;if(F<=N)n:do{var G=F;F=F+1|0;var D=T==null?null:T.el_1;if((D==null?null:D[G])===!0)continue n;var K=h[G],U=S.t1(K),W=(U??0)+1|0;S.r2(K,W)}while(F<=N);for(var $=S.w1(),H=wm,Q=new M6(H),J=y0($,Q),Y=m1(C1(J,10)),r1=0,n1=J.j();n1.k();){var t1=n1.l(),L=r1;r1=L+1|0;var a1=z0(L),e1=B(t1.p1(),a1+1|0);Y.f(e1)}var i1=$v(Y),h1=om(n,a,e,d,gm(m)),v1=h1.qb(),p1=h1.rb(),j1=_m(n,h,a,e,t,v1.o()+1|0,T),o1=hm(n,j1,v1,p1,a,e,i1,t,T==null?null:T.gl_1,O),b1=o1.qb(),f1=o1.rb(),_1=cm(n,a,e,j1,v1,p1,b1,d,t,T),c1=dm(n,a,e,j1,v1,p1,i1,t,O),G1=t.km(a,e,o,o,d),w1=T==null?null:T.gl_1,L1;w1==null?L1=null:L1=T4.hn(t.jk_1,w1,b1);var N1=L1,x1=T==null?null:T.el_1,I1=m==null?null:m.dm_1,k1=m==null?null:m.em_1,g1=m==null?null:m.fm_1;return new tr(G1,a,e,h,j1,v1,p1,_1,c1,b1,f1,i1,N1,x1,I1,k1,g1??0,O)}function Lf(n,r){for(var t=g0().jn(r),a=V(),e=t.j();e.k();){var i=e.l();r.ak_1.r(i.eh_1)||a.f(i)}var l=a;if(r.ek_1.equals(L5())){for(var u=l,s=V(),f=u.j();f.k();){var _=f.l();_.hh_1.equals(M0())&&s.f(_)}l=s}var h=g0().kn(r),c=g0().ln(h,r);if(c!=null){for(var d=l,w=V(),k=d.j();k.k();){var p=k.l();c.r(p.eh_1)&&w.f(p)}if(l=w,l.o()<2){for(var m=g0().nn(r),j=m??h0(),b=V(),y=j.j();y.k();){var E=y.l();r.ak_1.r(E.eh_1)||b.f(E)}l=b}if(!l.m())return l}else if(r.fk_1){for(var C=l,I=V(),q=C.j();q.k();){var x=q.l();Z().mn(h,x.eh_1)&&I.f(x)}var A=I;A.o()>=2&&(l=A)}return l.o()>=2?l:H1([Z().wk_1.n(0),Z().wk_1.n(1)])}function sm(n,r,t,a,e){var i=r.on_1,l=r.pn_1,u;e.xj_1.equals(w2())?u=t*5/(a*6):u=t/a;var s=u,f=i/l,_,h,c,d;if(f>s){h=l;var w=l*s,k=L0(w);_=F1(k,1,i),c=(i-_|0)/2|0,d=0}else{_=i;var p=i/s,m=L0(p);h=F1(m,1,l),c=0,d=(l-h|0)/2|0}var j=new Int32Array(g(_,h));r.rn(j,0,_,c,d,_,h);var b=new Float32Array(g(g(t,a),3)),y=_/t,E=h/a,C=e.gk_1*255,I=e.hk_1,q=e.ik_1,x=0;if(x<a)do{var A=x;x=x+1|0;var M=F1(X1(A*E),0,h-1|0),P=M+1|0,T=X1((A+1|0)*E),O=Math.max(P,T),S=j2(O,h),F=0;if(F<t)do{var N=F;F=F+1|0;for(var G=F1(X1(N*y),0,_-1|0),D=G+1|0,K=X1((N+1|0)*y),U=Math.max(D,K),W=j2(U,_),$=new l1(0,0),H=new l1(0,0),Q=new l1(0,0),J=0,Y=(S-M|0)/6|0,r1=Math.max(1,Y),n1=(W-G|0)/6|0,t1=Math.max(1,n1),L=M;L<S;){for(var a1=g(L,_),e1=G;e1<W;){var i1=j[a1+e1|0],h1=$,v1=t8.sn(i1);$=V2(h1,C0(v1));var p1=H,j1=t8.tn(i1);H=V2(p1,C0(j1));var o1=Q,b1=t8.un(i1);Q=V2(o1,C0(b1)),J=J+1|0,e1=e1+t1|0}L=L+r1|0}var f1=G4($),_1=J,c1=f1/Math.max(1,_1),G1=G4(H),w1=J,L1=G1/Math.max(1,w1),N1=G4(Q),x1=J,I1=N1/Math.max(1,x1);c1=(c1-128)*I+128+C,L1=(L1-128)*I+128+C,I1=(I1-128)*I+128+C;var k1=.299*c1+.587*L1+.114*I1;c1=yt(k1+(c1-k1)*q,0,255),L1=yt(k1+(L1-k1)*q,0,255),I1=yt(k1+(I1-k1)*q,0,255);var g1=g(g(A,t)+N|0,3);b[g1]=c1,b[g1+1|0]=L1,b[g1+2|0]=I1}while(F<t)}while(x<a);return b}function vm(n,r,t,a,e,i){var l=r.slice(),u=new Int32Array(g(t,a)),s=i.dk_1?.58:0,f=0;if(f<a)do{var _=f;f=f+1|0;var h=0;if(h<t)do{var c=h;h=h+1|0;var d=g(_,t)+c|0,w=g(d,3),k=l[w],p=L0(k),m=F1(p,0,255),j=l[w+1|0],b=L0(j),y=F1(b,0,255),E=l[w+2|0],C=L0(E),I=F1(C,0,255),q=Z3(m,y,I),x=fm(n,q[0],q[1],q[2],e,i.ek_1);if(u[d]=x.eh_1,s>0){var A=(m-x.oh_1|0)*s,M=(y-x.ph_1|0)*s,P=(I-x.qh_1|0)*s;s7(t,a,l,A,M,P,c+1|0,_,7/16),s7(t,a,l,A,M,P,c-1|0,_+1|0,3/16),s7(t,a,l,A,M,P,c,_+1|0,5/16),s7(t,a,l,A,M,P,c+1|0,_+1|0,1/16)}}while(h<t)}while(f<a);return u}function fm(n,r,t,a,e,i){for(var l=e.n(0),u=34028235e31,s=e.j();s.k();){var f=s.l(),_=Z().vn(r,t,a,f),h;switch(i.y1_1){case 0:h=0;break;case 1:var c;switch(f.hh_1.y1_1){case 0:c=0;break;case 1:c=4.8;break;case 2:c=14.5;break;default:Fn();break}h=c;break;case 2:h=0;break;default:Fn();break}var d=h,w=_+d;w<u&&(u=w,l=f)}return l}function Ff(n,r,t,a,e,i){var l=r.slice();if(!i.m()){var u=0,s=l.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=i.t1(l[f]);_==null||(l[f]=_)}while(u<=s)}if(e<=1.5)return l;for(var h=I0(),c=0,d=l.length;c<d;){var w=l[c];c=c+1|0;var k=h.t1(w),p=(k??0)+1|0;h.r2(w,p)}for(var m=h.w1(),j=km,b=new P6(j),y=y0(m,b),E=m1(C1(y,10)),C=y.j();C.k();){var I=C.l(),q=I.p1();E.f(q)}var x=E,A=V(),M=I0(),P=x.j();n:for(;P.k();){var T=P.l(),O=Z().zk_1.t1(T),S;if(O==null)continue n;S=O;var F=S,N;r:{for(var G=A.j();G.k();){var D=G.l();if(Z().wn(F,D)<=e){N=D;break r}}N=null}var K=N;if(K!=null){var U=K.eh_1;M.r2(T,U)}else A.f(F),M.r2(T,T)}var W=0,$=l.length-1|0;if(W<=$)do{var H=W;W=W+1|0;var Q=M.t1(l[H]);Q==null||(l[H]=Q)}while(W<=$);return l}function om(n,r,t,a,e){var i;e===o?i=pm:i=e,e=i;var l=V(),u=V(),s=1;switch(a.y1_1){case 1:var f=r/16,_=Math.ceil(f),h=j0(X1(_),1),c=t/16,d=Math.ceil(c),w=j0(X1(d),1),k=Z().al_1,p=g7(),m=0;if(m<w)do{var j=m;m=m+1|0;var b=0;if(b<h)do{var y=b;b=b+1|0;var E=g(y,16),C=g(j,16),I=r-E|0,q=Math.min(16,I),x=t-C|0,A=Math.min(16,x),M=s;s=M+1|0,l.f(new K4(M,p,k,E,C,q,A,0,y,j,M0(),!0,p.sj_1,p.tj_1))}while(b<h)}while(m<w);var P=0;if(P<w)do{var T=P;P=P+1|0;var O=0;if(O<h)do{var S=O;if(O=O+1|0,(S+1|0)<h){var F=(S+1|0)*16,N=g(T,16),G=t-N|0,D=Math.min(16,G);if(D>=6){var K=D*.25,U=Math.min(4,K);u.f(new Jn(F,N+U,!1));var W=D*.75,$=Math.min(12,W);u.f(new Jn(F,N+$,!1))}else u.f(new Jn(F,N+D*.5,!1))}if((T+1|0)<w){var H=(T+1|0)*16,Q=g(S,16),J=r-Q|0,Y=Math.min(16,J);if(Y>=6){var r1=Y*.25,n1=Math.min(4,r1);u.f(new Jn(Q+n1,H,!0));var t1=Y*.75,L=Math.min(12,t1);u.f(new Jn(Q+L,H,!0))}else u.f(new Jn(Q+Y*.5,H,!0))}}while(O<h)}while(P<w);break;case 0:var a1=r/16,e1=Math.ceil(a1),i1=j0(X1(e1),1),h1=t/16,v1=Math.ceil(h1),p1=j0(X1(v1),1),j1=b5(),o1=0;if(o1<p1)do{var b1=o1;o1=o1+1|0;var f1=0;if(f1<i1)do{var _1=f1;f1=f1+1|0;var c1=g(_1,16),G1=g(b1,16),w1=s;s=w1+1|0;var L1=e(_1,b1),N1=r-c1|0,x1=Math.min(16,N1),I1=t-G1|0,k1=Math.min(16,I1);l.f(new K4(w1,j1,L1,c1,G1,x1,k1,0,_1,b1,M0(),!0,j1.sj_1,j1.tj_1))}while(f1<i1)}while(o1<p1);break;case 2:case 4:var g1=a2(a.co()),Z1=r/g1,R1=Math.ceil(Z1),z1=j0(X1(R1),1),s0=t/g1,r0=Math.ceil(s0),$1=j0(X1(r0),1),l0=g1===32?k7():A5(),J1=0;if(J1<$1)do{var a0=J1;J1=J1+1|0;var Q1=0;if(Q1<z1)do{var e0=Q1;Q1=Q1+1|0;var V1=g(e0,g1),w0=g(a0,g1),c0=s;s=c0+1|0;var k0=e(e0,a0),B0=r-V1|0,u0=Math.min(g1,B0),S0=t-w0|0,p0=Math.min(g1,S0);l.f(new K4(c0,l0,k0,V1,w0,u0,p0,0,e0,a0,M0(),!0,l0.sj_1,l0.tj_1))}while(Q1<z1)}while(J1<$1);break;case 3:break;default:Fn();break}return B(l,u)}function _m(n,r,t,a,e,i,l){l=l===o?null:l;var u={_v:i},s=V(),f=l==null?null:l.el_1,_=l==null?null:l.fl_1;if(_!=null){var h=0;if(h<a)do{var c=h;h=h+1|0;var d=0;if(d<t)n:do{var w=d;d=d+1|0;var k=g(c,t)+w|0,p=_[k],m;if(p==null)continue n;m=p;var j=m,b=Z().zk_1.t1(r[k]),y=b??Z().al_1,E=u._v;u._v=E+1|0,s.f(new K4(E,j,y,w,c,1,1,1,w/16|0,c/16|0,Z().do(j,y),Z().mn(j,y.eh_1),Z().eo(j,y),Z().fo(j,y)))}while(d<t)}while(h<a);return s}switch(e.xj_1.y1_1){case 0:case 1:var C=g0().kn(e),I=C.equals(S4()),q=0;if(q<a)do{var x=q;q=q+1|0;var A=0;if(A<t)n:do{var M=A;if(A=A+1|0,(f==null?null:f[g(x,t)+M|0])===!0)continue n;var P=r[g(x,t)+M|0],T=Z().zk_1.t1(P),O=T??Z().al_1,S=g0().go(C,O.eh_1,e),F;!S&&!I&&e.fk_1&&Z().mn(ea(),O.eh_1)?F=ea():F=C;var N=F,G=g0().go(N,O.eh_1,e),D=u._v;u._v=D+1|0,s.f(new K4(D,N,O,M,x,1,1,1,M/16|0,x/16|0,Z().do(N,O),G,Z().eo(N,O),Z().fo(N,O)))}while(A<t)}while(q<a);break;case 2:var K=f==null?null:Zw(f),U=K??Br(g(t,a)),W=e.fk_1&&e.yj_1.equals(sn()),$=e.yj_1.co();if($!=null){var H=a3(q4($,t),$),Q=H.v_1,J=H.w_1,Y=H.x_1;if(Y>0&&Q<=J||Y<0&&J<=Q)do{var r1=Q;Q=Q+Y|0;var n1=0;if(n1<a)do{var t1=n1;n1=n1+1|0,Nf(t,U,r,e,s,u,r1-1|0,t1,2,1)}while(n1<a)}while(r1!==J);var L=a3(q4($,a),$),a1=L.v_1,e1=L.w_1,i1=L.x_1;if(i1>0&&a1<=e1||i1<0&&e1<=a1)do{var h1=a1;a1=a1+i1|0;var v1=0;if(v1<t)do{var p1=v1;v1=v1+1|0,Nf(t,U,r,e,s,u,p1,h1-1|0,1,2)}while(v1<t)}while(h1!==e1)}var j1=H1([new E2(g3(),4,2),new E2(g3(),2,4),new E2(ke(),4,1),new E2(ke(),1,4),new E2(d7(),2,2),new E2($n(),2,1),new E2($n(),1,2),new E2(F6(),1,1)]),o1=0;if(o1<a)do{var b1=o1;o1=o1+1|0;var f1=0;if(f1<t)n:do{var _1=f1;if(f1=f1+1|0,U[g(b1,t)+_1|0])continue n;var c1=r[g(b1,t)+_1|0],G1=Z().zk_1.t1(c1),w1=G1??Z().al_1,L1=!1,N1=j1.j();r:for(;N1.k();){var x1=N1.l(),I1=x1.qb(),k1=x1.rb(),g1=x1.tf();if((_1+k1|0)>t||(b1+g1|0)>a)continue r;if(W){var Z1=_1/16|0,R1=((_1+k1|0)-1|0)/16|0,z1=b1/16|0,s0=((b1+g1|0)-1|0)/16|0;if(Z1!==R1||z1!==s0)continue r}if(g(k1,g1)>1&&e.fk_1&&!Z().mn(I1,w1.eh_1))continue r;var r0=!0,$1=0;if($1<g1)t:do{var l0=$1;$1=$1+1|0;var J1=0;if(J1<k1)do{var a0=J1;J1=J1+1|0;var Q1=g(b1+l0|0,t)+(_1+a0|0)|0;if(U[Q1]||r[Q1]!==c1){r0=!1;break t}}while(J1<k1)}while($1<g1);if(r0){var e0=0;if(e0<g1)do{var V1=e0;e0=e0+1|0;var w0=0;if(w0<k1)do{var c0=w0;w0=w0+1|0,U[g(b1+V1|0,t)+(_1+c0|0)|0]=!0}while(w0<k1)}while(e0<g1);var k0=Z().mn(I1,w1.eh_1),B0=u._v;u._v=B0+1|0,s.f(new K4(B0,I1,w1,_1,b1,k1,g1,1,_1/16|0,b1/16|0,Z().do(I1,w1),k0,Z().eo(I1,w1),Z().fo(I1,w1))),L1=!0;break r}}if(!L1){U[g(b1,t)+_1|0]=!0;var u0=F6(),S0=u._v;u._v=S0+1|0,s.f(new K4(S0,u0,w1,_1,b1,1,1,1,_1/16|0,b1/16|0,Z().do(u0,w1),Z().mn(u0,w1.eh_1),Z().eo(u0,w1),Z().fo(u0,w1)))}}while(f1<t)}while(o1<a);break;case 3:var p0=Wn(),v0=a-1|0;if(0<=v0)do{var f0=v0;v0=v0+-1|0;for(var b0=Mr(),m0=0;m0<t;){for(var k2=r[g(f0,t)+m0|0],Z0=Z().zk_1.t1(k2),d0=Z0??Z().al_1,R0=1;R0<4&&(m0+R0|0)<t&&r[(g(f0,t)+m0|0)+R0|0]===k2;)R0=R0+1|0;var A0=Ii(R0,1),G0=V(),U0=A0.v_1,N0=A0.w_1,P0=A0.x_1;if(P0>0&&U0<=N0||P0<0&&N0<=U0)do{var C2=U0;U0=U0+P0|0;var I2=C2,S2=Of(c3,I2);(I2===1||!e.fk_1||Z().mn(S2,d0.eh_1))&&G0.f(C2)}while(C2!==N0);var q0=G0,n2;if(e.fk_1&&f0<(a-1|0)){var D0;n:{for(var f2=q0.j();f2.k();){var T0=f2.l(),p2=m0+T0|0;if(p2===t||!p0.r(p2)){D0=T0;break n}}D0=null}var O2=D0;n2=O2??Y2(q0)}else n2=Y2(q0);var i2=n2,K0=Of(n,i2),m2=u._v;u._v=m2+1|0,s.f(new K4(m2,K0,d0,m0,f0,i2,1,1,m0/16|0,f0/16|0,Z().do(K0,d0),Z().mn(K0,d0.eh_1),Z().eo(K0,d0),Z().fo(K0,d0))),m0=m0+i2|0,m0<t&&b0.f(m0)}p0=b0}while(0<=v0);break;default:Fn();break}return s}function Of(n,r){switch(r){case 4:return me();case 3:return O6();case 2:return w7();default:return pe()}}function hm(n,r,t,a,e,i,l,u,s,f){s=s===o?null:s,f=f===o?h0():f;for(var _=I0(),h=r.j();h.k();){var c=h.l(),d=B(c.io_1,c.jo_1),w=_.t1(d),k=(w??0)+1|0;_.r2(d,k)}for(var p=t.j();p.k();){var m=p.l(),j=B(m.io_1,m.jo_1),b=_.t1(j),y=(b??0)+1|0;_.r2(j,y)}if(!a.m()){var E=B(V3(),Z().al_1),C=_.t1(E),I=(C??0)+a.o()|0;_.r2(E,I)}for(var q=f.j();q.k();){var x=q.l(),A=Z().zk_1.t1(x.wo_1),M=B(x.vo_1,A??Z().al_1),P=_.t1(M),T=(P??0)+1|0;_.r2(M,T)}for(var O=_.w1(),S=m1(C1(O,10)),F=O.j();F.k();){var N=F.l(),G=N.p1(),D=N.q1(),K=G.qb(),U=G.rb(),W=Z().eo(K,U),$=Z().fo(K,U),H=Z().do(K,U),Q=g0().go(K,U.eh_1,u),J;if(s==null)J=null;else{var Y=s.ip(K,U.eh_1);J=Math.min(D,Y)}var r1=J,n1=r1??0,t1;s==null&&!K.rj_1&&!K.equals(S4())&&(!H.equals(M0())||!Q)?t1=Z().jp(U,K):t1=null;var L=t1,a1;L==null?a1=null:a1=Z().eo(K,L);var e1=a1,i1=e1??W,h1=(W-i1)*D,v1=Math.max(0,h1),p1=W*(D-n1|0),j1=$*(D-n1|0),o1;if(K.rj_1)o1=0;else{var b1=l.t1(U.eh_1);o1=b1??0}var f1=new qn(K,U,D,H,Q,W,$,p1,j1,o1,L,v1,n1);S.f(f1)}for(var _1=S,c1=mm,G1=new Wr(c1),w1=jm(G1),L1=new Wr(w1),N1=y0(_1,L1),x1=V(),I1=N1.j();I1.k();){var k1=I1.l();k1.pg_1.rj_1||x1.f(k1)}for(var g1=0,Z1=x1.j();Z1.k();){var R1=Z1.l(),z1=g1;g1=z1+R1.wg_1}for(var s0=g1,r0=V(),$1=N1.j();$1.k();){var l0=$1.l();l0.pg_1.rj_1&&r0.f(l0)}for(var J1=0,a0=r0.j();a0.k();){var Q1=a0.l(),e0=J1;J1=e0+Q1.wg_1}for(var V1=J1,w0=s0+V1,c0=0,k0=N1.j();k0.k();){var B0=k0.l(),u0=c0;c0=u0+B0.xg_1}for(var S0=c0,p0=V(),v0=N1.j();v0.k();){var f0=v0.l();!f0.pg_1.rj_1&&f0.sg_1.equals(d2())&&p0.f(f0)}for(var b0=0,m0=p0.j();m0.k();){var k2=m0.l(),Z0=b0;b0=Z0+k2.ah_1}var d0=b0,R0;if(u.xj_1.equals(N6())){for(var A0=0,G0=r.j();G0.k();){var U0=G0.l(),N0=A0,P0=g(U0.mo_1,U0.no_1);A0=N0+Z().eo(F6(),U0.jo_1)*P0}var C2=A0,I2=C2-s0;R0=Math.max(0,I2)}else R0=0;var S2=R0,q0=r.o(),n2=Math.max(1,q0),D0;n:{var f2;if(z(r,A1)?f2=r.m():f2=!1,f2){D0=0;break n}for(var T0=0,p2=r.j();p2.k();){var O2=p2.l();O2.ro_1.equals(M0())&&(T0=T0+1|0,x4(T0))}D0=T0}var i2=D0,K0;n:{var m2;if(z(r,A1)?m2=r.m():m2=!1,m2){K0=0;break n}for(var $0=0,s4=r.j();s4.k();){var B4=s4.l();B4.ro_1.equals(X0())&&($0=$0+1|0,x4($0))}K0=$0}var a4=K0,o2;n:{var G2;if(z(r,A1)?G2=r.m():G2=!1,G2){o2=0;break n}for(var N2=0,v4=r.j();v4.k();){var O4=v4.l();O4.ro_1.equals(d2())&&(N2=N2+1|0,x4(N2))}o2=N2}var C4=o2,I4=L0(i2*100/n2),N4=L0(C4*100/n2),e4=j0((100-I4|0)-N4|0,0),W2=g(e,i),f4=Math.max(1,W2),_2=new va(w0,S0,s0,V1,d0,S2,w0/f4,((r.o()+t.o()|0)+a.o()|0)+f.o()|0,N1.o(),I4,e4,N4);return B(N1,_2)}function cm(n,r,t,a,e,i,l,u,s,f){f=f===o?null:f;for(var _=V(),h=r/16,c=Math.ceil(h),d=j0(X1(c),1),w=t/16,k=Math.ceil(w),p=j0(X1(k),1),m=Br(g(r,t)),j=0,b=a.j();b.k();){var y=b.l(),E=0,C=y.no_1;if(E<C)do{var I=E;E=E+1|0;var q=0,x=y.mo_1;if(q<x)do{var A=q;q=q+1|0;var M=g(y.lo_1+I|0,r)+(y.ko_1+A|0)|0;0<=M&&M<=(m.length-1|0)&&(m[M]&&(j=j+1|0),m[M]=!0)}while(q<x)}while(E<C)}var P=f==null?null:f.el_1,T=Id(m),O;n:{var S;if(z(T,A1)?S=T.m():S=!1,S){O=0;break n}var F=0,N=T.v_1,G=T.w_1;if(N<=G)do{var D=N;N=N+1|0;var K=D,U;m[K]?U=!1:U=(P==null?null:P[K])!==!0,U&&(F=F+1|0,x4(F))}while(D!==G);O=F}var W=O,$=W===0?ar():A7(),H=nj(),Q=W===0?"100% Stud Foundation Verified":""+W+" Unanchored Studs",J;switch(u.y1_1){case 1:J="All "+(P==null?g(r,t):a.o())+" studs seat directly onto "+e.o()+" \xD7 65803 (16\xD716) Technic frames with zero floating parts.";break;case 0:J="All "+(P==null?g(r,t):a.o())+" placed studs seat onto "+e.o()+" \xD7 91405 (16\xD716) plates"+(P!=null?", and the plate itself fills every stud left off.":".");break;case 2:J="All "+(P==null?g(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 3811 (32\xD732) baseplates.";break;case 4:J="All "+(P==null?g(r,t):a.o())+" studs seat cleanly onto "+e.o()+" \xD7 4186 (48\xD748) baseplates.";break;case 3:J="All "+t+" vertical brick courses rest on full bottom-up stud support.";break;default:Fn();break}_.f(new R4("foundation_check",$,H,Q,J,W));var Y;u.equals(sn())?Y=g(d-1|0,p)+g(p-1|0,d)|0:Y=0;var r1=Y;if(u.equals(sn())){var n1;r1===0?n1="Single 16\xD716 panel \u2014 no inter-frame Technic pins required.":n1=""+i.o()+" \xD7 Part 2780 Technic pins aligned legally to pinhole spacing (studs +4 & +12) across "+r1+" panel seams.";var t1=n1;_.f(new R4("technic_pin_check",ar(),D5(),r1===0?"Single Frame Module":"Legal Technic Pin Matrix ("+i.o()+"\xD7 2780)",t1,i.o()))}u.equals(In())&&g(d,p)>1&&_.f(new R4("plate_joint_check",ar(),D5(),""+g(d,p)+" Plates Side by Side","91405 plates don't lock to each other. Mount them on a board or in a frame, or use Smart Multi-Plate so surface plates bridge the seams."));var L=u.co();if(L!=null){var a1=j0(((r+L|0)-1|0)/L|0,1),e1=j0(((t+L|0)-1|0)/L|0,1);if(g(a1,e1)>1){var i1=0,h1=a3(q4(L,r),L),v1=h1.v_1,p1=h1.w_1,j1=h1.x_1;if(j1>0&&v1<=p1||j1<0&&p1<=v1)do{var o1=v1;v1=v1+j1|0;var b1;n:{var f1;if(z(a,A1)?f1=a.m():f1=!1,f1){b1=!1;break n}for(var _1=a.j();_1.k();){var c1=_1.l();if(c1.ko_1<o1&&(c1.ko_1+c1.mo_1|0)>o1){b1=!0;break n}}b1=!1}b1&&(i1=i1+1|0)}while(o1!==p1);var G1=a3(q4(L,t),L),w1=G1.v_1,L1=G1.w_1,N1=G1.x_1;if(N1>0&&w1<=L1||N1<0&&L1<=w1)do{var x1=w1;w1=w1+N1|0;var I1;n:{var k1;if(z(a,A1)?k1=a.m():k1=!1,k1){I1=!1;break n}for(var g1=a.j();g1.k();){var Z1=g1.l();if(Z1.lo_1<x1&&(Z1.lo_1+Z1.no_1|0)>x1){I1=!0;break n}}I1=!1}I1&&(i1=i1+1|0)}while(x1!==L1);var R1=(a1-1|0)+(e1-1|0)|0,z1;n:{var s0;if(z(a,A1)?s0=a.m():s0=!1,s0){z1=0;break n}for(var r0=0,$1=a.j();$1.k();){var l0=$1.l();((l0.ko_1/L|0)!==(((l0.ko_1+l0.mo_1|0)-1|0)/L|0)||(l0.lo_1/L|0)!==(((l0.lo_1+l0.no_1|0)-1|0)/L|0))&&(r0=r0+1|0,x4(r0))}z1=r0}var J1=z1,a0=L===32?"3811":"4186";_.f(new R4("baseplate_joint_check",i1===R1?ar():Ee(),D5(),i1===R1?""+g(a1,e1)+" Baseplates Joined on Top":""+(R1-i1|0)+" of "+R1+" Baseplate Seams Not Joined",a0+" baseplates are thin and have no tubes underneath, so nothing below can lock them together. "+(i1===R1?""+J1+" pieces on top sit across the seams and hold them.":(J1>0?"Only "+J1+" pieces on top cross a seam. ":"No piece on top crosses a seam. ")+"Use Smart Multi-Plate so 1x2 plates bridge every seam, mount the baseplates on a board, or add the frame to hold the outer edge."),R1-i1|0))}}var Q1=0;if(s.xj_1.equals(w2())){for(var e0=0,V1=Array(t);e0<t;)V1[e0]=Mr(),e0=e0+1|0;for(var w0=V1,c0=a.j();c0.k();){var k0=c0.l(),B0=k0.ko_1+k0.mo_1|0;B0<r&&w0[k0.lo_1].f(B0)}var u0=1;if(u0<r)do{var S0=u0;u0=u0+1|0;var p0=0,v0=0,f0=0;if(f0<t)do{var b0=f0;f0=f0+1|0,w0[b0].r(S0)?(p0=p0+1|0,p0>v0&&(v0=p0)):p0=0}while(f0<t);v0>=4&&(Q1=Q1+1|0)}while(u0<r);var m0=Q1===0?ar():Ee(),k2=ah(),Z0=Q1===0?"Running-Bond Interlock Verified":""+Q1+" Vertical Shear Seams",d0;Q1===0?d0="Brick courses stagger seams cleanly across all "+t+" rows with no weak vertical fault lines.":d0=""+Q1+" color boundaries create vertical seams 4+ rows tall. Enable Legal Enforcement or increase Color Tolerance to bridge seams.",_.f(new R4("seam_stagger_check",m0,k2,Z0,d0,Q1,Q1>0&&!s.fk_1,"Enforce Seam Stagger"))}else if(s.xj_1.equals(N6())&&u.equals(sn())){var R0;n:{var A0;if(z(a,A1)?A0=a.m():A0=!1,A0){R0=0;break n}for(var G0=0,U0=a.j();U0.k();){var N0=U0.l();((N0.ko_1/16|0)!==(((N0.ko_1+N0.mo_1|0)-1|0)/16|0)||(N0.lo_1/16|0)!==(((N0.lo_1+N0.no_1|0)-1|0)/16|0))&&(G0=G0+1|0,x4(G0))}R0=G0}var P0=R0;Q1=P0;var C2=P0===0?ar():Ee(),I2=ah(),S2=P0===0?"Modular Panel Seams Respected":""+P0+" Plates Cross Frame Seams",q0;P0===0?q0="Merged plates stay cleanly inside 16\xD716 Technic frame panels for easy modular assembly and wall mounting.":q0=""+P0+" plates bridge across 16\xD716 frame boundaries, preventing modular panel disassembly.",_.f(new R4("module_seam_check",C2,I2,S2,q0,P0,P0>0,"Split at Frame Seams"))}_.f(new R4("collision_check",j===0?ar():A7(),rj(),j===0?"Zero Collisions & Legal Stud Pitch":""+j+" Overlapping Elements","All parts obey strict 8.0mm stud pitch and 3.2mm plate / 9.6mm brick geometry with zero illegal plate-between-stud stress.",j));for(var n2=V(),D0=a.j();D0.k();){var f2=D0.l();f2.so_1||n2.f(f2)}var T0=n2,p2=T0.m()?ar():A7(),O2=tj(),i2;T0.m()?i2="100% Real Official Mold \xD7 Color Combos":i2=""+T0.o()+" Unproduced Mold \xD7 Color Parts";var K0=i2,m2;if(T0.m())m2="Every placed element ID & color combination exists in official production records.";else{var $0=g0().kn(s);m2="Some selected colors were never produced in "+g0().kp($0,s)+". Auto-fix substitutes legal production molds or colors."}var s4=m2,B4=T0.o(),a4=!T0.m();_.f(new R4("color_mold_legality",p2,O2,K0,s4,B4,a4,"Fix Illegal Parts"));var o2;if((f==null?null:f.gl_1)!=null)o2=h0();else{for(var G2=V(),N2=l.j();N2.k();){var v4=N2.l();!v4.pg_1.rj_1&&v4.sg_1.equals(d2())&&G2.f(v4)}o2=G2}for(var O4=o2,C4=0,I4=O4.j();I4.k();){var N4=I4.l(),e4=C4;C4=e4+N4.rg_1|0}var W2=C4;if(O4.m())_.f(new R4("rarity_ok",ar(),eh(),"High Availability \xB7 No Rare/Retired Parts","100% of elements use active Common or Uncommon official colors readily available on Pick a Brick & BrickLink.",0));else for(var f4=nn(O4,3).j();f4.k();){var _2=f4.l(),o4=_2.zg_1,Zn="rare_"+_2.qg_1.eh_1,pr=Ee(),mr=eh(),A3=_2.qg_1.fh_1+" ("+_2.rg_1+"\xD7 "+g0().lp(_2.pg_1,s)+") is Rare/Retired",Qn;o4!=null?Qn="Est. $"+q3(_2.wg_1)+" ("+q3(_2.ug_1)+"/ea). Swap to Common "+o4.fh_1+" to save ~$"+q3(_2.ah_1)+".":Qn="High secondary-market scarcity increases build cost.";var jr=Qn,Sn=o4!=null,on;o4==null?on=null:on="Swap \u2192 "+o4.fh_1;var _n=on;_.f(new R4(Zn,pr,mr,A3,jr,_2.rg_1,Sn,_n,_2.qg_1.eh_1,o4==null?null:o4.eh_1,_2.ah_1))}var D4;n:{var z4;if(z(_,A1)?z4=_.m():z4=!1,z4){D4=0;break n}for(var V4=0,hn=_.j();hn.k();){var br=hn.l();br.np_1.equals(A7())&&(V4=V4+1|0,x4(V4))}D4=V4}var i6=D4,cn;n:{var yr;if(z(_,A1)?yr=_.m():yr=!1,yr){cn=0;break n}for(var dn=0,Vn=_.j();Vn.k();){var mt=Vn.l();mt.np_1.equals(Ee())&&(dn=dn+1|0,x4(dn))}cn=dn}var l6=cn,Pa=F1((100-g(i6,25)|0)-g(l6,8)|0,20,100);return new ua(i6===0&&Q1===0,Pa,_,W2,T0.o(),Q1,i.o(),d,p)}function dm(n,r,t,a,e,i,l,u,s){s=s===o?h0():s;var f=V(),_=1,h=E0();if(!e.m()){var c=a5(n,e,i,l),d=_;_=d+1|0;var w;i.m()?w="Align "+e.o()+" foundation plate"+(e.o()>1?"s":"")+" on a flat workspace":w="Connect "+e.o()+" frames using "+i.o()+"\xD7 2780 Technic pins at marked joints",f.f(new xn(d,"Assemble Structural Backing",w,"Foundation",!0,e,i,c,Wn(),new rr(0,0,r,t))),e5(h,e)}if(u.xj_1.equals(w2()))for(var k=t<=24?2:4,p=t-1|0;p>=0;){for(var m=(p-k|0)+1|0,j=Math.max(0,m),b=V(),y=a.j();y.k();){var E=y.l(),C=E.lo_1;j<=C&&C<=p&&b.f(E)}var I=b;if(!I.m()){var q=t-p|0,x=t-j|0,A=_;_=A+1|0,f.f(new xn(A,"Brick Courses "+q+"\u2013"+x,"Press firmly to interlock running-bond seams across row "+q+" to "+x,"Rows "+q+"\u2013"+x,!1,I,h0(),a5(n,I,h0(),l),i5(h),new rr(0,j,r,(p-j|0)+1|0))),e5(h,I)}p=j-1|0}else{for(var M=r/16,P=Math.ceil(M),T=j0(X1(P),1),O=t/16,S=Math.ceil(O),F=j0(X1(S),1),N=I0(),G=a.j();G.k();){var D=G.l(),K=B(D.qo_1,D.po_1),U=N.t1(K),W;if(U==null){var $=V();N.r2(K,$),W=$}else W=U;var H=W;H.f(D)}var Q=N,J=0;if(J<F)do{var Y=J;J=J+1|0;var r1=U2(xi(65,Y)),n1=0;if(n1<T)n:do{var t1=n1;n1=n1+1|0;var L="Panel "+r1+(t1+1|0),a1=g(t1,16),e1=g(Y,16),i1=r-a1|0,h1=Math.min(16,i1),v1=t-e1|0,p1=Math.min(16,v1),j1=Q.t1(B(Y,t1)),o1=j1??h0();if(o1.m())continue n;for(var b1=I0(),f1=o1.j();f1.k();){var _1=f1.l(),c1=_1.jo_1.eh_1,G1=b1.t1(c1),w1;if(G1==null){var L1=V();b1.r2(c1,L1),w1=L1}else w1=G1;var N1=w1;N1.f(_1)}for(var x1=b1.w1(),I1=bm(l),k1=new H3(I1),g1=y0(x1,k1),Z1=g1.o()>8?3:2,R1=Pu(g1,Z1),z1=0,s0=R1.j();s0.k();){var r0=s0.l(),$1=z1;z1=$1+1|0;for(var l0=z0($1),J1=V(),a0=r0.j();a0.k();){var Q1=a0.l(),e0=Q1.q1();ln(J1,e0)}for(var V1=J1,w0=V(),c0=r0.j();c0.k();){var k0=c0.l(),B0=Z().zk_1.t1(k0.p1()),u0=B0==null?null:B0.fh_1;u0==null||w0.f(u0)}var S0=r2(w0," + "),p0=_;_=p0+1|0,f.f(new xn(p0,L+" \xB7 Pass "+(l0+1|0)+"/"+R1.o(),"Place "+V1.o()+" elements: "+S0,L,!1,V1,h0(),a5(c3,V1,h0(),l),i5(h),new rr(a1,e1,h1,p1))),e5(h,V1)}}while(n1<T)}while(J<F)}for(var v0=u.xj_1.equals(w2()),f0=I0(),b0=s.j();b0.k();){var m0=b0.l(),k2=m0.cp_1,Z0=f0.t1(k2),d0;if(Z0==null){var R0=V();f0.r2(k2,R0),d0=R0}else d0=Z0;var A0=d0;A0.f(m0)}for(var G0=f0.w1(),U0=ym,N0=new H3(U0),P0=y0(G0,N0),C2=m1(C1(P0,10)),I2=P0.j();I2.k();){for(var S2=I2.l(),q0=S2.p1(),n2=S2.q1(),D0=S1().yp(q0,v0,u.yj_1.co()!=null,!S1().xp(s)),f2=D0.qb(),T0=D0.rb(),p2=new _e(n2),O2=Ha(p2),i2=O2.w1(),K0=m1(C1(i2,10)),m2=i2.j();m2.k();){var $0=m2.l(),s4=$0.p1(),B4=$0.q1(),a4=s4.qb(),o2=s4.rb(),G2=Z().eo(a4,o2),N2=Z().fo(a4,o2),v4=new qn(a4,o2,B4,Z().do(a4,o2),Z().mn(a4,o2.eh_1),G2,N2,G2*B4,N2*B4,0);K0.f(v4)}var O4=Em,C4=new H3(O4),I4=y0(K0,C4),N4=B(q0,Bm(f2,T0,n2,I4,r,t,h));C2.f(N4)}for(var e4=C2,W2=m1(f.o()+e4.o()|0),f4=V(),_2=e4.j();_2.k();){var o4=_2.l();v0&&o4.zb_1===0&&f4.f(o4)}for(var Zn=f4.j();Zn.k();){var pr=Zn.l();W2.f(pr.ac_1(0))}W2.p(f);for(var mr=V(),A3=e4.j();A3.k();){var Qn=A3.l();v0&&Qn.zb_1===0||mr.f(Qn)}for(var jr=mr.j();jr.k();){var Sn=jr.l();W2.f(Sn.ac_1(0))}for(var on=m1(C1(W2,10)),_n=0,D4=W2.j();D4.k();){var z4=D4.l(),V4=_n;_n=V4+1|0;var hn=z0(V4),br=z4.zp_1===(hn+1|0)?z4:z4.jq(hn+1|0);on.f(br)}return on}function a5(n,r,t,a){for(var e=I0(),i=r.j();i.k();){var l=i.l(),u=B(l.io_1,l.jo_1),s=e.t1(u),f=(s??0)+1|0;e.r2(u,f)}if(!t.m()){var _=B(V3(),Z().al_1),h=e.t1(_),c=(h??0)+t.o()|0;e.r2(_,c)}for(var d=e.w1(),w=m1(C1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.p1(),j=p.q1(),b=m.qb(),y=m.rb(),E=Z().eo(b,y),C=Z().fo(b,y),I=Z().do(b,y),q=Z().mn(b,y.eh_1),x=E*j,A=C*j,M;if(b.rj_1)M=0;else{var P=a.t1(y.eh_1);M=P??0}var T=new qn(b,y,j,I,q,E,C,x,A,M);w.f(T)}var O=Cm,S=new S6(O);return y0(w,S)}function M6(n){this.kq_1=n}v(M6).ha=function(n,r){return this.kq_1(n,r)},v(M6).compare=function(n,r){return this.ha(n,r)},v(M6).h2=function(){return this.kq_1},v(M6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(M6).hashCode=function(){return q1(this.h2())};function P6(n){this.lq_1=n}v(P6).ha=function(n,r){return this.lq_1(n,r)},v(P6).compare=function(n,r){return this.ha(n,r)},v(P6).h2=function(){return this.lq_1},v(P6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(P6).hashCode=function(){return q1(this.h2())};function Wr(n){this.mq_1=n}v(Wr).ha=function(n,r){return this.mq_1(n,r)},v(Wr).compare=function(n,r){return this.ha(n,r)},v(Wr).h2=function(){return this.mq_1},v(Wr).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Wr).hashCode=function(){return q1(this.h2())};function H3(n){this.nq_1=n}v(H3).ha=function(n,r){return this.nq_1(n,r)},v(H3).compare=function(n,r){return this.ha(n,r)},v(H3).h2=function(){return this.nq_1},v(H3).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(H3).hashCode=function(){return q1(this.h2())};function S6(n){this.oq_1=n}v(S6).ha=function(n,r){return this.oq_1(n,r)},v(S6).compare=function(n,r){return this.ha(n,r)},v(S6).h2=function(){return this.oq_1},v(S6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(S6).hashCode=function(){return q1(this.h2())};function wm(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function gm(n){return function(r,t){var a=n,e;a==null?e=null:e=Z().zk_1.t1(a.pq(r,t));var i=e;return i??Z().al_1}}function s7(n,r,t,a,e,i,l,u,s){if(0<=l&&l<n&&(0<=u&&u<r)){var f=g(g(u,n)+l|0,3);t[f]=yt(t[f]+a*s,0,255),t[f+1|0]=yt(t[f+1|0]+e*s,0,255),t[f+2|0]=yt(t[f+2|0]+i*s,0,255)}}function km(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function pm(n,r){return Z().al_1}function Nf(n,r,t,a,e,i,l,u,s,f){var _=g(u,n)+l|0,h=g((u+f|0)-1|0,n)+((l+s|0)-1|0)|0;if(r[_]||r[h]||t[_]!==t[h])return X;var c=Z().zk_1.t1(t[_]),d=c??Z().al_1;if(a.fk_1&&!Z().mn($n(),d.eh_1))return X;r[_]=!0,r[h]=!0;var w=i._v;i._v=w+1|0,e.f(new K4(w,$n(),d,l,u,s,f,1,l/16|0,u/16|0,Z().do($n(),d),Z().mn($n(),d.eh_1),Z().eo($n(),d),Z().fo($n(),d)))}function mm(n,r){var t=n.pg_1.rj_1,a=r.pg_1.rj_1;return i0(t,a)}function jm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=t.wg_1,l=r.wg_1;e=i0(i,l)}return e}}function e5(n,r){for(var t=r.j();t.k();){var a=t.l(),e=a.ho_1,i=n.t1(e),l;if(i==null){var u=n.o();n.r2(e,u),l=u}else l=i}return X}function i5(n){return new sa(n,n.o())}function bm(n){return function(r,t){var a=n.t1(r.p1()),e=a??99,i=n.t1(t.p1()),l=i??99;return i0(e,l)}}function ym(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function _e(n){this.qq_1=n}v(_e).p2=function(){return this.qq_1.j()},v(_e).rq=function(n){var r=Z().zk_1.t1(n.wo_1);return B(n.vo_1,r??Z().al_1)},v(_e).q2=function(n){return this.rq(n)};function Em(n,r){var t=r.rg_1,a=n.rg_1;return i0(t,a)}function Bm(n,r,t,a,e,i,l){return function(u){return new xn(u,n,r+" ("+t.o()+" parts)","Frame",!0,h0(),h0(),a,i5(l),new rr(0,0,e,i))}}function Cm(n,r){var t=r.rg_1,a=n.rg_1;return i0(t,a)}function ra(){}v(ra).sq=function(n,r){if(r.jk_1.wl())return T4.sq(n,r);var t=F1(r.uj_1,16,1024),a=F1(r.vj_1,16,1024),e=Lf(this,r),i=sm(this,n,t,a,r),l=vm(this,i,t,a,e,r),u=Ff(this,l,t,a,r.ck_1,r.bk_1);return this.uq(l4.tq(u,t,a,r.jk_1.vl_1),r.km(t,a))},v(ra).vq=function(n){return Lf(this,n)},v(ra).wq=function(n,r,t,a){return Ff(this,n,r,t,a.ck_1,a.bk_1)},v(ra).uq=function(n,r){return um(this,n,T4.xq(r))};var c3;function $I(){return c3}var Df;function he(){if(Df)return X;Df=!0,zf=new v7("REBRICKABLE",0,"Rebrickable","Direct import for Rebrickable Custom Lists & Multi-Buy","rebrickable","Part, Color (RB ID), Quantity, Is Spare"),Gf=new v7("BRICKLINK_BRICKOWL",1,"BrickLink / BrickOwl","Detailed catalog CSV with BrickLink color IDs & market pricing","bricklink_brickowl","Item Type, Part #, Color ID, Color Name, Qty, Condition, Price"),Wf=new v7("PICK_A_BRICK",2,"Pick a Brick (PAB)","Design IDs, color names, availability & Pick a Brick estimates","pick_a_brick","Design ID, Part Name, Color Name, Qty, Availability, Unit USD")}var zf,Gf,Wf;function Im(){return he(),[Xf(),qm(),Hf()]}function l5(){return he(),u5==null&&(u5=j4(Im())),u5}var u5;function v7(n,r,t,a,e,i){U1.call(this,n,r),this.ar_1=t,this.br_1=a,this.cr_1=e,this.dr_1=i}function Uf(n,r,t){return g0().kp(r,t.li_1)}function K3(n,r){var t;return o3(r,44)||o3(r,34)||o3(r,10)||o3(r,13)?t='"'+b6(r,'"','""')+'"':t=r,t}function Hn(){s5=this,this.ch_1=ee([B(1,15),B(11,0),B(86,71),B(85,72),B(5,4),B(3,14),B(7,1),B(6,2),B(4,25),B(2,19),B(88,70),B(34,27),B(156,322),B(63,272),B(59,320),B(69,28),B(80,288),B(110,191),B(150,84),B(120,308),B(42,73),B(71,26),B(104,29),B(89,85),B(39,3),B(220,1050),B(153,321),B(105,212),B(103,226),B(48,378),B(55,379),B(155,326),B(154,31),B(157,30),B(152,323),B(28,92),B(90,78),B(36,10),B(115,297),B(95,179),B(68,484),B(47,5),B(54,373),B(72,313),B(25,12),B(73,112),B(21,334),B(99,151),B(77,1103),B(65,82),B(49,503),B(10,8),B(9,7),B(236,1062),B(158,158),B(67,80),B(167,1136),B(241,1089)])}v(Hn).er=function(n){var r=this.ch_1.t1(n),t=r??H0().hr(n);return t??n},v(Hn).dh=function(n,r){return n.equals(S4())?g0().lp(n,r):this.ir(n)},v(Hn).jr=function(n,r){var t;if(n.equals(S4())){var a=g0().pr(r),e=a==null?null:a.qr_1;t=e??"3024"}else{var i=J2().or(n);t=i??n.jj_1}return t},v(Hn).ir=function(n){return n.equals(Q3())?"3070":n.jj_1},v(Hn).ur=function(n,r){return"studcraft_"+n.mi_1+"x"+n.ni_1+"_"+r.cr_1+".csv"},v(Hn).gi=function(n,r){if(r.m())return n.ui_1;for(var t=n.ui_1,a=V(),e=t.j();e.k();){var i=e.l();r.r(i.vr())||a.f(i)}return a},v(Hn).wr=function(n,r,t,a){var e=this.gi(n,t),i=L2();switch(r.y1_1){case 0:var l="Part,Color,Quantity,Is Spare";i.s6(l).t6(10);for(var u=e.j();u.k();){var s=u.l(),f=this.er(s.qg_1.eh_1),_=r2(H1([K3(this,this.jr(s.pg_1,n.li_1)),f.toString(),s.rg_1.toString(),"False"]),",");i.s6(_).t6(10)}break;case 1:var h="Item Type,Part Number,Part Name,BrickLink Color ID,Color Name,Quantity,Condition,Availability,Est BL Unit USD,Est BL Total USD";i.s6(h).t6(10);for(var c=e.j();c.k();){var d=c.l(),w=r2(H1(["P",K3(this,this.dh(d.pg_1,n.li_1)),K3(this,Uf(this,d.pg_1,n)),d.qg_1.eh_1.toString(),K3(this,H0().xr(d.qg_1)),d.rg_1.toString(),a.yh_1,K3(this,d.sg_1.bs_1),q3(d.vg_1),q3(d.xg_1)]),",");i.s6(w).t6(10)}break;case 2:var k="Design ID,Part Name,Color ID,Color Name,Quantity,Availability,Est PAB Unit USD,Est PAB Total USD";i.s6(k).t6(10);for(var p=e.j();p.k();){var m=p.l(),j=r2(H1([K3(this,this.dh(m.pg_1,n.li_1)),K3(this,Uf(this,m.pg_1,n)),m.qg_1.eh_1.toString(),K3(this,m.qg_1.fh_1),m.rg_1.toString(),K3(this,m.sg_1.as_1),q3(m.ug_1),q3(m.wg_1)]),",");i.s6(j).t6(10)}break;default:Fn();break}return i.toString()},v(Hn).dj=function(n,r,t,a,e){return t=t===o?Wn():t,a=a===o?fa():a,e===o?this.wr(n,r,t,a):e.wr.call(this,n,r,t,a)},v(Hn).cs=function(n){var r=L2(),t="StudCraft Brick Mosaic Build Spec";r.s6(t).t6(10);var a="Dimensions: "+n.mi_1+" x "+n.ni_1+" studs";r.s6(a).t6(10);var e="Style: "+n.li_1.xj_1.fs_1;r.s6(e).t6(10);var i="Backing: "+n.li_1.yj_1.zn_1;r.s6(i).t6(10);var l="Engineering Legality: "+(n.si_1.js_1?"100% LEGAL":"Needs Review")+" ("+n.si_1.ks_1+"/100)";r.s6(l).t6(10);var u="Total Pieces: "+n.vi_1.rk_1+" ("+n.vi_1.sk_1+" unique lots)";r.s6(u).t6(10);var s="Estimated Cost (Pick a Brick New): $"+q3(n.vi_1.kk_1);r.s6(s).t6(10);var f="Estimated Cost (BrickLink Market): $"+q3(n.vi_1.lk_1);r.s6(f).t6(10),r.t6(10);var _="PARTS LIST (Part # | Color | Qty | Est. PAB)";r.s6(_).t6(10);for(var h=n.ui_1.j();h.k();){var c=h.l(),d="- "+this.dh(c.pg_1,n.li_1)+" ("+g0().ss(c.pg_1,n.li_1)+") | "+c.qg_1.fh_1+" | x"+c.rg_1+" | $"+q3(c.wg_1)+" ["+c.sg_1.bs_1+"]";r.s6(d).t6(10)}return r.toString()};var s5;function $3(){return s5==null&&new Hn,s5}function Xf(){return he(),zf}function qm(){return he(),Gf}function Hf(){return he(),Wf}function f7(n,r){var t=en("(\\d+(?:\\.\\d+)?)").g9(r),a=t==null?null:t.q1(),e=a==null?null:Iv(a);return e??0}function J3(n){this.ts_1=n}v(J3).ha=function(n,r){return this.ts_1(n,r)},v(J3).compare=function(n,r){return this.ha(n,r)},v(J3).h2=function(){return this.ts_1},v(J3).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(J3).hashCode=function(){return q1(this.h2())};function Y3(n){this.us_1=n}v(Y3).ha=function(n,r){return this.us_1(n,r)},v(Y3).compare=function(n,r){return this.ha(n,r)},v(Y3).h2=function(){return this.us_1},v(Y3).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Y3).hashCode=function(){return q1(this.h2())};function xm(n,r){var t=J0(n,"flash")&&!J0(n,"lite")?0:J0(n,"flash")?1:2,a=J0(r,"flash")&&!J0(r,"lite")?0:J0(r,"flash")?1:2;return i0(t,a)}function Am(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=J0(r,"preview")||J0(r,"exp")?1:0,l=J0(t,"preview")||J0(t,"exp")?1:0;e=i0(i,l)}return e}}function Mm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=f7(d3(),t),l=f7(d3(),r);e=i0(i,l)}return e}}function Pm(n,r){var t=J0(n,"preview")?1:0,a=J0(r,"preview")?1:0;return i0(t,a)}function Sm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=f7(d3(),t),l=f7(d3(),r);e=i0(i,l)}return e}}function Rm(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=J0(r,"flash")?0:1,l=J0(t,"flash")?0:1;e=i0(i,l)}return e}}function R6(){v5=this,this.vs_1=H1(["image","tts","live","audio","embedding","robotics","computer","native","aqa","veo"])}v(R6).ws=function(n,r){for(var t=u6(n),a=V(),e=t.j();e.k();){var i=e.l(),l;if(i!==r&&v3(i,"gemini")){var u=d3().vs_1,s;n:{var f;if(z(u,A1)?f=u.m():f=!1,f){s=!0;break n}for(var _=u.j();_.k();){var h=_.l();if(J0(i,h)){s=!1;break n}}s=!0}l=s}else l=!1;l&&a.f(i)}for(var c=V(),d=a.j();d.k();){var w=d.l();(J0(w,"flash")||J0(w,"pro"))&&c.f(w)}var k=c,p=xm,m=new J3(p),j=Am(m),b=new J3(j),y=Mm(b),E=new J3(y),C=y0(k,E);return nn(Z2(n4(r),C),4)},v(R6).xs=function(n){for(var r=u6(n),t=V(),a=r.j();a.k();){var e=a.l();v3(e,"gemini")&&J0(e,"image")&&t.f(e)}var i=t,l=Pm,u=new Y3(l),s=Sm(u),f=new Y3(s),_=Rm(f),h=new Y3(_);return nn(y0(i,h),3)},v(R6).ys=function(n,r){var t;switch(n){case 404:case 408:case 429:case 500:case 502:case 503:case 504:t=!0;break;case 400:var a=r.toLowerCase();t=!J0(a,"api key");break;default:t=!1;break}return t},v(R6).zs=function(n){var r=en("^gemini-(\\d+)(?:\\.(\\d+))?").g9(n),t;if(r==null)return null;t=r;var a=t,e=qv(a.fa().n(1)),i=V0(a.fa().n(2)),l=i??0;return e>=3?'{"thinkingLevel":"low"}':e===2&&l===5&&J0(n,"flash")?'{"thinkingBudget":0}':e===2&&l===5?'{"thinkingBudget":128}':null},v(R6).at=function(n,r){if(n!==429&&n!==503&&n!==500||n===429&&Lr("per[ _-]?day|free_tier|limit: 0",Fr()).e9(r))return null;var t=en('"retryDelay"\\s*:\\s*"(\\d+(?:\\.\\d+)?)s"').g9(r),a=t==null?null:t.fa(),e=a==null?null:a.n(1),i=e==null?null:Iv(e),l=v8((i??(n===429?10:4))*1e3),u=V2(l,C0(500)),s;return S3(u,new l1(4e4,0))<=0?s=u:s=null,s};var v5;function d3(){return v5==null&&new R6,v5}function f5(){o5=this,this.bt_1="image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo",this.ct_1=Lr("^(how|what|why|which|where|when|who|is|are|do|does|did|should|can i|could i)\\b",Fr()),this.dt_1=Lr("^(please\\s+)?(draw|paint|sketch|illustrate|imagine)\\b",Fr()),this.et_1=Lr("\\b(create|make|generate|design|render)\\b(?:\\s+\\w+){0,2}?\\s+(?:a|an|new|some)\\s+(?:[\\w-]+\\s+){0,3}?(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)\\b",Fr()),this.ft_1=Lr("^(?:please\\s+)?(?:create|make|generate|design|render)(?:\\s+(?:me|us))?\\s+(?:a|an|some)\\s+(.+)$",Fr()),this.gt_1=Lr("\\b(list|plan|guide|cart|csv|note|notes|summary|budget|table|backup|copy|export|report|schedule|comparison|estimate|order|wishlist)\\b",Fr()),this.ht_1=Lr("\\b(create|generate)\\s+(image|picture|pic|photo|mosaic|artwork|illustration|portrait|drawing|painting|logo)s?\\b",Fr())}v(f5).it=function(n){var r=u1(b4(T2(n)?n:d1()));if(B1(r)===0)return!1;var t=v3(r,"can you",!0)||v3(r,"could you",!0);if(!t&&this.ct_1.e9(r))return!1;var a=Lr("^(can|could) you\\s+",Fr()).h9(r,""),e=this.ft_1.g9(a),i=e==null?null:e.fa(),l=i==null?null:i.n(1);return this.dt_1.e9(a)||l!=null&&!this.gt_1.e9(l)||this.et_1.e9(a)||this.ht_1.e9(a)};var o5;function Tm(){return o5==null&&new f5,o5}var Kf;function ce(){if(Kf)return X;Kf=!0,$f=new o7("COMMON",0,"Common \xB7 Pick a Brick","Common"),Jf=new o7("UNCOMMON",1,"Uncommon \xB7 Standard","Uncommon"),Yf=new o7("RARE_RETIRED",2,"Rare / Retired","Rare")}var $f,Jf,Yf;function Lm(){return ce(),[M0(),X0(),d2()]}function Fm(){return ce(),_5==null&&(_5=j4(Lm())),_5}var _5;function o7(n,r,t,a){U1.call(this,n,r),this.as_1=t,this.bs_1=a}function T1(n,r,t,a,e,i,l,u,s,f){this.eh_1=n,this.fh_1=r,this.gh_1=t,this.hh_1=a,this.ih_1=e,this.jh_1=i,this.kh_1=l,this.lh_1=u,this.mh_1=s,this.nh_1=f,this.oh_1=tn(Bt(za(this.gh_1,16),new l1(255,0))),this.ph_1=tn(Bt(za(this.gh_1,8),new l1(255,0))),this.qh_1=tn(Bt(this.gh_1,new l1(255,0)));var _=Z3(this.oh_1,this.ph_1,this.qh_1);this.rh_1=_[0],this.sh_1=_[1],this.th_1=_[2]}v(T1).toString=function(){return"BrickColor(id="+this.eh_1+", officialName="+this.fh_1+", hex="+this.gh_1.toString()+", tier="+this.hh_1.toString()+", priceMultiplier="+this.ih_1+", inArtMosaicSets="+this.jh_1+", inClassic1978="+this.kh_1+", inMonochrome="+this.lh_1+", inEarthBotanical="+this.mh_1+", inPopArt="+this.nh_1+")"},v(T1).hashCode=function(){var n=this.eh_1;return n=g(n,31)+b2(this.fh_1)|0,n=g(n,31)+this.gh_1.hashCode()|0,n=g(n,31)+this.hh_1.hashCode()|0,n=g(n,31)+t2(this.ih_1)|0,n=g(n,31)+x2(this.jh_1)|0,n=g(n,31)+x2(this.kh_1)|0,n=g(n,31)+x2(this.lh_1)|0,n=g(n,31)+x2(this.mh_1)|0,n=g(n,31)+x2(this.nh_1)|0,n},v(T1).equals=function(n){return this===n?!0:!(!(n instanceof T1)||this.eh_1!==n.eh_1||this.fh_1!==n.fh_1||!an(this.gh_1,n.gh_1)||!this.hh_1.equals(n.hh_1)||!s1(this.ih_1,n.ih_1)||this.jh_1!==n.jh_1||this.kh_1!==n.kh_1||this.lh_1!==n.lh_1||this.mh_1!==n.mh_1||this.nh_1!==n.nh_1)};var Zf;function Kn(){if(Zf)return X;Zf=!0,Qf=new w3("OFFICIAL_ACTIVE",0,"Official Active","All current production brick colors"),Vf=new w3("ART_MOSAIC_DOTS",1,"Art Mosaic Chart","Official 1x1 art mosaic palette"),no=new w3("PICK_A_BRICK_COMMON",2,"Pick a Brick Common","Lowest cost, widely stocked colors"),ro=new w3("FULL_ARCHIVE_WITH_RARE",3,"Full Archive + Rare","Includes retired collector hues"),to=new w3("CLASSIC_RETRO",4,"Classic Retro","Iconic bold primary brick colors"),ao=new w3("MONOCHROME_STUDIO",5,"Monochrome Studio","High-contrast grayscale & silver"),eo=new w3("EARTH_BOTANICAL",6,"Earth & Botanical","Warm naturals, olive, sand & coral"),io=new w3("POP_ART_VIBRANT",7,"Pop Art Vibrant","Punchy graphic poster hues"),lo=new w3("REBRICKABLE_PART",8,"Every color for this part","All colors Rebrickable lists for the stud part (import a catalog in Settings)")}var Qf,Vf,no,ro,to,ao,eo,io,lo;function Om(){return Kn(),[aa(),Um(),Xm(),h7(),Hm(),Km(),$m(),Jm(),E_()]}function T6(){return Kn(),h5==null&&(h5=j4(Om())),h5}var h5;function w3(n,r,t,a){U1.call(this,n,r),this.lt_1=t,this.mt_1=a}var uo;function K1(){if(uo)return X;uo=!0,so=new Y1("ROUND_TILE_1X1",0,"98138","Tile, Round 1x1","1x1 Rd Tile",1,1,1,!1,!0,!1,.05,.03),vo=new Y1("ROUND_PLATE_1X1",1,"4073","Plate, Round 1x1","1x1 Rd Plate",1,1,1,!0,!0,!1,.05,.03),fo=new Y1("PLATE_1X1",2,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!1,.06,.04),oo=new Y1("TILE_1X1",3,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!1,.07,.05),_o=new Y1("PLATE_1X2",4,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!1,.07,.05),ho=new Y1("PLATE_2X2",5,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!1,.09,.06),co=new Y1("PLATE_1X4",6,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!1,.11,.07),wo=new Y1("PLATE_2X4",7,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!1,.17,.11),go=new Y1("BRICK_1X1",8,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!1,.08,.05),ko=new Y1("BRICK_1X2",9,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!1,.11,.07),po=new Y1("BRICK_1X3",10,"3622","Brick 1x3","1x3 Brick",3,1,3,!0,!1,!1,.14,.09),mo=new Y1("BRICK_1X4",11,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!1,.17,.11),jo=new Y1("PLATE_16X16",12,"91405","Plate 16x16","16x16 Plate",16,16,1,!0,!1,!0,4.49,2.95),bo=new Y1("TECHNIC_FRAME_16X16",13,"65803","Technic Mosaic Frame 16x16","16x16 Frame",16,16,4,!0,!1,!0,3.85,3.25),yo=new Y1("BASEPLATE_32X32",14,"3811","Baseplate 32x32","32x32 Base",32,32,1,!0,!1,!0,7.99,6.45),Eo=new Y1("TECHNIC_PIN",15,"2780","Technic Pin w/ Friction","Technic Pin",1,1,1,!1,!0,!0,.04,.02),Bo=new Y1("FRAME_PLATE_2X16",16,"4282","Plate 2x16","2x16 Plate",16,2,1,!0,!1,!0,.62,.4),Co=new Y1("FRAME_PLATE_2X12",17,"2445","Plate 2x12","2x12 Plate",12,2,1,!0,!1,!0,.45,.25),Io=new Y1("FRAME_PLATE_2X8",18,"3034","Plate 2x8","2x8 Plate",8,2,1,!0,!1,!0,.26,.12),qo=new Y1("FRAME_PLATE_2X6",19,"3795","Plate 2x6","2x6 Plate",6,2,1,!0,!1,!0,.2,.08),xo=new Y1("FRAME_PLATE_2X4",20,"3020","Plate 2x4","2x4 Plate",4,2,1,!0,!1,!0,.17,.06),Ao=new Y1("FRAME_PLATE_3X3",21,"11212","Plate 3x3","3x3 Plate",3,3,1,!0,!1,!0,.2,.1),Mo=new Y1("FRAME_BRICK_1X8",22,"3008","Brick 1x8","1x8 Brick",8,1,3,!0,!1,!0,.3,.15),Po=new Y1("FRAME_BRICK_1X6",23,"3009","Brick 1x6","1x6 Brick",6,1,3,!0,!1,!0,.24,.12),So=new Y1("FRAME_BRICK_1X4",24,"3010","Brick 1x4","1x4 Brick",4,1,3,!0,!1,!0,.17,.08),Ro=new Y1("FRAME_BRICK_1X2",25,"3004","Brick 1x2","1x2 Brick",2,1,3,!0,!1,!0,.11,.05),To=new Y1("FRAME_BRICK_1X1",26,"3005","Brick 1x1","1x1 Brick",1,1,3,!0,!1,!0,.08,.04),Lo=new Y1("FRAME_BRICK_CORNER",27,"2357","Brick 2x2 Corner","2x2 Corner Brick",2,2,3,!0,!1,!0,.2,.1),Fo=new Y1("FRAME_TILE_1X8",28,"4162","Tile 1x8","1x8 Tile",8,1,1,!1,!1,!0,.3,.16),Oo=new Y1("FRAME_TILE_1X6",29,"6636","Tile 1x6","1x6 Tile",6,1,1,!1,!1,!0,.24,.12),No=new Y1("FRAME_TILE_1X4",30,"2431","Tile 1x4","1x4 Tile",4,1,1,!1,!1,!0,.17,.08),Do=new Y1("FRAME_TILE_1X2",31,"3069b","Tile 1x2","1x2 Tile",2,1,1,!1,!1,!0,.09,.04),zo=new Y1("FRAME_TILE_1X1",32,"3070b","Tile 1x1","1x1 Tile",1,1,1,!1,!1,!0,.07,.04),Go=new Y1("FRAME_TILE_CORNER",33,"14719","Tile 2x2 Corner","2x2 Corner Tile",2,2,1,!1,!1,!0,.17,.1),Wo=new Y1("CUSTOM_1X1",34,"custom","Rebrickable 1x1 element","1x1 Element",1,1,1,!0,!1,!1,.07,.05),Uo=new Y1("BASEPLATE_48X48",35,"4186","Baseplate 48x48","48x48 Base",48,48,1,!0,!1,!0,15.99,12),Xo=new Y1("FRAME_PLATE_2X3",36,"3021","Plate 2x3","2x3 Plate",3,2,1,!0,!1,!0,.13,.05),Ho=new Y1("FRAME_PLATE_2X2",37,"3022","Plate 2x2","2x2 Plate",2,2,1,!0,!1,!0,.1,.04),Ko=new Y1("FRAME_PLATE_1X8",38,"3460","Plate 1x8","1x8 Plate",8,1,1,!0,!1,!0,.17,.07),$o=new Y1("FRAME_PLATE_1X6",39,"3666","Plate 1x6","1x6 Plate",6,1,1,!0,!1,!0,.13,.05),Jo=new Y1("FRAME_PLATE_1X4",40,"3710","Plate 1x4","1x4 Plate",4,1,1,!0,!1,!0,.1,.04),Yo=new Y1("FRAME_PLATE_1X2",41,"3023","Plate 1x2","1x2 Plate",2,1,1,!0,!1,!0,.07,.02),Zo=new Y1("FRAME_PLATE_1X1",42,"3024","Plate 1x1","1x1 Plate",1,1,1,!0,!1,!0,.07,.02),Qo=new Y1("FRAME_PLATE_CORNER",43,"2420","Plate 2x2 Corner","2x2 Corner Plate",2,2,1,!0,!1,!0,.1,.04),Vo=new Y1("FRAME_BRICK_2X2",44,"3003","Brick 2x2","2x2 Brick",2,2,3,!0,!1,!0,.17,.06),n_=new Y1("FRAME_TECHNIC_PLATE_2X8",45,"3738","Technic Plate 2x8 with Holes","2x8 Technic Plate",8,2,1,!0,!1,!0,.4,.2),r_=new Y1("FRAME_TECHNIC_BRICK_1X8",46,"3702","Technic Brick 1x8 with Holes","1x8 Technic Brick",8,1,3,!0,!1,!0,.45,.25),t_=new Y1("FRAME_PIN_LONG",47,"6558","Technic Pin Long with Friction","3L Technic Pin",1,1,1,!1,!0,!0,.06,.03),a_=new Y1("FRAME_HANGER",48,"67139","Technic Pin Connector Block 1x3x5 with Cutout (Wall Hanger)","Wall Hanger",5,3,2,!1,!1,!0,.45,.3),e_=new Y1("FRAME_BEAM_3",49,"32523","Technic Liftarm Thick 1x3","1x3 Beam",3,1,2,!1,!1,!0,.1,.04),i_=new Y1("FRAME_BEAM_5",50,"32316","Technic Liftarm Thick 1x5","1x5 Beam",5,1,2,!1,!1,!0,.14,.06)}var so,vo,fo,oo,_o,ho,co,wo,go,ko,po,mo,jo,bo,yo,Eo,Bo,Co,Io,qo,xo,Ao,Mo,Po,So,Ro,To,Lo,Fo,Oo,No,Do,zo,Go,Wo,Uo,Xo,Ho,Ko,$o,Jo,Yo,Zo,Qo,Vo,n_,r_,t_,a_,e_,i_;function Nm(){return K1(),[c7(),ea(),F6(),Q3(),$n(),d7(),ke(),g3(),pe(),w7(),O6(),me(),b5(),g7(),k7(),V3(),y5(),E5(),p7(),je(),B_(),C_(),m7(),B5(),I_(),q_(),C5(),j7(),I5(),q5(),x5(),b7(),x_(),ia(),S4(),A5(),M5(),y7(),P5(),S5(),A_(),M_(),P_(),S_(),R_(),Ym(),E7(),B7(),T_(),L_(),F_()]}function l_(){return K1(),c5==null&&(c5=j4(Nm())),c5}var c5;function Y1(n,r,t,a,e,i,l,u,s,f,_,h,c){U1.call(this,n,r),this.jj_1=t,this.kj_1=a,this.lj_1=e,this.mj_1=i,this.nj_1=l,this.oj_1=u,this.pj_1=s,this.qj_1=f,this.rj_1=_,this.sj_1=h,this.tj_1=c}var u_;function ta(){if(u_)return X;u_=!0,s_=new we("ROUND_TILES_ART",0,"1x1 Round Tiles","Round Tiles","Smooth official Art mosaic finish using 98138 round tiles",c7()),v_=new we("ROUND_PLATES_STUDS",1,"1x1 Round Plates","Round Studs","Classic studded texture using 4073 round plates",ea()),f_=new we("OPTIMIZED_MULTI_PLATE",2,"Smart Multi-Plate","Multi-Plate","Merges 1x2, 2x2, 1x4 & 2x4 plates to lower cost and add stiffness",F6()),o_=new we("STACKED_BRICK_WALL",3,"Stacked Brick Wall","Brick Wall","Side-view interlocked 1x1\u20131x4 bricks with running-bond seams",pe())}var s_,v_,f_,o_;function Dm(){return ta(),[nr(),R5(),N6(),w2()]}function de(){return ta(),d5==null&&(d5=j4(Dm())),d5}var d5;function we(n,r,t,a,e,i){U1.call(this,n,r),this.fs_1=t,this.gs_1=a,this.hs_1=e,this.is_1=i}var __;function Ur(){if(__)return X;__=!0,h_=new L6("PLATES_16X16",0,"16x16 Plates (91405)","16x16 Plates","Standard 91405 plates in a color you choose; matching studs can be left off"),c_=new L6("TECHNIC_FRAMES_16X16",1,"16x16 Technic Frames","16x16 Frames","Modular 65803 frames joined legally with 2780 Technic pins"),d_=new L6("BASEPLATES_32X32",2,"32x32 Baseplates","32x32 Base","Thin 3811 baseplates. Sizes go in whole baseplates (32 studs); nothing locks them from below"),w_=new L6("SELF_SUPPORTING_WALL",3,"Interlocked Wall","Brick Wall","Self-supporting vertical running-bond brick courses"),g_=new L6("BASEPLATES_48X48",4,"48x48 Baseplates","48x48 Base","Thin 4186 baseplates. Sizes go in whole baseplates (48 studs); nothing locks them from below"),w5==null&&new k_}var h_,c_,d_,w_,g_;function k_(){w5=this,this.nt_1=H1([In(),sn(),T5(),O_(),be()])}var w5;function zm(){return Ur(),w5}function Gm(){return Ur(),[In(),sn(),T5(),be(),O_()]}function p_(){return Ur(),g5==null&&(g5=j4(Gm())),g5}var g5;function L6(n,r,t,a,e){U1.call(this,n,r),this.zn_1=t,this.ao_1=a,this.bo_1=e}v(L6).co=function(){switch(this.y1_1){case 2:return 32;case 4:return 48;default:return null}};var m_;function ge(){if(m_)return X;m_=!0,j_=new _7("COMMON_ONLY",0,"Common Only","Common","Only active Pick a Brick colors \u2014 lowest price & easiest sourcing"),b_=new _7("PREFER_COMMON",1,"Balanced","Balanced","Prioritizes common parts; uses uncommon hues only when needed"),y_=new _7("ALLOW_RARE",2,"Exact + Collector","All Colors","Allows rare & retired colors for max accuracy; flags price spikes")}var j_,b_,y_;function Wm(){return ge(),[L5(),C7(),I7()]}function k5(){return ge(),p5==null&&(p5=j4(Wm())),p5}var p5;function _7(n,r,t,a,e){U1.call(this,n,r),this.qt_1=t,this.rt_1=a,this.st_1=e}function Cn(){m5=this,this.wk_1=H1([new T1(1,"White",new l1(-723724,0),M0(),1,!0,!0,!0,!0,!0),new T1(11,"Black",new l1(-14996940,0),M0(),1,!0,!0,!0,!0,!0),new T1(86,"Light Bluish Gray",new l1(-6249047,0),M0(),1,!0,!0,!0,!1,!1),new T1(85,"Dark Bluish Gray",new l1(-9671064,0),M0(),1.05,!0,!0,!0,!1,!1),new T1(5,"Bright Red",new l1(-3597815,0),M0(),1,!0,!0,!1,!1,!0),new T1(3,"Bright Yellow",new l1(-864969,0),M0(),1,!0,!0,!1,!1,!0),new T1(7,"Bright Blue",new l1(-16755265,0),M0(),1,!0,!0,!1,!1,!0),new T1(6,"Bright Green",new l1(-14452671,0),M0(),1.05,!0,!0,!1,!0,!1),new T1(4,"Bright Orange",new l1(-95720,0),M0(),1.1,!0,!1,!1,!1,!0),new T1(2,"Tan",new l1(-1782370,0),M0(),1.05,!0,!1,!1,!0,!1),new T1(88,"Reddish Brown",new l1(-10999278,0),M0(),1.05,!0,!1,!1,!0,!1),new T1(34,"Lime",new l1(-4462325,0),M0(),1.1,!0,!1,!1,!0,!0),new T1(156,"Medium Azure",new l1(-13193537,0),M0(),1.15,!0,!1,!1,!1,!0),new T1(63,"Dark Blue",new l1(-16108445,0),M0(),1.15,!0,!1,!1,!1,!0),new T1(59,"Dark Red",new l1(-9302513,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(69,"Dark Tan",new l1(-6976909,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(80,"Dark Green",new l1(-15186382,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(110,"Bright Light Orange",new l1(-476355,0),M0(),1.15,!0,!1,!1,!0,!0),new T1(150,"Medium Nougat",new l1(-3379158,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(120,"Dark Brown",new l1(-13295360,0),M0(),1.15,!0,!1,!1,!0,!1),new T1(42,"Medium Blue",new l1(-10841125,0),M0(),1.15,!0,!1,!1,!1,!0),new T1(71,"Magenta",new l1(-7194248,0),M0(),1.2,!0,!1,!1,!1,!0),new T1(104,"Bright Pink",new l1(-1790520,0),M0(),1.2,!0,!1,!1,!1,!0),new T1(89,"Dark Purple",new l1(-12634479,0),M0(),1.2,!0,!1,!1,!1,!0),new T1(39,"Dark Turquoise",new l1(-16740453,0),X0(),1.75,!0,!1,!1,!0,!0),new T1(220,"Coral",new l1(-38513,0),X0(),1.8,!0,!1,!1,!0,!0),new T1(153,"Dark Azure",new l1(-16282679,0),X0(),1.6,!0,!1,!1,!1,!0),new T1(105,"Bright Light Blue",new l1(-6306839,0),X0(),1.65,!0,!1,!1,!1,!0),new T1(103,"Bright Light Yellow",new l1(-4038,0),X0(),1.65,!0,!1,!1,!1,!0),new T1(48,"Sand Green",new l1(-6243156,0),X0(),1.85,!0,!1,!1,!0,!1),new T1(55,"Sand Blue",new l1(-10455903,0),X0(),1.85,!0,!1,!1,!0,!1),new T1(155,"Olive Green",new l1(-6579622,0),X0(),1.8,!0,!1,!1,!0,!1),new T1(154,"Lavender",new l1(-1976851,0),X0(),1.75,!0,!1,!1,!1,!0),new T1(157,"Medium Lavender",new l1(-5474118,0),X0(),1.75,!0,!1,!1,!1,!0),new T1(152,"Light Aqua",new l1(-5389376,0),X0(),1.8,!0,!1,!1,!0,!1),new T1(28,"Nougat",new l1(-3108504,0),X0(),1.85,!0,!1,!1,!0,!1),new T1(90,"Light Nougat",new l1(-600141,0),X0(),1.9,!0,!1,!1,!0,!1),new T1(36,"Bright Yellowish Green",new l1(-11821238,0),X0(),1.6,!0,!1,!1,!0,!1),new T1(115,"Pearl Gold",new l1(-5603538,0),X0(),1.95,!0,!1,!1,!0,!1),new T1(95,"Flat Silver",new l1(-7764088,0),X0(),1.7,!1,!1,!0,!1,!1),new T1(68,"Dark Orange",new l1(-5679872,0),X0(),1.75,!0,!1,!1,!0,!1),new T1(47,"Dark Pink",new l1(-3641184,0),X0(),1.75,!0,!1,!1,!1,!0),new T1(54,"Sand Purple",new l1(-8102268,0),d2(),9.5,!1,!1,!1,!1,!1),new T1(72,"Maersk Blue",new l1(-13266237,0),d2(),11.2,!1,!1,!1,!1,!1),new T1(25,"Salmon",new l1(-888738,0),d2(),8.4,!1,!1,!1,!1,!1),new T1(73,"Medium Violet",new l1(-7106076,0),d2(),7.8,!1,!1,!1,!1,!1),new T1(21,"Chrome Gold",new l1(-4479683,0),d2(),16.5,!1,!1,!1,!1,!1),new T1(99,"Very Light Bluish Gray",new l1(-1645600,0),d2(),6.2,!1,!1,!0,!1,!1)]),this.xk_1=H1([new T1(77,"Pearl Titanium",new l1(-12698567,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(65,"Metallic Gold",new l1(-2380748,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(49,"Very Light Gray",new l1(-1645606,0),d2(),4,!1,!1,!1,!1,!1),new T1(10,"Dark Gray",new l1(-9605540,0),d2(),3,!1,!1,!1,!1,!1),new T1(9,"Light Gray",new l1(-6577763,0),d2(),3,!1,!1,!1,!1,!1),new T1(236,"Vibrant Yellow",new l1(-1320960,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(158,"Yellowish Green",new l1(-2101595,0),X0(),1.7,!1,!1,!1,!1,!1),new T1(67,"Metallic Silver",new l1(-5920332,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(167,"Reddish Orange",new l1(-3519477,0),X0(),1.8,!1,!1,!1,!1,!1),new T1(241,"Warm Tan",new l1(-3366029,0),X0(),1.8,!1,!1,!1,!1,!1)]);for(var n=this,r=Z2(this.wk_1,this.xk_1),t=j0(C1(r,10),16),a=mn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.yk_1=a;for(var u=this,s=J2().tt(this.yk_1.u1()),f=j0(C1(s,10),16),_=mn(f),h=s.j();h.k();){var c=h.l(),d=c.eh_1;_.r2(d,c)}u.zk_1=Jv(this.yk_1,_),this.al_1=K2(this.zk_1,11),this.bl_1=K2(this.zk_1,85);for(var w=this,k=Mr(),p=H1([54,72,25,73,21,99]),m=p.j();m.k();){var j=m.l();k.f(B(c7(),j)),k.f(B(g3(),j)),k.f(B(ke(),j)),k.f(B(O6(),j)),k.f(B(me(),j))}k.f(B(Q3(),21)),k.f(B($n(),21)),k.f(B(d7(),21)),k.f(B(pe(),21)),k.f(B(w7(),21)),k.f(B(g3(),220)),k.f(B(O6(),220)),k.f(B(g3(),154)),k.f(B(O6(),154)),k.f(B(g3(),152)),k.f(B(g3(),95)),k.f(B(me(),95)),k.f(B(O6(),115)),k.f(B(g3(),90)),w.cl_1=k.y3()}v(Cn).ut=function(){for(var n=this,r=J2().tt(this.yk_1.u1()),t=j0(C1(r,10),16),a=mn(t),e=r.j();e.k();){var i=e.l(),l=i.eh_1;a.r2(l,i)}n.zk_1=Jv(this.yk_1,a)},v(Cn).vt=function(n){var r=this.yk_1;return(z(r,o0)?r:d1()).r1(n)},v(Cn).mn=function(n,r){if(n.equals(g7())||n.equals(V3()))return r===11;if(n.equals(k7()))return hr().yl_1.r(r);if(n.equals(A5()))return hr().zl_1.r(r);if(n.equals(b5()))return hr().xl_1.r(r);if(n.equals(S4()))return!0;var t=J2().wt(n);return t!=null?t.r(r):!this.cl_1.r(B(n,r))},v(Cn).xt=function(n){var r;switch(n.y1_1){case 0:for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.hh_1.equals(d2())||a.f(i)}r=a;break;case 1:for(var l=this.wk_1,u=V(),s=l.j();s.k();){var f=s.l();f.jh_1&&u.f(f)}r=u;break;case 2:for(var _=this.wk_1,h=V(),c=_.j();c.k();){var d=c.l();d.hh_1.equals(M0())&&h.f(d)}r=h;break;case 3:r=this.wk_1;break;case 4:for(var w=this.wk_1,k=V(),p=w.j();p.k();){var m=p.l();m.kh_1&&k.f(m)}r=k;break;case 5:for(var j=this.wk_1,b=V(),y=j.j();y.k();){var E=y.l();E.lh_1&&!E.hh_1.equals(d2())&&b.f(E)}r=b;break;case 6:for(var C=this.wk_1,I=V(),q=C.j();q.k();){var x=q.l();x.mh_1&&I.f(x)}r=I;break;case 7:for(var A=this.wk_1,M=V(),P=A.j();P.k();){var T=P.l();T.nh_1&&M.f(T)}r=M;break;case 8:for(var O=this.wk_1,S=V(),F=O.j();F.k();){var N=F.l();N.hh_1.equals(d2())||S.f(N)}r=S;break;default:Fn();break}return r},v(Cn).do=function(n,r){return n.rj_1?M0():!this.mn(n,r.eh_1)||r.hh_1.equals(d2())||r.hh_1.equals(X0())&&g(n.mj_1,n.nj_1)>=4?d2():r.hh_1},v(Cn).eo=function(n,r){if(n.rj_1)return n.sj_1;var t=r.hh_1.equals(d2())&&g(n.mj_1,n.nj_1)>=2?1.35:1;return s6(n.sj_1*r.ih_1*t,.04)},v(Cn).fo=function(n,r){if(n.rj_1)return n.tj_1;var t=r.hh_1.equals(d2())&&g(n.mj_1,n.nj_1)>=2?1.45:1;return s6(n.tj_1*r.ih_1*t,.02)},v(Cn).jp=function(n,r){for(var t=this.wk_1,a=V(),e=t.j();e.k();){var i=e.l();i.eh_1!==n.eh_1&&i.hh_1.equals(M0())&&Z().mn(r,i.eh_1)&&a.f(i)}var l=a,u;n:{var s=l.j();if(!s.k()){u=null;break n}var f=s.l();if(!s.k()){u=f;break n}var _=f,h=Z().wn(n,_);do{var c=s.l(),d=Z().wn(n,c);u2(h,d)>0&&(f=c,h=d)}while(s.k());u=f}var w=u;return w??this.al_1},v(Cn).wn=function(n,r){var t=n.rh_1-r.rh_1,a=n.sh_1-r.sh_1,e=n.th_1-r.th_1,i=t*t+a*a+e*e;return Math.sqrt(i)},v(Cn).vn=function(n,r,t,a){var e=n-a.rh_1,i=r-a.sh_1,l=t-a.th_1,u=e*e+i*i+l*l;return Math.sqrt(u)};var m5;function Z(){return m5==null&&new Cn,m5}function Z3(n,r,t){var a=n/255,e=r/255,i=t/255,l;if(a>.04045){var u=(a+.055)/1.055;l=Math.pow(u,2.4)}else l=a/12.92;a=l;var s;if(e>.04045){var f=(e+.055)/1.055;s=Math.pow(f,2.4)}else s=e/12.92;e=s;var _;if(i>.04045){var h=(i+.055)/1.055;_=Math.pow(h,2.4)}else _=i/12.92;i=_;var c=(a*.4124564+e*.3575761+i*.1804375)/.95047,d=(a*.2126729+e*.7151522+i*.072175)/1,w=(a*.0193339+e*.119192+i*.9503041)/1.08883,k=j5(c),p=j5(d),m=j5(w),j=116*p-16,b=500*(k-p),y=200*(p-m);return new Float32Array([j,b,y])}function j5(n){var r;return n>.008856?r=Math.cbrt(n):r=7.787*n+16/116,r}function M0(){return ce(),$f}function X0(){return ce(),Jf}function d2(){return ce(),Yf}function aa(){return Kn(),Qf}function Um(){return Kn(),Vf}function Xm(){return Kn(),no}function h7(){return Kn(),ro}function Hm(){return Kn(),to}function Km(){return Kn(),ao}function $m(){return Kn(),eo}function Jm(){return Kn(),io}function E_(){return Kn(),lo}function c7(){return K1(),so}function ea(){return K1(),vo}function F6(){return K1(),fo}function Q3(){return K1(),oo}function $n(){return K1(),_o}function d7(){return K1(),ho}function ke(){return K1(),co}function g3(){return K1(),wo}function pe(){return K1(),go}function w7(){return K1(),ko}function O6(){return K1(),po}function me(){return K1(),mo}function b5(){return K1(),jo}function g7(){return K1(),bo}function k7(){return K1(),yo}function V3(){return K1(),Eo}function y5(){return K1(),Bo}function E5(){return K1(),Co}function p7(){return K1(),Io}function je(){return K1(),qo}function B_(){return K1(),xo}function C_(){return K1(),Ao}function m7(){return K1(),Mo}function B5(){return K1(),Po}function I_(){return K1(),So}function q_(){return K1(),Ro}function C5(){return K1(),To}function j7(){return K1(),Lo}function I5(){return K1(),Fo}function q5(){return K1(),Oo}function x5(){return K1(),No}function b7(){return K1(),Do}function x_(){return K1(),zo}function ia(){return K1(),Go}function S4(){return K1(),Wo}function A5(){return K1(),Uo}function M5(){return K1(),Xo}function y7(){return K1(),Ho}function P5(){return K1(),Ko}function S5(){return K1(),$o}function A_(){return K1(),Jo}function M_(){return K1(),Yo}function P_(){return K1(),Zo}function S_(){return K1(),Qo}function R_(){return K1(),Vo}function Ym(){return K1(),n_}function E7(){return K1(),r_}function B7(){return K1(),t_}function T_(){return K1(),a_}function L_(){return K1(),e_}function F_(){return K1(),i_}function nr(){return ta(),s_}function R5(){return ta(),v_}function N6(){return ta(),f_}function w2(){return ta(),o_}function In(){return Ur(),h_}function sn(){return Ur(),c_}function T5(){return Ur(),d_}function be(){return Ur(),w_}function O_(){return Ur(),g_}function L5(){return ge(),j_}function C7(){return ge(),b_}function I7(){return ge(),y_}function N_(){F5=this,this.yt_1=H1([new i4("16\xD716",16,16,"Mini"),new i4("24\xD724",24,24,"Compact"),new i4("32\xD732",32,32,"Standard"),new i4("48\xD748",48,48,"Art Wall"),new i4("32\xD748",32,48,"Portrait"),new i4("48\xD732",48,32,"Wide"),new i4("64\xD764",64,64,"Gallery"),new i4("96\xD796",96,96,"Grand"),new i4("128\xD7128",128,128,"Huge"),new i4("256\xD7256",256,256,"Wall"),new i4("512\xD7512",512,512,"Giant"),new i4("1024\xD71024",1024,1024,"Max")])}var F5;function D_(){return F5==null&&new N_,F5}function i4(n,r,t,a){D_(),this.zt_1=n,this.au_1=r,this.bu_1=t,this.cu_1=a}v(i4).toString=function(){return"SizePreset(label="+this.zt_1+", widthStuds="+this.au_1+", heightStuds="+this.bu_1+", tag="+this.cu_1+")"},v(i4).hashCode=function(){var n=b2(this.zt_1);return n=g(n,31)+this.au_1|0,n=g(n,31)+this.bu_1|0,n=g(n,31)+b2(this.cu_1)|0,n},v(i4).equals=function(n){return this===n?!0:!(!(n instanceof i4)||this.zt_1!==n.zt_1||this.au_1!==n.au_1||this.bu_1!==n.bu_1||this.cu_1!==n.cu_1)};function H4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){n=n===o?32:n,r=r===o?32:r,t=t===o?!0:t,a=a===o?nr():a,e=e===o?In():e,i=i===o?aa():i,l=l===o?Wn():l,u=u===o?ie():u,s=s===o?8:s,f=f===o?!0:f,_=_===o?C7():_,h=h===o?!0:h,c=c===o?0:c,d=d===o?1.08:d,w=w===o?1.12:w,k=k===o?An().du_1:k,this.uj_1=n,this.vj_1=r,this.wj_1=t,this.xj_1=a,this.yj_1=e,this.zj_1=i,this.ak_1=l,this.bk_1=u,this.ck_1=s,this.dk_1=f,this.ek_1=_,this.fk_1=h,this.gk_1=c,this.hk_1=d,this.ik_1=w,this.jk_1=k}v(H4).ju=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return new H4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k)},v(H4).km=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p){return n=n===o?this.uj_1:n,r=r===o?this.vj_1:r,t=t===o?this.wj_1:t,a=a===o?this.xj_1:a,e=e===o?this.yj_1:e,i=i===o?this.zj_1:i,l=l===o?this.ak_1:l,u=u===o?this.bk_1:u,s=s===o?this.ck_1:s,f=f===o?this.dk_1:f,_=_===o?this.ek_1:_,h=h===o?this.fk_1:h,c=c===o?this.gk_1:c,d=d===o?this.hk_1:d,w=w===o?this.ik_1:w,k=k===o?this.jk_1:k,p===o?this.ju(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k):p.ju.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k)},v(H4).toString=function(){return"MosaicConfig(widthStuds="+this.uj_1+", heightStuds="+this.vj_1+", lockAspectRatio="+this.wj_1+", buildStyle="+this.xj_1.toString()+", backingSystem="+this.yj_1.toString()+", palettePreset="+this.zj_1.toString()+", disabledColorIds="+u1(this.ak_1)+", forcedColorSwaps="+u1(this.bk_1)+", colorTolerance="+this.ck_1+", ditheringEnabled="+this.dk_1+", rarityPreference="+this.ek_1.toString()+", enforceLegalConnections="+this.fk_1+", brightness="+this.gk_1+", contrast="+this.hk_1+", saturation="+this.ik_1+", extras="+this.jk_1.toString()+")"},v(H4).hashCode=function(){var n=this.uj_1;return n=g(n,31)+this.vj_1|0,n=g(n,31)+x2(this.wj_1)|0,n=g(n,31)+this.xj_1.hashCode()|0,n=g(n,31)+this.yj_1.hashCode()|0,n=g(n,31)+this.zj_1.hashCode()|0,n=g(n,31)+q1(this.ak_1)|0,n=g(n,31)+q1(this.bk_1)|0,n=g(n,31)+t2(this.ck_1)|0,n=g(n,31)+x2(this.dk_1)|0,n=g(n,31)+this.ek_1.hashCode()|0,n=g(n,31)+x2(this.fk_1)|0,n=g(n,31)+t2(this.gk_1)|0,n=g(n,31)+t2(this.hk_1)|0,n=g(n,31)+t2(this.ik_1)|0,n=g(n,31)+this.jk_1.hashCode()|0,n},v(H4).equals=function(n){return this===n?!0:!(!(n instanceof H4)||this.uj_1!==n.uj_1||this.vj_1!==n.vj_1||this.wj_1!==n.wj_1||!this.xj_1.equals(n.xj_1)||!this.yj_1.equals(n.yj_1)||!this.zj_1.equals(n.zj_1)||!s1(this.ak_1,n.ak_1)||!s1(this.bk_1,n.bk_1)||!s1(this.ck_1,n.ck_1)||this.dk_1!==n.dk_1||!this.ek_1.equals(n.ek_1)||this.fk_1!==n.fk_1||!s1(this.gk_1,n.gk_1)||!s1(this.hk_1,n.hk_1)||!s1(this.ik_1,n.ik_1)||!this.jk_1.equals(n.jk_1))};function K4(n,r,t,a,e,i,l,u,s,f,_,h,c,d){this.ho_1=n,this.io_1=r,this.jo_1=t,this.ko_1=a,this.lo_1=e,this.mo_1=i,this.no_1=l,this.oo_1=u,this.po_1=s,this.qo_1=f,this.ro_1=_,this.so_1=h,this.to_1=c,this.uo_1=d}v(K4).toString=function(){return"PlacedPiece(id="+this.ho_1+", part="+this.io_1.toString()+", color="+this.jo_1.toString()+", x="+this.ko_1+", y="+this.lo_1+", width="+this.mo_1+", height="+this.no_1+", layer="+this.oo_1+", moduleCol="+this.po_1+", moduleRow="+this.qo_1+", rarityTier="+this.ro_1.toString()+", isColorLegal="+this.so_1+", pabUnitPrice="+this.to_1+", blUnitPrice="+this.uo_1+")"},v(K4).hashCode=function(){var n=this.ho_1;return n=g(n,31)+this.io_1.hashCode()|0,n=g(n,31)+this.jo_1.hashCode()|0,n=g(n,31)+this.ko_1|0,n=g(n,31)+this.lo_1|0,n=g(n,31)+this.mo_1|0,n=g(n,31)+this.no_1|0,n=g(n,31)+this.oo_1|0,n=g(n,31)+this.po_1|0,n=g(n,31)+this.qo_1|0,n=g(n,31)+this.ro_1.hashCode()|0,n=g(n,31)+x2(this.so_1)|0,n=g(n,31)+t2(this.to_1)|0,n=g(n,31)+t2(this.uo_1)|0,n},v(K4).equals=function(n){return this===n?!0:!(!(n instanceof K4)||this.ho_1!==n.ho_1||!this.io_1.equals(n.io_1)||!this.jo_1.equals(n.jo_1)||this.ko_1!==n.ko_1||this.lo_1!==n.lo_1||this.mo_1!==n.mo_1||this.no_1!==n.no_1||this.oo_1!==n.oo_1||this.po_1!==n.po_1||this.qo_1!==n.qo_1||!this.ro_1.equals(n.ro_1)||this.so_1!==n.so_1||!s1(this.to_1,n.to_1)||!s1(this.uo_1,n.uo_1))};function Jn(n,r,t,a){a=a===o?V3():a,this.ku_1=n,this.lu_1=r,this.mu_1=t,this.nu_1=a}v(Jn).toString=function(){return"TechnicPinConnection(xStud="+this.ku_1+", yStud="+this.lu_1+", isHorizontalSeam="+this.mu_1+", part="+this.nu_1.toString()+")"},v(Jn).hashCode=function(){var n=t2(this.ku_1);return n=g(n,31)+t2(this.lu_1)|0,n=g(n,31)+x2(this.mu_1)|0,n=g(n,31)+this.nu_1.hashCode()|0,n},v(Jn).equals=function(n){return this===n?!0:!(!(n instanceof Jn)||!s1(this.ku_1,n.ku_1)||!s1(this.lu_1,n.lu_1)||this.mu_1!==n.mu_1||!this.nu_1.equals(n.nu_1))};var z_;function O5(){if(z_)return X;z_=!0,G_=new q7("PASS",0),W_=new q7("WARNING",1),U_=new q7("ERROR",2)}var G_,W_,U_;function q7(n,r){U1.call(this,n,r)}var X_;function la(){if(X_)return X;X_=!0,H_=new D6("FOUNDATION",0,"Foundation & Support"),K_=new D6("TECHNIC_JOINTS",1,"Technic Pin Joints"),$_=new D6("SEAM_STAGGER",2,"Seam Interlocking"),J_=new D6("COLLISION_TOLERANCE",3,"Geometry & Stress"),Y_=new D6("COLOR_LEGALITY",4,"Official Mold & Color"),Z_=new D6("RARITY_COST",5,"Rarity & Cost Impact")}var H_,K_,$_,J_,Y_,Z_;function D6(n,r,t){U1.call(this,n,r),this.qu_1=t}function R4(n,r,t,a,e,i,l,u,s,f,_){i=i===o?0:i,l=l===o?!1:l,u=u===o?null:u,s=s===o?null:s,f=f===o?null:f,_=_===o?0:_,this.mp_1=n,this.np_1=r,this.op_1=t,this.pp_1=a,this.qp_1=e,this.rp_1=i,this.sp_1=l,this.tp_1=u,this.up_1=s,this.vp_1=f,this.wp_1=_}v(R4).toString=function(){return"ValidationIssue(id="+this.mp_1+", severity="+this.np_1.toString()+", category="+this.op_1.toString()+", title="+this.pp_1+", detail="+this.qp_1+", affectedCount="+this.rp_1+", canAutoFix="+this.sp_1+", suggestedFixLabel="+this.tp_1+", sourceColorId="+this.up_1+", suggestedColorId="+this.vp_1+", estimatedSavingsUsd="+this.wp_1+")"},v(R4).hashCode=function(){var n=b2(this.mp_1);return n=g(n,31)+this.np_1.hashCode()|0,n=g(n,31)+this.op_1.hashCode()|0,n=g(n,31)+b2(this.pp_1)|0,n=g(n,31)+b2(this.qp_1)|0,n=g(n,31)+this.rp_1|0,n=g(n,31)+x2(this.sp_1)|0,n=g(n,31)+(this.tp_1==null?0:b2(this.tp_1))|0,n=g(n,31)+(this.up_1==null?0:this.up_1)|0,n=g(n,31)+(this.vp_1==null?0:this.vp_1)|0,n=g(n,31)+t2(this.wp_1)|0,n},v(R4).equals=function(n){return this===n?!0:!(!(n instanceof R4)||this.mp_1!==n.mp_1||!this.np_1.equals(n.np_1)||!this.op_1.equals(n.op_1)||this.pp_1!==n.pp_1||this.qp_1!==n.qp_1||this.rp_1!==n.rp_1||this.sp_1!==n.sp_1||this.tp_1!=n.tp_1||this.up_1!=n.up_1||this.vp_1!=n.vp_1||!s1(this.wp_1,n.wp_1))};function ua(n,r,t,a,e,i,l,u,s){this.js_1=n,this.ks_1=r,this.ls_1=t,this.ms_1=a,this.ns_1=e,this.os_1=i,this.ps_1=l,this.qs_1=u,this.rs_1=s}v(ua).toString=function(){return"ValidationReport(isFullyLegal="+this.js_1+", scorePercent="+this.ks_1+", checks="+u1(this.ls_1)+", rarePieceCount="+this.ms_1+", illegalPieceCount="+this.ns_1+", weakSeamCount="+this.os_1+", technicPinCount="+this.ps_1+", moduleCols="+this.qs_1+", moduleRows="+this.rs_1+")"},v(ua).hashCode=function(){var n=x2(this.js_1);return n=g(n,31)+this.ks_1|0,n=g(n,31)+q1(this.ls_1)|0,n=g(n,31)+this.ms_1|0,n=g(n,31)+this.ns_1|0,n=g(n,31)+this.os_1|0,n=g(n,31)+this.ps_1|0,n=g(n,31)+this.qs_1|0,n=g(n,31)+this.rs_1|0,n},v(ua).equals=function(n){return this===n?!0:!(!(n instanceof ua)||this.js_1!==n.js_1||this.ks_1!==n.ks_1||!s1(this.ls_1,n.ls_1)||this.ms_1!==n.ms_1||this.ns_1!==n.ns_1||this.os_1!==n.os_1||this.ps_1!==n.ps_1||this.qs_1!==n.qs_1||this.rs_1!==n.rs_1)};function qn(n,r,t,a,e,i,l,u,s,f,_,h,c){_=_===o?null:_,h=h===o?0:h,c=c===o?0:c,this.pg_1=n,this.qg_1=r,this.rg_1=t,this.sg_1=a,this.tg_1=e,this.ug_1=i,this.vg_1=l,this.wg_1=u,this.xg_1=s,this.yg_1=f,this.zg_1=_,this.ah_1=h,this.bh_1=c}v(qn).vr=function(){return this.pg_1.jj_1+"_"+this.qg_1.eh_1},v(qn).ru=function(n,r,t,a,e,i,l,u,s,f,_,h,c){return new qn(n,r,t,a,e,i,l,u,s,f,_,h,c)},v(qn).su=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return n=n===o?this.pg_1:n,r=r===o?this.qg_1:r,t=t===o?this.rg_1:t,a=a===o?this.sg_1:a,e=e===o?this.tg_1:e,i=i===o?this.ug_1:i,l=l===o?this.vg_1:l,u=u===o?this.wg_1:u,s=s===o?this.xg_1:s,f=f===o?this.yg_1:f,_=_===o?this.zg_1:_,h=h===o?this.ah_1:h,c=c===o?this.bh_1:c,d===o?this.ru(n,r,t,a,e,i,l,u,s,f,_,h,c):d.ru.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c)},v(qn).toString=function(){return"PartBomLine(part="+this.pg_1.toString()+", color="+this.qg_1.toString()+", quantity="+this.rg_1+", rarityTier="+this.sg_1.toString()+", isColorLegal="+this.tg_1+", pabUnitPrice="+this.ug_1+", blUnitPrice="+this.vg_1+", pabLineTotal="+this.wg_1+", blLineTotal="+this.xg_1+", colorCodeNumber="+this.yg_1+", alternativeColor="+Q2(this.zg_1)+", potentialSavingsUsd="+this.ah_1+", ownedQuantity="+this.bh_1+")"},v(qn).hashCode=function(){var n=this.pg_1.hashCode();return n=g(n,31)+this.qg_1.hashCode()|0,n=g(n,31)+this.rg_1|0,n=g(n,31)+this.sg_1.hashCode()|0,n=g(n,31)+x2(this.tg_1)|0,n=g(n,31)+t2(this.ug_1)|0,n=g(n,31)+t2(this.vg_1)|0,n=g(n,31)+t2(this.wg_1)|0,n=g(n,31)+t2(this.xg_1)|0,n=g(n,31)+this.yg_1|0,n=g(n,31)+(this.zg_1==null?0:this.zg_1.hashCode())|0,n=g(n,31)+t2(this.ah_1)|0,n=g(n,31)+this.bh_1|0,n},v(qn).equals=function(n){return this===n?!0:!(!(n instanceof qn)||!this.pg_1.equals(n.pg_1)||!this.qg_1.equals(n.qg_1)||this.rg_1!==n.rg_1||!this.sg_1.equals(n.sg_1)||this.tg_1!==n.tg_1||!s1(this.ug_1,n.ug_1)||!s1(this.vg_1,n.vg_1)||!s1(this.wg_1,n.wg_1)||!s1(this.xg_1,n.xg_1)||this.yg_1!==n.yg_1||!s1(this.zg_1,n.zg_1)||!s1(this.ah_1,n.ah_1)||this.bh_1!==n.bh_1)};function rr(n,r,t,a){this.tu_1=n,this.uu_1=r,this.vu_1=t,this.wu_1=a}v(rr).toString=function(){return"StepFocusRegion(startX="+this.tu_1+", startY="+this.uu_1+", width="+this.vu_1+", height="+this.wu_1+")"},v(rr).hashCode=function(){var n=this.tu_1;return n=g(n,31)+this.uu_1|0,n=g(n,31)+this.vu_1|0,n=g(n,31)+this.wu_1|0,n},v(rr).equals=function(n){return this===n?!0:!(!(n instanceof rr)||this.tu_1!==n.tu_1||this.uu_1!==n.uu_1||this.vu_1!==n.vu_1||this.wu_1!==n.wu_1)};function Zm(n){return function(r){return r.q1()<n.yu_1}}function Qm(n){return n.p1()}function sa(n,r){E6.call(this),this.xu_1=n,this.yu_1=r}v(sa).o=function(){return this.yu_1},v(sa).zu=function(n){var r=this.xu_1.t1(n);return(r??2147483647)<this.yu_1},v(sa).r=function(n){return n!=null&&typeof n=="number"?this.zu(n!=null&&typeof n=="number"?n:d1()):!1},v(sa).j=function(){var n=Su(this.xu_1.w1()),r=Zd(n,Zm(this));return Tu(r,Qm).j()};function xn(n,r,t,a,e,i,l,u,s,f){this.zp_1=n,this.aq_1=r,this.bq_1=t,this.cq_1=a,this.dq_1=e,this.eq_1=i,this.fq_1=l,this.gq_1=u,this.hq_1=s,this.iq_1=f}v(xn).av=function(n,r,t,a,e,i,l,u,s,f){return new xn(n,r,t,a,e,i,l,u,s,f)},v(xn).jq=function(n,r,t,a,e,i,l,u,s,f,_){return n=n===o?this.zp_1:n,r=r===o?this.aq_1:r,t=t===o?this.bq_1:t,a=a===o?this.cq_1:a,e=e===o?this.dq_1:e,i=i===o?this.eq_1:i,l=l===o?this.fq_1:l,u=u===o?this.gq_1:u,s=s===o?this.hq_1:s,f=f===o?this.iq_1:f,_===o?this.av(n,r,t,a,e,i,l,u,s,f):_.av.call(this,n,r,t,a,e,i,l,u,s,f)},v(xn).toString=function(){return"BuildStep(stepNumber="+this.zp_1+", title="+this.aq_1+", subtitle="+this.bq_1+", panelTag="+this.cq_1+", isStructuralStep="+this.dq_1+", newPieces="+u1(this.eq_1)+", newPins="+u1(this.fq_1)+", stepParts="+u1(this.gq_1)+", previousPieceIds="+u1(this.hq_1)+", focusRegion="+this.iq_1.toString()+")"},v(xn).hashCode=function(){var n=this.zp_1;return n=g(n,31)+b2(this.aq_1)|0,n=g(n,31)+b2(this.bq_1)|0,n=g(n,31)+b2(this.cq_1)|0,n=g(n,31)+x2(this.dq_1)|0,n=g(n,31)+q1(this.eq_1)|0,n=g(n,31)+q1(this.fq_1)|0,n=g(n,31)+q1(this.gq_1)|0,n=g(n,31)+q1(this.hq_1)|0,n=g(n,31)+this.iq_1.hashCode()|0,n},v(xn).equals=function(n){return this===n?!0:!(!(n instanceof xn)||this.zp_1!==n.zp_1||this.aq_1!==n.aq_1||this.bq_1!==n.bq_1||this.cq_1!==n.cq_1||this.dq_1!==n.dq_1||!s1(this.eq_1,n.eq_1)||!s1(this.fq_1,n.fq_1)||!s1(this.gq_1,n.gq_1)||!s1(this.hq_1,n.hq_1)||!this.iq_1.equals(n.iq_1))};function va(n,r,t,a,e,i,l,u,s,f,_,h){this.kk_1=n,this.lk_1=r,this.mk_1=t,this.nk_1=a,this.ok_1=e,this.pk_1=i,this.qk_1=l,this.rk_1=u,this.sk_1=s,this.tk_1=f,this.uk_1=_,this.vk_1=h}v(va).toString=function(){return"PricingSummary(pabTotalUsd="+this.kk_1+", blTotalUsd="+this.lk_1+", surfaceElementsPabUsd="+this.mk_1+", structuralBackingPabUsd="+this.nk_1+", rarePremiumPabUsd="+this.ok_1+", multiPlateSavingsUsd="+this.pk_1+", costPerStudPabUsd="+this.qk_1+", totalPieces="+this.rk_1+", uniqueLots="+this.sk_1+", commonPercent="+this.tk_1+", uncommonPercent="+this.uk_1+", rarePercent="+this.vk_1+")"},v(va).hashCode=function(){var n=t2(this.kk_1);return n=g(n,31)+t2(this.lk_1)|0,n=g(n,31)+t2(this.mk_1)|0,n=g(n,31)+t2(this.nk_1)|0,n=g(n,31)+t2(this.ok_1)|0,n=g(n,31)+t2(this.pk_1)|0,n=g(n,31)+t2(this.qk_1)|0,n=g(n,31)+this.rk_1|0,n=g(n,31)+this.sk_1|0,n=g(n,31)+this.tk_1|0,n=g(n,31)+this.uk_1|0,n=g(n,31)+this.vk_1|0,n},v(va).equals=function(n){return this===n?!0:!(!(n instanceof va)||!s1(this.kk_1,n.kk_1)||!s1(this.lk_1,n.lk_1)||!s1(this.mk_1,n.mk_1)||!s1(this.nk_1,n.nk_1)||!s1(this.ok_1,n.ok_1)||!s1(this.pk_1,n.pk_1)||!s1(this.qk_1,n.qk_1)||this.rk_1!==n.rk_1||this.sk_1!==n.sk_1||this.tk_1!==n.tk_1||this.uk_1!==n.uk_1||this.vk_1!==n.vk_1)};function tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m){c=c===o?null:c,d=d===o?null:d,w=w===o?null:w,k=k===o?null:k,p=p===o?0:p,m=m===o?h0():m,this.li_1=n,this.mi_1=r,this.ni_1=t,this.oi_1=a,this.pi_1=e,this.qi_1=i,this.ri_1=l,this.si_1=u,this.ti_1=s,this.ui_1=f,this.vi_1=_,this.wi_1=h,this.xi_1=c,this.yi_1=d,this.zi_1=w,this.aj_1=k,this.bj_1=p,this.cj_1=m}v(tr).bv=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m){return new tr(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m)},v(tr).cv=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m,j){return n=n===o?this.li_1:n,r=r===o?this.mi_1:r,t=t===o?this.ni_1:t,a=a===o?this.oi_1:a,e=e===o?this.pi_1:e,i=i===o?this.qi_1:i,l=l===o?this.ri_1:l,u=u===o?this.si_1:u,s=s===o?this.ti_1:s,f=f===o?this.ui_1:f,_=_===o?this.vi_1:_,h=h===o?this.wi_1:h,c=c===o?this.xi_1:c,d=d===o?this.yi_1:d,w=w===o?this.zi_1:w,k=k===o?this.aj_1:k,p=p===o?this.bj_1:p,m=m===o?this.cj_1:m,j===o?this.bv(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m):j.bv.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k,p,m)},v(tr).toString=function(){return"MosaicResult(config="+this.li_1.toString()+", widthStuds="+this.mi_1+", heightStuds="+this.ni_1+", studColorIds="+u1(this.oi_1)+", pieces="+u1(this.pi_1)+", backingPieces="+u1(this.qi_1)+", technicPins="+u1(this.ri_1)+", validationReport="+this.si_1.toString()+", buildSteps="+u1(this.ti_1)+", bomLines="+u1(this.ui_1)+", pricing="+this.vi_1.toString()+", colorNumberMap="+u1(this.wi_1)+", setReport="+Q2(this.xi_1)+", emptyStuds="+u1(this.yi_1)+", plateColorId="+this.zi_1+", plateStuds="+u1(this.aj_1)+", plateSkipped="+this.bj_1+", framePieces="+u1(this.cj_1)+")"},v(tr).hashCode=function(){var n=this.li_1.hashCode();return n=g(n,31)+this.mi_1|0,n=g(n,31)+this.ni_1|0,n=g(n,31)+q1(this.oi_1)|0,n=g(n,31)+q1(this.pi_1)|0,n=g(n,31)+q1(this.qi_1)|0,n=g(n,31)+q1(this.ri_1)|0,n=g(n,31)+this.si_1.hashCode()|0,n=g(n,31)+q1(this.ti_1)|0,n=g(n,31)+q1(this.ui_1)|0,n=g(n,31)+this.vi_1.hashCode()|0,n=g(n,31)+q1(this.wi_1)|0,n=g(n,31)+(this.xi_1==null?0:q1(this.xi_1))|0,n=g(n,31)+(this.yi_1==null?0:q1(this.yi_1))|0,n=g(n,31)+(this.zi_1==null?0:this.zi_1)|0,n=g(n,31)+(this.aj_1==null?0:q1(this.aj_1))|0,n=g(n,31)+this.bj_1|0,n=g(n,31)+q1(this.cj_1)|0,n},v(tr).equals=function(n){return this===n?!0:!(!(n instanceof tr)||!this.li_1.equals(n.li_1)||this.mi_1!==n.mi_1||this.ni_1!==n.ni_1||!s1(this.oi_1,n.oi_1)||!s1(this.pi_1,n.pi_1)||!s1(this.qi_1,n.qi_1)||!s1(this.ri_1,n.ri_1)||!this.si_1.equals(n.si_1)||!s1(this.ti_1,n.ti_1)||!s1(this.ui_1,n.ui_1)||!this.vi_1.equals(n.vi_1)||!s1(this.wi_1,n.wi_1)||!s1(this.xi_1,n.xi_1)||!s1(this.yi_1,n.yi_1)||this.zi_1!=n.zi_1||!s1(this.aj_1,n.aj_1)||this.bj_1!==n.bj_1||!s1(this.cj_1,n.cj_1))};var Q_;function ye(){if(Q_)return X;Q_=!0,V_=new x7("NEW",0,"N","New","New"),nh=new x7("USED",1,"U","Used","Used"),rh=new x7("MIXED",2,"X","Mixed (new or used)","Any")}var V_,nh,rh;function Vm(){return ye(),[fa(),ih(),lh()]}function th(){return ye(),N5==null&&(N5=j4(Vm())),N5}var N5;function x7(n,r,t,a,e){U1.call(this,n,r),this.wh_1=t,this.xh_1=a,this.yh_1=e}function ar(){return O5(),G_}function Ee(){return O5(),W_}function A7(){return O5(),U_}function nj(){return la(),H_}function D5(){return la(),K_}function ah(){return la(),$_}function rj(){return la(),J_}function tj(){return la(),Y_}function eh(){return la(),Z_}function fa(){return ye(),V_}function ih(){return ye(),nh}function lh(){return ye(),rh}function uh(n,r,t){this.dv_1=n,this.ev_1=r,this.fv_1=t}function sh(n,r,t,a){this.gv_1=n,this.hv_1=r,this.iv_1=t,this.jv_1=a}function aj(n,r,t){var a=t.dv_1.rh_1-r.dv_1.rh_1;if(Math.abs(a)>=4)return""+(a>0?t.ev_1:r.ev_1)+" is lighter.";var e=t.dv_1.sh_1-r.dv_1.sh_1,i=t.dv_1.th_1-r.dv_1.th_1,l,u=Math.abs(e);return u>=Math.abs(i)?l=""+(e>0?t.ev_1:r.ev_1)+" is redder.":l=""+(i>0?t.ev_1:r.ev_1)+" is yellower.",l}function z6(n){this.kv_1=n}v(z6).ha=function(n,r){return this.kv_1(n,r)},v(z6).compare=function(n,r){return this.ha(n,r)},v(z6).h2=function(){return this.kv_1},v(z6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(z6).hashCode=function(){return q1(this.h2())};function ej(n,r){var t=n.ev_1,a=r.ev_1;return i0(t,a)}function ij(n){return n.iv_1}function lj(n){return n.gv_1.ev_1}function uj(n){return n.hv_1.ev_1}function vh(n,r,t){var a=Math.atan2(t,r)/n;return a<0?a+360:a}function M7(){this.lv_1=130}v(M7).mv=function(n){for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l();e.pg_1.rj_1||t.f(e)}for(var i=I0(),l=t.j();l.k();){var u=l.l(),s=u.qg_1.eh_1,f=i.t1(s),_;if(f==null){var h=V();i.r2(s,h),_=h}else _=f;var c=_;c.f(u)}for(var d=i.v1(),w=m1(C1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.n(0).qg_1,j=p.j();if(!j.k())throw e2();for(var b=j.l().yg_1;j.k();){var y=j.l().yg_1;u2(b,y)>0&&(b=y)}for(var E=b,C=0,I=p.j();I.k();){var q=I.l(),x=C;C=x+q.rg_1|0}var A=C,M=new uh(m,E,A);w.f(M)}var P=ej,T=new z6(P),O=y0(w,T),S=V(),F=0,N=O.o()-1|0;if(F<=N)do{var G=F;F=F+1|0;var D=G+1|0,K=O.o();if(D<K)do{var U=D;D=D+1|0;var W=this.nv(O.n(G).dv_1,O.n(U).dv_1);W<=130&&S.f(new sh(O.n(G),O.n(U),W,aj(this,O.n(G),O.n(U))))}while(D<K)}while(F<=N);var $=ij,H=lj;return y0(S,En([$,H,uj]))},v(M7).nv=function(n,r){var t=.017453292519943295,a=n.rh_1,e=n.th_1,i=r.rh_1,l=r.th_1,u=n.sh_1,s=a8(u,e),f=r.sh_1,_=(s+a8(f,l))/2,h=Math.pow(_,7),c=h/(Math.pow(_,7)+6103515625),d=1+.5*(1-Math.sqrt(c)),w=n.sh_1*d,k=r.sh_1*d,p=a8(w,e),m=a8(k,l),j=vh(t,w,e),b=vh(t,k,l),y=b-j;y>180?y=y-360:y<-180&&(y=y+360);var E=(j+b)/2,C=j-b;Math.abs(C)>180&&(E=E+(E<180?180:-180));var I=(a+i)/2,q=(p+m)/2,x=(E-30)*t,A=1-.17*Math.cos(x),M=2*E*t,P=A+.24*Math.cos(M),T=(3*E+6)*t,O=P+.32*Math.cos(T),S=(4*E-63)*t,F=O-.2*Math.cos(S),N=(I-50)*(I-50),G=i-a,D=.015*N,K=20+N,U=G/(1+D/Math.sqrt(K)),W=(m-p)/(1+.045*q),$=p*m,H=2*Math.sqrt($),Q=y/2*t,J=H*Math.sin(Q)/(1+.015*q*F),Y=(E-275)/25,r1=-2,n1=Math.pow(q,7),t1=n1/(Math.pow(q,7)+6103515625),L=r1*Math.sqrt(t1),a1=-(Y*Y),e1=60*Math.exp(a1)*t,i1=L*Math.sin(e1),h1=U*U+W*W+J*J+i1*W*J,v1=Math.sqrt(h1)*10+.5,p1=Math.floor(v1);return X1(p1)};var z5;function JI(){return z5}function G5(n,r){if((n.pv_1+r|0)<=n.ov_1.length)return X;for(var t=g(n.ov_1.length,2);t<(n.pv_1+r|0);)t=g(t,2);n.ov_1=Ui(n.ov_1,t)}function $2(n){n=n===o?4096:n,this.ov_1=new Int8Array(j0(n,16)),this.pv_1=0}v($2).qv=function(n){G5(this,1);var r=this.ov_1,t=this.pv_1;this.pv_1=t+1|0,r[t]=w4(n)},v($2).rv=function(n){this.qv(n),this.qv(n>>>8|0)},v($2).sv=function(n){this.rv(n),this.rv(n>>>16|0)},v($2).tv=function(n){this.qv(n>>>24|0),this.qv(n>>>16|0),this.qv(n>>>8|0),this.qv(n)},v($2).uv=function(n,r,t){G5(this,t-r|0);var a=this.ov_1,e=this.pv_1,i=n;y2(i,a,e,r,t),this.pv_1=this.pv_1+(t-r|0)|0},v($2).vv=function(n,r,t,a){r=r===o?0:r,t=t===o?n.length:t;var e;return a===o?(this.uv(n,r,t),e=X):e=a.uv.call(this,n,r,t),e},v($2).wv=function(n){G5(this,n.length);for(var r=0,t=n.length;r<t;){var a=M1(n,r);r=r+1|0;var e=this.ov_1,i=this.pv_1;this.pv_1=i+1|0;var l=D2(a);e[i]=w4(l)}},v($2).xv=function(){return Ui(this.ov_1,this.pv_1)};function Be(){W5=this;for(var n=this,r=0,t=new Int32Array(256);r<256;){var a=r,e=a,i=0;if(i<8)do{var l=i;i=i+1|0,e=(e&1)!==0?(e>>>1|0)^-306674912:e>>>1|0}while(i<8);t[a]=e,r=r+1|0}n.yv_1=t}v(Be).zv=function(n,r,t){var a=-1,e=r;if(e<t)do{var i=e;e=e+1|0,a=this.yv_1[(a^n[i])&255]^(a>>>8|0)}while(e<t);return~a},v(Be).aw=function(n,r,t,a){return r=r===o?0:r,t=t===o?n.length:t,a===o?this.zv(n,r,t):a.zv.call(this,n,r,t)},v(Be).bw=function(n){for(var r=1,t=0,a=0;a<n.length;){for(var e=a+3800|0,i=n.length,l=Math.min(e,i);a<l;){var u=r,s=a;a=s+1|0,r=u+(n[s]&255)|0,t=t+r|0}r=r%65521|0,t=t%65521|0}return t<<16|r};var W5;function U5(){return W5==null&&new Be,W5}function oa(n){this.cw_1=n,this.dw_1=0,this.ew_1=0}v(oa).fw=function(n,r){for(this.dw_1=this.dw_1|n<<this.ew_1,this.ew_1=this.ew_1+r|0;this.ew_1>=8;)this.cw_1.qv(this.dw_1),this.dw_1=this.dw_1>>>8|0,this.ew_1=this.ew_1-8|0},v(oa).gw=function(n,r){var t=0,a=0;if(a<r)do{var e=a;a=a+1|0,(n&1<<e)!==0&&(t=t|1<<((r-1|0)-e|0))}while(a<r);this.fw(t,r)},v(oa).hw=function(n){var r;return n<144?(this.gw(48+n|0,8),r=X):n<256?(this.gw((400+n|0)-144|0,9),r=X):n<280?(this.gw(n-256|0,7),r=X):(this.gw((192+n|0)-280|0,8),r=X),r},v(oa).iw=function(){this.ew_1>0&&(this.cw_1.qv(this.dw_1),this.dw_1=0,this.ew_1=0)};function sj(n,r){for(var t=0,a=29;t<a;){var e=((t+a|0)+1|0)>>>1|0;n.lw_1[e]<=r?t=e:a=e-1|0}return t}function fh(n,r){return((n[r]&255)<<10^(n[r+1|0]&255)<<5^n[r+2|0]&255)&32767}function oh(n,r,t,a){if((a+2|0)>=n.length)return X;var e=fh(n,a);r[a&32767]=t[e],t[e]=a}function P7(){X5=this;var n=this;n.jw_1=new Int32Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]);var r=this;r.kw_1=new Int32Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]);var t=this;t.lw_1=new Int32Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]);var a=this;a.mw_1=new Int32Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]);var e=this,i=new Int32Array(259),l=G6().jw_1.length-1|0;if(0<=l)do{var u=l;l=l+-1|0;var s;if(u===28)s=258;else{var f=(G6().jw_1[u]+(1<<G6().kw_1[u])|0)-1|0;s=Math.min(258,f)}var _=s,h=G6().jw_1[u];if(h<=_)do{var c=h;h=h+1|0,i[c]=u}while(c!==_)}while(0<=l);i[258]=28,e.nw_1=i}v(P7).ow=function(n){var r=new $2((n.length/3|0)+64|0),t=new oa(r);t.fw(1,1),t.fw(1,2);for(var a=0,e=new Int32Array(32768);a<32768;)e[a]=-1,a=a+1|0;for(var i=e,l=new Int32Array(32768),u=0;u<n.length;){var s=0,f=0;if((u+2|0)<n.length){var _=i[fh(n,u)],h=24,c=n.length-u|0,d=Math.min(258,c);n:for(;;){var w;if(_>=0&&(u-_|0)<=32768){var k=h;h=k-1|0,w=k>0}else w=!1;if(!w)break n;if(s===0||n[_+s|0]===n[u+s|0]){for(var p=0;p<d&&n[_+p|0]===n[u+p|0];)p=p+1|0;if(p>s&&(s=p,f=u-_|0,p===d))break n}var m=l[_&32767];if(m>=_)break n;_=m}}if(s>=3){var j=this.nw_1[s];t.hw(257+j|0),this.kw_1[j]>0&&t.fw(s-this.jw_1[j]|0,this.kw_1[j]);var b=sj(this,f);t.gw(b,5),this.mw_1[b]>0&&t.fw(f-this.lw_1[b]|0,this.mw_1[b]);for(var y=s>64?8:1,E=0;E<s;)oh(n,l,i,u+E|0),E=E+y|0;u=u+s|0}else t.hw(n[u]&255),oh(n,l,i,u),u=u+1|0}return t.hw(256),t.iw(),r.xv()},v(P7).pw=function(n){var r=new $2((n.length/3|0)+64|0);return r.qv(120),r.qv(1),r.vv(this.ow(n)),r.tv(U5().bw(n)),r.xv()};var X5;function G6(){return X5==null&&new P7,X5}function S7(){}v(S7).qw=function(n){var r,t,a,e;if(B1(n)>0?e=n.length<=64:e=!1,e?a=n!==".":a=!1,a?t=n!=="..":t=!1,t){var i;n:{for(var l=0;l<B1(n);){var u=X2(n,l);l=l+1|0;var s,f,_,h;if(kk(u)?h=D2(u)<128:h=!1,h?_=!0:_=u===46,_?f=!0:f=u===95,f?s=!0:s=u===45,!s){i=!1;break n}}i=!0}r=i}else r=!1;return r},v(S7).rw=function(n){for(var r=m1(C1(n,10)),t=n.j();t.k();){var a=t.l(),e=a.zb_1;r.f(e)}if(Rn(r).o()!==n.o()){var i="Duplicate ZIP entry";throw y1(u1(i))}for(var l=new $2(65536),u=new $2(1024),s=23585,f=n.j();f.k();){var _=f.l(),h=_.qb(),c=_.rb();if(!this.qw(h)){var d="Unsafe ZIP entry name";throw y1(u1(d))}var w=G6().ow(c),k=U5().aw(c),p=l.pv_1;l.sv(67324752),l.rv(20),l.rv(0),l.rv(8),l.rv(0),l.rv(s),l.sv(k),l.sv(w.length),l.sv(c.length),l.rv(h.length),l.rv(0),l.wv(h),l.vv(w),u.sv(33639248),u.rv(45),u.rv(20),u.rv(0),u.rv(8),u.rv(0),u.rv(s),u.sv(k),u.sv(w.length),u.sv(c.length),u.rv(h.length),u.rv(0),u.rv(0),u.rv(0),u.rv(0),u.sv(0),u.sv(p),u.wv(h)}var m=l.pv_1,j=u.xv();return l.vv(j),l.sv(101010256),l.rv(0),l.rv(0),l.rv(n.o()),l.rv(n.o()),l.sv(j.length),l.sv(m),l.rv(0),l.xv()};var H5;function YI(){return H5}function R7(n,r,t){var a=new $2(t.length+4|0);a.wv(r),a.vv(t);var e=a.xv();n.tv(t.length),n.vv(e),n.tv(U5().aw(e))}function K5(){}v(K5).sw=function(n,r,t,a){var e;if(n>0&&r>0&&a.length===g(n,r)){var i=t.length;e=1<=i?i<=256:!1}else e=!1;if(!e){var l="Failed requirement.";throw y1(u1(l))}var u=new Int8Array(g(n+1|0,r)),s=0;if(s<r)do{var f=s;s=s+1|0;var _=g(f,n+1|0)+1|0,h=g(f,n),c=g(f+1|0,n),d=a;y2(d,u,_,h,c)}while(s<r);for(var w=new $2((u.length/8|0)+1024|0),k=new Int32Array([137,80,78,71,13,10,26,10]),p=0,m=k.length;p<m;){var j=k[p];p=p+1|0,w.qv(j)}var b=new $2(13);b.tv(n),b.tv(r),b.qv(8),b.qv(3),b.qv(0),b.qv(0),b.qv(0),R7(w,"IHDR",b.xv());for(var y=new $2(g(t.length,3)),E=0,C=t.length;E<C;){var I=t[E];E=E+1|0,y.qv(I>>>16|0),y.qv(I>>>8|0),y.qv(I)}return R7(w,"PLTE",y.xv()),R7(w,"IDAT",G6().pw(u)),R7(w,"IEND",new Int8Array(0)),w.xv()};var $5;function ZI(){return $5}var _h;function T7(){if(_h)return X;_h=!0,hh=new Y5("BORDER",0,"Border","B"),ch=new Y5("REDUCE",1,"Reduce image","R")}var hh,ch;function vj(){return T7(),[ll(),Ie()]}function fj(){return T7(),J5==null&&(J5=j4(vj())),J5}var J5;function Y5(n,r,t,a){U1.call(this,n,r),this.vw_1=t,this.ww_1=a}var dh;function L7(){if(dh)return X;dh=!0,wh=new Q5("FIT",0,"Fit whole image","F"),gh=new Q5("CROP",1,"Crop to fill","C")}var wh,gh;function oj(){return L7(),[Ah(),Mh()]}function _j(){return L7(),Z5==null&&(Z5=j4(oj())),Z5}var Z5;function Q5(n,r,t,a){U1.call(this,n,r),this.zw_1=t,this.ax_1=a}function vn(n,r,t,a){this.bx_1=n,this.cx_1=r,this.dx_1=t,this.ex_1=a}v(vn).fx=function(){return g(this.dx_1,this.ex_1)},v(vn).gx=function(n,r){return n>=this.bx_1&&r>=this.cx_1&&n<(this.bx_1+this.dx_1|0)&&r<(this.cx_1+this.ex_1|0)},v(vn).toString=function(){return"StudRect(x="+this.bx_1+", y="+this.cx_1+", w="+this.dx_1+", h="+this.ex_1+")"},v(vn).hashCode=function(){var n=this.bx_1;return n=g(n,31)+this.cx_1|0,n=g(n,31)+this.dx_1|0,n=g(n,31)+this.ex_1|0,n},v(vn).equals=function(n){return this===n?!0:!(!(n instanceof vn)||this.bx_1!==n.bx_1||this.cx_1!==n.cx_1||this.dx_1!==n.dx_1||this.ex_1!==n.ex_1)};function kh(n,r,t,a){var e=j0(a-4|0,0);if((r+t|0)<=e)return B(r,t);var i=g(r,e)/(r+t|0)|0;return B(i,j2(e-i|0,t))}function ph(){this.hx_1=40,this.ix_1=4}var mh;function QI(){return mh}function $4(n,r,t,a,e,i,l,u){n=n===o?ll():n,r=r===o?0:r,t=t===o?0:t,a=a===o?0:a,e=e===o?0:e,i=i===o?1:i,l=l===o?Ah():l,u=u===o?null:u,this.jx_1=n,this.kx_1=r,this.lx_1=t,this.mx_1=a,this.nx_1=e,this.ox_1=i,this.px_1=l,this.qx_1=u}v($4).wl=function(){return this.kx_1>0||this.lx_1>0||this.mx_1>0||this.nx_1>0},v($4).rx=function(n,r,t,a,e){var i=kh(this,this.nx_1,this.lx_1,n),l=i.qb(),u=i.rb(),s=kh(this,this.kx_1,this.mx_1,r),f=s.qb(),_=s.rb(),h=(n-l|0)-u|0,c=(r-f|0)-_|0;if(this.px_1.equals(Mh())||t<=0||a<=0)return new vn(l,f,h,c);var d=C0(t),w=e?6:1,k=z2(d,C0(w)),p=C0(a),m=e?5:1,j=z2(p,C0(m)),b=h,y=z2(v8(h),j),E=z2(y,C0(2)),C=V2(E,k),I=z2(k,C0(2)),q=tn(d4(C,I));if(q>c){q=c;var x=z2(v8(c),k),A=z2(x,C0(2)),M=V2(A,j),P=z2(j,C0(2));b=tn(d4(M,P))}return b=F1(b,1,h),q=F1(q,1,c),new vn(l+((h-b|0)/2|0)|0,f+((c-q|0)/2|0)|0,b,q)},v($4).sx=function(n,r,t,a,e,i){return e=e===o?!1:e,i===o?this.rx(n,r,t,a,e):i.rx.call(this,n,r,t,a,e)},v($4).tx=function(n,r,t,a,e,i,l,u){return new $4(n,r,t,a,e,i,l,u)},v($4).ux=function(n,r,t,a,e,i,l,u,s){return n=n===o?this.jx_1:n,r=r===o?this.kx_1:r,t=t===o?this.lx_1:t,a=a===o?this.mx_1:a,e=e===o?this.nx_1:e,i=i===o?this.ox_1:i,l=l===o?this.px_1:l,u=u===o?this.qx_1:u,s===o?this.tx(n,r,t,a,e,i,l,u):s.tx.call(this,n,r,t,a,e,i,l,u)},v($4).toString=function(){return"EdgeBuffer(mode="+this.jx_1.toString()+", top="+this.kx_1+", right="+this.lx_1+", bottom="+this.mx_1+", left="+this.nx_1+", colorId="+this.ox_1+", fit="+this.px_1.toString()+", imageRect="+Q2(this.qx_1)+")"},v($4).hashCode=function(){var n=this.jx_1.hashCode();return n=g(n,31)+this.kx_1|0,n=g(n,31)+this.lx_1|0,n=g(n,31)+this.mx_1|0,n=g(n,31)+this.nx_1|0,n=g(n,31)+this.ox_1|0,n=g(n,31)+this.px_1.hashCode()|0,n=g(n,31)+(this.qx_1==null?0:this.qx_1.hashCode())|0,n},v($4).equals=function(n){return this===n?!0:!(!(n instanceof $4)||!this.jx_1.equals(n.jx_1)||this.kx_1!==n.kx_1||this.lx_1!==n.lx_1||this.mx_1!==n.mx_1||this.nx_1!==n.nx_1||this.ox_1!==n.ox_1||!this.px_1.equals(n.px_1)||!s1(this.qx_1,n.qx_1))};var jh;function W6(){if(jh)return X;jh=!0,bh=new _a("PREFER_ROUND",0,"Prefer round","Round pieces first, then square ones",H1([F7(),nl(),rl(),tl()])),yh=new _a("PREFER_SQUARE",1,"Prefer square","Square pieces first, then round ones",H1([rl(),tl(),F7(),nl()])),Eh=new _a("ONLY_ROUND_TILES",2,"Round tiles only","Only smooth 98138 dots, the most even look",n4(F7())),Bh=new _a("ONLY_ROUND",3,"Round only","Round tiles and round plates",H1([F7(),nl()])),Ch=new _a("ONLY_SQUARE",4,"Square only","Square tiles and plates",H1([rl(),tl()]))}var bh,yh,Eh,Bh,Ch;function hj(){return W6(),[O7(),kj(),pj(),mj(),jj()]}function Ih(){return W6(),V5==null&&(V5=j4(hj())),V5}var V5;function _a(n,r,t,a,e){U1.call(this,n,r),this.xx_1=t,this.yx_1=a,this.zx_1=e}function F7(){return c7()}function nl(){return ea()}function rl(){return Q3()}function tl(){return F6()}function cj(n,r){var t=Un(r,h4([44]));if(t.o()!==7&&t.o()!==11)return null;var a=fj(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.ww_1===t.n(0)){e=l;break n}}e=null}var u=e,s;if(u==null)return null;s=u;var f=s,_=T3(1,4),h=m1(C1(_,10)),c=_.v_1,d=_.w_1;if(c<=d)do{var w=c;c=c+1|0;var k=w,p=V0(t.n(k)),m;if(p==null)m=null;else{var j;0<=p&&p<=40?j=p:j=null,m=j}var b=m,y;if(b==null)return null;y=b;var E=y;h.f(E)}while(w!==d);var C=h,I=V0(t.n(5)),q;if(I==null)q=null;else{var x,A=Z().zk_1;(z(A,o0)?A:d1()).r1(I)?x=I:x=null,q=x}var M=q,P;if(M==null)return null;P=M;var T=P,O=_j(),S;n:{for(var F=O.j();F.k();){var N=F.l();if(N.ax_1===t.n(6)){S=N;break n}}S=null}var G=S,D;if(G==null)return null;D=G;var K=D,U;if(t.o()===11){var W=T3(7,10),$=m1(C1(W,10)),H=W.v_1,Q=W.w_1;if(H<=Q)do{var J=H;H=H+1|0;var Y=J,r1=V0(t.n(Y)),n1;if(r1==null)n1=null;else{var t1;0<=r1&&r1<=1024?t1=r1:t1=null,n1=t1}var L=n1,a1;if(L==null)return null;a1=L;var e1=a1;$.f(e1)}while(J!==Q);var i1=$;if(i1.n(2)<1||i1.n(3)<1||(i1.n(0)+i1.n(2)|0)>1024||(i1.n(1)+i1.n(3)|0)>1024)return null;U=new vn(i1.n(0),i1.n(1),i1.n(2),i1.n(3))}else U=null;var h1=U;return new $4(f,C.n(0),C.n(1),C.n(2),C.n(3),T,K,h1)}function dj(n,r){for(var t=I0(),a=Un(r,h4([43])).j();a.k();){var e=a.l(),i=ff(e,58);if(i<1)return null;var l=p4(e,0,i);if(!n.gu_1.d9(l))return null;var u=V0(R8(e,i+1|0)),s;if(u==null)s=null;else{var f;1<=u&&u<=99?f=u:f=null,s=f}var _=s,h;if(_==null)return null;h=_;var c=h;t.r2(l,c)}return t.o()<=50?t:null}function al(){el=this,this.du_1=new J4,this.eu_1=2e3,this.fu_1=en("[A-Za-z0-9_=,;:+.\\-]*"),this.gu_1=en("[A-Za-z0-9.\\-]{1,24}"),this.hu_1=en("[A-Za-z0-9.\\-]{1,40}"),this.iu_1=99}v(al).ay=function(n){if(n==null||B1(n)===0)return this.du_1;if(n.length>2e3||!this.fu_1.d9(n))return null;for(var r=this.du_1,t=!1,a=Un(n,h4([59])).j();a.k();){var e=a.l(),i=se(e,61);if(i!==1)return null;var l=R8(e,2),u=M1(e,0),s;if(u===101){var f=r,_=cj(this,l),h;if(_==null)return null;h=_,s=f.by(h)}else if(u===111){var c;if(l==="1")c=r.by(o,!0);else return null;s=c}else if(u===115){var d=r,w=dj(this,l),k;if(w==null)return null;k=w,s=d.by(o,o,k)}else if(u===112){var p;if(l==="1")p=r.by(o,o,o,!0);else return null;s=p}else if(u===116){var m=r,j=Ih(),b;n:{for(var y=j.j();y.k();){var E=y.l();if(E.x1_1===l){b=E;break n}}b=null}var C=b,I;if(C==null)return null;I=C,s=m.by(o,o,o,o,I)}else if(u===104){var q=r,x=V0(l),A;if(x==null)A=null;else{var M;1<=x&&x<=100?M=x:M=null,A=M}var P=A,T;if(P==null)return null;T=P,s=q.by(o,o,o,o,o,T)}else if(u===99){var O=r,S=V0(l),F;if(S==null)F=null;else{var N;1<=S&&S<=100?N=S:N=null,F=N}var G=F,D;if(G==null)return null;D=G,s=O.by(o,o,o,o,o,o,D)}else if(u===98){var K=r,U=V0(l),W;if(U==null)W=null;else{var $;hr().am_1.r(U)?$=U:$=null,W=$}var H=W,Q;if(H==null)return null;Q=H,s=K.by(o,o,o,o,o,o,o,Q)}else if(u===119){var J;if(l==="0")J=r.by(o,o,o,o,o,o,o,o,!1);else return null;s=J}else if(u===109){for(var Y=Un(l,h4([43])),r1=m1(C1(Y,10)),n1=Y.j();n1.k();){var t1=n1.l(),L=V0(t1),a1;if(L==null)a1=null;else{var e1;L===0||hr().am_1.r(L)?e1=L:e1=null,a1=e1}var i1=a1,h1;if(i1==null)return null;h1=i1;var v1=h1;r1.f(v1)}var p1=r1;if(p1.o()>256)return null;s=r.by(o,o,o,o,o,o,o,o,o,p1)}else if(u===102){var j1=r,o1=V0(l),b1;if(o1==null)b1=null;else{var f1;S1().lm_1.r(o1)?f1=o1:f1=null,b1=f1}var _1=b1,c1;if(_1==null)return null;c1=_1,s=j1.by(o,o,o,o,o,o,o,o,o,o,o,c1)}else if(u===103){var G1;if(l==="0")t=!0,G1=r.by(o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=G1}else if(u===106){var w1;if(l==="0")w1=r.by(o,o,o,o,o,o,o,o,o,o,o,o,o,!1);else return null;s=w1}else if(u===108){var L1=r,N1=V0(l),x1;N1==null?x1=null:x1=l4.cy(N1);var I1=x1,k1;if(I1==null)return null;k1=I1,s=L1.by(o,o,o,o,o,o,o,o,o,o,o,o,o,o,k1)}else if(u===117){var g1=r,Z1;An().hu_1.d9(l)?Z1=l:Z1=null;var R1=Z1,z1;if(R1==null)return null;z1=R1,s=g1.by(o,o,o,o,o,o,o,o,o,o,z1)}else return null;r=s}return r.sl_1!=null&&!t?r.by(o,o,o,o,o,o,o,o,o,o,o,o,!0):r};var el;function An(){return el==null&&new al,el}function U6(n){this.dy_1=n}v(U6).ha=function(n,r){return this.dy_1(n,r)},v(U6).compare=function(n,r){return this.ha(n,r)},v(U6).h2=function(){return this.dy_1},v(U6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(U6).hashCode=function(){return q1(this.h2())};function wj(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function gj(n){return n.p1()+":"+n.q1()}function J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){An(),n=n===o?new $4:n,r=r===o?!1:r,t=t===o?ie():t,a=a===o?!1:a,e=e===o?O7():e,i=i===o?0:i,l=l===o?0:l,u=u===o?null:u,s=s===o?!0:s,f=f===o?h0():f,_=_===o?null:_,h=h===o?null:h,c=c===o?!1:c,d=d===o?!0:d,w=w===o?null:w,this.hl_1=n,this.il_1=r,this.jl_1=t,this.kl_1=a,this.ll_1=e,this.ml_1=i,this.nl_1=l,this.ol_1=u,this.pl_1=s,this.ql_1=f,this.rl_1=_,this.sl_1=h,this.tl_1=c,this.ul_1=d,this.vl_1=w}v(J4).ey=function(){var n;return this.il_1?n=!this.jl_1.m():n=!1,n},v(J4).fy=function(){return this.ml_1>0||this.nl_1>0},v(J4).wl=function(){return this.hl_1.wl()||this.ey()||this.fy()},v(J4).gy=function(){var n=V();if(this.hl_1.wl()){var r=this.hl_1.qx_1,t;r==null?t=null:t=","+r.bx_1+","+r.cx_1+","+r.dx_1+","+r.ex_1;var a=t,e=a??"";n.f("e="+this.hl_1.jx_1.ww_1+","+this.hl_1.kx_1+","+this.hl_1.lx_1+","+this.hl_1.mx_1+","+this.hl_1.nx_1+","+this.hl_1.ox_1+","+this.hl_1.px_1.ax_1+e)}if(this.il_1&&n.f("o=1"),!this.jl_1.m()){var i=this.jl_1.w1(),l=wj,u=new U6(l),s=y0(i,u);n.f("s="+r2(s,"+",o,o,o,o,gj))}this.kl_1&&n.f("p=1"),this.ll_1.equals(O7())||n.f("t="+this.ll_1.x1_1),this.ml_1>0&&n.f("h="+this.ml_1),this.nl_1>0&&n.f("c="+this.nl_1),this.ol_1!=null&&n.f("b="+this.ol_1),this.pl_1||n.f("w=0");var f=this.ql_1,_;n:{var h;if(z(f,A1)?h=f.m():h=!1,h){_=!1;break n}for(var c=f.j();c.k();){var d=c.l();if(d!==0){_=!0;break n}}_=!1}_&&n.f("m="+r2(this.ql_1,"+")),this.rl_1!=null&&n.f("u="+this.rl_1),this.sl_1!=null&&n.f("f="+this.sl_1),this.sl_1!=null&&!this.tl_1&&n.f("g=0"),this.ul_1||n.f("j=0"),this.vl_1!=null&&n.f("l="+this.vl_1.jy_1);var w=n.y3();return r2(w,";")},v(J4).sy=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){return new J4(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w)},v(J4).by=function(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return n=n===o?this.hl_1:n,r=r===o?this.il_1:r,t=t===o?this.jl_1:t,a=a===o?this.kl_1:a,e=e===o?this.ll_1:e,i=i===o?this.ml_1:i,l=l===o?this.nl_1:l,u=u===o?this.ol_1:u,s=s===o?this.pl_1:s,f=f===o?this.ql_1:f,_=_===o?this.rl_1:_,h=h===o?this.sl_1:h,c=c===o?this.tl_1:c,d=d===o?this.ul_1:d,w=w===o?this.vl_1:w,k===o?this.sy(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w):k.sy.call(this,n,r,t,a,e,i,l,u,s,f,_,h,c,d,w)},v(J4).toString=function(){return"BuildExtras(edge="+this.hl_1.toString()+", setsEnabled="+this.il_1+", selection="+u1(this.jl_1)+", includeSpares="+this.kl_1+", studStyle="+this.ll_1.toString()+", sharpen="+this.ml_1+", clarity="+this.nl_1+", plateColorId="+this.ol_1+", plateShowThrough="+this.pl_1+", plateMix="+u1(this.ql_1)+", studPart="+this.rl_1+", frameColorId="+this.sl_1+", frameHanger="+this.tl_1+", joinPlates="+this.ul_1+", level="+Q2(this.vl_1)+")"},v(J4).hashCode=function(){var n=this.hl_1.hashCode();return n=g(n,31)+x2(this.il_1)|0,n=g(n,31)+q1(this.jl_1)|0,n=g(n,31)+x2(this.kl_1)|0,n=g(n,31)+this.ll_1.hashCode()|0,n=g(n,31)+this.ml_1|0,n=g(n,31)+this.nl_1|0,n=g(n,31)+(this.ol_1==null?0:this.ol_1)|0,n=g(n,31)+x2(this.pl_1)|0,n=g(n,31)+q1(this.ql_1)|0,n=g(n,31)+(this.rl_1==null?0:b2(this.rl_1))|0,n=g(n,31)+(this.sl_1==null?0:this.sl_1)|0,n=g(n,31)+x2(this.tl_1)|0,n=g(n,31)+x2(this.ul_1)|0,n=g(n,31)+(this.vl_1==null?0:this.vl_1.hashCode())|0,n},v(J4).equals=function(n){return this===n?!0:!(!(n instanceof J4)||!this.hl_1.equals(n.hl_1)||this.il_1!==n.il_1||!s1(this.jl_1,n.jl_1)||this.kl_1!==n.kl_1||!this.ll_1.equals(n.ll_1)||this.ml_1!==n.ml_1||this.nl_1!==n.nl_1||this.ol_1!=n.ol_1||this.pl_1!==n.pl_1||!s1(this.ql_1,n.ql_1)||this.rl_1!=n.rl_1||this.sl_1!=n.sl_1||this.tl_1!==n.tl_1||this.ul_1!==n.ul_1||!s1(this.vl_1,n.vl_1))};function qh(n,r){return((g(77,r>>16&255)+g(150,r>>8&255)|0)+g(29,r&255)|0)>>8}function ha(n,r,t,a,e,i){var l=new Int32Array(r.length),u=i?a:t,s=i?t:a,f=i?1:t,_=0;if(_<u)do{var h=_;_=_+1|0;var c=i?g(h,t):h,d=0,w=-e|0;if(w<=e)do{var k=w;w=w+1|0,d=d+r[c+g(F1(k,0,s-1|0),f)|0]|0}while(k!==e);var p=g(2,e)+1|0,m=0;if(m<s)do{var j=m;m=m+1|0,l[c+g(j,f)|0]=(d+e|0)/p|0,d=d+(r[c+g(j2((j+e|0)+1|0,s-1|0),f)|0]-r[c+g(j0(j-e|0,0),f)|0]|0)|0}while(m<s)}while(_<u);return l}function il(n,r,t,a,e){var i=ha(n,r,t,a,e,!0);return i=ha(n,i,t,a,e,!1),i=ha(n,i,t,a,e,!0),ha(n,i,t,a,e,!1)}function xh(n,r,t){return r>t?r-t|0:r<(-t|0)?r+t|0:0}function Ce(){this.ty_1=2,this.uy_1=6,this.vy_1=64,this.wy_1=24}v(Ce).xy=function(n,r){return F1(n/j0(r,1)|0,1,24)},v(Ce).yy=function(n,r,t,a,e,i){if(n.length!==g(r,t)){var l="Failed requirement.";throw y1(u1(l))}var u=F1(a,0,100),s=F1(e,0,100);if(u===0&&s===0)return n;for(var f=0,_=n.length,h=new Int32Array(_);f<_;){var c=f;h[c]=qh(ca,n[c]),f=f+1|0}var d=h,w=Math.max(r,t),k=this.xy(w,i),p=u>0?il(this,d,r,t,k):null,m=s>0?il(this,d,r,t,j2(g(k,4),48)):null,j=new Int32Array(n.length),b=0;if(b<t)do{var y=b;b=b+1|0;var E=0;if(E<r)n:do{var C=E;E=E+1|0;var I=g(y,r)+C|0,q=d[I],x=0;if(p!=null&&(x=x+(g(g(xh(this,q-p[I]|0,2),u),2)/100|0)|0),m!=null&&(x=x+(g(g(xh(this,q-m[I]|0,6),s),g(q,255-q|0))/3251200|0)|0),x=F1(x,-64,64),x===0){j[I]=n[I];continue n}var A=q,M=q,P=y-1|0,T=Math.max(0,P),O=t-1|0,S=y+1|0,F=Math.min(O,S);if(T<=F)do{var N=T;T=T+1|0;var G=C-1|0,D=Math.max(0,G),K=r-1|0,U=C+1|0,W=Math.min(K,U);if(D<=W)do{var $=D;D=D+1|0;var H=d[g(N,r)+$|0];H<A&&(A=H),H>M&&(M=H)}while($!==W)}while(N!==F);var Q=q+x|0,J=A-24|0,Y=Math.max(0,J),r1=M+24|0,n1=Math.min(255,r1);x=F1(Q,Y,n1)-q|0;var t1=n[I];j[I]=t1&-16777216|F1((t1>>16&255)+x|0,0,255)<<16|F1((t1>>8&255)+x|0,0,255)<<8|F1((t1&255)+x|0,0,255)}while(E<r)}while(b<t);return j},v(Ce).zy=function(n,r,t,a){for(var e=Math.max(r,t),i=e/320|0,l=Math.max(1,i),u=((r+l|0)-1|0)/l|0,s=((t+l|0)-1|0)/l|0,f=0,_=g(u,s),h=new Int32Array(_);f<_;){var c=f;h[c]=g(qh(ca,n[g(g(c/u|0,l),r)+g(c%u|0,l)|0]),16),f=f+1|0}var d=h,w=Math.max(u,s),k=this.xy(w,a),p=ha(this,ha(this,d,u,s,1,!0),u,s,1,!1),m=Math.max(2,k),j=il(this,d,u,s,m),b=new l1(0,0),y=new l1(0,0),E=0,C=d.length-1|0;if(E<=C)do{var I=E;E=E+1|0;var q=d[I]-p[I]|0,x=d[I]-j[I]|0,A=b,M=q<0?-q|0:q;b=V2(A,C0(M));var P=y,T=x<0?-x|0:x;y=V2(P,C0(T))}while(E<=C);var O=y,S=d.length,F=d4(O,C0(S));if(S3(F,new l1(16,0))<0)return 0;var N=b,G=z2(N,C0(100)),D=tn(d4(G,y));return F1(78-(g(D,3)/2|0)|0,15,70)};var ca;function VI(){return ca}function ll(){return T7(),hh}function Ie(){return T7(),ch}function Ah(){return L7(),wh}function Mh(){return L7(),gh}function O7(){return W6(),bh}function kj(){return W6(),yh}function pj(){return W6(),Eh}function mj(){return W6(),Bh}function jj(){return W6(),Ch}function da(n,r,t){var a=r[0]-t[0],e=r[1]-t[1],i=r[2]-t[2];return a*a+e*e+i*i}function bj(n,r,t,a){var e=ul(r),i=ul(t),l=ul(a),u=(e*.4124+i*.3576+l*.1805)/.95047,s=e*.2126+i*.7152+l*.0722,f=(e*.0193+i*.1192+l*.9505)/1.08883,_=sl(u),h=sl(s),c=sl(f);return new Float64Array([116*h-16,500*(_-h),200*(h-c)])}function k3(n){this.az_1=n}v(k3).ha=function(n,r){return this.az_1(n,r)},v(k3).compare=function(n,r){return this.ha(n,r)},v(k3).h2=function(){return this.az_1},v(k3).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(k3).hashCode=function(){return q1(this.h2())};function Xr(n){this.bz_1=n}v(Xr).ha=function(n,r){return this.bz_1(n,r)},v(Xr).compare=function(n,r){return this.ha(n,r)},v(Xr).h2=function(){return this.bz_1},v(Xr).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Xr).hashCode=function(){return q1(this.h2())};function Ph(n,r){return F1(g(L0(r/2),2),16,n)}function Mn(n,r){var t=n.t1(r),a;if(t==null){var e=Z().zk_1.t1(r),i;e==null?i=null:i=bj(l4,tn(Bt(za(e.gh_1,16),new l1(255,0))),tn(Bt(za(e.gh_1,8),new l1(255,0))),tn(Bt(e.gh_1,new l1(255,0))));var l=i,u;l==null?u=new Float64Array([50,0,0]):u=l;var s=u;n.r2(r,s),a=s}else a=t;return a}function yj(n){return function(r,t){var a=K2(n,r),e=K2(n,t);return i0(a,e)}}function Ej(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r|0,l=-t|0;e=i0(i,l)}return e}}function Bj(n,r,t,a){return function(e,i){for(var l=0,u=n.j();u.k();){var s=u.l(),f=l,_=K2(r,s),h=K2(t,s),c=da(l4,Mn(a,s),Mn(a,e));l=f+_*Math.min(h,c)}for(var d=l,w=0,k=n.j();k.k();){var p=k.l(),m=w,j=K2(r,p),b=K2(t,p),y=da(l4,Mn(a,p),Mn(a,i));w=m+j*Math.min(b,y)}var E=w;return i0(d,E)}}function Cj(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r;e=i0(i,t)}return e}}function Ij(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function qj(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=i0(i,l)}return e}}function ul(n){var r=n/255,t;if(r<=.04045)t=r/12.92;else{var a=(r+.055)/1.055;t=Math.pow(a,2.4)}return t}function sl(n){var r;return n>216/24389?r=Math.cbrt(n):r=(24389/27*n+16)/116,r}var Sh;function X6(){if(Sh)return X;Sh=!0,Rh=new wa("BEGINNER",0,1,"Beginner","Super simple: one 16 \xD7 16 plate, 3 colors in big patches, no frame",16,3,!1,!0,!1,!1),Th=new wa("MID",1,2,"Mid","Easy: up to 32 \xD7 32, 5 colors in clear patches, no frame",32,5,!1,!0,!1,!1),Lh=new wa("ADVANCED",2,3,"Advanced","Up to 64 \xD7 64 and 11 colors, a frame if you like",64,11,!1,!1,!0,!1),Fh=new wa("EXPERT",3,4,"Expert","Up to 128 \xD7 128 and 23 colors, blended shading, frame and wall hanger",128,23,!0,!1,!0,!0),Oh=new wa("MASTER",4,5,"Master","No limits: any size, every color, all the extras",null,null,!0,!1,!0,!0),l4==null&&new p3}var Rh,Th,Lh,Fh,Oh;function p3(){}v(p3).cy=function(n){var r=N7(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.jy_1===n){t=e;break n}}t=null}return t},v(p3).cz=function(n){for(var r=n.mi_1,t=n.ni_1,a=n.oi_1,e=V(),i=0,l=a.length;i<l;){var u=a[i];i=i+1|0,u>=0&&e.f(u)}var s=u6(e).o(),f=n.li_1.jk_1,_=N7(),h;n:{for(var c=_.j();c.k();){var d=c.l(),w;if(d.my_1==null?w=!0:w=Math.max(r,t)<=d.my_1,w){h=d;break n}}throw v2("Collection contains no element matching the predicate.")}var k=h,p=N7(),m;n:{for(var j=p.j();j.k();){var b=j.l();if(b.ny_1==null||s<=b.ny_1){m=b;break n}}throw v2("Collection contains no element matching the predicate.")}var y=m,E=this.dz(a,r,t),C=E<=.01?fl():E<=.03?Nh():E<=.08?ol():E<=.18?_l():Dh(),I=f.sl_1==null?fl():f.tl_1?_l():ol(),q=H1([k,y,C,I]),x;n:{var A=q.j();if(!A.k())throw e2();var M=A.l();if(!A.k()){x=M;break n}var P=M.jy_1;do{var T=A.l(),O=T.jy_1;u2(P,O)<0&&(M=T,P=O)}while(A.k());x=M}return x},v(p3).dz=function(n,r,t){if(r<=0||t<=0||n.length<g(r,t))return 0;var a=0,e=0,i=0;if(i<t)do{var l=i;i=i+1|0;var u=0;if(u<r)n:do{var s=u;u=u+1|0;var f=n[g(l,r)+s|0];if(f<0)continue n;e=e+1|0;var _=s>0&&n[(g(l,r)+s|0)-1|0]===f||s<(r-1|0)&&n[(g(l,r)+s|0)+1|0]===f||l>0&&n[g(l-1|0,r)+s|0]===f||l<(t-1|0)&&n[g(l+1|0,r)+s|0]===f;_||(a=a+1|0)}while(u<r)}while(i<t);return e===0?0:a/e},v(p3).ez=function(n,r,t){var a=n.my_1,e;if(a==null)return B(r,t);e=a;var i=e,l=Math.max(r,t);return l<=i?B(r,t):r>=t?B(i,Ph(i,t*i/r)):B(Ph(i,r*i/t),i)},v(p3).tq=function(n,r,t,a){if(a==null)return n;var e=a.ny_1,i;e==null?i=null:i=l4.fz(n,e);var l=i,u=l??n;return a.py_1&&(u=this.gz(u,r,t)),u},v(p3).fz=function(n,r){for(var t=E0(),a=0,e=n.length;a<e;){var i=n[a];if(a=a+1|0,i>=0){var l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}}if(t.o()<=r)return n;for(var s=E0(),f=r3(t.u1()),_=yj(t),h=new k3(_),c=Ej(h),d=new k3(c),w=Yk([Fd(f,d)]),k=E0(),p=f.j();p.k();){var m=p.l();k.r2(m,da(l4,Mn(s,m),Mn(s,w.n(0))))}for(var j=k;w.o()<r;){for(var b=V(),y=f.j();y.k();){var E=y.l();w.r(E)||b.f(E)}var C=b,I=Bj(f,t,j,s),q=new k3(I),x=Cj(q),A=new k3(x),M=Od(C,A);w.f(M);for(var P=f.j();P.k();){var T=P.l(),O=K2(j,T),S=da(this,Mn(s,T),Mn(s,M)),F=Math.min(O,S);j.r2(T,F)}}for(var N=E0(),G=t.u1().j();G.k();){var D=G.l(),K;if(w.r(D))K=D;else{var U;n:{var W=w.j();if(!W.k())throw e2();var $=W.l();if(!W.k()){U=$;break n}var H=$,Q=da(l4,Mn(s,D),Mn(s,H));do{var J=W.l(),Y=da(l4,Mn(s,D),Mn(s,J));u2(Q,Y)>0&&($=J,Q=Y)}while(W.k());U=$}K=U}var r1=K;N.r2(D,r1)}for(var n1=0,t1=n.length,L=new Int32Array(t1);n1<t1;){var a1=n1,e1=n[a1];L[a1]=e1<0?e1:K2(N,e1),n1=n1+1|0}return L},v(p3).gz=function(n,r,t){var a=n,e=0;if(e<2)do{var i=e;e=e+1|0;var l=a.slice(),u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;f=f+1|0;var h=a[g(s,r)+_|0];if(h<0)continue n;var c=E0(),d=!1,w=-1;if(w<=1)do{var k=w;w=w+1|0;var p=-1;if(p<=1)r:do{var m=p;if(p=p+1|0,m===0&&k===0)continue r;var j=_+m|0,b=s+k|0;if(!(0<=j&&j<r)||!(0<=b&&b<t))continue r;var y=a[g(b,r)+j|0];if(y<0)continue r;y===h&&(m===0||k===0)&&(d=!0);var E=c.t1(y),C=(E??0)+1|0;c.r2(y,C)}while(p<=1)}while(w<=1);if(!d){var I=c.w1(),q=Ij,x=new Xr(q),A=qj(x),M=new Xr(A),P=yi(I,M);P==null||(l[g(s,r)+_|0]=P.p1())}}while(f<r)}while(u<t);a=l}while(e<2);return a};var l4;function nq(){return l4}function xj(){return X6(),[fl(),Nh(),ol(),_l(),Dh()]}function N7(){return X6(),vl==null&&(vl=j4(xj())),vl}var vl;function wa(n,r,t,a,e,i,l,u,s,f,_){U1.call(this,n,r),this.jy_1=t,this.ky_1=a,this.ly_1=e,this.my_1=i,this.ny_1=l,this.oy_1=u,this.py_1=s,this.qy_1=f,this.ry_1=_}function fl(){return X6(),Rh}function Nh(){return X6(),Th}function ol(){return X6(),Lh}function _l(){return X6(),Fh}function Dh(){return X6(),Oh}var zh;function H6(){if(zh)return X;zh=!0,Gh=new qe("NONE",0,"none",!1,!1),Wh=new qe("SIZE",1,"size",!0,!1),Uh=new qe("COLOR",2,"color",!1,!0),Xh=new qe("BOTH",3,"both",!0,!0),cl==null&&new hl}var Gh,Wh,Uh,Xh;function hl(){cl=this,this.hz_1=tc()}v(hl).iz=function(n){var r=Pj(),t;n:{for(var a=r.j();a.k();){var e=a.l();if(e.lz_1===n){t=e;break n}}t=null}return t};var cl;function Aj(){return H6(),cl}function Mj(){return H6(),[jl(),ab(),eb(),tc()]}function Pj(){return H6(),dl==null&&(dl=j4(Mj())),dl}var dl;function qe(n,r,t,a,e){U1.call(this,n,r),this.lz_1=t,this.mz_1=a,this.nz_1=e}function Sj(n){return n.kj_1}function wl(n){this.oz_1=n}v(wl).pz=function(){var n,r=this.oz_1,t;n:{var a;if(z(r,A1)?a=r.m():a=!1,a){t=!0;break n}for(var e=r.j();e.k();){var i=e.l();if(!i.equals(this.oz_1.n(0))){t=!1;break n}}t=!0}return t?n=""+this.oz_1.o()+" x "+this.oz_1.n(0).kj_1:n=r2(this.oz_1," + ",o,o,o,o,Sj),n};function gl(n,r,t,a){this.qz_1=n,this.rz_1=r,this.sz_1=t,this.tz_1=a}v(gl).pz=function(){return this.qz_1.jj_1+" "+this.qz_1.kj_1+(this.rz_1?" (frame)":"")};function kl(n,r,t,a){this.uz_1=n,this.vz_1=r,this.wz_1=t,this.xz_1=a}function D7(n,r,t,a,e,i,l){this.yz_1=n,this.zz_1=r,this.a10_1=t,this.b10_1=a,this.c10_1=e,this.d10_1=i,this.e10_1=l}v(D7).f10=function(){for(var n=0,r=this.yz_1.j();r.k();){var t=r.l(),a=n;n=a+t.sz_1|0}return n},v(D7).g10=function(){for(var n=0,r=this.zz_1.j();r.k();){var t=r.l(),a=n;n=a+t.vz_1|0}return n};function xe(n,r){this.h10_1=n,this.i10_1=r}function ga(n,r,t){this.j10_1=n,this.k10_1=r,this.l10_1=t}function Rj(n,r){for(var t=n.v10_1.j();t.k();)for(var a=t.l(),e=a.i10_1.j();e.k();){var i=e.l();if(i.ac_1.jj_1===r.jj_1)return B(a,i.zb_1)}return null}function z7(n,r){if(r.equals(ia()))return n.w10_1;var t=Rj(n,r),a;if(t==null)return h0();a=t;var e=a,i=e.qb(),l=e.rb(),u=V(),s=Ru(i.i10_1).j();n:for(;s.k();){var f=s.l(),_=f.qb(),h=f.rb(),c=l-_|0;if(_>=l||c>_)continue n;var d=i.i10_1,w;r:{for(var k=d.j();k.k();){var p=k.l();if(p.zb_1===c){w=p;break r}}w=null}var m=w,j=m==null?null:m.ac_1,b;if(j==null)continue n;b=j;var y=b,E=H1([h,y]),C;_===c?C=new Int32Array([_]):C=new Int32Array([_,c]),u.f(new ga(E,C,!1))}if(i===n.s10_1){var I=n.r10_1.i10_1,q;n:{for(var x=I.j();x.k();){var A=x.l();if(A.zb_1===l){q=A;break n}}q=null}var M=q;M==null||u.f(new ga(H1([M.ac_1,M.ac_1]),new Int32Array(0),!0))}var P=3;if(P<=l)n:do{var T=P;if(P=P+1|0,(l%T|0)!==0)continue n;var O=i.i10_1,S;r:{for(var F=O.j();F.k();){var N=F.l();if(N.zb_1===(l/T|0)){S=N;break r}}S=null}var G=S,D=G==null?null:G.ac_1,K;if(D==null)continue n;K=D;var U=K,W=T,$=m1(W),H=0;if(H<W)do{var Q=H;H=H+1|0,$.f(U)}while(H<W);for(var J=$,Y=0,r1=T-1|0,n1=new Int32Array(r1);Y<r1;){var t1=Y;n1[t1]=g(t1+1|0,l/T|0),Y=Y+1|0}u.f(new ga(J,n1,!1));break n}while(T!==l);return u.o()>3?u.o1(0,3):u}function G7(n,r,t,a){this.a11_1=n,this.b11_1=r,this.c11_1=t,this.d11_1=a,this.e11_1=0,this.f11_1=0,this.g11_1=-1}function Ae(n,r,t,a,e){for(var i=0,l=a.j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_;if((e&1<<s)!==0){var h=f.j10_1,c;n:{var d;if(z(h,A1)?d=h.m():d=!1,d){c=!0;break n}for(var w=h.j();w.k();){var k=w.l();if(!Z().mn(k,t)){c=!1;break n}}c=!0}_=c}else _=!1;_&&(i=i|1<<s)}return i}function ka(n,r,t,a){this.h11_1=r,this.i11_1=t;var e=this;e.j11_1=!n.m();var i=this,l;if(a==null){var u;n:{var s=n.j();if(!s.k()){u=null;break n}for(var f=s.l(),_=f[2],h=f[3],c=Math.max(_,h);s.k();){var d=s.l(),w=d[2],k=d[3],p=Math.max(w,k);u2(c,p)<0&&(c=p)}u=c}var m=u;l=m??1}else l=a;i.k11_1=l;var j=this,b;n:{var y;if(z(n,A1)?y=n.m():y=!1,y){b=!0;break n}for(var E=n.j();E.k();){var C=E.l();if(!((C[0]%this.k11_1|0)===0&&(C[1]%this.k11_1|0)===0)){b=!1;break n}}b=!0}if(j.l11_1=b,this.m11_1=E0(),this.n11_1=n,this.l11_1)for(var I=0,q=n.j();q.k();){var x=q.l(),A=I;I=A+1|0;var M=z0(A),P=this.m11_1,T=g(x[1]/this.k11_1|0,4096)+(x[0]/this.k11_1|0)|0;P.r2(T,M)}}v(ka).o11=function(n,r){if(n<0||r<0)return-1;if(!this.j11_1)return n<this.h11_1&&r<this.i11_1?g(r,this.h11_1)+n|0:-1;if(this.l11_1){var t=this.m11_1.t1(g(r/this.k11_1|0,4096)+(n/this.k11_1|0)|0);return t??-1}for(var a=this.n11_1.j(),e=0;a.k();){var i=e;e=e+1|0;var l=a.l();if(n>=l[0]&&r>=l[1]&&n<(l[0]+l[2]|0)&&r<(l[1]+l[3]|0))return i}return-1};function pa(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<0)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Hh(n,r){var t=-1,a=0,e=r.length;n:for(;a<e;){var i=r[a];if(a=a+1|0,i<536870912||i>=1073741824)continue n;if(t<0)t=i;else if(i!==t)return 2}return t<0?0:1}function Kh(n,r,t){var a;n:{for(var e=0,i=t.length;e<i;){var l=t[e];if(e=e+1|0,l<0){a=!0;break n}}a=!1}if(a)return 0;for(var u=0,s=r.j(),f=0;s.k();){var _=f;f=f+1|0;var h=s.l(),c=h.k10_1,d;n:{for(var w=0,k=c.length;w<k;){var p=c[w];if(w=w+1|0,t[p-1|0]!==t[p]){d=!1;break n}}d=!0}d&&(u=u|1<<_)}return u}function W7(n,r){return g(r.oj_1,8)}function $h(n,r){this.p11_1=n,this.q11_1=r,this.r11_1=!1}function Jh(n,r,t,a){if(r.m())return h0();for(var e=E0(),i=m1(C1(r,10)),l=r.j();l.k();){var u=l.l(),s=new $h(u,S1().s11(u));i.f(s)}for(var f=i,_=E0(),h=E0(),c=f.j(),d=0;c.k();){var w=d;d=d+1|0;for(var k=c.l(),p=k.q11_1.j();p.k();){var m=p.l(),j=m.qb(),b=m.rb(),y=pl(e,j,b,k.p11_1.bp_1);_.r2(y,w);var E=pl(e,j,b,k.p11_1.bp_1+W7(n,k.p11_1.vo_1)|0);h.r2(E,w)}}var C={_v:1073741824},I=f.o(),q=Array(I),x=ae(f),A=zj(f),M=Gj(f),P=y0(x,En([A,M,Wj])),T=P.j();n:for(;T.k();){var O=T.l(),S=f.n(O),F=S.p11_1;if(F.vo_1.equals(V3())||F.vo_1.equals(B7())||S.q11_1.o()<2)continue n;var N=new G7(F.vo_1,F.wo_1,F.cp_1,-1);q[O]=N;var G=z7(n,F.vo_1);if(F.cp_1===4){N.g11_1=3;continue n}var D;if(F.dp_1>=0)D=S.q11_1;else if(F.zo_1>=F.ap_1){var K=Uj;D=y0(S.q11_1,En([K,Xj]))}else{var U=Hj;D=y0(S.q11_1,En([U,Kj]))}var W=D,$=Vh(_,h,f,C,a,t,e,S,W,!0),H;if(F.vo_1.pj_1?H=!1:H=!G.m(),H){var Q=N,J;if(F.dp_1>=0){var Y,r1;if(pa(n,$)===1){var n1;r:{for(var t1=0,L=$.length;t1<L;){var a1=$[t1];if(t1=t1+1|0,!(a1>=0&&a1<1073741824)){n1=!1;break r}}n1=!0}r1=n1}else r1=!1;r1?Y=(1<<G.o())-1|0:Y=0,J=Y}else J=Kh(n,G,$);Q.e11_1=J,N.f11_1=Ae(n,F.vo_1,F.wo_1,G,N.e11_1),N.e11_1===0?N.g11_1=2:S.r11_1=!0;continue n}var e1=Vh(_,h,f,C,a,t,e,S,W,!1),i1=pa(n,e1),h1=pa(n,$);if(i1<=1&&h1<=1&&(i1+h1|0)>=1){if(G.m()){q[O]=null;continue n}N.e11_1=(1<<G.o())-1|0,N.f11_1=Ae(n,F.vo_1,F.wo_1,G,N.e11_1),S.r11_1=!0}else N.g11_1=Hh(n,e1)===2||Hh(n,$)===2?t.j11_1?0:1:2}return ji(q)}function U7(n,r,t,a,e,i,l){this.t11_1=n,this.u11_1=r,this.v11_1=t,this.w11_1=a,this.x11_1=e,this.y11_1=i,this.z11_1=l,this.a12_1=!1}function Tj(n,r){for(var t=r.ni_1,a=m1(r.pi_1.o()+r.cj_1.o()|0),e=r.pi_1.j();e.k();){var i=e.l();a.f(new U7(i.io_1,i.jo_1.eh_1,i.ko_1,i.mo_1,g(-((t-1|0)-i.lo_1|0)|0,24),-1,i.ho_1))}for(var l=r.cj_1.j();l.k();){var u=l.l();a.f(new U7(u.vo_1,u.wo_1,u.xo_1,u.zo_1,u.bp_1,u.cp_1,-1))}return Yh(n,a)}function Yh(n,r){if(r.m())return h0();var t=r.j();if(!t.k())throw e2();for(var a=t.l().v11_1;t.k();){var e=t.l().v11_1;u2(a,e)>0&&(a=e)}var i=a,l=r.j();if(!l.k())throw e2();for(var u=l.l(),s=u.v11_1+u.w11_1|0;l.k();){var f=l.l(),_=f.v11_1+f.w11_1|0;u2(s,_)<0&&(s=_)}for(var h=s-i|0,c=E0(),d=E0(),w=r.j(),k=0;w.k();){var p=k;k=k+1|0;var m=w.l(),j=m.x11_1,b=c.t1(j),y;if(b==null){for(var E=0,C=new Int32Array(h);E<h;)C[E]=-1,E=E+1|0;var I=m.x11_1+W7(er(),m.t11_1)|0;d.r2(I,C);var q=C;c.r2(j,q),y=q}else y=b;var x=y,A=0,M=m.w11_1;if(A<M)do{var P=A;A=A+1|0,x[(m.v11_1-i|0)+P|0]=p}while(A<M)}var T={_v:1073741824},O=r.o(),S=Array(O),F=ae(r),N=$j(r),G=Jj(r),D=y0(F,En([N,G,Yj])),K=D.j();n:for(;K.k();){var U=K.l(),W=r.n(U),$=z7(n,W.t11_1);if(W.w11_1<2||$.m())continue n;var H=new G7(W.t11_1,W.u11_1,W.y11_1,W.z11_1);S[U]=H;var Q=nc(c,d,i,r,T,W,!0);if(!W.t11_1.pj_1){H.e11_1=Kh(n,$,Q),H.f11_1=Ae(n,W.t11_1,W.u11_1,$,H.e11_1),H.e11_1===0?H.g11_1=2:W.a12_1=!0;continue n}var J=pa(n,nc(c,d,i,r,T,W,!1)),Y=pa(n,Q);J<=1&&Y<=1&&(J+Y|0)>=1?(H.e11_1=(1<<$.o())-1|0,H.f11_1=Ae(n,W.t11_1,W.u11_1,$,H.e11_1),W.a12_1=!0):H.g11_1=W.y11_1<0?4:2}return ji(S)}function Lj(n,r,t){var a;switch(r){case 0:var e;s1(t,sn())?e="sits across two 16x16 frames and helps hold them together":(t==null?null:t.co())!=null?e="sits across two baseplates and joins them":e="sits across two 16x16 plates and holds them together",a=e;break;case 1:a="sits on your own base and may reach across its seams";break;case 4:a="reaches across a joint in the row below or above, which locks the wall";break;default:a="reaches across a joint between the parts it presses onto";break}return a}function Fj(n,r){switch(r){case 3:return"carries the picture's weight on the wall";case 0:return"reaches across the backing's seams and holds it together";case 1:return"stands on your own plates and may reach across their seams";default:return"reaches across joints in the layer next to it, which locks the frame"}}function X7(n,r,t,a,e){for(var i=I0(),l=r.j();l.k();){var u=l.l();if(u.e11_1!==0){var s=""+(u.c11_1>=0?1:0)+":"+u.a11_1.jj_1,f=i.t1(s),_;if(f==null){var h=V();i.r2(s,h),_=h}else _=f;_.f(u)}}for(var c=V(),d=0,w=i.v1().j();w.k();){var k=w.l(),p=z7(n,k.n(0).a11_1),m=0,j=-1,b=0,y=p.o()-1|0;if(b<=y)do{var E=b;b=b+1|0;var C;n:{var I;if(z(k,A1)?I=k.m():I=!1,I){C=0;break n}for(var q=0,x=k.j();x.k();){var A=x.l();(A.e11_1&1<<E)!==0&&(q=q+1|0,x4(q))}C=q}var M=C;M>j&&(j=M,m=E)}while(b<=y);var P=1<<m,T=0,O=0,S=p.o()-1|0;if(O<=S)do{var F=O;O=O+1|0;var N;if(F===m)N=!0;else{var G;n:{var D;if(z(k,A1)?D=k.m():D=!1,D){G=!0;break n}for(var K=k.j();K.k();){var U=K.l();if(!((U.e11_1&P)===0||(U.e11_1&1<<F)!==0)){G=!1;break n}}G=!0}N=G}N&&(T=T|1<<F)}while(O<=S);for(var W=0,$=k.j();$.k();){var H=$.l();(H.e11_1&P)===0?(H.f11_1=0,H.e11_1=0,H.g11_1=t&&H.c11_1<0?4:2):(H.f11_1&T)!==T?H.f11_1=0:W=W+1|0}if(W>0){var Q=H7(n,k.n(0).a11_1),J=k.n(0).c11_1>=0,Y=W,r1=ae(p),n1=V(),t1=r1.v_1,L=r1.w_1;if(t1<=L)do{var a1=t1;t1=t1+1|0,(T&1<<a1)!==0&&n1.f(a1)}while(a1!==L);for(var e1=m1(C1(n1,10)),i1=n1.j();i1.k();){var h1=i1.l(),v1=new wl(p.n(h1).j10_1);e1.f(v1)}c.f(new gl(Q,J,Y,e1))}}for(var p1=r.j();p1.k();){var j1=p1.l();j1.f11_1===0&&j1.e11_1!==0&&j1.g11_1<0&&(d=d+1|0)}var o1=Zj;qs(c,En([o1,Qj]));for(var b1=V(),f1=I0(),_1=r.j();_1.k();){var c1=_1.l();if(c1.c11_1<0&&c1.g11_1>=0){var G1=c1.a11_1.jj_1+":"+c1.g11_1,w1=f1.t1(G1),L1;if(w1==null){var N1=V();f1.r2(G1,N1),L1=N1}else L1=w1;L1.f(c1)}}for(var x1=f1.v1(),I1=Vj,k1=new K6(I1),g1=y0(x1,k1).j();g1.k();){var Z1=g1.l(),R1=H7(n,Z1.n(0).a11_1);b1.f(new kl(R1.jj_1+" "+R1.kj_1,Z1.o(),Lj(n,Z1.n(0).g11_1,e),Z1.n(0).g11_1))}for(var z1=I0(),s0=V(),r0=r.j();r0.k();){var $1=r0.l();$1.c11_1>=0&&s0.f($1)}for(var l0=m1(C1(s0,10)),J1=s0.j();J1.k();){var a0=J1.l(),Q1=a0.c11_1;l0.f(Q1)}var e0=r3(Rn(l0)).j();n:for(;e0.k();){for(var V1=e0.l(),w0=V(),c0=r.j();c0.k();){var k0=c0.l();k0.c11_1===V1&&w0.f(k0)}for(var B0=w0,u0=V(),S0=B0.j();S0.k();){var p0=S0.l();p0.g11_1>=0&&u0.f(p0)}var v0=u0,f0;r:{var b0;if(z(B0,A1)?b0=B0.m():b0=!1,b0){f0=0;break r}for(var m0=0,k2=B0.j();k2.k();){var Z0=k2.l();Z0.f11_1!==0&&(m0=m0+1|0,x4(m0))}f0=m0}var d0=B(f0,v0.o());if(z1.r2(V1,d0),v0.m())continue n;var R0=H1([3,0,1,2]),A0;r:{for(var G0=R0.j();G0.k();){var U0=G0.l(),N0;t:{var P0;if(z(v0,A1)?P0=v0.m():P0=!1,P0){N0=!1;break t}for(var C2=v0.j();C2.k();){var I2=C2.l();if(I2.g11_1===U0){N0=!0;break t}}N0=!1}if(N0){A0=U0;break r}}throw v2("Collection contains no element matching the predicate.")}var S2=A0,q0;if(!t&&!a){var n2;r:{var D0;if(z(r,A1)?D0=r.m():D0=!1,D0){n2=!0;break r}for(var f2=r.j();f2.k();){var T0=f2.l();if(T0.c11_1>=0&&T0.c11_1!==1){n2=!1;break r}}n2=!0}q0=n2}else q0=!1;var p2=q0,O2=b6(S1().yp(V1,t,a,p2).zb_1,"Frame \xB7 ","");b1.f(new kl(p2?O2:"Frame: "+O2,v0.o(),Fj(n,S2),S2))}for(var i2=xr(),K0=xr(),m2=r.j();m2.k();){var $0=m2.l();$0.c11_1<0&&($0.g11_1>=0?i2.f($0.d11_1):$0.f11_1!==0&&K0.f($0.d11_1))}return new D7(c,b1,d,i2,K0,z1,t)}function H7(n,r){var t=l_(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.jj_1===r.jj_1){a=i;break n}}throw v2("Collection contains no element matching the predicate.")}return a}function Zh(n,r){if(!S1().xp(r))return null;for(var t=V(),a=r.j();a.k();){var e=a.l();e.cp_1!==4&&t.f(e)}var i=new Me(t),l=Ha(i),u=l.w1(),s=rb,f=new Hr(s),_=tb(f),h=new Hr(_),c=yi(u,h),d=c==null?null:c.p1(),w;if(d==null)return null;w=d;var k=w,p=Z().zk_1.t1(k),m;p==null?m=null:m=H0().xr(p);var j=m,b;if(j==null)return null;b=j;for(var y=b,E=S1().lm_1,C=V(),I=E.j();I.k();){var q=I.l(),x=Z().zk_1.t1(q),A;x==null?A=null:A=H0().xr(x);var M=A;M==null||C.f(M)}var P=C;return"The frame is "+y+" here. Any one color works for it. Every frame part is made in: "+r2(P,", ")+"."}function Oj(n,r,t,a){for(var e=E0(),i=0,l=0,u=t.h11_1-1|0,s=t.i11_1-1|0,f=m1(C1(r,10)),_=r.j();_.k();){var h=_.l(),c=S1().s11(h);f.f(c)}for(var d=f,w=r.j(),k=0;w.k();){var p=k;k=k+1|0;for(var m=w.l(),j=d.n(p).j();j.k();){var b=j.l(),y=b.qb(),E=b.rb(),C=rc(y,E),I=e.t1(C);if(I==null||m.bp_1<I){var q=m.bp_1;e.r2(C,q)}if(m.cp_1!==4){var x=i;i=Math.min(x,y);var A=l;l=Math.min(A,E);var M=u;u=Math.max(M,y);var P=s;s=Math.max(P,E)}}}for(var T=I0(),O=m1(C1(r,10)),S=r.j();S.k();){var F=S.l(),N=F.cp_1;O.f(N)}for(var G=r3(Rn(O)).j();G.k();){var D=G.l(),K=0,U=0,W=r.j(),$=0;n:for(;W.k();){var H=$;$=$+1|0;var Q=W.l();if(Q.cp_1!==D)continue n;U=U+1|0;var J=d.n(H),Y;r:{var r1;if(z(J,A1)?r1=J.m():r1=!1,r1){Y=!0;break r}for(var n1=J.j();n1.k();){var t1=n1.l(),L=t1.qb(),a1=t1.rb(),e1=L>i&&L<u&&a1>l&&a1<s,i1,h1=e.t1(rc(L,a1));(h1??Q.bp_1)<Q.bp_1?i1=!0:i1=Q.bp_1>=a&&L>=0&&a1>=0&&L<t.h11_1&&a1<t.i11_1;var v1=i1;if(!(e1&&v1)){Y=!1;break r}}Y=!0}var p1=Y;p1&&(K=K+1|0)}var j1=B(K,U);T.r2(D,j1)}return T}function Qh(n,r,t,a,e){for(var i=Oj(n,r,t,a).w1(),l=V(),u=i.j();u.k();){var s=u.l();s.q1().zb_1>0&&l.f(s)}for(var f=m1(C1(l,10)),_=l.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=b6(S1().b12(c,!1,e).zb_1,"Frame \xB7 ",""),k=d.zb_1===d.ac_1?w+" (all "+d.ac_1+" parts)":w+" ("+d.zb_1+" of "+d.ac_1+" parts)";f.f(k)}var p=f;return p.m()?null:S1().xp(r)?"These frame parts end up behind the picture, where nobody sees them once it hangs, so any color you have works: "+r2(p,", ")+".":"The 2x6 plates on the back end up behind the picture, where nobody sees them once it hangs, so any color you have works."}function Nj(n,r){if(r.qi_1.m()||hr().c12(r.li_1.yj_1).o()<2)return null;var t=n.d12(r),a=t.qb(),e=t.rb(),i=r.li_1.yj_1.co()!=null?"baseplate":"backing plate",l=e===1?"The "+i+" is":"The "+e+" "+i+"s are",u,s;return a===e?s=!r.cj_1.m():s=!1,s?u=l+" covered completely, front and sides, so "+(e===1?"it":"they")+" can be any color the plate comes in.":a===e?u=l+" covered from the front and only the thin edge shows, so pick any color you like at the edge.":a>0?u=""+a+" of the "+e+" "+i+"s are covered completely and can be any color. The others show, so their color is part of the picture.":u=(e===1?"The "+i+" shows":"The "+i+"s show")+" between or around the studs, so "+(e===1?"its":"their")+" color is part of the picture.",u}function K6(n){this.e12_1=n}v(K6).ha=function(n,r){return this.e12_1(n,r)},v(K6).compare=function(n,r){return this.ha(n,r)},v(K6).h2=function(){return this.e12_1},v(K6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(K6).hashCode=function(){return q1(this.h2())};function $6(n){this.f12_1=n}v($6).ha=function(n,r){return this.f12_1(n,r)},v($6).compare=function(n,r){return this.ha(n,r)},v($6).h2=function(){return this.f12_1},v($6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v($6).hashCode=function(){return q1(this.h2())};function Hr(n){this.g12_1=n}v(Hr).ha=function(n,r){return this.g12_1(n,r)},v(Hr).compare=function(n,r){return this.ha(n,r)},v(Hr).h2=function(){return this.g12_1},v(Hr).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Hr).hashCode=function(){return q1(this.h2())};function Dj(n,r){var t=n.t1(r),a;if(t==null){var e=n.o();n.r2(r,e),a=e}else a=t;return a}function pl(n,r,t,a){return(r+16|0)<<21|(t+16|0)<<10|Dj(n,a)}function Vh(n,r,t,a,e,i,l,u,s,f){for(var _=0,h=s.o(),c=new Int32Array(h);_<h;){var d=_,w=s.n(d),k=w.qb(),p=w.rb(),m=f?u.p11_1.bp_1+W7(er(),u.p11_1.vo_1)|0:u.p11_1.bp_1,j=(f?n:r).t1(pl(l,k,p,m)),b;if(j!=null){var y;if(t.n(j).r11_1){var E=a._v;a._v=E+1|0,y=E}else y=j;b=y}else if(m===(f?8:e)){var C=i.o11(k,p);b=C<0?-1:536870912+C|0}else b=-1;c[d]=b,_=_+1|0}return c}function zj(n){return function(r){return n.n(r).p11_1.vo_1.pj_1?1:0}}function Gj(n){return function(r){return-n.n(r).p11_1.cp_1|0}}function Wj(n){return n}function Uj(n){return n.ac_1}function Xj(n){return n.zb_1}function Hj(n){return n.zb_1}function Kj(n){return n.ac_1}function nc(n,r,t,a,e,i,l){var u=l?n.t1(i.x11_1+W7(er(),i.t11_1)|0):r.t1(i.x11_1),s;if(u==null){for(var f=0,_=i.w11_1,h=new Int32Array(_);f<_;)h[f]=-1,f=f+1|0;return h}else s=u;for(var c=s,d=0,w=i.w11_1,k=new Int32Array(w);d<w;){var p=d,m=c[(i.v11_1-t|0)+p|0],j;if(m<0)j=-1;else if(a.n(m).a12_1){var b=e._v;e._v=b+1|0,j=b}else j=m;k[p]=j,d=d+1|0}return k}function $j(n){return function(r){return n.n(r).t11_1.pj_1?1:0}}function Jj(n){return function(r){return-n.n(r).x11_1|0}}function Yj(n){return n}function Zj(n){return n.rz_1?1:0}function Qj(n){return n.qz_1.y1_1}function Vj(n,r){var t=H7(er(),n.n(0).a11_1).y1_1,a=H7(er(),r.n(0).a11_1).y1_1;return i0(t,a)}function nb(n,r){var t=n.ac_1,a=r.ac_1;return i0(t,a)}function K7(n){return(g(n.oh_1,299)+g(n.ph_1,587)|0)+g(n.qh_1,114)|0}function Me(n){this.h12_1=n}v(Me).p2=function(){return this.h12_1.j()},v(Me).rq=function(n){return n.wo_1},v(Me).q2=function(n){return this.rq(n)};function rb(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function tb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=i0(i,l)}return e}}function rc(n,r){return(n+16|0)<<12|(r+16|0)}function J6(){ml=this,this.m10_1=0,this.n10_1=1,this.o10_1=2,this.p10_1=3,this.q10_1=4,this.r10_1=new xe(1,H1([B(1,F6()),B(2,$n()),B(4,ke()),B(6,S5()),B(8,P5())])),this.s10_1=new xe(2,H1([B(2,d7()),B(3,M5()),B(4,g3()),B(6,je()),B(8,p7()),B(12,E5()),B(16,y5())])),this.t10_1=new xe(1,H1([B(1,Q3()),B(2,b7()),B(4,x5()),B(6,q5()),B(8,I5())])),this.u10_1=new xe(1,H1([B(1,pe()),B(2,w7()),B(3,O6()),B(4,me()),B(6,B5()),B(8,m7())])),this.v10_1=H1([this.r10_1,this.s10_1,this.t10_1,this.u10_1]),this.w10_1=H1([new ga(H1([b7(),Q3()]),new Int32Array(0),!1),new ga(H1([Q3(),Q3(),Q3()]),new Int32Array(0),!1)]),this.x10_1=536870912,this.y10_1=1073741824,this.z10_1=8}v(J6).i12=function(n){var r=n.li_1.xj_1.equals(w2());if(r)return X7(this,Tj(this,n),!0,!1,n.li_1.yj_1);for(var t=Fa(n.qi_1),a=t==null?null:t.io_1,e=a==null?null:a.mj_1,i=n.qi_1,l=m1(C1(i,10)),u=i.j();u.k();){var s=u.l(),f=new Int32Array([s.ko_1,s.lo_1,s.mo_1,s.no_1]);l.f(f)}var _=new ka(l,n.mi_1,n.ni_1,e),h=V(),c=7,d=n.pi_1.j();n:for(;d.k();){var w=d.l(),k=z7(this,w.io_1);if(k.m())continue n;for(var p=0,m=g(w.mo_1,w.no_1),j=new Int32Array(m);p<m;){var b=p,y=_.o11(w.ko_1+(b%w.mo_1|0)|0,w.lo_1+(b/w.mo_1|0)|0);j[b]=y<0?-1:536870912+y|0,p=p+1|0}var E=j,C=new G7(w.io_1,w.jo_1.eh_1,-1,w.ho_1);pa(this,E)===1?(C.e11_1=c,C.f11_1=Ae(this,w.io_1,w.jo_1.eh_1,k,c)):C.g11_1=_.j11_1?0:1,h.f(C)}var I=n.li_1.yj_1.equals(sn())?40:16;return h.p(Jh(this,n.cj_1,_,I)),X7(this,h,!1,n.li_1.yj_1.co()!=null,n.li_1.yj_1)},v(J6).j12=function(n,r,t,a,e,i){if(a){for(var l=m1(C1(n,10)),u=n.j();u.k();){var s=u.l(),f=new U7(s.vo_1,s.wo_1,s.xo_1,s.zo_1,s.bp_1,s.cp_1,-1);l.f(f)}return X7(this,Yh(this,l),!0,!1,null)}return X7(this,Jh(this,n,new ka(i,r,t,null),16),!1,e,null)},v(J6).k12=function(n){var r=V();r.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),r.f("To change a color, change it everywhere: every part with that color number, on every page. Then the picture stays in one piece.");for(var t=n.wi_1.w1(),a=V(),e=t.j();e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=Z().zk_1.t1(l),f;s==null?f=null:f=B(s,u);var _=f;_==null||a.f(_)}var h=nb,c=new $6(h),d=y0(a,c);if(d.o()>=2){var w;n:{var k=d.j();if(!k.k())throw e2();var p=k.l();if(!k.k()){w=p;break n}var m=p,j=K7(m.zb_1);do{var b=k.l(),y=K7(b.zb_1);u2(j,y)<0&&(p=b,j=y)}while(k.k());w=p}var E=w,C;n:{var I=d.j();if(!I.k())throw e2();var q=I.l();if(!I.k()){C=q;break n}var x=q,A=K7(x.zb_1);do{var M=I.l(),P=K7(M.zb_1);u2(A,P)>0&&(q=M,A=P)}while(I.k());C=q}var T=C;E.ac_1!==T.ac_1&&r.f("This picture runs from "+H0().xr(E.zb_1)+" (No. "+E.ac_1+"), its lightest color, to "+(H0().xr(T.zb_1)+" (No. "+T.ac_1+"), its darkest. When you swap, put a light color where a ")+"light one was and a dark one where a dark one was: light next to dark is what keeps the picture clear.")}var O=n.li_1.xj_1.equals(w2()),S=Zh(this,n.cj_1);if(S==null||r.f(S),O)return r;for(var F=Fa(n.qi_1),N=F==null?null:F.io_1,G=N==null?null:N.mj_1,D=n.qi_1,K=m1(C1(D,10)),U=D.j();U.k();){var W=U.l(),$=new Int32Array([W.ko_1,W.lo_1,W.mo_1,W.no_1]);K.f($)}var H=new ka(K,n.mi_1,n.ni_1,G),Q=n.li_1.yj_1.equals(sn())?40:16,J=Qh(this,n.cj_1,H,Q,n.li_1.yj_1.co()!=null);J==null||r.f(J);var Y=Nj(this,n);return Y==null||r.f(Y),r},v(J6).l12=function(n,r,t,a,e,i){var l=V(),u=Zh(this,n);if(u==null||l.f(u),!a){var s=Qh(this,n,new ka(i,r,t,null),16,e);s==null||l.f(s)}return l.m()&&l.f("The colors shown are just one idea. Build it in any colors you like, or the ones you already have."),l},v(J6).d12=function(n){for(var r=n.mi_1,t=n.ni_1,a=Br(g(r,t)),e=n.pi_1.j();e.k();){var i=e.l();if(!g0().m12(i.io_1,n.li_1)){var l=0,u=i.no_1;if(l<u)do{var s=l;l=l+1|0;var f=0,_=i.mo_1;if(f<_)do{var h=f;f=f+1|0,a[(g(i.lo_1+s|0,r)+i.ko_1|0)+h|0]=!0}while(f<_)}while(l<u)}}for(var c=xr(),d=n.cj_1.j();d.k();){var w=d.l();if(w.bp_1<=0)for(var k=S1().s11(w).j();k.k();){var p=k.l(),m=p.qb(),j=p.rb();c.f((m+16|0)<<12|(j+16|0))}}for(var b=0,y=n.qi_1.j();y.k();){var E=y.l(),C=!0,I=E.lo_1,q=E.lo_1+E.io_1.nj_1|0;if(I<q)n:do{var x=I;I=I+1|0;var A=E.ko_1,M=E.ko_1+E.io_1.mj_1|0;if(A<M)do{var P=A;A=A+1|0;var T=P<r&&x<t&&a[g(x,r)+P|0]||c.r((P+16|0)<<12|(x+16|0));if(!T){C=!1;break n}}while(A<M)}while(I<q);C&&(b=b+1|0)}return B(b,n.qi_1.o())};var ml;function er(){return ml==null&&new J6,ml}function jl(){return H6(),Gh}function ab(){return H6(),Wh}function eb(){return H6(),Uh}function tc(){return H6(),Xh}function Pe(n,r,t){b8(n,this),_0(this,Pe),this.n12_1=r,this.o12_1=t}function bl(n,r,t,a){this.p12_1=n,this.q12_1=r,this.r12_1=t,this.s12_1=a}v(bl).t12=function(){return j0(this.s12_1-this.r12_1|0,0)};function ac(n,r,t,a){this.u12_1=n,this.v12_1=r,this.w12_1=t,this.x12_1=a}function ec(n,r,t,a,e,i,l,u,s,f,_){this.y12_1=n,this.z12_1=r,this.a13_1=t,this.b13_1=a,this.c13_1=e,this.d13_1=i,this.e13_1=l,this.f13_1=u,this.g13_1=s,this.h13_1=f,this.i13_1=_}function ic(n,r,t,a,e){this.j13_1=n,this.k13_1=r,this.l13_1=t,this.m13_1=a,this.n13_1=e}function yl(n,r,t){this.el_1=n,this.fl_1=r,this.gl_1=t}function ib(n,r,t,a,e,i){var l=i.jk_1,u=n9(I3.p13(l).q13(l.ll_1));if(!e&&a>0){var s=l.hl_1.ox_1,f=u.t1(l.hl_1.ox_1),_=(f??0)-a|0;u.r2(s,_)}for(var h=u.w1(),c=V(),d=h.j();d.k();){var w=d.l(),k;if(w.q1()>0){var p=Z().zk_1,m=w.p1();k=(z(p,o0)?p:d1()).r1(m)}else k=!1;k&&c.f(w)}for(var j=ub,b=new Y6(j),y=y0(c,b),E=0,C=y.o(),I=new Int32Array(C);E<C;){var q=E;I[q]=y.n(q).p1(),E=E+1|0}for(var x=I,A=0,M=y.o(),P=new Int32Array(M);A<M;){var T=A;P[T]=y.n(T).q1(),A=A+1|0}for(var O=P,S=Z7.s13(r,t.dx_1,t.ex_1,x,O,i.dk_1),F=0,N=S.length,G=new Int32Array(N);F<N;){var D=F;G[D]=x[S[D]],F=F+1|0}return G}function lb(n,r,t){for(var a=a6.u13(),e=n9(t),i=r.jl_1.w1(),l=_b,u=new Z6(l),s=y0(i,u),f=V(),_=s.j();_.k();){var h=_.l(),c;n:{var d=h.p1(),w=h.q1(),k=a.y13_1.t1(d),p;if(k==null){c=null;break n}else p=k;for(var m=p,j=0,b=0;(b+3|0)<m.j14_1.length;){var y=a.v13_1.n(m.j14_1[b]),E=y.m14_1;if(E!=null){var C=new C3(E,a.w13_1.n(m.j14_1[b+1|0]).q14_1),I=g(m.j14_1[b+2|0]+(r.kl_1?m.j14_1[b+3|0]:0)|0,w),q=e.t1(C),x=q??0,A=Math.min(I,x);if(A>0){var M=x-A|0;e.r2(C,M),j=j+A|0}}b=b+4|0}c=new ac(m.b14_1,m.c14_1,w,j)}var P=c;P==null||f.f(P)}return f}function Y6(n){this.u14_1=n}v(Y6).ha=function(n,r){return this.u14_1(n,r)},v(Y6).compare=function(n,r){return this.ha(n,r)},v(Y6).h2=function(){return this.u14_1},v(Y6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Y6).hashCode=function(){return q1(this.h2())};function ir(n){this.v14_1=n}v(ir).ha=function(n,r){return this.v14_1(n,r)},v(ir).compare=function(n,r){return this.ha(n,r)},v(ir).h2=function(){return this.v14_1},v(ir).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ir).hashCode=function(){return q1(this.h2())};function Z6(n){this.w14_1=n}v(Z6).ha=function(n,r){return this.w14_1(n,r)},v(Z6).compare=function(n,r){return this.ha(n,r)},v(Z6).h2=function(){return this.w14_1},v(Z6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(Z6).hashCode=function(){return q1(this.h2())};function El(n){var r=n*1e3;return L0(r)/1e3}function ub(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function lc(n,r,t,a){for(var e=n.ll_1.zx_1.j();e.k();){var i=e.l(),l=new C3(i,a),u=r.t1(l),s;if(u==null){var f=t.ip(i,a);r.r2(l,f),s=f}else s=u;var _=s;if(_>0){var h=_-1|0;return r.r2(l,h),i}}return Y2(n.ll_1.zx_1)}function sb(n,r){var t=r.s12_1,a=n.s12_1;return i0(t,a)}function vb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.p12_1.y1_1,l=t.p12_1.y1_1;e=i0(i,l)}return e}}function fb(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=r.q12_1.eh_1,l=t.q12_1.eh_1;e=i0(i,l)}return e}}function ob(n){return n.jj_1}function _b(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function Y4(){this.ji_1=11}v(Y4).x14=function(n){return n.xj_1.equals(w2())?ll():n.jk_1.hl_1.jx_1},v(Y4).xq=function(n){return n.jk_1.ey()?n.km(o,o,o,nr(),n.yj_1.equals(be())?In():n.yj_1):n},v(Y4).y14=function(n,r,t,a,e){var i=I3.p13(n),l=i.z14(n.ll_1),u=n.hl_1.wl()?n.hl_1.sx(r,t,a,e):new vn(0,0,r,t),s=n.hl_1.wl()&&n.hl_1.jx_1.equals(Ie()),f=s?0:g(r,t)-u.fx()|0,_;if(f>0){var h=i.q13(n.ll_1).t1(n.hl_1.ox_1);_=h??0}else _=0;var c=_,d=u.fx()+f|0;return new ic(d<=l&&f<=c,d,l,f,c)},v(Y4).a15=function(n,r,t,a,e){var i=r>=t,l=i?t/r:r/t,u=I3.p13(n).z14(n.ll_1),s=n.hl_1.wl()&&n.hl_1.jx_1.equals(Ie()),f=1024;if(16<=f)n:do{var _=f;f=f+-1|0;var h=F1(L0(_*l),16,1024),c=i?B(_,h):B(h,_),d=c.qb(),w=c.rb();if(!s&&g(d,w)>u)continue n;if(this.y14(n,d,w,a,e).j13_1)return B(d,w)}while(16<=f);return null},v(Y4).b15=function(n,r,t,a,e){var i=this.y14(n,r,t,a,e);if(i.j13_1)return null;var l;if(i.m13_1>i.n13_1){var u=Z().zk_1.t1(n.hl_1.ox_1),s=u==null?null:u.fh_1,f=s??"that color";l="The border needs "+i.m13_1+" "+f+" pieces, but your sets have "+i.n13_1+"."}else l=""+r+" x "+t+" needs "+i.k13_1+" pieces, but your sets have "+i.l13_1+" usable 1x1 pieces.";return l},v(Y4).c15=function(n){return n.ey()?I3.p13(n).q13(n.ll_1):null},v(Y4).sq=function(n,r){var t=this.xq(r),a=F1(t.uj_1,16,1024),e=F1(t.vj_1,16,1024),i=t.jk_1,l=t.xj_1.equals(w2());if(i.ey()){var u=this.b15(i,a,e,n.on_1,n.pn_1);if(u!=null){var s=T4.a15(i,a,e,n.on_1,n.pn_1),f=s==null?null:s.zb_1;throw new Pe(u,f,s==null?null:s.ac_1)}}var _=i.hl_1.wl()?i.hl_1.rx(a,e,n.on_1,n.pn_1,l):new vn(0,0,a,e),h=new Int32Array(g(n.on_1,n.pn_1));if(n.rn(h,0,n.on_1,0,0,n.on_1,n.pn_1),i.fy()){var c=ca,d=h,w=_.dx_1,k=_.ex_1,p=Math.max(w,k);h=c.yy(d,n.on_1,n.pn_1,i.ml_1,i.nl_1,p)}for(var m=this.d15(h,n.on_1,n.pn_1,_.dx_1,_.ex_1,t,l),j=i.hl_1.wl()&&this.x14(t).equals(Ie()),b=j?11:i.hl_1.ox_1,y=i.ey()?ib(this,m,_,g(a,e)-_.fx()|0,j,t):l4.tq(c3.wq(Z7.e15(m,_.dx_1,_.ex_1,c3.vq(t),t.ek_1,t.dk_1),_.dx_1,_.ex_1,t),_.dx_1,_.ex_1,i.vl_1),E=0,C=g(a,e),I=new Int32Array(C);E<C;)I[E]=b,E=E+1|0;var q=I,x=0,A=_.ex_1;if(x<A)do{var M=x;x=x+1|0;var P=g(_.cx_1+M|0,a)+_.bx_1|0,T=g(M,_.dx_1),O=g(M+1|0,_.dx_1),S=y;y2(S,q,P,T,O)}while(x<A);var F=i.hl_1.wl()?i.by(i.hl_1.ux(o,o,o,o,o,o,o,_)):i;return c3.uq(q,t.km(a,e,o,o,o,o,o,o,o,o,o,o,o,o,o,F))},v(Y4).d15=function(n,r,t,a,e,i,l){var u=l?a*5/(e*6):a/e,s=r/t,f,_,h,c;s>u?(_=t,f=F1(L0(t*u),1,r),h=(r-f|0)/2|0,c=0):(f=r,_=F1(L0(r/u),1,t),h=0,c=(t-_|0)/2|0);var d=El(i.gk_1)*255,w=El(i.hk_1),k=El(i.ik_1),p=new Int32Array(g(g(a,e),3)),m=0;if(m<e)do{var j=m;m=m+1|0;var b=F1(g(j,_)/e|0,0,_-1|0),y=b+1|0,E=g(j+1|0,_)/e|0,C=Math.max(y,E),I=j2(C,_),q=0;if(q<a)do{var x=q;q=q+1|0;for(var A=F1(g(x,f)/a|0,0,f-1|0),M=A+1|0,P=g(x+1|0,f)/a|0,T=Math.max(M,P),O=j2(T,f),S=new l1(0,0),F=new l1(0,0),N=new l1(0,0),G=0,D=(I-b|0)/6|0,K=Math.max(1,D),U=(O-A|0)/6|0,W=Math.max(1,U),$=b;$<I;){for(var H=A;H<O;){var Q=n[(g(c+$|0,r)+h|0)+H|0],J=S,Y=Q>>16&255;S=V2(J,C0(Y));var r1=F,n1=Q>>8&255;F=V2(r1,C0(n1));var t1=N,L=Q&255;N=V2(t1,C0(L)),G=G+1|0,H=H+W|0}$=$+K|0}var a1=(G4(S)/G-128)*w+128+d,e1=(G4(F)/G-128)*w+128+d,i1=(G4(N)/G-128)*w+128+d,h1=.299*a1+.587*e1+.114*i1;a1=h1+(a1-h1)*k,e1=h1+(e1-h1)*k,i1=h1+(i1-h1)*k;var v1=g(g(j,a)+x|0,3);p[v1]=F1(L0(a1),0,255),p[v1+1|0]=F1(L0(e1),0,255),p[v1+2|0]=F1(L0(i1),0,255)}while(q<a)}while(m<e);return p},v(Y4).fn=function(n,r,t,a,e){var i=a.jk_1,l=i.hl_1.wl()&&this.x14(a).equals(Ie());if(!l&&!i.ey()&&e==null)return null;var u=i.hl_1.qx_1,s=u??(i.hl_1.wl()?i.hl_1.sx(r,t,r,t):new vn(0,0,r,t)),f;if(l||e!=null){for(var _=0,h=g(r,t),c=Br(h);_<h;){var d=_,w;l&&!s.gx(d%r|0,d/r|0)?w=!0:w=(e==null?null:e[d])===!0,c[d]=w,_=_+1|0}f=c}else f=null;var k=f;if(!i.ey())return new yl(k,null,null);var p=I3.p13(i),m=g(r,t),j=Array(m),b=E0(),y=0,E=n.length-1|0;if(y<=E)do{var C=y;y=y+1|0;var I;(k==null?null:k[C])!==!0?I=!s.gx(C%r|0,C/r|0):I=!1,I&&(j[C]=lc(i,b,p,n[C]))}while(y<=E);var q=0,x=(t+15|0)/16|0;if(q<x)do{var A=q;q=q+1|0;var M=0,P=(r+15|0)/16|0;if(M<P)do{var T=M;M=M+1|0;var O=g(A,16),S=g(A,16)+16|0,F=Math.min(t,S);if(O<F)do{var N=O;O=O+1|0;var G=g(T,16),D=g(T,16)+16|0,K=Math.min(r,D);if(G<K)do{var U=G;G=G+1|0;var W=g(N,r)+U|0,$;(k==null?null:k[W])!==!0?$=j[W]==null:$=!1,$&&(j[W]=lc(i,b,p,n[W]))}while(G<K)}while(O<F)}while(M<P)}while(q<x);return new yl(k,j,p)},v(Y4).dl=function(n,r,t,a,e,i){return e=e===o?null:e,i===o?this.fn(n,r,t,a,e):i.fn.call(this,n,r,t,a,e)},v(Y4).hn=function(n,r,t){for(var a=n.ll_1,e=j0(C1(t,10),16),i=mn(e),l=t.j();l.k();){var u=l.l(),s=B(new C3(u.pg_1,u.qg_1.eh_1),u.rg_1);i.r2(s.zb_1,s.ac_1)}for(var f=i,_=r.gp_1.u1(),h=V(),c=_.j();c.k();){var d=c.l();a.zx_1.r(d.f15_1)&&h.f(d)}for(var w=h,k=f.u1(),p=V(),m=k.j();m.k();){var j=m.l();a.zx_1.r(j.f15_1)&&p.f(j)}for(var b=u6(Z2(w,p)),y=V(),E=b.j();E.k();){var C=E.l(),I=Z().zk_1.t1(C.g15_1),q;if(I==null)q=null;else{var x=r.ip(C.f15_1,C.g15_1),A=f.t1(C);q=new bl(C.f15_1,I,x,A??0)}var M=q;M==null||y.f(M)}for(var P=y,T=sb,O=new ir(T),S=vb(O),F=new ir(S),N=fb(F),G=new ir(N),D=y0(P,G),K=0,U=t.j();U.k();){var W=U.l(),$=K;K=$+j0(W.rg_1-W.bh_1|0,0)|0}for(var H=K,Q=V(),J=D.j();J.k();){var Y=J.l();Y.s12_1>0&&Q.f(Y)}for(var r1=m1(C1(Q,10)),n1=Q.j();n1.k();){var t1=n1.l(),L=t1.p12_1;r1.f(L)}for(var a1=u6(r1),e1=V(),i1=D.j();i1.k();){var h1=i1.l();h1.p12_1.equals(ea())&&e1.f(h1)}for(var v1=0,p1=e1.j();p1.k();){var j1=p1.l(),o1=v1,b1=r.hp_1.t1(j1.q12_1.eh_1),f1=b1??0;v1=o1+F1(j1.s12_1-(j1.r12_1-f1|0)|0,0,f1)|0}var _1=v1,c1=V();a1.o()>1&&c1.f("This build mixes "+r2(a1,", ",o,o,o,o,ob)+". Their shapes and shine differ, so choose a single stud style for a more even look."),_1>0&&c1.f(""+_1+" round plates are the open-stud 85861 variant from your sets. They are listed as 4073 and show a small hole."),n.kl_1&&c1.f("Spare parts are included. Sets ship only a few of each, and not every set has them."),H>0&&c1.f(""+H+" pieces are not in your sets, mainly backing, and are priced as additional parts.");for(var G1=c1.y3(),w1=0,L1=D.j();L1.k();){var N1=L1.l(),x1=w1;w1=x1+N1.s12_1|0}for(var I1=w1,k1=0,g1=D.j();g1.k();){var Z1=g1.l(),R1=k1;k1=R1+Z1.r12_1|0}for(var z1=k1,s0=0,r0=D.j();r0.k();){var $1=r0.l(),l0=s0;s0=l0+$1.t12()|0}for(var J1=s0,a0=0,Q1=t.j();Q1.k();){var e0=Q1.l(),V1=a0;a0=V1+e0.wg_1}for(var w0=a0,c0=0,k0=t.j();k0.k();){var B0=k0.l(),u0=c0;c0=u0+B0.xg_1}for(var S0=c0,p0=0,v0=t.j();v0.k();){var f0=v0.l(),b0=p0;p0=b0+f0.ug_1*f0.bh_1}var m0=p0;return new ec(D,I1,z1,J1,w0,S0,m0,a1,_1,lb(this,n,f),G1)},v(Y4).ki=function(n){if(n.xi_1==null)return n;for(var r=n.ui_1,t=V(),a=r.j();a.k();){var e=a.l(),i=e.rg_1-e.bh_1|0,l;if(i<=0)l=null;else{var u=e.ug_1*i,s=e.vg_1*i;l=e.su(o,o,i,o,o,o,o,u,s,o,o,o,0)}var f=l;f==null||t.f(f)}var _=t;return n.cv(o,o,o,o,o,o,o,o,o,_)};var T4;function rq(){return T4}function hb(n,r,t,a,e,i,l,u,s,f,_){var h=_.length,c=new Int32Array(g(h,a)),d=0,w=e.length-1|0;if(d<=w)do{var k=d;d=d+1|0;var p=g(e[k],a)+(k/t|0)|0;c[p]=c[p]+1|0}while(d<=w);var m=0;if(m<h)do{var j=m;m=m+1|0;var b=1;if(b<a)do{var y=b;b=b+1|0;var E=g(j,a)+y|0;c[E]=c[E]+c[(g(j,a)+y|0)-1|0]|0}while(b<a)}while(m<h);for(var C=0,I=new Int32Array(h);C<h;){var q=C,x=l[q]/25|0;I[q]=Math.max(2,x),C=C+1|0}for(var A=I,M=0,P=r.length,T=new Int32Array(P);M<P;){var O=M;T[O]=g(r[O],16),M=M+1|0}for(var S=T,F=l.slice(),N=new Int32Array(h),G=new Int32Array(e.length),D=0,K=Array(h);D<h;){var U=D;K[U]=K2(Z().zk_1,_[U]),D=D+1|0}var W=K,$=0;if($<a)do{var H=$;$=$+1|0;var Q=0;if(Q<t)do{var J=Q;Q=Q+1|0;var Y=g(H,t)+J|0,r1=F1((S[g(Y,3)]+8|0)>>4,0,255),n1=F1((S[g(Y,3)+1|0]+8|0)>>4,0,255),t1=F1((S[g(Y,3)+2|0]+8|0)>>4,0,255),L=Z3(r1,n1,t1),a1=L[0]*32,e1=L0(a1),i1=L[1]*32,h1=L0(i1),v1=L[2]*32,p1=L0(v1),j1=-1,o1=2147483647,b1=-1,f1=2147483647,_1=0;if(_1<h)n:do{var c1=_1;if(_1=_1+1|0,F[c1]<=0)continue n;var G1=e1-u[c1]|0,w1=h1-s[c1]|0,L1=p1-f[c1]|0,N1=((g(G1,G1)+g(w1,w1)|0)+g(L1,L1)|0)+i[c1]|0;N1<f1&&(f1=N1,b1=c1),N[c1]<(c[g(c1,a)+H|0]+A[c1]|0)&&N1<o1&&(o1=N1,j1=c1)}while(_1<h);var x1=j1>=0?j1:b1;G[Y]=x1,F[x1]=F[x1]-1|0,N[x1]=N[x1]+1|0;var I1=g(g(r1-W[x1].oh_1|0,16),58)/100|0,k1=g(g(n1-W[x1].ph_1|0,16),58)/100|0,g1=g(g(t1-W[x1].qh_1|0,16),58)/100|0;J7(t,a,S,I1,k1,g1,J+1|0,H,7),J7(t,a,S,I1,k1,g1,J-1|0,H+1|0,3),J7(t,a,S,I1,k1,g1,J,H+1|0,5),J7(t,a,S,I1,k1,g1,J+1|0,H+1|0,1)}while(Q<t)}while($<a);return G}function Kr(n,r,t,a,e,i,l,u){var s=n[l]-r[u]|0,f=t[l]-a[u]|0,_=e[l]-i[u]|0;return(g(s,s)+g(f,f)|0)+g(_,_)|0}function cb(n){return function(r){return n[r]}}function db(n){return n}function $7(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return X;var f=g(g(u,n)+l|0,3);t[f]=F1(t[f]+(g(a,s)/16|0)|0,0,4080),t[f+1|0]=F1(t[f+1|0]+(g(e,s)/16|0)|0,0,4080),t[f+2|0]=F1(t[f+2|0]+(g(i,s)/16|0)|0,0,4080)}function J7(n,r,t,a,e,i,l,u,s){if(!(0<=l&&l<n)||!(0<=u&&u<r))return X;var f=g(g(u,n)+l|0,3);t[f]=F1(t[f]+(g(a,s)/16|0)|0,0,4080),t[f+1|0]=F1(t[f+1|0]+(g(e,s)/16|0)|0,0,4080),t[f+2|0]=F1(t[f+2|0]+(g(i,s)/16|0)|0,0,4080)}function Y7(){this.r13_1=32}v(Y7).s13=function(n,r,t,a,e,i){var l=g(r,t),u=a.length;if(!(u>0&&Eu(e)>=l)){var s="Not enough pieces";throw y1(u1(s))}var f=new Int32Array(u),_=new Int32Array(u),h=new Int32Array(u),c=0;if(c<u)do{var d=c;c=c+1|0;var w=K2(Z().zk_1,a[d]),k=Z3(w.oh_1,w.ph_1,w.qh_1),p=k[0]*32;f[d]=L0(p);var m=k[1]*32;_[d]=L0(m);var j=k[2]*32;h[d]=L0(j)}while(c<u);var b=new Int32Array(l),y=new Int32Array(l),E=new Int32Array(l),C=0;if(C<l)do{var I=C;C=C+1|0;var q=Z3(n[g(I,3)],n[g(I,3)+1|0],n[g(I,3)+2|0]),x=q[0]*32;b[I]=L0(x);var A=q[1]*32;y[I]=L0(A);var M=q[2]*32;E[I]=L0(M)}while(C<l);var P=new Int32Array(u),T=new Int32Array(l),O=new Int32Array(l),S=new Int32Array(u),F=0;if(F<48)do{var N=F;F=F+1|0,Yw(S,0);var G=0;if(G<l)do{var D=G;G=G+1|0;var K=-1,U=2147483647,W=2147483647,$=0;if($<u)do{var H=$;$=$+1|0;var Q=Kr(b,f,y,_,E,h,D,H)+P[H]|0;Q<U?(W=U,U=Q,K=H):Q<W&&(W=Q)}while($<u);T[D]=K,O[D]=W===2147483647?536870911:W-U|0;var J=K;S[J]=S[J]+1|0}while(G<l);var Y=!1,r1=0;if(r1<u)r:do{var n1=r1;r1=r1+1|0;var t1=S[n1]-e[n1]|0;if(t1<=0)continue r;Y=!0;var L=new Int32Array(S[n1]),a1=0,e1=0;if(e1<l)do{var i1=e1;if(e1=e1+1|0,T[i1]===n1){var h1=a1;a1=h1+1|0,L[h1]=O[i1]}}while(e1<l);Qw(L),P[n1]=j2((P[n1]+j2(L[t1-1|0],16777216)|0)+1|0,268435456)}while(r1<u)}while(Y&&F<48);var v1=0;if(v1<u)n:do{var p1=v1;if(v1=v1+1|0,S[p1]<=e[p1])continue n;var j1=q4(0,l),o1=V(),b1=j1.v_1,f1=j1.w_1;if(b1<=f1)do{var _1=b1;b1=b1+1|0,T[_1]===p1&&o1.f(_1)}while(_1!==f1);var c1=o1,G1=cb(O),w1=y0(c1,En([G1,db])),L1=w1.j();r:for(;L1.k();){var N1=L1.l();if(S[p1]<=e[p1])break r;var x1=-1,I1=2147483647,k1=0;if(k1<u)do{var g1=k1;if(k1=k1+1|0,g1!==p1&&S[g1]<e[g1]){var Z1=Kr(b,f,y,_,E,h,N1,g1);Z1<I1&&(I1=Z1,x1=g1)}}while(k1<u);T[N1]=x1,S[p1]=S[p1]-1|0;var R1=x1;S[R1]=S[R1]+1|0}}while(v1<u);if(i)return hb(this,n,r,t,T,P,e,f,_,h,a);var z1=0;if(z1<2)do{var s0=z1;z1=z1+1|0;var r0=0;if(r0<l)do{var $1=r0;r0=r0+1|0;var l0=Kr(b,f,y,_,E,h,$1,T[$1]),J1=T[$1],a0=l0,Q1=0;if(Q1<u)do{var e0=Q1;if(Q1=Q1+1|0,S[e0]<e[e0]){var V1=Kr(b,f,y,_,E,h,$1,e0);V1<a0&&(a0=V1,J1=e0)}}while(Q1<u);if(J1!==T[$1]){var w0=T[$1];S[w0]=S[w0]-1|0;var c0=J1;S[c0]=S[c0]+1|0,T[$1]=J1}}while(r0<l)}while(z1<2);var k0=49734321,B0=g(l,6),u0=0;if(u0<B0)do{var S0=u0;u0=u0+1|0,k0=g(k0,1103515245)+12345|0;var p0=((k0>>>8|0)&1048575)%l|0;k0=g(k0,1103515245)+12345|0;var v0=((k0>>>8|0)&1048575)%l|0,f0=T[p0],b0=T[v0];f0!==b0&&(Kr(b,f,y,_,E,h,p0,b0)+Kr(b,f,y,_,E,h,v0,f0)|0)<(Kr(b,f,y,_,E,h,p0,f0)+Kr(b,f,y,_,E,h,v0,b0)|0)&&(T[p0]=b0,T[v0]=f0)}while(u0<B0);return T},v(Y7).e15=function(n,r,t,a,e,i){for(var l=a.o(),u=new Int32Array(l),s=new Int32Array(l),f=new Int32Array(l),_=0,h=new Float64Array(l);_<l;){var c=_,d;if(!e.equals(C7()))d=0;else{var w;switch(a.n(c).hh_1.y1_1){case 0:w=0;break;case 1:w=4.8;break;case 2:w=14.5;break;default:Fn();break}d=w}h[c]=d,_=_+1|0}var k=h,p=0;if(p<l)do{var m=p;p=p+1|0;var j=Z3(a.n(m).oh_1,a.n(m).ph_1,a.n(m).qh_1),b=j[0]*32;u[m]=L0(b);var y=j[1]*32;s[m]=L0(y);var E=j[2]*32;f[m]=L0(E)}while(p<l);for(var C=0,I=n.length,q=new Int32Array(I);C<I;){var x=C;q[x]=g(n[x],16),C=C+1|0}var A=q,M=new Int32Array(g(r,t)),P=0;if(P<t)do{var T=P;P=P+1|0;var O=0;if(O<r)n:do{var S=O;O=O+1|0;var F=g(T,r)+S|0,N=F1((A[g(F,3)]+8|0)>>4,0,255),G=F1((A[g(F,3)+1|0]+8|0)>>4,0,255),D=F1((A[g(F,3)+2|0]+8|0)>>4,0,255),K=Z3(N,G,D),U=K[0]*32,W=L0(U),$=K[1]*32,H=L0($),Q=K[2]*32,J=L0(Q),Y=0,r1=17976931348623157e292,n1=0;if(n1<l)do{var t1=n1;n1=n1+1|0;var L=W-u[t1]|0,a1=H-s[t1]|0,e1=J-f[t1]|0,i1=(g(L,L)+g(a1,a1)|0)+g(e1,e1)|0,h1=Math.sqrt(i1)/32+k[t1];h1<r1&&(r1=h1,Y=t1)}while(n1<l);if(M[F]=a.n(Y).eh_1,!i)continue n;var v1=g(g(N-a.n(Y).oh_1|0,16),58)/100|0,p1=g(g(G-a.n(Y).ph_1|0,16),58)/100|0,j1=g(g(D-a.n(Y).qh_1|0,16),58)/100|0;$7(r,t,A,v1,p1,j1,S+1|0,T,7),$7(r,t,A,v1,p1,j1,S-1|0,T+1|0,3),$7(r,t,A,v1,p1,j1,S,T+1|0,5),$7(r,t,A,v1,p1,j1,S+1|0,T+1|0,1)}while(O<r)}while(P<t);return M};var Z7;function tq(){return Z7}function Bl(){}v(Bl).h15=function(){return r2(H1([`0 FILE 3811.dat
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
`]),"")};var Cl;function aq(){return Cl}function Q7(n,r,t,a,e,i,l,u){u=u===o?0:u,this.i15_1=n,this.j15_1=r,this.k15_1=t,this.l15_1=a,this.m15_1=e,this.n15_1=i,this.o15_1=l,this.p15_1=u}function uc(n,r,t){this.q15_1=n,this.r15_1=r,this.s15_1=t}function sc(n,r){this.t15_1=n,this.u15_1=r}function vc(n,r,t,a,e,i){this.v15_1=n,this.w15_1=r,this.x15_1=t,this.y15_1=a,this.z15_1=e,this.a16_1=i}function Il(n){var r=n.b16_1,t=Za;return o8("files",1,t,Bb(),null),r.q1()}function ql(n,r){var t=n.c16_1,a=r.toLowerCase(),e=t.t1(a),i;if(e==null){var l;n:{var u=Il(g2()),s=r.toLowerCase();if(!u.r1(s)){l=null;break n}var f=new Q6,_=new $r,h=new Q6,c=new $r,d=new Q6,w=new Float64Array([0,0,0,1,0,0,0,1,0,0,0,1]),k=g2(),p=r.toLowerCase();fc(k,p,w,16,f,_,h,c,d,0);for(var m=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),j=f.a4(),b=0;b<j.length;){var y=0;if(y<3)do{var E=y;y=y+1|0,j[b+E|0]<m[E]&&(m[E]=j[b+E|0]),j[b+E|0]>m[E+3|0]&&(m[E+3|0]=j[b+E|0])}while(y<3);b=b+3|0}l=new vc(j,_.a4(),h.a4(),c.a4(),d.a4(),m)}var C=l;t.r2(a,C),i=C}else i=e;return i}function fc(n,r,t,a,e,i,l,u,s,f){var _=Il(n).t1(r),h;if(_==null)return X;h=_;var c=h;if(f>12)return X;var d=c.j();n:for(;d.k();){var w=d.l(),k=Un(w,h4([32]));switch(k.n(0)){case"1":if(k.o()<15)continue n;for(var p=0,m=new Float64Array(12);p<12;){var j=p;m[j]=zt(k.n(2+j|0)),p=p+1|0}var b=m,y=new Float64Array(12);y[0]=Se(t,b[0],b[1],b[2]),y[1]=Re(t,b[0],b[1],b[2]),y[2]=Te(t,b[0],b[1],b[2]);var E=0;if(E<3)do{var C=E;E=E+1|0;var I=0;if(I<3)do{var q=I;I=I+1|0,y[(3+g(C,3)|0)+q|0]=t[3+g(C,3)|0]*b[3+q|0]+t[(3+g(C,3)|0)+1|0]*b[6+q|0]+t[(3+g(C,3)|0)+2|0]*b[9+q|0]}while(I<3)}while(E<3);fc(n,r2(k.o1(14,k.o())," "),y,Al(a,k.n(1)),e,i,l,u,s,f+1|0);break;case"2":if(k.o()<8)continue n;for(var x=0,A=new Float64Array(6);x<6;){var M=x;A[M]=zt(k.n(2+M|0)),x=x+1|0}var P=A;l.n16(Se(t,P[0],P[1],P[2])),l.n16(Re(t,P[0],P[1],P[2])),l.n16(Te(t,P[0],P[1],P[2])),l.n16(Se(t,P[3],P[4],P[5])),l.n16(Re(t,P[3],P[4],P[5])),l.n16(Te(t,P[3],P[4],P[5])),u.o16(Al(a,k.n(1)));break;case"3":case"4":var T=k.n(0)==="3"?3:4;if(k.o()<(2+g(T,3)|0))continue n;for(var O=0,S=g(T,3),F=new Float64Array(S);O<S;){var N=O;F[N]=zt(k.n(2+N|0)),O=O+1|0}var G=F,D=Al(a,k.n(1)),K=0,U=T-2|0;if(K<U)do{var W=K;K=K+1|0;for(var $=new Int32Array([0,W+1|0,W+2|0]),H=0,Q=$.length;H<Q;){var J=$[H];H=H+1|0,e.n16(Se(t,G[g(J,3)],G[g(J,3)+1|0],G[g(J,3)+2|0])),e.n16(Re(t,G[g(J,3)],G[g(J,3)+1|0],G[g(J,3)+2|0])),e.n16(Te(t,G[g(J,3)],G[g(J,3)+1|0],G[g(J,3)+2|0]))}}while(K<U);var Y=0,r1=T-2|0;if(Y<r1)do{var n1=Y;Y=Y+1|0,i.o16(D)}while(Y<r1);break;case"5":if(k.o()<14)continue n;for(var t1=0,L=new Float64Array(12);t1<12;){var a1=t1;L[a1]=zt(k.n(2+a1|0)),t1=t1+1|0}var e1=L,i1=0;if(i1<4)do{var h1=i1;i1=i1+1|0,s.n16(Se(t,e1[g(h1,3)],e1[g(h1,3)+1|0],e1[g(h1,3)+2|0])),s.n16(Re(t,e1[g(h1,3)],e1[g(h1,3)+1|0],e1[g(h1,3)+2|0])),s.n16(Te(t,e1[g(h1,3)],e1[g(h1,3)+1|0],e1[g(h1,3)+2|0]))}while(i1<4);break}}}function wb(n,r,t){return gb(n,r===16||r===24?t:r===0?1780276:r===71?10528169:r===72?7106152:r===15?16777215:t)}function gb(n,r){var t=r>>16&255,a=r>>8&255,e=r&255;return .299*t+.587*a+.114*e>=60?r:((g(t,3)+255|0)/4|0)<<16|((g(a,3)+255|0)/4|0)<<8|((g(e,3)+255|0)/4|0)}function kb(n,r,t,a,e,i,l){var u=r[1]-r[0],s=t[1]-t[0],f=a[1]-a[0],_=r[2]-r[0],h=t[2]-t[0],c=a[2]-a[0],d=s*c-f*h,w=f*_-u*c,k=u*h-s*_,p=d*d+w*w+k*k,m=Math.sqrt(p);if(m===0)return 6;d=d/m,w=w/m,k=k/m;var j=-.48*e+.36*i,b=-.8*l,y=(-.48*i-.36*e)*l,E=d*j+w*b+k*y;E<0&&(E=-E);var C=X1(E*8+.5);return C>8?8:C}function pb(n,r,t,a){var e=.7+.36*t/8,i=(r>>16&255)*e,l=(r>>8&255)*e,u=(r&255)*e;return a&&(i=i*.42+255*.58,l=l*.42+255*.58,u=u*.42+255*.58),xl(n,i)<<16|xl(n,l)<<8|xl(n,u)}function xl(n,r){var t=X1(r+.5);return t<0?0:t>255?255:t}function mb(n,r,t){var a=.299*(r>>16&255)+.587*(r>>8&255)+.114*(r&255);return t?12896204:a<70?7041664:2764598}function jb(n,r,t,a,e,i,l,u,s,f,_){var h=(r[1]-r[0])*(t[2]-t[0])-(t[1]-t[0])*(r[2]-r[0]);if(h===0)return X;var c=r[0],d=r[1],w=r[2],k=Math.min(c,d,w),p=X1(k),m=r[0],j=r[1],b=r[2],y=Math.max(m,j,b),E=X1(y)+1|0,C=t[0],I=t[1],q=t[2],x=Math.min(C,I,q),A=X1(x),M=t[0],P=t[1],T=t[2],O=Math.max(M,P,T),S=X1(O)+1|0;p<0&&(p=0),A<0&&(A=0),E>(e-1|0)&&(E=e-1|0),S>(i-1|0)&&(S=i-1|0);var F=A,N=S;if(F<=N)do{var G=F;F=F+1|0;var D=G+.5,K=p,U=E;if(K<=U)n:do{var W=K;K=K+1|0;var $=W+.5,H=(r[2]-r[1])*(D-t[1])-(t[2]-t[1])*($-r[1]),Q=(r[0]-r[2])*(D-t[2])-(t[0]-t[2])*($-r[2]),J=(r[1]-r[0])*(D-t[0])-(t[1]-t[0])*($-r[0]);if(h<0&&(H=-H,Q=-Q,J=-J),H<0||Q<0||J<0)continue n;var Y=H+Q+J;if(Y===0)continue n;var r1=(H*a[0]+Q*a[1]+J*a[2])/Y,n1=g(G,e)+W|0;r1<l[n1]&&(l[n1]=r1,u[n1]=f,s[n1]=_)}while(W!==U)}while(G!==N)}function oc(n,r,t,a,e,i,l,u,s,f,_,h){var c=e-r,d=Math.abs(c),w=i-t,k=Math.abs(w),p=Math.max(d,k),m=X1(p*2)+1|0,j=0;if(j<=m)n:do{var b=j;j=j+1|0;var y=b/m,E=X1(r+(e-r)*y),C=X1(t+(i-t)*y);if(E<0||C<0||E>=u||C>=s)continue n;var I=a+(l-a)*y,q=g(C,u)+E|0;I<=f[q]+1.5&&(_[q]=h)}while(b!==m)}function bb(n,r,t,a){var e=E0(),i=new $r,l=new Int8Array(r.length),u=0,s=r.length-1|0;if(u<=s)do{var f=u;u=u+1|0;var _=r[f],h=e.t1(_);if(h==null)if(i.m16_1>=256)_=yb(n,_,i),h=a2(e.t1(_));else{h=i.m16_1;var c=_,d=h;e.r2(c,d),i.o16(_)}l[f]=w4(h)}while(u<=s);return new We(t,a,i.a4(),l)}function yb(n,r,t){var a=t.n(0),e=2147483647,i=0,l=t.m16_1;if(i<l)do{var u=i;i=i+1|0;var s=t.n(u),f=(s>>16&255)-(r>>16&255)|0,_=(s>>8&255)-(r>>8&255)|0,h=(s&255)-(r&255)|0,c=(g(f,f)+g(_,_)|0)+g(h,h)|0;c<e&&(e=c,a=s)}while(i<l);return a}function Q6(){this.j16_1=new Float64Array(256),this.k16_1=0}v(Q6).n16=function(n){this.k16_1===this.j16_1.length&&(this.j16_1=ks(this.j16_1,g(this.k16_1,2)));var r=this.j16_1,t=this.k16_1;this.k16_1=t+1|0,r[t]=n},v(Q6).a4=function(){return ks(this.j16_1,this.k16_1)};function $r(){this.l16_1=new Int32Array(64),this.m16_1=0}v($r).o16=function(n){this.m16_1===this.l16_1.length&&(this.l16_1=Xa(this.l16_1,g(this.m16_1,2)));var r=this.l16_1,t=this.m16_1;this.m16_1=t+1|0,r[t]=n},v($r).n=function(n){return this.l16_1[n]},v($r).a4=function(){return Xa(this.l16_1,this.m16_1)};function Eb(){for(var n=E0(),r="",t=V(),a=Un(Cl.h15(),h4([10])).j();a.k();){var e=a.l();if(v3(e,"0 FILE ")){var i=r;if(B1(i)>0){var l=r,u=t;n.r2(l,u)}var s=R8(e,7);r=u1(b4(T2(s)?s:d1())),t=V()}else a7(e)||t.f(e)}var f=r;if(B1(f)>0){var _=r,h=t;n.r2(_,h)}return n}function Bb(){return Wa(function(n){return Il(n)},1,0,0)}function Se(n,r,t,a){return n[0]+n[3]*r+n[4]*t+n[5]*a}function Re(n,r,t,a){return n[1]+n[6]*r+n[7]*t+n[8]*a}function Te(n,r,t,a){return n[2]+n[9]*r+n[10]*t+n[11]*a}function Al(n,r){var t=V0(r),a=t??16;return a===16?n:a}function lr(n,r,t,a,e){return a*n+e*r*t}function ur(n,r,t,a,e,i){return e*n*.8-(-a*r+i*n*t)*.6}function Jr(n,r,t,a,e,i){return(-a*n+i*r*t)*.8+e*r*.6}function _c(n,r,t,a,e,i,l,u,s,f){var _=lr(e,i,l,u,f),h=ur(i,l,e,u,s,f);_<n._v&&(n._v=_),_>r._v&&(r._v=_),h<t._v&&(t._v=h),h>a._v&&(a._v=h)}function hc(n,r){var t=0;if(t<8)do{var a=t;t=t+1|0,r((a&1)===0?n[0]:n[3],(a&2)===0?n[1]:n[4],(a&4)===0?n[2]:n[5])}while(t<8)}function Cb(n,r,t,a,e,i,l){return function(u,s,f){return _c(n,r,t,a,e,i,l,u,s,f),X}}function Ib(n,r,t,a,e,i,l,u){return function(s,f,_){return _c(r,t,a,e,i,l,u,n.k15_1+n.n15_1[0]*s+n.n15_1[1]*f+n.n15_1[2]*_,n.l15_1+n.n15_1[3]*s+n.n15_1[4]*f+n.n15_1[5]*_,n.m15_1+n.n15_1[6]*s+n.n15_1[7]*f+n.n15_1[8]*_),X}}function ma(){Ml=this;var n=this;n.b16_1=C8(Eb),this.c16_1=E0(),this.d16_1=.8,this.e16_1=.6,this.f16_1=.8,this.g16_1=.6,this.h16_1=16777215,this.i16_1=14722342}v(ma).p16=function(n,r,t,a,e,i){var l=a?-1:1,u=.8,s=.6,f={_v:17976931348623157e292},_={_v:-17976931348623157e292},h={_v:17976931348623157e292},c={_v:-17976931348623157e292};if(e!=null)hc(e,Cb(f,_,h,c,u,l,s));else{var d=n.j();n:for(;d.k();){var w=d.l(),k=ql(this,w.i15_1),p;if(k==null)continue n;p=k;var m=p;hc(m.a16_1,Ib(w,f,_,h,c,u,l,s))}}f._v>_._v&&(f._v=0,_._v=1,h._v=0,c._v=1);for(var j=12,b=r-j*2,y=_._v-f._v,E=b/Math.max(y,1),C=t-j*2,I=c._v-h._v,q=C/Math.max(I,1),x=Math.min(E,q),A=(r-(_._v-f._v)*x)/2-f._v*x,M=(t-(c._v-h._v)*x)/2-h._v*x,P=g(r,t),T=0,O=new Float64Array(P);T<P;)O[T]=17976931348623157e292,T=T+1|0;for(var S=O,F=0,N=new Int32Array(P);F<P;)N[F]=16777215,F=F+1|0;for(var G=N,D=0,K=new Int32Array(P);D<P;)K[D]=-1,D=D+1|0;for(var U=K,W=new Float64Array(3),$=new Float64Array(3),H=new Float64Array(3),Q=new Float64Array(3),J=new Float64Array(3),Y=new Float64Array(3),r1=V(),n1=0,t1=n.j();t1.k();){var L=t1.l(),a1=n1;n1=a1+1|0;var e1=z0(a1);n:{var i1=ql(g2(),L.i15_1),h1;if(i1==null)break n;h1=i1;for(var v1=h1,p1=L.o15_1===0||L.o15_1===2,j1=v1.v15_1,o1=0,b1=0;o1<j1.length;){var f1=0;if(f1<3)do{var _1=f1;f1=f1+1|0;var c1=j1[o1+g(_1,3)|0],G1=j1[(o1+g(_1,3)|0)+1|0],w1=j1[(o1+g(_1,3)|0)+2|0];Q[_1]=L.k15_1+L.n15_1[0]*c1+L.n15_1[1]*G1+L.n15_1[2]*w1,J[_1]=L.l15_1+L.n15_1[3]*c1+L.n15_1[4]*G1+L.n15_1[5]*w1,Y[_1]=L.m15_1+L.n15_1[6]*c1+L.n15_1[7]*G1+L.n15_1[8]*w1,W[_1]=lr(u,l,s,Q[_1],Y[_1])*x+A,$[_1]=ur(l,s,u,Q[_1],J[_1],Y[_1])*x+M,H[_1]=Jr(s,l,u,Q[_1],J[_1],Y[_1])}while(f1<3);var L1=v1.w15_1[b1],N1=wb(g2(),L1,L.j15_1),x1=kb(g2(),Q,J,Y,u,s,l);jb(g2(),W,$,H,r,t,S,G,U,pb(g2(),N1,x1,p1),e1),o1=o1+9|0,b1=b1+1|0}var I1=mb(g2(),L.j15_1,p1),k1=v1.x15_1;for(o1=0;o1<k1.length;){g2();var g1=k1[o1],Z1=k1[o1+1|0],R1=k1[o1+2|0],z1=L.k15_1+L.n15_1[0]*g1+L.n15_1[1]*Z1+L.n15_1[2]*R1,s0=L.l15_1+L.n15_1[3]*g1+L.n15_1[4]*Z1+L.n15_1[5]*R1,r0=L.m15_1+L.n15_1[6]*g1+L.n15_1[7]*Z1+L.n15_1[8]*R1,$1=lr(u,l,s,z1,r0)*x+A,l0=ur(l,s,u,z1,s0,r0)*x+M,J1=Jr(s,l,u,z1,s0,r0),a0=new E2($1,l0,J1),Q1=a0.qb(),e0=a0.rb(),V1=a0.tf();g2();var w0=k1[o1+3|0],c0=k1[o1+4|0],k0=k1[o1+5|0],B0=L.k15_1+L.n15_1[0]*w0+L.n15_1[1]*c0+L.n15_1[2]*k0,u0=L.l15_1+L.n15_1[3]*w0+L.n15_1[4]*c0+L.n15_1[5]*k0,S0=L.m15_1+L.n15_1[6]*w0+L.n15_1[7]*c0+L.n15_1[8]*k0,p0=lr(u,l,s,B0,S0)*x+A,v0=ur(l,s,u,B0,u0,S0)*x+M,f0=Jr(s,l,u,B0,u0,S0),b0=new E2(p0,v0,f0),m0=b0.qb(),k2=b0.rb(),Z0=b0.tf();oc(g2(),Q1,e0,V1,m0,k2,Z0,r,t,S,G,I1),o1=o1+6|0}var d0=v1.z15_1;for(o1=0;o1<d0.length;){g2();var R0=d0[o1],A0=d0[o1+1|0],G0=d0[o1+2|0],U0=L.k15_1+L.n15_1[0]*R0+L.n15_1[1]*A0+L.n15_1[2]*G0,N0=L.l15_1+L.n15_1[3]*R0+L.n15_1[4]*A0+L.n15_1[5]*G0,P0=L.m15_1+L.n15_1[6]*R0+L.n15_1[7]*A0+L.n15_1[8]*G0,C2=lr(u,l,s,U0,P0)*x+A,I2=ur(l,s,u,U0,N0,P0)*x+M,S2=Jr(s,l,u,U0,N0,P0),q0=new E2(C2,I2,S2);g2();var n2=d0[o1+3|0],D0=d0[o1+4|0],f2=d0[o1+5|0],T0=L.k15_1+L.n15_1[0]*n2+L.n15_1[1]*D0+L.n15_1[2]*f2,p2=L.l15_1+L.n15_1[3]*n2+L.n15_1[4]*D0+L.n15_1[5]*f2,O2=L.m15_1+L.n15_1[6]*n2+L.n15_1[7]*D0+L.n15_1[8]*f2,i2=lr(u,l,s,T0,O2)*x+A,K0=ur(l,s,u,T0,p2,O2)*x+M,m2=Jr(s,l,u,T0,p2,O2),$0=new E2(i2,K0,m2);g2();var s4=d0[o1+6|0],B4=d0[o1+7|0],a4=d0[o1+8|0],o2=L.k15_1+L.n15_1[0]*s4+L.n15_1[1]*B4+L.n15_1[2]*a4,G2=L.l15_1+L.n15_1[3]*s4+L.n15_1[4]*B4+L.n15_1[5]*a4,N2=L.m15_1+L.n15_1[6]*s4+L.n15_1[7]*B4+L.n15_1[8]*a4,v4=lr(u,l,s,o2,N2)*x+A,O4=ur(l,s,u,o2,G2,N2)*x+M,C4=Jr(s,l,u,o2,G2,N2),I4=new E2(v4,O4,C4);g2();var N4=d0[o1+9|0],e4=d0[o1+10|0],W2=d0[o1+11|0],f4=L.k15_1+L.n15_1[0]*N4+L.n15_1[1]*e4+L.n15_1[2]*W2,_2=L.l15_1+L.n15_1[3]*N4+L.n15_1[4]*e4+L.n15_1[5]*W2,o4=L.m15_1+L.n15_1[6]*N4+L.n15_1[7]*e4+L.n15_1[8]*W2,Zn=lr(u,l,s,f4,o4)*x+A,pr=ur(l,s,u,f4,_2,o4)*x+M,mr=Jr(s,l,u,f4,_2,o4),A3=new E2(Zn,pr,mr),Qn=($0.qf_1-q0.qf_1)*(I4.rf_1-q0.rf_1)-($0.rf_1-q0.rf_1)*(I4.qf_1-q0.qf_1),jr=($0.qf_1-q0.qf_1)*(A3.rf_1-q0.rf_1)-($0.rf_1-q0.rf_1)*(A3.qf_1-q0.qf_1);Qn*jr>0&&oc(g2(),q0.qf_1,q0.rf_1,q0.sf_1,$0.qf_1,$0.rf_1,$0.sf_1,r,t,S,G,I1),o1=o1+12|0}if(i&&L.o15_1===1&&L.p15_1>0){var Sn=v1.a16_1,on=(Sn[0]+Sn[3])/2,_n=Sn[1],D4=(Sn[2]+Sn[5])/2;g2();var z4=L.k15_1+L.n15_1[0]*on+L.n15_1[1]*_n+L.n15_1[2]*D4,V4=L.l15_1+L.n15_1[3]*on+L.n15_1[4]*_n+L.n15_1[5]*D4,hn=L.m15_1+L.n15_1[6]*on+L.n15_1[7]*_n+L.n15_1[8]*D4,br=lr(u,l,s,z4,hn)*x+A,i6=ur(l,s,u,z4,V4,hn)*x+M,cn=Jr(s,l,u,z4,V4,hn),yr=new E2(br,i6,cn),dn=yr.qb(),Vn=yr.rb();dn>6&&Vn>6&&dn<(r-6|0)&&Vn<(t-6|0)&&r1.f(new uc(dn/r,Vn/t,L.p15_1))}}}var mt=Br(P),l6=0;if(l6<t)do{var Pa=l6;l6=l6+1|0;var Sa=0;if(Sa<r)n:do{var gi=Sa;Sa=Sa+1|0;var jt=g(Pa,r)+gi|0,bt=U[jt];if(bt<0||n.n(bt).o15_1!==1)continue n;var Ra=!1;(gi===0||U[jt-1|0]!==bt||gi===(r-1|0)||U[jt+1|0]!==bt||Pa===0||U[jt-r|0]!==bt||Pa===(t-1|0)||U[jt+r|0]!==bt)&&(Ra=!0),Ra&&(mt[jt]=!0)}while(Sa<r)}while(l6<t);var Ta=0;if(Ta<P)do{var n3=Ta;if(Ta=Ta+1|0,mt[n3]){G[n3]=14722342;var md=n3%r|0;(md+1|0)<r&&U[n3+1|0]!==U[n3]&&(G[n3+1|0]=14722342),(n3+r|0)<P&&U[n3+r|0]!==U[n3]&&(G[n3+r|0]=14722342)}}while(Ta<P);return new sc(bb(this,G,r,t),r1)},v(ma).q16=function(n,r,t,a,e,i,l){return a=a===o?!1:a,e=e===o?null:e,i=i===o?!1:i,l===o?this.p16(n,r,t,a,e,i):l.p16.call(this,n,r,t,a,e,i)},v(ma).r16=function(n){var r=new Float64Array([17976931348623157e292,17976931348623157e292,17976931348623157e292,-17976931348623157e292,-17976931348623157e292,-17976931348623157e292]),t=n.j();n:for(;t.k();){var a=t.l(),e=ql(this,a.i15_1),i;if(e==null)continue n;i=e;var l=i,u=0;if(u<8)do{var s=u;u=u+1|0;var f=(s&1)===0?l.a16_1[0]:l.a16_1[3],_=(s&2)===0?l.a16_1[1]:l.a16_1[4],h=(s&4)===0?l.a16_1[2]:l.a16_1[5],c=a.k15_1+a.n15_1[0]*f+a.n15_1[1]*_+a.n15_1[2]*h,d=a.l15_1+a.n15_1[3]*f+a.n15_1[4]*_+a.n15_1[5]*h,w=a.m15_1+a.n15_1[6]*f+a.n15_1[7]*_+a.n15_1[8]*h;c<r[0]&&(r[0]=c),d<r[1]&&(r[1]=d),w<r[2]&&(r[2]=w),c>r[3]&&(r[3]=c),d>r[4]&&(r[4]=d),w>r[5]&&(r[5]=w)}while(u<8)}return r},v(ma).s16=function(n,r,t){for(var a=this.r16(n),e=t?-1:1,i=.8,l=.6,u=a[0],s=a[2],f=-17976931348623157e292,_=new Float64Array([a[0],a[3]]),h=0,c=_.length;h<c;){var d=_[h];h=h+1|0;for(var w=new Float64Array([a[2],a[5]]),k=0,p=w.length;k<p;){var m=w[k];k=k+1|0;var j=-(-d*l+m*e*i)*.6;j>f&&(f=j,u=d,s=m)}}var b=r*20,y=u===a[0]?a[0]:a[3]-b,E=s===a[2]?a[2]:a[5]-b;return new Float64Array([y,a[1],E,y+b,a[4],E+b])};var Ml;function g2(){return Ml==null&&new ma,Ml}function V7(){Pl=this;var n=this;n.t16_1=new Float64Array([1,0,0,0,1,0,0,0,1]);var r=this;r.u16_1=new Float64Array([0,0,1,0,1,0,-1,0,0]);var t=this;t.v16_1=new Float64Array([0,1,0,0,0,1,1,0,0]);var a=this,e=new Float64Array([-1,0,0,0,1,0,0,0,-1]),i=new Float64Array([0,0,-1,0,1,0,1,0,0]);a.w16_1=[this.t16_1,this.u16_1,e,i]}v(V7).x16=function(n,r,t,a,e,i){var l=Z().zk_1.t1(n.wo_1),u;l==null?u=null:u=l.oh_1<<16|l.ph_1<<8|l.qh_1;var s=u,f=s??1780276,_=t0.d17(n.vo_1);if(n.dp_1>=0)return new Q7(_,f,g((g(2,n.xo_1)+1|0)-r|0,10),n.bp_1,g(t-(g(2,n.yo_1)+1|0)|0,10),this.w16_1[n.dp_1],a,e);var h=i?0:g(t-(g(2,n.yo_1)+n.ap_1|0)|0,10);return new Q7(_,f,g((g(2,n.xo_1)+n.zo_1|0)-r|0,10),n.bp_1,h,n.fp_1?this.v16_1:n.ep_1||n.ap_1>n.zo_1?this.u16_1:this.t16_1,a,e)},v(V7).e17=function(n,r,t,a){var e=n.length>4?n[4]:86,i=Z().zk_1.t1(e),l;i==null?l=null:l=i.oh_1<<16|i.ph_1<<8|i.qh_1;var u=l,s=u??10528169,f=n[2]===48&&n[3]===48?48:n[2]===32&&n[3]===32?32:16,_;switch(f){case 48:_="4186.dat";break;case 32:_="3811.dat";break;default:_="91405.dat";break}for(var h=V(),c=n[1];c<(n[1]+n[3]|0);){for(var d=n[0];d<(n[0]+n[2]|0);)h.f(new Q7(_,s,g(g(2,d+(f/2|0)|0)-r|0,10),8,g(t-g(2,c+(f/2|0)|0)|0,10),this.t16_1,a)),d=d+f|0;c=c+f|0}return h};var Pl;function sr(){return Pl==null&&new V7,Pl}function W0(n,r){var t=L0(r*100),a=t<0?"-":"",e=t<0?-t|0:t,i=e%100|0;return i===0?a+(e/100|0):(i%10|0)===0?a+(e/100|0)+"."+(i/10|0):a+(e/100|0)+"."+Bn(i.toString(),2,48)}function Le(n,r,t){n.g17_1.s6(Sl(n,r,16)).t6(32).s6(Sl(n,r,8)).t6(32).s6(Sl(n,r,0)).t6(32).s6(t).t6(10)}function Sl(n,r,t){return W0(n,(r>>t&255)/255)}function ni(n,r,t,a,e,i,l){n.g17_1.s6(W0(n,r)).t6(32).s6(W0(n,t)).t6(32).s6(W0(n,a)).t6(32).s6(W0(n,e)).t6(32).s6(W0(n,i)).t6(32).s6(W0(n,l)).s6(" c ")}function Pn(n){this.f17_1=n,this.g17_1=Tr(16384),this.h17_1=V()}v(Pn).i17=function(n,r,t,a,e){var i=this.h17_1,l;n:{for(var u=0,s=i.j();s.k();){var f=s.l();if(f===n){l=u;break n}u=u+1|0}l=-1}var _=l;_<0&&(this.h17_1.f(n),_=this.h17_1.o()-1|0),this.j17("P"+(_+1|0),r,t,a,e)},v(Pn).k17=function(n,r,t,a,e){Le(this,e,"rg"),this.g17_1.s6(W0(this,n)).t6(32).s6(W0(this,this.f17_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re f
`)},v(Pn).l17=function(n,r,t,a,e,i){Le(this,e,"RG"),this.g17_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.f17_1-r-a)).t6(32).s6(W0(this,t)).t6(32).s6(W0(this,a)).s6(` re S
`)},v(Pn).m17=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.l17(n,r,t,a,e,i),u=X):u=l.l17.call(this,n,r,t,a,e,i),u},v(Pn).n17=function(n,r,t,a,e,i){Le(this,e,"RG"),this.g17_1.s6(W0(this,i)).s6(" w ").s6(W0(this,n)).t6(32).s6(W0(this,this.f17_1-r)).s6(" m ").s6(W0(this,t)).t6(32).s6(W0(this,this.f17_1-a)).s6(` l S
`)},v(Pn).o17=function(n,r,t,a,e,i,l){i=i===o?.5:i;var u;return l===o?(this.n17(n,r,t,a,e,i),u=X):u=l.n17.call(this,n,r,t,a,e,i),u},v(Pn).p17=function(n,r,t,a){var e=t*.5523,i=this.f17_1-r;Le(this,a,"rg"),this.g17_1.s6(W0(this,n+t)).t6(32).s6(W0(this,i)).s6(" m "),ni(this,n+t,i+e,n+e,i+t,n,i+t),ni(this,n-e,i+t,n-t,i+e,n-t,i),ni(this,n-t,i-e,n-e,i-t,n,i-t),ni(this,n+e,i-t,n+t,i-e,n+t,i),this.g17_1.s6(`h f
`)},v(Pn).q17=function(n,r,t,a,e,i,l,u){var s=t;if(u>0&&Yr().s17(s,a,i)>u){n:for(;;){var f,_=s;if(B1(_)>0?f=Yr().s17(s+"...",a,i)>u:f=!1,!f)break n;s=ew(s,1)}var h=s;s=u1(Dp(T2(h)?h:d1()))+"..."}var c=l?n-Yr().s17(s,a,i)/2:n;Le(this,e,"rg"),this.g17_1.s6("BT /").s6(i?"F2":"F1").t6(32).s6(W0(this,a)).s6(" Tf ").s6(W0(this,c)).t6(32).s6(W0(this,this.f17_1-r)).s6(" Td <").s6(Yr().t17(s)).s6(`> Tj ET
`)},v(Pn).u17=function(n,r,t,a,e,i,l,u,s){e=e===o?1119e3:e,i=i===o?!1:i,l=l===o?!1:l,u=u===o?0:u;var f;return s===o?(this.q17(n,r,t,a,e,i,l,u),f=X):f=s.q17.call(this,n,r,t,a,e,i,l,u),f},v(Pn).j17=function(n,r,t,a,e){this.g17_1.s6("q ").s6(W0(this,a)).s6(" 0 0 ").s6(W0(this,e)).t6(32).s6(W0(this,r)).t6(32).s6(W0(this,this.f17_1-t-e)).s6(" cm /").s6(n).s6(` Do Q
`)};function ri(){Rl=this;var n=this;n.r17_1=new Int32Array([278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584])}v(ri).s17=function(n,r,t){for(var a=0,e=0,i=n.length;e<i;){var l=M1(n,e);e=e+1|0;var u=a,s=this.r17_1,f=D2(l)-32|0,_;0<=f&&f<=(s.length-1|0)?_=s[f]:_=600,a=u+_|0}return a/1e3*r*(t?1.07:1)},v(ri).t17=function(n){for(var r=g(n.length,2),t=Tr(r),a=0,e=n.length;a<e;){var i=M1(n,a);a=a+1|0;var l,u,s=D2(i);if(32<=s&&s<=126)u=!0;else{var f=D2(i);u=160<=f?f<=255:!1}u?l=D2(i):i===8211?l=150:i===8212?l=151:i===8226?l=149:l=63;var _=l;t.s6(Bn(k6(_,16),2,48))}return t.toString()};var Rl;function Yr(){return Rl==null&&new ri,Rl}function vr(n,r){return r.oh_1<<16|r.ph_1<<8|r.qh_1}function ja(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?1119e3:16777215}function Fe(n,r){var t=L0(r*100);return"$"+(t/100|0)+"."+Bn((t%100|0).toString(),2,48)}function ti(n){this.v17_1=n,this.w17_1=V()}v(ti).x17=function(){var n=new Pn(792);return this.w17_1.f(n),n};function qb(n,r,t,a){return r===2&&a?"Press the wall onto the outermost ring of studs on your plates or baseplates. Corners first, then each side.":t}function ba(){this.y17_1=E0()}v(ba).z17=function(n,r){var t=this.y17_1,a=B(n,r),e=t.t1(a),i;if(e==null){var l=new O0(n,r,0,0,n.mj_1,n.nj_1,0,0),u=g2().q16(n4(sr().x16(l,n.mj_1,n.nj_1,3,0,!1)),180,130).t15_1;t.r2(a,u),i=u}else i=e;return i};function Tl(n,r,t){var a;if((r%32|0)===0&&(t%32|0)===0)a=32;else if((r%48|0)===0&&(t%48|0)===0)a=48;else return h0();var e=a,i=a3(q4(0,t),e),l=V(),u=i.v_1,s=i.w_1,f=i.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=_,c=a3(q4(0,r),e),d=m1(C1(c,10)),w=c.v_1,k=c.w_1,p=c.x_1;if(p>0&&w<=k||p<0&&k<=w)do{var m=w;w=w+p|0;var j=m,b=new Int32Array([j,h,e,e,86]);d.f(b)}while(m!==k);var y=d;ln(l,y)}while(_!==s);return l}function Ll(n,r,t,a,e,i){i=i===o?7.5:i,r.p17(t,a,i+1.2,16777215),r.p17(t,a,i,1976635),r.u17(t,a+i*.42,""+e,i*1.15,16777215,!0,!0)}function cc(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){_=_===o?null:_,c=c===o?!1:c,d=d===o?new ba:d,w=w===o?null:w;for(var k=V(),p=t.j();p.k();){var m=p.l();m.cp_1===a&&k.f(m)}for(var j=k,b=m1(C1(j,10)),y=j.j();y.k();){var E=y.l(),C=E.bp_1;b.f(C)}var I=Rn(b),q=a===4?r3(I):Dd(I),x;if(e)x=n4(j);else{for(var A=m1(C1(q,10)),M=q.j();M.k();){for(var P=M.l(),T=V(),O=j.j();O.k();){var S=O.l();S.bp_1===P&&T.f(S)}A.f(T)}x=A}for(var F=x,N=V(),G=t.j();G.k();){var D=G.l();D.cp_1<a&&N.f(D)}var K=Ei(N),U=_??0,W;if(c){var $;n:{var H;if(z(t,A1)?H=t.m():H=!1,H){$=!1;break n}for(var Q=t.j();Q.k();){var J=Q.l();if(J.cp_1===1&&J.bp_1===0){$=!0;break n}}$=!1}W=$}else W=!1;var Y=W,r1=u.m()&&Y?Tl(n,i,l):u,n1;if(Y&&a===1&&_!=null?n1=!r1.m():n1=!1,n1){var t1=r.x17();t1.u17(40,52,"Step "+U+": Lay the baseplates on the back ring",17,o,!0,o,532),t1.u17(40,70,"Their edges rest on the ring's inner studs. Keep the seams tight; the clamp in the next step holds them.",9.5,4937059,o,o,532);for(var L=m1(C1(K,10)),a1=K.j();a1.k();){var e1=a1.l(),i1=sr().x16(e1,i,l,0,0,!1);L.f(i1)}for(var h1=L,v1=V(),p1=r1.j();p1.k();){var j1=p1.l(),o1=sr().e17(j1,i,l,1);ln(v1,o1)}for(var b1=Z2(h1,v1),f1=I0(),_1=r1.j();_1.k();){var c1=_1.l(),G1=c1[2]===48?"48 x 48 baseplate":c1[2]===32?"32 x 32 baseplate":"16 x 16 plate",w1=f1.t1(G1),L1=(w1??0)+1|0;f1.r2(G1,L1)}var N1=f1.w1();t1.u17(40,96,r2(N1,"   ",o,o,o,o,zb),11,o,!0),dc(n,t1,b1,112,!1,null),t1.u17(40,748,"Gold outlines show the new parts. Faded parts are already in place.",8,4937059),U=U+1|0}for(var x1=0,I1=F.j();I1.k();){var k1=I1.l(),g1=x1;x1=g1+1|0;var Z1=z0(g1),R1=r.x17(),z1=s;if(_!=null&&(z1=b6(s,"Step "+_,"Step "+U)),F.o()>1){var s0=z1;z1=s0+(a===2?" (course "+(Z1+1|0)+" of "+F.o()+")":a===3?"":" (part "+(Z1+1|0)+" of "+F.o()+")")}R1.u17(40,52,z1,17,o,!0,o,532);var r0=f;F.o()>1&&Z1>0&&a===2&&(r0="Stagger the joints: lay this course so its breaks sit over solid bricks below."),R1.u17(40,70,r0,9.5,4937059,o,o,532);var $1=Fl(t4(),k1);if(e){var l0=14*(($1.o()+1|0)/2|0)+40,J1=kc(t4(),R1,t,k1,K,i,l,u,40,96,532,696-l0-60,h),a0=J1+24;R1.u17(40,a0,"Parts for this step",10.5,o,!0),a0=a0+16;for(var Q1=0,e0=$1.j();e0.k();){var V1=e0.l(),w0=Q1;Q1=w0+1|0;var c0=z0(w0),k0=40+(c0%2|0)*(532/2),B0=a0+g(c0/2|0,14),u0=h.t1(B(V1.a18_1,V1.b18_1.eh_1));R1.u17(k0,B0,""+(u0??0),9.5,o,!0),R1.k17(k0+20,B0-9,15,11,vr(t4(),V1.b18_1)),R1.m17(k0+20,B0-9,15,11,13751771),R1.u17(k0+40,B0,"x"+V1.c18_1+"  "+V1.a18_1.jj_1+" "+V1.a18_1.kj_1+", "+H0().xr(V1.b18_1),8.5,o,o,o,532/2-46)}R1.u17(40,748,"Place by number: each number on a part matches the numbered list above.",8,4937059),mc(t4(),R1,w,a)}else{var S0=6,p0=532/S0,v0=(($1.o()+S0|0)-1|0)/S0|0,f0=84,b0=v0*70+8;R1.k17(40,f0,532,b0,15987958);for(var m0=0,k2=$1.j();k2.k();){var Z0=k2.l(),d0=m0;m0=d0+1|0;var R0=z0(d0),A0=40+(R0%S0|0)*p0,G0=f0+6+(R0/S0|0)*70;R1.i17(d.z17(Z0.a18_1,Z0.b18_1.eh_1),A0+(p0-66)/2,G0,66,48);var U0=t4(),N0=A0+12,P0=G0+9,C2=h.t1(B(Z0.a18_1,Z0.b18_1.eh_1));Ll(U0,R1,N0,P0,C2??0),R1.u17(A0+p0/2,G0+62,""+Z0.c18_1+"x",11,o,!0,!0)}var I2;if(a===4)I2=!0;else{var S2;!c&&a<=1?S2=!u.m():S2=!1,I2=S2}var q0=I2,n2=Y?a>=1:!0,D0;if(n2){for(var f2=V(),T0=r1.j();T0.k();){var p2=T0.l(),O2=sr().e17(p2,i,l,2);ln(f2,O2)}D0=f2}else D0=h0();for(var i2=D0,K0=m1(C1(K,10)),m2=K.j();m2.k();){var $0=m2.l(),s4=sr().x16($0,i,l,0,0,!1);K0.f(s4)}for(var B4=Z2(i2,K0),a4=m1(C1(k1,10)),o2=k1.j();o2.k();){var G2=o2.l(),N2=sr(),v4=h.t1(B(G2.vo_1,G2.wo_1)),O4=N2.x16(G2,i,l,1,v4??0,!1);a4.f(O4)}for(var C4=Z2(B4,a4),I4=t4(),N4=f0+b0+10,e4=m1(C1(k1,10)),W2=k1.j();W2.k();){var f4=W2.l(),_2=sr().x16(f4,i,l,1,0,!1);e4.f(_2)}dc(I4,R1,C4,N4,q0,e4),R1.u17(40,748,"Place by number: the number on each part matches the parts box. Gold outlines show the new parts.",8,4937059),mc(t4(),R1,w,a)}ln(K,k1),U=U+1|0}return U}function dc(n,r,t,a,e,i){var l=736-a,u=l*.52,s=l-u-8,f=532,_=g2().q16(t,X1(f*2.4),X1(u*2.4),e);r.i17(_.t15_1,40,a,f,u);var h;if(i==null)h=null;else{var c=g2().r16(i),d;c[3]-c[0]<=400&&c[5]-c[2]<=400?d=new Float64Array([c[0]-60,c[1],c[2]-60,c[3]+60,c[4],c[5]+60]):d=null,h=d}var w=h,k;if(w==null){var p=g2().s16(t,8,e),m,j;if(i==null||i.m())j=!0;else{var b;n:{var y;if(z(i,A1)?y=i.m():y=!1,y){b=!1;break n}for(var E=i.j();E.k();){var C=E.l();if(C.k15_1>=p[0]&&C.k15_1<=p[3]&&C.m15_1>=p[2]&&C.m15_1<=p[5]){b=!0;break n}}b=!1}j=b}if(j)m=p;else{var I=g2().r16(nn(i,1));m=new Float64Array([I[0]-60,I[1],I[2]-60,I[3]+60,I[4],I[5]+60])}k=m}else k=w;var q=k,x=a+u+8,A=g2().p16(t,X1(f*2),X1(s*2),e,q,!0);r.m17(40,x,f,s,13751771),r.i17(A.t15_1,40,x,f,s);for(var M=A.u15_1.j();M.k();){var P=M.l();Ll(n,r,40+P.q15_1*f,x+P.r15_1*s,P.s15_1,6.5)}}function wc(n,r,t){this.a18_1=n,this.b18_1=r,this.c18_1=t}function Fl(n,r){for(var t=I0(),a=r.j();a.k();){var e=a.l(),i=B(e.vo_1,e.wo_1),l=t.t1(i),u=(l??0)+1|0;t.r2(i,u)}for(var s=t.w1(),f=m1(C1(s,10)),_=s.j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=Z().zk_1.t1(c.ac_1),k=new wc(c.zb_1,w??Z().al_1,d);f.f(k)}var p=Gb,m=new V6(p);return y0(f,m)}function gc(n,r){for(var t=Fl(n,r),a=m1(C1(t,10)),e=0,i=t.j();i.k();){var l=i.l(),u=e;e=u+1|0;var s=z0(u),f=B(B(l.a18_1,l.b18_1.eh_1),s+1|0);a.f(f)}return $v(a)}function xb(n,r){return((r.oh_1+510|0)/3|0)<<16|((r.ph_1+510|0)/3|0)<<8|((r.qh_1+510|0)/3|0)}function kc(n,r,t,a,e,i,l,u,s,f,_,h,c){for(var d=0,w=0,k=i-1|0,p=l-1|0,m=t.j();m.k();)for(var j=m.l(),b=S1().s11(j).j();b.k();){var y=b.l(),E=y.qb(),C=y.rb(),I=d;d=Math.min(I,E);var q=w;w=Math.min(q,C);var x=k;k=Math.max(x,E);var A=p;p=Math.max(A,C)}var M=(k-d|0)+1|0,P=(p-w|0)+1|0,T=_/M,O=h/P,S=Math.min(T,O),F=s+(_-S*M)/2-d*S,N=f-w*S;r.k17(F,N,i*S,l*S,15987958);for(var G=u.j();G.k();){var D=G.l();r.l17(F+D[0]*S,N+D[1]*S,D[2]*S,D[3]*S,10265519,.6)}r.l17(F,N,i*S,l*S,4937059,.6);var K=e.j();n:for(;K.k();){var U=K.l(),W=Z().zk_1.t1(U.wo_1),$;if(W==null)continue n;$=W;for(var H=$,Q=S1().s11(U).j();Q.k();){var J=Q.l(),Y=J.qb(),r1=J.rb();r.k17(F+Y*S,N+r1*S,S+.2,S+.2,xb(n,H))}}var n1=S*.75,t1=Math.min(10,n1),L=a.j();n:for(;L.k();){var a1=L.l(),e1=Z().zk_1.t1(a1.wo_1),i1;if(e1==null)continue n;i1=e1;for(var h1=i1,v1=S1().s11(a1),p1=v1.j();p1.k();){var j1=p1.l(),o1=j1.qb(),b1=j1.rb();r.k17(F+o1*S,N+b1*S,S+.2,S+.2,vr(n,h1))}if(a1.dp_1<0){if(r.l17(F+a1.xo_1*S,N+a1.yo_1*S,a1.zo_1*S,a1.ap_1*S,1119e3,.8),t1>=3){var f1=F+(a1.xo_1+a1.zo_1/2)*S,_1=N+(a1.yo_1+a1.ap_1/2)*S+t1*.36,c1=c.t1(B(a1.vo_1,a1.wo_1));r.u17(f1,_1,""+(c1??0),t1,ja(n,h1),!0,!0)}}else{for(var G1=v1.j();G1.k();){var w1=G1.l(),L1=w1.qb(),N1=w1.rb();r.l17(F+L1*S,N+N1*S,S,S,1119e3,.8)}if(t1>=3){var x1=F+(a1.xo_1+.5)*S,I1=N+(a1.yo_1+.5)*S+t1*.36,k1=c.t1(B(a1.vo_1,a1.wo_1));r.u17(x1,I1,""+(k1??0),t1,ja(n,h1),!0,!0)}}}return N+(p+1|0)*S}function Ab(n,r,t){for(var a=0,e=r.w17_1.j();e.k();){var i=e.l(),l=a;a=l+1|0;var u=z0(l);u>0&&(i.o17(40,758,572,758,13751771),i.u17(40,770,t,8,4937059,o,o,360),i.u17(512,770,"Page "+(u+1|0)+" of "+r.w17_1.o(),8,4937059))}}function Mb(n,r,t,a,e){for(var i=V(),l="",u=Un(r,h4([32])).j();u.k();){var s=u.l(),f,_=l;B1(_)===0?f=s:f=l+" "+s;var h=f,c,d=l;B1(d)>0?c=Yr().s17(h,t,a)>e:c=!1,c?(i.f(l),l=s):l=h}var w=l;return B1(w)>0&&i.f(l),i}function pc(n,r,t,a){if(t==null&&a==null)return X;var e={_v:r.x17()};e._v.u17(40,52,"Make it yours",18,o,!0),e._v.u17(40,70,"Short of a part, or fond of other colors? Here is what you can change, and what to keep as it is.",9,4937059);var i={_v:104};if(t!=null){if(yc(e,i,r,"Part sizes"),t.yz_1.m()&&t.zz_1.m())ai(e,i,r,"Every part in this build is a single stud or a special part, so there is nothing to swap for size.");else{if(ai(e,i,r,(t.yz_1.m()?"":"A part under Can swap may be replaced by smaller parts that cover the same studs, in the same color. ")+"A part under Keep whole reaches across a joint and ties two parts together, so use the exact size."),!t.yz_1.m()){Ec(i,e,r,"Can swap");for(var l=t.yz_1.j();l.k();){var u=l.l();ya(i,e,r,14),e._v.u17(40,i._v,"x"+u.sz_1,9.5,o,!0),e._v.u17(84,i._v,u.pz(),9.5,o,o,o,150);var s=e._v,f=240,_=i._v;s.u17(f,_,r2(u.tz_1,", or ",o,o,o,o,Ub),9.5,o,o,o,332),i._v=i._v+14}}if(!t.zz_1.m()){Ec(i,e,r,"Keep whole");for(var h=t.zz_1.j();h.k();){var c=h.l();ya(i,e,r,14),e._v.u17(40,i._v,"x"+c.vz_1,9.5,o,!0),e._v.u17(84,i._v,c.uz_1,9.5,o,o,o,150),e._v.u17(240,i._v,c.wz_1,9.5,4937059,o,o,332),i._v=i._v+14}}i._v=i._v+6;var d=Xb,w=d(t.f10())+" can be swapped, "+d(t.g10())+" must stay whole.";t.a10_1>0&&(w=w+(" "+d(t.a10_1)+" more could be split, but no smaller part is made in that color."));var k=w,p,m;if(t.e10_1?m=!t.c10_1.m():m=!1,m)p=" In the steps, a bar under a brick marks one you can swap.";else{var j;t.e10_1?j=!1:j=!t.b10_1.m(),j?p=" In the steps, a bold outline marks a part to keep whole.":p=""}w=k+p,ai(e,i,r,w,4937059)}i._v=i._v+14}if(a!=null){yc(e,i,r,"Colors");for(var b=a.j();b.k();){var y=b.l();ya(i,e,r,13),e._v.u17(40,i._v,"\u2022",9.5),ai(e,i,r,y,o,11),i._v=i._v+5}}}function mc(n,r,t,a){var e=t==null?null:t.d10_1,i=e==null?null:e.t1(a),l;if(i==null)return X;l=i;var u=l,s=u.qb(),f=u.rb(),_;if(s>0&&f>0)_="Some lengths matter: see Make it yours.";else if(s>0)_="No long tile? Shorter ones work here.";else if(f>0)_="Use the full length here.";else return X;var h=_;r.u17(572-Yr().s17(h,8,!0),748,h,8,4937059,!0)}function Pb(n,r,t,a){r.k17(0,0,612,96,1976635),r.u17(40,46,t,24,16777215,!0,o,532),r.u17(40,72,"Building instructions",12,13358561);var e=Sb(n,a),i=532,l=470,u=l*e,s=Math.min(i,u),f=s/e,_=(612-s)/2;r.j17("Im1",_,120,s,f),r.m17(_,120,s,f,13751771);for(var h=120+f+34,c=Kb,d=Zk([B("Size",""+a.mi_1+" x "+a.ni_1+" studs ("+c(a.mi_1)+" x "+c(a.ni_1)+" cm)"),n.k18_1()?B("Build level",l4.cz(a).ky_1):null,B("Pieces",""+a.vi_1.rk_1),B("Lots",""+a.vi_1.sk_1),B("Style",a.li_1.xj_1.fs_1),B("Backing",a.li_1.yj_1.zn_1),B("Estimated cost",Fe(n,a.vi_1.kk_1)+" Pick a Brick, "+Fe(n,a.vi_1.lk_1)+" BrickLink")]),w=0,k=d.j();k.k();){var p=k.l(),m=w;w=m+1|0;var j=z0(m),b=p.qb(),y=p.rb(),E=h+g(j,17);r.u17(40,E,b,10,4937059),r.u17(132,E,y,10,o,!0,o,440)}r.u17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532)}function Sb(n,r){var t=Gl.mv(r);return t.zb_1/t.ac_1}function Rb(n,r,t){for(var a=$b,e=Jb,i=y0(t.ui_1,En([a,e,Yb(t)])),l=36,u=null,s=0,f=0,_=Pu(i,l).j();_.k();){var h=_.l(),c=f;f=c+1|0;var d=z0(c),w=r.x17();w.u17(40,52,d===0?"Parts list":"Parts list (continued)",18,o,!0),w.u17(40,70,""+t.vi_1.rk_1+" pieces in "+t.vi_1.sk_1+" lots. BL = BrickLink color ID, LD = LDraw color code.",9,4937059);for(var k=new Float64Array([40,70,102,144,302,440,472,506]),p=H1(["","No.","Qty","Part","Color","BL","LD","Est."]),m=92,j=0,b=p.j();b.k();){var y=b.l(),E=j;j=E+1|0;var C=z0(E);w.u17(k[C],m,y,8.5,4937059,!0)}w.o17(40,m+5,572,m+5,13751771),m=m+19;for(var I=h.j();I.k();){var q=I.l();w.k17(40,m-10,18,13,vr(t4(),q.qg_1)),w.m17(40,m-10,18,13,13751771),w.u17(k[1],m,q.pg_1.rj_1?"-":q.yg_1.toString(),9,o,!0),w.u17(k[2],m,"x"+q.rg_1,9),w.u17(k[3],m,g0().lp(q.pg_1,t.li_1)+" "+g0().kp(q.pg_1,t.li_1),9,o,o,o,152),w.u17(k[4],m,H0().xr(q.qg_1),9,o,o,o,132),w.u17(k[5],m,q.qg_1.eh_1.toString(),9),w.u17(k[6],m,H0().l18(q.qg_1.eh_1).toString(),9),w.u17(k[7],m,Fe(t4(),q.wg_1),9),m=m+17.5}u=w,s=m}Tb(n,r,t,u,s)}function Tb(n,r,t,a,e){var i=z5.mv(t);if(i.m())return X;var l=nn(i,11),u=e+22,s;if(a!=null&&u+44+l.o()*30<=748)s=a;else{var f=r.x17();u=52,s=f}var _=s;_.u17(40,u,"Colors that are easy to mix up",14,o,!0),u=u+16,_.u17(40,u,i.o()>l.o()?"Sort these apart in good light before you start. These are the closest "+l.o()+" of "+i.o()+" pairs.":"Sort these apart in good light before you start.",9,4937059),u=u+12;for(var h=l.j();h.k();){for(var c=h.l(),d=0,w=H1([c.gv_1,c.hv_1]).j();w.k();){var k=w.l(),p=d;d=p+1|0;var m=z0(p);_.k17(40+g(m,42),u,42,22,vr(t4(),k.dv_1)),_.u17(40+g(m,42)+21,u+14.5,k.ev_1.toString(),10,ja(t4(),k.dv_1),!0,!0)}_.m17(40,u,84,22,13751771),_.u17(136,u+14.5,""+c.gv_1.ev_1+" "+H0().xr(c.gv_1.dv_1)+" (x"+c.gv_1.fv_1+") and "+c.hv_1.ev_1+" "+H0().xr(c.hv_1.dv_1)+" (x"+c.hv_1.fv_1+")",9.5,o,o,o,330),_.u17(476,u+14.5,c.jv_1,9.5,o,!0),u=u+30}}function jc(n,r,t,a,e,i,l){this.m18_1=n,this.n18_1=r,this.o18_1=t,this.p18_1=a,this.q18_1=e,this.r18_1=i,this.s18_1=l}function Lb(n,r){for(var t=V(),a={_v:V()},e=r.ti_1.j();e.k();){var i=e.l(),l;a._v.m()?l=!1:l=Y2(a._v).cq_1!==i.cq_1||i.dq_1,l&&Ol(a,t),a._v.f(i),i.dq_1&&Ol(a,t)}return Ol(a,t),t}function Fb(n,r,t){r.u17(40,52,"Section map",18,o,!0),r.u17(40,70,"Build one section at a time. Columns and rows are numbered from the top left.",9,4937059);var a=532,e=592,i=a/t.mi_1,l=e/t.ni_1,u=Math.min(i,l),s=(612-u*t.mi_1)/2,f=92,_=Zb,h=0,c=t.ni_1;if(h<c)do{var d=h;h=h+1|0;for(var w=0;w<t.mi_1;){var k=t.oi_1[g(d,t.mi_1)+w|0],p=t.yi_1,m=(p==null?null:p[g(d,t.mi_1)+w|0])===!0,j=1;n:for(;;){var b;if((w+j|0)<t.mi_1&&t.oi_1[(g(d,t.mi_1)+w|0)+j|0]===k){var y=t.yi_1;b=(y==null?null:y[(g(d,t.mi_1)+w|0)+j|0])===!0===m}else b=!1;if(!b)break n;j=j+1|0}if(!m){var E=Z().zk_1.t1(k);E==null||r.k17(s+w*u,f+d*u,j*u+.2,u+.2,_(E))}w=w+j|0}}while(h<c);var C=(t.mi_1+15|0)/16|0,I=(t.ni_1+15|0)/16|0,q=0;if(q<I)do{var x=q;q=q+1|0;var A=0;if(A<C)do{var M=A;A=A+1|0;var P=g(M,16),T=g(x,16),O=t.mi_1-P|0,S=Math.min(16,O),F=t.ni_1-T|0,N=Math.min(16,F);r.l17(s+P*u,f+T*u,S*u,N*u,1119e3,1.2);var G=Math.min(S,N)*u*.34,D=Math.min(22,G),K=s+(P+S/2)*u,U=f+(T+N/2)*u;r.p17(K,U,D*.9,16777215),r.u17(K,U+D*.36,U2(xi(65,x))+(M+1|0),D,o,!0,!0)}while(A<C)}while(q<I)}function Ob(n,r,t){var a=cu.mv(t),e;if(a==null)return X;e=a;var i=e,l=36,u=13,s=188,f=26,_=i.t18_1.o()-1|0;u<=0&&fs("Step must be positive, was: "+u+".");var h=0,c=O9(0,_,u);if(h<=c)do{var d=h;h=h+u|0;var w=i.u18_1.o()-1|0;l<=0&&fs("Step must be positive, was: "+l+".");var k=0,p=O9(0,w,l);if(k<=p)do{var m=k;k=k+l|0;var j=i.t18_1.o(),b=d+u|0,y=Math.min(j,b),E=i.u18_1.o(),C=m+l|0,I=Math.min(E,C),q=r.x17();q.u17(40,52,d===0&&m===0?"Sort by section":"Sort by section (continued)",18,o,!0),q.u17(40,70,"Want to sort first? Fill one bag for each section, tick it off, and write its letter and number on it.",9,4937059);var x=s+(y-d|0)*f+18,A=d;if(A<y)do{var M=A;A=A+1|0;var P=s+((M-d|0)+.5)*f;q.u17(P,92,i.t18_1.n(M),9.5,o,!0,!0),q.l17(P-4.5,97,9,9,4937059,.8)}while(A<y);q.u17(x,92,"All",9.5,4937059,!0,!0);var T=124,O=m;if(O<I)do{var S=O;O=O+1|0;var F=i.u18_1.n(S),N=F.w18_1;((S-m|0)%2|0)===0&&q.k17(40,T-11.5,x+18-40,16,15987958),q.k17(42,T-9.5,22,12,vr(n,N.qg_1)),q.m17(42,T-9.5,22,12,13751771),q.u17(53,T-.5,N.yg_1.toString(),8.5,ja(n,N.qg_1),!0,!0);var G=H0().xr(N.qg_1);q.u17(69,T,i.v18_1?G+", "+g0().ss(N.pg_1,t.li_1):G,8,o,o,o,116);var D=d;if(D<y)do{var K=D;D=D+1|0,F.x18_1[K]>0&&q.u17(s+((K-d|0)+.5)*f,T,F.x18_1[K].toString(),9,o,o,!0)}while(D<y);q.u17(x,T,F.y18().toString(),9,4937059,o,!0),T=T+16}while(O<I);var U=T-11.5,W=0,$=y-d|0;if(W<=$)do{var H=W;W=W+1|0,q.n17(s+H*f,108,s+H*f,U,13751771,.5)}while(H!==$);if(q.o17(40,U,x+18,U,4937059),I===i.u18_1.o()){q.u17(69,T+2,"Pieces",9,o,!0);var Q=d;if(Q<y)do{var J=Q;Q=Q+1|0;for(var Y=s+((J-d|0)+.5)*f,r1=T+2,n1=0,t1=i.u18_1.j();t1.k();){var L=t1.l(),a1=n1;n1=a1+L.x18_1[J]|0}var e1=n1;q.u17(Y,r1,e1.toString(),9,o,!0,!0)}while(Q<y);for(var i1=T+2,h1=0,v1=i.u18_1.j();v1.k();){var p1=v1.l(),j1=h1;h1=j1+p1.y18()|0}var o1=h1;q.u17(x,i1,o1.toString(),9,o,!0,!0)}}while(m!==p)}while(d!==c)}function Nb(n,r,t,a,e){e=e===o?null:e,r.u17(40,52,a.m18_1,17,o,!0,o,532),r.u17(40,70,a.n18_1,9.5,4937059,o,o,532);var i=92,l=i/t.mi_1,u=64/t.ni_1,s=Math.min(l,u),f=572-t.mi_1*s;r.k17(f,84,t.mi_1*s,t.ni_1*s,15067115),r.k17(f+a.p18_1*s,84+a.q18_1*s,a.r18_1*s,a.s18_1*s,14034984),r.m17(f,84,t.mi_1*s,t.ni_1*s,4937059),r.u17(40,96,"Columns "+(a.p18_1+1|0)+"-"+(a.p18_1+a.r18_1|0)+", rows "+(a.q18_1+1|0)+"-"+(a.q18_1+a.s18_1|0),9.5,o,!0);for(var _=160,h=a.o18_1,c=V(),d=h.j();d.k();){var w=d.l(),k=w.gq_1;ln(c,k)}for(var p=I0(),m=c.j();m.k();){var j=m.l(),b=B(j.pg_1,j.qg_1.eh_1),y=p.t1(b),E;if(y==null){var C=V();p.r2(b,C),E=C}else E=y;var I=E;I.f(j)}var q=p.o(),x=14*((q+1|0)/2|0)+30,A=Math.min(350,x),M=792-_-A-62,P;if(Y2(a.o18_1).dq_1)P=h0();else{for(var T=a.o18_1,O=V(),S=T.j();S.k();){var F=S.l(),N=F.eq_1;ln(O,N)}P=O}var G=P,D=a.r18_1,K;n:{var U=G.j();if(!U.k()){K=null;break n}for(var W=U.l(),$=(W.ko_1+W.mo_1|0)-a.p18_1|0;U.k();){var H=U.l(),Q=(H.ko_1+H.mo_1|0)-a.p18_1|0;u2($,Q)<0&&($=Q)}K=$}var J=K,Y=J??0,r1=Math.max(D,Y),n1=a.s18_1,t1;n:{var L=G.j();if(!L.k()){t1=null;break n}for(var a1=L.l(),e1=(a1.lo_1+a1.no_1|0)-a.q18_1|0;L.k();){var i1=L.l(),h1=(i1.lo_1+i1.no_1|0)-a.q18_1|0;u2(e1,h1)<0&&(e1=h1)}t1=e1}var v1=t1,p1=v1??0,j1=Math.max(n1,p1),o1=512/r1,b1=M/j1,f1=Math.min(o1,b1),_1=(612-f1*r1)/2+8,c1=_;if(Y2(a.o18_1).dq_1){r.k17(_1,c1,a.r18_1*f1,a.s18_1*f1,2830394);for(var G1=t.qi_1.j();G1.k();){var w1=G1.l();r.l17(_1+w1.ko_1*f1,c1+w1.lo_1*f1,w1.mo_1*f1,w1.no_1*f1,16777215,1.2)}for(var L1=t.ri_1.j();L1.k();){var N1=L1.l(),x1=_1+N1.ku_1*f1,I1=c1+N1.lu_1*f1,k1=f1*.32,g1=Math.max(2.5,k1);r.p17(x1,I1,g1,16765952)}}else r.k17(_1,c1,a.r18_1*f1,a.s18_1*f1,15987958);var Z1=v6(f1*.46,4,12),R1=G.j();n:for(;R1.k();){var z1=R1.l(),s0=_1+(z1.ko_1-a.p18_1|0)*f1,r0=c1+(z1.lo_1-a.q18_1|0)*f1,$1=z1.mo_1*f1,l0=z1.no_1*f1;if(g0().m12(z1.io_1,t.li_1)){var J1=s0+$1/2,a0=r0+l0/2,Q1=Math.min($1,l0);r.p17(J1,a0,Q1*.47,vr(n,z1.jo_1))}else r.k17(s0+.4,r0+.4,$1-.8,l0-.8,vr(n,z1.jo_1));var e0=t.wi_1.t1(z1.jo_1.eh_1),V1;if(e0==null)continue n;V1=e0;var w0=V1,c0=0,k0=z1.no_1;if(c0<k0)do{var B0=c0;c0=c0+1|0;var u0=0,S0=z1.mo_1;if(u0<S0)do{var p0=u0;u0=u0+1|0,r.u17(s0+(p0+.5)*f1,r0+(B0+.5)*f1+Z1*.36,w0.toString(),Z1,ja(n,z1.jo_1),!0,!0)}while(u0<S0)}while(c0<k0)}var v0=0,f0=a.r18_1;if(v0<=f0)do{var b0=v0;v0=v0+1|0,r.n17(_1+b0*f1,c1,_1+b0*f1,c1+a.s18_1*f1,((a.p18_1+b0|0)%4|0)===0?4937059:13751771,((a.p18_1+b0|0)%4|0)===0?.7:.25)}while(b0!==f0);var m0=0,k2=a.s18_1;if(m0<=k2)do{var Z0=m0;m0=m0+1|0,r.n17(_1,c1+Z0*f1,_1+a.r18_1*f1,c1+Z0*f1,((a.q18_1+Z0|0)%4|0)===0?4937059:13751771,((a.q18_1+Z0|0)%4|0)===0?.7:.25)}while(Z0!==k2);if(e!=null){var d0=!1,R0=G.j();n:for(;R0.k();){var A0=R0.l(),G0=_1+(A0.ko_1-a.p18_1|0)*f1,U0=c1+(A0.lo_1-a.q18_1|0)*f1,N0=A0.mo_1*f1,P0=A0.no_1*f1;if(e.e10_1){if(!e.c10_1.r(A0.ho_1))continue n;var C2=f1*.12,I2=Math.max(1.2,C2);r.k17(G0+N0*.15,U0+P0-I2-.8,N0*.7,I2,ja(n,A0.jo_1))}else{if(!e.b10_1.r(A0.ho_1))continue n;r.l17(G0+1.2,U0+1.2,N0-2.4,P0-2.4,1119e3,2.2),r.l17(G0+1.2,U0+1.2,N0-2.4,P0-2.4,16777215,.6)}d0=!0}d0&&r.u17(40,112,e.e10_1?"A bar under a brick: you may swap it for shorter bricks. Keep every other brick whole.":"A bold outline: keep this part whole. See Make it yours.",8.5,4937059)}var S2=f1*.6,q0=Math.min(7.5,S2),n2=f1<11?4:1,D0=0,f2=a.r18_1;if(D0<f2)do{var T0=D0;D0=D0+1|0,(T0===0||(((a.p18_1+T0|0)+1|0)%n2|0)===0)&&r.u17(_1+(T0+.5)*f1,c1-4,""+((a.p18_1+T0|0)+1|0),q0,4937059,o,!0)}while(D0<f2);var p2=0,O2=a.s18_1;if(p2<O2)do{var i2=p2;p2=p2+1|0,(i2===0||(((a.q18_1+i2|0)+1|0)%n2|0)===0)&&r.u17(_1-4-Yr().s17(""+((a.q18_1+i2|0)+1|0),q0,!1),c1+(i2+.5)*f1+q0*.36,""+((a.q18_1+i2|0)+1|0),q0,4937059)}while(p2<O2);var K0=c1+j1*f1+24;r.u17(40,K0,"Parts for this section",10.5,o,!0),K0=K0+16;for(var m2=a.o18_1,$0=V(),s4=m2.j();s4.k();){var B4=s4.l(),a4=B4.gq_1;ln($0,a4)}for(var o2=I0(),G2=$0.j();G2.k();){var N2=G2.l(),v4=B(N2.pg_1,N2.qg_1.eh_1),O4=o2.t1(v4),C4;if(O4==null){var I4=V();o2.r2(v4,I4),C4=I4}else C4=O4;var N4=C4;N4.f(N2)}for(var e4=o2.v1(),W2=m1(C1(e4,10)),f4=e4.j();f4.k();){for(var _2=f4.l(),o4=Y2(_2),Zn=0,pr=_2.j();pr.k();){var mr=pr.l(),A3=Zn;Zn=A3+mr.rg_1|0}var Qn=Zn,jr=B(o4,Qn);W2.f(jr)}for(var Sn=Qb,on=new nt(Sn),_n=y0(W2,on),D4=g(j0(X1((746-K0)/14),1),2),z4=0,V4=nn(_n,D4).j();V4.k();){var hn=V4.l(),br=z4;z4=br+1|0;var i6=z0(br),cn=hn.qb(),yr=hn.rb(),dn=40+(i6%2|0)*(532/2),Vn=K0+g(i6/2|0,14);r.k17(dn,Vn-9,15,11,vr(t4(),cn.qg_1)),r.m17(dn,Vn-9,15,11,13751771);var mt=cn.pg_1.rj_1?"":"#"+cn.yg_1+" ";r.u17(dn+20,Vn,mt+" x"+yr+"  "+g0().ss(cn.pg_1,t.li_1)+", "+H0().xr(cn.qg_1)+" (BL "+cn.qg_1.eh_1+")",8.5,o,o,o,532/2-26)}_n.o()>D4&&r.u17(40,750,"+"+(_n.o()-D4|0)+" more lots: see the parts list.",8,4937059)}function bc(n,r,t,a){var e=new $2(262144),i=V();e.wv(`%PDF-1.4
`);var l=37,u=D2(l);e.qv(u);for(var s=new Int32Array([226,227,207,211]),f=0,_=s.length;f<_;){var h=s[f];f=f+1|0,e.qv(h)}var c=10,d=D2(c);e.qv(d);var w=7,k=ae(t),p=r2(k," ",o,o,o,o,Vb(w));fr(i,e,ny(e)),fr(i,e,ry(e,t,p)),fr(i,e,ty(e)),fr(i,e,ay(e)),fr(i,e,ey(a,e)),fr(i,e,iy(e,r));for(var m=V(),j=t.j();j.k();)for(var b=j.l(),y=b.h17_1.j();y.k();){var E=y.l(),C;n:{var I;if(z(m,A1)?I=m.m():I=!1,I){C=!0;break n}for(var q=m.j();q.k();){var x=q.l();if(x===E){C=!1;break n}}C=!0}C&&m.f(E)}for(var A=w+g(t.o(),2)|0,M=0,P=t.j();P.k();){var T=P.l(),O=M;M=O+1|0;for(var S=z0(O),F=(w+g(S,2)|0)+1|0,N=T.h17_1,G=m1(C1(N,10)),D=0,K=N.j();K.k();){var U=K.l(),W=D;D=W+1|0;var $=z0(W)+1|0,H;n:{for(var Q=0,J=m.j();J.k();){var Y=J.l();if(Y===U){H=Q;break n}Q=Q+1|0}H=-1}var r1=" /P"+$+" "+(A+H|0)+" 0 R";G.f(r1)}var n1=r2(G,"");fr(i,e,ly(e,F,n1)),fr(i,e,uy(T,e))}for(var t1=m.j();t1.k();){var L=t1.l();fr(i,e,sy(L,e))}var a1=e.pv_1;e.wv(`xref
0 `+(i.o()+1|0)+`
0000000000 65535 f 
`);for(var e1=i.j();e1.k();){var i1=e1.l();e.wv(Bn(i1.toString(),10,48)+` 00000 n 
`)}return e.wv(`trailer
<< /Size `+(i.o()+1|0)+` /Root 1 0 R /Info 6 0 R >>
startxref
`+a1+`
%%EOF
`),e.xv()}function V6(n){this.z18_1=n}v(V6).ha=function(n,r){return this.z18_1(n,r)},v(V6).compare=function(n,r){return this.ha(n,r)},v(V6).h2=function(){return this.z18_1},v(V6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(V6).hashCode=function(){return q1(this.h2())};function nt(n){this.a19_1=n}v(nt).ha=function(n,r){return this.a19_1(n,r)},v(nt).compare=function(n,r){return this.ha(n,r)},v(nt).h2=function(){return this.a19_1},v(nt).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(nt).hashCode=function(){return q1(this.h2())};function Db(n){return""+(g(n,8)/10|0)+"."+(g(n,8)%10|0)}function zb(n){return""+n.q1()+" x "+n.p1()}function Gb(n,r){var t=n.a18_1.y1_1,a=r.a18_1.y1_1;return i0(t,a)}function Wb(){return jl()}function ya(n,r,t,a){if(n._v+a<=742)return X;r._v=t.x17(),r._v.u17(40,52,"Make it yours (continued)",18,o,!0),n._v=84}function ai(n,r,t,a,e,i){e=e===o?1119e3:e,i=i===o?0:i;for(var l=Mb(t4(),a,9.5,!1,532-i).j();l.k();){var u=l.l();ya(r,n,t,13),n._v.u17(40+i,r._v,u,9.5,e),r._v=r._v+13}}function yc(n,r,t,a){ya(r,n,t,60),n._v.u17(40,r._v,a,13,o,!0),r._v=r._v+18}function Ec(n,r,t,a){n._v=n._v+8,ya(n,r,t,44),r._v.u17(40,n._v,a,10.5,o,!0),r._v.o17(40,n._v+5,572,n._v+5,13751771),n._v=n._v+19}function Ub(n){return n.pz()}function Xb(n){return n===1?"1 part":""+n+" parts"}function Hb(){return!0}function Kb(n){return""+(g(n,8)/10|0)+"."+(g(n,8)%10|0)}function $b(n){return n.pg_1.rj_1}function Jb(n){return n.yg_1}function Yb(n){return function(r){return g0().lp(r.pg_1,n.li_1)}}function Ol(n,r){if(n._v.m())return X;var t=Y2(n._v).iq_1,a=Y2(n._v).zp_1,e=bi(n._v).zp_1,i=a===e?"Step "+a:"Steps "+a+"-"+e,l=i+": "+Y2(n._v).cq_1,u=Y2(n._v).bq_1,s;n._v.o()===1?s=u:s=null;var f=s;r.f(new jc(l,f??"Place one color group at a time, in the order listed.",n._v,t.tu_1,t.uu_1,t.vu_1,t.wu_1)),n._v=V()}function Zb(n){return((n.oh_1+255|0)/2|0)<<16|((n.ph_1+255|0)/2|0)<<8|((n.qh_1+255|0)/2|0)}function Qb(n,r){var t=n.zb_1.yg_1,a=r.zb_1.yg_1;return i0(t,a)}function fr(n,r,t){n.f(r.pv_1),r.wv(""+n.o()+` 0 obj
`),t(),r.wv(`
endobj
`)}function Nl(n,r,t){var a=G6().pw(t);n.wv("<< "+r+" /Filter /FlateDecode /Length "+a.length+` >>
stream
`),n.vv(a),n.wv(`
endstream`)}function Vb(n){return function(r){return""+(n+g(r,2)|0)+" 0 R"}}function ny(n){return function(){return n.wv("<< /Type /Catalog /Pages 2 0 R >>"),X}}function ry(n,r,t){return function(){return n.wv("<< /Type /Pages /Count "+r.o()+" /Kids ["+t+"] /MediaBox [0 0 612 792] >>"),X}}function ty(n){return function(){return n.wv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),X}}function ay(n){return function(){return n.wv("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),X}}function ey(n,r){return function(){for(var t=g(n.d19_1.length,6),a=Tr(t),e=n.d19_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(Bn(k6(u&16777215,16),6,48))}var s=a.toString();return Nl(r,"/Type /XObject /Subtype /Image /Width "+n.b19_1+" /Height "+n.c19_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.d19_1.length-1|0)+" <"+s+">]",n.e19_1),X}}function iy(n,r){return function(){for(var t=r,a=m1(B1(t)),e=0;e<B1(t);){var i=X2(t,e);e=e+1|0;var l=D2(i),u=Bn(k6(l,16),4,48);a.f(u)}return n.wv("<< /Title <FEFF"+r2(a,"")+"> /Creator <"+Yr().t17("StudCraft")+"> >>"),X}}function ly(n,r,t){return function(){return n.wv("<< /Type /Page /Parent 2 0 R /Contents "+r+" 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R"+t+" >> >> >>"),X}}function uy(n,r){return function(){return Nl(r,"",Wt(n.g17_1.toString())),X}}function sy(n,r){return function(){for(var t=g(n.d19_1.length,6),a=Tr(t),e=n.d19_1,i=0,l=e.length;i<l;){var u=e[i];i=i+1|0,a.s6(Bn(k6(u&16777215,16),6,48))}var s=a.toString();return Nl(r,"/Type /XObject /Subtype /Image /Width "+n.b19_1+" /Height "+n.c19_1+" /BitsPerComponent 8 /ColorSpace [/Indexed /DeviceRGB "+(n.d19_1.length-1|0)+" <"+s+">]",n.e19_1),X}}function rt(){Dl=this,this.d18_1=612,this.e18_1=792,this.f18_1=40,this.g18_1=4937059,this.h18_1=13751771,this.i18_1=1976635;var n=this;n.j18_1=Wb;var r=this;r.k18_1=Hb}v(rt).f19=function(n,r){var t=j3.g19(n),a=new ti(t);Pb(this,a.x17(),t,r),Rb(this,a,r);var e=this.j18_1(),i=e.mz_1?er().i12(r):null;pc(this,a,i,e.nz_1?er().k12(r):null),Fb(this,a.x17(),r),Ob(this,a,r);for(var l=r.cj_1,u=m1(C1(l,10)),s=l.j();s.k();){var f=s.l(),_=f.cp_1;u.f(_)}for(var h=r3(Rn(u)),c=0,d=new ba,w=r.li_1.xj_1.equals(w2()),k=Lb(this,r).j();k.k();){var p=k.l(),m,j=Fa(p.o18_1);if((j==null?null:j.cq_1)==="Frame"?m=c<h.o():m=!1,m){var b=h.n(c);c=c+1|0,cc(this,a,r.cj_1,b,w,r.mi_1,r.ni_1,this.h19(r),S1().xp(r.cj_1)?p.m18_1:b6(p.m18_1,"Frame",Y2(p.o18_1).aq_1),Y2(p.o18_1).bq_1,o,gc(this,r.cj_1),r.li_1.yj_1.co()!=null,d,i)}else Nb(this,a.x17(),r,p,i)}for(var y=0,E=a.w17_1.j();E.k();){var C=E.l(),I=y;y=I+1|0;var q=z0(I);q>0&&(C.o17(40,758,572,758,13751771),C.u17(40,770,t,8,4937059,o,o,360),C.u17(512,770,"Page "+(q+1|0)+" of "+a.w17_1.o(),8,4937059))}return bc(this,t,a.w17_1,P2().s19(r,1200))},v(rt).t19=function(n,r,t,a,e,i,l,u){var s=j3.g19(n),f=new ti(s),_=Fl(this,r),h=gc(this,r),c=f.x17();c.k17(0,0,612,96,1976635),c.u17(40,46,s,24,16777215,!0,o,532),c.u17(40,72,"Frame building instructions",12,13358561);var d=new ba,w;if(e){for(var k=V(),p=r.j();p.k();){var m=p.l();m.cp_1!==4&&k.f(m)}w=kc(this,c,r,k,h0(),t,a,l,40,120,532,430,h)}else{for(var j=l.m()&&i?Tl(this,t,a):l,b=V(),y=j.j();y.k();){var E=y.l(),C=sr().e17(E,t,a,3);ln(b,C)}for(var I=b,q=V(),x=r.j();x.k();){var A=x.l();A.cp_1!==4&&q.f(A)}for(var M=m1(C1(q,10)),P=q.j();P.k();){var T=P.l(),O=sr().x16(T,t,a,3,0,!1);M.f(O)}var S=Z2(I,M);c.i17(g2().q16(S,X1(532*2.4),X1(430*2.4)).t15_1,40,120,532,430),w=550}for(var F=w,N=0,G=_.j();G.k();){var D=G.l();N=N+D.c18_1*Z().eo(D.a18_1,D.b18_1)}for(var K=0,U=_.j();U.k();){var W=U.l();K=K+W.c18_1*Z().fo(W.a18_1,W.b18_1)}for(var $=Db,H=Z2(Z2(H1([B("Goes around",""+t+" x "+a+" studs ("+$(t)+" x "+$(a)+" cm)"),B("Parts",""+r.o()+" in "+_.o()+" lots")]),u),n4(B("Estimated cost",Fe(this,N)+" Pick a Brick, "+Fe(this,K)+" BrickLink"))),Q=0,J=H.j();J.k();){var Y=J.l(),r1=Q;Q=r1+1|0;var n1=z0(r1),t1=Y.qb(),L=Y.rb(),a1=F+34+g(n1,17);c.u17(40,a1,t1,10,4937059),c.u17(132,a1,L,10,o,!0,o,440)}c.u17(40,762,"Made with StudCraft. LEGO is a trademark of the LEGO Group, which does not sponsor, authorize, or endorse this app.",7.5,4937059,o,o,532);var e1=f.x17();e1.u17(40,52,"Parts list",18,o,!0),e1.u17(40,70,""+r.o()+" parts in "+_.o()+" lots. No. is the number printed on each part in the steps. BL = BrickLink color ID.",9,4937059,o,o,532);for(var i1=96,h1=_.j();h1.k();){var v1=h1.l();if(e){var p1=e1,j1=i1,o1=h.t1(B(v1.a18_1,v1.b18_1.eh_1));p1.u17(40,j1,""+(o1??0),11,o,!0),e1.k17(64,i1-10,18,13,vr(this,v1.b18_1)),e1.m17(64,i1-10,18,13,13751771)}else{var b1=e1,f1=48,_1=i1-4,c1=h.t1(B(v1.a18_1,v1.b18_1.eh_1));Ll(this,b1,f1,_1,c1??0),e1.i17(d.z17(v1.a18_1,v1.b18_1.eh_1),60,i1-16,30,22)}e1.u17(94,i1,"x"+v1.c18_1,10,o,!0),e1.u17(126,i1,v1.a18_1.jj_1+" "+v1.a18_1.kj_1,10,o,o,o,220),e1.u17(356,i1,H0().xr(v1.b18_1)+" (BL "+v1.b18_1.eh_1+")",10,o,o,o,190),i1=i1+25,i1>732&&(e1=f.x17(),e1.u17(40,52,"Parts list (continued)",18,o,!0),i1=84)}var G1=this.j18_1(),w1=l.m()&&i?Tl(this,t,a):l,L1=G1.mz_1?er().j12(r,t,a,e,i,w1):null;pc(this,f,L1,G1.nz_1?er().l12(r,t,a,e,i,w1):null);for(var N1=1,x1=m1(C1(r,10)),I1=r.j();I1.k();){var k1=I1.l(),g1=k1.cp_1;x1.f(g1)}for(var Z1=r3(Rn(x1)).j();Z1.k();){var R1=Z1.l(),z1=S1().b12(R1,e,i),s0=z1.qb(),r0=z1.rb();N1=cc(this,f,r,R1,e,t,a,l,"Step "+N1+": "+b6(s0,"Frame \xB7 ",""),qb(this,R1,r0,l.m()&&!i),N1,h,i,d,L1)}Ab(this,f,s);var $1=new Int32Array([16777215]),l0=new Int8Array([0]);return bc(this,s,f.w17_1,new We(1,1,$1,l0))},v(rt).u19=function(n,r,t,a,e,i,l,u,s){return e=e===o?!1:e,i=i===o?!1:i,l=l===o?h0():l,u=u===o?h0():u,s===o?this.t19(n,r,t,a,e,i,l,u):s.t19.call(this,n,r,t,a,e,i,l,u)},v(rt).h19=function(n){for(var r=n.qi_1,t=m1(C1(r,10)),a=r.j();a.k();){var e=a.l(),i=new Int32Array([e.ko_1,e.lo_1,e.mo_1,e.no_1,e.jo_1.eh_1]);t.f(i)}return t},v(rt).v19=function(n,r){for(var t=r.cj_1,a=m1(C1(t,10)),e=t.j();e.k();){var i=e.l(),l=i.wo_1;a.f(l)}for(var u=Rn(a),s=V(),f=u.j();f.k();){var _=f.l(),h=Z().zk_1.t1(_),c;h==null?c=null:c=H0().xr(h);var d=c;d==null||s.f(d)}var w=r3(s);return this.t19(n+" frame",r.cj_1,r.mi_1,r.ni_1,r.li_1.xj_1.equals(w2()),r.li_1.yj_1.co()!=null,this.h19(r),H1([B("Backing",r.li_1.yj_1.zn_1),B("Color",r2(w,", "))]))};var Dl;function t4(){return Dl==null&&new rt,Dl}function zl(){}v(zl).mv=function(n){var r=P2().s19(n,240);return B(r.b19_1,r.c19_1)};var Gl;function eq(){return Gl}function Oe(){Wl=this,this.fr_1=ee([B(5,"Red"),B(3,"Yellow"),B(7,"Blue"),B(6,"Green"),B(4,"Orange"),B(36,"Bright Green"),B(77,"Pearl Dark Gray"),B(236,"Neon Yellow"),B(241,"Medium Tan")]),this.gr_1=ee([B(1,15),B(11,0),B(86,71),B(85,72),B(5,4),B(3,14),B(7,1),B(6,2),B(4,25),B(2,19),B(88,70),B(34,27),B(156,322),B(63,272),B(59,320),B(69,28),B(80,288),B(110,191),B(150,84),B(120,308),B(42,73),B(71,26),B(104,29),B(89,85),B(39,3),B(220,353),B(153,321),B(105,212),B(103,226),B(48,378),B(55,379),B(155,330),B(154,31),B(157,30),B(152,323),B(28,92),B(90,78),B(36,10),B(115,297),B(95,179),B(68,484),B(47,5),B(54,373),B(72,313),B(25,12),B(73,112),B(21,334),B(99,151),B(77,87),B(65,82),B(49,503),B(10,8),B(9,7),B(236,368),B(158,326),B(67,80),B(167,402),B(241,371)])}v(Oe).xr=function(n){var r=this.fr_1.t1(n.eh_1),t;if(r==null){var a;if(Z().vt(n.eh_1))a=null;else{var e=J2().w19(n.eh_1);a=e==null?null:e.e1a_1}t=a}else t=r;var i=t;return i??n.fh_1},v(Oe).l18=function(n){var r=this.gr_1.t1(n),t;if(r==null){var a=J2().w19(n),e;if(a==null)e=null;else{var i=a.z19_1;e=i??a.x19_1}t=e}else t=r;var l=t,u;if(l==null){var s="No LDraw color for BrickLink "+n;throw Q0(u1(s))}else u=l;return u},v(Oe).hr=function(n){var r=J2().w19(n);return r==null?null:r.x19_1};var Wl;function H0(){return Wl==null&&new Oe,Wl}function Ne(){}v(Ne).f1a=function(n,r,t,a){var e;if(a!=null)e=null;else{var i;if(r==null)i=null;else{for(var l=Z().xt(r),u=xr(),s=l.j();s.k();){var f=s.l(),_=f.eh_1;u.f(_)}i=u}e=i}for(var h=e,c=u1(b4(T2(n)?n:d1())).toLowerCase(),d=rn(c,40),w=a??Z().wk_1,k=V(),p=w.j();p.k();){var m=p.l(),j;if((h==null||h.r(m.eh_1))&&(t==null||m.hh_1.equals(t))){var b,y,E,C,I;if(B1(d)===0)I=!0;else{var q=m.fh_1.toLowerCase();I=J0(q,d)}if(I)C=!0;else{var x=H0().xr(m).toLowerCase();C=J0(x,d)}C?E=!0:E=m.eh_1.toString()===d,E?y=!0:y="bl"+d=="bl"+m.eh_1,y?b=!0:b=H0().l18(m.eh_1).toString()===d,j=b}else j=!1;j&&k.f(m)}return k},v(Ne).g1a=function(n,r,t,a,e){var i;if(e==null)i=null;else{var l;e.m()?l=null:l=e,i=l}var u=i,s;if(u==null){var f;a==null?f=null:f=Z().xt(a);var _=f,h=_??h0(),c;h.m()?c=Z().wk_1:c=h,s=c}else s=u;var d=s,w=Z3(F1(n,0,255),F1(r,0,255),F1(t,0,255)),k;n:{var p=d.j();if(!p.k()){k=null;break n}var m=p.l();if(!p.k()){k=m;break n}var j=m,b=Z().vn(w[0],w[1],w[2],j);do{var y=p.l(),E=Z().vn(w[0],w[1],w[2],y);u2(b,E)>0&&(m=y,b=E)}while(p.k());k=m}var C=k;return C??Z().al_1},v(Ne).h1a=function(n){var r=u1(b4(T2(n)?n:d1())),t=W9(r,"#"),a;n:{for(var e=0;e<B1(t);){var i=X2(t,e);if(e=e+1|0,!o3("0123456789abcdefABCDEF",i)){a=!0;break n}}a=!1}if(a)return null;var l;switch(t.length){case 3:for(var u=0,s=0;s<B1(t);){var f=X2(t,s);s=s+1|0;var _=u,h=qp(f,16);u=_<<8|g(h,17)}l=u;break;case 6:l=A8(t,16);break;default:l=null;break}return l};var De;function iq(){return De}var Bc;function Ea(){if(Bc)return X;Bc=!0,Cc=new ze("NONE",0,"Off",!1,!1),Ic=new ze("HORIZONTAL",1,"Left-right",!0,!1),qc=new ze("VERTICAL",2,"Top-bottom",!1,!0),xc=new ze("BOTH",3,"Both",!0,!0)}var Cc,Ic,qc,xc;function vy(){return Ea(),[Ac(),oy(),_y(),hy()]}function fy(){return Ea(),Ul==null&&(Ul=j4(vy())),Ul}var Ul;function ze(n,r,t,a,e){U1.call(this,n,r),this.k1a_1=t,this.l1a_1=a,this.m1a_1=e}function Zr(n){n.x1a_1.z3();var r=0,t=n.t1a_1.length-1|0;if(r<=t)do{var a=r;r=r+1|0;var e=n.r1a_1;if((e==null?null:e[a])!==!0){var i=n.x1a_1,l=n.t1a_1[a],u=n.x1a_1.t1(n.t1a_1[a]),s=(u??0)+1|0;i.r2(l,s)}}while(r<=t)}function ei(n,r){var t=Z().zk_1;if(!(z(t,o0)?t:d1()).r1(r)){var a="Not a catalog color";throw y1(u1(a))}return X}function tt(n,r,t,a){var e;if(n.t1a_1[r]===t)e=!0;else{var i=n.r1a_1;e=(i==null?null:i[r])===!0}if(e)return X;var l;if(n.q1a_1!=null){var u=n.x1a_1.t1(t),s=u??0,f=n.q1a_1.t1(t);l=s>=(f??0)}else l=!1;if(l)return n.y1a_1=n.y1a_1+1|0,X;if(!(z(a,o0)?a:d1()).r1(r)){var _=n.t1a_1[r];a.r2(r,_)}var h=n.x1a_1,c=n.t1a_1[r],d=n.x1a_1.t1(n.t1a_1[r]),w=(d??1)-1|0;h.r2(c,w);var k=n.x1a_1,p=n.x1a_1.t1(t),m=(p??0)+1|0;k.r2(t,m),n.t1a_1[r]=t}function at(n,r){for(var t=m1(g(r.o(),3)),a=r.w1().j();a.k();){var e=a.l(),i=e.p1(),l=e.q1();n.t1a_1[i]!==l&&(t.f(i),t.f(l),t.f(n.t1a_1[i]))}return t.m()?!1:(n.u1a_1.gb(Oa(t)),n.u1a_1.cb_1>n.p1a_1&&n.u1a_1.hb(),n.v1a_1.z3(),!0)}function ii(n,r,t,a){var e=V();return e.f(B(r,t)),a.l1a_1&&e.f(B((n.n1a_1-1|0)-r|0,t)),a.m1a_1&&e.f(B(r,(n.o1a_1-1|0)-t|0)),a.l1a_1&&a.m1a_1&&e.f(B((n.n1a_1-1|0)-r|0,(n.o1a_1-1|0)-t|0)),e.y3()}function li(n,r,t,a,e,i,l){if(n.t1a_1[l]===t&&!n.z1a(l)&&(tt(n,l,r,a),n.t1a_1[l]===r)){var u=i._v;i._v=u+1|0,e[u]=l}}function M2(n,r,t,a,e,i,l){a=a===o?t:a,e=e===o?200:e,i=i===o?null:i,l=l===o?null:l,this.n1a_1=n,this.o1a_1=r,this.p1a_1=e,this.q1a_1=i,this.r1a_1=l;var u=this;u.s1a_1=t.slice();var s=this;s.t1a_1=a.slice(),this.u1a_1=j9(),this.v1a_1=j9(),this.w1a_1=null,this.x1a_1=E0(),this.y1a_1=0;var f,_,h,c=this.n1a_1;if(1<=c&&c<=256){var d=this.o1a_1;h=1<=d?d<=256:!1}else h=!1;if(h?_=t.length===g(this.n1a_1,this.o1a_1):_=!1,_?f=a.length===t.length:f=!1,!f){var w="Invalid grid";throw y1(u1(w))}var k,p;n:{for(var m=0,j=t.length;m<j;){var b=t[m];m=m+1|0;var y=Z().zk_1;if(!(z(y,o0)?y:d1()).r1(b)){p=!1;break n}}p=!0}if(p){var E;n:{for(var C=0,I=a.length;C<I;){var q=a[C];C=C+1|0;var x=Z().zk_1;if(!(z(x,o0)?x:d1()).r1(q)){E=!1;break n}}E=!0}k=E}else k=!1;if(!k){var A="Unknown color";throw y1(u1(A))}if(!(this.r1a_1==null||this.r1a_1.length===t.length)){var M="Invalid mask";throw y1(u1(M))}Zr(this)}v(M2).z1a=function(n){var r=this.r1a_1;return(r==null?null:r[n])===!0},v(M2).a1b=function(n){var r=this.q1a_1,t;if(r==null)t=null;else{var a=r.t1(n),e=a??0,i=this.x1a_1.t1(n);t=e-(i??0)|0}return t},v(M2).b1b=function(){var n=this.q1a_1,r;if(n==null)r=null;else{for(var t=I0(),a=n.w1().j();a.k();){var e=a.l();e.q1()>0&&t.r2(e.p1(),e.q1())}r=t}var i=r;return i==null?null:i.u1()},v(M2).c1b=function(){return this.t1a_1.slice()},v(M2).d1b=function(){return!this.u1a_1.m()},v(M2).e1b=function(){return!this.v1a_1.m()},v(M2).f1b=function(){return!Vw(this.t1a_1,this.s1a_1)},v(M2).g1b=function(){var n=yd(this.t1a_1),r;n:{var t;if(z(n,A1)?t=n.m():t=!1,t){r=0;break n}var a=0,e=n.v_1,i=n.w_1;if(e<=i)do{var l=e;e=e+1|0;var u=l;this.t1a_1[u]!==this.s1a_1[u]&&(a=a+1|0,x4(a))}while(l!==i);r=a}return r},v(M2).h1b=function(){this.w1a_1==null&&(this.w1a_1=I0())},v(M2).i1b=function(){var n=this.w1a_1,r;if(n==null)return!1;r=n;var t=r;return this.w1a_1=null,at(this,t)},v(M2).j1b=function(n,r,t,a,e){t==null||ei(this,t);var i=F1(a,1,16),l=(-(i-1|0)|0)/2|0;this.y1a_1=0;var u;n:{var s=this.w1a_1;if(s!=null){for(var f=ii(this,n,r,e).j();f.k();){var _=f.l(),h=_.qb(),c=_.rb(),d=l,w=l+i|0;if(d<w)do{var k=d;d=d+1|0;var p=l,m=l+i|0;if(p<m)r:do{var j=p;p=p+1|0;var b=h+j|0,y=c+k|0;if(!(0<=b&&b<this.n1a_1)||!(0<=y&&y<this.o1a_1))continue r;var E=g(y,this.n1a_1)+b|0;tt(this,E,t??this.s1a_1[E],s)}while(p<m)}while(d<w)}u=!0;break n}for(var C=I0(),I=ii(this,n,r,e).j();I.k();){var q=I.l(),x=q.qb(),A=q.rb(),M=l,P=l+i|0;if(M<P)do{var T=M;M=M+1|0;var O=l,S=l+i|0;if(O<S)r:do{var F=O;O=O+1|0;var N=x+F|0,G=A+T|0;if(!(0<=N&&N<this.n1a_1)||!(0<=G&&G<this.o1a_1))continue r;var D=g(G,this.n1a_1)+N|0;tt(this,D,t??this.s1a_1[D],C)}while(O<S)}while(M<P)}u=at(this,C)}return u},v(M2).k1b=function(n,r,t,a,e,i,l){var u=n,s=r,f=jv(t-n|0),_=-jv(a-r|0)|0,h=n<t?1:-1,c=r<a?1:-1,d=f+_|0,w=!1;n:for(;;){if(w=this.j1b(u,s,e,i,l)||w,u===t&&s===a)break n;var k=g(2,d);k>=_&&(d=d+_|0,u=u+h|0),k<=f&&(d=d+f|0,s=s+c|0)}return w},v(M2).l1b=function(n,r,t,a){if(ei(this,t),!(0<=n&&n<this.n1a_1)||!(0<=r&&r<this.o1a_1))return!1;var e;n:{this.y1a_1=0;var i=I0(),l=ii(this,n,r,a).j();r:for(;l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=g(f,this.n1a_1)+s|0,h=this.t1a_1[_];if(h===t)continue r;var c=new Int32Array(this.t1a_1.length),d=0,w={_v:0};if(this.z1a(_)||(tt(this,_,t,i),this.t1a_1[_]!==t))continue r;var k=w._v;for(w._v=k+1|0,c[k]=_;d<w._v;){var p=d;d=p+1|0;var m=c[p],j=m%this.n1a_1|0;j>0&&li(this,t,h,i,c,w,m-1|0),(j+1|0)<this.n1a_1&&li(this,t,h,i,c,w,m+1|0),m>=this.n1a_1&&li(this,t,h,i,c,w,m-this.n1a_1|0),(m+this.n1a_1|0)<this.t1a_1.length&&li(this,t,h,i,c,w,m+this.n1a_1|0)}}if(this.y1a_1>0){for(var b=i.w1().j();b.k();){var y=b.l(),E=y.p1(),C=y.q1();this.t1a_1[E]=C}Zr(this),e=!1;break n}var I=this.w1a_1;if(I!=null){for(var q=i.w1().j();q.k();){var x=q.l(),A=x.p1(),M=x.q1();(z(I,o0)?I:d1()).r1(A)||I.r2(A,M)}e=!0;break n}e=at(this,i)}return e},v(M2).m1b=function(n,r){if(ei(this,r),n===r)return!1;var t;n:{this.y1a_1=0;var a=I0(),e=0,i=this.t1a_1.length-1|0;if(e<=i)do{var l=e;e=e+1|0,this.t1a_1[l]===n&&tt(this,l,r,a)}while(e<=i);if(this.y1a_1>0){for(var u=a.w1().j();u.k();){var s=u.l(),f=s.p1(),_=s.q1();this.t1a_1[f]=_}Zr(this),t=!1;break n}var h=this.w1a_1;if(h!=null){for(var c=a.w1().j();c.k();){var d=c.l(),w=d.p1(),k=d.q1();(z(h,o0)?h:d1()).r1(w)||h.r2(w,k)}t=!0;break n}t=at(this,a)}return t},v(M2).n1b=function(n,r,t,a,e,i){e==null||ei(this,e);var l=Math.min(n,t),u=F1(l,0,this.n1a_1-1|0),s=Math.max(n,t),f=F1(s,0,this.n1a_1-1|0),_=Math.min(r,a),h=F1(_,0,this.o1a_1-1|0),c=Math.max(r,a),d=F1(c,0,this.o1a_1-1|0),w;n:{this.y1a_1=0;var k=I0(),p=h;if(p<=d)do{var m=p;p=p+1|0;var j=u;if(j<=f)do{var b=j;j=j+1|0;for(var y=ii(this,b,m,i).j();y.k();){var E=y.l(),C=E.qb(),I=E.rb(),q=g(I,this.n1a_1)+C|0;tt(this,q,e??this.s1a_1[q],k)}}while(b!==f)}while(m!==d);if(this.y1a_1>0){for(var x=k.w1().j();x.k();){var A=x.l(),M=A.p1(),P=A.q1();this.t1a_1[M]=P}Zr(this),w=!1;break n}var T=this.w1a_1;if(T!=null){for(var O=k.w1().j();O.k();){var S=O.l(),F=S.p1(),N=S.q1();(z(T,o0)?T:d1()).r1(F)||T.r2(F,N)}w=!0;break n}w=at(this,k)}return w},v(M2).o1b=function(n){var r;if(n.length===this.t1a_1.length){var t;n:{for(var a=0,e=n.length;a<e;){var i=n[a];a=a+1|0;var l=Z().zk_1;if(!(z(l,o0)?l:d1()).r1(i)){t=!1;break n}}t=!0}r=t}else r=!1;if(!r){var u="Invalid grid";throw y1(u1(u))}this.i1b();var s;n:{this.y1a_1=0;var f=I0(),_=0,h=this.t1a_1.length-1|0;if(_<=h)do{var c=_;_=_+1|0,tt(this,c,n[c],f)}while(_<=h);if(this.y1a_1>0){for(var d=f.w1().j();d.k();){var w=d.l(),k=w.p1(),p=w.q1();this.t1a_1[k]=p}Zr(this),s=!1;break n}var m=this.w1a_1;if(m!=null){for(var j=f.w1().j();j.k();){var b=j.l(),y=b.p1(),E=b.q1();(z(m,o0)?m:d1()).r1(y)||m.r2(y,E)}s=!0;break n}s=at(this,f)}return s},v(M2).p1b=function(){this.i1b();var n=this.u1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.t1a_1[t[a]]=t[a+1|0],a=a+3|0;return Zr(this),this.v1a_1.gb(t),!0},v(M2).q1b=function(){this.i1b();var n=this.v1a_1.jb(),r;if(n==null)return!1;r=n;for(var t=r,a=0;a<t.length;)this.t1a_1[t[a]]=t[a+2|0],a=a+3|0;return Zr(this),this.u1a_1.gb(t),!0},v(M2).r1b=function(){this.i1b();var n=I0(),r=0,t=this.t1a_1.length-1|0;if(r<=t)do{var a=r;if(r=r+1|0,this.t1a_1[a]!==this.s1a_1[a]){var e=this.t1a_1[a];n.r2(a,e),this.t1a_1[a]=this.s1a_1[a]}}while(r<=t);return Zr(this),at(this,n)};function et(n,r,t){if(this.s1b_1=n,this.t1b_1=r,this.u1b_1=t,!(this.s1b_1>0&&this.t1b_1>0&&this.u1b_1.length===g(this.s1b_1,this.t1b_1))){var a="Invalid image";throw y1(u1(a))}}function ui(n,r){return X1(v6(n,0,100)/100*r)}function it(){}v(it).v1b=function(n){var r=new Int32Array(n.u1b_1.length),t=0,a=n.t1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.s1b_1;if(i<l)do{var u=i;i=i+1|0,r[g(u,n.t1b_1)+((n.t1b_1-1|0)-e|0)|0]=n.u1b_1[g(e,n.s1b_1)+u|0]}while(i<l)}while(t<a);return new et(n.t1b_1,n.s1b_1,r)},v(it).w1b=function(n){var r=new Int32Array(n.u1b_1.length),t=0,a=n.t1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.s1b_1;if(i<l)do{var u=i;i=i+1|0,r[g((n.s1b_1-1|0)-u|0,n.t1b_1)+e|0]=n.u1b_1[g(e,n.s1b_1)+u|0]}while(i<l)}while(t<a);return new et(n.t1b_1,n.s1b_1,r)},v(it).x1b=function(n){var r=new Int32Array(n.u1b_1.length),t=0,a=n.t1b_1;if(t<a)do{var e=t;t=t+1|0;var i=0,l=n.s1b_1;if(i<l)do{var u=i;i=i+1|0,r[g(e,n.s1b_1)+((n.s1b_1-1|0)-u|0)|0]=n.u1b_1[g(e,n.s1b_1)+u|0]}while(i<l)}while(t<a);return new et(n.s1b_1,n.t1b_1,r)},v(it).y1b=function(n){var r=new Int32Array(n.u1b_1.length),t=0,a=n.t1b_1;if(t<a)do{var e=t;t=t+1|0;var i=n.u1b_1,l=g((n.t1b_1-1|0)-e|0,n.s1b_1),u=g(e,n.s1b_1),s=g(e+1|0,n.s1b_1),f=i;y2(f,r,l,u,s)}while(t<a);return new et(n.s1b_1,n.t1b_1,r)},v(it).z1b=function(n,r,t,a,e){var i=j2(ui(r,n.s1b_1),n.s1b_1-1|0),l=j2(ui(t,n.t1b_1),n.t1b_1-1|0),u=j0((n.s1b_1-i|0)-ui(a,n.s1b_1)|0,1),s=j0((n.t1b_1-l|0)-ui(e,n.t1b_1)|0,1),f=new Int32Array(g(u,s)),_=0;if(_<s)do{var h=_;_=_+1|0;var c=n.u1b_1,d=g(h,u),w=g(l+h|0,n.s1b_1)+i|0,k=(g(l+h|0,n.s1b_1)+i|0)+u|0,p=c;y2(p,f,d,w,k)}while(_<s);return new et(u,s,f)};var lt;function lq(){return lt}function Ac(){return Ea(),Cc}function oy(){return Ea(),Ic}function _y(){return Ea(),qc}function hy(){return Ea(),xc}function O0(n,r,t,a,e,i,l,u,s,f,_){s=s===o?-1:s,f=f===o?!1:f,_=_===o?!1:_,this.vo_1=n,this.wo_1=r,this.xo_1=t,this.yo_1=a,this.zo_1=e,this.ap_1=i,this.bp_1=l,this.cp_1=u,this.dp_1=s,this.ep_1=f,this.fp_1=_}v(O0).toString=function(){return"FramePiece(part="+this.vo_1.toString()+", colorId="+this.wo_1+", x="+this.xo_1+", y="+this.yo_1+", w="+this.zo_1+", h="+this.ap_1+", top="+this.bp_1+", step="+this.cp_1+", corner="+this.dp_1+", turn="+this.ep_1+", stand="+this.fp_1+")"},v(O0).hashCode=function(){var n=this.vo_1.hashCode();return n=g(n,31)+this.wo_1|0,n=g(n,31)+this.xo_1|0,n=g(n,31)+this.yo_1|0,n=g(n,31)+this.zo_1|0,n=g(n,31)+this.ap_1|0,n=g(n,31)+this.bp_1|0,n=g(n,31)+this.cp_1|0,n=g(n,31)+this.dp_1|0,n=g(n,31)+x2(this.ep_1)|0,n=g(n,31)+x2(this.fp_1)|0,n},v(O0).equals=function(n){return this===n?!0:!(!(n instanceof O0)||!this.vo_1.equals(n.vo_1)||this.wo_1!==n.wo_1||this.xo_1!==n.xo_1||this.yo_1!==n.yo_1||this.zo_1!==n.zo_1||this.ap_1!==n.ap_1||this.bp_1!==n.bp_1||this.cp_1!==n.cp_1||this.dp_1!==n.dp_1||this.ep_1!==n.ep_1||this.fp_1!==n.fp_1)};function Mc(n,r){for(var t=0,a=0,e=n.a1c_1.j();e.k();){var i=e.l();if(i.cp_1!==4)for(var l=S1().s11(i).j();l.k();){var u=l.l(),s=t,f=r(u);t=Math.min(s,f);var _=a,h=r(u);a=Math.max(_,h)}}return(a-t|0)+1|0}function cy(n){return n.zb_1}function dy(n){return n.ac_1}function Yn(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h;for(var c=t,d=n.e1c(e,u,h).j();d.k();){var w=d.l(),k=w.qb(),p=w.rb();r.f(l?new O0(p,s,c,a,k,i,f,_):new O0(p,s,a,c,i,k,f,_)),c=c+k|0}}function Pc(n,r,t,a,e,i,l){l=l===o?!1:l;for(var u=H1([B(-1,-1),B(t-2|0,-1),B(-1,a-2|0),B(t-2|0,a-2|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();r.f(new O0(C_(),e,f,_,3,3,i,0))}if(l)return Qr(n,r,2,-1,t-4|0,!0,e,i,0),Qr(n,r,2,a-1|0,t-4|0,!0,e,i,0),Qr(n,r,2,-1,a-4|0,!1,e,i,0),Qr(n,r,2,t-1|0,a-4|0,!1,e,i,0),X;Yn(n,r,2,-1,t-4|0,2,!0,n.um_1,e,i,0),Yn(n,r,2,a-1|0,t-4|0,2,!0,n.um_1,e,i,0),Yn(n,r,2,-1,a-4|0,2,!1,n.um_1,e,i,0),Yn(n,r,2,t-1|0,a-4|0,2,!1,n.um_1,e,i,0)}function Sc(n,r,t,a,e,i){for(var l=n.f1c(e,i),u=(l-8|0)/24|0,s=e+l|0,f=i+10|0,_=s+10|0,h=(_-f|0)===40?L_():F_(),c=n.g1c(t).j();c.k();){var d=c.l();r.f(new O0(p7(),11,d-4|0,-1,8,2,e,4));var w=0;if(w<u)do{var k=w;w=w+1|0;var p=-1;if(p<=0)do{var m=p;p=p+1|0,r.f(new O0(m7(),11,d-4|0,m,8,1,(e+8|0)+g(24,k)|0,4))}while(p<=0)}while(w<u);r.f(new O0(E7(),11,d-4|0,-1,8,1,s,4)),r.f(new O0(E7(),11,d-4|0,0,8,1,s,4)),r.f(new O0(V3(),11,d-1|0,-1,2,2,_,4,o,!0));for(var j=new Int32Array([-2,-1,1,2]),b=0,y=j.length;b<y;){var E=j[b];b=b+1|0,r.f(new O0(B7(),11,(d+E|0)-1|0,0,2,1,_,4,o,!0))}r.f(new O0(T_(),11,d-3|0,1,6,3,s+20|0,4));for(var C=new Int32Array([-3,3]),I=0,q=C.length;I<q;){var x=C[I];I=I+1|0,r.f(new O0(h,11,(d+x|0)-1|0,-2,2,1,(f+_|0)/2|0,4,o,o,!0)),r.f(new O0(V3(),11,(d+x|0)-1|0,-2,2,2,f,4,o,!0)),r.f(new O0(B7(),11,(d+x|0)-1|0,-1,2,1,_,4,o,!0))}}for(var A=new Int32Array([2,t-4|0]),M=0,P=A.length;M<P;){var T=A[M];M=M+1|0,r.f(new O0(y7(),11,T,a-1|0,2,2,e,4));var O=0;if(O<=u)do{var S=O;O=O+1|0,r.f(new O0(R_(),11,T,a-1|0,2,2,(e+8|0)+g(24,S)|0,4))}while(S!==u)}}function Rc(n,r,t,a,e){ip(r,py(e));for(var i={_v:1},l=n.g1c(t).j(),u=0;l.k();){var s=u;u=u+1|0;var f=l.l(),_=n.h1c((f-4|0)-i._v|0,n.vm_1);Xl(r,a,i,e,s===0?Ru(_):_),Xl(r,a,i,e,n4(B(8,E7())))}Xl(r,a,i,e,n.h1c((t-1|0)-i._v|0,n.vm_1))}function Qr(n,r,t,a,e,i,l,u,s){for(var f=t,_=n.i1c(e,n.wm_1),h=(_??h0()).j();h.k();){var c=h.l(),d=c.qb(),w=c.rb();r.f(i?new O0(w,l,f,a,d,2,u,s):new O0(w,l,a,f,2,d,u,s)),f=f+d|0}}function Tc(n,r,t,a,e,i){var l=a3(q4(16,t),16),u=l.v_1,s=l.w_1,f=l.x_1;if(f>0&&u<=s||f<0&&s<=u)do{var _=u;u=u+f|0;var h=a3(q4(0,a),16),c=h.v_1,d=h.w_1,w=h.x_1;if(w>0&&c<=d||w<0&&d<=c)do{var k=c;c=c+w|0;for(var p=new Int32Array([3,11]),m=0,j=p.length;m<j;){var b=p[m];m=m+1|0,r.f(new O0(je(),e,_-3|0,k+b|0,6,2,i,1))}}while(k!==d)}while(_!==s);var y=a3(q4(16,a),16),E=y.v_1,C=y.w_1,I=y.x_1;if(I>0&&E<=C||I<0&&C<=E)do{var q=E;E=E+I|0;var x=a3(q4(0,t),16),A=x.v_1,M=x.w_1,P=x.x_1;if(P>0&&A<=M||P<0&&M<=A)do{var T=A;A=A+P|0;for(var O=new Int32Array([3,11]),S=0,F=O.length;S<F;){var N=O[S];S=S+1|0,r.f(new O0(je(),e,T+N|0,q-3|0,2,6,i,1))}}while(T!==M)}while(q!==C)}function wy(n,r,t,a,e,i){var l=V(),u=Math.max(r,4),s=Math.max(t,4),f=Math.max(e,1),_=0;if(_<f)do{var h=_;_=_+1|0,Vr(S1(),l,0,0,u-1|0,s-1|0,a,8-g(24,h+1|0)|0,2,j7(),S1().vm_1,(h%2|0)===0)}while(_<f);return i&&Vr(S1(),l,0,0,u-1|0,s-1|0,a,(8-g(24,f)|0)-8|0,3,ia(),S1().zm_1),l.y3()}function Ba(n,r,t){this.j1c_1=n,this.k1c_1=r,this.l1c_1=t}v(Ba).toString=function(){return"KitLine(part="+this.j1c_1.toString()+", colorId="+this.k1c_1+", quantity="+this.l1c_1+")"},v(Ba).hashCode=function(){var n=this.j1c_1.hashCode();return n=g(n,31)+this.k1c_1|0,n=g(n,31)+this.l1c_1|0,n},v(Ba).equals=function(n){return this===n?!0:!(!(n instanceof Ba)||!this.j1c_1.equals(n.j1c_1)||this.k1c_1!==n.k1c_1||this.l1c_1!==n.l1c_1)};function m3(n,r,t,a){this.a1c_1=n,this.b1c_1=r,this.c1c_1=t,this.d1c_1=a}v(m3).m1c=function(){return this.a1c_1.o()},v(m3).n1c=function(){return Mc(this,cy)},v(m3).o1c=function(){return Mc(this,dy)},v(m3).p1c=function(){for(var n=0,r=this.b1c_1.j();r.k();){var t=r.l(),a=n,e=Z().zk_1.t1(t.k1c_1),i;e==null?i=null:i=Z().eo(t.j1c_1,e);var l=i;n=a+t.l1c_1*(l??t.j1c_1.sj_1)}return n},v(m3).q1c=function(){for(var n=0,r=this.b1c_1.j();r.k();){var t=r.l(),a=n,e=Z().zk_1.t1(t.k1c_1),i;e==null?i=null:i=Z().fo(t.j1c_1,e);var l=i;n=a+t.l1c_1*(l??t.j1c_1.tj_1)}return n},v(m3).r1c=function(){return this.s1c(fa())},v(m3).s1c=function(n){var r=L2();r.s6(`<INVENTORY>
`);for(var t=this.b1c_1.j();t.k();){var a=t.l();r.s6(`  <ITEM>
    <ITEMTYPE>P</ITEMTYPE>
    <ITEMID>`+a.j1c_1.jj_1+`</ITEMID>
    <COLOR>`+a.k1c_1+`</COLOR>
`),r.s6("    <MINQTY>"+a.l1c_1+`</MINQTY>
    <CONDITION>`+n.wh_1+`</CONDITION>
  </ITEM>
`)}return r.s6(`</INVENTORY>
`),r.toString()},v(m3).t1c=function(n,r,t){var a=L2(),e=Fa(this.b1c_1),i=e==null?null:e.k1c_1,l;if(i==null)l=null;else{var u=Z().zk_1.t1(i);l=u==null?null:u.fh_1}var s=l,f=s??"Color "+i;a.s6("Frame "+this.c1c_1+" x "+this.d1c_1+" studs, "+f+", "+n+" brick"+(n===1?"":"s")+" tall"+(r?" with tile top":"")+(t?", hangable":"")+`
`);for(var _=0,h=this.b1c_1.j();h.k();){var c=h.l(),d=_;_=d+1|0;var w=z0(d)+1|0,k=Z().zk_1.t1(c.k1c_1),p=k==null?null:k.fh_1;a.s6(""+w+". "+c.l1c_1+" x "+c.j1c_1.kj_1+" ("+c.j1c_1.jj_1+"), "+(p??f)+`
`)}return a.toString()};function Vr(n,r,t,a,e,i,l,u,s,f,_,h){h=h===o?!1:h,r.f(new O0(f,l,t,a,2,2,u,s,1)),r.f(new O0(f,l,e,a,2,2,u,s,2)),r.f(new O0(f,l,e,i,2,2,u,s,3)),r.f(new O0(f,l,t,i,2,2,u,s,0)),Yn(n,r,t+2|0,a,(e-t|0)-3|0,1,!0,_,l,u,s,h),Yn(n,r,t+2|0,i,(e-t|0)-3|0,1,!0,_,l,u,s,h),Yn(n,r,a+2|0,t,(i-a|0)-3|0,1,!1,_,l,u,s,h),Yn(n,r,a+2|0,e,(i-a|0)-3|0,1,!1,_,l,u,s,h)}function gy(n,r,t,a){var e=V();Yn(S1(),e,-1,t,r+2|0,1,!0,S1().vm_1,a,24,0,!0);var i=t-1|0;if(0<=i)do{var l=i;i=i+-1|0;for(var u=new Int32Array([-1,r]),s=0,f=u.length;s<f;){var _=u[s];s=s+1|0,e.f(new O0(C5(),a,_,l,1,1,g(-((t-1|0)-l|0)|0,24),2))}}while(0<=i);return Yn(S1(),e,-1,-1,r+2|0,1,!0,S1().vm_1,a,g(-t|0,24),2),Yn(S1(),e,-1,-1,r+2|0,1,!0,S1().zm_1,a,g(-t|0,24)-8|0,3),e.y3()}function ky(n,r,t){switch(r){case 0:return t?B("Frame \xB7 Plinth","Lay the plinth course first; the wall's bottom row presses onto it"):B("Frame \xB7 Back Ring","Turn the mosaic over and press the ring plates half under the backing edge");case 1:return B("Frame \xB7 Seam Braces","Press two 2x6 plates across each 16-stud seam segment");case 2:return t?B("Frame \xB7 Sides and Top","Stack the 1x1 side columns, then lay the top course across them"):B("Frame \xB7 Wall","Turn the mosaic face up and build the wall on the ring's outer studs");default:return B("Frame \xB7 Tile Cap","Finish the wall with smooth tiles")}}function py(n){return function(r){return r.cp_1===2&&r.bp_1===n&&r.yo_1===-1&&r.ap_1===1&&r.dp_1<0}}function Xl(n,r,t,a,e){for(var i=e.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb();n.f(new O0(s,r,t._v,-1,u,1,a,2)),t._v=t._v+u|0}}function Ge(n){this.u1c_1=n}v(Ge).p2=function(){return this.u1c_1.j()},v(Ge).rq=function(n){return B(n.vo_1,n.wo_1)},v(Ge).q2=function(n){return this.rq(n)};function my(n){return n.j1c_1.y1_1}function jy(n){return n.k1c_1}function B2(){Hl=this,this.lm_1=H1([11,1,86,85,88,2,69,5,7]),this.mm_1=0,this.nm_1=1,this.om_1=2,this.pm_1=3,this.qm_1="1 0 0 0 1 0 0 0 1",this.rm_1="0 0 1 0 1 0 -1 0 0",this.sm_1="0 1 0 0 0 1 1 0 0";var n=this;n.tm_1=["1 0 0 0 1 0 0 0 1","0 0 1 0 1 0 -1 0 0","-1 0 0 0 1 0 0 0 -1","0 0 -1 0 1 0 1 0 0"],this.um_1=H1([B(16,y5()),B(12,E5()),B(8,p7()),B(6,je()),B(4,B_())]),this.vm_1=H1([B(8,m7()),B(6,B5()),B(4,I_()),B(2,q_()),B(1,C5())]),this.wm_1=Z2(this.um_1,H1([B(3,M5()),B(2,y7())])),this.xm_1=H1([B(8,P5()),B(6,S5()),B(4,A_()),B(2,M_()),B(1,P_())]),this.ym_1=11,this.zm_1=H1([B(8,I5()),B(6,q5()),B(4,x5()),B(2,b7()),B(1,x_())]),this.an_1=11,this.bn_1=32,this.cn_1=4,this.dn_1=12}v(B2).v1c=function(n){return n.xj_1.equals(w2())||!n.yj_1.equals(be())},v(B2).w1c=function(n,r,t){if(n.xj_1.equals(w2()))return B(r,t);var a=n.yj_1.co(),e=a??16;return B(g(((r+e|0)-1|0)/e|0,e),g(((t+e|0)-1|0)/e|0,e))},v(B2).e1c=function(n,r,t){if(n<=0)return h0();var a=bi(r);if(t&&n>=3)return Z2(Z2(n4(a),this.h1c(n-2|0,r)),n4(a));for(var e=V(),i=n,l=r.j();l.k();)for(var u=l.l();i>=u.zb_1;)e.f(u),i=i-u.zb_1|0;return e},v(B2).h1c=function(n,r,t,a){return t=t===o?!1:t,a===o?this.e1c(n,r,t):a.e1c.call(this,n,r,t)},v(B2).gn=function(n,r,t){var a=this.w1c(n,r,t),e=a.qb(),i=a.rb(),l=n.jk_1.sl_1,u;if(l==null){var s;if(n.jk_1.ul_1&&this.x1c(n,r,t)){var f=V();Tc(S1(),f,e,i,11,16),s=f.y3()}else s=h0();return s}else u=l;var _=u;return this.v1c(n)?n.xj_1.equals(w2())?gy(this,r,t,_):n.yj_1.co()!=null?this.z1c(e,i,_,1,!0,n.jk_1.tl_1):n.yj_1.equals(sn())?this.y1c(e,i,_,40,2,n.jk_1.tl_1):this.y1c(e,i,_,16,1,n.jk_1.tl_1):h0()},v(B2).x1c=function(n,r,t){return n.jk_1.sl_1==null&&!n.xj_1.equals(w2())&&n.yj_1.equals(In())&&(r>16||t>16)},v(B2).xp=function(n){var r;n:{var t;if(z(n,A1)?t=n.m():t=!1,t){r=!1;break n}for(var a=n.j();a.k();){var e=a.l();if(e.cp_1!==1){r=!0;break n}}r=!1}return r},v(B2).en=function(n,r,t){if(n.jk_1.sl_1==null||n.xj_1.equals(w2())||n.yj_1.co()==null)return null;for(var a=this.w1c(n,r,t),e=a.qb(),i=a.rb(),l=0,u=g(r,t),s=Br(u);l<u;){var f=l,_=f%r|0,h=f/r|0;s[f]=_===0||h===0||_===(e-1|0)||h===(i-1|0),l=l+1|0}return s},v(B2).f1c=function(n,r){for(var t=8;(((n+t|0)-r|0)%20|0)!==0;)t=t+24|0;return t},v(B2).g1c=function(n){if(n<32)return n4(n/2|0);var r=g((n/4|0)/16|0,16)+6|0;return H1([r,n-r|0])},v(B2).i1c=function(n,r){if(n===0)return h0();for(var t=r.j();t.k();){var a=t.l();if(a.zb_1<=n){var e=this.i1c(n-a.zb_1|0,r);if(e!=null)return Z2(n4(a),e)}}return null},v(B2).z1c=function(n,r,t,a,e,i){var l=V();Pc(S1(),l,n,r,t,16,!0),Vr(S1(),l,-1,-1,n,r,t,8,1,S_(),S1().xm_1);for(var u=H1([B(-1,-1),B(n-1|0,-1),B(-1,r-1|0),B(n-1|0,r-1|0)]).j();u.k();){var s=u.l(),f=s.qb(),_=s.rb();l.f(new O0(y7(),t,f,_,2,2,0,1))}Qr(S1(),l,1,-1,n-2|0,!0,t,0,1),Qr(S1(),l,1,r-1|0,n-2|0,!0,t,0,1),Qr(S1(),l,1,-1,r-2|0,!1,t,0,1),Qr(S1(),l,1,n-1|0,r-2|0,!1,t,0,1);var h=0,c=Math.max(a,1);if(h<c)do{var d=h;h=h+1|0,Vr(S1(),l,-1,-1,n,r,t,g(-24,d+1|0),2,j7(),S1().vm_1,(d%2|0)===0)}while(h<c);if(e){var w=S1(),k=Math.max(a,1);Vr(w,l,-1,-1,n,r,t,g(-24,k)-8|0,3,ia(),S1().zm_1)}return Vr(S1(),l,0,0,n-1|0,r-1|0,t,-8,3,ia(),S1().zm_1),i&&(Rc(S1(),l,n,t,-24),Sc(S1(),l,n,r,24,-24)),l.y3()},v(B2).y1c=function(n,r,t,a,e,i){var l=V();Pc(S1(),l,n,r,t,a),Tc(S1(),l,n,r,t,a);var u=0;if(u<e)do{var s=u;u=u+1|0,Vr(S1(),l,-1,-1,n,r,t,a-g(24,s+1|0)|0,2,j7(),S1().vm_1,(s%2|0)===0)}while(u<e);return Vr(S1(),l,-1,-1,n,r,t,(a-g(24,e)|0)-8|0,3,ia(),S1().zm_1),i&&(Rc(S1(),l,n,t,a-24|0),Sc(S1(),l,n,r,a+8|0,a-24|0)),l.y3()},v(B2).a1d=function(n,r,t,a,e,i){if(i){var l=Math.max(n,12),u=Math.max(r,12),s=Math.max(a,1);return this.z1c(l,u,t,s,e,!0)}return wy(this,n,r,t,a,e)},v(B2).b1d=function(n,r,t,a,e,i){for(var l=this.a1d(n,r,t,a,e,i),u=new Ge(l),s=Ha(u),f=m1(s.o()),_=s.w1().j();_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=new Ba(c.zb_1,c.ac_1,d);f.f(w)}var k=f,p=my,m=y0(k,En([p,jy])),j=i?12:4,b=Math.max(n,j),y=Math.max(r,j);return new m3(l,m,b,y)},v(B2).c1d=function(n,r){var t=H0().l18(r.wo_1),a=t0.d17(r.vo_1),e=n.li_1.xj_1.equals(w2());if(r.dp_1>=0){var i=g((g(2,r.xo_1)+1|0)-n.mi_1|0,10),l=g(n.ni_1-(g(2,r.yo_1)+1|0)|0,10);return"1 "+t+" "+i+" "+r.bp_1+" "+l+" "+this.tm_1[r.dp_1]+" "+a}var u=g((g(2,r.xo_1)+r.zo_1|0)-n.mi_1|0,10),s=e?0:g(n.ni_1-(g(2,r.yo_1)+r.ap_1|0)|0,10);return"1 "+t+" "+u+" "+r.bp_1+" "+s+" "+(r.fp_1?"0 1 0 0 0 1 1 0 0":r.ep_1||r.ap_1>r.zo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1")+" "+a},v(B2).s11=function(n){if(n.dp_1<0){var r=q4(n.yo_1,n.yo_1+n.ap_1|0),t=V(),a=r.v_1,e=r.w_1;if(a<=e)do{var i=a;a=a+1|0;var l=i,u=q4(n.xo_1,n.xo_1+n.zo_1|0),s=m1(C1(u,10)),f=u.v_1,_=u.w_1;if(f<=_)do{var h=f;f=f+1|0;var c=h,d=B(c,l);s.f(d)}while(h!==_);var w=s;ln(t,w)}while(i!==e);return t}var k;switch(n.dp_1){case 1:k=B(1,1);break;case 2:k=B(-1,1);break;case 3:k=B(-1,-1);break;default:k=B(1,-1);break}var p=k.qb(),m=k.rb();return H1([B(n.xo_1,n.yo_1),B(n.xo_1+p|0,n.yo_1),B(n.xo_1,n.yo_1+m|0)])},v(B2).d1d=function(n){var r;if(n.li_1.xj_1.equals(w2())){for(var t=n.cj_1,a=V(),e=t.j();e.k();){var i=e.l();i.cp_1!==3&&a.f(i)}r=a}else{for(var l=n.cj_1,u=V(),s=l.j();s.k();){var f=s.l();f.cp_1===3&&u.f(f)}r=u}return r},v(B2).e1d=function(n){for(var r=new Int32Array(4),t=this.d1d(n).j();t.k();)for(var a=t.l(),e=this.s11(a).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=r[0],f=-l|0;r[0]=Math.max(s,f);var _=r[1],h=-u|0;r[1]=Math.max(_,h);var c=r[2],d=(l+1|0)-n.mi_1|0;r[2]=Math.max(c,d);var w=r[3],k=(u+1|0)-n.ni_1|0;r[3]=Math.max(w,k)}return r},v(B2).yp=function(n,r,t,a){if(a)return B("Join the Plates","Turn the mosaic over and press two 2x6 plates across each 16-stud seam segment");if(t&&!r)switch(n){case 0:return B("Frame \xB7 Back Ring","Lay the ring face up; set the baseplates on its inner studs");case 1:return B("Frame \xB7 Edge Clamp","1-wide plates on the outer studs, then 2-wide plates across them and the baseplate edges");case 2:return B("Frame \xB7 Wall","Build the wall on the clamp's outer studs")}return n===4?B("Frame \xB7 Wall Hanger","Back of the top edge: spacer, two Technic bricks, pins, hanger. Pin the beams over the edge into the wall's holed brick. Bumpers go at the bottom"):ky(this,n,r)},v(B2).b12=function(n,r,t,a,e){return t=t===o?!1:t,a=a===o?!1:a,e===o?this.yp(n,r,t,a):e.yp.call(this,n,r,t,a)};var Hl;function S1(){return Hl==null&&new B2,Hl}function We(n,r,t,a){this.b19_1=n,this.c19_1=r,this.d19_1=t,this.e19_1=a}function by(n,r){var t,a=r.oi_1,e;n:{for(var i=0,l=a.length;i<l;){var u=a[i];if(i=i+1|0,P2().q19_1.r(u)){e=!0;break n}}e=!1}return e?t=n.p19_1:t=n.n19_1,t}function Lc(n,r){for(var t=Mr(),a=r.oi_1,e=0,i=a.length;e<i;){var l=a[e];e=e+1|0,t.f(l)}for(var u=r.pi_1.j();u.k();){var s=u.l(),f=s.jo_1.eh_1;t.f(f)}var _=r.zi_1;if(_!=null){t.f(_);for(var h=r.qi_1.j();h.k();){var c=h.l(),d=c.jo_1.eh_1;t.f(d)}}for(var w=r.cj_1.j();w.k();){var k=w.l(),p=k.wo_1;t.f(p)}for(var m=V(),j=t.j();j.k();){var b=j.l(),y,E=P2().o19_1;(z(E,o0)?E:d1()).r1(b)?y=!1:y=Z().zk_1.t1(b)!=null,y&&m.f(b)}var C=m;if(C.m())return B(by(n,r),n.o19_1);for(var I=(256-n.p19_1.length|0)/3|0,q=n.p19_1.length,x=C.o(),A=Math.min(I,x),M=Xa(n.p19_1,q+g(A,3)|0),P=n9(n.o19_1),T=0,O=nn(C,I).j();O.k();){var S=O.l(),F=T;T=F+1|0;var N=z0(F),G=K2(Z().zk_1,S),D=P2().p19_1.length+g(N,3)|0;M[D]=or(P2(),G,1),M[D+1|0]=or(P2(),G,.72),M[D+2|0]=or(P2(),G,1.16),P.r2(S,D)}for(var K=P.u1(),U=V(),W=K.j();W.k();){var $=W.l(),H=Z().zk_1.t1($);H==null||U.f(H)}for(var Q=U,J=zd(C,I).j();J.k();){var Y=J.l(),r1=K2(Z().zk_1,Y),n1;n:{var t1=Q.j();if(!t1.k()){n1=null;break n}var L=t1.l();if(!t1.k()){n1=L;break n}var a1=L,e1=Z().wn(r1,a1);do{var i1=t1.l(),h1=Z().wn(r1,i1);u2(e1,h1)>0&&(L=i1,e1=h1)}while(t1.k());n1=L}var v1=n1;if(v1!=null){var p1=K2(P,v1.eh_1);P.r2(Y,p1)}}return B(M,P)}function or(n,r,t){return Kl(t,r.oh_1)<<16|Kl(t,r.ph_1)<<8|Kl(t,r.qh_1)}function ut(n,r){this.f1d_1=n,this.g1d_1=r,this.h1d_1=new Int8Array(g(this.f1d_1,this.g1d_1))}v(ut).i1d=function(n){return Xi(this.h1d_1,w4(n))},v(ut).j1d=function(n,r,t,a,e){var i=Math.max(0,n),l=this.f1d_1,u=n+t|0,s=Math.min(l,u),f=Math.max(0,r),_=this.g1d_1,h=r+a|0,c=Math.min(_,h);if(i>=s)return X;var d=f;if(d<c)do{var w=d;d=d+1|0,Xi(this.h1d_1,w4(e),g(w,this.f1d_1)+i|0,g(w,this.f1d_1)+s|0)}while(d<c)},v(ut).p17=function(n,r,t,a){var e=X1(r-t),i=Math.max(0,e),l=this.g1d_1-1|0,u=X1(r+t)+1|0,s=Math.min(l,u),f=i;if(f<=s)n:do{var _=f;f=f+1|0;var h=_+.5-r,c=t*t-h*h;if(c<0)continue n;var d=Math.sqrt(c),w=n-d-.5,k=Math.ceil(w),p=X1(k),m=Math.max(0,p),j=this.f1d_1-1|0,b=n+d-.5,y=Math.floor(b),E=X1(y),C=Math.min(j,E);m<=C&&Xi(this.h1d_1,w4(a),g(_,this.f1d_1)+m|0,(g(_,this.f1d_1)+C|0)+1|0)}while(_!==s)},v(ut).k1d=function(n,r,t,a,e){for(var i=n.toString(),l=g(g(i.length,4),a)-a|0,u=r-(l/2|0)|0,s=t-(g(5,a)/2|0)|0,f=0,_=i.length;f<_;){var h=M1(i,f);f=f+1|0;var c=P2().r19_1[Er(h,48)],d=0;if(d<5)do{var w=d;d=d+1|0;var k=0;if(k<3)do{var p=k;k=k+1|0,M1(c,g(w,3)+p|0)===49&&this.j1d(u+g(p,a)|0,s+g(w,a)|0,a,a,e)}while(k<3)}while(d<5);u=u+g(4,a)|0}};function Fc(n,r){return .299*r.oh_1+.587*r.ph_1+.114*r.qh_1>140?2:1}function st(n){this.l1d_1=n}v(st).ha=function(n,r){return this.l1d_1(n,r)},v(st).compare=function(n,r){return this.ha(n,r)},v(st).h2=function(){return this.l1d_1},v(st).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(st).hashCode=function(){return q1(this.h2())};function Kl(n,r){return F1(X1(r*n),0,255)}function yy(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function vt(){$l=this,this.i19_1=0,this.j19_1=1,this.k19_1=2,this.l19_1=3,this.m19_1=4;var n=this,r=new Int32Array(4+g(Z().wk_1.o(),3)|0);r[0]=1316895,r[1]=16777215,r[2]=1119e3,r[3]=10133932;for(var t=0,a=Z().wk_1.j();a.k();){var e=a.l(),i=t;t=i+1|0;var l=z0(i);r[4+g(l,3)|0]=or(P2(),e,1),r[(4+g(l,3)|0)+1|0]=or(P2(),e,.72),r[(4+g(l,3)|0)+2|0]=or(P2(),e,1.16)}n.n19_1=r;for(var u=this,s=Nd(Z2(Z().wk_1,Z().xk_1)),f=j0(C1(s,10),16),_=mn(f),h=s.j();h.k();){var c=h.l(),d=c.qb(),w=c.rb(),k=B(w.eh_1,4+g(d,3)|0);_.r2(k.zb_1,k.ac_1)}u.o19_1=_;for(var p=this,m=Xa(this.n19_1,4+g(Z().wk_1.o()+Z().xk_1.o()|0,3)|0),j=0,b=Z().xk_1.j();b.k();){var y=b.l(),E=j;j=E+1|0;var C=z0(E),I=4+g(Z().wk_1.o()+C|0,3)|0;m[I]=or(P2(),y,1),m[I+1|0]=or(P2(),y,.72),m[I+2|0]=or(P2(),y,1.16)}p.p19_1=m;for(var q=this,x=Z().xk_1,A=xr(),M=x.j();M.k();){var P=M.l(),T=P.eh_1;A.f(T)}q.q19_1=A;var O=this;O.r19_1=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"]}v(vt).s19=function(n,r){var t=n.li_1.xj_1.equals(w2()),a=S1().e1d(n),e=(n.mi_1+a[0]|0)+a[2]|0,i=(n.ni_1+a[1]|0)+a[3]|0,l=r/e|0,u=(g(r,5)/6|0)/i|0,s=Math.min(l,u),f;if(t)f=s;else{var _=r/e|0,h=r/i|0;f=Math.min(_,h)}var c=f,d=Math.max(3,c),w=t?g(d,6)/5|0:d,k=d/2|0,p=Math.max(4,k),m=new ut(g(e,d)+g(p,2)|0,g(i,w)+g(p,2)|0),j=p+g(a[0],d)|0,b=p+g(a[1],w)|0;m.i1d(0);var y=d/24|0,E=Math.max(1,y),C=Lc(this,n),I=C.qb(),q=C.rb(),x=n.zi_1,A;x==null?A=null:A=q.t1(x);var M=A;if(M!=null){for(var P=n.qi_1.j();P.k();){var T=P.l(),O=j+g(T.ko_1,d)|0,S=b+g(T.lo_1,w)|0,F=g(T.mo_1,d),N=g(T.no_1,w),G=q.t1(T.jo_1.eh_1);m.j1d(O,S,F,N,G??M)}var D=n.yi_1;if(D!=null&&!t){var K=0,U=D.length-1|0;if(K<=U)do{var W=K;if(K=K+1|0,D[W]){var $=W%n.mi_1|0,H=W/n.mi_1|0,Q=n.qi_1,J;n:{for(var Y=Q.j();Y.k();){var r1=Y.l();if($>=r1.ko_1&&$<(r1.ko_1+r1.mo_1|0)&&H>=r1.lo_1&&H<(r1.lo_1+r1.no_1|0)){J=r1;break n}}J=null}var n1=J,t1=j+($+.5)*d,L=b+(H+.5)*w,a1=d*.3,e1;n1==null?e1=null:e1=q.t1(n1.jo_1.eh_1);var i1=e1;m.p17(t1,L,a1,(i1??M)+2|0)}}while(K<=U)}}var h1=S1().d1d(n).j();n:for(;h1.k();){var v1=h1.l(),p1=q.t1(v1.wo_1),j1;if(p1==null)continue n;j1=p1;for(var o1=j1,b1=S1().s11(v1).j();b1.k();){var f1=b1.l(),_1=f1.qb(),c1=f1.rb();m.j1d(j+g(_1,d)|0,b+g(c1,w)|0,d,w,o1)}v1.dp_1<0&&(m.j1d(j+g(v1.xo_1,d)|0,b+g(v1.yo_1,w)|0,g(v1.zo_1,d),E,o1+1|0),m.j1d(j+g(v1.xo_1,d)|0,b+g(v1.yo_1,w)|0,E,g(v1.ap_1,w),o1+1|0))}var G1=n.pi_1.j();n:for(;G1.k();){var w1=G1.l(),L1=q.t1(w1.jo_1.eh_1),N1;if(L1==null)continue n;N1=L1;var x1=N1,I1=j+g(w1.ko_1,d)|0,k1=b+g(w1.lo_1,w)|0,g1=g(w1.mo_1,d),Z1=g(w1.no_1,w);if(g0().m12(w1.io_1,n.li_1)){var R1=I1+g1/2,z1=k1+Z1/2,s0=Math.min(g1,Z1)/2-E;m.p17(R1,z1,s0,x1+1|0);var r0=d/14|0,$1=Math.max(1,r0);m.p17(R1,z1,s0-$1,x1),g0().m1d(w1.io_1,n.li_1)&&m.p17(R1,z1,s0*.58,x1+2|0)}else{m.j1d(I1+E|0,k1+E|0,g1-g(E,2)|0,Z1-g(E,2)|0,x1+1|0);var l0=d/14|0,J1=Math.max(1,l0);if(m.j1d((I1+E|0)+J1|0,(k1+E|0)+J1|0,g1-g(E+J1|0,2)|0,Z1-g(E+J1|0,2)|0,x1),g0().m1d(w1.io_1,n.li_1)&&!t){var a0=0,Q1=w1.no_1;if(a0<Q1)do{var e0=a0;a0=a0+1|0;var V1=0,w0=w1.mo_1;if(V1<w0)do{var c0=V1;V1=V1+1|0,m.p17(I1+(c0+.5)*d,k1+(e0+.5)*w,d*.3,x1+2|0)}while(V1<w0)}while(a0<Q1)}}}return new We(m.f1d_1,m.g1d_1,I,m.h1d_1)},v(vt).n1d=function(n,r,t){return r=r===o?2880:r,t===o?this.s19(n,r):t.s19.call(this,n,r)},v(vt).o1d=function(n,r){var t=n.mi_1,a=n.ni_1,e=Math.max(t,a)+3|0,i=r/e|0,l=8192/e|0,u=Math.max(3,l),s=Math.min(14,u),f=F1(i,s,40),_=f>=10,h=_?4:16,c=f/10|0,d=Math.max(1,c),w=f+(f/2|0)|0,k=g(n.mi_1,f)/g(f,4)|0,p=Math.max(1,k),m=((n.wi_1.o()+p|0)-1|0)/p|0,j=g(m,f+6|0)+f|0,b=Lc(this,n),y=b.qb(),E=b.rb(),C=new ut((w+g(n.mi_1,f)|0)+f|0,(w+g(n.ni_1,f)|0)+j|0);C.i1d(1);var I=0,q=n.ni_1;if(I<q)do{var x=I;I=I+1|0;var A=0,M=n.mi_1;if(A<M)n:do{var P=A;A=A+1|0;var T=n.yi_1;if((T==null?null:T[g(x,n.mi_1)+P|0])===!0)continue n;var O=n.oi_1[g(x,n.mi_1)+P|0],S=Z().zk_1.t1(O),F;if(S==null)continue n;F=S;var N=F,G=w+g(P,f)|0,D=w+g(x,f)|0;if(C.j1d(G,D,f,f,K2(E,O)),_){var K=n.wi_1.t1(O);C.k1d(K??0,G+(f/2|0)|0,D+(f/2|0)|0,d,Fc(this,N))}}while(A<M)}while(I<q);var U=0,W=n.mi_1;if(U<=W)do{var $=U;U=U+1|0,C.j1d((w+g($,f)|0)-(($%16|0)===0?1:0)|0,w,($%16|0)===0?3:1,g(n.ni_1,f),($%16|0)===0?2:3)}while($!==W);var H=0,Q=n.ni_1;if(H<=Q)do{var J=H;H=H+1|0,C.j1d(w,(w+g(J,f)|0)-((J%16|0)===0?1:0)|0,g(n.mi_1,f),(J%16|0)===0?3:1,(J%16|0)===0?2:3)}while(J!==Q);var Y=0,r1=n.mi_1;if(Y<r1)do{var n1=Y;Y=Y+1|0,(n1===0||((n1+1|0)%h|0)===0)&&C.k1d(n1+1|0,(w+g(n1,f)|0)+(f/2|0)|0,w/2|0,d,2)}while(Y<r1);var t1=0,L=n.ni_1;if(t1<L)do{var a1=t1;t1=t1+1|0,(a1===0||((a1+1|0)%h|0)===0)&&C.k1d(a1+1|0,w/2|0,(w+g(a1,f)|0)+(f/2|0)|0,d,2)}while(t1<L);for(var e1=(w+g(n.ni_1,f)|0)+(f/2|0)|0,i1=n.wi_1.w1(),h1=yy,v1=new st(h1),p1=0,j1=y0(i1,v1).j();j1.k();){var o1=j1.l(),b1=p1;p1=b1+1|0;var f1=z0(b1);n:{var _1=o1.p1(),c1=o1.q1(),G1=Z().zk_1.t1(_1),w1;if(G1==null)break n;w1=G1;var L1=w1,N1=w+g(g(f1%p|0,f),4)|0,x1=e1+g(f1/p|0,f+6|0)|0;C.j1d(N1,x1,g(f,2),f,K2(E,_1)),C.k1d(c1,N1+f|0,x1+(f/2|0)|0,d,Fc(P2(),L1))}}return new We(C.f1d_1,C.g1d_1,y,C.h1d_1)},v(vt).p1d=function(n,r,t){return r=r===o?2880:r,t===o?this.o1d(n,r):t.o1d.call(this,n,r)},v(vt).q1d=function(n){return $5.sw(n.b19_1,n.c19_1,n.d19_1,n.e19_1)};var $l;function P2(){return $l==null&&new vt,$l}function Jl(n,r,t,a){this.r1d_1=n,this.s1d_1=r,this.t1d_1=t,this.u1d_1=a;var e,i,l=this.s1d_1;if(1<=l&&l<=256){var u=this.t1d_1;i=1<=u?u<=256:!1}else i=!1;if(i?e=this.u1d_1.length===g(this.s1d_1,this.t1d_1):e=!1,!e){var s="Invalid design";throw y1(u1(s))}}function Ca(n){dv(n,this),_0(this,Ca)}function ft(n){for(;n.w1d_1<n.v1d_1.length&&x8(M1(n.v1d_1,n.w1d_1));)n.w1d_1=n.w1d_1+1|0}function Yl(n,r,t){if(!Fk(n.v1d_1,r,n.w1d_1))throw Q0("Check failed.");return n.w1d_1=n.w1d_1+r.length|0,t}function Ey(n){for(var r=n.w1d_1;n.w1d_1<n.v1d_1.length&&(Cv(M1(n.v1d_1,n.w1d_1))||o3("+-.eE",M1(n.v1d_1,n.w1d_1)));)n.w1d_1=n.w1d_1+1|0;return zt(p4(n.v1d_1,r,n.w1d_1))}function Oc(n){n.w1d_1=n.w1d_1+1|0;for(var r=L2();;){var t=n.w1d_1;n.w1d_1=t+1|0;var a=M1(n.v1d_1,t);if(a===34)return r.toString();if(a===92){var e=n.w1d_1;n.w1d_1=e+1|0;var i=M1(n.v1d_1,e);i===110?r.t6(10):i===116?r.t6(9):i===114?r.t6(13):i===98?r.t6(8):i===102?r.t6(12):i===117?(r.t6(zi(A8(p4(n.v1d_1,n.w1d_1,n.w1d_1+4|0),16))),n.w1d_1=n.w1d_1+4|0):r.t6(i)}else r.t6(a)}}function By(n){if(n.x1d_1=n.x1d_1+1|0,!(n.x1d_1<20))throw Q0("Check failed.");n.w1d_1=n.w1d_1+1|0;var r=V();if(ft(n),M1(n.v1d_1,n.w1d_1)===93)return n.w1d_1=n.w1d_1+1|0,n.x1d_1=n.x1d_1-1|0,r;n:for(;;){r.f(n.y1d()),ft(n);var t=n.w1d_1;n.w1d_1=t+1|0;var a=M1(n.v1d_1,t);if(a===44)continue n;if(a===93)return n.x1d_1=n.x1d_1-1|0,r;throw Q0(u1("array"))}}function Cy(n){if(n.x1d_1=n.x1d_1+1|0,!(n.x1d_1<20))throw Q0("Check failed.");n.w1d_1=n.w1d_1+1|0;var r=I0();if(ft(n),M1(n.v1d_1,n.w1d_1)===125)return n.w1d_1=n.w1d_1+1|0,n.x1d_1=n.x1d_1-1|0,r;n:for(;;){if(ft(n),M1(n.v1d_1,n.w1d_1)!==34)throw Q0("Check failed.");var t=Oc(n);ft(n);var a=n.w1d_1;if(n.w1d_1=a+1|0,M1(n.v1d_1,a)!==58)throw Q0("Check failed.");var e=n.y1d();r.r2(t,e),ft(n);var i=n.w1d_1;n.w1d_1=i+1|0;var l=M1(n.v1d_1,i);if(l===44)continue n;if(l===125)return n.x1d_1=n.x1d_1-1|0,r;throw Q0(u1("object"))}}function Nc(n,r){return r2(r,"; ",o,o,o,o,Ay)}function Zl(n,r,t){var a=en("[\\u0000-\\u001F]+").h9(r," "),e=u1(b4(T2(a)?a:d1()));return rn(e,t)}function Iy(n,r,t){var a=Z().zk_1.t1(r),e;if(a==null)return Bi(t);e=a;var i=e,l;n:{var u=t.j();if(!u.k()){l=null;break n}var s=u.l();if(!u.k()){l=s;break n}var f=s,_=Z().zk_1.t1(f),h;_==null?h=null:h=Z().vn(_.rh_1,_.sh_1,_.th_1,i);var c=h,d=c??34028235e31;do{var w=u.l(),k=Z().zk_1.t1(w),p;k==null?p=null:p=Z().vn(k.rh_1,k.sh_1,k.th_1,i);var m=p,j=m??34028235e31;u2(d,j)>0&&(s=w,d=j)}while(u.k());l=s}var b=l;return b??Bi(t)}function Ql(n,r){for(var t=new r4('"'),a=0,e=r.length;a<e;){var i=M1(r,a);a=a+1|0,i===34?t.s6('\\"'):i===92?t.s6("\\\\"):R2(i,32)<0?t.t6(32):t.t6(i)}return t.t6(34).toString()}function Dc(n,r,t,a){var e=r.w1().j();n:for(;e.k();){var i=e.l(),l=i.p1(),u=i.q1(),s=l!=null&&typeof l=="string"?l:null,f=s==null?null:iw(s),_,h=f;if((h==null?null:new _4(h))==null)continue n;_=f;var c=_;if(c===126)continue n;var d;if(u!=null&&typeof u=="string"){var w=De.h1a(u),k;w==null?k=null:k=qy(Z4(),w,t);var p=k,m;if(p==null){var j;r:{for(var b=t.j();b.k();){var y=b.l(),E,C=u1(b4(T2(u)?u:d1()));if(re(y.fh_1,C,!0))E=!0;else{var I=H0().xr(y),q=u1(b4(T2(u)?u:d1()));E=re(I,q,!0)}if(E){j=y;break r}}j=null}m=j}else m=p;d=m}else if(u!=null&&typeof u=="number"){var x;r:{for(var A=t.j();A.k();){var M=A.l();if(M.eh_1===X1(u)){x=M;break r}}x=null}d=x}else d=null;var P=d,T;if(P==null)continue n;T=P;var O=T,S=new _4(c),F=O.eh_1;a.r2(S,F)}}function qy(n,r,t){var a=r>>16&255,e=r>>8&255,i=r&255,l;n:{for(var u=t.j();u.k();){var s=u.l();if(s.oh_1===a&&s.ph_1===e&&s.qh_1===i){l=s;break n}}l=null}var f=l;if(f!=null)return f;var _=Z3(a,e,i),h;n:{var c=t.j();if(!c.k()){h=null;break n}var d=c.l();if(!c.k()){h=d;break n}var w=d,k=Z().vn(_[0],_[1],_[2],w);do{var p=c.l(),m=Z().vn(_[0],_[1],_[2],p);u2(k,m)>0&&(d=p,k=m)}while(c.k());h=d}var j=h;return j??Z().al_1}function xy(n,r,t,a,e,i){for(var l=j2(r.o(),512),u=nn(r,l),s=m1(C1(u,10)),f=u.j();f.k();){var _=f.l(),h=_.length;s.f(h)}var c=new Xe(s),d=Ha(c).w1(),w;n:{var k=d.j();if(!k.k()){w=null;break n}var p=k.l();if(!k.k()){w=p;break n}var m=p.q1();do{var j=k.l(),b=j.q1();u2(m,b)<0&&(p=j,m=b)}while(k.k());w=p}for(var y=w,E=F1(a2(y).p1(),1,512),C=E0(),I=nn(r,l).j();I.k();)for(var q=I.l(),x=0;x<B1(q);){var A=X2(q,x);x=x+1|0;var M=e.t1(new _4(A));if(M!=null){var P=C.t1(M),T=(P??0)+1|0;C.r2(M,T)}}var O=C.w1(),S;n:{var F=O.j();if(!F.k()){S=null;break n}var N=F.l();if(!F.k()){S=N;break n}var G=N.q1();do{var D=F.l(),K=D.q1();u2(G,K)<0&&(N=D,G=K)}while(F.k());S=N}for(var U=S,W=U==null?null:U.p1(),$=W??Gd(e.v1()),H=$??Y2(i).eh_1,Q=0,J=g(t,a),Y=new Int32Array(J);Q<J;){var r1=Q,n1=r1%t|0,t1=r1/t|0,L=r.n(j2(g(t1,l)/a|0,l-1|0)),a1=g(n1,E)/t|0,e1;if(a1<L.length){var i1=e.t1(new _4(M1(L,a1)));e1=i1??H}else e1=H;Y[r1]=e1,Q=Q+1|0}return Y}function Vl(n,r){this.v1d_1=n,this.w1d_1=r,this.x1d_1=0}v(Vl).y1d=function(){if(ft(this),this.w1d_1>=this.v1d_1.length)throw Q0(u1("end"));var n=M1(this.v1d_1,this.w1d_1);return n===123?Cy(this):n===91?By(this):n===34?Oc(this):n===116?Yl(this,"true",!0):n===102?Yl(this,"false",!1):n===110?Yl(this,"null",null):Ey(this)};function ot(n){this.z1d_1=n}v(ot).ha=function(n,r){return this.z1d_1(n,r)},v(ot).compare=function(n,r){return this.ha(n,r)},v(ot).h2=function(){return this.z1d_1},v(ot).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(ot).hashCode=function(){return q1(this.h2())};function Ay(n){return Z4().f1e(n)+" "+H0().xr(n)}function Ue(n){this.g1e_1=n}v(Ue).p2=function(){return this.g1e_1.j()},v(Ue).rq=function(n){return n},v(Ue).q2=function(n){return this.rq(n)};function My(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function Xe(n){this.h1e_1=n}v(Xe).p2=function(){return this.h1e_1.j()},v(Xe).rq=function(n){return n},v(Xe).q2=function(n){return this.rq(n)};function _r(){nu=this,this.a1e_1=400,this.b1e_1=300,this.c1e_1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",this.d1e_1=126,this.e1e_1='You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}v(_r).i1e=function(n){for(var r=g0().ln(g0().kn(n),n),t=g0().jn(n),a=V(),e=t.j();e.k();){var i=e.l();(r==null||r.r(i.eh_1))&&a.f(i)}var l;if(a.m()){var u=g0().nn(n);l=u??g0().jn(n)}else l=a;for(var s=l,f=V(),_=s.j();_.k();){var h=_.l();n.ak_1.r(h.eh_1)||f.f(h)}var c;return f.m()?c=s:c=f,c},v(_r).f1e=function(n){var r=n.oh_1<<16|n.ph_1<<8|n.qh_1;return"#"+Bn(k6(r,16),6,48).toUpperCase()},v(_r).j1e=function(n,r,t,a){return"Design: "+Zl(this,n,400)+`
Grid: `+r+" studs wide and "+t+` studs tall.
Brick colors you may use: `+Nc(this,a)+"."},v(_r).k1e=function(n,r,t,a,e){return"Here is the current mosaic ("+t+" studs wide, "+a+` studs tall):
`+n+`

`+("Change it: "+Zl(this,r,300)+`
`)+`Keep everything the change doesn't need to touch exactly as it is. Make the change clearly visible at stud scale. For a small or local change, answer with patches instead of rows: {"name":"...","palette":{...new keys only...},"patches":[{"x":0,"y":0,"rows":["..."]}]} where x and y are the top-left stud of a rectangle (0,0 is the top left), each patch row is written from x, and "~" leaves a stud unchanged. For a big change, return the whole design with "rows". You may reuse the palette keys above.
`+("Brick colors you may use: "+Nc(this,e)+".")},v(_r).l1e=function(n,r,t,a){if(a.length!==g(r,t)){var e="Invalid grid";throw y1(u1(e))}for(var i=Bu(a),l=new Ue(i),u=Ha(l).w1(),s=My,f=new ot(s),_=y0(u,f),h=m1(C1(_,10)),c=_.j();c.k();){var d=c.l(),w=d.p1();h.f(w)}for(var k=h,p=E0(),m=0,j=k.j();j.k();){var b=j.l(),y=m;m=y+1|0;var E=z0(y),C=new _4(E<89?M1("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^_{|}",E):K2(p,Iy(Z4(),b,p.u1())).a1_1);p.r2(b,C)}var I=L2();I.s6('{"name":').s6(Ql(this,rn(n,60))).s6(',"palette":{');for(var q=p.w1(),x=V(),A=q.j();A.k();){var M=A.l(),P=p.w1(),T;n:{for(var O=P.j();O.k();){var S=O.l();if(S.q1().equals(M.q1())){T=S;break n}}throw v2("Collection contains no element matching the predicate.")}T.p1()===M.p1()&&x.f(M)}for(var F=0,N=x.j();N.k();){var G=N.l(),D=F;F=D+1|0;var K=z0(D),U=G.p1(),W=G.q1().a1_1;K>0&&I.t6(44);var $=Z().zk_1.t1(U),H=$??Z().al_1;I.s6(Ql(Z4(),U2(W))).t6(58).s6(Ql(Z4(),Z4().f1e(H)))}I.s6('},"rows":[');var Q=0;if(Q<t)do{var J=Q;Q=Q+1|0,J>0&&I.t6(44),I.t6(34);var Y=0;if(Y<r)do{var r1=Y;Y=Y+1|0,I.t6(K2(p,a[g(J,r)+r1|0]).a1_1)}while(Y<r);I.t6(34)}while(Q<t);return I.s6("]}").toString()},v(_r).m1e=function(n,r,t,a,e,i){if(!(1<=r&&r<=256&&(1<=t&&t<=256))){var l="Invalid size";throw y1(u1(l))}if(!(e==null||e.length===g(r,t))){var u="Invalid grid";throw y1(u1(u))}var s;a.m()?s=Z().wk_1:s=a;var f=s,_=this.n1e(n),h;if(_==null)throw new Ca("The AI didn't return a design. Try again or reword it.");h=_;var c=h,d=I0(),w;i==null?w=null:w=this.n1e(i);var k=w,p=k==null?null:k.t1("palette"),m=p!=null&&z(p,o0)?p:null;m==null||Dc(Z4(),m,f,d);var j=c.t1("palette"),b=j!=null&&z(j,o0)?j:null;b==null||Dc(Z4(),b,f,d);var y=c.t1("name"),E=y!=null&&typeof y=="string"?y:null,C;E==null?C=null:C=Zl(Z4(),E,60);var I=C,q=I??"",x=c.t1("rows"),A=x!=null&&z(x,l2)?x:null,M;if(A==null)M=null;else{for(var P=V(),T=A.j();T.k();){var O=T.l(),S=O!=null&&typeof O=="string"?O:null;S==null||P.f(S)}M=P}var F=M,N;if(F==null)N=null;else{for(var G=V(),D=F.j();D.k();){var K=D.l();B1(K)>0&&G.f(K)}N=G}var U=N,W=c.t1("patches"),$=W!=null&&z(W,l2)?W:null;if(!(U==null||U.m())){if(d.m())throw new Ca("The AI's design had no colors.");return new Jl(q,r,t,xy(this,U,r,t,d,f))}if(e!=null&&$!=null){var H=e.slice(),Q=0,J=nn($,400).j();n:for(;J.k();){var Y=J.l(),r1=Y!=null&&z(Y,o0)?Y:null,n1;if(r1==null)continue n;n1=r1;var t1=n1,L=(z(t1,o0)?t1:d1()).t1("x"),a1=L!=null&&typeof L=="number"?L:null,e1=a1==null?null:X1(a1),i1;if(e1==null)continue n;i1=e1;var h1=i1,v1=(z(t1,o0)?t1:d1()).t1("y"),p1=v1!=null&&typeof v1=="number"?v1:null,j1=p1==null?null:X1(p1),o1;if(j1==null)continue n;o1=j1;var b1=o1,f1=(z(t1,o0)?t1:d1()).t1("rows"),_1=f1!=null&&z(f1,l2)?f1:null,c1;if(_1==null)c1=null;else{for(var G1=V(),w1=_1.j();w1.k();){var L1=w1.l(),N1=L1!=null&&typeof L1=="string"?L1:null;N1==null||G1.f(N1)}c1=G1}var x1=c1,I1;if(x1==null)continue n;I1=x1;for(var k1=I1,g1=0,Z1=nn(k1,t).j();Z1.k();){var R1=Z1.l(),z1=g1;g1=z1+1|0;var s0=z0(z1);r:{var r0=b1+s0|0;if(!(0<=r0&&r0<t))break r;for(var $1=0,l0=rn(R1,r),J1=0;J1<B1(l0);){var a0=X2(l0,J1);J1=J1+1|0;var Q1=$1;$1=Q1+1|0;var e0=h1+Q1|0,V1=d.t1(new _4(a0));0<=e0&&e0<r&&a0!==126&&V1!=null&&(H[g(r0,r)+e0|0]=V1,Q=Q+1|0)}}}}if(Q===0)throw new Ca("The AI didn't change anything. Try describing the change differently.");return new Jl(q,r,t,H)}throw new Ca("The AI's answer had no rows to build.")},v(_r).n1e=function(n){if(n.length>6e5)return null;var r=se(n,123);if(r<0)return null;var t;try{var a=new Vl(n,r).y1d(),e=a!=null&&z(a,o0)?a:null;t=e}catch(s){var i;if(s instanceof Error){var l=s;i=bf(l)}else throw s;t=i}var u=t;return pf(u)?null:u};var nu;function Z4(){return nu==null&&new _r,nu}function Ia(n,r,t){this.o1e_1=n,this.p1e_1=r,this.q1e_1=t}v(Ia).toString=function(){return"Grid(cols="+this.o1e_1+", rows="+this.p1e_1+", side="+this.q1e_1+")"},v(Ia).hashCode=function(){var n=this.o1e_1;return n=g(n,31)+this.p1e_1|0,n=g(n,31)+this.q1e_1|0,n},v(Ia).equals=function(n){return this===n?!0:!(!(n instanceof Ia)||this.o1e_1!==n.o1e_1||this.p1e_1!==n.p1e_1||this.q1e_1!==n.q1e_1)};function He(n,r,t,a,e,i){a=a===o?h0():a,e=e===o?1:e,i=i===o?16:i,this.dm_1=n,this.em_1=r,this.fm_1=t,this.gm_1=a,this.hm_1=e,this.im_1=i}v(He).pq=function(n,r){var t=q2(this.gm_1,g(r,this.hm_1)+n|0);return t??this.dm_1},v(He).jm=function(n,r){return this.pq((n%r|0)/this.im_1|0,(n/r|0)/this.im_1|0)};function n6(n){this.r1e_1=n}v(n6).ha=function(n,r){return this.r1e_1(n,r)},v(n6).compare=function(n,r){return this.ha(n,r)},v(n6).h2=function(){return this.r1e_1},v(n6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(n6).hashCode=function(){return q1(this.h2())};function Ke(n,r,t,a,e){var i;return 0<=a&&a<n&&(0<=e&&e<r)?i=(t==null?null:t[g(e,n)+a|0])!==!0:i=!1,i}function Py(n,r){var t=n.q1(),a=r.q1();return i0(t,a)}function Sy(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=-r.p1()|0,l=-t.p1()|0;e=i0(i,l)}return e}}function _t(){ru=this,this.xl_1=H1([11,1,86,85,2,69,6,36,7,5,3,88]),this.yl_1=H1([11,86,1,6,7,2]),this.zl_1=H1([86,1,2,3,5,6,7,9,36]),this.am_1=Rn(Z2(Z2(this.xl_1,this.yl_1),this.zl_1)),this.bm_1=256}v(_t).s1e=function(n){return n.equals(In())||n.co()!=null},v(_t).c12=function(n){switch(n.y1_1){case 0:return this.xl_1;case 2:return this.yl_1;case 4:return this.zl_1;default:return h0()}},v(_t).t1e=function(n,r,t){if(!this.s1e(n))return null;var a=n.co(),e=a??16,i=((r+e|0)-1|0)/e|0,l=Math.max(1,i),u=((t+e|0)-1|0)/e|0,s=Math.max(1,u);return new Ia(l,s,e)},v(_t).cm=function(n,r,t,a,e,i){if(!this.s1e(e))return null;var l=this.c12(e),u=a.jk_1.ol_1,s;if(u==null)s=null;else{var f;l.r(u)?f=u:f=null,s=f}var _=s,h=_??this.u1e(n,r,t,l,i),c=a2(this.t1e(e,r,t)),d=a.jk_1.ql_1,w=g(c.o1e_1,c.p1e_1),k=m1(w),p=0;if(p<w)do{var m=p;p=p+1|0;var j=d.o()===w&&l.r(d.n(m))?d.n(m):h;k.f(j)}while(p<w);var b=k,y=new He(h,null,0,b,c.o1e_1,c.q1e_1);if(!a.jk_1.pl_1)return y;for(var E={_v:0},C=0,I=n.length,q=Br(I);C<I;){var x=C,A;(i==null?null:i[x])!==!0?A=n[x]===y.jm(x,r):A=!1;var M=A;M&&(E._v=E._v+1|0),q[x]=M,C=C+1|0}var P=q;return new He(h,E._v>0?P:null,E._v,b,c.o1e_1,c.q1e_1)},v(_t).u1e=function(n,r,t,a,e){if(a.m())return Z().al_1.eh_1;var i=E0(),l=0,u=0;if(u<t)do{var s=u;u=u+1|0;var f=0;if(f<r)n:do{var _=f;if(f=f+1|0,!Ke(r,t,e,_,s))continue n;var h=!Ke(r,t,e,_-1|0,s)||!Ke(r,t,e,_+1|0,s)||!Ke(r,t,e,_,s-1|0)||!Ke(r,t,e,_,s+1|0);if(!h)continue n;l=l+1|0;var c=n[g(s,r)+_|0],d=i.t1(c),w=(d??0)+1|0;i.r2(c,w)}while(f<r)}while(u<t);if(l===0)return Y2(a);var k=i.w1(),p=Py,m=new n6(p),j=Sy(m),b=new n6(j),y=a2(yi(k,b)).p1();if(a.r(y))return y;var E;n:{var C=a.j();if(!C.k()){E=null;break n}var I=C.l();if(!C.k()){E=I;break n}var q=I,x=i.t1(q),A=x??0;do{var M=C.l(),P=i.t1(M),T=P??0;u2(A,T)<0&&(I=M,A=T)}while(C.k());E=I}var O=a2(E),S=i.t1(O);if(g(S??0,4)>=l)return O;var F=Z().zk_1.t1(y),N;if(F==null)return Y2(a);N=F;var G=N,D;n:{var K=a.j();if(!K.k()){D=null;break n}var U=K.l();if(!K.k()){D=U;break n}var W=U,$=Z().zk_1.t1(W),H;$==null?H=null:H=Z().wn(G,$);var Q=H,J=Q??34028235e31;do{var Y=K.l(),r1=Z().zk_1.t1(Y),n1;r1==null?n1=null:n1=Z().wn(G,r1);var t1=n1,L=t1??34028235e31;u2(J,L)>0&&(U=Y,J=L)}while(K.k());D=U}return a2(D)};var ru;function hr(){return ru==null&&new _t,ru}var zc;function r6(){if(zc)return X;zc=!0,Gc=new ht("POSTER_PNG",0,"Poster PNG","poster","png","image/png"),Wc=new ht("STUD_MAP_PNG",1,"Stud map PNG","stud_map","png","image/png"),Uc=new ht("INSTRUCTIONS_PDF",2,"Building instructions PDF","instructions","pdf","application/pdf"),Xc=new ht("STUDIO_IO",3,"BrickLink Studio (.io)","studio","io","application/octet-stream"),Hc=new ht("LDRAW_LDR",4,"LDraw model (.ldr)","ldraw","ldr","text/plain"),Kc=new ht("LDRAW_MPD",5,"LDraw multi-part (.mpd)","ldraw","mpd","text/plain")}var Gc,Wc,Uc,Xc,Hc,Kc;function Ry(){return r6(),[Fy(),Oy(),Zc(),Ny(),Dy(),zy()]}function Ty(){return r6(),tu==null&&(tu=j4(Ry())),tu}var tu;function ht(n,r,t,a,e,i){U1.call(this,n,r),this.x1e_1=t,this.y1e_1=a,this.z1e_1=e,this.a1f_1=i}function ct(){}v(ct).b1f=function(n,r){for(var t=L2(),a=0,e=n.length;a<e;){var i=M1(n,a);a=a+1|0;var l=D2(i),u=l<32||(127<=l?l<=159:!1)||l===8232||l===8233||(8234<=l?l<=8238:!1)||(8294<=l?l<=8297:!1)||l===65279||xp(i);t.t6(u?32:i)}var s=t.toString(),f=u1(b4(T2(s)?s:d1())),_=en("\\s+").h9(f," "),h=rn(_,60),c=u1(b4(T2(h)?h:d1())),d;return B1(c)===0?d=r:d=c,d},v(ct).g19=function(n,r,t){return r=r===o?"StudCraft Mosaic":r,t===o?this.b1f(n,r):t.b1f.call(this,n,r)},v(ct).c1f=function(n){var r=this.g19(n).toLowerCase(),t=en("[^a-z0-9]+").h9(r,"_"),a=U9(rn(U9(t,h4([95])),32),h4([95])),e;return B1(a)===0?e="studcraft_mosaic":e=a,e},v(ct).d1f=function(n,r,t){return this.c1f(n)+"_"+r.mi_1+"x"+r.ni_1+"_"+t.y1e_1+"."+t.z1e_1},v(ct).e1f=function(n){for(var r=this.g19(n),t=m1(B1(r)),a=0;a<B1(r);){var e=X2(r,a);a=a+1|0;var i,l=D2(e);32<=l&&l<=126?i=e:i=63;var u=new _4(i);t.f(u)}return"StudCraft mosaic: "+r2(t,"")};var j3;function uq(){return j3}function $c(n,r){return r.li_1.xj_1.equals(w2())}function si(n,r,t){return g(t-r.mi_1|0,10)}function vi(n,r,t){return g(r.ni_1-t|0,10)}function Y0(n,r,t){r.s6(t).s6(`\r
`)}function $e(n,r,t,a){Y0(n,r,"0 FILE "+t),Y0(n,r,"0 "+j3.e1f(a)),Y0(n,r,"0 Name: "+t),Y0(n,r,"0 Author: StudCraft")}function Jc(n,r,t){for(var a=t.qi_1.j();a.k();){var e=a.l();Y0(t0,r,t0.f1f(t,e))}for(var i=t.ri_1.j();i.k();){var l=i.l();Y0(t0,r,t0.g1f(t,l))}}function dt(n){this.h1f_1=n}v(dt).ha=function(n,r){return this.h1f_1(n,r)},v(dt).compare=function(n,r){return this.ha(n,r)},v(dt).h2=function(){return this.h1f_1},v(dt).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(dt).hashCode=function(){return q1(this.h2())};function Yc(n){var r=g(X1(n)/16|0,16);return r+F1(X1(n-r+.5),3,13)|0}function Ly(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function b3(){this.y16_1="1 0 0 0 1 0 0 0 1",this.z16_1="0 0 1 0 1 0 -1 0 0",this.a17_1=8,this.b17_1=26,this.c17_1=24}v(b3).d17=function(n){switch(n.y1_1){case 0:return"98138.dat";case 1:return"4073.dat";case 2:return"3024.dat";case 3:return"3070b.dat";case 4:return"3023.dat";case 5:return"3022.dat";case 6:return"3710.dat";case 7:return"3020.dat";case 8:return"3005.dat";case 9:return"3004.dat";case 10:return"3622.dat";case 11:return"3010.dat";case 12:return"91405.dat";case 13:return"65803.dat";case 14:return"3811.dat";case 35:return"4186.dat";case 15:return"2780.dat";case 34:return"3024.dat";default:return n.jj_1+".dat"}},v(b3).i1f=function(n,r){var t=H0().l18(r.jo_1.eh_1),a=si(this,n,g(2,r.ko_1)+r.mo_1|0),e=g0().j1f(r.io_1,n.li_1);if($c(this,n))return"1 "+t+" "+a+" "+g(-((n.ni_1-1|0)-r.lo_1|0)|0,24)+" 0 1 0 0 0 1 0 0 0 1 "+e;var i=vi(this,n,g(2,r.lo_1)+r.no_1|0),l=r.no_1>r.mo_1?"0 0 1 0 1 0 -1 0 0":"1 0 0 0 1 0 0 0 1";return"1 "+t+" "+a+" 0 "+i+" "+l+" "+e},v(b3).f1f=function(n,r){var t;switch(r.io_1.y1_1){case 14:t=16;break;case 35:t=24;break;default:t=8;break}var a=si(this,n,g(2,r.ko_1+t|0)),e=vi(this,n,g(2,r.lo_1+t|0));return"1 "+H0().l18(r.jo_1.eh_1)+" "+a+" 8 "+e+" 1 0 0 0 1 0 0 0 1 "+this.d17(r.io_1)},v(b3).g1f=function(n,r){var t=H0().l18(11),a;return r.mu_1?a="1 "+t+" "+si(this,n,g(2,Yc(r.ku_1)))+" 26 "+vi(this,n,g(2,X1(r.lu_1)))+" 0 0 1 0 1 0 -1 0 0 2780.dat":a="1 "+t+" "+si(this,n,g(2,X1(r.ku_1)))+" 26 "+vi(this,n,g(2,Yc(r.lu_1)))+" 1 0 0 0 1 0 0 0 1 2780.dat",a},v(b3).k1f=function(n,r,t){var a=L2();$e(t0,a,t,n),r.qi_1.m()||(Jc(t0,a,r),Y0(t0,a,"0 STEP"));var e;if($c(t0,r)){for(var i=r.cj_1,l=V(),u=i.j();u.k();){var s=u.l();s.cp_1===0&&l.f(s)}e=l}else e=h0();var f=e;if(!f.m()){for(var _=f.j();_.k();){var h=_.l();Y0(t0,a,S1().c1d(r,h))}Y0(t0,a,"0 STEP")}var c=Xs(r.pi_1.o()),d=r.ti_1.j();n:for(;d.k();){var w=d.l();if(w.dq_1)continue n;for(var k=w.eq_1,p=V(),m=k.j();m.k();){var j=m.l();j.oo_1>=1&&c.f(j.ho_1)&&p.f(j)}var b=p;if(b.m())continue n;for(var y=b.j();y.k();){var E=y.l();Y0(t0,a,t0.i1f(r,E))}Y0(t0,a,"0 STEP")}for(var C=r.pi_1,I=V(),q=C.j();q.k();){var x=q.l();c.f(x.ho_1)&&I.f(x)}var A=I;if(!A.m()){for(var M=A.j();M.k();){var P=M.l();Y0(t0,a,t0.i1f(r,P))}Y0(t0,a,"0 STEP")}for(var T=Wd(r.cj_1,Rn(f)),O=I0(),S=T.j();S.k();){var F=S.l(),N=F.cp_1,G=O.t1(N),D;if(G==null){var K=V();O.r2(N,K),D=K}else D=G;var U=D;U.f(F)}for(var W=O.w1(),$=Ly,H=new dt($),Q=y0(W,H).j();Q.k();){for(var J=Q.l().q1(),Y=J.j();Y.k();){var r1=Y.l();Y0(t0,a,S1().c1d(r,r1))}Y0(t0,a,"0 STEP")}return Y0(t0,a,"0 NOFILE"),a.toString()},v(b3).l1f=function(n,r,t,a){return t=t===o?j3.c1f(n)+".ldr":t,a===o?this.k1f(n,r,t):a.k1f.call(this,n,r,t)},v(b3).m1f=function(n,r){var t=L2(),a=j3.c1f(n)+".mpd";$e(t0,t,a,n),r.qi_1.m()||(Y0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 backing_frame.ldr"),Y0(t0,t,"0 STEP")),Y0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_surface.ldr"),Y0(t0,t,"0 STEP"),r.cj_1.m()||(Y0(t0,t,"1 16 0 0 0 1 0 0 0 1 0 0 0 1 mosaic_frame.ldr"),Y0(t0,t,"0 STEP")),Y0(t0,t,"0 NOFILE"),r.qi_1.m()||($e(t0,t,"backing_frame.ldr",n+" backing"),Jc(t0,t,r),Y0(t0,t,"0 NOFILE")),$e(t0,t,"mosaic_surface.ldr",n+" surface");for(var e=r.pi_1.j();e.k();){var i=e.l();Y0(t0,t,t0.i1f(r,i))}if(Y0(t0,t,"0 NOFILE"),!r.cj_1.m()){$e(t0,t,"mosaic_frame.ldr",n+" frame");for(var l=r.cj_1.j();l.k();){var u=l.l();Y0(t0,t,S1().c1d(r,u))}Y0(t0,t,"0 NOFILE")}return t.toString()},v(b3).n1f=function(n){return((n.pi_1.o()+n.qi_1.o()|0)+n.ri_1.o()|0)+n.cj_1.o()|0};var t0;function sq(){return t0}function au(){}v(au).f19=function(n,r){var t=new Int8Array([-17,-69,-65]),a=Wt(t0.k1f(n,r,j3.c1f(n)+".io")),e=hs([t,a]),i='{"version":"2.26.10_1","total_parts":'+t0.n1f(r)+',"parts_db_version":200}';return H5.rw(H1([B("model.ldr",e),B("thumbnail.png",P2().q1d(P2().s19(r,512))),B("errorPartList.err",Wt("[]")),B(".info",Wt(i))]))};var eu;function vq(){return eu}function fi(){}v(fi).d1f=function(n,r,t){return j3.d1f(n,r,t)},v(fi).o1f=function(n,r,t){var a;switch(t.y1_1){case 0:a=P2().q1d(P2().n1d(r));break;case 1:a=P2().q1d(P2().p1d(r));break;case 2:a=t4().f19(n,r);break;case 3:a=eu.f19(n,r);break;case 4:a=Wt(t0.l1f(n,r));break;case 5:a=Wt(t0.m1f(n,r));break;default:Fn();break}return a};var Je;function fq(){return Je}function Fy(){return r6(),Gc}function Oy(){return r6(),Wc}function Zc(){return r6(),Uc}function Ny(){return r6(),Xc}function Dy(){return r6(),Hc}function zy(){return r6(),Kc}function Ye(n,r,t,a,e,i,l,u){this.x19_1=n,this.y19_1=r,this.z19_1=t,this.a1a_1=a,this.b1a_1=e,this.c1a_1=i,this.d1a_1=l,this.e1a_1=u}function Qc(){iu=this,this.p1f_1=en("pr\\d|pat\\d")}var iu;function Vc(){return iu==null&&new Qc,iu}function Ze(n,r,t,a,e,i){Vc(),this.q1f_1=n,this.r1f_1=r,this.s1f_1=t,this.t1f_1=a,this.u1f_1=e,this.v1f_1=i}v(Ze).w1f=function(){return Vc().p1f_1.e9(this.q1f_1)||J0(this.t1f_1," Print",!0)||J0(this.t1f_1,"Pattern",!0)},v(Ze).x1f=function(){return L4().f1g(this.t1f_1)};function qa(n,r){var t=p9(p9(p9(r,9,32),10,32),13,32),a=u1(b4(T2(t)?t:d1()));return rn(a,200)}function Gy(n,r){var t=k6(r&16777215,16).toUpperCase();return Bn(t,6,48)}function lu(){uu=this,this.g1g_1="StudCraft Rebrickable catalog 1",this.h1g_1=2e4,this.i1g_1=2e3,this.j1g_1=en("[A-Za-z0-9.\\-]{1,40}")}v(lu).k1g=function(n){var r;if(n==null||B1(n)===0?r=!0:r=!v3(n,"StudCraft Rebrickable catalog 1"),r)return null;var t=V(),a=V(),e="",i="",l=Qd(X9(n),1).j();n:for(;l.k();){var u=l.l();if(B1(u)===0)continue n;var s=Un(u,h4([9]));switch(s.n(0)){case"S":if(s.o()!==3)return null;e=s.n(1),i=s.n(2);break;case"C":if(s.o()!==9||t.o()>=2e3)return null;var f=V0(s.n(1)),_;if(f==null)return null;_=f;var h=_,c=V0(s.n(2)),d;if(c==null)d=null;else{var w;1<=c&&c<=99999?w=c:w=null,d=w}var k=d,p;if(k==null)return null;p=k;var m=p,j,b=s.n(3);if(B1(b)===0)j=null;else{var y=V0(s.n(3)),E;if(y==null)return null;E=y,j=E}var C=j,I=s.n(4),q;I.length===6?q=I:q=null;var x=q,A=x==null?null:n7(x,16),M;if(A==null)return null;M=A;var P=M,T=s.n(5)==="1",O=V0(s.n(6)),S;if(O==null)return null;S=O;var F=new Ye(h,m,C,P,T,S,s.n(7),s.n(8));t.f(F);break;case"P":if(s.o()!==7||a.o()>=2e4||!this.j1g_1.d9(s.n(1))||!this.j1g_1.d9(s.n(2))||!this.j1g_1.d9(s.n(3)))return null;var N,G=s.n(6);if(B1(G)===0)N=new Int32Array(0);else{for(var D=Un(s.n(6),h4([44])),K=m1(C1(D,10)),U=D.j();U.k();){var W=U.l(),$=V0(W),H;if($==null)return null;H=$;var Q=H;K.f(Q)}N=Oa(K)}var J=N,Y=new Ze(s.n(1),s.n(2),s.n(3),s.n(5),s.n(4),J);a.f(Y);break;default:return null}}return a.m()?null:new cr(t,a,e,i)};var uu;function y3(){return uu==null&&new lu,uu}function Wy(n){return n.w1f()}function Uy(n){return-n.v1f_1.length|0}function Xy(n){return n.t1f_1}function Hy(n){return n.q1f_1}function Ky(n){return function(){for(var r=n.m1g_1,t=V(),a=r.j();a.k();){var e=a.l();e.x1f()&&t.f(e)}var i=t,l=Wy,u=Uy,s=Xy;return y0(i,En([l,u,s,Hy]))}}function $y(){return Wa(function(n){return n.t1g()},1,0,1)}function cr(n,r,t,a){y3(),this.l1g_1=n,this.m1g_1=r,this.n1g_1=t,this.o1g_1=a;for(var e=this,i=this.m1g_1,l=j0(C1(i,10),16),u=mn(l),s=i.j();s.k();){var f=s.l(),_=f.q1f_1;u.r2(_,f)}e.p1g_1=u;for(var h=this,c=E0(),d=this.m1g_1.j();d.k();){var w=d.l(),k=w.r1f_1;if(!(z(c,o0)?c:d1()).r1(k)){var p=w.r1f_1;c.r2(p,w)}}h.q1g_1=c;for(var m=this,j=this.l1g_1,b=j0(C1(j,10),16),y=mn(b),E=j.j();E.k();){var C=E.l(),I=C.y19_1;y.r2(I,C)}m.r1g_1=y;var q=this;q.s1g_1=C8(Ky(this))}v(cr).u1g=function(n){var r=this.p1g_1.t1(n);return r??this.q1g_1.t1(n)},v(cr).w19=function(n){return this.r1g_1.t1(n)},v(cr).t1g=function(){var n=this.s1g_1,r=Za;return o8("studChoices",1,r,$y(),null),n.q1()},v(cr).v1g=function(){return this.l1g_1.m()&&this.n1g_1==="BrickCraft"},v(cr).w1g=function(){var n;if(this.v1g()){var r=this.m1g_1,t;n:{var a;if(z(r,A1)?a=r.m():a=!1,a){t=0;break n}for(var e=0,i=r.j();i.k();){var l=i.l();l.x1f()&&(e=e+1|0,x4(e))}t=e}n=""+t+" 1x1 elements built in, with the colors each is made in (Rebrickable data, "+this.o1g_1+")"}else{var u=this.m1g_1,s;n:{var f;if(z(u,A1)?f=u.m():f=!1,f){s=0;break n}for(var _=0,h=u.j();h.k();){var c=h.l();c.x1f()&&(_=_+1|0,x4(_))}s=_}n=""+s+" 1x1 elements, "+this.l1g_1.o()+" colors, from "+this.n1g_1+" ("+this.o1g_1+")"}return n},v(cr).gy=function(){var n=L2();n.s6("StudCraft Rebrickable catalog 1").t6(10),n.s6("S	").s6(qa(y3(),this.n1g_1)).t6(9).s6(qa(y3(),this.o1g_1)).t6(10);for(var r=this.l1g_1.j();r.k();){var t=r.l(),a=n.s6("C	").q8(t.x19_1).t6(9).q8(t.y19_1).t6(9),e=t.z19_1;a.r6(e??"").t6(9).s6(Gy(y3(),t.a1a_1)).t6(9).q8(t.b1a_1?1:0).t6(9).q8(t.c1a_1).t6(9).s6(qa(y3(),t.d1a_1)).t6(9).s6(qa(y3(),t.e1a_1)).t6(10)}for(var i=this.m1g_1.j();i.k();){var l=i.l();n.s6("P	").s6(l.q1f_1).t6(9).s6(l.r1f_1).t6(9).s6(l.s1f_1).t6(9).s6(qa(y3(),l.u1f_1)).t6(9).s6(qa(y3(),l.t1f_1)).t6(9).s6(Cu(l.v1f_1,",")).t6(10)}return n.toString()};function nd(n,r){var t=G9(G9(r,47),92).toLowerCase();return of(t,".gz")}function Jy(n,r){var t=u1(b4(T2(r)?r:d1())),a=of(W9(t,"["),"]"),e=Fa(Sp(a,['", "','","'])),i=e??"",l=u1(b4(T2(i)?i:d1())),u=U9(l,h4([34]));return rn(u,80)}function rd(n,r,t,a){this.x1g_1=n,this.y1g_1=r,this.z1g_1=t,this.a1h_1=a}function td(n,r){this.b1h_1=n,this.c1h_1=r}function su(){vu=this,this.y1f_1=A9(["elements.csv","colors.csv","color_mappings.csv","parts.csv","part_categories.csv","part_mappings.csv"]),this.z1f_1=en("[A-Za-z0-9.\\-]{1,40}"),this.a1g_1=en("(\\d+) x (\\d+)"),this.b1g_1=H1(["Duplo","Sticker","Non-LEGO"]),this.c1g_1=A9(["98138","6141","3024","3070b","3023","3022","3710","3020","3005","3004","3622","3010"]),this.d1g_1=ee([B("6141","4073"),B("3070b","3070")]),this.e1g_1=ee([B("98138","Tile Round 1 x 1"),B("6141","Plate Round 1 x 1"),B("3024","Plate 1 x 1"),B("3070b","Tile 1 x 1 with Groove"),B("3023","Plate 1 x 2"),B("3022","Plate 2 x 2"),B("3710","Plate 1 x 4"),B("3020","Plate 2 x 4"),B("3005","Brick 1 x 1"),B("3004","Brick 1 x 2"),B("3622","Brick 1 x 3"),B("3010","Brick 1 x 4")])}v(su).f1g=function(n){var r=this.a1g_1.g9(n);return(r==null?null:r.q1())==="1 x 1"};var vu;function L4(){return vu==null&&new su,vu}function wt(n){this.d1h_1=n}v(wt).ha=function(n,r){return this.d1h_1(n,r)},v(wt).compare=function(n,r){return this.ha(n,r)},v(wt).h2=function(){return this.d1h_1},v(wt).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(wt).hashCode=function(){return q1(this.h2())};function F2(n,r){return n.n1(r)}function xa(n,r){for(;n.k();){var t=n.l();a7(t)||r(oi.e1h(t))}}function Yy(n,r,t){return function(a){var e=q2(a,n),i;e==null?i=null:i=u1(b4(T2(e)?e:d1()));var l=i,u=l??"",s=q2(a,r),f;s==null?f=null:f=u1(b4(T2(s)?s:d1()));var _=f,h=_==null?null:V0(_),c;if(h==null)return X;c=h;var d=c,w;if(L4().z1f_1.d9(u)){var k=t.o1h_1,p=k.t1(u),m;if(p==null){var j=xr();k.r2(u,j),m=j}else m=p;m.f(d),w=X}return X}}function Zy(n,r,t,a,e,i){return function(l){var u=q2(l,n),s=u==null?null:V0(u),f;if(s==null)return X;f=s;var _=f,h=q2(l,r),c;h==null?c=null:c=u1(b4(T2(h)?h:d1()));var d=c,w;if(d==null)w=null;else{var k;d.length===6?k=d:k=null,w=k}var p=w,m=p==null?null:n7(p,16),j;if(m==null)return X;j=m;var b=j,y=t.f1h_1,E=q2(l,a),C=(E==null?null:re(E,"true",!0))===!0,I=q2(l,e),q=I==null?null:V0(I),x=q??0,A=q2(l,i),M=A??"",P=new rd(b,C,x,rn(M,80));return y.r2(_,P),X}}function Qy(n,r,t,a,e,i){return function(l){var u;if(n>=0&&!re(q2(l,n),"true",!0))return X;var s=q2(l,r),f=s==null?null:V0(s),_;if(f==null)return X;_=f;var h=_,c=q2(l,t),d=c==null?null:V0(c),w;if(d==null)return X;w=d;var k=w,p=q2(l,a),m;if(p==="BL"){var j,b=e.g1h_1;if(!(z(b,o0)?b:d1()).r1(h)){e.g1h_1.r2(h,k);var y=e.h1h_1,E=L4(),C=q2(l,i),I=C??"",q=Jy(E,I);y.r2(h,q),j=X}m=j}else if(p==="LD"){var x,A=e.i1h_1;(z(A,o0)?A:d1()).r1(h)||(e.i1h_1.r2(h,k),x=X),m=x}return X}}function Vy(n,r,t,a){return function(e){var i=q2(e,n),l=i??"",u=q2(e,r),s=u??"",f;if(L4().z1f_1.d9(l)&&(L4().f1g(s)||L4().c1g_1.r(l))){var _=t.j1h_1,h=new td(rn(s,160),"");_.r2(l,h);var c=q2(e,a);c==null||t.k1h_1.r2(l,c),f=X}return X}}function nE(n,r,t){return function(a){var e=n.l1h_1,i=q2(a,r),l=i??"",u=q2(a,t),s=u??"";return e.r2(l,s),X}}function rE(n,r,t,a,e){return function(i){var l;if(n>=0&&!re(q2(i,n),"true",!0))return X;var u=q2(i,r),s=u??"",f=q2(i,t),_=f??"",h;if(!L4().z1f_1.d9(_))return X;var c=q2(i,a),d;if(c==="BL"){var w,k=e.m1h_1;(z(k,o0)?k:d1()).r1(s)||(e.m1h_1.r2(s,_),w=X),d=w}else if(c==="LD"){var p,m=e.n1h_1;(z(m,o0)?m:d1()).r1(s)||(e.n1h_1.r2(s,_),p=X),d=p}return X}}function tE(n,r){var t=n.x19_1,a=r.x19_1;return i0(t,a)}function gt(){L4(),this.f1h_1=E0(),this.g1h_1=E0(),this.h1h_1=E0(),this.i1h_1=E0(),this.j1h_1=E0(),this.k1h_1=E0(),this.l1h_1=E0(),this.m1h_1=E0(),this.n1h_1=E0(),this.o1h_1=E0(),this.p1h_1=Mr()}v(gt).q1h=function(n){return L4().y1f_1.r(nd(L4(),n))},v(gt).r1h=function(n,r){var t=nd(L4(),n),a=X9(r).j();if(!a.k())return!1;var e=oi.e1h(W9(a.l(),"\uFEFF"));switch(t){case"elements.csv":var i=F2(e,"part_num"),l=F2(e,"color_id");if(i<0||l<0)return!1;xa(a,Yy(i,l,this));break;case"colors.csv":var u=F2(e,"id"),s=F2(e,"name"),f=F2(e,"rgb"),_=F2(e,"is_trans"),h=F2(e,"y2");if(u<0||s<0||f<0)return!1;xa(a,Zy(u,f,this,_,h,s));break;case"color_mappings.csv":var c=F2(e,"id"),d=F2(e,"ext_system"),w=F2(e,"ext_id"),k=F2(e,"ext_descr"),p=F2(e,"is_export_id");if(c<0||d<0||w<0)return!1;xa(a,Qy(p,c,w,d,this,k));break;case"parts.csv":var m=F2(e,"part_num"),j=F2(e,"name"),b=F2(e,"part_cat_id");if(m<0||j<0)return!1;xa(a,Vy(m,j,this,b));break;case"part_categories.csv":var y=F2(e,"id"),E=F2(e,"name");if(y<0||E<0)return!1;xa(a,nE(this,y,E));break;case"part_mappings.csv":var C=F2(e,"part_num"),I=F2(e,"ext_system"),q=F2(e,"ext_id"),x=F2(e,"is_export_id");if(C<0||I<0||q<0)return!1;xa(a,rE(x,C,q,I,this));break;default:return!1}return this.p1h_1.f(t),!0},v(gt).s1h=function(n,r){if(this.o1h_1.m()){var t="No elements.csv found. Choose Rebrickable's elements.csv, or the download archive that holds it.";throw y1(u1(t))}for(var a=I0(),e=J2().t1h().j();e.k();){var i=e.l(),l=i.x19_1;a.r2(l,i)}var u=this.g1h_1.w1().j();n:for(;u.k();){var s=u.l(),f=s.p1(),_=s.q1(),h=this.f1h_1.t1(f),c=a.t1(f),d=h==null?null:h.x1g_1,w;d==null?w=c==null?null:c.a1a_1:w=d;var k=w,p;if(k==null)continue n;p=k;var m=p,j=this.i1h_1.t1(f),b;j==null?b=c==null?null:c.z19_1:b=j;var y=b,E=h==null?null:h.y1g_1,C;E==null?C=c==null?null:c.b1a_1:C=E;var I=C,q=I??!1,x=h==null?null:h.z1g_1,A;x==null?A=c==null?null:c.c1a_1:A=x;var M=A,P=M??0,T=h==null?null:h.a1h_1,O;T==null?O=c==null?null:c.d1a_1:O=T;var S=O,F=S??"Color "+f,N=this.h1h_1.t1(f),G;if(N==null)G=null;else{var D;B1(N)>0?D=N:D=null,G=D}var K=G,U;K==null?U=c==null?null:c.e1a_1:U=K;var W=U,$;W==null?$=h==null?null:h.a1h_1:$=W;var H=$,Q=new Ye(f,_,y,m,q,P,F,H??"");a.r2(f,Q)}var J=this.f1h_1.w1().j();n:for(;J.k();){var Y=J.l(),r1=Y.p1(),n1=Y.q1(),t1=a.t1(r1),L;if(t1==null)continue n;L=t1;var a1=L,e1=this.i1h_1.t1(r1),i1=new Ye(r1,a1.y19_1,e1??a1.z19_1,n1.x1g_1,n1.y1g_1,n1.z1g_1,n1.a1h_1,a1.e1a_1);a.r2(r1,i1)}for(var h1=I0(),v1=a.v1().j();v1.k();){var p1=v1.l(),j1;if(p1.x19_1>=0&&p1.y19_1>0){var o1=p1.y19_1;j1=!(z(h1,o0)?h1:d1()).r1(o1)}else j1=!1;if(j1){var b1=p1.y19_1;h1.r2(b1,p1)}}for(var f1=h1.v1(),_1=j0(C1(f1,10),16),c1=mn(_1),G1=f1.j();G1.k();){var w1=G1.l(),L1=B(w1.x19_1,w1.y19_1);c1.r2(L1.zb_1,L1.ac_1)}var N1=c1,x1=this.j1h_1.m()?t3(L4().c1g_1):t3(this.j1h_1.u1()),I1=V(),k1=r3(x1).j();n:for(;k1.k();){var g1=k1.l(),Z1=this.j1h_1.t1(g1),R1=this.l1h_1,z1=this.k1h_1.t1(g1),s0=(z(R1,o0)?R1:d1()).t1(z1),r0=s0??"",$1=L4().b1g_1,l0;r:{var J1;if(z($1,A1)?J1=$1.m():J1=!1,J1){l0=!1;break r}for(var a0=$1.j();a0.k();){var Q1=a0.l();if(J0(r0,Q1,!0)){l0=!0;break r}}l0=!1}if(l0)continue n;var e0=this.o1h_1.t1(g1),V1;if(e0==null)V1=null;else{for(var w0=V(),c0=e0.j();c0.k();){var k0=c0.l(),B0=N1.t1(k0);B0==null||w0.f(B0)}V1=w0}var u0=V1,S0=u0==null?null:u6(u0),p0=S0==null?null:r3(S0),v0=p0==null?null:Oa(p0),f0;if(v0==null)continue n;f0=v0;var b0=f0;if(b0.length===0)continue n;var m0=Z1==null?null:Z1.b1h_1,k2=m0??L4().e1g_1.t1(g1),Z0=k2??"Rebrickable part "+g1,d0=this.m1h_1.t1(g1),R0=d0??L4().d1g_1.t1(g1),A0=R0??g1,G0=this.n1h_1.t1(g1),U0=new Ze(g1,A0,G0??g1,Z0,r0,b0);if(I1.f(U0),I1.o()>=2e4)break n}if(I1.m()){var N0="The file has no elements StudCraft can use (no 1x1 parts with known colors).";throw y1(u1(N0))}var P0=h1.v1(),C2=tE,I2=new wt(C2),S2=y0(P0,I2);return new cr(S2,I1,rn(G9(n,47),120),r)};function fu(){}v(fu).e1h=function(n){if(!o3(n,34))return Un(n,h4([44]));for(var r=V(),t=L2(),a=!1,e=0;e<n.length;){var i=M1(n,e);if(a&&i===34&&(e+1|0)<n.length&&M1(n,e+1|0)===34)t.t6(34),e=e+1|0;else if(i===34)a=!a;else if(i===44&&!a){var l=t.toString();r.f(l),t.r8()}else t.t6(i);e=e+1|0}var u=t.toString();return r.f(u),r};var oi;function oq(){return oi}function dr(n,r,t,a){this.qr_1=n,this.rr_1=r,this.sr_1=t,this.tr_1=a}v(dr).u1h=function(){return J0(this.tr_1,"Round",!0)},v(dr).v1h=function(){return!v3(this.tr_1,"Tile",!0)&&!J0(this.tr_1,"Tile ",!0)},v(dr).toString=function(){return"StudPart(rb="+this.qr_1+", bl="+this.rr_1+", ld="+this.sr_1+", name="+this.tr_1+")"},v(dr).hashCode=function(){var n=b2(this.qr_1);return n=g(n,31)+b2(this.rr_1)|0,n=g(n,31)+b2(this.sr_1)|0,n=g(n,31)+b2(this.tr_1)|0,n},v(dr).equals=function(n){return this===n?!0:!(!(n instanceof dr)||this.qr_1!==n.qr_1||this.rr_1!==n.rr_1||this.sr_1!==n.sr_1||this.tr_1!==n.tr_1)};function ad(n){var r=n.nr_1,t=Za;return o8("bundledByBl",1,t,uE(),null),r.q1()}function aE(){var n=X9(`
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
`);return Vd(nw(n,eE))}function eE(n){var r=Un(n,h4([124]));if(r.o()!==8)return null;var t=V0(r.n(0)),a;if(t==null)return null;a=t;var e=a,i=V0(r.n(1)),l;if(i==null)return null;l=i;var u=l;if(e<0||u<=0)return null;var s=V0(r.n(2)),f=A8(r.n(3),16),_=r.n(4)==="1",h=V0(r.n(5)),c=h??0,d=r.n(6),w=r.n(7),k;B1(w)===0?k=r.n(6):k=w;var p=k;return new Ye(e,u,s,f,_,c,d,p)}function iE(){return Wa(function(n){return n.t1h()},1,0,2)}function lE(){for(var n=J2().t1h(),r=j0(C1(n,10),16),t=mn(r),a=n.j();a.k();){var e=a.l(),i=e.y19_1;t.r2(i,e)}return t}function uE(){return Wa(function(n){return ad(n)},1,0,3)}function E3(){ou=this,this.kr_1=null,this.lr_1=null;var n=this;n.mr_1=C8(aE);var r=this;r.nr_1=C8(lE)}v(E3).w1h=function(n){var r=this.kr_1,t;if(r==null)t=null;else{var a;r!==J2().lr_1?a=r:a=null,t=a}var e=t;this.lr_1=y3().k1g(n),this.x1h(e)},v(E3).t1h=function(){var n=this.mr_1,r=Za;return o8("bundledColors",1,r,iE(),null),n.q1()},v(E3).x1h=function(n){var r=this;r.kr_1=n??this.lr_1,Z().ut()},v(E3).w19=function(n){var r=this.kr_1,t=r==null?null:r.w19(n);return t??ad(this).t1(n)},v(E3).y1h=function(){var n=this.kr_1,r;if(n==null)return this.t1h();r=n;for(var t=r,a=t.l1g_1,e=xr(),i=a.j();i.k();){var l=i.l(),u=l.y19_1;e.f(u)}for(var s=e,f=this.t1h(),_=V(),h=f.j();h.k();){var c=h.l();s.r(c.y19_1)||_.f(c)}return Z2(t.l1g_1,_)},v(E3).tt=function(n){for(var r=this.y1h(),t=V(),a=r.j();a.k();){var e=a.l();n.r(e.y19_1)||t.f(e)}for(var i=m1(C1(t,10)),l=t.j();l.k();){var u=l.l(),s=u.c1a_1>=2025,f=new T1(u.y19_1,u.d1a_1,Ew(new l1(-16777216,0),C0(u.a1a_1)),s?X0():d2(),s?1.8:4,!1,!1,!1,!1,!1);i.f(f)}return i},v(E3).or=function(n){switch(n.y1_1){case 0:return"98138";case 1:return"6141";case 2:return"3024";case 3:return"3070b";case 4:return"3023";case 5:return"3022";case 6:return"3710";case 7:return"3020";case 8:return"3005";case 9:return"3004";case 10:return"3622";case 11:return"3010";default:return v3(n.x1_1,"FRAME_")?n.jj_1:null}},v(E3).wt=function(n){var r=this.kr_1,t;if(r==null)return null;t=r;var a=t,e=this.or(n),i;if(e==null)return null;i=e;var l=i,u=a.u1g(l),s=u==null?null:u.v1f_1;return s==null?null:Iu(s)};var ou;function J2(){return ou==null&&new E3,ou}function sE(n){return n.hh_1.y1_1}function vE(n){return n.fh_1}function Q4(){_u=this,this.in_1=A9([nr(),R5()])}v(Q4).pr=function(n){var r=n.jk_1.rl_1,t;if(r==null)return null;t=r;var a=t;if(!this.in_1.r(n.xj_1))return null;var e=J2().kr_1,i=e==null?null:e.u1g(a);return i!=null?new dr(i.q1f_1,i.r1f_1,i.s1f_1,i.t1f_1):new dr(a,a,a,"Rebrickable part "+a)},v(Q4).kn=function(n){return this.pr(n)!=null?S4():n.xj_1.is_1},v(Q4).ln=function(n,r){var t;if(n.equals(S4())){var a=this.pr(r),e;if(a==null)e=null;else{var i=J2().kr_1,l=i==null?null:i.u1g(a.qr_1),u=l==null?null:l.v1f_1;e=u==null?null:Iu(u)}t=e}else t=J2().wt(n);return t},v(Q4).go=function(n,r,t){var a;if(n.equals(S4())){var e=this.ln(n,t),i=e==null?null:e.r(r);a=i??!0}else a=Z().mn(n,r);return a},v(Q4).nn=function(n){var r=this.ln(this.kn(n),n),t;if(r==null)return null;t=r;for(var a=t,e=V(),i=a.j();i.k();){var l=i.l(),u=Z().zk_1.t1(l);u==null||e.f(u)}var s=e,f=sE;return y0(s,En([f,vE]))},v(Q4).jn=function(n){if(n.zj_1.equals(E_())){var r=this.nn(n),t;if(r==null)t=null;else{var a;r.o()>=2?a=r:a=null,t=a}var e=t;return e??Z().xt(aa())}return Z().xt(n.zj_1)},v(Q4).lp=function(n,r){var t;if(n.equals(S4())){var a=this.pr(r),e=a==null?null:a.rr_1;t=e??"3024"}else t=n.jj_1;return t},v(Q4).j1f=function(n,r){var t;if(n.equals(S4())){var a=this.pr(r),e=a==null?null:a.sr_1;t=(e??"3024")+".dat"}else t=t0.d17(n);return t},v(Q4).kp=function(n,r){var t;if(n.equals(S4())){var a=this.pr(r),e=a==null?null:a.tr_1;t=e??n.kj_1}else t=n.kj_1;return t},v(Q4).ss=function(n,r){var t;if(n.equals(S4())){var a=this.pr(r),e=a==null?null:a.tr_1,i=e==null?null:rn(e,28);t=i??n.lj_1}else t=n.lj_1;return t},v(Q4).m12=function(n,r){var t;if(n.equals(S4())){var a=this.pr(r);t=(a==null?null:a.u1h())===!0}else t=n.qj_1;return t},v(Q4).m1d=function(n,r){var t;if(n.equals(S4())){var a=this.pr(r);t=(a==null?null:a.v1h())!==!1}else t=n.pj_1;return t};var _u;function g0(){return _u==null&&new Q4,_u}function _i(n,r){this.w18_1=n,this.x18_1=r}v(_i).y18=function(){return Eu(this.x18_1)};function ed(n,r,t){this.t18_1=n,this.u18_1=r,this.v18_1=t}function fE(n){return n.w18_1.yg_1}function oE(n){return function(r){return g0().lp(r.w18_1.pg_1,n.li_1)}}function hu(){}v(hu).mv=function(n){if(n.li_1.xj_1.equals(w2()))return null;var r=(n.mi_1+15|0)/16|0,t=g(r,(n.ni_1+15|0)/16|0),a=I0(),e=n.ti_1.j();n:for(;e.k();){var i=e.l();if(i.dq_1)continue n;var l=g(i.iq_1.uu_1/16|0,r)+(i.iq_1.tu_1/16|0)|0,u=i.gq_1.j();r:for(;u.k();){var s=u.l();if(s.pg_1.rj_1)continue r;var f=s.pg_1.x1_1+" "+s.qg_1.eh_1,_=a.t1(f),h;if(_==null){var c=new _i(s,new Int32Array(t));a.r2(f,c),h=c}else h=_;var d=h.x18_1;d[l]=d[l]+s.rg_1|0}}var w=q4(0,t),k=V(),p=w.v_1,m=w.w_1;if(p<=m)do{var j=p;p=p+1|0;var b=j,y=a.v1(),E;n:{var C;if(z(y,A1)?C=y.m():C=!1,C){E=!1;break n}for(var I=y.j();I.k();){var q=I.l();if(q.x18_1[b]>0){E=!0;break n}}E=!1}E&&k.f(j)}while(j!==m);var x=k;if(x.o()<2)return null;for(var A=a.v1(),M=m1(C1(A,10)),P=A.j();P.k();){for(var T=P.l(),O=0,S=x.o(),F=new Int32Array(S);O<S;){var N=O;F[N]=T.x18_1[x.n(N)],O=O+1|0}var G=new _i(T.w18_1,F);M.f(G)}for(var D=M,K=fE,U=y0(D,En([K,oE(n)])),W=m1(C1(x,10)),$=x.j();$.k();){var H=$.l(),Q=U2(xi(65,H/r|0))+((H%r|0)+1|0);W.f(Q)}for(var J=W,Y=m1(C1(U,10)),r1=U.j();r1.k();){var n1=r1.l(),t1=n1.w18_1.pg_1;Y.f(t1)}return new ed(J,U,Rn(Y).o()>1)};var cu;function _q(){return cu}function t6(n){for(;n.a1i_1<n.z1h_1.length&&R2(M1(n.z1h_1,n.a1i_1),32)<=0;)n.a1i_1=n.a1i_1+1|0}function du(n){t6(n);var r=M1(n.z1h_1,n.a1i_1),t;return r===123?t=_E(n):r===91?t=hE(n):r===34?t=id(n):r===116?(n.a1i_1=n.a1i_1+4|0,t=!0):r===102?(n.a1i_1=n.a1i_1+5|0,t=!1):r===110?(n.a1i_1=n.a1i_1+4|0,t=null):t=cE(n),t}function _E(n){var r=I0();if(n.a1i_1=n.a1i_1+1|0,t6(n),M1(n.z1h_1,n.a1i_1)===125)return n.a1i_1=n.a1i_1+1|0,r;for(;;){t6(n);var t=id(n);t6(n);var a=n.a1i_1;if(n.a1i_1=a+1|0,M1(n.z1h_1,a)!==58){var e="Bad object";throw y1(u1(e))}var i=du(n);r.r2(t,i),t6(n);var l=n.a1i_1;n.a1i_1=l+1|0;var u=M1(n.z1h_1,l);if(u!==44){if(u===125)return r;var s="Bad object";throw Q0(u1(s))}}}function hE(n){var r=V();if(n.a1i_1=n.a1i_1+1|0,t6(n),M1(n.z1h_1,n.a1i_1)===93)return n.a1i_1=n.a1i_1+1|0,r;for(;;){r.f(du(n)),t6(n);var t=n.a1i_1;n.a1i_1=t+1|0;var a=M1(n.z1h_1,t);if(a!==44){if(a===93)return r;var e="Bad array";throw Q0(u1(e))}}}function id(n){var r=n.a1i_1;if(n.a1i_1=r+1|0,M1(n.z1h_1,r)!==34){var t="Bad string";throw y1(u1(t))}for(var a=L2();;){var e=n.a1i_1;n.a1i_1=e+1|0;var i=M1(n.z1h_1,e);if(i===34)return a.toString();if(i===92){var l=n.a1i_1;n.a1i_1=l+1|0;var u=M1(n.z1h_1,l);u===110?a.t6(10):u===116?a.t6(9):u===114?a.t6(13):u===98?a.t6(8):u===102?a.t6(12):u===117?(a.t6(zi(A8(p4(n.z1h_1,n.a1i_1,n.a1i_1+4|0),16))),n.a1i_1=n.a1i_1+4|0):a.t6(u)}else a.t6(i)}}function cE(n){for(var r=n.a1i_1;n.a1i_1<n.z1h_1.length&&(Cv(M1(n.z1h_1,n.a1i_1))||o3("+-.eE",M1(n.z1h_1,n.a1i_1)));)n.a1i_1=n.a1i_1+1|0;return zt(p4(n.z1h_1,r,n.a1i_1))}function wu(n){this.z1h_1=n,this.a1i_1=0}v(wu).b1i=function(){var n=du(this);if(t6(this),this.a1i_1!==this.z1h_1.length){var r="Trailing data";throw y1(u1(r))}return n};function ld(n,r,t,a,e){this.k14_1=n,this.l14_1=r,this.m14_1=t,this.n14_1=a,this.o14_1=e}function ud(n,r,t,a,e){this.p14_1=n,this.q14_1=r,this.r14_1=t,this.s14_1=a,this.t14_1=e}function sd(n,r,t,a,e,i,l,u,s,f){this.a14_1=n,this.b14_1=r,this.c14_1=t,this.d14_1=a,this.e14_1=e,this.f14_1=i,this.g14_1=l,this.h14_1=u,this.i14_1=s,this.j14_1=f}function B3(n,r){var t=n.t1(r);return t!=null&&typeof t=="string"?t:d1()}function Aa(n,r){var t=n.t1(r);return X1(t!=null&&typeof t=="number"?t:d1())}function gu(){}v(gu).c1i=function(n){for(var r=new wu(n).b1i(),t=r!=null&&z(r,o0)?r:d1(),a=t.t1("parts"),e=a!=null&&z(a,l2)?a:d1(),i=m1(C1(e,10)),l=e.j();l.k();){var u=l.l(),s=B3(u,"id"),f=B3(u,"name"),_=l_(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(s1(d.x1_1,u.t1("studcraft"))){h=d;break n}}h=null}var w=new ld(s,f,h,B3(u,"role"),B3(u,"bl"));i.f(w)}for(var k=i,p=t.t1("colors"),m=p!=null&&z(p,l2)?p:d1(),j=m1(C1(m,10)),b=m.j();b.k();){var y=b.l(),E=new ud(Aa(y,"rb"),Aa(y,"bl"),Aa(y,"ld"),B3(y,"name"),s1(y.t1("finish"),"special"));j.f(E)}for(var C=j,I=t.t1("sets"),q=I!=null&&z(I,l2)?I:d1(),x=m1(C1(q,10)),A=q.j();A.k();){for(var M=A.l(),P=M.t1("counts"),T=P!=null&&z(P,o0)?P:d1(),O=B3(M,"num"),S=B3(M,"number"),F=B3(M,"name"),N=Aa(M,"year"),G=B3(M,"theme"),D=Aa(M,"pieces"),K=B3(M,"category"),U=s1(M.t1("lowYield"),!0),W=Aa(T,"surface1x1"),$=M.t1("inv"),H=$!=null&&z($,l2)?$:d1(),Q=0,J=H.o(),Y=new Int32Array(J);Q<J;){var r1=Q;Y[r1]=X1(H.n(r1)),Q=Q+1|0}var n1=new sd(O,S,F,N,G,D,K,U,W,Y);x.f(n1)}var t1=x;return new vd(k,C,t1)};var ku;function hq(){return ku}function vd(n,r,t){this.v13_1=n,this.w13_1=r,this.x13_1=t;for(var a=this,e=this.x13_1,i=j0(C1(e,10),16),l=mn(i),u=e.j();u.k();){var s=u.l(),f=s.a14_1;l.r2(f,s)}a.y13_1=l;for(var _=this,h=this.x13_1,c=m1(C1(h,10)),d=h.j();d.k();){var w=d.l(),k=w.g14_1;c.f(k)}_.z13_1=u6(c)}function Qe(){this.t13_1=null}v(Qe).d1i=function(){return this.t13_1},v(Qe).e1i=function(n){var r=this.t13_1,t;if(r==null){var a=ku.c1i(n);a6.t13_1=a,t=a}else t=r;return t},v(Qe).u13=function(){var n=this.t13_1,r;n:if(n==null){var t="Set data is not loaded";throw Q0(u1(t))}else{r=n;break n}return r};var a6;function cq(){return a6}function C3(n,r){this.f15_1=n,this.g15_1=r}v(C3).toString=function(){return"PoolKey(part="+this.f15_1.toString()+", colorId="+this.g15_1+")"},v(C3).hashCode=function(){var n=this.f15_1.hashCode();return n=g(n,31)+this.g15_1|0,n},v(C3).equals=function(n){return this===n?!0:!(!(n instanceof C3)||!this.f15_1.equals(n.f15_1)||this.g15_1!==n.g15_1)};function kt(n){this.f1i_1=n}v(kt).ha=function(n,r){return this.f1i_1(n,r)},v(kt).compare=function(n,r){return this.ha(n,r)},v(kt).h2=function(){return this.f1i_1},v(kt).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(kt).hashCode=function(){return q1(this.h2())};function dE(n,r){var t=n.p1(),a=r.p1();return i0(t,a)}function wE(n){return n.p1()+":"+n.q1()}function hi(){this.o13_1=null}v(hi).g1i=function(n,r,t){var a=E0(),e=E0(),i=r.w1().j();n:for(;i.k();){var l=i.l(),u=l.p1(),s=l.q1(),f=n.y13_1.t1(u),_;if(f==null)continue n;_=f;for(var h=_,c=h.j14_1,d=0;(d+3|0)<c.length;){var w=n.v13_1.n(c[d]),k=n.w13_1.n(c[d+1|0]).q14_1,p=g(c[d+2|0]+(t?c[d+3|0]:0)|0,s),m=w.m14_1;if(m!=null&&p>0){var j=new C3(m,k),b=a.t1(j),y=(b??0)+p|0;if(a.r2(j,y),w.k14_1==="85861"){var E=e.t1(k),C=(E??0)+p|0;e.r2(k,C)}}d=d+4|0}}return new Ve(a,e)},v(hi).p13=function(n){var r=n.jl_1.w1(),t=dE,a=new kt(t),e=y0(r,a),i=r2(e,o,o,o,o,o,wE)+"|"+n.kl_1,l=this.o13_1;if(l!=null){if(l.zb_1===i)return l.ac_1}var u=this.g1i(a6.u13(),n.jl_1,n.kl_1);return I3.o13_1=B(i,u),u};var I3;function dq(){return I3}function Ve(n,r){this.gp_1=n,this.hp_1=r}v(Ve).ip=function(n,r){var t=this.gp_1.t1(new C3(n,r));return t??0},v(Ve).q13=function(n){for(var r=E0(),t=this.gp_1.w1().j();t.k();){var a=t.l(),e=a.p1(),i=a.q1();if(n.zx_1.r(e.f15_1)){var l=e.g15_1,u=r.t1(e.g15_1),s=(u??0)+i|0;r.r2(l,s)}}return r},v(Ve).z14=function(n){for(var r=0,t=this.gp_1.w1().j();t.k();){var a=t.l(),e=r,i=a.p1(),l=a.q1();r=e+(n.zx_1.r(i.f15_1)?l:0)|0}return r};function fd(n,r){this.h1i_1=n,this.i1i_1=r}function gE(n,r){var t=n.k1i_1;if(t!=null){if(t.zb_1===r)return t.ac_1}for(var a=r.x13_1,e=V(),i=a.j();i.k();){var l=i.l();l.h14_1||e.f(l)}for(var u=m1(C1(e,10)),s=e.j();s.k();){var f=s.l(),_=B(f,I3.g1i(r,xs(B(f.a14_1,1)),!1).q13(O7()));u.f(_)}var h=u;return n.k1i_1=B(r,h),h}function e6(n){this.l1i_1=n}v(e6).ha=function(n,r){return this.l1i_1(n,r)},v(e6).compare=function(n,r){return this.ha(n,r)},v(e6).h2=function(){return this.l1i_1},v(e6).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(e6).hashCode=function(){return q1(this.h2())};function kE(n,r){var t=n.i1i_1,a=r.i1i_1;return i0(t,a)}function pE(n){return function(r,t){var a=n.compare(r,t),e;if(a!==0)e=a;else{var i=g(r.h1i_1.f14_1,r.i1i_1),l=g(t.h1i_1.f14_1,t.i1i_1);e=i0(i,l)}return e}}function Ma(){this.j1i_1=11,this.k1i_1=null}v(Ma).m1i=function(n){for(var r=E0(),t=0,a=n.length;t<a;){var e=n[t];t=t+1|0;var i=r.t1(e),l=(i??0)+1|0;r.r2(e,l)}return r},v(Ma).n1i=function(n,r,t){if(r==null||n.m())return h0();for(var a=V(),e=gE(this,r).j();e.k();){var i=e.l(),l=i.qb(),u=i.rb(),s=1,f=!0,_=n.w1().j();n:for(;_.k();){var h=_.l(),c=h.p1(),d=h.q1(),w=u.t1(c),k=w??0;if(k<=0){f=!1;break n}var p=s,m=((d+k|0)-1|0)/k|0;if(s=Math.max(p,m),s>11){f=!1;break n}}f&&a.f(new fd(l,s))}var j=kE,b=new e6(j),y=pE(b),E=new e6(y);return nn(y0(a,E),t)},v(Ma).o1i=function(n,r,t,a){return r=r===o?a6.d1i():r,t=t===o?3:t,a===o?this.n1i(n,r,t):a.n1i.call(this,n,r,t)},v(Ma).p1i=function(n){return(n.i1i_1>1?""+n.i1i_1+" of ":"")+(n.h1i_1.b14_1+" "+n.h1i_1.c14_1)};var n8;function wq(){return n8}function ci(){}v(ci).q1i=function(n){var r;if(n.rg_1<1||n.pg_1.rj_1||n.pg_1.mj_1!==1||n.pg_1.nj_1!==1)r=0;else{var t=(n.rg_1+49|0)/50|0;r=Math.max(2,t)}return r},v(ci).r1i=function(n){for(var r=n.ui_1,t=m1(C1(r,10)),a=r.j();a.k();){var e=a.l(),i=di.q1i(e),l=i===0?e:e.su(o,o,e.rg_1+i|0,o,o,o,o,e.wg_1+i*e.ug_1,e.xg_1+i*e.vg_1);t.f(l)}return n.cv(o,o,o,o,o,o,o,o,o,t)};var di;function gq(){return di}var od;function mE(){if(od)return X;od=!0,_d=new wr("US",0,"en-us","United States (en-us)"),jE=new wr("UK",1,"en-gb","United Kingdom (en-gb)"),bE=new wr("DE",2,"de-de","Germany (de-de)"),yE=new wr("FR",3,"fr-fr","France (fr-fr)"),EE=new wr("DK",4,"da-dk","Denmark (da-dk)"),BE=new wr("CA",5,"en-ca","Canada (en-ca)"),CE=new wr("AU",6,"en-au","Australia (en-au)"),IE=new wr("JP",7,"ja-jp","Japan (ja-jp)")}var _d,jE,bE,yE,EE,BE,CE,IE;function wr(n,r,t,a){U1.call(this,n,r),this.di_1=t,this.ei_1=a}function qE(){return mE(),_d}function xE(n){return"Create one square image for a brick mosaic: a clear main subject, bold shapes, strong contrast, "+("and a simple background. Do not include any text or watermark. Request: "+n)}function wi(n,r,t){this.on_1=n,this.pn_1=r,this.qn_1=t}v(wi).rn=function(n,r,t,a,e,i,l){var u=0;if(u<l)do{var s=u;u=u+1|0;var f=g(e+s|0,this.on_1)+a|0,_=this.qn_1,h=r+g(s,t)|0,c=f+i|0,d=_;y2(d,n,h,f,c)}while(u<l)};function r8(){}v(r8).sn=function(n){return n>>16&255},v(r8).tn=function(n){return n>>8&255},v(r8).un=function(n){return n&255};var t8;function kq(){return t8}function q3(n){if(c6(n)||Bs(n))return n.toString();var r=n<0,t=Math.abs(n),a;if(t<.001)a="0.00";else if(t>=1e7){var e=dk(t*100),i=d4(e,C0(100)).toString(),l=as(e,C0(100));a=i+"."+Bn(l.toString(),2,48)}else{var u=t.toString(),s=xv(Rp(u,46)),f=Tp(Lp(u,46,""),3,48),_=z2(s,C0(100)),h=V2(_,xv(p4(f,0,2))),c=R2(M1(f,2),53)>=0?1:0,d=V2(h,C0(c)),w=d4(d,C0(100)).toString(),k=as(d,C0(100));a=w+"."+Bn(k.toString(),2,48)}var p=a;return r&&p!=="0.00"?"-"+p:p}function gr(n,r,t,a,e,i,l,u,s,f,_,h,c){c=c===o?"":c,this.s1i_1=n,this.t1i_1=r,this.u1i_1=t,this.v1i_1=a,this.w1i_1=e,this.x1i_1=i,this.y1i_1=l,this.z1i_1=u,this.a1j_1=s,this.b1j_1=f,this.c1j_1=_,this.d1j_1=h,this.e1j_1=c}v(gr).f1j=function(){var n=F1(this.s1i_1,16,1024),r=F1(this.t1i_1,16,1024),t=de(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===this.u1i_1){a=i;break n}}throw v2("Collection contains no element matching the predicate.")}var l=a,u=p_(),s;n:{for(var f=u.j();f.k();){var _=f.l();if(_.x1_1===this.v1i_1){s=_;break n}}throw v2("Collection contains no element matching the predicate.")}var h=s,c=T6(),d;n:{for(var w=c.j();w.k();){var k=w.l();if(k.x1_1===this.w1i_1){d=k;break n}}throw v2("Collection contains no element matching the predicate.")}var p=d,m=k5(),j;n:{for(var b=m.j();b.k();){var y=b.l();if(y.x1_1===this.x1i_1){j=y;break n}}throw v2("Collection contains no element matching the predicate.")}var E=j,C=v6(this.y1i_1,0,32),I=this.z1i_1,q=this.a1j_1,x=v6(this.b1j_1,-.35,.35),A=v6(this.c1j_1,.7,1.5),M=v6(this.d1j_1,.5,1.6),P=An().ay(this.e1j_1),T=P??An().du_1;return new H4(n,r,o,l,h,p,o,o,C,I,E,q,x,A,M,T)};function hd(n,r){for(var t=Z2(r.qi_1,r.pi_1),a=V(),e=t.j();e.k();){var i=e.l(),l=H1([i.ho_1,i.ko_1,i.lo_1,i.mo_1,i.no_1,i.jo_1.eh_1,i.oo_1,g0().m12(i.io_1,r.li_1)?1:0,g0().m1d(i.io_1,r.li_1)?1:0]);ln(a,l)}return a}function kr(n){var r=n.g1j_1,t;n:if(r==null){var a="No mosaic yet";throw Q0(u1(a))}else{t=r;break n}return t}function cd(n,r){var t=Ty(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}throw v2("Collection contains no element matching the predicate.")}return a}function y4(n){var r=n.j1j_1,t;n:if(r==null){var a="No edit session";throw Q0(u1(a))}else{t=r;break n}return t}function pu(n,r){var t=fy(),a;n:{for(var e=t.j();e.k();){var i=e.l();if(i.x1_1===r){a=i;break n}}a=null}var l=a;return l??Ac()}function dd(n,r){var t;return r>=0?t=r:t=null,t}function mu(n,r){var t=Z4(),a=T6(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===r){e=l;break n}}e=null}var u=e;return t.i1e(new H4(o,o,o,o,o,u??aa()))}function wd(n,r){return r?di.r1i(kr(n)):kr(n)}function pt(n){this.k1j_1=n}v(pt).ha=function(n,r){return this.k1j_1(n,r)},v(pt).compare=function(n,r){return this.ha(n,r)},v(pt).h2=function(){return this.k1j_1},v(pt).equals=function(n){var r;if(n!=null&&z(n,P1)){var t;n!=null&&z(n,D1)?t=s1(this.h2(),n.h2()):t=!1,r=t}else r=!1;return r},v(pt).hashCode=function(){return q1(this.h2())};function AE(n){return function(r){var t=n.message;r.n1j("shortage",t??"Your sets don't have enough pieces.");var a=n.n12_1;r.o1j("fitW",a??0);var e=n.o12_1;return r.o1j("fitH",e??0),X}}function ME(n){return function(r){return r.o1j("width",n.mi_1),r.o1j("height",n.ni_1),r.p1j("pieces",hd(E1(),n)),X}}function PE(n){return function(r){var t=n.message;return r.n1j("shortage",t??""),X}}function SE(n){return'{"code":'+n.jy_1+',"title":"'+n.ky_1+'","detail":"'+n.ly_1+'","blending":'+n.oy_1+',"frame":'+n.qy_1+',"hanger":'+n.ry_1+"}"}function RE(n){return function(){return n}}function TE(n){return function(){return n}}function LE(n,r){return n.q1j(FE(r)),X}function FE(n){return function(r){return r.n1j("name",n),X}}function OE(n,r){return n.q1j(NE(r)),X}function NE(n){return function(r){return r.n1j("num",n.a14_1),r.n1j("number",n.b14_1),r.n1j("name",n.c14_1),r.o1j("year",n.d14_1),r.n1j("category",n.g14_1),r.o1j("pieces",n.f14_1),r.o1j("studs",n.i14_1),r.r1j("lowYield",n.h14_1),X}}function DE(n,r){return n.q1j(zE(r)),X}function zE(n){return function(r){return r.n1j("id",n.x1_1),r.n1j("title",n.xx_1),r.n1j("detail",n.yx_1),X}}function GE(n){return function(r){r.s1j("categories",n.z13_1,LE),r.s1j("sets",n.x13_1,OE);var t=Ih();return r.s1j("styles",t,DE),X}}function WE(n){n.o1j("capacity",0),n.o1j("total",0),n.r1j("fits",!1),n.o1j("fitW",0),n.o1j("fitH",0);var r=h0();return n.s1j("colors",r,UE),X}function UE(n,r){return X}function XE(n,r){var t=r.q1(),a=n.q1();return i0(t,a)}function HE(n,r){return n.q1j(KE(r)),X}function KE(n){return function(r){return r.o1j("id",n.p1()),r.o1j("qty",n.q1()),X}}function $E(n,r,t,a,e,i,l,u,s){return function(f){f.o1j("capacity",n.l13_1),f.o1j("needed",n.k13_1),f.r1j("fits",n.j13_1);var _=r,h=_==null?null:_.zb_1;f.o1j("fitW",h??0);var c=r,d=c==null?null:c.ac_1;f.o1j("fitH",d??0),f.o1j("total",Ud(t.gp_1.v1()));var w=T4.b15(a,e,i,l,u);return w==null||f.n1j("message",w),f.s1j("colors",s,HE),X}}function JE(n){return function(r){return r.r1j("ok",!0),r.n1j("text",n.gy()),r.n1j("summary",n.w1g()),X}}function YE(n){return function(r){r.r1j("ok",!1);var t=n.message;return r.n1j("error",t??"That file has no Rebrickable elements."),X}}function ZE(n,r){return n.q1j(QE(r)),X}function QE(n){return function(r){return r.n1j("rb",n.q1f_1),r.n1j("bl",n.r1f_1),r.n1j("name",n.t1f_1),r.o1j("colors",n.v1f_1.length),X}}function VE(n){return function(r){return r.s1j("items",n,ZE),X}}function nB(n){for(var r=Z().zk_1.v1(),t=V(),a=r.j();a.k();){var e=a.l();Z().vt(e.eh_1)||t.f(e)}var i=t;return n.s1j("items",i,rB),X}function rB(n,r){return n.q1j(tB(r)),X}function tB(n){return function(r){return r.o1j("id",n.eh_1),r.n1j("name",n.fh_1),r.n1j("blName",H0().xr(n)),r.o1j("ldraw",H0().l18(n.eh_1)),r.o1j("r",n.oh_1),r.o1j("g",n.ph_1),r.o1j("b",n.qh_1),r.n1j("tier",n.hh_1.x1_1),X}}function aB(n){return function(r){return r.n1j("name",n.r1d_1),r.p1j("cells",Bu(n.u1d_1)),X}}function eB(n){return function(r){var t=n.message;return r.n1j("error",t??"The answer could not be read."),X}}function iB(n,r){return function(t){t.o1j("qty",n.l1c_1),t.n1j("part",n.j1c_1.jj_1),t.n1j("name",n.j1c_1.kj_1);var a;if(n.k1c_1===r)a="";else{var e=Z().zk_1.t1(n.k1c_1),i=e==null?null:e.fh_1;a=i??""}return t.n1j("color",a),X}}function lB(n){return function(r,t){return r.q1j(iB(t,n)),X}}function uB(n,r,t,a,e){return function(i){return i.o1j("width",n.c1c_1),i.o1j("height",n.d1c_1),i.o1j("parts",n.m1c()),i.o1j("outsideWidth",n.n1c()),i.o1j("outsideHeight",n.o1c()),i.t1j("pab",n.p1c()),i.t1j("bricklink",n.q1c()),i.n1j("xml",n.r1c()),i.n1j("xmlUSED",n.s1c(ih())),i.n1j("xmlMIXED",n.s1c(lh())),i.n1j("text",n.t1c(r,t,a)),i.s1j("lines",n.b1c_1,lB(e)),X}}function sB(n){var r=Z().wk_1;n.s1j("colors",r,vB);var t=Z().xk_1;n.s1j("setColors",t,oB);var a=de();n.s1j("styles",a,hB),n.p1j("frameColors",S1().lm_1);var e=zm().nt_1;n.s1j("backings",e,dB);var i=T6();n.s1j("palettes",i,gB);var l=k5();n.s1j("rarities",l,pB);var u=D_().yt_1;n.s1j("sizes",u,jB);var s=l5();n.s1j("csvFormats",s,yB);var f=Y9();return n.s1j("marketplaces",f,BB),X}function vB(n,r){return n.q1j(fB(r)),X}function fB(n){return function(r){return r.o1j("id",n.eh_1),r.n1j("name",n.fh_1),r.n1j("blName",H0().xr(n)),r.o1j("ldraw",H0().l18(n.eh_1)),r.o1j("r",n.oh_1),r.o1j("g",n.ph_1),r.o1j("b",n.qh_1),r.n1j("tier",n.hh_1.x1_1),X}}function oB(n,r){return n.q1j(_B(r)),X}function _B(n){return function(r){return r.o1j("id",n.eh_1),r.n1j("name",n.fh_1),r.n1j("blName",H0().xr(n)),r.o1j("ldraw",H0().l18(n.eh_1)),r.o1j("r",n.oh_1),r.o1j("g",n.ph_1),r.o1j("b",n.qh_1),r.n1j("tier",n.hh_1.x1_1),X}}function hB(n,r){return n.q1j(cB(r)),X}function cB(n){return function(r){return r.n1j("id",n.x1_1),r.n1j("title",n.fs_1),r.n1j("description",n.hs_1),X}}function dB(n,r){return n.q1j(wB(r)),X}function wB(n){return function(r){r.n1j("id",n.x1_1),r.n1j("title",n.zn_1),r.n1j("description",n.bo_1),r.p1j("plateColors",hr().c12(n));var t=n.co();return r.o1j("side",t??0),X}}function gB(n,r){return n.q1j(kB(r)),X}function kB(n){return function(r){return r.n1j("id",n.x1_1),r.n1j("title",n.lt_1),r.n1j("description",n.mt_1),X}}function pB(n,r){return n.q1j(mB(r)),X}function mB(n){return function(r){return r.n1j("id",n.x1_1),r.n1j("title",n.qt_1),r.n1j("description",n.st_1),X}}function jB(n,r){return n.q1j(bB(r)),X}function bB(n){return function(r){return r.n1j("label",n.zt_1),r.o1j("w",n.au_1),r.o1j("h",n.bu_1),r.n1j("tag",n.cu_1),X}}function yB(n,r){return n.q1j(EB(r)),X}function EB(n){return function(r){return r.n1j("id",n.x1_1),r.n1j("title",n.ar_1),r.n1j("description",n.br_1),X}}function BB(n,r){return n.q1j(CB(r)),X}function CB(n){return function(r){return r.n1j("id",n.x1_1),r.n1j("title",n.wf_1),r.n1j("badge",n.xf_1),r.n1j("howTo",n.ag_1),X}}function IB(n,r){return n.q1j(qB(r)),X}function qB(n){return function(r){return r.n1j("text",n),X}}function xB(n,r){return n.q1j(AB(r)),X}function AB(n){return function(r){return r.n1j("number",n.u12_1),r.n1j("name",n.v12_1),r.o1j("qty",n.w12_1),r.o1j("used",n.x12_1),X}}function MB(n,r){return n.q1j(PB(r)),X}function PB(n){return function(r){return r.n1j("part",n.p12_1.jj_1),r.n1j("partName",n.p12_1.lj_1),r.o1j("colorId",n.q12_1.eh_1),r.n1j("colorName",n.q12_1.fh_1),r.o1j("available",n.r12_1),r.o1j("used",n.s12_1),X}}function SB(n){return function(r){return r.o1j("used",n.z12_1),r.o1j("available",n.a13_1),r.o1j("left",n.a13_1-n.z12_1|0),r.o1j("shortage",n.b13_1),r.t1j("additionalPab",n.c13_1),r.t1j("additionalBl",n.d13_1),r.t1j("ownedValue",n.e13_1),r.s1j("notes",n.i13_1,IB),r.s1j("sets",n.h13_1,xB),r.s1j("lines",n.y12_1,MB),X}}function RB(n,r){return n.q1j(TB(r)),X}function TB(n){return function(r){return r.t1j("x",n.ku_1),r.t1j("y",n.lu_1),X}}function LB(n,r){return function(t){t.n1j("part",g0().lp(n.pg_1,r.li_1)),t.n1j("partName",g0().kp(n.pg_1,r.li_1)),t.o1j("colorId",n.qg_1.eh_1),t.n1j("colorName",n.qg_1.fh_1),t.o1j("qty",n.rg_1),t.n1j("rarity",n.sg_1.bs_1),t.r1j("legal",n.tg_1),t.r1j("structural",n.pg_1.rj_1),t.t1j("pabUnit",n.ug_1),t.t1j("blUnit",n.vg_1),t.t1j("pabTotal",n.wg_1),t.t1j("blTotal",n.xg_1),t.o1j("code",n.yg_1),t.o1j("owned",n.bh_1);var a=n.zg_1;return a==null||t.n1j("alt",a.fh_1),X}}function FB(n){return function(r,t){return r.q1j(LB(t,n)),X}}function OB(n){return function(r){var t=n.vi_1;return r.t1j("pab",t.kk_1),r.t1j("bl",t.lk_1),r.t1j("surface",t.mk_1),r.t1j("backing",t.nk_1),r.t1j("rare",t.ok_1),r.t1j("multiSave",t.pk_1),r.t1j("perStud",t.qk_1),r.o1j("pieces",t.rk_1),r.o1j("lots",t.sk_1),r.o1j("common",t.tk_1),r.o1j("uncommon",t.uk_1),r.o1j("rarePct",t.vk_1),X}}function NB(n,r){return n.q1j(DB(r)),X}function DB(n){return function(r){return r.n1j("severity",n.np_1.x1_1),r.n1j("category",n.op_1.qu_1),r.n1j("title",n.pp_1),r.n1j("detail",n.qp_1),X}}function zB(n){return function(r){var t=n.si_1;return r.r1j("legal",t.js_1),r.o1j("score",t.ks_1),r.s1j("checks",t.ls_1,NB),X}}function GB(n,r){return function(t){return t.n1j("part",g0().ss(n.pg_1,r.li_1)),t.o1j("colorId",n.qg_1.eh_1),t.n1j("colorName",n.qg_1.fh_1),t.o1j("qty",n.rg_1),t.o1j("code",n.yg_1),X}}function WB(n){return function(r,t){return r.q1j(GB(t,n)),X}}function UB(n,r){return function(t){t.o1j("n",n.zp_1),t.n1j("title",n.aq_1),t.n1j("subtitle",n.bq_1),t.n1j("tag",n.cq_1),t.r1j("structural",n.dq_1);for(var a=n.eq_1,e=m1(C1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.ho_1;e.f(u)}return t.p1j("ids",e),t.o1j("pinCount",n.fq_1.o()),t.p1j("focus",H1([n.iq_1.tu_1,n.iq_1.uu_1,n.iq_1.vu_1,n.iq_1.wu_1])),t.s1j("parts",n.gq_1,WB(r)),X}}function XB(n){return function(r,t){return r.q1j(UB(t,n)),X}}function HB(n,r){return n.q1j(KB(r)),X}function KB(n){return function(r){return r.n1j("id",n.bg_1.x1_1),r.n1j("title",n.bg_1.wf_1),r.n1j("badge",n.bg_1.xf_1),r.t1j("total",n.cg_1),r.t1j("save",n.fg_1),r.n1j("url",n.gg_1),X}}function $B(n,r){return n.q1j(JB(r)),X}function JB(n){return function(r){return r.n1j("title",n.jg_1),r.n1j("detail",n.kg_1),r.t1j("save",n.lg_1),X}}function YB(n,r){return n.q1j(ZB(r)),X}function ZB(n){return function(r){return r.n1j("num",n.h1i_1.a14_1),r.o1j("copies",n.i1i_1),r.n1j("label",n8.p1i(n)),X}}function QB(n,r,t){return function(a){a.o1j("width",n.mi_1),a.o1j("height",n.ni_1);var e=n.oi_1,i=h6(e);a.p1j("grid",i),a.p1j("pieces",hd(E1(),n));var l;(n.li_1.jk_1.wl()||n.li_1.jk_1.rl_1!=null||n.li_1.jk_1.sl_1!=null)&&(a.n1j("extras",n.li_1.jk_1.gy()),l=X);var u=S1().d1d(n),s;if(!u.m()){for(var f=V(),_=u.j();_.k();){var h=_.l(),c=H1([h.xo_1,h.yo_1,h.zo_1,h.ap_1,h.wo_1,h.dp_1]);ln(f,c)}a.p1j("frame",f);var d=S1().e1d(n),w=h6(d);a.p1j("frameMargins",w),a.o1j("frameParts",S1().xp(n.cj_1)?n.cj_1.o():0),s=X}var k=n.zi_1;k==null||(a.o1j("plateColor",k),a.o1j("plateSaved",n.bj_1)),a.p1j("plateChoices",hr().c12(n.li_1.yj_1));var p=n.xi_1;p==null||(a.u1j("setReport"),a.q1j(SB(p))),a.s1j("pins",n.ri_1,RB),a.s1j("bom",n.ui_1,FB(n)),a.u1j("pricing"),a.q1j(OB(n)),a.o1j("level",l4.cz(n).jy_1),a.u1j("validation"),a.q1j(zB(n)),a.s1j("steps",n.ti_1,XB(n)),a.s1j("quotes",r,HB),a.s1j("suggestions",t,$B);var m=n.li_1.jk_1.il_1?h0():n8.o1i(n8.m1i(n.oi_1));return a.s1j("setIdeas",m,YB),X}}function E4(n){return pk(ug(n),16)}function gd(n){return""+n.ho_1+","+n.io_1.x1_1+","+n.jo_1.eh_1+","+n.ko_1+","+n.lo_1+","+n.mo_1+","+n.no_1+","+n.oo_1+","+n.po_1+","+n.qo_1+","+n.ro_1.x1_1+","+n.so_1+","+E4(n.to_1)+","+E4(n.uo_1)}function kd(n){var r=E4(n.ug_1),t=E4(n.vg_1),a=E4(n.wg_1),e=E4(n.xg_1),i=n.zg_1;return n.pg_1.x1_1+","+n.qg_1.eh_1+","+n.rg_1+","+n.sg_1.x1_1+","+n.tg_1+","+r+","+t+","+a+","+e+","+n.yg_1+","+(i==null?null:i.eh_1)+","+E4(n.ah_1)}function F4(n,r,t,a,e,i){return r=r===o?48:r,t=t===o?32:t,a=a===o?!0:a,e=e===o?nr():e,i=i===o?sn():i,new gr(r,t,e.x1_1,i.x1_1,"OFFICIAL_ACTIVE","PREFER_COMMON",8,a,!0,0,1.08,1.12,n)}function fn(n,r,t,a,e,i,l,u,s,f,_,h){return n=n===o?32:n,r=r===o?32:r,t=t===o?nr():t,a=a===o?sn():a,e=e===o?aa():e,i=i===o?C7():i,l=l===o?8:l,u=u===o?!0:u,s=s===o?!0:s,f=f===o?0:f,_=_===o?1.08:_,h=h===o?1.12:h,new gr(n,r,t.x1_1,a.x1_1,e.x1_1,i.x1_1,l,u,s,f,_,h)}function O1(){ju=this,this.g1j_1=null,this.h1j_1="FRAME_PDF",this.i1j_1=new H4,this.j1j_1=null}v(O1).v1j=function(n,r,t,a){if(!(1<=r&&r<=4096&&(1<=t&&t<=4096)&&n.length===g(r,t))){var e="Invalid image buffer";throw y1(u1(e))}var i=c3.sq(new wi(r,t,n),a.f1j());return E1().g1j_1=i,i},v(O1).w1j=function(n,r,t,a){var e;try{e=this.x1j(this.v1j(n,r,t,a))}catch(s){var i;if(s instanceof Pe){var l=s,u=u4;i=u.y1j(AE(l))}else throw s;e=i}return e},v(O1).z1j=function(n,r,t,a){var e;try{var i=c3.sq(new wi(r,t,n),a.f1j()),l=u4;e=l.y1j(ME(i))}catch(_){var u;if(_ instanceof Pe){var s=_,f=u4;u=f.y1j(PE(s))}else throw _;e=u}return e},v(O1).a1k=function(n){a6.e1i(n)},v(O1).b1k=function(){var n=N7();return"["+r2(n,",",o,o,o,o,SE)+"]"},v(O1).c1k=function(n){var r=t4();r.k18_1=RE(n)},v(O1).d1k=function(n){var r=Aj().iz(n),t=r??jl(),a=t4();a.j18_1=TE(t)},v(O1).e1k=function(n,r,t){var a=l4.cy(n),e;if(a==null)return new Int32Array([r,t]);e=a;var i=e,l=l4.ez(i,r,t),u=l.qb(),s=l.rb();return new Int32Array([u,s])},v(O1).f1k=function(){var n=a6.u13(),r=u4;return r.y1j(GE(n))},v(O1).g1k=function(n,r,t,a,e){var i=An().ay(n),l=i??An().du_1;if(l.jl_1.m()){var u=u4;return u.y1j(WE)}var s=I3.p13(l),f=T4.y14(l,r,t,a,e),_=T4.a15(l,r,t,a,e),h=s.q13(l.ll_1).w1(),c=XE,d=new pt(c),w=y0(h,d),k=u4;return k.y1j($E(f,_,s,l,r,t,a,e,w))},v(O1).h1k=function(n){return An().ay(n)!=null},v(O1).i1k=function(n,r,t,a){return ca.zy(n,r,t,a)},v(O1).j1k=function(n,r){var t=r.f1j(),a;if(n.length===g(t.uj_1,t.vj_1)){var e;n:{for(var i=0,l=n.length;i<l;){var u=n[i];i=i+1|0;var s=Z().zk_1;if(!(z(s,o0)?s:d1()).r1(u)){e=!1;break n}}e=!0}a=e}else a=!1;if(!a){var f="Invalid grid";throw y1(u1(f))}var _=c3.uq(n,t);return E1().g1j_1=_,_},v(O1).k1k=function(n,r){return n==="FRAME_PDF"?t4().v19(j3.g19(r),kr(this)):Je.o1f(r,kr(this),cd(this,n))},v(O1).l1k=function(n,r){return n==="FRAME_PDF"?b6(Je.d1f(r,kr(this),Zc()),"_instructions.pdf","_frame_instructions.pdf"):Je.d1f(r,kr(this),cd(this,n))},v(O1).m1k=function(n,r,t,a,e,i){var l=S1().b1d(n,r,t,a,e,i),u=Z().zk_1.t1(t),s=u==null?null:u.fh_1,f=s??"Color "+t,_=H1([B("Color",f),B("Height",""+a+" brick"+(a===1?"":"s")+" tall"+(e?", smooth tile top":"")),B("Shows inside",""+(l.c1c_1-2|0)+" x "+(l.d1c_1-2|0)+" studs")]);return t4().u19("Frame "+l.c1c_1+" x "+l.d1c_1,l.a1c_1,l.c1c_1,l.d1c_1,o,i,o,_)},v(O1).n1k=function(n,r,t){var a=De,e=T6(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===r){i=u;break n}}i=null}var s=i,f=Fm(),_;n:{for(var h=f.j();h.k();){var c=h.l();if(c.x1_1===t){_=c;break n}}_=null}for(var d=a.f1a(n,s,_,g0().nn(this.i1j_1)),w=m1(C1(d,10)),k=d.j();k.k();){var p=k.l(),m=p.eh_1;w.f(m)}return Oa(w)},v(O1).o1k=function(n,r){var t=De,a=n>>16&255,e=n>>8&255,i=n&255,l=T6(),u;n:{for(var s=l.j();s.k();){var f=s.l();if(f.x1_1===r){u=f;break n}}u=null}return t.g1a(a,e,i,u,g0().nn(this.i1j_1)).eh_1},v(O1).p1k=function(n,r,t){var a=this,e=de(),i;n:{for(var l=e.j();l.k();){var u=l.l();if(u.x1_1===n){i=u;break n}}i=null}var s=i,f=s??nr(),_=T6(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var w=h,k=w??aa(),p=An().ay(t);a.i1j_1=new H4(o,o,o,f,o,k,o,o,o,o,o,o,o,o,o,p??An().du_1)},v(O1).q1k=function(){var n=g0().nn(this.i1j_1),r=n==null?null:n.o();return r??-1},v(O1).r1k=function(n){return new gt().q1h(n)},v(O1).s1k=function(n,r,t,a){var e;try{if(n.length!==r.length){var i="Failed requirement.";throw y1(u1(i))}var l=new gt,u=0,s=n.length-1|0;if(u<=s)do{var f=u;u=u+1|0,l.r1h(n[f],r[f])}while(u<=s);var _=l.s1h(t,a),h=u4;e=h.y1j(JE(_))}catch(k){var c;if(k instanceof Pr){var d=k,w=u4;c=w.y1j(YE(d))}else throw k;e=c}return e},v(O1).t1k=function(n){J2().w1h(n);var r=J2().kr_1,t=r==null?null:r.w1g();return t??""},v(O1).u1k=function(n){var r=J2(),t;B1(n)===0?t=null:t=y3().k1g(n),r.x1h(t);var a=J2().kr_1,e=a==null?null:a.w1g();return e??""},v(O1).v1k=function(n,r){var t=J2().kr_1,a;if(t==null)return"[]";a=t;for(var e=a,i=u1(b4(T2(n)?n:d1())).toLowerCase(),l=e.t1g(),u=V(),s=l.j();s.k();){var f=s.l(),_;if(r||!f.w1f()){var h,c,d;if(B1(i)===0)d=!0;else{var w=f.t1f_1.toLowerCase();d=J0(w,i)}if(d)c=!0;else{var k=f.q1f_1.toLowerCase();c=v3(k,i)}c?h=!0:h=f.r1f_1.toLowerCase()===i,_=h}else _=!1;_&&u.f(f)}var p=nn(u,300),m=u4;return m.y1j(VE(p))},v(O1).w1k=function(n){var r=J2().kr_1,t=r==null?null:r.u1g(n),a;t==null?a=null:a=t.t1f_1+" ("+t.r1f_1+")";var e=a;return e??""},v(O1).x1k=function(){var n=u4;return n.y1j(nB)},v(O1).y1k=function(n,r,t,a){this.j1j_1=new M2(n,r,t,a)},v(O1).z1k=function(n,r,t,a,e,i){var l=An().ay(e),u=l??An().du_1,s=de(),f;n:{for(var _=s.j();_.k();){var h=_.l();if(h.x1_1===i){f=h;break n}}f=null}var c=f,d=new H4(n,r,o,c??nr(),o,o,o,o,o,o,o,o,o,o,o,u),w=T4.dl(a,n,r,T4.xq(d)),k=w==null?null:w.el_1;this.j1j_1=new M2(n,r,t,a,o,T4.c15(u),k)},v(O1).a1l=function(n){var r=y4(this).a1b(n);return r??-1},v(O1).b1l=function(){var n=y4(this).b1b(),r=n==null?null:r3(n),t=r==null?null:Oa(r);return t??new Int32Array(0)},v(O1).c1l=function(){return y4(this).y1a_1},v(O1).d1l=function(){for(var n=y4(this),r=0,t=g(n.n1a_1,n.o1a_1),a=new Int32Array(t);r<t;){var e=r;a[e]=n.z1a(e)?1:0,r=r+1|0}return a},v(O1).e1l=function(){return y4(this).h1b()},v(O1).f1l=function(){return y4(this).i1b()},v(O1).g1l=function(n,r,t,a,e,i,l){return y4(this).k1b(n,r,t,a,dd(this,e),i,pu(this,l))},v(O1).h1l=function(n,r,t,a){return y4(this).l1b(n,r,t,pu(this,a))},v(O1).i1l=function(n,r){return y4(this).m1b(n,r)},v(O1).j1l=function(n,r,t,a,e,i){return y4(this).n1b(n,r,t,a,dd(this,e),pu(this,i))},v(O1).k1l=function(n){return y4(this).o1b(n)},v(O1).l1l=function(){return y4(this).p1b()},v(O1).m1l=function(n,r,t,a){return Z4().j1e(n,r,t,mu(this,a))},v(O1).n1l=function(n,r,t,a,e){return Z4().k1e(n,r,t,a,mu(this,e))},v(O1).o1l=function(n,r,t,a){return Z4().l1e(n,r,t,a)},v(O1).p1l=function(n,r,t,a,e,i){var l;try{var u=Z4(),s=mu(this,a),f;e.length!==0?f=e:f=null;var _=f,h;B1(i)===0?h=null:h=i;var c=h,d=u.m1e(n,r,t,s,_,c),w=u4;l=w.y1j(aB(d))}catch(j){var k;if(j instanceof s3){var p=j,m=u4;k=m.y1j(eB(p))}else throw j;l=k}return l},v(O1).q1l=function(){return y4(this).q1b()},v(O1).r1l=function(){return y4(this).r1b()},v(O1).s1l=function(){return y4(this).c1b()},v(O1).t1l=function(){var n=y4(this);return new Int32Array([n.d1b()?1:0,n.e1b()?1:0,n.f1b()?1:0,n.g1b()])},v(O1).u1l=function(n,r,t,a,e,i,l,u){var s=new et(r,t,n),f;switch(a){case"rotateLeft":f=lt.w1b(s);break;case"rotateRight":f=lt.v1b(s);break;case"flipH":f=lt.x1b(s);break;case"flipV":f=lt.y1b(s);break;case"crop":f=lt.z1b(s,e,i,l,u);break;default:var _="Unknown tweak";throw Q0(u1(_))}var h=f,c=new Int32Array([h.s1b_1,h.t1b_1]),d=h.u1b_1;return hs([c,d])},v(O1).v1l=function(n,r,t){var a=$3(),e=wd(this,t),i=l5(),l;n:{for(var u=i.j();u.k();){var s=u.l();if(s.x1_1===n){l=s;break n}}throw v2("Collection contains no element matching the predicate.")}var f=l,_=th(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var w=h;return a.dj(e,f,o,w??fa())},v(O1).w1l=function(n){var r=$3(),t=kr(this),a=l5(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw v2("Collection contains no element matching the predicate.")}return r.ur(t,e)},v(O1).x1l=function(n,r,t){var a=na,e=wd(this,t),i=Y9(),l;n:{for(var u=i.j();u.k();){var s=u.l();if(s.x1_1===n){l=s;break n}}throw v2("Collection contains no element matching the predicate.")}var f=l,_=th(),h;n:{for(var c=_.j();c.k();){var d=c.l();if(d.x1_1===r){h=d;break n}}h=null}var w=h;return a.ej(e,f,o,w??fa())},v(O1).y1l=function(n){var r=na,t=kr(this),a=Y9(),e;n:{for(var i=a.j();i.k();){var l=i.l();if(l.x1_1===n){e=l;break n}}throw v2("Collection contains no element matching the predicate.")}return r.fj(t,e)},v(O1).z1l=function(){return $3().cs(kr(this))},v(O1).a1m=function(n,r,t,a,e,i){var l=S1().b1d(n,r,t,a,e,i),u=u4;return u.y1j(uB(l,a,e,i,t))},v(O1).b1m=function(){var n=u4;return n.y1j(sB)},v(O1).x1j=function(n){var r=na.hi(n,qE()),t=na.gj(n),a=u4;return a.y1j(QB(n,r,t))},v(O1).c1m=function(n){var r=L2(),t=r.s6("grid "),a=Cu(n.oi_1,",");t.s6(a).t6(10);for(var e=n.qi_1.j();e.k();){var i=e.l(),l=r.s6("B "),u=gd(i);l.s6(u).t6(10)}for(var s=n.pi_1.j();s.k();){var f=s.l(),_=r.s6("P "),h=gd(f);_.s6(h).t6(10)}for(var c=n.ri_1.j();c.k();){var d=c.l();r.s6("T "+E4(d.ku_1)+","+E4(d.lu_1)+","+d.mu_1+`
`)}for(var w=n.ui_1.j();w.k();){var k=w.l(),p=r.s6("L "),m=kd(k);p.s6(m).t6(10)}var j=n.vi_1,b="price "+E4(j.kk_1)+","+E4(j.lk_1)+","+E4(j.mk_1)+","+E4(j.nk_1)+","+E4(j.ok_1)+","+E4(j.pk_1)+","+E4(j.qk_1)+","+j.rk_1+","+j.sk_1+","+j.tk_1+","+j.uk_1+","+j.vk_1;r.s6(b).t6(10);var y=n.si_1,E="valid "+y.js_1+","+y.ks_1+","+y.ms_1+","+y.ns_1+","+y.os_1+","+y.ps_1+","+y.qs_1+","+y.rs_1;r.s6(E).t6(10);for(var C=y.ls_1.j();C.k();){var I=C.l(),q="C "+I.mp_1+"|"+I.np_1.toString()+"|"+I.pp_1+"|"+I.qp_1+"|"+I.rp_1+"|"+I.sp_1+"|"+I.tp_1+"|"+I.vp_1;r.s6(q).t6(10)}for(var x=n.ti_1.j();x.k();){for(var A=x.l(),M=A.eq_1,P=m1(C1(M,10)),T=M.j();T.k();){var O=T.l(),S=O.ho_1;P.f(S)}var F="S "+A.zp_1+"|"+A.aq_1+"|"+A.bq_1+"|"+A.cq_1+"|"+A.dq_1+"|"+u1(P)+"|"+A.fq_1.o()+"|"+A.hq_1.o()+"|"+A.iq_1.toString();r.s6(F).t6(10);for(var N=A.gq_1.j();N.k();){var G=N.l(),D=r.s6("SP "),K=kd(G);D.s6(K).t6(10)}}for(var U=n.wi_1.w1().j();U.k();){var W=U.l(),$=W.p1(),H=W.q1(),Q="N "+$+"="+H;r.s6(Q).t6(10)}var J=n.yi_1,Y;if(J==null)Y=null;else{for(var r1=0,n1=0,t1=J.length;n1<t1;){var L=J[n1];n1=n1+1|0,L&&(r1=r1+1|0)}Y=r1}var a1="PL "+n.zi_1+" "+n.bj_1+" "+Y;return r.s6(a1).t6(10),r.toString()},v(O1).d1m=function(){return H1([B("sharpen",F4("h=60")),B("clarity",F4("c=50")),B("both",F4("h=100;c=100",o,o,!1)),B("border",F4("e=B,2,3,4,1,11,F")),B("reduce-crop",F4("e=R,3,3,3,3,1,C")),B("reduce-multi",F4("e=R,1,2,3,4,1,F",o,o,o,N6())),B("sets",F4("o=1;s=31203-1:1")),B("sets-nodither",F4("o=1;s=40179-1:2",32,32,!1)),B("sets-border",F4("e=B,1,1,1,1,11,C;o=1;s=31205-1:1;h=30",48,48)),B("plate-match",F4("",o,o,o,o,In())),B("plate-manual",F4("b=85",o,o,o,o,In())),B("plate-off",F4("w=0",o,o,o,o,In())),B("plate-reduce-multi",F4("e=R,2,2,2,2,1,F;b=86",o,o,o,N6(),In())),B("plate-sets",F4("o=1;s=31203-1:1",o,o,o,o,In())),B("baseplate-match",F4("",o,o,o,o,T5()))])},v(O1).e1m=function(){var n=V();n.f(B("default",fn()));for(var r=de().j();r.k();)for(var t=r.l(),a=p_().j();a.k();){var e=a.l();n.f(B("style-"+t.x1_1+"-"+e.x1_1,fn(48,32,t,e)))}for(var i=T6().j();i.k();){var l=i.l();n.f(B("palette-"+l.x1_1,fn(o,o,o,o,l,I7())))}for(var u=k5().j();u.k();){var s=u.l();n.f(B("rarity-"+s.x1_1,fn(o,o,o,o,h7(),s)))}n.f(B("no-dither",fn(o,o,o,o,o,o,o,!1)));var f=N6(),_=h7(),h=I7();n.f(B("not-legal",fn(o,o,f,o,_,h,o,o,!1)));var c=w2(),d=h7(),w=I7();return n.f(B("wall-not-legal",fn(o,o,c,o,d,w,o,o,!1))),n.f(B("tol0",fn(o,o,o,o,o,o,0))),n.f(B("tol20",fn(o,o,o,o,o,o,20))),n.f(B("tone",fn(o,o,o,o,o,o,o,o,o,.12,1.31,.77))),n.f(B("small",fn(16,16))),n.f(B("portrait",fn(32,48))),n.f(B("max",fn(96,96,N6()))),n.y3()};var ju;function E1(){return ju==null&&new O1,ju}function VB(n){n.m1j_1||n.l1j_1.t6(44),n.m1j_1=!1}function pd(n,r){n.l1j_1.t6(34);for(var t=0,a=r.length;t<a;){var e=M1(r,t);if(t=t+1|0,e===34)n.l1j_1.s6('\\"');else if(e===92)n.l1j_1.s6("\\\\");else{var i,l;if(D2(e)<32?l=!0:l=e===8232,l?i=!0:i=e===8233,i){var u=n.l1j_1.s6("\\u"),s=D2(e);u.s6(Bn(k6(s,16),4,48))}else n.l1j_1.t6(e)}}n.l1j_1.t6(34)}function bu(){}v(bu).y1j=function(n){var r=L2();return new x3(r).q1j(n),r.toString()};var u4;function pq(){return u4}function x3(n){this.l1j_1=n,this.m1j_1=!0}v(x3).u1j=function(n){VB(this),pd(this,n),this.l1j_1.t6(58),this.m1j_1=!0},v(x3).n1j=function(n,r){this.u1j(n),pd(this,r),this.m1j_1=!1},v(x3).o1j=function(n,r){this.u1j(n),this.l1j_1.q8(r),this.m1j_1=!1},v(x3).t1j=function(n,r){this.u1j(n),this.l1j_1.s6(sg(r)?r.toString():"0"),this.m1j_1=!1},v(x3).r1j=function(n,r){this.u1j(n),this.l1j_1.p8(r),this.m1j_1=!1},v(x3).p1j=function(n,r){this.u1j(n),this.l1j_1.t6(91);for(var t=0,a=r.j();a.k();){var e=a.l(),i=t;t=i+1|0,z0(i)>0&&this.l1j_1.t6(44),this.l1j_1.q8(e)}this.l1j_1.t6(93),this.m1j_1=!1},v(x3).q1j=function(n){this.l1j_1.t6(123),this.m1j_1=!0,n(this),this.l1j_1.t6(125),this.m1j_1=!1},v(x3).s1j=function(n,r,t){this.u1j(n),this.l1j_1.t6(91);for(var a=0,e=r.j();e.k();){var i=e.l(),l=a;a=l+1|0,z0(l)>0&&this.l1j_1.t6(44),this.m1j_1=!0,t(this,i)}this.l1j_1.t6(93),this.m1j_1=!1};function nC(){return E1().b1m()}function rC(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w){return E1().x1j(E1().v1j(n,r,t,new gr(a,e,i,l,u,s,f,_,h,c,d,w)))}function tC(n,r,t,a,e,i,l,u,s,f,_,h,c){return E1().x1j(E1().j1k(n,new gr(r,t,a,e,i,l,u,s,f,_,h,c)))}function aC(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return E1().w1j(n,r,t,new gr(a,e,i,l,u,s,f,_,h,c,d,w,k))}function eC(n,r,t,a,e,i,l,u,s,f,_,h,c,d,w,k){return E1().z1j(n,r,t,new gr(a,e,i,l,u,s,f,_,h,c,d,w,k))}function iC(n,r,t,a,e,i,l,u,s,f,_,h,c,d){return E1().x1j(E1().j1k(n,new gr(r,t,a,e,i,l,u,s,f,_,h,c,d)))}function lC(n){return E1().a1k(n)}function uC(){return E1().f1k()}function sC(n){return E1().c1k(n)}function vC(n){return E1().d1k(n)}function fC(){return E1().b1k()}function oC(n,r,t){return E1().e1k(n,r,t)}function _C(n,r,t,a,e){return E1().g1k(n,r,t,a,e)}function hC(n){return E1().h1k(n)}function cC(n,r,t,a){return E1().i1k(n,r,t,a)}function dC(n,r,t,a,e,i){return E1().z1k(n,r,t,a,e,i)}function wC(n){return E1().a1l(n)}function gC(){return E1().b1l()}function kC(){return E1().c1l()}function pC(){return E1().d1l()}function mC(n,r){return E1().k1k(n,r)}function jC(n,r){return E1().l1k(n,r)}function bC(n,r,t){return E1().n1k(n,r,t)}function yC(n,r){return E1().o1k(n,r)}function EC(n,r,t){return E1().p1k(n,r,t)}function BC(){return E1().q1k()}function CC(n){return E1().r1k(n)}function IC(n,r,t,a){return E1().s1k(n,r,t,a)}function qC(n){return E1().t1k(n)}function xC(n){return E1().u1k(n)}function AC(n,r){return E1().v1k(n,r)}function MC(n){return E1().w1k(n)}function PC(){return E1().x1k()}function SC(n,r,t,a){return E1().y1k(n,r,t,a)}function RC(){return E1().e1l()}function TC(){return E1().f1l()}function LC(n,r,t,a,e,i,l){return E1().g1l(n,r,t,a,e,i,l)}function FC(n,r,t,a){return E1().h1l(n,r,t,a)}function OC(n,r){return E1().i1l(n,r)}function NC(n,r,t,a,e,i){return E1().j1l(n,r,t,a,e,i)}function DC(){return E1().l1l()}function zC(){return E1().q1l()}function GC(n){return E1().k1l(n)}function WC(){return'You are a pixel artist for StudCraft, an app that builds pictures as LEGO-style brick mosaics. Every pixel is one round stud seen from the front, so think of it as pixel art: bold shapes, a clear silhouette, strong contrast between neighbouring areas, a simple plain background, and no text unless the user asks for it. Use only the brick colors you are given, by their exact hex value. Return ONLY one raw JSON object, no markdown: {"name":"short title","palette":{"A":"#RRGGBB","B":"#RRGGBB"},"rows":["AAAB...","..."]}. Each palette key is one character; rows run top to bottom and every row has exactly one character per stud, so the grid has exactly the width and height asked for. Fill the whole grid; the subject should fill most of it. Use 2 to 24 colors.'}function UC(n,r,t,a){return E1().m1l(n,r,t,a)}function XC(n,r,t,a,e){return E1().n1l(n,r,t,a,e)}function HC(n,r,t,a){return E1().o1l(n,r,t,a)}function KC(n,r,t,a,e,i){return E1().p1l(n,r,t,a,e,i)}function $C(n){var r=d3().zs(n);return r??""}function JC(n,r){var t=d3().at(n,r),a=t==null?null:tn(t);return a??-1}function YC(){return E1().r1l()}function ZC(){return E1().s1l()}function QC(){return E1().t1l()}function VC(n,r,t,a,e,i,l,u){return E1().u1l(n,r,t,a,e,i,l,u)}function nI(n,r,t){return E1().v1l(n,r,t)}function rI(n){return E1().w1l(n)}function tI(n,r,t){return E1().x1l(n,r,t)}function aI(n,r,t,a,e,i){return E1().m1k(n,r,t,a,e,i)}function eI(n,r,t,a,e,i){return E1().a1m(n,r,t,a,e,i)}function iI(n){return E1().y1l(n)}function lI(){return E1().z1l()}function uI(n,r,t){for(var a=E1().e1m(),e=m1(C1(a,10)),i=a.j();i.k();){var l=i.l(),u=l.qb(),s=l.rb(),f=u+`
`+E1().c1m(E1().v1j(n,r,t,s));e.f(f)}return Cr(e)}function sI(n,r,t,a){E1().a1k(a);for(var e=E1().d1m(),i=m1(C1(e,10)),l=e.j();l.k();){var u=l.l(),s=u.qb(),f=u.rb(),_=s+`
`+E1().c1m(E1().v1j(n,r,t,f));i.f(_)}return Cr(i)}function vI(n){return Tm().it(n)}function fI(n,r){var t=d3().ws(qu(n),r);return Cr(t)}function oI(n){var r=d3().xs(qu(n));return Cr(r)}function _I(n,r){return d3().ys(n,r)}function hI(){return'You illustrate subjects for brick mosaics by writing drawing commands. Return ONLY one raw JSON object, with no markdown, in this form: {"background":"#RRGGBB","shapes":[...]}. The canvas is 512 by 512 with 0,0 at the top left. Shapes are painted in order, back to front. Allowed shapes: {"type":"rect","x":0,"y":0,"w":10,"h":10,"r":0,"fill":"#RRGGBB"}, {"type":"ellipse","cx":0,"cy":0,"rx":10,"ry":10,"fill":"#RRGGBB"}, {"type":"polygon","points":[[0,0],[10,0],[10,10]],"fill":"#RRGGBB"}, and {"type":"line","x1":0,"y1":0,"x2":10,"y2":10,"width":4,"color":"#RRGGBB"}. Use 40 to 150 shapes. Make one large, centered, instantly recognizable subject with bold flat colors, strong contrast, simple highlights and shadows, and a plain background. Do not draw text.'}function cI(n){return xE(n)}function dI(n){switch(n){case"gemini":return"gemini-3.8-flash";case"claude":return"claude-sonnet-5-5";default:return"gpt-6.2-sol"}}v(c2).x4=jd,Na=new Ou,X=new Ji,d8=null,Pt=new tv,s9=new St,F0=new z3,Wv=new Gv,$t=new O8,Jt=new D8,R9=new J8,T9=new Y8,L9=new tf,ue=new z9,wf=new df,oe=new kf,jf=new mf,na=new X3,c3=new ra,z5=new M7,H5=new S7,$5=new K5,mh=new ph,ca=new Ce,l4=new p3,T4=new Y4,Z7=new Y7,Cl=new Bl,Gl=new zl,De=new Ne,lt=new it,j3=new ct,t0=new b3,eu=new au,Je=new fi,oi=new fu,cu=new hu,ku=new gu,a6=new Qe,I3=new hi,n8=new Ma,di=new ci,t8=new r8,u4=new bu;export{cC as autoSharpen,oC as buildLevelSize,fC as buildLevelsJson,vC as builderNotes,_I as canTryNextModel,nC as catalogJson,rC as convertMosaic,aC as convertMosaicExtras,dI as defaultModel,UC as designDescribeAsk,HC as designEncode,KC as designParse,XC as designRefineAsk,WC as designSystem,hI as drawingInstructions,GC as editApply,RC as editBegin,TC as editEnd,FC as editFill,QC as editFlags,ZC as editGrid,gC as editLimited,LC as editLine,pC as editLockedMask,SC as editOpen,dC as editOpenExtras,NC as editRect,zC as editRedo,kC as editRefused,wC as editRemaining,OC as editReplace,YC as editRevert,DC as editUndo,tI as exportCart,iI as exportCartName,nI as exportCsv,rI as exportCsvName,mC as exportProBytes,jC as exportProName,lI as exportSummary,PC as extraColorsJson,hC as extrasValid,eI as frameKitJson,aI as frameKitPdf,JC as geminiRetryWait,$C as geminiThinking,cI as imagePrompt,vI as isImageRequest,lC as loadSets,yC as nearestColor,oI as orderImageModels,fI as orderTextModels,sI as parityExtrasRun,uI as parityRun,BC as partColorCount,_C as poolJson,eC as previewMosaicExtras,qC as rebrickableBuiltIn,IC as rebrickableImport,xC as rebrickableInstall,CC as rebrickableWants,tC as rebuildMosaic,iC as rebuildMosaicExtras,bC as searchColors,uC as setListJson,EC as setPartContext,sC as showBuildLevel,AC as studChoicesJson,MC as studPartName,VC as tweakImage};
