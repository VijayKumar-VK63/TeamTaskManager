import React, { useEffect, useState } from 'react'
import { get, post, put } from '../api'

export default function Dashboard({ token, onLogout }) {
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')

  const load = async () => {
    const p = await get('/projects', token)
    setProjects(p || [])
    const t = await get('/tasks', token)
    setTasks(t || [])
  }

  useEffect(()=>{ load() }, [])

  const createProject = async () => {
    await post('/projects', { title }, token)
    setTitle('')
    load()
  }

  const markDone = async (taskId) => {
    await put(`/tasks/${taskId}`, { status: 'done' }, token)
    load()
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <button onClick={onLogout}>Logout</button>
      <section>
        <h3>Create Project (Admins only)</h3>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Project title" />
        <button onClick={createProject}>Create</button>
      </section>
      <section>
        <h3>Projects</h3>
        <ul>{projects.map(p => <li key={p._id}>{p.title} — members: {p.members?.length||0}</li>)}</ul>
      </section>
      <section>
        <h3>Tasks</h3>
        <ul>{tasks.map(t => (
          <li key={t._id}>{t.title} — {t.status} {t.dueDate ? `(due ${new Date(t.dueDate).toLocaleDateString()})` : ''}
            {t.status !== 'done' && <button onClick={()=>markDone(t._id)}>Mark Done</button>}
          </li>
        ))}</ul>
      </section>
    </div>
  )
}
