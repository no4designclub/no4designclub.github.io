// 「← 戻る」：見ていたページの、見ていた位置へ戻す。来た道は履歴の1件ごとに持つので、ブラウザの戻る・進むを混ぜてもずれない。
// 覚えられない環境や、知らない行き先のときは、各ページの決まった戻り先（href）へ
{
  const K = 'no4:trail', OK = /^(index|atelier|pulse-product|category-[a-z]+)\.html$|^demo\/[a-z-]+\.html$/
  const page = p => { const s = p.split('/').slice(p.includes('/demo/') ? -2 : -1).join('/'); return /\.html$/.test(s) ? s : 'index.html' }
  const here = page(location.pathname), root = location.pathname.includes('/demo/') ? '../' : ''
  const list = l => Array.isArray(l) ? l.filter(q => q && OK.test(q.u) && Number.isFinite(q.y)).slice(-20) : []
  const put = v => { try { sessionStorage.setItem(K, JSON.stringify(v)); return true } catch (_) { return false } }
  const mark = () => { try { history.replaceState({ ...(history.state || {}), no4: trail }, '') } catch (_) {} }
  let p = null; try { p = JSON.parse(sessionStorage.getItem(K)); sessionStorage.removeItem(K) } catch (_) {}
  const old = history.state && history.state.no4, mine = !old && p && p.to === here
  const trail = list(old || (mine ? p.l : [])); mark()
  if (mine && Number.isFinite(p.y)) {
    const y = p.y; window.__restoreY = y
    if (!document.getElementById('c')) { const go = () => scrollTo({ top: y, behavior: 'instant' }); history.scrollRestoration = 'manual'; addEventListener('DOMContentLoaded', go); addEventListener('load', go); if (document.readyState !== 'loading') go() }
  }
  addEventListener('hashchange', () => { if (!(history.state && history.state.no4)) mark() })
  addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return
    if (a.hasAttribute('data-back')) { const q = trail[trail.length - 1]; if (q && put({ to: q.u, l: trail.slice(0, -1), y: q.y })) { e.preventDefault(); location.href = root + q.u } return }
    const u = new URL(a.href, location.href); if (u.origin !== location.origin || !/^(http|file)/.test(u.protocol)) return
    const to = page(u.pathname); if (to === here) return
    put({ to, l: [...trail, { u: here, y: Math.round(scrollY) }] })
  })
}
