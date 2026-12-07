/**
 * React Hook Form resolver compatible with both Zod v4 (`error.issues`)
 * and Zod v3 (`error.errors`).
 */
export function zodResolver(schema) {
  return async (values) => {
    const result = await schema.safeParseAsync(values);
    if (result.success) {
      return { values: result.data, errors: {} };
    }

    const issues = result.error?.issues ?? result.error?.errors ?? [];
    const errors = {};

    for (const issue of issues) {
      const path = Array.isArray(issue.path) ? issue.path.join(".") : "";
      if (!path || errors[path]) continue;
      errors[path] = {
        type: issue.code || "validation",
        message: issue.message,
      };
    }

    return { values: {}, errors };
  };
}
