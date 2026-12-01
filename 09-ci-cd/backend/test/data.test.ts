import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import type { Job } from '../src/types.ts'

const jobs: Job[] = JSON.parse(
  readFileSync(new URL('../data/jobs.json', import.meta.url), 'utf-8')
)

test('data/jobs.json es un array no vacío de ofertas', () => {
  assert.ok(Array.isArray(jobs))
  assert.ok(jobs.length > 0)
})

test('cada oferta tiene la estructura mínima', () => {
  for (const job of jobs) {
    assert.ok(typeof job.id === 'string' && job.id.length > 0, 'id inválido')
    assert.ok(job.titulo.length > 0, 'titulo inválido')
    assert.ok(job.empresa.length > 0, 'empresa inválido')
    assert.ok(job.ubicacion.length > 0, 'ubicacion inválido')
    assert.ok(job.descripcion.length > 0, 'descripcion inválido')
  }
})

test('cada oferta tiene data y content completos', () => {
  for (const job of jobs) {
    assert.ok(job.data.modalidad.length > 0, 'modalidad inválida')
    assert.ok(job.data.nivel.length > 0, 'nivel inválido')
    assert.ok(Array.isArray(job.data.technology) && job.data.technology.length > 0, 'technology inválida')
    assert.ok(job.content.description.length > 0, 'content.description inválida')
    assert.ok(job.content.responsibilities.length > 0, 'content.responsibilities inválido')
    assert.ok(job.content.requirements.length > 0, 'content.requirements inválido')
    assert.ok(job.content.about.length > 0, 'content.about inválido')
  }
})

test('los ids de las ofertas son únicos', () => {
  const ids = jobs.map(job => job.id)
  assert.equal(new Set(ids).size, ids.length)
})
