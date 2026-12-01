/**
 * Builds the /interview/by-profession catalog from the role registry and the
 * live question counts. Pure (no database access): the page passes in the
 * result of getRoleQuestionStats(), and unit tests pass fixtures.
 *
 * Availability rule: a role is "available" only when it has a route
 * (ROLE_REGISTRY) and at least one published question. Everything else,
 * including every PROPOSED_ROLES entry, is "coming-soon" and gets no link.
 */
import {
  PROPOSED_ROLES,
  ROLE_GROUPS,
  ROLE_REGISTRY,
  type RoleGroup,
  type RoleGroupId,
} from "@/constants/roleCategories";
import { EXPERIENCE_LABELS, EXPERIENCE_LEVELS, categoryPath } from "@/lib/seo/categories";
import type { RoleCatalogEntry, RoleLevel } from "@/lib/interview/roleSearch";

export type RoleStatsInput = Record<string, { total: number; levels: Record<string, number> }>;

const GROUP_NAMES = Object.fromEntries(ROLE_GROUPS.map((g) => [g.id, g.name])) as Record<RoleGroupId, string>;
const GROUP_ORDER = ROLE_GROUPS.map((g) => g.id);

export function buildRoleCatalog(stats: RoleStatsInput): RoleCatalogEntry[] {
  const existing: RoleCatalogEntry[] = ROLE_REGISTRY.map((role) => {
    const roleStats = stats[role.dbCategory];
    const questionCount = roleStats?.total ?? 0;
    const available = questionCount > 0;
    return {
      id: role.slug,
      name: role.name,
      description: role.description,
      tagline: role.tagline,
      glyph: role.glyph,
      group: role.group,
      groupName: GROUP_NAMES[role.group],
      icon: role.icon,
      aliases: role.aliases,
      skills: role.skills,
      status: available ? "available" : "coming-soon",
      href: available ? categoryPath("profession", role.slug) : null,
      questionCount,
      levels: available
        ? (EXPERIENCE_LEVELS as readonly RoleLevel[])
            .map((level) => ({
              level,
              label: EXPERIENCE_LABELS[level],
              count: roleStats?.levels[level] ?? 0,
              href: categoryPath("profession", role.slug, level),
            }))
            .filter((l) => l.count > 0)
        : [],
      featured: available && role.featured === true,
      proposed: false,
    };
  });

  const proposed: RoleCatalogEntry[] = PROPOSED_ROLES.map((role) => ({
    id: role.id,
    name: role.name,
    description: role.description,
    tagline: role.tagline,
    glyph: role.glyph,
    group: role.group,
    groupName: GROUP_NAMES[role.group],
    icon: role.icon ?? null,
    aliases: role.aliases,
    skills: role.skills,
    status: "coming-soon",
    href: null,
    questionCount: 0,
    levels: [],
    featured: false,
    proposed: true,
  }));

  // Group order, then registry order within a group (stable sort); existing
  // roles before proposed ones in the same group.
  return [...existing, ...proposed].sort(
    (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group)
  );
}

export function summarizeRoleCatalog(catalog: readonly RoleCatalogEntry[]) {
  const available = catalog.filter((r) => r.status === "available");
  return {
    availableRoles: available.length,
    upcomingRoles: catalog.length - available.length,
    totalQuestions: available.reduce((sum, r) => sum + r.questionCount, 0),
  };
}

export interface CareerCategory extends RoleGroup {
  roles: RoleCatalogEntry[];
  /** Roles in this category with published questions. */
  availableRoles: number;
  totalQuestions: number;
}

/** Career categories in display order, each with its roles (catalog order). */
export function groupRoleCatalog(catalog: readonly RoleCatalogEntry[]): CareerCategory[] {
  return ROLE_GROUPS.map((group) => {
    const roles = catalog.filter((r) => r.group === group.id);
    const available = roles.filter((r) => r.status === "available");
    return {
      ...group,
      roles,
      availableRoles: available.length,
      totalQuestions: available.reduce((sum, r) => sum + r.questionCount, 0),
    };
  });
}

/** Resolves a `?category=` value; anything unknown (or repeated) means "no category". */
export function findRoleGroup(value: string | string[] | undefined): RoleGroup | undefined {
  return typeof value === "string" ? ROLE_GROUPS.find((g) => g.id === value) : undefined;
}
