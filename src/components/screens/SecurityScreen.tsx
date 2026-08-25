import React, { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import {
  BUILTIN_ROLES,
  CAPABILITY_LABELS,
  MEMBER_PORTAL_ROLES,
  cloneRoleCapabilities,
  blankCapabilities,
} from '../../rbac';
import { BaseCapability, CustomRole, UserRole, ROLE_CAPABILITIES } from '../../types';
import { Btn, PageHeader, Panel, StatusPill } from '../ui';

export const SecurityAuditScreen: React.FC = () => {
  const {
    currentUser,
    can,
    users,
    organisations,
    customRoles,
    createCustomRole,
    updateCustomRole,
    deleteCustomRole,
    updateUserRole,
    toggleUserMfa,
    inviteTeamMember,
    auditLogs,
  } = useData();

  const isPlatformAdmin = can('security_users_roles');
  const orgId = currentUser.organisation_id;
  const visibleUsers = isPlatformAdmin ? users : users.filter((u) => u.organisation_id === orgId);
  const roleOptions = isPlatformAdmin
    ? [...BUILTIN_ROLES, ...customRoles.map((r) => r.name)]
    : MEMBER_PORTAL_ROLES;

  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [cloneFrom, setCloneFrom] = useState<UserRole>('Events Manager');
  const [draftCaps, setDraftCaps] = useState<Record<BaseCapability, boolean>>(() =>
    cloneRoleCapabilities('Events Manager')
  );
  const [editing, setEditing] = useState<CustomRole | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteFirst, setInviteFirst] = useState('');
  const [inviteLast, setInviteLast] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');

  const matrixRoles = useMemo(() => BUILTIN_ROLES.filter((r) => r !== 'Member / Delegate'), []);

  const toggleCap = (key: BaseCapability, target?: CustomRole) => {
    if (target) {
      updateCustomRole({
        ...target,
        capabilities: { ...target.capabilities, [key]: !target.capabilities[key] },
      });
      return;
    }
    setDraftCaps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createCustomRole({
      name: newName,
      description: newDesc || 'Custom staff role',
      capabilities: draftCaps,
    });
    if (created) {
      setNewName('');
      setNewDesc('');
      setDraftCaps(blankCapabilities());
    }
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail || !inviteFirst) return;
    inviteTeamMember(orgId, {
      first_name: inviteFirst,
      last_name: inviteLast,
      email: inviteEmail,
      job_title: 'Colleague',
      role_at_company: 'Other',
      phone: '',
      skills: [],
      export_interests: [],
      bio: '',
      consent_email: true,
      is_influencer: false,
      is_decision_maker: false,
    });
    setInviteOpen(false);
    setInviteFirst('');
    setInviteLast('');
    setInviteEmail('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Access control"
        title={isPlatformAdmin ? 'Users, roles and audit' : 'Organisation seats'}
        description={
          isPlatformAdmin
            ? 'Nine built-in roles plus custom roles you tick yourself. MFA is required at sign-in when the flag is on. This demonstration enforces the matrix in the browser; production would do the same on the server.'
            : 'Invite colleagues onto your membership seats, set their portal role, and require MFA.'
        }
        actions={
          !isPlatformAdmin ? (
            <Btn variant="primary" onClick={() => setInviteOpen(true)}>
              Assign a seat
            </Btn>
          ) : undefined
        }
      />

      {isPlatformAdmin && (
        <Panel title="Permission matrix">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr>
                  <th className="px-3 py-2 sticky left-0 bg-cream">Capability</th>
                  {matrixRoles.map((role) => (
                    <th key={role} className="px-2 py-2 whitespace-nowrap text-center">
                      {role.replace(' Manager', '')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CAPABILITY_LABELS.map((row) => (
                  <tr key={row.key} className="border-t border-line">
                    <td className="px-3 py-1.5 sticky left-0 bg-cream font-medium">{row.label}</td>
                    {matrixRoles.map((role) => {
                      const on = ROLE_CAPABILITIES[role][row.key];
                      return (
                        <td key={role} className="px-2 py-1.5 text-center">
                          <span className={on ? 'text-ok font-semibold' : 'text-muted'}>{on ? 'Yes' : '—'}</span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      <Panel title={isPlatformAdmin ? 'Accounts' : 'People on your seats'}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">MFA</th>
                <th className="px-4 py-3">Last active</th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.map((u) => (
                <tr key={u.id} className="border-t border-line">
                  <td className="px-4 py-3">
                    <p className="font-semibold">{u.full_name}</p>
                    <p className="text-[11px] text-muted">{u.email}</p>
                    {isPlatformAdmin && (
                      <p className="text-[11px] text-muted">
                        {organisations.find((o) => o.id === u.organisation_id)?.name}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role}
                      onChange={(e) => updateUserRole(u.id, e.target.value)}
                      className="bg-paper border border-line rounded-md px-2 py-1 text-xs max-w-[14rem]"
                    >
                      {!roleOptions.includes(u.role as UserRole) && !customRoles.some((r) => r.name === u.role) && (
                        <option value={u.role}>{u.role}</option>
                      )}
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button type="button" onClick={() => toggleUserMfa(u.id)} className="text-left">
                      <StatusPill tone={u.mfa_enabled ? 'ok' : 'warn'}>
                        {u.mfa_enabled ? 'Required' : 'Off'}
                      </StatusPill>
                    </button>
                  </td>
                  <td className="px-4 py-3 text-muted font-mono text-[11px]">
                    {new Date(u.last_login).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {isPlatformAdmin && (
        <Panel title="Custom roles">
          <p className="px-5 pt-4 text-sm text-muted">
            Clone a built-in role, rename it, then tick capabilities. Assign it from the accounts table. Seeded example:{' '}
            <strong>Trade Officer</strong>.
          </p>
          <form onSubmit={handleCreate} className="p-5 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-muted">Role name</span>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Corridor lead"
                className="mt-1 w-full bg-paper border border-line rounded-md px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted">Clone from</span>
              <select
                value={cloneFrom}
                onChange={(e) => {
                  const role = e.target.value as UserRole;
                  setCloneFrom(role);
                  setDraftCaps(cloneRoleCapabilities(role));
                }}
                className="mt-1 w-full bg-paper border border-line rounded-md px-3 py-2 text-sm"
              >
                {BUILTIN_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-muted">Description</span>
              <input
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="mt-1 w-full bg-paper border border-line rounded-md px-3 py-2 text-sm"
              />
            </label>
            <div className="sm:col-span-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {CAPABILITY_LABELS.map((row) => (
                <label key={row.key} className="flex items-start gap-2 text-xs bg-paper border border-line rounded-md p-2">
                  <input type="checkbox" checked={draftCaps[row.key]} onChange={() => toggleCap(row.key)} />
                  <span>
                    <span className="font-semibold">{row.label}</span>
                    <span className="block text-muted">{row.group}</span>
                  </span>
                </label>
              ))}
            </div>
            <div>
              <Btn variant="primary" type="submit">
                Create role
              </Btn>
            </div>
          </form>

          <ul className="divide-y divide-line border-t border-line">
            {customRoles.map((role) => (
              <li key={role.id} className="px-5 py-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{role.name}</p>
                    <p className="text-xs text-muted">{role.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Btn onClick={() => setEditing(editing?.id === role.id ? null : role)}>
                      {editing?.id === role.id ? 'Close' : 'Edit ticks'}
                    </Btn>
                    <Btn variant="danger" onClick={() => deleteCustomRole(role.id)}>
                      Delete
                    </Btn>
                  </div>
                </div>
                {editing?.id === role.id && (
                  <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {CAPABILITY_LABELS.map((row) => (
                      <label key={row.key} className="flex items-start gap-2 text-xs bg-paper border border-line rounded-md p-2">
                        <input
                          type="checkbox"
                          checked={role.capabilities[row.key]}
                          onChange={() => toggleCap(row.key, role)}
                        />
                        <span>{row.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {isPlatformAdmin && (
        <Panel title="Activity log">
          <div className="divide-y divide-line max-h-96 overflow-y-auto">
            {auditLogs.map((log) => (
              <div key={log.id} className="px-5 py-3 flex items-start justify-between gap-4 text-xs">
                <div>
                  <p className="font-semibold">{log.action}</p>
                  <p className="text-muted mt-0.5">{log.details}</p>
                  <p className="text-[11px] text-muted mt-1">
                    {log.user_email} · {log.record_type} {log.record_id}
                  </p>
                </div>
                <p className="font-mono text-[11px] text-muted shrink-0">
                  {new Date(log.at).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' })}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      )}

      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50">
          <form onSubmit={handleInvite} className="bg-cream border border-line rounded-lg p-5 w-full max-w-md space-y-3">
            <h3 className="font-display text-lg font-semibold">Assign a seat</h3>
            <input
              placeholder="First name"
              value={inviteFirst}
              onChange={(e) => setInviteFirst(e.target.value)}
              className="w-full bg-paper border border-line rounded-md px-3 py-2 text-sm"
            />
            <input
              placeholder="Last name"
              value={inviteLast}
              onChange={(e) => setInviteLast(e.target.value)}
              className="w-full bg-paper border border-line rounded-md px-3 py-2 text-sm"
            />
            <input
              type="email"
              placeholder="Email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              className="w-full bg-paper border border-line rounded-md px-3 py-2 text-sm"
            />
            <div className="flex gap-2">
              <Btn variant="primary" type="submit">
                Invite
              </Btn>
              <Btn type="button" onClick={() => setInviteOpen(false)}>
                Cancel
              </Btn>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
