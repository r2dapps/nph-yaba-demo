import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Search, Download, Eye } from 'lucide-react';
import { PageHeader, StatusPill, Btn } from '../ui';

export const PeopleScreen: React.FC<{
  onOpenPersonDetail: (personId: string) => void;
  onOpenOrgDetail: (orgId: string) => void;
}> = ({ onOpenPersonDetail, onOpenOrgDetail }) => {
  const { people, organisations, exportSheetCSV } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const roles = Array.from(new Set(people.map((p) => p.role_at_company)));

  const filtered = people.filter((p) => {
    if (roleFilter !== 'ALL' && p.role_at_company !== roleFilter) return false;
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const org = organisations.find((o) => o.id === p.organisation_id);
    return (
      p.first_name.toLowerCase().includes(term) ||
      p.last_name.toLowerCase().includes(term) ||
      p.email.toLowerCase().includes(term) ||
      p.job_title.toLowerCase().includes(term) ||
      (org?.name.toLowerCase().includes(term) ?? false)
    );
  });

  return (
    <div>
      <PageHeader
        kicker="CRM"
        title="Members"
        description="People at member organisations — job title, role and consent. A company can have several contacts."
        actions={
          <Btn onClick={() => exportSheetCSV('People')}>
            <Download className="w-3.5 h-3.5" />
            Download CSV
          </Btn>
        }
      />

      <div className="bg-cream border border-line rounded-lg p-4 mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Search name, email, organisation"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-paper border border-line rounded-md pl-9 pr-3 py-2 text-sm"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="w-full bg-paper border border-line rounded-md px-3 py-2 text-sm"
        >
          <option value="ALL">All roles</option>
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-cream border border-line rounded-lg overflow-hidden table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Organisation</th>
              <th>Role</th>
              <th>Consent</th>
              <th className="text-right"> </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const org = organisations.find((o) => o.id === p.organisation_id);
              return (
                <tr key={p.id}>
                  <td>
                    <button type="button" className="font-semibold text-left hover:underline" onClick={() => onOpenPersonDetail(p.id)}>
                      {p.first_name} {p.last_name}
                    </button>
                    <p className="text-xs text-muted mt-0.5">{p.job_title}</p>
                    <p className="text-xs text-muted">{p.email}</p>
                  </td>
                  <td>
                    {org ? (
                      <button type="button" className="text-left hover:underline" onClick={() => onOpenOrgDetail(org.id)}>
                        {org.name}
                      </button>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>
                    <StatusPill>{p.role_at_company}</StatusPill>
                    {p.is_decision_maker && (
                      <span className="block text-[11px] text-muted mt-1">Decision maker</span>
                    )}
                  </td>
                  <td>
                    <StatusPill tone={p.consent_email ? 'ok' : 'warn'}>{p.consent_email ? 'Email OK' : 'No email'}</StatusPill>
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      onClick={() => onOpenPersonDetail(p.id)}
                      className="p-1.5 rounded-md hover:bg-paper"
                      title="Open profile"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
