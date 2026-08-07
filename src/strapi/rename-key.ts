export const renameKey = <T extends object>(
  obj: T,
  oldKey: keyof T,
  newKey: string,
): Record<string, unknown> => {
  const { [oldKey]: value, ...rest } = obj;
  return { ...rest, [newKey]: value };
};
