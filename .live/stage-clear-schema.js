const statements = [
  'DROP TABLE IF EXISTS "PlayerStageClear"',
  `CREATE TABLE "PlayerStageClear" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER NOT NULL,
    "stageKey" INTEGER NOT NULL,
    "isAvailable" BOOLEAN NOT NULL DEFAULT false,
    "lastRound" INTEGER NOT NULL DEFAULT 0,
    "killCount" INTEGER NOT NULL DEFAULT 0,
    "clearCount" INTEGER NOT NULL DEFAULT 0,
    "lastPlayedAt" DATETIME,
    CONSTRAINT "PlayerStageClear_userId_fkey" FOREIGN KEY ("userId")
      REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  'CREATE UNIQUE INDEX "PlayerStageClear_userId_stageKey_key" ON "PlayerStageClear" ("userId", "stageKey")',
];

function needsMigration(columns) {
  return columns.map(column => column.name).join(",") !==
    "id,userId,stageKey,isAvailable,lastRound,killCount,clearCount,lastPlayedAt";
}

module.exports = { statements, needsMigration };
