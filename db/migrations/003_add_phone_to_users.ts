export const up = `
  ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(32);
`;

export const down = `
  ALTER TABLE users DROP COLUMN IF EXISTS phone;
`;
