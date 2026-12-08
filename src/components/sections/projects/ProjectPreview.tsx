import type { ProjectPreview as PreviewKind } from '../../../types/portfolio'
import styles from './ProjectPreview.module.css'

/**
 * Illustrated mock-up of a project's main screen, used when a project has no screenshot.
 * Pure CSS/SVG and theme-aware — swap for a real image by setting `image` in the data file.
 */
export function ProjectPreview({ kind = 'dashboard', label }: { kind?: PreviewKind; label: string }) {
  if (kind === 'mobile') {
    return (
      <div className={styles.preview} data-kind={kind} aria-hidden="true">
        <MobileMock />
      </div>
    )
  }

  return (
    <div className={styles.preview} data-kind={kind} aria-hidden="true">
      <div className={styles.window}>
        <div className={styles.bar}>
          <span className={styles.dots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.url}>{label}</span>
        </div>
        <div className={styles.body}>
          {kind === 'dashboard' && <DashboardMock />}
          {kind === 'finance' && <FinanceMock />}
          {kind === 'store' && <StoreMock />}
          {kind === 'procurement' && <ProcurementMock />}
          {kind === 'workforce' && <WorkforceMock />}
          {kind === 'hospital' && <HospitalMock />}
          {kind === 'inventory' && <InventoryMock />}
          {kind === 'marketplace' && <MarketplaceMock />}
          {kind === 'booking' && <BookingMock />}
          {kind === 'tree' && <TreeMock />}
        </div>
      </div>
    </div>
  )
}

type Tone = 'success' | 'warning' | 'danger' | 'accent' | 'cyan'

function Pill({ tone, children }: { tone: Tone; children: string }) {
  return (
    <span className={styles.pill} data-tone={tone}>
      {children}
    </span>
  )
}

function SidebarLines() {
  return (
    <div className={styles.sidebar}>
      <span />
      <span />
      <span />
      <span />
    </div>
  )
}

/* ── Placeholder projects ── */

function DashboardMock() {
  return (
    <div className={styles.dashboard}>
      <SidebarLines />
      <div className={styles.main}>
        <div className={styles.tiles}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.rooms}>
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} data-occupied={[0, 1, 3, 4, 6, 9, 10].includes(index)} />
          ))}
        </div>
      </div>
    </div>
  )
}

function FinanceMock() {
  const bars = [42, 68, 35, 80, 56, 92, 64]
  return (
    <div className={styles.finance}>
      <div className={styles.balance}>
        <span className={styles.lineShort} />
        <span className={styles.amount} />
      </div>
      <div className={styles.chart}>
        {bars.map((height, index) => (
          <span key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className={styles.rows}>
        <span />
        <span />
      </div>
    </div>
  )
}

function StoreMock() {
  return (
    <div className={styles.store}>
      <div className={styles.banner} />
      <div className={styles.products}>
        {[0, 1, 2].map((index) => (
          <div key={index} className={styles.product}>
            <span className={styles.bottle} />
            <span className={styles.lineShort} />
            <span className={styles.price} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Purchase Request & Budget System: budget meter and approval list ── */

function ProcurementMock() {
  const requests: { code: string; width: number; status: string; tone: Tone }[] = [
    { code: 'PR-104', width: 46, status: 'Approved', tone: 'success' },
    { code: 'PR-105', width: 34, status: 'Pending', tone: 'warning' },
    { code: 'PC-021', width: 24, status: 'Approved', tone: 'success' },
    { code: 'PR-106', width: 54, status: 'Rejected', tone: 'danger' },
  ]
  return (
    <div className={styles.withSidebar}>
      <SidebarLines />
      <div className={styles.stack}>
        <div className={styles.card}>
          <div className={styles.between}>
            <span className={styles.title}>Budget · Q3</span>
            <span className={styles.figure}>72%</span>
          </div>
          <div className={styles.meter}>
            <span style={{ width: '72%' }} />
          </div>
        </div>
        <ul className={styles.table}>
          {requests.map((request) => (
            <li key={request.code}>
              <span className={styles.code}>{request.code}</span>
              <span className={styles.fill} style={{ width: `${request.width}%` }} />
              <Pill tone={request.tone}>{request.status}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── Task Assignment & Labor: dispatch board ── */

function WorkforceMock() {
  const columns: { title: string; tone: Tone; tasks: { zone: string; crew: number }[] }[] = [
    { title: 'Queued', tone: 'warning', tasks: [{ zone: 'Zone A', crew: 2 }, { zone: 'Zone C', crew: 3 }] },
    { title: 'In progress', tone: 'accent', tasks: [{ zone: 'Zone B', crew: 4 }, { zone: 'Zone A', crew: 2 }] },
    { title: 'Verified', tone: 'success', tasks: [{ zone: 'Zone D', crew: 3 }] },
  ]
  return (
    <div className={styles.board}>
      {columns.map((column) => (
        <div key={column.title} className={styles.column}>
          <div className={styles.between}>
            <span className={styles.title}>{column.title}</span>
            <span className={styles.count} data-tone={column.tone}>
              {column.tasks.length}
            </span>
          </div>
          {column.tasks.map((task, index) => (
            <div key={index} className={styles.task} data-tone={column.tone}>
              <span className={styles.lineShort} />
              <div className={styles.between}>
                <span className={styles.avatars}>
                  {Array.from({ length: task.crew }, (_, crewIndex) => (
                    <span key={crewIndex} />
                  ))}
                </span>
                <span className={styles.zone}>{task.zone}</span>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/* ── KHMS: hospital overview with vitals and patient queue ── */

function HospitalMock() {
  const stats = [
    { label: 'Patients', value: '128' },
    { label: 'Beds', value: '42' },
    { label: 'Rx today', value: '36' },
  ]
  const queue: { room: string; tone: Tone }[] = [
    { room: 'R1', tone: 'success' },
    { room: 'R3', tone: 'warning' },
    { room: 'R2', tone: 'accent' },
  ]
  return (
    <div className={styles.stack}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <span className={styles.statLabel}>{stat.label}</span>
            <span className={styles.statValue}>{stat.value}</span>
          </div>
        ))}
      </div>
      <div className={styles.split}>
        <div className={styles.card}>
          <span className={styles.title}>
            <span className={styles.cross} />
            Vitals
          </span>
          <svg className={styles.ecg} viewBox="0 0 120 40" preserveAspectRatio="none">
            <polyline points="0,24 18,24 24,24 28,14 32,32 36,6 40,28 44,24 62,24 68,24 72,16 76,30 80,8 84,26 88,24 120,24" />
          </svg>
        </div>
        <ul className={styles.queue}>
          {queue.map((patient) => (
            <li key={patient.room}>
              <span className={styles.avatar} />
              <span className={styles.lineShort} />
              <Pill tone={patient.tone}>{patient.room}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── WEMU Book: stock ledger with barcodes and a low-stock alert ── */

function InventoryMock() {
  const items: { sku: string; stock: number; low?: boolean }[] = [
    { sku: 'SKU-2041', stock: 82 },
    { sku: 'SKU-1187', stock: 64 },
    { sku: 'SKU-3302', stock: 12, low: true },
    { sku: 'SKU-0915', stock: 47 },
  ]
  return (
    <div className={styles.stack}>
      <div className={styles.between}>
        <span className={styles.title}>Stock ledger</span>
        <span className={styles.search} />
      </div>
      <ul className={styles.table}>
        {items.map((item) => (
          <li key={item.sku} data-low={item.low ?? false}>
            <span className={styles.barcode} />
            <span className={styles.code}>{item.sku}</span>
            <span className={styles.stockBar}>
              <span style={{ width: `${item.stock}%` }} />
            </span>
            {item.low ? <Pill tone="danger">Low</Pill> : <span className={styles.qty}>{item.stock * 3}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── WEMU Store: multi-store switcher and product grid ── */

function MarketplaceMock() {
  const products = [
    { shape: 'round', price: '$24' },
    { shape: 'tall', price: '$39' },
    { shape: 'wide', price: '$18' },
    { shape: 'round', price: '$52' },
  ]
  return (
    <div className={styles.stack}>
      <div className={styles.between}>
        <span className={styles.storeTabs}>
          <span data-active="true">Store A</span>
          <span>Store B</span>
          <span>Store C</span>
        </span>
        <span className={styles.cart}>
          <span>3</span>
        </span>
      </div>
      <div className={styles.grid4}>
        {products.map((product, index) => (
          <div key={index} className={styles.item}>
            <span className={styles.thumb} data-shape={product.shape} data-hue={index} />
            <span className={styles.lineShort} />
            <span className={styles.price2}>{product.price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Nancy Clinic: booking calendar and time slots ── */

function BookingMock() {
  const booked = [3, 8, 9, 15, 22, 23]
  const slots = ['09:00', '10:30', '13:00', '15:30']
  return (
    <div className={styles.booking}>
      <div className={styles.card}>
        <div className={styles.between}>
          <span className={styles.title}>October</span>
          <span className={styles.arrows}>‹ ›</span>
        </div>
        <div className={styles.calendar}>
          {Array.from({ length: 28 }, (_, day) => (
            <span key={day} data-selected={day === 16} data-booked={booked.includes(day)} />
          ))}
        </div>
      </div>
      <div className={styles.slots}>
        {slots.map((slot) => (
          <span key={slot} data-selected={slot === '10:30'}>
            {slot}
          </span>
        ))}
        <span className={styles.book}>Book</span>
      </div>
    </div>
  )
}

/* ── BST Visualizer: tree with the search path highlighted ── */

function TreeMock() {
  // [value, x, y, on the search path for 40]
  const nodes: [number, number, number, boolean][] = [
    [50, 150, 22, true],
    [30, 80, 66, true],
    [70, 220, 66, false],
    [20, 42, 112, false],
    [40, 118, 112, true],
    [60, 182, 112, false],
    [80, 258, 112, false],
  ]
  const edges: [number, number, boolean][] = [
    [0, 1, true],
    [0, 2, false],
    [1, 3, false],
    [1, 4, true],
    [2, 5, false],
    [2, 6, false],
  ]
  return (
    <div className={styles.treeMock}>
      <span className={styles.command}>
        <span>&gt;</span> search(40) <em>· 3 steps · O(log n)</em>
      </span>
      <svg className={styles.tree} viewBox="0 0 300 132">
        {edges.map(([from, to, active]) => (
          <line
            key={`${from}-${to}`}
            x1={nodes[from][1]}
            y1={nodes[from][2]}
            x2={nodes[to][1]}
            y2={nodes[to][2]}
            data-active={active}
          />
        ))}
        {nodes.map(([value, x, y, active]) => (
          <g key={value} data-active={active} data-target={value === 40}>
            <circle cx={x} cy={y} r="15" />
            <text x={x} y={y}>
              {value}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

/* ── Team Foreman: phone with camera capture and checklist ── */

function MobileMock() {
  const checks = [
    { label: 'Safety check', done: true },
    { label: 'Rebar placed', done: true },
    { label: 'Material delay', done: false },
  ]
  return (
    <>
      <span className={styles.floating} data-side="left">
        <Pill tone="warning">3 photos queued</Pill>
      </span>
      <span className={styles.floating} data-side="right">
        <Pill tone="success">Task verified</Pill>
      </span>
      <Phone checks={checks} />
    </>
  )
}

function Phone({ checks }: { checks: { label: string; done: boolean }[] }) {
  return (
    <div className={styles.phone}>
      <span className={styles.notch} />
      <div className={styles.camera}>
        <span className={styles.focus} />
        <span className={styles.watermark}>08:42 · Task #218 · 11.56°N</span>
      </div>
      <ul className={styles.checklist}>
        {checks.map((check) => (
          <li key={check.label} data-done={check.done}>
            <span className={styles.checkbox} />
            {check.label}
          </li>
        ))}
      </ul>
      <span className={styles.sync}>
        <span /> Synced
      </span>
    </div>
  )
}
