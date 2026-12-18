import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon'

/**
 * Accessible custom select (WAI-ARIA listbox pattern).
 * The panel is portalled to <body> so it is never clipped by rounded/overflow-hidden parents.
 *
 * options: [{ value, label, icon?, hint?, count? }]
 */
export default function Select({ label, value, onChange, options, placeholder, placeholderIcon = 'grid' }) {
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const [pos, setPos] = useState(null)
  const btn = useRef(null)
  const panel = useRef(null)
  const id = useId()
  const all = [{ value: '', label: placeholder, icon: placeholderIcon }, ...options]
  const current = all.find((o) => o.value === value) || all[0]

  const place = () => {
    const r = btn.current?.getBoundingClientRect()
    if (!r) return
    // Close once the trigger scrolls under the sticky header or off screen.
    const header = document.querySelector('.header')?.getBoundingClientRect().bottom || 0
    if (r.top < header || r.top > window.innerHeight) { setOpen(false); return }
    const width = Math.min(Math.max(r.width, 290), window.innerWidth - 16)
    const left = Math.min(Math.max(8, r.left), window.innerWidth - width - 8)
    const bar = document.querySelector('.mbar')
    const barH = bar && getComputedStyle(bar).display !== 'none' ? bar.offsetHeight : 0
    const below = window.innerHeight - barH - r.bottom
    const up = below < 320 && r.top > below
    setPos({ left, width, top: up ? undefined : r.bottom + 8, bottom: up ? window.innerHeight - r.top + 8 : undefined, maxHeight: Math.min(360, (up ? r.top : below) - 24) })
  }

  useLayoutEffect(() => { if (open) place() }, [open])

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (!panel.current?.contains(e.target) && !btn.current?.contains(e.target)) setOpen(false)
    }
    const onMove = () => place()
    document.addEventListener('pointerdown', onDoc)
    window.addEventListener('scroll', onMove, true)
    window.addEventListener('resize', onMove)
    return () => {
      document.removeEventListener('pointerdown', onDoc)
      window.removeEventListener('scroll', onMove, true)
      window.removeEventListener('resize', onMove)
    }
  }, [open])

  // Keep the highlighted option in view.
  useEffect(() => {
    if (open) panel.current?.querySelector(`[data-i="${hi}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [hi, open])

  const openList = () => {
    setHi(Math.max(0, all.findIndex((o) => o.value === value)))
    setOpen(true)
  }
  const choose = (o) => {
    if (o.disabled) return
    onChange(o.value)
    setOpen(false)
    btn.current?.focus()
  }
  const move = (dir) => {
    let i = hi
    for (let n = 0; n < all.length; n++) {
      i = (i + dir + all.length) % all.length
      if (!all[i].disabled) break
    }
    setHi(i)
  }

  const onKey = (e) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList() }
      return
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1) }
    else if (e.key === 'Home') { e.preventDefault(); setHi(0) }
    else if (e.key === 'End') { e.preventDefault(); setHi(all.length - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(all[hi]) }
    else if (e.key === 'Escape' || e.key === 'Tab') { setOpen(false) }
    else if (e.key.length === 1) {
      const k = e.key.toLowerCase()
      const i = all.findIndex((o, j) => j > hi && o.label.toLowerCase().startsWith(k))
      const j = i >= 0 ? i : all.findIndex((o) => o.label.toLowerCase().startsWith(k))
      if (j >= 0) setHi(j)
    }
  }

  return (
    <div className={`sel ${open ? 'is-open' : ''}`}>
      <button
        ref={btn}
        type="button"
        className="sel__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${hi}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
      >
        <span className="sel__label">{label}</span>
        <span className={`sel__value ${value ? '' : 'is-placeholder'}`}>{current.label}</span>
        <Icon name="down" size={16} className="sel__chev" />
      </button>

      {open && pos && createPortal(
        <ul
          ref={panel}
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          className={`sel__panel ${pos.bottom != null ? 'is-up' : ''}`}
          style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxHeight }}
        >
          {all.map((o, i) => {
            const selected = o.value === value
            return (
              <li
                key={o.value || 'all'}
                id={`${id}-${i}`}
                data-i={i}
                role="option"
                aria-selected={selected}
                aria-disabled={o.disabled || undefined}
                className={`sel__opt ${i === hi ? 'is-hi' : ''} ${selected ? 'is-sel' : ''} ${o.disabled ? 'is-off' : ''} ${i === 0 ? 'is-first' : ''}`}
                onPointerEnter={() => setHi(i)}
                onClick={() => choose(o)}
              >
                <span className="sel__ico"><Icon name={o.icon || 'grid'} size={15} /></span>
                <span className="sel__txt">
                  {o.label}
                  {o.hint && <small>{o.hint}</small>}
                </span>
                {o.count != null && <span className="sel__count">{o.count}</span>}
                <Icon name="check" size={15} className="sel__check" />
              </li>
            )
          })}
        </ul>,
        document.body,
      )}
    </div>
  )
}
