export type AppRole = 'admin' | 'socio' | 'dentist' | 'dentista' | 'secretaria' | 'visualizador' | 'user';
export type RequiredRole = 'admin' | 'dentist' | 'dentista' | 'secretaria' | 'visualizador';

const isDentist = (role: string) => role === 'dentist' || role === 'dentista';

/** Página inicial de cada perfil. */
export const homePathForRole = (role: AppRole): string => {
  if (isDentist(role)) return '/dentist-dashboard';
  if (role === 'secretaria') return '/secretary-dashboard';
  return '/';
};

/**
 * Decide se um perfil pode abrir uma rota.
 * O visualizador vê as telas do administrador (somente leitura),
 * exceto as marcadas como exclusivas do administrador.
 */
export const canAccessRoute = (
  role: AppRole,
  requiredRole?: RequiredRole,
  adminOnly = false,
): boolean => {
  if (!requiredRole) return true;
  if (role === requiredRole) return true;
  if (isDentist(role) && isDentist(requiredRole)) return true;
  if (requiredRole === 'admin' && role === 'visualizador') return !adminOnly;
  return false;
};
