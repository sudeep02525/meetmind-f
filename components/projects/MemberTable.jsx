"use client";

// 1. external libraries
import { useState } from "react";
import { Trash2 } from "lucide-react";

// 2. components
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import RoleBadge from "@/components/ui/RoleBadge";

// 4. store
import useAuthStore from "@/store/authStore";

// 6. utils
import { formatDate } from "@/utils/format";

export default function MemberTable({
  members = [],
  canManage = false,
  onRoleChange,
  onRemove,
  updatingUserId = null,
  removing = false,
}) {
  const currentUser = useAuthStore((s) => s.user);
  const [memberToRemove, setMemberToRemove] = useState(null);

  const handleConfirmRemove = async () => {
    if (!memberToRemove) return;
    const userId = memberToRemove.user?._id || memberToRemove.userId || memberToRemove._id;
    const ok = await onRemove?.(userId);
    if (ok) {
      setMemberToRemove(null);
    }
  };

  const targetName =
    memberToRemove?.user?.name || memberToRemove?.name || "this member";
  const targetOpenTasks = memberToRemove?.openTaskCount ?? 0;

  return (
    <>
      <div className="hidden overflow-x-auto rounded-card border border-white/85 bg-white/90 shadow-card md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-cream/75 text-xs font-medium text-muted">
            <tr>
              <th className="px-5 py-3">Person</th>
              <th className="px-5 py-3">Project role</th>
              <th className="px-5 py-3 text-right">Open tasks</th>
              <th className="px-5 py-3">Joined</th>
              {canManage ? <th className="px-5 py-3 text-right">Actions</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {members.map((member) => {
              const userObj = member.user || member;
              const userId = userObj._id || member.userId;
              const isSelf = currentUser?._id === userId;
              return (
                <tr key={member._id || userId} className="hover:bg-cream/55">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={userObj.name} src={userObj.avatarUrl} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink">
                          {userObj.name}
                          {isSelf ? (
                            <span className="ml-1.5 text-xs font-normal text-muted">
                              (You)
                            </span>
                          ) : null}
                        </p>
                        <p className="truncate text-xs text-muted">{userObj.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    {canManage && !isSelf ? (
                      <select
                        aria-label={`Role for ${userObj.name}`}
                        value={member.role}
                        disabled={updatingUserId === userId}
                        onChange={(e) => onRoleChange?.(userId, e.target.value)}
                        className="rounded-control border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-60"
                      >
                        <option value="member">Member</option>
                        <option value="manager">Manager</option>
                        <option value="admin">Admin</option>
                      </select>
                    ) : (
                      <RoleBadge role={member.role} />
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-ink tabular-nums">
                    {member.openTaskCount ?? 0}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted tabular-nums">
                    {formatDate(member.createdAt)}
                  </td>
                  {canManage ? (
                    <td className="px-5 py-3.5 text-right">
                      {!isSelf ? (
                        <Button
                          variant="danger"
                          size="sm"
                          icon={Trash2}
                          onClick={() => setMemberToRemove(member)}
                        >
                          Remove
                        </Button>
                      ) : null}
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {members.map((member) => {
          const userObj = member.user || member;
          const userId = userObj._id || member.userId;
          const isSelf = currentUser?._id === userId;
          return (
            <div
              key={member._id || userId}
              className="rounded-card border border-line bg-surface p-4 shadow-card space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Avatar name={userObj.name} src={userObj.avatarUrl} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{userObj.name}</p>
                    <p className="truncate text-xs text-muted">{userObj.email}</p>
                  </div>
                </div>
                <RoleBadge role={member.role} />
              </div>
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="tabular-nums">Open tasks: {member.openTaskCount ?? 0}</span>
                <span className="tabular-nums">Joined {formatDate(member.createdAt)}</span>
              </div>
              {canManage && !isSelf ? (
                <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
                  <select
                    aria-label={`Role for ${userObj.name}`}
                    value={member.role}
                    disabled={updatingUserId === userId}
                    onChange={(e) => onRoleChange?.(userId, e.target.value)}
                    className="rounded-control border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink"
                  >
                    <option value="member">Member</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                  <Button
                    variant="danger"
                    size="sm"
                    icon={Trash2}
                    onClick={() => setMemberToRemove(member)}
                  >
                    Remove
                  </Button>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <ConfirmDialog
        open={Boolean(memberToRemove)}
        onClose={() => setMemberToRemove(null)}
        title={`Remove ${targetName}?`}
        description={
          targetOpenTasks > 0
            ? `${targetName} currently has ${targetOpenTasks} open task${
                targetOpenTasks === 1 ? "" : "s"
              } in this project. Reassign open tasks first if removal is blocked.`
            : `Remove ${targetName} from this project? They will lose access to project meetings and tasks.`
        }
        confirmLabel="Remove member"
        tone="danger"
        loading={removing}
        onConfirm={handleConfirmRemove}
      />
    </>
  );
}
