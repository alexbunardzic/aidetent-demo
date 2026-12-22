export const up = `
  ALTER TABLE users ADD COLUMN IF NOT EXISTS email VARCHAR(255);
`;

export const down = `
  ALTER TABLE users DROP COLUMN IF EXISTS email;
`;
