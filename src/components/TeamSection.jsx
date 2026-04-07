import { useState, useEffect, useRef, useCallback } from 'react'
import initialTeam from '../data/team'
import styles from './TeamSection.module.css'

/* ─── Icons ─────────────────────────────────────────── */
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)
const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
)
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)
const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M9.5 1.5l3 3-8 8H1.5v-3l8-8z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 4h10M5 4V2.5h4V4M5.5 7v4M8.5 7v4M3 4l.75 7.5h6.5L11 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const ALL_ROLES = ['All', 'Full-Stack Developer', 'UI/UX Designer', 'Backend Developer', 'Project Manager']

const EMPTY_FORM = { name: '', role: 'Full-Stack Developer', bio: '', image: '', linkedin: '', github: '' }

/* ─── Modal ──────────────────────────────────────────── */
function ProfileModal({ member, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true" aria-label={`${member.name} profile`}>
      <div className={styles.modalCard} onClick={e => e.stopPropagation()}>
        <button className={styles.modalClose} onClick={onClose} aria-label="Close modal"><CloseIcon /></button>
        <div className={styles.modalTop}>
          <img src={member.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=c8f060&color=0b0c10&size=200`} alt={member.name} className={styles.modalImg} />
          <div>
            <p className={styles.modalTag}>{member.role}</p>
            <h3 className={styles.modalName}>{member.name}</h3>
            <div className={styles.modalSocial}>
              {member.social?.linkedin && <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>}
              {member.social?.github && <a href={member.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>}
            </div>
          </div>
        </div>
        <p className={styles.modalBio}>{member.bio}</p>
      </div>
    </div>
  )
}

/* ─── Admin Panel ────────────────────────────────────── */
function AdminPanel({ team, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [tab, setTab] = useState('add') // 'add' | 'manage'

  const startEdit = (member) => {
    setForm({
      name: member.name,
      role: member.role,
      bio: member.bio,
      image: member.image || '',
      linkedin: member.social?.linkedin || '',
      github: member.social?.github || '',
    })
    setEditingId(member.id)
    setTab('add')
  }

  const handleSubmit = () => {
    if (!form.name.trim() || !form.bio.trim()) return
    onSave({
      id: editingId || Date.now(),
      name: form.name.trim(),
      role: form.role,
      bio: form.bio.trim(),
      image: form.image.trim() || '',
      social: { linkedin: form.linkedin || '#', github: form.github || '#' },
    }, editingId)
    setForm(EMPTY_FORM)
    setEditingId(null)
  }

  const cancelEdit = () => { setForm(EMPTY_FORM); setEditingId(null) }

  return (
    <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Admin Panel">
      <div className={`${styles.modalCard} ${styles.adminCard}`} onClick={e => e.stopPropagation()}>
        <div className={styles.adminHeader}>
          <h3 className={styles.adminTitle}>⚙ Team Admin Panel</h3>
          <button className={styles.modalClose} onClick={onClose} aria-label="Close"><CloseIcon /></button>
        </div>

        <div className={styles.adminTabs}>
          <button className={`${styles.adminTab} ${tab === 'add' ? styles.adminTabActive : ''}`} onClick={() => setTab('add')}>
            {editingId ? 'Edit Member' : 'Add Member'}
          </button>
          <button className={`${styles.adminTab} ${tab === 'manage' ? styles.adminTabActive : ''}`} onClick={() => { setTab('manage'); cancelEdit() }}>
            Manage ({team.length})
          </button>
        </div>

        {tab === 'add' && (
          <div className={styles.adminForm}>
            <div className={styles.formRow}>
              <label className={styles.formLabel}>Name *</label>
              <input className={styles.formInput} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Full name" />
            </div>
            <div className={styles.formRow}>
              <label className={styles.formLabel}>Role *</label>
              <select className={styles.formInput} value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}>
                {ALL_ROLES.filter(r => r !== 'All').map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className={styles.formRow}>
              <label className={styles.formLabel}>Bio *</label>
              <textarea className={`${styles.formInput} ${styles.formTextarea}`} value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} placeholder="Short bio (1–2 sentences)" />
            </div>
            <div className={styles.formRow}>
              <label className={styles.formLabel}>Image URL</label>
              <input className={styles.formInput} value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} placeholder="https://..." />
            </div>
            <div className={styles.formRow}>
              <label className={styles.formLabel}>LinkedIn URL</label>
              <input className={styles.formInput} value={form.linkedin} onChange={e => setForm(p => ({ ...p, linkedin: e.target.value }))} placeholder="https://linkedin.com/in/..." />
            </div>
            <div className={styles.formRow}>
              <label className={styles.formLabel}>GitHub URL</label>
              <input className={styles.formInput} value={form.github} onChange={e => setForm(p => ({ ...p, github: e.target.value }))} placeholder="https://github.com/..." />
            </div>
            <div className={styles.formActions}>
              {editingId && <button className={styles.btnCancel} onClick={cancelEdit}>Cancel</button>}
              <button className={styles.btnSave} onClick={handleSubmit}>
                {editingId ? 'Save Changes' : 'Add Member'}
              </button>
            </div>
          </div>
        )}

        {tab === 'manage' && (
          <div className={styles.manageList}>
            {team.length === 0 && <p className={styles.emptyMsg}>No team members yet.</p>}
            {team.map(m => (
              <div key={m.id} className={styles.manageRow}>
                <img src={m.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(m.name)}&background=1e2130&color=c8f060&size=60`} alt={m.name} className={styles.manageAvatar} />
                <div className={styles.manageInfo}>
                  <p className={styles.manageName}>{m.name}</p>
                  <p className={styles.manageRole}>{m.role}</p>
                </div>
                <div className={styles.manageActions}>
                  <button className={styles.manageBtn} onClick={() => { startEdit(m); setTab('add') }} aria-label={`Edit ${m.name}`}><EditIcon /></button>
                  <button className={`${styles.manageBtn} ${styles.manageBtnDelete}`} onClick={() => onDelete(m.id)} aria-label={`Delete ${m.name}`}><TrashIcon /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Team Card ──────────────────────────────────────── */
function TeamCard({ member, onOpen, index }) {
  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 0.07}s` }}
      onClick={() => onOpen(member)}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onOpen(member)}
      role="button"
      aria-label={`View ${member.name}'s profile`}
    >
      <div className={styles.cardImgWrap}>
        <img
          src={member.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=1e2130&color=c8f060&size=400`}
          alt={member.name}
          className={styles.cardImg}
          loading="lazy"
        />
        <div className={styles.cardOverlay}>
          <div className={styles.cardSocial}>
            {member.social?.linkedin && (
              <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} aria-label={`${member.name} LinkedIn`}>
                <LinkedInIcon />
              </a>
            )}
            {member.social?.github && (
              <a href={member.social.github} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} aria-label={`${member.name} GitHub`}>
                <GitHubIcon />
              </a>
            )}
          </div>
          <p className={styles.cardViewHint}>View Profile</p>
        </div>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.cardRole}>{member.role}</p>
        <h3 className={styles.cardName}>{member.name}</h3>
        <p className={styles.cardBio}>{member.bio}</p>
      </div>
    </article>
  )
}

/* ─── Main Section ───────────────────────────────────── */
export default function TeamSection() {
  const [team, setTeam] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_team')
      return saved ? JSON.parse(saved) : initialTeam
    } catch { return initialTeam }
  })
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [modal, setModal] = useState(null)   // member object
  const [adminOpen, setAdminOpen] = useState(false)

  // Persist to localStorage
  useEffect(() => {
    try { localStorage.setItem('portfolio_team', JSON.stringify(team)) } catch {}
  }, [team])

  const saveMember = useCallback((member, editingId) => {
    setTeam(prev =>
      editingId
        ? prev.map(m => m.id === editingId ? member : m)
        : [...prev, member]
    )
  }, [])

  const deleteMember = useCallback((id) => {
    setTeam(prev => prev.filter(m => m.id !== id))
  }, [])

  const filtered = team.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || m.role === filter
    return matchSearch && matchFilter
  })

  return (
    <section id="team" className={styles.section}>
      {/* Company intro */}
      <div className={styles.intro}>
        <p className={styles.eyebrow}>Our Team</p>
        <h2 className={styles.heading}>People behind the<br /><em>magic</em></h2>
        <p className={styles.subtext}>
          At <strong>Hasnain Karimain Educational Academy</strong> we believe great products are built by great people.
          Meet the designers, engineers, and strategists who turn ideas into reality.
        </p>

        <div className={styles.missionVision}>
          <div className={styles.mv}>
            <p className={styles.mvLabel}>Mission</p>
            <p className={styles.mvText}>Empower learners with real-world skills through hands-on project-based training that bridges education and industry.</p>
          </div>
          <div className={styles.mv}>
            <p className={styles.mvLabel}>Vision</p>
            <p className={styles.mvText}>To become Pakistan's leading software house and training center, producing work-ready developers and designers at scale.</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.searchWrap}>
          <SearchIcon />
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Search by name or role…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search team members"
          />
        </div>
        <div className={styles.filters} role="group" aria-label="Filter by role">
          {ALL_ROLES.map(role => (
            <button
              key={role}
              className={`${styles.filterBtn} ${filter === role ? styles.filterActive : ''}`}
              onClick={() => setFilter(role)}
            >
              {role}
            </button>
          ))}
        </div>
        <button className={styles.adminBtn} onClick={() => setAdminOpen(true)} aria-label="Open admin panel">
          <PlusIcon /> Admin
        </button>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className={styles.noResults}>No team members match your search.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((member, i) => (
            <TeamCard key={member.id} member={member} onOpen={setModal} index={i} />
          ))}
        </div>
      )}

      {/* Modals */}
      {modal && <ProfileModal member={modal} onClose={() => setModal(null)} />}
      {adminOpen && (
        <AdminPanel
          team={team}
          onSave={saveMember}
          onDelete={deleteMember}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </section>
  )
}
