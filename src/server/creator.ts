import { DurableObject } from 'cloudflare:workers'

export type Creator = {
  code: string
  name: string
  token: string
  clicks: number
  visitors: number
  created: string
}

// One durable counter per creator; synchronous SQL prevents lost increments.
export class CreatorStats extends DurableObject {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env)
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS creator (
      id INTEGER PRIMARY KEY CHECK (id = 1), code TEXT NOT NULL,
      name TEXT NOT NULL, token TEXT NOT NULL, clicks INTEGER NOT NULL DEFAULT 0,
      visitors INTEGER NOT NULL DEFAULT 0, created TEXT NOT NULL
    )`)
  }

  create(code: string, name: string) {
    this.ctx.storage.sql.exec(
      'INSERT OR IGNORE INTO creator (id, code, name, token, created) VALUES (1, ?, ?, ?, ?)',
      code,
      name,
      crypto.randomUUID().replaceAll('-', ''),
      new Date().toISOString(),
    )
    return this.ctx.storage.sql
      .exec<Creator>('SELECT * FROM creator WHERE id = 1')
      .one()
  }

  record(newVisitor: boolean) {
    return (
      this.ctx.storage.sql
        .exec(
          'UPDATE creator SET clicks = clicks + 1, visitors = visitors + ? WHERE id = 1 RETURNING code',
          newVisitor ? 1 : 0,
        )
        .toArray().length > 0
    )
  }

  stats(token: string): Omit<Creator, 'token'> | null {
    return (
      this.ctx.storage.sql
        .exec<Omit<Creator, 'token'>>(
          'SELECT code, name, clicks, visitors, created FROM creator WHERE id = 1 AND token = ?',
          token,
        )
        .toArray()[0] ?? null
    )
  }
}
