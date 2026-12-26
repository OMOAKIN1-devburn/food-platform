export default async () => {
  await fetch(`${process.env.URL}/api/keep-awake`);
};
export const config = { schedule: "@daily" };
