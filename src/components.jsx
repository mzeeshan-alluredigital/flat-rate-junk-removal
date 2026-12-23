import React, {
  Children,
  cloneElement,
  isValidElement,
  useState,
  useEffect,
  useRef,
  useCallback,
  createContext,
  useContext,
} from "react";

// Preserve the approved semantic markup while shared components own interaction state.
export const has = (node, name) =>
  node.props?.className?.split(/\s+/).includes(name);
export function rewrite(children, visit) {
  return Children.map(children, (child) => {
    if (!isValidElement(child) || typeof child.type !== "string") return child;
    const next =
      child.props.children === undefined
        ? child
        : cloneElement(child, {}, rewrite(child.props.children, visit));
    return visit(next) || next;
  });
}
const label = (node) =>
  Children.toArray(node.props.children)
    .map((c) => (typeof c === "string" ? c : isValidElement(c) ? label(c) : ""))
    .join("");
const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12h16m-6-6 6 6-6 6" />
  </svg>
);
const groups = [
  [
    "Residential Junk Removal",
    [
      ["Appliance Removal", "appliance-removal"],
      ["Refrigerator Removal", "refrigerator-removal"],
      ["Furniture Removal", "furniture-removal"],
      ["Mattress Disposal", "mattress-disposal"],
      ["Carpet Removal", "carpet-removal"],
      ["Electronics Recycling", "electronics-recycling"],
      ["Hot Tub Removal", "hot-tub-removal"],
      ["TV Removal", "tv-removal"],
    ],
  ],
  [
    "Office Junk Removal",
    [
      ["Computer Recycling", "computer-recycling"],
      ["Printer Recycling", "printer-recycling"],
      ["Monitor Recycling", "monitor-recycling"],
      ["Office Cleanouts", "office-cleanouts"],
    ],
  ],
  [
    "General Junk Removal",
    [
      ["Estate Cleanout", "estate-cleanout"],
      ["Yard Waste Removal", "yard-waste-removal"],
      ["Tire Recycling", "tire-recycling"],
      ["Construction Clean Up", "construction-clean-up"],
      ["Scrap Metal Recycling", "scrap-metal-recycling"],
      ["Dumpster Rental", "dumpster-rental"],
      ["ATM Removal", "atm-removal"],
    ],
  ],
];
export function ServiceLinks({ mobile }) {
  const Title = mobile ? "h3" : "h2";
  return groups.map(([title, items], i) => (
    <div className="service-menu-group" key={title}>
      <Title>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {i === 0 ? (
            <path d="m3 10 9-7 9 7v11H3Z M9 21v-8h6v8" />
          ) : i === 1 ? (
            <>
              <rect x="4" y="5" width="16" height="16" rx="2" />
              <path d="M8 5V3h8v2M8 10h8M8 14h8M8 18h8" />
            </>
          ) : (
            <path d="M3 7h18M5 7l1 14h12l1-14M9 7V3h6v4M10 11v6m4-6v6" />
          )}
        </svg>
        {title}
      </Title>
      {items.map(([name, slug]) => (
        <a
          key={slug}
          href={
            (i === 0 || ["computer-recycling", "printer-recycling", "monitor-recycling", "office-cleanouts", "estate-cleanout", "yard-waste-removal", "tire-recycling", "construction-clean-up", "scrap-metal-recycling", "dumpster-rental", "atm-removal"].includes(slug)) ? `/${slug}/` : `https://flatrate-junkremoval.com/${slug}/`
          }
        >
          <span>{name}</span>
          <Arrow />
        </a>
      ))}
    </div>
  ));
}
export function ServiceFeature({ serviceArea = "We Proudly Serve All of New York City" }) {
  return (
    <aside className="service-menu-feature">
      <span className="menu-feature-label">
        {serviceArea}
      </span>
      <h3>
        Flat Rate
        <br />
        Junk Removal
      </h3>
      <p>We make junk removal simple, fast and affordable.</p>
      <a className="menu-feature-quote" href="#get-a-quote">
        Get a Free Quote <Arrow />
      </a>
      <a className="menu-feature-call" href="tel:18002995865">
        Call (800) 299-5865
      </a>
    </aside>
  );
}
export function ServiceMarquee() {
  const items = [
    ["Residential Junk Removal", "house.svg"],
    ["Office Junk Removal", "workplace.svg"],
    ["Furniture Removal", "furnitures.svg"],
    ["Appliance Removal", "home-appliance-icon.svg"],
    ["Estate Cleanouts", "estate-planning.svg"],
    ["Construction Cleanup", "transport.svg"],
  ];
  return [0, 1].map((i) => (
    <div
      key={i}
      className="marquee-group"
      aria-hidden={i === 1 ? true : undefined}
    >
      {items.map(([name, icon]) => (
        <span className="marquee-item" key={name}>
          <img
            src={`https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/${icon}`}
            alt=""
          />
          {name}
        </span>
      ))}
    </div>
  ));
}

function useReducedMotion() {
  const [reduced, set] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => set(mq.matches);
    change();
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  return reduced;
}
function useVisibility(ref) {
  const [visible, set] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), {
      threshold: 0.1,
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}
function useAutoplay(ref, callback, delay) {
  const reduced = useReducedMotion(),
    visible = useVisibility(ref),
    latest = useRef(callback);
  latest.current = callback;
  const [paused, setPaused] = useState(false),
    [pageHidden, setHidden] = useState(false);
  useEffect(() => {
    const change = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  useEffect(() => {
    if (reduced || !visible || paused || pageHidden) return;
    const timer = setInterval(() => latest.current(), delay);
    return () => clearInterval(timer);
  }, [reduced, visible, paused, pageHidden, delay]);
  return {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
    },
    onTouchStart: () => setPaused(true),
    onTouchEnd: () => setPaused(false),
  };
}

export function Header({ children, currentPage, pricingHref = "/pricing/" }) {
  const panelRef = useRef(null),
    ref = useRef(null),
    lastFocus = useRef(null),
    timer = useRef(null);
  const [mobile, setMobile] = useState(false),
    [services, setServices] = useState(false),
    [sticky, setSticky] = useState(false);
  const reduced = useReducedMotion();
  const close = () => {
    setMobile(false);
    lastFocus.current?.focus();
  };
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    if (mobile) panelRef.current?.querySelector(".menu-close")?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);
  useEffect(() => {
    let frame;
    const measure = () => {
      const h = ref.current,
        u = h?.querySelector(".utility");
      if (!h) return;
      h.style.setProperty("--utility-offset", `${u?.offsetHeight || 0}px`);
      document.body.style.setProperty(
        "--skyline-nav-height",
        `${h.offsetHeight - (u?.offsetHeight || 0)}px`,
      );
      document.body.style.setProperty("--cinema-header", `${h.offsetHeight}px`);
    };
    const scroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setSticky((v) => window.scrollY > (v ? 50 : 100)),
      );
    };
    measure();
    scroll();
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", measure);
    const outside = (e) => {
      if (!e.target.closest(".services-nav")) setServices(false);
    };
    document.addEventListener("click", outside);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timer.current);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", measure);
      document.removeEventListener("click", outside);
    };
  }, []);
  const keydown = (e) => {
    if (e.key === "Escape") {
      if (mobile) close();
      if (services) {
        setServices(false);
        ref.current.querySelector(".services-toggle")?.focus();
      }
    }
    if (e.key === "Tab" && mobile) {
      const items = [
        ...panelRef.current.querySelectorAll("a,button,summary"),
      ].filter((n) => n.getClientRects().length);
      if (e.shiftKey && document.activeElement === items[0]) {
        e.preventDefault();
        items.at(-1)?.focus();
      } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
        e.preventDefault();
        items[0]?.focus();
      }
    }
  };
  return rewrite(children, (n) => {
    if (n.type === "a" && label(n).trim() === "Pricing")
      return cloneElement(n, { href: pricingHref, "aria-current": currentPage === "pricing" ? "page" : undefined });
    if (n.type === "a" && label(n).trim() === "Blog")
      return cloneElement(n, { href: "/blog/", "aria-current": currentPage === "blog" ? "page" : undefined });
    if (n.type === "a" && label(n).trim() === "Contact Us")
      return cloneElement(n, {
        href: "/contact-and-support/",
        "aria-current": currentPage === "contact" ? "page" : undefined,
      });
    if (n.type === "a" && label(n).trim() === "Areas We Serve")
      return cloneElement(n, {
        href: "/areas-we-serve/",
        "aria-current": currentPage === "areas" ? "page" : undefined,
      });
    if (has(n, "site-header"))
      return cloneElement(n, {
        ref,
        className: n.props.className + (sticky ? " is-sticky" : ""),
        onKeyDown: keydown,
      });
    if (has(n, "menu-toggle"))
      return cloneElement(n, {
        "aria-expanded": mobile,
        onClick: () => {
          lastFocus.current = document.activeElement;
          setMobile(true);
        },
      });
    if (has(n, "mobile-menu"))
      return cloneElement(n, {
        ref: panelRef,
        onKeyDown: keydown,
        inert: !mobile,
        className: n.props.className + (mobile ? " open" : ""),
        onClick: (e) => {
          if (e.target.closest("a")) close();
        },
      });
    if (has(n, "menu-backdrop"))
      return cloneElement(n, { hidden: !mobile, onClick: close });
    if (has(n, "menu-close")) return cloneElement(n, { onClick: close });
    if (has(n, "services-nav"))
      return cloneElement(n, {
        className: n.props.className + (services ? " open" : ""),
        onMouseEnter: () => {
          clearTimeout(timer.current);
          if (matchMedia("(hover:hover)").matches) setServices(true);
        },
        onMouseLeave: (e) => {
          const el = e.currentTarget;
          timer.current = setTimeout(() => {
            if (!el.contains(document.activeElement)) setServices(false);
          }, 180);
        },
        onBlur: (e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setServices(false);
        },
      });
    if (has(n, "services-toggle"))
      return cloneElement(n, {
        "aria-expanded": services,
        onClick: () => setServices((v) => !v),
        onKeyDown: (e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setServices(true);
            requestAnimationFrame(() =>
              ref.current.querySelector("#services-menu a")?.focus(),
            );
          }
        },
      });
    if (n.props.id === "services-menu")
      return cloneElement(n, {
        inert: !services,
        onClick: (e) => {
          if (e.target.closest("a")) setServices(false);
        },
      });
  });
}
export function BackToTop({ children }) {
  const [visible, set] = useState(false),
    reduced = useReducedMotion();
  useEffect(() => {
    const update = () => set(scrollY >= 350);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return cloneElement(Children.only(children), {
    hidden: !visible,
    onClick: () =>
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }),
  });
}

export function Gallery({ children }) {
  const ref = useRef(null),
    track = useRef(null),
    touch = useRef(null),
    lock = useRef(false),
    resetTimer = useRef(null);
  const [index, setIndex] = useState(0),
    [step, setStep] = useState(0),
    [animate, setAnimate] = useState(true),
    [announcement, setAnnouncement] = useState("");
  const reduced = useReducedMotion();
  let count = 0;
  rewrite(children, (n) => {
    if (has(n, "truck-photo-track")) count = Children.count(n.props.children);
  });
  const move = useCallback(
    (dir, manual = true) => {
      if (lock.current || !count) return;
      lock.current = true;
      const advance = () => {
        setAnimate(!reduced);
        setIndex((v) => v + dir);
      };
      if (dir < 0 && index === 0) {
        setAnimate(false);
        setIndex(count);
        requestAnimationFrame(() => requestAnimationFrame(advance));
      } else advance();
      if (manual)
        setAnnouncement(
          `Truck photo ${((((index + dir) % count) + count) % count) + 1} of ${count}`,
        );
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(
        () => {
          setIndex((v) => ((v % count) + count) % count);
          setAnimate(false);
          lock.current = false;
        },
        reduced ? 0 : 1480,
      );
    },
    [count, index, reduced],
  );
  const pause = useAutoplay(ref, () => move(1, false), 4500);
  useEffect(() => {
    const measure = () => {
      const first = track.current?.firstElementChild;
      if (first)
        setStep(
          first.getBoundingClientRect().width +
            (parseFloat(getComputedStyle(track.current).gap) || 0),
        );
    };
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    measure();
    return () => {
      ro.disconnect();
      clearTimeout(resetTimer.current);
    };
  }, []);
  return rewrite(children, (n) => {
    if (has(n, "truck-carousel")) return cloneElement(n, { ref, ...pause });
    if (has(n, "truck-photo-track")) {
      const originals = Children.toArray(n.props.children);
      return cloneElement(
        n,
        {
          ref: track,
          style: {
            ...n.props.style,
            transform: `translateX(${-index * step}px)`,
            transition:
              animate && !reduced
                ? "transform 1400ms cubic-bezier(.22,.61,.36,1)"
                : "none",
          },
        },
        ...originals,
        ...originals.map((slide, i) =>
          cloneElement(
            slide,
            { key: `clone-${i}`, "aria-hidden": true, role: undefined },
            rewrite(slide.props.children, (img) =>
              img.type === "img" ? cloneElement(img, { alt: "" }) : undefined,
            ),
          ),
        ),
      );
    }
    if (has(n, "carousel-prev"))
      return cloneElement(n, { onClick: () => move(-1) });
    if (has(n, "carousel-next"))
      return cloneElement(n, { onClick: () => move(1) });
    if (has(n, "carousel-status")) return cloneElement(n, {}, announcement);
    if (has(n, "carousel-viewport"))
      return cloneElement(n, {
        onKeyDown: (e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        },
        onTouchStart: (e) => {
          touch.current = e.touches[0].clientX;
        },
        onTouchEnd: (e) => {
          if (
            touch.current !== null &&
            Math.abs(e.changedTouches[0].clientX - touch.current) > 40
          )
            move(e.changedTouches[0].clientX < touch.current ? 1 : -1);
          touch.current = null;
        },
      });
  });
}

export function ServicesSlider({ children }) {
  const root = useRef(null),
    viewport = useRef(null),
    positionsRef = useRef([0]),
    currentRef = useRef(0);
  const [positions, setPositions] = useState([0]),
    [current, setCurrent] = useState(0),
    [announcement, setAnnouncement] = useState("");
  const reduced = useReducedMotion();
  const go = (target, manual = false) => {
    const p = positionsRef.current,
      i = (target + p.length) % p.length;
    viewport.current?.scrollTo({
      left: p[i],
      behavior: reduced ? "instant" : "smooth",
    });
    if (manual)
      setAnnouncement(
        `Showing ${viewport.current?.children[i]?.querySelector("h3")?.textContent || "services"}`,
      );
  };
  const pause = useAutoplay(root, () => go(currentRef.current + 1), 6500);
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const update = () => {
      let best = 0;
      positionsRef.current.forEach((x, i) => {
        if (
          Math.abs(x - el.scrollLeft) <
          Math.abs(positionsRef.current[best] - el.scrollLeft)
        )
          best = i;
      });
      currentRef.current = best;
      setCurrent(best);
    };
    const measure = () => {
      const first = el.firstElementChild;
      if (!first) return;
      const step =
          first.getBoundingClientRect().width +
          parseFloat(getComputedStyle(el).gap),
        max = Math.max(0, el.scrollWidth - el.clientWidth),
        p = [];
      if (step > 0) for (let x = 0; x < max - 2; x += step) p.push(x);
      p.push(max);
      positionsRef.current = p;
      setPositions(p);
      update();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    measure();
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);
  return rewrite(children, (n) => {
    if (has(n, "home-service-slider"))
      return cloneElement(n, { ref: root, ...pause });
    if (has(n, "service-slider-viewport"))
      return cloneElement(n, {
        ref: viewport,
        onKeyDown: (e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            go(current + (e.key === "ArrowRight" ? 1 : -1), true);
          }
        },
      });
    if (has(n, "service-slider-prev"))
      return cloneElement(n, { onClick: () => go(current - 1, true) });
    if (has(n, "service-slider-next"))
      return cloneElement(n, { onClick: () => go(current + 1, true) });
    if (has(n, "service-slider-pagination"))
      return cloneElement(
        n,
        {},
        positions.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show services group ${i + 1}`}
            aria-current={current === i}
            onClick={() => go(i, true)}
          />
        )),
      );
    if (has(n, "service-slider-status"))
      return cloneElement(n, {}, announcement);
  });
}
export function ServiceTabs({ children }) {
  const [current, setCurrent] = useState(0);
  let tab = 0,
    panel = 0;
  return rewrite(children, (n) => {
    if (n.props.role === "tab") {
      const i = tab++;
      return cloneElement(n, {
        "aria-selected": i === current,
        tabIndex: i === current ? 0 : -1,
        onClick: () => setCurrent(i),
        onKeyDown: (e) => {
          let next;
          if (["ArrowRight", "ArrowDown"].includes(e.key)) next = (i + 1) % 6;
          if (["ArrowLeft", "ArrowUp"].includes(e.key)) next = (i + 5) % 6;
          if (e.key === "Home") next = 0;
          if (e.key === "End") next = 5;
          if (next !== undefined) {
            e.preventDefault();
            setCurrent(next);
            e.currentTarget.parentElement
              .querySelectorAll('[role="tab"]')
              [next]?.focus();
          }
        },
      });
    }
    if (n.props.role === "tabpanel")
      return cloneElement(n, { hidden: panel++ !== current });
  });
}
export function Testimonials({ children }) {
  const [current, setCurrent] = useState(0),
    touch = useRef(null);
  let slide = 0,
    dot = 0;
  const go = (i) => setCurrent((i + 3) % 3);
  return rewrite(children, (n) => {
    if (has(n, "review-slide"))
      return cloneElement(n, { hidden: slide++ !== current });
    if (has(n, "review-dots"))
      return cloneElement(
        n,
        {},
        Children.map(n.props.children, (d) => {
          if (!isValidElement(d)) return d;
          const i = dot++;
          return cloneElement(d, {
            "aria-current": i === current,
            onClick: () => go(i),
          });
        }),
      );
    if (has(n, "review-count"))
      return cloneElement(
        n,
        {},
        `${String(current + 1).padStart(2, "0")} / 03`,
      );
    if (has(n, "review-announcement"))
      return cloneElement(n, {}, `Testimonial ${current + 1} of 3`);
    if (has(n, "review-prev"))
      return cloneElement(n, { onClick: () => go(current - 1) });
    if (has(n, "review-next"))
      return cloneElement(n, { onClick: () => go(current + 1) });
    if (has(n, "reviews-carousel"))
      return cloneElement(n, {
        onKeyDown: (e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            go(current + (e.key === "ArrowRight" ? 1 : -1));
          }
        },
        onTouchStart: (e) => {
          touch.current = e.touches[0].clientX;
        },
        onTouchEnd: (e) => {
          const delta = e.changedTouches[0].clientX - touch.current;
          if (touch.current !== null && Math.abs(delta) > 45)
            go(current + (delta < 0 ? 1 : -1));
          touch.current = null;
        },
      });
  });
}
export function Pricing({ children }) {
  const [category, setCategory] = useState("items-tab"),
    [query, setQuery] = useState(""),
    [bag, setBag] = useState("180"),
    [bagLabel, setBagLabel] = useState("");
  let visible = 0;
  rewrite(children, (n) => {
    if (
      has(n, "price-row") &&
      n.props["data-item"].includes(
        query
          .trim()
          .toLowerCase()
          .replace(/fridge/g, "refrigerator"),
      )
    )
      visible++;
  });
  return rewrite(children, (n) => {
    if (n.props.role === "tab")
      return cloneElement(n, {
        "aria-selected": n.props.id === category,
        tabIndex: n.props.id === category ? 0 : -1,
        onClick: () => setCategory(n.props.id),
        onKeyDown: (e) => {
          if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            const id =
              e.key === "Home"
                ? "items-tab"
                : e.key === "End"
                  ? "bags-tab"
                  : category === "items-tab"
                    ? "bags-tab"
                    : "items-tab";
            setCategory(id);
            document.getElementById(id)?.focus();
          }
        },
      });
    if (n.props.role === "tabpanel")
      return cloneElement(n, {
        hidden: n.props["aria-labelledby"] !== category,
      });
    if (n.type === "input" && n.props.type === "search")
      return cloneElement(n, {
        value: query,
        defaultValue: undefined,
        onChange: (e) => setQuery(e.target.value),
      });
    if (has(n, "price-row"))
      return cloneElement(n, {
        hidden: !n.props["data-item"].includes(
          query
            .trim()
            .toLowerCase()
            .replace(/fridge/g, "refrigerator"),
        ),
      });
    if (has(n, "price-empty")) return cloneElement(n, { hidden: visible > 0 });
    if (n.props.id === "bag-quantity")
      return cloneElement(n, {
        value: bag,
        defaultValue: undefined,
        onChange: (e) => {
          setBag(e.target.value);
          setBagLabel(e.target.selectedOptions[0].textContent);
        },
      });
    if (n.props.id === "bag-price")
      return cloneElement(
        n,
        {},
        Number(bag).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        }),
      );
    if (has(n, "bag-count") && bagLabel) return cloneElement(n, {}, bagLabel);
  });
}

export function QuoteForm({ children }) {
  const ref = useRef(null),
    [step, setStep] = useState(0),
    [values, setValues] = useState({ service: [] }),
    [errors, setErrors] = useState({}),
    [draft, setDraft] = useState(""),
    [copyStatus, setCopyStatus] = useState("");
  const validate = () => {
    const error = {};
    if (step === 0 && !values.service.length)
      error.service = "Please select at least one service to continue.";
    ref.current
      .querySelectorAll(
        `[data-step="${step}"] input,[data-step="${step}"] textarea,[data-step="${step}"] select`,
      )
      .forEach((input) => {
        if (!input.checkValidity())
          error[input.name] = input.validity.valueMissing
            ? `Please enter your ${{ address: "pickup address", name: "full name", phone: "phone number", email: "email address" }[input.name] || input.name}.`
            : `Please enter a valid ${input.name}.`;
      });
    setErrors(error);
    if (Object.keys(error).length) {
      requestAnimationFrame(() =>
        ref.current.querySelector(`[name="${Object.keys(error)[0]}"]`)?.focus(),
      );
      return false;
    }
    return true;
  };
  const changeStep = (next) => {
    setStep(next);
    requestAnimationFrame(() =>
      ref.current
        .querySelector(`[data-step="${next}"] h4`)
        ?.focus({ preventScroll: true }),
    );
  };
  const change = (e) => {
    const input = e.target;
    const { name, value, checked } = input;
    if (!name) return;
    setValues((v) => ({
      ...v,
      [name]:
        name === "service"
          ? checked
            ? [...v.service, value]
            : v.service.filter((x) => x !== value)
          : value,
    }));
    setErrors((v) => {
      const next = { ...v };
      if (input.checkValidity()) delete next[input.name];
      return next;
    });
    setDraft("");
  };
  const submit = (e) => {
    e.preventDefault();
    if (step !== 2) {
      if (validate()) changeStep(step + 1);
      return;
    }
    if (!validate()) return;
    const d = [
      "Junk removal quote request",
      "",
      "Name: " + values.name,
      "Phone: " + values.phone,
      "Email: " + values.email,
      "Pickup address: " + values.address,
      "Services: " + values.service.join(", "),
      "Preferred date: " + (values.date || "Flexible"),
      "",
      "Details:",
      values.comments || "Not provided",
    ].join("\n");
    setDraft(d);
    setCopyStatus("");
    requestAnimationFrame(() =>
      ref.current.querySelector(".quote-email-draft")?.focus(),
    );
  };
  let bar = 0;
  return rewrite(children, (n) => {
    if (n.type === "form")
      return cloneElement(n, {
        ref,
        onSubmit: submit,
        onKeyDown: (e) => {
          if (
            e.key === "Enter" &&
            e.target.tagName === "INPUT" &&
            e.target.type !== "checkbox" &&
            step < 2
          ) {
            e.preventDefault();
            if (validate()) changeStep(step + 1);
          }
        },
      });
    if (has(n, "quote-step"))
      return cloneElement(n, { hidden: Number(n.props["data-step"]) !== step });
    if (has(n, "quote-step-caption"))
      return cloneElement(
        n,
        {},
        ["Services", "Pickup details", "Contact details"][step],
      );
    if (has(n, "quote-step-counter"))
      return cloneElement(n, {}, `Step ${step + 1} of 3`);
    if (has(n, "quote-step-bars"))
      return cloneElement(
        n,
        {},
        Children.map(n.props.children, (child) =>
          isValidElement(child)
            ? cloneElement(child, {
                className: bar++ <= step ? "is-current" : "",
              })
            : child,
        ),
      );
    if (has(n, "quote-step-next"))
      return cloneElement(n, {
        hidden: step === 2,
        onClick: () => {
          if (validate()) changeStep(step + 1);
        },
      });
    if (has(n, "quote-step-back"))
      return cloneElement(n, {
        hidden: step === 0,
        onClick: () => changeStep(step - 1),
      });
    if (has(n, "quote-services"))
      return cloneElement(
        n,
        {
          "aria-invalid": !!errors.service,
          "aria-describedby": errors.service
            ? "quote-error-service"
            : undefined,
        },
        n.props.children,
        errors.service && (
          <p
            className="quote-services-error"
            id="quote-error-service"
            role="alert"
          >
            {errors.service}
          </p>
        ),
      );
    if (["input", "textarea"].includes(n.type) && n.props.name) {
      const name = n.props.name;
      return cloneElement(n, {
        "aria-invalid": !!errors[name],
        "aria-describedby": errors[name] ? `quote-error-${name}` : undefined,
        ...(n.props.type === "checkbox"
          ? {
              checked: values.service.includes(n.props.value),
              defaultChecked: undefined,
            }
          : { value: values[name] || "", defaultValue: undefined }),
        onChange: change,
      });
    }
    if (n.type === "label") {
      const input = Children.toArray(n.props.children).find(
        (c) => isValidElement(c) && ["input", "textarea"].includes(c.type),
      );
      const name = input?.props.name;
      if (name && name !== "service")
        return cloneElement(
          n,
          {},
          ...Children.toArray(n.props.children),
          errors[name] ? (
            <small
              className="quote-field-error"
              id={`quote-error-${name}`}
              role="alert"
            >
              {errors[name]}
            </small>
          ) : null,
        );
    }
    if (has(n, "quote-result")) return cloneElement(n, { hidden: !draft });
    if (has(n, "quote-email-draft"))
      return cloneElement(n, {
        href: `mailto:info@flatrate-junkremoval.com?subject=${encodeURIComponent("Junk Removal Quote Request")}&body=${encodeURIComponent(draft)}`,
      });
    if (has(n, "quote-copy"))
      return cloneElement(n, {
        onClick: async () => {
          try {
            await navigator.clipboard.writeText(draft);
            setCopyStatus(
              "Copied. Paste the details into an email to info@flatrate-junkremoval.com.",
            );
          } catch {
            setCopyStatus(
              "Could not copy. Use Open email draft, or call (800) 299-5865.",
            );
          }
        },
      });
    if (has(n, "quote-copy-status")) return cloneElement(n, {}, copyStatus);
  });
}
export function BoroughMap({ children, initialBorough = "brooklyn" }) {
  const [active, setActive] = useState(initialBorough);
  let names = {};
  rewrite(children, (n) => {
    if (has(n, "borough-name")) names[n.props["data-borough"]] = label(n);
  });
  return rewrite(children, (n) => {
    const key = n.props["data-borough"];
    if (key)
      return cloneElement(n, {
        className:
          n.props.className.replace(/\s*is-active/g, "") +
          (key === active ? " is-active" : ""),
        "aria-pressed": key === active,
        onPointerEnter: () => setActive(key),
        onFocus: () => setActive(key),
        onClick: () => setActive(key),
        onKeyDown: (e) => {
          if (["Enter", " "].includes(e.key)) {
            e.preventDefault();
            setActive(key);
          }
        },
      });
    if (has(n, "borough-current")) return cloneElement(n, {}, names[active]);
    if (has(n, "borough-announcement"))
      return cloneElement(
        n,
        {},
        `Serving ${names[active]}. Call (800) 299-5865 for junk removal.`,
      );
  });
}

const VideoContext = createContext(null);
export function VideoProvider({ children }) {
  const [active, setActive] = useState(null),
    trigger = useRef(null);
  const open = (kind, el) => {
      trigger.current = el;
      setActive(kind);
    },
    close = () => {
      setActive(null);
      trigger.current?.focus();
    };
  return (
    <VideoContext.Provider value={{ active, open, close }}>
      {children}
    </VideoContext.Provider>
  );
}
export function VideoTrigger({ children }) {
  const video = useContext(VideoContext);
  const [inlinePlaying, setInlinePlaying] = useState(false);
  return rewrite(children, (n) => {
    if (has(n, "intro-video-play")) {
      if (inlinePlaying)
        return (
          <iframe
            src="https://www.youtube.com/embed/-G0r7MHgkuk?rel=0&autoplay=1"
            title="Flat Rate Junk Removal company introduction"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        );
      return cloneElement(n, { onClick: () => setInlinePlaying(true) });
    }
    if (
      has(n, "intro-watch") ||
      has(n, "intro-video-play") ||
      has(n, "office-film-open")
    )
      return cloneElement(n, {
        onClick: (e) => {
          e.preventDefault();
          video.open(
            has(n, "office-film-open") ? "office" : "intro",
            e.currentTarget,
          );
        },
      });
  });
}
function FilmDialog({ children, kind }) {
  const ref = useRef(null),
    video = useContext(VideoContext),
    open = video.active === kind;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) {
      el.showModal();
      el.querySelector("video")
        ?.play()
        .catch(() => {});
      el.querySelector("button")?.focus();
    } else {
      el.querySelector("video")?.pause();
      if (el.open) el.close();
    }
  }, [open]);
  return rewrite(children, (n) => {
    if (n.type === "dialog")
      return cloneElement(n, {
        ref,
        onCancel: (e) => {
          e.preventDefault();
          video.close();
        },
        onClose: () => {
          if (open) video.close();
        },
        onClick: (e) => {
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            video.close();
        },
      });
    if (has(n, "intro-film-close") || has(n, "office-film-close"))
      return cloneElement(n, { onClick: video.close });
    if (has(n, "intro-film-player"))
      return cloneElement(
        n,
        {},
        open ? (
          <iframe
            src="https://www.youtube.com/embed/-G0r7MHgkuk?rel=0&autoplay=1"
            title="Flat Rate Junk Removal company introduction"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : null,
      );
  });
}
export function IntroDialog(props) {
  return <FilmDialog {...props} kind="intro" />;
}
export function OfficeDialog(props) {
  return <FilmDialog {...props} kind="office" />;
}
