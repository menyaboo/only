const cssVars = <T extends Record<string, unknown>>(vars: T) => {
  return Object.entries(vars).reduce((acc, [key, value]) => {
    if (value === undefined || value === null) return acc;

    const cssValue = typeof value === 'boolean'
      ? (value ? '1' : '0')
      : typeof value === 'number' ? value : `"${value}"`;

    return {
      ...acc,
      [`--${key}`]: cssValue
    } as Record<string, string>;
  }, {} as Record<string, string>);
};

export { cssVars };