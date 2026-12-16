import { describe, it, expect } from "vitest";
import { canAccessRoute, homePathForRole } from "@/lib/route-access";

describe("acesso às rotas por perfil", () => {
  it("visualizador vê as telas do administrador", () => {
    expect(canAccessRoute("visualizador", "admin")).toBe(true);
  });

  it("visualizador não abre Usuários nem Backups (exclusivas do administrador)", () => {
    expect(canAccessRoute("visualizador", "admin", true)).toBe(false);
    expect(canAccessRoute("admin", "admin", true)).toBe(true);
  });

  it("dentista e secretária não abrem telas do administrador", () => {
    expect(canAccessRoute("dentista", "admin")).toBe(false);
    expect(canAccessRoute("secretaria", "admin")).toBe(false);
  });

  it("cada perfil é enviado para o seu painel", () => {
    expect(homePathForRole("dentista")).toBe("/dentist-dashboard");
    expect(homePathForRole("secretaria")).toBe("/secretary-dashboard");
    expect(homePathForRole("visualizador")).toBe("/");
    expect(homePathForRole("admin")).toBe("/");
  });
});
