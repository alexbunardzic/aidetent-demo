export const up = `
  ALTER TABLE users DROP COLUMN IF EXISTS email;
`;

export const down = `
  ALTER TABLE users ADD COLUMN IF NOT EXISTS email VARCHAR(255);
`;
