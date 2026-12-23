export const up = `
  ALTER TABLE users ADD COLUMN IF NOT EXISTS address VARCHAR(255);
`;

export const down = `
  ALTER TABLE users DROP COLUMN IF EXISTS address;
`;
