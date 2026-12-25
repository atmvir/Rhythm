export async function initializeDatabase(db) {
  await db.execAsync(
    'PRAGMA journal_mode = WAL;' +
    'PRAGMA foreign_keys = ON;' +
    'CREATE TABLE IF NOT EXISTS tasks (' +
    'id INTEGER PRIMARY KEY AUTOINCREMENT,' +
    'title TEXT NOT NULL,' +
    "notes TEXT NOT NULL DEFAULT ''," +
    "priority TEXT NOT NULL DEFAULT 'normal' CHECK(priority IN ('low','normal','high'))," +
    'due_date TEXT, completed_at TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);' +
    'CREATE INDEX IF NOT EXISTS idx_tasks_completed_due ON tasks(completed_at,due_date);' +
    'CREATE TABLE IF NOT EXISTS focus_state (' +
    'id INTEGER PRIMARY KEY CHECK(id=1),' +
    "status TEXT NOT NULL DEFAULT 'idle' CHECK(status IN ('idle','running','paused'))," +
    "mode TEXT NOT NULL DEFAULT 'focus' CHECK(mode IN ('focus','shortBreak','longBreak'))," +
    'duration_seconds INTEGER NOT NULL DEFAULT 1500, remaining_seconds INTEGER NOT NULL DEFAULT 1500,' +
    'started_at TEXT, ends_at TEXT, updated_at TEXT NOT NULL);' +
    'CREATE TABLE IF NOT EXISTS focus_sessions (' +
    'id INTEGER PRIMARY KEY AUTOINCREMENT, mode TEXT NOT NULL, planned_seconds INTEGER NOT NULL,' +
    'actual_seconds INTEGER NOT NULL, completed INTEGER NOT NULL DEFAULT 0,' +
    'started_at TEXT NOT NULL, ended_at TEXT NOT NULL);' +
    "INSERT OR IGNORE INTO focus_state(id,status,mode,duration_seconds,remaining_seconds,updated_at) VALUES(1,'idle','focus',1500,1500,datetime('now'));"
  );
}
export async function listTasks(db, includeCompleted=false) {
  if (includeCompleted) return db.getAllAsync('SELECT * FROM tasks ORDER BY completed_at IS NOT NULL,due_date IS NULL,due_date,created_at DESC');
  return db.getAllAsync('SELECT * FROM tasks WHERE completed_at IS NULL ORDER BY due_date IS NULL,due_date,CASE priority WHEN "high" THEN 0 WHEN "normal" THEN 1 ELSE 2 END,created_at DESC');
}
export async function createTask(db,title) {
  const clean=title.trim();
  if(!clean) throw new Error('عنوان کار نمی‌تواند خالی باشد.');
  const now=new Date().toISOString();
  const result=await db.runAsync('INSERT INTO tasks(title,created_at,updated_at) VALUES(?,?,?)',clean,now,now);
  return result.lastInsertRowId;
}
export async function setTaskCompleted(db,id,completed) {
  const now=new Date().toISOString();
  await db.runAsync('UPDATE tasks SET completed_at=?,updated_at=? WHERE id=?',completed?now:null,now,id);
}
export async function deleteTask(db,id) { await db.runAsync('DELETE FROM tasks WHERE id=?',id); }
