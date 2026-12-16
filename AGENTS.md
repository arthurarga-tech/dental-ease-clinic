# Project rules

- Route access by role lives in `src/lib/route-access.ts` (`canAccessRoute`, `homePathForRole`) and is consumed by `ProtectedRoute`; add new role rules there with a test in `src/test/`. Why: inline checks in the route guard left the read-only role on a blank page.
- Routes only the administrator may open take `adminOnly` on `ProtectedRoute`. Why: the read-only role otherwise passes every `requiredRole="admin"` route.
- `public.has_role` returns true only when the caller's `profiles.status` is `Ativo`; keep that join in any rewrite, and write policies through `has_role`, never by reading `user_roles` directly. Why: sign-up assigns the role from user metadata, so an unapproved account must have no permissions.
- Vitest stays on major 3 while Vite is on major 5. Why: newer Vitest majors import `vite/module-runner`, which Vite 5 does not export.
