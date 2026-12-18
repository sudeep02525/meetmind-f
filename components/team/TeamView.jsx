"use client";

// 1. external libraries
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Copy, RefreshCw, UserPlus, Users } from "lucide-react";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import InviteEmployeeModal from "@/components/team/InviteEmployeeModal";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Modal from "@/components/ui/Modal";
import RoleBadge from "@/components/ui/RoleBadge";
import Skeleton from "@/components/ui/Skeleton";
import StatusPill from "@/components/ui/StatusPill";

// 3. hooks
import usePermission from "@/hooks/usePermission";

// 4. store
import useAuthStore from "@/store/authStore";
import { toast } from "@/store/uiStore";

// 5. services
import { getUsers, resendInvite, updateUser } from "@/services/userService";

// 6. utils
import { messageFor } from "@/utils/errors";
import { formatDate } from "@/utils/format";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function TeamView({ title, subtitle, actionLabel } = {}) {
  const queryClient = useQueryClient();
  const currentUser = useAuthStore((s) => s.user);
  const { isAdmin, canManageTeam } = usePermission();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [resentLinks, setResentLinks] = useState({});
  const [resentInvite, setResentInvite] = useState(null);
  const [copiedModalLink, setCopiedModalLink] = useState(false);

  const usersQuery = useQuery({
    queryKey: queryKeys.users({ limit: 100 }),
    queryFn: () => getUsers({ limit: 100 }),
    enabled: canManageTeam,
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ userId, payload }) => updateUser(userId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Employee updated");
    },
    onError: (error) => toast.error(messageFor(error)),
  });

  const copyLink = async (link, successMessage = "Invite link copied") => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      toast.success(successMessage);
      return true;
    } catch {
      toast.error("Could not copy link");
      return false;
    }
  };

  const resendInviteMutation = useMutation({
    mutationFn: (userId) => resendInvite(userId),
    onSuccess: async (data, userId) => {
      const link = data?.inviteLink || data?.link;
      if (link) {
        setResentLinks((prev) => ({ ...prev, [userId]: link }));
        setResentInvite({
          name: data?.user?.name || "Employee",
          email: data?.user?.email || "",
          link,
        });
        const ok = await copyLink(link, "New invite link copied (valid for 72 hours)");
        if (ok) {
          setCopiedModalLink(true);
          setTimeout(() => setCopiedModalLink(false), 2000);
        }
      } else {
        toast.success("Invite link regenerated");
      }
    },
    onError: (error) => toast.error(messageFor(error)),
  });

  if (!canManageTeam) {
    return (
      <EmptyState
        title="Team access required"
        description="Only company admins and project managers can view and invite team members."
      />
    );
  }

  const users = usersQuery.data?.items || [];
  const activeCount = users.filter((u) => u.status === "active").length;
  const invitedCount = users.filter((u) => u.status === "invited").length;
  const adminCount = users.filter(
    (u) => u.role === "company_admin" && u.status !== "inactive"
  ).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title={title || "Team"}
        subtitle={subtitle || "Manage employees, workspace roles and pending invitations."}
        action={
          <Button icon={UserPlus} onClick={() => setInviteOpen(true)}>
            {actionLabel || "Invite employee"}
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total", value: users.length },
          { label: "Active", value: activeCount },
          { label: "Invited", value: invitedCount },
          { label: "Admins", value: adminCount },
        ].map((stat) => (
          <Card key={stat.label}>
            <p className="text-2xl font-semibold text-ink tabular-nums">{stat.value}</p>
            <p className="mt-1 text-xs font-medium text-muted">{stat.label}</p>
          </Card>
        ))}
      </div>

      {usersQuery.isLoading ? (
        <Skeleton variant="table-row" count={5} />
      ) : usersQuery.isError ? (
        <ErrorState
          message={messageFor(usersQuery.error)}
          onRetry={() => usersQuery.refetch()}
        />
      ) : users.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No employees yet"
          description="Invite your team members so you can add them to projects."
          action={
            <Button icon={UserPlus} onClick={() => setInviteOpen(true)}>
              Invite employee
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-card border border-white/85 bg-white/90 shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-cream/75 text-xs font-medium text-muted">
              <tr>
                <th className="px-5 py-3">Person</th>
                <th className="px-5 py-3">Company role</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Projects</th>
                <th className="px-5 py-3">Last login</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {users.map((u) => {
                const isSelf = currentUser?._id === u._id;
                const isLastAdmin = u.role === "company_admin" && adminCount <= 1;
                return (
                  <tr key={u._id} className="hover:bg-cream/55">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar name={u.name} src={u.avatarUrl} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">
                            {u.name}
                            {isSelf ? (
                              <span className="ml-1.5 text-xs font-normal text-muted">
                                (You)
                              </span>
                            ) : null}
                          </p>
                          <p className="truncate text-xs text-muted">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      {isAdmin ? (
                        <select
                          aria-label={`Role for ${u.name}`}
                          value={u.role}
                          disabled={isSelf || isLastAdmin}
                          onChange={(e) =>
                            updateUserMutation.mutate({
                              userId: u._id,
                              payload: { role: e.target.value },
                            })
                          }
                          className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink disabled:bg-cream/60 disabled:text-muted"
                        >
                          <option value="member">Member</option>
                          <option value="project_manager">Project Manager</option>
                          <option value="company_admin">Company Admin</option>
                        </select>
                      ) : (
                        <RoleBadge role={u.role} />
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusPill status={u.status} kind="user" size="sm" />
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs text-ink tabular-nums">
                      {u.projectCount ?? u.projectsCount ?? 0}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted tabular-nums">
                      {u.lastLoginAt ? formatDate(u.lastLoginAt) : "Never"}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        {u.status === "invited" ? (
                          (() => {
                            const rowLink = u.inviteLink || resentLinks[u._id];
                            return (
                              <Button
                                variant="secondary"
                                size="sm"
                                icon={rowLink ? Copy : RefreshCw}
                                loading={
                                  resendInviteMutation.isPending &&
                                  resendInviteMutation.variables === u._id
                                }
                                onClick={() =>
                                  rowLink
                                    ? copyLink(rowLink)
                                    : resendInviteMutation.mutate(u._id)
                                }
                              >
                                {rowLink ? "Copy link" : "Resend invite"}
                              </Button>
                            );
                          })()
                        ) : null}
                        {isAdmin && !isSelf && !isLastAdmin ? (
                          <Button
                            variant={u.status === "inactive" ? "secondary" : "danger"}
                            size="sm"
                            onClick={() =>
                              updateUserMutation.mutate({
                                userId: u._id,
                                payload: {
                                  status:
                                    u.status === "inactive" ? "active" : "inactive",
                                },
                              })
                            }
                          >
                            {u.status === "inactive" ? "Reactivate" : "Deactivate"}
                          </Button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <InviteEmployeeModal open={inviteOpen} onClose={() => setInviteOpen(false)} />

      <Modal
        open={Boolean(resentInvite)}
        onClose={() => {
          setResentInvite(null);
          setCopiedModalLink(false);
        }}
        title="Invite link"
        description={
          resentInvite
            ? `Share this link with ${resentInvite.name}${resentInvite.email ? ` (${resentInvite.email})` : ""}. Valid for 72 hours.`
            : ""
        }
        footer={
          <Button
            onClick={() => {
              setResentInvite(null);
              setCopiedModalLink(false);
            }}
          >
            Done
          </Button>
        }
      >
        {resentInvite ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={resentInvite.link}
              onFocus={(e) => e.target.select()}
              className="w-full rounded-control border border-line bg-slate-50 px-3 py-2 font-mono text-xs text-ink"
            />
            <Button
              variant="secondary"
              size="sm"
              icon={copiedModalLink ? Check : Copy}
              onClick={async () => {
                const ok = await copyLink(resentInvite.link);
                if (ok) {
                  setCopiedModalLink(true);
                  setTimeout(() => setCopiedModalLink(false), 2000);
                }
              }}
            >
              {copiedModalLink ? "Copied" : "Copy link"}
            </Button>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
