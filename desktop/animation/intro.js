var No = { exports: {} }, sn = {};
var fh;
function pg() {
  if (fh) return sn;
  fh = 1;
  var v = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.fragment");
  function A(c, N, H) {
    var Z = null;
    if (H !== void 0 && (Z = "" + H), N.key !== void 0 && (Z = "" + N.key), "key" in N) {
      H = {};
      for (var $ in N)
        $ !== "key" && (H[$] = N[$]);
    } else H = N;
    return N = H.ref, {
      $$typeof: v,
      type: c,
      key: Z,
      ref: N !== void 0 ? N : null,
      props: H
    };
  }
  return sn.Fragment = E, sn.jsx = A, sn.jsxs = A, sn;
}
var ch;
function Eg() {
  return ch || (ch = 1, No.exports = pg()), No.exports;
}
var $l = Eg(), Do = { exports: {} }, rn = {}, Ro = { exports: {} }, Uo = {};
var oh;
function zg() {
  return oh || (oh = 1, (function(v) {
    function E(R, Y) {
      var O = R.length;
      R.push(Y);
      t: for (; 0 < O; ) {
        var Q = O - 1 >>> 1, V = R[Q];
        if (0 < N(V, Y))
          R[Q] = Y, R[O] = V, O = Q;
        else break t;
      }
    }
    function A(R) {
      return R.length === 0 ? null : R[0];
    }
    function c(R) {
      if (R.length === 0) return null;
      var Y = R[0], O = R.pop();
      if (O !== Y) {
        R[0] = O;
        t: for (var Q = 0, V = R.length, Yt = V >>> 1; Q < Yt; ) {
          var Bt = 2 * (Q + 1) - 1, El = R[Bt], r = Bt + 1, _ = R[r];
          if (0 > N(El, O))
            r < V && 0 > N(_, El) ? (R[Q] = _, R[r] = O, Q = r) : (R[Q] = El, R[Bt] = O, Q = Bt);
          else if (r < V && 0 > N(_, O))
            R[Q] = _, R[r] = O, Q = r;
          else break t;
        }
      }
      return Y;
    }
    function N(R, Y) {
      var O = R.sortIndex - Y.sortIndex;
      return O !== 0 ? O : R.id - Y.id;
    }
    if (v.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var H = performance;
      v.unstable_now = function() {
        return H.now();
      };
    } else {
      var Z = Date, $ = Z.now();
      v.unstable_now = function() {
        return Z.now() - $;
      };
    }
    var B = [], st = [], z = 1, b = null, D = 3, gt = !1, _t = !1, ft = !1, F = !1, lt = typeof setTimeout == "function" ? setTimeout : null, et = typeof clearTimeout == "function" ? clearTimeout : null, cl = typeof setImmediate < "u" ? setImmediate : null;
    function Ft(R) {
      for (var Y = A(st); Y !== null; ) {
        if (Y.callback === null) c(st);
        else if (Y.startTime <= R)
          c(st), Y.sortIndex = Y.expirationTime, E(B, Y);
        else break;
        Y = A(st);
      }
    }
    function Kt(R) {
      if (ft = !1, Ft(R), !_t)
        if (A(B) !== null)
          _t = !0, M || (M = !0, Lt());
        else {
          var Y = A(st);
          Y !== null && Dt(Kt, Y.startTime - R);
        }
    }
    var M = !1, K = -1, P = 5, I = -1;
    function kt() {
      return F ? !0 : !(v.unstable_now() - I < P);
    }
    function Mt() {
      if (F = !1, M) {
        var R = v.unstable_now();
        I = R;
        var Y = !0;
        try {
          t: {
            _t = !1, ft && (ft = !1, et(K), K = -1), gt = !0;
            var O = D;
            try {
              l: {
                for (Ft(R), b = A(B); b !== null && !(b.expirationTime > R && kt()); ) {
                  var Q = b.callback;
                  if (typeof Q == "function") {
                    b.callback = null, D = b.priorityLevel;
                    var V = Q(
                      b.expirationTime <= R
                    );
                    if (R = v.unstable_now(), typeof V == "function") {
                      b.callback = V, Ft(R), Y = !0;
                      break l;
                    }
                    b === A(B) && c(B), Ft(R);
                  } else c(B);
                  b = A(B);
                }
                if (b !== null) Y = !0;
                else {
                  var Yt = A(st);
                  Yt !== null && Dt(
                    Kt,
                    Yt.startTime - R
                  ), Y = !1;
                }
              }
              break t;
            } finally {
              b = null, D = O, gt = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? Lt() : M = !1;
        }
      }
    }
    var Lt;
    if (typeof cl == "function")
      Lt = function() {
        cl(Mt);
      };
    else if (typeof MessageChannel < "u") {
      var tl = new MessageChannel(), gl = tl.port2;
      tl.port1.onmessage = Mt, Lt = function() {
        gl.postMessage(null);
      };
    } else
      Lt = function() {
        lt(Mt, 0);
      };
    function Dt(R, Y) {
      K = lt(function() {
        R(v.unstable_now());
      }, Y);
    }
    v.unstable_IdlePriority = 5, v.unstable_ImmediatePriority = 1, v.unstable_LowPriority = 4, v.unstable_NormalPriority = 3, v.unstable_Profiling = null, v.unstable_UserBlockingPriority = 2, v.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, v.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : P = 0 < R ? Math.floor(1e3 / R) : 5;
    }, v.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, v.unstable_next = function(R) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = D;
      }
      var O = D;
      D = Y;
      try {
        return R();
      } finally {
        D = O;
      }
    }, v.unstable_requestPaint = function() {
      F = !0;
    }, v.unstable_runWithPriority = function(R, Y) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var O = D;
      D = R;
      try {
        return Y();
      } finally {
        D = O;
      }
    }, v.unstable_scheduleCallback = function(R, Y, O) {
      var Q = v.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? Q + O : Q) : O = Q, R) {
        case 1:
          var V = -1;
          break;
        case 2:
          V = 250;
          break;
        case 5:
          V = 1073741823;
          break;
        case 4:
          V = 1e4;
          break;
        default:
          V = 5e3;
      }
      return V = O + V, R = {
        id: z++,
        callback: Y,
        priorityLevel: R,
        startTime: O,
        expirationTime: V,
        sortIndex: -1
      }, O > Q ? (R.sortIndex = O, E(st, R), A(B) === null && R === A(st) && (ft ? (et(K), K = -1) : ft = !0, Dt(Kt, O - Q))) : (R.sortIndex = V, E(B, R), _t || gt || (_t = !0, M || (M = !0, Lt()))), R;
    }, v.unstable_shouldYield = kt, v.unstable_wrapCallback = function(R) {
      var Y = D;
      return function() {
        var O = D;
        D = Y;
        try {
          return R.apply(this, arguments);
        } finally {
          D = O;
        }
      };
    };
  })(Uo)), Uo;
}
var sh;
function _g() {
  return sh || (sh = 1, Ro.exports = zg()), Ro.exports;
}
var Mo = { exports: {} }, J = {};
var rh;
function Ag() {
  if (rh) return J;
  rh = 1;
  var v = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.portal"), A = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), H = /* @__PURE__ */ Symbol.for("react.consumer"), Z = /* @__PURE__ */ Symbol.for("react.context"), $ = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), st = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), D = /* @__PURE__ */ Symbol.for("react.view_transition"), gt = Symbol.iterator;
  function _t(r) {
    return r === null || typeof r != "object" ? null : (r = gt && r[gt] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var ft = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, F = Object.assign, lt = {};
  function et(r, _, G) {
    this.props = r, this.context = _, this.refs = lt, this.updater = G || ft;
  }
  et.prototype.isReactComponent = {}, et.prototype.setState = function(r, _) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, _, "setState");
  }, et.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function cl() {
  }
  cl.prototype = et.prototype;
  function Ft(r, _, G) {
    this.props = r, this.context = _, this.refs = lt, this.updater = G || ft;
  }
  var Kt = Ft.prototype = new cl();
  Kt.constructor = Ft, F(Kt, et.prototype), Kt.isPureReactComponent = !0;
  var M = Array.isArray;
  function K() {
  }
  var P = { H: null, A: null, T: null, S: null }, I = Object.prototype.hasOwnProperty;
  function kt(r, _, G) {
    var q = G.ref;
    return {
      $$typeof: v,
      type: r,
      key: _,
      ref: q !== void 0 ? q : null,
      props: G
    };
  }
  function Mt(r, _) {
    return kt(r.type, _, r.props);
  }
  function Lt(r) {
    return typeof r == "object" && r !== null && r.$$typeof === v;
  }
  function tl(r) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(G) {
      return _[G];
    });
  }
  var gl = /\/+/g;
  function Dt(r, _) {
    return typeof r == "object" && r !== null && r.key != null ? tl("" + r.key) : _.toString(36);
  }
  function R(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(K, K) : (r.status = "pending", r.then(
          function(_) {
            r.status === "pending" && (r.status = "fulfilled", r.value = _);
          },
          function(_) {
            r.status === "pending" && (r.status = "rejected", r.reason = _);
          }
        )), r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function Y(r, _, G, q, ut) {
    var rt = typeof r;
    (rt === "undefined" || rt === "boolean") && (r = null);
    var ht = !1;
    if (r === null) ht = !0;
    else
      switch (rt) {
        case "bigint":
        case "string":
        case "number":
          ht = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case v:
            case E:
              ht = !0;
              break;
            case z:
              return ht = r._init, Y(
                ht(r._payload),
                _,
                G,
                q,
                ut
              );
          }
      }
    if (ht)
      return ut = ut(r), ht = q === "" ? "." + Dt(r, 0) : q, M(ut) ? (G = "", ht != null && (G = ht.replace(gl, "$&/") + "/"), Y(ut, _, G, "", function(dt) {
        return dt;
      })) : ut != null && (Lt(ut) && (ut = Mt(
        ut,
        G + (ut.key == null || r && r.key === ut.key ? "" : ("" + ut.key).replace(
          gl,
          "$&/"
        ) + "/") + ht
      )), _.push(ut)), 1;
    ht = 0;
    var L = q === "" ? "." : q + ":";
    if (M(r))
      for (var x = 0; x < r.length; x++)
        q = r[x], rt = L + Dt(q, x), ht += Y(
          q,
          _,
          G,
          rt,
          ut
        );
    else if (x = _t(r), typeof x == "function")
      for (r = x.call(r), x = 0; !(q = r.next()).done; )
        q = q.value, rt = L + Dt(q, x++), ht += Y(
          q,
          _,
          G,
          rt,
          ut
        );
    else if (rt === "object") {
      if (typeof r.then == "function")
        return Y(
          R(r),
          _,
          G,
          q,
          ut
        );
      throw _ = String(r), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ht;
  }
  function O(r, _, G) {
    if (r == null) return r;
    var q = [], ut = 0;
    return Y(r, q, "", "", function(rt) {
      return _.call(G, rt, ut++);
    }), q;
  }
  function Q(r) {
    if (r._status === -1) {
      var _ = r._result, G = _();
      G.then(
        function(q) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = q, G.status === void 0 && (G.status = "fulfilled", G.value = q));
        },
        function(q) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = q, G.status === void 0 && (G.status = "rejected", G.reason = q));
        }
      ), r._status === -1 && (r._status = 0, r._result = G);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var V = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  };
  function Yt(r) {
    var _ = P.T, G = {};
    G.types = _ !== null ? _.types : null, P.T = G;
    try {
      var q = r(), ut = P.S;
      ut !== null && ut(G, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(K, V);
    } catch (rt) {
      V(rt);
    } finally {
      _ !== null && G.types !== null && (_.types = G.types), P.T = _;
    }
  }
  function Bt(r) {
    var _ = P.T;
    if (_ !== null) {
      var G = _.types;
      G === null ? _.types = [r] : G.indexOf(r) === -1 && G.push(r);
    } else Yt(Bt.bind(null, r));
  }
  var El = {
    map: O,
    forEach: function(r, _, G) {
      O(
        r,
        function() {
          _.apply(this, arguments);
        },
        G
      );
    },
    count: function(r) {
      var _ = 0;
      return O(r, function() {
        _++;
      }), _;
    },
    toArray: function(r) {
      return O(r, function(_) {
        return _;
      }) || [];
    },
    only: function(r) {
      if (!Lt(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return J.Activity = b, J.Children = El, J.Component = et, J.Fragment = A, J.Profiler = N, J.PureComponent = Ft, J.StrictMode = c, J.Suspense = B, J.ViewTransition = D, J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, J.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return P.H.useMemoCache(r);
    }
  }, J.addTransitionType = Bt, J.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, J.cacheSignal = function() {
    return null;
  }, J.cloneElement = function(r, _, G) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var q = F({}, r.props), ut = r.key;
    if (_ != null)
      for (rt in _.key !== void 0 && (ut = "" + _.key), _)
        !I.call(_, rt) || rt === "key" || rt === "__self" || rt === "__source" || rt === "ref" && _.ref === void 0 || (q[rt] = _[rt]);
    var rt = arguments.length - 2;
    if (rt === 1) q.children = G;
    else if (1 < rt) {
      for (var ht = Array(rt), L = 0; L < rt; L++)
        ht[L] = arguments[L + 2];
      q.children = ht;
    }
    return kt(r.type, ut, q);
  }, J.createContext = function(r) {
    return r = {
      $$typeof: Z,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: H,
      _context: r
    }, r;
  }, J.createElement = function(r, _, G) {
    var q, ut = {}, rt = null;
    if (_ != null)
      for (q in _.key !== void 0 && (rt = "" + _.key), _)
        I.call(_, q) && q !== "key" && q !== "__self" && q !== "__source" && (ut[q] = _[q]);
    var ht = arguments.length - 2;
    if (ht === 1) ut.children = G;
    else if (1 < ht) {
      for (var L = Array(ht), x = 0; x < ht; x++)
        L[x] = arguments[x + 2];
      ut.children = L;
    }
    if (r && r.defaultProps)
      for (q in ht = r.defaultProps, ht)
        ut[q] === void 0 && (ut[q] = ht[q]);
    return kt(r, rt, ut);
  }, J.createRef = function() {
    return { current: null };
  }, J.forwardRef = function(r) {
    return { $$typeof: $, render: r };
  }, J.isValidElement = Lt, J.lazy = function(r) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: r },
      _init: Q
    };
  }, J.memo = function(r, _) {
    return {
      $$typeof: st,
      type: r,
      compare: _ === void 0 ? null : _
    };
  }, J.startTransition = Yt, J.unstable_useCacheRefresh = function() {
    return P.H.useCacheRefresh();
  }, J.use = function(r) {
    return P.H.use(r);
  }, J.useActionState = function(r, _, G) {
    return P.H.useActionState(r, _, G);
  }, J.useCallback = function(r, _) {
    return P.H.useCallback(r, _);
  }, J.useContext = function(r) {
    return P.H.useContext(r);
  }, J.useDebugValue = function() {
  }, J.useDeferredValue = function(r, _) {
    return P.H.useDeferredValue(r, _);
  }, J.useEffect = function(r, _) {
    return P.H.useEffect(r, _);
  }, J.useEffectEvent = function(r) {
    return P.H.useEffectEvent(r);
  }, J.useId = function() {
    return P.H.useId();
  }, J.useImperativeHandle = function(r, _, G) {
    return P.H.useImperativeHandle(r, _, G);
  }, J.useInsertionEffect = function(r, _) {
    return P.H.useInsertionEffect(r, _);
  }, J.useLayoutEffect = function(r, _) {
    return P.H.useLayoutEffect(r, _);
  }, J.useMemo = function(r, _) {
    return P.H.useMemo(r, _);
  }, J.useOptimistic = function(r, _) {
    return P.H.useOptimistic(r, _);
  }, J.useReducer = function(r, _, G) {
    return P.H.useReducer(r, _, G);
  }, J.useRef = function(r) {
    return P.H.useRef(r);
  }, J.useState = function(r) {
    return P.H.useState(r);
  }, J.useSyncExternalStore = function(r, _, G) {
    return P.H.useSyncExternalStore(
      r,
      _,
      G
    );
  }, J.useTransition = function() {
    return P.H.useTransition();
  }, J.version = "19.3.1", J;
}
var dh;
function wo() {
  return dh || (dh = 1, Mo.exports = Ag()), Mo.exports;
}
var Co = { exports: {} }, fl = {};
var hh;
function Og() {
  if (hh) return fl;
  hh = 1;
  var v = wo();
  function E(z) {
    var b = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var D = 2; D < arguments.length; D++)
        b += "&args[]=" + encodeURIComponent(arguments[D]);
    }
    return "Minified React error #" + z + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function A() {
  }
  var c = {
    d: {
      f: A,
      r: function() {
        throw Error(E(522));
      },
      D: A,
      C: A,
      L: A,
      m: A,
      X: A,
      S: A,
      M: A
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), H = /* @__PURE__ */ Symbol.for("react.recoverable"), Z = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function $(z, b, D) {
    var gt = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: gt == null ? null : gt === Z ? Z : "" + gt,
      children: z,
      containerInfo: b,
      implementation: D
    };
  }
  var B = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function st(z, b) {
    if (z === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return fl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, fl.browser = function(z) {
    return { $$typeof: H, _reason: z };
  }, fl.createPortal = function(z, b) {
    var D = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(E(299));
    return $(z, b, null, D);
  }, fl.flushSync = function(z) {
    var b = B.T, D = c.p;
    try {
      if (B.T = null, c.p = 2, z) return z();
    } finally {
      B.T = b, c.p = D, c.d.f();
    }
  }, fl.preconnect = function(z, b) {
    typeof z == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, c.d.C(z, b));
  }, fl.prefetchDNS = function(z) {
    typeof z == "string" && c.d.D(z);
  }, fl.preinit = function(z, b) {
    if (typeof z == "string" && b && typeof b.as == "string") {
      var D = b.as, gt = st(D, b.crossOrigin), _t = typeof b.integrity == "string" ? b.integrity : void 0, ft = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      D === "style" ? c.d.S(
        z,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: gt,
          integrity: _t,
          fetchPriority: ft
        }
      ) : D === "script" && c.d.X(z, {
        crossOrigin: gt,
        integrity: _t,
        fetchPriority: ft,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, fl.preinitModule = function(z, b) {
    if (typeof z == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var D = st(
            b.as,
            b.crossOrigin
          );
          c.d.M(z, {
            crossOrigin: D,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && c.d.M(z);
  }, fl.preload = function(z, b) {
    if (typeof z == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var D = b.as, gt = st(D, b.crossOrigin);
      c.d.L(z, D, {
        crossOrigin: gt,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, fl.preloadModule = function(z, b) {
    if (typeof z == "string")
      if (b) {
        var D = st(b.as, b.crossOrigin);
        c.d.m(z, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: D,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else c.d.m(z);
  }, fl.requestFormReset = function(z) {
    c.d.r(z);
  }, fl.unstable_batchedUpdates = function(z, b) {
    return z(b);
  }, fl.useFormState = function(z, b, D) {
    return B.H.useFormState(z, b, D);
  }, fl.useFormStatus = function() {
    return B.H.useHostTransitionStatus();
  }, fl.version = "19.3.1", fl;
}
var mh;
function xg() {
  if (mh) return Co.exports;
  mh = 1;
  function v() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v);
      } catch (E) {
        console.error(E);
      }
  }
  return v(), Co.exports = Og(), Co.exports;
}
var gh;
function Ng() {
  if (gh) return rn;
  gh = 1;
  var v = _g(), E = wo(), A = xg();
  function c(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function H(t) {
    for (var l = t, e = l; e && !e.alternate; )
      l = e, (l.flags & 4098) !== 0 && (t = l.return), e = l.return;
    for (; l.return; ) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function Z(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function $(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function B(t) {
    if (H(t) !== t)
      throw Error(c(188));
  }
  function st(t) {
    var l = t.alternate;
    if (!l) {
      if (l = H(t), l === null) throw Error(c(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return B(u), t;
          if (n === a) return B(u), l;
          n = n.sibling;
        }
        throw Error(c(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, f = u.child; f; ) {
          if (f === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (f === a) {
            i = !0, a = u, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (f === a) {
              i = !0, a = n, e = u;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(c(189));
        }
      }
      if (e.alternate !== a) throw Error(c(190));
    }
    if (e.tag !== 3) throw Error(c(188));
    return e.stateNode.current === e ? t : l;
  }
  function z(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = z(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  function b(t, l, e, a, u, n) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, u, n) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && b(
        t.child,
        l,
        e,
        a,
        u,
        n
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function D(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function gt(t) {
    var l = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return l;
  }
  function _t(t) {
    var l = [null, null], e = D(t);
    return e === null || ft(
      l,
      t,
      e.child,
      { foundSelf: !1 }
    ), l;
  }
  function ft(t, l, e, a) {
    for (; e !== null; ) {
      if (e === l) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && ft(
        t,
        l,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function F(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var lt = null, et = null;
  function cl(t, l, e) {
    return t === e ? !0 : t === l ? (lt = t, !0) : !1;
  }
  function Ft(t, l, e) {
    return t === e ? (et = t, !1) : t === l ? (et !== null && (lt = t), !0) : !1;
  }
  function Kt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function M(t, l, e) {
    for (var a = 0, u = t; u; u = e(u)) a++;
    u = 0;
    for (var n = l; n; n = e(n)) u++;
    for (; 0 < a - u; ) t = e(t), a--;
    for (; 0 < u - a; ) l = e(l), u--;
    for (; a--; ) {
      if (t === l || l !== null && t === l.alternate)
        return t;
      t = e(t), l = e(l);
    }
    return null;
  }
  var K = Object.assign, P = /* @__PURE__ */ Symbol.for("react.element"), I = /* @__PURE__ */ Symbol.for("react.transitional.element"), kt = /* @__PURE__ */ Symbol.for("react.portal"), Mt = /* @__PURE__ */ Symbol.for("react.fragment"), Lt = /* @__PURE__ */ Symbol.for("react.strict_mode"), tl = /* @__PURE__ */ Symbol.for("react.profiler"), gl = /* @__PURE__ */ Symbol.for("react.consumer"), Dt = /* @__PURE__ */ Symbol.for("react.context"), R = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), O = /* @__PURE__ */ Symbol.for("react.suspense_list"), Q = /* @__PURE__ */ Symbol.for("react.memo"), V = /* @__PURE__ */ Symbol.for("react.lazy"), Yt = /* @__PURE__ */ Symbol.for("react.activity"), Bt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), El = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), r = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), G = Symbol.iterator;
  function q(t) {
    return t === null || typeof t != "object" ? null : (t = G && t[G] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ut = /* @__PURE__ */ Symbol.for("react.client.reference");
  function rt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ut ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Mt:
        return "Fragment";
      case tl:
        return "Profiler";
      case Lt:
        return "StrictMode";
      case Y:
        return "Suspense";
      case O:
        return "SuspenseList";
      case Yt:
        return "Activity";
      case r:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case kt:
          return "Portal";
        case Dt:
          return t.displayName || "Context";
        case gl:
          return (t._context.displayName || "Context") + ".Consumer";
        case R:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Q:
          return l = t.displayName || null, l !== null ? l : rt(t.type) || "Memo";
        case V:
          l = t._payload, t = t._init;
          try {
            return rt(t(l));
          } catch {
          }
      }
    return null;
  }
  var ht = Array.isArray, L = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, x = A.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, dt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, tt = [], Ct = -1;
  function Gt(t) {
    return { current: t };
  }
  function Rt(t) {
    0 > Ct || (t.current = tt[Ct], tt[Ct] = null, Ct--);
  }
  function yt(t, l) {
    Ct++, tt[Ct] = t.current, t.current = l;
  }
  var Tt = Gt(null), Zl = Gt(null), sl = Gt(null), Aa = Gt(null);
  function ta(t, l) {
    switch (yt(sl, l), yt(Zl, t), yt(Tt, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? vd(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = vd(l), t = yd(l, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Rt(Tt), yt(Tt, t);
  }
  function Ae() {
    Rt(Tt), Rt(Zl), Rt(sl);
  }
  function gu(t) {
    var l = t.memoizedState;
    l !== null && (du._currentValue = l.memoizedState, yt(Aa, t)), l = Tt.current;
    var e = yd(l, t.type);
    l !== e && (yt(Zl, t), yt(Tt, e));
  }
  function mn(t) {
    Zl.current === t && (Rt(Tt), Rt(Zl)), Aa.current === t && (Rt(Aa), du._currentValue = dt);
  }
  var Ji, qo;
  function Oe(t) {
    if (Ji === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        Ji = l && l[1] || "", qo = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ji + t + qo;
  }
  var Fi = !1;
  function ki(t, l) {
    if (!t || Fi) return "";
    Fi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var p = function() {
                throw Error();
              };
              if (Object.defineProperty(p.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(p, []);
                } catch (U) {
                  var d = U;
                }
                Reflect.construct(t, [], p);
              } else {
                try {
                  p.call();
                } catch (U) {
                  d = U;
                }
                p = !1;
                try {
                  var y = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), p = !0, new t();
                } finally {
                  p && (y !== void 0 ? Object.defineProperty(t.prototype, "props", y) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                d = U;
              }
              (p = t()) && typeof p.catch == "function" && p.catch(function() {
              });
            }
          } catch (U) {
            if (U && d && typeof U.stack == "string")
              return [U.stack, d.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var o = i.split(`
`), m = f.split(`
`);
        for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < m.length && !m[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === o.length || u === m.length)
          for (a = o.length - 1, u = m.length - 1; 1 <= a && 0 <= u && o[a] !== m[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (o[a] !== m[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || o[a] !== m[u]) {
                  var S = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", t.displayName)), S;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Fi = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? Oe(e) : "";
  }
  function Ah(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Oe(t.type);
      case 16:
        return Oe("Lazy");
      case 13:
        return t.child !== l && l !== null ? Oe("Suspense Fallback") : Oe("Suspense");
      case 19:
        return Oe("SuspenseList");
      case 0:
      case 15:
        return ki(t.type, !1);
      case 11:
        return ki(t.type.render, !1);
      case 1:
        return ki(t.type, !0);
      case 31:
        return Oe("Activity");
      case 30:
        return Oe("ViewTransition");
      default:
        return "";
    }
  }
  function Lo(t) {
    try {
      var l = "", e = null;
      do
        l += Ah(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Wi = Object.prototype.hasOwnProperty, $i = v.unstable_scheduleCallback, Ii = v.unstable_cancelCallback, Oh = v.unstable_shouldYield, xh = v.unstable_requestPaint, zl = v.unstable_now, Nh = v.unstable_getCurrentPriorityLevel, Yo = v.unstable_ImmediatePriority, Go = v.unstable_UserBlockingPriority, gn = v.unstable_NormalPriority, Dh = v.unstable_LowPriority, Xo = v.unstable_IdlePriority, Rh = v.log, Uh = v.unstable_setDisableYieldValue, vu = null, _l = null;
  function xe(t) {
    if (typeof Rh == "function" && Uh(t), _l && typeof _l.setStrictMode == "function")
      try {
        _l.setStrictMode(vu, t);
      } catch {
      }
  }
  var Al = Math.clz32 ? Math.clz32 : Hh, Mh = Math.log, Ch = Math.LN2;
  function Hh(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Mh(t) / Ch | 0) | 0;
  }
  var vn = 256, yn = 262144, Sn = 4194304;
  function la(t) {
    var l = t & 42;
    if (l !== 0) return l;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function bn(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = la(a) : (i &= f, i !== 0 ? u = la(i) : e || (e = f & ~t, e !== 0 && (u = la(e))))) : (f = a & ~n, f !== 0 ? u = la(f) : i !== 0 ? u = la(i) : e || (e = a & ~t, e !== 0 && (u = la(e)))), u === 0 ? 0 : l !== 0 && l !== u && (l & n) === 0 && (n = u & -u, e = l & -l, n >= e || n === 32 && (e & 4194048) !== 0) ? l : u;
  }
  function yu(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function jo(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var a = 31 - Al(e), u = 1 << a;
        l |= t[a], e &= ~u;
      }
    return l;
  }
  function Bh(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Qo() {
    var t = Sn;
    return Sn <<= 1, (Sn & 62914560) === 0 && (Sn = 4194304), t;
  }
  function Pi(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function Su(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function wh(t, l, e, a, u, n) {
    var i = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var f = t.entanglements, o = t.expirationTimes, m = t.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var S = 31 - Al(e), p = 1 << S;
      f[S] = 0, o[S] = -1;
      var d = m[S];
      if (d !== null)
        for (m[S] = null, S = 0; S < d.length; S++) {
          var y = d[S];
          y !== null && (y.lane &= -536870913);
        }
      e &= ~p;
    }
    a !== 0 && Zo(t, a, 0), n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(i & ~l));
  }
  function Zo(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var a = 31 - Al(l);
    t.entangledLanes |= l, t.entanglements[a] = t.entanglements[a] | 1073741824 | e & 261930;
  }
  function Vo(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var a = 31 - Al(e), u = 1 << a;
      u & l | t[a] & l && (t[a] |= l), e &= ~u;
    }
  }
  function Ko(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : tf(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function tf(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function lf(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Jo() {
    var t = x.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : th(t.type));
  }
  function Fo(t, l) {
    var e = x.p;
    try {
      return x.p = t, l();
    } finally {
      x.p = e;
    }
  }
  var oe = Math.random().toString(36).slice(2), ll = "__reactFiber$" + oe, vl = "__reactProps$" + oe, Oa = "__reactContainer$" + oe, ko = "__reactEvents$" + oe, qh = "__reactListeners$" + oe, Lh = "__reactHandles$" + oe, Wo = "__reactResources$" + oe, bu = "__reactMarker$" + oe, Tn = "__reactLoad$" + oe;
  function pn(t) {
    delete t[ll], delete t[vl], delete t[qh], delete t[Lh];
  }
  function ea(t) {
    var l;
    if (l = t[ll]) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[Oa] || e[ll]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = Hd(t); t !== null; ) {
            if (e = t[ll]) return e;
            t = Hd(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function xa(t) {
    if (t = t[ll] || t[Oa]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function Tu(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(c(33));
  }
  function Na(t) {
    var l = t[Wo];
    return l || (l = t[Wo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Wt(t) {
    t[bu] = !0;
  }
  function $o(t) {
    t[Tn] = void 0;
  }
  var Io = /* @__PURE__ */ new Set(), Po = {};
  function aa(t, l) {
    Da(t, l), Da(t + "Capture", l);
  }
  function Da(t, l) {
    for (Po[t] = l, t = 0; t < l.length; t++)
      Io.add(l[t]);
  }
  var Yh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), t0 = {}, l0 = {};
  function Gh(t) {
    return Wi.call(l0, t) ? !0 : Wi.call(t0, t) ? !1 : Yh.test(t) ? l0[t] = !0 : (t0[t] = !0, !1);
  }
  var vt = !1;
  function e0() {
    var t = vt;
    return vt = !1, t;
  }
  function En(t, l, e) {
    if (Gh(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function zn(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function se(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, a);
    }
  }
  function Ol(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function a0(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function Xh(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(t, l, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function ef(t) {
    if (!t._valueTracker) {
      var l = a0(t) ? "checked" : "value";
      t._valueTracker = Xh(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function u0(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), a = "";
    return t && (a = a0(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== e ? (l.setValue(t), !0) : !1;
  }
  var jh = /[\n"\\]/g;
  function Bl(t) {
    return t.replace(
      jh,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function af(t, l, e, a, u, n, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), l != null ? i === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + Ol(l)) : t.value !== "" + Ol(l) && (t.value = "" + Ol(l)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), l != null ? i === "number" && t.value == l ? uf(t, Ol(t.value)) : uf(t, Ol(l)) : e != null ? uf(t, Ol(e)) : a != null && t.removeAttribute("value"), u == null && n != null && (t.defaultChecked = !!n), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Ol(f) : t.removeAttribute("name");
  }
  function n0(t, l, e, a, u, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), l != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || l != null)) {
        ef(t);
        return;
      }
      e = e != null ? "" + Ol(e) : "", l = l != null ? "" + Ol(l) : e, f || l === t.value || (t.value = l), t.defaultValue = l;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), ef(t);
  }
  function uf(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function Ra(t, l, e, a) {
    if (t = t.options, l) {
      l = {};
      for (var u = 0; u < e.length; u++)
        l["$" + e[u]] = !0;
      for (e = 0; e < t.length; e++)
        u = l.hasOwnProperty("$" + t[e].value), t[e].selected !== u && (t[e].selected = u), u && a && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + Ol(e), l = null, u = 0; u < t.length; u++) {
        if (t[u].value === e) {
          t[u].selected = !0, a && (t[u].defaultSelected = !0);
          return;
        }
        l !== null || t[u].disabled || (l = t[u]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function i0(t, l, e) {
    if (l != null && (l = "" + Ol(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + Ol(e) : "";
  }
  function f0(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(c(92));
        if (ht(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), l = e;
    }
    e = Ol(l), t.defaultValue = e, a = t.textContent, a === e && a !== "" && a !== null && (t.value = a), ef(t);
  }
  function Ua(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Qh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function c0(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : a ? t.setProperty(l, e) : typeof e != "number" || e === 0 || Qh.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function o0(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(c(62));
    if (t = t.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || l != null && l.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", vt = !0);
      for (var u in l)
        a = l[u], l.hasOwnProperty(u) && e[u] !== a && (c0(t, u, a), vt = !0);
    } else
      for (var n in l)
        l.hasOwnProperty(n) && c0(t, n, l[n]);
  }
  function nf(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Zh = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Vh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _n(t) {
    return Vh.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Il() {
  }
  var ff = null;
  function cf(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ma = null, Ca = null;
  function s0(t) {
    var l = xa(t);
    if (l && (t = l.stateNode)) {
      var e = t[vl] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (af(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Bl(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var u = a[vl] || null;
                if (!u) throw Error(c(90));
                af(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (l = 0; l < e.length; l++)
              a = e[l], a.form === t.form && u0(a);
          }
          break t;
        case "textarea":
          i0(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && Ra(t, !!e.multiple, l, !1);
      }
    }
  }
  var of = !1;
  function r0(t, l, e) {
    if (of) return t(l, e);
    of = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (of = !1, (Ma !== null || Ca !== null) && (_i(), Ma && (l = Ma, t = Ca, Ca = Ma = null, s0(l), t)))
        for (l = 0; l < t.length; l++) s0(t[l]);
    }
  }
  function pu(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[vl] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function")
      throw Error(
        c(231, l, typeof e)
      );
    return e;
  }
  var re = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), sf = !1;
  if (re)
    try {
      var Eu = {};
      Object.defineProperty(Eu, "passive", {
        get: function() {
          sf = !0;
        }
      }), window.addEventListener("test", Eu, Eu), window.removeEventListener("test", Eu, Eu);
    } catch {
      sf = !1;
    }
  var Ne = null, rf = null, An = null;
  function d0() {
    if (An) return An;
    var t, l = rf, e = l.length, a, u = "value" in Ne ? Ne.value : Ne.textContent, n = u.length;
    for (t = 0; t < e && l[t] === u[t]; t++) ;
    var i = e - t;
    for (a = 1; a <= i && l[e - a] === u[n - a]; a++) ;
    return An = u.slice(t, 1 < a ? 1 - a : void 0);
  }
  function On(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function xn() {
    return !0;
  }
  function h0() {
    return !1;
  }
  function rl(t) {
    function l(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (e = t[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? xn : h0, this.isPropagationStopped = h0, this;
    }
    return K(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = xn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = xn);
      },
      persist: function() {
      },
      isPersistent: xn
    }), l;
  }
  var De = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = rl(De), zu = K({}, De, { view: 0, detail: 0 }), Kh = rl(zu), df, hf, _u, Dn = K({}, zu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: gf,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== _u && (_u && t.type === "mousemove" ? (df = t.screenX - _u.screenX, hf = t.screenY - _u.screenY) : hf = df = 0, _u = t), df);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : hf;
    }
  }), m0 = rl(Dn), Jh = K({}, Dn, { dataTransfer: 0 }), Fh = rl(Jh), kh = K({}, zu, { relatedTarget: 0 }), mf = rl(kh), Wh = K({}, De, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $h = rl(Wh), Ih = K({}, De, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Ph = rl(Ih), tm = K({}, De, { data: 0 }), g0 = rl(tm), lm = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, em = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, am = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function um(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = am[t]) ? !!l[t] : !1;
  }
  function gf() {
    return um;
  }
  var nm = K({}, zu, {
    key: function(t) {
      if (t.key) {
        var l = lm[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = On(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? em[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: gf,
    charCode: function(t) {
      return t.type === "keypress" ? On(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? On(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), im = rl(nm), fm = K({}, Dn, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), v0 = rl(fm), cm = K({}, De, { submitter: 0 }), om = rl(cm), sm = K({}, zu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: gf
  }), rm = rl(sm), dm = K({}, De, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), hm = rl(dm), mm = K({}, Dn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), gm = rl(mm), vm = K({}, De, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ym = rl(vm), Sm = [9, 13, 27, 32], vf = re && "CompositionEvent" in window, Au = null;
  re && "documentMode" in document && (Au = document.documentMode);
  var bm = re && "TextEvent" in window && !Au, y0 = re && (!vf || Au && 8 < Au && 11 >= Au), S0 = " ", b0 = !1;
  function T0(t, l) {
    switch (t) {
      case "keyup":
        return Sm.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function p0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ha = !1;
  function Tm(t, l) {
    switch (t) {
      case "compositionend":
        return p0(l);
      case "keypress":
        return l.which !== 32 ? null : (b0 = !0, S0);
      case "textInput":
        return t = l.data, t === S0 && b0 ? null : t;
      default:
        return null;
    }
  }
  function pm(t, l) {
    if (Ha)
      return t === "compositionend" || !vf && T0(t, l) ? (t = d0(), An = rf = Ne = null, Ha = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return y0 && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var Em = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function E0(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!Em[t.type] : l === "textarea";
  }
  function z0(t, l, e, a) {
    Ma ? Ca ? Ca.push(a) : Ca = [a] : Ma = a, l = Ri(l, "onChange"), 0 < l.length && (e = new Nn(
      "onChange",
      "change",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }));
  }
  var Ou = null, xu = null;
  function zm(t) {
    sd(t, 0);
  }
  function Rn(t) {
    var l = Tu(t);
    if (u0(l)) return t;
  }
  function _0(t, l) {
    if (t === "change") return l;
  }
  var A0 = !1;
  if (re) {
    var yf;
    if (re) {
      var Sf = "oninput" in document;
      if (!Sf) {
        var O0 = document.createElement("div");
        O0.setAttribute("oninput", "return;"), Sf = typeof O0.oninput == "function";
      }
      yf = Sf;
    } else yf = !1;
    A0 = yf && (!document.documentMode || 9 < document.documentMode);
  }
  function x0() {
    Ou && (Ou.detachEvent("onpropertychange", N0), xu = Ou = null);
  }
  function N0(t) {
    if (t.propertyName === "value" && Rn(xu)) {
      var l = [];
      z0(
        l,
        xu,
        t,
        cf(t)
      ), r0(zm, l);
    }
  }
  function _m(t, l, e) {
    t === "focusin" ? (x0(), Ou = l, xu = e, Ou.attachEvent("onpropertychange", N0)) : t === "focusout" && x0();
  }
  function Am(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Rn(xu);
  }
  function Om(t, l) {
    if (t === "click") return Rn(l);
  }
  function xm(t, l) {
    if (t === "input" || t === "change")
      return Rn(l);
  }
  function Nm(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var xl = typeof Object.is == "function" ? Object.is : Nm;
  function Nu(t, l) {
    if (xl(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Wi.call(l, u) || !xl(t[u], l[u]))
        return !1;
    }
    return !0;
  }
  function bf(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function D0(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function R0(t, l) {
    var e = D0(t);
    t = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = t + e.textContent.length, t <= l && a >= l)
          return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = D0(e);
    }
  }
  function U0(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? U0(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function M0(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = bf(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = bf(t.document);
    }
    return l;
  }
  function Tf(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var Dm = re && "documentMode" in document && 11 >= document.documentMode, Ba = null, pf = null, Du = null, Ef = !1;
  function C0(t, l, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Ef || Ba == null || Ba !== bf(a) || (a = Ba, "selectionStart" in a && Tf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Du && Nu(Du, a) || (Du = a, a = Ri(pf, "onSelect"), 0 < a.length && (l = new Nn(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: a }), l.target = Ba)));
  }
  function ua(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var wa = {
    animationend: ua("Animation", "AnimationEnd"),
    animationiteration: ua("Animation", "AnimationIteration"),
    animationstart: ua("Animation", "AnimationStart"),
    transitionrun: ua("Transition", "TransitionRun"),
    transitionstart: ua("Transition", "TransitionStart"),
    transitioncancel: ua("Transition", "TransitionCancel"),
    transitionend: ua("Transition", "TransitionEnd")
  }, zf = {}, H0 = {};
  re && (H0 = document.createElement("div").style, "AnimationEvent" in window || (delete wa.animationend.animation, delete wa.animationiteration.animation, delete wa.animationstart.animation), "TransitionEvent" in window || delete wa.transitionend.transition);
  function na(t) {
    if (zf[t]) return zf[t];
    if (!wa[t]) return t;
    var l = wa[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in H0)
        return zf[t] = l[e];
    return t;
  }
  var B0 = na("animationend"), w0 = na("animationiteration"), q0 = na("animationstart"), Rm = na("transitionrun"), Um = na("transitionstart"), Mm = na("transitioncancel"), L0 = na("transitionend"), Y0 = /* @__PURE__ */ new Map(), _f = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  _f.push("scrollEnd");
  function Vl(t, l) {
    Y0.set(t, l), aa(l, [t]);
  }
  var Cm = 0;
  function de(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = kl.identifierPrefix;
    var e = Cm++;
    return t = "_" + t + "t_" + e.toString(32) + "_", l.autoName = t;
  }
  function G0(t) {
    if (t == null || typeof t == "string")
      return t;
    var l = null, e = eu;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = t[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          l = l == null ? u : l + (" " + u);
        }
      }
    return l ?? t.default;
  }
  function he(t, l) {
    return t = G0(t), l = G0(l), l == null ? t === "auto" ? null : t : l === "auto" ? null : l;
  }
  var Un = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, wl = [], qa = 0, Af = 0;
  function Mn() {
    for (var t = qa, l = Af = qa = 0; l < t; ) {
      var e = wl[l];
      wl[l++] = null;
      var a = wl[l];
      wl[l++] = null;
      var u = wl[l];
      wl[l++] = null;
      var n = wl[l];
      if (wl[l++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && X0(e, u, n);
    }
  }
  function Cn(t, l, e, a) {
    wl[qa++] = t, wl[qa++] = l, wl[qa++] = e, wl[qa++] = a, Af |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Of(t, l, e, a) {
    return Cn(t, l, e, a), Hn(t);
  }
  function ia(t, l) {
    return Cn(t, null, null, l), Hn(t);
  }
  function X0(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = t.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (u = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, u && l !== null && (u = 31 - Al(e), t = n.hiddenUpdates, a = t[u], a === null ? t[u] = [l] : a.push(l), l.lane = e | 536870912), n) : null;
  }
  function Hn(t) {
    if (50 < $u)
      throw $u = 0, zi = null, Error(c(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var La = {};
  function Hm(t, l, e, a) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function yl(t, l, e, a) {
    return new Hm(t, l, e, a);
  }
  function xf(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function me(t, l) {
    var e = t.alternate;
    return e === null ? (e = yl(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function j0(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function Bn(t, l, e, a, u, n) {
    var i = 0;
    if (a = t, typeof a == "function") xf(a) && (i = 1);
    else if (typeof a == "string")
      i = cg(
        t,
        e,
        Tt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Yt:
          return t = yl(31, e, l, u), t.elementType = Yt, t.lanes = n, t;
        case Mt:
          return fa(e.children, u, n, l);
        case Lt:
          i = 8, u |= 24;
          break;
        case tl:
          return t = yl(12, e, l, u | 2), t.elementType = tl, t.lanes = n, t;
        case Y:
          return t = yl(13, e, l, u), t.elementType = Y, t.lanes = n, t;
        case O:
          return t = yl(19, e, l, u), t.elementType = O, t.lanes = n, t;
        case Bt:
        case r:
          return t = u | 32, t = yl(30, e, l, t), t.elementType = r, t.lanes = n, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Dt:
                i = 10;
                break t;
              case gl:
                i = 9;
                break t;
              case R:
                i = 11;
                break t;
              case Q:
                i = 14;
                break t;
              case V:
                i = 16, a = null;
                break t;
            }
          i = 29, e = Error(
            c(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return l = yl(i, e, l, u), l.elementType = t, l.type = a, l.lanes = n, l;
  }
  function fa(t, l, e, a) {
    return t = yl(7, t, a, l), t.lanes = e, t;
  }
  function Nf(t, l, e) {
    return t = yl(6, t, null, l), t.lanes = e, t;
  }
  function Q0(t) {
    var l = yl(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function Df(t, l, e) {
    return l = yl(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var Z0 = /* @__PURE__ */ new WeakMap();
  function ql(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = Z0.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: Lo(l)
      }, Z0.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: Lo(l)
    };
  }
  var Ya = [], Ga = 0, wn = null, Ru = 0, Ll = [], Yl = 0, Re = null, Pl = 1, te = "";
  function ge(t, l) {
    Ya[Ga++] = Ru, Ya[Ga++] = wn, wn = t, Ru = l;
  }
  function V0(t, l, e) {
    Ll[Yl++] = Pl, Ll[Yl++] = te, Ll[Yl++] = Re, Re = t;
    var a = Pl;
    t = te;
    var u = 32 - Al(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - Al(l) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Pl = 1 << 32 - Al(l) + u | e << u | a, te = n + t;
    } else
      Pl = 1 << n | e << u | a, te = t;
  }
  function qn(t) {
    t.return !== null && (ge(t, 1), V0(t, 1, 0));
  }
  function Rf(t) {
    for (; t === wn; )
      wn = Ya[--Ga], Ya[Ga] = null, Ru = Ya[--Ga], Ya[Ga] = null;
    for (; t === Re; )
      Re = Ll[--Yl], Ll[Yl] = null, te = Ll[--Yl], Ll[Yl] = null, Pl = Ll[--Yl], Ll[Yl] = null;
  }
  function K0(t, l) {
    Ll[Yl++] = Pl, Ll[Yl++] = te, Ll[Yl++] = Re, Pl = l.id, te = l.overflow, Re = t;
  }
  var $t = null, xt = null, at = !1, Ue = null, Gl = !1, Uf = Error(c(519));
  function Me(t) {
    var l = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Uu(ql(l, t)), Uf;
  }
  function J0(t) {
    var l = t.stateNode, e = t.type, a = t.memoizedProps;
    switch (l[ll] = t, l[vl] = a, e) {
      case "dialog":
        it("cancel", l), it("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        it("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Pu.length; e++)
          it(Pu[e], l);
        break;
      case "source":
        it("error", l);
        break;
      case "img":
      case "image":
      case "link":
        it("error", l), it("load", l);
        break;
      case "details":
        it("toggle", l);
        break;
      case "input":
        it("invalid", l), n0(
          l,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        it("invalid", l);
        break;
      case "textarea":
        it("invalid", l), f0(l, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || a.suppressHydrationWarning === !0 || md(l.textContent, e) ? (a.popover != null && (it("beforetoggle", l), it("toggle", l)), a.onScroll != null && it("scroll", l), a.onScrollEnd != null && it("scrollend", l), a.onClick != null && (l.onclick = Il), l = !0) : l = !1, l || Me(t, !0);
  }
  function Ln(t) {
    for ($t = t.return; $t; )
      switch ($t.tag) {
        case 5:
        case 31:
        case 13:
          Gl = !1;
          return;
        case 27:
        case 3:
          Gl = !0;
          return;
        default:
          $t = $t.return;
      }
  }
  function Xa(t) {
    if (t !== $t) return !1;
    if (!at) return Ln(t), at = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || fo(t.type, t.memoizedProps)), e = !e), e && xt && Me(t), Ln(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      xt = Cd(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      xt = Cd(t);
    } else
      l === 27 ? (l = xt, Fe(t.type) ? (t = yo, yo = null, xt = t) : xt = l) : xt = $t ? jl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    xt = $t = null, at = !1;
  }
  function Mf() {
    var t = Ue;
    return t !== null && (Tl === null ? Tl = t : Tl.push.apply(
      Tl,
      t
    ), Ue = null), t;
  }
  function Uu(t) {
    Ue === null ? Ue = [t] : Ue.push(t);
  }
  var Cf = Gt(null), oa = null, ve = null;
  function Ce(t, l, e) {
    yt(Cf, l._currentValue), l._currentValue = e;
  }
  function ye(t) {
    t._currentValue = Cf.current, Rt(Cf);
  }
  function Yn(t, l, e) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, a !== null && (a.childLanes |= l)) : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function Hf(t, l, e, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var o = 0; o < l.length; o++)
            if (f.context === l[o]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Yn(
                n.return,
                e,
                t
              ), a || (i = null);
              break t;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(c(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Yn(i, e, t), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Yn(
          u.return,
          e,
          t
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function sa(t, l, e, a) {
    t = null;
    for (var u = l, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(c(387));
        if (i = i.memoizedProps, i !== null) {
          var f = u.type;
          xl(u.pendingProps.value, i.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (u === Aa.current) {
        if (i = u.alternate, i === null) throw Error(c(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(du) : t = [du]);
      }
      u = u.return;
    }
    return t !== null && Hf(
      l,
      t,
      e,
      a
    ), l.flags |= 262144, t !== null;
  }
  function Gn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!xl(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ra(t) {
    oa = t, ve = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function el(t) {
    return F0(oa, t);
  }
  function Xn(t, l) {
    return oa === null && ra(t), F0(t, l);
  }
  function F0(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, ve === null) {
      if (t === null) throw Error(c(308));
      ve = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else ve = ve.next = l;
    return e;
  }
  var Bm = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, wm = v.unstable_scheduleCallback, qm = v.unstable_NormalPriority, jt = {
    $$typeof: Dt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Bf() {
    return {
      controller: new Bm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Mu(t) {
    t.refCount--, t.refCount === 0 && wm(qm, function() {
      t.controller.abort();
    });
  }
  function k0(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var a = l[t];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Cu = null;
  function Lm(t) {
    var l = t.transitionTypes;
    return t.transitionTypes = null, l;
  }
  var Hu = null, wf = 0, da = 0, ja = null;
  function Ym(t, l) {
    if (Hu === null) {
      var e = Hu = [];
      wf = 0, da = Ic(), ja = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return wf++, l.then(W0, W0), l;
  }
  function W0() {
    if (--wf === 0 && (Cu = null, Hu !== null)) {
      ja !== null && (ja.status = "fulfilled");
      var t = Hu;
      Hu = null, da = 0, ja = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function Gm(t, l) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = l;
        for (var u = 0; u < e.length; u++) (0, e[u])(l);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var $0 = L.S;
  L.S = function(t, l) {
    if (Qr = zl(), typeof l == "object" && l !== null && typeof l.then == "function" && Ym(t, l), Cu !== null)
      for (var e = iu; e !== null; )
        k0(e, Cu), e = e.next;
    if (e = t.types, e !== null) {
      for (var a = iu; a !== null; )
        k0(a, e), a = a.next;
      if (da !== 0) {
        a = Cu, a === null && (a = Cu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    $0 !== null && $0(t, l);
  };
  var ha = Gt(null);
  function qf() {
    var t = ha.current;
    return t !== null ? t : Ot.pooledCache;
  }
  function jn(t, l) {
    l === null ? yt(ha, ha.current) : yt(ha, l.pool);
  }
  function I0() {
    var t = qf();
    return t === null ? null : { parent: jt._currentValue, pool: t };
  }
  var Qa = Error(c(460)), Lf = Error(c(474)), Qn = Error(c(542)), Zn = { then: function() {
  } };
  function P0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ts(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(Il, Il), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, es(t), t === void 0 && !("reason" in l) ? Error(c(600)) : t;
      default:
        if (typeof l.status == "string") l.then(Il, Il);
        else {
          if (t = Ot, t !== null && 100 < t.shellSuspendCounter)
            throw Error(c(482));
          t = l, t.status = "pending", t.then(
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, es(t), t;
        }
        throw ga = l, Qa;
    }
  }
  function ma(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ga = e, Qa) : e;
    }
  }
  var ga = null;
  function ls() {
    if (ga === null) throw Error(c(459));
    var t = ga;
    return ga = null, t;
  }
  function es(t) {
    if (t === Qa || t === Qn)
      throw Error(c(483));
  }
  var Za = null, Bu = 0;
  function Vn(t) {
    var l = Bu;
    return Bu += 1, Za === null && (Za = []), ts(Za, t, l);
  }
  function He(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function Kn(t, l) {
    throw l.$$typeof === P ? Error(c(525)) : (t = Object.prototype.toString.call(l), Error(
      c(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function as(t) {
    function l(h, s) {
      if (t) {
        var g = h.deletions;
        g === null ? (h.deletions = [s], h.flags |= 16) : g.push(s);
      }
    }
    function e(h, s) {
      if (!t) return null;
      for (; s !== null; )
        l(h, s), s = s.sibling;
      return null;
    }
    function a(h) {
      for (var s = /* @__PURE__ */ new Map(); h !== null; )
        h.key === null ? s.set(h.index, h) : s.set(h.key, h), h = h.sibling;
      return s;
    }
    function u(h, s) {
      return h = me(h, s), h.index = 0, h.sibling = null, h;
    }
    function n(h, s, g) {
      return h.index = g, t ? (g = h.alternate, g !== null ? (g = g.index, g < s ? (h.flags |= 2, s) : g) : (h.flags |= 134217730, s)) : (h.flags |= 1048576, s);
    }
    function i(h) {
      return t && h.alternate === null && (h.flags |= 134217730), h;
    }
    function f(h, s, g, T) {
      return s === null || s.tag !== 6 ? (s = Nf(g, h.mode, T), s.return = h, s) : (s = u(s, g), s.return = h, s);
    }
    function o(h, s, g, T) {
      var C = g.type;
      return C === Mt ? (h = S(
        h,
        s,
        g.props.children,
        T,
        g.key
      ), He(h, g), h) : s !== null && (s.elementType === C || typeof C == "object" && C !== null && C.$$typeof === V && ma(C) === s.type) ? (s = u(s, g.props), He(s, g), s.return = h, s) : (s = Bn(
        g.type,
        g.key,
        g.props,
        null,
        h.mode,
        T
      ), He(s, g), s.return = h, s);
    }
    function m(h, s, g, T) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== g.containerInfo || s.stateNode.implementation !== g.implementation ? (s = Df(g, h.mode, T), s.return = h, s) : (s = u(s, g.children || []), s.return = h, s);
    }
    function S(h, s, g, T, C) {
      return s === null || s.tag !== 7 ? (s = fa(
        g,
        h.mode,
        T,
        C
      ), s.return = h, s) : (s = u(s, g), s.return = h, s);
    }
    function p(h, s, g) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = Nf(
          "" + s,
          h.mode,
          g
        ), s.return = h, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case I:
            return g = Bn(
              s.type,
              s.key,
              s.props,
              null,
              h.mode,
              g
            ), He(g, s), g.return = h, g;
          case kt:
            return s = Df(
              s,
              h.mode,
              g
            ), s.return = h, s;
          case V:
            return s = ma(s), p(h, s, g);
        }
        if (ht(s) || q(s))
          return s = fa(
            s,
            h.mode,
            g,
            null
          ), s.return = h, s;
        if (typeof s.then == "function")
          return p(h, Vn(s), g);
        if (s.$$typeof === Dt)
          return p(
            h,
            Xn(h, s),
            g
          );
        Kn(h, s);
      }
      return null;
    }
    function d(h, s, g, T) {
      var C = s !== null ? s.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return C !== null ? null : f(h, s, "" + g, T);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case I:
            return g.key === C ? o(h, s, g, T) : null;
          case kt:
            return g.key === C ? m(h, s, g, T) : null;
          case V:
            return g = ma(g), d(h, s, g, T);
        }
        if (ht(g) || q(g))
          return C !== null ? null : S(h, s, g, T, null);
        if (typeof g.then == "function")
          return d(
            h,
            s,
            Vn(g),
            T
          );
        if (g.$$typeof === Dt)
          return d(
            h,
            s,
            Xn(h, g),
            T
          );
        Kn(h, g);
      }
      return null;
    }
    function y(h, s, g, T, C) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return h = h.get(g) || null, f(s, h, "" + T, C);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case I:
            return h = h.get(
              T.key === null ? g : T.key
            ) || null, o(s, h, T, C);
          case kt:
            return h = h.get(
              T.key === null ? g : T.key
            ) || null, m(s, h, T, C);
          case V:
            return T = ma(T), y(
              h,
              s,
              g,
              T,
              C
            );
        }
        if (ht(T) || q(T))
          return h = h.get(g) || null, S(s, h, T, C, null);
        if (typeof T.then == "function")
          return y(
            h,
            s,
            g,
            Vn(T),
            C
          );
        if (T.$$typeof === Dt)
          return y(
            h,
            s,
            g,
            Xn(s, T),
            C
          );
        Kn(s, T);
      }
      return null;
    }
    function U(h, s, g, T) {
      for (var C = null, ot = null, X = s, j = s = 0, Vt = null; X !== null && j < g.length; j++) {
        X.index > j ? (Vt = X, X = null) : Vt = X.sibling;
        var mt = d(
          h,
          X,
          g[j],
          T
        );
        if (mt === null) {
          X === null && (X = Vt);
          break;
        }
        t && X && mt.alternate === null && l(h, X), s = n(mt, s, j), ot === null ? C = mt : ot.sibling = mt, ot = mt, X = Vt;
      }
      if (j === g.length)
        return e(h, X), at && ge(h, j), C;
      if (X === null) {
        for (; j < g.length; j++)
          X = p(h, g[j], T), X !== null && (s = n(
            X,
            s,
            j
          ), ot === null ? C = X : ot.sibling = X, ot = X);
        return at && ge(h, j), C;
      }
      for (X = a(X); j < g.length; j++)
        Vt = y(
          X,
          h,
          j,
          g[j],
          T
        ), Vt !== null && (t && (mt = Vt.alternate, mt !== null && X.delete(mt.key === null ? j : mt.key)), s = n(
          Vt,
          s,
          j
        ), ot === null ? C = Vt : ot.sibling = Vt, ot = Vt);
      return t && X.forEach(function(Pe) {
        return l(h, Pe);
      }), at && ge(h, j), C;
    }
    function w(h, s, g, T) {
      if (g == null) throw Error(c(151));
      for (var C = null, ot = null, X = s, j = s = 0, Vt = null, mt = g.next(); X !== null && !mt.done; j++, mt = g.next()) {
        X.index > j ? (Vt = X, X = null) : Vt = X.sibling;
        var Pe = d(h, X, mt.value, T);
        if (Pe === null) {
          X === null && (X = Vt);
          break;
        }
        t && X && Pe.alternate === null && l(h, X), s = n(Pe, s, j), ot === null ? C = Pe : ot.sibling = Pe, ot = Pe, X = Vt;
      }
      if (mt.done)
        return e(h, X), at && ge(h, j), C;
      if (X === null) {
        for (; !mt.done; j++, mt = g.next())
          mt = p(h, mt.value, T), mt !== null && (s = n(mt, s, j), ot === null ? C = mt : ot.sibling = mt, ot = mt);
        return at && ge(h, j), C;
      }
      for (X = a(X); !mt.done; j++, mt = g.next())
        mt = y(X, h, j, mt.value, T), mt !== null && (t && (Vt = mt.alternate, Vt !== null && X.delete(
          Vt.key === null ? j : Vt.key
        )), s = n(mt, s, j), ot === null ? C = mt : ot.sibling = mt, ot = mt);
      return t && X.forEach(function(Tg) {
        return l(h, Tg);
      }), at && ge(h, j), C;
    }
    function W(h, s, g, T) {
      if (typeof g == "object" && g !== null && g.type === Mt && g.key === null && g.props.ref === void 0 && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case I:
            t: {
              for (var C = g.key; s !== null; ) {
                if (s.key === C) {
                  if (C = g.type, C === Mt) {
                    if (s.tag === 7) {
                      e(
                        h,
                        s.sibling
                      ), T = u(
                        s,
                        g.props.children
                      ), He(T, g), T.return = h, h = T;
                      break t;
                    }
                  } else if (s.elementType === C || typeof C == "object" && C !== null && C.$$typeof === V && ma(C) === s.type) {
                    e(
                      h,
                      s.sibling
                    ), T = u(s, g.props), He(T, g), T.return = h, h = T;
                    break t;
                  }
                  e(h, s);
                  break;
                } else l(h, s);
                s = s.sibling;
              }
              g.type === Mt ? (T = fa(
                g.props.children,
                h.mode,
                T,
                g.key
              ), He(T, g), T.return = h, h = T) : (T = Bn(
                g.type,
                g.key,
                g.props,
                null,
                h.mode,
                T
              ), He(T, g), T.return = h, h = T);
            }
            return i(h);
          case kt:
            t: {
              for (C = g.key; s !== null; ) {
                if (s.key === C)
                  if (s.tag === 4 && s.stateNode.containerInfo === g.containerInfo && s.stateNode.implementation === g.implementation) {
                    e(
                      h,
                      s.sibling
                    ), T = u(s, g.children || []), T.return = h, h = T;
                    break t;
                  } else {
                    e(h, s);
                    break;
                  }
                else l(h, s);
                s = s.sibling;
              }
              T = Df(g, h.mode, T), T.return = h, h = T;
            }
            return i(h);
          case V:
            return g = ma(g), W(
              h,
              s,
              g,
              T
            );
        }
        if (ht(g))
          return U(
            h,
            s,
            g,
            T
          );
        if (q(g)) {
          if (C = q(g), typeof C != "function") throw Error(c(150));
          return g = C.call(g), w(
            h,
            s,
            g,
            T
          );
        }
        if (typeof g.then == "function")
          return W(
            h,
            s,
            Vn(g),
            T
          );
        if (g.$$typeof === Dt)
          return W(
            h,
            s,
            Xn(h, g),
            T
          );
        Kn(h, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, s !== null && s.tag === 6 ? (e(h, s.sibling), T = u(s, g), T.return = h, h = T) : (e(h, s), T = Nf(g, h.mode, T), T.return = h, h = T), i(h)) : e(h, s);
    }
    return function(h, s, g, T) {
      try {
        Bu = 0;
        var C = W(
          h,
          s,
          g,
          T
        );
        return Za = null, C;
      } catch (X) {
        if (X === Qa || X === Qn) throw X;
        var ot = yl(29, X, null, h.mode);
        return ot.lanes = T, ot.return = h, ot;
      }
    };
  }
  var va = as(!0), us = as(!1), Be = !1;
  function Yf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Gf(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function we(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function qe(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (St & 2) !== 0) {
      var u = a.pending;
      return u === null ? l.next = l : (l.next = u.next, u.next = l), a.pending = l, l = Hn(t), X0(t, null, e), l;
    }
    return Cn(t, a, l, e), Hn(t);
  }
  function wu(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Vo(t, e);
    }
  }
  function Xf(t, l) {
    var e = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = l : n = n.next = l;
      } else u = n = l;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var jf = !1;
  function qu() {
    if (jf) {
      var t = ja;
      if (t !== null) throw t;
    }
  }
  function Lu(t, l, e, a) {
    jf = !1;
    var u = t.updateQueue;
    Be = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var o = f, m = o.next;
      o.next = null, i === null ? n = m : i.next = m, i = o;
      var S = t.alternate;
      S !== null && (S = S.updateQueue, f = S.lastBaseUpdate, f !== i && (f === null ? S.firstBaseUpdate = m : f.next = m, S.lastBaseUpdate = o));
    }
    if (n !== null) {
      var p = u.baseState;
      i = 0, S = m = o = null, f = n;
      do {
        var d = f.lane & -536870913, y = d !== f.lane;
        if (y ? (ct & d) === d : (a & d) === d) {
          d !== 0 && d === da && (jf = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var U = t, w = f;
            d = l;
            var W = e;
            switch (w.tag) {
              case 1:
                if (U = w.payload, typeof U == "function") {
                  p = U.call(W, p, d);
                  break t;
                }
                p = U;
                break t;
              case 3:
                U.flags = U.flags & -65537 | 128;
              case 0:
                if (U = w.payload, d = typeof U == "function" ? U.call(W, p, d) : U, d == null) break t;
                p = K({}, p, d);
                break t;
              case 2:
                Be = !0;
            }
          }
          d = f.callback, d !== null && (t.flags |= 64, y && (t.flags |= 8192), y = u.callbacks, y === null ? u.callbacks = [d] : y.push(d));
        } else
          y = {
            lane: d,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, S === null ? (m = S = y, o = p) : S = S.next = y, i |= d;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          y = f, f = y.next, y.next = null, u.lastBaseUpdate = y, u.shared.pending = null;
        }
      } while (!0);
      S === null && (o = p), u.baseState = o, u.firstBaseUpdate = m, u.lastBaseUpdate = S, n === null && (u.shared.lanes = 0), Ze |= i, t.lanes = i, t.memoizedState = p;
    }
  }
  function ns(t, l) {
    if (typeof t != "function")
      throw Error(c(191, t));
    t.call(l);
  }
  function is(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        ns(e[t], l);
  }
  var Le = Gt(null), Jn = Gt(0);
  function fs(t, l) {
    t = Ee, yt(Jn, t), yt(Le, l), Ee = t | l.baseLanes;
  }
  function Qf() {
    yt(Jn, Ee), yt(Le, Le.current);
  }
  function Zf() {
    Ee = Jn.current, Rt(Le), Rt(Jn);
  }
  var al = Gt(null), ol = null;
  function Ye(t) {
    var l = t.alternate;
    yt(ul, ul.current & 1), yt(al, t), ol === null && (l === null || Le.current !== null || l.memoizedState !== null) && (ol = t);
  }
  function Vf(t) {
    yt(ul, ul.current), yt(al, t), ol === null && (ol = t);
  }
  function cs(t) {
    t.tag === 22 ? (yt(ul, ul.current), yt(al, t), ol === null && (ol = t)) : Ge();
  }
  function Ge() {
    yt(ul, ul.current), yt(al, al.current);
  }
  function Nl(t) {
    Rt(al), ol === t && (ol = null), Rt(ul);
  }
  var ul = Gt(0);
  function Yu(t, l) {
    yt(al, al.current), yt(ul, l);
  }
  function Kf(t) {
    Rt(ul), Rt(al), ol === t && (ol = null);
  }
  function Fn(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || go(e) || vo(e)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var Se = 0, k = null, At = null, Qt = null, kn = !1, Va = !1, ya = !1, Wn = 0, Gu = 0, Ka = null, Xm = 0;
  function wt() {
    throw Error(c(321));
  }
  function Jf(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!xl(t[e], l[e])) return !1;
    return !0;
  }
  function Ff(t, l, e, a, u, n) {
    return Se = n, k = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, L.H = t === null || t.memoizedState === null ? Vs : Ks, ya = !1, n = e(a, u), ya = !1, Va && (n = ss(
      l,
      e,
      a,
      u
    )), os(t), n;
  }
  function os(t) {
    L.H = ai;
    var l = At !== null && At.next !== null;
    if (Se = 0, Qt = At = k = null, kn = !1, Gu = 0, Ka = null, l) throw Error(c(300));
    t === null || Zt || (t = t.dependencies, t !== null && Gn(t) && (Zt = !0));
  }
  function ss(t, l, e, a) {
    k = t;
    var u = 0;
    do {
      if (Va && (Ka = null), Gu = 0, Va = !1, 25 <= u) throw Error(c(301));
      if (u += 1, Qt = At = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      L.H = km, n = l(e, a);
    } while (Va);
    return n;
  }
  function jm() {
    var t = L.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? Xu(l) : l, t = t.useState()[0], (At !== null ? At.memoizedState : null) !== t && (k.flags |= 1024), l;
  }
  function kf() {
    var t = Wn !== 0;
    return Wn = 0, t;
  }
  function Wf(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function $f(t) {
    if (kn) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      kn = !1;
    }
    Se = 0, Qt = At = k = null, Va = !1, Gu = Wn = 0, Ka = null;
  }
  function dl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qt === null ? k.memoizedState = Qt = t : Qt = Qt.next = t, Qt;
  }
  function Xt() {
    if (At === null) {
      var t = k.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = At.next;
    var l = Qt === null ? k.memoizedState : Qt.next;
    if (l !== null)
      Qt = l, At = t;
    else {
      if (t === null)
        throw k.alternate === null ? Error(c(467)) : Error(c(310));
      At = t, t = {
        memoizedState: At.memoizedState,
        baseState: At.baseState,
        baseQueue: At.baseQueue,
        queue: At.queue,
        next: null
      }, Qt === null ? k.memoizedState = Qt = t : Qt = Qt.next = t;
    }
    return Qt;
  }
  function $n() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xu(t) {
    var l = Gu;
    return Gu += 1, Ka === null && (Ka = []), t = ts(Ka, t, l), l = k, (Qt === null ? l.memoizedState : Qt.next) === null && (l = l.alternate, L.H = l === null || l.memoizedState === null ? Vs : Ks), t;
  }
  function In(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Xu(t);
      if (t.$$typeof === _) return;
      if (t.$$typeof === Dt) return el(t);
    }
    throw Error(c(438, String(t)));
  }
  function If(t) {
    var l = null, e = k.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var a = k.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (l = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = $n(), k.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++)
        e[a] = El;
    return l.index++, e;
  }
  function be(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function Pn(t) {
    var l = Xt();
    return Pf(l, At, t);
  }
  function Pf(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = e;
    var u = t.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      l.baseQueue = u = n, a.pending = null;
    }
    if (n = t.baseState, u === null) t.memoizedState = n;
    else {
      l = u.next;
      var f = i = null, o = null, m = l, S = !1;
      do {
        var p = m.lane & -536870913;
        if (p !== m.lane ? (ct & p) === p : (Se & p) === p) {
          var d = m.revertLane;
          if (d === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), p === da && (S = !0);
          else if ((Se & d) === d) {
            m = m.next, d === da && (S = !0);
            continue;
          } else
            p = {
              lane: 0,
              revertLane: m.revertLane,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }, o === null ? (f = o = p, i = n) : o = o.next = p, k.lanes |= d, Ze |= d;
          p = m.action, ya && e(n, p), n = m.hasEagerState ? m.eagerState : e(n, p);
        } else
          d = {
            lane: p,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, o === null ? (f = o = d, i = n) : o = o.next = d, k.lanes |= p, Ze |= p;
        m = m.next;
      } while (m !== null && m !== l);
      if (o === null ? i = n : o.next = f, !xl(n, t.memoizedState) && (Zt = !0, S && (e = ja, e !== null)))
        throw e;
      t.memoizedState = n, t.baseState = i, t.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function tc(t) {
    var l = Xt(), e = l.queue;
    if (e === null) throw Error(c(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch, u = e.pending, n = l.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = t(n, i.action), i = i.next;
      while (i !== u);
      xl(n, l.memoizedState) || (Zt = !0), l.memoizedState = n, l.baseQueue === null && (l.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function rs(t, l, e) {
    var a = k, u = Xt(), n = at;
    if (n) {
      if (e === void 0) throw Error(c(407));
      e = e();
    } else e = l();
    var i = !xl(
      (At || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Zt = !0), u = u.queue, ac(ms.bind(null, a, u, t), [
      t
    ]), t = u.getSnapshot !== l || i || Qt !== null && (Qt.memoizedState.tag & 1) !== 0, Ja(
      t ? 9 : 8,
      { destroy: void 0 },
      hs.bind(null, a, u, e, l),
      null
    ), t) {
      if (a.flags |= 2048, Ot === null) throw Error(c(349));
      n || (Se & 127) !== 0 || ds(a, l, e);
    }
    return e;
  }
  function ds(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = k.updateQueue, l === null ? (l = $n(), k.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function hs(t, l, e, a) {
    l.value = e, l.getSnapshot = a, gs(l) && vs(t);
  }
  function ms(t, l, e) {
    return e(function() {
      gs(l) && vs(t);
    });
  }
  function gs(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !xl(t, e);
    } catch {
      return !0;
    }
  }
  function vs(t) {
    var l = ia(t, 2);
    l !== null && pl(l, t, 2);
  }
  function lc(t) {
    var l = dl();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), ya) {
        xe(!0);
        try {
          e();
        } finally {
          xe(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: be,
      lastRenderedState: t
    }, l;
  }
  function ys(t, l, e, a) {
    return t.baseState = e, Pf(
      t,
      At,
      typeof a == "function" ? a : be
    );
  }
  function Qm(t, l, e, a, u) {
    if (ei(t)) throw Error(c(485));
    if (t = l.action, t !== null) {
      var n = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      L.T !== null ? e(!0) : n.isTransition = !1, a(n), e = l.pending, e === null ? (n.next = l.pending = n, Ss(l, n)) : (n.next = e.next, l.pending = e.next = n);
    }
  }
  function Ss(t, l) {
    var e = l.action, a = l.payload, u = t.state;
    if (l.isTransition) {
      var n = L.T, i = {};
      i.types = n !== null ? n.types : null, L.T = i;
      try {
        var f = e(u, a), o = L.S;
        o !== null && o(i, f), bs(t, l, f);
      } catch (m) {
        ec(t, l, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), L.T = n;
      }
    } else
      try {
        n = e(u, a), bs(t, l, n);
      } catch (m) {
        ec(t, l, m);
      }
  }
  function bs(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        Ts(t, l, a);
      },
      function(a) {
        return ec(t, l, a);
      }
    ) : Ts(t, l, e);
  }
  function Ts(t, l, e) {
    l.status = "fulfilled", l.value = e, ps(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, Ss(t, e)));
  }
  function ec(t, l, e) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        l.status = "rejected", l.reason = e, ps(l), l = l.next;
      while (l !== a);
    }
    t.action = null;
  }
  function ps(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function Es(t, l) {
    return l;
  }
  function zs(t, l) {
    if (at) {
      var e = Ot.formState;
      if (e !== null) {
        t: {
          var a = k;
          if (at) {
            if (xt) {
              l: {
                for (var u = xt, n = Gl; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break l;
                  }
                  if (u = jl(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break l;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                xt = jl(
                  u.nextSibling
                ), a = u.data === "F!";
                break t;
              }
            }
            Me(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return e = dl(), e.memoizedState = e.baseState = l, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Es,
      lastRenderedState: l
    }, e.queue = a, e = js.bind(
      null,
      k,
      a
    ), a.dispatch = e, a = lc(!1), n = cc.bind(
      null,
      k,
      !1,
      a.queue
    ), a = dl(), u = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = u, e = Qm.bind(
      null,
      k,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = t, [l, e, !1];
  }
  function _s(t) {
    var l = Xt();
    return As(l, At, t);
  }
  function As(t, l, e) {
    if (l = Pf(
      t,
      l,
      Es
    )[0], t = Pn(be)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var a = Xu(l);
      } catch (i) {
        throw i === Qa ? Qn : i;
      }
    else a = l;
    l = Xt();
    var u = l.queue, n = u.dispatch;
    return e !== l.memoizedState && (k.flags |= 2048, Ja(
      9,
      { destroy: void 0 },
      Zm.bind(null, u, e),
      null
    )), [a, n, t];
  }
  function Zm(t, l) {
    t.action = l;
  }
  function Os(t) {
    var l = Xt(), e = At;
    if (e !== null)
      return As(l, e, t);
    Xt(), l = l.memoizedState, e = Xt();
    var a = e.queue.dispatch;
    return e.memoizedState = t, [l, a, !1];
  }
  function Ja(t, l, e, a) {
    return t = { tag: t, create: e, deps: a, inst: l, next: null }, l = k.updateQueue, l === null && (l = $n(), k.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (a = e.next, e.next = t, t.next = a, l.lastEffect = t), t;
  }
  function xs() {
    return Xt().memoizedState;
  }
  function ti(t, l, e, a) {
    var u = dl();
    k.flags |= t, u.memoizedState = Ja(
      1 | l,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function li(t, l, e, a) {
    var u = Xt();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    At !== null && a !== null && Jf(a, At.memoizedState.deps) ? u.memoizedState = Ja(l, n, e, a) : (k.flags |= t, u.memoizedState = Ja(
      1 | l,
      n,
      e,
      a
    ));
  }
  function Ns(t, l) {
    ti(8390656, 8, t, l);
  }
  function ac(t, l) {
    li(2048, 8, t, l);
  }
  function Vm(t) {
    k.flags |= 4;
    var l = k.updateQueue;
    if (l === null)
      l = $n(), k.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function Ds(t) {
    var l = Xt().memoizedState;
    return Vm({ ref: l, nextImpl: t }), function() {
      if ((St & 2) !== 0) throw Error(c(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function Rs(t, l) {
    return li(4, 2, t, l);
  }
  function Us(t, l) {
    return li(4, 4, t, l);
  }
  function Ms(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function Cs(t, l, e) {
    e = e != null ? e.concat([t]) : null, li(4, 4, Ms.bind(null, l, t), e);
  }
  function uc() {
  }
  function Hs(t, l) {
    var e = Xt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && Jf(l, a[1]) ? a[0] : (e.memoizedState = [t, l], t);
  }
  function Bs(t, l) {
    var e = Xt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && Jf(l, a[1]))
      return a[0];
    if (a = t(), ya) {
      xe(!0);
      try {
        t();
      } finally {
        xe(!1);
      }
    }
    return e.memoizedState = [a, l], a;
  }
  function nc(t, l, e) {
    return e === void 0 || (Se & 1073741824) !== 0 && (ct & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = Vr(), k.lanes |= t, Ze |= t, e);
  }
  function ws(t, l, e, a) {
    return xl(e, l) ? e : Le.current !== null ? (t = nc(t, e, a), xl(t, l) || (Zt = !0), t) : (Se & 106) === 0 || (Se & 1073741824) !== 0 && (ct & 261930) === 0 ? (Zt = !0, t.memoizedState = e) : (t = Vr(), k.lanes |= t, Ze |= t, l);
  }
  function qs(t, l, e, a, u) {
    var n = x.p;
    x.p = n !== 0 && 8 > n ? n : 8;
    var i = L.T, f = {};
    f.types = i !== null ? i.types : null, L.T = f, cc(t, !1, l, e);
    try {
      var o = u(), m = L.S;
      if (m !== null && m(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var S = Gm(
          o,
          a
        );
        ju(
          t,
          l,
          S,
          Ml(t)
        );
      } else
        ju(
          t,
          l,
          a,
          Ml(t)
        );
    } catch (p) {
      ju(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: p },
        Ml()
      );
    } finally {
      x.p = n, i !== null && f.types !== null && (i.types = f.types), L.T = i;
    }
  }
  function Km() {
  }
  function ic(t, l, e, a) {
    if (t.tag !== 5) throw Error(c(476));
    var u = Ls(t).queue;
    qs(
      t,
      u,
      l,
      dt,
      e === null ? Km : function() {
        return Ys(t), e(a);
      }
    );
  }
  function Ls(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: dt,
      baseState: dt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: be,
        lastRenderedState: dt
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: be,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function Ys(t) {
    var l = Ls(t);
    l.next === null && (l = t.alternate.memoizedState), ju(
      t,
      l.next.queue,
      {},
      Ml()
    );
  }
  function fc() {
    return el(du);
  }
  function Gs() {
    return Xt().memoizedState;
  }
  function Xs() {
    return Xt().memoizedState;
  }
  function Jm(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = Ml();
          t = we(e);
          var a = qe(l, t, e);
          a !== null && (pl(a, l, e), wu(a, l, e)), l = { cache: Bf() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function Fm(t, l, e) {
    var a = Ml();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ei(t) ? Qs(l, e) : (e = Of(t, l, e, a), e !== null && (pl(e, t, a), Zs(e, l, a)));
  }
  function js(t, l, e) {
    var a = Ml();
    ju(t, l, e, a);
  }
  function ju(t, l, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ei(t)) Qs(l, u);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = l.lastRenderedReducer, n !== null))
        try {
          var i = l.lastRenderedState, f = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = f, xl(f, i))
            return Cn(t, l, u, 0), Ot === null && Mn(), !1;
        } catch {
        }
      if (e = Of(t, l, u, a), e !== null)
        return pl(e, t, a), Zs(e, l, a), !0;
    }
    return !1;
  }
  function cc(t, l, e, a) {
    if (a = {
      lane: 2,
      revertLane: Ic(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ei(t)) {
      if (l) throw Error(c(479));
    } else
      l = Of(
        t,
        e,
        a,
        2
      ), l !== null && pl(l, t, 2);
  }
  function ei(t) {
    var l = t.alternate;
    return t === k || l !== null && l === k;
  }
  function Qs(t, l) {
    Va = kn = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function Zs(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Vo(t, e);
    }
  }
  var ai = {
    readContext: el,
    use: In,
    useCallback: wt,
    useContext: wt,
    useEffect: wt,
    useImperativeHandle: wt,
    useLayoutEffect: wt,
    useInsertionEffect: wt,
    useMemo: wt,
    useReducer: wt,
    useRef: wt,
    useState: wt,
    useDebugValue: wt,
    useDeferredValue: wt,
    useTransition: wt,
    useSyncExternalStore: wt,
    useId: wt,
    useHostTransitionStatus: wt,
    useFormState: wt,
    useActionState: wt,
    useOptimistic: wt,
    useMemoCache: wt,
    useCacheRefresh: wt,
    useEffectEvent: wt
  }, Vs = {
    readContext: el,
    use: In,
    useCallback: function(t, l) {
      return dl().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: el,
    useEffect: Ns,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, ti(
        4194308,
        4,
        Ms.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return ti(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      ti(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = dl();
      l = l === void 0 ? null : l;
      var a = t();
      if (ya) {
        xe(!0);
        try {
          t();
        } finally {
          xe(!1);
        }
      }
      return e.memoizedState = [a, l], a;
    },
    useReducer: function(t, l, e) {
      var a = dl();
      if (e !== void 0) {
        var u = e(l);
        if (ya) {
          xe(!0);
          try {
            e(l);
          } finally {
            xe(!1);
          }
        }
      } else u = l;
      return a.memoizedState = a.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, a.queue = t, t = t.dispatch = Fm.bind(
        null,
        k,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var l = dl();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = lc(t);
      var l = t.queue, e = js.bind(null, k, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: uc,
    useDeferredValue: function(t, l) {
      var e = dl();
      return nc(e, t, l);
    },
    useTransition: function() {
      var t = lc(!1);
      return t = qs.bind(
        null,
        k,
        t.queue,
        !0,
        !1
      ), dl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var a = k, u = dl();
      if (at) {
        if (e === void 0)
          throw Error(c(407));
        e = e();
      } else {
        if (e = l(), Ot === null)
          throw Error(c(349));
        (ct & 127) !== 0 || ds(a, l, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: l };
      return u.queue = n, Ns(ms.bind(null, a, n, t), [
        t
      ]), a.flags |= 2048, Ja(
        9,
        { destroy: void 0 },
        hs.bind(
          null,
          a,
          n,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = dl(), l = Ot.identifierPrefix;
      if (at) {
        var e = te, a = Pl;
        e = (a & ~(1 << 32 - Al(a) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = Wn++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = Xm++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: fc,
    useFormState: zs,
    useActionState: zs,
    useOptimistic: function(t) {
      var l = dl();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = cc.bind(
        null,
        k,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: If,
    useCacheRefresh: function() {
      return dl().memoizedState = Jm.bind(
        null,
        k
      );
    },
    useEffectEvent: function(t) {
      var l = dl(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((St & 2) !== 0)
          throw Error(c(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Ks = {
    readContext: el,
    use: In,
    useCallback: Hs,
    useContext: el,
    useEffect: ac,
    useImperativeHandle: Cs,
    useInsertionEffect: Rs,
    useLayoutEffect: Us,
    useMemo: Bs,
    useReducer: Pn,
    useRef: xs,
    useState: function() {
      return Pn(be);
    },
    useDebugValue: uc,
    useDeferredValue: function(t, l) {
      var e = Xt();
      return ws(
        e,
        At.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Pn(be)[0], l = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : Xu(t),
        l
      ];
    },
    useSyncExternalStore: rs,
    useId: Gs,
    useHostTransitionStatus: fc,
    useFormState: _s,
    useActionState: _s,
    useOptimistic: function(t, l) {
      var e = Xt();
      return ys(e, At, t, l);
    },
    useMemoCache: If,
    useCacheRefresh: Xs,
    useEffectEvent: Ds
  }, km = {
    readContext: el,
    use: In,
    useCallback: Hs,
    useContext: el,
    useEffect: ac,
    useImperativeHandle: Cs,
    useInsertionEffect: Rs,
    useLayoutEffect: Us,
    useMemo: Bs,
    useReducer: tc,
    useRef: xs,
    useState: function() {
      return tc(be);
    },
    useDebugValue: uc,
    useDeferredValue: function(t, l) {
      var e = Xt();
      return At === null ? nc(e, t, l) : ws(
        e,
        At.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = tc(be)[0], l = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : Xu(t),
        l
      ];
    },
    useSyncExternalStore: rs,
    useId: Gs,
    useHostTransitionStatus: fc,
    useFormState: Os,
    useActionState: Os,
    useOptimistic: function(t, l) {
      var e = Xt();
      return At !== null ? ys(e, At, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: If,
    useCacheRefresh: Xs,
    useEffectEvent: Ds
  };
  function oc(t, l, e, a) {
    l = t.memoizedState, e = e(a, l), e = e == null ? l : K({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var sc = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var a = Ml(), u = we(a);
      u.payload = l, e != null && (u.callback = e), l = qe(t, u, a), l !== null && (pl(l, t, a), wu(l, t, a));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var a = Ml(), u = we(a);
      u.tag = 1, u.payload = l, e != null && (u.callback = e), l = qe(t, u, a), l !== null && (pl(l, t, a), wu(l, t, a));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = Ml(), a = we(e);
      a.tag = 2, l != null && (a.callback = l), l = qe(t, a, e), l !== null && (pl(l, t, e), wu(l, t, e));
    }
  };
  function Js(t, l, e, a, u, n, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, n, i) : l.prototype && l.prototype.isPureReactComponent ? !Nu(e, a) || !Nu(u, n) : !0;
  }
  function Fs(t, l, e, a) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, a), l.state !== t && sc.enqueueReplaceState(l, l.state, null);
  }
  function Sa(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l)
        a !== "ref" && (e[a] = l[a]);
    }
    if (t = t.defaultProps) {
      e === l && (e = K({}, e));
      for (var u in t)
        e[u] === void 0 && (e[u] = t[u]);
    }
    return e;
  }
  function ks(t) {
    Un(t);
  }
  function Ws(t) {
    console.error(t);
  }
  function $s(t) {
    Un(t);
  }
  function ui(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Is(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function rc(t, l, e) {
    return e = we(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ui(t, l);
    }, e;
  }
  function Ps(t) {
    return t = we(t), t.tag = 3, t;
  }
  function tr(t, l, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      t.payload = function() {
        return u(n);
      }, t.callback = function() {
        Is(l, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      Is(l, e, a), typeof u != "function" && (Ve === null ? Ve = /* @__PURE__ */ new Set([this]) : Ve.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Wm(t, l, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (l = e.alternate, l !== null && sa(
        l,
        e,
        u,
        !0
      ), e = al.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return ol === null ? Ai() : e.alternate === null && qt === 0 && (qt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Zn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : l.add(a), kc(t, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Zn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), kc(t, a, u)), !1;
        }
        throw Error(c(435, e.tag));
      }
      return kc(t, a, u), Ai(), !1;
    }
    if (at)
      return l = al.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = u, a !== Uf && (t = Error(c(422), { cause: a }), Uu(ql(t, e)))) : (a !== Uf && (l = Error(c(423), {
        cause: a
      }), Uu(
        ql(l, e)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, a = ql(a, e), u = rc(
        t.stateNode,
        a,
        u
      ), Xf(t, u), qt !== 4 && (qt = 2)), !1;
    var n = Error(c(520), { cause: a });
    if (n = ql(n, e), Wu === null ? Wu = [n] : Wu.push(n), qt !== 4 && (qt = 2), l === null) return !0;
    a = ql(a, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = u & -u, e.lanes |= t, t = rc(e.stateNode, a, t), Xf(e, t), !1;
        case 1:
          if (l = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ve === null || !Ve.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Ps(u), tr(
              u,
              t,
              e,
              a
            ), Xf(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var dc = Error(c(461)), Zt = !1;
  function Jt(t, l, e, a) {
    l.child = t === null ? us(l, null, e, a) : va(
      l,
      t.child,
      e,
      a
    );
  }
  function lr(t, l, e, a, u) {
    e = e.render;
    var n = l.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return ra(l), a = Ff(
      t,
      l,
      e,
      i,
      n,
      u
    ), f = kf(), t !== null && !Zt ? (Wf(t, l, u), Te(t, l, u)) : (at && f && qn(l), l.flags |= 1, Jt(t, l, a, u), l.child);
  }
  function er(t, l, e, a, u) {
    if (t === null) {
      var n = e.type;
      return typeof n == "function" && !xf(n) && n.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = n, ar(
        t,
        l,
        n,
        a,
        u
      )) : (t = Bn(
        e.type,
        null,
        a,
        l,
        l.mode,
        u
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (n = t.child, !Tc(t, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Nu, e(i, a) && t.ref === l.ref)
        return Te(t, l, u);
    }
    return l.flags |= 1, t = me(n, a), t.ref = l.ref, t.return = l, l.child = t;
  }
  function ar(t, l, e, a, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (Nu(n, a) && t.ref === l.ref)
        if (Zt = !1, l.pendingProps = a = n, Tc(t, u))
          (t.flags & 131072) !== 0 && (Zt = !0);
        else
          return l.lanes = t.lanes, Te(t, l, u);
    }
    return hc(
      t,
      l,
      e,
      a,
      u
    );
  }
  function ur(t, l, e, a) {
    var u = a.children, n = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, t !== null) {
          for (a = l.child = t.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, l.child = null;
        return nr(
          t,
          l,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && jn(
          l,
          n !== null ? n.cachePool : null
        ), n !== null ? fs(l, n) : Qf(), cs(l);
      else
        return a = l.lanes = 536870912, nr(
          t,
          l,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (jn(l, n.cachePool), fs(l, n), Ge(), l.memoizedState = null) : (t !== null && jn(l, null), Qf(), Ge());
    return Jt(t, l, u, e), l.child;
  }
  function Qu(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function nr(t, l, e, a, u) {
    var n = qf();
    return n = n === null ? null : { parent: jt._currentValue, pool: n }, l.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, t !== null && jn(l, null), Qf(), cs(l), t !== null && sa(t, l, a, !0), l.childLanes = u, null;
  }
  function ni(t, l) {
    return l = ii(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function ir(t, l, e) {
    return va(l, t.child, null, e), t = ni(l, l.pendingProps), t.flags |= 2, Nl(l), l.memoizedState = null, t;
  }
  function $m(t, l, e) {
    var a = l.pendingProps, u = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (at) {
        if (a.mode === "hidden")
          return t = ni(l, a), l.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Qu(null, t);
        if (Vf(l), (t = xt) ? (t = Md(
          t,
          Gl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Re !== null ? { id: Pl, overflow: te } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Q0(t), e.return = l, l.child = e, $t = l, xt = null)) : t = null, t === null) throw Me(l);
        return l.lanes = 536870912, null;
      }
      return ni(l, a);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Vf(l), u)
        if (l.flags & 256)
          l.flags &= -257, l = ir(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(c(558));
      else if (Zt || sa(t, l, e, !1), u = (e & t.childLanes) !== 0, Zt || u) {
        if (Le.current === null) {
          if (a = Ot, a !== null && (i = Ko(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, ia(t, i), pl(a, t, i), dc;
          Ai();
        }
        l = ir(
          t,
          l,
          e
        );
      } else
        t = n.treeContext, xt = jl(i.nextSibling), $t = l, at = !0, Ue = null, Gl = !1, t !== null && K0(l, t), l = ni(l, a), l.flags |= 134221824;
      return l;
    }
    return t = me(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Fa(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(c(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function hc(t, l, e, a, u) {
    return ra(l), e = Ff(
      t,
      l,
      e,
      a,
      void 0,
      u
    ), a = kf(), t !== null && !Zt ? (Wf(t, l, u), Te(t, l, u)) : (at && a && qn(l), l.flags |= 1, Jt(t, l, e, u), l.child);
  }
  function fr(t, l, e, a, u, n) {
    return ra(l), l.updateQueue = null, e = ss(
      l,
      a,
      e,
      u
    ), os(t), a = kf(), t !== null && !Zt ? (Wf(t, l, n), Te(t, l, n)) : (at && a && qn(l), l.flags |= 1, Jt(t, l, e, n), l.child);
  }
  function cr(t, l, e, a, u) {
    if (ra(l), l.stateNode === null) {
      var n = La, i = e.contextType;
      typeof i == "object" && i !== null && (n = el(i)), n = new e(a, n), l.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = sc, l.stateNode = n, n._reactInternals = l, n = l.stateNode, n.props = a, n.state = l.memoizedState, n.refs = {}, Yf(l), i = e.contextType, n.context = typeof i == "object" && i !== null ? el(i) : La, n.state = l.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (oc(
        l,
        e,
        i,
        a
      ), n.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && sc.enqueueReplaceState(n, n.state, null), Lu(l, a, n, u), qu(), n.state = l.memoizedState), typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !0;
    } else if (t === null) {
      n = l.stateNode;
      var f = l.memoizedProps, o = Sa(e, f);
      n.props = o;
      var m = n.context, S = e.contextType;
      i = La, typeof S == "object" && S !== null && (i = el(S));
      var p = e.getDerivedStateFromProps;
      S = typeof p == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = l.pendingProps !== f, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || m !== i) && Fs(
        l,
        n,
        a,
        i
      ), Be = !1;
      var d = l.memoizedState;
      n.state = d, Lu(l, a, n, u), qu(), m = l.memoizedState, f || d !== m || Be ? (typeof p == "function" && (oc(
        l,
        e,
        p,
        a
      ), m = l.memoizedState), (o = Be || Js(
        l,
        e,
        o,
        a,
        d,
        m,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = a, l.memoizedState = m), n.props = a, n.state = m, n.context = i, a = o) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !1);
    } else {
      n = l.stateNode, Gf(t, l), i = l.memoizedProps, S = Sa(e, i), n.props = S, p = l.pendingProps, d = n.context, m = e.contextType, o = La, typeof m == "object" && m !== null && (o = el(m)), f = e.getDerivedStateFromProps, (m = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== p || d !== o) && Fs(
        l,
        n,
        a,
        o
      ), Be = !1, d = l.memoizedState, n.state = d, Lu(l, a, n, u), qu();
      var y = l.memoizedState;
      i !== p || d !== y || Be || t !== null && t.dependencies !== null && Gn(t.dependencies) ? (typeof f == "function" && (oc(
        l,
        e,
        f,
        a
      ), y = l.memoizedState), (S = Be || Js(
        l,
        e,
        S,
        a,
        d,
        y,
        o
      ) || t !== null && t.dependencies !== null && Gn(t.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, y, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        y,
        o
      )), typeof n.componentDidUpdate == "function" && (l.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && d === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && d === t.memoizedState || (l.flags |= 1024), l.memoizedProps = a, l.memoizedState = y), n.props = a, n.state = y, n.context = o, a = S) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && d === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && d === t.memoizedState || (l.flags |= 1024), a = !1);
    }
    return n = a, Fa(t, l), a = (l.flags & 128) !== 0, n || a ? (n = l.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), l.flags |= 1, t !== null && a ? (l.child = va(
      l,
      t.child,
      null,
      u
    ), l.child = va(
      l,
      null,
      e,
      u
    )) : Jt(t, l, e, u), l.memoizedState = n.state, t = l.child) : t = Te(
      t,
      l,
      u
    ), t;
  }
  function or(t, l, e, a) {
    return ca(), l.flags |= 256, Jt(t, l, e, a), l.child;
  }
  var mc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function gc(t) {
    return { baseLanes: t, cachePool: I0() };
  }
  function vc(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= Ul), t;
  }
  function sr(t, l, e) {
    var a = l.pendingProps, u = !1, n = (l.flags & 128) !== 0, i;
    if ((i = n) || (i = t !== null && t.memoizedState === null ? !1 : (ul.current & 2) !== 0), i && (u = !0, l.flags &= -129), i = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (at) {
        if (u ? Ye(l) : Ge(), (t = xt) ? (t = Md(
          t,
          Gl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Re !== null ? { id: Pl, overflow: te } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Q0(t), e.return = l, l.child = e, $t = l, xt = null)) : t = null, t === null) throw Me(l);
        return vo(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ge(), u = l.mode, n = ii(
        { mode: "hidden", children: n },
        u
      ), a = fa(
        a,
        u,
        e,
        null
      ), n.return = l, a.return = l, n.sibling = a, l.child = n, a = l.child, a.memoizedState = gc(e), a.childLanes = vc(
        t,
        i,
        e
      ), l.memoizedState = mc, Qu(null, a)) : (Ye(l), yc(l, n));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var o = f.dehydrated;
      if (o !== null)
        return Im(
          t,
          l,
          n,
          i,
          a,
          o,
          f,
          e
        );
    }
    return u ? (Ge(), u = a.fallback, n = l.mode, f = t.child, o = f.sibling, a = me(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, o !== null ? u = me(o, u) : (u = fa(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = l, a.return = l, a.sibling = u, l.child = a, Qu(null, a), a = l.child, u = t.child.memoizedState, u === null ? u = gc(e) : (n = u.cachePool, n !== null ? (f = jt._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = I0(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = vc(
      t,
      i,
      e
    ), l.memoizedState = mc, Qu(t.child, a)) : (Ye(l), e = t.child, t = e.sibling, e = me(e, {
      mode: "visible",
      children: a.children
    }), e.return = l, e.sibling = null, t !== null && (i = l.deletions, i === null ? (l.deletions = [t], l.flags |= 16) : i.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function yc(t, l) {
    return l = ii(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function ii(t, l) {
    return t = yl(22, t, null, l), t.lanes = 0, t;
  }
  function fi(t, l, e) {
    return va(l, t.child, null, e), t = yc(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function Im(t, l, e, a, u, n, i, f) {
    if (e)
      return l.flags & 256 ? (Ye(l), l.flags &= -257, fi(
        t,
        l,
        f
      )) : l.memoizedState !== null ? (Ge(), l.child = t.child, l.flags |= 128, null) : (Ge(), n = u.fallback, i = l.mode, u = ii(
        { mode: "visible", children: u.children },
        i
      ), n = fa(
        n,
        i,
        f,
        null
      ), n.flags |= 2, u.return = l, n.return = l, u.sibling = n, l.child = u, va(l, t.child, null, f), u = l.child, u.memoizedState = gc(f), u.childLanes = vc(
        t,
        a,
        f
      ), l.memoizedState = mc, Qu(null, u));
    if (Ye(l), vo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(c(419)), u.stack = "", u.digest = a, Uu({ value: u, source: null, stack: null })), fi(
        t,
        l,
        f
      );
    }
    if (Zt || sa(t, l, f, !1), a = (f & t.childLanes) !== 0, Zt || a) {
      if (Le.current !== null)
        return fi(
          t,
          l,
          f
        );
      if (a = Ot, a !== null && (u = Ko(
        a,
        f
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, ia(t, u), pl(a, t, u), dc;
      return go(n) || Ai(), fi(
        t,
        l,
        f
      );
    }
    return go(n) ? (l.flags |= 192, l.child = t.child, null) : (t = i.treeContext, xt = jl(n.nextSibling), $t = l, at = !0, Ue = null, Gl = !1, t !== null && K0(l, t), l = yc(
      l,
      u.children
    ), l.flags |= 134221824, l);
  }
  function rr(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l), Yn(t.return, l, e);
  }
  function dr(t) {
    for (var l = null; t !== null; ) {
      var e = t.alternate;
      e !== null && Fn(e) === null && (l = t), t = t.sibling;
    }
    return l;
  }
  function ci(t, l, e, a, u, n) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = l, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function Sc(t) {
    var l = t.child;
    for (t.child = null; l !== null; ) {
      var e = l.sibling;
      l.sibling = t.child, t.child = l, l = e;
    }
  }
  function bc(t, l, e) {
    var a = l.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = ul.current;
    if (l.flags & 128)
      return Yu(l, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, l.flags |= 128) : i &= 1, Yu(l, i), u === "backwards" && t !== null ? (Sc(t), Jt(t, l, a, e), Sc(t)) : Jt(t, l, a, e), a = at ? Ru : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && rr(t, e, l);
        else if (t.tag === 19)
          rr(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "backwards":
        e = dr(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null, Sc(l)), ci(
          l,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = l.child, l.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Fn(t) === null) {
            l.child = u;
            break;
          }
          t = u.sibling, u.sibling = e, e = u, u = t;
        }
        ci(
          l,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ci(
          l,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        e = dr(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null), ci(
          l,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return l.child;
  }
  function hr(t, l, e) {
    var a = l.pendingProps;
    return Ce(l, l.type, a.value), Jt(t, l, a.children, e), l.child;
  }
  function Te(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), Ze |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (sa(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(c(153));
    if (l.child !== null) {
      for (t = l.child, e = me(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = me(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function Tc(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Gn(t)));
  }
  function Pm(t, l, e) {
    switch (l.tag) {
      case 3:
        ta(l, l.stateNode.containerInfo), Ce(l, jt, t.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        gu(l);
        break;
      case 4:
        ta(l, l.stateNode.containerInfo);
        break;
      case 10:
        Ce(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, Vf(l), null;
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ye(l), l.flags |= 128, null;
          a = sa(
            t,
            l,
            e,
            !1
          );
          var u = l.child.childLanes;
          return a || (e & u) !== 0 ? sr(t, l, e) : (Ye(l), t = Te(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        }
        Ye(l);
        break;
      case 19:
        if (l.flags & 128)
          return bc(
            t,
            l,
            e
          );
        if (u = (t.flags & 128) !== 0, a = (e & l.childLanes) !== 0, a || (sa(
          t,
          l,
          e,
          !1
        ), a = (e & l.childLanes) !== 0), u) {
          if (a)
            return bc(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (u = l.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Yu(l, ul.current), a) break;
        return null;
      case 22:
        return l.lanes = 0, ur(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        Ce(l, jt, t.memoizedState.cache);
    }
    return Te(t, l, e);
  }
  function mr(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        Zt = !0;
      else {
        if (!Tc(t, e) && (l.flags & 128) === 0)
          return Zt = !1, Pm(
            t,
            l,
            e
          );
        Zt = (t.flags & 131072) !== 0;
      }
    else
      Zt = !1, at && (l.flags & 1048576) !== 0 && V0(l, Ru, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (t = ma(l.elementType), l.type = t, typeof t == "function")
            xf(t) ? (a = Sa(t, a), l.tag = 1, l = cr(
              null,
              l,
              t,
              a,
              e
            )) : (l.tag = 0, l = hc(
              null,
              l,
              t,
              a,
              e
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === R) {
                l.tag = 11, l = lr(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === Q) {
                l.tag = 14, l = er(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === Dt) {
                l.tag = 10, l.type = t, l = hr(
                  null,
                  l,
                  e
                );
                break t;
              }
            }
            throw l = rt(t) || t, Error(c(306, l, ""));
          }
        }
        return l;
      case 0:
        return hc(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return a = l.type, u = Sa(
          a,
          l.pendingProps
        ), cr(
          t,
          l,
          a,
          u,
          e
        );
      case 3:
        t: {
          if (ta(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(c(387));
          a = l.pendingProps;
          var n = l.memoizedState;
          u = n.element, Gf(t, l), Lu(l, a, null, e);
          var i = l.memoizedState;
          if (a = i.cache, Ce(l, jt, a), a !== n.cache && Hf(
            l,
            [jt],
            e,
            !0
          ), qu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, l.updateQueue.baseState = n, l.memoizedState = n, l.flags & 256) {
              l = or(
                t,
                l,
                a,
                e
              );
              break t;
            } else if (a !== u) {
              u = ql(
                Error(c(424)),
                l
              ), Uu(u), l = or(
                t,
                l,
                a,
                e
              );
              break t;
            } else
              for (t = l.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, xt = jl(t.firstChild), $t = l, at = !0, Ue = null, Gl = !0, e = us(
                l,
                null,
                a,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ca(), a === u) {
              l = Te(
                t,
                l,
                e
              );
              break t;
            }
            Jt(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return Fa(t, l), t === null ? (e = Yd(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : at || (l.stateNode = Sd(
          l.type,
          l.pendingProps,
          sl.current,
          l
        )) : l.memoizedState = Yd(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return gu(l), t === null && at && (a = l.stateNode = Bd(
          l.type,
          l.pendingProps,
          sl.current
        ), $t = l, Gl = !0, u = xt, Fe(l.type) ? (yo = u, xt = jl(a.firstChild)) : xt = u), Jt(
          t,
          l,
          l.pendingProps.children,
          e
        ), Fa(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && at && ((u = a = xt) && (a = J1(
          a,
          l.type,
          l.pendingProps,
          Gl
        ), a !== null ? (l.stateNode = a, $t = l, xt = jl(a.firstChild), Gl = !1, u = !0) : u = !1), u || Me(l)), gu(l), u = l.type, n = l.pendingProps, i = t !== null ? t.memoizedProps : null, a = n.children, fo(u, n) ? a = null : i !== null && fo(u, i) && (l.flags |= 32), l.memoizedState !== null && (u = Ff(
          t,
          l,
          jm,
          null,
          null,
          e
        ), du._currentValue = u), Fa(t, l), Jt(t, l, a, e), l.child;
      case 6:
        return t === null && at && ((t = e = xt) && (e = F1(
          e,
          l.pendingProps,
          Gl
        ), e !== null ? (l.stateNode = e, $t = l, xt = null, t = !0) : t = !1), t || Me(l)), null;
      case 13:
        return sr(t, l, e);
      case 4:
        return ta(
          l,
          l.stateNode.containerInfo
        ), a = l.pendingProps, t === null ? l.child = va(
          l,
          null,
          a,
          e
        ) : Jt(t, l, a, e), l.child;
      case 11:
        return lr(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return a = l.pendingProps, Fa(t, l), Jt(t, l, a, e), l.child;
      case 8:
        return Jt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Jt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return hr(t, l, e);
      case 9:
        return u = l.type._context, a = l.pendingProps.children, ra(l), u = el(u), a = a(u), l.flags |= 1, Jt(t, l, a, e), l.child;
      case 14:
        return er(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return ar(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return bc(t, l, e);
      case 31:
        return $m(t, l, e);
      case 22:
        return ur(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return ra(l), a = el(jt), t === null ? (u = qf(), u === null && (u = Ot, n = Bf(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), l.memoizedState = { parent: a, cache: u }, Yf(l), Ce(l, jt, u)) : ((t.lanes & e) !== 0 && (Gf(t, l), Lu(l, null, null, e), qu()), u = t.memoizedState, n = l.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, l.memoizedState = u, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = u), Ce(l, jt, a)) : (a = n.cache, Ce(l, jt, a), a !== u.cache && Hf(
          l,
          [jt],
          e,
          !0
        ))), Jt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 30:
        return l.stateNode === null && (l.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = l.pendingProps, a.name != null && a.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : at && qn(l), t !== null && t.memoizedProps.name !== a.name ? l.flags |= 4194816 : Fa(t, l), Jt(t, l, a.children, e), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(c(156, l.tag));
  }
  function pe(t) {
    t.flags |= 4;
  }
  function pc(t, l, e, a, u) {
    var n;
    if ((n = (t.mode & 32) !== 0) && (n = e === null ? Qd(l, a) : Qd(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (kr()) t.flags |= 8192;
        else
          throw ga = Zn, Lf;
    } else t.flags &= -16777217;
  }
  function gr(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Zd(l))
      if (kr()) t.flags |= 8192;
      else
        throw ga = Zn, Lf;
  }
  function oi(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? Qo() : 536870912, t.lanes |= l, Pa |= l);
  }
  function Zu(t, l) {
    if (!at)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (l = t.tail, e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function Nt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, a = 0;
    if (l)
      for (var u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= a, t.childLanes = e, l;
  }
  function t1(t, l, e) {
    var a = l.pendingProps;
    switch (Rf(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Nt(l), null;
      case 1:
        return Nt(l), null;
      case 3:
        return e = l.stateNode, a = null, t !== null && (a = t.memoizedState.cache), l.memoizedState.cache !== a && (l.flags |= 2048), ye(jt), Ae(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (Xa(l) ? pe(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, Mf())), Nt(l), null;
      case 26:
        var u = l.type, n = l.memoizedState;
        return t === null ? (pe(l), n !== null ? (Nt(l), gr(l, n)) : (Nt(l), pc(
          l,
          u,
          null,
          a,
          e
        ))) : n ? n !== t.memoizedState ? (pe(l), Nt(l), gr(l, n)) : (Nt(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== a && pe(l), Nt(l), pc(
          l,
          u,
          t,
          a,
          e
        )), null;
      case 27:
        if (mn(l), e = sl.current, u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && pe(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(c(166));
            return Nt(l), l.subtreeFlags &= -33554433, null;
          }
          t = Tt.current, Xa(l) ? J0(l) : (t = Bd(u, a, e), l.stateNode = t, pe(l));
        }
        return Nt(l), l.subtreeFlags &= -33554433, null;
      case 5:
        if (mn(l), u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && pe(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(c(166));
            return Nt(l), l.subtreeFlags &= -33554433, null;
          }
          if (n = Tt.current, Xa(l))
            J0(l);
          else {
            var i = ln(
              sl.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[ll] = l, n[vl] = a;
            t: for (i = l.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === l) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === l)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            l.stateNode = n;
            t: switch (il(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && pe(l);
          }
        }
        return Nt(l), l.subtreeFlags &= -33554433, pc(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== a && pe(l);
        else {
          if (typeof a != "string" && l.stateNode === null)
            throw Error(c(166));
          if (t = sl.current, Xa(l)) {
            if (t = l.stateNode, e = l.memoizedProps, a = null, u = $t, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            t[ll] = l, t = !!(t.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || md(t.nodeValue, e)), t || Me(l, !0);
          } else
            t = ln(t).createTextNode(
              a
            ), t[ll] = l, l.stateNode = t;
        }
        return Nt(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Xa(l), e !== null) {
            if (t === null) {
              if (!a) throw Error(c(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(557));
              t[ll] = l;
            } else
              ca(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            Nt(l), t = !1;
          } else
            e = Mf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (Nl(l), l) : (Nl(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Nt(l), null;
      case 13:
        if (a = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Xa(l), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(c(318));
              if (u = l.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(c(317));
              u[ll] = l;
            } else
              ca(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            Nt(l), u = !1;
          } else
            u = Mf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return l.flags & 256 ? (Nl(l), l) : (Nl(l), null);
        }
        return Nl(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = a !== null, t = t !== null && t.memoizedState !== null, e && (a = l.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), oi(l, l.updateQueue), Nt(l), null);
      case 4:
        return Ae(), t === null && eo(l.stateNode.containerInfo), l.flags |= 67108864, Nt(l), null;
      case 10:
        return ye(l.type), Nt(l), null;
      case 19:
        if (Kf(l), a = l.memoizedState, a === null) return Nt(l), null;
        if (u = (l.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Zu(a, !1);
          else {
            if (qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (n = Fn(t), n !== null) {
                  for (l.flags |= 128, Zu(a, !1), t = n.updateQueue, l.updateQueue = t, oi(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    j0(e, t), e = e.sibling;
                  return Yu(
                    l,
                    ul.current & 1 | 2
                  ), at && ge(l, a.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            a.tail !== null && zl() > pi && (l.flags |= 128, u = !0, Zu(a, !1), l.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Fn(n), t !== null) {
              if (l.flags |= 128, u = !0, t = t.updateQueue, l.updateQueue = t, oi(l, t), Zu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !at)
                return Nt(l), null;
            } else
              2 * zl() - a.renderingStartTime > pi && e !== 536870912 && (l.flags |= 128, u = !0, Zu(a, !1), l.lanes = 4194304);
          a.isBackwards ? (n.sibling = l.child, l.child = n) : (t = a.last, t !== null ? t.sibling = n : l.child = n, a.last = n);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = zl(), t.sibling = null, n = ul.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || at ? Yu(l, n) : (e = n, yt(al, l), yt(ul, e), ol === null && (ol = l)), at && ge(l, a.treeForkCount), t;
        }
        return Nt(l), null;
      case 22:
      case 23:
        return Nl(l), Zf(), a = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (l.flags |= 8192) : a && (l.flags |= 8192), a ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (Nt(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : Nt(l), e = l.updateQueue, e !== null && oi(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), a = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), a !== e && (l.flags |= 2048), t !== null && Rt(ha), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), ye(jt), Nt(l), null;
      case 25:
        return null;
      case 30:
        return l.flags |= 33554432, Nt(l), null;
    }
    throw Error(c(156, l.tag));
  }
  function l1(t, l) {
    switch (Rf(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return ye(jt), Ae(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return mn(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (Nl(l), l.alternate === null)
            throw Error(c(340));
          ca();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (Nl(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(c(340));
          ca();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return Kf(l), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, t = l.memoizedState, t !== null && (t.rendering = null, t.tail = null), l.flags |= 4, l) : null;
      case 4:
        return Ae(), null;
      case 10:
        return ye(l.type), null;
      case 22:
      case 23:
        return Nl(l), Zf(), t !== null && Rt(ha), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return ye(jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vr(t, l) {
    switch (Rf(l), l.tag) {
      case 3:
        ye(jt), Ae();
        break;
      case 26:
      case 27:
      case 5:
        mn(l);
        break;
      case 4:
        Ae();
        break;
      case 31:
        l.memoizedState !== null && Nl(l);
        break;
      case 13:
        Nl(l);
        break;
      case 19:
        Kf(l);
        break;
      case 10:
        ye(l.type);
        break;
      case 22:
      case 23:
        Nl(l), Zf(), t !== null && Rt(ha);
        break;
      case 24:
        ye(jt);
    }
  }
  function Vu(t, l) {
    try {
      var e = l.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (f) {
      Et(l, l.return, f);
    }
  }
  function Xe(t, l, e) {
    try {
      var a = l.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, u = l;
              var o = e, m = f;
              try {
                m();
              } catch (S) {
                Et(
                  u,
                  o,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (S) {
      Et(l, l.return, S);
    }
  }
  function yr(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        is(l, e);
      } catch (a) {
        Et(t, t.return, a);
      }
    }
  }
  function Sr(t, l, e) {
    e.props = Sa(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      Et(t, l, a);
    }
  }
  function le(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, n = de(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Ad(n)), a = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Cl(t);
              b(
                t.child,
                !1,
                V1,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof e == "function" ? t.refCleanup = e(a) : e.current = a;
      }
    } catch (f) {
      Et(t, l, f);
    }
  }
  function nl(t, l) {
    var e = t.ref, a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          Et(t, l, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          Et(t, l, u);
        }
      else e.current = null;
  }
  function si(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++)
        Ud(
          t.stateNode,
          l[e]
        );
  }
  function br(t) {
    for (var l = t.return; l !== null && (zc(l) && Ud(t.stateNode, l.stateNode), !Ec(l)); )
      l = l.return;
  }
  function Ku(t) {
    for (var l = t.return; l !== null && (zc(l) && K1(t.stateNode, l.stateNode), !Ec(l)); )
      l = l.return;
  }
  function Ec(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function zc(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function _c(t) {
    var l = t.type, e = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      Et(t, t.return, u);
    }
  }
  function Ac(t, l, e) {
    try {
      var a = t.stateNode;
      x1(a, t.type, e, l), a[vl] = l;
    } catch (u) {
      Et(t, t.return, u);
    }
  }
  function Tr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Fe(t.type) || t.tag === 4;
  }
  function Oc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Tr(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Fe(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function xc(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(u), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = Il)), si(t, a), vt = !0;
    else if (u !== 4 && (u === 27 && (si(t, a), a = null, Fe(t.type) && (e = t.stateNode, l = null)), t = t.child, t !== null))
      for (xc(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        xc(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function ri(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? e.insertBefore(u, l) : e.appendChild(u), si(t, a), vt = !0;
    else if (u !== 4 && (u === 27 && (si(t, a), a = null, Fe(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (ri(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        ri(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function pr(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var a = t.type, u = l.attributes; u.length; )
        l.removeAttributeNode(u[0]);
      il(l, a, e), l[ll] = t, l[vl] = e;
    } catch (n) {
      Et(t, t.return, n);
    }
  }
  var di = !1, Dl = null;
  function Er(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (di = !0);
  }
  var ee = null;
  function zr() {
    var t = ee;
    return ee = null, t;
  }
  var Sl = 0;
  function ka(t, l, e, a, u) {
    return Sl = 0, _r(
      t.child,
      l,
      e,
      a,
      u
    );
  }
  function _r(t, l, e, a, u) {
    for (var n = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var f = so(i);
          a.push(f), f.view && (n = !0);
        } else
          n || so(i).view && (n = !0);
        di = !0, zd(
          i,
          Sl === 0 ? l : l + "_" + Sl,
          e
        ), Sl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || _r(
        t.child,
        l,
        e,
        a,
        u
      ) && (n = !0));
      t = t.sibling;
    }
    return n;
  }
  function ae(t, l) {
    for (; t !== null; )
      t.tag === 5 ? _d(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || ae(
        t.child,
        l
      )), t = t.sibling;
  }
  function hi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (hi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto")
            throw Error(c(544));
          var e = l.name;
          l = he(l.default, l.share), l !== "none" && (ka(
            t,
            e,
            l,
            null,
            !1
          ) || ae(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Nc(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode, a = t.memoizedProps, u = de(a, e), n = he(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? ka(t, u, n, null, !1) ? (hi(t), e.paired || l || au(t, a.onEnter)) : ae(t.child, !1) : hi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Nc(t, l), t = t.sibling;
    else hi(t);
  }
  function Dc(t) {
    if (Dl !== null && Dl.size !== 0) {
      var l = Dl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = l.get(a);
                if (u !== void 0) {
                  var n = he(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (ka(
                    t,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = t.stateNode, u.paired = n, n.paired = u, au(t, e.onShare)) : ae(t.child, !1)), l.delete(a), l.size === 0) break;
                }
              }
            }
            Dc(t);
          }
          t = t.sibling;
        }
    }
  }
  function Rc(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps, e = de(l, t.stateNode), a = Dl !== null ? Dl.get(e) : void 0, u = he(
        l.default,
        a !== void 0 ? l.share : l.exit
      );
      u !== "none" && (ka(t, e, u, null, !1) ? a !== void 0 ? (u = t.stateNode, a.paired = u, u.paired = a, Dl.delete(e), au(t, l.onShare)) : au(t, l.onExit) : ae(t.child, !1)), Dl !== null && Dc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Rc(t), t = t.sibling;
    else
      Dl !== null && Dc(t);
  }
  function Ar(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, e = de(l, t.stateNode);
        l = he(l.default, l.update), t.flags &= -5, l !== "none" && ka(
          t,
          e,
          l,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ar(t);
      t = t.sibling;
    }
  }
  function Uc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && (l.paired = null, ae(t.child, !1));
          }
          Uc(t);
        }
        t = t.sibling;
      }
  }
  function mi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ae(t.child, !1), Uc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        mi(t), t = t.sibling;
    else Uc(t);
  }
  function Or(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ae(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Or(t), t = t.sibling;
  }
  function Mc(t, l, e, a, u, n, i) {
    for (var f = !1; l !== null; ) {
      if (l.tag === 5) {
        var o = l.stateNode;
        if (n !== null && Sl < n.length) {
          var m = n[Sl], S = so(o);
          (m.view || S.view) && (f = !0);
          var p;
          if (p = (t.flags & 4) === 0)
            if (S.clip) p = !0;
            else {
              p = m.rect;
              var d = S.rect;
              p = p.y !== d.y || p.x !== d.x || p.height !== d.height || p.width !== d.width;
            }
          p && (t.flags |= 4), S.abs ? S = !m.abs : (m = m.rect, S = S.rect, S = m.height !== S.height || m.width !== S.width), S && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && zd(
          o,
          Sl === 0 ? e : e + "_" + Sl,
          u
        ), f && (t.flags & 4) !== 0 || (ee === null && (ee = []), ee.push(
          o,
          Sl === 0 ? a : a + "_" + Sl,
          l.memoizedProps
        )), Sl++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && i ? t.flags |= l.flags & 32 : Mc(
        t,
        l.child,
        e,
        a,
        u,
        n,
        i
      ) && (f = !0));
      l = l.sibling;
    }
    return f;
  }
  function xr(t, l) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = t.stateNode, u = de(e, a), n = he(e.default, e.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        Sl = 0, u = Mc(
          a,
          f,
          u,
          u,
          n,
          i,
          !1
        ), (t.flags & 4) !== 0 && u && au(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && xr(t);
      t = t.sibling;
    }
  }
  var It = !1, bt = !1, ue = !1, Cc = !1, Nr = typeof WeakSet == "function" ? WeakSet : Set, Pt = null, ne = !1, Ju = !1, gi = !1, Hc = !1;
  function e1(t, l, e) {
    if (t = t.containerInfo, no = hu, t = M0(t), Tf(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var f = 0, o = -1, m = -1, S = 0, p = 0, d = t, y = null;
            l: for (; ; ) {
              for (var U; d !== a || n !== 0 && d.nodeType !== 3 || (o = f + n), d !== i || u !== 0 && d.nodeType !== 3 || (m = f + u), d.nodeType === 3 && (f += d.nodeValue.length), (U = d.firstChild) !== null; )
                y = d, d = U;
              for (; ; ) {
                if (d === t) break l;
                if (y === a && ++S === n && (o = f), y === i && ++p === u && (m = f), (U = d.nextSibling) !== null) break;
                d = y, y = d.parentNode;
              }
              d = U;
            }
            a = o === -1 || m === -1 ? null : { start: o, end: m };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (io = { focusedElem: t, selectionRange: a }, hu = !1, e = (e & 335544064) === e, Pt = l, l = e ? 9270 : 1024; Pt !== null; ) {
      if (t = Pt, e && (a = t.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Rc(a[n]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && Er(t), vi(e);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Rc(a), vi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && Er(t), vi(e);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & l) !== 0 && a !== null ? (a.return = t, Pt = a) : (e && Ar(t), vi(e));
      }
    }
    Dl = null;
  }
  function vi(t) {
    for (; Pt !== null; ) {
      var l = Pt, e = t, a = l.alternate, u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = l.stateNode;
            try {
              var i = Sa(
                l.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              Et(l, l.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = l.stateNode.containerInfo, e = a.nodeType, e === 9)
              mo(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  mo(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && a !== null && (e = de(
            a.memoizedProps,
            a.stateNode
          ), u = l.memoizedProps, u = he(u.default, u.update), u !== "none" && ka(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(c(163));
      }
      if (a = l.sibling, a !== null) {
        a.return = l.return, Pt = a;
        break;
      }
      Pt = l.return;
    }
  }
  function Dr(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ie(t, e), a & 4 && Vu(5, e);
        break;
      case 1:
        if (ie(t, e), a & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Et(e, e.return, i);
            }
          else {
            var u = Sa(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              Et(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && yr(e), a & 512 && le(e, e.return);
        break;
      case 3:
        if (ie(t, e), a & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            is(t, l);
          } catch (i) {
            Et(e, e.return, i);
          }
        }
        break;
      case 27:
        l === null && a & 4 && pr(e);
      case 26:
      case 5:
        ie(t, e), l === null && a & 4 && _c(e), a & 512 && le(e, e.return);
        break;
      case 12:
        ie(t, e);
        break;
      case 31:
        ie(t, e), a & 4 && Cr(t, e);
        break;
      case 13:
        ie(t, e), a & 4 && Hr(t, e), a & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = m1.bind(
          null,
          e
        ), k1(t, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || It, !a) {
          var n = l !== null && l.memoizedState !== null || bt;
          l = It, u = bt, It = a, (bt = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Fl(
            t,
            e,
            a
          )) : ie(t, e), It = l, bt = u;
        }
        break;
      case 30:
        ie(t, e), a & 512 && le(e, e.return);
        break;
      case 7:
        a & 512 && le(e, e.return);
      default:
        ie(t, e);
    }
  }
  function Bc(t, l) {
    for (t = t.child; t !== null; )
      Rr(t, l), t = t.sibling;
  }
  function Rr(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = t.stateNode, n = t.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (o) {
          Et(t, t.return, o);
        }
        wc(t, l);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = l ? "" : t.memoizedProps, vt = !0;
        } catch (o) {
          Et(t, t.return, o);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          l ? Ed(f, !0) : Ed(t.stateNode, !1);
        } catch (o) {
          Et(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Bc(t, l);
        break;
      default:
        Bc(t, l);
    }
  }
  function wc(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, a = l;
          switch (e.tag) {
            case 4:
              Rr(e, a);
              break t;
            case 22:
              e.memoizedState === null && wc(e, a);
              break t;
            default:
              wc(e, a);
          }
        }
        t = t.sibling;
      }
  }
  function Ur(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, Ur(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && pn(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ut = null, bl = !1;
  function Kl(t, l, e) {
    for (e = e.child; e !== null; )
      Mr(t, l, e), e = e.sibling;
  }
  function Mr(t, l, e) {
    if (_l && typeof _l.onCommitFiberUnmount == "function")
      try {
        _l.onCommitFiberUnmount(vu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        bt || nl(e, l), Kl(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !bt && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        bt || nl(e, l), Ku(e);
        var a = Ut, u = bl;
        Fe(e.type) && (Ut = e.stateNode, bl = !1), Kl(
          t,
          l,
          e
        ), wd(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ut = a, bl = u;
        break;
      case 5:
        bt || nl(e, l), Ku(e);
      case 6:
        if (e.tag === 6 && Ku(e), a = Ut, u = bl, Ut = null, Kl(
          t,
          l,
          e
        ), Ut = a, bl = u, Ut !== null)
          if (bl)
            try {
              (Ut.nodeType === 9 ? Ut.body : Ut.nodeName === "HTML" ? Ut.ownerDocument.body : Ut).removeChild(e.stateNode), vt = !0;
            } catch (n) {
              Et(
                e,
                l,
                n
              );
            }
          else
            try {
              Ut.removeChild(e.stateNode), vt = !0;
            } catch (n) {
              Et(
                e,
                l,
                n
              );
            }
        break;
      case 18:
        Ut !== null && (bl ? (t = Ut, pd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), mu(t)) : pd(Ut, e.stateNode));
        break;
      case 4:
        a = Ut, u = bl, Ut = e.stateNode.containerInfo, bl = !0, Kl(
          t,
          l,
          e
        ), Ut = a, bl = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Xe(2, e, l), bt || Xe(4, e, l), Kl(
          t,
          l,
          e
        );
        break;
      case 1:
        bt || (nl(e, l), a = e.stateNode, typeof a.componentWillUnmount == "function" && Sr(
          e,
          l,
          a
        )), Kl(
          t,
          l,
          e
        );
        break;
      case 21:
        Kl(
          t,
          l,
          e
        );
        break;
      case 22:
        bt = (a = bt) || e.memoizedState !== null, Kl(
          t,
          l,
          e
        ), bt = a;
        break;
      case 30:
        nl(e, l), Kl(
          t,
          l,
          e
        );
        break;
      case 7:
        bt || nl(e, l), Kl(
          t,
          l,
          e
        );
        break;
      default:
        Kl(
          t,
          l,
          e
        );
    }
  }
  function Cr(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        mu(t);
      } catch (e) {
        Et(l, l.return, e);
      }
    }
  }
  function Hr(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        mu(t);
      } catch (e) {
        Et(l, l.return, e);
      }
  }
  function a1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new Nr()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new Nr()), l;
      default:
        throw Error(c(435, t.tag));
    }
  }
  function yi(t, l) {
    var e = a1(t);
    l.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = g1.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function hl(t, l, e) {
    var a = l.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = t, f = l, o = f;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Fe(o.type)) {
                Ut = o.stateNode, bl = !1;
                break t;
              }
              break;
            case 5:
              Ut = o.stateNode, bl = !1;
              break t;
            case 3:
            case 4:
              Ut = o.stateNode.containerInfo, bl = !0;
              break t;
          }
          o = o.return;
        }
        if (Ut === null) throw Error(c(160));
        Mr(i, f, n), Ut = null, bl = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        Br(l, t, e), l = l.sibling;
  }
  var Jl = null;
  function Br(t, l, e) {
    var a = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        hl(l, t, e), ml(t), u & 4 && (Xe(3, t, t.return), Vu(3, t), Xe(5, t, t.return));
        break;
      case 1:
        hl(l, t, e), ml(t), u & 512 && (bt || a === null || nl(a, a.return)), u & 64 && It && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
        break;
      case 26:
        if (n = Jl, hl(l, t, e), ml(t), u & 512 && (bt || a === null || nl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = t.memoizedState, a === null)
            if (e === null)
              if (t.stateNode === null)
                if (It)
                  t.stateNode = Sd(
                    t.type,
                    t.memoizedProps,
                    l.containerInfo,
                    t
                  );
                else {
                  t: {
                    l = t.type, e = t.memoizedProps, u = n.ownerDocument || n;
                    l: switch (l) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[bu] || a[ll] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(l), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), il(a, l, e), a[ll] = t, Wt(a), l = a;
                        break t;
                      case "link":
                        if (n = jd(
                          "link",
                          "href",
                          u
                        ).get(l + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), il(a, l, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = jd(
                          "meta",
                          "content",
                          u
                        ).get(l + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), il(a, l, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(c(468, l));
                    }
                    a[ll] = t, Wt(a), l = a;
                  }
                  t.stateNode = l;
                }
              else
                It || po(n, t.type, t.stateNode);
            else
              t.stateNode = Xd(
                n,
                e,
                t.memoizedProps
              );
          else
            u !== e ? (u === null ? (l = a.stateNode, l === null || bt || l.parentNode.removeChild(l)) : u.count--, e === null ? It || po(n, t.type, t.stateNode) : Xd(n, e, t.memoizedProps)) : e === null && t.stateNode !== null && Ac(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        hl(l, t, e), ml(t), u & 512 && (bt || a === null || nl(a, a.return)), a !== null && u & 4 && Ac(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = ue, ue = !1, hl(l, t, e), ue = n, ml(t), u & 512 && (bt || a === null || nl(a, a.return)), t.flags & 32) {
          l = t.stateNode;
          try {
            Ua(l, ""), vt = !0;
          } catch (S) {
            Et(t, t.return, S);
          }
        }
        u & 4 && t.stateNode != null && (l = t.memoizedProps, Ac(
          t,
          l,
          a !== null ? a.memoizedProps : l
        )), u & 1024 && (Cc = !0);
        break;
      case 6:
        if (hl(l, t, e), ml(t), u & 4) {
          if (t.stateNode === null)
            throw Error(c(162));
          l = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = l, vt = !0;
          } catch (S) {
            Et(t, t.return, S);
          }
        }
        break;
      case 3:
        if (vt = !1, Mi = null, n = Jl, Jl = en(l.containerInfo), hl(l, t, e), Jl = n, ml(t), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            mu(l.containerInfo);
          } catch (S) {
            Et(t, t.return, S);
          }
        Cc && (Cc = !1, wr(t)), vt = !1;
        break;
      case 4:
        u = ue, ue = It, a = e0(), n = Jl, Jl = en(
          t.stateNode.containerInfo
        ), hl(l, t, e), ml(t), Jl = n, vt && Ju && (gi = !0), vt = a, ue = u;
        break;
      case 12:
        hl(l, t, e), ml(t);
        break;
      case 31:
        hl(l, t, e), ml(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, yi(t, l)));
        break;
      case 13:
        hl(l, t, e), ml(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ti = zl()), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, yi(t, l)));
        break;
      case 22:
        n = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = It, o = bt, m = ue;
        It = f || n, ue = m || n, bt = o || i, hl(l, t, e), bt = o, ue = m, It = f, ml(t), u & 8192 && (l = t.stateNode, l._visibility = n ? l._visibility & -2 : l._visibility | 1, !n || a === null || i || It || bt || (l = i || bt, e = It, a = bt, It = n || It, bt = l, je(t, 2), It = e, bt = a), !n && ue || Bc(t, n)), u & 4 && (l = t.updateQueue, l !== null && (e = l.retryQueue, e !== null && (l.retryQueue = null, yi(t, e))));
        break;
      case 19:
        hl(l, t, e), ml(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, yi(t, l)));
        break;
      case 30:
        u & 512 && (bt || a === null || nl(a, a.return)), u = e0(), n = Ju, i = (e & 335544064) === e, f = t.memoizedProps, Ju = i && he(
          f.default,
          f.update
        ) !== "none", hl(l, t, e), ml(t), i && a !== null && vt && (t.flags |= 4), Ju = n, vt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (bt || a === null || nl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        hl(l, t, e), ml(t);
    }
  }
  function ml(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null; ) {
          if (Tr(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = t.return; u !== null; ) {
          if (zc(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Ec(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(c(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, o = Oc(t);
            ri(
              t,
              o,
              f,
              i
            );
            break;
          case 5:
            var m = e.stateNode;
            e.flags & 32 && (Ua(m, ""), e.flags &= -33);
            var S = Oc(t);
            ri(
              t,
              S,
              m,
              i
            );
            break;
          case 3:
          case 4:
            var p = e.stateNode.containerInfo, d = Oc(t);
            xc(
              t,
              d,
              p,
              i
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (y) {
        Et(t, t.return, y);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function wr(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        wr(l), l.tag === 5 && l.flags & 1024 && (l = l.stateNode, hu = !0, l.reset(), hu = !1), t = t.sibling;
      }
  }
  function Wa(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null; )
        qr(l, t), l = l.sibling;
    else xr(l);
  }
  function qr(t, l) {
    var e = t.alternate;
    if (e === null) Nc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Hc = ne = !1, zr(), Wa(l, t), !ne && !gi) {
            if (t = ee, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                e = t[a];
                var u = t[a + 1];
                _d(e, t[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            t = l.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Hc = !0;
          }
          ee = null;
          break;
        case 5:
          Wa(l, t);
          break;
        case 4:
          a = ne, ne = !1, Wa(l, t), ne && (gi = !0), ne = a;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? Nc(t, !1) : Wa(l, t));
          break;
        case 30:
          a = ne, u = zr(), ne = !1, Wa(l, t), ne && (t.flags |= 4);
          var n = t.memoizedProps, i = t.stateNode;
          l = de(n, i), i = de(e.memoizedProps, i);
          var f = he(n.default, n.update);
          f === "none" ? l = !1 : (n = e.memoizedState, e.memoizedState = null, e = t.child, Sl = 0, l = Mc(
            t,
            e,
            l,
            i,
            f,
            n,
            !0
          ), Sl !== (n === null ? 0 : n.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && l ? (au(
            t,
            t.memoizedProps.onUpdate
          ), ee = u) : u !== null && (u.push.apply(u, ee), ee = u), ne = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Wa(l, t);
      }
  }
  function ie(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        Dr(t, l.alternate, l), l = l.sibling;
  }
  function je(t, l) {
    for (t = t.child; t !== null; ) {
      var e = t, a = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Xe(4, e, e.return), je(
            e,
            a
          );
          break;
        case 1:
          nl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && Sr(
            e,
            e.return,
            u
          ), je(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && wd(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          nl(e, e.return), e.tag !== 5 && e.tag !== 27 || Ku(e), je(
            e,
            a
          );
          break;
        case 6:
          Ku(e);
          break;
        case 26:
          nl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || bt || u.parentNode.removeChild(u), je(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && je(
            e,
            a
          );
          break;
        case 30:
          nl(e, e.return), je(
            e,
            a
          );
          break;
        case 7:
          nl(e, e.return);
        default:
          je(
            e,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Fl(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null; ) {
      var a = l.alternate, u = t, n = l, i = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Fl(
            u,
            n,
            e
          ), Vu(4, n);
          break;
        case 1:
          if (Fl(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (S) {
              Et(a, a.return, S);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var m = u.shared.hiddenCallbacks;
              if (m !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < m.length; u++)
                  ns(m[u], o);
            } catch (S) {
              Et(a, a.return, S);
            }
          }
          f && i & 64 && yr(n), le(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && pr(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || br(n), Fl(
            u,
            n,
            e
          ), f && a === null && i & 4 && _c(n), le(n, n.return);
          break;
        case 6:
          br(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || It || po(
            en(o.ownerDocument),
            n.type,
            o
          ), Fl(
            u,
            n,
            e
          ), f && a === null && i & 4 && _c(n), le(n, n.return);
          break;
        case 12:
          Fl(
            u,
            n,
            e
          );
          break;
        case 31:
          Fl(
            u,
            n,
            e
          ), f && i & 4 && Cr(u, n);
          break;
        case 13:
          Fl(
            u,
            n,
            e
          ), f && i & 4 && Hr(u, n);
          break;
        case 22:
          n.memoizedState === null && Fl(
            u,
            n,
            e
          ), le(n, n.return);
          break;
        case 30:
          Fl(
            u,
            n,
            e
          ), le(n, n.return);
          break;
        case 7:
          le(n, n.return);
        default:
          Fl(
            u,
            n,
            e
          );
      }
      l = l.sibling;
    }
  }
  function qc(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && Mu(e));
  }
  function Lc(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Mu(t));
  }
  function Xl(t, l, e, a) {
    var u = (e & 335544064) === e;
    if (l.subtreeFlags & (u ? 10262 : 10256))
      for (l = l.child; l !== null; )
        Lr(
          t,
          l,
          e,
          a
        ), l = l.sibling;
    else u && Or(l);
  }
  function Lr(t, l, e, a) {
    var u = (e & 335544064) === e;
    u && l.alternate === null && l.return !== null && l.return.alternate !== null && mi(l);
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Xl(
          t,
          l,
          e,
          a
        ), n & 2048 && Vu(9, l);
        break;
      case 1:
        Xl(
          t,
          l,
          e,
          a
        );
        break;
      case 3:
        Xl(
          t,
          l,
          e,
          a
        ), u && Hc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), n & 2048 && (n = null, l.alternate !== null && (n = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== n && (l.refCount++, n != null && Mu(n)));
        break;
      case 12:
        if (n & 2048) {
          Xl(
            t,
            l,
            e,
            a
          ), n = l.stateNode;
          try {
            var i = l.memoizedProps, f = i.id, o = i.onPostCommit;
            typeof o == "function" && o(
              f,
              l.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (m) {
            Et(l, l.return, m);
          }
        } else
          Xl(
            t,
            l,
            e,
            a
          );
        break;
      case 31:
        Xl(
          t,
          l,
          e,
          a
        );
        break;
      case 13:
        Xl(
          t,
          l,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = l.stateNode, f = l.alternate, l.memoizedState !== null ? (u && f !== null && f.memoizedState === null && mi(f), i._visibility & 2 ? Xl(
          t,
          l,
          e,
          a
        ) : Fu(
          t,
          l
        )) : (u && f !== null && f.memoizedState !== null && mi(l), i._visibility & 2 ? Xl(
          t,
          l,
          e,
          a
        ) : (i._visibility |= 2, $a(
          t,
          l,
          e,
          a,
          (l.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && qc(f, l);
        break;
      case 24:
        Xl(
          t,
          l,
          e,
          a
        ), n & 2048 && Lc(l.alternate, l);
        break;
      case 30:
        u && (n = l.alternate, n !== null && (ae(n.child, !0), ae(l.child, !0))), Xl(
          t,
          l,
          e,
          a
        );
        break;
      default:
        Xl(
          t,
          l,
          e,
          a
        );
    }
  }
  function $a(t, l, e, a, u) {
    for (u = u && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var n = t, i = l, f = e, o = a, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          $a(
            n,
            i,
            f,
            o,
            u
          ), Vu(8, i);
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          i.memoizedState !== null ? S._visibility & 2 ? $a(
            n,
            i,
            f,
            o,
            u
          ) : Fu(
            n,
            i
          ) : (S._visibility |= 2, $a(
            n,
            i,
            f,
            o,
            u
          )), u && m & 2048 && qc(
            i.alternate,
            i
          );
          break;
        case 24:
          $a(
            n,
            i,
            f,
            o,
            u
          ), u && m & 2048 && Lc(i.alternate, i);
          break;
        default:
          $a(
            n,
            i,
            f,
            o,
            u
          );
      }
      l = l.sibling;
    }
  }
  function Fu(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, a = l, u = a.flags;
        switch (a.tag) {
          case 22:
            Fu(e, a), u & 2048 && qc(
              a.alternate,
              a
            );
            break;
          case 24:
            Fu(e, a), u & 2048 && Lc(a.alternate, a);
            break;
          default:
            Fu(e, a);
        }
        l = l.sibling;
      }
  }
  var ba = 8192;
  function Ta(t, l, e) {
    if (t.subtreeFlags & ba)
      for (t = t.child; t !== null; )
        Yr(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function Yr(t, l, e) {
    switch (t.tag) {
      case 26:
        Ta(
          t,
          l,
          e
        ), t.flags & ba && (t.memoizedState !== null ? og(
          e,
          Jl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (l & 335544128) === l && Kd(e, t)));
        break;
      case 5:
        Ta(
          t,
          l,
          e
        ), t.flags & ba && (t = t.stateNode, (l & 335544128) === l && Kd(e, t));
        break;
      case 3:
      case 4:
        var a = Jl;
        Jl = en(t.stateNode.containerInfo), Ta(
          t,
          l,
          e
        ), Jl = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = ba, ba = 16777216, Ta(
          t,
          l,
          e
        ), ba = a) : Ta(
          t,
          l,
          e
        ));
        break;
      case 30:
        if ((t.flags & ba) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var u = t.stateNode;
          u.paired = null, Dl === null && (Dl = /* @__PURE__ */ new Map()), Dl.set(a, u);
        }
        Ta(
          t,
          l,
          e
        );
        break;
      default:
        Ta(
          t,
          l,
          e
        );
    }
  }
  function Gr(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function ku(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Pt = a, jr(
            a,
            t
          );
        }
      Gr(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Xr(t), t = t.sibling;
  }
  function Xr(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ku(t), t.flags & 2048 && Xe(9, t, t.return);
        break;
      case 3:
        ku(t);
        break;
      case 12:
        ku(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, Si(t)) : ku(t);
        break;
      default:
        ku(t);
    }
  }
  function Si(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Pt = a, jr(
            a,
            t
          );
        }
      Gr(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          Xe(8, l, l.return), Si(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, Si(l));
          break;
        default:
          Si(l);
      }
      t = t.sibling;
    }
  }
  function jr(t, l) {
    for (; Pt !== null; ) {
      var e = Pt;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Xe(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Mu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Pt = a;
      else
        t: for (e = t; Pt !== null; ) {
          a = Pt;
          var u = a.sibling, n = a.return;
          if (Ur(a), a === e) {
            Pt = null;
            break t;
          }
          if (u !== null) {
            u.return = n, Pt = u;
            break t;
          }
          Pt = n;
        }
    }
  }
  var u1 = {
    getCacheForType: function(t) {
      var l = el(jt), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return el(jt).controller.signal;
    }
  }, n1 = typeof WeakMap == "function" ? WeakMap : Map, St = 0, Ot = null, nt = null, ct = 0, pt = 0, Rl = null, Qe = !1, Ia = !1, Yc = !1, Ee = 0, qt = 0, Ze = 0, pa = 0, bi = 0, Ul = 0, Pa = 0, Wu = null, Tl = null, Gc = !1, Ti = 0, Qr = 0, pi = 1 / 0, Ei = null, Ve = null, Ht = 0, kl = null, Ea = null, fe = 0, Xc = 0, jc = null, Zr = null, tu = null, lu = null, eu = null, $u = 0, zi = null;
  function Ml() {
    return (St & 2) !== 0 && ct !== 0 ? ct & -ct : L.T !== null ? Ic() : Jo();
  }
  function Vr() {
    if (Ul === 0)
      if ((ct & 536870912) === 0 || at) {
        var t = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), Ul = t;
      } else Ul = 536870912;
    return t = al.current, t !== null && (t.flags |= 32), Ul;
  }
  function au(t, l) {
    if (l != null) {
      var e = t.stateNode, a = e.ref;
      a === null && (a = e.ref = Ad(
        de(t.memoizedProps, e)
      )), lu === null && (lu = []), lu.push(l.bind(null, a));
    }
  }
  function pl(t, l, e) {
    (t === Ot && (pt === 2 || pt === 9) || t.cancelPendingCommit !== null) && (uu(t, 0), Ke(
      t,
      ct,
      Ul,
      !1
    )), Su(t, e), ((St & 2) === 0 || t !== Ot) && (t === Ot && ((St & 2) === 0 && (pa |= e), qt === 4 && Ke(
      t,
      ct,
      Ul,
      !1
    )), ce(t));
  }
  function Kr(t, l, e) {
    if ((St & 6) !== 0) throw Error(c(327));
    var a = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || yu(t, l), u = a ? c1(t, l) : Zc(t, l, !0), n = a;
    do {
      if (u === 0) {
        Ia && !a && Ke(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, n && !i1(e)) {
          u = Zc(t, l, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = l, t.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            l = i;
            t: {
              var f = t;
              u = Wu;
              var o = f.current.memoizedState.isDehydrated;
              if (o && (uu(f, i).flags |= 256), i = Zc(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Yc && !o) {
                  f.errorRecoveryDisabledLanes |= n, pa |= n, u = 4;
                  break t;
                }
                n = Tl, Tl = u, n !== null && (Tl === null ? Tl = n : Tl.push.apply(
                  Tl,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          uu(t, 0), Ke(t, l, 0, !0);
          break;
        }
        t: {
          switch (a = t, n = u, n) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l)
                break;
            case 6:
              Ke(
                a,
                l,
                Ul,
                !Qe
              );
              break t;
            case 2:
              Tl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((l & 62914560) === l && (u = Ti + 300 - zl(), 10 < u)) {
            if (Ke(
              a,
              l,
              Ul,
              !Qe
            ), bn(a, 0, !0) !== 0) break t;
            fe = l, a.timeoutHandle = oo(
              Jr.bind(
                null,
                a,
                e,
                Tl,
                Ei,
                Gc,
                l,
                Ul,
                pa,
                Pa,
                Qe,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          Jr(
            a,
            e,
            Tl,
            Ei,
            Gc,
            l,
            Ul,
            pa,
            Pa,
            Qe,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ce(t);
  }
  function Jr(t, l, e, a, u, n, i, f, o, m, S, p, d, y) {
    t.timeoutHandle = -1;
    var U = l.subtreeFlags, w = (n & 335544064) === n;
    if (p = null, (w || U & 8192 || (U & 16785408) === 16785408) && (p = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Il
    }, Dl = null, Yr(
      l,
      n,
      p
    ), w && (U = p, w = t.containerInfo, w = (w.nodeType === 9 ? w : w.ownerDocument).__reactViewTransition, w != null && (U.count++, U.waitingForViewTransition = !0, U = nn.bind(U), w.finished.then(U, U))), U = (n & 62914560) === n ? Ti - zl() : (n & 4194048) === n ? Qr - zl() : 0, U = sg(
      p,
      U
    ), U !== null)) {
      fe = n, t.cancelPendingCommit = U(
        ld.bind(
          null,
          t,
          l,
          n,
          e,
          a,
          u,
          i,
          f,
          o,
          m,
          S,
          p,
          null,
          d,
          y
        )
      ), Ke(t, n, i, !m);
      return;
    }
    ld(
      t,
      l,
      n,
      e,
      a,
      u,
      i,
      f,
      o,
      m,
      S,
      p
    );
  }
  function i1(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!xl(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function Ke(t, l, e, a) {
    l = jo(t, l), l &= ~bi, l &= ~pa, t.suspendedLanes |= l, t.pingedLanes &= ~l, a && (t.warmLanes |= l), a = t.expirationTimes;
    for (var u = l; 0 < u; ) {
      var n = 31 - Al(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Zo(t, e, l);
  }
  function _i() {
    return (St & 6) === 0 ? (Iu(0), !1) : !0;
  }
  function Qc() {
    if (nt !== null) {
      if (pt === 0)
        var t = nt.return;
      else
        t = nt, ve = oa = null, $f(t), Za = null, Bu = 0, t = nt;
      for (; t !== null; )
        vr(t.alternate, t), t = t.return;
      nt = null;
    }
  }
  function uu(t, l) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, R1(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), fe = 0, Qc(), Ot = t, nt = e = me(t.current, null), ct = l, pt = 0, Rl = null, Qe = !1, Ia = yu(t, l), Yc = !1, Pa = Ul = bi = pa = Ze = qt = 0, Tl = Wu = null, Gc = !1, Ee = jo(t, l), Mn(), e;
  }
  function Fr(t, l) {
    k = null, L.H = ai, l === Qa || l === Qn ? (l = ls(), pt = 3) : l === Lf ? (l = ls(), pt = 4) : pt = l === dc ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, Rl = l, nt === null && (qt = 1, ui(
      t,
      ql(l, t.current)
    ));
  }
  function kr() {
    var t = al.current;
    return t === null ? !0 : (ct & 4194048) === ct ? ol === null : (ct & 62914560) === ct || (ct & 536870912) !== 0 ? t === ol : !1;
  }
  function Wr() {
    var t = L.H;
    return L.H = ai, t === null ? ai : t;
  }
  function $r() {
    var t = L.A;
    return L.A = u1, t;
  }
  function Ai() {
    qt = 4, Qe || (ct & 4194048) !== ct && al.current !== null || (Ia = !0), (Ze & 134217727) === 0 && (pa & 134217727) === 0 || Ot === null || Ke(
      Ot,
      ct,
      Ul,
      !1
    );
  }
  function Zc(t, l, e) {
    var a = St;
    St |= 2;
    var u = Wr(), n = $r();
    (Ot !== t || ct !== l) && (Ei = null, uu(t, l)), l = !1;
    var i = qt;
    t: do
      try {
        if (pt !== 0 && nt !== null) {
          var f = nt, o = Rl;
          switch (pt) {
            case 8:
              Qc(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              al.current === null && (l = !0);
              var m = pt;
              if (pt = 0, Rl = null, nu(t, f, o, m), e && Ia) {
                i = 0;
                break t;
              }
              break;
            default:
              m = pt, pt = 0, Rl = null, nu(t, f, o, m);
          }
        }
        f1(), i = qt;
        break;
      } catch (S) {
        Fr(t, S);
      }
    while (!0);
    return l && t.shellSuspendCounter++, ve = oa = null, St = a, L.H = u, L.A = n, nt === null && (Ot = null, ct = 0, Mn()), i;
  }
  function f1() {
    for (; nt !== null; ) Ir(nt);
  }
  function c1(t, l) {
    var e = St;
    St |= 2;
    var a = Wr(), u = $r();
    Ot !== t || ct !== l ? (Ei = null, pi = zl() + 500, uu(t, l)) : Ia = yu(
      t,
      l
    );
    t: do
      try {
        if (pt !== 0 && nt !== null) {
          l = nt;
          var n = Rl;
          l: switch (pt) {
            case 1:
              pt = 0, Rl = null, nu(t, l, n, 1);
              break;
            case 2:
            case 9:
              if (P0(n)) {
                pt = 0, Rl = null, Pr(l);
                break;
              }
              l = function() {
                pt !== 2 && pt !== 9 || Ot !== t || (pt = 7), ce(t);
              }, n.then(l, l);
              break t;
            case 3:
              pt = 7;
              break t;
            case 4:
              pt = 5;
              break t;
            case 7:
              P0(n) ? (pt = 0, Rl = null, Pr(l)) : (pt = 0, Rl = null, nu(t, l, n, 7));
              break;
            case 5:
              var i = null;
              switch (nt.tag) {
                case 26:
                  i = nt.memoizedState;
                case 5:
                case 27:
                  var f = nt;
                  if (i ? Zd(i) : f.stateNode.complete) {
                    pt = 0, Rl = null;
                    var o = f.sibling;
                    if (o !== null) nt = o;
                    else {
                      var m = f.return;
                      m !== null ? (nt = m, Oi(m)) : nt = null;
                    }
                    break l;
                  }
              }
              pt = 0, Rl = null, nu(t, l, n, 5);
              break;
            case 6:
              pt = 0, Rl = null, nu(t, l, n, 6);
              break;
            case 8:
              Qc(), qt = 6;
              break t;
            default:
              throw Error(c(462));
          }
        }
        o1();
        break;
      } catch (S) {
        Fr(t, S);
      }
    while (!0);
    return ve = oa = null, L.H = a, L.A = u, St = e, nt !== null ? 0 : (Ot = null, ct = 0, Mn(), qt);
  }
  function o1() {
    for (; nt !== null && !Oh(); )
      Ir(nt);
  }
  function Ir(t) {
    var l = mr(t.alternate, t, Ee);
    t.memoizedProps = t.pendingProps, l === null ? Oi(t) : nt = l;
  }
  function Pr(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = fr(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          ct
        );
        break;
      case 11:
        l = fr(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          ct
        );
        break;
      case 5:
        $f(l);
        var a = l;
        a === $t && (at ? (Ln(a), a.tag === 5 && a.stateNode != null && (xt = a.stateNode)) : (Ln(a), at = !0));
      default:
        vr(e, l), l = nt = j0(l, Ee), l = mr(e, l, Ee);
    }
    t.memoizedProps = t.pendingProps, l === null ? Oi(t) : nt = l;
  }
  function nu(t, l, e, a) {
    ve = oa = null, $f(l), Za = null, Bu = 0;
    var u = l.return;
    try {
      if (Wm(
        t,
        u,
        l,
        e,
        ct
      )) {
        qt = 1, ui(
          t,
          ql(e, t.current)
        ), nt = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw nt = u, n;
      qt = 1, ui(
        t,
        ql(e, t.current)
      ), nt = null;
      return;
    }
    l.flags & 32768 ? (at || a === 1 ? t = !0 : Ia || (ct & 536870912) !== 0 ? t = !1 : (Qe = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = al.current, a !== null && a.tag === 13 && (a.flags |= 16384))), td(l, t)) : Oi(l);
  }
  function Oi(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        td(
          l,
          Qe
        );
        return;
      }
      t = l.return;
      var e = t1(
        l.alternate,
        l,
        Ee
      );
      if (e !== null) {
        nt = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        nt = l;
        return;
      }
      nt = l = t;
    } while (l !== null);
    qt === 0 && (qt = 5);
  }
  function td(t, l) {
    do {
      var e = l1(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, nt = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        nt = t;
        return;
      }
      nt = t = e;
    } while (t !== null);
    qt = 6, nt = null;
  }
  function ld(t, l, e, a, u, n, i, f, o, m, S, p) {
    t.cancelPendingCommit = null;
    do
      xi();
    while (Ht !== 0);
    if ((St & 6) !== 0) throw Error(c(327));
    if (l !== null) {
      if (l === t.current) throw Error(c(177));
      t === Ot && (nt = Ot = null, ct = 0), Ea = l, kl = t, fe = e, jc = u, Zr = a, s1(
        t,
        l,
        e,
        i,
        f,
        o,
        p
      );
    }
  }
  function s1(t, l, e, a, u, n, i) {
    var f = l.lanes | l.childLanes;
    if (Xc = f, f |= Af, wh(
      t,
      e,
      f,
      a,
      u,
      n
    ), lu = null, (e & 335544064) === e ? (eu = Lm(t), a = 10262) : (eu = null, a = 10256), (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, v1(gn, function() {
      return Fc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), di = !1, a = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || a) {
      a = L.T, L.T = null, u = x.p, x.p = 2, n = St, St |= 4;
      try {
        e1(t, l, e);
      } finally {
        St = n, x.p = u, L.T = a;
      }
    }
    Ht = 1, di ? tu = w1(
      i,
      t.containerInfo,
      eu,
      Vc,
      Kc,
      d1,
      Jc,
      Fc,
      r1
    ) : (Vc(), Kc(), Jc());
  }
  function r1(t) {
    if (Ht !== 0) {
      var l = kl.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function d1() {
    Ht === 3 && (Ht = 0, qr(Ea, kl), Ht = 4);
  }
  function Vc() {
    if (Ht === 1) {
      Ht = 0;
      var t = kl, l = Ea, e = fe, a = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || a) {
        a = L.T, L.T = null;
        var u = x.p;
        x.p = 2;
        var n = St;
        St |= 4;
        try {
          Ju = gi = !1, Br(l, t, e), e = io;
          var i = M0(t.containerInfo), f = e.focusedElem, o = e.selectionRange;
          if (i !== f && f && f.ownerDocument && U0(
            f.ownerDocument.documentElement,
            f
          )) {
            if (o !== null && Tf(f)) {
              var m = o.start, S = o.end;
              if (S === void 0 && (S = m), "selectionStart" in f)
                f.selectionStart = m, f.selectionEnd = Math.min(
                  S,
                  f.value.length
                );
              else {
                var p = f.ownerDocument || document, d = p && p.defaultView || window;
                if (d.getSelection) {
                  var y = d.getSelection(), U = f.textContent.length, w = Math.min(o.start, U), W = o.end === void 0 ? w : Math.min(o.end, U);
                  !y.extend && w > W && (i = W, W = w, w = i);
                  var h = R0(
                    f,
                    w
                  ), s = R0(
                    f,
                    W
                  );
                  if (h && s && (y.rangeCount !== 1 || y.anchorNode !== h.node || y.anchorOffset !== h.offset || y.focusNode !== s.node || y.focusOffset !== s.offset)) {
                    var g = p.createRange();
                    g.setStart(h.node, h.offset), y.removeAllRanges(), w > W ? (y.addRange(g), y.extend(s.node, s.offset)) : (g.setEnd(s.node, s.offset), y.addRange(g));
                  }
                }
              }
            }
            for (p = [], y = f; y = y.parentNode; )
              y.nodeType === 1 && p.push({
                element: y,
                left: y.scrollLeft,
                top: y.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < p.length; f++) {
              var T = p[f];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          hu = !!no, io = no = null;
        } finally {
          St = n, x.p = u, L.T = a;
        }
      }
      t.current = l, Ht = 2;
    }
  }
  function Kc() {
    if (Ht === 2) {
      Ht = 0;
      var t = kl, l = Ea, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = L.T, L.T = null;
        var a = x.p;
        x.p = 2;
        var u = St;
        St |= 4;
        try {
          Dr(t, l.alternate, l);
        } finally {
          St = u, x.p = a, L.T = e;
        }
      }
      Ht = 3;
    }
  }
  function Jc() {
    if (Ht === 4 || Ht === 3) {
      Ht = 0;
      var t = tu;
      tu = null, xh();
      var l = kl, e = Ea, a = fe, u = Zr, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Ht = 5 : (Ht = 0, Ea = kl = null, ed(l, l.pendingLanes)), n = l.pendingLanes, n === 0 && (Ve = null), lf(a), e = e.stateNode, _l && typeof _l.onCommitFiberRoot == "function")
        try {
          _l.onCommitFiberRoot(
            vu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = L.T, n = x.p, x.p = 2, L.T = null;
        try {
          for (var i = l.onRecoverableError, f = 0; f < u.length; f++) {
            var o = u[f];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          L.T = e, x.p = n;
        }
      }
      if (u = lu, i = eu, eu = null, u !== null && (lu = null, i === null && (i = []), t !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            i
          ), e !== void 0 && t.finished.finally(e);
      (fe & 3) !== 0 && xi(), ce(l), n = l.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? l === zi ? $u++ : ($u = 0, zi = l) : ($u = 0, zi = null), Iu(0);
    }
  }
  function ed(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, Mu(l)));
  }
  function xi() {
    return tu !== null && (tu.skipTransition(), tu = null), Vc(), Kc(), Jc(), Fc();
  }
  function Fc() {
    if (Ht !== 5) return !1;
    var t = kl, l = Xc;
    Xc = 0;
    var e = lf(fe), a = L.T, u = x.p;
    try {
      x.p = 32 > e ? 32 : e, L.T = null, e = jc, jc = null;
      var n = kl, i = fe;
      if (Ht = 0, Ea = kl = null, fe = 0, (St & 6) !== 0) throw Error(c(331));
      var f = St;
      if (St |= 4, Xr(n.current), Lr(
        n,
        n.current,
        i,
        e
      ), St = f, Iu(0, !1), _l && typeof _l.onPostCommitFiberRoot == "function")
        try {
          _l.onPostCommitFiberRoot(vu, n);
        } catch {
        }
      return !0;
    } finally {
      x.p = u, L.T = a, ed(t, l);
    }
  }
  function ad(t, l, e) {
    l = ql(e, l), l = rc(t.stateNode, l, 2), t = qe(t, l, 2), t !== null && (Su(t, 2), ce(t));
  }
  function Et(t, l, e) {
    if (t.tag === 3)
      ad(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          ad(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ve === null || !Ve.has(a))) {
            t = ql(e, t), e = Ps(2), a = qe(l, e, 2), a !== null && (tr(
              e,
              a,
              l,
              t
            ), Su(a, 2), ce(a));
            break;
          }
        }
        l = l.return;
      }
  }
  function kc(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new n1();
      var u = /* @__PURE__ */ new Set();
      a.set(l, u);
    } else
      u = a.get(l), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(l, u));
    u.has(e) || (Yc = !0, u.add(e), t = h1.bind(null, t, l, e), l.then(t, t));
  }
  function h1(t, l, e) {
    var a = t.pingCache;
    a !== null && a.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, Ot === t && (ct & e) === e && ((qt === 4 || qt === 3 && (ct & 62914560) === ct && 300 > zl() - Ti) && (St & 2) === 0 ? uu(t, 0) : bi |= e, Pa === ct && (Pa = 0)), ce(t);
  }
  function ud(t, l) {
    l === 0 && (l = Qo()), t = ia(t, l), t !== null && (Su(t, l), ce(t));
  }
  function m1(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), ud(t, e);
  }
  function g1(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, u = t.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    a !== null && a.delete(l), ud(t, e);
  }
  function v1(t, l) {
    return $i(t, l);
  }
  var iu = null, fu = null, Wc = !1, Ni = !1, $c = !1, Je = 0;
  function ce(t) {
    t !== fu && t.next === null && (fu === null ? iu = fu = t : fu = fu.next = t), Ni = !0, Wc || (Wc = !0, S1());
  }
  function Iu(t, l) {
    if (!$c && Ni) {
      $c = !0;
      do
        for (var e = !1, a = iu; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - Al(42 | t) + 1) - 1, n &= u & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, cd(a, n));
          } else
            n = ct, n = bn(
              a,
              a === Ot ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || yu(a, n) || (e = !0, cd(a, n));
          a = a.next;
        }
      while (e);
      $c = !1;
    }
  }
  function y1() {
    nd();
  }
  function nd() {
    Ni = Wc = !1;
    var t = 0;
    Je !== 0 && D1() && (t = Je);
    for (var l = zl(), e = null, a = iu; a !== null; ) {
      var u = a.next, n = id(a, l);
      n === 0 ? (a.next = null, e === null ? iu = u : e.next = u, u === null && (fu = e)) : (e = a, (t !== 0 || (n & 3) !== 0) && (Ni = !0)), a = u;
    }
    Ht !== 0 && Ht !== 5 || Iu(t), Je !== 0 && (Je = 0);
  }
  function id(t, l) {
    for (var e = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - Al(n), f = 1 << i, o = u[i];
      o === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[i] = Bh(f, l)) : o <= l && (t.expiredLanes |= f), n &= ~f;
    }
    if (l = Ot, e = ct, e = bn(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, e === 0 || t === l && (pt === 2 || pt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Ii(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || yu(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (a !== null && Ii(a), lf(e)) {
        case 2:
        case 8:
          e = Go;
          break;
        case 32:
          e = gn;
          break;
        case 268435456:
          e = Xo;
          break;
        default:
          e = gn;
      }
      return a = fd.bind(null, t), e = $i(e, a), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return a !== null && a !== null && Ii(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function fd(t, l) {
    if (Ht !== 0 && Ht !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (xi() && t.callbackNode !== e)
      return null;
    var a = ct;
    return a = bn(
      t,
      t === Ot ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Kr(t, a, l), id(t, zl()), t.callbackNode != null && t.callbackNode === e ? fd.bind(null, t) : null);
  }
  function cd(t, l) {
    if (xi()) return null;
    Kr(t, l, !0);
  }
  function S1() {
    U1(function() {
      (St & 6) !== 0 ? $i(
        Yo,
        y1
      ) : nd();
    });
  }
  function Ic() {
    if (Je === 0) {
      var t = da;
      t === 0 && (t = vn, vn <<= 1, (vn & 261888) === 0 && (vn = 256)), Je = t;
    }
    return Je;
  }
  function od(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : _n(t);
  }
  function b1(t, l, e, a, u) {
    if (l === "submit" && e && e.stateNode === u) {
      var n = od(
        (u[vl] || null).action
      ), i = a.submitter;
      i && (l = (l = i[vl] || null) ? od(l.formAction) : i.getAttribute("formAction"), l !== null && (n = l, i = null));
      var f = new Nn(
        "action",
        "action",
        null,
        a,
        u
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Je !== 0) {
                  var o = new FormData(u, i);
                  ic(
                    e,
                    {
                      pending: !0,
                      data: o,
                      method: u.method,
                      action: n
                    },
                    null,
                    o
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), o = new FormData(u, i), ic(
                  e,
                  {
                    pending: !0,
                    data: o,
                    method: u.method,
                    action: n
                  },
                  n,
                  o
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Pc = 0; Pc < _f.length; Pc++) {
    var to = _f[Pc], T1 = to.toLowerCase(), p1 = to[0].toUpperCase() + to.slice(1);
    Vl(
      T1,
      "on" + p1
    );
  }
  Vl(B0, "onAnimationEnd"), Vl(w0, "onAnimationIteration"), Vl(q0, "onAnimationStart"), Vl("dblclick", "onDoubleClick"), Vl("focusin", "onFocus"), Vl("focusout", "onBlur"), Vl(Rm, "onTransitionRun"), Vl(Um, "onTransitionStart"), Vl(Mm, "onTransitionCancel"), Vl(L0, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), aa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), aa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), aa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), aa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Pu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), E1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pu)
  );
  function sd(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e], u = a.event;
      a = a.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], o = f.instance, m = f.currentTarget;
            if (f = f.listener, o !== n && u.isPropagationStopped())
              break t;
            n = f, u.currentTarget = m;
            try {
              n(u);
            } catch (S) {
              Un(S);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], o = f.instance, m = f.currentTarget, f = f.listener, o !== n && u.isPropagationStopped())
              break t;
            n = f, u.currentTarget = m;
            try {
              n(u);
            } catch (S) {
              Un(S);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function it(t, l) {
    var e = l[ko];
    e === void 0 && (e = l[ko] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    e.has(a) || (rd(l, t, 2, !1), e.add(a));
  }
  function lo(t, l, e) {
    var a = 0;
    l && (a |= 4), rd(
      e,
      t,
      a,
      l
    );
  }
  var Di = "_reactListening" + Math.random().toString(36).slice(2);
  function eo(t) {
    if (!t[Di]) {
      t[Di] = !0, Io.forEach(function(e) {
        e !== "selectionchange" && (E1.has(e) || lo(e, !1, t), lo(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[Di] || (l[Di] = !0, lo("selectionchange", !1, l));
    }
  }
  function rd(t, l, e, a) {
    switch (th(l)) {
      case 2:
        var u = mg;
        break;
      case 8:
        u = gg;
        break;
      default:
        u = zo;
    }
    e = u.bind(
      null,
      l,
      e,
      t
    ), u = void 0, !sf || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (u = !0), a ? u !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: u
    }) : t.addEventListener(l, e, !0) : u !== void 0 ? t.addEventListener(l, e, {
      passive: u
    }) : t.addEventListener(l, e, !1);
  }
  function ao(t, l, e, a, u) {
    var n = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = ea(f), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = i;
              continue t;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    r0(function() {
      var m = n, S = cf(e), p = [];
      t: {
        var d = Y0.get(t);
        if (d !== void 0) {
          var y = Nn, U = t;
          switch (t) {
            case "keypress":
              if (On(e) === 0) break t;
            case "keydown":
            case "keyup":
              y = im;
              break;
            case "focusin":
              U = "focus", y = mf;
              break;
            case "focusout":
              U = "blur", y = mf;
              break;
            case "beforeblur":
            case "afterblur":
              y = mf;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              y = m0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = Fh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = rm;
              break;
            case B0:
            case w0:
            case q0:
              y = $h;
              break;
            case L0:
              y = hm;
              break;
            case "scroll":
            case "scrollend":
              y = Kh;
              break;
            case "wheel":
              y = gm;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = Ph;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = v0;
              break;
            case "submit":
              y = om;
              break;
            case "toggle":
            case "beforetoggle":
              y = ym;
          }
          var w = (l & 4) !== 0, W = !w && (t === "scroll" || t === "scrollend"), h = w ? d !== null ? d + "Capture" : null : d;
          w = [];
          for (var s = m, g; s !== null; ) {
            var T = s;
            if (g = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || g === null || h === null || (T = pu(s, h), T != null && w.push(
              tn(s, T, g)
            )), W) break;
            s = s.return;
          }
          0 < w.length && (d = new y(
            d,
            U,
            null,
            e,
            S
          ), p.push({ event: d, listeners: w }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (y = t === "mouseover" || t === "pointerover", d = t === "mouseout" || t === "pointerout", y && e !== ff && (U = e.relatedTarget || e.fromElement) && (ea(U) || U[Oa]))
            break t;
          (d || y) && (U = S.window === S ? S : (y = S.ownerDocument) ? y.defaultView || y.parentWindow : window, d ? (y = e.relatedTarget || e.toElement, d = m, y = y ? ea(y) : null, y !== null && (W = H(y), w = y.tag, y !== W || w !== 5 && w !== 27 && w !== 6) && (y = null)) : (d = null, y = m), d !== y && (w = m0, T = "onMouseLeave", h = "onMouseEnter", s = "mouse", (t === "pointerout" || t === "pointerover") && (w = v0, T = "onPointerLeave", h = "onPointerEnter", s = "pointer"), W = d == null ? U : Tu(d), g = y == null ? U : Tu(y), U = new w(
            T,
            s + "leave",
            d,
            e,
            S
          ), U.target = W, U.relatedTarget = g, T = null, ea(S) === m && (w = new w(
            h,
            s + "enter",
            y,
            e,
            S
          ), w.target = g, w.relatedTarget = W, T = w), W = T, w = d && y ? M(
            d,
            y,
            z1
          ) : null, d !== null && dd(
            p,
            U,
            d,
            w,
            !1
          ), y !== null && W !== null && dd(
            p,
            W,
            y,
            w,
            !0
          )));
        }
        t: {
          if (d = m ? Tu(m) : window, y = d.nodeName && d.nodeName.toLowerCase(), y === "select" || y === "input" && d.type === "file")
            var C = _0;
          else if (E0(d))
            if (A0)
              C = xm;
            else {
              C = Am;
              var ot = _m;
            }
          else
            y = d.nodeName, !y || y.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? m && nf(m.elementType) && (C = _0) : C = Om;
          if (C && (C = C(t, m))) {
            z0(
              p,
              C,
              e,
              S
            );
            break t;
          }
          ot && ot(t, d, m);
        }
        switch (ot = m ? Tu(m) : window, t) {
          case "focusin":
            (E0(ot) || ot.contentEditable === "true") && (Ba = ot, pf = m, Du = null);
            break;
          case "focusout":
            Du = pf = Ba = null;
            break;
          case "mousedown":
            Ef = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ef = !1, C0(p, e, S);
            break;
          case "selectionchange":
            if (Dm) break;
          case "keydown":
          case "keyup":
            C0(p, e, S);
        }
        var X;
        if (vf)
          t: {
            switch (t) {
              case "compositionstart":
                var j = "onCompositionStart";
                break t;
              case "compositionend":
                j = "onCompositionEnd";
                break t;
              case "compositionupdate":
                j = "onCompositionUpdate";
                break t;
            }
            j = void 0;
          }
        else
          Ha ? T0(t, e) && (j = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (j = "onCompositionStart");
        j && (y0 && e.locale !== "ko" && (Ha || j !== "onCompositionStart" ? j === "onCompositionEnd" && Ha && (X = d0()) : (Ne = S, rf = "value" in Ne ? Ne.value : Ne.textContent, Ha = !0)), ot = Ri(m, j), 0 < ot.length && (j = new g0(
          j,
          t,
          null,
          e,
          S
        ), p.push({ event: j, listeners: ot }), X ? j.data = X : (X = p0(e), X !== null && (j.data = X)))), (X = bm ? Tm(t, e) : pm(t, e)) && (j = Ri(m, "onBeforeInput"), 0 < j.length && (ot = new g0(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          S
        ), p.push({
          event: ot,
          listeners: j
        }), ot.data = X)), b1(
          p,
          t,
          m,
          e,
          S
        );
      }
      sd(p, l);
    });
  }
  function tn(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function Ri(t, l) {
    for (var e = l + "Capture", a = []; t !== null; ) {
      var u = t, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = pu(t, e), u != null && a.unshift(
        tn(t, u, n)
      ), u = pu(t, l), u != null && a.push(
        tn(t, u, n)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function z1(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function dd(t, l, e, a, u) {
    for (var n = l._reactName, i = []; e !== null && e !== a; ) {
      var f = e, o = f.alternate, m = f.stateNode;
      if (f = f.tag, o !== null && o === a) break;
      f !== 5 && f !== 26 && f !== 27 || m === null || (o = m, u ? (m = pu(e, n), m != null && i.unshift(
        tn(e, m, o)
      )) : u || (m = pu(e, n), m != null && i.push(
        tn(e, m, o)
      ))), e = e.return;
    }
    i.length !== 0 && t.push({ event: l, listeners: i });
  }
  var _1 = /\r\n?/g, A1 = /\u0000|\uFFFD/g;
  function hd(t) {
    return (typeof t == "string" ? t : "" + t).replace(_1, `
`).replace(A1, "");
  }
  function md(t, l) {
    return l = hd(l), hd(t) === l;
  }
  function zt(t, l, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          l === "body" || l === "textarea" && a === "" || Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          l !== "body" && Ua(t, "" + a);
        else return;
        break;
      case "className":
        zn(t, "class", a);
        break;
      case "tabIndex":
        zn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        zn(t, e, a);
        break;
      case "style":
        o0(t, a, n);
        return;
      case "data":
        if (l !== "object") {
          zn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = _n(a), t.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (l !== "input" && zt(t, l, "name", u.name, u, null), zt(
            t,
            l,
            "formEncType",
            u.formEncType,
            u,
            null
          ), zt(
            t,
            l,
            "formMethod",
            u.formMethod,
            u,
            null
          ), zt(
            t,
            l,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (zt(t, l, "encType", u.encType, u, null), zt(t, l, "method", u.method, u, null), zt(t, l, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = _n(a), t.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (t.onclick = Il);
        return;
      case "onScroll":
        a != null && it("scroll", t);
        return;
      case "onScrollEnd":
        a != null && it("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(c(60));
            n?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        e = _n(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(e) : t.setAttribute(e, a);
        break;
      case "popover":
        it("beforetoggle", t), it("toggle", t), En(t, "popover", a);
        break;
      case "xlinkActuate":
        se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        se(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        se(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        se(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        se(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        En(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Zh.get(e) || e, En(t, e, a);
        else return;
    }
    vt = !0;
  }
  function uo(t, l, e, a, u, n) {
    switch (e) {
      case "style":
        o0(t, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(c(60));
            n?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ua(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && it("scroll", t);
        return;
      case "onScrollEnd":
        a != null && it("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Il);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Po.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), l = t[vl] || null, l = l != null ? l[e] : null, typeof l == "function" && t.removeEventListener(n, l, u), typeof a == "function")) {
              typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(n, a, u);
              break t;
            }
            vt = !0, e in t ? t[e] = a : a === !0 ? t.setAttribute(e, "") : En(t, e, a);
          }
        return;
    }
    vt = !0;
  }
  function il(t, l, e) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        it("error", t), it("load", t);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, l));
                default:
                  zt(t, l, n, i, e, null);
              }
          }
        u && zt(t, l, "srcSet", e.srcSet, e, null), a && zt(t, l, "src", e.src, e, null);
        return;
      case "input":
        it("invalid", t);
        var f = n = i = u = null, o = null, m = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var S = e[a];
            if (S != null)
              switch (a) {
                case "name":
                  u = S;
                  break;
                case "type":
                  i = S;
                  break;
                case "checked":
                  o = S;
                  break;
                case "defaultChecked":
                  m = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  f = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(c(137, l));
                  break;
                default:
                  zt(t, l, a, S, e, null);
              }
          }
        n0(
          t,
          n,
          f,
          o,
          m,
          i,
          u,
          !1
        );
        return;
      case "select":
        it("invalid", t), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (f = e[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                zt(t, l, u, f, e, null);
            }
        l = n, e = i, t.multiple = !!a, l != null ? Ra(t, !!a, l, !1) : e != null && Ra(t, !!a, e, !0);
        return;
      case "textarea":
        it("invalid", t), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (f = e[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(c(91));
                break;
              default:
                zt(t, l, i, f, e, null);
            }
        f0(t, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : zt(t, l, o, a, e, null));
        return;
      case "dialog":
        it("beforetoggle", t), it("toggle", t), it("cancel", t), it("close", t);
        break;
      case "iframe":
      case "object":
        it("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Pu.length; a++)
          it(Pu[a], t);
        break;
      case "image":
        it("error", t), it("load", t);
        break;
      case "details":
        it("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        it("error", t), it("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (m in e)
          if (e.hasOwnProperty(m) && (a = e[m], a != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, l));
              default:
                zt(t, l, m, a, e, null);
            }
        return;
      default:
        if (nf(l)) {
          for (S in e)
            e.hasOwnProperty(S) && (a = e[S], a !== void 0 && uo(
              t,
              l,
              S,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && zt(t, l, f, a, e, null));
  }
  var O1 = {};
  function x1(t, l, e, a) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, i = null, f = null, o = null, m = null, S = null;
        for (y in e) {
          var p = e[y];
          if (e.hasOwnProperty(y) && p != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = p;
              default:
                a.hasOwnProperty(y) || zt(t, l, y, null, a, p);
            }
        }
        for (var d in a) {
          var y = a[d];
          if (p = e[d], a.hasOwnProperty(d) && (y != null || p != null))
            switch (d) {
              case "type":
                y !== p && (vt = !0), n = y;
                break;
              case "name":
                y !== p && (vt = !0), u = y;
                break;
              case "checked":
                y !== p && (vt = !0), m = y;
                break;
              case "defaultChecked":
                y !== p && (vt = !0), S = y;
                break;
              case "value":
                y !== p && (vt = !0), i = y;
                break;
              case "defaultValue":
                y !== p && (vt = !0), f = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(c(137, l));
                break;
              default:
                y !== p && zt(
                  t,
                  l,
                  d,
                  y,
                  a,
                  p
                );
            }
        }
        af(
          t,
          i,
          f,
          o,
          m,
          S,
          n,
          u
        );
        return;
      case "select":
        y = i = f = d = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                y = o;
              default:
                a.hasOwnProperty(n) || zt(
                  t,
                  l,
                  n,
                  null,
                  a,
                  o
                );
            }
        for (u in a)
          if (n = a[u], o = e[u], a.hasOwnProperty(u) && (n != null || o != null))
            switch (u) {
              case "value":
                n !== o && (vt = !0), d = n;
                break;
              case "defaultValue":
                n !== o && (vt = !0), f = n;
                break;
              case "multiple":
                n !== o && (vt = !0), i = n;
              default:
                n !== o && zt(
                  t,
                  l,
                  u,
                  n,
                  a,
                  o
                );
            }
        l = f, e = i, a = y, d != null ? Ra(t, !!e, d, !1) : !!a != !!e && (l != null ? Ra(t, !!e, l, !0) : Ra(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        y = d = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                zt(t, l, f, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (vt = !0), d = u;
                break;
              case "defaultValue":
                u !== n && (vt = !0), y = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(c(91));
                break;
              default:
                u !== n && zt(t, l, i, u, a, n);
            }
        i0(t, d, y);
        return;
      case "option":
        for (var U in e)
          d = e[U], e.hasOwnProperty(U) && d != null && !a.hasOwnProperty(U) && (U === "selected" ? t.selected = !1 : zt(
            t,
            l,
            U,
            null,
            a,
            d
          ));
        for (o in a)
          d = a[o], y = e[o], a.hasOwnProperty(o) && d !== y && (d != null || y != null) && (o === "selected" ? (d !== y && (vt = !0), t.selected = d && typeof d != "function" && typeof d != "symbol") : zt(
            t,
            l,
            o,
            d,
            a,
            y
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var w in e)
          d = e[w], e.hasOwnProperty(w) && d != null && !a.hasOwnProperty(w) && zt(t, l, w, null, a, d);
        for (m in a)
          if (d = a[m], y = e[m], a.hasOwnProperty(m) && d !== y && (d != null || y != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(c(137, l));
                break;
              default:
                zt(
                  t,
                  l,
                  m,
                  d,
                  a,
                  y
                );
            }
        return;
      default:
        if (nf(l)) {
          for (var W in e)
            d = e[W], e.hasOwnProperty(W) && d !== void 0 && !a.hasOwnProperty(W) && uo(
              t,
              l,
              W,
              void 0,
              a,
              d
            );
          for (S in a)
            d = a[S], y = e[S], !a.hasOwnProperty(S) || d === y || d === void 0 && y === void 0 || uo(
              t,
              l,
              S,
              d,
              a,
              y
            );
          return;
        }
    }
    for (var h in e)
      d = e[h], e.hasOwnProperty(h) && d != null && !a.hasOwnProperty(h) && zt(t, l, h, null, a, d);
    for (p in a)
      d = a[p], y = e[p], !a.hasOwnProperty(p) || d === y || d == null && y == null || zt(t, l, p, d, a, y);
  }
  function gd(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function N1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, f = u.duration;
        if (n && f && gd(i)) {
          for (i = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], m = o.startTime;
            if (m > f) break;
            var S = o.transferSize, p = o.initiatorType;
            S && gd(p) && (o = o.responseEnd, i += S * (o < f ? 1 : (f - m) / (o - m)));
          }
          if (--a, l += 8 * (n + i) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var no = null, io = null;
  function ln(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function vd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function yd(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function Sd(t, l, e, a) {
    return e = ln(
      e
    ).createElement(t), e[ll] = a, e[vl] = l, il(e, t, l), Wt(e), e;
  }
  function fo(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var co = null;
  function D1() {
    var t = window.event;
    return t && t.type === "popstate" ? t === co ? !1 : (co = t, !0) : (co = null, !1);
  }
  var oo = typeof setTimeout == "function" ? setTimeout : void 0, R1 = typeof clearTimeout == "function" ? clearTimeout : void 0, bd = typeof Promise == "function" ? Promise : void 0, Td = typeof requestAnimationFrame == "function" ? requestAnimationFrame : oo, U1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof bd < "u" ? function(t) {
    return bd.resolve(null).then(t).catch(M1);
  } : oo;
  function M1(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Fe(t) {
    return t === "head";
  }
  function pd(t, l) {
    var e = l, a = 0;
    do {
      var u = e.nextSibling;
      if (t.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            t.removeChild(u), mu(l);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          So(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, So(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[bu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && So(t.ownerDocument.body);
      e = u;
    } while (e);
    mu(l);
  }
  function Ed(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = a;
    } while (e);
  }
  function zd(t, l, e) {
    if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l, t.style.viewTransitionName = l, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (l = t.getClientRects(), l.length === 1) var a = 1;
      else
        for (var u = a = 0; u < l.length; u++) {
          var n = l[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (t = t.style, t.display = l.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function _d(t, l) {
    t = t.style, l = l.style;
    var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = l.margin, e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"], t.marginBottom = l == null || typeof l == "boolean" ? "" : l)));
  }
  function C1(t, l, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: l.position === "absolute" || l.position === "fixed",
      clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function so(t) {
    var l = t.getBoundingClientRect(), e = getComputedStyle(t);
    return C1(l, e, t);
  }
  function H1(t) {
    return t.documentElement.clientHeight;
  }
  function B1(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function w1(t, l, e, a, u, n, i, f, o) {
    var m = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var S = m.startViewTransition({
        update: function() {
          var d = m.defaultView, y = d.navigation && d.navigation.transition, U = m.fonts.status;
          a();
          var w = [];
          if (U === "loaded" && (H1(m), m.fonts.status === "loading" && w.push(m.fonts.ready)), U = w.length, t !== null)
            for (var W = t.suspenseyImages, h = 0, s = 0; s < W.length; s++) {
              var g = W[s];
              if (!g.complete) {
                var T = g.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < d.innerHeight && T.left < d.innerWidth) {
                  if (h += Vd(g), h > Ci) {
                    w.length = U;
                    break;
                  }
                  g = new Promise(
                    B1.bind(g)
                  ), w.push(g);
                }
              }
            }
          if (0 < w.length)
            return d = Promise.race([
              Promise.all(w),
              new Promise(function(C) {
                return setTimeout(C, 500);
              })
            ]).then(u, u), (y ? Promise.allSettled([y.finished, d]) : d).then(n, n);
          if (u(), y)
            return y.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      m.__reactViewTransition = S;
      var p = [];
      return S.ready.then(
        function() {
          for (var d = m.documentElement.getAnimations({
            subtree: !0
          }), y = 0; y < d.length; y++) {
            var U = d[y], w = U.effect, W = w.pseudoElement;
            if (W != null && W.startsWith("::view-transition")) {
              p.push(U), U = w.getKeyframes();
              for (var h = W = void 0, s = !0, g = 0; g < U.length; g++) {
                var T = U[g], C = T.width;
                if (W === void 0) W = C;
                else if (W !== C) {
                  s = !1;
                  break;
                }
                if (C = T.height, h === void 0) h = C;
                else if (h !== C) {
                  s = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              s && W !== void 0 && h !== void 0 && (w.setKeyframes(U), s = getComputedStyle(
                w.target,
                w.pseudoElement
              ), s.width !== W || s.height !== h) && (s = U[0], s.width = W, s.height = h, s = U[U.length - 1], s.width = W, s.height = h, w.setKeyframes(U));
            }
          }
          i();
        },
        function(d) {
          m.__reactViewTransition === S && (m.__reactViewTransition = null);
          try {
            typeof d == "object" && d !== null && d.name === "InvalidStateError" && (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null), d !== null && o(d);
          } finally {
            a(), u(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var d = 0; d < p.length; d++)
          p[d].cancel();
        m.__reactViewTransition === S && (m.__reactViewTransition = null), f();
      }), S;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function za(t, l) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + l + ")";
  }
  za.prototype.animate = function(t, l) {
    return l = typeof l == "number" ? { duration: l } : K({}, l), l.pseudoElement = this._selector, this._scope.animate(t, l);
  }, za.prototype.getAnimations = function() {
    for (var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === t && n.pseudoElement === l && a.push(e[u]);
    }
    return a;
  }, za.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ad(t) {
    return {
      name: t,
      group: new za("group", t),
      imagePair: new za("image-pair", t),
      old: new za("old", t),
      new: new za("new", t)
    };
  }
  function Cl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Cl.prototype.addEventListener = function(t, l, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (xd(n, t, l, e) === -1) {
        var i = this, f = l;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(o) {
          i.removeEventListener(
            t,
            l,
            e
          ), typeof l == "function" ? l.call(this, o) : l.handleEvent(o);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          t,
          l,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = cu(e), n.push({
          type: t,
          listener: l,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), b(
          this._fragmentFiber.child,
          !1,
          q1,
          t,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function q1(t, l, e, a) {
    return F(t).addEventListener(
      l,
      e,
      a
    ), !1;
  }
  Cl.prototype.removeEventListener = function(t, l, e) {
    var a = this._eventListeners;
    if (a !== null && (l = xd(
      a,
      t,
      l,
      e
    ), l !== -1)) {
      var u = a[l];
      e = u.attachedListener;
      var n = u.cleanup;
      u = cu(u.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        L1,
        t,
        e,
        u
      ), a.splice(l, 1), n !== null && n();
    }
  };
  function L1(t, l, e, a) {
    return F(t).removeEventListener(
      l,
      e,
      a
    ), !1;
  }
  function cu(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Od(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function xd(t, l, e, a) {
    if (t.length === 0) return -1;
    a = Od(a);
    for (var u = 0; u < t.length; u++) {
      var n = t[u];
      if (n.type === l && n.listener === e && Od(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Cl.prototype.dispatchEvent = function(t) {
    var l = D(
      this._fragmentFiber
    );
    if (l === null) return !0;
    l = F(l);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var a = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            cu(n.optionsOrUseCapture)
          );
        }
      if (l.appendChild(a), t = a.dispatchEvent(t), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            cu(n.optionsOrUseCapture)
          );
      return l.removeChild(a), t;
    }
    return l.dispatchEvent(t);
  }, Cl.prototype.focus = function(t) {
    b(
      this._fragmentFiber.child,
      !0,
      Nd,
      t,
      void 0,
      void 0
    );
  };
  function Nd(t, l) {
    return t.tag === 6 ? !1 : (t = F(t), W1(t, l));
  }
  Cl.prototype.focusLast = function(t) {
    var l = [];
    b(
      this._fragmentFiber.child,
      !0,
      ro,
      l,
      void 0,
      void 0
    );
    for (var e = l.length - 1; 0 <= e && !Nd(l[e], t); e--) ;
  };
  function ro(t, l) {
    return l.push(t), !1;
  }
  Cl.prototype.blur = function() {
    var t = D(
      this._fragmentFiber
    );
    t !== null && (t = F(t), t = ln(t).activeElement, t !== null && b(
      this._fragmentFiber.child,
      !1,
      Y1,
      t,
      void 0,
      void 0
    ));
  };
  function Y1(t, l) {
    return t.tag === 6 ? !1 : (t = F(t), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  Cl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), b(
      this._fragmentFiber.child,
      !1,
      G1,
      t,
      void 0,
      void 0
    );
  };
  function G1(t, l) {
    return t.tag === 6 || (t = F(t), l.observe(t)), !1;
  }
  Cl.prototype.unobserveUsing = function(t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      l.delete(t), b(
        this._fragmentFiber.child,
        !1,
        X1,
        t,
        void 0,
        void 0
      );
      for (var e = l = 0; e < Wl.length; e++) {
        var a = Wl[e];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Wl[l++] = a;
      }
      Wl.length = l;
    }
  };
  function X1(t, l) {
    return t.tag === 6 || (t = F(t), l.unobserve(t)), !1;
  }
  var Wl = [], ho = !1;
  function j1(t, l, e) {
    Wl.push({
      fragmentInstance: t,
      observer: l,
      instance: e
    }), ho || (ho = !0, $1(function() {
      ho = !1;
      var a = Wl;
      Wl = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Cl.prototype.getClientRects = function() {
    var t = [];
    return b(
      this._fragmentFiber.child,
      !1,
      Q1,
      t,
      void 0,
      void 0
    ), t;
  };
  function Q1(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), l.push.apply(l, e.getClientRects());
    } else
      t = F(t), l.push.apply(l, t.getClientRects());
    return !1;
  }
  Cl.prototype.getRootNode = function(t) {
    var l = D(
      this._fragmentFiber
    );
    return l === null ? this : F(l).getRootNode(t);
  }, Cl.prototype.compareDocumentPosition = function(t) {
    var l = D(
      this._fragmentFiber
    );
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      ro,
      e,
      void 0,
      void 0
    );
    var a = F(l);
    if (e.length === 0) {
      if (e = a, gt(this._fragmentFiber)) {
        t: {
          for (l = this._fragmentFiber.return; l !== null; ) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27)
              break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(t);
      return e === t ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = _t(l)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = F(e).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    l = F(e[0]), u = F(e[e.length - 1]);
    var n = gt(this._fragmentFiber) ? l.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = l.compareDocumentPosition(t), f = u.compareDocumentPosition(t), o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, l = a && l === t || n && u === t || o || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && l === t || !n && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Z1(
      l,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Z1(t, l, e, a, u) {
    var n = ea(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        t: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === l || n.alternate === l)) {
              e = !0;
              break t;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      t: {
        for (n = l, l = D(l); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== l && n.alternate !== l)) {
            n = !0;
            break t;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!n) && !(l = n === e) && (l = M(
      e,
      n,
      Kt
    ), l === null ? l = !1 : (b(
      l,
      !0,
      cl,
      n,
      e
    ), n = lt, lt = null, l = n !== null)), l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!n) && !(l = n === a) && (l = M(
      a,
      n,
      Kt
    ), l === null ? l = !1 : (b(
      l,
      !0,
      Ft,
      n,
      a
    ), n = lt, et = lt = null, l = n !== null)), l) : !1;
  }
  function Dd(t, l) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Cl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(c(566));
    var l = [];
    b(
      this._fragmentFiber.child,
      !1,
      ro,
      l,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (l.length === 0) {
      var a = _t(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || D(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = F(a), Dd(t, e);
        return;
      }
      if (a = F(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length); ) {
      var u = l[a];
      u.tag === 6 ? (u = F(u), Dd(u, e)) : F(u).scrollIntoView(t), a += e ? -1 : 1;
    }
  };
  function V1(t, l) {
    return t = F(t), Rd(t, l), !1;
  }
  function Rd(t, l) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(l);
  }
  function Ud(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.addEventListener(
          u.type,
          u.attachedListener,
          cu(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, f = 0; f < Wl.length; f++) {
        var o = Wl[f];
        (o.fragmentInstance !== l || o.observer !== n || o.instance !== t) && (Wl[i++] = o);
      }
      Wl.length = i, n.observe(t);
    }), Rd(t, l));
  }
  function K1(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          cu(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? j1(
        l,
        n,
        t
      ) : n.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(l));
  }
  function mo(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          mo(e), pn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function J1(t, l, e, a) {
    for (; t.nodeType === 1; ) {
      var u = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[bu])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = jl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function F1(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = jl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Md(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = jl(t.nextSibling), t === null)) return null;
    return t;
  }
  function go(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function vo(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function k1(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var a = function() {
        l(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function jl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var yo = null;
  function Cd(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return jl(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Hd(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function W1(t, l) {
    function e() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, l);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function $1(t) {
    Td(function() {
      Td(function(l) {
        return t(l);
      });
    });
  }
  function Bd(t, l, e) {
    switch (l = ln(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(c(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(c(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(c(454));
        return t;
      default:
        throw Error(c(451));
    }
  }
  function wd(t, l, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && zt(t, l, a, null, O1, u);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Il && (t.onclick = null), pn(t);
  }
  function So(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    pn(t);
  }
  var Ql = /* @__PURE__ */ new Map(), qd = /* @__PURE__ */ new Set();
  function en(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var ze = x.d;
  x.d = {
    f: I1,
    r: P1,
    D: tg,
    C: lg,
    L: eg,
    m: ag,
    X: ng,
    S: ug,
    M: ig
  };
  function I1() {
    var t = ze.f(), l = _i();
    return t || l;
  }
  function P1(t) {
    var l = xa(t);
    l !== null && l.tag === 5 && l.type === "form" ? Ys(l) : ze.r(t);
  }
  var ou = typeof document > "u" ? null : document;
  function Ld(t, l, e) {
    var a = ou;
    if (a && typeof l == "string" && l) {
      var u = Bl(l);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), qd.has(u) || (qd.add(u), t = { rel: t, crossOrigin: e, href: l }, a.querySelector(u) === null && (l = a.createElement("link"), il(l, "link", t), Wt(l), a.head.appendChild(l)));
    }
  }
  function tg(t) {
    ze.D(t), Ld("dns-prefetch", t, null);
  }
  function lg(t, l) {
    ze.C(t, l), Ld("preconnect", t, l);
  }
  function eg(t, l, e) {
    ze.L(t, l, e);
    var a = ou;
    if (a && t && l) {
      var u = 'link[rel="preload"][as="' + Bl(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Bl(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Bl(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Bl(t) + '"]';
      var n = u;
      switch (l) {
        case "style":
          n = su(t);
          break;
        case "script":
          n = ru(t);
      }
      if (!(Ql.has(n) || (t = K(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), Ql.set(n, t), a.querySelector(u) !== null || l === "style" && a.querySelector(an(n)) || l === "script" && a.querySelector(un(n))))) {
        var i = a.createElement("link");
        il(i, "link", t), l === "style" && (i[Tn] = !0, i.onload = i.onerror = function() {
          $o(i);
        }), Wt(i), a.head.appendChild(i);
      }
    }
  }
  function ag(t, l) {
    ze.m(t, l);
    var e = ou;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script", u = 'link[rel="modulepreload"][as="' + Bl(a) + '"][href="' + Bl(t) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ru(t);
      }
      if (!Ql.has(n) && (t = K({ rel: "modulepreload", href: t }, l), Ql.set(n, t), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(un(n)))
              return;
        }
        a = e.createElement("link"), il(a, "link", t), Wt(a), e.head.appendChild(a);
      }
    }
  }
  function ug(t, l, e) {
    ze.S(t, l, e);
    var a = ou;
    if (a && t) {
      var u = Na(a).hoistableStyles, n = su(t);
      l = l || "default";
      var i = u.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          an(n)
        ))
          f.loading = 5;
        else {
          t = K(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = Ql.get(n)) && bo(t, e);
          var o = i = a.createElement("link");
          Wt(o), il(o, "link", t), o._p = new Promise(function(m, S) {
            o.onload = m, o.onerror = S;
          }), o.addEventListener("load", function() {
            f.loading |= 1;
          }), o.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Ui(i, l, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, u.set(n, i);
      }
    }
  }
  function ng(t, l) {
    ze.X(t, l);
    var e = ou;
    if (e && t) {
      var a = Na(e).hoistableScripts, u = ru(t), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (t = K({ src: t, async: !0 }, l), (l = Ql.get(u)) && To(t, l), n = e.createElement("script"), Wt(n), il(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function ig(t, l) {
    ze.M(t, l);
    var e = ou;
    if (e && t) {
      var a = Na(e).hoistableScripts, u = ru(t), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (t = K({ src: t, async: !0, type: "module" }, l), (l = Ql.get(u)) && To(t, l), n = e.createElement("script"), Wt(n), il(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Yd(t, l, e, a) {
    var u = (u = sl.current) ? en(u) : null;
    if (!u) throw Error(c(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = su(e.href), l = Na(
          u
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = su(e.href);
          var n = Na(
            u
          ).hoistableStyles, i = n.get(t);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, i), (n = u.querySelector(
            an(t)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Ql.get(t), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ql.set(t, n)), fg(
            u,
            t,
            n,
            i.state
          ))), l && a === null)
            throw Error(c(528, ""));
          return i;
        }
        if (l && a !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = ru(e), l = Na(
          u
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, t));
    }
  }
  function su(t) {
    return 'href="' + Bl(t) + '"';
  }
  function an(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Gd(t) {
    return K({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function fg(t, l, e, a) {
    if (l = t.querySelector(
      'link[rel="preload"][as="style"][' + l + "]"
    )) {
      if (l[Tn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      l = t.createElement("link"), l[Tn] = !0, l.onload = l.onerror = $o.bind(null, l), il(l, "link", e), Wt(l), t.head.appendChild(l);
    a.preload = l, l.addEventListener("load", function() {
      return a.loading |= 1;
    }), l.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ru(t) {
    return '[src="' + Bl(t) + '"]';
  }
  function un(t) {
    return "script[async]" + t;
  }
  function Xd(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Bl(e.href) + '"]'
          );
          if (a)
            return l.instance = a, Wt(a), a;
          var u = K({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Wt(a), il(a, "style", u), Ui(a, e.precedence, t), l.instance = a;
        case "stylesheet":
          u = su(e.href);
          var n = t.querySelector(
            an(u)
          );
          if (n)
            return l.state.loading |= 4, l.instance = n, Wt(n), n;
          a = Gd(e), (u = Ql.get(u)) && bo(a, u), n = (t.ownerDocument || t).createElement("link"), Wt(n);
          var i = n;
          return i._p = new Promise(function(f, o) {
            i.onload = f, i.onerror = o;
          }), il(n, "link", a), l.state.loading |= 4, Ui(n, e.precedence, t), l.instance = n;
        case "script":
          return n = ru(e.src), (u = t.querySelector(
            un(n)
          )) ? (l.instance = u, Wt(u), u) : (a = e, (u = Ql.get(n)) && (a = K({}, e), To(a, u)), t = t.ownerDocument || t, u = t.createElement("script"), Wt(u), il(u, "link", a), t.head.appendChild(u), l.instance = u);
        case "void":
          return null;
        default:
          throw Error(c(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (a = l.instance, l.state.loading |= 4, Ui(a, e.precedence, t));
    return l.instance;
  }
  function Ui(t, l, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === l) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function bo(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function To(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var Mi = null;
  function jd(t, l, e) {
    if (Mi === null) {
      var a = /* @__PURE__ */ new Map(), u = Mi = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Mi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(t)) return a;
    for (a.set(t, null), e = e.getElementsByTagName(t), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[bu] || n[ll] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(l) || "";
        i = t + i;
        var f = a.get(i);
        f ? f.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function po(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function cg(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        return l.rel === "stylesheet" ? (t = l.disabled, typeof l.precedence == "string" && t == null) : !0;
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function Qd(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function Zd(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Vd(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Kd(t, l) {
    typeof l.decode == "function" && (t.imgCount++, l.complete || (t.imgBytes += Vd(l), t.suspenseyImages.push(l)), t = rg.bind(t), l.decode().then(t, t));
  }
  function og(t, l, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = su(a.href), n = l.querySelector(
          an(u)
        );
        if (n) {
          l = n._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = nn.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = n, Wt(n);
          return;
        }
        n = l.ownerDocument || l, a = Gd(a), (u = Ql.get(u)) && bo(a, u), n = n.createElement("link"), Wt(n);
        var i = n;
        i._p = new Promise(function(f, o) {
          i.onload = f, i.onerror = o;
        }), il(n, "link", a), e.instance = n;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = nn.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var Ci = 0;
  function sg(t, l) {
    return t.stylesheets && t.count === 0 && Bi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (t.stylesheets && Bi(t, t.stylesheets), t.unsuspend) {
          var n = t.unsuspend;
          t.unsuspend = null, n();
        }
      }, 6e4 + l);
      0 < t.imgBytes && Ci === 0 && (Ci = 62500 * N1());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Bi(t, t.stylesheets), t.unsuspend)) {
            var n = t.unsuspend;
            t.unsuspend = null, n();
          }
        },
        (t.imgBytes > Ci ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Jd(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Bi(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }
  }
  function nn() {
    this.count--, Jd(this);
  }
  function rg() {
    this.imgCount--, Jd(this);
  }
  var Hi = null;
  function Bi(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Hi = /* @__PURE__ */ new Map(), l.forEach(dg, t), Hi = null, nn.call(t));
  }
  function dg(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Hi.get(t);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Hi.set(t, e);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = l.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = nn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), l.state.loading |= 4;
    }
  }
  var du = {
    $$typeof: Dt,
    Provider: null,
    Consumer: null,
    _currentValue: dt,
    _currentValue2: dt,
    _threadCount: 0
  };
  function hg(t, l, e, a, u, n, i, f, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Pi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Pi(0), this.hiddenUpdates = Pi(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Fd(t, l, e, a, u, n, i, f, o, m, S, p) {
    return t = new hg(
      t,
      l,
      e,
      i,
      o,
      m,
      S,
      p,
      f
    ), l = 1, n === !0 && (l |= 24), n = yl(3, null, null, l), t.current = n, n.stateNode = t, l = Bf(), l.refCount++, t.pooledCache = l, l.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: l
    }, Yf(n), t;
  }
  function kd(t) {
    return t ? (t = La, t) : La;
  }
  function Wd(t, l, e, a, u, n) {
    u = kd(u), a.context === null ? a.context = u : a.pendingContext = u, a = we(l), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = qe(t, a, l), e !== null && (pl(e, t, l), wu(e, t, l));
  }
  function $d(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function Eo(t, l) {
    $d(t, l), (t = t.alternate) && $d(t, l);
  }
  function Id(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = ia(t, 67108864);
      l !== null && pl(l, t, 67108864), Eo(t, 67108864);
    }
  }
  function Pd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = Ml();
      l = tf(l);
      var e = ia(t, l);
      e !== null && pl(e, t, l), Eo(t, l);
    }
  }
  var hu = !0;
  function mg(t, l, e, a) {
    var u = L.T;
    L.T = null;
    var n = x.p;
    try {
      x.p = 2, zo(t, l, e, a);
    } finally {
      x.p = n, L.T = u;
    }
  }
  function gg(t, l, e, a) {
    var u = L.T;
    L.T = null;
    var n = x.p;
    try {
      x.p = 8, zo(t, l, e, a);
    } finally {
      x.p = n, L.T = u;
    }
  }
  function zo(t, l, e, a) {
    if (hu) {
      var u = _o(a);
      if (u === null)
        ao(
          t,
          l,
          a,
          wi,
          e
        ), lh(t, a);
      else if (yg(
        u,
        t,
        l,
        e,
        a
      ))
        a.stopPropagation();
      else if (lh(t, a), l & 4 && -1 < vg.indexOf(t)) {
        for (; u !== null; ) {
          var n = xa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = la(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - Al(i);
                      f.entanglements[1] |= o, i &= ~o;
                    }
                    ce(n), (St & 6) === 0 && (pi = zl() + 500, Iu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = ia(n, 2), f !== null && pl(f, n, 2), _i(), Eo(n, 2);
            }
          if (n = _o(a), n === null && ao(
            t,
            l,
            a,
            wi,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        ao(
          t,
          l,
          a,
          null,
          e
        );
    }
  }
  function _o(t) {
    return t = cf(t), Ao(t);
  }
  var wi = null;
  function Ao(t) {
    if (wi = null, t = ea(t), t !== null) {
      var l = H(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = Z(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = $(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return wi = t, null;
  }
  function th(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Nh()) {
          case Yo:
            return 2;
          case Go:
            return 8;
          case gn:
          case Dh:
            return 32;
          case Xo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Oo = !1, ke = null, We = null, $e = null, fn = /* @__PURE__ */ new Map(), cn = /* @__PURE__ */ new Map(), Ie = [], vg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function lh(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        ke = null;
        break;
      case "dragenter":
      case "dragleave":
        We = null;
        break;
      case "mouseover":
      case "mouseout":
        $e = null;
        break;
      case "pointerover":
      case "pointerout":
        fn.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cn.delete(l.pointerId);
    }
  }
  function on(t, l, e, a, u, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, l !== null && (l = xa(l), l !== null && Id(l)), t) : (t.eventSystemFlags |= a, l = t.targetContainers, u !== null && l.indexOf(u) === -1 && l.push(u), t);
  }
  function yg(t, l, e, a, u) {
    switch (l) {
      case "focusin":
        return ke = on(
          ke,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return We = on(
          We,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return $e = on(
          $e,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return fn.set(
          n,
          on(
            fn.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, cn.set(
          n,
          on(
            cn.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function eh(t) {
    var l = ea(t.target);
    if (l !== null) {
      var e = H(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = Z(e), l !== null) {
            t.blockedOn = l, Fo(t.priority, function() {
              Pd(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = $(e), l !== null) {
            t.blockedOn = l, Fo(t.priority, function() {
              Pd(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function qi(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = _o(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ff = a, e.target.dispatchEvent(a), ff = null;
      } else
        return l = xa(e), l !== null && Id(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function ah(t, l, e) {
    qi(t) && e.delete(l);
  }
  function Sg() {
    Oo = !1, ke !== null && qi(ke) && (ke = null), We !== null && qi(We) && (We = null), $e !== null && qi($e) && ($e = null), fn.forEach(ah), cn.forEach(ah);
  }
  function Li(t, l) {
    t.blockedOn === l && (t.blockedOn = null, Oo || (Oo = !0, v.unstable_scheduleCallback(
      v.unstable_NormalPriority,
      Sg
    )));
  }
  var Yi = null;
  function uh(t) {
    Yi !== t && (Yi = t, v.unstable_scheduleCallback(
      v.unstable_NormalPriority,
      function() {
        Yi === t && (Yi = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], a = t[l + 1], u = t[l + 2];
          if (typeof a != "function") {
            if (Ao(a || e) === null)
              continue;
            break;
          }
          var n = xa(e);
          n !== null && (t.splice(l, 3), l -= 3, ic(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function mu(t) {
    function l(o) {
      return Li(o, t);
    }
    ke !== null && Li(ke, t), We !== null && Li(We, t), $e !== null && Li($e, t), fn.forEach(l), cn.forEach(l);
    for (var e = 0; e < Ie.length; e++) {
      var a = Ie[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Ie.length && (e = Ie[0], e.blockedOn === null); )
      eh(e), e.blockedOn === null && Ie.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[vl] || null;
        if (typeof n == "function")
          i || uh(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[vl] || null)
              f = i.formAction;
            else if (Ao(u) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), uh(e);
        }
      }
  }
  function nh() {
    function t(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function l() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), u !== null && (u(), u = null);
      };
    }
  }
  function xo(t) {
    this._internalRoot = t;
  }
  Gi.prototype.render = xo.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(c(409));
    var e = l.current, a = Ml();
    Wd(e, a, t, l, null, null);
  }, Gi.prototype.unmount = xo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      Wd(t.current, 2, null, t, null, null), _i(), l[Oa] = null;
    }
  };
  function Gi(t) {
    this._internalRoot = t;
  }
  Gi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = Jo();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < Ie.length && l !== 0 && l < Ie[e].priority; e++) ;
      Ie.splice(e, 0, t), e === 0 && eh(t);
    }
  };
  var ih = E.version;
  if (ih !== "19.3.1")
    throw Error(
      c(
        527,
        ih,
        "19.3.1"
      )
    );
  x.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(c(188)) : (t = Object.keys(t).join(","), Error(c(268, t)));
    return t = st(l), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var bg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xi.isDisabled && Xi.supportsFiber)
      try {
        vu = Xi.inject(
          bg
        ), _l = Xi;
      } catch {
      }
  }
  return rn.createRoot = function(t, l) {
    if (!N(t)) throw Error(c(299));
    var e = !1, a = "", u = ks, n = Ws, i = $s;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (n = l.onCaughtError), l.onRecoverableError !== void 0 && (i = l.onRecoverableError)), l = Fd(
      t,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      nh
    ), t[Oa] = l.current, eo(t), new xo(l);
  }, rn.hydrateRoot = function(t, l, e) {
    if (!N(t)) throw Error(c(299));
    var a = !1, u = "", n = ks, i = Ws, f = $s, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), l = Fd(
      t,
      1,
      !0,
      l,
      e ?? null,
      a,
      u,
      o,
      n,
      i,
      f,
      nh
    ), l.context = kd(null), e = l.current, a = Ml(), a = tf(a), u = we(a), u.callback = null, qe(e, u, a), e = a, l.current.lanes = e, Su(l, e), ce(l), t[Oa] = l.current, eo(t), new Gi(l);
  }, rn.version = "19.3.1", rn;
}
var vh;
function Dg() {
  if (vh) return Do.exports;
  vh = 1;
  function v() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v);
      } catch (E) {
        console.error(E);
      }
  }
  return v(), Do.exports = Ng(), Do.exports;
}
var Rg = Dg(), Hl = wo();
const Ug = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`, Mg = `#version 300 es
precision highp float;
uniform sampler2D uLogo;
uniform sampler2D uText;
uniform vec2 uResolution;
uniform float uDpr;
uniform float uUnit;
uniform vec2 uLogoBox;
uniform vec2 uTextBox;
uniform float uTextWidth;
uniform float uTime;
uniform float uSettle;
uniform float uArtScale;
uniform float uWordmarkEnabled;
uniform vec3 uTile;
uniform float uTileEnabled;
// 0 on a dark page, 1 on a pale one.
uniform float uPageLight;
uniform float uDepth;
uniform float uDispersion;
uniform float uRelief;
uniform float uCaustics;
uniform float uHighlights;
// How much the faint line outside the rim takes the plate color.
uniform float uEchoTint;
// 0 draws the full inner wall; 1 keeps it to the upper-left and lower-right arcs.
uniform float uInnerWallFocus;
uniform float uDropSize;
uniform float uDropStrength;
uniform float uDecay;
// Second drop: radius, core radius, rim stretch, center factor (negative inverts).
uniform vec4 uDrop;
// Second drop: core edge magnification, profile exponent, ripple amplitude, wavelength.
uniform vec4 uDropLens;
// Second drop: ripple phase, share of ripples inside the core, dispersion, unused.
uniform vec4 uDropWave;
out vec4 outColor;
const float PI = 3.14159265359;
const int BANDS = 32;

float sq(float x) { return x * x; }
float bell(float x, float width) { return exp(-sq(x / max(width, 0.001))); }
float ease(float a, float b, float x) { return smoothstep(a, b, x); }

// Smooth overlapping spectral sensitivities, normalized in the integration below.
vec3 spectrum(float s) {
  float wavelength = 400.0 + 300.0 * s;
  vec3 rgb = vec3(0.0);
  if (wavelength < 440.0) rgb = vec3((440.0 - wavelength) / 120.0, 0.0, 1.0);
  else if (wavelength < 490.0) rgb = vec3(0.0, (wavelength - 440.0) / 50.0, 1.0);
  else if (wavelength < 510.0) rgb = vec3(0.0, 1.0, (510.0 - wavelength) / 20.0);
  else if (wavelength < 580.0) rgb = vec3((wavelength - 510.0) / 70.0, 1.0, 0.0);
  else if (wavelength < 645.0) rgb = vec3(1.0, (645.0 - wavelength) / 65.0, 0.0);
  else rgb = vec3(1.0, 0.0, 0.0);
  return rgb * mix(0.2, 1.0, ease(400.0, 430.0, wavelength)) * mix(1.0, 0.65, ease(650.0, 700.0, wavelength));
}
float glassIor(float s, float spread) {
  float wavelength = 0.4 + 0.3 * s;
  return 1.38 + (0.04 / (wavelength * wavelength) - 0.12) * spread;
}

vec4 imageAt(sampler2D image, vec2 p, vec2 box) {
  vec2 uv = 0.5 + p / box;
  // Transparent outside the image, including images that touch their texture edges.
  // Explicit LOD is stable inside the back-face branch; implicit derivatives are
  // undefined there and can make the same sought frame change after another draw.
  vec2 footprint = vec2(textureSize(image, 0)) / max(box * uDpr, vec2(1.0));
  float lod = max(0.0, log2(max(footprint.x, footprint.y)));
  // The first sphere comes into focus as it flattens into a plate.
  lod += (1.0 - ease(0.20, 0.36, uTime)) * 2.2;
  vec4 ink = textureLod(image, uv, lod);
  return ink * step(0.0, uv.x) * step(0.0, uv.y) * step(uv.x, 1.0) * step(uv.y, 1.0);
}

float superRadius(vec2 p, float n) {
  vec2 a = max(abs(p), vec2(0.00001));
  return pow(pow(a.x, n) + pow(a.y, n), 1.0 / n);
}
vec2 superNormal(vec2 p, float n) {
  return normalize(sign(p) * pow(max(abs(p), vec2(0.00001)), vec2(n - 1.0)) + vec2(0.000001));
}

float hash1(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }

// Real glass is not a perfect stroke. Along an edge (u = arc length in pixels) its
// light varies slowly and breaks into short glints where the surface is uneven.
float contourNoise(float u) {
  float i = floor(u);
  float f = fract(u);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash1(i), hash1(i + 1.0), f);
}
float specks(float u, float d, float size, float seed) {
  float spacing = size * 22.0;
  float cell = floor(u / spacing);
  float on = step(0.7, hash1(cell + seed));
  float center = (cell + 0.2 + 0.6 * hash1(cell + seed + 17.0)) * spacing;
  float offset = (hash1(cell + seed + 31.0) - 0.5) * size * 0.6;
  // Glints are dashes along the edge, several times longer than they are wide.
  float dash = size * (2.5 + 4.0 * hash1(cell + seed + 53.0));
  return on * bell(u - center, dash) * bell(d - offset, size * 0.35);
}
// The same glints as particles held by the liquid: each one bobs across the edge
// on its own period and barely sways along it, so nothing slides sideways.
// Neighboring cells are included so a moving glint is not clipped at its cell.
float driftingSpecks(float u, float d, float size, float seed, float t) {
  float spacing = size * 22.0;
  float cell = floor(u / spacing);
  float glints = 0.0;
  for (int j = -1; j <= 1; j++) {
    float id = cell + float(j);
    float on = step(0.7, hash1(id + seed));
    float rate = 2.5 + 3.0 * hash1(id + seed + 71.0);
    float phase = 6.2832 * hash1(id + seed + 89.0);
    float center = (id + 0.2 + 0.6 * hash1(id + seed + 17.0)) * spacing + sin(t * rate * 0.5 + phase) * spacing * 0.05;
    float offset = (hash1(id + seed + 31.0) - 0.5) * size * 0.6 + sin(t * rate + phase) * size * 1.6;
    float dash = size * (2.5 + 4.0 * hash1(id + seed + 53.0));
    glints += on * bell(u - center, dash) * bell(d - offset, size * 0.35);
  }
  return min(glints, 1.0);
}

// Material-space relief: neighboring glass walls share the slow undulation but
// have different fine thickness variations. It stays attached as the lens grows.
float edgeWarp(float arc, float seed) {
  float broad = contourNoise(arc / (uUnit * 0.037) + seed) - 0.5;
  float fine = contourNoise(arc / (uUnit * 0.008) + seed + 29.0) - 0.5;
  return uUnit * (broad * 0.0017 + fine * 0.0008);
}

// Small flattened air pockets in the glass channel. x is the dark cavity;
// y is its light-catching lip. Three cells avoid popping at cell boundaries.
vec2 glassPores(float arc, float d, float seed) {
  if (abs(d) > uUnit * 0.011) return vec2(0.0);
  float pitch = uUnit * 0.022;
  float cell = floor(arc / pitch);
  vec2 pores = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    float id = cell + float(j) + seed;
    float visible = step(0.63, hash1(id));
    float center = (cell + float(j) + 0.15 + 0.7 * hash1(id + 17.0)) * pitch;
    float across = (hash1(id + 31.0) - 0.5) * uUnit * 0.009;
    float span = uUnit * (0.0022 + 0.0035 * hash1(id + 53.0));
    float height = max(0.35 / uDpr, uUnit * (0.0007 + 0.0012 * hash1(id + 71.0)));
    vec2 q = vec2((arc - center) / span, (d - across) / height);
    // A slight skew keeps the cavities from forming identical ellipses.
    q.x += q.y * (hash1(id + 89.0) - 0.5) * 0.55;
    float radius = length(q);
    float aa = max(0.18, 0.4 / (uDpr * height));
    float cavity = bell(radius, 0.65);
    float lip = bell(radius - 1.0, aa);
    float glint = 0.25 + 0.75 * max(dot(q / max(radius, 0.001), normalize(vec2(-0.4, 0.8))), 0.0);
    pores += vec2(cavity, lip * glint) * visible;
  }
  return min(pores, vec2(1.0));
}

// Light reflected off the ripples outside the glass is invisible on a pale page.
// There the same ripples bend the page away and read as cool shadows, as in the
// light reference. Coverage is unchanged, so a dark page renders as before.
vec3 exteriorColor(vec3 light, float coverage) {
  // The shadow leans toward the plate's own tone, a little deeper, so it belongs
  // to the glass instead of reading as a gray smudge on the page.
  vec3 shade = mix(vec3(0.40, 0.46, 0.56), uTile * 0.86, uEchoTint);
  return mix(light, shade * coverage, uPageLight);
}

// Per-channel coverage of the last refracted image. Each wavelength band lands
// on the artwork at its own offset, so a dark logo over a light plate blocks red,
// green and blue at slightly different places and its edges split into color.
vec3 refractedCoverage;

// A refracted image behind a glass lens, with a little light focused onto its ink.
vec4 refractedLogo(vec2 p, vec2 normalXY, float lensScale, float glass, float chromaticScale, float surfaceDistance) {
  vec3 normal = normalize(vec3(normalXY, 1.0));
  vec3 color = vec3(0.0);
  vec3 weights = vec3(0.0);
  float alpha = 0.0;
  float minCoverage = 1.0;
  float maxCoverage = 0.0;
  refractedCoverage = vec3(0.0);
  float spread = uDispersion * chromaticScale * mix(0.85, mix(2.2, 1.5, ease(0.28, 0.9, uTime)), ease(0.25, 0.33, uTime));
  vec3 neutralRay = refract(vec3(0.0, 0.0, -1.0), normal, 1.0 / glassIor(0.5, spread));
  vec2 neutralOffset = neutralRay.xy / max(-neutralRay.z, 0.25) * uUnit * uDepth * 0.80 * lensScale;
  for (int i = 0; i < BANDS; i++) {
    float s = float(i) / float(BANDS - 1);
    // Shorter wavelengths bend more. Dispersion is intentionally visible at the bevel.
    // The young sphere splits light only at its rim; the settled bevel splits it strongly.
    float ior = glassIor(s, spread);
    vec3 ray = refract(vec3(0.0, 0.0, -1.0), normal, 1.0 / ior);
    vec2 offset = ray.xy / max(-ray.z, 0.25) * uUnit * uDepth * 0.80 * lensScale;
    // Measured artwork scale over time; see artworkScale in the renderer.
    float artworkScale = uArtScale;
    float magnification = 1.0;
    // The opening focus folds the edge of the image into a partial crescent.
    // It opens into barrel distortion before the sphere flattens into the plate.
    float sphereRadius = uUnit * lensScale * 0.5;
    float sphereFocus = 1.0 - ease(0.225, 0.335, uTime);
    float bubbleQ = min(length(p) / max(sphereRadius, 1.0), 1.0);
    float openingFocus = 1.0 - ease(0.19, 0.265, uTime);
    float focusProfile = mix(0.7 + 0.6 * sq(bubbleQ), 1.0 - 0.9 * sq(bubbleQ), openingFocus);
    vec2 bubbleSample = p * focusProfile + offset * mix(0.35, 0.12, openingFocus);
    bubbleSample += vec2(0.025, 0.10) * uUnit * openingFocus;
    bubbleSample += (offset - neutralOffset) * openingFocus * 1.6;
    vec2 sourcePoint = mix(p + offset, bubbleSample, sphereFocus);
    vec4 ink = imageAt(uLogo, sourcePoint, uLogoBox * artworkScale * magnification);
    // Focus is inside the young dome, leaving clear glass between the enlarged
    // fragment and the rim. The aperture opens as the rest of the logo appears.
    ink *= mix(1.0, 1.0 - ease(0.72, 0.86, bubbleQ), openingFocus);
    // The rim is an optical aperture too. Giving each wavelength its own boundary
    // creates a red/yellow outer edge and cyan/blue inner edge without tinting the ink.
    float edgeShift = (s - 0.5) * uUnit * lensScale * 0.018 * uDispersion * chromaticScale;
    ink *= 1.0 - smoothstep(-0.8 / uDpr, 0.8 / uDpr, surfaceDistance - edgeShift);
    minCoverage = min(minCoverage, ink.a);
    maxCoverage = max(maxCoverage, ink.a);
    vec3 w = spectrum(s);
    color += ink.rgb * w;
    alpha += ink.a * (w.r + w.g + w.b);
    refractedCoverage += ink.a * w;
    weights += w;
  }
  color /= weights;
  refractedCoverage /= weights;
  // A coated glass shoulder has a cooler spectral response at a split image edge.
  // Coverage variance keeps solid areas and original-color artwork free of a tint.
  float coating = ease(-uUnit * lensScale * 0.022, 0.0, surfaceDistance);
  color.g *= 1.0 - 0.65 * coating * (maxCoverage - minCoverage);
  // The young curved face catches a violet interference fringe at internal ink
  // edges. Its outer lip stays cyan; opaque artwork keeps its original color.
  float youngFilm = (maxCoverage - minCoverage) * (1.0 - ease(0.19, 0.30, uTime));
  youngFilm *= 1.0 - ease(-uUnit * lensScale * 0.08, -uUnit * lensScale * 0.025, surfaceDistance);
  color.r += color.b * youngFilm * 0.80;
  color.b += color.r * youngFilm * 0.60;
  color.g *= 1.0 - youngFilm * 0.55;
  alpha /= weights.r + weights.g + weights.b;
  // This lift belongs to the image's edges, not a painted rainbow on the lens.
  float diffuse = max(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))), 0.0);
  vec3 earlyWhite = mix(vec3(0.90, 0.93, 0.95), vec3(0.84, 0.86, 0.89), ease(0.21, 0.40, uTime));
  vec3 whiteBalance = mix(earlyWhite, vec3(0.87, 0.88, 0.885), ease(0.75, 1.22, uTime));
  color *= whiteBalance * ((0.90 + 0.10 * diffuse + glass * uCaustics * 0.04) * ((0.975 + 0.025 * sin(p.y / uUnit * PI)) * (1.0 + 0.09 * ease(0.75, 1.22, uTime) + 0.03 * (1.0 - ease(0.2, 0.5, uTime)))));
  return vec4(color, alpha);
}

vec4 iconLens(vec2 p) {
  float t = uTime;
  float settle = ease(0.0, 1.0, uSettle);
  float enter = ease(0.025, 0.16, t);
  vec4 source = imageAt(uLogo, p, uLogoBox * uArtScale);
  if (t > 1.58) return source * settle;
  if (enter < 0.001) return vec4(0.0);
  float shape = 2.0 + 3.0 * ease(0.29, 0.36, t);
  // The sphere appears quickly, then the glass continues expanding after the
  // corners have squared off. Completing both motions at once feels abrupt.
  float expand = enter * (0.64 + 0.41 * (1.0 - exp(-max(t - 0.16, 0.0) * 5.8)));
  float collapse = 1.0 - ease(1.33, 1.52, t);
  float lensScale = max(0.001, mix(expand * mix(0.48, 1.0, collapse), 1.0, settle));
  float halfSize = uUnit * 0.5 * lensScale;
  float radius = superRadius(p / halfSize, shape);
  float sd = (radius - 1.0) * halfSize;
  float aa = max(fwidth(sd), 0.65);
  float mask = (1.0 - smoothstep(-aa, aa, sd));
  float glass = (1.0 - ease(1.05, 1.4, t)) * collapse * (1.0 - settle);
  float shown = ease(0.12, 0.165, t) * (1.0 - ease(1.39, 1.53, t));
  // Nothing is drawn beyond the thin echo just outside the rim.
  if (sd > uUnit * 0.10) return vec4(0.0);
  vec2 outward = superNormal(p / halfSize, shape);
  // A flat center rolls into a thick, curved shoulder. The normal continuously bends
  // source rays into the plate and folds them at its rim, whatever the source image.
  vec2 radial = normalize(p + vec2(0.001));
  float diagonal = max(0.0, 2.0 * radial.x * radial.y);
  float shoulderStart = 0.6 + 0.18 * ease(0.66, 1.15, t) * (1.0 - diagonal) + 0.16 * ease(1.0, 1.22, t) * diagonal;
  float shoulder = ease(shoulderStart, 1.0, radius);
  float slope = (0.04 * radius + (0.85 + 0.2 * (1.0 - ease(0.28, 0.75, t))) * shoulder * shoulder) * glass * uDropStrength;
  // The early sphere is rounder and more strongly magnifying than the settled tile.
  slope += (1.0 - ease(0.18, 0.42, t)) * radius * 0.32 * uDropStrength;
  vec2 opticalDirection = normalize(mix(outward, normalize(p + vec2(0.001)), 0.95));
  // A mild astigmatic shoulder carries the image into opposite corners.
  float astigmatism = 0.8 + 0.4 * radial.x * radial.y;
  vec2 n = opticalDirection * slope * astigmatism * (1.0 - settle);
  vec4 ink = refractedLogo(p, n, lensScale, glass, 1.0, sd);
  float illumination = 0.5 + 0.5 * dot(outward, normalize(vec2(-0.5, 0.9)));
  vec3 inkCoverage = refractedCoverage;
  // A dark plate deepens toward its rim; a pale frosted plate stays nearly even.
  float plateLight = ease(0.3, 0.8, dot(uTile, vec3(0.299, 0.587, 0.114)));
  vec3 body = uTile * (mix(0.55, 0.96, plateLight) + mix(0.45, 0.04, plateLight) * (1.0 - min(radius, 1.0)));
  body += vec3(0.004, 0.007, 0.01) * bell(radius - 0.75, 0.5);
  vec3 color = ink.rgb + body * (1.0 - inkCoverage) * glass * uTileEnabled;
  // On a pale page the plate's coverage follows the glass exactly, so its color
  // keeps the same hue while it melts into the page instead of dipping and
  // flaring. A dark page keeps its original fade.
  float plateFade = mix((1.0 - ease(1.08, 1.36, t)) * (1.0 - settle), glass, uPageLight);
  float alpha = max(ink.a, plateFade * uTileEnabled);
  // A broad studio light is reflected by the curved front face of the sphere.
  // It fades as the face flattens, revealing the dark glass beneath the artwork.
  vec2 spherePoint = p / halfSize;
  vec3 sphereNormal = normalize(vec3(spherePoint, sqrt(max(0.001, 1.0 - dot(spherePoint, spherePoint)))));
  vec3 sphereRay = reflect(vec3(0.0, 0.0, -1.0), sphereNormal);
  float lightTravel = mix(-0.12, 0.20, ease(0.13, 0.30, t));
  float softbox = bell(sphereRay.x - lightTravel, 1.05) * bell(sphereRay.y - 0.56, 0.52);
  float sphericalLight = softbox * (1.0 - ease(0.245, 0.36, t)) * glass * uHighlights * 0.70;
  color += vec3(0.50, 0.61, 0.72) * sphericalLight * (1.0 - ink.a * 0.85);
  alpha = max(alpha, sphericalLight);

  // Thin nested surface reflections, with asymmetric key light and a dim cool fill.
  // Material coordinates stay fixed during expansion and deterministic seeking.
  float arc = atan(p.y, p.x) * uUnit * 0.5;
  float grainScale = uUnit * 0.03;
  float developed = ease(0.23, 0.48, t);
  float cornerExposure = ease(0.12, 0.8, -2.0 * radial.x * radial.y);
  float reliefScale = lensScale * developed * (0.2 + 0.8 * cornerExposure);
  float sharedWarp = edgeWarp(arc, 0.0) * reliefScale;
  float rimSd = sd + sharedWarp;
  float innerSd = sd + sharedWarp * 0.7 + edgeWarp(arc, 41.0) * reliefScale * 0.4;
  float inner2Sd = sd + sharedWarp * 0.45 + edgeWarp(arc, 83.0) * reliefScale * 0.6;
  float thickness = 0.75 + 0.5 * contourNoise(arc / (uUnit * 0.013) + 13.0);
  // The bright rim line is a liquid edge, not an etched one. Its segments shimmer
  // in place and it bobs slightly across the edge as standing waves, so nothing
  // slides along it; its glints move as separate particles.
  float around = arc / (uUnit * 0.5);
  float rimBob = uUnit * 0.0025 * developed * (0.6 * sin(7.0 * around + 0.4) * sin(t * 6.3 + 1.0) + 0.4 * sin(3.0 * around + 2.0) * sin(t * 4.1));
  float rimLineSd = rimSd + rimBob;
  float shimmer = mix(contourNoise(arc / grainScale), contourNoise(arc / grainScale + 211.0), 0.5 + 0.5 * sin(t * 5.0 + 6.2832 * contourNoise(arc / (grainScale * 3.0) + 7.0)));
  float rim = bell(rimLineSd + uUnit * 0.002, uUnit * 0.0018 * thickness + aa * 0.3) * (0.6 + 0.8 * shimmer);
  // The nested lines nearer the center clear first; the outer rim lingers.
  float centerFade = 1.0 - ease(0.62, 0.92, t);
  float inner = centerFade * bell(innerSd + uUnit * 0.012, uUnit * 0.0025 / thickness + aa * 0.2) * (0.55 + 0.9 * contourNoise(arc / grainScale + 41.0));
  float inner2 = centerFade * bell(inner2Sd + uUnit * 0.022, uUnit * 0.0018 * thickness + aa * 0.1) * (0.5 + contourNoise(arc / grainScale + 83.0));
  float key = pow(illumination, 5.0);
  float rimVisibility = 1.0 - 0.55 * ease(0.75, 1.22, t);
  float lowerRight = pow(0.5 + 0.5 * dot(outward, normalize(vec2(0.8, -0.6))), 5.0);
  lowerRight *= ease(-0.25, -0.05, p.x / uUnit) * (1.0 - ease(-0.22, -0.02, p.y / uUnit));
  // Two separated walls, not two strokes at the same edge. The back wall is
  // inset by 7% of a tile edge, leaving a curved transmission channel between them.
  vec2 insetPoint = p - vec2(0.002, -0.002) * uUnit * lensScale;
  float wallGap = (0.055 - 0.023 * ease(0.18, 0.34, t)) + 0.050 * ease(0.14, 0.50, t) * (1.0 - 0.5 * ease(0.80, 1.22, t));
  float insetHalf = halfSize - wallGap * uUnit * lensScale;
  // The back face rounds off slightly later, giving the sphere and tile two visible
  // moving boundaries rather than scaling a second outline with the front face.
  float insetShape = max(2.0, 2.0 + (shape - 2.0) * ease(0.20, 0.55, t) - 0.45);
  float insetRadius = superRadius(insetPoint / insetHalf, insetShape);
  float insetSd = (insetRadius - 1.0) * insetHalf + sharedWarp * 0.4 + edgeWarp(arc, 151.0) * reliefScale * 0.7;
  float channel = ease(-uUnit * 0.008, uUnit * 0.025, insetSd) * mask;
  float echoMask = channel * lowerRight * glass * (1.0 - settle);
  vec3 backFace = vec3(0.0);
  float logoLight = 0.0;
  if (echoMask * uRelief > 0.002) {
    vec2 backNormal = normalize(mix(superNormal(insetPoint / insetHalf, insetShape), radial, 0.6));
    float backSlope = ease(0.90, 1.10, insetRadius) * 1.55 * glass * uDropStrength;
    // Sample a separate transmitted image across the whole bevel channel. Its
    // changing normal pulls a second, chromatically split copy of the logo into it.
    // A thick rim magnifies whatever lies closest behind it. Walk inward from the
    // wall until the ray meets ink and refract from there, so every logo lights
    // this corner from its own nearest shape; a logo with ink at the corner (like
    // X) is found on the first step and keeps its direct image.
    // The search starts where the wall already sends the ray, not at the wall.
    vec2 inward = -normalize(insetPoint + vec2(0.001));
    vec3 backRay = refract(vec3(0.0, 0.0, -1.0), normalize(vec3(backNormal * backSlope, 1.0)), 1.0 / 1.38);
    vec2 landing = insetPoint + backRay.xy / max(-backRay.z, 0.25) * uUnit * uDepth * 0.80 * lensScale;
    float reach = 0.0;
    for (int i = 0; i < 20; i++) {
      reach = float(i) * uUnit * lensScale * 0.03;
      if (imageAt(uLogo, landing + inward * reach, uLogoBox * uArtScale).a > 0.2) break;
    }
    vec4 backImage = refractedLogo(insetPoint + inward * reach, backNormal * backSlope, lensScale, glass, 1.6, sd);
    backFace = backImage.rgb * vec3(0.03, 0.65, 1.0) * echoMask * 0.48 * uRelief * (1.0 - 0.70 * ease(0.75, 1.12, t));
    // The lower-right light is this same refracted image, not a fixed lamp: it
    // only lights where the back wall bends logo ink into the bevel, and takes
    // that ink's shape as the logo or the refraction changes.
    logoLight = ease(0.05, 0.6, backImage.a);
  }
  lowerRight *= logoLight;
  float wallRim = centerFade * bell(insetSd, uUnit * 0.0028 + aa * 0.25);
  float wallShadow = centerFade * bell(insetSd + uUnit * 0.008, uUnit * 0.005);
  vec2 pores = vec2(0.0);
  if (developed * cornerExposure > 0.001) {
    pores = glassPores(arc, (rimSd + uUnit * 0.003) / lensScale, 313.0);
    pores += glassPores(arc, insetSd / lensScale, 617.0) * 0.6 * centerFade;
    pores += glassPores(arc, (inner2Sd + uUnit * 0.027) / lensScale, 919.0) * 0.8 * centerFade;
    pores *= developed * cornerExposure;
  }
  float angle = atan(p.y, p.x);
  float upperSliver = 0.12 + 1.15 * bell(angle - 2.18, 0.32);
  float lowerSliver = 0.12 + 1.10 * bell(angle + 0.85, 0.30);
  // The inner wall holds a brighter line around the upper-left and lower-right
  // corners, whatever the key light does. Each arc runs farther along the top or
  // bottom edge than down the side: its window is wider toward the horizontal.
  float tlOffset = angle - 0.75 * PI;
  float brOffset = angle + 0.25 * PI;
  float tlReach = tlOffset < 0.0 ? 0.65 : 0.42;
  float brReach = brOffset < 0.0 ? 0.65 : 0.42;
  float wallCorner = max(
    1.0 - ease(0.6 * tlReach, tlReach, abs(tlOffset)),
    1.0 - ease(0.6 * brReach, brReach, abs(brOffset))
  );
  vec3 insetLight = vec3(0.60, 0.78, 0.91) * wallRim * (key * key * 0.8 * upperSliver + lowerRight * lowerRight * 0.75 * lowerSliver + 0.005 + 0.35 * wallCorner * uInnerWallFocus);
  // The caustic follows the curved channel: a white-cyan core with blue lips, streaked
  // by the glass it passes through.
  // Filaments run parallel to the edge; their brightness drifts slowly along it.
  float drift = 0.7 + 0.6 * contourNoise(arc / (uUnit * 0.09) + 7.0);
  float filaments = (bell(innerSd + uUnit * 0.021, uUnit * 0.0035 * thickness) * 0.9 + bell(inner2Sd + uUnit * 0.028, uUnit * 0.004 / thickness) * 0.7) * centerFade + bell(rimSd + uUnit * 0.035, uUnit * 0.003 * thickness) * 0.5;
  vec3 lowerRelief = (
    vec3(0.03, 0.32, 1.0) * bell(sd + uUnit * 0.038, uUnit * 0.022 + aa * 0.2) * 0.55 +
    vec3(0.22, 0.62, 1.0) * bell(sd + uUnit * 0.027, uUnit * 0.012 + aa * 0.1) * 0.7 +
    vec3(0.75, 0.97, 1.0) * filaments * 1.35
  ) * drift * lowerRight * glass * uHighlights * uRelief * (1.0 - 0.85 * ease(0.6, 1.0, t)) * (1.0 - settle);
  lowerRelief *= 1.0 - pores.x * 0.22;
  lowerRelief += vec3(0.45, 0.85, 1.0) * pores.y * 0.10 * lowerRight * glass * uHighlights * uRelief * (1.0 - settle);
  // With focus at 0 the inner wall is drawn whole. Raising it keeps the wall on a
  // pale plate to its strongly lit segments and its upper-left and lower-right
  // arcs, since there its weak light clips to white and its shadow would
  // otherwise outline the full contour.
  float wallLit = clamp(key * key * 0.8 * upperSliver + lowerRight * lowerRight * 0.75 * lowerSliver, 0.0, 1.0);
  float wallGate = mix(1.0, max(ease(0.2, 0.7, wallLit), wallCorner), uPageLight * uInnerWallFocus);
  color *= 1.0 - wallShadow * wallGate * uRelief * 0.12 * (1.0 - ink.a);
  color += backFace + lowerRelief + insetLight * wallGate * glass * uHighlights * uRelief * (1.0 - ink.a) * mix(rimVisibility, 0.9, key);
  alpha = max(alpha, max(lowerRelief.r, max(lowerRelief.g, lowerRelief.b)));
  float rimLight = rim * (0.07 + key * 0.55) + inner * (0.025 + key * 0.16) + inner2 * 0.025;
  // Micro-bubbles along the lit edges, strongest where the key and the lower fill land.
  float speckSize = max(uUnit * 0.0042, 0.8 / uDpr);
  float bubbles = driftingSpecks(arc, rimLineSd + uUnit * 0.002, speckSize, 0.0, t) * 0.9;
  bubbles += specks(arc, innerSd + uUnit * 0.012, speckSize * 0.8, 97.0) * 0.6 * centerFade;
  bubbles += specks(arc, insetSd, speckSize * 0.9, 191.0) * 0.5 * centerFade;
  rimLight += bubbles * (0.04 + key * 0.5 + lowerRight * 0.45);
  rimLight = rimLight * (1.0 - pores.x * 0.35) + pores.y * (key * 0.16 + lowerRight * 0.12);
  vec3 spectralRim = vec3(0.0);
  vec3 spectralWeights = vec3(0.0);
  for (int i = 0; i < BANDS; i++) {
    float s = float(i) / float(BANDS - 1);
    vec3 w = spectrum(s);
    spectralRim += w * bell(rimSd + (s - 0.5) * uUnit * 0.011 * uDispersion + uUnit * 0.003, uUnit * 0.002 * thickness);
    spectralWeights += w;
  }
  spectralRim /= spectralWeights;
  vec3 reflection = (vec3(0.6, 0.76, 0.9) * rimLight * 1.15 + spectralRim * (0.02 + ink.a * 0.32)) * uHighlights * glass * mix(rimVisibility, 1.2, key);
  float sphericalRim = (
    bell(sd + uUnit * lensScale * 0.008, uUnit * lensScale * 0.009) * 0.60 +
    bell(insetSd, uUnit * lensScale * 0.008) * 0.40
  ) * (0.25 + 0.75 * abs(outward.y)) * (1.0 - ease(0.235, 0.34, t));
  reflection += vec3(0.65, 0.80, 0.90) * sphericalRim * 1.4 * uHighlights * glass;
  float cyanKey = pow(max(0.0, -outward.x), 8.0) * (1.0 - ease(0.235, 0.34, t));
  float cyanLip = bell(sd + uUnit * lensScale * 0.020, uUnit * lensScale * 0.009);
  cyanLip += bell(insetSd, uUnit * lensScale * 0.005) * 0.35;
  reflection += vec3(0.015, 0.68, 1.0) * cyanLip * cyanKey * glass * uHighlights * 0.85;
  // The young drop is full of scattered light: a milky glow behind the artwork.
  float youth = 1.0 - ease(0.25, 0.37, t);
  reflection += vec3(0.78, 0.84, 0.9) * youth * 0.07 * (0.5 + 0.5 * radius) * (1.0 - ink.a) * glass;
  vec3 film = mix(vec3(0.32, 0.0, 0.20), vec3(0.32, 0.08, 0.02), ease(0.75, 1.12, t)) * bell(sd + uUnit * 0.001, uUnit * 0.002) * ink.a * glass * uHighlights;
  color += reflection + film;
  alpha = max(alpha, max(reflection.r, max(reflection.g, reflection.b)));
  vec4 result = vec4(color * mask, alpha * mask);

  // Reflections outside the body are faint glass echoes, not solid colored outlines.
  float outer = bell(rimSd - uUnit * 0.012, uUnit * 0.0028 * thickness) * (0.04 + key * 0.2) * (0.5 + contourNoise(arc / grainScale + 131.0));
  outer += specks(arc, rimSd - uUnit * 0.012, speckSize, 277.0) * (0.03 + key * 0.3 + lowerRight * 0.25);
  // A single wave leaves the rim as the plate forms, stays close to it and fades.
  float waveAge = ease(0.36, 1.1, t);
  float wave = bell(sd - uUnit * (0.014 + 0.03 * waveAge), uUnit * 0.004 + aa * 0.3) * 0.05 * ease(0.34, 0.42, t) * (1.0 - waveAge);
  // The echo is lit through the plate, so it can carry the plate's hue and, on a
  // dark page, stay quieter than the rim it echoes.
  vec3 echoTint = mix(vec3(0.43, 0.62, 0.79), uTile + (1.0 - uTile) * 0.4, 0.5 * uEchoTint);
  float echoLevel = mix(1.0, mix(0.6, 1.0, uPageLight), uEchoTint);
  // The echo line runs around all four sides. The wave stays faint on the left
  // and right, where a full ring would read as streaks beside the glass.
  float waveSides = mix(1.0, 0.10, ease(0.25, 0.80, abs(outward.x)));
  vec3 ghost = (echoTint + ink.rgb * 0.6) * (outer + wave * waveSides) * glass * uHighlights * rimVisibility * echoLevel;
  float exterior = max(ghost.r, max(ghost.g, ghost.b)) * 1.8;
  result.rgb += exteriorColor(ghost * 1.8, exterior);
  result.a = max(result.a, exterior);
  // Resolve directly to the source, retaining its full size after the glass fades.
  return mix(result * shown, source, settle);
}

// The second drop is a radial lens with spherical aberration. Its core magnifies the
// wordmark (inverting it while the drop is tall), so between center and edge the image
// runs through focus and floods the drop; across its rim a thin ring of the image is
// stretched outward, and ripples crossing the rim repeat that ring in bands.
vec4 wordmarkLens(vec2 p) {
  float t = uTime;
  if (uWordmarkEnabled < 0.5) return vec4(0.0);
  if (t < 1.46) return vec4(0.0);
  if (t >= 3.3) return imageAt(uText, p, uTextBox);
  float radius = max(uDrop.x, 1.0);
  float r = length(p);
  if (r > radius + uUnit * 0.6) return vec4(0.0);
  vec2 outward = p / max(r, 0.001);
  float q = r / radius;
  float aa = 1.0 / uDpr;
  float edge = radius - r;
  float mask = ease(-aa, aa, edge);
  float young = 1.0 - ease(1.72, 2.02, t);

  float core = min(uDrop.y, radius);
  float coreQ = r / max(core, 1.0);
  float edgeLanding = core / max(uDropLens.x, 0.01);
  float center = uDrop.w;
  float landing = r < core
    ? edgeLanding * coreQ * (center + (1.0 - center) * pow(coreQ, uDropLens.y))
    : edgeLanding + (r - core) * uDrop.z;
  float rimZone = ease(core * 0.9, core, r);
  float k = 2.0 * PI / max(uDropLens.w, 1.0);
  landing += uDropLens.z * sin(k * r - uDropWave.x) * ease(0.0, uDropLens.w, r) * mix(uDropWave.y, 1.0, rimZone);
  vec2 bend = outward * (landing - r);
  float spread = uDropWave.z * uDispersion * (0.15 + 0.85 * rimZone);

  vec3 color = vec3(0.0);
  vec3 weights = vec3(0.0);
  float alpha = 0.0;
  float opacity = ease(1.46, 1.49, t);
  for (int i = 0; i < BANDS; i++) {
    float s = float(i) / float(BANDS - 1);
    vec2 source = p + bend * (1.0 + spread * (s - 0.5));
    vec4 ink = imageAt(uText, source, uTextBox);
    vec3 w = spectrum(s);
    color += ink.rgb * w;
    alpha += ink.a * (w.r + w.g + w.b);
    weights += w;
  }
  color /= weights;
  alpha /= weights.r + weights.g + weights.b;
  color *= 1.0 + uCaustics * bell(edge, uUnit * 0.06) * 0.15;
  color *= mask;
  alpha *= mask;
  // A fresh drop is full of scattered light: overexposed ink, a milky body and a cool
  // spill around it, all fading as it flattens.
  float fresh = 1.0 - ease(1.62, 1.95, t);
  color = min(color * (1.0 + 0.6 * fresh), vec3(1.0));
  float milk = mask * fresh * 0.30 * (0.6 + 0.4 * q) * uCaustics;
  color += vec3(0.75, 0.82, 0.9) * milk * (1.0 - alpha);
  float spill = exp(-max(r - radius, 0.0) / (uUnit * 0.17)) * (1.0 - mask) * fresh * 0.12;
  // As it spreads, the drop keeps a faint blue haze that dies with the waves.
  spill += exp(-max(r - radius, 0.0) / (uUnit * 0.4)) * (1.0 - fresh) * 0.035 * exp(-max(t - 1.95, 0.0) / 0.45) * (1.0 - ease(2.8, 3.1, t));
  color += vec3(0.32, 0.6, 1.0) * spill;
  alpha = max(alpha, max(milk, spill));
  vec3 sphereNormal = normalize(vec3(p / radius, sqrt(max(0.005, 1.0 - q * q))));
  vec3 reflected = reflect(vec3(0.0, 0.0, -1.0), sphereNormal);
  float softbox = bell(reflected.x + 0.3, 0.2) * bell(reflected.y - 0.55, 0.15);
  float smallLight = bell(reflected.x - 0.25, 0.14) * bell(reflected.y - 0.65, 0.08);
  float broadLight = bell(reflected.x + 0.35, 0.65) * bell(reflected.y - 0.6, 0.45);
  float surface = (softbox * 0.8 + smallLight * 0.6 + broadLight * 0.22) * young * uHighlights * mask;
  color += vec3(0.85, 0.95, 1.0) * surface;
  alpha = max(alpha, surface);

  float key = pow(0.5 + 0.5 * dot(outward, normalize(vec2(-0.6, 0.8))), 7.0);
  float rings = 0.0;
  for (int i = 0; i < 4; i++) {
    float j = float(i);
    float ringRadius = radius + (j - 1.0) * uUnit * 0.022 * (1.0 + 0.55 * ease(1.8, 3.1, t));
    rings += bell(r - ringRadius, uUnit * (0.003 + j * 0.001)) * (0.11 / (1.0 + j));
  }
  float age = max(0.0, t - 1.46);
  float fade = exp(-age / max(uDecay, 0.1)) * (1.0 - ease(2.65, 3.3, t));
  // Only the drop's own nested rims are lit; no broad glow or crest travels out
  // beyond it.
  float sideLight = pow(abs(outward.x), 10.0) * mix(1.0, 0.72, step(0.0, p.x));
  vec3 reflection = vec3(0.4, 0.62, 0.79) * rings * (0.3 + key * 2.0 + sideLight * 1.8) * fade * uHighlights;
  color += reflection;
  alpha = max(alpha, max(reflection.r, max(reflection.g, reflection.b)));
  return vec4(color, alpha) * opacity;
}

void main() {
  vec2 p = (gl_FragCoord.xy - uResolution * 0.5) / uDpr;
  vec4 icon = iconLens(p);
  vec4 wordmark = wordmarkLens(p);
  vec4 result = wordmark + icon * (1.0 - wordmark.a);
  // RGB and alpha use the same coverage; preserve saturated spectral fringes when
  // compositing onto transparent or colored backgrounds.
  result.a = clamp(max(result.a, max(result.r, max(result.g, result.b))), 0.0, 1.0);
  float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  outColor = vec4(clamp(result.rgb + dither * result.a, vec3(0.0), vec3(result.a)), result.a);
}
`, Cg = `#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uResolution;
uniform float uDpr;
uniform float uUnit;
uniform float uSettle;
uniform float uBloom;
uniform float uTime;
uniform float uFinish;
uniform float uPageLight;
out vec4 outColor;

// Filter premultiplied color and coverage together. The footprint is in CSS
// pixels, so the glass has the same optical softness on normal and retina screens.
vec4 softenedWaves(vec2 uv, float lod) {
  vec2 d = vec2(uDpr * 0.90) / uResolution;
  vec4 blurred = textureLod(uScene, uv, lod) * 0.25;
  blurred += textureLod(uScene, uv + vec2(d.x, 0.0), lod) * 0.125;
  blurred += textureLod(uScene, uv - vec2(d.x, 0.0), lod) * 0.125;
  blurred += textureLod(uScene, uv + vec2(0.0, d.y), lod) * 0.125;
  blurred += textureLod(uScene, uv - vec2(0.0, d.y), lod) * 0.125;
  blurred += textureLod(uScene, uv + d, lod) * 0.0625;
  blurred += textureLod(uScene, uv - d, lod) * 0.0625;
  blurred += textureLod(uScene, uv + vec2(d.x, -d.y), lod) * 0.0625;
  blurred += textureLod(uScene, uv + vec2(-d.x, d.y), lod) * 0.0625;
  return blurred;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec4 base = textureLod(uScene, uv, 0.0);
  float offset = log2(max(uDpr, 0.5));
  // Only the exterior liquid is softened. The artwork and its final resting
  // silhouette retain their native sharpness and original coverage.
  float wavePhase = smoothstep(0.29, 0.41, uTime) * (1.0 - smoothstep(1.25, 1.50, uTime));
  float waveMask = 0.0;
  if (wavePhase > 0.001) {
    float enter = smoothstep(0.025, 0.16, uTime);
    float expand = enter * (0.64 + 0.41 * (1.0 - exp(-max(uTime - 0.16, 0.0) * 5.8)));
    float collapse = 1.0 - smoothstep(1.33, 1.52, uTime);
    float lensScale = mix(expand * mix(0.48, 1.0, collapse), 1.0, smoothstep(0.0, 1.0, uSettle));
    float halfSize = max(0.001, uUnit * lensScale * 0.5);
    float shape = 2.0 + 3.0 * smoothstep(0.29, 0.36, uTime);
    vec2 p = abs((gl_FragCoord.xy - uResolution * 0.5) / uDpr) / halfSize;
    float radius = pow(pow(p.x, shape) + pow(p.y, shape), 1.0 / shape);
    float distance = (radius - 1.0) * halfSize;
    waveMask = smoothstep(0.0, max(0.75, uUnit * 0.004), distance) * wavePhase;
    if (waveMask > 0.001) {
      base = mix(base, softenedWaves(uv, max(0.0, offset + 0.15)), waveMask * 0.94);
    }
  }
  vec3 diffused = textureLod(uScene, uv, offset + 2.5).rgb * 0.50;
  diffused += textureLod(uScene, uv, offset + 4.1).rgb * 0.32;
  diffused += textureLod(uScene, uv, offset + 5.4).rgb * 0.18;
  float light = max(base.r, max(base.g, base.b));
  // Bright ink retains its calibrated color; light diffuses into its surroundings.
  float effect = 1.0 - smoothstep(0.0, 1.0, uFinish);
  // Bloom is light spilling onto a dark page. A pale page already holds that
  // light, and adding it where the plate thins out reads as a flash.
  vec3 glow = diffused * uBloom * 0.20 * (1.0 - min(1.0, light * 1.2)) * effect * (1.0 - uPageLight);
  float alpha = clamp(max(base.a, max(glow.r, max(glow.g, glow.b))), 0.0, 1.0);
  float grain = fract(sin(dot(gl_FragCoord.xy + floor(uTime * 24.0), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  vec3 color = base.rgb + glow + grain * 0.009 * base.a * clamp(light * 3.0 + 0.05, 0.05, 1.0) * effect * (1.0 - waveMask * 0.85);
  outColor = vec4(clamp(color, vec3(0.0), vec3(alpha)), alpha);
}
`, Hg = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 104"><path fill="#fff" d="M35 24c0-2.6 1.7-4.8 4.2-5.5L79.6 7.6C82.6 6.8 85 9 12.1V64c0 8.9-7.3 17-16.5 19.2C59.3 85.4 52 81 73.2c0-9 7.5-16.9 16.7-19.1 3.3-.8 6.3-.9 8.3-.2V28.8L43 38.1V77c0 19.2C17.3 98.4 10 94 86.2c0-9 8.3-.2V24Z"/></svg>'
)}`, Bg = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#fff"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>'
)}`, bh = {
  logo: Hg,
  mark: Bg,
  text: "music",
  ending: "logo",
  logoSize: 256,
  logoScale: 0.72,
  finalLogoScale: 1,
  tile: !0,
  fontSize: 64,
  fontFamily: 'system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif',
  fontWeight: 850,
  fontStretch: "expanded",
  letterSpacing: -0.01,
  markGap: 0.12,
  theme: "dark",
  logoColor: "#ffffff",
  logoRelief: 1,
  textColor: "#e2e6ee",
  tileColor: "#060c18",
  background: "#000000",
  depth: 1.2,
  dispersion: 1,
  relief: 1,
  caustics: 1,
  highlights: 1,
  bloom: 0.55,
  dropSize: 0.32,
  dropStrength: 1,
  echoTint: 0.5,
  innerWallFocus: 0,
  decay: 1.4,
  speed: 1,
  delay: 0,
  loop: !1,
  loopDelay: 1.6,
  paused: !1,
  maxDpr: 2
}, ji = 3.3, dn = 1.8;
function _a(v, E) {
  if (E <= v[0][0]) return v[0][1];
  const A = v[v.length - 1];
  if (E >= A[0]) return A[1];
  let c = 0;
  for (; E > v[c + 1][0]; ) c++;
  const [N, H] = v[c], [Z, $] = v[c + 1], [B, st] = v[c - 1] ?? [N - (Z - N), H], [z, b] = v[c + 2] ?? [Z + (Z - N), $], D = Z - N, gt = ($ - st) / (Z - B) * D, _t = (b - H) / (z - N) * D, ft = (E - N) / D, F = ft * ft, lt = F * ft;
  return (2 * lt - 3 * F + 1) * H + (lt - 2 * F + ft) * gt + (-2 * lt + 3 * F) * $ + (lt - F) * _t;
}
const yh = [
  [0.12, 1.4],
  [0.33, 1.45],
  [0.46, 1.44],
  [0.63, 1.33],
  [0.79, 1.24],
  [0.96, 1.2],
  [1.13, 1.11],
  [1.25, 1],
  [1.335, 0.865],
  [1.376, 0.81],
  [1.418, 0.735],
  [1.46, 0.41]
], wg = [
  [1.46, 0.32],
  [1.55, 0.36],
  [1.67, 0.49],
  [1.75, 0.52],
  [1.84, 0.56],
  [1.92, 0.68],
  [2, 0.88],
  [2.15, 0.95],
  [2.4, 1.06],
  [2.95, 1.3]
], qg = [
  [1.46, 1.5],
  [1.84, 1.5],
  [1.92, 0.55],
  [2, 0.6],
  [2.09, 0.68],
  [2.17, 0.78],
  [2.3, 0.85],
  [2.5, 0.9],
  [2.75, 0.93],
  [2.95, 0.97],
  [3.02, 1.03]
], Lg = [
  [1.46, 0.3],
  [1.84, 0.3],
  [2, 0.25],
  [2.1, 0.2],
  [2.2, 0.2],
  [2.4, 0.25],
  [2.7, 0.3],
  [2.85, 0.45],
  [2.95, 0.8],
  [3.02, 1]
], Yg = [
  [1.46, -0.6],
  [1.6, -0.5],
  [1.75, -0.3],
  [1.8, 0.4],
  [1.84, 1]
], Gg = [
  [1.46, 1.5],
  [1.6, 1.5],
  [1.75, 2.2],
  [1.84, 1.4],
  [1.92, 1.2],
  [2, 1.05],
  [2.1, 1]
], _e = (v, E, A) => {
  const c = Math.min(1, Math.max(0, (A - v) / (E - v)));
  return c * c * (3 - 2 * c);
}, Xg = {
  dark: { logoColor: "#ffffff", textColor: "#e2e6ee", tileColor: "#060c18", background: "#000000" },
  light: {
    logoColor: "#09111b",
    textColor: "#09111b",
    tileColor: "#e4e6ea",
    background: "#e2e2e5"
  }
};
function jg(v) {
  const E = (c, N, H, Z) => Number.isFinite(c) ? Math.min(Z, Math.max(H, c)) : N, A = bh;
  return {
    ...v,
    ending: v.ending === "wordmark" ? "wordmark" : "logo",
    theme: v.theme === "light" ? "light" : "dark",
    logoSize: E(v.logoSize, A.logoSize, 24, 1024),
    logoScale: E(v.logoScale, A.logoScale, 0.1, 1),
    finalLogoScale: E(v.finalLogoScale, A.finalLogoScale, 0.1, 1),
    fontSize: E(v.fontSize, A.fontSize, 8, 400),
    fontWeight: E(v.fontWeight, A.fontWeight, 100, 1e3),
    letterSpacing: E(v.letterSpacing, A.letterSpacing, -0.3, 1),
    markGap: E(v.markGap, A.markGap, 0, 2),
    depth: E(v.depth, A.depth, 0, 6),
    dispersion: E(v.dispersion, A.dispersion, 0, 4),
    relief: E(v.relief, A.relief, 0, 3),
    caustics: E(v.caustics, A.caustics, 0, 4),
    highlights: E(v.highlights, A.highlights, 0, 4),
    bloom: E(v.bloom, A.bloom, 0, 2),
    dropSize: E(v.dropSize, A.dropSize, 0.05, 1.5),
    dropStrength: E(v.dropStrength, A.dropStrength, 0, 4),
    echoTint: E(v.echoTint, A.echoTint, 0, 1),
    logoRelief: E(v.logoRelief, A.logoRelief, 0, 1),
    innerWallFocus: E(v.innerWallFocus, A.innerWallFocus, 0, 1),
    decay: E(v.decay, A.decay, 0.1, 10),
    speed: E(v.speed, A.speed, 0.1, 4),
    delay: E(v.delay, A.delay, 0, 60),
    loopDelay: E(v.loopDelay, A.loopDelay, 0, 30),
    maxDpr: E(v.maxDpr, A.maxDpr, 0.5, 4)
  };
}
function Sh(v) {
  return new Promise((E) => {
    if (!v) return E(null);
    const A = new Image();
    A.crossOrigin = "anonymous", A.decoding = "async", A.onload = () => E(A), A.onerror = () => E(null), A.src = v;
  });
}
const Ho = (v) => 2 ** Math.ceil(Math.log2(Math.max(2, v)));
function Th(v, E, A, c, N, H, Z) {
  if (Z === "original") {
    v.drawImage(E, A, c, N, H);
    return;
  }
  const $ = document.createElement("canvas");
  $.width = Math.max(1, Math.ceil(N)), $.height = Math.max(1, Math.ceil(H));
  const B = $.getContext("2d");
  B.drawImage(E, 0, 0, $.width, $.height), B.globalCompositeOperation = "source-in", B.fillStyle = Z, B.fillRect(0, 0, $.width, $.height), v.drawImage($, A, c, N, H);
}
function ph(v) {
  const E = v.naturalWidth || v.width || 1, A = v.naturalHeight || v.height || 1;
  return { width: E, height: A };
}
function Eh(v, E, A) {
  if (A <= 0) return;
  const c = v.getContext("2d"), { width: N, height: H } = v, Z = c.getImageData(0, 0, N, H), $ = Z.data, B = new Float32Array(N * H);
  for (let z = 0; z < B.length; z++) B[z] = $[z * 4 + 3] > 127 ? 1e6 : 0;
  const st = Math.SQRT2;
  for (let z = 1; z < H - 1; z++)
    for (let b = 1; b < N - 1; b++) {
      const D = z * N + b;
      B[D] = Math.min(
        B[D],
        B[D - 1] + 1,
        B[D - N] + 1,
        B[D - N - 1] + st,
        B[D - N + 1] + st
      );
    }
  for (let z = H - 2; z > 0; z--)
    for (let b = N - 2; b > 0; b--) {
      const D = z * N + b;
      B[D] = Math.min(
        B[D],
        B[D + 1] + 1,
        B[D + N] + 1,
        B[D + N - 1] + st,
        B[D + N + 1] + st
      );
    }
  for (let z = 0; z < B.length; z++) {
    const b = Math.max(0, 1 - B[z] / E);
    B[z] = Math.sqrt(Math.max(0, 1 - b * b)) * E * 0.4;
  }
  for (let z = 1; z < H - 1; z++)
    for (let b = 1; b < N - 1; b++) {
      const D = z * N + b;
      if (!$[D * 4 + 3]) continue;
      const gt = (B[D - 1] - B[D + 1]) * 0.5, _t = (B[D - N] - B[D + N]) * 0.5, lt = 1 + ((0.74 + Math.max(0, (-gt * 0.45 - _t * 0.6 + 0.8) / Math.hypot(gt, _t, 1)) * 0.26) / (0.74 + 0.8 * 0.26) - 1) * A;
      for (let et = 0; et < 3; et++) $[D * 4 + et] *= lt;
    }
  c.putImageData(Z, 0, 0);
}
function Qg(v, E, A) {
  const c = Math.min(2048, Ho(E.logoSize * A * 2)), N = document.createElement("canvas");
  N.width = N.height = c;
  const H = N.getContext("2d");
  if (v) {
    const { width: Z, height: $ } = ph(v), B = c * E.logoScale / Math.max(Z, $), st = Z * B, z = $ * B;
    Th(H, v, (c - st) / 2, (c - z) / 2, st, z, E.logoColor);
  }
  return v && E.logoColor !== "original" && Eh(N, N.width * 0.03, E.logoRelief), { canvas: N, box: [E.logoSize, E.logoSize] };
}
function Bo(v) {
  return `${v.fontWeight} ${v.fontSize}px ${v.fontFamily}`;
}
function Zg(v, E, A) {
  const c = document.createElement("canvas").getContext("2d");
  c.font = Bo(E), c.fontStretch = E.fontStretch;
  const N = E.letterSpacing * E.fontSize;
  c.letterSpacing = `${N}px`;
  const H = Math.max(0, c.measureText(E.text).width), Z = c.measureText(E.text || "x"), $ = Z.actualBoundingBoxAscent || E.fontSize * 0.72, B = Z.actualBoundingBoxDescent || E.fontSize * 0.2, st = c.measureText("x").actualBoundingBoxAscent || E.fontSize * 0.52;
  let z = 0, b = 0;
  if (v) {
    const { width: Kt, height: M } = ph(v);
    b = Math.max($, st * 1.3), z = Kt / M * b;
  }
  const D = v && E.text.length ? E.markGap * E.fontSize : 0, gt = z + D + H, _t = E.fontSize * 0.5, ft = [gt + _t * 2, E.fontSize * 2], F = Math.min(A * 2, 4096 / ft[0], 4096 / ft[1]), lt = document.createElement("canvas");
  lt.width = Math.min(4096, Ho(ft[0] * F)), lt.height = Math.min(4096, Ho(ft[1] * F));
  const et = lt.getContext("2d");
  et.scale(lt.width / ft[0], lt.height / ft[1]);
  const cl = ft[1] / 2 + ($ - B) / 2;
  let Ft = _t;
  if (v) {
    const Kt = E.logoColor === "original" ? "original" : E.textColor;
    Th(et, v, Ft, cl - b, z, b, Kt), Ft += z + D;
  }
  return et.font = Bo(E), et.fontStretch = E.fontStretch, et.fillStyle = E.textColor, et.textBaseline = "alphabetic", et.letterSpacing = `${N}px`, et.textAlign = "left", et.fillText(E.text, Ft, cl), E.logoColor !== "original" && Eh(lt, E.fontSize * 0.04 * lt.height / ft[1], E.logoRelief), { canvas: lt, box: ft, contentWidth: gt };
}
function Vg(v) {
  const [E, A, c] = zh(v);
  return Math.min(1, Math.max(0, (0.299 * E + 0.587 * A + 0.114 * c - 0.35) / 0.4));
}
function zh(v) {
  const E = /^#([\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.exec(v.trim())?.[1];
  if (E) {
    const H = E.length < 5 ? 1 : 2, Z = H === 1 ? 15 : 255;
    return [
      parseInt(E.slice(0, H), 16) / Z,
      parseInt(E.slice(H, 2 * H), 16) / Z,
      parseInt(E.slice(2 * H, 3 * H), 16) / Z
    ];
  }
  if (typeof document > "u") return [0, 0, 0];
  const A = document.createElement("canvas").getContext("2d");
  A.fillStyle = "#000", A.fillStyle = v;
  const c = String(A.fillStyle);
  if (c.startsWith("#")) {
    const H = parseInt(c.slice(1, 7), 16);
    return [(H >> 16) / 255, (H >> 8 & 255) / 255, (H & 255) / 255];
  }
  const N = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
  return [N[0] / 255, N[1] / 255, N[2] / 255];
}
function Kg(v, E, A) {
  const c = v.getContext("webgl2", {
    premultipliedAlpha: !0,
    alpha: !0,
    antialias: !1
  });
  if (!c) return null;
  const N = (x, dt) => {
    const tt = c.createShader(x);
    if (c.shaderSource(tt, dt), c.compileShader(tt), !c.getShaderParameter(tt, c.COMPILE_STATUS)) {
      const Ct = c.getShaderInfoLog(tt);
      throw c.deleteShader(tt), new Error(Ct ?? "Liquid Glass Logo shader failed to compile.");
    }
    return tt;
  }, H = (x) => {
    const dt = c.createProgram(), tt = N(c.VERTEX_SHADER, Ug), Ct = N(c.FRAGMENT_SHADER, x);
    if (c.attachShader(dt, tt), c.attachShader(dt, Ct), c.bindAttribLocation(dt, 0, "aPosition"), c.linkProgram(dt), c.deleteShader(tt), c.deleteShader(Ct), !c.getProgramParameter(dt, c.LINK_STATUS)) {
      const Gt = c.getProgramInfoLog(dt);
      throw c.deleteProgram(dt), new Error(Gt ?? "Liquid Glass Logo program failed to link.");
    }
    return dt;
  }, Z = H(Mg), $ = H(Cg), B = Object.fromEntries(
    [
      "uScene",
      "uResolution",
      "uDpr",
      "uUnit",
      "uSettle",
      "uBloom",
      "uTime",
      "uFinish",
      "uPageLight"
    ].map((x) => [x, c.getUniformLocation($, x)])
  ), st = /* @__PURE__ */ new Map(), z = (x) => (st.has(x) || st.set(x, c.getUniformLocation(Z, x)), st.get(x)), b = c.createVertexArray();
  c.bindVertexArray(b);
  const D = c.createBuffer();
  c.bindBuffer(c.ARRAY_BUFFER, D), c.bufferData(c.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), c.STATIC_DRAW), c.enableVertexAttribArray(0), c.vertexAttribPointer(0, 2, c.FLOAT, !1, 0, 0);
  const gt = () => {
    const x = c.createTexture();
    return c.bindTexture(c.TEXTURE_2D, x), c.texImage2D(c.TEXTURE_2D, 0, c.RGBA, 1, 1, 0, c.RGBA, c.UNSIGNED_BYTE, new Uint8Array(4)), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MIN_FILTER, c.LINEAR_MIPMAP_LINEAR), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MAG_FILTER, c.LINEAR), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_S, c.CLAMP_TO_EDGE), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_T, c.CLAMP_TO_EDGE), x;
  }, _t = gt(), ft = gt(), F = gt(), lt = c.createFramebuffer();
  c.bindFramebuffer(c.FRAMEBUFFER, lt), c.framebufferTexture2D(c.FRAMEBUFFER, c.COLOR_ATTACHMENT0, c.TEXTURE_2D, F, 0), c.bindFramebuffer(c.FRAMEBUFFER, null);
  let et = 0, cl = 0;
  const Ft = () => {
    et === v.width && cl === v.height || (et = v.width, cl = v.height, c.activeTexture(c.TEXTURE0), c.bindTexture(c.TEXTURE_2D, F), c.texImage2D(
      c.TEXTURE_2D,
      0,
      c.RGBA8,
      et,
      cl,
      0,
      c.RGBA,
      c.UNSIGNED_BYTE,
      null
    ));
  }, Kt = (x, dt) => {
    c.activeTexture(c.TEXTURE0), c.bindTexture(c.TEXTURE_2D, x), c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL, !0), c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), c.texImage2D(c.TEXTURE_2D, 0, c.RGBA, c.RGBA, c.UNSIGNED_BYTE, dt), c.generateMipmap(c.TEXTURE_2D);
  };
  let M = E, K = 1, P = 1, I = 1, kt = [1, 1], Mt = 0, Lt = !1, tl = !1, gl = "", Dt = 0, R = null, Y = 0, O = 0, Q = !E.paused, V = !0, Yt = 0;
  const Bt = window.matchMedia?.("(prefers-reduced-motion: reduce)"), El = () => Math.min(
    1,
    // Reserve room for the side reflections as they travel away from the plate.
    P / Math.max(M.logoSize * 1.9, M.ending === "wordmark" ? Mt * 1.22 : 0),
    I / (M.logoSize * 1.5)
  ), r = () => {
    if (!Lt || tl) return;
    if (!Bt?.matches && Y < M.delay * M.speed) {
      c.bindFramebuffer(c.FRAMEBUFFER, null), c.viewport(0, 0, v.width, v.height), c.clearColor(0, 0, 0, 0), c.clear(c.COLOR_BUFFER_BIT);
      return;
    }
    const x = El();
    Ft(), c.bindFramebuffer(c.FRAMEBUFFER, lt), c.viewport(0, 0, v.width, v.height), c.useProgram(Z), c.bindVertexArray(b), [_t, ft].forEach((Ae, gu) => {
      c.activeTexture(c.TEXTURE0 + gu), c.bindTexture(c.TEXTURE_2D, Ae);
    }), c.uniform1i(z("uLogo"), 0), c.uniform1i(z("uText"), 1), c.uniform2f(z("uResolution"), v.width, v.height), c.uniform1f(z("uDpr"), v.width / P), c.uniform1f(z("uUnit"), M.logoSize * x), c.uniform2f(z("uLogoBox"), M.logoSize * x, M.logoSize * x), c.uniform2f(z("uTextBox"), kt[0] * x, kt[1] * x), c.uniform1f(z("uTextWidth"), Mt * x);
    const dt = M.ending === "logo" ? dn : ji, tt = Bt?.matches ? dt : Math.max(0, Y - M.delay * M.speed), Ct = M.ending === "logo" ? Math.min(dn, tt) : tt;
    c.uniform1f(z("uTime"), Ct), c.uniform1f(z("uWordmarkEnabled"), M.ending === "wordmark" ? 1 : 0);
    const Gt = M.ending === "logo" ? Math.max(0, Math.min(1, (tt - 1.16) / (1.4 - 1.16))) : 0, Rt = M.logoSize * x, yt = Math.max(Mt * x / 2, Rt * 0.3), Tt = Ct, Zl = 1 - _e(2.85, 3.02, Tt);
    c.uniform4f(
      z("uDrop"),
      yt * _a(wg, Tt),
      yt * _a(qg, Tt),
      Math.max(0.02, Math.min(1, _a(Lg, Tt))),
      1 + (_a(Yg, Tt) - 1) * M.dropStrength
    ), c.uniform4f(
      z("uDropLens"),
      1 + (_a(Gg, Tt) - 1) * M.dropStrength,
      2 + 4 * _e(1.74, 1.84, Tt),
      Rt * (9e-3 * Math.exp(-Math.max(Tt - 1.46, 0) / 0.5) * (1 - _e(1.85, 1.95, Tt)) + 0.012 * _e(2.2, 2.4, Tt)) * Zl,
      Rt * (0.07 + (0.03 - 0.07) * _e(1.9, 2.4, Tt))
    ), c.uniform4f(
      z("uDropWave"),
      (Tt - 1.45) * 42,
      1 - _e(1.85, 2, Tt),
      2 * (0.12 + 1.6 * _e(1.86, 2, Tt) - 0.9 * _e(2.25, 2.5, Tt)) * Zl,
      0
    );
    const sl = _e(1.13, 1.28, tt), Aa = M.ending === "logo" && tt > 1.13 ? _a(yh, 1.13) * (1 - sl) + M.finalLogoScale * sl : _a(yh, Ct);
    c.uniform1f(z("uArtScale"), Aa), c.uniform1f(z("uSettle"), Gt), c.uniform3fv(z("uTile"), zh(M.tileColor));
    const ta = Vg(M.background);
    c.uniform1f(z("uPageLight"), ta), c.uniform1f(z("uTileEnabled"), M.tile ? 1 : 0), c.uniform1f(z("uDepth"), M.depth), c.uniform1f(z("uDispersion"), M.dispersion), c.uniform1f(z("uRelief"), M.relief), c.uniform1f(z("uCaustics"), M.caustics), c.uniform1f(z("uHighlights"), M.highlights), c.uniform1f(z("uEchoTint"), M.echoTint), c.uniform1f(z("uInnerWallFocus"), M.innerWallFocus), c.uniform1f(z("uDropSize"), M.dropSize), c.uniform1f(z("uDropStrength"), M.dropStrength), c.uniform1f(z("uDecay"), M.decay), c.drawArrays(c.TRIANGLES, 0, 3), c.bindFramebuffer(c.FRAMEBUFFER, null), c.useProgram($), c.activeTexture(c.TEXTURE0), c.bindTexture(c.TEXTURE_2D, F), c.generateMipmap(c.TEXTURE_2D), c.uniform1i(B.uScene, 0), c.uniform2f(B.uResolution, v.width, v.height), c.uniform1f(B.uDpr, v.width / P), c.uniform1f(B.uUnit, Rt), c.uniform1f(B.uSettle, Gt), c.uniform1f(B.uBloom, M.bloom), c.uniform1f(B.uPageLight, ta), c.uniform1f(B.uTime, Ct), c.uniform1f(
      B.uFinish,
      M.ending === "logo" ? Math.max(0, Math.min(1, (tt - 1.05) / (dn - 1.05))) : Math.max(0, Math.min(1, (tt - 2.8) / (ji - 2.8)))
    ), c.drawArrays(c.TRIANGLES, 0, 3);
  }, _ = async () => {
    const x = JSON.stringify([
      M.logo,
      M.mark,
      M.text,
      M.logoSize,
      M.logoScale,
      M.fontSize,
      M.fontFamily,
      M.fontWeight,
      M.fontStretch,
      M.letterSpacing,
      M.markGap,
      M.logoColor,
      M.logoRelief,
      M.textColor,
      K
    ]);
    if (x === gl) return;
    gl = x;
    const dt = ++Dt, tt = { ...M }, Ct = tt.mark === "logo" ? tt.logo : tt.mark, [Gt, Rt] = await Promise.all([
      Sh(tt.logo),
      Ct === tt.logo ? null : Sh(Ct),
      document.fonts?.load(Bo(tt), tt.text || "x").catch(() => {
      })
    ]);
    if (tl || dt !== Dt) return;
    const yt = Ct === tt.logo ? Gt : Rt, Tt = JSON.stringify([
      tt.logo,
      tt.logoSize,
      tt.logoScale,
      tt.logoColor,
      tt.logoRelief,
      K
    ]), Zl = R?.key === Tt ? R.raster : Qg(Gt, tt, K);
    R = { key: Tt, raster: Zl };
    const sl = Zg(Ct ? yt : null, tt, K);
    Kt(_t, Zl.canvas), Kt(ft, sl.canvas), kt = sl.box, Mt = sl.contentWidth, Lt || (Lt = !0, O = 0, A?.()), r(), q();
  }, G = (x) => {
    Yt = 0;
    const dt = O ? Math.min(0.05, (x - O) / 1e3) : 0;
    O = x;
    const tt = Q && V && !Bt?.matches && Lt;
    if (tt) {
      Y += dt * M.speed;
      const Gt = M.delay * M.speed + (M.ending === "logo" ? dn : ji) + M.loopDelay;
      M.loop && Y >= Gt && (Y %= Gt);
    }
    r();
    const Ct = M.delay * M.speed + (M.ending === "logo" ? dn : ji);
    tt && (M.loop || Y < Ct) ? q() : O = 0;
  };
  function q() {
    !Yt && !tl && (Yt = requestAnimationFrame(G));
  }
  const ut = () => {
    const x = getComputedStyle(v);
    P = Math.max(1, Number.parseFloat(x.width) || v.clientWidth), I = Math.max(1, Number.parseFloat(x.height) || v.clientHeight);
    const dt = Math.min(window.devicePixelRatio || 1, M.maxDpr);
    v.width = Math.max(1, Math.round(P * dt)), v.height = Math.max(1, Math.round(I * dt)), dt !== K && (K = dt, _()), r(), q();
  }, rt = new ResizeObserver(ut);
  rt.observe(v);
  const ht = new IntersectionObserver(([x]) => {
    V = x?.isIntersecting ?? !0, O = 0, V && q();
  });
  ht.observe(v);
  const L = () => {
    O = 0, q();
  };
  return Bt?.addEventListener?.("change", L), ut(), _(), {
    update(x) {
      const dt = Q;
      M = x, Q = !x.paused, !dt && Q && (O = 0), ut(), _();
    },
    replay() {
      Y = 0, O = 0, r(), q();
    },
    seek(x) {
      Y = Number.isFinite(x) ? Math.max(0, Math.min(3600, x)) : 0, O = 0, r();
    },
    pause() {
      Q = !1, O = 0;
    },
    play() {
      Q = !0, O = 0, q();
    },
    dispose() {
      tl = !0, R = null, cancelAnimationFrame(Yt), rt.disconnect(), ht.disconnect(), Bt?.removeEventListener?.("change", L), c.deleteTexture(_t), c.deleteTexture(ft), c.deleteTexture(F), c.deleteFramebuffer(lt), c.deleteBuffer(D), c.deleteVertexArray(b), c.deleteProgram(Z), c.deleteProgram($);
    }
  };
}
function _h(v, E = 0, A) {
  const c = Number.isFinite(v) && v > 0 ? v : 1 / 0, N = Number.isFinite(E) && E > 0 && E < c ? E : 0, H = A !== void 0 && Number.isFinite(A) && A > N ? Math.min(A, c) : c;
  return { from: N, to: H };
}
function Jg(v, E, A, c) {
  const { from: N, to: H } = _h(E, A, c), Z = Number.isFinite(v) ? Math.max(0, v) : 0;
  return Number.isFinite(H) ? N + Z % (H - N) : N + Z;
}
const Fg = Hl.forwardRef(
  function({
    height: E,
    backgroundImage: A,
    backgroundVideo: c,
    backgroundVideoStart: N = 0,
    backgroundVideoEnd: H,
    backgroundX: Z = 0,
    backgroundY: $ = 0,
    backgroundScale: B = 1,
    backgroundTint: st = "#000000",
    backgroundTintOpacity: z = 0,
    className: b = "",
    style: D,
    "aria-label": gt,
    ..._t
  }, ft) {
    const F = Hl.useRef(null), lt = Hl.useRef(null), et = Hl.useRef(null), [cl, Ft] = Hl.useState(!1), [Kt, M] = Hl.useState(!1), K = Xg[_t.theme === "light" ? "light" : "dark"], P = !!(A || c), I = jg({
      ...bh,
      ...K,
      ..._t,
      ...P ? { tile: !1 } : {}
    }), kt = JSON.stringify(I), Mt = Hl.useRef(I);
    Mt.current = I;
    const Lt = Hl.useRef({ start: N, end: H });
    Lt.current = { start: N, end: H };
    const tl = N > 0 || H !== void 0, gl = () => {
      const O = lt.current;
      !O || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || O.play().catch(() => {
      });
    }, Dt = (O) => {
      const Q = lt.current;
      if (!Q) return;
      const { start: V, end: Yt } = Lt.current, Bt = Jg(O, Q.duration, V, Yt);
      Math.abs(Q.currentTime - Bt) > 1e-3 && (Q.currentTime = Bt);
    };
    Hl.useImperativeHandle(
      ft,
      () => ({
        replay: () => {
          et.current?.replay(), Dt(0);
        },
        seek: (O) => {
          et.current?.seek(O * Mt.current.speed), Dt(Number.isFinite(O) ? Math.max(0, O) : 0);
        },
        pause: () => {
          et.current?.pause(), lt.current?.pause();
        },
        play: () => {
          et.current?.play(), gl();
        }
      }),
      []
    ), Hl.useEffect(() => {
      const O = lt.current;
      if (!O) return;
      const Q = window.matchMedia?.("(prefers-reduced-motion: reduce)"), V = () => I.paused || Q?.matches ? O.pause() : gl();
      return V(), Q?.addEventListener?.("change", V), () => Q?.removeEventListener?.("change", V);
    }, [I.paused, c]), Hl.useEffect(() => {
      const O = lt.current;
      if (!O || !tl) return;
      let Q = 0;
      const V = () => {
        const { from: r, to: _ } = _h(O.duration, N, H);
        (O.ended || O.currentTime >= _ || O.currentTime < r - 0.05) && (O.currentTime = r, O.paused && !Mt.current.paused && gl());
      }, Yt = () => {
        V(), Q = requestAnimationFrame(Yt);
      }, Bt = () => {
        cancelAnimationFrame(Q), Q = requestAnimationFrame(Yt);
      }, El = () => cancelAnimationFrame(Q);
      return O.addEventListener("loadedmetadata", V), O.addEventListener("ended", V), O.addEventListener("play", Bt), O.addEventListener("pause", El), O.readyState >= 1 && V(), O.paused || Bt(), () => {
        El(), O.removeEventListener("loadedmetadata", V), O.removeEventListener("ended", V), O.removeEventListener("play", Bt), O.removeEventListener("pause", El);
      };
    }, [c, tl, N, H]), Hl.useEffect(() => {
      if (!F.current) return;
      let O = null;
      try {
        O = Kg(
          F.current,
          Mt.current,
          () => Ft(!0)
        );
      } catch {
        O = null;
      }
      return O || M(!0), et.current = O, () => {
        O?.dispose(), et.current = null;
      };
    }, []), Hl.useLayoutEffect(() => et.current?.update(Mt.current), [kt]);
    const R = I.mark === "logo" ? I.logo : I.mark, Y = `translate(${Math.max(-100, Math.min(100, Z))}%, ${Math.max(-100, Math.min(100, $))}%) scale(${Math.max(1, Math.min(3, B))})`;
    return /* @__PURE__ */ $l.jsxs(
      "div",
      {
        className: `liquid-glass-logo ${b}`.trim(),
        style: {
          height: E,
          background: I.background,
          ...D
        },
        role: "img",
        "aria-label": gt ?? (I.ending === "logo" ? "Logo" : I.text),
        "data-liquid-glass-ready": cl || void 0,
        children: [
          c ? /* @__PURE__ */ $l.jsx(
            "video",
            {
              ref: lt,
              className: "liquid-glass-logo-background",
              "aria-hidden": "true",
              tabIndex: -1,
              src: c,
              poster: A,
              muted: !0,
              loop: !tl,
              playsInline: !0,
              preload: "auto",
              disablePictureInPicture: !0,
              disableRemotePlayback: !0,
              style: { transform: Y }
            }
          ) : A && /* @__PURE__ */ $l.jsx(
            "div",
            {
              className: "liquid-glass-logo-background",
              "aria-hidden": "true",
              style: {
                background: `url(${JSON.stringify(A)}) center / cover no-repeat`,
                transform: Y
              }
            }
          ),
          P && /* @__PURE__ */ $l.jsx(
            "div",
            {
              className: "liquid-glass-logo-background",
              "aria-hidden": "true",
              style: {
                backgroundColor: st,
                opacity: Math.max(0, Math.min(1, z))
              }
            }
          ),
          /* @__PURE__ */ $l.jsx("canvas", { ref: F, "aria-hidden": "true" }),
          Kt && /* @__PURE__ */ $l.jsx(
            "span",
            {
              className: "liquid-glass-logo-fallback",
              "aria-hidden": "true",
              style: {
                color: I.textColor,
                fontFamily: I.fontFamily,
                fontWeight: I.fontWeight,
                fontSize: I.fontSize,
                letterSpacing: `${I.letterSpacing}em`,
                gap: `${I.markGap}em`
              },
              children: I.ending === "logo" ? /* @__PURE__ */ $l.jsx(
                "img",
                {
                  src: I.logo,
                  alt: "",
                  style: {
                    width: I.logoSize * I.logoScale * I.finalLogoScale,
                    height: I.logoSize * I.logoScale * I.finalLogoScale,
                    maxWidth: "80%",
                    maxHeight: "80%",
                    objectFit: "contain"
                  }
                }
              ) : /* @__PURE__ */ $l.jsxs($l.Fragment, { children: [
                R && /* @__PURE__ */ $l.jsx("img", { src: R, alt: "" }),
                I.text
              ] })
            }
          )
        ]
      }
    );
  }
), hn = document.querySelector("#intro-layer"), Qi = document.querySelector("#intro-mount"), Zi = document.querySelector("#app-shell"), Vi = document.querySelector("#header-logo"), Ki = document.querySelector("#header-wordmark"), kg = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (hn && Qi && Zi && Vi && Ki)
  if (kg)
    hn.hidden = !0, Zi.classList.add("intro-complete");
  else {
    Vi.style.visibility = "hidden", Ki.style.visibility = "hidden";
    const v = Rg.createRoot(Qi);
    v.render(/* @__PURE__ */ $l.jsx(Fg, { logo: "/omni-logo.png", ending: "logo", theme: "light", logoColor: "original", background: "#000000", style: { height: 480 }, "aria-label": "SendSpan logo" })), hn.hidden = !1, hn.classList.add("playing"), window.setTimeout(async () => {
      Zi.classList.add("intro-emerging");
      const E = Qi.getBoundingClientRect(), A = Vi.getBoundingClientRect(), c = A.left - E.left, N = A.top - E.top, H = A.width / E.width;
      try {
        await Qi.animate([{ transform: "translate(0, 0) scale(1)" }, { transform: `translate(${c}px, ${N}px) scale(${H})` }], { duration: 650, easing: "cubic-bezier(.22,.7,.22,1)", fill: "forwards" }).finished;
      } catch {
      }
      Zi.classList.add("intro-complete"), Ki.classList.add("type-in"), Vi.style.visibility = "", Ki.style.visibility = "", hn.hidden = !0, v.unmount();
    }, 1800);
  }
